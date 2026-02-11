// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ==========================================
// MOBILE MENU TOGGLE
// ==========================================
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileNavItems = document.querySelectorAll('.mobile-nav-item, .mobile-nav-cta');

if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        
        if (mobileMenu.classList.contains('active')) {
            // Show menu first
            mobileMenu.style.display = 'flex';
            // Ensure menu items are visible
            mobileNavItems.forEach(item => {
                gsap.set(item, { opacity: 1, visibility: 'visible', display: 'block' });
            });
            // Then animate
            gsap.fromTo(mobileMenu, 
                { opacity: 0 },
                { opacity: 1, duration: 0.3, ease: 'power2.out' }
            );
            gsap.from(mobileNavItems, {
                opacity: 0,
                y: 20,
                stagger: 0.1,
                duration: 0.5,
                ease: 'power3.out',
                delay: 0.2
            });
            document.body.style.overflow = 'hidden';
        } else {
            gsap.to(mobileMenu, {
                opacity: 0,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => {
                    mobileMenu.classList.remove('active');
                    mobileMenu.style.display = 'none';
                }
            });
            document.body.style.overflow = '';
        }
    });
    
    // Close menu when clicking nav items
    mobileNavItems.forEach(item => {
        item.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            gsap.to(mobileMenu, {
                opacity: 0,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => {
                    mobileMenu.classList.remove('active');
                    mobileMenu.style.display = 'none';
                    document.body.style.overflow = '';
                }
            });
        });
    });
    
    // Close menu on outside click
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
            mobileMenuToggle.classList.remove('active');
            gsap.to(mobileMenu, {
                opacity: 0,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => {
                    mobileMenu.classList.remove('active');
                    mobileMenu.style.display = 'none';
                    document.body.style.overflow = '';
                }
            });
        }
    });
}

// ==========================================
// CUSTOM CURSOR WITH MAGNETIC EFFECT
// ==========================================
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
        ease: 'power2.out'
    });
});

// Smooth follower animation
gsap.ticker.add(() => {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    
    gsap.set(cursorFollower, {
        x: followerX,
        y: followerY
    });
});

