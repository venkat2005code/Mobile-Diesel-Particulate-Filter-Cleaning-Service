// Initialize Lucide Icons
lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
    // 1. RTL / LTR Toggle Logic
    const langToggleBtn = document.getElementById('lang-toggle');
    const htmlTag = document.documentElement;

    if (langToggleBtn) {
        // Set initial state
        const currentDir = htmlTag.getAttribute('dir') || 'ltr';
        langToggleBtn.textContent = currentDir.toUpperCase();

        langToggleBtn.addEventListener('click', () => {
            const currentDir = htmlTag.getAttribute('dir') || 'ltr';
            if (currentDir === 'ltr') {
                htmlTag.setAttribute('dir', 'rtl');
                langToggleBtn.textContent = 'RTL';
            } else {
                htmlTag.setAttribute('dir', 'ltr');
                langToggleBtn.textContent = 'LTR';
            }
        });
    }

    // 1b. Theme Toggle (Light/Dark)
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Check saved theme
    const savedTheme = localStorage.getItem('purific-theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    }
    
    if (themeToggleBtn) {
        // Update icon based on current mode on load
        const isLight = document.body.classList.contains('light-mode');
        themeToggleBtn.innerHTML = isLight ? '<i data-lucide="moon"></i>' : '<i data-lucide="sun"></i>';
        if (window.lucide) lucide.createIcons();

        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isLightNow = document.body.classList.contains('light-mode');
            localStorage.setItem('purific-theme', isLightNow ? 'light' : 'dark');
            themeToggleBtn.innerHTML = isLightNow ? '<i data-lucide="moon"></i>' : '<i data-lucide="sun"></i>';
            if (window.lucide) lucide.createIcons();
        });
    }

    // 2. Sticky Header Effect
    const header = document.querySelector('.main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // =========================================================
    // 3. Hamburger / Mobile Navigation Menu
    // =========================================================
    const hamburgerBtn  = document.getElementById('hamburger-btn');
    const mobileNav     = document.getElementById('mobile-nav');
    const mobileOverlay = document.getElementById('mobile-nav-overlay');

    function openMobileMenu() {
        if (!hamburgerBtn || !mobileNav) return;
        hamburgerBtn.classList.add('is-open');
        hamburgerBtn.setAttribute('aria-expanded', 'true');
        hamburgerBtn.setAttribute('aria-label', 'Close navigation menu');
        mobileNav.classList.add('is-open');
        mobileNav.setAttribute('aria-hidden', 'false');
        if (mobileOverlay) {
            mobileOverlay.classList.add('is-open');
            mobileOverlay.setAttribute('aria-hidden', 'false');
        }
        document.body.style.overflow = 'hidden'; // Prevent background scroll
    }

    function closeMobileMenu() {
        if (!hamburgerBtn || !mobileNav) return;
        hamburgerBtn.classList.remove('is-open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        hamburgerBtn.setAttribute('aria-label', 'Open navigation menu');
        mobileNav.classList.remove('is-open');
        mobileNav.setAttribute('aria-hidden', 'true');
        if (mobileOverlay) {
            mobileOverlay.classList.remove('is-open');
            mobileOverlay.setAttribute('aria-hidden', 'true');
        }
        document.body.style.overflow = ''; // Restore background scroll
    }

    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', () => {
            const isOpen = hamburgerBtn.classList.contains('is-open');
            isOpen ? closeMobileMenu() : openMobileMenu();
        });
    }

    // Close when overlay (dimmed backdrop) is tapped
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMobileMenu);
    }

    // Close when any link inside mobile nav is tapped (allows navigation to proceed)
    if (mobileNav) {
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileMenu();
    });

    // Auto-close when resizing above mobile breakpoint
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) closeMobileMenu();
    });

    // =========================================================
    // 4. Price Estimator Logic
    // =========================================================
    const vehicleTypeSelect  = document.getElementById('vehicle-type');
    const serviceLevelSelect = document.getElementById('service-level');
    const quantityInput      = document.getElementById('quantity');
    const totalPriceDisplay  = document.getElementById('total-price');

    // Base prices for vehicle types
    const vehiclePrices = {
        'light': 150,
        'medium': 250,
        'heavy': 350,
        'industrial': 500
    };

    // Multipliers for service levels
    const serviceMultipliers = {
        'standard': 1.0,
        'premium': 1.5,
        'emergency': 2.0
    };

    function calculatePrice() {
        if (!vehicleTypeSelect || !serviceLevelSelect || !quantityInput || !totalPriceDisplay) return;
        const vehicleBase = vehiclePrices[vehicleTypeSelect.value];
        const multiplier  = serviceMultipliers[serviceLevelSelect.value];
        let quantity = parseInt(quantityInput.value);

        if (isNaN(quantity) || quantity < 1) {
            quantity = 1;
            quantityInput.value = 1;
        }

        const total = vehicleBase * multiplier * quantity;

        // Animate the price change slightly
        totalPriceDisplay.style.opacity = '0.5';
        setTimeout(() => {
            totalPriceDisplay.textContent = `$${total.toLocaleString()}`;
            totalPriceDisplay.style.opacity = '1';
        }, 150);
    }

    // Only attach if the estimator inputs exist on this page
    if (vehicleTypeSelect && serviceLevelSelect && quantityInput) {
        vehicleTypeSelect.addEventListener('change', calculatePrice);
        serviceLevelSelect.addEventListener('change', calculatePrice);
        quantityInput.addEventListener('input', calculatePrice);
        calculatePrice();
    }

    // 5. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

    // Active Nav Link Logic
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-list a');
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        }
    });
