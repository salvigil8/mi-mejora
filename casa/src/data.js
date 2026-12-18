// ─────────────────────────────────────────────────────────────────────────────
// MODELO DE LA CASA  (todo en metros; x → este, y → sur; (0,0) = esquina NO)
// Trazado sobre el plano vectorial de la guía v5 (rectángulos exactos) + videos y fotos.
// Escala: 32 pt/m (puerta ≈0,8 m, baldosa ≈0,45 m). Sin cotas reales: medidas ±10 %.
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
  footprint: {"w": 15.8, "h": 13.600000000000001},
  floors: [
    { id: 'pb', nombre: 'Planta baja', z: 0,   alto: 2.6 },
    { id: 'pa', nombre: 'Planta alta', z: 2.8, alto: 2.6 }
  ],
  stairs: [{"id": "esc", "x": 8.4, "y": 10.4, "w": 2.3, "h": 2.9, "desde": "pb", "hasta": "pa"}],
  rooms: [
    {"id": "pb_gal", "floor": "pb", "name": "Galería", "x": 3.0, "y": 0.0, "w": 10.0, "h": 3.4, "estado": "visto", "color": "#E3EEDB", "exterior": true},
    {"id": "pb_liv", "floor": "pb", "name": "Living principal", "x": 3.0, "y": 3.4, "w": 6.2, "h": 4.2, "estado": "visto", "color": "#F6EEE1", "grupo": ["open"]},
    {"id": "pb_coc", "floor": "pb", "name": "Cocina / comedor", "x": 9.2, "y": 3.4, "w": 3.8, "h": 4.2, "estado": "visto", "color": "#E3EEE8", "grupo": ["open"]},
    {"id": "pb_pl", "floor": "pb", "name": "Primer living", "x": 0.4, "y": 7.6, "w": 5.5, "h": 4.5, "estado": "visto", "color": "#F6EEE1", "grupo": ["pl"]},
    {"id": "pb_pln", "floor": "pb", "name": "", "x": 0.0, "y": 9.3, "w": 0.4, "h": 1.1, "estado": "visto", "color": "#F6EEE1", "grupo": ["pl"]},
    {"id": "pb_hal", "floor": "pb", "name": "Hall", "x": 5.9, "y": 7.6, "w": 3.7, "h": 2.8, "estado": "visto", "color": "#F8F5EC", "grupo": ["hall"]},
    {"id": "pb_hl", "floor": "pb", "name": "", "x": 5.9, "y": 10.4, "w": 2.5, "h": 0.8, "estado": "visto", "color": "#F8F5EC", "grupo": ["hall"]},
    {"id": "pb_por", "floor": "pb", "name": "Porche", "x": 5.9, "y": 11.2, "w": 2.5, "h": 2.1, "estado": "visto", "color": "#E3EEE8", "exterior": true},
    {"id": "pb_pa1", "floor": "pb", "name": "Paso", "x": 9.6, "y": 7.6, "w": 2.2, "h": 0.6, "estado": "visto", "color": "#F8F5EC", "grupo": ["hall"]},
    {"id": "pb_pas", "floor": "pb", "name": "Pasillo", "x": 9.6, "y": 8.2, "w": 3.4, "h": 1.1, "estado": "visto", "color": "#F8F5EC", "grupo": ["hall"]},
    {"id": "pb_pa2", "floor": "pb", "name": "", "x": 11.8, "y": 7.6, "w": 1.2, "h": 0.6, "estado": "visto", "color": "#F8F5EC", "grupo": ["hall"]},
    {"id": "pb_lav", "floor": "pb", "name": "Lavadero", "x": 13.0, "y": 4.4, "w": 2.4, "h": 3.2, "estado": "visto", "color": "#DDEBF0"},
    {"id": "pb_dep", "floor": "pb", "name": "Depósito", "x": 13.0, "y": 7.6, "w": 2.4, "h": 1.7, "estado": "visto", "color": "#EBE5DB"},
    {"id": "pb_ba1", "floor": "pb", "name": "Baño", "x": 9.6, "y": 9.3, "w": 2.2, "h": 1.1, "estado": "visto", "color": "#DDEBF0", "grupo": ["ban"]},
    {"id": "pb_ba2", "floor": "pb", "name": "", "x": 10.7, "y": 10.4, "w": 1.1, "h": 1.7, "estado": "visto", "color": "#DDEBF0", "grupo": ["ban"]},
    {"id": "pb_esc", "floor": "pb", "name": "Escalera", "x": 8.4, "y": 10.4, "w": 2.3, "h": 2.9, "estado": "visto", "color": "#EFD9B8"},
    {"id": "pb_bby", "floor": "pb", "name": "Cuarto de Beby", "x": 11.8, "y": 9.3, "w": 3.6, "h": 2.8, "estado": "visto", "color": "#F6EEE1"},
    {"id": "pa_bp", "floor": "pa", "name": "Baño privado", "x": 2.8, "y": 4.0, "w": 3.6, "h": 3.8, "estado": "visto", "color": "#DDEBF0"},
    {"id": "pa_ter", "floor": "pa", "name": "Terraza", "x": 6.4, "y": 4.0, "w": 3.4, "h": 3.8, "estado": "sin_recorrer", "color": "#E3EEDB", "grupo": ["ter"], "exterior": true},
    {"id": "pa_te2", "floor": "pa", "name": "", "x": 9.8, "y": 4.0, "w": 2.6, "h": 1.0, "estado": "sin_recorrer", "color": "#E3EEDB", "grupo": ["ter"], "exterior": true},
    {"id": "pa_bc", "floor": "pa", "name": "Baño", "x": 9.8, "y": 5.0, "w": 2.0, "h": 2.8, "estado": "visto", "color": "#DDEBF0"},
    {"id": "pa_her", "floor": "pa", "name": "Cuarto de tu hermana", "x": 11.8, "y": 5.0, "w": 3.6, "h": 4.6, "estado": "sin_recorrer"},
    {"id": "pa_mam", "floor": "pa", "name": "Cuarto de mamá", "x": 0.4, "y": 7.8, "w": 5.2, "h": 4.8, "estado": "visto", "color": "#F6EEE1", "grupo": ["suite"]},
    {"id": "pa_pp", "floor": "pa", "name": "Pasillo privado", "x": 5.6, "y": 7.8, "w": 2.8, "h": 1.3, "estado": "visto", "color": "#F6EEE1", "grupo": ["suite"]},
    {"id": "pa_ves", "floor": "pa", "name": "Vestidor", "x": 5.6, "y": 9.1, "w": 2.8, "h": 2.5, "estado": "visto", "color": "#EEE3D3"},
    {"id": "pa_ha", "floor": "pa", "name": "Hall íntimo", "x": 8.4, "y": 7.8, "w": 3.4, "h": 1.8, "estado": "visto", "color": "#F8F5EC", "grupo": ["hall"]},
    {"id": "pa_hb", "floor": "pa", "name": "", "x": 8.4, "y": 9.6, "w": 2.3, "h": 0.8, "estado": "visto", "color": "#F8F5EC", "grupo": ["hall"]},
    {"id": "pa_esc", "floor": "pa", "name": "Escalera", "x": 8.4, "y": 10.4, "w": 2.3, "h": 2.9, "estado": "visto", "color": "#EFD9B8"},
    {"id": "pa_mio", "floor": "pa", "name": "Tu cuarto", "x": 10.7, "y": 9.6, "w": 4.7, "h": 3.0, "estado": "visto", "color": "#F6EEE1"}
  ],
  doors: [
    {"id": "d_front", "floor": "pb", "x": 7.2, "y": 11.2, "o": "h", "w": 0.9, "estado": "cerrada", "nombre": "Puerta negra de entrada", "tipo": "principal", "swing": -1},
    {"id": "a_dbl", "floor": "pb", "x": 7.3, "y": 7.6, "o": "h", "w": 1.4, "estado": "arco", "nombre": "Abertura doble hall ↔ living principal"},
    {"id": "a_pl", "floor": "pb", "x": 5.9, "y": 8.6, "o": "v", "w": 2.1, "estado": "arco", "nombre": "Hall ↔ primer living"},
    {"id": "a_esc", "floor": "pb", "x": 9.6, "y": 10.4, "o": "h", "w": 1.1, "estado": "arco", "nombre": "Hall ↔ escalera"},
    {"id": "d_ban", "floor": "pb", "x": 10.6, "y": 9.3, "o": "h", "w": 0.8, "estado": "abierta", "nombre": "Baño", "swing": 1},
    {"id": "d_bby", "floor": "pb", "x": 12.3, "y": 9.3, "o": "h", "w": 0.8, "estado": "abierta", "nombre": "Cuarto de Beby", "swing": 1},
    {"id": "a_coc", "floor": "pb", "x": 12.3, "y": 7.6, "o": "h", "w": 1.25, "estado": "arco", "nombre": "Paso junto a las heladeras"},
    {"id": "d_lav", "floor": "pb", "x": 13.0, "y": 7.1, "o": "v", "w": 0.8, "estado": "abierta", "nombre": "Lavadero", "swing": 1},
    {"id": "d_dep", "floor": "pb", "x": 14.2, "y": 7.6, "o": "h", "w": 0.8, "estado": "abierta", "nombre": "Depósito", "swing": 1},
    {"id": "d_gal", "floor": "pb", "x": 5.7, "y": 3.4, "o": "h", "w": 1.8, "estado": "arco", "nombre": "Salida a la galería (cortinas verdes)"},
    {"id": "d_bp", "floor": "pa", "x": 4.7, "y": 7.8, "o": "h", "w": 0.8, "estado": "abierta", "nombre": "Baño privado", "swing": -1},
    {"id": "a_mam", "floor": "pa", "x": 8.4, "y": 8.4, "o": "v", "w": 1.0, "estado": "arco", "nombre": "Pasillo privado ↔ hall"},
    {"id": "a_ves", "floor": "pa", "x": 7.0, "y": 9.1, "o": "h", "w": 1.0, "estado": "arco", "nombre": "Vestidor"},
    {"id": "d_bc", "floor": "pa", "x": 11.3, "y": 7.8, "o": "h", "w": 0.8, "estado": "abierta", "nombre": "Baño compartido", "swing": -1},
    {"id": "d_mio", "floor": "pa", "x": 11.4, "y": 9.6, "o": "h", "w": 0.8, "estado": "abierta", "nombre": "Tu cuarto", "swing": 1},
    {"id": "d_her", "floor": "pa", "x": 11.8, "y": 9.0, "o": "v", "w": 0.8, "estado": "cerrada", "nombre": "Cuarto de tu hermana", "swing": 1, "cierra": "pa_her"},
    {"id": "d_ter", "floor": "pa", "x": 9.1, "y": 7.8, "o": "h", "w": 1.2, "estado": "cerrada", "nombre": "Salida a la terraza", "tipo": "vidrio", "swing": -1, "cierra": "pa_ter"},
    {"id": "a_es2", "floor": "pa", "x": 9.6, "y": 10.4, "o": "h", "w": 2.2, "estado": "arco", "nombre": "Hall ↔ escalera"}
  ],
  windows: [
    {"floor": "pb", "o": "h", "x": 3.9, "y": 3.4, "w": 0.7},
    {"floor": "pb", "o": "h", "x": 7.2, "y": 3.4, "w": 2.7},
    {"floor": "pb", "o": "h", "x": 10.5, "y": 3.4, "w": 1.8},
    {"floor": "pb", "o": "h", "x": 1.0, "y": 7.6, "w": 1.1},
    {"floor": "pb", "o": "h", "x": 1.3, "y": 12.1, "w": 2.8},
    {"floor": "pb", "o": "h", "x": 12.8, "y": 12.1, "w": 1.8},
    {"floor": "pb", "o": "h", "x": 13.5, "y": 4.4, "w": 1.3},
    {"floor": "pb", "o": "h", "x": 9.0, "y": 13.3, "w": 0.8},
    {"floor": "pa", "o": "h", "x": 1.4, "y": 12.6, "w": 2.8},
    {"floor": "pa", "o": "h", "x": 12.2, "y": 12.6, "w": 1.6},
    {"floor": "pa", "o": "h", "x": 3.5, "y": 4.0, "w": 1.5},
    {"floor": "pa", "o": "h", "x": 10.6, "y": 5.0, "w": 0.9},
    {"floor": "pa", "o": "h", "x": 12.6, "y": 5.0, "w": 1.1},
    {"floor": "pa", "o": "v", "x": 6.4, "y": 6.9, "w": 1.0},
    {"floor": "pa", "o": "h", "x": 9.0, "y": 13.3, "w": 0.8}
  ],
  furniture: [
    {"floor": "pb", "tipo": "mueble", "x": 3.1, "y": 4.1, "w": 0.48, "d": 2.6, "h": 0.5, "label": "Mueble TV"},
    {"floor": "pb", "tipo": "tv", "x": 3.3, "y": 4.7, "w": 0.16, "d": 1.41, "h": 0.8, "label": "TV", "z": 0.7},
    {"floor": "pb", "tipo": "sofa", "x": 5.7, "y": 4.9, "w": 0.91, "d": 2.48, "h": 0.8, "label": "Sillón en L"},
    {"floor": "pb", "tipo": "sofa", "x": 3.9, "y": 6.6, "w": 1.71, "d": 0.72, "h": 0.8},
    {"floor": "pb", "tipo": "mesa", "x": 4.2, "y": 5.1, "w": 0.78, "d": 1.17, "h": 0.4, "label": "Mesa baja"},
    {"floor": "pb", "tipo": "sofa", "x": 5.5, "y": 3.7, "w": 0.85, "d": 0.7, "h": 0.8, "label": "Butaca"},
    {"floor": "pb", "tipo": "mesa", "x": 4.2, "y": 3.7, "w": 0.7, "d": 0.6, "h": 0.4},
    {"floor": "pb", "tipo": "mesa", "x": 8.8, "y": 5.1, "w": 2.09, "d": 1.05, "h": 0.75, "label": "Mesa"},
    {"floor": "pb", "tipo": "mesada", "x": 10.4, "y": 3.5, "w": 2.48, "d": 0.68, "h": 0.9, "label": "Mesada"},
    {"floor": "pb", "tipo": "mesada", "x": 12.2, "y": 4.2, "w": 0.7, "d": 1.99, "h": 0.9},
    {"floor": "pb", "tipo": "heladera", "x": 9.8, "y": 7.3, "w": 1.75, "d": 0.72, "h": 1.8, "label": "Heladeras"},
    {"floor": "pb", "tipo": "mueble", "x": 8.1, "y": 6.9, "w": 1.15, "d": 0.56, "h": 0.9},
    {"floor": "pb", "tipo": "electro", "x": 13.2, "y": 4.5, "w": 0.7, "d": 0.78, "h": 0.85, "label": "Lavarropas"},
    {"floor": "pb", "tipo": "cajas", "x": 14.8, "y": 4.9, "w": 0.44, "d": 2.05, "h": 1.8, "label": "Estante"},
    {"floor": "pb", "tipo": "cajas", "x": 13.1, "y": 8.0, "w": 0.48, "d": 1.15, "h": 1.5},
    {"floor": "pb", "tipo": "electro", "x": 14.7, "y": 8.5, "w": 0.52, "d": 0.64, "h": 1.2},
    {"floor": "pb", "tipo": "mueble", "x": 4.7, "y": 7.7, "w": 1.03, "d": 0.46, "h": 0.75, "label": "Escritorio"},
    {"floor": "pb", "tipo": "sofa", "x": 2.3, "y": 7.8, "w": 0.89, "d": 0.85, "h": 0.8, "label": "Sillón"},
    {"floor": "pb", "tipo": "sofa", "x": 3.2, "y": 7.8, "w": 0.89, "d": 0.85, "h": 0.8},
    {"floor": "pb", "tipo": "sofa", "x": 0.7, "y": 9.0, "w": 0.72, "d": 0.76, "h": 0.6},
    {"floor": "pb", "tipo": "sofa", "x": 0.7, "y": 9.9, "w": 0.72, "d": 0.76, "h": 0.6},
    {"floor": "pb", "tipo": "mesa", "x": 1.9, "y": 9.6, "w": 1.35, "d": 0.62, "h": 0.4, "label": "Mesa baja"},
    {"floor": "pb", "tipo": "biombo", "x": 5.3, "y": 10.6, "w": 0.42, "d": 1.25, "h": 1.7, "label": "Biombo"},
    {"floor": "pb", "tipo": "mueble", "x": 3.0, "y": 11.4, "w": 1.47, "d": 0.52, "h": 0.9, "label": "Consola"},
    {"floor": "pb", "tipo": "inodoro", "x": 11.1, "y": 10.7, "w": 0.56, "d": 1.31, "h": 0.5, "label": "Bañera"},
    {"floor": "pb", "tipo": "lavamanos", "x": 9.8, "y": 11.3, "w": 0.6, "d": 0.44, "h": 0.85},
    {"floor": "pb", "tipo": "inodoro", "x": 10.6, "y": 11.3, "w": 0.44, "d": 0.58, "h": 0.4},
    {"floor": "pb", "tipo": "cajas", "x": 12.1, "y": 11.4, "w": 1.67, "d": 0.54, "h": 0.5, "label": "Colchón / cajas"},
    {"floor": "pa", "tipo": "cama", "x": 1.2, "y": 8.7, "w": 1.57, "d": 1.95, "h": 0.5, "label": "Cama"},
    {"floor": "pa", "tipo": "mueble", "x": 0.5, "y": 8.7, "w": 0.2, "d": 2.03, "h": 0.9},
    {"floor": "pa", "tipo": "mueble", "x": 0.6, "y": 8.0, "w": 0.5, "d": 0.48, "h": 0.5},
    {"floor": "pa", "tipo": "mueble", "x": 0.6, "y": 10.8, "w": 0.5, "d": 0.48, "h": 0.5},
    {"floor": "pa", "tipo": "mueble", "x": 4.5, "y": 9.2, "w": 0.89, "d": 0.48, "h": 0.8, "label": "TV"},
    {"floor": "pa", "tipo": "ropa", "x": 5.7, "y": 9.2, "w": 0.5, "d": 2.15, "h": 1.8, "label": "Ropero"},
    {"floor": "pa", "tipo": "ropa", "x": 7.8, "y": 9.2, "w": 0.5, "d": 2.15, "h": 1.8},
    {"floor": "pa", "tipo": "jacuzzi", "x": 4.5, "y": 4.3, "w": 1.67, "d": 1.59, "h": 0.6, "label": "Jacuzzi"},
    {"floor": "pa", "tipo": "mueble", "x": 3.0, "y": 5.2, "w": 0.6, "d": 1.73, "h": 0.9, "label": "Mesada"},
    {"floor": "pa", "tipo": "jacuzzi", "x": 9.9, "y": 5.2, "w": 1.69, "d": 0.78, "h": 0.55, "label": "Bañera"},
    {"floor": "pa", "tipo": "inodoro", "x": 9.9, "y": 6.8, "w": 0.56, "d": 0.72, "h": 0.4},
    {"floor": "pa", "tipo": "mesa", "x": 12.1, "y": 11.8, "w": 2.17, "d": 0.62, "h": 0.75, "label": "Escritorio"},
    {"floor": "pa", "tipo": "sofa", "x": 14.5, "y": 10.0, "w": 0.72, "d": 0.68, "h": 0.4, "label": "Puff"},
    {"floor": "pa", "tipo": "mesa", "x": 8.5, "y": 9.0, "w": 0.66, "d": 1.31, "h": 0.75, "label": "Escritorio + monitor"}
  ],
  devices: [
    {"id": "router", "tipo": "router", "nombre": "Router principal", "corto": "Router", "floor": "pb", "x": 3.4, "y": 4.5, "z": 0.55, "tx": 20, "nota": "Sobre el mueble de la TV (pared izquierda del living principal)."},
    {"id": "rep_pb", "tipo": "repetidor", "nombre": "Repetidor PB", "corto": "Rep. PB", "floor": "pb", "x": 3.4, "y": 5.2, "z": 0.55, "tx": 17, "nota": "También sobre el mueble de la TV, junto al router."},
    {"id": "rep_pa", "tipo": "repetidor", "nombre": "Repetidor PA", "corto": "Rep. PA", "floor": "pa", "x": 9.0, "y": 12.1, "z": 0.8, "tx": 17, "nota": "Sobre el escritorio del descanso, apenas se sube la escalera."}
  ]
};
