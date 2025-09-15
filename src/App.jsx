import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './store/store'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import BrowseBooks from './pages/BrowseBooks'
import BookDetails from './pages/BookDetails'
import AddBook from './pages/AddBook'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'books', element: <BrowseBooks /> },
      { path: 'books/:category', element: <BrowseBooks /> },
      { path: 'book/:id', element: <BookDetails /> },
      { path: 'add', element: <AddBook /> }
    ]
  },
  { path: '*', element: <NotFound /> }
])

export default function App() {
  return (
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  )
}
