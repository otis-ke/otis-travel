import React, { useState } from 'react';
import Home from './components/Home';
import Stay from './components/Stay';
import Trips from './components/Trips';
import stays from './stays';
import useParallax from './useParallax';
import { useRoute, useStored } from './booking';

const newCode = () => `OT-${Array.from(crypto.getRandomValues(new Uint8Array(5)), (n) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n % 32]).join('')}`;

const App = () => {
  const [page, id] = useRoute();
  const [search, setSearch] = useState({ where: '', from: '', to: '', guests: 1 });
  const [trips, setTrips] = useStored('otis-trips', []);
  const [saved, setSaved] = useStored('otis-saved', []);
  const [latest, setLatest] = useState('');
  const stay = page === 'stay' && stays.find((s) => s.id === id);
  useParallax(`${page}/${id}/${trips.length}`);

  const toggle = (x) => setSaved(saved.includes(x) ? saved.filter((s) => s !== x) : [...saved, x]);
  const book = (trip) => {
    const code = newCode();
    setTrips([...trips, { ...trip, code }]);
    setLatest(code);
    window.location.hash = '#/trips';
  };
  const cancel = (code) => { setTrips(trips.map((t) => (t.code === code ? { ...t, cancelled: true } : t))); setLatest(''); };
  const live = trips.filter((t) => !t.cancelled).length;

  return (
    <>
      <header className={stay || page === 'trips' ? 'top solid' : 'top'}>
        <a href="#/" className="logo">Otis Travel</a>
        <a href="#/trips" onClick={() => setLatest('')}>Your trips{live > 0 && ` (${live})`}</a>
      </header>
      {page === 'trips' ? <Trips trips={trips} cancel={cancel} latest={latest} />
        : stay ? <Stay key={stay.id} {...{ stay, search, setSearch, trips, book, saved, toggle }} />
          : <Home {...{ search, setSearch, trips, saved, toggle }} />}
      <footer>
        <p>A demo by <a href="https://otis-ke.github.io/portfolio/">Vincent Otis</a>. The places are real. The houses, prices and bookings are samples.</p>
      </footer>
    </>
  );
};

export default App;
