// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
});

// Booking Form Handler
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form data
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const notes = document.getElementById('notes').value;

    // Validate form
    if (!name || !phone || !email || !service || !date || !time) {
        alert('الرجاء ملء جميع الحقول المطلوبة');
        return;
    }

    // Create booking object
    const booking = {
        name: name,
        phone: phone,
        email: email,
        service: service,
        date: date,
        time: time,
        notes: notes,
        bookingDate: new Date().toLocaleString('ar-EG')
    };

    // Save to localStorage
    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    // Show success message
    showSuccessMessage();

    // Reset form
    this.reset();
});

// Success Message
function showSuccessMessage() {
    const form = document.getElementById('bookingForm');
    const successMsg = document.createElement('div');
    successMsg.className = 'success-message';
    successMsg.textContent = 'تم حجز الموعد بنجاح! سيتم التواصل معك قريباً';
    successMsg.style.cssText = `
        background-color: #27ae60;
        color: white;
        padding: 15px;
        border-radius: 5px;
        margin-bottom: 20px;
        text-align: center;
        font-weight: bold;
        animation: slideUp 0.5s ease;
    `;

    form.insertBefore(successMsg, form.firstChild);

    // Remove message after 5 seconds
    setTimeout(() => {
        successMsg.remove();
    }, 5000);
}

// Smooth Scroll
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

// Scroll Animation for Service Cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Add current year to footer
document.addEventListener('DOMContentLoaded', function() {
    const year = new Date().getFullYear();
    const footerText = document.querySelector('.footer p');
    if (footerText) {
        footerText.textContent = `© ${year} معمل التحاليل الطبية. جميع الحقوق محفوظة.`;
    }
});

// Phone number validation
document.getElementById('phone').addEventListener('input', function(e) {
    this.value = this.value.replace(/[^0-9+\-\s]/g, '');
});

// Set minimum date to today
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
});

// Service descriptions
const serviceDescriptions = {
    'blood': 'تحاليل الدم الشاملة تشمل تحليل الهيموجلوبين والكوليسترول والسكريات',
    'heart': 'الفحوصات القلبية تشمل رسم القلب واختبارات الإنزيمات القلبية',
    'micro': 'فحوصات الميكروبيولوجي تشمل زراعة البكتيريا والفطريات',
    'molecular': 'الفحوصات الجزيئية تشمل الفحوصات الوراثية والتحليل الجزيئي',
    'toxins': 'كشف الأدوية والسموم في الدم والبول',
    'hormones': 'تحاليل الهرمونات الكاملة للغدد الصماء'
};

// Add tooltips for services
document.addEventListener('DOMContentLoaded', function() {
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
        serviceSelect.addEventListener('change', function() {
            if (this.value && serviceDescriptions[this.value]) {
                console.log('الخدمة المختارة:', serviceDescriptions[this.value]);
            }
        });
    }
});

// Analytics - Track page visits
function trackPageView() {
    const pageViews = JSON.parse(localStorage.getItem('pageViews')) || {};
    const today = new Date().toISOString().split('T')[0];
    pageViews[today] = (pageViews[today] || 0) + 1;
    localStorage.setItem('pageViews', JSON.stringify(pageViews));
}

trackPageView();

// Scroll to top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.id = 'scrollTopBtn';
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 20px;
    background-color: #e74c3c;
    color: white;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    cursor: pointer;
    display: none;
    font-size: 20px;
    z-index: 999;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    transition: all 0.3s;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', function() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

document.getElementById('email').addEventListener('blur', function() {
    if (this.value && !isValidEmail(this.value)) {
        this.style.borderColor = '#e74c3c';
        this.style.boxShadow = '0 0 5px rgba(231, 76, 60, 0.5)';
    } else {
        this.style.borderColor = '#ddd';
        this.style.boxShadow = 'none';
    }
});

console.log('معمل التحاليل الطبية - موقع جاهز للعمل');
