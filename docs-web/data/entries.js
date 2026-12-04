/* ============================================================================
 * Explorador Espacial — Base de datos técnica de definiciones y fórmulas
 * ============================================================================
 * Archivo plano compatible con apertura directa vía file:// (sin fetch/CORS)
 * y servidor HTTP local. Expone window.EXPLORADOR_DOCS.
 *
 * Política estricta: TOLERANCIA CERO A INVENTOS.
 * - Cada definición, fórmula, constante y tabla proviene exclusivamente de:
 *   1) Simulador Espacial Realista en Godot.md (incluyendo [image1]..[image81])
 *   2) INFORME_VIABILIDAD_Y_ROADMAP.md
 * - Donde un concepto figura en la documentación sin fórmula o dato verificado,
 *   se incluye el bloque oficial de pendiente sin rellenar datos de memoria.
 * ========================================================================== */

window.EXPLORADOR_DOCS = {
  meta: {
    project: "Explorador Espacial",
    subtitle: "Manual técnico de definiciones, ecuaciones y parámetros verificados",
    pendingMessage:
      "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente.",
    verifiedFormulaPngsCount: 74,
    verifiedDiagramPngsCount: 7,
    sources: [
      "Simulador Espacial Realista en Godot.md",
      "INFORME_VIABILIDAD_Y_ROADMAP.md"
    ]
  },

  categories: [
    {
      id: "arquitectura",
      name: "Arquitectura, Precisión y Terreno",
      shortName: "Arquitectura y Terreno",
      description:
        "Precisión IEEE-754, origen flotante Krakensbane, Jolt Physics, cuerpos compuestos por Steiner, terreno esférico y sombreado polar."
    },
    {
      id: "propulsion",
      name: "Propulsión, Tsiolkovski y Etapas",
      shortName: "Propulsión y Etapas",
      description:
        "Empuje en toberas de De Laval, impulso específico, criterio de Summerfield, ecuación del cohete, propelentes y ciclos de motor."
    },
    {
      id: "aerodinamica",
      name: "Atmósfera, Aerodinámica y Reentrada",
      shortName: "Atmósfera y Reentrada",
      description:
        "Atmósfera estándar 1976, presión dinámica Max-Q, arrastre transónico, estabilidad de Barrowman, control de actitud y calentamiento Sutton-Graves."
    },
    {
      id: "orbital",
      name: "Mecánica Orbital, Integración y Escala",
      shortName: "Mecánica Orbital y Escala",
      description:
        "Cónicas parcheadas, Esfera de Influencia, vis-viva, propagación kepleriana y por variables universales, integradores numéricos y calibración 1:5."
    },
    {
      id: "materiales",
      name: "Materiales Estructurales y TPS",
      shortName: "Materiales y TPS",
      description:
        "Aleaciones criogénicas, resistencia específica, incompatibilidades químicas y sistemas de protección térmica para reentrada."
    },
    {
      id: "lunar",
      name: "Entorno Lunar, ISRU y Soporte Vital",
      shortName: "Base Lunar, ISRU y ECLSS",
      description:
        "Régimen térmico polar, densidad del regolito, radiación GCR/SPE, energía nocturna, cadenas industriales ISRU y balances NASA BVAD."
    }
  ],

  entries: [
    /* ========================================================================
     * 1. ARQUITECTURA, PRECISIÓN Y TERRENO
     * ====================================================================== */
    {
      id: "ulp-float32-float64",
      category: "arquitectura",
      chapter: "cap1-2",
      status: "verificado",
      title: "Precisión IEEE-754 (float32 vs. float64) y paso mínimo ULP",
      symbolLatex: "\\text{ULP}(\\text{float32}) \\text{ vs. } \\text{float64}",
      tags: ["ULP", "float32", "float64", "IEEE-754", "65.536 m", "precisión", "jitter", "tunneling"],
      definition:
        "En compilaciones oficiales de Godot 4, Vector3, Transform3D y la GPU operan en coma flotante IEEE-754 de precisión simple (float32), que representa enteros exactos solo entre $-16.777.216$ y $+16.777.216$ (aunque el escalar float de GDScript sea de 64 bits). El salto mínimo representable entre coordenadas consecutivas (Unit in the Last Place o ULP) crece exponencialmente con la distancia al origen: al cruzar el límite oficial recomendado de Godot ($65.536\\text{ m}$), el ULP pasa de $3{,}9\\text{ mm}$ a $7{,}81\\text{ mm}$. En doble precisión (float64, 53 bits de mantisa), el paso mínimo permanece en escala nanométrica en la Tierra y submicrométrica en la Luna.",
      formulas: [],
      variables: [
        { symbol: "\\text{ULP}", meaning: "Salto mínimo representable entre dos coordenadas consecutivas (Unit in the Last Place)", unit: "m / mm / µm / nm" },
        { symbol: "\\text{float32}", meaning: "Coma flotante IEEE-754 de 32 bits usada por Vector3, Transform3D y shaders GPU", unit: "Enteros exactos: ±16.777.216" },
        { symbol: "\\text{float64}", meaning: "Coma flotante IEEE-754 de 64 bits (53 bits de mantisa) usada en SimCore", unit: "Doble precisión" }
      ],
      tables: [
        {
          title: "Paso mínimo representable (ULP) según distancia al origen",
          headers: ["Distancia al origen", "Referencia", "ULP en float32", "ULP en float64"],
          rows: [
            ["1 km", "Plataforma de lanzamiento", "61,0 µm", "0,11 pm"],
            ["65,5 km (65.536 m)", "Límite recomendado Godot 32-bit", "7,81 mm", "14,6 pm"],
            ["400 km", "Órbita ISS", "31,3 mm", "58,2 pm"],
            ["6.371 km", "Radio terrestre", "0,50 m", "0,93 nm"],
            ["6.771 km", "Radio LEO", "0,50 m", "0,93 nm"],
            ["384.400 km", "Distancia a la Luna", "32,0 m", "59,6 nm"],
            ["1 UA", "Distancia Tierra–Sol", "16,4 km", "30,5 µm"]
          ]
        }
      ],
      pending: [],
      grounded:
        "Si ponés el sistema Tierra–Luna directo en el mundo 3D estándar de Godot sin origen flotante, en la superficie terrestre el cohete «salta» en escalones de medio metro y en la Luna en bloques de 32 metros: aterrizar o acoplar sería imposible y Jolt generaría colisiones fantasma y fuerzas espurias. Además, recompilar Godot con precision=double no arregla los shaders de GPU (siguen en 32 bits), duplica la memoria de vectores y reduce a la mitad el rendimiento SIMD. Por eso todo el núcleo orbital y espacial de Explorador Espacial vive en double de 64 bits en SimCore (C#) y la escena local se mantiene dentro de la zona segura de Jolt (< 2–4 km del origen).",
      sources: [
        "Simulador Espacial Realista en Godot.md · § El muro de la precisión flotante y el origen flotante híbrido (gráfico [image1])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.1 Base aeroespacial verificada matemáticamente"
      ],
      related: ["krakensbane-scaled-space", "cubo-esferificado-lod"]
    },

    {
      id: "krakensbane-scaled-space",
      category: "arquitectura",
      chapter: "cap1-2",
      status: "verificado",
      title: "Origen Flotante Híbrido (Krakensbane), Espacio Escalado y Modos Jolt",
      symbolLatex: "\\text{Jolt Local + Krakensbane} \\longleftrightarrow \\text{On-Rails}",
      tags: ["Krakensbane", "Scaled Space", "Jolt", "Reverse-Z", "max_linear_velocity", "OrbitalState", "SurfaceState", "Viewport"],
      definition:
        "Patrón arquitectónico que almacena posiciones y velocidades absolutas en 64 bits dentro de SimCore (C# puro net8.0) y proyecta cada fotograma las posiciones relativas a la nave activa en 32 bits hacia la escena local 1:1 de Godot, rebasando el origen al superar un radio seguro (~2–5 km) y manteniendo la velocidad local de la nave cerca de $0\\text{ m/s}$. El motor físico opera exactamente en 2 modos: Jolt Local + Krakensbane y On-Rails (activado con aceleración temporal $\\ge 5\\times$ sin empuje, o para etapas descartadas/naves a $> 2\\text{ km}$ o $> 400\\text{ m/s}$ relativos). Para mostrar planetas y órbitas distantes se usa Espacio Escalado sobre un Viewport Único Forward+ con Reverse-Z (planetas escalados a $10\\text{–}50\\text{ km}$ relativos a cámara), evitando duplicar buffers en GPU de 6 GB VRAM.",
      formulas: [],
      variables: [],
      tables: [
        {
          title: "Reglas operativas y arquitectura de Jolt Physics en Explorador Espacial",
          headers: ["Componente / Regla", "Especificación verificada", "Motivo técnico en el proyecto"],
          rows: [
            ["Zona de rebase Krakensbane", "Radio seguro ~2–5 km (óptimo Jolt ~2 km); nave activa cerca de 0 m/s locales", "Mantiene la escena local dentro del margen preciso de float32 y Jolt"],
            ["Rango nominal Jolt", "Dinámicos 0,1–10 m (estáticos ≤ 2.000 m), gravedad local 0–10 m/s²", "Mantener estabilidad numérica y rendimiento de GJK/EPA y CCD"],
            ["Límite de velocidad Jolt", "Subir max_linear_velocity de 500 m/s a 2.500–5.000 m/s", "El tope de 500 m/s frena artificialmente etapas descartadas en vuelo supersónico y hace que alcancen a la nave"],
            ["Solver y colisionadores", "velocity_iterations = 8, position_iterations = 4; prohibido escalado no uniforme; can_sleep = false en vuelo", "Evita fallos de Jolt en tanques de tamaño variable (ajustar radio/altura en Shape3D)"],
            ["Uniones móviles", "AnimatableBody3D o RigidBody3D en FREEZE_MODE_KINEMATIC", "Mover un StaticBody3D unido a Joint3D provoca atravesamiento de colisiones"],
            ["Alunizaje y persistencia JSON v1", "Grounded_Clamped a v < 0,2 m/s; separar OrbitalState de SurfaceState (bodyId, lat, lon, altAboveTerrain, localRotation)", "Guardar una nave posada como vector orbital (r, v) provoca deriva o entierro al rotar el planeta o cambiar LOD"]
          ]
        }
      ],
      pending: [],
      grounded:
        "Es la columna vertebral de GodotGame: permite que un cohete vuele a miles de metros por segundo sin desarmarse por errores de redondeo, que al separar una etapa en pleno ascenso supersónico no te vuelva a chocar desde atrás por el freno de 500 m/s de Jolt, y que una base o nave estacionada en la Luna no aparezca hundida bajo el terreno al cargar la partida. Además, arrancar con un único Viewport Forward+ y Reverse-Z ahorra VRAM en una RTX 3050 de 6 GB y conserva iluminación natural (Earthshine) sobre el casco.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § El muro de la precisión flotante, § Jolt Physics ([image2])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.4, § 2.2.7, § 2.2.8 y § 3 Arquitectura Técnica Definitiva"
      ],
      related: ["ulp-float32-float64", "steiner-inercia-compuesta", "patched-conics-soi"]
    },

    {
      id: "steiner-inercia-compuesta",
      category: "arquitectura",
      chapter: "cap1-2",
      status: "verificado",
      title: "Masa, Centro de Masa e Inercia Compuesta (Teorema de Steiner y Pivote CoM)",
      symbolLatex: "M,\\; \\mathbf{r}_{\\text{CM}},\\; I_x,\\; \\Delta\\mathbf{v}",
      tags: ["Steiner", "ejes paralelos", "inercia", "centro de masa", "RigidBody3D", "wobble", "CoM", "pivote"],
      definition:
        "Para eliminar el bamboleo destructivo (wobble) de cadenas de uniones físicas, cada cohete conectado se ensambla como un único RigidBody3D compuesto con CENTER_OF_MASS_MODE_CUSTOM. A medida que se consume el propelente (85–93 % de la masa de la etapa), SimCore recalcula la masa total $M$, el centro de masa $\\mathbf{r}_{\\text{CM}}$ y los momentos principales de inercia aplicando el teorema de los ejes paralelos (Steiner) sobre cada pieza $i$ (con expresiones análogas a $I_x$ para los ejes $y$ y $z$). Al desplazar el centro de masa en rotación, la compensación cinemática del pivote responde a $\\Delta\\mathbf{v} = \\boldsymbol{\\omega} \\times \\Delta\\mathbf{r}_{\\text{CoM}}$ (debe verificarse primero en Fase 0 cómo reubica Jolt su pivote interno para no duplicar el impulso).",
      formulas: [
        {
          label: "Masa total, centro de masa e inercia principal (Teorema de Steiner)",
          latex: "M = \\sum_i m_i, \\qquad \\mathbf{r}_{\\text{CM}} = \\frac{1}{M} \\sum_i m_i \\mathbf{r}_i, \\qquad I_x = \\sum_i \\left[ I_{x,i} + m_i \\left(\\Delta y_i^2 + \\Delta z_i^2\\right) \\right]"
        },
        {
          label: "Compensación cinemática de velocidad por corrimiento del CoM (sujeta a prueba de pivote en Jolt)",
          latex: "\\Delta\\mathbf{v} = \\boldsymbol{\\omega} \\times \\Delta\\mathbf{r}_{\\text{CoM}}"
        }
      ],
      variables: [
        { symbol: "M", meaning: "Masa total instantánea del vehículo compuesto", unit: "kg" },
        { symbol: "m_i", meaning: "Masa de la pieza i (estructura seca + propelente remanente)", unit: "kg" },
        { symbol: "\\mathbf{r}_i,\\; \\mathbf{r}_{\\text{CM}}", meaning: "Posición local de la pieza i y centro de masa compuesto", unit: "m" },
        { symbol: "I_{x,i}", meaning: "Momento de inercia propio de la pieza i respecto a su eje paralelo a x", unit: "kg·m²" },
        { symbol: "\\Delta y_i,\\; \\Delta z_i", meaning: "Distancias ortogonales entre la pieza i y el nuevo centro de masa", unit: "m" },
        { symbol: "\\boldsymbol{\\omega}", meaning: "Vector velocidad angular del vehículo", unit: "rad/s" },
        { symbol: "\\Delta\\mathbf{r}_{\\text{CoM}}", meaning: "Desplazamiento del centro de masa en el paso de actualización", unit: "m" }
      ],
      tables: [
        {
          title: "Caso de prueba verificado: cohete modular de 146 toneladas",
          headers: ["Parámetro", "Primera etapa llena (120 t a 6,5 m)", "Primera etapa vacía (10 t a 6,5 m)", "Variación"],
          rows: [
            ["Configuración superior", "Cápsula 4 t a 25 m + 2.ª etapa 22 t a 18 m", "Cápsula 4 t a 25 m + 2.ª etapa 22 t a 18 m", "Constante"],
            ["Centro de masa (CoM)", "8,74 m", "15,58 m", "+6,84 m hacia la punta"],
            ["Inercia de cabeceo", "5,55 × 10⁶ kg·m²", "1,67 × 10⁶ kg·m²", "−70,0 % (INFORME cita ~63–70 %)"]
          ]
        }
      ],
      pending: [],
      grounded:
        "En Godot, el cálculo automático asume densidad uniforme por volumen, lo cual arruina la física de un cohete real donde casi todo el peso es combustible en los tanques de abajo. Actualizar masa, CoM e inertia por Steiner en _integrate_forces() hace que el cohete cambie su centro de gravedad y responda mucho más ágil a medida que se vacía. Dos precauciones críticas en Godot 4/Jolt: RigidBody3D.Inertia solo guarda la diagonal principal (perfecto para cohetes simétricos de Cap. 1, pero estaciones asimétricas de Cap. 2 exigirán diagonalizar el tensor 3×3 en SimCore) y no conviene reconstruir OffsetCenterOfMassShape mientras la nave está apoyada sobre patas.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Ensamblaje modular de cohetes (fórmulas [image3]–[image6])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.1 y § 2.2.4"
      ],
      related: ["control-actitud-tvc-pid", "estabilidad-barrowman", "krakensbane-scaled-space"]
    },

    {
      id: "cubo-esferificado-lod",
      category: "arquitectura",
      chapter: "cap1-2",
      status: "verificado",
      title: "Proyección de Cubo Esferificado (Spherified Cube Quadtree LOD)",
      symbolLatex: "n_x = x\\sqrt{1 - \\tfrac{y^2}{2} - \\tfrac{z^2}{2} + \\tfrac{y^2 z^2}{3}}",
      tags: ["Cube-Sphere", "Quadtree", "LOD", "terreno", "ConcavePolygonShape3D", "BVH", "ThreadPool", "HeightMapShape3D"],
      definition:
        "Proyección analítica que transforma los vértices $(x, y, z)$ de las 6 caras de un cubo unitario sobre una esfera unitaria $(n_x, n_y, n_z)$ logrando una distribución casi uniforme de áreas y eliminando la distorsión polar de las mallas latitud-longitud. Cada cara funciona como raíz de un árbol cuaternario (quadtree) que se subdivide recursivamente en 4 hijos cerca de la cámara y recicla nodos desde un pool (~300 MeshInstance3D/StaticBody3D para ~200–350 chunks activos).",
      formulas: [
        {
          label: "Componente x de la proyección cubo → esfera (y expresiones análogas para n_y y n_z)",
          latex: "n_x = x\\sqrt{1 - \\frac{y^2}{2} - \\frac{z^2}{2} + \\frac{y^2 z^2}{3}}"
        }
      ],
      variables: [
        { symbol: "x,\\; y,\\; z", meaning: "Coordenadas normalizadas del vértice sobre la cara del cubo unitario", unit: "adimensional" },
        { symbol: "n_x,\\; n_y,\\; n_z", meaning: "Componentes del vector unitario proyectado sobre la esfera planetaria", unit: "adimensional" }
      ],
      tables: [
        {
          title: "Reglas de colisión planetaria y rendimiento en Jolt",
          headers: ["Decisión técnica", "Especificación verificada", "Problema que evita"],
          rows: [
            ["Descartar HeightMapShape3D", "Cero HeightMapShape3D en planetas esféricos", "Es una grilla plana XZ desplazada en +Y: cizalla 35–45° en las esquinas del Cube-Sphere"],
            ["Descartar godot_voxel", "Cero godot_voxel en Cap. 1", "Ata a builds custom de Godot con C# y choca con rebases del origen flotante"],
            ["Colisionador local", "ConcavePolygonShape3D solo en 4–9 hojas bajo la nave cuando AGL < 3 km (32×32 o 64×64 quads máx.)", "Minimiza memoria y carga de física en descenso"],
            ["Amortización BVH", "Construir triángulos en ThreadPool y dar de alta máximo 1 shape por frame físico", "Evita tirones de 20–80 ms al construir sincrónicamente el árbol BVH en Jolt"],
            ["Skirts anti-grietas", "Jamás incluir skirts visuales dentro del ConcavePolygonShape3D", "Los faldones visuales crean paredes verticales invisibles para naves y rovers"]
          ]
        }
      ],
      pending: [],
      grounded:
        "Te permite tener una Tierra y una Luna completas que se ven limpias desde órbita y tienen detalle de metros al alunizar, sin necesitar complementos de terreno plano ni romper los polos (crítico porque las bases lunares van justamente al Polo Sur). Además, mantener un pool de ~300 Node3D en Fase 1A en vez de saltar a RenderingServer crudo te deja usar el inspector y las colisiones visibles de Godot para depurar rápido.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Terreno planetario esférico, vóxeles y atmósfera en Godot 4 ([image7]–[image9])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.2 y § 2.2.7"
      ],
      related: ["horizon-map-lola", "ulp-float32-float64", "rayleigh-atmosfera-shader"]
    },

    {
      id: "rayleigh-atmosfera-shader",
      category: "arquitectura",
      chapter: "cap1",
      status: "pendiente",
      title: "Dispersión de Rayleigh y Atmósfera Volumétrica (Ray-Marching)",
      symbolLatex: "R_{\\text{Tierra}} + h_{\\text{atmo}},\\; \\propto \\lambda^{-4}",
      tags: ["Rayleigh", "ray-marching", "shader", "atmósfera", "back faces", "profundidad óptica", "función de fase"],
      definition:
        "Modelo visual de atmósfera terrestre implementado mediante una esfera transparente de radio $R_{\\text{Tierra}} + h_{\\text{atmo}}$ renderizada únicamente por sus caras traseras (back faces). Un shader espacial ejecuta ray-marching evaluando la profundidad óptica, la función de fase y la dispersión de Rayleigh —donde la luz azul se dispersa $\\sim 5{,}5\\times$ más que la roja, con dependencia proporcional a $\\lambda^{-4}$— dibujando sin cortes ni cambio de material tanto el halo del limbo desde órbita como el cielo y los atardeceres desde la plataforma.",
      formulas: [
        {
          label: "Radio de la esfera atmosférica de renderizado ([image10])",
          latex: "R_{\\text{Tierra}} + h_{\\text{atmo}}"
        }
      ],
      variables: [
        { symbol: "R_{\\text{Tierra}}", meaning: "Radio del planeta Tierra (6.371 km en 1:1 o 1.274 km en 1:5)", unit: "m / km" },
        { symbol: "h_{\\text{atmo}}", meaning: "Altura exterior de la capa atmosférica renderizada", unit: "m / km" },
        { symbol: "\\lambda", meaning: "Longitud de onda de la luz (dispersión proporcional a λ⁻⁴; azul ~5,5× más que rojo)", unit: "longitud de onda" }
      ],
      tables: [],
      pending: [
        {
          scope: "Ecuaciones explícitas de profundidad óptica, función de fase y dispersión de Rayleigh para el shader espacial",
          text: "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente."
        }
      ],
      grounded:
        "Al renderizar solo las caras traseras de la esfera atmosférica, evitás el corte feo cuando el cohete atraviesa el borde del espacio y mantenés un único shader continuo desde el despegue hasta órbita. Lo que sí está verificado en los docs es la geometría de la malla y la ley física cualitativa ($\\lambda^{-4}$, 5,5× más dispersión en azul); las constantes exactas del shader para Godot Forward+ quedan marcadas como pendientes hasta definirlas y validarlas.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Terreno planetario esférico, vóxeles y atmósfera en Godot 4 ([image10])"
      ],
      related: ["atmosfera-1976", "cubo-esferificado-lod"]
    },

    {
      id: "horizon-map-lola",
      category: "arquitectura",
      chapter: "cap1-2",
      status: "pendiente",
      title: "Horizon-Map de 8 Acimuts y Relieve Polar Real (NASA LRO LOLA)",
      symbolLatex: "\\text{DEM LOLA 1:5} + 2\\times\\text{RGBA8}",
      tags: ["LOLA", "LRO", "Horizon-Map", "DEM", "Polo Sur", "PSR", "penumbra", "Python", "rasterio", "BC7"],
      definition:
        "Pipeline de terreno real para el Polo Sur lunar (Fase 1B) basado en el DEM Estereográfico Polar de NASA LRO LOLA escalado proporcionalmente en X/Y/Z a escala 1:5 para preservar las pendientes naturales (comprimir solo horizontalmente 5× deformaría cráteres de $25^\\circ$ en muros de $66{,}8^\\circ$). Como en el Polo Sur el Sol recorre $360^\\circ$ de acimut a $\\pm 1{,}54^\\circ$ y los Cascade Shadow Maps solo alcanzan $\\sim 500\\text{–}1.500\\text{ m}$, un script en Python 3.12 (rasterio, pyproj, numpy, scipy; ~150 MB, reemplazando QGIS de 3+ GB) hornea vectorizado 2 texturas RGBA8 de 8 acimuts (Horizon-Map) a $20\\text{–}25\\text{ m/px}$ (~16–32 MB en BC7) para auto-sombreado en shader con disco solar de $0{,}53^\\circ$ de penumbra.",
      formulas: [],
      variables: [
        { symbol: "\\pm 1{,}54^\\circ", meaning: "Rango de elevación solar debido a la inclinación axial lunar en los polos", unit: "grados" },
        { symbol: "0{,}53^\\circ", meaning: "Diámetro angular del disco solar usado para penumbra en el shader", unit: "grados" },
        { symbol: "20\\text{–}25\\text{ m/px}", meaning: "Resolución objetivo del Horizon-Map (~16–32 MB comprimido en BC7)", unit: "m/px" }
      ],
      tables: [
        {
          title: "Parámetros verificados del pipeline LOLA + Horizon-Map",
          headers: ["Aspecto", "Especificación verificada"],
          rows: [
            ["Escalado geométrico", "Proporcional en X, Y y Z (una torre de 2 m en 1:5 equivale geométricamente a 10 m en 1:1)"],
            ["Presupuesto VRAM (RTX 3050 6 GB)", "2 texturas RGBA8 de 8 acimuts a 20–25 m/px (~16–32 MB BC7); evitar 5 m/px sobre 100×100 km"],
            ["Dependencias de pipeline", "Python 3.12 + rasterio, pyproj, numpy, scipy en tools/.venv (~150 MB; sin QGIS)"],
            ["Secuencia de desarrollo", "Alunizar primero en Luna procedural (Fase 1A) e integrar el parche LOLA + Horizon-Map en Fase 1B"]
          ]
        }
      ],
      pending: [
        {
          scope: "Fórmula exacta de cálculo del ángulo máximo de horizonte por acimut, codificación/decodificación en canales RGBA8 y función de penumbra en el shader",
          text: "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente."
        }
      ],
      grounded:
        "Sin un Horizon-Map, los cráteres permanentemente sombreados (PSR) donde se esconde el hielo lunar a 30 K se verían iluminados en gris claro apenas te alejás 1 km porque las sombras estándar de Godot se cortan. Hornear 8 direcciones de horizonte en Python liviano resuelve el sombreado real a decenas de kilómetros de distancia sin ahogar los 6 GB de VRAM de tu GPU.",
      sources: [
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.6, § 3, § 4 (Fase 1B) y § 5.3"
      ],
      related: ["entorno-termico-polar-lunar", "cubo-esferificado-lod", "leyes-escalado-1-5"]
    },

    /* ========================================================================
     * 2. PROPULSIÓN, TSIOLKOVSKI Y ETAPAS
     * ====================================================================== */
    {
      id: "empuje-isp",
      category: "propulsion",
      chapter: "cap1-2",
      status: "verificado",
      title: "Ecuación General del Empuje e Impulso Específico (Isp)",
      symbolLatex: "F = \\dot{m} v_e + (p_e - p_0) A_e",
      tags: ["empuje", "De Laval", "Isp", "impulso específico", "tobera", "flujo másico", "velocidad efectiva"],
      definition:
        "Un motor cohete acelera gases calientes a través de una tobera convergente-divergente de De Laval. Su empuje neto $F$ suma el término de momento ($\\dot{m} v_e$) y el término de presión $(p_e - p_0) A_e$. La eficiencia propulsiva se expresa mediante el impulso específico $I_{sp}$, vinculado a la velocidad efectiva de escape $v_{\\text{eq}}$ por la gravedad estándar $g_0 = 9{,}80665\\text{ m/s}^2$. Al ascender, la presión atmosférica $p_0$ cae desde $101.325\\text{ Pa}$ al nivel del mar hasta $0\\text{ Pa}$ en vacío, incrementando tanto $F$ como $I_{sp}$; la expansión óptima ocurre cuando $p_e = p_0$.",
      formulas: [
        {
          label: "Ecuación general del empuje",
          latex: "F = \\dot{m} v_e + (p_e - p_0) A_e"
        },
        {
          label: "Velocidad efectiva de escape, impulso específico y empuje en función de p_0",
          latex: "v_{\\text{eq}} = v_e + \\frac{(p_e - p_0) A_e}{\\dot{m}} = I_{sp} \\cdot g_0 \\quad \\longrightarrow \\quad F = \\dot{m} \\cdot I_{sp}(p_0) \\cdot g_0"
        },
        {
          label: "Condición de expansión óptima",
          latex: "p_e = p_0"
        }
      ],
      variables: [
        { symbol: "F", meaning: "Empuje neto del motor cohete", unit: "N" },
        { symbol: "\\dot{m}", meaning: "Flujo másico de propelente expulsado", unit: "kg/s" },
        { symbol: "v_e", meaning: "Velocidad de salida de los gases en el plano de la tobera", unit: "m/s" },
        { symbol: "p_e", meaning: "Presión estática del gas en el plano de salida de la tobera", unit: "Pa" },
        { symbol: "p_0", meaning: "Presión atmosférica exterior (101.325 Pa en SL → 0 Pa en vacío)", unit: "Pa" },
        { symbol: "A_e", meaning: "Área de salida de la tobera", unit: "m²" },
        { symbol: "v_{\\text{eq}}", meaning: "Velocidad efectiva de escape", unit: "m/s" },
        { symbol: "I_{sp}", meaning: "Impulso específico dependiente de la presión ambiente p_0", unit: "s" },
        { symbol: "g_0", meaning: "Gravedad estándar de referencia", unit: "9,80665 m/s²" }
      ],
      tables: [],
      pending: [],
      grounded:
        "Esta ecuación explica orgánicamente en el juego por qué un mismo motor rinde distinto al despegar que en el espacio: en la plataforma la atmósfera «aplasta» el chorro y te roba empuje y eficiencia; al subir, $p_0$ baja y el motor gana fuerza y rinde más $\\Delta v$ por kilo de combustible. Por eso el VAB de Explorador Espacial muestra tanto el $I_{sp}$ / $\\Delta v$ al nivel del mar como en vacío.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Empuje, impulso específico y separación de flujo en la tobera ([image11]–[image21])"
      ],
      related: ["criterio-summerfield", "tsiolkovski-escalonamiento", "atmosfera-1976"]
    },

    {
      id: "criterio-summerfield",
      category: "propulsion",
      chapter: "cap1-2",
      status: "verificado",
      title: "Criterio de Summerfield y Separación de Flujo en Tobera",
      symbolLatex: "p_e < 0{,}4 \\cdot p_0",
      tags: ["Summerfield", "sobreexpansión", "tobera", "FSS", "RSS", "cargas laterales", "relación de expansión", "vacío"],
      definition:
        "Regla empírica conservadora que determina cuándo una tobera con gran relación de expansión $A_e / A_t$ (típica de motores de vacío como RL-10 o Merlin Vacuum) sufre sobreexpansión severa ($p_e \\ll p_0$) en la atmósfera densa, haciendo que el aire ambiente entre a la campana y desprenda el chorro supersónico de las paredes. El criterio sitúa la separación cuando la presión en la pared cae por debajo de $\\sim 0{,}35\\text{–}0{,}40$ veces la presión ambiente (rango experimental: $20\\text{–}50\\,\\%$ de $p_0$). La separación asimétrica y las transiciones FSS–RSS (separación libre y restringida, documentadas en motores como Vulcain y J-2S) inducen fuertes cargas laterales capaces de fracturar la campana.",
      formulas: [
        {
          label: "Umbral operativo de separación de flujo (Criterio de Summerfield)",
          latex: "p_e < 0{,}4 \\cdot p_0"
        },
        {
          label: "Relación geométrica de expansión y régimen de sobreexpansión severa",
          latex: "\\frac{A_e}{A_t}, \\qquad p_e \\ll p_0"
        }
      ],
      variables: [
        { symbol: "p_e", meaning: "Presión estática del chorro en la salida/pared de la tobera", unit: "Pa" },
        { symbol: "p_0", meaning: "Presión atmosférica exterior", unit: "Pa" },
        { symbol: "A_e / A_t", meaning: "Relación de expansión entre área de salida y área de garganta", unit: "adimensional" }
      ],
      tables: [],
      pending: [],
      grounded:
        "Resuelve un dilema clásico de diseño de cohetes sin necesidad de reglas artificiales: si el jugador intenta poner un motor de vacío (campana gigante y altísimo $I_{sp}$) en la primera etapa para hacer trampa, el criterio de Summerfield se dispara al despegar, penaliza el empuje y sacude o destruye la tobera con cargas laterales. Así el juego enseña de forma natural por qué se usan campanas compactas al nivel del mar y campanas grandes en etapas superiores.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Empuje, impulso específico y separación de flujo en la tobera ([image22]–[image24])"
      ],
      related: ["empuje-isp", "atmosfera-1976", "ciclos-motor"]
    },

    {
      id: "tsiolkovski-escalonamiento",
      category: "propulsion",
      chapter: "cap1-2",
      status: "verificado",
      title: "Ecuación Ideal del Cohete (Tsiolkovski), Fracción Estructural y Escalonamiento",
      symbolLatex: "\\Delta v = I_{sp} g_0 \\ln\\left(\\frac{m_0}{m_f}\\right)",
      tags: ["Tsiolkovski", "Delta-v", "MR", "fracción estructural", "epsilon", "lambda", "SSTO", "staging", "etapas"],
      definition:
        "Ecuación fundamental de la astronáutica obtenida al integrar la conservación del momento mientras la masa del vehículo decrece de $m_0$ a $m_f$ por consumo de propelente. Cada etapa se evalúa de forma adimensional mediante el coeficiente estructural $\\varepsilon$ (fracción de masa seca frente a la masa propia de la etapa) y la relación de carga útil $\\lambda$. Como la relación de masas crece exponencialmente con $\\Delta v$, incluso con carga útil nula ($\\lambda = 0$) una sola etapa nunca puede superar $MR_{\\max} = 1 / \\varepsilon$, lo que vuelve físicamente imposible un SSTO químico convencional a LEO y obliga a soltar tanques vacíos mediante múltiples etapas.",
      formulas: [
        {
          label: "Ecuación ideal del cohete (Tsiolkovski)",
          latex: "\\Delta v = I_{sp} \\cdot g_0 \\cdot \\ln\\left(\\frac{m_0}{m_f}\\right) = v_{\\text{eq}} \\ln(MR)"
        },
        {
          label: "Coeficiente estructural, relación de carga útil y relación de masas",
          latex: "\\varepsilon = \\frac{m_s}{m_s + m_p}, \\qquad \\lambda = \\frac{m_{\\text{pay}}}{m_s + m_p}, \\qquad MR = \\frac{1 + \\lambda}{\\varepsilon + \\lambda} = e^{\\Delta v / v_{\\text{eq}}}"
        },
        {
          label: "Techo físico de una sola etapa (carga útil nula)",
          latex: "\\lambda = 0 \\implies MR_{\\max} = \\frac{1}{\\varepsilon}"
        }
      ],
      variables: [
        { symbol: "\\Delta v", meaning: "Cambio total de velocidad alcanzable por la etapa en vacío ideal", unit: "m/s" },
        { symbol: "m_0,\\; m_f", meaning: "Masa inicial (llena) y masa final (seca + carga útil) de la etapa", unit: "kg" },
        { symbol: "MR", meaning: "Relación de masas (m₀ / m_f)", unit: "adimensional" },
        { symbol: "m_s,\\; m_p,\\; m_{\\text{pay}}", meaning: "Masa estructural seca de la etapa, masa de propelente y masa de carga útil", unit: "kg" },
        { symbol: "\\varepsilon", meaning: "Coeficiente estructural de la etapa (menor ε = tanques y motores más avanzados)", unit: "adimensional" },
        { symbol: "\\lambda", meaning: "Relación de carga útil respecto a la masa propia de la etapa", unit: "adimensional" }
      ],
      tables: [
        {
          title: "Fracción de carga útil verificada a escala real 1:1 (RP-1/LOX, Isp = 320 s, ε = 0,08)",
          headers: ["Arquitectura", "Destino y Δv", "Fracción útil", "Masa en plataforma por 1 t útil"],
          rows: [
            ["1 etapa (SSTO)", "LEO (9.400 m/s)", "Imposible (MR = 19,99 > 12,50)", "—"],
            ["2 etapas", "LEO (9.400 m/s)", "2,44 %", "41,0 t / t"],
            ["3 etapas", "LEO (9.400 m/s)", "3,08 %", "32,4 t / t"],
            ["4 etapas", "LEO (9.400 m/s)", "3,33 %", "30,1 t / t"],
            ["4 etapas (tipo Saturno V)", "Superficie lunar (15.300 m/s)", "0,60 %", "167 t / t"]
          ]
        }
      ],
      pending: [],
      grounded:
        "Es la tiranía exponencial que da sentido a todo el árbol tecnológico de Explorador Espacial: pasar de 2 a 3 etapas suma mucho, pero agregar una cuarta rinde cada vez menos (3,08 % → 3,33 %) y agrega puntos de fallo. En cambio, bajar $\\varepsilon$ descubriendo aleaciones más livianas (Al-Li 2195) y subir el $I_{sp}$ en etapas altas (Hydrolox) te da un salto real de carga útil. ¡Ojo! En escala 1:5 esta ecuación colapsa si no aplicás las leyes de calibración de SimRulesConfig.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § La ecuación de Tsiolkovski y la matemática del escalonamiento ([image25]–[image32])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.1 y § 2.2.1"
      ],
      related: ["leyes-escalado-1-5", "empuje-isp", "vis-viva-deltav-lunar", "aleaciones-criogenicas-titanio"]
    },

    {
      id: "twr-quemado-centrado",
      category: "propulsion",
      chapter: "cap1",
      status: "pendiente",
      title: "Relación Empuje/Peso (TWR) y Quemado Centrado en Maniobras",
      symbolLatex: "\\text{TWR},\\quad T - \\frac{t_b}{2}",
      tags: ["TWR", "empuje-peso", "nodo de maniobra", "tiempo de quemado", "VAB", "Centaur", "Falcon 9"],
      definition:
        "La relación Empuje/Peso (TWR) compara el empuje del lanzador frente a su peso bajo la gravedad local (terrestre o lunar): exige $\\text{TWR} > 1$ para despegar, mientras que las etapas superiores ya en trayectoria ascendente operan eficientemente con $\\text{TWR} < 1$ (como $\\sim 0{,}75$ en la segunda etapa de Falcon 9 o $< 0{,}3$ en Centaur). Para ejecutar nodos de maniobra con motores de empuje finito, el planificador calcula el tiempo estimado de quemado $t_b$ y centra la cuenta atrás de encendido en $T - t_b / 2$, iniciando la ignición media duración antes del instante del nodo $T$.",
      formulas: [
        {
          label: "Cuenta atrás centrada respecto al nodo de maniobra ([image81])",
          latex: "T - \\frac{t_b}{2}"
        }
      ],
      variables: [
        { symbol: "T", meaning: "Instante temporal del nodo de maniobra planificado", unit: "s" },
        { symbol: "t_b", meaning: "Duración estimada del quemado para ejecutar el Δv del nodo", unit: "s" },
        { symbol: "\\text{TWR}", meaning: "Relación Empuje/Peso evaluada en gravedad terrestre o lunar (> 1 al despegar)", unit: "adimensional" }
      ],
      tables: [],
      pending: [
        {
          scope: "Expresión algebraica formal de TWR por cuerpo celeste y fórmula analítica del tiempo finito de quemado t_b considerando consumo de masa variable",
          text: "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente."
        }
      ],
      grounded:
        "En el VAB, ver el TWR por etapa tanto en Tierra como en Luna evita frustraciones básicas (como armar un monstruo lleno de Δv que ni siquiera despega de la plataforma) y enseña que una etapa de inyección translunar no necesita motores enormes. En órbita, centrar el encendido en $T - t_b / 2$ reparte el quemado antes y después del nodo para aproximarse al impulso instantáneo del planificador.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Instrumentación de interfaz imprescindible: VAB, Navball y nodos de maniobra ([image81])"
      ],
      related: ["empuje-isp", "tsiolkovski-escalonamiento", "vis-viva-deltav-lunar"]
    },

    {
      id: "propelentes-boiloff",
      category: "propulsion",
      chapter: "cap1-2",
      status: "pendiente",
      title: "Familias de Propelentes Químicos, Criogenia y Boil-off",
      symbolLatex: "I_{sp}(\\text{SL/Vac}),\\; \\text{O/F},\\; \\text{Boil-off}",
      tags: ["propelentes", "APCP", "Kerolox", "Hipergólicos", "Methalox", "Hydrolox", "boil-off", "criogenia", "MLI", "cono de sombra"],
      definition:
        "Las cinco familias químicas de propulsión articulan un compromiso entre impulso específico ($I_{sp}$), densidad volumétrica (tamaño y masa seca del tanque), toxicidad y evaporación criogénica (boil-off) en órbita. En Explorador Espacial v1.0 (Cap. 1) se integran 3 propelentes core (ampliables a los 5 en Cap. 2); durante aceleración temporal alta ($\\Delta t > \\text{periodo orbital} / 10$), el boil-off y las baterías deben evaluarse con la fracción geométrica analítica de cono de sombra por órbita para evitar aliasing de eclipses.",
      formulas: [],
      variables: [
        { symbol: "\\text{O/F}", meaning: "Relación másica oxidante / combustible típica de la mezcla", unit: "adimensional" },
        { symbol: "I_{sp}", meaning: "Impulso específico a nivel del mar (SL) y en vacío (Vac)", unit: "s" }
      ],
      tables: [
        {
          title: "Propiedades verificadas de propelentes químicos y evaporación criogénica",
          headers: ["Propelente (Ox / Comb)", "O/F típica", "Isp SL / Vac (s)", "Densidad y tanques", "Almacenaje y boil-off", "Rol óptimo"],
          rows: [
            ["Sólido APCP (Perclorato amónico + Al + aglutinante)", "Grano premezclado", "242 / 268–296 (hasta 304)", "Muy compactos (hasta 91,3 % fracción propelente)", "Ambiente; sin boil-off; no regulable ni reiniciable; sensible a grietas", "Cohetes sonda y boosters laterales baratos"],
            ["Kerolox (LOX / RP-1)", "2,56–2,73", "263–311 / 311–348", "Alta (~2,5× más denso que Hydrolox); tanques ligeros", "LOX a 90 K (~0,2 %/día pasivo); RP-1 se congela a −51 °C (−60 °F)", "Primera etapa orbital de alto empuje (Saturno V S-IC, Falcon 9)"],
            ["Hipergólicos (NTO o MON-3 / MMH o UDMH)", "1,7–2,6", "~260–275 / ~300–315 (RCS ~230)", "Alta (combustibles 0,78–0,87 g/cm³ + oxidante denso)", "Almacenables a temp. ambiente meses (sin boil-off); encendido espontáneo, muy tóxicos", "Módulos lunares, RCS y larga estancia (Apollo LM, Orion)"],
            ["Methalox (LOX / LCH₄)", "2,3–3,6", "~330 / 355–380", "Media-alta (~0,79 g/cm³); mucho menor volumen que LH₂; >75 % masa es O₂", "LOX (90 K) y LCH₄ (112 K) comparten criorefrigerador 90 K; ~0,15–0,3 %/día con MLI; combustión limpia", "Lanzadores reutilizables y aterrizadores pesados"],
            ["Hydrolox (LOX / LH₂)", "5,0–6,0", "366 / 442–452", "Muy baja (0,32–0,36 g/cm³); tanques enormes; >85 % masa es O₂", "LH₂ a 20,4 K; boil-off severo (~1,4 %/día NASA); licuar 0,3 kg/h H₂ pide 10–30 kW vs 1,2–4 kW para 2,2 kg/h LOX", "Etapas superiores de alta energía (TLI S-II/S-IVB, Centaur) e ISRU lunar"]
          ]
        },
        {
          title: "Motores reales de referencia (Isp nivel del mar vs. vacío — [image69])",
          headers: ["Motor y arquitectura", "Isp nivel del mar (s)", "Isp vacío (s)"],
          rows: [
            ["RS-25 / SSME (LH₂/LOX, Escalonada)", "366 s", "452 s"],
            ["RL-10 (LH₂/LOX, Expansor Vacío)", "Solo vacío", "449 s"],
            ["Raptor (LCH₄/LOX, FFSC)", "330 s", "380 s"],
            ["Merlin 1D Vac (RP-1/LOX, Vacío)", "Solo vacío", "348 s"],
            ["RD-180 (RP-1/LOX, Escalonada)", "311 s", "338 s"],
            ["Merlin 1D (RP-1/LOX, Generador de gas)", "282 s", "311 s"],
            ["SRB Transbordador (APCP Sólido)", "242 s", "268 s"]
          ]
        }
      ],
      pending: [
        {
          scope: "Ecuación termodinámica de tasa de boil-off en función de radiación/MLI y fórmula geométrica analítica de la fracción de cono de sombra orbital en Time Warp",
          text: "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente."
        }
      ],
      grounded:
        "No existe un propelente «mejor en todo»: Hydrolox da el máximo $I_{sp}$ pero exige tanques gigantes y se evapora rápido (1,4 %/día), Kerolox empuja fuerte y compacto desde el suelo, Methalox equilibra limpieza y criogenia común a 90 K, y los hipergólicos nunca se evaporan en la Luna aunque sean tóxicos y menos eficientes. Evaluar el boil-off con la fracción de sombra analítica en Time Warp impide que adelantar días cause saltos falsos de temperatura.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Propelentes químicos, evaporación criogénica y ciclos de motor ([image69])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.8"
      ],
      related: ["ciclos-motor", "aleaciones-criogenicas-titanio", "isru-ilmenita-ffc-moe"]
    },

    {
      id: "ciclos-motor",
      category: "propulsion",
      chapter: "cap1-2",
      status: "verificado",
      title: "Ciclos de Alimentación de Motor Cohete",
      symbolLatex: "30 \\rightarrow 300\\text{ bar}",
      tags: ["ciclos", "Pressure-Fed", "Electric Pump", "Generador de gas", "Expansor", "FFSC", "combustión escalonada", "presión de cámara"],
      definition:
        "Arquitectura hidráulica y termodinámica que impulsa los propelentes desde los tanques hasta la cámara de combustión. Define el techo de presión de cámara, el grosor y masa seca de los tanques, las pérdidas de impulso específico por escape de turbina y las exigencias metalúrgicas del árbol de investigación.",
      formulas: [],
      variables: [],
      tables: [
        {
          title: "Comparativa verificada de ciclos de motor",
          headers: ["Ciclo de motor", "Presión típica", "Mecanismo y ventaja principal", "Limitación física y requisito", "Ejemplos históricos"],
          rows: [
            ["Alimentado por presión (Pressure-Fed)", "Baja (tanques ~30 bar)", "Sin turbobombas; altísima fiabilidad y bajo coste", "Paredes de tanque muy gruesas y pesadas", "Propulsores orbitales y motores de alunizaje"],
            ["Bomba eléctrica (Electric Pump-Fed)", "Media", "Elimina turbinas calientes; control sencillo y buen Isp", "Peso muerto de baterías y menor relación empuje/peso que GG", "Lanzadores pequeños modernos"],
            ["Generador de gas (Abierto, GG)", "70–120 bar", "Robusto, desacoplado y rápido de calificar; acepta cualquier propelente", "Expulsa el escape de la turbina (pierde 1,5–4 s de Isp por cada 100 atm)", "F-1 (Saturno V), Merlin 1D, Vulcain 2"],
            ["Ciclo expansor (Cerrado)", "< 70 bar (~70 atm)", "Usa calor regenerativo de la tobera (LH₂ o LCH₄) sin prequemador; máximo Isp y fiabilidad", "Empuje y presión acotados por el calor absorbible en cámara", "RL-10 (Centaur/SLS), Vinci (Ariane 6)"],
            ["Combustión escalonada / FFSC (Cerrado)", "200–300 bar", "Todo el propelente pasa por la cámara principal; máximo rendimiento y empuje compacto", "Exige superaleaciones resistentes a gas caliente rico en oxígeno, sellos y control extremos", "RS-25 (206 bar), RD-180 (267 bar), Raptor FFSC"]
          ]
        }
      ],
      pending: [],
      grounded:
        "Le da una progresión tecnológica con sentido físico real a tus motores: empezás con tanques presurizados pesados y confiables, pasás al generador de gas abierto (perdiendo algo de $I_{sp}$ en el escape de la turbina), desbloqueás el ciclo expansor ideal para etapas superiores criogénicas y recién en gama alta llegás a la combustión escalonada de 200–300 bar cuando dominás superaleaciones refractarias.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Propelentes químicos, evaporación criogénica y ciclos de motor"
      ],
      related: ["propelentes-boiloff", "empuje-isp", "aleaciones-criogenicas-titanio"]
    },

    /* ========================================================================
     * 3. ATMÓSFERA, AERODINÁMICA Y REENTRADA
     * ====================================================================== */
    {
      id: "atmosfera-1976",
      category: "aerodinamica",
      chapter: "cap1-2",
      status: "verificado",
      title: "Atmósfera Estándar (U.S. Standard Atmosphere 1976)",
      symbolLatex: "P(H),\\; T(H),\\; \\rho,\\; c_s,\\; M",
      tags: ["U.S. Standard Atmosphere 1976", "barométrica", "altitud geopotencial", "densidad", "velocidad del sonido", "Mach", "tropopausa", "capas"],
      definition:
        "Modelo atmosférico analítico que divide los primeros $84.852\\text{ m}$ de altitud geopotencial $H$ (con radio terrestre de referencia $R_0 = 6.356.766\\text{ m}$) en 7 capas de gradiente térmico constante $L_b$. A partir de la temperatura lineal $T$ y la fórmula barométrica para $P$ (dos ramas: gradiente no nulo e isotérmica), se derivan exactamente la densidad del aire $\\rho$, la velocidad del sonido $c_s$ (con $\\gamma = 1{,}40$) y el número de Mach $M$. En escala 1:5, SimRulesConfig comprime la altitud geopotencial por un factor de $0{,}75\\times\\text{ a }0{,}80\\times$ ($0{,}78\\times$ en Fase 0, tope ~65–75 km).",
      formulas: [
        {
          label: "Altitud geopotencial y temperatura lineal por capa",
          latex: "H = \\frac{R_0 z}{R_0 + z}, \\qquad T = T_b + L_b (H - H_b)"
        },
        {
          label: "Fórmula barométrica de presión hidrostática",
          latex: "P = \\begin{cases} P_b \\left(\\dfrac{T_b}{T}\\right)^{\\frac{g_0 M_0}{R^* L_b}} & \\text{si } L_b \\neq 0 \\\\[12pt] P_b \\exp\\left(\\dfrac{-g_0 M_0 (H - H_b)}{R^* T_b}\\right) & \\text{si } L_b = 0 \\end{cases}"
        },
        {
          label: "Densidad del aire, velocidad del sonido y número de Mach",
          latex: "\\rho = \\frac{P M_0}{R^* T}, \\qquad c_s = \\sqrt{\\gamma \\left(\\frac{R^*}{M_0}\\right) T}, \\qquad M = \\frac{v}{c_s}"
        }
      ],
      variables: [
        { symbol: "z,\\; H", meaning: "Altitud geométrica y altitud geopotencial (válida hasta 84.852 m)", unit: "m" },
        { symbol: "R_0", meaning: "Radio terrestre de referencia del modelo 1976", unit: "6.356.766 m" },
        { symbol: "P_0,\\; T_0,\\; \\rho_0,\\; c_{s0}", meaning: "Constantes estándar al nivel del mar (H = 0)", unit: "101.325 Pa; 288,15 K; 1,2250 kg/m³; 340,294 m/s" },
        { symbol: "R^*", meaning: "Constante universal de los gases", unit: "8.314,32 J/(kmol·K)" },
        { symbol: "M_0", meaning: "Masa molar media del aire seco", unit: "28,9644 kg/kmol" },
        { symbol: "\\gamma", meaning: "Índice adiabático del aire", unit: "1,40" },
        { symbol: "g_0", meaning: "Gravedad estándar", unit: "9,80665 m/s²" }
      ],
      tables: [
        {
          title: "Las 7 capas de U.S. Standard Atmosphere 1976",
          headers: ["Capa b", "H_b (m)", "P_b (Pa)", "T_b (K)", "L_b (K/m)", "Régimen atmosférico"],
          rows: [
            ["0", "0", "101.325", "288,15", "−0,0065", "Troposfera"],
            ["1", "11.000", "22.632,1", "216,65", "0,0", "Tropopausa isotérmica (zona típica de Max-Q, 11–14 km)"],
            ["2", "20.000", "5.474,89", "216,65", "+0,0010", "Estratosfera inferior"],
            ["3", "32.000", "868,019", "228,65", "+0,0028", "Estratosfera superior"],
            ["4", "47.000", "110,906", "270,65", "0,0", "Estratopausa isotérmica"],
            ["5", "51.000", "66,9389", "270,65", "−0,0028", "Mesosfera inferior"],
            ["6", "71.000", "3,95642", "214,65", "−0,0020", "Mesosfera superior (hasta 84.852 m)"]
          ]
        }
      ],
      pending: [],
      grounded:
        "Es la base única que alimenta al mismo tiempo el empuje de los motores ($p_0$), el arrastre aerodinámico ($\\rho$ y $M$), la presión dinámica Max-Q y el calentamiento de reentrada ($\\rho$). El test xUnit de Fase 0 en SimCore exige que Atmosphere1976 reproduzca las tablas NASA de 0 m a 84,85 km con error < 0,1 %, más la compresión vertical de 0,78× para evitar una «atmósfera burbuja» en escala 1:5.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Atmósfera estándar, arrastre transónico, Max-Q y estabilidad de Barrowman ([image33]–[image44])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.1 y § 7 Criterios de Verificación de Fase 0"
      ],
      related: ["maxq-arrastre-transonico", "empuje-isp", "sutton-graves", "leyes-escalado-1-5"]
    },

    {
      id: "maxq-arrastre-transonico",
      category: "aerodinamica",
      chapter: "cap1-2",
      status: "pendiente",
      title: "Presión Dinámica (Max-Q) y Arrastre de Onda Transónico",
      symbolLatex: "q = \\tfrac{1}{2}\\rho v^2,\\quad F_D = q C_D(M) A_{\\text{ref}}",
      tags: ["Max-Q", "presión dinámica", "arrastre", "drag", "C_D", "transónico", "Mach", "flexión"],
      definition:
        "La presión dinámica $q = \\frac{1}{2}\\rho v^2$ cuantifica la carga aerodinámica sobre la estructura del lanzador. Durante el ascenso, la velocidad $v$ sube mientras la densidad $\\rho$ cae exponencialmente, generando un máximo estructural (Max-Q) típico entre los $60\\text{ y }80\\text{ s}$ de vuelo, a $11\\text{–}14\\text{ km}$ de altitud, con valores de $30\\text{ a }40\\text{ kPa}$ (como en el Falcon 9). La fuerza de arrastre $F_D$ opuesta al movimiento ($\\propto -v^2\\hat{\\mathbf{v}}$) depende del coeficiente $C_D(M)$, que sufre un pico pronunciado de arrastre de onda al cruzar el régimen transónico ($\\text{Mach } 0{,}8\\text{–}1{,}2$) antes de bajar en supersónico.",
      formulas: [
        {
          label: "Presión dinámica y fuerza de arrastre aerodinámico",
          latex: "q = \\frac{1}{2}\\rho v^2, \\qquad F_D = q \\cdot C_D(M) \\cdot A_{\\text{ref}}"
        }
      ],
      variables: [
        { symbol: "q", meaning: "Presión dinámica instantánea (Max-Q típico: 30–40 kPa a 11–14 km)", unit: "Pa / kPa" },
        { symbol: "\\rho", meaning: "Densidad atmosférica local (U.S. Standard Atmosphere 1976)", unit: "kg/m³" },
        { symbol: "v", meaning: "Rapidez aerodinámica respecto a la atmósfera", unit: "m/s" },
        { symbol: "F_D", meaning: "Magnitud de la fuerza de resistencia aerodinámica (dirección −v̂)", unit: "N" },
        { symbol: "C_D(M)", meaning: "Coeficiente de arrastre dependiente del número de Mach (pico en Mach 0,8–1,2)", unit: "adimensional" },
        { symbol: "A_{\\text{ref}}", meaning: "Área transversal de referencia del cohete", unit: "m²" }
      ],
      tables: [],
      pending: [
        {
          scope: "Función matemática o tabla numérica exacta de la curva C_D(M) por régimen de Mach y por geometría de pieza (cofia, cuerpo, aletas)",
          text: "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente."
        }
      ],
      grounded:
        "Esto crea uno de los momentos más tensos y reales del lanzamiento: alrededor del minuto de vuelo, el jugador debe moderar empuje (throttle down) y mantener el ángulo de ataque $\\alpha \\approx 0$ siguiendo un giro gravitatorio suave; si virás bruscamente en Max-Q, los esfuerzos de flexión lateral parten el grafo de piezas del cohete en dos.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Atmósfera estándar, arrastre transónico, Max-Q y estabilidad de Barrowman ([image45]–[image47])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.3"
      ],
      related: ["atmosfera-1976", "estabilidad-barrowman", "reentrada-crossflow-newton"]
    },

    {
      id: "estabilidad-barrowman",
      category: "aerodinamica",
      chapter: "cap1",
      status: "pendiente",
      title: "Estabilidad Aerodinámica de Barrowman y Centro de Presión (CP)",
      symbolLatex: "N = C_{N\\alpha} \\cdot q \\cdot \\alpha \\cdot A_{\\text{ref}}",
      tags: ["Barrowman", "CP", "CG", "margen estático", "calibre", "fuerza normal", "OpenRocket", "estabilidad", "aletas"],
      definition:
        "Método analítico por componentes (utilizado en OpenRocket) para estimar la fuerza normal aerodinámica $N$ y la posición del Centro de Presión (CP) —punto donde se concentra la resultante del aire— para cofias, transiciones cónicas y aletas bajo hipótesis de flujo subsónico y ángulos de ataque pequeños ($\\alpha < 10^\\circ$; el informe señala $\\alpha < 10^\\circ\\text{–}15^\\circ$). Un cohete es pasivamente estable únicamente si el CP queda detrás del Centro de Gravedad (CG), recomendándose un margen estático de al menos $1\\text{ calibre}$ (un diámetro de fuselaje) en cohetes con aletas; al crecer $\\alpha$, el CP avanza hacia la nariz y puede voltear la nave.",
      formulas: [
        {
          label: "Fuerza aerodinámica normal en régimen lineal de pequeños ángulos de ataque",
          latex: "N = C_{N\\alpha} \\cdot q \\cdot \\alpha \\cdot A_{\\text{ref}}"
        }
      ],
      variables: [
        { symbol: "N", meaning: "Fuerza aerodinámica normal perpendicular al eje del cohete", unit: "N" },
        { symbol: "C_{N\\alpha}", meaning: "Pendiente del coeficiente de fuerza normal con el ángulo de ataque", unit: "rad⁻¹" },
        { symbol: "q", meaning: "Presión dinámica", unit: "Pa" },
        { symbol: "\\alpha", meaning: "Ángulo de ataque (validez nominal < 10°–15°)", unit: "rad" },
        { symbol: "A_{\\text{ref}}", meaning: "Área transversal de referencia del fuselaje", unit: "m²" }
      ],
      tables: [],
      pending: [
        {
          scope: "Ecuaciones explícitas de Barrowman por pieza (cofia, transiciones cónicas y aletas) para calcular el coeficiente de fuerza normal y la posición del Centro de Presión (CP)",
          text: "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente."
        }
      ],
      grounded:
        "Mostrar en el VAB los tres marcadores 3D —CG lleno, CG vacío y CP— vuelve intuitiva la estabilidad aerodinámica antes de pulsar «Lanzar». Si tu cohete sin TVC tiene el CP adelante del CG, apenas incline un grado se dará vuelta como una flecha tirada al revés. Para reentrada de cápsulas de espaldas ($\\alpha \\approx 180^\\circ$), Barrowman deja de valer y se mezcla con el modelo crossflow 360° + newtoniano.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Atmósfera estándar, arrastre transónico, Max-Q y estabilidad de Barrowman ([image48])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.5"
      ],
      related: ["reentrada-crossflow-newton", "steiner-inercia-compuesta", "maxq-arrastre-transonico"]
    },

    {
      id: "reentrada-crossflow-newton",
      category: "aerodinamica",
      chapter: "cap1",
      status: "pendiente",
      title: "Aerodinámica de Reentrada: Crossflow 360°, Presión Newtoniana y Oclusión",
      symbolLatex: "\\sin^2\\theta,\\quad \\alpha \\approx 160^\\circ\\text{–}180^\\circ",
      tags: ["crossflow", "newtoniana", "sin²θ", "reentrada", "oclusión", "cofia", "cono de choque", "cápsula"],
      definition:
        "Extensión aerodinámica obligatoria para AeroPropEngine porque Barrowman solo aplica a cohetes nariz-adelante con $\\alpha < 10^\\circ\\text{–}15^\\circ$, mientras que una cápsula lunar reentra de espaldas con el escudo térmico adelante ($\\alpha \\approx 160^\\circ\\text{–}180^\\circ$). La arquitectura interpola Barrowman hacia un modelo de crossflow de $360^\\circ$ combinado con presión hipersónica newtoniana (proporcional a $\\sin^2\\theta$) para garantizar estabilidad pasiva escudo-adelante, e incorpora oclusión aerodinámica y térmica para piezas protegidas dentro de cofias o detrás del cono de choque del escudo térmico.",
      formulas: [],
      variables: [
        { symbol: "\\alpha", meaning: "Ángulo de ataque en reentrada de cápsula (escudo adelante)", unit: "≈ 160°–180°" },
        { symbol: "\\theta", meaning: "Ángulo de incidencia local del flujo hipersónico (presión newtoniana ∝ sin²θ)", unit: "rad / grados" }
      ],
      tables: [],
      pending: [
        {
          scope: "Fórmulas completas de crossflow 360°, ecuación exacta de presión hipersónica newtoniana por superficie, función de interpolación con Barrowman y geometría de oclusión por cofia y cono de choque",
          text: "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente."
        }
      ],
      grounded:
        "Sin esta extensión, tu cápsula Apollo volvería de la Luna girando sin control o quemando los paracaídas y antenas ocultos detrás del escudo térmico como si estuvieran al aire libre. Igual de importante en ascenso: sin oclusión de cofia, meter un satélite adentro de un carenado no reduciría su arrastre.",
      sources: [
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.5, § 3 y § 6"
      ],
      related: ["estabilidad-barrowman", "sutton-graves", "sistemas-tps"]
    },

    {
      id: "control-actitud-tvc-pid",
      category: "aerodinamica",
      chapter: "cap1-2",
      status: "pendiente",
      title: "Control de Actitud: Par TVC, RCS, Ruedas de Reacción y PID",
      symbolLatex: "\\boldsymbol{\\tau} = (\\mathbf{r}_{\\text{motor}} - \\mathbf{r}_{\\text{CM}}) \\times \\mathbf{F}",
      tags: ["TVC", "torque", "par", "RCS", "ruedas de reacción", "saturación", "PID", "omega", "actitud"],
      definition:
        "Los lanzadores grandes prescinden de aletas pesadas y gobiernan su orientación desviando la tobera mediante control vectorial de empuje (TVC), que genera un par $\\boldsymbol{\\tau}$ igual al producto vectorial del brazo de palanca $(\\mathbf{r}_{\\text{motor}} - \\mathbf{r}_{\\text{CM}})$ por el vector de empuje $\\mathbf{F}$. En vacío sin motor principal, la orientación usa propulsores de control de reacción (RCS, como los 24 propulsores de $220\\text{ N}$ de Orion) o ruedas de reacción eléctricas que acumulan momento angular y se saturan, exigiendo desaturación periódica con RCS. El piloto automático PID adapta sus ganancias a la inercia instantánea y debe alimentar su término derivativo únicamente con la velocidad angular medida $\\boldsymbol{\\omega}$ (nunca con la derivada del error).",
      formulas: [
        {
          label: "Par de control generado por desvío vectorial de empuje (TVC)",
          latex: "\\boldsymbol{\\tau} = (\\mathbf{r}_{\\text{motor}} - \\mathbf{r}_{\\text{CM}}) \\times \\mathbf{F}"
        }
      ],
      variables: [
        { symbol: "\\boldsymbol{\\tau}", meaning: "Vector de par (torque) aplicado sobre el centro de masa", unit: "N·m" },
        { symbol: "\\mathbf{r}_{\\text{motor}}", meaning: "Posición del punto de cardán/aplicación del motor", unit: "m" },
        { symbol: "\\mathbf{r}_{\\text{CM}}", meaning: "Posición instantánea del centro de masa compuesto", unit: "m" },
        { symbol: "\\mathbf{F}", meaning: "Vector fuerza de empuje desviado por el gimbal TVC", unit: "N" },
        { symbol: "\\boldsymbol{\\omega}", meaning: "Velocidad angular medida del cuerpo rígido (entrada del término D del PID)", unit: "rad/s" }
      ],
      tables: [],
      pending: [
        {
          scope: "Ecuación completa y parámetros de sintonización del piloto automático PID adaptativo a inercia y modelo cuantitativo de saturación de ruedas de reacción",
          text: "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente."
        }
      ],
      grounded:
        "A medida que el cohete quema propelente, el centro de masa se corre varios metros hacia la punta (alargando el brazo de palanca del TVC) mientras la inercia cae hasta un 70 %. Un PID con ganancias fijas empieza a oscilar violentamente al final de la primera etapa; además, si derivás el error en lugar de leer directamente $\\boldsymbol{\\omega}$, cualquier salto discreto del CoM mete dientes de sierra en la tobera.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Control de actitud y calentamiento de reentrada (Sutton-Graves) ([image49])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.4"
      ],
      related: ["steiner-inercia-compuesta", "empuje-isp"]
    },

    {
      id: "sutton-graves",
      category: "aerodinamica",
      chapter: "cap1-2",
      status: "verificado",
      title: "Calentamiento Convectivo de Reentrada (Ecuación de Sutton-Graves)",
      symbolLatex: "q_s = k\\sqrt{\\frac{\\rho}{R_n}}\\,V^3",
      tags: ["Sutton-Graves", "reentrada", "flujo térmico", "estancamiento", "Apollo", "escudo térmico", "W/cm²", "escala 1:5"],
      definition:
        "Aproximación aerotermodinámica clásica del flujo térmico convectivo en el punto de estancamiento $q_s$ durante una entrada atmosférica. Con entradas estrictamente en unidades del Sistema Internacional ($\\rho$ en $\\text{kg/m}^3$, radio efectivo de nariz $R_n$ en $\\text{m}$ y velocidad $V$ en $\\text{m/s}$) y la constante atmosférica $k = 1{,}7415 \\times 10^{-4}$ para la Tierra (o $1{,}9027 \\times 10^{-4}$ para Marte), la fórmula entrega $q_s$ directamente en $\\text{W/m}^2$ (dividir por $10.000$ para expresarlo en $\\text{W/cm}^2$). Como escala con $V^3$ y con $R_n^{-1/2}$, penaliza drásticamente las entradas empinadas y favorece bases anchas y romas que despegan la onda de choque.",
      formulas: [
        {
          label: "Ecuación de Sutton-Graves (flujo convectivo en punto de estancamiento)",
          latex: "q_s = k \\sqrt{\\frac{\\rho}{R_n}}\\, V^3"
        },
        {
          label: "Constantes atmosféricas verificadas (entradas SI → salida en W/m²)",
          latex: "k_{\\text{Tierra}} = 1{,}7415 \\times 10^{-4}, \\qquad k_{\\text{Marte}} = 1{,}9027 \\times 10^{-4}"
        },
        {
          label: "Escalamiento obligado en modo 1:S (11,18× en 1:5; equivalente a evaluar con v_eq = v√S)",
          latex: "q_s \\times S^{1{,}5}, \\qquad v_{\\text{eq}} = v\\sqrt{S}"
        }
      ],
      variables: [
        { symbol: "q_s", meaning: "Flujo térmico convectivo en punto de estancamiento (dividir entre 10.000 para W/cm²)", unit: "W/m²" },
        { symbol: "k", meaning: "Constante gasodinámica del planeta (Tierra: 1,7415×10⁻⁴; Marte: 1,9027×10⁻⁴)", unit: "SI (→ W/m²)" },
        { symbol: "\\rho", meaning: "Densidad atmosférica en la altitud de vuelo", unit: "kg/m³" },
        { symbol: "R_n", meaning: "Radio efectivo de curvatura de la nariz o escudo térmico (∝ R_n⁻¹/²)", unit: "m" },
        { symbol: "V", meaning: "Velocidad respecto a la atmósfera (∝ V³)", unit: "m/s" }
      ],
      tables: [
        {
          title: "Casos de prueba verificados (xUnit Fase 0)",
          headers: ["Caso", "Entradas (SI)", "Resultado convectivo", "Contexto físico"],
          rows: [
            ["Curso Aerotermodinámica NASA", "ρ = 3,1459×10⁻⁴ kg/m³, R_n = 1,0 m, V = 3.535 m/s", "136.447 W/m² = 13,64 W/cm²", "Caso de validación exacta de unidades"],
            ["Retorno lunar tipo Apollo (1:1)", "ρ = 3×10⁻⁴ kg/m³, R_n = 4,69 m, V = 10,5 km/s", "161,2 W/cm² convectivos", "Apollo 11 entró a ~122 km (400.000 ft) y 11,03 km/s; con radiación del plasma alcanzó picos ~350 W/cm²"],
            ["Retorno lunar 1:5 sin calibrar", "Velocidad reducida por 1/√5", "16,6 W/cm² (< 9 % real)", "Fallo detectado por auditoría: inutiliza Avcoat/PICA-X si no se aplica S^1,5 = 11,18×"]
          ]
        }
      ],
      pending: [],
      grounded:
        "El exponente cúbico $V^3$ es la razón por la que volver de la Luna ($\\sim 11\\text{ km/s}$) quema muchísimo más que volver de LEO ($\\sim 7{,}8\\text{ km/s}$): un escudo reutilizable LI-900 de órbita baja se destruye, obligándote a investigar ablativos como Avcoat o PICA-X y diseñar cápsulas romas en lugar de puntas afiladas. Ojo al programar en SimCore: respetar las unidades SI y aplicar el factor $11{,}18\\times$ en escala 1:5.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Control de actitud y calentamiento de reentrada (Sutton-Graves) ([image50]–[image57])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.1, § 2.2.1 y § 7"
      ],
      related: ["sistemas-tps", "leyes-escalado-1-5", "atmosfera-1976", "reentrada-crossflow-newton"]
    },

    /* ========================================================================
     * 4. MECÁNICA ORBITAL, INTEGRACIÓN Y ESCALA
     * ====================================================================== */
    {
      id: "patched-conics-soi",
      category: "orbital",
      chapter: "cap1-2",
      status: "verificado",
      title: "Cónicas Parcheadas y Esfera de Influencia de Laplace (SOI)",
      symbolLatex: "r_{\\text{SOI}} = a\\left(\\frac{\\mu_{\\text{cuerpo}}}{\\mu_{\\text{primario}}}\\right)^{2/5}",
      tags: ["SOI", "Laplace", "Patched Conics", "cónicas parcheadas", "v_inf", "Brent", "tunneling", "Luna"],
      definition:
        "Aproximación estándar de astrodinámica para simuladores espaciales que resuelve la trayectoria en cada instante como un problema exacto de dos cuerpos respecto al astro cuya Esfera de Influencia de Laplace (SOI) contiene a la nave. Al cruzar la frontera de la SOI lunar, se parchean posición y velocidad relativas ($\\mathbf{v}_{\\text{lunar}} = \\mathbf{v}_{\\text{geocéntrica}} - \\mathbf{v}_{\\text{Luna}}$), convirtiendo la llegada en una hipérbola con velocidad de exceso $v_\\infty$ que se captura frenando en el perilunio. Aunque omite puntos de Lagrange y perturbaciones de tres cuerpos, su diferencia en $\\Delta v$ mínimo frente a N-cuerpos es muy pequeña. Para evitar atravesar la SOI móvil de la Luna a $100.000\\times$ de Time Warp, OrbitalEngine64 usa un detector numérico adaptativo de cruce (subdivisión + bisección/Brent).",
      formulas: [
        {
          label: "Radio de la Esfera de Influencia de Laplace (SOI)",
          latex: "r_{\\text{SOI}} = a \\left(\\frac{\\mu_{\\text{cuerpo}}}{\\mu_{\\text{primario}}}\\right)^{2/5}"
        },
        {
          label: "Parcheo de velocidad relativa al entrar a la SOI lunar",
          latex: "\\mathbf{v}_{\\text{lunar}} = \\mathbf{v}_{\\text{geocéntrica}} - \\mathbf{v}_{\\text{Luna}}"
        }
      ],
      variables: [
        { symbol: "r_{\\text{SOI}}", meaning: "Radio de la esfera de influencia (Luna 1:1 = 66.194 km)", unit: "m / km" },
        { symbol: "a", meaning: "Semieje mayor orbital del cuerpo secundario (Tierra–Luna 1:1 = 384.400 km)", unit: "m / km" },
        { symbol: "\\mu_{\\text{cuerpo}}", meaning: "Parámetro gravitatorio estándar del secundario (μ_M = 4,9049×10¹² m³/s²)", unit: "m³/s²" },
        { symbol: "\\mu_{\\text{primario}}", meaning: "Parámetro gravitatorio estándar del primario (μ_E = 3,9860×10¹⁴ m³/s²)", unit: "m³/s²" },
        { symbol: "v_\\infty", meaning: "Velocidad de exceso hiperbólico al entrar en la SOI lunar (≈ 831,6 m/s en 1:1)", unit: "m/s" }
      ],
      tables: [],
      pending: [],
      grounded:
        "Te permite previsualizar encuentros lunares en el MapView en fracciones de milisegundo y acelerar el tiempo hasta 100.000× durante los 3–5 días de tránsito sin deriva numérica. El detector de cruce por bisección/Brent en SimCore es obligatorio: sin él, al adelantar tiempo rápido, un paso grande «salta por arriba» de la Luna y te hace perder el encuentro.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Cónicas parcheadas, Esfera de Influencia y presupuesto Tierra-Luna ([image58]–[image61])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.1, § 2.2.3 y § 7"
      ],
      related: ["vis-viva-deltav-lunar", "kepler-eliptica-hiperbolica", "variables-universales-stumpff"]
    },

    {
      id: "vis-viva-deltav-lunar",
      category: "orbital",
      chapter: "cap1-2",
      status: "verificado",
      title: "Ecuación Vis-Viva y Presupuesto de Δv Tierra–Luna–Tierra",
      symbolLatex: "v^2 = \\mu\\left(\\frac{2}{r} - \\frac{1}{a}\\right)",
      tags: ["vis-viva", "Hohmann", "LEO", "TLI", "LLO", "TEI", "presupuesto Delta-v", "Apollo", "velocidad orbital"],
      definition:
        "Ecuación de conservación de energía orbital específica que relaciona la rapidez instantánea $v$ de una nave con su distancia radial $r$ al centro del cuerpo atractor, el parámetro gravitatorio $\\mu$ y el semieje mayor $a$ de la cónica (positivo en elipses, infinito en parábolas, negativo en hipérbolas). Sirve de base para planificar todas las transferencias impulsivas y el presupuesto completo de $\\Delta v$ entre la Tierra y la Luna.",
      formulas: [
        {
          label: "Ecuación vis-viva",
          latex: "v^2 = \\mu \\left(\\frac{2}{r} - \\frac{1}{a}\\right)"
        }
      ],
      variables: [
        { symbol: "v", meaning: "Rapidez orbital instantánea relativa al cuerpo atractor", unit: "m/s" },
        { symbol: "\\mu", meaning: "Parámetro gravitatorio estándar del cuerpo central (GM)", unit: "m³/s²" },
        { symbol: "r", meaning: "Distancia instantánea al centro de masa del cuerpo central", unit: "m" },
        { symbol: "a", meaning: "Semieje mayor de la órbita", unit: "m" }
      ],
      tables: [
        {
          title: "Presupuesto verificado de Δv Tierra–Luna–Tierra (escala real 1:1)",
          headers: ["Fase de la misión", "Δv teórico ideal", "Δv práctico diseño", "Parámetros físicos y notas"],
          rows: [
            ["Tierra → LEO (200 km)", "7.789 m/s (7.788,5)", "9.300–9.500 m/s", "Suma 1.500–2.000 m/s de pérdidas por arrastre y gravedad (gráfico: 7.789 + 1.611 = 9.400 m/s = 61 % del viaje de ida)"],
            ["LEO → TLI (Inyección Translunar)", "3.133 m/s (3.133,1)", "3.150–3.250 m/s", "Hohmann coplanar: 4,98 días; transferencias rápidas tipo Apollo (~3 días) y quemado finito suman 2–5 % (gráfico: 3.200 m/s)"],
            ["TLI → LLO (100 km circular)", "822 m/s (821,9)", "850–914 m/s", "Llegada con v_∞ ≈ 831,6 m/s hacia v_LLO = 1.633,8 m/s; Apollo 8 y 11 usaron ~914 m/s (gráfico: 850 m/s)"],
            ["LLO (100 km) → Superficie lunar", "1.727 m/s", "1.800–2.100 m/s", "g = 1,625 m/s²; pérdidas gravitatorias + estacionario (LM Apollo portaba 2.470 m/s; gráfico: 1.850 m/s)"],
            ["Superficie lunar → LLO (100 km)", "1.727 m/s", "1.800–2.000 m/s", "Sin atmósfera, giro gravitatorio inmediato (ascenso Apollo: 2.222 m/s con rendezvous)"],
            ["LLO → TEI (Retorno a la Tierra)", "822 m/s", "850–1.000 m/s", "Coloca el perigeo terrestre dentro del corredor atmosférico para aerofrenar"],
            ["Reentrada y aterrizaje terrestre", "~0 propulsivo", "0–100 m/s (corrección)", "El escudo térmico disipa ~11 km/s de energía cinética ahorrando masa frente al frenado propulsivo"]
          ]
        }
      ],
      pending: [],
      grounded:
        "Esta tabla deja en claro el famoso dicho astronáutico de que «llegar a órbita baja es ya la mitad del camino a cualquier parte»: en el viaje de ida lunar (15.300 m/s), solo alcanzar LEO se lleva el 61 % del $\\Delta v$. Además, en Capítulo 1 todas las misiones son de Ascenso Directo (sin Docking en órbita lunar hasta Fase 3), por lo que el jugador debe llevar todo el $\\Delta v$ de ida y retorno en su cohete multietapa.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Cónicas parcheadas, Esfera de Influencia y presupuesto Tierra-Luna ([image62], [image32])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.1 y § 2.2.9"
      ],
      related: ["patched-conics-soi", "tsiolkovski-escalonamiento", "leyes-escalado-1-5"]
    },

    {
      id: "kepler-eliptica-hiperbolica",
      category: "orbital",
      chapter: "cap1-2",
      status: "verificado",
      title: "Elementos Keplerianos y Ecuación de Kepler (Elíptica e Hiperbólica)",
      symbolLatex: "M = E - e\\sin E,\\quad M_h = e\\sinh H - H",
      tags: ["Kepler", "elementos orbitales", "On-Rails", "elíptica", "hiperbólica", "Newton-Raphson", "NaN", "time warp"],
      definition:
        "En modo «sobre rieles» (On-Rails, usado en costa en vacío y Time Warp $\\ge 5\\times$), el vector de estado de 64 bits $(\\mathbf{r}, \\mathbf{v})$ se convierte en los seis elementos keplerianos clásicos $(a, e, i, \\Omega, \\omega, M_0)$ para evaluar analíticamente cualquier instante futuro $t$ con cero deriva energética. La rama elíptica ($0 \\le e < 1$) resuelve $M = E - e\\sin E$ por iteraciones de Newton-Raphson, mientras que las trayectorias de llegada a la SOI lunar ($e > 1$) exigen la rama hiperbólica $M_h = e\\sinh H - H$ porque la ecuación elíptica produce NaN en hipérbolas y singularidades cerca de parábolas ($e \\approx 1$).",
      formulas: [
        {
          label: "Conversión vector de estado ↔ elementos keplerianos",
          latex: "(\\mathbf{r}, \\mathbf{v}) \\longleftrightarrow (a, e, i, \\Omega, \\omega, M_0)"
        },
        {
          label: "Ecuación de Kepler elíptica (0 ≤ e < 1)",
          latex: "M = E - e\\sin E"
        },
        {
          label: "Ecuación de Kepler hiperbólica (e > 1, obligatoria al entrar a la SOI lunar)",
          latex: "M_h = e\\sinh H - H"
        }
      ],
      variables: [
        { symbol: "(\\mathbf{r}, \\mathbf{v})", meaning: "Vector de estado posición-velocidad en doble precisión (64 bits)", unit: "m, m/s" },
        { symbol: "a,\\; e,\\; i,\\; \\Omega,\\; \\omega,\\; M_0", meaning: "Semieje mayor, excentricidad, inclinación, longitud nodo ascendente, argumento periapsis, anomalía media inicial", unit: "m, adim., rad" },
        { symbol: "M,\\; E", meaning: "Anomalía media y anomalía excéntrica (órbita elíptica)", unit: "rad" },
        { symbol: "M_h,\\; H", meaning: "Anomalía media hiperbólica y anomalía excéntrica hiperbólica (e > 1)", unit: "rad" }
      ],
      tables: [],
      pending: [],
      grounded:
        "Al entrar y salir de Time Warp, sincronizá la lectura de $(\\mathbf{r}, \\mathbf{v})$ exactamente al final del paso fijo _physics_process, anulando fuerzas residuales y actualizando los parámetros de forma atómica: así evitás las infames «patadas» de velocidad de KSP 1/2 que tiraban estaciones de órbita baja contra la atmósfera. Para evitar ramas separadas y fallos en $e \\approx 1$, SimCore adopta Variables Universales.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Propagación \"sobre rieles\" frente a integradores simplécticos ([image63]–[image67])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.3"
      ],
      related: ["variables-universales-stumpff", "patched-conics-soi", "integradores-orbitales"]
    },

    {
      id: "variables-universales-stumpff",
      category: "orbital",
      chapter: "cap1-2",
      status: "pendiente",
      title: "Propagador por Variables Universales y Funciones de Stumpff",
      symbolLatex: "e = 0{,}7 \\;/\\; 1{,}0 \\;/\\; 1{,}4",
      tags: ["Variables Universales", "Stumpff", "UniversalKeplerPropagator", "singularidad", "parábola", "hipérbola", "On-Rails"],
      definition:
        "Formulación analítica unificada elegida para el propagador On-Rails de OrbitalEngine64 (UniversalKeplerPropagator) en SimCore. Permite propagar órbitas elípticas ($e = 0{,}7$), parabólicas ($e = 1$) e hiperbólicas lunares ($e = 1{,}4$) dentro de un mismo esquema numérico sin discontinuidades ni errores NaN al cruzar $e = 1$, resolviendo la singularidad de la ecuación kepleriana clásica.",
      formulas: [],
      variables: [],
      tables: [],
      pending: [
        {
          scope: "Formulación matemática explícita del propagador por Variables Universales y definición exacta de las funciones de Stumpff",
          text: "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente."
        }
      ],
      grounded:
        "Durante una inyección translunar y el paso por la SOI lunar, tu trayectoria cambia suavemente de elipse a hipérbola pasando muy cerca de $e = 1$. Usar Variables Universales evita «saltos» o crasheos justo en el momento más crítico del encuentro lunar, y es uno de los tests obligatorios de Fase 0 en dotnet test (elipses $e=0{,}7$, parábolas $e=1$ e hipérbolas $e=1{,}4$ sin NaN).",
      sources: [
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.3, § 3, § 6 y § 7"
      ],
      related: ["kepler-eliptica-hiperbolica", "patched-conics-soi"]
    },

    {
      id: "integradores-orbitales",
      category: "orbital",
      chapter: "cap1-2",
      status: "pendiente",
      title: "Integradores Numéricos Orbitales (Euler, RK4, RK45, Verlet y Yoshida-4)",
      symbolLatex: "\\text{RK4} \\;/\\; \\text{RK45} \\;/\\; \\text{Yoshida-4}",
      tags: ["integrador", "RK4", "RK45", "Yoshida-4", "Velocity Verlet", "Euler", "simpléctico", "deriva energética", "CancellationToken"],
      definition:
        "Métodos numéricos que avanzan el estado orbital durante encendidos propulsados, vuelo atmosférico o predicción de maniobras. En órbitas conservativas de dos cuerpos, los integradores simplécticos (Velocity Verlet y Yoshida-4) preservan la estructura hamiltoniana sin deriva secular, mientras que RK4 deriva negativamente y Euler explota. Sin embargo, el informe técnico advierte que Yoshida-4 pierde su propiedad simpléctica cuando actúan fuerzas no conservativas (empuje con masa variable $m(t)$ y arrastre $\\propto -v^2\\hat{\\mathbf{v}}$); por eso SimCore asigna RK4 de paso fijo a tiempo real (_physics_process con substeps en reentrada), RK45 adaptativo al solver asíncrono de maniobras y reserva Yoshida-4 solo para una eventual simulación N-cuerpos conservativa futura.",
      formulas: [],
      variables: [
        { symbol: "\\Delta t", meaning: "Paso temporal de integración", unit: "s" },
        { symbol: "\\left|(E - E_0)/E_0\\right|", meaning: "Error relativo absoluto de energía orbital medido en el benchmark", unit: "adimensional" }
      ],
      tables: [
        {
          title: "Benchmark verificado de integradores (problema de dos cuerpos — [image68])",
          headers: ["Integrador", "Evals / paso", "Error relativo de energía verificado", "Comportamiento y rol en SimCore"],
          rows: [
            ["Euler explícito", "1", "92,1 % en solo 50 órbitas (e = 0,6; Δt = 20 s)", "Inservible: inestable y divergente"],
            ["Velocity Verlet (2.º orden, simpléctico)", "1", "3,19 × 10⁻³ en 300 órbitas (e = 0,7; Δt = 60 s)", "Error acotado sin deriva secular"],
            ["RK4 (4.º orden, no simpléctico)", "4", "1,54 × 10⁻⁴ en órbita 300 (deriva negativa)", "Elegido para tiempo real en _physics_process (con substeps en reentrada)"],
            ["RK45 adaptativo", "Variable", "Control adaptativo de paso", "Elegido para solver predictivo asíncrono de nodos de maniobra (con CancellationToken atado a _ExitTree())"],
            ["Yoshida-4 (4.º orden, simpléctico)", "3 (−25 % vs RK4)", "2,26 × 10⁻⁶ en órbita 300 (68× mejor que RK4; 166.077 pasos)", "Solo si en el futuro se migra a N-cuerpos conservativo puro"]
          ]
        }
      ],
      pending: [
        {
          scope: "Ecuaciones explícitas paso a paso y coeficientes numéricos de RK4, RK45 adaptativo, Velocity Verlet y Yoshida-4",
          text: "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente."
        }
      ],
      grounded:
        "Te ahorra caer en una trampa sutil: en papel, Yoshida-4 aplasta a RK4 en 300 órbitas conservativas, pero en nuestro juego las órbitas en vacío corren On-Rails (error cero), así que el integrador numérico trabaja justamente cuando hay motor encendido o aire frenando la nave —donde Yoshida-4 ya no es simpléctico—. Usar RK4 fijo en vuelo activo y RK45 asíncrono para predecir maniobras es más limpio, estable y evita congelar la interfaz (atando el CancellationToken a _ExitTree() para no romper la recarga de AssemblyLoadContext en Godot 4).",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Propagación \"sobre rieles\" frente a integradores simplécticos ([image68])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.3 y § 3"
      ],
      related: ["kepler-eliptica-hiperbolica", "variables-universales-stumpff", "patched-conics-soi"]
    },

    {
      id: "leyes-escalado-1-5",
      category: "orbital",
      chapter: "cap1-2",
      status: "verificado",
      title: "Leyes de Escalado Planetario (1:S) y Calibración 1:5 (SimRulesConfig)",
      symbolLatex: "\\mu = g R^2,\\; v_{\\text{orb}} \\propto \\sqrt{R},\\; q_s \\times S^{1{,}5}",
      tags: ["escala 1:5", "SimRulesConfig", "Droo", "Kerbin", "calibración", "SSTO", "11,18x", "atmósfera burbuja", "Carbon-High"],
      definition:
        "Si se conserva la gravedad superficial real ($9{,}81\\text{ m/s}^2$ en la Tierra y $1{,}62\\text{ m/s}^2$ en la Luna) y se reduce el radio planetario $R$ por un factor $1:S$, el parámetro gravitatorio escala como $\\mu = g R^2$ y la velocidad orbital circular se reduce proporcionalmente a $\\sqrt{R}$ (factor $1/\\sqrt{S}$). En escala 1:5 sin calibración física, la física real colapsa: el $\\Delta v$ a LEO baja a $\\sim 4.500\\text{–}4.700\\text{ m/s}$ (con Kerolox $300\\text{ s}$, $MR = e^{4600/2943} = 4{,}77$, permitiendo un SSTO trivial de acero 301 con $\\varepsilon = 0{,}12 \\implies MR_{\\max} = 8{,}33$), el calentamiento Sutton-Graves cae por $5^{-1{,}5} = 0{,}0894$ (de $161{,}2$ a $16{,}6\\text{ W/cm}^2$, volviendo inútiles a Avcoat y PICA-X) y una atmósfera de $85\\text{–}100\\text{ km}$ ocupa el $7{,}8\\,\\%$ del radio. Por eso SimRulesConfig aplica tres leyes obligatorias de calibración.",
      formulas: [
        {
          label: "Escalado gravitatorio y de velocidad orbital conservando g superficial",
          latex: "\\mu = g R^2, \\qquad v_{\\text{orb}} \\propto \\sqrt{R} \\propto \\frac{1}{\\sqrt{S}}"
        },
        {
          label: "Las 3 leyes obligatorias de calibración en SimRulesConfig para escala 1:S (ej. S = 5)",
          latex: "\\varepsilon \\times (2{,}2\\text{ a }2{,}5) \\;\\;\\text{(y/o } I_{sp} \\times 0{,}65\\text{)}, \\qquad q_s \\times S^{1{,}5} \\;\\;(11{,}18\\times,\\; v_{\\text{eq}} = v\\sqrt{S}), \\qquad H \\times (0{,}75\\text{ a }0{,}80)"
        }
      ],
      variables: [
        { symbol: "S", meaning: "Factor de reducción de radio planetario (S = 5 en modo calibrado por defecto; S = 1 en realista)", unit: "adimensional" },
        { symbol: "R", meaning: "Radio planetario escalado (Tierra 1:5 = 1.274 km; radio lunar referencia ~1:5 Juno = 351 km)", unit: "km / m" },
        { symbol: "S^{1{,}5}", meaning: "Factor multiplicador de Sutton-Graves (11,18× en 1:5; equivalente a evaluar con v_eq = v√S)", unit: "adimensional" },
        { symbol: "0{,}75\\text{–}0{,}80", meaning: "Factor de compresión vertical de la altitud geopotencial (0,78× en Fase 0, tope ~65–75 km)", unit: "adimensional" }
      ],
      tables: [
        {
          title: "Comparativa verificada de escalas planetarias",
          headers: ["Referencia de escala", "Radio Tierra", "Velocidad LEO", "Periodo LEO", "Altura atmósfera", "Radio Luna"],
          rows: [
            ["Escala Real (1:1)", "6.371 km", "7.789 m/s (200 km)", "88,4 min", "100 km", "1.737 km"],
            ["Juno: New Origins (Droo, ~1:5)", "1.274 km", "3.402 m/s (100 km; INFORME cita 3.406 m/s)", "42,3 min", "78,1 km", "351 km"],
            ["Kerbal Space Program (Kerbin, ~1:10,6)", "600 km", "2.279 m/s (80 km)", "31,2 min", "70,0 km", "200 km"],
            ["Spaceflight Simulator (~1:20)", "315 km", "1.667 m/s (35 km)", "22,0 min", "30,0 km", "86,5 km"]
          ]
        }
      ],
      pending: [],
      grounded:
        "Fue el hallazgo más importante de la auditoría técnica (Carbon-High): achicar los planetas a 1:5 hace que los lanzamientos sean ágiles en vez de durar 10 minutos, pero si no recalibrás $\\varepsilon$, Sutton-Graves y la altura atmosférica, rompés toda la progresión del juego porque cualquier lata de acero llegaría a órbita en una etapa y reentraría de la Luna sin escudo ablativo. Con estas 3 reglas + tests xUnit en Fase 0, la escala 1:5 conserva intacta la dificultad ingenieril del mundo real.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § La decisión crítica: escala real 1:1 frente a sistemas reescalados ([image78]–[image80])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.1, § 6 y § 7"
      ],
      related: ["tsiolkovski-escalonamiento", "sutton-graves", "atmosfera-1976", "horizon-map-lola"]
    },

    /* ========================================================================
     * 5. MATERIALES ESTRUCTURALES Y TPS
     * ====================================================================== */
    {
      id: "aleaciones-criogenicas-titanio",
      category: "materiales",
      chapter: "cap1-2",
      status: "verificado",
      title: "Aleaciones Estructurales, Resistencia Específica y «Trampa del Titanio»",
      symbolLatex: "\\text{Límite elástico} / \\text{Densidad}",
      tags: ["materiales", "304L", "301", "316L", "Al 2219", "Al-Li 2195", "FSW", "Ti-6Al-4V", "trampa del titanio", "CFRP", "Inconel", "niobio"],
      definition:
        "La metalurgia aeroespacial gobierna directamente el coeficiente estructural $\\varepsilon$, el comportamiento criogénico (hasta $20\\text{ K}$ en $\\text{LH}_2$) y las incompatibilidades químicas de los tanques. La eficiencia estructural se compara mediante la resistencia específica a fluencia (límite elástico dividido por densidad, en $\\text{kN}\\cdot\\text{m/kg}$). Un caso icónico es la «trampa del titanio» (Ti-6Al-4V): pese a su alta resistencia específica en catálogo ($198{,}6\\text{ kN}\\cdot\\text{m/kg}$), absorbe hidrógeno formando hidruros frágiles al calentarse y es problemático en servicio criogénico directo con LOX.",
      formulas: [
        {
          label: "Resistencia específica a fluencia (criterio gráfico [image69])",
          latex: "\\text{Resistencia específica} = \\frac{\\text{Límite elástico}}{\\text{Densidad}} \\quad \\left[\\text{kN}\\cdot\\text{m/kg}\\right]"
        }
      ],
      variables: [],
      tables: [
        {
          title: "Aleaciones y compuestos estructurales verificados ([image69] y prosa)",
          headers: ["Material", "Densidad", "Límite elástico / Rotura", "Resist. esp. (kN·m/kg)", "Restricciones y requisitos en el juego"],
          rows: [
            ["Acero Inox 304L (recocido, RT)", "—", "~170 MPa / 485 MPa", "21,3", "Estructura FCC sin fractura frágil hasta 4 K (+~50 % en frío); vulnerable a fragilización por H₂ (usar 316L para LH₂ largo plazo)"],
            ["Acero Inox 301 Full-Hard (RT)", "8,08 g/cm³", "965 MPa mín. NASA / 1.300–1.400 MPa", "119,4", "Resiste oxidación hasta 820–900 °C (reentrada); soldadura y >~400 °C recocen el endurecimiento; vulnerable a H₂"],
            ["Aluminio 2219-T87 (RT)", "2,84 g/cm³", "~393 MPa / 476 MPa", "138,4", "Soldable por arco (retiene ~55 % en soldadura); probado de 422 K a 20 K (Transbordador, domos SLS)"],
            ["Al-Li 2195-T8 (Temp. ambiente)", "2,70 g/cm³", "540–570 MPa", "205,6", "−5 % densidad y +30–40 % resistencia vs 2219; se agrieta con soldadura por fusión → obliga a desbloquear FSW"],
            ["Al-Li 2195-T8 (Criogénico 20 K)", "2,70 g/cm³", "724 MPa / 859 MPa (+39,9 %; 650–680 MPa a 77 K)", "268,1", "Líder en tanques criogénicos metálicos (ahorró >3.000 kg en tanque del Transbordador; usado en Falcon 9)"],
            ["Titanio Ti-6Al-4V (RT) — Trampa", "4,43 g/cm³", "~880 MPa (crece a 20 K con menos ductilidad)", "198,6", "NO apto con LOX directo y forma hidruros frágiles con H₂; reservado a soportes aislantes, herrajes y COPV de helio"],
            ["CFRP IM7/8552 (Compuesto)", "1,56–1,58 g/cm³", "~979 MPa tejido (2.207–2.724 MPa unidir. 0°)", "~628 (tracción)", "Ideal para cofias, interetapas y sólidos; epoxi tolera solo ~121 °C continuos; en tanques exige barrera LOX/H₂"]
          ]
        }
      ],
      pending: [],
      grounded:
        "En lugar de «desbloquear tecnología pagando puntos mágicos», la tabla de materiales convierte la metalurgia en decisiones tangibles: si construís un tanque de LOX en titanio confiando solo en su ficha de resistencia, fallará en ensayos criogénicos; para usar el livianísimo Al-Li 2195 tenés que desbloquear soldadura por fricción-agitación (FSW). Además, en toberas se abre una rama propia: grafito barato, Inconel 718/625, Haynes 230, niobio C-103 con siliciuro (solo vacío: se oxida en aire >~400 °C), carbono-carbono y renio-iridio.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Materiales estructurales, criogenia y la \"trampa del titanio\" ([image69])"
      ],
      related: ["tsiolkovski-escalonamiento", "propelentes-boiloff", "ciclos-motor"]
    },

    {
      id: "sistemas-tps",
      category: "materiales",
      chapter: "cap1-2",
      status: "verificado",
      title: "Sistemas de Protección Térmica (TPS) para Reentrada",
      symbolLatex: "\\text{LI-900} \\rightarrow \\text{Avcoat} \\rightarrow \\text{PICA-X}",
      tags: ["TPS", "escudo térmico", "LI-900", "RCC", "TUFROC", "Avcoat", "PICA", "PICA-X", "ablativo", "radiativo"],
      definition:
        "Familia de materiales diseñados para resistir las cargas aerotermodinámicas de reentrada atmosférica mediante aislamiento radiativo reutilizable (eficaz en retornos desde LEO a $\\sim 7{,}8\\text{ km/s}$) o mediante ablación de un solo uso por carbonización y pirólisis (indispensable en retornos lunares a $\\sim 11\\text{ km/s}$ debido al exponente $V^3$ de Sutton-Graves). En Capítulo 1 (Producto 1.0) se integran 2 TPS core calibrados para que LI-900 falle en retorno lunar y Avcoat/PICA-X sobreviva.",
      formulas: [],
      variables: [],
      tables: [
        {
          title: "Sistemas TPS verificados",
          headers: ["Sistema TPS", "Densidad (g/cm³)", "Límite térmico / Flujo máx.", "Mecanismo y reutilización", "Uso real y rol en el juego"],
          rows: [
            ["Losetas cerámicas LI-900 (sílice 100 %)", "0,144", "1.590 K (múltiple) / 1.760 K (único)", "Aislante radiativo; reutilizable (~100 vuelos), frágil ante impactos", "Transbordador Espacial; eficaz solo para retornos desde LEO"],
            ["Carbono-Carbono Reforzado (RCC)", "1,60", "~1.771 °C (3.220 °F)", "Radiativo alta temp.; reutilización limitada, coste y plazo extremos", "Nariz y bordes de ataque del Transbordador; pesado y carísimo"],
            ["TUFROC (cerámico-carbono NASA)", "0,40", "2.400–2.800 K en estancamiento", "Reutilizable; 4× más ligero y ~100× más barato que RCC", "X-37B y Dream Chaser; gama alta reutilizable"],
            ["Avcoat (epoxi-novolac en panal)", "0,50 (Apollo)", "~350 W/cm² (retorno lunar); 2.500–3.000 °C", "Ablativo de un solo uso (carbonización y pirólisis)", "Apollo y Orion; primer escudo capaz de volver de la Luna"],
            ["PICA / PICA-X (carbono fenólico impregnado)", "0,25–0,27", "> 1.000–1.500 W/cm²", "Ablativo ultraligero de gran eficiencia másica", "Stardust, MSL, Mars 2020 y SpaceX Dragon; escudo ligero óptimo para retorno lunar"]
          ]
        }
      ],
      pending: [],
      grounded:
        "Traduce directamente los W/cm² de Sutton-Graves en decisiones de masa y misión: si volvés de LEO podés ahorrar con losetas reutilizables LI-900, pero cuando vuelvas de la Luna esas losetas no alcanzan y tenés que pagar masa de un escudo ablativo Avcoat o investigar PICA-X para bajar a casi la mitad la densidad del escudo térmico (de 0,50 g/cm³ en Avcoat a 0,25–0,27 g/cm³ en PICA/PICA-X).",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Sistemas de Protección Térmica (TPS) para el regreso lunar",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.2.1, § 4 (Fase 2) y § 7"
      ],
      related: ["sutton-graves", "reentrada-crossflow-newton", "leyes-escalado-1-5"]
    },

    /* ========================================================================
     * 6. ENTORNO LUNAR, ISRU Y SOPORTE VITAL (CAP. 2)
     * ====================================================================== */
    {
      id: "entorno-termico-polar-lunar",
      category: "lunar",
      chapter: "cap2",
      status: "verificado",
      title: "Entorno Térmico Lunar (LRO Diviner), Iluminación Polar y Cráteres PSR",
      symbolLatex: "R_M = 1.737{,}4\\text{ km},\\quad g = 1{,}625\\text{ m/s}^2",
      tags: ["Luna", "Diviner", "Shackleton", "Connecting Ridge", "PSR", "Cabeus", "LCROSS", "hielo", "torre 2 m", "30 K"],
      definition:
        "La Luna ($R_M = 1.737{,}4\\text{ km}$, $g = 1{,}625\\text{ m/s}^2$, vacío total, inclinación axial $\\sim 1{,}54^\\circ$) presenta un contraste térmico extremo registrado por el radiómetro Diviner de NASA LRO. En el ecuador, los ciclos día/noche de $\\sim 14\\text{ días}$ ($\\sim 350\\text{ h}$ de oscuridad) producen un salto de $295\\text{ K}$ ($96\\text{ K}$ a $391\\text{ K}$). En las crestas polares sur, elevar paneles solares solo $2\\text{ m}$ otorga $85{,}5\\text{–}88{,}0\\,\\%$ de luz anual y recorta hasta un $70\\,\\%$ la oscuridad continua, a pocos kilómetros de Regiones Permanentemente Sombreadas (PSR) a $30\\text{ K}$ ($-243\\,{}^\\circ\\text{C}$) donde el impacto LCROSS en Cabeus ($2{,}5\\text{ km/s}$) midió $5{,}6 \\pm 2{,}9\\,\\%$ de hielo de agua en masa.",
      formulas: [],
      variables: [
        { symbol: "R_M", meaning: "Radio medio lunar en escala real 1:1", unit: "1.737,4 km" },
        { symbol: "g", meaning: "Gravedad superficial lunar", unit: "1,625 m/s²" },
        { symbol: "30\\text{ K}", meaning: "Temperatura constante en cráteres PSR (−243 °C, trampas frías de volátiles)", unit: "K" }
      ],
      tables: [
        {
          title: "Amplitud térmica de la superficie lunar (LRO Diviner — [image72])",
          headers: ["Latitud / Región", "Temperatura mínima", "Temperatura máxima", "Amplitud por ciclo"],
          rows: [
            ["Ecuador (0°)", "96 K (−177 °C)", "391 K (+118 °C; extremos 387–397 K)", "Δ 295 K"],
            ["Latitud media (45°)", "89 K", "350 K", "Δ 261 K"],
            ["Región polar (85°)", "61 K", "182 K", "Δ 121 K"],
            ["Cráter PSR (trampa fría)", "30 K (−243 °C)", "30 K (constante)", "Δ 0 K"]
          ]
        },
        {
          title: "Oscuridad continua máxima en sitios polares: suelo vs. torre de 2 m ([image72])",
          headers: ["Emplazamiento polar", "Luz anual", "Oscuridad a ras (0 m)", "Oscuridad en torre de 2 m", "Reducción"],
          rows: [
            ["Shackleton (Polo Sur)", "85,5 %", "221 h", "66 h", "−70 %"],
            ["Connecting Ridge C1 (Polo Sur)", "88,0 %", "268 h", "112 h", "−58 %"],
            ["Whipple (Polo Norte)", "85,1 %", "101 h", "101 h", "0 %"],
            ["Peary (Polo Norte)", "77,1 %", "334 h", "124 h", "−63 %"],
            ["Connecting Ridge C2 (Polo Sur)", "78,1 %", "166 h", "165 h", "−1 %"],
            ["Hinshelwood (Polo Norte)", "81,6 %", "392 h", "203 h", "−48 %"]
          ]
        }
      ],
      pending: [],
      grounded:
        "Esta geografía crea un dilema estratégico brillante sin inventar nada: aterrizar en el ecuador es más fácil orbitalmente pero te condena a 350 horas de noche helada; en cambio, el borde de Shackleton o Connecting Ridge te da luz casi continua con una torre de 2 metros y hielo a pocos kilómetros adentro de los cráteres PSR a 30 K, donde tus rovers deben entrar a trabajar en frío criogénico extremo.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Ingeniería de la base lunar, § Extremos térmicos, polvo abrasivo y el dilema geográfico polar ([image70]–[image72])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.1"
      ],
      related: ["horizon-map-lola", "radiacion-energia-habitats", "isru-ilmenita-ffc-moe"]
    },

    {
      id: "regolito-terramecanica",
      category: "lunar",
      chapter: "cap2",
      status: "pendiente",
      title: "Perfil de Densidad del Regolito y Terramecánica Lunar",
      symbolLatex: "\\rho(z) = 1{,}92\\,\\frac{z + 12{,}2}{z + 18}",
      tags: ["regolito", "densidad", "Apollo", "terramecánica", "cohesión", "fricción interna", "polvo abrasivo", "rovers", "pluma"],
      definition:
        "Caracterización geotécnica del suelo lunar a partir de muestras Apollo. Los primeros $30\\text{ cm}$ exhiben una densidad aparente de $1{,}53\\text{–}1{,}63\\text{ g/cm}^3$, creciendo con la profundidad $z$ (en cm) según el ajuste empírico $\\rho(z)$, con cohesión muy baja ($0\\text{–}0{,}34\\text{ kPa}$) y ángulo de fricción interna de $35^\\circ \\pm 4^\\circ$. Cargado electrostáticamente por radiación solar, el polvo fino es altamente abrasivo, se adhiere a radiadores/paneles y sale proyectado a alta velocidad por el chorro de los motores al alunizar.",
      formulas: [
        {
          label: "Perfil de densidad aparente del regolito con la profundidad (ajuste de muestras Apollo)",
          latex: "\\rho(z) = 1{,}92\\,\\frac{z + 12{,}2}{z + 18}"
        }
      ],
      variables: [
        { symbol: "z", meaning: "Profundidad medida desde la superficie del regolito", unit: "cm" },
        { symbol: "\\rho(z)", meaning: "Densidad aparente del regolito a la profundidad z (primeros 30 cm: 1,53–1,63 g/cm³)", unit: "g/cm³" }
      ],
      tables: [
        {
          title: "Parámetros geotécnicos verificados del regolito lunar (muestras Apollo)",
          headers: ["Propiedad", "Valor verificado"],
          rows: [
            ["Densidad aparente (primeros 30 cm)", "1,53–1,63 g/cm³"],
            ["Cohesión", "0–0,34 kPa (muy baja)"],
            ["Ángulo de fricción interna", "35° ± 4°"]
          ]
        }
      ],
      pending: [
        {
          scope: "Ecuaciones completas de terramecánica lunar para rovers (hundimiento de rueda, tracción y resistencia a la rodadura) y modelo cuantitativo de eyección de polvo por pluma de aterrizaje",
          text: "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente."
        }
      ],
      grounded:
        "El perfil $\\rho(z)$ sirve para calcular cuánta masa real excavás al cubrir hábitats o alimentar plantas ISRU, mientras que el polvo levantado por los cohetes obliga al jugador a pavimentar pistas sinterizadas alejadas de sus paneles solares y laboratorios. Las ecuaciones de interacción rueda-regolito para rovers de Capítulo 2 quedan marcadas como pendientes hasta validarlas.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Extremos térmicos, polvo abrasivo y el dilema geográfico polar ([image73]–[image74])"
      ],
      related: ["isru-ilmenita-ffc-moe", "radiacion-energia-habitats"]
    },

    {
      id: "radiacion-energia-habitats",
      category: "lunar",
      chapter: "cap2",
      status: "pendiente",
      title: "Radiación Lunar (GCR/SPE), Blindaje, Energía de Base y Hábitats Inflables",
      symbolLatex: "1.369\\;\\mu\\text{Sv/día},\\quad 40\\text{ kW},\\quad 13{,}44\\text{ MWh}",
      tags: ["radiación", "GCR", "SPE", "Chang'e 4", "LND", "regolito", "Kilopower", "FSP", "wadi térmico", "TransHab", "Kevlar"],
      definition:
        "Sin atmósfera ni magnetosfera, la superficie lunar recibe rayos cósmicos galácticos (GCR) continuos y eventos súbitos de partículas solares (SPE). El dosímetro LND de Chang'e 4 midió $1.369\\,\\mu\\text{Sv/día}$ ($\\sim 57{,}1 \\pm 10{,}6\\,\\mu\\text{Sv/h}$, unas $2{,}6\\times$ la dosis en la ISS), equivalente a $380\\text{–}500\\text{ mSv/año}$ sin blindaje frente al límite profesional de NASA de $\\sim 600\\text{ mSv}$. A la vez, sostener $40\\text{ kW}$ continuos durante una noche ecuatorial de $14\\text{ días}$ consume $13{,}44\\text{ MWh}$ ($17{,}5\\text{–}20\\text{ MWh}$ con márgenes de $30\\text{–}50\\,\\%$), impulsando torres solares polares, wadis térmicos o fisión nuclear FSP/Kilopower, junto a hábitats inflables tipo TransHab ($>3\\times$ volumen presurizado por masa similar).",
      formulas: [],
      variables: [],
      tables: [
        {
          title: "Parámetros verificados de dosimetría, blindaje, energía y hábitats lunares",
          headers: ["Subsistema", "Dato verificado", "Aplicación en base lunar (Cap. 2)"],
          rows: [
            ["Dosis GCR en superficie (Chang'e 4 LND)", "1.369 µSv/día (~57,1 ± 10,6 µSv/h; 2,6× ISS); 380–500 mSv/año", "Acercamiento rápido al límite de carrera NASA (~600 mSv/astronauta)"],
            ["Refugio de tormenta solar (SPE)", "Camisa de agua/suministros de 5–7,6 cm (~12 g/cm²)", "Protege 72 h a la tripulación tras una alerta SPE de 30 minutos"],
            ["Blindaje de regolito", "80 cm (estancias de meses) · 2 m (~300 g/cm², permanente) · pocos cm (micrometeoroides)", "Espesores intermedios mal dimensionados generan radiación secundaria al interactuar los GCR con la roca"],
            ["Demanda nocturna ecuatorial", "40 kW continuos × 14 días = 13,44 MWh (17,5–20 MWh útiles con margen 30–50 %)", "Masa de baterías prohibitiva para lanzadores químicos"],
            ["Wadis térmicos sinterizados", "~25 W/m² liberados de forma constante", "Mantienen rovers a 243 K durante la noche lunar"],
            ["Reactor nuclear FSP / Kilopower", "40 kW eléctricos continuos durante 10 años", "Independencia total de la iluminación solar"],
            ["Hábitat inflable tipo TransHab", "> 3× volumen presurizado vs. cilindro rígido de Al por masa similar", "Núcleo rígido + Nomex + vejigas herméticas + Kevlar (1 atm) + Nextel/espuma + MLI"]
          ]
        }
      ],
      pending: [
        {
          scope: "Función continua de atenuación de dosis GCR/SPE según espesor de blindaje (incluyendo la curva de producción de radiación secundaria en espesores intermedios de regolito)",
          text: "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente."
        }
      ],
      grounded:
        "Sostiene una progresión constructiva creíble para Capítulo 2: primero sobrevivís con hábitats inflables y refugio de agua ante alertas SPE de 30 minutos; luego excavás 80 cm y hasta 2 metros de regolito encima (evitando espesores intermedios peligrosos) y elegís entre torres solares polares con wadis térmicos o un reactor de fisión de 40 kW.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Radiación espacial, energía nocturna y arquitectura de hábitats ([image77])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.1"
      ],
      related: ["entorno-termico-polar-lunar", "regolito-terramecanica", "eclss-bvad-bosch"]
    },

    {
      id: "isru-ilmenita-ffc-moe",
      category: "lunar",
      chapter: "cap2",
      status: "pendiente",
      title: "Cadenas ISRU (Ilmenita, Carbotérmica, FFC-Cambridge, MOE) y Construcción Lunar",
      symbolLatex: "\\text{FeTiO}_3 + \\text{H}_2 \\rightarrow \\text{Fe} + \\text{TiO}_2 + \\text{H}_2\\text{O}",
      tags: ["ISRU", "ilmenita", "ROxygen", "carbotérmica", "FFC-Cambridge", "MOE", "sinterización", "Lunamer", "geopolímero", "oxígeno"],
      definition:
        "Conjunto de procesos químicos, electrolíticos y térmicos de utilización de recursos in situ (ISRU) para extraer oxígeno, agua y materiales estructurales del regolito lunar (rico en óxidos FeO, SiO₂ y TiO₂) y del hielo polar PSR. Como el oxígeno conforma más del $75\\,\\%$ de la masa de propelente en Methalox y más del $85\\,\\%$ en Hydrolox, producirlo en la Luna rompe la dependencia de lanzar $167\\text{ t}$ desde la Tierra por cada tonelada entregada en superficie.",
      formulas: [
        {
          label: "Reducción de ilmenita con hidrógeno (proceso temprano, 700–1.000 °C)",
          latex: "\\text{FeTiO}_3 + \\text{H}_2 \\longrightarrow \\text{Fe} + \\text{TiO}_2 + \\text{H}_2\\text{O}"
        }
      ],
      variables: [],
      tables: [
        {
          title: "Procesos ISRU y de construcción lunar verificados",
          headers: ["Proceso", "Materia prima y temperatura", "Productos obtenidos", "Ventajas y retos verificados"],
          rows: [
            ["Extracción térmica de hielo PSR", "Regolito helado polar (~5,6 % H₂O en Cabeus)", "Agua potable; H₂ y O₂ por electrólisis", "Alta pureza y fuente de H₂; exige minería robótica a 30 K y alta potencia para licuar H₂"],
            ["Reducción de ilmenita con H₂", "Ilmenita / FeO; 700–1.000 °C", "Agua (electrolizada a O₂ + H₂ reciclado) y hierro", "Tecnología temprana más simple; rendimiento ~1–2 % masa del suelo (NASA ROxygen), depende de la veta"],
            ["Reducción carbotérmica (metano)", "Óxidos de Fe y Si en regolito polar", "Agua (→ O₂) reciclando metano", "Funciona en tierras altas polares sin depender de ilmenita"],
            ["Electrólisis en sales fundidas (FFC-Cambridge)", "Cualquier regolito + baño de CaCl₂; ~900 °C", "O₂ puro directo + polvo de aleaciones metálicas", "Reduce casi todos los óxidos sin electrólisis aparte; ideal para bases maduras"],
            ["Electrólisis de regolito fundido (MOE)", "Regolito fundido puro; > 1.500 °C", "O₂ y metales puros sin reactivos terrestres", "Consumo térmico extremo y desgaste corrosivo de ánodos y crisoles"],
            ["Sinterización solar 3D", "Regolito + luz concentrada (Fresnel); 1.050–1.300 °C", "Ladrillos, pistas y barreras antipolvo (< 5 MPa inicial)", "Cero consumibles terrestres; baja resistencia mecánica inicial por porosidad entre capas"],
            ["Hormigón geopolímero («Lunamer»)", "98 % regolito + 2 % activador alcalino y fibra de basalto", "Bóvedas y muros (> 90 MPa a 28 días; 20 MPa en 4 h)", "Mínima masa importada, gran resistencia a compresión y < 5 % pérdida tras 180 ciclos térmicos"]
          ]
        }
      ],
      pending: [
        {
          scope: "Rendimientos másicos exactos, consumos energéticos específicos y ecuaciones de proceso para reducción carbotérmica, FFC-Cambridge y MOE",
          text: "Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente."
        }
      ],
      grounded:
        "Es el cierre del bucle industrial de Capítulo 2: apenas fabricás tu propio LOX lunar ahorrás entre el 75 % y el 85 % de la masa de propelente de retorno, y con sinterización Fresnel + geopolímero Lunamer levantás pistas antipolvo y bóvedas resistentes usando 98–100 % suelo local.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Cadenas industriales ISRU y soporte vital cerrado (ECLSS) ([image75], [image77])"
      ],
      related: ["entorno-termico-polar-lunar", "propelentes-boiloff", "regolito-terramecanica"]
    },

    {
      id: "eclss-bvad-bosch",
      category: "lunar",
      chapter: "cap2",
      status: "verificado",
      title: "Soporte Vital Cerrado (ECLSS / NASA BVAD) y Reacción de Bosch",
      symbolLatex: "\\text{CO}_2 + 2\\text{H}_2 \\rightarrow \\text{C(s)} + 2\\text{H}_2\\text{O}",
      tags: ["ECLSS", "NASA BVAD", "Bosch", "Sabatier", "BPA", "OGA", "CDRA", "LiOH", "oxígeno", "agua", "alimentos"],
      definition:
        "Balances metabólicos diarios por astronauta basados en el documento NASA BVAD (Baseline Values and Assumptions Document) y los hitos de la Estación Espacial Internacional, escalonados en tres generaciones tecnológicas: lazo abierto (Apollo), regenerativo tipo ISS (incluyendo el hito NASA de junio de 2023 de $98\\,\\%$ de recuperación de agua mediante Procesador de Salmuera BPA) y base lunar avanzada con reactor Bosch ($>75\\text{–}100\\,\\%$ de recuperación de $\\text{O}_2$ desde $\\text{CO}_2$, generando residuo de carbono sólido que ensucia el catalizador a $\\sim 1\\text{ kg/día}$).",
      formulas: [
        {
          label: "Reacción global del Reactor Bosch (recuperación avanzada de O₂ vía H₂O)",
          latex: "\\text{CO}_2 + 2\\text{H}_2 \\longrightarrow \\text{C(s)} + 2\\text{H}_2\\text{O}"
        }
      ],
      variables: [],
      tables: [
        {
          title: "Balances diarios por astronauta y progresión ECLSS (NASA BVAD)",
          headers: ["Recurso vital", "Tasa diaria / astronauta", "Tier 1: Lazo abierto (Apollo)", "Tier 2: Regenerativo ISS", "Tier 3: Base lunar avanzada"],
          rows: [
            ["Oxígeno (O₂)", "0,82–0,89 kg/día (+0,011 kg/día fugas)", "Tanques presurizados (+0,4 kg tanque/kg O₂)", "Electrólisis OGA (3,57 kW activos) + ~42–51 % desde CO₂ vía Sabatier", "Reactor Bosch (>75–100 %; carbono ensucia catalizador ~1 kg/día) + O₂ de ISRU"],
            ["Dióxido de carbono (CO₂)", "1,04–1,08 kg/día exhalados", "Cartuchos desechables de LiOH (~1,1–1,5 kg/persona-día)", "Captura regenerativa (CDRA) + Sabatier (ventea o usa CH₄)", "Reactor Bosch (378,5 kg de C sólido en 730 d para 4 tripulantes vs. 552,6 kg CH₄ en Sabatier) + plantas"],
            ["Agua (H₂O)", "4,35 kg/día totales (2,0 bebida, 0,5 rehidratación, 0,4 higiene, 0,3 inodoro, resto comida/metabólica)", "Suministro 100 % terrestre (+0,2 kg tanque/kg agua)", "Destilación + BPA: 98 % recuperación (NASA jun. 2023; recorta pérdidas en 2/3 frente a 94 %)", "Lazo del 98 % repuesto con hielo lunar de PSR"],
            ["Alimentos", "1,83–2,39 kg/día empaquetados (1,51 kg consumidos)", "Raciones deshidratadas 100 % terrestres", "Reabastecimiento orbital de carga", "Cultivos biorregenerativos (hasta 6,66 kg/día de biomasa no comestible a reciclar)"]
          ]
        }
      ],
      pending: [],
      grounded:
        "Te da las tasas exactas en kg/día para simular la supervivencia de la tripulación sin inventar consumos arbitrarios: pasar del 94 % al 98 % en reciclaje de agua con el BPA recorta a un tercio las reposiciones desde la Tierra, y saltar de Sabatier a Bosch recupera casi todo el oxígeno a cambio del mantenimiento real de limpiar el carbono sólido del catalizador.",
      sources: [
        "Simulador Espacial Realista en Godot.md · § Cadenas industriales ISRU y soporte vital cerrado (ECLSS) ([image76])",
        "INFORME_VIABILIDAD_Y_ROADMAP.md · § 2.1"
      ],
      related: ["isru-ilmenita-ffc-moe", "radiacion-energia-habitats", "entorno-termico-polar-lunar"]
    }
  ]
};
