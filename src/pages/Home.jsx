import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

const categories = ['India IT', 'Startups India', 'AI/Tech', 'Entrepreneurship']

export default function Home() {
  const popular = useSelector(state => state.books.list.slice(0, 3))

  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="text-3xl font-bold mb-2">Welcome to the Online Library</h1>
        <p className="text-gray-600">Discover books by category, search, and add your own.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Categories</h2>
        <div className="flex gap-3 flex-wrap">
          {categories.map(cat => (
            <Link key={cat} to={`/books/${encodeURIComponent(cat)}`} className="px-4 py-2 bg-white border rounded shadow-sm hover:shadow">
              {cat}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Popular Books</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {popular.map(book => (
            <div key={book.id} className="bg-white border rounded p-4 shadow-sm">
              <h3 className="font-semibold">{book.title}</h3>
              <p className="text-sm text-gray-600">by {book.author}</p>
              <p className="text-sm mt-2">Rating: {book.rating}</p>
              <Link className="text-blue-600 mt-3 inline-block" to={`/book/${book.id}`}>View Details</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
