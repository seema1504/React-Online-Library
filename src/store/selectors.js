import { createSelector } from '@reduxjs/toolkit'

export const selectBooks = state => state.books.list

export const makeSelectFilteredBooks = (category, query) => createSelector(
  [selectBooks],
  (books) => {
    const normalizedCategory = category ? decodeURIComponent(category).toLowerCase() : null
    const normalizedQuery = (query || '').trim().toLowerCase()
    return books.filter(b => {
      const matchesCategory = normalizedCategory ? b.category.toLowerCase() === normalizedCategory : true
      if (!normalizedQuery) return matchesCategory
      const haystack = `${b.title} ${b.author} ${b.description}`.toLowerCase()
      const matchesQuery = haystack.includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })
  }
)
