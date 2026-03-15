/**
 * Vakeshwar Industries — Main JavaScript
 * Features: Preloader, Sticky Nav, Mobile Menu, Scroll Reveal, Counter, Form Validation
 */

/* ============================================================
   PRELOADER
   ============================================================ */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hidden');
    // Trigger first batch of reveals after preloader
    triggerReveal();
  }, 1200);
});


/* ============================================================
   STICKY NAVBAR
   ============================================================ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  updateActiveNavLink();
  handleBackToTop();
});


/* ============================================================
   MOBILE HAMBURGER MENU
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});


/* ============================================================
   ACTIVE NAV LINK ON SCROLL
   ============================================================ */
const sections = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-link');

function updateActiveNavLink() {
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const top    = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id     = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < bottom) {
      allNavLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}


/* ============================================================
   SCROLL REVEAL ANIMATION
   ============================================================ */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger delay for sibling groups
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((sibling, i) => {
        if (sibling === entry.target) delay = i * 80;
      });
      // Cap the delay to avoid too long waits
      delay = Math.min(delay, 320);

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

function triggerReveal() {
  revealElements.forEach(el => revealObserver.observe(el));
}

// Cards / Grid items: add their own stagger
document.querySelectorAll('.machine-card, .service-card, .why-card, .future-card').forEach((card, idx) => {
  card.style.transitionDelay = `${(idx % 4) * 80}ms`;
});


/* ============================================================
   COUNTER ANIMATION (Hero Stats)
   ============================================================ */
const counters = document.querySelectorAll('.stat-num[data-target]');
let countersStarted = false;

function animateCounters() {
  if (countersStarted) return;
  countersStarted = true;

  counters.forEach(counter => {
    const target   = parseInt(counter.dataset.target, 10);
    const duration = 1800; // ms
    const steps    = 60;
    const increment = target / steps;
    let current = 0;
    let step    = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(Math.round(increment * step), target);
      counter.textContent = current;
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
  });
}

// Trigger counters when hero stats scroll into view
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statsObserver.observe(heroStats);
}


/* ============================================================
   BACK TO TOP BUTTON
   ============================================================ */
const backToTopBtn = document.getElementById('backToTop');

function handleBackToTop() {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ============================================================
   SMOOTH SCROLLING FOR ANCHOR LINKS
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    const navH   = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10);
    const top    = target.getBoundingClientRect().top + window.scrollY - navH;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ============================================================
   CONTACT FORM VALIDATION & SUBMISSION
   ============================================================ */
const contactForm = document.getElementById('contactForm');
const formStatus  = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const phone   = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();
    const submitBtn = contactForm.querySelector('.btn-submit');

    // Basic validation
    if (!name) {
      showFormStatus('error', '⚠ Please enter your full name.');
      document.getElementById('name').focus();
      return;
    }
    if (!phone || phone.length < 10) {
      showFormStatus('error', '⚠ Please enter a valid phone number.');
      document.getElementById('phone').focus();
      return;
    }
    if (!message) {
      showFormStatus('error', '⚠ Please enter your message or requirement.');
      document.getElementById('message').focus();
      return;
    }

    // Simulate sending (replace with actual backend/EmailJS integration)
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';

    await new Promise(resolve => setTimeout(resolve, 1800)); // Simulate network

    submitBtn.disabled = false;
    submitBtn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';

    showFormStatus('success', '✔ Thank you! Your message has been received. We will contact you shortly.');
    contactForm.reset();
  });
}

function showFormStatus(type, msg) {
  formStatus.className = `form-status ${type}`;
  formStatus.textContent = msg;
  formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  setTimeout(() => {
    formStatus.className = 'form-status';
    formStatus.textContent = '';
  }, 6000);
}


/* ============================================================
   NAVBAR SCROLL BEHAVIOUR: hide on scroll down, show on up
   (Optional UX enhancement for mobile)
   ============================================================ */
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const currentY = window.scrollY;

  if (currentY > 200) {
    if (currentY < lastScrollY) {
      navbar.style.transform = 'translateY(0)';
    } else {
      // Only hide when mobile menu is NOT open
      if (!navLinks.classList.contains('open')) {
        navbar.style.transform = 'translateY(-100%)';
      }
    }
  } else {
    navbar.style.transform = 'translateY(0)';
  }

  lastScrollY = currentY;
}, { passive: true });

// Always show navbar on transition (in case animation got stuck)
navbar.addEventListener('mouseenter', () => {
  navbar.style.transform = 'translateY(0)';
});


/* ============================================================
   MACHINE CARD TILT EFFECT (subtle)
   ============================================================ */
document.querySelectorAll('.machine-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const centerX = rect.width  / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) *  4;

    card.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


/* ============================================================
   INITIALIZE
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Slight delay to let layout settle
  setTimeout(triggerReveal, 200);
  updateActiveNavLink();
});