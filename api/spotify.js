const TOKEN_ENDPOINT = 'https://accounts.spotify.com/api/token';
const NOW_PLAYING_ENDPOINT = 'https://api.spotify.com/v1/me/player/currently-playing';
const RECENTLY_PLAYED_ENDPOINT = 'https://api.spotify.com/v1/me/player/recently-played?limit=1';

async function getAccessToken() {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    return null;
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: refreshToken,
  });

  const res = await fetch(TOKEN_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: body.toString(),
  });

  if (!res.ok) return null;
  const data = await res.json();
  return data.access_token || null;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=10, stale-while-revalidate=20');

  try {
    const accessToken = await getAccessToken();
    if (!accessToken) {
      return res.status(200).json({ configured: false });
    }

    const nowRes = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (nowRes.status === 200) {
      const nowData = await nowRes.json();
      if (nowData?.item) {
        const track = nowData.item;
        return res.status(200).json({
          configured: true,
          isPlaying: Boolean(nowData.is_playing),
          title: track.name,
          artists: (track.artists || []).map((a) => a.name).join(', '),
          cover: track.album?.images?.[0]?.url || '',
          durationMs: track.duration_ms || 180000,
          progressMs: nowData.progress_ms || 0,
          songUrl: track.external_urls?.spotify || '',
        });
      }
    }

    const recentRes = await fetch(RECENTLY_PLAYED_ENDPOINT, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (recentRes.ok) {
      const recentData = await recentRes.json();
      const track = recentData?.items?.[0]?.track;
      if (track) {
        return res.status(200).json({
          configured: true,
          isPlaying: false,
          title: track.name,
          artists: (track.artists || []).map((a) => a.name).join(', '),
          cover: track.album?.images?.[0]?.url || '',
          durationMs: track.duration_ms || 180000,
          progressMs: 0,
          songUrl: track.external_urls?.spotify || '',
        });
      }
    }

    return res.status(200).json({ configured: true, isPlaying: false });
  } catch {
    return res.status(200).json({ configured: false });
  }
}
