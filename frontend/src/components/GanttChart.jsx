import './GanttChart.css'

// Distinct colour palette for processes
const PID_COLORS = [
  { bg: 'rgba(0,212,255,0.14)', border: '#00d4ff', text: '#00d4ff' },
  { bg: 'rgba(0,255,136,0.14)', border: '#00ff88', text: '#00ff88' },
  { bg: 'rgba(168,85,247,0.14)', border: '#a855f7', text: '#c084fc' },
  { bg: 'rgba(255,107,53,0.14)', border: '#ff6b35', text: '#ff8a65' },
  { bg: 'rgba(245,158,11,0.14)', border: '#f59e0b', text: '#fbbf24' },
  { bg: 'rgba(236,72,153,0.14)', border: '#ec4899', text: '#f472b6' },
  { bg: 'rgba(59,130,246,0.14)', border: '#3b82f6', text: '#60a5fa' },
  { bg: 'rgba(16,185,129,0.14)', border: '#10b981', text: '#34d399' },
]

const IDLE_COLOR = {
  bg: 'rgba(255,255,255,0.025)',
  border: 'rgba(255,255,255,0.08)',
  text: 'rgba(255,255,255,0.2)',
}

/** Convert flat gantt [{time, pid}] → contiguous blocks [{pid, start, end}] */
function buildBlocks(gantt) {
  if (!gantt || gantt.length === 0) return []
  const blocks = []
  let cur = { pid: gantt[0].pid, start: gantt[0].time, end: gantt[0].time + 1 }
  for (let i = 1; i < gantt.length; i++) {
    const g = gantt[i]
    if (g.pid === cur.pid) {
      cur.end = g.time + 1
    } else {
      blocks.push(cur)
      cur = { pid: g.pid, start: g.time, end: g.time + 1 }
    }
  }
  blocks.push(cur)
  return blocks
}

/** Single gantt row */
function GanttRow({ label, gantt, colorMap }) {
  const blocks = buildBlocks(gantt)
  const totalTime = blocks.length ? blocks[blocks.length - 1].end : 1

  return (
    <div className="gantt-row">
      <div className="gantt-row-label">{label}</div>
      <div className="gantt-row-body">
        <div className="gantt-track">
          {blocks.map((block, i) => {
            const isIdle = block.pid === 'IDLE'
            const color = isIdle ? IDLE_COLOR : (colorMap[block.pid] || PID_COLORS[0])
            const pct = ((block.end - block.start) / totalTime) * 100

            return (
              <div
                key={i}
                className={`gantt-block${isIdle ? ' gantt-idle' : ''}`}
                style={{
                  width: `${pct}%`,
                  background: color.bg,
                  borderColor: color.border,
                }}
                title={`${block.pid}: t=${block.start} → t=${block.end} (${block.end - block.start} unit${block.end - block.start !== 1 ? 's' : ''})`}
              >
                <span style={{ color: color.text }}>{block.pid}</span>
              </div>
            )
          })}
        </div>

        {/* Time axis */}
        <div className="gantt-axis">
          {blocks.map((block, i) => (
            <span
              key={i}
              className="gantt-tick"
              style={{ left: `${(block.start / totalTime) * 100}%` }}
            >
              {block.start}
            </span>
          ))}
          <span className="gantt-tick" style={{ right: 0, left: 'auto', transform: 'none' }}>
            {totalTime}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function GanttChart({ results }) {
  const { round_robin: rr, energy_efficient: ee } = results

  // Collect all unique PIDs (excluding IDLE) and assign colours
  const allPids = [
    ...new Set([...rr.gantt, ...ee.gantt].map((g) => g.pid)),
  ].filter((pid) => pid !== 'IDLE')

  const colorMap = Object.fromEntries(
    allPids.map((pid, i) => [pid, PID_COLORS[i % PID_COLORS.length]])
  )

  return (
    <div className="card gantt-card">
      <div className="gantt-header">
        <p className="card-label">📅 Gantt Chart — Execution Timeline</p>
        <div className="gantt-legend">
          {allPids.map((pid) => (
            <div key={pid} className="legend-item">
              <span className="legend-dot" style={{ background: colorMap[pid].border }} />
              {pid}
            </div>
          ))}
          <div className="legend-item">
            <span className="legend-dot legend-idle" />
            IDLE
          </div>
        </div>
      </div>

      <div className="gantt-rows">
        <GanttRow label="Round Robin" gantt={rr.gantt} colorMap={colorMap} />
        <GanttRow label="Energy Efficient" gantt={ee.gantt} colorMap={colorMap} />
      </div>
    </div>
  )
}
