/* ==========================================================================
   Hesham Soliman Ebrahim — Portfolio Data & Interactivity
   Data extracted accurately from uploaded CV.
   ========================================================================== */

const OPERATIONS = [
  {
    id: 'aramco-supply',
    index: '01',
    featured: true,
    title: 'Aramco Project Supply & Stock Control',
    category: 'Warehouse',
    period: '2025 — Present',
    role: 'Warehouse Foreman',
    company: 'Mass Vision Trading Co., Al Khobar',
    location: 'Eastern Province, KSA',
    image: './assets/ops-warehouse.jpg',
    imageAlt: 'Industrial oilfield supply warehouse aisles with matte black racking and neatly crated equipment',
    summary:
      'Managing stock directed to Aramco projects — covering receiving, storing, and issuing materials and equipment in full compliance with quality and safety standards.',
    highlights: [
      'Receiving, inspecting, storing, and issuing materials and equipment assigned to Aramco projects in full compliance with quality standards.',
      'Maintaining daily custody logs for tools and materials to keep physical stock matched to the accounting system with high precision.',
      'Preparing site requests and supervising daily loading and unloading operations to ensure seamless project workflow.'
    ],
    focusTags: ['Receiving & Issuing', 'Daily Custody Logs', 'Aramco Standards', 'Site Requests']
  },
  {
    id: 'erp-reconciliation',
    index: '02',
    featured: false,
    title: 'ERP Inventory & Reporting Systems',
    category: 'ERP & Data',
    period: '2024 — Present',
    role: 'Warehouse Foreman · Data Entry',
    company: 'Mass Vision & Hyper One',
    location: 'KSA & Egypt',
    image: './assets/project-atlas.jpg',
    imageAlt: 'Dark rugged tablet on basalt stone displaying sleek monochrome and warm gold inventory trend lines',
    summary:
      'Accurate purchase invoice entry, daily pricing updates, expiration tracking, and continuous balance reconciliation across ERP platforms and Excel reporting.',
    highlights: [
      'Entering purchase invoices and daily pricing accurately using ERP systems in fast-paced retail and industrial environments.',
      'Preparing expiration reports and monitoring stock movements to prevent discrepancies and waste.',
      'Using advanced Excel and Google Sheets to coordinate item requirements and pricing updates with procurement teams.'
    ],
    focusTags: ['ERP Systems', 'Stock Reconciliation', 'Excel & Sheets', 'Expiration Reports']
  },
  {
    id: 'hse-logistics',
    index: '03',
    featured: false,
    title: 'HSE Compliance, Logistics & Returns',
    category: 'HSE & Logistics',
    period: '2025 — Present',
    role: 'Warehouse Foreman',
    company: 'Mass Vision Trading Co.',
    location: 'Al Khobar, KSA',
    image: './assets/project-monolith.jpg',
    imageAlt: 'Architectural dark frosted glass and brushed steel planes representing structured operational compliance',
    summary:
      'Enforcing workplace HSE standards, verifying incoming shipments against purchase orders and technical certificates, and managing structured returns evaluation.',
    highlights: [
      'Matching incoming shipments with purchase orders and verifying packaging safety and technical certificates before receiving.',
      'Implementing Health, Safety, and Environment (HSE) standards to protect personnel and prevent material damage.',
      'Evaluating returned materials from sites, categorizing their condition, and coordinating maintenance or disposition with procurement.'
    ],
    focusTags: ['HSE Standards', 'PO Verification', 'Technical Certificates', 'Returns Management']
  }
];

