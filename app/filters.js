// filters.js — search, filter and sort logic, plus the URL hash state.
//
// The filter bar's state lives in the location hash so a filtered view can
// be opened directly, e.g. #cat=Tech&min=50&sort=discount
//   q     free-text search over product, store and category
//   cat   category chip (All = no filter)
//   store store select (All = no filter)
//   min   minimum discount %, 0 = no filter
//   sort  discount | savings | price-low | price-high

export const DEFAULT_STATE = {
  q: '',
  cat: 'All',
  store: 'All',
  min: 0,
  sort: 'discount',
};

export function readHashState() {
  const state = { ...DEFAULT_STATE };
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) return state;
  for (const pair of hash.split('&')) {
    const [rawKey, rawValue = ''] = pair.split('=');
    const key = decodeURIComponent(rawKey);
    const value = decodeURIComponent(rawValue);
    if (key === 'q') state.q = value;
    else if (key === 'cat') state.cat = value;
    else if (key === 'store') state.store = value;
    else if (key === 'min') state.min = Number(value) || 0;
    else if (key === 'sort') state.sort = value;
  }
  if (!['discount', 'savings', 'price-low', 'price-high'].includes(state.sort)) {
    state.sort = 'discount';
  }
  return state;
}

export function writeHashState(state) {
  const parts = [];
  if (state.q) parts.push(`q=${encodeURIComponent(state.q)}`);
  if (state.cat !== 'All') parts.push(`cat=${encodeURIComponent(state.cat)}`);
  if (state.store !== 'All') parts.push(`store=${encodeURIComponent(state.store)}`);
  if (state.min > 0) parts.push(`min=${state.min}`);
  if (state.sort !== 'discount') parts.push(`sort=${state.sort}`);
  const hash = parts.join('&');
  const next = hash ? `#${hash}` : window.location.pathname + window.location.search;
  history.replaceState(null, '', next);
}

export function applyFilters(deals, state) {
  const needle = state.q.trim().toLowerCase();
  const kept = deals.filter((deal) => {
    if (state.cat !== 'All' && deal.category !== state.cat) return false;
    if (state.store !== 'All' && deal.store !== state.store) return false;
    if (deal.pct < state.min) return false;
    if (needle) {
      const haystack = `${deal.product} ${deal.store} ${deal.category}`.toLowerCase();
      if (!haystack.includes(needle)) return false;
    }
    return true;
  });
  return sortDeals(kept, state.sort);
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === 'savings') {
    list.sort((a, b) => (b.usual - b.sale) - (a.usual - a.sale));
  } else if (sort === 'price-low') {
    list.sort((a, b) => a.sale - b.sale);
  } else if (sort === 'price-high') {
    list.sort((a, b) => b.sale - a.sale);
  } else {
    // Best deals first: biggest discount, then biggest dollar saving.
    list.sort((a, b) => (b.pct - a.pct) || ((b.usual - b.sale) - (a.usual - a.sale)));
  }
  return list;
}
