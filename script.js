// ===============================================================
// PORTFOLIO PROFESSIONAL - INTERACTIVE JS
// For Recruiters, CISOs, and Cybersecurity Community
// ===============================================================

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', navLinks.classList.contains('active'));
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Counter animation for stats (if added later)
const animateCounters = () => {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = target;
            }
        };
        updateCounter();
    });
};

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style opacity = '1';
            entry.target.style transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    section.style.transitionDelay = '0.1s';
    observer.observe(section);
});

// Parallax effect for hero background
const parallax = () => {
    const heroBg = document.querySelector('.hero-bg');
    let scrollY = window.pageYOffset;
    let translateY = scrollY * 0.5;
    
    if (heroBg) {
        heroBg.style.transform = `translateY(${translateY}px)`;
    }
};

window.addEventListener('scroll', parallax, { passive: true });

// Typewriter effect for hero title (simple version)
const typeWriter = () => {
    const h1 = document.querySelector('.hero-content h1');
    if (!h1) return;
    
    const text = h1.innerText;
    h1.innerText = '';
    
    let i = 0;
    const typeSpeed = 50;
    
    const typeChar = () => {
        if (i < text.length) {
            h1.innerText += text.charAt(i);
            i++;
            setTimeout(typeChar, typeSpeed);
        }
    };
    
    setTimeout(typeChar, 500);
};

// Run typewriter after a delay
setTimeout(typeWriter, 1000);

// Ripple effect for buttons
const addRippleEffect = () => {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.width = ripple.style.height = '0px';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(0, 212, 170, 0.3)';
            ripple.style.position = 'absolute';
            ripple.style.transform = 'translate(-50%, -50%)';
            ripple.style.animation = 'ripple 0.5s ease-out';
            ripple.style.pointerEvents = 'none';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 500);
        });
    });
};

// Initialize ripple effect
addRippleEffect();

// Focus visible for accessibility
const addFocusStyles = () => {
    const focusableElements = document.querySelectorAll('a, button, input, textarea');
    focusableElements.forEach(el => {
        el.setAttribute('tabindex', '0');
        el.style.outline = 'none';
        el.style.transition = 'outline 0.3s';
    });
    
    document.addEventListener('focus', (e) => {
        e.target.style.outline = '2px solid var(--accent-cyan)';
        e.target.style.outlineOffset = '2px';
    }, true);
    
    document.addEventListener('blur', (e) => {
        e.target.style.outline = 'none';
    }, true);
};

// Initialize focus styles
addFocusStyles();

// Skill tags hover effect (for future use)
const addSkillHover = () => {
    const skillTags = document.querySelectorAll('.project-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', () => {
            tag.style.transform = 'scale(1.1)';
            tag.style.transition = 'transform 0.3s';
        });
        
        tag.addEventListener('mouseleave', () => {
            tag.style.transform = 'scale(1)';
        });
    });
};

// Initialize skill hover
addSkillHover();
