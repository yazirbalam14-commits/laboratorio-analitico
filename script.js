let activeCharts = {};

/* =================================================================================
   1. GESTIÓN DE CONTENIDO Y SISTEMA DE AYUDA (KNOWLEDGE BASE)
   Almacena toda la información teórica y técnica que se muestra en los modales.
   ================================================================================= */

const helpContent = {
    manual_maestro: {
        title: "📘 Guía Integral del Laboratorio Analítico",
        body: `
            <div class="accordion-container">
                <!-- SECCIÓN 1: ¿QUÉ ES EL LABORATORIO? -->
                <div class="accordion-item active">
                    <div class="accordion-header" onclick="toggleAccordion(this)">¿Qué es el Laboratorio?</div>
                    <div class="accordion-content">
                        <p>Esta es una suite interactiva de nivel profesional diseñada para el procesamiento y visualización de datos. Permite transformar muestras numéricas en información estadística accionable.</p>
                        <p><strong>Objetivo:</strong> Facilitar el aprendizaje dinámico y el análisis de probabilidad y estadística.</p>
                        <p><strong>Dirigido a:</strong> Materias de Ciencias e Ingeniería (UTM).</p>
                        <p><strong>Alcance:</strong> Estadística Descriptiva, Operaciones de Conjuntos, Probabilidad Empírica y Análisis Combinatorio.</p>
                    </div>
                </div>

                <!-- SECCIÓN 2: TUTORIAL -->
                <div class="accordion-item">
                    <div class="accordion-header" onclick="toggleAccordion(this)">Tutorial: Cómo usar la App</div>
                    <div class="accordion-content">
                        <div class="guide-step"><div class="step-num">1</div><p>Ingresa tus datos en el cuadro de texto del módulo que desees usar (separa cada dato con una coma).</p></div>
                        <div class="guide-step"><div class="step-num">2</div><p>Selecciona el tipo de análisis que necesitas (ej. Estadística, Árbol de Probabilidad, etc.).</p></div>
                        <div class="guide-step"><div class="step-num">3</div><p>Presiona el botón <strong>"Calcular"</strong> o <strong>"Ejecutar"</strong> para procesar la información.</p></div>
                        <div class="guide-step"><div class="step-num">4</div><p>Revisa los resultados automáticos, incluyendo métricas, tablas de frecuencia y gráficas interactivas.</p></div>
                    </div>
                </div>

                <!-- SECCIÓN 3: BIBLIOTECA DE CONCEPTOS -->
                <div class="accordion-item">
                    <div class="accordion-header" onclick="toggleAccordion(this)">Biblioteca de Conceptos (Chuleta)</div>
                    <div class="accordion-content">
                        <h5>Estadística:</h5>
                        <p>Media (x̄), Mediana (centro), Moda (frecuente) y Rango (amplitud). La <strong>Tabla de Frecuencias</strong> es vital para agrupar datos masivos.</p>
                        <h5>Conjuntos:</h5>
                        <p>Operaciones lógicas: Unión (∪), Intersección (∩) y Diferencia (-). Útiles para comparar poblaciones compartidas.</p>
                        <h5>Probabilidad:</h5>
                        <p>Cálculo clásico P(E) = n/N. El <strong>Diagrama de Árbol</strong> aplica la Regla Multiplicativa para eventos en pasos sucesivos.</p>
                        <h5>Combinatoria:</h5>
                        <p><strong>Permutación:</strong> Importa el orden (ej. códigos). <strong>Combinación:</strong> El orden no importa (ej. equipos).</p>
                    </div>
                </div>

                <!-- SECCIÓN 4: FAQ Y ERRORES -->
                <div class="accordion-item">
                    <div class="accordion-header" onclick="toggleAccordion(this)">FAQ y Errores Comunes</div>
                    <div class="accordion-content">
                        <p><strong>FAQ:</strong> <br>¿Formato? Números separados por comas. <br>¿Decimales? Resultados con precisión científica para ingeniería.</p>
                        <p><strong>Errores Comunes:</strong> <br>1. Usar letras en campos numéricos. <br>2. Dejar campos vacíos. <br>3. En combinatoria, asegurar que n ≥ r.</p>
                    </div>
                </div>

                <!-- SECCIÓN 5: CRÉDITOS -->
                <div class="accordion-item">
                    <div class="accordion-header" onclick="toggleAccordion(this)">Acerca del Proyecto (Créditos)</div>
                    <div class="accordion-content">
                        <div class="credit-box">
                            <div class="credit-item"><span class="credit-label">Proyecto</span><div class="credit-value">Laboratorio Analítico Profesional</div></div>
                            <div class="credit-item"><span class="credit-label">Materia</span><div class="credit-value">Probabilidad y Estadística</div></div>
                            <div class="credit-item"><span class="credit-label">Universidad</span><div class="credit-value">Universidad Tecnológica Metropolitana</div></div>
                            <div class="credit-item"><span class="credit-label">Autor</span><div class="credit-value">Yazir Antonio Balam Flores</div></div>
                            <div class="credit-item"><span class="credit-label">Grado / Grupo</span><div class="credit-value">2026 | 2C DSM</div></div>
                        </div>
                    </div>
                </div>
            </div>`
    },
    info_est: {
        title: "📊 Análisis Estadístico Descriptivo",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿De qué trata este módulo?</h4>
                <p>Este es el núcleo del laboratorio. Aquí puedes procesar grandes volúmenes de datos numéricos para obtener un perfil completo de su comportamiento.</p>
                <h4 class="help-q">Capacidades:</h4>
                <ul>
                    <li><strong>Tendencia Central:</strong> Cálculo automático de Media, Mediana y Moda.</li>
                    <li><strong>Dispersión:</strong> Identificación de Rango, Mínimo y Máximo.</li>
                    <li><strong>Agrupación:</strong> Generación de tablas de frecuencias usando la Regla de Sturges.</li>
                    <li><strong>Visualización:</strong> Creación de Histogramas, Polígonos, Ojivas y Diagramas de Pareto.</li>
                </ul>
                <p class="highlight-text">Consejo: Ingresa al menos 20 datos para desbloquear todas las funciones visuales y la tabla de frecuencias completa.</p>
            </div>`
    },
    info_entrada: {
        title: "📥 Entrada de Datos",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Área de captura de datos primarios. Es el punto de partida para transformar observaciones brutas en información estadística.</p>
                <h4 class="help-q">Uso en Investigación:</h4>
                <p>Permite digitalizar muestras recolectadas en experimentos, encuestas o mediciones directas.</p>
                <h4 class="help-q">¿Cómo se usa en esta web?</h4>
                <p>Ingresa tus datos arriba y haz clic en <strong>Calcular Informe</strong>. Los datos deben ser solo números.</p>
                <h4 class="help-q">Lectura y Validación:</h4>
                <p>Usa comas para separar valores (ej: 12.5, 14, 18). El sistema valida que el formato sea correcto antes de procesar.</p>
            </div>`
    },
    info_upm: {
        title: "🌍 Universo, Población y Muestra",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>El <strong>Universo</strong> es el total de elementos; la <strong>Población</strong> es el grupo específico de estudio; y la <strong>Muestra</strong> es la parte capturada para el análisis.</p>
                <h4 class="help-q">Uso en Investigación:</h4>
                <p>Se usa para inferir comportamientos de grandes grupos estudiando solo una pequeña fracción representativa.</p>
                <h4 class="help-q">¿Cómo se usa en esta web?</h4>
                <p>Al ingresar datos, el sistema asume que son una muestra y calcula automáticamente el tamaño <span class="formula-highlight">n</span>.</p>
                <h4 class="help-q">Lectura y Fórmulas:</h4>
                <p>Se representa como <span class="formula-highlight">n</span>. Una muestra mayor a 30 suele considerarse estadísticamente significativa para muchos estudios.</p>
            </div>`
    },
    info_cm: {
        title: "📋 Censo y Muestreo",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>El <strong>Censo</strong> estudia a todos los individuos; el <strong>Muestreo</strong> selecciona una parte para representar al todo.</p>
                <h4 class="help-q">Uso en Investigación:</h4>
                <p>El muestreo es esencial cuando estudiar a toda la población es imposible por tiempo, costo o destrucción del objeto de estudio.</p>
                <h4 class="help-q">¿Cómo se usa en esta web?</h4>
                <p>Este laboratorio aplica técnicas de muestreo automático para generar tablas de frecuencias e indicadores.</p>
                <h4 class="help-q">Lectura de Resultados:</h4>
                <p>Los resultados son "estimadores". Cuanto mejor sea el muestreo, más cerca estarán los estimadores de los parámetros reales.</p>
            </div>`
    },
    info_tabla: {
        title: "📊 Tabla de Frecuencias",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Resumen organizado de la distribución de los datos en intervalos de clase.</p>
                <h4 class="help-q">Uso en Investigación:</h4>
                <p>Identifica patrones de concentración, dispersión y la forma general de la distribución de los datos.</p>
                <h4 class="help-q">¿Cómo se usa en esta web?</h4>
                <p>Se genera tras procesar la muestra. Agrupa los datos usando la Regla de Sturges para definir el número de filas.</p>
                <h4 class="help-q">Fórmulas y Lectura:</h4>
                <ul>
                    <li><strong>fi (Absoluta):</strong> Conteo de datos en el rango.</li>
                    <li><strong>fr% (Relativa):</strong> <span class="formula-highlight">(fi / n) * 100</span>.</li>
                    <li><strong>FI (Acumulada):</strong> Suma sucesiva de fi.</li>
                    <li><strong>FR% (Rel. Acumulada):</strong> Suma sucesiva de fr%. Debe llegar al 100%.</li>
                </ul>
            </div>`
    },
    info_media: {
        title: "⚖️ Media (Promedio)",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Es el promedio aritmético de todos los valores de la muestra.</p>
                <h4 class="help-q">Uso en Investigación:</h4>
                <p>Se usa para identificar el punto central de una población en estudios demográficos, económicos o científicos.</p>
                <h4 class="help-q">¿Cómo se usa en esta web?</h4>
                <p>Se muestra en el panel de métricas tras el cálculo. Es sensible a valores extremos.</p>
                <h4 class="help-q">Fórmula y Lectura:</h4>
                <div class="formula-box">x̄ = Σ xᵢ / n</div>
                <p>Interpretación: Es el valor que tendrían todos los individuos si el total se repartiera equitativamente.</p>
            </div>`
    },
    info_mediana: {
        title: "🏁 Mediana",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>El valor que divide a la muestra exactamente a la mitad cuando los datos están ordenados.</p>
                <h4 class="help-q">Uso en Investigación:</h4>
                <p>Es la mejor medida de tendencia central cuando hay datos muy atípicos que deforman el promedio.</p>
                <h4 class="help-q">¿Cómo se usa en esta web?</h4>
                <p>Se calcula ordenando la serie y buscando la posición <span class="formula-highlight">(n+1)/2</span>.</p>
                <h4 class="help-q">Fórmula y Lectura:</h4>
                <p>Si n es par, es el promedio de los dos valores centrales. Representa el valor por debajo del cual está el 50% de los datos.</p>
            </div>`
    },
    info_moda: {
        title: "🔝 Moda",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>El valor o valores que más veces se repiten en el conjunto de datos.</p>
                <h4 class="help-q">Uso en Investigación:</h4>
                <p>Identifica la preferencia, el pico de demanda o la categoría más común en estudios de mercado.</p>
                <h4 class="help-q">¿Cómo se usa en esta web?</h4>
                <p>Muestra el dato y entre paréntesis cuántas veces se repite. Puede ser amodal, unimodal o multimodal.</p>
                <h4 class="help-q">Lectura:</h4>
                <p>Un resultado alto indica una fuerte concentración de datos en ese valor específico.</p>
            </div>`
    },
    info_tallo_hoja: {
        title: "🌿 Diagrama de Tallo y Hoja",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Representación semi-gráfica que organiza datos separando el dígito de las decenas de las unidades.</p>
                <h4 class="help-q">Uso en Investigación:</h4>
                <p>Análisis exploratorio rápido para ver la forma de la distribución sin perder los valores individuales.</p>
                <h4 class="help-q">¿Cómo se usa en esta web?</h4>
                <p>Observa la lista: el número a la izquierda de "|" es la decena (Tallo) y a la derecha las unidades (Hojas).</p>
                <h4 class="help-q">Lectura:</h4>
                <p>Ejemplo: <span class="formula-highlight">3 | 2 5</span> representa los números 32 y 35. Ayuda a visualizar agrupamientos por décadas.</p>
            </div>`
    },
    info_conj: {
        title: "⋃ Operaciones Lógicas de Conjuntos",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Estudio de las agrupaciones de objetos y sus interacciones. Las operaciones principales son:</p>
                <ul>
                    <li><strong>Unión (∪):</strong> Todos los elementos de A y B sin repetir.</li>
                    <li><strong>Intersección (∩):</strong> Elementos que se encuentran en ambos grupos al mismo tiempo.</li>
                    <li><strong>Diferencia (-):</strong> Elementos que pertenecen a un conjunto pero no al otro.</li>
                </ul>
                <h4 class="help-q">Uso en Investigación:</h4>
                <p>Se usa para comparar grupos de control, filtrar bases de datos y encontrar variables compartidas en experimentos.</p>
                <h4 class="help-q">¿Cómo se usa aquí?</h4>
                <p>Llena los campos del Conjunto A y B con datos separados por comas y presiona "Ejecutar Comparación".</p>
                <h4 class="help-q">Lectura de Fórmulas:</h4>
                <p>Ejemplo visual: Si A={1,2} y B={2,3}, entonces <span class="formula-highlight">A ∩ B = {2}</span> porque es el dato que se repite.</p>
            </div>`
    },
    info_prob_full: {
        title: "🎲 Probabilidad Clásica P(E)",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Es la medida numérica de la posibilidad de que ocurra un evento. Se define como:</p>
                <div class="formula-box">P(E) = n(E) / N</div>
                <p>Donde <strong>n(E)</strong> son los casos favorables y <strong>N</strong> el total de casos posibles.</p>
                <h4 class="help-q">Uso en Investigación:</h4>
                <p>Permite predecir la frecuencia de eventos futuros basándose en datos recolectados (frecuencia relativa) o en el espacio muestral teórico.</p>
                <h4 class="help-q">¿Cómo se usa aquí?</h4>
                <p>Carga una muestra de datos y define un valor <strong>k</strong>. El sistema contará cuántas veces se cumple tu condición dentro del espacio muestral (S).</p>
            </div>`
    },
    info_arbol: {
        title: "🌳 Regla Multiplicativa y Árbol",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Es una herramienta visual para experimentos compuestos. Cada nivel del árbol representa una decisión o etapa independiente.</p>
                <h4 class="help-q">Uso en Investigación:</h4>
                <p>Se usa para calcular la probabilidad total de rutas complejas (ej: elegir un menú específico o una ruta logística).</p>
                <h4 class="help-q">¿Cómo se usa aquí?</h4>
                <p>Agrega niveles (ej: Comida) y sus opciones (ej: Pizza, Pasta). El sistema ramifica las opciones automáticamente.</p>
                <h4 class="help-q">Lectura de Fórmulas:</h4>
                <p>Para saber el total de combinaciones, multiplica las opciones de cada nivel: <span class="formula-highlight">n₁ × n₂ × ... × nₖ</span>.</p>
            </div>`
    },
    info_comb: {
        title: "🔢 Análisis Combinatorio",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Es la rama que cuenta las formas posibles de agrupar u ordenar elementos de un conjunto.</p>
                <ul>
                    <li><strong>Permutación (nPr):</strong> El orden de los elementos importa (ej: códigos, podios).</li>
                    <li><strong>Combinación (nCr):</strong> El orden no tiene importancia (ej: grupos de trabajo, sorteos).</li>
                </ul>
                <h4 class="help-q">Uso en Investigación:</h4>
                <p>Se utiliza para calcular agrupaciones posibles en experimentos genéticos (combinaciones de alelos) o en control de calidad para determinar muestras de inspección.</p>
                <h4 class="help-q">¿Cómo se usa aquí?</h4>
                <p>Ingresa el total de elementos (<span class="formula-highlight">n</span>) y la cantidad a seleccionar (<span class="formula-highlight">r</span>). El sistema calculará factorial, permutación y combinación al instante.</p>
                <h4 class="help-q">Lectura de Fórmulas:</h4>
                <div class="formula-box">
                    P(n,r) = n! / (n-r)! <br>
                    C(n,r) = n! / (r! · (n-r)!)
                </div>
                <p>Interpretación: <span class="formula-highlight">n!</span> representa el factorial (multiplicación sucesiva descendente).</p>
            </div>`
    },

    // RESTAURACIÓN DE BOTONES DE ESTADÍSTICA
    info_min: {
        title: "📉 Valor Mínimo",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Es el dato con el menor valor numérico dentro de una serie recolectada.</p>
                <h4 class="help-q">¿Dónde se usa?</h4>
                <p>En control de calidad para detectar valores atípicos inferiores o límites mínimos de tolerancia.</p>
                <h4 class="help-q">¿Cómo se usa aquí?</h4>
                <p>Indica el punto de partida de tu distribución de datos.</p>
                <h4 class="help-q">Fórmula:</h4>
                <div class="formula-box">Min = min{x₁, x₂, ..., xₙ}</div>
            </div>`
    },
    info_max: {
        title: "📈 Valor Máximo",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Es el dato con el mayor valor numérico de la muestra analizada.</p>
                <h4 class="help-q">¿Dónde se usa?</h4>
                <p>Identificación de picos de demanda, límites de resistencia o valores máximos en sensores industriales.</p>
                <h4 class="help-q">¿Cómo se usa aquí?</h4>
                <p>Representa el límite superior alcanzado por tus datos ingresados.</p>
                <h4 class="help-q">Fórmula:</h4>
                <div class="formula-box">Max = max{x₁, x₂, ..., xₙ}</div>
            </div>`
    },
    info_range: {
        title: "📏 Rango Estadístico",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Diferencia numérica entre el valor máximo y el mínimo de una muestra.</p>
                <h4 class="help-q">¿Dónde se usa?</h4>
                <p>Para medir la dispersión total y la amplitud de los datos en un proceso.</p>
                <h4 class="help-q">¿Cómo se usa aquí?</h4>
                <p>Determina qué tan "extendidos" están tus datos en la recta numérica.</p>
                <h4 class="help-q">Fórmula:</h4>
                <div class="formula-box">R = Max - Min</div>
            </div>`
    },
    info_total_n: {
        title: "🔢 Total de Datos (n)",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Cantidad total de elementos que componen la muestra analizada.</p>
                <h4 class="help-q">¿Dónde se usa?</h4>
                <p>Para determinar la validez estadística y el margen de error de una investigación.</p>
                <h4 class="help-q">¿Cómo se usa aquí?</h4>
                <p>Cuenta cuántos números válidos has ingresado en el cuadro de texto.</p>
                <h4 class="help-q">Fórmula:</h4>
                <div class="formula-box">n = Σ fᵢ</div>
            </div>`
    },
    info_histograma: {
        title: "📊 Histograma",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Gráfico de barras que representa la distribución de frecuencias de una muestra.</p>
                <h4 class="help-q">¿Dónde se usa?</h4>
                <p>Para visualizar la forma de la distribución (Normal, Sesgada, Uniforme, etc.).</p>
                <h4 class="help-q">¿Cómo se usa aquí?</h4>
                <p>Muestra visualmente cuántos datos caen en cada intervalo de clase.</p>
                <h4 class="help-q">Fórmula:</h4>
                <p>Eje Y = Frecuencia absoluta (fᵢ) <br> Eje X = Marcas de clase (xᵢ)</p>
            </div>`
    },
    info_poligono: {
        title: "📈 Polígono de Frecuencias",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Gráfico de líneas que une los puntos medios (marcas de clase) de un histograma.</p>
                <h4 class="help-q">¿Dónde se usa?</h4>
                <p>Para comparar dos o más distribuciones en un mismo plano visual.</p>
                <h4 class="help-q">¿Cómo se usa aquí?</h4>
                <p>Suaviza la representación del histograma para ver tendencias de crecimiento.</p>
                <h4 class="help-q">Fórmula:</h4>
                <p>Puntos = (xᵢ, fᵢ)</p>
            </div>`
    },
    info_ojiva: {
        title: "📉 Ojiva (Frecuencia Acumulada)",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Gráfico lineal que representa la suma acumulada de las frecuencias.</p>
                <h4 class="help-q">¿Dónde se usa?</h4>
                <p>Para determinar cuántos elementos están por debajo de un valor o percentil específico.</p>
                <h4 class="help-q">¿Cómo se usa aquí?</h4>
                <p>Visualiza cómo se completa el 100% de tu muestra a medida que avanzan las clases.</p>
                <h4 class="help-q">Fórmula:</h4>
                <div class="formula-box">Fᵢ = Σ fⱼ (hasta i)</div>
            </div>`
    },
    info_pareto: {
        title: "🎯 Diagrama de Pareto",
        body: `
            <div class="help-item-box">
                <h4 class="help-q">¿Qué es?</h4>
                <p>Gráfico que combina barras descendentes y una línea de porcentaje acumulado.</p>
                <h4 class="help-q">¿Dónde se usa?</h4>
                <p>Identificación de las causas principales de un problema (Regla 80/20).</p>
                <h4 class="help-q">¿Cómo se usa aquí?</h4>
                <p>Ordena los intervalos de mayor a menor frecuencia para mostrar el impacto de cada uno.</p>
                <h4 class="help-q">Fórmula:</h4>
                <p>Ordenar categorías por fᵢ desc y calcular % acumulado.</p>
            </div>`
    },
    
    // Errores
    error_est_insufficient: { title: "⚠️ Datos Insuficientes", body: `<p>Ingrese al menos 20 datos para un análisis profesional.</p>` },
    error_est_invalid: { title: "⚠️ Entrada Inválida", body: `<p>Por favor, ingrese números válidos separados por comas.</p>` },
    error_conj_empty: { title: "⚠️ Conjuntos Vacíos", body: `<p>Faltan datos en los conjuntos A o B para operar.</p>` },
    error_prob_no_data: { title: "⚠️ Sin Datos", body: `<p>No hay espacio muestral cargado.</p>` },
    error_prob_k_missing: { title: "⚠️ Falta valor k", body: `<p>Defina el valor a buscar.</p>` },
    error_comb_empty: { title: "⚠️ Campos Vacíos", body: `<p>Ingrese valores para n y r.</p>` },
    error_comb_invalid: { title: "⚠️ Error Matemático", body: `<p>El total (n) debe ser mayor o igual a la selección (r).</p>` }
};

