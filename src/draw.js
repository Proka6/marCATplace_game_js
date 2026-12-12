import { canvasContext } from './canvas.js';
import { LAYOUT } from './layout.js';
import {
    qrcod,
    number1,
    number2,
    randomBox,
    rating,
} from './gameLogic.js';
import {
    BOX,
    BOX1,
    BOX2,
    BOX3,
    STARS,
    CAT,
    DOOR,
    PHONE,
    TEXT,
    TEXTBOX,
    GAME,
    BACKGROUND,
} from './objects.js';

function isBackgroundObject(object) {
    return Boolean(
        object.isBackground ||
        object.isBackground1 ||
        object.isBackground2 ||
        object.isFon
    );
}

function drawCoverImage(img, x, y, width, height) {
    const imgW = img.naturalWidth || img.width;
    const imgH = img.naturalHeight || img.height;
    if (!imgW || !imgH || !width || !height) return;

    const imgRatio = imgW / imgH;
    const boxRatio = width / height;

    let drawW;
    let drawH;
    let offsetX;
    let offsetY;

    if (imgRatio > boxRatio) {
        drawH = height;
        drawW = height * imgRatio;
        offsetX = x - (drawW - width) / 2;
        offsetY = y;
    } else {
        drawW = width;
        drawH = width / imgRatio;
        offsetX = x;
        offsetY = y - (drawH - height) / 2;
    }

    canvasContext.save();
    canvasContext.beginPath();
    canvasContext.rect(x, y, width, height);
    canvasContext.clip();
    canvasContext.drawImage(img, offsetX, offsetY, drawW, drawH);
    canvasContext.restore();
}

function drawStar(cx, cy, spikes, outerRadius, innerRadius, fillStyle, strokeStyle) {
    let rot = (Math.PI / 2) * 3;
    let x = cx;
    let y = cy;
    const step = Math.PI / spikes;

    canvasContext.beginPath();
    canvasContext.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        canvasContext.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        canvasContext.lineTo(x, y);
        rot += step;
    }
    canvasContext.lineTo(cx, cy - outerRadius);
    canvasContext.closePath();
    canvasContext.fillStyle = fillStyle;
    canvasContext.fill();
    canvasContext.strokeStyle = strokeStyle;
    canvasContext.stroke();
}

function drawText(object, number) {
    const padX = 3 * LAYOUT.scale;
    const padY = 8 * LAYOUT.scale;
    const textOffsetY = 35 * LAYOUT.scale;
    const fontSize = Math.max(12, Math.round(32 * LAYOUT.scale));

    canvasContext.fillStyle = TEXTBOX.colorStroke;
    canvasContext.fillRect(
        object.x - padX,
        object.y + object.height + padY,
        TEXT.width,
        TEXT.height
    );
    canvasContext.font = `${fontSize}px serif`;
    canvasContext.fillStyle = TEXTBOX.color;
    canvasContext.fillText(number, object.x, object.y + object.height + textOffsetY);
}

function drawTextPhone() {
    const padX = 3 * LAYOUT.scale;
    const padY = 25 * LAYOUT.scale;
    const textOffsetY = 55 * LAYOUT.scale;
    const fontSize = Math.max(12, Math.round(35 * LAYOUT.scale));

    canvasContext.fillStyle = TEXT.colorStroke;
    canvasContext.fillRect(
        PHONE.x - padX,
        PHONE.y + PHONE.height + padY,
        TEXT.width,
        TEXT.height
    );
    canvasContext.font = `${fontSize}px serif`;
    canvasContext.fillStyle = TEXT.color;
    canvasContext.fillText(qrcod, PHONE.x, PHONE.y + PHONE.height + textOffsetY);
}

