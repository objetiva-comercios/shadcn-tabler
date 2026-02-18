# shadcn-tabler

Transforma todos los componentes de [shadcn/ui](https://ui.shadcn.com/) para que luzcan visualmente identicos a [Tabler UI](https://tabler.io/) — mismos colores, tipografia, espaciado, bordes y sombras — mientras se mantiene la funcionalidad y API completa de shadcn.

## Demo

| Pagina | Ruta | Descripcion |
|--------|------|-------------|
| **Pagina principal** | `/` | Validacion visual de tokens de diseno: tipografia, colores, botones, inputs, tablas, cards, alerts, dialogs, selects, dropdowns |
| **Component Showcase** | `/showcase` | 46 familias de componentes shadcn transformados con estetica Tabler — baseline para regresion visual |
| **Admin Dashboard** | `/overview` | Dashboard "Metrix" con sidebar, navbar, stat cards, graficos Recharts, feed de actividad |
| **Customers** | `/customers` | Tabla interactiva TanStack Table con sorting, filtrado, paginacion y seleccion de filas |
| **Revenue** | `/revenue` | Pagina de analitica con 3 graficos (linea, area, barras) y tabla de desglose mensual |
| **Settings** | `/settings` | Formularios validados con React Hook Form + Zod, switches, checkboxes y zona de peligro |

## Stack Tecnologico

- **Framework**: [Next.js 16](https://nextjs.org/) con App Router y TypeScript
- **Componentes UI**: [shadcn/ui](https://ui.shadcn.com/) (59 componentes transformados)
- **Estilos**: [Tailwind CSS v4](https://tailwindcss.com/) con sistema de variables CSS de 3 capas
- **Estetica**: [Tabler UI v1.4](https://tabler.io/) — tokens de diseno extraidos del codigo fuente
- **Graficos**: [Recharts](https://recharts.org/)
- **Tablas**: [TanStack Table v8](https://tanstack.com/table)
- **Formularios**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Fuente**: [Inter](https://rsms.me/inter/) via `next/font` (pesos 300-700)
- **Tema**: Light/Dark con [next-themes](https://github.com/pacocoursey/next-themes)
- **Testing Visual**: [Playwright](https://playwright.dev/)

## Inicio Rapido

```bash
# Clonar el repositorio
git clone https://github.com/objetiva-comercios/shadcn-tabler.git
cd shadcn-tabler

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abrir [http://localhost:3210](http://localhost:3210) en el navegador.

## Scripts Disponibles

| Comando | Descripcion |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo en puerto 3210 |
| `npm run build` | Build de produccion |
| `npm start` | Servidor de produccion |
| `npm run lint` | Linting con ESLint |

## Sistema de Temas CSS (3 Capas)

El nucleo del proyecto es un sistema de variables CSS de 3 capas que traduce los tokens de diseno de Tabler al formato que espera shadcn:

```
Capa 1: Primitivos Tabler        --tabler-primary: #066fd1
            |
Capa 2: Significados Semanticos   --interactive-default: var(--tabler-primary)
            |
Capa 3: Aliases shadcn           --primary: var(--interactive-default)
```

### Capa 1 — Primitivos Tabler (`--tabler-*`)
Valores crudos extraidos del codigo fuente de Tabler: colores, tipografia, espaciado, bordes, sombras.

### Capa 2 — Significados Semanticos (`--surface-*`, `--text-*`, `--interactive-*`)
Tokens basados en intencion: superficie de pagina, texto primario, color interactivo, borde, etc.

### Capa 3 — Aliases shadcn (`--background`, `--primary`, `--card`, etc.)
Variables compatibles con shadcn que los componentes ya esperan. Light y dark mode se manejan aqui.

## Transformaciones de Componentes

Todos los 59 componentes de shadcn/ui estan transformados. Patrones principales:

| Propiedad | shadcn Original | Tabler |
|-----------|----------------|--------|
| Border radius (cards) | `rounded-xl` (12px) | `rounded-lg` (8px) |
| Border radius (botones) | `rounded-md` (6px) | `rounded-md` (6px) |
| Border radius (inputs) | `rounded-md` (6px) | `rounded-md` (6px) |
| Altura botones | `h-10` (40px) | `h-9` (36px) |
| Altura inputs | `h-10` (40px) | `h-9` (36px) |
| Sombras | `shadow-sm` | `shadow` (Tabler sutil) |
| Fondo inputs | `bg-transparent` | `bg-white` / `dark:bg-input` |
| Padding cards | `px-6` (24px) | `px-5` (20px) |
| Tabla headers | normal | `uppercase text-xs tracking-wide text-muted-foreground bg-muted/30` |
| Tabla celdas | `p-2` (8px) | `px-5 py-3` (20px/12px) |
| Texto body | gray-900 | gray-700 con `letter-spacing: -0.011em` |

## MCP Server

El proyecto incluye un servidor MCP (Model Context Protocol) que automatiza las transformaciones:

### Herramientas disponibles

| Herramienta | Descripcion |
|-------------|-------------|
| `transform-component` | Aplica transformacion Tabler a un componente shadcn |
| `query-aesthetic` | Retorna la especificacion completa de transformacion para un componente |
| `map-tokens` | Convierte una variable CSS de Tabler a su clase Tailwind equivalente |

### Configuracion

El servidor MCP se configura en `.mcp.json`:

```json
{
  "mcpServers": {
    "shadcn-tabler-mcp": {
      "command": "node",
      "args": ["ruta/al/mcp-server/dist/index.js"]
    }
  }
}
```

## Claude Code Skill

Incluye un skill para Claude Code (`.claude/skills/tabler/SKILL.md`) que guia la transformacion de componentes usando el servidor MCP y los patrones documentados.

### Uso

Cuando se trabaja con archivos en `components/ui/`, el skill se activa automaticamente y:

1. Consulta el servidor MCP antes de transformar
2. Aplica las clases CSS correctas segun el tipo de componente
3. Mantiene la API del componente intacta
4. Solo modifica clases visuales (border-radius, alturas, sombras, fondos)

## CLI (`shadcn-tabler`)

Herramienta de linea de comandos para automatizar migraciones:

```bash
# Migrar un proyecto shadcn existente
npx shadcn-tabler migrate --project ./mi-proyecto

# Generar documentacion de componentes
npx shadcn-tabler docs --output ./docs

# Comparacion visual (antes/despues)
npx shadcn-tabler diff --url http://localhost:3000
```

## Estructura del Proyecto

```
shadcn-tabler/
├── app/
│   ├── (dashboard)/          # Grupo de rutas del admin dashboard
│   │   ├── layout.tsx        # Shell: sidebar + navbar
│   │   ├── overview/         # Stat cards, graficos, actividad
│   │   ├── customers/        # Tabla TanStack Table
│   │   ├── revenue/          # Graficos y desglose
│   │   └── settings/         # Formularios React Hook Form + Zod
│   ├── showcase/             # 46 componentes para regresion visual
│   ├── layout.tsx            # Root layout (Inter font, ThemeProvider)
│   ├── globals.css           # Sistema CSS de 3 capas
│   └── page.tsx              # Pagina principal con demos
├── components/
│   ├── ui/                   # 59 componentes shadcn transformados
│   ├── dashboard/            # Componentes del admin (sidebar, navbar, etc.)
│   └── theme-toggle.tsx      # Switch light/dark
├── lib/
│   └── mock-data/            # Datos de ejemplo (customers, revenue, activity)
├── .claude/
│   └── skills/tabler/        # Skill de Claude Code
└── postcss.config.mjs        # Configuracion Tailwind v4
```

## Requisitos

- Node.js 18+
- npm 9+

## Licencia

MIT
