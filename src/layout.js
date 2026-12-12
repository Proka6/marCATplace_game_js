import {
    BACKGROUND,
    BACKGROUND1,
    BACKGROUND2,
    FON,
    BUTTONPLAY,
    BACKBUTTON,
    BOX,
    BOX1,
    BOX2,
    BOX3,
    CAT,
    CURSOR,
    DOOR,
    PHONE,
    TABLE,
    TEXT,
    TEXTBOX,
    STARS,
    GAME,
} from './objects.js';
import { rating } from './gameLogic.js';

export const BASE_WIDTH = 1520;
export const BASE_HEIGHT = 820;

const BASE_CAT = {
    x: BASE_WIDTH / 2 - 50,
    y: BASE_HEIGHT / 1.4 - 270,
    w: 200,
    h: 220,
};

const BASE_BOX = {
    x: BASE_WIDTH / 2 - 100,
    y: BASE_HEIGHT / 1.5 - 72,
    w: 100,
    h: 72,
};

export const LAYOUT = {
    width: window.innerWidth,
    height: window.innerHeight,
    scale: 1,
    offsetX: 0,
    offsetY: 0,
};

function applyScale(obj, baseX, baseY, baseW, baseH) {
    obj.x = LAYOUT.offsetX + baseX * LAYOUT.scale;
    obj.y = LAYOUT.offsetY + baseY * LAYOUT.scale;
    obj.width = baseW * LAYOUT.scale;
    obj.height = baseH * LAYOUT.scale;
}

export function resetCatAndBoxLayout() {
    applyScale(CAT, BASE_CAT.x, BASE_CAT.y, BASE_CAT.w, BASE_CAT.h);
    applyScale(BOX, BASE_BOX.x, BASE_BOX.y, BASE_BOX.w, BASE_BOX.h);
}

export function updateStarsLayout() {
    if (GAME.currentScreen !== GAME.endScreen) {
        STARS.stars.forEach((star, index) => {
            star.x = LAYOUT.offsetX + (50 + index * 70) * LAYOUT.scale;
            star.y = LAYOUT.offsetY + 50 * LAYOUT.scale;
            star.outerRadius = 35 * LAYOUT.scale;
            star.innerRadius = 15 * LAYOUT.scale;
        });
    } else {
        const count = Math.max(0, Math.min(STARS.stars.length, rating));
        const stepX = 110 * LAYOUT.scale;
        const totalWidth = count > 1 ? (count - 1) * stepX : 0;
        const startX = LAYOUT.width / 2 - totalWidth / 2;

        STARS.stars.forEach((star, index) => {
            star.x = startX + index * stepX;
            star.y = LAYOUT.height / 2;
            star.outerRadius = 55 * LAYOUT.scale;
            star.innerRadius = 24 * LAYOUT.scale;
        });
    }
}

export function updateLayout(canvas) {
    LAYOUT.width = window.innerWidth;
    LAYOUT.height = window.innerHeight;

    canvas.width = LAYOUT.width;
    canvas.height = LAYOUT.height;

    LAYOUT.scale = Math.min(LAYOUT.width / BASE_WIDTH, LAYOUT.height / BASE_HEIGHT);

    const sceneW = BASE_WIDTH * LAYOUT.scale;
    const sceneH = BASE_HEIGHT * LAYOUT.scale;

    LAYOUT.offsetX = (LAYOUT.width - sceneW) / 2;
    LAYOUT.offsetY = (LAYOUT.height - sceneH) / 2;

    GAME.width = LAYOUT.width;
    GAME.height = LAYOUT.height;

    [BACKGROUND, BACKGROUND1, BACKGROUND2, FON].forEach((bg) => {
        bg.x = 0;
        bg.y = 0;
        bg.width = LAYOUT.width;
        bg.height = LAYOUT.height;
    });

    applyScale(BUTTONPLAY, BASE_WIDTH / 2 - 100, BASE_HEIGHT / 2 - 50, 200, 100);
    applyScale(BACKBUTTON, BASE_WIDTH - 100, BASE_HEIGHT - 100, 100, 100);

    applyScale(BOX, BASE_BOX.x, BASE_BOX.y, BASE_BOX.w, BASE_BOX.h);
    applyScale(BOX1, BASE_WIDTH / 2 - 150, BASE_HEIGHT / 1.8 - 50, 100, 72);
    applyScale(BOX2, BASE_WIDTH / 2, BASE_HEIGHT / 2 + 50, 100, 72);
    applyScale(BOX3, BASE_WIDTH / 2, BASE_HEIGHT / 2.8 - 45, 100, 72);

    applyScale(CAT, BASE_CAT.x, BASE_CAT.y, BASE_CAT.w, BASE_CAT.h);
    if (!CAT.currentW || CAT.currentW > CAT.width) {
        CAT.currentW = CAT.width;
        CAT.currentH = CAT.height;
    }

    applyScale(CURSOR, BASE_WIDTH / 2 - 100, BASE_HEIGHT / 3 - 100, 55, 90);
    applyScale(DOOR, 0, BASE_HEIGHT - 500, 250, 500);

    applyScale(PHONE, BASE_WIDTH / 2.1 + 200 - 20, BASE_HEIGHT / 1.5 - 80, 35, 80);
    if (!PHONE.currentW || PHONE.currentW > PHONE.width) {
        PHONE.currentW = PHONE.width;
        PHONE.currentH = PHONE.height;
    }

    applyScale(TABLE, BASE_WIDTH - 1000, BASE_HEIGHT - 450, 1000, 450);

    TEXT.width = 60 * LAYOUT.scale;
    TEXT.height = 35 * LAYOUT.scale;
    TEXTBOX.width = 60 * LAYOUT.scale;
    TEXTBOX.height = 35 * LAYOUT.scale;

    updateStarsLayout();
}