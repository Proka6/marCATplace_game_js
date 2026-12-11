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
import { cats } from './importImage.js';
import { initAnimation } from './animation.js';
import { isOnButton, numbers, setBoxes } from './logic.js';
import {
    currentButton,
    setCurrentButton,
    drawStatus,
    setDrawStatus,
} from './canvas.js';

let c = 0;
let screen = 0;

function play() {
    setDrawStatus(requestAnimationFrame(() => {}));
}

export function openButton(event, object) {
    if (!GAME.currentScreen.includes(object)) {
        return;
    }

    if (isOnButton(event, object)) {
        cancelAnimationFrame(drawStatus);

        if (object === BUTTONPLAY) {
            GAME.currentScreen = GAME.pvzScreen;
        }

        if (object === PHONE && GAME.buttons[currentButton] === 'phone') {
            GAME.currentScreen = GAME.pvzScreenWithNumber;
            setCurrentButton((currentButton + 1) % GAME.buttons.length);
            console.log('mew');
        }

        if (object === DOOR && GAME.buttons[currentButton] === 'door') {
            GAME.currentScreen = GAME.warehouseScreen;
            setCurrentButton((currentButton + 1) % GAME.buttons.length);
            console.log('mew');
        }

        if (object === BOX1 && GAME.buttons[currentButton] === 'box') {
            GAME.currentScreen = GAME.warehouseNoBox1;
            setCurrentButton((currentButton + 1) % GAME.buttons.length);
            setBoxes(1);
            console.log('mew1');
        }

        if (object === BOX2 && GAME.buttons[currentButton] === 'box') {
            GAME.currentScreen = GAME.warehouseNoBox2;
            setCurrentButton((currentButton + 1) % GAME.buttons.length);
            setBoxes(2);
            console.log('mew2');
        }

        if (object === BOX3 && GAME.buttons[currentButton] === 'box') {
            GAME.currentScreen = GAME.warehouseNoBox3;
            setCurrentButton((currentButton + 1) % GAME.buttons.length);
            setBoxes(3);
            console.log('mew3');
        }

        if (object === BACKBUTTON && GAME.buttons[currentButton] === 'back') {
            GAME.currentScreen = GAME.pvzScreenNoPhone;
            setCurrentButton((currentButton + 1) % GAME.buttons.length);
            console.log('mew');
        }

        if (object === CAT && GAME.buttons[currentButton] === 'cat') {
            const catImg = cats[c % cats.length];
            CAT.currentW = Math.floor(CAT.width / 10);
            CAT.currentH = Math.floor(CAT.height / 10);
            initAnimation(CAT, catImg);
            GAME.currentScreen = GAME.pvzScreenWithBox;
            setCurrentButton((currentButton + 1) % GAME.buttons.length);
            console.log('mew');
            c++;
            screen++;
            console.log(screen);
            numbers();
        }

        if (object === FON) {
            const catImg = cats[c % cats.length];
            initAnimation(CAT, catImg);
            GAME.currentScreen = GAME.pvzScreen;
            console.log('mew');
        }

        if (screen === 3) {
            GAME.currentScreen = GAME.endScreen;
        }

        play();
    }
}