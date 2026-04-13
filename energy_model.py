"""
energy_model.py

This module handles all energy-related calculations and CPU frequency definitions
for the Energy-Efficient CPU Scheduling project.
"""

# -------------------------------
# Frequency Levels (DVFS States)
# -------------------------------

LOW = 1        # Low power mode
MEDIUM = 2     # Balanced mode
HIGH = 3       # High performance mode


# -------------------------------
# Power Calculation Function
# -------------------------------

def calculate_power(frequency):
    """
    Calculate power based on CPU frequency.
    
    Formula:
        Power ∝ frequency^2
    """
    return frequency ** 2


# -------------------------------
# Energy Calculation Function
# -------------------------------

def calculate_energy(time, frequency):
    """
    Calculate energy consumed.

    Energy = Power × Time
    """
    power = calculate_power(frequency)
    return power * time


# -------------------------------
# Idle Energy Calculation
# -------------------------------

def idle_energy(time):
    """
    Energy consumed when CPU is idle.
    Uses very low frequency to simulate sleep mode.
    """
    idle_frequency = 0.5
    return calculate_energy(time, idle_frequency)


# -------------------------------
# Dynamic Frequency Selection (DVFS)
# -------------------------------

def get_frequency(cpu_load):
    """
    Decide CPU frequency based on load.
    
    cpu_load: value between 0 and 1
    """
    if cpu_load < 0.4:
        return LOW
    elif cpu_load < 0.7:
        return MEDIUM
    else:
        return HIGH


# -------------------------------
# Debug / Test Block
# -------------------------------

if __name__ == "__main__":
    print("Testing Energy Model...\n")

    for load in [0.2, 0.5, 0.9]:
        freq = get_frequency(load)
        energy = calculate_energy(5, freq)
        print(f"Load: {load} → Frequency: {freq}, Energy (5 units): {energy}")

    print("\nIdle Energy (5 units):", idle_energy(5))