# shadcn-tabler

Toolkit completo para transformar todos los componentes de [shadcn/ui](https://ui.shadcn.com/) y que luzcan idénticos a [Tabler UI](https://tabler.io/) — mismos colores, tipografía, espaciado, bordes y sombras — manteniendo intacta la funcionalidad y API de shadcn. Dirigido a desarrolladores que quieren la composabilidad de shadcn con la estética pulida de admin de Tabler, sin tener que elegir entre ambos sistemas.

El proyecto incluye un sistema de temas CSS de 3 capas que conecta los design tokens de Tabler con shadcn, 46 componentes transformados, un servidor MCP con herramientas automatizadas, una Skill de Claude Code para flujos de transformación asistidos por IA, y un dashboard de administración Next.js como demostración funcional.

## Tecnologías

| Categoría | Tecnología |
|-----------|-----------|
| Framework | [Next.js 16](https://nextjs.org/) con App Router |
| Lenguaje | TypeScript 5.9 |
| Componentes | [shadcn/ui](https://ui.shadcn.com/) — 46 componentes transformados |
| Primitivas UI | [Radix UI](https://www.radix-ui.com/) (paquete unificado `radix-ui`) |
| Estilos | [Tailwind CSS v4](https://tailwindcss.com/) con `@theme inline` |
| Fuente de diseño | [Tabler UI v1.4](https://tabler.io/) — design tokens extraídos |
| Charts | [Recharts](https://recharts.org/) |
| Tablas | [TanStack Table v8](https://tanstack.com/table) |
| Formularios | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| Tipografía | [Inter](https://rsms.me/inter/) via `next/font` (pesos 300-700) |
| Temas | Light/Dark con [next-themes](https://github.com/pacocoursey/next-themes) |
| Iconos | [Lucide React](https://lucide.dev/) |
| MCP Server | [@modelcontextprotocol/sdk](https://github.com/modelcontextprotocol/typescript-sdk) + Zod |
| Testing visual | [Playwright](https://playwright.dev/) — 141 baselines en 3 viewports |

## Requisitos previos

- Node.js 18+
- npm 9+

## Instalación

```bash
git clone https://github.com/objetiva-comercios/shadcn-tabler.git
cd shadcn-tabler
npm install
```

## Uso

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo en puerto 3210 |
| `npm run build` | Build de producción |
| `npm start` | Servidor de producción |
| `npm run lint` | Verificación ESLint |

### Desarrollo

```bash
npm run dev
```

Abrir [http://localhost:3210](http://localhost:3210) en el navegador.

### Como proyecto de referencia

Navegar las páginas demo para ver componentes shadcn con estilo Tabler en acción:

| Página | Ruta | Descripción |
|--------|------|-------------|
| Home | `/` | Validación visual de tokens — tipografía, colores, botones, inputs, tablas, cards |
| Component Showcase | `/showcase` | Las 46 familias de componentes renderizadas para regresión visual |
| Dashboard | `/overview` | Admin con stat cards, charts Recharts, feed de actividad |
| Customers | `/customers` | TanStack Table con sorting, filtering, paginación, selección de filas |
| Revenue | `/revenue` | Analytics con 3 tipos de charts y tabla de desglose mensual |
| Settings | `/settings` | Formularios validados con React Hook Form + Zod, switches, zona de peligro |

### Como flujo asistido por IA (Claude Code)

1. Instalar el servidor MCP (configurado en `.mcp.json`)
2. La Skill de Claude Code se activa automáticamente al editar archivos en `components/ui/`
3. La IA consulta las reglas de transformación del servidor MCP y aplica el estilo Tabler

```
# Herramientas MCP disponibles:
transform-component  — Aplica transformación Tabler a un componente shadcn
query-aesthetic      — Obtiene la spec completa de transformación para un componente
map-tokens           — Convierte una variable CSS de Tabler a su clase Tailwind
```

## Arquitectura del proyecto

```
shadcn-tabler/
├── app/
│   ├── globals.css                  # Sistema de variables CSS de 3 capas
│   ├── layout.tsx                   # Layout raíz (Inter font, ThemeProvider)
│   ├── page.tsx                     # Página de validación de tokens
│   ├── (dashboard)/                 # Route group del admin dashboard
│   │   ├── layout.tsx               # Shell (sidebar + navbar)
│   │   ├── overview/page.tsx        # Stat cards, charts, feed de actividad
│   │   ├── customers/page.tsx       # TanStack Table con sorting/filtering
│   │   ├── revenue/page.tsx         # Charts de analytics + tabla de desglose
│   │   └── settings/page.tsx        # Formularios validados con RHF + Zod
│   └── showcase/                    # Showcase de componentes
│       ├── page.tsx                 # 46 familias de componentes
│       └── layout.tsx               # Toggle de modo vanilla
├── components/
│   ├── ui/                          # 46 componentes shadcn con estética Tabler
│   ├── dashboard/                   # Componentes específicos del admin
│   │   ├── app-sidebar.tsx          # Navegación con SidebarProvider
│   │   ├── dashboard-navbar.tsx     # Navbar superior con theme toggle
│   │   ├── breadcrumb-nav.tsx       # Breadcrumbs dinámicos
│   │   ├── data-table.tsx           # DataTable reutilizable (TanStack + shadcn)
│   │   └── stat-card.tsx            # Card de métricas con badges de tendencia
│   └── theme-toggle.tsx             # Switch light/dark
├── lib/
│   ├── utils.ts                     # Utilidad cn() (clsx + tailwind-merge)
│   ├── tokens/                      # Extracción de design tokens
│   │   ├── tabler-extract.json      # Todos los tokens extraídos de Tabler
│   │   ├── mapping-table.md         # Mapeo completo Tabler → shadcn
│   │   └── extract-tabler-tokens.cjs  # Script de extracción
│   └── mock-data/                   # Datos demo (customers, revenue, activity)
├── mcp-server/
│   └── src/
│       ├── index.ts                 # Entry point del servidor MCP
│       ├── data/                    # Patrones y mapeo de tokens
│       └── utils/                   # Utilidades de lectura de archivos
├── tests/
│   └── visual/
│       ├── components.spec.ts       # Tests de regresión visual Playwright
│       └── components.spec.ts-snapshots/  # 141 PNGs baseline (3 viewports)
├── .claude/
│   └── skills/tabler/              # Skill de Claude Code
│       ├── SKILL.md                 # Workflow de transformación + integración MCP
│       └── references/              # Docs detallados de transformación
├── CLAUDE.md                        # Directivas de proyecto para IA
├── .mcp.json                        # Configuración del servidor MCP
└── playwright.config.ts             # Config de tests de regresión visual
```

### Sistema de variables CSS de 3 capas

La innovación central del proyecto. Tres capas conectan el sistema de diseño de Tabler (basado en Bootstrap) con las variables CSS de shadcn (basadas en Tailwind):

```
Capa 1: Primitivas Tabler       --tabler-primary: #066fd1
             ↓
Capa 2: Significados semánticos  --interactive-default: var(--tabler-primary)
             ↓
Capa 3: Aliases shadcn           --primary: var(--interactive-default)
```

- **Capa 1** (`--tabler-*`) — Valores crudos extraídos del código fuente de Tabler
- **Capa 2** (`--surface-*`, `--text-*`, `--interactive-*`) — Tokens basados en intención de uso
- **Capa 3** (`--background`, `--primary`, `--card`, etc.) — Variables compatibles con shadcn que consumen los componentes. Light/dark se maneja aquí

### Patrones de transformación

Cambios clave aplicados a los 46 componentes shadcn:

| Propiedad | shadcn default | Estilo Tabler |
|-----------|---------------|--------------|
| Border-radius de cards | `rounded-xl` (12px) | `rounded-lg` (8px) |
| Altura de botones/inputs | `h-10` (40px) | `h-9` (36px) |
| Sombras | `shadow-sm` | `shadow` (sutil Tabler) |
| Background de inputs | `bg-transparent` | `bg-white` / `dark:bg-input` |
| Padding de cards | `px-6` (24px) | `px-5` (20px) |
| Headers de tablas | Texto normal | `uppercase text-xs tracking-wide text-muted-foreground bg-muted/30` |
| Celdas de tablas | `p-2` (8px) | `px-5 py-3` (20px/12px) |
| Texto del body | gray-900 | gray-700 con `letter-spacing: -0.011em` |

Ninguna API de componente se modifica. Todos los props, variantes y features de accesibilidad originales de shadcn permanecen intactos.

## Componentes transformados (46)

**Controles de formulario** — Button, Input, Textarea, Select, Checkbox, Radio Group, Switch, Slider, Toggle, Toggle Group, Calendar, Input OTP, Form, Label

**Visualización de datos** — Table, Card, Badge, Avatar, Aspect Ratio, Carousel, Chart, Progress, Separator, Skeleton

**Feedback** — Alert, Alert Dialog, Dialog, Drawer, Sheet, Sonner (Toast), Tooltip, Hover Card, Popover

**Navegación** — Breadcrumb, Command, Context Menu, Dropdown Menu, Menubar, Navigation Menu, Pagination, Sidebar, Tabs

**Layout** — Accordion, Collapsible, Resizable Panel, Scroll Area

## Testing visual

141 baselines de screenshots Playwright en 3 viewports (desktop 1280px, tablet 768px, mobile 576px). La página showcase en `/showcase` renderiza todas las familias de componentes con atributos `data-testid` para capturas aisladas por componente.

## Temas

Modos light y dark con prevención de FOUC (script inline lee localStorage antes de la hidratación de React). Los 46 componentes soportan ambos temas mediante el sistema de variables CSS — no se necesitan prefijos `dark:` en el código de los componentes.

## Estado del proyecto

- **Milestone v1.0** — completado (7 fases, 23 planes)
- Progreso: 100%
- Último avance: 2026-02-20

## License

MIT
