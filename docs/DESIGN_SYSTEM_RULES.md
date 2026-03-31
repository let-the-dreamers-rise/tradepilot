# TradePilot Design System Rules

This rules doc was written from the Figma MCP design-system workflow and reflects the conventions established in the current frontend prototype.

## Design System Structure

### Token Definitions

- Tokens live in [frontend/src/style.css](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\frontend\src\style.css) under `:root`.
- The system uses CSS custom properties for color, typography, surfaces, and elevation.
- Primary token families:
  - `--bg`
  - `--panel`
  - `--line`, `--line-strong`
  - `--text`, `--muted`
  - `--accent`
  - `--success`, `--danger`
  - `--shadow`
  - `--sans`, `--serif`

```css
:root {
  --bg: #071018;
  --panel: rgba(11, 21, 31, 0.78);
  --text: #eedbbc;
  --muted: #a8b4c1;
  --accent: #dba85b;
  --success: #73d1b0;
}
```

### Component Library

- The current project uses reusable HTML and CSS patterns instead of a formal component library.
- Repeated primitives are defined in [frontend/src/main.ts](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\frontend\src\main.ts) and styled in [frontend/src/style.css](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\frontend\src\style.css).
- Core UI primitives:
  - `panel` and `panel-static`
  - `button`, `button-primary`, `button-secondary`
  - `stage-tab`
  - `metric-box`
  - `message-*`
  - `arch-node`

### Frameworks and Libraries

- App framework: Vite browser app with TypeScript.
- UI rendering: direct DOM rendering in [frontend/src/main.ts](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\frontend\src\main.ts).
- Styling: global stylesheet in [frontend/src/style.css](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\frontend\src\style.css).
- Build system: Vite in [frontend/package.json](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\frontend\package.json).

### Asset Management

- Static assets are served from `public/` and `src/assets/`.
- The prototype intentionally relies on CSS-driven atmosphere instead of heavy media files.
- Decorative depth comes from gradients, blur, and grid overlays rather than screenshots or placeholder dashboards.

### Icon System

- No icon package is currently installed.
- The interface favors typography and layout over decorative iconography.
- If icons are added later, use inline SVG and map them to existing tokens.

### Styling Approach

- Global CSS with section-level class names.
- One strong visual idea per section.
- Responsive behavior is handled with breakpoints directly inside [frontend/src/style.css](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\frontend\src\style.css).

### Project Structure

- Frontend root: [frontend](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\frontend)
- App entrypoint: [frontend/src/main.ts](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\frontend\src\main.ts)
- Styling system: [frontend/src/style.css](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\frontend\src\style.css)
- Documentation: [docs](C:\Users\ASHWIN GOYAL\OneDrive\Desktop\openclaw rwa\docs)

## Implementation Rules

- Keep the first screen poster-like: brand, promise, action, one dominant visual.
- Preserve the warm-industrial palette. Extend tokens instead of bypassing them.
- Use `Instrument Serif` for expressive headlines and `Inter` for operational copy.
- Show automation as a pipeline, not as abstract AI magic.
- Keep threshold logic visible so the product feels credible.
- Keep workflow integration visible so the product feels adoptable.
- If a new section does not clearly remove manual work, cut it.
