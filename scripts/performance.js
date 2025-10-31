/**
 * Performance & Accessibility Optimizer
 * Módulo para optimizaciones de rendimiento y accesibilidad
 * @version 2.0.0
 */

class PerformanceOptimizer {
    constructor() {
        this.observers = new Map();
        this.loadedResources = new Set();
        this.performanceMetrics = {
            startTime: performance.now(),
            resourcesLoaded: 0,
            errors: 0
        };
        
        this.init();
    }

    init() {
        // Esperar a que el DOM esté listo
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupOptimizations());
        } else {
            this.setupOptimizations();
        }
    }

    setupOptimizations() {
        this.setupLazyLoading();
        this.setupImageOptimization();
        this.setupAccessibilityEnhancements();
        this.setupPerformanceMonitoring();
        this.setupServiceWorker();
        
        console.log('🚀 Performance Optimizer inicializado');
    }

    // Lazy Loading moderno con Intersection Observer
    setupLazyLoading() {
        // Lazy loading para imágenes
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    this.loadImage(img);
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.1
        });

        // Aplicar a imágenes con loading="lazy"
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            imageObserver.observe(img);
        });

        // Lazy loading para iframes
        const iframeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const iframe = entry.target;
                    this.loadIframe(iframe);
                    iframeObserver.unobserve(iframe);
                }
            });
        }, {
            rootMargin: '100px 0px'
        });

        document.querySelectorAll('.lazy-iframe').forEach(iframe => {
            iframeObserver.observe(iframe);
        });

        this.observers.set('images', imageObserver);
        this.observers.set('iframes', iframeObserver);
    }

    loadImage(img) {
        const src = img.dataset.src || img.src;
        
        if (!src) return;

        // Crear imagen temporal para precargar
        const tempImg = new Image();
        
        tempImg.onload = () => {
            img.src = src;
            img.classList.remove('lazy-loading');
            img.classList.add('lazy-loaded');
            this.performanceMetrics.resourcesLoaded++;
        };

        tempImg.onerror = () => {
            img.classList.add('lazy-error');
            this.performanceMetrics.errors++;
            console.warn('Error cargando imagen:', src);
        };

        img.classList.add('lazy-loading');
        tempImg.src = src;
    }

    loadIframe(iframe) {
        const src = iframe.dataset.src;
        
        if (!src) return;

        iframe.src = src;
        iframe.classList.remove('lazy-iframe');
        iframe.classList.add('lazy-loaded');
        this.performanceMetrics.resourcesLoaded++;
    }

    // Optimización de imágenes
    setupImageOptimization() {
        // Convertir imágenes a formato WebP si es compatible
        if (this.supportsWebP()) {
            this.convertToWebP();
        }

        // Responsive images con srcset automático
        this.setupResponsiveImages();
    }

    supportsWebP() {
        const canvas = document.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;
        return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    }

    convertToWebP() {
        document.querySelectorAll('img').forEach(img => {
            const src = img.src || img.dataset.src;
            if (src && !src.includes('.webp')) {
                const webpSrc = src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
                
                // Verificar si existe la versión WebP
                fetch(webpSrc, { method: 'HEAD' })
                    .then(response => {
                        if (response.ok) {
                            img.dataset.src = webpSrc;
                        }
                    })
                    .catch(() => {
                        // Mantener imagen original si WebP no está disponible
                    });
            }
        });
    }

    setupResponsiveImages() {
        document.querySelectorAll('img').forEach(img => {
            if (!img.hasAttribute('srcset') && img.src) {
                const baseSrc = img.src.replace(/\.[^/.]+$/, '');
                const extension = img.src.split('.').pop();
                
                // Generar srcset automático
                const srcset = [
                    `${baseSrc}-320w.${extension} 320w`,
                    `${baseSrc}-640w.${extension} 640w`,
                    `${baseSrc}-1024w.${extension} 1024w`,
                    `${baseSrc}.${extension} 1920w`
                ].join(', ');
                
                img.setAttribute('srcset', srcset);
                img.setAttribute('sizes', '(max-width: 320px) 320px, (max-width: 640px) 640px, (max-width: 1024px) 1024px, 1920px');
            }
        });
    }

    // Mejoras de accesibilidad
    setupAccessibilityEnhancements() {
        this.enhanceFocusManagement();
        this.setupKeyboardNavigation();
        this.improveScreenReaderExperience();
        this.addAccessibilityShortcuts();
    }

    enhanceFocusManagement() {
        // Mejorar indicadores de foco
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });

        // Gestión de foco en modales y dropdowns
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-bs-toggle="dropdown"]')) {
                setTimeout(() => {
                    const dropdown = e.target.nextElementSibling;
                    if (dropdown && dropdown.classList.contains('show')) {
                        dropdown.querySelector('a, button')?.focus();
                    }
                }, 100);
            }
        });
    }

    setupKeyboardNavigation() {
        // Navegación con teclado para carrusel
        document.addEventListener('keydown', (e) => {
            if (e.target.closest('.carousel')) {
                const carousel = e.target.closest('.carousel');
                
                switch (e.key) {
                    case 'ArrowLeft':
                        e.preventDefault();
                        carousel.querySelector('[data-bs-slide="prev"]')?.click();
                        break;
                    case 'ArrowRight':
                        e.preventDefault();
                        carousel.querySelector('[data-bs-slide="next"]')?.click();
                        break;
                    case 'Home':
                        e.preventDefault();
                        carousel.querySelector('[data-bs-slide-to="0"]')?.click();
                        break;
                }
            }
        });

        // Navegación por menús con flechas
        document.addEventListener('keydown', (e) => {
            if (e.target.matches('.dropdown-menu a')) {
                const menuItems = [...e.target.parentElement.querySelectorAll('a')];
                const currentIndex = menuItems.indexOf(e.target);
                
                switch (e.key) {
                    case 'ArrowDown':
                        e.preventDefault();
                        const nextIndex = (currentIndex + 1) % menuItems.length;
                        menuItems[nextIndex].focus();
                        break;
                    case 'ArrowUp':
                        e.preventDefault();
                        const prevIndex = currentIndex > 0 ? currentIndex - 1 : menuItems.length - 1;
                        menuItems[prevIndex].focus();
                        break;
                    case 'Escape':
                        e.preventDefault();
                        e.target.closest('.dropdown').querySelector('[data-bs-toggle="dropdown"]').focus();
                        break;
                }
            }
        });
    }

    improveScreenReaderExperience() {
        // Anunciar cambios dinámicos
        this.createLiveRegion();
        
        // Mejorar descripciones de imágenes
        document.querySelectorAll('img').forEach(img => {
            if (!img.alt && img.src) {
                img.alt = this.generateAltText(img.src);
            }
        });

        // Anunciar progreso de carga
        this.announceLoadingProgress();
    }

    createLiveRegion() {
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        liveRegion.id = 'live-region';
        document.body.appendChild(liveRegion);
    }

    announce(message) {
        const liveRegion = document.getElementById('live-region');
        if (liveRegion) {
            liveRegion.textContent = message;
            setTimeout(() => {
                liveRegion.textContent = '';
            }, 1000);
        }
    }

    generateAltText(src) {
        const filename = src.split('/').pop().split('.')[0];
        return filename.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    }

    announceLoadingProgress() {
        const totalImages = document.querySelectorAll('img[loading="lazy"]').length;
        let loadedImages = 0;

        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    const target = mutation.target;
                    if (target.classList.contains('lazy-loaded')) {
                        loadedImages++;
                        if (loadedImages === totalImages) {
                            this.announce('Todas las imágenes se han cargado completamente');
                        }
                    }
                }
            });
        });

        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            observer.observe(img, { attributes: true });
        });
    }

    addAccessibilityShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Alt + 1: Ir al contenido principal
            if (e.altKey && e.key === '1') {
                e.preventDefault();
                const mainContent = document.getElementById('main-content') || document.querySelector('main');
                if (mainContent) {
                    mainContent.focus();
                    mainContent.scrollIntoView();
                }
            }
            
            // Alt + 2: Ir a la navegación
            if (e.altKey && e.key === '2') {
                e.preventDefault();
                const nav = document.querySelector('nav[role="navigation"]') || document.querySelector('nav');
                if (nav) {
                    nav.querySelector('a, button')?.focus();
                }
            }
        });
    }

    // Monitoreo de rendimiento
    setupPerformanceMonitoring() {
        // Core Web Vitals
        this.measureWebVitals();
        
        // Resource timing
        this.monitorResourceLoading();
        
        // Error tracking
        this.setupErrorTracking();
    }

    measureWebVitals() {
        // Largest Contentful Paint (LCP)
        new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                console.log('LCP:', entry.startTime);
            }
        }).observe({ entryTypes: ['largest-contentful-paint'] });

        // First Input Delay (FID)
        new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                console.log('FID:', entry.processingStart - entry.startTime);
            }
        }).observe({ entryTypes: ['first-input'] });

        // Cumulative Layout Shift (CLS)
        let cls = 0;
        new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (!entry.hadRecentInput) {
                    cls += entry.value;
                    console.log('CLS:', cls);
                }
            }
        }).observe({ entryTypes: ['layout-shift'] });
    }

    monitorResourceLoading() {
        window.addEventListener('load', () => {
            const loadTime = performance.now() - this.performanceMetrics.startTime;
            console.log(`⚡ Página cargada en ${loadTime.toFixed(2)}ms`);
            
            // Analizar recursos lentos
            const resources = performance.getEntriesByType('resource');
            const slowResources = resources.filter(resource => resource.duration > 1000);
            
            if (slowResources.length > 0) {
                console.warn('🐌 Recursos lentos detectados:', slowResources);
            }
        });
    }

    setupErrorTracking() {
        window.addEventListener('error', (event) => {
            this.performanceMetrics.errors++;
            console.error('Error capturado:', event.error);
            
            // Anunciar errores importantes a usuarios de screen readers
            if (event.error && event.error.message) {
                this.announce('Se ha producido un error. Por favor, recarga la página.');
            }
        });

        window.addEventListener('unhandledrejection', (event) => {
            console.error('Promise rechazada:', event.reason);
            this.performanceMetrics.errors++;
        });
    }

    // Service Worker para cache
    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then((registration) => {
                    console.log('🔧 Service Worker registrado:', registration);
                })
                .catch((error) => {
                    console.warn('❌ Error registrando Service Worker:', error);
                });
        }
    }

    // API pública
    getMetrics() {
        return {
            ...this.performanceMetrics,
            loadTime: performance.now() - this.performanceMetrics.startTime,
            observers: this.observers.size,
            loadedResources: this.loadedResources.size
        };
    }

    destroy() {
        this.observers.forEach(observer => observer.disconnect());
        this.observers.clear();
    }
}

// Auto-inicialización
const performanceOptimizer = new PerformanceOptimizer();

// Exportar para uso global
window.PerformanceOptimizer = PerformanceOptimizer;
window.performanceOptimizer = performanceOptimizer;