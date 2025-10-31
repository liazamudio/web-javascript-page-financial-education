/**
 * Service Worker para Bursatech
 * Cache estratégico para mejorar performance
 * @version 2.0.0
 */

const CACHE_NAME = 'bursatech-v2.0.0';
const STATIC_CACHE = 'bursatech-static-v2.0.0';
const DYNAMIC_CACHE = 'bursatech-dynamic-v2.0.0';

// Recursos críticos para cache inmediato
const CRITICAL_RESOURCES = [
    '/',
    '/index.html',
    '/styles/variables.css',
    '/styles/styles.css',
    '/styles/navbar-footer.css',
    '/styles/responsive.css',
    '/styles/accessibility.css',
    '/scripts/finan-funct.js',
    '/scripts/performance.js',
    '/images/coltech-01.png'
];

// Recursos que se pueden cachear dinámicamente
const CACHEABLE_EXTENSIONS = ['.css', '.js', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.woff2'];

// Instalación del Service Worker
self.addEventListener('install', (event) => {
    console.log('🔧 Service Worker: Instalando...');
    
    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then((cache) => {
                console.log('📦 Service Worker: Cacheando recursos críticos');
                return cache.addAll(CRITICAL_RESOURCES);
            })
            .then(() => {
                console.log('✅ Service Worker: Instalación completada');
                return self.skipWaiting(); // Activar inmediatamente
            })
            .catch((error) => {
                console.error('❌ Service Worker: Error en instalación:', error);
            })
    );
});

