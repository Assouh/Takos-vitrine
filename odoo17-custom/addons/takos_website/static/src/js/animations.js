/* ============================================
   TAKOS AFRICA - JavaScript Animations
   ============================================ */

(function() {
    'use strict';

    // Attendre le chargement du DOM
    document.addEventListener('DOMContentLoaded', function() {

        // === SCROLL REVEAL ===
        initScrollReveal();

        // === COUNTER ANIMATION ===
        initCounters();

        // === MAGNETIC BUTTONS ===
        initMagneticButtons();

        // === PARALLAX EFFECT ===
        initParallax();

        // === STICKY HEADER ===
        initStickyHeader();

        // === NEWSLETTER FORM ===
        initNewsletterForm();

        // === SMOOTH SCROLL ===
        initSmoothScroll();

        // === PRELOADER ===
        hidePreloader();
    });

    // Scroll Reveal Animation
    function initScrollReveal() {
        const reveals = document.querySelectorAll('.scroll-reveal');

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -100px 0px'
        });

        reveals.forEach(reveal => {
            revealObserver.observe(reveal);
        });
    }

    // Counter Animation
    function initCounters() {
        const counters = document.querySelectorAll('.counter');
        let counterStarted = false;

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counterStarted) {
                    counterStarted = true;
                    counters.forEach(counter => {
                        animateCounter(counter);
                    });
                }
            });
        }, { threshold: 0.5 });

        if (counters.length > 0) {
            counterObserver.observe(counters[0]);
        }
    }

    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    }

    // Magnetic Button Effect
    function initMagneticButtons() {
        const magneticBtns = document.querySelectorAll('.magnetic-btn');

        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', function(e) {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.05)`;
            });

            btn.addEventListener('mouseleave', function() {
                btn.style.transform = 'translate(0, 0) scale(1)';
            });
        });
    }

    // Parallax Effect
    function initParallax() {
        const parallaxSections = document.querySelectorAll('.parallax-section');

        if (window.innerWidth > 768) {
            window.addEventListener('scroll', function() {
                const scrolled = window.pageYOffset;

                parallaxSections.forEach(section => {
                    const speed = 0.5;
                    section.style.backgroundPositionY = scrolled * speed + 'px';
                });
            });
        }
    }

    // Sticky Header with Scroll Effect
    function initStickyHeader() {
        const header = document.querySelector('.takos-header');

        if (header) {
            window.addEventListener('scroll', function() {
                if (window.pageYOffset > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
        }
    }

    // Newsletter Form Handler
    function initNewsletterForm() {
        const newsletterForm = document.getElementById('newsletterForm');

        if (newsletterForm) {
            newsletterForm.addEventListener('submit', async function(e) {
                e.preventDefault();

                const emailInput = this.querySelector('input[name="email"]');
                const email = emailInput.value;
                const submitBtn = this.querySelector('button[type="submit"]');

                // Disable button
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="spinner"></span>';

                try {
                    const response = await fetch('/newsletter/subscribe', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            jsonrpc: '2.0',
                            method: 'call',
                            params: { email: email }
                        })
                    });

                    const data = await response.json();

                    if (data.result && data.result.success) {
                        showNotification('Merci ! Vous êtes inscrit à notre newsletter.', 'success');
                        emailInput.value = '';
                    } else {
                        showNotification('Une erreur est survenue. Veuillez réessayer.', 'error');
                    }
                } catch (error) {
                    showNotification('Une erreur est survenue. Veuillez réessayer.', 'error');
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fa fa-paper-plane"></i>';
                }
            });
        }
    }

    // Smooth Scroll
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;

                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Show Notification
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type === 'success' ? 'success' : 'danger'} position-fixed`;
        notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        notification.innerHTML = `
            <div class="d-flex align-items-center">
                <i class="fa fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} me-2"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(notification);

        // Animation d'entrée
        setTimeout(() => {
            notification.style.opacity = '1';
        }, 10);

        // Suppression après 5 secondes
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    // Hide Preloader
    function hidePreloader() {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                setTimeout(() => preloader.remove(), 500);
            }, 500);
        }
    }

    // Glow Card Effect on Mouse Move
    document.addEventListener('mousemove', function(e) {
        const cards = document.querySelectorAll('.glow-card');

        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
                card.style.setProperty('--mouse-x', x + 'px');
                card.style.setProperty('--mouse-y', y + 'px');
            }
        });
    });

    // Contact Form Validation
    const contactForms = document.querySelectorAll('.contact-form');
    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const inputs = form.querySelectorAll('[required]');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('is-invalid');
                } else {
                    input.classList.remove('is-invalid');
                }
            });

            if (!isValid) {
                e.preventDefault();
                showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
            }
        });
    });

    // Lazy Loading Images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Mobile Menu Close on Link Click
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });

})();