// Enhanced cursor interactions
document.querySelectorAll('a, button, .nav-item, .product-btn, .nav-cta, .cta-button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        gsap.to(cursor, { 
            scale: 2.5, 
            background: 'rgba(212, 175, 55, 0.8)',
            duration: 0.3,
            ease: 'back.out(2)'
        });
        gsap.to(cursorFollower, { 
            scale: 1.8, 
            borderWidth: '2px',
            duration: 0.3,
            ease: 'back.out(2)'
        });
    });
    
    el.addEventListener('mouseleave', () => {
        gsap.to(cursor, { 
            scale: 1, 
            background: '#d4af37',
            duration: 0.3,
            ease: 'power2.out'
        });
        gsap.to(cursorFollower, { 
            scale: 1,
            borderWidth: '1px',
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// ==========================================
// ULTRA PREMIUM PRELOADER
// ==========================================
window.addEventListener('load', () => {
    const loaderProgress = document.querySelector('.loader-progress');
    const loaderPercentage = document.querySelector('.loader-percentage');
    const preloader = document.querySelector('.preloader');
    const logoCircle = document.querySelector('.logo-circle');
    const logoCircleInner = document.querySelector('.logo-circle-inner');
    const logoHand1 = document.querySelector('.logo-hand-1');
    const logoHand2 = document.querySelector('.logo-hand-2');
    
    // Animate logo circles
    gsap.fromTo(logoCircle, 
        { strokeDasharray: 0, strokeDashoffset: 0, opacity: 0 },
        { 
            strokeDasharray: 502,
            strokeDashoffset: 502,
            opacity: 1,
            duration: 2,
            ease: 'power2.inOut'
        }
    );
    
    gsap.fromTo(logoCircleInner, 
        { strokeDasharray: 0, strokeDashoffset: 0, opacity: 0, scale: 0.5 },
        { 
            strokeDasharray: 377,
            strokeDashoffset: -377,
            opacity: 1,
            scale: 1,
            duration: 2,
            ease: 'power2.inOut',
            delay: 0.3
        }
    );
    
    // Animate clock hands
    gsap.to(logoHand1, {
        rotation: 360,
        duration: 2,
        ease: 'power2.inOut',
        transformOrigin: '100px 100px'
    });
    
    gsap.to(logoHand2, {
        rotation: 720,
        duration: 2,
        ease: 'power2.inOut',
        transformOrigin: '100px 100px'
    });
    
    // Progress animation with realistic loading
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
        }
        
        gsap.to(loaderProgress, {
            width: progress + '%',
            duration: 0.3,
            ease: 'power2.out'
        });
        
        loaderPercentage.textContent = Math.round(progress) + '%';
        
    }, 100);
    
    // Exit animation after loading complete
    setTimeout(() => {
        const tl = gsap.timeline();
        
        tl.to(loaderPercentage, {
            opacity: 0,
            y: -20,
            duration: 0.5
        })
        .to(loaderProgress, {
            scaleX: 0,
            transformOrigin: 'right',
            duration: 0.5
        }, '-=0.3')
        .to('.logo-svg', {
            scale: 0.5,
            opacity: 0,
            duration: 0.5
        }, '-=0.3')
        .to('.preloader-text', {
            opacity: 0,
            y: 30,
            duration: 0.5
        }, '-=0.5')
        .to(preloader, {
            opacity: 0,
            duration: 0.8,
            ease: 'power2.inOut',
            onComplete: () => {
                preloader.style.display = 'none';
                initializeAnimations();
            }
        }, '-=0.2');
        
    }, 3000);
});

// ==========================================
// INITIALIZE ALL ANIMATIONS
// ==========================================
function initializeAnimations() {
    heroAnimation();
    navbar3DEffect();
    watch3DAnimation();
    statementReveal();
    horizontalProductScroll();
    splitScreenReveal();
    floatingCardsAnimation();
    testimonialsCarousel();
    ctaAnimation();
    smoothScrolling();
    createParticles();
}

// ==========================================
// HERO ANIMATION WITH STAGGER
// ==========================================
function heroAnimation() {
    const tl = gsap.timeline();
    
    tl.from('.hero-label', {
        opacity: 0,
        y: 50,
        scale: 0.8,
        duration: 1,
        ease: 'back.out(1.7)'
    })
    .from('.title-word', {
        y: 200,
        opacity: 0,
        rotationX: -90,
        duration: 1.5,
        stagger: 0.3,
        ease: 'power4.out'
    }, '-=0.5')
    .from('.hero-description', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.8')
    .from('.scroll-down', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.6');
    
    // Parallax background
    gsap.to('.hero-bg', {
        yPercent: 50,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });
    
    // Grid animation
    gsap.to('.hero-grid', {
        opacity: 0.2,
        scale: 1.5,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });
}

// ==========================================
// NAVBAR 3D EFFECT
// ==========================================
function navbar3DEffect() {
    const navbar = document.querySelector('.navbar');
    
    ScrollTrigger.create({
        start: 'top -100',
        onEnter: () => {
            gsap.to(navbar, {
                y: 0,
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
                duration: 0.3
            });
            navbar.classList.add('scrolled');
        },
        onLeaveBack: () => {
            gsap.to(navbar, {
                y: 0,
                boxShadow: 'none',
                duration: 0.3
            });
            navbar.classList.remove('scrolled');
        }
    });
    
    // Navbar items animation
    gsap.from('.nav-item', {
        opacity: 0,
        y: -30,
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.7)',
        delay: 3.5
    });
    
    gsap.from('.nav-logo, .nav-cta', {
        opacity: 0,
        scale: 0.8,
        duration: 1,
        ease: 'back.out(1.7)',
        delay: 3.5
    });
}

// ==========================================
// 3D WATCH ANIMATION
// ==========================================
function watch3DAnimation() {
    const watch3D = document.querySelector('.watch-3d');
    
    // Initial entrance with dramatic effect
    gsap.from(watch3D, {
        scale: 0,
        opacity: 0,
        rotationY: -180,
        duration: 2,
        ease: 'back.out(1.7)',
        delay: 1
    });
    
    // Parallax on scroll with rotation
    gsap.to(watch3D, {
        y: 400,
        opacity: 0,
        scale: 0.5,
        rotationY: 360,
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5
        }
    });
    
    // Advanced 3D mouse move effect with magnetic attraction
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    
    document.addEventListener('mousemove', (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 30;
        targetY = (e.clientY / window.innerHeight - 0.5) * 30;
    });
    
    gsap.ticker.add(() => {
        currentX += (targetX - currentX) * 0.05;
        currentY += (targetY - currentY) * 0.05;
        
        gsap.set(watch3D, {
            rotationY: currentX,
            rotationX: -currentY,
            transformPerspective: 1000
        });
    });
    
    // Floating animation
    gsap.to(watch3D, {
        y: '+=20',
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
}

// ==========================================
// CREATE PARTICLES
// ==========================================
function createParticles() {
    const heroParticles = document.querySelector('.watch-3d .particles');
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 3 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = '#d4af37';
        particle.style.borderRadius = '50%';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.pointerEvents = 'none';
        
        heroParticles.appendChild(particle);
        
        gsap.to(particle, {
            y: Math.random() * 200 - 100,
            x: Math.random() * 200 - 100,
            opacity: 0,
            duration: Math.random() * 3 + 2,
            repeat: -1,
            ease: 'power1.inOut'
        });
    }
    
    // Add particles to watch containers
    document.querySelectorAll('.watch-particles').forEach(container => {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = Math.random() * 2 + 1 + 'px';
            particle.style.height = particle.style.width;
            particle.style.background = '#d4af37';
            particle.style.borderRadius = '50%';
            particle.style.opacity = Math.random() * 0.6 + 0.2;
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.filter = 'blur(1px)';
            particle.style.pointerEvents = 'none';
            
            container.appendChild(particle);
            
            gsap.to(particle, {
                y: Math.random() * 100 - 50,
                x: Math.random() * 100 - 50,
                scale: Math.random() * 2,
                opacity: 0,
                duration: Math.random() * 4 + 3,
                repeat: -1,
                ease: 'sine.inOut'
            });
        }
    });
}

// ==========================================
// STATEMENT REVEAL
// ==========================================
function statementReveal() {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.statement-section',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        }
    });
    
    tl.from('.statement-title', {
        opacity: 0,
        y: 100,
        scale: 0.8,
        duration: 1.5,
        ease: 'power4.out'
    })
    .from('.statement-text', {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: 'power3.out'
    }, '-=0.8');
}

