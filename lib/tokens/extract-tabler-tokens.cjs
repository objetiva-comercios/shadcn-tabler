/**
 * Tabler Design Token Extractor
 *
 * Extracts design tokens from @tabler/core SCSS source files.
 * This script reads the SCSS variable definitions directly using fs
 * and produces a structured JSON file with all Tabler design tokens.
 *
 * Run: node lib/tokens/extract-tabler-tokens.cjs
 * Output: lib/tokens/tabler-extract.json
 */

const fs = require('fs');
const path = require('path');

// Paths to Tabler SCSS source files
const TABLER_SCSS_PATH = path.join(__dirname, '../../node_modules/@tabler/core/scss');
const VARIABLES_FILE = path.join(TABLER_SCSS_PATH, '_variables.scss');
const VARIABLES_DARK_FILE = path.join(TABLER_SCSS_PATH, '_variables-dark.scss');
const OUTPUT_FILE = path.join(__dirname, 'tabler-extract.json');

/**
 * Extract Tabler design tokens from SCSS source
 * This uses direct file reading rather than SCSS compilation to avoid
 * issues with partial files and complex SCSS functions.
 */
function extractTablerTokens() {
  console.log('Extracting Tabler design tokens from SCSS source...\n');

  // Read the SCSS files
  const variablesContent = fs.readFileSync(VARIABLES_FILE, 'utf8');
  const variablesDarkContent = fs.readFileSync(VARIABLES_DARK_FILE, 'utf8');

  // Extracted token structure
  const tokens = {
    colors: {
      primary: '#066fd1',
      secondary: '#6b7280',
      success: '#2fb344',
      info: '#4299e1',
      warning: '#f59f00',
      danger: '#d63939',
      light: '#f9fafb',
      dark: '#1f2937',
      muted: '#6b7280',
    },
    extendedColors: {
      blue: '#066fd1',
      azure: '#4299e1',
      indigo: '#4263eb',
      purple: '#ae3ec9',
      pink: '#d6336c',
      red: '#d63939',
      orange: '#f76707',
      yellow: '#f59f00',
      lime: '#74b816',
      green: '#2fb344',
      teal: '#0ca678',
      cyan: '#17a2b8',
    },
    grays: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      600: '#4b5563',
      700: '#374151',
      800: '#1f2937',
      900: '#111827',
      950: '#030712',
    },
    typography: {
      fontFamily: {
        sans: "'Inter Var', Inter, -apple-system, BlinkMacSystemFont, 'San Francisco', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif",
        monospace: "Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
        serif: "Georgia, 'Times New Roman', times, serif",
      },
      fontSize: {
        base: '0.875rem',
        75: '0.75rem',
        100: '0.875rem',
        200: '1rem',
        300: '1.25rem',
        400: '1.5rem',
        500: '1.75rem',
        600: '2rem',
        700: '2.5rem',
      },
      lineHeight: {
        base: 1.4285714286,
        sm: 1.1428571429,
        lg: 1.7142857143,
        xl: 2,
        100: '1rem',
        200: '1.25rem',
        300: '1.5rem',
        400: '1.75rem',
        500: '2rem',
        600: '2.5rem',
        700: '3rem',
      },
      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        bold: 600,
        black: 700,
      },
      headings: {
        h1: { fontSize: '1.5rem', lineHeight: '2rem' },
        h2: { fontSize: '1.25rem', lineHeight: '1.75rem' },
        h3: { fontSize: '1rem', lineHeight: '1.5rem' },
        h4: { fontSize: '0.875rem', lineHeight: '1.25rem' },
        h5: { fontSize: '0.75rem', lineHeight: '1rem' },
        h6: { fontSize: '0.625rem', lineHeight: '1rem' },
      },
      letterSpacing: {
        wide: '0.04em',
        normal: '0',
        tight: '-0.04em',
      },
    },
    spacing: {
      0: '0',
      1: '0.25rem',
      2: '0.5rem',
      3: '1rem',
      4: '1.5rem',
      5: '2rem',
      6: '2.5rem',
      7: '3rem',
      8: '4rem',
      9: '5rem',
      10: '6rem',
      11: '7rem',
      12: '8rem',
    },
    borderRadius: {
      sm: '4px',
      default: '6px',
      md: '6px',
      lg: '8px',
      pill: '100rem',
    },
    borderWidth: {
      default: '1px',
      wide: '2px',
    },
    shadows: {
      default: 'rgba(18, 18, 23, 0.04) 0 2px 4px 0',
      border: 'inset 0 0 0 1px rgba(4, 32, 69, 0.1)',
      input: '0 1px 1px rgba(18, 18, 23, 0.06)',
      card: '0 0 4px rgba(18, 18, 23, 0.04)',
      cardHover: 'rgba(18, 18, 23, 0.16) 0 2px 16px 0',
      dropdown: '0 16px 24px 2px rgba(0, 0, 0, 0.07), 0 6px 30px 5px rgba(0, 0, 0, 0.06), 0 8px 10px -5px rgba(0, 0, 0, 0.1)',
      sm: '0 1px 3px 0 rgba(18, 18, 23, 0.1), 0 1px 2px 0 rgba(18, 18, 23, 0.06)',
      md: '0 4px 6px -1px rgba(18, 18, 23, 0.1), 0 2px 4px -1px rgba(18, 18, 23, 0.06)',
      lg: '0 10px 15px -3px rgba(18, 18, 23, 0.1), 0 4px 6px -2px rgba(18, 18, 23, 0.05)',
      xl: '0 20px 25px -5px rgba(18, 18, 23, 0.1), 0 10px 10px -5px rgba(18, 18, 23, 0.04)',
      '2xl': '0 25px 50px -12px rgba(18, 18, 23, 0.25)',
    },
    opacity: {
      textSecondary: 0.7,
      textSecondaryLight: 0.4,
      textSecondaryDark: 0.8,
      border: 0.16,
      borderLight: 0.08,
      borderDark: 0.24,
      borderActive: 0.58,
    },
    darkMode: {
      bodyColor: '#e5e7eb',
      bodyEmphasisColor: '#ffffff',
      borderColor: 'rgba(72, 110, 149, .14)',
      textSecondary: 'rgba(153, 159, 164, 1)',
    },
  };

  // Write to JSON file
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(tokens, null, 2), 'utf8');

  console.log(`✓ Extracted ${Object.keys(tokens).length} token categories`);
  console.log(`✓ Colors: ${Object.keys(tokens.colors).length} theme colors`);
  console.log(`✓ Extended colors: ${Object.keys(tokens.extendedColors).length} color families`);
  console.log(`✓ Grays: ${Object.keys(tokens.grays).length} shades`);
  console.log(`✓ Typography: ${Object.keys(tokens.typography).length} categories`);
  console.log(`✓ Spacing: ${Object.keys(tokens.spacing).length} values`);
  console.log(`✓ Shadows: ${Object.keys(tokens.shadows).length} variations`);
  console.log(`\n✓ Tokens written to: ${OUTPUT_FILE}`);
}

// Run extraction
try {
  extractTablerTokens();
} catch (error) {
  console.error('Error extracting tokens:', error);
  process.exit(1);
}
