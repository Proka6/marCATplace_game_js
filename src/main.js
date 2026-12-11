import { initAllAnimations } from './animation.js';
import { drawScreen } from './draw.js';
import { initEventsListeners } from './input.js';

initAllAnimations();
initEventsListeners();
setInterval(drawScreen, 16);