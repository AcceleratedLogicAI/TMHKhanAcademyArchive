


/** upgrade list
 * 
 * wallet 200, 500, 999 if hearts[1] [0, 16, 36]
 * key ring 6, 10, 20 if hearts[1] [0, 16, 20]
 * 
 * quiver 10, 20, 35, 50 // if arrows[2]
 * bomb bag 10, 20, 35, 50 // if bombs[2]
 * 
 * attack 0, 1, 2 if hearts[1] [0, 24, 40]
 * defense 0, 1, 2 if hearts[1] [0, 32, 48]
 * shield 0, 1, 2, 3? if hearts[1] [0, 16, 32, 44]
 * 
 * items list in dungeons
 * 
 * 0 wooden boomerang - kills red moblin instead of damage
 * 1 candle - burn bush for random prize usually good
 * 1 faerie bottle - num of bottles ++
 * 2 bomb - kills dodongo instead of damage
 * 
 * 3 blue boomerang - kills blue moblin instead of damage
 * 4 bow - kills pol monsters instead of taking damage
 * 5 Letter 
 * 5 Bottle 2
 * 
 * 6 master key - gives unlimited keys
 * 7 Bottle 3
 * 8 whistle - kills eye type monster instead of damage
 * 8 Bottle 4
 * 
 * 
 * 
 * 4 bottle upgrades
 * bow hits target unlocking treasure
 * bomb opens wall revealing treasure
 * candle burns bush for treasure spot
 * 
 * 9 levels!
 * 
 * draw :
 * 
 * 
 * fix button harvest all
 * 
 * add button buy key
 * add button buy bombs
 * add button buy blue meds
 * add button buy red meds
 * 
 * 
 * spaces:

 * level 0
 * monsters
 * keese 1 dmg
 * stalfos 2 dmg
 * gel 1 dmg
 * goriya (boomerang monster) 2 dmg
 * 
 * big treasure requires key
 * wooden Boomerang
 * heart container
 * fae bottle
 * 
 * 
 * small treasure - all unlocked
 * rupees [1, 5, 20]
 * key
 
 * level 1
 * monsters
 * rope 3 dmg
 * moldorm 4 dmg
 * gel 1 dmg
 * goriya (boomerang monster) 2 dmg
 * 
 * big treasure requires key
 * candle
 * heart container
 * 
 * if item collected / heart container collected
 * big chest locked
 * rupees [20 50]
 * hearts [12, 16]
 * 
 * small treasure unlocked
 * rupees [1, 5, 20]
 * key
 * 
 * candle bush - candle
 * rupees [5, 20]
 * keys 2
 
 
 * level 2
 * monsters
 * rope 3 dmg
 * dodongo 4 dmg unless bombs
 * gel 1 dmg // small blob
 * zol 3 dmg // big blue blob
 * goriya (boomerang monster) 2 dmg
 * darknut 4 dmg // red knight
 * 
 * big treasure requires key
 * bomb bag
 * heart container
 * 
 * if item collected / heart container collected
 * big chest locked
 * rupees [20 50]
 * hearts [8, 12]
 * 
 * small treasure unlocked
 * rupees [1, 5, 20]
 * key
 * 
 * candle bush - candle
 * rupees [5, 20]
 * keys 2
 * 
 * bomb rock - bombs
 * rupees [10, 20, 40]
 * keys 3


 * level 3
 * monsters
 * rope 3 dmg
 * dodongo 4 dmg unless bombs
 * zol 3 dmg // big blue blob
 * blue goriya // if no blue boomerang 4 dmg
 * darknut 6 dmg // red knight
 * 
 * 
 * 
 * big treasure requires key
 * blue boomerang
 * heart container
 * 
 * if item collected / heart container collected
 * big chest locked
 * rupees [20 50]
 * hearts [8, 12]
 * 
 * small treasure unlocked
 * rupees [1, 5, 20]
 * key
 * 
 * candle bush - candle
 * rupees [5, 20]
 * keys 2
 * 
 * bomb rock - bombs
 * rupees [10, 20, 50]
 * keys 3





 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
**/




// ===== Scene Variables =====
var scenes = ["title", "level select", "farm", "gameCard", "resultsScratch", "resultsCard", "win"];
var currentScene = scenes[1];
var buttons = [];
var currentCard = null; // represents the current level card grid
var makeShape = function(x, y, arr) {
    beginShape();
    translate(x, y);
    for (var i = 0; i < arr.length; i++) {
        vertex(arr[i][0], arr[i][1]);
    }
    endShape(CLOSE);
};

// green blue red
// wooden white master

var plotSize = 40;
var spacing = 5;
var xGrass = 25;
var xLand = 360;
var yStart = 140;

// ===== Grass and Land Arrays =====
var grassPlots = [];
var landPlots = [];
var telegraphFunction = function(x, y) {
    this.x = x;
    this.y = y;
    this.w = 100;
    this.h = 60;
    this.messages = [];
};
telegraphFunction.prototype.addMessage = function(msg) {
    this.messages.push(msg);
    if (this.messages.length > 3) {
        this.messages.shift(); // keep only the last 3 messages
    }
};
telegraphFunction.prototype.run = function() {
    fill(20, 20, 20, 180);
    stroke(255);
    strokeWeight(1);
    rectMode(CORNER);
    rect(this.x, this.y, this.w, this.h, 6);
    
    fill(255);
    noStroke();
    textAlign(LEFT, TOP);
    textSize(10);
    for (var i = 0; i < this.messages.length; i++) {
        text(this.messages[i], this.x + 4, this.y + 4 + i * 18);
    }
};

var telegraph = new telegraphFunction(10, height - 70); // bottom-left corner


// ===== Utility Triangle =====
var superT = function(x, y, w, h, r) {
    pushMatrix();
    translate(x, y);
    rotate(r);
    beginShape();
    vertex(0, -h/2);
    vertex(-w/2, h/2);
    vertex(w/2, h/2);
    endShape(CLOSE);
    popMatrix();
};
var superR = function(x, y, w, h, r) {
    pushMatrix();
    translate(x, y);
    rotate(r);
    rect(0, 0, w, h);
    popMatrix();
};
var superA = function(x, y, w, h, start, stop, r) {
    pushMatrix();
    translate(x, y);
    rotate(r);
    arc(0, 0, w, h, start, stop);
    popMatrix();
};

// ===== Player =====
var player = {
    hearts: [12, 12],
    rupees: [25, 99],
    wallet: 0,
    attack: 0,
    shield: 0,
    numOfBottles: 0,
    medBottles: [0, 0, 0],
    faeBottle: false,
    defenseColors: [
        color(34, 212, 58),
        color(39, 214, 202),
        color(242, 39, 39)],
    boomerang: 0, // type obtained
    candle: 0,
    whistle: 0,
    highestLevelCompleted: 0,
    defense: 0,
    hasMasterKey: false,
    keys: [0, 3],
    arrows: [0, 10, true],
    bombs: [0, 10, true], // current max unlocked
    inventory: [],
    currentLevel: null,
};

// === Heart Drawing Helper ===
var drawHearts = function(x, y) {
    var current = player.hearts[0]; // quarters
    var max = player.hearts[1] / 4; // hearts
    var spacingX = 30;
    var spacingY = 33;
    var coverColor = player.defenseColors[player.defense];
    var heartsPerRow = 6;
    var hpr = heartsPerRow;
    
    pushMatrix();
    translate(x, y);
    textSize(40);
    textAlign(CENTER, CENTER);

    // Draw full red hearts
    for (var i = 0; i < max; i++) {
        var row = floor(i / 10);
        var col = i % 10;
        
        var row = floor(i / hpr);
        var col = i % hpr;
        
        var hx = col * spacingX;
        var hy = row * spacingY;
        fill(255, 0, 0);
        text("♥", hx, hy);
    }

    // Draw cover rectangles for *missing* heart quarters
    fill(coverColor);
    var missing = player.hearts[1] - current;
    for (var i = 0; i < missing; i++) {
        var heartIndex = floor((player.hearts[1] - 1 - i) / 4);
        var quarter = (player.hearts[1] - 1 - i) % 4;
        var row = floor(heartIndex / hpr);
        var col = heartIndex % hpr;
        var hx = 6 + col * spacingX;
        var hy = 9 + row * spacingY;

        pushMatrix();
        translate(hx, hy);
        if (quarter === 0) { // top-left
            rect(-10, -12, 14, 14);
        } else if (quarter === 1) { // top-right
            rect(2, -12, 14, 14);
        } else if (quarter === 2) { // bottom-left
            rect(-10, 0, 14, 14);
        } else if (quarter === 3) { // bottom-right
            rect(2, 0, 14, 14);
        }
        popMatrix();
    }

    popMatrix();
};

