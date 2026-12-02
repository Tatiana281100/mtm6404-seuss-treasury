import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'

function BookDetails() {
  const { id } = useParams()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Get the selected book using its ID.
  useEffect(() => {
    let active = true

    setLoading(true)
    setError('')
    setBook(null)

    fetch('https://seussology.info/api/books/' + id)
      .then(response => {
        if (response.ok) {
          return response.json()
        }

        return null
      })
      .then(data => {
        if (active) {
          if (data === null || !data.title) {
            setError('This book could not be found.')
          } else {
            setBook(data)
          }

          setLoading(false)
        }
      })
      .catch(() => {
        if (active) {
          setError('This book could not be found.')
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [id])

  return (
    <section className="details-page">
      <Link to="/" className="back-button">
        ← Back to the library
      </Link>

      {loading && (
        <p className="status-message" role="status">
          Opening a new adventure...
        </p>
      )}

      {error && (
        <p className="status-message" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && book && (
        <div className="details-layout">
          <div className="details-cover-card">
            <span className="details-decoration" aria-hidden="true">
              ✿
            </span>

            <img
              src={book.image}
              alt={book.title}
              className="details-cover"
            />

            <p>From the Seuss Treasury collection</p>
          </div>

          <div className="details-information">
            <p className="eyebrow">
              A little story with a big imagination
            </p>

            <h1>{book.title}</h1>

            <p className="author-name">By Dr. Seuss</p>

            <span className="year-label">
              Published in {book.year_published}
            </span>

            <div className="decorative-divider" aria-hidden="true">
              ❧ ✿ ❧
            </div>

            <h2>About this story</h2>

            <p className="book-description">
              {book.description || 'No description available.'}
            </p>

            <Link to="/" className="primary-button">
              Discover more stories
            </Link>
          </div>
        </div>
      )}
    </section>
  )
}

export default BookDetails
