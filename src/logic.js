import {
    GAME,
    CURSOR,
    BUTTONPLAY,
    PHONE,
    DOOR,
    BOX1,
    BOX2,
    BOX3,
    BACKBUTTON,
    CAT,
} from './objects.js';
import { openButton } from './openButton.js';

export let qrcod = getRandomInt(100);
export let number1 = getRandomInt(100);
export let number2 = getRandomInt(100);
export let randomBox = getRandomInt(3);
export let boxes = 0;

export function setBoxes(value) {
    boxes = value;
}

export function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

export function numbers() {
    qrcod = getRandomInt(100);
    number1 = getRandomInt(100);
    number2 = getRandomInt(100);

    let nextBox = getRandomInt(3) + 1; // 1, 2 или 3
    randomBox = nextBox;
    boxes = nextBox;

    console.log(qrcod, number1, number2, 'box:', randomBox);
}

export function clampCursorPosition() {
    if (CURSOR.x < 0) {
        CURSOR.x = 0;
    }
    if (CURSOR.x + CURSOR.width > GAME.width) {
        CURSOR.x = GAME.width - CURSOR.width;
    }
    if (CURSOR.y < 0) {
        CURSOR.y = 0;
    }
    if (CURSOR.y + CURSOR.height > GAME.height) {
        CURSOR.y = GAME.height - CURSOR.height;
    }
}

export function onCanvasMouseMove(event) {
    CURSOR.x = event.clientX;
    CURSOR.y = event.clientY;
    clampCursorPosition();
}

export function isOnButton(event, object) {
    return (
        event.x >= object.x &&
        event.x <= object.x + object.width &&
        event.y >= object.y &&
        event.y <= object.y + object.height
    );
}

export function initEventsListeners() {
    window.addEventListener('mousemove', onCanvasMouseMove);
    window.addEventListener('click', (event) => openButton(event, BUTTONPLAY));
    window.addEventListener('click', (event) => openButton(event, PHONE));
    window.addEventListener('click', (event) => openButton(event, DOOR));
    window.addEventListener('click', (event) => openButton(event, BOX1));
    window.addEventListener('click', (event) => openButton(event, BOX2));
    window.addEventListener('click', (event) => openButton(event, BOX3));
    window.addEventListener('click', (event) => openButton(event, BACKBUTTON));
    window.addEventListener('click', (event) => openButton(event, CAT));
}