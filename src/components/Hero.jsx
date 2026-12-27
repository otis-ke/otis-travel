import React from 'react';
import { HERO } from '../stays';
import { photo } from '../booking';

// Scrolling opens one real place after another. --h runs from 0 to 1 along the way.
const Hero = ({ children, pick }) => (
  <section className="hero" style={{ '--n': HERO.length }}>
    <div className="hero-stage">
      {HERO.map((h, i) => (
        <figure key={h.f} className="slide" style={{ '--i': i }}>
          <img src={photo(h.f)} alt={h.line} />
          <figcaption>
            <button type="button" onClick={() => pick(h.region)}>{h.line}</button>
            <a href={h.url} target="_blank" rel="noopener noreferrer">Photo: {h.by}, {h.lic}</a>
          </figcaption>
        </figure>
      ))}
      <div className="hero-text">{children}</div>
    </div>
  </section>
);

export default Hero;