var drawWoodenSword = function() {
    rectMode(CENTER);
    fill(181, 101, 4);
    rect(0, -4, 4, 26);
    superT(0, -19, 4, 4, 0);
    fill(15, 140, 38);
    rect(0, 10, 18, 2);
    rect(0, 16, 4, 12);
    rect(-8, 12, 2, 2);
    rect(8, 12, 2, 2);
    fill(255, 247, 0);
    rect(0, 13, 4, 2);
    rect(0, 20, 4, 2);
    
};
var drawWhiteSword = function() {
    rectMode(CENTER);
    fill(191, 191, 191);
    rect(0, -4, 4, 26);
    superT(0, -19, 4, 4, 0);
    fill(74, 86, 217);
    rect(0, 10, 18, 2);
    rect(0, 16, 4, 12);
    rect(-8, 12, 2, 2);
    rect(8, 12, 2, 2);
    fill(214, 214, 214);
    rect(0, 13, 4, 2);
    rect(0, 20, 4, 2);
};
var drawMasterSword = function() {
    rectMode(CENTER);
    fill(191, 191, 191);
    rect(0, -4, 6, 26);
    superT(0, -20, 6, 6, 0);
    superT(4, 5, 8, 6, 90);
    superT(-4, 5, 8, 6, -90);
    
    
    fill(171, 171, 171);
    rect(0, -4, 4, 26);
    superT(0, -19, 4, 4, 0);
    superT(4, 5, 4, 4, 90);
    superT(-4, 5, 4, 4, -90);
    
    
    fill(14, 99, 179);
    rect(0, 11, 6, 4);
    superT(0, 16, 6, 6, 180);
    
    
    superT(0, 19, 4, 4, 0);
    superT(0, 23, 4, 4, 180);
    rect(0, 18, 2, 4);
    
    superR(-3, 13, 2, 6, 20);
    superR(3, 13, 2, 6, -20);
    
    superR(-7, 13, 2, 8, -60);
    superR(7, 13, 2, 6, 60);
    fill(115, 79, 8);
    superR(0, 18, 2, 4, 0);
    fill(237, 233, 0);
    superT(0, 10, 4, 3);
    
};

var drawTunic = function() {
    rectMode(CENTER);
    fill(player.defenseColors[player.defense]);
    rect(0, 0, 20, 30);
    
    fill(224, 198, 132);
    superT(0, -9, 9, 12, 180);
    
    
    fill(166, 119, 25);
    rect(0, 7, 20, 4);
    superR(1, -3, 4, 25, 36);
    rect(8, -13, 4, 4);
    
    
    fill(122, 84, 15);
    rect(0, 7, 20, 1);
    superR(1, -4, 1, 28, 36);
    
    
    fill(player.defenseColors[player.defense]);
    rect(-5, 7, 2, 4);
    rect(5, 7, 2, 4);
    fill(0, 0, 0, 120);
    rect(-5, 7, 2, 4);
    rect(5, 7, 2, 4);
    
    
    
    noFill();
    stroke(255, 221, 0);
    rect(0, 7, 6, 4);
    noStroke();
    fill(255, 221, 0);
    rect(2, 7, 2, 1);
    
    
};

var drawWoodenShield = function() {
    fill(163, 163, 163);
    ellipse(0, 0, 30, 30);
    fill(105, 105, 105);
    for (var i = 0; i < 8; i++) {
        pushMatrix();
        translate(0, 0);
        rotate(0 + i * 45);
        ellipse(13, 0, 2, 2);
        popMatrix();
    }
    fill(232, 142, 16);
    ellipse(0, 0, 23, 23);
    fill(171, 124, 15);
    rect(-10, 0, 1, 13, 5);
    rect(-6, 0, 1, 19);
    rect(-2, 0, 1, 22);
    
    rect(2, 0, 1, 22);
    rect(6, 0, 1, 19);
    rect(9, 0, 1, 10, 5);
};
var drawIronShield = function() {
    fill(199, 199, 199);
    rect(0, -2, 30, 20);
    arc(0, 8, 30, 25, 0, 180);
    
    
    fill(148, 101, 40);
    rect(0, -1, 24, 15);
    arc(0, 7, 24, 20, 0, 180);
    
    fill(242, 255, 0);
    superT(0, -4, 4, 4, 0);
    superT(-2, 0, 4, 4, 0);
    superT(2, 0, 4, 4, 0);
    
    fill(219, 219, 219);
    superA(-8, -4, 7, 5, 0, 180, 118);
    superA(8, -4, 7, 5, 0, 180, -118);
    
    superA(-6, -1, 5, 3, 0, 180, 118);
    superA(6, -1, 5, 3, 0, 180, -118);
    
    rect(0, 9, 6, 4);
    superT(0, 6, 6, 2, 0);
    superT(0, 12, 6, 2, 180);
    
    ellipse(-3, 5, 2, 2);
    ellipse(-5, 8, 2, 2);
    ellipse(3, 5, 2, 2);
    ellipse(5, 8, 2, 2);
    
    fill(112, 112, 112);
    var spots = [[-13, -10], [-7, -10], [7, -10], [0, -10], [13, -10], [-13.5, -3], [13.5, 4], [-13, 11], [13.5, -3], [-13.5, 4], [13, 11], [-8, 16], [8, 16], [0, 19]];
    for (var i = 0; i < spots.length; i++) {
        
        ellipse(spots[i][0], spots[i][1], 2, 2);
    }
    
    
    
    
    fill(255, 0, 0);
    //ellipse(0, 0, 2, 2);
};
var drawMasterShield = function() {
    fill(163, 163, 163);
    arc(0, -9, 30, 53, 0, 180);
    superT(0, 18, 12, 5, 180);
    superT(0, -13, 30, 8, 0);
    
    fill(0, 180, 240);
    arc(0, -8, 24, 46, 0, 180);
    superT(0, 16, 9, 5, 180);
    superT(0, -11, 24, 6, 0);
    
    fill(163, 163, 163); // heading stuff
    ellipse(0, -12, 8, 8);
    
    fill(82, 82, 82);
    superT(-2, -12, 2, 4, 145);
    superT(2, -12, 2, 4, -145);
    superT(0, -13, 3, 5, 180);
    
    fill(255);
    for (var i = 0; i < 7; i++) {
        var s = 1;
        if (i === 0) {s = 2;}
        var l = 0;
        if (i === 6) {l = 2;}
        superR(5 + i, -8 + i % 2 + l, s, s, 45);
        
        superR(-5 - i, -8 + i % 2 + l, s, s, 45);
    }
    
    
    
    
    
    
    fill(255, 238, 0); // triforce
    superT(0, -6, 4, 4, 0);
    superT(-2, -2, 4, 4, 0);
    superT(2, -2, 4, 4, 0);
    
    
    
    
    fill(255, 0, 0); // red stuff
    superR(0, 4, 2, 2, 45);
    
    superR(0, 10, 4, 4, 45);
    superR(0, 14, 2, 2, 45);
    
    
    
    noFill();
    strokeWeight(1);
    stroke(255, 0, 0);
    superA(2, 4, 4, 6, -90, 90);
    superA(-2, 4, 4, 6, 90, 270);
    
    
    
    
    
    
    var spots = [
        [[-4, 2], [-9, 2], [-8, 3], [-5, 2]], 
        [[-4, 5], [-8, 6], [-7, 7], [-5, 5]], 
        [[-4, 7], [-6, 10], [-5, 11], [-4, 7]]
    ];
    
    for (var inverse = 1; inverse < 3; inverse++) {
        var inverseAmount = 1;
        if (inverse === 2) {inverseAmount = -1;}
    for (var i = 0; i < spots.length; i++) {
        var temp = spots[i];
        beginShape();
        for (var j = 0; j < temp.length; j++) {
            var t = temp[j];
            vertex(t[0] * inverseAmount, t[1]);
        }
        endShape();
    }
    }
    
    
};


