/* =====================================================================
   DATOS DEL SITIO — este es el ÚNICO archivo que necesitas editar
   para agregar o quitar material.
   ---------------------------------------------------------------------
   Tipos de material disponibles:
     "guia"         → guía de reforzamiento (PDF u otro documento)
     "video"        → video de YouTube (se ve dentro del sitio)
     "solucionario" → pauta o solucionario (PDF u otro documento)
     "simulacion"   → PhET, GeoGebra u otra simulación (se abre dentro del sitio)

   Las guías y solucionarios van dentro de cada UNIDAD.
   Las simulaciones y videos van en la lista "recursos" de cada CURSO,
   y aparecen en la sección "Simulaciones y videos". Puedes indicar
   a qué unidad corresponden con  unidad: "Unidad 2 · ..."
   Para PhET o GeoGebra basta con pegar el enlace normal de la página.

   Para agregar material, copia una línea de ejemplo, pégala en la
   unidad que corresponda y cambia los datos. Cuida las comas entre
   elementos y que cada texto vaya entre comillas.
   ===================================================================== */

const SITIO = {
  titulo: "Órbita Matemática",
  subtitulo: "Material de matemáticas y física para mis estudiantes",
  docente: "Fernando J. Aravena Muñoz",
  // Líneas bajo el nombre en el pie de página (puedes agregar o quitar líneas)
  formacion: ["Licenciado en ciencias exactas", "Profesor de matemáticas y física"],
  colegio: "Temuco, Chile",

  /* Enlace al Formulario de Google para entregar tareas.
     Usa el link que da Google Forms en "Enviar" → pestaña "< >" (insertar),
     o el link normal terminado en /viewform. Déjalo vacío ("") mientras no lo tengas. */
  formularioTareas: "",

  /* ---------------------------------------------------------------
     CURSOS — agrupados por sección. Borra los que no uses.
     --------------------------------------------------------------- */
  cursos: [
    // ===== EDUCACIÓN BÁSICA =====
    {
      id: "7basico", seccion: "Educación Básica", nombre: "7° Básico", asignatura: "Matemática",
      unidades: [
        {
          nombre: "Unidad 0 · Diagnóstico y repaso",
          materiales: [
            { tipo: "guia", titulo: "Diagnóstico: reactivación de contenidos de 6° básico", url: "materiales/7basico/u0-diagnostico-reactivacion.pdf", fecha: "2026-11-08", descripcion: "Preguntas de alternativas para reactivar lo aprendido en 6° básico." },
            { tipo: "guia", titulo: "Repaso: multiplicación, división y prioridad de las operaciones", url: "materiales/7basico/u0-repaso-multiplicacion-division.pdf", fecha: "2026-11-08", descripcion: "Operatoria con números naturales. Actividad formativa (OA de 5° y 6° básico)." },
            { tipo: "guia", titulo: "Refuerzo: fracciones y números mixtos", url: "materiales/7basico/u0-fracciones-y-numeros-mixtos.pdf", fecha: "2026-12-23", descripcion: "Suma y resta de fracciones y números mixtos, con problemas. OA 5 · OA 6 · OA 8 de 6° básico." },
            { tipo: "guia", titulo: "Refuerzo: operatoria con decimales", url: "materiales/7basico/u0-operatoria-con-decimales.pdf", fecha: "2026-12-23", descripcion: "Operaciones con decimales, estimación de resultados y problemas. OA 7 · OA 8 de 6° básico." },
            { tipo: "guia", titulo: "Refuerzo: razones y porcentaje", url: "materiales/7basico/u0-razones-y-porcentaje.pdf", fecha: "2026-12-23", descripcion: "Interpretación y cálculo de razones y porcentajes en situaciones cotidianas. OA 3 · OA 4 de 6° básico." },
            { tipo: "guia", titulo: "Refuerzo: patrones y ecuaciones", url: "materiales/7basico/u0-patrones-y-ecuaciones.pdf", fecha: "2026-12-23", descripcion: "Reglas con letras y ecuaciones para encontrar valores desconocidos. OA 9 · OA 10 · OA 11 de 6° básico." },
            { tipo: "guia", titulo: "Refuerzo: ángulos en rectas, triángulos y cuadriláteros", url: "materiales/7basico/u0-angulos.pdf", fecha: "2026-12-23", descripcion: "Cálculo de ángulos desconocidos, explicando la relación que se usa. OA 16 · OA 17 · OA 21 de 6° básico." },
            { tipo: "guia", titulo: "Refuerzo: lectura de gráficos", url: "materiales/7basico/u0-lectura-de-graficos.pdf", fecha: "2026-12-23", descripcion: "Lectura de gráficos, comparación de grupos y conclusiones. OA 22 · OA 24 de 6° básico." },
            { tipo: "solucionario", titulo: "Pauta: fracciones y números mixtos", url: "materiales/7basico/u0-fracciones-y-numeros-mixtos-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: operatoria con decimales", url: "materiales/7basico/u0-operatoria-con-decimales-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: razones y porcentaje", url: "materiales/7basico/u0-razones-y-porcentaje-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: patrones y ecuaciones", url: "materiales/7basico/u0-patrones-y-ecuaciones-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: ángulos en rectas, triángulos y cuadriláteros", url: "materiales/7basico/u0-angulos-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: lectura de gráficos", url: "materiales/7basico/u0-lectura-de-graficos-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." }
          ]
        },
        { nombre: "Unidad 1 · Números", materiales: [] },
        {
          nombre: "Unidad 2 · Álgebra y ecuaciones",
          materiales: [
            { tipo: "guia", titulo: "Lenguaje algebraico, términos semejantes, valorización y ecuaciones", url: "materiales/7basico/u2-lenguaje-algebraico-ecuaciones.pdf", fecha: "2026-11-08", descripcion: "Expresiones algebraicas, reducción de términos semejantes, valorización y ecuaciones. OA 6 · OA 7 · OA 9." }
          ]
        },
        {
          nombre: "Unidad 3 · Geometría",
          materiales: [
            { tipo: "guia", titulo: "Plano cartesiano, vectores, polígonos, ángulos y áreas", url: "materiales/7basico/u3-plano-cartesiano-poligonos-areas.pdf", fecha: "2026-11-08", descripcion: "Puntos y vectores en el plano, polígonos, ángulos y cálculo de áreas. OA 10 · OA 13 · OA 14." }
          ]
        },
        { nombre: "Unidad 4 · Probabilidad y estadística", materiales: [] }
      ],
      // Simulaciones y videos del curso (aparecen en su propia sección)
      recursos: [
        { tipo: "simulacion", titulo: "Suma de los ángulos de un triángulo (GeoGebra)", unidad: "Unidad 3 · Geometría", url: "https://www.geogebra.org/m/g99frcsn", fecha: "2026-11-08", descripcion: "Mueve los vértices y comprueba que los ángulos interiores siempre suman 180°." }
      ]
    },
    {
      id: "8basico", seccion: "Educación Básica", nombre: "8° Básico", asignatura: "Matemática",
      unidades: [
        {
          nombre: "Unidad 0 · Repaso",
          materiales: [
            { tipo: "guia", titulo: "Refuerzo: adición y sustracción de números enteros", url: "materiales/8basico/u0-adicion-y-sustraccion-de-enteros.pdf", fecha: "2026-12-23", descripcion: "Suma y resta de números enteros, con problemas. OA 1 de 7° básico." },
            { tipo: "guia", titulo: "Refuerzo: multiplicación y división de fracciones y decimales", url: "materiales/8basico/u0-fracciones-y-decimales.pdf", fecha: "2026-12-23", descripcion: "Multiplicación y división, eligiendo la operación adecuada en cada problema. OA 2 · OA 3 de 7° básico." },
            { tipo: "guia", titulo: "Refuerzo: porcentaje", url: "materiales/8basico/u0-porcentaje.pdf", fecha: "2026-12-23", descripcion: "Cálculo e interpretación de porcentajes en situaciones cotidianas. OA 4 de 7° básico." },
            { tipo: "guia", titulo: "Refuerzo: lenguaje algebraico y ecuaciones", url: "materiales/8basico/u0-ecuaciones.pdf", fecha: "2026-12-23", descripcion: "Planteo y resolución de ecuaciones a partir de una situación. OA 6 · OA 9 de 7° básico." },
            { tipo: "guia", titulo: "Refuerzo: áreas de triángulos, paralelogramos y trapecios", url: "materiales/8basico/u0-areas.pdf", fecha: "2026-12-23", descripcion: "Cálculo de áreas reconociendo la base y su altura. OA 13 de 7° básico." },
            { tipo: "guia", titulo: "Refuerzo: tablas de frecuencias y gráficos", url: "materiales/8basico/u0-tablas-y-graficos.pdf", fecha: "2026-12-23", descripcion: "Lectura, organización y representación de los datos de una muestra. OA 16 de 7° básico." },
            { tipo: "solucionario", titulo: "Pauta: adición y sustracción de números enteros", url: "materiales/8basico/u0-adicion-y-sustraccion-de-enteros-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: multiplicación y división de fracciones y decimales", url: "materiales/8basico/u0-fracciones-y-decimales-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: porcentaje", url: "materiales/8basico/u0-porcentaje-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: lenguaje algebraico y ecuaciones", url: "materiales/8basico/u0-ecuaciones-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: áreas de triángulos, paralelogramos y trapecios", url: "materiales/8basico/u0-areas-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: tablas de frecuencias y gráficos", url: "materiales/8basico/u0-tablas-y-graficos-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." }
          ]
        }
      ]
    },

    // ===== EDUCACIÓN MEDIA =====
    {
      id: "1medio", seccion: "Educación Media", nombre: "I° Medio", asignatura: "Matemática",
      unidades: [
        {
          nombre: "Unidad 0 · Repaso",
          materiales: [
            { tipo: "guia", titulo: "Repaso: números enteros y ecuaciones", url: "materiales/1medio/u0-numeros-enteros.pdf", fecha: "2026-12-22", descripcion: "Operatoria con enteros, orden de las operaciones y ecuaciones lineales." },
            { tipo: "guia", titulo: "Repaso: fracciones y decimales", url: "materiales/1medio/u0-fracciones-decimales.pdf", fecha: "2026-12-22", descripcion: "Transformación, orden, números mixtos y operatoria combinada con fracciones y decimales." },
            { tipo: "guia", titulo: "Repaso: potencias", url: "materiales/1medio/u0-potencias.pdf", fecha: "2026-12-22", descripcion: "Multiplicación y división de potencias, potencias de base 10 y notación científica." },
            { tipo: "guia", titulo: "Repaso: álgebra", url: "materiales/1medio/u0-algebra.pdf", fecha: "2026-12-22", descripcion: "Lenguaje algebraico, valorización de expresiones, términos semejantes y multiplicación de monomios." },
            { tipo: "guia", titulo: "Refuerzo: multiplicación y división de números enteros", url: "materiales/1medio/u0-multiplicacion-y-division-de-enteros.pdf", fecha: "2026-12-23", descripcion: "Regla de los signos, prioridad de las operaciones y problemas. OA 1 de 8° básico." },
            { tipo: "guia", titulo: "Refuerzo: multiplicación y división de números racionales", url: "materiales/1medio/u0-multiplicacion-y-division-de-racionales.pdf", fecha: "2026-12-23", descripcion: "Multiplicación y división de fracciones y decimales, positivos y negativos. OA 2 de 8° básico." },
            { tipo: "guia", titulo: "Refuerzo: potencias y raíces cuadradas", url: "materiales/1medio/u0-potencias-y-raices-cuadradas.pdf", fecha: "2026-12-23", descripcion: "Propiedades de las potencias y estimación de raíces cuadradas. OA 3 · OA 4 de 8° básico." },
            { tipo: "guia", titulo: "Refuerzo: función lineal y función afín", url: "materiales/1medio/u0-funcion-lineal-y-afin.pdf", fecha: "2026-12-23", descripcion: "Diferencias entre ambas funciones y paso de una representación a otra. OA 7 · OA 10 de 8° básico." },
            { tipo: "guia", titulo: "Refuerzo: teorema de Pitágoras", url: "materiales/1medio/u0-teorema-de-pitagoras.pdf", fecha: "2026-12-23", descripcion: "Cuándo se puede usar el teorema y cómo aplicarlo. OA 12 de 8° básico." },
            { tipo: "guia", titulo: "Refuerzo: cuartiles, percentiles y diagrama de cajón", url: "materiales/1medio/u0-cuartiles-y-diagrama-de-cajon.pdf", fecha: "2026-12-23", descripcion: "Posición de un dato y comparación de grupos con diagramas de cajón. OA 15 de 8° básico." },
            { tipo: "solucionario", titulo: "Pauta: multiplicación y división de números enteros", url: "materiales/1medio/u0-multiplicacion-y-division-de-enteros-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: multiplicación y división de números racionales", url: "materiales/1medio/u0-multiplicacion-y-division-de-racionales-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: potencias y raíces cuadradas", url: "materiales/1medio/u0-potencias-y-raices-cuadradas-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: función lineal y función afín", url: "materiales/1medio/u0-funcion-lineal-y-afin-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: teorema de Pitágoras", url: "materiales/1medio/u0-teorema-de-pitagoras-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: cuartiles, percentiles y diagrama de cajón", url: "materiales/1medio/u0-cuartiles-y-diagrama-de-cajon-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." }
          ]
        },
        {
          nombre: "Unidad 1 · Números y álgebra",
          materiales: [
            { tipo: "guia", titulo: "Repaso: operatoria con números decimales", url: "materiales/1medio/u1-operatoria-decimales-repaso.pdf", fecha: "2026-11-08", descripcion: "Adición, sustracción, multiplicación y división de decimales. OA 1." },
            { tipo: "guia", titulo: "Repaso: multiplicación y división de fracciones", url: "materiales/1medio/u1-fracciones-multiplicacion-division-repaso.pdf", fecha: "2026-11-08", descripcion: "Multiplicación y división entre fracciones, con simplificación del resultado. OA 1." },
            { tipo: "guia", titulo: "Productos notables I", url: "materiales/1medio/u1-productos-notables-1.pdf", fecha: "2026-11-08", descripcion: "Binomios con término común, suma por diferencia y cuadrado de binomio. OA 3." },
            { tipo: "guia", titulo: "Productos notables II", url: "materiales/1medio/u1-productos-notables-2.pdf", fecha: "2026-11-08", descripcion: "Cuadrado de binomio, suma por diferencia y áreas. OA 3." },
            { tipo: "solucionario", titulo: "Solucionario: operatoria con números decimales", url: "materiales/1medio/u1-operatoria-decimales-solucionario.pdf", fecha: "2026-11-08", descripcion: "Resultados de la guía de repaso de decimales." }
          ]
        },
        {
          nombre: "Unidad 2 · Álgebra y funciones",
          materiales: [
            { tipo: "guia", titulo: "Repaso: resolución de ecuaciones lineales", url: "materiales/1medio/u2-ecuaciones-lineales-repaso.pdf", fecha: "2026-11-08", descripcion: "Ecuaciones lineales de una incógnita como base para los sistemas. OA 9 de 7° básico." },
            { tipo: "guia", titulo: "Sistemas de ecuaciones lineales 2×2", url: "materiales/1medio/u2-sistemas-de-ecuaciones.pdf", fecha: "2026-11-08", descripcion: "Ecuaciones lineales y sistemas de dos ecuaciones con dos incógnitas. OA 4." }
          ]
        },
        {
          nombre: "Unidad 3 · Geometría",
          materiales: [
            { tipo: "guia", titulo: "Homotecia y homotecia vectorial", url: "materiales/1medio/u3-homotecias.pdf", fecha: "2026-11-08", descripcion: "Homotecias en el plano cartesiano y con vectores. OA 8 · OA 11." },
            { tipo: "guia", titulo: "Semejanza, homotecia, Euclides, Tales y escalas", url: "materiales/1medio/u3-semejanza-tales-escalas.pdf", fecha: "2026-11-08", descripcion: "Polígonos semejantes, teoremas de Euclides y Tales, y escalas. OA 8 · OA 9 · OA 10 · OA 11." },
            { tipo: "guia", titulo: "Taller: teorema de Tales", url: "materiales/1medio/u3-taller-teorema-tales.pdf", fecha: "2026-11-08", descripcion: "Cálculo de segmentos con rectas paralelas cortadas por transversales. OA 9." },
            { tipo: "guia", titulo: "Área y volumen de conos y pirámides", url: "materiales/1medio/u3-area-volumen-conos-piramides.pdf", fecha: "2026-11-08", descripcion: "Cálculo de áreas y volúmenes de conos y pirámides. OA 7." }
          ]
        },
        {
          nombre: "Unidad 4 · Probabilidad y estadística",
          materiales: [
            { tipo: "guia", titulo: "Repaso: tablas de frecuencia y medidas de tendencia central", url: "materiales/1medio/u4-tendencia-central-repaso.pdf", fecha: "2026-11-08", descripcion: "Media, moda y mediana a partir de colecciones de datos. OA 16 · OA 17 de 7° básico." },
            { tipo: "guia", titulo: "Medidas de posición: percentiles, cuartiles y diagrama de cajón", url: "materiales/1medio/u4-medidas-de-posicion.pdf", fecha: "2026-11-08", descripcion: "Percentiles, cuartiles y construcción del diagrama de cajón. OA 15 de 8° básico." },
            { tipo: "guia", titulo: "Probabilidades I: regla de Laplace y espacio muestral", url: "materiales/1medio/u4-probabilidades-1.pdf", fecha: "2026-11-08", descripcion: "Espacio muestral y cálculo de probabilidades con la regla de Laplace. OA 14." },
            { tipo: "guia", titulo: "Probabilidades II: reglas aditiva y multiplicativa", url: "materiales/1medio/u4-probabilidades-2.pdf", fecha: "2026-11-08", descripcion: "Principio multiplicativo y reglas aditiva y multiplicativa. OA 14." }
          ]
        }
      ],
      // Simulaciones y videos del curso (aparecen en su propia sección)
      recursos: [
        { tipo: "simulacion", titulo: "Graficando líneas (PhET)", unidad: "Unidad 2 · Álgebra y funciones", url: "https://phet.colorado.edu/es/simulations/graphing-lines", fecha: "2026-11-07", descripcion: "Explora la pendiente y el coeficiente de posición." }
        // Ejemplo de video (borra las dos barras // del inicio para activarlo):
        // ,{ tipo: "video", titulo: "Productos notables", unidad: "Unidad 1 · Números y álgebra", url: "https://www.youtube.com/watch?v=CODIGO_DEL_VIDEO", fecha: "2026-11-08" }
      ]
    },
    {
      id: "2medio", seccion: "Educación Media", nombre: "II° Medio", asignatura: "Matemática",
      unidades: [
        {
          nombre: "Unidad 0 · Repaso",
          materiales: [
            { tipo: "guia", titulo: "Refuerzo: operatoria con números racionales", url: "materiales/2medio/u0-operatoria-con-racionales.pdf", fecha: "2026-12-23", descripcion: "Operatoria combinada, eligiendo la forma más conveniente. OA 1 de I° medio." },
            { tipo: "guia", titulo: "Refuerzo: potencias de exponente entero", url: "materiales/2medio/u0-potencias-de-exponente-entero.pdf", fecha: "2026-12-23", descripcion: "Propiedades de las potencias y errores frecuentes. OA 2 de I° medio." },
            { tipo: "guia", titulo: "Refuerzo: crecimiento y decrecimiento exponencial", url: "materiales/2medio/u0-crecimiento-y-decrecimiento.pdf", fecha: "2026-12-23", descripcion: "Potencias para describir cantidades que cambian siempre por el mismo factor. OA 2 de I° medio." },
            { tipo: "guia", titulo: "Refuerzo: productos notables y factorización", url: "materiales/2medio/u0-productos-notables-y-factorizacion.pdf", fecha: "2026-12-23", descripcion: "Paso de producto a suma y de suma a producto. OA 3 de I° medio." },
            { tipo: "guia", titulo: "Refuerzo: semejanza y escala", url: "materiales/2medio/u0-semejanza-y-escala.pdf", fecha: "2026-12-23", descripcion: "Cálculo de medidas desconocidas usando semejanza. OA 10 de I° medio." },
            { tipo: "guia", titulo: "Refuerzo: reglas aditiva y multiplicativa de la probabilidad", url: "materiales/2medio/u0-reglas-de-probabilidad.pdf", fecha: "2026-12-23", descripcion: "Elección y aplicación de la regla que corresponde. OA 14 de I° medio." },
            { tipo: "solucionario", titulo: "Pauta: operatoria con números racionales", url: "materiales/2medio/u0-operatoria-con-racionales-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: potencias de exponente entero", url: "materiales/2medio/u0-potencias-de-exponente-entero-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: crecimiento y decrecimiento exponencial", url: "materiales/2medio/u0-crecimiento-y-decrecimiento-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: productos notables y factorización", url: "materiales/2medio/u0-productos-notables-y-factorizacion-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: semejanza y escala", url: "materiales/2medio/u0-semejanza-y-escala-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." },
            { tipo: "solucionario", titulo: "Pauta: reglas aditiva y multiplicativa de la probabilidad", url: "materiales/2medio/u0-reglas-de-probabilidad-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas de la guía de refuerzo." }
          ]
        },
        {
          nombre: "Unidad 1 · Números",
          materiales: [
            { tipo: "guia", titulo: "Reactivación: conjuntos numéricos y operatoria con números racionales", url: "materiales/2medio/u1-reactivacion-numeros-racionales.pdf", fecha: "2026-11-08", descripcion: "Repaso de conjuntos numéricos y operatoria combinada con racionales. OA 1 de I° medio." },
            { tipo: "guia", titulo: "Números enteros y racionales: operatoria combinada", url: "materiales/2medio/u1-numeros-enteros-y-racionales.pdf", fecha: "2026-11-08", descripcion: "Ejercicios de alternativas con operatoria combinada de enteros y racionales. OA 1 de I° medio." },
            { tipo: "guia", titulo: "Números racionales", url: "materiales/2medio/u1-numeros-racionales.pdf", fecha: "2026-11-08", descripcion: "Operatoria y problemas con números racionales. OA 1 de I° medio." },
            { tipo: "guia", titulo: "Guía PAES: números racionales", url: "materiales/2medio/u1-paes-numeros-racionales.pdf", fecha: "2026-11-08", descripcion: "Problemas en contexto con formato de alternativas, tipo PAES. OA 1 de I° medio." },
            { tipo: "guia", titulo: "Operatoria con raíces", url: "materiales/2medio/u1-operatoria-con-raices.pdf", fecha: "2026-11-08", descripcion: "Reducción de expresiones con raíces y descomposición. OA 1 · OA 2." },
            { tipo: "guia", titulo: "Síntesis: operatoria con raíces", url: "materiales/2medio/u1-sintesis-operatoria-con-raices.pdf", fecha: "2026-11-08", descripcion: "Ejercicios de síntesis para repasar toda la operatoria con raíces. OA 1 · OA 2." },
            { tipo: "guia", titulo: "Prueba formativa: raíces enésimas", url: "materiales/2medio/u1-prueba-formativa-raices-enesimas.pdf", fecha: "2026-11-08", descripcion: "Autoevaluación de cálculo y propiedades de raíces enésimas. OA 1 · OA 2." }
          ]
        },
        {
          nombre: "Unidad 2 · Álgebra y funciones",
          materiales: [
            { tipo: "guia", titulo: "Ecuación cuadrática: resolución y problemas", url: "materiales/2medio/u2-ecuacion-cuadratica.pdf", fecha: "2026-11-08", descripcion: "Cálculo de raíces de ecuaciones de segundo grado y problemas. OA 4." },
            { tipo: "guia", titulo: "Problemas de ecuación cuadrática", url: "materiales/2medio/u2-problemas-ecuacion-cuadratica.pdf", fecha: "2026-11-08", descripcion: "Problemas en contexto que se modelan con una ecuación cuadrática. OA 4." }
          ]
        },
        {
          nombre: "Unidad 3 · Geometría",
          materiales: [
            { tipo: "guia", titulo: "Razones trigonométricas en el triángulo rectángulo", url: "materiales/2medio/u3-razones-trigonometricas.pdf", fecha: "2026-11-08", descripcion: "Seno, coseno y tangente en el triángulo rectángulo y sus aplicaciones. OA 8 · OA 9." }
          ]
        },
        { nombre: "Unidad 4 · Probabilidad y estadística", materiales: [] }
      ],
      // Simulaciones y videos del curso (aparecen en su propia sección)
      recursos: [
        { tipo: "simulacion", titulo: "Graficando cuadráticas (PhET)", unidad: "Unidad 2 · Álgebra y funciones", url: "https://phet.colorado.edu/es/simulations/graphing-quadratics", fecha: "2026-11-08", descripcion: "Explora cómo cambian la parábola, su vértice, eje de simetría y raíces al modificar los coeficientes." }
      ]
    },
    {
      id: "3medio", seccion: "Educación Media", nombre: "III° Medio", asignatura: "Matemática",
      unidades: [
        {
          nombre: "Preparación PAES M1 · Mini ensayos",
          materiales: [
            { tipo: "guia", titulo: "Mini ensayo PAES M1 n.º 1", url: "materiales/3medio/paes-mini-ensayo-1.pdf", fecha: "2026-12-23", descripcion: "20 preguntas de alternativas para resolver en 54 minutos, sin calculadora. Contenidos de 7° básico a II° medio." },
            { tipo: "guia", titulo: "Mini ensayo PAES M1 n.º 2", url: "materiales/3medio/paes-mini-ensayo-2.pdf", fecha: "2026-12-23", descripcion: "20 preguntas de alternativas para resolver en 54 minutos, sin calculadora. Contenidos de 7° básico a II° medio." },
            { tipo: "guia", titulo: "Mini ensayo PAES M1 n.º 3", url: "materiales/3medio/paes-mini-ensayo-3.pdf", fecha: "2026-12-23", descripcion: "20 preguntas de alternativas para resolver en 54 minutos, sin calculadora. Contenidos de 7° básico a II° medio." },
            { tipo: "guia", titulo: "Mini ensayo PAES M1 n.º 4", url: "materiales/3medio/paes-mini-ensayo-4.pdf", fecha: "2026-12-23", descripcion: "20 preguntas de alternativas para resolver en 54 minutos, sin calculadora. Contenidos de 7° básico a II° medio." },
            { tipo: "guia", titulo: "Mini ensayo PAES M1 n.º 5", url: "materiales/3medio/paes-mini-ensayo-5.pdf", fecha: "2026-12-23", descripcion: "20 preguntas de alternativas para resolver en 54 minutos, sin calculadora. Contenidos de 7° básico a II° medio." },
            { tipo: "guia", titulo: "Mini ensayo PAES M1 n.º 6", url: "materiales/3medio/paes-mini-ensayo-6.pdf", fecha: "2026-12-23", descripcion: "20 preguntas de alternativas para resolver en 54 minutos, sin calculadora. Contenidos de 7° básico a II° medio." },
            { tipo: "solucionario", titulo: "Pauta: mini ensayo PAES M1 n.º 1", url: "materiales/3medio/paes-mini-ensayo-1-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas y ficha de apoyo." },
            { tipo: "solucionario", titulo: "Pauta: mini ensayo PAES M1 n.º 2", url: "materiales/3medio/paes-mini-ensayo-2-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas y ficha de apoyo." },
            { tipo: "solucionario", titulo: "Pauta: mini ensayo PAES M1 n.º 3", url: "materiales/3medio/paes-mini-ensayo-3-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas y ficha de apoyo." },
            { tipo: "solucionario", titulo: "Pauta: mini ensayo PAES M1 n.º 4", url: "materiales/3medio/paes-mini-ensayo-4-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas y ficha de apoyo." },
            { tipo: "solucionario", titulo: "Pauta: mini ensayo PAES M1 n.º 5", url: "materiales/3medio/paes-mini-ensayo-5-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas y ficha de apoyo." },
            { tipo: "solucionario", titulo: "Pauta: mini ensayo PAES M1 n.º 6", url: "materiales/3medio/paes-mini-ensayo-6-pauta.pdf", fecha: "2026-12-23", descripcion: "Respuestas justificadas y ficha de apoyo." }
          ]
        }
      ]
    },
    { id: "4medio", seccion: "Educación Media", nombre: "IV° Medio", asignatura: "Matemática", unidades: [] },

    // ===== FÍSICA =====
    {
      id: "fisica1m", seccion: "Física", nombre: "I° Medio", asignatura: "Física",
      unidades: [
        {
          nombre: "Unidad 1 · Ondas y sonido",
          materiales: [
            { tipo: "resumen", titulo: "Resumen: ondas", url: "materiales/fisica1m/u1-ondas-resumen.pdf", fecha: "2026-11-26", descripcion: "Clasificación, elementos, fenómenos ondulatorios y ondas estacionarias. OA 9." },
            { tipo: "infografia", titulo: "Infografía: ondas", url: "materiales/fisica1m/u1-ondas-infografia.svg", fecha: "2026-11-26", descripcion: "Qué es una onda, sus elementos, tipos y fenómenos en una sola lámina." },
            { tipo: "guia", titulo: "Guía de ejercicios: ondas", url: "materiales/fisica1m/u1-ondas-preguntas.pdf", fecha: "2026-11-26", descripcion: "Preguntas de selección múltiple con frecuencia, periodo, longitud de onda y fenómenos. OA 9." },
            { tipo: "resumen", titulo: "Resumen: el sonido", url: "materiales/fisica1m/u1-sonido-resumen.pdf", fecha: "2026-11-26", descripcion: "Tono, intensidad y timbre, rapidez del sonido, eco, efecto Doppler, resonancia y el oído. OA 10." },
            { tipo: "infografia", titulo: "Infografía: el sonido", url: "materiales/fisica1m/u1-sonido-infografia.svg", fecha: "2026-11-26", descripcion: "Mapa del sonido: características, rapidez, rango audible y fenómenos." },
            { tipo: "guia", titulo: "Guía de ejercicios: el sonido", url: "materiales/fisica1m/u1-sonido-preguntas.pdf", fecha: "2026-11-26", descripcion: "Preguntas de selección múltiple sobre el sonido y sus fenómenos. OA 10." },
            { tipo: "solucionario", titulo: "Pauta: guías de ondas y de sonido", url: "materiales/fisica1m/u1-ondas-sonido-pauta.pdf", fecha: "2026-11-26", descripcion: "Respuestas con una justificación breve para cada pregunta." }
          ]
        },
        {
          nombre: "Unidad 2 · La luz",
          materiales: [
            { tipo: "resumen", titulo: "Resumen: la luz", url: "materiales/fisica1m/u2-luz-resumen.pdf", fecha: "2026-11-26", descripcion: "Historia, espectro, reflexión, refracción, dispersión, espejos y lentes. OA 11." },
            { tipo: "infografia", titulo: "Infografía: el espectro electromagnético", url: "materiales/fisica1m/u2-espectro-electromagnetico.svg", fecha: "2026-11-26", descripcion: "De las ondas de radio a los rayos gamma: longitudes de onda, fuentes y usos." }
          ]
        },
        { nombre: "Unidad 3 · Dinámica terrestre", materiales: [] },
        {
          nombre: "Unidad 4 · El universo",
          materiales: [
            { tipo: "resumen", titulo: "Resumen: el sistema solar y el universo", url: "materiales/fisica1m/u4-sistema-solar-universo.pdf", fecha: "2026-11-26", descripcion: "Modelos geocéntrico y heliocéntrico, planetas, origen del sistema solar y zona de habitabilidad. OA 14 · OA 15." },
            { tipo: "resumen", titulo: "Resumen: estructuras cósmicas", url: "materiales/fisica1m/u4-estructuras-cosmicas.pdf", fecha: "2026-11-26", descripcion: "Cometas, asteroides, meteoroides, meteoritos y nebulosas. OA 15." },
            { tipo: "resumen", titulo: "Resumen: las estrellas", url: "materiales/fisica1m/u4-estrellas.pdf", fecha: "2026-11-26", descripcion: "El Sol, nacimiento y clasificación de las estrellas, diagrama H-R, vida y muerte estelar y cúmulos. OA 15." },
            { tipo: "resumen", titulo: "Resumen: las galaxias", url: "materiales/fisica1m/u4-galaxias.pdf", fecha: "2026-11-26", descripcion: "Formación, tipos según la secuencia de Hubble y estructura del universo a gran escala. OA 15." }
          ]
        }
      ],
      recursos: []
    },
    {
      id: "fisica2m", seccion: "Física", nombre: "II° Medio", asignatura: "Física",
      unidades: [
        {
          nombre: "Unidad 1 · El movimiento",
          materiales: [
            { tipo: "resumen", titulo: "Resumen: magnitudes escalares y vectoriales", url: "materiales/fisica2m/u1-escalares-vectores-resumen.pdf", fecha: "2026-11-26", descripcion: "Sistema de referencia, trayectoria, distancia, desplazamiento, rapidez y velocidad. OA 9." },
            { tipo: "infografia", titulo: "Mapa conceptual: el movimiento", url: "materiales/fisica2m/u1-movimiento-mapa.svg", fecha: "2026-11-26", descripcion: "Los conceptos para describir el movimiento y cómo se relacionan." },
            { tipo: "resumen", titulo: "Resumen: movimiento rectilíneo uniforme (MRU)", url: "materiales/fisica2m/u1-mru-resumen.pdf", fecha: "2026-11-26", descripcion: "Gráficos posición-tiempo y velocidad-tiempo, pendiente y ecuación de itinerario. OA 9." },
            { tipo: "guia", titulo: "Guía de ejercicios: MRU", url: "materiales/fisica2m/u1-mru-ejercicios.pdf", fecha: "2026-11-26", descripcion: "Problemas de desarrollo con conversión de unidades, encuentros y gráficos. OA 9." },
            { tipo: "resumen", titulo: "Resumen: MRUA, caída libre y lanzamiento vertical", url: "materiales/fisica2m/u1-mrua-resumen.pdf", fecha: "2026-11-26", descripcion: "Aceleración, ecuaciones y gráficos del MRUA, y movimiento vertical con a = g. OA 9." },
            { tipo: "infografia", titulo: "Infografía: tipos de movimiento rectilíneo", url: "materiales/fisica2m/u1-tipos-de-movimiento.svg", fecha: "2026-11-26", descripcion: "MRU, MRUA y caída libre: características, ecuaciones y gráficos." },
            { tipo: "infografia", titulo: "Infografía: caída libre y lanzamiento vertical", url: "materiales/fisica2m/u1-caida-libre-lanzamiento.svg", fecha: "2026-11-26", descripcion: "Los tres casos del movimiento vertical con su sistema de referencia y ecuaciones." },
            { tipo: "guia", titulo: "Guía de ejercicios: MRUA", url: "materiales/fisica2m/u1-mrua-ejercicios.pdf", fecha: "2026-11-26", descripcion: "Problemas de desarrollo con su respuesta para verificar. OA 9." },
            { tipo: "guia", titulo: "Guía de alternativas: MRU, MRUA y caída libre", url: "materiales/fisica2m/u1-mrua-alternativas.pdf", fecha: "2026-11-26", descripcion: "Preguntas de selección múltiple con interpretación de gráficos. OA 9." },
            { tipo: "solucionario", titulo: "Solucionario: guía de MRU y guía de alternativas", url: "materiales/fisica2m/u1-movimiento-solucionario.pdf", fecha: "2026-11-26", descripcion: "Resultados de la guía de MRU y pauta justificada de la guía de alternativas." }
          ]
        },
        {
          nombre: "Unidad 2 · Fuerza",
          materiales: [
            { tipo: "resumen", titulo: "Resumen: fuerza y leyes de Newton", url: "materiales/fisica2m/u2-leyes-newton-resumen.pdf", fecha: "2026-11-26", descripcion: "Fuerza neta, las tres leyes de Newton y el diagrama de cuerpo libre. OA 10." },
            { tipo: "resumen", titulo: "Resumen: tipos de fuerza", url: "materiales/fisica2m/u2-tipos-de-fuerza-resumen.pdf", fecha: "2026-11-26", descripcion: "Peso, normal, roce y tensión, con un problema resuelto de bloques unidos por una cuerda. OA 10." },
            { tipo: "guia", titulo: "Guía leyes de Newton", url: "materiales/fisica2m/u2-fuerzas-leyes-newton-1.pdf", fecha: "2026-11-27" },
            { tipo: "guia", titulo: "Evaluación formativa 1 · Fuerzas", url: "materiales/fisica2m/u2-fuerzas-formativa-1.pdf", fecha: "2026-11-27" },
            { tipo: "guia", titulo: "Solucionario formativa 1 · Fuerzas", url: "materiales/fisica2m/u2-fuerzas-formativa-1-solucionario.pdf", fecha: "2026-11-27" },
            { tipo: "guia", titulo: "Evaluación formativa 2 · Fuerzas", url: "materiales/fisica2m/u2-fuerzas-formativa-2.pdf", fecha: "2026-11-27" },
            { tipo: "guia", titulo: "Solucionario formativa 2 · Fuerzas", url: "materiales/fisica2m/u2-fuerzas-formativa-2-solucionario.pdf", fecha: "2026-11-27" },
            { tipo: "guia", titulo: "Guía de repaso · Poleas", url: "materiales/fisica2m/u2-fuerzas-poleas-repaso.pdf", fecha: "2026-11-27" },
            { tipo: "guia", titulo: "Solucionario repaso · Poleas", url: "materiales/fisica2m/u2-fuerzas-poleas-repaso-solucionario.pdf", fecha: "2026-11-27" } 
          ]
        },
        {
          nombre: "Unidad 3 · Trabajo y energía",
          materiales: [
            { tipo: "guia", titulo: "Guía de ejercicios: fuerza, trabajo y energía", url: "materiales/fisica2m/u3-fuerza-trabajo-energia.pdf", fecha: "2026-11-26", descripcion: "Leyes de Newton, trabajo mecánico, potencia y energía cinética, potencial y mecánica. OA 10 · OA 11." },
            { tipo: "solucionario", titulo: "Solucionario: fuerza, trabajo y energía", url: "materiales/fisica2m/u3-fuerza-trabajo-energia-solucionario.pdf", fecha: "2026-11-26", descripcion: "Resultados y desarrollo breve de los 27 ejercicios." }
          ]
        },
        { nombre: "Unidad 4 · La Tierra y el universo", materiales: [] }
      ],
      recursos: []
    }
  ],

  /* ---------------------------------------------------------------
     JUEGOS — cada título lleva directo a la página del juego.
     url: archivo dentro de la carpeta "juegos" o un enlace externo (https://...).
     --------------------------------------------------------------- */
  juegos: [
    {
      nombre: "Kakoomas matemáticos",
      descripcion: "Encuentra el número que es la suma de otros dos. Rapidez mental y cálculo.",
      url: "juegos/kakoomas.html"
    },
    {
      nombre: "Cálculo mental",
      descripcion: "Contrarreloj, lluvia de meteoritos y cadena mental con las cuatro operaciones.",
      url: "juegos/calculo-mental.html"
    },
    {
      nombre: "Pirámide de ecuaciones",
      descripcion: "Elige 3 losetas y alcanza el número objetivo respetando la prioridad de las operaciones.",
      url: "juegos/piramide-ecuaciones.html"
    },
    {
      nombre: "Tetonor",
      descripcion: "Descubre los pares de la tira: cada uno aparece una vez como suma y otra como producto.",
      url: "juegos/tetonor.html"
    },
    {
      nombre: "Gemelos Estelares",
      descripcion: "Encuentra las parejas de cantidades que valen lo mismo aunque estén escritas de otra forma.",
      url: "juegos/gemelos-estelares.html"
    },
    {
      nombre: "Descomponedor de números",
      descripcion: "Divide por números primos hasta llegar a 1 y encuentra la descomposición prima. Modo misión o maratón.",
      url: "juegos/descomponedor-numeros.html"
    },
    {
      nombre: "Cuenta Regresiva",
      descripcion: "Combina las losetas con operaciones, paréntesis, potencias y factoriales hasta llegar al número objetivo.",
      url: "juegos/cuenta-regresiva.html"
    },
    {
      nombre: "Batalla naval cartesiana",
      descripcion: "Hunde la flota del bot disparando a pares ordenados en el plano cartesiano, antes de que hunda la tuya.",
      url: "juegos/batalla-naval.html"
    },
    {
      nombre: "Recta numérica",
      descripcion: "Ubica fracciones, decimales, negativos y raíces en la recta. Mientras más cerca, más puntos.",
      url: "juegos/recta-numerica.html"
    },
    {
      nombre: "Cuadrados mágicos",
      descripcion: "Completa el cuadrado para que filas, columnas y diagonales sumen lo mismo. Con enteros, fracciones y decimales.",
      url: "juegos/cuadrados-magicos.html"
    }
    // Para agregar otro juego: sube su archivo .html a la carpeta "juegos"
    // y copia uno de los bloques de arriba (con su coma).
  ],

  /* ---------------------------------------------------------------
     SIMULACIONES — herramientas interactivas propias (sección aparte del menú).
     url: archivo dentro de la carpeta "simulaciones" o un enlace externo (https://...).
     dibujo: "cuerpos" (o déjalo fuera y se usa uno genérico).
     area: dónde aparece. Usa el id de una de las áreas de la lista de abajo:
           "numeros", "algebra", "geometria", "probabilidad" o "fisica".
           Si va en dos áreas: ["geometria", "fisica"]
     --------------------------------------------------------------- */
  areasSimulaciones: [
    { id: "numeros", nombre: "Números", descripcion: "Enteros, fracciones, raíces, potencias y logaritmos." },
    { id: "geometria", nombre: "Geometría", descripcion: "Cuerpos, semejanza, transformaciones, trigonometría y vectores." },
    { id: "algebra", nombre: "Álgebra y funciones", descripcion: "Productos notables, función y ecuación cuadrática, función inversa y cambio porcentual." },
    { id: "probabilidad", nombre: "Probabilidades y estadística", descripcion: "Azar, conteo, variables aleatorias y decisiones con datos." },
    { id: "fisica", nombre: "Física", descripcion: "Ondas, sonido, luz, movimiento, fuerzas y energía." }
  ],
  simulaciones: [
    {
      nombre: "Raíces en la recta",
      descripcion: "Construye raíces con un caracol de triángulos, acércate a un irracional con una lupa y parte cuadrados para descubrir por qué √12 = 2√3. Incluye modo Contrarreloj.",
      temas: ["Números irracionales", "Raíces", "Recta numérica", "Descomposición"],
      area: "numeros",
      url: "simulaciones/raices-recta.html",
      dibujo: "raices",
      fecha: "2026-12-24"
    },
    {
      nombre: "Potencias, raíces y logaritmos",
      descripcion: "Un cultivo de bacterias, una hoja que se dobla hasta la Luna y dos reglas con escalas distintas: descubre cuándo se usa una potencia, una raíz o un logaritmo. Incluye modo Contrarreloj.",
      temas: ["Potencias", "Raíz enésima", "Logaritmos", "Escala logarítmica"],
      area: "numeros",
      url: "simulaciones/potencias-logaritmos.html",
      dibujo: "potencias",
      fecha: "2026-12-24"
    },
    {
      nombre: "Volumen y área de la esfera",
      descripcion: "Vierte agua entre un cono, una semiesfera y un cilindro, y descompón la esfera en discos, pirámides y conos truncados para construir sus fórmulas. Incluye modo Contrarreloj.",
      temas: ["Esfera", "Volumen", "Área", "Aproximaciones"],
      area: "geometria",
      url: "simulaciones/esfera.html",
      dibujo: "esfera",
      fecha: "2026-12-24"
    },
    {
      nombre: "La parábola en acción",
      descripcion: "Apunta un chorro de agua, moldea una parábola hasta calzar con un puente y busca el mejor precio de un kiosco. Incluye modo Contrarreloj.",
      temas: ["Función cuadrática", "Vértice", "Forma canónica", "Inecuación", "Modelación"],
      area: "algebra",
      url: "simulaciones/parabola-escenas.html",
      dibujo: "chorro",
      fecha: "2026-12-24"
    },
    {
      nombre: "Ecuación cuadrática con sentido",
      descripcion: "Completa el cuadrado con baldosas, ajusta el sendero de un jardín y averigua si una pelota llega a la marca. Incluye modo Contrarreloj.",
      temas: ["Completar el cuadrado", "Soluciones", "Discriminante", "Problemas de áreas"],
      area: "algebra",
      url: "simulaciones/ecuacion-cuadratica.html",
      dibujo: "baldosas",
      fecha: "2026-12-24"
    },
    {
      nombre: "Función inversa: ida y vuelta",
      descripcion: "Haz funcionar una máquina al revés, dobla el plano por la recta y = x y responde la pregunta contraria en situaciones reales. Incluye modo Contrarreloj.",
      temas: ["Función inversa", "Reflexión en y = x", "Tablas y gráficos", "Contextos"],
      area: "algebra",
      url: "simulaciones/funcion-inversa.html",
      dibujo: "inversa",
      fecha: "2026-12-24"
    },
    {
      nombre: "Cambio porcentual constante",
      descripcion: "Compara sumar siempre lo mismo con crecer un porcentaje, retira dados al azar y observa cómo se enfría un café. Incluye modo Contrarreloj.",
      temas: ["Porcentaje", "Interés compuesto", "Crecimiento", "Decrecimiento", "Azar"],
      area: "algebra",
      url: "simulaciones/cambio-porcentual.html",
      dibujo: "porcentaje",
      fecha: "2026-12-24"
    },
    {
      nombre: "Trigonometría en la calle",
      descripcion: "Interpreta la señal de una pendiente, mide un edificio con un clinómetro y sigue una cabina en un cuarto de vuelta. Incluye modo Contrarreloj.",
      temas: ["Pendiente", "Ángulo de elevación", "Seno", "Coseno", "Tangente"],
      area: "geometria",
      url: "simulaciones/trigonometria-escenas.html",
      dibujo: "clinometro",
      fecha: "2026-12-24"
    },
    {
      nombre: "Vectores y sus componentes",
      descripcion: "Mira las sombras de un vector, suma dos vectores, cruza un río con corriente y reparte el peso en una rampa. Incluye modo Contrarreloj.",
      temas: ["Componentes", "Suma de vectores", "Seno y coseno", "Plano inclinado"],
      area: ["geometria", "fisica"],
      url: "simulaciones/vectores.html",
      dibujo: "vectores",
      fecha: "2026-12-24"
    },
    {
      nombre: "Variables aleatorias en juego",
      descripcion: "Saca bolitas hasta encontrar la roja, patea penales y responde una prueba al azar para comparar la probabilidad con lo que ocurre. Incluye modo Contrarreloj.",
      temas: ["Variable aleatoria", "Distribución", "Sin reposición", "Frecuencia"],
      area: "probabilidad",
      url: "simulaciones/variable-aleatoria.html",
      dibujo: "urna",
      fecha: "2026-12-24"
    },
    {
      nombre: "Contar sin perderse",
      descripcion: "Agrega una persona más a la fila y mira cómo nace n!, forma números con o sin devolver bolitas y juega un mini loto. Incluye modo Contrarreloj.",
      temas: ["Factorial", "Permutaciones", "Combinaciones", "Reposición"],
      area: "probabilidad",
      url: "simulaciones/contar-escenas.html",
      dibujo: "fila",
      fecha: "2026-12-24"
    },
    {
      nombre: "Decidir con probabilidades",
      descripcion: "Conecta componentes en serie o en paralelo, estima una respuesta secreta con una ruleta y descubre cuánto se puede confiar en un examen. Incluye modo Contrarreloj.",
      temas: ["Probabilidad", "Serie y paralelo", "Encuestas", "Falsos positivos"],
      area: "probabilidad",
      url: "simulaciones/decidir-probabilidad.html",
      dibujo: "circuito",
      fecha: "2026-12-24"
    },
    {
      nombre: "Productos notables con áreas",
      descripcion: "Elige o arma una expresión y descubre con áreas por qué se cumple cada producto notable: divide la figura en secciones, calcula el área de cada una, suma y reduce términos semejantes. La diferencia de cubos incluye bloques 3D.",
      temas: ["Cuadrado de binomio", "Suma por diferencia", "Término común", "Diferencia de cubos", "Modelo de área"],
      area: "algebra",
      url: "simulaciones/productos-notables.html",
      dibujo: "productos",
      fecha: "2026-12-22"
    },
    {
      nombre: "Operando con fracciones",
      descripcion: "Multiplica fracciones cruzando columnas y filas en el modelo de área, y divide fracciones de dos maneras: contando cuántas veces cabe el divisor o repartiendo en partes iguales. Paso a paso y con modo predecir.",
      temas: ["Multiplicación", "Modelo de área", "División: cubrir", "División: repartir", "Decimales"],
      area: "numeros",
      url: "simulaciones/fracciones.html",
      dibujo: "fracciones",
      fecha: "2026-11-25"
    },
    {
      nombre: "La recta de los enteros",
      descripcion: "Suma y resta enteros como flechas sobre la recta y distingue el signo del número del signo de la operación. Multiplica y divide con el giro de 180° y descubre la regla de los signos con una secuencia de productos.",
      temas: ["Adición", "Sustracción", "Sumar el opuesto", "Multiplicación", "División", "Regla de los signos"],
      area: "numeros",
      url: "simulaciones/enteros.html",
      dibujo: "enteros",
      fecha: "2026-11-25"
    },
    {
      nombre: "Cuerpos geométricos 3D",
      descripcion: "Gira prismas, pirámides, cilindros y conos, desármalos en su red y calcula áreas y volumen paso a paso. Incluye cuerpos de revolución: la figura plana que gira y su generatriz.",
      temas: ["Prismas", "Pirámides", "Cilindros", "Conos", "Cuerpos de revolución"],
      area: "geometria",
      url: "simulaciones/cuerpos-geometricos.html",
      dibujo: "cuerpos",
      fecha: "2026-11-25"
    },
    {
      nombre: "Homotecias",
      descripcion: "Aplica homotecias a una estrella, una vela, un árbol, una casa o a polígonos que tú mueves. Cambia k entre −3 y 3, mira la cámara oscura y comprueba que el área cambia en k². Incluye la homotecia vectorial en el plano cartesiano.",
      temas: ["Razón k", "Directa e inversa", "Cámara oscura", "Perímetro y área", "Vectores", "Coordenadas"],
      area: "geometria",
      url: "simulaciones/homotecias.html",
      dibujo: "homotecia",
      fecha: "2026-11-25"
    },
    {
      nombre: "Teorema de Tales",
      descripcion: "Rectas paralelas cortadas por secantes, triángulos con una paralela, secantes que se cruzan y un problema de sombras. Mueve las rectas, toca dos vértices para medir un segmento, compara razones y calcula x con el producto cruzado.",
      temas: ["Paralelas y secantes", "Triángulo", "Secantes cruzadas", "Proporciones", "Calcular x", "Sombras"],
      area: "geometria",
      url: "simulaciones/tales.html",
      dibujo: "tales",
      fecha: "2026-11-25"
    },
    {
      nombre: "Teorema de Euclides",
      descripcion: "Triángulo rectángulo con la altura desde el vértice recto. Cambia cualquier medida con la barra o escribiéndola: el triángulo sigue siendo rectángulo y todas las relaciones de Euclides se muestran con los números para comprobar la igualdad.",
      temas: ["h² = p · q", "a² = p · c", "b² = q · c", "h = a · b / c", "Pitágoras", "Áreas"],
      area: "geometria",
      url: "simulaciones/euclides.html",
      dibujo: "euclides",
      fecha: "2026-11-25"
    },
    {
      nombre: "El número π",
      descripcion: "Desenrolla una circunferencia y cuenta cuántas veces cabe su diámetro en el borde, o acuesta el diámetro sobre la circunferencia. Con una regla y una lupa mides el trozo que sobra y descubres que siempre es 3,14… veces el diámetro.",
      temas: ["Diámetro", "Perímetro", "Desenrollar", "Acostar el diámetro", "P : d = π"],
      area: "geometria",
      url: "simulaciones/pi.html",
      dibujo: "pi",
      fecha: "2026-11-25"
    },
    {
      nombre: "Ángulos de los polígonos",
      descripcion: "Recorta las esquinas de un triángulo, cuadrilátero, pentágono, hexágono u octágono y júntalas en la mesa de armado: forman un ángulo extendido, un ángulo completo o varias vueltas. Con los ángulos exteriores, siempre una vuelta: 360°.",
      temas: ["Ángulos interiores", "Ángulos exteriores", "Ángulo extendido", "(n − 2) · 180°", "360°", "Triangulación"],
      area: "geometria",
      url: "simulaciones/angulos.html",
      dibujo: "angulos",
      fecha: "2026-11-25"
    },
    {
      nombre: "Lanzamiento de monedas",
      descripcion: "Lanza de 1 a 7 monedas a la vez, hasta 500 veces. Cada resultado queda registrado en una matriz, en orden o agrupado por número de caras. Define una variable aleatoria y construye su función de probabilidad y su función de distribución.",
      temas: ["Cara y sello", "Espacio muestral", "Frecuencia relativa", "Variable aleatoria", "f(x) y F(x)"],
      area: "probabilidad",
      url: "simulaciones/monedas.html",
      dibujo: "monedas",
      fecha: "2026-11-25"
    },
    {
      nombre: "Tabla de Galton",
      descripcion: "Suelta 100, 200, 400, 800 o 1000 bolitas por un tablero de 10 a 14 niveles de clavos y mira cómo se reparten en los casilleros. Compara con la distribución binomial y descubre el triángulo de Pascal en los clavos.",
      temas: ["Azar", "Distribución binomial", "Triángulo de Pascal", "Campana de Gauss"],
      area: "probabilidad",
      url: "simulaciones/galton.html",
      dibujo: "galton",
      fecha: "2026-11-25"
    },
    {
      nombre: "Diagrama de árbol y paseos aleatorios",
      descripcion: "Lanza una moneda o da pasos a la izquierda, derecha, adelante o atrás con probabilidad p. Construye el árbol, marca una posición final para ver todos los caminos que llegan a ella y calcula probabilidades totales y condicionadas.",
      temas: ["Diagrama de árbol", "Paseo aleatorio", "Probabilidad condicionada", "Distribución binomial"],
      area: "probabilidad",
      url: "simulaciones/arbol-paseos.html",
      dibujo: "arbol",
      fecha: "2026-11-26"
    },
    {
      nombre: "Contar con diagramas de árbol",
      descripcion: "Menús, ropa, filas para una foto, podios, letras, claves y helados: arma el árbol de todas las posibilidades, recorre sus caminos y descubre por qué basta multiplicar las opciones de cada etapa.",
      temas: ["Principio multiplicativo", "Diagrama de árbol", "Permutaciones", "Combinaciones"],
      area: "probabilidad",
      url: "simulaciones/combinaciones-arbol.html",
      dibujo: "conteo",
      fecha: "2026-11-26"
    },
    {
      nombre: "Combinatoria",
      descripcion: "Un curso de 20 estudiantes, los libros de una librería o las letras de una palabra: decide si se usan todos los elementos, si se repiten y si importa el orden. Mira los resultados, el cálculo y por qué se usa esa estrategia.",
      temas: ["Permutaciones", "Variaciones", "Combinaciones", "Con repetición"],
      area: "probabilidad",
      url: "simulaciones/combinatoria.html",
      dibujo: "combinatoria",
      fecha: "2026-11-26"
    },
    {
      nombre: "Transformaciones isométricas",
      descripcion: "Traslada, refleja y rota un punto, un segmento, una figura y un velero en el plano cartesiano. Mueve con el mouse el vector, el eje de reflexión o el centro de rotación y observa las coordenadas, la regla y las propiedades que se conservan.",
      temas: ["Traslación", "Reflexión", "Rotación", "Plano cartesiano"],
      area: "geometria",
      url: "simulaciones/isometrias.html",
      dibujo: "isometrias",
      fecha: "2026-11-26"
    },
    {
      nombre: "Teselaciones",
      descripcion: "Embaldosa un piso con triángulos, cuadrados, hexágonos, pentágonos, octógonos y otras baldosas. Descubre por qué los ángulos en cada vértice deben sumar 360° y prueba patrones con dos baldosas.",
      temas: ["Teselaciones", "Ángulos interiores", "Polígonos regulares", "360°"],
      area: "geometria",
      url: "simulaciones/teselaciones.html",
      dibujo: "teselaciones",
      fecha: "2026-11-26"
    },
    {
      nombre: "Figuras semejantes",
      descripcion: "Triángulos, cuadriláteros y polígonos regulares e irregulares: decide si dos figuras son semejantes comparando lados y ángulos, o usa la razón de semejanza para encontrar el valor que falta.",
      temas: ["Semejanza", "Razón de semejanza", "Proporciones", "Ángulos"],
      area: "geometria",
      url: "simulaciones/semejanza.html",
      dibujo: "semejanza",
      fecha: "2026-11-26"
    },
    {
      nombre: "Trigonometría en el triángulo rectángulo",
      descripcion: "Un triángulo rectángulo con lados enteros: elige un ángulo y mira su seno, coseno y tangente con el cateto opuesto, el cateto adyacente y la hipotenusa. Arrastra los vértices sin perder el ángulo recto y compara las razones en triángulos semejantes.",
      temas: ["Seno, coseno y tangente", "Cateto opuesto y adyacente", "Razones recíprocas", "Semejanza"],
      area: "geometria",
      url: "simulaciones/trigonometria.html",
      dibujo: "trigonometria",
      fecha: "2026-11-26"
    },
    {
      nombre: "Relaciones métricas en la circunferencia",
      descripcion: "Ángulos y segmentos en la circunferencia: arrastra los puntos sobre la figura y comprueba cada teorema (inscrito y del centro, semiinscrito, interior, exterior, cuerdas, secantes y tangentes). Incluye problemas para encontrar x.",
      temas: ["Ángulo inscrito y del centro", "Cuerdas y secantes", "Tangentes", "Encontrar x"],
      area: "geometria",
      url: "simulaciones/circunferencia.html",
      dibujo: "circunferencia",
      fecha: "2026-11-26"
    },
    {
      nombre: "Función cuadrática",
      descripcion: "Escribe los valores de a, b y c y grafica la parábola: cortes con los ejes, concavidad, discriminante, vértice y eje de simetría. Si a = 0, se convierte en una función lineal. Después de graficar puedes mostrar la función inversa. El plano se arrastra y tiene zoom.",
      temas: ["Ecuación cuadrática", "Vértice y eje de simetría", "Discriminante", "Función inversa"],
      area: "algebra",
      url: "simulaciones/cuadratica.html",
      dibujo: "cuadratica",
      fecha: "2026-11-26"
    },
    {
      nombre: "Onda en una cuerda (PhET)",
      descripcion: "Simulación de PhET (Universidad de Colorado). Cambia la amplitud, la frecuencia, la tensión y el amortiguamiento, y compara un extremo fijo con uno suelto. Abre en el sitio de PhET.",
      temas: ["Ondas", "Amplitud y frecuencia", "Reflexión"],
      area: "fisica",
      url: "https://phet.colorado.edu/sims/html/wave-on-a-string/latest/wave-on-a-string_es.html",
      dibujo: "phetOnda",
      fecha: "2026-11-26"
    },
    {
      nombre: "Ondas sonoras (PhET)",
      descripcion: "Simulación de PhET. Ajusta la frecuencia y la amplitud de un parlante, observa la onda de presión y la interferencia entre dos fuentes. Abre en el sitio de PhET.",
      temas: ["Sonido", "Frecuencia", "Interferencia"],
      area: "fisica",
      url: "https://phet.colorado.edu/sims/html/sound-waves/latest/sound-waves_es.html",
      dibujo: "phetSonido",
      fecha: "2026-11-26"
    },
    {
      nombre: "Óptica geométrica (PhET)",
      descripcion: "Simulación de PhET. Mueve un objeto frente a una lente o un espejo y observa cómo cambian el tamaño y la posición de la imagen. Abre en el sitio de PhET.",
      temas: ["Luz", "Lentes y espejos", "Formación de imágenes"],
      area: "fisica",
      url: "https://phet.colorado.edu/sims/html/geometric-optics/latest/geometric-optics_es.html",
      dibujo: "phetOptica",
      fecha: "2026-11-26"
    },
    {
      nombre: "El hombre móvil (PhET)",
      descripcion: "Simulación de PhET. Mueve al personaje y observa cómo se construyen los gráficos de posición, velocidad y aceleración. Funciona mejor en el computador y puede tardar en cargar. Abre en el sitio de PhET.",
      temas: ["MRU y MRUA", "Gráficos x-t y v-t", "Velocidad y aceleración"],
      area: "fisica",
      url: "https://phet.colorado.edu/sims/cheerpj/moving-man/latest/moving-man.html?simulation=moving-man&locale=es",
      dibujo: "phetMovil",
      fecha: "2026-11-26"
    },
    {
      nombre: "Fuerzas y movimiento: fundamentos (PhET)",
      descripcion: "Simulación de PhET. Aplica fuerzas a distintos objetos, con y sin roce, y observa la fuerza neta y la aceleración. Abre en el sitio de PhET.",
      temas: ["Fuerza neta", "Leyes de Newton", "Roce"],
      area: "fisica",
      url: "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_es.html",
      dibujo: "phetFuerza",
      fecha: "2026-11-26"
    },
    {
      nombre: "Energía en la pista de patinaje (PhET)",
      descripcion: "Simulación de PhET. Observa cómo se transforman la energía cinética y la potencial de un patinador, con y sin roce. Abre en el sitio de PhET.",
      temas: ["Energía cinética", "Energía potencial", "Conservación de la energía"],
      area: "fisica",
      url: "https://phet.colorado.edu/sims/html/energy-skate-park-basics/latest/energy-skate-park-basics_es.html",
      dibujo: "phetEnergia",
      fecha: "2026-11-26"
    }
    // Para agregar otra simulación: sube su archivo .html a la carpeta "simulaciones"
    // y copia el bloque de arriba (con su coma).
  ],

  /* ---------------------------------------------------------------
     ÓRBITA CURIOSA — investigaciones reales y excéntricas.
     area: "Física" o "Matemáticas" (sirve para el filtro).
     premio: texto del sello; déjalo "" si el artículo no ganó un Ig Nobel.
     imagen: ruta de la foto o gráfico. Si el archivo todavía no existe,
       la tarjeta muestra un recuadro "Espacio para imagen" en su lugar.
       Sube las imágenes a materiales/curiosa/ con estos mismos nombres.
     --------------------------------------------------------------- */
  curiosa: [
    {
      area: "Física",
      titulo: "Spontaneous knotting of an agitated string",
      traduccion: "Anudamiento espontáneo de una cuerda agitada",
      autores: "Dorian M. Raymer y Douglas E. Smith",
      revista: "Proceedings of the National Academy of Sciences (PNAS)",
      anio: 2007,
      premio: "Ig Nobel de Física 2008",
      enlace: "https://doi.org/10.1073/pnas.0611320104",
      doi: "10.1073/pnas.0611320104",
      contexto: "Físicos de la Universidad de California en San Diego. Raymer era estudiante de pregrado cuando partió el proyecto; el laboratorio de Smith estudia moléculas de ADN, que también se anudan solas.",
      resumen: "Metieron una cuerda en una caja que giraba, como ropa en una secadora, y repitieron el experimento más de 3.000 veces. Con cuerdas de menos de 46 cm no se formó ningún nudo. Desde ahí, la probabilidad sube rápido hasta los 1,5 m y luego se estanca cerca del 50 %. Con teoría de nudos identificaron 120 tipos distintos.",
      conexion: "Probabilidad experimental y frecuencia relativa; una función que crece y luego se estabiliza.",
      imagen: "materiales/curiosa/oc01-nudos.svg",
      imagenAlt: "Cuerda anudada después de girar dentro de una caja, junto al diagrama del nudo"
    },
    {
      area: "Física",
      titulo: "Two-, Three-, and Four-Atom Exchange Effects in bcc ³He",
      traduccion: "Efectos de intercambio de dos, tres y cuatro átomos en helio-3 sólido",
      autores: "J. H. Hetherington y F. D. C. Willard",
      revista: "Physical Review Letters, vol. 35",
      anio: 1975,
      premio: "",
      enlace: "https://doi.org/10.1103/PhysRevLett.35.1442",
      doi: "10.1103/PhysRevLett.35.1442",
      contexto: "Jack H. Hetherington era físico de la Universidad Estatal de Míchigan. «F. D. C. Willard» era Chester, su gato siamés: las iniciales vienen de Felis domesticus Chester.",
      resumen: "Es un artículo serio de física cuántica a bajas temperaturas. Hetherington lo escribió a máquina usando «nosotros», pero la revista no aceptaba ese plural con un solo autor. En vez de reescribirlo entero, sumó a su gato como coautor. Así Chester se volvió uno de los pocos animales que firman un artículo científico.",
      conexion: "Cómo se publica la ciencia: autoría, revisión por pares y normas de las revistas.",
      imagen: "materiales/curiosa/oc02-chester.svg",
      imagenAlt: "Gato siamés, en referencia a Chester, coautor del artículo"
    },
    {
      area: "Física",
      titulo: "Splash-free urinals for global sustainability and accessibility: Design through physics and differential equations",
      traduccion: "Urinarios sin salpicaduras: diseño con física y ecuaciones diferenciales",
      autores: "Kaveeshan Thurairajah, Randy C. Hurd, Tadd T. Truscott, Zhao Pan y otros",
      revista: "PNAS Nexus, vol. 4",
      anio: 2025,
      premio: "Ig Nobel de Física 2026",
      enlace: "https://doi.org/10.1093/pnasnexus/pgaf087",
      doi: "10.1093/pnasnexus/pgaf087",
      contexto: "Equipo liderado desde la Universidad de Waterloo (Canadá), con ingenieros de Weber State (EE. UU.) y KAUST (Arabia Saudita). La idea nació como broma de laboratorio en 2012, y a la ceremonia en Zúrich llegaron con impermeables amarillos.",
      resumen: "Las salpicaduras dependen del ángulo con que el chorro choca contra la pared. Resolviendo una ecuación diferencial obtuvieron superficies donde ese ángulo es siempre pequeño. Su mejor diseño, «Nautilus», sigue una espiral logarítmica, la misma curva de la concha del nautilo, y redujo las salpicaduras en cerca de un 98 % comparado con un urinario común.",
      conexion: "Ecuaciones diferenciales, ángulos de incidencia y la espiral logarítmica.",
      imagen: "materiales/curiosa/oc03-nautilus.svg",
      imagenAlt: "Prototipo del urinario Nautilus, con forma de espiral"
    },
    {
      area: "Física",
      titulo: "Phase behavior of Cacio e Pepe sauce",
      traduccion: "Comportamiento de fases de la salsa cacio e pepe",
      autores: "G. Bartolucci, D. M. Busiello, M. Ciarchi, A. Corticelli, I. Di Terlizzi, F. Olmeda, D. Revignas y V. M. Schimmenti",
      revista: "Physics of Fluids, vol. 37",
      anio: 2025,
      premio: "Ig Nobel de Física 2025",
      enlace: "https://doi.org/10.1063/5.0255841",
      doi: "10.1063/5.0255841",
      contexto: "Ocho físicos italianos que investigan en distintos centros de Europa. Querían cocinar la receta para muchos amigos sin que fallara; hicieron los experimentos los fines de semana, en una cocina y pagando ellos mismos los ingredientes.",
      resumen: "La salsa de queso pecorino se arruina al calentarse: las proteínas se agrupan y forman grumos, lo que llamaron la «fase mozzarella». Midieron cuándo ocurre según la temperatura y la cantidad de almidón. Con menos de 1 % de almidón (respecto de la masa del queso) aparecen grumos; su receta usa entre 2 y 3 %.",
      conexion: "Porcentajes, diagramas de fase y control de variables en un experimento.",
      imagen: "materiales/curiosa/oc04-cacio.svg",
      imagenAlt: "Plato de pasta cacio e pepe junto a muestras de salsa con y sin grumos"
    },
    {
      area: "Física",
      titulo: "How do wombats make cubed poo?",
      traduccion: "¿Cómo hacen los wombats caca en forma de cubo?",
      autores: "Patricia J. Yang, Miles Chan, Scott Carver y David L. Hu",
      revista: "71.ª reunión de la División de Dinámica de Fluidos de la APS (resumen de congreso)",
      anio: 2018,
      premio: "Ig Nobel de Física 2019",
      enlace: "https://archive.aps.org/dfd/2018/e19/1",
      doi: "",
      contexto: "Ingenieros del Instituto Tecnológico de Georgia (EE. UU.) y un ecólogo de la Universidad de Tasmania (Australia). Carver dio con los cubos al disecar wombats atropellados mientras estudiaba una enfermedad de la piel. El trabajo completo se publicó en 2021 en la revista Soft Matter.",
      resumen: "El wombat es el único animal conocido que hace caca en cubos, de unos 2 cm. No se debe a la forma del ano: los cubos se forman dentro del intestino, cuya pared tiene franjas más rígidas y otras más elásticas. Al contraerse, las zonas rígidas marcan las aristas. Los wombats usan esos cubos para marcar territorio sobre rocas y troncos.",
      conexion: "Geometría de prismas, elasticidad y modelos matemáticos de un fenómeno biológico.",
      imagen: "materiales/curiosa/oc05-wombat.svg",
      imagenAlt: "Wombat junto a sus excrementos con forma de cubo"
    },
    {
      area: "Física",
      titulo: "Pressures produced when penguins pooh — calculations on avian defaecation",
      traduccion: "Presiones que producen los pingüinos al defecar: cálculos sobre la defecación de las aves",
      autores: "Victor Benno Meyer-Rochow y Jozsef Gal",
      revista: "Polar Biology, vol. 27",
      anio: 2003,
      premio: "Ig Nobel de Dinámica de Fluidos 2005",
      enlace: "https://doi.org/10.1007/s00300-003-0563-3",
      doi: "10.1007/s00300-003-0563-3",
      contexto: "Biólogos de la Universidad Internacional de Bremen (Alemania) y la Universidad Eötvös Loránd (Hungría). En los agradecimientos del artículo aparece el Programa Antártico Chileno (INACH).",
      resumen: "Los pingüinos de barbijo y de Adelia disparan sus excrementos lejos del nido para no ensuciarlo. A partir de cuán lejos llegan, a qué altura salen y qué tan viscosos son, calcularon la presión necesaria: entre 10 y 60 kPa. Para comparar, la presión sistólica de una persona ronda los 16 kPa.",
      conexion: "Lanzamiento horizontal, presión y conversión de unidades (kPa y mmHg).",
      imagen: "materiales/curiosa/oc06-pinguino.svg",
      imagenAlt: "Diagrama de un pingüino y la trayectoria de sus excrementos"
    },
    {
      area: "Matemáticas",
      titulo: "An application of Poincaré's recurrence theorem to academic administration",
      traduccion: "Una aplicación del teorema de recurrencia de Poincaré a la administración académica",
      autores: "Kenneth R. Meyer",
      revista: "The American Mathematical Monthly, vol. 88, n.º 1, págs. 32-33",
      anio: 1981,
      premio: "",
      enlace: "https://www.jstor.org/action/doBasicSearch?Query=%22Poincare%27s+Recurrence+Theorem+to+Academic+Administration%22",
      doi: "",
      contexto: "Matemático de la Universidad de Cincinnati, especialista en sistemas dinámicos. La nota tiene solo dos páginas y es una broma escrita con todo el rigor de un artículo de matemáticas.",
      resumen: "El teorema de Poincaré dice que ciertos sistemas cerrados vuelven, tarde o temprano, a quedar muy cerca de su estado inicial. El autor trata la administración de una universidad como uno de esos sistemas y concluye, con humor, que tras cualquier reforma todo terminará volviendo a ser como antes.",
      conexion: "Fenómenos que se repiten, sucesiones periódicas y la idea de modelar con matemática.",
      imagen: "materiales/curiosa/oc07-poincare.svg",
      imagenAlt: "Diagrama de una órbita que regresa cerca de su punto de partida"
    },
    {
      area: "Matemáticas",
      titulo: "The Peter principle revisited: A computational study",
      traduccion: "El principio de Peter revisado: un estudio computacional",
      autores: "Alessandro Pluchino, Andrea Rapisarda y Cesare Garofalo",
      revista: "Physica A: Statistical Mechanics and its Applications, vol. 389",
      anio: 2010,
      premio: "Ig Nobel de Administración 2010",
      enlace: "https://doi.org/10.1016/j.physa.2009.09.045",
      doi: "10.1016/j.physa.2009.09.045",
      contexto: "Investigadores de la Universidad de Catania (Italia). Usaron herramientas de la física estadística para simular organizaciones jerárquicas con muchos empleados.",
      resumen: "El principio de Peter dice que cada persona asciende hasta llegar a un puesto en el que es incompetente. Simularon empresas con distintas reglas de ascenso. Si el principio se cumple, ascender siempre al mejor baja la eficiencia, y elegir al azar, o alternar entre el mejor y el peor, da mejores resultados.",
      conexion: "Simulación, azar y comparación de estrategias con datos.",
      imagen: "materiales/curiosa/oc08-peter.svg",
      imagenAlt: "Gráfico de la eficiencia de una organización según la regla de ascenso"
    },
    {
      area: "Matemáticas",
      titulo: "Are cows more likely to lie down the longer they stand?",
      traduccion: "¿Es más probable que una vaca se eche mientras más tiempo lleva de pie?",
      autores: "Bert J. Tolkamp, Marie J. Haskell, Fritha M. Langford, David J. Roberts y Colin A. Morgan",
      revista: "Applied Animal Behaviour Science, vol. 124",
      anio: 2010,
      premio: "Ig Nobel de Probabilidad 2013",
      enlace: "https://doi.org/10.1016/j.applanim.2010.02.004",
      doi: "10.1016/j.applanim.2010.02.004",
      contexto: "Investigadores del Scotland's Rural College (Escocia). Pusieron sensores en las patas de las vacas y registraron miles de veces en que se echaban y se paraban, para poder detectar a tiempo a los animales enfermos.",
      resumen: "Mientras más tiempo lleva echada una vaca, más probable es que se pare pronto: tiene hambre y solo puede comer de pie. Lo contrario no se cumple. Una vaca que lleva seis horas de pie tiene la misma probabilidad de echarse en los próximos 15 minutos que una que lleva solo una hora. Es un proceso «sin memoria».",
      conexion: "Probabilidad condicional y sucesos que no dependen de lo que ocurrió antes.",
      imagen: "materiales/curiosa/oc09-vacas.svg",
      imagenAlt: "Vacas echadas y de pie en un potrero"
    },
    {
      area: "Matemáticas",
      titulo: "How often should you beat your kids?",
      traduccion: "¿Con qué frecuencia deberías ganarles a tus hijos?",
      autores: "Don Zagier",
      revista: "Mathematics Magazine, vol. 63, n.º 2, págs. 89-92",
      anio: 1990,
      premio: "",
      enlace: "https://www.jstor.org/stable/2691064",
      doi: "",
      contexto: "Matemático estadounidense, reconocido en teoría de números; en ese momento trabajaba en la Universidad de Maryland. En inglés, «beat» significa tanto «pegar» como «ganar»: el título es un doble sentido a propósito.",
      resumen: "Se juega con un mazo mitad rojo y mitad negro: antes de dar vuelta cada carta, hay que adivinar su color. Si siempre apuestas por el color que más queda en el mazo, le ganas a un niño que adivina al azar cerca del 85,4 % de las veces. Como eso es casi 6/7, el autor concluye que hay que ganarles «todos los días, menos el domingo».",
      conexion: "Probabilidad, estrategias óptimas y la fracción 6/7 ≈ 0,857.",
      imagen: "materiales/curiosa/oc10-cartas.svg",
      imagenAlt: "Mazo de cartas rojas y negras sobre una mesa"
    }
  ],

  /* ---------------------------------------------------------------
     OBSERVATORIO (difusión científica) — artículos y videos de interés general.
     tipo: "articulo" o "video"
     categoria: agrupa las tarjetas por tema (en el orden en que aparecen aquí).
     Videos: pega el enlace normal del video (youtube.com/watch?v=… o youtu.be/…).
     La miniatura se toma sola desde YouTube; "miniatura" es opcional.
     fuente: canal o autor; aparece como crédito en la tarjeta.
     --------------------------------------------------------------- */
  difusion: [
    // —— Desafíos para resolver ——
    { tipo: "video", categoria: "Desafíos para resolver", titulo: "El enigma del examen de admisión: ¿qué hace fallar al 90 %?", fuente: "Academia Internet", duracion: "7:37", url: "https://www.youtube.com/watch?v=Bul2Jhg3pkk", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v02.jpg", descripcion: "Un problema geométrico para calcular el valor de x. Intenta resolverlo antes de ver la solución." },
    { tipo: "video", categoria: "Desafíos para resolver", titulo: "Cómo calcular raíces cuadradas sin calculadora", fuente: "Mates Mike", duracion: "8:11", url: "https://www.youtube.com/watch?v=sUyJnT3PbHo", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v03.jpg", descripcion: "Un truco para estimar raíces cuadradas de cabeza." },
    { tipo: "video", categoria: "Desafíos para resolver", titulo: "El problema de Monty Hall", fuente: "Rho y Lambda", duracion: "3:46", url: "https://www.youtube.com/watch?v=mqLBFkzz5u8", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v11.jpg", descripcion: "El famoso dilema de las tres puertas: ¿conviene cambiar de puerta?" },
    { tipo: "video", categoria: "Desafíos para resolver", titulo: "¿Puedes calcular el área sombreada?", fuente: "Academia Internet", duracion: "3:01", url: "https://www.youtube.com/watch?v=udou5JhFJ_E", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v17.jpg", descripcion: "Un problema de áreas con círculos, especial para el Día de π." },
    { tipo: "video", categoria: "Desafíos para resolver", titulo: "¿Qué número es mayor: 222³³³ o 333²²²?", fuente: "Academia Internet", duracion: "7:02", url: "https://www.youtube.com/watch?v=_U2SMP115xA", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v18.jpg", descripcion: "Compara dos potencias enormes sin usar calculadora." },
    { tipo: "video", categoria: "Desafíos para resolver", titulo: "¿Cuál es el área? Un problema de Singapur", fuente: "MindYourDecisions", duracion: "3:15", url: "https://www.youtube.com/watch?v=TOf35SRT1A4", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v19.jpg", descripcion: "Un problema de áreas con círculos inscritos en un cuadrado. Video en inglés." },
    { tipo: "video", categoria: "Desafíos para resolver", titulo: "¿Puedes resolver este problema turco de secundaria?", fuente: "Academia Internet", duracion: "4:08", url: "https://www.youtube.com/watch?v=aiDtgEjFdio", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v24.jpg", descripcion: "Un problema de pendientes tomado de un examen en Turquía." },
    // —— Curiosidades matemáticas ——
    { tipo: "video", categoria: "Curiosidades matemáticas", titulo: "Teoremas matemáticos aplicados en el día a día", fuente: "Pablo Molinari", duracion: "15:27", url: "https://www.youtube.com/watch?v=mPWNtwpLWRc", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v04.jpg", descripcion: "Dónde aparecen Pitágoras y otros teoremas fuera de la sala de clases." },
    { tipo: "video", categoria: "Curiosidades matemáticas", titulo: "Demostrar que 1 + 1 = 3", fuente: "Academia Internet", duracion: "0:51", url: "https://www.youtube.com/watch?v=t5tOPw0ApqI", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v09.jpg", descripcion: "Una «demostración» con un error escondido. ¿Puedes encontrarlo?" },
    { tipo: "video", categoria: "Curiosidades matemáticas", titulo: "¿Cuál es el número más grande que puedes pensar?", fuente: "Mates Mike", duracion: "12:39", url: "https://www.youtube.com/watch?v=De4s6cW4WE8", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v12.jpg", descripcion: "Números tan grandes que no caben en el universo." },
    { tipo: "video", categoria: "Curiosidades matemáticas", titulo: "¿Cómo funciona JPEG? Las matemáticas de tus fotos", fuente: "Derivando", duracion: "7:23", url: "https://www.youtube.com/watch?v=_OF3LKJkYC8", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v13.jpg", descripcion: "La matemática que comprime las imágenes que compartes en redes sociales." },
    { tipo: "video", categoria: "Curiosidades matemáticas", titulo: "¿Para qué sirve el número π?", fuente: "BBC Mundo", duracion: "5:03", url: "https://www.youtube.com/watch?v=JGg3BXeb_Gc", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v22.jpg", descripcion: "Dónde se usa π y por qué sus decimales no terminan nunca." },
    { tipo: "video", categoria: "Curiosidades matemáticas", titulo: "La incógnita de más de 2300 años de los números primos", fuente: "BBC Mundo", duracion: "4:22", url: "https://www.youtube.com/watch?v=GYXLIfiL6zs", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v23.jpg", descripcion: "Lo que aún no sabemos sobre los números primos." },
    { tipo: "video", categoria: "Curiosidades matemáticas", titulo: "¿Cuánto es cero elevado a cero?", fuente: "Derivando", duracion: "4:38", url: "https://www.youtube.com/watch?v=lqBXU-9Y3kU", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v25.jpg", descripcion: "Una pregunta con más debate del que parece." },
    // —— Historia de las matemáticas ——
    { tipo: "video", categoria: "Historia de las matemáticas", titulo: "El mapa de las matemáticas", fuente: "Domain of Science", duracion: "11:06", url: "https://www.youtube.com/watch?v=OmJ-4B-mS-Y", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v05.jpg", descripcion: "Un recorrido visual por todas las ramas de la matemática y cómo se conectan. Video en inglés." },
    { tipo: "video", categoria: "Historia de las matemáticas", titulo: "El curioso origen de los 360 grados del círculo", fuente: "Lemnismath", duracion: "10:41", url: "https://www.youtube.com/watch?v=Fyt2-7UytHU", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v06.jpg", descripcion: "Por qué un círculo tiene 360° y qué tiene que ver la base 60." },
    { tipo: "video", categoria: "Historia de las matemáticas", titulo: "El misterio matemático de las palabras nueve y nuevo", fuente: "Lemnismath", duracion: "10:20", url: "https://www.youtube.com/watch?v=hpVK9wHPybU", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v14.jpg", descripcion: "Por qué se parecen tanto estas dos palabras en muchos idiomas." },
    { tipo: "video", categoria: "Historia de las matemáticas", titulo: "El primer número de la historia es más raro de lo que crees", fuente: "Lemnismath", duracion: "4:28", url: "https://www.youtube.com/watch?v=vi0QypYdelw", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v15.jpg", descripcion: "Los primeros registros de conteo de la humanidad." },
    { tipo: "video", categoria: "Historia de las matemáticas", titulo: "¿Quién inventó los números?", fuente: "CuriosaMente", duracion: "6:09", url: "https://www.youtube.com/watch?v=2GzNRY2iYNg", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v16.jpg", descripcion: "Breve historia de los sistemas de numeración." },
    { tipo: "video", categoria: "Historia de las matemáticas", titulo: "Cómo nació el cero y su larga batalla para convertirse en número", fuente: "BBC Mundo", duracion: "5:21", url: "https://www.youtube.com/watch?v=KD1_rWvZnzg", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v20.jpg", descripcion: "La historia del cero, desde Babilonia y la India hasta hoy." },
    // —— Ciencia ——
    { tipo: "video", categoria: "Ciencia", titulo: "Un aspecto curioso del principio de Arquímedes", fuente: "The Action Lab en Español", duracion: "7:01", url: "https://www.youtube.com/watch?v=JM2s08gNork", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v07.jpg", descripcion: "Un experimento con balanzas y agua que pone a prueba la flotación." },
    { tipo: "video", categoria: "Ciencia", titulo: "Qué son las ondas gravitacionales que predijo Einstein", fuente: "BBC Mundo", duracion: "5:33", url: "https://www.youtube.com/watch?v=0fHkEolNWFc", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v21.jpg", descripcion: "Qué son y cómo se confirmaron cien años después de ser predichas." },
    // —— Física (videos del sitio profe-fernando.weebly.com) ——
    { tipo: "video", categoria: "Física: ondas y sonido", titulo: "Ondas longitudinales y transversales", fuente: "Sol Badguy", url: "https://www.youtube.com/watch?v=-_PMqqEnr7E", fecha: "2026-11-26", descripcion: "Diferencia entre las ondas en que el medio vibra en la misma dirección de la propagación y aquellas en que vibra perpendicular a ella." },
    { tipo: "video", categoria: "Física: ondas y sonido", titulo: "Experimentos con cubeta de ondas", fuente: "Lavoisier2001", url: "https://www.youtube.com/watch?v=3-tymln0b1U", fecha: "2026-11-26", descripcion: "Reflexión, refracción, difracción e interferencia observadas en ondas sobre el agua." },
    { tipo: "video", categoria: "Física: ondas y sonido", titulo: "Las ondas: características", fuente: "merryxstopy", url: "https://www.youtube.com/watch?v=jzQSJsjtrAk", fecha: "2026-11-26", descripcion: "Amplitud, longitud de onda, periodo y frecuencia explicados con ejemplos." },
    { tipo: "video", categoria: "Física: ondas y sonido", titulo: "Taller: ondas, sonido y música", fuente: "Parque de las Ciencias Granada", url: "https://www.youtube.com/watch?v=NU9aeHLmD-Q", fecha: "2026-11-26", descripcion: "Un taller que relaciona las ondas sonoras con los instrumentos musicales." },
    { tipo: "video", categoria: "Física: ondas y sonido", titulo: "Tubo de Rubens: ver el sonido con fuego", fuente: "Manuel Ramírez Panatt", url: "https://www.youtube.com/watch?v=yo9j773CCu8", fecha: "2026-11-26", descripcion: "Las llamas de un tubo con gas muestran las ondas estacionarias que produce un sonido." },
    { tipo: "video", categoria: "Física: ondas y sonido", titulo: "Experimento de resonancia: frecuencia y sonido", fuente: "Arturoblcvs", url: "https://www.youtube.com/watch?v=jBpJTB1kvmw", fecha: "2026-11-26", descripcion: "Una placa que vibra con distintas frecuencias forma figuras con la arena que tiene encima." },
    { tipo: "video", categoria: "Física: ondas y sonido", titulo: "Cómo ver tu voz", fuente: "ExpCaseros", url: "https://www.youtube.com/watch?v=6kmRmQF7erw", fecha: "2026-11-26", descripcion: "Un experimento casero para ver las vibraciones que produce la voz." },
    { tipo: "video", categoria: "Física: la Tierra y el universo", titulo: "Movimientos de la Tierra y sus consecuencias", fuente: "efi-ciencia red", url: "https://www.youtube.com/watch?v=QL3ZlE3JCJI", fecha: "2026-11-26", descripcion: "Rotación, traslación, precesión y nutación, y lo que provocan: el día, la noche y las estaciones." },
    { tipo: "video", categoria: "Física: la Tierra y el universo", titulo: "Las fases de la Luna", fuente: "GEOenciclopedia", url: "https://www.youtube.com/watch?v=sdAt_VtXClg", fecha: "2026-11-26", descripcion: "Por qué la Luna cambia de aspecto a lo largo del mes." },
    { tipo: "video", categoria: "Física: la Tierra y el universo", titulo: "¿Por qué solo vemos una cara de la Luna?", fuente: "El Robot de Platón", url: "https://www.youtube.com/watch?v=1oTiIx16MUI", fecha: "2026-11-26", descripcion: "La rotación sincrónica de la Luna explicada paso a paso." },
    { tipo: "video", categoria: "Física: la Tierra y el universo", titulo: "Tipos de eclipses", fuente: "cielosdespejados", url: "https://www.youtube.com/watch?v=fqCbgSyg7RY", fecha: "2026-11-26", descripcion: "Eclipses de Sol y de Luna: cómo y cuándo se producen." },
    { tipo: "video", categoria: "Física: la Tierra y el universo", titulo: "Planetas habitables comparados con la Tierra", fuente: "CAMENGAT", url: "https://www.youtube.com/watch?v=CERzZYdnEqg", fecha: "2026-11-26", descripcion: "Exoplanetas ubicados en la zona de habitabilidad de sus estrellas." },
    { tipo: "video", categoria: "Física: movimiento y fuerza", titulo: "MRU y MRUA", fuente: "Atanael Varela López", url: "https://www.youtube.com/watch?v=xQk_Dpuc0NE", fecha: "2026-11-26", descripcion: "Los dos tipos de movimiento rectilíneo y sus diferencias." },
    { tipo: "video", categoria: "Física: movimiento y fuerza", titulo: "Las leyes de Newton", fuente: "FECYT ciencia", url: "https://www.youtube.com/watch?v=1jw4dw6iXkQ", fecha: "2026-11-26", descripcion: "Las tres leyes de Newton con ejemplos cotidianos." },
    { tipo: "video", categoria: "Ciencia", titulo: "CERN, la ciencia que enorgullece a Europa", fuente: "El Futuro Es Apasionante de Vodafone", url: "https://www.youtube.com/watch?v=yyCbvWLtoZw", fecha: "2026-11-26", descripcion: "Qué es el Gran Colisionador de Hadrones y qué estudia la física de partículas." },
    { tipo: "video", categoria: "Ciencia", titulo: "¿Qué es el bosón de Higgs?", fuente: "Instituto de Física Teórica IFT", url: "https://www.youtube.com/watch?v=gmpvP4x3tI8", fecha: "2026-11-26", descripcion: "La partícula que explica por qué otras partículas tienen masa." },
    // —— Repaso y orientación ——
    { tipo: "video", categoria: "Repaso y orientación", titulo: "Qué son las medidas de posición y sus tipos", fuente: "unProfesor", duracion: "17:16", url: "https://www.youtube.com/watch?v=QggfcNEJYb8", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v01.jpg", descripcion: "Cuartiles, deciles y percentiles explicados paso a paso." },
    { tipo: "video", categoria: "Repaso y orientación", titulo: "El NEM y el Ranking explicados fácil", fuente: "Preu Cpech", duracion: "5:40", url: "https://www.youtube.com/watch?v=EAjvye10XEY", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v08.jpg", descripcion: "Cómo influyen tus notas de enseñanza media en la postulación a la universidad." },
    { tipo: "video", categoria: "Repaso y orientación", titulo: "Cómo armar un prisma pentagonal paso a paso", fuente: "ElProfeVenezolano", duracion: "3:27", url: "https://www.youtube.com/watch?v=pLXPPwuQ6dw", fecha: "2026-11-08", miniatura: "materiales/miniaturas/v10.jpg", descripcion: "Construcción de la red de un prisma pentagonal." },
    // —— Lecturas ——
    { tipo: "articulo", categoria: "Lecturas", titulo: "El número π", fuente: "Wikipedia", url: "https://es.wikipedia.org/wiki/N%C3%BAmero_%CF%80", fecha: "2026-11-07", descripcion: "Historia y curiosidades de una de las constantes más famosas." },
    { tipo: "articulo", categoria: "Lecturas", titulo: "Simulaciones interactivas PhET", fuente: "Universidad de Colorado", url: "https://phet.colorado.edu/es/", fecha: "2026-11-05", descripcion: "Cientos de simulaciones gratuitas de física y matemáticas." }
  ]
};
