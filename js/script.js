// ==================== MOBILE MENU ==================== 
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Hamburger menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // ==================== COUNTER ANIMATION ====================
    const counters = document.querySelectorAll('.counter-number');
    let counterStarted = false;

    function startCounter() {
        if (counterStarted) return;
        counterStarted = true;

        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            let current = 0;
            const increment = Math.ceil(target / 50);
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    counter.textContent = current;
                }
            }, 30);
        });
    }

    // Start counter when section is in view
    const counterSection = document.querySelector('.projects-counter');
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounter();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (counterSection) {
        observer.observe(counterSection);
    }

    // ==================== SCROLL ANIMATIONS ====================
    function revealElements() {
        const elements = document.querySelectorAll('.mission-card, .service-card, .team-card, .portfolio-item, .info-card');
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            if (elementPosition < screenPosition) {
                element.classList.add('scroll-animate');
            }
        });
    }

    window.addEventListener('scroll', revealElements);
    revealElements(); // Check on load

    // ==================== FORM SUBMISSION ==================== 
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const subject = this.querySelectorAll('input[type="text"]')[1]?.value || '';
            const message = this.querySelector('textarea').value;
            
            // WhatsApp message
            const whatsappNumber = '+923141723303';
            const whatsappMessage = `Hello Build Flow,\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`;
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
            
            // Email mailto
            const emailSubject = `New Contact Form Submission: ${subject}`;
            const emailBody = `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`;
            const emailUrl = `mailto:amarsami513king@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
            
            // Show confirmation and options
            const userChoice = confirm('Choose how to send:\nOK = WhatsApp\nCancel = Email');
            
            if (userChoice) {
                window.open(whatsappUrl, '_blank');
            } else {
                window.location.href = emailUrl;
            }
            
            // Reset form
            this.reset();
        });
    }

    // ==================== SMOOTH SCROLL OFFSET ==================== 
    const navHeight = document.querySelector('.navbar').offsetHeight;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        document.documentElement.style.setProperty('--scroll', currentScroll + 'px');
    });

    // ==================== ADD GLOW EFFECT ON SCROLL ====================
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.1)';
        }
    });

    // ==================== PARALLAX EFFECT ====================
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrollPosition = window.pageYOffset;
            if (scrollPosition < window.innerHeight) {
                heroSection.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
            }
        });
    }

    // ==================== TEXT HOVER EFFECTS ====================
    const navLinks2 = document.querySelectorAll('.nav-link');
    navLinks2.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.color = '#FF6B6B';
        });
        link.addEventListener('mouseleave', function() {
            this.style.color = '#1a1a2e';
        });
    });

    // ==================== BUTTON RIPPLE EFFECT ====================
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // ==================== ACTIVE NAV LINK ==================== 
    const navItems = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.style.color = '#FF6B6B';
                item.style.fontWeight = '700';
            } else {
                item.style.color = '#1a1a2e';
                item.style.fontWeight = '500';
            }
        });
    });

    // ==================== TYPING ANIMATION (Optional) ====================
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // ==================== LAZY LOAD IMAGES ====================
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        images.forEach(img => imageObserver.observe(img));
    }

    // ==================== ADD RIPPLE CSS ====================
    const style = document.createElement('style');
    style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }

        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // ==================== DYNAMIC STATS ANIMATION ====================
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.textContent = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // ==================== PRELOAD IMAGES ====================
    const portfolioImages = document.querySelectorAll('.portfolio-image img');
    portfolioImages.forEach(img => {
        const image = new Image();
        image.src = img.src;
    });
});

// ==================== PAGE LOAD ANIMATION ====================
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.animation = 'fadeIn 0.8s ease-out';
    }
});

// ==================== PERFORMANCE: THROTTLE SCROLL ====================
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

window.addEventListener('scroll', throttle(function() {
    // Scroll animations here
}, 50));

// ==================== ACCESSIBILITY: FOCUS STYLES ====================
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a, button, input, textarea');
    links.forEach(link => {
        link.addEventListener('focus', function() {
            this.style.outline = '2px solid #FF6B6B';
            this.style.outlineOffset = '2px';
        });
        link.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
});
