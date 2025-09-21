import React from 'react'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <div className="flex items-center justify-between px-6 py-3 border-b bg-white">
      <div className="flex items-center gap-4">
        <button className="p-2 rounded hover:bg-slate-100">☰</button>
        <h3 className="font-bold">Dropout Defenders</h3>
      </div>

      <div className="flex items-center gap-4">
        <input placeholder="Search students, id or subject..." className="px-3 py-2 border rounded w-64" />
        <div className="flex items-center gap-3">
          <div className="text-sm text-slate-600">{user?.name}</div>
          <button onClick={logout} className="text-sm px-3 py-1 border rounded">Logout</button>
        </div>
      </div>
    </div>
  )
}
