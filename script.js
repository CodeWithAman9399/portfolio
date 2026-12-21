(() => {
  'use strict';

  // Hanging lamp side pull-thread theme toggle (Dark <-> Light mode)
  const themePull = document.getElementById('themePull');
  const themeMeta = document.getElementById('themeColorMeta');

  if (themePull) {
    const applyTheme = (theme) => {
      const isLight = theme === 'light';
      if (isLight) {
        document.documentElement.dataset.theme = 'light';
      } else {
        delete document.documentElement.dataset.theme;
      }
      themePull.setAttribute('aria-checked', String(isLight));
      const label = isLight
        ? 'Pull thread to switch to dark mode'
        : 'Pull thread to switch to light mode';
      themePull.setAttribute('aria-label', label);
      themePull.setAttribute('title', label);
      if (themeMeta) themeMeta.content = isLight ? '#f4f6fb' : '#0b0f1a';
      try {
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
      } catch {
        // Ignore storage errors in private browsing
      }
    };

    const toggleThemeWithPull = () => {
      themePull.classList.add('is-pulled');
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      setTimeout(() => {
        applyTheme(next);
        themePull.classList.remove('is-pulled');
      }, 125);
    };

    // Sync initial aria state with pre-paint script
    applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

    // Drag-down pull thread AND click/tap/keyboard support
    let pointerId = null;
    let startY = 0;
    let pullDist = 0;
    let didDrag = false;

    const resetThread = () => {
      themePull.style.setProperty('--thread-pull', '0px');
      themePull.style.setProperty('--thread-scale', '1');
    };

    themePull.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      pointerId = e.pointerId;
      startY = e.clientY;
      pullDist = 0;
      didDrag = false;
      themePull.classList.add('is-dragging');
      themePull.setPointerCapture(pointerId);
    });

    themePull.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pointerId) return;
      pullDist = Math.max(0, Math.min(28, e.clientY - startY));
      if (pullDist > 6) didDrag = true;
      themePull.style.setProperty('--thread-pull', `${pullDist}px`);
      themePull.style.setProperty('--thread-scale', String(1 + pullDist / 70));
    });

    const endDrag = (e) => {
      if (e.pointerId !== pointerId) return;
      themePull.classList.remove('is-dragging');
      resetThread();
      try {
        themePull.releasePointerCapture(pointerId);
      } catch {
        // Ignore if already released
      }
      const draggedEnough = pullDist >= 12;
      pointerId = null;
      pullDist = 0;

      if (draggedEnough) {
        const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
        applyTheme(next);
      }
    };

    themePull.addEventListener('pointerup', endDrag);
    themePull.addEventListener('pointercancel', endDrag);

    themePull.addEventListener('click', (e) => {
      // Ignore synthetic click right after a drag pull
      if (didDrag) {
        didDrag = false;
        e.preventDefault();
        return;
      }
      toggleThemeWithPull();
    });
  }

  // Mobile navigation toggle
  const toggle = document.getElementById('tabToggle');
  const tabs = document.getElementById('tabs');

  if (toggle && tabs) {
    const closeMenu = () => {
      tabs.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const isOpen = tabs.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    tabs.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && tabs.classList.contains('open')) closeMenu();
    });
  }

  // Highlight active section tab on scroll
  const navLinks = Array.from(document.querySelectorAll('#tabs a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // Project category filter
  const projectGrid = document.getElementById('projectGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projectGrid .file-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      if (projectGrid) projectGrid.classList.toggle('is-filtered', filter !== 'all');

      projectCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Direct inbox delivery via FormSubmit AJAX (original email hidden from HTML/UI)
  const form = document.getElementById('contactForm');
  const status = document.getElementById('contactStatus');
  const submitBtn = document.getElementById('contactSubmitBtn');

  if (form && status) {
    // Paste your FormSubmit alias token here (from the activation email) to remove the encoded email completely.
    const FORMSUBMIT_TOKEN = '';
    const endpoint = `https://formsubmit.co/ajax/${FORMSUBMIT_TOKEN || atob('a3AxNzQ5MDQ0QGdtYWlsLmNvbQ==')}`;
    const submitLabel = submitBtn ? submitBtn.querySelector('span') : null;
    const defaultBtnText = submitLabel ? submitLabel.textContent : 'Send Message';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const showStatus = (type, text) => {
      status.hidden = false;
      status.className = `term-line ${type}`;
      status.textContent = text;
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Spam trap: ignore bots that fill the hidden honeypot field
      if (form.elements._honey && form.elements._honey.value) {
        form.reset();
        return;
      }

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !email || !message) {
        showStatus('error', '> error: please fill in name, email, and message.');
        return;
      }

      if (!emailPattern.test(email)) {
        showStatus('error', '> error: please enter a valid email address.');
        return;
      }

      if (window.location.protocol === 'file:') {
        showStatus(
          'error',
          '> note: direct send works once hosted (http/https). Please try on the live site or connect on LinkedIn.'
        );
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = 'Sending...';
      status.hidden = true;

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Portfolio inquiry from ${name}`,
            _template: 'table',
          }),
        });

        const data = await res.json().catch(() => ({}));
        const ok = res.ok && (data.success === true || data.success === 'true');

        if (ok) {
          showStatus('success', '> message sent! thanks — I will reply soon.');
          form.reset();
        } else if (data.message && /activat/i.test(data.message)) {
          showStatus(
            'error',
            '> form awaiting one-time inbox activation. please check your inbox or connect on LinkedIn.'
          );
        } else {
          showStatus(
            'error',
            '> could not send right now. please try again or connect on LinkedIn.'
          );
        }
      } catch {
        showStatus(
          'error',
          '> network error. please try again or connect on LinkedIn.'
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = defaultBtnText;
      }
    });
  }

  // Keep footer year current
  const yearEl = document.getElementById('year');
  if (yearEl) {
    const currentYear = new Date().getFullYear();
    if (currentYear >= 2026) yearEl.textContent = String(currentYear);
  }
})();
