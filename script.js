// Jakuzzi Thermo Landing Page - JavaScript

class JakuzziThermoApp {
    constructor() {
        this.currentLang = 'hu';
        this.translations = {
            hu: {
                // Meta
                title: "Jakuzzi Thermo Tetők | Prémium Gyártás & Javítás",
                description: "Professzionális jakuzzi thermo tető gyártás, javítás, szerviz és eladás. 10+ év tapasztalat, egyedi megoldások.",
                logotxt: "Jakuzzi Thermo",
                
                // Hero
                heroTitle: "Prémium Jakuzzi Thermo Tetők",
                heroSubtitle: "Egyedi gyártás • Professzionális javítás • Gyors szerviz • 10+ Év Tapasztalat",
                
                // Services
                servicesTitle: "Szolgáltatásaink",
                
                manufacturing: {
                    title: "Thermo Tető Gyártás",
                    description: "Egyedi méretű, prémium minőségű thermo tetők tervezése és gyártása. Minden jakuzzira testreszabott megoldás.",
                    features: ["Egyedi méretek", "Prémium anyagok", "Gyártási garancia", "Szállítás és telepítés"]
                },
                
                repair: {
                    title: "Javítás & Szerviz",
                    description: "Gyors és hatékony szerviz minden típusú thermo tetőhöz. 48 órán belüli beavatkozás.",
                    features: ["Hibaelhárítás", "Alkatrészcsere", "Sürgős szerviz", "Utángaranciális javítás"]
                },
                
                sales: {
                    title: "Jakuzzi Adás-Vétel",
                    description: "Minőségi jakuzzik forgalmazása teljes körű szolgáltatással, thermo tetővel együtt.",
                    features: ["Új jakuzzik", "Telepítéssel", "Komplett megoldás", "Ügyféltanácsadás"]
                },
                
                // Gallery
                galleryTitle: "Referencia Munkáink",
                all: "Összes",
                manufacturingFilter: "Gyártás",
                repairFilter: "Szerviz",
                salesFilter: "Eladás",
                
                // CTA
                ctaTitle: "Vegye fel velünk a kapcsolatot még ma!",
                
                // Contact
                contactTitle: "Kapcsolat",
                contactInfo: "Elérhetőségeink",
                phone: "Telefon",
                email: "Email",
                hours: "Nyitvatartás",
                hoursDetail: "Hétfő-Péntek: 8:00-18:00<br>Szombat: 9:00-14:00",
                area: "Szerviz terület",
                areaDetail: "Budapest és vonzáskörzete",
                contactFormTitle: "Küldjön üzenetet",
                name: "Név *",
                phoneLabel: "Telefonszám *",
                emailLabel: "Email cím",
                serviceType: "Szolgáltatás típusa",
                serviceOptions: {
                    select: "Válasszon szolgáltatást",
                    manufacturing: "Thermo tető gyártás",
                    repair: "Javítás, szerviz",
                    sales: "Jakuzzi vásárlás",
                    consultation: "Konzultáció",
                    other: "Egyéb"
                },
                message: "Üzenet *",
                submit: "Üzenet küldése",
                
                // Footer
                quickLinks: "Gyorslinkek",
                contactLinks: "Elérhetőség",
                rights: "JakuzziThermo. Minden jog fenntartva.",
                credit: "Designed with ❤️ for perfect jacuzzi experiences",
                
                // Mobile
                callNow: "Hívás most",
                freeQuote: "Ingyenes ajánlat",
                sendMessage: "Üzenet küldése",

                //NAV-BAR
                szolgaltatasok: "Szolgáltatások",
                referenciak: "Referenciák",
                kontakt: "Kapcsolat"
            },
            
            de: {
                // Meta
                title: "Jacuzzi Thermo-Abdeckungen | Premium Herstellung & Reparatur",
                description: "Professionelle Jacuzzi Thermo-Abdeckungen Herstellung, Reparatur, Service und Verkauf. 10+ Jahre Erfahrung, individuelle Lösungen.",
                logotxt: "Jacuzzi Thermo",

                // Hero
                heroTitle: "Premium Jacuzzi Thermo-Abdeckungen",
                heroSubtitle: "Individuelle Herstellung • Professionelle Reparatur • Schneller Service • 10+ Jahre Erfahrung",
                
                // Services
                servicesTitle: "Unsere Leistungen",
                
                manufacturing: {
                    title: "Thermo-Abdeckung Herstellung",
                    description: "Individuelle Thermo-Abdeckungen in Premium-Qualität. Für jeden Jacuzzi maßgeschneidert.",
                    features: ["Individuelle Maße", "Premium Materialien", "Herstellungsgarantie", "Lieferung und Montage"]
                },
                
                repair: {
                    title: "Reparatur & Service",
                    description: "Schneller und effizienter Service für alle Thermo-Abdeckungen. 48h Reaktionszeit.",
                    features: ["Fehlerdiagnose", "Ersatzteile", "Notdienst", "Nachgarantie-Reparatur"]
                },
                
                sales: {
                    title: "Jacuzzi Kauf & Verkauf",
                    description: "Qualitäts-Jacuzzis mit Komplett-Service, inklusive Thermo-Abdeckung.",
                    features: ["Neue Jacuzzis", "Mit Montage", "Komplettlösung", "Kundenberatung"]
                },
                
                // Gallery
                galleryTitle: "Referenzarbeiten",
                all: "Alle",
                manufacturingFilter: "Herstellung",
                repairFilter: "Service",
                salesFilter: "Verkauf",
                
                // CTA
                ctaTitle: "Kontaktieren Sie uns noch heute!",
                
                // Contact
                contactTitle: "Kontakt",
                contactInfo: "Unsere Kontaktdaten",
                phone: "Telefon",
                email: "E-Mail",
                hours: "Öffnungszeiten",
                hoursDetail: "Montag-Freitag: 8:00-18:00<br>Samstag: 9:00-14:00",
                area: "Servicegebiet",
                areaDetail: "Budapest und Umgebung",
                contactFormTitle: "Senden Sie eine Nachricht",
                name: "Name *",
                phoneLabel: "Telefonnummer *",
                emailLabel: "E-Mail Adresse",
                serviceType: "Leistungsart",
                serviceOptions: {
                    select: "Bitte wählen Sie eine Leistung",
                    manufacturing: "Thermo-Abdeckung Herstellung",
                    repair: "Reparatur, Service",
                    sales: "Jacuzzi Kauf",
                    consultation: "Beratung",
                    other: "Andere"
                },
                message: "Nachricht *",
                submit: "Nachricht senden",
                
                // Footer
                quickLinks: "Schnelllinks",
                contactLinks: "Kontakt",
                rights: "JacuzziThermo. Alle Rechte vorbehalten.",
                credit: "Gestaltet mit ❤️ für perfekte Jacuzzi-Erlebnisse",
                
                // Mobile
                callNow: "Jetzt anrufen",
                freeQuote: "Kostenloses Angebot",
                sendMessage: "Nachricht senden",

                //NAV-BAR
                szolgaltatasok: "Leistungen",
                referenciak: "Referenzen",
                kontakt: "Kontakt"
            }
        };
        
        this.init();
    }

