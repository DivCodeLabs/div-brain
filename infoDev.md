# infoDev — Guía técnica del proyecto DivBrain

Este documento explica en profundidad partes específicas del proyecto para cualquier desarrollador que se una al equipo, sin importar su nivel de experiencia.

---

# Parte 1 — El sistema de estilos (SCSS)

## ¿Qué es SCSS y por qué lo usamos?

CSS normal tiene una limitación grande: no puedes reutilizar valores. Si el color principal del producto es `#2f67b2` y lo usas en 40 lugares distintos, y el día de mañana ese color cambia, tienes que buscar y reemplazar en 40 lugares. Es fácil olvidar uno.

SCSS es una extensión de CSS que agrega superpoderes:
- **Variables**: defines un valor una vez y lo usas en todos lados
- **Mixins**: bloques de CSS reutilizables con parámetros (como funciones)
- **Funciones**: operaciones matemáticas y de transformación de valores
- **Anidamiento**: escribir estilos hijos dentro del padre
- **Módulos**: dividir los estilos en archivos pequeños y especializados

El navegador no entiende SCSS directamente. Vite lo compila a CSS normal antes de enviarlo al navegador. Eso ocurre automáticamente cuando corres `yarn dev` o `yarn build`.

---

## ¿Dónde viven los estilos?

Todos los estilos del proyecto están en `src/styles/`. Así se ve la carpeta:

```
src/styles/
│
├── abstracts/               ← HERRAMIENTAS (no generan CSS por sí solas)
│   ├── _variables.scss      ← valores constantes del Design System
│   ├── _functions.scss      ← funciones matemáticas y de transformación
│   ├── _breakpoints.scss    ← definición de tamaños de pantalla
│   ├── _mixins.scss         ← bloques de CSS reutilizables
│   └── _index.scss          ← archivo que junta todo lo anterior
│
├── base/                    ← FUNDACIÓN (sí generan CSS, aplican a toda la app)
│   ├── _fonts.scss          ← declaración de la tipografía Mulish
│   ├── _root.scss           ← todos los tokens del Design System como variables CSS
│   ├── _reset.scss          ← elimina los estilos por defecto del navegador
│   ├── _typography.scss     ← estilos base para h1, h2, párrafos, links, etc.
│   ├── _animations.scss     ← animaciones globales (@keyframes)
│   └── _index.scss          ← archivo que junta todo lo anterior
│
└── main.scss                ← PUNTO DE ENTRADA (importa todo lo de base/)
```

> **Regla importante:** el guión bajo al inicio del nombre (`_variables.scss`) le dice a SCSS "este archivo no se compila solo, es una pieza que otros archivos importan". Sin el guión bajo, SCSS generaría un archivo CSS vacío por cada uno.

---

## El punto de entrada: `main.scss`

```scss
@use "base/fonts";
@use "base/root";
@use "base/reset";
@use "base/typography";
@use "base/animations";
```

Este archivo se importa **una sola vez** en `src/main.tsx`:

```tsx
import './styles/main.scss'
```

Con esa única línea, toda la app tiene acceso a los tokens, el reset, la tipografía y las animaciones. No hay que importar nada más en cada componente para tener el baseline visual.

El **orden de los imports importa**:
1. Primero `fonts` → la fuente debe estar declarada antes de usarla
2. Luego `root` → los tokens CSS deben existir antes de que el reset los use
3. Luego `reset` → limpia los estilos del navegador usando los tokens
4. Luego `typography` → aplica la tipografía usando los tokens
5. Por último `animations` → los keyframes se declaran al final

---

## La capa de Abstracts — Las herramientas

Esta capa **no produce CSS**. Son herramientas que los demás archivos usan. Si solo existieran estos archivos y nada más, el CSS compilado estaría vacío.

---

### `_variables.scss` — Los valores constantes

Este archivo guarda los valores del Design System como variables SCSS. Son valores que SCSS necesita en el momento de **compilar** el código.

```scss
// Colores brand
$brand-acua:    #62c4b0;
$brand-celeste: #24bbe5;
$brand-azul:    #548fcc;

// Tipografía
$font-sans: "Mulish", -apple-system, sans-serif;
$fw-bold:   700;
$text-base: 0.875rem;   // 14px

// Espaciado (sistema de 4px)
$space-1: 0.25rem;   //  4px
$space-2: 0.5rem;    //  8px
$space-4: 1rem;      // 16px
$space-8: 2rem;      // 32px

// Dimensiones del layout
$sidebar-w:           256px;
$sidebar-w-collapsed: 64px;
$topbar-h:            60px;

// Animaciones
$ease-out: cubic-bezier(0.16, 1, 0.3, 1);
$dur-base: 180ms;
```

**¿Cuándo usar variables SCSS vs. CSS custom properties?**

Esta es una pregunta frecuente porque el proyecto usa ambas. La diferencia clave es:

- **Variables SCSS** (`$variable`): existen solo durante la compilación. El navegador nunca las ve. Son útiles para hacer cálculos en SCSS (`$space-4 * 2`), para pasarlas a mixins y funciones, y para valores que nunca cambian en tiempo de ejecución.

- **CSS custom properties** (`--variable`): existen en el navegador en tiempo de ejecución. El navegador las conoce y puede cambiarlas dinámicamente. Son las que permiten el dark mode: cuando cambias `data-theme="dark"` en el HTML, el navegador actualiza todos los valores de las custom properties automáticamente, sin recompilar nada.

En la práctica: los **mixins** usan variables SCSS (`$space-4`), los **componentes** usan custom properties (`var(--space-4)`).

---

### `_functions.scss` — Operaciones matemáticas

```scss
@use "sass:math";

// Convierte píxeles a rem
@function rem($px) {
  @return math.div($px, 16) * 1rem;
}
```

**¿Por qué usar `rem` en lugar de `px`?**

`px` es un valor absoluto. Si el usuario tiene configurado en su navegador que quiere texto más grande (por accesibilidad), los `px` no respetan esa configuración.

`rem` es relativo al tamaño base del navegador (normalmente 16px). Si el usuario aumenta su tamaño base a 20px, todos los valores en `rem` escalan proporcionalmente.

```scss
// Uso:
font-size: rem(14);   // → 0.875rem (14px en navegador estándar, más grande si el usuario lo configura así)
```

También tiene una función `fluid()` para valores que escalan suavemente entre dos tamaños de pantalla:

```scss
font-size: fluid(14px, 18px);
// En pantallas pequeñas: 14px
// En pantallas grandes: 18px
// En medio: crece gradualmente con el viewport
```

---

### `_breakpoints.scss` — Los tamaños de pantalla

Define los cinco puntos de quiebre responsivos del producto:

```
sm  → 480px   (móviles grandes, iPhone Pro Max)
md  → 768px   (tablets, iPad)
lg  → 1024px  (laptops pequeñas)
xl  → 1280px  (desktops)
2xl → 1400px  (pantallas grandes)
```

Y proporciona mixins para usarlos:

```scss
// mobile-first: aplica desde ese tamaño hacia arriba
@include bp(md) {
  // esto se aplica en tablets y más grande
}

// aplica solo hasta ese tamaño
@include bp-max(md) {
  // esto se aplica solo en móviles (menos de 768px)
}

// aliases con nombres descriptivos
@include mobile  { ... }   // igual que bp-max(md)
@include tablet  { ... }   // igual que bp(md)
@include desktop { ... }   // igual que bp(lg)
```

**¿Qué significa mobile-first?**

Significa que los estilos base del componente se escriben para móvil. Los breakpoints solo agregan o modifican estilos para pantallas más grandes. Es el enfoque más limpio porque en móvil los layouts suelen ser más simples (una columna), y en desktop se agregan columnas y se redistribuye el espacio.

```scss
// Ejemplo: en móvil es una columna, en desktop son tres
.grid {
  display: grid;
  grid-template-columns: 1fr;       // móvil: 1 columna

  @include desktop {
    grid-template-columns: repeat(3, 1fr);  // desktop: 3 columnas
  }
}
```

---

### `_mixins.scss` — Los bloques reutilizables

Un mixin es como una función de CSS. Defines un bloque de estilos una vez y lo invocas en cualquier componente con `@include`.

#### Mixins de layout

