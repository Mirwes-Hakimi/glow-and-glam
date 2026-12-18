import crypto from 'node:crypto';

// Talks to Google Calendar with a service account. No extra packages needed.
// Setup steps are in docs/booking-setup.md.
const SCOPE = 'https://www.googleapis.com/auth/calendar';
// The two overrides exist so the booking flow can be tested against a fake Google server.
const API = process.env.GOOGLE_CALENDAR_API_BASE || 'https://www.googleapis.com/calendar/v3';
const TOKEN_URL = process.env.GOOGLE_TOKEN_URL || 'https://oauth2.googleapis.com/token';

const email = () => process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const privateKey = () => process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
const calendarId = () => process.env.GOOGLE_CALENDAR_ID;

export const calendarConfigured = () => Boolean(email() && privateKey() && calendarId());

const b64url = (v) => Buffer.from(typeof v === 'string' ? v : JSON.stringify(v)).toString('base64url');

let cached = { token: null, expires: 0 };
async function accessToken() {
  if (cached.token && Date.now() < cached.expires - 60_000) return cached.token;
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64url({ alg: 'RS256', typ: 'JWT' })}.${b64url({
    iss: email(), scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600,
  })}`;
  const signature = crypto.createSign('RSA-SHA256').update(unsigned).sign(privateKey()).toString('base64url');
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${signature}` }),
  });
  if (!res.ok) throw new Error(`Google auth failed (${res.status})`);
  const json = await res.json();
  cached = { token: json.access_token, expires: Date.now() + json.expires_in * 1000 };
  return cached.token;
}

async function call(path, body) {
  const res = await fetch(`${API}${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await accessToken()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Google Calendar error (${res.status})`);
  return res.json();
}

// Busy periods on the salon calendar between two Dates.
export async function getBusy(from, to) {
  const data = await call('/freeBusy', { timeMin: from.toISOString(), timeMax: to.toISOString(), items: [{ id: calendarId() }] });
  return data.calendars?.[calendarId()]?.busy ?? [];
}

export function createEvent({ summary, description, start, end, timeZone }) {
  return call(`/calendars/${encodeURIComponent(calendarId())}/events`, {
    summary,
    description,
    start: { dateTime: start.toISOString(), timeZone },
    end: { dateTime: end.toISOString(), timeZone },
    reminders: { useDefault: false, overrides: [{ method: 'popup', minutes: 60 }] },
  });
}
