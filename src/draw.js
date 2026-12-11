import { canvasContext } from './canvas.js';
import {
    qrcod,
    number1,
    number2,
    randomBox,
    boxes,
} from './logic.js';
import {
    BOX1,
    BOX2,
    BOX3,
    STARS,
    CAT,
    PHONE,
    TEXT,
    TEXTBOX,
    GAME,
    BACKGROUND,
} from './objects.js';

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
    canvasContext.fillStyle = TEXTBOX.colorStroke;
    canvasContext.fillRect(
        object.x - 3,
        object.y + object.height + 8,
        TEXT.width,
        TEXT.height
    );
    canvasContext.font = '32px serif';
    canvasContext.fillStyle = TEXTBOX.color;
    canvasContext.fillText(number, object.x, object.y + object.height + 35);
}

function drawTextPhone() {
    canvasContext.fillStyle = TEXT.colorStroke;
    canvasContext.fillRect(
        PHONE.x - 3,
        PHONE.y + PHONE.height + 25,
        TEXT.width,
        TEXT.height
    );
    canvasContext.font = '35px serif';
    canvasContext.fillStyle = TEXT.color;
    canvasContext.fillText(qrcod, PHONE.x, PHONE.y + PHONE.height + 55);
}

function draw(object) {
    if (object.isStar) {
        const count = randomBox === boxes ? STARS.stars.length : STARS.stars.length - 1;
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
    } else if (object.imgIsLoad && !object.isCat && !object.isPhone) {
        canvasContext.drawImage(object.img, object.x, object.y);
    } else if (object.isCat && object.imgIsLoad) {
        canvasContext.drawImage(object.img, object.x, object.y, CAT.currentW, CAT.currentH);
        CAT.currentW++;
        CAT.currentH++;
        if (CAT.currentW >= CAT.width && CAT.currentH >= CAT.height) {
            CAT.currentW = CAT.width;
            CAT.currentH = CAT.height;
        }
    } else if (object.isPhone && object.imgIsLoad) {
        canvasContext.drawImage(object.img, object.x, object.y, PHONE.currentW, PHONE.currentH);
        PHONE.currentW++;
        PHONE.currentH++;
        if (PHONE.currentW >= PHONE.width && PHONE.currentH >= PHONE.height) {
            PHONE.currentW = PHONE.width;
            PHONE.currentH = PHONE.height;
        }
    } else {
        canvasContext.fillStyle = object.color;
        canvasContext.fillRect(object.x, object.y, object.width, object.height);
    }
}

export function drawScreen() {
    canvasContext.clearRect(0, 0, BACKGROUND.width, BACKGROUND.height);
    for (let i = 0; i < GAME.currentScreen.length; i++) {
        draw(GAME.currentScreen[i]);
    }
}