import { Bar } from 'react-chartjs-2'
import './charts.css'

const CHART_OPTS = {
  responsive: true,
  animation: { duration: 700, easing: 'easeOutQuart' },
  plugins: {
    legend: {
      labels: {
        color: 'rgba(238,242,255,0.6)',
        font: { family: 'Inter', size: 11 },
        boxWidth: 12,
        borderRadius: 3,
        padding: 14,
      },
    },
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
      ticks: { color: 'rgba(238,242,255,0.5)', font: { family: 'Inter', size: 11 } },
    },
    y: {
      grid: { color: 'rgba(255,255,255,0.04)' },
      ticks: { color: 'rgba(238,242,255,0.5)', font: { family: 'Inter', size: 11 } },
      beginAtZero: true,
    },
  },
}

export default function MetricsChart({ results }) {
  const { round_robin: rr, energy_efficient: ee } = results

  const data = {
    labels: ['Avg Turnaround Time', 'Avg Waiting Time'],
    datasets: [
      {
        label: 'Round Robin',
        data: [rr.tat, rr.wt],
        backgroundColor: 'rgba(255,107,53,0.6)',
        borderColor: '#ff6b35',
        borderWidth: 2,
        borderRadius: 7,
        borderSkipped: false,
      },
      {
        label: 'Energy Efficient',
        data: [ee.tat, ee.wt],
        backgroundColor: 'rgba(0,255,136,0.6)',
        borderColor: '#00ff88',
        borderWidth: 2,
        borderRadius: 7,
        borderSkipped: false,
      },
    ],
  }

  return (
    <div className="card chart-card">
      <p className="card-label">📊 Performance Metrics</p>
      <Bar data={data} options={CHART_OPTS} />
      <div className="chart-note">TAT = finish − arrival &nbsp;|&nbsp; WT = TAT − burst</div>
    </div>
  )
}
