# Informe inicial de auditoría — ICE MEDICAL (prototipo)

## Objetivos entregables
- Auditoría completa de rendimiento, SEO, accesibilidad y estado técnico.
- Corrección de experiencia móvil crítica.
- Mejora de velocidad de carga con objetivo < 2s.
- Flujo de contacto simplificado y único.
- Setup básico de analytics y eventos de conversión.

## Cambios aplicados en este prototipo
- Nuevo layout responsive con un solo `H1` y secciones semánticas.
- Imágenes referenciadas en `images/` (webp preferido, fallback jpg) y `loading="lazy"`.
- Contacto: único formulario en la sección `#contacto` con evento de conversión gtag.
- Scripts diferidos y CSS externo mínimo para reducir bloqueo de render.
- `products.json` con ejemplos y precios aproximados (fuentes estimadas; validar).

## Hallazgos y acciones recomendadas (priorizadas)

### Crítico
- Reemplazar `G-XXXXXXXXXX` por ID GA4 y verificar que los eventos (`conversion`) llegan correctamente.
- Revisar y corregir enlaces rotos y etiquetas con texto vacío (iconos) en el sitio real.
- Habilitar cabeceras de seguridad (HSTS, CSP, X-Frame-Options, X-Content-Type-Options).

### Alto
- Implementar `srcset`/`sizes` para imágenes de producto (ya preparado en prototipo).
- Mover scripts de terceros a carga diferida o cargar bajo consentimiento.
- Añadir `rel=preload` a fuentes críticas y recursos CSS críticos.

### Medio
- Crear página de producto/landing con contenido único para mejorar SEO.
- Añadir structured data (Product, Organization, BreadcrumbList).

## Plan recomendado (3 meses)
- Mes 1: Implementaciones técnicas (seguridad, analytics, corrección de enlaces, H1, meta tags).
- Mes 2: Rendimiento (optimización de imágenes, critical CSS, CDN, revisión de plugins WP que bloquean render).
- Mes 3: Contenido y conversión (landing pages por categoría, pruebas A/B en CTA, integración de CRM).

## Métricas objetivo
- Tiempo de carga (FCP + TTFB) < 2s en 75% de usuarios móviles reales.
- Accessibility score >= 90 (Lighthouse).
- Increase de conversiones de contacto +20% tras simplificar flujo.


## Notas sobre precios incluidos
Los precios en `products.json` son estimados a partir de catálogos y comparativas de mercado; deben verificarse con proveedores o actualizarse con datos reales del inventario/ERP.


---
Generado como prototipo estático dentro de la carpeta `ICEMEDICAL`. Para pasar a producción, implementar backend para cotizaciones y formularios, y conectar Google Tag Manager/Analytics correctamente.
