// ─────────────────────────────────────────────────────────────────────────────
// MoodForm.jsx
//
// A controlled form — React owns the selected value, not the browser.
// "controlled" means useState tracks the input, so the value always matches
// what React has stored. Compare to the old HTML form where the browser
// managed the value and you just read it on submit.
// ─────────────────────────────────────────────────────────────────────────────
import { useState } from 'react'

const MOODS = [
  { value: 'happy',    emoji: '😊', label: 'Happy' },
  { value: 'sad',      emoji: '😢', label: 'Sad' },
  { value: 'energetic',emoji: '⚡', label: 'Energetic' },
  { value: 'chill',    emoji: '😌', label: 'Chill' },
]

export default function MoodForm({ onSubmit }) {
  const [mood, setMood] = useState('happy')

  function handleSubmit(e) {
    e.preventDefault()    // stop the browser from reloading the page
    onSubmit(mood)        // pass the mood up to App.jsx
  }

  return (
    <div className="card mood-form">
      <form onSubmit={handleSubmit}>
        <select value={mood} onChange={e => setMood(e.target.value)}>
          {MOODS.map(m => (
            <option key={m.value} value={m.value}>
              {m.emoji} {m.label}
            </option>
          ))}
        </select>
        <button type="submit">Get My Playlist →</button>
      </form>
    </div>
  )
}
