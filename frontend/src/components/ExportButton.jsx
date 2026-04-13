import './ExportButton.css'

export default function ExportButton({ results, processes }) {
  const handleExport = () => {
    const payload = {
      exported_at: new Date().toISOString(),
      input: { processes },
      results,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `scheduler-results-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="export-row">
      <button id="export-results-btn" className="export-btn" onClick={handleExport}>
        <span className="export-icon">↓</span>
        Export Results as JSON
      </button>
    </div>
  )
}
