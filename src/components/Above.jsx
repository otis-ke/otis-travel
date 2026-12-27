import React, { useMemo } from 'react';
import { above } from '../places';

// The view from above, laid from small satellite tiles so it fills in at once instead of after a wait.
const Above = ({ points, w, h, least, label, children }) => {
  const view = useMemo(() => above(points, w, h, least), [points, w, h, least]);
  return (
    <div className="above" role="img" aria-label={label}>
      <div style={{ aspectRatio: `${w} / ${h}`, width: `max(100cqw, ${(w / h) * 100}cqh)` }}>
        {view.tiles.map((t) => <img key={t.src} src={t.src} alt="" loading="lazy" style={t.style} />)}
        {children && children(view.at)}
      </div>
    </div>
  );
};

export default Above;
