/* ==========================================================================
   FRAME & VOWS — Interactive Portfolio Filters & Lightbox Binding
   ========================================================================== */

import { PORTFOLIO_ITEMS } from './data.js';
import { openLightbox } from './components.js';

const CATEGORIES = [
  'All',
  'Weddings',
  'Pre-Weddings',
  'Engagements',
  'Bridal Portraits',
  'Cinematic Films',
];

export function initPortfolio() {
  const filterBar = document.getElementById('portfolio-filters');
  const grid = document.getElementById('portfolio-grid');
  const countLabel = document.getElementById('portfolio-count');

  if (!filterBar || !grid) return;

  // Read initial category from ?category= if present
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('category');
  let activeCategory = CATEGORIES.includes(requested) ? requested : 'All';

  const renderFilters = () => {
    filterBar.innerHTML = CATEGORIES.map(
      (cat) => `
      <button
        type="button"
        class="filter-btn ${cat === activeCategory ? 'is-active' : ''}"
        data-category="${cat}"
        aria-pressed="${cat === activeCategory}"
      >${cat}</button>`
    ).join('');

    filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        const url = new URL(window.location.href);
        if (activeCategory === 'All') {
          url.searchParams.delete('category');
        } else {
          url.searchParams.set('category', activeCategory);
        }
        window.history.replaceState({}, '', url);
        renderFilters();
        renderGrid();
      });
    });
  };

  const renderGrid = () => {
    const visibleItems =
      activeCategory === 'All'
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

    if (countLabel) {
      countLabel.textContent = `Showing ${visibleItems.length} ${
        visibleItems.length === 1 ? 'frame' : 'frames'
      }${activeCategory !== 'All' ? ` in ${activeCategory}` : ''}`;
    }

    grid.innerHTML = visibleItems
      .map(
        (item, index) => `
      <article class="portfolio-item" tabindex="0" data-index="${index}" aria-label="View ${item.title} in full screen">
        <div class="portfolio-item__media">
          <img src="${item.src}" alt="${item.alt}" loading="${index < 6 ? 'eager' : 'lazy'}" />
          ${
            item.isFilm
              ? `<span class="portfolio-item__film-badge" aria-label="Cinematic Film Still">
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><polygon points="2,1 11,6 2,11"/></svg>
                  Film Still
                </span>`
              : ''
          }
        </div>
        <div class="portfolio-item__caption">
          <h2 class="portfolio-item__title">${item.title}</h2>
          <span class="portfolio-item__meta">${item.category}</span>
        </div>
      </article>`
      )
      .join('');

    grid.querySelectorAll('.portfolio-item').forEach((card) => {
      const launch = () => {
        const idx = Number(card.dataset.index);
        openLightbox(visibleItems, idx);
      };
      card.addEventListener('click', launch);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          launch();
        }
      });
    });
  };

  renderFilters();
  renderGrid();
}
