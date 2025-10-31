# Bursatech - Plataforma de Educación Financiera v2.0

[![Estado del Proyecto](https://img.shields.io/badge/estado-activo-brightgreen.svg)](https://github.com/bursatech/bursatech)
[![Versión](https://img.shields.io/badge/version-2.0.0-blue.svg)](https://github.com/bursatech/bursatech/releases)
[![Licencia](https://img.shields.io/badge/licencia-MIT-green.svg)](https://opensource.org/licenses/MIT)

## 📚 Descripción

Bursatech es una plataforma líder en educación financiera que ofrece cursos especializados en análisis fundamental, análisis técnico y programación JavaScript aplicada a finanzas. Nuestro objetivo es democratizar el conocimiento financiero y ayudar a las personas a tomar mejores decisiones de inversión.

## 🚀 Características Principales

### 📊 Cursos Especializados
- **Conceptos Básicos**: Introducción a las inversiones y fundamentos financieros
- **Análisis Técnico**: Interpretación de gráficos, tendencias e indicadores
- **Análisis Fundamental**: Estados financieros, razones financieras y valuación empresarial
- **JavaScript para Finanzas**: Programación aplicada a cálculos y análisis financieros

### 🧮 Herramientas Interactivas
- Calculadora de razones financieras
- Análisis multi-empresarial comparativo
- Valuación empresarial avanzada (DCF, múltiplos)
- Simuladores de inversión

### 💡 Tecnologías Modernas
- **Frontend**: HTML5 semántico, CSS Grid/Flexbox, ES6+ JavaScript
- **Performance**: Service Worker, lazy loading, Core Web Vitals optimizados
- **Accesibilidad**: ARIA completo, navegación por teclado, lectores de pantalla
- **SEO**: Datos estructurados, sitemap, meta tags optimizados
- **PWA**: Manifest, iconos, shortcuts, modo offline

## 📁 Estructura del Proyecto

```
bursatech/
├── 📄 index.html                  # Página principal
├── 📄 manifest.json              # PWA manifest
├── 📄 sitemap.xml                # Mapa del sitio
├── 📄 robots.txt                 # Directrices para crawlers
├── 📄 sw.js                      # Service Worker
├── 📄 .htaccess                  # Configuración Apache
│
├── 📂 styles/                    # Estilos CSS
│   ├── variables.css             # Tokens de diseño y variables CSS
│   ├── styles.css                # Estilos principales
│   ├── navbar-footer.css         # Navegación y pie de página
│   ├── responsive.css            # Diseño responsive mobile-first
│   └── accessibility.css         # Mejoras de accesibilidad
│
├── 📂 scripts/                   # JavaScript modules
│   ├── finan-funct.js           # Funciones financieras ES6+
│   ├── performance.js           # Optimizador de performance
│   └── seo-structured-data.js   # Datos estructurados JSON-LD
│
├── 📂 images/                    # Assets de imágenes
│   ├── coltech-01.png           # Logo principal
│   ├── beneficios/              # Imágenes de beneficios
│   ├── productos/               # Imágenes de productos
│   └── testimonios/             # Fotos de testimonios
│
├── 📂 icons/                     # Iconos PWA y favicons
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   └── android-chrome-*.png
│
├── 📂 guiaProgJS/               # Guía de JavaScript
│   ├── ejemplos.html            # Ejemplos interactivos
│   ├── definiciones.js          # Definiciones y conceptos
│   ├── pruebas.js              # Ejercicios prácticos
│   └── pruebas2.js             # Ejercicios avanzados
│
└── 📂 pages/                    # Páginas del curso
    ├── 00000-blog.html          # Blog financiero
    ├── 10000-concepbas.html     # Conceptos básicos
    ├── 20000-anatec.html        # Análisis técnico
    ├── 30000-anafun.html        # Análisis fundamental
    ├── 30100-conbas.html        # Conceptos básicos AF
    ├── 30401-ebasAF.html        # Calculadora básica
    ├── 30402-eaname.html        # Análisis multi-empresarial
    ├── 30403-evalemp.html       # Valuación empresarial
    └── 400000-contacto.html     # Página de contacto
```

## 🛠️ Tecnologías Utilizadas

### Core Technologies
- **HTML5**: Estructura semántica con ARIA roles
- **CSS3**: Variables nativas, Grid, Flexbox, animaciones
- **JavaScript ES6+**: Clases, arrow functions, async/await, modules

### Frameworks & Libraries
- **Bootstrap 5.1.3**: Sistema de grid y componentes UI
- **Font Awesome 6.0**: Iconografía moderna
- **Intersection Observer API**: Lazy loading optimizado

### Performance & SEO
- **Service Worker**: Cache strategies y modo offline
- **JSON-LD**: Datos estructurados para rich snippets
- **Core Web Vitals**: Monitoreo de métricas de performance
- **PWA**: Progressive Web App features

## 🚀 Instalación y Uso

### Requisitos Previos
- Servidor web (Apache/Nginx recomendado)
- Navegador moderno con soporte para ES6+
- Conexión a internet para CDNs (Bootstrap, Font Awesome)

### Instalación Local

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/bursatech/bursatech.git
   cd bursatech
   ```

2. **Configurar servidor local**
   ```bash
   # Con Python
   python -m http.server 8000
   
   # Con Node.js (usando live-server)
   npx live-server
   
   # Con PHP
   php -S localhost:8000
   ```

3. **Abrir en navegador**
   ```
   http://localhost:8000
   ```

## 📈 Performance

### Métricas Optimizadas
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1
- **Time to Interactive**: < 3.5s

### Optimizaciones Implementadas
- ✅ Service Worker con cache strategies
- ✅ Lazy loading de imágenes e iframes
- ✅ Compresión GZIP/Brotli
- ✅ Preload de recursos críticos
- ✅ DNS prefetch para CDNs
- ✅ Optimización de fonts loading

## ♿ Accesibilidad

### Características de Accesibilidad
- **WCAG 2.1 AA**: Cumplimiento de estándares
- **Navegación por teclado**: Soporte completo
- **Lectores de pantalla**: ARIA labels y roles
- **Alto contraste**: Soporte para prefers-contrast
- **Reducción de movimiento**: prefers-reduced-motion
- **Focus indicators**: Indicadores visuales claros

## 🔍 SEO

### Optimizaciones SEO
- **Meta tags completos**: Title, description, keywords
- **Open Graph**: Compartido optimizado en redes sociales
- **Twitter Cards**: Rich snippets para Twitter
- **Datos estructurados**: Organization, Course, FAQ schemas
- **Sitemap XML**: Indexación completa
- **Robots.txt**: Directrices para crawlers

## 📱 Progressive Web App

### Características PWA
- **Instalable**: Como aplicación nativa
- **Offline**: Funcionalidad sin conexión
- **Responsive**: Adaptable a todos los dispositivos
- **Shortcuts**: Acceso directo a secciones
- **Icons**: Set completo de iconos adaptativos

## 🤝 Contribución

### Proceso de Contribución
1. Fork del repositorio
2. Crear rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## 📞 Soporte

### Contacto
- **Email**: info@bursatech.com
- **Teléfono**: +52 55-5555-1234
- **Website**: https://bursatech.com

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT.

---

<div align="center">
  <p><strong>🚀 Finanzas a tu alcance - Bursatech 2024</strong></p>
  <p>Hecho con ❤️ para la educación financiera</p>
</div>