function updateCatExitWithBox() {
    if (GAME.currentScreen !== GAME.pvzScreenWithBox) return;

    const targetX = DOOR.x + DOOR.width * 0.25;
    const moveStepX = Math.max(1.2, 2.8 * LAYOUT.scale);
    const shrinkStepW = Math.max(1.2, 2.8 * LAYOUT.scale);

    // Плавное движение влево к двери
    if (CAT.x > targetX) {
        CAT.x = Math.max(targetX, CAT.x - moveStepX);
    }

    const boxTargetX = CAT.x - 15 * LAYOUT.scale;
    if (BOX.x > boxTargetX) {
        BOX.x = Math.max(boxTargetX, BOX.x - moveStepX);
    }

    // Плавное уменьшение кота
    const ratioCat = CAT.width / Math.max(1, CAT.height);
    const minCatW = Math.max(12, CAT.width * 0.2);
    if (CAT.currentW > minCatW) {
        CAT.currentW = Math.max(minCatW, CAT.currentW - shrinkStepW);
        CAT.currentH = CAT.currentW / ratioCat;
    }

    // Плавное уменьшение коробки вместе с котом
    if (BOX.currentW === undefined) {
        BOX.currentW = BOX.width;
        BOX.currentH = BOX.height;
    }
    const ratioBox = BOX.width / Math.max(1, BOX.height);
    const minBoxW = Math.max(10, BOX.width * 0.2);
    if (BOX.currentW > minBoxW) {
        BOX.currentW = Math.max(minBoxW, BOX.currentW - shrinkStepW * 0.6);
        BOX.currentH = BOX.currentW / ratioBox;
    }
}

function draw(object) {
    if (object.isStar) {
        const count = Math.max(0, Math.min(STARS.stars.length, rating));
        for (let s = 0; s < count; s++) {
            const star = STARS.stars[s];
            drawStar(
                star.x,
                star.y,
                star.spikes,
                star.outerRadius,
                star.innerRadius,
                star.fillColor,
                star.strokeColor
            );
        }
    } else if (object.isText) {
        drawTextPhone();
    } else if (object.isTextBox) {
        if (randomBox === 1) {
            drawText(BOX1, qrcod);
            drawText(BOX2, number1);
            drawText(BOX3, number2);
        } else if (randomBox === 2) {
            drawText(BOX2, qrcod);
            drawText(BOX1, number1);
            drawText(BOX3, number2);
        } else if (randomBox === 3) {
            drawText(BOX3, qrcod);
            drawText(BOX1, number1);
            drawText(BOX2, number2);
        }
    } else if (object.imgIsLoad && isBackgroundObject(object)) {
        drawCoverImage(object.img, object.x, object.y, object.width, object.height);
    } else if (object.isBox && object.imgIsLoad) {
        const w = object.currentW ?? object.width;
        const h = object.currentH ?? object.height;
        canvasContext.drawImage(object.img, object.x, object.y, w, h);
    } else if (object.imgIsLoad && !object.isCat && !object.isPhone) {
        canvasContext.drawImage(object.img, object.x, object.y, object.width, object.height);
    } else if (object.isCat && object.imgIsLoad) {
        if (GAME.currentScreen !== GAME.pvzScreenWithBox) {
            const ratio = CAT.width / Math.max(1, CAT.height);
            const growStep = Math.max(2, 5 * LAYOUT.scale);
            CAT.currentW = Math.min(CAT.width, CAT.currentW + growStep);
            CAT.currentH = Math.min(CAT.height, CAT.currentW / ratio);
        }
        canvasContext.drawImage(object.img, object.x, object.y, CAT.currentW, CAT.currentH);
    } else if (object.isPhone && object.imgIsLoad) {
        const ratio = PHONE.width / Math.max(1, PHONE.height);
        const growStep = Math.max(1.5, 3.5 * LAYOUT.scale);
        PHONE.currentW = Math.min(PHONE.width, PHONE.currentW + growStep);
        PHONE.currentH = Math.min(PHONE.height, PHONE.currentW / ratio);
        canvasContext.drawImage(object.img, object.x, object.y, PHONE.currentW, PHONE.currentH);
    } else if (!object.isCat) {
        canvasContext.fillStyle = object.color;
        canvasContext.fillRect(object.x, object.y, object.width, object.height);
    }
}

export function drawScreen() {
    updateCatExitWithBox();
    canvasContext.clearRect(0, 0, BACKGROUND.width, BACKGROUND.height);
    for (let i = 0; i < GAME.currentScreen.length; i++) {
        draw(GAME.currentScreen[i]);
    }
}