const EXPERIENCE = [
  {
    period: 'June 2025 — Present',
    role: 'Warehouse Foreman',
    company: 'Mass Vision Trading Co., Al Khobar, KSA',
    bullets: [
      'Managing stock directed to Aramco; responsible for receiving, storing, and issuing materials and equipment for Aramco projects in full compliance with quality standards.',
      'Managing daily custody logs for tools and materials, ensuring physical stock matches the accounting system with high precision.',
      'Implementing Health, Safety, and Environment (HSE) standards to ensure a safe work environment and prevent damages.',
      'Logistics coordination: matching incoming shipments with purchase orders and verifying packaging safety and technical certificates before receiving.',
      'Managing loading/unloading operations and preparing site requests to ensure seamless project workflow.',
      'Returns management: handling returned materials from sites, evaluating their condition, and categorizing or maintaining them in coordination with the procurement department.'
    ]
  },
  {
    period: 'March 2024 — April 2025',
    role: 'Data Entry',
    company: 'Hyper One, 10th of Ramadan City, Egypt',
    bullets: [
      'Entering purchase invoices and daily pricing accurately using ERP systems.',
      'Preparing expiration reports and monitoring stock movements.',
      'Cooperating with the procurement team to update prices and analyze required items.',
      'Working within a fast-paced environment requiring speed and responsiveness in daily data updates.'
    ]
  },
  {
    period: 'March 2023 — March 2024',
    role: 'Sales Representative',
    company: 'Juhayna Food Industries, Ismailia, Egypt',
    bullets: [
      'Covering the Ismailia region and achieving monthly sales targets.',
      'Building excellent relationships with new and existing clients to ensure satisfaction and retention.',
      'Monitoring distribution, collection, and market movement analysis in coordination with management to improve sales efficiency.'
    ]
  }
];

/* ==========================================================================
   DOM References & State
   ========================================================================== */

const operationsGrid = document.getElementById('operations-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const experienceList = document.getElementById('experience-list');
const header = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const modal = document.getElementById('detail-modal');
const modalPanel = modal.querySelector('.modal-panel');
const modalIndex = document.getElementById('modal-index');
const modalBody = document.getElementById('modal-body');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalPrevBtn = document.getElementById('modal-prev-btn');
const modalNextBtn = document.getElementById('modal-next-btn');
const toast = document.getElementById('toast');
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const yearEl = document.getElementById('current-year');

let activeFilter = 'all';
let activeIndex = 0;
let lastFocusedElement = null;
let toastTimer = null;

/* ==========================================================================
   Render Operational Focus Cards
   ========================================================================== */

function getFilteredOperations() {
  if (activeFilter === 'all') return OPERATIONS;
  return OPERATIONS.filter((item) => item.category === activeFilter);
}

function renderOperations() {
  const items = getFilteredOperations();
  const isAll = activeFilter === 'all';
  operationsGrid.innerHTML = items
    .map(
      (item) => `
      <article
        class="project-card ${isAll && item.featured ? 'project-card-featured' : ''}"
        tabindex="0"
        role="button"
        data-op-id="${item.id}"
        aria-label="Inspect operational details: ${item.title}"
      >
        <div class="project-card-media">
          <img
            src="${item.image}"
            alt="${item.imageAlt}"
            class="project-card-img"
            loading="lazy"
          />
        </div>
        <div class="project-card-body">
          <div class="project-meta">
            <span>${item.index} / ${item.category}</span>
            <span>${item.period}</span>
          </div>
          <h3 class="project-title">${item.title}</h3>
          <p class="project-summary">${item.summary}</p>
          <span class="project-cta">
            View responsibilities <span aria-hidden="true">&rarr;</span>
          </span>
        </div>
      </article>
    `
    )
    .join('');

  operationsGrid.querySelectorAll('.project-card').forEach((card) => {
    const open = () => openDetailModal(card.dataset.opId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', String(isActive));
    });
    renderOperations();
  });
});

/* ==========================================================================
   Operational Detail Modal
   ========================================================================== */

function populateModal(item) {
  modalIndex.textContent = `${item.index} / ${item.category}`;
  modalBody.innerHTML = `
    <h2 class="modal-title" id="modal-title">${item.title}</h2>
    <p class="modal-lead">${item.summary}</p>
    <img src="${item.image}" alt="${item.imageAlt}" class="modal-hero-img" />

    <div class="modal-specs">
      <div>
        <span class="spec-label">Organization</span>
        <span class="spec-value">${item.company}</span>
      </div>
      <div>
        <span class="spec-label">Role</span>
        <span class="spec-value">${item.role}</span>
      </div>
      <div>
        <span class="spec-label">Timeline</span>
        <span class="spec-value">${item.period}</span>
      </div>
      <div>
        <span class="spec-label">Location</span>
        <span class="spec-value">${item.location}</span>
      </div>
    </div>

    <div class="modal-section">
      <h3 class="modal-subhead">Key Responsibilities &amp; Execution</h3>
      <ul class="modal-bullets">
        ${item.highlights.map((h) => `<li>${h}</li>`).join('')}
      </ul>
    </div>

    <div class="modal-tags">
      ${item.focusTags.map((tag) => `<span class="modal-tag">${tag}</span>`).join('')}
    </div>
  `;
  modalPanel.scrollTop = 0;
}