```scss
// Flex con parámetros opcionales
@include flex(center, space-between, 16px);
// Genera:
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 16px;

// Centrado perfecto (el más usado)
@include flex-center;
// Genera:
//   display: flex;
//   align-items: center;
//   justify-content: center;

// Grid uniforme
@include grid(3, 24px);
// Genera:
//   display: grid;
//   grid-template-columns: repeat(3, 1fr);
//   gap: 24px;
```

#### Mixins de tipografía

```scss
// Texto de encabezado con las propiedades correctas del DS
@include heading($text-2xl);
// Genera:
//   font-size: 1.75rem;
//   font-weight: 700;
//   line-height: 1.15;
//   letter-spacing: -0.011em;
//   color: var(--text-strong);

// Texto truncado con "..."
@include truncate;
// Genera:
//   overflow: hidden;
//   white-space: nowrap;
//   text-overflow: ellipsis;
```

#### Mixins visuales

```scss
// Superficie con el nivel de elevación correcto
@include surface(card);
// Genera:
//   background: var(--surface-card);
//   border: 1px solid var(--border-subtle);
//   border-radius: 12px;
//   box-shadow: var(--shadow-sm);

// Los niveles disponibles son: card, raised, sunken
@include surface(raised);   // más elevado, sombra más pronunciada
@include surface(sunken);   // hundido, sin sombra

// Efecto vidrio (frosted glass)
@include glass(12px);
// Genera:
//   backdrop-filter: blur(12px);
//   -webkit-backdrop-filter: blur(12px);
```

#### Mixins de transición

```scss
// Transición con la duración y el easing del Design System
@include transition(background, color);
// Genera:
//   transition: background 180ms cubic-bezier(0.16, 1, 0.3, 1),
//               color 180ms cubic-bezier(0.16, 1, 0.3, 1);

// Transición rápida (120ms)
@include transition-fast(opacity);
```

**¿Por qué usar mixins de transición en lugar de escribirlo a mano?**

El Design System define duraciones y curvas de animación específicas que dan al producto su sensación de fluidez. Si cada desarrollador escribe `transition: 0.3s ease` a mano, cada componente se siente diferente. Con el mixin, todos usan los mismos valores automáticamente.

#### Mixins de interactividad

```scss
// Eleva el elemento al hacer hover (sutil, premium)
@include hover-lift;
// Genera:
//   transition: transform 180ms ..., box-shadow 180ms ...;
//   &:hover { transform: translateY(-2px); }
//   &:active { transform: translateY(0); }

// Cursor + transición + focus ring para elementos clickeables
@include interactive;
```

#### Mixins de accesibilidad

```scss
// Visualmente oculto pero legible por lectores de pantalla
@include sr-only;
// Para textos alternativos, labels de íconos, etc.

// Ocultar scrollbar manteniendo la funcionalidad de scroll
@include scrollbar-hidden;

// Scrollbar delgada y discreta (del DS)
@include scrollbar-thin;
```

#### Mixin especial: texto con gradiente de marca

```scss
@include gradient-text;
// Genera el efecto de texto transparente con el gradiente brand detrás:
//   background: var(--brand-gradient);
//   -webkit-background-clip: text;
//   -webkit-text-fill-color: transparent;
```

Así se logra el efecto de texto con el gradiente acua → celeste → azul.

---

### `_index.scss` — El barril de abstracts

```scss
@forward "variables";
@forward "functions";
@forward "breakpoints";
@forward "mixins";
```

Este archivo re-exporta todo lo anterior. Gracias a él, en cualquier componente SCSS del proyecto solo hay que escribir **una línea** para tener acceso a todo:

```scss
@use "@/styles/abstracts" as *;

// Ahora puedes usar:
// - Variables SCSS: $space-4, $fw-bold, $text-base, etc.
// - Funciones: rem(), fluid()
// - Mixins: @include flex(), @include surface(), etc.
// - Breakpoints: @include mobile { }, @include desktop { }
```

El `as *` significa "importa todo sin prefijo". Sin él, habría que escribir `abstracts.$space-4` en lugar de solo `$space-4`.

---

## La capa de Base — La fundación

Esta capa sí genera CSS. Establece la base visual que toda la aplicación hereda automáticamente.

---

### `_root.scss` — El archivo más importante del proyecto

Este archivo declara **todos los tokens del Design System como CSS custom properties** en el elemento `:root` del HTML (que es equivalente a `<html>`).

```scss
:root {
  --brand-celeste: #24bbe5;
  --primary-500:   #2f67b2;
  --neutral-900:   #19212b;
  --space-4:       1rem;
  --radius-lg:     12px;
  --shadow-md:     0 4px 12px rgba(16, 33, 56, 0.08);
  /* ... y muchos más */
}
```

Una vez que están en `:root`, cualquier elemento HTML de la página puede usar esos valores con `var(--nombre-del-token)`.

#### Los dos tipos de tokens

**Tokens raw (paleta):** Son los colores exactos del Design System. Son permanentes y nunca deben usarse directamente en los componentes.

```css
--brand-acua:    #62c4b0;
--neutral-900:   #19212b;
--primary-500:   #2f67b2;
```

**Tokens semánticos:** Describen el *rol* o *propósito* del color, no el color en sí. Son los que usan los componentes.

```css
--text-strong:    var(--neutral-900);
--surface-card:   var(--neutral-0);
--accent:         var(--primary-500);
--border-subtle:  var(--neutral-200);
```

**¿Por qué esta distinción es tan importante?**

Imagina que un botón usa directamente `color: var(--neutral-900)`. En light mode se ve bien (texto casi negro sobre fondo claro). Pero en dark mode, el fondo ya es casi negro, así que el texto negro desaparece. El componente está roto en dark mode.

Ahora imagina que el botón usa `color: var(--text-strong)`. En light mode, `--text-strong` apunta a `--neutral-900` (casi negro). En dark mode, `--text-strong` apunta a `#f1f5f9` (casi blanco). El componente funciona perfectamente en ambos temas **sin cambiar ni una línea de código del componente**.

#### Cómo funciona el Dark Mode

Al final de `_root.scss` hay este bloque:

```scss
[data-theme="dark"] {
  --bg-app:       #0c1117;
  --surface-card: #151d26;
  --text-strong:  #f1f5f9;
  --text-body:    #c4cedb;
  /* ... sobreescribe solo los tokens semánticos */
}
```

Cuando en el código JavaScript se hace `document.documentElement.setAttribute('data-theme', 'dark')`, el navegador automáticamente aplica todos los valores alternativos. Todos los componentes que usan tokens semánticos cambian de apariencia instantáneamente.

#### Los tokens del Sidebar son especiales

```css
--sidebar-bg:       var(--neutral-900);   /* siempre oscuro */
--sidebar-fg:       var(--neutral-300);
--sidebar-fg-strong:var(--neutral-0);
--sidebar-hover:    rgba(255, 255, 255, 0.06);
```

El sidebar del DashboardLayout siempre es de fondo oscuro, tanto en light mode como en dark mode. Por eso tiene sus propios tokens que no participan del flip de tema de la misma manera que el resto.

#### Todos los tokens disponibles

El archivo tiene grupos bien definidos:

| Grupo | Ejemplos de tokens |
|---|---|
| **Brand** | `--brand-acua`, `--brand-celeste`, `--brand-gradient` |
| **Primary** | `--primary-50` hasta `--primary-900` |
| **Neutral** | `--neutral-0` hasta `--neutral-950` |
| **Status** | `--success`, `--warning`, `--danger`, `--info` y sus variantes `-fg` y `-surface` |
| **Tipografía** | `--font-sans`, `--fw-bold`, `--text-base`, `--lh-normal`, `--ls-tight` |
| **Espaciado** | `--space-1` (4px) hasta `--space-24` (96px) |
| **Radius** | `--radius-xs` (4px) hasta `--radius-full` (9999px) |
| **Sombras** | `--shadow-xs` hasta `--shadow-xl`, `--shadow-focus` |
| **Motion** | `--ease-out`, `--ease-in-out`, `--dur-fast` (120ms), `--dur-base` (180ms), `--dur-slow` (260ms) |
| **Layout** | `--sidebar-w` (256px), `--sidebar-w-collapsed` (64px), `--topbar-h` (60px) |
| **Semánticos light** | `--bg-app`, `--surface-card`, `--text-strong`, `--border-subtle`, `--accent` |
| **Semánticos dark** | Los mismos nombres, valores oscuros en `[data-theme="dark"]` |
| **Sidebar** | `--sidebar-bg`, `--sidebar-fg`, `--sidebar-hover`, `--sidebar-active` |