// ==========================================
// HORIZONTAL PRODUCT SCROLL WITH ENHANCED ANIMATIONS
// ==========================================
function horizontalProductScroll() {
    const productsWrapper = document.querySelector('.products-wrapper');
    const productSlides = gsap.utils.toArray('.product-slide');
    const isMobile = window.innerWidth <= 768;
    
    // Only apply horizontal scroll on desktop
    if (!isMobile) {
        // Horizontal scroll
        gsap.to(productsWrapper, {
            x: () => -(productsWrapper.scrollWidth - window.innerWidth),
            ease: 'none',
            scrollTrigger: {
                trigger: '.products-horizontal',
                start: 'top top',
                end: () => '+=' + productsWrapper.scrollWidth,
                scrub: 1,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true
            }
        });
    } else {
        // On mobile, remove horizontal scroll and let it flow naturally
        // Reset any transforms that might have been applied
        gsap.set(productsWrapper, { x: 0 });
        
        ScrollTrigger.create({
            trigger: '.products-horizontal',
            start: 'top top',
            onEnter: () => {
                // Just trigger animations, no pinning
            }
        });
    }
    
    // Animate each product with enhanced effects
    productSlides.forEach((slide, i) => {
        const content = slide.querySelector('.product-content');
        const watchContainer = slide.querySelector('.watch-container');
        const productNumber = slide.querySelector('.product-number');
        const productName = slide.querySelector('.product-name');
        const productDesc = slide.querySelector('.product-desc');
        const productPrice = slide.querySelector('.product-price');
        const productBtn = slide.querySelector('.product-btn');
        
        const isMobile = window.innerWidth <= 768;
        const scrollTriggerConfig = isMobile ? {
            trigger: slide,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        } : {
            trigger: slide,
            containerAnimation: gsap.getProperty(productsWrapper, 'x'),
            start: 'left 80%',
            end: 'left 20%',
            toggleActions: 'play none none reverse'
        };
        
        const tl = gsap.timeline({
            scrollTrigger: scrollTriggerConfig
        });
        
        tl.from(productNumber, {
            opacity: 0,
            x: -100,
            scale: 0.5,
            duration: 1,
            ease: 'back.out(1.7)'
        })
        .from(productName, {
            opacity: 0,
            x: -100,
            duration: 1,
            ease: 'power3.out'
        }, '-=0.7')
        .from([productDesc, productPrice], {
            opacity: 0,
            x: -50,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out'
        }, '-=0.6')
        .from(productBtn, {
            opacity: 0,
            scale: 0,
            duration: 0.8,
            ease: 'back.out(1.7)'
        }, '-=0.4');
        
        // Watch entrance animation
        const watchScrollTrigger = isMobile ? {
            trigger: slide,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        } : {
            trigger: slide,
            containerAnimation: gsap.getProperty(productsWrapper, 'x'),
            start: 'left 70%',
            toggleActions: 'play none none reverse'
        };
        
        gsap.from(watchContainer, {
            scrollTrigger: watchScrollTrigger,
            opacity: 0,
            scale: 0.3,
            rotation: 180,
            duration: 1.5,
            ease: 'back.out(1.7)'
        });
    });
    
    // Enhanced 3D tilt and glow effect on watch containers
    const watchContainers = document.querySelectorAll('.watch-container');
    watchContainers.forEach(container => {
        const parent = container.closest('.product-slide');
        const watchSvg = container.querySelector('.watch-svg');
        const glow = container.querySelector('.watch-bg-glow');
        
        let targetRotateX = 0, targetRotateY = 0;
        let currentRotateX = 0, currentRotateY = 0;
        
        parent.addEventListener('mousemove', (e) => {
            const rect = parent.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            targetRotateX = (y - centerY) / 20;
            targetRotateY = (centerX - x) / 20;
            
            // Glow follows mouse
            const glowX = (x - centerX) / 10;
            const glowY = (y - centerY) / 10;
            
            gsap.to(glow, {
                x: glowX,
                y: glowY,
                scale: 1.2,
                duration: 0.6,
                ease: 'power2.out'
            });
        });
        
        // Smooth rotation animation
        gsap.ticker.add(() => {
            currentRotateX += (targetRotateX - currentRotateX) * 0.1;
            currentRotateY += (targetRotateY - currentRotateY) * 0.1;
            
            gsap.set(watchSvg, {
                rotationX: currentRotateX,
                rotationY: currentRotateY,
                transformPerspective: 1000
            });
        });
        
        parent.addEventListener('mouseleave', () => {
            targetRotateX = 0;
            targetRotateY = 0;
            
            gsap.to(glow, {
                x: 0,
                y: 0,
                scale: 1,
                duration: 1,
                ease: 'elastic.out(1, 0.5)'
            });
        });
    });
}

