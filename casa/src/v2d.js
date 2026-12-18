import D from './data.js';
import { WALLS, isWifi } from './model.js';

const COL = {
  sofa: '#cdbfae', mesa: '#c9a77f', mueble: '#a98467', tv: '#2b2b33', silla: '#b88a5a', mesada: '#d9d4cc',
  heladera: '#c7ccd3', electro: '#e8eef2', inodoro: '#f4f4f4', cajas: '#caa66b', bici: '#8a8f99', cama: '#9db8e0', biombo: '#c49a5a', jacuzzi: '#f7f7f7', ropa: '#8a7a9a', lavamanos: '#f1f1f1'
};
const DEV = { router: ['#2E2A3B', '#fff', 'R'], repetidor: ['#fff', '#2BB3A3', 'r'], ap: ['#fff', '#8E7CF0', 'AP'], otro: ['#FFC14D', '#2E2A3B', '•'] };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function createView2D(root, api) {
  let drag = null, moved = false;

  function leaf(d) {           // hoja de puerta abierta + arco de giro
    const s = d.swing ?? 1, w = d.w;
    const px = d.o === 'h' ? d.x - w / 2 : d.x, py = d.o === 'h' ? d.y : d.y - w / 2;
    const ex = d.o === 'h' ? [1, 0] : [0, 1], ey = d.o === 'h' ? [0, s] : [s, 0];
    let pts = '';
    for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; pts += `${(px + w * (Math.cos(a) * ex[0] + Math.sin(a) * ey[0])).toFixed(3)},${(py + w * (Math.cos(a) * ex[1] + Math.sin(a) * ey[1])).toFixed(3)} `; }
    return `<line x1="${px}" y1="${py}" x2="${px + w * ey[0]}" y2="${py + w * ey[1]}" stroke="#7a5a3a" stroke-width=".07"/>` +
           `<polyline points="${pts}" fill="none" stroke="#b9a58f" stroke-width=".03" stroke-dasharray=".08 .06"/>`;
  }

  function floorSVG(fid) {
    const st = api.st(), L = st.layers, { w, h } = D.footprint;
    const rooms = D.rooms.filter(r => r.floor === fid);
    let s = `<svg viewBox="-0.6 -0.6 ${w + 1.2} ${h + 1.2}" data-floor="${fid}" xmlns="http://www.w3.org/2000/svg">`;
    s += `<defs><marker id="arr" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto"><path d="M0,0L4,2L0,4z" fill="#8b6b4a"/></marker><pattern id="hatch-${fid}" width=".3" height=".3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width=".3" height=".3" fill="#ece7f7"/><line x1="0" y1="0" x2="0" y2=".3" stroke="#b9aee0" stroke-width=".09"/></pattern>` +
          `<pattern id="hatch2-${fid}" width=".3" height=".3" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width=".3" height=".3" fill="#f4f4f4"/><line x1="0" y1="0" x2="0" y2=".3" stroke="#d6d6d6" stroke-width=".06"/></pattern></defs>`;
    s += `<rect x="-0.6" y="-0.6" width="${w + 1.2}" height="${h + 1.2}" fill="#FBF7F1"/>`;
    // habitaciones
    if (L.habitaciones) for (const r of rooms) {
      const fill = r.estado === 'sin_recorrer' ? `url(#hatch-${fid})` : r.estado === 'sin_mapear' ? `url(#hatch2-${fid})` : (r.color || '#fff');
      s += `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${fill}"/>`;
    }
    if (L.senal) s += `<image id="heat-${fid}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" opacity=".72" style="pointer-events:none"/>`;
    for (const r of rooms) if (r.tentativa) s += `<rect x="${r.x + .06}" y="${r.y + .06}" width="${r.w - .12}" height="${r.h - .12}" fill="none" stroke="#e0902b" stroke-width=".05" stroke-dasharray=".2 .12" style="pointer-events:none"/>`;
    // escalera en U (dos tramos + descanso en el lado de la calle)
    for (const t of D.stairs) {
      const n = 8, L = t.h - 1.0, hw = t.w / 2;
      s += `<g opacity=".7" stroke="#8b6b4a" stroke-width=".035"><rect x="${t.x + .1}" y="${t.y + .1}" width="${t.w - .2}" height="${t.h - .2}" fill="none"/><line x1="${t.x + hw}" y1="${t.y + .1}" x2="${t.x + hw}" y2="${t.y + L}"/>`;
      for (let i = 1; i < n; i++) { const yy = t.y + .1 + (L - .1) * i / n; s += `<line x1="${t.x + .1}" y1="${yy}" x2="${t.x + t.w - .1}" y2="${yy}"/>`; }
      s += `<line x1="${t.x + .1}" y1="${t.y + L}" x2="${t.x + t.w - .1}" y2="${t.y + L}"/></g>`;
      s += `<path d="M${t.x + hw / 2},${t.y + .4} L${t.x + hw / 2},${t.y + L + .35} Q${t.x + hw},${t.y + t.h - .15} ${t.x + hw * 1.5},${t.y + L + .35} L${t.x + hw * 1.5},${t.y + .5}" fill="none" stroke="#8b6b4a" stroke-width=".05" marker-end="url(#arr)" opacity=".8"/>`;
    }
    // muebles
    if (L.muebles) for (const f of D.furniture.filter(f => f.floor === fid)) {
      s += `<rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.d}" rx=".06" fill="${COL[f.tipo] || '#ccc'}" fill-opacity=".85" stroke="#8a7f72" stroke-width=".02"/>`;
      if (f.label && f.w > .55) s += `<text x="${f.x + f.w / 2}" y="${f.y + f.d / 2 + .07}" font-size=".19" text-anchor="middle" fill="#4a4338" style="pointer-events:none">${esc(f.label)}</text>`;
    }
    // ventanas
    for (const wd of D.windows.filter(x => x.floor === fid)) {
      const a = wd.o === 'h' ? [wd.x - wd.w / 2, wd.y, wd.x + wd.w / 2, wd.y] : [wd.x, wd.y - wd.w / 2, wd.x, wd.y + wd.w / 2];
      s += `<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" stroke="#4FA8FF" stroke-width=".22" stroke-linecap="butt"/>`;
    }
    // paredes
    for (const w_ of WALLS[fid]) if (!w_.door)
      s += `<line x1="${w_.x1}" y1="${w_.y1}" x2="${w_.x2}" y2="${w_.y2}" stroke="#2E2A3B" stroke-width="${w_.ext ? .2 : .12}" stroke-linecap="square"/>`;
    // puertas
    if (L.puertas) for (const d of D.doors.filter(d => d.floor === fid)) {
      const a = d.o === 'h' ? [d.x - d.w / 2, d.y, d.x + d.w / 2, d.y] : [d.x, d.y - d.w / 2, d.x, d.y + d.w / 2];
      if (d.estado === 'abierta') s += leaf(d);
      else if (d.estado === 'cerrada') {
        const unk = d.cierra && D.rooms.find(r => r.id === d.cierra)?.estado === 'sin_recorrer';
        s += `<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" stroke="${d.tipo === 'vidrio' ? '#4FA8FF' : unk ? '#e0902b' : '#9a6b3f'}" stroke-width=".16" stroke-linecap="butt"/>`;
        if (unk) s += `<g transform="translate(${d.x} ${d.y})"><circle r=".23" fill="#FFC14D" stroke="#2E2A3B" stroke-width=".05"/><text y=".1" font-size=".3" font-weight="700" text-anchor="middle" fill="#2E2A3B">?</text><title>${esc(d.nombre)}: cerrada, sin recorrer</title></g>`;
      } else s += `<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" stroke="#bfae98" stroke-width=".05" stroke-dasharray=".1 .08"/>`;
    }
    // etiquetas
    if (L.etiquetas) for (const r of rooms) {
      const fs = r.w < 2.5 ? .24 : .3, cx = r.x + r.w / 2, cy = r.y + r.h / 2;
      const lines = [r.name]; if (r.estado === 'sin_recorrer') lines.push('sin recorrer'); else if (r.estado === 'parcial') lines.push('(parcial)'); if (r.tentativa) lines.push('ubicación tentativa');
      s += `<text font-size="${fs}" text-anchor="middle" fill="#2E2A3B" style="pointer-events:none;font-weight:600" paint-order="stroke" stroke="#ffffffb0" stroke-width=".07">` +
           lines.map((t, i) => `<tspan x="${cx}" y="${cy + (i - (lines.length - 1) / 2) * fs * 1.15 + fs * .35}"${i ? ' font-weight="400" font-size=".2"' : ''}>${esc(t)}</tspan>`).join('') + `</text>`;
    }
    // punto de prueba
    s += `<g id="probe-${fid}" style="pointer-events:none"></g>`;
    // dispositivos
    if (L.dispositivos) for (const d of api.devices().filter(x => x.floor === fid)) {
      const [bg, fg, ch] = DEV[d.tipo] || DEV.otro;
      let rings = '';
      if (L.ondas && isWifi(d)) for (let i = 0; i < 3; i++)
        rings += `<circle r=".3" fill="none" stroke="#2BB3A3" stroke-width=".05" style="pointer-events:none"><animate attributeName="r" from=".3" to="5.5" dur="3.6s" begin="${i * 1.2}s" repeatCount="indefinite"/><animate attributeName="opacity" from=".75" to="0" dur="3.6s" begin="${i * 1.2}s" repeatCount="indefinite"/></circle>`;
      s += `<g class="dev" data-dev="${d.id}" transform="translate(${d.x} ${d.y})" style="cursor:grab">${rings}<circle r=".34" fill="transparent"/>` +
           `<circle r=".27" fill="${bg}" stroke="${fg}" stroke-width=".07"/><circle r=".27" fill="none" stroke="#2E2A3B" stroke-width=".03"/>` +
           `<text y=".09" font-size=".26" font-weight="700" text-anchor="middle" fill="${fg}" style="pointer-events:none">${ch}</text>` +
           `<text y=".66" font-size=".24" text-anchor="middle" fill="#2E2A3B" paint-order="stroke" stroke="#ffffffd0" stroke-width=".08" style="pointer-events:none;font-weight:600">${esc(d.corto || d.nombre)}</text></g>`;
    }
    // norte
    s += `<g transform="translate(${w + .05} -.15)"><text font-size=".24" text-anchor="middle" fill="#7C7690">N↑</text></g>`;
    return s + `</svg>`;
  }

  function render() {
    const st = api.st(), fl = st.floor === 'ambos' ? D.floors.map(f => f.id) : [st.floor];
    root.innerHTML = fl.map(fid => `<div class="plan"><div class="plan-t">${D.floors.find(f => f.id === fid).nombre}</div>${floorSVG(fid)}</div>`).join('');
    root.classList.toggle('two', fl.length > 1);
    updateDynamic();
  }

  function updateDynamic() {
    const st = api.st(), H = api.heats(), pr = st.probe;
    for (const svg of root.querySelectorAll('svg')) {
      const fid = svg.dataset.floor, img = svg.querySelector(`#heat-${fid}`);
      if (img && H[fid]) img.setAttribute('href', H[fid].toDataURL());
      for (const g of svg.querySelectorAll('.dev')) {
        const d = api.devices().find(x => x.id === g.dataset.dev);
        if (d) g.setAttribute('transform', `translate(${d.x} ${d.y})`);
      }
      const pg = svg.querySelector(`#probe-${fid}`); if (!pg) continue;
      pg.innerHTML = '';
      if (pr && pr.fid === fid) {
        let t = '';
        if (pr.dev.floor === fid) t += `<line x1="${pr.dev.x}" y1="${pr.dev.y}" x2="${pr.x}" y2="${pr.y}" stroke="#2E2A3B" stroke-width=".05" stroke-dasharray=".16 .1"/>`;
        else t += `<line x1="${pr.dev.x}" y1="${pr.dev.y}" x2="${pr.x}" y2="${pr.y}" stroke="#8E7CF0" stroke-width=".05" stroke-dasharray=".05 .12"/>`;
        for (const c of pr.walls) if (c.floor === fid && !c.slab)
          t += `<g transform="translate(${c.x} ${c.y})"><circle r=".12" fill="#fff" stroke="#d73027" stroke-width=".05"/><path d="M-.06,-.06L.06,.06M.06,-.06L-.06,.06" stroke="#d73027" stroke-width=".04"/></g>`;
        t += `<g transform="translate(${pr.x} ${pr.y})"><circle r=".2" fill="#FF7A66" stroke="#fff" stroke-width=".06"/></g>`;
        pg.innerHTML = t;
      } else if (pr && pr.dev.floor === fid) {
        pg.innerHTML = `<line x1="${pr.dev.x}" y1="${pr.dev.y}" x2="${pr.x}" y2="${pr.y}" stroke="#8E7CF0" stroke-width=".05" stroke-dasharray=".05 .12"/>`;
      }
    }
  }

  const toXY = (svg, ev) => { const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };

  root.addEventListener('pointerdown', ev => {
    const g = ev.target.closest('.dev'); if (!g) return;
    ev.preventDefault();
    drag = { id: g.dataset.dev, svg: g.ownerSVGElement }; moved = false;
    api.select(drag.id);
  });
  window.addEventListener('pointermove', ev => {
    if (!drag) return; moved = true;
    const svg = root.querySelector(`svg[data-floor="${drag.svg.dataset.floor}"]`) || drag.svg;
    let [x, y] = toXY(svg, ev);
    x = Math.round(Math.min(D.footprint.w - .1, Math.max(.1, x)) * 20) / 20;
    y = Math.round(Math.min(D.footprint.h - .1, Math.max(.1, y)) * 20) / 20;
    api.move(drag.id, x, y);
  });
  const end = () => { if (drag) { api.moved(); drag = null; } };
  window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);

  root.addEventListener('click', ev => {
    if (moved) { moved = false; return; }
    if (ev.target.closest('.dev')) return;
    const svg = ev.target.closest('svg'); if (!svg) return;
    const [x, y] = toXY(svg, ev);
    if (x < 0 || y < 0 || x > D.footprint.w || y > D.footprint.h) return;
    api.probe(svg.dataset.floor, x, y);
  });

  return { render, updateDynamic };
}
