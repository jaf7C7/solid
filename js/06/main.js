import { cartBadge, greeting, themeToggle } from './components.js';
import { createStore } from './store.js';

const store = createStore({
  user: { name: 'Ada' },
  cart: { items: [] },
  ui: { theme: 'light', sidebarOpen: false },
});

const screen = [];
const counts = {
  cartBadge: cartBadge(store, screen),
  greeting: greeting(store, screen),
  themeToggle: themeToggle(store, screen),
};

store.update((s) => ({ ...s, ui: { ...s.ui, sidebarOpen: true } }));
store.update((s) => ({ ...s, cart: { items: [...s.cart.items, { sku: 'TEA', qty: 2 }] } }));
store.update((s) => ({ ...s, ui: { ...s.ui, theme: 'dark' } }));
store.update((s) => ({ ...s, ui: { ...s.ui, sidebarOpen: false } }));
store.update((s) => ({ ...s, user: { name: 'Ada Lovelace' } }));

for (const line of screen) console.log(line);
console.log('---');
for (const [name, stats] of Object.entries(counts)) {
  console.log(`${name} rendered ${stats.renders} times`);
}
