// PlaylistResult.jsx — shows the playlist returned from the backend
//
// "playlist" and "mood" come from the API response.
// "onReset" is a function from App.jsx that resets the page back to the form.
export default function PlaylistResult({ playlist, mood, onReset }) {
  return (
    <div className="card result">
      <h2>🎧 {playlist.name}</h2>
      <p className="vibe">{playlist.vibe}</p>
      <ul>
        {playlist.songs.map((song, i) => (
          <li key={i}>{i + 1}. {song}</li>
        ))}
      </ul>
      <button className="reset-btn" onClick={onReset}>← Try another mood</button>
    </div>
  )
}
