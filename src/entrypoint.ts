import type { Alpine } from 'alpinejs';

export default (Alpine: Alpine) => {
  // Register any global Alpine.js plugins or stores here
  Alpine.store('sidebar', { open: false });
};
