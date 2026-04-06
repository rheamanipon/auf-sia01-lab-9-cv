const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId !== '#') {
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// ANIMATION ON SCROLL
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards for scroll animations
document.querySelectorAll('.education-item, .project-card, .skill-category, .detail-item').forEach(el => {
    observer.observe(el);
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 212, 255, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
    }
    
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});

// ============================================
// BUTTON INTERACTIONS
// ============================================

const buttons = document.querySelectorAll('.btn, .download-btn, .social-links a');

buttons.forEach(btn => {
    btn.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 100);
    });
});

// ============================================
// TECH TAGS HOVER EFFECT
// ============================================

const techTags = document.querySelectorAll('.tech-tag');
techTags.forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    tag.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// ============================================
// LOAD ANIMATION
// ============================================

window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Animate hero content
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroContent) heroContent.style.animation = 'slideInLeft 0.8s ease-out';
    if (heroImage) heroImage.style.animation = 'slideInRight 0.8s ease-out';
});

// ============================================
// ACTIVE NAVIGATION LINK
// ============================================

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// ACCESSIBILITY IMPROVEMENTS
// ============================================

// Add focus styles for keyboard navigation
document.querySelectorAll('a, button, input, textarea').forEach(element => {
    element.addEventListener('focus', function() {
        this.style.outline = '2px solid #00d4ff';
        this.style.outlineOffset = '2px';
    });
    
    element.addEventListener('blur', function() {
        this.style.outline = 'none';
        this.style.outlineOffset = '0';
    });
});

// ============================================
// PRINT FUNCTIONALITY
// ============================================

window.addEventListener('beforeprint', function() {
    navbar.style.display = 'none';
});

window.addEventListener('afterprint', function() {
    navbar.style.display = '';
});

// ============================================
// CONSOLE MESSAGE
// ============================================

console.log('%c Welcome to My Portfolio! ', 'background: #1e3a5f; color: #00d4ff; font-size: 16px; padding: 10px; border-radius: 5px;');
console.log('%c Modern & Responsive Design with HTML, CSS, and JavaScript ', 'background: #2d5a8c; color: #00d4ff; font-size: 12px; padding: 8px; border-radius: 3px;');

// ============================================
// RESPONSIVE BREAKPOINT DETECTION
// ============================================

function detectBreakpoint() {
    const width = window.innerWidth;
    if (width <= 480) {
        return 'mobile';
    } else if (width <= 768) {
        return 'tablet';
    } else if (width <= 1024) {
        return 'laptop';
    } else {
        return 'desktop';
    }
}

console.log('Current Breakpoint:', detectBreakpoint());

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Debounce function for scroll and resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to resize listener
const debouncedResize = debounce(function() {
    console.log('Window resized to:', detectBreakpoint());
}, 250);

window.addEventListener('resize', debouncedResize);
