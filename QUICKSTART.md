# ToolMatch - Quick Start Guide

## 🎉 What We Built

A modern, data-driven landing page for ToolMatch - a guide to help users navigate Microsoft tools (Chat, Cowork, Scout, and more).

**Based on Template 4** (Token System) with:
- ✨ Beautiful, professional design
- 🌓 Light/dark mode toggle (auto-detects system preference)
- 📊 Data-driven architecture (all content in JSON)
- 📱 Fully responsive (mobile, tablet, desktop)
- ♿ Accessible and semantic HTML
- 🚀 Fast, modular, maintainable code

---

## 📂 Project Structure

```
W2W/
├── index.html              ← START HERE (main page)
├── README.md               ← Full documentation
├── STRUCTURE.md            ← Architecture details
├── QUICKSTART.md           ← This file
├── .gitignore              ← Git ignore rules
│
├── css/
│   └── main.css            ← All styles (484 lines)
├── js/
│   ├── theme.js            ← Dark/light toggle (49 lines)
│   └── app.js              ← Data loading & rendering (137 lines)
├── data/
│   └── scenarios.json      ← Scenario data (91 lines)
├── assets/                 ← Future images/icons
└── templates/              ← Reference templates (6 options)
```

---

## 🚀 Getting Started

### Option 1: Open in Browser (Easiest)
Just double-click `index.html` - it will open in your default browser.

```
file:///Users/usmanafzal/Library/CloudStorage/OneDrive-Microsoft/1\ Microsoft/05-Interactive-Sites/solutions/W2W/index.html
```

### Option 2: Local Server (Recommended)
Better for testing and development:

```bash
# Navigate to the W2W folder
cd /Users/usmanafzal/Library/CloudStorage/OneDrive-Microsoft/1\ Microsoft/05-Interactive-Sites/solutions/W2W

# Option A: Python 3
python -m http.server 8000

# Option B: Node.js (if installed)
npx http-server

# Then open: http://localhost:8000
```

---

## 🎨 What You'll See

**Landing page with:**
1. Sticky navigation with logo and theme toggle
2. Hero section with tagline and stats (Live: 5, Cooking: 3)
3. "Popular Scenarios" section with 5 live tiles
4. "Coming Soon" section with 3 in-development tiles
5. Footer with copyright

**Each tile shows:**
- Icon (emoji)
- Title & subtitle
- Description
- "Explore" link
- Status badge (Live/Cooking)
- Color-coded accent (per scenario)

**Theme toggle:**
- Click 🌙 button in top-right
- Respects system preference (dark mode if OS is set to dark)
- Saves preference to localStorage

---

## 📝 How Data Works

All content comes from **`data/scenarios.json`**:

```json
{
  "scenarios": [
    {
      "id": "chat-vs-cowork",
      "title": "Chat vs Cowork",
      "subtitle": "Copilot essentials",
      "icon": "💬",
      "accent": "res-chat",
      "description": "...",
      "status": "live",
      "link": "#/scenarios/chat-vs-cowork"
    }
    // ... more scenarios
  ]
}
```

**To add a new scenario:**
1. Open `data/scenarios.json`
2. Add a new object to the `scenarios` array
3. Set `status` to `live` or `cooking`; sections and counters update automatically
4. Refresh the page

---

## 🛠️ Customization

### Change Colors
Edit `css/main.css` - look for `:root` section:

```css
:root {
    --accent: #2159c9;      ← Change primary color
    --accent-2: #0e8f86;    ← Change secondary color
    --text: #18212f;        ← Change text color
    /* ... more colors ... */
}
```

### Add New Scenario
1. Edit `data/scenarios.json`
2. Add object like:
```json
{
  "id": "my-new-scenario",
  "title": "New Tool Guide",
  "subtitle": "How to use new tool",
  "icon": "🆕",
  "accent": "res-chat",
  "description": "This is my new guide...",
  "status": "live",
  "link": "#/scenarios/my-new-scenario"
}
```

### Change Tagline/Hero Text
Edit `index.html`:
```html
<div class="tagline">✨ Master Your Tools</div>
<h1>Find the Right Tool for Every Task</h1>
<p>Your custom description here...</p>
```

### Modify Styles
Edit `css/main.css`:
- Padding/spacing: search for `padding`, `gap`, `margin`
- Typography: search for `font-size`, `font-weight`
- Transitions: search for `--dur` or `transition`
- Breakpoints: search for `@media`

---

## 📊 File Summary

