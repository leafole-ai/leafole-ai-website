/* Leafole AI — progressive interaction layer. No dependencies. */
(() => {
  'use strict';

  const doc = document;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------
     Mobile navigation (disclosure / dialog pattern)
     ------------------------------------------------------------------ */
  const menuToggle = doc.querySelector('.menu-toggle');
  const mobileMenu = doc.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    const isOpen = () => menuToggle.getAttribute('aria-expanded') === 'true';

    const setMenu = (open) => {
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      mobileMenu.hidden = !open;
      doc.body.classList.toggle('menu-open', open);
    };

    menuToggle.addEventListener('click', () => {
      const open = !isOpen();
      setMenu(open);
      if (open) {
        const firstLink = mobileMenu.querySelector('a[href]');
        if (firstLink) firstLink.focus();
      }
    });

    mobileMenu.addEventListener('click', (event) => {
      if (event.target.closest('a[href]')) setMenu(false);
    });

    doc.addEventListener('keydown', (event) => {
      if (!isOpen()) return;
      if (event.key === 'Escape') {
        setMenu(false);
        menuToggle.focus();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = [menuToggle, ...mobileMenu.querySelectorAll('a[href], button:not([disabled])')];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    const desktopQuery = window.matchMedia('(min-width: 901px)');
    const handleViewportChange = (event) => {
      if (event.matches) setMenu(false);
    };
    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleViewportChange);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(handleViewportChange);
    }
  }

  /* ------------------------------------------------------------------
     Scroll reveals (CSS handles reduced motion)
     ------------------------------------------------------------------ */
  const revealElements = Array.from(doc.querySelectorAll('[data-reveal]'));

  if (revealElements.length) {
    const canObserve = 'IntersectionObserver' in window && !reduceMotion.matches;
    if (!canObserve) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -7% 0px', threshold: 0.06 }
      );
      revealElements.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------
     Active section highlighting in the primary navigation
     ------------------------------------------------------------------ */
  const navLinks = Array.from(doc.querySelectorAll('.nav__link[href^="#"]'));
  const spySections = navLinks
    .map((link) => doc.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (spySections.length && 'IntersectionObserver' in window) {
    const visibility = new Map();
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibility.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        let current = null;
        let highest = 0;
        spySections.forEach((section) => {
          const ratio = visibility.get(section) || 0;
          if (ratio > highest) {
            highest = ratio;
            current = section;
          }
        });
        navLinks.forEach((link) => {
          if (current && link.getAttribute('href') === '#' + current.id) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: [0, 0.05, 0.2, 0.45, 0.7, 1] }
    );
    spySections.forEach((section) => spyObserver.observe(section));
  }

  /* ------------------------------------------------------------------
     Public projects — rendered from data/projects.json when populated.
     The built-in empty state remains if the file is empty or unavailable.
     ------------------------------------------------------------------ */
  const projectsRoot = doc.querySelector('[data-projects]');

  if (projectsRoot) {
    const emptyState = projectsRoot.querySelector('[data-projects-empty]');
    const list = projectsRoot.querySelector('[data-projects-list]');
    const endpoint = projectsRoot.getAttribute('data-projects') || 'data/projects.json';

    const renderProjects = (projects) => {
      const entries = projects
        .filter((p) => p && typeof p.title === 'string' && p.title.trim())
        .slice(0, 24);

      if (!entries.length || !list) return;

      const fragment = doc.createDocumentFragment();

      entries.forEach((project, index) => {
        const item = doc.createElement('li');
        item.className = 'project';

        const hasLink = typeof project.href === 'string' && project.href.trim();
        const row = doc.createElement(hasLink ? 'a' : 'div');
        row.className = 'project__row' + (hasLink ? ' project__row--link' : '');

        if (hasLink) {
          row.href = project.href.trim();
          if (/^https?:\/\//i.test(project.href)) {
            row.target = '_blank';
            row.rel = 'noopener noreferrer';
          }
        }

        const meta = doc.createElement('span');
        meta.className = 'project__meta';
        const indexLabel = doc.createElement('span');
        indexLabel.className = 'project__index';
        indexLabel.textContent = String(index + 1).padStart(2, '0');
        const date = doc.createElement('span');
        date.className = 'project__date';
        date.textContent = project.date ? String(project.date) : '—';
        meta.append(indexLabel, date);

        const body = doc.createElement('div');
        body.className = 'project__body';
        const title = doc.createElement('h3');
        title.className = 'project__title';
        title.textContent = project.title.trim();
        body.appendChild(title);
        if (project.summary) {
          const summary = doc.createElement('p');
          summary.className = 'project__summary';
          summary.textContent = String(project.summary);
          body.appendChild(summary);
        }

        const aside = doc.createElement('span');
        aside.className = 'project__aside';
        const status = doc.createElement('span');
        status.className = 'project__status';
        const dot = doc.createElement('span');
        dot.className = 'project__status-dot';
        dot.setAttribute('aria-hidden', 'true');
        status.append(dot, doc.createTextNode(project.status ? String(project.status) : 'Listado'));
        aside.appendChild(status);
        if (hasLink) {
          const arrow = doc.createElement('span');
          arrow.className = 'project__arrow';
          arrow.setAttribute('aria-hidden', 'true');
          arrow.textContent = '↗';
          aside.appendChild(arrow);
        }

        row.append(meta, body, aside);
        item.appendChild(row);
        fragment.appendChild(item);
      });

      list.replaceChildren(fragment);
      list.hidden = false;
      if (emptyState) emptyState.hidden = true;
    };

    fetch(endpoint, { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('Project index unavailable');
        return response.json();
      })
      .then((data) => {
        const projects = Array.isArray(data) ? data : data && Array.isArray(data.projects) ? data.projects : [];
        renderProjects(projects);
      })
      .catch(() => {
        /* Intentionally silent: the static empty state is the fallback. */
      });
  }

  /* ------------------------------------------------------------------
     Current year
     ------------------------------------------------------------------ */
  doc.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
