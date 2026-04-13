def calculate_metrics(processes):
    total_turnaround = 0
    total_waiting = 0

    for p in processes:
        turnaround = p.finish_time - p.arrival
        waiting = turnaround - p.burst

        total_turnaround += turnaround
        total_waiting += waiting

    n = len(processes)
    return total_turnaround / n, total_waiting / n