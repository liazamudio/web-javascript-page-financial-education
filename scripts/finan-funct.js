/**
 * Funciones Financieras Modernizadas - ES6+
 * Módulo para cálculos de análisis fundamental y técnico
 * @author Bursatech
 * @version 2.0.0
 */

// Funciones utilitarias modernas
const formatCurrency = (amount, currency = 'MXN') => {
    return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 2
    }).format(amount);
};

const formatPercentage = (value, decimals = 2) => {
    return new Intl.NumberFormat('es-MX', {
        style: 'percent',
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    }).format(value);
};

const roundToDecimals = (num, decimals = 2) => {
    return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
};

// ===========================================================================================
// CUENTAS DE BALANCE GENERAL - Modernizado con ES6+
// ===========================================================================================

/**
 * Clase para manejar datos del Balance General
 */
class BalanceGeneral {
    constructor() {
        this.activos = {
            circulante: {
                efectivo: 0,
                cuentasPorCobrar: 0,
                inventario: 0
            },
            fijo: {
                plantaEquipo: 0,
                edificios: 0,
                inversiones: 0
            },
            intangible: {
                marcas: 0,
                patentes: 0,
                creditoMercantil: 0
            }
        };
        
        this.pasivos = {
            cortoplazo: {
                proveedores: 0,
                acreedores: 0,
                deudaBancaria: 0
            },
            largoplazo: {
                deudaBancariaLP: 0,
                deudaBursatil: 0
            }
        };
        
        this.capital = {
            contribuido: 0,
            utilidadesRetenidas: 0
        };
    }

    // Getters para totales usando arrow functions
    get activoCirculante() {
        const { efectivo, cuentasPorCobrar, inventario } = this.activos.circulante;
        return efectivo + cuentasPorCobrar + inventario;
    }

    get activoFijo() {
        const { plantaEquipo, edificios, inversiones } = this.activos.fijo;
        return plantaEquipo + edificios + inversiones;
    }

    get activoIntangible() {
        const { marcas, patentes, creditoMercantil } = this.activos.intangible;
        return marcas + patentes + creditoMercantil;
    }

    get totalActivo() {
        return this.activoCirculante + this.activoFijo + this.activoIntangible;
    }

    get pasivoCortoplazo() {
        const { proveedores, acreedores, deudaBancaria } = this.pasivos.cortoplazo;
        return proveedores + acreedores + deudaBancaria;
    }

    get pasivoLargoplazo() {
        const { deudaBancariaLP, deudaBursatil } = this.pasivos.largoplazo;
        return deudaBancariaLP + deudaBursatil;
    }

    get totalPasivo() {
        return this.pasivoCortoplazo + this.pasivoLargoplazo;
    }

    get totalCapital() {
        const { contribuido, utilidadesRetenidas } = this.capital;
        return contribuido + utilidadesRetenidas;
    }

    // Validación del balance
    validateBalance() {
        const isBalanced = Math.abs(this.totalActivo - (this.totalPasivo + this.totalCapital)) < 0.01;
        return {
            isBalanced,
            message: isBalanced ? "✅ Las cuentas cuadran" : "❌ Las cuentas no cuadran",
            totalActivo: this.totalActivo,
            totalPasivoCapital: this.totalPasivo + this.totalCapital,
            diferencia: this.totalActivo - (this.totalPasivo + this.totalCapital)
        };
    }

    // Método para actualizar valores usando destructuring
    updateActivos(tipo, valores) {
        if (this.activos[tipo]) {
            this.activos[tipo] = { ...this.activos[tipo], ...valores };
        }
    }

    updatePasivos(tipo, valores) {
        if (this.pasivos[tipo]) {
            this.pasivos[tipo] = { ...this.pasivos[tipo], ...valores };
        }
    }

    updateCapital(valores) {
        this.capital = { ...this.capital, ...valores };
    }
}

// ===========================================================================================
// ESTADO DE RESULTADOS - Modernizado con ES6+
// ===========================================================================================

/**
 * Clase para manejar el Estado de Resultados
 */
