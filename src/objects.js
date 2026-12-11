//===================BACKGROUND===================

export const BACKGROUND = {
    width: 1520,
    height: 820,
    color: '#F5F0E1',
    x: 0,
    y: 0,
    isBackground: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
};

export const BACKGROUND1 = {
    width: 1520,
    height: 820,
    color: '#F5F0E1',
    x: 0,
    y: 0,
    isBackground1: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
};

export const FON = {
    width: 1520,
    height: 820,
    color: '#F5F0E1',
    x: 0,
    y: 0,
    isFon: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
};

export const BACKGROUND2 = {
    width: 1520,
    height: 820,
    color: '#F5F0E1',
    x: 0,
    y: 0,
    isBackground2: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
};

//===================BUTTONS===================

export const BUTTONPLAY = {
    width: 200,
    height: 100,
    color: 'green',
    x: BACKGROUND.width / 2 - 100,
    y: BACKGROUND.height / 2 - 50,
    isPlay: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
};

export const BACKBUTTON = {
    width: 100,
    height: 100,
    color: 'red',
    x: BACKGROUND.width - 100,
    y: BACKGROUND.height - 100,
    isBack: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
};

//===================BOXES===================

export const BOX = {
    width: 100,
    height: 72,
    color: 'purple',
    x: BACKGROUND.width / 2 - 100,
    y: BACKGROUND.height / 1.5 - 72,
    isBox: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
};

export const BOX1 = {
    width: 100,
    height: 72,
    color: 'purple',
    x: BACKGROUND.width / 2 - 150,
    y: BACKGROUND.height / 1.8 - 50,
    isBox: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
    number: 1,
};

export const BOX2 = {
    width: 100,
    height: 72,
    color: 'purple',
    x: BACKGROUND.width / 2,
    y: BACKGROUND.height / 2 + 50,
    isBox: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
    number: 2,
};

export const BOX3 = {
    width: 100,
    height: 72,
    color: 'purple',
    x: BACKGROUND.width / 2,
    y: BACKGROUND.height / 2.8 - 45,
    isBox: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
    number: 3,
};

//===================TEXT===================

export const TEXT = {
    width: 60,
    height: 35,
    color: 'purple',
    colorStroke: 'white',
    isText: true,
    img: new Image(),
    size: 80,
};

export const TEXTBOX = {
    width: 30,
    height: 80,
    color: 'purple',
    colorStroke: 'white',
    isTextBox: true,
    img: new Image(),
    size: 80,
};

//===================STARS===================

const STAR1 = {
    x: 50,
    y: 50,
    outerRadius: 35,
    innerRadius: 15,
    spikes: 5,
    fillColor: 'gold',
    strokeColor: 'orange',
};

const STAR2 = {
    x: 120,
    y: 50,
    outerRadius: 35,
    innerRadius: 15,
    spikes: 5,
    fillColor: 'gold',
    strokeColor: 'orange',
};

const STAR3 = {
    x: 190,
    y: 50,
    outerRadius: 35,
    innerRadius: 15,
    spikes: 5,
    fillColor: 'gold',
    strokeColor: 'orange',
};

const STAR4 = {
    x: 260,
    y: 50,
    outerRadius: 35,
    innerRadius: 15,
    spikes: 5,
    fillColor: 'gold',
    strokeColor: 'orange',
};

const STAR5 = {
    x: 330,
    y: 50,
    outerRadius: 35,
    innerRadius: 15,
    spikes: 5,
    fillColor: 'gold',
    strokeColor: 'orange',
};

export const STARS = {
    stars: [STAR1, STAR2, STAR3, STAR4, STAR5],
    isStar: true,
};

//===================OTHER===================

export const CAT = {
    width: 200,
    height: 220,
    currentW: 20,
    currentH: 22,
    color: '#FF7F50',
    x: BACKGROUND.width / 2 - 50,
    y: BACKGROUND.height / 1.4 - 270,
    isCat: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
};

export const CURSOR = {
    width: 55,
    height: 90,
    color: 'purple',
    x: BACKGROUND.width / 2 - 100,
    y: BACKGROUND.height / 3 - 100,
    isCursor: true,
    img: new Image(),
    explosion: false,
    imgIsLoad: false,
    count: 0,
    size: 80,
};

export const DOOR = {
    width: 250,
    height: 500,
    color: 'purple',
    x: 0,
    y: BACKGROUND.height - 500,
    isDoor: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
};

export const PHONE = {
    width: 35,
    height: 80,
    currentW: 4,
    currentH: 8,
    color: 'grey',
    x: BACKGROUND.width / 2.1 + CAT.width - 20,
    y: BACKGROUND.height / 1.5 - 80,
    isPhone: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
};

export const TABLE = {
    width: 1000,
    height: 450,
    color: '#B0E0E6',
    x: BACKGROUND.width - 1000,
    y: BACKGROUND.height - 450,
    isTable: true,
    img: new Image(),
    imgIsLoad: false,
    count: 0,
    explosion: false,
    size: 80,
};

//===================GAME===================

export const GAME = {
    width: 1520,
    height: 820,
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