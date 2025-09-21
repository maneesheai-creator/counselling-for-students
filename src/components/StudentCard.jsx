import React from 'react'
import RiskBadge from './RiskBadge'
import { Link } from 'react-router-dom'

export default function StudentCard({ student }) {
  return (
    <div className="p-4 border rounded flex items-center justify-between bg-white">
      <div>
        <div className="font-semibold">
          {student.name} <span className="text-sm text-slate-500">({student.roll})</span>
        </div>
        <div className="text-sm text-slate-500">
          Branch: {student.branch} • Year: {student.year}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <RiskBadge score={student.riskScore} />
        <Link to={`/dashboard/students/${student.roll}`} className="px-3 py-1 border rounded">View</Link>
      </div>
    </div>
  )
}
