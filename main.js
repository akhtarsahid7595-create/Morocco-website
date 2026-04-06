/* =====================================================
   JS – Mr. Brico-Rapid
   ===================================================== */

// ---- LANGUAGE TOGGLE ----
let isAr = false;

function toggleLang() {
  isAr = !isAr;
  document.body.classList.toggle('ar', isAr);
  document.documentElement.setAttribute('lang', isAr ? 'ar' : 'fr');
  document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');
  localStorage.setItem('lang', isAr ? 'ar' : 'fr');
}

// Restore preference
(function() {
  const saved = localStorage.getItem('lang');
  if (saved === 'ar') {
    isAr = true;
    document.body.classList.add('ar');
    document.documentElement.setAttribute('lang', 'ar');
    document.documentElement.setAttribute('dir', 'rtl');
  }
})();

// ---- STICKY HEADER ----
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ---- HAMBURGER MENU ----
function toggleMenu() {
  const nav = document.getElementById('navMenu');
  const btn = document.getElementById('hamburger');
  nav.classList.toggle('open');
  btn.classList.toggle('active');
}

// Close menu on nav link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navMenu').classList.remove('open');
    document.getElementById('hamburger').classList.remove('active');
  });
});

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger delay for grid children
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// Add stagger delays to grid children
document.querySelectorAll('.services-grid .service-card, .why-grid .why-card, .reviews-grid .review-card, .gallery-grid .gallery-card').forEach((el, i) => {
  el.dataset.delay = (i % 4) * 80;
});

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---- SMOOTH SCROLL for nav links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const headerHeight = document.getElementById('header').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- ACTIVE NAV LINK on scroll ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        link.style.background = '';
      });
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) {
        active.style.color = 'var(--accent)';
        active.style.background = 'rgba(42,127,202,.08)';
      }
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => activeObserver.observe(s));

// ---- GOOGLE MAPS fallback (embed with proper Safi coords) ----
(function() {
  const iframe = document.querySelector('.map-wrap iframe');
  if (iframe) {
    // Use proper embed URL for Safi, Morocco coordinates
    iframe.src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3392.9!2d-9.2372!3d32.2994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7b6f4f4f4f4f4f%3A0x0!2sSafi%2C+Morocco!5e0!3m2!1sfr!2sma!4v1712345678";
  }
})();

// ---- BUTTON HOVER GLOW EFFECT ----
document.querySelectorAll('.btn-primary, .btn-whatsapp').forEach(btn => {
  btn.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    this.style.setProperty('--mouse-x', `${x}%`);
    this.style.setProperty('--mouse-y', `${y}%`);
  });
});

// ---- CLICK TRACKING READY (GA4 / GTM hooks) ----
function trackClick(eventName, params) {
  // Ready for Google Analytics 4 / GTM
  if (typeof gtag !== 'undefined') {
    gtag('event', eventName, params);
  }
  // Console log for debugging
  console.log('[Track]', eventName, params);
}

document.getElementById('hero-call-btn')?.addEventListener('click', () => trackClick('phone_call', { location: 'hero' }));
document.getElementById('hero-wa-btn')?.addEventListener('click', () => trackClick('whatsapp_click', { location: 'hero' }));
document.getElementById('contact-call-btn')?.addEventListener('click', () => trackClick('phone_call', { location: 'contact' }));
document.getElementById('contact-wa-btn')?.addEventListener('click', () => trackClick('whatsapp_click', { location: 'contact' }));
document.getElementById('fab-wa')?.addEventListener('click', () => trackClick('whatsapp_click', { location: 'fab' }));
document.getElementById('fab-call')?.addEventListener('click', () => trackClick('phone_call', { location: 'fab' }));

// ---- HAMBURGER ANIMATION ----
if (hamBtn) {
  hamBtn.addEventListener('click', function() {
    const spans = this.querySelectorAll('span');
    if (this.classList.contains('active')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
}

// ---- FAQ ACCORDION ----
document.querySelectorAll('.faq-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const item = trigger.parentElement;
    const isActive = item.classList.contains('active');
    
    // Close all others
    document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
    
    // Toggle current
    if (!isActive) item.classList.add('active');
  });
});

console.log('%cMr. Brico-Rapid 🔧 — Site développé avec ❤️', 'color:#2a7fca;font-weight:bold;font-size:14px;');
