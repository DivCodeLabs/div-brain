# DivBrain — Frontend

Sistema de gestión inteligente de DivCode. Este documento cubre toda la arquitectura del proyecto, las decisiones técnicas, cómo instalar y correr el sistema, y la documentación de cada parte del frontend para que cualquier persona que se una al equipo pueda entenderlo desde cero.

---

## Tabla de contenido

1. [Stack tecnológico y dependencias](#1-stack-tecnológico-y-dependencias)
2. [Instalación y comandos](#2-instalación-y-comandos)
3. [Variables de entorno](#3-variables-de-entorno)
4. [Arquitectura de carpetas](#4-arquitectura-de-carpetas)
5. [Configuración del proyecto](#5-configuración-del-proyecto)
6. [Sistema de estilos SCSS](#6-sistema-de-estilos-scss)
7. [Design System](#7-design-system)
8. [Sistema de temas (Light / Dark Mode)](#8-sistema-de-temas-light--dark-mode)
9. [Landing Page](#9-landing-page)
10. [Landing Preview Panel](#10-landing-preview-panel)
11. [Sistema de layouts](#11-sistema-de-layouts)
12. [Sistema de rutas](#12-sistema-de-rutas)
13. [Convenciones y reglas](#13-convenciones-y-reglas)
14. [Roadmap de pantallas](#14-roadmap-de-pantallas)

---

## 1. Stack tecnológico y dependencias

### Dependencias de producción

| Paquete | Versión | Descripción |
|---|---|---|
| `react` | `^19.2.6` | Librería UI. Última versión estable con el nuevo compilador. |
| `react-dom` | `^19.2.6` | Renderizador de React para el navegador. |
| `react-router` | `^8.0.1` | Enrutamiento declarativo con soporte para layouts anidados y guards. |
| `lucide-react` | `^1.21.0` | Iconos SVG como componentes React. Ligeros y completamente tipados. |

### Dependencias de desarrollo

| Paquete | Versión | Descripción |
|---|---|---|
| `vite` | `^8.0.12` | Bundler y dev server ultrarrápido con HMR. |
| `@vitejs/plugin-react` | `^6.0.1` | Plugin oficial de Vite para React (babel transform, Fast Refresh). |
| `typescript` | `~6.0.2` | Tipado estático. Versión 6 con las últimas mejoras de inferencia. |
| `sass` | `^1.101.0` | Compilador SCSS. Usa la API moderna con `@use` / `@forward`. |
| `eslint` | `^10.3.0` | Linter de código. |
| `eslint-plugin-react-hooks` | `^7.1.1` | Reglas de ESLint para hooks de React. |
| `eslint-plugin-react-refresh` | `^0.5.2` | Valida que los componentes sean compatibles con Fast Refresh. |
| `typescript-eslint` | `^8.59.2` | Integración de TypeScript con ESLint. |
| `@types/react` | `^19.2.17` | Tipos de TypeScript para React. |
| `@types/react-dom` | `^19.2.3` | Tipos de TypeScript para React DOM. |
| `@types/node` | `^24.12.3` | Tipos de TypeScript para Node.js (necesario para `path.resolve` en vite.config). |
| `globals` | `^17.6.0` | Variables globales del entorno para la configuración de ESLint. |
| `@eslint/js` | `^10.0.1` | Configuración base de ESLint en formato moderno (flat config). |

### Por qué este stack y no otro

- **No Tailwind**: el producto tiene una identidad visual propia y muy específica. SCSS propio da control total sobre el Design System sin pelear contra clases utilitarias predefinidas.
- **No librerías de UI** (Material, Ant Design, Chakra, etc.): el Design System de DivCode ya define cada componente visualmente. Usar una librería externa significaría sobreescribir el 80% de sus estilos, agregando peso innecesario.
- **No Redux / Zustand** (todavía): el estado del tema se maneja con React Context. Cuando haya estado async complejo (cache de datos, tiempo real) se evaluará Zustand o TanStack Query según el caso.
- **Yarn 4** como package manager: instalaciones más rápidas, mejor deduplicación de dependencias, soporte para workspaces a futuro si el monorepo crece.

---

## 2. Instalación y comandos

### Requisitos previos

- **Node.js** `>=18.0.0`
- **Yarn** `4.x` — si no lo tienes: `npm install -g yarn`

### Instalación

```bash
# Clonar el repositorio
git clone <repo-url>
cd div-brain

# Instalar dependencias
yarn install
```

### Comandos disponibles

```bash
# Servidor de desarrollo con HMR (puerto 5173 por defecto)
yarn dev

# Compilar para producción (TypeScript check + Vite build)
yarn build

# Previsualizar el build de producción localmente
yarn preview

# Linter de código
yarn lint
```

### Primer arranque

```bash
yarn install
yarn dev
```

El servidor arranca en `http://localhost:5173`. La raíz `/` muestra la Landing Page. Las rutas del Dashboard son accesibles directamente (el guard de autenticación está en modo permisivo durante desarrollo).

---

## 3. Variables de entorno

Crear un archivo `.env.local` en la raíz del proyecto (nunca subir a git):

```env
# Activa el panel flotante de preview de variantes visuales de la Landing.
# Solo usar en desarrollo. En producción NO activar.
VITE_ENABLE_LANDING_PREVIEW=true
```

### Tabla de variables

| Variable | Tipo | Default | Descripción |
|---|---|---|---|
| `VITE_ENABLE_LANDING_PREVIEW` | `"true" \| undefined` | `undefined` | Muestra el `LandingPreviewPanel` en la esquina inferior derecha. Cuando no está definida o es cualquier valor distinto de `"true"`, el panel no existe en el bundle. |

> **Nota:** todas las variables de Vite deben comenzar con `VITE_` para que estén disponibles en el cliente. Los tipos están declarados en `src/vite-env.d.ts`.

---

## 4. Arquitectura de carpetas

```
div-brain/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   │
│   ├── styles/                        ← todo el sistema visual global
│   │   ├── abstracts/
│   │   │   ├── _variables.scss        ← constantes SCSS de build-time
│   │   │   ├── _functions.scss        ← rem(), fluid(), alpha()
│   │   │   ├── _breakpoints.scss      ← bp(), bp-max(), mobile, desktop
│   │   │   ├── _mixins.scss           ← flex, grid, surface, glass, transition…
│   │   │   └── _index.scss            ← barril: re-exporta todo lo anterior
│   │   │
│   │   ├── base/
│   │   │   ├── _fonts.scss            ← declaración de Mulish
│   │   │   ├── _root.scss             ← todos los tokens CSS (light + dark)
│   │   │   ├── _reset.scss            ← reset moderno
│   │   │   ├── _typography.scss       ← baseline tipográfico
│   │   │   ├── _animations.scss       ← @keyframes globales
│   │   │   └── _index.scss
│   │   │
│   │   └── main.scss                  ← punto de entrada (importado en main.tsx)
│   │
│   ├── modules/
│   │   │
│   │   ├── core/                      ← infraestructura compartida
│   │   │   ├── theme/
│   │   │   │   ├── ThemeContext.ts    ← tipo Theme + interfaz del contexto
│   │   │   │   ├── ThemeProvider.tsx  ← estado + localStorage + DOM sync
│   │   │   │   └── useTheme.ts        ← hook de consumo con guard
│   │   │   │
│   │   │   ├── layouts/
│   │   │   │   ├── public/
│   │   │   │   │   └── PublicLayout.tsx
│   │   │   │   └── dashboard/
│   │   │   │       ├── DashboardLayout.tsx
│   │   │   │       └── components/
│   │   │   │           ├── Sidebar/
│   │   │   │           ├── Header/    ← incluye ThemeToggle
│   │   │   │           └── Breadcrumb/
│   │   │   │
│   │   │   └── routes/
│   │   │       ├── AppRouter.tsx      ← router principal con lazy loading
│   │   │       ├── PrivateGuard.tsx
│   │   │       ├── public.routes.tsx
│   │   │       └── private.routes.tsx
│   │   │
│   │   ├── landing/                   ← Landing Page completa
│   │   │   ├── Landing.tsx            ← root del módulo, lazy-loaded
│   │   │   ├── Landing.module.scss    ← tokens --lp-* (light + dark)
│   │   │   ├── landing.data.ts        ← contenido tipado (no hardcodeado en JSX)
│   │   │   │
│   │   │   ├── hooks/
│   │   │   │   └── useScrollReveal.ts ← IntersectionObserver para animaciones
│   │   │   │
│   │   │   ├── preview/               ← herramienta de dev (oculta en producción)
│   │   │   │   ├── landingPreview.types.ts
│   │   │   │   ├── landingPreview.config.ts
│   │   │   │   ├── useLandingPreview.ts
│   │   │   │   ├── LandingPreviewPanel.tsx
│   │   │   │   └── LandingPreviewPanel.module.scss
│   │   │   │
│   │   │   └── components/
│   │   │       ├── Ambient/           ← orbs de luz + grid de fondo
│   │   │       ├── Particles/         ← canvas con partículas bioluminiscentes
│   │   │       ├── JellyfishMark/     ← SVG animado de la medusa
│   │   │       ├── WindowChrome/      ← marco de browser para mockups
│   │   │       ├── Navbar/            ← navegación + ThemeToggle
│   │   │       ├── Hero/              ← sección hero con variantes de layout
│   │   │       ├── TrustedBy/
│   │   │       ├── Features/
│   │   │       ├── Showcase/
│   │   │       ├── WhyStats/
│   │   │       ├── HowItWorks/
│   │   │       ├── Security/
│   │   │       ├── Testimonials/
│   │   │       ├── FAQ/
│   │   │       ├── FinalCTA/
│   │   │       ├── Footer/
│   │   │       └── mockups/           ← mockups del producto (MockDashboard, etc.)
│   │   │
│   │   ├── auth/                      ← (pendiente) Login, Registro, Recuperar
│   │   ├── dashboard/                 ← (pendiente) pantalla principal del app
│   │   ├── client/                    ← módulo Clientes
│   │   ├── products/                  ← módulo Productos
│   │   └── ...                        ← futuros módulos
│   │
│   ├── vite-env.d.ts                  ← tipos de variables de entorno Vite
│   ├── App.tsx                        ← raíz de la app (monta el router)
│   └── main.tsx                       ← entry point (React + ThemeProvider + estilos)
│
├── index.html                         ← incluye script anti-flash de tema
├── .env.local                         ← variables de entorno locales (no subir a git)
├── vite.config.ts
├── tsconfig.app.json
├── eslint.config.js
└── package.json
```

### Por qué módulos por dominio y no por tipo de archivo

La alternativa clásica (`/components`, `/pages`, `/hooks`) dispersa los archivos relacionados a un dominio en carpetas distintas. Con la estructura por módulos, todo lo que pertenece a "Landing" vive en `modules/landing/`. El módulo `core` es especial: no tiene lógica de negocio, solo la infraestructura compartida (layouts, rutas, tema).

---

## 5. Configuración del proyecto

### `vite.config.ts`

```ts
resolve: {
  alias: { '@': resolve(__dirname, 'src') },
},
```

El alias `@/` apunta a `src/`. Sin él, un archivo profundamente anidado necesitaría `../../../../styles/abstracts`. Con el alias: `@/styles/abstracts`. Siempre absoluto, siempre claro.

### `tsconfig.app.json`

```json
"baseUrl": ".",
"paths": { "@/*": ["src/*"] },
"ignoreDeprecations": "6.0"
```

TypeScript necesita conocer el alias para que el editor no marque los imports como error. `ignoreDeprecations: "6.0"` silencia una advertencia de `baseUrl` que existe en TypeScript 6 pero funciona correctamente.

### `index.html`

- `lang="es"` — idioma del documento para lectores de pantalla y SEO.
- Google Fonts (Mulish) — tipografía oficial del Design System vía CDN.
- **Script anti-flash** — bloque `<script>` síncrono que aplica `data-theme` antes del primer render de React para evitar parpadeos de tema (ver sección 8).

### `src/vite-env.d.ts`

Declara las variables de entorno de Vite para que TypeScript las reconozca con tipos correctos:

```ts
interface ImportMetaEnv {
  readonly VITE_ENABLE_LANDING_PREVIEW: string;
}
```

---

## 6. Sistema de estilos SCSS

Todo el sistema visual global vive en `src/styles/`. Está organizado en dos capas.

### Capa 1 — Abstracts (no generan CSS)

Son herramientas que otros archivos importan. Si solo existieran estos archivos, el CSS compilado estaría vacío.

#### `_variables.scss` — Constantes de compilación

```scss
$brand-acua:    #62c4b0;
$font-sans:     "Mulish", -apple-system, sans-serif;
$sidebar-w:     256px;
$dur-base:      180ms;
$ease-out:      cubic-bezier(0.16, 1, 0.3, 1);
```

Existen solo durante el build. El navegador nunca las ve. Útiles para cálculos SCSS y para pasarlas a mixins.

#### `_functions.scss` — Operaciones matemáticas

```scss
rem(14)         // → 0.875rem (escala con el tamaño base del navegador)
fluid(14px, 18px)  // → clamp() que escala entre viewports
alpha(#24bbe5, 0.5) // → rgba() abreviado
```

#### `_breakpoints.scss` — Puntos de quiebre responsivos

| Nombre | Píxeles | Uso |
|---|---|---|
| `sm` | 480px | Móviles grandes |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1400px | Pantallas grandes |

```scss
@include bp(md)     { ... }  // aplica desde 768px hacia arriba (mobile-first)
@include bp-max(md) { ... }  // aplica solo hasta 767px
@include mobile     { ... }  // alias de bp-max(md)
@include desktop    { ... }  // alias de bp(lg)
```

#### `_mixins.scss` — Bloques CSS reutilizables

```scss
// Layout
@include flex(center, space-between, 16px);
@include flex-center;
@include grid(3, 24px);

// Visual
@include surface(card);      // fondo + borde + radio + sombra correctos del DS
@include glass(12px);        // backdrop-filter blur

// Tipografía
@include heading($text-2xl);
@include truncate;
@include gradient-text;      // texto con el gradiente de marca

// Interactividad
@include transition(background, color);
@include hover-lift;
@include interactive;

// Accesibilidad
@include sr-only;
@include scrollbar-hidden;
@include scrollbar-thin;
```

#### `_index.scss` — El barril

Re-exporta todo lo anterior. Los componentes solo importan una línea:

```scss
@use "@/styles/abstracts" as *;
// Acceso a variables, mixins, funciones y breakpoints
```

### Capa 2 — Base (sí generan CSS)

Estos archivos establecen el baseline visual de toda la aplicación.

#### `_root.scss` — El archivo más importante

Declara **todos los tokens del Design System como CSS custom properties**. Tiene dos tipos:

**Tokens raw** — la paleta exacta. Nunca se usan directamente en componentes:
```css
--brand-celeste: #24bbe5;
--neutral-900:   #19212b;
```

**Tokens semánticos** — describen el *rol*, no el color. Estos sí cambian entre temas:
```css
--text-strong:   var(--neutral-900);  /* dark: #f1f5f9 */
--surface-card:  var(--neutral-0);    /* dark: #151d26 */
--bg-app:        var(--neutral-50);   /* dark: #0c1117 */
```

El bloque `[data-theme="dark"]` al final del archivo sobreescribe todos los tokens semánticos con sus valores oscuros. Cuando el atributo `data-theme` cambia en el `<html>`, el navegador reaplica todo automáticamente.

#### `_reset.scss`, `_typography.scss`, `_animations.scss`

- **Reset**: `box-sizing: border-box`, `min-height: 100dvh`, elimina estilos del navegador.
- **Typography**: baseline para `h1`–`h6`, links, `::selection` con el celeste de marca, `:focus-visible` para navegación por teclado.
- **Animations**: `@keyframes` globales (`fade-in`, `fade-up`, `scale-in`, `drift`, `float`, `pulse-glow`). Bloque `prefers-reduced-motion` para accesibilidad.

---

## 7. Design System

**Claude Design ID:** `e2636e92-9222-4c07-bde7-4a4ead677ae0`

### Identidad visual

Premium, minimalista y tecnológico. Inspirado sutilmente en la medusa: fluidez, movimiento orgánico, inteligencia y elegancia.

### Paleta de colores

**Brand (institucional):**

| Nombre | Hex | Uso |
|---|---|---|
| Acua | `#62c4b0` | Acentos, confirmaciones |
| Celeste | `#24bbe5` | Color principal de acción |
| Azul | `#548fcc` | Información, links |
| Gradiente | `linear-gradient(120deg, #62c4b0, #24bbe5, #548fcc)` | Textos destacados, CTAs |

**Acción primaria:** `#2f67b2` — azul con suficiente contraste para texto blanco encima.

**Neutrales:** escala de pizarra fría (leve tono azulado), de `#ffffff` a `#0f151c`.

### Tipografía

**Fuente:** Mulish — actualmente cargada desde Google Fonts CDN.

| Peso | Número | Uso |
|---|---|---|
| Light | 300 | Texto decorativo, taglines |
| Regular | 400 | Cuerpo de texto |
| Medium | 500 | Labels, UI elements |
| SemiBold | 600 | Títulos secundarios, botones |
| Bold | 700 | Títulos principales |

**Escala tipográfica** (base 14px para UI de producto):

```
xs:   12px  →  labels, badges, meta
sm:   13px  →  texto secundario
base: 14px  →  cuerpo del app
md:   16px  →  texto destacado
lg:   18px  →  subtítulos
xl:   22px  →  títulos de sección
2xl:  28px  →  títulos de página
3xl:  36px  →  headings grandes
4xl:  48px  →  display / hero
```

### La regla de oro del Design System

> Los componentes solo consumen tokens semánticos. Nunca colores raw.

```scss
// ✅ Correcto — el componente respeta el tema automáticamente
.card {
  background: var(--surface-card);
  color: var(--text-strong);
  border: 1px solid var(--border-subtle);
}

// ❌ Incorrecto — roto en dark mode
.card {
  background: white;
  color: #19212b;
}
```

---

## 8. Sistema de temas (Light / Dark Mode)

### Cómo funciona

El sistema de temas tiene cuatro partes que trabajan juntas:

#### 1. Script anti-flash (`index.html`)

Antes de que React se inicialice, un script **síncrono y bloqueante** lee `localStorage` y aplica `data-theme` directamente al `<html>`. Esto evita el "flash" de tema incorrecto en el primer frame.

```html
<script>
  (function () {
    try {
      var t = localStorage.getItem('divbrain-theme');
      if (t !== 'light' && t !== 'dark')
        t = window.matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', t);
    } catch (e) {}
  })();
</script>
```

#### 2. ThemeProvider (`src/modules/core/theme/`)

Tres archivos forman el sistema de estado del tema:

| Archivo | Responsabilidad |
|---|---|
| `ThemeContext.ts` | Define el tipo `Theme` y la interfaz `ThemeContextValue` |
| `ThemeProvider.tsx` | Mantiene el estado, sincroniza con DOM y persiste en `localStorage` |
| `useTheme.ts` | Hook de consumo con guard (error si se usa fuera del Provider) |

```tsx
// Cualquier componente puede consumir el tema:
const { theme, toggleTheme, setTheme } = useTheme();
```

El `ThemeProvider` envuelve toda la app en `main.tsx`:

```tsx
<ThemeProvider>
  <App />
</ThemeProvider>
```

**Clave de localStorage:** `divbrain-theme`

**Fallback:** si no hay preferencia guardada, se usa `prefers-color-scheme` del sistema operativo.

#### 3. Tokens CSS (`_root.scss`)

```scss
:root {
  --bg-app:       var(--neutral-50);   /* light */
  --surface-card: var(--neutral-0);
  --text-strong:  var(--neutral-900);
}

[data-theme="dark"] {
  --bg-app:       #0c1117;             /* dark */
  --surface-card: #151d26;
  --text-strong:  #f1f5f9;
}
```

#### 4. Tokens de la Landing (`Landing.module.scss`)

La Landing tiene tokens propios con prefijo `--lp-*` para mantener su identidad visual separada del Dashboard. Están definidos en `:global(:root)` y `:global([data-theme="dark"])` para escapar del scope de CSS Modules (ver sección 9 para más detalle).

### ThemeToggle

Existe en dos lugares:
- **Navbar de la Landing** — componente `ThemeToggle.tsx` con animación sol/luna.
- **Header del Dashboard** — inline en `Header.tsx`, mismo patrón de doble icono animado.

Ambos consumen `useTheme()`.

---

## 9. Landing Page

### Arquitectura general

La Landing está lazy-loaded desde `AppRouter.tsx`:

```tsx
const Landing = lazy(() => import("@/modules/landing/Landing"));
```

Esto asegura que su CSS y JS (~55 KB / 40 KB) no se carguen hasta que el usuario visita la raíz `/`.

### Secciones

| Componente | Descripción |
|---|---|
| `Navbar` | Sticky con scroll blur, toggle de tema, botones CTA, menú mobile |
| `Hero` | Heading principal, CTAs, badges de confianza, mockup del producto con partículas |
| `TrustedBy` | Logos de empresas (marquee scroll infinito) |
| `Features` | Grid de características del producto |
| `Showcase` | Tabs con mockups: Dashboard, CRM, Inventario, Automatización |
| `WhyStats` | Estadísticas numéricas del impacto del producto |
| `HowItWorks` | Pasos del onboarding con íconos animados |
| `Security` | Badges de cumplimiento (SOC 2, GDPR, etc.) |
| `Testimonials` | Cards de testimonios de usuarios reales |
| `FAQ` | Acordeón con preguntas frecuentes |
| `FinalCTA` | Call-to-action final con JellyfishMark animado |
| `Footer` | Links, redes sociales, copyright |

### Efectos visuales

- **Ambient** — orbs de luz con movimiento orgánico y grid sutil de fondo. Adaptan opacidad y color al tema.
- **Particles** — canvas HTML5 con partículas bioluminiscentes flotantes (pueden desactivarse con el LandingPreviewPanel).
- **JellyfishMark** — SVG animado de la medusa de marca.
- **WindowChrome** — marco de navegador que envuelve los mockups del producto. Siempre oscuro (muestra el producto en su modo nativo).
- **Scroll reveal** — `IntersectionObserver` con clases `.reveal`, `.reveal-group`, `.reveal-scale` para animaciones de entrada suaves.

### Tokens `--lp-*`

La Landing tiene su propia familia de CSS custom properties para no interferir con los tokens del Dashboard:

```css
--lp-bg            /* fondo de la landing */
--lp-t-bright      /* títulos */
--lp-t-body        /* párrafos */
--lp-border        /* bordes sutiles */
--lp-bg-card       /* cards y superficies */
--lp-gradient      /* gradiente de marca */
--lp-ambient-orb-* /* opacidad de los orbs ambientales */
```

**Light mode:** fondo `#f0f5fb`, textos navy oscuros, cards blancas, orbs al 6–8% de opacidad.  
**Dark mode:** fondo `#060a11`, textos azul-gris claros, cards glassmorphism, orbs al 15–22% de opacidad.

**Por qué `:global()` para los tokens:** CSS Modules hashea los nombres de clase. Si los tokens se definieran dentro de `.landing { }`, el selector quedaría `.Landing_landing__hash { }` y no podría ser referenciado por `[data-theme="dark"] .landing` desde fuera del módulo. Definirlos en `:global(:root)` con el prefijo `--lp-*` resuelve esto sin riesgo de colisiones.

### Contenido

Todo el contenido de texto, logos, features, testimonios y FAQs vive en `landing.data.ts` como arrays tipados, completamente separado del JSX. Cambiar el copy no requiere tocar los componentes.

### Mockups

Los mockups del producto son componentes React que simulan la UI real del Dashboard. Usan la clase global `.mk` como prefijo para sus estilos, importada como CSS global (no módulo) para poder usar nombres de clase dinámicos:

```
mockups/
├── mockups.scss           ← CSS global con clases .mk-*
├── shared.tsx             ← MkSide, MkTop, AreaChart, Donut
├── MockDashboard.tsx
├── MockCRM.tsx
├── MockInventory.tsx
├── MockAutomation.tsx
└── MiniCards.tsx          ← MiniMetric, MiniNotif (tarjetas flotantes del hero)
```

---

## 10. Landing Preview Panel

Herramienta de desarrollo que permite cambiar variantes visuales de la Landing en tiempo real sin tocar código. **No se muestra en producción.**

### Activación

```env
# .env.local
VITE_ENABLE_LANDING_PREVIEW=true
```

### Opciones disponibles

| Control | Opciones | Efecto |
|---|---|---|
| **Hero Layout** | `split` · `aurora` · `spotlight` | Cambia el estilo visual del fondo del Hero |
| **Theme** | `light` · `dark` | Cambia el tema global (sincroniza con ThemeProvider) |
| **Accent Glow** | `turquoise` · `blue` · `mixed` | Cambia el color del gradiente de marca y el glow |
| **Particles** | `enabled` · `disabled` | Activa/desactiva el canvas de partículas |

### Variantes del Hero

| Variante | Descripción |
|---|---|
| `split` | Layout centrado estándar (default) |
| `aurora` | Overlay de bandas de color con animación de luz aurora |
| `spotlight` | Spotlight dramático desde arriba con viñeta oscura en los bordes |

### Persistencia

La selección se guarda en `localStorage` con la clave `divbrain-landing-preview` para que persista entre recargas durante la sesión de desarrollo.

### Arquitectura

```
src/modules/landing/preview/
├── landingPreview.types.ts    → HeroLayout | AccentGlow | ParticlesMode | PreviewTheme
├── landingPreview.config.ts   → DEFAULT_PREVIEW + PREVIEW_CONTROLS
├── useLandingPreview.ts       → hook con enabled flag (seguro en producción)
├── LandingPreviewPanel.tsx    → panel flotante (recibe config/update/reset como props)
└── LandingPreviewPanel.module.scss
```

**Seguridad en producción:** el hook `useLandingPreview(enabled)` recibe un flag booleano. Cuando `enabled=false` (producción), no lee localStorage, no llama `setTheme()` y no interfiere con la preferencia de tema del usuario. El panel simplemente no renderiza.

---

## 11. Sistema de layouts

La aplicación tiene dos experiencias separadas, cada una con su propio layout.

### PublicLayout

`src/modules/core/layouts/public/PublicLayout.tsx`

Shell mínimo para páginas públicas. Solo establece el fondo y el `<main>`. Cada página pública define su propia apariencia dentro de este shell.

### DashboardLayout

`src/modules/core/layouts/dashboard/DashboardLayout.tsx`

Layout completo del área privada. Compuesto por:

#### Sidebar

- Ancho expandido `256px`, colapsado `64px`. Transición con `var(--dur-slow)`.
- Siempre fondo oscuro (tokens `--sidebar-*` son estables entre temas).
- En mobile: desaparece, se abre con overlay y botón hamburguesa.
- Soporta ítems con submenú desplegable.
- Íconos SVG inline — no dependen de ninguna librería, ligeros y controlables por CSS.
- Completamente tipado: recibe `NavItem[]` como prop.

#### Header

- `sticky top: 0` — visible al hacer scroll.
- **Izquierda:** Breadcrumb automático basado en URL.
- **Centro:** buscador con atajo `⌘K`.
- **Derecha:** botón Notificaciones + Ayuda + **ThemeToggle** + separador + botón Crear.
- En mobile: buscador oculto, botón Crear oculto.

#### Breadcrumb

- Generado automáticamente desde la URL actual.
- `/inventario/movimientos` → `DivBrain › Inventario › Movimientos`.
- El mapa de labels en `DashboardLayout.tsx` traduce segmentos de URL al español.

---

## 12. Sistema de rutas

**Archivo principal:** `src/modules/core/routes/AppRouter.tsx`

```
AppRouter
├── PublicLayout  (path: "/")
│   ├── index → Landing (lazy loaded)
│   ├── /login
│   ├── /registro
│   └── /recuperar-contrasena
│
├── PrivateGuard
│   └── DashboardLayout
│       ├── index → redirige a /dashboard
│       ├── /dashboard
│       ├── /clientes
│       ├── /productos
│       ├── /ventas
│       ├── /inventario/movimientos
│       ├── /inventario/ajustes
│       ├── /inventario/bodegas
│       ├── /compras
│       ├── /reportes
│       ├── /ia
│       └── /configuracion
│
└── * → 404
```

### Lazy Loading

La Landing está separada del bundle principal con `React.lazy()` + `Suspense`:

```tsx
const Landing = lazy(() => import("@/modules/landing/Landing"));
```

Resultado: el JS del Dashboard (~300 KB gzip) se carga inmediatamente, y el JS de la Landing (~55 KB gzip) solo cuando el usuario visita `/`.

### PrivateGuard

`src/modules/core/routes/PrivateGuard.tsx`

Envuelve todas las rutas privadas. Si no hay sesión, redirige a `/login`. Actualmente tiene `isAuthenticated = true` hardcodeado. Cuando se implemente auth real (JWT, sesiones), solo hay que cambiar esa línea — el sistema de rutas no cambia.

---

## 13. Convenciones y reglas

### Estilos

**1. CSS Modules en todos los componentes.**
Cada componente tiene su `.module.scss`. Los nombres de clase son locales por defecto — no hay colisiones entre módulos.

**2. Siempre importar abstracts en los módulos SCSS.**
```scss
@use "@/styles/abstracts" as *;
```

**3. Solo consumir tokens semánticos, nunca colores raw.**
```scss
// ✅
color: var(--text-strong);

// ❌
color: #19212b;
```

**4. Los tokens de la Landing usan prefijo `--lp-*`.**
No mezclar tokens del Dashboard con tokens de la Landing.

**5. Keyframes exclusivos de un componente van en su propio `.module.scss`.** Los keyframes compartidos van en `_animations.scss`.

### TypeScript

- Todos los componentes son funcionales con tipado explícito de props.
- Interfaces de props en el mismo archivo del componente o en `types.ts` si son compartidas.
- No se usa `any`.
- Los imports de solo tipo se declaran con `import type`.

### Nomenclatura

| Tipo | Convención | Ejemplo |
|---|---|---|
| Componentes | PascalCase | `ThemeToggle.tsx` |
| Hooks | camelCase con `use` | `useLandingPreview.ts` |
| Archivos de tipos | camelCase | `landingPreview.types.ts` |
| Archivos de config | camelCase | `landingPreview.config.ts` |
| CSS Modules | `.module.scss` | `Navbar.module.scss` |
| SCSS partials | guión bajo | `_variables.scss` |

### Git — Ramas

**Formato:** `tipo/modulo-descripcion-corta`

```
tipo/modulo-descripcion-corta
```

| Tipo | Cuándo usarlo | Ejemplo |
|---|---|---|
| `feat` | Nueva funcionalidad o pantalla | `feat/auth/login-page` |
| `fix` | Corrección de bug | `fix/sidebar/collapse-mobile` |
| `refactor` | Refactoring sin cambio de comportamiento | `refactor/dashboard/premium-skin` |
| `style` | Cambios visuales o de CSS sin lógica | `style/landing/hero-spacing` |
| `docs` | Solo documentación | `docs/readme-branch-naming` |
| `chore` | Config, dependencias, build, CI | `chore/update-vite-8` |
| `test` | Pruebas unitarias o e2e | `test/auth/login-flow` |

**Reglas:**
- Siempre en **minúsculas con guiones** — sin espacios, sin underscores, sin mayúsculas.
- El segmento de módulo es **opcional** cuando el cambio es transversal (`feat/design-system-tokens`).
- Máximo 50 caracteres en total.
- La rama `main` es producción. Nunca hacer push directo.

```
✅  feat/auth/registro-page
✅  fix/dashboard/header-glass-light
✅  chore/upgrade-sass-1.101
✅  style/landing/faq-accordion

❌  Feature_LoginPage
❌  ariel/cambios
❌  fix
```

### Estructura de un módulo nuevo

```
src/modules/ventas/
├── Ventas.tsx              ← componente principal de la pantalla
├── Ventas.module.scss
├── components/
│   └── VentaCard/
│       ├── VentaCard.tsx
│       └── VentaCard.module.scss
├── hooks/
│   └── useVentas.ts
└── types.ts                ← interfaces del módulo
```

---

## 14. Roadmap de pantallas

### Área Pública

- [x] Landing Page (completa, con tema light/dark)
- [ ] Login
- [ ] Registro
- [ ] Recuperar contraseña
- [ ] Términos y condiciones

### Área Privada — Dashboard

- [ ] Dashboard principal (métricas, gráficas, KPIs)

### Módulos de negocio

- [ ] Clientes (CRUD, historial, segmentación)
- [ ] Productos (catálogo, variantes, precios)
- [ ] Ventas (órdenes, estados, facturación)
- [ ] Inventario — Movimientos
- [ ] Inventario — Ajustes
- [ ] Inventario — Bodegas
- [ ] Compras (proveedores, órdenes de compra)
- [ ] Reportes (gráficas, exportación)
- [ ] Inteligencia Artificial (asistente, insights)
- [ ] Configuración (empresa, usuarios, permisos)

---

## Notas técnicas

### Fuentes locales (opcional)

La tipografía Mulish se carga actualmente desde Google Fonts CDN. Para auto-alojarla:

1. Copiar los `.ttf` del Design System a `public/fonts/`
2. Descomentar los `@font-face` en `src/styles/base/_fonts.scss`
3. Remover el `<link>` de Google Fonts en `index.html`

### Sass moderno (`@use` / `@forward`)

El proyecto usa la API de módulos de Sass en lugar de `@import` (deprecated desde Sass 1.80). Cada archivo SCSS declara sus dependencias explícitamente, lo que evita colisiones de nombres y hace el código más predecible.

### CSS custom properties vs. variables SCSS

El proyecto usa ambas con propósitos distintos:

| | Variables SCSS `$var` | CSS Custom Properties `--var` |
|---|---|---|
| **Existen en** | Solo en tiempo de compilación | En el navegador, en tiempo de ejecución |
| **Pueden cambiar** | No (son constantes de build) | Sí (dark mode, temas, JS) |
| **Uso** | Mixins, funciones, cálculos | Componentes, temas dinámicos |
| **Performance** | Cero overhead en runtime | Mínimo overhead en recalc |

Los componentes siempre consumen custom properties (`var(--token)`) porque necesitan responder al tema. Los mixins usan variables SCSS porque son operaciones de compilación.

### Iconos

Los íconos del producto vienen de `lucide-react` (`^1.21.0`). Son componentes React que renderizan SVG inline. No agregan peso a la fuente de íconos — solo se incluyen en el bundle los íconos que se importan.

Los íconos del Sidebar son SVG inline manuales (no de lucide-react) para tener control total sobre los paths y poder animarlos con CSS.

Algunos íconos de redes sociales en el Footer (Twitter/X, LinkedIn, GitHub) son SVGs inline propios porque `lucide-react@1.21.0` no los exporta con esos nombres.