    init() {
        // Alap inicializálások
        this.setCurrentYear();
        this.initLanguageToggle();
        this.initMobileMenu();
        this.initGalleryFilter();
        this.initContactForm();
        this.initSmoothScroll();
        this.initScrollAnimations();
        this.initHeroVideo();
        this.initVideoResizeHandler();
        
        // Kezdeti nyelv beállítása
        const savedLang = localStorage.getItem('jakuzziLang') || 'hu';
        this.setLanguage(savedLang);
        
        console.log('Jakuzzi Thermo oldal betöltve! Nyelv:', this.currentLang);
    }

    // Évszám beállítása
    setCurrentYear() {
        document.getElementById('currentYear').textContent = new Date().getFullYear();
    }

    // Nyelvváltó inicializálása
    initLanguageToggle() {
        const langBtns = document.querySelectorAll('.lang-btn');
        
        langBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.getAttribute('data-lang');
                this.setLanguage(lang);
                localStorage.setItem('jakuzziLang', lang);
            });
        });
    }
    moveLangSlider(lang) {
        const slider = document.querySelector('.lang-slider');
        const buttons = document.querySelectorAll('.lang-btn');

        const activeIndex = [...buttons].findIndex(
        btn => btn.dataset.lang === lang
  );

  slider.style.transform = `translateX(${activeIndex * 60}px)`;
}


    // Nyelv beállítása
