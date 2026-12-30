/** ┌─────────┤ Spacecraft ├───────── **//**
    │ 
    ├───┤ @About ├───[
    ├─┤ 
      │ An open-world, 2D, survival sandbox game.
      │ 
      │ You are a lone space explorer.
      │ You have crashlanded on a uncharted planet.
      │ Unfortunately for you, your warp crystal was destroyed, 
      │ which powers your ship.
      │ So, you must find and refine your a new one.
      │ What riches are hidden on this strange planet, and what
      │ terrors await you?
      │ 
      │ That is for you to find out...
    ├─┤ 
    │]
    │
    ├───┤ @Controls ├───[
    ├─┤              _______
      │    Use Tool /   |   \
      │ Break Block |  [-]  | Place Block
      │             |___|___|
      │             |       |
      │             \       /
      │              \_____/
      │                ___
      │               | W | Jump
      │            ___|___|___
      │      Move | A | S | D | Move
      │      Left |___|___|___| Right
      │ 
      │           ___
      │          |0-9| Change Current Item.
      │          |___|
      │ 
      │           ___
      │          |C/E| Open Crafting & Backpack.
      │          |___|
      │ 
      │           ___
      │          | F | Toggle Flashlight.
      │          |___|
    ├─┤
    │]
    │ 
    ├───┤ @Credits ├───[
    ├─┤  
      ├───┤ @Code ├───[
      ├─┤ 
        │ Daniel (@dkareh) - For loop protector code.
        │
        │ Bob Lyon (@BobLyon) - For the code that fixes the memory
        │ leak caused by using "new".
      ├─┤ 
      │ ]
      │ 
      ├───┤ @Play_Testers ├───[
      ├─┤ 
        │ The Broken One (@IHaveNoNameBBB)
        │
        │ Froggy (@froggy454)
      ├─┤ 
      │ ]
    ├─┤ 
    │]
    │ 
    ├───┤ @Bugs ├───[
    ├─┤ 
      │ None known!
    ├─┤ 
    │]
    │ 
**/

/** ───┤ Setup ├─── **/
// [

// Loop protector
(function() {return this;})().LoopProtector.prototype.leave = function() {};

// Memory leak fix
function whatNewDoes() {
    var obj = Object.create(this.prototype);
    this.apply(obj, arguments);
    return obj;
}
Object.constructor.prototype.new = whatNewDoes;

// Smooth rendering
smooth();

// Frame rate
frameRate(60);

// Text defaults
textFont(createFont('Consolas Bold'));
textAlign(CENTER, CENTER);

//]

/** ───┤ Key Handling ├─── **/
// [

// Pressed keys
var isKeyPressed = {};

// Key press
function keyPressed() {
    isKeyPressed[keyCode] = true;
    if(key && key !== CODED) {
        isKeyPressed[key.toString().toLowerCase()] = true;
    }
    
}

// Key release
function keyReleased() {
    isKeyPressed[keyCode] = false;
    if(key && key !== CODED) {
        isKeyPressed[key.toString().toLowerCase()] = false;
    }
    
}

// Typed key state
var typed = false;
var lastKeyTyped = [null, null];

// Key typed
function keyTyped() {
    typed = true;
    lastKeyTyped = [keyCode, key.toString().toLowerCase()];
    
}

// Check typed key
function isKeyTyped(code) {
    return (lastKeyTyped[0] === code || lastKeyTyped[1] === code) && typed;
    
}

//]

/** ───┤ Mouse Handling ├─── **/
// [

// Pressed mouse buttons
var isMousePressed = {};

// Mouse press
function mousePressed() {
    isMousePressed[mouseButton] = true;
    
}

// Mouse release
function mouseReleased() {
    isMousePressed[mouseButton] = false;
    
}

// Mouse exit
function mouseOut() {
    isMousePressed[LEFT] = false;
    isMousePressed[RIGHT] = false;
    
}

// Clicked mouse buttons
var isMouseClicked = {};

// Mouse click
function mouseClicked() {
    isMouseClicked[mouseButton] = true;
    
}

//]

/** ───┤ Global Variables ├─── **/
// [

var devMode = false;

// Screen dimensions
var W = width, H = height;

// Pause state
var paused = false;

// Pause snapshot
var pauseSnapshot;

// Crafting UI state
var craftingOpen = false;
var craftTab = 'All';
var craftScroll = 0;
var selectedSlot = null;
var warpRestoredTimer = 0;
var hotbarLabelTimer = 0;

// Player reference
var player;

// Current scene
var scene = 'WorldGen';

// Generation flags
var generated = [false, false];

// World config
var world = {
    w: 500,
    h: 500,
    
    scale: 10,
    
    renderDist: 12,
    
    dirtStart: 250,
    
    stoneStart: 275,
    
    surfaceY: []
    
};

// Cursor grid position
var mouse = {
    x: 0,
    y: 0
    
};

// Block size
var blockSize = 20;

// Active drops
var drops = [];

// Active slimes
var slimes = [];

// Floating combat text
var floatingTexts = [];

var gen = {
    xIndex: 0,
    yIndex: 0,
    
    blockColumn: [],
    lightColumn: [],
    
    blockCounter: 0,
    
    loadingMessages: [
        'Placing Blocks',
        'Lighting Lights',
        'Making Dirt Dirtier',
        'Making Stone Rockier',
        'Slime-Infesting Trees',
        'Making Grass Slimy',
        'Dat Is Cool',
        'Vortex Is Awesome',
        'Vortex II Is (Almost) Awesome',
        'Green Ghost Is Legendary',
        'Gray Wolf Is Phenomenal',
        'Levi F. Is Incredible',
        'Polishing Gold',
        'Putting Bark On Trees',
        'Removing Leaves From Trees',
        'Permanantly Deoxidizing Copper',
        'Adding Iron',
        'Strengthening Titanium',
        'Unrefining Crystals',
        'Vote ++',
        'Subscribe!',
        'Making Walls Walls',
        'Filling Spaces With Air',
        'Forming Slimes',
        'Making Air Unbreathable'
        
    ],
    curLoadingMessage: 0
    
};

//]

/** ───┤ Functions ├─── **/
// [

// Rectangle collision
function RRColl(obj1, obj2) {
    return obj1.x + obj1.w > obj2.x && obj2.x + obj2.w > obj1.x && obj1.y + obj1.h > obj2.y && obj2.y + obj2.h > obj1.y;
    
}

// Point collision
function PRColl(obj1, obj2) {
    return obj1.x > obj2.x && obj1.x < obj2.x + obj2.w && obj1.y > obj2.y && obj1.y < obj2.y + obj2.h;
    
}

// Culls 2D block array
function cullArray(array, x, y, w, h) {
    var culledArray = [];
    
    var startX = max(0, ~~(x / blockSize));
    var startY = max(0, ~~(y / blockSize));
    
    var indexW = w / blockSize;
    var indexH = h / blockSize;
    
    var endX = min(startX + indexW, array[0].length);
    var endY = min(startY + indexH, array.length);
    
    for(var i = startY; i < endY; i ++) {
        var column = [];
        
        for(var j = startX; j < endX; j ++) {
            column.push(array[i][j]);
            
        }
        
        culledArray.push(column);
        
    }
    
    return culledArray;
    
}

// Draws transformed image
function drawImg(img, x, y, width, height, alpha, angle, scaleX, scaleY) {
    pushStyle();
        
        if(alpha !== undefined && alpha < 100) {
            
        }
        
        pushMatrix();
            
            translate(x, y);
            
            scale(scaleX || 1, scaleY || (scaleX || 1));
            
            rotate(angle || 0);
            
            image(img, 0, 0, width, height);
            
        popMatrix();
        
    popStyle();
    
}

// Sorts blocks
function sortBlocks(a, b) {
    return a.collPriority - b.collPriority;
    
}

// Checks light in arraydw
function lightInArray(array, light) {
    for(var index = 0; index < array.length; index ++) {
        if(light.x === array[index].x && light.y === array[index].y) {
            return true;
            
        }
        
    }
    
    return false;
    
}

// Renders pixel art
var pixelPalette;
function pixelArt(pixelData, pixelSize) {
    if(!pixelPalette) {
        pixelPalette = {
            a: color(95, 225, 190),
            b: color(80, 190, 160),
            c: color(100, 240, 205),
            d: color(130, 60, 25),
            e: color(110, 50, 20),
            f: color(130),
            g: color(115),
            h: color(140),
            i: color(230, 110, 70),
            j: color(190, 90, 60),
            k: color(255, 210, 80),
            l: color(225, 180, 80),
            m: color(230, 210, 180),
            n: color(200, 185, 160),
            o: color(90),
            p: color(60),
            q: color(190),
            r: color(120, 70, 20),
            s: color(100, 55, 20),
            t: color(235, 210, 160),
            u: color(190, 170, 130),
            v: color(250, 225, 170),
            w: color(150, 220, 235),
            x: color(0, 160, 230),
            y: color(210, 240, 255),
            z: color(190),
            A: color(220),
            B: color(50, 60, 160),
            C: color(0),
            D: color(255),
            E: color(85, 45, 15),
            F: color(190, 230, 200),
            G: color(180, 195, 180),
            H: color(215, 125, 100),
            I: color(255, 225, 120),
            J: color(240),
            K: color(125),
            L: color(100),
            M: color(50),
            N: color(110, 175, 135),
            O: color(75, 225, 115),
            P: color(45, 165, 80),
            Q: color(190, 255, 205),
            R: color(15, 35, 25),
            S: color(70, 175, 245),
            T: color(40, 115, 185),
            U: color(190, 235, 255),
            V: color(195, 95, 255),
            W: color(135, 45, 205),
            X: color(235, 180, 255),
            Y: color(255, 145, 65),
            Z: color(210, 95, 30)
            
        };
    }
    
    pushStyle();
    rectMode(CORNER);
    noStroke();
    
    for (var y = 0; y < pixelData.length; y ++) {
        for (var x = 0; x < pixelData[y].length; x ++) {
            var col = pixelPalette[pixelData[y][x]];
            
            if(col) {
                fill(col);
                rect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
                
            }
            
        }
        
    }
    
    popStyle();
    
}

//]

/** ───┤ Textures ├─── **/
// [

var playerImgs = [
    [
        '---wwww---',
        '--wyyxxw--',
        '--wyxxxw--',
        '--wxCxCw--',
        '--wxxxxw--',
        '---wwww---',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------'
    ],
    [
        '----------',
        '---wwww---',
        '--wyyxxw--',
        '--wyxxxw--',
        '--wxCxCw--',
        '---wwww---',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABDA---',
        '--zABDA---',
        '--zABDA---',
        '--zABDA---',
        '---ADDA---',
        '---BAAB---',
        '---B--B---',
        '---B--B---',
        '---B--B---',
        '---B--B---'
    ],
    [
        '----------',
        '----------',
        '----------',
        '--------B-',
        '-------B--',
        '------B---',
        '--zABBA---',
        '--zADDA---',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BAAB---',
        '---B--B---',
        '---B--B---',
        '---B--B---',
        '---B--B---'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABBBBB',
        '--zADDA---',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BAAB---',
        '---B--B---',
        '---B--B---',
        '---B--B---',
        '---B--B---'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABDA---',
        '--zADBBBB-',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BAAB---',
        '---B--B---',
        '---B--B---',
        '---B--B---',
        '---B--B---'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABDA---',
        '--zABDA---',
        '--zABDA---',
        '--zADBA---',
        '---ADDA---',
        '---BAAB---',
        '---B--B---',
        '---B--B---',
        '---B--B---',
        '---B--B---'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zBBDA---',
        'BBBADDA---',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BAAB---',
        '---B--B---',
        '---B--B---',
        '---B--B---',
        '---B--B---'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        'B-zBBDA---',
        '-BBADDA---',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BAAB---',
        '----BB----',
        '----BB----',
        '----BB----',
        '-----B----'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        'BBBBBDA---',
        '--zADDA---',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BBA----',
        '----BB----',
        '----BB----',
        '----B-----',
        '---B------'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        'BBBBBDA---',
        '--zADDA---',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '----BB----',
        '----B-B---',
        '----B-B---',
        '---B--B---',
        '---B------'
    ],
    [
        '----------',
        '----------',
        '----------',
        '--------B-',
        '-------B--',
        '------B---',
        '-BzABBA---',
        '--zADDA---',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BAAB---',
        '---B--B---',
        '---B--B---',
        '---B--B---',
        '---B--B---'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '-BzABBBBB-',
        '--zADDA---',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BAAB---',
        '----BB----',
        '----BB----',
        '----BB----',
        '-----B----'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABDA---',
        '-BzADBBBB-',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BBA----',
        '----BB----',
        '----BB----',
        '----B-----',
        '---B------'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABDA---',
        '-BzABDA---',
        '--zABDA---',
        '--zADBA---',
        '---ADDA---',
        '----BB----',
        '----B-B---',
        '----B-B---',
        '---B--B---',
        '---B------'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABDA---',
        '--zBDDA---',
        '--zBDDA---',
        '--zBDDA---',
        '---ADDA---',
        '----BB----',
        '----B-B---',
        '----B-B---',
        '---B--B---',
        '---B------'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABDA---',
        '--zBDDA---',
        '--zBDDA---',
        '--zBDDA---',
        '---ADDA---',
        '---BBA----',
        '----BB----',
        '----BB----',
        '----B-----',
        '---B------'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABDA---',
        '--zBDDA---',
        '--zBDDA---',
        '--zBDDA---',
        '---ADDA---',
        '---BAAB---',
        '----BB----',
        '----BB----',
        '----BB----',
        '-----B----'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABDA---',
        '--zBDDA---',
        '--zBDDA---',
        '--zBDDA---',
        '---ADDA---',
        '---BAAB---',
        '---B--B---',
        '---B--B---',
        '---B--B---',
        '---B--B---'
    ],
    [
        '----------',
        '----------',
        '----------',
        '--------B-',
        '-------B--',
        '------B---',
        '--zABBA---',
        '--zADDA---',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '----BB----',
        '----B-B---',
        '----B-B---',
        '---B--B---',
        '---B------'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABBBBB-',
        '--zADDA---',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BBA----',
        '----BB----',
        '----BB----',
        '----B-----',
        '---B------'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABDA---',
        '--zADBBBB-',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BAAB---',
        '----BB----',
        '----BB----',
        '----BB----',
        '-----B----'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABDA---',
        '--zABDA---',
        '--zABDA---',
        '--zADBA---',
        '---ADDA---',
        '---BAAB---',
        '---B--B---',
        '---B--B---',
        '---B--B---',
        '---B--B---'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zBBDA---',
        '--BADDA---',
        '--BADDA---',
        '--BADDA---',
        '---ADDA---',
        '---BAAB---',
        '----B--B--',
        '----B--B--',
        '---B---B--',
        '----------'
    ],
    [
        '----------',
        '----------',
        '----------',
        '--------B-',
        '-------B--',
        '------B---',
        '--zABBA---',
        '--zADDA---',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BAAB---',
        '----B--B--',
        '----B--B--',
        '---B---B--',
        '----------'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABBBBB',
        '--zADDA---',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BAAB---',
        '----B--B--',
        '----B--B--',
        '---B---B--',
        '----------'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABDA---',
        '--zADBBBB-',
        '--zADDA---',
        '--zADDA---',
        '---ADDA---',
        '---BAAB---',
        '----B--B--',
        '----B--B--',
        '---B---B--',
        '----------'
    ],
    [
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '----------',
        '--zABDA---',
        '--zABDA---',
        '--zABDA---',
        '--zADBA---',
        '---ADDA---',
        '---BAAB---',
        '----B--B--',
        '----B--B--',
        '---B---B--',
        '----------'
    ]
    
];

