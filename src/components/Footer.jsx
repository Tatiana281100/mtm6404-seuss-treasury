import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-decoration" aria-hidden="true">
        ❧ ✿ ❧
      </div>

      <h2>Seuss Treasury</h2>

      <p>
        Little books, big dreams and endless imagination.
      </p>

      <div className="footer-links">
        <Link to="/">Books</Link>
        <Link to="/quotes">Quotes</Link>
      </div>

      <p className="secret-hint">
        Psst... some letters have a little more magic than others.
      </p>

      <p className="footer-credit">
        Designed and developed by Ayelen Tatiana Ruggirello
      </p>

      <p className="footer-credit">
        MTM6404 | Algonquin College | 2026
      </p>

      <p className="footer-credit">
        Book information provided by the{' '}
        <a
          href="https://seussology.info"
          target="_blank"
          rel="noreferrer"
        >
          Seussology API
        </a>
      </p>
    </footer>
  )
}

export default Footer