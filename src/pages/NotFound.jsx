import { Link, useLocation } from 'react-router-dom'

export default function NotFound() {
  const location = useLocation()
  return (
    <div className="min-h-screen grid place-items-center bg-gray-50 p-6">
      <div className="max-w-xl text-center bg-white border rounded p-8 shadow-sm">
        <h1 className="text-3xl font-bold mb-2">404 - Page Not Found</h1>
        <p className="text-gray-700">The route <span className="font-mono">{location.pathname}</span> does not exist.</p>
        <Link className="inline-block mt-6 px-4 py-2 bg-blue-600 text-white rounded" to="/">Go to Home</Link>
      </div>
    </div>
  )
}