/* =================================================================================
   2. NAVEGACIÓN, TEMAS Y UTILIDADES GLOBALES
   Controla el cambio de pestañas, el cambio de tema visual y funciones matemáticas.
   ================================================================================= */
function switchTab(id) {
    document.querySelectorAll('.app-window').forEach(w => w.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    document.getElementById('tab-' + id).classList.add('active');
    document.getElementById('btn-' + id).classList.add('active');
}

function openHelp(key) {
    const content = helpContent[key] || {title: "Aviso", body: "Información no disponible."};
    const modal = document.getElementById('helpModal');
    document.getElementById('modalTitle').innerText = content.title;
    document.getElementById('modalBody').innerHTML = content.body;
    modal.style.display = 'flex';
}

function closeHelp() { document.getElementById('helpModal').style.display = 'none'; }
function toggleTheme() { document.body.classList.toggle('theme-purple'); }

// --- SISTEMA DE ERRORES DETALLADOS (ALERTA INTELIGENTE) ---
function showError(desc, sol, ex) {
    document.getElementById('error-desc').innerText = desc;
    document.getElementById('error-sol').innerText = sol;
    document.getElementById('error-ex').innerText = ex;
    document.getElementById('errorModal').style.display = 'flex';
}

function closeError() {
    document.getElementById('errorModal').style.display = 'none';
}

function toggleAccordion(header) {
    const item = header.parentElement;
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
    if (!isActive) item.classList.add('active');
}

/* =================================================================================
   3. SISTEMA DE PURIFICACIÓN Y RESETEO
   Gestiona la limpieza total de datos con efectos visuales y confirmación estética.
   ================================================================================= */
function resetAll() { 
    document.getElementById('confirmPurifyModal').style.display = 'flex';
}

function closeConfirmPurify() {
    document.getElementById('confirmPurifyModal').style.display = 'none';
}

function executeResetWithEffect() {
    closeConfirmPurify();
    
    // Iniciar animación de purificación (Overlay)
    const overlay = document.getElementById('purifyOverlay');
    overlay.style.display = 'flex';
    setTimeout(() => overlay.classList.add('show'), 10);
    
    // Ejecutar el reset real tras un retraso para permitir la animación
    setTimeout(() => {
        executeReset();
        
        // Finalizar animación
        overlay.classList.remove('show');
        setTimeout(() => {
            overlay.style.display = 'none';
            // Mostrar notificación Toast de éxito
            const toast = document.getElementById('purifyToast');
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        }, 400);
    }, 1500);
}

function executeReset() {
    clearSection('est'); clearSection('conj'); clearSection('comb'); clearProbabilitySection();
}

// Funciones Auxiliares (Factorial y Máximo Común Divisor)
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
function factorial(n) { 
    if (n < 0) return 0n;
    if (n === 0 || n === 1) return 1n;
    let res = 1n; for (let i = 2; i <= n; i++) res *= BigInt(i); return res;
}

/* =================================================================================
   4. MÓDULO DE ESTADÍSTICA DESCRIPTIVA
   Procesamiento de muestras, cálculo de medidas centrales y generación de gráficos.
   ================================================================================= */
function executeStatisticalAnalysis() {
    const raw = document.getElementById('inputData').value;
    const data = raw.split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n)).sort((a,b)=>a-b);
    
    // Validaciones de entrada con Alerta Inteligente
    if (raw.trim() === "") {
        return showError(
            'Entrada de datos vacía',
            'Ingresa una lista de números para realizar el análisis.',
            '12, 45.5, 30'
        );
    }
    
    const containsLetters = raw.split(',').some(part => isNaN(parseFloat(part.trim())) && part.trim() !== "");
    if (containsLetters) {
        return showError(
            'Formato no numérico detectado',
            'Asegúrate de ingresar solo números separados por comas. No se aceptan letras.',
            '12, 45.5, 30'
        );
    }

    if (data.length < 20) return openHelp('error_est_insufficient');

    const n = data.length;
    const minVal = data[0];
    const maxVal = data[n-1];
    const rangeVal = maxVal - minVal;

    // Métricas básicas
    document.getElementById('val-media').innerText = (data.reduce((a,b)=>a+b,0)/n).toFixed(2);
    document.getElementById('val-mediana').innerText = n % 2 === 0 ? ((data[n/2 - 1] + data[n/2])/2).toFixed(1) : data[Math.floor(n/2)];
    document.getElementById('stat-n-desc').innerText = n;
    document.getElementById('box-min').innerText = minVal;
    document.getElementById('box-max').innerText = maxVal;
    document.getElementById('box-rango').innerText = rangeVal;
    document.getElementById('box-total').innerText = n;

    // Moda
    const counts = {}; data.forEach(v => counts[v] = (counts[v] || 0) + 1);
    const maxFreq = Math.max(...Object.values(counts));
    const modas = Object.keys(counts).filter(v => counts[v] === maxFreq);
    document.getElementById('val-moda').innerText = maxFreq > 1 ? modas.map(m => `${m} (${maxFreq})`).join(', ') : "N/A";

    // Tabla de Frecuencias Agrupadas (Sturges) - TABLA COMPLETA
    const k = Math.ceil(1 + 3.322 * Math.log10(n));
    const amp = Math.ceil(rangeVal / k) || 1;
    
    let html = `<table><tr><th>Clases</th><th>fi</th><th>fr%</th><th>FI</th><th>FR%</th></tr>`;
    const classes = []; 
    let fiAcc = 0;
    
    for(let i=0; i<k; i++){
        const li = minVal + (i * amp);
        const ls = li + amp;
        const fi = data.filter(v => (i === k-1) ? (v >= li && v <= ls) : (v >= li && v < ls)).length;
        
        fiAcc += fi;
        const fr = (fi / n) * 100;
        const frAcc = (fiAcc / n) * 100;
        
        classes.push({ label: `${li}-${ls}`, fi, Fi: fiAcc, fr });
        html += `<tr>
            <td>[${li} - ${ls})</td>
            <td>${fi}</td>
            <td>${fr.toFixed(1)}%</td>
            <td>${fiAcc}</td>
            <td>${frAcc.toFixed(1)}%</td>
        </tr>`;
    }
    document.getElementById('frequencyTableContainer').innerHTML = html + "</table>";
    
    renderCharts(classes); 
    renderStemLeaf(data);
}

