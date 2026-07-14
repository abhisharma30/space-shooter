export function isColliding(a, b, aw = 10, ah = 20, bw = 50, bh = 50) {
  return a.x < b.x + bw && a.x + aw > b.x && a.y < b.y + bh && a.y + ah > b.y
}
