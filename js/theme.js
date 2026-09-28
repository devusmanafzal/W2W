/**
 * Theme Manager - handles light/dark mode
 */
const ThemeManager = (() => {
    const storageKey = 'toolmatch-theme';
    const html = document.documentElement;

    function initialize() {
        const saved = localStorage.getItem(storageKey);
        const theme = saved || 'dark';

        setTheme(theme);

        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', toggle);
        }
    }

    function setTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem(storageKey, theme);
        updateToggleButton(theme);
    }

    function toggle() {
        const current = html.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        setTheme(next);
    }

    function updateToggleButton(theme) {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    return {
        initialize,
        setTheme,
        toggle
    };
})();

// Initialize theme immediately on load (before DOM content loads)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        ThemeManager.initialize();
    });
} else {
    ThemeManager.initialize();
}