---

### `_reset.scss` — Limpiando el navegador

Cada navegador (Chrome, Firefox, Safari) tiene sus propios estilos por defecto para los elementos HTML. Un `<h1>` en Chrome tiene un margen diferente que en Firefox. Los `<button>` tienen bordes y fondos distintos. Los `<ul>` tienen puntos de lista y sangría.

El reset elimina todos esos estilos para que el proyecto parta desde cero y se vea igual en todos los navegadores.

Los puntos más importantes:

```scss
*, *::before, *::after {
  box-sizing: border-box;   // el padding no agranda el elemento
  margin: 0;
  padding: 0;
}

body {
  min-height: 100dvh;   // dvh = dynamic viewport height (funciona bien en móviles)
}

button {
  cursor: pointer;
  border: none;
  background: none;     // los botones no tienen estilo por defecto
}

a {
  text-decoration: none;
  color: inherit;       // los links no son azul subrayado por defecto
}

#root {
  isolation: isolate;   // contexto de apilamiento limpio para toda la app
}
```

---

### `_typography.scss` — La tipografía base

Aplica los estilos tipográficos del Design System a los elementos HTML nativos para que funcionen correctamente desde el inicio.

```scss
body {
  font-family: var(--font-sans);   // Mulish
  font-size: var(--text-base);     // 14px
  color: var(--text-body);
  background: var(--bg-app);
}

h1 { font-size: var(--text-4xl); }  // 48px
h2 { font-size: var(--text-3xl); }  // 36px
h3 { font-size: var(--text-2xl); }  // 28px
// ...

a {
  color: var(--text-link);
  transition: color var(--dur-fast) var(--ease-out);
  &:hover { color: var(--accent-hover); }
}
```

También define dos cosas importantes de accesibilidad:

```scss
::selection {
  // Color de selección de texto con el celeste de marca (al seleccionar texto con el mouse)
  background: color-mix(in srgb, var(--brand-celeste) 28%, transparent);
}

:focus-visible {
  // Anillo de foco para navegación con teclado
  outline: none;
  box-shadow: var(--shadow-focus);
  border-radius: var(--radius-sm);
}
```

`:focus-visible` solo aparece cuando el usuario navega con teclado, no cuando hace clic. Esto evita que los botones muestren el feo cuadrado azul del navegador cuando se hace clic, pero lo muestra cuando se necesita para accesibilidad.

---

### `_animations.scss` — Los @keyframes globales

Define las animaciones base del sistema que cualquier componente puede usar.

```scss
@keyframes fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes fade-up {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes scale-in {
  from { opacity: 0; transform: scale(0.94); }
  to   { opacity: 1; transform: scale(1); }
}
```

La animación `drift` está inspirada en la medusa — movimiento orgánico para fondos ambientales:

```scss
@keyframes drift {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%       { transform: translate(18px, -12px) scale(1.03); }
  66%       { transform: translate(-10px, 16px) scale(0.98); }
}
```

**Accesibilidad — Reduced Motion:**

```scss
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

Algunos usuarios tienen condiciones como epilepsia fotosensible o vértigo. En sus sistemas operativos pueden activar "Reducir movimiento". Este bloque detecta esa preferencia y desactiva todas las animaciones automáticamente. Es un requisito de accesibilidad (WCAG 2.1).

---

## Cómo se usan los estilos en los componentes

Cada componente tiene su propio archivo `.module.scss`. Eso significa que los estilos son **locales** — no afectan a otros componentes aunque usen el mismo nombre de clase.

```
Sidebar/
├── Sidebar.tsx
└── Sidebar.module.scss   ← los estilos de Sidebar, solo afectan a Sidebar
```

Dentro del `.module.scss`, siempre se importan los abstracts primero:

```scss
// Sidebar.module.scss
@use "@/styles/abstracts" as *;

.sidebar {
  width: $sidebar-w;                    // variable SCSS de _variables.scss
  background: var(--sidebar-bg);        // token CSS de _root.scss
  transition: width $dur-slow $ease-out; // variables SCSS de timing
  @include scrollbar-hidden;            // mixin de _mixins.scss

  @include mobile {                     // breakpoint de _breakpoints.scss
    transform: translateX(-100%);
  }
}
```

En el componente `.tsx` se importa el módulo y se usa como objeto:

```tsx
import styles from './Sidebar.module.scss'

<aside className={styles.sidebar}>
  ...
</aside>
```

Vite convierte `.sidebar` en algo como `Sidebar_sidebar__xK2p9` — un nombre único que garantiza que no hay colisiones con otros componentes.

---

## Resumen rápido: ¿qué archivo tocar para cada cosa?

| Necesito... | Archivo |
|---|---|
| Cambiar un color del Design System | `_root.scss` |
| Agregar una nueva variable SCSS | `_variables.scss` |
| Crear un breakpoint nuevo | `_breakpoints.scss` |
| Agregar un mixin reutilizable | `_mixins.scss` |
| Agregar una animación global | `_animations.scss` |
| Cambiar el estilo base de los `<h1>` | `_typography.scss` |
| Estilos de un componente específico | `NombreComponente.module.scss` |
| Cambiar valores del dark mode | `_root.scss` (bloque `[data-theme="dark"]`) |

---

## La regla de oro del sistema de estilos

> **Los componentes solo consumen tokens semánticos. Nunca colores raw.**

```scss
// ✅ CORRECTO — el componente respeta el tema automáticamente
.card {
  background: var(--surface-card);
  color: var(--text-strong);
  border: 1px solid var(--border-subtle);
}

// ❌ INCORRECTO — roto en dark mode, no respeta el Design System
.card {
  background: white;
  color: #19212b;
  border: 1px solid #e2e8f0;
}
```

Si siempre se usan los tokens semánticos, el dark mode funciona automáticamente en toda la aplicación sin ningún esfuerzo extra.

---

# Parte 2 — Flujos del sistema

Esta sección explica el sistema como **viajes**. Para cada característica se describe exactamente por dónde pasa el código: dónde nace, por qué archivos viaja, qué hace en cada parada, y cómo termina afectando lo que el usuario ve en pantalla.

Leer flujos es la forma más rápida de entender cómo está conectado todo.

---

## Flujo 1 — El viaje de un estilo SCSS hasta el navegador

**Pregunta que responde:** escribo `var(--text-strong)` en un componente. ¿De dónde viene ese valor y cómo llega al navegador?

```
1. src/styles/abstracts/_variables.scss
       $neutral-900: #19212b;   ← valor raw, solo existe en SCSS

       ↓  (importado por)

2. src/styles/abstracts/_index.scss
       @forward "variables";    ← lo re-exporta para que otros lo importen

       ↓  (importado por)

3. src/styles/base/_root.scss
       @use "@/styles/abstracts" as *;

       :root {
         --neutral-900: #19212b;   ← se convierte en CSS custom property
         --text-strong: var(--neutral-900);  ← token semántico apunta al raw
       }

       ↓  (importado por)

4. src/styles/main.scss
       @use "base/root";   ← junta todo en un solo punto de entrada

       ↓  (importado por)

5. src/main.tsx
       import './styles/main.scss'  ← Vite procesa este import

       ↓  (Vite compila SCSS → CSS)

6. El navegador recibe este CSS en el <head>:
       :root {
         --neutral-900: #19212b;
         --text-strong: #19212b;   ← resuelto en tiempo de compilación
       }

       ↓  (cualquier componente puede usarlo)

7. src/modules/dashboard/.../Card.module.scss
       @use "@/styles/abstracts" as *;

       .card {
         color: var(--text-strong);  ← el navegador lo lee en runtime
       }

       ↓  (el navegador aplica el valor)

