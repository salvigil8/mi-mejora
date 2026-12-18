import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import D from './data.js';
import { WALLS, isWifi } from './model.js';

const FCOL = { sofa: 0xcdbfae, mesa: 0xc9a77f, mueble: 0xa98467, tv: 0x1c1c22, silla: 0xb88a5a, mesada: 0xd9d4cc, heladera: 0xc7ccd3, electro: 0xe8eef2, inodoro: 0xf4f4f4, cajas: 0xcaa66b, bici: 0x8a8f99, cama: 0x9db8e0, biombo: 0xc49a5a, jacuzzi: 0xf7f7f7, ropa: 0x8a7a9a, lavamanos: 0xf1f1f1 };

function label(text, sub, color = '#2E2A3B') {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const g = c.getContext('2d'); g.textAlign = 'center';
  g.font = '600 46px system-ui,sans-serif'; g.lineWidth = 9; g.strokeStyle = 'rgba(255,255,255,.9)'; g.fillStyle = color;
  g.strokeText(text, 256, sub ? 56 : 80); g.fillText(text, 256, sub ? 56 : 80);
  if (sub) { g.font = '400 34px system-ui,sans-serif'; g.strokeText(sub, 256, 104); g.fillText(sub, 256, 104); }
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false }));
  sp.scale.set(2.4, 0.6, 1); sp.renderOrder = 10; return sp;
}

