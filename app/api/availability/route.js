import { calendarConfigured, getBusy } from '@/lib/google-calendar';
import { findService, isValidDate, openSlots, todayInSalon, zonedToUtc } from '@/lib/slots';
import { booking } from '@/lib/site';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get('date') ?? '';
  const service = findService(searchParams.get('service'));
  if (!service || !isValidDate(date)) return Response.json({ error: 'Choose a service and a date.' }, { status: 400 });

  const today = todayInSalon();
  const last = todayInSalon(new Date(Date.now() + booking.daysAhead * 86400_000));
  if (date < today || date > last) return Response.json({ slots: [], bookable: calendarConfigured() });

  if (!calendarConfigured()) return Response.json({ slots: openSlots(date, service), bookable: false });

  try {
    const busy = await getBusy(zonedToUtc(date, '00:00'), zonedToUtc(date, '23:59'));
    return Response.json({ slots: openSlots(date, service, busy), bookable: true });
  } catch {
    return Response.json({ error: 'We could not check availability right now. Please call us.' }, { status: 502 });
  }
}
