import {
    GAME,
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
import { cats, initAnimation } from './animation.js';
import {
    currentButton,
    setCurrentButton,
    drawStatus,
    setDrawStatus,
} from './canvas.js';
import { updateStarsLayout } from './layout.js';

export function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

export let qrcod = getRandomInt(100);
export let number1 = getRandomInt(100);
export let number2 = getRandomInt(100);
export let randomBox = getRandomInt(3) + 1;
export let boxes = 0;

export let rating = 5;

let catIndex = 0;
let screenCount = 0;

function checkBoxChoice(chosenBox) {
    if (chosenBox !== randomBox) {
        rating = Math.max(0, rating - 1); // отнимаем 1 звезду, но не ниже 0
    }
    else {
        rating = Math.min(5, rating + 1);
    }
}

export function generateNumbers() {
    qrcod = getRandomInt(100);
    number1 = getRandomInt(100);
    number2 = getRandomInt(100);
    randomBox = getRandomInt(3) + 1; // 1, 2 или 3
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

    cancelAnimationFrame(drawStatus);

    if (object === BUTTONPLAY) {
        GAME.currentScreen = GAME.pvzScreen;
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
        const catImg = cats[catIndex % cats.length];
        CAT.currentW = Math.floor(CAT.width / 10);
        CAT.currentH = Math.floor(CAT.height / 10);
        initAnimation(CAT, catImg);
        GAME.currentScreen = GAME.endScreen; 
        updateStarsLayout();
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
            initAnimation(CAT, catImg);
            GAME.currentScreen = GAME.pvzScreen;
        }
        console.log('mew');
    }ы
    play();
}