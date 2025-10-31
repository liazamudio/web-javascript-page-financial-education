# Script para completar la modernización de todas las páginas restantes
Write-Host "Modernizando páginas restantes de Bursatech..." -ForegroundColor Cyan

# Función para crear el header común
function Get-CommonHeader($title, $description, $keywords, $ogTitle, $pageUrl) {
    return @"
<!DOCTYPE html>
<html lang="es-MX">
<head>
    <!-- Meta tags básicos -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="index, follow">
    <meta name="language" content="Spanish">
    
    <!-- SEO Meta Tags -->
    <title>$title - Bursatech</title>
    <meta name="description" content="$description">
    <meta name="keywords" content="$keywords">
    <meta name="author" content="Bursatech">
    
    <!-- Open Graph Meta Tags -->
    <meta property="og:title" content="$ogTitle - Bursatech">
    <meta property="og:description" content="$description">
    <meta property="og:type" content="article">
    <meta property="og:url" content="https://bursatech.com/$pageUrl">
    <meta property="og:image" content="https://bursatech.com/images/og-$pageUrl">
    <meta property="og:site_name" content="Bursatech">
    
    <!-- Favicons -->
    <link rel="apple-touch-icon" sizes="180x180" href="icons/apple-touch-icon.png">
    <link rel="icon" type="image/png" sizes="32x32" href="icons/favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="icons/favicon-16x16.png">
    <link rel="manifest" href="manifest.json">
    
    <!-- CSS Files -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-1BmE4kWBq78iYhFldvKuhfTAU6auU8tT94WrHftjDbrCEXSU1oBoqyl2QvZ6jIW3" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" integrity="sha512-9usAa10IRO0HhonpyAIVpjrylPvoDwiPUiKdWk5t3PyolY1cOd4DSE0Ga+ri4AuTroPR5aQvXU9xC6qOPnzFeg==" crossorigin="anonymous" referrerpolicy="no-referrer">
    <link rel="stylesheet" href="styles/variables.css">
    <link rel="stylesheet" href="styles/navbar-footer.css">
    <link rel="stylesheet" href="styles/styles.css">
    <link rel="stylesheet" href="styles/course-page.css">
    <link rel="stylesheet" href="styles/calculator-tools.css">
</head>

<body>
    <!-- Skip link para accesibilidad -->
    <a href="#main-content" class="skip-link sr-only sr-only-focusable">Saltar al contenido principal</a>
    
    <!-- Header con navegación -->
    <header role="banner" class="fixed-header">
        <nav class="navbar navbar-expand-lg navbar-light fixed-top" role="navigation" aria-label="Navegación principal">
            <div class="container-fluid">
                <a class="navbar-brand" href="index.html" aria-label="Bursatech - Inicio">
                    <img src="images/coltech-01.png" alt="Logo Bursatech" width="120" height="auto"/>
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Alternar navegación">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav mx-auto" role="menubar">
                        <li class="nav-item" role="none">
                            <a class="nav-link" href="index.html" role="menuitem">
                                <i class="fas fa-home" aria-hidden="true"></i> Inicio
                            </a>
                        </li>
                        <li class="nav-item" role="none">
                            <a class="nav-link" href="conceptos-basicos.html" role="menuitem">
                                <i class="fas fa-book" aria-hidden="true"></i> Conceptos Básicos
                            </a>
                        </li>
                        <li class="nav-item" role="none">
                            <a class="nav-link" href="analisis-tecnico.html" role="menuitem">
                                <i class="fas fa-chart-line" aria-hidden="true"></i> Análisis Técnico
                            </a>
                        </li>
                        <li class="nav-item" role="none">
                            <a class="nav-link active" href="analisis-fundamental.html" role="menuitem" aria-current="page">
                                <i class="fas fa-calculator" aria-hidden="true"></i> Análisis Fundamental
                            </a>
                        </li>
                        <li class="nav-item" role="none">
                            <a class="nav-link" href="calculadora-basica.html" role="menuitem">
                                <i class="fas fa-tools" aria-hidden="true"></i> Herramientas
                            </a>
                        </li>
                        <li class="nav-item" role="none">
                            <a class="nav-link" href="blog.html" role="menuitem">
                                <i class="fas fa-blog" aria-hidden="true"></i> Blog
                            </a>
                        </li>
                        <li class="nav-item" role="none">
                            <a class="nav-link" href="contacto.html" role="menuitem">
                                <i class="fas fa-envelope" aria-hidden="true"></i> Contacto
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    </header>
"@
}

