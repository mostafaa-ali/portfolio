// Vercel serverless function: authorizes visitors for the live-cursors presence channel.
// Turn live cursors on:
//   1. Create a free app at pusher.com (Channels). In App Settings enable "Client events".
//   2. In Vercel → Settings → Environment Variables add PUSHER_KEY and PUSHER_SECRET.
//   3. In index.html and ar/index.html put the key in <meta name="pusher-key" content="..."> and your cluster in data-cluster.
// No npm packages needed — the signature is a plain HMAC-SHA256.

const crypto = require('crypto');

module.exports = (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const { PUSHER_KEY, PUSHER_SECRET } = process.env;
  if (!PUSHER_KEY || !PUSHER_SECRET) return res.status(501).json({ error: 'not configured' });

  let body = req.body || {};
  if (typeof body === 'string') body = Object.fromEntries(new URLSearchParams(body));
  const socket = String(body.socket_id || '');
  const channel = String(body.channel_name || '');
  if (!/^\d+\.\d+$/.test(socket) || channel !== 'presence-portfolio') return res.status(403).json({ error: 'forbidden' });

  const channelData = JSON.stringify({ user_id: crypto.randomBytes(6).toString('hex'), user_info: {} });
  const signature = crypto.createHmac('sha256', PUSHER_SECRET).update(`${socket}:${channel}:${channelData}`).digest('hex');
  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({ auth: `${PUSHER_KEY}:${signature}`, channel_data: channelData });
};
