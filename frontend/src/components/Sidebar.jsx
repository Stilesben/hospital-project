import React from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/patients', label: 'Patients' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/appointments', label: 'Appointments' },
  { to: '/billing', label: 'Billing' }
]

export default function Sidebar(){
  return (
    <aside className="w-56 bg-white p-4 h-screen shadow">
      <h2 className="font-bold mb-4">Hospital MVP</h2>
      <nav className="space-y-2">
        {links.map(l=> (
          <NavLink key={l.to} to={l.to} className={({isActive}) => isActive ? 'block px-2 py-1 rounded bg-blue-100' : 'block px-2 py-1 rounded hover:bg-gray-100'}>{l.label}</NavLink>
        ))}
      </nav>
    </aside>
  )
}
