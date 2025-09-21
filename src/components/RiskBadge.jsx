import React from 'react'

export default function RiskBadge({ score = 0 }) {
  const pct = Math.round(score * 100)
  const color =
    pct > 70 ? 'bg-red-100 text-red-700'
      : pct > 40 ? 'bg-yellow-100 text-yellow-700'
      : 'bg-green-100 text-green-700'
  return <span className={`px-2 py-1 rounded text-sm font-medium ${color}`}>{pct}%</span>
}