// ==========================================
// SPLIT SCREEN REVEAL
// ==========================================
function splitScreenReveal() {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.split-reveal',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    });
    
    tl.from('.mechanism-container', {
        x: -200,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out'
    })
    .from('.split-content', {
        x: 200,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out'
    }, '-=1.2');
    
    // Animate mechanism SVG elements with cascade effect
    gsap.from('.mechanism-svg circle, .mechanism-svg line, .mechanism-svg path, .mechanism-svg rect, .mechanism-svg g', {
        scrollTrigger: {
            trigger: '.split-reveal',
            start: 'top 60%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        scale: 0,
        rotation: Math.random() * 360,
        duration: 1.5,
        stagger: {
            amount: 1,
            from: 'random'
        },
        ease: 'back.out(1.7)'
    });
    
    // Animate stats counter with easing - Count from 0 to target
    const statNums = document.querySelectorAll('.stat-num');
    statNums.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        
        // Ensure it starts at 0
        stat.textContent = '0';
        
        ScrollTrigger.create({
            trigger: stat,
            start: 'top 80%',
            once: true,  // Play only once
            onEnter: () => {
                // Count up animation
                gsap.to(stat, {
                    textContent: target,
                    duration: 2.5,
                    ease: 'power2.out',
                    snap: { textContent: 1 },
                    onUpdate: function() {
                        stat.textContent = Math.ceil(this.targets()[0].textContent);
                    }
                });
                
                // Scale animation
                gsap.fromTo(stat, 
                    { scale: 0.8 },
                    {
                        scale: 1,
                        duration: 1,
                        ease: 'back.out(2)'
                    }
                );
            }
        });
    });
}

