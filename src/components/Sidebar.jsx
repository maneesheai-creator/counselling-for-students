import React from 'react'
import { NavLink } from 'react-router-dom'

const nav = [
  { to: '/dashboard', label: 'Overview' },
  { to: '/dashboard/students', label: 'Students' },
  { to: '/dashboard/analytics', label: 'Analytics' },
  { to: '/dashboard/reports', label: 'Reports' },
  { to: '/dashboard/settings', label: 'Settings' }
]

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r min-h-[calc(100vh-64px)]">
      <nav className="p-4 flex flex-col gap-2">
        {nav.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `px-3 py-2 rounded ${isActive ? 'bg-indigo-50 font-semibold' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
