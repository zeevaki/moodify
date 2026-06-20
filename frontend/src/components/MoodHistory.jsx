// ─────────────────────────────────────────────────────────────────────────────
// MoodHistory.jsx
//
// Fetches the mood history from the backend and displays it.
//
// useEffect — runs code AFTER the component appears on screen.
// Here we use it to fetch history from the API when the component loads.
// Without useEffect, you'd be calling fetch while React is still rendering,
// which causes bugs.
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect } from 'react'

export default function MoodHistory() {
  const [history, setHistory] = useState([])

  useEffect(() => {
    fetch('http://localhost:3001/api/history')
      .then(res => res.json())
      .then(data => setHistory(data.history))
      .catch(() => {})  // silently fail — history is nice-to-have, not critical
  }, [])
  // The [] means "run this effect once, when the component first appears"
  // (App.jsx passes a new key= prop each time a mood is submitted,
  //  which unmounts+remounts this component, triggering a fresh fetch)

  function timeAgo(isoString) {
    const seconds = Math.floor((Date.now() - new Date(isoString)) / 1000)
    if (seconds < 60)  return 'just now'
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    return `${Math.floor(seconds / 3600)}h ago`
  }

  return (
    <div className="card history">
      <h3>Recent Moods</h3>
      {history.length === 0 ? (
        <p className="empty">No history yet. Pick a mood!</p>
      ) : (
        history.map(item => (
          <div key={item.id} className="history-item">
            <span className="mood-label">{item.mood}</span>
            <span className="time">{timeAgo(item.createdAt)}</span>
          </div>
        ))
      )}
    </div>
  )
}
