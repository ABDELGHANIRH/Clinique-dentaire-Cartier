/**
 * Clinique Dentaire Cartier
 * Premium Interactive Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Language Toggle Logic
    const langOptions = document.querySelectorAll('.lang-option');
    const langTexts = document.querySelectorAll('.lang-text');
    
    // Set default language based on HTML lang attribute
    let currentLang = document.documentElement.lang || 'fr';

    const setLanguage = (lang) => {
        currentLang = lang;
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

        // Update active class on toggle options
        langOptions.forEach(opt => {
            if(opt.dataset.lang === lang) {
                opt.classList.add('active');
            } else {
                opt.classList.remove('active');
            }
        });

        // Update all text content
        langTexts.forEach(el => {
            if(el.dataset[lang]) {
                el.textContent = el.dataset[lang];
            }
            // If it's an input or textarea with placeholder, update placeholder instead
            if((el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && el.dataset[lang + 'Placeholder']) {
                el.placeholder = el.dataset[lang + 'Placeholder'];
            }
        });
        
        // Custom font tweaks for Arabic if needed
        if(lang === 'ar') {
            document.body.style.fontFamily = "'Inter', 'Tajawal', sans-serif";
            document.querySelectorAll('h1, h2, h3, h4, h5, h6, .logo-text, .stat-number, .rating-score').forEach(el => {
                el.style.fontFamily = "'Inter', 'Tajawal', sans-serif";
            });
        } else {
            document.body.style.fontFamily = "var(--font-body)";
            document.querySelectorAll('h1, h2, h3, h4, h5, h6, .logo-text, .stat-number, .rating-score').forEach(el => {
                el.style.fontFamily = "var(--font-heading)";
            });
        }
    };

    langOptions.forEach(option => {
        option.addEventListener('click', () => {
            const selectedLang = option.dataset.lang;
            if (selectedLang !== currentLang) {
                setLanguage(selectedLang);
            }
        });
    });

    // 2. Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-btn');

    const toggleMobileMenu = () => {
        mobileMenu.classList.toggle('active');
        
        // Animate hamburger to X
        const spans = mobileMenuToggle.querySelectorAll('span');
        if (mobileMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    };

    mobileMenuToggle.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    // 3. Navbar Sticky Effect (Blur is handled in CSS, just adding a class if we want shadow on scroll)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // 4. Set Current Year in Footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // 5. Reservation Form Logic
    const reservationForm = document.getElementById('reservationForm');
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModal');

    // Interactive Booking Buttons
    const dateBtns = document.querySelectorAll('.date-btn');
    const timeBtns = document.querySelectorAll('.time-btn');
    
    let selectedDate = document.querySelector('.date-btn.active')?.dataset.date || '';
    let selectedTime = document.querySelector('.time-btn.active')?.dataset.time || '';

    dateBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            dateBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedDate = btn.dataset.date;
        });
    });

    timeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            timeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedTime = btn.dataset.time;
        });
    });

    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Ensure date and time are selected
            if (!selectedDate || !selectedTime) {
                alert(currentLang === 'fr' ? 'Veuillez sélectionner une date et une heure.' : 'الرجاء تحديد تاريخ ووقت.');
                return;
            }

            // In a real app, send data via fetch/AJAX here
            // including selectedDate and selectedTime
            
            // Show Success Modal
            successModal.classList.add('active');
            
            // Reset form
            reservationForm.reset();
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
        });
    }

    // Close modal if clicking outside content
    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }
});