class EstadoResultados {
    constructor(datosIniciales = {}) {
        const {
            ingresos = 0,
            costos = 0,
            gastos = 0,
            interesesFinancieros = 0,
            impuestos = 0
        } = datosIniciales;

        this.ingresos = ingresos;
        this.costos = costos;
        this.gastos = gastos;
        this.interesesFinancieros = interesesFinancieros;
        this.impuestos = impuestos;
    }

    get utilidadBruta() {
        return this.ingresos - this.costos;
    }

    get utilidadOperativa() {
        return this.utilidadBruta - this.gastos;
    }

    get utilidadAntesImpuestos() {
        return this.utilidadOperativa - this.interesesFinancieros;
    }

    get utilidadNeta() {
        return this.utilidadAntesImpuestos - this.impuestos;
    }

    // Márgenes calculados con arrow functions
    get margenes() {
        const ingresos = this.ingresos || 1; // Evitar división por cero
        
        return {
            costos: this.costos / ingresos,
            bruto: this.utilidadBruta / ingresos,
            gastos: this.gastos / ingresos,
            operativo: this.utilidadOperativa / ingresos,
            financiero: this.interesesFinancieros / ingresos,
            antesImpuestos: this.utilidadAntesImpuestos / ingresos,
            neto: this.utilidadNeta / ingresos
        };
    }

    // Análisis de rentabilidad
    getRentabilityAnalysis() {
        const { neto } = this.margenes;
        
        let status, recommendation;
        
        if (neto < 0) {
            status = "❌ Rentabilidad Negativa";
            recommendation = "Revisar estructura de costos y gastos";
        } else if (neto < 0.05) {
            status = "⚠️ Rentabilidad Baja";
            recommendation = "Optimizar márgenes operativos";
        } else if (neto < 0.15) {
            status = "✅ Rentabilidad Aceptable";
            recommendation = "Mantener eficiencia operativa";
        } else {
            status = "🚀 Rentabilidad Excelente";
            recommendation = "Considerar estrategias de crecimiento";
        }

        return {
            status,
            recommendation,
            margenNeto: formatPercentage(neto),
            utilidadNeta: formatCurrency(this.utilidadNeta)
        };
    }
}

// ===========================================================================================
// RAZONES FINANCIERAS - Modernizado con ES6+
// ===========================================================================================

/**
 * Clase para calcular razones financieras
 */
class RazonesFinancieras {
    constructor(balanceGeneral, estadoResultados) {
        this.bg = balanceGeneral;
        this.er = estadoResultados;
    }

    // Razones de liquidez
    get liquidez() {
        const activoCirculante = this.bg.activoCirculante || 1;
        const pasivoCortoplazo = this.bg.pasivoCortoplazo || 1;
        const inventario = this.bg.activos.circulante.inventario || 0;

        return {
            currentRatio: activoCirculante / pasivoCortoplazo,
            pruebaAcida: (activoCirculante - inventario) / pasivoCortoplazo,
            interpretation: this.interpretLiquidity(activoCirculante / pasivoCortoplazo)
        };
    }

    // Razones de actividad
    get actividad() {
        const ingresos = this.er.ingresos || 1;
        const costos = this.er.costos || 1;
        const cuentasPorCobrar = this.bg.activos.circulante.cuentasPorCobrar || 1;
        const inventario = this.bg.activos.circulante.inventario || 1;
        const proveedores = this.bg.pasivos.cortoplazo.proveedores || 1;

        const rotacionCxC = ingresos / cuentasPorCobrar;
        const rotacionInventario = costos / inventario;
        const rotacionProveedores = costos / proveedores;

        return {
            rotacionCuentasPorCobrar: rotacionCxC,
            diasCuentasPorCobrar: 365 / rotacionCxC,
            rotacionInventario: rotacionInventario,
            diasInventario: 365 / rotacionInventario,
            rotacionProveedores: rotacionProveedores,
            diasProveedores: 365 / rotacionProveedores,
            cicloCaja: (365 / rotacionCxC) + (365 / rotacionInventario) - (365 / rotacionProveedores)
        };
    }

