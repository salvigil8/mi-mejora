// ─────────────────────────────────────────────────────────────────────────────
// MODELO DE LA CASA  (todo en metros; x → este, y → sur; (0,0) = esquina NO)
// Reconstruido del recorrido en video + la descripción de recorrido de la dueña de casa. MEDIDAS ESTIMADAS.
// Para corregir/ampliar, basta con editar este archivo (o pasarme el JSON que
// exporta el botón "Copiar JSON" de la página).
//
//  estado de una habitación:
//    visto        → se recorrió y se vio entera
//    parcial      → se vio una parte (falta confirmar medidas/contenido)
//    sin_recorrer → puerta cerrada en el video, no se sabe qué hay adentro
//    sin_mapear   → superficie que existe pero no se vio nada
//
//  estado de una puerta: abierta | cerrada | arco (paso sin hoja)
// ─────────────────────────────────────────────────────────────────────────────
export default {
  meta: {
    nombre: 'Mi casa',
    version: 1,
    fuente: 'video del recorrido (2:30)',
    nota: 'Borrador: medidas estimadas, orden de ambientes inferido del recorrido.'
  },
  footprint: { w: 13, h: 10 },         // la casa es ANCHA (izq-der) y poco profunda
  floors: [
    { id: 'pb', nombre: 'Planta baja', z: 0,   alto: 2.6 },
    { id: 'pa', nombre: 'Planta alta', z: 2.8, alto: 2.6 }
  ],
  // Escalera en U: se entra desde el pasillo por el norte, baja/sube hacia la calle (sur), gira en el
  // descanso y vuelve hacia el norte. El hueco atraviesa la losa (la señal pasa mejor por ahí).
  stairs: [{ id: 'esc', x: 6.2, y: 6.7, w: 2.4, h: 3.3, tipo: 'U', desde: 'pb', hasta: 'pa' }],

  // La CALLE está ABAJO (sur). Entrás por la puerta negra, 3 pasos al frente:
  //   izquierda → primer living · derecha → pasillo con baño · más a la derecha, casi atrás → escalera
  //   al frente y a la derecha → living principal (sillón, tele, router) → mesa/cocina → lavadero
  //   pasillo: puerta del lavadero (junto a la heladera) … al final, a la derecha, cuarto de Baby
  rooms: [
    // ── Planta baja · franja de atrás (norte) ──
    { id: 'pb_liv',  floor: 'pb', name: 'Living principal', x: 0,    y: 0,   w: 6.2, h: 5.5, estado: 'visto', color: '#E9EEFB' },
    { id: 'pb_com',  floor: 'pb', name: 'Comedor',          x: 6.2,  y: 0,   w: 2.4, h: 5.5, estado: 'visto', color: '#FFE7DF' },
    { id: 'pb_coc',  floor: 'pb', name: 'Cocina',           x: 8.6,  y: 0,   w: 2.4, h: 5.5, estado: 'visto', color: '#FFF1D6' },
    { id: 'pb_lav',  floor: 'pb', name: 'Lavadero',         x: 11,   y: 0,   w: 2,   h: 5.5, estado: 'visto', color: '#E3F1F6' },
    // ── Planta baja · franja del frente (sur) ──
    { id: 'pb_lvc',  floor: 'pb', name: 'Primer living',    x: 0,    y: 5.5, w: 3.6, h: 4.5, estado: 'visto', color: '#F3E9F7' },
    { id: 'pb_ent',  floor: 'pb', name: 'Entrada',          x: 3.6,  y: 5.5, w: 2.6, h: 4.5, estado: 'visto', color: '#FBEBD3' },
    { id: 'pb_pas',  floor: 'pb', name: 'Pasillo',          x: 6.2,  y: 5.5, w: 6.8, h: 1.2, estado: 'visto', color: '#F3EEE8' },
    { id: 'pb_esc',  floor: 'pb', name: 'Escalera (U)',     x: 6.2,  y: 6.7, w: 2.4, h: 3.3, estado: 'visto', color: '#F0E4D6' },
    { id: 'pb_ban',  floor: 'pb', name: 'Baño',             x: 8.6,  y: 6.7, w: 1.8, h: 3.3, estado: 'visto', tentativa: true, color: '#E6F4EC' },
    { id: 'pb_bby',  floor: 'pb', name: 'Cuarto de Baby',   x: 10.4, y: 6.7, w: 2.6, h: 3.3, estado: 'visto', color: '#FDE9EF' },
    // ── Planta alta ──
    { id: 'pa_bpr',  floor: 'pa', name: 'Baño principal (jacuzzi)', x: 0,   y: 0,   w: 3.4, h: 4.5, estado: 'visto', tentativa: true, color: '#E6F4EC' },
    { id: 'pa_vest', floor: 'pa', name: 'Vestidor',         x: 3.4,  y: 0,   w: 2.8, h: 4.5, estado: 'visto', tentativa: true, color: '#EFE6F4' },
    { id: 'pa_prin', floor: 'pa', name: 'Cuarto grande (mamá)', x: 0, y: 4.5, w: 6.2, h: 5.5, estado: 'visto', color: '#FBEBD3' },
    { id: 'pa_sm',   floor: 'pa', name: 'Sin mapear',       x: 6.2,  y: 0,   w: 2.4, h: 4.5, estado: 'sin_mapear' },
    { id: 'pa_rel',  floor: 'pa', name: 'Rellano / escritorio', x: 6.2, y: 4.5, w: 2.4, h: 2.2, estado: 'parcial', color: '#FFF1D6' },
    { id: 'pa_esc',  floor: 'pa', name: 'Escalera (U)',     x: 6.2,  y: 6.7, w: 2.4, h: 3.3, estado: 'visto', color: '#F0E4D6' },
    { id: 'pa_bn',   floor: 'pa', name: 'Baño (pasillo)',   x: 8.6,  y: 0,   w: 1.8, h: 4.5, estado: 'sin_recorrer', tentativa: true },
    { id: 'pa_pas',  floor: 'pa', name: 'Pasillo',          x: 8.6,  y: 4.5, w: 1.8, h: 1.2, estado: 'visto', tentativa: true, color: '#F3EEE8' },
    { id: 'pa_her',  floor: 'pa', name: 'Cuarto de mi hermana', x: 10.4, y: 0, w: 2.6, h: 5.7, estado: 'sin_recorrer' },
    { id: 'pa_mio',  floor: 'pa', name: 'Mi cuarto (azul)', x: 8.6,  y: 5.7, w: 4.4, h: 4.3, estado: 'visto', color: '#DCEBFA' }
  ],

  // o: 'h' = la puerta está en una pared horizontal (ocupa un tramo en x); 'v' = pared vertical (tramo en y)
  // swing: hacia qué lado abre la hoja (+1 / −1 sobre el eje perpendicular)
  doors: [
    // PB
    { id: 'd_front', floor: 'pb', x: 4.9, y: 10,  o: 'h', w: 1.0, estado: 'cerrada', tipo: 'principal', swing: -1, nombre: 'Puerta negra de entrada' },
    { id: 'a_lvc',   floor: 'pb', x: 3.6, y: 7.7, o: 'v', w: 2.0, estado: 'arco',    nombre: 'Entrada ↔ primer living (con biombo)' },
    { id: 'a_liv',   floor: 'pb', x: 4.9, y: 5.5, o: 'h', w: 2.0, estado: 'arco',    nombre: 'Entrada ↔ living principal' },
    { id: 'a_pas',   floor: 'pb', x: 6.2, y: 6.1, o: 'v', w: 1.0, estado: 'arco',    nombre: 'Entrada ↔ pasillo' },
    { id: 'a_esc',   floor: 'pb', x: 6.2, y: 8.4, o: 'v', w: 1.6, estado: 'arco',    nombre: 'Entrada ↔ escalera' },
    { id: 'a_esc2',  floor: 'pb', x: 7.4, y: 6.7, o: 'h', w: 1.2, estado: 'arco',    nombre: 'Pasillo ↔ escalera' },
    { id: 'a_com',   floor: 'pb', x: 6.2, y: 2.75,o: 'v', w: 3.0, estado: 'arco',    nombre: 'Living ↔ comedor' },
    { id: 'a_coc',   floor: 'pb', x: 8.6, y: 2.75,o: 'v', w: 3.0, estado: 'arco',    nombre: 'Comedor ↔ cocina' },
    { id: 'a_pcoc',  floor: 'pb', x: 9.6, y: 5.5, o: 'h', w: 1.0, estado: 'arco',    nombre: 'Pasillo ↔ cocina (junto a la heladera)' },
    { id: 'd_lav',   floor: 'pb', x: 11.8,y: 5.5, o: 'h', w: 0.8, estado: 'abierta', swing: -1, nombre: 'Lavadero' },
    { id: 'd_ban',   floor: 'pb', x: 9.4, y: 6.7, o: 'h', w: 0.8, estado: 'abierta', swing: 1,  nombre: 'Baño' },
    { id: 'd_bby',   floor: 'pb', x: 11.8,y: 6.7, o: 'h', w: 0.8, estado: 'abierta', swing: 1,  nombre: 'Cuarto de Baby' },
    { id: 'd_patio', floor: 'pb', x: 4.5, y: 0,   o: 'h', w: 1.6, estado: 'cerrada', tipo: 'vidrio', swing: 1, nombre: 'Salida al patio' },
    // PA
    { id: 'a_rel',   floor: 'pa', x: 7.4, y: 6.7, o: 'h', w: 1.6, estado: 'arco',    nombre: 'Escalera ↔ rellano' },
    { id: 'a_rel2',  floor: 'pa', x: 8.6, y: 5.1, o: 'v', w: 1.0, estado: 'arco',    nombre: 'Rellano ↔ pasillo' },
    { id: 'd_prin',  floor: 'pa', x: 6.2, y: 5.6, o: 'v', w: 0.9, estado: 'abierta', swing: -1, nombre: 'Cuarto grande' },
    { id: 'd_vest',  floor: 'pa', x: 4.8, y: 4.5, o: 'h', w: 0.8, estado: 'abierta', swing: -1, nombre: 'Vestidor' },
    { id: 'd_bpr',   floor: 'pa', x: 1.7, y: 4.5, o: 'h', w: 0.8, estado: 'abierta', swing: -1, nombre: 'Baño principal' },
    { id: 'd_bn',    floor: 'pa', x: 9.5, y: 4.5, o: 'h', w: 0.8, estado: 'cerrada', swing: -1, cierra: 'pa_bn',  nombre: 'Puerta del baño (contra la pared)' },
    { id: 'd_her',   floor: 'pa', x: 10.4,y: 5.1, o: 'v', w: 0.8, estado: 'cerrada', swing: 1,  cierra: 'pa_her', nombre: 'Puerta cuarto de mi hermana (de frente)' },
    { id: 'd_mio',   floor: 'pa', x: 9.5, y: 5.7, o: 'h', w: 0.8, estado: 'abierta', swing: 1,  nombre: 'Mi cuarto' }
  ],

  windows: [
    { floor: 'pb', x: 1.6,  y: 0,  o: 'h', w: 1.2 },
    { floor: 'pb', x: 9.8,  y: 0,  o: 'h', w: 1.4 },
    { floor: 'pb', x: 13,   y: 2.7,o: 'v', w: 1.0 },
    { floor: 'pb', x: 0,    y: 7.7,o: 'v', w: 1.4 },
    { floor: 'pa', x: 13,   y: 8.0,o: 'v', w: 1.6 },
    { floor: 'pa', x: 0,    y: 7.5,o: 'v', w: 1.6 }
  ],

  // muebles: x,y = esquina NO; w = ancho (x), d = fondo (y), h = alto, z = elevación
  furniture: [
    // PB · living principal (TV contra la pared oeste, sillón de frente)
    { floor: 'pb', tipo: 'mueble',   label: 'Mueble TV',  x: 0.1,  y: 1.5,  w: 0.5, d: 2.2,  h: 0.5 },
    { floor: 'pb', tipo: 'tv',       label: 'TV',         x: 0.05, y: 1.8,  w: 0.08,d: 1.6,  h: 0.8, z: 0.7 },
    { floor: 'pb', tipo: 'sofa',     label: 'Sillón',     x: 2.4,  y: 1.2,  w: 0.95,d: 3.2,  h: 0.8 },
    { floor: 'pb', tipo: 'mesa',     label: 'Ratona',     x: 1.1,  y: 1.9,  w: 0.9, d: 1.3,  h: 0.4 },
    // comedor / cocina
    { floor: 'pb', tipo: 'mesa',     label: 'Mesa',       x: 6.6,  y: 1.9,  w: 1.8, d: 1.1,  h: 0.75 },
    { floor: 'pb', tipo: 'silla',    x: 6.7, y: 1.4, w: 0.45, d: 0.45, h: 0.9 },
    { floor: 'pb', tipo: 'silla',    x: 7.7, y: 1.4, w: 0.45, d: 0.45, h: 0.9 },
    { floor: 'pb', tipo: 'silla',    x: 6.7, y: 3.1, w: 0.45, d: 0.45, h: 0.9 },
    { floor: 'pb', tipo: 'silla',    x: 7.7, y: 3.1, w: 0.45, d: 0.45, h: 0.9 },
    { floor: 'pb', tipo: 'mesada',   label: 'Mesada',     x: 8.8,  y: 0.05, w: 2.1, d: 0.6,  h: 0.9 },
    { floor: 'pb', tipo: 'heladera', label: 'Heladera',   x: 10.2, y: 4.75, w: 0.7, d: 0.7,  h: 1.8 },
    { floor: 'pb', tipo: 'electro',  label: 'Lavarropas', x: 12.2, y: 0.4,  w: 0.6, d: 0.6,  h: 0.85 },
    // entrada: biombo, y bajo la escalera el secretaire y el sillón blanco
    { floor: 'pb', tipo: 'biombo',   label: 'Biombo',     x: 3.5,  y: 6.7,  w: 0.1, d: 2.0,  h: 1.7 },
    { floor: 'pb', tipo: 'mueble',   label: 'Secretaire', x: 5.55, y: 8.3,  w: 0.5, d: 0.6,  h: 1.0 },
    { floor: 'pb', tipo: 'sofa',     label: 'Sillón blanco', x: 5.3, y: 9.1, w: 0.75,d: 0.75, h: 0.8 },
    // primer living
    { floor: 'pb', tipo: 'sofa',     label: 'Sillón',     x: 0.4,  y: 7.4,  w: 2.0, d: 0.9,  h: 0.8 },
    { floor: 'pb', tipo: 'mueble',   label: 'Biblioteca', x: 0.1,  y: 5.7,  w: 2.4, d: 0.4,  h: 1.6 },
    // baño / cuarto de Baby
    { floor: 'pb', tipo: 'lavamanos',label: 'Lavamanos',  x: 8.7,  y: 7.0,  w: 0.9, d: 0.5,  h: 0.85 },
    { floor: 'pb', tipo: 'inodoro',  label: 'Inodoro',    x: 9.9,  y: 8.8,  w: 0.4, d: 0.6,  h: 0.4 },
    { floor: 'pb', tipo: 'cajas',    label: 'Colchón / cajas', x: 10.6, y: 7.2, w: 1.8, d: 0.9, h: 0.9 },
    // PA
    { floor: 'pa', tipo: 'mesa',     label: 'Escritorio', x: 6.3,  y: 4.6,  w: 1.4, d: 0.6,  h: 0.75 },
    { floor: 'pa', tipo: 'cama',     label: 'Cama',       x: 11.9, y: 6.0,  w: 0.95,d: 1.9,  h: 0.5 },
    { floor: 'pa', tipo: 'mesa',     label: 'Escritorio PC', x: 9.0, y: 9.3, w: 2.0, d: 0.6,  h: 0.75 },
    { floor: 'pa', tipo: 'cama',     label: 'Cama',       x: 1.2,  y: 6.0,  w: 1.6, d: 2.0,  h: 0.5 },
    { floor: 'pa', tipo: 'mueble',   label: 'Escritorio + TV', x: 4.9, y: 5.6, w: 0.6, d: 2.8, h: 0.8 },
    { floor: 'pa', tipo: 'jacuzzi',  label: 'Jacuzzi',    x: 0.2,  y: 0.3,  w: 1.8, d: 1.8,  h: 0.6 },
    { floor: 'pa', tipo: 'ropa',     label: 'Ropa',       x: 3.6,  y: 0.2,  w: 2.4, d: 0.8,  h: 1.8 }
  ],

  // dispositivos: z = altura sobre el piso; tx = potencia de transmisión (dBm)
  // tipo: router | repetidor | ap  → emiten Wi-Fi;  otro → solo se dibuja (cámara, sensor, etc.)
  devices: [
    { id: 'router', tipo: 'router',    nombre: 'Router principal', corto: 'Router',  floor: 'pb', x: 0.4, y: 3.1, z: 0.55, tx: 20, nota: 'Arriba del mueble de la tele, en el living principal (video 1:07–1:10).' },
    { id: 'rep_pb', tipo: 'repetidor', nombre: 'Repetidor PB',     corto: 'Rep. PB', floor: 'pb', x: 0.4, y: 2.1, z: 0.55, tx: 17, nota: 'También sobre el mueble de la tele, al lado del router.' },
    { id: 'rep_pa', tipo: 'repetidor', nombre: 'Repetidor PA',     corto: 'Rep. PA', floor: 'pa', x: 7.9, y: 4.85, z: 0.8, tx: 17, nota: 'Sobre el escritorio del rellano, apenas se sube la escalera.' }
  ]
};