8. El texto del componente se renderiza con color: #19212b
```

**Resumen del viaje:**

| Parada | Archivo | Qué hace |
|---|---|---|
| 1 | `_variables.scss` | Define `$neutral-900: #19212b` (SCSS, compile-time) |
| 2 | `abstracts/_index.scss` | Re-exporta con `@forward` |
| 3 | `_root.scss` | Convierte en `--neutral-900` (CSS, runtime) |
| 4 | `main.scss` | Punto de entrada único |
| 5 | `main.tsx` | Vite lo procesa y lo inyecta al HTML |
| 6 | Navegador | Tiene `--text-strong` disponible en todo el DOM |
| 7 | `Componente.module.scss` | Lo consume con `var(--text-strong)` |
| 8 | Pantalla | El usuario ve el color correcto |

**¿Por qué el paso intermedio (variable SCSS → custom property)?**

La variable SCSS `$neutral-900` existe solo durante el build. Si un componente la usara directamente, el color quedaría hardcodeado en el CSS final. Al convertirla a `--neutral-900` en `_root.scss`, el navegador la conoce y puede cambiarla en tiempo de ejecución (dark mode, temas, JavaScript). Esa flexibilidad es la que hace posible el cambio de tema sin recargar la página.

---

## Flujo 2 — El viaje de un mixin hasta el componente

**Pregunta que responde:** uso `@include flex-center` en un componente. ¿Qué hace eso exactamente y de dónde viene?

```
1. src/styles/abstracts/_mixins.scss
       @mixin flex-center {
         display: flex;
         align-items: center;
         justify-content: center;
       }
       ← definido aquí, no produce CSS todavía

       ↓  (re-exportado por)

2. src/styles/abstracts/_index.scss
       @forward "mixins";

       ↓  (importado en el componente)

3. src/modules/.../Componente.module.scss
       @use "@/styles/abstracts" as *;

       .centro {
         @include flex-center;   ← el compilador de SCSS lo expande
         width: 100%;
       }

       ↓  (Vite compila SCSS)

4. CSS que llega al navegador:
       .Componente_centro__xK2p9 {
         display: flex;
         align-items: center;
         justify-content: center;
         width: 100%;
       }
```

El mixin desaparece en el CSS final — es código que se escribe una vez y se "pega" en el lugar donde se usa. No existe en el navegador, es una herramienta de desarrollo.

**¿Por qué usar mixins en lugar de escribir el CSS a mano?**

Si el día de mañana el Design System cambia "flex centrado" a `display: grid; place-items: center`, con un mixin se cambia en un solo lugar (`_mixins.scss`) y todos los componentes que lo usan se actualizan en el siguiente build. Sin mixin, habría que encontrar y cambiar las 30 veces que se escribió a mano.

---

## Flujo 3 — El viaje del cambio de tema (light ↔ dark)

Este es el flujo más importante del sistema. Involucra tres momentos distintos: antes de React, al montar, y durante la interacción del usuario.

### Momento A: Antes de React (evitar el flash)

```
El navegador carga index.html
       ↓

Ejecuta el <script> bloqueante (antes de parsear el resto del HTML):

       (function () {
         var t = localStorage.getItem('divbrain-theme');
         if (t !== 'light' && t !== 'dark')
           t = window.matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
         document.documentElement.setAttribute('data-theme', t);
       })();

       ↓  (en menos de 1ms, antes del primer píxel)

<html data-theme="dark">   ← el atributo ya está en el DOM

       ↓

El navegador aplica el CSS que ya tiene en caché:
       [data-theme="dark"] {
         --bg-app: #0c1117;
         --text-strong: #f1f5f9;
         ...
       }

       ↓

React se inicializa sobre un DOM que ya tiene el tema correcto.
El usuario nunca ve un flash de color incorrecto.
```

### Momento B: React se monta — análisis línea a línea de `ThemeProvider.tsx`

Este archivo es el corazón del sistema de temas. Cada decisión tiene una razón. A continuación se analiza cada línea en el orden en que el motor de JavaScript la encuentra al cargar la aplicación.

---

#### Las importaciones

```tsx
import { useState, useCallback, useEffect, type ReactNode } from "react";
```

Se importan exactamente los hooks que se van a usar, ni uno más. Esto importa porque Vite y los bundlers modernos hacen **tree-shaking** — solo incluyen en el bundle lo que se importa. Importar `React` completo en lugar de los hooks individuales agregaría código innecesario al bundle final.

- `useState` — para guardar el tema actual como estado de React
- `useCallback` — para crear funciones estables que no se recrean en cada render
- `useEffect` — para ejecutar código después del primer render (sincronización con el DOM)
- `type ReactNode` — solo el tipo TypeScript, no un valor. El prefijo `type` le dice a TypeScript que este import desaparece completamente en el JavaScript compilado — no agrega nada al bundle

```tsx
import { ThemeContext, type Theme } from "./ThemeContext";
```

`ThemeContext` es el objeto que React usa para distribuir el valor del tema a toda la app. `Theme` es solo el tipo (`"light" | "dark"`), importado con `type` por la misma razón que `ReactNode`.

---

#### La constante de almacenamiento

```tsx
const STORAGE_KEY = "divbrain-theme";
```

La clave que se usa para guardar y leer el tema en `localStorage`. Se define como constante en lugar de escribir el string directamente en cada uso por dos razones:

1. **Un solo lugar para cambiarla** — si mañana se decide renombrar la clave, se cambia aquí y el compilador TypeScript detecta todos los usos automáticamente.
2. **Legibilidad** — `STORAGE_KEY` comunica la intención mejor que el string literal repetido.

Se declara **fuera del componente** para que no se cree una nueva constante en cada render. Es un valor que existe una sola vez en la memoria durante toda la vida de la aplicación.

---

#### La función `getInitialTheme()` — determinar el tema de arranque

```tsx
function getInitialTheme(): Theme {
```

Función declarada **fuera del componente**. Esto es una optimización deliberada: si estuviera dentro de `ThemeProvider`, TypeScript y el runtime crearían una nueva función en cada render del componente. Al estar afuera, existe una sola vez en memoria.

El tipo de retorno `: Theme` le dice a TypeScript que esta función **siempre** devuelve `"light"` o `"dark"`, nunca `undefined`, nunca `null`. Si alguien intenta modificarla para devolver otra cosa, TypeScript lanzará un error antes de llegar al navegador.

```tsx
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
```

`localStorage.getItem(clave)` devuelve el string guardado o `null` si no existe. Está dentro de un `try` porque `localStorage` puede **lanzar una excepción** en dos escenarios reales:

- El usuario está en **modo privado/incógnito** en algunos navegadores (Safari especialmente) que bloquean el acceso a localStorage.
- El **storage está lleno** y el navegador lo bloqueó.

Sin el `try/catch`, una excepción aquí rompería toda la aplicación. Con él, si falla, simplemente cae al fallback.

```tsx
    if (stored === "light" || stored === "dark") return stored;
```

Se verifica que el valor sea exactamente `"light"` o `"dark"` — no se acepta ningún otro valor. ¿Por qué esta validación explícita en lugar de simplemente `if (stored) return stored`?

Porque el usuario podría haber modificado manualmente el `localStorage` del navegador con un valor inválido como `"azul"` o `""`. Si se aceptara ese valor, el sistema de temas quedaría en un estado roto. La comparación estricta garantiza que solo valores válidos pasen adelante.

```tsx
  } catch {
    // localStorage may be unavailable (SSR, private mode)
  }
```

El `catch` vacío es intencional. Si `localStorage` lanza una excepción, no hay nada que hacer más que continuar con el fallback. El comentario explica **por qué** está vacío — no es un olvido, es una decisión consciente.

```tsx
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
```

El fallback final: si no había nada en `localStorage`, se consulta la **preferencia del sistema operativo**. `window.matchMedia("(prefers-color-scheme: dark)")` devuelve un objeto `MediaQueryList`. La propiedad `.matches` es `true` si el sistema operativo tiene el modo oscuro activado, `false` si tiene el modo claro.

El operador ternario `? "dark" : "light"` garantiza que siempre se devuelve uno de los dos valores válidos. Nunca puede devolver `undefined`.

---

#### La función `applyThemeToDOM()` — sincronizar React con el mundo exterior

```tsx
function applyThemeToDOM(theme: Theme) {
```

Función también declarada fuera del componente para no recrearse en cada render. Recibe el tema como parámetro (no lo lee del estado ni del contexto) para que se pueda llamar desde cualquier contexto, incluso antes de que React monte el componente.

```tsx
  document.documentElement.setAttribute("data-theme", theme);
```

