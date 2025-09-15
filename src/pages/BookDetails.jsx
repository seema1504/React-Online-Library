import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function BookDetails() {
  const { id } = useParams()
  const book = useSelector(state => state.books.list.find(b => b.id === id))

  if (!book) {
    return (
      <div className="space-y-3">
        <p>Book not found.</p>
        <Link className="text-blue-600" to="/books">Back to Browse</Link>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">{book.title}</h1>
      <p className="text-gray-700">by {book.author}</p>
      <p><span className="font-semibold">Category:</span> {book.category}</p>
      <p><span className="font-semibold">Rating:</span> {book.rating}</p>
      <p className="mt-4">{book.description}</p>
      <Link className="text-blue-600" to="/books">Back to Browse</Link>
    </div>
  )
}