    // Razones de apalancamiento
    get apalancamiento() {
        const totalActivo = this.bg.totalActivo || 1;
        const totalPasivo = this.bg.totalPasivo || 0;
        const totalCapital = this.bg.totalCapital || 1;
        const utilidadOperativa = this.er.utilidadOperativa || 1;
        const intereses = this.er.interesesFinancieros || 1;

        return {
            endeudamiento: totalPasivo / totalActivo,
            apalancamiento: totalActivo / totalCapital,
            coberturaIntereses: utilidadOperativa / intereses,
            interpretation: this.interpretLeverage(totalPasivo / totalActivo)
        };
    }

    // Interpretaciones usando métodos privados
    interpretLiquidity(ratio) {
        if (ratio < 1) return "⚠️ Liquidez baja - Riesgo de insolvencia";
        if (ratio < 1.5) return "✅ Liquidez aceptable";
        if (ratio < 2) return "✅ Liquidez buena";
        return "💰 Liquidez excelente";
    }

    interpretLeverage(ratio) {
        if (ratio < 0.3) return "✅ Bajo endeudamiento - Conservador";
        if (ratio < 0.5) return "✅ Endeudamiento moderado";
        if (ratio < 0.7) return "⚠️ Endeudamiento alto";
        return "❌ Endeudamiento muy alto - Riesgo";
    }

    // Reporte completo
    getCompleteReport() {
        return {
            empresa: "Análisis Financiero",
            fecha: new Date().toLocaleDateString('es-MX'),
            liquidez: this.liquidez,
            actividad: this.actividad,
            apalancamiento: this.apalancamiento,
            rentabilidad: this.er.margenes
        };
    }
}

// ===========================================================================================
// ANÁLISIS MULTI-EMPRESARIAL - Modernizado con ES6+
// ===========================================================================================

/**
 * Clase para comparar múltiples empresas
 */
class AnalisisMultiEmpresarial {
    constructor() {
        this.empresas = new Map();
    }

    // Agregar empresa usando Map para mejor performance
    agregarEmpresa(id, datos) {
        const empresa = {
            id,
            nombre: datos.nombre || `Empresa ${id}`,
            ...datos,
            timestamp: new Date()
        };
        this.empresas.set(id, empresa);
        return this;
    }

    // Obtener empresas usando destructuring y spread operator
    getEmpresas() {
        return [...this.empresas.values()];
    }

    // Ranking por criterio usando funciones de orden superior
    getRanking(criterio) {
        const empresas = this.getEmpresas();
        
        const rankings = {
            rentabilidad: (a, b) => (b.margenNeto || 0) - (a.margenNeto || 0),
            liquidez: (a, b) => (b.currentRatio || 0) - (a.currentRatio || 0),
            eficiencia: (a, b) => (b.rotacionActivos || 0) - (a.rotacionActivos || 0),
            valoracion: (a, b) => (a.precioUtilidad || Infinity) - (b.precioUtilidad || Infinity)
        };

        if (!rankings[criterio]) {
            throw new Error(`Criterio "${criterio}" no válido`);
        }

        return empresas.sort(rankings[criterio]);
    }

    // Análisis estadístico usando reduce
    getEstadisticas(campo) {
        const valores = this.getEmpresas()
            .map(empresa => empresa[campo])
            .filter(valor => typeof valor === 'number' && !isNaN(valor));

        if (valores.length === 0) return null;

        const estadisticas = valores.reduce((acc, valor) => {
            acc.suma += valor;
            acc.min = Math.min(acc.min, valor);
            acc.max = Math.max(acc.max, valor);
            return acc;
        }, { suma: 0, min: Infinity, max: -Infinity });

        return {
            ...estadisticas,
            promedio: estadisticas.suma / valores.length,
            mediana: this.calcularMediana(valores),
            count: valores.length
        };
    }

    // Método privado para calcular mediana
    calcularMediana(valores) {
        const sorted = [...valores].sort((a, b) => a - b);
        const middle = Math.floor(sorted.length / 2);
        
        return sorted.length % 2 === 0
            ? (sorted[middle - 1] + sorted[middle]) / 2
            : sorted[middle];
    }

