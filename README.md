# ⚡ Energy-Efficient CPU Scheduling Dashboard

A full-stack web application that simulates and compares **Round Robin** and **Energy-Efficient (DVFS-based)** CPU scheduling algorithms. The project features an interactive React dashboard backed by a Flask REST API, providing real-time visualization of energy consumption, Gantt charts, and performance metrics (Turnaround Time & Waiting Time).

---

## 📸 Overview

This project was built to explore how **Dynamic Voltage and Frequency Scaling (DVFS)** can be applied to CPU scheduling to significantly reduce energy consumption, while maintaining competitive performance in terms of process throughput.

The system provides side-by-side comparisons between:
- 🔵 **Round Robin** — Classic fair-share scheduling at a constant high CPU frequency
- 🟢 **Energy-Efficient Scheduler** — Hybrid SRTF + Priority scheduling with DVFS for adaptive power management

---

## 🗂️ Project Structure

```
energy-scheduler/
│
├── backend/
│   ├── app.py              # Flask REST API (main entry point for the server)
│   ├── main.py             # CLI runner – runs all test cases and prints results
│   ├── scheduler.py        # Round Robin & Energy-Efficient scheduling algorithms
│   ├── energy_model.py     # DVFS model: power/energy calculations, frequency logic
│   ├── metrics.py          # Turnaround Time & Waiting Time calculations
│   ├── process.py          # Process data class
│   ├── visualization.py    # Matplotlib energy comparison chart (CLI mode)
│   ├── requirements.txt    # Python dependencies
│   └── data/
│       └── test_cases.json # Preset process scenarios (Low / Medium / High load)
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── main.jsx
        ├── App.jsx             # Root component – orchestrates state & API calls
        ├── App.css
        ├── index.css
        └── components/
            ├── Header.jsx          # App header with title and branding
            ├── PresetSelector.jsx  # Load preset test case scenarios
            ├── ProcessEditor.jsx   # Add/remove/edit processes interactively
            ├── ResultCards.jsx     # Summary cards: energy saved, TAT, WT
            ├── GanttChart.jsx      # Interactive Gantt chart timeline
            ├── EnergyChart.jsx     # Bar chart: energy comparison (RR vs EE)
            └── MetricsChart.jsx    # Chart.js grouped chart for TAT & WT
```

---

## 🚀 Features

- **Interactive Process Editor** — Add, remove, and configure processes (PID, arrival time, burst time, priority) directly in the UI
- **Preset Scenarios** — Choose from Low Load, Medium Load, and High Load presets for instant testing
- **Side-by-Side Scheduling Comparison** — Run both algorithms simultaneously and compare results
- **Gantt Chart Timeline** — Visual per-unit-time execution timeline for each scheduler
- **Energy Consumption Charts** — Bar chart visualization of energy used by each algorithm
- **Performance Metrics Charts** — Grouped charts for Average Turnaround Time and Waiting Time
- **Energy Savings Summary** — Highlighted cards showing absolute and percentage energy saved
- **CSV Export** — Export scheduling results to CSV for further analysis
- **REST API** — Standalone Flask backend, easily testable with curl or Postman

---

## 🧠 Algorithm Details

### 1. Round Robin (Baseline)
- **Time Quantum**: 2 units
- **Frequency**: Always runs at `HIGH` (3 GHz equivalent)
- **Energy Model**: `Energy = freq² × time` — constant cost per time unit
- Simple, fair-share scheduling with no power awareness

### 2. Energy-Efficient Scheduler (DVFS-based)
- **Scheduling Policy**: Hybrid — Shortest Remaining Time First (SRTF) + Priority
- **DVFS Logic**: CPU frequency is dynamically selected based on real-time queue load:

| CPU Load     | Frequency Level | Power (relative) |
|-------------|----------------|-----------------|
| < 40%       | LOW (1)        | 1 unit          |
| 40% – 70%   | MEDIUM (2)     | 4 units         |
| > 70%       | HIGH (3)       | 9 units         |

- **Idle State**: CPU enters a low-power sleep mode (`freq = 0.5`) when no processes are queued
- **Energy Formula**: `Energy = Power × Time` where `Power = frequency²`

---

## 🌐 REST API Reference

Base URL: `http://localhost:5000`

### `GET /test-cases`
Returns all preset test case scenarios from `data/test_cases.json`.

**Response:**
```json
{
  "test_cases": [
    {
      "name": "Medium Load",
      "processes": [
        { "pid": "P1", "arrival": 0, "burst": 5, "priority": 2 },
        ...
      ]
    }
  ]
}
```

---

### `POST /run`
Runs both scheduling algorithms on the provided process list and returns full comparison results.

