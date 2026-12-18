import { calendarConfigured, createEvent, getBusy } from '@/lib/google-calendar';
import { findService, isValidDate, isValidTime, openSlots, zonedToUtc } from '@/lib/slots';
import { site, timezone } from '@/lib/site';

export const dynamic = 'force-dynamic';

// Light spam guard: 5 requests per IP per 10 minutes (per server instance).
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v, max) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
const fail = (error, status = 400) => Response.json({ error }, { status });

export async function POST(request) {
  if (!calendarConfigured()) return fail(`Online booking is not switched on yet. Please call us${site.phoneDisplay ? ` at ${site.phoneDisplay}` : ''}.`, 503);

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown';
  if (limited(ip)) return fail('Too many attempts. Please wait a few minutes or call us.', 429);

  let body;
  try { body = await request.json(); } catch { return fail('Invalid request.'); }
  if (body.website) return Response.json({ ok: true }); // honeypot: bots fill this in

  const service = findService(body.service);
  const date = clean(body.date, 10);
  const time = clean(body.time, 5);
  const name = clean(body.name, 80);
  const phone = clean(body.phone, 30);
  const email = clean(body.email, 120);
  const notes = clean(body.notes, 500);

  if (!service || !isValidDate(date) || !isValidTime(time)) return fail('Please choose a service, date and time.');
  if (name.length < 2) return fail('Please enter your name.');
  if (phone.replace(/\D/g, '').length < 7) return fail('Please enter a phone number we can reach you on.');
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail('That email address does not look right.');

  try {
    // Check again right now so two people cannot take the same slot.
    const busy = await getBusy(zonedToUtc(date, '00:00'), zonedToUtc(date, '23:59'));
    if (!openSlots(date, service, busy).some((s) => s.time === time)) {
      return fail('Sorry, that time was just taken. Please pick another.', 409);
    }
    const start = zonedToUtc(date, time);
    const end = new Date(start.getTime() + service.minutes * 60_000);
    await createEvent({
      summary: `${service.name}: ${name}`,
      description: [`Client: ${name}`, `Phone: ${phone}`, email && `Email: ${email}`, notes && `Notes: ${notes}`, 'Booked online'].filter(Boolean).join('\n'),
      start, end, timeZone: timezone,
    });
    return Response.json({ ok: true, service: service.name, start: start.toISOString(), end: end.toISOString() });
  } catch {
    return fail('Something went wrong saving your booking. Please call us.', 502);
  }
}
