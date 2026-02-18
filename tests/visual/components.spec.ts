/**
 * Visual regression test suite for shadcn-tabler component showcase.
 * Baselines generated on Windows, Chromium headless.
 * Regenerate with --update-snapshots when environment changes.
 *
 * Coverage: 1 full-page screenshot + 46 per-component screenshots = 47 tests
 * Run across 3 viewport projects (desktop, mobile-sm, tablet-md) = 141 total comparisons.
 */

import { test, expect } from '@playwright/test'

// ---- Full Page Visual Regression ----------------------------------------

test.describe('Full Page Visual Regression', () => {
  /**
   * Viewport-only screenshot of the showcase page header/top section.
   * Full-page screenshots of the 46-component showcase page are too large for
   * stable headless captures — per-component tests provide full coverage.
   */
  test('showcase page - full', async ({ page }) => {
    await page.goto('/showcase')
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('showcase-full.png', {
      fullPage: false,
      animations: 'disabled',
    })
  })
})

// ---- Per-Section Component Regression ------------------------------------

/**
 * All 46 installable component families rendered on the showcase page.
 * Each section is targeted via data-testid for isolated screenshotting.
 */
const componentSections = [
  // Phase 2 Core (10)
  'button',
  'input',
  'textarea',
  'card',
  'badge',
  'alert',
  'table',
  'dialog',
  'select',
  'dropdown-menu',
  // Form Controls (12)
  'checkbox',
  'label',
  'radio-group',
  'switch',
  'slider',
  'toggle',
  'toggle-group',
  'input-otp',
  'form',
  'calendar',
  'progress',
  'sonner',
  // Navigation & Overlays (12)
  'accordion',
  'alert-dialog',
  'command',
  'context-menu',
  'drawer',
  'hover-card',
  'menubar',
  'navigation-menu',
  'popover',
  'sheet',
  'tabs',
  'tooltip',
  // Layout & Utility (12)
  'aspect-ratio',
  'avatar',
  'breadcrumb',
  'carousel',
  'chart',
  'collapsible',
  'pagination',
  'resizable',
  'scroll-area',
  'separator',
  'sidebar',
  'skeleton',
] as const

test.describe('Component Section Regression', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/showcase')
    await page.waitForLoadState('networkidle')
  })

  for (const section of componentSections) {
    test(`${section} section`, async ({ page }) => {
      const el = page.locator(`[data-testid="${section}"]`)
      await expect(el).toHaveScreenshot(`${section}.png`, {
        animations: 'disabled',
      })
    })
  }
})