setLanguage(lang) {
  this.currentLang = lang;
  localStorage.setItem('jakuzziLang', lang);
  document.documentElement.lang = lang;

  const dict = this.translations[lang];

  /* ===============================
     🔤 SIMA SZÖVEGEK (data-i18n)
     =============================== */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const path = el.dataset.i18n.split('.');
    let value = dict;

    path.forEach(p => value = value?.[p]);

    if (typeof value === 'string') {
      el.textContent = value;
    }
  });

  /* ===============================
     📋 LISTÁK (data-i18n-list)
     =============================== */
  document.querySelectorAll('[data-i18n-list]').forEach(el => {
    const path = el.dataset.i18nList.split('.');
    let value = dict;

    path.forEach(p => value = value?.[p]);

    if (Array.isArray(value)) {
      el.innerHTML = value.map(item => `<li>${item}</li>`).join('');
    }
  });

  /* ===============================
     🎯 AKTÍV NYELV GOMB
     =============================== */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  /* ===============================
     🎬 SLIDE ANIMÁCIÓ
     =============================== */
  this.moveLangSlider(lang);


  // 🎯 aktív gomb
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // 🎬 SLIDER – EGYSZER!
  this.moveLangSlider(lang);


  // Meta
  document.title = dict.title;
  document.querySelector('meta[name="description"]').content = dict.description;

  // Aktív gomb
  document.querySelectorAll('.lang-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.lang === lang)
  );
}

    // Mobil menü inicializálása
    initMobileMenu() {
        const menuBtn = document.querySelector('.mobile-menu-btn');
        const mobileNav = document.querySelector('.mobile-nav');
        
        if (!menuBtn || !mobileNav) return;
        
        menuBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
            menuBtn.innerHTML = mobileNav.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
            
            // Body scroll letiltása/engedélyezése
            document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
        });
        
        // Menü bezárása linkre kattintáskor
        mobileNav.addEventListener('click', (e) => {
            if (e.target.classList.contains('mobile-nav-link') || 
                e.target.classList.contains('mobile-nav-cta')) {
                mobileNav.classList.remove('active');
                menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                document.body.style.overflow = '';
            }
        });
        
        // ESC gombbal bezárás
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
                mobileNav.classList.remove('active');
                menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                document.body.style.overflow = '';
            }
        });
    }

    // Galéria filter inicializálása
    initGalleryFilter() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const galleryItems = document.querySelectorAll('.gallery-item');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;

      // aktív tab
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

      // szűrés
                this.filterGalleryItems(filter, galleryItems);
    });
  });
}


    // Galéria elemek szűrése
    filterGalleryItems(filter, galleryItems) {
        galleryItems.forEach(item => {
            if (filter === 'all' || item.dataset.category === filter) {
                item.style.display = 'block';
                requestAnimationFrame(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            });
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
    }
  });
}


    // Kapcsolati űrlap inicializálása
    initContactForm() {
        const contactForm = document.getElementById('contactForm');
        const phoneInput = document.getElementById('phone');
        
        // Telefonszám formázás
        if (phoneInput) {
            phoneInput.addEventListener('input', this.formatPhoneNumber);
        }
        
        // Űrlap küldés
        contactForm.addEventListener('submit', this.handleFormSubmit.bind(this));
    }

    // Telefonszám formázása
    formatPhoneNumber(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.startsWith('36')) {
            value = value.substring(2);
        }
        
        if (value.length > 0) {
            value = '+36 ' + value;
        }
        
        if (value.length > 4) {
            value = value.substring(0, 4) + ' ' + value.substring(4);
        }
        
        if (value.length > 8) {
            value = value.substring(0, 8) + ' ' + value.substring(8);
        }
        
        e.target.value = value.substring(0, 17);
    }

    // Űrlap küldés kezelése
    async handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Betöltés állapot
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        
        // Szöveg hozzáadása a spinner mellé
        const loadingText = this.currentLang === 'hu' ? ' Küldés...' : ' Senden...';
        submitBtn.innerHTML += loadingText;
        
        try {
            // Form adatok összegyűjtése
            const formData = new FormData(form);
            const formObject = Object.fromEntries(formData.entries());
            
            // Szimulált API hívás
            await this.simulateApiCall(formObject);
            
            // Sikeres küldés üzenet
            this.showSuccessMessage(form);
            
        } catch (error) {
            console.error('Form küldési hiba:', error);
            this.showErrorMessage(submitBtn, originalText);
        }
    }

    // API hívás szimuláció
    simulateApiCall(data) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Form adatok:', data);
                resolve({ success: true });
            }, 1500);
        });
    }

    // Sikeres üzenet megjelenítése
    showSuccessMessage(formContainer) {
        const container = formContainer.closest('.contact-form-container');
        const translations = this.translations[this.currentLang];
        
        container.innerHTML = `
            <div class="form-success">
                <div class="success-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h3>${this.currentLang === 'hu' ? 'Köszönjük üzenetét!' : 'Vielen Dank für Ihre Nachricht!'}</h3>
                <p>${this.currentLang === 'hu' ? 'Hamarosan felvesszük Önnel a kapcsolatot.' : 'Wir melden uns in Kürze bei Ihnen.'}</p>
            </div>
        `;
        
        // Stílus hozzáadása
        const style = document.createElement('style');
        style.textContent = `
            .form-success {
                text-align: center;
                padding: 40px 20px;
            }
            
            .success-icon {
                font-size: 60px;
                color: var(--accent-cyan);
                margin-bottom: 20px;
            }
            
            .form-success h3 {
                margin-bottom: 15px;
                color: var(--text-primary);
                font-size: 24px;
            }
            
            .form-success p {
                color: var(--text-secondary);
                font-size: 16px;
            }
        `;
        document.head.appendChild(style);
    }

    // Hibaüzenet megjelenítése
    showErrorMessage(submitBtn, originalText) {
        const errorText = this.currentLang === 'hu' ? 'Hiba történt' : 'Fehler aufgetreten';
        submitBtn.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${errorText}`;
        submitBtn.style.background = '#dc3545';
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
        }, 3000);
    }

    // Smooth scroll inicializálása
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                
                if (href === '#') return;
                
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Mobil menü bezárása
                    const mobileNav = document.querySelector('.mobile-nav');
                    const menuBtn = document.querySelector('.mobile-menu-btn');
                    if (mobileNav && mobileNav.classList.contains('active')) {
                        mobileNav.classList.remove('active');
                        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                        document.body.style.overflow = '';
                    }
                }
            });
        });
    }

    // Scroll animációk inicializálása
    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);
        
        // Animálandó elemek
        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });
    }

    // Hero video inicializálása
   // Hero video inicializálása - MOBIL KOMPATIBILIS
// Hero video inicializálása - DUAL SOURCE OPTIMIZED
initHeroVideo() {
    const heroVideo = document.getElementById('heroVideo');
    const videoFallback = document.querySelector('.video-fallback');
    
    if (!heroVideo) return;

    // 1. Device detection
    const isMobile = window.innerWidth <= 768;
    const isTablet = window.innerWidth > 768 && window.innerWidth <= 1024;
    const isDesktop = window.innerWidth > 1024;
    
    console.log(`Device detected: ${isMobile ? 'Mobile' : isTablet ? 'Tablet' : 'Desktop'}`);

    // 2. Optimal source selection based on device
    this.selectOptimalVideoSource(heroVideo, isMobile, isTablet);

    // 3. Video event handlers
    this.setupVideoEventHandlers(heroVideo, videoFallback, isMobile);

    // 4. Mobile-specific handling
    if (isMobile) {
        this.handleMobileVideo(heroVideo, videoFallback);
    } else {
        this.handleDesktopVideo(heroVideo);
    }

    // 5. Performance optimization
    this.optimizeVideoPerformance(heroVideo, isMobile);
}

// Optimal video source selection
selectOptimalVideoSource(videoElement, isMobile, isTablet) {
    const sources = videoElement.querySelectorAll('source');
    
    // Check which source is optimal for current device
    sources.forEach(source => {
        const media = source.getAttribute('media');
        
        if (media) {
            const mediaQuery = window.matchMedia(media);
            if (mediaQuery.matches) {
                console.log(`Selected video source: ${source.getAttribute('src')} for media: ${media}`);
                // Prefer this source
                source.setAttribute('data-preferred', 'true');
            } else {
                source.setAttribute('data-preferred', 'false');
            }
        }
    });
}

// Video event handlers setup
setupVideoEventHandlers(videoElement, fallbackElement, isMobile) {
    // Load event
    videoElement.addEventListener('loadeddata', () => {
        console.log('Video loaded successfully');
        videoElement.classList.add('loaded');
        
        if (isMobile) {
            videoElement.classList.add('mobile-ready');
            // Hide fallback on mobile if video loaded
            if (fallbackElement) {
                fallbackElement.style.display = 'none';
            }
        }
    });

    // Play event
    videoElement.addEventListener('play', () => {
        console.log('Video started playing');
        // Hide play button if exists
        const playBtn = document.querySelector('.video-play-btn');
        if (playBtn) playBtn.style.display = 'none';
        
        // Hide fallback
        if (fallbackElement) {
            fallbackElement.style.display = 'none';
        }
    });

    // Error event
    videoElement.addEventListener('error', (e) => {
        console.error('Video loading error:', e);
        videoElement.style.display = 'none';
        
        // Show fallback
        if (fallbackElement) {
            fallbackElement.style.display = 'block';
            fallbackElement.style.animation = 'gradientShift 10s ease infinite alternate';
        }
        
        // Show error message
        this.showVideoError();
    });

    // Waiting event (buffering)
    videoElement.addEventListener('waiting', () => {
        console.log('Video buffering...');
        this.showVideoLoading();
    });

    // Can play through event
    videoElement.addEventListener('canplaythrough', () => {
        console.log('Video can play through without buffering');
        this.hideVideoLoading();
    });
}

// Mobile video handling
handleMobileVideo(videoElement, fallbackElement) {
    console.log('Setting up mobile video handling');
    
    // Mobile optimizations
    videoElement.setAttribute('playsinline', '');
    videoElement.setAttribute('muted', '');
    videoElement.removeAttribute('autoplay'); // No autoplay on mobile
    
    // Create play button for mobile
    this.createMobilePlayButton(videoElement, fallbackElement);
    
    // Try to load video with user interaction
    this.enableVideoOnUserInteraction(videoElement, fallbackElement);
    
    // Mobile network optimization
    this.optimizeForMobileNetwork(videoElement);
}

// Desktop video handling
handleDesktopVideo(videoElement) {
    console.log('Setting up desktop video handling');
    
    // Desktop optimizations
    videoElement.setAttribute('autoplay', '');
    videoElement.setAttribute('muted', '');
    videoElement.setAttribute('loop', '');
    
    // Try to autoplay
    const playPromise = videoElement.play();
    
    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.log('Desktop autoplay failed:', error);
            // Create play button as fallback
            this.createDesktopPlayButton(videoElement);
        });
    }
}

// Performance optimization
optimizeVideoPerformance(videoElement, isMobile) {
    // Set appropriate preload strategy
    if (isMobile) {
        videoElement.setAttribute('preload', 'metadata');
        videoElement.load(); // Force metadata load
    } else {
        videoElement.setAttribute('preload', 'auto');
    }
    
    // Set video attributes for performance
    videoElement.setAttribute('webkit-playsinline', '');
    videoElement.setAttribute('x-webkit-airplay', 'allow');
    
    // Use Intersection Observer for lazy loading
    this.lazyLoadVideoWithObserver(videoElement, isMobile);
}

// Create mobile play button
createMobilePlayButton(videoElement, fallbackElement) {
    // Remove existing button
    const existingBtn = document.querySelector('.video-play-btn');
    if (existingBtn) existingBtn.remove();
    
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const playBtn = document.createElement('button');
    playBtn.className = 'video-play-btn';
    playBtn.setAttribute('aria-label', 'Lejátszás');
    playBtn.setAttribute('title', 'Kattints a videó lejátszásához');
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    
    playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Show loading state
        playBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        playBtn.style.background = 'rgba(0, 212, 255, 0.7)';
        
        videoElement.play().then(() => {
            console.log('Mobile video started via play button');
            playBtn.style.display = 'none';
            
            if (fallbackElement) {
                fallbackElement.style.display = 'none';
            }
            
            videoElement.style.display = 'block';
            videoElement.style.opacity = '1';
            
        }).catch(error => {
            console.log('Mobile play button failed:', error);
            
            // Reset button
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
            playBtn.style.background = 'rgba(0, 212, 255, 0.9)';
            
            // Show fallback
            if (fallbackElement) {
                fallbackElement.style.display = 'block';
                videoElement.style.display = 'none';
            }
            
            // Show error message
            this.showVideoError('Nem sikerült lejátszani a videót. Próbáld újra!');
        });
    });
    
    hero.appendChild(playBtn);
}

// Enable video on user interaction (mobile)
enableVideoOnUserInteraction(videoElement, fallbackElement) {
    let interactionOccurred = false;
    
    const enableVideo = () => {
        if (!interactionOccurred) {
            interactionOccurred = true;
            console.log('User interaction detected, enabling video');
            
            // Load video
            videoElement.load();
            
            // Remove event listeners
            document.removeEventListener('touchstart', enableVideo);
            document.removeEventListener('click', enableVideo);
            document.removeEventListener('scroll', enableVideo);
        }
    };
    
    // Listen for user interactions
    document.addEventListener('touchstart', enableVideo, { once: true });
    document.addEventListener('click', enableVideo, { once: true });
    document.addEventListener('scroll', enableVideo, { once: true });
    
    // Timeout fallback
    setTimeout(() => {
        if (!interactionOccurred) {
            console.log('No user interaction, loading video anyway');
            videoElement.load();
        }
    }, 3000);
}

// Optimize for mobile network
optimizeForMobileNetwork(videoElement) {
    // Check network type
    if (navigator.connection) {
        const connection = navigator.connection;
        console.log('Network type:', connection.effectiveType);
        
        if (connection.saveData || connection.effectiveType === '2g' || connection.effectiveType === '3g') {
            // Slow connection - use low quality
            videoElement.setAttribute('preload', 'none');
            console.log('Slow network detected, optimizing video loading');
        }
    }
}

// Create desktop play button (fallback)
createDesktopPlayButton(videoElement) {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const playBtn = document.createElement('button');
    playBtn.className = 'video-play-btn';
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    
    playBtn.addEventListener('click', () => {
        videoElement.play().catch(console.error);
        playBtn.style.display = 'none';
    });
    
    hero.appendChild(playBtn);
}

// Lazy load with Intersection Observer
lazyLoadVideoWithObserver(videoElement, isMobile) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                console.log('Video is in viewport');
                
                if (!isMobile) {
                    // Try to play on desktop
                    videoElement.play().catch(e => {
                        console.log('Viewport autoplay failed:', e);
                    });
                }
                
                observer.unobserve(videoElement);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });
    
    observer.observe(videoElement);
}

// Show video loading indicator
showVideoLoading() {
    let loadingEl = document.querySelector('.video-loading');
    
    if (!loadingEl) {
        loadingEl = document.createElement('div');
        loadingEl.className = 'video-loading';
        loadingEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Videó betöltése...';
        
        const hero = document.querySelector('.hero');
        if (hero) hero.appendChild(loadingEl);
    }
    
    loadingEl.classList.add('active');
}

// Hide video loading indicator
hideVideoLoading() {
    const loadingEl = document.querySelector('.video-loading');
    if (loadingEl) {
        loadingEl.classList.remove('active');
        setTimeout(() => {
            loadingEl.remove();
        }, 500);
    }
}

// Show video error message
showVideoError(message = 'A videó betöltése nem sikerült.') {
    let errorEl = document.querySelector('.video-error');
    
    if (!errorEl) {
        errorEl = document.createElement('div');
        errorEl.className = 'video-error';
        
        const hero = document.querySelector('.hero');
        if (hero) hero.appendChild(errorEl);
    }
    
    errorEl.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${message}`;
    errorEl.classList.add('active');
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        errorEl.classList.remove('active');
        setTimeout(() => {
            if (errorEl.parentNode) {
                errorEl.remove();
            }
        }, 300);
    }, 5000);
}