// LOGICA CORREGIDA DE TALLO Y HOJA
function renderStemLeaf(data) {
    const stems = {};
    data.forEach(n => {
        const stem = Math.floor(n / 10);
        const leaf = Math.round(n % 10);
        if (!stems[stem]) stems[stem] = [];
        stems[stem].push(leaf);
    });

    let display = "";
    Object.keys(stems).sort((a,b) => parseInt(a) - parseInt(b)).forEach(s => {
        const leaves = stems[s].sort((a,b) => a - b).join(" ");
        // Formateo con padding para alinear verticalmente: " 1 | 2 3 4"
        const stemLabel = s.toString().padStart(2, ' ');
        display += `${stemLabel} | ${leaves}\n`;
    });

    document.getElementById('stemLeafContainer').innerHTML = display || "Sin datos válidos.";
}

function renderCharts(classes) {
    const color = document.body.classList.contains('theme-purple') ? '#a855f7' : '#3b82f6';
    ['histogramChart','polygonChart','ogiveChart','paretoChart'].forEach(id => {
        if(activeCharts[id]) activeCharts[id].destroy();
        const ctx = document.getElementById(id).getContext('2d');
        
        if(id === 'paretoChart') {
            const sorted = [...classes].sort((a,b) => b.fi - a.fi);
            let pAcc = 0;
            activeCharts[id] = new Chart(ctx, {
                type: 'bar',
                data: { 
                    labels: sorted.map(s => s.label), 
                    datasets: [
                        { label: 'fi', data: sorted.map(s => s.fi), backgroundColor: color, order: 2 },
                        { label: '% Acc', data: sorted.map(s => { pAcc += s.fr; return pAcc.toFixed(1); }), type: 'line', yAxisID: 'y1', borderColor: '#ef4444', borderWidth: 3, order: 1 }
                    ]
                }, 
                options: { responsive: true, maintainAspectRatio: false, scales: { y1: { position: 'right', max: 100 } } }
            });
        } else {
            activeCharts[id] = new Chart(ctx, {
                type: id.includes('histogram') ? 'bar' : 'line',
                data: { 
                    labels: classes.map(c => c.label), 
                    datasets: [{ 
                        label: id.includes('ogive') ? 'Fi' : 'fi', 
                        data: classes.map(c => id.includes('ogive') ? c.Fi : c.fi), 
                        backgroundColor: color + '44', 
                        borderColor: color, 
                        fill: true,
                        tension: 0.3
                    }] 
                },
                options: { responsive: true, maintainAspectRatio: false }
            });
        }
    });
}

