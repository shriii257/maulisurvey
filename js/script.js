// Global Variables
let isMenuOpen = false;

// DOM Elements
const header = document.getElementById('header');
const navLinks = document.getElementById('navLinks');
const bookingModal = document.getElementById('bookingModal');
const contactForm = document.getElementById('contactForm');
const bookingForm = document.getElementById('bookingForm');

// Header Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    
    if (isMenuOpen) {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.backgroundColor = 'white';
        navLinks.style.padding = '1rem';
        navLinks.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        navLinks.style.zIndex = '1000';
    } else {
        navLinks.style.display = 'none';
    }
}

// Close mobile menu when clicking on links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            isMenuOpen = false;
            navLinks.style.display = 'none';
        }
    });
});

// Modal Functions
function openModal() {
    bookingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    bookingModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    bookingForm.reset();
}

// Close modal when clicking outside
bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bookingModal.classList.contains('active')) {
        closeModal();
    }
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed header
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Form Submission Handler
function showMessage(form, message, type) {
    const existingMessage = form.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = message ${type};
    messageDiv.textContent = message;
    form.insertBefore(messageDiv, form.firstChild);

    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

function toggleLoading(button, isLoading) {
    const btnText = button.querySelector('.btn-text');
    const loading = button.querySelector('.loading');
    
    if (btnText && loading) {
        if (isLoading) {
            btnText.style.display = 'none';
            loading.style.display = 'inline-block';
            button.disabled = true;
        } else {
            btnText.style.display = 'inline';
            loading.style.display = 'none';
            button.disabled = false;
        }
    }
}

// Enhanced Contact Form Submission (works with Formspree)
contactForm.addEventListener('submit', async (e) => {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    
    // Add loading state
    toggleLoading(submitBtn, true);

    // Let Formspree handle the actual submission
    // The form will submit normally due to action and method attributes
    
    // Show success message after a delay (form will redirect or show Formspree confirmation)
    setTimeout(() => {
        showMessage(contactForm, 'Message sent successfully! We will contact you soon.', 'success');
        toggleLoading(submitBtn, false);
    }, 1000);
});

// Enhanced Booking Form Submission (works with Formspree)
bookingForm.addEventListener('submit', async (e) => {
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    
    // Validate date is not in the past
    const dateInput = bookingForm.querySelector('input[name="date"]');
    const selectedDate = new Date(dateInput.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        e.preventDefault();
        showMessage(bookingForm, 'Please select a future date for your booking.', 'error');
        return;
    }
    
    // Add loading state
    toggleLoading(submitBtn, true);

    // Let Formspree handle the actual submission
    // Show success message after a delay
    setTimeout(() => {
        showMessage(bookingForm, 'Booking confirmed! We will call you to finalize the details.', 'success');
        toggleLoading(submitBtn, false);
        
        // Close modal after success
        setTimeout(() => {
            closeModal();
        }, 2000);
    }, 1000);
});

// Set minimum date for booking to today
document.addEventListener('DOMContentLoaded', () => {
    const dateInput = bookingForm?.querySelector('input[name="date"]');
    if (dateInput) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.min = tomorrow.toISOString().split('T')[0];
    }
});

// Phone number formatting (Indian format)
function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length > 10) {
        value = value.slice(0, 10);
    }
    input.value = value;
}

document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', () => formatPhoneNumber(input));
});