function openDetailModal(opId) {
  const index = OPERATIONS.findIndex((p) => p.id === opId);
  if (index === -1) return;
  lastFocusedElement = document.activeElement;
  activeIndex = index;
  populateModal(OPERATIONS[activeIndex]);
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modalPanel.focus();
}

function closeDetailModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

modalCloseBtn.addEventListener('click', closeDetailModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeDetailModal();
});

modalPrevBtn.addEventListener('click', () => {
  activeIndex = (activeIndex - 1 + OPERATIONS.length) % OPERATIONS.length;
  populateModal(OPERATIONS[activeIndex]);
});

modalNextBtn.addEventListener('click', () => {
  activeIndex = (activeIndex + 1) % OPERATIONS.length;
  populateModal(OPERATIONS[activeIndex]);
});

document.addEventListener('keydown', (e) => {
  if (modal.hidden) return;
  if (e.key === 'Escape') closeDetailModal();
  if (e.key === 'ArrowRight') {
    activeIndex = (activeIndex + 1) % OPERATIONS.length;
    populateModal(OPERATIONS[activeIndex]);
  }
  if (e.key === 'ArrowLeft') {
    activeIndex = (activeIndex - 1 + OPERATIONS.length) % OPERATIONS.length;
    populateModal(OPERATIONS[activeIndex]);
  }
});

/* ==========================================================================
   Experience Accordion (All CV Bullets Preserved)
   ========================================================================== */

function renderExperience() {
  experienceList.innerHTML = EXPERIENCE.map(
    (item, idx) => `
    <article class="exp-item ${idx === 0 ? 'open' : ''}">
      <button
        type="button"
        class="exp-trigger"
        aria-expanded="${idx === 0 ? 'true' : 'false'}"
        aria-controls="exp-panel-${idx}"
      >
        <span class="exp-period">${item.period}</span>
        <span class="exp-role-wrap">
          <span class="exp-role">${item.role}</span>
          <span class="exp-company">${item.company}</span>
        </span>
        <span class="exp-toggle-icon" aria-hidden="true">+</span>
      </button>
      <div class="exp-details" id="exp-panel-${idx}">
        <div class="exp-details-inner">
          <ul class="exp-bullets">
            ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join('')}
          </ul>
        </div>
      </div>
    </article>
  `
  ).join('');

  experienceList.querySelectorAll('.exp-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const parent = trigger.closest('.exp-item');
      const willOpen = !parent.classList.contains('open');
      parent.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });
}

/* ==========================================================================
   Header Scroll State, Mobile Drawer, Observers
   ========================================================================== */

function handleScroll() {
  header.classList.toggle('scrolled', window.scrollY > 24);
}
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  mobileDrawer.hidden = isOpen;
});

mobileDrawer.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.hidden = true;
  });
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-links .nav-link');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -50% 0px' }
);
sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ==========================================================================
   Copy-to-Clipboard Toast
   ========================================================================== */

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

document.querySelectorAll('[data-copy-text]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const val = btn.dataset.copyText;
    const label = btn.dataset.copyLabel || 'value';
    try {
      await navigator.clipboard.writeText(val);
      showToast(`Copied ${label}: ${val}`);
    } catch {
      showToast(val);
    }
  });
});

/* ==========================================================================
   Contact Form -> Opens Pre-filled Mailto Draft for Real Delivery
   ========================================================================== */

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const subjectType = contactForm.type.value;
  const message = contactForm.message.value.trim();

  formStatus.className = 'form-note';

  if (!name || !email || !message) {
    formStatus.textContent = 'Please complete your name, email, and message.';
    formStatus.classList.add('is-error');
    return;
  }

  const subject = encodeURIComponent(`${subjectType} — ${name}`);
  const body = encodeURIComponent(
    `Hello Hesham,\n\n${message}\n\nFrom: ${name}\nContact: ${email}`
  );
  window.location.href = `mailto:heshamsoliman1811@gmail.com?subject=${subject}&body=${body}`;
  formStatus.textContent = 'Opening your email app with a pre-filled draft.';
  formStatus.classList.add('is-success');
});

/* ==========================================================================
   Init
   ========================================================================== */

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
renderOperations();
renderExperience();
