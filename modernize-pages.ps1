# Script para modernizar múltiples páginas de Bursatech
# Este script crea versiones modernizadas de las páginas pendientes

# Crear página de análisis multi-empresarial modernizada
$analisisMultiContent = @"
<!DOCTYPE html>
<html lang="es-MX">
<head>
    <!-- Meta tags básicos -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="index, follow">
    <meta name="language" content="Spanish">
    
    <!-- SEO Meta Tags -->
    <title>Análisis Multi-Empresarial | Comparación de Empresas - Bursatech</title>
    <meta name="description" content="🏢 Herramientas avanzadas para análisis y comparación de múltiples empresas. Evalúa sectores completos y encuentra las mejores oportunidades de inversión.">
    <meta name="keywords" content="análisis multi-empresarial, comparación empresas, sector analysis, screening empresas, inversión">
    <meta name="author" content="Bursatech">
    
    <!-- Open Graph Meta Tags -->
    <meta property="og:title" content="Análisis Multi-Empresarial - Bursatech">
    <meta property="og:description" content="Compara múltiples empresas simultáneamente y toma decisiones de inversión informadas con nuestras herramientas profesionales.">
    <meta property="og:type" content="article">
    <meta property="og:url" content="https://bursatech.com/analisis-multi-empresarial.html">
    <meta property="og:image" content="https://bursatech.com/images/og-multi-empresarial.jpg">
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
                    <li class="breadcrumb-item active" aria-current="page">Análisis Multi-Empresarial</li>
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
                                <i class="fas fa-building"></i>
                                Herramientas Avanzadas
                            </div>
                            <h1 class="hero-title">Análisis Multi-Empresarial</h1>
                            <p class="hero-subtitle">
                                Compara múltiples empresas simultáneamente. Herramientas profesionales para análisis 
                                sectorial, screening y evaluación comparativa de oportunidades de inversión.
                            </p>
                            <div class="hero-stats">
                                <div class="stat-item">
                                    <div class="stat-number">5+</div>
                                    <div class="stat-label">Empresas Simultáneas</div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-number">20+</div>
                                    <div class="stat-label">Métricas</div>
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
                            <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                                 alt="Análisis comparativo de múltiples empresas" 
                                 class="img-fluid rounded shadow-lg"
                                 loading="eager">
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Herramienta de Comparación -->
        <section class="comparison-tool">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <h2 class="section-title text-center mb-5">
                            <i class="fas fa-balance-scale text-primary"></i>
                            Comparador de Empresas
                        </h2>
                    </div>
                </div>
                <div class="row">
                    <div class="col-12">
                        <div class="calculator-card comparison-tool-card">
                            <h3><i class="fas fa-chart-bar"></i> Análisis Comparativo Multi-Empresarial</h3>
                            <p>Compara hasta 5 empresas usando múltiples métricas financieras</p>
                            
                            <div class="comparison-form">
                                <div class="companies-input">
                                    <h4><i class="fas fa-plus-circle"></i> Agregar Empresas</h4>
                                    <div class="row" id="companiesContainer">
                                        <div class="col-md-6 mb-3">
                                            <div class="company-input">
                                                <label class="form-label">Empresa 1 *</label>
                                                <input type="text" class="form-control company-name" placeholder="Ej: Apple Inc (AAPL)" required>
                                            </div>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <div class="company-input">
                                                <label class="form-label">Empresa 2 *</label>
                                                <input type="text" class="form-control company-name" placeholder="Ej: Microsoft (MSFT)" required>
                                            </div>
                                        </div>
                                    </div>
                                    <button type="button" class="btn btn-outline-primary" onclick="addCompany()">
                                        <i class="fas fa-plus"></i> Agregar Empresa
                                    </button>
                                </div>

                                <div class="metrics-selection">
                                    <h4><i class="fas fa-check-square"></i> Seleccionar Métricas</h4>
                                    <div class="row">
                                        <div class="col-md-4">
                                            <h5>Rentabilidad</h5>
                                            <div class="form-check">
                                                <input class="form-check-input" type="checkbox" id="roe" checked>
                                                <label class="form-check-label" for="roe">ROE (%)</label>
                                            </div>
                                            <div class="form-check">
                                                <input class="form-check-input" type="checkbox" id="roa" checked>
                                                <label class="form-check-label" for="roa">ROA (%)</label>
                                            </div>
                                            <div class="form-check">
                                                <input class="form-check-input" type="checkbox" id="margenNeto" checked>
                                                <label class="form-check-label" for="margenNeto">Margen Neto (%)</label>
                                            </div>
                                        </div>
                                        <div class="col-md-4">
                                            <h5>Valuación</h5>
                                            <div class="form-check">
                                                <input class="form-check-input" type="checkbox" id="pe" checked>
                                                <label class="form-check-label" for="pe">P/E Ratio</label>
                                            </div>
                                            <div class="form-check">
                                                <input class="form-check-input" type="checkbox" id="pb" checked>
                                                <label class="form-check-label" for="pb">P/B Ratio</label>
                                            </div>
                                            <div class="form-check">
                                                <input class="form-check-input" type="checkbox" id="evEbitda">
                                                <label class="form-check-label" for="evEbitda">EV/EBITDA</label>
                                            </div>
                                        </div>
                                        <div class="col-md-4">
                                            <h5>Crecimiento</h5>
                                            <div class="form-check">
                                                <input class="form-check-input" type="checkbox" id="crecimientoVentas" checked>
                                                <label class="form-check-label" for="crecimientoVentas">Crecimiento Ventas (%)</label>
                                            </div>
                                            <div class="form-check">
                                                <input class="form-check-input" type="checkbox" id="crecimientoEPS">
                                                <label class="form-check-label" for="crecimientoEPS">Crecimiento EPS (%)</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="text-center">
                                    <button type="button" class="btn btn-primary btn-lg" onclick="generateComparison()">
                                        <i class="fas fa-chart-bar"></i> Generar Comparación
                                    </button>
                                </div>
                            </div>

                            <div class="comparison-results" id="comparisonResults" style="display: none;">
                                <h4><i class="fas fa-table"></i> Resultados de Comparación</h4>
                                <div class="table-responsive">
                                    <table class="table table-hover comparison-table">
                                        <thead>
                                            <tr id="tableHeader">
                                                <th>Métrica</th>
                                            </tr>
                                        </thead>
                                        <tbody id="tableBody">
                                        </tbody>
                                    </table>
                                </div>
                                
                                <div class="ranking-section">
                                    <h5><i class="fas fa-trophy"></i> Ranking General</h5>
                                    <div id="rankingResults" class="ranking-cards"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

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
    <script>
        let companyCount = 2;
        const maxCompanies = 5;

        function addCompany() {
            if (companyCount >= maxCompanies) {
                alert('Máximo 5 empresas permitidas');
                return;
            }
            
            companyCount++;
            const container = document.getElementById('companiesContainer');
            const newCompany = document.createElement('div');
            newCompany.className = 'col-md-6 mb-3';
            newCompany.innerHTML = `
                <div class="company-input">
                    <label class="form-label">Empresa ${companyCount}</label>
                    <div class="input-group">
                        <input type="text" class="form-control company-name" placeholder="Ej: Tesla (TSLA)">
                        <button class="btn btn-outline-danger" type="button" onclick="removeCompany(this)">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                </div>
            `;
            container.appendChild(newCompany);
        }

        function removeCompany(button) {
            button.closest('.col-md-6').remove();
            companyCount--;
        }

        function generateComparison() {
            const companies = Array.from(document.querySelectorAll('.company-name'))
                .map(input => input.value.trim())
                .filter(name => name !== '');
            
            if (companies.length < 2) {
                alert('Ingresa al menos 2 empresas para comparar');
                return;
            }

            // Datos simulados para demostración
            const sampleData = {
                'Apple Inc (AAPL)': { roe: 61.9, roa: 20.1, margenNeto: 23.5, pe: 28.5, pb: 12.2, crecimientoVentas: 8.1 },
                'Microsoft (MSFT)': { roe: 43.8, roa: 16.9, margenNeto: 36.2, pe: 31.2, pb: 11.8, crecimientoVentas: 12.3 },
                'Tesla (TSLA)': { roe: 28.1, roa: 7.5, margenNeto: 15.0, pe: 65.2, pb: 12.4, crecimientoVentas: 51.4 },
                'Amazon (AMZN)': { roe: 21.9, roa: 6.8, margenNeto: 7.1, pe: 54.8, pb: 8.1, crecimientoVentas: 21.7 },
                'Alphabet (GOOGL)': { roe: 20.8, roa: 13.2, margenNeto: 21.0, pe: 24.1, pb: 5.2, crecimientoVentas: 13.0 }
            };

            // Generar tabla de comparación
            const tableHeader = document.getElementById('tableHeader');
            const tableBody = document.getElementById('tableBody');
            
            // Limpiar tabla
            tableHeader.innerHTML = '<th>Métrica</th>';
            tableBody.innerHTML = '';

            // Agregar headers de empresas
            companies.forEach(company => {
                tableHeader.innerHTML += `<th>${company}</th>`;
            });

            // Obtener métricas seleccionadas
            const selectedMetrics = {};
            document.querySelectorAll('.form-check-input:checked').forEach(checkbox => {
                selectedMetrics[checkbox.id] = checkbox.nextElementSibling.textContent;
            });

            // Generar filas de datos
            Object.keys(selectedMetrics).forEach(metricKey => {
                const row = tableBody.insertRow();
                row.innerHTML = `<td class="fw-bold">${selectedMetrics[metricKey]}</td>`;
                
                companies.forEach(company => {
                    const data = sampleData[company] || {};
                    const value = data[metricKey] || 'N/A';
                    row.innerHTML += `<td>${typeof value === 'number' ? value.toFixed(1) : value}</td>`;
                });
            });

            // Mostrar resultados
            document.getElementById('comparisonResults').style.display = 'block';
            document.getElementById('comparisonResults').scrollIntoView({ behavior: 'smooth' });

            // Generar ranking simulado
            generateRanking(companies);
        }

        function generateRanking(companies) {
            const rankingContainer = document.getElementById('rankingResults');
            rankingContainer.innerHTML = '';

            companies.forEach((company, index) => {
                const rankCard = document.createElement('div');
                rankCard.className = 'ranking-card';
                rankCard.innerHTML = `
                    <div class="rank-position">${index + 1}</div>
                    <div class="rank-company">${company}</div>
                    <div class="rank-score">Score: ${(95 - index * 5).toFixed(1)}</div>
                `;
                rankingContainer.appendChild(rankCard);
            });
        }
    </script>
    <script src="scripts/course-progress.js" defer></script>
    <script src="scripts/analytics.js" defer></script>
</body>
</html>
"@

# Escribir el archivo
$analisisMultiContent | Out-File -FilePath "analisis-multi-empresarial.html" -Encoding UTF8

Write-Host "✅ analisis-multi-empresarial.html creado exitosamente" -ForegroundColor Green