var dirt = [
    'dddeddee',
    'gddedddd',
    'dedddded',
    'deddfddd',
    'dddddddd',
    'ddfddedd',
    'deeedgdd',
    'edddddee'
    
];

var grass = [
    'aabaaaaa',
    'aaaabaaa',
    'caadaaaa',
    'aeaddaad',
    'dddddddd',
    'ddfddedd',
    'deeedgdd',
    'edddddee'
    
];

var stone = [
    'fggfhhhf',
    'fffggggg',
    'gfggffff',
    'fffffffh',
    'ffffhhgg',
    'ffhggggf',
    'fggfffff',
    'gffffhhf'
    
];

var copper_ore = [
    'fggjjhhf',
    'fffggggg',
    'gfggffii',
    'fffffjjh',
    'fjifhhgg',
    'ffjigggf',
    'fggjjfff',
    'gffffhhf'
    
];

var gold_ore = [
    'fggllhhf',
    'fffggggg',
    'gfggffkk',
    'fffffllh',
    'flkfhhgg',
    'fflkgggf',
    'fggllfff',
    'gffffhhf'
    
];

var iron_ore = [
    'fggnnhhf',
    'fffggggg',
    'gfggffmm',
    'fffffnnh',
    'fnmfhhgg',
    'ffnmgggf',
    'fggnnfff',
    'gffffhhf'
    
];

var titanium_ore = [
    'fggophhf',
    'fffggggg',
    'gfggffpq',
    'fffffpoh',
    'fpqfhhgg',
    'ffoogggf',
    'fggpofff',
    'gffffhhf'
    
];

var wood_log = [
    '--brsr--',
    '--rrsa--',
    '--rasb--',
    '--rasr--',
    '--rasr--',
    '--rbsr--',
    '--rbsr--',
    '--srsr--'
    
];

var slime_infested_wood = [
    'NGFFNFFF',
    'FGgFNFFF',
    'GGGGGGGG',
    'FFNFgFGN',
    'FFNNFFGF',
    'FFFNNFGF',
    'GGGGGGGG',
    'FGFNFFNN'
    
];

var wood = [
    'vuttvttt',
    'tugtvttt',
    'uuuuuuuu',
    'ttvtgtuv',
    'ttvvttut',
    'tttvvtut',
    'uuuuuuuu',
    'tutvttvv'
    
];

var slime_infested_wood_sword = [
    '------GG',
    '-----GF-',
    '----GF--',
    '---GF---',
    '--GF----',
    '-EG-----',
    'EE------',
    'E-------'
    
];