var drawShield = function(x, y) {
    rectMode(CENTER);
    stroke(255);
    pushMatrix();
    translate(x, y);
    fill(0, 0, 0);
    rect(0, 0, 50, 50, 5);
    noStroke();
    fill(0, 0, 0);
    textAlign(CENTER, CENTER);
    textSize(14);
    switch(player.shield) {
        case 0 : break;
        case 1 : drawWoodenShield(); break;
        case 2 : drawIronShield(); break;
        case 3 : drawMasterShield(); break;
    }
    
    fill(0, 0, 0);
    text("Shield", 0, -34);
    popMatrix();
};


// === Sword Drawing Helper ===
var drawSword = function(x, y) {
    stroke(255);
    pushMatrix();
    translate(x, y);
    fill(0, 0, 0);
    rect(0, 0, 50, 50, 5);
    noStroke();
    fill(0, 0, 0);
    textAlign(CENTER, CENTER);
    textSize(14);
    switch(player.attack) {
        case 0 : drawWoodenSword(); break;
        case 1 : drawWhiteSword(); break;
        case 2 : drawMasterSword(); break;
    }
    
    fill(0, 0, 0);
    text("Sword", 0, -34);
    popMatrix();
    
};

// === Armor Drawing Helper ===
var drawArmor = function(x, y, level) {
    stroke(255);
    pushMatrix();
    translate(x, y);
    fill(0, 0, 0);
    rect(0, 0, 50, 50, 5);
    noStroke();
    fill(0, 0, 0);
    textAlign(CENTER, CENTER);
    textSize(14);
    drawTunic();
    fill(0, 0, 0);
    text("Armor", 0, -34);
    popMatrix();
    
    
};


// Define base colors by ID: 0 = green, 1 = blue, 2 = red
var rupeeColors = [
    color(0, 255, 60),   // green
    color(0, 150, 255),  // blue
    color(255, 50, 50)   // red
];

var drawRupee = function(x, y) {
    noStroke();
    pushMatrix();
    translate(x, y);
    scale(0.75);
    
    var baseColor = rupeeColors[player.wallet];
    
    var t0 = [8, 13, 6];
    fill(baseColor);
    makeShape(0, 0, [
        [0, -t0[1]],
        [t0[0], -t0[2]],
        [t0[0], t0[2]],
        [0, t0[1]],
        [-t0[0], t0[2]],
        [-t0[0], -t0[2]]
    ]);
    
    // Dark top-left
    fill(0, 0, 0, 60);
    var t1 = [8, 13, 6];
    var t2 = [6, 11, 6];
    makeShape(0, 0, [
        [0, -t1[1]], 
        [0, -t2[1]], 
        [-t2[0], -t2[2]], 
        [-t1[0], -t2[2]]
    ]);
    
    // Dark top-right
    fill(0, 0, 0, 60);
    makeShape(0, 0, [
        [0, -t1[1]], 
        [0, -t2[1]], 
        [t2[0], -t2[2]], 
        [t1[0], -t2[2]]
    ]);
    
    // Central highlights (vertical sides)
    fill(0, 0, 0, 40);
    rect(-7, 0, 2, 12);  // left stripe
    rect(7, 0, 2, 12);   // right stripe
    
    // Dark bottom-left
    fill(0, 0, 0, 60);
    makeShape(0, 0, [
        [0, t1[1]], 
        [0, t2[1]], 
        [-t2[0], t2[2]], 
        [-t1[0], t2[2]]
    ]);
    
    // Dark bottom-right
    fill(0, 0, 0, 90);
    makeShape(0, 0, [
        [0, t1[1]], 
        [0, t2[1]], 
        [t2[0], t2[2]], 
        [t1[0], t2[2]]
    ]);
    
    popMatrix();
};
var drawBoomerang = function(x, y) {
    noStroke();
    pushMatrix();
    translate(x, y);
    strokeWeight(4);
    if (player.boomerang === 0) {
        noStroke();
    } else if (player.boomerang === 1) {
        stroke(204, 150, 43);
    } else if (player.boomerang === 2) {
        stroke(45, 146, 204);
    }
    arc(-3, 0, 9, 17, -90, 89);
    strokeWeight(1);
    noStroke();
    popMatrix();
};
var redCandle = function() {
    fill(255);
    rect(0, 2, 2, 8);
    
    fill(255, 255, 0);
    rect(0, 6, 6, 1);
    rect(0, 7, 4, 1);
    rect(2, 4, 1, 4);
    
    fill(224, 16, 16);
    rect(0, -3, 2, 1);
    rect(0, -4, 4, 1);
    rect(0, -5, 4, 1);
    rect(0, -6, 4, 1);
    rect(0, -7, 2, 1);
    rect(0, -8, 1, 1);
    
    fill(255, 51, 51);
    rect(0, -4, 2, 1);
    rect(0, -5, 1, 1);
    rect(-1, -6, 1, 1);
};
var blueCandle = function() {
    fill(255);
    rect(0, 2, 2, 8);
    
    fill(0, 191, 255);
    rect(0, 6, 6, 1);
    rect(0, 7, 4, 1);
    rect(2, 4, 1, 4);
    
    fill(0, 47, 255);
    rect(0, -3, 2, 1);
    rect(0, -4, 4, 1);
    rect(0, -5, 4, 1);
    rect(0, -6, 4, 1);
    rect(0, -7, 2, 1);
    rect(0, -8, 1, 1);
    
    fill(0, 191, 255);
    rect(0, -4, 2, 1);
    rect(0, -5, 1, 1);
    rect(-1, -6, 1, 1);
};
var drawCandle = function(x, y) {
    noStroke();
    pushMatrix();
    translate(x, y);
    if (player.candle === 1) {
        blueCandle();
    } else if (player.candle === 2) {
        redCandle();
    }
    strokeWeight(1);
    noStroke();
    popMatrix();
    
    
};
var drawWhistle = function(x, y) {
    noStroke();
    pushMatrix();
    translate(x, y);
    if (player.whistle === 1) {
        fill(255, 145, 0);
        rect(0, -2, 3, 12);
        rect(0, 4, 1, 1);
        rect(0, 6, 3, 3);
        
        fill(255, 26, 0);
        rect(0, -9, 3, 1);
        
        
        fill(0, 0, 0);
        rect(0, 6, 1, 1);
        for (var i = 0; i < 5; i++) {
            rect(0, -7 + i * 2, 1, 1);
        }
    }
    strokeWeight(1);
    noStroke();
    popMatrix();
    
    
};
var drawKey = function(x, y) {
    
    noStroke();
    pushMatrix();
    translate(x, y);
    fill(230, 255, 0);
    rect(0, 2, 2, 10);
    rect(-2, 2, 2, 1);
    rect(-2, 6, 2, 2);
    
    rect(0, -4, 8, 1);
    
    noFill();
    stroke(230, 255, 0);
    arc(0, -4, 7, 6, 180, 360);
    popMatrix();
    
    
};
var drawMasterKey = function(x, y) {
    noStroke();
    pushMatrix();
    translate(x, y);
    
    fill(230, 255, 0);
    
    ellipse(0, -4, 8, 8);
    rect(0, 3, 2, 8);
    rect(1, 3, 1, 1);
    rect(2, 6, 2, 1);
    
    
    arc(3, -7, 4, 6, -90, 90);
    arc(-3, -7, 4, 6, 90, 270);
    
    fill(255, 0, 0);
    ellipse(1, -4, 1, 2);
    ellipse(-1, -4, 1, 2);
    popMatrix();
};
var drawBomb = function(x, y) {
    noStroke();
    pushMatrix();
    translate(x, y);
    fill(0, 115, 255);
    
    ellipse(0, 0, 10, 10);
    
    fill(181, 181, 181);
    ellipse(0, -3.5, 4, 2);
    noFill();
    stroke(237, 184, 104);
    arc(2, -4, 4, 6, -180, -90);
    
    noStroke();
    popMatrix();
};
var drawWoodenArrow = function() {
    fill(237, 182, 31);
    rect(-5, 0, 2, 12);
    fill(153, 117, 9);
    superT(-5, -7, 4, 3);
    fill(148, 130, 13);
    beginShape();
    vertex(-4, 0);
    vertex(-2, 3);
    vertex(-2, 7);
    vertex(-4, 5);
    endShape();
    
    beginShape();
    vertex(-6, 0);
    vertex(-8, 3);
    vertex(-8, 7);
    vertex(-6, 5);
    endShape();
};
var drawIronArrow = function() {
    fill(207, 207, 207);
    rect(-5, 0, 2, 12);
    fill(156, 156, 156);
    superT(-5, -7, 4, 3);
    fill(209, 186, 35);
    beginShape();
    vertex(-4, 0);
    vertex(-2, 3);
    vertex(-2, 7);
    vertex(-4, 5);
    endShape();
    
    beginShape();
    vertex(-6, 0);
    vertex(-8, 3);
    vertex(-8, 7);
    vertex(-6, 5);
    endShape();
};
var drawLightArrow = function() {
    fill(212, 222, 22);
    rect(-5, 0, 2, 12);
    fill(255, 255, 38);
    superT(-5, -7, 4, 3);
    fill(219, 196, 48);
    beginShape();
    vertex(-4, 0);
    vertex(-2, 3);
    vertex(-2, 7);
    vertex(-4, 5);
    endShape();
    
    beginShape();
    vertex(-6, 0);
    vertex(-8, 3);
    vertex(-8, 7);
    vertex(-6, 5);
    endShape();
};
var drawBow = function(x, y) {
    noStroke();
    pushMatrix();
    translate(x, y);
    noFill();
    stroke(0, 115, 255);
    arc(2, 0, 9, 15, -90, 90);
    noStroke();
    fill(255, 255, 255);
    rect(2, 0, 2, 16);
    // quiver 10, 20, 35, 50
    if (player.arrows[1] === 10) {
        drawWoodenArrow();
    } else if (player.arrows[1] === 20) {
        drawIronArrow();
    } else if (player.arrows[1] === 35) {
        drawLightArrow();
    } else if (player.arrows[1] === 50) {
        drawLightArrow();
    }
    noStroke();
    popMatrix();
};