// ==========================================
// FLOATING CARDS ANIMATION
// ==========================================
function floatingCardsAnimation() {
    const cards = gsap.utils.toArray('.float-card');
    const floatingCardsSection = document.querySelector('.floating-cards');
    
    // Ensure all cards are visible by default
    cards.forEach(card => {
        gsap.set(card, { opacity: 1, visibility: 'visible', y: 0 });
        const icon = card.querySelector('.card-icon');
        const title = card.querySelector('.card-title');
        const text = card.querySelector('.card-text');
        if (icon) gsap.set(icon, { opacity: 1, scale: 1 });
        if (title) gsap.set(title, { opacity: 1, y: 0 });
        if (text) gsap.set(text, { opacity: 1, y: 0 });
    });
    
    // Professional heading animation - clean and fast
    const heading = document.querySelector('.floating-cards .section-heading');
    if (heading) {
        gsap.set(heading, { opacity: 1, visibility: 'visible', y: 0 });
        gsap.from(heading, {
            scrollTrigger: {
                trigger: floatingCardsSection,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: 'power2.out',
            immediateRender: false
        });
    }
    
    // Fast, staggered card animations with impressive effects
    cards.forEach((card, i) => {
        const icon = card.querySelector('.card-icon');
        const title = card.querySelector('.card-title');
        const text = card.querySelector('.card-text');
        
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            immediateRender: false
        });
        
        // Professional card entrance - clean and smooth
        tl.from(card, {
            opacity: 0,
            y: 40,
            duration: 0.6,
            ease: 'power2.out'
        })
        // Icon - professional fade and scale
        .from(icon, {
            opacity: 0,
            scale: 0.8,
            duration: 0.5,
            ease: 'power2.out'
        }, '-=0.4')
        // Title - smooth fade in
        .from(title, {
            opacity: 0,
            y: 15,
            duration: 0.4,
            ease: 'power2.out'
        }, '-=0.3')
        // Text - clean fade in
        .from(text, {
            opacity: 0,
            y: 10,
            duration: 0.4,
            ease: 'power2.out'
        }, '-=0.3');
        
        // Clean, smooth hover effect - no complex 3D
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                scale: 1.02,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        // Professional hover-only effect - clean and simple
        // No floating, no scroll-based animations - just smooth hover
    });
}

// ==========================================
// TESTIMONIALS CAROUSEL
// ==========================================
function testimonialsCarousel() {
    const testimonials = gsap.utils.toArray('.testimonial');
    let currentIndex = 0;
    
    gsap.from('.testimonials .section-heading', {
        scrollTrigger: {
            trigger: '.testimonials',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 50,
        scale: 0.8,
        duration: 1,
        ease: 'back.out(1.7)'
    });
    
    testimonials.forEach((testimonial, i) => {
        if (i !== 0) {
            gsap.set(testimonial, { opacity: 0, display: 'none', x: 100 });
        } else {
            gsap.from(testimonial, {
                scrollTrigger: {
                    trigger: '.testimonials',
                    start: 'top 60%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                scale: 0.8,
                duration: 1,
                ease: 'back.out(1.7)'
            });
        }
    });
    
    // Auto-rotate testimonials with smooth transitions
    setInterval(() => {
        const current = testimonials[currentIndex];
        const next = testimonials[(currentIndex + 1) % testimonials.length];
        
        gsap.to(current, {
            opacity: 0,
            x: -100,
            scale: 0.8,
            duration: 0.6,
            ease: 'power2.in',
            onComplete: () => {
                current.style.display = 'none';
            }
        });
        
        currentIndex = (currentIndex + 1) % testimonials.length;
        
        next.style.display = 'block';
        gsap.fromTo(next, 
            { opacity: 0, x: 100, scale: 0.8 },
            { opacity: 1, x: 0, scale: 1, duration: 0.6, ease: 'power2.out' }
        );
    }, 5000);
}

// ==========================================
// CTA ANIMATION
// ==========================================
function ctaAnimation() {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.cta-section',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        }
    });
    
    tl.from('.cta-title', {
        opacity: 0,
        scale: 0.5,
        rotationY: -180,
        duration: 1.5,
        ease: 'back.out(1.7)'
    })
    .from('.cta-text', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.8')
    .from('.cta-button', {
        opacity: 0,
        scale: 0,
        rotation: 360,
        duration: 1,
        ease: 'back.out(1.7)'
    }, '-=0.6');
    
    // Advanced magnetic button effect
    const ctaButton = document.querySelector('.cta-button');
    let buttonTargetX = 0, buttonTargetY = 0;
    let buttonCurrentX = 0, buttonCurrentY = 0;
    
    ctaButton.addEventListener('mouseleave', () => {
        gsap.to(ctaButton, {
            x: 0,
            y: 0,
            duration: 1.2,
            ease: 'elastic.out(1, 0.3)'
        });
        buttonTargetX = 0;
        buttonTargetY = 0;
    });
    
    // Button hover scale effect
    ctaButton.addEventListener('mouseenter', () => {
        gsap.to(ctaButton, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    ctaButton.addEventListener('mouseleave', () => {
        gsap.to(ctaButton, {
            scale: 1,
            duration: 0.5,
            ease: 'elastic.out(1, 0.5)'
        });
    });
}

// ==========================================
// SMOOTH SCROLLING
// ==========================================
function smoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                gsap.to(window, {
                    scrollTo: {
                        y: target,
                        offsetY: 100
                    },
                    duration: 1.5,
                    ease: 'power4.inOut'
                });
            }
        });
    });
}

