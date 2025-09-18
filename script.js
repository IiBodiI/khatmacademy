// Navigation functionality
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links and buttons with data-scroll
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add event listeners for buttons with data-scroll attribute
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-scroll]').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = button.getAttribute('data-scroll');
            scrollToSection(targetSection);
        });
    });

    // Add staggered animation to cards
    const cards = document.querySelectorAll('.animate-card');
    cards.forEach((card, index) => {
        card.style.setProperty('--animation-order', index);
    });

    // Add typing animation to hero title
    const heroTitle = document.querySelector('.animate-title');
    if (heroTitle) {
        heroTitle.classList.add('animate-text-typing');
    }
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Enhanced scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');

            // Add staggered animation for cards
            if (entry.target.classList.contains('animate-card')) {
                const cards = entry.target.parentElement.querySelectorAll('.animate-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 200);
                });
            }
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.course-card, .teacher-card, .contact-item, .about-content, .section-header');
    animateElements.forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const course = formData.get('course');
        const message = formData.get('message');

        // Validate form
        if (!name || !email || !phone || !course || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        // Add loading animation
        const submitBtn = this.querySelector('button[type="submit"]');
        submitBtn.classList.add('loading');
        submitBtn.textContent = 'Sending...';

        // Simulate form submission
        setTimeout(() => {
            showNotification('Thank you! Your message has been sent. We will contact you soon.', 'success');
            submitBtn.classList.remove('loading');
            submitBtn.textContent = 'Send Message';
            this.reset();
        }, 2000);

        // In a real application, you would send this data to your server
        console.log('Form submitted:', {
            name,
            email,
            phone,
            course,
            message
        });
    });
}

// Enhanced notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4a7c59' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        .notification-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            margin-left: 1rem;
        }
        .notification-close:hover {
            opacity: 0.8;
        }
    `;
    document.head.appendChild(style);

    // Add to page
    document.body.appendChild(notification);

    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Enhanced course enrollment buttons
document.querySelectorAll('.course-card .btn-primary').forEach(button => {
    button.addEventListener('click', function () {
        const courseName = this.closest('.course-card').querySelector('h3').textContent;

        // Add pulse animation
        this.style.animation = 'pulse 0.6s ease-in-out';
        setTimeout(() => {
            this.style.animation = '';
        }, 600);

        showNotification(`Thank you for your interest in ${courseName}! We will contact you soon.`, 'success');
    });
});

// Enhanced teacher contact buttons
document.querySelectorAll('.teacher-contact').forEach(contact => {
    contact.addEventListener('click', function () {
        const phoneNumber = this.querySelector('span').textContent;

        // Add click animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);

        showNotification(`Calling ${phoneNumber}...`, 'info');
    });
});

// Add floating animation to hero scroll indicator
const heroScroll = document.querySelector('.hero-scroll');
if (heroScroll) {
    heroScroll.addEventListener('click', () => {
        document.querySelector('#about').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add counter animation for statistics
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }

    updateCounter();
}

// Intersection Observer for counter animation
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const finalValue = parseInt(target.getAttribute('data-target'));
            animateCounter(target, finalValue);
            counterObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

// Add WhatsApp contact functionality
function addWhatsAppButton() {
    const contactSection = document.querySelector('.contact');
    if (contactSection) {
        const whatsappButton = document.createElement('div');
        whatsappButton.className = 'whatsapp-button';
        whatsappButton.innerHTML = `
            <a href="https://wa.me/201060492918" target="_blank" rel="noopener noreferrer" aria-label="Contact us on WhatsApp">
                <i class="fab fa-whatsapp"></i>
            </a>
        `;

        // Add CSS for WhatsApp button
        const whatsappStyle = document.createElement('style');
        whatsappStyle.textContent = `
            .whatsapp-button {
                position: fixed;
                bottom: 30px;
                right: 30px;
                z-index: 1000;
            }
            .whatsapp-button a {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 60px;
                height: 60px;
                background: #25d366;
                color: white;
                border-radius: 50%;
                text-decoration: none;
                font-size: 2rem;
                box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
                transition: all 0.3s ease;
                animation: pulse 2s infinite;
            }
            .whatsapp-button a:hover {
                transform: scale(1.1);
                box-shadow: 0 6px 25px rgba(37, 211, 102, 0.6);
            }
        `;
        document.head.appendChild(whatsappStyle);

        document.body.appendChild(whatsappButton);
    }
}

// Initialize WhatsApp button
document.addEventListener('DOMContentLoaded', addWhatsAppButton);

console.log('Khatm Academy Website loaded successfully with enhanced animations!'); 