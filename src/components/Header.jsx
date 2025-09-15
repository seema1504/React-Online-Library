import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded ${isActive ? 'bg-blue-600 text-white' : 'text-blue-600 hover:bg-blue-100'}`

  return (
    <header className="border-b">
      <div className="max-w-5xl mx-auto flex items-center justify-between p-4">
        <Link to="/" className="font-bold text-xl">Online Library</Link>
        <nav className="space-x-2">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          <NavLink to="/books" className={linkClass}>Browse Books</NavLink>
          <NavLink to="/add" className={linkClass}>Add Book</NavLink>
        </nav>
      </div>
    </header>
  )
}
