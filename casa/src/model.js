import D from './data.js';

export const FL = Object.fromEntries(D.floors.map(f => [f.id, f]));
const r10 = v => Math.round(v * 10);

/* ───────── Paredes: se deducen de los bordes de las habitaciones ─────────
   Cada borde se parte en tramos de 10 cm; los compartidos por 2 habitaciones
   son paredes interiores, los de 1 sola son exteriores. Las puertas abren hueco. */
function buildWalls(fid) {
  const units = new Map();
  const add = (o, line, pos, r) => { const k = o + ',' + line + ',' + pos; if (!units.has(k)) units.set(k, []); units.get(k).push(r); };
  for (const r of D.rooms.filter(r => r.floor === fid && !r.exterior)) {
    const x0 = r10(r.x), y0 = r10(r.y), x1 = r10(r.x + r.w), y1 = r10(r.y + r.h);
    for (let i = x0; i < x1; i++) { add('h', y0, i, r); add('h', y1, i, r); }
    for (let j = y0; j < y1; j++) { add('v', x0, j, r); add('v', x1, j, r); }
  }
  const doors = D.doors.filter(d => d.floor === fid);
  const groups = new Map();
  const share = (a, b) => (a.grupo || []).some(g => (b.grupo || []).includes(g));
  for (const [k, rs] of units) {
    if (rs.length === 2 && share(rs[0], rs[1])) continue;   // ambiente abierto: sin pared
    const c = rs.length;
    const [o, line, pos] = k.split(','); const L = +line, P = +pos;
    const mid = (P + 0.5) / 10, fixed = L / 10;
    let door = null;
    for (const d of doors) {
      if (d.o !== o) continue;
      const dl = o === 'h' ? d.y : d.x, dc = o === 'h' ? d.x : d.y;
      if (Math.abs(dl - fixed) < 0.05 && Math.abs(mid - dc) <= d.w / 2) { door = d; break; }
    }
    const g = o + ',' + L;
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push({ o, L, P, ext: c === 1, door });
  }
  const runs = [];
  for (const arr of groups.values()) {
    arr.sort((a, b) => a.P - b.P);
    let cur = null;
    for (const it of arr) {
      const key = (it.door ? it.door.id : '-') + (it.ext ? 'e' : 'i');
      if (cur && cur.key === key && cur.end === it.P) cur.end = it.P + 1;
      else { if (cur) runs.push(cur); cur = { o: it.o, L: it.L, start: it.P, end: it.P + 1, key, door: it.door, ext: it.ext }; }
    }
    if (cur) runs.push(cur);
  }
  return runs.map(r => {
    const a = r.start / 10, b = r.end / 10, l = r.L / 10;
    return r.o === 'h'
      ? { o: 'h', x1: a, y1: l, x2: b, y2: l, ext: r.ext, door: r.door }
      : { o: 'v', x1: l, y1: a, x2: l, y2: b, ext: r.ext, door: r.door };
  });
}
export const WALLS = Object.fromEntries(D.floors.map(f => [f.id, buildWalls(f.id)]));

