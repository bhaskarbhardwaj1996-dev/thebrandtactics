/* ==========================================================================
   TheBrandTactics — Main Interaction Layer
   ========================================================================== */

// Get your free key in 60 seconds at https://web3forms.com using info@thebrandtactics.com
const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';

document.addEventListener('DOMContentLoaded', () => {
  initLucide();
  initNavbar();
  initMobileDrawer();
  initPillars();
  initServicesExplorer();
  initWebEngineering();
  initResultsDashboard();
  initCaseStudies();
  initIndustries();
  initProcess();
  initContactForm();
  initCopyEmail();
  initCounters();
  initReveal();
  initAdvancedMotion();
  initSpotlightCards();
  initMobileSliders();
});

function initLucide() {
  if (window.lucide) {
    try { window.lucide.createIcons(); } catch (e) {}
  }
}

/* ---------------------------------------------------------------------------
   Navbar scroll state + smooth scroll CTA
--------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 12) navbar.classList.add('is-scrolled');
    else navbar.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = navLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(sec => observer.observe(sec));
  }
}

/* ---------------------------------------------------------------------------
   Mobile Drawer
--------------------------------------------------------------------------- */
function initMobileDrawer() {
  const drawer = document.getElementById('mobileDrawer');
  const btn = document.getElementById('hamburgerBtn');

  const open = () => {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    btn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();
  };
  const close = () => {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (window.__lenis) window.__lenis.start();
  };

  btn.addEventListener('click', () => {
    drawer.classList.contains('is-open') ? close() : open();
  });

  drawer.querySelectorAll('[data-close-drawer]').forEach(el => {
    el.addEventListener('click', close);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) close();
  });
}

/* ---------------------------------------------------------------------------
   Core Value Pillars
--------------------------------------------------------------------------- */
function initPillars() {
  const grid = document.getElementById('pillarsGrid');
  grid.innerHTML = SITE_DATA.pillars.map(p => `
    <div class="pillar-card">
      <span class="pillar-index">${escapeHtml(p.index)} /</span>
      <h3>${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.desc)}</p>
    </div>
  `).join('');
}

