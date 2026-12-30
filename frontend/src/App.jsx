
import { useState } from 'react'
import './App.css'

function App() {
  const [page, setPage] = useState('Dashboard')
  const [prUrl, setPrUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [reviews, setReviews] = useState([])
  const [result, setResult] = useState(null)

  const reviewPR = () => {
    const url = prUrl.trim()

    if (!/^https:\/\/github\.com\/[^/]+\/[^/]+\/pull\/\d+\/?$/.test(url)) {
      alert('Enter a valid GitHub Pull Request URL')
      return
    }

    setLoading(true)
    setResult(null)

    setTimeout(() => {
      const review = {
        url,
        status: 'Demo Review Completed',
        date: new Date().toLocaleString()
      }

      setReviews(previous => [review, ...previous])
      setResult(review)
      setLoading(false)
    }, 1200)
  }

  const navItems = [
    'Dashboard',
    'Pull Requests',
    'Review History',
    'Settings'
  ]

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>PR<span>Review</span></h2>
        <p className="side-label">WORKSPACE</p>

        {navItems.map(item => (
          <button
            key={item}
            className={`nav-button ${page === item ? 'active' : ''}`}
            onClick={() => setPage(item)}
          >
            {item}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="avatar">NK</div>
          <div>
            <strong>Nandini Kante</strong>
            <small>Developer</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header>
          <div>
            <p className="eyebrow">AI-POWERED CODE INTELLIGENCE</p>
            <h1>{page}</h1>
            <p className="subtitle">
              Review smarter. Find bugs faster. Ship better code.
            </p>
          </div>
          <span className="status">● Frontend Online</span>
        </header>

        {page === 'Dashboard' && (
          <>
            <section className="welcome">
              <div>
                <p className="eyebrow">WELCOME BACK</p>
                <h2>Your intelligent code reviewer is ready.</h2>
                <p>Analyze pull requests and improve code quality.</p>
              </div>
              <div className="welcome-icon">⌘</div>
            </section>

            <section className="review-card">
              <h2>Start a New Code Review</h2>
              <p>Paste your GitHub Pull Request URL.</p>

              <label>GitHub Pull Request URL</label>

              <div className="input-group">
                <input
                  type="url"
                  placeholder="https://github.com/owner/repo/pull/123"
                  value={prUrl}
                  onChange={e => setPrUrl(e.target.value)}
                />

                <button onClick={reviewPR} disabled={loading}>
                  {loading ? 'Analyzing...' : 'Review PR →'}
                </button>
              </div>

              {loading && <p>Preparing demo review...</p>}

              {result && (
                <div className="result">
                  <h3>{result.status}</h3>
                  <p>{result.url}</p>
                  <p>{result.date}</p>
                  <p>Actual AI analysis is not connected yet.</p>
                </div>
              )}
            </section>

            <section className="stats">
              <div className="stat-card">
                <span>Total Reviews</span>
                <h2>{reviews.length}</h2>
                <small>Demo reviews completed</small>
              </div>

              <div className="stat-card">
                <span>Bugs Detected</span>
                <h2>—</h2>
                <small>AI analysis not connected</small>
              </div>

              <div className="stat-card">
                <span>Security Issues</span>
                <h2>—</h2>
                <small>AI analysis not connected</small>
              </div>

              <div className="stat-card">
                <span>Code Quality</span>
                <h2>—</h2>
                <small>Awaiting analysis</small>
              </div>
            </section>
          </>
        )}

        {page === 'Pull Requests' && (
          <section className="activity">
            <h2>Pull Request Management</h2>
            <p>Enter a PR URL on the Dashboard to start a review.</p>
            <button onClick={() => setPage('Dashboard')}>
              + New PR Review
            </button>
          </section>
        )}

        {page === 'Review History' && (
          <section className="activity">
            <h2>Review History</h2>
            {reviews.length === 0 ? (
              <p>No reviews yet. Start your first review!</p>
            ) : (
              reviews.map((review, index) => (
                <div className="result" key={index}>
                  <h3>{review.status}</h3>
                  <p>{review.url}</p>
                  <small>{review.date}</small>
                </div>
              ))
            )}
            <button onClick={() => setPage('Dashboard')}>
              Start New Review
            </button>
          </section>
        )}

        {page === 'Settings' && (
          <section className="activity">
            <h2>Settings</h2>
            <p>Account: Nandini Kante</p>
            <p>Application: Autonomous PR Review Agent</p>
            <p>Mode: Frontend Demo</p>
            <p>Backend: Not connected</p>
            <button onClick={() => {
              setReviews([])
              setResult(null)
              alert('Demo review history cleared')
            }}>
              Clear Review History
            </button>
          </section>
        )}

        <footer>
          Autonomous PR Review Agent · AI-powered code intelligence
        </footer>
      </main>
    </div>
  )
}

export default App
