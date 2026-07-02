document.addEventListener('DOMContentLoaded', () => {
    // 1. DOM Elements
    const sidebar = document.getElementById('dash-sidebar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const themeToggle = document.getElementById('theme-toggle');
    const dirToggle = document.getElementById('dir-toggle');
    const viewContainer = document.getElementById('view-container');
    const navItems = document.querySelectorAll('.dash-nav-item');
    const htmlTag = document.documentElement;

    // Initialize initial icons for the shell
    if (window.lucide) {
        lucide.createIcons();
    }

    // 2. Mobile Sidebar Toggle
    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    // Close sidebar on mobile when a link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768 && sidebar) {
                sidebar.classList.remove('open');
            }
        });
    });

    // 3. Theme Toggle (Light/Dark)
    // Check saved theme first
    const savedTheme = localStorage.getItem('purific-theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    }

    if (themeToggle) {
        // Update icon on load
        const isLight = document.body.classList.contains('light-mode');
        themeToggle.innerHTML = isLight ? '<i data-lucide="moon"></i>' : '<i data-lucide="sun"></i>';
        if (window.lucide) lucide.createIcons();

        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isLightNow = document.body.classList.contains('light-mode');
            localStorage.setItem('purific-theme', isLightNow ? 'light' : 'dark');
            themeToggle.innerHTML = isLightNow ? '<i data-lucide="moon"></i>' : '<i data-lucide="sun"></i>';
            if (window.lucide) lucide.createIcons();
        });
    }

    // 4. LTR / RTL Toggle
    if (dirToggle) {
        // Set initial state
        const currentDir = htmlTag.getAttribute('dir') || 'ltr';
        dirToggle.textContent = currentDir.toUpperCase();

        dirToggle.addEventListener('click', () => {
            const currentDir = htmlTag.getAttribute('dir') || 'ltr';
            if (currentDir === 'ltr') {
                htmlTag.setAttribute('dir', 'rtl');
                dirToggle.textContent = 'RTL';
            } else {
                htmlTag.setAttribute('dir', 'ltr');
                dirToggle.textContent = 'LTR';
            }
        });
    }

    // 5. Scroll-Spy and Navigation
    const sections = document.querySelectorAll('.dash-section');

    // Smooth scrolling on click
    navItems.forEach(item => {
        item.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    e.preventDefault();
                    // Scroll into view with some padding for the header
                    window.scrollTo({
                        top: targetSection.offsetTop - 100,
                        behavior: 'smooth'
                    });

                    // Update URL hash without jumping
                    window.history.pushState(null, null, targetId);
                }
            }
        });
    });

    // Intersection Observer for highlighting active link on scroll
    if (sections.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -60% 0px', // Triggers when section is comfortably in the top half
            threshold: 0
        };

        const observerCallback = (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');

                    // Remove active from all nav items
                    navItems.forEach(item => {
                        item.classList.remove('active');
                    });

                    // Add active to current nav item
                    const activeNav = document.querySelector(`.dash-nav-item[href="#${id}"]`);
                    if (activeNav) {
                        activeNav.classList.add('active');
                    }
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        sections.forEach(section => {
            observer.observe(section);
        });
    }
});