/* ---------------------------------------------------------------------------
   Services Explorer (tabs)
--------------------------------------------------------------------------- */
function initServicesExplorer() {
  const tabsEl = document.getElementById('servicesTabs');
  const panelsEl = document.getElementById('servicesPanels');

  tabsEl.innerHTML = SITE_DATA.services.map((s, i) => `
    <button class="service-tab${i === 0 ? ' is-active' : ''}"
      role="tab"
      id="tab-${s.key}"
      aria-selected="${i === 0}"
      aria-controls="panel-${s.key}"
      data-key="${s.key}">
      <span class="tab-index">${escapeHtml(s.index)}</span>
      <span>${escapeHtml(s.title)}</span>
    </button>
  `).join('');

  panelsEl.innerHTML = SITE_DATA.services.map((s, i) => `
    <div class="service-panel${i === 0 ? ' is-active' : ''}" id="panel-${s.key}" role="tabpanel" aria-labelledby="tab-${s.key}">
      <div class="panel-head">
        <div>
          <h3>${escapeHtml(s.index)}. ${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.summary)}</p>
        </div>
      </div>
      <div class="panel-items">
        ${s.items.map(item => `
          <div class="service-item-card">
            <h4>${escapeHtml(item.name)}</h4>
            <p>${escapeHtml(item.desc)}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  const tabs = Array.from(tabsEl.querySelectorAll('.service-tab'));
  const panels = Array.from(panelsEl.querySelectorAll('.service-panel'));

  function activate(key) {
    tabs.forEach(t => {
      const active = t.dataset.key === key;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    panels.forEach(p => {
      p.classList.toggle('is-active', p.id === `panel-${key}`);
    });
  }

  tabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.service-tab');
    if (!btn) return;
    activate(btn.dataset.key);
  });

  tabsEl.addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const currentIndex = tabs.findIndex(t => t.classList.contains('is-active'));
    let nextIndex = currentIndex;
    if (e.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
    if (e.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    activate(tabs[nextIndex].dataset.key);
  });
}

/* ---------------------------------------------------------------------------
   Enterprise Web Engineering Showcase
--------------------------------------------------------------------------- */
function initWebEngineering() {
  const standardsEl = document.getElementById('webStandardsBar');
  const selectorEl = document.getElementById('webProjectSelector');
  const stageEl = document.getElementById('webProjectStage');
  const topCta = document.getElementById('webEngTopCta');

  if (!standardsEl || !selectorEl || !stageEl || !SITE_DATA.webEngineering) return;

  const { standards, projects } = SITE_DATA.webEngineering;

  standardsEl.innerHTML = standards.map(s => `
    <div class="web-standard-item">
      <span class="web-standard-code">${escapeHtml(s.code)}</span>
      <div>
        <strong>${escapeHtml(s.label)}</strong>
        <span>${escapeHtml(s.detail)}</span>
      </div>
    </div>
  `).join('');

  selectorEl.innerHTML = projects.map((p, i) => `
    <button type="button"
      class="web-sel-btn${i === 0 ? ' is-active' : ''}"
      role="tab"
      id="web-tab-${escapeHtml(p.id)}"
      aria-selected="${i === 0}"
      data-id="${escapeHtml(p.id)}">
      <div class="web-sel-top">
        <span class="web-sel-index">${escapeHtml(p.index)} / ${escapeHtml(p.sector)}</span>
        <span class="web-live-pill"><span class="web-live-dot" aria-hidden="true"></span>LIVE</span>
      </div>
      <h3>${escapeHtml(p.name)}</h3>
      <span class="web-sel-domain">${escapeHtml(p.domain)} &middot; ${escapeHtml(p.platform)}</span>
    </button>
  `).join('');

  function renderStage(project) {
    stageEl.innerHTML = `
      <div class="web-browser-frame">
        <div class="web-browser-bar">
          <div class="web-browser-dots" aria-hidden="true">
            <span></span><span></span><span></span>
          </div>
          <div class="web-browser-url">https://${escapeHtml(project.domain)}</div>
          <a href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer" class="web-visit-link">
            Visit Live Site &nearr;
          </a>
        </div>
        <div class="web-browser-viewport" style="background: linear-gradient(135deg, ${project.accent}, #09090B);">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.name)} live website preview" loading="lazy" onerror="this.remove()">
          <div class="web-viewport-fallback">
            <span class="web-fallback-badge">${escapeHtml(project.platform)}</span>
            <span class="web-fallback-domain">${escapeHtml(project.domain)}</span>
          </div>
        </div>
      </div>

      <div class="web-dossier">
        <div class="web-dossier-main">
          <p class="web-dossier-summary">${escapeHtml(project.summary)}</p>
          <p class="web-dossier-label">WHAT WE ENGINEERED</p>
          <ul class="web-dossier-list">
            ${project.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
        </div>

        <div class="web-dossier-footer">
          <div class="web-stack-chips">
            ${project.stack.map(t => `<span class="web-stack-chip">${escapeHtml(t)}</span>`).join('')}
          </div>
          <a href="#contact" class="btn btn-primary btn-sm web-build-cta">Request a Similar Build &rarr;</a>
        </div>
      </div>
    `;

    const buildCta = stageEl.querySelector('.web-build-cta');
    if (buildCta) {
      buildCta.addEventListener('click', () => {
        if (window.__preselectService) window.__preselectService('Branding & Web');
      });
    }
  }

  function activate(id) {
    const project = projects.find(p => p.id === id) || projects[0];
    selectorEl.querySelectorAll('.web-sel-btn').forEach(btn => {
      const isAct = btn.dataset.id === project.id;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
    renderStage(project);
  }

  selectorEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.web-sel-btn');
    if (!btn) return;
    activate(btn.dataset.id);
  });

  if (topCta) {
    topCta.addEventListener('click', () => {
      if (window.__preselectService) window.__preselectService('Branding & Web');
    });
  }

  activate(projects[0].id);
}

/* ---------------------------------------------------------------------------
   Results Dashboard
--------------------------------------------------------------------------- */
function initResultsDashboard() {
  const grid = document.getElementById('resultsGrid');
  const toggleAds = document.getElementById('toggleAds');
  const toggleSeo = document.getElementById('toggleSeo');

  function render(mode) {
    const data = mode === 'seo' ? SITE_DATA.results.seo : SITE_DATA.results.ads;
    grid.innerHTML = data.map(card => `
      <div class="result-card">
        <div class="result-card-head">
          <div>
            <h4>${escapeHtml(card.label)}</h4>
            <span class="result-tag">${escapeHtml(card.tag)}</span>
          </div>
          <span class="verified-badge">&#10003; VERIFIED</span>
        </div>
        <div class="result-metrics">
          ${card.metrics.map(m => `
            <div class="result-metric">
              <span class="v">${escapeHtml(m.v)}</span>
              <span class="l">${escapeHtml(m.l)}</span>
            </div>
          `).join('')}
        </div>
        ${renderSparkline(card.spark)}
      </div>
    `).join('');
    animateSparklines();
    attachSpotlights();
  }

  function setMode(mode) {
    const isAds = mode === 'ads';
    toggleAds.classList.toggle('is-active', isAds);
    toggleAds.setAttribute('aria-selected', String(isAds));
    toggleSeo.classList.toggle('is-active', !isAds);
    toggleSeo.setAttribute('aria-selected', String(!isAds));
    render(mode);
  }

  toggleAds.addEventListener('click', () => setMode('ads'));
  toggleSeo.addEventListener('click', () => setMode('seo'));

  render('ads');
}

function renderSparkline(points) {
  const w = 280, h = 46, pad = 4;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = (max - min) || 1;
  const step = (w - pad * 2) / (points.length - 1);
  const coords = points.map((p, i) => {
    const x = pad + i * step;
    const y = h - pad - ((p - min) / range) * (h - pad * 2);
    return [x, y];
  });
  const path = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
  const areaPath = `${path} L${coords[coords.length - 1][0].toFixed(1)},${h} L${coords[0][0].toFixed(1)},${h} Z`;
  const uid = 'spark' + Math.random().toString(36).slice(2, 9);
  return `
    <svg class="result-spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D9381E" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#D9381E" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#${uid})" stroke="none"/>
      <path class="spark-line-path" d="${path}" fill="none" stroke="#D9381E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;
}

/* ---------------------------------------------------------------------------
   Case Studies (filter + grid + modal)
--------------------------------------------------------------------------- */
function initCaseStudies() {
  const pillsEl = document.getElementById('filterPills');
  const gridEl = document.getElementById('caseStudiesGrid');
  const labGrid = document.getElementById('creativeLabGrid');

  pillsEl.innerHTML = SITE_DATA.caseStudyFilters.map((f, i) => `
    <button class="filter-pill${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" data-filter="${escapeHtml(f)}">${escapeHtml(f)}</button>
  `).join('');

  function renderGrid(filter) {
    const items = filter === 'All'
      ? SITE_DATA.caseStudies
      : SITE_DATA.caseStudies.filter(c => c.category === filter);

    gridEl.innerHTML = items.map(c => `
      <article class="case-card" role="button" tabindex="0" data-id="${escapeHtml(c.id)}" aria-haspopup="dialog">
        <div class="case-visual" style="background: linear-gradient(135deg, ${c.palette[0]}, #09090B);">
          ${c.image ? `<img class="case-visual-img" src="${escapeHtml(c.image)}" alt="${escapeHtml(c.name)} campaign showcase" loading="lazy" onerror="this.remove()">` : ''}
          <span class="case-visual-cat">${escapeHtml(c.category)}</span>
          <span class="case-visual-mono">${escapeHtml(c.initials)}</span>
        </div>
        <div class="case-body">
          <h3>${escapeHtml(c.name)}</h3>
          <p class="case-tagline">${escapeHtml(c.tagline)}</p>
          <div class="case-meta">
            <span>${escapeHtml(c.handle)}</span>
            ${c.followers ? `<span>${escapeHtml(c.followers)}</span>` : (c.site ? `<span>${escapeHtml(c.site)}</span>` : '')}
          </div>
          <div class="case-tags">
            ${c.deliverables.slice(0, 2).map(d => `<span class="case-tag">${escapeHtml(d)}</span>`).join('')}
          </div>
          <div class="case-cta-row">View case study <span class="case-cta-arrow">&rarr;</span></div>
        </div>
      </article>
    `).join('');
    }

  pillsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    pillsEl.querySelectorAll('.filter-pill').forEach(p => {
      p.classList.toggle('is-active', p === btn);
      p.setAttribute('aria-selected', String(p === btn));
    });
    renderGrid(btn.dataset.filter);
  });

  gridEl.addEventListener('click', (e) => {
    const card = e.target.closest('.case-card');
    if (!card) return;
    openCaseModal(card.dataset.id);
  });

  gridEl.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.case-card');
    if (!card) return;
    e.preventDefault();
    openCaseModal(card.dataset.id);
  });
  
  labGrid.innerHTML = SITE_DATA.creativeLab.map(item => `
    <div class="lab-card">
      <h4>${escapeHtml(item.title)}</h4>
      <p>${escapeHtml(item.desc)}</p>
    </div>
  `).join('');

  renderGrid('All');
  initCaseModal();
}

function initCaseModal() {
  const overlay = document.getElementById('caseModalOverlay');
  const closeBtn = document.getElementById('caseModalClose');

  function close() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (window.__lenis) window.__lenis.start();
  }

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) close();
  });

  window.__closeCaseModal = close;
}

function openCaseModal(id) {
  const c = SITE_DATA.caseStudies.find(cs => cs.id === id);
  if (!c) return;
  const overlay = document.getElementById('caseModalOverlay');
  const body = document.getElementById('caseModalBody');

  const igUrl = 'https://www.instagram.com/' + c.handle.replace(/^@/, '');
  const siteUrl = c.site ? 'https://' + c.site.replace(/^https?:\/\//, '') : '';

  body.innerHTML = `
    <div class="modal-visual" style="background: linear-gradient(135deg, ${c.palette[0]}, #09090B);">
      ${c.image ? `<img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.name)} showcase" onerror="this.remove()">` : ''}
      <span class="modal-visual-mono">${escapeHtml(c.initials)}</span>
    </div>
    <div class="modal-content">
      <div class="case-meta-row">
        <a href="${escapeHtml(igUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.handle)}</a>
        ${c.site ? `<a href="${escapeHtml(siteUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.site)}</a>` : ''}
        ${c.followers ? `<span>${escapeHtml(c.followers)}</span>` : ''}
      </div>
      <h2 id="caseModalTitle">${escapeHtml(c.name)}</h2>
      <p class="modal-tagline">${escapeHtml(c.tagline)}</p>
      <p class="modal-overview">${escapeHtml(c.overview)}</p>

      <p class="modal-section-title">DELIVERABLES</p>
      <div class="modal-chip-list">
        ${c.deliverables.map(d => `<span class="modal-chip">${escapeHtml(d)}</span>`).join('')}
      </div>

      <p class="modal-section-title">CONTENT HIGHLIGHTS</p>
      <ul class="modal-highlights">
        ${c.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}
      </ul>

      <div class="modal-footer-cta">
        <p>Want results like this?</p>
        <a href="#contact" class="btn btn-primary js-scroll-cta" id="modalCtaBtn">Book a Growth Audit</a>
      </div>
    </div>
  `;

  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (window.__lenis) window.__lenis.stop();

  const ctaBtn = document.getElementById('modalCtaBtn');
  ctaBtn.addEventListener('click', () => {
    window.__closeCaseModal();
    if (c.primaryService && window.__preselectService) {
      window.__preselectService(c.primaryService);
    }
  });

  document.getElementById('caseModalClose').focus();
}

/* ---------------------------------------------------------------------------
   Industries
--------------------------------------------------------------------------- */
const INDUSTRY_ICON_SVG = {
  'shopping-bag': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
  'sparkles': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.9 4.9L5 9.8l4.9 1.9L12 16.6l1.9-4.9 4.9-1.9-4.9-1.9Z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/></svg>',
  'building-2': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 22V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v18"/><path d="M14 9h4a1 1 0 0 1 1 1v12"/><path d="M10 6h.01M10 10h.01M10 14h.01M6 10H2v12h20"/></svg>',
  'compass': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12Z"/></svg>',
  'armchair': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 10V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4"/><path d="M4 14a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z"/><path d="M6 18v2M18 18v2"/></svg>',
  'graduation-cap': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg>'
};

function initIndustries() {
  const grid = document.getElementById('industriesGrid');
  grid.innerHTML = SITE_DATA.industries.map(ind => `
    <div class="industry-card">
      <div class="industry-icon">${INDUSTRY_ICON_SVG[ind.icon] || ''}</div>
      <h3>${escapeHtml(ind.title)}</h3>
      <p>${escapeHtml(ind.desc)}</p>
    </div>
  `).join('');
}

/* ---------------------------------------------------------------------------
   Process (About)
--------------------------------------------------------------------------- */
function initProcess() {
  const list = document.getElementById('processList');
  list.innerHTML = SITE_DATA.process.map(step => `
    <div class="process-step">
      <span class="pindex">${escapeHtml(step.index)}</span>
      <div>
        <h4>${escapeHtml(step.title)}</h4>
        <p>${escapeHtml(step.desc)}</p>
      </div>
    </div>
  `).join('');
}

/* ---------------------------------------------------------------------------
   Contact Form
--------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('leadForm');
  const successEl = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');
  const sendAnotherBtn = document.getElementById('sendAnotherBtn');

  const serviceWrap = document.getElementById('serviceInterestPills');
  const budgetWrap = document.getElementById('budgetPills');

  const selectedServices = new Set();
  let selectedBudget = null;

  serviceWrap.innerHTML = SITE_DATA.serviceInterestOptions.map(opt => `
    <button type="button" class="pill-opt" data-value="${escapeHtml(opt)}">${escapeHtml(opt)}</button>
  `).join('');

  budgetWrap.innerHTML = SITE_DATA.budgetOptions.map(opt => `
    <button type="button" class="pill-opt" data-value="${escapeHtml(opt)}" role="radio" aria-checked="false">${escapeHtml(opt)}</button>
  `).join('');

  serviceWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.pill-opt');
    if (!btn) return;
    const val = btn.dataset.value;
    if (selectedServices.has(val)) {
      selectedServices.delete(val);
      btn.classList.remove('is-selected');
    } else {
      selectedServices.add(val);
      btn.classList.add('is-selected');
    }
    clearFieldError('serviceInterest');
  });

  budgetWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.pill-opt');
    if (!btn) return;
    selectedBudget = btn.dataset.value;
    budgetWrap.querySelectorAll('.pill-opt').forEach(p => {
      const isSel = p === btn;
      p.classList.toggle('is-selected', isSel);
      p.setAttribute('aria-checked', String(isSel));
    });
    clearFieldError('budget');
  });

  function setFieldError(name, message) {
    const errEl = document.getElementById('err-' + name);
    if (errEl) errEl.textContent = message || '';
    const container = document.getElementById(name) || document.getElementById(name + 'Pills');
    const formRow = container ? container.closest('.form-row') : null;
    if (formRow) formRow.classList.toggle('has-error', !!message);
  }

  function clearFieldError(name) {
    setFieldError(name, '');
  }

  function validate() {
    let valid = true;
    const fullName = form.fullName.value.trim();
    const workEmail = form.workEmail.value.trim();
    const companyWebsite = form.companyWebsite.value.trim();
    const projectBrief = form.projectBrief.value.trim();

    if (!fullName) { setFieldError('fullName', 'Please enter your full name.'); valid = false; }
    else clearFieldError('fullName');

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!workEmail) { setFieldError('workEmail', 'Please enter your work email.'); valid = false; }
    else if (!emailPattern.test(workEmail)) { setFieldError('workEmail', 'Please enter a valid email address.'); valid = false; }
    else clearFieldError('workEmail');

    if (!companyWebsite) { setFieldError('companyWebsite', 'Please enter your company name or website.'); valid = false; }
    else clearFieldError('companyWebsite');

    if (selectedServices.size === 0) { setFieldError('serviceInterest', 'Select at least one service.'); valid = false; }
    else clearFieldError('serviceInterest');

    if (!selectedBudget) { setFieldError('budget', 'Please select a budget range.'); valid = false; }
    else clearFieldError('budget');

    if (!projectBrief) { setFieldError('projectBrief', 'Please share a brief description of your project.'); valid = false; }
    else clearFieldError('projectBrief');

    return valid;
  }

  const errorBanner = document.getElementById('formErrorBanner');

  window.__preselectService = (serviceName) => {
    const targetBtn = Array.from(serviceWrap.querySelectorAll('.pill-opt'))
      .find(b => b.dataset.value === serviceName);
    if (targetBtn && !selectedServices.has(serviceName)) {
      selectedServices.add(serviceName);
      targetBtn.classList.add('is-selected');
      clearFieldError('serviceInterest');
    }
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (errorBanner) errorBanner.hidden = true;
    if (!validate()) return;

    submitBtn.classList.add('submit-loading');
    submitBtn.disabled = true;

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: 'New Growth Audit Inquiry — TheBrandTactics',
      from_name: form.fullName.value.trim(),
      replyto: form.workEmail.value.trim(),
      botcheck: form.botcheck ? form.botcheck.checked : false,
      'Full Name': form.fullName.value.trim(),
      'Work Email': form.workEmail.value.trim(),
      'Company / Website': form.companyWebsite.value.trim(),
      'Services Interested': Array.from(selectedServices).join(', '),
      'Monthly Budget': selectedBudget,
      'Project Brief': form.projectBrief.value.trim()
    };

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Submission failed');

      form.hidden = true;
      successEl.hidden = false;
    } catch (err) {
      if (errorBanner) errorBanner.hidden = false;
    } finally {
      submitBtn.classList.remove('submit-loading');
      submitBtn.disabled = false;
    }
  });

  sendAnotherBtn.addEventListener('click', () => {
    form.reset();
    selectedServices.clear();
    selectedBudget = null;
    serviceWrap.querySelectorAll('.pill-opt').forEach(p => p.classList.remove('is-selected'));
    budgetWrap.querySelectorAll('.pill-opt').forEach(p => { p.classList.remove('is-selected'); p.setAttribute('aria-checked', 'false'); });
    form.querySelectorAll('.field-error').forEach(e => e.textContent = '');
    form.querySelectorAll('.form-row').forEach(r => r.classList.remove('has-error'));
    form.hidden = false;
    successEl.hidden = true;
  });
}

function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.email);
      btn.textContent = 'Copied!';
      btn.classList.add('is-copied');
      setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('is-copied');
      }, 2000);
    } catch (e) {}
  });
}

/* ---------------------------------------------------------------------------
   Hero counters
--------------------------------------------------------------------------- */
function initCounters() {
  const els = document.querySelectorAll('.proof-value');
  let started = false;

  function animate() {
    if (started) return;
    started = true;
    els.forEach(el => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) {
        el.textContent = prefix + formatNumber(target, decimals) + suffix;
        return;
      }
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = prefix + formatNumber(value, decimals) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = prefix + formatNumber(target, decimals) + suffix;
      }
      requestAnimationFrame(tick);
    });
  }

  function formatNumber(value, decimals) {
    if (decimals > 0) return value.toFixed(decimals);
    return Math.round(value).toLocaleString('en-US');
  }

  const strip = document.querySelector('.hero-proof-strip');
  if (!strip) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate();
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });
  observer.observe(strip);
}

/* ---------------------------------------------------------------------------
   Scroll reveal
--------------------------------------------------------------------------- */
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));
}

/* ---------------------------------------------------------------------------
   Advanced Motion (Lenis Smooth Scroll + GSAP Choreography)
--------------------------------------------------------------------------- */
function initAdvancedMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progressBar = document.getElementById('scrollProgress');

  // Top hairline scroll progress (works with or without GSAP)
  const updateProgress = () => {
    if (!progressBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
    progressBar.style.transform = `scaleX(${pct})`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  if (reduced) return;

  // 1. Lenis Inertial Smooth Scroll (desktop/pointer devices)
  if (window.Lenis && window.innerWidth >= 768) {
    const lenis = new window.Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    window.__lenis = lenis;

    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
    }

    // Route internal anchor clicks cleanly through Lenis
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const id = link.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -76 });
      });
    });
  }

  // 2. GSAP Signature Choreography (Distinct per section)
  if (!window.gsap || !window.ScrollTrigger) return;
  const gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);

  // Hero masked editorial entrance
  gsap.fromTo('.hero-title',
    { clipPath: 'inset(0 0 100% 0)', y: 24, opacity: 0 },
    { clipPath: 'inset(0 0 0% 0)', y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.1 }
  );

  // Subtle architectural grid parallax in Hero
  gsap.to('.hero-grid-bg', {
    y: 70,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  // Staggered architectural pillars reveal
  gsap.from('.pillar-card', {
    y: 26,
    opacity: 0,
    duration: 0.65,
    stagger: 0.09,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.pillars-grid', start: 'top 82%', once: true }
  });

  // Process steps slide-in from right
  gsap.from('.process-step', {
    x: 24,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.process-list', start: 'top 82%', once: true }
  });

  // Draw sparklines when Results enters viewport
  window.ScrollTrigger.create({
    trigger: '#results',
    start: 'top 78%',
    once: true,
    onEnter: animateSparklines
  });
}

function animateSparklines() {
  if (!window.gsap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.spark-line-path').forEach((path, i) => {
    const len = path.getTotalLength ? path.getTotalLength() : 320;
    window.gsap.fromTo(path,
      { strokeDasharray: len, strokeDashoffset: len },
      { strokeDashoffset: 0, duration: 1.05, delay: i * 0.08, ease: 'power2.out' }
    );
  });
}

/* ---------------------------------------------------------------------------
   Precision Pointer Spotlight (Dark Cards Only, Desktop Only)
--------------------------------------------------------------------------- */
function attachSpotlights() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.result-card, .web-sel-btn, .web-archive-cta').forEach(card => {
    if (card.dataset.spotlightBound) return;
    card.dataset.spotlightBound = '1';
    card.classList.add('spotlight-card');
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
}

function initSpotlightCards() {
  attachSpotlights();
}

/* ---------------------------------------------------------------------------
   Mobile Snap Slider Progress Indicators
--------------------------------------------------------------------------- */
function initMobileSliders() {
  const bindSlider = (trackId, metaId) => {
    const track = document.getElementById(trackId);
    const meta = document.getElementById(metaId);
    if (!track || !meta) return;

    const fill = meta.querySelector('.slider-fill');
    const count = meta.querySelector('.slider-count');

    const update = () => {
      const total = track.children.length || 1;
      const maxScroll = track.scrollWidth - track.clientWidth;
      const ratio = maxScroll > 0 ? Math.min(Math.max(track.scrollLeft / maxScroll, 0), 1) : 0;
      const current = Math.min(total, Math.round(ratio * (total - 1)) + 1);
      if (fill) fill.style.width = `${Math.max(18, Math.round((current / total) * 100))}%`;
      if (count) count.textContent = `${String(current).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    };

    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    const mo = new MutationObserver(update);
    mo.observe(track, { childList: true });
    update();
  };

  bindSlider('caseStudiesGrid', 'caseSliderMeta');
  bindSlider('industriesGrid', 'indSliderMeta');
}

/* ---------------------------------------------------------------------------
   Utilities
--------------------------------------------------------------------------- */
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
