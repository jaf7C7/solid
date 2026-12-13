// loadCatalogue fetches products from every source and returns the active
// ones, sorted by name. A failing source is reported, not fatal.
export function loadCatalogue(sources) {
  return Promise.allSettled(
    sources.map((s) => s.fetchAll().then((products) => products.filter((p) => p.active))),
  ).then((results) => {
    const products = [];
    const errors = [];
    for (const r of results) {
      if (r.status === 'fulfilled') products.push(...r.value);
      else errors.push(r.reason.message);
    }
    products.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    return { products, errors };
  });
}
