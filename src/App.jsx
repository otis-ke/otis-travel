import React, { useState } from 'react';
import Home from './components/Home';
import Stay from './components/Stay';
import Trips from './components/Trips';
import Near from './components/Near';
import stays from './stays';
import useParallax from './useParallax';
import { nightsBetween, problemWith, useRoute, useStored } from './booking';

const App = () => {
  const [page, id] = useRoute();
  const [search, setSearch] = useState({ where: '', from: '', to: '', guests: 2 });
  const [trips, setTrips] = useStored('otis-plans', []);
  const [saved, setSaved] = useStored('otis-saved', []);
  const stay = page === 'stay' && stays.find((s) => s.id === id);
  useParallax(`${page}/${id}`);

  const toggle = (x) => setSaved(saved.includes(x) ? saved.filter((s) => s !== x) : [...saved, x]);
  // Returns what is wrong with the dates, or nothing once the stay is in the plan.
  const plan = (place) => {
    const problem = problemWith(search);
    if (problem) return problem;
    const { from, to, guests } = search;
    if (trips.some((t) => from < t.to && to > t.from)) {
      const other = trips.find((t) => from < t.to && to > t.from);
      return `Your trip already has ${other.name} on some of those ${nightsBetween(from, to) === 1 ? 'dates' : 'nights'}.`;
    }
    const { name, lat, lon, web, phone, photos } = place;
    setTrips([...trips, { id: `${Date.now().toString(36)}`, stay: place.id, name, place: place.place, lat, lon, web, phone, photo: photos?.[0].f, from, to, guests, cost: '', ref: '' }]);
    window.location.hash = '#/trips';
    return '';
  };
  const change = (key, patch) => setTrips(trips.map((t) => (t.id === key ? { ...t, ...patch } : t)));
  const remove = (key) => setTrips(trips.filter((t) => t.id !== key));

  return (
    <>
      <header className={!page || page === 'saved' ? 'top' : 'top solid'}>
        <a href="#/" className="logo">Otis Travel</a>
        <a href="#/trips">Your trip{trips.length > 0 && ` (${trips.length})`}</a>
      </header>
      {page === 'trips' ? <Trips {...{ trips, change, remove }} />
        : page === 'near' ? <Near key={id} text={decodeURIComponent(id || '')} {...{ search, setSearch, plan }} />
          : stay ? <Stay key={stay.id} {...{ stay, search, setSearch, plan, saved, toggle }} />
            : <Home {...{ search, setSearch, saved, toggle }} />}
      <footer>
        <p>Made by <a href="https://otis-ke.github.io/portfolio/">Vincent Otis</a>. Otis Travel is a guide and a planner: you book and pay with the hotel or the booking site.</p>
        <p>Photographs from Wikimedia Commons, credited on each page. Places from <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>. Satellite pictures by Esri and Maxar.</p>
      </footer>
    </>
  );
};

export default App;
