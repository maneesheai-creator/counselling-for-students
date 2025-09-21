import React, { useState } from 'react'
import { predictStudent } from '../utils/api'

export default function PredictionForm() {
  const [form, setForm] = useState({ attendance: 80, cgpa: 7.5, financialStress: 0 })
  const [result, setResult] = useState(null)

  async function submit(e) {
    e.preventDefault()
    const res = await predictStudent(form)
    setResult(res)
  }

  return (
    <div className="p-4 border rounded bg-white">
      <h4 className="font-semibold mb-3">Quick Predict</h4>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label className="text-sm">Attendance (%)</label>
          <input
            type="number"
            value={form.attendance}
            onChange={e => setForm({ ...form, attendance: Number(e.target.value) })}
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="text-sm">CGPA</label>
          <input
            type="number"
            step="0.01"
            value={form.cgpa}
            onChange={e => setForm({ ...form, cgpa: Number(e.target.value) })}
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="text-sm">Financial Stress (0-1)</label>
          <input
            type="number"
            step="0.01"
            max="1"
            min="0"
            value={form.financialStress}
            onChange={e => setForm({ ...form, financialStress: Number(e.target.value) })}
            className="w-full p-2 border rounded"
          />
        </div>
        <button className="px-4 py-2 rounded bg-indigo-600 text-white">Predict</button>
      </form>

      {result && (
        <div className="mt-4 p-3 rounded bg-slate-50">
          <div className="text-sm">Predicted dropout risk: <strong>{Math.round(result.risk * 100)}%</strong></div>
          <div className="text-sm text-slate-600">Suggested action: {result.suggestion}</div>
        </div>
      )}
    </div>
  )
}
