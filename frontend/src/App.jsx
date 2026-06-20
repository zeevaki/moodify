// ─────────────────────────────────────────────────────────────────────────────
// App.jsx — the root component
//
// This is what the user sees. Three states:
//   1. "idle"    → show the mood form
//   2. "loading" → show a spinner while waiting for the API
//   3. "result"  → show the playlist
//
// useState lets us track which state we're in and re-render when it changes.
// ─────────────────────────────────────────────────────────────────────────────
import { useState } from 'react'
import MoodForm from './components/MoodForm'
import PlaylistResult from './components/PlaylistResult'
import MoodHistory from './components/MoodHistory'
import './App.css'

export default function App() {
  const [result, setResult] = useState(null)    // playlist returned from API
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [historyKey, setHistoryKey] = useState(0)  // increment to refresh history

  // ─────────────────────────────────────────────────────────────────────────
  // handleSubmit — called when the user picks a mood and clicks the button
  //
  // This is the moment the frontend talks to the backend.
  // "fetch" is the browser's built-in tool for making HTTP requests.
  //
  // Without Express/backend, the mood would disappear on page refresh.
  // With our backend, it gets saved to db.json and persists.
  // ─────────────────────────────────────────────────────────────────────────
  async function handleSubmit(mood) {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      // POST request to our Express backend
      const response = await fetch('http://localhost:3001/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mood }),
        // JSON.stringify turns { mood: "happy" } into the string '{"mood":"happy"}'
        // The backend's express.json() middleware turns it back into an object
      })

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err.error || 'Something went wrong')
      }

      const data = await response.json()
      setResult(data)
      setHistoryKey(k => k + 1)  // tell MoodHistory to refresh
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header>
        <h1>🎵 Moodify</h1>
        <p>Pick your mood — get your playlist.</p>
      </header>

      <main>
        <div className="left-panel">
          {!result && !loading && (
            <MoodForm onSubmit={handleSubmit} />
          )}

          {loading && (
            <div className="loading">Finding your vibe...</div>
          )}

          {error && (
            <div className="error">
              <p>{error}</p>
              <button onClick={() => setError(null)}>Try again</button>
            </div>
          )}

          {result && (
            <PlaylistResult
              playlist={result.playlist}
              mood={result.mood}
              onReset={() => setResult(null)}
            />
          )}
        </div>

        <div className="right-panel">
          {/* key={historyKey} forces MoodHistory to re-fetch when we submit */}
          <MoodHistory key={historyKey} />
        </div>
      </main>
    </div>
  )
}