// Resize handler for video optimization
initVideoResizeHandler() {
    let resizeTimeout;
    
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const video = document.getElementById('heroVideo');
            if (video) {
                // Reload video on orientation change
                if (window.innerWidth <= 768) {
                    video.classList.add('mobile-ready');
                } else {
                    video.classList.remove('mobile-ready');
                }
            }
        }, 250);
    });
}

// Call this in init() method

// Alacsonyabb minőségű mobil videó forrás hozzáadása
addMobileVideoSource(videoElement) {
    // Ha van mobil optimált videód, add hozzá:
    // const mobileSource = document.createElement('source');
    // mobileSource.src = 'hero-video-mobile.mp4';
    // mobileSource.type = 'video/mp4';
    // videoElement.appendChild(mobileSource);
    
    console.log('Mobil videó forrás hozzáadva (ha van)');
}

// Video play gomb létrehozása
createVideoPlayButton(videoElement, fallbackElement) {
    // Csak akkor, ha még nincs play gomb
    if (document.querySelector('.video-play-btn')) return;
    
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const playBtn = document.createElement('button');
    playBtn.className = 'video-play-btn';
    playBtn.setAttribute('aria-label', 'Videó lejátszása');
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    
    playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        videoElement.play().then(() => {
            playBtn.style.display = 'none';
            if (fallbackElement) fallbackElement.style.display = 'none';
            videoElement.style.opacity = '1';
        }).catch(error => {
            console.log('Video play failed:', error);
            // Ha a videó nem indul, mutassuk a fallback-ot
            videoElement.style.display = 'none';
            if (fallbackElement) fallbackElement.style.display = 'block';
        });
    });
    
    hero.appendChild(playBtn);
    
    // Stílus hozzáadása
    const style = document.createElement('style');
    style.textContent = `
        .video-play-btn {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 70px;
            height: 70px;
            background: rgba(0, 212, 255, 0.9);
            border: none;
            border-radius: 50%;
            color: #0A1929;
            font-size: 28px;
            cursor: pointer;
            z-index: 4;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            box-shadow: 0 5px 20px rgba(0, 212, 255, 0.4);
        }
        
        .video-play-btn:hover {
            background: rgba(0, 212, 255, 1);
            transform: translate(-50%, -50%) scale(1.1);
            box-shadow: 0 8px 25px rgba(0, 212, 255, 0.6);
        }
        
        @media (max-width: 768px) {
            .video-play-btn {
                width: 60px;
                height: 60px;
                font-size: 24px;
            }
        }
    `;
    document.head.appendChild(style);
}

