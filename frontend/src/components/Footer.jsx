import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="flex items-center justify-between gap-3 bg-green-900 px-4 py-6 text-xs text-green-100 sm:px-6 sm:text-base">
      <div>
        <a href="mailto:contact@ecoshift.example">contact@ecoshift.example</a>
        <p>© 2026 EcoShift</p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
        <Link to="/about">About</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
        <a href="#">GitHub</a>
        <a href="#">LinkedIn</a>
        <a href="#">Twitter</a>
      </div>
    </footer>
  )
}