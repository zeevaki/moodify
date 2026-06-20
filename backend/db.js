// ─────────────────────────────────────────────────────────────────────────────
// db.js — our "database" using a plain JSON file
//
// In production you'd use SQLite or PostgreSQL.
// The pattern is the same: read data, write data, keep it between restarts.
//
// "fs" = File System — built into Node, lets you read/write files on disk.
// ─────────────────────────────────────────────────────────────────────────────
const fs = require('fs')
const path = require('path')

// The JSON file that stores mood history — created automatically if missing
const DB_PATH = path.join(__dirname, 'db.json')

function readDB() {
  if (!fs.existsSync(DB_PATH)) {
    // First run: create an empty database
    fs.writeFileSync(DB_PATH, JSON.stringify({ history: [] }))
  }
  const raw = fs.readFileSync(DB_PATH, 'utf-8')
  return JSON.parse(raw)
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2))
}

// Save one mood pick to history
function saveMood(mood, playlistName) {
  const db = readDB()
  db.history.unshift({          // unshift = add to the FRONT (newest first)
    id: Date.now(),             // use timestamp as a simple unique ID
    mood,
    playlistName,
    createdAt: new Date().toISOString(),
  })
  db.history = db.history.slice(0, 20)  // keep only the last 20 entries
  writeDB(db)
}

// Return all saved history
function getHistory() {
  return readDB().history
}

module.exports = { saveMood, getHistory }
