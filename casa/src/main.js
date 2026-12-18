import D from './data.js';
import { heat, probe, backhaul, quality, isWifi, BANDS, roomAt } from './model.js';
import { createView2D } from './v2d.js';
import { createView3D } from './v3d.js';

const KEY = 'casa.dispositivos.v1';
const clone = o => JSON.parse(JSON.stringify(o));
let devices = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || clone(D.devices); } catch { return clone(D.devices); } })();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(devices)); } catch {} };

const st = {
  view: '2d', floor: 'ambos', band: '5', paredes: 'bajas', explode: 0.8, probe: null, sel: null,
  layers: { habitaciones: true, muebles: true, puertas: true, dispositivos: true, senal: true, ondas: false, etiquetas: true }
};
let heats = {};
const recompute = () => { for (const f of D.floors) heats[f.id] = heat(f.id, st.band, devices); if (st.probe) st.probe = probe(devices, st.probe.fid, st.probe.x, st.probe.y, st.band); };

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const v2 = createView2D($('#v2d'), {
  st: () => st, devices: () => devices, heats: () => heats,
  select: id => { st.sel = id; panelDevices(); },
  move: (id, x, y) => { const d = devices.find(d => d.id === id); d.x = x; d.y = y; recompute(); v2.updateDynamic(); syncInputs(); panelProbe(); },
  moved: () => { save(); panelDevices(); },
  probe: (fid, x, y) => { st.probe = probe(devices, fid, x, y, st.band); v2.updateDynamic(); panelProbe(); if (st.view === '3d' || st.view === 'fp') v3.build(); }
});
const v3 = createView3D($('#v3d'), { st: () => st, devices: () => devices, heats: () => heats });

function refresh() {
  recompute(); v2.render(); if (st.view === '3d' || st.view === 'fp') v3.build();
  panelDevices(); panelProbe(); panelPending(); toolbar();
}

/* ─────────── barra de herramientas ─────────── */
const LAYERS = [['habitaciones', 'Ambientes'], ['muebles', 'Muebles'], ['puertas', 'Puertas'], ['dispositivos', 'Dispositivos'], ['senal', 'Señal Wi-Fi'], ['ondas', 'Animar ondas'], ['etiquetas', 'Nombres']];
function seg(id, opts, cur, onpick) {
  const el = $(id); el.innerHTML = opts.map(([v, t]) => `<button data-v="${v}" class="${v === cur ? 'on' : ''}">${t}</button>`).join('');
  el.onclick = e => { const b = e.target.closest('button'); if (b) onpick(b.dataset.v); };
}
function toolbar() {
  seg('#sg-view', [['2d', '2D'], ['3d', '3D'], ['fp', 'Recorrido']], st.view, v => { st.view = v; showView(); toolbar(); });
  seg('#sg-floor', [['ambos', 'Ambos pisos'], ['pb', 'Planta baja'], ['pa', 'Planta alta']], st.floor, v => { st.floor = v; refresh(); });
  seg('#sg-band', Object.entries(BANDS).map(([k, b]) => [k, b.nombre]), st.band, v => { st.band = v; refresh(); });
  seg('#sg-walls', [['bajas', 'Paredes bajas'], ['altas', 'Paredes altas']], st.paredes, v => { st.paredes = v; v3.build(); toolbar(); });
  $('#layers').innerHTML = LAYERS.map(([k, t]) => `<label class="chip ${st.layers[k] ? 'on' : ''}"><input type="checkbox" data-l="${k}" ${st.layers[k] ? 'checked' : ''}>${t}</label>`).join('');
  $('#only3d').style.display = st.view === '3d' ? '' : 'none';
}
$('#layers').onchange = e => { const k = e.target.dataset.l; if (!k) return; st.layers[k] = e.target.checked; refresh(); };
$('#explode').oninput = e => { st.explode = +e.target.value; v3.build(); };
function showView() {
  $('#v2d').style.display = st.view === '2d' ? '' : 'none';
  const is3 = st.view === '3d' || st.view === 'fp';
  $('#v3d').style.display = is3 ? '' : 'none';
  v3.setVisible(is3); v3.setFP(st.view === 'fp'); if (st.view === '3d' || st.view === 'fp') v3.build();
}

