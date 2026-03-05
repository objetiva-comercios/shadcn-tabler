export interface TokenMapping {
  shadcnAlias: string;
  value: string;
  tailwindClass: string;
  category: string;
}

export const TOKEN_MAP: Record<string, TokenMapping> = {
  // Border Radius
  "--tabler-border-radius-sm": {
    shadcnAlias: "--radius-sm",
    value: "4px",
    tailwindClass: "rounded-sm",
    category: "border-radius",
  },
  "--tabler-border-radius": {
    shadcnAlias: "--radius",
    value: "6px",
    tailwindClass: "rounded",
    category: "border-radius",
  },
  "--tabler-border-radius-md": {
    shadcnAlias: "--radius-md",
    value: "6px",
    tailwindClass: "rounded-md",
    category: "border-radius",
  },
  "--tabler-border-radius-lg": {
    shadcnAlias: "--radius-lg",
    value: "8px",
    tailwindClass: "rounded-lg",
    category: "border-radius",
  },
  "--tabler-border-radius-pill": {
    shadcnAlias: "—",
    value: "100rem",
    tailwindClass: "rounded-full",
    category: "border-radius",
  },

  // Shadows
  "--tabler-shadow-sm": {
    shadcnAlias: "--shadow-sm",
    value: "0 1px 3px 0 rgba(18,18,23,0.1), 0 1px 2px 0 rgba(18,18,23,0.06)",
    tailwindClass: "shadow-sm",
    category: "shadow",
  },
  "--tabler-shadow": {
    shadcnAlias: "--shadow",
    value: "rgba(18,18,23,0.04) 0 2px 4px 0",
    tailwindClass: "shadow",
    category: "shadow",
  },
  "--tabler-shadow-md": {
    shadcnAlias: "--shadow-md",
    value: "0 4px 6px -1px rgba(18,18,23,0.1), 0 2px 4px -1px rgba(18,18,23,0.06)",
    tailwindClass: "shadow-md",
    category: "shadow",
  },
  "--tabler-shadow-lg": {
    shadcnAlias: "--shadow-lg",
    value: "0 10px 15px -3px rgba(18,18,23,0.1), 0 4px 6px -2px rgba(18,18,23,0.05)",
    tailwindClass: "shadow-lg",
    category: "shadow",
  },
  "--tabler-shadow-xl": {
    shadcnAlias: "--shadow-xl",
    value: "0 20px 25px -5px rgba(18,18,23,0.1), 0 10px 10px -5px rgba(18,18,23,0.04)",
    tailwindClass: "shadow-xl",
    category: "shadow",
  },
  "--tabler-shadow-2xl": {
    shadcnAlias: "--shadow-2xl",
    value: "0 25px 50px -12px rgba(18,18,23,0.25)",
    tailwindClass: "shadow-2xl",
    category: "shadow",
  },
  "--tabler-shadow-border": {
    shadcnAlias: "—",
    value: "inset 0 0 0 1px rgba(4,32,69,0.1)",
    tailwindClass: "shadow-border",
    category: "shadow",
  },
  "--tabler-shadow-input": {
    shadcnAlias: "—",
    value: "0 1px 1px rgba(18,18,23,0.06)",
    tailwindClass: "shadow-xs",
    category: "shadow",
  },
  "--tabler-shadow-card": {
    shadcnAlias: "—",
    value: "0 0 4px rgba(18,18,23,0.04)",
    tailwindClass: "shadow",
    category: "shadow",
  },

  // Spacing
  "--tabler-spacer-0": {
    shadcnAlias: "—",
    value: "0",
    tailwindClass: "spacing-0",
    category: "spacing",
  },
  "--tabler-spacer-1": {
    shadcnAlias: "—",
    value: "0.25rem (4px)",
    tailwindClass: "spacing-1",
    category: "spacing",
  },
  "--tabler-spacer-2": {
    shadcnAlias: "—",
    value: "0.5rem (8px)",
    tailwindClass: "spacing-2",
    category: "spacing",
  },
  "--tabler-spacer-3": {
    shadcnAlias: "—",
    value: "1rem (16px)",
    tailwindClass: "spacing-4",
    category: "spacing",
  },
  "--tabler-spacer-4": {
    shadcnAlias: "—",
    value: "1.5rem (24px)",
    tailwindClass: "spacing-6",
    category: "spacing",
  },
  "--tabler-spacer-5": {
    shadcnAlias: "—",
    value: "2rem (32px)",
    tailwindClass: "spacing-8",
    category: "spacing",
  },
  "--tabler-spacer-6": {
    shadcnAlias: "—",
    value: "2.5rem (40px)",
    tailwindClass: "spacing-10",
    category: "spacing",
  },
  "--tabler-spacer-7": {
    shadcnAlias: "—",
    value: "3rem (48px)",
    tailwindClass: "spacing-12",
    category: "spacing",
  },
  "--tabler-spacer-8": {
    shadcnAlias: "—",
    value: "4rem (64px)",
    tailwindClass: "spacing-16",
    category: "spacing",
  },

  // Typography
  "--tabler-font-size-base": {
    shadcnAlias: "—",
    value: "0.875rem (14px)",
    tailwindClass: "text-sm",
    category: "typography",
  },
  "--tabler-font-size-xs": {
    shadcnAlias: "—",
    value: "0.75rem (12px)",
    tailwindClass: "text-xs",
    category: "typography",
  },
  "--tabler-font-size-sm": {
    shadcnAlias: "—",
    value: "0.875rem (14px)",
    tailwindClass: "text-sm",
    category: "typography",
  },
  "--tabler-font-size-md": {
    shadcnAlias: "—",
    value: "1rem (16px)",
    tailwindClass: "text-base",
    category: "typography",
  },
  "--tabler-font-size-lg": {
    shadcnAlias: "—",
    value: "1.25rem (20px)",
    tailwindClass: "text-xl",
    category: "typography",
  },
  "--tabler-line-height-base": {
    shadcnAlias: "—",
    value: "1.4285714286",
    tailwindClass: "leading-normal",
    category: "typography",
  },
  "--tabler-line-height-sm": {
    shadcnAlias: "—",
    value: "1.1428571429",
    tailwindClass: "leading-tight",
    category: "typography",
  },
  "--tabler-font-weight-medium": {
    shadcnAlias: "—",
    value: "500",
    tailwindClass: "font-medium",
    category: "typography",
  },
  "--tabler-font-weight-bold": {
    shadcnAlias: "—",
    value: "600",
    tailwindClass: "font-semibold",
    category: "typography",
  },

  // Colors — Primary & Status
  "--tabler-primary": {
    shadcnAlias: "--primary",
    value: "#066fd1",
    tailwindClass: "text-primary / bg-primary",
    category: "color",
  },
  "--tabler-white": {
    shadcnAlias: "--primary-foreground",
    value: "#ffffff",
    tailwindClass: "text-primary-foreground",
    category: "color",
  },
  "--tabler-danger": {
    shadcnAlias: "--destructive",
    value: "#d63939",
    tailwindClass: "text-destructive / bg-destructive",
    category: "color",
  },
  "--tabler-success": {
    shadcnAlias: "--interactive-success (Layer 2)",
    value: "#2fb344",
    tailwindClass: "—",
    category: "color",
  },
  "--tabler-warning": {
    shadcnAlias: "--interactive-warning (Layer 2)",
    value: "#f59f00",
    tailwindClass: "—",
    category: "color",
  },
  "--tabler-info": {
    shadcnAlias: "--interactive-info (Layer 2)",
    value: "#4299e1",
    tailwindClass: "—",
    category: "color",
  },
};
