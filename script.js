(() => {
  'use strict';

  const THEME_KEY = 'vi-portfolio-theme';
  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     Theme Toggle (persisted, respects prefers-color-scheme on first visit)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      const next = theme === 'light' ? 'dark' : 'light';
      themeToggle.setAttribute('aria-label', `Switch to ${next} theme`);
      themeToggle.setAttribute('title', `Switch to ${next} theme`);
    }
  };

  const initialTheme =
    root.getAttribute('data-theme') ||
    localStorage.getItem(THEME_KEY) ||
    (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  const closeMobileNav = () => {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileNav.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileNav();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeMobileNav();
    });
  }

  /* ------------------------------------------------------------------------
     Active Navigation Highlight on Scroll
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-32% 0px -58% 0px', threshold: 0 }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));

    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY < 160) {
          navLinks.forEach((link) => link.classList.remove('is-active'));
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal (respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Project Category Filter
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const workCount = document.getElementById('work-count');

  const applyFilter = (category) => {
    let visible = 0;
    projectCards.forEach((card) => {
      const match = category === 'all' || card.dataset.category === category;
      card.classList.toggle('is-hidden', !match);
      if (match) visible += 1;
    });

    filterBtns.forEach((btn) => {
      const active = btn.dataset.filter === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (workCount) {
      workCount.textContent =
        category === 'all'
          ? `Showing ${visible} selected projects`
          : `Showing ${visible} in ${category === 'ai' ? 'AI & Agents' : category === 'devtools' ? 'Developer Tools' : 'Enterprise'}`;
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  /* ------------------------------------------------------------------------
     One-Click Copy Email
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  const EMAIL = 'vijaykumar.ingle01@gmail.com';
  let statusTimer;

  const setStatus = (msg) => {
    if (!copyStatus) return;
    copyStatus.textContent = msg;
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => {
      copyStatus.textContent = '';
    }, 3200);
  };

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(EMAIL);
        } else {
          const temp = document.createElement('textarea');
          temp.value = EMAIL;
          temp.setAttribute('readonly', '');
          temp.style.position = 'absolute';
          temp.style.left = '-9999px';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        setStatus('Copied to clipboard.');
      } catch {
        setStatus(EMAIL);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Progressive GitHub Metrics Hydration (silent fallback to static values)
     ------------------------------------------------------------------------ */
  const repoCountEl = document.getElementById('metric-repos');
  if (repoCountEl && typeof window.fetch === 'function') {
    window
      .fetch('https://api.github.com/users/vijaykumaringle', {
        headers: { Accept: 'application/vnd.github+json' }
      })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number' && data.public_repos > 0) {
          repoCountEl.textContent = `${data.public_repos}`;
        }
      })
      .catch(() => {
        /* Keep static fallback silently */
      });
  }
})();