// ==========================================
// SCROLL ARROW ANIMATION
// ==========================================
gsap.to('.scroll-arrow', {
    scaleY: 0,
    transformOrigin: 'top',
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut'
});

// Fade out scroll arrow on scroll
ScrollTrigger.create({
    start: 'top -50',
    onEnter: () => {
        gsap.to('.scroll-down', {
            opacity: 0,
            y: 20,
            duration: 0.5
        });
    },
    onLeaveBack: () => {
        gsap.to('.scroll-down', {
            opacity: 1,
            y: 0,
            duration: 0.5
        });
    }
});

// ==========================================
// ENHANCED PRODUCT BUTTON INTERACTIONS
// ==========================================
document.querySelectorAll('.product-btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        gsap.to(this, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    btn.addEventListener('mouseleave', function() {
        gsap.to(this, {
            scale: 1,
            duration: 0.5,
            ease: 'elastic.out(1, 0.5)'
        });
    });
    
    btn.addEventListener('click', function() {
        gsap.fromTo(this, 
            { scale: 1.05 },
            { 
                scale: 0.95, 
                duration: 0.1,
                yoyo: true,
                repeat: 1,
                ease: 'power2.inOut'
            }
        );
    });
});

// ==========================================
// FOOTER REVEAL
// ==========================================
gsap.from('.footer-logo', {
    scrollTrigger: {
        trigger: '.footer',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    scale: 0.5,
    rotation: -180,
    duration: 1.5,
    ease: 'back.out(1.7)'
});

gsap.from('.footer-links a', {
    scrollTrigger: {
        trigger: '.footer',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 30,
    stagger: 0.1,
    duration: 0.8,
    ease: 'power3.out'
});

gsap.from('.footer-copy', {
    scrollTrigger: {
        trigger: '.footer',
        start: 'top 70%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 20,
    duration: 0.8,
    delay: 0.5,
    ease: 'power2.out'
});

// ==========================================
// WATCH SVG GLOW ENHANCEMENT
// ==========================================
document.querySelectorAll('.watch-svg').forEach(watchSvg => {
    const parent = watchSvg.closest('.product-slide');
    
    parent.addEventListener('mouseenter', () => {
        gsap.to(watchSvg, {
            filter: 'drop-shadow(0 30px 80px rgba(212, 175, 55, 0.8))',
            duration: 0.5,
            ease: 'power2.out'
        });
    });
    
    parent.addEventListener('mouseleave', () => {
        gsap.to(watchSvg, {
            filter: 'drop-shadow(0 20px 60px rgba(0, 0, 0, 0.6))',
            duration: 0.5,
            ease: 'power2.out'
        });
    });
});

// ==========================================
// MECHANISM GEARS INTERACTION
// ==========================================
ScrollTrigger.create({
    trigger: '.mechanism-svg',
    start: 'top center',
    end: 'bottom center',
    onEnter: () => {
        gsap.to('.gear-1', {
            rotation: 360,
            duration: 8,
            repeat: -1,
            ease: 'none',
            transformOrigin: '200px 450px'
        });
        
        gsap.to('.gear-2', {
            rotation: -360,
            duration: 8,
            repeat: -1,
            ease: 'none',
            transformOrigin: '400px 450px'
        });
        
        gsap.to('.escape-wheel', {
            rotation: 360,
            duration: 3,
            repeat: -1,
            ease: 'none',
            transformOrigin: '300px 200px'
        });
    }
});

// ==========================================
// JEWEL SPARKLE EFFECT
// ==========================================
gsap.utils.toArray('.mechanism-svg circle[fill="#dc2626"]').forEach((jewel, i) => {
    gsap.to(jewel, {
        opacity: 1,
        scale: 1.3,
        transformOrigin: 'center',
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.3
    });
});

// ==========================================
// NAV CTA PULSE EFFECT
// ==========================================
gsap.to('.nav-cta', {
    boxShadow: '0 0 30px rgba(212, 175, 55, 0.6)',
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// ==========================================
// PRODUCT NUMBER PARALLAX
// ==========================================
document.querySelectorAll('.product-number').forEach(number => {
    gsap.to(number, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
            trigger: number,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
        }
    });
});

// ==========================================
// HERO LABEL ANIMATION LOOP
// ==========================================
gsap.to('.hero-label', {
    scale: 1.05,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// ==========================================
// CARD ICON FLOAT ANIMATION
// ==========================================
document.querySelectorAll('.card-icon').forEach((icon, i) => {
    gsap.to(icon, {
        y: -10,
        duration: 2 + (i * 0.3),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.2
    });
});

// ==========================================
// BACKGROUND GRADIENT ANIMATION
// ==========================================
gsap.to('.cta-section::before', {
    x: '100%',
    y: '100%',
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// ==========================================
// REFRESH ON RESIZE
// ==========================================
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768 && mobileMenu && mobileMenu.classList.contains('active')) {
            mobileMenuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    }, 250);
});

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================
// Disable animations on low-end devices
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (prefersReducedMotion.matches) {
    gsap.globalTimeline.timeScale(0);
}

// ==========================================
// EASTER EGG: KONAMI CODE
// ==========================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Activate ultra mode - everything spins!
        gsap.to('.watch-svg', {
            rotation: 720,
            duration: 2,
            ease: 'power2.inOut'
        });
        
        gsap.to('.hero-title', {
            rotation: 360,
            scale: 1.2,
            duration: 1,
            ease: 'back.out(1.7)'
        });
        
        // Create gold explosion
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '10px';
            particle.style.height = '10px';
            particle.style.background = '#d4af37';
            particle.style.borderRadius = '50%';
            particle.style.left = '50%';
            particle.style.top = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '99999';
            document.body.appendChild(particle);
            
            gsap.to(particle, {
                x: (Math.random() - 0.5) * 1000,
                y: (Math.random() - 0.5) * 1000,
                opacity: 0,
                duration: 2,
                ease: 'power2.out',
                onComplete: () => particle.remove()
            });
        }
        
        konamiCode = [];
    }
});