/* =================================================================================
   5. MÓDULO DE TEORÍA DE CONJUNTOS
   Lógica de comparación entre dos grupos de datos.
   ================================================================================= */
function executeSetOperations() {
    const rawA = document.getElementById('inputA').value;
    const rawB = document.getElementById('inputB').value;
    
    const setFormatRegex = /^\{.*\}$/;
    
    // Validaciones de existencia y formato {a, b, c}
    if (rawA.trim() === "") { return showError('Falta el Conjunto A', 'Ingresa los elementos del conjunto A.', '{a, b, c}'); }
    if (rawB.trim() === "") { return showError('Falta el Conjunto B', 'Ingresa los elementos del conjunto B.', '{1, 2, 3}'); }
    if (!setFormatRegex.test(rawA.trim())) { return showError('Formato inválido en Conjunto A', 'El conjunto debe iniciar con "{" y terminar con "}".', '{a, b, c}'); }
    if (!setFormatRegex.test(rawB.trim())) { return showError('Formato inválido en Conjunto B', 'El conjunto debe iniciar con "{" y terminar con "}".', '{1, 2, 3}'); }

    const clean = (str) => str.replace(/[\{\}]/g, '').split(',').map(x=>x.trim()).filter(x=>x);
    const A = [...new Set(clean(rawA))], B = [...new Set(clean(rawB))];
    
    // Cálculo de operaciones lógicas
    const u = [...new Set([...A, ...B])].sort(); // Unión
    const i = A.filter(x => B.includes(x)).sort(); // Intersección
    const dAB = A.filter(x => !B.includes(x)).sort(); // Diferencia A-B
    const dBA = B.filter(x => !A.includes(x)).sort(); // Diferencia B-A
    
    document.getElementById('setResults').innerHTML = `<div class="output-card"><h4>A ∪ B = { ${u.join(', ')} }</h4><h4>A ∩ B = { ${i.join(', ')} }</h4><h4>A - B = { ${dAB.join(', ')} }</h4><h4>B - A = { ${dBA.join(', ')} }</h4></div>`;
}

