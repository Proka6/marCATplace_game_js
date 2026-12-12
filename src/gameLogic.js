import {
    GAME,
    BUTTONPLAY,
    PHONE,
    DOOR,
    BOX,
    BOX1,
    BOX2,
    BOX3,
    BACKBUTTON,
    CAT,
    FON,
} from './objects.js';
import { cats, initAnimation } from './animation.js';
import {
    currentButton,
    setCurrentButton,
    drawStatus,
    setDrawStatus,
} from './canvas.js';
import { resetCatAndBoxLayout, updateStarsLayout } from './layout.js';

export function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function pickDistinctNumbers(count, max) {
    const used = new Set();
    while (used.size < count) {
        used.add(getRandomInt(max));
    }
    return [...used];
}

let [initialQr, initialN1, initialN2] = pickDistinctNumbers(3, 100);

export let qrcod = initialQr;
export let number1 = initialN1;
export let number2 = initialN2;
export let randomBox = getRandomInt(3) + 1;

export let rating = 5;
export let isCatExiting = false;

let catIndex = 0;
let screenCount = 0;

function resetBoxSize() {
    BOX.currentW = BOX.width;
    BOX.currentH = BOX.height;
}

function resetPhoneAnimation() {
    PHONE.currentW = Math.max(1, Math.floor(PHONE.width / 8));
    PHONE.currentH = Math.max(1, Math.floor(PHONE.height / 8));
}

function resetCatAnimation() {
    CAT.currentW = Math.max(1, Math.floor(CAT.width / 6));
    CAT.currentH = Math.max(1, Math.floor(CAT.height / 6));
}

export function finishCatExit() {
    if (!isCatExiting) return;
    isCatExiting = false;

    if (screenCount >= 3) {
        GAME.currentScreen = GAME.endScreen;
        updateStarsLayout();
    } else {
        const catImg = cats[catIndex % cats.length];
        resetCatAndBoxLayout();
        resetBoxSize();
        resetCatAnimation();
        resetPhoneAnimation();
        initAnimation(CAT, catImg);
        GAME.currentScreen = GAME.pvzScreen;
        updateStarsLayout();
    }
}

function checkBoxChoice(chosenBox) {
    if (chosenBox !== randomBox) {
        rating = Math.max(0, rating - 1);
    } else {
        rating = Math.min(5, rating + 1);
    }
}

export function generateNumbers() {
    const [nextQr, nextN1, nextN2] = pickDistinctNumbers(3, 100);
    qrcod = nextQr;
    number1 = nextN1;
    number2 = nextN2;
    randomBox = getRandomInt(3) + 1;
    console.log(qrcod, number1, number2, 'box:', randomBox);
}

function isOnButton(event, object) {
    return (
        event.clientX >= object.x &&
        event.clientX <= object.x + object.width &&
        event.clientY >= object.y &&
        event.clientY <= object.y + object.height
    );
}

function nextButtonStep() {
    setCurrentButton((currentButton + 1) % GAME.buttons.length);
}

function play() {
    setDrawStatus(requestAnimationFrame(() => {}));
}

export function handleObjectClick(event, object) {
    if (!GAME.currentScreen.includes(object)) return;
    if (!isOnButton(event, object)) return;
    if (isCatExiting) return; // Ждём окончания текущей анимации ухода

    cancelAnimationFrame(drawStatus);

    if (object === BUTTONPLAY) {
        resetCatAndBoxLayout();
        resetBoxSize();
        resetCatAnimation();
        resetPhoneAnimation();
        GAME.currentScreen = GAME.pvzScreen;
        updateStarsLayout();
    }

    if (object === PHONE && GAME.buttons[currentButton] === 'phone') {
        GAME.currentScreen = GAME.pvzScreenWithNumber;
        nextButtonStep();
        console.log('mew');
    }

    if (object === DOOR && GAME.buttons[currentButton] === 'door') {
        GAME.currentScreen = GAME.warehouseScreen;
        nextButtonStep();
        console.log('mew');
    }

    if (object === BOX1 && GAME.buttons[currentButton] === 'box') {
        GAME.currentScreen = GAME.warehouseNoBox1;
        nextButtonStep();
        checkBoxChoice(1);
    }

    if (object === BOX2 && GAME.buttons[currentButton] === 'box') {
        GAME.currentScreen = GAME.warehouseNoBox2;
        nextButtonStep();
        checkBoxChoice(2);
    }

    if (object === BOX3 && GAME.buttons[currentButton] === 'box') {
        GAME.currentScreen = GAME.warehouseNoBox3;
        nextButtonStep();
        checkBoxChoice(3);
    }

    if (object === BACKBUTTON && GAME.buttons[currentButton] === 'back') {
        GAME.currentScreen = GAME.pvzScreenNoPhone;
        nextButtonStep();
        console.log('mew');
    }

    if (object === CAT && GAME.buttons[currentButton] === 'cat') {
        resetCatAndBoxLayout();
        resetBoxSize();
        CAT.currentW = CAT.width;
        CAT.currentH = CAT.height;
        isCatExiting = true;
        GAME.currentScreen = GAME.pvzScreenWithBox;
        nextButtonStep();
        catIndex++;
        screenCount++;
        generateNumbers();
        console.log('mew, screen:', screenCount);
    }

    if (object === FON) {
        if (screenCount >= 3) {
            GAME.currentScreen = GAME.endScreen;
            updateStarsLayout();
        } else {
            const catImg = cats[catIndex % cats.length];
            resetCatAndBoxLayout();
            resetBoxSize();
            resetCatAnimation();
            resetPhoneAnimation();
            initAnimation(CAT, catImg);
            GAME.currentScreen = GAME.pvzScreen;
            updateStarsLayout();
        }
        console.log('mew');
    }

    play();
}