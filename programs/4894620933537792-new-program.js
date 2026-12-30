var startGame;
var matchSettings = {weaponSet:0,health:100,ammoScale:1,sniperZoom:0.66,difficulty:1,enemyCount:60,botHealth:70,zombieHealth:40,pixelText:false,showEnemyMap:false};
var specialVector;
var spriteCache={};
var difficultyNames=["EASY","NORMAL","HARD"];
var menuKeys=[];
var spritesReady=false;
var spriteJobs=[];
var spriteCursor=0;




var consumableData = {
    "Medkit":{heal:45,shield:0,time:150,cap:1},
    "Bandage":{heal:15,shield:0,time:90,cap:0.75},
    "Shield Potion":{heal:0,shield:40,time:90,cap:100},
    "Small Shield":{heal:0,shield:25,time:75,cap:50},
    "Big Shield":{heal:0,shield:100,time:180,cap:100}
};
var weaponSetNames = ["ALL WEAPONS", "PISTOLS", "SNIPERS", "ROCKETS", "FISTS ONLY"];
var weaponPools = [[], ["Glock"], ["Sniper"], ["Rocket Launcher"], []];

// Stacks
var stackCount = function(item) { return item.count===undefined?1:max(0,floor(item.count)); };
var stackLimit = function(name) {
    if (consumableData[name]) {
        if (name==="Bandage") { return 10; }
        if (name==="Small Shield") { return 8; }
        if (name==="Big Shield") { return 3; }
        return 5;
    }
    return name==="Grenade" || name==="Impulse"?6:1;
};
var stackRoom = function(items,name) {
    for (var i=0;i<items.length;i++) {
        if (items[i].name===name && stackLimit(name)>1 && stackCount(items[i])<stackLimit(name)) { return true; }
    }
    return false;
};
var mergeStack = function(items,item) {
    var remaining=stackCount(item),limit=stackLimit(item.name);
    if (limit<=1) { return remaining; }
    for (var i=0;i<items.length && remaining>0;i++) {
        var slot=items[i];
        if (slot.name===item.name) {
            var added=min(remaining,max(0,limit-stackCount(slot)));
            slot.count=stackCount(slot)+added;remaining-=added;
        }
    }
    return remaining;
};
var consumeStack = function(items, index) {
    var item=items[index];
    if (!item || item.name==="Fists") { return; }
    if (stackLimit(item.name)>1 && stackCount(item)>1) { item.count=stackCount(item)-1; }
    else { items.splice(index,1); }
};

var fontGlyphs = {
    "A":["01110","10001","10001","11111","10001","10001","10001"],
    "B":["11110","10001","10001","11110","10001","10001","11110"],
    "C":["01111","10000","10000","10000","10000","10000","01111"],
    "D":["11110","10001","10001","10001","10001","10001","11110"],
    "E":["11111","10000","10000","11110","10000","10000","11111"],
    "F":["11111","10000","10000","11110","10000","10000","10000"],
    "G":["01111","10000","10000","10111","10001","10001","01111"],
    "H":["10001","10001","10001","11111","10001","10001","10001"],
    "I":["11111","00100","00100","00100","00100","00100","11111"],
    "J":["00111","00010","00010","00010","10010","10010","01100"],
    "K":["10001","10010","10100","11000","10100","10010","10001"],
    "L":["10000","10000","10000","10000","10000","10000","11111"],
    "M":["10001","11011","10101","10101","10001","10001","10001"],
    "N":["10001","11001","10101","10011","10001","10001","10001"],
    "O":["01110","10001","10001","10001","10001","10001","01110"],
    "P":["11110","10001","10001","11110","10000","10000","10000"],
    "Q":["01110","10001","10001","10001","10101","10010","01101"],
    "R":["11110","10001","10001","11110","10100","10010","10001"],
    "S":["01111","10000","10000","01110","00001","00001","11110"],
    "T":["11111","00100","00100","00100","00100","00100","00100"],
    "U":["10001","10001","10001","10001","10001","10001","01110"],
    "V":["10001","10001","10001","10001","10001","01010","00100"],
    "W":["10001","10001","10001","10101","10101","11011","10001"],
    "X":["10001","10001","01010","00100","01010","10001","10001"],
    "Y":["10001","10001","01010","00100","00100","00100","00100"],
    "Z":["11111","00001","00010","00100","01000","10000","11111"],
    "0":["01110","10001","10011","10101","11001","10001","01110"],
    "1":["00100","01100","00100","00100","00100","00100","01110"],
    "2":["01110","10001","00001","00010","00100","01000","11111"],
    "3":["11110","00001","00001","01110","00001","00001","11110"],
    "4":["00010","00110","01010","10010","11111","00010","00010"],
    "5":["11111","10000","10000","11110","00001","00001","11110"],
    "6":["01110","10000","10000","11110","10001","10001","01110"],
    "7":["11111","00001","00010","00100","01000","01000","01000"],
    "8":["01110","10001","10001","01110","10001","10001","01110"],
    "9":["01110","10001","10001","01111","00001","00001","01110"],
    " ":["00000","00000","00000","00000","00000","00000","00000"],
    ".":["00000","00000","00000","00000","00000","00110","00110"],
    ":":["00000","00110","00110","00000","00110","00110","00000"],
    "-":["00000","00000","00000","11111","00000","00000","00000"],
    "_":["00000","00000","00000","00000","00000","00000","11111"],
    "+":["00000","00100","00100","11111","00100","00100","00000"],
    "/":["00001","00001","00010","00100","01000","10000","10000"],
    "|":["00100","00100","00100","00100","00100","00100","00100"],
    "!":["00100","00100","00100","00100","00100","00000","00100"],
    "?":["01110","10001","00001","00010","00100","00000","00100"],
    "<":["00010","00100","01000","10000","01000","00100","00010"],
    ">":["01000","00100","00010","00001","00010","00100","01000"],
    "[":["01110","01000","01000","01000","01000","01000","01110"],
    "]":["01110","00010","00010","00010","00010","00010","01110"],
    "(":["00010","00100","01000","01000","01000","00100","00010"],
    ")":["01000","00100","00010","00010","00010","00100","01000"],
    "%":["11001","11010","00010","00100","01000","01011","10011"]
};
var fontSize=16;
var fontAlign=CENTER;
var fontVertical=CENTER;
var fontRuns={};
var fontCharacters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .:-_+/|!?<>[]()%";
for (var glyphIndex=0;glyphIndex<fontCharacters.length;glyphIndex++) {
    var character=fontCharacters.charAt(glyphIndex);
    var glyph=fontGlyphs[character];
    var runs=[];
    for (var row=0;row<7;row++) {
        var runStart=-1;
        for (var column=0;column<=5;column++) {
            if (column<5 && glyph[row].charAt(column)==="1") {
                if (runStart<0) { runStart=column; }
            } else if (runStart>=0) {
                runs.push({x:runStart,y:row,w:column-runStart});
                runStart=-1;
            }
        }
    }
    fontRuns[character]=runs;
}
var gameTextSize = function(n) { fontSize=n; };
var gameTextAlign = function(horizontal,vertical) { fontAlign=horizontal; fontVertical=vertical; };
var gameText = function(value,x,y) {
    var label=(""+value).toUpperCase();
    var unit=fontSize/9;
    var advance=unit*6;
    var w=max(0,label.length*advance-unit);
    if (fontAlign===CENTER) { x-=w/2; }
    else if (fontAlign===RIGHT) { x-=w; }
    if (fontVertical===CENTER) { y-=unit*3.5; }
    else if (fontVertical!==TOP) { y-=unit*7; }
    noStroke();
    for (var i=0;i<label.length;i++) {
        var spans=fontRuns[label.charAt(i)]||fontRuns["?"];
        for (var j=0;j<spans.length;j++) {
            var span=spans[j];
            rect(x+i*advance+span.x*unit,y+span.y*unit,span.w*unit,unit);
        }
    }
};

var smoothFont=createFont("sans-serif");
var drawPixelText=gameText;
gameText = function(value,x,y) {
    if (matchSettings.pixelText) { drawPixelText(value,x,y); return; }
    textFont(smoothFont,fontSize);
    textAlign(fontAlign,fontVertical===undefined?BOTTOM:fontVertical);
    text(""+value,x,y);
};
frameRate(60);

var drawSpecialIcon = function(name, x, y, sc) {
    pushMatrix();
    translate(x,y);
    scale(sc);
    stroke(27,38,49);
    strokeWeight(2);
    if (name === "Medkit") {
        fill(230,237,235);
        rect(-16,-11,32,23,4);
        noFill();
        rect(-7,-16,14,5,2);
        noStroke();
        fill(237,67,76);
        rect(-3,-7,6,15);
        rect(-8,-2,16,5);
    } else if (name === "Bandage") {
        fill(244,241,225);
        ellipse(0,0,30,27);
        fill(186,181,165);
        ellipse(0,0,13,12);
        fill(239,236,220);
        ellipse(0,0,6,6);
        noFill();
        stroke(255,255,244);
        strokeWeight(3);
        arc(0,0,23,20,-35,145);
        stroke(184,88,78);
        strokeWeight(2);
        line(-13,-3,-7,2);
        line(7,-2,13,3);
    } else if (name === "Small Shield") {
        fill(177,235,249);
        rect(-5,-17,10,8,2);
        fill(95,194,235);
        beginShape();
        vertex(-5,-9);vertex(5,-9);vertex(8,-3);vertex(8,12);
        vertex(5,18);vertex(-5,18);vertex(-8,12);vertex(-8,-3);
        endShape(CLOSE);
        noStroke();fill(38,143,225);rect(-7,4,14,10,4);
        fill(239,253,255,210);rect(-4,-5,3,9,2);
        fill(220,249,255);ellipse(0,0,5,7);
    } else if (name === "Big Shield") {
        fill(158,219,244);rect(-7,-18,14,8,2);
        fill(33,104,186);rect(-14,-10,28,28,8);
        noStroke();fill(69,167,226);rect(-10,-6,20,19,6);
        fill(229,249,255);
        beginShape();
        vertex(0,-4);vertex(8,0);vertex(7,7);vertex(0,13);vertex(-7,7);vertex(-8,0);
        endShape(CLOSE);
        noFill();stroke(192,237,250);strokeWeight(1.5);rect(-14,-10,28,28,8);
    } else if (name === "Shield Potion") {
        fill(169,220,246);
        rect(-7,-16,14,7,2);
        rect(-12,-9,24,27,7);
        noStroke();
        fill(49,150,239);
        rect(-9,1,18,14,4);
        fill(225,250,255,180);
        rect(-7,-5,4,13,2);
    } else if (name === "Impulse") {
        fill(118,87,221);
        ellipse(0,0,27,27);
        noFill();
        stroke(97,236,255);
        ellipse(0,0,17,17);
        line(-18,0,-11,0);
        line(11,0,18,0);
        line(0,-18,0,-11);
        line(0,11,0,18);
    } else if (name === "Grenade") {
        fill(68,122,65);
        ellipse(0,3,23,28);
        fill(130,144,150);
        rect(-5,-16,10,9,2);
        noFill();
        ellipse(6,-17,10,8);
        line(-7,0,7,0);
        line(-7,8,7,8);
    } else {
        fill(242,205,156);
        ellipse(-5,0,16,17);
        ellipse(8,-4,13,14);
    }
    popMatrix();
};

specialVector=drawSpecialIcon;
drawSpecialIcon = function(name,x,y,sc) {
    var sprite=spriteCache["special:"+name];
    if (!sprite) { specialVector(name,x,y,sc);return; }
    image(sprite,x-40*sc,y-40*sc,80*sc,80*sc);
};

var drawCard = function(x, y, w, h, mainCol, darkCol) {
    stroke(0, 0, 0);
    strokeWeight(3);
    fill(darkCol);
    rect(x, y, w, h, 6);
    fill(mainCol);
    rect(x, y, w, h - 8, 6);
};

var drawHexagon = function(cx, cy, r, outerCol, innerCol) {
    stroke(0, 0, 0);
    strokeWeight(3);
    fill(outerCol);
    beginShape();
    for (var i = 0; i < 6; i++) {
        var angle = i * 60 - 90;
        vertex(cx + r * cos(angle), cy + r * sin(angle));
    }
    endShape(CLOSE);

    var rInner = r - 6;
    noStroke();
    fill(innerCol);
    beginShape();
    for (var i = 0; i < 6; i++) {
        var angle = i * 60 - 90;
        vertex(cx + rInner * cos(angle), cy + rInner * sin(angle));
    }
    endShape(CLOSE);

    stroke(0, 0, 0, 80);
    strokeWeight(2);
    noFill();
    beginShape();
    for (var i = 0; i < 6; i++) {
        var angle = i * 60 - 90;
        vertex(cx + rInner * cos(angle), cy + rInner * sin(angle));
    }
    endShape(CLOSE);
};

var drawSparkle = function(x, y) {
    noStroke();
    fill(255, 255, 255);
    beginShape();
    vertex(x, y - 5);
    vertex(x + 2, y - 1);
    vertex(x + 6, y);
    vertex(x + 2, y + 1);
    vertex(x, y + 5);
    vertex(x - 2, y + 1);
    vertex(x - 6, y);
    vertex(x - 2, y - 1);
    endShape(CLOSE);
};

var drawHead = function(x, y, sz, hairStyle, skinType) {
    pushMatrix();
    translate(x, y);

    var skinCol = color(255, 205, 170);
    if (skinType === 1) {
        skinCol = color(140, 85, 55);
    }

    stroke(0, 0, 0);
    strokeWeight(1.5);
    fill(skinCol);
    ellipse(0, 0, sz, sz);

    fill(0, 0, 0);
    ellipse(-sz * 0.2, -sz * 0.05, sz * 0.15, sz * 0.15);
    ellipse(sz * 0.2, -sz * 0.05, sz * 0.15, sz * 0.15);

    fill(255, 255, 255);
    stroke(0, 0, 0);
    strokeWeight(1);
    arc(0, sz * 0.08, sz * 0.5, sz * 0.35, 0, 180);

    noStroke();
    if (hairStyle === "brown_boy") {
        fill(110, 45, 25);
        arc(0, -sz * 0.05, sz * 1.05, sz * 0.9, 180, 360);
        triangle(-sz * 0.5, -sz * 0.05, -sz * 0.1, 0, -sz * 0.2, -sz * 0.3);
    } else if (hairStyle === "blonde_girl") {
    } else if (hairStyle === "dark_boy") {
        fill(40, 30, 30);
        arc(0, -sz * 0.05, sz * 1.05, sz * 0.85, 180, 360);
    } else if (hairStyle === "blonde_boy") {
        fill(245, 210, 80);
        arc(0, -sz * 0.05, sz * 1.05, sz * 0.85, 180, 360);
    }

    popMatrix();
};

var drawOutlinedText = function(txt, x, y, size) {
    gameTextSize(size);
    gameTextAlign(CENTER, CENTER);

    fill(0, 0, 0);
    gameText(txt,x-2,y);
    gameText(txt,x+2,y);
    gameText(txt,x,y-2);
    gameText(txt,x,y+2);

    fill(255, 255, 255);
    gameText(txt, x, y);
};

var drawPlayButton = function(x, y) {
    stroke(0, 0, 0);
    strokeWeight(2);
    fill(140, 140, 140);
    beginShape();
    vertex(x, y - 8);
    vertex(x + 14, y);
    vertex(x, y + 8);
    endShape(CLOSE);

    fill(255, 255, 255);
    beginShape();
    vertex(x, y - 10);
    vertex(x + 14, y - 2);
    vertex(x, y + 6);
    endShape(CLOSE);
};
var drawLogo = function() {
    pushMatrix();
    translate(300, 185);
    scale(1.1);

    pushMatrix();
    translate(112, -88);
    rotate(33);
    stroke(0, 0, 0);
    strokeWeight(10);
    strokeJoin(ROUND);
    fill(225, 105, 0);
    rect(-18, -20, 36, 50, 8);
    arc(0, -20, 36, 60, 180, 360);
    noStroke();
    fill(255, 185, 10);
    rect(-14, -20, 28, 46, 6);
    arc(0, -20, 28, 52, 180, 360);
    fill(255, 235, 90);
    rect(-10, -20, 12, 42, 4);
    arc(-4, -20, 12, 45, 180, 360);
    fill(255, 255, 255);
    ellipse(0, -15, 14, 14);
    triangle(-8, -15, 8, -15, 0, -23);
    triangle(-8, -15, 8, -15, 0, -7);
    popMatrix();

    pushMatrix();
    translate(45, -115);
    rotate(25);
    stroke(0, 0, 0);
    strokeWeight(12);
    strokeJoin(ROUND);
    fill(225, 105, 0);
    rect(-24, -25, 48, 65, 10);
    arc(0, -25, 48, 80, 180, 360);
    noStroke();
    fill(255, 185, 10);
    rect(-19, -25, 38, 60, 8);
    arc(0, -25, 38, 72, 180, 360);
    fill(255, 235, 90);
    rect(-13, -25, 16, 54, 5);
    arc(-5, -25, 16, 60, 180, 360);
    fill(255, 255, 255);
    ellipse(0, -20, 18, 18);
    triangle(-10, -20, 10, -20, 0, -30);
    triangle(-10, -20, 10, -20, 0, -10);
    popMatrix();

    stroke(0, 0, 0);
    strokeWeight(24);
    strokeJoin(ROUND);
    fill(0, 0, 0);
    beginShape();
    vertex(-185, -30);
    vertex(-170, -75);
    vertex(-80, -60);
    vertex(0, -65);
    vertex(90, -75);
    vertex(180, -60);
    vertex(175, 30);
    vertex(120, 50);
    vertex(-120, 50);
    vertex(-180, 20);
    endShape(CLOSE);

    beginShape();
    vertex(-130, 25);
    vertex(130, 25);
    vertex(115, 110);
    vertex(75, 125);
    vertex(-75, 125);
    vertex(-115, 110);
    endShape(CLOSE);

    pushMatrix();
    translate(-142, -22);
    rotate(-7);
    stroke(0, 0, 0);
    strokeWeight(10);
    strokeJoin(ROUND);
    fill(35, 165, 45);
    beginShape();
    vertex(-32, -22);
    vertex(-22, -36);
    vertex(26, -36);
    vertex(28, -18);
    vertex(-2, 10);
    vertex(28, 10);
    vertex(24, 34);
    vertex(18, 38);
    vertex(-28, 38);
    vertex(-30, 18);
    vertex(0, -10);
    vertex(-28, -10);
    endShape(CLOSE);

    noStroke();
    fill(100, 230, 70);
    beginShape();
    vertex(-30, -20);
    vertex(-20, -33);
    vertex(24, -33);
    vertex(25, -18);
    vertex(-2, 8);
    vertex(-26, 8);
    vertex(-26, -8);
    endShape(CLOSE);
    popMatrix();

    pushMatrix();
    translate(-80, -10);
    rotate(-4);
    stroke(0, 0, 0);
    strokeWeight(9);
    fill(245, 150, 30);
    ellipse(0, 0, 68, 62);
    rect(-18, 15, 36, 18, 4);
    noStroke();
    fill(255, 195, 45);
    ellipse(0, -3, 60, 52);
    rect(-15, 12, 30, 18, 3);
    fill(18, 18, 22);
    ellipse(-14, -3, 18, 22);
    ellipse(14, -3, 18, 22);
    triangle(0, 10, -5, 18, 5, 18);
    stroke(0, 0, 0);
    strokeWeight(3);
    line(-7, 20, -7, 28);
    line(0, 20, 0, 28);
    line(7, 20, 7, 28);
    noStroke();
    fill(255, 255, 255);
    ellipse(-18, -18, 14, 14);
    triangle(-24, -18, -12, -18, -18, -26);
    triangle(-24, -18, -12, -18, -18, -10);
    popMatrix();

    pushMatrix();
    translate(-18, -25);
    stroke(0, 0, 0);
    strokeWeight(9);
    strokeJoin(ROUND);
    fill(35, 165, 45);
    beginShape();
    vertex(-28, 32);
    vertex(-28, -35);
    vertex(-8, -35);
    vertex(0, -10);
    vertex(8, -35);
    vertex(28, -35);
    vertex(28, 32);
    vertex(12, 32);
    vertex(12, -10);
    vertex(0, 15);
    vertex(-12, -10);
    vertex(-12, 32);
    endShape(CLOSE);
    noStroke();
    fill(100, 230, 70);
    beginShape();
    vertex(-25, -32);
    vertex(-10, -32);
    vertex(0, -12);
    vertex(10, -32);
    vertex(25, -32);
    vertex(25, -10);
    vertex(-25, -10);
    endShape(CLOSE);
    popMatrix();

    pushMatrix();
    translate(42, -23);
    rotate(3);
    stroke(0, 0, 0);
    strokeWeight(9);
    strokeJoin(ROUND);
    fill(35, 165, 45);
    beginShape();
    vertex(-25, -35);
    vertex(15, -35);
    vertex(25, -22);
    vertex(15, -5);
    vertex(26, 10);
    vertex(16, 32);
    vertex(-25, 32);
    endShape(CLOSE);
    fill(18, 18, 22);
    rect(-10, -27, 14, 14, 3);
    rect(-10, 2, 16, 16, 3);
    noStroke();
    fill(100, 230, 70);
    rect(-22, -32, 32, 12, 2);
    popMatrix();

    pushMatrix();
    translate(108, -18);
    rotate(7);
    stroke(0, 0, 0);
    strokeWeight(10);
    strokeJoin(ROUND);
    fill(35, 165, 45);
    beginShape();
    vertex(25, -22);
    vertex(18, -35);
    vertex(-12, -35);
    vertex(-28, -20);
    vertex(-28, -5);
    vertex(-12, 8);
    vertex(12, 14);
    vertex(16, 24);
    vertex(-5, 32);
    vertex(-22, 25);
    vertex(-22, 12);
    vertex(-34, 12);
    vertex(-34, 32);
    vertex(-10, 40);
    vertex(22, 38);
    vertex(30, 22);
    vertex(30, 5);
    vertex(16, -6);
    vertex(-12, -14);
    vertex(-12, -22);
    vertex(8, -23);
    vertex(22, -12);
    endShape(CLOSE);

    noStroke();
    fill(100, 230, 70);
    beginShape();
    vertex(22, -20);
    vertex(15, -32);
    vertex(-10, -32);
    vertex(-24, -18);
    vertex(-24, -5);
    vertex(-10, 6);
    vertex(8, 12);
    vertex(12, 20);
    vertex(-10, 20);
    vertex(-20, -5);
    vertex(8, -12);
    endShape(CLOSE);
    popMatrix();

    pushMatrix();
    translate(0, 52);
    stroke(0, 0, 0);
    strokeWeight(8);
    strokeJoin(ROUND);
    fill(245, 245, 250);
    beginShape();
    vertex(-110, -18);
    vertex(110, -18);
    vertex(100, 35);
    vertex(60, 48);
    vertex(-60, 48);
    vertex(-100, 35);
    endShape(CLOSE);
    noStroke();
    fill(205, 210, 220);
    beginShape();
    vertex(-108, 10);
    vertex(108, 10);
    vertex(100, 35);
    vertex(60, 48);
    vertex(-60, 48);
    vertex(-100, 35);
    endShape(CLOSE);
    fill(20, 22, 28);
    gameTextAlign(CENTER, CENTER);
    gameTextSize(42);
    gameText("ROYALE", 2, 12);
    fill(255, 255, 255);
    gameText("ROYALE", 0, 8);
    popMatrix();

    popMatrix();
};

var MENU_Y = 365; // Game
var MENU_DX = 80; // Game
var modeCards = [
    { x: 20,  mode: "Solo" },
    { x: 145, mode: "Duo" },
    { x: 270, mode: "Squad" }
];
var selectedMode = "";
var GAME_W = 600;
var GAME_H = 600;
var VIEW_BUFFER = 200; // cull
var gameMouseX = 0;
var gameMouseY = 0;
var inMenu = true;
var gameDraw = function() {};
var gameKeyPressed = function() {};
var gameKeyReleased = function() {};
var gameMousePressed = function() {};
var gameMouseReleased = function() {};
var nickname = "Player";
var editingName = false;
var totalXP = 0;
var skinIndex = 0;
var skinNames = ["Classic", "Ocean", "Forest", "Galaxy"];
var skinXP = [0, 150, 400, 850];
var skinRGB = [[248, 203, 128], [88, 191, 230], [108, 210, 125], [191, 135, 237]];
var zombieMode = false;

var drawMenuBattle = function() {
    background(53, 88, 51);
    stroke(83, 117, 75, 130);
    strokeWeight(1);
    for (var g = 0; g < 650; g += 42) {
        line(g, 0, g, 600);
        line(0, g, 600, g);
    }
    noStroke();
    fill(105, 85, 64);
    rect(5, 310, 130, 170, 7);
    rect(460, 130, 145, 150, 7);
    for (var t = 0; t < 7; t++) {
        fill(43, 112, 54);
        ellipse(60 + t * 87, 110 + (t % 3) * 173, 56, 56);
        fill(54, 144, 65);
        ellipse(57 + t * 87, 107 + (t % 3) * 173, 43, 43);
    }
    var bx = 300 + sin(frameCount * 1.3) * 95;
    var by = 295 + cos(frameCount * 1.8) * 65;
    var enemyX = 350 + cos(frameCount * 1.2) * 116;
    var enemyY = 305 + sin(frameCount * 1.2) * 105;
    stroke(255, 205, 60, 150);
    strokeWeight(3);
    if (frameCount % 18 < 9) { line(bx, by, enemyX, enemyY); }
    noStroke();
    fill(33, 52, 94);
    ellipse(bx, by, 31, 31);
    fill(208, 86, 80);
    ellipse(enemyX, enemyY, 31, 31);
    fill(14, 19, 29, 187);
    rect(0, 0, GAME_W, GAME_H);
};

var cardHover = function(c) {
    return gameMouseX >= c.x + MENU_DX && gameMouseX <= c.x + MENU_DX + 110 &&
           gameMouseY >= MENU_Y && gameMouseY <= MENU_Y + 160;
};

var screen = "home";

var overRect = function(x, y, w, h) {
    return gameMouseX >= x && gameMouseX <= x + w && gameMouseY >= y && gameMouseY <= y + h;
};

var drawButton = function(x, y, w, h, label, hov) {
    stroke(0, 0, 0);
    strokeWeight(3);
    fill(hov ? color(70, 90, 110) : color(50, 66, 82));
    rect(x, y + 4, w, h, 6);
    fill(hov ? color(110, 140, 170) : color(85, 110, 135));
    rect(x, y, w, h - 4, 6);
    drawOutlinedText(label, x + w / 2, y + (h - 4) / 2, 16);
};
var howX = 200;
var howY = 548;
var howW = 200;
var howH = 38;
var backX = 200;
var backY = 535;
var backW = 200;
var backH = 40;

var controlKeys = ["WASD", "Mouse/SPACE/R", "E", "1 - 6", "Drag", "Q / B / T", "G / H", "AUTO", "C / P / X"];
var controlInfo = [
    "Move / SHIFT: sprint",
    "Fire / use item / R: reload",
    "Interact / hold E to revive",
    "Select inventory slot",
    "Reorder hotbar / drop outside",
    "Build / material / rotate",
    "Quick grenade / quick heal",
    "Sniper zoom is automatic",
    "Chat (11 orders) / pause / drop"
];

var drawHowTo = function() {
    background(20, 24, 30);

    drawOutlinedText("How to Play", 300, 62, 34);

    for (var hi = 0; hi < controlKeys.length; hi++) {
        var rowY = 120 + hi * 44;

        stroke(0, 0, 0);
        strokeWeight(3);
        fill(50, 66, 82);
        rect(60, rowY, 480, 36, 8);

        fill(247, 168, 22);
        rect(60, rowY, 130, 36, 8);

        drawOutlinedText(controlKeys[hi], 125, rowY + 18, 16);

        noStroke();
        fill(255, 255, 255);
        gameTextAlign(LEFT, CENTER);
        gameTextSize(15);
        gameText(controlInfo[hi], 205, rowY + 18);
    }

    drawOutlinedText("SPACE: JUMP   WASD: STEER   V: WAYPOINT   T: REQUEST",300,520,11);
    var backHover = overRect(backX, backY, backW, backH);
    drawButton(backX, backY, backW, backH, "Back", backHover);

    cursor(backHover ? HAND : ARROW);
};

var drawSettings = function() {
    background(20,28,39);
    drawOutlinedText("MATCH SETTINGS",300,48,28);
    var labels=["Loadout","Player health","Ammo drops","Sniper zoom","Difficulty","Enemy bots","Bot health","Zombie health","Text style","Enemy map markers"];
    var values=[weaponSetNames[matchSettings.weaponSet],""+matchSettings.health,
        matchSettings.ammoScale+"x",round(matchSettings.sniperZoom*100)+"%",
        difficultyNames[matchSettings.difficulty],""+matchSettings.enemyCount,
        ""+matchSettings.botHealth,""+matchSettings.zombieHealth,matchSettings.pixelText?"PIXEL":"SMOOTH",
        matchSettings.showEnemyMap?"ON":"OFF"];
    for (var i=0;i<labels.length;i++) {
        var y=91+i*37;
        fill(219,230,241);gameTextAlign(LEFT,CENTER);gameTextSize(15);
        gameText(labels[i],55,y+15);
        drawButton(250,y,285,30,values[i]+"  >",overRect(250,y,285,30));
    }
    drawOutlinedText("Enemy markers reveal all enemy positions on the map.",300,493,12);
    drawButton(backX,backY,backW,backH,"Back",overRect(backX,backY,backW,backH));
};

var drawMenu = function() {
    if (screen === "settings") { drawSettings(); return; }
    if (screen === "howto") {
        drawHowTo();
        return;
    }

    drawMenuBattle();

    drawLogo();

    var hovering = false;

    for (var ci = 0; ci < modeCards.length; ci++) {
        var c = modeCards[ci];
        var hov = cardHover(c);
        if (hov) { hovering = true; }

        pushMatrix();
        translate(MENU_DX, (hov ? MENU_Y - 4 : MENU_Y) - 100); // Game

        if (c.mode === "Solo") {
            drawCard(20, 100, 110, 160, color(247, 168, 22), color(170, 90, 10));
            drawHexagon(75, 165, 32, color(0, 50, 180), color(0, 95, 225));
            drawSparkle(62, 142);
            drawHead(75, 168, 26, "brown_boy", 0);
            drawOutlinedText("Solo", 62, 238, 18);
            drawPlayButton(90, 238);
        } else if (c.mode === "Duo") {
            drawCard(145, 100, 110, 160, color(50, 130, 230), color(25, 75, 160));
            drawHexagon(200, 165, 32, color(0, 90, 25), color(15, 145, 45));
            drawSparkle(187, 142);
            drawHead(192, 168, 22, "blonde_girl", 0);
            drawHead(208, 168, 22, "brown_boy", 0);
            drawOutlinedText("Duo", 188, 238, 18);
            drawPlayButton(216, 238);
        } else {
            drawCard(270, 100, 110, 160, color(205, 35, 35), color(130, 20, 20));
            drawHexagon(325, 165, 32, color(210, 110, 0), color(240, 180, 20));
            drawSparkle(312, 142);
            drawHead(316, 158, 18, "blonde_girl", 0);
            drawHead(325, 154, 18, "dark_boy", 1);
            drawHead(334, 158, 18, "blonde_boy", 0);
            drawHead(325, 172, 20, "brown_boy", 0);
            drawOutlinedText("Squad", 310, 238, 18);
            drawPlayButton(348, 238);
        }
        popMatrix();
    }

    var blitzHover=overRect(413,324,175,39);
    drawButton(413,324,175,39,"BLITZ",blitzHover);
    if (blitzHover) { hovering=true; }
    var howHover = overRect(howX, howY, howW, howH);
    drawButton(howX, howY, howW, howH, "How to Play", howHover);
    drawButton(195, 324, 210, 39, zombieMode ? "ZOMBIES: ON" : "ZOMBIES: OFF", overRect(195, 324, 210, 39));

    drawButton(12,548,175,38,"50 vs 50",overRect(12,548,175,38));
    drawButton(413,548,175,38,"Settings",overRect(413,548,175,38));
    stroke(editingName ? color(252, 193, 46) : color(95, 124, 153));
    strokeWeight(2);
    fill(34, 45, 59);
    rect(12, 11, 178, 43, 7);
    noStroke();
    fill(185, 206, 222);
    gameTextSize(10);
    gameTextAlign(LEFT, TOP);
    gameText("NICKNAME - click to edit", 20, 15);
    fill(255, 255, 255);
    gameTextSize(16);
    gameText(nickname + (editingName && frameCount % 30 < 15 ? "|" : ""), 20, 30);

    fill(35, 46, 60);
    stroke(98, 120, 145);
    rect(402, 11, 186, 43, 6);
    drawOutlinedText("<", 418, 32, 16);
    drawOutlinedText(">", 573, 32, 16);
    noStroke();
    fill(skinRGB[skinIndex][0], skinRGB[skinIndex][1], skinRGB[skinIndex][2]);
    ellipse(451, 32, 18, 18);
    fill(255, 255, 255);
    gameTextAlign(LEFT, CENTER);
    gameTextSize(12);
    gameText(skinNames[skinIndex], 464, 32);
    fill(235, 235, 235);
    gameTextAlign(CENTER, CENTER);
    gameTextSize(11);
    gameText("PASS LEVEL " + (floor(totalXP / 200) + 1) + "  -  " + totalXP + " XP", 300, 596);
    fill(187, 211, 228);
    gameTextAlign(RIGHT, CENTER);
    gameTextSize(10);
    gameText("Next skin unlock: " + skinXP[min(skinIndex + 1, skinXP.length - 1)] + " XP", 587, 67);
    if (howHover) { hovering = true; }

    cursor(hovering ? HAND : ARROW);
};
var weaponNames = ["Glock", "SMG", "P90", "Sniper", "Tommy Gun", "Blaster", "Rifle", "Pump Shotgun", "Rocket Launcher", "Healing Gun"];
var rarityNames = ["Common", "Uncommon", "Rare", "Epic", "Legendary", "Mythic"];
var rarityRGB = [
    [165, 172, 182],
    [96, 200, 96],
    [70, 140, 240],
    [172, 92, 232],
    [255, 176, 40],
    [240, 70, 80]
];
var rarityDmg = [1, 1.12, 1.25, 1.4, 1.6, 1.85];
var rarityCd = [1, 0.96, 0.92, 0.87, 0.82, 0.75];
var raritySpread = [1, 0.9, 0.8, 0.7, 0.6, 0.5];
var rarityWeight = [40, 28, 18, 9, 4, 1];
var ammoTypes = ["small", "medium", "shell", "large"];
var ammoInfo = {
    small: { label: "Small", r: 255, g: 214, b: 64, amount: 30 },
    medium: { label: "Medium", r: 70, g: 190, b: 110, amount: 30 },
    shell: { label: "Shells", r: 230, g: 70, b: 70, amount: 12 },
    large: { label: "Large", r: 90, g: 140, b: 255, amount: 5 }
};

var weaponStats = {
    "Glock": { ammo: "small", weight: 12, moveScale:1, dmg: 2, cd: 9, speed: 22, spread: 0.8, life: 40, pellets: 1, kick: 7, muzzle: 44, gs: 1.1, hs: 0.85 },
    "SMG": { ammo: "small", weight: 10, moveScale:0.98, dmg: 1.5, cd: 4, speed: 24, spread: 1.5, life: 36, pellets: 1, kick: 4, muzzle: 54, h1x: 16, h2x: 38, h2y: 0, gs: 0.22, hs: 0.19, cx: -7, cy: 12 },
    "P90": { ammo: "small", weight: 8, moveScale:0.98, dmg: 1.5, cd: 3, speed: 24, spread: 1.8, life: 34, pellets: 1, kick: 3, muzzle: 54, h1x: 14, h2x: 36, h2y: 0, gs: 0.24, hs: 0.21, cx: 5, cy: -4 },
    "Sniper": { ammo: "large", weight: 5, moveScale:0.9, dmg: 8, cd: 45, speed: 40, spread: 0, life: 60, pellets: 1, kick: 12, muzzle: 80, h1x: 18, h2x: 54, h2y: 2, gs: 0.15, hs: 0.12, cx: 79, cy: 6 },
    "Tommy Gun": { ammo: "medium", weight: 8, moveScale:0.95, dmg: 2, cd: 5, speed: 21, spread: 2, life: 38, pellets: 1, kick: 5, muzzle: 64, h1x: 18, h2x: 42, h2y: 2, gs: 0.21, hs: 0.17, cx: 8, cy: 25 },
    "Blaster": { ammo: "shell", weight: 6, moveScale:0.9, dmg: 1, cd: 30, speed: 18, spread: 5, life: 22, pellets: 6, kick: 9, muzzle: 58, h1x: 12, h2x: 40, h2y: 2, gs: 0.26, hs: 0.24, cx: 8, cy: 15 },
    "Rifle": { ammo: "medium", weight: 8, moveScale:0.94, dmg: 3, cd: 7, speed: 28, spread: 0.6, life: 55, pellets: 1, kick: 5, muzzle: 70, h1x: 20, h2x: 46, h2y: 2, gs: 0.2, hs: 0.17, cx: 17, cy: 16 },
    "Pump Shotgun": { ammo: "shell", weight: 8, moveScale:0.88, dmg: 1.5, cd: 40, speed: 20, spread: 6, life: 24, pellets: 8, kick: 11, muzzle: 73, h1x: 18, h2x: 52, h2y: 2, gs: 0.2, hs: 0.18, cx: 8, cy: 9 },
    "Rocket Launcher": { ammo: "large", weight: 3, moveScale:0.78, dmg: 10, cd: 80, speed: 12, spread: 0, life: 90, pellets: 1, kick: 14, muzzle: 64, h1x: 16, h2x: 38, h2y: 0, gs: 0.22, hs: 0.17, cx: 8, cy: 4, rocket: true, blast: 95 },
    "Healing Gun": { ammo: "medium", weight: 4, moveScale:0.98, dmg: 5, cd: 15, speed: 18, spread: 0, life: 36, pellets: 1, kick: 2, muzzle: 60, h1x: 16, h2x: 38, h2y: 0, gs: 0.22, hs: 0.18, cx: 8, cy: 4, heal: true }
};

// Balance
for (var balanceI=0;balanceI<weaponNames.length;balanceI++) {
    var balanceWeapon=weaponStats[weaponNames[balanceI]];
    if (!balanceWeapon.heal) { balanceWeapon.dmg*=2.5; }
}
var weaponMoveScale=function(name) {
    var stats=weaponStats[name];
    return stats && stats.moveScale?stats.moveScale:1;
};

var drawSMGGraphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(38, 44, 54);
    strokeWeight(3.5);
    strokeJoin(ROUND);
    strokeCap(ROUND);
    fill(52, 65, 82);
    beginShape();
    vertex(-55, -8);
    vertex(-135, -28);
    vertex(-150, 25);
    vertex(-130, 48);
    vertex(-110, 32);
    vertex(-55, 12);
    endShape(CLOSE);
    fill(240, 243, 246);
    beginShape();
    vertex(-72, -3);
    vertex(-125, -16);
    vertex(-112, 18);
    vertex(-72, 6);
    endShape(CLOSE);

    beginShape();
    vertex(-128, -8);
    vertex(-140, 20);
    vertex(-120, 32);
    endShape(CLOSE);
    fill(42, 50, 64);
    rect(-62, -12, 14, 28, 3);
    fill(52, 65, 82);
    beginShape();
    vertex(-28, 12);
    vertex(-10, 12);
    vertex(-14, 58);
    vertex(-38, 55);
    vertex(-32, 35);
    endShape(CLOSE);
    fill(38, 44, 54);
    rect(-25, 22, 5, 22, 2);
    fill(220, 65, 25);
    rect(-12, 12, 28, 18, 4);
    fill(240, 243, 246);
    rect(-8, 16, 20, 10, 2);
    fill(38, 44, 54);
    line(-2, 16, -5, 22);
    pushMatrix();
    translate(22, 18);
    rotate(0.42);

    fill(52, 65, 82);
    rect(-14, 0, 28, 68, 3);
    fill(38, 44, 54);
    rect(-8, 8, 12, 48, 2);
    fill(245, 185, 55);
    noStroke();
    for (var b = 0; b < 6; b++) {
        rect(-5, 12 + (b * 7), 6, 4, 1);
    }
    stroke(38, 44, 54);
    popMatrix();
    fill(235, 75, 30);
    rect(-48, -15, 128, 30, 2);
    fill(52, 65, 82);
    rect(72, 12, 16, 34, 3);
    fill(38, 44, 54);
    line(74, 22, 86, 22);
    line(74, 28, 86, 28);
    line(74, 34, 86, 34);
    fill(255, 115, 20);
    beginShape();
    vertex(-48, -15);
    vertex(92, -15);
    vertex(98, 8);
    vertex(-48, 8);
    endShape(CLOSE);
    fill(255, 175, 30);
    beginShape();
    vertex(-48, -15);
    vertex(92, -15);
    vertex(90, -4);
    vertex(-48, -4);
    endShape(CLOSE);
    noFill();
    beginShape();
    vertex(-48, -15);
    vertex(92, -15);
    vertex(98, 8);
    vertex(-48, 8);
    endShape(CLOSE);
    fill(38, 44, 54);
    rect(25, -6, 12, 4, 1);
    ellipse(31, -4, 8, 8);
    fill(42, 50, 64);
    rect(-20, -22, 85, 7, 1);
    for (var r = 0; r < 9; r++) {
        rect(-16 + (r * 9), -25, 4, 3);
    }
    fill(255, 150, 25);
    beginShape();
    vertex(-42, -15);
    vertex(-30, -32);
    vertex(-18, -32);
    vertex(-18, -15);
    endShape(CLOSE);
    fill(255, 150, 25);
    beginShape();
    vertex(78, -15);
    vertex(85, -34);
    vertex(96, -34);
    vertex(96, -15);
    endShape(CLOSE);
    fill(42, 50, 64);
    rect(98, -8, 22, 12, 1);
    fill(52, 65, 82);
    rect(118, -12, 18, 20, 2);
    fill(38, 44, 54);
    rect(122, -12, 4, 20);

    popMatrix();
};

var drawP90Graphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(42, 48, 58);
    strokeWeight(3.5);
    strokeJoin(ROUND);
    strokeCap(ROUND);
    fill(62, 68, 80);
    rect(65, -12, 38, 8, 1);
    fill(72, 78, 92);
    beginShape();
    vertex(95, -18);
    vertex(128, -18);
    vertex(122, 2);
    vertex(95, 2);
    endShape(CLOSE);
    fill(42, 48, 58);
    rect(106, -14, 5, 12);
    fill(45, 50, 62);
    beginShape();
    vertex(-115, -35);
    vertex(-92, -37);
    vertex(-90, 40);
    vertex(-118, 35);
    endShape(CLOSE);
    fill(252, 250, 230);
    beginShape();
    vertex(-92, -37);
    vertex(65, -35);
    vertex(68, -12);
    vertex(78, -12);
    vertex(78, 22);
    vertex(70, 22);
    vertex(58, 48);
    vertex(32, 52);
    vertex(15, 38);
    vertex(-8, 38);
    vertex(-25, 52);
    vertex(-62, 36);
    vertex(-90, 40);
    endShape(CLOSE);
    fill(185, 215, 235);
    noStroke();
    rect(-91, 2, 168, 14);

    fill(215, 245, 240);
    beginShape();
    vertex(-91, 16);
    vertex(77, 16);
    vertex(77, 22);
    vertex(70, 22);
    vertex(58, 48);
    vertex(32, 52);
    vertex(15, 38);
    vertex(-8, 38);
    vertex(-25, 52);
    vertex(-62, 36);
    vertex(-90, 40);
    endShape(CLOSE);
    stroke(42, 48, 58);
    noFill();
    beginShape();
    vertex(-92, -37);
    vertex(65, -35);
    vertex(68, -12);
    vertex(78, -12);
    vertex(78, 22);
    vertex(70, 22);
    vertex(58, 48);
    vertex(32, 52);
    vertex(15, 38);
    vertex(-8, 38);
    vertex(-25, 52);
    vertex(-62, 36);
    vertex(-90, 40);
    endShape(CLOSE);
    fill(42, 48, 58);
    rect(-35, -25, 45, 3, 2);
    fill(240, 243, 246);
    beginShape();
    vertex(-32, 22);
    vertex(-8, 22);
    vertex(-5, 38);
    vertex(-20, 42);
    vertex(-35, 32);
    endShape(CLOSE);
    fill(240, 243, 246);
    rect(8, 20, 28, 16, 6);
    fill(42, 48, 58);
    rect(12, 22, 6, 12, 2);
    fill(65, 70, 82);
    beginShape();
    vertex(-12, -35);
    vertex(0, -60);
    vertex(72, -60);
    vertex(82, -22);
    vertex(82, -5);
    vertex(68, -5);
    vertex(68, -35);
    endShape(CLOSE);
    fill(240, 243, 246);
    beginShape();
    vertex(12, -48);
    vertex(60, -48);
    vertex(62, -28);
    vertex(12, -28);
    endShape(CLOSE);
    fill(45, 50, 62);
    rect(20, -25, 50, 20, 2);
    fill(35, 38, 45);
    rect(68, -38, 4, 12, 1);

    popMatrix();
};

var drawSniperGraphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(38, 44, 54);
    strokeWeight(3.5);
    strokeJoin(ROUND);
    strokeCap(ROUND);
    fill(48, 56, 70);
    rect(20, -15, 280, 9, 2);
    fill(38, 44, 54);
    rect(82, -18, 16, 16, 4);
    fill(195, 202, 212);
    beginShape();
    vertex(-130, 20);
    vertex(-85, 38);
    vertex(-52, 52);
    vertex(-25, 48);
    vertex(-32, 28);
    vertex(15, 12);
    vertex(82, -2);
    vertex(82, 8);
    vertex(12, 18);
    vertex(-20, 18);
    vertex(-45, 56);
    vertex(-88, 46);
    vertex(-130, 50);
    endShape(CLOSE);
    fill(235, 238, 242);
    beginShape();
    vertex(-130, -6);
    vertex(-65, -14);
    vertex(20, -16);
    vertex(82, -18);
    vertex(82, 8);
    vertex(12, 18);
    vertex(-20, 18);
    vertex(-32, 28);
    vertex(-25, 48);
    vertex(-52, 52);
    vertex(-85, 38);
    vertex(-130, 50);
    endShape(CLOSE);
    noFill();
    beginShape();
    vertex(-130, -6);
    vertex(-65, -14);
    vertex(82, -18);
    vertex(82, 8);
    vertex(12, 18);
    vertex(-20, 18);
    vertex(-32, 28);
    vertex(-25, 48);
    vertex(-52, 52);
    vertex(-85, 38);
    vertex(-130, 50);
    endShape(CLOSE);
    fill(38, 44, 54);
    rect(-125, -12, 42, 9, 3);
    fill(38, 44, 54);
    rect(-142, -10, 15, 64, 5);
    fill(240, 243, 246);
    stroke(38, 44, 54);
    ellipse(-54, 25, 20, 26);
    fill(38, 44, 54);
    ellipse(-115, 38, 6, 6);
    ellipse(-118, 20, 6, 6);
    ellipse(-62, 5, 7, 7);
    ellipse(68, -5, 7, 7);
    fill(48, 56, 70);
    rect(-28, 12, 22, 16, 4);
    fill(240, 243, 246);
    rect(-24, 15, 14, 10, 2);
    fill(38, 44, 54);
    line(-16, 15, -18, 22);
    fill(48, 56, 70);
    quad(-8, 12, 18, 12, 14, 38, -12, 38);
    fill(38, 44, 54);
    rect(-6, 20, 16, 12, 2);
    fill(48, 56, 70);
    rect(-45, -22, 65, 12, 2);
    fill(38, 44, 54);
    line(-25, -14, -20, -6);
    ellipse(-20, -4, 7, 7);
    fill(38, 44, 54);
    rect(-32, -28, 8, 8, 1);
    rect(12, -28, 8, 8, 1);
    fill(58, 68, 85);
    rect(-46, -37, 72, 11, 2);
    quad(-60, -43, -46, -38, -46, -25, -60, -20);
    quad(26, -38, 44, -44, 44, -19, 26, -25);
    fill(135, 145, 175);
    ellipse(-55, -31, 6, 15);
    ellipse(39, -31, 8, 20);
    fill(190, 200, 225);
    noStroke();
    ellipse(-54, -33, 3, 8);
    ellipse(40, -33, 4, 10);
    stroke(38, 44, 54);
    fill(38, 44, 54);
    rect(-14, -43, 10, 7, 1);

    popMatrix();
};

var drawTommyGunGraphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(38, 44, 54);
    strokeWeight(3.5);
    strokeJoin(ROUND);
    strokeCap(ROUND);
    pushMatrix();
    translate(0, -20);
    fill(245, 122, 52);
    beginShape();
    vertex(-58, 2);
    vertex(-72, 12);
    vertex(-100, 48);
    vertex(-138, 85);
    vertex(-120, 108);
    vertex(-90, 78);
    vertex(-68, 42);
    vertex(-52, 22);
    endShape(CLOSE);
    fill(222, 82, 38);
    beginShape();
    vertex(-138, 85);
    vertex(-120, 108);
    vertex(-90, 78);
    vertex(-68, 42);
    vertex(-85, 62);
    vertex(-115, 92);
    endShape(CLOSE);
    fill(34, 43, 56);
    quad(-138, 85, -120, 108, -125, 112, -143, 89);
    fill(34, 43, 56);
    ellipse(-62, 14, 6, 6);
    popMatrix();
    fill(245, 122, 52);
    beginShape();
    vertex(-25, 10);
    vertex(-8, 10);
    vertex(-10, 24);
    vertex(-4, 32);
    vertex(-12, 42);
    vertex(-6, 52);
    vertex(-18, 56);
    vertex(-28, 48);
    vertex(-22, 30);
    endShape(CLOSE);
    fill(222, 82, 38);
    beginShape();
    vertex(-18, 56);
    vertex(-28, 48);
    vertex(-22, 30);
    vertex(-25, 10);
    vertex(-28, 20);
    vertex(-25, 45);
    endShape(CLOSE);
    fill(52, 65, 82);
    quad(18, 12, 32, 12, 48, 58, 34, 58);
    fill(34, 43, 56);
    quad(25, 12, 32, 12, 48, 58, 41, 58);
    fill(45, 54, 68);
    rect(-18, 8, 25, 16, 4);
    fill(240, 243, 246);
    rect(-14, 12, 17, 8, 2);
    fill(34, 43, 56);
    ellipse(-6, 16, 5, 5);
    fill(52, 65, 82);
    rect(-62, -22, 88, 30, 3);
    fill(34, 43, 56);
    rect(-62, -7, 88, 15, 2);
    fill(78, 96, 118);
    rect(-50, -18, 22, 6, 2);
    fill(34, 43, 56);
    ellipse(-18, 2, 5, 5);
    ellipse(-10, 2, 5, 5);
    fill(52, 65, 82);
    ellipse(-25, -27, 14, 14);
    fill(34, 43, 56);
    ellipse(-25, -27, 6, 6);
    fill(34, 43, 56);
    rect(-58, -30, 18, 8, 2);
    fill(34, 43, 56);
    rect(26, -14, 115, 10, 1);
    fill(52, 65, 82);
    for (var i = 0; i < 9; i++) {
        rect(35 + (i * 7), -18, 3, 18);
    }
    fill(245, 122, 52);
    beginShape();
    vertex(75, -4);
    vertex(102, -4);
    vertex(108, 12);
    vertex(98, 20);
    vertex(106, 28);
    vertex(96, 36);
    vertex(82, 38);
    vertex(78, 25);
    vertex(84, 15);
    vertex(72, 8);
    endShape(CLOSE);
    fill(222, 82, 38);
    beginShape();
    vertex(82, 38);
    vertex(78, 25);
    vertex(84, 15);
    vertex(72, 8);
    vertex(75, -4);
    vertex(70, 8);
    vertex(74, 25);
    endShape(CLOSE);
    fill(34, 43, 56);
    rect(130, -22, 6, 8, 1);
    fill(52, 65, 82);
    rect(138, -18, 22, 18, 2);
    fill(34, 43, 56);
    rect(142, -18, 4, 18);
    rect(150, -18, 4, 18);

    popMatrix();
};

var drawBlasterGraphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(42, 48, 55);
    strokeWeight(4);
    strokeJoin(ROUND);
    strokeCap(ROUND);
    fill(50, 62, 74);
    rect(30, 8, 28, 10, 3);
    pushMatrix();
    translate(68, 40);
    rotate(0.38);
    fill(52, 122, 140);
    rect(-20, 18, 40, 12, 4);
    fill(158, 224, 52);
    rect(-20, -16, 40, 17);
    fill(112, 185, 35);
    rect(-20, 1, 40, 17);
    noFill();
    rect(-20, -16, 40, 34, 4);
    fill(118, 192, 204);
    rect(-20, -24, 40, 8, 3);
    popMatrix();
    fill(118, 192, 204);
    rect(40, -32, 60, 16);
    fill(52, 122, 140);
    rect(40, -16, 60, 16);
    noFill();
    rect(40, -32, 60, 32, 3);
    fill(118, 192, 204);
    rect(100, -30, 16, 10, 2);
    fill(52, 122, 140);
    rect(100, -12, 12, 6, 2);
    fill(242, 115, 54);
    quad(-55, -5, -25, -5, -28, 30, -60, 30);
    fill(224, 72, 46);
    quad(-60, 30, -28, 30, -32, 65, -65, 65);
    noFill();
    beginShape();
    vertex(-55, -5);
    vertex(-25, -5);
    vertex(-32, 65);
    vertex(-65, 65);
    endShape(CLOSE);
    fill(50, 62, 74);
    quad(-38, 2, -25, 2, -29, 42, -40, 42);
    fill(50, 62, 74);
    rect(-68, 65, 38, 8, 3);
    fill(224, 72, 46);
    rect(-25, 0, 30, 22, 4);
    fill(35, 44, 53);
    rect(-20, 5, 20, 12, 2);
    fill(50, 62, 74);
    triangle(-14, 5, -8, 5, -14, 14);
    fill(242, 115, 54);
    beginShape();
    vertex(-92, -36);
    vertex(45, -40);
    vertex(45, -20);
    vertex(-95, -20);
    endShape(CLOSE);
    fill(224, 72, 46);
    beginShape();
    vertex(-95, -20);
    vertex(45, -20);
    vertex(42, 0);
    vertex(-90, 0);
    endShape(CLOSE);
    noFill();
    beginShape();
    vertex(-92, -36);
    vertex(45, -40);
    vertex(42, 0);
    vertex(-90, 0);
    endShape(CLOSE);
    fill(118, 192, 204);
    rect(-100, -36, 10, 32, 4);
    fill(250, 160, 90);
    noStroke();
    rect(-85, -37, 125, 3, 1);
    stroke(42, 48, 55);
    fill(50, 62, 74);
    rect(-65, -27, 75, 14, 7);
    fill(50, 62, 74);
    ellipse(0, -20, 32, 32);
    fill(118, 192, 204);
    ellipse(0, -20, 24, 24);
    fill(35, 44, 53);
    ellipse(0, -20, 17, 17);
    fill(158, 224, 52);
    ellipse(0, -20, 12, 12);
    fill(242, 115, 54);
    rect(28, -44, 10, 58, 5);

    popMatrix();
};

var drawRifleGraphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(35, 40, 52);
    strokeWeight(3.5);
    strokeJoin(ROUND);
    strokeCap(ROUND);
    fill(45, 52, 75);
    quad(-135, -10, -75, -12, -75, 18, -135, 58);
    fill(32, 36, 50);
    rect(-142, -10, 12, 65, 3);
    fill(32, 36, 50);
    quad(-120, 20, -95, 10, -90, 22, -112, 38);
    fill(225, 50, 80);
    rect(-75, -10, 16, 20, 1);
    fill(40, 46, 68);
    beginShape();
    vertex(-38, 10);
    vertex(-20, 10);
    vertex(-28, 56);
    vertex(-48, 52);
    vertex(-42, 32);
    endShape(CLOSE);
    fill(32, 36, 50);
    ellipse(-33, 30, 8, 18);
    fill(45, 52, 75);
    rect(-20, 8, 22, 16, 3);
    fill(240, 243, 246);
    rect(-16, 12, 14, 8, 2);
    fill(32, 36, 50);
    strokeWeight(3);
    line(-10, 12, -13, 18);
    strokeWeight(3.5);
    fill(48, 56, 80);
    quad(0, 12, 22, 12, 36, 65, 12, 65);
    fill(32, 36, 50);
    line(8, 25, 26, 25);
    line(11, 38, 29, 38);
    line(14, 51, 32, 51);
    fill(52, 60, 85);
    rect(-60, -22, 72, 34, 3);
    fill(225, 50, 80);
    rect(-22, -22, 30, 14);
    fill(32, 36, 50);
    rect(-50, -12, 20, 8, 2);
    ellipse(-12, -2, 7, 7);
    fill(40, 46, 68);
    rect(-52, -30, 10, 8, 2);
    fill(38, 44, 62);
    for (var r = 0; r < 7; r++) {
        rect(-40 + (r * 7), -26, 4, 4);
    }
    fill(52, 60, 85);
    rect(12, -20, 80, 28, 3);
    fill(38, 44, 62);
    for (var i = 0; i < 5; i++) {
        rect(18 + (i * 14), -22, 8, 32, 2);
    }
    fill(38, 44, 62);
    rect(92, -10, 52, 10, 1);
    fill(45, 52, 75);
    beginShape();
    vertex(98, -10);
    vertex(108, -32);
    vertex(118, -32);
    vertex(116, -10);
    endShape(CLOSE);
    fill(240, 243, 246);
    ellipse(111, -21, 6, 8);
    fill(32, 36, 50);
    rect(144, -14, 32, 18, 3);
    line(152, -14, 152, 4);
    line(162, -14, 162, 4);

    popMatrix();
};


var drawPumpShotgunGraphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(38, 44, 54);
    strokeWeight(3.5);
    strokeJoin(ROUND);
    strokeCap(ROUND);
    fill(42, 50, 64);
    rect(28, -16, 112, 9, 2);
    fill(58, 70, 90);
    rect(28, -5, 96, 8, 2);
    fill(34, 40, 52);
    rect(134, -22, 14, 24, 3);
    fill(58, 70, 90);
    rect(138, -22, 3, 24);
    fill(34, 40, 52);
    triangle(136, -22, 142, -31, 148, -22);
    fill(245, 130, 40);
    beginShape();
    vertex(-40, -10);
    vertex(-100, -2);
    vertex(-126, 6);
    vertex(-133, 34);
    vertex(-114, 41);
    vertex(-92, 27);
    vertex(-62, 23);
    vertex(-40, 22);
    endShape(CLOSE);
    fill(222, 98, 28);
    beginShape();
    vertex(-133, 34);
    vertex(-114, 41);
    vertex(-92, 27);
    vertex(-62, 23);
    vertex(-40, 22);
    vertex(-40, 14);
    vertex(-64, 15);
    vertex(-94, 18);
    vertex(-124, 30);
    endShape(CLOSE);
    noFill();
    stroke(255, 170, 80);
    strokeWeight(2);
    ellipse(-92, 12, 34, 20);
    ellipse(-92, 12, 16, 8);
    ellipse(-62, 8, 20, 12);
    stroke(38, 44, 54);
    strokeWeight(3.5);
    fill(34, 40, 52);
    quad(-126, 6, -121, 4, -127, 40, -133, 34);
    fill(245, 130, 40);
    beginShape();
    vertex(-46, 16);
    vertex(-22, 16);
    vertex(-30, 48);
    vertex(-52, 44);
    endShape(CLOSE);
    noFill();
    stroke(255, 170, 80);
    strokeWeight(2);
    ellipse(-37, 32, 12, 18);
    stroke(38, 44, 54);
    strokeWeight(3.5);
    fill(52, 65, 82);
    rect(-22, 12, 28, 16, 5);
    fill(240, 243, 246);
    rect(-17, 16, 18, 8, 2);
    fill(38, 44, 54);
    line(-8, 16, -11, 22);
    fill(52, 65, 82);
    beginShape();
    vertex(-44, -18);
    vertex(-10, -22);
    vertex(34, -18);
    vertex(34, 14);
    vertex(-44, 14);
    endShape(CLOSE);
    fill(70, 86, 106);
    beginShape();
    vertex(-44, -18);
    vertex(-10, -22);
    vertex(34, -18);
    vertex(34, -10);
    vertex(-44, -10);
    endShape(CLOSE);
    fill(34, 40, 52);
    rect(-22, -12, 30, 5, 2);
    fill(34, 40, 52);
    ellipse(-30, 4, 6, 6);
    fill(245, 130, 40);
    rect(54, -2, 52, 24, 9);
    fill(222, 98, 28);
    rect(54, 12, 52, 10, 5);
    noFill();
    rect(54, -2, 52, 24, 9);
    stroke(255, 170, 80);
    strokeWeight(2);
    ellipse(80, 8, 28, 12);
    ellipse(80, 8, 12, 5);
    stroke(38, 44, 54);
    strokeWeight(3.5);
    fill(34, 40, 52);
    rect(40, 3, 16, 6, 2);

    popMatrix();
};

var drawRocketLauncherGraphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(38, 44, 66);
    strokeWeight(4);
    strokeJoin(ROUND);
    strokeCap(ROUND);
    fill(48, 56, 86);
    beginShape();
    vertex(-125, -8);
    vertex(-98, -20);
    vertex(-60, -20);
    vertex(-60, 14);
    vertex(-82, 14);
    vertex(-104, 8);
    vertex(-125, 8);
    endShape(CLOSE);
    fill(240, 243, 246);
    rect(-108, -4, 24, 6, 2);
    fill(48, 56, 86);
    beginShape();
    vertex(-42, 14);
    vertex(-18, 14);
    vertex(-28, 58);
    vertex(-54, 52);
    endShape(CLOSE);
    fill(48, 56, 86);
    rect(-20, 12, 30, 18, 4);
    fill(240, 243, 246);
    rect(-15, 16, 20, 10, 2);
    fill(38, 44, 66);
    line(-6, 16, -9, 23);
    fill(48, 56, 86);
    quad(36, 14, 54, 14, 52, 42, 34, 42);
    fill(238, 242, 248);
    rect(-62, -28, 112, 42, 6);
    fill(238, 242, 248);
    rect(42, -34, 62, 50, 9);
    noStroke();
    fill(206, 214, 228);
    rect(-58, 6, 104, 6, 3);
    rect(46, 8, 54, 6, 3);
    fill(226, 62, 84);
    quad(-18, -26, -4, -26, 8, 12, -6, 12);
    quad(14, -26, 28, -26, 40, 12, 26, 12);
    stroke(38, 44, 66);
    noFill();
    rect(-62, -28, 112, 42, 6);
    rect(42, -34, 62, 50, 9);
    fill(48, 56, 86);
    rect(-52, -14, 30, 8, 4);
    rect(58, -16, 28, 9, 4);
    fill(226, 62, 84);
    beginShape();
    vertex(104, -34);
    vertex(124, -30);
    vertex(138, -16);
    vertex(138, 0);
    vertex(124, 12);
    vertex(104, 16);
    endShape(CLOSE);
    noStroke();
    fill(255, 130, 150);
    beginShape();
    vertex(106, -30);
    vertex(122, -27);
    vertex(133, -16);
    vertex(120, -14);
    vertex(106, -14);
    endShape(CLOSE);
    stroke(38, 44, 66);
    strokeWeight(4);
    fill(48, 56, 86);
    rect(-50, -36, 40, 8, 2);
    fill(58, 68, 100);
    rect(-58, -50, 52, 14, 3);
    quad(-6, -52, 6, -55, 6, -31, -6, -34);
    fill(150, 200, 235);
    ellipse(4, -43, 6, 18);
    fill(48, 56, 86);
    quad(-58, -50, -66, -48, -66, -38, -58, -36);

    popMatrix();
};
var drawSMGTop = function() {
    stroke(38, 44, 54);
    strokeWeight(3);
    strokeJoin(ROUND);
    fill(52, 65, 82);
    rect(2, -5, 14, 10, 2);
    fill(255, 115, 20);
    rect(14, -7, 32, 14, 3);
    noStroke();
    fill(255, 175, 30);
    rect(17, -5, 26, 4, 1);
    stroke(38, 44, 54);
    fill(42, 50, 64);
    rect(20, -2, 22, 4, 1);
    fill(52, 65, 82);
    rect(34, -8, 9, 16, 3);
    fill(42, 50, 64);
    rect(45, -3, 5, 6, 1);
    fill(52, 65, 82);
    rect(49, -5, 5, 10, 1);
};

var drawP90Top = function() {
    stroke(42, 48, 58);
    strokeWeight(3);
    strokeJoin(ROUND);
    fill(45, 50, 62);
    rect(2, -8, 7, 16, 2);
    fill(252, 250, 230);
    rect(7, -8, 36, 16, 4);
    noStroke();
    fill(185, 215, 235);
    rect(10, -2, 30, 5);
    stroke(42, 48, 58);
    fill(65, 70, 82);
    rect(14, -6, 20, 12, 3);
    fill(240, 243, 246);
    rect(18, -3, 12, 6, 2);
    fill(62, 68, 80);
    rect(42, -3, 8, 6, 1);
    fill(72, 78, 92);
    rect(48, -5, 6, 10, 1);
};

var drawSniperTop = function() {
    stroke(38, 44, 54);
    strokeWeight(3);
    strokeJoin(ROUND);
    fill(38, 44, 54);
    rect(0, -7, 5, 14, 2);
    fill(235, 238, 242);
    rect(3, -5, 24, 10, 3);
    fill(48, 56, 70);
    rect(26, -5, 22, 10, 2);
    fill(48, 56, 70);
    rect(46, -2, 32, 5, 1);
    fill(38, 44, 54);
    rect(75, -4, 5, 9, 1);
    fill(58, 68, 85);
    rect(23, -4, 28, 8, 3);
    fill(135, 145, 175);
    ellipse(51, 0, 5, 11);
    ellipse(23, 0, 4, 9);
};

var drawTommyTop = function() {
    stroke(38, 44, 54);
    strokeWeight(3);
    strokeJoin(ROUND);
    fill(245, 122, 52);
    rect(0, -5, 18, 10, 3);
    fill(52, 65, 82);
    rect(16, -7, 26, 14, 3);
    fill(34, 43, 56);
    ellipse(24, -9, 6, 6);
    fill(34, 43, 56);
    rect(40, -3, 22, 6, 1);
    fill(52, 65, 82);
    for (var tf = 0; tf < 4; tf++) {
        rect(42 + (tf * 5), -5, 2, 10);
    }
    fill(245, 122, 52);
    rect(36, -6, 13, 12, 4);
    fill(52, 65, 82);
    rect(59, -5, 5, 10, 1);
};

var drawBlasterTop = function() {
    stroke(42, 48, 55);
    strokeWeight(3);
    strokeJoin(ROUND);
    fill(158, 224, 52);
    rect(16, -17, 16, 9, 3);
    fill(118, 192, 204);
    rect(16, -19, 16, 4, 2);
    fill(242, 115, 54);
    rect(4, -8, 34, 16, 4);
    noStroke();
    fill(250, 160, 90);
    rect(7, -6, 28, 3, 1);
    stroke(42, 48, 55);
    fill(118, 192, 204);
    ellipse(20, 0, 13, 13);
    fill(158, 224, 52);
    ellipse(20, 0, 6, 6);
    fill(118, 192, 204);
    rect(36, -6, 16, 12, 2);
    fill(52, 122, 140);
    rect(50, -4, 8, 8, 2);
};

var drawRifleTop = function() {
    stroke(35, 40, 52);
    strokeWeight(3);
    strokeJoin(ROUND);
    fill(32, 36, 50);
    rect(0, -7, 4, 14, 1);
    fill(45, 52, 75);
    rect(3, -6, 14, 12, 2);
    fill(52, 60, 85);
    rect(15, -7, 24, 14, 3);
    fill(225, 50, 80);
    rect(24, -7, 8, 14, 1);
    fill(52, 60, 85);
    rect(37, -6, 18, 12, 2);
    fill(38, 44, 62);
    rect(41, -6, 3, 12);
    rect(48, -6, 3, 12);
    fill(38, 44, 62);
    rect(54, -3, 8, 6, 1);
    fill(32, 36, 50);
    rect(60, -5, 10, 10, 2);
};

var drawPumpTop = function() {
    stroke(38, 44, 54);
    strokeWeight(3);
    strokeJoin(ROUND);
    fill(245, 130, 40);
    rect(0, -6, 18, 12, 4);
    noFill();
    stroke(255, 170, 80);
    strokeWeight(1.5);
    ellipse(9, 0, 10, 6);
    stroke(38, 44, 54);
    strokeWeight(3);
    fill(52, 65, 82);
    rect(16, -7, 22, 14, 3);
    fill(34, 40, 52);
    rect(22, -2, 10, 4, 1);
    fill(42, 50, 64);
    rect(36, -5, 34, 5, 1);
    fill(58, 70, 90);
    rect(36, 0, 28, 5, 1);
    fill(245, 130, 40);
    rect(44, -7, 17, 14, 6);
    noFill();
    stroke(255, 170, 80);
    strokeWeight(1.5);
    ellipse(52, 0, 9, 5);
    stroke(38, 44, 54);
    strokeWeight(3);
    fill(34, 40, 52);
    rect(67, -6, 6, 12, 2);
};

var drawRocketTop = function() {
    stroke(32, 36, 50);
    strokeWeight(3);
    strokeJoin(ROUND);
    fill(235, 130, 30);
    triangle(8, -7, -10, 0, 8, 7);
    fill(250, 205, 45);
    triangle(8, -4, -3, 0, 8, 4);
    fill(54, 60, 84);
    rect(6, -9, 48, 18, 4);
    noStroke();
    fill(78, 86, 112);
    rect(9, -7, 42, 4, 2);
    stroke(32, 36, 50);
    fill(150, 160, 175);
    rect(16, -14, 5, 6, 1);
    rect(26, -14, 5, 6, 1);
    rect(36, -14, 5, 6, 1);
    fill(70, 150, 230);
    ellipse(52, 0, 28, 28);
    noStroke();
    fill(150, 205, 250);
    ellipse(48, -5, 13, 13);
};

var drawWeaponTopDetails = function(name) {
    if (name === "SMG") {
        stroke(31,39,50);strokeWeight(2);fill(39,51,63);
        rect(-4,-5,13,10,2);rect(25,7,10,12,2);
        noStroke();fill(255,201,92);rect(21,-5,16,3,1);
        fill(35,39,47);rect(50,-7,7,14,2);
    } else if (name === "P90") {
        noStroke();fill(218,240,246);ellipse(25,0,37,20);
        fill(41,54,73);rect(14,-6,23,12,5);
        fill(106,203,234);rect(16,-4,18,3,2);
        stroke(36,46,55);strokeWeight(2);fill(34,37,52);
        rect(42,-3,14,6,2);ellipse(8,0,7,13);
    } else if (name === "Sniper") {
        stroke(35,43,53);strokeWeight(2);
        fill(242,243,245);rect(5,-6,23,12,5);
        fill(45,55,65);rect(39,-3,45,6,1);
        fill(72,91,111);rect(22,-5,34,10,4);
        fill(137,192,232);ellipse(22,0,7,12);ellipse(55,0,8,12);
        stroke(45,53,58);line(48,-8,45,-14);line(49,8,46,14);
    } else if (name === "Tommy Gun") {
        stroke(40,46,54);strokeWeight(2);
        fill(177,93,46);rect(-3,-6,24,12,4);
        fill(46,53,68);rect(18,-8,29,16,3);
        fill(52,56,66);ellipse(31,7,25,23);
        fill(91,96,106);ellipse(31,7,13,12);
        fill(54,64,73);rect(46,-4,22,8,2);
        fill(255,196,108);rect(2,-2,13,4,2);
    } else if (name === "Blaster") {
        noStroke();fill(239,119,71);rect(5,-11,36,22,6);
        fill(119,213,231);ellipse(24,0,17,17);
        fill(175,237,59);ellipse(24,0,9,9);
        fill(65,88,110);rect(39,-9,18,18,4);
        fill(120,228,239);rect(45,-5,10,10,2);
        fill(171,226,63);rect(11,-19,17,9,3);
    } else if (name === "Rifle") {
        stroke(30,36,48);strokeWeight(2);
        fill(42,52,72);rect(2,-7,16,14,2);rect(16,-8,27,16,2);
        fill(218,65,88);rect(25,-8,9,16,2);
        fill(37,46,58);rect(43,-5,32,10,2);
        fill(70,86,104);rect(51,-7,12,14,2);
        fill(44,49,54);rect(66,-4,18,8,3);
        noStroke();fill(255,185,192);rect(26,-6,6,2,1);
    } else if (name === "Pump Shotgun") {
        stroke(38,42,50);strokeWeight(2);
        fill(182,100,54);rect(2,-7,22,14,6);
        fill(41,53,64);rect(20,-8,25,16,3);
        fill(43,49,58);rect(42,-5,37,4,1);rect(42,1,37,4,1);
        fill(219,133,65);rect(46,-8,20,16,6);
        stroke(255,207,115);strokeWeight(1.5);
        line(51,-4,51,5);line(57,-4,57,5);
    } else if (name === "Rocket Launcher") {
        noStroke();fill(51,57,76);rect(7,-11,46,22,7);
        fill(69,173,216);ellipse(53,0,28,28);
        fill(181,225,241);ellipse(48,-5,13,11);
        fill(247,165,58);triangle(9,-12,-4,-17,2,-2);
        triangle(9,12,-4,17,2,2);
        fill(100,115,133);rect(14,-13,8,26,3);
        rect(34,-13,8,26,3);
    } else if (name === "Healing Gun") {
        stroke(41,99,97);strokeWeight(2);
        fill(242,251,246);rect(6,-12,33,24,7);
        fill(58,185,169);rect(38,-8,22,16,5);
        fill(34,101,108);rect(56,-5,8,10,3);
        fill(74,221,175);rect(14,-17,18,8,3);
        noStroke();fill(244,255,255);rect(22,-9,6,17,1);
        rect(16,-3,18,6,1);
        fill(115,235,208);ellipse(60,0,8,8);
    }
};
var drawGunTop = function(name) {
    if (name === "SMG") {
        drawSMGTop();
    } else if (name === "P90") {
        drawP90Top();
    } else if (name === "Sniper") {
        drawSniperTop();
    } else if (name === "Tommy Gun") {
        drawTommyTop();
    } else if (name === "Blaster") {
        drawBlasterTop();
    } else if (name === "Rifle") {
        drawRifleTop();
    } else if (name === "Pump Shotgun") {
        drawPumpTop();
    } else if (name === "Rocket Launcher") {
        drawRocketTop();
    } else if (name === "Healing Gun") {
    }
    drawWeaponTopDetails(name);
};

        startGame = function() {
    inMenu = false;
    editingName=false;
    menuKeys=[];
    if (nickname.replace(/ /g,"").length===0) { nickname="Player"; }
    var randomWeaponName;
    var filterLoot;
    var randomRarity;
    var randomAmmoType;
    var dropCrateLoot;
    var dropAmmoLoot;
    var addParticles;
    var buildHouse;
    var buildWindows;
    var pointInRect;
    var pushOutOfRect;
    var collideHouses;
    var bulletHitsHouse;
    var nearView;
    var viewReachX;
    var viewReachY;
    var inWorld;
    var outsideHouses;
    var worldPosition;
    var populateMassiveWorld;
    var addWorldCell;
    var rebuildWorldCells;
    var getWorldCell;
    var drawSupplyChest;
    var openSupplyChest;
    var drawChests;
    var riverAt;
    var roadAt;
    var terrainHash;
    var drawRibbon;
    var drawGround;
    var drawTree;
    var drawRock;
    var drawBush;
    var drawCrate;
    var drawAmmoCrate;
    var drawGlockGraphic;
    var drawHealingGunGraphic;
    var drawGunGraphic;
    var drawGunCentered;
    var explode;
    var drawBlasts;
    var updateHealingShot;
    var updateAndDrawBullets;
    var drawDroppedItems;
    var updateDroppedPickups;
    var updateAndDrawParticles;
    var drawHouse;
    var drawHouses;
    var updateRoof;
    var drawRoof;
    var drawRoofs;
    var drawMinimap;
    var addXP;
    var hotbarSlotAt;
    var consumeSlot;
    var throwProjectile;
    var useSelectedItem;
    var circleRect;
    var botBlocked;
    var segmentRect;
    var segmentCircle;
    var botLineClear;
    var hiddenInBush;
    var botCanSee;
    var botPathfind;
    var botTeamSize;
    var makeBots;
    var findBotTarget;
    var botWantsLoot;
    var findBotLoot;
    var botPickup;
    var botRefreshWeapon;
    var consumeBotItem;
    var botCrateGoal;
    var botMoveToward;
    var botFire;
    var spawnNextZombieWave;
    var updateBots;
    var drawFighter;
    var resolveFighterCollisions;
    var drawBots;
    var updateStorm;
    var drawStormRing;
    var updateThrowables;
    var drawThrownItems;
    var drawCombatHUD;
    var drawEndScreen;
    var wallPreview;
    var canPlaceWall;
    var drawBuiltWalls;
    var drawPause;
    var runGame;
    var drawPlane;
    var drawSkydiver;
    var updateDrop;
    var drawDrop;
    var MAX_HP = matchSettings.health;
    var paused = false;
    var pauseLatch = false;
    var buildMode = false;
    var buildStone = false;
    var buildVertical = false;
    var builtWalls = [];
    var squadOrder = 0;
    var orderNames=["FOLLOW ME","HOLD POSITION","RALLY HERE","ATTACK AREA","SCOUT AHEAD","FIND SUPPLIES","TAKE COVER","DEFEND ME","REVIVE TEAM","SAFE ZONE","REQUEST ITEM"];
    var chatOpen=false;
    var chatAimX=0,chatAimY=0;
    var squadChat=[];
    var chatNext=0;
    var playerDowned=false;
    var playerBleed=1800;
    var playerRevive=0;
    var playerReviveWait=0;
    var playerSafeUntil=0;
    var playerReviveTarget=null;
    var playerRescue={player:true,x:0,y:0,downed:false,reviveProgress:0};
    var impulseVX=0,impulseVY=0;
    var looseMotion=[];
    var squadSay;
    var squadPick;
    var issueCommand;
    var drawSquadChat;
    var drawSquadPanel;
    var requestTeammateItem;
    var requestChooserOpen=false;
    var requestChooserIndex=0;
    var openRequestChooser;
    var closeRequestChooser;
    var chooseRequestItem;
    var requestChooserAt;
    var drawRequestChooser;
    var updateSquad;
    var finishRevive;
    var nearestDowned;
    var safeDestination;
    var impulseBurst;
    var updateLooseMotion;
    var interactionClear;
    var orderX = 0;
    var orderY = 0;
    var placeWall;
    var returnToMenu;
    var damagePlayer;
    var damageBot;
    var dropSelectedItem;
    var quickGrenade;
    var quickHeal;
    var botCanSeePlayer;
var px = 200;
var py = 200;
var playerSpeed = 3.8;
var bodySize = 60;
var handSize = 22;

var keys = [];

var isPunching = false;
var punchProgress = 0;
var activeHand = 0;
var hasHitTarget = false;

var woodCount = 0;
var stoneCount = 0;
var ammo = { small: 0, medium: 0, shell: 0, large: 0 };

var bullets = [];
var shootCooldown = 0;
var recoil = 0;
var muzzleFlashTimer = 0;

var droppedItems = [
    { x: 60, y: -60, type: "ammo", ammoType: "small", amount: 30 },
    { x: 260, y: 20, type: "ammo", ammoType: "medium", amount: 30 },
    { x: -130, y: 150, type: "ammo", ammoType: "shell", amount: 12 },
    { x: 470, y: 20, type: "ammo", ammoType: "small", amount: 30 },
    { x: 180, y: 520, type: "ammo", ammoType: "large", amount: 5 },
    { x: -110, y: 300, type: "ammo", ammoType: "medium", amount: 30 },
    { x: 720, y: 420, type: "ammo", ammoType: "shell", amount: 12 },
    { x: 300, y: -170, type: "ammo", ammoType: "small", amount: 30 },
    { x: 180, y: 310, type: "special", name: "Medkit", rarity: 0 },
    { x: 670, y: 390, type: "special", name: "Shield Potion", rarity: 0 },
    { x: -100, y: -100, type: "special", name: "Grenade", rarity: 0 },
    { x: 400, y: -190, type: "special", name: "Impulse", rarity: 0 },
    { x: 515, y: 200, type: "weapon", name: "Healing Gun", rarity: 1 },
    { x: -360, y: 320, type: "weapon", name: "Rifle", rarity: 0 },
    { x: 905, y: 360, type: "weapon", name: "SMG", rarity: 0 },
    { x: 200, y: -350, type: "weapon", name: "Glock", rarity: 0 }
];
var lootCells = {};
var LOOT_CELL = 320;
var LOOT_EXTENT = 125; // loot
var inventory = [{ name: "Fists", rarity: 0 }];
var activeSlot = 0;
var playerHP = MAX_HP;
var playerShield = 0;
var playerKills = 0;
var hurtFlash = 0;
var matchFrames = 0;
var gameResult = "";
var bots = [];
var killFeed = [];
var botsMade = false;
var nextBotID = 0;
var noiseX = 0;
var noiseY = 0;
var noiseFrame = -10000;
var thrownItems = [];
var dragSlot = -1;
var zoomFactor = 1;
var WORLD_HALF=selectedMode==="Blitz"?3600:16000;
var WORLD_SIZE = WORLD_HALF * 2;
var GRID_CELL = 320;
var worldCells = {};
var worldCollisionDirty=false;
var worldLoading=true;
var worldTasks=[];
var worldStage=0;
var worldCursor=0;
var generationDone=0;
var generationTotal=0;
var loadPhase="Terrain";
var worldIndexLoading=false;
var indexGroups=[];
var indexGroup=0;
var indexCursor=0;
var indexDone=0;
var indexTotal=0;
var repairCursor=0;
var repairItems=[];
var placementCells={};
var collisionRevision=0;
var blockCache={};
var blockFrame=-1;
var blockRevision=-1;
var blockCount=0;
var viewObjects={trees:[],rocks:[],crates:[],ammoCrates:[],chests:[],bushes:[],houses:[],barriers:[]};
var viewSerial=0;
var collisionStats={rebuilds:0,indexed:0,removed:0,cellWrites:0,maxIndexBatch:0,maxGenerationBatch:0};
var pumpWorld;
var pumpWorldIndex;
var indexWorldObject;
var removeWorldObject;
var placementAdd;
var placementQuery;
var lootAdd;
var spawnLoot;
var takeLoot;
var lootRekey;
var queryLoot;
var propCells={};
var propSerial=0;
var propRadius;
var propPlaceRadius;
var propAdd;
var propRemove;
var propQuery;
var propBlocked;
var houseOverlapsProp;
var supplySite;
var supplyFits;
var portalSite;
var dryStormSpot;
var takeBotName;
var botNamePool=[];
var botNameUsed={};
var prepareView;
var drawLoading;
var botSpawnState=null;
var dropLeaders={},dropReservations=[];
var groundedBot;
var chooseDropSite;
var updateBotDrops;
var drawAirborneBots;
var advanceFlight;
var landingKit;
var pickupBonus;
var reloadDuration;
var sprintTick;
var botBeginUse;
var updateBotActions;
var stormDamage;
var PUNCH_STEP=0.16;
var MELEE_FRAMES=ceil(1/PUNCH_STEP);
var botSwapIndex;
var canBotInteract;
var playerSprintState={stamina:100,sprintWait:0,sprintLocked:false};
var spawnOneBot;
var pumpBots;
var zombieSpawnQueue=[];
var zombieStartFrame=-1;
var pumpZombies;
var enemyRescues;
var botSupplies;
var pumpSpriteCache;
var vectorGun;
var drawLootAmmo;
var stormX = 0;
var stormY = 0;
var stormDelay=selectedMode==="Blitz"?600:1800;
var stormStart=selectedMode==="Blitz"?5200:23000;
var stormShrink=1.35;
var compounds=[];
var mapBarriers=[];
var bridges=[];
var mapScale=WORLD_HALF/16000;
var lakes=[{x:-10500*mapScale,y:10500*mapScale,r:max(260,1100*mapScale)},{x:10300*mapScale,y:-10300*mapScale,r:max(220,900*mapScale)}];
var regionNames=["FROST RIDGE","PINE HIGHLANDS","EMBER WASTES","WESTERN FARMS","CENTRAL CITY","EASTERN WORKS","MYSTIC GROVE","GREEN VALLEY","COASTAL OUTPOST"];
var regionColors=[[195,215,220],[62,110,77],[164,102,76],[136,155,85],[112,132,116],[126,127,116],[122,103,154],[101,153,83],[190,179,121]];
var regionTreeKinds=[4,1,2,2,0,2,1,0,4];
var zoneAt;
var branchAt;
var waterAt;
var drawDistricts;
var drawCompounds;
var drawMapBarriers;
var addMapHouse;
var mapPositionClear;
var botSupplyGoal;
var squadGoal;
var botStormGoal;
var squadSupplyGoal;
var clipCapacity;
var loadClip;
var startReload;
var beginUse;
var cancelUse;
var updateActions;
var drawActionHUD;
var drawLootTip;
var drawLandmarks;
var usePortal;
var createStormPlan;
var stormStatus;
var itemName;
var floatingNumbers=[];
var reloadItem=null;
var reloadFrames=0;
var reloadTotal=0;
var useItem=null;
var throwPoseFrames=0;
var throwPoseName="";
var playerUseFX={life:0,shield:false,value:0};
var playerVisual;
var botVisual;
var drawHeldItem;
var drawReloadProp;
var drawUseFeedback;
var movementHeld;
var useFrames=0;
var useTotal=0;
var useX=0;
var useY=0;
var portalCooldown=0;
var portals=[];
var stormPlan=[];
var stormPhase="WAIT";
var stormRemaining=1800;
var stormNextX=0;
var stormNextY=0;
var stormNextRadius=16000;
var stormRound=1;
var botNeedsLoot;
var stormRadius=stormStart;
var zombieWave = 1;
var zombieIntermission = 0;

var promptMessage = "";
var promptTimer = 0;

var particles = [];
var stamina = 100;
var sprinting = false;
var playerVX=0;
var solidSerial=0;
var collectSolids;
var rectHitTime;
var circleHitTime;
var solidRay;
var moveBody;
var findFreeSpot;
var findRoomSpot;
var damageSolid;
var buildInterior;
var drawInterior;
var toggleDoor;
var repairWorldLoot;
var playerVY=0;
var pathBudget=2;
var tacticBudget=8;
var botRange;
var teamClearShot;
var botTactic;
var botShareAlert;
var botMaxHP;
var botOrderGoal;
var sprintLocked = false;
var sprintWait = 0;
var stepDistance = 0;
var waypoint = null;
var drawDetailGround;
var drawWaypoint;
var drawExtraHUD;
var drawLootAccent;
var blasts = [];
var phase = "plane";
var jumpRequested = false;
var mapCX = 0;
var mapCY = 0;
var planeAngle = random(0, 360);
var planeSpeed=selectedMode==="Blitz"?22:42;
var planeTravel = 0;
var planeMax=selectedMode==="Blitz"?6500:30000;
var planeX = mapCX - cos(planeAngle) * (planeMax / 2);
var planeY = mapCY - sin(planeAngle) * (planeMax / 2);
var fx = planeX;
var fy = planeY;
var fvx = 0;
var fvy = 0;
var fallTimer = 0;
var fallTotal = 170;
var chuteTime = 50;
px = planeX;
py = planeY;

randomWeaponName = function() {
    if (matchSettings.weaponSet > 0 && matchSettings.weaponSet < 4) {
        return weaponPools[matchSettings.weaponSet][0];
    }
    var total = 0;
    for (var wi = 0; wi < weaponNames.length; wi++) {
        total += weaponStats[weaponNames[wi]].weight;
    }
    var roll = random(0, total);
    for (var wj = 0; wj < weaponNames.length; wj++) {
        roll -= weaponStats[weaponNames[wj]].weight;
        if (roll <= 0) {
            return weaponNames[wj];
        }
    }
    return weaponNames[0];
};

filterLoot = function() {
    if (matchSettings.weaponSet === 4) {
        for (var i=droppedItems.length-1;i>=0;i--) {
            if (droppedItems[i].type === "weapon" || droppedItems[i].type === "ammo") {
                takeLoot(droppedItems[i]);
            }
        }
    } else if (matchSettings.weaponSet > 0) {
        for (var j=0;j<droppedItems.length;j++) {
            var it=droppedItems[j];
            if (it.type === "weapon") { it.name=weaponPools[matchSettings.weaponSet][0]; }
            if (it.type === "ammo") { it.ammoType=weaponStats[weaponPools[matchSettings.weaponSet][0]].ammo; }
        }
    }
};

randomRarity = function() {
    var total = 0;
    for (var ri = 0; ri < rarityWeight.length; ri++) {
        total += rarityWeight[ri];
    }
    var roll = random(0, total);
    for (var rj = 0; rj < rarityWeight.length; rj++) {
        roll -= rarityWeight[rj];
        if (roll <= 0) {
            return rj;
        }
    }
    return 0;
};

randomAmmoType = function() {
    return ammoTypes[floor(random(0, ammoTypes.length))];
};
// loot
lootAdd = function(item) {
    var key=floor(item.x/LOOT_CELL)+","+floor(item.y/LOOT_CELL);
    item.lootKey=key;
    if (!lootCells[key]) { lootCells[key]=[]; }
    lootCells[key].push(item);
};
spawnLoot = function(item) {
    droppedItems.push(item);
    lootAdd(item);
    return item;
};
takeLoot = function(item) {
    item.taken=true;
    var list=lootCells[item.lootKey];
    if (list) {
        for (var i=list.length-1;i>=0;i--) { if (list[i]===item) { list.splice(i,1); } }
    }
    for (var j=droppedItems.length-1;j>=0;j--) {
        if (droppedItems[j]===item) { droppedItems.splice(j,1); }
    }
};
lootRekey = function(item) {
    if (item.lootKey===undefined || item.taken) { return; }
    var key=floor(item.x/LOOT_CELL)+","+floor(item.y/LOOT_CELL);
    if (key===item.lootKey) { return; }
    var list=lootCells[item.lootKey];
    if (list) {
        for (var i=list.length-1;i>=0;i--) { if (list[i]===item) { list.splice(i,1); } }
    }
    lootAdd(item);
};
queryLoot = function(x,y,pad) {
    var found=[];
    for (var cx=floor((x-pad)/LOOT_CELL);cx<=floor((x+pad)/LOOT_CELL);cx++) {
        for (var cy=floor((y-pad)/LOOT_CELL);cy<=floor((y+pad)/LOOT_CELL);cy++) {
            var list=lootCells[cx+","+cy];
            if (!list) { continue; }
            for (var i=0;i<list.length;i++) { found.push(list[i]); }
        }
    }
    return found;
};
dropCrateLoot = function(x,y,kind) {
    if (kind==="health") {
        spawnLoot({x:x-14,y:y,type:"special",name:"Medkit",rarity:1});
        spawnLoot({x:x+14,y:y+20,type:"special",name:"Bandage",count:4,rarity:0});
        addParticles(x,y,119,224,132,16);
        return;
    }
    if (kind==="grenade") {
        spawnLoot({x:x-14,y:y,type:"special",name:"Grenade",count:2,rarity:1});
        spawnLoot({x:x+14,y:y+20,type:"special",name:"Impulse",count:1,rarity:0});
        addParticles(x,y,237,177,75,16);
        return;
    }
    var lootName=randomWeaponName();
    var lootAmmo=weaponStats[lootName].ammo;
    spawnLoot({x:x-14,y:y,type:"wood",amount:10});
    spawnLoot({x:x+14,y:y,type:"weapon",name:lootName,rarity:randomRarity(),clip:clipCapacity(lootName)});
    spawnLoot({x:x,y:y+24,type:"ammo",ammoType:lootAmmo,amount:max(ammoInfo[lootAmmo].amount,clipCapacity(lootName))});
    if (random(1)<0.65) {
        var otherLoot=["Medkit","Bandage","Small Shield","Big Shield","Grenade","Impulse"][floor(random(6))];
        spawnLoot({x:x+24,y:y-23,type:"special",name:otherLoot,rarity:0});
    }
};
dropAmmoLoot = function(x,y) {
    var typeA=randomAmmoType();
    var typeB=randomAmmoType();
    spawnLoot({x:x-14,y:y,type:"ammo",ammoType:typeA,amount:ammoInfo[typeA].amount});
    spawnLoot({x:x+14,y:y,type:"ammo",ammoType:typeB,amount:ammoInfo[typeB].amount});
};

addParticles = function(x, y, r, g, b, count) {
    for (var p = 0; p < count && particles.length < 220; p++) {
        particles.push({
            x: x,
            y: y,
            vx: random(-3.5, 3.5),
            vy: random(-3.5, 3.5),
            size: random(4, 9),
            r: r,
            g: g,
            b: b,
            life: 1.0,
            decay: random(0.03, 0.06)
        });
    }
};
var trees = [
    { x: 200, y: -150, r: 85, health: 8, maxHealth: 8, hitTimer: 0 },
    { x: 520, y: 500, r: 90, health: 8, maxHealth: 8, hitTimer: 0 },
    { x: -180, y: 380, r: 80, health: 8, maxHealth: 8, hitTimer: 0 },
    { x: 420, y: 680, r: 95, health: 8, maxHealth: 8, hitTimer: 0 },
    { x: -280, y: -260, r: 85, health: 8, maxHealth: 8, hitTimer: 0 }
];

var rocks = [
    { x: 480, y: -60, r: 58, health: 10, maxHealth: 10, hitTimer: 0 },
    { x: -60, y: -140, r: 62, health: 10, maxHealth: 10, hitTimer: 0 },
    { x: -10, y: 560, r: 52, health: 10, maxHealth: 10, hitTimer: 0 },
    { x: 780, y: 560, r: 68, health: 10, maxHealth: 10, hitTimer: 0 },
    { x: -320, y: 220, r: 58, health: 10, maxHealth: 10, hitTimer: 0 }
];

var bushes = [
    { x: -220, y: 60, r: 80 },
    { x: 260, y: 580, r: 75 },
    { x: 320, y: -220, r: 70 },
    { x: -160, y: -320, r: 85 },
    { x: 520, y: 190, r: 75 }
];

var crates = [
    { x: -2, y: 118, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: 264, y: 118, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: -2, y: 212, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: 338, y: 300, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: 700, y: 100, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: 776, y: 100, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: 370, y: -90, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: -220, y: -160, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: -200, y: 250, s: 72, health: 5, maxHealth: 5, hitTimer: 0 }
];

var treasureChests = [];

var ammoCrates = [
    { x: 86, y: 118, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: 338, y: 118, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: -2, y: 388, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: 338, y: 388, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: 700, y: 258, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: 776, y: 258, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: 450, y: -250, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: -150, y: 520, s: 72, health: 5, maxHealth: 5, hitTimer: 0 }
];
var houses = [
    { kind: "small", x: 640, y: 40, w: 270, h: 270, t: 16, open: false, roofA: 255, walls: [], door: {}, windows: [] },
    { kind: "big", x: -60, y: 60, w: 450, h: 380, t: 16, open: false, roofA: 255, walls: [], door: {}, windows: [] }
];

buildHouse = function(hs) {
    if (hs.kind === "small") {
        hs.door = { x: hs.x + hs.w - hs.t, y: hs.y + 90, w: hs.t, h: 90 };
        hs.walls = [
            { x: hs.x, y: hs.y, w: hs.w, h: hs.t },
            { x: hs.x, y: hs.y + hs.h - hs.t, w: hs.w, h: hs.t },
            { x: hs.x, y: hs.y, w: hs.t, h: hs.h },
            { x: hs.x + hs.w - hs.t, y: hs.y, w: hs.t, h: 90 },
            { x: hs.x + hs.w - hs.t, y: hs.y + 180, w: hs.t, h: hs.h - 180 }
        ];
    } else {
        hs.door = { x: hs.x + hs.w/2 - 52, y: hs.y + hs.h - hs.t, w: 104, h: hs.t };
        hs.walls = [
            { x: hs.x, y: hs.y, w: hs.w, h: hs.t },
            { x: hs.x, y: hs.y, w: hs.t, h: hs.h },
            { x: hs.x + hs.w - hs.t, y: hs.y, w: hs.t, h: hs.h },
            { x: hs.x, y: hs.y + hs.h - hs.t, w: hs.door.x-hs.x, h: hs.t },
            { x: hs.door.x+hs.door.w, y: hs.y + hs.h - hs.t, w: hs.x+hs.w-(hs.door.x+hs.door.w), h: hs.t }
        ];
    }
};

buildWindows = function(hs) {
    if (hs.kind === "small") {
        hs.windows = [
            { x: hs.x + hs.w * 0.25, y: hs.y - 18, w: hs.w * 0.5, h: 25 },
            { x: hs.x + hs.w * 0.25, y: hs.y + hs.h - 7, w: hs.w * 0.5, h: 25 }
        ];
    } else {
        hs.windows = [
            { x: hs.x + hs.w * 0.1, y: hs.y - 14, w: hs.w * 0.23, h: 20 },
            { x: hs.x + hs.w * 0.67, y: hs.y - 14, w: hs.w * 0.23, h: 20 },
            { x: hs.x + hs.w * 0.1, y: hs.y + hs.h - 6, w: hs.w * 0.23, h: 20 },
            { x: hs.x + hs.w * 0.67, y: hs.y + hs.h - 6, w: hs.w * 0.23, h: 20 },
            { x: hs.x - 14, y: hs.y + hs.h * 0.15, w: 20, h: 60 },
            { x: hs.x - 14, y: hs.y + hs.h * 0.65, w: 20, h: 60 }
        ];
    }
};

for (var hb = 0; hb < houses.length; hb++) {
    buildHouse(houses[hb]);
    buildWindows(houses[hb]);
}

// Solids
collectSolids = function(x1,y1,x2,y2,pad,pathMode) {
    var found=[],seen={},cells={},houseSeen={};
    var left=min(x1,x2)-pad,right=max(x1,x2)+pad;
    var top=min(y1,y2)-pad,bottom=max(y1,y2)+pad;
    var add=function(obj,type,circle) {
        if (!obj.solidID) { solidSerial++;obj.solidID=solidSerial; }
        if (seen[obj.solidID]) { return; }
        seen[obj.solidID]=true;
        obj.solidType=type;obj.solidCircle=circle;
        var r=circle?obj.r*0.9:0;
        obj.solidR=r;
        if (circle) {
            if (obj.x+r<left || obj.x-r>right || obj.y+r<top || obj.y-r>bottom) { return; }
        } else if (obj.x+obj.w<left || obj.x>right || obj.y+obj.h<top || obj.y>bottom) { return; }
        found.push(obj);
    };
    for (var bw=0;bw<builtWalls.length;bw++) { add(builtWalls[bw],"build",false); }
    var steps=max(1,ceil(max(abs(x2-x1),abs(y2-y1))/(GRID_CELL*0.5)));
    for (var step=0;step<=steps;step++) {
        var gx=floor(lerp(x1,x2,step/steps)/GRID_CELL);
        var gy=floor(lerp(y1,y2,step/steps)/GRID_CELL);
        var nearby=x1===x2 && y1===y2 && pad<=34?0:1;
        for (var ox=-nearby;ox<=nearby;ox++) {
            for (var oy=-nearby;oy<=nearby;oy++) {
                var tag=(gx+ox)+","+(gy+oy);
                if (cells[tag]) { continue; }
                cells[tag]=true;
                var cell=getWorldCell((gx+ox+0.5)*GRID_CELL,(gy+oy+0.5)*GRID_CELL);
                if (!cell) { continue; }
                for (var h=0;h<cell.houses.length;h++) {
                    var house=cell.houses[h];
                    var houseKey=house.x+","+house.y;
                    if (houseSeen[houseKey]) { continue; }
                    houseSeen[houseKey]=true;
                    for (var w=0;w<house.walls.length;w++) { add(house.walls[w],"wall",false); }
                    if (!pathMode || house.open) {
                        if (!house.open) { add(house.door,"door",false); }
                        else {
                            if (!house.doorLeaf) { house.doorLeaf={x:0,y:0,w:0,h:0}; }
                            var d=house.door,leaf=house.doorLeaf;
                            leaf.x=house.kind==="small"?d.x+d.w/2-d.h:d.x-3;
                            leaf.y=house.kind==="small"?d.y-3:d.y+d.h/2-d.w;
                            leaf.w=house.kind==="small"?d.h:7;
                            leaf.h=house.kind==="small"?7:d.w;
                            add(leaf,"door",false);
                        }
                    }
                    var furniture=house.furniture||[];
                    for (var f=0;f<furniture.length;f++) {
                        if (furniture[f].hp>0) { add(furniture[f],"furniture",false); }
                    }
                }
                for (var t=0;t<cell.trees.length;t++) { add(cell.trees[t],"tree",true); }
                for (var r=0;r<cell.rocks.length;r++) { add(cell.rocks[r],"rock",true); }
                for (var c=0;c<cell.crates.length;c++) {
                    var crate=cell.crates[c];
                    if (!crate.collider) { crate.collider={x:crate.x-crate.s/2,y:crate.y-crate.s/2,w:crate.s,h:crate.s,owner:crate}; }
                    crate.collider.x=crate.x-crate.s/2;crate.collider.y=crate.y-crate.s/2;
                    add(crate.collider,"crate",false);
                }
                for (var a=0;a<cell.ammoCrates.length;a++) {
                    var ammoBox=cell.ammoCrates[a];
                    if (!ammoBox.collider) { ammoBox.collider={x:ammoBox.x-ammoBox.s/2,y:ammoBox.y-ammoBox.s/2,w:ammoBox.s,h:ammoBox.s,owner:ammoBox}; }
                    ammoBox.collider.x=ammoBox.x-ammoBox.s/2;ammoBox.collider.y=ammoBox.y-ammoBox.s/2;
                    add(ammoBox.collider,"ammo",false);
                }
                for (var b=0;b<cell.barriers.length;b++) { add(cell.barriers[b],"barrier",false); }
                var chests=cell.chests||[];
                for (var ch=0;ch<chests.length;ch++) {
                    var chest=chests[ch];
                    if (chest.opened) { continue; }
                    if (!chest.collider) { chest.collider={x:chest.x-28,y:chest.y-21,w:56,h:42,owner:chest}; }
                    chest.collider.x=chest.x-28;chest.collider.y=chest.y-21;
                    add(chest.collider,"chest",false);
                }
            }
        }
    }
    return found;
};
rectHitTime = function(x1,y1,x2,y2,box,pad) {
    var dx=x2-x1,dy=y2-y1,lo=0,hi=1;
    var axes=[[x1,dx,box.x-pad,box.x+box.w+pad],[y1,dy,box.y-pad,box.y+box.h+pad]];
    for (var axis=0;axis<2;axis++) {
        var a=axes[axis];
        if (abs(a[1])<0.000001) {
            if (a[0]<a[2] || a[0]>a[3]) { return -1; }
        } else {
            var t1=(a[2]-a[0])/a[1],t2=(a[3]-a[0])/a[1];
            if (t1>t2) { var swap=t1;t1=t2;t2=swap; }
            lo=max(lo,t1);hi=min(hi,t2);
            if (lo>hi) { return -1; }
        }
    }
    return lo;
};
circleHitTime = function(x1,y1,x2,y2,cx,cy,r) {
    var dx=x2-x1,dy=y2-y1,ox=x1-cx,oy=y1-cy;
    var a=dx*dx+dy*dy,c=ox*ox+oy*oy-r*r;
    if (c<=0) { return 0; }
    if (a<0.000001) { return -1; }
    var b=2*(ox*dx+oy*dy),det=b*b-4*a*c;
    if (det<0) { return -1; }
    var t=(-b-sqrt(det))/(2*a);
    return t>=0 && t<=1?t:-1;
};
solidRay = function(x1,y1,x2,y2,pad) {
    var candidates=collectSolids(x1,y1,x2,y2,pad,false);
    var best=null,bestTime=2;
    for (var i=0;i<candidates.length;i++) {
        var obj=candidates[i];
        var t=obj.solidCircle?circleHitTime(x1,y1,x2,y2,obj.x,obj.y,obj.solidR+pad):rectHitTime(x1,y1,x2,y2,obj,pad);
        if (t>=0 && t<bestTime) { bestTime=t;best=obj; }
    }
    return best?{solid:best,t:bestTime,x:lerp(x1,x2,bestTime),y:lerp(y1,y2,bestTime)}:null;
};
findFreeSpot = function(x,y,r,ignore) {
    x=constrain(x,-WORLD_HALF+r+1,WORLD_HALF-r-1);
    y=constrain(y,-WORLD_HALF+r+1,WORLD_HALF-r-1);
    var startX=x,startY=y;
    for (var pass=0;pass<12;pass++) {
        if (!botBlocked(x,y,r,false,ignore)) { return {x:x,y:y}; }
        var solids=collectSolids(x,y,x,y,r,false),moved=false;
        for (var i=0;i<solids.length;i++) {
            var obj=solids[i];
            if (obj===ignore) { continue; }
            if (obj.solidCircle) {
                var dx=x-obj.x,dy=y-obj.y,d=sqrt(dx*dx+dy*dy),limit=r+obj.solidR+1;
                if (d<limit) {
                    if (d<0.001) { x=obj.x+limit;y=obj.y; }
                    else { x=obj.x+dx/d*limit;y=obj.y+dy/d*limit; }
                    moved=true;break;
                }
            } else {
                var nearX=constrain(x,obj.x,obj.x+obj.w),nearY=constrain(y,obj.y,obj.y+obj.h);
                var ox=x-nearX,oy=y-nearY,od=sqrt(ox*ox+oy*oy);
                if (od<r) {
                    if (od>0.001) { x=nearX+ox/od*(r+1);y=nearY+oy/od*(r+1); }
                    else {
                        var left=abs(x-obj.x),right=abs(obj.x+obj.w-x);
                        var top=abs(y-obj.y),bottom=abs(obj.y+obj.h-y);
                        var edge=min(min(left,right),min(top,bottom));
                        if (edge===left) { x=obj.x-r-1; }
                        else if (edge===right) { x=obj.x+obj.w+r+1; }
                        else if (edge===top) { y=obj.y-r-1; }
                        else { y=obj.y+obj.h+r+1; }
                    }
                    moved=true;break;
                }
            }
        }
        if (!moved) { break; }
    }
    if (!botBlocked(x,y,r,false,ignore)) { return {x:x,y:y}; }
    for (var ring=24;ring<=600;ring+=24) {
        for (var a=0;a<360;a+=22.5) {
            var nx=startX+cos(a)*ring,ny=startY+sin(a)*ring;
            if (!botBlocked(nx,ny,r,false,ignore)) { return {x:nx,y:ny}; }
        }
    }
    return null;
};
moveBody = function(body,dx,dy,r,ignore) {
    if (botBlocked(body.x,body.y,r,false,ignore)) {
        var free=findFreeSpot(body.x,body.y,r,ignore);
        if (!free) { return; }
        body.x=free.x;body.y=free.y;
    }
    var steps=max(1,ceil(max(abs(dx),abs(dy))/5));
    var sx=dx/steps,sy=dy/steps;
    for (var step=0;step<steps;step++) {
        if (!botBlocked(body.x+sx,body.y+sy,r,false,ignore)) { body.x+=sx;body.y+=sy; }
        else {
            if (!botBlocked(body.x+sx,body.y,r,false,ignore)) { body.x+=sx; }
            if (!botBlocked(body.x,body.y+sy,r,false,ignore)) { body.y+=sy; }
        }
    }
};
toggleDoor = function(house) {
    if (!house.open) { house.open=true;collisionRevision++;return true; }
    if (circleRect(px,py,bodySize/2+2,house.door)) { return false; }
    for (var i=0;i<bots.length;i++) {
        if (circleRect(bots[i].x,bots[i].y,32,house.door)) { return false; }
    }
    house.open=false;collisionRevision++;
    return true;
};
damageSolid = function(obj,dmg,source) {
    if (dmg<=0) { return; }
    var type=obj.solidType;
    var owner=obj.owner||obj;
    if (type==="wall" || type==="door" || type==="barrier") { return; }
    if (type==="furniture" || type==="build") {
        obj.hp-=dmg;
        if (obj.hp<=0 && type==="build") {
            for (var wi=builtWalls.length-1;wi>=0;wi--) { if (builtWalls[wi]===obj) { builtWalls.splice(wi,1);break; } }
        }
    } else if (type==="chest") {
        owner.hp=(owner.hp===undefined?24:owner.hp)-dmg;
        if (owner.hp<=0 && !owner.opened) { openSupplyChest(owner); }
    } else {
        owner.health-=dmg;owner.hitTimer=6;
        if (owner.health<=0) {
            var list=type==="tree"?trees:type==="rock"?rocks:type==="crate"?crates:ammoCrates;
            for (var i=list.length-1;i>=0;i--) { if (list[i]===owner) { list.splice(i,1);break; } }
            if (type==="crate") { dropCrateLoot(owner.x,owner.y,owner.kind);filterLoot(); }
            if (type==="ammo") { dropAmmoLoot(owner.x,owner.y);filterLoot(); }
            if (source==="player" && type==="tree") { woodCount+=10; }
            if (source==="player" && type==="rock") { stoneCount+=10; }
            removeWorldObject(type==="tree"?"trees":type==="rock"?"rocks":type==="crate"?"crates":"ammoCrates",owner);
            propRemove(owner);
        }
    }
    collisionRevision++;
    if (type==="furniture" && obj.hp<=0) { addParticles(obj.x+obj.w/2,obj.y+obj.h/2,162,122,79,12); }
};

pointInRect = function(x, y, r) {
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
};

pushOutOfRect = function(wl) {
    var nearX = constrain(px, wl.x, wl.x + wl.w);
    var nearY = constrain(py, wl.y, wl.y + wl.h);
    var dWall = dist(px, py, nearX, nearY);

    if (dWall > 0.001 && dWall < bodySize / 2) {
        px = nearX + ((px - nearX) / dWall) * (bodySize / 2);
        py = nearY + ((py - nearY) / dWall) * (bodySize / 2);
    } else if (dWall <= 0.001) {
        var toLeft = px - wl.x;
        var toRight = wl.x + wl.w - px;
        var toTop = py - wl.y;
        var toBottom = wl.y + wl.h - py;
        var shortest = min(min(toLeft, toRight), min(toTop, toBottom));

        if (shortest === toLeft) {
            px = wl.x - bodySize / 2;
        } else if (shortest === toRight) {
            px = wl.x + wl.w + bodySize / 2;
        } else if (shortest === toTop) {
            py = wl.y - bodySize / 2;
        } else {
            py = wl.y + wl.h + bodySize / 2;
        }
    }
};

collideHouses = function() {
    var body={x:px,y:py};
    moveBody(body,0,0,bodySize/2);
    px=body.x;py=body.y;
};

bulletHitsHouse = function(b) {
    return solidRay(b.x-b.vx,b.y-b.vy,b.x,b.y,0)!==null;
};
nearView = function(x, y, pad) {
    var reachX = GAME_W / 2 / zoomFactor + VIEW_BUFFER + (pad || 0);
    var reachY = GAME_H / 2 / zoomFactor + VIEW_BUFFER + (pad || 0);
    return abs(x - px) <= reachX && abs(y - py) <= reachY;
};
inWorld = function(x, y, margin) {
    return x >= -WORLD_HALF + margin && x <= WORLD_HALF - margin &&
           y >= -WORLD_HALF + margin && y <= WORLD_HALF - margin;
};
// Placement
placementAdd = function(type,obj) {
    var span=1024;
    for (var x=floor(obj.x/span);x<=floor((obj.x+obj.w)/span);x++) {
        for (var y=floor(obj.y/span);y<=floor((obj.y+obj.h)/span);y++) {
            var key=x+","+y;
            if (!placementCells[key]) { placementCells[key]={houses:[],barriers:[]}; }
            placementCells[key][type].push(obj);
        }
    }
};
placementQuery = function(type,x,y,pad) {
    var result=[],seen={};
    for (var cx=floor((x-pad)/1024);cx<=floor((x+pad)/1024);cx++) {
        for (var cy=floor((y-pad)/1024);cy<=floor((y+pad)/1024);cy++) {
            var cell=placementCells[cx+","+cy];
            if (!cell) { continue; }
            var list=cell[type];
            for (var i=0;i<list.length;i++) {
                var obj=list[i],tag=obj.x+","+obj.y;
                if (!seen[tag]) { seen[tag]=true;result.push(obj); }
            }
        }
    }
    return result;
};

outsideHouses = function(x,y,padding) {
    var nearby=placementQuery("houses",x,y,padding);
    for (var i=0;i<nearby.length;i++) {
        var h=nearby[i];
        if (x>h.x-padding && x<h.x+h.w+padding && y>h.y-padding && y<h.y+h.h+padding) { return false; }
    }
    return true;
};
// Props
propRadius = function(obj) {
    if (obj.r!==undefined) { return obj.r; }
    if (obj.s!==undefined) { return obj.s/2; }
    return 30;
};
propPlaceRadius = function(obj) {
    if (obj.place!==undefined) { return obj.place; }
    return propRadius(obj);
};
propAdd = function(obj) {
    obj.propTag=++propSerial;
    obj.propKeys=[];
    var span=512;
    var reach=propPlaceRadius(obj)+90;
    for (var x=floor((obj.x-reach)/span);x<=floor((obj.x+reach)/span);x++) {
        for (var y=floor((obj.y-reach)/span);y<=floor((obj.y+reach)/span);y++) {
            var key=x+","+y;
            if (!propCells[key]) { propCells[key]=[]; }
            propCells[key].push(obj);
            obj.propKeys.push(key);
        }
    }
};
propRemove = function(obj) {
    if (!obj || !obj.propKeys) { return; }
    for (var i=0;i<obj.propKeys.length;i++) {
        var list=propCells[obj.propKeys[i]];
        if (!list) { continue; }
        for (var j=list.length-1;j>=0;j--) { if (list[j]===obj) { list.splice(j,1); } }
    }
    obj.propKeys=[];
};
propQuery = function(x,y,pad) {
    var result=[],seen={},span=512;
    for (var cx=floor((x-pad)/span);cx<=floor((x+pad)/span);cx++) {
        for (var cy=floor((y-pad)/span);cy<=floor((y+pad)/span);cy++) {
            var list=propCells[cx+","+cy];
            if (!list) { continue; }
            for (var i=0;i<list.length;i++) {
                var obj=list[i];
                if (seen[obj.propTag]) { continue; }
                seen[obj.propTag]=true;result.push(obj);
            }
        }
    }
    return result;
};
propBlocked = function(x,y,radius,ignore) {
    var list=propQuery(x,y,radius+90);
    for (var i=0;i<list.length;i++) {
        var obj=list[i];
        if (obj===ignore) { continue; }
        if (dist(x,y,obj.x,obj.y)<radius+propPlaceRadius(obj)) { return true; }
    }
    return false;
};
houseOverlapsProp = function(house) {
    var list=propQuery(house.x+house.w/2,house.y+house.h/2,max(house.w,house.h)/2+90);
    for (var i=0;i<list.length;i++) {
        var obj=list[i],r=propRadius(obj);
        if (obj.x+r>house.x-20 && obj.x-r<house.x+house.w+20 && obj.y+r>house.y-20 && obj.y-r<house.y+house.h+20) { return true; }
    }
    return false;
};
supplyFits = function(x,y) {
    if (!inWorld(x,y,60) || !inWorld(x+95,y,60)) { return false; }
    if (waterAt(x,y) || waterAt(x+95,y)) { return false; }
    if (!outsideHouses(x,y,46) || !outsideHouses(x+95,y,40)) { return false; }
    if (propBlocked(x,y,32) || propBlocked(x+95,y,28)) { return false; }
    var walls=placementQuery("barriers",x,y,150);
    for (var i=0;i<walls.length;i++) {
        var w=walls[i];
        if (x>w.x-46 && x<x+w.w+46 && y>w.y-46 && y<w.y+w.h+46) { return false; }
    }
    return true;
};
supplySite = function(x,y,reach) {
    for (var ring=0;ring<=reach;ring+=45) {
        var steps=ring===0?1:10;
        for (var s=0;s<steps;s++) {
            var a=s/steps*360;
            var tx=x+(ring===0?0:cos(a)*ring);
            var ty=y+(ring===0?0:sin(a)*ring);
            if (supplyFits(tx,ty)) { return {x:tx,y:ty}; }
        }
    }
    return null;
};
portalSite = function(x,y) {
    for (var ring=0;ring<=360;ring+=45) {
        var steps=ring===0?1:8;
        for (var s=0;s<steps;s++) {
            var a=s/steps*360;
            var tx=x+(ring===0?0:cos(a)*ring);
            var ty=y+(ring===0?0:sin(a)*ring);
            if (mapPositionClear(tx,ty,75,46)) { return {x:tx,y:ty}; }
        }
    }
    return null;
};
dryStormSpot = function(x,y,reach) {
    if (inWorld(x,y,0) && !waterAt(x,y)) { return {x:x,y:y}; }
    var limit=max(600,reach*3);
    for (var ring=250;ring<=limit;ring+=250) {
        for (var a=0;a<360;a+=15) {
            var tx=x+cos(a)*ring,ty=y+sin(a)*ring;
            if (inWorld(tx,ty,0) && !waterAt(tx,ty)) { return {x:tx,y:ty}; }
        }
    }
    return null;
};
zoneAt = function(x,y) {
    var column=x<-5300?0:x>5300?2:1;
    var row=y<-5300?0:y>5300?2:1;
    return row*3+column;
};
riverAt = function(x) { return 1200*sin(x*0.012)+450*sin(x*0.031); };
branchAt = function(y) {
    if (selectedMode==="Blitz") {
        return WORLD_HALF-450+55*sin(y*0.013)+18*sin(y*0.035);
    }
    return 3400+900*sin(y*0.013)+300*sin(y*0.035);
};
roadAt = function(x) { return -2900+120*sin(x*0.009); };
waterAt = function(x,y) {
    for (var i=0;i<bridges.length;i++) {
        var b=bridges[i];
        if (x>=b.x && x<=b.x+b.w && y>=b.y && y<=b.y+b.h) { return false; }
    }
    if (abs(y-riverAt(x))<270 || abs(x-branchAt(y))<200) { return true; }
    for (var l=0;l<lakes.length;l++) {
        if (dist(x,y,lakes[l].x,lakes[l].y)<lakes[l].r) { return true; }
    }
    return false;
};
mapPositionClear = function(x,y,pad,radius) {
    if (!inWorld(x,y,pad)) { return false; }
    if (propBlocked(x,y,radius||0)) { return false; }
    if (waterAt(x,y) || !outsideHouses(x,y,pad)) { return false; }
    var nearby=placementQuery("barriers",x,y,pad);
    for (var i=0;i<nearby.length;i++) {
        var wall=nearby[i];
        if (x>wall.x-pad && x<wall.x+wall.w+pad && y>wall.y-pad && y<wall.y+wall.h+pad) { return false; }
    }
    return true;
};
worldPosition = function(padding,radius) {
    var rad=radius||0;
    var x = 0;
    var y = 0;
    for (var tries = 0; tries < 60; tries++) {
        x = random(-WORLD_HALF + 140, WORLD_HALF - 140);
        y = random(-WORLD_HALF + 140, WORLD_HALF - 140);
        if (mapPositionClear(x,y,padding,rad)) { return {x:x,y:y}; }
    }
    for (var ring=70;ring<=980;ring+=70) {
        for (var a=0;a<360;a+=15) {
            var nx=x+cos(a)*ring,ny=y+sin(a)*ring;
            if (mapPositionClear(nx,ny,padding,rad)) { return {x:nx,y:ny}; }
        }
    }
    return {x:x,y:y};
};
// Rooms
buildInterior = function(house) {
    var x=house.x,y=house.y,w=house.w,h=house.h,t=house.t;
    var style=house.style||0;
    house.furniture=[];house.rugs=[];house.rooms=[];
    var add=function(kind,rx,ry,rw,rh,hp) {
        house.furniture.push({kind:kind,x:x+rx,y:y+ry,w:rw,h:rh,hp:hp,maxHP:hp,style:style});
    };
    var wall=function(rx,ry,rw,rh) {
        if (rw>0 && rh>0) { house.walls.push({x:x+rx,y:y+ry,w:rw,h:rh}); }
    };
    var rug=function(rx,ry,rw,rh,rgb) { house.rugs.push({x:x+rx,y:y+ry,w:rw,h:rh,rgb:rgb}); };
    if (house.kind==="small") {
        add("bed",34,h-98,62,64,40);
        add("desk",w-98,h-55,65,30,32);
        add("kitchen",w-118,34,85,38,45);
        add("shelf",34,34,36,42,35);
        if (style===5) {
            wall(151,t,12,62);wall(151,200,12,h-t-200);
            house.rooms.push({label:"BUNK ROOM",x:x+86,y:y+h-110});
        }
        rug(91,100,w-150,50,[143,91,73]);
        house.rooms.push({label:style===5?"CABIN":"STUDIO",x:x+w/2,y:y+88});
    } else {
        var leftRoom=w*0.36,rightRoom=w*0.64,splitY=h*0.48;
        wall(leftRoom,t,12,splitY-t-42);wall(leftRoom,splitY+42,12,h*0.76-splitY-42);
        wall(rightRoom,t,12,splitY-t-42);wall(rightRoom,splitY+42,12,h*0.76-splitY-42);
        wall(t,splitY,leftRoom-t-48,12);wall(rightRoom+48,splitY,w-rightRoom-t-48,12);
        add("bed",34,34,72,98,42);
        add("cabinet",118,42,44,62,38);
        if (style===3) {
            add("kitchen",w-158,38,116,46,48);
            add("table",w*0.66+22,44,62,54,30);
            add("sofa",w-172,h-150,112,62,40);
            add("table",w-306,h-142,74,58,30);
            add("shelf",45,h-145,46,68,35);
            house.rooms.push({label:"BEDROOM",x:x+98,y:y+153});
            house.rooms.push({label:"KITCHEN",x:x+w-101,y:y+117});
            house.rooms.push({label:"LIVING ROOM",x:x+w-123,y:y+h-64});
            house.rooms.push({label:"DINING",x:x+w-278,y:y+126});
        } else if (style===4) {
            add("bath",w-154,36,96,72,35);
            add("toilet",w-142,126,54,42,30);
            add("kitchen",42,h-116,118,46,48);
            add("sofa",w-166,h-152,104,62,40);
            add("table",w*0.43,h-142,72,58,30);
            house.rooms.push({label:"BEDROOM",x:x+98,y:y+153});
            house.rooms.push({label:"BATHROOM",x:x+w-104,y:y+196});
            house.rooms.push({label:"KITCHEN",x:x+101,y:y+h-82});
            house.rooms.push({label:"LIVING ROOM",x:x+w-111,y:y+h-62});
        } else {
            add("bed",w-112,36,72,98,42);
            add("sofa",42,h-150,108,60,40);
            add("table",w*0.43,h-142,70,58,30);
            add("kitchen",w-164,h-118,120,46,48);
            add("desk",w*0.4,40,78,42,32);
            house.rooms.push({label:"BEDROOM",x:x+98,y:y+153});
            house.rooms.push({label:"BEDROOM",x:x+w-96,y:y+153});
            house.rooms.push({label:"LIVING ROOM",x:x+103,y:y+h-64});
            house.rooms.push({label:"KITCHEN",x:x+w-104,y:y+h-72});
        }
        rug(w*0.38,h*0.58,w*0.24,78,[143,91,73]);
        house.rooms.push({label:"ENTRY",x:x+w/2,y:y+h-38});
    }
};
drawInterior = function(house) {
    noStroke();
    for (var r=0;r<house.rugs.length;r++) {
        var rug=house.rugs[r],rgb=rug.rgb;
        fill(31,42,43,30);rect(rug.x+3,rug.y+4,rug.w,rug.h,4);
        stroke(rgb[0]-30,rgb[1]-30,rgb[2]-30);strokeWeight(3);
        fill(rgb[0],rgb[1],rgb[2]);rect(rug.x,rug.y,rug.w,rug.h,4);
        noFill();stroke(235,224,196,85);strokeWeight(1);
        rect(rug.x+6,rug.y+6,max(1,rug.w-12),max(1,rug.h-12),2);
    }
    for (var room=0;room<house.rooms.length;room++) {
        var label=house.rooms[room];
        fill(36,47,48,130);gameTextAlign(CENTER,CENTER);gameTextSize(10);
        gameText(label.label,label.x,label.y);
    }
    for (var f=0;f<house.furniture.length;f++) {
        var item=house.furniture[f];
        if (item.hp<=0) {
            stroke(100,77,56,130);strokeWeight(3);
            line(item.x+8,item.y+9,item.x+item.w*0.7,item.y+item.h*0.65);
            line(item.x+item.w*0.4,item.y+8,item.x+item.w-8,item.y+item.h*0.6);
            continue;
        }
        var w=item.w,h=item.h,kind=item.kind;
        pushMatrix();translate(item.x,item.y);
        noStroke();fill(25,32,36,40);rect(4,5,w,h,5);
        stroke(42,46,43);strokeWeight(3);
        fill(123,91,65);
        if (kind==="bed" || kind==="medical") {
            fill(kind==="medical"?color(224,237,235):color(86,127,146));rect(0,0,w,h,5);
            noStroke();fill(234,238,220);rect(6,6,w-12,h*0.25,4);
            fill(kind==="medical"?color(180,211,211):color(111,158,175));rect(5,h*0.38,w-10,h*0.5,3);
            stroke(255,255,255,95);strokeWeight(2);line(8,h*0.4,w-8,h*0.4);
            if (kind==="medical") {
                noStroke();fill(224,79,81);rect(w/2-4,h*0.58-11,8,23,1);rect(w/2-12,h*0.58-3,24,7,1);
            }
        } else if (kind==="sofa") {
            fill(107,144,136);rect(0,0,w,h,7);
            fill(143,181,158);rect(8,10,w-16,h-16,4);
            line(w/2,13,w/2,h-9);
            fill(77,116,111);rect(0,0,9,h,4);rect(w-9,0,9,h,4);rect(6,0,w-12,9,3);
        } else if (kind==="kitchen") {
            fill(205,214,203);rect(0,0,w,h,3);
            fill(75,101,104);rect(5,5,w*0.38,h-10,4);
            stroke(170,203,205);strokeWeight(2);line(10,10,w*0.32,10);
            fill(58,66,66);rect(w*0.54,5,w*0.38,h-10,2);
            noFill();stroke(159,170,165);ellipse(w*0.72,h*0.35,10,10);ellipse(w*0.72,h*0.7,10,10);
        } else if (kind==="bath") {
            fill(221,230,226);rect(0,0,w,h,7);
            noStroke();fill(104,174,190);rect(7,7,w-14,h-14,8);
            noFill();stroke(255,255,255,180);strokeWeight(3);rect(12,12,w-24,h-24,7);
            noStroke();fill(246,244,230);ellipse(w-16,16,5,5);
        } else if (kind==="toilet") {
            fill(232,235,225);rect(w*0.28,2,w*0.44,h*0.28,4);
            ellipse(w*0.5,h*0.65,w*0.76,h*0.62);
            noStroke();fill(198,222,220);ellipse(w*0.5,h*0.65,w*0.42,h*0.3);
        } else if (kind==="pallet") {
            fill(144,106,66);rect(0,0,w,h,3);
            stroke(88,65,43);strokeWeight(3);
            for (var plank=10;plank<w;plank+=15) { line(plank,4,plank,h-4); }
            fill(181,139,87);rect(5,8,w-10,7,1);rect(5,h-15,w-10,7,1);
        } else if (kind==="cabinet" || kind==="shelf") {
            fill(112,131,128);rect(0,0,w,h,3);
            fill(68,87,88);rect(5,5,w-10,h-10,2);
            for (var shelf=12;shelf<h-6;shelf+=22) {
                noStroke();fill(211,174,105);rect(9,shelf,max(4,w*0.3),9,1);
                fill(114,166,176);rect(w*0.55,shelf,max(4,w*0.25),9,1);
                stroke(171,186,170);strokeWeight(2);line(5,shelf+13,w-5,shelf+13);
            }
        } else {
            fill(143,102,68);rect(0,0,w,h,4);
            noStroke();fill(245,223,176,95);rect(5,4,w-10,4,2);
            if (kind==="desk" || kind==="workbench") {
                stroke(43,53,58);strokeWeight(2);fill(52,77,88);rect(w*0.48,6,w*0.38,h*0.5,2);
                noStroke();fill(119,190,196);rect(w*0.52,9,w*0.29,h*0.28,1);
                fill(230,222,191);rect(8,h*0.48,w*0.25,h*0.3,1);
            } else { fill(213,199,158);ellipse(w/2,h/2,17,17); }
        }
        if (item.hp<item.maxHP*0.5) {
            stroke(57,48,41,170);strokeWeight(2);
            line(w*0.3,h*0.2,w*0.48,h*0.52);line(w*0.48,h*0.52,w*0.4,h*0.75);
        }
        popMatrix();
    }
    noStroke();
};
findRoomSpot = function(house,x,y,ignore) {
    var best=null,score=1000000000;
    for (var sx=house.x+house.t+34;sx<house.x+house.w-house.t-30;sx+=22) {
        for (var sy=house.y+house.t+34;sy<house.y+house.h-house.t-30;sy+=22) {
            var d=(sx-x)*(sx-x)+(sy-y)*(sy-y);
            if (d<score && !botBlocked(sx,sy,31,false,ignore)) { score=d;best={x:sx,y:sy}; }
        }
    }
    return best;
};
repairWorldLoot = function(item) {
    if (item.opened!==undefined && !item.collider) { item.collider={x:item.x-28,y:item.y-21,w:56,h:42,owner:item}; }
    var ignore=item.collider;
    if (!botBlocked(item.x,item.y,31,false,ignore)) { return; }
    var home=null;
    var nearby=placementQuery("houses",item.x,item.y,1);
    for (var h=0;h<nearby.length;h++) { if (pointInRect(item.x,item.y,nearby[h])) { home=nearby[h];break; } }
    var free=home?findRoomSpot(home,item.x,item.y,ignore):findFreeSpot(item.x,item.y,31,ignore);
    if (!free) { return; }
    if (item.opened!==undefined) { removeWorldObject("chests",item);propRemove(item); }
    item.x=free.x;item.y=free.y;
    lootRekey(item);
    if (item.opened!==undefined) { indexWorldObject("chests",item); }
    if (item.opened!==undefined) { propAdd(item); }
};

addMapHouse = function(x,y,style) {
    var sizes=[[370,320],[540,410],[780,540],[680,500],[720,540],[390,330]];
    var dims=[sizes[style][0],sizes[style][1]];
    if (selectedMode==="Blitz") { dims[0]*=0.9;dims[1]*=0.9; }
    var spacingGap=selectedMode==="Blitz"?45:80;
    if (!inWorld(x,y,max(dims[0],dims[1])/2+40)) { return; }
    for (var checkX=x-dims[0]/2;checkX<=x+dims[0]/2;checkX+=dims[0]/4) {
        for (var checkY=y-dims[1]/2;checkY<=y+dims[1]/2;checkY+=dims[1]/4) {
            if (waterAt(checkX,checkY)) { return; }
        }
    }
    var neighbors=placementQuery("houses",x,y,max(dims[0],dims[1])/2+spacingGap);
    for (var other=0;other<neighbors.length;other++) {
        var h=neighbors[other];
        if (x-dims[0]/2<h.x+h.w+spacingGap && x+dims[0]/2>h.x-spacingGap && y-dims[1]/2<h.y+h.h+spacingGap && y+dims[1]/2>h.y-spacingGap) { return; }
    }
    var house={kind:style===0||style===5?"small":"big",style:style,x:x-dims[0]/2,y:y-dims[1]/2,
        w:dims[0],h:dims[1],t:18,open:false,roofA:255,walls:[],door:{},windows:[]};
    if (houseOverlapsProp(house)) { return; }
    houses.push(house);
    placementAdd("houses",house);
    buildHouse(house);
    buildWindows(house);
    buildInterior(house);
    var lx=house.x+(house.kind==="small"?house.w*0.54:225);
    var ly=house.y+130;
    var houseGun=randomWeaponName(),houseAmmo=weaponStats[houseGun].ammo;
    spawnLoot({x:lx,y:ly,type:"weapon",name:houseGun,rarity:randomRarity(),clip:clipCapacity(houseGun)});
    spawnLoot({x:lx,y:ly+55,type:"ammo",ammoType:houseAmmo,amount:40});
    spawnLoot({x:lx,y:house.y+house.h-65,type:"special",name:style===4?"Medkit":"Shield Potion",rarity:0});
    if (style>=2) {
        var chest={x:house.x+(house.kind==="small"?house.w-105:house.w-180),y:house.y+(house.kind==="small"?175:house.style===4?200:130),place:30,opened:false};
        treasureChests.push(chest);propAdd(chest);
    }
};
populateMassiveWorld = function() {
    houses=[];trees=[];rocks=[];bushes=[];crates=[];ammoCrates=[];droppedItems=[];treasureChests=[];lootCells={};
    compounds=[];mapBarriers=[];bridges=[];portals=[];placementCells={};worldCells={};propCells={};propSerial=0;
    worldStage=0;worldCursor=0;generationDone=0;generationTotal=0;repairCursor=0;
    worldLoading=true;
    worldTasks=[
{label:"Bridges",count:11,limit:8,run:function(n){var bx=-WORLD_HALF*0.875+n*(WORLD_HALF*0.175);var by=riverAt(bx);
    var bridge={x:bx-110,y:by-430,w:220,h:860};
    if (bridge.x<-WORLD_HALF||bridge.x+bridge.w>WORLD_HALF||bridge.y<-WORLD_HALF||bridge.y+bridge.h>WORLD_HALF) { return; }
    bridges.push(bridge);}},
{label:"Bridges",count:9,limit:8,run:function(n){var by=-WORLD_HALF*0.875+n*(WORLD_HALF*0.21875);var bx=branchAt(by)-340;
    var bridge={x:bx,y:by-115,w:680,h:230};
    if (bridge.x<-WORLD_HALF||bridge.x+bridge.w>WORLD_HALF||bridge.y<-WORLD_HALF||bridge.y+bridge.h>WORLD_HALF) { return; }
    bridges.push(bridge);}},
{label:"Districts",count:selectedMode==="Blitz"?9:25,limit:1,run:function(n){var columns=selectedMode==="Blitz"?3:5;var row=floor(n/columns),column=n%columns;            var cx=selectedMode==="Blitz"?-2400+column*2400:-12200+column*6100;
            var cy=selectedMode==="Blitz"?-2400+row*2400:-12200+row*6100;
            if (abs(cy-riverAt(cx))<(selectedMode==="Blitz"?650:2000)) { cy+=selectedMode==="Blitz"?650:2300; }
            if (abs(cx-branchAt(cy))<(selectedMode==="Blitz"?650:2400)) { cx-=selectedMode==="Blitz"?650:2300; }
            var zone=zoneAt(cx,cy);
            var label=regionNames[zone]+" "+(row*5+column+1);
            var town={x:cx,y:cy,r:selectedMode==="Blitz"?900:1850,zone:zone,label:label};
            compounds.push(town);
            var count=zone===4?9:zone===5?7:6;
            for (var h=0;h<count;h++) {
                var hx=cx+(h%3-1)*(selectedMode==="Blitz"?760:950);
                var hy=cy+(floor(h/3)-1)*(selectedMode==="Blitz"?760:950);
                if (waterAt(hx,hy)) { continue; }
                var style=zone===0?5:zone===3?0:zone===5?2:zone===4?(h%2===0?3:4):h%6;
                addMapHouse(hx,hy,style);
            }
            for (var supply=0;supply<8;supply++) {
                var sx=cx+(selectedMode==="Blitz"?-650+(supply%4)*430:-1400+(supply%4)*900);
                var sy=cy+(supply<4?-480:480);
                var spot=supplySite(sx,sy,selectedMode==="Blitz"?260:380);
                if (!spot) { continue; }
                var crate={x:spot.x,y:spot.y,s:64,place:32,health:5,maxHealth:5,hitTimer:0};
                crates.push(crate);propAdd(crate);
                var ammoBox={x:spot.x+95,y:spot.y,s:56,place:28,health:5,maxHealth:5,hitTimer:0};
                ammoCrates.push(ammoBox);propAdd(ammoBox);
            }}},
{label:"Buildings",count:selectedMode==="Blitz"?20:100,limit:6,run:function(n){var lone=n;
        var hp=worldPosition(800);
        addMapHouse(hp.x,hp.y,lone%6);
    }},
{label:"Trees",count:selectedMode==="Blitz"?400:1550,limit:64,run:function(n){var i=n;
        var r=random(54,88);
        var a=worldPosition(110,r*0.6);
        var biome=zoneAt(a.x,a.y);
        if (biome===2 && i%3!==0) { return; }
        var tree={x:a.x,y:a.y,r:r,place:r*0.6,kind:regionTreeKinds[biome],health:8,maxHealth:8,hitTimer:0};
        trees.push(tree);propAdd(tree);
    }},
{label:"Rocks",count:selectedMode==="Blitz"?180:680,limit:64,run:function(n){var j=n;
        var r=random(40,62);
        var b=worldPosition(90,r*0.72);
        var rock={x:b.x,y:b.y,r:r,place:r*0.72,health:10,maxHealth:10,hitTimer:0};
        rocks.push(rock);propAdd(rock);
    }},
{label:"Bushes",count:selectedMode==="Blitz"?140:560,limit:64,run:function(n){var k=n;
        var r=random(45,75);
        var c=worldPosition(80,r*0.6);
        var bush={x:c.x,y:c.y,r:r,place:r*0.6};
        bushes.push(bush);propAdd(bush);
    }},
{label:"Crates",count:selectedMode==="Blitz"?90:400,limit:64,run:function(n){var q=n;
        var d=worldPosition(90,32);
        var crateKind=q%4===0?"health":q%4===1?"grenade":"weapon";
        var crate={x:d.x,y:d.y,s:64,place:32,kind:crateKind,health:5,maxHealth:5,hitTimer:0};
        crates.push(crate);propAdd(crate);
    }},
{label:"Ammo",count:selectedMode==="Blitz"?60:200,limit:64,run:function(n){var r=n;
        var e=worldPosition(90,32);
        var ammoBox={x:e.x,y:e.y,s:64,place:32,health:5,maxHealth:5,hitTimer:0};
        ammoCrates.push(ammoBox);propAdd(ammoBox);
    }},
{label:"Chests",count:selectedMode==="Blitz"?45:180,limit:64,run:function(n){var ch=n;
        var cp=worldPosition(100,30);
        var chest={x:cp.x,y:cp.y,place:30,opened:false};
        treasureChests.push(chest);propAdd(chest);
    }},
{label:"Portals",count:25,limit:8,run:function(n){if (n>=compounds.length) { return; }var c=compounds[n];
    var spot=portalSite(c.x+475,c.y+475);
    if (spot) { portals.push({x:spot.x,y:spot.y}); }}}];
    for (var task=0;task<worldTasks.length;task++) { generationTotal+=worldTasks[task].count; }
};
populateMassiveWorld();

createStormPlan = function() {
    var radii=[16000,10500,6500,3600,1900,900,240];
    var waits=[1800,900,750,600,450,300,180];
    var closes=[1800,1500,1200,1000,800,600,500];
    if (selectedMode==="Blitz") {
        for (var planI=0;planI<radii.length;planI++) {
            radii[planI]=max(240,round(radii[planI]*WORLD_HALF/16000));
            waits[planI]=max(120,round(waits[planI]*0.34));closes[planI]=max(180,round(closes[planI]*0.5));
        }
    }
    waits[0]=stormDelay;
    var start=0,x=0,y=0,r=stormStart;
    for (var i=0;i<radii.length;i++) {
        var a=random(360),shift=(r-radii[i])*0.25;
        var nx=x+cos(a)*shift,ny=y+sin(a)*shift;
        var dry=dryStormSpot(nx,ny,shift);
        if (dry) { nx=dry.x;ny=dry.y; }
        stormPlan.push({start:start,wait:waits[i],close:closes[i],x:x,y:y,r:r,nx:nx,ny:ny,nr:radii[i]});
        start+=waits[i]+closes[i];x=nx;y=ny;r=radii[i];
    }
};
createStormPlan();
usePortal = function() {
    if (portalCooldown>0 || portals.length<2 || phase!=="ground") { return false; }
    for (var i=0;i<portals.length;i++) {
        var portal=portals[i];
        if (dist(px,py,portal.x,portal.y)<78) {
            var destination=portals[(i+1)%portals.length];
            if (dist(destination.x,destination.y,stormX,stormY)>stormRadius-220 || botBlocked(destination.x,destination.y,32,false)) {
                promptMessage="Destination blocked or in gas";promptTimer=75;return true;
            }
            addParticles(px,py,110,245,180,24);
            px=destination.x;py=destination.y;
            cancelUse();reloadFrames=0;reloadItem=null;keys=[];portalCooldown=120;
            addParticles(px,py,110,245,180,24);
            promptMessage="PORTAL TRANSFER";promptTimer=70;
            return true;
        }
    }
    return false;
};
drawLandmarks = function() {
    for (var i=0;i<compounds.length;i++) {
        var c=compounds[i];
        if (!nearView(c.x,c.y+1100,850)) { continue; }
        if (c.zone===6) {
            noStroke();fill(67,147,181);ellipse(c.x,c.y+1100,650,650);
            noFill();stroke(232,205,109);strokeWeight(10);ellipse(c.x,c.y+1100,590,590);
            for (var star=0;star<12;star++) {
                var a=star*30;drawSparkle(c.x+cos(a)*250,c.y+1100+sin(a)*250);
            }
        }
        if (c.zone===2) {
            noStroke();fill(87,47,43);ellipse(c.x,c.y+1100,600,600);
            fill(238,99,30);ellipse(c.x,c.y+1100,380,380);
            fill(255,179,45);ellipse(c.x,c.y+1100,260,260);
        }
    }
    for (var portalI=0;portalI<portals.length;portalI++) {
        var p=portals[portalI];
        if (!nearView(p.x,p.y,130)) { continue; }
        stroke(37,58,75);strokeWeight(5);fill(85,119,143);rect(p.x-52,p.y-52,104,104,12);
        fill(75,255,172,80+40*sin(frameCount*4));ellipse(p.x,p.y,83,83);
        noFill();stroke(159,255,208);strokeWeight(4);ellipse(p.x,p.y,63,63);
        if (dist(px,py,p.x,p.y)<90) { fill(229,255,237);gameTextAlign(CENTER,CENTER);gameTextSize(12);gameText("[E] PORTAL",p.x,p.y-75); }
    }
};
// Index
removeWorldObject = function(type,obj) {
    var keys=obj.worldKeys||[];
    var storedType=obj.worldIndexType||type;
    for (var i=0;i<keys.length;i++) {
        var cell=worldCells[keys[i]];
        if (!cell || !cell[storedType]) { continue; }
        var list=cell[storedType];
        for (var j=list.length-1;j>=0;j--) {
            if (list[j]===obj) { list.splice(j,1); }
        }
    }
    if (keys.length>0) { collisionStats.removed++;collisionRevision++; }
    obj.worldKeys=[];obj.worldRemoved=true;
};
addWorldCell = function(type,obj,minx,miny,maxx,maxy) {
    if (minx!==minx || miny!==miny || maxx!==maxx || maxy!==maxy ||
        abs(minx)>20000 || abs(miny)>20000 || abs(maxx)>20000 || abs(maxy)>20000) { return; }
    var x0=floor(minx/GRID_CELL),x1=floor(maxx/GRID_CELL);
    var y0=floor(miny/GRID_CELL),y1=floor(maxy/GRID_CELL);
    if (x1<x0 || y1<y0 || x1-x0>12 || y1-y0>12) { return; }
    if (obj.worldKeys && obj.worldKeys.length>0) { removeWorldObject(type,obj); }
    obj.worldKeys=[];obj.worldIndexType=type;obj.worldRemoved=false;
    for (var x=x0;x<=x1;x++) {
        for (var y=y0;y<=y1;y++) {
            var key=x+","+y;
            var cell=worldCells[key];
            if (!cell) { cell={houses:[],trees:[],rocks:[],crates:[],ammoCrates:[],barriers:[],chests:[],bushes:[]};worldCells[key]=cell; }
            cell[type].push(obj);obj.worldKeys.push(key);collisionStats.cellWrites++;
        }
    }
    collisionRevision++;collisionStats.indexed++;
};
indexWorldObject = function(type,obj) {
    var pad=34;
    if (type==="trees" || type==="rocks" || type==="bushes") {
        var radius=obj.r*0.9+pad;
        addWorldCell(type,obj,obj.x-radius,obj.y-radius,obj.x+radius,obj.y+radius);
    } else if (type==="crates" || type==="ammoCrates") {
        var radius=obj.s/2+pad;
        addWorldCell(type,obj,obj.x-radius,obj.y-radius,obj.x+radius,obj.y+radius);
    } else if (type==="chests") {
        if (!obj.opened) { addWorldCell(type,obj,obj.x-62,obj.y-54,obj.x+62,obj.y+54); }
    } else { addWorldCell(type,obj,obj.x-pad,obj.y-pad,obj.x+obj.w+pad,obj.y+obj.h+pad); }
};
rebuildWorldCells = function() {
    worldCells={};indexGroup=0;indexCursor=0;indexDone=0;indexTotal=0;
    indexGroups=[{type:"houses",list:houses},{type:"trees",list:trees},{type:"rocks",list:rocks},
        {type:"crates",list:crates},{type:"ammoCrates",list:ammoCrates},{type:"barriers",list:mapBarriers},{type:"chests",list:treasureChests},{type:"bushes",list:bushes}];
    for (var i=0;i<indexGroups.length;i++) { indexTotal+=indexGroups[i].list.length; }
    worldIndexLoading=true;worldCollisionDirty=false;collisionRevision++;collisionStats.rebuilds++;
};
pumpWorldIndex = function(limit) {
    var count=0,start=millis();
    while (worldIndexLoading && count<limit) {
        if (indexGroup>=indexGroups.length) { worldIndexLoading=false;break; }
        var group=indexGroups[indexGroup];
        if (indexCursor>=group.list.length) { indexGroup++;indexCursor=0;continue; }
        var obj=group.list[indexCursor];
        obj.worldKeys=[];
        indexWorldObject(group.type,obj);
        indexCursor++;indexDone++;count++;
        if (millis()-start>=4) { break; }
    }
    collisionStats.maxIndexBatch=max(collisionStats.maxIndexBatch,count);
};
getWorldCell = function(x,y) {
    return worldCells[floor(x/GRID_CELL)+","+floor(y/GRID_CELL)];
};
pumpWorld = function() {
    if (worldStage<worldTasks.length) {
        var task=worldTasks[worldStage],count=0,start=millis();
        loadPhase=task.label;
        while (worldCursor<task.count && count<task.limit) {
            task.run(worldCursor);worldCursor++;generationDone++;count++;
            if (millis()-start>=4) { break; }
        }
        collisionStats.maxGenerationBatch=max(collisionStats.maxGenerationBatch,count);
        if (worldCursor>=task.count) { worldStage++;worldCursor=0; }
        if (worldStage===worldTasks.length) { rebuildWorldCells(); }
        return;
    }
    if (worldIndexLoading) { loadPhase="Collision grid";pumpWorldIndex(128);return; }
    if (repairItems.length===0) { repairItems=treasureChests.concat(droppedItems); }
    loadPhase="Supply placement";
    var count=0,start=millis();
    while (repairCursor<repairItems.length && count<12) {
        repairWorldLoot(repairItems[repairCursor]);repairCursor++;count++;
        if (millis()-start>=4) { break; }
    }
    if (repairCursor>=repairItems.length) { filterLoot();worldLoading=false;repairItems=[];worldTasks=[]; }
};
drawLoading = function(label,progress) {
    background(22,33,41);
    drawOutlinedText("PREPARING THE ISLAND",300,228,26);
    gameTextAlign(CENTER,CENTER);gameTextSize(15);fill(167,204,204);gameText(label,300,277);
    noStroke();fill(40,61,69);rect(120,309,360,13,5);
    fill(91,212,192);rect(120,309,360*constrain(progress,0,1),13,5);
    fill(219,229,211);gameTextSize(12);gameText("ESC: BACK TO MENU",300,365);
};
prepareView = function() {
    viewSerial++;
    viewObjects={trees:[],rocks:[],crates:[],ammoCrates:[],chests:[],bushes:[]};
    var types=["trees","rocks","crates","ammoCrates","chests","bushes"];
    var reachX=GAME_W/2/zoomFactor+VIEW_BUFFER,reachY=GAME_H/2/zoomFactor+VIEW_BUFFER;
    for (var x=floor((px-reachX)/GRID_CELL)-1;x<=floor((px+reachX)/GRID_CELL)+1;x++) {
        for (var y=floor((py-reachY)/GRID_CELL)-1;y<=floor((py+reachY)/GRID_CELL)+1;y++) {
            var cell=worldCells[x+","+y];
            if (!cell) { continue; }
            for (var t=0;t<types.length;t++) {
                var type=types[t],list=cell[type];
                for (var i=0;i<list.length;i++) {
                    var obj=list[i];
                    if (obj.viewSerial===viewSerial) { continue; }
                    obj.viewSerial=viewSerial;viewObjects[type].push(obj);
                }
            }
        }
    }
};

drawSupplyChest = function(ch) {
    pushMatrix();translate(ch.x,ch.y);
    noStroke();fill(0,0,0,45);ellipse(5,8,66,34);
    stroke(65,50,48);strokeWeight(3);
    fill(227,158,57);rect(-30,-21,60,42,7);
    fill(248,208,95);rect(-28,-19,56,14,5);
    fill(118,133,149);rect(-30,4,60,9,2);
    fill(239,248,251);rect(-8,-21,16,42,3);
    fill(93,103,118);rect(-5,-2,10,12,3);
    noStroke();fill(255,255,196,70);ellipse(0,0,76,60);
    popMatrix();
    if (phase === "ground" && dist(px,py,ch.x,ch.y)<92) {
        noStroke();fill(255,248,187);gameTextAlign(CENTER,CENTER);gameTextSize(12);
        gameText("[E] Open supply chest",ch.x,ch.y-44);
    }
};
openSupplyChest = function(ch,silent) {
    if (ch.opened) { return; }
    ch.opened=true;removeWorldObject("chests",ch);propRemove(ch);
    var g= randomWeaponName(), typ=weaponStats[g].ammo;
    spawnLoot({x:ch.x-40,y:ch.y-26,type:"weapon",name:g,rarity:max(1,randomRarity()),clip:clipCapacity(g)});
    spawnLoot({x:ch.x+42,y:ch.y+4,type:"ammo",ammoType:typ,amount:ammoInfo[typ].amount*2});
    spawnLoot({x:ch.x+12,y:ch.y+45,type:"special",name:["Medkit","Big Shield","Small Shield"][floor(random(3))],rarity:0});
    addParticles(ch.x,ch.y,255,210,87,16);
    if (!silent) {promptMessage="SUPPLY CHEST OPENED!";promptTimer=65;}
};
drawChests = function() {
    for (var c=0;c<viewObjects.chests.length;c++) {
        var ch=viewObjects.chests[c];
        if (!ch.opened && nearView(ch.x,ch.y,90)) {drawSupplyChest(ch);}
    }
};
// Rules
groundedBot = function(bot) { return !bot.dropState || bot.dropState==="ground"; };
pickupBonus = function(name) {
    var st=weaponStats[name];
    return st?floor(ammoInfo[st.ammo].amount*matchSettings.ammoScale/2):0;
};
reloadDuration = function(name) {
    var st=weaponStats[name];
    return st.rocket?135:st.ammo==="shell"?110:st.ammo==="large"?100:80;
};
stormDamage = function() { return 0.06+stormRound*0.025; };
sprintTick = function(actor,wants,eligible) {
    if (actor.stamina===undefined) { actor.stamina=100;actor.sprintWait=0;actor.sprintLocked=false; }
    if (actor.sprintWait>0) { actor.sprintWait--; }
    if (actor.sprintLocked && actor.stamina>=30) { actor.sprintLocked=false; }
    actor.sprinting=wants && eligible && !actor.sprintLocked && actor.stamina>0;
    if (actor.sprinting) {
        actor.stamina=max(0,actor.stamina-0.55);actor.sprintWait=55;
        if (actor.stamina===0) { actor.sprintLocked=true; }
    } else if (actor.sprintWait===0) { actor.stamina=min(100,actor.stamina+0.32); }
    return actor.sprinting?1.55:1;
};
var pendingLandingKits=[];
var supplyLandingKit;
var pumpLandingKits;
landingKit = function(x,y) { pendingLandingKits.push({x:x,y:y}); };
supplyLandingKit = function(x,y) {
    var points=[[x+75,y],[x-45,y+65],[x-65,y-60]];
    for (var i=0;i<points.length;i++) {
        var free=findFreeSpot(points[i][0],points[i][1],31);
        if (free) { points[i]=[free.x,free.y]; }
    }
    if (matchSettings.weaponSet!==4) {
        var gun=randomWeaponName();
        if (weaponStats[gun].heal) { gun="Glock"; }
        spawnLoot({x:points[0][0],y:points[0][1],type:"weapon",name:gun,rarity:randomRarity()});
        spawnLoot({x:points[1][0],y:points[1][1],type:"ammo",ammoType:weaponStats[gun].ammo,amount:60});
    }
    spawnLoot({x:points[2][0],y:points[2][1],type:"special",name:"Medkit",rarity:0});
};
pumpLandingKits = function() {
    var count=0,start=millis();
    while (pendingLandingKits.length>0 && count<3) {
        var kit=pendingLandingKits.shift();supplyLandingKit(kit.x,kit.y);count++;
        if (millis()-start>=4) { break; }
    }
};
chooseDropSite = function(bot,party) {
    var dx=cos(planeAngle),dy=sin(planeAngle);
    var sx=mapCX-dx*planeMax/2,sy=mapCY-dy*planeMax/2;
    var slot=max(0,bot.dropSlot||0),total=max(1,bot.dropTotal||matchSettings.enemyCount);
    var interval=(planeMax-1200)/total;
    var jump=constrain(600+(slot+0.5)*interval+random(-interval*0.16,interval*0.16),450,planeMax-450);
    var expected=jump+min(420,planeMax*0.06);
    var best=null,score=-1000000,nearest=null,nearestSpace=-1;
    for (var n=0;n<16;n++) {
        var li=n%4,ai=floor(n/4);
        var lateral=(li%2===0?-1:1)*(260+li*260);
        var along=expected+(ai-1.5)*70;
        var x=sx+dx*along-dy*lateral,y=sy+dy*along+dx*lateral;
        if (!inWorld(x,y,70) || waterAt(x,y) || botBlocked(x,y,32,false)) { continue; }
        var value=random(0,35);
        var nearby=placementQuery("houses",x,y,400);
        value+=nearby.length*50;
        var closest=1000000;
        for (var r=0;r<dropReservations.length;r++) {
            var gap=dist(x,y,dropReservations[r].x,dropReservations[r].y);
            if (gap<closest) { closest=gap; }
        }
        if (closest>nearestSpace) { nearestSpace=closest;nearest={x:x,y:y,jump:jump,label:regionNames[zoneAt(x,y)]}; }
        if (closest>=300) {
            value+=min(closest,900)*0.3;
            if (value>score) { score=value;best={x:x,y:y,jump:jump,label:regionNames[zoneAt(x,y)]}; }
        }
    }
    if (!best) { best=nearest; }
    if (!best) {
        var x=sx+dx*expected,y=sy+dy*expected;
        var free=findFreeSpot(x,y,32);
        best={x:free?free.x:x,y:free?free.y:y,jump:jump,label:regionNames[zoneAt(x,y)]};
    }
    dropReservations.push(best);return best;
};
advanceFlight = function() {
    if (planeTravel<planeMax) {
        var travel=min(planeSpeed,planeMax-planeTravel);
        planeX+=cos(planeAngle)*travel;planeY+=sin(planeAngle)*travel;planeTravel+=travel;
    }
};
updateBotDrops = function() {
    for (var i=0;i<bots.length;i++) {
        var bot=bots[i];
        if (!bot.dropState || bot.dropState==="ground") { continue; }
        if (bot.dropState==="dormant") {
            if (phase!=="ground") { continue; }
            if (zombieStartFrame<0) { zombieStartFrame=matchFrames; }
            if (matchFrames<zombieStartFrame+bot.spawnOrder*72) { continue; }
            var a=bot.id*137.5,r=520+bot.id%4*65;
            var free=findFreeSpot(px+cos(a)*r,py+sin(a)*r,32);
            if (!free) { continue; }
            bot.x=free.x;bot.y=free.y;bot.dropState="ground";bot.goalX=px;bot.goalY=py;
            continue;
        }
        if (bot.dropState==="plane") {
            bot.x=planeX;bot.y=planeY;
            var jump=bot.followDrop?phase!=="plane":planeTravel>=bot.dropGoal.jump;
            if (!jump && planeTravel<planeMax) { continue; }
            bot.dropState="fall";bot.dropTimer=0;bot.airVX=cos(planeAngle)*planeSpeed;bot.airVY=sin(planeAngle)*planeSpeed;
            if (bot.followDrop) { bot.x=fx;bot.y=fy; }
        }
        var offset=bot.isZombie?400+bot.id%4*55:(bot.followDrop?150+bot.id%3*45:110);
        var tx=bot.followDrop?fx+cos(bot.id*137.5)*offset:bot.dropGoal.x;
        var ty=bot.followDrop?fy+sin(bot.id*137.5)*offset:bot.dropGoal.y;
        if (bot.followDrop) { bot.dropGoal.x=tx;bot.dropGoal.y=ty; }
        var dx=tx-bot.x,dy=ty-bot.y,d=sqrt(dx*dx+dy*dy);
        var steer=bot.dropTimer<chuteTime?6:3.5,speed=min(steer,d*0.12);
        bot.airVX+=((d>1?dx/d*speed:0)-bot.airVX)*0.08;
        bot.airVY+=((d>1?dy/d*speed:0)-bot.airVY)*0.08;
        bot.x=constrain(bot.x+bot.airVX,-WORLD_HALF+40,WORLD_HALF-40);
        bot.y=constrain(bot.y+bot.airVY,-WORLD_HALF+40,WORLD_HALF-40);bot.dropTimer++;
        if (bot.dropTimer>=fallTotal) {
            var clear=findFreeSpot(bot.x,bot.y,32);
            if (!clear) { continue; }
            bot.x=clear.x;bot.y=clear.y;bot.landX=bot.x;bot.landY=bot.y;
            bot.dropState="ground";bot.state="find equipment";bot.goalX=bot.x;bot.goalY=bot.y;bot.think=0;
            // drop
            addParticles(bot.x,bot.y,224,225,202,7);
            if (bot.followDrop && !bot.isZombie) { squadSay(bot,"Landed. Checking for a weapon.",false); }
        }
    }
};
drawAirborneBots = function() {
    for (var i=0;i<bots.length;i++) {
        var bot=bots[i];
        if (bot.dropState!=="fall" || !nearView(bot.x,bot.y,150)) { continue; }
        var t=constrain(bot.dropTimer/fallTotal,0,1),sc=1+(1-t)*0.6;
        noStroke();fill(0,0,0,35);ellipse(bot.x+45*(1-t),bot.y+45*(1-t),bodySize*sc,bodySize*sc);
        drawSkydiver(bot.x,bot.y,sc,bot.dropTimer>=chuteTime,bot.skin,bot.isZombie);
        if (bot.team===0) { fill(108,240,233);gameTextAlign(CENTER,CENTER);gameTextSize(11);gameText(bot.name,bot.x,bot.y+48); }
    }
};
botBeginUse = function(bot) {
    if (bot.healTimer>0 || bot.reloadFrames>0 || bot.alert>0 || bot.reviving) { return false; }
    for (var i=0;i<bot.inventory.length;i++) {
        var item=bot.inventory[i],data=consumableData[item.name];
        if (!data) { continue; }
        if ((data.heal>0 && bot.hp<botMaxHP(bot)*data.cap-10) || (data.shield>0 && bot.shield<data.cap-5)) {
            bot.healItem=item;bot.healTimer=data.time;bot.healStartX=bot.x;bot.healStartY=bot.y;return true;
        }
    }
    return false;
};
updateBotActions = function(bot) {
    if (bot.reviving) { bot.reloadFrames=0;bot.reloadGun=null; }
    if (bot.reloadFrames>0) {
        if (!bot.reloadGun || bot.weapon!==bot.reloadGun.name) { bot.reloadFrames=0;bot.reloadGun=null; }
        else {
            bot.reloadFrames--;
            if (bot.reloadFrames===0) {
                var type=weaponStats[bot.reloadGun.name].ammo;
                var rounds=min(clipCapacity(bot.reloadGun.name)-bot.reloadGun.clip,bot.ammoBag[type]);
                bot.reloadGun.clip+=rounds;bot.ammoBag[type]-=rounds;bot.reloadGun=null;
            }
        }
    }
    if (bot.healTimer<=0) { return false; }
    if (!bot.healItem || bot.alert>0 || bot.rescue || dist(bot.x,bot.y,bot.healStartX,bot.healStartY)>2 || botStormGoal(bot)) {
        bot.healTimer=0;bot.healItem=null;return false;
    }
    var activeData=consumableData[bot.healItem.name];
    if ((activeData.heal>0 && bot.hp>=botMaxHP(bot)*activeData.cap) ||
        (activeData.shield>0 && bot.shield>=activeData.cap)) { bot.healTimer=0;bot.healItem=null;return false; }
    bot.healTimer--;
    if (bot.healTimer===0) {
        var data=consumableData[bot.healItem.name],beforeHP=bot.hp,beforeShield=bot.shield;
        if (data.heal>0) { bot.hp=min(botMaxHP(bot)*data.cap,bot.hp+data.heal);bot.meds=max(0,bot.meds-1); }
        if (data.shield>0) { bot.shield=min(data.cap,bot.shield+data.shield);bot.potions=max(0,bot.potions-1); }
        for (var i=0;i<bot.inventory.length;i++) { if (bot.inventory[i]===bot.healItem) { consumeStack(bot.inventory,i);break; } }
        bot.useFX={life:30,shield:data.shield>0,value:round(bot.hp-beforeHP+bot.shield-beforeShield)};
        botSupplies(bot);
        bot.healItem=null;addParticles(bot.x,bot.y,100,245,195,12);
    }
    return true;
};

clipCapacity = function(name) {
    var capacities={"Glock":16,"SMG":30,"P90":50,"Sniper":5,"Tommy Gun":50,"Blaster":25,"Rifle":30,"Pump Shotgun":5,"Rocket Launcher":1,"Healing Gun":12};
    return capacities[name]||1;
};
loadClip = function(item) {
    var st=weaponStats[item.name];
    if (st && item.clip===undefined) {
        item.clip=min(clipCapacity(item.name),ammo[st.ammo]);
        ammo[st.ammo]-=item.clip;
    }
};
// reload
startReload = function() {
    var active=inventory[activeSlot];
    if (!active || !weaponStats[active.name] || playerDowned || gameResult!=="") { return; }
    if (reloadFrames>0 || useFrames>0 || active===reloadItem) { return; }
    loadClip(active);
    var type=weaponStats[active.name].ammo;
    if (active.clip>=clipCapacity(active.name) || ammo[type]<=0) { return; }
    reloadItem=active;
    reloadTotal=reloadDuration(active.name);
    reloadFrames=reloadTotal;
};
cancelUse = function(reason) {
    if (useFrames>0 && reason) { promptMessage=reason;promptTimer=50; }
    useItem=null;useFrames=0;
};
beginUse = function(name) {
    if (useFrames>0 || reloadFrames>0 || playerDowned || playerReviveTarget || gameResult!=="") { return; }
    var item=inventory[activeSlot],data=consumableData[name];
    if (!data || !item || item.name!==name) { return; }
    if (movementHeld() || buildMode) { promptMessage="Stand still to use "+name;promptTimer=55;return; }
    if (data.heal>0 && playerHP>=MAX_HP*data.cap) {
        promptMessage=playerHP>=MAX_HP?"Health is full":"Bandages stop at "+round(data.cap*100)+"% health";promptTimer=65;return;
    }
    if (data.shield>0 && playerShield>=data.cap) {
        promptMessage=playerShield>=100?"Shield is full":name+" stops at "+data.cap+" shield";promptTimer=65;return;
    }
    isPunching=false;punchProgress=0;
    useItem=item;useTotal=data.time;useFrames=useTotal;useX=px;useY=py;
};
updateActions = function() {
    portalCooldown=max(0,portalCooldown-1);
    throwPoseFrames=max(0,throwPoseFrames-1);playerUseFX.life=max(0,playerUseFX.life-1);
    var active=inventory[activeSlot];
    if (reloadFrames>0) {
        if (active!==reloadItem) { reloadFrames=0;reloadItem=null; }
        else {
            reloadFrames--;
            if (reloadFrames===0) {
                var type=weaponStats[active.name].ammo;
                var amount=min(clipCapacity(active.name)-active.clip,ammo[type]);
                active.clip+=amount;ammo[type]-=amount;
                reloadItem=null;
            }
        }
    }
    if (useFrames>0) {
        if (active!==useItem) { cancelUse("Use canceled - changed item"); }
        else if (movementHeld() || buildMode || dist(px,py,useX,useY)>2) { cancelUse("Use canceled - moving"); }
        else if ((consumableData[useItem.name].heal>0 && playerHP>=MAX_HP*consumableData[useItem.name].cap) ||
            (consumableData[useItem.name].shield>0 && playerShield>=consumableData[useItem.name].cap)) { cancelUse("Already full - item saved"); }
        else {
            useFrames--;
            if (useFrames===0) {
                var name=useItem.name;
                var data=consumableData[name];
                var beforeHP=playerHP,beforeShield=playerShield;
                if (data.heal>0) { playerHP=min(MAX_HP*data.cap,playerHP+data.heal); }
                if (data.shield>0) { playerShield=min(data.cap,playerShield+data.shield); }
                playerUseFX={life:30,shield:data.shield>0,value:round(playerHP-beforeHP+playerShield-beforeShield)};
                promptMessage=(data.shield>0?"Shield +":"Healed +")+playerUseFX.value;promptTimer=65;
                consumeSlot(activeSlot);cancelUse();
                addParticles(px,py,100,245,195,16);
            }
        }
    }
};
drawActionHUD = function() {
    var active=inventory[activeSlot];
    var st=weaponStats[active.name];
    if (st) {
        loadClip(active);
        noStroke();fill(25,35,45,220);rect(230,464,140,28,6);
        fill(240,246,249);gameTextSize(17);gameTextAlign(CENTER,CENTER);
        gameText(active.clip+" / "+ammo[st.ammo],300,477);
    }
    if (reloadFrames>0 || useFrames>0) {
        var remaining=reloadFrames>0?reloadFrames:useFrames;
        var total=reloadFrames>0?reloadTotal:useTotal;
        var label=reloadFrames>0?"RELOADING":useItem.name;
        noStroke();fill(26,35,43,220);rect(190,418,220,35,6);
        fill(240,247,250);gameTextAlign(CENTER,CENTER);gameTextSize(12);
        gameText(label+" "+ceil(remaining/60)+"s",300,430);
        fill(76,201,235);rect(200,443,200*(1-remaining/total),5,2);
    }
};
gameKeyPressed = function() {
    var repeat = keys[keyCode] === true;
    keys[keyCode] = true;
    if (worldLoading || !botsMade) {
        if (keyCode===27) { returnToMenu(); }
        keys=[];return;
    }
    if (requestChooserOpen) {
        var chooserCount=weaponNames.length+2;
        if (keyCode===27 || keyCode===84) { if (!repeat) { closeRequestChooser(); } return; }
        if (keyCode===13 || keyCode===32) { if (!repeat) { chooseRequestItem(requestChooserIndex); } return; }
        if (keyCode===38 || keyCode===87) { requestChooserIndex=(requestChooserIndex+chooserCount-2)%chooserCount;return; }
        if (keyCode===40 || keyCode===83) { requestChooserIndex=(requestChooserIndex+2)%chooserCount;return; }
        if (keyCode===37 || keyCode===65) { requestChooserIndex=(requestChooserIndex+chooserCount-1)%chooserCount;return; }
        if (keyCode===39 || keyCode===68) { requestChooserIndex=(requestChooserIndex+1)%chooserCount;return; }
        if (keyCode>=49 && keyCode<=57) { chooseRequestItem(keyCode-49);return; }
        if (keyCode===48) { chooseRequestItem(9);return; }
        keys[keyCode]=false;
        return;
    }
    if (chatOpen && keyCode===27) { chatOpen=false;keys=[];return; }
    if (chatOpen && !repeat && ((keyCode>=49 && keyCode<=57) || keyCode===48 || keyCode===84)) {
        issueCommand(keyCode===48?9:keyCode===84?10:keyCode-49,chatAimX,chatAimY);
        return;
    }
    if ((keyCode === 80 || keyCode === 27) && !repeat) {
        if (!pauseLatch && gameResult === "") { paused=!paused; keys=[]; dragSlot=-1; pauseLatch=true; }
        return;
    }
    if (paused || repeat) { return; }

    if (keyCode === 32 && phase === "plane") {
        jumpRequested = true;
    }

    if (gameResult !== "") { return; }
    if (chatOpen && keyCode!==67) { return; }
    if (playerDowned && keyCode!==67 && keyCode!==86) { return; }
    if (keyCode===82 && phase==="ground" && !playerDowned) { startReload(); }
    if (keyCode === 88 && phase === "ground") { dropSelectedItem(); }
    if (keyCode === 81 && phase === "ground") { buildMode=!buildMode; dragSlot=-1; }
    if (keyCode === 66 && buildMode) { buildStone=!buildStone; }
    if (keyCode === 84 && buildMode) { buildVertical=!buildVertical; }
    if (keyCode === 84 && !buildMode && phase==="ground") { openRequestChooser(); return; }
    if (keyCode===67 && phase==="ground") {
        chatOpen=!chatOpen;keys=[];dragSlot=-1;
        chatAimX=px+(gameMouseX-GAME_W/2)/zoomFactor;
        chatAimY=py+(gameMouseY-GAME_H/2)/zoomFactor;
        return;
    }
    if (keyCode===86) {
        issueCommand(2,px+(gameMouseX-GAME_W/2)/zoomFactor,py+(gameMouseY-GAME_H/2)/zoomFactor);
        return;
    }
    if (playerDowned) { return; }
    if (keyCode === 71 && phase === "ground") { quickGrenade(); }
    if (keyCode === 72 && phase === "ground") { quickHeal(); }
    if (keyCode >= 49 && keyCode <= 54) {
        var slotIdx = keyCode - 49;
        if (slotIdx < inventory.length) {
            activeSlot = slotIdx;
        }
    }

    if ((keyCode === 69 || keyCode === 101) && phase === "ground") {
        if (nearestDowned(px,py,95)) { return; }
        if (usePortal()) { return; }
        var pickedUpWeapon = false;
        for (var ci=0;ci<treasureChests.length;ci++) {
            if (!treasureChests[ci].opened && dist(px,py,treasureChests[ci].x,treasureChests[ci].y)<90 && interactionClear(treasureChests[ci].x,treasureChests[ci].y,treasureChests[ci])) {
                openSupplyChest(treasureChests[ci]);pickedUpWeapon=true;break;
            }
        }
        var nearbyLoot=queryLoot(px,py,bodySize/2+36);
        for (var i = nearbyLoot.length - 1; i >= 0; i--) {
            var item = nearbyLoot[i];
            if (item.type!=="ammo" && item.type!=="wood" && (matchSettings.weaponSet!==4 || item.type!=="weapon")) {
                var dItem = dist(px, py, item.x, item.y);
                if (!pickedUpWeapon && dItem <= (bodySize / 2) + 35 && interactionClear(item.x,item.y,item)) {
                    var amount=stackCount(item),remaining=mergeStack(inventory,item);
                    if (remaining>0 && item.type==="weapon" && inventory.length>=6 && activeSlot>0) { dropSelectedItem(); }
                    if (remaining>0 && inventory.length<6) {
                        var accepted=min(remaining,stackLimit(item.name));
                        inventory.push({name:item.name||"Glock",rarity:item.rarity||0,clip:item.clip,count:accepted});
                        activeSlot=inventory.length-1;remaining-=accepted;
                        if (weaponStats[item.name||"Glock"] && item.clip===undefined) {
                            ammo[weaponStats[item.name||"Glock"].ammo]+=pickupBonus(item.name||"Glock");
                        }
                    }
                    if (remaining<amount) {
                        promptMessage="Picked up "+item.name+" x"+(amount-remaining);promptTimer=60;
                        addParticles(item.x,item.y,235,130,50,8);
                    } else { promptMessage="Inventory or stack full";promptTimer=50; }
                    if (remaining===0) { takeLoot(item); }
                    else { item.count=remaining; }
                    pickedUpWeapon = true;
                    break;
                }
            }
        }
        if (!pickedUpWeapon) {
            for (var dI = 0; dI < houses.length; dI++) {
                var dr = houses[dI].door;
                if (dist(px,py,dr.x+dr.w/2,dr.y+dr.h/2)<=(bodySize/2)+75 && interactionClear(dr.x+dr.w/2,dr.y+dr.h/2,dr)) {
                    var changed=toggleDoor(houses[dI]);
                    if (!changed) { promptMessage="Doorway blocked"; }
                    else if (houses[dI].open) {
                        promptMessage = "Opened Door";
                    } else {
                        promptMessage = "Closed Door";
                    }
                    promptTimer = 40;
                    pickedUpWeapon = true;
                    break;
                }
            }
        }
        if (!pickedUpWeapon) {
            var brokeCrate = false;

            for (var c = crates.length - 1; c >= 0; c--) {
                var cr = crates[c];
                var dCrate = dist(px, py, cr.x, cr.y);

                if (dCrate <= (bodySize / 2) + (cr.s / 2) + 35 && interactionClear(cr.x,cr.y,cr)) {
                    dropCrateLoot(cr.x,cr.y,cr.kind);
                    promptMessage=cr.kind==="health"?"Health crate opened":cr.kind==="grenade"?"Grenade crate opened":"Supply crate opened";
                    promptTimer = 80;
                    addParticles(cr.x, cr.y, 220, 142, 74, 18);
                    removeWorldObject("crates",cr);propRemove(cr);crates.splice(c,1);
                    brokeCrate = true;
                    break;
                }
            }

            if (!brokeCrate) {
                for (var a = ammoCrates.length - 1; a >= 0; a--) {
                    var ac = ammoCrates[a];
                    var dAmmo = dist(px, py, ac.x, ac.y);

                    if (dAmmo <= (bodySize / 2) + (ac.s / 2) + 35 && interactionClear(ac.x,ac.y,ac)) {
                        dropAmmoLoot(ac.x, ac.y);
                        promptMessage = "Destroyed Ammo Crate!";
                        promptTimer = 80;
                        addParticles(ac.x, ac.y, 46, 180, 90, 18);
                        removeWorldObject("ammoCrates",ac);ammoCrates.splice(a,1);
                        break;
                    }
                }
            }
        }
    }
};

gameKeyReleased = function() {
    if (keyCode===80 || keyCode===27) { pauseLatch=false; }
    keys[keyCode] = false;
};

// Details
drawDetailGround = function(left,top,right,bottom) {
    var spacing=155;
    var viewX=GAME_W/2/zoomFactor+VIEW_BUFFER;
    var viewY=GAME_H/2/zoomFactor+VIEW_BUFFER;
    var xMin=max(left,px-viewX),xMax=min(right,px+viewX);
    var yMin=max(top,py-viewY),yMax=min(bottom,py+viewY);
    for (var dx=floor(xMin/spacing)*spacing;dx<xMax;dx+=spacing) {
        for (var dy=floor(yMin/spacing)*spacing;dy<yMax;dy+=spacing) {
            var seed=terrainHash(dx+51,dy+17);
            if (seed<0.46) { continue; }
            var x=dx+seed*115;
            var y=dy+terrainHash(dx+23,dy+41)*115;
            if (waterAt(x,y)) {
                var wave=sin(frameCount*1.4+seed*360)*4;
                noFill();stroke(186,234,244,100);strokeWeight(2);
                arc(x,y,24+wave,10,12,150);
                arc(x+8,y+10,17-wave*0.5,7,190,330);
                continue;
            }
            if (abs(y-roadAt(x))<135 || abs(y-(2400+440*sin(x*0.075)))<30) { continue; }
            var zone=zoneAt(x,y);
            if (zone===4 || zone===5 || zone===2 || zone===8 || zone===0) {
                noStroke();fill(30,43,43,26);ellipse(x+2,y+3,14,8);
                stroke(66,78,77,130);strokeWeight(1.5);
                if (zone===0) { fill(230,243,240); }
                else if (zone===2 || zone===8) { fill(204,167,115); }
                else { fill(155,165,157); }
                quad(x-6,y,x-2,y-5,x+5,y-3,x+7,y+2);
                noStroke();fill(255,255,255,70);ellipse(x-1,y-2,4,2);
            } else {
                stroke(47,93,56,160);strokeWeight(2);
                line(x,y+3,x,y-6);line(x,y+2,x-5,y-2);
                noStroke();
                if (zone===6) { fill(221,165,240); }
                else if (seed>0.78) { fill(251,215,100); }
                else { fill(238,228,203); }
                ellipse(x-3,y-7,5,5);ellipse(x+3,y-7,5,5);
                ellipse(x,y-10,5,5);ellipse(x,y-4,5,5);
                fill(182,123,49);ellipse(x,y-7,3,3);
            }
        }
    }
    noStroke();
};
drawLootAccent = function(item) {
    if (item.type!=="weapon" && item.type!=="special") { return; }
    var rgb=item.type==="weapon"?rarityRGB[item.rarity||0]:[85,220,195];
    var pulse=sin(frameCount*2+item.x*0.3)*3;
    noFill();stroke(rgb[0],rgb[1],rgb[2],110);strokeWeight(2);
    ellipse(item.x,item.y+7,48+pulse,21+pulse*0.3);
    if ((item.rarity||0)>=3) {
        var spin=frameCount*1.8+item.y;
        noStroke();fill(rgb[0],rgb[1],rgb[2],175);
        var sx=item.x+cos(spin)*29,sy=item.y+sin(spin)*16;
        quad(sx,sy-5,sx+2,sy,sx,sy+5,sx-2,sy);
    }
    noStroke();
};
drawWaypoint = function() {
    if (!waypoint) { return; }
    if (dist(px,py,waypoint.x,waypoint.y)<65) {
        waypoint=null;
        return;
    }
    if (!nearView(waypoint.x,waypoint.y,65)) { return; }
    var lift=sin(frameCount*3)*4;
    stroke(39,46,45);strokeWeight(3);
    fill(255,207,84,180);ellipse(waypoint.x,waypoint.y,38,16);
    line(waypoint.x,waypoint.y-4,waypoint.x,waypoint.y-49+lift);
    fill(255,217,110);
    triangle(waypoint.x,waypoint.y-49+lift,waypoint.x+25,waypoint.y-40+lift,waypoint.x,waypoint.y-31+lift);
    noStroke();
};
drawExtraHUD = function() {
    if (stamina<100 || sprinting) {
        noStroke();fill(25,34,40,205);rect(20,473,122,26,5);
        fill(62,76,79);rect(28,491,106,3,1);
        fill(sprintLocked?color(237,139,88):color(255,214,103));
        rect(28,491,106*stamina/100,3,1);
        gameTextAlign(LEFT,CENTER);gameTextSize(10);
        gameText(sprintLocked?"RECOVERING":"SHIFT: SPRINT",28,482);
    }
    if (waypoint) {
        var wx=(waypoint.x-px)*zoomFactor;
        var wy=(waypoint.y-py)*zoomFactor;
        var factor=min(1,min(242/max(1,abs(wx)),205/max(1,abs(wy))));
        var sx=300+wx*factor,sy=300+wy*factor;
        if (factor<1) {
            pushMatrix();translate(sx,sy);rotate(atan2(wy,wx));
            stroke(36,43,42);strokeWeight(2);fill(255,211,92);
            triangle(9,0,-5,-6,-5,6);popMatrix();
        }
        fill(255,221,135);gameTextAlign(CENTER,CENTER);gameTextSize(10);
        gameText(round(dist(px,py,waypoint.x,waypoint.y)/10)+" M",sx,sy+17);
    }
    if (!buildMode && gameMouseY>280 && gameMouseY<465 && dragSlot<0) {
        var spread=6+min(10,recoil*2);
        noFill();stroke(28,35,38,180);strokeWeight(3);
        ellipse(gameMouseX,gameMouseY,4,4);
        stroke(255,244,206,220);strokeWeight(1.5);
        line(gameMouseX-spread-4,gameMouseY,gameMouseX-spread,gameMouseY);
        line(gameMouseX+spread,gameMouseY,gameMouseX+spread+4,gameMouseY);
        line(gameMouseX,gameMouseY-spread-4,gameMouseX,gameMouseY-spread);
        line(gameMouseX,gameMouseY+spread,gameMouseX,gameMouseY+spread+4);
    }
    noStroke();
};

terrainHash = function(x, y) {
    var v = sin(x * 131.71 + y * 57.39) * 43758.5453;
    return v - floor(v);
};
drawRibbon = function(xMin,xMax,step,fn,halfW,r,g,b) {
    noStroke(); fill(r,g,b); beginShape();
    for (var x=xMin; x<=xMax+step; x+=step) {
        vertex(x,fn(x)-halfW);
    }
    for (var x=xMax+step; x>=xMin; x-=step) {
        vertex(x,fn(x)+halfW);
    }
    endShape(CLOSE);
};
drawDistricts = function(left,top,right,bottom) {
    var cuts=[-WORLD_HALF,-5300,5300,WORLD_HALF];
    noStroke();
    for (var row=0;row<3;row++) {
        for (var col=0;col<3;col++) {
            var x=max(left,cuts[col]);
            var y=max(top,cuts[row]);
            var w=min(right,cuts[col+1])-x;
            var h=min(bottom,cuts[row+1])-y;
            if (w>0 && h>0) {
                var rgb=regionColors[row*3+col];
                fill(rgb[0],rgb[1],rgb[2]);
                rect(x,y,w,h);
            }
        }
    }
};
drawCompounds = function() {
    noStroke();
    for (var i=0;i<compounds.length;i++) {
        var c=compounds[i];
        if (!nearView(c.x,c.y,c.r+300)) { continue; }
        fill(c.zone===5?color(99,103,108):c.zone===4?color(130,136,137):color(159,145,114));
        rect(c.x-c.r,c.y-c.r,c.r*2,c.r*2,20);
        stroke(c.zone===4||c.zone===5?color(68,77,86):color(195,171,125));
        strokeWeight(180);
        line(c.x-c.r-70,c.y,c.x+c.r+70,c.y);
        line(c.x,c.y-c.r-70,c.x,c.y+c.r+70);
        noStroke();
        fill(29,40,49,100);
        rect(c.x-270,c.y-115,540,55,8);
        fill(239,232,208);
        gameTextAlign(CENTER,CENTER);gameTextSize(16);
        gameText(c.label,c.x,c.y-89);
        if (c.zone===3) {
            for (var field=0;field<6;field++) {
                fill(176,159,72);
                rect(c.x+450,c.y+550+field*65,750,32);
            }
        }
    }
};
drawMapBarriers = function() {
    var reach = max(GAME_W, GAME_H) / zoomFactor;
    var nearby = placementQuery("barriers", px, py, reach + 250);
    for (var f=0;f<nearby.length;f++) {
        var fence=nearby[f];
        if (!nearView(fence.x+fence.w/2,fence.y+fence.h/2,max(fence.w,fence.h)/2+30)) { continue; }
        stroke(59,67,68);strokeWeight(3);fill(139,143,139);
        rect(fence.x,fence.y,fence.w,fence.h,2);
    }
};
drawGround = function() {
    prepareView();
    background(108, 151, 76);
    noStroke();
    var reach = max(GAME_W,GAME_H) / zoomFactor + VIEW_BUFFER;
    var left = max(-WORLD_HALF,px-reach), right=min(WORLD_HALF,px+reach);
    var top = max(-WORLD_HALF,py-reach), bottom=min(WORLD_HALF,py+reach);
    drawDistricts(left,top,right,bottom);
    var cell=340;
    for (var xx=floor(left/cell)*cell;xx<right;xx+=cell) {
        for (var yy=floor(top/cell)*cell;yy<bottom;yy+=cell) {
            var rv=terrainHash(xx,yy);
            if (rv>0.29) {
                if (rv>0.76) { fill(88,135,71,75); }
                else if (rv>0.54) { fill(147,178,91,70); }
                else {fill(108,167,85,60);}
                ellipse(xx+cell*terrainHash(xx+8,yy)*0.85,
                        yy+cell*terrainHash(xx,yy+9)*0.85,
                        cell*(0.7+rv),cell*(0.8+rv));
            }
        }
    }
    var step=90;
    var ribbonMin=floor((left-220)/step)*step;
    var ribbonMax=ceil((right+220)/step)*step;
    drawRibbon(ribbonMin,ribbonMax,step,roadAt,126,168,145,83);
    drawRibbon(ribbonMin,ribbonMax,step,roadAt,105,204,166,98);
    drawRibbon(ribbonMin,ribbonMax,step,roadAt,83,217,175,107);
    drawCompounds();
    drawRibbon(ribbonMin,ribbonMax,step,riverAt,335,137,169,171);
    drawRibbon(ribbonMin,ribbonMax,step,riverAt,312,94,159,186);
    drawRibbon(ribbonMin,ribbonMax,step,riverAt,268,64,144,185);
    drawRibbon(ribbonMin,ribbonMax,step,riverAt,195,57,130,179);
    pushMatrix();
    rotate(90);
    drawRibbon(top-240,bottom+240,90,function(y) { return -branchAt(y); },225,137,169,171);
    drawRibbon(top-240,bottom+240,90,function(y) { return -branchAt(y); },195,69,145,188);
    popMatrix();
    noStroke();
    for (var lakeI=0;lakeI<lakes.length;lakeI++) {
        var lake=lakes[lakeI];
        if (!nearView(lake.x,lake.y,lake.r+100)) { continue; }
        fill(152,178,161);ellipse(lake.x,lake.y,lake.r*2+65,lake.r*2+65);
        fill(67,143,185);ellipse(lake.x,lake.y,lake.r*2,lake.r*2);
    }
    for (var bridgeI=0;bridgeI<bridges.length;bridgeI++) {
        var bridge=bridges[bridgeI];
        if (!nearView(bridge.x,bridge.y,1000)) { continue; }
        stroke(58,66,73);strokeWeight(6);fill(152,136,108);
        rect(bridge.x,bridge.y,bridge.w,bridge.h);
        stroke(201,187,149);strokeWeight(2);
        if (bridge.h>bridge.w) {
            for (var plank=20;plank<bridge.h;plank+=30) { line(bridge.x,bridge.y+plank,bridge.x+bridge.w,bridge.y+plank); }
        } else {
            for (var plankX=20;plankX<bridge.w;plankX+=30) { line(bridge.x+plankX,bridge.y,bridge.x+plankX,bridge.y+bridge.h); }
        }
    }
    drawMapBarriers();
    drawLandmarks();
    for (var x2=ribbonMin;x2<ribbonMax;x2+=step) {
        var y1=2400+440*sin(x2*0.075);
        var y2=2400+440*sin((x2+step)*0.075);
        stroke(214,178,117,120);strokeWeight(30);
        line(x2,y1,x2+step,y2);
    }
    noStroke();
    for (var gx=floor(left/105)*105;gx<right;gx+=105) {
        for (var gy=floor(top/105)*105;gy<bottom;gy+=105) {
            if (terrainHash(gx,gy) > 0.73 && abs(gy-riverAt(gx))>350) {
                var fx=gx+terrainHash(gx+11,gy)*70;
                var fy=gy+terrainHash(gx,gy+22)*70;
                stroke(84,133,65,85);strokeWeight(2);
                line(fx,fy,fx-3,fy-8);line(fx,fy,fx+4,fy-9);
            }
        }
    }
    drawDetailGround(left,top,right,bottom);
    noFill();stroke(45,63,72);strokeWeight(24);
    rect(-WORLD_HALF,-WORLD_HALF,WORLD_SIZE,WORLD_SIZE);
};

drawTree = function(t) {
    pushMatrix();translate(t.x,t.y);
    if (t.hitTimer > 0) { translate(random(-3,3),random(-3,3)); }
    var palette = [
        [27,113,65,45,158,90,91,191,107],
        [16,99,92,34,147,131,75,187,156],
        [117,81,37,184,120,58,220,161,83],
        [89,34,75,140,52,102,184,88,126],
        [55,129,80,91,176,111,159,210,137]
    ];
    var c = palette[t.kind || 0];
    var r=t.r;
    noStroke();fill(0,0,0,33);ellipse(7,12,r*1.9,r*1.85);
    stroke(35,53,43);strokeWeight(6);
    fill(c[0],c[1],c[2]);
    beginShape();
    for (var a=0;a<360;a+=22.5) {
        var rr=r*(0.88+0.08*sin(a*7+(t.x+t.y)*0.03));
        vertex(cos(a)*rr,sin(a)*rr);
    }
    endShape(CLOSE);
    noStroke();fill(c[3],c[4],c[5]);
    for (var b=0;b<360;b+=60) {
        ellipse(cos(b)*r*0.48,sin(b)*r*0.48,r*0.78,r*0.78);
    }
    fill(c[6],c[7],c[8]);ellipse(-r*0.2,-r*0.22,r*0.87,r*0.83);
    fill(255,255,255,20);ellipse(-r*0.32,-r*0.33,r*0.42,r*0.38);
    popMatrix();
};

drawRock = function(rk) {
    pushMatrix();
    translate(rk.x, rk.y);

    if (rk.hitTimer > 0) {
        translate(random(-4, 4), random(-4, 4));
    }

    var r = rk.r;

    noStroke();
    fill(0, 0, 0, 35);
    ellipse(6, 10, r * 2.1, r * 2.1);

    stroke(42, 46, 52);
    strokeWeight(10);
    strokeJoin(ROUND);
    fill(112, 132, 153);

    beginShape();
    for (var a = 22.5; a < 360; a += 45) {
        vertex(cos(a) * r, sin(a) * r);
    }
    endShape(CLOSE);

    noStroke();
    fill(78, 96, 116, 180);
    beginShape();
    vertex(cos(22.5) * (r - 6), sin(22.5) * (r - 6));
    vertex(cos(67.5) * (r - 6), sin(67.5) * (r - 6));
    vertex(cos(112.5) * (r - 6), sin(112.5) * (r - 6));
    vertex(cos(157.5) * (r - 6), sin(157.5) * (r - 6));
    vertex(cos(157.5) * (r - 22), sin(157.5) * (r - 22));
    vertex(cos(112.5) * (r - 22), sin(112.5) * (r - 22));
    vertex(cos(67.5) * (r - 22), sin(67.5) * (r - 22));
    vertex(cos(22.5) * (r - 22), sin(22.5) * (r - 22));
    endShape(CLOSE);

    fill(78, 96, 116);
    rect(-r * 0.12, r * 0.38, r * 0.24, r * 0.4, 6);

    ellipse(-r * 0.35, -r * 0.18, r * 0.12, r * 0.12);
    ellipse(-r * 0.2, -r * 0.35, r * 0.11, r * 0.11);
    ellipse(r * 0.32, -r * 0.22, r * 0.1, r * 0.1);
    ellipse(r * 0.18, r * 0.22, r * 0.13, r * 0.13);

    popMatrix();
};

drawBush = function(b, isInside) {
    pushMatrix();
    translate(b.x, b.y);

    var alphaVal = isInside ? 130 : 255;
    var r = b.r;

    if (!isInside) {
        noStroke();
        fill(0, 0, 0, 30);
        ellipse(6, 10, r * 2.1, r * 2.1);
    }

    stroke(42, 52, 38, alphaVal);
    strokeWeight(8);
    strokeJoin(ROUND);
    fill(132, 198, 76, alphaVal);

    beginShape();
    var lobes = 8;
    for (var a = 0; a < 360; a += 5) {
        var rMod = r + sin(a * lobes) * (r * 0.12);
        vertex(cos(a) * rMod, sin(a) * rMod);
    }
    endShape(CLOSE);

    noStroke();
    fill(168, 218, 92, alphaVal);
    beginShape();
    for (var a = 0; a < 360; a += 5) {
        var rMod = (r * 0.7) + sin(a * lobes) * (r * 0.08);
        vertex(cos(a) * rMod, sin(a) * rMod);
    }
    endShape(CLOSE);

    fill(122, 182, 70, alphaVal);
    beginShape();
    for (var a = 0; a < 360; a += 15) {
        var rMod = (r * 0.22) + sin(a * 8) * (r * 0.04);
        vertex(cos(a) * rMod, sin(a) * rMod);
    }
    endShape(CLOSE);

    popMatrix();
};

drawCrate = function(c) {
    pushMatrix();
    translate(c.x,c.y);
    if (c.hitTimer>0) { translate(random(-4,4),random(-4,4)); }
    rectMode(CENTER);
    var s=c.s;
    if (c.kind==="health" || c.kind==="grenade") {
        noStroke();fill(0,0,0,38);rect(5,8,s*1.05,s*1.05,12);
        stroke(42,45,38);strokeWeight(7);strokeJoin(ROUND);
        fill(c.kind==="health"?color(74,148,91):color(107,126,67));
        rect(0,0,s,s,11);
        noStroke();fill(c.kind==="health"?color(113,197,119):color(166,160,73));
        rect(0,-s*0.29,s*0.72,s*0.14,4);
        rect(0,s*0.29,s*0.72,s*0.14,4);
        stroke(42,45,38);strokeWeight(3);
        fill(c.kind==="health"?color(238,239,217):color(69,83,58));
        rect(0,0,s*0.48,s*0.48,6);
        if (c.kind==="health") {
            noStroke();fill(218,69,74);
            rect(0,0,s*0.13,s*0.34,2);rect(0,0,s*0.34,s*0.13,2);
        } else {
            stroke(37,45,39);strokeWeight(2);fill(71,125,67);
            ellipse(0,3,s*0.23,s*0.29);
            fill(147,157,149);rect(0,-s*0.16,s*0.13,s*0.11,2);
            noFill();ellipse(s*0.08,-s*0.17,s*0.14,s*0.11);
            stroke(226,206,108);strokeWeight(2);
            line(-s*0.08,3,s*0.08,3);line(0,-s*0.08,0,s*0.14);
        }
    } else {
    noStroke();
    fill(0, 0, 0, 35);
    rect(5, 8, s * 1.05, s * 1.05, 14);

    stroke(42, 45, 38);
    strokeWeight(8);
    strokeJoin(ROUND);
    fill(228, 155, 92);
    rect(0, 0, s, s, 12);

    noStroke();
    fill(245, 192, 138);
    triangle(-s * 0.5 + 4, -s * 0.5 + 4, -s * 0.5 + 4, -s * 0.2, -s * 0.2, -s * 0.5 + 4);

    fill(198, 118, 60);
    triangle(s * 0.5 - 4, s * 0.5 - 4, s * 0.5 - 4, s * 0.2, s * 0.2, s * 0.5 - 4);

    var inS = s * 0.64;
    stroke(42, 45, 38);
    strokeWeight(5);
    fill(175, 105, 48);
    rect(0, 0, inS, inS, 6);

    pushMatrix();
    rotate(45);
    stroke(42, 45, 38);
    strokeWeight(4);
    fill(225, 150, 85);
    rect(0, 0, inS * 1.22, inS * 0.26, 3);
    popMatrix();

    pushMatrix();
    rotate(-45);
    stroke(42, 45, 38);
    strokeWeight(4);
    fill(210, 138, 75);
    rect(0, 0, inS * 1.22, inS * 0.26, 3);
    popMatrix();

    }
    rectMode(CORNER);
    popMatrix();
    if (phase==="ground" && dist(px,py,c.x,c.y)<=(bodySize/2)+(c.s/2)+35) {
        fill(255,255,255);gameTextAlign(CENTER,CENTER);gameTextSize(13);
        var label=c.kind==="health"?"[E] Open Health Crate":c.kind==="grenade"?"[E] Open Grenade Crate":"[E] Open Supply Crate";
        gameText(label,c.x,c.y-c.s*0.75-4);
    }
};

drawAmmoCrate = function(c) {
    pushMatrix();
    translate(c.x, c.y);

    if (c.hitTimer > 0) {
        translate(random(-4, 4), random(-4, 4));
    }

    rectMode(CENTER);
    var s = c.s;

    noStroke();
    fill(0, 0, 0, 35);
    rect(5, 8, s * 1.05, s * 1.05, 16);

    stroke(38, 42, 45);
    strokeWeight(8);
    strokeJoin(ROUND);
    fill(52, 56, 58);
    rect(0, 0, s, s, 16);

    var inS = s * 0.72;
    stroke(25, 80, 45);
    strokeWeight(4);
    fill(35, 134, 79);
    rect(0, 0, inS, inS, 6);

    noStroke();
    fill(54, 164, 99);
    triangle(-inS * 0.5 + 2, -inS * 0.5 + 2, -inS * 0.5 + 2, inS * 0.2, inS * 0.2, -inS * 0.5 + 2);

    fill(24, 98, 52);
    triangle(inS * 0.5 - 2, inS * 0.5 - 2, inS * 0.5 - 2, -inS * 0.2, -inS * 0.2, inS * 0.5 - 2);

    fill(35, 134, 79);
    rect(0, 0, inS * 0.76, inS * 0.76, 4);

    noStroke();
    fill(42, 45, 48);
    rect(0, 2, s * 0.28, s * 0.52, 10, 10, 4, 4);

    fill(248, 186, 38);
    triangle(0, -s * 0.16, -s * 0.08, -s * 0.04, s * 0.08, -s * 0.04);

    fill(248, 186, 38);
    rect(0, s * 0.04, s * 0.14, s * 0.12, 2);

    fill(235, 130, 35);
    rect(0, s * 0.15, s * 0.14, s * 0.1, 2);

    rectMode(CORNER);
    popMatrix();

    var dPlayer = dist(px, py, c.x, c.y);
    if (phase === "ground" && dPlayer <= (bodySize / 2) + (c.s / 2) + 35) {
        fill(255, 255, 255);
        gameTextAlign(CENTER, CENTER);
        gameTextSize(13);
        gameText("[E] Open Ammo Crate",c.x,c.y-c.s*0.75-4);
    }
};

drawGlockGraphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    rectMode(CENTER);

    noStroke();fill(0,0,0,45);ellipse(2,6,47,17);
    stroke(28,38,48);strokeWeight(2.5);
    fill(43,63,81);rect(-7,8,12,23,3);
    fill(218,122,64);rect(4,-4,43,12,3);
    fill(242,167,89);rect(-9,-7,27,4,2);
    fill(30,41,51);rect(23,-4,11,12,2);
    fill(35,42,49);rect(3,5,9,8,3);
    noFill();stroke(25,31,37);strokeWeight(2);
    arc(-3,5,18,16,0,165);

    rectMode(CORNER);
    popMatrix();
};

drawHealingGunGraphic = function(x,y,sc,rot) {
    pushMatrix();translate(x,y);rotate(rot||0);scale(sc||1);
    stroke(31,91,98);strokeWeight(5);strokeJoin(ROUND);
    fill(223,250,248);rect(-85,-30,115,35,8);
    fill(51,171,165);rect(-85,5,115,22,6);
    fill(211,255,240);rect(-40,-25,48,10,4);
    fill(48,109,123);rect(28,-20,46,20,4);
    fill(117,239,197);rect(68,-16,26,13,4);
    fill(35,116,124);rect(-54,25,24,50,6);
    fill(239,250,249);rect(-52,37,20,20,4);
    noStroke();fill(65,203,170);rect(-18,-18,12,28,2);
    rect(-26,-10,28,12,2);
    fill(93,245,202);ellipse(6,0,18,18);
    popMatrix();
};

drawGunGraphic = function(name, x, y, sc, rot) {
    if (name === "Glock") {
        drawGlockGraphic(x, y, sc, rot);
    } else if (name === "SMG") {
        drawSMGGraphic(x, y, sc, rot);
    } else if (name === "P90") {
        drawP90Graphic(x, y, sc, rot);
    } else if (name === "Sniper") {
        drawSniperGraphic(x, y, sc, rot);
    } else if (name === "Tommy Gun") {
        drawTommyGunGraphic(x, y, sc, rot);
    } else if (name === "Blaster") {
        drawBlasterGraphic(x, y, sc, rot);
    } else if (name === "Rifle") {
        drawRifleGraphic(x, y, sc, rot);
    } else if (name === "Pump Shotgun") {
        drawPumpShotgunGraphic(x, y, sc, rot);
    } else if (name === "Rocket Launcher") {
        drawRocketLauncherGraphic(x, y, sc, rot);
    } else if (name === "Healing Gun") {
        drawHealingGunGraphic(x, y, sc, rot);
    }
};

drawGunCentered = function(name, x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    if (name === "Glock") {
        drawGlockGraphic(0, 0, sc, 0);
    } else {
        var gunInfo = weaponStats[name];
        drawGunGraphic(name, -gunInfo.cx * sc, -gunInfo.cy * sc, sc, 0);
    }
    popMatrix();
};
// Sprites
vectorGun=drawGunCentered;
drawGunCentered = function(name,x,y,sc,rot) {
    var sprite=spriteCache["gun:"+name];
    if (!sprite || !weaponStats[name]) { vectorGun(name,x,y,sc,rot);return; }
    var ratio=sc/weaponStats[name].gs;
    pushMatrix();translate(x,y);rotate(rot||0);
    image(sprite,-80*ratio,-80*ratio,160*ratio,160*ratio);popMatrix();
};
drawLootAmmo = function(type,x,y) {
    var sprite=spriteCache["ammo:"+type];
    if (sprite) { image(sprite,x-20,y-20,40,40);return; }
    var info=ammoInfo[type];
    noStroke();fill(0,0,0,35);ellipse(x,y+5,24,12);
    fill(info.r,info.g,info.b);rect(x-10,y-7,20,14,4);
    fill(248,186,38);rect(x-6,y-5,3,6,1);rect(x-2,y-5,3,6,1);rect(x+2,y-5,3,6,1);
};
pumpSpriteCache = function() {
    if (spritesReady) { return; }
    if (spriteJobs.length===0) {
        for (var w=0;w<weaponNames.length;w++) { spriteJobs.push({type:"gun",name:weaponNames[w]}); }
        var names=["Medkit","Bandage","Shield Potion","Small Shield","Big Shield","Grenade","Impulse","Fists"];
        for (var n=0;n<names.length;n++) { spriteJobs.push({type:"special",name:names[n]}); }
        for (var a=0;a<ammoTypes.length;a++) { spriteJobs.push({type:"ammo",name:ammoTypes[a]}); }
    }
    var job=spriteJobs[spriteCursor];
    pushStyle();pushMatrix();resetMatrix();rectMode(CORNER);imageMode(CORNER);
    background(0,0);
    if (job.type==="gun") {
        vectorGun(job.name,80,80,weaponStats[job.name].gs,0);
        spriteCache["gun:"+job.name]=get(0,0,160,160);
    } else if (job.type==="special") {
        specialVector(job.name,40,40,1);
        spriteCache["special:"+job.name]=get(0,0,80,80);
    } else {
        drawLootAmmo(job.name,20,20);
        spriteCache["ammo:"+job.name]=get(0,0,40,40);
    }
    popMatrix();popStyle();spriteCursor++;
    if (spriteCursor>=spriteJobs.length) { spritesReady=true; }
};

explode = function(x,y,rad,dmg,team,source,ownerId) {
    blasts.push({x:x,y:y,r:rad,life:1.0});
    addParticles(x,y,255,170,40,26);addParticles(x,y,255,90,30,18);addParticles(x,y,90,90,90,10);
    var objects=collectSolids(x,y,x,y,rad,false),affected=[];
    for (var i=0;i<objects.length;i++) {
        var obj=objects[i];
        var nx=obj.solidCircle?obj.x:constrain(x,obj.x,obj.x+obj.w);
        var ny=obj.solidCircle?obj.y:constrain(y,obj.y,obj.y+obj.h);
        var distance=max(0,dist(x,y,nx,ny)-(obj.solidCircle?obj.solidR:0));
        if (distance>=rad) { continue; }
        var cover=solidRay(x,y,nx,ny,0);
        if (!cover || cover.solid===obj) { affected.push({obj:obj,dmg:dmg*(1-distance/(rad*1.5))}); }
    }
    for (var b=bots.length-1;b>=0;b--) {
        var bot=bots[b];
        var d=dist(x,y,bot.x,bot.y);
        if (groundedBot(bot) && bot.hp>0 && (bot.team!==team || (source==="bot" && bot.id===ownerId)) && d<rad && botLineClear(x,y,bot.x,bot.y)) {
            damageBot(bot,dmg*(1-d/(rad*1.5)),source==="player",ownerId);
        }
    }
    var playerDistance=dist(x,y,px,py);
    if (phase==="ground" && (team!==0 || source==="player") && playerDistance<rad && botLineClear(x,y,px,py)) {
        damagePlayer(dmg*(1-playerDistance/(rad*1.5)));
    }
    for (var hit=0;hit<affected.length;hit++) { damageSolid(affected[hit].obj,affected[hit].dmg,source); }
};

drawBlasts = function() {
    for (var bl = blasts.length - 1; bl >= 0; bl--) {
        var blast = blasts[bl];
        blast.life -= blast.impulse?0.035:0.06;
        if (blast.impulse) {
            if (blast.life<=0) { blasts.splice(bl,1);continue; }
            var radius=blast.r*(1-blast.life);
            noFill();stroke(92,219,255,blast.life*210);strokeWeight(5*blast.life+1);
            ellipse(blast.x,blast.y,radius*2,radius*2);
            stroke(209,250,255,blast.life*130);strokeWeight(2);
            ellipse(blast.x,blast.y,radius*1.6,radius*1.6);
            continue;
        }

        if (blast.life <= 0) {
            blasts.splice(bl, 1);
        } else {
            var grow = 1 - blast.life;

            noStroke();
            fill(255, 170, 40, blast.life * 150);
            ellipse(blast.x, blast.y, blast.r * 2 * (0.4 + grow * 0.6), blast.r * 2 * (0.4 + grow * 0.6));

            stroke(255, 240, 180, blast.life * 255);
            strokeWeight(5 * blast.life + 1);
            noFill();
            ellipse(blast.x, blast.y, blast.r * 2 * (0.3 + grow * 0.7), blast.r * 2 * (0.3 + grow * 0.7));
        }
    }
};

updateHealingShot = function(b) {
    b.bounces=b.bounces||0;
    b.age=(b.age||0)+1;
    b.life--;
    var steps=max(1,ceil(sqrt(b.vx*b.vx+b.vy*b.vy)/5));
    for (var step=0;step<steps;step++) {
        var nx=b.x+b.vx/steps;
        var ny=b.y+b.vy/steps;
        if (botBlocked(nx,ny,3,false)) {
            var blockX=botBlocked(nx,b.y,3,false);
            var blockY=botBlocked(b.x,ny,3,false);
            if (blockX || !blockY) { b.vx=-b.vx; }
            if (blockY || !blockX) { b.vy=-b.vy; }
            b.bounces++;
            b.angle=atan2(b.vy,b.vx);
            addParticles(b.x,b.y,80,245,166,3);
            if (b.bounces>8) { return true; }
        } else { b.x=nx; b.y=ny; }
        if (phase==="ground" && b.team===0 && (b.source!=="player" || b.bounces>0) && dist(b.x,b.y,px,py)<bodySize*0.44) {
            playerHP=min(MAX_HP,playerHP+b.dmg);
            addParticles(px,py,80,245,166,6);
            return true;
        }
        for (var i=0;i<bots.length;i++) {
            var friend=bots[i];
            if (groundedBot(friend) && friend.team===b.team && friend.hp>0 && (friend.id!==b.ownerId || b.bounces>0) && dist(b.x,b.y,friend.x,friend.y)<27) {
                friend.hp=min(botMaxHP(friend),friend.hp+b.dmg);
                addParticles(friend.x,friend.y,80,245,166,6);
                return true;
            }
        }
    }
    noStroke();
    fill(70,245,165,65);
    ellipse(b.x,b.y,19,19);
    fill(171,255,220);
    ellipse(b.x,b.y,7,7);
    return b.life<=0;
};

updateAndDrawBullets = function() {
    for (var bIdx=bullets.length-1;bIdx>=0;bIdx--) {
        var b=bullets[bIdx];
        if (b.heal) {
            if (!b.started) {
                b.started=true;
                var healStart=solidRay(px,py,b.x,b.y,0);
                if (b.source==="player" && healStart) { b.x=healStart.x-b.vx*0.1;b.y=healStart.y-b.vy*0.1; }
            }
            if (updateHealingShot(b)) { bullets.splice(bIdx,1); }
            continue;
        }
        var prevX=b.x,prevY=b.y;
        if (!b.started) {
            b.started=true;
            if (b.source==="player") { prevX=px;prevY=py; }
            else {
                for (var ownerI=0;ownerI<bots.length;ownerI++) {
                    if (bots[ownerI].id===b.ownerId) { prevX=bots[ownerI].x;prevY=bots[ownerI].y;break; }
                }
            }
        }
        var nextX=b.x+b.vx,nextY=b.y+b.vy;
        var impact=solidRay(prevX,prevY,nextX,nextY,0);
        var hitTime=impact?impact.t:2;
        var victim=null,hitPlayer=false;
        if (phase==="ground" && b.team!==0) {
            var playerTime=circleHitTime(prevX,prevY,nextX,nextY,px,py,bodySize*0.45);
            if (playerTime>=0 && playerTime<hitTime) { hitTime=playerTime;hitPlayer=true;impact=null; }
        }
        for (var targetI=0;targetI<bots.length;targetI++) {
            var target=bots[targetI];
            if (!groundedBot(target) || target.hp<=0 || target.team===b.team) { continue; }
            var targetTime=circleHitTime(prevX,prevY,nextX,nextY,target.x,target.y,bodySize*0.45);
            if (targetTime>=0 && targetTime<hitTime) {
                hitTime=targetTime;victim=target;hitPlayer=false;impact=null;
            }
        }
        b.x=hitTime<=1?lerp(prevX,nextX,hitTime):nextX;
        b.y=hitTime<=1?lerp(prevY,nextY,hitTime):nextY;
        b.life--;
        if (b.rocket) {
            addParticles(b.x - cos(b.angle) * 12, b.y - sin(b.angle) * 12, 200, 200, 200, 1);

            pushMatrix();
            translate(b.x, b.y);
            rotate(b.angle);

            noStroke();
            fill(255, 150, 30, 220);
            ellipse(-16, 0, 20 + random(0, 8), 9);
            fill(255, 235, 140);
            ellipse(-13, 0, 11, 5);

            stroke(38, 44, 66);
            strokeWeight(2.5);
            fill(238, 242, 248);
            rect(-12, -4, 22, 8, 2);
            fill(226, 62, 84);
            triangle(10, -4, 10, 4, 19, 0);
            rect(-12, -4, 5, 8, 1);
            popMatrix();
        } else {
            stroke(b.heal ? color(70, 245, 145, 210) : color(255, 230, 110, 210));
            strokeWeight(3.5);
            line(prevX, prevY, b.x, b.y);

            pushMatrix();
            translate(b.x, b.y);
            rotate(b.angle);
            noStroke();
            fill(255, 255, 220);
            ellipse(0, 0, 12, 5);
            fill(255, 170, 40, 160);
            ellipse(-5, 0, 16, 8);
            popMatrix();
        }


        if (impact) {
            damageSolid(impact.solid,b.rocket?0:b.dmg,b.source);
            addParticles(b.x,b.y,217,177,113,6);
        } else if (hitPlayer) { damagePlayer(b.dmg); }
        else if (victim) { damageBot(victim,b.dmg,b.source==="player",b.ownerId); }
        if (hitTime<=1 || b.life<=0 || !inWorld(b.x,b.y,0)) {
            if (b.rocket) {
                var length=max(1,sqrt(b.vx*b.vx+b.vy*b.vy));
                explode(b.x-b.vx/length*2,b.y-b.vy/length*2,b.blast,b.blastDmg,b.team,b.source,b.ownerId);
            }
            bullets.splice(bIdx,1);
        }
    }
};

drawLootTip = function(item) {
    var mx=px+(gameMouseX-GAME_W/2)/zoomFactor;
    var my=py+(gameMouseY-GAME_H/2)/zoomFactor;
    if (dist(mx,my,item.x,item.y)>28) { return; }
    var gun=weaponStats[item.name];
    var label=item.name||(item.type==="wood"?"WOOD":ammoInfo[item.ammoType].label+" AMMO");
    var rarity=gun?rarityRGB[item.rarity||0]:[118,225,196];
    noStroke();fill(22,32,41,230);rect(item.x-105,item.y-82,210,43,5);
    fill(rarity[0],rarity[1],rarity[2]);gameTextAlign(CENTER,CENTER);gameTextSize(12);
    gameText(label,item.x,item.y-68);
    fill(215,229,238);gameTextSize(9);
    gameText(gun?rarityNames[item.rarity||0]+" | "+weaponStats[item.name].ammo:item.type==="ammo"?"AMMO PICKUP":item.type==="wood"?"BUILDING MATERIAL":"CONSUMABLE",item.x,item.y-52);
};
updateDroppedPickups = function() {
    var radius=bodySize/2+25;
    var nearby=queryLoot(px,py,radius+1);
    for (var i=nearby.length-1;i>=0;i--) {
        var item=nearby[i];
        if (!item || item.taken || dist(px,py,item.x,item.y)>radius || !interactionClear(item.x,item.y,item)) { continue; }
        if (item.type==="ammo") {
            ammo[item.ammoType]+=floor(item.amount*matchSettings.ammoScale);
            promptMessage="+"+item.amount+" "+ammoInfo[item.ammoType].label+" Ammo!";
            promptTimer=60;
            addParticles(item.x,item.y,ammoInfo[item.ammoType].r,ammoInfo[item.ammoType].g,ammoInfo[item.ammoType].b,10);
            takeLoot(item);
        } else if (item.type==="wood") {
            woodCount+=item.amount||10;
            promptMessage="+10 Wood!";
            promptTimer=60;
            addParticles(item.x,item.y,220,142,74,10);
            takeLoot(item);
        }
    }
};
drawDroppedItems = function() {
    var reach=max(GAME_W,GAME_H)/2/zoomFactor+VIEW_BUFFER+LOOT_EXTENT;
    var visible=queryLoot(px,py,reach);
    for (var i = visible.length - 1; i >= 0; i--) {
        var item = visible[i];
        if (!item || item.taken) { continue; }
        if (!nearView(item.x,item.y,125)) { continue; }
        drawLootAccent(item);
        if (item.type === "ammo") {
            drawLootAmmo(item.ammoType,item.x,item.y);
        } else if (item.type === "wood") {
            pushMatrix();
            translate(item.x, item.y);
            noStroke();
            fill(0, 0, 0, 35);
            ellipse(0, 4, 22, 10);
            fill(160, 95, 45);
            rectMode(CENTER);
            rect(-3, -2, 18, 6, 2);
            fill(140, 80, 35);
            rect(3, 2, 18, 6, 2);
            rectMode(CORNER);
            popMatrix();
        } else if (item.type === "special") {
            drawSpecialIcon(item.name,item.x,item.y,1);
            if (dist(px, py, item.x, item.y) < 65) {
                fill(255, 255, 255);
                gameTextSize(12);
                gameText("[E] " + item.name, item.x, item.y - 30);
            }
        } else {
            var dropInfo = weaponStats[item.name || "Glock"];
            var dropRGB = rarityRGB[item.rarity || 0];
            noStroke();
            fill(dropRGB[0], dropRGB[1], dropRGB[2], 55);
            ellipse(item.x, item.y, 78, 78);
            fill(dropRGB[0], dropRGB[1], dropRGB[2], 90);
            ellipse(item.x, item.y, 54, 54);
            drawGunCentered(item.name || "Glock", item.x, item.y, dropInfo.gs, -25);
            var dPlayer = dist(px, py, item.x, item.y);
            if (dPlayer <= (bodySize / 2) + 35) {
                fill(dropRGB[0], dropRGB[1], dropRGB[2]);
                gameTextAlign(CENTER, CENTER);
                gameTextSize(13);
                gameText("[E] Pick up " + rarityNames[item.rarity || 0] + " " + (item.name || "Glock"), item.x, item.y - 44);
            }
        }
        if (stackLimit(item.name)>1 && stackCount(item)>1) {
            fill(255,235,169);gameTextSize(12);gameTextAlign(CENTER,CENTER);
            gameText("x"+stackCount(item),item.x+19,item.y+22);
        }
        drawLootTip(item);
    }
};

updateAndDrawParticles = function() {
    for (var p = particles.length - 1; p >= 0; p--) {
        var part = particles[p];
        part.x += part.vx;
        part.y += part.vy;
        part.life -= part.decay;

        if (part.life <= 0) {
            particles.splice(p, 1);
        } else {
            noStroke();
            fill(part.r, part.g, part.b, part.life * 255);
            ellipse(part.x, part.y, part.size * part.life, part.size * part.life);
        }
    }
};

drawHouse = function(hs) {
    var hx = hs.x;
    var hy = hs.y;
    var hw = hs.w;
    var hh = hs.h;
    var t = hs.t;
    var d = hs.door;

    stroke(35, 20, 15);
    strokeWeight(3);
    fill(52, 128, 150);

    if (hs.kind === "small") {
        rect(hx + hw * 0.25, hy - 18, hw * 0.5, 25, 10);
        rect(hx + hw * 0.25, hy + hh - 7, hw * 0.5, 25, 10);
        fill(172, 78, 68);
        rect(hx + hw - 5, d.y - 4, 36, d.h + 8, 8);
        fill(215, 85, 80);
        strokeWeight(1.5);
        triangle(hx + hw + 18, d.y + d.h / 2 - 8, hx + hw + 27, d.y + d.h / 2, hx + hw + 18, d.y + d.h / 2 + 8);
        stroke(35, 20, 15);
        strokeWeight(3.5);
        fill(112, 58, 36);
        rect(hx, hy, hw, hh, 3);
        fill(168, 108, 58);
        rect(hx + t, hy + t, hw - t * 2, hh - t * 2);
    } else {
        rect(hx + hw * 0.1, hy - 14, hw * 0.23, 20, 6);
        rect(hx + hw * 0.67, hy - 14, hw * 0.23, 20, 6);
        rect(hx + hw * 0.1, hy + hh - 6, hw * 0.23, 20, 6);
        rect(hx + hw * 0.67, hy + hh - 6, hw * 0.23, 20, 6);
        rect(hx - 14, hy + hh * 0.15, 20, 60, 6);
        rect(hx - 14, hy + hh * 0.65, 20, 60, 6);
        strokeWeight(4);
        fill(95, 48, 30);
        rect(hx, hy, hw, hh, 6);
        fill(175, 115, 62);
        rect(hx + t, hy + t, hw - t * 2, hh - t * 2);
    }
    if (hs.open) {
        noStroke();
        if (hs.kind === "small") {
            fill(168, 108, 58);
            rect(d.x, d.y, d.w + 3, d.h);
        } else {
            fill(175, 115, 62);
            rect(d.x, d.y, d.w, d.h + 3);
        }
        stroke(35, 20, 15);
        strokeWeight(2);
        fill(232, 182, 118);
        if (hs.kind === "small") {
            rect(d.x + d.w / 2 - d.h, d.y - 3, d.h, 7, 2);
        } else {
            rect(d.x - 3, d.y + d.h / 2 - d.w, 7, d.w, 2);
        }
    } else {
        stroke(35, 20, 15);
        strokeWeight(2);
        fill(232, 182, 118);
        rect(d.x, d.y, d.w, d.h, 3);

        fill(120, 70, 35);
        if (hs.kind === "small") {
            ellipse(d.x + d.w / 2, d.y + d.h - 14, 8, 8);
        } else {
            ellipse(d.x + d.w - 14, d.y + d.h / 2, 8, 8);
        }
    }
    if (hs.style !== undefined) {
        noStroke();
        var floors=[[174,125,78],[185,157,118],[175,137,95],[163,151,142],[180,143,107],[190,180,157]];
        var fc=floors[hs.style];
        fill(fc[0],fc[1],fc[2]);
        rect(hx+t+2,hy+t+2,hw-2*t-4,hh-2*t-4);
        stroke(fc[0]-22,fc[1]-22,fc[2]-22,100);strokeWeight(1);
        for (var floorY=hy+t+28;floorY<hy+hh-t;floorY+=28) { line(hx+t+2,floorY,hx+hw-t-2,floorY); }
        for (var floorX=hx+t+32;floorX<hx+hw-t;floorX+=65) { line(floorX,hy+t+2,floorX,hy+hh-t-2); }
        noStroke();
        for (var room=5;room<hs.walls.length;room++) {
            var divider=hs.walls[room];
            fill(66,73,75);rect(divider.x,divider.y,divider.w,divider.h);
        }
        drawInterior(hs);
    }
    if (phase === "ground" && dist(px, py, d.x + d.w / 2, d.y + d.h / 2) <= (bodySize / 2) + 75) {
        fill(255, 255, 255);
        gameTextAlign(CENTER, CENTER);
        gameTextSize(13);
        if (hs.open) {
            gameText("[E] Close Door", d.x + d.w / 2, d.y - 18);
        } else {
            gameText("[E] Open Door", d.x + d.w / 2, d.y - 18);
        }
    }
};

drawHouses = function() {
    var reach = max(GAME_W, GAME_H) / zoomFactor;
    var nearby = placementQuery("houses", px, py, reach + 330);
    for (var hd = 0; hd < nearby.length; hd++) {
        if (nearView(nearby[hd].x + nearby[hd].w / 2, nearby[hd].y + nearby[hd].h / 2, 330)) {
            drawHouse(nearby[hd]);
        }
    }
};

updateRoof = function(hs) {
    var reveal = false;
    var door = hs.door;
    if (px > hs.x && px < hs.x + hs.w && py > hs.y && py < hs.y + hs.h) {
        reveal = true;
    }
    if (dist(px, py, door.x + door.w / 2, door.y + door.h / 2) <= (bodySize / 2) + 80) {
        reveal = true;
    }
    for (var wr = 0; wr < hs.windows.length; wr++) {
        var win = hs.windows[wr];
        var nearWX = constrain(px, win.x, win.x + win.w);
        var nearWY = constrain(py, win.y, win.y + win.h);
        if (dist(px, py, nearWX, nearWY) <= (bodySize / 2) + 45) {
            reveal = true;
        }
    }

    var target = 255;
    if (reveal) {
        target = 0;
    }
    hs.roofA += (target - hs.roofA) * 0.15;
};

drawRoof = function(hs) {
    var a = hs.roofA;
    if (a < 3) {
        return;
    }

    var o = 8;
    var rx = hs.x - o;
    var ry = hs.y - o;
    var rw = hs.w + o * 2;
    var rh = hs.h + o * 2;
    var mid = ry + rh / 2;

    var lr = 200;
    var lg = 86;
    var lb = 66;
    var dr = 166;
    var dg = 62;
    var db = 48;
    var tr = 112;
    var tg = 36;
    var tb = 30;
    var cs = 26;

    if (hs.kind === "big") {
        lr = 100;
        lg = 116;
        lb = 154;
        dr = 72;
        dg = 86;
        db = 124;
        tr = 42;
        tg = 52;
        tb = 84;
        cs = 34;
    }
    if (hs.style !== undefined) {
        var roofColors=[[198,91,68],[113,133,168],[126,97,74],[159,136,112],[148,86,70],[184,151,107]];
        var rc=roofColors[hs.style];
        lr=rc[0];lg=rc[1];lb=rc[2];dr=lr-28;dg=lg-28;db=lb-28;tr=lr-60;tg=lg-60;tb=lb-60;
    }
    noStroke();
    fill(0, 0, 0, a * 0.22);
    rect(rx + 10, ry + 12, rw, rh, 10);
    fill(lr, lg, lb, a);
    rect(rx, ry, rw, rh / 2 + 1, 10, 10, 0, 0);
    fill(dr, dg, db, a);
    rect(rx, mid, rw, rh / 2, 0, 0, 10, 10);
    stroke(tr, tg, tb, a * 0.55);
    strokeWeight(2);
    var rows = floor((rh / 2 - 10) / 18);
    for (var sr = 1; sr <= rows; sr++) {
        var yTop = mid - sr * 18;
        var yBot = mid + sr * 18;
        line(rx + 4, yTop, rx + rw - 4, yTop);
        line(rx + 4, yBot, rx + rw - 4, yBot);

        for (var tx = rx + 10 + (sr % 2) * 14; tx < rx + rw - 8; tx += 28) {
            line(tx, yTop, tx, yTop + 18);
            line(tx, yBot - 18, tx, yBot);
        }
    }
    stroke(tr, tg, tb, a);
    strokeWeight(7);
    line(rx + 10, mid, rx + rw - 10, mid);
    stroke(lr + 35, lg + 35, lb + 35, a);
    strokeWeight(2.5);
    line(rx + 10, mid - 2, rx + rw - 10, mid - 2);
    var chx = rx + rw * 0.72;
    var chy = ry + rh * 0.14;
    noStroke();
    fill(0, 0, 0, a * 0.28);
    rect(chx + 6, chy + 7, cs, cs, 3);
    stroke(35, 20, 15, a);
    strokeWeight(3);
    fill(132, 122, 116, a);
    rect(chx, chy, cs, cs, 3);
    noStroke();
    fill(46, 42, 40, a);
    rect(chx + 6, chy + 6, cs - 12, cs - 12, 2);
    noFill();
    stroke(lr + 25, lg + 25, lb + 25, a * 0.6);
    strokeWeight(2);
    rect(rx + 5, ry + 5, rw - 10, rh - 10, 8);
    stroke(35, 20, 15, a);
    strokeWeight(4);
    rect(rx, ry, rw, rh, 10);
};

drawRoofs = function(update) {
    var reach = max(GAME_W, GAME_H) / zoomFactor;
    var nearby = placementQuery("houses", px, py, reach + 330);
    for (var hr = 0; hr < nearby.length; hr++) {
        if (nearView(nearby[hr].x + nearby[hr].w / 2, nearby[hr].y + nearby[hr].h / 2, 330)) {
            if (update) { updateRoof(nearby[hr]); }
            drawRoof(nearby[hr]);
        }
    }
};

drawMinimap = function() {
    pushMatrix();
    var mapW = 142;
    var mapX = GAME_W - mapW - 14;
    var mapY = 15;
    var mx = mapX + mapW / 2;
    var my = mapY + mapW / 2;
    var ms = (mapW - 14) / WORLD_SIZE;
    stroke(80, 95, 110);
    strokeWeight(2);
    fill(25, 32, 38, 226);
    rect(mapX,mapY,mapW,mapW,8);
    stroke(65, 96, 65);
    fill(80, 111, 67);
    rect(mapX+6,mapY+6,mapW-12,mapW-12,2);
    noStroke();
    var cuts=[-WORLD_HALF,-5300,5300,WORLD_HALF];
    for (var region=0;region<9;region++) {
        var column=region%3;
        var row=floor(region/3);
        var rgb=regionColors[region];
        fill(rgb[0],rgb[1],rgb[2]);
        rect(mx+cuts[column]*ms,my+cuts[row]*ms,(cuts[column+1]-cuts[column])*ms,(cuts[row+1]-cuts[row])*ms);
    }
    stroke(69,145,188);strokeWeight(2);
    for (var mxr=-WORLD_HALF;mxr<WORLD_HALF;mxr+=240) {
        line(mx+mxr*ms,my+riverAt(mxr)*ms,
             mx+(mxr+240)*ms,my+riverAt(mxr+240)*ms);
    }
    for (var branch=-WORLD_HALF;branch<WORLD_HALF;branch+=400) {
        line(mx+branchAt(branch)*ms,my+branch*ms,mx+branchAt(branch+400)*ms,my+(branch+400)*ms);
    }
    noStroke();fill(69,145,188);
    for (var lake=0;lake<lakes.length;lake++) {
        ellipse(mx+lakes[lake].x*ms,my+lakes[lake].y*ms,lakes[lake].r*2*ms,lakes[lake].r*2*ms);
    }
    stroke(209,176,112);strokeWeight(2);
    for (var mr=-WORLD_HALF;mr<WORLD_HALF;mr+=240) {
        line(mx+mr*ms,my+roadAt(mr)*ms,
             mx+(mr+240)*ms,my+roadAt(mr+240)*ms);
    }
    noStroke();
    fill(215, 190, 125);
    for (var i=0; i<houses.length; i++) {
        var h=houses[i];
        rect(mx+(h.x+h.w/2)*ms,my+(h.y+h.h/2)*ms,3,3);
    }
    noFill();stroke(245,246,243,180);strokeWeight(1);
    ellipse(mx+stormNextX*ms,my+stormNextY*ms,stormNextRadius*2*ms,stormNextRadius*2*ms);
    stroke(68,206,250,220);
    strokeWeight(1.5);
    ellipse(mx+stormX*ms,my+stormY*ms,stormRadius*2*ms,stormRadius*2*ms);
    noStroke();
    for (var j=0;j<bots.length;j++) {
        var b=bots[j];
        if (b.dropState==="dormant") { continue; }
        if (b.team === 0 || matchSettings.showEnemyMap || (dist(px,py,b.x,b.y) < 450 && botLineClear(px,py,b.x,b.y))) {
            fill(b.team === 0 ? color(70,235,245) : color(250,92,85));
            ellipse(mx+b.x*ms,my+b.y*ms,4,4);
        }
    }
    if (waypoint) {
        noFill();stroke(255,211,92);strokeWeight(2);
        ellipse(mx+waypoint.x*ms,my+waypoint.y*ms,9,9);
        line(mx+waypoint.x*ms-6,my+waypoint.y*ms,mx+waypoint.x*ms+6,my+waypoint.y*ms);
    }
    fill(255, 250, 110);
    stroke(40,40,40);
    strokeWeight(1);
    ellipse(mx+px*ms,my+py*ms,7,7);
    noStroke();
    fill(255);
    
    popMatrix();
};
addXP = function(amount) {
    totalXP += amount;
};

hotbarSlotAt = function(mx, my) {
    if (my < GAME_H - 55 || my > GAME_H - 13) { return -1; }
    var sx = GAME_W / 2 - (inventory.length * 60 + (inventory.length - 1) * 8) / 2;
    for (var k = 0; k < inventory.length; k++) {
        if (mx >= sx + k * 68 && mx <= sx + k * 68 + 60) { return k; }
    }
    return -1;
};

dropSelectedItem = function() {
    if (activeSlot >= inventory.length) { return; }
    var it = inventory[activeSlot];
    if (it.name === "Fists") {
        promptMessage = "You can't drop your fists!";
        promptTimer = 45;
        return;
    }
    spawnLoot({
        x: px + cos(random(360)) * 65,
        y: py + sin(random(360)) * 65,
        type: weaponStats[it.name] ? "weapon" : "special",
        name: it.name, rarity:it.rarity,clip:it.clip===undefined?0:it.clip,count:stackCount(it)
    });
    inventory.splice(activeSlot, 1);
    activeSlot = max(0, min(activeSlot, inventory.length - 1));
    promptMessage = "Dropped " + it.name;
    promptTimer = 45;
};

consumeSlot = function(index) {
    consumeStack(inventory,index);
    activeSlot=max(0,min(activeSlot,inventory.length-1));
};

throwProjectile = function(name,x,y,angle,team,source,ownerId,distance) {
    if (source==="player") {
        throwPoseFrames=12;throwPoseName=name;isPunching=false;punchProgress=0;
    } else {
        for (var throwI=0;throwI<bots.length;throwI++) {
            if (bots[throwI].id===ownerId) { bots[throwI].throwPoseFrames=12;bots[throwI].throwPoseName=name;break; }
        }
    }
    var fuse=name==="Impulse"?45:65;
    var travel=(1-pow(0.977,fuse))/0.023;
    var speed=distance===undefined?10:constrain(distance/travel,0.7,12);
    thrownItems.push({
        name: name, x: x, y: y,
        vx:cos(angle)*speed,vy:sin(angle)*speed,
        angle:angle,fuse: name === "Impulse" ? 45 : 65,
        team: team, source: source, ownerId:ownerId
    });
};

useSelectedItem = function(name) {
    if (consumableData[name]) { beginUse(name); return; }
    if (name==="Grenade" || name==="Impulse") {
        if (useFrames>0 || reloadFrames>0) { return; }
        var a=atan2((gameMouseY-GAME_H/2)/zoomFactor,(gameMouseX-GAME_W/2)/zoomFactor);
        var throwDistance=dist(gameMouseX,gameMouseY,GAME_W/2,GAME_H/2)/zoomFactor;
        throwProjectile(name,px,py,a,0,"player",undefined,throwDistance);
        consumeSlot(activeSlot);
        promptMessage="Threw "+name;promptTimer=55;
    }
};
quickGrenade = function() {
    cancelUse();reloadFrames=0;reloadItem=null;
    for (var i = 0; i < inventory.length; i++) {
        if (inventory[i].name === "Grenade" || inventory[i].name === "Impulse") {
            activeSlot = i;
            useSelectedItem(inventory[i].name);
            return;
        }
    }
    promptMessage = "Find a grenade or impulse!";
    promptTimer = 36;
};

quickHeal = function() {
    if (inventory[activeSlot].name === "Healing Gun") {
        loadClip(inventory[activeSlot]);
        if (playerHP < MAX_HP && inventory[activeSlot].clip>0 && shootCooldown<=0 && reloadFrames===0) {
            inventory[activeSlot].clip--;shootCooldown=15;
            playerHP = min(MAX_HP, playerHP + 5);
            addParticles(px, py, 75, 235, 125, 9);
            promptMessage = "Healing gun: +5 HP";
            promptTimer = 38;
        }
        return;
    }
    for (var i = 0; i < inventory.length; i++) {
        if (consumableData[inventory[i].name] && consumableData[inventory[i].name].heal>0) {
            if (playerHP < MAX_HP) {
                activeSlot = i;
                useSelectedItem(inventory[i].name);
            }
            return;
        }
    }
    promptMessage = "No medkit!";
    promptTimer = 36;
};

damagePlayer = function(dmg) {
    dmg*=matchSettings.difficulty===0?0.65:matchSettings.difficulty===2?1.15:1;
    if (gameResult !== "" || dmg <= 0 || matchFrames<playerSafeUntil) { return; }
    playerReviveWait=60;
    if (playerReviveTarget) { playerReviveTarget.reviveProgress=0;playerReviveTarget=null; }
    if (playerDowned) { playerBleed-=dmg*8;return; }
    var shieldPart = min(playerShield, dmg);
    playerShield -= shieldPart;
    playerHP = max(0, playerHP - (dmg - shieldPart));
    hurtFlash=7;
    cancelUse("Use canceled - hit");
    if (playerHP<=0) {
        var rescuers=0;
        for (var r=0;r<bots.length;r++) { if (bots[r].team===0 && !bots[r].downed && bots[r].hp>0) { rescuers++; } }
        if (rescuers>0) {
            playerDowned=true;playerHP=1;playerShield=0;playerBleed=1800;playerRevive=0;
            playerRescue.downed=true;playerRescue.reviveProgress=0;
            reloadFrames=0;reloadItem=null;buildMode=false;
            squadSay(null,"I'm down! I need a revive.",true);
        } else { gameResult="ELIMINATED";addXP(10); }
    }
};

damageBot = function(bot, dmg, byPlayer, ownerId) {
    if (bot.hp<=0 || dmg<=0 || matchFrames<(bot.reviveSafeUntil||0)) { return; }
    if (byPlayer && bot.team===0) { return; }
    if (ownerId!==undefined && ownerId!==bot.id) {
        for (var sourceI=0;sourceI<bots.length;sourceI++) {
            if (bots[sourceI].id===ownerId && bots[sourceI].team===bot.team) { return; }
        }
    }
    if (bot.downed) { bot.bleed-=dmg*8;return; }
    bot.revivePause=60;bot.healTimer=0;bot.healItem=null;
    if (bot.rescue) { bot.rescue.reviveProgress=0; }
    if (byPlayer) {
        floatingNumbers.push({x:bot.x,y:bot.y-50,value:ceil(dmg),shield:bot.shield>0,life:45});
        if (floatingNumbers.length>32) { floatingNumbers.shift(); }
    }
    var shieldPart = min(bot.shield, dmg);
    bot.shield -= shieldPart;
    bot.hp -= dmg - shieldPart;
    bot.alert = 130;
    if (byPlayer) { bot.lastHitPlayer = true; }
    var canBeRevived=bot.team===0;
    if (!bot.isZombie && bot.team!==0) {
        for (var teammate=0;teammate<bots.length;teammate++) {
            var buddy=bots[teammate];
            if (buddy!==bot && buddy.team===bot.team && buddy.hp>0 && !buddy.downed) { canBeRevived=true;break; }
        }
    }
    if (bot.hp<=0 && canBeRevived && !bot.eliminated) {
        bot.hp=1;bot.shield=0;bot.downed=true;bot.bleed=1800;bot.reviveProgress=0;
        bot.healTimer=0;bot.target=null;bot.rescue=null;
        bot.knockedByPlayer=byPlayer;bot.knockedOwnerId=ownerId;
        if (bot.team===0) { squadSay(bot,"I'm down. Get me behind cover!",true); }
        return;
    }
    if (bot.hp <= 0) {
        bot.hp = 0;
        addParticles(bot.x, bot.y, 230, 110, 65, 21);
        var killer = bot.eliminated?"Bleedout":byPlayer?nickname:"Storm";
        if (!byPlayer && ownerId !== undefined) {
            for (var killerI = 0; killerI < bots.length; killerI++) {
                if (bots[killerI].id === ownerId && bots[killerI] !== bot) {
                    killer = bots[killerI].name;
                    bots[killerI].eliminations++;
                    break;
                }
            }
        }
        killFeed.unshift({message:killer + " eliminated " + bot.name, life:185});
        if (killFeed.length > 4) {killFeed.pop();}
        if (!bot.isZombie) {
            for (var lo=0;lo<bot.inventory.length;lo++) {
                var loot=bot.inventory[lo];
                if (loot.name==="Fists") { continue; }
                spawnLoot({x:bot.x+(lo%3-1)*20,y:bot.y+floor(lo/3)*20,
                    type:weaponStats[loot.name]?"weapon":"special",name:loot.name,rarity:loot.rarity,clip:loot.clip===undefined?0:loot.clip,count:stackCount(loot)});
            }
            for (var am=0;am<ammoTypes.length;am++) {
                if (bot.ammoBag[ammoTypes[am]]>0) {
                    spawnLoot({x:bot.x-25,y:bot.y+am*14,type:"ammo",ammoType:ammoTypes[am],
                        amount:floor(bot.ammoBag[ammoTypes[am]]/matchSettings.ammoScale)});
                }
            }
        }
        for (var di = bots.length - 1; di >= 0; di--) {
            if (bots[di] === bot) { bots.splice(di, 1); break; }
        }
        if (bot.team !== 0 && byPlayer) {
            playerKills++;
            addXP(55);
            promptMessage = "Eliminated " + bot.name + "! +55 XP";
            promptTimer = 80;
        }
        var remaining = 0;
        for (var r = 0; r < bots.length; r++) {
            if (bots[r].team !== 0) { remaining++; }
        }
        if (remaining===0 && gameResult==="" && zombieSpawnQueue.length===0) {
            if (zombieMode) {
                zombieIntermission = 140;
                addXP(65);
                promptMessage = "WAVE " + zombieWave + " CLEAR! +65 XP";
                promptTimer = 125;
            } else {
                gameResult = "VICTORY ROYALE!";
                addXP(150);
            }
        }
    }
};

circleRect = function(x, y, radius, box) {
    var x2 = constrain(x, box.x, box.x + box.w);
    var y2 = constrain(y, box.y, box.y + box.h);
    return (x-x2)*(x-x2)+(y-y2)*(y-y2)<radius*radius-0.001;
};
var computeBlocked = function(x,y,radius,pathMode,ignore) {
    if (!inWorld(x,y,radius)) { return true; }
    var objects=collectSolids(x,y,x,y,radius,pathMode);
    for (var i=0;i<objects.length;i++) {
        var obj=objects[i];
        if (obj===ignore) { continue; }
        if (obj.solidCircle) {
            var dx=x-obj.x,dy=y-obj.y,r=radius+obj.solidR;
            if (dx*dx+dy*dy<r*r-0.001) { return true; }
        } else if (circleRect(x,y,radius,obj)) { return true; }
    }
    return false;
};
botBlocked = function(x,y,radius,pathMode,ignore) {
    if (blockFrame!==frameCount || blockRevision!==collisionRevision) {
        blockCache={};blockCount=0;blockFrame=frameCount;blockRevision=collisionRevision;
    }
    if (ignore && !ignore.solidID) { solidSerial++;ignore.solidID=solidSerial; }
    var key=x+","+y+","+radius+","+(pathMode?1:0)+","+(ignore?ignore.solidID:0);
    if (blockCache[key]!==undefined) { return blockCache[key]; }
    var result=computeBlocked(x,y,radius,pathMode,ignore);
    if (blockCount<1024) { blockCache[key]=result;blockCount++; }
    return result;
};
segmentRect = function(x1,y1,x2,y2,rx,ry,rw,rh) {
    var dx=x2-x1,dy=y2-y1;
    var lo=0,hi=1,t1,t2,v;
    if (abs(dx)<0.00001) {
        if (x1<rx || x1>rx+rw) {return false;}
    } else {
        t1=(rx-x1)/dx;t2=(rx+rw-x1)/dx;
        if (t1>t2) {v=t1;t1=t2;t2=v;}
        lo=max(lo,t1);hi=min(hi,t2);
        if (lo>hi) {return false;}
    }
    if (abs(dy)<0.00001) {
        if (y1<ry || y1>ry+rh) {return false;}
    } else {
        t1=(ry-y1)/dy;t2=(ry+rh-y1)/dy;
        if (t1>t2) {v=t1;t1=t2;t2=v;}
        lo=max(lo,t1);hi=min(hi,t2);
    }
    return lo<=hi;
};
segmentCircle = function(x1,y1,dx,dy,invLength,cx,cy,r) {
    var t=((cx-x1)*dx+(cy-y1)*dy)*invLength;
    t=constrain(t,0,1);
    var a=x1+dx*t-cx,b=y1+dy*t-cy;
    return a*a+b*b<r*r;
};
botLineClear = function(x1,y1,x2,y2) {
    return solidRay(x1,y1,x2,y2,0)===null;
};

hiddenInBush = function(x,y) {
    var gx=floor(x/GRID_CELL),gy=floor(y/GRID_CELL);
    for (var ox=-1;ox<=1;ox++) {
        for (var oy=-1;oy<=1;oy++) {
            var cell=worldCells[(gx+ox)+","+(gy+oy)];
            if (!cell) { continue; }
            var list=cell.bushes||[];
            for (var i=0;i<list.length;i++) {
                var bush=list[i];
                if (dist(x,y,bush.x,bush.y)<bush.r*0.7) { return true; }
            }
        }
    }
    return false;
};

botCanSee = function(bot, target) {
    var d = dist(bot.x, bot.y, target.x, target.y);
    if (d>bot.vision || target.downed || (target.player && playerDowned)) { return false; }
    if (d > 125 && hiddenInBush(target.x, target.y)) { return false; }
    return botLineClear(bot.x, bot.y, target.x, target.y);
};

botCanSeePlayer = function(bot) {
    if (phase!=="ground") { return false; }
    return botCanSee(bot, { x: px, y: py });
};
botPathfind = function(x1,y1,x2,y2,actor) {
    var cell=getWorldCell(x1,y1),endCell=getWorldCell(x2,y2);
    var step=(cell && cell.houses.length>0) || (endCell && endCell.houses.length>0)?24:48;
    var sx=floor(x1/step),sy=floor(y1/step),tx=floor(x2/step),ty=floor(y2/step);
    var heap=[],seen={},closed={};
    var heuristic=function(x,y) { var a=abs(x-tx),b=abs(y-ty);return max(a,b)+0.42*min(a,b); };
    var push=function(node) {
        heap.push(node);var index=heap.length-1;
        while (index>0) {
            var parent=floor((index-1)/2);
            if (heap[parent].f<=node.f) { break; }
            heap[index]=heap[parent];index=parent;
        }
        heap[index]=node;
    };
    var pop=function() {
        var root=heap[0],last=heap.pop();
        if (heap.length>0) {
            var index=0;
            while (index*2+1<heap.length) {
                var child=index*2+1;
                if (child+1<heap.length && heap[child+1].f<heap[child].f) { child++; }
                if (last.f<=heap[child].f) { break; }
                heap[index]=heap[child];index=child;
            }
            heap[index]=last;
        }
        return root;
    };
    var start={cx:sx,cy:sy,g:0,f:heuristic(sx,sy),parent:null};
    var nearest=start,nearestD=heuristic(sx,sy),loops=0;
    var previous=actor?actor.navSearch:null;
    var searchKey=tx+","+ty+","+step;
    var resumed=previous && previous.key===searchKey && previous.revision===collisionRevision &&
        dist(x1,y1,previous.x,previous.y)<step*1.5 && previous.work<2048;
    if (resumed) {
        heap=previous.heap;seen=previous.seen;closed=previous.closed;
        start=previous.start;nearest=previous.nearest;nearestD=previous.distance;
        sx=start.cx;sy=start.cy;
    } else { seen[sx+","+sy]=start;push(start); }
    if (actor) { actor.navStep=step; }
    var complete=false;
    while (heap.length>0 && loops<320) {
        var node=pop(),key=node.cx+","+node.cy;loops++;
        if (closed[key] || seen[key]!==node) { continue; }
        closed[key]=true;
        var distance=heuristic(node.cx,node.cy);
        if (distance<nearestD) { nearest=node;nearestD=distance; }
        if (node.cx===tx && node.cy===ty) { nearest=node;complete=true;break; }
        for (var dx=-1;dx<=1;dx++) {
            for (var dy=-1;dy<=1;dy++) {
                if (dx===0 && dy===0) { continue; }
                var nx=node.cx+dx,ny=node.cy+dy,id=nx+","+ny;
                if (closed[id] || abs(nx-sx)>32 || abs(ny-sy)>32) { continue; }
                var x=(nx+0.5)*step,y=(ny+0.5)*step;
                if (botBlocked(x,y,30,true)) { continue; }
                if (dx!==0 && dy!==0 &&
                    (botBlocked((node.cx+dx+0.5)*step,(node.cy+0.5)*step,30,true) ||
                    botBlocked((node.cx+0.5)*step,(node.cy+dy+0.5)*step,30,true))) { continue; }
                var gas=(!zombieMode && dist(x,y,stormX,stormY)>stormRadius-80)?8:0;
                var cost=node.g+(dx!==0 && dy!==0?1.42:1)+(waterAt(x,y)?1.4:0)+gas;
                if (!seen[id] || cost<seen[id].g) {
                    var next={cx:nx,cy:ny,g:cost,f:cost+heuristic(nx,ny)*1.05,parent:node};
                    seen[id]=next;push(next);
                }
            }
        }
    }
    if (actor) {
        actor.navSearch=complete || heap.length===0?null:{key:searchKey,revision:collisionRevision,
            x:resumed?previous.x:x1,y:resumed?previous.y:y1,
            heap:heap,seen:seen,closed:closed,start:start,nearest:nearest,distance:nearestD,
            work:(resumed?previous.work:0)+loops};
    }
    var reverse=[],at=nearest;
    while (at && at.parent && reverse.length<512) {
        reverse.push({x:(at.cx+0.5)*step,y:(at.cy+0.5)*step});at=at.parent;
    }
    var path=[];
    for (var i=reverse.length-1;i>=0 && path.length<32;i--) { path.push(reverse[i]); }
    return path;
};

// Tactics
// Squad
squadPick = function(lines,seed) {
    return lines[abs(floor(seed||0))%lines.length];
};
squadSay = function(bot,message,urgent) {
    if (!urgent && (matchFrames<chatNext || (bot && matchFrames<(bot.nextSpeech||0)))) { return; }
    squadChat.push({name:bot?bot.name:nickname,message:message,life:480});
    if (squadChat.length>3) { squadChat.shift(); }
    chatNext=matchFrames+(urgent?25:130);
    if (bot) { bot.nextSpeech=matchFrames+420; }
};
// request
openRequestChooser = function() {
    chatOpen=false;dragSlot=-1;
    requestChooserOpen=true;
    var items=weaponNames.concat(["Grenade","Impulse"]);
    requestChooserIndex=0;
    for (var i=0;i<items.length;i++) {
        if (items[i]===inventory[activeSlot].name) { requestChooserIndex=i;break; }
    }
    promptMessage="Choose an item to request";promptTimer=45;
};
closeRequestChooser = function() {
    requestChooserOpen=false;keys=[];dragSlot=-1;
};
chooseRequestItem = function(index) {
    var items=weaponNames.concat(["Grenade","Impulse"]);
    if (index<0 || index>=items.length) { return; }
    var name=items[index];
    closeRequestChooser();
    requestTeammateItem(name);
};
requestChooserAt = function(mx,my) {
    var panelX=130,panelY=138,panelW=340,rowH=26,cellW=156;
    for (var i=0;i<12;i++) {
        var col=i%2,row=floor(i/2);
        var x=panelX+10+col*(cellW+8),y=panelY+38+row*rowH;
        if (mx>=x && mx<=x+cellW && my>=y && my<=y+rowH-3) { return i; }
    }
    return -1;
};
drawRequestChooser = function() {
    if (!requestChooserOpen) { return; }
    var items=weaponNames.concat(["Grenade","Impulse"]);
    var panelX=130,panelY=138,panelW=340,rowH=26,cellW=156;
    noStroke();fill(8,14,18,145);rect(0,0,GAME_W,GAME_H);
    stroke(58,94,108);strokeWeight(2);fill(20,31,38,248);rect(panelX,panelY,panelW,220,10);
    fill(246,218,145);gameTextAlign(CENTER,CENTER);gameTextSize(15);
    gameText("REQUEST ITEM",panelX+panelW/2,panelY+17);
    for (var i=0;i<items.length;i++) {
        var col=i%2,row=floor(i/2);
        var x=panelX+10+col*(cellW+8),y=panelY+38+row*rowH;
        var hover=overRect(x,y,cellW,rowH-3),selected=i===requestChooserIndex;
        noStroke();fill(selected?color(91,126,139):hover?color(60,92,104):color(34,50,58));
        rect(x,y,cellW,rowH-3,4);
        fill(selected?color(255,235,170):color(226,238,237));gameTextAlign(LEFT,CENTER);gameTextSize(11);
        gameText(items[i],x+9,y+(rowH-3)/2);
    }
    fill(175,200,204);gameTextAlign(CENTER,CENTER);gameTextSize(10);
    gameText("Arrows/WASD choose  ENTER/Space request  ESC close",panelX+panelW/2,panelY+207);
};
safeDestination = function(x,y,margin) {
    if (zombieMode) { return {x:constrain(x,-WORLD_HALF+60,WORLD_HALF-60),y:constrain(y,-WORLD_HALF+60,WORLD_HALF-60)}; }
    var cx=stormX,cy=stormY,r=stormRadius;
    if (stormPhase==="GAS MOVING" || stormRemaining<900) { cx=stormNextX;cy=stormNextY;r=stormNextRadius; }
    var limit=max(50,r-margin);
    var d=dist(x,y,cx,cy);
    if (d>limit) { x=cx+(x-cx)*limit/max(1,d);y=cy+(y-cy)*limit/max(1,d); }
    return {x:constrain(x,-WORLD_HALF+60,WORLD_HALF-60),y:constrain(y,-WORLD_HALF+60,WORLD_HALF-60)};
};
issueCommand = function(index,x,y) {
    if (index<0 || index>=11) { return; }
    if (index===10) { openRequestChooser();return; }
    squadOrder=index;chatOpen=false;keys=[];dragSlot=-1;waypoint=null;
    var safe=safeDestination(index===0 || index===1 || index===7?px:x,index===0 || index===1 || index===7?py:y,250);
    orderX=safe.x;orderY=safe.y;
    if (index===2 || index===3 || index===4 || index===5) { waypoint={x:orderX,y:orderY}; }
    squadSay(null,["Stay close to me.","Hold this position.","Rally at my marker.","Push toward that area.","Scout ahead and report contacts.","Look for weapons and supplies.","Take cover and watch your angles.","Stay near me and defend.","Revive our downed teammates.","Move to the safe zone."][index],true);
    var speaker=null;
    for (var i=0;i<bots.length;i++) {
        var bot=bots[i];
        if (bot.team!==0 || bot.downed) { continue; }
        bot.squadGoal=null;bot.squadThink=0;bot.orderSupply=null;bot.orderSupplyWait=0;
        bot.scoutGoal=null;bot.path=[];bot.pathTimer=0;
        if (!speaker) { speaker=bot; }
    }
    if (speaker) { squadSay(speaker,["On you. I'll cover the approach.","Holding. No wandering off.","On my way to the marker.","Advancing. Watching the flanks.","I'll spread out and check ahead.","Copy. Checking nearby supply spots.","Getting behind cover.","I've got your back.","I'll get whoever I can reach safely.","Moving in. Gas takes priority."][index],true); }
    else {
        squadChat.push({name:"Squad",message:"No standing teammates on this drop.",life:300});
        if (squadChat.length>3) { squadChat.shift(); }
    }
};
// share
requestTeammateItem = function(name) {
    var throwable=name==="Grenade" || name==="Impulse";
    if (!weaponStats[name] && !throwable) {
        openRequestChooser();return;
    }
    var mate=null,mateSlot=-1,bestD=760;
    var farCarrier=null,farD=100000,nearestMate=null,nearD=100000;
    for (var i=0;i<bots.length;i++) {
        var b=bots[i];
        if (b.team!==0 || b.isZombie || b.downed || b.hp<=0 || !groundedBot(b)) { continue; }
        var d=dist(px,py,b.x,b.y);
        if (!botLineClear(px,py,b.x,b.y)) { continue; }
        if (d<nearD) { nearD=d;nearestMate=b; }
        var slot=-1;
        for (var s=0;s<b.inventory.length;s++) {
            if (b.inventory[s].name===name) { slot=s;break; }
        }
        if (slot<0) { continue; }
        if (d<farD) { farD=d;farCarrier=b; }
        if (d<bestD) { bestD=d;mate=b;mateSlot=slot; }
    }
    if (!mate) {
        if (farCarrier) {
            squadSay(null,squadPick([
                "No one close has "+name+". "+farCarrier.name+" has one farther off.",
                "None nearby. "+farCarrier.name+" has "+name+"--close the gap.",
                farCarrier.name+" has "+name+", but is too far to hand it over."
            ],farCarrier.id+matchFrames),true);
        } else if (nearestMate) {
            squadSay(null,squadPick([
                "No "+name+" in the squad. Try another item.",
                "Nobody has "+name+" right now. Pick something else.",
                "We're out of "+name+". Choose another request."
            ],nearestMate.id+matchFrames),true);
        } else {
            squadSay(null,"No standing teammate nearby. Move closer and request again.",true);
        }
        promptMessage="No nearby carrier for "+name;promptTimer=70;
        return;
    }
    var it=mate.inventory[mateSlot];
    var shareSeed=mate.id+floor(matchFrames/60);
    if (weaponStats[name]) {
        mate.inventory.splice(mateSlot,1);
        if (mate.reloadGun===it) { mate.reloadFrames=0;mate.reloadGun=null; }
        botRefreshWeapon(mate);
        spawnLoot({x:mate.x,y:mate.y+22,type:"weapon",name:name,
            rarity:it.rarity||0,clip:it.clip===undefined?0:it.clip,count:1});
        var weaponLines=["Take my "+name+". I can switch.","Here, "+name+" for you.","All yours. I have another."];
        if (mate.hp<botMaxHP(mate)*0.4) { weaponLines=["Take it--I need to heal.","Here. I can't use it while hurt.","Take my "+name+". I need cover."]; }
        squadSay(mate,squadPick(weaponLines,shareSeed),true);
    } else {
        var count=stackCount(it);
        if (count>1) { it.count=count-1; }
        else { mate.inventory.splice(mateSlot,1); }
        botSupplies(mate);
        spawnLoot({x:mate.x,y:mate.y+22,type:"special",name:name,
            rarity:it.rarity||0,count:1});
        var throwLines=name==="Impulse"?["Take one. Use it to reposition.","One Impulse. Make it count.","Here--one Impulse."]:["Take one. Make it count.","One Grenade. Cook it well.","Here--one Grenade."];
        if (bestD>320) { throwLines=["Take one. You may need to come closer.","One "+name+" for you. It's at my feet.","Here. One "+name+", on the ground."]; }
        squadSay(mate,squadPick(throwLines,shareSeed),true);
    }
    promptMessage=mate.name+" dropped "+name;promptTimer=85;
};
nearestDowned = function(x,y,radius) {
    var best=null,distance=radius;
    for (var i=0;i<bots.length;i++) {
        var bot=bots[i],d=dist(x,y,bot.x,bot.y);
        if (bot.team===0 && bot.downed && d<distance && botLineClear(x,y,bot.x,bot.y)) { best=bot;distance=d; }
    }
    return best;
};
finishRevive = function(target) {
    if (target.player) {
        playerDowned=false;playerHP=MAX_HP*0.45;playerShield=0;playerSafeUntil=matchFrames+90;playerRevive=0;
        playerRescue.downed=false;playerRescue.reviveProgress=0;
        squadSay(null,"Back on my feet. Thanks!",true);
    } else {
        target.downed=false;target.hp=botMaxHP(target)*0.45;target.shield=0;target.bleed=1800;
        target.reviveProgress=0;target.reviveSafeUntil=matchFrames+90;target.cooldown=20;target.alert=0;
        target.knockedByPlayer=false;target.knockedOwnerId=undefined;
        if (target.team===0) { squadSay(target,"I'm up! Let me find some healing.",true); }
    }
    target.rescuer=null;
    if (target.player || target.team===0) { playerReviveTarget=null; }
};
updateSquad = function() {
    for (var line=squadChat.length-1;line>=0;line--) {
        squadChat[line].life--;
        if (squadChat[line].life<=0) { squadChat.splice(line,1); }
    }
    if (playerReviveWait>0) { playerReviveWait--; }
    playerRescue.x=px;playerRescue.y=py;playerRescue.downed=playerDowned;
    var downed=[],standing=[],aliveFriends=0;
    if (playerDowned) {
        playerBleed--;playerRescue.bleed=playerBleed;
        downed.push(playerRescue);
    }
    for (var i=bots.length-1;i>=0;i--) {
        var bot=bots[i];
        if (bot.revivePause>0) { bot.revivePause--; }
        bot.reviving=false;bot.rescue=null;
        if (bot.team!==0) { continue; }
        if (!bot.downed && bot.hp>0) { aliveFriends++; }
        if (!groundedBot(bot)) { continue; }
        if (bot.downed) {
            bot.bleed-=1+(!zombieMode && dist(bot.x,bot.y,stormX,stormY)>stormRadius?stormDamage()*8:0);
            if (bot.bleed<=0) { bot.downed=false;bot.eliminated=true;damageBot(bot,10,false); }
            else { downed.push(bot); }
        } else if (bot.hp>0) { standing.push(bot); }
    }
    if (playerDowned && (playerBleed<=0 || aliveFriends===0)) { gameResult="ELIMINATED";return; }
    playerReviveTarget=null;
    for (var t=0;t<downed.length;t++) {
        var target=downed[t];
        var progress=false;
        if (!target.player && !playerDowned && !requestChooserOpen && keys[69] && playerReviveWait===0 &&
            dist(px,py,target.x,target.y)<92 && botLineClear(px,py,target.x,target.y)) {
            cancelUse();reloadFrames=0;reloadItem=null;isPunching=false;
            playerReviveTarget=target;target.reviveProgress=(target.reviveProgress||0)+1;progress=true;
        } else if ((zombieMode || dist(target.x,target.y,stormX,stormY)<stormRadius-70)) {
            var rescuer=null,best=squadOrder===8?1600:1000;
            for (var r=0;r<standing.length;r++) {
                var ally=standing[r];
                if (ally.rescue || ally.hp<botMaxHP(ally)*0.25 || ally.revivePause>0 || botStormGoal(ally)) { continue; }
                var d=dist(ally.x,ally.y,target.x,target.y);
                if (d<best) { best=d;rescuer=ally; }
            }
            if (rescuer) {
                rescuer.rescue=target;
                if (best<82 && botLineClear(rescuer.x,rescuer.y,target.x,target.y)) {
                    rescuer.reviving=true;target.reviveProgress=(target.reviveProgress||0)+1;progress=true;
                    if (target.reviveProgress===1) { squadSay(rescuer,"I've got you. Hold still for a revive.",true); }
                }
            }
        }
        if (!progress) { target.reviveProgress=0; }
        if ((target.reviveProgress||0)>=180) { finishRevive(target); }
    }
    playerRevive=playerRescue.reviveProgress||0;
    enemyRescues();
};
// Rescue
enemyRescues = function() {
    for (var i=bots.length-1;i>=0;i--) {
        var target=bots[i];
        if (target.team===0 || target.isZombie || !target.downed) { continue; }
        target.bleed-=1+(dist(target.x,target.y,stormX,stormY)>stormRadius?stormDamage()*8:0);
        var helper=null,best=1000,standing=0;
        for (var j=0;j<bots.length;j++) {
            var ally=bots[j];
            if (ally===target || ally.team!==target.team || ally.hp<=0 || ally.downed) { continue; }
            standing++;
            if (!groundedBot(ally) || ally.rescue || ally.revivePause>0 || ally.hp<botMaxHP(ally)*0.25 || botStormGoal(ally)) { continue; }
            var distance=dist(ally.x,ally.y,target.x,target.y);
            if (distance<best && dist(target.x,target.y,stormX,stormY)<stormRadius-70) { best=distance;helper=ally; }
        }
        if (target.bleed<=0 || standing===0) {
            target.downed=false;target.eliminated=true;
            damageBot(target,10,target.knockedByPlayer,target.knockedOwnerId);continue;
        }
        if (helper) {
            helper.rescue=target;
            if (best<82 && botLineClear(helper.x,helper.y,target.x,target.y)) {
                helper.reviving=true;target.reviveProgress=(target.reviveProgress||0)+1;
            } else { target.reviveProgress=0; }
        } else { target.reviveProgress=0; }
        if ((target.reviveProgress||0)>=180) { finishRevive(target); }
    }
};

drawSquadChat = function(menu) {
    if (menu) {
        noStroke();fill(10,18,24,150);rect(0,0,GAME_W,GAME_H);
        stroke(38,54,61);strokeWeight(3);fill(29,44,52,248);rect(80,74,440,464,10);
        fill(246,218,145);gameTextAlign(CENTER,CENTER);gameTextSize(24);gameText("SQUAD CHAT",300,105);
        for (var i=0;i<11;i++) {
            var y=132+i*34;
            var hover=overRect(100,y,400,30);
            noStroke();fill(hover?color(91,126,139):squadOrder===i?color(67,95,105):color(39,59,68));rect(100,y,400,30,4);
            fill(255,215,123);gameTextAlign(LEFT,CENTER);gameTextSize(14);gameText("["+(i===9?"0":i===10?"T":i+1)+"]",113,y+15);
            fill(232,240,237);gameText(orderNames[i],160,y+15);
        }
        fill(175,200,204);gameTextAlign(CENTER,CENTER);gameTextSize(12);
        gameText("Pick 1-9 / 0 / T or click. C / ESC closes.",300,515);
        gameText("Request item opens a weapon/throwable chooser.",300,531);
        return;
    }
    for (var chatI=0;chatI<squadChat.length;chatI++) {
        var entry=squadChat[chatI],y=358+chatI*34;
        noStroke();fill(24,36,43,min(195,entry.life*5));rect(14,y,315,31,5);
        fill(102,223,221,min(255,entry.life*6));gameTextSize(10);gameTextAlign(LEFT,CENTER);gameText(entry.name,23,y+8);
        fill(231,238,222,min(255,entry.life*6));gameTextSize(11);gameText(entry.message,23,y+22);
    }
    var down=nearestDowned(px,py,95);
    if (down && !playerDowned) {
        fill(255,219,132);gameTextAlign(CENTER,CENTER);gameTextSize(13);
        gameText("HOLD E TO REVIVE "+down.name,300,450);
        fill(35,47,51);rect(200,460,200,5,2);
        fill(98,228,179);rect(200,460,200*(down.reviveProgress||0)/180,5,2);
    }
    if (playerDowned) {
        fill(36,29,32,225);rect(135,286,330,58,7);
        fill(255,196,116);gameTextAlign(CENTER,CENTER);gameTextSize(17);
        gameText("DOWNED - TEAMMATES CAN REVIVE YOU",300,305);
        gameTextSize(12);gameText("Bleedout "+ceil(playerBleed/60)+"s   Revive "+round(playerRevive/180*100)+"%",300,327);
    }
};
impulseBurst = function(x,y,angle) {
    var radius=310;
    blasts.push({x:x,y:y,r:radius,life:1,impulse:true});
    addParticles(x,y,77,214,255,32);
    var push=function(px2,py2,ignore) {
        var d=dist(x,y,px2,py2);
        if (d>=radius) { return null; }
        var obstruction=d>1?solidRay(x,y,px2,py2,0):null;
        if (obstruction && !(ignore && (obstruction.solid===ignore || obstruction.solid.owner===ignore))) { return null; }
        var a=d<1?angle:atan2(py2-y,px2-x);
        var force=54*pow(1-d/radius,0.7);
        return {x:cos(a)*force,y:sin(a)*force};
    };
    var playerPush=push(px,py);
    if (playerPush && phase==="ground") { impulseVX+=playerPush.x;impulseVY+=playerPush.y;cancelUse(); }
    for (var b=0;b<bots.length;b++) {
        var bot=bots[b],force=push(bot.x,bot.y);
        if (force && groundedBot(bot)) { bot.knockX=(bot.knockX||0)+force.x;bot.knockY=(bot.knockY||0)+force.y;bot.path=[]; }
    }
    var nearbyLoot=queryLoot(x,y,radius);
    for (var d=0;d<nearbyLoot.length && looseMotion.length<80;d++) {
        var item=nearbyLoot[d],kick=push(item.x,item.y);
        if (kick) { looseMotion.push({obj:item,vx:kick.x*0.7,vy:kick.y*0.7,type:"loot",r:8}); }
    }
    var groups=[crates,ammoCrates];
    var propCount=0;
    for (var group=0;group<groups.length;group++) {
        for (var c=0;c<groups[group].length && propCount<10 && looseMotion.length<100;c++) {
            var prop=groups[group][c];
            var propPush=push(prop.x,prop.y,prop);
            if (propPush) {
                collectSolids(prop.x,prop.y,prop.x,prop.y,1,false);
                looseMotion.push({obj:prop,vx:propPush.x*0.28,vy:propPush.y*0.28,type:group===0?"crates":"ammoCrates",r:prop.s*0.71});
                propCount++;
            }
        }
    }
};
updateLooseMotion = function() {
    for (var i=looseMotion.length-1;i>=0;i--) {
        var motion=looseMotion[i],item=motion.obj,oldX=item.x,oldY=item.y;
        if (motion.type!=="loot" && (item.health<=0 || item.worldRemoved || !item.collider)) { looseMotion.splice(i,1);continue; }
        moveBody(item,motion.vx,motion.vy,motion.r,item.collider);
        if (motion.type!=="loot") {
            var box={x:item.x-item.s/2,y:item.y-item.s/2,w:item.s,h:item.s};
            var occupied=circleRect(px,py,30,box);
            for (var b=0;b<bots.length;b++) { if (circleRect(bots[b].x,bots[b].y,30,box)) { occupied=true;break; } }
            if (occupied) { item.x=oldX;item.y=oldY; }
            if (item.x!==oldX || item.y!==oldY) {
                indexWorldObject(motion.type,item);
            }
        }
        if (motion.type==="loot") { lootRekey(item); }
        if (dist(oldX,oldY,item.x,item.y)<1) { motion.vx*=0.4;motion.vy*=0.4; }
        motion.vx*=0.86;motion.vy*=0.86;
        if (abs(motion.vx)+abs(motion.vy)<0.4) { looseMotion.splice(i,1); }
    }
};
interactionClear = function(x,y,target) {
    var hit=solidRay(px,py,x,y,0);
    return !hit || hit.solid===target || hit.solid.owner===target;
};

botMaxHP = function(bot) { return bot.maxHP||MAX_HP; };
botRange = function(name) {
    if (name==="Fists") { return bodySize/2+20+26+handSize/2; }
    var base=520;
    if (name==="Pump Shotgun") { base=230; }
    else if (name==="Sniper") { base=740; }
    else if (name==="Rocket Launcher") { base=560; }
    else if (name==="SMG" || name==="P90") { base=360; }
    else if (name==="Blaster") { base=350; }
    var st=weaponStats[name];
    if (st) { base=min(base,st.speed*st.life*0.9); }
    return base;
};
teamClearShot = function(bot,target,blast) {
    var dx=target.x-bot.x,dy=target.y-bot.y;
    var length=dx*dx+dy*dy;
    if (length<1) { return false; }
    var inv=1/length;
    if (blast>0 && length<blast*blast) { return false; }
    if (phase==="ground" && bot.team===0 && (segmentCircle(bot.x,bot.y,dx,dy,inv,px,py,34) ||
        (blast>0 && dist(px,py,target.x,target.y)<blast))) { return false; }
    for (var i=0;i<bots.length;i++) {
        var ally=bots[i];
        if (ally===bot || !groundedBot(ally) || ally.team!==bot.team || ally.hp<=0) { continue; }
        if (segmentCircle(bot.x,bot.y,dx,dy,inv,ally.x,ally.y,34) ||
            (blast>0 && dist(ally.x,ally.y,target.x,target.y)<blast)) { return false; }
    }
    return true;
};
botShareAlert = function(bot,target) {
    for (var i=0;i<bots.length;i++) {
        var ally=bots[i];
        if (ally===bot || ally.team!==bot.team || ally.hp<=0 || dist(bot.x,bot.y,ally.x,ally.y)>700) { continue; }
        ally.lastKnownX=target.x;ally.lastKnownY=target.y;
        ally.chaseTimer=max(ally.chaseTimer,90);
        ally.think=min(ally.think,2+ally.id%5);
    }
};
botTactic = function(bot,target) {
    var cover=bot.hp<botMaxHP(bot)*0.38 || bot.reloadFrames>0 || (bot.team===0 && squadOrder===6);
    if (bot.tacticGoal && bot.tacticUntil>matchFrames && bot.tacticCover===cover &&
        dist(target.x,target.y,bot.tacticTargetX,bot.tacticTargetY)<110) { return bot.tacticGoal; }
    if (tacticBudget<=0) { return null; }
    tacticBudget--;
    var aim=atan2(bot.y-target.y,bot.x-target.x);
    var radius=botRange(bot.weapon)*0.72;
    var best=null,bestScore=10000000;
    var points=[];
    if (cover) {
        var checked={};
        for (var cx=-1;cx<=1;cx++) {
            for (var cy=-1;cy<=1;cy++) {
                var cell=getWorldCell(bot.x+cx*GRID_CELL,bot.y+cy*GRID_CELL);
                if (!cell) { continue; }
                var groups=[cell.trees,cell.rocks,cell.houses];
                for (var group=0;group<groups.length;group++) {
                    for (var item=0;item<groups[group].length && points.length<20;item++) {
                        var obstacle=groups[group][item];
                        var tag=group+":"+obstacle.x+","+obstacle.y;
                        if (checked[tag] || dist(bot.x,bot.y,obstacle.x,obstacle.y)>430) { continue; }
                        checked[tag]=true;
                        if (group<2) {
                            var back=atan2(obstacle.y-target.y,obstacle.x-target.x);
                            var pad=obstacle.r*(group===0?0.7:0.8)+42;
                            points.push({x:obstacle.x+cos(back)*pad,y:obstacle.y+sin(back)*pad});
                        } else {
                            points.push({x:obstacle.x-45,y:obstacle.y-45});
                            points.push({x:obstacle.x+obstacle.w+45,y:obstacle.y-45});
                            points.push({x:obstacle.x-45,y:obstacle.y+obstacle.h+45});
                            points.push({x:obstacle.x+obstacle.w+45,y:obstacle.y+obstacle.h+45});
                        }
                    }
                }
            }
        }
    }
    for (var ray=0;ray<10;ray++) {
        var bearing=aim+(ray-4.5)*18+bot.strafe*16;
        points.push({x:cover?bot.x+cos(bearing)*155:target.x+cos(bearing)*radius,
            y:cover?bot.y+sin(bearing)*155:target.y+sin(bearing)*radius});
    }
    for (var i=0;i<points.length;i++) {
        var x=points[i].x;
        var y=points[i].y;
        if (!inWorld(x,y,45) || botBlocked(x,y,29,false) || dist(x,y,stormX,stormY)>stormRadius-100) { continue; }
        var exposed=botLineClear(target.x,target.y,x,y);
        var score=dist(bot.x,bot.y,x,y)+(waterAt(x,y)?150:0);
        score+=cover?(exposed?500:0):(exposed?0:320);
        if (cover) { score-=min(250,dist(x,y,target.x,target.y))*0.3; }
        var flankSide=(x-target.x)*(bot.y-target.y)-(y-target.y)*(bot.x-target.x);
        if (flankSide*bot.strafe<0) { score+=35; }
        if (score<bestScore) { best={x:x,y:y};bestScore=score; }
    }
    bot.tacticGoal=best;bot.tacticUntil=matchFrames+22+bot.id%15;
    bot.tacticCover=cover;bot.tacticTargetX=target.x;bot.tacticTargetY=target.y;
    return best;
};
botOrderGoal = function(bot,safe) {
    if (bot.team!==0 || bot.downed || bot.isZombie || !safe || (selectedMode==="50v50" && bot.squadMember===false && squadOrder===0)) { return null; }
    if (bot.rescue && bot.rescue.downed) {
        return {x:bot.rescue.x,y:bot.rescue.y,range:66,state:bot.reviving?"reviving":"rescue teammate"};
    }
    var anchorX=squadOrder===0 || squadOrder===7?px:orderX;
    var anchorY=squadOrder===0 || squadOrder===7?py:orderY;
    var away=dist(bot.x,bot.y,anchorX,anchorY);
    var fighting=bot.state==="fight" || bot.state==="retreat" || bot.state==="rush";
    if ((squadOrder===0 || squadOrder===7) && fighting && away<(squadOrder===7?280:400)) { return null; }
    if (squadOrder===3 && fighting && away<650) { return null; }
    if (squadOrder===4) {
        if (!bot.scoutGoal || dist(bot.x,bot.y,bot.scoutGoal.x,bot.scoutGoal.y)<60) {
            var bearing=bot.id*137.5+floor(matchFrames/240)*43;
            bot.scoutGoal=safeDestination(orderX+cos(bearing)*440,orderY+sin(bearing)*440,350);
        }
        return {x:bot.scoutGoal.x,y:bot.scoutGoal.y,range:45,state:"scouting"};
    }
    if (squadOrder===5 || ((!fighting && away<200 && botNeedsLoot(bot)) && squadOrder!==1 && squadOrder!==6 && squadOrder!==9)) {
        bot.orderSupplyWait=(bot.orderSupplyWait||0)-1;
        if (bot.orderSupplyWait<=0) {
            bot.orderSupply=squadSupplyGoal(bot,anchorX,anchorY,squadOrder===5?550:180);
            bot.orderSupplyWait=30+bot.id%10;
        }
        if (bot.orderSupply) { return bot.orderSupply; }
    }
    if (squadOrder===6) {
        var threat=bot.target||{x:bot.x+cos(bot.angle)*500,y:bot.y+sin(bot.angle)*500};
        var cover=botTactic(bot,threat);
        if (cover) { return {x:cover.x,y:cover.y,range:18,state:"taking cover"}; }
    }
    if (squadOrder===9) { anchorX=stormNextX;anchorY=stormNextY; }
    if (squadOrder===8) {
        var down=nearestDowned(bot.x,bot.y,2000);
        anchorX=down?down.x:px;anchorY=down?down.y:py;
    }
    var angle=bot.id*137.5;
    var radius=squadOrder===1?70+bot.id%4*28:105+bot.id%4*32;
    if (selectedMode==="50v50") { radius=140+bot.id%7*55; }
    var point=safeDestination(anchorX+cos(angle)*radius,anchorY+sin(angle)*radius,200);
    if (botBlocked(point.x,point.y,30,false)) { point=safeDestination(anchorX,anchorY,200); }
    return {x:point.x,y:point.y,range:squadOrder===1?20:40,state:squadOrder===0?"formation":squadOrder===1?"hold position":squadOrder===2?"rally":squadOrder===7?"defend leader":squadOrder===8?"cover rescue":squadOrder===9?"safe zone":"advance"};
};

botTeamSize = function() {
    return selectedMode === "Squad" ? 4 : selectedMode === "Duo" ? 2 : 1;
};
var botNameList=["1001programmer1001","Ash","Ava","Blaze","Brook","Cedar","Cipher","Cobalt","Dash","Dune","Echo","Ember","Flint","Frost","Gale","Hawk","Hex","Indigo","Iris","Jinx","Kilo","Lark","Lux","Mako","Moss","Nyx","Onyx","Orion","Pike","Quill","Raven","Rex","Rift","Sage","Sable","Slate","Spark","Talon","Umbra","Vex","Wisp","Xeno","Yara","Zephyr","Bolt","Cinder","Drift","Hollow","Jolt","Krypt","Mirth","Nimbus","Pyro","Quartz","Rust","Storm","Tundra","Vulcan","Willow","Zenith","Fable","Grit","Haze","Kite","Lumen","Melt","Nova","Omen","Pitch","Rune","Surge","Thorn","Vault","Whisper","Yield"];
var takeBotName = function() {
    if (botNamePool.length===0) {
        botNamePool=botNameList.slice(0);
        for (var s=botNamePool.length-1;s>0;s--) {
            var q=floor(random(0,s+1));
            var tmp=botNamePool[s];botNamePool[s]=botNamePool[q];botNamePool[q]=tmp;
        }
        var star=botNamePool.indexOf("1001programmer1001");
        var floorIndex=botNamePool.length-12;
        if (star<floorIndex) {
            var target=floorIndex+floor(random(0,12));
            var swap=botNamePool[star];botNamePool[star]=botNamePool[target];botNamePool[target]=swap;
        }
    }
    var base=botNamePool.pop();
    var name=base,tag=2;
    while (botNameUsed[name]) { name=base+" "+tag; tag++; }
    botNameUsed[name]=true;
    return name;
};
makeBots = function() {

    var friends = selectedMode === "50v50" ? 49 : selectedMode === "Duo" ? 1 : selectedMode === "Squad" ? 3 : 0;
    var enemies = selectedMode === "50v50" ? 50 : zombieMode ? min(14,matchSettings.enemyCount) : matchSettings.enemyCount;
    var size = botTeamSize();
    dropLeaders={};dropReservations=[];botNamePool=[];botNameUsed={};
    var hotspots = [];
    for (var h = 0; h < 12; h++) {
        var ang = h * 360 / 12;
        var r = h < 4 ? 950 : 2500 + (h % 3) * 1100;
        hotspots.push({x:constrain(px+cos(ang)*r,-WORLD_HALF+400,WORLD_HALF-400),
                       y:constrain(py+sin(ang)*r,-WORLD_HALF+400,WORLD_HALF-400)});
    }

    botSpawnState={n:0,total:enemies+friends,friends:friends,size:size,hotspots:hotspots};
};
var spawnOneBot = function() {
    var n=botSpawnState.n,friends=botSpawnState.friends,size=botSpawnState.size,hotspots=botSpawnState.hotspots;

        var friend = n < friends;
        var enemyNo = n - friends;
        var team = friend ? 0 : selectedMode === "50v50" || zombieMode ? 1 : 1 + floor(enemyNo / size);
        var bx=planeX,by=planeY;
        var gun = "Fists";
        bots.push({
            id:nextBotID++,team:team,x:bx,y:by,isZombie:zombieMode && !friend,
            hp:friend?MAX_HP:zombieMode?matchSettings.zombieHealth:matchSettings.botHealth,
            maxHP:friend?MAX_HP:zombieMode?matchSettings.zombieHealth:matchSettings.botHealth,
            shield:0,
            skin:friend?skinIndex:(skinIndex+1+enemyNo%3)%skinRGB.length,
            weapon:gun,rarity:0,ammo:0,meds:0,grenades:0,
            inventory:[{name:"Fists",rarity:0}], ammoBag:{small:0,medium:0,shell:0,large:0}, potions:0, healTimer:0,
            speed:zombieMode && !friend?2.7:playerSpeed,stamina:100,sprintWait:0,sprintLocked:false,vision:620+random(-25,25),
            name:zombieMode&&!friend?"Zombie "+(enemyNo+1):takeBotName(),
            state:"patrol",angle:random(360),target:null,goalX:bx,goalY:by,
            path:[],pathTimer:0,think:floor(random(15)),cooldown:floor(random(32)),
            alert:0,strafe:random(1)<0.5?-1:1,wanderTimer:0,stuck:0,
            lastKnownX:bx,lastKnownY:by,chaseTimer:0,eliminations:0,
            lootTimer:0,lootIndex:-1
        });
        var recruit=bots[bots.length-1];
        recruit.squadMember=friend && (selectedMode!=="50v50" || n<3);recruit.followDrop=recruit.squadMember || recruit.isZombie;
        var party=friend?"ally"+floor(n/4):selectedMode==="Solo"?"solo"+n:"enemy"+floor(enemyNo/(selectedMode==="50v50"?4:size));
        recruit.dropSlot=selectedMode==="50v50"?(friend?n*2+1:enemyNo*2):enemyNo;
        recruit.dropTotal=selectedMode==="50v50"?100:matchSettings.enemyCount;
        recruit.dropGoal=chooseDropSite(recruit,party);recruit.dropState=recruit.isZombie?"dormant":"plane";
        recruit.followDrop=recruit.squadMember;
        recruit.spawnOrder=enemyNo;
        recruit.x=planeX;recruit.y=planeY;recruit.dropTimer=0;

};
var pumpBots = function() {
    var count=0,start=millis();
    while (botSpawnState && botSpawnState.n<botSpawnState.total && count<4) {
        spawnOneBot();botSpawnState.n++;count++;
        if (millis()-start>=4) { break; }
    }
    if (botSpawnState && botSpawnState.n>=botSpawnState.total) { botsMade=true;botSpawnState=null; }
};

var findBotTarget = function(bot) {
    var best=null;
    var bestScore=1000000;
    if (phase==="ground" && bot.team!==0 && playerHP>0 && !playerDowned && botCanSeePlayer(bot)) {
        best={x:px,y:py,player:true,team:0};
        bestScore=dist(bot.x,bot.y,px,py)+(playerHP+playerShield)*0.3;
        if (bot.target && bot.target.player) { bestScore-=80; }
    }
    for (var i=0;i<bots.length;i++) {
        var other=bots[i];
        if (!groundedBot(other) || other.team===bot.team || other.hp<=0 || other.downed) { continue; }
        var dx=other.x-bot.x,dy=other.y-bot.y;
        if (dx*dx+dy*dy>bot.vision*bot.vision) { continue; }
        if (!botCanSee(bot,other)) { continue; }
        var score=sqrt(dx*dx+dy*dy)+(other.hp+other.shield)*0.3;
        if (bot.target===other) { score-=80; }
        if (other.target && other.target.team===bot.team) { score-=55; }
        if (score<bestScore) { best=other;bestScore=score; }
    }
    return best;
};

// Equipment
var botSwapIndex = function(bot,item) {
    var worst=-1,value=100000;
    for (var i=0;i<bot.inventory.length;i++) {
        var held=bot.inventory[i],st=weaponStats[held.name];
        if (!st || st.heal) { continue; }
        if (held.name===item.name) { return (item.rarity||0)>held.rarity?i:-2; }
        var strength=st.dmg*st.pellets*rarityDmg[held.rarity]/st.cd;
        if (strength<value) { value=strength;worst=i; }
    }
    var incoming=weaponStats[item.name];
    if (worst>=0 && incoming && incoming.dmg*incoming.pellets*rarityDmg[item.rarity||0]/incoming.cd>value*1.12) { return worst; }
    return -2;
};
var canBotInteract = function(bot,item) {
    var hit=solidRay(bot.x,bot.y,item.x,item.y,0);
    return !hit || hit.solid===item || hit.solid.owner===item;
};

var botSupplies = function(bot) {
    bot.meds=0;bot.potions=0;bot.grenades=0;
    for (var i=0;i<bot.inventory.length;i++) {
        var item=bot.inventory[i],data=consumableData[item.name],count=stackCount(item);
        if (data && data.heal>0) { bot.meds+=count; }
        if (data && data.shield>0) { bot.potions+=count; }
        if (item.name==="Grenade") { bot.grenades+=count; }
    }
};
var botWantsLoot = function(bot,it) {
    if (bot.isZombie || it.taken) { return false; }
    if (matchSettings.weaponSet===4 && (it.type==="weapon" || it.type==="ammo")) { return false; }
    var safe=safeDestination(it.x,it.y,120);
    if (dist(it.x,it.y,safe.x,safe.y)>1) { return false; }
    if (it.type === "ammo") { return bot.ammoBag[it.ammoType] < 120; }
    if (it.type === "special") {
        return (bot.inventory.length<6 || stackRoom(bot.inventory,it.name)) && ((consumableData[it.name] && consumableData[it.name].heal>0 && bot.meds < 4) ||
            (consumableData[it.name] && consumableData[it.name].shield>0 && bot.potions < 6) || (it.name === "Grenade" && bot.grenades < 6));
    }
    if (it.type!=="weapon" || !weaponStats[it.name] || weaponStats[it.name].heal) { return false; }
    var guns=0,same=false;
    for (var i=0;i<bot.inventory.length;i++) {
        if (weaponStats[bot.inventory[i].name]) { guns++; }
        if (bot.inventory[i].name===it.name) { same=true; }
    }
    if (!same && guns<2 && bot.inventory.length<6) { return true; }
    return botSwapIndex(bot,it)>=0;

};
var findBotLoot = function(bot) {
    var best=null;
    var distance=740;
    var nearby=queryLoot(bot.x,bot.y,740);
    for (var k=0;k<nearby.length;k++) {
        var it=nearby[k];
        if (botWantsLoot(bot,it) && abs(bot.x-it.x)<distance && abs(bot.y-it.y)<distance) {
            var d=dist(bot.x,bot.y,it.x,it.y);
            if (d<distance) { distance=d; best=it; }
        }
    }
    return best;
};
var botPickup = function(bot) {
    if (bot.isZombie) { return; }
    var nearby=queryLoot(bot.x,bot.y,49);
    for (var i=nearby.length-1;i>=0;i--) {
        var it=nearby[i];
        if (dist(bot.x,bot.y,it.x,it.y)<48 && botWantsLoot(bot,it) && botLineClear(bot.x,bot.y,it.x,it.y)) {
            if (it.type === "ammo") { bot.ammoBag[it.ammoType]+=floor(it.amount*matchSettings.ammoScale); }
            else if (it.type==="special") {
                var amount=stackCount(it),remaining=mergeStack(bot.inventory,it);
                if (remaining>0 && bot.inventory.length<6) {
                    var accepted=min(remaining,stackLimit(it.name));
                    bot.inventory.push({name:it.name,rarity:0,count:accepted});remaining-=accepted;
                }
                if (remaining>0) { it.count=remaining;botSupplies(bot);continue; }
            } else {
                if (it.type==="weapon") {
                    var swap=botSwapIndex(bot,it);
                    var guns=0;
                    for (var g=0;g<bot.inventory.length;g++) { if (weaponStats[bot.inventory[g].name]) { guns++; } }
                    if (swap>=0 && (guns>=2 || bot.inventory.length>=6 || bot.inventory[swap].name===it.name)) {
                        var old=bot.inventory[swap];
                        spawnLoot({x:bot.x+35,y:bot.y,type:"weapon",name:old.name,rarity:old.rarity,clip:old.clip===undefined?0:old.clip});
                        bot.inventory.splice(swap,1);
                    }
                }
                bot.inventory.push({name:it.name,rarity:it.rarity||0,clip:it.clip});
                if (it.type === "weapon") {
                    if (it.clip===undefined) { bot.ammoBag[weaponStats[it.name].ammo]+=pickupBonus(it.name); }
                } else if (consumableData[it.name] && consumableData[it.name].heal>0) { bot.meds++; }
                else if (consumableData[it.name] && consumableData[it.name].shield>0) { bot.potions++; }
                else if (it.name === "Grenade") { bot.grenades++; }
            }
            takeLoot(it);
        }
    }
    botSupplies(bot);
    botRefreshWeapon(bot);
};
var botRefreshWeapon = function(bot) {
    var best=null;
    var score=-1;
    for (var j=0;j<bot.inventory.length;j++) {
        var gun=bot.inventory[j];
        var st=weaponStats[gun.name];
        if (st && !st.heal && (bot.ammoBag[st.ammo]>0 || gun.clip>0)) {
            var targetRange=bot.target?dist(bot.x,bot.y,bot.target.x,bot.target.y):220;
            var suitability=constrain(botRange(gun.name)/max(1,targetRange),0.12,1);
            if (st.rocket && targetRange<st.blast+90) { suitability=0.02; }
            if (gun.name==="Sniper" && targetRange<140) { suitability*=0.4; }
            var value=st.dmg*st.pellets*rarityDmg[gun.rarity]/st.cd*suitability;
            if (value>score) { score=value; best=gun; }
        }
    }
    if (bot.reloadFrames>0 && bot.reloadGun) { best=bot.reloadGun; }
    bot.weapon=best?best.name:"Fists";
    bot.rarity=best?best.rarity:0;
    bot.ammo=best?bot.ammoBag[weaponStats[best.name].ammo]:0;
};
var consumeBotItem = function(bot,name) {
    for (var i=0;i<bot.inventory.length;i++) {
        if (bot.inventory[i].name===name) { consumeStack(bot.inventory,i);break; }
    }
    botSupplies(bot);
};
var botCrateGoal = function(bot) {
    var best=null,range=850;
    for (var i=0;i<crates.length;i++) {
        var cr=crates[i],kind=cr.kind||"weapon";
        if (matchSettings.weaponSet===4 && kind==="weapon") { continue; }
        if (kind==="health" && bot.hp>=botMaxHP(bot)*0.9 && bot.meds>0) { continue; }
        if (kind==="grenade" && bot.grenades>=4 && bot.inventory.length>=4) { continue; }
        var d=dist(bot.x,bot.y,cr.x,cr.y);
        if (d<range) { range=d;best=cr; }
    }
    return best;
};

var botMoveToward = function(bot, gx, gy, actionDist) {
    bot.moveVX=0;bot.moveVY=0;
    var oldX=bot.x,oldY=bot.y;
    var directDist = dist(bot.x, bot.y, gx, gy);
    if (directDist<actionDist) { sprintTick(bot,false,true);return; }
    if (bot.pathGoalX===undefined || dist(gx,gy,bot.pathGoalX,bot.pathGoalY)>200) {
        bot.path=[];bot.pathTimer=0;bot.pathGoalX=gx;bot.pathGoalY=gy;
    }
    var tx = gx;
    var ty = gy;
    var doorCell=getWorldCell(bot.x,bot.y);
    var localHouses=doorCell?doorCell.houses:[];
    for (var d=0;d<localHouses.length;d++) {
        var house=localHouses[d],door=house.door;
        if (!house.open && dist(bot.x,bot.y,door.x+door.w/2,door.y+door.h/2)<82) { house.open=true;collisionRevision++;bot.path=[];bot.pathTimer=0; }
    }
    var look=min(1,900/max(1,directDist));
    if (!botLineClear(bot.x,bot.y,lerp(bot.x,gx,look),lerp(bot.y,gy,look)) && directDist>65) {
        bot.pathTimer--;
        if (bot.pathTimer<=0 && pathBudget>0) {
            pathBudget--;
            bot.path=botPathfind(bot.x,bot.y,gx,gy,bot);
            bot.pathTimer = 45+bot.id%25;
        }
        while (bot.path.length > 0 && dist(bot.x,bot.y,bot.path[0].x,bot.path[0].y)<10) {
            bot.path.shift();
        }
        if (bot.path.length > 0) { tx = bot.path[0].x; ty = bot.path[0].y; }
    } else {
        bot.path = [];
        bot.pathTimer = 0;
    }
    var direction = atan2(ty - bot.y, tx - bot.x);
    var wet=waterAt(bot.x,bot.y);
    var running=bot.state==="escape storm" || bot.state==="rescue teammate" || (directDist>300 && bot.state!=="fight" && bot.state!=="retreat");
    var canSprint=!wet && !bot.downed && !bot.reviving &&
        (bot.reloadFrames||0)<=0 && (bot.healTimer||0)<=0;
    var sprintScale=bot.isZombie?1:sprintTick(bot,running,canSprint);
    var travelSpeed=bot.speed*(wet?0.62:1)*sprintScale;
    var dx = cos(direction) * travelSpeed;
    var dy = sin(direction) * travelSpeed;
    for (var b = 0; b < bullets.length; b++) {
        var bullet = bullets[b];
        if (bullet.team !== bot.team && dist(bot.x, bot.y, bullet.x, bullet.y) < 92) {
            var toward = (bot.x - bullet.x) * bullet.vx + (bot.y - bullet.y) * bullet.vy;
            if (toward > 0) {
                dx += cos(bullet.angle + 90 * bot.strafe) * bot.speed;
                dy += sin(bullet.angle + 90 * bot.strafe) * bot.speed;
                break;
            }
        }
    }
    var stepLength=sqrt(dx*dx+dy*dy);
    if (stepLength>travelSpeed) { dx*=travelSpeed/stepLength;dy*=travelSpeed/stepLength; }
    var startX=bot.x,startY=bot.y;
    moveBody(bot,dx,dy,bodySize/2);
    if (dist(startX,startY,bot.x,bot.y)<travelSpeed*0.2) {
        bot.stuck++;
        if (bot.stuck>12) { bot.pathTimer=0;bot.strafe*=-1;bot.stuck=0; }
    } else { bot.stuck=0; }
    bot.x=constrain(bot.x,-WORLD_HALF+35,WORLD_HALF-35);
    bot.y=constrain(bot.y,-WORLD_HALF+35,WORLD_HALF-35);
    bot.moveVX=bot.x-oldX;bot.moveVY=bot.y-oldY;
    if (bot.state !== "fight" && bot.state !== "retreat" && bot.state !== "rush") { bot.angle = direction; }
};

var botFire = function(bot, target) {
    if (bot.downed || bot.reviving || bot.healTimer>0 || bot.throwPoseFrames>0 || bot.weapon === "Fists" || bot.cooldown > 0 || bot.reloadFrames>0) { return; }
    var st = weaponStats[bot.weapon];
    var held=null;
    for (var slot=0;slot<bot.inventory.length;slot++) {
        if (bot.inventory[slot].name===bot.weapon) { held=bot.inventory[slot];break; }
    }
    if (!held) { return; }
    if (held.clip===undefined) {
        held.clip=min(clipCapacity(held.name),bot.ammoBag[st.ammo]);
        bot.ammoBag[st.ammo]-=held.clip;
    }
    if (held.clip<=0) {
        if (bot.ammoBag[st.ammo]>0) {
            bot.reloadFrames=reloadDuration(held.name);
            bot.reloadGun=held;
        }
        return;
    }
    if (st.heal || !botLineClear(bot.x, bot.y, target.x, target.y)) { return; }
    if (!teamClearShot(bot,target,st.rocket?st.blast+45:0)) { return; }
    var flight=min(18,dist(bot.x,bot.y,target.x,target.y)/max(1,st.speed));
    var leadX=target.x+constrain(target.player?playerVX:(target.moveVX||0),-6,6)*flight;
    var leadY=target.y+constrain(target.player?playerVY:(target.moveVY||0),-6,6)*flight;
    if (!botLineClear(bot.x,bot.y,leadX,leadY) || !teamClearShot(bot,{x:leadX,y:leadY},st.rocket?st.blast+45:0)) { leadX=target.x;leadY=target.y; }
    var ang = atan2(leadY - bot.y, leadX - bot.x);
    bot.angle = ang;
    var aimError=bot.team===0?0.7:matchSettings.difficulty===0?4:matchSettings.difficulty===2?0.45:1.4;
    var spread = st.spread * raritySpread[bot.rarity] + aimError + (1 - bot.hp/botMaxHP(bot)) * 0.6;
    var damage = st.dmg * rarityDmg[bot.rarity];
    for (var p = 0; p < st.pellets; p++) {
        var a = ang + random(-spread, spread);
        bullets.push({
            x: bot.x + cos(ang) * st.muzzle,
            y: bot.y + sin(ang) * st.muzzle,
            vx: cos(a) * st.speed, vy: sin(a) * st.speed,
            angle: a, life: st.life, dmg: st.rocket ? 0 : damage,
            blastDmg: damage, rocket: st.rocket === true,
            blast: st.blast || 0, team: bot.team, source: "bot", ownerId: bot.id, heal: false
        });
    }
    held.clip--;bot.flash=3;bot.rec=st.kick;
    bot.ammo=bot.ammoBag[st.ammo];
    bot.cooldown = max(1, round(st.cd * rarityCd[bot.rarity]*(bot.team===0?1:matchSettings.difficulty===0?1.3:matchSettings.difficulty===2?0.85:1)));
    addParticles(bot.x + cos(ang) * st.muzzle, bot.y + sin(ang) * st.muzzle, 235, 210, 100, 3);
};

var spawnNextZombieWave = function() {
    zombieWave++;
    var amount=min(matchSettings.enemyCount,7+zombieWave*3);
    for (var z=0;z<amount;z++) {
        zombieSpawnQueue.push({number:z,due:matchFrames+z*max(18,72-zombieWave*3)});
    }
};
var pumpZombies = function() {
    var count=0;
    while (zombieSpawnQueue.length>0 && zombieSpawnQueue[0].due<=matchFrames && count<2) {
        var entry=zombieSpawnQueue.shift(),z=entry.number;
        var a = random(360);
        var radius = random(450, 690);
        var zzx = constrain(px + cos(a) * radius,-WORLD_HALF+50,WORLD_HALF-50);
        var zzy = constrain(py + sin(a) * radius,-WORLD_HALF+50,WORLD_HALF-50);
        var tries = 0;
        while (botBlocked(zzx, zzy, 30, false) && tries < 15) {
            a = random(360);
            zzx = constrain(px + cos(a) * radius,-WORLD_HALF+50,WORLD_HALF-50);
            zzy = constrain(py + sin(a) * radius,-WORLD_HALF+50,WORLD_HALF-50);
            tries++;
        }
        var clear=findFreeSpot(zzx,zzy,32);
        if (!clear) {
            zombieSpawnQueue.push({number:z,due:matchFrames+30});count++;continue;
        }
        zzx=clear.x;zzy=clear.y;
        bots.push({
            id: nextBotID++, team: 1, isZombie: true, skin: skinIndex, x: zzx, y: zzy,
            hp: matchSettings.zombieHealth+min(30,(zombieWave-1)*4), maxHP:matchSettings.zombieHealth+min(30,(zombieWave-1)*4), shield: 0, weapon: "Fists", rarity: 0,
            ammo: 0, meds: 0, grenades: 0, speed: 2.3 + min(1.6, zombieWave * 0.1),
            vision: 700, name: "Zombie " + (z + 1), state: "rush",
            angle: random(360), target: null, lastX: zzx, lastY: zzy,
            goalX: px, goalY: py, path: [], pathTimer: 0,
            think: 0, cooldown: 0, alert: 0, strafe: random(1) < 0.5 ? -1 : 1,
            lastHitPlayer: false, wanderTimer: 0, stuck: 0,
            lastKnownX: zzx, lastKnownY: zzy, chaseTimer: 0
        });
        count++;
    }
};

var botNeedsLoot = function(bot) {
    if (bot.isZombie) { return false; }
    return bot.weapon==="Fists" || bot.ammo<45 || bot.meds<1 || bot.potions<1 || bot.inventory.length<4;
};
var botSupplyGoal = function(bot,cx,cy,radius) {
    var best=null;
    var score=radius;
    for (var i=0;i<crates.length;i++) {
        var c=crates[i];
        var d=dist(bot.x,bot.y,c.x,c.y);
        if (dist(cx,cy,c.x,c.y)<radius && d<score && dist(c.x,c.y,stormX,stormY)<stormRadius-220) { best=c; score=d; }
    }
    for (var ch=0;ch<treasureChests.length;ch++) {
        var chest=treasureChests[ch];
        var cd=dist(bot.x,bot.y,chest.x,chest.y);
        if (!chest.opened && dist(cx,cy,chest.x,chest.y)<radius && cd<score && dist(chest.x,chest.y,stormX,stormY)<stormRadius-220) { best=chest; score=cd; }
    }
    return best;
};
var squadSupplyGoal = function(bot,cx,cy,radius) {
    var chosen=null;
    var best=radius;
    var nearby=queryLoot(cx,cy,radius);
    for (var i=0;i<nearby.length;i++) {
        var item=nearby[i];
        var distance=dist(bot.x,bot.y,item.x,item.y);
        if (botWantsLoot(bot,item) && dist(cx,cy,item.x,item.y)<radius && distance<best && dist(item.x,item.y,stormX,stormY)<stormRadius-220) {
            chosen={x:item.x,y:item.y,range:18,state:"loot nearby"}; best=distance;
        }
    }
    if (chosen) { return chosen; }
    var supply=botSupplyGoal(bot,cx,cy,radius);
    if (supply) {
        if (dist(bot.x,bot.y,supply.x,supply.y)<78 && canBotInteract(bot,supply)) {
            if (supply.opened!==undefined) { openSupplyChest(supply,true); }
            else {
                dropCrateLoot(supply.x,supply.y);
                for (var cr=crates.length-1;cr>=0;cr--) { if (crates[cr]===supply) { crates.splice(cr,1); break; } }
                removeWorldObject("crates",supply);propRemove(supply);
            }
            filterLoot();
        }
        return {x:supply.x,y:supply.y,range:58,state:"search supplies"};
    }
    return null;
};
var squadGoal = function(bot,safe) {
    if (bot.team!==0 || bot.isZombie || !safe || bot.state==="fight" || bot.state==="retreat" || bot.state==="rush") { return null; }
    var anchorX=squadOrder===0?px:orderX;
    var anchorY=squadOrder===0?py:orderY;
    var leash=squadOrder===1?550:squadOrder===2?900:squadOrder===3?1050:750;
    if (dist(bot.x,bot.y,anchorX,anchorY)>leash+250) {
        return {x:anchorX,y:anchorY,range:leash*0.6,state:"regroup"};
    }
    bot.squadThink=(bot.squadThink||0)-1;
    if (bot.squadThink<=0 || !bot.squadGoal || bot.stuck>8 || dist(bot.x,bot.y,bot.squadGoal.x,bot.squadGoal.y)<65) {
        bot.squadThink=25+bot.id%13;
        bot.squadGoal=botNeedsLoot(bot)?squadSupplyGoal(bot,anchorX,anchorY,leash):null;
        if (!bot.squadGoal) {
            var a=random(360);
            var r=random(140,leash*0.75);
            var goalX=constrain(anchorX+cos(a)*r,-WORLD_HALF+100,WORLD_HALF-100);
            var goalY=constrain(anchorY+sin(a)*r,-WORLD_HALF+100,WORLD_HALF-100);
            if (dist(goalX,goalY,stormX,stormY)>stormRadius-250) { goalX=stormX;goalY=stormY; }
            bot.squadGoal={x:goalX,y:goalY,range:45,state:botNeedsLoot(bot)?"scout for loot":"patrol area"};
        }
    }
    return bot.squadGoal;
};
var botStormGoal = function(bot) {
    if (zombieMode) { return null; }
    var cx=stormNextX,cy=stormNextY,r=max(120,stormNextRadius);
    var margin=min(240,r*0.28),distance=dist(bot.x,bot.y,cx,cy);
    var outside=dist(bot.x,bot.y,stormX,stormY)>stormRadius-min(160,stormRadius*0.2);
    var travelSpeed=bot.speed*(waterAt(bot.x,bot.y)?0.62:1);
    var travelTime=max(0,distance-(r-margin))/max(1,travelSpeed);
    var moving=stormPhase==="GAS MOVING";
    if (!outside && distance<r-margin) { return null; }
    if (!outside && !moving && stormRemaining>travelTime+360) { return null; }
    var angle=atan2(cy-bot.y,cx-bot.x);
    var targetDistance=min(max(100,r-margin-80),distance*0.55);
    var goal={x:cx-cos(angle)*targetDistance,y:cy-sin(angle)*targetDistance};
    goal.x=constrain(goal.x,-WORLD_HALF+60,WORLD_HALF-60);goal.y=constrain(goal.y,-WORLD_HALF+60,WORLD_HALF-60);
    for (var town=0;town<compounds.length;town++) {
        var c=compounds[town];
        if (abs(bot.x-c.x)>=c.r || abs(bot.y-c.y)>=c.r) { continue; }
        if (abs(goal.x-c.x)<c.r && abs(goal.y-c.y)<c.r) { break; }
        var exits=[{x:c.x,y:c.y-c.r-85},{x:c.x,y:c.y+c.r+85},{x:c.x-c.r-85,y:c.y},{x:c.x+c.r+85,y:c.y}];
        var best=null,score=1000000000;
        for (var gate=0;gate<exits.length;gate++) {
            var exit=exits[gate];
            if (!inWorld(exit.x,exit.y,40) || botBlocked(exit.x,exit.y,30,true)) { continue; }
            var cost=dist(bot.x,bot.y,exit.x,exit.y)+dist(exit.x,exit.y,goal.x,goal.y)*1.2+
                max(0,dist(exit.x,exit.y,stormX,stormY)-stormRadius)*3;
            if (cost<score) { score=cost;best=exit; }
        }
        if (best) { return best; }
    }
    if (botBlocked(goal.x,goal.y,30,true)) {
        var free=findFreeSpot(goal.x,goal.y,31);
        if (free && dist(free.x,free.y,cx,cy)<r-margin/2) { return free; }
    }
    return goal;
};
var updateBots = function() {
    pathBudget=2;
    tacticBudget=8;
    if (zombieMode && zombieIntermission > 0) {
        zombieIntermission--;
        if (zombieIntermission === 0) { spawnNextZombieWave(); }
    }
    for (var i = bots.length - 1; i >= 0; i--) {
        var bot = bots[i];
        if (bot.hp<=0 || !groundedBot(bot)) { continue; }
        bot.throwPoseFrames=max(0,(bot.throwPoseFrames||0)-1);
        if (bot.useFX) { bot.useFX.life=max(0,bot.useFX.life-1); }
        if (bot.knockX || bot.knockY) {
            moveBody(bot,bot.knockX||0,bot.knockY||0,bodySize/2);
            bot.knockX=(bot.knockX||0)*0.87;bot.knockY=(bot.knockY||0)*0.87;
            if (abs(bot.knockX)<0.1) { bot.knockX=0; }
            if (abs(bot.knockY)<0.1) { bot.knockY=0; }
        }
        if (bot.downed) { sprintTick(bot,false,true);continue; }
        bot.flash=max(0,(bot.flash||0)-1);bot.rec=(bot.rec||0)*0.65;
        bot.cooldown = max(0, bot.cooldown - 1);
        bot.alert = max(0, bot.alert - 1);
        if (bot.healTimer>0 && frameCount%8===bot.id%8) {
            bot.target=findBotTarget(bot);
            if (bot.target && botCanSee(bot,bot.target)) { bot.alert=50; }
        }
        if (updateBotActions(bot)) { bot.state="healing";sprintTick(bot,false,true);continue; }
        if (bot.isZombie) {
            bot.inventory=bot.inventory||[];
        } else if (frameCount%6===bot.id%6) { botPickup(bot); }
        if (!zombieMode && dist(bot.x,bot.y,stormX,stormY)>stormRadius) {
            damageBot(bot,stormDamage(),false);
            if (bot.hp<=0 || bot.downed) { continue; }
        }
        var escape=botStormGoal(bot);
        if (escape) { bot.healTimer=0;bot.healItem=null;bot.squadGoal=null; }
        if (!bot.isZombie && frameCount % 24 === (bot.id % 24)) {
            for (var chI=0;chI<treasureChests.length;chI++) {
                var chest=treasureChests[chI];
                if (!chest.opened && abs(bot.x-chest.x)<76 && abs(bot.y-chest.y)<76 &&
                    dist(bot.x,bot.y,chest.x,chest.y)<76 && canBotInteract(bot,chest)) {
                    openSupplyChest(chest,true);
                    botPickup(bot);
                    break;
                }
            }
        }
        if (!escape && !bot.isZombie && (!bot.target || !botCanSee(bot,bot.target)) && botBeginUse(bot)) {
            bot.state="healing";sprintTick(bot,false,true);continue;
        }
        bot.think--;
        if (bot.think <= 0 || (bot.target && bot.target.hp !== undefined && bot.target.hp <= 0)) {
            bot.target = findBotTarget(bot);
            bot.think = 12 + bot.id%9;
        }
        var target = bot.target;
        if (target && target.player) { target.x = px; target.y = py; }
        var targetVisible = target && botCanSee(bot, target);
        if (targetVisible) {
            bot.lastKnownX = target.x;
            bot.lastKnownY = target.y;
            bot.chaseTimer = 115;
            if (matchFrames%30===bot.id%30) { botShareAlert(bot,target); }
        } else { bot.chaseTimer = max(0, bot.chaseTimer - 1); }
        if (bot.isZombie && !target) { target = { x: px, y: py, player: true, team: 0 }; }
        var safe = escape===null;
        var gx = bot.goalX;
        var gy = bot.goalY;
        var range = 20;
        if (!safe) {
            bot.state = "escape storm";
            gx = escape.x;
            gy = escape.y;
            range = 25;
            bot.pathTimer=max(0,bot.pathTimer-3);
        } else if (target && (targetVisible || bot.isZombie) && (bot.isZombie || bot.weapon !== "Fists" || dist(bot.x,bot.y,target.x,target.y)<botRange("Fists") || matchSettings.weaponSet===4)) {
            bot.state = bot.weapon === "Fists" ? "rush" : bot.hp < 27 ? "retreat" : "fight";
            bot.alert = 50;
            var aim = atan2(target.y - bot.y, target.x - bot.x);
            bot.angle = aim;
            var dtarget = dist(bot.x, bot.y, target.x, target.y);
            if (bot.state === "retreat") {
                gx = bot.x - cos(aim) * 170 + cos(aim + 90) * 45;
                gy = bot.y - sin(aim) * 170 + sin(aim + 90) * 45;
            } else if (bot.state === "rush") {
                gx = target.x;
                gy = target.y;
            } else {
                var side = bot.strafe * (70 + 50 * sin(matchFrames * 2 + bot.id * 47));
                var desired = botRange(bot.weapon)*0.72;
                gx = target.x - cos(aim) * desired + cos(aim + 90) * side;
                gy = target.y - sin(aim) * desired + sin(aim + 90) * side;
            }
            if (!bot.isZombie) {
                var tactic=botTactic(bot,target);
                if (tactic) { gx=tactic.x;gy=tactic.y; }
            }
            if (dtarget < botRange(bot.weapon)) {
                botFire(bot, target);
                if (!bot.reviving && bot.weapon==="Fists" && dtarget<botRange("Fists") && bot.cooldown<=0 && botLineClear(bot.x,bot.y,target.x,target.y)) {
                    if (target.player) { damagePlayer(bot.isZombie ? 7 : 4); }
                    else { damageBot(target, bot.isZombie ? 7 : 4, false, bot.id); }
                    bot.cooldown=bot.isZombie?26:MELEE_FRAMES;
                }
                if (!bot.reviving && bot.grenades > 0 && bot.cooldown === 0 && dtarget > 190 && dtarget < 290 && teamClearShot(bot,target,170) && random(1) < 0.008) {
                    throwProjectile("Grenade",bot.x,bot.y,aim,bot.team,"bot",bot.id,dtarget);
                    bot.grenades--;
                    consumeBotItem(bot,"Grenade");
                }
            }
            range = 32;
        } else if (!bot.isZombie && bot.chaseTimer > 0 && bot.weapon !== "Fists") {
            bot.state = "investigate";
            gx = bot.lastKnownX;
            gy = bot.lastKnownY;
            range = 28;
            if (dist(bot.x, bot.y, gx, gy) < 45) { bot.chaseTimer = 0; }
        } else if (!bot.isZombie && bot.team !== 0 && matchFrames - noiseFrame < 190 &&
                   dist(bot.x, bot.y, noiseX, noiseY) < 650) {
            bot.state = "heard gunshot";
            gx = noiseX;
            gy = noiseY;
            range = 30;
        } else if (botNeedsLoot(bot)) {
            bot.lootTimer--;
            if (bot.lootTimer<=0 || !bot.lootTarget || bot.lootTarget.taken || !botWantsLoot(bot,bot.lootTarget)) {
                bot.lootTarget=findBotLoot(bot);
                bot.lootTimer=19+bot.id%13;
            }
            var loot=bot.lootTarget;
            if (loot && !loot.taken) {
                bot.state="looting";gx=loot.x;gy=loot.y;range=9;
             } else if (botCrateGoal(bot)) {
                var supply=botCrateGoal(bot);
                bot.state="open crate";
                gx=supply.x;
                gy=supply.y;
                range=58;
                if (dist(bot.x,bot.y,gx,gy)<78 && canBotInteract(bot,supply)) {
                    dropCrateLoot(gx,gy,supply.kind);
                    filterLoot();
                    for (var crI=crates.length-1;crI>=0;crI--) {
                        if (crates[crI]===supply) { crates.splice(crI,1); break; }
                    }
                    removeWorldObject("crates",supply);propRemove(supply);
                }
            } else if (bot.team === 0) {
                bot.state = "follow";
                gx = px + (bot.id % 3 - 1) * 75;
                gy = py + 90;
                range = 85;
            } else {
                bot.state = "search";
                bot.wanderTimer--;
                if (bot.wanderTimer <= 0 || dist(bot.x, bot.y, bot.goalX, bot.goalY) < 40) {
                    bot.goalX = constrain(bot.x + random(-700, 700), -WORLD_HALF+80, WORLD_HALF-80);
                    bot.goalY = constrain(bot.y + random(-700, 700), -WORLD_HALF+80, WORLD_HALF-80);
                    bot.wanderTimer = 110 + floor(random(110));
                }
                gx = bot.goalX;
                gy = bot.goalY;
                range = 35;
            }
        } else if (bot.team === 0) {
            bot.state = "follow";
            gx = px + (bot.id % 3 - 1) * 75;
            gy = py + 90;
            range = 85;
        } else {
            bot.state = "patrol";
            bot.wanderTimer--;
            if (bot.wanderTimer <= 0 || dist(bot.x, bot.y, gx, gy) < 40) {
                gx = constrain(bot.x + random(-700, 700), -WORLD_HALF+80, WORLD_HALF-80);
                gy = constrain(bot.y + random(-700, 700), -WORLD_HALF+80, WORLD_HALF-80);
                bot.goalX = gx;
                bot.goalY = gy;
                bot.wanderTimer = 100 + floor(random(150));
            }
            range = 28;
        }
        var squadDestination=null;
        var ordered=botOrderGoal(bot,safe);
        if (ordered) { squadDestination=ordered; }
        if (squadDestination && (ordered || (bot.state!=="fight" && bot.state!=="retreat" && bot.state!=="rush")) && bot.state!=="escape storm") {
            gx=squadDestination.x;
            gy=squadDestination.y;
            range=squadDestination.range;
            bot.state=squadDestination.state;
        }
        if (safe && bot.rescue && bot.rescue.downed) {
            gx=bot.rescue.x;gy=bot.rescue.y;range=66;
            bot.state=bot.reviving?"reviving":"rescue teammate";
        }
        if (safe) {
            var safeGoal=safeDestination(gx,gy,bot.rescue?70:180);
            gx=safeGoal.x;gy=safeGoal.y;
        }
        botMoveToward(bot,gx,gy,range);
        if (bot.team===0 && matchFrames%120===bot.id%120) {
            if (bot.target && targetVisible) {
                var bearing=atan2(bot.target.y-py,bot.target.x-px);
                var sector=bearing>=-45 && bearing<45?"east":bearing>=45 && bearing<135?"south":bearing>=-135 && bearing<-45?"north":"west";
                var contactLine=squadPick([
                    "Contact "+sector+", "+round(dist(px,py,bot.target.x,bot.target.y)/10)+" m.",
                    "I see someone "+sector+"--"+round(dist(px,py,bot.target.x,bot.target.y)/10)+" m.",
                    "Target "+sector+", "+round(dist(px,py,bot.target.x,bot.target.y)/10)+" m. Watch it."
                ],bot.id+floor(matchFrames/120));
                squadSay(bot,contactLine,false);
            } else if (squadOrder===4) { squadSay(bot,squadPick(["No contacts in sight. Still scouting.","Clear so far. Pushing ahead.","Nothing yet. I'll keep looking."],bot.id+matchFrames),false); }
            else if (bot.state==="escape storm") { squadSay(bot,squadPick(["Gas is closing. Moving to safety!","Storm's on us--falling back.","Moving out of the gas now."],bot.id+matchFrames),false); }
            else if (bot.ammo<15) { squadSay(bot,squadPick(["Low on ammo. Checking nearby supplies.","Ammo's thin. I need a resupply.","Running dry--looking for ammo."],bot.id+matchFrames),false); }
            else if (bot.hp<botMaxHP(bot)*0.4) { squadSay(bot,squadPick(["I'm hurt. Looking for a safe heal.","Taking damage. I need cover.","Low health--finding somewhere to heal."],bot.id+matchFrames),false); }
        }
    }
};
// Poses
var movementHeld = function() {
    return keys[87] || keys[65] || keys[83] || keys[68] || keys[37] || keys[38] || keys[39] || keys[40];
};
var playerVisual = function() {
    var pose={kind:"idle",item:inventory[activeSlot].name,progress:0,clock:matchFrames,fx:playerUseFX};
    if (playerDowned) { pose.kind="downed";pose.item="Fists"; }
    else if (playerReviveTarget) { pose.kind="revive";pose.progress=(playerReviveTarget.reviveProgress||0)/180; }
    else if (useFrames>0 && useItem) { pose.kind="consume";pose.item=useItem.name;pose.progress=1-useFrames/max(1,useTotal); }
    else if (throwPoseFrames>0) { pose.kind="throw";pose.item=throwPoseName;pose.progress=1-throwPoseFrames/12; }
    else if (reloadFrames>0) { pose.kind="reload";pose.progress=1-reloadFrames/max(1,reloadTotal); }
    return pose;
};
var botVisual = function(bot) {
    var pose={kind:"idle",item:bot.weapon,progress:0,clock:matchFrames,fx:bot.useFX};
    if (bot.downed) { pose.kind="downed";pose.item="Fists"; }
    else if (bot.reviving && bot.rescue) { pose.kind="revive";pose.progress=(bot.rescue.reviveProgress||0)/180; }
    else if (bot.healTimer>0 && bot.healItem) {
        pose.kind="consume";pose.item=bot.healItem.name;
        pose.progress=1-bot.healTimer/consumableData[bot.healItem.name].time;
    } else if (bot.throwPoseFrames>0) {
        pose.kind="throw";pose.item=bot.throwPoseName;pose.progress=1-bot.throwPoseFrames/12;
    } else if (bot.reloadFrames>0 && bot.reloadGun) {
        pose.kind="reload";pose.progress=1-bot.reloadFrames/reloadDuration(bot.reloadGun.name);
    }
    return pose;
};
var drawUseFeedback = function(action) {
    if (!action) { return; }
    if (action.kind==="consume" || action.kind==="reload" || action.kind==="revive") {
        var shield=action.kind==="consume" && consumableData[action.item] && consumableData[action.item].shield>0;
        noFill();stroke(26,41,44,130);strokeWeight(4);ellipse(0,0,78,78);
        stroke(shield?color(88,204,255):action.kind==="reload"?color(255,205,108):color(101,226,163));
        if (action.progress>0.001) { arc(0,0,78,78,-90,-90+constrain(action.progress,0,1)*360); }
    }
    if (action.fx && action.fx.life>0) {
        var fx=action.fx,phase=(30-fx.life)/30;
        noFill();stroke(fx.shield?color(82,197,255,fx.life*6):color(104,236,156,fx.life*6));
        strokeWeight(3);ellipse(0,0,bodySize+10+phase*42,bodySize+10+phase*42);
        noStroke();fill(fx.shield?color(138,225,255,fx.life*7):color(146,255,182,fx.life*7));
        for (var i=0;i<3;i++) {
            var angle=-90+i*120,x=cos(angle)*(37+phase*12),y=sin(angle)*(37+phase*12)-phase*8;
            rect(x-1.5,y-5,3,10,1);rect(x-5,y-1.5,10,3,1);
        }
    }
    noStroke();
};
var drawReloadProp = function(x,y,name) {
    pushMatrix();translate(x,y);rotate(-18);
    stroke(34,42,45);strokeWeight(2);
    if (name==="Rocket Launcher") {
        fill(109,131,93);rect(-5,-12,10,23,2);fill(218,100,71);triangle(-5,-12,5,-12,0,-20);
    } else if (weaponStats[name] && weaponStats[name].ammo==="shell") {
        fill(198,65,61);rect(-4,-9,8,18,2);fill(231,184,82);rect(-4,5,8,4,1);
    } else {
        fill(70,83,91);rect(-5,-10,10,21,2);fill(159,180,184);rect(-3,-7,6,3,1);
        stroke(37,49,56);line(-2,-1,2,-1);line(-2,4,2,4);
    }
    popMatrix();
};
var drawHeldItem = function(name,action,skinColor) {
    var kind=action?action.kind:"idle",p=action?constrain(action.progress,0,1):0;
    var clock=action?action.clock:frameCount;
    var using=kind==="consume",wave=sin(clock*18),breath=sin(clock*5)*0.7;
    var hx=24,hy=-12,lx=21,ly=17;
    if (kind==="revive") {
        hx=35+wave*2;hy=-12;lx=35-wave*2;ly=12;
        stroke(42,45,38);strokeWeight(4);fill(skinColor);
        ellipse(hx,hy,handSize*0.9,handSize*0.9);ellipse(lx,ly,handSize*0.9,handSize*0.9);
        noStroke();fill(123,239,176,140+wave*40);rect(42,-7,4,14,1);rect(37,-2,14,4,1);return;
    }
    if (kind==="throw") {
        var follow=1-p;
        hx=24+24*follow;hy=-14+sin(p*180)*6;lx=17;ly=18;
        noFill();stroke(244,222,159,follow*130);strokeWeight(2);
        arc(22,-8,45,33,-35,65);
    } else if (name==="Bandage") {
        var rollX=using?24:31,rollY=using?6+wave*3:breath;
        stroke(48,52,48);strokeWeight(2);fill(237,235,218);
        ellipse(rollX,rollY,22,23);fill(163,148,119);ellipse(rollX,rollY,9,10);
        if (using) {
            stroke(234,234,217);strokeWeight(7);line(rollX-8,rollY,lx-3,-16);
            stroke(155,164,151);strokeWeight(1);line(rollX-8,rollY,lx-3,-16);
            ly=-18+wave*2;lx=18;
        }
        hx=rollX+8;hy=rollY+6;
    } else if (consumableData[name] && consumableData[name].shield>0) {
        var lift=using?min(1,p*8)*min(1,(1-p)*10):0;
        pushMatrix();translate(30-lift*9,breath);rotate(-65*lift+wave*lift*2);
        drawSpecialIcon(name,0,0,name==="Big Shield"?1.02:name==="Small Shield"?0.7:0.85);
        if (using) {
            noStroke();fill(204,238,249);rect(-5,-25-lift*4,10,4,1);
            fill(124,225,255,160);
            for (var bubble=0;bubble<3;bubble++) { ellipse(-4+bubble*4,-2-((clock+bubble*9)%23)*0.5,3,3); }
        }
        popMatrix();hx=29-lift*8;hy=-12;lx=26-lift*8;ly=12;
    } else if (name==="Medkit") {
        var packX=using?22:30,packY=using?6:breath;
        drawSpecialIcon(name,packX,packY,0.85);
        if (using) {
            var opening=min(1,p*9)*min(1,(1-p)*9);
            pushMatrix();translate(packX-12,packY-9);rotate(-opening*65);
            stroke(34,49,45);strokeWeight(2);fill(240,242,223);rect(0,-3,25,6,2);popMatrix();
            noStroke();fill(236,234,211);rect(14+wave*2,-19,14,5,2);rect(17+wave*2,-23,5,14,2);
            lx=18;ly=-14+wave*2;hx=30;hy=16;
        }
    } else {
        drawSpecialIcon(name,32,breath,name==="Impulse"?0.85:0.8);
        hx=33;hy=-12;lx=19;ly=17;
        if (name==="Grenade") {
            noFill();stroke(186,199,196);strokeWeight(1.5);ellipse(38,-17+breath,5,5);
        } else if (name==="Impulse") {
            noFill();stroke(132,231,255,100+sin(clock*8)*45);strokeWeight(1.5);ellipse(32,breath,30,30);
        }
    }
    stroke(42,45,38);strokeWeight(3.5);fill(skinColor);
    ellipse(hx,hy,handSize*0.82,handSize*0.82);ellipse(lx,ly,handSize*0.82,handSize*0.82);
    if (using && name==="Bandage") {
        stroke(227,232,216);strokeWeight(4);line(lx-6,ly-3,lx+6,ly-3);line(lx-6,ly+3,lx+6,ly+3);
    }
};

var drawFighter = function(x,y,angle,weapon,skin,rec,flash,left,right,isZombie,action) {
    var useSkin = skinRGB[skin] || skinRGB[0];
    var skinColor = isZombie ? color(105,183,89) : color(useSkin[0],useSkin[1],useSkin[2]);
    pushMatrix();
    translate(x,y);
    noStroke();
    fill(0,0,0,40);
    ellipse(4,6,bodySize*1.1,bodySize*1.1);
    drawUseFeedback(action);
    if (action && (action.kind==="consume" || action.kind==="throw")) { weapon=action.item; }
    if (action && (action.kind==="revive" || action.kind==="downed")) { weapon="Fists"; }
    rotate(angle);
    var loading=action && action.kind==="reload";
    var sweep=loading?sin(constrain(action.progress,0,1)*180):0;
    if (loading) { rotate(-7*sweep); }
    stroke(42,45,38);
    strokeWeight(4);
    fill(skinColor);
    if (consumableData[weapon] || weapon==="Grenade" || weapon==="Impulse" || (action && (action.kind==="throw" || action.kind==="revive"))) {
        ellipse(0,0,bodySize,bodySize);
        drawHeldItem(weapon,action,skinColor);
    } else if (weapon === "Glock") {
        if (loading && sweep>0.1) { drawReloadProp(26-rec-sweep*18,10+sweep*16,weapon); }
        stroke(42,45,38);strokeWeight(4);fill(skinColor);
        ellipse(22-rec,-10,handSize*0.85,handSize*0.85);
        ellipse(26-rec-sweep*18,10+sweep*16,handSize*0.85,handSize*0.85);
        ellipse(0,0,bodySize,bodySize);
        stroke(28,34,43);strokeWeight(2);
        fill(46,61,75);rect(12-rec,-8,23,16,4);
        fill(229,136,67);rect(13-rec,-5,25,10,2);
        fill(32,38,44);rect(35-rec,-4,12,8,2);
        fill(250,188,103);rect(16-rec,-3,12,3,1);
        if (flash > 0) {
            fill(255,220,90,210);
            ellipse(49-rec,0,20,17);
        }
    } else if (weaponStats[weapon]) {
        ellipse(0,0,bodySize,bodySize);
        pushMatrix();
        translate(-rec,0);
        drawGunTop(weapon);
        popMatrix();
        var st=weaponStats[weapon];
        if (loading && sweep>0.1) { drawReloadProp(st.h2x-rec-sweep*22,st.h2y+sweep*20,weapon); }
        stroke(42,45,38);
        strokeWeight(4);
        fill(skinColor);
        ellipse(st.h1x-rec,9,handSize*0.85,handSize*0.85);
        ellipse(st.h2x-rec-sweep*22,st.h2y+sweep*20,handSize*0.85,handSize*0.85);
        if (flash > 0) {
            noStroke();
            if (weapon === "Healing Gun") { fill(93,243,195,210); }
            else if (weapon === "Blaster") { fill(173,233,89,210); }
            else { fill(255,220,90,210); }
            ellipse(st.muzzle+4-rec,0,18,18);
        }
    } else {
        ellipse(20+left,-20,handSize,handSize);
        ellipse(20+right,20,handSize,handSize);
        ellipse(0,0,bodySize,bodySize);
    }
    popMatrix();
};
var resolveFighterCollisions = function() {
    var rad = bodySize / 2;
    for (var i=0;i<bots.length;i++) {
        var a=bots[i];
        if (a.hp<=0 || !groundedBot(a)) {continue;}
        for (var j=i+1;j<bots.length;j++) {
            var b=bots[j];
            if (b.hp<=0 || !groundedBot(b)) {continue;}
            var dx=b.x-a.x,dy=b.y-a.y;
            var sq=dx*dx+dy*dy;
            if (sq<(rad*2)*(rad*2)) {
                if (sq<0.001) {dx=(i%2===0?1:-1);dy=(j%2===0?1:-1);sq=dx*dx+dy*dy;}
                var len=sqrt(sq),over=rad*2-len;
                var ux=dx/len,uy=dy/len;
                var off=over*0.52;
                if (!botBlocked(a.x-ux*off,a.y-uy*off,rad,false)) {
                    a.x-=ux*off; a.y-=uy*off;
                }
                if (!botBlocked(b.x+ux*off,b.y+uy*off,rad,false)) {
                    b.x+=ux*off; b.y+=uy*off;
                }
            }
        }
        if (phase!=="ground") { continue; }
        var ax=a.x-px,ay=a.y-py;
        var d2=ax*ax+ay*ay;
        if (d2<(rad*2)*(rad*2)) {
            if (d2<0.001) {ax=1;ay=0;d2=1;}
            var d=sqrt(d2),gap=rad*2-d;
            var ux2=ax/d,uy2=ay/d;
            if (!botBlocked(a.x+ux2*gap*0.55,a.y+uy2*gap*0.55,rad,false)) {
                a.x+=ux2*gap*0.55;a.y+=uy2*gap*0.55;
            }
            var nx=px-ux2*gap*0.45,ny=py-uy2*gap*0.45;
            if (!botBlocked(nx,ny,rad,false)) {px=nx;py=ny;}
        }
    }
};

var drawBots = function() {
    for (var i=0;i<bots.length;i++) {
        var bot=bots[i];
        if (!groundedBot(bot) || !nearView(bot.x,bot.y,90)) {continue;}
        if (bot.downed) {
            pushMatrix();translate(bot.x,bot.y);scale(0.72);drawFighter(0,0,bot.angle,"Fists",bot.skin,0,0,0,0,false);popMatrix();
            stroke(51,43,39);strokeWeight(2);fill(bot.team===0?color(255,193,101):color(239,119,102));ellipse(bot.x,bot.y-42,22,22);
            noStroke();fill(118,59,44);rect(bot.x-2,bot.y-49,4,14);rect(bot.x-7,bot.y-44,14,4);
            fill(255,223,164);gameTextAlign(CENTER,CENTER);gameTextSize(11);
            gameText(bot.name+" - "+ceil(bot.bleed/60)+"s",bot.x,bot.y-65);
            fill(39,46,48);rect(bot.x-28,bot.y+32,56,5,2);
            fill(91,230,175);rect(bot.x-28,bot.y+32,56*(bot.reviveProgress||0)/180,5,2);
            continue;
        }
        noFill();stroke(bot.team===0?color(55,215,250,210):color(239,85,81,190));strokeWeight(3);
        ellipse(bot.x,bot.y,67,67);
        var facing=bot.reviving && bot.rescue?atan2(bot.rescue.y-bot.y,bot.rescue.x-bot.x):bot.angle;
        drawFighter(bot.x,bot.y,facing,bot.weapon,bot.skin,bot.rec||0,bot.flash||0,0,0,bot.isZombie,botVisual(bot));
        if (dist(bot.x,bot.y,px,py)<450 &&
            (bot.team===0 || botLineClear(px,py,bot.x,bot.y))) {
            noStroke();
            fill(20,27,32,200);
            rect(bot.x-28,bot.y-47,56,9,2);
            fill(bot.team===0?color(82,224,229):color(240,96,91));
            rect(bot.x-27,bot.y-46,54*constrain(bot.hp/botMaxHP(bot),0,1),7,1);
            if (bot.shield>0) {
                fill(70,150,240);
                rect(bot.x-27,bot.y-39,54*bot.shield/100,3,1);
            }
            fill(255,255,255);
            gameTextAlign(CENTER,CENTER);
            gameTextSize(11);
            gameText(bot.name,bot.x,bot.y-56);
        }
    }
};

var updateStorm = function() {
    if (zombieMode) { stormRadius=stormStart;return; }
    var plan=stormPlan[stormPlan.length-1];
    for (var i=0;i<stormPlan.length;i++) {
        if (matchFrames<stormPlan[i].start+stormPlan[i].wait+stormPlan[i].close) { plan=stormPlan[i];stormRound=i+1;break; }
    }
    var elapsed=matchFrames-plan.start;
    var t=constrain((elapsed-plan.wait)/plan.close,0,1);
    stormX=lerp(plan.x,plan.nx,t);stormY=lerp(plan.y,plan.ny,t);stormRadius=lerp(plan.r,plan.nr,t);
    stormNextX=plan.nx;stormNextY=plan.ny;stormNextRadius=plan.nr;
    stormPhase=elapsed<plan.wait?"GAS APPROACHING":"GAS MOVING";
    stormRemaining=max(0,(elapsed<plan.wait?plan.wait:plan.wait+plan.close)-elapsed);
    stormShrink=(plan.r-plan.nr)/plan.close;
    if (dist(px,py,stormX,stormY)>stormRadius) { damagePlayer(stormDamage()); }
};
var drawStormRing = function() {
    var reach=max(GAME_W,GAME_H)/zoomFactor;
    var distance=dist(px,py,stormX,stormY);
    if (abs(distance-stormRadius)<reach*1.5) {
        var direction=atan2(py-stormY,px-stormX);
        var extent=distance<reach?180:min(180,reach/max(1,distance)*90+12);
        var start=direction-extent;
        var end=direction+extent;
        noStroke();fill(68,116,186,100);beginShape();
        for (var a=start;a<=end+2;a+=2) { vertex(stormX+cos(a)*stormRadius,stormY+sin(a)*stormRadius); }
        for (var b=end+2;b>=start;b-=2) { vertex(stormX+cos(b)*(stormRadius+reach*4),stormY+sin(b)*(stormRadius+reach*4)); }
        endShape(CLOSE);
        stroke(68,206,250);strokeWeight(6);
        for (var lineA=start;lineA<end;lineA+=2) {
            line(stormX+cos(lineA)*stormRadius,stormY+sin(lineA)*stormRadius,stormX+cos(lineA+2)*stormRadius,stormY+sin(lineA+2)*stormRadius);
        }
    }
};

var updateThrowables = function() {
    for (var i = thrownItems.length - 1; i >= 0; i--) {
        var p = thrownItems[i];
        if (!solidRay(p.x,p.y,p.x+p.vx,p.y+p.vy,9)) {
            p.x += p.vx;
            p.y += p.vy;
        } else { p.vx *= -0.35; p.vy *= -0.35; }
        p.vx *= 0.977;
        p.vy *= 0.977;
        p.fuse--;
        if (p.fuse <= 0) {
            if (p.name==="Impulse") {
                impulseBurst(p.x,p.y,p.angle||0);
            } else {
                explode(p.x, p.y, 122, 45, p.team, p.source,p.ownerId);
            }
            thrownItems.splice(i, 1);
        }
    }
};

var drawThrownItems = function() {
    for (var i = 0; i < thrownItems.length; i++) {
        var g = thrownItems[i];
        noStroke();
        fill(g.name === "Grenade" ? color(57, 104, 64) : color(72, 213, 255));
        ellipse(g.x, g.y, 17, 17);
        fill(250, 250, 250);
        ellipse(g.x - 3, g.y - 4, 5, 5);
        if (g.fuse < 20 && frameCount % 8 < 4) {
            noFill();
            stroke(255, 200, 75);
            ellipse(g.x, g.y, 24, 24);
        }
    }
};

var drawCombatHUD = function() {
    noStroke();
    var t = 224;
    fill(25, 30, 42, t);
    rect(15, 104, 278, 102, 9);
    
    
    fill(255, 255, 255);
    gameTextSize(12);
    gameTextAlign(LEFT, CENTER);
    gameText(nickname + "   |   Kills: " + playerKills, 25, 116);
    fill(57, 65, 72);
    rect(25, 134, 215, 13, 3);
    fill(64, 220, 94);
    rect(25, 134, 215 * max(0, playerHP) / MAX_HP, 13, 3);
    fill(255, 255, 255);
    gameText("HP " + ceil(playerHP), 246, 141);
    fill(57, 65, 72);
    rect(25, 155, 215, 12, 3);
    fill(75, 165, 235);
    rect(25, 155, 215 * playerShield / 100, 12, 3);
    fill(255, 255, 255);
    gameText("S " + ceil(playerShield), 246, 162);
    var zombieActive=0,zombieIncoming=zombieSpawnQueue.length;
    if (zombieMode) {
        for (var z=0;z<bots.length;z++) {
            if (bots[z].isZombie) {
                if (groundedBot(bots[z])) { zombieActive++; }
                else { zombieIncoming++; }
            }
        }
    }
    var leftEnemies = 0;
    for (var i = 0; i < bots.length; i++) {
        if (bots[i].team !== 0) { leftEnemies++; }
    }
    gameText((selectedMode === "50v50" ? "BLUE: " + (bots.length-leftEnemies+1) + "  RED: " + leftEnemies : zombieMode ? "W"+zombieWave+": "+zombieActive+" LIVE +"+zombieIncoming+" NEXT" : "Players left: " + (bots.length + 1)) +
         "  Pass: " + (floor(totalXP / 200) + 1) + "  (" + totalXP + " XP)", 25, 188);
    for (var fi = killFeed.length - 1; fi >= 0; fi--) {
        var feed = killFeed[fi];
        feed.life--;
        if (feed.life <= 0) { killFeed.splice(fi, 1); continue; }
        noStroke();
        fill(25, 30, 42, min(190, feed.life * 3));
        rect(GAME_W - 284, 174 + fi * 23, 270, 21, 4);
        fill(255, 220, 160, min(255, feed.life * 4));
        gameTextAlign(LEFT, CENTER);
        gameTextSize(11);
        gameText(feed.message, GAME_W - 278, 184 + fi * 23);
    }
    if (!zombieMode) {
        fill(233,246,251);gameTextAlign(CENTER,CENTER);gameTextSize(12);
        gameText(stormPhase+" IN "+floor(stormRemaining/60/60)+":"+(floor(stormRemaining/60)%60<10?"0":"")+(floor(stormRemaining/60)%60),300,272);
    }
    if (hurtFlash > 0) {
        noFill();
        stroke(235, 62, 63, hurtFlash * 18);
        strokeWeight(9);
        rect(4, 4, GAME_W - 8, GAME_H - 8);
    }
    if (dist(px, py, stormX, stormY) > stormRadius) {
        noStroke();
        fill(135, 63, 172, 45);
        rect(0, 0, GAME_W, GAME_H);
        drawOutlinedText("GET INSIDE THE SAFE ZONE!", GAME_W / 2, 215, 19);
    } else if (!zombieMode && matchFrames < stormDelay) {
        fill(245, 194, 130);
        gameTextSize(11);
        gameTextAlign(LEFT, CENTER);
        gameText("Storm closes in " + ceil((stormDelay - matchFrames) / 60) + "s", 25, 203);
    }
};

// squad
var drawSquadPanel = function() {
    var mates=[];
    for (var i=0;i<bots.length;i++) {
        var b=bots[i];
        if (b.team!==0 || b.isZombie || !b.squadMember || b.eliminated) { continue; }
        mates.push(b);
    }
    if (mates.length===0) { return; }
    var rows=min(mates.length,5);
    var panelX=GAME_W-206,panelY=280,panelW=196,rowH=22;
    noStroke();fill(24,32,39,205);rect(panelX,panelY,panelW,22+rows*rowH,8);
    fill(150,225,220);gameTextAlign(LEFT,CENTER);gameTextSize(11);
    gameText("SQUAD "+mates.length,panelX+8,panelY+11);
    for (var r=0;r<rows;r++) {
        var m=mates[r],ry=panelY+24+r*rowH;
        fill(232,241,238);gameTextAlign(LEFT,CENTER);gameTextSize(10);
        gameText(m.name,panelX+8,ry+6);
        var barX=panelX+78,barW=86;
        fill(57,65,72);rect(barX,ry,barW,7,2);
        fill(64,220,94);rect(barX,ry,barW*max(0,m.hp)/botMaxHP(m),7,2);
        fill(57,65,72);rect(barX,ry+9,barW,4,1);
        fill(75,165,235);rect(barX,ry+9,barW*constrain(m.shield,0,100)/100,4,1);
        if (m.downed) {
            fill(255,152,120);gameTextAlign(RIGHT,CENTER);gameTextSize(9);
            gameText("DOWN",panelX+panelW-6,ry+6);
        }
    }
};

var drawEndScreen = function() {
    background(22, 30, 43);
    drawOutlinedText(gameResult, GAME_W / 2, 170, gameResult === "ELIMINATED" ? 38 : 31);
    drawOutlinedText(nickname, GAME_W / 2, 235, 24);
    drawOutlinedText("Eliminations: " + playerKills, GAME_W / 2, 280, 22);
    drawOutlinedText("Battle pass level " + (floor(totalXP / 200) + 1), GAME_W / 2, 315, 16);
    drawButton(180, 390, 240, 46, "Play Again", overRect(180, 390, 240, 46));
    drawButton(180, 450, 240, 46, "Back to Menu", overRect(180, 450, 240, 46));
};

var returnToMenu = function() {
    inMenu = true;
    screen = "home";
    keys = [];
};
var wallPreview = function() {
    var wx=px+(gameMouseX-GAME_W/2)/zoomFactor;
    var wy=py+(gameMouseY-GAME_H/2)/zoomFactor;
    var w=buildVertical?18:112;
    var h=buildVertical?112:18;
    return {x:round(wx/28)*28-w/2,y:round(wy/28)*28-h/2,w:w,h:h};
};
var canPlaceWall = function(w) {
    var cx=w.x+w.w/2;
    var cy=w.y+w.h/2;
    if (builtWalls.length>=100 || !inWorld(cx,cy,80) || dist(px,py,cx,cy)>230 || circleRect(px,py,38,w)) { return false; }
    for (var i=0;i<bots.length;i++) {
        if (circleRect(bots[i].x,bots[i].y,34,w)) { return false; }
    }
    for (var x=w.x;x<=w.x+w.w;x+=min(w.w,14)) {
        for (var y=w.y;y<=w.y+w.h;y+=min(w.h,14)) {
            if (botBlocked(x,y,8,false)) { return false; }
        }
    }
    return (buildStone?stoneCount:woodCount)>=10;
};
var placeWall = function() {
    var w=wallPreview();
    if (!canPlaceWall(w)) { promptMessage="Need 10 resources and clear ground within 230!"; promptTimer=80; return; }
    if (buildStone) { stoneCount-=10; } else { woodCount-=10; }
    w.stone=buildStone;
    w.hp=buildStone?120:65;
    builtWalls.push(w);collisionRevision++;
};
var drawBuiltWalls = function() {
    for (var i=0;i<builtWalls.length;i++) {
        var w=builtWalls[i];
        if (!nearView(w.x,w.y,150)) { continue; }
        stroke(35,43,47);
        strokeWeight(3);
        fill(w.stone?color(132,149,163):color(158,104,62));
        rect(w.x,w.y,w.w,w.h,3);
        stroke(w.stone?color(91,104,119):color(103,65,39));
        for (var n=14;n<max(w.w,w.h);n+=20) {
            if (w.w>w.h) { line(w.x+n,w.y,w.x+n,w.y+w.h); }
            else { line(w.x,w.y+n,w.x+w.w,w.y+n); }
        }
    }
    if (buildMode) {
        var ghost=wallPreview();
        var valid=canPlaceWall(ghost);
        stroke(valid?color(105,255,164):color(255,93,93));
        strokeWeight(2);
        fill(valid?color(105,255,164,70):color(255,93,93,70));
        rect(ghost.x,ghost.y,ghost.w,ghost.h,3);
    }
};
var drawPause = function() {
    background(20,28,39);
    drawOutlinedText("PAUSED",300,135,40);
    drawOutlinedText("P / ESC to resume",300,193,16);
    drawButton(180,245,240,48,"Resume",overRect(180,245,240,48));
    drawButton(180,315,240,48,"Restart match",overRect(180,315,240,48));
    drawButton(180,385,240,48,"Back to menu",overRect(180,385,240,48));
};

var runGame = function() {
    if (gameResult !== "") { drawEndScreen(); return; }
    matchFrames++;
    updateBotDrops();pumpZombies();pumpLandingKits();
    filterLoot();
    if (!botsMade) { makeBots(); }
    zoomFactor=inventory[activeSlot].name==="Sniper"?matchSettings.sniperZoom:1;
    var camX = (GAME_W / 2) - px * zoomFactor;
    var camY = (GAME_H / 2) - py * zoomFactor;
    if (hurtFlash > 0) { hurtFlash--; }
    updateStorm();

    updateSquad();
    updateLooseMotion();
    updateActions();
    if (shootCooldown > 0) { shootCooldown--; }
    if (muzzleFlashTimer > 0) { muzzleFlashTimer--; }
    if (recoil > 0) { recoil *= 0.65; }

    var moveX=0;
    var moveY=0;
    if (keys[87] || keys[38]) { moveY--; }
    if (keys[83] || keys[40]) { moveY++; }
    if (keys[65] || keys[37]) { moveX--; }
    if (keys[68] || keys[39]) { moveX++; }
    var moveLength=sqrt(moveX*moveX+moveY*moveY);
    var swimming=waterAt(px,py);
    playerSprintState.stamina=stamina;playerSprintState.sprintWait=sprintWait;playerSprintState.sprintLocked=sprintLocked;
    sprintTick(playerSprintState,keys[16] && moveLength>0,!playerDowned && !playerReviveTarget && !chatOpen && !requestChooserOpen && !swimming && !buildMode && reloadFrames===0 && useFrames===0);
    stamina=playerSprintState.stamina;sprintWait=playerSprintState.sprintWait;sprintLocked=playerSprintState.sprintLocked;sprinting=playerSprintState.sprinting;
    var beforeMoveX=px;
    var beforeMoveY=py;
    var playerBody={x:px,y:py};
    var swimSpeed=swimming?0.62:1;
    var carrySpeed=weaponMoveScale(inventory[activeSlot].name);
    var travel=playerSpeed*swimSpeed*carrySpeed*(playerDowned?0.22:sprinting?1.55:1);
    if (chatOpen || requestChooserOpen || playerReviveTarget) { travel=0; }
    moveBody(playerBody,(moveLength>0?moveX*travel/moveLength:0)+impulseVX,
        (moveLength>0?moveY*travel/moveLength:0)+impulseVY,bodySize/2);
    impulseVX*=0.87;impulseVY*=0.87;
    if (abs(impulseVX)<0.1) { impulseVX=0; }
    if (abs(impulseVY)<0.1) { impulseVY=0; }
    px=playerBody.x;py=playerBody.y;

    playerVX=px-beforeMoveX;
    playerVY=py-beforeMoveY;
    var movedDistance=dist(beforeMoveX,beforeMoveY,px,py);
    if (moveLength>0 && movedDistance>0.5 && movedDistance<10) {
        stepDistance+=movedDistance;
        if (stepDistance>26 && particles.length<210) {
            stepDistance=0;
            var dust=swimming?[137,218,239]:regionColors[zoneAt(px,py)];
            addParticles(px-moveX*18/moveLength,py-moveY*18/moveLength,
                dust[0],dust[1],dust[2],sprinting?3:1);
        }
    }
    camX=GAME_W/2-px*zoomFactor;
    camY=GAME_H/2-py*zoomFactor;
    var heldItem = inventory[activeSlot];
    var heldName = heldItem.name;
    if (heldName!=="Fists") { isPunching=false;punchProgress=0; }
    var heldRarity = heldItem.rarity;
    var isHoldingGun = (weaponStats[heldName] !== undefined);
    var heldStats = weaponStats[heldName];
    if (isHoldingGun) { loadClip(heldItem); }
    var wantsAction = !playerDowned && !playerReviveTarget && !chatOpen && !requestChooserOpen && !buildMode && reloadFrames===0 && useFrames===0 && (keys[32] || (mouseIsPressed && mouseButton!==RIGHT && dragSlot<0 && gameMouseY<GAME_H-80));
    if (wantsAction) {
        if (!isHoldingGun && heldName !== "Fists") {
            if (shootCooldown <= 0) { useSelectedItem(heldName); shootCooldown = 18; }
        } else if (isHoldingGun) {
            if (shootCooldown <= 0) {
                if (heldItem.clip > 0) {
                    heldItem.clip--;
                    shootCooldown = max(1, round(heldStats.cd * rarityCd[heldRarity]));
                    recoil = heldStats.kick;
                    muzzleFlashTimer = 3;

                    var worldMouseX = (gameMouseX - camX) / zoomFactor;
                    var worldMouseY = (gameMouseY - camY) / zoomFactor;
                    var angleAim = atan2(worldMouseY - py, worldMouseX - px);

                    var barrelX = px + cos(angleAim) * heldStats.muzzle;
                    var barrelY = py + sin(angleAim) * heldStats.muzzle;

                    noiseX = px;
                    noiseY = py;
                    noiseFrame = matchFrames;
                    var shotDmg = heldStats.dmg * rarityDmg[heldRarity];
                    var shotSpread = heldStats.spread * raritySpread[heldRarity];
                    var isRocket = (heldStats.rocket === true);

                    for (var pel = 0; pel < heldStats.pellets; pel++) {
                        var shotAngle = angleAim + random(-shotSpread, shotSpread);
                        bullets.push({
                            x: barrelX,
                            y: barrelY,
                            vx: cos(shotAngle) * heldStats.speed,
                            vy: sin(shotAngle) * heldStats.speed,
                            angle: shotAngle,
                            life: heldStats.heal ? 150 : heldStats.life,
                            dmg: isRocket ? 0 : shotDmg,
                            rocket: isRocket,
                            blast: heldStats.blast || 0,
                            blastDmg: shotDmg,
                            team: 0,
                            source: "player",
                            heal: heldStats.heal === true
                        });
                    }

                    addParticles(barrelX, barrelY, heldStats.heal ? 70 : 255, heldStats.heal ? 225 : 210, 90, 8);

                    var casingAngle = angleAim + 90 + random(-17, 17);
                    if (particles.length<220) {
                    particles.push({
                        x: px + cos(angleAim) * 18,
                        y: py + sin(angleAim) * 18,
                        vx: cos(casingAngle) * random(2, 4),
                        vy: sin(casingAngle) * random(2, 4),
                        size: 3,
                        r: 240, g: 190, b: 60,
                        life: 1.0, decay: 0.08
                    });
                    }
                } else {
                    startReload();
                    promptMessage=ammo[heldStats.ammo]>0?"Reloading...":"Out of "+ammoInfo[heldStats.ammo].label+" ammo!";
                    promptTimer = 40;
                    shootCooldown = 15;
                }
            }
        } else if (!isPunching) {
            isPunching = true;
            punchProgress = 0;
            hasHitTarget = false;
            activeHand = (activeHand === 0) ? 1 : 0;
        }
    }

    var leftOffset = 0;
    var rightOffset = 0;

    if (isPunching) {
        punchProgress+=PUNCH_STEP;
        var punchExtension = sin(punchProgress * 180) * 26;

        if (activeHand === 0) {
            leftOffset = punchExtension;
        } else {
            rightOffset = punchExtension;
        }

        if (punchProgress >= 1) {
            isPunching = false;
            punchProgress = 0;
        }
    }

    camX = (GAME_W / 2) - px * zoomFactor;
    camY = (GAME_H / 2) - py * zoomFactor;
    var worldMouseX = (gameMouseX - camX) / zoomFactor;
    var worldMouseY = (gameMouseY - camY) / zoomFactor;
    var angle = atan2(worldMouseY - py, worldMouseX - px);

    if (isPunching && punchProgress >= 0.3 && punchProgress <= 0.7 && !hasHitTarget && heldName==="Fists") {
        var activeOffset = (activeHand === 0) ? leftOffset : rightOffset;
        var activeHandY = (activeHand === 0) ? -20 : 20;
        var fistLocalX = 20 + activeOffset;

        var fistWorldX = px + cos(angle) * fistLocalX - sin(angle) * activeHandY;
        var fistWorldY = py + sin(angle) * fistLocalX + cos(angle) * activeHandY;

        var melee=solidRay(px,py,fistWorldX,fistWorldY,handSize/2);
        var meleeTime=melee?melee.t:2;
        var meleeVictim=null;
        for (var fighter=0;fighter<bots.length;fighter++) {
            var foe=bots[fighter];
            if (foe.team===0 || foe.hp<=0) { continue; }
            var contact=circleHitTime(px,py,fistWorldX,fistWorldY,foe.x,foe.y,bodySize/2+handSize/2);
            if (contact>=0 && contact<meleeTime) { meleeTime=contact;meleeVictim=foe;melee=null; }
        }
        if (melee) {
            damageSolid(melee.solid,melee.solid.solidType==="furniture"?4:1,"player");
            addParticles(melee.x,melee.y,186,151,92,6);
            hasHitTarget=true;
        } else if (meleeVictim) { damageBot(meleeVictim,4,true);hasHitTarget=true; }
    }

    updateBots();
    updateThrowables();
    resolveFighterCollisions();
    updateDroppedPickups();
    camX=GAME_W/2-px*zoomFactor;camY=GAME_H/2-py*zoomFactor;
    pushMatrix();
    translate(camX, camY);
    scale(zoomFactor);

    drawGround();

    drawHouses();
    drawBuiltWalls();

    for (var i = 0; i < viewObjects.trees.length; i++) {
        if (viewObjects.trees[i].hitTimer > 0) {
            viewObjects.trees[i].hitTimer--;
        }
        if (nearView(viewObjects.trees[i].x, viewObjects.trees[i].y, 130)) { drawTree(viewObjects.trees[i]); }
    }

    for (var j = 0; j < viewObjects.rocks.length; j++) {
        if (viewObjects.rocks[j].hitTimer > 0) {
            viewObjects.rocks[j].hitTimer--;
        }
        if (nearView(viewObjects.rocks[j].x, viewObjects.rocks[j].y, 100)) { drawRock(viewObjects.rocks[j]); }
    }

    for (var k = 0; k < viewObjects.crates.length; k++) {
        if (viewObjects.crates[k].hitTimer > 0) {
            viewObjects.crates[k].hitTimer--;
        }
        if (nearView(viewObjects.crates[k].x, viewObjects.crates[k].y, 70)) { drawCrate(viewObjects.crates[k]); }
    }

    for (var m = 0; m < viewObjects.ammoCrates.length; m++) {
        if (viewObjects.ammoCrates[m].hitTimer > 0) {
            viewObjects.ammoCrates[m].hitTimer--;
        }
        if (nearView(viewObjects.ammoCrates[m].x, viewObjects.ammoCrates[m].y, 70)) { drawAmmoCrate(viewObjects.ammoCrates[m]); }
    }

    drawChests();
    drawDroppedItems();
    drawThrownItems();
    updateAndDrawBullets();
    drawBots();
    for (var damageI=floatingNumbers.length-1;damageI>=0;damageI--) {
        var number=floatingNumbers[damageI];number.life--;number.y-=0.8;
        if (number.life<=0) { floatingNumbers.splice(damageI,1);continue; }
        fill(number.shield?color(80,213,255,number.life*6):color(255,240,178,number.life*6));
        gameTextAlign(CENTER,CENTER);gameTextSize(17);gameText(number.value,number.x,number.y);
    }

    updateAndDrawParticles();

    drawBlasts();
        var visual=playerVisual();
    if (playerReviveTarget) { angle=atan2(playerReviveTarget.y-py,playerReviveTarget.x-px); }
    drawFighter(px,py,angle,heldName,skinIndex,recoil,muzzleFlashTimer,leftOffset,rightOffset,false,visual);

    for (var bIdx = 0; bIdx < viewObjects.bushes.length; bIdx++) {
        var b = viewObjects.bushes[bIdx];
        var isPlayerInside = dist(px, py, b.x, b.y) < b.r;
        if (nearView(b.x,b.y,b.r+25)) { drawBush(b, isPlayerInside); }
    }

    drawRoofs(true);
    drawAirborneBots();
    drawStormRing();
    drawWaypoint();

    popMatrix();
    noStroke();
    var t = 210;
    fill(30, 36, 42, t);
    rect(15, 15, 370, 78, 10);

    fill(235, 160, 80);
    rect(28, 24, 12, 22, 2);
    fill(255, 255, 255);
    gameTextSize(15);
    gameTextAlign(LEFT, CENTER);
    gameText("Wood: " + woodCount, 48, 35);

    fill(140, 160, 180);
    ellipse(158, 35, 18, 18);
    fill(255, 255, 255);
    gameText("Stone: " + stoneCount, 174, 35);

    gameTextSize(13);
    for (var ai = 0; ai < ammoTypes.length; ai++) {
        var aInfo = ammoInfo[ammoTypes[ai]];
        var aX = 28 + ai * 85;
        var aActive = (isHoldingGun && heldStats.ammo === ammoTypes[ai]);

        if (aActive) {
            fill(255, 255, 255, 45);
            rect(aX - 8, 54, 82, 26, 6);
        }

        fill(aInfo.r, aInfo.g, aInfo.b);
        rect(aX, 60, 10, 14, 3);

        if (aActive) {
            fill(255, 235, 150);
        } else {
            fill(255, 255, 255);
        }
        gameText(aInfo.label + ": " + ammo[ammoTypes[ai]], aX + 15, 67);
    }

    noStroke();fill(27,39,47,195);rect(180,224,240,25,5);
    fill(231,239,231);gameTextAlign(CENTER,CENTER);gameTextSize(12);
    gameText(regionNames[zoneAt(px,py)]+(waterAt(px,py)?" - SWIMMING":""),300,236);
    if (buildMode) { drawOutlinedText("BUILD "+(buildStone?"STONE":"WOOD")+" | B: material  T: rotate  Q: exit",300,515,12); }
    else { drawOutlinedText("R: reload  T: request  P: pause  Q: build  C: squad chat  X: drop",300,515,12); }

    drawMinimap();
    drawCombatHUD();
    drawSquadPanel();
    drawActionHUD();
    drawExtraHUD();
    drawSquadChat(false);
    var slotWidth = 60;
    var startX = (GAME_W / 2) - ((inventory.length * slotWidth + (inventory.length - 1) * 8) / 2);
    for (var invIdx = 0; invIdx < inventory.length; invIdx++) {
        var slotX = startX + (invIdx * (slotWidth + 8));
        var slotY = GAME_H - 55;

        stroke(invIdx === dragSlot ? color(90, 220, 245) : invIdx === activeSlot ? color(255, 200, 50) : color(80, 90, 100));
        strokeWeight(invIdx === activeSlot ? 3 : 1.5);
        fill(30, 36, 42, 220);
        rect(slotX, slotY, slotWidth, 42, 8);

        if (inventory[invIdx].name !== "Fists") {
            var slotRGB = rarityRGB[inventory[invIdx].rarity];
            if (!weaponStats[inventory[invIdx].name]) { slotRGB = [80, 210, 195]; }
            noStroke();
            fill(slotRGB[0], slotRGB[1], slotRGB[2], 60);
            rect(slotX + 3, slotY + 3, slotWidth - 6, 36, 6);
            fill(slotRGB[0], slotRGB[1], slotRGB[2]);
            rect(slotX + 10, slotY + 35, slotWidth - 20, 4, 2);
        }

        noStroke();
        fill(255, 255, 255, 180);
        gameTextSize(11);
        gameTextAlign(LEFT, TOP);
        gameText("[" + (invIdx + 1) + "]", slotX + 4, slotY + 4);

        if (inventory[invIdx].name === "Glock") {
            drawGlockGraphic(slotX + (slotWidth / 2) + 2, slotY + 22, 0.85, 0);
        } else if (weaponStats[inventory[invIdx].name]) {
            drawGunCentered(inventory[invIdx].name, slotX + (slotWidth / 2), slotY + 22, weaponStats[inventory[invIdx].name].hs, 0);
        } else {
            fill(255, 255, 255);
            gameTextAlign(CENTER, CENTER);
            gameTextSize(12);
            drawSpecialIcon(inventory[invIdx].name,slotX+slotWidth/2,slotY+23,0.8);
            if (stackCount(inventory[invIdx])>1) {
                gameTextAlign(RIGHT,BOTTOM);gameTextSize(12);fill(255,234,169);
                gameText("x"+stackCount(inventory[invIdx]),slotX+slotWidth-4,slotY+39);
            }
        }
    }

    var activeItem = inventory[activeSlot];
    if (activeItem.name !== "Fists") {
        var labelRGB = weaponStats[activeItem.name] ? rarityRGB[activeItem.rarity] : [85, 235, 200];
        gameTextAlign(CENTER, CENTER);
        gameTextSize(12);
        fill(0, 0, 0, 180);
        gameText((weaponStats[activeItem.name] ? rarityNames[activeItem.rarity] + " " : "") + activeItem.name, (GAME_W / 2) + 1, GAME_H - 62);
        fill(labelRGB[0], labelRGB[1], labelRGB[2]);
        gameText((weaponStats[activeItem.name] ? rarityNames[activeItem.rarity] + " " : "") + activeItem.name, GAME_W / 2, GAME_H - 63);
    }

    if (dragSlot >= 0 && mouseIsPressed) {
        fill(255, 235, 110);
        gameTextAlign(CENTER, CENTER);
        gameTextSize(13);
        gameText("Move: " + inventory[dragSlot].name, gameMouseX, gameMouseY - 26);
    }

    if (promptTimer > 0) {
        promptTimer--;
        fill(30, 36, 42, min(220, promptTimer * 6));
        rect((GAME_W / 2) - 160, GAME_H - 105, 320, 34, 8);

        fill(255, 235, 150, min(255, promptTimer * 6));
        gameTextAlign(CENTER, CENTER);
        gameTextSize(14);
        gameText(promptMessage, GAME_W / 2, GAME_H - 88);
    }
};
var drawPlane = function(x, y, ang, sc, isShadow) {
    pushMatrix();
    translate(x, y);
    rotate(ang);
    scale(sc);

    if (isShadow) {
        noStroke();
        fill(0, 0, 0, 40);
    } else {
        stroke(42, 45, 38);
        strokeWeight(5);
        strokeJoin(ROUND);
    }
    if (!isShadow) {
        fill(205, 214, 224);
    }
    beginShape();
    vertex(-62, -6);
    vertex(-76, -38);
    vertex(-94, -38);
    vertex(-90, -6);
    vertex(-90, 6);
    vertex(-94, 38);
    vertex(-76, 38);
    vertex(-62, 6);
    endShape(CLOSE);
    if (!isShadow) {
        fill(225, 232, 240);
    }
    beginShape();
    vertex(20, -10);
    vertex(-5, -95);
    vertex(-35, -95);
    vertex(-25, -10);
    vertex(-25, 10);
    vertex(-35, 95);
    vertex(-5, 95);
    vertex(20, 10);
    endShape(CLOSE);
    if (!isShadow) {
        fill(245, 247, 250);
    }
    ellipse(-5, 0, 175, 36);

    if (!isShadow) {
        noStroke();
        fill(225, 50, 80);
        rect(-45, -6, 60, 12);
        stroke(42, 45, 38);
        strokeWeight(4);
        fill(52, 65, 82);
        ellipse(0, -45, 34, 14);
        ellipse(0, 45, 34, 14);
        fill(224, 233, 239);
        ellipse(48, 0, 30, 20);
    }

    popMatrix();
};

var drawSkydiver = function(x,y,sc,chute,skin,zombie) {
    pushMatrix();
    translate(x, y);
    scale(sc);

    if (chute) {
        var canopyY = -62;

        stroke(42, 45, 38);
        strokeWeight(3);
        line(-38, canopyY + 10, -8, -10);
        line(38, canopyY + 10, 8, -10);
        line(0, canopyY + 20, 0, -14);

        strokeWeight(5);
        fill(245, 247, 250);
        ellipse(0, canopyY, 100, 64);

        noStroke();
        fill(225, 50, 80);
        for (var w = 0; w < 3; w++) {
            var wa = w * 120;
            triangle(0, canopyY, cos(wa) * 50, canopyY + sin(wa) * 32, cos(wa + 60) * 50, canopyY + sin(wa + 60) * 32);
        }

        stroke(42, 45, 38);
        strokeWeight(5);
        noFill();
        ellipse(0, canopyY, 100, 64);
    }

    stroke(42, 45, 38);
    strokeWeight(4);
    var rgb=zombie?[105,183,89]:skinRGB[skin===undefined?skinIndex:skin];
    fill(rgb[0],rgb[1],rgb[2]);
    ellipse(0, 0, bodySize, bodySize);

    if (chute) {
        ellipse(-24, -26, handSize, handSize);
        ellipse(24, -26, handSize, handSize);
    } else {
        ellipse(-38, -6, handSize, handSize);
        ellipse(38, -6, handSize, handSize);
    }

    popMatrix();
};

var updateDrop = function() {
    if (phase === "plane") {
        fx = planeX;
        fy = planeY;

        if (jumpRequested || planeTravel >= planeMax) {
            phase = "fall";
            fallTimer = 0;
            fvx = cos(planeAngle) * planeSpeed;
            fvy = sin(planeAngle) * planeSpeed;
            jumpRequested = false;
        }
    } else if (phase === "fall") {
        var steer = 3.5;
        if (fallTimer < chuteTime) {
            steer = 6;
        }

        var tx = 0;
        var ty = 0;
        if (keys[87] || keys[119] || keys[38] || keys[UP]) {
            ty -= steer;
        }
        if (keys[83] || keys[115] || keys[40] || keys[DOWN]) {
            ty += steer;
        }
        if (keys[65] || keys[97] || keys[37] || keys[LEFT]) {
            tx -= steer;
        }
        if (keys[68] || keys[100] || keys[39] || keys[RIGHT]) {
            tx += steer;
        }

        var airLength=sqrt(tx*tx+ty*ty);
        if (airLength>steer) { tx*=steer/airLength;ty*=steer/airLength; }
        fvx += (tx - fvx) * 0.08;
        fvy += (ty - fvy) * 0.08;
        fx += fvx;
        fy += fvy;
        fallTimer++;
        if (keys[32]) { fallTimer++; } // SPACE: dive faster

        if (fallTimer >= fallTotal) {
            fx = constrain(fx,-WORLD_HALF+80,WORLD_HALF-80);
            fy = constrain(fy,-WORLD_HALF+80,WORLD_HALF-80);
            var landing=findFreeSpot(fx,fy,bodySize/2+2);
            if (landing) { fx=landing.x;fy=landing.y; }
            phase = "ground";
            keys[32]=false; // avoid a shot on landing
            // drop
            promptMessage = "Landed! Find a weapon!";
            promptTimer = 100;
            addParticles(fx, fy, 235, 235, 235, 14);
        }
    }

    px = fx;
    py = fy;
};

var drawDrop = function() {
    var camX = (GAME_W / 2) - fx;
    var camY = (GAME_H / 2) - fy;

    pushMatrix();
    translate(camX, camY);

    drawGround();

    drawHouses();

    for (var i = 0; i < viewObjects.trees.length; i++) {
        if (nearView(viewObjects.trees[i].x, viewObjects.trees[i].y, 130)) { drawTree(viewObjects.trees[i]); }
    }

    for (var j = 0; j < viewObjects.rocks.length; j++) {
        if (nearView(viewObjects.rocks[j].x, viewObjects.rocks[j].y, 100)) { drawRock(viewObjects.rocks[j]); }
    }

    for (var k = 0; k < viewObjects.crates.length; k++) {
        if (nearView(viewObjects.crates[k].x, viewObjects.crates[k].y, 70)) { drawCrate(viewObjects.crates[k]); }
    }

    for (var m = 0; m < viewObjects.ammoCrates.length; m++) {
        if (nearView(viewObjects.ammoCrates[m].x, viewObjects.ammoCrates[m].y, 70)) { drawAmmoCrate(viewObjects.ammoCrates[m]); }
    }

    drawChests();
    for (var n = 0; n < viewObjects.bushes.length; n++) {
        if (nearView(viewObjects.bushes[n].x,viewObjects.bushes[n].y,viewObjects.bushes[n].r+25)) {
            drawBush(viewObjects.bushes[n], false);
        }
    }

    drawRoofs(false);
    updateAndDrawBullets();drawBots();drawThrownItems();updateAndDrawParticles();drawBlasts();drawAirborneBots();
    if (phase === "plane") {
        drawPlane(planeX + 45, planeY + 55, planeAngle, 0.9, true);
        drawPlane(planeX, planeY, planeAngle, 0.9, false);
    } else {
        var t = fallTimer / fallTotal;
        var sc = 1 + (1 - t) * 0.6;
        var off = 45 * (1 - t);

        noStroke();
        fill(0, 0, 0, 40);
        ellipse(fx + off, fy + off, bodySize * 1.1 * sc, bodySize * 1.1 * sc);

        drawSkydiver(fx, fy, sc, fallTimer >= chuteTime);
    }

    popMatrix();

    drawMinimap();

    var aboard=0,gliding=0,landed=0;
    for (var dropI=0;dropI<bots.length;dropI++) {
        if (bots[dropI].dropState==="plane") { aboard++; }
        else if (bots[dropI].dropState==="fall") { gliding++; }
        else if (groundedBot(bots[dropI])) { landed++; }
    }
    fill(26,39,46,210);noStroke();rect(125,GAME_H-104,350,23,5);
    fill(192,230,224);gameTextAlign(CENTER,CENTER);gameTextSize(12);
    gameText("ONBOARD "+aboard+"   GLIDING "+gliding+"   LANDED "+landed,300,GAME_H-92);
    var dropMessage = "Press SPACE to jump!";

    if (phase === "fall") {
        dropMessage = "WASD to steer";
    }

    noStroke();
    fill(30, 36, 42, 220);
    rect((GAME_W / 2) - 160, GAME_H - 70, 320, 34, 8);

    fill(255, 235, 150);
    gameTextAlign(CENTER, CENTER);
    gameTextSize(14);
    gameText(dropMessage, GAME_W / 2, GAME_H - 53);
};
gameMousePressed = function() {
    if (worldLoading || !botsMade) { return; }
    if (requestChooserOpen) {
        var pick=requestChooserAt(gameMouseX,gameMouseY);
        if (pick>=0) { chooseRequestItem(pick); }
        else if (!overRect(130,138,340,220)) { closeRequestChooser(); }
        return;
    }
    if (chatOpen) {
        for (var choice=0;choice<11;choice++) {
            if (overRect(100,132+choice*34,400,30)) { issueCommand(choice,chatAimX,chatAimY);return; }
        }
        if (!overRect(80,74,440,464)) { chatOpen=false; }
        return;
    }
    if (playerDowned && gameResult==="") { return; }
    if (paused) {
        if (overRect(180,245,240,48)) { paused=false; keys=[]; }
        else if (overRect(180,315,240,48)) { startGame(); }
        else if (overRect(180,385,240,48)) { returnToMenu(); }
        return;
    }
    if (buildMode && phase === "ground" && gameResult === "") { placeWall(); return; }
    if (gameResult !== "") {
        if (overRect(180, 390, 240, 46)) { startGame(); }
        else if (overRect(180, 450, 240, 46)) { returnToMenu(); }
        return;
    }
    if (phase === "ground") {
        var slot = hotbarSlotAt(gameMouseX, gameMouseY);
        if (slot >= 0) { dragSlot = slot; activeSlot = slot; }
    }
};
gameMouseReleased = function() {
    if (paused) { dragSlot=-1; return; }
    if (dragSlot < 0 || gameResult !== "") { return; }
    var dropTo = hotbarSlotAt(gameMouseX, gameMouseY);
    if (dropTo >= 0 && dropTo !== dragSlot) {
        var temp = inventory[dragSlot];
        inventory[dragSlot] = inventory[dropTo];
        inventory[dropTo] = temp;
        activeSlot = dropTo;
    } else if (dropTo < 0 && gameMouseY < GAME_H - 95) {
        dropSelectedItem();
    }
    dragSlot = -1;
};

gameDraw = function() {
    if (!spritesReady) { pumpSpriteCache();drawLoading("Caching original artwork",spriteCursor/max(1,spriteJobs.length));return; }
    if (worldLoading) {
        pumpWorld();
        var progress=worldStage<worldTasks.length?generationDone/max(1,generationTotal)*0.5:
            worldIndexLoading?0.5+indexDone/max(1,indexTotal)*0.35:worldLoading?0.85+repairCursor/max(1,repairItems.length)*0.15:1;
        drawLoading(loadPhase,progress);return;
    }
    if (!botsMade) {
        if (!botSpawnState) { makeBots(); }
        pumpBots();drawLoading("Deploying squads",botSpawnState?botSpawnState.n/botSpawnState.total:1);return;
    }
    if (gameResult!=="") { chatOpen=false;requestChooserOpen=false; }
    if (paused) { drawPause(); return; }
    advanceFlight();
    if (phase === "ground") {
        runGame();
    } else {
        matchFrames++;
        updateDrop();updateBotDrops();pumpLandingKits();updateStorm();updateSquad();updateLooseMotion();
        updateBots();updateThrowables();resolveFighterCollisions();drawDrop();
    }
    if (chatOpen) { drawSquadChat(true); }
    if (requestChooserOpen) { drawRequestChooser(); }
};

}; // Game
var menuKeyPressed = function() {
    if (!editingName) { return; }
    if (keyCode===13 || keyCode===27) {
        if (nickname.replace(/ /g,"").length===0) { nickname="Player"; }
        editingName=false;
        return;
    }
    if (keyCode===8 || keyCode===46) {
        nickname=nickname.substring(0,max(0,nickname.length-1));
        return;
    }
    if (nickname.length>=13) { return; }
    var typed="";
    if (keyCode>=65 && keyCode<=90) {
        typed=String.fromCharCode(keyCode+(menuKeys[16]?0:32));
    } else if (keyCode>=48 && keyCode<=57 && !menuKeys[16]) {
        typed=String.fromCharCode(keyCode);
    } else if (keyCode>=96 && keyCode<=105) {
        typed=String.fromCharCode(keyCode-48);
    } else if (keyCode===32) { typed=" "; }
    else if (keyCode===189 || keyCode===173 || keyCode===109) { typed=menuKeys[16]?"_":"-"; }
    nickname+=typed;
};

var menuMousePressed = function() {
    if (screen === "settings") {
        if (overRect(backX,backY,backW,backH)) { screen="home"; }
        for (var setting=0;setting<10;setting++) {
            if (overRect(250,91+setting*37,285,30)) {
                if (setting===0) { matchSettings.weaponSet=(matchSettings.weaponSet+1)%5; }
                if (setting===1) { matchSettings.health=matchSettings.health===200?50:matchSettings.health===50?100:200; }
                if (setting===2) { matchSettings.ammoScale=matchSettings.ammoScale===3?1:matchSettings.ammoScale+1; }
                if (setting===3) { matchSettings.sniperZoom=matchSettings.sniperZoom===0.66?0.5:matchSettings.sniperZoom===0.5?0.8:0.66; }
                if (setting===4) { matchSettings.difficulty=(matchSettings.difficulty+1)%3; }
                if (setting===5) {
                    var counts=[20,42,60,90,120];
                    for (var countI=0;countI<counts.length;countI++) {
                        if (counts[countI]===matchSettings.enemyCount) { matchSettings.enemyCount=counts[(countI+1)%counts.length];break; }
                    }
                }
                if (setting===6) {
                    var healths=[50,70,100,150];
                    for (var healthI=0;healthI<healths.length;healthI++) {
                        if (healths[healthI]===matchSettings.botHealth) { matchSettings.botHealth=healths[(healthI+1)%healths.length];break; }
                    }
                }
                if (setting===7) {
                    var zombies=[25,40,60,100];
                    for (var zombieI=0;zombieI<zombies.length;zombieI++) {
                        if (zombies[zombieI]===matchSettings.zombieHealth) { matchSettings.zombieHealth=zombies[(zombieI+1)%zombies.length];break; }
                    }
                }
                if (setting===8) { matchSettings.pixelText=!matchSettings.pixelText; }
                if (setting===9) { matchSettings.showEnemyMap=!matchSettings.showEnemyMap; }
            }
        }
        return;
    }
    if (screen==="home" && overRect(413,324,175,39)) {
        editingName=false;selectedMode="Blitz";startGame();return;
    }
    if (screen === "home" && overRect(413,548,175,38)) { editingName=false; screen="settings"; return; }
    if (screen === "home" && overRect(12,548,175,38)) {
        editingName=false; zombieMode=false; selectedMode="50v50"; startGame(); return;
    }
    if (screen === "howto") {
        if (overRect(backX, backY, backW, backH)) { screen = "home"; }
        return;
    }
    if (overRect(12, 11, 178, 43)) {
        editingName = true;
        if (nickname === "Player") { nickname = ""; }
        return;
    }
    editingName = false;
    if (overRect(402, 11, 35, 43)) {
        skinIndex = (skinIndex + skinNames.length - 1) % skinNames.length;
        if (totalXP < skinXP[skinIndex]) { skinIndex = 0; }
        return;
    }
    if (overRect(558, 11, 35, 43)) {
        var nextSkin = (skinIndex + 1) % skinNames.length;
        if (totalXP >= skinXP[nextSkin]) { skinIndex = nextSkin; }
        return;
    }
    if (overRect(195, 324, 210, 39)) { zombieMode = !zombieMode; return; }
    if (overRect(howX, howY, howW, howH)) {
        screen = "howto";
        return;
    }
    var clicked = "";
    for (var ci = 0; ci < modeCards.length; ci++) {
        if (cardHover(modeCards[ci])) { clicked = modeCards[ci].mode; }
    }
    if (clicked !== "") {
        selectedMode = clicked;
        inMenu = false;
        cursor(ARROW);
        startGame();
    }
};


var refreshMouse = function() {
    gameMouseX = mouseX * GAME_W / width;
    gameMouseY = mouseY * GAME_H / height;
};
draw = function() {
    refreshMouse();
    pushMatrix();
    scale(width / GAME_W, height / GAME_H);
    if (inMenu) { drawMenu(); }
    else { gameDraw(); }
    popMatrix();
};
keyPressed = function() {
    refreshMouse();
    menuKeys[keyCode]=true;
    if (inMenu) { menuKeyPressed(); }
    else { gameKeyPressed(); }
};
keyReleased = function() {
    menuKeys[keyCode]=false;
    if (!inMenu) { gameKeyReleased(); }
};
mousePressed = function() {
    refreshMouse();
    if (inMenu) { menuMousePressed(); }
    else { gameMousePressed(); }
};
mouseReleased = function() {
    refreshMouse();
    if (!inMenu) { gameMouseReleased(); }
};
