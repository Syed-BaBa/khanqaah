/* ========================================
   KHANQAH AALIYA QADRIYA RASHIDIA
   JavaScript Functionality
   ======================================== */

document.addEventListener('DOMContentLoaded', function () {

  // ========== PAGE LOADER ==========
  const pageLoader = document.getElementById('pageLoader');
  window.addEventListener('load', function () {
    setTimeout(function () {
      pageLoader.classList.add('hidden');
    }, 1200);
  });

  // Fallback if load already fired
  if (document.readyState === 'complete') {
    setTimeout(function () {
      pageLoader.classList.add('hidden');
    }, 1200);
  }

  // ========== MOBILE MENU TOGGLE ==========
  const menuToggle = document.getElementById('menuToggle');
  const navList = document.getElementById('navList');
  const navOverlay = document.getElementById('navOverlay');

  function toggleMenu() {
    navList.classList.toggle('active');
    navOverlay.classList.toggle('active');
    document.body.style.overflow = navList.classList.contains('active') ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', toggleMenu);
  navOverlay.addEventListener('click', toggleMenu);

  // Close menu when a link is clicked (mobile)
  const navLinks = navList.querySelectorAll('a');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (navList.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  // ========== ACTIVE NAV LINK ==========
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-list a');

  function setActiveNav() {
    const scrollY = window.scrollY + 100;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navItems.forEach(function (item) {
          item.classList.remove('active');
          const href = item.getAttribute('href');
          if (href === '#' + sectionId) {
            item.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveNav);

  // ========== BACK TO TOP BUTTON ==========
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // ========== SCROLL ANIMATIONS ==========
  const animateElements = document.querySelectorAll('.animate-on-scroll');

  function handleScrollAnimations() {
    animateElements.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight - 80) {
        el.classList.add('visible');
      }
    });
  }

  // Run on page load
  handleScrollAnimations();
  // Run on scroll
  window.addEventListener('scroll', handleScrollAnimations);

  // ========== SMOOTH SCROLL FOR NAV LINKS ==========
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetEl.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ========== HEADER SHADOW ON SCROLL ==========
  const header = document.getElementById('header');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.4)';
    } else {
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    }
  });

  // ========== PARALLAX EFFECT ON HERO ==========
  const heroBg = document.querySelector('.hero-bg-overlay');
  if (heroBg) {
    window.addEventListener('scroll', function () {
      const scrolled = window.scrollY;
      if (scrolled < 800) {
        heroBg.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
      }
    });
  }

  // ========== COUNTER ANIMATION (IF NEEDED) ==========
  function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(function (counter) {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      function updateCounter() {
        current += step;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      }
      updateCounter();
    });
  }

  // ========== SERVICE CARDS STAGGER ANIMATION ==========
  const staggerCards = document.querySelectorAll('.service-card');
  staggerCards.forEach(function (card, index) {
    card.style.transitionDelay = (index * 0.15) + 's';
  });

  const consultancyCards = document.querySelectorAll('.consultancy-card');
  consultancyCards.forEach(function (card, index) {
    card.style.transitionDelay = (index * 0.15) + 's';
  });

});
