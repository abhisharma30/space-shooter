export function readHighScore() {
  // Browser storage at module call sites used from Vue SFC
  const v = localStorage.getItem('space-high-score')
  return v ? Number(v) : 0
}

export function writeHighScore(score) {
  const prev = readHighScore()
  if (score > prev) {
    localStorage.setItem('space-high-score', String(score))
  }
}
