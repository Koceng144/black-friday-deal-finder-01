// render.js — turns deals into cards and keeps the result count honest.
//
// One card shows everything a shopper needs to act: product, store, sale
// price, usual price, discount %, the store link, when the price was
// checked and where it was read, plus a verdict badge with its evidence.
// When the same product is listed at a second store, the card says so.

import { otherStoreListing } from './deals.js';

const VERDICT_CLASS = {
  'TRUE LOW': 'verdict-true-low',
  'STRONG': 'verdict-strong',
  'ROUTINE': 'verdict-routine',
};

function money(n) {
  return `$${n.toFixed(2).replace(/\.00$/, '')}`;
}

function checkedLabel(iso) {
  const d = new Date(iso);
  const day = String(d.getUTCDate()).padStart(2, '0');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${day} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}, ${hh}:${mm} UTC`;
}

export function dealCard(deal, isHero = false) {
  const saving = deal.usual - deal.sale;
  const other = otherStoreListing(deal);
  const alsoAt = other
    ? `<p class="also-at">Also at ${other.store} for ${money(other.sale)}</p>`
    : '';
  const el = document.createElement('article');
  el.className = 'card' + (isHero ? ' hero' : '');
  if (isHero) {
    // The #1 deal gets a full-width spotlight: pink price tag, a stamp,
    // and the price on its own column. Same data, same link, bigger stage.
    el.innerHTML = `
    <div class="hero-badge">
      <span class="badge-off">-${deal.pct}%</span>
      <span class="badge-verdict ${VERDICT_CLASS[deal.verdict] || ''}">${deal.verdict}</span>
    </div>
    <div class="hero-main">
      <span class="hero-stamp">Deal of the night</span>
      <h3 class="card-name">${deal.product}</h3>
      <p class="card-meta"><span class="store">${deal.store}</span><span class="cat">${deal.category}</span></p>
      <p class="card-evidence">${deal.evidence}</p>
      <p class="card-checked">Checked ${checkedLabel(deal.checked)} · ${deal.source}</p>
    </div>
    <div class="hero-buy">
      <p class="card-price"><span class="sale">${money(deal.sale)}</span> <s class="usual">${money(deal.usual)}</s></p>
      <p class="card-save">You save ${money(saving)}</p>
      ${alsoAt}
      <a class="card-link" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} &rarr;</a>
    </div>
  `;
    return el;
  }
  el.innerHTML = `
    <div class="card-top">
      <span class="badge-off">-${deal.pct}%</span>
      <span class="badge-verdict ${VERDICT_CLASS[deal.verdict] || ''}">${deal.verdict}</span>
    </div>
    <h3 class="card-name">${deal.product}</h3>
    <p class="card-meta"><span class="store">${deal.store}</span><span class="cat">${deal.category}</span></p>
    <p class="card-price"><span class="sale">${money(deal.sale)}</span> <s class="usual">${money(deal.usual)}</s></p>
    <p class="card-save">You save ${money(saving)}</p>
    ${alsoAt}
    <p class="card-evidence">${deal.evidence}</p>
    <p class="card-checked">Checked ${checkedLabel(deal.checked)} · ${deal.source}</p>
    <a class="card-link" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} &rarr;</a>
  `;
  return el;
}

export function renderDeals(container, deals) {
  container.textContent = '';
  deals.forEach((deal, i) => {
    const hero = i === 0 && deal.id === 'lego-botanicals-orchid-amazon';
    container.appendChild(dealCard(deal, hero));
  });
}

export function renderCount(countEl, shown, total, sortLabel) {
  countEl.textContent = shown === total
    ? `${shown} deals · ${sortLabel}`
    : `${shown} of ${total} deals · ${sortLabel}`;
}

export function renderEmpty(container) {
  container.textContent = '';
  const p = document.createElement('p');
  p.className = 'empty';
  p.textContent = 'No deals match those filters. Loosen the discount or clear the search.';
  container.appendChild(p);
}
