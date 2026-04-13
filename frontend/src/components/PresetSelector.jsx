import { useState, useEffect } from 'react'
import './PresetSelector.css'

const FALLBACK = [
  {
    name: 'Low Load',
    processes: [
      { pid: 'P1', arrival: 0, burst: 2, priority: 1 },
      { pid: 'P2', arrival: 2, burst: 1, priority: 2 },
    ],
  },
  {
    name: 'Medium Load',
    processes: [
      { pid: 'P1', arrival: 0, burst: 5, priority: 2 },
      { pid: 'P2', arrival: 1, burst: 3, priority: 1 },
      { pid: 'P3', arrival: 2, burst: 4, priority: 3 },
    ],
  },
  {
    name: 'High Load',
    processes: [
      { pid: 'P1', arrival: 0, burst: 8, priority: 3 },
      { pid: 'P2', arrival: 0, burst: 6, priority: 2 },
      { pid: 'P3', arrival: 1, burst: 5, priority: 1 },
      { pid: 'P4', arrival: 2, burst: 7, priority: 2 },
    ],
  },
]

const ICONS = ['🟢', '🟡', '🔴']
const COLORS = ['low', 'medium', 'high']

export default function PresetSelector({ onSelect }) {
  const [presets, setPresets] = useState(FALLBACK)
  const [active, setActive] = useState(null)

  useEffect(() => {
    fetch('/test-cases')
      .then((r) => r.json())
      .then((d) => setPresets(d.test_cases))
      .catch(() => { /* keep fallback */ })
  }, [])

  const pick = (preset, idx) => {
    setActive(idx)
    onSelect(preset.processes)
  }

  return (
    <div className="card preset-card">
      <p className="card-label">📋 Preset Scenarios</p>
      <div className="preset-list">
        {presets.map((p, i) => (
          <button
            key={p.name}
            id={`preset-btn-${COLORS[i] || i}`}
            className={`preset-btn ${COLORS[i] || ''} ${active === i ? 'active' : ''}`}
            onClick={() => pick(p, i)}
          >
            <span className="preset-icon">{ICONS[i] || '⚫'}</span>
            <div className="preset-info">
              <span className="preset-name">{p.name}</span>
              <span className="preset-desc">{p.processes.length} processes configured</span>
            </div>
            {active === i && <span className="preset-check">✓</span>}
          </button>
        ))}
      </div>
    </div>
  )
}
