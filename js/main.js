/* ================================================
   MINDFUL DAWN — Main JavaScript
   ================================================ */

(function () {
  'use strict';

  // ============================================
  // 1. SCROLL PROGRESS BAR
  // ============================================
  const scrollProgress = document.getElementById('scrollProgress');

  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';
  }

  // ============================================
  // 2. STICKY NAVBAR
  // ============================================
  const siteHeader = document.getElementById('siteHeader');
  const SCROLL_THRESHOLD = 60;

  function handleNavbarScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  }

  // Combined scroll handler for performance
  function onScroll() {
    updateScrollProgress();
    handleNavbarScroll();
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ============================================
  // 3. MOBILE NAV TOGGLE
  // ============================================
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ============================================
  // 4. ROUTINE TYPE SELECTOR (TABS)
  // ============================================
  const tabs = document.querySelectorAll('.routine-type__tab');
  const panels = document.querySelectorAll('.routine-type__panel');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const targetTab = this.getAttribute('data-tab');

      // Update tab states
      tabs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      this.classList.add('active');
      this.setAttribute('aria-selected', 'true');

      // Update panel visibility
      panels.forEach(function (panel) {
        panel.classList.remove('active');
        panel.hidden = true;
      });

      const targetPanel = document.getElementById('panel-' + targetTab);
      if (targetPanel) {
        targetPanel.classList.add('active');
        targetPanel.hidden = false;
      }
    });

    // Keyboard navigation for tabs
    tab.addEventListener('keydown', function (e) {
      const tabList = Array.from(tabs);
      const currentIndex = tabList.indexOf(this);
      let newIndex;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        newIndex = (currentIndex + 1) % tabList.length;
        tabList[newIndex].focus();
        tabList[newIndex].click();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        newIndex = (currentIndex - 1 + tabList.length) % tabList.length;
        tabList[newIndex].focus();
        tabList[newIndex].click();
      }
    });
  });

  // ============================================
  // 5. FAQ ACCORDION
  // ============================================
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');

    question.addEventListener('click', function () {
      const isActive = item.classList.contains('active');

      // Close all items first (one-at-a-time)
      faqItems.forEach(function (faqItem) {
        faqItem.classList.remove('active');
        const faqAnswer = faqItem.querySelector('.faq__answer');
        const faqQuestion = faqItem.querySelector('.faq__question');
        faqAnswer.style.maxHeight = null;
        faqQuestion.setAttribute('aria-expanded', 'false');
      });

      // Open clicked item (if it wasn't already open)
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        question.setAttribute('aria-expanded', 'true');
      }
    });

    // Keyboard accessibility
    question.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        question.click();
      }
    });
  });

  // ============================================
  // 6. SCROLL REVEAL (IntersectionObserver)
  // ============================================
  function initScrollReveal() {
    // Only enable reveal animations if IntersectionObserver is available
    if (!('IntersectionObserver' in window)) return;
    
    // Signal to CSS that JS-based reveals are ready
    document.body.classList.add('js-reveal-ready');
    
    // Add 'reveal' class to elements that should animate in
    const revealTargets = document.querySelectorAll(
      '.benefit-card, .mistake-card, .timeline__item, .tip-card, .faq__item, ' +
      '.section__header, .routine-type__panel-inner, .final-cta__inner'
    );

    revealTargets.forEach(function (el) {
      el.classList.add('reveal');
    });

    // Create observer
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ============================================
  // 7. SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ============================================
  // 8. STAGGER REVEAL FOR GRIDS
  // ============================================
  function addStaggerDelay() {
    const grids = document.querySelectorAll('.benefits__grid, .mistakes__grid, .tips__grid, .faq__list');

    grids.forEach(function (grid) {
      const items = grid.querySelectorAll('.reveal');
      items.forEach(function (item, index) {
        item.style.transitionDelay = (index * 0.08) + 's';
      });
    });

    // Timeline items stagger
    const timelineItems = document.querySelectorAll('.timeline__item.reveal');
    timelineItems.forEach(function (item, index) {
      item.style.transitionDelay = (index * 0.12) + 's';
    });
  }

  // ============================================
  // 9. DARK MODE TOGGLE
  // ============================================
  const themeToggle = document.getElementById('themeToggle');
  const THEME_KEY = 'mindful-dawn-theme';

  function getPreferredTheme() {
    // Check localStorage first
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) return saved;

    // Then check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }

    return 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  function initTheme() {
    const theme = getPreferredTheme();
    applyTheme(theme);

    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-theme');
        const newTheme = current === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
      });
    }

    // Listen for system theme changes
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
        // Only auto-switch if user hasn't manually chosen
        if (!localStorage.getItem(THEME_KEY)) {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      });
    }
  }

  // ============================================
  // INITIALIZE
  // ============================================
  // Run on page load
  initTheme();
  onScroll();
  initScrollReveal();
  addStaggerDelay();

})();