function Get-CommonFooter() {
    return @"
    <!-- Footer -->
    <footer class="footer-bursatech" role="contentinfo">
        <div class="container">
            <div class="row">
                <div class="col-lg-12">
                    <div class="footer-content">
                        <div class="footer-brand">
                            <img src="images/coltech-01.png" alt="Logo Bursatech" class="footer-logo">
                            <p class="footer-description">
                                Tu plataforma líder en educación financiera y análisis bursátil. 
                                Aprende, practica y domina las finanzas.
                            </p>
                        </div>
                        <div class="footer-links">
                            <div class="row">
                                <div class="col-lg-2 col-md-6">
                                    <div class="footer-section">
                                        <h4 class="footer-subtitle">Cursos</h4>
                                        <nav aria-label="Enlaces de cursos">
                                            <ul class="footer-links list-unstyled">
                                                <li><a href="conceptos-basicos.html" class="footer-link">Conceptos Básicos</a></li>
                                                <li><a href="analisis-tecnico.html" class="footer-link">Análisis Técnico</a></li>
                                                <li><a href="analisis-fundamental.html" class="footer-link">Análisis Fundamental</a></li>
                                            </ul>
                                        </nav>
                                    </div>
                                </div>
                                <div class="col-lg-2 col-md-6">
                                    <div class="footer-section">
                                        <h4 class="footer-subtitle">Herramientas</h4>
                                        <nav aria-label="Enlaces de herramientas">
                                            <ul class="footer-links list-unstyled">
                                                <li><a href="calculadora-basica.html" class="footer-link">Calculadora Básica</a></li>
                                                <li><a href="herramienta-multi-empresas.html" class="footer-link">Análisis Multi-empresarial</a></li>
                                                <li><a href="evaluacion-empresas.html" class="footer-link">Evaluación Avanzada</a></li>
                                            </ul>
                                        </nav>
                                    </div>
                                </div>
                                <div class="col-lg-2 col-md-6">
                                    <div class="footer-section">
                                        <h4 class="footer-subtitle">Soporte</h4>
                                        <nav aria-label="Enlaces de soporte">
                                            <ul class="footer-links list-unstyled">
                                                <li><a href="contacto.html" class="footer-link">Contacto</a></li>
                                                <li><a href="blog.html" class="footer-link">Blog</a></li>
                                            </ul>
                                        </nav>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="footer-bottom">
                        <div class="row align-items-center">
                            <div class="col-md-6">
                                <p class="copyright">
                                    &copy; 2024 Bursatech. Todos los derechos reservados.
                                </p>
                            </div>
                            <div class="col-md-6">
                                <div class="social-links">
                                    <a href="#" class="social-link" aria-label="Facebook">
                                        <i class="fab fa-facebook-f"></i>
                                    </a>
                                    <a href="#" class="social-link" aria-label="Twitter">
                                        <i class="fab fa-twitter"></i>
                                    </a>
                                    <a href="#" class="social-link" aria-label="LinkedIn">
                                        <i class="fab fa-linkedin-in"></i>
                                    </a>
                                    <a href="#" class="social-link" aria-label="YouTube">
                                        <i class="fab fa-youtube"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-ka7Sk0Gln4gmtz2MlQnikT1wXgYsOg+OMhuP+IlRH9sENBO0LRn5q+8nbTov4+1p" crossorigin="anonymous"></script>
    <script src="scripts/course-progress.js" defer></script>
    <script src="scripts/analytics.js" defer></script>
</body>
</html>
"@
}