`document.documentElement` es el elemento `<html>`. Esta es la línea más importante del sistema: pone `data-theme="dark"` (o `"light"`) directamente en el HTML raíz.

¿Por qué `<html>` y no `<body>` o `<div id="root">`?

Porque los selectores CSS del sistema son:
```css
[data-theme="dark"] { --bg-app: #0c1117; }
```

Este selector busca el atributo en **cualquier ancestro**. Si estuviera en `<body>`, los estilos del `<head>` (como `<meta>` o fuentes) no quedarían cubiertos. En `<html>` cubre absolutamente todo el documento.

Además, el script anti-flash en `index.html` también escribe en `document.documentElement`, entonces ambos (script y React) trabajan en el mismo elemento — no hay desincronización posible.

```tsx
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // ignore
  }
```

Guarda el tema en `localStorage` para persistirlo entre visitas. También en `try/catch` por las mismas razones que la lectura: `localStorage` puede no estar disponible. Si falla el guardado, el tema igual se aplica visualmente (la línea anterior ya lo hizo), solo que no persistirá para la próxima visita.

---

#### La interfaz de props

```tsx
interface ThemeProviderProps {
  children: ReactNode;
}
```

Define qué puede recibir el componente. `ReactNode` es el tipo que acepta cualquier cosa que React pueda renderizar: componentes, strings, arrays, `null`, `undefined`. Básicamente, "lo que sea que pongas dentro de `<ThemeProvider>`".

Esta interfaz existe por razones de claridad y mantenimiento: si en el futuro alguien necesita pasar una prop extra al Provider (por ejemplo, un tema inicial forzado para testing), TypeScript exigirá que se declare aquí primero.

---

#### El componente `ThemeProvider` — el estado central

```tsx
export function ThemeProvider({ children }: ThemeProviderProps) {
```

`export` porque necesita importarse desde `main.tsx`. Desestructura `children` de las props directamente en la firma, lo cual es más limpio que recibir `props` y luego hacer `props.children`.

```tsx
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);
```

Este `useState` tiene tres cosas deliberadas:

1. `<Theme>` — el genérico le dice a TypeScript que este estado solo puede ser `"light"` o `"dark"`. Si alguien intenta hacer `setThemeState("verde")`, TypeScript lo rechazará antes de que el código llegue al navegador.

2. `getInitialTheme` — se pasa **la función** sin invocarla (sin paréntesis). Esto se llama **lazy initialization**: React ejecuta `getInitialTheme()` solo una vez, en el primer render, y usa el resultado como estado inicial. Si se pusiera `useState<Theme>(getInitialTheme())` (con paréntesis), la función se ejecutaría en cada render del Provider, leyendo `localStorage` innecesariamente.

3. `setThemeState` — el setter interno se llama `setThemeState` (no `setTheme`) para distinguirlo de la función pública `setTheme` que se expone en el contexto. `setThemeState` solo actualiza el estado de React. `setTheme` hace eso **más** sincronizar el DOM y guardar en localStorage.

```tsx
  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    applyThemeToDOM(next);
  }, []);
```

La función pública que expone el contexto. Tiene dos responsabilidades secuenciales:

1. `setThemeState(next)` — actualiza el estado de React, lo que provoca un re-render del Provider y todos sus consumidores
2. `applyThemeToDOM(next)` — cambia el atributo en `<html>` y guarda en localStorage **de manera sincrónica**, sin esperar al re-render

¿Por qué `useCallback`? Porque `setTheme` se pasa como valor del contexto a todos los componentes hijos. Sin `useCallback`, se crearía una función nueva en cada render, lo que haría que React pensara que el valor del contexto cambió, provocando re-renders innecesarios en todos los consumidores del contexto, aunque el tema no haya cambiado.

El array de dependencias `[]` está vacío porque `setTheme` no depende de ningún valor del render — `setThemeState` siempre es estable (React la garantiza), y `applyThemeToDOM` está declarada fuera del componente.

```tsx
  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);
```

Una función de conveniencia. Lee el tema actual y llama a `setTheme` con el opuesto. Es el equivalente de un interruptor de luz.

`useCallback` aquí también es necesario para la estabilidad del contexto. Las dependencias son `[theme, setTheme]`:

- `theme` porque la función necesita saber el valor actual para calcular el opuesto
- `setTheme` porque lo llama (aunque en la práctica `setTheme` nunca cambia gracias a su propio `useCallback`)

Cuando `theme` cambia (de dark a light o viceversa), `toggleTheme` se recrea con el nuevo valor de `theme` en su closure.

```tsx
  useEffect(() => {
    applyThemeToDOM(theme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
```

Este efecto se ejecuta **una sola vez**, justo después del primer render. El array vacío `[]` significa "sin dependencias, solo al montar".

¿Para qué sirve si `getInitialTheme` ya calculó el tema correcto? Por un caso borde: el script anti-flash en `index.html` puede haber aplicado un `data-theme` diferente al que React calculó en `getInitialTheme()` si el storage cambió entre el momento en que corrió el script y el momento en que React montó el componente (un escenario raro pero posible en apps con Service Workers o caché agresivo). Este efecto garantiza que React siempre tenga la última palabra sobre qué tema está activo.

El comentario `// eslint-disable-next-line react-hooks/exhaustive-deps` es necesario porque ESLint detecta que el efecto usa `theme` pero no lo tiene en el array de dependencias. Normalmente eso sería un bug, pero aquí es intencional: **no** queremos que se ejecute cada vez que `theme` cambia (eso ya lo hace `setTheme` sincrónicamente), solo queremos la sincronización inicial del montaje.

```tsx
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
```

`ThemeContext.Provider` es el componente especial que React genera cuando se hace `createContext()`. Recibe un `value` que es el objeto que todos los consumidores del contexto (los que llamen a `useTheme()`) van a recibir.

El objeto `{ theme, toggleTheme, setTheme }` expone:
- `theme` — el estado actual, para leer el tema en los componentes
- `toggleTheme` — para el botón de toggle (alterna entre light y dark)
- `setTheme` — para el Landing Preview Panel (que puede forzar un tema específico)

`{children}` renderiza todo lo que esté dentro de `<ThemeProvider>` en `main.tsx`. En la práctica, renderiza toda la aplicación.

---

#### El flujo completo del Momento B en una sola vista

```
main.tsx monta <ThemeProvider>
       │
       ▼
ThemeProvider se ejecuta por primera vez
       │
       ├─ useState<Theme>(getInitialTheme)
       │         │
       │         └─ getInitialTheme() se ejecuta UNA VEZ:
       │               1. localStorage.getItem("divbrain-theme")
       │               2. ¿Es "light" o "dark"? → retorna ese valor
       │               3. Si no → window.matchMedia → retorna "dark" o "light"
       │               4. Si localStorage lanza → catch → matchMedia fallback
       │
       ├─ useCallback → setTheme (función estable para el contexto)
       │
       ├─ useCallback → toggleTheme (depende de theme)
       │
       ├─ ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}
       │         │
       │         └─ Toda la app puede llamar useTheme() y recibir estos valores
       │
       └─ useEffect (se ejecuta DESPUÉS del primer render)
                 │
                 └─ applyThemeToDOM(theme)
                           │
                           ├─ document.documentElement.setAttribute("data-theme", theme)
                           └─ localStorage.setItem("divbrain-theme", theme)
```

### Momento C: El usuario hace clic en el toggle

```
Usuario hace clic en <ThemeToggle />
       ↓

ThemeToggle.tsx llama: onClick={toggleTheme}

       ↓

toggleTheme() en ThemeProvider.tsx:
       const toggleTheme = useCallback(() => {
         setTheme(theme === "light" ? "dark" : "light");
       }, [theme, setTheme]);

       ↓

setTheme("dark") en ThemeProvider.tsx:
       const setTheme = useCallback((next: Theme) => {
         setThemeState(next);        ← 1. actualiza estado de React
         applyThemeToDOM(next);      ← 2. actualiza el DOM
       }, []);

       ↓

applyThemeToDOM("dark"):
       document.documentElement.setAttribute("data-theme", "dark");
       localStorage.setItem("divbrain-theme", "dark");

       ↓

El navegador detecta el cambio del atributo data-theme en <html>
       ↓

Reevalúa TODOS los bloques CSS que dependen de ese selector:

       [data-theme="dark"] {
         --bg-app:       #0c1117;     ← cambia
         --surface-card: #151d26;     ← cambia
         --text-strong:  #f1f5f9;     ← cambia
         --lp-bg:        #060a11;     ← cambia (landing tokens)
         ...
       }

       ↓

Todos los elementos que usan var(--bg-app), var(--text-strong), etc.
se actualizan en el mismo frame de pantalla.
No hay re-render de React. No hay recarga de página.

       ↓

El ícono del toggle también cambia porque React re-renderizó
ThemeToggle con el nuevo valor de theme desde el contexto.
```