var drawFairyBottle = function() {
    fill(178, 255, 182);
    rect(0, 8, 16, 1);
    rect(0, 9, 12, 1);
    
    rect(-7, 7, 2, 1);
    rect(7, 7, 2, 1);
    rect(7, 3, 1, 8);
    rect(-8, 3, 1, 8);
    
    for (var i = 0; i < 5; i++) {
        rect(7 - i, -2 - i, 2, 1);
        rect(-7 + i, -2 - i, 2, 1);
    }
    
    rect(2, -8, 1, 4);
    rect(-3, -8, 1, 4);
    rect(0, -10, 4, 1);
    
    
    
};
var drawEmptyBottle = function(removeStopper) {
    fill(255, 255, 255);
    rect(0, 8, 16, 1);
    rect(0, 9, 12, 1);
    
    rect(-7, 7, 2, 1);
    rect(7, 7, 2, 1);
    rect(7, 3, 1, 8);
    rect(-8, 3, 1, 8);
    
    for (var i = 0; i < 5; i++) {
        rect(7 - i, -2 - i, 2, 1);
        rect(-7 + i, -2 - i, 2, 1);
    }
    
    rect(2, -8, 1, 4);
    rect(-3, -8, 1, 4);
    rect(0, -10, 4, 1);
    
    // stopper
    if (!removeStopper) {
        fill(255, 191, 0);
        for (var i = 0; i < 4; i++) {
            rect(0, -9 + i, 2, 1);
        }
        rect(0, -11, 6, 1);
        fill(201, 146, 18);
        rect(0, -12, 8, 2);
    }
    
};
var drawRedMedicine = function() {
    drawEmptyBottle();
    
    fill(184, 6, 6);
    rect(0, 7, 12, 1);
    rect(0, 3, 14, 8);
    
    fill(255, 0, 0);
    rect(-3, 6, 1, 1);
    rect(3, 2, 1, 1);
    rect(-5, 1, 1, 1);
    rect(-1, 3, 1, 1);
};
var drawBlueMedicine = function() {
    drawEmptyBottle();
    
    fill(38, 0, 255);
    rect(0, 7, 12, 1);
    rect(0, 3, 14, 8);
    
    fill(0, 230, 255);
    rect(-3, 6, 1, 1);
    rect(3, 2, 1, 1);
    rect(-5, 1, 1, 1);
    rect(-1, 3, 1, 1);
    
};
var faerie = function() {
    this.x = 5;
    this.y = 0;
    this.x2 = 5;
    this.y2 = 0;
    this.speed = 0.2;
    
    this.limitX = [-5, 5];
    this.limitY = [0, 7];
    
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(255, 255, 0, 120);
        ellipse(0, -1, 6, 8);
        
        
        fill(255, 255, 255);
        ellipse(-1, -1.5, 2, 1 + sin(frameCount * 40) * 0.5);
        ellipse(1, -1.5, 2, 1 + sin(frameCount * 40) * 0.5);
        
        fill(255, 148, 148);
        ellipse(0, 0, 2, 2);
        
        popMatrix();
    };
    this.update = function() {
        if (this.x > this.x2) {
            this.x -= this.speed;
        } else if (this.x < this.x2) {
            this.x += this.speed;
            if (this.x > this.x2) {
                this.x = this.x2;
            }
        } else if (this.x === this.x2) {
            var t = this.limitX;
            this.x2 = floor(random(t[0], t[1]));
        }
        
        
        if (this.y > this.y2) {
            this.y -= this.speed;
        } else if (this.y < this.y2) {
            this.y += this.speed;
            if (this.y > this.y2) {
                this.y = this.y2;
            }
        } else if (this.y === this.y2) {
            var t = this.limitY;
            this.y2 = floor(random(t[0], t[1]));
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var navi = new faerie();

var drawFaerieBottle = function() {
    fill(25, 110, 31);
    rect(0, 0, 30, 30);
    
    fill(41, 217, 64);
    rect(0, 7, 15, 5); // soft grass
    
    fill(212, 148, 21);
    rect(4, 3, 2, 10);
    rect(2, 1, 4, 2); // twig
    
    fill(24, 158, 39);
    rect(4, 5, 4, 5); // leaf 
    
    drawFairyBottle();
    navi.run();
};

var drawBottle0 = function(x, y) {
    pushMatrix();
    translate(x, y);
    fill(11, 194, 39);
    rect(0, 0, 30, 30);
    if (player.faeBottle === 0) {
        drawEmptyBottle();
    } else if (player.faeBottle === 1) {
        drawFaerieBottle();
    }
    popMatrix();
};
var drawBottle1 = function(x, y) {
    pushMatrix();
    translate(x, y);
    fill(11, 194, 39);
    rect(0, 0, 30, 30);
    if (player.medBottles[0] === 0) {
        drawEmptyBottle();
    } else if (player.medBottles[0] === 1) {
        drawRedMedicine();
    } else if (player.medBottles[0] === 2) {
        drawBlueMedicine();
    }
    popMatrix();
};
var drawBottle2 = function(x, y) {
    pushMatrix();
    translate(x, y);
    fill(11, 194, 39);
    rect(0, 0, 30, 30);
    
    if (player.medBottles[1] === 0) {
        drawEmptyBottle();
    } else if (player.medBottles[1] === 1) {
        drawRedMedicine();
    } else if (player.medBottles[1] === 2) {
        drawBlueMedicine();
    }
    
    popMatrix();
};
var drawBottle3 = function(x, y) {
    pushMatrix();
    translate(x, y);
    fill(11, 194, 39);
    rect(0, 0, 30, 30);
    
    if (player.medBottles[2] === 0) {
        drawEmptyBottle();
    } else if (player.medBottles[2] === 1) {
        drawRedMedicine();
    } else if (player.medBottles[2] === 2) {
        drawBlueMedicine();
    }
    
    popMatrix();
    
    
    
    
    
};



var drawBottles = function(x, y) {
    pushMatrix();
    translate(x, y);
    fill(8, 107, 26);
    rect(0, 0, 70, 70);
    
    if (player.numOfBottles > 0) {
        drawBottle0(-18, -18);
    }
    if (player.numOfBottles > 1) {
        drawBottle1(18, -18);
    }
    if (player.numOfBottles > 2) {
        drawBottle2(-18, 18);
    }
    if (player.numOfBottles > 3) {
        drawBottle3(18, 18);
    }
    
    popMatrix();
};



// === Info Bar Drawing ===
var drawPlayerInfoBar = function() {
    
    var barX = width / 2;
    var barY = 45;
    var barW = width - 15;
    var barH = 80;

    // Background shifts by defense level
    fill(player.defenseColors[player.defense]);
    stroke(255);
    strokeWeight(2);
    rectMode(CENTER);
    rect(barX, barY, barW, barH, 10);

    // Stat text
    fill(0);
    textAlign(LEFT, CENTER);
    textSize(14);
    var xStart = 33;
    var yMid = barY;
    
    // Draw rupees, keys, etc.
    fill(0);
    rect(xStart + 45, yMid + -25, 135, 24, 5);
    rect(xStart + 45, yMid + 13, 135, 45, 5);
    fill(255);
    
    if (player.hasMasterKey) {
        drawMasterKey(20, 73);
        fill(255);
        text(": " + "M /" + " M", xStart + -3, yMid + 26);
    } else {
        drawKey(20, 73);
        fill(255);
        text(": " + player.keys[0] + " /" + player.keys[1], xStart + -3, yMid + 26);
    }
    
    text("Rupees: " + player.rupees[0] + " /" + player.rupees[1], xStart + 5, yMid + -25);
    if (player.arrows[2]) {
        drawBow(25, 50);
        fill(255);
        text(": " + player.arrows[0] + " /" + player.arrows[1], xStart + -3, yMid + 5);
    }
    if (player.bombs[2]) {
        drawBomb(95, 50);
        
        fill(255);
        text(": " + player.bombs[0] + " /" + player.bombs[1], xStart + 70, yMid + 5);
    }
    
    // Sword + Armor
    drawSword(410, yMid + 7, player.attack);
    drawArmor(465, yMid + 7, player.defense);
    
    // Hearts
    drawHearts(xStart + 130, yMid + -18, player.hearts[0], player.hearts[1]);
    
    drawShield(355, 52);
    drawRupee(20, 20);
    drawBoomerang(83, 70);
    drawCandle(107, 70);
    drawWhistle(131, 70);
    
    drawBottles(550, 45);
};



var goToLevelSelect = function() {
    currentScene = "level select";
};

var healPlayer = function() {
    if (player.rupees[0] >= 5 && player.hearts[0] < player.hearts[1]) {
        player.rupees[0] -= 5;
        player.hearts[0] = min(player.hearts[0] + 4, player.hearts[1]); // heals 1 full heart (4 quarters)
    }
};




// Grid space prototype for all interactive level tiles
var gridSpace = function(arr) {
    this.w = 20;
    this.flipped = [false, 1];
    var spacing = this.w + 2;
    this.x = 30 + arr[0] * spacing;
    this.y = 30 + arr[1] * spacing;

    this.types = ["HeartContainer", "Special Item", "Big Chest", "Small Chest", "Monster", "Empty"];
    this.type = 5;
    this.spaceClicks = 0;

    this.mouseIn = function() {
        return (mouseX > this.x - this.w/2 && mouseX < this.x + this.w/2 &&
                mouseY > this.y - this.w/2 && mouseY < this.y + this.w/2);
    };

    this.type0Click = function() {
        if (this.spaceClicks === 0) {
            player.hearts[1] += 4;
            telegraph.addMessage("You found a Heart Container!");
            this.spaceClicks = 1;
        }
    };

    this.type1Click = function() {
        if (this.spaceClicks === 0) {
            player.inventory.push("bow");
            telegraph.addMessage("You got the bow!");
            this.spaceClicks = 1;
        }
    };

    this.type2Click = function() {
        if (this.spaceClicks === 0) {
            this.spaceClicks = 1;
            telegraph.addMessage("A big chest! Use a key to open it.");
        } else if (this.spaceClicks === 1) {
            if (player.keys[0] > 0) {
                player.keys[0]--;
                player.rupees[0] += 150;
                player.hearts[1] = min(player.hearts[1] + 4, player.hearts[0]);
                player.keys[0] += floor(random(1, 3));
                telegraph.addMessage("Big chest opened! Rupees, keys, and healing!");
                this.spaceClicks = 2;
            } else {
                telegraph.addMessage("You are out of keys.");
            }
        }
    };

    this.type3Click = function() {
        if (this.spaceClicks === 0) {
            var rupeeGain = [1, 5, 10, 20][floor(random(4))];
            player.rupees[0] += rupeeGain;
            telegraph.addMessage("Found a small chest with " + rupeeGain + " rupees!");
            this.spaceClicks = 1;
        }
    };

    this.type4Click = function() {
        if (this.spaceClicks === 0) {
            var damage = 2;
            if (player.defense[0] === 1) { damage = 1; }
            if (player.defense[0] >= 2) { damage = 1; }
            if (this.types[this.type] === "pol" && player.inventory.indexOf("bow") !== -1) {
                damage = 0;
                telegraph.addMessage("The bow protected you from the pol!");
            } else {
                telegraph.addMessage("Monster attacks! You lose " + damage + " hearts.");
            }
            player.hearts[1] -= damage;
            if (player.hearts[1] <= 0) {
                player.rupees[0] = floor(player.rupees[0] / 2);
                telegraph.addMessage("You fainted! Back to the farm...");
                currentScene = "farm";
            }
            this.spaceClicks = 1;
        }
    };

    this.type5Click = function() {};

    this.onClick = function() {
        if (!this.flipped[0] && this.mouseIn()) {
            this.flipped[0] = true;
            this["type" + this.type + "Click"]();
        }
    };

    this.nonFlipped = function() {
        fill(138);
        rect(0, 0, this.w, this.w);
    };

    this.draw0Flipped = function() { fill(255, 0, 0); text("♥", 0, 0); };
    this.draw1Flipped = function() { fill(255, 255, 0); text("Bow", 0, 0); };
    this.draw2Flipped = function() { fill(200); text("Chest", 0, 0); };
    this.draw3Flipped = function() { fill(180); text("Small", 0, 0); };
    this.draw4Flipped = function() { fill(255, 50, 50); text("Enemy", 0, 0); };
    this.draw5Flipped = function() { fill(100); text("Empty", 0, 0); };

    this.hasFlippedDrawn = function() {
        this["draw" + this.type + "Flipped"]();
    };

    this.drawSpace = function() {
        if (!this.flipped[0]) {
            this.nonFlipped();
        } else {
            this.hasFlippedDrawn();
        }
    };

    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        scale(this.flipped[1], 1);
        textAlign(CENTER, CENTER);
        this.drawSpace();
        popMatrix();
    };

    this.update = function() {
        if (this.flipped[0]) {
            this.flipped[1] = lerp(this.flipped[1], 1, 0.1);
        }
    };

    this.run = function() {
        this.draw();
        this.update();
    };
};

var Level = function(index) {
    this.index = index;
    this.cost = 0;
    this.unlocked = (index === 0);
    this.heartContainerFound = false;
    this.uniqueItemRewarded = false;
    this.uniqueItem = "";
    this.gridLayout = [];
    this.grid = [];
    this.gridWidth = 6;
    this.gridHeight = 6;

    this.setSize = function(w, h) {
        this.gridWidth = w;
        this.gridHeight = h;
    };

    this.addHeartContainer = function() {
        if (!this.heartContainerFound) {
            var space = this.getRandomUsableSpace();
            if (space) {
                space.type = 0;
                telegraph.addMessage("A Heart Container has been hidden...");
            }
        }
    };

    this.addUniqueItem = function() {
        if (this.uniqueItem && !player.inventory.includes(this.uniqueItem) && !this.uniqueItemRewarded) {
            var space = this.getRandomUsableSpace();
            if (space) {
                space.type = 1;
                telegraph.addMessage("A special item has been placed...");
            }
        }
    };

    this.addBossSpaces = function() {
        for (var i = 0; i < 3; i++) {
            var space = this.getRandomUsableSpace();
            if (space) {
                space.type = 4;
            }
        }
        telegraph.addMessage("A Boss lurks in the level...");
    };

    this.addBigChests = function() {
        var count = max(1, floor(this.getAllUsableSpaces().length * 0.2));
        for (var i = 0; i < count; i++) {
            var space = this.getRandomUsableSpace();
            if (space) {
                space.type = 2;
            }
        }
    };

    this.addSmallChests = function() {
        var count = max(1, floor(this.getAllUsableSpaces().length * 0.25));
        for (var i = 0; i < count; i++) {
            var space = this.getRandomUsableSpace();
            if (space) {
                space.type = 3;
            }
        }
    };

    this.addMonsters = function() {
        var pols = (this.uniqueItem === "bow");
        while (true) {
            var space = this.getRandomUsableSpace();
            if (!space) { break; }
            space.type = (pols && random() < 0.2) ? 6 : 4; // pol = 6
        }
    };

    this.getAllUsableSpaces = function() {
        var list = [];
        for (var r = 0; r < this.grid.length; r++) {
            for (var c = 0; c < this.grid[r].length; c++) {
                if (this.gridLayout[r][c] === 1 && this.grid[r][c].type === 5) {
                    list.push(this.grid[r][c]);
                }
            }
        }
        return list;
    };

    this.getRandomUsableSpace = function() {
        var list = this.getAllUsableSpaces();
        if (list.length === 0) { return null; }
        return list.splice(floor(random(list.length)), 1)[0];
    };

    this.buildGrid = function() {
        this.grid = [];
        for (var r = 0; r < this.gridLayout.length; r++) {
            var row = [];
            for (var c = 0; c < this.gridLayout[r].length; c++) {
                var space = new gridSpace([c, r]);
                row.push(space);
            }
            this.grid.push(row);
        }
    };

    this.makeLevel0 = function() {
        this.cost = 3;
        this.uniqueItem = "bow";
        this.setSize(6, 6);
        this.gridLayout = [
            [0, 1, 1, 0, 0, 0],
            [0, 0, 1, 0, 1, 1],
            [1, 1, 1, 1, 1, 0],
            [0, 1, 1, 1, 0, 0],
            [0, 0, 1, 0, 0, 0],
            [0, 1, 1, 1, 0, 0]
        ];
        this.buildGrid();
        this.addHeartContainer();
        this.addUniqueItem();
        this.addBossSpaces();
        this.addBigChests();
        this.addSmallChests();
        this.addMonsters();
    };
    
    this.makeLevel1 = function() {
        this.cost = 3;
        this.uniqueItem = "?";
        this.setSize(4, 8);
        this.gridLayout = [
            [0, 1, 1, 0],
            [0, 0, 1, 1],
            [0, 0, 1, 1],
            [0, 0, 1, 1],
            [0, 0, 1, 1],
            [0, 0, 1, 1],
            [1, 1, 1, 1],
            [0, 1, 1, 0]
        ];
        this.buildGrid();
        this.addHeartContainer();
        this.addUniqueItem();
        this.addBossSpaces();
        this.addBigChests();
        this.addSmallChests();
        this.addMonsters();
    };
    
    this.makeLevel2 = function() {
        this.cost = 3;
        this.uniqueItem = "?";
        this.setSize(5, 6);
        this.gridLayout = [
            [0, 1, 1, 0, 0],
            [0, 0, 1, 0, 1],
            [1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1],
            [1, 0, 1, 0, 0],
            [0, 0, 1, 1, 0]
        ];
        this.buildGrid();
        this.addHeartContainer();
        this.addUniqueItem();
        this.addBossSpaces();
        this.addBigChests();
        this.addSmallChests();
        this.addMonsters();
    };
    
    this.makeLevel3 = function() {
        this.cost = 3;
        this.uniqueItem = "?";
        this.setSize(4, 8);
        this.gridLayout = [
            [1, 1, 1, 1],
            [1, 1, 1, 1],
            [1, 1, 0, 0],
            [1, 1, 1, 0],
            [1, 0, 0, 0],
            [1, 1, 0, 0],
            [0, 1, 1, 0],
            [1, 1, 0, 0]
        ];
        this.buildGrid();
        this.addHeartContainer();
        this.addUniqueItem();
        this.addBossSpaces();
        this.addBigChests();
        this.addSmallChests();
        this.addMonsters();
    };
    
    this.makeLevel4 = function() {
        this.cost = 3;
        this.uniqueItem = "?";
        this.setSize(4, 8);
        this.gridLayout = [
            [0, 1, 1, 0],
            [1, 1, 1, 1],
            [1, 1, 1, 1],
            [1, 0, 0, 1],
            [0, 0, 1, 1],
            [0, 1, 1, 1],
            [1, 1, 1, 1],
            [0, 0, 1, 1]
        ];
        this.buildGrid();
        this.addHeartContainer();
        this.addUniqueItem();
        this.addBossSpaces();
        this.addBigChests();
        this.addSmallChests();
        this.addMonsters();
    };
    
    this.makeLevel5 = function() {
        this.cost = 3;
        this.uniqueItem = "?";
        this.setSize(6, 8);
        this.gridLayout = [
            [0, 1, 1, 1, 1, 0],
            [1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 1, 1],
            [1, 1, 1, 0, 1, 0],
            [1, 0, 0, 0, 0, 0],
            [1, 0, 0, 0, 0, 0],
            [1, 0, 1, 0, 0, 0],
            [1, 1, 1, 0, 0, 0]
        ];
        this.buildGrid();
        this.addHeartContainer();
        this.addUniqueItem();
        this.addBossSpaces();
        this.addBigChests();
        this.addSmallChests();
        this.addMonsters();
    };
    
    this.makeLevel6 = function() {
        this.cost = 3;
        this.uniqueItem = "?";
        this.setSize(6, 8);
        this.gridLayout = [
            [1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 0],
            [1, 1, 1, 1, 0, 0],
            [1, 1, 1, 0, 0, 0],
            [1, 1, 0, 0, 0, 0],
            [1, 1, 1, 1, 0, 0],
            [1, 1, 1, 1, 1, 1],
            [1, 1, 1, 0, 0, 0]
        ];
        this.buildGrid();
        this.addHeartContainer();
        this.addUniqueItem();
        this.addBossSpaces();
        this.addBigChests();
        this.addSmallChests();
        this.addMonsters();
    };
    
    this.makeLevel7 = function() {
        this.cost = 3;
        this.uniqueItem = "?";
        this.setSize(5, 8);
        this.gridLayout = [
            [0, 0, 0, 1, 0],
            [0, 0, 1, 1, 1],
            [0, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [1, 1, 1, 1, 0],
            [0, 1, 1, 1, 1],
            [0, 0, 0, 1, 0],
            [0, 1, 1, 1, 1],
        ];
        this.buildGrid();
        this.addHeartContainer();
        this.addUniqueItem();
        this.addBossSpaces();
        this.addBigChests();
        this.addSmallChests();
        this.addMonsters();
    };
    
    this.makeLevel8 = function() {
        this.cost = 3;
        this.uniqueItem = "?";
        this.setSize(8, 8);
        this.gridLayout = [
            [0, 1, 1, 1, 1, 1, 1, 0],
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1],
            [0, 1, 1, 1, 1, 1, 1, 0],
            [0, 1, 0, 1, 1, 0, 1, 0],
        ];
        this.buildGrid();
        this.addHeartContainer();
        this.addUniqueItem();
        this.addBossSpaces();
        this.addBigChests();
        this.addSmallChests();
        this.addMonsters();
    };
    

    this.geti = function() {
        if (this.index === 0) {
            this.makeLevel0();
        }
        // Add more levels as needed here later
    };

    this.draw = function() {
        for (var r = 0; r < this.grid.length; r++) {
            for (var c = 0; c < this.grid[r].length; c++) {
                this.grid[r][c].run();
            }
        }
    };
};

var levelControl = function() {
    this.levels = [];
    this.numberOfLevels = 3;

    // Create levels and initialize their data
    for (var i = 0; i < this.numberOfLevels; i++) {
        var lvl = new Level(i);
        lvl.geti(); // Build the level data and grid here
        this.levels.push(lvl);
    }

    this.currentLevelIndex = 0;
    this.currentLevel = this.levels[this.currentLevelIndex];

    // Switch to a level by index if player has enough rupees and level is unlocked
    this.enterLevel = function(index) {
        if (index < 0 || index >= this.levels.length) {
            telegraph.addMessage("Invalid level selection.");
            return false;
        }

        var lvl = this.levels[index];
        if (!lvl.unlocked) {
            telegraph.addMessage("Level " + (index + 1) + " is locked.");
            return false;
        }

        if (player.rupees[0] < lvl.cost) {
            telegraph.addMessage("Not enough rupees to enter Level " + (index + 1) + ".");
            return false;
        }

        player.rupees[0] -= lvl.cost;
        this.currentLevelIndex = index;
        this.currentLevel = lvl;

        telegraph.addMessage("Entering Level " + (index + 1) + ".");
        // You can reset or setup level-specific states here as needed

        return true;
    };

    // Draw the current level's grid and info
    this.run = function() {
        background(40, 40, 80);

        fill(255);
        textAlign(CENTER, TOP);
        textSize(20);
        text("Level " + (this.currentLevelIndex + 1), width / 2, 20);
        textSize(12);
        text("Cost: " + this.currentLevel.cost + " rupees", width / 2, 45);

        this.currentLevel.draw();
    };
};
levelControl.prototype.enterLevel = function(index) {
    var level = this.levels[index];
    if (!level.unlocked) {
        return false;
    }
    if (player.rupees[0] < level.cost) {
        return false;
    }
    player.rupees[0] -= level.cost;
    this.currentLevel = index;
    level.geti();          // Prepare level layout & data
    level.resetSpaces();   // Reset active spaces on grid
    return true;
};

var levelController = new levelControl();



// ===== Grass Function Object =====
var Grass = function(col, row) {
    this.col = col;
    this.row = row;
    this.growth = floor(random(1000, 3000));
    this.growthMax = 3000;
};
Grass.prototype.update = function() {
    if (this.growth < this.growthMax) {
        this.growth++;
    }
};
Grass.prototype.draw = function() {
    rectMode(CENTER);
    var centerX = xGrass + this.col * (plotSize + spacing) + plotSize / 2;
    var centerY = yStart + this.row * (plotSize + spacing) + plotSize / 2;
    var pct = constrain(this.growth / this.growthMax, 0, 1);
    
    
    fill(100, 70, 20);
    stroke(80);
    rect(centerX, centerY, plotSize, plotSize, 5);
    
    
    fill(34, 139, 34);
    if (pct === 1) {fill(0, 255, 55);}
    noStroke();
    rect(centerX, centerY + plotSize * (0.5 - pct / 2), plotSize, plotSize * pct, 5);
};
Grass.prototype.isHarvestable = function() {
    return this.growth >= this.growthMax;
};
Grass.prototype.cut = function() {
    this.growth = 0;
    player.rupees[0] = min(player.rupees[0] + 1, player.rupees[1]);
};



// ===== FarmPlot Function Object =====
var farmLandData = [
    { unlock: 5, plant: 1, harvest: 5 },
    { unlock: 20, plant: 5, harvest: 20 },
    { unlock: 50, plant: 10, harvest: 50 },
    { unlock: 100, plant: 20, harvest: 100 },
    { unlock: 200, plant: 40, harvest: 200 }
];
var FarmPlot = function(type, col, row) {
    this.type = type;
    this.col = col;
    this.row = row;
    this.unlocked = false;
    this.state = "empty";
    this.growth = 0;
    this.growthMax = 2000;
};
FarmPlot.prototype.isHarvestable = function() {
    return this.growth >= this.growthMax;
};
FarmPlot.prototype.cut = function(reward) {
    player.rupees[0] = min(player.rupees[0] + reward, player.rupees[1]);
        this.state = "empty";
        this.growth = 0;
};

FarmPlot.prototype.update = function() {
    if (this.state === "planted") {
        this.growth++;
        if (this.growth >= this.growthMax) {
            this.state = "ready";
        }
    }
};
FarmPlot.prototype.click = function() {
    if (!this.unlocked) {
        return;
    }
    
    if (this.state === "ready") {
        var reward = farmLandData[this.type].harvest;
        this.cut(reward);
    } else if (this.state === "empty") {
        var cost = farmLandData[this.type].plant;
        if (player.rupees[0] >= cost) {
            player.rupees[0] -= cost;
            this.state = "planted";
            this.growth = 0;
        }
    }
};
FarmPlot.prototype.draw = function() {
    rectMode(CENTER);
    var centerX = xLand + this.col * (plotSize + spacing) + plotSize / 2;
    var centerY = yStart + this.row * (plotSize + spacing) + plotSize / 2;

    if (!this.unlocked) {
        fill(60);
    } else if (this.state === "empty") {
        fill(170, 120, 90);
    } else if (this.state === "planted") {
        fill(150, 200, 100);
    } else if (this.state === "ready") {
        fill(0, 200, 50);
    }

    stroke(80);
    rect(centerX, centerY, plotSize, plotSize, 5);

    if (!this.unlocked) {
        fill(255);
        textSize(10);
        textAlign(CENTER, CENTER);
        text("💰" + farmLandData[this.type].unlock, centerX, centerY);
    }
};


for (var i = 0; i < 5; i++) {
    for (var j = 0; j < 5; j++) {
        grassPlots.push(new Grass(i, j));
        landPlots.push(new FarmPlot(i, i, j));
    }
}





// ===== Run Farm Logic =====
var runFarm = function() {
    for (var i = 0; i < grassPlots.length; i++) {
        grassPlots[i].update();
    }
    for (var i = 0; i < landPlots.length; i++) {
        landPlots[i].update();
    }
};

// ====== Button Drawer ======
var drawButtons = function() {
    for (var i = 0; i < buttons.length; i++) {
        var btn = buttons[i];
        if (btn.scene === currentScene) {
            fill(btn.fill || color(200));
            stroke(btn.stroke || color(0));
            rectMode(CENTER);
            rect(btn.x, btn.y, btn.w, btn.h, 10);

            fill(btn.textColor || color(0));
            textAlign(CENTER, CENTER);
            textSize(btn.textSize || 16);
            text(btn.label, btn.x, btn.y);
        }
    }
};



// ====== SCENES ======

var drawSceneTitle = function() {
    background(0, 100, 0);
    var centerX = width / 2;
    var centerY = height / 2;

    fill(34, 139, 34);
    stroke(212, 175, 55);
    strokeWeight(4);
    rectMode(CENTER);
    rect(centerX, centerY, 300, 120, 15);

    fill(212, 175, 55);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(36);
    text("Link's\nCardventure", centerX, centerY);

    fill(212, 175, 55);
    superT(centerX, centerY + 100, 60, 60, 0);

    textSize(20);
    text("Start", centerX, centerY + 135);
};

// Store one onClick handler for all level buttons
var handleLevelClick = function(index) {
    if (levelController.enterLevel(index)) {
        println("Entered level " + index);
        currentScene = "gameCard";
    } else {
        println("Cannot enter level " + index + ": Not enough rupees or locked.");
        // Optionally: telegraph.addMessage("Not enough rupees to enter this level.");
    }
};

var drawSceneLevelSelect = function() {
    background(20, 60, 20);

    
    drawPlayerInfoBar();

    
    
    
    
    
    // === Farm Button ===
    var farmX = width / 2;
    var farmY = 120;
    fill(34, 139, 34);
    stroke(212, 175, 55);
    rect(farmX, farmY, 140, 40, 10);
    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(18);
    text("Go to Farm", farmX, farmY);

    // Add farm button once
    var farmButtonExists = false;
    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].scene === "level select" && buttons[i].label === "Go to Farm") {
            farmButtonExists = true;
        }
    }
    if (!farmButtonExists) {
        buttons.push({
            scene: "level select",
            x: farmX,
            y: farmY,
            w: 140,
            h: 40,
            label: "Go to Farm",
            textSize: 18,
            textColor: color(255),
            fill: color(34, 139, 34),
            stroke: color(212, 175, 55),
            onClick: function() {
                currentScene = "farm";
            }
        });
    }

    // === Level List ===
    var listX = 40;
    var listY = 180;
    var buttonHeight = 40;
    var gap = 10;
    var buttonWidth = 220;

    for (var i = 0; i < levelController.levels.length; i++) {
        var level = levelController.levels[i];
        var y = listY + i * (buttonHeight + gap);
        var label = level.unlocked ? ("Level " + (i + 1) + " - 💰" + level.cost) : "???";

        // Draw button background
        if (level.unlocked) {
            fill(70, 100, 70);
            stroke(255);
        } else {
            fill(50);
            stroke(100);
        }
        rectMode(CENTER);
        rect(width / 2, y, buttonWidth, buttonHeight, 8);

        // Draw text
        fill(255);
        noStroke();
        textAlign(CENTER, CENTER);
        textSize(16);
        text(label, width / 2, y);

        // Only add level button if unlocked and not already added
        if (level.unlocked) {
            var found = false;
            for (var j = 0; j < buttons.length; j++) {
                if (buttons[j].scene === "level select" && buttons[j].label === "Level " + (i + 1)) {
                    found = true;
                    break;
                }
            }
            if (!found) {
                buttons.push({
                    scene: "level select",
                    x: width / 2,
                    y: y,
                    w: buttonWidth,
                    h: buttonHeight,
                    label: "Level " + (i + 1),
                    textSize: 16,
                    textColor: color(255),
                    fill: color(70, 100, 70),
                    stroke: color(255),
                    levelIndex: i // pass index for shared handler
                });
            }
        }
    }
};