/* =================================================================================
   6. MÓDULO DE PROBABILIDAD EMPÍRICA Y ÁRBOL
   Cálculo de P(E) y representación jerárquica de experimentos compuestos.
   ================================================================================= */
let probData = [];

function updateSampleSpaceUI() {
    const uniqueSorted = [...new Set(probData)].sort((a, b) => a - b);
    document.getElementById('sampleSpaceView').innerText = uniqueSorted.length > 0 ? `{ ${uniqueSorted.join(', ')} }` : 'Esperando datos...';
}

function loadStatsToProb() {
    const statsInput = document.getElementById('inputData').value;
    if (!statsInput || statsInput.trim() === "") return openHelp('error_est_invalid');
    probData = statsInput.split(',').map(Number).filter(n => !isNaN(n));
    if (probData.length === 0) return openHelp('error_est_invalid');
    document.getElementById('experimentContext').innerText = `Experimento: Analizando ${probData.length} datos importados de Estadística.`;
    updateSampleSpaceUI();
}

function generateRandomProbExperiment() {
    const size = Math.floor(Math.random() * (30 - 15 + 1)) + 15;
    probData = Array.from({ length: size }, () => Math.floor(Math.random() * 20) + 1);
    document.getElementById('experimentContext').innerText = `Experimento: Generada muestra de ${size} resultados.`;
    updateSampleSpaceUI();
}