### Diagrama completo del flujo de tema

```
localStorage / prefers-color-scheme
         │
         ▼
  index.html <script>          ← Momento A: antes de React
  setAttribute(html, data-theme)
         │
         ▼
  ThemeProvider.useState        ← Momento B: React monta
  getInitialTheme()
  useEffect → applyThemeToDOM()
         │
         ▼
  ThemeContext.Provider
  { theme, toggleTheme, setTheme }
         │
    (disponible en toda la app)
         │
         ▼
  useTheme() en cualquier componente
         │
         ▼
  Usuario hace clic en ThemeToggle  ← Momento C: interacción
         │
         ▼
  toggleTheme() → setTheme(next)
         │
         ├─ setThemeState(next) → React re-renderiza ThemeToggle
         │
         └─ applyThemeToDOM(next)
                   │
                   ├─ document.documentElement.setAttribute('data-theme', next)
                   │         ↓
                   │   Browser recalcula CSS
                   │   Todos los var(--token) cambian
                   │   Toda la UI se actualiza (mismo frame)
                   │
                   └─ localStorage.setItem('divbrain-theme', next)
                             ↓
                       Persiste para la próxima visita
```

---

## Flujo 4 — El viaje del Landing Preview Panel: cambiar a layout "split"

**Pregunta que responde:** hago clic en "Split" en el panel de preview. ¿Por dónde pasa esa acción hasta que el Hero cambia visualmente?

```
1. Usuario hace clic en el botón "Split" del LandingPreviewPanel
       ↓

2. LandingPreviewPanel.tsx ejecuta el onClick:
       onClick={() =>
         update("heroLayout", "split")
       }
       ← update es una función que viene de Landing.tsx vía props

       ↓

3. useLandingPreview.ts — función update():
       const update = useCallback(
         <K extends keyof LandingPreviewConfig>(key: K, value: LandingPreviewConfig[K]) => {
           setConfigState((prev) => {
             const next = { ...prev, [key]: value };
             saveConfig(next);   ← guarda en localStorage
             return next;         ← nuevo estado
           });
         },
         [],
       );

       ↓

4. setConfigState({ ...config, heroLayout: "split" })
   ← React actualiza el estado en memoria

       ↓

5. saveConfig() escribe en localStorage:
       localStorage.setItem(
         "divbrain-landing-preview",
         JSON.stringify({ heroLayout: "split", theme: "dark", ... })
       )
       ← persiste para recargas

       ↓

6. React re-renderiza Landing.tsx porque su estado cambió:
       const { config, update, reset } = useLandingPreview(PREVIEW_ENABLED);
       // config.heroLayout es ahora "split"

       ↓

7. Landing.tsx pasa el nuevo valor a Hero:
       <Hero
         layout={config.heroLayout}       ← "split"
         particlesEnabled={config.particles === "enabled"}
       />

       ↓

8. Hero.tsx recibe la prop y la aplica al DOM:
       export function Hero({ layout = "split", particlesEnabled = true }: HeroProps) {
         return (
           <section className={styles.hero} id="hero" data-layout={layout}>
             ...
           </section>
         );
       }
       ← el atributo data-layout="split" aparece en el <section>

       ↓

9. El navegador evalúa el CSS del módulo Hero.module.scss.
   El selector .hero[data-layout="split"] ahora hace match:

       .Hero_hero__hash[data-layout="split"] .Hero_content__hash {
         display: grid;
         grid-template-columns: 1fr 1fr;
         text-align: left;
         ...
       }

       .Hero_hero__hash[data-layout="split"] .Hero_stage__hash {
         grid-column: 2;
         grid-row: 1 / 6;
         align-self: center;
       }

       ↓

10. El layout del Hero cambia visualmente:
    Antes (aurora/spotlight/default):  texto centrado, mockup debajo
    Después (split):                   texto izquierda, mockup derecha
```

### ¿Por qué el cambio es instantáneo sin recargar la página?

Porque solo cambió un **atributo HTML** en el `<section>` (`data-layout`). El navegador evalúa los selectores CSS constantemente. Cuando el atributo cambia, el selector `.hero[data-layout="split"]` pasa de "no match" a "match" y el browser aplica los nuevos estilos en el mismo frame. No hay recarga, no hay nuevo componente, no hay nueva red.

---

### Análisis línea a línea de `useLandingPreview.ts` — de dónde salen `config`, `update` y `reset`

La pregunta concreta: en `Landing.tsx` hay esta línea:

```tsx
const { config, update, reset } = useLandingPreview(PREVIEW_ENABLED);
```

¿De dónde salen esos tres valores? La respuesta está en el hook. Se analiza cada parte a continuación.

---

#### El punto de partida: `PREVIEW_ENABLED`

Antes de entrar al hook, hay que entender el parámetro que se le pasa.

En `Landing.tsx`, justo encima del componente:

```tsx
const PREVIEW_ENABLED = import.meta.env.VITE_ENABLE_LANDING_PREVIEW === "true";
```

`import.meta.env` es un objeto especial que Vite inyecta en tiempo de compilación. Contiene las variables del archivo `.env.local`. En desarrollo, `VITE_ENABLE_LANDING_PREVIEW` vale el string `"true"`. En producción, si no está definida, vale `undefined`.

La comparación `=== "true"` convierte ese string a un booleano real (`true` o `false`). Esto es necesario porque todas las variables de entorno de Vite son siempre strings, nunca booleanos.

Esta constante se declara **fuera del componente** porque es una constante de build-time: su valor nunca cambia mientras la app está corriendo. Así Vite puede hacer **dead code elimination** — en producción, reemplaza `PREVIEW_ENABLED` con `false` y el bundler elimina completamente el código del panel de preview del bundle final.

---

#### Las importaciones del hook

```tsx
import { useState, useCallback, useEffect } from "react";
```

Los mismos tres hooks del ThemeProvider. Cada uno tiene un rol específico que se verá más adelante.

```tsx
import { useTheme } from "@/modules/core/theme/useTheme";
```

El hook necesita poder cambiar el tema global cuando el usuario selecciona "Light" o "Dark" en el panel. Para eso necesita `setTheme` del sistema de temas. Importar `useTheme` le da acceso al ThemeProvider desde adentro del hook.

```tsx
import type { LandingPreviewConfig } from "./landingPreview.types";
import { DEFAULT_PREVIEW } from "./landingPreview.config";
```

`LandingPreviewConfig` es la forma del objeto de configuración:
```tsx
// landingPreview.types.ts
interface LandingPreviewConfig {
  heroLayout: HeroLayout;    // "split" | "aurora" | "spotlight"
  theme:      PreviewTheme;  // "light" | "dark"
  accentGlow: AccentGlow;    // "turquoise" | "blue" | "mixed"
  particles:  ParticlesMode; // "enabled" | "disabled"
}
```

`DEFAULT_PREVIEW` es el objeto con los valores de arranque si no hay nada guardado:
```tsx
// landingPreview.config.ts
const DEFAULT_PREVIEW: LandingPreviewConfig = {
  heroLayout: "split",
  theme:      "dark",
  accentGlow: "mixed",
  particles:  "enabled",
};
```

---

#### La clave de localStorage

```tsx
const STORAGE_KEY = "divbrain-landing-preview";
```

Similar al `STORAGE_KEY` del ThemeProvider pero con un nombre distinto para no colisionar. El tema global usa `"divbrain-theme"`. La configuración del panel usa `"divbrain-landing-preview"`. Son dos entradas separadas en el storage del navegador.

---

#### `readConfig()` — leer la configuración guardada

```tsx
function readConfig(): LandingPreviewConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_PREVIEW, ...JSON.parse(raw) };
  } catch {}
  return { ...DEFAULT_PREVIEW };
}
```

