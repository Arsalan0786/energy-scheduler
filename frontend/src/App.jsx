import { useState, useCallback } from 'react'
import Header from './components/Header'
import PresetSelector from './components/PresetSelector'
import ProcessEditor from './components/ProcessEditor'
import ResultCards from './components/ResultCards'
import EnergyChart from './components/EnergyChart'
import MetricsChart from './components/MetricsChart'
import GanttChart from './components/GanttChart'
import ExportButton from './components/ExportButton'
import './App.css'

const DEFAULT_PROCESSES = [
  { pid: 'P1', arrival: 0, burst: 5, priority: 2 },
  { pid: 'P2', arrival: 1, burst: 3, priority: 1 },
  { pid: 'P3', arrival: 2, burst: 8, priority: 3 },
]

export default function App() {
  const [processes, setProcesses] = useState(DEFAULT_PROCESSES)
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const runScheduler = useCallback(async () => {
    if (processes.length === 0) {
      setError('Add at least one process before running.')
      return
    }
    setLoading(true)
    setError(null)
    setResults(null)
    try {
      const res = await fetch('/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ processes }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Unexpected server error')
      setResults(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [processes])

  const handlePresetSelect = useCallback((presetProcesses) => {
    setProcesses(presetProcesses)
    setResults(null)
    setError(null)
  }, [])

  return (
    <div className="app">
      <Header />

      <div className="layout">
        {/* ── Left panel ── */}
        <aside className="left-panel">
          <PresetSelector onSelect={handlePresetSelect} />
          <ProcessEditor processes={processes} onChange={setProcesses} />

          <button
            id="run-simulation-btn"
            className={`run-btn${loading ? ' loading' : ''}`}
            onClick={runScheduler}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="btn-spinner" />
                Running Simulation…
              </>
            ) : (
              <>
                <span className="btn-play">▶</span>
                Run Simulation
              </>
            )}
          </button>

          {error && (
            <div className="error-box" role="alert">
              <span>⚠</span>
              <span>{error}</span>
            </div>
          )}
        </aside>

        {/* ── Right panel ── */}
        <main className="right-panel">
          {!results && !loading && (
            <div className="empty-state">
              <div className="empty-bg-glow" />
              <div className="empty-icon">⚡</div>
              <h2>Ready to Simulate</h2>
              <p>
                Choose a preset or configure your own processes,
                then click <strong>Run Simulation</strong> to see
                the live energy comparison.
              </p>
              <div className="empty-hint">💡 Try a preset to get started instantly</div>
            </div>
          )}

          {loading && (
            <div className="loading-state">
              <div className="loading-ring" />
              <p>Running scheduling algorithms…</p>
            </div>
          )}

          {results && (
            <div className="results-container animate-in">
              <ResultCards results={results} />
              <div className="charts-row">
                <EnergyChart results={results} />
                <MetricsChart results={results} />
              </div>
              <GanttChart results={results} />
              <ExportButton results={results} processes={processes} />
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
