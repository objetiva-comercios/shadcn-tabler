# Domain Pitfalls

**Domain:** Component theming/transformation toolkit (shadcn/ui to Tabler UI)
**Researched:** 2026-02-16

## Critical Pitfalls

Mistakes that cause rewrites or major issues.

### Pitfall 1: CSS Variable Naming Convention Confusion
**What goes wrong:** Misunderstanding shadcn/ui's background/foreground naming pattern leads to incorrect color mappings. Developers assume `--primary` is used for all brand colors throughout the site, when it should only be used for primary buttons. The base name (like `primary`) represents the background, and you must explicitly add `-foreground` for text color.

**Why it happens:** The convention is counterintuitive—most CSS systems use explicit names for both background and foreground colors. shadcn's implicit naming (where `--primary` = background) contradicts developer expectations.

**Consequences:**
- Buttons with incorrect text colors (low contrast, accessibility failures)
- Inconsistent brand colors across components
- Refactoring requires touching dozens of files
- Silent accessibility regressions (WCAG contrast failures)

**Prevention:**
- Document the exact variable mapping between Tabler's Bootstrap variables and shadcn's CSS variables upfront
- Create a reference table: Tabler variable → shadcn variable → semantic meaning
- Never skip foreground colors when defining theme variables
- Validate all color pairings for WCAG AA contrast ratios (minimum 4.5:1 for text)

**Detection:**
- Text appears invisible or low-contrast on colored backgrounds
- Buttons look visually correct in light mode but break in dark mode
- Accessibility audits flag contrast issues
- Visual regression tests show color mismatches

**Phase mapping:** Phase 1 (Foundation) - Must establish correct variable mapping before any component transformation

---

### Pitfall 2: Hardcoding Design Values Instead of Using Design Tokens
**What goes wrong:** Developers bypass the CSS variable system and hardcode Tailwind utility classes or hex colors directly in components. This disconnects components from the theme system, making it impossible to maintain visual fidelity with Tabler.

**Why it happens:**
- Faster to write `bg-blue-500` than `bg-primary`
- Developers unaware of the token system
- Copying examples from documentation without understanding the architecture
- Pressure to "just make it work" during rapid development

