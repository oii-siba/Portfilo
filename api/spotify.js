const LB_USERNAME = encodeURIComponent(
  process.env.LISTENBRAINZ_USERNAME || 'Sibsankar Maity'
);
const LB_PLAYING_NOW = `https://api.listenbrainz.org/1/user/${LB_USERNAME}/playing-now`;
const LB_RECENT = `https://api.listenbrainz.org/1/user/${LB_USERNAME}/listens?count=1`;

async function getSpotifyCover(songUrl) {
  if (!songUrl || !songUrl.includes('open.spotify.com')) return '';
  try {
    const res = await fetch(
      `https://open.spotify.com/oembed?url=${encodeURIComponent(songUrl)}`
    );
    if (!res.ok) return '';
    const data = await res.json();
    return data?.thumbnail_url || '';
  } catch {
    return '';
  }
}

async function formatListen(listen, isPlaying, progressMs = 0) {
  const meta = listen?.track_metadata || {};
  const info = meta.additional_info || {};
  const title = meta.track_name;
  if (!title) return null;

  const songUrl = info.spotify_id || info.origin_url || '';
  const cover = await getSpotifyCover(songUrl);

  return {
    configured: true,
    isPlaying,
    title,
    artists: meta.artist_name || 'Spotify',
    cover,
    durationMs: Number(info.duration_ms) || 180_000,
    progressMs,
    songUrl,
  };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  try {
    const nowRes = await fetch(LB_PLAYING_NOW, { cache: 'no-store' });
    if (nowRes.ok) {
      const nowData = await nowRes.json();
      const nowListen = nowData?.payload?.listens?.[0];
      const formattedNow = await formatListen(nowListen, true, 12_000);
      if (formattedNow) {
        return res.status(200).json(formattedNow);
      }
    }

    const recentRes = await fetch(LB_RECENT, { cache: 'no-store' });
    if (recentRes.ok) {
      const recentData = await recentRes.json();
      const recentListen = recentData?.payload?.listens?.[0];
      if (recentListen) {
        const nowSec = Math.floor(Date.now() / 1000);
        const listenedAt = Number(recentListen.listened_at) || 0;
        const durationMs =
          Number(recentListen.track_metadata?.additional_info?.duration_ms) || 180_000;
        const ageMs = Math.max(0, (nowSec - listenedAt) * 1000);
        const isRecentlyPlaying = listenedAt > 0 && ageMs <= durationMs + 60_000;

        const formattedRecent = await formatListen(
          recentListen,
          isRecentlyPlaying,
          isRecentlyPlaying ? Math.min(ageMs, durationMs) : 0
        );
        if (formattedRecent) {
          return res.status(200).json(formattedRecent);
        }
      }
    }

    return res.status(200).json({ configured: true, isPlaying: false });
  } catch {
    return res.status(200).json({ configured: false });
  }
}