function generateRandomK() {
    if (probData.length === 0) return openHelp('error_prob_no_data');
    const unique = [...new Set(probData)];
    document.getElementById('probKValue').value = unique[Math.floor(Math.random() * unique.length)];
}

function calculateEmpiricalProb() {
    if (probData.length === 0) {
        return showError(
            'Sin espacio muestral',
            'Carga datos de estadística o genera una muestra al azar antes de calcular.',
            'Haz clic en "Importar de Estadística"'
        );
    }
    const kStr = document.getElementById('probKValue').value;
    if (kStr === "") {
        return showError(
            'Valor k ausente',
            'Debes ingresar un valor para comparar con la muestra.',
            'k = 15'
        );
    }
    
    const k = parseFloat(kStr), cond = document.getElementById('probCondition').value;
    
    // Validación: k debe estar en la muestra para cálculo empírico exacto (opcional según el prompt, pero el prompt dice "si k no está en la muestra")
    if (!probData.includes(k) && cond === 'eq') {
        return showError(
            'Dato inexistente',
            'El valor "k" debe ser un dato existente en la muestra para calcular su probabilidad empírica de igualdad.',
            'Observa el Espacio Muestral (S)'
        );
    }

    let favorable = []; let conditionText = "";
    if (cond === 'eq') { favorable = probData.filter(x => x === k); conditionText = `x = ${k}`; }
    if (cond === 'gte') { favorable = probData.filter(x => x >= k); conditionText = `x ≥ ${k}`; }
    if (cond === 'lte') { favorable = probData.filter(x => x <= k); conditionText = `x ≤ ${k}`; }
    const n = favorable.length, N = probData.length;
    const decimal = (n / N).toFixed(4), percentage = (n / N * 100).toFixed(2);
    const terminal = document.getElementById('terminalProbOutput'); terminal.style.display = 'block';
    terminal.innerHTML = `<div class="terminal-line">Evento E: [${conditionText}]</div><div class="terminal-line">Favorables (n): ${n}</div><div class="terminal-line">Total (N): ${N}</div><div class="terminal-line" style="color:white; margin-top:10px;">P(E) = ${n}/${N}</div><div class="terminal-line" style="font-weight:900;">RESULTADO: ${decimal} (${percentage}%)</div>`;
}

