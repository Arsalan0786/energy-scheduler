"""
main.py

Entry point for Energy-Efficient CPU Scheduling Project
"""

import json
import copy

from process import Process
from scheduler import round_robin, energy_efficient_scheduler
from metrics import calculate_metrics
from visualization import plot_energy_comparison


# -------------------------------
# LOAD TEST CASES FROM JSON
# -------------------------------
with open("data/test_cases.json") as f:
    data = json.load(f)


# -------------------------------
# RUN ALL TEST CASES
# -------------------------------
for case in data["test_cases"]:
    print(f"\n==============================")
    print(f"TEST CASE: {case['name']}")
    print(f"==============================")

    # Create process list
    processes = [
        Process(p["pid"], p["arrival"], p["burst"], p["priority"])
        for p in case["processes"]
    ]

    # -------------------------------
    # ROUND ROBIN EXECUTION
    # -------------------------------
    rr_processes = copy.deepcopy(processes)

    rr_completed, rr_gantt = round_robin(rr_processes)
    rr_tat, rr_wt = calculate_metrics(rr_completed)

    # Baseline energy (or replace with real if implemented)
    rr_energy = 100


    # -------------------------------
    # ENERGY-EFFICIENT EXECUTION
    # -------------------------------
    ee_processes = copy.deepcopy(processes)

    ee_completed, ee_energy, ee_gantt = energy_efficient_scheduler(ee_processes)
    ee_tat, ee_wt = calculate_metrics(ee_completed)


    # -------------------------------
    # OUTPUT RESULTS
    # -------------------------------
    print("\n----- ROUND ROBIN -----")
    print("Average Turnaround Time:", round(rr_tat, 2))
    print("Average Waiting Time:", round(rr_wt, 2))
    print("Energy:", rr_energy)

    print("\n----- ENERGY-EFFICIENT SCHEDULER -----")
    print("Average Turnaround Time:", round(ee_tat, 2))
    print("Average Waiting Time:", round(ee_wt, 2))
    print("Energy:", round(ee_energy, 2))

    print("\nEnergy Saved:", round(rr_energy - ee_energy, 2))


    # -------------------------------
    # GANTT CHART (TEXT)
    # -------------------------------
    print("\nGantt Chart (RR):")
    print(rr_gantt)

    print("\nGantt Chart (EE):")
    print(ee_gantt)


    # -------------------------------
    # GRAPH VISUALIZATION
    # -------------------------------
    plot_energy_comparison(rr_energy, ee_energy)