Esta función se ejecuta **una sola vez** cuando el hook se inicializa (igual que `getInitialTheme` en el ThemeProvider).

`localStorage.getItem(STORAGE_KEY)` devuelve el string guardado o `null`. El string es un JSON serializado porque la configuración es un objeto, no un string simple. Por eso se usa `JSON.parse(raw)` para convertirlo de vuelta a objeto.

La línea `{ ...DEFAULT_PREVIEW, ...JSON.parse(raw) }` usa el **spread operator** dos veces. El orden importa:

```
{ ...DEFAULT_PREVIEW, ...guardado }
```

Primero se aplican todos los valores por defecto, y luego se sobreescriben con los guardados. Esto es una protección: si el objeto guardado en localStorage tiene solo algunas propiedades (por ejemplo, porque se guardó con una versión anterior del código que no tenía `particles`), el spread rellena las propiedades faltantes con los valores de `DEFAULT_PREVIEW`. Así nunca se tiene un objeto incompleto.

El `try/catch` existe por las mismas razones que en el ThemeProvider: `localStorage` puede no estar disponible, y `JSON.parse` puede lanzar una excepción si el string guardado está malformado (por ejemplo, si alguien lo editó a mano en las DevTools).

El fallback final `return { ...DEFAULT_PREVIEW }` usa spread sobre `DEFAULT_PREVIEW` en lugar de devolver `DEFAULT_PREVIEW` directamente. ¿Por qué? Para devolver una **copia** del objeto, no una referencia al mismo. Si se devolviera el objeto directamente y algún código lo mutara, estaría modificando el objeto `DEFAULT_PREVIEW` original que es compartido.

---

#### `saveConfig()` — guardar la configuración

```tsx
function saveConfig(config: LandingPreviewConfig) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {}
}
```

El inverso de `readConfig`. Convierte el objeto a JSON string con `JSON.stringify` y lo guarda. El `try/catch` vacío maneja el caso de que el storage esté lleno o bloqueado.

---

#### El cuerpo del hook — donde nacen `config`, `update` y `reset`

```tsx
export function useLandingPreview(enabled: boolean) {
```

El hook recibe `enabled`. Este parámetro es la clave de toda la seguridad del sistema: cuando es `false` (producción), el hook se vuelve completamente inerte — no lee localStorage, no escribe, no cambia el tema.

```tsx
  const { setTheme } = useTheme();
```

Llama al hook de tema para obtener `setTheme`. Esto crea un **puente** entre el panel de preview y el sistema de temas global: cuando el usuario selecciona "Dark" en el panel, el hook puede llamar `setTheme("dark")` y cambiar el tema de toda la aplicación, exactamente como si el usuario hubiera hecho clic en el ThemeToggle.

---

#### De dónde viene `config`

```tsx
  const [config, setConfigState] = useState<LandingPreviewConfig>(
    enabled ? readConfig : () => DEFAULT_PREVIEW,
  );
```

`config` nace aquí. Es el **estado de React** que guarda la configuración actual del panel.

El tercer elemento del `useState` (el valor inicial) tiene una lógica condicional:

- Si `enabled` es `true`: se pasa `readConfig` (sin paréntesis) → lazy initialization → React ejecuta `readConfig()` una vez y usa lo que devuelve como estado inicial → carga lo que había guardado en localStorage
- Si `enabled` es `false`: se pasa `() => DEFAULT_PREVIEW` → también lazy initialization → React ejecuta esa función anónima una vez y usa `DEFAULT_PREVIEW` → nunca toca localStorage

¿Por qué no simplemente `enabled ? readConfig() : DEFAULT_PREVIEW` (con paréntesis)?

Porque sin lazy initialization, `readConfig()` se ejecutaría **en cada render** del componente que usa el hook, leyendo localStorage decenas de veces por segundo innecesariamente. Con la función como argumento, se ejecuta exactamente una vez.

El resultado: `config` es el objeto `LandingPreviewConfig` con los cuatro campos (`heroLayout`, `theme`, `accentGlow`, `particles`).

---

#### El puente con el sistema de temas

```tsx
  useEffect(() => {
    if (!enabled) return;
    setTheme(config.theme);
  }, [enabled, config.theme, setTheme]);
```

Este efecto se ejecuta cada vez que `config.theme` cambia. Si el usuario selecciona "Light" en el panel, `config.theme` pasa a `"light"` y este efecto llama `setTheme("light")`, que a su vez:

1. Actualiza el estado del ThemeProvider
2. Llama `applyThemeToDOM("light")`
3. Cambia `data-theme="light"` en `<html>`
4. El CSS reaplica todos los tokens del modo claro

La guarda `if (!enabled) return` garantiza que en producción este efecto no haga nada, aunque se ejecute. El tema del usuario nunca se toca desde el código de preview en producción.

---

#### De dónde viene `update`

```tsx
  const update = useCallback(
    <K extends keyof LandingPreviewConfig>(key: K, value: LandingPreviewConfig[K]) => {
      if (!enabled) return;
      setConfigState((prev) => {
        const next = { ...prev, [key]: value };
        saveConfig(next);
        return next;
      });
    },
    [enabled],
  );
```

`update` nace aquí como una función envuelta en `useCallback`.

El tipo genérico `<K extends keyof LandingPreviewConfig>` es TypeScript diciéndole al compilador: "el parámetro `key` debe ser una de las cuatro claves del objeto de configuración (`heroLayout`, `theme`, `accentGlow`, `particles`)". Y `value: LandingPreviewConfig[K]` dice: "el valor debe ser el tipo que corresponde a esa clave". Esto garantiza que no se puede llamar `update("heroLayout", "azul")` — TypeScript solo acepta `"split"`, `"aurora"` o `"spotlight"` como valor para `heroLayout`.

Cuando se llama `update("heroLayout", "split")`:

1. `if (!enabled) return` — si estamos en producción, no hace nada
2. `setConfigState((prev) => {...})` — llama al setter de estado con una función. Se usa la forma de función `(prev) => next` en lugar de `setConfigState(next)` directamente, porque es el patrón seguro: garantiza que se trabaja con el estado más reciente (en caso de actualizaciones rápidas consecutivas)
3. `{ ...prev, [key]: value }` — crea un objeto nuevo copiando todo el estado anterior y sobreescribiendo solo la clave que cambió. `[key]` usa el valor de la variable `key` como nombre de propiedad (computed property name)
4. `saveConfig(next)` — persiste el nuevo estado en localStorage
5. `return next` — el nuevo estado reemplaza al anterior en React

---

#### De dónde viene `reset`

```tsx
  const reset = useCallback(() => {
    if (!enabled) return;
    saveConfig(DEFAULT_PREVIEW);
    setConfigState(DEFAULT_PREVIEW);
    setTheme(DEFAULT_PREVIEW.theme);
  }, [enabled, setTheme]);
```

`reset` nace aquí. Es más simple que `update` porque no necesita calcular un nuevo estado — simplemente vuelve a los valores por defecto.

Hace tres cosas en orden:
1. `saveConfig(DEFAULT_PREVIEW)` — sobreescribe el localStorage con los valores por defecto
2. `setConfigState(DEFAULT_PREVIEW)` — actualiza el estado de React con los valores por defecto
3. `setTheme(DEFAULT_PREVIEW.theme)` — sincroniza el tema global con el default (`"dark"`)

El orden importa: primero se guarda en localStorage para que si el componente se desmonta antes de que React procese la actualización de estado, el storage ya tenga el valor correcto.

---

#### La línea clave: `return { config, update, reset }`

```tsx
  return { config, update, reset };
}
```

Esta es la línea que hace que todo sea posible. Un hook de React es simplemente una función JavaScript que puede usar otros hooks. Al final, devuelve lo que quiera — puede ser un array, un objeto, un valor simple, o lo que sea útil para el consumidor.

Este hook devuelve un **objeto** con tres propiedades:

- `config` — el estado actual (el objeto con los cuatro campos)
- `update` — la función para cambiar un campo específico
- `reset` — la función para volver a los valores por defecto

---

#### La destructuración en `Landing.tsx`

```tsx
const { config, update, reset } = useLandingPreview(PREVIEW_ENABLED);
```

Esta sintaxis se llama **destructuración de objeto**. Cuando el hook devuelve `{ config, update, reset }`, esta línea extrae esas tres propiedades y las convierte en variables locales del componente. Es exactamente lo mismo que escribir:

