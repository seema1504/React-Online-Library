import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialBooks = [
  {
    id: '1',
    title: 'The Outsourcer',
    author: 'Dinesh C. Sharma',
    category: 'India IT',
    rating: 4.4,
    description: "Explores the history of India's IT industry, from its early days to the liberalization era."
  },
  {
    id: '2',
    title: 'In Flight of the Unicorns',
    author: 'Soum Paul',
    category: 'Startups India',
    rating: 4.2,
    description: 'A look at the trajectory of Indian startups, their challenges, and future potential.'
  },
  {
    id: '3',
    title: 'The Coming Wave',
    author: 'Mustafa Suleyman',
    category: 'AI/Tech',
    rating: 4.6,
    description: 'Discusses the future of AI and its impact on society.'
  },
  {
    id: '4',
    title: 'The Big Nine',
    author: 'Amy Webb',
    category: 'AI/Tech',
    rating: 4.3,
    description: 'Examines the growing influence of major tech companies on AI development.'
  },
  {
    id: '5',
    title: 'Power and Prediction',
    author: 'Ajay Agrawal, Joshua Gans, and Avi Goldfarb',
    category: 'AI/Tech',
    rating: 4.5,
    description: 'A book on the disruptive economics of AI.'
  },
  {
    id: '6',
    title: 'The Lean Startup',
    author: 'Eric Ries',
    category: 'Entrepreneurship',
    rating: 4.7,
    description: 'A must-read for entrepreneurs on how to build innovative and successful businesses.'
  }
]

const booksSlice = createSlice({
  name: 'books',
  initialState: {
    list: initialBooks
  },
  reducers: {
    addBook: {
      reducer(state, action) {
        state.list.unshift(action.payload)
      },
      prepare(book) {
        return {
          payload: {
            id: nanoid(),
            ...book
          }
        }
      }
    }
  }
})

export const { addBook } = booksSlice.actions
export default booksSlice.reducer
