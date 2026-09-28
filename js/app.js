/**
 * Data Manager - loads and manages JSON scenario data
 */
const DataManager = (() => {
    let scenariosData = null;

    async function loadScenarios() {
        try {
            const response = await fetch('./data/scenarios.json', { cache: 'no-store' });
            if (!response.ok) throw new Error('Failed to load scenarios');
            scenariosData = await response.json();
            return scenariosData;
        } catch (error) {
            console.error('Error loading scenarios:', error);
            return null;
        }
    }

    function getScenarios() {
        return scenariosData;
    }

    function getAllScenarios() {
        return scenariosData?.scenarios || [];
    }

    function getLiveScenarios() {
        return getAllScenarios().filter(scenario => scenario.status === 'live');
    }

    function getCookingScenarios() {
        return getAllScenarios().filter(scenario => scenario.status === 'cooking');
    }

    function getStats() {
        return {
            live: getLiveScenarios().length,
            cooking: getCookingScenarios().length
        };
    }

    return {
        loadScenarios,
        getScenarios,
        getLiveScenarios,
        getCookingScenarios,
        getStats
    };
})();

/**
 * Renderer - creates HTML from JSON data
 */
const Renderer = (() => {
    function createTileHTML(scenario) {
        return `
            <div class="tile ${scenario.accent}">
                <span class="status-badge"><span class="status-dot"></span> ${scenario.status.charAt(0).toUpperCase() + scenario.status.slice(1)}</span>
                <div class="tile-header">
                    <div>
                        <div class="tile-icon">${scenario.icon}</div>
                        <div class="tile-title">${scenario.title}</div>
                        <div class="tile-subtitle">${scenario.subtitle}</div>
                    </div>
                </div>
                <p class="tile-description">${scenario.description}</p>
                <div class="tile-footer">
                    <a href="${scenario.link}" class="tile-link">Explore <span>→</span></a>
                </div>
            </div>
        `;
    }

    function renderScenarios(container, scenarios) {
        container.innerHTML = (scenarios || []).map(s => createTileHTML(s)).join('');
    }

    function renderStats(stats) {
        const statsContainer = document.querySelector('.status-pills');
        if (!statsContainer) return;

        const statsHTML = `
            <div class="status-pill">
                <span class="count">${stats.live}</span>
                <span class="label">Live</span>
            </div>
            <div class="status-pill">
                <span class="count">${stats.cooking}</span>
                <span class="label">Cooking</span>
            </div>
        `;

        statsContainer.innerHTML = statsHTML;
    }

    return {
        createTileHTML,
        renderScenarios,
        renderStats
    };
})();

/**
 * App - main application logic
 */
const App = (() => {
    async function initialize() {
        // Load data
        const data = await DataManager.loadScenarios();
        if (!data) {
            console.error('Failed to initialize app');
            return;
        }

        // Render stats
        Renderer.renderStats(DataManager.getStats());

        // Render live scenarios
        const liveContainer = document.querySelector('[data-section="live"]');
        if (liveContainer) {
            Renderer.renderScenarios(liveContainer, DataManager.getLiveScenarios());
        }

        // Render cooking scenarios
        const cookingContainer = document.querySelector('[data-section="cooking"]');
        if (cookingContainer) {
            Renderer.renderScenarios(cookingContainer, DataManager.getCookingScenarios());
        }
    }

    return {
        initialize
    };
})();

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.initialize();
});
