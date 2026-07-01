/**
 * Theme Module - Handles dark/light theme switching
 */

const Theme = {
    STORAGE_KEY: 'minigpt-theme',
    DARK_THEME: 'dark',
    LIGHT_THEME: 'light',
    AUTO_THEME: 'auto',

    /**
     * Initialize theme
     */
    init() {
        const savedTheme = localStorage.getItem(this.STORAGE_KEY) || this.AUTO_THEME;
        this.setTheme(savedTheme);
        
        // Listen for system theme changes
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
                if (localStorage.getItem(this.STORAGE_KEY) === this.AUTO_THEME) {
                    this.applyTheme(this.getSystemTheme());
                }
            });
        }
    },

    /**
     * Set theme
     */
    setTheme(theme) {
        if (theme === this.AUTO_THEME) {
            this.applyTheme(this.getSystemTheme());
        } else {
            this.applyTheme(theme);
        }
        localStorage.setItem(this.STORAGE_KEY, theme);
    },

    /**
     * Apply theme to document
     */
    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeIcon(theme);
    },

    /**
     * Get system theme preference
     */
    getSystemTheme() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return this.DARK_THEME;
        }
        return this.LIGHT_THEME;
    },

    /**
     * Update theme toggle icon
     */
    updateThemeIcon(theme) {
        const icon = document.querySelector('.theme-toggle i');
        if (icon) {
            if (theme === this.DARK_THEME) {
                icon.className = 'fas fa-sun';
            } else {
                icon.className = 'fas fa-moon';
            }
        }
    },

    /**
     * Toggle theme
     */
    toggle() {
        const current = localStorage.getItem(this.STORAGE_KEY) || this.AUTO_THEME;
        const next = current === this.DARK_THEME ? this.LIGHT_THEME : this.DARK_THEME;
        this.setTheme(next);
    },
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Theme;
}