    // Filtros dinámicos usando métodos de array ES6+
    filtrarEmpresas(filtros = {}) {
        return this.getEmpresas().filter(empresa => {
            return Object.entries(filtros).every(([campo, condicion]) => {
                const valor = empresa[campo];
                
                if (typeof condicion === 'function') {
                    return condicion(valor);
                }
                
                if (typeof condicion === 'object' && condicion !== null) {
                    const { min, max } = condicion;
                    return (!min || valor >= min) && (!max || valor <= max);
                }
                
                return valor === condicion;
            });
        });
    }

    // Reporte de comparación mejorado
    generarReporteComparativo() {
        const empresas = this.getEmpresas();
        
        if (empresas.length === 0) {
            return { error: "No hay empresas para comparar" };
        }

        const rankings = {
            porRentabilidad: this.getRanking('rentabilidad'),
            porLiquidez: this.getRanking('liquidez'),
            porEficiencia: this.getRanking('eficiencia'),
            porValoracion: this.getRanking('valoracion')
        };

        const estadisticas = {
            margenNeto: this.getEstadisticas('margenNeto'),
            currentRatio: this.getEstadisticas('currentRatio'),
            precioUtilidad: this.getEstadisticas('precioUtilidad')
        };

        return {
            resumen: {
                totalEmpresas: empresas.length,
                fechaAnalisis: new Date().toLocaleDateString('es-MX')
            },
            rankings,
            estadisticas,
            recomendaciones: this.generarRecomendaciones(rankings)
        };
    }

    // Recomendaciones automáticas
    generarRecomendaciones(rankings) {
        const recomendaciones = [];
        
        if (rankings.porRentabilidad.length > 0) {
            const mejorRentabilidad = rankings.porRentabilidad[0];
            recomendaciones.push({
                tipo: 'rentabilidad',
                mensaje: `${mejorRentabilidad.nombre} muestra la mejor rentabilidad con ${formatPercentage(mejorRentabilidad.margenNeto || 0)}`,
                empresa: mejorRentabilidad.id
            });
        }

        if (rankings.porValoracion.length > 0) {
            const mejorValoracion = rankings.porValoracion[0];
            if (mejorValoracion.precioUtilidad && mejorValoracion.precioUtilidad < 15) {
                recomendaciones.push({
                    tipo: 'valoracion',
                    mensaje: `${mejorValoracion.nombre} está subvaluada con P/E de ${mejorValoracion.precioUtilidad.toFixed(2)}`,
                    empresa: mejorValoracion.id
                });
            }
        }

        return recomendaciones;
    }
}

// ===========================================================================================
// VALUACIÓN EMPRESARIAL - Modernizado con ES6+
// ===========================================================================================

/**
 * Clase para valuación empresarial usando múltiplos
 */
class ValuacionEmpresarial {
    constructor(datosEmpresa = {}) {
        this.datos = {
            numAcciones: 0,
            precioAccion: 0,
            ventas12M: 0,
            utilidades12M: 0,
            ebitda: 0,
            deudaNeta: 0,
            valorLibros: 0,
            ...datosEmpresa
        };
    }

    // Getters para cálculos básicos
    get valorCapitalizacion() {
        return this.datos.numAcciones * this.datos.precioAccion;
    }

    get enterpriseValue() {
        return this.valorCapitalizacion + this.datos.deudaNeta;
    }

    // Múltiplos de valuación
    get multiplos() {
        const { ventas12M, utilidades12M, ebitda, valorLibros } = this.datos;
        const valorCap = this.valorCapitalizacion;
        const ev = this.enterpriseValue;

        return {
            precioVentas: ventas12M ? valorCap / ventas12M : null,
            precioUtilidad: utilidades12M ? valorCap / utilidades12M : null,
            evEbitda: ebitda ? ev / ebitda : null,
            precioValorLibros: valorLibros ? valorCap / valorLibros : null
        };
    }

