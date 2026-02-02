// Legal Page Tab Functionality and Translation
document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.legal-tab');
    const sections = document.querySelectorAll('.legal-section');
    const languageToggle = document.getElementById('languageToggle');
    const htmlElement = document.documentElement;

    // =====================================================
    // TRANSLATION SYSTEM
    // =====================================================
    const translations = {
        en: {
            nav: {
                home: 'Home',
                about: 'About',
                products: 'Products',
                services: 'Services',
                ourApp: 'Our App',
                contact: 'Contact',
                contactUs: 'Contact Us'
            },
            hero: {
                title: 'Legal Information',
                description: 'Important policies and terms for using DentoHive services'
            },
            tabs: {
                privacy: 'Privacy Policy',
                terms: 'Terms of Service',
                shipping: 'Shipping Policy',
                return: 'Return Policy'
            },
            lastUpdated: 'Last Updated: February 2, 2026',
            langText: 'العربية',
            direction: 'ltr',
            lang: 'en'
        },
        ar: {
            nav: {
                home: 'الرئيسية',
                about: 'من نحن',
                products: 'المنتجات',
                services: 'الخدمات',
                ourApp: 'تطبيقنا',
                contact: 'اتصل بنا',
                contactUs: 'اتصل بنا'
            },
            hero: {
                title: 'المعلومات القانونية',
                description: 'السياسات والشروط المهمة لاستخدام خدمات دينتو هايف'
            },
            tabs: {
                privacy: 'سياسة الخصوصية',
                terms: 'شروط الخدمة',
                shipping: 'سياسة الشحن',
                return: 'سياسة الإرجاع'
            },
            lastUpdated: 'آخر تحديث: 2 فبراير 2026',
            langText: 'English',
            direction: 'rtl',
            lang: 'ar'
        }
    };

    // Get current language from localStorage or default to 'en'
    let currentLang = localStorage.getItem('language') || 'en';

    // Apply saved language on page load
    applyLanguage(currentLang);

    // Language toggle click handler
    if (languageToggle) {
        languageToggle.addEventListener('click', function() {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            localStorage.setItem('language', currentLang);
            applyLanguage(currentLang);
        });
    }

    // Function to apply language
    function applyLanguage(lang) {
        const t = translations[lang];
        
        // Update HTML attributes
        htmlElement.setAttribute('lang', t.lang);
        htmlElement.setAttribute('dir', t.direction);
        
        // Update language toggle text
        const langText = document.querySelector('.lang-text');
        if (langText) {
            langText.textContent = t.langText;
        }

        // Update navigation
        updateNavigation(t);
        
        // Update hero section
        updateHeroSection(t);
        
        // Update tabs
        updateTabs(t);
        
        // Update last updated text
        updateLastUpdated(t);

        // Add smooth transition
        document.body.style.transition = 'none';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 50);
    }

    // Update navigation text
    function updateNavigation(t) {
        const navLinks = document.querySelectorAll('.nav-link');
        if (navLinks.length >= 6) {
            navLinks[0].textContent = t.nav.home;
            navLinks[1].textContent = t.nav.about;
            navLinks[2].textContent = t.nav.products;
            navLinks[3].textContent = t.nav.services;
            navLinks[4].textContent = t.nav.ourApp;
            navLinks[5].textContent = t.nav.contact;
        }
        
        const navCta = document.querySelector('.nav-cta');
        if (navCta) {
            navCta.textContent = t.nav.contactUs;
        }
    }

    // Update hero section
    function updateHeroSection(t) {
        const heroTitle = document.querySelector('.legal-hero h1');
        if (heroTitle) {
            heroTitle.textContent = t.hero.title;
        }
        
        const heroDescription = document.querySelector('.legal-hero p');
        if (heroDescription) {
            heroDescription.textContent = t.hero.description;
        }
    }

    // Update tabs
    function updateTabs(t) {
        const privacyTab = document.querySelector('.legal-tab[data-tab="privacy"]');
        const termsTab = document.querySelector('.legal-tab[data-tab="terms"]');
        const shippingTab = document.querySelector('.legal-tab[data-tab="shipping"]');
        const returnTab = document.querySelector('.legal-tab[data-tab="return"]');
        
        if (privacyTab) privacyTab.textContent = t.tabs.privacy;
        if (termsTab) termsTab.textContent = t.tabs.terms;
        if (shippingTab) shippingTab.textContent = t.tabs.shipping;
        if (returnTab) returnTab.textContent = t.tabs.return;

        // Update section titles
        const privacyTitle = document.querySelector('#privacy h2');
        const termsTitle = document.querySelector('#terms h2');
        const shippingTitle = document.querySelector('#shipping h2');
        const returnTitle = document.querySelector('#return h2');
        
        if (privacyTitle) privacyTitle.textContent = t.tabs.privacy;
        if (termsTitle) termsTitle.textContent = t.tabs.terms;
        if (shippingTitle) shippingTitle.textContent = t.tabs.shipping;
        if (returnTitle) returnTitle.textContent = t.tabs.return;
    }

    // Update last updated text
    function updateLastUpdated(t) {
        const lastUpdatedElements = document.querySelectorAll('.last-updated');
        lastUpdatedElements.forEach(element => {
            element.textContent = t.lastUpdated;
        });
    }

    // =====================================================
    // TAB FUNCTIONALITY
    // =====================================================
    // Function to show a specific section
    function showSection(tabName) {
        // Remove active class from all tabs and sections
        tabs.forEach(tab => tab.classList.remove('active'));
        sections.forEach(section => section.classList.remove('active'));

        // Add active class to selected tab and section
        const activeTab = document.querySelector(`.legal-tab[data-tab="${tabName}"]`);
        const activeSection = document.getElementById(tabName);

        if (activeTab && activeSection) {
            activeTab.classList.add('active');
            activeSection.classList.add('active');

            // Scroll to top of content smoothly
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }

    // Add click event listeners to tabs
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            showSection(tabName);
            
            // Update URL hash without scrolling
            history.pushState(null, null, `#${tabName}`);
        });
    });

    // Check URL hash on page load
    const hash = window.location.hash.substring(1);
    if (hash && document.getElementById(hash)) {
        showSection(hash);
    }

    // Handle browser back/forward buttons
    window.addEventListener('hashchange', function() {
        const hash = window.location.hash.substring(1);
        if (hash && document.getElementById(hash)) {
            showSection(hash);
        }
    });

    // =====================================================
    // MOBILE NAVIGATION (copied from main.js)
    // =====================================================
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking a nav link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // =====================================================
    // HEADER SCROLL EFFECT
    // =====================================================
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
});