```tsx
const resultado = useLandingPreview(PREVIEW_ENABLED);
const config = resultado.config;
const update = resultado.update;
const reset  = resultado.reset;
```

Pero en una sola línea. Los nombres `config`, `update` y `reset` funcionan porque coinciden exactamente con las claves del objeto que el hook devuelve. Si el hook devolviera `{ configuracion, actualizar, reiniciar }`, la destructuración tendría que usar esos nombres.

---

#### El mapa completo de origen de cada valor

```
useLandingPreview.ts
│
├─ const [config, setConfigState] = useState(...)
│         │
│         └─ config ──────────────────────────────→ Landing.tsx
│                                                    { config, update, reset }
│                                                            │
├─ const update = useCallback(...)                          │
│         │                                                 │
│         └─ update ──────────────────────────────→ Landing.tsx
│                                                    pasado como prop a
│                                                    <LandingPreviewPanel update={update}>
│
├─ const reset = useCallback(...)                           │
│         │                                                 │
│         └─ reset ───────────────────────────────→ Landing.tsx
│                                                    pasado como prop a
│                                                    <LandingPreviewPanel reset={reset}>
│
└─ return { config, update, reset }  ← aquí es donde los tres valores
                                       se empaquetan y se entregan al
                                       consumidor (Landing.tsx)
```

---

## Flujo 5 — El viaje del accent glow: cambiar a "turquoise"

**Pregunta que responde:** hago clic en "Turquoise". ¿Cómo termina cambiando el color del gradiente de los textos, el glow del hero y los orbs ambientales?

```
1. Clic en "Turquoise" en LandingPreviewPanel
       ↓

2. update("accentGlow", "turquoise")
       ↓

3. useLandingPreview actualiza estado + localStorage
       ↓

4. Landing.tsx re-renderiza con config.accentGlow = "turquoise"
       ↓

5. Landing.tsx aplica el atributo al div raíz:
       <div
         className={styles.landing}
         data-accent-glow="turquoise"
       >

       ↓

6. El navegador evalúa Landing.module.scss.
   El selector .landing[data-accent-glow="turquoise"] hace match:

       .Landing_landing__hash[data-accent-glow="turquoise"] {
         --lp-glow:           #24bbe5;
         --lp-gradient:       linear-gradient(115deg, #1ac8e0, #24bbe5, #18b8d0);
         --lp-ambient-orb-1:  rgba(36, 187, 229, 0.22);
         --lp-ambient-orb-2:  rgba(36, 210, 235, 0.16);
         --lp-ambient-orb-3:  rgba(24, 195, 218, 0.12);
       }

       ↓

7. Estos tokens son CSS custom properties definidos en el elemento .landing.
   Por herencia CSS, todos los hijos del div.landing reciben los nuevos valores.

       ↓

8. Efecto en cascada:

   Hero.tsx → .stageGlow usa background con rgba del glow → cambia de color
   Hero.tsx → .heading em usa var(--lp-gradient) → texto cambia de gradiente
   Hero.tsx → .btnPrimary usa var(--lp-gradient) → botón cambia de color
   Ambient.tsx → .orb-1 usa var(--lp-ambient-orb-1) → orb cambia de color
   FinalCTA.tsx → .title em usa var(--lp-gradient) → texto cambia
   (todo lo que use --lp-gradient o --lp-glow en cualquier sección)

       ↓

9. El usuario ve todos los acentos cyan/turquesa puros
   en lugar del gradiente mezclado original
```

**El concepto clave: herencia de custom properties**

Las CSS custom properties se heredan igual que `color` o `font-size`. Si defines `--lp-gradient` en el elemento padre (`.landing`), todos sus hijos que usen `var(--lp-gradient)` automáticamente reciben el nuevo valor. No hay que pasarle nada a ningún componente hijo — el CSS lo resuelve solo.

---

## Flujo 6 — El viaje de las partículas: desactivar

**Pregunta que responde:** hago clic en "Off" en el panel. ¿Cómo desaparecen las partículas del canvas?

```
1. Clic en "Off" en LandingPreviewPanel
       ↓

2. update("particles", "disabled")
       ↓

3. useLandingPreview actualiza config.particles = "disabled"
       ↓

4. Landing.tsx pasa la nueva prop a Hero:
       <Hero
         particlesEnabled={config.particles === "enabled"}
         //                 "disabled" === "enabled" → false
       />

       ↓

5. Hero.tsx evalúa la condición:
       {particlesEnabled && (
         <div className={styles.particles}>
           <Particles count={90} />
         </div>
       )}
       ← false && (...) → no renderiza nada

       ↓

6. React desmonta el componente <Particles> del DOM
       ↓

7. El useEffect cleanup de Particles.tsx se ejecuta:
       return () => {
         cancelAnimationFrame(animId);   ← detiene el loop de animación
         ro.disconnect();                ← desconecta el ResizeObserver
       };

       ↓

8. El canvas desaparece del DOM.
   El loop de animación para (no más uso de CPU/GPU para las partículas).
```

**¿Por qué el cleanup es importante?**

El canvas de partículas tiene un `requestAnimationFrame` que corre 60 veces por segundo. Si solo se ocultara con CSS (`display: none`) pero no se desmontara, el loop seguiría corriendo y consumiendo recursos innecesariamente. Al desmontar el componente con el operador `&&`, React ejecuta el cleanup del `useEffect` que cancela el animation frame y libera la memoria.

---

## Flujo 7 — El viaje completo de un componente nuevo hasta verse en pantalla

Este flujo es útil cuando vas a agregar una pantalla nueva al proyecto.

```
1. Creas el componente:
       src/modules/ventas/
       ├── Ventas.tsx
       └── Ventas.module.scss

       ↓

2. Ventas.module.scss importa las herramientas:
       @use "@/styles/abstracts" as *;
       // ← acceso a $variables, @include mixins, funciones rem()

       .container {
         @include surface(card);        // ← expande a background+border+radius+shadow
         color: var(--text-strong);     // ← token semántico del Design System
         padding: var(--space-6);       // ← token de espaciado
       }

       ↓

3. Ventas.tsx importa el módulo:
       import styles from './Ventas.module.scss'
       export function Ventas() {
         return <div className={styles.container}>...</div>
       }

       ↓

4. Registras la ruta en private.routes.tsx:
       { path: "ventas", element: <Ventas /> }

       ↓

5. Vite detecta el cambio (HMR):
       → compila Ventas.module.scss
       → hashea los nombres de clase: .container → .Ventas_container__abc123
       → inyecta el CSS al navegador sin recargar

       ↓

6. El usuario navega a /ventas:
       → AppRouter renderiza DashboardLayout + Ventas
       → DashboardLayout.tsx genera el breadcrumb "DivBrain › Ventas"
       → Ventas.tsx renderiza con los estilos compilados

       ↓

7. Los tokens se resuelven en runtime:
       var(--text-strong) → #19212b (light) o #f1f5f9 (dark) según data-theme
       var(--surface-card) → white (light) o #151d26 (dark)

       ↓

8. El componente respeta el tema automáticamente sin ningún código extra
```

---

## Resumen de los 7 flujos

| Flujo | Pregunta | Archivos clave |
|---|---|---|
| 1 | ¿Cómo llega `var(--text-strong)` al navegador? | `_variables.scss` → `_root.scss` → `main.scss` → `main.tsx` |
| 2 | ¿Qué hace `@include flex-center`? | `_mixins.scss` → componente `.module.scss` → CSS compilado |
| 3 | ¿Cómo funciona el cambio de tema? | `index.html` → `ThemeProvider` → `useTheme` → DOM `data-theme` → CSS |
| 4 | ¿Cómo cambia el layout a "split"? | Panel → `useLandingPreview` → `Landing.tsx` → `Hero.tsx` → `data-layout` → CSS |
| 5 | ¿Cómo cambia el accent glow? | Panel → estado → `data-accent-glow` en `.landing` → herencia CSS → tokens |
| 6 | ¿Cómo se desactivan las partículas? | Panel → estado → `particlesEnabled=false` → React desmonta → cleanup |
| 7 | ¿Cómo agrego una pantalla nueva? | Módulo → SCSS → ruta → Vite HMR → tokens heredados automáticamente |
