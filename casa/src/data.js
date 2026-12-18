// ─────────────────────────────────────────────────────────────────────────────
// MODELO DE LA CASA  (todo en metros; x → este, y → sur; (0,0) = esquina NO)
// Reconstruido sobre los PLANOS REALES (planta baja y alta) + videos del recorrido.
// Escala estimada con puertas de ~0,9 m (los planos fotografiados no traen cotas): medidas ±10 %.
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
  footprint: { w: 18.5, h: 16.6 },
  floors: [
    { id: 'pb', nombre: 'Planta baja', z: 0,   alto: 2.6 },
    { id: 'pa', nombre: 'Planta alta', z: 2.8, alto: 2.6 }
  ],
  // Escalera en U (con compensados). f1w = ancho del primer tramo (lado del hall),
  // land = profundidad del descanso en el lado de la calle. El hueco atraviesa la losa.
  stairs: [{ id: 'esc', x: 9.9, y: 12.5, w: 2.6, h: 3.9, f1w: 1.4, land: 1.6, desde: 'pb', hasta: 'pa' }],

  // Calle ABAJO (sur). Rooms con `grupo` en común son un solo ambiente abierto (sin pared entre ellos).
  // exterior: true → sin paredes propias (galería, porch, terraza).
  rooms: [
    // ───────── PLANTA BAJA ─────────
    { id: 'pb_gal', floor: 'pb', name: 'Galería',        x: 3.5,  y: 0,   w: 11.6, h: 4.3, estado: 'visto', exterior: true, color: '#E3EEDB' },
    { id: 'pb_liv', floor: 'pb', name: 'Living principal', x: 3.5, y: 4.3, w: 4.3,  h: 4.9, estado: 'visto', grupo: ['open'], color: '#E9EEFB' },
    { id: 'pb_com', floor: 'pb', name: 'Comedor diario', x: 7.8,  y: 4.3, w: 3.5,  h: 4.9, estado: 'visto', grupo: ['open'], color: '#FFE7DF' },
    { id: 'pb_coc', floor: 'pb', name: 'Cocina',         x: 11.3, y: 4.3, w: 3.8,  h: 4.9, estado: 'visto', grupo: ['open'], color: '#FFF1D6' },
    { id: 'pb_cor', floor: 'pb', name: 'Cocina (rincón)', x: 11.3, y: 9.2, w: 2.4, h: 0.8, estado: 'visto', grupo: ['open'], color: '#FFF1D6' },
    { id: 'pb_pso', floor: 'pb', name: 'Paso',           x: 13.7, y: 9.2, w: 1.4,  h: 2.1, estado: 'visto', grupo: ['open', 'hall'], color: '#F3EEE8' },
    { id: 'pb_lav', floor: 'pb', name: 'Lavadero',       x: 15.1, y: 5.4, w: 2.8,  h: 3.8, estado: 'visto', color: '#E3F1F6' },
    { id: 'pb_dep', floor: 'pb', name: 'Depósito',       x: 15.1, y: 9.2, w: 2.8,  h: 2.1, estado: 'visto', color: '#F6EBDD' },
    { id: 'pb_liv2',floor: 'pb', name: 'Primer living',  x: 0.3,  y: 9.2, w: 6.7,  h: 5.6, estado: 'visto', color: '#F3E9F7' },
    { id: 'pb_hal', floor: 'pb', name: 'Hall',           x: 7.0,  y: 9.2, w: 2.9,  h: 4.3, estado: 'visto', grupo: ['hall'], color: '#FBEBD3' },
    { id: 'pb_hae', floor: 'pb', name: 'Hall',           x: 9.9,  y: 9.2, w: 2.6,  h: 3.3, estado: 'visto', grupo: ['hall'], color: '#FBEBD3' },
    { id: 'pb_pas', floor: 'pb', name: 'Pasillo',        x: 12.5, y: 10.0,w: 1.2,  h: 1.3, estado: 'visto', grupo: ['hall'], color: '#F3EEE8' },
    { id: 'pb_por', floor: 'pb', name: 'Porch',          x: 7.0,  y: 13.5,w: 2.9,  h: 2.9, estado: 'visto', exterior: true, color: '#EFE6D8' },
    { id: 'pb_e1',  floor: 'pb', name: 'Escalera',       x: 9.9,  y: 12.5,w: 2.6,  h: 2.3, estado: 'visto', grupo: ['esc'], color: '#F0E4D6' },
    { id: 'pb_e2',  floor: 'pb', name: '',               x: 9.9,  y: 14.8,w: 2.6,  h: 1.6, estado: 'visto', grupo: ['esc'], color: '#F0E4D6' },
    { id: 'pb_ban', floor: 'pb', name: 'Baño',           x: 12.5, y: 11.3,w: 1.2,  h: 3.5, estado: 'visto', color: '#E6F4EC' },
    { id: 'pb_esc', floor: 'pb', name: 'Escritorio (cuarto de Baby)', x: 13.7, y: 11.3, w: 4.2, h: 3.5, estado: 'visto', color: '#FDE9EF' },
    // ───────── PLANTA ALTA ─────────
    { id: 'pa_bg',  floor: 'pa', name: 'Baño grande (jacuzzi)', x: 4.3, y: 4.4, w: 3.7, h: 4.9, estado: 'visto', color: '#E6F4EC' },
    { id: 'pa_ter', floor: 'pa', name: 'Terraza',        x: 8.0,  y: 4.9, w: 3.3,  h: 4.4, estado: 'sin_recorrer', exterior: true, grupo: ['ter'] },
    { id: 'pa_ter2',floor: 'pa', name: '',               x: 11.3, y: 4.9, w: 2.7,  h: 1.4, estado: 'sin_recorrer', exterior: true, grupo: ['ter'] },
    { id: 'pa_bch', floor: 'pa', name: 'Baño',           x: 11.3, y: 6.3, w: 1.9,  h: 3.0, estado: 'sin_recorrer' },
    { id: 'pa_her', floor: 'pa', name: 'Dormitorio (hermana)', x: 13.2, y: 6.3, w: 3.2, h: 5.2, estado: 'sin_recorrer' },
    { id: 'pa_suit',floor: 'pa', name: 'Suit (mamá)',    x: 1.4,  y: 9.3, w: 5.5,  h: 5.4, estado: 'visto', grupo: ['suite'], color: '#FBEBD3' },
    { id: 'pa_ant', floor: 'pa', name: '',               x: 6.9,  y: 9.3, w: 3.0,  h: 1.5, estado: 'visto', grupo: ['suite'], color: '#FBEBD3' },
    { id: 'pa_ves', floor: 'pa', name: 'Vestidor',       x: 6.9,  y: 10.8,w: 3.0,  h: 2.6, estado: 'visto', color: '#EFE6F4' },
    { id: 'pa_ha',  floor: 'pa', name: 'Hall íntimo',    x: 9.9,  y: 9.3, w: 3.3,  h: 2.2, estado: 'visto', grupo: ['hall'], color: '#FFF1D6' },
    { id: 'pa_hb',  floor: 'pa', name: '',               x: 9.9,  y: 11.5,w: 2.5,  h: 1.0, estado: 'visto', grupo: ['hall'], color: '#FFF1D6' },
    { id: 'pa_esc', floor: 'pa', name: 'Escalera',       x: 9.9,  y: 12.5,w: 2.6,  h: 3.9, estado: 'visto', color: '#F0E4D6' },
    { id: 'pa_mio', floor: 'pa', name: 'Mi cuarto (azul)', x: 12.4, y: 11.5, w: 4.5, h: 3.3, estado: 'visto', color: '#DCEBFA' }
  ],

  // o: 'h' = la puerta está en una pared horizontal (ocupa un tramo en x); 'v' = pared vertical (tramo en y)
  // swing: hacia qué lado abre la hoja (+1 / −1 sobre el eje perpendicular)
  doors: [
    // PB
    { id: 'd_front', floor: 'pb', x: 8.4,  y: 13.5, o: 'h', w: 0.9, estado: 'cerrada', tipo: 'principal', swing: -1, nombre: 'Puerta negra de entrada (porch ↔ hall)' },
    { id: 'a_dbl',   floor: 'pb', x: 8.6,  y: 9.2,  o: 'h', w: 1.6, estado: 'arco',    nombre: 'Puerta doble hall ↔ cocina-comedor' },
    { id: 'a_liv2',  floor: 'pb', x: 7.0,  y: 10.4, o: 'v', w: 2.4, estado: 'arco',    nombre: 'Hall ↔ primer living' },
    { id: 'a_esc',   floor: 'pb', x: 10.6, y: 12.5, o: 'h', w: 1.2, estado: 'arco',    nombre: 'Hall ↔ escalera' },
    { id: 'd_ban',   floor: 'pb', x: 12.6, y: 11.3, o: 'h', w: 0.8, estado: 'abierta', swing: 1,  nombre: 'Baño' },
    { id: 'd_esc',   floor: 'pb', x: 14.4, y: 11.3, o: 'h', w: 0.8, estado: 'abierta', swing: 1,  nombre: 'Escritorio (cuarto de Baby)' },
    { id: 'd_lav',   floor: 'pb', x: 15.1, y: 8.6,  o: 'v', w: 0.8, estado: 'abierta', swing: 1,  nombre: 'Lavadero (junto a la heladera)' },
    { id: 'd_lav2',  floor: 'pb', x: 17.0, y: 9.2,  o: 'h', w: 0.8, estado: 'abierta', swing: -1, nombre: 'Lavadero ↔ depósito' },
    { id: 'd_dep',   floor: 'pb', x: 15.1, y: 10.3, o: 'v', w: 0.8, estado: 'abierta', swing: 1,  nombre: 'Depósito (puerta con ventanita)' },
    { id: 'd_patio', floor: 'pb', x: 6.0,  y: 4.3,  o: 'h', w: 1.6, estado: 'cerrada', tipo: 'vidrio', swing: -1, nombre: 'Salida a la galería (cortina verde)' },
    // PA
    { id: 'a_es2',   floor: 'pa', x: 11.1, y: 12.5, o: 'h', w: 2.4, estado: 'arco',    nombre: 'Escalera ↔ hall íntimo' },
    { id: 'd_suit',  floor: 'pa', x: 9.9,  y: 10.0, o: 'v', w: 0.8, estado: 'abierta', swing: -1, nombre: 'Puerta de la suit' },
    { id: 'a_ves',   floor: 'pa', x: 8.2,  y: 10.8, o: 'h', w: 1.0, estado: 'arco',    nombre: 'Suit ↔ vestidor' },
    { id: 'd_bg',    floor: 'pa', x: 6.0,  y: 9.3,  o: 'h', w: 0.8, estado: 'abierta', swing: -1, nombre: 'Baño grande (jacuzzi)' },
    { id: 'd_ter',   floor: 'pa', x: 10.6, y: 9.3,  o: 'h', w: 1.0, estado: 'cerrada', tipo: 'vidrio', swing: -1, cierra: 'pa_ter', nombre: 'Salida a la terraza' },
    { id: 'd_bch',   floor: 'pa', x: 12.2, y: 9.3,  o: 'h', w: 0.7, estado: 'cerrada', swing: -1, cierra: 'pa_bch', nombre: 'Baño (contra la pared)' },
    { id: 'd_her',   floor: 'pa', x: 13.2, y: 10.4, o: 'v', w: 0.8, estado: 'cerrada', swing: 1,  cierra: 'pa_her', nombre: 'Dormitorio de mi hermana (de frente)' },
    { id: 'd_mio',   floor: 'pa', x: 12.4, y: 12.0, o: 'v', w: 0.8, estado: 'abierta', swing: 1,  nombre: 'Mi cuarto' }
  ],

  windows: [
    { floor: 'pb', x: 0.3,  y: 11.9, o: 'v', w: 1.5 },
    { floor: 'pb', x: 3.2,  y: 14.8, o: 'h', w: 3.2 },
    { floor: 'pb', x: 1.6,  y: 9.2,  o: 'h', w: 2.0 },
    { floor: 'pb', x: 16.5, y: 5.4,  o: 'h', w: 1.6 },
    { floor: 'pb', x: 14.9, y: 14.8, o: 'h', w: 2.0 },
    { floor: 'pb', x: 10.6, y: 16.4, o: 'h', w: 1.3 },
    { floor: 'pb', x: 12.8, y: 4.3,  o: 'h', w: 2.0 },
    { floor: 'pa', x: 3.5,  y: 14.7, o: 'h', w: 2.6 },
    { floor: 'pa', x: 14.6, y: 14.8, o: 'h', w: 2.0 },
    { floor: 'pa', x: 6.2,  y: 4.4,  o: 'h', w: 1.6 }
  ],

  // muebles: x,y = esquina NO; w = ancho (x), d = fondo (y), h = alto, z = elevación
  furniture: [
    // PB · living principal (tele contra la pared oeste)
    { floor: 'pb', tipo: 'mueble',   label: 'Mueble TV',  x: 3.6, y: 5.5, w: 0.5, d: 2.2, h: 0.5 },
    { floor: 'pb', tipo: 'tv',       label: 'TV',         x: 3.55,y: 5.8, w: 0.08,d: 1.6, h: 0.8, z: 0.7 },
    { floor: 'pb', tipo: 'sofa',     label: 'Sillón',     x: 5.6, y: 5.2, w: 0.95,d: 3.2, h: 0.8 },
    { floor: 'pb', tipo: 'mesa',     label: 'Ratona',     x: 4.5, y: 5.9, w: 0.9, d: 1.3, h: 0.4 },
    // comedor / cocina
    { floor: 'pb', tipo: 'mesa',     label: 'Mesa',       x: 8.5, y: 5.8, w: 2.2, d: 1.1, h: 0.75 },
    { floor: 'pb', tipo: 'silla',    x: 8.6,  y: 5.3, w: 0.45, d: 0.45, h: 0.9 },
    { floor: 'pb', tipo: 'silla',    x: 9.8,  y: 5.3, w: 0.45, d: 0.45, h: 0.9 },
    { floor: 'pb', tipo: 'silla',    x: 8.6,  y: 6.95,w: 0.45, d: 0.45, h: 0.9 },
    { floor: 'pb', tipo: 'silla',    x: 9.8,  y: 6.95,w: 0.45, d: 0.45, h: 0.9 },
    { floor: 'pb', tipo: 'mesada',   label: 'Mesada',     x: 11.5,y: 4.35,w: 3.4, d: 0.6, h: 0.9 },
    { floor: 'pb', tipo: 'heladera', label: 'Heladera',   x: 14.3,y: 8.4, w: 0.7, d: 0.7, h: 1.8 },
    // lavadero / depósito / baño / escritorio
    { floor: 'pb', tipo: 'electro',  label: 'Lavarropas', x: 16.0,y: 5.8, w: 0.6, d: 0.6, h: 0.85 },
    { floor: 'pb', tipo: 'cajas',    label: 'Estante',    x: 17.3,y: 9.5, w: 0.5, d: 1.6, h: 1.8 },
    { floor: 'pb', tipo: 'lavamanos',label: 'Lavamanos',  x: 12.55,y: 12.0,w: 0.4, d: 0.8, h: 0.85 },
    { floor: 'pb', tipo: 'inodoro',  label: 'Inodoro',    x: 13.2,y: 13.7,w: 0.4, d: 0.6, h: 0.4 },
    { floor: 'pb', tipo: 'cajas',    label: 'Colchón / cajas', x: 15.8, y: 12.0, w: 1.9, d: 0.9, h: 0.9 },
    // hall
    { floor: 'pb', tipo: 'biombo',   label: 'Biombo',     x: 6.85,y: 9.8, w: 0.1, d: 1.8, h: 1.7 },
    { floor: 'pb', tipo: 'mueble',   label: 'Secretaire', x: 9.3, y: 12.2,w: 0.5, d: 0.6, h: 1.0 },
    { floor: 'pb', tipo: 'sofa',     label: 'Sillón blanco', x: 9.0, y: 12.8, w: 0.75, d: 0.75, h: 0.8 },
    // primer living
    { floor: 'pb', tipo: 'sofa',     label: 'Sillón',     x: 1.0, y: 12.9,w: 2.0, d: 0.9, h: 0.8 },
    { floor: 'pb', tipo: 'mueble',   label: 'Biblioteca', x: 0.4, y: 9.4, w: 2.4, d: 0.4, h: 1.6 },
    // PA
    { floor: 'pa', tipo: 'jacuzzi',  label: 'Jacuzzi',    x: 4.5, y: 4.6, w: 1.8, d: 1.8, h: 0.6 },
    { floor: 'pa', tipo: 'cama',     label: 'Cama',       x: 2.4, y: 10.8,w: 1.6, d: 2.0, h: 0.5 },
    { floor: 'pa', tipo: 'mueble',   label: 'Escritorio + TV', x: 6.15, y: 11.2, w: 0.6, d: 2.6, h: 0.8 },
    { floor: 'pa', tipo: 'ropa',     label: 'Ropa',       x: 7.0, y: 10.9,w: 2.8, d: 0.8, h: 1.8 },
    { floor: 'pa', tipo: 'mesa',     label: 'Escritorio', x: 10.0,y: 11.55,w: 1.4,d: 0.5, h: 0.75 },
    { floor: 'pa', tipo: 'cama',     label: 'Cama',       x: 15.9,y: 12.0,w: 0.95,d: 1.9, h: 0.5 },
    { floor: 'pa', tipo: 'mesa',     label: 'Escritorio PC', x: 13.0, y: 14.1, w: 2.0, d: 0.6, h: 0.75 }
  ],

  // dispositivos: z = altura sobre el piso; tx = potencia de transmisión (dBm)
  // tipo: router | repetidor | ap  → emiten Wi-Fi;  otro → solo se dibuja (cámara, sensor, etc.)
  devices: [
    { id: 'router', tipo: 'router',    nombre: 'Router principal', corto: 'Router',  floor: 'pb', x: 3.9,  y: 7.3,  z: 0.55, tx: 20, nota: 'Arriba del mueble de la tele, en el living principal.' },
    { id: 'rep_pb', tipo: 'repetidor', nombre: 'Repetidor PB',     corto: 'Rep. PB', floor: 'pb', x: 3.9,  y: 6.2,  z: 0.55, tx: 17, nota: 'También sobre el mueble de la tele, al lado del router.' },
    { id: 'rep_pa', tipo: 'repetidor', nombre: 'Repetidor PA',     corto: 'Rep. PA', floor: 'pa', x: 10.7, y: 11.8, z: 0.8,  tx: 17, nota: 'Sobre el escritorio del hall íntimo, apenas se sube la escalera.' }
  ]
};
