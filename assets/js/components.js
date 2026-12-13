/* ==========================================================================
   FRAME & VOWS — Reusable UI Components (Header, Drawer, Footer, CTA, Lightbox)
   ========================================================================== */

import { STUDIO_CONFIG, getWhatsAppUrl } from './config.js';

export function mountChrome({ activePage = 'home', transparentHeader = false, showFinalCta = true } = {}) {
  mountHeader(activePage, transparentHeader);
  mountMobileDrawer(activePage);
  if (showFinalCta) {
    mountFinalCta();
  }
  mountFooter();
  initLightboxMarkup();
}

function mountHeader(activePage, transparentHeader) {
  const target = document.getElementById('site-header');
  if (!target) return;

  target.className = `site-header ${transparentHeader ? 'site-header--transparent' : 'site-header--solid'}`;

  const navMarkup = STUDIO_CONFIG.navLinks
    .map(
      (item) => `
      <a href="${item.href}" class="site-nav__link ${activePage === item.id ? 'is-active' : ''}" ${
        activePage === item.id ? 'aria-current="page"' : ''
      }>${item.label}</a>`
    )
    .join('');

  target.innerHTML = `
    <div class="container header-inner">
      <a href="/" class="brand-logo" aria-label="${STUDIO_CONFIG.studioName} Home">
        <span class="brand-logo__name">${STUDIO_CONFIG.studioName}</span>
        <span class="brand-logo__sub">${STUDIO_CONFIG.studioSubline}</span>
      </a>

      <nav class="site-nav" aria-label="Primary Navigation">
        ${navMarkup}
      </nav>

      <div class="header-actions">
        <a href="/contact/" class="btn btn--sm ${transparentHeader ? 'btn--champagne' : 'btn--primary'}">
          Book Consultation
        </a>
      </div>

      <button
        type="button"
        class="menu-toggle"
        id="menu-toggle"
        aria-label="Open navigation menu"
        aria-expanded="false"
        aria-controls="mobile-drawer"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <line x1="3" y1="7" x2="21" y2="7"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="8" y1="17" x2="21" y2="17"></line>
        </svg>
      </button>
    </div>
  `;
}

function mountMobileDrawer(activePage) {
  let drawer = document.getElementById('mobile-drawer');
  if (!drawer) {
    drawer = document.createElement('div');
    drawer.id = 'mobile-drawer';
    drawer.className = 'mobile-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Mobile Navigation');
    document.body.appendChild(drawer);
  }

  const linksMarkup = STUDIO_CONFIG.navLinks
    .map(
      (item) => `
      <a href="${item.href}" class="mobile-drawer__link ${activePage === item.id ? 'is-active' : ''}">${item.label}</a>`
    )
    .join('');

  drawer.innerHTML = `
    <div class="mobile-drawer__top">
      <a href="/" class="brand-logo">
        <span class="brand-logo__name">${STUDIO_CONFIG.studioName}</span>
      </a>
      <button type="button" class="mobile-drawer__close" id="menu-close" aria-label="Close navigation menu">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <line x1="5" y1="5" x2="19" y2="19"></line>
          <line x1="19" y1="5" x2="5" y2="19"></line>
        </svg>
      </button>
    </div>

    <nav class="mobile-drawer__links" aria-label="Mobile Navigation Links">
      ${linksMarkup}
    </nav>

    <div class="mobile-drawer__meta">
      <p>${STUDIO_CONFIG.city}</p>
      <div class="mobile-drawer__cta">
        <a href="/contact/" class="btn btn--champagne btn--sm">Book Consultation</a>
        <a href="${getWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn--outline-light btn--sm">WhatsApp</a>
      </div>
    </div>
  `;

  const toggleBtn = document.getElementById('menu-toggle');
  const closeBtn = document.getElementById('menu-close');

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(open));
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => setOpen(true));
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', () => setOpen(false));
  }
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

function mountFinalCta() {
  const target = document.getElementById('final-cta');
  if (!target) return;

  target.className = 'cta-band';
  target.innerHTML = `
    <div class="container cta-band__grid reveal">
      <div>
        <span class="eyebrow">Begin Your Story</span>
        <h2 class="cta-band__title">Reserve Your Wedding Dates With ${STUDIO_CONFIG.studioName}</h2>
        <p class="cta-band__text">
          We take on a selective calendar of celebrations each season across Delhi NCR and destination venues so every couple receives unhurried creative attention.
        </p>
      </div>
      <div class="cta-band__actions">
        <a href="/contact/" class="btn btn--champagne">Book Your Consultation</a>
        <a href="${getWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn--outline-light">
          WhatsApp Enquiry
        </a>
      </div>
    </div>
  `;
}