    // Interpretación de múltiplos
    interpretarMultiplos() {
        const { precioUtilidad, evEbitda, precioVentas } = this.multiplos;
        const interpretaciones = [];

        if (precioUtilidad !== null) {
            let interpretacion = "";
            if (precioUtilidad < 10) interpretacion = "📈 Posiblemente subvaluada";
            else if (precioUtilidad < 20) interpretacion = "✅ Valuación razonable";
            else if (precioUtilidad < 30) interpretacion = "⚠️ Posiblemente sobrevaluada";
            else interpretacion = "❌ Significativamente sobrevaluada";

            interpretaciones.push({
                multiplo: "P/E",
                valor: precioUtilidad.toFixed(2),
                interpretacion
            });
        }

        if (evEbitda !== null) {
            let interpretacion = "";
            if (evEbitda < 8) interpretacion = "📈 Atractiva para compra";
            else if (evEbitda < 15) interpretacion = "✅ Valuación apropiada";
            else interpretacion = "⚠️ Podría estar cara";

            interpretaciones.push({
                multiplo: "EV/EBITDA",
                valor: evEbitda.toFixed(2),
                interpretacion
            });
        }

        return interpretaciones;
    }

    // Valuación usando múltiplos de comparables
    valuarConComparables(multiplosPromedio) {
        const { ventas12M, utilidades12M, ebitda } = this.datos;
        const valuaciones = {};

        if (multiplosPromedio.precioVentas && ventas12M) {
            valuaciones.porVentas = {
                valorEstimado: ventas12M * multiplosPromedio.precioVentas,
                precioAccionEstimado: (ventas12M * multiplosPromedio.precioVentas) / this.datos.numAcciones
            };
        }

        if (multiplosPromedio.precioUtilidad && utilidades12M) {
            valuaciones.porUtilidades = {
                valorEstimado: utilidades12M * multiplosPromedio.precioUtilidad,
                precioAccionEstimado: (utilidades12M * multiplosPromedio.precioUtilidad) / this.datos.numAcciones
            };
        }

        if (multiplosPromedio.evEbitda && ebitda) {
            const evEstimado = ebitda * multiplosPromedio.evEbitda;
            valuaciones.porEbitda = {
                enterpriseValueEstimado: evEstimado,
                valorEstimado: evEstimado - this.datos.deudaNeta,
                precioAccionEstimado: (evEstimado - this.datos.deudaNeta) / this.datos.numAcciones
            };
        }

        return valuaciones;
    }
}

// ===========================================================================================
// CALCULADORA FINANCIERA MODERNA
// ===========================================================================================

/**
 * Clase principal que integra todos los cálculos
 */
class CalculadoraFinanciera {
    constructor() {
        this.balanceGeneral = new BalanceGeneral();
        this.estadoResultados = null;
        this.razonesFinancieras = null;
        this.analisisMulti = new AnalisisMultiEmpresarial();
        this.valuacion = null;
    }

    // Configurar datos de la empresa
    configurarEmpresa(datosBalance, datosResultados, datosValuacion = {}) {
        // Configurar balance general
        if (datosBalance.activos) {
            Object.entries(datosBalance.activos).forEach(([tipo, valores]) => {
                this.balanceGeneral.updateActivos(tipo, valores);
            });
        }

        if (datosBalance.pasivos) {
            Object.entries(datosBalance.pasivos).forEach(([tipo, valores]) => {
                this.balanceGeneral.updatePasivos(tipo, valores);
            });
        }

        if (datosBalance.capital) {
            this.balanceGeneral.updateCapital(datosBalance.capital);
        }

        // Configurar estado de resultados
        this.estadoResultados = new EstadoResultados(datosResultados);

        // Configurar razones financieras
        this.razonesFinancieras = new RazonesFinancieras(
            this.balanceGeneral,
            this.estadoResultados
        );

        // Configurar valuación
        this.valuacion = new ValuacionEmpresarial(datosValuacion);

        return this;
    }

    // Generar reporte completo
    async generarReporteCompleto() {
        try {
            const balance = this.balanceGeneral.validateBalance();
            const rentabilidad = this.estadoResultados.getRentabilityAnalysis();
            const razones = this.razonesFinancieras.getCompleteReport();
            const multiplos = this.valuacion?.interpretarMultiplos() || [];

            return {
                timestamp: new Date().toISOString(),
                empresa: "Análisis Financiero Completo",
                balance,
                rentabilidad,
                razones,
                valuacion: {
                    multiplos,
                    valorCapitalizacion: formatCurrency(this.valuacion?.valorCapitalizacion || 0),
                    enterpriseValue: formatCurrency(this.valuacion?.enterpriseValue || 0)
                },
                recomendaciones: this.generarRecomendaciones()
            };
        } catch (error) {
            console.error('Error generando reporte:', error);
            throw new Error(`Error en análisis financiero: ${error.message}`);
        }
    }