/* ─────────── panel: dispositivos ─────────── */
const ICON = { router: 'Router', repetidor: 'Repetidor', ap: 'Access point', otro: 'Otro' };
function panelDevices() {
  $('#devs').innerHTML = devices.map(d => {
    const bh = d.tipo === 'repetidor' ? backhaul(devices, d) : null, q = bh != null && quality(bh);
    return `<div class="dev-row ${st.sel === d.id ? 'sel' : ''}" data-id="${d.id}">
      <div class="dev-h"><b>${esc(d.nombre)}</b><span class="tag">${ICON[d.tipo] || d.tipo}</span><button class="x" data-act="del" title="Quitar">✕</button></div>
      <div class="dev-f">
        <label>Piso <select data-k="floor">${D.floors.map(f => `<option value="${f.id}" ${f.id === d.floor ? 'selected' : ''}>${f.nombre}</option>`).join('')}</select></label>
        <label>x <input type="number" step=".1" data-k="x" value="${d.x.toFixed(2)}"></label>
        <label>y <input type="number" step=".1" data-k="y" value="${d.y.toFixed(2)}"></label>
        <label>Alto <input type="number" step=".1" data-k="z" value="${d.z}"></label>
        ${isWifi(d) ? `<label>Tx dBm <input type="number" step="1" data-k="tx" value="${d.tx}"></label>` : ''}
      </div>
      ${bh != null ? `<div class="bh">Enlace desde el router (5 GHz): <b style="color:${q.c}">${bh.toFixed(0)} dBm · ${q.t}</b></div>` : ''}
      ${d.nota ? `<div class="note">${esc(d.nota)}</div>` : ''}
    </div>`;
  }).join('') || '<p class="sub">Sin dispositivos.</p>';
}
function syncInputs() {
  for (const row of document.querySelectorAll('.dev-row')) {
    const d = devices.find(d => d.id === row.dataset.id); if (!d) continue;
    for (const k of ['x', 'y']) { const i = row.querySelector(`[data-k=${k}]`); if (i && document.activeElement !== i) i.value = d[k].toFixed(2); }
    const bh = d.tipo === 'repetidor' ? backhaul(devices, d) : null, el = row.querySelector('.bh');
    if (el && bh != null) { const q = quality(bh); el.innerHTML = `Enlace desde el router (5 GHz): <b style="color:${q.c}">${bh.toFixed(0)} dBm · ${q.t}</b>`; }
  }
}
$('#devs').addEventListener('change', e => {
  const row = e.target.closest('.dev-row'), k = e.target.dataset.k; if (!row || !k) return;
  const d = devices.find(d => d.id === row.dataset.id); d[k] = k === 'floor' ? e.target.value : parseFloat(e.target.value) || 0;
  save(); refresh();
});
$('#devs').addEventListener('click', e => {
  const row = e.target.closest('.dev-row'); if (!row) return;
  if (e.target.dataset.act === 'del') { devices = devices.filter(d => d.id !== row.dataset.id); save(); refresh(); }
  else { st.sel = row.dataset.id; document.querySelectorAll('.dev-row').forEach(r => r.classList.toggle('sel', r === row)); }
});
$('#add').onclick = e => {
  const t = e.target.dataset.t; if (!t) return;
  const fid = st.floor === 'pa' ? 'pa' : 'pb', n = devices.filter(d => d.tipo === t).length + 1, id = t + '_' + Date.now().toString(36);
  const nombre = { repetidor: 'Repetidor ' + n, ap: 'Access point ' + n, router: 'Router ' + n, otro: 'Dispositivo ' + n }[t];
  devices.push({ id, tipo: t, nombre, floor: fid, x: 6, y: 5.2, z: t === 'otro' ? 1.0 : 0.8, tx: t === 'repetidor' ? 17 : 20 });
  st.sel = id; save(); refresh();
};

/* ─────────── panel: punto de prueba ─────────── */
function panelProbe() {
  const pr = st.probe, el = $('#probe');
  if (!pr) { el.innerHTML = '<p class="sub">Tocá cualquier punto del plano 2D para ver cuánta señal llega ahí y qué atraviesa.</p>'; return; }
  const q = quality(pr.dbm), room = roomAt(pr.fid, pr.x, pr.y), walls = pr.walls;
  const grp = {}; for (const w of walls) grp[w.tipo] = (grp[w.tipo] || 0) + 1;
  el.innerHTML = `<div class="big" style="color:${q.c}">${pr.dbm.toFixed(0)} dBm <small>${q.t}</small></div>
    <div class="sub">${esc(D.floors.find(f => f.id === pr.fid).nombre)} · ${esc(room?.name || '—')} · ${BANDS[st.band].nombre}</div>
    <div>Lo atiende: <b>${esc(pr.dev.nombre)}</b> (${pr.d.toFixed(1)} m)</div>
    <div>Atraviesa: ${Object.keys(grp).length ? Object.entries(grp).map(([t, n]) => `${n}× ${t}`).join(', ') : 'nada (línea directa)'}</div>
    <div class="sub">Pérdida total por obstáculos: ${walls.reduce((a, w) => a + w.loss, 0)} dB</div>`;
}

/* ─────────── panel: pendientes ─────────── */
function panelPending() {
  const f = n => D.floors.find(x => x.id === n).nombre;
  const rows = D.rooms.filter(r => r.estado !== 'visto' || r.tentativa).map(r => {
    const door = D.doors.find(d => d.cierra === r.id);
    const tag = r.estado === 'sin_recorrer' ? 'puerta cerrada' : r.estado === 'sin_mapear' ? 'sin mapear' : r.estado === 'parcial' ? 'visto a medias' : 'ubicación a confirmar';
    return `<li><b>${esc(r.name)}</b> <span class="sub">· ${f(r.floor)} · ${tag}</span></li>`;
  });
  $('#pending').innerHTML = rows.join('');
}

/* ─────────── exportar ─────────── */
$('#copy').onclick = async () => {
  const txt = JSON.stringify({ dispositivos: devices }, null, 2);
  try { await navigator.clipboard.writeText(txt); $('#copy').textContent = '¡Copiado!'; }
  catch { const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); $('#copy').textContent = '¡Copiado!'; }
  setTimeout(() => $('#copy').textContent = 'Copiar posiciones (JSON)', 1600);
};
$('#reset').onclick = () => { devices = clone(D.devices); st.probe = null; save(); refresh(); };

refresh(); showView();
window.__casa = { st, get devices() { return devices; }, refresh, showView };
