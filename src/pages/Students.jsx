import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import StudentCard from '../components/StudentCard'
import UploadCSV from '../components/UploadCSV'
import PredictionForm from '../components/PredictionForm'
import sampleStudents from '../data/sampleStudents'

export default function Students() {
  const [query, setQuery] = useState('')
  const [preview, setPreview] = useState(null)
  const students = useMemo(() => sampleStudents, [])
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(query.toLowerCase()) || s.roll.includes(query)
  )

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <div className="flex items-center gap-3 mb-3">
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search students"
              className="p-2 border rounded w-full"
            />
            <Link to="/dashboard/students/new" className="px-3 py-2 border rounded">Add</Link>
          </div>

          <div className="space-y-2">
            {filtered.map(s => <StudentCard key={s.roll} student={s} />)}
          </div>
        </div>

        <div className="space-y-4">
          <UploadCSV onPreview={setPreview} />
          {preview && <pre className="text-xs bg-white p-2 rounded whitespace-pre-wrap">{preview}</pre>}
          <PredictionForm />
        </div>
      </div>
    </div>
  )
}
