import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Quotes() {
  const [quotes, setQuotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Get ten random quotes from the API.
  function getQuotes() {
    setLoading(true)
    setError('')

    fetch('https://seussology.info/api/quotes/random/10')
      .then(response => {
        if (response.ok) {
          return response.json()
        }

        return null
      })
      .then(data => {
        if (data === null) {
          setQuotes([])
          setError('The quotes could not be loaded. Try again!')
        } else {
          setQuotes(data)
        }

        setLoading(false)
      })
      .catch(() => {
        setQuotes([])
        setError('The quotes could not be loaded. Try again!')
        setLoading(false)
      })
  }

  useEffect(() => {
    getQuotes()
  }, [])

  return (
    <section className="quotes-page">
      <div className="quotes-hero">
        <span className="large-quote-mark" aria-hidden="true">
          “
        </span>

        <p className="eyebrow">Words that grow with us</p>

        <h1>Little Words, Big Ideas</h1>

        <p>
          Discover ten little pieces of wisdom from the
          imaginative world of Dr. Seuss.
        </p>

        <button
          className="primary-button"
          onClick={getQuotes}
          disabled={loading}
        >
          ✦ Discover new quotes
        </button>
      </div>

      {loading && (
        <p className="status-message" role="status">
          Finding a little inspiration...
        </p>
      )}

      {error && (
        <p className="status-message" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="quotes-grid">
          {quotes.map((quote, index) => (
            <article
              className="quote-card"
              key={quote.id + '-' + index}
            >
              <span className="quote-number">
                {index + 1}
              </span>

              <span className="quotation-mark" aria-hidden="true">
                “
              </span>

              <blockquote>{quote.text}</blockquote>

              {quote.book && (
                <Link
                  to={'/books/' + quote.book.id}
                  className="quote-source"
                >
                  — {quote.book.title}
                </Link>
              )}

              <span className="quote-flower" aria-hidden="true">
                ❀
              </span>
            </article>
          ))}
        </div>
      )}

      <div className="quotes-bottom">
        <Link to="/" className="back-button">
          ← Back to the library
        </Link>
      </div>
    </section>
  )
}

export default Quotes
