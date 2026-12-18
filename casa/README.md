# Plano de la casa (2D / 3D / Wi-Fi)

Borrador armado a partir del video del recorrido. Medidas estimadas.

- `src/data.js` → **el modelo de la casa** (habitaciones, puertas, muebles, dispositivos). Es lo único que hay que editar para corregir el plano.
- `src/model.js` → paredes deducidas de las habitaciones + estimación de señal Wi-Fi (parámetros en `BANDS`).
- `src/v2d.js`, `src/v3d.js`, `src/main.js` → vistas e interfaz.
- `app.js` → bundle generado. Reconstruir con `npm install && npm run build`.
- Abrir `index.html` directamente en el navegador (no necesita servidor).