var slime_infested_wood_pickaxe = [
    '--FFFFG-',
    '-----EFG',
    '----EE-F',
    '---EE--F',
    '--EE---F',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var slime_infested_wood_axe = [
    '--------',
    '-----EG-',
    '----GFFG',
    '---EEFFG',
    '--EE-GG-',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var slime_infested_wood_shovel = [
    '-----GGG',
    '-----FFG',
    '----GFFG',
    '---EEG--',
    '--EE----',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var wood_sword = [
    '------uu',
    '-----uv-',
    '----uv--',
    '---uv---',
    '--uv----',
    '-Eu-----',
    'EE------',
    'E-------'
    
];

var wood_pickaxe = [
    '--vvvvu-',
    '-----Evu',
    '----EE-v',
    '---EE--v',
    '--EE---v',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var wood_axe = [
    '--------',
    '-----Eu-',
    '----uvvu',
    '---EEvvu',
    '--EE-uu-',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var wood_shovel = [
    '-----uuu',
    '-----vvu',
    '----uvvu',
    '---EEu--',
    '--EE----',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var stone_sword = [
    '------fg',
    '-----hf-',
    '----hf--',
    '---ff---',
    '--gf----',
    '-Eg-----',
    'EE------',
    'E-------'
    
];

var stone_pickaxe = [
    '--hhffg-',
    '-----Efg',
    '----EE-f',
    '---EE--f',
    '--EE---f',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var stone_axe = [
    '--------',
    '-----Eh-',
    '----hffh',
    '---EEffg',
    '--EE-gg-',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var stone_shovel = [
    '-----hhg',
    '-----ffg',
    '----hffg',
    '---EEg--',
    '--EE----',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var copper_sword = [
    '------ij',
    '-----Hi-',
    '----Hi--',
    '---ii---',
    '--ji----',
    '-Ej-----',
    'EE------',
    'E-------'
    
];

var copper_pickaxe = [
    '--HHiij-',
    '-----Eij',
    '----EE-i',
    '---EE--i',
    '--EE---i',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var copper_axe = [
    '--------',
    '-----EH-',
    '----HiiH',
    '---EEiij',
    '--EE-jj-',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var copper_shovel = [
    '-----HHj',
    '-----iij',
    '----Hiij',
    '---EEj--',
    '--EE----',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var gold_sword = [
    '------kl',
    '-----Ik-',
    '----Ik--',
    '---kk---',
    '--lk----',
    '-El-----',
    'EE------',
    'E-------'
    
];

var gold_pickaxe = [
    '--IIkkl-',
    '-----Ekl',
    '----EE-k',
    '---EE--k',
    '--EE---k',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var gold_axe = [
    '--------',
    '-----EI-',
    '----IkkI',
    '---EEkkl',
    '--EE-ll-',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var gold_shovel = [
    '-----IIl',
    '-----kkl',
    '----Ikkl',
    '---EEl--',
    '--EE----',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var iron_sword = [
    '------Az',
    '-----JA-',
    '----JA--',
    '---AA---',
    '--zA----',
    '-Ez-----',
    'EE------',
    'E-------'
    
];

var iron_pickaxe = [
    '--JJAAz-',
    '-----EAz',
    '----EE-A',
    '---EE--A',
    '--EE---A',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var iron_axe = [
    '--------',
    '-----EJ-',
    '----JAAJ',
    '---EEAAz',
    '--EE-zz-',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var iron_shovel = [
    '-----JJz',
    '-----AAz',
    '----JAAz',
    '---EEz--',
    '--EE----',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var titanium_sword = [
    '------KM',
    '-----Kp-',
    '----Lp--',
    '---Kp---',
    '--Mp----',
    '-EM-----',
    'EE------',
    'E-------'
    
];

var titanium_pickaxe = [
    '--KKLpM-',
    '-----EpM',
    '----EE-p',
    '---EE--p',
    '--EE---L',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var titanium_axe = [
    '--------',
    '-----EK-',
    '----LppL',
    '---EEppM',
    '--EE-MM-',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var titanium_shovel = [
    '-----KLM',
    '-----ppM',
    '----KppM',
    '---EEM--',
    '--EE----',
    '-EE-----',
    'EE------',
    'E-------'
    
];

var stick_art = [
    '------r-',
    '-----rs-',
    '----rs--',
    '---rs---',
    '--rs----',
    '-rs-----',
    'rs------',
    '--------'
];

var copper_bar_art = [
    '--------',
    '--------',
    '--HHHH--',
    '-HiiiiH-',
    '-Hiiiij-',
    '-jjjjjj-',
    '--------',
    '--------'
];

var gold_bar_art = [
    '--------',
    '--------',
    '--IIII--',
    '-IkkkkI-',
    '-Ikkkkl-',
    '-llllll-',
    '--------',
    '--------'
];

var iron_bar_art = [
    '--------',
    '--------',
    '--JJJJ--',
    '-JAAAAJ-',
    '-JAAAAz-',
    '-zzzzzz-',
    '--------',
    '--------'
];

var titanium_bar_art = [
    '--------',
    '--------',
    '--KKKK--',
    '-KppppK-',
    '-KppppM-',
    '-MMMMMM-',
    '--------',
    '--------'
];

var crystal_art = [
    '---VV---',
    '--VXXV--',
    '-VXXXXV-',
    '-VXXXXW-',
    '--VXXW--',
    '--VXXW--',
    '---WW---',
    '--------'
];

var refined_crystal_art = [
    '---XX---',
    '--XDDX--',
    '-XDDDDX-',
    'XDDXXDDX',
    'XDDXXDDW',
    '-XDDDDW-',
    '--XDDW--',
    '---WW---'
];

var raw_slime_bits_art = [
    '--------',
    '--------',
    '--OO----',
    '-OQOO-OO',
    '-OPPP-OP',
    '------PP',
    '--------',
    '--------'
];

var raw_slime_chunk_art = [
    '--------',
    '--OOOO--',
    '-OQQOOO-',
    '-OQOOOP-',
    '-OOOOOP-',
    '--PPPP--',
    '--------',
    '--------'
];

var cooked_slime_bits_art = [
    '--------',
    '--------',
    '--YY----',
    '-YAYY-YY',
    '-YZZZ-YZ',
    '------ZZ',
    '--------',
    '--------'
];

var cooked_slime_chunk_art = [
    '--------',
    '--YYYY--',
    '-YAAYYY-',
    '-YAYYYZ-',
    '-YYYYYZ-',
    '--ZZZZ--',
    '--------',
    '--------'
];

var slime_green_1 = [
    '--------',
    '--OOOO--',
    '-OQQOOO-',
    'OOQOOOOO',
    'OOROOORO',
    'OOOOOOOP',
    'OPPPPPPP',
    '--------'
];

var slime_green_2 = [
    '--------',
    '--------',
    '--OOOO--',
    '-OQQOOO-',
    'OOROOORO',
    'OOOOOOOO',
    'OPPPPPPP',
    'PPPPPPPP'
];

var slime_blue_1 = [
    '--------',
    '--SSSS--',
    '-SUUSSS-',
    'SSUSSSSS',
    'SSRSSSRS',
    'SSSSSSST',
    'STTTTTTT',
    '--------'
];

var slime_blue_2 = [
    '--------',
    '--------',
    '--SSSS--',
    '-SUUSSS-',
    'SSRSSSRS',
    'SSSSSSSS',
    'STTTTTTT',
    'TTTTTTTT'
];

var copper_helmet_art = [
    '--------',
    '--HHHH--',
    '-HiiiiH-',
    '-Hi--iH-',
    '-Hi--iH-',
    '-jj--jj-',
    '--------',
    '--------'
];

var copper_suit_art = [
    '--------',
    '-HH--HH-',
    '-HiiiiH-',
    '-Hiiiij-',
    '-Hiiiij-',
    '--jjjj--',
    '--jjjj--',
    '--------'
];

var gold_helmet_art = [
    '--------',
    '--IIII--',
    '-IkkkkI-',
    '-Ik--kI-',
    '-Ik--kI-',
    '-ll--ll-',
    '--------',
    '--------'
];

var gold_suit_art = [
    '--------',
    '-II--II-',
    '-IkkkkI-',
    '-Ikkkkl-',
    '-Ikkkkl-',
    '--llll--',
    '--llll--',
    '--------'
];

var iron_helmet_art = [
    '--------',
    '--JJJJ--',
    '-JAAAAJ-',
    '-JA--AJ-',
    '-JA--AJ-',
    '-zz--zz-',
    '--------',
    '--------'
];

var iron_suit_art = [
    '--------',
    '-JJ--JJ-',
    '-JAAAAJ-',
    '-JAAAAz-',
    '-JAAAAz-',
    '--zzzz--',
    '--zzzz--',
    '--------'
];

var titanium_helmet_art = [
    '--------',
    '--KKKK--',
    '-KppppK-',
    '-Kp--pK-',
    '-Kp--pK-',
    '-MM--MM-',
    '--------',
    '--------'
];

var titanium_suit_art = [
    '--------',
    '-KK--KK-',
    '-KppppK-',
    '-KppppM-',
    '-KppppM-',
    '--MMMM--',
    '--MMMM--',
    '--------'
];

//]

/** ───┤ Images ├─── **/
// [

// Image definitions
var imgs = {
    mouse: {
        display: function() {
            noFill();
            stroke(200, 100);
            strokeWeight(2);
            
            rect(1, 1, blockSize - 2, blockSize - 2);
            
        },
        
        w: blockSize,
        h: blockSize
        
    },
    
    player_helmet_idle: {
        display: function() {
            pixelArt(playerImgs[0], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_helmet_moving: {
        display: function() {
            pixelArt(playerImgs[1], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_idle: {
        display: function() {
            pixelArt(playerImgs[2], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_idle_attack1: {
        display: function() {
            pixelArt(playerImgs[3], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_idle_attack2: {
        display: function() {
            pixelArt(playerImgs[4], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_idle_attack3: {
        display: function() {
            pixelArt(playerImgs[5], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_idle_attack4: {
        display: function() {
            pixelArt(playerImgs[6], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving1: {
        display: function() {
            pixelArt(playerImgs[7], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving2: {
        display: function() {
            pixelArt(playerImgs[8], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving3: {
        display: function() {
            pixelArt(playerImgs[9], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving4: {
        display: function() {
            pixelArt(playerImgs[10], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving_attack1: {
        display: function() {
            pixelArt(playerImgs[11], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving_attack2: {
        display: function() {
            pixelArt(playerImgs[12], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving_attack3: {
        display: function() {
            pixelArt(playerImgs[13], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving_attack4: {
        display: function() {
            pixelArt(playerImgs[14], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving_backward1: {
        display: function() {
            pixelArt(playerImgs[15], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving_backward2: {
        display: function() {
            pixelArt(playerImgs[16], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving_backward3: {
        display: function() {
            pixelArt(playerImgs[17], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving_backward4: {
        display: function() {
            pixelArt(playerImgs[18], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving_backward_attack1: {
        display: function() {
            pixelArt(playerImgs[19], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving_backward_attack2: {
        display: function() {
            pixelArt(playerImgs[20], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving_backward_attack3: {
        display: function() {
            pixelArt(playerImgs[21], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_moving_backward_attack4: {
        display: function() {
            pixelArt(playerImgs[22], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_falling: {
        display: function() {
            pixelArt(playerImgs[23], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_falling_attack1: {
        display: function() {
            pixelArt(playerImgs[24], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_falling_attack2: {
        display: function() {
            pixelArt(playerImgs[25], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_falling_attack3: {
        display: function() {
            pixelArt(playerImgs[26], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    player_suit_falling_attack4: {
        display: function() {
            pixelArt(playerImgs[27], 5);
            
        },
        
        w: 48,
        h: 80
        
    },
    
    dirt: {
        display: function() {
            pixelArt(dirt, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    dirt_wall: {
        display: function() {
           pixelArt(dirt, 5);
           
           fill(25, 100);
           noStroke();
           rect(0, 0, 40, 40);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    grass: {
        display: function() {
            pixelArt(grass, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    stone: {
        display: function() {
            pixelArt(stone, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    stone_wall: {
        display: function() {
            pixelArt(stone, 5);
            
            fill(25, 100);
            noStroke();
            rect(0, 0, 40, 40);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    copper_ore: {
        display: function() {
            pixelArt(copper_ore, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    gold_ore: {
        display: function() {
            pixelArt(gold_ore, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    iron_ore: {
        display: function() {
            pixelArt(iron_ore, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    titanium_ore: {
        display: function() {
            pixelArt(titanium_ore, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    wood_log: {
        display: function() {
            pixelArt(wood_log, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    slime_infested_wood: {
        display: function() {
            pixelArt(slime_infested_wood, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    slime_infested_wood_wall: {
        display: function() {
            pixelArt(slime_infested_wood, 5);
            
            fill(25, 100);
            noStroke();
            rect(0, 0, 40, 40);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    wood: {
        display: function() {
            pixelArt(wood, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    wood_wall: {
        display: function() {
            pixelArt(wood, 5);
            
            fill(25, 100);
            noStroke();
            rect(0, 0, 40, 40);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    slime_torch: {
        display: function() {
            background(255, 220, 0);
            
        },
        
        w: blockSize,
        h: blockSize
        
    },
    
    slime_infested_wood_sword: {
        display: function() {
            pixelArt(slime_infested_wood_sword, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    slime_infested_wood_pickaxe: {
        display: function() {
            pixelArt(slime_infested_wood_pickaxe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    slime_infested_wood_axe: {
        display: function() {
            pixelArt(slime_infested_wood_axe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    slime_infested_wood_shovel: {
        display: function() {
            pixelArt(slime_infested_wood_shovel, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    wood_sword: {
        display: function() {
            pixelArt(wood_sword, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    wood_pickaxe: {
        display: function() {
            pixelArt(wood_pickaxe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    wood_axe: {
        display: function() {
            pixelArt(wood_axe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    wood_shovel: {
        display: function() {
            pixelArt(wood_shovel, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    stone_sword: {
        display: function() {
            pixelArt(stone_sword, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    stone_pickaxe: {
        display: function() {
            pixelArt(stone_pickaxe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    stone_axe: {
        display: function() {
            pixelArt(stone_axe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    stone_shovel: {
        display: function() {
            pixelArt(stone_shovel, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    copper_sword: {
        display: function() {
            pixelArt(copper_sword, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    copper_pickaxe: {
        display: function() {
            pixelArt(copper_pickaxe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    copper_axe: {
        display: function() {
            pixelArt(copper_axe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    copper_shovel: {
        display: function() {
            pixelArt(copper_shovel, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    gold_sword: {
        display: function() {
            pixelArt(gold_sword, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    gold_pickaxe: {
        display: function() {
            pixelArt(gold_pickaxe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    gold_axe: {
        display: function() {
            pixelArt(gold_axe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    gold_shovel: {
        display: function() {
            pixelArt(gold_shovel, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    iron_sword: {
        display: function() {
            pixelArt(iron_sword, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    iron_pickaxe: {
        display: function() {
            pixelArt(iron_pickaxe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    iron_axe: {
        display: function() {
            pixelArt(iron_axe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    iron_shovel: {
        display: function() {
            pixelArt(iron_shovel, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    titanium_sword: {
        display: function() {
            pixelArt(titanium_sword, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    titanium_pickaxe: {
        display: function() {
            pixelArt(titanium_pickaxe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    titanium_axe: {
        display: function() {
            pixelArt(titanium_axe, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    titanium_shovel: {
        display: function() {
            pixelArt(titanium_shovel, 5);
            
        },
        
        w: 40,
        h: 40
        
    },
    
    stick: {
        display: function() {
            pixelArt(stick_art, 5);
        },
        w: 40,
        h: 40
    },
    copper_bar: {
        display: function() {
            pixelArt(copper_bar_art, 5);
        },
        w: 40,
        h: 40
    },
    gold_bar: {
        display: function() {
            pixelArt(gold_bar_art, 5);
        },
        w: 40,
        h: 40
    },
    iron_bar: {
        display: function() {
            pixelArt(iron_bar_art, 5);
        },
        w: 40,
        h: 40
    },
    titanium_bar: {
        display: function() {
            pixelArt(titanium_bar_art, 5);
        },
        w: 40,
        h: 40
    },
    crystal: {
        display: function() {
            pixelArt(crystal_art, 5);
        },
        w: 40,
        h: 40
    },
    refined_crystal: {
        display: function() {
            pixelArt(refined_crystal_art, 5);
        },
        w: 40,
        h: 40
    },
    raw_slime_bits: {
        display: function() {
            pixelArt(raw_slime_bits_art, 5);
        },
        w: 40,
        h: 40
    },
    raw_slime_chunk: {
        display: function() {
            pixelArt(raw_slime_chunk_art, 5);
        },
        w: 40,
        h: 40
    },
    cooked_slime_bits: {
        display: function() {
            pixelArt(cooked_slime_bits_art, 5);
        },
        w: 40,
        h: 40
    },
    cooked_slime_chunk: {
        display: function() {
            pixelArt(cooked_slime_chunk_art, 5);
        },
        w: 40,
        h: 40
    },
    copper_helmet: {
        display: function() {
            pixelArt(copper_helmet_art, 5);
        },
        w: 40,
        h: 40
    },
    copper_suit: {
        display: function() {
            pixelArt(copper_suit_art, 5);
        },
        w: 40,
        h: 40
    },
    gold_helmet: {
        display: function() {
            pixelArt(gold_helmet_art, 5);
        },
        w: 40,
        h: 40
    },
    gold_suit: {
        display: function() {
            pixelArt(gold_suit_art, 5);
        },
        w: 40,
        h: 40
    },
    iron_helmet: {
        display: function() {
            pixelArt(iron_helmet_art, 5);
        },
        w: 40,
        h: 40
    },
    iron_suit: {
        display: function() {
            pixelArt(iron_suit_art, 5);
        },
        w: 40,
        h: 40
    },
    titanium_helmet: {
        display: function() {
            pixelArt(titanium_helmet_art, 5);
        },
        w: 40,
        h: 40
    },
    titanium_suit: {
        display: function() {
            pixelArt(titanium_suit_art, 5);
        },
        w: 40,
        h: 40
    },
    slime_green_1: {
        display: function() {
            pixelArt(slime_green_1, 5);
        },
        w: 40,
        h: 40
    },
    slime_green_2: {
        display: function() {
            pixelArt(slime_green_2, 5);
        },
        w: 40,
        h: 40
    },
    slime_blue_1: {
        display: function() {
            pixelArt(slime_blue_1, 5);
        },
        w: 40,
        h: 40
    },
    slime_blue_2: {
        display: function() {
            pixelArt(slime_blue_2, 5);
        },
        w: 40,
        h: 40
    }
    
};

// Image load index
var imgIndex = 0;

// Cached image keys
var imgKeys = Object.keys(imgs);

// Current loading image
var curImg;

//]

/** ───┤ Camera ├─── **/
// [

// Camera state
var cam = {
    x: 0,
    y: 0,
    
    zoom: 1
    
};

// Moves camera
cam.move = function(x, y, zoomPer) {
    this.zoom = zoomPer/100;
    
    this.x = -x * this.zoom + W/2;
    this.y = -y * this.zoom + H/2;
    
};

//]

/** ───┤ Lights ├─── **/
// [

// Light grid
var pointLights = [];

// Active emitting lights
var emittingLights = [];

// Propagates torch light
function propagateLight(light, blocks) {
    var queue = [];
    var head = 0;
    var cols = blocks[0].length;
    var seen = [];
    
    queue.push({
        x: light.xIndex,
        y: light.yIndex,
        
        brightness: light.brightness,
        
        distance: 0
        
    });
    seen[light.yIndex * cols + light.xIndex] = true;
    
    while(head < queue.length) {
        var curQueueItem = queue[head ++];
        
        var cx = curQueueItem.x;
        var cy = curQueueItem.y;
        
        var cd = curQueueItem.distance;
        
        var cb = max(0, (34 - dist(cx, cy, light.xIndex, light.yIndex) * 0.4) - cd);
        
        if(cx < 0 || cy < 0 || cy > blocks.length - 1 || cx > cols - 1 || cb <= 0 || blocks[cy][cx].light >= cb) {
            continue;
        }
        blocks[cy][cx].visited = true;
        
        blocks[cy][cx].light = max(blocks[cy][cx].light, min(35, cb));
        blocks[cy][cx].noLight = false;
        
        if(blocks[cy][cx].solid) {
            continue;
        }
        
        var next = [
            {x: cx + 1, y: cy},
            {x: cx - 1, y: cy},
            {x: cx, y: cy + 1},
            {x: cx, y: cy - 1}
            
        ];
        
        for(var i = 0; i < next.length; i ++) {
            var nx = next[i].x;
            var ny = next[i].y;
            var idx = ny * cols + nx;
            
            if(cb - 2 > 0 && nx >= 0 && ny >= 0 && ny < blocks.length && nx < cols && !seen[idx]) {
                seen[idx] = true;
                
                queue.push({
                    x: nx,
                    y: ny,
                    
                    distance: cd + 1.85
                    
                });
                
            }
            
        }
        
    }
    
}

//]

/** ───┤ Items & Inventory ├─── **/
// [

// Item names by ID
var items = [
    'none',
    'dirt',
    'dirt_wall',
    'grass',
    'stone',
    'stone_wall',
    'slime_infested_wood',
    'slime_infested_wood_wall',
    'wood',
    'wood_wall',
    'slime_torch',
    'slime_infested_wood_sword',
    'slime_infested_wood_pickaxe',
    'slime_infested_wood_axe',
    'slime_infested_wood_shovel',
    'wood_sword',
    'wood_pickaxe',
    'wood_axe',
    'wood_shovel',
    'stone_sword',
    'stone_pickaxe',
    'stone_axe',
    'stone_shovel',
    'copper_sword',
    'copper_pickaxe',
    'copper_axe',
    'copper_shovel',
    'gold_sword',
    'gold_pickaxe',
    'gold_axe',
    'gold_shovel',
    'iron_sword',
    'iron_pickaxe',
    'iron_axe',
    'iron_shovel',
    'titanium_sword',
    'titanium_pickaxe',
    'titanium_axe',
    'titanium_shovel',
    'copper_helmet',
    'copper_suit',
    'gold_helmet',
    'gold_suit',
    'iron_helmet',
    'iron_suit',
    'titanium_helmet',
    'titanium_suit',
    'stick',
    'copper_ore',
    'gold_ore',
    'iron_ore',
    'titanium_ore',
    'copper_bar',
    'gold_bar',
    'iron_bar',
    'titanium_bar',
    'crystal',
    'refined_crystal',
    'raw_slime_bits',
    'raw_slime_chunk',
    'cooked_slime_bits',
    'cooked_slime_chunk',
    'wood_log'
    
];

// Item attributes
var itemAttr = {
    none: ['tool', 'none', 20, 20, 14, null, null, null],
    dirt: ['block', null, null, null, null, null, false, null],
    dirt_wall: ['block', null, null, null, null, null, true, null],
    grass: ['block', null, null, null, null, null, false, null],
    stone: ['block', null, null, null, null, null, false, null],
    stone_wall: ['block', null, null, null, null, null, true, null],
    slime_infested_wood: ['block', null, null, null, null, null, false, null],
    slime_infested_wood_wall: ['block', null, null, null, null, null, true, null],
    wood: ['block', null, null, null, null, null, false, null],
    wood_wall: ['block', null, null, null, null, null, true, null],
    wood_log: ['block', null, null, null, null, null, false, null],
    slime_torch: ['block', null, null, null, null, null, false, null],
    slime_infested_wood_sword: ['tool', 'sword', 10, 24, 13, null, null, null],
    slime_infested_wood_pickaxe: ['tool', 'pickaxe', 20, 10, 15, null, null, null],
    slime_infested_wood_axe: ['tool', 'axe', 20, 10, 15, null, null, null],
    slime_infested_wood_shovel: ['tool', 'shovel', 20, 10, 15, null, null, null],
    wood_sword: ['tool', 'sword', 10, 30, 12, null, null, null],
    wood_pickaxe: ['tool', 'pickaxe', 25, 10, 14, null, null, null],
    wood_axe: ['tool', 'axe', 25, 10, 14, null, null, null],
    wood_shovel: ['tool', 'shovel', 25, 10, 14, null, null, null],
    stone_sword: ['tool', 'sword', 10, 38, 11, null, null, null],
    stone_pickaxe: ['tool', 'pickaxe', 35, 12, 12, null, null, null],
    stone_axe: ['tool', 'axe', 35, 12, 12, null, null, null],
    stone_shovel: ['tool', 'shovel', 35, 12, 12, null, null, null],
    copper_sword: ['tool', 'sword', 15, 50, 9, null, null, null],
    copper_pickaxe: ['tool', 'pickaxe', 50, 15, 10, null, null, null],
    copper_axe: ['tool', 'axe', 50, 15, 10, null, null, null],
    copper_shovel: ['tool', 'shovel', 50, 15, 10, null, null, null],
    gold_sword: ['tool', 'sword', 15, 60, 8, null, null, null],
    gold_pickaxe: ['tool', 'pickaxe', 60, 15, 9, null, null, null],
    gold_axe: ['tool', 'axe', 60, 15, 9, null, null, null],
    gold_shovel: ['tool', 'shovel', 60, 15, 9, null, null, null],
    iron_sword: ['tool', 'sword', 20, 80, 7, null, null, null],
    iron_pickaxe: ['tool', 'pickaxe', 80, 20, 8, null, null, null],
    iron_axe: ['tool', 'axe', 80, 20, 8, null, null, null],
    iron_shovel: ['tool', 'shovel', 80, 20, 8, null, null, null],
    titanium_sword: ['tool', 'sword', 40, 120, 5, null, null, null],
    titanium_pickaxe: ['tool', 'pickaxe', 120, 40, 5, null, null, null],
    titanium_axe: ['tool', 'axe', 120, 40, 5, null, null, null],
    titanium_shovel: ['tool', 'shovel', 120, 40, 5, null, null, null],
    copper_helmet: ['armor', null, null, null, null, 2, null, null],
    copper_suit: ['armor', null, null, null, null, 3, null, null],
    gold_helmet: ['armor', null, null, null, null, 3, null, null],
    gold_suit: ['armor', null, null, null, null, 4, null, null],
    iron_helmet: ['armor', null, null, null, null, 4, null, null],
    iron_suit: ['armor', null, null, null, null, 5, null, null],
    titanium_helmet: ['armor', null, null, null, null, 6, null, null],
    titanium_suit: ['armor', null, null, null, null, 8, null, null],
    stick: ['material', null, null, null, null, null, null, null],
    copper_ore: ['material', null, null, null, null, null, null, null],
    gold_ore: ['material', null, null, null, null, null, null, null],
    iron_ore: ['material', null, null, null, null, null, null, null],
    titanium_ore: ['material', null, null, null, null, null, null, null],
    copper_bar: ['material', null, null, null, null, null, null, null],
    gold_bar: ['material', null, null, null, null, null, null, null],
    iron_bar: ['material', null, null, null, null, null, null, null],
    titanium_bar: ['material', null, null, null, null, null, null, null],
    crystal: ['material', null, null, null, null, null, null, null],
    refined_crystal: ['material', null, null, null, null, null, null, null],
    raw_slime_bits: ['material', null, null, null, null, null, null, 1],
    raw_slime_chunk: ['material', null, null, null, null, null, null, 2],
    cooked_slime_bits: ['material', null, null, null, null, null, null, 2],
    cooked_slime_chunk: ['material', null, null, null, null, null, null, 4]
    
};

// Item constructor
function Item(id, count) {
    this.id = id;
    
    this.name = items[id];
    
    this.type = itemAttr[items[id]][0];
    
    this.toolType = itemAttr[items[id]][1];
    
    this.power = itemAttr[items[id]][2];
    
    this.damage = itemAttr[items[id]][3];
    
    this.speed = itemAttr[items[id]][4];
    
    this.protection = itemAttr[items[id]][5];
    
    this.isWall = itemAttr[items[id]][6];
    
    this.regain = itemAttr[items[id]][7];
    
    this.count = count || 1;
    
}

// Lookup item ID by name
function getItemId(name) {
    for(var i = 0; i < items.length; i ++) {
        if(items[i] === name) {
            return i;
        }
    }
    return 0;
}

// Empty hand item
var emptyHandItem = Item.new(0, 1);

// Selected hotbar slot
var curItem = 0;

// Starter hotbar
var hotbar = [
    Item.new(getItemId('slime_infested_wood_pickaxe'), 1),
    Item.new(getItemId('slime_infested_wood_axe'), 1),
    Item.new(getItemId('slime_infested_wood_shovel'), 1),
    Item.new(getItemId('slime_infested_wood_sword'), 1),
    Item.new(getItemId('slime_torch'), 15),
    null,
    null,
    null,
    null,
    null
    
];

// Backpack slots
var inventory = [];
for(var invIdx = 0; invIdx < 20; invIdx ++) {
    inventory.push(null);
}

// Equipped armor slots
var equippedArmor = {
    helmet: null,
    suit: null
};

// Checks if item can stack
function isStackable(item) {
    return item.type === 'block' || item.type === 'material';
}

// Adds items to inventory
function giveItem(name, amount) {
    var id = getItemId(name);
    if(id <= 0) {
        return false;
    }
    var remaining = amount || 1;
    var temp = Item.new(id, 1);
    var maxStack = isStackable(temp) ? 99 : 1;
    
    if(maxStack > 1) {
        for(var i = 0; i < hotbar.length; i ++) {
            if(hotbar[i] && hotbar[i].name === name && hotbar[i].count < maxStack) {
                var add = min(remaining, maxStack - hotbar[i].count);
                hotbar[i].count += add;
                remaining -= add;
                if(remaining <= 0) {
                    return true;
                }
            }
        }
        for(var j = 0; j < inventory.length; j ++) {
            if(inventory[j] && inventory[j].name === name && inventory[j].count < maxStack) {
                var add2 = min(remaining, maxStack - inventory[j].count);
                inventory[j].count += add2;
                remaining -= add2;
                if(remaining <= 0) {
                    return true;
                }
            }
        }
    }
    
    while(remaining > 0) {
        var put = min(remaining, maxStack);
        var placed = false;
        
        for(var k = 0; k < hotbar.length; k ++) {
            if(!hotbar[k]) {
                hotbar[k] = Item.new(id, put);
                remaining -= put;
                placed = true;
                break;
            }
        }
        if(!placed) {
            for(var m = 0; m < inventory.length; m ++) {
                if(!inventory[m]) {
                    inventory[m] = Item.new(id, put);
                    remaining -= put;
                    placed = true;
                    break;
                }
            }
        }
        if(!placed) {
            return false;
        }
    }
    return true;
}

// Counts item across slots
function countItem(name) {
    var total = 0;
    for(var i = 0; i < hotbar.length; i ++) {
        if(hotbar[i] && hotbar[i].name === name) {
            total += hotbar[i].count;
        }
    }
    for(var j = 0; j < inventory.length; j ++) {
        if(inventory[j] && inventory[j].name === name) {
            total += inventory[j].count;
        }
    }
    return total;
}

// Consumes item across slots
function consumeItem(name, amount) {
    var need = amount;
    for(var i = 0; i < hotbar.length; i ++) {
        if(hotbar[i] && hotbar[i].name === name && need > 0) {
            var take = min(need, hotbar[i].count);
            hotbar[i].count -= take;
            need -= take;
            if(hotbar[i].count <= 0) {
                hotbar[i] = null;
            }
        }
    }
    for(var j = 0; j < inventory.length; j ++) {
        if(inventory[j] && inventory[j].name === name && need > 0) {
            var take2 = min(need, inventory[j].count);
            inventory[j].count -= take2;
            need -= take2;
            if(inventory[j].count <= 0) {
                inventory[j] = null;
            }
        }
    }
    return need <= 0;
}

// Formats item display name
function formatItemName(name) {
    return name.split('_').join(' ').toUpperCase();
}

// Crafting recipes
var recipes = [
    {out: 'wood', count: 4, tab: 'Blocks', req: [{name: 'wood_log', count: 1}]},
    {out: 'wood', count: 2, tab: 'Blocks', req: [{name: 'slime_infested_wood', count: 1}]},
    {out: 'stick', count: 4, tab: 'Blocks', req: [{name: 'wood', count: 2}]},
    {out: 'stick', count: 4, tab: 'Blocks', req: [{name: 'slime_infested_wood', count: 2}]},
    {out: 'slime_torch', count: 4, tab: 'Blocks', req: [{name: 'stick', count: 1}, {name: 'raw_slime_bits', count: 1}]},
    {out: 'wood_wall', count: 4, tab: 'Blocks', req: [{name: 'wood', count: 1}]},
    {out: 'slime_infested_wood_wall', count: 4, tab: 'Blocks', req: [{name: 'slime_infested_wood', count: 1}]},
    {out: 'dirt_wall', count: 4, tab: 'Blocks', req: [{name: 'dirt', count: 1}]},
    {out: 'stone_wall', count: 4, tab: 'Blocks', req: [{name: 'stone', count: 1}]},
    
    {out: 'copper_bar', count: 1, tab: 'Smelt', req: [{name: 'copper_ore', count: 2}, {name: 'wood', count: 1}]},
    {out: 'iron_bar', count: 1, tab: 'Smelt', req: [{name: 'iron_ore', count: 2}, {name: 'wood', count: 1}]},
    {out: 'gold_bar', count: 1, tab: 'Smelt', req: [{name: 'gold_ore', count: 2}, {name: 'wood', count: 1}]},
    {out: 'titanium_bar', count: 1, tab: 'Smelt', req: [{name: 'titanium_ore', count: 2}, {name: 'wood', count: 1}]},
    {out: 'cooked_slime_bits', count: 1, tab: 'Smelt', req: [{name: 'raw_slime_bits', count: 1}]},
    {out: 'cooked_slime_chunk', count: 1, tab: 'Smelt', req: [{name: 'raw_slime_chunk', count: 1}]},
    {out: 'refined_crystal', count: 1, tab: 'Smelt', req: [{name: 'crystal', count: 3}, {name: 'titanium_bar', count: 2}, {name: 'gold_bar', count: 2}]},
    
    {out: 'wood_pickaxe', count: 1, tab: 'Tools', req: [{name: 'wood', count: 3}, {name: 'stick', count: 2}]},
    {out: 'wood_axe', count: 1, tab: 'Tools', req: [{name: 'wood', count: 3}, {name: 'stick', count: 2}]},
    {out: 'wood_shovel', count: 1, tab: 'Tools', req: [{name: 'wood', count: 3}, {name: 'stick', count: 2}]},
    {out: 'wood_sword', count: 1, tab: 'Tools', req: [{name: 'wood', count: 3}, {name: 'stick', count: 2}]},
    
    {out: 'stone_pickaxe', count: 1, tab: 'Tools', req: [{name: 'stone', count: 3}, {name: 'stick', count: 2}]},
    {out: 'stone_axe', count: 1, tab: 'Tools', req: [{name: 'stone', count: 3}, {name: 'stick', count: 2}]},
    {out: 'stone_shovel', count: 1, tab: 'Tools', req: [{name: 'stone', count: 3}, {name: 'stick', count: 2}]},
    {out: 'stone_sword', count: 1, tab: 'Tools', req: [{name: 'stone', count: 3}, {name: 'stick', count: 2}]},
    
    {out: 'copper_pickaxe', count: 1, tab: 'Tools', req: [{name: 'copper_bar', count: 3}, {name: 'stick', count: 2}]},
    {out: 'copper_axe', count: 1, tab: 'Tools', req: [{name: 'copper_bar', count: 3}, {name: 'stick', count: 2}]},
    {out: 'copper_shovel', count: 1, tab: 'Tools', req: [{name: 'copper_bar', count: 3}, {name: 'stick', count: 2}]},
    {out: 'copper_sword', count: 1, tab: 'Tools', req: [{name: 'copper_bar', count: 3}, {name: 'stick', count: 2}]},
    
    {out: 'iron_pickaxe', count: 1, tab: 'Tools', req: [{name: 'iron_bar', count: 3}, {name: 'stick', count: 2}]},
    {out: 'iron_axe', count: 1, tab: 'Tools', req: [{name: 'iron_bar', count: 3}, {name: 'stick', count: 2}]},
    {out: 'iron_shovel', count: 1, tab: 'Tools', req: [{name: 'iron_bar', count: 3}, {name: 'stick', count: 2}]},
    {out: 'iron_sword', count: 1, tab: 'Tools', req: [{name: 'iron_bar', count: 3}, {name: 'stick', count: 2}]},
    
    {out: 'gold_pickaxe', count: 1, tab: 'Tools', req: [{name: 'gold_bar', count: 3}, {name: 'stick', count: 2}]},
    {out: 'gold_axe', count: 1, tab: 'Tools', req: [{name: 'gold_bar', count: 3}, {name: 'stick', count: 2}]},
    {out: 'gold_shovel', count: 1, tab: 'Tools', req: [{name: 'gold_bar', count: 3}, {name: 'stick', count: 2}]},
    {out: 'gold_sword', count: 1, tab: 'Tools', req: [{name: 'gold_bar', count: 3}, {name: 'stick', count: 2}]},
    
    {out: 'titanium_pickaxe', count: 1, tab: 'Tools', req: [{name: 'titanium_bar', count: 3}, {name: 'stick', count: 2}]},
    {out: 'titanium_axe', count: 1, tab: 'Tools', req: [{name: 'titanium_bar', count: 3}, {name: 'stick', count: 2}]},
    {out: 'titanium_shovel', count: 1, tab: 'Tools', req: [{name: 'titanium_bar', count: 3}, {name: 'stick', count: 2}]},
    {out: 'titanium_sword', count: 1, tab: 'Tools', req: [{name: 'titanium_bar', count: 3}, {name: 'stick', count: 2}]},
    
    {out: 'copper_helmet', count: 1, tab: 'Armor', req: [{name: 'copper_bar', count: 5}]},
    {out: 'copper_suit', count: 1, tab: 'Armor', req: [{name: 'copper_bar', count: 8}]},
    {out: 'iron_helmet', count: 1, tab: 'Armor', req: [{name: 'iron_bar', count: 5}]},
    {out: 'iron_suit', count: 1, tab: 'Armor', req: [{name: 'iron_bar', count: 8}]},
    {out: 'gold_helmet', count: 1, tab: 'Armor', req: [{name: 'gold_bar', count: 5}]},
    {out: 'gold_suit', count: 1, tab: 'Armor', req: [{name: 'gold_bar', count: 8}]},
    {out: 'titanium_helmet', count: 1, tab: 'Armor', req: [{name: 'titanium_bar', count: 5}]},
    {out: 'titanium_suit', count: 1, tab: 'Armor', req: [{name: 'titanium_bar', count: 8}]}
];

// Checks recipe requirements
function canCraft(recipe) {
    for(var i = 0; i < recipe.req.length; i ++) {
        if(countItem(recipe.req[i].name) < recipe.req[i].count) {
            return false;
        }
    }
    return true;
}

// Executes recipe craft
function craftRecipe(recipe) {
    if(!canCraft(recipe)) {
        return false;
    }
    for(var i = 0; i < recipe.req.length; i ++) {
        consumeItem(recipe.req[i].name, recipe.req[i].count);
    }
    giveItem(recipe.out, recipe.count);
    if(recipe.out === 'refined_crystal') {
        warpRestoredTimer = 360;
    }
    return true;
}

//]

/** ───┤ Blocks ├─── **/
// [

// World blocks
var blocks = [];

// Block definitions
var blockTypes = {
    air: {
        type: null,
        collPriority: 0,
        imageId: 'none',
        solid: false,
        breakable: false,
        strength: null,
        isWall: false,
        isLight: false
    },
    dirt: {
        type: 'shovel',
        collPriority: 0,
        imageId: 'dirt',
        solid: true,
        breakable: true,
        strength: 2,
        isWall: false,
        isLight: false
    },
    dirt_wall: {
        type: 'shovel',
        collPriority: 0,
        imageId: 'dirt_wall',
        solid: false,
        breakable: true,
        strength: 2,
        isWall: true,
        isLight: false
    },
    grass: {
        type: 'shovel',
        collPriority: 0,
        imageId: 'grass',
        solid: true,
        breakable: true,
        strength: 2,
        isWall: false,
        isLight: false
    },
    stone: {
        type: 'pickaxe',
        collPriority: 0,
        imageId: 'stone',
        solid: true,
        breakable: true,
        strength: 5,
        isWall: false,
        isLight: false
    },
    stone_wall: {
        type: 'pickaxe',
        collPriority: 0,
        imageId: 'stone_wall',
        solid: false,
        breakable: true,
        strength: 5,
        isWall: true,
        isLight: false
    },
    copper_ore: {
        type: 'pickaxe',
        collPriority: 0,
        imageId: 'copper_ore',
        solid: true,
        breakable: true,
        strength: 6,
        isWall: false,
        isLight: false
    },
    gold_ore: {
        type: 'pickaxe',
        collPriority: 0,
        imageId: 'gold_ore',
        solid: true,
        breakable: true,
        strength: 7,
        isWall: false,
        isLight: false
    },
    iron_ore: {
        type: 'pickaxe',
        collPriority: 0,
        imageId: 'iron_ore',
        solid: true,
        breakable: true,
        strength: 9,
        isWall: false,
        isLight: false
    },
    titanium_ore: {
        type: 'pickaxe',
        collPriority: 0,
        imageId: 'titanium_ore',
        solid: true,
        breakable: true,
        strength: 12,
        isWall: false,
        isLight: false
    },
    wood_log: {
        type: 'axe',
        collPriority: 0,
        imageId: 'wood_log',
        solid: false,
        breakable: true,
        strength: 4,
        isWall: false,
        isLight: false
    },
    slime_infested_wood: {
        type: 'axe',
        collPriority: 0,
        imageId: 'slime_infested_wood',
        solid: true,
        breakable: true,
        strength: 4,
        isWall: false,
        isLight: false
    },
    slime_infested_wood_wall: {
        type: 'axe',
        collPriority: 0,
        imageId: 'slime_infested_wood_wall',
        solid: false,
        breakable: true,
        strength: 4,
        isWall: true,
        isLight: false
    },
    wood: {
        type: 'axe',
        collPriority: 0,
        imageId: 'wood',
        solid: true,
        breakable: true,
        strength: 4,
        isWall: false,
        isLight: false
    },
    wood_wall: {
        type: 'axe',
        collPriority: 0,
        imageId: 'wood_wall',
        solid: false,
        breakable: true,
        strength: 4,
        isWall: true,
        isLight: false
    },
    slime_torch: {
        type: 'pickaxe',
        collPriority: 0,
        imageId: 'slime_torch',
        solid: false,
        breakable: true,
        strength: 1,
        isWall: false,
        isLight: true
    }
    
};

// Block constructor
function Block(config) {
    this.x = config.x;
    this.y = config.y;
    
    this.w = blockSize;
    this.h = blockSize;
    
    this.type = config.type;
    
    this.collPriority = config.collPriority;
    
    this.imageId = config.imageId;
    
    this.solid = config.solid;
    
    this.breakable = config.breakable;
    
    this.breaking = false;
    
    this.strength = config.strength;
    
    this.health = 100;
    
    this.light = 0;
    
    this.noLight = true;
    
    this.isWall = config.isWall;
    
    this.isLight = config.isLight;
    
    this.isLit = false;
    
    this.visited = false;
    
}

Block.prototype = {
    display: function() {
        if(this.imageId !== 'none') {
            this.light = constrain(this.light, 0, 40);
            
            image(imgs[this.imageId], this.x, this.y, this.w, this.h);
            
            var shadowAlpha = constrain(100 - this.light * 4, 0, 100);
            if(shadowAlpha > 0) {
                noStroke();
                fill(0, shadowAlpha * 2.55);
                rect(this.x, this.y, this.w, this.h);
                
            }
            
            if(this.light > 25) {
                noStroke();
                fill(255, 250, 200, (this.light - 25) * 2.55);
                rect(this.x, this.y, this.w, this.h);
                
            }
            
            if(this.breaking) {
                pushStyle();
                    
                    rectMode(CENTER);
                    fill(200, 75);
                    noStroke();
                    
                    rect(this.x + this.w/2, this.y + this.h/2, this.w * (100 - this.health) / 100, this.h * (100 - this.health) / 100);
                    
                popStyle();
                
            }
            
        }
        
    },
    
    checkColl: function(that) {
        return RRColl(this, that);
        
    },
    
    mouseOver: function() {
        return mouse.x === this.x && mouse.y === this.y;
        
    },
    
    crack: function(that) {
        if(this.breakable) {
            var mult = (that.toolType === this.type) ? 1 : 0.4;
            this.health -= (that.power / this.strength) * (8 / that.speed) * mult;
            
        }
        
    }
    
};

// Creates block
function createBlock(x, y, type) {
    return new Block({
        x: x,
        y: y,
        type: blockTypes[type].type,
        collPriority: blockTypes[type].collPriority,
        imageId: blockTypes[type].imageId,
        solid: blockTypes[type].solid,
        breakable: blockTypes[type].breakable,
        strength: blockTypes[type].strength,
        isWall: blockTypes[type].isWall,
        isLight: blockTypes[type].isLight
    });
}

// Changes block type
function changeBlock(block, type) {
    block.type = blockTypes[type].type;
    block.collPriority = blockTypes[type].collPriority;
    block.imageId = blockTypes[type].imageId;
    block.solid = blockTypes[type].solid;
    block.breakable = blockTypes[type].breakable;
    block.strength = blockTypes[type].strength;
    block.breaking = false;
    block.health = 100;
    block.isWall = blockTypes[type].isWall;
    block.isLight = blockTypes[type].isLight;
}

//]

/** ───┤ Drops & Floating Text ├─── **/
// [

// Item drop constructor
function ItemDrop(x, y, name, count) {
    this.x = x - 6;
    this.y = y - 6;
    this.w = 12;
    this.h = 12;
    this.name = name;
    this.count = count || 1;
    this.xv = random(-1.4, 1.4);
    this.yv = random(-2.8, -1.3);
    this.bobOffset = random(360);
    this.pickupDelay = 12;
}

// Spawns item drop
function spawnDrop(x, y, name, count) {
    if(!imgs[name]) {
        return;
    }
    drops.push(ItemDrop.new(x, y, name, count || 1));
}

// Handles block drop rewards
function dropBlockRewards(block) {
    var cx = block.x + blockSize / 2;
    var cy = block.y + blockSize / 2;
    var id = block.imageId;
    
    if(id === 'grass') {
        spawnDrop(cx, cy, 'dirt', 1);
    } else if(id !== 'none') {
        spawnDrop(cx, cy, id, 1);
    }
    
    if(id === 'slime_infested_wood' && random(100) < 35) {
        spawnDrop(cx, cy, 'raw_slime_bits', 1);
    }
    
    if(id === 'stone' && block.y > (world.stoneStart + 55) * blockSize && random(100) < 4) {
        spawnDrop(cx, cy, 'crystal', 1);
    }
}

// Updates and draws drops
function updateDrops() {
    var px = player.x + player.w / 2;
    var py = player.y + player.h / 2;
    
    for(var i = drops.length - 1; i >= 0; i --) {
        var d = drops[i];
        
        if(d.pickupDelay > 0) {
            d.pickupDelay --;
        }
        
        var distToPlayer = dist(d.x + d.w / 2, d.y + d.h / 2, px, py);
        if(d.pickupDelay <= 0 && distToPlayer < blockSize * 2.8) {
            var pullAng = atan2(py - (d.y + d.h / 2), px - (d.x + d.w / 2));
            d.xv = cos(pullAng) * 3.4;
            d.yv = sin(pullAng) * 3.4;
            d.x += d.xv;
            d.y += d.yv;
        } else {
            d.yv = min(d.yv + 0.25, 8);
            d.xv *= 0.92;
            
            d.x += d.xv;
            var colX = constrain(floor((d.x + d.w / 2) / blockSize), 0, world.w - 1);
            var rowY = constrain(floor((d.y + d.h / 2) / blockSize), 0, world.h - 1);
            if(blocks[rowY][colX].solid) {
                d.x -= d.xv;
                d.xv = 0;
            }
            
            d.y += d.yv;
            var footRow = constrain(floor((d.y + d.h) / blockSize), 0, world.h - 1);
            var footCol = constrain(floor((d.x + d.w / 2) / blockSize), 0, world.w - 1);
            if(blocks[footRow][footCol].solid && d.yv > 0) {
                d.y = footRow * blockSize - d.h;
                d.yv = 0;
            }
        }
        
        if(d.pickupDelay <= 0 && RRColl(d, player)) {
            if(giveItem(d.name, d.count)) {
                drops.splice(i, 1);
                continue;
            }
        }
        
        if(distToPlayer < blockSize * 16) {
            var bob = sin(frameCount * 6 + d.bobOffset) * 1.5;
            image(imgs[d.name], d.x, d.y + bob, d.w, d.h);
        }
    }
}

// Adds floating damage text
function addFloatingText(x, y, txt, col) {
    floatingTexts.push({
        x: x,
        y: y,
        txt: txt,
        col: col,
        life: 36
    });
}

// Updates floating texts
function updateFloatingTexts() {
    pushStyle();
    textAlign(CENTER, CENTER);
    textSize(8);
    
    for(var i = floatingTexts.length - 1; i >= 0; i --) {
        var ft = floatingTexts[i];
        ft.y -= 0.45;
        ft.life --;
        
        fill(ft.col, map(ft.life, 0, 36, 0, 255));
        text(ft.txt, ft.x, ft.y);
        
        if(ft.life <= 0) {
            floatingTexts.splice(i, 1);
        }
    }
    popStyle();
}

//]

/** ───┤ Slime Enemies ├─── **/
// [

// Slime constructor
function Slime(x, y, variant) {
    this.x = x;
    this.y = y;
    this.variant = variant || 'green';
    
    if(this.variant === 'blue') {
        this.w = blockSize * 1.25;
        this.h = blockSize * 1.05;
        this.maxHp = 85;
        this.damage = 22;
        this.jumpSpeed = 5.6;
        this.moveSpeed = 1.65;
    } else {
        this.w = blockSize * 0.95;
        this.h = blockSize * 0.8;
        this.maxHp = 45;
        this.damage = 12;
        this.jumpSpeed = 5.0;
        this.moveSpeed = 1.4;
    }
    
    this.hp = this.maxHp;
    this.xv = 0;
    this.yv = 0;
    this.onGround = false;
    this.hopTimer = floor(random(30, 85));
    this.hitFlash = 0;
    this.dir = 1;
}

Slime.prototype = {
    update: function() {
        if(this.hitFlash > 0) {
            this.hitFlash --;
        }
        
        var px = player.x + player.w / 2;
        var sx = this.x + this.w / 2;
        var dPlayer = dist(sx, this.y, px, player.y);
        
        if(this.onGround) {
            this.xv *= 0.72;
            this.hopTimer --;
            
            if(this.hopTimer <= 0) {
                if(dPlayer < blockSize * 13) {
                    this.dir = px < sx ? -1 : 1;
                    this.xv = this.dir * this.moveSpeed;
                    this.yv = -this.jumpSpeed;
                    this.hopTimer = floor(random(38, 65));
                } else {
                    this.dir = random(100) < 50 ? -1 : 1;
                    this.xv = this.dir * (this.moveSpeed * 0.65);
                    this.yv = -this.jumpSpeed * 0.75;
                    this.hopTimer = floor(random(70, 130));
                }
                this.onGround = false;
            }
        }
        
        this.yv = min(this.yv + 0.3, 12);
        
        // Horizontal movement and collision
        this.x += this.xv;
        this.x = constrain(this.x, 0, world.w * blockSize - this.w);
        
        var cBlocks = cullArray(blocks, this.x - blockSize, this.y - blockSize, this.w + blockSize * 2, this.h + blockSize * 2);
        for(var i = 0; i < cBlocks.length; i ++) {
            for(var j = 0; j < cBlocks[i].length; j ++) {
                var b = cBlocks[i][j];
                if(b.solid && RRColl(this, b)) {
                    if(this.xv > 0) {
                        this.x = b.x - this.w;
                    } else if(this.xv < 0) {
                        this.x = b.x + b.w;
                    }
                    this.xv = 0;
                }
            }
        }
        
        // Vertical movement and collision
        this.y += this.yv;
        this.onGround = false;
        
        cBlocks = cullArray(blocks, this.x - blockSize, this.y - blockSize, this.w + blockSize * 2, this.h + blockSize * 2);
        for(var i2 = 0; i2 < cBlocks.length; i2 ++) {
            for(var j2 = 0; j2 < cBlocks[i2].length; j2 ++) {
                var b2 = cBlocks[i2][j2];
                if(b2.solid && RRColl(this, b2)) {
                    if(this.yv > 0) {
                        this.y = b2.y - this.h;
                        this.yv = 0;
                        this.onGround = true;
                    } else if(this.yv < 0) {
                        this.y = b2.y + b2.h;
                        this.yv = 0;
                    }
                }
            }
        }
        
        // Contact damage to player
        if(RRColl(this, player) && player.invulnTimer <= 0) {
            player.takeDamage(this.damage, sx < px ? 1 : -1);
        }
    },
    
    display: function() {
        var row = constrain(floor((this.y + this.h / 2) / blockSize), 0, world.h - 1);
        var col = constrain(floor((this.x + this.w / 2) / blockSize), 0, world.w - 1);
        var bLight = blocks[row][col].light;
        
        var sprite;
        if(this.variant === 'blue') {
            sprite = this.onGround ? imgs.slime_blue_2 : imgs.slime_blue_1;
        } else {
            sprite = this.onGround ? imgs.slime_green_2 : imgs.slime_green_1;
        }
        
        pushMatrix();
        translate(this.x + this.w / 2, this.y + this.h / 2);
        scale(this.dir, 1);
        image(sprite, -this.w / 2, -this.h / 2, this.w, this.h);
        
        var shadowAlpha = constrain(100 - bLight * 4, 0, 100);
        if(shadowAlpha > 0 && this.hitFlash <= 0) {
            noStroke();
            fill(0, shadowAlpha * 2.55);
            rect(-this.w / 2, -this.h / 2, this.w, this.h);
        }
        popMatrix();
        
        if(this.hitFlash > 0) {
            pushStyle();
            noStroke();
            fill(255, 80, 80, 140);
            rect(this.x, this.y, this.w, this.h, 3);
            popStyle();
        }
        
        if(this.hp < this.maxHp && bLight > 2) {
            pushStyle();
            noStroke();
            fill(25, 200);
            rect(this.x, this.y - 5, this.w, 3);
            fill(75, 235, 120);
            rect(this.x, this.y - 5, this.w * max(0, this.hp / this.maxHp), 3);
            popStyle();
        }
    }
};

// Spawns slimes near player
function spawnSlimes() {
    if(slimes.length >= 10 || frameCount % 90 !== 0) {
        return;
    }
    
    var offsetCols = floor(random(14, 26)) * (random(100) < 50 ? -1 : 1);
    var spawnCol = constrain(floor(player.x / blockSize) + offsetCols, 3, world.w - 4);
    var playerRow = floor(player.y / blockSize);
    
    for(var r = max(5, playerRow - 14); r < min(world.h - 3, playerRow + 14); r ++) {
        if(!blocks[r][spawnCol].solid && !blocks[r - 1][spawnCol].solid && blocks[r + 1][spawnCol].solid) {
            var isCave = r * blockSize > (world.surfaceY[spawnCol] || world.dirtStart * blockSize) + blockSize * 6;
            if(!isCave || blocks[r][spawnCol].light < 12) {
                var variant = isCave ? 'blue' : 'green';
                slimes.push(Slime.new(spawnCol * blockSize, r * blockSize, variant));
                break;
            }
        }
    }
}

// Updates and draws slimes
function updateSlimes() {
    spawnSlimes();
    
    for(var i = slimes.length - 1; i >= 0; i --) {
        var s = slimes[i];
        
        if(dist(s.x, s.y, player.x, player.y) > blockSize * 55) {
            slimes.splice(i, 1);
            continue;
        }
        
        s.update();
        s.display();
        
        if(s.hp <= 0) {
            var cx = s.x + s.w / 2;
            var cy = s.y + s.h / 2;
            
            if(s.variant === 'blue') {
                spawnDrop(cx, cy, 'raw_slime_chunk', floor(random(1, 3)));
                spawnDrop(cx, cy, 'raw_slime_bits', floor(random(1, 4)));
                if(random(100) < 18) {
                    spawnDrop(cx, cy, 'crystal', 1);
                }
            } else {
                spawnDrop(cx, cy, 'raw_slime_bits', floor(random(1, 4)));
                if(random(100) < 25) {
                    spawnDrop(cx, cy, 'raw_slime_chunk', 1);
                }
            }
            slimes.splice(i, 1);
        }
    }
}

//]

/** ───┤ World Display ├─── **/
// [

// Draws world and handles mining/placing
world.display = function() {
    var renderBox = cullArray(blocks, player.x - this.renderDist * blockSize, player.y - this.renderDist * blockSize, this.renderDist * blockSize * 2, this.renderDist * blockSize * 2);
    
    var rows = renderBox.length;
    var cols = rows > 0 ? renderBox[0].length : 0;
    
    var px = player.x + player.w / 2;
    var py = player.y + player.h * 0.35;
    var aimAngle = atan2((mouse.y + blockSize / 2) - py, (mouse.x + blockSize / 2) - px);
    
    for(var j = 0; j < cols; j ++) {
        var worldCol = renderBox[0][j].x / blockSize;
        var surfY = world.surfaceY[worldCol] !== undefined ? world.surfaceY[worldCol] : world.dirtStart * blockSize;
        var sunStrength = renderBox[0][j].y <= surfY ? 25 : 0;
        
        for(var i = 0; i < rows; i ++) {
            var b = renderBox[i][j];
            b.light = 0;
            b.noLight = true;
            b.visited = false;
            
            if(b.y <= surfY) {
                if(!b.solid) {
                    sunStrength = 25;
                }
                if(sunStrength > 0) {
                    b.light = sunStrength;
                    b.noLight = false;
                }
                if(b.solid) {
                    sunStrength = max(0, sunStrength - 10);
                }
            } else {
                if(!b.solid) {
                    sunStrength = max(0, sunStrength - 2.5);
                }
                if(sunStrength > 0) {
                    b.light = max(b.light, sunStrength);
                    b.noLight = false;
                }
                if(b.solid) {
                    sunStrength = max(0, sunStrength - 10);
                }
            }
            
            var bx = b.x + blockSize / 2;
            var by = b.y + blockSize / 2;
            var dPlayer = dist(px, py, bx, by);
            
            if(dPlayer < blockSize * 2.5) {
                var suitGlow = (1 - dPlayer / (blockSize * 2.5)) * 14;
                if(suitGlow > b.light) {
                    b.light = suitGlow;
                    b.noLight = false;
                }
            }
            
            if(player.flashlightOn && dPlayer < blockSize * 8.5) {
                var angToBlock = atan2(by - py, bx - px);
                var angDiff = abs(angToBlock - aimAngle);
                if(angDiff > 180) {
                    angDiff = 360 - angDiff;
                }
                if(angDiff < 24) {
                    var coneFactor = (1 - angDiff / 24) * (1 - dPlayer / (blockSize * 8.5));
                    var flashLightVal = coneFactor * 30;
                    if(flashLightVal > b.light) {
                        b.light = flashLightVal;
                        b.noLight = false;
                    }
                }
            }
        }
    }
    
    emittingLights = [];
    for(var i2 = 0; i2 < rows; i2 ++) {
        for(var j2 = 0; j2 < cols; j2 ++) {
            var curBlock = renderBox[i2][j2];
            var corLight = pointLights[curBlock.y / blockSize][curBlock.x / blockSize];
            corLight.xIndex = j2;
            corLight.yIndex = i2;
            
            if(curBlock.isLight) {
                corLight.emitting = true;
                emittingLights.push(corLight);
            } else {
                corLight.emitting = false;
            }
        }
    }
    
    for(var l = emittingLights.length - 1; l >= 0; l --) {
        propagateLight(emittingLights[l], renderBox);
    }
    
    var leftDown = !craftingOpen && (isMousePressed[LEFT] || (mouseIsPressed && mouseButton === LEFT));
    var rightDown = !craftingOpen && (isMousePressed[RIGHT] || (mouseIsPressed && mouseButton === RIGHT));
    var inHotbarArea = mouseY > H - 56;
    
    for(var i3 = 0; i3 < rows; i3 ++) {
        for(var j3 = 0; j3 < cols; j3 ++) {
            var curBlock2 = renderBox[i3][j3];
            
            curBlock2.display();
            
            var inReach = dist(px, py, curBlock2.x + blockSize / 2, curBlock2.y + blockSize / 2) <= blockSize * 6.5;
            
            if(!inHotbarArea && inReach && curBlock2.mouseOver() && leftDown && player.curItem.type === 'tool' && curBlock2.breakable) {
                curBlock2.crack(player.curItem);
                curBlock2.breaking = true;
                
                if(curBlock2.health <= 0) {
                    dropBlockRewards(curBlock2);
                    changeBlock(curBlock2, 'air');
                }
            } else {
                curBlock2.breaking = false;
                curBlock2.health = 100;
            }
            
            var hasNeighbor = curBlock2.isWall || (i3 > 0 && renderBox[i3 - 1][j3].breakable) || (j3 > 0 && renderBox[i3][j3 - 1].breakable) || (i3 < rows - 1 && renderBox[i3 + 1][j3].breakable) || (j3 < cols - 1 && renderBox[i3][j3 + 1].breakable);
            var canReplace = player.curItem.isWall ? (!curBlock2.breakable && !curBlock2.solid) : (!curBlock2.solid && (!curBlock2.breakable || curBlock2.isWall));
            
            if(!inHotbarArea && inReach && curBlock2.mouseOver() && rightDown && player.curItem.type === 'block' && canReplace && !curBlock2.checkColl(player) && hasNeighbor) {
                var placedName = player.curItem.name;
                if(hotbar[curItem] && hotbar[curItem].name === placedName) {
                    changeBlock(curBlock2, placedName);
                    hotbar[curItem].count --;
                    if(hotbar[curItem].count <= 0) {
                        hotbar[curItem] = null;
                    }
                }
            }
        }
    }
    
};

//]

/** ───┤ Player ├─── **/
// [

// Player constructor
function Player() {
    this.x = floor(world.w / 2) * blockSize;
    this.y = (world.dirtStart * blockSize) - (blockSize * 10);
    this.spawnX = this.x;
    this.spawnY = this.y;
    
    this.w = blockSize * (3 / 4);
    this.h = blockSize * 2;
    
    this.xv = 0;
    this.yv = 0;
    
    this.grav = 0.32;
    this.fric = 0.35;
    
    this.xvMax = 2.6;
    this.yvMax = 15;
    
    this.acc = 1.0;
    
    this.jumpPower = 7;
    
    this.canJump = false;
    
    this.flashlightOn = true;
    
    this.hp = 100;
    this.maxHp = 100;
    this.invulnTimer = 0;
    this.attackCooldown = 0;
    
    this.curItem = hotbar[curItem] || emptyHandItem;
    
    this.dir = 'right';
    
    this.frame = 0;
    
    this.attacking = false;
    
    this.moving = false;
    
    this.falling = false;
    
    this.walking = false;
    
    this.itemX = 0;
    this.itemY = 0;
    
    this.itemAng = 0;
    
}

Player.prototype = {
    getProtection: function() {
        var prot = 0;
        if(equippedArmor.helmet) {
            prot += equippedArmor.helmet.protection || 0;
        }
        if(equippedArmor.suit) {
            prot += equippedArmor.suit.protection || 0;
        }
        return prot;
    },
    
    takeDamage: function(amount, knockDir) {
        var reduced = max(2, amount - this.getProtection() * 2);
        this.hp = max(0, this.hp - reduced);
        this.invulnTimer = 45;
        this.xv = knockDir * 3.2;
        this.yv = -3.5;
        addFloatingText(this.x + this.w / 2, this.y - 6, '-' + reduced, color(255, 85, 85));
        
        if(this.hp <= 0) {
            this.hp = this.maxHp;
            this.x = this.spawnX;
            this.y = this.spawnY;
            this.xv = 0;
            this.yv = 0;
            addFloatingText(this.x + this.w / 2, this.y - 10, 'RESPAWNED', color(95, 225, 190));
        }
    },
    
    performAttack: function() {
        if(this.attackCooldown > 0) {
            return;
        }
        var spd = this.curItem.speed || 14;
        this.attackCooldown = max(8, spd + 4);
        
        var reach = blockSize * 2.1;
        var hitBox = {
            x: this.dir === 'right' ? this.x + this.w * 0.5 : this.x - reach + this.w * 0.5,
            y: this.y + 2,
            w: reach,
            h: this.h - 4
        };
        
        var dmg = this.curItem.damage || 15;
        for(var i = 0; i < slimes.length; i ++) {
            var s = slimes[i];
            if(RRColl(hitBox, s)) {
                s.hp -= dmg;
                s.hitFlash = 10;
                s.xv = (this.dir === 'right' ? 1 : -1) * 3.2;
                s.yv = -2.8;
                addFloatingText(s.x + s.w / 2, s.y - 6, '-' + dmg, color(255, 225, 95));
            }
        }
    },
    
    display: function() {
        if(this.invulnTimer > 0 && floor(this.invulnTimer / 4) % 2 === 1) {
            return;
        }
        
        var movingLeft = isKeyPressed.a || isKeyPressed[65] || isKeyPressed[LEFT];
        var movingRight = isKeyPressed.d || isKeyPressed[68] || isKeyPressed[RIGHT];
        var walkingBackward = (movingRight && mouseX < width / 2) || (movingLeft && mouseX > width / 2);
        
        pushMatrix();
            
            translate(this.x, this.y);
            
            scale(this.dir === 'right' ? 1 : -1, 1);
            
            var X = this.dir === 'right' ? -(blockSize / 8) * 2 : -(blockSize / 8) * 2 - this.w;
            var W = this.w + (blockSize / 8) * 4;
            
            if(this.walking) {
                if(this.attacking) {
                    var helmetFrames = [imgs.player_helmet_idle, imgs.player_helmet_moving];
                    
                    var suitFrames = walkingBackward ? [
                        imgs.player_suit_moving_backward_attack1,
                        imgs.player_suit_moving_backward_attack2,
                        imgs.player_suit_moving_backward_attack3,
                        imgs.player_suit_moving_backward_attack4
                    ] :
                    [
                        imgs.player_suit_moving_attack1,
                        imgs.player_suit_moving_attack2,
                        imgs.player_suit_moving_attack3,
                        imgs.player_suit_moving_attack4
                    ];
                    
                    image(helmetFrames[~~(this.frame / 2 % 2)], X, 0, W, this.h);
                    image(suitFrames[~~(this.frame % 4)], X, 0, W, this.h);
                    
                } else {
                    var helmetFrames = [imgs.player_helmet_idle, imgs.player_helmet_moving];
                    
                    var suitFrames = walkingBackward ? [
                        imgs.player_suit_moving_backward1,
                        imgs.player_suit_moving_backward2,
                        imgs.player_suit_moving_backward3,
                        imgs.player_suit_moving_backward4
                    ] :
                    [
                        imgs.player_suit_moving1,
                        imgs.player_suit_moving2,
                        imgs.player_suit_moving3,
                        imgs.player_suit_moving4
                    ];
                    
                    image(helmetFrames[~~(this.frame / 2 % 2)], X, 0, W, this.h);
                    image(suitFrames[~~(this.frame % 4)], X, 0, W, this.h);
                    
                }
                
                this.frame += 0.2;
                
            } else if(this.falling) {
                if(this.attacking) {
                    var suitFrames = [imgs.player_suit_falling_attack1, imgs.player_suit_falling_attack2, imgs.player_suit_falling_attack3, imgs.player_suit_falling_attack4];
                    
                    image(imgs.player_helmet_idle, X, 0, W, this.h);
                    image(suitFrames[~~(this.frame % 4)], X, 0, W, this.h);
                    
                    this.frame += 0.2;
                    
                } else {
                    this.frame = 0;
                    
                    image(imgs.player_helmet_idle, X, 0, W, this.h);
                    image(imgs.player_suit_falling, X, 0, W, this.h);
                    
                }
                
            } else {
                if(this.attacking) {
                    var suitFrames = [imgs.player_suit_idle_attack1, imgs.player_suit_idle_attack2, imgs.player_suit_idle_attack3, imgs.player_suit_idle_attack4];
                    
                    image(imgs.player_helmet_idle, X, 0, W, this.h);
                    image(suitFrames[~~(this.frame % 4)], X, 0, W, this.h);
                    
                    this.frame += 0.2;
                    
                } else {
                    this.frame = 0;
                    
                    image(imgs.player_helmet_idle, X, 0, W, this.h);
                    image(imgs.player_suit_idle, X, 0, W, this.h);
                    
                }
                
            }
            
        popMatrix();
        
        var toolW = this.w + (blockSize / 8) * 4;
        if(this.curItem.type === 'tool' && this.curItem.name !== 'none' && imgs[this.curItem.name]) {
            pushMatrix();
                
                var ang, Y = this.y;
                
                if(this.attacking) {
                    switch(~~(this.frame % 4)) {
                        case 0:
                            ang = -75;
                            X = this.dir === 'right' ? this.x : this.x + blockSize * 0.75;
                            Y = this.y + blockSize * 0.4;
                        break;
                        case 1:
                            ang = -45;
                            X = this.dir === 'right' ? this.x + blockSize / 10 : this.x + blockSize * 0.7;
                            Y = this.y + blockSize * 0.3;
                        break;
                        case 2:
                            ang = -15;
                            X = this.dir === 'right' ? this.x + blockSize / 2 : this.x + blockSize / 4;
                        break;
                        case 3:
                            ang = 40;
                            X = this.dir === 'right' ? this.x + blockSize : this.x - blockSize * 0.3;
                            Y = this.y + blockSize * 0.3;
                        break;
                    }
                    
                } else {
                    if(this.walking) {
                        ang = walkingBackward ? 50 : 200;
                        X = walkingBackward ? (this.dir === 'right' ? this.x + blockSize * 0.8 : this.x - blockSize / 10) : (this.dir === 'right' ? this.x - blockSize / 2 : this.x + blockSize / 0.8);
                        Y = walkingBackward ? this.y + blockSize * 0.4 : this.y + blockSize * 1.9;
                    } else if(this.falling) {
                        ang = 45;
                        X = this.dir === 'right' ? this.x + blockSize * 0.6 : this.x + blockSize / 10;
                        Y = this.y + blockSize * 0.4;
                    } else {
                        ang = 26;
                        X = this.dir === 'right' ? this.x + blockSize * 0.6 : this.x + blockSize / 10;
                        Y = this.y + blockSize / 5;
                    }
                }
                
                drawImg(imgs[this.curItem.name], X, Y, toolW, toolW, 100, ang, this.dir === 'right' ? 1 : -1, 1);
                
            popMatrix();
            
        } else if(this.curItem.name !== 'none' && imgs[this.curItem.name]) {
            var bx = this.dir === 'right' ? this.x + this.w * 0.75 : this.x - 8;
            var by = this.y + this.h * 0.45;
            image(imgs[this.curItem.name], bx, by, 10, 10);
        }
        
        var leftHeld = !craftingOpen && mouseY <= H - 56 && (isMousePressed[LEFT] || (mouseIsPressed && mouseButton === LEFT));
        var rightHeld = !craftingOpen && mouseY <= H - 56 && (isMousePressed[RIGHT] || (mouseIsPressed && mouseButton === RIGHT));
        
        if(leftHeld || rightHeld) {
            this.attacking = true;
            if(leftHeld) {
                this.performAttack();
            }
        } else {
            this.attacking = false;
        }
        
    },
    
    updateX: function() {
        var holdingHorz = isKeyPressed.a || isKeyPressed[65] || isKeyPressed[LEFT] || isKeyPressed.d || isKeyPressed[68] || isKeyPressed[RIGHT];
        
        if(this.xv !== 0) {
            this.xv -= (this.xv > 0 ? 1 : -1) * this.fric;
            
            if(!holdingHorz && abs(this.xv) < this.fric) {
                this.xv = 0;
                
            }
            
        }
        
        this.xv = constrain(this.xv, -this.xvMax, this.xvMax);
        this.x += this.xv;
        this.x = constrain(this.x, 0, world.w * blockSize - this.w);
        
    },
    updateY: function() {
        if(this.yv > 0) {
            this.canJump = false;
            
        }
        
        this.yv += this.grav;
        this.yv = constrain(this.yv, -this.yvMax, this.yvMax);
        this.y += this.yv;
        this.y = constrain(this.y, 0, world.h * blockSize - this.h);
        
    },
    
    collX: function(that) {
        if(that.checkColl(this)) {
            if(this.xv > 0) {
                this.xv = 0;
                this.x = that.x - this.w;
            } else if(this.xv < 0) {
                this.xv = 0;
                this.x = that.x + that.w;
            }
        }
    },
    collY: function(that) {
        if(that.checkColl(this)) {
            if(this.yv > 0) {
                this.yv = 0;
                this.y = that.y - this.h;
                this.canJump = true;
            } else if(this.yv < 0) {
                this.yv = 0;
                this.y = that.y + that.h;
            }
        }
    },
    
    onCollide: function(that) {
        switch(that.type) {
            
            
        }
        
    },
    
    handleInput: function() {
        if(isKeyPressed.a || isKeyPressed[65] || isKeyPressed[LEFT]) {
            this.xv -= this.acc;
            
        }
        if(isKeyPressed.d || isKeyPressed[68] || isKeyPressed[RIGHT]) {
            this.xv += this.acc;
            
        }
        
        if((isKeyPressed.w || isKeyPressed[87] || isKeyPressed[UP] || isKeyPressed[32] || isKeyPressed[' ']) && this.canJump) {
            this.yv = -this.jumpPower;
            
            this.canJump = false;
            
        }
        
        if(isKeyTyped('f')) {
            this.flashlightOn = !this.flashlightOn;
            
        }
        
        // Eat food on right click
        if(isMouseClicked[RIGHT] && mouseY <= H - 56 && this.curItem.regain && this.hp < this.maxHp) {
            var heal = this.curItem.regain * 10;
            this.hp = min(this.maxHp, this.hp + heal);
            addFloatingText(this.x + this.w / 2, this.y - 6, '+' + heal + ' HP', color(95, 225, 190));
            if(hotbar[curItem]) {
                hotbar[curItem].count --;
                if(hotbar[curItem].count <= 0) {
                    hotbar[curItem] = null;
                }
            }
        }
        
        var prevSlot = curItem;
        if(isKeyTyped('1')) {
            curItem = 0;
        } else if(isKeyTyped('2')) {
            curItem = 1;
        } else if(isKeyTyped('3')) {
            curItem = 2;
        } else if(isKeyTyped('4')) {
            curItem = 3;
        } else if(isKeyTyped('5')) {
            curItem = 4;
        } else if(isKeyTyped('6')) {
            curItem = 5;
        } else if(isKeyTyped('7')) {
            curItem = 6;
        } else if(isKeyTyped('8')) {
            curItem = 7;
        } else if(isKeyTyped('9')) {
            curItem = 8;
        } else if(isKeyTyped('0')) {
            curItem = 9;
        }
        if(curItem !== prevSlot) {
            hotbarLabelTimer = 90;
        }
        
        if(mouse.x < this.x) {
            this.dir = 'left';
            
        } else {
            this.dir = 'right';
            
        }
        
    },
    
    run: function() {
        this.curItem = hotbar[curItem] || emptyHandItem;
        
        if(this.invulnTimer > 0) {
            this.invulnTimer --;
        }
        if(this.attackCooldown > 0) {
            this.attackCooldown --;
        }
        
        this.handleInput();
        
        var collBlocks = cullArray(blocks, this.x - blockSize * 2, this.y - blockSize * 2, blockSize * 5, blockSize * 6);
        
        this.updateX();
        
        for(var i = collBlocks.length - 1; i >= 0; i --) {
            collBlocks[i].sort(sortBlocks);
            
            for(var j = collBlocks[i].length - 1; j >= 0; j --) {
                var curBlock = collBlocks[i][j];
                
                if(curBlock.checkColl(this)) {
                    if(curBlock.solid) {
                        this.collX(curBlock);
                        
                    }
                    
                    this.onCollide(curBlock);
                    
                }
                
            }
            
        }
        
        this.updateY();
        
        for(var i2 = 0; i2 < collBlocks.length; i2 ++) {
            for(var j2 = 0; j2 < collBlocks[i2].length; j2 ++) {
                var curBlock2 = collBlocks[i2][j2];
                
                if(curBlock2.checkColl(this)) {
                    if(curBlock2.solid) {
                        this.collY(curBlock2);
                        
                    }
                    
                    this.onCollide(curBlock2);
                    
                }
                
            }
            
        }
        
        if(this.xv !== 0 || this.yv !== 0) {
            this.moving = true;
            
            if(this.yv !== 0) {
                this.falling = true;
                this.walking = false;
                
            } else {
                this.falling = false;
                this.walking = true;
            }
            
        } else {
            this.moving = false;
            this.falling = false;
            this.walking = false;
            
        }
        
        this.display();
        
    }
    
};

// Player instance
var player = new Player();

//]

/** ───┤ HUD, Hotbar & Crafting UI ├─── **/
// [

// Draws player health, armor and controls HUD
function drawHUD() {
    pushStyle();
    
    // Health & Armor Panel
    var panelX = 14;
    var panelY = 14;
    noStroke();
    fill(14, 18, 30, 210);
    rect(panelX, panelY, 178, 48, 8);
    stroke(60, 85, 115, 180);
    strokeWeight(1.5);
    noFill();
    rect(panelX, panelY, 178, 48, 8);
    
    // HP bar
    noStroke();
    fill(40, 22, 30);
    rect(panelX + 10, panelY + 10, 158, 12, 4);
    fill(235, 75, 90);
    rect(panelX + 10, panelY + 10, 158 * (player.hp / player.maxHp), 12, 4);
    
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(9);
    text('HP ' + ceil(player.hp) + ' / ' + player.maxHp, panelX + 89, panelY + 16);
    
    // Armor & Flashlight status
    textAlign(LEFT, CENTER);
    textSize(9);
    fill(150, 220, 235);
    text('ARMOR: ' + player.getProtection(), panelX + 10, panelY + 34);
    
    textAlign(RIGHT, CENTER);
    fill(player.flashlightOn ? color(255, 225, 110) : color(130));
    text('LIGHT [F]: ' + (player.flashlightOn ? 'ON' : 'OFF'), panelX + 168, panelY + 34);
    
    // Top-right quick hints
    if(!devMode) {
        noStroke();
        fill(14, 18, 30, 195);
        rect(W - 188, 14, 174, 34, 8);
        stroke(60, 85, 115, 180);
        strokeWeight(1.5);
        noFill();
        rect(W - 188, 14, 174, 34, 8);
        
        noStroke();
        fill(200, 220, 235);
        textAlign(CENTER, CENTER);
        textSize(9);
        text('[C/E] CRAFT & BAG\n[P] PAUSE   [V] STATS', W - 101, 31);
    }
    
    // Warp Core Restored celebration banner
    if(warpRestoredTimer > 0) {
        warpRestoredTimer --;
        noStroke();
        fill(14, 24, 36, 230);
        rect(W / 2 - 170, 68, 340, 44, 10);
        stroke(95, 225, 190);
        strokeWeight(2);
        noFill();
        rect(W / 2 - 170, 68, 340, 44, 10);
        
        noStroke();
        fill(95, 225, 190);
        textAlign(CENTER, CENTER);
        textSize(13);
        text('WARP CRYSTAL REFINED!', W / 2, 83);
        fill(220, 240, 255);
        textSize(9);
        text('Your ship warp core is ready to launch!', W / 2, 100);
    }
    
    popStyle();
}

// Draws 10-slot hotbar
function drawHotbar() {
    pushStyle();
    
    var slotSize = min(38, floor((W - 40) / 10.8));
    var gap = 4;
    var totalW = slotSize * 10 + gap * 9;
    var startX = W / 2 - totalW / 2;
    var startY = H - slotSize - 10;
    
    // Active item name label
    var active = hotbar[curItem];
    if(active && (hotbarLabelTimer > 0 || craftingOpen)) {
        if(hotbarLabelTimer > 0) {
            hotbarLabelTimer --;
        }
        noStroke();
        fill(14, 18, 30, 200);
        var labelTxt = formatItemName(active.name);
        var boxW = max(110, labelTxt.length * 6.5 + 16);
        rect(W / 2 - boxW / 2, startY - 22, boxW, 17, 5);
        fill(95, 225, 190);
        textAlign(CENTER, CENTER);
        textSize(9);
        text(labelTxt, W / 2, startY - 13.5);
    }
    
    for(var i = 0; i < 10; i ++) {
        var sx = startX + i * (slotSize + gap);
        var sy = startY;
        var hovered = mouseX >= sx && mouseX <= sx + slotSize && mouseY >= sy && mouseY <= sy + slotSize;
        
        if(hovered && isMouseClicked[LEFT] && !craftingOpen) {
            curItem = i;
            hotbarLabelTimer = 90;
        }
        
        noStroke();
        fill(i === curItem ? color(28, 44, 62, 235) : color(14, 18, 30, 215));
        rect(sx, sy, slotSize, slotSize, 6);
        
        stroke(i === curItem ? color(95, 225, 190) : (hovered ? color(130, 160, 190) : color(55, 75, 100)));
        strokeWeight(i === curItem ? 2 : 1.2);
        noFill();
        rect(sx, sy, slotSize, slotSize, 6);
        
        // Key number
        noStroke();
        fill(i === curItem ? color(95, 225, 190) : color(150, 170, 190));
        textAlign(LEFT, TOP);
        textSize(8);
        text(i === 9 ? '0' : (i + 1), sx + 4, sy + 3);
        
        // Item icon & count
        var item = hotbar[i];
        if(item && imgs[item.name]) {
            var pad = 7;
            image(imgs[item.name], sx + pad, sy + pad, slotSize - pad * 2, slotSize - pad * 2);
            
            if(item.count > 1) {
                fill(255);
                textAlign(RIGHT, BOTTOM);
                textSize(8.5);
                text(item.count, sx + slotSize - 3, sy + slotSize - 2);
            }
        }
    }
    
    popStyle();
}

// Swaps or moves inventory/hotbar/armor slots
function handleSlotClick(zone, index) {
    var getSlotItem = function(ref) {
        if(ref.zone === 'hotbar') {
            return hotbar[ref.index];
        }
        if(ref.zone === 'inv') {
            return inventory[ref.index];
        }
        if(ref.zone === 'helmet') {
            return equippedArmor.helmet;
        }
        if(ref.zone === 'suit') {
            return equippedArmor.suit;
        }
        return null;
    };
    
    var setSlotItem = function(ref, val) {
        if(ref.zone === 'hotbar') {
            hotbar[ref.index] = val;
        } else if(ref.zone === 'inv') {
            inventory[ref.index] = val;
        } else if(ref.zone === 'helmet') {
            equippedArmor.helmet = val;
        } else if(ref.zone === 'suit') {
            equippedArmor.suit = val;
        }
    };
    
    var clickedRef = {zone: zone, index: index};
    var clickedItem = getSlotItem(clickedRef);
    
    if(!selectedSlot) {
        if(clickedItem) {
            selectedSlot = clickedRef;
        }
        return;
    }
    
    if(selectedSlot.zone === zone && selectedSlot.index === index) {
        selectedSlot = null;
        return;
    }
    
    var sourceItem = getSlotItem(selectedSlot);
    if(!sourceItem) {
        selectedSlot = null;
        return;
    }
    
    // Validate armor slots
    if(zone === 'helmet' && (!sourceItem || sourceItem.name.indexOf('_helmet') === -1)) {
        return;
    }
    if(zone === 'suit' && (!sourceItem || sourceItem.name.indexOf('_suit') === -1)) {
        return;
    }
    if(selectedSlot.zone === 'helmet' && clickedItem && clickedItem.name.indexOf('_helmet') === -1) {
        return;
    }
    if(selectedSlot.zone === 'suit' && clickedItem && clickedItem.name.indexOf('_suit') === -1) {
        return;
    }
    
    // Merge stacks if identical
    if(clickedItem && sourceItem.name === clickedItem.name && isStackable(sourceItem)) {
        var space = 99 - clickedItem.count;
        var move = min(space, sourceItem.count);
        clickedItem.count += move;
        sourceItem.count -= move;
        if(sourceItem.count <= 0) {
            setSlotItem(selectedSlot, null);
        }
        selectedSlot = null;
        return;
    }
    
    // Swap items
    setSlotItem(clickedRef, sourceItem);
    setSlotItem(selectedSlot, clickedItem);
    selectedSlot = null;
}

// Draws Backpack & Crafting Overlay
function drawCraftingUI() {
    pushStyle();
    
    // Dim backdrop
    noStroke();
    fill(8, 12, 22, 185);
    rect(0, 0, W, H);
    
    var modalW = min(W - 24, 560);
    var modalH = min(H - 76, 330);
    var mx = W / 2 - modalW / 2;
    var my = H / 2 - modalH / 2 - 14;
    
    // Main panel
    fill(16, 22, 36, 245);
    stroke(95, 225, 190, 200);
    strokeWeight(2);
    rect(mx, my, modalW, modalH, 10);
    
    // Header
    noStroke();
    fill(95, 225, 190);
    textAlign(LEFT, CENTER);
    textSize(12);
    text('BACKPACK & CRAFTING STATION', mx + 14, my + 18);
    
    // Close button
    var closeX = mx + modalW - 28;
    var closeY = my + 8;
    var overClose = mouseX >= closeX && mouseX <= closeX + 20 && mouseY >= closeY && mouseY <= closeY + 20;
    fill(overClose ? color(220, 70, 80) : color(45, 55, 75));
    rect(closeX, closeY, 20, 20, 5);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(10);
    text('X', closeX + 10, closeY + 10);
    if(overClose && isMouseClicked[LEFT]) {
        craftingOpen = false;
        selectedSlot = null;
    }
    
    // Left Column: Backpack + Armor
    var leftX = mx + 14;
    var topY = my + 40;
    var slotS = floor((modalW * 0.45) / 5.4);
    
    fill(180, 205, 225);
    textAlign(LEFT, CENTER);
    textSize(9);
    text('BACKPACK (Click 2 slots to swap)', leftX, topY);
    
    var hoveredItem = null;
    
    for(var idx = 0; idx < 20; idx ++) {
        var r = floor(idx / 5);
        var c = idx % 5;
        var bx = leftX + c * (slotS + 4);
        var by = topY + 12 + r * (slotS + 4);
        var isSel = selectedSlot && selectedSlot.zone === 'inv' && selectedSlot.index === idx;
        var isHov = mouseX >= bx && mouseX <= bx + slotS && mouseY >= by && mouseY <= by + slotS;
        
        if(isHov && inventory[idx]) {
            hoveredItem = inventory[idx];
        }
        if(isHov && isMouseClicked[LEFT]) {
            handleSlotClick('inv', idx);
        }
        
        fill(isSel ? color(40, 75, 85) : color(24, 32, 50));
        stroke(isSel ? color(95, 225, 190) : (isHov ? color(140, 170, 200) : color(55, 75, 100)));
        strokeWeight(isSel ? 2 : 1);
        rect(bx, by, slotS, slotS, 5);
        
        if(inventory[idx] && imgs[inventory[idx].name]) {
            image(imgs[inventory[idx].name], bx + 5, by + 5, slotS - 10, slotS - 10);
            if(inventory[idx].count > 1) {
                noStroke();
                fill(255);
                textAlign(RIGHT, BOTTOM);
                textSize(8);
                text(inventory[idx].count, bx + slotS - 2, by + slotS - 1);
            }
        }
    }
    
    // Armor Slots below Backpack
    var armorY = topY + 18 + 4 * (slotS + 4);
    noStroke();
    fill(180, 205, 225);
    textAlign(LEFT, CENTER);
    textSize(9);
    text('EQUIPPED ARMOR', leftX, armorY);
    
    var armorDefs = [
        {zone: 'helmet', label: 'HELM', item: equippedArmor.helmet, x: leftX},
        {zone: 'suit', label: 'SUIT', item: equippedArmor.suit, x: leftX + slotS + 12}
    ];
    
    for(var a = 0; a < armorDefs.length; a ++) {
        var ad = armorDefs[a];
        var ay = armorY + 12;
        var aSel = selectedSlot && selectedSlot.zone === ad.zone;
        var aHov = mouseX >= ad.x && mouseX <= ad.x + slotS && mouseY >= ay && mouseY <= ay + slotS;
        
        if(aHov && ad.item) {
            hoveredItem = ad.item;
        }
        if(aHov && isMouseClicked[LEFT]) {
            handleSlotClick(ad.zone, 0);
        }
        
        fill(aSel ? color(40, 75, 85) : color(24, 32, 50));
        stroke(aSel ? color(95, 225, 190) : color(75, 105, 140));
        strokeWeight(aSel ? 2 : 1);
        rect(ad.x, ay, slotS, slotS, 5);
        
        if(ad.item && imgs[ad.item.name]) {
            image(imgs[ad.item.name], ad.x + 5, ay + 5, slotS - 10, slotS - 10);
        } else {
            noStroke();
            fill(110, 130, 155);
            textAlign(CENTER, CENTER);
            textSize(7.5);
            text(ad.label, ad.x + slotS / 2, ay + slotS / 2);
        }
    }
    
    // Allow hotbar swapping while crafting is open
    var hbSlotSize = min(38, floor((W - 40) / 10.8));
    var hbTotalW = hbSlotSize * 10 + 4 * 9;
    var hbStartX = W / 2 - hbTotalW / 2;
    var hbStartY = H - hbSlotSize - 10;
    for(var h = 0; h < 10; h ++) {
        var hsx = hbStartX + h * (hbSlotSize + 4);
        var hHov = mouseX >= hsx && mouseX <= hsx + hbSlotSize && mouseY >= hbStartY && mouseY <= hbStartY + hbSlotSize;
        if(hHov && hotbar[h]) {
            hoveredItem = hotbar[h];
        }
        if(hHov && isMouseClicked[LEFT]) {
            handleSlotClick('hotbar', h);
        }
    }
    
    // Right Column: Crafting Tabs & Recipes
    var rightX = mx + modalW * 0.49;
    var rightW = modalW * 0.48;
    var tabs = ['All', 'Tools', 'Blocks', 'Smelt', 'Armor'];
    var tabW = (rightW - (tabs.length - 1) * 4) / tabs.length;
    
    for(var t = 0; t < tabs.length; t ++) {
        var tx = rightX + t * (tabW + 4);
        var ty = topY - 6;
        var activeTab = craftTab === tabs[t];
        var overTab = mouseX >= tx && mouseX <= tx + tabW && mouseY >= ty && mouseY <= ty + 18;
        
        if(overTab && isMouseClicked[LEFT]) {
            craftTab = tabs[t];
            craftScroll = 0;
        }
        
        noStroke();
        fill(activeTab ? color(95, 225, 190) : (overTab ? color(45, 60, 85) : color(26, 35, 54)));
        rect(tx, ty, tabW, 18, 4);
        
        fill(activeTab ? color(12, 20, 30) : color(210, 225, 240));
        textAlign(CENTER, CENTER);
        textSize(8.5);
        text(tabs[t], tx + tabW / 2, ty + 9);
    }
    
    // Filter recipes
    var filtered = [];
    for(var rIdx = 0; rIdx < recipes.length; rIdx ++) {
        if(craftTab === 'All' || recipes[rIdx].tab === craftTab) {
            filtered.push(recipes[rIdx]);
        }
    }
    
    var visibleRows = 5;
    var maxScroll = max(0, filtered.length - visibleRows);
    craftScroll = constrain(craftScroll, 0, maxScroll);
    
    var rowH = (modalH - 86) / visibleRows;
    for(var v = 0; v < visibleRows; v ++) {
        var rec = filtered[craftScroll + v];
        if(!rec) {
            break;
        }
        
        var ry = topY + 18 + v * rowH;
        var craftable = canCraft(rec);
        
        noStroke();
        fill(craftable ? color(24, 42, 54) : color(20, 26, 40));
        rect(rightX, ry, rightW - 22, rowH - 4, 6);
        
        stroke(craftable ? color(95, 225, 190, 150) : color(45, 60, 82));
        strokeWeight(1);
        noFill();
        rect(rightX, ry, rightW - 22, rowH - 4, 6);
        
        // Output icon
        if(imgs[rec.out]) {
            image(imgs[rec.out], rightX + 6, ry + (rowH - 26) / 2, 22, 22);
        }
        
        // Output title & ingredients
        noStroke();
        fill(255);
        textAlign(LEFT, TOP);
        textSize(8.5);
        text(formatItemName(rec.out) + (rec.count > 1 ? ' x' + rec.count : ''), rightX + 34, ry + 4);
        
        var reqText = '';
        for(var q = 0; q < rec.req.length; q ++) {
            var rq = rec.req[q];
            var have = countItem(rq.name);
            reqText += formatItemName(rq.name) + ' ' + have + '/' + rq.count + (q < rec.req.length - 1 ? '  ' : '');
        }
        fill(craftable ? color(135, 235, 195) : color(210, 120, 120));
        textSize(7.5);
        text(reqText, rightX + 34, ry + 17);
        
        // Craft button
        var btnW = 44;
        var btnH = 20;
        var btnX = rightX + rightW - 22 - btnW - 5;
        var btnY = ry + (rowH - 4 - btnH) / 2;
        var overBtn = mouseX >= btnX && mouseX <= btnX + btnW && mouseY >= btnY && mouseY <= btnY + btnH;
        
        if(overBtn && craftable && isMouseClicked[LEFT]) {
            craftRecipe(rec);
        }
        
        fill(craftable ? (overBtn ? color(120, 245, 210) : color(85, 205, 175)) : color(42, 50, 66));
        rect(btnX, btnY, btnW, btnH, 4);
        fill(craftable ? color(10, 20, 28) : color(115, 125, 145));
        textAlign(CENTER, CENTER);
        textSize(8);
        text('CRAFT', btnX + btnW / 2, btnY + btnH / 2);
    }
    
    // Scroll Up / Down buttons
    var scrX = rightX + rightW - 18;
    var upY = topY + 18;
    var dnY = topY + 18 + visibleRows * rowH - 24;
    var overUp = mouseX >= scrX && mouseX <= scrX + 18 && mouseY >= upY && mouseY <= upY + 20;
    var overDn = mouseX >= scrX && mouseX <= scrX + 18 && mouseY >= dnY && mouseY <= dnY + 20;
    
    if(overUp && isMouseClicked[LEFT]) {
        craftScroll = max(0, craftScroll - 1);
    }
    if(overDn && isMouseClicked[LEFT]) {
        craftScroll = min(maxScroll, craftScroll + 1);
    }
    
    fill(overUp ? color(75, 105, 135) : color(32, 42, 62));
    rect(scrX, upY, 18, 20, 4);
    fill(overDn ? color(75, 105, 135) : color(32, 42, 62));
    rect(scrX, dnY, 18, 20, 4);
    
    fill(220);
    textAlign(CENTER, CENTER);
    textSize(9);
    text('^', scrX + 9, upY + 10);
    text('v', scrX + 9, dnY + 10);
    
    // Hovered item tooltip
    if(hoveredItem) {
        var tip = formatItemName(hoveredItem.name) + ' (' + hoveredItem.type.toUpperCase() + ')';
        if(hoveredItem.protection) {
            tip += '  +' + hoveredItem.protection + ' ARMOR';
        }
        if(hoveredItem.damage && hoveredItem.type === 'tool') {
            tip += '  DMG ' + hoveredItem.damage;
        }
        if(hoveredItem.regain) {
            tip += '  HEALS +' + (hoveredItem.regain * 10) + ' HP';
        }
        fill(95, 225, 190);
        textAlign(LEFT, CENTER);
        textSize(8.5);
        text(tip, mx + 14, my + modalH - 12);
    }
    
    popStyle();
}

//]

/** ───┤ Scenes ├─── **/
// [

// Pre-renders sprite sheets
function Load() {
    var startTime = millis();
    
    while(imgIndex < imgKeys.length && millis() - startTime < 14) {
        background(255, 0);
        
        curImg = imgKeys[imgIndex];
        
        imgs[curImg].display();
        
        imgs[curImg] = get(0, 0, imgs[curImg].w, imgs[curImg].h);
        
        imgIndex ++;
        
    }
    
    background(25);
    
    fill(255);
    textSize(W/17);
    text('LOADING:\n' + curImg, W/2, H/2);
    
}

// Grows surface trees
function generateTrees() {
    var cx = 4;
    while(cx < world.w - 5) {
        if(random(100) < 42) {
            var surfRow = gen.colDirtStart[cx] / blockSize;
            if(surfRow > 10 && surfRow < world.h && blocks[surfRow][cx].imageId === 'grass') {
                var trunkHeight = floor(random(4, 8));
                var clearSpace = true;
                for(var h = 1; h <= trunkHeight + 2; h ++) {
                    if(blocks[surfRow - h][cx].imageId !== 'none') {
                        clearSpace = false;
                        break;
                    }
                }
                if(clearSpace) {
                    for(var t = 1; t <= trunkHeight; t ++) {
                        changeBlock(blocks[surfRow - t][cx], 'wood_log');
                    }
                    var topRow = surfRow - trunkHeight;
                    for(var dy = -2; dy <= 0; dy ++) {
                        for(var dx = -1; dx <= 1; dx ++) {
                            if(dy === -2 && dx !== 0) {
                                continue;
                            }
                            if(dy === 0 && dx === 0) {
                                continue;
                            }
                            var target = blocks[topRow + dy][cx + dx];
                            if(target && target.imageId === 'none') {
                                changeBlock(target, 'slime_infested_wood');
                            }
                        }
                    }
                    cx += floor(random(5, 10));
                    continue;
                }
            }
        }
        cx ++;
    }
}

// Generates terrain
function WorldGen() {
    var startTime = millis();
    var step = blockSize / world.scale;
    var maxXIndex = world.w * step;
    var maxYIndex = world.h * step;
    
    if(!gen.colDirtStart) {
        gen.colDirtStart = [];
        gen.colStoneStart = [];
        gen.colIndex = 0;
        for(var cx = 0; cx < world.w; cx ++) {
            var xi = cx * step;
            gen.colDirtStart[cx] = (world.dirtStart + floor(noise(xi / 10 * 0.2) * 20)) * blockSize;
            gen.colStoneStart[cx] = (world.stoneStart + floor(noise(xi * 0.1) * 20)) * blockSize;
        }
        world.surfaceY = gen.colDirtStart;
    }
    
    while(millis() - startTime < 14) {
        if(gen.yIndex >= maxYIndex) {
            generateTrees();
            var midCol = floor(world.w / 2);
            player.x = midCol * blockSize;
            player.y = (world.surfaceY[midCol] || world.dirtStart * blockSize) - blockSize * 4;
            player.spawnX = player.x;
            player.spawnY = player.y;
            scene = 'Game';
            break;
            
        }
        
        var X = gen.xIndex * world.scale;
        var Y = gen.yIndex * world.scale;
        
        var noiseVal = noise(gen.xIndex * 0.02, gen.yIndex * 0.02);
        
        var dirtStartY = gen.colDirtStart[gen.colIndex];
        var stoneStartY = gen.colStoneStart[gen.colIndex];
        
        if(noiseVal >= 0.42) {
            if(Y < dirtStartY) {
                gen.blockColumn.push(createBlock(X, Y, 'air'));
                
            } else if(Y >= dirtStartY && Y < stoneStartY) {
                if(Y === dirtStartY) {
                    gen.blockColumn.push(createBlock(X, Y, 'grass'));
                    
                } else {
                    gen.blockColumn.push(createBlock(X, Y, 'dirt'));
                    
                }
                
            } else {
                gen.blockColumn.push(createBlock(X, Y, 'stone'));
                
            }
            
        } else {
            if(Y < dirtStartY) {
                gen.blockColumn.push(createBlock(X, Y, 'air'));
                
            } else if(Y >= dirtStartY && Y < stoneStartY) {
                if(Y === dirtStartY) {
                    gen.blockColumn.push(createBlock(X, Y, 'air'));
                    
                } else {
                    gen.blockColumn.push(createBlock(X, Y, 'dirt_wall'));
                    
                }
                
            } else {
                if(noiseVal <= 0.31 && noiseVal >= 0.28) {
                    var whichOre = random(100);
                    
                    if(whichOre >= 50) {
                        gen.blockColumn.push(createBlock(X, Y, 'copper_ore'));
                        
                    } else if(whichOre >= 25) {
                        gen.blockColumn.push(createBlock(X, Y, 'iron_ore'));
                        
                    } else if(whichOre >= 10) {
                        gen.blockColumn.push(createBlock(X, Y, 'gold_ore'));
                        
                    } else {
                        gen.blockColumn.push(createBlock(X, Y, 'titanium_ore'));
                        
                    }
                    
                } else {
                    gen.blockColumn.push(createBlock(X, Y, 'stone_wall'));
                    
                }
                
            }
            
        }
        
        gen.lightColumn.push({
            x: X,
            y: Y,
            
            xIndex: 0,
            yIndex: 0,
            
            brightness: 80,
            
            emitting: false
            
        });
        
        gen.xIndex += step;
        gen.colIndex ++;
        gen.blockCounter ++;
        
        if(gen.xIndex >= maxXIndex) {
            blocks.push(gen.blockColumn);
            pointLights.push(gen.lightColumn);
            
            gen.blockColumn = [];
            gen.lightColumn = [];
            
            gen.xIndex = 0;
            gen.colIndex = 0;
            gen.yIndex += step;
            
        }
        
    }
    
    background(25);
    
    fill(255);
    textSize(W/17);
    
    text('Generating World\n' + ~~((gen.blockCounter / (world.w * world.h)) * 100) + '%\n' + gen.loadingMessages[gen.curLoadingMessage], W/2, H/2);
    
    if(frameCount % 90 === 0) {
        gen.curLoadingMessage = floor(random(gen.loadingMessages.length));
        
    }
    
}

// Main game scene
function Game() {
    mouse.x = floor((mouseX / cam.zoom - W / 2 / cam.zoom + player.x) / blockSize) * blockSize;
    mouse.y = floor((mouseY / cam.zoom - H / 2 / cam.zoom + player.y) / blockSize) * blockSize;
    
    cam.move(player.x, player.y, W/4);
    
    var depthT = constrain((player.y - world.dirtStart * blockSize) / (blockSize * 20), 0, 1);
    background(lerpColor(color(35, 65, 110), color(10, 10, 22), depthT));
    
    pushMatrix();
        
        translate(cam.x, cam.y);
        
        scale(cam.zoom);
        
        world.display();
        
        if(!craftingOpen) {
            updateDrops();
            updateSlimes();
            player.run();
        } else {
            player.display();
        }
        
        updateFloatingTexts();
        
        if(!craftingOpen && mouseY <= H - 56) {
            image(imgs.mouse, mouse.x, mouse.y);
        }
        
    popMatrix();
    
    drawHUD();
    
    if(craftingOpen) {
        drawCraftingUI();
    }
    
    drawHotbar();
    
    if(isKeyTyped('c') || isKeyTyped('e')) {
        craftingOpen = !craftingOpen;
        selectedSlot = null;
    }
    
    if(isKeyTyped('v')) {
        devMode = !devMode;
    }
    
    if(isKeyTyped('p')) {
        craftingOpen = false;
        pauseSnapshot = get();
        scene = 'Pause';
    }
    
}

// Pause scene
function Pause() {
    image(pauseSnapshot, 0, 0);
    
    fill(100, 50);
    noStroke();
    rect(0, 0, W, H);
    
    fill(200);
    textSize(W/10);
    text('Paused', W/2, H/2);
    
    if(isKeyTyped('p')) {
        scene = 'Game';
        
    }
    
}

// Main loop controller
function runProgram(FPS) {
    var scenes = {
        WorldGen: WorldGen,
        Game: Game,
        Pause: Pause
        
    };
    
    if(imgIndex < imgKeys.length) {
        Load();
        
    } else {
        scenes[scene]();
        
    }
    
    if(scene === 'Game' && devMode) {
        pushStyle();
            
            textAlign(LEFT, TOP);
            
            fill(255);
            textSize(W/40);
            text('FPS: ' + FPS + '\n\nPlayer x: ' + ~~(player.x / blockSize) + ' | ' + ~~player.x + '\nPlayer y: ' + ~~((player.y + blockSize * 2) / blockSize) + ' | ' + ~~player.y + '\n\nBlocks Vert: ' + blocks.length + '\nBlocks Horz: ' + blocks[blocks.length - 1].length + '\nTotal Block Count: ' + (blocks.length * blocks[blocks.length - 1].length) + '\n\nCursor x: ' + ~~(mouse.x / blockSize) + '\nCursor y: ' + ~~(mouse.y / blockSize) + '\n\nSlimes: ' + slimes.length + ' | Drops: ' + drops.length + '\nLights Emitting: ' + emittingLights.length + '\nFlashlight (F): ' + (player.flashlightOn ? 'ON' : 'OFF'), W / 40, 72);
            
            textAlign(RIGHT, TOP);
            
            text('Current Hotbar Item: ' + (curItem + 1) + '\nCurrent Item: ' + player.curItem.name + '\nCurrent Item Type: ' + player.curItem.type + '\nCurrent Item Tool Type: ' + player.curItem.toolType + '\nCurrent Item Power: ' + player.curItem.power + '\nCurrent Item Damage: ' + player.curItem.damage + '\nCurrent Item Speed: ' + player.curItem.speed + '\nCurrent Item Protection: ' + player.getProtection() + '\nIs Current Item Wall: ' + player.curItem.isWall + '\nCurrent Item Health Regeneration: ' + player.curItem.regain, W - W/40, 20);
            
        popStyle();
    }
    
    typed = false;
    
    isMouseClicked[LEFT] = false;
    isMouseClicked[RIGHT] = false;
    
}

draw = function() {
    try {
        runProgram(~~this.__frameRate);
        
    } catch(err) {
        background(25);
        
        fill(255);
        textSize(H / 2.5);
        text('!', W/2, H / 3);
        
        textSize(W / 20);
        text('We have encountered an error!', W/2, H / 1.75);
        
        textSize(1000 / (err.toString().length));
        text(err, W/2, H / 1.5);
        
    }
    
};

//]