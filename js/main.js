(function () {
    'use strict';

    /* ===================== MOBILE MENU ===================== */
    const menuToggle = document.getElementById('menu-toggle');
    const primaryNav = document.getElementById('primary-nav');

    if (menuToggle && primaryNav) {
        menuToggle.addEventListener('click', function () {
            const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            const nextState = !isOpen;

            menuToggle.setAttribute('aria-expanded', String(nextState));
            menuToggle.setAttribute('aria-label', nextState ? 'Close navigation menu' : 'Open navigation menu');
            primaryNav.classList.toggle('is-open', nextState);
        });

        // Close menu when a nav link is clicked (mobile)
        primaryNav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                if (window.matchMedia('(max-width: 767px)').matches) {
                    menuToggle.setAttribute('aria-expanded', 'false');
                    menuToggle.setAttribute('aria-label', 'Open navigation menu');
                    primaryNav.classList.remove('is-open');
                }
            });
        });

        // Close menu on Escape
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Open navigation menu');
                primaryNav.classList.remove('is-open');
                menuToggle.focus();
            }
        });
    }

    /* ===================== FOOTER YEAR ===================== */
    const yearSpan = document.getElementById('footer-year');
    if (yearSpan) {
        yearSpan.textContent = String(new Date().getFullYear());
    }

    /* ===================== ANIMATION DELAYS ===================== */
    // Apply data-delay attributes as CSS custom properties for animation timing
    document.querySelectorAll('[data-delay]').forEach(function (el) {
        const delay = el.getAttribute('data-delay');
        if (delay) {
            el.style.setProperty('--delay', delay);
        }
    });
})();