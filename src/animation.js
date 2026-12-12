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

const preloadedImages = new Map();

function getOrCreateCachedImage(src) {
    let cached = preloadedImages.get(src);
    if (!cached) {
        cached = new Image();
        cached.src = src;
        preloadedImages.set(src, cached);
    }
    return cached;
}

function preloadAllImages() {
    Object.values(IMAGES).forEach((src) => {
        if (src) getOrCreateCachedImage(src);
    });
    cats.forEach((src) => {
        if (src) getOrCreateCachedImage(src);
    });
}

export function initAnimation(object, image) {
    if (!image) return;

    const img = getOrCreateCachedImage(image);
    object.img = img;
    object.imgIsLoad = Boolean(img.complete && img.naturalWidth > 0);

    if (!object.imgIsLoad) {
        img.addEventListener(
            'load',
            () => {
                if (object.img === img) {
                    object.imgIsLoad = true;
                }
            },
            { once: true }
        );
    }
}

export function initAllAnimations() {
    preloadAllImages();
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