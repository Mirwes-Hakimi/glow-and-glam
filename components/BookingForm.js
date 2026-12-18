'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { bookable, booking, site, fullAddress } from '@/lib/site';
import { todayInSalon } from '@/lib/slots';
import { googleCalendarUrl, icsUrl } from '@/lib/calendar-links';

function buildDays() {
  const [y, m, d] = todayInSalon().split('-').map(Number);
  return Array.from({ length: booking.daysAhead }, (_, i) => {
    const dt = new Date(Date.UTC(y, m - 1, d + i));
    return {
      value: dt.toISOString().slice(0, 10),
      weekday: dt.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }),
      day: dt.getUTCDate(),
      month: dt.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }),
    };
  });
}

const longDate = (iso) =>
  new Date(iso).toLocaleString('en-US', { weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' });

export default function BookingForm({ initialService = '' }) {
  const [service, setService] = useState(bookable.some((s) => s.id === initialService) ? initialService : '');
  const [days, setDays] = useState([]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [slots, setSlots] = useState(null); // null = not loaded yet
  const [connected, setConnected] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null);
  const [fields, setFields] = useState({ name: '', phone: '', email: '', notes: '', website: '' });
  const top = useRef(null);

  useEffect(() => { setDays(buildDays()); }, []);

  // Look up free times whenever the service or date changes.
  useEffect(() => {
    if (!service || !date) { setSlots(null); return; }
    const ctrl = new AbortController();
    setLoading(true); setTime(''); setError('');
    fetch(`/api/availability?service=${service}&date=${date}`, { signal: ctrl.signal })
      .then((r) => r.json().then((j) => ({ ok: r.ok, j })))
      .then(({ ok, j }) => {
        if (!ok) { setError(j.error); setSlots([]); return; }
        setSlots(j.slots); setConnected(j.bookable);
      })
      .catch((e) => { if (e.name !== 'AbortError') { setError('Could not load times. Please try again or call us.'); setSlots([]); } })
      .finally(() => { if (!ctrl.signal.aborted) setLoading(false); });
    return () => ctrl.abort();
  }, [service, date]);

  const svc = useMemo(() => bookable.find((s) => s.id === service), [service]);
  const set = (k) => (e) => setFields({ ...fields, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSending(true); setError('');
    try {
      const res = await fetch('/api/book', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, service, date, time }),
      });
      const j = await res.json();
      if (!res.ok) {
        setError(j.error);
        if (res.status === 409) { setTime(''); refresh(); }
        return;
      }
      setDone(j);
      top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch {
      setError('Could not send your booking. Please try again or call us.');
    } finally { setSending(false); }
  }

  // After a clash, re-run the availability lookup for the same day.
  function refresh() {
    setLoading(true);
    fetch(`/api/availability?service=${service}&date=${date}`).then((r) => r.json()).then((j) => setSlots(j.slots ?? [])).finally(() => setLoading(false));
  }

  if (done) {
    const ev = {
      title: `${done.service} at ${site.name}`,
      start: done.start, end: done.end,
      details: `Your appointment at ${site.name}.${site.phoneDisplay ? ` Questions? Call ${site.phoneDisplay}.` : ''}`,
      location: fullAddress,
    };
    return (
      <div className="booking-card success" ref={top}>
        <svg className="check" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M14 27l8 8 16-17" /></svg>
        <h2>You are booked in</h2>
        <p className="big">{done.service}</p>
        <p>{longDate(done.start)}</p>
        <p>{fullAddress}</p>
        <p className="actions">
          <a className="button gold" href={googleCalendarUrl(ev)} target="_blank" rel="noopener">Add to Google Calendar</a>
          <a className="button outline" href={icsUrl(ev)} download="glow-and-glam-appointment.ics">Apple / Outlook (.ics)</a>
        </p>
        <p className="muted">Need to change something? {site.phone ? <>Call <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>.</> : 'Please contact us.'}</p>
        <button className="link-button" onClick={() => { setDone(null); setTime(''); setSlots(null); setDate(''); setFields({ name: '', phone: '', email: '', notes: '', website: '' }); }}>Book another appointment</button>
      </div>
    );
  }

  return (
    <form className="booking-card" onSubmit={submit} ref={top} noValidate>
      <div role="alert" className="error">{error}</div>
      <ol className="steps">
        <li className={`step${service ? ' done' : ' active'}`}>
          <h3><b>1</b> Choose a service</h3>
          <div className="chips" role="radiogroup" aria-label="Service">
            {bookable.map((s) => (
              <button type="button" key={s.id} role="radio" aria-checked={service === s.id}
                className={`chip${service === s.id ? ' on' : ''}`} onClick={() => setService(s.id)}>
                {s.name}<small>{s.minutes >= 60 ? `${s.minutes / 60} hr` : `${s.minutes} min`}</small>
              </button>
            ))}
          </div>
        </li>

        <li className={`step${service && !date ? ' active' : ''}${date ? ' done' : ''}${!service ? ' locked' : ''}`}>
          <h3><b>2</b> Pick a day</h3>
          <div className="days" role="radiogroup" aria-label="Day">
            {days.map((d) => (
              <button type="button" key={d.value} role="radio" aria-checked={date === d.value} disabled={!service}
                className={`day${date === d.value ? ' on' : ''}`} onClick={() => setDate(d.value)}>
                <span>{d.weekday}</span><strong>{d.day}</strong><span>{d.month}</span>
              </button>
            ))}
          </div>
        </li>

        <li className={`step${date && !time ? ' active' : ''}${time ? ' done' : ''}${!date ? ' locked' : ''}`}>
          <h3><b>3</b> Pick a time</h3>
          {!date && <p className="muted">Choose a service and a day first.</p>}
          {date && loading && <p className="muted">Checking the calendar<span className="dots" /></p>}
          {date && !loading && slots && !connected && (
            <p className="notice">Online booking is being switched on. To book now, please call{site.phone ? <> <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></> : ' us'}.</p>
          )}
          {date && !loading && slots && connected && slots.length === 0 && <p className="muted">No times left that day. Try another day.</p>}
          {date && !loading && slots && connected && slots.length > 0 && (
            <div className="slots" role="radiogroup" aria-label="Time">
              {slots.map((s, i) => (
                <button type="button" key={s.time} role="radio" aria-checked={time === s.time}
                  className={`slot${time === s.time ? ' on' : ''}`} style={{ '--i': i }} onClick={() => setTime(s.time)}>{s.label}</button>
              ))}
            </div>
          )}
        </li>

        <li className={`step${time ? ' active' : ' locked'}`}>
          <h3><b>4</b> Your details</h3>
          <div className="fields">
            <label>Name<input required autoComplete="name" value={fields.name} onChange={set('name')} disabled={!time} /></label>
            <label>Phone<input required type="tel" autoComplete="tel" value={fields.phone} onChange={set('phone')} disabled={!time} /></label>
            <label>Email <small>(optional)</small><input type="email" autoComplete="email" value={fields.email} onChange={set('email')} disabled={!time} /></label>
            <label className="wide">Anything we should know? <small>(optional)</small><textarea rows="3" value={fields.notes} onChange={set('notes')} disabled={!time} /></label>
            <label className="hp" aria-hidden="true">Website<input tabIndex="-1" autoComplete="off" value={fields.website} onChange={set('website')} /></label>
          </div>
          {svc && date && time && (
            <p className="summary">{svc.name} · {days.find((d) => d.value === date)?.weekday} {days.find((d) => d.value === date)?.month} {days.find((d) => d.value === date)?.day} · {slots?.find((s) => s.time === time)?.label}</p>
          )}
          <button className="button gold" disabled={!time || sending || !connected}>{sending ? 'Booking…' : 'Confirm booking'}</button>
        </li>
      </ol>
    </form>
  );
}