export function createView3D(root, api) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  root.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
  camera.position.set(0, 13, 16);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 1.6, 0); controls.enableDamping = true; controls.maxPolarAngle = Math.PI * 0.49;
  controls.update();
  scene.add(new THREE.HemisphereLight(0xffffff, 0xcfc4b4, 1.0));
  const sun = new THREE.DirectionalLight(0xffffff, 1.3); sun.position.set(-8, 18, 12); scene.add(sun);

  let content = new THREE.Group(); scene.add(content);
  let rings = [], visible = false, running = false;
  const cx = D.footprint.w / 2, cz = D.footprint.h / 2;
  const X = x => x - cx, Z = y => y - cz;
  const mat = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });
  const box = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); return b; };

  function build() {
    scene.remove(content);
    content.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose?.(); });
    content = new THREE.Group(); scene.add(content); rings = [];
    const st = api.st(), L = st.layers, devs = api.devices(), H = api.heats();
    const show = st.floor === 'ambos' ? D.floors.map(f => f.id) : [st.floor];
    const full = st.paredes === 'altas';

    // suelo exterior
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), mat(0xF3ECE0)); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.3; content.add(ground);

    for (const f of D.floors.filter(f => show.includes(f.id))) {
      const g = new THREE.Group(); g.position.y = f.z + (f.id === 'pa' ? st.explode : 0); content.add(g);
      const WH = full ? f.alto : 1.25;

      // pisos por habitación (en PA el hueco de escalera queda abierto)
      for (const r of D.rooms.filter(r => r.floor === f.id)) {
        if (f.id === 'pa' && D.stairs.some(s => s.x === r.x && s.y === r.y && s.w === r.w && s.h === r.h)) continue;
        const unk = r.estado === 'sin_recorrer', nm = r.estado === 'sin_mapear';
        const col = unk ? 0xb9aee0 : nm ? 0xdadada : new THREE.Color(r.color || '#eee').multiplyScalar(0.96).getHex();
        g.add(box(r.w - 0.01, 0.2, r.h - 0.01, mat(col, unk || nm ? { transparent: true, opacity: 0.75 } : {}), X(r.x + r.w / 2), -0.1, Z(r.y + r.h / 2)));
        if (L.etiquetas) {
          const sp = label(r.name, unk ? 'sin recorrer' : r.tentativa ? 'ubicación tentativa' : r.estado === 'parcial' ? '(parcial)' : '', unk ? '#5a4a99' : '#2E2A3B');
          sp.position.set(X(r.x + r.w / 2), 0.35, Z(r.y + r.h / 2)); const k = Math.min(1, r.w / 3); sp.scale.multiplyScalar(Math.max(.55, k)); g.add(sp);
        }
      }
      // escalera en U: tramo 1 (oeste) sube hacia el sur hasta el descanso; tramo 2 (este) vuelve al norte
      if (f.id === 'pb') for (const s of D.stairs) {
        const n = 8, L = s.h - 1.0, dd = (L - 0.1) / n, rise = D.floors[1].z / 2 / n, w1 = s.w / 2 - 0.15, sm = mat(0xb08a62);
        for (let i = 0; i < n; i++) {
          const h1 = rise * (i + 1), yc = s.y + 0.1 + dd * (i + 0.5);
          g.add(box(w1, h1, dd, sm, X(s.x + 0.1 + w1 / 2), h1 / 2, Z(yc)));
          const h2 = D.floors[1].z / 2 + rise * (i + 1), yc2 = s.y + L - 0.1 - dd * (i + 0.5) + 0.1;
          g.add(box(w1, h2, dd, sm, X(s.x + s.w - 0.1 - w1 / 2), h2 / 2, Z(yc2)));
        }
        g.add(box(s.w - 0.2, D.floors[1].z / 2, 0.9, mat(0xc29a70), X(s.x + s.w / 2), D.floors[1].z / 4, Z(s.y + s.h - 0.55)));
      }
      // paredes
      for (const w of WALLS[f.id]) {
        const t = w.ext ? 0.18 : 0.12, len = Math.hypot(w.x2 - w.x1, w.y2 - w.y1);
        const mx = (w.x1 + w.x2) / 2, my = (w.y1 + w.y2) / 2, horiz = w.o === 'h';
        const m = mat(w.ext ? 0xe3dccf : 0xf3eee5);
        const put = (hy0, hy1) => g.add(box(horiz ? len + t : t, hy1 - hy0, horiz ? t : len + t, m, X(mx), (hy0 + hy1) / 2, Z(my)));
        if (!w.door) put(0, WH); else if (full) put(2.05, f.alto);
      }
      // puertas
      if (L.puertas) for (const d of D.doors.filter(d => d.floor === f.id)) {
        const s = d.swing ?? 1, hz = d.o === 'h';
        if (d.estado === 'cerrada') {
          const unk = d.cierra && D.rooms.find(r => r.id === d.cierra)?.estado === 'sin_recorrer';
          const m = d.tipo === 'vidrio' ? mat(0x8cc8ff, { transparent: true, opacity: .45 }) : mat(unk ? 0xe0902b : 0x8a5a33);
          g.add(box(hz ? d.w - .04 : .06, 2.0, hz ? .06 : d.w - .04, m, X(d.x), 1.0, Z(d.y)));
          if (unk) { const q = label('?', '', '#b36b00'); q.position.set(X(d.x), 2.45, Z(d.y)); q.scale.set(.8, .2, 1); g.add(q); }
        } else if (d.estado === 'abierta') {
          g.add(box(hz ? .05 : d.w, 2.0, hz ? d.w : .05, mat(0x8a5a33), X(hz ? d.x - d.w / 2 : d.x + s * d.w / 2), 1.0, Z(hz ? d.y + s * d.w / 2 : d.y - d.w / 2)));
        }
      }
      // muebles
      if (L.muebles) for (const m of D.furniture.filter(m => m.floor === f.id))
        g.add(box(m.w, m.h, m.d, mat(FCOL[m.tipo] || 0xcccccc), X(m.x + m.w / 2), (m.z || 0) + m.h / 2, Z(m.y + m.d / 2)));
      // mapa de calor como alfombra semitransparente
      if (L.senal && H[f.id]) {
        const tex = new THREE.CanvasTexture(H[f.id]); tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter;
        const p = new THREE.Mesh(new THREE.PlaneGeometry(D.footprint.w, D.footprint.h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: .8, depthWrite: false }));
        p.rotation.x = -Math.PI / 2; p.position.set(0, 0.04, 0); p.renderOrder = 2; g.add(p);
      }
      // dispositivos
      if (L.dispositivos) for (const d of devs.filter(d => d.floor === f.id)) {
        let m;
        if (d.tipo === 'router') m = box(.22, .3, .12, mat(0x2E2A3B), 0, .15, 0);
        else if (d.tipo === 'repetidor') { m = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .16, 20), mat(0xffffff)); m.position.y = .08; }
        else m = new THREE.Mesh(new THREE.SphereGeometry(.1, 16, 12), mat(0xFFC14D));
        const grp = new THREE.Group(); grp.position.set(X(d.x), d.z, Z(d.y)); grp.add(m);
        const pin = new THREE.Mesh(new THREE.ConeGeometry(.12, .4, 12), mat(0x2BB3A3)); pin.rotation.x = Math.PI; pin.position.y = .75; grp.add(pin);
        const lb = label(d.corto || d.nombre, ''); lb.position.y = 1.15; lb.scale.set(1.8, .45, 1); grp.add(lb);
        if (L.ondas && isWifi(d)) for (let i = 0; i < 3; i++) {
          const r = new THREE.Mesh(new THREE.RingGeometry(.97, 1, 64), new THREE.MeshBasicMaterial({ color: 0x2BB3A3, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
          r.rotation.x = -Math.PI / 2; r.position.y = .06; r.userData.ph = i / 3; grp.add(r); rings.push(r);
        }
        g.add(grp);
      }
    }
    // punto de prueba
    const pr = st.probe;
    if (pr && show.includes(pr.fid) && show.includes(pr.dev.floor)) {
      const fy = f => FL(f).z + (f === 'pa' ? st.explode : 0);
      const a = new THREE.Vector3(X(pr.dev.x), fy(pr.dev.floor) + pr.dev.z + .1, Z(pr.dev.y)), b = new THREE.Vector3(X(pr.x), fy(pr.fid) + 1, Z(pr.y));
      content.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), new THREE.LineDashedMaterial({ color: 0xFF7A66, dashSize: .25, gapSize: .15 })));
      content.children[content.children.length - 1].computeLineDistances();
      const s = new THREE.Mesh(new THREE.SphereGeometry(.15, 16, 12), new THREE.MeshBasicMaterial({ color: 0xFF7A66 })); s.position.copy(b); content.add(s);
    }
  }
  const FL = id => D.floors.find(f => f.id === id);

  function resize() { const w = root.clientWidth, h = root.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(root);

  function tick(t) {
    if (!visible) { running = false; return; }
    for (const r of rings) {
      const p = ((t / 1000) * 0.3 + r.userData.ph) % 1;
      r.scale.setScalar(.3 + p * 7); r.material.opacity = .55 * (1 - p);
    }
    controls.update(); renderer.render(scene, camera); requestAnimationFrame(tick);
  }
  function setVisible(v) { visible = v; if (v) { resize(); if (!running) { running = true; requestAnimationFrame(tick); } } }

  return { build, setVisible, resize };
}
