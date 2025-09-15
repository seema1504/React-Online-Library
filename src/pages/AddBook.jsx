import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addBook } from '../store/booksSlice'
import { useNavigate } from 'react-router-dom'

const categories = ['India IT', 'Startups India', 'AI/Tech', 'Entrepreneurship']

export default function AddBook() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [form, setForm] = useState({ title: '', author: '', category: categories[0], rating: '', description: '' })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')

  const validate = () => {
    const errs = {}
    if (!form.title.trim()) errs.title = 'Title is required'
    if (!form.author.trim()) errs.author = 'Author is required'
    if (!form.category.trim()) errs.category = 'Category is required'
    const ratingNum = Number(form.rating)
    if (!form.rating || Number.isNaN(ratingNum) || ratingNum < 0 || ratingNum > 5) errs.rating = 'Rating must be 0-5'
    if (!form.description.trim()) errs.description = 'Description is required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    dispatch(addBook({
      title: form.title.trim(),
      author: form.author.trim(),
      category: form.category,
      rating: Number(form.rating),
      description: form.description.trim()
    }))
    setSuccess('Book added successfully! Redirecting...')
    setForm({ title: '', author: '', category: categories[0], rating: '', description: '' })
    setTimeout(() => navigate('/books'), 600)
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-xl">
      {success && <div className="bg-green-100 border rounded p-4">{success}</div>}
      <div>
        <label className="block font-medium">Title</label>
        <input className="w-full border rounded px-3 py-2" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
        {errors.title && <p className="text-red-600 text-sm">{errors.title}</p>}
      </div>
      <div>
        <label className="block font-medium">Author</label>
        <input className="w-full border rounded px-3 py-2" value={form.author} onChange={e=>setForm({...form, author:e.target.value})} />
        {errors.author && <p className="text-red-600 text-sm">{errors.author}</p>}
      </div>
      <div>
        <label className="block font-medium">Category</label>
        <select className="w-full border rounded px-3 py-2" value={form.category} onChange={e=>setForm({...form, category:e.target.value})}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.category && <p className="text-red-600 text-sm">{errors.category}</p>}
      </div>
      <div>
        <label className="block font-medium">Rating (0-5)</label>
        <input type="number" step="0.1" min="0" max="5" className="w-full border rounded px-3 py-2" value={form.rating} onChange={e=>setForm({...form, rating:e.target.value})} />
        {errors.rating && <p className="text-red-600 text-sm">{errors.rating}</p>}
      </div>
      <div>
        <label className="block font-medium">Description</label>
        <textarea className="w-full border rounded px-3 py-2" rows={4} value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        {errors.description && <p className="text-red-600 text-sm">{errors.description}</p>}
      </div>
      <button className="px-4 py-2 bg-blue-600 text-white rounded">Add Book</button>
    </form>
  )
}
