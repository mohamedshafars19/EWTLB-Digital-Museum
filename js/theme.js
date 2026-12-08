(function () {
    'use strict';

    const STORAGE_KEY = 'ewtlb-theme';
    const root = document.documentElement;
    const toggle = document.getElementById('theme-toggle');
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');

    function getPreferredTheme() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored === 'light' || stored === 'dark') return stored;
        } catch (e) { /* no-op */ }
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        if (toggle) {
            const isDark = theme === 'dark';
            toggle.setAttribute('aria-pressed', String(isDark));
            toggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
        }
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', theme === 'dark' ? '#171515' : '#F7F5F0');
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) { /* no-op */ }
    }

    // Initial application (also handled by inline head script, but keep in sync)
    applyTheme(getPreferredTheme());

    if (toggle) {
        toggle.addEventListener('click', function () {
            const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            const next = current === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            saveTheme(next);
        });
    }

    // Follow system changes only when no saved preference exists
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', function (event) {
        try {
            if (localStorage.getItem(STORAGE_KEY)) return;
        } catch (e) { /* no-op */ }
        applyTheme(event.matches ? 'dark' : 'light');
    });
})();