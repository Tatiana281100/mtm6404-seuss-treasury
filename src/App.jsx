import { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'

import Books from './pages/Books'
import BookDetails from './pages/BookDetails'
import Quotes from './pages/Quotes'

import './App.css'

function App() {
  const [loraxMode, setLoraxMode] = useState(false)
  const location = useLocation()

  // Secret keyboard command
  useEffect(() => {
    setLoraxMode(false)

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setLoraxMode(false)
      }

      // Only activate the secret in the library
      if (location.pathname !== '/') {
        return
      }

      // Do not activate while using form fields
      if (
        event.target.tagName === 'INPUT' ||
        event.target.tagName === 'TEXTAREA' ||
        event.target.tagName === 'SELECT' ||
        event.target.isContentEditable
      ) {
        return
      }

      if (
        event.key.toLowerCase() === 'l' &&
        !event.ctrlKey &&
        !event.altKey &&
        !event.metaKey &&
        !event.repeat
      ) {
        setLoraxMode(true)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [location.pathname])

  return (
    <div className={loraxMode ? 'app lorax-active' : 'app'}>

      {/* Botanical background decorations */}
      <div className="garden" aria-hidden="true">
        <span className="garden-plant plant-one">❧</span>
        <span className="garden-plant plant-two">✿</span>
        <span className="garden-plant plant-three">❦</span>
        <span className="garden-plant plant-four">❀</span>
        <span className="garden-plant plant-five">❧</span>
        <span className="garden-plant plant-six">✾</span>
        <span className="garden-plant plant-seven">❦</span>
        <span className="garden-plant plant-eight">✿</span>
        <span className="garden-plant plant-nine">❧</span>
        <span className="garden-plant plant-ten">❀</span>
      </div>

      {/* Main website */}
      <div className="site-content" aria-hidden={loraxMode}>
        <Header />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Books />} />

            <Route
              path="/books/:id"
              element={<BookDetails />}
            />

            <Route path="/quotes" element={<Quotes />} />

            <Route
              path="*"
              element={
                <section className="status-message">
                  <h1>Oops! We got a little lost.</h1>

                  <p>
                    This page seems to have wandered away.
                  </p>

                  <Link to="/" className="primary-button">
                    Back to the library
                  </Link>
                </section>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>

      {/* Secret Lorax mode */}
      {loraxMode && (
        <section
          className="lorax-scene"
          role="dialog"
          aria-label="Secret Lorax mode"
          aria-modal="true"
        >
          <div className="lorax-speech">
            <p className="secret-label">
              ✦ You found the secret! ✦
            </p>

            <blockquote>
              Unless someone like you cares a whole awful
              lot, nothing is going to get better. It's not.
            </blockquote>

            <p className="lorax-attribution">
              — The Lorax, Dr. Seuss
            </p>
          </div>

          <img
            src={import.meta.env.BASE_URL + 'images/lorax.png'}
            alt="The Lorax with his arms raised"
            className="lorax-character"
          />

          <button
            className="primary-button lorax-return"
            onClick={() => setLoraxMode(false)}
            autoFocus
          >
            Back to the library
          </button>

          <p className="escape-hint">
            Press ESC to return
          </p>
        </section>
      )}
    </div>
  )
}

export default App