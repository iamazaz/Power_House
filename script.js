/* =========================================================
   POWERHOUSE FITNESS — SCRIPT.JS
   Vanilla JavaScript only. No frameworks, no libraries.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollProgress();
  initRevealAnimations();
  initCounters();
  initTestimonialSlider();
  initFaqAccordion();
  initCompareSlider();
  initBackToTop();
  initRippleButtons();
  initParallaxShapes();
  initLazyImages();
  initContactForm();
  initNewsletterForm();
  initSmoothAnchorLinks();
  setCurrentYear();
});

/* ---------------------------------------------------------
   NAVBAR — background change on scroll
   --------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const toggleNavbarBg = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  toggleNavbarBg();
  window.addEventListener('scroll', toggleNavbarBg, { passive: true });
}

/* ---------------------------------------------------------
   MOBILE HAMBURGER MENU
   --------------------------------------------------------- */
function initMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburgerBtn || !mobileMenu) return;

  hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    const isOpen = mobileMenu.classList.contains('open');
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile menu whenever a nav link is tapped
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      hamburgerBtn.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------------------------------------------------------
   SCROLL PROGRESS BAR
   --------------------------------------------------------- */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  };

  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
}

/* ---------------------------------------------------------
   INTERSECTION OBSERVER — REVEAL ON SCROLL
   (handles: fade-up, fade-left, fade-right, zoom, scale)
   --------------------------------------------------------- */
function initRevealAnimations() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   ANIMATED COUNTERS (Statistics section)
   --------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-counter'), 10) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic for a smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString() + suffix;
      }
    };

    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

/* ---------------------------------------------------------
   TESTIMONIALS SLIDER (vanilla, touch + button support)
   --------------------------------------------------------- */
function initTestimonialSlider() {
  const track = document.getElementById('testimonial-track');
  const dotsWrap = document.getElementById('testimonial-dots');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  if (!track || !dotsWrap) return;

  const slides = Array.from(track.children);
  let currentIndex = 0;
  let autoplayId = null;

  // Build dots dynamically
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testimonial-dot';
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
  }

  function nextSlide() { goToSlide(currentIndex + 1); }
  function prevSlide() { goToSlide(currentIndex - 1); }

  function startAutoplay() {
    stopAutoplay();
    autoplayId = setInterval(nextSlide, 5500);
  }
  function stopAutoplay() {
    if (autoplayId) clearInterval(autoplayId);
  }

  nextBtn?.addEventListener('click', () => { nextSlide(); startAutoplay(); });
  prevBtn?.addEventListener('click', () => { prevSlide(); startAutoplay(); });

  // Basic swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    stopAutoplay();
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const delta = touchEndX - touchStartX;
    if (delta > 50) prevSlide();
    else if (delta < -50) nextSlide();
    startAutoplay();
  });

  goToSlide(0);
  startAutoplay();
}

/* ---------------------------------------------------------
   FAQ ACCORDION
   --------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    question?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all other items for a clean accordion behaviour
      faqItems.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ---------------------------------------------------------
   BEFORE / AFTER COMPARE SLIDER (Transformation section)
   --------------------------------------------------------- */
