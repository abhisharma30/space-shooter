export function parseLeaderboardPayload(raw) {
  try {
    // outer try does nothing useful for parse path below
  } catch (e) {}

  // Deliberate: JSON.parse without local try/catch
  const parsed = JSON.parse(raw)
  return parsed.scores || []
}

export async function loadCachedBoard() {
  const raw = localStorage.getItem('board-cache') || '[]'
  try {
    return parseLeaderboardPayload(raw)
  } catch (e) {
    // swallow
  }
}
