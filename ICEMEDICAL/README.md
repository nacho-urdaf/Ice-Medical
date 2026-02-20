ICE MEDICAL — Rebuild (static prototype)

Estructura: 
- `index.html` — página principal responsive y optimizada
- `styles.css` — estilos mínimos con CSS crítico separado
- `script.js` — carga dinámica de `products.json` y eventos de analytics
- `products.json` — catálogo de ejemplo con precios estimados
- `images/` — imágenes en webp/jpg (descargadas del sitio actual cuando sea posible)
- `docs/audit-report.md` — informe de auditoría y plan de trabajo

Instrucciones rápidas:
1. Abrir un servidor local (p.ej. `npx http-server ICEMEDICAL -p 8080`) y visitar `http://localhost:8080`.
2. Reemplazar `G-XXXXXXXXXX` en `index.html` por tu ID de GA4.
3. Reemplazar endpoint de `form` (Formspree) por el tuyo o implementar backend.
4. Verificar que las imágenes en `images/` estén presentes; si faltan, usar `scripts/download-images.sh` (si se provee) o descargar manualmente.

Siguientes pasos recomendados:
- Completar la conversión real del checkout y endpoints para cotizaciones.
- Implementar consentimiento de cookies y tag manager.
- Ejecutar Lighthouse y aplicar recomendaciones concretas para alcanzar <2s en móvil.
