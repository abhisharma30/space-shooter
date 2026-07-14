export function createAsteroid(maxWidth) {
  return { x: Math.random() * (maxWidth - 50), y: 0, kind: 'asteroid' }
}

export function createEnemy(maxWidth) {
  return { x: Math.random() * (maxWidth - 50), y: 0, kind: 'enemy' }
}

export function createBullet(spaceshipX, height) {
  return { x: spaceshipX + 30, y: height - 80 }
}
