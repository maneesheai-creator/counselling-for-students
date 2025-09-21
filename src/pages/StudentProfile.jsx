import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import sampleStudents from '../data/sampleStudents'
import RiskBadge from '../components/RiskBadge'
import CounsellingChat from '../components/CounsellingChat'

export default function StudentProfile() {
  const { roll } = useParams()
  const student = sampleStudents.find(s => s.roll === roll) || sampleStudents[0]
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-4">
      {/* Student Info Card */}
      <div className="flex items-center justify-between bg-white p-4 rounded shadow">
        <div>
          <h3 className="text-xl font-semibold">
            {student.name} ({student.roll})
          </h3>
          <div className="text-sm text-slate-600">
            {student.branch} • Year {student.year}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Risk Level */}
          <RiskBadge score={student.riskScore} />
          {/* Start Counselling Button */}
          <button
            onClick={() => setOpen(true)}
            className="px-3 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Start Counselling
          </button>
        </div>
      </div>

      {/* More Student Details Could Go Here */}
      <div className="bg-white p-4 rounded shadow space-y-2">
        <p className="text-gray-700">
          <span className="font-semibold">Attendance:</span> {student.attendance}%
        </p>
        <p className="text-gray-700">
          <span className="font-semibold">Performance:</span> {student.performance}
        </p>
        <p className="text-gray-700">
          <span className="font-semibold">Risk Factors:</span> {student.riskFactors.join(', ')}
        </p>
      </div>

      {/* Counselling Chat Modal */}
      {open && <CounsellingChat />}
    </div>
  )
}
