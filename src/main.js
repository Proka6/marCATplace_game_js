import { initAllAnimations } from './animation.js';
import { drawScreen } from './draw.js';
import { initEventsListeners } from './logic.js';

initAllAnimations();
initEventsListeners();
setInterval(drawScreen, 16);