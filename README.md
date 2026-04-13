# ⚡ Energy-Efficient CPU Scheduling Dashboard

A full-stack project that implements an energy-aware CPU scheduling algorithm using Dynamic Voltage and Frequency Scaling (DVFS), combined with an interactive web dashboard for real-time visualization and analysis.

---

## 📌 Overview

This project simulates CPU scheduling strategies and compares traditional algorithms with an energy-efficient approach. It demonstrates how dynamic frequency scaling can reduce energy consumption without significantly impacting performance.

The system includes:

* A Python-based scheduling engine
* A REST API backend
* A frontend dashboard with live graphs

---

## 🎯 Key Features

* 🔄 **Multiple Scheduling Algorithms**

  * Round Robin (Baseline)
  * Energy-Efficient Scheduler (DVFS-based)

* ⚡ **Energy Optimization**

  * Dynamic CPU frequency scaling
  * Idle state power reduction

* 📊 **Interactive Dashboard**

  * Live bar graphs (energy comparison)
  * Real-time metrics display
  * JSON-based input system

* 🧠 **Performance Metrics**

  * Average Turnaround Time (TAT)
  * Average Waiting Time (WT)
  * Energy consumption comparison

* 📈 **Dynamic Test Cases**

  * Low, Medium, High workload scenarios
  * Input customization

---

## 🏗️ Project Structure

```
energy_scheduler/
│
├── data/
│   └── test_cases.json
│
├── frontend/
│   └── index.html
│
├── app.py                 # Flask backend API
├── main.py                # CLI simulation entry point
├── scheduler.py           # Scheduling algorithms
├── energy_model.py        # DVFS & energy calculations
├── metrics.py             # Performance metrics
├── process.py             # Process model
├── visualization.py       # Graph plotting (matplotlib)
│
└── README.md
```

---

## ⚙️ How It Works

1. User inputs process data (via frontend or JSON)
2. Frontend sends request to backend API
3. Backend:

   * Runs Round Robin scheduling
   * Runs Energy-Efficient scheduling
   * Calculates energy and performance metrics
4. Results are returned to frontend
5. Dashboard updates with:

   * Graphs
   * Metrics
   * Comparisons

---

## 🧪 Algorithms Used

### 🔹 Round Robin Scheduling

A time-sharing scheduling algorithm used as a baseline.

### 🔹 Energy-Efficient Scheduler

A hybrid approach that:

* Uses shortest job + priority scheduling
* Applies DVFS based on CPU load
* Reduces power during idle states

---

## 🔋 Energy Model

Energy is calculated using:

[
Energy = Power \times Time
]

Where:

[
Power \propto Frequency^2
]

The scheduler dynamically adjusts CPU frequency based on system load to optimize energy usage.

---

## 🖥️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Arsalan0786/energy-scheduler.git
cd energy-scheduler
```

---

### 2️⃣ Install dependencies

```bash
pip install flask matplotlib
```

---

### 3️⃣ Run Backend Server

```bash
python3 app.py
```

---

### 4️⃣ Run Frontend

Open:

```
frontend/index.html
```

in your browser

---

### 5️⃣ (Optional) Run CLI Simulation

```bash
python3 main.py
```

---

## 📊 Example Output

* Energy comparison between algorithms
* Gantt chart (execution timeline)
* Performance metrics (TAT, WT)

---

## 🧠 Use Cases

* Academic projects (Operating Systems / AI / Energy Systems)
* Research on energy-efficient computing
* Simulation of scheduling strategies
* Demonstration of DVFS concepts

---

## 🚀 Future Improvements

* 🔮 Machine Learning-based load prediction
* 📉 Advanced energy models (real hardware integration)
* 📊 Combined multi-case visualization
* 🌐 Deployment (cloud-based dashboard)
* 🎨 React-based UI upgrade

---

## 👨‍💻 Author

**Arsalan Sheikh**
Computer Science Engineer | AI Enthusiast | Full Stack Developer

---

## ⭐ Contribute

Feel free to fork this repository, raise issues, or submit pull requests.

---

## 📜 License

This project is open-source and available under the MIT License.

---

## 💡 Final Note

This project demonstrates how intelligent scheduling strategies can significantly reduce energy consumption in modern computing systems, especially in mobile and embedded environments.

---
