import './ResultCards.css'

function MetricChip({ label, value, unit }) {
  return (
    <div className="metric-chip">
      <span className="mc-label">{label}</span>
      <span className="mc-value">{value}</span>
      <span className="mc-unit">{unit}</span>
    </div>
  )
}

function AlgoCard({ title, tag, colorClass, data }) {
  return (
    <div className={`algo-card ${colorClass}`}>
      <div className="algo-card-head">
        <span className={`algo-badge ${colorClass}`}>{title}</span>
        <span className="algo-tag-label">{tag}</span>
      </div>
      <div className="algo-metrics">
        <MetricChip label="Energy" value={data.energy.toFixed(2)} unit="units" />
        <MetricChip label="Avg TAT" value={data.tat.toFixed(2)} unit="time" />
        <MetricChip label="Avg WT" value={data.wt.toFixed(2)} unit="time" />
      </div>
    </div>
  )
}

export default function ResultCards({ results }) {
  const { round_robin: rr, energy_efficient: ee, summary } = results
  const pct = summary.energy_saved_pct

  return (
    <div className="result-section">
      {/* ── Savings Banner ── */}
      <div className={`savings-banner ${pct >= 0 ? 'positive' : 'negative'}`}>
        <div className="savings-left">
          <span className="savings-icon">⚡</span>
          <div>
            <div className="savings-title">Energy Savings</div>
            <div className="savings-sub">
              Saved <strong>{summary.energy_saved.toFixed(2)}</strong> units using DVFS optimisation
            </div>
          </div>
        </div>
        <div className="savings-pct">
          {pct >= 0 ? '↓' : '↑'} {Math.abs(pct)}%
        </div>
      </div>

      {/* ── Algo Comparison Cards ── */}
      <div className="algo-cards-row">
        <AlgoCard
          title="Round Robin"
          tag="Baseline"
          colorClass="rr"
          data={rr}
        />
        <AlgoCard
          title="Energy Efficient"
          tag="DVFS + SRTF"
          colorClass="ee"
          data={ee}
        />
      </div>

      {/* ── Per-process breakdown ── */}
      {rr.processes && ee.processes && (
        <div className="proc-breakdown card">
          <p className="card-label">📌 Per-Process Breakdown</p>
          <div className="proc-table-wrap">
            <table className="proc-table">
              <thead>
                <tr>
                  <th>PID</th>
                  <th colSpan={2}>Round Robin</th>
                  <th colSpan={2}>Energy Efficient</th>
                </tr>
                <tr className="sub-head">
                  <th />
                  <th>TAT</th>
                  <th>WT</th>
                  <th>TAT</th>
                  <th>WT</th>
                </tr>
              </thead>
              <tbody>
                {rr.processes.map((p) => {
                  const ee_p = ee.processes.find((q) => q.pid === p.pid)
                  return (
                    <tr key={p.pid}>
                      <td className="proc-pid">{p.pid}</td>
                      <td>{p.tat}</td>
                      <td>{p.wt}</td>
                      <td className={ee_p && ee_p.tat <= p.tat ? 'better' : 'worse'}>
                        {ee_p ? ee_p.tat : '–'}
                      </td>
                      <td className={ee_p && ee_p.wt <= p.wt ? 'better' : 'worse'}>
                        {ee_p ? ee_p.wt : '–'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
