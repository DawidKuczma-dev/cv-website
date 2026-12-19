import { initI18n } from './i18n.js';
import { initSliders } from './sliders.js';
import { initScrollAnimations } from './scroll-animations.js';

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initScrollAnimations();
  initSliders();
});
