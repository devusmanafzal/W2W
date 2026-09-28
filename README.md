# ToolMatch - Site Structure

A modern, minimalistic site to help users navigate Microsoft tools. Built with a clean architecture separating data, styles, and logic.

## 📁 Project Structure

```
W2W/
├── index.html                 # Main entry point (root)
├── data/
│   └── scenarios.json         # JSON data layer for all scenarios/tiles
├── css/
│   └── main.css               # All styles (light/dark mode included)
├── js/
│   ├── theme.js               # Theme toggle logic (light/dark)
│   └── app.js                 # Main app logic, data loading, rendering
├── assets/                    # Images, icons, etc. (future)
└── templates/                 # Reference templates (for inspiration)
    ├── template-1-gradient.html
    ├── template-2-clean-minimal.html
    ├── template-3-modern-vibrant.html
    ├── template-4-token-system.html
    ├── template-5-warm-organic.html
    └── template-6-spacious-minimal.html
```

## 🎯 Architecture

### Data Layer (`data/scenarios.json`)
- JSON structure with all scenarios
- One scenario list categorized by each item's `status`
- Each scenario has: id, title, subtitle, icon, accent, description, status, link
- Live and cooking counts are calculated automatically

### Stylesheets (`css/main.css`)
- Design tokens using CSS variables
- Light/dark mode support (via `prefers-color-scheme`)
- Per-scenario accent colors
- Fully responsive
- Animations and transitions

### JavaScript Modules (`js/`)

#### `theme.js`
- Manages light/dark mode toggle
- Persists user preference to localStorage
- Updates button text (🌙/☀️)

#### `app.js`
- **DataManager**: Loads and provides access to JSON data
- **Renderer**: Creates HTML tiles from JSON data
- **App**: Main orchestration logic

### HTML (`index.html`)
- Clean semantic structure
- Containers with `data-section` attributes for rendering
- Imports all CSS and JS modules
- No hardcoded data (all from JSON)

## 🚀 Getting Started

1. **Open in browser**: Simply open `index.html` in a web browser
   ```
   file:///path/to/W2W/index.html
   ```

2. **Or run a local server**:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (with http-server)
   npx http-server
   
   # Or any local server
   cd W2W
   open http://localhost:8000
   ```

## 🎨 Customization

### Add New Scenarios
1. Edit `data/scenarios.json`
2. Add a new object to the `scenarios` array and set its `status` to `live` or `cooking`
3. Site updates automatically

### Change Colors/Theme
1. Edit CSS variables in `css/main.css` (`:root` section)
2. Update per-scenario accent colors (`.res-*` classes)

### Modify Layout
1. Edit `index.html` structure
2. Update `css/main.css` for styling
3. Update `js/app.js` for rendering logic

## 🌙 Features

- ✨ Light/dark mode with system preference detection
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎯 Clean data-driven architecture
- 💫 Smooth animations and transitions
- 📊 Design token system for consistency
- ♿ Accessible (semantic HTML, focus states)

## 🔧 File Reference

| File | Purpose |
|------|---------|
| `index.html` | Main page structure |
| `css/main.css` | All styling |
| `js/theme.js` | Dark/light mode |
| `js/app.js` | App logic & rendering |
| `data/scenarios.json` | All scenario data |

## 📝 Design Tokens

All colors and spacing use CSS variables (customizable in `main.css`):

```css
--bg: background color
--surface: card/section background
--text: primary text color
--muted: secondary text color
--accent: primary brand color
--shadow: subtle shadows
--radius: border radius
--dur: animation duration
```

## 🎯 Next Steps

1. Add more scenarios to `data/scenarios.json`
2. Create individual scenario detail pages
3. Add image assets to `assets/` folder
4. Implement scenario detail routing
5. Add filtering/search functionality
6. Deploy to web hosting

---

Built with care for clarity and simplicity. 🎯
