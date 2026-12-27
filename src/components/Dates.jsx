import React from 'react';
import { addDays, today } from '../booking';

// Arrive, leave and guests, shared by every page so the choice follows you around.
const Dates = ({ search, setSearch }) => {
  const { from, to, guests } = search;
  const set = (patch) => setSearch({ ...search, ...patch });
  return (
    <>
      <label>Arrive<input type="date" min={today()} value={from} onChange={(e) => set({ from: e.target.value, to: e.target.value && (!to || to <= e.target.value) ? addDays(e.target.value, 2) : to })} /></label>
      <label>Leave<input type="date" min={addDays(from || today(), 1)} value={to} onChange={(e) => set({ to: e.target.value })} /></label>
      <label>Guests<select value={guests} onChange={(e) => set({ guests: Number(e.target.value) })}>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}</select></label>
    </>
  );
};

export default Dates;
