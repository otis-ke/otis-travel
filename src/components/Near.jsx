import React, { useEffect, useMemo, useState } from 'react';
import Dates from './Dates';
import Above from './Above';
import { airbnbLink, bookingLink, directions } from '../booking';
import { far, hotelsNear } from '../places';

// Hotels around any place on earth, straight from OpenStreetMap.
const Near = ({ text, search, setSearch, plan }) => {
  const [found, setFound] = useState(null);
  const [error, setError] = useState('');
  const [many, setMany] = useState(12);
  const [warn, setWarn] = useState({});
  const [next, setNext] = useState('');
  const load = () => {
    let live = true;
    setError(''); setFound(null);
    hotelsNear(text).then((f) => live && setFound(f)).catch((e) => live && setError(e instanceof TypeError ? 'You seem to be offline. Check your connection and try again.' : e.message));
    return () => { live = false; };
  };
  useEffect(load, [text]); // eslint-disable-line react-hooks/exhaustive-deps
  const shown = useMemo(() => (found ? found.list.slice(0, many) : []), [found, many]);
  const spots = useMemo(() => shown.map((x) => [x]), [shown]);

  return (
    <main className="near">
      <h1>{found ? `Around ${found.centre.name}` : error ? 'No luck there' : `Looking around ${text}`}</h1>
      <p className="where" role="status">{error || (found ? (found.list.length ? `${found.list.length} places to stay on the map` : 'No hotels are on the map here yet.') : 'Asking OpenStreetMap for every hotel nearby')}</p>
      <form className="search" onSubmit={(e) => { e.preventDefault(); if (next.trim()) window.location.hash = `#/near/${encodeURIComponent(next.trim())}`; }}>
        <label>Somewhere else<input placeholder="Any town, park or city" value={next} onChange={(e) => setNext(e.target.value)} /></label>
        <Dates search={search} setSearch={setSearch} />
        <button type="submit" className="button">Look there</button>
      </form>
      {error && <button type="button" className="button line" onClick={load}>Try again</button>}
      {shown.length > 0 && (
        <div className="map">
          <Above points={shown} w={1400} h={560} least={1500} label={`The area around ${found.centre.name} from above`}>
            {(at) => shown.map((x, i) => <a key={x.id} href={`#${x.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(x.id).scrollIntoView({ behavior: 'smooth', block: 'center' }); }} style={at(x)} title={x.name}>{i + 1}</a>)}
          </Above>
          <small>Satellite: Esri, Maxar</small>
        </div>
      )}
      <ol className="places">
        {shown.map((x, i) => (
          <li key={x.id} id={x.id}>
            <span className="frame"><Above points={spots[i]} w={480} h={360} least={220} label={`${x.name} from above`} /><i>{i + 1}</i></span>
            <div>
              <h2>{x.name}</h2>
              <p>{x.kind}{x.stars && `, ${x.stars} star`}. {far(x.km)} from {found.centre.name}.</p>
              <div className="row">
                <a className="button" target="_blank" rel="noopener noreferrer" href={bookingLink(x.name, found.centre.name, search)}>See live price</a>
                {x.web && <a className="button line" target="_blank" rel="noopener noreferrer" href={x.web}>Website</a>}
                {x.phone && <a className="button line" href={`tel:${x.phone.replace(/[^+\d]/g, '')}`}>Call</a>}
                <a className="button line" target="_blank" rel="noopener noreferrer" href={directions(x)}>Directions</a>
                <button type="button" className="text" onClick={() => setWarn({ [x.id]: plan({ ...x, place: found.centre.name }) })}>Add to my trip</button>
              </div>
              {warn[x.id] && <p className="warn" role="alert">{warn[x.id]}</p>}
            </div>
          </li>
        ))}
      </ol>
      {found && (
        <div className="row end">
          {found.list.length > many && <button type="button" className="button" onClick={() => setMany(many + 12)}>Show more</button>}
          <a className="button line" target="_blank" rel="noopener noreferrer" href={airbnbLink(found.centre.full, search)}>Homes in {found.centre.name} on Airbnb</a>
        </div>
      )}
    </main>
  );
};

export default Near;
