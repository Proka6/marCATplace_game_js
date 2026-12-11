import { BACKGROUND } from './objects.js';

const canvas = document.getElementById('canvas');
canvas.width = BACKGROUND.width;
canvas.height = BACKGROUND.height;

export const canvasContext = canvas.getContext('2d');
export let drawStatus;
export let currentButton = 0;

export function setCurrentButton(value) {
    currentButton = value;
}

export function setDrawStatus(value) {
    drawStatus = value;
}