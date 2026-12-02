import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Books() {
  const [books, setBooks] = useState([])
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('original')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  // Get all books from the API.
  useEffect(() => {
    fetch('https://seussology.info/api/books')
      .then(response => {
        if (response.ok) {
          return response.json()
        }

        return null
      })
      .then(data => {
        if (data === null) {
          setError('The books could not be loaded. Please try again.')
        } else {
          setBooks(data)
        }

        setLoading(false)
      })
      .catch(() => {
        setError('The books could not be loaded. Please try again.')
        setLoading(false)
      })
  }, [])

  // Search books by title.
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  )

  // Compare titles using the method from class.
  function compareTitles(a, b) {
    if (a.title.toLowerCase() < b.title.toLowerCase()) {
      return -1
    }

    if (a.title.toLowerCase() > b.title.toLowerCase()) {
      return 1
    }

    return 0
  }

  if (sort === 'az') {
    filteredBooks.sort(compareTitles)
  }

  if (sort === 'za') {
    filteredBooks.sort((a, b) => compareTitles(b, a))
  }

  if (sort === 'oldest') {
    filteredBooks.sort((a, b) =>
      a.year_published - b.year_published
    )
  }

  if (sort === 'newest') {
    filteredBooks.sort((a, b) =>
      b.year_published - a.year_published
    )
  }

  // Open a random book.
  function randomBook() {
    if (books.length > 0) {
      const randomIndex = Math.floor(
        Math.random() * books.length
      )

      navigate('/books/' + books[randomIndex].id)
    }
  }

  return (
    <section className="books-page">
      <div className="hero">
        <span className="hero-flower flower-left" aria-hidden="true">
          ✿
        </span>

        <span className="hero-flower flower-right" aria-hidden="true">
          ❀
        </span>

        <p className="eyebrow">
          Welcome to a world of imagination
        </p>

        <h1 className="hero-title" aria-label="Seuss Treasury">
          <span aria-hidden="true">S</span>
          <span aria-hidden="true">e</span>
          <span aria-hidden="true">u</span>
          <span aria-hidden="true">s</span>
          <span aria-hidden="true">s</span>

          <span className="title-second-line" aria-hidden="true">
            Treasury
          </span>
        </h1>

        <p className="hero-description">
          A curious little library filled with wonderful stories,
          extraordinary characters and big ideas.
        </p>

        <button
          className="primary-button"
          onClick={randomBook}
          disabled={loading || books.length === 0}
        >
          ✦ Surprise me with a book!
        </button>
      </div>

      <div className="library-heading">
        <p className="eyebrow">Once upon a time...</p>

        <h2>The Little Book Forest</h2>

        <p>Pick a book and let your imagination wander.</p>
      </div>

      <div className="library-controls">
        <div className="control-group">
          <label htmlFor="search">Find a story</label>

          <input
            id="search"
            type="search"
            placeholder="Search for a book..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </div>

        <div className="control-group">
          <label htmlFor="sort">Sort books</label>

          <select
            id="sort"
            value={sort}
            onChange={event => setSort(event.target.value)}
          >
            <option value="original">Default order</option>
            <option value="az">Title: A to Z</option>
            <option value="za">Title: Z to A</option>
            <option value="oldest">Oldest first</option>
            <option value="newest">Newest first</option>
          </select>
        </div>
      </div>

      {loading && (
        <p className="status-message" role="status">
          Growing our little book forest...
        </p>
      )}

      {error && (
        <p className="status-message" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && (
        <p className="book-count" role="status">
          {filteredBooks.length} of {books.length} books
        </p>
      )}

      {!loading && !error && filteredBooks.length === 0 && (
        <p className="status-message">
          No books found. Try another title!
        </p>
      )}

      <div className="books-grid">
        {filteredBooks.map(book => (
          <article className="book-card" key={book.id}>
            <span className="card-decoration" aria-hidden="true">
              ✿
            </span>

            <Link
              to={'/books/' + book.id}
              className="book-cover-link"
            >
              <img
                className="book-cover"
                src={book.image}
                alt={book.title}
              />
            </Link>

            <div className="book-card-content">
              <span className="year-label">
                {book.year_published}
              </span>

              <h3>{book.title}</h3>

              <Link
                className="text-link"
                to={'/books/' + book.id}
              >
                Explore this story →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Books