    // Generar recomendaciones automáticas
    generarRecomendaciones() {
        const recomendaciones = [];

        // Recomendaciones de liquidez
        const liquidez = this.razonesFinancieras?.liquidez;
        if (liquidez?.currentRatio < 1) {
            recomendaciones.push({
                tipo: 'liquidez',
                prioridad: 'alta',
                mensaje: 'Mejorar liquidez urgentemente - Riesgo de insolvencia'
            });
        }

        // Recomendaciones de rentabilidad
        const margenNeto = this.estadoResultados?.margenes.neto || 0;
        if (margenNeto < 0.05) {
            recomendaciones.push({
                tipo: 'rentabilidad',
                prioridad: margenNeto < 0 ? 'alta' : 'media',
                mensaje: 'Optimizar estructura de costos y gastos operativos'
            });
        }

        // Recomendaciones de valuación
        const pe = this.valuacion?.multiplos.precioUtilidad;
        if (pe && pe < 10) {
            recomendaciones.push({
                tipo: 'inversion',
                prioridad: 'baja',
                mensaje: 'Empresa potencialmente subvaluada - Analizar oportunidad de inversión'
            });
        }

        return recomendaciones;
    }
}

// ===========================================================================================
// FUNCIONES DE UTILIDAD Y EXPORTACIÓN
// ===========================================================================================

// Función para crear instancia rápida
const crearAnalisisFinanciero = (datos) => {
    const calculadora = new CalculadoraFinanciera();
    
    if (datos.balance && datos.resultados) {
        calculadora.configurarEmpresa(datos.balance, datos.resultados, datos.valuacion);
    }
    
    return calculadora;
};

// Función para análisis comparativo rápido
const compararEmpresas = (empresasData) => {
    const analisis = new AnalisisMultiEmpresarial();
    
    empresasData.forEach((empresa, index) => {
        analisis.agregarEmpresa(index + 1, empresa);
    });
    
    return analisis.generarReporteComparativo();
};

// Exportar clases para uso modular (si se usa con módulos ES6)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        BalanceGeneral,
        EstadoResultados,
        RazonesFinancieras,
        AnalisisMultiEmpresarial,
        ValuacionEmpresarial,
        CalculadoraFinanciera,
        crearAnalisisFinanciero,
        compararEmpresas,
        formatCurrency,
        formatPercentage
    };
}

// Para uso en el navegador
if (typeof window !== 'undefined') {
    window.BursatechFinanciero = {
        BalanceGeneral,
        EstadoResultados,
        RazonesFinancieras,
        AnalisisMultiEmpresarial,
        ValuacionEmpresarial,
        CalculadoraFinanciera,
        crearAnalisisFinanciero,
        compararEmpresas,
        formatCurrency,
        formatPercentage
    };
}

// ===========================================================================================
// EJEMPLOS DE USO
// ===========================================================================================

/**
 * Ejemplo de uso básico:
 * 
 * const datosEmpresa = {
 *   balance: {
 *     activos: {
 *       circulante: { efectivo: 100000, cuentasPorCobrar: 50000, inventario: 30000 },
 *       fijo: { plantaEquipo: 200000, edificios: 150000, inversiones: 25000 }
 *     },
 *     pasivos: {
 *       cortoplazo: { proveedores: 40000, acreedores: 20000, deudaBancaria: 30000 }
 *     },
 *     capital: { contribuido: 300000, utilidadesRetenidas: 165000 }
 *   },
 *   resultados: {
 *     ingresos: 500000,
 *     costos: 300000,
 *     gastos: 100000,
 *     interesesFinancieros: 5000,
 *     impuestos: 28500
 *   }
 * };
 * 
 * const analisis = crearAnalisisFinanciero(datosEmpresa);
 * analisis.generarReporteCompleto().then(reporte => console.log(reporte));
 */

console.log('🚀 Módulo de Finanzas Bursatech v2.0.0 cargado exitosamente');