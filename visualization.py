import matplotlib.pyplot as plt

def plot_energy_comparison(rr_energy, ee_energy):
    labels = ['Round Robin', 'Energy Efficient']
    values = [rr_energy, ee_energy]

    plt.bar(labels, values)
    plt.title("Energy Consumption Comparison")
    plt.ylabel("Energy Units")
    plt.show()