import { Bar } from 'react-chartjs-2'
import './charts.css'

const CHART_OPTS = {
  responsive: true,
  animation: { duration: 700, easing: 'easeOutQuart' },
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(10, 15, 30, 0.95)',
      borderColor: 'rgba(255,255,255,0.1)',
      borderWidth: 1,
      titleColor: '#eef2ff',
      bodyColor: 'rgba(238,242,255,0.65)',
      padding: 10,
      cornerRadius: 8,
    },
  },
  scales: {
    x: {
      grid: { color: 'rgba(255,255,255,0.04)' },
      ticks: { color: 'rgba(238,242,255,0.5)', font: { family: 'Inter', size: 12 } },
    },
    y: {
      grid: { color: 'rgba(255,255,255,0.04)' },
      ticks: { color: 'rgba(238,242,255,0.5)', font: { family: 'Inter', size: 12 } },
      beginAtZero: true,
    },
  },
}

export default function EnergyChart({ results }) {
  const { round_robin: rr, energy_efficient: ee } = results

  const data = {
    labels: ['Round Robin', 'Energy Efficient'],
    datasets: [
      {
        label: 'Energy Consumed',
        data: [rr.energy, ee.energy],
        backgroundColor: ['rgba(255,107,53,0.65)', 'rgba(0,255,136,0.65)'],
        borderColor: ['#ff6b35', '#00ff88'],
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  }

  return (
    <div className="card chart-card">
      <p className="card-label">⚡ Energy Consumption</p>
      <Bar data={data} options={CHART_OPTS} />
      <div className="chart-note">Energy units = Power × Time (DVFS model)</div>
    </div>
  )
}