function initCompareSlider() {
  const wrap = document.getElementById('compare-wrap');
  const afterPanel = document.getElementById('compare-after');
  const handle = document.getElementById('compare-handle');
  if (!wrap || !afterPanel || !handle) return;

  let isDragging = false;

  const setPosition = (clientX) => {
    const rect = wrap.getBoundingClientRect();
    let percent = ((clientX - rect.left) / rect.width) * 100;
    percent = Math.max(0, Math.min(100, percent));
    afterPanel.style.width = `${percent}%`;
    handle.style.left = `${percent}%`;

    // Keep the inner image visually anchored while the container width changes
    const afterImg = afterPanel.querySelector('img');
    if (afterImg) afterImg.style.width = `${(100 / percent) * 100}%`;
  };

  const startDrag = () => { isDragging = true; };
  const stopDrag = () => { isDragging = false; };
  const onMove = (clientX) => { if (isDragging) setPosition(clientX); };

  handle.addEventListener('mousedown', startDrag);
  window.addEventListener('mouseup', stopDrag);
  window.addEventListener('mousemove', (e) => onMove(e.clientX));

  handle.addEventListener('touchstart', startDrag, { passive: true });
  window.addEventListener('touchend', stopDrag);
  window.addEventListener('touchmove', (e) => onMove(e.touches[0].clientX), { passive: true });

  // Click anywhere on the slider to move the handle directly
  wrap.addEventListener('click', (e) => setPosition(e.clientX));

  setPosition(wrap.getBoundingClientRect().left + wrap.getBoundingClientRect().width / 2);
}

/* ---------------------------------------------------------
   BACK TO TOP BUTTON
   --------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------------------------------------------------------
   BUTTON RIPPLE EFFECT
   --------------------------------------------------------- */
function initRippleButtons() {
  const rippleButtons = document.querySelectorAll('.btn-primary, .btn-outline');

  rippleButtons.forEach((btn) => {
    btn.style.position = btn.style.position || 'relative';
    btn.style.overflow = 'hidden';

    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);

      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });
}

/* ---------------------------------------------------------
   LIGHTWEIGHT PARALLAX — hero floating shapes
   --------------------------------------------------------- */
function initParallaxShapes() {
  const shapes = document.querySelectorAll('.parallax-el');
  if (!shapes.length) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    shapes.forEach((shape, i) => {
      const speed = i % 2 === 0 ? 0.15 : 0.25;
      shape.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }, { passive: true });
}

/* ---------------------------------------------------------
   LAZY IMAGES — fade in once loaded
   --------------------------------------------------------- */
function initLazyImages() {
  const images = document.querySelectorAll('img.lazy-img');
  images.forEach((img) => {
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => img.classList.add('loaded'));
    }
  });
}

/* ---------------------------------------------------------
   CONTACT FORM — client-side validation + fake submit
   --------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-status');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#contact-name');
    const email = form.querySelector('#contact-email');
    const message = form.querySelector('#contact-message');

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      showStatus(statusEl, 'Please fill in every field before sending.', false);
      return;
    }

    if (!isValidEmail(email.value.trim())) {
      showStatus(statusEl, 'Please enter a valid email address.', false);
      return;
    }

    // No backend is wired up — this simulates a successful submission.
    showStatus(statusEl, `Thanks, ${name.value.trim()}! We'll get back to you within 24 hours.`, true);
    form.reset();
  });
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showStatus(el, message, isSuccess) {
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden', 'text-lime-400', 'text-red-400');
  el.classList.add(isSuccess ? 'text-lime-400' : 'text-red-400');
}

/* ---------------------------------------------------------
   NEWSLETTER FORM (footer)
   --------------------------------------------------------- */
function initNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  const statusEl = document.getElementById('newsletter-status');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = form.querySelector('input[type="email"]');

    if (!emailInput.value.trim() || !isValidEmail(emailInput.value.trim())) {
      if (statusEl) {
        statusEl.textContent = 'Enter a valid email to subscribe.';
        statusEl.classList.remove('hidden');
      }
      return;
    }

    if (statusEl) {
      statusEl.textContent = "You're subscribed! Welcome to the PowerHouse family.";
      statusEl.classList.remove('hidden');
    }
    form.reset();
  });
}

/* ---------------------------------------------------------
   SMOOTH SCROLL FOR IN-PAGE ANCHOR LINKS
   --------------------------------------------------------- */
function initSmoothAnchorLinks() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = document.getElementById('navbar')?.offsetHeight || 0;
        const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });
}

/* ---------------------------------------------------------
   FOOTER — current year
   --------------------------------------------------------- */
function setCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
