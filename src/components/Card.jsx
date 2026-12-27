import React, { useRef } from 'react';
import { photo } from '../booking';

const Card = ({ stay, saved, toggle }) => {
  const strip = useRef(null);
  const move = (by) => strip.current.scrollBy({ left: by * strip.current.clientWidth, behavior: 'smooth' });
  const some = stay.photos.slice(0, 5);
  const on = saved.includes(stay.id);
  return (
    <li className="card">
      <div className="frame">
        <div className="strip" ref={strip}>
          {some.map((p) => <a key={p.f} href={`#/stay/${stay.id}`} tabIndex={-1} aria-hidden="true"><img src={photo(p.f, true)} width="640" height="480" loading="lazy" alt="" /></a>)}
        </div>
        {some.length > 1 && (
          <>
            <button type="button" className="turn back" aria-label={`Previous photo of ${stay.name}`} onClick={() => move(-1)}>&lsaquo;</button>
            <button type="button" className="turn next" aria-label={`Next photo of ${stay.name}`} onClick={() => move(1)}>&rsaquo;</button>
          </>
        )}
        <button type="button" className="heart" aria-pressed={on} aria-label={`Save ${stay.name}`} onClick={() => toggle(stay.id)}>{on ? '♥' : '♡'}</button>
      </div>
      <a className="words" href={`#/stay/${stay.id}`}><b>{stay.name}</b><span>{stay.kind} in {stay.place}</span></a>
    </li>
  );
};

export default Card;
