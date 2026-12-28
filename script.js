(function () {
  'use strict';

  const PROJECT_DATA = {
    'movie-budget': {
      tag: 'Data Analysis',
      title: 'Movie Budget vs. Revenue Analysis',
      summary:
        'A historical statistical study evaluating the relationship between production budgets and worldwide box office revenue across more than a century of cinema (1915–2020).',
      metrics: [
        { value: '5,006', label: 'Films analyzed' },
        { value: '0.743', label: 'Budget–revenue corr.' },
        { value: '$3.12', label: 'Avg ROI per $1' }
      ],
      highlights: [
        'Cleaned and normalized 5,006 film records spanning 1915–2020 to ensure accurate financial comparisons.',
        'Built a linear regression model explaining 55.1% of box office revenue variance (R² = 0.551).',
        'Quantified a 66.9% profitability rate across the dataset and identified medium-budget films ($10M–$50M) as the strongest risk-adjusted tier.'
      ],
      stack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
      github: 'https://github.com/INFINITY-R13/Py-Day78'
    },
    'boston-housing': {
      tag: 'Data Analysis',
      title: 'Boston Housing Price Prediction',
      summary:
        'A multivariable linear regression pipeline predicting residential property prices across 13 socioeconomic and environmental features.',
      metrics: [
        { value: '506', label: 'Properties' },
        { value: '13', label: 'Predictive features' },
        { value: '~80%', label: 'R² test accuracy' }
      ],
      highlights: [
        'Evaluated key price drivers including average rooms, crime rate, pollution levels, and highway accessibility.',
        'Partitioned the dataset using a disciplined 80/20 train-test split to avoid data leakage.',
        'Applied log transformation to the target variable to normalize skew and improve model fit, reaching ~80% R² accuracy on unseen test data alongside interactive exploratory plots.'
      ],
      stack: ['Python', 'NumPy', 'Scikit-learn', 'Plotly'],
      github: 'https://github.com/INFINITY-R13/Py-Day81'
    },
    'play-store': {
      tag: 'Data Analysis',
      title: 'Google Play Store App Analytics',
      summary:
        'End-to-end data cleaning and exploratory analysis surfacing pricing, category, and user sentiment trends across the Android app ecosystem.',
      metrics: [
        { value: '10,841', label: 'Android apps' },
        { value: '12', label: 'Analyzed attributes' },
        { value: 'Plotly', label: 'Interactive charts' }
      ],
      highlights: [
        'Handled missing values, inconsistent formatting, and duplicate entries across 10,841 records covering ratings, reviews, size, installs, and pricing.',
        'Designed interactive Plotly visualizations comparing Free vs. Paid pricing strategies and category density.',
        'Distilled actionable product insights around rating distributions and monetization dynamics.'
      ],
      stack: ['Python', 'Pandas', 'Plotly', 'Jupyter Notebook'],
      github: 'https://github.com/INFINITY-R13/Py-Day76'
    },
    'ecommerce-stripe': {
      tag: 'Web Development',
      title: 'eCommerce Store with Stripe Payments',
      summary:
        'A full-stack online store built with Flask featuring catalog browsing, cart state, user authentication, order history, and live-ready Stripe checkout.',
      metrics: [
        { value: 'Flask', label: 'Backend framework' },
        { value: 'Stripe', label: 'Checkout API' },
        { value: 'Hashed', label: 'Secure auth' }
      ],
      highlights: [
        'Engineered responsive product catalog, shopping cart, and order management/history flows.',
        'Implemented user registration and login backed by secure password hashing.',
        'Integrated Stripe API checkout using environment-based key configuration for safe secret management.'
      ],
      stack: ['Python', 'Flask', 'HTML', 'CSS', 'Stripe API'],
      github: 'https://github.com/INFINITY-R13/Py-Day97'
    },
    'nasa-explorer': {
      tag: 'Web Development',
      title: 'NASA Space Explorer Web App',
      summary:
        'A responsive multi-section web application consuming live NASA Open APIs to explore space imagery, Martian terrain, and near-Earth asteroids.',
      metrics: [
        { value: '4 Rovers', label: 'Mars imagery' },
        { value: 'Live', label: 'NEO tracking' },
        { value: 'ES6+', label: 'Async Fetch API' }
      ],
      highlights: [
        'Consumes live NASA Open APIs via Fetch API and async/await for Astronomy Picture of the Day (APOD), Mars Rover imagery (4 rovers), and real-time Near Earth Object tracking.',
        'Crafted an animated glass-morphism interface with custom CSS3 layouts and clear hazard indicators.',
        'Added smooth full-resolution image viewing for effortless exploration on desktop and mobile screens.'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'NASA Open APIs'],
      github: 'https://github.com/INFINITY-R13/Py-Day96'
    }
  };

  /* -------------------------------------------------------
     Theme Toggle (Light / Dark + System Preference)
     ------------------------------------------------------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      const nextLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      themeToggle.setAttribute('aria-label', nextLabel);
      themeToggle.setAttribute('title', nextLabel);
    }
    if (persist) {
      try {
        localStorage.setItem('rs-theme', theme);
      } catch (e) {
        /* ignore storage errors */
      }
    }
  }

  applyTheme(root.getAttribute('data-theme') || 'light', false);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSchemeChange = (e) => {
      try {
        if (!localStorage.getItem('rs-theme')) {
          applyTheme(e.matches ? 'dark' : 'light', false);
        }
      } catch (err) {
        applyTheme(e.matches ? 'dark' : 'light', false);
      }
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onSchemeChange);
    }
  }

  /* -------------------------------------------------------
     Mobile Menu
     ------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMobileMenu() {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileMenu.classList.toggle('open', !isOpen);
      mobileMenu.setAttribute('aria-hidden', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  /* -------------------------------------------------------
     Scroll Progress Bar & Active Nav Link
     ------------------------------------------------------- */
  const navProgress = document.getElementById('navProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (navProgress) {
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      navProgress.style.width = `${pct}%`;
    }

    const probe = scrollTop + 140;
    let activeId = '';
    for (const sec of sections) {
      if (sec.offsetTop <= probe) {
        activeId = `#${sec.id}`;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === activeId);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

  /* -------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* -------------------------------------------------------
     Segmented Filter Control (Projects)
     ------------------------------------------------------- */
  const segButtons = Array.from(document.querySelectorAll('.seg-btn'));
  const segThumb = document.getElementById('segmentedThumb');
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  function positionThumb(activeBtn) {
    if (!segThumb || !activeBtn) return;
    segThumb.style.width = `${activeBtn.offsetWidth}px`;
    segThumb.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
  }

  function applyProjectFilter(filter, clickedBtn) {
    segButtons.forEach((btn) => {
      const isActive = btn === clickedBtn;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
    positionThumb(clickedBtn);

    projectCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      const show = filter === 'all' || category === filter;
      card.classList.toggle('is-hidden', !show);
      if (show) {
        card.classList.add('is-visible');
      }
      if (card.getAttribute('data-project') === 'movie-budget') {
        card.classList.toggle('featured-wide', filter === 'all');
      }
    });
  }

  if (segButtons.length > 0) {
    const initialActive = segButtons.find((b) => b.classList.contains('active')) || segButtons[0];
    requestAnimationFrame(() => positionThumb(initialActive));
    window.addEventListener('resize', () => {
      const current = segButtons.find((b) => b.classList.contains('active'));
      positionThumb(current);
    });
    segButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyProjectFilter(btn.getAttribute('data-filter'), btn);
      });
    });
  }

  /* -------------------------------------------------------
     Case Study Modal
     ------------------------------------------------------- */
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalDone = document.getElementById('modalDone');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalMetrics = document.getElementById('modalMetrics');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalStack = document.getElementById('modalStack');
  const modalGithub = document.getElementById('modalGithub');
  let lastFocusedEl = null;

  function openProjectModal(projectId) {
    const data = PROJECT_DATA[projectId];
    if (!data || !modal) return;

    lastFocusedEl = document.activeElement;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalMetrics.innerHTML = data.metrics
      .map(
        (m) =>
          `<div class="modal-metric-box"><strong>${m.value}</strong><span>${m.label}</span></div>`
      )
      .join('');

    modalHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join('');
    modalStack.innerHTML = data.stack.map((tech) => `<span>${tech}</span>`).join('');
    modalGithub.href = data.github;

    modal.hidden = false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => {
      if (modalClose) modalClose.focus();
    });
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-open-modal'));
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalDone) modalDone.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeMobileMenu();
    }
  });

  /* -------------------------------------------------------
     Copy Email + Toast Feedback
     ------------------------------------------------------- */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'ixzeror@yahoo.com';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        showToast('Email copied to clipboard');
      } catch (e) {
        showToast(email);
      }
    });
  }

  /* -------------------------------------------------------
     Footer Year
     ------------------------------------------------------- */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
