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
    FON,
} from './objects.js';
import { handleObjectClick } from './gameLogic.js';

const CLICKABLE_OBJECTS = [
    BUTTONPLAY,
    PHONE,
    DOOR,
    BOX1,
    BOX2,
    BOX3,
    BACKBUTTON,
    CAT,
    FON,
];

function clampCursorPosition() {
    if (CURSOR.x < 0) CURSOR.x = 0;
    if (CURSOR.x + CURSOR.width > GAME.width) CURSOR.x = GAME.width - CURSOR.width;
    if (CURSOR.y < 0) CURSOR.y = 0;
    if (CURSOR.y + CURSOR.height > GAME.height) CURSOR.y = GAME.height - CURSOR.height;
}

function onCanvasMouseMove(event) {
    CURSOR.x = event.clientX;
    CURSOR.y = event.clientY;
    clampCursorPosition();
}

export function initEventsListeners() {
    window.addEventListener('mousemove', onCanvasMouseMove);
    window.addEventListener('click', (event) => {
        for (const obj of CLICKABLE_OBJECTS) {
            handleObjectClick(event, obj);
        }
    });
}