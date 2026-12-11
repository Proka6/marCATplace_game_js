function createEntity(props) {
    return {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        color: '#F5F0E1',
        img: new Image(),
        imgIsLoad: false,
        count: 0,
        explosion: false,
        size: 80,
        ...props,
    };
}

function createBackground(flagName) {
    return createEntity({
        [flagName]: true,
    });
}

function createBox(number = null) {
    return createEntity({
        color: 'purple',
        isBox: true,
        ...(number !== null ? { number } : {}),
    });
}

function createStars(count = 5) {
    const stars = [];
    for (let i = 0; i < count; i++) {
        stars.push({
            x: 50 + i * 70,
            y: 50,
            outerRadius: 35,
            innerRadius: 15,
            spikes: 5,
            fillColor: 'gold',
            strokeColor: 'orange',
        });
    }
    return {
        stars,
        isStar: true,
    };
}

//===================BACKGROUNDS===================
export const BACKGROUND = createBackground('isBackground');
export const BACKGROUND1 = createBackground('isBackground1');
export const BACKGROUND2 = createBackground('isBackground2');
export const FON = createBackground('isFon');

//===================BUTTONS===================
export const BUTTONPLAY = createEntity({ color: 'green', isPlay: true });
export const BACKBUTTON = createEntity({ color: 'red', isBack: true });

//===================BOXES===================
export const BOX = createBox();
export const BOX1 = createBox(1);
export const BOX2 = createBox(2);
export const BOX3 = createBox(3);

//===================TEXT===================
export const TEXT = createEntity({
    color: 'purple',
    colorStroke: 'white',
    isText: true,
});

export const TEXTBOX = createEntity({
    color: 'purple',
    colorStroke: 'white',
    isTextBox: true,
});

//===================STARS===================
export const STARS = createStars(5);

//===================OTHER===================
export const CAT = createEntity({
    color: '#FF7F50',
    isCat: true,
    currentW: 20,
    currentH: 22,
});

export const CURSOR = createEntity({
    color: 'purple',
    isCursor: true,
});

export const DOOR = createEntity({
    color: 'purple',
    isDoor: true,
});

export const PHONE = createEntity({
    color: 'grey',
    isPhone: true,
    currentW: 4,
    currentH: 8,
});

export const TABLE = createEntity({
    color: '#B0E0E6',
    isTable: true,
});

//===================GAME===================
export const GAME = {
    width: window.innerWidth,
    height: window.innerHeight,
    startScreen: [BACKGROUND, BUTTONPLAY],
    pvzScreen: [BACKGROUND1, CAT, TABLE, PHONE, DOOR, CURSOR, STARS],
    pvzScreenNoPhone: [BACKGROUND1, CAT, TABLE, DOOR, STARS],
    pvzScreenWithNumber: [BACKGROUND1, CAT, TABLE, PHONE, DOOR, TEXT, CURSOR, STARS],
    pvzScreenWithBox: [BACKGROUND1, CAT, TABLE, DOOR, BOX, STARS, FON],
    warehouseScreen: [BACKGROUND2, BOX1, BOX2, BOX3, BACKBUTTON, TEXTBOX],
    warehouseNoBox1: [BACKGROUND2, BOX2, BOX3, BACKBUTTON, TEXTBOX],
    warehouseNoBox2: [BACKGROUND2, BOX1, BOX3, BACKBUTTON, TEXTBOX],
    warehouseNoBox3: [BACKGROUND2, BOX1, BOX2, BACKBUTTON, TEXTBOX],
    endScreen: [BACKGROUND, STARS],
    currentScreen: [BACKGROUND, BUTTONPLAY],
    buttons: ['phone', 'door', 'box', 'back', 'cat'],
};