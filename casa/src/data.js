// ─────────────────────────────────────────────────────────────────────────────
// MODELO DE LA CASA  (todo en metros; x → este, y → sur; (0,0) = esquina NO)
// Borrador armado a ojo desde el video: las MEDIDAS SON ESTIMADAS.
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
  footprint: { w: 9, h: 13 },          // huella total de la casa
  floors: [
    { id: 'pb', nombre: 'Planta baja', z: 0,   alto: 2.6 },
    { id: 'pa', nombre: 'Planta alta', z: 2.8, alto: 2.6 }
  ],
  // hueco de escalera (la señal lo atraviesa con menos pérdida que la losa)
  stairs: [{ id: 'esc', x: 7, y: 10, w: 2, h: 3, desde: 'pb', hasta: 'pa' }],

  // La calle está ABAJO. Entrás por la puerta negra (sur), das unos pasos al frente:
  // a la IZQUIERDA el living (y detrás comedor y cocina), a la DERECHA el pasillo del
  // baño y, unos pasos más a la derecha, la escalera.
  // tentativa: true → el cuarto existe pero no se sabe bien dónde queda.
  rooms: [
    // ── Planta baja · lado izquierdo (oeste): living → comedor → cocina ──
    { id: 'pb_liv',  floor: 'pb', name: 'Living',   x: 0,   y: 8,   w: 4.6, h: 5,   estado: 'visto', color: '#E9EEFB' },
    { id: 'pb_com',  floor: 'pb', name: 'Comedor',  x: 0,   y: 4.6, w: 4.6, h: 3.4, estado: 'visto', color: '#FFE7DF' },
    { id: 'pb_coc',  floor: 'pb', name: 'Cocina',   x: 0,   y: 0,   w: 4.6, h: 4.6, estado: 'visto', color: '#FFF1D6' },
    // ── Planta baja · lado derecho (este): entrada, escalera, pasillo con baño ──
    { id: 'pb_ent',  floor: 'pb', name: 'Entrada',  x: 4.6, y: 10,  w: 2.4, h: 3,   estado: 'visto', color: '#FBEBD3' },
    { id: 'pb_esc',  floor: 'pb', name: 'Escalera', x: 7,   y: 10,  w: 2,   h: 3,   estado: 'visto', color: '#F0E4D6' },
    { id: 'pb_pas',  floor: 'pb', name: 'Pasillo',  x: 4.6, y: 0,   w: 1.2, h: 10,  estado: 'visto', color: '#F3EEE8' },
    { id: 'pb_cua',  floor: 'pb', name: 'Cuarto (¿escritorio?)', x: 5.8, y: 7.5, w: 3.2, h: 2.5, estado: 'parcial', tentativa: true, color: '#EDEDED' },
    { id: 'pb_ban',  floor: 'pb', name: 'Baño',     x: 5.8, y: 5,   w: 3.2, h: 2.5, estado: 'visto', color: '#E6F4EC' },
    { id: 'pb_dep',  floor: 'pb', name: 'Depósito', x: 5.8, y: 2.8, w: 3.2, h: 2.2, estado: 'visto', tentativa: true, color: '#F6EBDD' },
    { id: 'pb_lav',  floor: 'pb', name: 'Lavadero', x: 5.8, y: 0,   w: 3.2, h: 2.8, estado: 'visto', tentativa: true, color: '#E3F1F6' },
    // ── Planta alta (ubicaciones tentativas, salvo la escalera) ──
    { id: 'pa_norte', floor: 'pa', name: 'Sin mapear',       x: 0,   y: 0,  w: 9,   h: 3,   estado: 'sin_mapear' },
    { id: 'pa_ban',   floor: 'pa', name: 'Baño principal',   x: 0,   y: 3,  w: 2.4, h: 3,   estado: 'visto', tentativa: true, color: '#E6F4EC' },
    { id: 'pa_vest',  floor: 'pa', name: 'Vestidor',         x: 2.4, y: 3,  w: 2.2, h: 3,   estado: 'visto', tentativa: true, color: '#EFE6F4' },
    { id: 'pa_prin',  floor: 'pa', name: 'Dormitorio principal', x: 0, y: 6, w: 4.6, h: 3,  estado: 'visto', tentativa: true, color: '#FBEBD3' },
    { id: 'pa_dorm',  floor: 'pa', name: 'Dormitorio azul',  x: 0,   y: 9,  w: 4.6, h: 4,   estado: 'visto', tentativa: true, color: '#DCEBFA' },
    { id: 'pa_pas',   floor: 'pa', name: 'Pasillo',          x: 4.6, y: 3,  w: 1.2, h: 10,  estado: 'visto', tentativa: true, color: '#F3EEE8' },
    { id: 'pa_b',     floor: 'pa', name: 'Cuarto B',         x: 5.8, y: 3,  w: 3.2, h: 3.5, estado: 'sin_recorrer', tentativa: true },
    { id: 'pa_a',     floor: 'pa', name: 'Cuarto A',         x: 5.8, y: 6.5,w: 3.2, h: 3.5, estado: 'sin_recorrer', tentativa: true },
    { id: 'pa_rel',   floor: 'pa', name: 'Rellano / escritorio', x: 5.8, y: 10, w: 1.2, h: 3, estado: 'parcial', tentativa: true, color: '#FFF1D6' },
    { id: 'pa_esc',   floor: 'pa', name: 'Escalera',         x: 7,   y: 10, w: 2,   h: 3,   estado: 'visto', color: '#F0E4D6' }
  ],

  // o: 'h' = la puerta está en una pared horizontal (ocupa un tramo en x); 'v' = pared vertical (tramo en y)
  // swing: hacia qué lado abre la hoja (+1 / −1 sobre el eje perpendicular)
  doors: [
    // PB
    { id: 'd_front', floor: 'pb', x: 5.4, y: 13,  o: 'h', w: 1.0, estado: 'cerrada', tipo: 'principal', swing: -1, nombre: 'Puerta negra de entrada' },
    { id: 'a_liv',   floor: 'pb', x: 4.6, y: 11.5,o: 'v', w: 2.0, estado: 'arco',    nombre: 'Entrada ↔ living (con biombo)' },
    { id: 'a_pas',   floor: 'pb', x: 5.2, y: 10,  o: 'h', w: 1.2, estado: 'arco',    nombre: 'Entrada ↔ pasillo' },
    { id: 'a_esc',   floor: 'pb', x: 7.0, y: 11.5,o: 'v', w: 1.8, estado: 'arco',    nombre: 'Entrada ↔ escalera' },
    { id: 'a_com',   floor: 'pb', x: 4.6, y: 6.3, o: 'v', w: 1.4, estado: 'arco',    nombre: 'Pasillo ↔ comedor' },
    { id: 'd_coc',   floor: 'pb', x: 4.6, y: 2.3, o: 'v', w: 0.8, estado: 'abierta', swing: -1, nombre: 'Pasillo ↔ cocina' },
    { id: 'd_patio', floor: 'pb', x: 2.3, y: 0,   o: 'h', w: 1.6, estado: 'cerrada', tipo: 'vidrio', swing: 1, nombre: 'Salida al patio' },
    { id: 'd_lav',   floor: 'pb', x: 5.8, y: 1.4, o: 'v', w: 0.8, estado: 'abierta', swing: 1, nombre: 'Lavadero' },
    { id: 'd_dep',   floor: 'pb', x: 5.8, y: 3.9, o: 'v', w: 0.8, estado: 'abierta', swing: 1, nombre: 'Depósito' },
    { id: 'd_ban',   floor: 'pb', x: 5.8, y: 6.2, o: 'v', w: 0.8, estado: 'abierta', swing: 1, nombre: 'Baño' },
    { id: 'd_cua',   floor: 'pb', x: 5.8, y: 8.7, o: 'v', w: 0.8, estado: 'abierta', swing: 1, nombre: 'Cuarto (¿escritorio?)' },
    // PA
    { id: 'a_rel',   floor: 'pa', x: 7.0, y: 11.5,o: 'v', w: 1.4, estado: 'arco',    nombre: 'Escalera ↔ rellano' },
    { id: 'a_rel2',  floor: 'pa', x: 5.8, y: 11.5,o: 'v', w: 1.4, estado: 'arco',    nombre: 'Rellano ↔ pasillo' },
    { id: 'd_prin',  floor: 'pa', x: 4.6, y: 7.5, o: 'v', w: 0.9, estado: 'abierta', swing: -1, nombre: 'Dormitorio principal' },
    { id: 'd_dorm',  floor: 'pa', x: 4.6, y: 11,  o: 'v', w: 0.9, estado: 'abierta', swing: -1, nombre: 'Dormitorio azul' },
    { id: 'd_vest',  floor: 'pa', x: 3.5, y: 6,   o: 'h', w: 0.8, estado: 'abierta', swing: -1, nombre: 'Vestidor' },
    { id: 'd_banpa', floor: 'pa', x: 1.2, y: 6,   o: 'h', w: 0.8, estado: 'abierta', swing: -1, nombre: 'Baño principal' },
    { id: 'd_a',     floor: 'pa', x: 5.8, y: 8.2, o: 'v', w: 0.8, estado: 'cerrada', swing: 1, cierra: 'pa_a', nombre: 'Puerta cuarto A' },
    { id: 'd_b',     floor: 'pa', x: 5.8, y: 4.7, o: 'v', w: 0.8, estado: 'cerrada', swing: 1, cierra: 'pa_b', nombre: 'Puerta cuarto B' }
  ],

  windows: [
    { floor: 'pb', x: 0, y: 10.5, o: 'v', w: 1.6 },
    { floor: 'pb', x: 9, y: 1.4,  o: 'v', w: 1.0 },
    { floor: 'pb', x: 9, y: 6.2,  o: 'v', w: 0.6 },
    { floor: 'pa', x: 0, y: 11,   o: 'v', w: 1.6 },
    { floor: 'pa', x: 0, y: 7.5,  o: 'v', w: 1.6 },
    { floor: 'pa', x: 0, y: 4.5,  o: 'v', w: 0.8 }
  ],

  // muebles: x,y = esquina NO; w = ancho (x), d = fondo (y), h = alto, z = elevación
  furniture: [
    // PB · living / comedor / cocina
    { floor: 'pb', tipo: 'sofa',     label: 'Sofá',       x: 1.0, y: 9.2,  w: 3.0, d: 0.95, h: 0.8 },
    { floor: 'pb', tipo: 'mesa',     label: 'Ratona',     x: 1.6, y: 10.7, w: 1.3, d: 0.7,  h: 0.4 },
    { floor: 'pb', tipo: 'mueble',   label: 'Mueble TV',  x: 1.0, y: 12.45,w: 2.4, d: 0.4,  h: 0.5 },
    { floor: 'pb', tipo: 'tv',       label: 'TV',         x: 1.4, y: 12.8, w: 1.6, d: 0.08, h: 0.8, z: 0.7 },
    { floor: 'pb', tipo: 'mueble',   label: 'Secretaire', x: 3.9, y: 8.3,  w: 0.5, d: 0.6,  h: 1.0 },
    { floor: 'pb', tipo: 'biombo',   label: 'Biombo',     x: 4.25,y: 10.6, w: 0.1, d: 1.8,  h: 1.7 },
    { floor: 'pb', tipo: 'mesa',     label: 'Mesa',       x: 1.2, y: 5.5,  w: 2.2, d: 1.0,  h: 0.75 },
    { floor: 'pb', tipo: 'silla',    x: 0.8, y: 5.6, w: 0.45, d: 0.45, h: 0.9 },
    { floor: 'pb', tipo: 'silla',    x: 0.8, y: 6.2, w: 0.45, d: 0.45, h: 0.9 },
    { floor: 'pb', tipo: 'silla',    x: 3.5, y: 5.6, w: 0.45, d: 0.45, h: 0.9 },
    { floor: 'pb', tipo: 'silla',    x: 3.5, y: 6.2, w: 0.45, d: 0.45, h: 0.9 },
    { floor: 'pb', tipo: 'mesada',   label: 'Mesada',     x: 0.05,y: 0.9,  w: 0.6, d: 2.6,  h: 0.9 },
    { floor: 'pb', tipo: 'heladera', label: 'Heladera',   x: 3.8, y: 3.7,  w: 0.7, d: 0.7,  h: 1.8 },
    // PB · lado derecho
    { floor: 'pb', tipo: 'lavamanos',label: 'Lavamanos',  x: 6.0, y: 5.1,  w: 1.4, d: 0.55, h: 0.85 },
    { floor: 'pb', tipo: 'inodoro',  label: 'Inodoro',    x: 8.3, y: 5.4,  w: 0.4, d: 0.6,  h: 0.4 },
    { floor: 'pb', tipo: 'electro',  label: 'Lavarropas', x: 8.2, y: 0.4,  w: 0.6, d: 0.6,  h: 0.85 },
    { floor: 'pb', tipo: 'cajas',    label: 'Cajas',      x: 8.0, y: 3.0,  w: 0.8, d: 1.6,  h: 0.9 },
    // PA
    { floor: 'pa', tipo: 'cama',     label: 'Cama',       x: 0.4, y: 10.0, w: 0.95,d: 1.9,  h: 0.5 },
    { floor: 'pa', tipo: 'mesa',     label: 'Escritorio PC',x: 2.0,y: 12.3, w: 2.4, d: 0.6,  h: 0.75 },
    { floor: 'pa', tipo: 'cama',     label: 'Cama',       x: 0.4, y: 6.3,  w: 1.6, d: 2.0,  h: 0.5 },
    { floor: 'pa', tipo: 'mueble',   label: 'Escritorio + TV',x: 3.0,y: 6.2, w: 0.5, d: 2.4,  h: 0.8 },
    { floor: 'pa', tipo: 'jacuzzi',  label: 'Jacuzzi',    x: 0.2, y: 3.2,  w: 1.6, d: 1.6,  h: 0.6 },
    { floor: 'pa', tipo: 'ropa',     label: 'Ropa',       x: 2.5, y: 3.1,  w: 2.0, d: 0.8,  h: 1.8 },
    { floor: 'pa', tipo: 'mesa',     label: 'Escritorio', x: 5.85,y: 12.3, w: 1.0, d: 0.6,  h: 0.75 }
  ],

  // dispositivos: z = altura sobre el piso; tx = potencia de transmisión (dBm)
  // tipo: router | repetidor | ap  → emiten Wi-Fi;  otro → solo se dibuja (cámara, sensor, etc.)
  devices: [
    { id: 'router', tipo: 'router',    nombre: 'Router principal', corto: 'Router', floor: 'pb', x: 3.9, y: 12.3, z: 0.15, tx: 20, nota: 'Abajo, en el piso del living junto a la pared con los cables (zona del TV).' },
    { id: 'rep_pb', tipo: 'repetidor', nombre: 'Repetidor PB',     corto: 'Rep. PB', floor: 'pb', x: 2.95, y: 12.3, z: 0.15, tx: 17, nota: 'En el video se lo ve en la mano junto al router: confirmar dónde queda.' },
    { id: 'rep_pa', tipo: 'repetidor', nombre: 'Repetidor PA',     corto: 'Rep. PA', floor: 'pa', x: 6.35,y: 12.6, z: 0.8,  tx: 17, nota: 'Sobre el escritorio con papeles, arriba de la escalera.' }
  ]
};
