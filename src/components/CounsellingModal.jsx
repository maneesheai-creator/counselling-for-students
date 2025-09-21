import React, { useState } from 'react'

export default function CounsellingModal({ open, onClose, student }) {
  const [note, setNote] = useState('')
  if (!open) return null
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 w-96 rounded">
        <h4 className="font-semibold mb-2">Schedule Counselling</h4>
        <div className="text-sm mb-3">Student: {student?.name}</div>
        <label className="block text-sm mb-1">Notes / Plan</label>
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1 border rounded">Cancel</button>
          <button
            className="px-3 py-1 rounded bg-indigo-600 text-white"
            onClick={() => { alert('Scheduled (demo)'); onClose() }}
          >
            Schedule
          </button>
        </div>
      </div>
    </div>
  )
}