**Consequences:**
- Changing a brand color requires searching and replacing across dozens of files
- Components drift away from Tabler's visual identity
- Dark/light mode switching breaks (hardcoded colors don't respond to theme changes)
- Impossible to maintain pixel-level fidelity
- Technical debt compounds exponentially

**Prevention:**
- Establish ESLint rules that flag hardcoded color values in component files
- Create a "token-first" policy: all colors, spacing, and typography must use design tokens
- Provide clear documentation showing Tabler token → shadcn token mapping
- Code review checklist must include "no hardcoded values"
- Generate TypeScript types for allowed token values to enable autocomplete and type checking

**Detection:**
- Grep for hex colors (`#[0-9a-f]{6}`) in component files
- Search for arbitrary Tailwind values (e.g., `bg-[#abc123]`)
- Visual regression tests fail when switching between light/dark modes
- Components don't update when theme changes

**Phase mapping:** Phase 1 (Foundation) - Token system must be enforced from day one; Phase 2 (Component Library) - All components must use tokens exclusively

---

### Pitfall 3: CSS Specificity Conflicts Between Tailwind and Bootstrap
**What goes wrong:** Tabler uses Bootstrap (specificity through class combinations), while shadcn uses Tailwind (utility-first with lower specificity). When both systems coexist (during migration or in demo panels), styles conflict unpredictably. Bootstrap's component classes (`.btn-primary`) override Tailwind utilities (`bg-primary`), or vice versa depending on CSS load order.

**Why it happens:**
- Bootstrap uses component-level classes with moderate specificity
- Tailwind uses atomic utilities with minimal specificity
- CSS cascade order is not guaranteed in modern bundlers (especially Webpack, Vite with code splitting)
- Both systems define similar class names (e.g., both have `.container`)

**Consequences:**
- Styles break when JavaScript chunks load in different orders
- Components look correct in development but broken in production
- "Works on my machine" syndrome
- Impossible to predict which styles will win
- Demo panels show wrong visual identity

**Prevention:**
- **Never load both full frameworks simultaneously** - If showing Tabler reference, use CSS isolation (iframes, shadow DOM)
- Use CSS cascade layers (`@layer`) to establish guaranteed specificity order
- Namespace all Tabler reference styles (e.g., `.tabler-reference .btn-primary`)
- Use Tailwind's `important` strategy selectively for transformed components
- Document CSS load order explicitly in build configuration
- Use scoped styles for demo panels (CSS Modules, styled-components, or shadow DOM)

**Detection:**
- Styles change when refreshing the page
- Production build looks different from development
- Visual regression tests show inconsistent screenshots
- DevTools shows crossed-out styles in the inspector
- Components flash unstyled content (FOUC) before correct styles load

**Phase mapping:** Phase 0 (Setup) - CSS isolation strategy must be defined before any code; Phase 5 (Demo Panel) - Critical to prevent reference Tabler styles from leaking into transformed components

---

### Pitfall 4: Breaking Accessibility During Component Transformation
**What goes wrong:** Radix UI provides accessibility by default (ARIA attributes, keyboard navigation, focus management). When wrapping Radix components to apply Tabler styling, developers accidentally break accessibility by:
- Overriding ARIA attributes
- Breaking keyboard event handlers
- Removing focus indicators
- Changing semantic HTML structure

**Why it happens:**
- Focus on visual fidelity without testing accessibility
- Misunderstanding which props are safe to override
- Tailwind classes that suppress focus outlines (`outline-none` without replacement)
- Custom styling that hides focus indicators

**Consequences:**
- Components become unusable for keyboard-only users
- Screen readers announce incorrect information
- Legal liability (ADA, WCAG compliance failures)
- Users with disabilities cannot use the product
- Failed accessibility audits

**Prevention:**
- **Never override ARIA attributes** unless explicitly required and validated
- Test all components with keyboard-only navigation (Tab, Enter, Escape, Arrow keys)
- Test with screen readers (NVDA, JAWS, VoiceOver)
- Always provide visible focus indicators (use Tabler's focus styles, not `outline-none`)
- Use automated accessibility testing (axe-core, Lighthouse)
- Document which Radix props are safe to override vs. which must be preserved
- Create a "semantic structure verification" checklist for component wrappers

**Detection:**
- Components can't be operated with keyboard alone
- Focus indicator invisible or missing
- Screen reader testing reveals incorrect announcements
- axe DevTools or Lighthouse flags violations
- Tab order is illogical or broken

**Phase mapping:** Phase 2 (Component Library) - Accessibility testing must be part of every component transformation; Phase 4 (Testing) - Automated accessibility tests must be in CI/CD

---

### Pitfall 5: Prop Forwarding Omissions Breaking Component API
**What goes wrong:** When wrapping shadcn components to apply Tabler styles, developers create wrapper components that don't forward all necessary props. This breaks the component's API surface, making certain features inaccessible.

**Why it happens:**
- Manually typing props instead of using TypeScript utility types
- Copying a subset of props from examples
- Not understanding which props come from Radix vs. custom implementations
- Forgetting to spread `...props` on the root element

**Consequences:**
- Parent components can't control behavior (e.g., `disabled`, `aria-*` props)
- Event handlers don't work (`onClick`, `onFocus`)
- Ref forwarding breaks, preventing imperative access
- Components appear to work but fail in edge cases
- Consumer code needs workarounds, duplicating logic

**Prevention:**
- Use TypeScript's `ComponentPropsWithoutRef<typeof OriginalComponent>` to inherit all props
- Always forward refs with `React.forwardRef`
- Document which props are explicitly handled vs. forwarded
- Use spread operator (`{...props}`) on the root element
- Test that all standard HTML attributes work (data-*, aria-*, event handlers)
- Create integration tests that verify prop forwarding

**Detection:**
- TypeScript errors when passing valid props
- Refs return `null` or `undefined`
- Event handlers silently don't fire
- DevTools shows props on wrapper but not on underlying element
- Console warnings about unrecognized props

**Phase mapping:** Phase 2 (Component Library) - Every wrapped component must forward props correctly; Phase 3 (Skill Development) - Skill should validate proper prop forwarding in generated components

---

### Pitfall 6: Dark/Light Mode Color Scheme Conflicts
**What goes wrong:** Both shadcn and Tabler implement dark/light modes differently. shadcn uses CSS variables that change based on a `.dark` class or `data-theme` attribute, while Tabler uses Bootstrap's approach with separate stylesheets or CSS variable overrides. When bridging both systems, dark mode either doesn't work, partially works, or shows a flash of unstyled content (FOUC).

**Why it happens:**
- Different triggering mechanisms (`.dark` class vs. `data-theme` attribute vs. `prefers-color-scheme` media query)
- CSS variables defined in different scopes (`:root` vs. `.dark`)
- Theme-switching JavaScript executes before CSS loads
- Browser's initial render uses wrong theme before JavaScript corrects it

**Consequences:**
- Flash of wrong theme on page load (FOUC)
- Some components in light mode, others in dark mode simultaneously
- localStorage theme preference not respected
- System preference (`prefers-color-scheme`) ignored or conflicts with manual selection
- User frustration and perceived unprofessionalism

**Prevention:**
- Use a single theme-switching mechanism (recommend `data-theme` attribute on `<html>`)
- Inject blocking script in `<head>` to set theme before first paint
- Map both shadcn and Tabler color tokens to the same CSS variables
- Use `light-dark()` CSS function where supported (2026 browser compatibility good)
- Save theme preference to localStorage and restore immediately
- Define both themes in a single CSS file to avoid loading race conditions
- Test theme switching on slow connections (network throttling)

**Detection:**
- Visible flash of wrong colors on page load
- Some components don't update when theme toggles
- Different components show different themes simultaneously
- Console errors about missing CSS variables
- Theme preference doesn't persist across page reloads

**Phase mapping:** Phase 1 (Foundation) - Theme-switching mechanism must be designed upfront; Phase 5 (Demo Panel) - Demo must showcase both modes without visual glitches

---

## Moderate Pitfalls

### Pitfall 7: Component Layer Separation Ignored
**What goes wrong:** All components dumped into a single `components/` folder without separation between raw shadcn components (`ui/`), Tabler-styled wrappers (`tabler/`), and composition blocks. This makes it impossible to upgrade shadcn components without breaking Tabler styling.

**Prevention:**
- Establish folder structure: `components/ui/` (raw shadcn), `components/tabler/` (transformed), `components/blocks/` (compositions)
- Never modify `components/ui/` files directly - always wrap in `components/tabler/`
- Document which layer each component belongs to
- Use import linting to prevent cross-layer violations

**Detection:**
- Difficult to understand where a component comes from
- Upgrading shadcn breaks custom styling
- Unclear whether a component is raw or transformed

**Phase mapping:** Phase 0 (Setup) - Folder structure must be defined before any components

---

### Pitfall 8: Missing Foreground Colors Breaking Contrast
**What goes wrong:** Developers define background colors but skip corresponding foreground (text) colors. shadcn requires both for proper contrast and readability. Without foreground colors, text becomes invisible or low-contrast.

**Prevention:**
- Always define foreground colors when defining backgrounds
- Use a color palette generator that ensures WCAG contrast compliance
- Validate all color pairs programmatically
- Document color pairing rules explicitly

**Detection:**
- Text invisible on colored backgrounds
- Accessibility audits flag contrast failures
- Dark mode particularly broken

**Phase mapping:** Phase 1 (Foundation) - Color system must include all foreground colors

---

### Pitfall 9: Claude Code Skill Context Window Overflow
**What goes wrong:** Skill configuration becomes too large (complex rules, large examples, detailed documentation), consuming excessive context tokens. This causes Claude to make more mistakes, forget earlier instructions, or become slower.

**Why it happens:**
- Dumping all edge cases and conventions into skill configuration
- Including large code examples inline
- Duplicating information across skill description, instructions, and examples
- Not understanding context token limits

**Consequences:**
- Claude becomes less reliable as skill grows
- Responses become slower
- Claude forgets earlier parts of the conversation
- Skill appears to work initially but degrades with use

**Prevention:**
- Keep skill configuration under 300 lines (as recommended in best practices)
- Move detailed examples to separate reference files
- Use concise language - every word counts
- Prefer links to documentation over inline documentation
- Focus on principles rather than exhaustive rules
- Test skill at scale (complex projects, long conversations)

**Detection:**
- Claude starts making mistakes it didn't make before
- Responses become slower
- Claude asks for information already provided
- Token usage warnings in Claude Code

**Phase mapping:** Phase 3 (Skill Development) - Skill configuration must be optimized for token efficiency

---

### Pitfall 10: MCP Server Tool Recursion Loops
**What goes wrong:** MCP server tools that can call themselves create infinite loops. For example, a `transform_component` tool that internally calls `get_component_info`, which calls `transform_component` again.

**Prevention:**
- Design tools to be atomic and non-recursive
- Use explicit dependency graphs to prevent circular calls
- Add recursion depth limits
- Document which tools can call which tools
- Test with tool call tracing enabled

**Detection:**
- MCP server hangs or crashes
- Exponentially growing logs
- Timeout errors
- Claude appears stuck "thinking"

**Phase mapping:** Phase 4 (MCP Server) - Tool dependency graph must be designed before implementation

---

### Pitfall 11: MCP Server Security Vulnerabilities
**What goes wrong:** MCP servers accept untrusted input (file paths, component names, style configurations) without validation. Attackers inject malicious payloads through:
- Command injection (e.g., `filepath: "image.jpg; rm -rf /"`)
- Path traversal (e.g., `filepath: "../../etc/passwd"`)
- Prompt injection in tool descriptions

**Prevention:**
- Validate and sanitize all inputs
- Use allowlists for file paths (not blocklists)
- Run MCP server with minimal privileges
- Never execute shell commands with user input
- Use parameterized queries, not string concatenation
- Audit tool descriptions for potential prompt injection
- Never trust session IDs as proof of identity

**Detection:**
- Unexpected file system access
- Security scanning tools flag vulnerabilities
- Audit logs show suspicious patterns
- Penetration testing reveals exploits

**Phase mapping:** Phase 4 (MCP Server) - Security review must be part of every tool implementation

---

### Pitfall 12: Visual Regression Testing Skipped
**What goes wrong:** Without visual regression testing, visual fidelity with Tabler degrades over time. Small CSS changes accumulate, and components drift away from the target design without anyone noticing.

**Prevention:**
- Set up Chromatic or Percy for visual regression testing
- Capture screenshots of all component states (default, hover, focus, disabled, error)
- Test both light and dark modes
- Compare against Tabler reference screenshots
- Make visual approval part of PR review process
- Use Storybook for component isolation

**Detection:**
- Components "look close enough" but aren't pixel-perfect
- Visual bugs discovered by users, not developers
- Inconsistent styling across components
- Dark mode issues discovered late

**Phase mapping:** Phase 4 (Testing) - Visual regression must be automated before scaling component transformations

---

## Minor Pitfalls

### Pitfall 13: Admin Panel Demo Overload
**What goes wrong:** Demo admin panel tries to showcase every component in every state simultaneously, creating visual overload. Users can't understand what they're looking at or identify individual components.

**Prevention:**
- Use minimalist design - focus on 20% of features that demonstrate 80% of value
- Organize components into logical sections
- Provide isolated component examples in addition to full layouts
- Use real-world data, not "Lorem ipsum"
- Make demo interactive (users can toggle themes, states)

**Detection:**
- Users confused by demo
- Can't find specific components
- Demo looks cluttered or overwhelming

**Phase mapping:** Phase 5 (Demo Panel) - Demo design should prioritize clarity over comprehensiveness

---

### Pitfall 14: Mixing Bootstrap and Tailwind Class Names
**What goes wrong:** During development or in demo panels, developers accidentally mix Bootstrap classes (`.btn`, `.container`) with Tailwind classes (`flex`, `bg-primary`) on the same element. This creates unpredictable styling.

**Prevention:**
- Use separate namespaces (`.tabler-ref` for Bootstrap)
- ESLint rules to detect Bootstrap class names in transformed components
- Code review checklist
- Clear separation between reference Tabler and transformed components

**Detection:**
- Styles behave unpredictably
- DevTools shows conflicting classes
- Visual regression tests catch inconsistencies

**Phase mapping:** Phase 2 (Component Library) - Enforce single styling system per component

---

### Pitfall 15: Not Testing Mobile Responsiveness
**What goes wrong:** Components look perfect on desktop but break on mobile. Tabler's responsive breakpoints differ from shadcn's, and the transformation doesn't account for viewport-specific styles.

**Prevention:**
- Test all components at multiple breakpoints (320px, 768px, 1024px, 1920px)
- Use Tabler's exact breakpoint values
- Include responsive variants in visual regression tests
- Use real devices for testing, not just browser DevTools

**Detection:**
- Components overflow on mobile
- Layout breaks at certain viewport sizes
- Touch targets too small (< 44px)

**Phase mapping:** Phase 4 (Testing) - Responsive testing must be part of every component validation

---

### Pitfall 16: SVG Styling Incompatibility with light-dark()
**What goes wrong:** When using the modern `light-dark()` CSS function for theme switching, SVG fill attributes don't work because `fill` can't use `light-dark()` directly in inline SVGs.

**Prevention:**
- Replace inline `fill` attributes with CSS classes
- Use CSS custom properties for SVG colors
- Test all icons in both light and dark modes
- Document SVG theming approach

**Detection:**
- Icons don't change color when theme switches
- Icons appear wrong color in one theme

**Phase mapping:** Phase 2 (Component Library) - Icon component must handle theme switching correctly

---

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|-------------|---------------|------------|
| Phase 0: Setup | CSS specificity conflicts | Define CSS isolation strategy before writing any code |
| Phase 1: Foundation | CSS variable naming confusion | Create comprehensive mapping table Tabler ↔ shadcn |
| Phase 1: Foundation | Missing foreground colors | Always define background + foreground pairs |
| Phase 1: Foundation | Dark/light mode mechanism conflict | Choose single theme-switching approach upfront |
| Phase 2: Component Library | Breaking accessibility | Test every component with keyboard + screen reader |
| Phase 2: Component Library | Prop forwarding omissions | Use TypeScript utility types, never manual props |
| Phase 2: Component Library | Component layer mixing | Enforce folder structure with linting rules |
| Phase 3: Skill Development | Context window overflow | Keep skill config under 300 lines, link to docs |
| Phase 3: Skill Development | Inconsistent component generation | Include verification tests in skill instructions |
| Phase 4: MCP Server | Tool recursion loops | Design atomic tools, test with call tracing |
| Phase 4: MCP Server | Security vulnerabilities | Validate all inputs, use allowlists for file paths |
| Phase 4: Testing | Skipped visual regression | Set up Chromatic/Percy before scaling |
| Phase 4: Testing | Mobile responsiveness not tested | Test at Tabler's exact breakpoints |
| Phase 5: Demo Panel | CSS conflicts between demo and components | Use shadow DOM or iframes for isolation |
| Phase 5: Demo Panel | Demo panel overload | Prioritize clarity - fewer examples, better organized |

---

## Sources

**shadcn/ui Theming & Customization:**
- [Theming - shadcn/ui](https://ui.shadcn.com/docs/theming)
- [shadcn UI: Complete Guide to the Most Popular React Component Collection (2026) | DesignRevision](https://designrevision.com/blog/shadcn-ui-guide)
- [Shadcn UI Best Practices for 2026 | Medium](https://medium.com/write-a-catalyst/shadcn-ui-best-practices-for-2026-444efd204f44)
- [Customizing shadcn/ui Themes Without Breaking Updates | Medium](https://medium.com/@sureshdotariya/customizing-shadcn-ui-themes-without-breaking-updates-a3140726ca1e)

**Design System Migration & Design Tokens:**
- [The developer's guide to design tokens and CSS variables | Penpot](https://penpot.app/blog/the-developers-guide-to-design-tokens-and-css-variables/)
- [Managing Global Styles in React with Design Tokens | UXPin](https://www.uxpin.com/studio/blog/managing-global-styles-in-react-with-design-tokens/)
- [Tailwind CSS Best Practices 2025-2026: Design Tokens | Frontend Tools](https://www.frontendtools.tech/blog/tailwind-css-best-practices-design-system-patterns)
- [How to Manage Breaking Changes in Design Tokens](https://designtokens.substack.com/p/how-to-manage-breaking-changes-in)

**Tailwind ↔ Bootstrap Migration:**
- [Migrating from Bootstrap to Tailwind](https://johnzanussi.com/posts/bootstrap-to-tailwind-migration)
- [Why We Are Migrating from Bootstrap to Tailwind | Vantage](https://www.vantage.sh/blog/bootstrap-tailwind-migration)
- [Migrating from Bootstrap to Tailwind CSS (part 1) | st6.io](https://st6.io/blog/migrating-from-bootstrap-to-tailwind-part-1/)
- [Design Systems with Tailwind CSS: What Works and What Doesn't | Makers' Den](https://makersden.io/blog/design-systems-with-tailwind-css)

**Claude Code Skills Best Practices:**
- [Best Practices for Claude Code - Claude Code Docs](https://code.claude.com/docs/en/best-practices)
- [The Complete Guide to Building Skills for Claude | Anthropic](https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf?hsLang=en)
- [How Claude Code's Creator Uses It: 10 Best Practices | Medium](https://medium.com/@rub1cc/how-claude-codes-creator-uses-it-10-best-practices-from-the-team-e43be312836f)
- [Skill authoring best practices - Claude API Docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
- [Claude Keeps Making the Same Mistakes. So I Started Writing Down the Fixes. | Medium](https://medium.com/@elliotJL/your-ai-has-infinite-knowledge-and-zero-habits-heres-the-fix-e279215d478d)

**MCP Server Development:**
- [Implementing model context protocol (MCP): Tips, tricks and pitfalls | Nearform](https://nearform.com/digital-community/implementing-model-context-protocol-mcp-tips-tricks-and-pitfalls/)
- [MCP (Model Context Protocol) and Its Critical Vulnerabilities | Strobes](https://strobes.co/blog/mcp-model-context-protocol-and-its-critical-vulnerabilities/)
- [Model Context Protocol (MCP): Understanding security risks and controls | Red Hat](https://www.redhat.com/en/blog/model-context-protocol-mcp-understanding-security-risks-and-controls)
- [The MCP Security Survival Guide: Best Practices, Pitfalls, and Real-World Lessons | Towards Data Science](https://towardsdatascience.com/the-mcp-security-survival-guide-best-practices-pitfalls-and-real-world-lessons/)

**Dark/Light Mode Theming:**
- [Dark mode - Core concepts - Tailwind CSS](https://tailwindcss.com/docs/dark-mode)
- [How I've used light-dark() for light and dark mode](https://www.pbrumby.com/2026/02/01/how-ive-used-light-dark-for-light-and-dark-mode/)
- [Creating Dark and Light Themes with CSS Variables | Medium](https://medium.com/@antonio.hg/creating-dark-and-light-themes-with-css-variables-respecting-user-preferences-and-adding-a-toggle-0ce1f96e592b)
- [Dark Mode in CSS Guide | CSS-Tricks](https://css-tricks.com/a-complete-guide-to-dark-mode-on-the-web/)

**Component Library & API Design:**
- [React Component Libraries in 2026: The Definitive Guide | Medium](https://yakhil25.medium.com/react-component-libraries-in-2026-the-definitive-guide-to-choosing-your-stack-fa7ae0368077)
- [Component library ups and downs | Medium](https://medium.com/@simon_p_kerr/component-library-ups-and-downs-e12fb5dd8d9b)
- [Principles of Component API (Prop) Design | HackerNoon](https://hackernoon.com/principles-of-component-api-prop-design-bb20cd58da54)
- [Guide to React Component Wrapper for Optimal UI Performance | DhiWise](https://www.dhiwise.com/post/designing-high-performance-uis-with-react-component-wrapper)

**Visual Regression Testing:**
- [Testing a Component System Like Infrastructure | HackerNoon](https://hackernoon.com/testing-a-component-system-like-infrastructure-contract-tests-visual-regression-and-accessibility-gates)
- [How to Implement Visual Regression Testing for React with Chromatic | OneUptime](https://oneuptime.com/blog/post/2026-01-15-visual-regression-testing-react-chromatic/view)
- [Frontend UI Testing & Review Platform for Teams • Chromatic](https://www.chromatic.com/)
- [Scooby: a free regression & fidelity testing tool | Anima](https://www.animaapp.com/blog/design-to-code/scooby-open-source-regression-and-fidelity-testing/)

**Admin Dashboard Design:**
- [Bad Dashboard Examples: 10 Common Dashboard Design Mistakes to Avoid | Databox](https://databox.com/bad-dashboard-examples)
- [Dashboard Design: 5 Pitfalls to Avoid | Silvon](https://www.silvon.com/blog/dashboard-design-5-pitfalls-avoid/)
- [9 Dashboard Design Principles (2026) | DesignRush](https://www.designrush.com/agency/ui-ux-design/dashboard/trends/dashboard-design-principles)

**CSS Specificity & Conflicts:**
- [Resolving CSS Conflicts: A Comprehensive Guide | Nestify](https://nestify.io/blog/resolving-css-conflicts/)
- [What's New in Tailwind CSS 4.0: Migration Guide (2026) | DesignRevision](https://designrevision.com/blog/tailwind-4-migration)
- [Handling conflicts - Learn web development | MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts)

**Radix UI Theming:**
- [Styling – Radix Themes](https://www.radix-ui.com/themes/docs/overview/styling)
- [Styling – Radix Primitives](https://www.radix-ui.com/primitives/docs/guides/styling)
- [Conflict Between Custom Button Styles and Radix-UI in Next.js Project · Issue #162](https://github.com/radix-ui/themes/issues/162)
