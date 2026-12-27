import React, { useMemo } from 'react';
import Above from './Above';
import { bookingLink, calendarFile, directions, money, nice, nightsBetween, photo, today } from '../booking';
import { far, km } from '../places';

const Trips = ({ trips, change, remove }) => {
  const list = useMemo(() => [...trips].sort((a, b) => (a.from < b.from ? -1 : 1)), [trips]);
  const next = list.find((t) => t.to > today());
  const away = next ? nightsBetween(today(), next.from) : 0;
  const total = list.reduce((n, t) => n + (Number(t.cost) || 0), 0);
  const text = `Our trip\n${list.map((t) => `${nice(t.from)} to ${nice(t.to)}: ${t.name}, ${t.place}\n${directions(t)}`).join('\n\n')}`;
  if (!list.length) {
    return <main className="trips"><h1>Your trip</h1><p className="where">Nothing here yet. Open a place, pick your dates and add it. You can string several together.</p><a className="button" href="#/">Find a stay</a></main>;
  }
  return (
    <main className="trips">
      <h1>{!next ? 'Your trip' : away > 1 ? `${next.place} in ${away} days` : away === 1 ? `${next.place} tomorrow` : `You are in ${next.place}`}</h1>
      <p className="where">{list.reduce((n, t) => n + nightsBetween(t.from, t.to), 0)} nights in {list.length} {list.length === 1 ? 'place' : 'places'}{total > 0 && `, ${money(total)} so far`}</p>
      <div className="map">
        <Above points={list} w={1400} h={560} least={3000} label="Your stops from above">
          {(at) => (
            <>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={list.map((t) => `${parseFloat(at(t).left)},${parseFloat(at(t).top)}`).join(' ')} /></svg>
              {list.map((t, i) => <span key={t.id} className="stop" style={at(t)}>{i + 1}</span>)}
            </>
          )}
        </Above>
        <small>Satellite: Esri, Maxar</small>
      </div>
      <ol className="places">
        {list.map((t, i) => (
          <li key={t.id}>
            <span className="frame">{t.photo ? <img src={photo(t.photo, true)} width="480" height="360" alt="" /> : <Above points={[t]} w={480} h={360} least={220} label={`${t.name} from above`} />}<i>{i + 1}</i></span>
            <div>
              <h2>{t.name}</h2>
              <p>{nice(t.from)} to {nice(t.to)}. {t.guests} {t.guests === 1 ? 'guest' : 'guests'} in {t.place}.{i > 0 && ` ${far(km(list[i - 1], t))} from the last stop in a straight line.`}</p>
              <div className="two">
                <label>Booking reference<input value={t.ref} placeholder="Once you have booked" onChange={(e) => change(t.id, { ref: e.target.value })} /></label>
                <label>Cost in KSh<input type="number" min="0" inputMode="numeric" value={t.cost} onChange={(e) => change(t.id, { cost: e.target.value })} /></label>
              </div>
              <div className="row">
                {!t.ref && <a className="button" target="_blank" rel="noopener noreferrer" href={bookingLink(t.name, t.place, t)}>Book it</a>}
                <button type="button" className="button line" onClick={() => calendarFile(t)}>Add to calendar</button>
                <a className="button line" target="_blank" rel="noopener noreferrer" href={directions(t)}>Directions</a>
                <button type="button" className="text" onClick={() => { if (window.confirm(`Take ${t.name} out of your trip?${t.ref ? ' This does not cancel your booking.' : ''}`)) remove(t.id); }}>Remove</button>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <a className="button" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(text)}`}>Share the trip on WhatsApp</a>
    </main>
  );
};

export default Trips;