**Request Body:**
```json
{
  "processes": [
    { "pid": "P1", "arrival": 0, "burst": 5, "priority": 2 },
    { "pid": "P2", "arrival": 1, "burst": 3, "priority": 1 }
  ]
}
```

**Response:**
```json
{
  "round_robin": {
    "tat": 7.5,
    "wt": 3.5,
    "energy": 72.0,
    "gantt": [{ "time": 0, "pid": "P1" }, ...],
    "processes": [{ "pid": "P1", "tat": 8, "wt": 3, "finish": 8 }, ...]
  },
  "energy_efficient": {
    "tat": 6.0,
    "wt": 2.0,
    "energy": 45.25,
    "gantt": [...],
    "processes": [...]
  },
  "summary": {
    "energy_saved": 26.75,
    "energy_saved_pct": 37.2
  }
}
```

**Validation Rules:**
- `burst` must be > 0
- `arrival` must be ≥ 0
- All fields (`pid`, `arrival`, `burst`, `priority`) are required

---

## 🛠️ Getting Started

### Prerequisites

- Python 3.8+
- Node.js 18+ and npm

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/energy-scheduler.git
cd energy-scheduler
```

---

### 2. Set Up the Backend (Flask)

```bash
# Create and activate a virtual environment (recommended)
python3 -m venv venv
source venv/bin/activate       # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the Flask server
python app.py
```

The API will be live at `http://localhost:5000`.

---

### 3. Set Up the Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

The dashboard will be available at `http://localhost:5173`.

---

### 4. Run CLI Mode (Without Frontend)

You can also run the scheduler from the command line to see results printed in the terminal:

```bash
python main.py
```

This will execute all preset test cases and display:
- Average Turnaround Time
- Average Waiting Time
- Energy consumed per algorithm
- Energy saved
- Gantt chart (text view)

---

## 📦 Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Backend     | Python 3, Flask, Flask-CORS          |
| Frontend    | React 18, Vite 6                    |
| Charts      | Chart.js, react-chartjs-2           |
| Scheduling  | Custom Python (SRTF + Priority + DVFS) |
| Data Format | JSON                                |

---

## 🧪 Test Scenarios

Three built-in preset scenarios are available for quick testing:

| Scenario      | Processes | Description                              |
|--------------|-----------|------------------------------------------|
| Low Load     | 2         | Minimal queue — triggers LOW frequency   |
| Medium Load  | 3         | Moderate queue — toggles MEDIUM/HIGH     |
| High Load    | 4         | Dense queue — stresses HIGH frequency    |

Each process has:
- **PID** — Unique process identifier (e.g., `P1`)
- **Arrival Time** — When the process enters the ready queue
- **Burst Time** — Total CPU time required
- **Priority** — Lower number = higher priority (used in tie-breaking)

---

## 📊 Key Metrics

| Metric                   | Description                                               |
|--------------------------|-----------------------------------------------------------|
| Turnaround Time (TAT)    | `Finish Time − Arrival Time`                              |
| Waiting Time (WT)        | `Turnaround Time − Burst Time`                            |
| Energy Consumed          | Sum of `freq² × time` across all execution slots          |
| Energy Saved             | `RR Energy − EE Energy` (absolute and percentage)         |

---

## 💡 Design Decisions

- **DVFS over static frequency**: The energy model intentionally uses discrete frequency levels (LOW/MEDIUM/HIGH) to simulate a realistic hardware DVFS controller rather than a continuous model.
- **SRTF + Priority hybrid**: Pure SRTF can starve long processes; adding priority weighting gives a practical balance suitable for mixed workloads.
- **Idle state energy**: Even idle CPU cycles consume power (`freq = 0.5`), reflecting real hardware behavior where the CPU doesn't fully power off between tasks.
- **Flask-CORS enabled**: The backend is configured to accept cross-origin requests, allowing the Vite dev server to communicate seamlessly during development.

---

## 📁 Data Format

### `data/test_cases.json`
```json
{
  "test_cases": [
    {
      "name": "High Load",
      "processes": [
        { "pid": "P1", "arrival": 0, "burst": 8, "priority": 3 },
        { "pid": "P2", "arrival": 0, "burst": 6, "priority": 2 },
        { "pid": "P3", "arrival": 1, "burst": 5, "priority": 1 },
        { "pid": "P4", "arrival": 2, "burst": 7, "priority": 2 }
      ]
    }
  ]
}
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Sheikh Arsalan**  
GitHub: [@Arsalan0786](https://github.com/Arsalan0786)

---

> Built as an academic project to explore the intersection of OS scheduling theory and energy-aware computing.
