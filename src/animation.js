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
import {
    imageBackground,
    imagePlay,
    imageBackground1,
    imageTable,
    imagePhone,
    imageDoor,
    imageBackground2,
    imageBox,
    imageBack,
    imageCursor,
    imageFon,
    cats,
} from './importImage.js';

export function initAnimation(object, image) {
    if (!image) return;
    object.img.src = image;
    object.img.onload = () => {
        object.imgIsLoad = true;
    };
}

export function initAllAnimations() {
    initAnimation(BACKGROUND, imageBackground);
    initAnimation(BUTTONPLAY, imagePlay);
    initAnimation(BACKGROUND1, imageBackground1);
    initAnimation(CAT, cats[0]);
    initAnimation(TABLE, imageTable);
    initAnimation(PHONE, imagePhone);
    initAnimation(DOOR, imageDoor);
    initAnimation(BACKGROUND2, imageBackground2);
    initAnimation(BOX, imageBox);
    initAnimation(BOX1, imageBox);
    initAnimation(BOX2, imageBox);
    initAnimation(BOX3, imageBox);
    initAnimation(BACKBUTTON, imageBack);
    initAnimation(CURSOR, imageCursor);
    initAnimation(FON, imageFon);
}