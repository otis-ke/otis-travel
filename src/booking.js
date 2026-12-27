import { useEffect, useState } from 'react';

export const money = (n) => `KSh ${Math.round(n).toLocaleString('en-KE')}`;
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (date, n) => { const d = new Date(`${date}T12:00:00`); d.setDate(d.getDate() + n); return iso(d); };
export const today = () => iso(new Date());
export const nightsBetween = (a, b) => (a && b ? Math.round((new Date(`${b}T12:00:00`) - new Date(`${a}T12:00:00`)) / 864e5) : 0);
export const nice = (date) => new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
// Leaving on the day someone else arrives is fine, so the end date is not counted.
export const clash = (trips, stayId, from, to) => trips.some((t) => t.stay === stayId && !t.cancelled && from < t.to && to > t.from);

export function problemWith({ stay, from, to, guests, trips }) {
  const nights = nightsBetween(from, to);
  if (!from || !to) return 'Pick the day you arrive and the day you leave.';
  if (from < today()) return 'Your arrival day has already passed.';
  if (nights < 1) return 'You need to leave after you arrive.';
  if (nights < stay.min) return `This place asks for at least ${stay.min} nights.`;
  if (nights > 60) return 'The longest booking is 60 nights.';
  if (guests > stay.guests) return `This place sleeps ${stay.guests}.`;
  if (clash(trips, stay.id, from, to)) return 'You already have this place booked on some of those nights.';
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

export function calendarFile(trip, stay) {
  const day = (d) => d.replace(/-/g, '');
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Otis Travel//EN', 'BEGIN:VEVENT', `UID:${trip.code}@otis-travel`, `DTSTAMP:${day(today())}T000000Z`,
    `DTSTART;VALUE=DATE:${day(trip.from)}`, `DTEND;VALUE=DATE:${day(trip.to)}`, `SUMMARY:${stay.name}\\, ${stay.town}`, `DESCRIPTION:Otis Travel booking ${trip.code} (demo)`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }));
  a.download = `otis-travel-${trip.code}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
