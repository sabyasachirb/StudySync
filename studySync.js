// 1. Mobile Hamburger Menu Toggle
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuButton.setAttribute('aria-expanded', 
            nav.classList.contains('active')
        );
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuButton.contains(e.target) && !nav.contains(e.target)) {
            nav.classList.remove('active');
            menuButton.setAttribute('aria-expanded', 'false');
        }
    });

    // Close menu when clicking a nav link
    const navLinks = nav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            menuButton.setAttribute('aria-expanded', 'false');
        });
    });
}

// 2. Smooth Scrolling for Navigation Links

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#" or empty
        if (href === '#' || href === '#logo') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// 3. Newsletter Form Validation

const newsForm = document.querySelector('.news-form');
const emailInput = document.querySelector('.news-email');

if (newsForm && emailInput) {
    newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        // Remove any previous error messages
        const existingError = newsForm.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        if (!email) {
            showFormMessage('Please enter your email address', 'error');
            return;
        }
        
        if (!emailRegex.test(email)) {
            showFormMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Success
        showFormMessage('Thank you for subscribing! 🎉', 'success');
        emailInput.value = '';
    });
}

function showFormMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}-message`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        margin-top: 0.5rem;
        padding: 0.5rem;
        border-radius: 0.25rem;
        font-size: 0.875rem;
        ${type === 'error' ? 'background-color: #fee; color: #c33;' : 'background-color: #efe; color: #3a3;'}
    `;
    
    newsForm.appendChild(messageDiv);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}


// 4. Sticky Header on Scroll

const header = document.querySelector('.header-content');
let lastScroll = 0;

if (header) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
        
        lastScroll = currentScroll;
    });
}

// 5. Scroll-Based Animations (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animateOnScrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe feature cards and testimonials
document.querySelectorAll('.feature-card, .testimonial-card').forEach(card => {
    animateOnScrollObserver.observe(card);
});


// 6. Add Loading State to Images
const images = document.querySelectorAll('img');
images.forEach(img => {
    if (!img.complete) {
        img.classList.add('loading');
        img.addEventListener('load', () => {
            img.classList.remove('loading');
        });
    }
});

console.log('StudySync JavaScript loaded successfully! ');
