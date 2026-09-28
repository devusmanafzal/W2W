W2W - ToolMatch Site Structure
===============================

W2W/
├── 📄 index.html                    # Main landing page (root entry)
├── 📄 README.md                     # Project documentation
├── 📄 .gitignore                    # Git ignore rules
│
├── 📁 css/
│   └── 📄 main.css                  # All styles (light/dark mode)
│
├── 📁 js/
│   ├── 📄 theme.js                  # Theme toggle (light/dark)
│   └── 📄 app.js                    # Main app + data loading + rendering
│
├── 📁 data/
│   └── 📄 scenarios.json            # Scenario data layer (JSON)
│
├── 📁 assets/                       # Future: images, icons, etc.
│
└── 📁 templates/                    # Reference templates
    ├── 📄 template-1-gradient.html
    ├── 📄 template-2-clean-minimal.html
    ├── 📄 template-3-modern-vibrant.html
    ├── 📄 template-4-token-system.html   ← Used for main site
    ├── 📄 template-5-warm-organic.html
    └── 📄 template-6-spacious-minimal.html


KEY FILES EXPLAINED
===================

index.html
- Clean, semantic HTML structure
- References CSS and JS modules
- Uses data-section attributes for rendering
- No hardcoded data

css/main.css
- 550+ lines of well-organized styles
- Design tokens (CSS variables)
- Light/dark mode via @media (prefers-color-scheme)
- Per-scenario accent colors
- Fully responsive design
- Smooth animations

js/app.js
- DataManager: Loads scenarios.json via fetch()
- Renderer: Creates HTML tiles from JSON
- App: Orchestrates initialization and rendering
- All data flows from JSON

js/theme.js
- Detects system preference (light/dark)
- Toggles on button click
- Saves preference to localStorage
- Updates button emoji (🌙/☀️)

data/scenarios.json
- "scenarios": all scenario records
- "status": controls whether a scenario is live or cooking
- Display counters are calculated automatically
- Each scenario: id, title, subtitle, icon, accent, description, status, link


ARCHITECTURE HIGHLIGHTS
=======================

1. DATA-DRIVEN
   - All content in data/scenarios.json
   - HTML structure in index.html
   - Styles in css/main.css
   - Logic in js/app.js

2. SEPARATION OF CONCERNS
   - Markup (HTML)
   - Styles (CSS)
   - Logic (JS)
   - Data (JSON)

3. REUSABLE MODULES
   - ThemeManager: toggle + localStorage
   - DataManager: load + access JSON
   - Renderer: create HTML from data
   - App: orchestrate everything

4. ACCESSIBILITY
   - Semantic HTML
   - Focus states
   - High contrast colors
   - Responsive design

5. PERFORMANCE
   - No framework overhead
   - Single async data load
   - CSS variables for theming
   - Smooth animations


HOW TO USE
==========

1. View locally:
   file:///path/to/W2W/index.html

2. Or use local server:
   python -m http.server 8000
   npx http-server

3. Add scenarios:
   Edit data/scenarios.json → Page updates automatically

4. Customize colors:
   Edit css/main.css (CSS variables section)

5. Modify design:
   Edit index.html + css/main.css


READY FOR
=========

✅ Adding scenario detail pages
✅ Implementing routing/navigation
✅ Adding search/filter functionality
✅ Connecting to backend API
✅ Adding more tiles dynamically
✅ Deploying to web hosting
✅ Adding tracking/analytics
✅ Integrating with CMS
