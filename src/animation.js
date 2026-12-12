import {
    BACKGROUND,
    BUTTONPLAY,
    BACKGROUND1,
    CAT,
    TABLE,
    PHONE,
    DOOR,
    BACKGROUND2,
    BOX,
    BOX1,
    BOX2,
    BOX3,
    BACKBUTTON,
    CURSOR,
    FON,
} from './objects.js';

const IMAGES = {
    background: './picture/fon.png',
    play: './picture/play.png',
    background1: './picture/fon1.png',
    table: './picture/table.png',
    phone: './picture/phone.png',
    door: './picture/door.png',
    background2: './picture/fon2.png',
    box: './picture/box.png',
    back: './picture/back.png',
    cursor: './picture/cursor.png',
    fon: './picture/prozrachnost.png',
};

export const cats = [
    './picture/a.png',
    './picture/wheels.png',
    './picture/boo.png',
    './picture/folga.png',
];

const preloadedCats = new Map();

function preloadCats() {
    for (const src of cats) {
        const img = new Image();
        img.src = src;
        preloadedCats.set(src, img);
    }
}

export function initAnimation(object, image) {
    if (!image) return;

    const cached = preloadedCats.get(image);
    if (cached && cached.complete && cached.naturalWidth > 0) {
        object.img = cached;
        object.imgIsLoad = true;
        return;
    }

    const img = cached || new Image();
    object.img = img;
    object.imgIsLoad = img.complete && img.naturalWidth > 0;

    img.onload = () => {
        if (object.img === img) {
            object.imgIsLoad = true;
        }
    };

    if (!img.src) {
        img.src = image;
    }
}

export function initAllAnimations() {
    preloadCats();
    initAnimation(BACKGROUND, IMAGES.background);
    initAnimation(BUTTONPLAY, IMAGES.play);
    initAnimation(BACKGROUND1, IMAGES.background1);
    initAnimation(CAT, cats[0]);
    initAnimation(TABLE, IMAGES.table);
    initAnimation(PHONE, IMAGES.phone);
    initAnimation(DOOR, IMAGES.door);
    initAnimation(BACKGROUND2, IMAGES.background2);
    initAnimation(BOX, IMAGES.box);
    initAnimation(BOX1, IMAGES.box);
    initAnimation(BOX2, IMAGES.box);
    initAnimation(BOX3, IMAGES.box);
    initAnimation(BACKBUTTON, IMAGES.back);
    initAnimation(CURSOR, IMAGES.cursor);
    initAnimation(FON, IMAGES.fon);
}