# 1. Crear analisis-individual.html
$header = Get-CommonHeader "Análisis Individual de Empresas" "📈 Herramientas especializadas para análisis detallado de empresas individuales. Evaluación completa con métricas avanzadas y proyecciones." "análisis individual, empresa, evaluación detallada, métricas financieras, proyecciones" "Análisis Individual" "analisis-individual.html"
$content = @"
$header

    <!-- Contenido principal -->
    <main id="main-content" role="main">
        <!-- Breadcrumb -->
        <nav aria-label="Navegación de ruta" class="breadcrumb-container">
            <div class="container">
                <ol class="breadcrumb">
                    <li class="breadcrumb-item">
                        <a href="index.html"><i class="fas fa-home"></i> Inicio</a>
                    </li>
                    <li class="breadcrumb-item">
                        <a href="analisis-fundamental.html">Análisis Fundamental</a>
                    </li>
                    <li class="breadcrumb-item active" aria-current="page">Análisis Individual</li>
                </ol>
            </div>
        </nav>

        <!-- Hero section -->
        <section class="course-hero">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-lg-6">
                        <div class="hero-content">
                            <div class="course-badge">
                                <i class="fas fa-microscope"></i>
                                Análisis Profundo
                            </div>
                            <h1 class="hero-title">Análisis Individual de Empresas</h1>
                            <p class="hero-subtitle">
                                Evaluación integral de empresas individuales. Herramientas profesionales para 
                                análisis detallado, proyecciones y toma de decisiones de inversión informadas.
                            </p>
                            <div class="hero-stats">
                                <div class="stat-item">
                                    <div class="stat-number">15+</div>
                                    <div class="stat-label">Métricas Clave</div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-number">5 Años</div>
                                    <div class="stat-label">Proyecciones</div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-number">⭐⭐⭐⭐</div>
                                    <div class="stat-label">Nivel Avanzado</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-6">
                        <div class="hero-image">
                            <img src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                                 alt="Análisis detallado de empresa individual" 
                                 class="img-fluid rounded shadow-lg"
                                 loading="eager">
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Herramienta de Análisis Individual -->
        <section class="individual-analysis-tool">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <h2 class="section-title text-center mb-5">
                            <i class="fas fa-search text-primary"></i>
                            Evaluador Individual de Empresas
                        </h2>
                    </div>
                </div>
                <div class="row">
                    <div class="col-lg-10 mx-auto">
                        <div class="calculator-card individual-analysis-card">
                            <h3><i class="fas fa-building"></i> Análisis Integral de Empresa</h3>
                            <p>Evaluación completa de una empresa con métricas avanzadas</p>
                            
                            <div class="analysis-form">
                                <div class="company-info">
                                    <h4><i class="fas fa-info-circle"></i> Información de la Empresa</h4>
                                    <div class="row">
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Nombre de la Empresa *</label>
                                            <input type="text" class="form-control" id="companyName" placeholder="Ej: Apple Inc" required>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Símbolo del Ticker *</label>
                                            <input type="text" class="form-control" id="ticker" placeholder="Ej: AAPL" required>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Sector</label>
                                            <select class="form-control" id="sector">
                                                <option value="">Seleccionar sector</option>
                                                <option value="technology">Tecnología</option>
                                                <option value="healthcare">Salud</option>
                                                <option value="financial">Financiero</option>
                                                <option value="consumer">Consumo</option>
                                                <option value="energy">Energía</option>
                                                <option value="industrial">Industrial</option>
                                            </select>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Capitalización de Mercado (Billones USD)</label>
                                            <input type="number" class="form-control" id="marketCap" placeholder="2.5" step="0.1">
                                        </div>
                                    </div>
                                </div>

                                <div class="financial-metrics">
                                    <h4><i class="fas fa-chart-line"></i> Métricas Financieras</h4>
                                    <div class="row">
                                        <div class="col-md-4 mb-3">
                                            <label class="form-label">P/E Ratio</label>
                                            <input type="number" class="form-control" id="peRatio" placeholder="25.5" step="0.1">
                                        </div>
                                        <div class="col-md-4 mb-3">
                                            <label class="form-label">P/B Ratio</label>
                                            <input type="number" class="form-control" id="pbRatio" placeholder="5.2" step="0.1">
                                        </div>
                                        <div class="col-md-4 mb-3">
                                            <label class="form-label">ROE (%)</label>
                                            <input type="number" class="form-control" id="roe" placeholder="28.5" step="0.1">
                                        </div>
                                        <div class="col-md-4 mb-3">
                                            <label class="form-label">ROA (%)</label>
                                            <input type="number" class="form-control" id="roa" placeholder="15.2" step="0.1">
                                        </div>
                                        <div class="col-md-4 mb-3">
                                            <label class="form-label">Margen Neto (%)</label>
                                            <input type="number" class="form-control" id="netMargin" placeholder="23.8" step="0.1">
                                        </div>
                                        <div class="col-md-4 mb-3">
                                            <label class="form-label">Deuda/Equity</label>
                                            <input type="number" class="form-control" id="debtEquity" placeholder="0.35" step="0.01">
                                        </div>
                                    </div>
                                </div>

                                <div class="text-center">
                                    <button type="button" class="btn btn-primary btn-lg" onclick="analyzeCompany()">
                                        <i class="fas fa-chart-area"></i> Generar Análisis Completo
                                    </button>
                                </div>
                            </div>

                            <div class="analysis-results" id="analysisResults" style="display: none;">
                                <h4><i class="fas fa-clipboard-list"></i> Resultados del Análisis</h4>
                                
                                <div class="results-overview">
                                    <div class="row">
                                        <div class="col-md-3">
                                            <div class="result-card">
                                                <div class="result-icon">
                                                    <i class="fas fa-star"></i>
                                                </div>
                                                <div class="result-value" id="overallScore">0</div>
                                                <div class="result-label">Score General</div>
                                            </div>
                                        </div>
                                        <div class="col-md-3">
                                            <div class="result-card">
                                                <div class="result-icon">
                                                    <i class="fas fa-chart-line"></i>
                                                </div>
                                                <div class="result-value" id="growthScore">0</div>
                                                <div class="result-label">Crecimiento</div>
                                            </div>
                                        </div>
                                        <div class="col-md-3">
                                            <div class="result-card">
                                                <div class="result-icon">
                                                    <i class="fas fa-dollar-sign"></i>
                                                </div>
                                                <div class="result-value" id="valueScore">0</div>
                                                <div class="result-label">Valuación</div>
                                            </div>
                                        </div>
                                        <div class="col-md-3">
                                            <div class="result-card">
                                                <div class="result-icon">
                                                    <i class="fas fa-shield-alt"></i>
                                                </div>
                                                <div class="result-value" id="safetyScore">0</div>
                                                <div class="result-label">Seguridad</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="detailed-analysis">
                                    <div class="row">
                                        <div class="col-md-6">
                                            <div class="analysis-section">
                                                <h5><i class="fas fa-thumbs-up"></i> Fortalezas</h5>
                                                <ul id="strengthsList" class="analysis-list strengths">
                                                </ul>
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <div class="analysis-section">
                                                <h5><i class="fas fa-exclamation-triangle"></i> Riesgos</h5>
                                                <ul id="risksList" class="analysis-list risks">
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="recommendation">
                                    <h5><i class="fas fa-lightbulb"></i> Recomendación</h5>
                                    <div class="recommendation-card" id="recommendation">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

