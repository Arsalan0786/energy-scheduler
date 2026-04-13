"""
scheduler.py

Contains:
1. Round Robin Scheduler (baseline)
2. Energy-Efficient Scheduler (DVFS-based)
"""

from energy_model import calculate_energy, get_frequency, idle_energy


# -------------------------------
# ROUND ROBIN (Baseline)
# -------------------------------

def round_robin(processes, quantum=2):
    time = 0
    queue = []
    completed = []
    gantt = []

    processes = sorted(processes, key=lambda x: x.arrival)

    while processes or queue:
        # Add arrived processes
        while processes and processes[0].arrival <= time:
            queue.append(processes.pop(0))

        if queue:
            current = queue.pop(0)

            if current.start_time is None:
                current.start_time = time

            exec_time = min(quantum, current.remaining)

            # Execute
            for _ in range(exec_time):
                gantt.append((time, current.pid))
                time += 1

            current.remaining -= exec_time

            # Add newly arrived processes during execution
            while processes and processes[0].arrival <= time:
                queue.append(processes.pop(0))

            if current.remaining > 0:
                queue.append(current)
            else:
                current.finish_time = time
                completed.append(current)

        else:
            # CPU idle
            gantt.append((time, "IDLE"))
            time += 1

    return completed, gantt


# -------------------------------
# ENERGY-EFFICIENT SCHEDULER
# -------------------------------

def energy_efficient_scheduler(processes):
    time = 0
    energy = 0
    queue = []
    completed = []
    gantt = []

    processes = sorted(processes, key=lambda x: x.arrival)

    while processes or queue:
        # Add arrived processes
        while processes and processes[0].arrival <= time:
            queue.append(processes.pop(0))

        if queue:
            # Hybrid Scheduling: Shortest Remaining Time + Priority
            queue.sort(key=lambda x: (x.remaining, x.priority))
            current = queue.pop(0)

            if current.start_time is None:
                current.start_time = time

            # ---------------------------
            # DVFS LOGIC
            # ---------------------------
            total_tasks = len(queue) + 1  # include current process
            cpu_load = len(queue) / total_tasks if total_tasks > 0 else 0

            freq = get_frequency(cpu_load)

            exec_time = 1  # simulate per unit time

            # Execute
            gantt.append((time, current.pid))
            current.remaining -= exec_time
            time += exec_time

            # Energy calculation
            energy += calculate_energy(exec_time, freq)

            # Add newly arrived processes
            while processes and processes[0].arrival <= time:
                queue.append(processes.pop(0))

            # Reinsert or complete
            if current.remaining > 0:
                queue.append(current)
            else:
                current.finish_time = time
                completed.append(current)

        else:
            # ---------------------------
            # IDLE STATE (Energy Saving)
            # ---------------------------
            gantt.append((time, "IDLE"))
            time += 1
            energy += idle_energy(1)

    return completed, energy, gantt