// Touch handler a videóhoz
addVideoTouchHandler(videoElement) {
    // Első touch indítja a videót
    let videoStarted = false;
    
    const startVideoOnTouch = () => {
        if (!videoStarted) {
            videoStarted = true;
            videoElement.play().then(() => {
                console.log('Video started on touch');
                // Play gomb elrejtése
                const playBtn = document.querySelector('.video-play-btn');
                if (playBtn) playBtn.style.display = 'none';
            }).catch(error => {
                console.log('Touch play failed:', error);
                videoStarted = false;
            });
            
            // Esemény eltávolítása
            document.removeEventListener('touchstart', startVideoOnTouch);
            document.removeEventListener('click', startVideoOnTouch);
        }
    };
    
    // Touch és click események
    document.addEventListener('touchstart', startVideoOnTouch, { once: true });
    document.addEventListener('click', startVideoOnTouch, { once: true });
    
    // Hero section-re kattintva is indítható
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('click', (e) => {
            if (e.target === hero || e.target.classList.contains('video-overlay')) {
                videoElement.play().catch(console.error);
            }
        });
    }
}

// Lazy load a videóhoz
lazyLoadVideo(videoElement) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Videó látható - próbáljuk meg lejátszani
                const playPromise = videoElement.play();
                
                if (playPromise !== undefined) {
                    playPromise.catch(error => {
                        console.log('Autoplay blocked:', error);
                        // Play gomb megjelenítése
                        this.createVideoPlayButton(videoElement, document.querySelector('.video-fallback'));
                    });
                }
                
                observer.unobserve(videoElement);
            }
        });
    }, { threshold: 0.1 });
    
    observer.observe(videoElement);
}

    // Video play gomb létrehozása (ha az autoplay nem működik)
    createVideoPlayButton() {
        const hero = document.querySelector('.hero');
        const playBtn = document.createElement('button');
        playBtn.className = 'video-play-btn';
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        playBtn.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 80px;
            height: 80px;
            background: rgba(0, 212, 255, 0.8);
            border: none;
            border-radius: 50%;
            color: white;
            font-size: 32px;
            cursor: pointer;
            z-index: 4;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        `;
        
        playBtn.addEventListener('click', () => {
            const video = document.getElementById('heroVideo');
            video.play();
            playBtn.style.display = 'none';
        });
        
        playBtn.addEventListener('mouseenter', () => {
            playBtn.style.background = 'rgba(0, 212, 255, 1)';
            playBtn.style.transform = 'translate(-50%, -50%) scale(1.1)';
        });
        
        playBtn.addEventListener('mouseleave', () => {
            playBtn.style.background = 'rgba(0, 212, 255, 0.8)';
            playBtn.style.transform = 'translate(-50%, -50%) scale(1)';
        });
        
        hero.appendChild(playBtn);
    }
}

// Alkalmazás indítása
document.addEventListener('DOMContentLoaded', () => {
    new JakuzziThermoApp();
});

// További globális funkciók
window.addEventListener('load', () => {
    console.log('Oldal teljesen betöltve');
    
    // Preferált nyelv automatikus beállítása
    const browserLang = navigator.language.split('-')[0];
    if (browserLang === 'de' && !localStorage.getItem('jakuzziLang')) {
        localStorage.setItem('jakuzziLang', 'de');
        location.reload();
    }
});

// Resize eseménykezelő
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        console.log('Ablak átméretezve');
    }, 250);
});

// Mobilon tap események optimalizálása
if ('ontouchstart' in window) {
    document.documentElement.classList.add('touch-device');
    
    // Touch események optimalizálása
    document.querySelectorAll('.btn, .tab-btn, .lang-btn').forEach(el => {
        el.style.cursor = 'pointer';
    });
}