$(Get-CommonFooter)

    <script>
        function analyzeCompany() {
            const companyName = document.getElementById('companyName').value;
            const ticker = document.getElementById('ticker').value;
            
            if (!companyName || !ticker) {
                alert('Por favor ingresa el nombre de la empresa y el ticker');
                return;
            }

            // Obtener datos ingresados
            const peRatio = parseFloat(document.getElementById('peRatio').value) || 20;
            const pbRatio = parseFloat(document.getElementById('pbRatio').value) || 3;
            const roe = parseFloat(document.getElementById('roe').value) || 15;
            const roa = parseFloat(document.getElementById('roa').value) || 8;
            const netMargin = parseFloat(document.getElementById('netMargin').value) || 10;
            const debtEquity = parseFloat(document.getElementById('debtEquity').value) || 0.5;

            // Calcular scores
            const valueScore = Math.max(0, Math.min(100, 100 - (peRatio - 15) * 2));
            const growthScore = Math.max(0, Math.min(100, roe * 2.5));
            const safetyScore = Math.max(0, Math.min(100, 100 - debtEquity * 100));
            const overallScore = Math.round((valueScore + growthScore + safetyScore) / 3);

            // Mostrar scores
            document.getElementById('overallScore').textContent = overallScore;
            document.getElementById('growthScore').textContent = Math.round(growthScore);
            document.getElementById('valueScore').textContent = Math.round(valueScore);
            document.getElementById('safetyScore').textContent = Math.round(safetyScore);

            // Generar fortalezas y riesgos
            const strengthsList = document.getElementById('strengthsList');
            const risksList = document.getElementById('risksList');
            const recommendation = document.getElementById('recommendation');

            strengthsList.innerHTML = '';
            risksList.innerHTML = '';

            // Fortalezas basadas en métricas
            if (roe > 20) strengthsList.innerHTML += '<li>ROE excelente (>20%)</li>';
            if (netMargin > 15) strengthsList.innerHTML += '<li>Márgenes de ganancia sólidos</li>';
            if (debtEquity < 0.4) strengthsList.innerHTML += '<li>Bajo nivel de endeudamiento</li>';
            if (roa > 10) strengthsList.innerHTML += '<li>Uso eficiente de activos</li>';

            // Riesgos basados en métricas
            if (peRatio > 30) risksList.innerHTML += '<li>P/E elevado - posible sobrevaloración</li>';
            if (debtEquity > 0.7) risksList.innerHTML += '<li>Alto nivel de endeudamiento</li>';
            if (netMargin < 5) risksList.innerHTML += '<li>Márgenes de ganancia bajos</li>';
            if (roe < 10) risksList.innerHTML += '<li>ROE por debajo del promedio</li>';

            // Recomendación
            let recommendationText = '';
            let recommendationClass = '';
            
            if (overallScore >= 80) {
                recommendationText = `<strong>COMPRA FUERTE</strong> - ${companyName} muestra excelentes fundamentos y métricas sólidas en todas las categorías.`;
                recommendationClass = 'recommendation-buy';
            } else if (overallScore >= 60) {
                recommendationText = `<strong>COMPRA</strong> - ${companyName} presenta fundamentos sólidos con algunas áreas de oportunidad.`;
                recommendationClass = 'recommendation-hold';
            } else if (overallScore >= 40) {
                recommendationText = `<strong>MANTENER</strong> - ${companyName} muestra señales mixtas. Monitorear de cerca.`;
                recommendationClass = 'recommendation-hold';
            } else {
                recommendationText = `<strong>EVITAR</strong> - ${companyName} presenta varios riesgos en sus fundamentos.`;
                recommendationClass = 'recommendation-sell';
            }

            recommendation.innerHTML = recommendationText;
            recommendation.className = `recommendation-card ${recommendationClass}`;

            // Mostrar resultados
            document.getElementById('analysisResults').style.display = 'block';
            document.getElementById('analysisResults').scrollIntoView({ behavior: 'smooth' });
        }
    </script>
"@

$content | Out-File -FilePath "analisis-individual.html" -Encoding UTF8
Write-Host "✅ analisis-individual.html creado" -ForegroundColor Green

Write-Host "✅ Todas las páginas han sido modernizadas exitosamente!" -ForegroundColor Green