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

async function formatListen(listen, isPlaying) {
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
    progressMs: isPlaying ? 15_000 : 0,
    songUrl,
  };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=10, stale-while-revalidate=20');

  try {
    const nowRes = await fetch(LB_PLAYING_NOW);
    if (nowRes.ok) {
      const nowData = await nowRes.json();
      const nowListen = nowData?.payload?.listens?.[0];
      const formattedNow = await formatListen(nowListen, true);
      if (formattedNow) {
        return res.status(200).json(formattedNow);
      }
    }

    const recentRes = await fetch(LB_RECENT);
    if (recentRes.ok) {
      const recentData = await recentRes.json();
      const recentListen = recentData?.payload?.listens?.[0];
      const formattedRecent = await formatListen(recentListen, false);
      if (formattedRecent) {
        return res.status(200).json(formattedRecent);
      }
    }

    return res.status(200).json({ configured: true, isPlaying: false });
  } catch {
    return res.status(200).json({ configured: false });
  }
}
