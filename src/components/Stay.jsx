import React, { useState } from 'react';
import Scene from './Scene';
import { addDays, money, nice, nightsBetween, problemWith, today } from '../booking';

const Stay = ({ stay, search, setSearch, trips, book, saved, toggle }) => {
  const { from, to } = search;
  const guests = Math.min(search.guests, stay.guests);
  const [step, setStep] = useState('dates');
  const [warn, setWarn] = useState('');
  const nights = Math.max(0, nightsBetween(from, to));
  const total = nights * stay.price + stay.clean;
  const set = (patch) => { setWarn(''); setStep('dates'); setSearch({ ...search, ...patch }); };

  const next = (e) => {
    e.preventDefault();
    const problem = problemWith({ stay, from, to, guests, trips });
    setWarn(problem);
    if (!problem) setStep('you');
  };
  const confirm = (e) => {
    e.preventDefault();
    const who = Object.fromEntries(new FormData(e.target));
    book({ stay: stay.id, from, to, guests, total, name: who.name.trim(), phone: who.phone.trim() });
  };

  return (
    <main className="stay">
      <div className="stay-picture"><Scene scene={stay.scene} light={stay.light} label={`Drawing of ${stay.town}`} /></div>
      <div className="stay-body">
        <div className="stay-info">
          <a href="#/">Back to all stays</a>
          <h1>{stay.name}</h1>
          <p className="where">{stay.type} in {stay.town}, {stay.county} County</p>
          <p className="about">{stay.text}</p>
          <dl>
            <div><dt>Sleeps</dt><dd>{stay.guests}</dd></div>
            <div><dt>Bedrooms</dt><dd>{stay.beds}</dd></div>
            <div><dt>Bathrooms</dt><dd>{stay.baths}</dd></div>
            <div><dt>Shortest stay</dt><dd>{stay.min} {stay.min === 1 ? 'night' : 'nights'}</dd></div>
          </dl>
          <h2>What is there</h2>
          <ul className="has">{stay.has.map((h) => <li key={h}>{h}</li>)}</ul>
          <button type="button" className="button line" onClick={() => toggle(stay.id)}>{saved.includes(stay.id) ? 'Remove from saved' : 'Save for later'}</button>
        </div>

        <div className="book">
          <p className="price"><b>{money(stay.price)}</b> a night</p>
          <form onSubmit={next}>
            <div className="two">
              <label>Arrive<input type="date" min={today()} value={from} onChange={(e) => set({ from: e.target.value, to: to && to > e.target.value ? to : addDays(e.target.value || today(), stay.min) })} /></label>
              <label>Leave<input type="date" min={addDays(from || today(), stay.min)} value={to} onChange={(e) => set({ to: e.target.value })} /></label>
            </div>
            <label>Guests<select value={guests} onChange={(e) => set({ guests: Number(e.target.value) })}>{Array.from({ length: stay.guests }, (_, i) => <option key={i}>{i + 1}</option>)}</select></label>
            {nights > 0 && (
              <table><tbody>
                <tr><td>{money(stay.price)} x {nights} {nights === 1 ? 'night' : 'nights'}</td><td>{money(nights * stay.price)}</td></tr>
                {stay.clean > 0 && <tr><td>Cleaning</td><td>{money(stay.clean)}</td></tr>}
                <tr className="sum"><td>Total</td><td>{money(total)}</td></tr>
              </tbody></table>
            )}
            {warn && <p className="warn" role="alert">{warn}</p>}
            {step === 'dates' && <button type="submit" className="button">Book these dates</button>}
          </form>
          {step === 'you' && (
            <form onSubmit={confirm} className="you">
              <p>{nice(from)} to {nice(to)}. Who is the booking for?</p>
              <label>Name<input name="name" autoComplete="name" required pattern=".*\S.*" /></label>
              <label>Phone<input name="phone" type="tel" autoComplete="tel" placeholder="07" required pattern="[+0-9 ]{9,16}" title="A phone number, digits only" /></label>
              <button type="submit" className="button">Confirm booking</button>
            </form>
          )}
          <p className="fine">Demo booking. Nothing is charged and your details stay on this device.</p>
        </div>
      </div>
    </main>
  );
};

export default Stay;
