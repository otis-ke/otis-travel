// Live, free sources that need no key: OpenStreetMap for hotels, Esri for the view from above,
// Wikivoyage for the area and Open-Meteo for the weather.
const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile';
const HALF = 20037508.34;

const merc = ({ lat, lon }) => [lon * 111319.4908, Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 6378137];
// The satellite tiles for a picture that holds every point, with a way to find each point on it in percent.
export function above(points, w, h, least = 500) {
  const all = points.map(merc), xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const s = Math.max(least / Math.min(w, h), ((Math.max(...xs) - Math.min(...xs)) * 1.25) / w, ((Math.max(...ys) - Math.min(...ys)) * 1.35) / h);
  const box = [cx - (w / 2) * s, cy - (h / 2) * s, cx + (w / 2) * s, cy + (h / 2) * s];
  const z = Math.max(1, Math.min(18, Math.ceil(Math.log2(156543.034 / s) - 0.25))), size = (2 * HALF) / 2 ** z;
  const tiles = [];
  for (let x = Math.floor((box[0] + HALF) / size); x * size - HALF < box[2]; x += 1) {
    for (let y = Math.floor((HALF - box[3]) / size); HALF - y * size > box[1]; y += 1) {
      tiles.push({
        src: `${ESRI}/${z}/${y}/${x}`,
        style: { left: `${((x * size - HALF - box[0]) / (w * s)) * 100}%`, top: `${((box[3] - HALF + y * size) / (h * s)) * 100}%`, width: `${(size / (w * s)) * 100 + 0.05}%`, height: `${(size / (h * s)) * 100 + 0.05}%` },
      });
    }
  }
  return {
    tiles,
    at: (p) => { const [x, y] = merc(p); return { left: `${((x - box[0]) / (w * s)) * 100}%`, top: `${((box[3] - y) / (h * s)) * 100}%` }; },
  };
}
export function km(a, b) {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lon - a.lon) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
export const far = (d) => (d < 1 ? `${Math.round(d * 1000)} m` : `${d.toFixed(d < 10 ? 1 : 0)} km`);

const KIND = { hotel: 'Hotel', guest_house: 'Guest house', chalet: 'Chalet', camp_site: 'Campsite', apartment: 'Apartment', hostel: 'Hostel' };
const site = (u) => (!u ? '' : /^https?:\/\//.test(u) ? u : `https://${u}`);
export async function hotelsNear(text) {
  const g = await fetch(`https://nominatim.openstreetmap.org/search?${new URLSearchParams({ q: text, format: 'jsonv2', limit: 1, 'accept-language': 'en' })}`);
  if (!g.ok) throw new Error('The place search is busy. Try again in a moment.');
  const [p] = await g.json();
  if (!p) throw new Error(`No place called "${text}" was found. Try a town or a park.`);
  const centre = { lat: Number(p.lat), lon: Number(p.lon), name: p.name || text, full: p.display_name };
  const inKenya = /Kenya$/.test(p.display_name);
  const radius = inKenya ? 40 : 6;
  let list = [];
  if (inKenya) {
    const rows = await (await fetch(`${process.env.PUBLIC_URL}/kenya.json`)).json();
    list = rows.map(([id, name, kind, lat, lon, web, phone, stars]) => ({ id, name, kind: KIND[kind], lat, lon, web, phone, stars }));
  }
  // Places outside Kenya, and Kenyan ones that our own list does not hold, are asked for live.
  if (list.filter((x) => km(centre, x) < radius).length < 6) {
    const q = `[out:json][timeout:20];nwr[tourism~"^(hotel|guest_house|chalet|hostel|apartment)$"][name](around:${radius * 1000},${centre.lat},${centre.lon});out center tags 150;`;
    const r = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: new URLSearchParams({ data: q }) });
    if (!r.ok && !list.length) throw new Error('The hotel search is busy. Try again in a minute.');
    if (r.ok) {
      const seen = new Set(list.map((x) => x.id));
      (await r.json()).elements.forEach((x) => {
        const id = x.type[0] + x.id, t = x.tags;
        if (!seen.has(id)) list.push({ id, name: t['name:en'] || t.name, kind: KIND[t.tourism], lat: x.lat ?? x.center.lat, lon: x.lon ?? x.center.lon, web: site(t.website || t['contact:website']), phone: (t.phone || t['contact:phone'] || '').split(/[;,]/)[0], stars: t.stars || '' });
      });
    }
  }
  const near = list.map((x) => ({ ...x, km: km(centre, x) })).filter((x) => x.km < radius)
    // Places you can actually contact come first, then the nearest.
    .sort((a, b) => (Boolean(b.web || b.phone) - Boolean(a.web || a.phone)) || a.km - b.km);
  return { centre, list: near };
}

export async function aboutArea(page) {
  const r = await fetch(`https://en.wikivoyage.org/w/api.php?${new URLSearchParams({ action: 'query', prop: 'extracts', exintro: 1, explaintext: 1, redirects: 1, titles: page, format: 'json', formatversion: 2, origin: '*' })}`);
  const text = (await r.json()).query.pages[0].extract || '';
  return text.trim().length > 60 ? { text: text.trim(), url: `https://en.wikivoyage.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}` } : null;
}
export async function weatherAt({ lat, lon }) {
  const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&timezone=auto&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=7`);
  const { daily: d } = await r.json();
  return d.time.map((t, i) => ({ day: t, high: Math.round(d.temperature_2m_max[i]), low: Math.round(d.temperature_2m_min[i]), rain: d.precipitation_probability_max[i] }));
}
