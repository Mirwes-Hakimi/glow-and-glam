import { hours, timezone, booking, bookable } from '@/lib/site';

// Offset (ms) of `tz` from UTC at a given instant.
function tzOffsetMs(date, tz) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(date);
  const p = Object.fromEntries(parts.map((x) => [x.type, x.value]));
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return asUtc - Math.floor(date.getTime() / 1000) * 1000;
}

// "2026-12-20" + "14:30" in the salon's timezone -> the real UTC Date (handles daylight saving).
export function zonedToUtc(dateStr, timeStr, tz = timezone) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const [hh, mm] = timeStr.split(':').map(Number);
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  const first = guess - tzOffsetMs(new Date(guess), tz);
  return new Date(guess - tzOffsetMs(new Date(first), tz));
}

export const todayInSalon = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: timezone }).format(now); // YYYY-MM-DD

export const isValidDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`));
export const isValidTime = (s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
export const findService = (id) => bookable.find((s) => s.id === id);

const dayName = (dateStr) =>
  ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date(`${dateStr}T00:00:00Z`).getUTCDay()];

const pad = (n) => String(n).padStart(2, '0');
export function label12(time) {
  const [h, m] = time.split(':').map(Number);
  return `${h % 12 || 12}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`;
}

// Day's window for the salon, e.g. { opens: '09:00', closes: '18:00' }, or null if closed.
export const hoursFor = (dateStr) => hours.find((h) => h.days.includes(dayName(dateStr))) ?? null;

// Every start time on `dateStr` that fits the service and does not overlap a busy period.
// `busy` is a list of { start, end } ISO strings (from Google Calendar).
export function openSlots(dateStr, service, busy = [], now = new Date()) {
  const window = hoursFor(dateStr);
  if (!window) return [];
  const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const earliest = now.getTime() + booking.leadHours * 3600_000;
  const busyMs = busy.map((b) => [Date.parse(b.start), Date.parse(b.end)]);
  const slots = [];
  for (let m = toMin(window.opens); m + service.minutes <= toMin(window.closes); m += booking.stepMinutes) {
    const time = `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
    const start = zonedToUtc(dateStr, time).getTime();
    const end = start + service.minutes * 60_000;
    if (start < earliest) continue;
    if (busyMs.some(([bs, be]) => start < be && end > bs)) continue;
    slots.push({ time, label: label12(time) });
  }
  return slots;
}