var drawSceneFarm = function() {
    background(60, 40, 20);
    drawPlayerInfoBar();

    for (var i = 0; i < grassPlots.length; i++) {
        grassPlots[i].draw();
    }
    for (var i = 0; i < landPlots.length; i++) {
        landPlots[i].draw();
    }

    fill(40, 40, 90);
    rectMode(CENTER);
    rect(width / 2, height - 60, width - 40, 80, 10);
    fill(255);
    textAlign(LEFT, TOP);
    textSize(14);
    text("Upgrades (locked):", 60, height - 90);
    text("Wallet Upgrade [max rupees → 200, 500, 999]", 80, height - 70);
};

var drawSceneGameCard = function() {
    background(20, 20, 60);

    // Call level controller to render the current level's card grid
    levelController.run();

    fill(255);
    textAlign(CENTER, BOTTOM);
    textSize(16);
    text("Game Card Scene", width / 2, height - 10);
    telegraph.run();
};

var drawSceneResultsScratch = function() {
    background(60, 30, 30);

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(24);
    text("Results: Scratch Cards", width / 2, height / 2);
};

var drawSceneResultsCard = function() {
    background(30, 60, 30);

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(24);
    text("Results: Battle Cards", width / 2, height / 2);
};

var drawSceneWin = function() {
    background(255, 215, 0);

    fill(0);
    textAlign(CENTER, CENTER);
    textSize(32);
    text("YOU WIN!", width / 2, height / 2);
};





