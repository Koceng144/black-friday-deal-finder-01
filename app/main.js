// main.js — wires the filter bar to the deal grid.
//
// Reads the filter state from the URL hash on load, renders the matching
// deals, and re-renders on every change to the search box, category chips,
// store select, minimum-discount select or sort select. Every change also
// writes the state back to the hash, so a filtered view is shareable.

import { DEALS, CATEGORIES, STORES } from './deals.js';
import { readHashState, writeHashState, applyFilters } from './filters.js';
import { renderDeals, renderCount, renderEmpty } from './render.js';

const grid = document.getElementById('grid');
const countEl = document.getElementById('count');
const searchInput = document.getElementById('search');
const chipsBox = document.getElementById('chips');
const storeSelect = document.getElementById('store');
const minSelect = document.getElementById('min-discount');
const sortSelect = document.getElementById('sort');

let state = readHashState();

function buildChips() {
  for (const cat of ['All', ...CATEGORIES]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip';
    button.textContent = cat;
    button.dataset.cat = cat;
    button.addEventListener('click', () => {
      state.cat = cat;
      syncControls();
      apply();
    });
    chipsBox.appendChild(button);
  }
}

function buildStoreOptions() {
  for (const store of ['All', ...STORES]) {
    const option = document.createElement('option');
    option.value = store;
    option.textContent = store === 'All' ? 'All stores' : store;
    storeSelect.appendChild(option);
  }
}

function syncControls() {
  searchInput.value = state.q;
  storeSelect.value = state.store;
  minSelect.value = String(state.min);
  sortSelect.value = state.sort;
  for (const chip of chipsBox.querySelectorAll('.chip')) {
    chip.classList.toggle('active', chip.dataset.cat === state.cat);
  }
}

const SORT_LABELS = {
  'discount': 'best first',
  'savings': 'biggest saving first',
  'price-low': 'lowest price first',
  'price-high': 'highest price first',
};

function apply() {
  writeHashState(state);
  const shown = applyFilters(DEALS, state);
  if (shown.length === 0) {
    renderEmpty(grid);
  } else {
    renderDeals(grid, shown);
  }
  renderCount(countEl, shown.length, DEALS.length, SORT_LABELS[state.sort] || 'best first');
}

searchInput.addEventListener('input', () => {
  state.q = searchInput.value;
  apply();
});
storeSelect.addEventListener('change', () => {
  state.store = storeSelect.value;
  apply();
});
minSelect.addEventListener('change', () => {
  state.min = Number(minSelect.value);
  apply();
});
sortSelect.addEventListener('change', () => {
  state.sort = sortSelect.value;
  apply();
});

buildChips();
buildStoreOptions();
syncControls();
apply();
