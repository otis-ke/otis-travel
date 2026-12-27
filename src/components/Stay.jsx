import React, { useEffect, useMemo, useRef, useState } from 'react';
import Dates from './Dates';
import Card from './Card';
import Above from './Above';
import stays from '../stays';
import { airbnbLink, bookingLink, directions, nice, nightsBetween, photo } from '../booking';
import { aboutArea, far, km, weatherAt } from '../places';

const Stay = ({ stay, search, setSearch, plan, saved, toggle }) => {
  const [warn, setWarn] = useState('');
  const [area, setArea] = useState(null);
  const [days, setDays] = useState([]);
  const [open, setOpen] = useState(0);
  const box = useRef(null);
  const spot = useMemo(() => [stay], [stay]);
  const near = useMemo(() => stays.filter((s) => s.id !== stay.id).map((s) => ({ ...s, d: km(stay, s) })).sort((a, b) => a.d - b.d).slice(0, 3), [stay]);
  const nights = Math.max(0, nightsBetween(search.from, search.to));

  useEffect(() => {
    let live = true;
    aboutArea(stay.guide).then((a) => live && setArea(a)).catch(() => {});
    weatherAt(stay).then((d) => live && setDays(d)).catch(() => {});
    return () => { live = false; };
  }, [stay]);

  const show = (i) => { setOpen(i); box.current.showModal(); };
  const turn = (by) => setOpen((open + by + stay.photos.length) % stay.photos.length);
  const p = stay.photos[open];
  const count = Math.min(stay.photos.length, 5);

  return (
    <main className="stay">
      <div className="stay-top">
        <div><h1>{stay.name}</h1><p className="where">{stay.kind} in {stay.place}</p></div>
        <button type="button" className="button line" onClick={() => toggle(stay.id)}>{saved.includes(stay.id) ? 'Remove from saved' : 'Save'}</button>
      </div>
      <div className={`gallery n${count}`}>
        {stay.photos.slice(0, count).map((x, i) => (
          <button type="button" key={x.f} onClick={() => show(i)} aria-label={`Open photo ${i + 1} of ${stay.photos.length}`}><img src={photo(x.f)} alt={x.title} /></button>
        ))}
      </div>
      <dialog ref={box} className="big" onKeyDown={(e) => { if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); }}>
        <img src={photo(p.f)} alt={p.title} />
        <div className="big-bar">
          <p>{p.title}. Photo: {p.by}, {p.lic}. <a href={p.url} target="_blank" rel="noopener noreferrer">Source</a></p>
          {stay.photos.length > 1 && <><button type="button" onClick={() => turn(-1)}>Back</button><button type="button" onClick={() => turn(1)}>Next</button></>}
          <button type="button" onClick={() => box.current.close()}>Close</button>
        </div>
      </dialog>

      <div className="stay-body">
        <div className="stay-info">
          <p className="about">{stay.text}</p>
          {(stay.web || stay.phone) && (
            <div className="row">
              {stay.web && <a className="button line" href={stay.web} target="_blank" rel="noopener noreferrer">Hotel website</a>}
              {stay.phone && <a className="button line" href={`tel:${stay.phone}`}>Call {stay.phone}</a>}
            </div>
          )}
          {area && <><h2>Around here</h2><p>{area.text}</p><p className="fine">From <a href={area.url} target="_blank" rel="noopener noreferrer">Wikivoyage</a>, CC BY-SA</p></>}
          {days.length > 0 && (
            <>
              <h2>The next seven days</h2>
              <ol className="days">{days.map((d) => <li key={d.day}><b>{new Date(`${d.day}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'short' })}</b><strong>{d.high}°</strong><span>{d.low}°</span><small>{d.rain}% rain</small></li>)}</ol>
            </>
          )}
        </div>

        <aside className="book">
          <h2>{nights ? `${nights} ${nights === 1 ? 'night' : 'nights'} from ${nice(search.from).replace(/ \d{4}$/, '')}` : 'When are you going?'}</h2>
          <div className="two"><Dates search={search} setSearch={(s) => { setWarn(''); setSearch(s); }} /></div>
          <a className="button" target="_blank" rel="noopener noreferrer" href={bookingLink(stay.name, 'Kenya', search)}>See live price on Booking.com</a>
          <a className="button line" target="_blank" rel="noopener noreferrer" href={airbnbLink(`${stay.place}, Kenya`, search)}>Homes nearby on Airbnb</a>
          <button type="button" className="button line" onClick={() => setWarn(plan(stay))}>Add to my trip</button>
          {warn && <p className="warn" role="alert">{warn}</p>}
          <p className="fine">Prices change by the day, so you see them at the source. You book and pay there, not here.</p>
        </aside>
      </div>

      <section className="from-above">
        <Above points={spot} w={1400} h={700} least={420} label={`${stay.name} from above`} />
        <span className="dot" aria-hidden="true" />
        <div><h2>From above</h2><a className="button" href={directions(stay)} target="_blank" rel="noopener noreferrer">Directions</a></div>
        <small>Satellite: Esri, Maxar</small>
      </section>

      <section className="more">
        <h2>Closest to {stay.name}</h2>
        <ul className="grid">{near.map((s) => <Card key={s.id} stay={{ ...s, place: `${s.place}, ${far(s.d)} away` }} saved={saved} toggle={toggle} />)}</ul>
      </section>
    </main>
  );
};

export default Stay;
