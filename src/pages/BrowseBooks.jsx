import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useMemo, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { makeSelectFilteredBooks } from '../store/selectors'

export default function BrowseBooks() {
  const { category } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const qParam = searchParams.get('q') || ''
  const [input, setInput] = useState(qParam)
  const [debounced, setDebounced] = useState(qParam)

  useEffect(() => {
    setInput(qParam)
    setDebounced(qParam)
  }, [qParam])

  useEffect(() => {
    const id = setTimeout(() => setDebounced(input), 250)
    return () => clearTimeout(id)
  }, [input])

  useEffect(() => {
    if (debounced) setSearchParams({ q: debounced })
    else setSearchParams({})
  }, [debounced, setSearchParams])

  const selectFiltered = useMemo(() => makeSelectFilteredBooks(category, debounced), [category, debounced])
  const filtered = useSelector(selectFiltered)

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Browse Books {category ? `- ${decodeURIComponent(category)}` : ''}</h1>

      <div className="flex gap-2">
        <input
          className="flex-1 border rounded px-3 py-2"
          placeholder="Search by title, author, or description"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Link to="/books" className="px-3 py-2 border rounded">Clear</Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filtered.map(book => (
          <div key={book.id} className="bg-white border rounded p-4 shadow-sm">
            <h3 className="font-semibold">{book.title}</h3>
            <p className="text-sm text-gray-600">by {book.author}</p>
            <p className="text-sm mt-2">Category: {book.category}</p>
            <p className="text-sm">Rating: {book.rating}</p>
            <Link className="text-blue-600 mt-3 inline-block" to={`/book/${book.id}`}>View Details</Link>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-gray-600">No books match your search.</div>
        )}
      </div>
    </div>
  )
}
