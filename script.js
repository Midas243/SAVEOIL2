// Configuration Tailwind
if (window.tailwind) {
    window.tailwind.config = {
        darkMode: 'class',
        theme: {
            extend: {
                colors: {
                    olive: {
                        50: '#f7f9f2',
                        100: '#ebf1e1',
                        200: '#d7e3c5',
                        500: '#6b8e23',
                        600: '#58771c',
                        700: '#435c15',
                        800: '#2f420e',
                        900: '#1f2c09'
                    }
                },
                fontFamily: {
                    sans: ['Montserrat', 'sans-serif'],
                    serif: ['"Playfair Display"', 'serif']
                }
            }
        }
    };
}

document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) {
        window.lucide.createIcons();
    }

    const themeToggleDesktop = document.getElementById('theme-toggle-desktop');
    const themeToggleMobile = document.getElementById('theme-toggle-mobile');

    const darkIconDesktop = document.getElementById('theme-toggle-dark-icon-desktop');
    const lightIconDesktop = document.getElementById('theme-toggle-light-icon-desktop');
    const darkIconMobile = document.getElementById('theme-toggle-dark-icon-mobile');
    const lightIconMobile = document.getElementById('theme-toggle-light-icon-mobile');

    function updateThemeIcons(isDark) {
        [darkIconDesktop, darkIconMobile].forEach(icon => icon?.classList.toggle('hidden', isDark));
        [lightIconDesktop, lightIconMobile].forEach(icon => icon?.classList.toggle('hidden', !isDark));
    }

    function applySavedTheme() {
        const storedTheme = localStorage.getItem('color-theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const isDark = storedTheme === 'dark' || (!storedTheme && prefersDark);

        document.documentElement.classList.toggle('dark', isDark);
        updateThemeIcons(isDark);
    }

    function toggleTheme() {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('color-theme', isDark ? 'dark' : 'light');
        updateThemeIcons(isDark);
    }

    function setupWhatsAppLinks() {
        const number = window.SAVEOIL_CONFIG?.whatsappNumber;
        if (!number) {
            console.warn('Ajoutez votre numéro dans config.js à partir de config.example.js');
            return;
        }

        document.querySelectorAll('[data-whatsapp-link]').forEach(link => {
            const message = link.dataset.whatsappMessage || 'Bonjour Save Oil, je souhaite obtenir plus d’informations.';
            link.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        });
    }

    applySavedTheme();
    themeToggleDesktop?.addEventListener('click', toggleTheme);
    themeToggleMobile?.addEventListener('click', toggleTheme);

    const burgerBtn = document.getElementById('burger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const burgerIcon = document.getElementById('burger-icon');
    const closeIcon = document.getElementById('close-icon');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMobileMenu() {
        const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
        burgerBtn.setAttribute('aria-expanded', (!isExpanded).toString());
        mobileMenu.classList.toggle('hidden');
        burgerIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
    }

    function closeMobileMenu() {
        burgerBtn?.setAttribute('aria-expanded', 'false');
        mobileMenu?.classList.add('hidden');
        burgerIcon?.classList.remove('hidden');
        closeIcon?.classList.add('hidden');
    }

    burgerBtn?.addEventListener('click', toggleMobileMenu);
    mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) closeMobileMenu();
    });

    const brandLogo = document.getElementById('brand-logo');

    async function loadBrandLogo() {
        if (!brandLogo) return;

        try {
            const response = await fetch('LOGO1.svg');
            if (!response.ok) throw new Error('Logo SVG introuvable');
            brandLogo.innerHTML = await response.text();
        } catch (error) {
            brandLogo.textContent = 'Save Oil';
            console.warn(error);
        }
    }

    loadBrandLogo();
    setupWhatsAppLinks();
});
