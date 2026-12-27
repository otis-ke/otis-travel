import React, { useMemo, useState } from 'react';
import Hero from './Hero';
import Scene from './Scene';
import stays, { AMENITIES } from '../stays';
import { addDays, clash, money, nightsBetween, today } from '../booking';

const TYPES = ['Any', ...new Set(stays.map((s) => s.type))];
const TOP = Math.max(...stays.map((s) => s.price));

const Home = ({ search, setSearch, trips, saved, toggle }) => {
  const [type, setType] = useState('Any');
  const [max, setMax] = useState(TOP);
  const [needs, setNeeds] = useState([]);
  const [sort, setSort] = useState('picked');
  const [onlySaved, setOnlySaved] = useState(false);
  const { where, from, to, guests } = search;
  const nights = nightsBetween(from, to);
  const set = (patch) => setSearch({ ...search, ...patch });

  const list = useMemo(() => {
    const q = where.trim().toLowerCase();
    const out = stays.filter((s) => (!q || `${s.town} ${s.county} ${s.name}`.toLowerCase().includes(q))
      && s.guests >= guests && (type === 'Any' || s.type === type) && s.price <= max
      && needs.every((n) => s.has.includes(n)) && (!onlySaved || saved.includes(s.id))
      && !(nights > 0 && (nights < s.min || clash(trips, s.id, from, to))));
    if (sort === 'low') out.sort((a, b) => a.price - b.price);
    if (sort === 'high') out.sort((a, b) => b.price - a.price);
    return out;
  }, [where, guests, type, max, needs, onlySaved, saved, nights, trips, from, to, sort]);

  const clear = () => { setType('Any'); setMax(TOP); setNeeds([]); setOnlySaved(false); set({ where: '', from: '', to: '', guests: 1 }); };
  const go = (e) => { e.preventDefault(); document.getElementById('stays').scrollIntoView({ behavior: 'smooth' }); };

  return (
    <>
      <Hero>
        <h1>Sleep somewhere you will talk about.</h1>
        <form className="search" onSubmit={go}>
          <label>Where<input list="towns" placeholder="Anywhere in Kenya" value={where} onChange={(e) => set({ where: e.target.value })} /></label>
          <datalist id="towns">{[...new Set(stays.map((s) => s.town))].map((t) => <option key={t} value={t} />)}</datalist>
          <label>Arrive<input type="date" min={today()} value={from} onChange={(e) => set({ from: e.target.value, to: to && to <= e.target.value ? addDays(e.target.value, 1) : to })} /></label>
          <label>Leave<input type="date" min={from ? addDays(from, 1) : addDays(today(), 1)} value={to} onChange={(e) => set({ to: e.target.value })} /></label>
          <label>Guests<select value={guests} onChange={(e) => set({ guests: Number(e.target.value) })}>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}</select></label>
          <button type="submit" className="button">Find a stay</button>
        </form>
      </Hero>

      <main className="stays" id="stays">
        <div className="stays-head">
          <h2>{list.length === stays.length ? 'All the stays' : `${list.length} ${list.length === 1 ? 'stay fits' : 'stays fit'}`}</h2>
          <label>Sort by<select value={sort} onChange={(e) => setSort(e.target.value)}><option value="picked">Our order</option><option value="low">Cheapest first</option><option value="high">Dearest first</option></select></label>
        </div>
        <div className="filters">
          <label>Type<select value={type} onChange={(e) => setType(e.target.value)}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
          <label className="slide">Up to {money(max)} a night<input type="range" min="5000" max={TOP} step="500" value={max} onChange={(e) => setMax(Number(e.target.value))} /></label>
          <div className="chips">
            {AMENITIES.map((a) => <button type="button" key={a} aria-pressed={needs.includes(a)} onClick={() => setNeeds(needs.includes(a) ? needs.filter((n) => n !== a) : [...needs, a])}>{a}</button>)}
            <button type="button" aria-pressed={onlySaved} onClick={() => setOnlySaved(!onlySaved)}>Saved</button>
          </div>
        </div>
        {list.length === 0 && <p className="none">Nothing fits all of that. <button type="button" className="text" onClick={clear}>Clear the search</button> and start again.</p>}
        <ul className="grid">
          {list.map((s) => (
            <li key={s.id}>
              <a href={`#/stay/${s.id}`}>
                <span className="frame"><Scene scene={s.scene} light={s.light} /></span>
                <span className="line"><b>{s.name}</b><b>{money(s.price)}</b></span>
                <span className="line"><span>{s.type} in {s.town}</span><span>a night</span></span>
              </a>
              <button type="button" className="heart" aria-pressed={saved.includes(s.id)} aria-label={`Save ${s.name}`} onClick={() => toggle(s.id)}>{saved.includes(s.id) ? '♥' : '♡'}</button>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
};

export default Home;
