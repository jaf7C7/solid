// Each component "renders" by pushing a line to screen, and counts how many
// times it has rendered.

export function cartBadge(store, screen) {
  const stats = { renders: 0 };
  store.subscribe((state) => {
    stats.renders++;
    const n = state.cart.items.reduce((sum, i) => sum + i.qty, 0);
    screen.push(`cart badge: ${n} items`);
  });
  return stats;
}

export function greeting(store, screen) {
  const stats = { renders: 0 };
  store.subscribe((state) => {
    stats.renders++;
    screen.push(`greeting: Hello, ${state.user.name}`);
  });
  return stats;
}

export function themeToggle(store, screen) {
  const stats = { renders: 0 };
  store.subscribe((state) => {
    stats.renders++;
    screen.push(`theme toggle: ${state.ui.theme === 'dark' ? '☾' : '☀'}`);
  });
  return stats;
}
