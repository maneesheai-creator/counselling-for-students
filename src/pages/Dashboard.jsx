import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import Students from './Students'
import Analytics from './Analytics'
import StudentProfile from './StudentProfile'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="students" element={<Students />} />
            <Route path="students/:roll" element={<StudentProfile />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="*" element={<Overview />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

function Overview() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 rounded bg-white shadow">Total Students<br/><strong>1200</strong></div>
        <div className="p-4 rounded bg-white shadow">At-risk (High)<br/><strong>42</strong></div>
        <div className="p-4 rounded bg-white shadow">Counselling Pending<br/><strong>18</strong></div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="p-4 bg-white rounded shadow">
          <h4 className="font-semibold mb-2">Quick Actions</h4>
          <div className="flex gap-3">
            <Link to="/dashboard/students" className="px-3 py-2 border rounded">View Students</Link>
            <button className="px-3 py-2 rounded bg-indigo-600 text-white">Upload CSV</button>
            <button className="px-3 py-2 rounded bg-green-600 text-white">Run Bulk Predict</button>
          </div>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <h4 className="font-semibold mb-2">Recent Alerts</h4>
          <ul className="text-sm text-slate-600">
            <li>Roll 204 - 78% risk detected</li>
            <li>Batch 2023 - Spike in absenteeism</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
