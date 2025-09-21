import React from 'react'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import sampleStudents from '../data/sampleStudents'

const COLORS = ['#2dd4bf', '#f59e0b', '#ef4444']

export default function Analytics() {
  const buckets = { low: 0, medium: 0, high: 0 }
  sampleStudents.forEach(s => {
    const p = s.riskScore * 100
    if (p > 70) buckets.high++
    else if (p > 40) buckets.medium++
    else buckets.low++
  })

  const pieData = [
    { name: 'Low', value: buckets.low },
    { name: 'Medium', value: buckets.medium },
    { name: 'High', value: buckets.high }
  ]

  const yearly = [
    { year: '2021', atRisk: 12 },
    { year: '2022', atRisk: 18 },
    { year: '2023', atRisk: 22 },
    { year: '2024', atRisk: 16 }
  ]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <h4 className="font-semibold mb-2">Risk Distribution</h4>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie dataKey="value" data={pieData} innerRadius={50} outerRadius={80} paddingAngle={2}>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <h4 className="font-semibold mb-2">Yearly At-Risk Trend</h4>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yearly}>
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="atRisk" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="p-4 bg-white rounded shadow">
        <h4 className="font-semibold mb-2">Insights (auto)</h4>
        <ul className="text-sm text-slate-600">
          <li>Attendance below 70% correlates strongly with higher dropout risk.</li>
          <li>Financial stress spikes at the end of semester - consider targeted aid.</li>
        </ul>
      </div>
    </div>
  )
}
