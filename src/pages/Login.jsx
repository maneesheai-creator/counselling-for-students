import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const [name, setName] = useState('')
  const [role, setRole] = useState('faculty')

  function submit(e) {
    e.preventDefault()
    // dummy login
    login({ name: name || 'Priya', role })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <form onSubmit={submit} className="w-full max-w-md p-8 bg-white rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">Sign in</h2>
        <label className="block mb-2">Name</label>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full p-2 border rounded mb-3"
          placeholder="Your name"
        />

        <label className="block mb-2">Role</label>
        <select
          value={role}
          onChange={e => setRole(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        >
          <option value="faculty">Faculty</option>
          <option value="counsellor">Counsellor</option>
          <option value="admin">Admin</option>
        </select>

        <button className="w-full py-2 rounded bg-indigo-600 text-white">Sign in</button>
      </form>
    </div>
  )
}
