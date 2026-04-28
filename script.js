// Smooth scrolling for internal links (home page only)
function initSmoothScroll() {
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
                closeMenu();
            }
        });
    });
}

// Initialize smooth scrolling if on home page
if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
    initSmoothScroll();
}

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', toggleMenu);
}

function toggleMenu() {
    const isOpen = navLinks.style.display === 'flex';
    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }
}

function openMenu() {
    navLinks.style.display = 'flex';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '60px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.flexDirection = 'column';
    navLinks.style.gap = '0';
    navLinks.style.background = 'var(--bg-card)';
    navLinks.style.padding = '1rem 0';
    navLinks.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
    navLinks.style.zIndex = '99';
    navLinks.style.borderTop = '1px solid var(--border)';
    
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.style.padding = '1rem 2rem';
        link.style.borderBottom = '1px solid var(--border)';
        link.style.display = 'block';
    });
}

function closeMenu() {
    navLinks.style.display = 'none';
}

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        // Get form values
        const inputs = this.querySelectorAll('input, textarea');
        let allValid = true;
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                allValid = false;
            }
        });
        
        // Simple validation
        if (allValid) {
            const name = this.querySelector('input[type="text"]').value;
            showNotification('Thanks for reaching out, ' + name + '! I\'ll get back to you soon.', 'success');
            this.reset();
        } else {
            showNotification('Please fill in all fields.', 'error');
        }
    });
}

// Notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? 'var(--accent)' : '#ff6b6b';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${bgColor};
        color: var(--bg);
        border-radius: 4px;
        box-shadow: 0 4px 20px var(--accent-glow);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
        font-size: 0.9rem;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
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
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Intersection Observer for animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all project cards and skill badges
const animatedElements = document.querySelectorAll('.project-card, .skill-category, .stat, section');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add styling for active nav link
const navStyle = document.createElement('style');
navStyle.textContent = `
    .nav-link.active {
        color: var(--accent) !important;
        background: var(--accent-glow);
    }
`;
document.head.appendChild(navStyle);