// ==========================================
// CONSOLE MESSAGE FOR DEVELOPERS
// ==========================================
console.log('%c🌟 LUXE NOIR - Premium Watch Collection 🌟', 'font-size: 20px; font-weight: bold; color: #d4af37; text-shadow: 0 0 10px #d4af37;');
console.log('%cBuilt with GSAP 3.12.5 | Crafted with precision', 'font-size: 12px; color: #a0a0a0;');
console.log('%cTry the Konami Code for a surprise! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA', 'font-size: 11px; color: #d4af37; font-style: italic;');

// ==========================================
// SMOOTH SCROLL VELOCITY TRACKING
// ==========================================
let velocity = 0;
let lastScrollY = window.scrollY;

gsap.ticker.add(() => {
    const currentScrollY = window.scrollY;
    velocity = currentScrollY - lastScrollY;
    lastScrollY = currentScrollY;
    
    // Apply velocity-based effects to watches
    document.querySelectorAll('.watch-svg').forEach(watch => {
        if (Math.abs(velocity) > 5) {
            gsap.to(watch, {
                rotationZ: velocity * 0.5,
                duration: 0.5,
                ease: 'power2.out'
            });
        }
    });
});

// ==========================================
// LOADING COMPLETE
// ==========================================
console.log('%c✓ All animations initialized successfully', 'color: #34d399; font-weight: bold;');

    
    