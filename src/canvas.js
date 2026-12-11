import { updateLayout } from './layout.js';

export const canvas = document.getElementById('canvas');
export const canvasContext = canvas.getContext('2d');

updateLayout(canvas);

window.addEventListener('resize', () => {
    updateLayout(canvas);
});

export let drawStatus;
export let currentButton = 0;

export function setCurrentButton(value) {
    currentButton = value;
}

export function setDrawStatus(value) {
    drawStatus = value;
}