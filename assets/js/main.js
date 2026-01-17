document.addEventListener('DOMContentLoaded', () => {

    const themeBtn = document.getElementById('themeToggleBtn');
    const sun = document.getElementById('sunIcon');
    const moon = document.getElementById('moonIcon');

    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.classList.add(savedTheme + '-theme');

    if (savedTheme === 'dark') {
        sun.classList.add('hidden');
        moon.classList.remove('hidden');
    }

    themeBtn.onclick = () => {
        const isDark = document.body.classList.toggle('dark-theme');
        document.body.classList.toggle('light-theme', !isDark);

        sun.classList.toggle('hidden', isDark);
        moon.classList.toggle('hidden', !isDark);

        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    };

    // Mobile Menu
    const menu = document.getElementById('mobile-menu');

    document.getElementById('menu-btn').onclick = () => {
        menu.classList.remove('hidden', '-translate-x-full');
    };

    document.getElementById('close-menu').onclick = () => {
        menu.classList.add('-translate-x-full');
        setTimeout(() => menu.classList.add('hidden'), 300);
    };
});