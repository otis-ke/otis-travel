import { useEffect, useState } from 'react';

export const money = (n) => `KSh ${Math.round(n).toLocaleString('en-KE')}`;
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (date, n) => { const d = new Date(`${date}T12:00:00`); d.setDate(d.getDate() + n); return iso(d); };
export const today = () => iso(new Date());
export const nightsBetween = (a, b) => (a && b ? Math.round((new Date(`${b}T12:00:00`) - new Date(`${a}T12:00:00`)) / 864e5) : 0);
export const nice = (date) => new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

export const photo = (f, small) => `${process.env.PUBLIC_URL}/photos/${small ? 'small/' : ''}${f}`;

// Live prices live on the booking sites, so these links open them with the place, dates and guests filled in.
const when = ({ from, to }) => (from && to && to > from ? { from, to } : null);
export function bookingLink(name, place, search) {
  const d = when(search);
  return `https://www.booking.com/searchresults.html?${new URLSearchParams({ ss: `${name}, ${place}`, group_adults: search.guests, no_rooms: 1, ...(d ? { checkin: d.from, checkout: d.to } : {}) })}`;
}
export function airbnbLink(place, search) {
  const d = when(search);
  return `https://www.airbnb.com/s/${encodeURIComponent(place)}/homes?${new URLSearchParams({ adults: search.guests, ...(d ? { checkin: d.from, checkout: d.to } : {}) })}`;
}
export const directions = ({ lat, lon }) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;

export function problemWith({ from, to }) {
  if (!from || !to) return 'Pick the day you arrive and the day you leave.';
  if (from < today()) return 'Your arrival day has already passed.';
  if (nightsBetween(from, to) < 1) return 'You need to leave after you arrive.';
  return '';
}

export function useStored(key, first) {
  const [value, setValue] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) ?? first; } catch { return first; } });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ } }, [key, value]);
  return [value, setValue];
}

export function useRoute() {
  const parse = () => window.location.hash.replace(/^#\/?/, '').split('/');
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const change = () => { setRoute(parse()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  return route;
}

// Commas and new lines have a meaning in calendar files, so they are escaped.
const safe = (t) => String(t).replace(/([\\,;])/g, '\\$1').replace(/\n/g, '\\n');
export function calendarFile(trip) {
  const day = (d) => d.replace(/-/g, '');
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Otis Travel//EN', 'BEGIN:VEVENT', `UID:${trip.id}@otis-travel`, `DTSTAMP:${day(today())}T000000Z`,
    `DTSTART;VALUE=DATE:${day(trip.from)}`, `DTEND;VALUE=DATE:${day(trip.to)}`, `SUMMARY:${safe(`${trip.name}, ${trip.place}`)}`, `GEO:${trip.lat};${trip.lon}`,
    `DESCRIPTION:${safe([trip.ref && `Booking reference ${trip.ref}`, trip.phone, trip.web].filter(Boolean).join('\n'))}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }));
  a.download = `${trip.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