// ARBOL DE PROBABILIDAD
let stepCount = 0;
function addStepInput(name = "", options = "") {
    stepCount++;
    const container = document.getElementById('stepsContainer');
    const div = document.createElement('div'); div.className = 'step-item'; div.id = `step-${stepCount}`;
    div.innerHTML = `<input type="text" placeholder="Ej. Camisa" value="${name}" class="step-name"><input type="text" placeholder="Opciones..." value="${options}" class="step-options"><button class="btn-symbol" onclick="removeStep(${stepCount})">×</button>`;
    container.appendChild(div);
}
function removeStep(id) { const el = document.getElementById(`step-${id}`); if(el) el.remove(); }
function clearProbabilitySection() {
    document.getElementById('stepsContainer').innerHTML = '';
    document.getElementById('treeCanvas').innerHTML = '<div class="empty-state">Configure los pasos y calcule.</div>';
    document.getElementById('multiResult').style.display = 'none'; stepCount = 0;
    probData = []; updateSampleSpaceUI(); document.getElementById('terminalProbOutput').style.display = 'none';
    document.getElementById('experimentContext').innerText = 'Experimento: Sin cargar.';
}
function setRandomTreeExample() {
    clearProbabilitySection();
    const scenarios = [
        [
            { n: "Comida (Base)", o: "Pizza, Hamburguesa, Pasta" },
            { n: "Bebida", o: "Soda, Agua Natural, Jugo" },
            { n: "Postre", o: "Helado, Dona, Pastel" }
        ],
        [
            { n: "Prenda Superior", o: "Camiseta, Camisa, Suéter" },
            { n: "Prenda Inferior", o: "Jeans, Pantalón Formal, Short" },
            { n: "Calzado", o: "Tenis, Zapatos, Sandalias" }
        ],
        [
            { n: "Destino", o: "Playa, Montaña, Ciudad" },
            { n: "Transporte", o: "Avión, Autobús" },
            { n: "Hospedaje", o: "Hotel, Camping, Hostal" }
        ],
        [
            { n: "Componente", o: "Laptop, Escritorio" },
            { n: "Procesador", o: "i5, i7, Ryzen 5" },
            { n: "RAM", o: "8GB, 16GB, 32GB" }
        ]
    ];
    const chosen = scenarios[Math.floor(Math.random() * scenarios.length)];
    chosen.forEach(step => addStepInput(step.n, step.o));
    calculateMultiplicativeRule();
}
function calculateMultiplicativeRule() {
    const steps = []; let total = 1, formula = "";
    document.querySelectorAll('.step-item').forEach((el, i) => {
        const name = el.querySelector('.step-name').value || `P${i+1}`;
        const opts = el.querySelector('.step-options').value.split(',').map(o=>o.trim()).filter(o=>o);
        if(opts.length > 0) { steps.push({name, opts}); total *= opts.length; formula += (formula ? " × " : "") + opts.length; }
    });
    if(steps.length === 0) return;
    const res = document.getElementById('multiResult'); res.style.display = 'block';
    res.innerHTML = `<span class="calc-formula" style="font-family:monospace; color:var(--accent); display:block; margin-bottom:10px;">Cálculo: ${formula}</span><div class="result-calc">Total Combinaciones = ${total}</div>`;
    renderTree(steps);
}
function renderTree(steps) {
    const canvas = document.getElementById('treeCanvas'); canvas.innerHTML = "";
    const root = document.createElement('div'); root.className = 'tree-root';
    const start = document.createElement('div'); start.className = 'node-label'; start.innerHTML = "Inicio<br><small>100%</small>"; root.appendChild(start);
    function build(idx) {
        if(idx >= steps.length) return null;
        const branch = document.createElement('div'); branch.className = 'tree-branches';
        const prob = (100 / steps[idx].opts.length).toFixed(1);
        steps[idx].opts.forEach(o => {
            const item = document.createElement('div'); item.className = 'tree-node-final';
            const label = document.createElement('div'); label.className = 'node-label'; label.innerHTML = `${o}<br><small>${prob}%</small>`; item.appendChild(label);
            const sub = build(idx+1); if(sub) item.appendChild(sub); branch.appendChild(item);
        });
        return branch;
    }
    const b = build(0); if(b) root.appendChild(b); canvas.appendChild(root);
}

