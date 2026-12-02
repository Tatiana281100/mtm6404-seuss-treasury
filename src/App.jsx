import { useState, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [loraxMode, setLoraxMode] = useState(false)
  const location = useLocation()

  // The secret only works on the books page.
  useEffect(() => {
    setLoraxMode(false)

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setLoraxMode(false)
      }

      if (location.pathname !== '/') {
        return
      }

      // Ignore typing in form fields.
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
      {/* Botanical background */}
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

      {/* Shared layout for all pages */}
      <div className="site-content" aria-hidden={loraxMode}>
        <Header />

        <main className="main-content">
          <Outlet />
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
            src="/images/lorax.png"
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
