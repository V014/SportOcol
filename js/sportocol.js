/* ==========================================================================
   SportOcol Interactive Controller v2.0 (Zero Dependencies)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Verified Content Catalog (11 Services, 3 Audience Pillars, 4 Pages)
     ------------------------------------------------------------------------ */
  const SERVICES = [
    {
      id: 'sport-event-management',
      num: '01',
      title: 'Sport Event Management',
      category: 'Events',
      summary: 'Competitions, Recreation, Tourism, Preparation.',
      overview:
        'End-to-end operational planning and delivery for sporting competitions, community recreation initiatives, sports tourism activations, and pre-event readiness.',
      deliverables: [
        'Competition scheduling & tournament operations',
        'Recreation & grassroots participation programs',
        'Sports tourism packaging & destination logistics',
        'Pre-event readiness audits and contingency planning'
      ],
      audience: 'National federations, clubs, ministries & event hosts'
    },
    {
      id: 'strategic-plan-management',
      num: '02',
      title: 'Strategic Plan Management',
      category: 'Strategy',
      summary: 'Development, Implementation and Evaluation.',
      overview:
        'Structured multi-year strategy frameworks built to move sports organizations from ambition to measurable institutional performance.',
      deliverables: [
        'Multi-year strategic plan development & roadmaps',
        'KPI framework design and execution tracking',
        'Stakeholder alignment workshops',
        'Annual evaluation reviews & course correction'
      ],
      audience: 'Sporting bodies, government departments & academies'
    },
    {
      id: 'technology-management',
      num: '03',
      title: 'Technology Management',
      category: 'Performance',
      summary: 'Athlete progress, Athlete performance report, Athlete efficiency.',
      overview:
        'Modern performance-tracking workflows translating training and competition data into clear, actionable reporting for coaches and decision makers.',
      deliverables: [
        'Athlete progress monitoring systems',
        'Structured athlete performance reports',
        'Efficiency & workload analysis dashboards',
        'Digital tool selection & adoption advisory'
      ],
      audience: 'Clubs, national squads & high-performance coaches'
    },
    {
      id: 'media-broadcast-contracts',
      num: '04',
      title: 'Media and Broadcast Contracts',
      category: 'Commercial',
      summary: 'Presentations compilation, Public appearance overlook, Press releases management.',
      overview:
        'Disciplined media and communications positioning that elevates organizational credibility and strengthens broadcast/commercial negotiations.',
      deliverables: [
        'Executive presentation & pitch-deck compilation',
        'Public appearance coordination and oversight',
        'Press release drafting and media distribution',
        'Broadcast rights readiness advisory'
      ],
      audience: 'Leagues, athletes, federations & commercial teams'
    },
    {
      id: 'facilities-management',
      num: '05',
      title: "Facilities' Management",
      category: 'Infrastructure',
      summary:
        'Stadia and Arena, Sports Clubs: Designs, Construction, Maintenance, Upgrading, Rights Holding, Luxury Suites, Personal Seat Licenses.',
      overview:
        'Comprehensive lifecycle advisory for stadia, arenas, and sports clubs—balancing venue quality, sustainability, and commercial seat/rights monetization.',
      deliverables: [
        'Venue design, construction & upgrade oversight',
        'Preventive maintenance & operational standards',
        'Rights-holding & naming-rights structuring',
        'Luxury suites & Personal Seat License (PSL) planning'
      ],
      audience: "Facilities' owners, municipalities & club boards"
    },
    {
      id: 'sponsorship-partnership-management',
      num: '06',
      title: 'Sponsorship and Partnership Management',
      category: 'Commercial',
      summary: 'Sourcing, Management, Servicing, Evaluating: Sustainability.',
      overview:
        'Building durable, mutually valuable partnerships between sport properties and corporate sponsors with clear servicing and ROI accountability.',
      deliverables: [
        'Prospect sourcing & commercial proposal packaging',
        'Partner onboarding & active rights servicing',
        'Sponsorship impact & sustainability evaluation',
        'Long-term renewal & retention strategy'
      ],
      audience: 'Sponsors, rights holders, clubs & event organizers'
    },
    {
      id: 'team-colour-management',
      num: '07',
      title: 'Team Colour Management',
      category: 'Branding',
      summary: 'Designs and Merchandising.',
      overview:
        'Cohesive visual identity systems for teams and sporting organizations—from kit direction and brand colors to merchandise programs fans want to wear.',
      deliverables: [
        'Team identity & color architecture systems',
        'Kit & apparel design direction',
        'Merchandising rollout & product positioning',
        'Matchday visual consistency guidelines'
      ],
      audience: 'Clubs, leagues, school teams & tournaments'
    },
    {
      id: 'sport-curricula',
      num: '08',
      title: 'Sport Curricula',
      category: 'Strategy',
      summary: 'Design and program reviews.',
      overview:
        'Modern physical education and sport-development curricula engineered for schools, colleges, and structured youth pathways.',
      deliverables: [
        'Age-appropriate sport curriculum design',
        'Existing program quality & outcome reviews',
        'Educator alignment & delivery guides',
        'Assessment benchmarks and progression pathways'
      ],
      audience: 'Education institutions, ministries & academies'
    },
    {
      id: 'career-coaching',
      num: '09',
      title: 'Career Coaching',
      category: 'Performance',
      summary: 'Resume, cover letters etc.',
      overview:
        'Practical career-readiness guidance helping athletes, coaches, and sports professionals present their capabilities clearly to employers and scouts.',
      deliverables: [
        'Sports-focused resume & CV structuring',
        'Targeted cover letter crafting',
        'Personal positioning & application review',
        'Interview preparation coaching'
      ],
      audience: 'Athletes, graduates, coaches & sport administrators'
    },
    {
      id: 'laws-regulation-management',
      num: '10',
      title: 'Laws and Regulation Management',
      category: 'Governance',
      summary: 'Government, Religious bodies, Private organisations.',
      overview:
        'Policy alignment and regulatory advisory ensuring sport programs operate cleanly within statutory, institutional, and private governance requirements.',
      deliverables: [
        'Governance & policy compliance reviews',
        'Government sports framework alignment',
        'Religious & community institution guidelines',
        'Private organization sport policy drafting'
      ],
      audience: 'Government, religious bodies & private organizations'
    },
    {
      id: 'general-management',
      num: '11',
      title: 'General Management',
      category: 'Governance',
      summary: 'Organizational Structures of Governing Bodies, Human resource, Risks.',
      overview:
        'Foundational executive advisory to strengthen governing-body org charts, workforce capability, and enterprise risk discipline across sport.',
      deliverables: [
        'Governing body organizational restructuring',
        'Human resource role clarity & planning',
        'Risk identification & mitigation matrices',
        'Operational SOP standardization'
      ],
      audience: 'National federations, executive boards & sports clubs'
    }
  ];

  const SEARCH_INDEX = [
    ...SERVICES.map((s) => ({
      title: s.title,
      desc: s.summary,
      tag: s.category,
      href: `services.html?service=${encodeURIComponent(s.id)}`
    })),
    {
      title: 'Institutes',
      desc: 'Government Departments & Education Institutions',
      tag: 'Audience',
      href: 'index.html#audience'
    },
    {
      title: 'Sporting Bodies',
      desc: 'National Sport Organizations, Clubs & Professional Sports Leagues',
      tag: 'Audience',
      href: 'index.html#audience'
    },
    {
      title: 'Providers',
      desc: "Facilities' Owners, Sponsors and Partners",
      tag: 'Audience',
      href: 'index.html#audience'
    },
    {
      title: 'About SportOcol',
      desc: 'Vision, Mission, 6 Core Values & Malawi-first consulting story',
      tag: 'Page',
      href: 'about.html'
    },
    {
      title: 'Contact & Request Callback',
      desc: 'P. O. Box 1738, Blantyre · sportocolsc@gmail.com',
      tag: 'Page',
      href: 'contact_us.html'
    }
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Utility: Toast
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  /* ------------------------------------------------------------------------
     Header Scroll State & Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initNav() {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('[data-menu-toggle]');
    const drawer = document.querySelector('[data-mobile-drawer]');
    const closeBtns = document.querySelectorAll('[data-menu-close]');

    const onScroll = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const setDrawerOpen = (open) => {
      if (!drawer || !toggle) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('scroll-locked', open);
    };

    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        setDrawerOpen(!drawer.classList.contains('is-open'));
      });
      closeBtns.forEach((btn) => btn.addEventListener('click', () => setDrawerOpen(false)));
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawerOpen(false));
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer?.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Global Quick Search Overlay (Ctrl+K / /)
     ------------------------------------------------------------------------ */
  function initSearch() {
    const triggers = document.querySelectorAll('[data-search-open]');
    if (!triggers.length) return;

    const overlay = document.createElement('div');
    overlay.className = 'search-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Search SportOcol');
    overlay.innerHTML = `
      <div class="search-overlay__backdrop" data-search-close></div>
      <div class="search-overlay__dialog">
        <div class="search-overlay__bar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input type="search" class="search-overlay__input" placeholder="Search services, audiences, or pages..." aria-label="Search query" />
          <button type="button" class="search-overlay__esc" data-search-close>ESC</button>
        </div>
        <div class="search-overlay__results" role="list"></div>
      </div>
    `;
    document.body.appendChild(overlay);

    const input = overlay.querySelector('.search-overlay__input');
    const resultsEl = overlay.querySelector('.search-overlay__results');

    const renderResults = (query) => {
      const q = query.trim().toLowerCase();
      const matches = q
        ? SEARCH_INDEX.filter(
            (item) =>
              item.title.toLowerCase().includes(q) ||
              item.desc.toLowerCase().includes(q) ||
              item.tag.toLowerCase().includes(q)
          )
        : SEARCH_INDEX.slice(0, 7);

      if (!matches.length) {
        resultsEl.innerHTML = `<div class="search-empty">No matches for “${query.replace(/[<>&"]/g, '')}”. Try “sponsorship”, “event”, or “facilities”.</div>`;
        return;
      }

      resultsEl.innerHTML = matches
        .map(
          (item) => `
          <a href="${item.href}" class="search-result" role="listitem">
            <div>
              <div class="search-result__title">${item.title}</div>
              <div class="search-result__desc">${item.desc}</div>
            </div>
            <span class="search-result__tag">${item.tag}</span>
          </a>
        `
        )
        .join('');
    };

    const open = () => {
      overlay.classList.add('is-open');
      document.body.classList.add('scroll-locked');
      renderResults(input.value);
      setTimeout(() => input.focus(), 60);
    };
    const close = () => {
      overlay.classList.remove('is-open');
      document.body.classList.remove('scroll-locked');
    };

    triggers.forEach((btn) => btn.addEventListener('click', open));
    overlay.querySelectorAll('[data-search-close]').forEach((el) => el.addEventListener('click', close));
    input.addEventListener('input', () => renderResults(input.value));

    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        overlay.classList.contains('is-open') ? close() : open();
      } else if (e.key === '/' && !typing && !overlay.classList.contains('is-open')) {
        e.preventDefault();
        open();
      } else if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
        close();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Progress Rail & IntersectionObserver Reveals
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    const bar = document.querySelector('.scroll-rail__bar');
    if (bar) {
      const updateBar = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        bar.style.transform = `scaleX(${pct})`;
      };
      window.addEventListener('scroll', updateBar, { passive: true });
      window.addEventListener('resize', updateBar, { passive: true });
      updateBar();
    }

    const revealItems = document.querySelectorAll('.reveal');
    if (!revealItems.length) return;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------------
     Subtle Parallax on Hero Figure (Desktop only)
     ------------------------------------------------------------------------ */
  function initParallax() {
    if (prefersReducedMotion) return;
    const figure = document.querySelector('[data-parallax-figure]');
    if (!figure) return;

    const mq = window.matchMedia('(min-width: 980px)');
    let ticking = false;
    let pointerX = 0;
    let pointerY = 0;

    const apply = () => {
      ticking = false;
      if (!mq.matches) {
        figure.style.transform = '';
        return;
      }
      const scrollShift = Math.min(48, window.scrollY * 0.08);
      figure.style.transform = `translate3d(${pointerX * 10}px, ${scrollShift + pointerY * 8}px, 0)`;
    };

    const request = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(apply);
      }
    };

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener(
      'mousemove',
      (e) => {
        if (!mq.matches) return;
        pointerX = (e.clientX / window.innerWidth - 0.5) * -1;
        pointerY = (e.clientY / window.innerHeight - 0.5) * -1;
        request();
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     Audience Lane Switcher (Tabs + Keyboard Arrows)
     ------------------------------------------------------------------------ */
  function initAudienceTabs() {
    document.querySelectorAll('[data-audience-tabs]').forEach((root) => {
      const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
      const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));

      const activate = (index) => {
        tabs.forEach((t, i) => {
          const active = i === index;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
          t.tabIndex = active ? 0 : -1;
        });
        panels.forEach((p, i) => {
          const active = i === index;
          p.classList.toggle('is-active', active);
          p.hidden = !active;
        });
      };

      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => activate(idx));
        tab.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            const next = (idx + 1) % tabs.length;
            activate(next);
            tabs[next].focus();
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            const prev = (idx - 1 + tabs.length) % tabs.length;
            activate(prev);
            tabs[prev].focus();
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Services Catalog, Category Filter & Detail Slide-Over Drawer
     ------------------------------------------------------------------------ */
  function initServicesCatalog() {
    const grid = document.querySelector('[data-services-grid]');
    if (!grid) return;

    const filterBtns = Array.from(document.querySelectorAll('[data-filter]'));
    const searchInput = document.querySelector('[data-catalog-search]');
    const countEl = document.querySelector('[data-catalog-count]');
    const drawer = document.querySelector('[data-service-drawer]');
    const drawerBody = document.querySelector('[data-drawer-body]');
    const drawerCta = document.querySelector('[data-drawer-cta]');
    const closeEls = document.querySelectorAll('[data-drawer-close]');

    // Render all 11 service cards
    grid.innerHTML = SERVICES.map(
      (s, idx) => `
      <button type="button" class="svc-card reveal reveal-delay-${(idx % 3) + 1}" data-service-id="${s.id}" data-category="${s.category}">
        <div>
          <div class="svc-card__head">
            <span class="svc-card__num">${s.num}</span>
            <span class="svc-card__cat">${s.category}</span>
          </div>
          <h3 class="svc-card__title">${s.title}</h3>
          <p class="svc-card__desc">${s.summary}</p>
        </div>
        <div class="svc-card__foot">
          <span>View Scope</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
          </svg>
        </div>
      </button>
    `
    ).join('');

    const cards = Array.from(grid.querySelectorAll('.svc-card'));
    let activeFilter = 'All';

    const updateVisibility = () => {
      const q = (searchInput?.value || '').trim().toLowerCase();
      let shown = 0;
      cards.forEach((card) => {
        const svc = SERVICES.find((s) => s.id === card.dataset.serviceId);
        const matchCat = activeFilter === 'All' || card.dataset.category === activeFilter;
        const matchQuery =
          !q ||
          svc.title.toLowerCase().includes(q) ||
          svc.summary.toLowerCase().includes(q) ||
          svc.overview.toLowerCase().includes(q) ||
          svc.category.toLowerCase().includes(q);
        const visible = matchCat && matchQuery;
        card.classList.toggle('is-hidden', !visible);
        if (visible) {
          card.classList.add('is-visible');
          shown++;
        }
      });
      if (countEl) {
        countEl.textContent = `SHOWING ${String(shown).padStart(2, '0')} / ${String(SERVICES.length).padStart(2, '0')}`;
      }
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        updateVisibility();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', updateVisibility);
    }

    const closeDrawer = () => {
      if (!drawer) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('scroll-locked');
    };

    const openDrawer = (serviceId) => {
      const svc = SERVICES.find((s) => s.id === serviceId);
      if (!svc || !drawer || !drawerBody) return;
      drawerBody.innerHTML = `
        <div class="eyebrow">${svc.num} · ${svc.category}</div>
        <h2 class="detail-drawer__title">${svc.title}</h2>
        <p style="color: var(--ink-secondary); margin: 0 0 1.25rem; font-size: 1rem;">${svc.overview}</p>
        <div class="mono-meta" style="color: var(--brand-crimson); font-weight: 600;">Key Scope & Deliverables</div>
        <ul class="detail-list">
          ${svc.deliverables.map((d) => `<li><span>${d}</span></li>`).join('')}
        </ul>
        <div style="margin-top: 1.5rem; padding: 1rem; background: var(--surface-studio); border-radius: var(--radius-xs);">
          <div class="mono-meta" style="color: var(--ink-muted); margin-bottom: 0.25rem;">Ideal For</div>
          <strong style="font-size: 0.94rem;">${svc.audience}</strong>
        </div>
      `;
      if (drawerCta) {
        drawerCta.href = `contact_us.html?service=${encodeURIComponent(svc.title)}`;
      }
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('scroll-locked');
    };

    cards.forEach((card) => {
      card.addEventListener('click', () => openDrawer(card.dataset.serviceId));
    });
    closeEls.forEach((el) => el.addEventListener('click', closeDrawer));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer?.classList.contains('is-open')) closeDrawer();
    });

    // Check URL ?service= parameter to auto-open drawer
    const params = new URLSearchParams(window.location.search);
    const linked = params.get('service');
    if (linked) {
      const match = SERVICES.find((s) => s.id === linked);
      if (match) setTimeout(() => openDrawer(match.id), 180);
    }

    updateVisibility();
    // Re-reveal newly injected cards immediately when visible
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      cards.forEach((c) => io.observe(c));
    } else {
      cards.forEach((c) => c.classList.add('is-visible'));
    }
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation, Pre-fill & Mailto / Copy Summary
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.querySelector('#callback-form');
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    const emailParam = params.get('email');

    const serviceSelect = form.querySelector('#field-service');
    if (serviceSelect && serviceParam) {
      const opt = Array.from(serviceSelect.options).find(
        (o) => o.value.toLowerCase() === serviceParam.toLowerCase()
      );
      if (opt) serviceSelect.value = opt.value;
    }

    const emailInput = form.querySelector('#field-email');
    if (emailInput && emailParam) {
      emailInput.value = emailParam;
    }

    const successPanel = document.querySelector('#form-success');
    const mailtoLink = document.querySelector('#form-mailto');
    const copyBtn = document.querySelector('#form-copy-summary');

    const setError = (id, msg) => {
      const input = form.querySelector(`#${id}`);
      const field = input?.closest('.field');
      const err = field?.querySelector('.field__error');
      if (field) field.classList.toggle('has-error', Boolean(msg));
      if (err) err.textContent = msg || '';
    };

    let lastSummary = '';

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#field-name').value.trim();
      const phone = form.querySelector('#field-phone').value.trim();
      const email = form.querySelector('#field-email').value.trim();
      const service = serviceSelect?.value || 'General Inquiry';
      const message = form.querySelector('#field-message').value.trim();

      let valid = true;
      setError('field-name', name.length < 2 ? 'Please enter your name.' : '');
      if (name.length < 2) valid = false;

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      setError('field-email', !emailOk ? 'Please enter a valid email address.' : '');
      if (!emailOk) valid = false;

      setError('field-message', message.length < 10 ? 'Please share a brief note (at least 10 characters).' : '');
      if (message.length < 10) valid = false;

      if (!valid) {
        showToast('Please check the highlighted fields');
        return;
      }

      lastSummary = [
        `Name: ${name}`,
        `Phone: ${phone || 'Not provided'}`,
        `Email: ${email}`,
        `Topic: ${service}`,
        '',
        `Message:\n${message}`
      ].join('\n');

      const subject = `SportOcol Consultation Request — ${service}`;
      if (mailtoLink) {
        mailtoLink.href = `mailto:sportocolsc@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastSummary)}`;
      }
      if (successPanel) {
        successPanel.classList.add('is-visible');
        successPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      showToast('Inquiry ready to send');
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (!lastSummary) return;
        navigator.clipboard?.writeText(lastSummary).then(
          () => showToast('Inquiry summary copied'),
          () => showToast('Select text manually to copy')
        );
      });
    }
  }

  /* ------------------------------------------------------------------------
     One-Click Copy Buttons (Contact Info)
     ------------------------------------------------------------------------ */
  function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.dataset.copy;
        navigator.clipboard?.writeText(value).then(
          () => showToast(`Copied: ${value}`),
          () => showToast(value)
        );
      });
    });
  }

  /* ------------------------------------------------------------------------
     Footer Quick-Email Handoff & Dynamic Year
     ------------------------------------------------------------------------ */
  function initFooterForm() {
    document.querySelectorAll('[data-footer-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const val = (input?.value || '').trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          showToast('Enter a valid email address');
          input?.focus();
          return;
        }
        window.location.href = `contact_us.html?email=${encodeURIComponent(val)}`;
      });
    });

    const year = new Date().getFullYear();
    document.querySelectorAll('[data-year]').forEach((el) => {
      el.textContent = String(year);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initSearch();
    initScrollEffects();
    initParallax();
    initAudienceTabs();
    initServicesCatalog();
    initContactForm();
    initCopyButtons();
    initFooterForm();
  });
})();
