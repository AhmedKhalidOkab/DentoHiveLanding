/**
 * DentoHive - Main JavaScript
 * Handles navigation, smooth scrolling, form submission, and animations
 */

document.addEventListener('DOMContentLoaded', function() {
    // =====================================================
    // LANGUAGE SWITCHER
    // =====================================================
    const languageToggle = document.getElementById('languageToggle');
    const htmlElement = document.documentElement;
    
    // Translations object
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
                title: 'Premium Dental Supplies for <span>Modern Practices</span>',
                description: 'Your trusted partner in dental excellence. We provide high-quality dental equipment, materials, and supplies to help you deliver the best care to your patients.',
                appStore: 'App Store',
                googlePlay: 'Google Play',
                downloadOn: 'Download on the',
                getItOn: 'Get it on',
                products: 'Products',
                clients: 'Happy Clients',
                experience: 'Years Experience'
            },
            about: {
                tag: 'About Us',
                title: 'Your Trusted Partner in Dental Excellence',
                companyTitle: 'Company Overview',
                companyText: 'DentoHive has been a leading supplier of premium dental equipment and materials since 2010. We understand the unique needs of dental professionals and are committed to providing products that meet the highest standards of quality and reliability.',
                missionTitle: 'Our Mission',
                missionText: 'To empower dental professionals with superior products and exceptional service, enabling them to provide the best possible care to their patients.',
                visionTitle: 'Our Vision',
                visionText: 'To be the most trusted and innovative dental supply partner, setting the standard for quality and customer satisfaction in the industry.',
                whyTitle: 'Why Choose DentoHive?',
                feature1: 'Quality Assured',
                feature1Text: 'All products meet international quality standards',
                feature2: 'Fast Delivery',
                feature2Text: 'Quick and reliable shipping nationwide',
                feature3: 'Trusted Brand',
                feature3Text: '15+ years of industry experience',
                feature4: 'Expert Support',
                feature4Text: 'Dedicated customer service team'
            },
            products: {
                tag: 'Our Products',
                title: 'Premium Dental Supplies',
                description: 'Explore our comprehensive range of dental products designed to meet all your practice needs.',
                product1: 'Dental Instruments',
                product1Text: 'High-precision instruments for diagnostics, surgery, and restorative procedures.',
                product2: 'Dental Equipment',
                product2Text: 'State-of-the-art equipment including chairs, lights, and imaging systems.',
                product3: 'Consumables',
                product3Text: 'Essential consumables including gloves, masks, and sterilization products.',
                product4: 'Restorative Materials',
                product4Text: 'Premium composites, cements, and impression materials for quality restorations.',
                product5: 'Digital Solutions',
                product5Text: 'Advanced digital imaging and CAD/CAM solutions for modern dentistry.',
                product6: 'Orthodontics',
                product6Text: 'Complete range of orthodontic brackets, wires, and accessories.',
                learnMore: 'Learn More →'
            },
            services: {
                tag: 'Our Services',
                title: 'Comprehensive Dental Solutions',
                service1: 'Product Consultation',
                service1Text: 'Expert guidance to help you select the right products for your practice needs and budget.',
                service2: 'Equipment Installation',
                service2Text: 'Professional installation services for all major dental equipment with warranty support.',
                service3: 'Training & Support',
                service3Text: 'Comprehensive training programs for your team on new equipment and techniques.',
                service4: 'Maintenance Services',
                service4Text: 'Regular maintenance and repair services to keep your equipment running smoothly.'
            },
            mobileApp: {
                tag: 'Download Our App',
                title: 'Shop Our Full Catalog on Mobile',
                description: 'Access all our dental supplies and place orders directly from your mobile device. Browse the same products, view real-time inventory, and manage your orders seamlessly between our website and app.',
                feature1: 'Browse 500+ products from our catalog',
                feature2: 'Place orders with a few taps',
                feature3: 'Real-time inventory and pricing',
                feature4: 'Track your orders in real-time',
                feature5: 'Sync orders across web and mobile',
                feature6: 'Reorder from your purchase history'
            },
            whyUs: {
                tag: 'Why Choose Us',
                title: 'The DentoHive Advantage',
                description: 'We go beyond just supplying products. We\'re your partners in building a successful dental practice.',
                advantage1: 'Quality Assurance',
                advantage1Text: 'Every product undergoes rigorous quality testing to ensure reliability and performance.',
                advantage2: 'Fast Delivery',
                advantage2Text: 'Express shipping options with real-time tracking for urgent orders.',
                advantage3: 'Expert Support',
                advantage3Text: 'Dedicated support team available to assist you with any questions or concerns.',
                advantage4: 'Competitive Pricing',
                advantage4Text: 'Best prices guaranteed with flexible payment options for your convenience.'
            },
            contact: {
                tag: 'Get In Touch',
                title: 'Contact Us',
                description: 'Have questions? We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.',
                nameLabel: 'Full Name',
                namePlaceholder: 'John Doe',
                emailLabel: 'Email Address',
                emailPlaceholder: 'john@example.com',
                phoneLabel: 'Phone Number',
                phonePlaceholder: '+1 (555) 000-0000',
                messageLabel: 'Message',
                messagePlaceholder: 'How can we help you?',
                submitBtn: 'Send Message',
                visitTitle: 'Visit Us',
                visitText: '123 Dental Street, Medical District<br>New York, NY 10001',
                callTitle: 'Call Us',
                callText: '+1 (555) 123-4567<br>Mon-Fri: 9AM - 6PM',
                emailTitle: 'Email Us',
                emailText: 'info@dentohive.com<br>support@dentohive.com',
                whatsappBtn: 'Chat on WhatsApp',
                emailBtn: 'Send Email'
            },
            footer: {
                description: 'Your trusted partner for premium dental supplies and equipment. Quality products, exceptional service.',
                quickLinks: 'Quick Links',
                productsTitle: 'Products',
                legalTitle: 'Legal',
                home: 'Home',
                about: 'About Us',
                products: 'Products',
                services: 'Services',
                contact: 'Contact',
                instruments: 'Dental Instruments',
                equipment: 'Equipment',
                consumables: 'Consumables',
                materials: 'Restorative Materials',
                digital: 'Digital Solutions',
                privacy: 'Privacy Policy',
                terms: 'Terms of Service',
                shipping: 'Shipping Policy',
                return: 'Return Policy',
                copyright: '© 2026 Den2. All rights reserved.',
                appStore: 'App Store',
                googlePlay: 'Google Play'
            },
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
                title: 'مستلزمات طب الأسنان المتميزة <span>للعيادات الحديثة</span>',
                description: 'شريكك الموثوق في التميز بطب الأسنان. نوفر معدات ومواد ومستلزمات طبية عالية الجودة لمساعدتك في تقديم أفضل رعاية لمرضاك.',
                appStore: 'آب ستور',
                googlePlay: 'جوجل بلاي',
                downloadOn: 'حمّل من',
                getItOn: 'متوفر على',
                products: 'منتج',
                clients: 'عميل سعيد',
                experience: 'سنة خبرة'
            },
            about: {
                tag: 'من نحن',
                title: 'شريكك الموثوق في التميز بطب الأسنان',
                companyTitle: 'نبذة عن الشركة',
                companyText: 'دينتو هايف هي المورد الرائد للمعدات والمواد الطبية المتميزة منذ عام 2010. نحن نفهم الاحتياجات الفريدة لأخصائيي طب الأسنان ونلتزم بتوفير منتجات تلبي أعلى معايير الجودة والموثوقية.',
                missionTitle: 'مهمتنا',
                missionText: 'تمكين أخصائيي طب الأسنان بمنتجات متميزة وخدمة استثنائية، لتمكينهم من تقديم أفضل رعاية ممكنة لمرضاهم.',
                visionTitle: 'رؤيتنا',
                visionText: 'أن نكون الشريك الأكثر ثقة وابتكاراً في مجال مستلزمات طب الأسنان، ووضع المعيار للجودة ورضا العملاء في الصناعة.',
                whyTitle: 'لماذا تختار دينتو هايف؟',
                feature1: 'جودة مضمونة',
                feature1Text: 'جميع المنتجات تلبي معايير الجودة الدولية',
                feature2: 'توصيل سريع',
                feature2Text: 'شحن سريع وموثوق في جميع أنحاء البلاد',
                feature3: 'علامة موثوقة',
                feature3Text: '15+ سنة من الخبرة في الصناعة',
                feature4: 'دعم الخبراء',
                feature4Text: 'فريق خدمة عملاء مخصص'
            },
            products: {
                tag: 'منتجاتنا',
                title: 'مستلزمات طب الأسنان المتميزة',
                description: 'استكشف مجموعتنا الشاملة من منتجات طب الأسنان المصممة لتلبية جميع احتياجات عيادتك.',
                product1: 'أدوات طب الأسنان',
                product1Text: 'أدوات عالية الدقة للتشخيص والجراحة والإجراءات الترميمية.',
                product2: 'معدات طب الأسنان',
                product2Text: 'معدات حديثة تشمل الكراسي والإضاءة وأنظمة التصوير.',
                product3: 'المواد الاستهلاكية',
                product3Text: 'مواد استهلاكية أساسية تشمل القفازات والكمامات ومنتجات التعقيم.',
                product4: 'مواد الترميم',
                product4Text: 'مركبات ممتازة وأسمنت ومواد طبع الأسنان للترميمات عالية الجودة.',
                product5: 'الحلول الرقمية',
                product5Text: 'حلول تصوير رقمية متقدمة وCAD/CAM لطب الأسنان الحديث.',
                product6: 'تقويم الأسنان',
                product6Text: 'مجموعة كاملة من أقواس التقويم والأسلاك والملحقات.',
                learnMore: 'اعرف المزيد ←'
            },
            services: {
                tag: 'خدماتنا',
                title: 'حلول طب الأسنان الشاملة',
                service1: 'استشارات المنتجات',
                service1Text: 'إرشادات متخصصة لمساعدتك في اختيار المنتجات المناسبة لاحتياجات عيادتك وميزانيتك.',
                service2: 'تركيب المعدات',
                service2Text: 'خدمات تركيب احترافية لجميع معدات طب الأسنان الرئيسية مع دعم الضمان.',
                service3: 'التدريب والدعم',
                service3Text: 'برامج تدريبية شاملة لفريقك على المعدات والتقنيات الجديدة.',
                service4: 'خدمات الصيانة',
                service4Text: 'خدمات صيانة وإصلاح منتظمة للحفاظ على تشغيل معداتك بسلاسة.'
            },
            mobileApp: {
                tag: 'حمّل تطبيقنا',
                title: 'تسوق كتالوجنا الكامل على الهاتف',
                description: 'احصل على جميع مستلزمات طب الأسنان وقم بتقديم الطلبات مباشرة من جهازك المحمول. تصفح نفس المنتجات، واعرض المخزون والأسعار في الوقت الفعلي، وأدِر طلباتك بسلاسة بين موقعنا الإلكتروني والتطبيق.',
                feature1: 'تصفح أكثر من 500 منتج من كتالوجنا',
                feature2: 'تقديم الطلبات ببضع نقرات',
                feature3: 'المخزون والأسعار في الوقت الفعلي',
                feature4: 'تتبع طلباتك في الوقت الفعلي',
                feature5: 'مزامنة الطلبات عبر الويب والهاتف',
                feature6: 'إعادة الطلب من سجل مشترياتك'
            },
            whyUs: {
                tag: 'لماذا تختارنا',
                title: 'ميزة دينتو هايف',
                description: 'نحن نتجاوز مجرد توريد المنتجات. نحن شركاؤك في بناء ممارسة طب أسنان ناجحة.',
                advantage1: 'ضمان الجودة',
                advantage1Text: 'كل منتج يخضع لاختبارات جودة صارمة لضمان الموثوقية والأداء.',
                advantage2: 'توصيل سريع',
                advantage2Text: 'خيارات شحن سريعة مع تتبع في الوقت الفعلي للطلبات العاجلة.',
                advantage3: 'دعم الخبراء',
                advantage3Text: 'فريق دعم متخصص متاح لمساعدتك في أي أسئلة أو استفسارات.',
                advantage4: 'أسعار تنافسية',
                advantage4Text: 'أفضل الأسعار المضمونة مع خيارات دفع مرنة لراحتك.'
            },
            contact: {
                tag: 'ابق على تواصل',
                title: 'اتصل بنا',
                description: 'هل لديك أسئلة؟ يسعدنا أن نسمع منك. أرسل لنا رسالة وسنرد في أقرب وقت ممكن.',
                nameLabel: 'الاسم الكامل',
                namePlaceholder: 'أحمد محمد',
                emailLabel: 'البريد الإلكتروني',
                emailPlaceholder: 'ahmed@example.com',
                phoneLabel: 'رقم الهاتف',
                phonePlaceholder: '+966 50 000 0000',
                messageLabel: 'الرسالة',
                messagePlaceholder: 'كيف يمكننا مساعدتك؟',
                submitBtn: 'إرسال الرسالة',
                visitTitle: 'زرنا',
                visitText: '123 شارع طب الأسنان، المنطقة الطبية<br>نيويورك، نيويورك 10001',
                callTitle: 'اتصل بنا',
                callText: '+1 (555) 123-4567<br>الإثنين-الجمعة: 9 صباحاً - 6 مساءً',
                emailTitle: 'راسلنا',
                emailText: 'info@dentohive.com<br>support@dentohive.com',
                whatsappBtn: 'تحدث على واتساب',
                emailBtn: 'أرسل بريد إلكتروني'
            },
            footer: {
                description: 'شريكك الموثوق لمستلزمات ومعدات طب الأسنان المتميزة. منتجات عالية الجودة، خدمة استثنائية.',
                quickLinks: 'روابط سريعة',
                productsTitle: 'المنتجات',
                legalTitle: 'قانوني',
                home: 'الرئيسية',
                about: 'من نحن',
                products: 'المنتجات',
                services: 'الخدمات',
                contact: 'اتصل بنا',
                instruments: 'أدوات طب الأسنان',
                equipment: 'المعدات',
                consumables: 'المواد الاستهلاكية',
                materials: 'مواد الترميم',
                digital: 'الحلول الرقمية',
                privacy: 'سياسة الخصوصية',
                terms: 'شروط الخدمة',
                shipping: 'سياسة الشحن',
                return: 'سياسة الإرجاع',
                copyright: '© 2026 دن2. جميع الحقوق محفوظة.',
                appStore: 'آب ستور',
                googlePlay: 'جوجل بلاي'
            },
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
        
        // Update all sections
        updateNavigation(t);
        updateHeroSection(t);
        updateAboutSection(t);
        updateProductsSection(t);
        updateServicesSection(t);
        updateMobileAppSection(t);
        updateWhyUsSection(t);
        updateContactSection(t);
        updateFooterSection(t);
        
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
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            heroTitle.innerHTML = t.hero.title;
        }
        
        const heroDescription = document.querySelector('.hero-description');
        if (heroDescription) {
            heroDescription.textContent = t.hero.description;
        }
        
        // Update app download buttons
        const appBtnLabels = document.querySelectorAll('.app-btn-label');
        if (appBtnLabels.length >= 2) {
            appBtnLabels[0].textContent = t.hero.downloadOn;
            appBtnLabels[1].textContent = t.hero.getItOn;
        }
        
        const appBtnStores = document.querySelectorAll('.app-btn-store');
        if (appBtnStores.length >= 2) {
            appBtnStores[0].textContent = t.hero.appStore;
            appBtnStores[1].textContent = t.hero.googlePlay;
        }
        
        // Update stats
        const statLabels = document.querySelectorAll('.stat-label');
        if (statLabels.length >= 3) {
            statLabels[0].textContent = t.hero.products;
            statLabels[1].textContent = t.hero.clients;
            statLabels[2].textContent = t.hero.experience;
        }
    }
    
    // Update about section
    function updateAboutSection(t) {
        const aboutSection = document.querySelector('.about');
        if (!aboutSection) return;
        
        const sectionTag = aboutSection.querySelector('.section-tag');
        if (sectionTag) sectionTag.textContent = t.about.tag;
        
        const sectionTitle = aboutSection.querySelector('.section-title');
        if (sectionTitle) sectionTitle.textContent = t.about.title;
        
        const aboutContent = aboutSection.querySelector('.about-content');
        if (aboutContent) {
            const h3 = aboutContent.querySelector('h3');
            if (h3) h3.textContent = t.about.companyTitle;
            
            const p = aboutContent.querySelector('p');
            if (p) p.textContent = t.about.companyText;
            
            const missionTitle = aboutContent.querySelector('.mission h4');
            if (missionTitle) missionTitle.textContent = t.about.missionTitle;
            
            const missionText = aboutContent.querySelector('.mission p');
            if (missionText) missionText.textContent = t.about.missionText;
            
            const visionTitle = aboutContent.querySelector('.vision h4');
            if (visionTitle) visionTitle.textContent = t.about.visionTitle;
            
            const visionText = aboutContent.querySelector('.vision p');
            if (visionText) visionText.textContent = t.about.visionText;
        }
        
        const aboutFeatures = aboutSection.querySelector('.about-features h3');
        if (aboutFeatures) aboutFeatures.textContent = t.about.whyTitle;
        
        const featureTexts = aboutSection.querySelectorAll('.feature-text');
        if (featureTexts.length >= 4) {
            featureTexts[0].querySelector('h5').textContent = t.about.feature1;
            featureTexts[0].querySelector('p').textContent = t.about.feature1Text;
            featureTexts[1].querySelector('h5').textContent = t.about.feature2;
            featureTexts[1].querySelector('p').textContent = t.about.feature2Text;
            featureTexts[2].querySelector('h5').textContent = t.about.feature3;
            featureTexts[2].querySelector('p').textContent = t.about.feature3Text;
            featureTexts[3].querySelector('h5').textContent = t.about.feature4;
            featureTexts[3].querySelector('p').textContent = t.about.feature4Text;
        }
    }
    
    // Update products section
    function updateProductsSection(t) {
        const productsSection = document.querySelector('.products');
        if (!productsSection) return;
        
        const sectionTag = productsSection.querySelector('.section-tag');
        if (sectionTag) sectionTag.textContent = t.products.tag;
        
        const sectionTitle = productsSection.querySelector('.section-title');
        if (sectionTitle) sectionTitle.textContent = t.products.title;
        
        const sectionDescription = productsSection.querySelector('.section-description');
        if (sectionDescription) sectionDescription.textContent = t.products.description;
        
        const productCards = productsSection.querySelectorAll('.product-card');
        if (productCards.length >= 6) {
            productCards[0].querySelector('h3').textContent = t.products.product1;
            productCards[0].querySelector('p').textContent = t.products.product1Text;
            productCards[0].querySelector('.product-link').textContent = t.products.learnMore;
            
            productCards[1].querySelector('h3').textContent = t.products.product2;
            productCards[1].querySelector('p').textContent = t.products.product2Text;
            productCards[1].querySelector('.product-link').textContent = t.products.learnMore;
            
            productCards[2].querySelector('h3').textContent = t.products.product3;
            productCards[2].querySelector('p').textContent = t.products.product3Text;
            productCards[2].querySelector('.product-link').textContent = t.products.learnMore;
            
            productCards[3].querySelector('h3').textContent = t.products.product4;
            productCards[3].querySelector('p').textContent = t.products.product4Text;
            productCards[3].querySelector('.product-link').textContent = t.products.learnMore;
            
            productCards[4].querySelector('h3').textContent = t.products.product5;
            productCards[4].querySelector('p').textContent = t.products.product5Text;
            productCards[4].querySelector('.product-link').textContent = t.products.learnMore;
            
            productCards[5].querySelector('h3').textContent = t.products.product6;
            productCards[5].querySelector('p').textContent = t.products.product6Text;
            productCards[5].querySelector('.product-link').textContent = t.products.learnMore;
        }
    }
    
    // Update services section
    function updateServicesSection(t) {
        const servicesSection = document.querySelector('.services');
        if (!servicesSection) return;
        
        const sectionTag = servicesSection.querySelector('.section-tag');
        if (sectionTag) sectionTag.textContent = t.services.tag;
        
        const sectionTitle = servicesSection.querySelector('.section-title');
        if (sectionTitle) sectionTitle.textContent = t.services.title;
        
        const serviceCards = servicesSection.querySelectorAll('.service-card');
        if (serviceCards.length >= 4) {
            serviceCards[0].querySelector('h3').textContent = t.services.service1;
            serviceCards[0].querySelector('p').textContent = t.services.service1Text;
            
            serviceCards[1].querySelector('h3').textContent = t.services.service2;
            serviceCards[1].querySelector('p').textContent = t.services.service2Text;
            
            serviceCards[2].querySelector('h3').textContent = t.services.service3;
            serviceCards[2].querySelector('p').textContent = t.services.service3Text;
            
            serviceCards[3].querySelector('h3').textContent = t.services.service4;
            serviceCards[3].querySelector('p').textContent = t.services.service4Text;
        }
    }
    
    // Update mobile app section
    function updateMobileAppSection(t) {
        const appSection = document.querySelector('.mobile-app');
        if (!appSection) return;
        
        const sectionTag = appSection.querySelector('.section-tag');
        if (sectionTag) sectionTag.textContent = t.mobileApp.tag;
        
        const sectionTitle = appSection.querySelector('.section-title');
        if (sectionTitle) sectionTitle.textContent = t.mobileApp.title;
        
        const appDescription = appSection.querySelector('.app-description');
        if (appDescription) appDescription.textContent = t.mobileApp.description;
        
        const appFeatures = appSection.querySelectorAll('.app-feature span');
        if (appFeatures.length >= 6) {
            appFeatures[0].textContent = t.mobileApp.feature1;
            appFeatures[1].textContent = t.mobileApp.feature2;
            appFeatures[2].textContent = t.mobileApp.feature3;
            appFeatures[3].textContent = t.mobileApp.feature4;
            appFeatures[4].textContent = t.mobileApp.feature5;
            appFeatures[5].textContent = t.mobileApp.feature6;
        }
        
        const downloadLabels = appSection.querySelectorAll('.download-label');
        if (downloadLabels.length >= 2) {
            downloadLabels[0].textContent = t.hero.downloadOn;
            downloadLabels[1].textContent = t.hero.getItOn;
        }
        
        const downloadStores = appSection.querySelectorAll('.download-store');
        if (downloadStores.length >= 2) {
            downloadStores[0].textContent = t.hero.appStore;
            downloadStores[1].textContent = t.hero.googlePlay;
        }
    }
    
    // Update why us section
    function updateWhyUsSection(t) {
        const whyUsSection = document.querySelector('.why-us');
        if (!whyUsSection) return;
        
        const sectionTag = whyUsSection.querySelector('.section-tag');
        if (sectionTag) sectionTag.textContent = t.whyUs.tag;
        
        const sectionTitle = whyUsSection.querySelector('.section-title');
        if (sectionTitle) sectionTitle.textContent = t.whyUs.title;
        
        const description = whyUsSection.querySelector('.section-header p');
        if (description) description.textContent = t.whyUs.description;
        
        const advantageCards = whyUsSection.querySelectorAll('.advantage-card');
        if (advantageCards.length >= 4) {
            advantageCards[0].querySelector('h4').textContent = t.whyUs.advantage1;
            advantageCards[0].querySelector('p').textContent = t.whyUs.advantage1Text;
            
            advantageCards[1].querySelector('h4').textContent = t.whyUs.advantage2;
            advantageCards[1].querySelector('p').textContent = t.whyUs.advantage2Text;
            
            advantageCards[2].querySelector('h4').textContent = t.whyUs.advantage3;
            advantageCards[2].querySelector('p').textContent = t.whyUs.advantage3Text;
            
            advantageCards[3].querySelector('h4').textContent = t.whyUs.advantage4;
            advantageCards[3].querySelector('p').textContent = t.whyUs.advantage4Text;
        }
    }
    
    // Update contact section
    function updateContactSection(t) {
        const contactSection = document.querySelector('.contact');
        if (!contactSection) return;
        
        const sectionTag = contactSection.querySelector('.section-tag');
        if (sectionTag) sectionTag.textContent = t.contact.tag;
        
        const sectionTitle = contactSection.querySelector('.section-title');
        if (sectionTitle) sectionTitle.textContent = t.contact.title;
        
        const sectionDescription = contactSection.querySelector('.section-description');
        if (sectionDescription) sectionDescription.textContent = t.contact.description;
        
        // Form labels
        const nameLabel = contactSection.querySelector('label[for="name"]');
        if (nameLabel) nameLabel.textContent = t.contact.nameLabel;
        
        const nameInput = contactSection.querySelector('#name');
        if (nameInput) nameInput.placeholder = t.contact.namePlaceholder;
        
        const emailLabel = contactSection.querySelector('label[for="email"]');
        if (emailLabel) emailLabel.textContent = t.contact.emailLabel;
        
        const emailInput = contactSection.querySelector('#email');
        if (emailInput) emailInput.placeholder = t.contact.emailPlaceholder;
        
        const phoneLabel = contactSection.querySelector('label[for="phone"]');
        if (phoneLabel) phoneLabel.textContent = t.contact.phoneLabel;
        
        const phoneInput = contactSection.querySelector('#phone');
        if (phoneInput) phoneInput.placeholder = t.contact.phonePlaceholder;
        
        const messageLabel = contactSection.querySelector('label[for="message"]');
        if (messageLabel) messageLabel.textContent = t.contact.messageLabel;
        
        const messageInput = contactSection.querySelector('#message');
        if (messageInput) messageInput.placeholder = t.contact.messagePlaceholder;
        
        const submitBtn = contactSection.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.textContent = t.contact.submitBtn;
        
        // Contact cards
        const contactCards = contactSection.querySelectorAll('.contact-card');
        if (contactCards.length >= 3) {
            contactCards[0].querySelector('h4').textContent = t.contact.visitTitle;
            contactCards[0].querySelector('p').innerHTML = t.contact.visitText;
            
            contactCards[1].querySelector('h4').textContent = t.contact.callTitle;
            contactCards[1].querySelector('p').innerHTML = t.contact.callText;
            
            contactCards[2].querySelector('h4').textContent = t.contact.emailTitle;
            contactCards[2].querySelector('p').innerHTML = t.contact.emailText;
        }
        
        // Quick contact buttons
        const whatsappBtn = contactSection.querySelector('.btn-whatsapp');
        if (whatsappBtn) whatsappBtn.childNodes[whatsappBtn.childNodes.length - 1].textContent = ' ' + t.contact.whatsappBtn;
        
        const emailBtn = contactSection.querySelector('.btn-outline');
        if (emailBtn && emailBtn.href && emailBtn.href.includes('mailto')) {
            emailBtn.childNodes[emailBtn.childNodes.length - 1].textContent = ' ' + t.contact.emailBtn;
        }
    }
    
    // Update footer section
    function updateFooterSection(t) {
        const footer = document.querySelector('.footer');
        if (!footer) return;
        
        const footerDescription = footer.querySelector('.footer-brand > p');
        if (footerDescription) footerDescription.textContent = t.footer.description;
        
        const footerTitles = footer.querySelectorAll('.footer-links h4');
        if (footerTitles.length >= 3) {
            footerTitles[0].textContent = t.footer.quickLinks;
            footerTitles[1].textContent = t.footer.productsTitle;
            footerTitles[2].textContent = t.footer.legalTitle;
        }
        
        // Quick links
        const quickLinks = footer.querySelectorAll('.footer-links:nth-child(2) ul li a');
        if (quickLinks.length >= 5) {
            quickLinks[0].textContent = t.footer.home;
            quickLinks[1].textContent = t.footer.about;
            quickLinks[2].textContent = t.footer.products;
            quickLinks[3].textContent = t.footer.services;
            quickLinks[4].textContent = t.footer.contact;
        }
        
        // Product links
        const productLinks = footer.querySelectorAll('.footer-links:nth-child(3) ul li a');
        if (productLinks.length >= 5) {
            productLinks[0].textContent = t.footer.instruments;
            productLinks[1].textContent = t.footer.equipment;
            productLinks[2].textContent = t.footer.consumables;
            productLinks[3].textContent = t.footer.materials;
            productLinks[4].textContent = t.footer.digital;
        }
        
        // Legal links
        const legalLinks = footer.querySelectorAll('.footer-links:nth-child(4) ul li a');
        if (legalLinks.length >= 4) {
            legalLinks[0].textContent = t.footer.privacy;
            legalLinks[1].textContent = t.footer.terms;
            legalLinks[2].textContent = t.footer.shipping;
            legalLinks[3].textContent = t.footer.return;
        }
        
        // App links
        const appLinks = footer.querySelectorAll('.app-link span');
        if (appLinks.length >= 2) {
            appLinks[0].textContent = t.footer.appStore;
            appLinks[1].textContent = t.footer.googlePlay;
        }
        
        // Copyright
        const copyright = footer.querySelector('.footer-bottom p');
        if (copyright) copyright.textContent = t.footer.copyright;
    }
    
    // =====================================================
    // MOBILE NAVIGATION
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

    // =====================================================
    // ACTIVE NAV LINK ON SCROLL
    // =====================================================
    const sections = document.querySelectorAll('section[id]');

    function updateActiveNavLink() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);

    // =====================================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // =====================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =====================================================
    // CONTACT FORM HANDLING
    // =====================================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                message: document.getElementById('message').value
            };

            // Validate form
            if (!validateForm(formData)) {
                return;
            }

            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                // Show success message
                showNotification('Thank you! Your message has been sent successfully.', 'success');
                
                // Reset form
                contactForm.reset();
                
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    function validateForm(data) {
        // Check required fields
        if (!data.name.trim()) {
            showNotification('Please enter your name.', 'error');
            return false;
        }

        if (!data.email.trim()) {
            showNotification('Please enter your email.', 'error');
            return false;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Please enter a valid email address.', 'error');
            return false;
        }

        if (!data.message.trim()) {
            showNotification('Please enter your message.', 'error');
            return false;
        }

        return true;
    }

    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 16px 24px;
            background-color: ${type === 'success' ? '#2EAE8E' : '#ef4444'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            display: flex;
            align-items: center;
            gap: 12px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            max-width: 400px;
        `;

        // Add animation keyframes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Add to DOM
        document.body.appendChild(notification);

        // Close button handler
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 20px;
            cursor: pointer;
            padding: 0;
            line-height: 1;
        `;
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // =====================================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // =====================================================
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.product-card, .service-card, .advantage-card, .feature-item, .contact-card');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
            observer.observe(el);
        });
    };

    animateOnScroll();

    // =====================================================
    // STATS COUNTER ANIMATION
    // =====================================================
    const animateStats = function() {
        const stats = document.querySelectorAll('.stat-number');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const text = target.textContent;
                    const number = parseInt(text.replace(/\D/g, ''));
                    const suffix = text.replace(/[0-9]/g, '');
                    
                    animateNumber(target, 0, number, suffix, 2000);
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.5 });

        stats.forEach(stat => observer.observe(stat));
    };

    function animateNumber(element, start, end, suffix, duration) {
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(start + (end - start) * easeOutQuart);
            
            element.textContent = current + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }

    animateStats();

    // =====================================================
    // PARALLAX EFFECT FOR HERO
    // =====================================================
    const heroImage = document.querySelector('.hero-image-wrapper');
    
    if (heroImage && window.innerWidth > 768) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            heroImage.style.transform = `translateY(${rate}px)`;
        });
    }

    // =====================================================
    // LAZY LOADING FOR IMAGES
    // =====================================================
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // =====================================================
    // KEYBOARD ACCESSIBILITY
    // =====================================================
    document.addEventListener('keydown', function(e) {
        // Close mobile menu with Escape key
        if (e.key === 'Escape') {
            if (navMenu.classList.contains('active')) {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });

    // =====================================================
    // CONSOLE MESSAGE
    // =====================================================
    console.log('%c DentoHive ', 'background: #2EAE8E; color: white; font-size: 20px; padding: 10px;');
    console.log('%c Premium Dental Supplies ', 'color: #12574E; font-size: 14px;');
});
