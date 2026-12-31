import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="flex flex-wrap items-center justify-between border-b px-4 py-3 sm:px-6 sm:py-4">
      <Link to="/" className="text-2xl font-bold text-green-700">EcoShift</Link>
      <button className="text-3xl sm:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        ☰
      </button>
      <div
        className={`${open ? 'flex' : 'hidden'} w-full flex-col items-end gap-3 pt-3 sm:flex sm:w-auto sm:flex-1 sm:flex-row sm:items-center sm:pt-0`}
        onClick={() => setOpen(false)}
      >
        <div className="flex flex-col items-end gap-3 sm:mx-auto sm:flex-row sm:gap-6">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  )
}