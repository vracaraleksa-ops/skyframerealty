/**
 * Sky Frame Realty — Chicago Luxury Edition
 */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavigation();
  initHeroParallax();
  initScrollReveal();
  initCounterAnimation();
  initFAQ();
  initPortfolioFilters();
  initForms();
  initSmoothScroll();
});

/* ── Preloader ── */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.classList.add('loaded');
      document.querySelectorAll('.hero .reveal').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), 200 + i * 120);
      });
    }, 800);
  });
}

/* ── Navigation ── */
function initNavigation() {
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    header.classList.toggle('scrolled', current > 60);

    if (current > 400) {
      header.classList.toggle('hidden', current > lastScroll && current > 600);
    } else {
      header.classList.remove('hidden');
    }
    lastScroll = current;
  });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 140;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  });
}

/* ── Hero Parallax ── */
function initHeroParallax() {
  const heroImage = document.getElementById('heroParallax');
  if (!heroImage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroImage.style.transform = `translateY(${scrolled * 0.35}px) scale(1.05)`;
    }
  });
}

/* ── Smooth Scroll ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ── Scroll Reveal ── */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal:not(.hero .reveal)');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const siblings = entry.target.parentElement?.querySelectorAll('.reveal');
          let delay = 0;
          if (siblings) {
            delay = Array.from(siblings).indexOf(entry.target) * 100;
          }
          setTimeout(() => entry.target.classList.add('visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
  );

  reveals.forEach(el => observer.observe(el));
}

/* ── Counter Animation ── */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.hero__stat-number');
  let animated = false;

  const animateCounters = () => {
    if (animated) return;
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'), 10);
      const duration = 2200;
      const start = performance.now();

      const update = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        counter.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(update);
        else counter.textContent = target;
      };

      requestAnimationFrame(update);
    });
    animated = true;
  };

  const heroPanel = document.querySelector('.hero__panel');
  if (heroPanel) {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setTimeout(animateCounters, 600);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(heroPanel);
  }
}

/* ── FAQ Accordion ── */
function initFAQ() {
  document.querySelectorAll('.faq__item').forEach(item => {
    const question = item.querySelector('.faq__question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq__item').forEach(other => {
        other.classList.remove('active');
        other.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ── Portfolio Filters ── */
function initPortfolioFilters() {
  const filters = document.querySelectorAll('.portfolio__filter');
  const items = document.querySelectorAll('.portfolio__item');

  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active'));
      filter.classList.add('active');

      const category = filter.getAttribute('data-filter');

      items.forEach((item, i) => {
        const itemCategory = item.getAttribute('data-category');
        const match = category === 'all' || itemCategory.includes(category);

        if (match) {
          item.classList.remove('hidden');
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px)';
          setTimeout(() => {
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, i * 60);
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

/* ── Forms ── */
function initForms() {
  const contactForm = document.getElementById('contactForm');
  const bookingForm = document.getElementById('bookingForm');
  const bookingDate = document.getElementById('bookingDate');

  if (bookingDate) {
    bookingDate.setAttribute('min', new Date().toISOString().split('T')[0]);
  }

  contactForm?.addEventListener('submit', e => {
    e.preventDefault();
    handleFormSubmit(contactForm, 'contactSuccess');
  });

  bookingForm?.addEventListener('submit', e => {
    e.preventDefault();
    handleFormSubmit(bookingForm, 'bookingSuccess');
  });
}

function handleFormSubmit(form, successId) {
  const successMsg = document.getElementById(successId);
  const submitBtn = form.querySelector('[type="submit"]');
  const originalHTML = submitBtn.innerHTML;

  submitBtn.innerHTML = 'Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    successMsg.hidden = false;
    submitBtn.innerHTML = originalHTML;
    submitBtn.disabled = false;
    form.reset();
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    setTimeout(() => { successMsg.hidden = true; }, 6000);
  }, 1400);
}
