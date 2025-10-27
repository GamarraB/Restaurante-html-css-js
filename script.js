 // Mobile menu toggle
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');

        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });

        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offset = 80;
                    const targetPosition = target.offsetTop - offset;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Form submission
        document.getElementById('reservationForm').addEventListener('submit', (e) => {
            e.preventDefault();
            alert('¡Gracias por tu reserva! Te contactaremos pronto para confirmar los detalles.');
            e.target.reset();
        });

        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '0';
                    entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.menu-item, .gallery-item, .info-item, .stat-item, .feature-item').forEach(el => {
            observer.observe(el);
        });

        // Order button functionality
        document.querySelectorAll('.menu-order').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemName = e.target.closest('.menu-item').querySelector('h3').textContent;
                alert(`${itemName} agregado al carrito. ¡Próximamente disponible el sistema de pedidos online!`);
            });
        });

        // Newsletter subscription
        document.querySelector('.newsletter-input button').addEventListener('click', () => {
            const emailInput = document.querySelector('.newsletter-input input');
            if (emailInput.value) {
                alert('¡Gracias por suscribirte! Recibirás nuestras novedades pronto.');
                emailInput.value = '';
            }
        });

        // Parallax effect on hero
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroImage = document.querySelector('.hero-image');
            if (heroImage && scrolled < window.innerHeight) {
                heroImage.style.transform = `translateY(${scrolled * 0.2}px)`;
            }
        });