// Activación del Service Worker
self.addEventListener('activate', (event) => {
    console.log('🚀 Service Worker: Activando...');
    
    event.waitUntil(
        Promise.all([
            // Limpiar caches obsoletos
            caches.keys().then((cacheNames) => {
                return Promise.all(
                    cacheNames.map((cacheName) => {
                        if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
                            console.log('🗑️ Service Worker: Eliminando cache obsoleto:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            }),
            // Tomar control de todas las pestañas
            self.clients.claim()
        ]).then(() => {
            console.log('✅ Service Worker: Activación completada');
        })
    );
});

// Intercepción de peticiones (fetch)
self.addEventListener('fetch', (event) => {
    const request = event.request;
    const url = new URL(request.url);
    
    // Solo cachear peticiones GET del mismo origen
    if (request.method !== 'GET' || url.origin !== self.location.origin) {
        return;
    }

    // Estrategia de cache según el tipo de recurso
    if (isCriticalResource(request.url)) {
        event.respondWith(cacheFirst(request));
    } else if (isCacheableResource(request.url)) {
        event.respondWith(staleWhileRevalidate(request));
    } else if (isHTMLPage(request)) {
        event.respondWith(networkFirst(request));
    }
});

// Estrategias de cache

// Cache First: Para recursos estáticos críticos
async function cacheFirst(request) {
    try {
        const cachedResponse = await caches.match(request);
        if (cachedResponse) {
            return cachedResponse;
        }
        
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            const cache = await caches.open(STATIC_CACHE);
            cache.put(request, networkResponse.clone());
        }
        return networkResponse;
    } catch (error) {
        console.error('Cache First falló:', error);
        return new Response('Recurso no disponible offline', { status: 503 });
    }
}

// Network First: Para páginas HTML (contenido dinámico)
async function networkFirst(request) {
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            const cache = await caches.open(DYNAMIC_CACHE);
            cache.put(request, networkResponse.clone());
        }
        return networkResponse;
    } catch (error) {
        console.log('Network First: Fallback a cache para:', request.url);
        const cachedResponse = await caches.match(request);
        if (cachedResponse) {
            return cachedResponse;
        }
        
        // Página offline personalizada
        return new Response(`
            <!DOCTYPE html>
            <html lang="es">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Sin conexión - Bursatech</title>
                <style>
                    body {
                        font-family: system-ui, sans-serif;
                        text-align: center;
                        padding: 2rem;
                        background: #f8f9fa;
                    }
                    .offline-message {
                        max-width: 600px;
                        margin: 0 auto;
                        background: white;
                        padding: 3rem;
                        border-radius: 8px;
                        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                    }
                    .emoji { font-size: 4rem; margin-bottom: 1rem; }
                    h1 { color: #025157; margin-bottom: 1rem; }
                    p { color: #666; line-height: 1.6; }
                    button {
                        background: #025157;
                        color: white;
                        border: none;
                        padding: 12px 24px;
                        border-radius: 6px;
                        cursor: pointer;
                        font-size: 16px;
                        margin-top: 1rem;
                    }
                </style>
            </head>
            <body>
                <div class="offline-message">
                    <div class="emoji">📡</div>
                    <h1>Sin conexión a internet</h1>
                    <p>No se puede cargar esta página porque no hay conexión a internet. Verifica tu conexión y vuelve a intentarlo.</p>
                    <button onclick="window.location.reload()">Reintentar</button>
                </div>
            </body>
            </html>
        `, {
            status: 503,
            headers: { 'Content-Type': 'text/html; charset=utf-8' }
        });
    }
}

// Stale While Revalidate: Para recursos que pueden cambiar
async function staleWhileRevalidate(request) {
    const cache = await caches.open(DYNAMIC_CACHE);
    const cachedResponse = await cache.match(request);
    
    // Petición en paralelo para actualizar cache
    const networkPromise = fetch(request).then((response) => {
        if (response.ok) {
            cache.put(request, response.clone());
        }
        return response;
    }).catch(() => {
        // Silenciar errores de red, usar cache
    });
    
    // Devolver cache inmediatamente si existe, sino esperar red
    return cachedResponse || networkPromise;
}

// Funciones de utilidad

function isCriticalResource(url) {
    return CRITICAL_RESOURCES.some(resource => url.endsWith(resource));
}

function isCacheableResource(url) {
    return CACHEABLE_EXTENSIONS.some(ext => url.includes(ext));
}

function isHTMLPage(request) {
    return request.destination === 'document' || 
           request.headers.get('Accept')?.includes('text/html');
}

// Manejo de mensajes desde la página
self.addEventListener('message', (event) => {
    switch (event.data.action) {
        case 'CLEAR_CACHE':
            clearAllCaches().then(() => {
                event.ports[0].postMessage({ success: true });
            });
            break;
        case 'GET_CACHE_SIZE':
            getCacheSize().then((size) => {
                event.ports[0].postMessage({ size });
            });
            break;
    }
});

async function clearAllCaches() {
    const cacheNames = await caches.keys();
    return Promise.all(
        cacheNames.map(cacheName => caches.delete(cacheName))
    );
}

async function getCacheSize() {
    const cacheNames = await caches.keys();
    let totalSize = 0;
    
    for (const cacheName of cacheNames) {
        const cache = await caches.open(cacheName);
        const requests = await cache.keys();
        totalSize += requests.length;
    }
    
    return totalSize;
}

// Notificaciones push (preparación para futuro)
self.addEventListener('push', (event) => {
    if (event.data) {
        const data = event.data.json();
        const options = {
            body: data.body,
            icon: '/images/coltech-01.png',
            badge: '/images/badge-72x72.png',
            vibrate: [100, 50, 100],
            data: {
                dateOfArrival: Date.now(),
                primaryKey: data.primaryKey || 1
            },
            actions: [
                {
                    action: 'explore',
                    title: 'Ver detalles',
                    icon: '/images/checkmark.png'
                },
                {
                    action: 'close',
                    title: 'Cerrar',
                    icon: '/images/xmark.png'
                }
            ]
        };
        
        event.waitUntil(
            self.registration.showNotification(data.title, options)
        );
    }
});

// Sincronización en segundo plano (preparación para futuro)
self.addEventListener('sync', (event) => {
    if (event.tag === 'background-sync') {
        event.waitUntil(doBackgroundSync());
    }
});

async function doBackgroundSync() {
    // Aquí se pueden sincronizar datos pendientes cuando se recupere la conexión
    console.log('🔄 Ejecutando sincronización en segundo plano');
}

console.log('🌟 Service Worker Bursatech v2.0.0 cargado');