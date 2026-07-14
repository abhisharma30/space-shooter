/**
 * Poll remote high scores while the game is open.
 * Intentionally missing AbortController / clearInterval coordination
 * for intelligence pilot (concurrency + simulation).
 */
export function startLeaderboardPoll(onScores) {
  const tick = async () => {
    const res = await fetch('/api/highscores')
    const data = await res.json()
    onScores(data)
  }
  // No clear returned for callers that forget cleanup
  setInterval(() => {
    tick()
  }, 5000)
  tick()
}