| File | Lines | Purpose |
|------|-------|---------|
| `index.html` | 67 | Main HTML structure |
| `css/main.css` | 484 | All styling + theme system |
| `js/app.js` | 137 | Data loading + rendering |
| `js/theme.js` | 49 | Dark/light mode toggle |
| `data/scenarios.json` | 91 | All scenario content |
| **Total** | **828** | Full working site |

---

## 🔍 How It Works (Under the Hood)

### 1. Page Loads (`index.html`)
- Imports `css/main.css` (styles)
- Imports `js/theme.js` (theme)
- Imports `js/app.js` (logic)

### 2. Theme Initializes (`js/theme.js`)
- Detects system preference
- Checks localStorage for saved preference
- Sets `data-theme` attribute on `<html>`
- Updates button emoji

### 3. App Initializes (`js/app.js`)
- **DataManager**: Fetches `data/scenarios.json`
- **Renderer**: Creates HTML tiles from JSON
- Updates stats counters
- Populates `[data-section="live"]` and `[data-section="cooking"]` containers

### 4. Styling Applied (`css/main.css`)
- CSS variables handle light/dark mode
- Per-scenario accent colors applied
- Animations trigger on tiles
- Responsive breakpoints adjust layout

### 5. User Interaction
- Click theme button → theme toggles
- Hover tiles → animations play
- Click tile links → (future) navigate to detail page

---

## 🚀 Next Steps

### Easy Wins
- [ ] Add more scenarios to `data/scenarios.json`
- [ ] Change brand colors in `css/main.css`
- [ ] Update hero text in `index.html`
- [ ] Add favicon
- [ ] Update footer copyright year

### Medium Effort
- [ ] Create scenario detail pages (e.g., `/scenarios/chat-vs-cowork.html`)
- [ ] Implement client-side routing
- [ ] Add search/filter functionality
- [ ] Add hero image/background
- [ ] Create about/guide pages

### Larger Projects
- [ ] Connect to backend API
- [ ] Add database for scenarios
- [ ] Implement user accounts
- [ ] Add voting/feedback system
- [ ] Create admin panel for content management
- [ ] Deploy to Azure/AWS/Netlify

---

## 📚 Documentation

- **README.md** - Full project documentation
- **STRUCTURE.md** - Architecture details
- **QUICKSTART.md** - This file (getting started)

---

## 🎯 Design Approach

**Template 4 (Token System) Features:**
- Professional blue gradient accent
- Design tokens for consistency
- Smooth light/dark mode transition
- Per-scenario accent colors (chat, cowork, scout, storage)
- Sophisticated animations
- Enterprise-ready appearance

---

## ❓ Troubleshooting

### Tiles not showing?
- Check browser console for errors (F12 → Console tab)
- Ensure `data/scenarios.json` is valid JSON (use JSONLint.com)
- Check file paths are correct

### Styles not loading?
- Refresh page (Cmd+Shift+R / Ctrl+Shift+R to hard refresh)
- Check browser console for 404 errors
- Verify `css/main.css` exists in `/css/` folder

### Theme toggle not working?
- Check `js/theme.js` is loaded (browser console)
- Ensure button has `id="theme-toggle"`
- Check localStorage is enabled in browser

### JSON not loading?
- Must use local server (not file://) for fetch() to work
- Use Option 2 from "Getting Started" section
- Check browser console for CORS errors

---

## 🎨 Color Palette

**Accent Colors (by scenario):**
- **Chat** (Blue): #2563eb
- **Cowork** (Purple): #4338ca
- **Scout** (Orange): #b45309
- **Storage** (Teal): #0d8f7e

---

## ✨ Tips & Tricks

1. **Keyboard Shortcuts in Browser DevTools (F12)**
   - Edit CSS in real-time
   - Test different colors
   - Check responsive design (Cmd+Shift+M)

2. **Test Dark Mode**
   - Chrome: DevTools → More options → Rendering → Emulate CSS media
   - Or toggle system dark mode

3. **Check Accessibility**
   - DevTools → Lighthouse → Accessibility
   - Test with screen reader

4. **Performance**
   - No frameworks = super fast
   - Single JSON load
   - CSS variables = no runtime overhead

---

## 🎓 Learning Resources

Used in this project:
- HTML5 Semantic Elements
- CSS Grid + Flexbox
- CSS Variables (Custom Properties)
- CSS Media Queries
- JavaScript Fetch API
- JavaScript Modules (IIFE)
- localStorage API
- prefers-color-scheme

---

## 📞 Need Help?

1. Check README.md for detailed docs
2. Check STRUCTURE.md for architecture
3. Look at templates/ folder for design references
4. Read code comments in js/app.js

---

**Happy building! 🚀**

The site is ready to launch and easy to customize. Start by adding more scenarios to the JSON file!