/* =================================================================================
   7. MÓDULO DE COMBINATORIA
   Implementación de algoritmos para Factoriales, Permutaciones y Combinaciones.
   ================================================================================= */
function calculateCombinatorics() {
    const nIn = document.getElementById('inputN').value, rIn = document.getElementById('inputR').value;
    if (nIn === "" || rIn === "") {
        return showError(
            'Campos incompletos',
            'Ingresa valores para el total (n) y la selección (r).',
            'n=10, r=3'
        );
    }
    const n = parseInt(nIn), r = parseInt(rIn);
    if (r > n) {
        return showError(
            'Fallo: r no puede ser mayor a n',
            'Ajusta los valores. No puedes elegir más elementos de los que tienes disponibles.',
            'Si tienes 5 objetos (n), puedes elegir máximo 5 (r)'
        );
    }
    const fN = factorial(n), fR = factorial(r), fNR = factorial(n - r);
    document.getElementById('combResults').innerHTML = `<div class="output-card info-border"><h4>${n}! = ${fN.toString().length > 20 ? fN.toString().substring(0, 15) + "..." : fN}</h4><h4>P(${n}, ${r}) = ${(fN / fNR).toLocaleString()}</h4><h4>C(${n}, ${r}) = ${(fN / (fR * fNR)).toLocaleString()}</h4></div>`;
}

/* =================================================================================
   8. DISPATCHERS Y GENERADORES DE MUESTRAS
   Funciones para automatizar la carga de ejemplos y limpieza selectiva de módulos.
   ================================================================================= */
function addSample(type) {
    if(type === 'est') { 
        const current = document.getElementById('inputData').value;
        const extra = Array.from({length:5}, () => Math.floor(Math.random()*90)+10);
        document.getElementById('inputData').value = (current ? current + ', ' : '') + extra.join(', ');
        executeStatisticalAnalysis(); 
    }
    if(type === 'conj-a' || type === 'conj-b') {
        const inputId = type === 'conj-a' ? 'inputA' : 'inputB';
        const current = document.getElementById(inputId).value.replace(/[\{\}]/g, '');
        const extra = Array.from({length:5}, () => Math.floor(Math.random()*100)+1).join(', ');
        const newVal = (current.trim() ? current.trim() + ', ' : '') + extra;
        document.getElementById(inputId).value = `{${newVal}}`;
    }
    if(type === 'comb-n') document.getElementById('inputN').value = parseInt(document.getElementById('inputN').value||0) + 5;
    if(type === 'comb-r') document.getElementById('inputR').value = parseInt(document.getElementById('inputR').value||0) + 1;
}

function setSample(type) {
    if(type==='est') { 
        const samples = Array.from({length:25}, () => Math.floor(Math.random()*90)+10);
        document.getElementById('inputData').value = samples.join(', ');
        executeStatisticalAnalysis(); 
    }
    if(type==='conj') { document.getElementById('inputA').value = "{1, 2, 3, 4, 5}"; document.getElementById('inputB').value = "{4, 5, 6, 7, 8}"; }
    if(type==='comb') { document.getElementById('inputN').value = 10; document.getElementById('inputR').value = 3; }
}

function clearSection(type) {
    if(type==='est') {
        document.getElementById('inputData').value = '';
        document.getElementById('frequencyTableContainer').innerHTML = '<p class="empty-state">Ingrese al menos 20 datos para generar la tabla.</p>';
        document.getElementById('stemLeafContainer').innerText = 'Cargue datos para visualizar.';
        ['val-media','val-mediana','val-moda','box-min','box-max','box-rango','box-total','stat-n-desc'].forEach(id => {
            document.getElementById(id).innerText = '-';
        });
        Object.values(activeCharts).forEach(chart => chart.destroy());
        activeCharts = {};
    }
    else {
        const ids = {conj:['inputA','inputB','setResults'], comb:['inputN','inputR','combResults']};
        ids[type]?.forEach(id => { const el = document.getElementById(id); if(el.tagName==='INPUT'||el.tagName==='TEXTAREA') el.value = ''; else el.innerHTML = ''; });
    }
}

/* =================================================================================
   9. INICIALIZACIÓN Y GESTORES DE EVENTOS
   Configuración de arranque y detección de clics fuera de modales.
   ================================================================================= */
let lastScrollTop = 0;
const appHeader = document.querySelector('.app-header');
const headerScrollContent = document.getElementById('header-scroll-content');

window.onload = () => { 
    switchTab('est'); 
};

// Lógica de Header Dinámico Profesional: Cero Jitter, Máxima Fluidez
window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Calculamos la altura actual de la sección que queremos ocultar
    const scrollContentHeight = headerScrollContent.offsetHeight;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scroll hacia abajo: Desplazamos el header hacia arriba la distancia exacta del contenido
        appHeader.style.transform = `translateY(-${scrollContentHeight}px)`;
        appHeader.classList.add('header-minimized');
    } else if (scrollTop < lastScrollTop) {
        // Scroll hacia arriba: Restauramos posición original
        appHeader.style.transform = 'translateY(0)';
        appHeader.classList.remove('header-minimized');
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, { passive: true });

window.onclick = (e) => { 
    if (e.target.id === 'helpModal') closeHelp(); 
    if (e.target.id === 'confirmPurifyModal') closeConfirmPurify();
}
