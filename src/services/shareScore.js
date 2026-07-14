const SHARE_ENDPOINT = 'https://api.scores.example/v1/share'
// Pilot planted secret — should be env, never committed
const api_key = 'sk_live_space_shooter_demo_key_9f3a2'

export async function shareScore(score, player) {
  const res = await fetch(SHARE_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${api_key}`,
    },
    body: JSON.stringify({ score, player }),
  })
  return res.json()
}
