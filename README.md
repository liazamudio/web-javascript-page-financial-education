# Bursatech

Plataforma educativa 100% estática que enseña análisis fundamental, análisis técnico, valuación empresarial y JavaScript aplicado a finanzas mediante contenido interactivo, calculadoras y simuladores — dirigida a personas que están aprendiendo a invertir o a programar herramientas financieras.

<!-- COMPLETAR: no se encontró un GIF o captura de pantalla del sitio en el repositorio (la carpeta images/ solo contiene assets de un template previo de e-commerce, no relacionados con el producto actual). Agregar una captura real de index.html o de una calculadora en uso. -->
![demo](ruta-a-gif-o-screenshot.gif)

## Problema / Motivación

El sitio agrupa en un solo lugar teoría de inversión (conceptos básicos, análisis técnico y fundamental) con herramientas prácticas (calculadoras de razones financieras, DCF, comparación multiempresa) y una guía de JavaScript aplicada a finanzas, para que el aprendizaje no se quede solo en teoría.

<!-- COMPLETAR: motivación original del proyecto (¿es un proyecto de curso/portafolio, un producto real, o ambos?) y el problema específico que buscabas resolver — no es inferible solo del código. -->

## Demo

<!-- COMPLETAR: no hay una URL de demo en vivo verificable desde el código. robots.txt y sitemap.xml apuntan a https://bursatech.com, pero no se pudo confirmar que ese dominio esté sirviendo esta versión del sitio. Confirma y enlaza la URL real, o adjunta capturas de pantalla. -->
🔗 [Link a versión en vivo](url)

## Stack técnico

- **Frontend**: HTML5 semántico + ARIA, CSS3 (Grid, Flexbox, variables nativas), JavaScript ES6+ vanilla (clases, async/await, Intersection Observer API) — sin framework ni bundler
- **Librerías UI**: Bootstrap 5.1.3 y Font Awesome 6.0.0, cargadas vía CDN (jsDelivr / cdnjs)
- **Backend**: No aplica — no hay servidor de aplicación, API ni build step; todo corre en el navegador. El formulario de contacto (`scripts/contact-form.js`) solo valida en el cliente, no envía datos a ningún endpoint
- **Base de datos**: No aplica
- **Infraestructura/Deploy**: Pensado para hosting estático servido por Apache (incluye `.htaccess` con reglas de cache, compresión GZIP/Brotli y cabeceras de seguridad). Incluye funcionalidad PWA (`manifest.json`, `sw.js`) con instalación y modo offline
  <!-- COMPLETAR: no se encontró configuración de CI/CD (sin .github/workflows, netlify.toml, vercel.json ni Dockerfile). Indicar dónde y cómo se despliega actualmente el sitio. -->

## Características principales

- Cursos interactivos: conceptos básicos de inversión, análisis técnico, análisis fundamental y JavaScript para finanzas (`guiaProgJS/`)
- Calculadoras financieras: razones financieras, valuación por múltiplos, flujos descontados (DCF) y tasa de descuento
- Análisis multiempresarial: comparación y evaluación de varias empresas en paralelo
- PWA instalable con soporte offline (Service Worker con estrategias Cache First / Network First / Stale While Revalidate)
- SEO técnico: datos estructurados JSON-LD, sitemap.xml, meta tags y Open Graph
- Accesibilidad: roles ARIA, navegación por teclado, soporte para `prefers-contrast` y `prefers-reduced-motion`

## Cómo correrlo localmente

El proyecto no tiene dependencias ni proceso de build: es HTML/CSS/JS servido tal cual. Se necesita un servidor estático local (abrir los archivos directamente con `file://` rompe el Service Worker y las rutas absolutas).

```bash
# 1. Clonar el repositorio
git clone https://github.com/liazamudio/web-javascript-page-financial-education.git
cd web-javascript-page-financial-education

# 2. Levantar un servidor estático (elige uno)

# Con Python 3
python -m http.server 8000

# Con Node.js
npx live-server --port=8000

# Con PHP
php -S localhost:8000
```

Abrir `http://localhost:8000` en el navegador. No se requieren variables de entorno: no existe archivo `.env.example` ni ninguna clave/API consumida por el frontend.

## Decisiones técnicas relevantes

<!-- COMPLETAR: por qué se eligió un stack 100% vanilla (sin React/Vue ni bundler) en vez de un framework, por qué Bootstrap vía CDN en lugar de un design system propio, y qué trade-offs se aceptaron (por ejemplo: sin build step implica despliegue simple pero sin code-splitting ni optimización automática de assets). Esta información depende de las decisiones del autor y no es inferible solo del código. -->

## Estado del proyecto

**Activo.** Historial de commits con actividad hasta 2026-08-13 (último commit: "Se agregó el archivo de LICENSE"). El CHANGELOG.md lista funcionalidades planificadas para v2.1.0 y v2.2.0 (autenticación de usuarios, modo oscuro/claro, integración con APIs financieras en tiempo real) que aún no están implementadas en el código.

<!-- COMPLETAR: confirmar si el roadmap de CHANGELOG.md (v2.1.0 / v2.2.0) sigue vigente o si el proyecto está pausado/archivado — es una decisión del autor, no verificable desde el código. -->

## Autor / Rol

<!-- COMPLETAR: el historial de git muestra dos identidades de autor (Alex Zamudio <liazamudio@gmail.com> y Alexandro Zamudio <al02749086@tecmilenio.mx>), posiblemente la misma persona con configuraciones distintas de Git. Confirmar el nombre a mostrar y, si el desarrollo fue en equipo, especificar el rol (full-stack, frontend, etc.). -->

## Licencia

MIT — ver [LICENSE](LICENSE).
