// ─────────────────────────────────────────────────────────────────────────────
// COMPARE THIS TO moodify-cli/server.js
//
// Old (raw http):  manual routing, manual body parsing, 80+ lines of plumbing
// New (Express):   same features, 40 lines, all the boring stuff is handled
// ─────────────────────────────────────────────────────────────────────────────
const express = require('express')
const cors = require('cors')
const playlists = require('./data')
const { saveMood, getHistory } = require('./db')

const app = express()

// ─────────────────────────────────────────────────────────────────────────────
// MIDDLEWARE — code that runs on EVERY request before it hits your routes
//
// Think of middleware as a checkpoint. Every request passes through it.
//
// express.json()  → automatically reads the request body and parses JSON
//                   (replaces the 15-line "collect chunks" code from before)
//
// cors()          → allows the frontend (port 5173) to call this backend (3001)
//                   Browsers block cross-origin requests by default for security.
//                   CORS = Cross-Origin Resource Sharing — you're saying "it's okay"
// ─────────────────────────────────────────────────────────────────────────────
app.use(cors())
app.use(express.json())

// ─────────────────────────────────────────────────────────────────────────────
// ROUTE 1: GET /api/moods
//
// Returns the list of available moods so the frontend can build the dropdown.
// Keeping data in one place (data.js) means the frontend never gets out of sync.
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/moods', (req, res) => {
  res.json({ moods: Object.keys(playlists) })
})

// ─────────────────────────────────────────────────────────────────────────────
// ROUTE 2: POST /api/recommend
//
// Frontend sends: { "mood": "happy" }
// Backend returns: the full playlist object + saves it to history
//
// req.body.mood works because express.json() middleware already parsed the body.
// Compare to the old code where you had to collect chunks and use URLSearchParams.
// ─────────────────────────────────────────────────────────────────────────────
app.post('/api/recommend', (req, res) => {
  const { mood } = req.body

  if (!mood || !playlists[mood]) {
    return res.status(400).json({ error: `"${mood}" is not a valid mood.` })
  }

  const playlist = playlists[mood]
  saveMood(mood, playlist.name)

  res.json({ mood, playlist })
})

// ─────────────────────────────────────────────────────────────────────────────
// ROUTE 3: GET /api/history
//
// Returns the last 20 mood picks, newest first.
// The frontend will display these so you can see your mood over time.
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/history', (req, res) => {
  res.json({ history: getHistory() })
})

// ─────────────────────────────────────────────────────────────────────────────
// Start the server on port 3001
// (3000 is taken by the old CLI server — using 3001 to avoid conflict)
// ─────────────────────────────────────────────────────────────────────────────
const PORT = 3001
app.listen(PORT, () => {
  console.log(`\n🎵  Moodify API running at http://localhost:${PORT}\n`)
  console.log('Routes:')
  console.log(`  GET  http://localhost:${PORT}/api/moods`)
  console.log(`  POST http://localhost:${PORT}/api/recommend`)
  console.log(`  GET  http://localhost:${PORT}/api/history\n`)
})