const inAnyRoom = (fid, x, y) => D.rooms.some(r => r.floor === fid && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
export const roomAt = (fid, x, y) => D.rooms.find(r => r.floor === fid && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);

/* ───────── Señal Wi-Fi ─────────
   RSSI = Ptx − (L0 + 10·n·log10(d)) − paredes − losa
   Valores típicos de obra residencial; son ajustables acá.            */
export const BANDS = {
  '5':   { nombre: '5 GHz',   L0: 47, n: 2.2, int: 8, ext: 14, slab: 17, stairs: 6, door: { abierta: 0, arco: 0, cerrada: 4 } },
  '2.4': { nombre: '2,4 GHz', L0: 40, n: 2.0, int: 5, ext: 9,  slab: 12, stairs: 4, door: { abierta: 0, arco: 0, cerrada: 3 } }
};
export const isWifi = d => d.tipo === 'router' || d.tipo === 'repetidor' || d.tipo === 'ap';

export function inStairs(x, y) {
  return D.stairs.some(s => x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h);
}

function crossings(fid, x1, y1, x2, y2, t0, t1, P, out) {
  let loss = 0; const rx = x2 - x1, ry = y2 - y1;
  for (const w of WALLS[fid]) {
    const sx = w.x2 - w.x1, sy = w.y2 - w.y1;
    const den = rx * sy - ry * sx; if (Math.abs(den) < 1e-9) continue;
    const qx = w.x1 - x1, qy = w.y1 - y1;
    const t = (qx * sy - qy * sx) / den, u = (qx * ry - qy * rx) / den;
    if (t <= t0 || t > t1 || u < 0 || u > 1) continue;
    let l, tipo;
    if (w.door) { tipo = 'puerta ' + w.door.estado; l = P.door[w.door.estado] ?? 0; if (!l) continue; }
    else { tipo = w.ext ? 'pared exterior' : 'pared'; l = w.ext ? P.ext : P.int; }
    loss += l;
    if (out) out.push({ x: x1 + rx * t, y: y1 + ry * t, floor: fid, tipo, loss: l });
  }
  return loss;
}

/** dBm que recibe el punto (px,py) del piso pf (a altura pz) desde el dispositivo dev. */
export function rssi(dev, px, py, pf, band, pz = 1.0, out = null, meta = null) {
  const P = BANDS[band], fs = FL[dev.floor], ft = FL[pf];
  const zs = fs.z + dev.z, zt = ft.z + pz;
  const dx = px - dev.x, dy = py - dev.y, dz = zt - zs;
  const d = Math.max(1, Math.hypot(dx, dy, dz));
  let loss = P.L0 + 10 * P.n * Math.log10(d), slab = 0;
  if (dev.floor === pf) loss += crossings(pf, dev.x, dev.y, px, py, 0, 1, P, out);
  else {
    const zS = Math.max(fs.z, ft.z) - 0.1;
    const ts = Math.min(1, Math.max(0, (zS - zs) / (zt - zs)));
    loss += crossings(dev.floor, dev.x, dev.y, px, py, 0, ts, P, out) + crossings(pf, dev.x, dev.y, px, py, ts, 1, P, out);
    const cx = dev.x + dx * ts, cy = dev.y + dy * ts;
    slab = inStairs(cx, cy) ? P.stairs : P.slab;
    loss += slab;
    if (out) out.push({ x: cx, y: cy, floor: pf, tipo: slab === P.stairs ? 'hueco de escalera' : 'losa', loss: slab, slab: true });
  }
  if (meta) { meta.d = d; meta.slab = slab; }
  return dev.tx - loss;
}

export function quality(dbm) {
  if (dbm >= -55) return { t: 'Excelente', c: '#1a9850' };
  if (dbm >= -65) return { t: 'Buena',     c: '#66bd63' };
  if (dbm >= -72) return { t: 'Aceptable', c: '#d4b200' };
  if (dbm >= -80) return { t: 'Débil',     c: '#f08a3c' };
  return { t: 'Muy débil', c: '#d73027' };
}

const STOPS = [[-40, 26, 152, 80], [-55, 102, 189, 99], [-65, 217, 239, 139], [-72, 254, 224, 139], [-80, 253, 174, 97], [-88, 244, 109, 67], [-96, 165, 0, 38]];
export function heatColor(dbm) {
  if (dbm >= STOPS[0][0]) return STOPS[0].slice(1);
  for (let i = 1; i < STOPS.length; i++) {
    if (dbm >= STOPS[i][0]) {
      const a = STOPS[i - 1], b = STOPS[i], t = (a[0] - dbm) / (a[0] - b[0]);
      return [0, 1, 2].map(k => Math.round(a[k + 1] + (b[k + 1] - a[k + 1]) * t));
    }
  }
  return STOPS[STOPS.length - 1].slice(1);
}

/** Mapa de calor de un piso: mejor señal entre todos los emisores. */
export function heat(fid, band, devs, res = 0.25) {
  const W = Math.ceil(D.footprint.w / res), H = Math.ceil(D.footprint.h / res);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(W, H);
  const emit = devs.filter(isWifi);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = (i + 0.5) * res, y = (j + 0.5) * res;
    if (!inAnyRoom(fid, x, y)) continue;
    let best = -200;
    for (const d of emit) { const v = rssi(d, x, y, fid, band); if (v > best) best = v; }
    const [r, g, b] = heatColor(best), o = (j * W + i) * 4;
    img.data[o] = r; img.data[o + 1] = g; img.data[o + 2] = b; img.data[o + 3] = emit.length ? 170 : 0;
  }
  ctx.putImageData(img, 0, 0);
  return cv;
}

/** Detalle de un punto: qué emisor lo atiende mejor y qué atraviesa la señal. */
export function probe(devs, fid, x, y, band) {
  let best = null;
  for (const d of devs.filter(isWifi)) {
    const out = [], meta = {};
    const dbm = rssi(d, x, y, fid, band, 1.0, out, meta);
    if (!best || dbm > best.dbm) best = { dev: d, dbm, walls: out, d: meta.d, slab: meta.slab };
  }
  return best && { fid, x, y, ...best };
}

/** Calidad del enlace del router hacia un repetidor (5 GHz, como backhaul). */
export function backhaul(devs, rep) {
  const router = devs.find(d => d.tipo === 'router');
  if (!router || rep === router) return null;
  return rssi(router, rep.x, rep.y, rep.floor, '5', rep.z);
}
