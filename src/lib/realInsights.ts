export interface DailyInsightPoint {
  isoDate: string;
  date: string;
  visitors: number;
  views: number;
}

export interface InsightsSnapshot {
  dateRange: string;
  totalVisitors: number;
  totalViews: number;
  todayVisitors: number;
  series: DailyInsightPoint[];
}

const STORAGE_KEY = 'portfolio-real-insights-v1';
const SESSION_KEY = 'portfolio-real-session-v1';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function toIsoLocal(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatShort(date: Date): string {
  return `${date.getDate()} ${MONTHS[date.getMonth()]}`;
}

type StoredMap = Record<string, { visitors: number; views: number }>;

function readStore(): StoredMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeStore(store: StoredMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Records a genuine, cookie-free visit in localStorage/sessionStorage
 * and returns the live 7-day insights snapshot for the actual calendar week.
 */
export function recordAndReadRealInsights(): InsightsSnapshot {
  const now = new Date();
  const todayIso = toIsoLocal(now);
  const store = readStore();

  const currentToday = store[todayIso] ?? { visitors: 0, views: 0 };
  currentToday.views += 1;

  try {
    if (!sessionStorage.getItem(SESSION_KEY)) {
      currentToday.visitors += 1;
      sessionStorage.setItem(SESSION_KEY, '1');
    } else if (currentToday.visitors === 0) {
      currentToday.visitors = 1;
    }
  } catch {
    currentToday.visitors = Math.max(1, currentToday.visitors);
  }

  store[todayIso] = currentToday;
  writeStore(store);

  // Build real rolling 7-day window ending today
  const series: DailyInsightPoint[] = [];
  let startLabel = '';
  let endLabel = '';

  for (let offset = 6; offset >= 0; offset--) {
    const day = new Date(now);
    day.setDate(now.getDate() - offset);
    const iso = toIsoLocal(day);
    const label = formatShort(day);
    if (offset === 6) startLabel = label;
    if (offset === 0) endLabel = label;

    const entry = store[iso] ?? { visitors: 0, views: 0 };
    series.push({
      isoDate: iso,
      date: label,
      visitors: entry.visitors,
      views: entry.views,
    });
  }

  const totalVisitors = series.reduce((sum, p) => sum + p.visitors, 0);
  const totalViews = series.reduce((sum, p) => sum + p.views, 0);
  const todayVisitors = currentToday.visitors;

  return {
    dateRange: `${startLabel} – ${endLabel}`,
    totalVisitors,
    totalViews,
    todayVisitors,
    series,
  };
}

const ABACUS_BASE = 'https://abacus.jasoncameron.dev';
const ABACUS_NS = 'sibsankar-maity-portfolio';

async function abacusCall(action: 'hit' | 'get', key: string): Promise<number> {
  try {
    const res = await fetch(`${ABACUS_BASE}/${action}/${ABACUS_NS}/${key}`, {
      cache: 'no-store',
    });
    if (!res.ok) return 0;
    const data = await res.json();
    return typeof data?.value === 'number' ? data.value : 0;
  } catch {
    return 0;
  }
}

/**
 * Records and fetches shared global cookie-free analytics so every browser
 * and device displays the exact same live Visitors, Views, Today, and 7-day chart.
 */
export async function fetchGlobalRealInsights(): Promise<InsightsSnapshot | null> {
  try {
    const now = new Date();
    const todayIso = toIsoLocal(now);

    let isNewSession = true;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) {
        isNewSession = false;
      } else {
        sessionStorage.setItem(SESSION_KEY, '1');
      }
    } catch {
      isNewSession = true;
    }

    const visitorAction: 'hit' | 'get' = isNewSession ? 'hit' : 'get';

    const days: { iso: string; label: string; isToday: boolean }[] = [];
    for (let offset = 6; offset >= 0; offset--) {
      const day = new Date(now);
      day.setDate(now.getDate() - offset);
      days.push({
        iso: toIsoLocal(day),
        label: formatShort(day),
        isToday: offset === 0,
      });
    }

    const [totalViews, totalVisitors, ...dailyValues] = await Promise.all([
      abacusCall('hit', 'views'),
      abacusCall(visitorAction, 'visitors'),
      ...days.flatMap((d) => [
        abacusCall(d.isToday ? 'hit' : 'get', `day-${d.iso}-views`),
        abacusCall(d.isToday ? visitorAction : 'get', `day-${d.iso}-visitors`),
      ]),
    ]);

    if (totalViews === 0 && totalVisitors === 0) return null;

    const series: DailyInsightPoint[] = days.map((d, i) => ({
      isoDate: d.iso,
      date: d.label,
      views: dailyValues[i * 2] ?? 0,
      visitors: dailyValues[i * 2 + 1] ?? 0,
    }));

    const todayPoint = series[series.length - 1];
    return {
      dateRange: `${days[0].label} – ${days[days.length - 1].label}`,
      totalVisitors: Math.max(totalVisitors, 1),
      totalViews: Math.max(totalViews, 1),
      todayVisitors: Math.max(todayPoint?.visitors ?? 0, 1),
      series,
    };
  } catch {
    return null;
  }
}
