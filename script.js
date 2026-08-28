// ============================================
// Modern Rozi Traditional Foods JavaScript
// ============================================

// Mobile Navigation
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });
}

if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

// Close menu when clicking nav links
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
});

// Header Shadow on Scroll
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  if (window.scrollY >= 50) {
    header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
  }
});

// Active Section Navigation
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
  const scrollY = window.pageYOffset;

  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 100;
    const sectionId = current.getAttribute('id');
    const sectionsClass = document.querySelector('.nav-menu a[href*=' + sectionId + ']');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      sectionsClass?.classList.add('active-link');
    } else {
      sectionsClass?.classList.remove('active-link');
    }
  });
};

window.addEventListener('scroll', scrollActive);

// Scroll to Top Button
const scrollUp = document.getElementById('scroll-up');

const scrollTopFunction = () => {
  if (window.scrollY >= 350) {
    scrollUp.classList.add('show-scroll');
  } else {
    scrollUp.classList.remove('show-scroll');
  }
};

window.addEventListener('scroll', scrollTopFunction);

// Order Modal
const modal = document.getElementById('orderModal');
const orderButtons = document.querySelectorAll('.btn-order');
const modalClose = document.querySelector('.modal-close');

orderButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const item = button.getAttribute('data-item');
    const price = button.getAttribute('data-price');
    
    document.getElementById('modalItem').value = item;
    document.getElementById('modalPrice').value = price + ' ETB';
    document.getElementById('modalItemDisplay').value = item;
    document.getElementById('modalPriceDisplay').value = price + ' ETB';
    
    modal.classList.add('active');
    modal.style.display = 'flex';
  });
});

if (modalClose) {
  modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
    setTimeout(() => {
      modal.style.display = 'none';
    }, 300);
  });
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('active');
    setTimeout(() => {
      modal.style.display = 'none';
    }, 300);
  }
});

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input[type="email"]').value;
    
    // Here you would typically send this to your backend
    alert(`Thank you for subscribing with: ${email}`);
    newsletterForm.reset();
  });
}

// Smooth Scroll for all links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      const headerHeight = document.getElementById('header').offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ScrollReveal Animations
if (typeof ScrollReveal !== 'undefined') {
  const sr = ScrollReveal({
    origin: 'bottom',
    distance: '60px',
    duration: 1000,
    delay: 200,
    reset: false
  });

  // Hero Section
  sr.reveal('.hero-badge', { delay: 300 });
  sr.reveal('.hero-title', { delay: 400 });
  sr.reveal('.hero-description', { delay: 500 });
  sr.reveal('.hero-buttons', { delay: 600 });
  sr.reveal('.hero-stats', { delay: 700 });
  sr.reveal('.hero-image-wrapper', { delay: 400, origin: 'right' });

  // Section Headers
  sr.reveal('.section-badge', { delay: 200 });
  sr.reveal('.section-title', { delay: 300 });
  sr.reveal('.section-description', { delay: 400 });

  // About Section
  sr.reveal('.about-image-grid', { delay: 300, origin: 'left' });
  sr.reveal('.about-text', { delay: 400, origin: 'right' });
  sr.reveal('.feature-item', { 
    delay: 300, 
    interval: 100,
    origin: 'left' 
  });

  // Menu Cards
  sr.reveal('.menu-card', { 
    delay: 200, 
    interval: 150,
    origin: 'bottom'
  });

  // Specialty Cards
  sr.reveal('.specialty-card', { 
    delay: 200, 
    interval: 200,
    origin: 'bottom'
  });

  // Contact Section
  sr.reveal('.contact-info', { delay: 300, origin: 'left' });
  sr.reveal('.contact-form-wrapper', { delay: 400, origin: 'right' });
  sr.reveal('.contact-item', { 
    delay: 300, 
    interval: 100 
  });

  // Footer
  sr.reveal('.footer-col', { 
    delay: 200, 
    interval: 100,
    origin: 'bottom' 
  });
}

// Animate floating cards
const floatingCards = document.querySelectorAll('.floating-card');
floatingCards.forEach((card, index) => {
  card.style.animationDelay = `${index * 0.5}s`;
});

// Loading Animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const parallax = document.querySelector('.hero-image-bg');
  
  if (parallax) {
    parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// Add hover effect to menu cards
const menuCards = document.querySelectorAll('.menu-card');
menuCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.zIndex = '10';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.zIndex = '1';
  });
});

// Console message
console.log('%c🍽️ Rozi Traditional Foods', 'color: #d4621f; font-size: 24px; font-weight: bold;');
console.log('%cWebsite developed by Singasoft', 'color: #2d5016; font-size: 14px;');
console.log('%cExperience authentic Ethiopian cuisine!', 'color: #666; font-size: 12px;');


// ============================================
// Language Selector Functionality
// ============================================

// Language selector elements
const languageBtn = document.getElementById('languageBtn');
const languageDropdown = document.getElementById('languageDropdown');
const langOptions = document.querySelectorAll('.lang-option');

// Toggle language dropdown
if (languageBtn) {
  languageBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    languageDropdown.classList.toggle('show');
  });
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (languageDropdown && !languageDropdown.contains(e.target) && e.target !== languageBtn) {
    languageDropdown.classList.remove('show');
  }
});

// Language selection
langOptions.forEach(option => {
  option.addEventListener('click', () => {
    const lang = option.getAttribute('data-lang');
    
    // Add transition effect
    document.body.classList.add('lang-transition');
    
    // Change language
    if (typeof changeLanguage === 'function') {
      changeLanguage(lang);
    }
    
    // Update active state
    langOptions.forEach(opt => opt.classList.remove('active'));
    option.classList.add('active');
    
    // Remove transition class
    setTimeout(() => {
      document.body.classList.remove('lang-transition');
    }, 300);
    
    // Show success message
    showLanguageChangeMessage(lang);
  });
});

// Show language change confirmation
function showLanguageChangeMessage(lang) {
  const messages = {
    en: 'Language changed to English',
    om: 'Afaan Oromo tti jijjiirame',
    am: 'ቋንቋ ወደ አማርኛ ተቀይሯል'
  };
  
  // Create temporary message element
  const messageEl = document.createElement('div');
  messageEl.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 30px;
    background: linear-gradient(135deg, #d4621f 0%, #ff8142 100%);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 0.5rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 10000;
    animation: slideInRight 0.3s ease;
    font-weight: 600;
  `;
  messageEl.textContent = messages[lang] || messages.en;
  
  document.body.appendChild(messageEl);
  
  // Remove message after 3 seconds
  setTimeout(() => {
    messageEl.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => {
      document.body.removeChild(messageEl);
    }, 300);
  }, 3000);
}

// Initialize language on page load
window.addEventListener('DOMContentLoaded', () => {
  if (typeof updateContent === 'function') {
    updateContent();
  }
  
  // Set active language option
  const savedLang = localStorage.getItem('roziLang') || 'en';
  langOptions.forEach(option => {
    if (option.getAttribute('data-lang') === savedLang) {
      option.classList.add('active');
    }
  });
});

// Add CSS animations for language change message
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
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

console.log('%c🌍 Multilingual Support Active', 'color: #d4621f; font-size: 16px; font-weight: bold;');
console.log('%cLanguages: English | Afaan Oromo | አማርኛ', 'color: #2d5016; font-size: 12px;');