// ===== Start Button =====
buttons.push({
    scene: "title",
    x: width / 2,
    y: height / 2 + 100,
    w: 60,
    h: 60,
    label: "Start",
    textSize: 18,
    fill: color(0, 0),
    stroke: color(0, 0),
    textColor: color(212, 175, 55),
    onClick: function() {
        currentScene = "level select";
    }
});
// === FARM BUTTONS SETUP (RUN ONCE) ===
var setupFarmButtons = function() {
    var farmButtons = [
        
        
        {
            label: "Harvest Farm",
            x: 524,
            y: 113,
            onClick: function() {
                for (var i = 0; i < grassPlots.length; i++) {
                    var t = landPlots[i];
                    if (t.isHarvestable()) {
                        t.cut();
                    }
                }
            },
            fill: color(156, 125, 59)
        },
        
        
        
        {
            label: "Harvest Grass",
            x: 236,
            y: 113,
            onClick: function() {
                for (var i = 0; i < grassPlots.length; i++) {
                    var t = grassPlots[i];
                    if (t.isHarvestable()) {
                        t.cut();
                    }
                }
            },
            fill: color(60, 158, 78)
        },
        
        {
            label: "Level Select",
            x: 91,
            y: 113,
            onClick: function() {
                currentScene = "level select";
            },
            fill: color(60, 100, 160)
        },
        {
            label: "Heal (5 rupees)",
            x: 380,
            y: 113,
            onClick: function() {
                if (player.rupees[0] >= 5 && player.hearts[0] < player.hearts[1]) {
                    player.rupees[0] -= 5;
                    player.hearts[0] = min(player.hearts[0] + 4, player.hearts[1]);
                }
            },
            fill: color(160, 60, 60)
        }
    ];

    for (var i = 0; i < farmButtons.length; i++) {
        var b = farmButtons[i];
        buttons.push({
            scene: "farm",
            x: b.x,
            y: b.y,
            w: 140,
            h: 40,
            label: b.label,
            textSize: 16,
            textColor: color(255),
            fill: b.fill,
            stroke: color(255),
            onClick: b.onClick
        });
    }
};
setupFarmButtons();






