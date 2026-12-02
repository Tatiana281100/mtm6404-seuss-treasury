import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Link } from 'react-router-dom'

import App from './App'
import Books from './pages/Books'
import BookDetails from './pages/BookDetails'
import Quotes from './pages/Quotes'
import './index.css'

function NotFound() {
  return (
    <section className="status-message">
      <h1>Oops! We got a little lost.</h1>

      <p>This page seems to have wandered away.</p>

      <Link to="/" className="primary-button">
        Back to the library
      </Link>
    </section>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/', element: <Books /> },
      { path: '/books/:id', element: <BookDetails /> },
      { path: '/quotes', element: <Quotes /> },
      { path: '*', element: <NotFound /> }
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