function mountFooter() {
  const target = document.getElementById('site-footer');
  if (!target) return;

  const year = new Date().getFullYear();
  target.className = 'site-footer';
  target.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="/" class="brand-logo">
            <span class="brand-logo__name">${STUDIO_CONFIG.studioName}</span>
            <span class="brand-logo__sub">${STUDIO_CONFIG.studioSubline}</span>
          </a>
          <p class="footer-brand__desc">
            Editorial Indian wedding photography and cinema studio crafting heirloom visual narratives for discerning couples across Delhi NCR, Jaipur, Udaipur, and worldwide destinations.
          </p>
          <span class="footer-brand__demo-tag">Vecturo Studio Demo</span>
        </div>

        <div>
          <h3 class="footer-heading">Navigation</h3>
          <ul class="footer-list">
            ${STUDIO_CONFIG.navLinks.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Photography</h3>
          <ul class="footer-list">
            <li><a href="/services/#wedding-photography">Wedding Photography</a></li>
            <li><a href="/services/#pre-wedding-photography">Pre-Wedding Sessions</a></li>
            <li><a href="/services/#cinematic-wedding-films">Cinematic Wedding Films</a></li>
            <li><a href="/services/#engagement-photography">Engagement Coverage</a></li>
            <li><a href="/services/#destination-weddings">Destination Weddings</a></li>
            <li><a href="/services/#wedding-albums">Heirloom Albums</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Delhi NCR Studio</h3>
          <ul class="footer-list">
            <li>${STUDIO_CONFIG.addressLine1}</li>
            <li>${STUDIO_CONFIG.addressLine2}</li>
            <li><a href="${STUDIO_CONFIG.phoneHref}">${STUDIO_CONFIG.phoneDisplay}</a></li>
            <li><a href="mailto:${STUDIO_CONFIG.email}">${STUDIO_CONFIG.email}</a></li>
            <li><a href="${getWhatsAppUrl()}" target="_blank" rel="noopener noreferrer">WhatsApp Consultation</a></li>
            <li><a href="${STUDIO_CONFIG.instagramUrl}" target="_blank" rel="noopener noreferrer">${STUDIO_CONFIG.instagramHandle}</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; ${year} ${STUDIO_CONFIG.studioName}. Fictional wedding studio demonstration.</p>
        <p class="footer-bottom__credit">
          Designed &amp; developed by <strong>${STUDIO_CONFIG.demoAgencyName}</strong> — Digital experiences for Delhi NCR creative businesses.
        </p>
      </div>
    </div>
  `;
}

/* Full-screen Lightbox Controller */
let lightboxItems = [];
let currentLightboxIndex = 0;

function initLightboxMarkup() {
  if (document.getElementById('studio-lightbox')) return;

  const box = document.createElement('div');
  box.id = 'studio-lightbox';
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Full-screen photography viewer');

  box.innerHTML = `
    <div class="lightbox__header">
      <span class="lightbox__counter" id="lb-counter">01 / 01</span>
      <button type="button" class="lightbox__close" id="lb-close" aria-label="Close image viewer">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <line x1="5" y1="5" x2="19" y2="19"></line>
          <line x1="19" y1="5" x2="5" y2="19"></line>
        </svg>
      </button>
    </div>

    <div class="lightbox__stage">
      <button type="button" class="lightbox__nav lightbox__nav--prev" id="lb-prev" aria-label="Previous photograph">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>

      <figure class="lightbox__figure">
        <img src="" alt="" class="lightbox__img" id="lb-img" />
      </figure>

      <button type="button" class="lightbox__nav lightbox__nav--next" id="lb-next" aria-label="Next photograph">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>
    </div>

    <div class="lightbox__footer">
      <div>
        <div class="lightbox__category" id="lb-category"></div>
        <h3 class="lightbox__title" id="lb-title"></h3>
      </div>
      <div class="lightbox__meta" id="lb-meta"></div>
    </div>
  `;

  document.body.appendChild(box);

  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev').addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lb-next').addEventListener('click', () => stepLightbox(1));

  box.addEventListener('click', (e) => {
    if (e.target === box || e.target.classList.contains('lightbox__stage')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!box.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
}

export function openLightbox(items, startIndex = 0) {
  initLightboxMarkup();
  lightboxItems = items;
  currentLightboxIndex = Math.max(0, Math.min(startIndex, items.length - 1));
  renderLightboxFrame();

  const box = document.getElementById('studio-lightbox');
  box.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

export function closeLightbox() {
  const box = document.getElementById('studio-lightbox');
  if (!box) return;
  box.classList.remove('is-open');
  document.body.style.overflow = '';
}

function stepLightbox(delta) {
  if (!lightboxItems.length) return;
  currentLightboxIndex = (currentLightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
  renderLightboxFrame();
}

function renderLightboxFrame() {
  const item = lightboxItems[currentLightboxIndex];
  if (!item) return;

  const pad = (n) => String(n).padStart(2, '0');
  document.getElementById('lb-counter').textContent = `${pad(currentLightboxIndex + 1)} / ${pad(lightboxItems.length)}`;
  const img = document.getElementById('lb-img');
  img.src = item.fullSrc || item.src;
  img.alt = item.alt || item.title;

  document.getElementById('lb-category').textContent = item.category || '';
  document.getElementById('lb-title').textContent = item.title || '';
  document.getElementById('lb-meta').textContent = item.filmNote
    ? `${item.location} · ${item.filmNote}`
    : item.location || '';
}