// ===== Main Draw Loop =====
draw = function() {
    background(255); // Clear the canvas first
    if (currentScene === "title") {
        drawSceneTitle();
    } else if (currentScene === "level select") {
        drawSceneLevelSelect();
    } else if (currentScene === "farm") {
        drawSceneFarm();
    } else if (currentScene === "gameCard") {
        drawSceneGameCard();
    } else if (currentScene === "resultsScratch") {
        drawSceneResultsScratch();
    } else if (currentScene === "resultsCard") {
        drawSceneResultsCard();
    } else if (currentScene === "win") {
        drawSceneWin();
    }

    runFarm();       // keep grass/plots simulating
    drawButtons();   // draw scene-specific buttons
};




// ===== Mouse Clicks =====
var mouseClicked = function() {
    for (var i = 0; i < buttons.length; i++) {
        var btn = buttons[i];
        if (btn.scene === currentScene &&
            mouseX > btn.x - btn.w / 2 &&
            mouseX < btn.x + btn.w / 2 &&
            mouseY > btn.y - btn.h / 2 &&
            mouseY < btn.y + btn.h / 2) {
            if (typeof btn.onClick === "function") {
                btn.onClick();
            }
            else if (btn.levelIndex !== undefined) {
                handleLevelClick(btn.levelIndex);
            }
        }
    }
    if (currentScene === "farm") {
        for (var i = 0; i < grassPlots.length; i++) {
            var g = grassPlots[i];
            var centerX = xGrass + g.col * (plotSize + spacing) + plotSize / 2;
            var centerY = yStart + g.row * (plotSize + spacing) + plotSize / 2;
            if (mouseX > centerX - plotSize / 2 && mouseX < centerX + plotSize / 2 &&
                mouseY > centerY - plotSize / 2 && mouseY < centerY + plotSize / 2 &&
                g.isHarvestable()) {
                g.cut();
            }
        }

        for (var i = 0; i < landPlots.length; i++) {
            var plot = landPlots[i];
            var centerX = xLand + plot.col * (plotSize + spacing) + plotSize / 2;
            var centerY = yStart + plot.row * (plotSize + spacing) + plotSize / 2;
            if (mouseX > centerX - plotSize / 2 && mouseX < centerX + plotSize / 2 &&
                mouseY > centerY - plotSize / 2 && mouseY < centerY + plotSize / 2) {
                if (!plot.unlocked) {
                    var cost = farmLandData[plot.type].unlock;
                    if (player.rupees[0] >= cost) {
                        player.rupees[0] -= cost;
                        plot.unlocked = true;
                    }
                } else {
                    plot.click();
                }
            }
        }
    }
};



var drawingOverwrite = [false];

if (drawingOverwrite[0]) {
    draw = function() {
    background(49, 36, 199);
    pushMatrix();
    translate(300, 300);
    scale(4);
    drawArmor(0, 0);
    popMatrix();
    };
}























































