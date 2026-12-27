import React from 'react';
import Scene from './Scene';
import stays from '../stays';
import { calendarFile, money, nice, nightsBetween, today } from '../booking';

const Trips = ({ trips, cancel, latest }) => {
  const known = trips.map((t) => [t, stays.find((s) => s.id === t.stay)]).filter(([, s]) => s).sort(([a], [b]) => (a.from < b.from ? -1 : 1));
  const next = known.find(([t]) => !t.cancelled && t.from >= today());
  const away = next ? nightsBetween(today(), next[0].from) : 0;
  return (
    <main className="trips">
      <h1>{latest ? 'You are booked.' : 'Your trips'}</h1>
      <p className="where">{next ? `${next[1].town} ${away === 0 ? 'is today' : away === 1 ? 'is tomorrow' : `in ${away} days`}.` : 'Nothing coming up yet.'}</p>
      {known.length === 0 && <a className="button" href="#/">Find a stay</a>}
      <ul>
        {known.map(([t, s]) => (
          <li key={t.code} className={t.cancelled ? 'cancelled' : ''}>
            <span className="frame"><Scene scene={s.scene} light={s.light} /></span>
            <div>
              <h2>{s.name}, {s.town}</h2>
              <p>{nice(t.from)} to {nice(t.to)}</p>
              <p>{t.guests} {t.guests === 1 ? 'guest' : 'guests'}, {money(t.total)}, booked for {t.name}</p>
              <p className="code">{t.cancelled ? 'Cancelled' : t.code}</p>
              {!t.cancelled && (
                <div className="row">
                  <button type="button" className="button" onClick={() => calendarFile(t, s)}>Add to calendar</button>
                  <a className="button line" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`${s.name}, ${s.town}\n${nice(t.from)} to ${nice(t.to)}\nBooking ${t.code} on Otis Travel (demo)`)}`}>Share on WhatsApp</a>
                  <button type="button" className="text" onClick={() => { if (window.confirm(`Cancel ${s.name}?`)) cancel(t.code); }}>Cancel booking</button>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
};

export default Trips;
