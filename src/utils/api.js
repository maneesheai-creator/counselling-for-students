// Placeholder API functions - replace with real backend later
export async function predictStudent(payload) {
  await new Promise(r => setTimeout(r, 400))
  const attendance = payload.attendance ?? 80
  const cgpa = payload.cgpa ?? 7.5
  const financial = payload.financialStress ?? 0.2
  const risk = Math.min(1, Math.max(0,
    (100 - attendance) / 100 * 0.6 +
    (7.5 - cgpa) / 10 +
    financial * 0.4
  ))
  const suggestion =
    risk > 0.7 ? 'Immediate counselling + financial aid review'
      : risk > 0.4 ? 'Assign mentor and follow-up'
      : 'Monitor and encourage'
  return { risk, suggestion }
}

export async function bulkPredict(csvRows) {
  return csvRows.map(row => ({ ...row, riskScore: Math.random() }))
}
