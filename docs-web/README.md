# Explorador Espacial — Web Técnica de Definiciones y Fórmulas (`docs-web/`)

Sitio estático 100 % offline que centraliza las definiciones técnicas, fórmulas aeroespaciales, tablas de constantes y reglas de arquitectura verificadas del proyecto **Explorador Espacial**.

Todas las entradas están respaldadas directamente por los documentos fuente del repositorio:
- `Simulador Espacial Realista en Godot.md` (incluyendo las 74 fórmulas PNG `[image3]`–`[image81]` y los 7 diagramas/gráficos verificados)
- `INFORME_VIABILIDAD_Y_ROADMAP.md`

Bajo política estricta de **tolerancia cero a inventos**, cualquier concepto mencionado en la documentación que todavía no tenga fórmula, constante o especificación verificada incluye el bloque destacado:

> `Pendiente: sin información verificada sobre este concepto todavía, se agregará manualmente.`

---

## 1. Cómo abrir la web

### Opción A — Doble clic directo (`file://`, sin servidor ni internet)
1. Abrí el Explorador de archivos en `docs-web/`.
2. Hacé **doble clic en `index.html`**.

La web no utiliza `fetch()`, ni `<script type="module">`, ni CDNs externos: los datos viven en `data/entries.js` (`window.EXPLORADOR_DOCS`) y KaTeX v0.16.11 junto con sus 20 fuentes `.woff2` están empaquetados localmente en `vendor/katex/`.

### Opción B — Servidor HTTP local (un solo comando)
Desde la raíz del repositorio (`ExploradorEspacial/`), ejecutá:

```powershell
python -m http.server 8080 --directory docs-web
```

Luego abrí en tu navegador: `http://localhost:8080`

---

## 2. Funcionalidades de navegación

- **Buscador en tiempo real** (`/` para enfocar, `Esc` para limpiar): busca por título, símbolo LaTeX, definición, tablas, etiquetas (`tags`) y fuentes.
- **Filtros combinables** en la barra lateral:
  - **Estado de verificación:** `Todos`, `Verificado` (18 entradas completas), `Con pendiente` (13 entradas con bloque `Pendiente:`).
  - **Alcance del roadmap:** `Todos`, `Cap. 1 (1.0)`, `Cap. 2 (Lunar)`.
  - **Categorías:** 6 categorías técnicas con contador en vivo.
- **Acciones por entrada:** botón **Copiar LaTeX** (general y por ecuación individual), botón **# Enlace** para copiar ancla directa `#id`, enlaces cruzados entre conceptos relacionados y alternador de **Modo oscuro / Modo claro**.

---

## 3. Estructura de archivos

```text
docs-web/
├── index.html                   # Estructura HTML5 semántica (carga scripts locales clásicos)
├── css/
│   └── styles.css               # Tema oscuro aeroespacial + modo claro, diseño responsive e impresión
├── js/
│   └── app.js                   # Búsqueda, filtros, renderizado KaTeX, copiado LaTeX/#id y tema
├── data/
│   └── entries.js               # Catálogo completo en window.EXPLORADOR_DOCS (31 entradas)
├── vendor/
│   └── katex/                   # KaTeX v0.16.11 local 100 % offline
│       ├── katex.min.css
│       ├── katex.min.js
│       ├── contrib/
│       │   └── auto-render.min.js
│       └── fonts/               # 20 fuentes KaTeX *.woff2
└── README.md                    # Esta guía
```

---

## 4. Cómo completar bloques `Pendiente` o agregar nuevas entradas

Todo el contenido reside en `docs-web/data/entries.js`, dentro del arreglo `window.EXPLORADOR_DOCS.entries`.

### A. Completar una entrada marcada como `Pendiente`
1. Abrí `docs-web/data/entries.js` y buscá la entrada por su `id` (por ejemplo, `variables-universales-stumpff`, `estabilidad-barrowman` o `regolito-terramecanica`).
2. Agregá las fórmulas verificadas dentro de `formulas` (recordando duplicar las barras invertidas de LaTeX en cadenas JavaScript: `\\frac{a}{b}`, `\\sqrt{x}`) y sus variables con unidades SI en `variables`.
3. Agregá la referencia documental exacta en `sources` (documento y sección de origen).
4. Cuando ya no quede ningún faltante en esa entrada:
   - Vaciá el arreglo `pending: []`.
   - Cambiá `status: "pendiente"` a `status: "verificado"`.
5. Guardá el archivo y recargá `index.html`: los contadores KPI, badges y filtros se actualizan automáticamente.

### B. Plantilla para agregar una nueva entrada
Añadí un nuevo objeto al final de `window.EXPLORADOR_DOCS.entries`:

```js
{
  id: "identificador-unico-en-kebab-case",
  category: "orbital", // arquitectura | propulsion | aerodinamica | orbital | materiales | lunar
  chapter: "cap1",     // cap1 | cap2 | cap1-2
  status: "verificado", // verificado | pendiente
  title: "Título técnico de la entrada",
  symbolLatex: "v^2 = \\mu\\left(\\frac{2}{r} - \\frac{1}{a}\\right)",
  tags: ["palabra1", "palabra2"],
  definition: "Definición técnica exacta. Admite matemática inline entre signos $...$.",
  formulas: [
    {
      label: "Nombre o contexto de la ecuación",
      latex: "E = mc^2"
    }
  ],
  variables: [
    { symbol: "E", meaning: "Descripción de la variable", unit: "J" }
  ],
  tables: [],
  pending: [],
  grounded: "Explicación bajada a tierra sobre su impacto concreto en Explorador Espacial.",
  sources: [
    "Documento_Fuente.md · § Sección exacta"
  ],
  related: ["vis-viva-deltav-lunar"]
}
```

> **Importante sobre LaTeX en `entries.js`:** cada barra invertida de LaTeX debe escribirse doble (`\\`) dentro de comillas JavaScript, y cualquier texto con símbolo `$` en `definition` o `grounded` se interpreta como delimitador de fórmula inline de KaTeX.
