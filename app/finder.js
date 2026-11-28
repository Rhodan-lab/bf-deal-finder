const weight = { "NEW LOW": 1.35, STRONG: 1.12, FAIR: 0.82, INFLATED: 0.28 };

export function discount(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function dealScore(deal) {
  return discount(deal) * weight[deal.verdict];
}

export function filterDeals(deals, filters) {
  const query = filters.query.trim().toLocaleLowerCase();
  const results = deals.filter((deal) => {
    const matchesQuery = !query || `${deal.title} ${deal.store} ${deal.category}`.toLocaleLowerCase().includes(query);
    return matchesQuery
      && (!filters.category || deal.category === filters.category)
      && (!filters.store || deal.store === filters.store)
      && discount(deal) >= Number(filters.minimum || 0);
  });

  const sorters = {
    best: (a, b) => dealScore(b) - dealScore(a) || a.price - b.price,
    price: (a, b) => a.price - b.price || dealScore(b) - dealScore(a),
    newest: (a, b) => Date.parse(b.checked) - Date.parse(a.checked) || dealScore(b) - dealScore(a),
  };
  return results.sort(sorters[filters.sort] || sorters.best);
}

export function uniqueValues(deals, field) {
  return [...new Set(deals.map((deal) => deal[field]))].sort((a, b) => a.localeCompare(b));
}
