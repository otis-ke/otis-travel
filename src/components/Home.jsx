import React, { useMemo, useState } from 'react';
import Hero from './Hero';
import Card from './Card';
import Dates from './Dates';
import stays from '../stays';

const REGIONS = [
  ['Mara', 'The Mara', 'Open plains, big cats, and the wildebeest crossings from about July to October.'],
  ['Coast', 'The coast', 'White sand from Diani to Watamu, a reef close to shore and Swahili food.'],
  ['Tsavo and Taita', 'Tsavo and Taita', 'Red earth, red elephants, and lodges that stand over the waterholes.'],
  ['Rift Valley', 'Rift Valley lakes', 'Rhinos at Nakuru, hippos at Naivasha. Both are an easy drive from Nairobi.'],
  ['Amboseli', 'Amboseli', 'Elephants in the swamp and Kilimanjaro behind them, early, before the cloud.'],
  ['Aberdares', 'The Aberdares', 'Cold nights, thick forest, and animals that come to you after dark.'],
  ['Nairobi', 'Nairobi', 'A bed near the airport, the office or the national park, all in one city.'],
];
const KINDS = ['Lodge', 'Camp', 'Beach resort', 'Hotel'];

const Home = ({ search, setSearch, saved, toggle }) => {
  const [region, setRegion] = useState('');
  const [kind, setKind] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);
  const [asked, setAsked] = useState('');
  const match = (text) => { const q = text.trim().toLowerCase(); return stays.filter((s) => !q || `${s.name} ${s.place} ${s.region} ${s.guide}`.toLowerCase().includes(q)); };
  const list = useMemo(() => match(asked).filter((s) => (!region || s.region === region) && (!kind || s.kind === kind) && (!onlySaved || saved.includes(s.id))), [asked, region, kind, onlySaved, saved]);
  const down = () => setTimeout(() => document.getElementById('stays').scrollIntoView({ behavior: 'smooth' }), 0);
  const pick = (r) => { setRegion(r); setKind(''); setOnlySaved(false); setAsked(''); down(); };
  const go = (e) => {
    e.preventDefault();
    const text = search.where.trim();
    if (text && !match(text).length) { window.location.hash = `#/near/${encodeURIComponent(text)}`; return; }
    setRegion(''); setKind(''); setOnlySaved(false); setAsked(text); down();
  };
  const all = () => { setRegion(''); setKind(''); setOnlySaved(false); setAsked(''); setSearch({ ...search, where: '' }); };

  return (
    <>
      <Hero pick={pick}>
        <h1>Sleep somewhere you will talk about.</h1>
        <form className="search" onSubmit={go}>
          <label>Where<input list="towns" placeholder="Diani, Nakuru, or any city" value={search.where} onChange={(e) => setSearch({ ...search, where: e.target.value })} /></label>
          <datalist id="towns">{[...new Set(stays.flatMap((s) => [s.place, s.name]))].map((t) => <option key={t} value={t} />)}</datalist>
          <Dates search={search} setSearch={setSearch} />
          <button type="submit" className="button">Find a stay</button>
        </form>
      </Hero>

      <main className="stays" id="stays">
        <div className="chips" role="group" aria-label="Where in Kenya">
          <button type="button" aria-pressed={!region && !onlySaved} onClick={all}>All of Kenya</button>
          {REGIONS.map(([r, title]) => <button type="button" key={r} aria-pressed={region === r} onClick={() => { setOnlySaved(false); setRegion(region === r ? '' : r); }}>{title}</button>)}
          <button type="button" aria-pressed={onlySaved} onClick={() => { setRegion(''); setOnlySaved(!onlySaved); }}>Saved{saved.length > 0 && ` (${saved.length})`}</button>
          <select aria-label="Kind of place" value={kind} onChange={(e) => setKind(e.target.value)}><option value="">Any kind</option>{KINDS.map((k) => <option key={k}>{k}</option>)}</select>
        </div>
        {list.length === 0 && <p className="none">{onlySaved && !saved.length ? 'Nothing saved yet. Tap a heart to keep a place here.' : 'Nothing fits all of that.'} <button type="button" className="text" onClick={all}>Show every place</button></p>}
        {REGIONS.map(([r, title, line]) => {
          const here = list.filter((s) => s.region === r);
          return here.length > 0 && (
            <section className="region" key={r}>
              <div className="region-name"><h2>{title}</h2><p>{line}</p><a href={`#/near/${encodeURIComponent({ Mara: 'Maasai Mara National Reserve', Coast: 'Mombasa', 'Tsavo and Taita': 'Voi', 'Rift Valley': 'Naivasha', Amboseli: 'Amboseli National Park', Aberdares: 'Nyeri', Nairobi: 'Nairobi' }[r])}`}>More hotels around here</a></div>
              <ul className="grid">{here.map((s) => <Card key={s.id} stay={s} saved={saved} toggle={toggle} />)}</ul>
            </section>
          );
        })}
      </main>
    </>
  );
};

export default Home;
