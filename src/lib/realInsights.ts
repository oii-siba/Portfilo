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
