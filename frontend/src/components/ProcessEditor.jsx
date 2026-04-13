import './ProcessEditor.css'

export default function ProcessEditor({ processes, onChange }) {
  const addRow = () => {
    onChange([
      ...processes,
      { pid: `P${processes.length + 1}`, arrival: 0, burst: 1, priority: 1 },
    ])
  }

  const removeRow = (i) => onChange(processes.filter((_, idx) => idx !== i))

  const update = (i, field, raw) => {
    const updated = [...processes]
    updated[i] = {
      ...updated[i],
      [field]: field === 'pid' ? raw : Math.max(field === 'arrival' ? 0 : 1, parseInt(raw) || 0),
    }
    onChange(updated)
  }

  return (
    <div className="card process-editor">
      <div className="pe-header">
        <p className="card-label">⚙ Process Configuration</p>
        <button id="add-process-btn" className="add-btn" onClick={addRow}>
          + Add
        </button>
      </div>

      <div className="pe-table-wrap">
        <table className="pe-table">
          <thead>
            <tr>
              <th>PID</th>
              <th>Arrival</th>
              <th>Burst</th>
              <th>Priority</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {processes.map((p, i) => (
              <tr key={i}>
                <td>
                  <input
                    className="pe-input pe-pid"
                    type="text"
                    value={p.pid}
                    maxLength={6}
                    onChange={(e) => update(i, 'pid', e.target.value)}
                  />
                </td>
                <td>
                  <input
                    className="pe-input"
                    type="number"
                    value={p.arrival}
                    min={0}
                    onChange={(e) => update(i, 'arrival', e.target.value)}
                  />
                </td>
                <td>
                  <input
                    className="pe-input"
                    type="number"
                    value={p.burst}
                    min={1}
                    onChange={(e) => update(i, 'burst', e.target.value)}
                  />
                </td>
                <td>
                  <input
                    className="pe-input"
                    type="number"
                    value={p.priority}
                    min={1}
                    onChange={(e) => update(i, 'priority', e.target.value)}
                  />
                </td>
                <td>
                  <button
                    className="remove-btn"
                    onClick={() => removeRow(i)}
                    disabled={processes.length <= 1}
                    title="Remove"
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pe-footer">
        {processes.length} process{processes.length !== 1 ? 'es' : ''} · quantum = 2
      </div>
    </div>
  )
}
