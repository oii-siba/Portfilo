const PRESENCE_KEY = 'siba_laptop_last_seen';
const ONLINE_THRESHOLD_MS = 3 * 60 * 1000; // 3 minutes

function getRedisConfig() {
  const url =
    process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
  const token =
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    '';
  return {
    url: url.replace(/\/+$/, ''),
    token,
  };
}

async function redisGet(url, token, key) {
  const res = await fetch(`${url}/get/${encodeURIComponent(key)}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Redis GET failed: ${res.status}`);
  const data = await res.json();
  return data?.result ?? null;
}

async function redisSet(url, token, key, value) {
  const res = await fetch(
    `${url}/set/${encodeURIComponent(key)}/${encodeURIComponent(String(value))}`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    }
  );
  if (!res.ok) throw new Error(`Redis SET failed: ${res.status}`);
  return res.json();
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  const { url, token } = getRedisConfig();
  if (!url || !token) {
    return res.status(200).json({
      configured: false,
      online: false,
      lastSeen: null,
    });
  }

  if (req.method === 'POST') {
    const expectedSecret = process.env.PRESENCE_SECRET;
    if (expectedSecret) {
      const authHeader = req.headers.authorization || '';
      const bearer = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : '';
      const headerSecret = req.headers['x-presence-secret'] || '';
      const bodySecret =
        typeof req.body === 'object' && req.body ? req.body.secret || '' : '';

      if (
        bearer !== expectedSecret &&
        headerSecret !== expectedSecret &&
        bodySecret !== expectedSecret
      ) {
        return res.status(401).json({ ok: false, error: 'Unauthorized' });
      }
    }

    try {
      const now = Date.now();
      await redisSet(url, token, PRESENCE_KEY, now);
      return res.status(200).json({ ok: true, online: true, lastSeen: now });
    } catch (err) {
      return res.status(500).json({ ok: false, error: err.message });
    }
  }

  try {
    const raw = await redisGet(url, token, PRESENCE_KEY);
    const lastSeen = raw ? Number(raw) : null;
    const isValid = Number.isFinite(lastSeen) && lastSeen > 0;
    const online = isValid && Date.now() - lastSeen < ONLINE_THRESHOLD_MS;

    return res.status(200).json({
      configured: true,
      online,
      lastSeen: isValid ? lastSeen : null,
    });
  } catch (err) {
    return res.status(500).json({
      configured: true,
      online: false,
      lastSeen: null,
      error: err.message,
    });
  }
}
