"""
app.py

Enhanced Flask REST API for the Energy-Efficient CPU Scheduling Dashboard.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import copy
import json

from process import Process
from scheduler import round_robin, energy_efficient_scheduler
from metrics import calculate_metrics
from energy_model import calculate_energy, HIGH as FREQ_HIGH

app = Flask(__name__)
CORS(app)


# ─────────────────────────────────────────────────────────
# GET /test-cases  →  return all preset scenarios
# ─────────────────────────────────────────────────────────
@app.route("/test-cases", methods=["GET"])
def get_test_cases():
    try:
        with open("data/test_cases.json") as f:
            data = json.load(f)
        return jsonify(data)
    except FileNotFoundError:
        return jsonify({"error": "test_cases.json not found"}), 404


# ─────────────────────────────────────────────────────────
# POST /run  →  run both schedulers and compare results
# ─────────────────────────────────────────────────────────
@app.route("/run", methods=["POST"])
def run_scheduler():
    """
    Expected body:
    {
        "processes": [
            {"pid": "P1", "arrival": 0, "burst": 5, "priority": 2},
            ...
        ]
    }
    """
    data = request.json

    # --- Input validation ---
    if not data or "processes" not in data:
        return jsonify({"error": "Request body must include a 'processes' list"}), 400

    if not isinstance(data["processes"], list) or len(data["processes"]) == 0:
        return jsonify({"error": "'processes' must be a non-empty list"}), 400

    required_fields = {"pid", "arrival", "burst", "priority"}
    for i, p in enumerate(data["processes"]):
        missing = required_fields - set(p.keys())
        if missing:
            return jsonify({"error": f"Process {i} is missing: {', '.join(missing)}"}), 400
        try:
            burst = float(p["burst"])
            arrival = float(p["arrival"])
        except (ValueError, TypeError):
            return jsonify({"error": f"Process '{p['pid']}': burst and arrival must be numbers"}), 400
        if burst <= 0:
            return jsonify({"error": f"Process '{p['pid']}': burst must be > 0"}), 400
        if arrival < 0:
            return jsonify({"error": f"Process '{p['pid']}': arrival must be >= 0"}), 400

    # --- Build process objects ---
    processes = [
        Process(
            str(p["pid"]),
            int(p["arrival"]),
            int(p["burst"]),
            int(p["priority"])
        )
        for p in data["processes"]
    ]

    # ── Round Robin ──────────────────────────────────────
    rr_procs = copy.deepcopy(processes)
    rr_completed, rr_gantt = round_robin(rr_procs)
    rr_tat, rr_wt = calculate_metrics(rr_completed)

    # RR always runs at HIGH frequency (no DVFS)
    rr_energy = sum(
        calculate_energy(1, FREQ_HIGH) if pid != "IDLE" else calculate_energy(1, 0.5)
        for _, pid in rr_gantt
    )

    rr_process_data = [
        {
            "pid": p.pid,
            "tat": p.finish_time - p.arrival,
            "wt": (p.finish_time - p.arrival) - p.burst,
            "finish": p.finish_time,
        }
        for p in rr_completed
    ]

    # ── Energy-Efficient Scheduler ────────────────────────
    ee_procs = copy.deepcopy(processes)
    ee_completed, ee_energy, ee_gantt = energy_efficient_scheduler(ee_procs)
    ee_tat, ee_wt = calculate_metrics(ee_completed)

    ee_process_data = [
        {
            "pid": p.pid,
            "tat": p.finish_time - p.arrival,
            "wt": (p.finish_time - p.arrival) - p.burst,
            "finish": p.finish_time,
        }
        for p in ee_completed
    ]

    # ── Summary ───────────────────────────────────────────
    energy_saved = rr_energy - ee_energy
    energy_saved_pct = (energy_saved / rr_energy * 100) if rr_energy > 0 else 0

    return jsonify({
        "round_robin": {
            "tat": round(rr_tat, 2),
            "wt": round(rr_wt, 2),
            "energy": round(rr_energy, 2),
            "gantt": [{"time": t, "pid": pid} for t, pid in rr_gantt],
            "processes": rr_process_data,
        },
        "energy_efficient": {
            "tat": round(ee_tat, 2),
            "wt": round(ee_wt, 2),
            "energy": round(ee_energy, 2),
            "gantt": [{"time": t, "pid": pid} for t, pid in ee_gantt],
            "processes": ee_process_data,
        },
        "summary": {
            "energy_saved": round(energy_saved, 2),
            "energy_saved_pct": round(energy_saved_pct, 1),
        },
    })


if __name__ == "__main__":
    app.run(debug=True)