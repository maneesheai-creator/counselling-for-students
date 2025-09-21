import React, { useState } from 'react'

export default function UploadCSV({ onPreview }) {
  const [fileName, setFileName] = useState('')

  function handleFile(e) {
    const f = e.target.files?.[0]
    if (!f) return
    setFileName(f.name)
    const reader = new FileReader()
    reader.onload = (ev) => {
      const text = ev.target.result
      const lines = text.split('\n').slice(0, 6).join('\n')
      onPreview && onPreview(lines)
    }
    reader.readAsText(f)
  }

  return (
    <div className="p-4 border rounded bg-white">
      <label className="block mb-2 font-medium">Upload CSV (students)</label>
      <input type="file" accept=".csv" onChange={handleFile} />
      {fileName && <div className="text-sm mt-2 text-slate-600">Selected: {fileName}</div>}
    </div>
  )
}
