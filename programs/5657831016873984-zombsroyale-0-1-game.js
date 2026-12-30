// Thanks to 1001programmer1001 for his tremendous help in giving me feedback and making the top UI transparent when the mouse is over it
// This is a beta for ZR. tell me what you like and what you don't the ui is a little funky ngl tho
// sub: https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
// 10 votes in 2 hours, not bad
// 3:47 Pm 10/11/26 THIS IS THE FIRST TIME I WAS TOP OF THE HL!!!!!! WOWOOWOWOWOWOWOOWOWOWe

// The top ui is made by AI btw, its just a placeholder for now.
/**Should I add online multiplayer to this game? I figured out how to do it on KA. 

Things to Add:
maybe when the plane is flying, make it go slower so that you can see where you're jumping out?
Cool game, but my sqaud is a bunch of dunces; they won't listen to my commands. :P
Also, I can't type my name in.
also pls add either easy mode or speed/sprint
Great demo, but the mix of pixel and non pixel is weird
i would pick one or the other and stick with it
Also, could you add more bots? You could add a function in the settings too regulate that.
The zombie have to much hp like bots also make guns do more damage or make bots less HP
**/
var startGame;
var matchSettings = {weaponSet:0, health:100, ammoScale:1, sniperZoom:0.66};
var consumableData = {
    "Medkit":{heal:45,shield:0,time:150,cap:1},
    "Bandage":{heal:15,shield:0,time:90,cap:0.75},
    "Shield Potion":{heal:0,shield:40,time:90,cap:100},
    "Small Shield":{heal:0,shield:25,time:75,cap:50},
    "Big Shield":{heal:0,shield:100,time:180,cap:100}
};
var weaponSetNames = ["ALL WEAPONS", "PISTOLS", "SNIPERS", "ROCKETS", "FISTS ONLY"];
var weaponPools = [[], ["Glock"], ["Sniper"], ["Rocket Launcher"], []];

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

frameRate(60);

var drawSpecialIcon = function(name, x, y, sc) {
    pushMatrix();
    translate(x,y);
    scale(sc);
    stroke(27,38,49);
    strokeWeight(2);
    if (name === "Medkit" || name==="Bandage") {
        fill(230,237,235);
        rect(-16,-11,32,23,4);
        noFill();
        rect(-7,-16,14,5,2);
        noStroke();
        fill(237,67,76);
        rect(-3,-7,6,15);
        rect(-8,-2,16,5);
    } else if (name === "Shield Potion" || name==="Small Shield" || name==="Big Shield") {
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

var controlKeys = ["WASD", "Mouse/SPACE/R", "E", "1 - 6", "Drag", "Q / B / T", "G / H", "Z", "C / P / X"];
var controlInfo = [
    "Move / steer in air",
    "Fire / use item / R: reload",
    "Pickup, open doors, crates",
    "Select inventory slot",
    "Reorder hotbar / drop outside",
    "Build / material / rotate",
    "Quick grenade / quick heal",
    "Hold to zoom out with sniper",
    "Orders / pause / drop (SPACE: jump)"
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

    var backHover = overRect(backX, backY, backW, backH);
    drawButton(backX, backY, backW, backH, "Back", backHover);

    cursor(backHover ? HAND : ARROW);
};

var drawSettings = function() {
    background(20,28,39);
    drawOutlinedText("MATCH SETTINGS",300,65,29);
    var labels = ["Loadout", "Max health", "Ammo drops", "Sniper zoom"];
    var values = [weaponSetNames[matchSettings.weaponSet], ""+matchSettings.health,
        ""+matchSettings.ammoScale+"x", round(matchSettings.sniperZoom*100)+"%"];
    for (var i=0;i<4;i++) {
        var y=130+i*78;
        fill(219,230,241);
        gameTextAlign(LEFT,CENTER);
        gameTextSize(16);
        gameText(labels[i],65,y+23);
        drawButton(250,y,285,48,values[i]+"  >",overRect(250,y,285,48));
    }
    drawOutlinedText("Changes apply to the next match",300,465,14);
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
    "Glock": { ammo: "small", weight: 12, dmg: 2, cd: 9, speed: 22, spread: 0.8, life: 40, pellets: 1, kick: 7, muzzle: 44, gs: 1.1, hs: 0.85 },
    "SMG": { ammo: "small", weight: 10, dmg: 1.5, cd: 4, speed: 24, spread: 1.5, life: 36, pellets: 1, kick: 4, muzzle: 54, h1x: 16, h2x: 38, h2y: 0, gs: 0.22, hs: 0.19, cx: -7, cy: 12 },
    "P90": { ammo: "small", weight: 8, dmg: 1.5, cd: 3, speed: 24, spread: 1.8, life: 34, pellets: 1, kick: 3, muzzle: 54, h1x: 14, h2x: 36, h2y: 0, gs: 0.24, hs: 0.21, cx: 5, cy: -4 },
    "Sniper": { ammo: "large", weight: 5, dmg: 8, cd: 45, speed: 40, spread: 0, life: 60, pellets: 1, kick: 12, muzzle: 80, h1x: 18, h2x: 54, h2y: 2, gs: 0.15, hs: 0.12, cx: 79, cy: 6 },
    "Tommy Gun": { ammo: "medium", weight: 8, dmg: 2, cd: 5, speed: 21, spread: 2, life: 38, pellets: 1, kick: 5, muzzle: 64, h1x: 18, h2x: 42, h2y: 2, gs: 0.21, hs: 0.17, cx: 8, cy: 25 },
    "Blaster": { ammo: "shell", weight: 6, dmg: 1, cd: 30, speed: 18, spread: 5, life: 22, pellets: 6, kick: 9, muzzle: 58, h1x: 12, h2x: 40, h2y: 2, gs: 0.26, hs: 0.24, cx: 8, cy: 15 },
    "Rifle": { ammo: "medium", weight: 8, dmg: 3, cd: 7, speed: 28, spread: 0.6, life: 55, pellets: 1, kick: 5, muzzle: 70, h1x: 20, h2x: 46, h2y: 2, gs: 0.2, hs: 0.17, cx: 17, cy: 16 },
    "Pump Shotgun": { ammo: "shell", weight: 8, dmg: 1.5, cd: 40, speed: 20, spread: 6, life: 24, pellets: 8, kick: 11, muzzle: 73, h1x: 18, h2x: 52, h2y: 2, gs: 0.2, hs: 0.18, cx: 8, cy: 9 },
    "Rocket Launcher": { ammo: "large", weight: 3, dmg: 10, cd: 80, speed: 12, spread: 0, life: 90, pellets: 1, kick: 14, muzzle: 64, h1x: 16, h2x: 38, h2y: 0, gs: 0.22, hs: 0.17, cx: 8, cy: 4, rocket: true, blast: 95 },
    "Healing Gun": { ammo: "medium", weight: 4, dmg: 5, cd: 15, speed: 18, spread: 0, life: 36, pellets: 1, kick: 2, muzzle: 60, h1x: 16, h2x: 38, h2y: 0, gs: 0.22, hs: 0.18, cx: 8, cy: 4, heal: true }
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
    var orderNames = ["FOLLOW", "HOLD", "RALLY", "ATTACK"];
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
var WORLD_HALF = 16000;
var WORLD_SIZE = WORLD_HALF * 2;
var GRID_CELL = 320;
var worldCells = {};
var worldCollisionDirty = true;
var stormX = 0;
var stormY = 0;
var stormDelay=1800;
var stormStart=23000;
var stormShrink=1.35;
var compounds=[];
var mapBarriers=[];
var bridges=[];
var lakes=[{x:-10500,y:10500,r:1100},{x:10300,y:-10500,r:900}];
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
var stormRadius = 23000;
var zombieWave = 1;
var zombieIntermission = 0;

var promptMessage = "";
var promptTimer = 0;

var particles = [];
var blasts = [];
var phase = "plane";
var jumpRequested = false;
var mapCX = 0;
var mapCY = 0;
var planeAngle = random(0, 360);
var planeSpeed = 70;
var planeTravel = 0;
var planeMax = 30000;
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
                droppedItems.splice(i,1);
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
dropCrateLoot = function(x, y) {
    var lootName = randomWeaponName();
    var lootAmmo = weaponStats[lootName].ammo;
    droppedItems.push({ x: x - 14, y: y, type: "wood", amount: 10 });
    droppedItems.push({ x: x + 14, y: y, type: "weapon", name: lootName, rarity: randomRarity() });
    droppedItems.push({ x: x, y: y + 24, type: "ammo", ammoType: lootAmmo, amount: ammoInfo[lootAmmo].amount });
    if (random(1) < 0.65) {
        var otherLoot = ["Medkit","Bandage","Small Shield","Big Shield","Grenade","Impulse"][floor(random(6))];
        droppedItems.push({ x: x + 24, y: y - 23, type: "special", name: otherLoot, rarity: 0 });
    }
};
dropAmmoLoot = function(x, y) {
    var typeA = randomAmmoType();
    var typeB = randomAmmoType();
    droppedItems.push({ x: x - 14, y: y, type: "ammo", ammoType: typeA, amount: ammoInfo[typeA].amount });
    droppedItems.push({ x: x + 14, y: y, type: "ammo", ammoType: typeB, amount: ammoInfo[typeB].amount });
    if (random(1) < 0.4) {
        droppedItems.push({ x: x, y: y - 23, type: "special", name: random(1) < 0.5 ? "Medkit" : "Grenade", rarity: 0 });
    }
};

addParticles = function(x, y, r, g, b, count) {
    for (var p = 0; p < count; p++) {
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
        hs.door = { x: hs.x + 175, y: hs.y + hs.h - hs.t, w: 100, h: hs.t };
        hs.walls = [
            { x: hs.x, y: hs.y, w: hs.w, h: hs.t },
            { x: hs.x, y: hs.y, w: hs.t, h: hs.h },
            { x: hs.x + hs.w - hs.t, y: hs.y, w: hs.t, h: hs.h },
            { x: hs.x, y: hs.y + hs.h - hs.t, w: 175, h: hs.t },
            { x: hs.x + 275, y: hs.y + hs.h - hs.t, w: hs.w - 275, h: hs.t }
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
    for (var hI = 0; hI < houses.length; hI++) {
        var hsC = houses[hI];
        for (var wI = 0; wI < hsC.walls.length; wI++) {
            pushOutOfRect(hsC.walls[wI]);
        }
        if (!hsC.open) {
            pushOutOfRect(hsC.door);
        }
    }
};

bulletHitsHouse = function(b) {
    var cell=getWorldCell(b.x,b.y);
    if (cell) {
        for (var fi=0;fi<cell.barriers.length;fi++) {
            var fence=cell.barriers[fi];
            if (segmentRect(b.x-b.vx,b.y-b.vy,b.x,b.y,fence.x,fence.y,fence.w,fence.h)) { return true; }
        }
    }
    for (var hB = 0; hB < houses.length; hB++) {
        var hsB = houses[hB];
        for (var sT = 0; sT < 4; sT++) {
            var sx = b.x - b.vx * sT * 0.25;
            var sy = b.y - b.vy * sT * 0.25;

            for (var wB = 0; wB < hsB.walls.length; wB++) {
                if (pointInRect(sx, sy, hsB.walls[wB])) {
                    return true;
                }
            }
            if (!hsB.open && pointInRect(sx, sy, hsB.door)) {
                return true;
            }
        }
    }
    return false;
};
nearView = function(x, y, pad) {
    var reachX = GAME_W * 0.5 / zoomFactor + pad;
    var reachY = GAME_H * 0.5 / zoomFactor + pad;
    return abs(x - px) <= reachX && abs(y - py) <= reachY;
};
inWorld = function(x, y, margin) {
    return x >= -WORLD_HALF + margin && x <= WORLD_HALF - margin &&
           y >= -WORLD_HALF + margin && y <= WORLD_HALF - margin;
};
outsideHouses = function(x, y, padding) {
    for (var i = 0; i < houses.length; i++) {
        var h = houses[i];
        if (x > h.x - padding && x < h.x + h.w + padding &&
            y > h.y - padding && y < h.y + h.h + padding) { return false; }
    }
    return true;
};
zoneAt = function(x,y) {
    var column=x<-5300?0:x>5300?2:1;
    var row=y<-5300?0:y>5300?2:1;
    return row*3+column;
};
riverAt = function(x) { return 1200*sin(x*0.012)+450*sin(x*0.031); };
branchAt = function(y) { return 3400+900*sin(y*0.013)+300*sin(y*0.035); };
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
mapPositionClear = function(x,y,pad) {
    if (!inWorld(x,y,pad) || waterAt(x,y) || !outsideHouses(x,y,pad)) { return false; }
    for (var i=0;i<mapBarriers.length;i++) {
        var wall=mapBarriers[i];
        if (x>wall.x-pad && x<wall.x+wall.w+pad && y>wall.y-pad && y<wall.y+wall.h+pad) { return false; }
    }
    return true;
};
worldPosition = function(padding) {
    var x = 0;
    var y = 0;
    for (var tries = 0; tries < 65; tries++) {
        x = random(-WORLD_HALF + 140, WORLD_HALF - 140);
        y = random(-WORLD_HALF + 140, WORLD_HALF - 140);
        if (mapPositionClear(x,y,padding)) { return {x:x,y:y}; }
    }
    return {x:x,y:y};
};
addMapHouse = function(x,y,style) {
    var sizes=[[250,230],[430,350],[700,460],[550,390],[620,480],[330,290]];
    var dims=sizes[style];
    if (!inWorld(x,y,max(dims[0],dims[1])/2+40)) { return; }
    for (var checkX=x-dims[0]/2;checkX<=x+dims[0]/2;checkX+=dims[0]/4) {
        for (var checkY=y-dims[1]/2;checkY<=y+dims[1]/2;checkY+=dims[1]/4) {
            if (waterAt(checkX,checkY)) { return; }
        }
    }
    for (var other=0;other<houses.length;other++) {
        var h=houses[other];
        if (x-dims[0]/2<h.x+h.w+80 && x+dims[0]/2>h.x-80 && y-dims[1]/2<h.y+h.h+80 && y+dims[1]/2>h.y-80) { return; }
    }
    var house={kind:style===0||style===5?"small":"big",style:style,x:x-dims[0]/2,y:y-dims[1]/2,
        w:dims[0],h:dims[1],t:18,open:false,roofA:255,walls:[],door:{},windows:[]};
    houses.push(house);
    buildHouse(house);
    buildWindows(house);
    if (style===1 || style===3 || style===4) {
        var mx=house.x+house.w*0.53;
        house.walls.push({x:mx,y:house.y+18,w:14,h:house.h*0.32});
        house.walls.push({x:mx,y:house.y+house.h*0.32+128,w:14,h:house.h*0.68-146});
    }
    var lx=house.x+60;
    var ly=house.y+65;
    droppedItems.push({x:lx,y:ly,type:"weapon",name:randomWeaponName(),rarity:randomRarity()});
    droppedItems.push({x:lx+45,y:ly,type:"ammo",ammoType:randomAmmoType(),amount:40});
    droppedItems.push({x:house.x+house.w-70,y:house.y+house.h-75,type:"special",name:style===4?"Medkit":"Shield Potion",rarity:0});
    if (style>=2) { treasureChests.push({x:house.x+house.w-85,y:house.y+80,opened:false}); }
};
populateMassiveWorld = function() {
    houses=[];trees=[];rocks=[];bushes=[];crates=[];ammoCrates=[];droppedItems=[];treasureChests=[];
    for (var bx=-14000;bx<=14000;bx+=2800) {
        bridges.push({x:bx-110,y:riverAt(bx)-430,w:220,h:860});
    }
    for (var by=-14000;by<=14000;by+=3500) {
        bridges.push({x:branchAt(by)-340,y:by-115,w:680,h:230});
    }
    for (var row=0;row<5;row++) {
        for (var column=0;column<5;column++) {
            var cx=-12200+column*6100;
            var cy=-12200+row*6100;
            if (abs(cy-riverAt(cx))<2000) { cy+=2300; }
            if (abs(cx-branchAt(cy))<2400) { cx-=2300; }
            var zone=zoneAt(cx,cy);
            var label=regionNames[zone]+" "+(row*5+column+1);
            var town={x:cx,y:cy,r:1850,zone:zone,label:label};
            compounds.push(town);
            var count=zone===4?9:zone===5?7:6;
            for (var h=0;h<count;h++) {
                var hx=cx+(h%3-1)*950;
                var hy=cy+(floor(h/3)-1)*950;
                if (waterAt(hx,hy)) { continue; }
                var style=zone===0?5:zone===3?0:zone===5?2:zone===4?(h%2===0?3:4):h%6;
                addMapHouse(hx,hy,style);
            }
            var edge=1850;
            var gate=180;
            mapBarriers.push({x:cx-edge,y:cy-edge,w:edge-gate,h:22});
            mapBarriers.push({x:cx+gate,y:cy-edge,w:edge-gate,h:22});
            mapBarriers.push({x:cx-edge,y:cy+edge,w:edge-gate,h:22});
            mapBarriers.push({x:cx+gate,y:cy+edge,w:edge-gate,h:22});
            mapBarriers.push({x:cx-edge,y:cy-edge,w:22,h:edge-gate});
            mapBarriers.push({x:cx-edge,y:cy+gate,w:22,h:edge-gate});
            mapBarriers.push({x:cx+edge,y:cy-edge,w:22,h:edge-gate});
            mapBarriers.push({x:cx+edge,y:cy+gate,w:22,h:edge-gate});
            for (var supply=0;supply<8;supply++) {
                var sx=cx-1400+(supply%4)*900;
                var sy=cy+(supply<4?-480:480);
                if (!waterAt(sx,sy)) {
                    crates.push({x:sx,y:sy,s:64,health:5,maxHealth:5,hitTimer:0});
                    ammoCrates.push({x:sx+95,y:sy,s:56,health:5,maxHealth:5,hitTimer:0});
                }
            }
        }
    }
    for (var lone=0;lone<100;lone++) {
        var hp=worldPosition(800);
        addMapHouse(hp.x,hp.y,lone%6);
    }
    for (var i=0;i<1550;i++) {
        var a=worldPosition(110);
        var biome=zoneAt(a.x,a.y);
        if (biome===2 && i%3!==0) { continue; }
        trees.push({x:a.x,y:a.y,r:random(54,88),kind:regionTreeKinds[biome],health:8,maxHealth:8,hitTimer:0});
    }
    for (var j=0;j<680;j++) {
        var b=worldPosition(90);
        rocks.push({x:b.x,y:b.y,r:random(40,62),health:10,maxHealth:10,hitTimer:0});
    }
    for (var k=0;k<560;k++) {
        var c=worldPosition(80);
        bushes.push({x:c.x,y:c.y,r:random(45,75)});
    }
    for (var q=0;q<400;q++) {
        var d=worldPosition(90);
        crates.push({x:d.x,y:d.y,s:64,health:5,maxHealth:5,hitTimer:0});
    }
    for (var r=0;r<200;r++) {
        var e=worldPosition(90);
        ammoCrates.push({x:e.x,y:e.y,s:64,health:5,maxHealth:5,hitTimer:0});
    }
    for (var ch=0;ch<180;ch++) {
        var cp=worldPosition(100);
        treasureChests.push({x:cp.x,y:cp.y,opened:false});
    }
    worldCollisionDirty=true;
};
populateMassiveWorld();
for (var portalI=0;portalI<compounds.length;portalI++) {
    var c=compounds[portalI];
    var x=c.x+475;
    var y=c.y+475;
    if (mapPositionClear(x,y,75)) { portals.push({x:x,y:y}); }
}
createStormPlan = function() {
    var radii=[16000,10500,6500,3600,1900,900,240];
    var waits=[1800,900,750,600,450,300,180];
    var closes=[1800,1500,1200,1000,800,600,500];
    var start=0,x=0,y=0,r=stormStart;
    for (var i=0;i<radii.length;i++) {
        var a=random(360),shift=(r-radii[i])*0.25;
        var nx=x+cos(a)*shift,ny=y+sin(a)*shift;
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
addWorldCell = function(type, obj, minx, miny, maxx, maxy) {
    for (var i=floor(minx/GRID_CELL);i<=floor(maxx/GRID_CELL);i++) {
        for (var j=floor(miny/GRID_CELL);j<=floor(maxy/GRID_CELL);j++) {
            var key=i+","+j;
            if (!worldCells[key]) {
                worldCells[key]={houses:[],trees:[],rocks:[],crates:[],ammoCrates:[],barriers:[]};
            }
            worldCells[key][type].push(obj);
        }
    }
};
rebuildWorldCells = function() {
    worldCells={};
    var pad=34;
    for (var h=0;h<houses.length;h++) {
        var hs=houses[h];
        addWorldCell("houses",hs,hs.x-pad,hs.y-pad,hs.x+hs.w+pad,hs.y+hs.h+pad);
    }
    for (var t=0;t<trees.length;t++) {
        var tree=trees[t],r=tree.r*0.69+pad;
        addWorldCell("trees",tree,tree.x-r,tree.y-r,tree.x+r,tree.y+r);
    }
    for (var k=0;k<rocks.length;k++) {
        var rock=rocks[k],r=rock.r*0.78+pad;
        addWorldCell("rocks",rock,rock.x-r,rock.y-r,rock.x+r,rock.y+r);
    }
    for (var c=0;c<crates.length;c++) {
        var crate=crates[c],r=crate.s/2+pad;
        addWorldCell("crates",crate,crate.x-r,crate.y-r,crate.x+r,crate.y+r);
    }
    for (var a=0;a<ammoCrates.length;a++) {
        var ac=ammoCrates[a],r=ac.s/2+pad;
        addWorldCell("ammoCrates",ac,ac.x-r,ac.y-r,ac.x+r,ac.y+r);
    }
    for (var b=0;b<mapBarriers.length;b++) {
        var wall=mapBarriers[b];
        addWorldCell("barriers",wall,wall.x-pad,wall.y-pad,wall.x+wall.w+pad,wall.y+wall.h+pad);
    }
    worldCollisionDirty=false;
};
getWorldCell = function(x,y) {
    if (worldCollisionDirty) {rebuildWorldCells();}
    return worldCells[floor(x/GRID_CELL)+","+floor(y/GRID_CELL)];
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
    ch.opened=true;
    var g= randomWeaponName(), typ=weaponStats[g].ammo;
    droppedItems.push({x:ch.x-40,y:ch.y-26,type:"weapon",name:g,rarity:max(1,randomRarity())});
    droppedItems.push({x:ch.x+42,y:ch.y+4,type:"ammo",ammoType:typ,amount:ammoInfo[typ].amount*2});
    droppedItems.push({x:ch.x+12,y:ch.y+45,type:"special",name:["Medkit","Big Shield","Small Shield"][floor(random(3))],rarity:0});
    addParticles(ch.x,ch.y,255,210,87,16);
    if (!silent) {promptMessage="SUPPLY CHEST OPENED!";promptTimer=65;}
};
drawChests = function() {
    for (var c=0;c<treasureChests.length;c++) {
        var ch=treasureChests[c];
        if (!ch.opened && nearView(ch.x,ch.y,90)) {drawSupplyChest(ch);}
    }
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
cancelUse = function() { useItem=null; useFrames=0; };
startReload = function() {
    var item=inventory[activeSlot];
    var st=weaponStats[item.name];
    if (!st || reloadFrames>0) { return; }
    loadClip(item);
    if (item.clip>=clipCapacity(item.name) || ammo[st.ammo]<=0) { return; }
    cancelUse();
    reloadItem=item;
    reloadTotal=st.rocket?135:st.ammo==="shell"?110:st.ammo==="large"?100:80;
    reloadFrames=reloadTotal;
};
beginUse = function(name) {
    if (useFrames>0 || reloadFrames>0) { return; }
    var data=consumableData[name];
    if (!data || (data.heal>0 && playerHP>=MAX_HP*data.cap) || (data.shield>0 && playerShield>=data.cap)) { return; }
    useItem=inventory[activeSlot];
    useTotal=data.time;
    useFrames=useTotal;
    useX=px;useY=py;
};
updateActions = function() {
    portalCooldown=max(0,portalCooldown-1);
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
        if (active!==useItem || keys[87] || keys[65] || keys[83] || keys[68] || keys[37] || keys[38] || keys[39] || keys[40] || buildMode || dist(px,py,useX,useY)>2) { cancelUse(); }
        else {
            useFrames--;
            if (useFrames===0) {
                var name=useItem.name;
                var data=consumableData[name];
                if (data.heal>0) { playerHP=min(MAX_HP*data.cap,playerHP+data.heal); }
                if (data.shield>0) { playerShield=min(data.cap,playerShield+data.shield); }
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
    if (keyCode === 80 || keyCode === 27) {
        if (!pauseLatch && gameResult === "") { paused=!paused; keys=[]; dragSlot=-1; pauseLatch=true; }
        return;
    }
    if (paused || repeat) { return; }

    if (keyCode === 32 && phase === "plane") {
        jumpRequested = true;
    }

    if (gameResult !== "") { return; }
    if (keyCode===82 && phase==="ground") { startReload(); }
    if (keyCode === 88 && phase === "ground") { dropSelectedItem(); }
    if (keyCode === 81 && phase === "ground") { buildMode=!buildMode; dragSlot=-1; }
    if (keyCode === 66 && buildMode) { buildStone=!buildStone; }
    if (keyCode === 84 && buildMode) { buildVertical=!buildVertical; }
    if (keyCode === 67 && phase === "ground") {
        squadOrder=(squadOrder+1)%orderNames.length;
        for (var allyI=0;allyI<bots.length;allyI++) {
            if (bots[allyI].team===0) { bots[allyI].squadGoal=null; bots[allyI].squadThink=0; }
        }
        orderX=px+(gameMouseX-GAME_W/2)/zoomFactor;
        orderY=py+(gameMouseY-GAME_H/2)/zoomFactor;
        if (squadOrder===1) { orderX=px; orderY=py; }
        promptMessage="Squad: "+orderNames[squadOrder];
        promptTimer=100;
    }
    if (keyCode === 71 && phase === "ground") { quickGrenade(); }
    if (keyCode === 72 && phase === "ground") { quickHeal(); }
    if (keyCode >= 49 && keyCode <= 54) {
        var slotIdx = keyCode - 49;
        if (slotIdx < inventory.length) {
            activeSlot = slotIdx;
        }
    }

    if ((keyCode === 69 || keyCode === 101) && phase === "ground") {
        if (usePortal()) { return; }
        var pickedUpWeapon = false;
        for (var ci=0;ci<treasureChests.length;ci++) {
            if (!treasureChests[ci].opened && dist(px,py,treasureChests[ci].x,treasureChests[ci].y)<90) {
                openSupplyChest(treasureChests[ci]);pickedUpWeapon=true;break;
            }
        }
        for (var i = droppedItems.length - 1; i >= 0; i--) {
            var item = droppedItems[i];
            if (item.type !== "ammo" && item.type !== "wood") {
                var dItem = dist(px, py, item.x, item.y);
                if (!pickedUpWeapon && dItem <= (bodySize / 2) + 35) {
                    if (inventory.length>=6 && activeSlot>0) { dropSelectedItem(); }
                    if (inventory.length < 6) {
                        inventory.push({ name: item.name || "Glock", rarity: item.rarity || 0,clip:item.clip });
                        activeSlot = inventory.length - 1;
                        if (weaponStats[item.name || "Glock"] && item.clip===undefined) {
                            var clipType = weaponStats[item.name || "Glock"].ammo;
                            ammo[clipType] += floor(ammoInfo[clipType].amount * matchSettings.ammoScale / 2);
                        }
                        promptMessage = "Picked up " + (item.name || "Glock") + "!";
                        promptTimer = 60;
                        addParticles(item.x, item.y, 235, 130, 50, 12);
                        droppedItems.splice(i, 1);
                    } else {
                        promptMessage = "Inventory Full (Max 6)!";
                        promptTimer = 40;
                    }
                    pickedUpWeapon = true;
                    break;
                }
            }
        }
        if (!pickedUpWeapon) {
            for (var dI = 0; dI < houses.length; dI++) {
                var dr = houses[dI].door;
                if (dist(px, py, dr.x + dr.w / 2, dr.y + dr.h / 2) <= (bodySize / 2) + 75) {
                    houses[dI].open = !houses[dI].open;
                    if (houses[dI].open) {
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

                if (dCrate <= (bodySize / 2) + (cr.s / 2) + 35) {
                    dropCrateLoot(cr.x, cr.y);
                    promptMessage = "Destroyed Crate!";
                    promptTimer = 80;
                    addParticles(cr.x, cr.y, 220, 142, 74, 18);
                    worldCollisionDirty = true; crates.splice(c, 1);
                    brokeCrate = true;
                    break;
                }
            }

            if (!brokeCrate) {
                for (var a = ammoCrates.length - 1; a >= 0; a--) {
                    var ac = ammoCrates[a];
                    var dAmmo = dist(px, py, ac.x, ac.y);

                    if (dAmmo <= (bodySize / 2) + (ac.s / 2) + 35) {
                        dropAmmoLoot(ac.x, ac.y);
                        promptMessage = "Destroyed Ammo Crate!";
                        promptTimer = 80;
                        addParticles(ac.x, ac.y, 46, 180, 90, 18);
                        worldCollisionDirty = true; ammoCrates.splice(a, 1);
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
    for (var f=0;f<mapBarriers.length;f++) {
        var fence=mapBarriers[f];
        if (!nearView(fence.x+fence.w/2,fence.y+fence.h/2,max(fence.w,fence.h)/2+30)) { continue; }
        stroke(59,67,68);strokeWeight(3);fill(139,143,139);
        rect(fence.x,fence.y,fence.w,fence.h,2);
    }
};
drawGround = function() {
    background(108, 151, 76);
    noStroke();
    var reach = max(GAME_W,GAME_H) / zoomFactor + 330;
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
    translate(c.x, c.y);

    if (c.hitTimer > 0) {
        translate(random(-4, 4), random(-4, 4));
    }

    rectMode(CENTER);
    var s = c.s;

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

    rectMode(CORNER);
    popMatrix();

    var dPlayer = dist(px, py, c.x, c.y);
    if (phase === "ground" && dPlayer <= (bodySize / 2) + (c.s / 2) + 35) {
        fill(255, 255, 255);
        gameTextAlign(CENTER, CENTER);
        gameTextSize(13);
        gameText("[E] Destroy Crate", c.x, c.y - c.s * 0.75 - 4);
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
        gameText("[E] Destroy Crate", c.x, c.y - c.s * 0.75 - 4);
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

explode = function(x, y, rad, dmg, team, source, ownerId) {
    for (var wi=builtWalls.length-1;wi>=0;wi--) {
        var wall=builtWalls[wi];
        var distance=dist(x,y,constrain(x,wall.x,wall.x+wall.w),constrain(y,wall.y,wall.y+wall.h));
        if (distance<rad) {
            wall.hp-=dmg*(1-distance/rad);
            if (wall.hp<=0) { builtWalls.splice(wi,1); }
        }
    }
    blasts.push({ x: x, y: y, r: rad, life: 1.0 });
    addParticles(x, y, 255, 170, 40, 26);
    addParticles(x, y, 255, 90, 30, 18);
    addParticles(x, y, 90, 90, 90, 10);
    for (var be = bots.length - 1; be >= 0; be--) {
        if (bots[be].hp > 0 && bots[be].team !== team) {
            var ed = dist(x, y, bots[be].x, bots[be].y);
            if (ed < rad) { damageBot(bots[be], dmg * (1 - ed / (rad * 1.5)), source === "player", ownerId); }
        }
    }
    if (dist(x, y, px, py) < rad && team !== 0) {
        damagePlayer(dmg * (1 - dist(x, y, px, py) / (rad * 1.5)));
    }

    for (var ti = trees.length - 1; ti >= 0; ti--) {
        var trE = trees[ti];
        if (dist(x, y, trE.x, trE.y) <= rad + trE.r * 0.5) {
            trE.health -= dmg;
            trE.hitTimer = 6;
            if (trE.health <= 0) {
                if (source==="player") { woodCount += 10; }
                addParticles(trE.x, trE.y, 140, 90, 40, 16);
                worldCollisionDirty = true; trees.splice(ti, 1);
            }
        }
    }

    for (var ki = rocks.length - 1; ki >= 0; ki--) {
        var rkE = rocks[ki];
        if (dist(x, y, rkE.x, rkE.y) <= rad + rkE.r * 0.5) {
            rkE.health -= dmg;
            rkE.hitTimer = 6;
            if (rkE.health <= 0) {
                if (source==="player") { stoneCount += 10; }
                addParticles(rkE.x, rkE.y, 112, 132, 153, 16);
                worldCollisionDirty = true; rocks.splice(ki, 1);
            }
        }
    }

    for (var ci = crates.length - 1; ci >= 0; ci--) {
        var crE = crates[ci];
        if (dist(x, y, crE.x, crE.y) <= rad + crE.s * 0.5) {
            crE.health -= dmg;
            crE.hitTimer = 6;
            if (crE.health <= 0) {
                dropCrateLoot(crE.x, crE.y);
                addParticles(crE.x, crE.y, 220, 142, 74, 18);
                worldCollisionDirty = true; crates.splice(ci, 1);
                if (source==="player") { promptMessage="Destroyed Crate!"; promptTimer=80; }
            }
        }
    }

    for (var ai = ammoCrates.length - 1; ai >= 0; ai--) {
        var acE = ammoCrates[ai];
        if (dist(x, y, acE.x, acE.y) <= rad + acE.s * 0.5) {
            acE.health -= dmg;
            acE.hitTimer = 6;
            if (acE.health <= 0) {
                dropAmmoLoot(acE.x, acE.y);
                addParticles(acE.x, acE.y, 46, 180, 90, 18);
                worldCollisionDirty = true; ammoCrates.splice(ai, 1);
                if (source==="player") { promptMessage="Destroyed Ammo Crate!"; promptTimer=80; }
            }
        }
    }
};

drawBlasts = function() {
    for (var bl = blasts.length - 1; bl >= 0; bl--) {
        var blast = blasts[bl];
        blast.life -= 0.06;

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
        if (b.team===0 && (b.source!=="player" || b.bounces>0) && dist(b.x,b.y,px,py)<bodySize*0.44) {
            playerHP=min(MAX_HP,playerHP+b.dmg);
            addParticles(px,py,80,245,166,6);
            return true;
        }
        for (var i=0;i<bots.length;i++) {
            var friend=bots[i];
            if (friend.team===b.team && friend.hp>0 && (friend.id!==b.ownerId || b.bounces>0) && dist(b.x,b.y,friend.x,friend.y)<27) {
                friend.hp=min(MAX_HP,friend.hp+b.dmg);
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
    for (var bIdx = bullets.length - 1; bIdx >= 0; bIdx--) {
        var b = bullets[bIdx];
        if (b.heal) {
            if (updateHealingShot(b)) { bullets.splice(bIdx,1); }
            continue;
        }
        var prevX = b.x;
        var prevY = b.y;

        b.x += b.vx;
        b.y += b.vy;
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

        var wallHit=false;
        for (var bw=builtWalls.length-1;bw>=0;bw--) {
            var wall=builtWalls[bw];
            if (segmentRect(prevX,prevY,b.x,b.y,wall.x,wall.y,wall.w,wall.h)) {
                wall.hp-=b.rocket?b.blastDmg:b.dmg;
                if (wall.hp<=0) { builtWalls.splice(bw,1); }
                wallHit=true;
                break;
            }
        }
        if (wallHit) {
            if (b.rocket) { explode(b.x,b.y,b.blast,b.blastDmg,b.team,b.source,b.ownerId); }
            bullets.splice(bIdx,1);
            continue;
        }

        var hit = false;

        for (var i = trees.length - 1; i >= 0; i--) {
            var tr = trees[i];
            if (dist(b.x, b.y, tr.x, tr.y) <= tr.r) {
                tr.health -= b.dmg;
                tr.hitTimer = 6;
                hit = true;
                addParticles(b.x, b.y, 38, 168, 88, 8);
                if (tr.health <= 0) {
                    if (b.source==="player") { woodCount += 10; }
                    addParticles(tr.x, tr.y, 140, 90, 40, 16);
                    worldCollisionDirty = true; trees.splice(i, 1);
                }
                break;
            }
        }

        if (!hit) {
            for (var j = rocks.length - 1; j >= 0; j--) {
                var rkObj = rocks[j];
                if (dist(b.x, b.y, rkObj.x, rkObj.y) <= rkObj.r) {
                    rkObj.health -= b.dmg;
                    rkObj.hitTimer = 6;
                    hit = true;
                    addParticles(b.x, b.y, 255, 220, 110, 8);
                    if (rkObj.health <= 0) {
                        if (b.source==="player") { stoneCount += 10; }
                        addParticles(rkObj.x, rkObj.y, 112, 132, 153, 16);
                        worldCollisionDirty = true; rocks.splice(j, 1);
                    }
                    break;
                }
            }
        }

        if (!hit) {
            for (var k = crates.length - 1; k >= 0; k--) {
                var crObj = crates[k];
                if (dist(b.x, b.y, crObj.x, crObj.y) <= crObj.s / 2) {
                    crObj.health -= b.dmg;
                    crObj.hitTimer = 6;
                    hit = true;
                    addParticles(b.x, b.y, 229, 162, 93, 8);
                    if (crObj.health <= 0) {
                        dropCrateLoot(crObj.x, crObj.y);
                        addParticles(crObj.x, crObj.y, 220, 142, 74, 18);
                        worldCollisionDirty = true; crates.splice(k, 1);
                        if (b.source==="player") { promptMessage="Destroyed Crate!"; promptTimer=80; }
                    }
                    break;
                }
            }
        }

        if (!hit) {
            for (var m = ammoCrates.length - 1; m >= 0; m--) {
                var acObj = ammoCrates[m];
                if (dist(b.x, b.y, acObj.x, acObj.y) <= acObj.s / 2) {
                    acObj.health -= b.dmg;
                    acObj.hitTimer = 6;
                    hit = true;
                    addParticles(b.x, b.y, 46, 180, 90, 8);
                    if (acObj.health <= 0) {
                        dropAmmoLoot(acObj.x, acObj.y);
                        addParticles(acObj.x, acObj.y, 46, 180, 90, 18);
                        worldCollisionDirty = true; ammoCrates.splice(m, 1);
                        if (b.source==="player") { promptMessage="Destroyed Ammo Crate!"; promptTimer=80; }
                    }
                    break;
                }
            }
        }

        if (!hit) {
            if (bulletHitsHouse(b)) {
                hit = true;
                addParticles(b.x, b.y, 200, 170, 120, 6);
            }
        }

        if (!hit) {
            if (b.heal) {
                for (var healI = bots.length - 1; healI >= 0; healI--) {
                    var friend = bots[healI];
                    if (friend.team === b.team && friend.hp > 0 && friend.id !== b.ownerId && dist(b.x, b.y, friend.x, friend.y) < 28) {
                        friend.hp = min(MAX_HP, friend.hp + b.dmg);
                        addParticles(b.x, b.y, 70, 240, 150, 6);
                        hit = true;
                        break;
                    }
                }
                if (!hit && b.team === 0 && b.source === "bot" && dist(b.x, b.y, px, py) < 30) {
                    playerHP = min(MAX_HP, playerHP + b.dmg);
                    hit = true;
                }
            } else {
                if (b.team !== 0 && dist(b.x, b.y, px, py) < bodySize * 0.44) {
                    damagePlayer(b.dmg);
                    addParticles(b.x, b.y, 230, 65, 65, 5);
                    hit = true;
                }
                if (!hit) {
                    for (var hitI = bots.length - 1; hitI >= 0; hitI--) {
                        var victim = bots[hitI];
                        if (victim.hp > 0 && victim.team !== b.team && dist(b.x, b.y, victim.x, victim.y) < bodySize * 0.45) {
                            damageBot(victim, b.dmg, b.source === "player", b.ownerId);
                            addParticles(b.x, b.y, 235, 115, 75, 7);
                            hit = true;
                            break;
                        }
                    }
                }
            }
        }

        if (hit || b.life <= 0) {
            if (b.rocket) {
                explode(b.x, b.y, b.blast, b.blastDmg, b.team, b.source, b.ownerId);
            }
            bullets.splice(bIdx, 1);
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
drawDroppedItems = function() {
    for (var i = droppedItems.length - 1; i >= 0; i--) {
        var item = droppedItems[i];
        if (!nearView(item.x,item.y,125)) { continue; }
        if (item.type === "ammo") {
            pushMatrix();
            translate(item.x, item.y);
            noStroke();
            fill(0, 0, 0, 35);
            ellipse(0, 5, 24, 12);
            fill(ammoInfo[item.ammoType].r, ammoInfo[item.ammoType].g, ammoInfo[item.ammoType].b);
            rectMode(CENTER);
            rect(0, 0, 20, 14, 4);
            fill(248, 186, 38);
            rect(-4, -2, 3, 6, 1);
            rect(0, -2, 3, 6, 1);
            rect(4, -2, 3, 6, 1);
            rectMode(CORNER);
            popMatrix();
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
        drawLootTip(item);
        var dPlayer = dist(px, py, item.x, item.y);
        if (dPlayer <= (bodySize / 2) + 25) {
            if (item.type === "ammo") {
                ammo[item.ammoType] += floor(item.amount * matchSettings.ammoScale);
                promptMessage = "+" + item.amount + " " + ammoInfo[item.ammoType].label + " Ammo!";
                promptTimer = 60;
                addParticles(item.x, item.y, ammoInfo[item.ammoType].r, ammoInfo[item.ammoType].g, ammoInfo[item.ammoType].b, 10);
                droppedItems.splice(i, 1);
            } else if (item.type === "wood") {
                woodCount += item.amount || 10;
                promptMessage = "+10 Wood!";
                promptTimer = 60;
                addParticles(item.x, item.y, 220, 142, 74, 10);
                droppedItems.splice(i, 1);
            }
        }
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
        var floors=[[174,125,78],[185,157,118],[138,147,152],[163,151,142],[196,212,212],[190,180,157]];
        var fc=floors[hs.style];
        fill(fc[0],fc[1],fc[2]);
        rect(hx+t+2,hy+t+2,hw-2*t-4,hh-2*t-4);
        stroke(fc[0]-22,fc[1]-22,fc[2]-22,100);strokeWeight(1);
        for (var floorY=hy+t+28;floorY<hy+hh-t;floorY+=28) { line(hx+t+2,floorY,hx+hw-t-2,floorY); }
        for (var floorX=hx+t+32;floorX<hx+hw-t;floorX+=hs.style===4?28:65) { line(floorX,hy+t+2,floorX,hy+hh-t-2); }
        noStroke();
        for (var room=5;room<hs.walls.length;room++) {
            var divider=hs.walls[room];
            fill(66,73,75);rect(divider.x,divider.y,divider.w,divider.h);
        }
        fill(hs.style===4?color(220,234,234):hs.style===2?color(99,108,124):color(101,80,68));
        rect(hx+hw-130,hy+hh-130,76,40,4);
        if (hs.style===4) {
            fill(238,245,245);rect(hx+hw-130,hy+120,65,110,6);
            fill(235,84,86);rect(hx+hw-109,hy+145,24,8);rect(hx+hw-101,hy+137,8,24);
        } else if (hs.style===2) {
            for (var pallet=0;pallet<3;pallet++) { fill(144,106,66);rect(hx+80+pallet*105,hy+hh-105,65,55,3); }
        } else {
            fill(97,133,151);rect(hx+75,hy+hh-115,62,72,4);
            fill(225,231,224);rect(hx+80,hy+hh-110,52,21,3);
        }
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
    for (var hd = 0; hd < houses.length; hd++) {
        if (nearView(houses[hd].x + houses[hd].w / 2, houses[hd].y + houses[hd].h / 2, 330)) {
            drawHouse(houses[hd]);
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
        var roofColors=[[198,91,68],[113,133,168],[97,117,126],[159,136,112],[109,168,178],[184,199,207]];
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
    for (var hr = 0; hr < houses.length; hr++) {
        if (nearView(houses[hr].x + houses[hr].w / 2, houses[hr].y + houses[hr].h / 2, 330)) {
            if (update) { updateRoof(houses[hr]); }
            drawRoof(houses[hr]);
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
        if (b.team === 0 || (dist(px,py,b.x,b.y) < 450 && botLineClear(px,py,b.x,b.y))) {
            fill(b.team === 0 ? color(70,235,245) : color(250,92,85));
            ellipse(mx+b.x*ms,my+b.y*ms,4,4);
        }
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
    droppedItems.push({
        x: px + cos(random(360)) * 65,
        y: py + sin(random(360)) * 65,
        type: weaponStats[it.name] ? "weapon" : "special",
        name: it.name, rarity: it.rarity,clip:it.clip
    });
    inventory.splice(activeSlot, 1);
    activeSlot = max(0, min(activeSlot, inventory.length - 1));
    promptMessage = "Dropped " + it.name;
    promptTimer = 45;
};

consumeSlot = function(index) {
    inventory.splice(index, 1);
    activeSlot = max(0, min(activeSlot, inventory.length - 1));
};

throwProjectile = function(name, x, y, angle, team, source, ownerId) {
    thrownItems.push({
        name: name, x: x, y: y,
        vx: cos(angle) * 10, vy: sin(angle) * 10,
        fuse: name === "Impulse" ? 45 : 65,
        team: team, source: source, ownerId:ownerId
    });
};

useSelectedItem = function(name) {
    if (consumableData[name]) { beginUse(name); return; }
    if (name==="Grenade" || name==="Impulse") {
        if (useFrames>0 || reloadFrames>0) { return; }
        var a=atan2((gameMouseY-GAME_H/2)/zoomFactor,(gameMouseX-GAME_W/2)/zoomFactor);
        throwProjectile(name,px,py,a,0,"player");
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
    if (gameResult !== "" || dmg <= 0) { return; }
    var shieldPart = min(playerShield, dmg);
    playerShield -= shieldPart;
    playerHP = max(0, playerHP - (dmg - shieldPart));
    hurtFlash = 7;
    cancelUse();
    if (playerHP <= 0) {
        gameResult = "ELIMINATED";
        addXP(10);
    }
};

damageBot = function(bot, dmg, byPlayer, ownerId) {
    if (bot.hp <= 0 || dmg <= 0) { return; }
    if (byPlayer) {
        floatingNumbers.push({x:bot.x,y:bot.y-50,value:ceil(dmg),shield:bot.shield>0,life:45});
        if (floatingNumbers.length>32) { floatingNumbers.shift(); }
    }
    var shieldPart = min(bot.shield, dmg);
    bot.shield -= shieldPart;
    bot.hp -= dmg - shieldPart;
    bot.alert = 130;
    if (byPlayer) { bot.lastHitPlayer = true; }
    if (bot.hp <= 0) {
        bot.hp = 0;
        addParticles(bot.x, bot.y, 230, 110, 65, 21);
        var killer = byPlayer ? nickname : "Storm";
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
                droppedItems.push({x:bot.x+(lo%3-1)*20,y:bot.y+floor(lo/3)*20,
                    type:weaponStats[loot.name]?"weapon":"special",name:loot.name,rarity:loot.rarity,clip:loot.clip});
            }
            for (var am=0;am<ammoTypes.length;am++) {
                if (bot.ammoBag[ammoTypes[am]]>0) {
                    droppedItems.push({x:bot.x-25,y:bot.y+am*14,type:"ammo",ammoType:ammoTypes[am],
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
        if (remaining === 0 && gameResult === "") {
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
    return (x - x2) * (x - x2) + (y - y2) * (y - y2) < radius * radius;
};
botBlocked = function(x,y,radius,pathMode) {
    for (var wall=0;wall<builtWalls.length;wall++) {
        if (circleRect(x,y,radius,builtWalls[wall])) { return true; }
    }
    if (!inWorld(x,y,radius)) {return true;}
    var cell=getWorldCell(x,y);
    if (!cell) {return false;}
    for (var barrier=0;barrier<cell.barriers.length;barrier++) {
        if (circleRect(x,y,radius,cell.barriers[barrier])) { return true; }
    }
    for (var i=0;i<cell.houses.length;i++) {
        var h=cell.houses[i];
        for (var j=0;j<h.walls.length;j++) {
            if (circleRect(x,y,radius,h.walls[j])) {return true;}
        }
        if (!pathMode&&!h.open&&circleRect(x,y,radius,h.door)) {return true;}
    }
    for (var t=0;t<cell.trees.length;t++) {
        var tr=cell.trees[t];
        var dx=x-tr.x,dy=y-tr.y,r=radius+tr.r*0.69;
        if (dx*dx+dy*dy<r*r) {return true;}
    }
    for (var a=0;a<cell.rocks.length;a++) {
        var rk=cell.rocks[a];
        var dx=x-rk.x,dy=y-rk.y,r=radius+rk.r*0.78;
        if (dx*dx+dy*dy<r*r) {return true;}
    }
    for (var c=0;c<cell.crates.length;c++) {
        var cr=cell.crates[c],r=radius+cr.s*0.5;
        if (abs(x-cr.x)<r&&abs(y-cr.y)<r) {return true;}
    }
    for (var d=0;d<cell.ammoCrates.length;d++) {
        var ac=cell.ammoCrates[d],r=radius+ac.s*0.5;
        if (abs(x-ac.x)<r&&abs(y-ac.y)<r) {return true;}
    }
    return false;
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
    for (var i=0;i<builtWalls.length;i++) {
        var w=builtWalls[i];
        if (segmentRect(x1,y1,x2,y2,w.x,w.y,w.w,w.h)) { return false; }
    }
    var dx=x2-x1,dy=y2-y1;
    var len=dx*dx+dy*dy;
    if (len<1) {return true;}
    var inv=1/len;
    var steps=ceil(sqrt(len)/115);
    var last="";
    for (var st=0;st<=steps;st++) {
        var sx=x1+dx*st/steps;
        var sy=y1+dy*st/steps;
        var key=floor(sx/GRID_CELL)+","+floor(sy/GRID_CELL);
        if (key===last) {continue;}
        last=key;
        var cell=getWorldCell(sx,sy);
        if (!cell) {continue;}
        for (var barrier=0;barrier<cell.barriers.length;barrier++) {
            var fence=cell.barriers[barrier];
            if (segmentRect(x1,y1,x2,y2,fence.x,fence.y,fence.w,fence.h)) { return false; }
        }
        for (var h=0;h<cell.houses.length;h++) {
            var hs=cell.houses[h];
            for (var w=0;w<hs.walls.length;w++) {
                var wl=hs.walls[w];
                if (segmentRect(x1,y1,x2,y2,wl.x,wl.y,wl.w,wl.h)) {return false;}
            }
            if (!hs.open && segmentRect(x1,y1,x2,y2,hs.door.x,hs.door.y,hs.door.w,hs.door.h)) {return false;}
        }
        for (var t=0;t<cell.trees.length;t++) {
            var tr=cell.trees[t];
            if (segmentCircle(x1,y1,dx,dy,inv,tr.x,tr.y,tr.r*0.69+2)) {return false;}
        }
        for (var a=0;a<cell.rocks.length;a++) {
            var rk=cell.rocks[a];
            if (segmentCircle(x1,y1,dx,dy,inv,rk.x,rk.y,rk.r*0.78+2)) {return false;}
        }
        for (var c=0;c<cell.crates.length;c++) {
            var cr=cell.crates[c],r=cr.s*0.5+2;
            if (segmentRect(x1,y1,x2,y2,cr.x-r,cr.y-r,2*r,2*r)) {return false;}
        }
        for (var a=0;a<cell.ammoCrates.length;a++) {
            var ac=cell.ammoCrates[a],r=ac.s*0.5+2;
            if (segmentRect(x1,y1,x2,y2,ac.x-r,ac.y-r,2*r,2*r)) {return false;}
        }
    }
    return true;
};

hiddenInBush = function(x, y) {
    for (var b = 0; b < bushes.length; b++) {
        if (dist(x, y, bushes[b].x, bushes[b].y) < bushes[b].r * 0.7) { return true; }
    }
    return false;
};

botCanSee = function(bot, target) {
    var d = dist(bot.x, bot.y, target.x, target.y);
    if (d > bot.vision) { return false; }
    if (d > 125 && hiddenInBush(target.x, target.y)) { return false; }
    return botLineClear(bot.x, bot.y, target.x, target.y);
};

botCanSeePlayer = function(bot) {
    return botCanSee(bot, { x: px, y: py });
};
botPathfind = function(x1, y1, x2, y2) {
    var step = 90;
    var sx = floor(x1 / step);
    var sy = floor(y1 / step);
    var tx = floor(x2 / step);
    var ty = floor(y2 / step);
    var start = { cx: sx, cy: sy, g: 0, f: 0, parent: null };
    var open = [start];
    var seen = {};
    var closed = {};
    seen[sx + "," + sy] = start;
    var nearest = start;
    var nearestD = abs(sx - tx) + abs(sy - ty);
    var loops = 0;
    while (open.length > 0 && loops < 260) {
        loops++;
        var bestIndex = 0;
        for (var i = 1; i < open.length; i++) {
            if (open[i].f < open[bestIndex].f) { bestIndex = i; }
        }
        var node = open.splice(bestIndex, 1)[0];
        var id = node.cx + "," + node.cy;
        if (closed[id]) { continue; }
        closed[id] = true;
        var dd = abs(node.cx - tx) + abs(node.cy - ty);
        if (dd < nearestD) { nearest = node; nearestD = dd; }
        if (node.cx === tx && node.cy === ty) { nearest = node; break; }
        for (var ix = -1; ix <= 1; ix++) {
            for (var iy = -1; iy <= 1; iy++) {
                if (ix === 0 && iy === 0) { continue; }
                var nx = node.cx + ix;
                var ny = node.cy + iy;
                var newid = nx + "," + ny;
                if (closed[newid] || abs(nx - sx) > 20 || abs(ny - sy) > 20) { continue; }
                var xx = nx * step + step / 2;
                var yy = ny * step + step / 2;
                if (botBlocked(xx, yy, 27, true)) { continue; }
                if (ix !== 0 && iy !== 0 &&
                    (botBlocked((node.cx + ix) * step + step/2, node.cy * step + step/2, 27, true) ||
                     botBlocked(node.cx * step + step/2, (node.cy + iy) * step + step/2, 27, true))) { continue; }
                var waterCost=waterAt(xx,yy)?0.7:0;
                var gasCost=dist(xx,yy,stormX,stormY)>stormRadius-160?5:0;
                var ng = node.g + (ix !== 0 && iy !== 0 ? 1.42 : 1)+waterCost+gasCost;
                if (!seen[newid] || ng < seen[newid].g) {
                    var nn = { cx: nx, cy: ny, g: ng,
                        f: ng + 1.15 * (abs(nx - tx) + abs(ny - ty)), parent: node };
                    seen[newid] = nn;
                    open.push(nn);
                }
            }
        }
    }
    var path = [];
    var at = nearest;
    while (at && at.parent && path.length < 40) {
        path.unshift({ x: at.cx * step + step / 2, y: at.cy * step + step / 2 });
        at = at.parent;
    }
    return path;
};

botTeamSize = function() {
    return selectedMode === "Squad" ? 4 : selectedMode === "Duo" ? 2 : 1;
};
makeBots = function() {
    botsMade = true;
    var friends = selectedMode === "50v50" ? 49 : zombieMode ? 0 : selectedMode === "Duo" ? 1 : selectedMode === "Squad" ? 3 : 0;
    var enemies = selectedMode === "50v50" ? 50 : zombieMode ? 14 : 42;
    var size = botTeamSize();
    var hotspots = [];
    for (var h = 0; h < 12; h++) {
        var ang = h * 360 / 12;
        var r = h < 4 ? 950 : 2500 + (h % 3) * 1100;
        hotspots.push({x:constrain(px+cos(ang)*r,-WORLD_HALF+400,WORLD_HALF-400),
                       y:constrain(py+sin(ang)*r,-WORLD_HALF+400,WORLD_HALF-400)});
    }
    for (var n = 0; n < enemies + friends; n++) {
        var friend = n < friends;
        var enemyNo = n - friends;
        var team = friend ? 0 : selectedMode === "50v50" || zombieMode ? 1 : 1 + floor(enemyNo / size);
        var group=floor(max(0,enemyNo)/size);
        var camp=compounds[(group*7+3)%compounds.length];
        var spot=enemyNo<8?hotspots[group%6]:camp;
        if (zombieMode) { spot=hotspots[group%6]; }
        var bx = 0;
        var by = 0;
        for (var attempt = 0; attempt < 75; attempt++) {
            bx = friend ? px + random(-selectedMode.length*30,selectedMode.length*30) : spot.x + random(-250,250);
            by = friend ? py + random(-115,115) : spot.y + random(-250,250);
            bx = constrain(bx,-WORLD_HALF+75,WORLD_HALF-75);
            by = constrain(by,-WORLD_HALF+75,WORLD_HALF-75);
            if (!botBlocked(bx,by,31,false) && dist(bx,by,px,py)>85) { break; }
        }
        var gun = "Fists";
        bots.push({
            id:nextBotID++,team:team,x:bx,y:by,isZombie:zombieMode && !friend,
            hp:MAX_HP,shield:random(1)<0.35?40:0,
            skin:friend?skinIndex:(skinIndex+1+enemyNo%3)%skinRGB.length,
            weapon:gun,rarity:0,ammo:0,meds:0,grenades:0,
            inventory:[], ammoBag:{small:0,medium:0,shell:0,large:0}, potions:0, healTimer:0,
            speed:3.0+random(0.75),vision:470+random(-30,30),
            name:friend?"Teammate "+(n+1):zombieMode?"Zombie "+(enemyNo+1):"Bot "+(enemyNo+1),
            state:"patrol",angle:random(360),target:null,goalX:bx,goalY:by,
            path:[],pathTimer:0,think:floor(random(15)),cooldown:floor(random(32)),
            alert:0,strafe:random(1)<0.5?-1:1,wanderTimer:0,stuck:0,
            lastKnownX:bx,lastKnownY:by,chaseTimer:0,eliminations:0,
            lootTimer:0,lootIndex:-1
        });
        if (!zombieMode && !botBlocked(bx+95,by+15,32,false)) {
            crates.push({x:bx+95,y:by+15,s:46,health:8,hitTimer:0});
            worldCollisionDirty=true;
        }
    }
};

findBotTarget = function(bot) {
    var best = null;
    var bestD = 99999;
    if (bot.team !== 0 && playerHP > 0 &&
        (botCanSeePlayer(bot) || (bot.isZombie && dist(bot.x, bot.y, px, py) < 660))) {
        best = { x: px, y: py, player: true, team: 0 };
        bestD = dist(bot.x, bot.y, px, py);
    }
    for (var i = 0; i < bots.length; i++) {
        var other = bots[i];
        if (other.team !== bot.team && other.hp > 0 && botCanSee(bot, other)) {
            var d = dist(bot.x, bot.y, other.x, other.y);
            if (d < bestD) { best = other; bestD = d; }
        }
    }
    return best;
};

botWantsLoot = function(bot,it) {
    if (bot.isZombie) { return false; }
    if (it.type === "ammo") { return bot.ammoBag[it.ammoType] < 120; }
    if (it.type === "special") {
        return bot.inventory.length < 6 && ((consumableData[it.name] && consumableData[it.name].heal>0 && bot.meds < 2) ||
            (consumableData[it.name] && consumableData[it.name].shield>0 && bot.potions < 2) || (it.name === "Grenade" && bot.grenades < 2));
    }
    if (it.type !== "weapon" || bot.inventory.length >= 6) { return false; }
    for (var i=0;i<bot.inventory.length;i++) {
        if (bot.inventory[i].name === it.name) { return false; }
    }
    return true;
};
findBotLoot = function(bot) {
    var index=-1;
    var distance=740;
    for (var k=0;k<droppedItems.length;k++) {
        var it=droppedItems[k];
        if (botWantsLoot(bot,it) && abs(bot.x-it.x)<distance && abs(bot.y-it.y)<distance) {
            var d=dist(bot.x,bot.y,it.x,it.y);
            if (d<distance) { distance=d; index=k; }
        }
    }
    return index;
};
botPickup = function(bot) {
    if (bot.isZombie) { return; }
    for (var i=droppedItems.length-1;i>=0;i--) {
        var it=droppedItems[i];
        if (dist(bot.x,bot.y,it.x,it.y)<48 && botWantsLoot(bot,it)) {
            if (it.type === "ammo") { bot.ammoBag[it.ammoType]+=floor(it.amount*matchSettings.ammoScale); }
            else {
                bot.inventory.push({name:it.name,rarity:it.rarity||0,clip:it.clip});
                if (it.type === "weapon") {
                    if (it.clip===undefined) { bot.ammoBag[weaponStats[it.name].ammo]+=floor(30*matchSettings.ammoScale); }
                } else if (consumableData[it.name] && consumableData[it.name].heal>0) { bot.meds++; }
                else if (consumableData[it.name] && consumableData[it.name].shield>0) { bot.potions++; }
                else if (it.name === "Grenade") { bot.grenades++; }
            }
            droppedItems.splice(i,1);
        }
    }
    var best=null;
    var score=-1;
    for (var j=0;j<bot.inventory.length;j++) {
        var gun=bot.inventory[j];
        var st=weaponStats[gun.name];
        if (st && !st.heal && (bot.ammoBag[st.ammo]>0 || gun.clip>0)) {
            var value=st.dmg*st.pellets*rarityDmg[gun.rarity]/st.cd;
            if (value>score) { score=value; best=gun; }
        }
    }
    bot.weapon=best?best.name:"Fists";
    bot.rarity=best?best.rarity:0;
    bot.ammo=best?bot.ammoBag[weaponStats[best.name].ammo]:0;
};
consumeBotItem = function(bot,name) {
    for (var i=0;i<bot.inventory.length;i++) {
        if (bot.inventory[i].name === name) { bot.inventory.splice(i,1); return; }
    }
};
botCrateGoal = function(bot) {
    var best=null;
    var range=850;
    for (var i=0;i<crates.length;i++) {
        var cr=crates[i];
        var d=dist(bot.x,bot.y,cr.x,cr.y);
        if (d<range) { range=d; best=cr; }
    }
    return best;
};

botMoveToward = function(bot, gx, gy, actionDist) {
    var directDist = dist(bot.x, bot.y, gx, gy);
    if (directDist < actionDist) { return; }
    var tx = gx;
    var ty = gy;
    for (var d = 0; d < houses.length; d++) {
        var door = houses[d].door;
        if (!houses[d].open && dist(bot.x, bot.y, door.x + door.w / 2, door.y + door.h / 2) < 82) {
            houses[d].open = true;
        }
    }
    if (!botLineClear(bot.x, bot.y, gx, gy) && directDist > 65) {
        bot.pathTimer--;
        if (bot.pathTimer <= 0 && bot.stuck >= 3) {
            bot.path = botPathfind(bot.x, bot.y, gx, gy);
            bot.pathTimer = 85 + floor(random(35));
        }
        while (bot.path.length > 0 && dist(bot.x, bot.y, bot.path[0].x, bot.path[0].y) < 36) {
            bot.path.shift();
        }
        if (bot.path.length > 0) { tx = bot.path[0].x; ty = bot.path[0].y; }
    } else {
        bot.path = [];
        bot.pathTimer = 0;
    }
    var direction = atan2(ty - bot.y, tx - bot.x);
    var travelSpeed=bot.speed*(waterAt(bot.x,bot.y)?0.7:1);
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
    if (!botBlocked(bot.x + dx, bot.y + dy, 26, false)) {
        bot.x += dx;
        bot.y += dy;
        bot.stuck = 0;
    } else if (!botBlocked(bot.x + dx, bot.y, 26, false)) {
        bot.x += dx;
        bot.stuck++;
    } else if (!botBlocked(bot.x, bot.y + dy, 26, false)) {
        bot.y += dy;
        bot.stuck++;
    } else {
        bot.stuck++;
        var wa = direction + bot.strafe * 90;
        if (!botBlocked(bot.x + cos(wa) * bot.speed, bot.y + sin(wa) * bot.speed, 26, false)) {
            bot.x += cos(wa) * bot.speed;
            bot.y += sin(wa) * bot.speed;
        }
        if (bot.stuck > 12) { bot.pathTimer = 0; bot.strafe *= -1; bot.stuck = 0; }
    }
    if (bot.state !== "fight" && bot.state !== "retreat" && bot.state !== "rush") { bot.angle = direction; }
};

botFire = function(bot, target) {
    if (bot.weapon === "Fists" || bot.cooldown > 0 || bot.reloadFrames>0) { return; }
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
            bot.reloadFrames=st.rocket?135:st.ammo==="shell"?110:st.ammo==="large"?100:80;
            bot.reloadGun=held;
        }
        return;
    }
    if (st.heal || !botLineClear(bot.x, bot.y, target.x, target.y)) { return; }
    var ang = atan2(target.y - bot.y, target.x - bot.x);
    bot.angle = ang;
    var spread = st.spread * raritySpread[bot.rarity] + 1.1 + (1 - bot.hp/MAX_HP) * 0.6;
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
    held.clip--;
    bot.ammo=bot.ammoBag[st.ammo];
    bot.cooldown = max(1, round(st.cd * rarityCd[bot.rarity]));
    addParticles(bot.x + cos(ang) * st.muzzle, bot.y + sin(ang) * st.muzzle, 235, 210, 100, 3);
};

spawnNextZombieWave = function() {
    zombieWave++;
    var amount = min(24, 7 + zombieWave * 3);
    for (var z = 0; z < amount; z++) {
        var a = random(360);
        var radius = random(450, 690);
        var zzx = constrain(px + cos(a) * radius,-WORLD_HALF+50,WORLD_HALF-50);
        var zzy = constrain(py + sin(a) * radius,-WORLD_HALF+50,WORLD_HALF-50);
        var tries = 0;
        while (botBlocked(zzx, zzy, 29, false) && tries < 15) {
            a = random(360);
            zzx = constrain(px + cos(a) * radius,-WORLD_HALF+50,WORLD_HALF-50);
            zzy = constrain(py + sin(a) * radius,-WORLD_HALF+50,WORLD_HALF-50);
            tries++;
        }
        bots.push({
            id: nextBotID++, team: 1, isZombie: true, skin: skinIndex, x: zzx, y: zzy,
            hp: 65 + zombieWave * 8, shield: 0, weapon: "Fists", rarity: 0,
            ammo: 0, meds: 0, grenades: 0, speed: 2.3 + min(1.6, zombieWave * 0.1),
            vision: 700, name: "Zombie " + (z + 1), state: "rush",
            angle: random(360), target: null, lastX: zzx, lastY: zzy,
            goalX: px, goalY: py, path: [], pathTimer: 0,
            think: 0, cooldown: 0, alert: 0, strafe: random(1) < 0.5 ? -1 : 1,
            lastHitPlayer: false, wanderTimer: 0, stuck: 0,
            lastKnownX: zzx, lastKnownY: zzy, chaseTimer: 0
        });
    }
};

botNeedsLoot = function(bot) {
    if (bot.isZombie) { return false; }
    return bot.weapon==="Fists" || bot.ammo<45 || bot.meds<1 || bot.potions<1 || bot.inventory.length<4;
};
botSupplyGoal = function(bot,cx,cy,radius) {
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
squadSupplyGoal = function(bot,cx,cy,radius) {
    var chosen=null;
    var best=radius;
    for (var i=0;i<droppedItems.length;i++) {
        var item=droppedItems[i];
        var distance=dist(bot.x,bot.y,item.x,item.y);
        if (botWantsLoot(bot,item) && dist(cx,cy,item.x,item.y)<radius && distance<best && dist(item.x,item.y,stormX,stormY)<stormRadius-220) {
            chosen={x:item.x,y:item.y,range:18,state:"loot nearby"}; best=distance;
        }
    }
    if (chosen) { return chosen; }
    var supply=botSupplyGoal(bot,cx,cy,radius);
    if (supply) {
        if (dist(bot.x,bot.y,supply.x,supply.y)<78) {
            if (supply.opened!==undefined) { openSupplyChest(supply,true); }
            else {
                dropCrateLoot(supply.x,supply.y);
                for (var cr=crates.length-1;cr>=0;cr--) { if (crates[cr]===supply) { crates.splice(cr,1); break; } }
                worldCollisionDirty=true;
            }
            filterLoot();
        }
        return {x:supply.x,y:supply.y,range:58,state:"search supplies"};
    }
    return null;
};
squadGoal = function(bot,safe) {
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
botStormGoal = function(bot) {
    var distance=dist(bot.x,bot.y,stormX,stormY);
    var shrink=(!zombieMode && matchFrames>=stormDelay)?stormShrink:0;
    var future=max(240,stormRadius-shrink*240);
    var futureX=stormX;
    var futureY=stormY;
    if (!zombieMode && stormPlan.length>0 && (stormPhase==="GAS MOVING" || stormRemaining<600)) {
        var plan=stormPlan[min(stormRound-1,stormPlan.length-1)];
        var projected=constrain((matchFrames+300-plan.start-plan.wait)/plan.close,0,1);
        future=lerp(plan.r,plan.nr,projected);
        futureX=lerp(plan.x,plan.nx,projected);futureY=lerp(plan.y,plan.ny,projected);
        distance=dist(bot.x,bot.y,futureX,futureY);
    }
    var margin=bot.isZombie?160:340;
    if (distance<future-margin) { return null; }
    var direction=atan2(futureY-bot.y,futureX-bot.x);
    var safest=null;
    var score=1000000000;
    for (var compoundI=0;compoundI<compounds.length;compoundI++) {
        var c=compounds[compoundI];
        if (abs(bot.x-c.x)<c.r && abs(bot.y-c.y)<c.r) {
            var exits=[{x:c.x,y:c.y-c.r-100},{x:c.x,y:c.y+c.r+100},{x:c.x-c.r-100,y:c.y},{x:c.x+c.r+100,y:c.y}];
            for (var gate=0;gate<exits.length;gate++) {
                var exit=exits[gate];
                var gateScore=dist(bot.x,bot.y,exit.x,exit.y)+dist(exit.x,exit.y,stormX,stormY)*2;
                if (!botBlocked(exit.x,exit.y,30,true) && gateScore<score) { score=gateScore; safest=exit; }
            }
            if (safest && !botLineClear(bot.x,bot.y,stormX,stormY)) { return safest; }
            safest=null;score=1000000000;
        }
    }
    for (var offset=-70;offset<=70;offset+=35) {
        var angle=direction+offset;
        var travel=min(1200,max(380,distance-future+650));
        var x=constrain(bot.x+cos(angle)*travel,-WORLD_HALF+80,WORLD_HALF-80);
        var y=constrain(bot.y+sin(angle)*travel,-WORLD_HALF+80,WORLD_HALF-80);
        if (botBlocked(x,y,30,true)) { continue; }
        var candidate=dist(x,y,futureX,futureY)+(waterAt(x,y)?200:0)+(botLineClear(bot.x,bot.y,x,y)?0:100);
        if (candidate<score) { score=candidate; safest={x:x,y:y}; }
    }
    return safest || {x:futureX,y:futureY};
};
updateBots = function() {
    if (zombieMode && zombieIntermission > 0) {
        zombieIntermission--;
        if (zombieIntermission === 0) { spawnNextZombieWave(); }
    }
    for (var i = bots.length - 1; i >= 0; i--) {
        var bot = bots[i];
        if (bot.hp <= 0) { continue; }
        bot.cooldown = max(0, bot.cooldown - 1);
        bot.alert = max(0, bot.alert - 1);
        if (bot.reloadFrames>0) {
            bot.reloadFrames--;
            if (bot.reloadFrames===0 && bot.reloadGun && bot.weapon===bot.reloadGun.name) {
                var reloadType=weaponStats[bot.reloadGun.name].ammo;
                var rounds=min(clipCapacity(bot.reloadGun.name)-bot.reloadGun.clip,bot.ammoBag[reloadType]);
                bot.reloadGun.clip+=rounds;bot.ammoBag[reloadType]-=rounds;
            }
        }
        if (bot.isZombie) {
            bot.inventory=bot.inventory||[];
        } else { botPickup(bot); }
        if (dist(bot.x, bot.y, stormX, stormY) > stormRadius) {
            bot.hp -= 0.06;
            if (bot.hp <= 0) { bot.hp = 0.1; damageBot(bot, 1, false); continue; }
        }
        var escape=botStormGoal(bot);
        if (escape) { bot.healTimer=0; bot.squadGoal=null; }
        if (!escape && !bot.isZombie && bot.healTimer > 0) {
            bot.healTimer--;
            bot.state="healing";
            if (bot.healTimer===0) {
                for (var healingSlot=0;healingSlot<bot.inventory.length;healingSlot++) {
                    var healingItem=bot.inventory[healingSlot];
                    var data=consumableData[healingItem.name];
                    if (!data) { continue; }
                    if (data.heal>0 && bot.hp<MAX_HP*data.cap) {
                        bot.hp=min(MAX_HP*data.cap,bot.hp+data.heal);bot.meds--;consumeBotItem(bot,healingItem.name);break;
                    }
                    if (data.shield>0 && bot.shield<data.cap) {
                        bot.shield=min(data.cap,bot.shield+data.shield);bot.potions--;consumeBotItem(bot,healingItem.name);break;
                    }
                }
                addParticles(bot.x,bot.y,70,230,130,10);
            }
            continue;
        }
        if (!bot.isZombie && frameCount % 24 === (bot.id % 24)) {
            for (var chI=0;chI<treasureChests.length;chI++) {
                var chest=treasureChests[chI];
                if (!chest.opened && abs(bot.x-chest.x)<76 && abs(bot.y-chest.y)<76 &&
                    dist(bot.x,bot.y,chest.x,chest.y)<76) {
                    openSupplyChest(chest,true);
                    botPickup(bot);
                    break;
                }
            }
        }
        if (!escape && !bot.isZombie && bot.hp < MAX_HP*0.48 && bot.meds > 0 && bot.alert < 80) {
            bot.healTimer=90;
        }
        if (!escape && !bot.isZombie && bot.shield<60 && bot.potions>0 && bot.alert===0) {
            bot.healTimer=60;
        }
        bot.think--;
        if (bot.think <= 0 || !bot.target || (bot.target && bot.target.hp !== undefined && bot.target.hp <= 0)) {
            bot.target = findBotTarget(bot);
            bot.think = 14 + floor(random(10));
        }
        var target = bot.target;
        if (target && target.player) { target.x = px; target.y = py; }
        var targetVisible = target && botCanSee(bot, target);
        if (targetVisible) {
            bot.lastKnownX = target.x;
            bot.lastKnownY = target.y;
            bot.chaseTimer = 115;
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
        } else if (target && (targetVisible || bot.isZombie) && (bot.isZombie || bot.weapon !== "Fists" || dist(bot.x,bot.y,target.x,target.y)<70 || matchSettings.weaponSet===4)) {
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
                var desired = bot.weapon === "Sniper" ? 265 : 180;
                gx = target.x - cos(aim) * desired + cos(aim + 90) * side;
                gy = target.y - sin(aim) * desired + sin(aim + 90) * side;
            }
            if (dtarget < 332) {
                botFire(bot, target);
                if (bot.weapon === "Fists" && dtarget < 53 && bot.cooldown <= 0) {
                    if (target.player) { damagePlayer(bot.isZombie ? 7 : 3.5); }
                    else { damageBot(target, bot.isZombie ? 7 : 3.5, false, bot.id); }
                    bot.cooldown = 26;
                }
                if (bot.grenades > 0 && bot.cooldown === 0 && dtarget > 140 && dtarget < 290 && random(1) < 0.008) {
                    throwProjectile("Grenade", bot.x, bot.y, aim, bot.team, "bot",bot.id);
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
            if (bot.lootTimer <= 0 || bot.lootIndex >= droppedItems.length || (bot.lootIndex>=0 && !botWantsLoot(bot,droppedItems[bot.lootIndex]))) {
                bot.lootIndex = findBotLoot(bot);
                bot.lootTimer = 19 + floor(random(13));
            }
            var loot = bot.lootIndex;
            if (loot >= 0) {
                bot.state = "looting";
                gx = droppedItems[loot].x;
                gy = droppedItems[loot].y;
                range = 9;
            } else if (botCrateGoal(bot) && matchSettings.weaponSet!==4) {
                var supply=botCrateGoal(bot);
                bot.state="open crate";
                gx=supply.x;
                gy=supply.y;
                range=58;
                if (dist(bot.x,bot.y,gx,gy)<78) {
                    dropCrateLoot(gx,gy);
                    filterLoot();
                    for (var crI=crates.length-1;crI>=0;crI--) {
                        if (crates[crI]===supply) { crates.splice(crI,1); break; }
                    }
                    worldCollisionDirty=true;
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
        var squadDestination=squadGoal(bot,safe);
        if (squadDestination && bot.state!=="fight" && bot.state!=="retreat" && bot.state!=="rush" && bot.state!=="escape storm") {
            gx=squadDestination.x;
            gy=squadDestination.y;
            range=squadDestination.range;
            bot.state=squadDestination.state;
        }
        botMoveToward(bot, gx, gy, range);
    }
};
drawFighter = function(x,y,angle,weapon,skin,rec,flash,left,right,isZombie) {
    var useSkin = skinRGB[skin] || skinRGB[0];
    var skinColor = isZombie ? color(105,183,89) : color(useSkin[0],useSkin[1],useSkin[2]);
    pushMatrix();
    translate(x,y);
    noStroke();
    fill(0,0,0,40);
    ellipse(4,6,bodySize*1.1,bodySize*1.1);
    rotate(angle);
    stroke(42,45,38);
    strokeWeight(4);
    fill(skinColor);
    if (weapon === "Glock") {
        ellipse(22-rec,-10,handSize*0.85,handSize*0.85);
        ellipse(26-rec,10,handSize*0.85,handSize*0.85);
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
        stroke(42,45,38);
        strokeWeight(4);
        fill(skinColor);
        ellipse(st.h1x-rec,9,handSize*0.85,handSize*0.85);
        ellipse(st.h2x-rec,st.h2y,handSize*0.85,handSize*0.85);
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
resolveFighterCollisions = function() {
    var rad = bodySize / 2;
    for (var i=0;i<bots.length;i++) {
        var a=bots[i];
        if (a.hp<=0) {continue;}
        for (var j=i+1;j<bots.length;j++) {
            var b=bots[j];
            if (b.hp<=0) {continue;}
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

drawBots = function() {
    for (var i=0;i<bots.length;i++) {
        var bot=bots[i];
        if (!nearView(bot.x,bot.y,90)) {continue;}
        noFill();stroke(bot.team===0?color(55,215,250,210):color(239,85,81,190));strokeWeight(3);
        ellipse(bot.x,bot.y,67,67);
        drawFighter(bot.x,bot.y,bot.angle,bot.weapon,bot.skin,0,bot.cooldown>2 && bot.cooldown<6?2:0,0,0,bot.isZombie);
        if (dist(bot.x,bot.y,px,py)<450 &&
            (bot.team===0 || botLineClear(px,py,bot.x,bot.y))) {
            noStroke();
            fill(20,27,32,200);
            rect(bot.x-28,bot.y-47,56,9,2);
            fill(bot.team===0?color(82,224,229):color(240,96,91));
            rect(bot.x-27,bot.y-46,54*max(0,bot.hp)/MAX_HP,7,1);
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

updateStorm = function() {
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
    if (dist(px,py,stormX,stormY)>stormRadius) { damagePlayer(0.06+stormRound*0.025); }
};
drawStormRing = function() {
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

updateThrowables = function() {
    for (var i = thrownItems.length - 1; i >= 0; i--) {
        var p = thrownItems[i];
        if (!botBlocked(p.x + p.vx, p.y + p.vy, 9, false)) {
            p.x += p.vx;
            p.y += p.vy;
        } else { p.vx *= -0.35; p.vy *= -0.35; }
        p.vx *= 0.977;
        p.vy *= 0.977;
        p.fuse--;
        if (p.fuse <= 0) {
            if (p.name === "Impulse") {
                blasts.push({ x: p.x, y: p.y, r: 115, life: 1.0 });
                for (var b = 0; b < bots.length; b++) {
                    var bot = bots[b];
                    var dis = dist(p.x, p.y, bot.x, bot.y);
                    if (dis < 115 && dis > 0) {
                        var ang = atan2(bot.y - p.y, bot.x - p.x);
                        var push = 165 * (1 - dis / 145);
                        if (!botBlocked(bot.x + cos(ang) * push, bot.y + sin(ang) * push, 26, false)) {
                            bot.x += cos(ang) * push;
                            bot.y += sin(ang) * push;
                        }
                    }
                }
                var pd = dist(p.x, p.y, px, py);
                if (pd < 115 && pd > 0) {
                    var pa = atan2(py - p.y, px - p.x);
                    var pushPlayer = 150 * (1 - pd / 145);
                    px += cos(pa) * pushPlayer;
                    py += sin(pa) * pushPlayer;
                    collideHouses();
    var terrainCell=getWorldCell(px,py);
    if (terrainCell) {
        for (var fenceI=0;fenceI<terrainCell.barriers.length;fenceI++) { pushOutOfRect(terrainCell.barriers[fenceI]); }
    }
    for (var wallI=0;wallI<builtWalls.length;wallI++) { pushOutOfRect(builtWalls[wallI]); }
                }
                addParticles(p.x, p.y, 65, 215, 255, 22);
            } else {
                explode(p.x, p.y, 122, 45, p.team, p.source,p.ownerId);
            }
            thrownItems.splice(i, 1);
        }
    }
};

drawThrownItems = function() {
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

drawCombatHUD = function() {
    noStroke();
    var t = 224;
    if (mouseX < width/2 && mouseY < height/2) {t = 20;}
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
    var leftEnemies = 0;
    for (var i = 0; i < bots.length; i++) {
        if (bots[i].team !== 0) { leftEnemies++; }
    }
    gameText((selectedMode === "50v50" ? "BLUE: " + (bots.length-leftEnemies+1) + "  RED: " + leftEnemies : zombieMode ? "Wave " + zombieWave + ": " + leftEnemies : "Players left: " + (bots.length + 1)) +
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

drawEndScreen = function() {
    background(22, 30, 43);
    drawOutlinedText(gameResult, GAME_W / 2, 170, gameResult === "ELIMINATED" ? 38 : 31);
    drawOutlinedText(nickname, GAME_W / 2, 235, 24);
    drawOutlinedText("Eliminations: " + playerKills, GAME_W / 2, 280, 22);
    drawOutlinedText("Battle pass level " + (floor(totalXP / 200) + 1), GAME_W / 2, 315, 16);
    drawButton(180, 390, 240, 46, "Play Again", overRect(180, 390, 240, 46));
    drawButton(180, 450, 240, 46, "Back to Menu", overRect(180, 450, 240, 46));
};

returnToMenu = function() {
    inMenu = true;
    screen = "home";
    keys = [];
};
wallPreview = function() {
    var wx=px+(gameMouseX-GAME_W/2)/zoomFactor;
    var wy=py+(gameMouseY-GAME_H/2)/zoomFactor;
    var w=buildVertical?18:112;
    var h=buildVertical?112:18;
    return {x:round(wx/28)*28-w/2,y:round(wy/28)*28-h/2,w:w,h:h};
};
canPlaceWall = function(w) {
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
placeWall = function() {
    var w=wallPreview();
    if (!canPlaceWall(w)) { promptMessage="Need 10 resources and clear ground within 230!"; promptTimer=80; return; }
    if (buildStone) { stoneCount-=10; } else { woodCount-=10; }
    w.stone=buildStone;
    w.hp=buildStone?120:65;
    builtWalls.push(w);
};
drawBuiltWalls = function() {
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
drawPause = function() {
    background(20,28,39);
    drawOutlinedText("PAUSED",300,135,40);
    drawOutlinedText("P / ESC to resume",300,193,16);
    drawButton(180,245,240,48,"Resume",overRect(180,245,240,48));
    drawButton(180,315,240,48,"Restart match",overRect(180,315,240,48));
    drawButton(180,385,240,48,"Back to menu",overRect(180,385,240,48));
};

runGame = function() {
    if (gameResult !== "") { drawEndScreen(); return; }
    matchFrames++;
    filterLoot();
    if (!botsMade) { makeBots(); }
    zoomFactor = (keys[90] && inventory[activeSlot].name === "Sniper") ? matchSettings.sniperZoom : 1;
    var camX = (GAME_W / 2) - px * zoomFactor;
    var camY = (GAME_H / 2) - py * zoomFactor;
    if (hurtFlash > 0) { hurtFlash--; }
    updateStorm();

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
    if (moveLength>0) {
        var swimSpeed=waterAt(px,py)?0.62:1;
        px+=moveX*playerSpeed*swimSpeed/moveLength;
        py+=moveY*playerSpeed*swimSpeed/moveLength;
    }

    for (var i = 0; i < trees.length; i++) {
        var t = trees[i];
        if (abs(px - t.x) > 165 || abs(py - t.y) > 165) { continue; }
        var dTree = dist(px, py, t.x, t.y);
        var minTreeDist = (bodySize / 2) + (t.r * 0.7);

        if (dTree < minTreeDist) {
            var pushAngleT = atan2(py - t.y, px - t.x);
            px = t.x + cos(pushAngleT) * minTreeDist;
            py = t.y + sin(pushAngleT) * minTreeDist;
        }
    }

    for (var j = 0; j < rocks.length; j++) {
        var rk = rocks[j];
        if (abs(px - rk.x) > 125 || abs(py - rk.y) > 125) { continue; }
        var dRock = dist(px, py, rk.x, rk.y);
        var minRockDist = (bodySize / 2) + (rk.r * 0.8);

        if (dRock < minRockDist) {
            var pushAngleR = atan2(py - rk.y, px - rk.x);
            px = rk.x + cos(pushAngleR) * minRockDist;
            py = rk.y + sin(pushAngleR) * minRockDist;
        }
    }

    for (var c = 0; c < crates.length; c++) {
        var cr = crates[c];
        if (abs(px - cr.x) > 90 || abs(py - cr.y) > 90) { continue; }
        var dCrate = dist(px, py, cr.x, cr.y);
        var minCrateDist = (bodySize / 2) + (cr.s / 2);

        if (dCrate < minCrateDist) {
            var pushAngleC = atan2(py - cr.y, px - cr.x);
            px = cr.x + cos(pushAngleC) * minCrateDist;
            py = cr.y + sin(pushAngleC) * minCrateDist;
        }
    }

    for (var a = 0; a < ammoCrates.length; a++) {
        var ac = ammoCrates[a];
        if (abs(px - ac.x) > 90 || abs(py - ac.y) > 90) { continue; }
        var dAmmo = dist(px, py, ac.x, ac.y);
        var minAmmoDist = (bodySize / 2) + (ac.s / 2);

        if (dAmmo < minAmmoDist) {
            var pushAngleA = atan2(py - ac.y, px - ac.x);
            px = ac.x + cos(pushAngleA) * minAmmoDist;
            py = ac.y + sin(pushAngleA) * minAmmoDist;
        }
    }

    collideHouses();
    px = constrain(px, -WORLD_HALF + bodySize / 2, WORLD_HALF - bodySize / 2);
    py = constrain(py, -WORLD_HALF + bodySize / 2, WORLD_HALF - bodySize / 2);

    camX=GAME_W/2-px*zoomFactor;
    camY=GAME_H/2-py*zoomFactor;
    var heldItem = inventory[activeSlot];
    var heldName = heldItem.name;
    var heldRarity = heldItem.rarity;
    var isHoldingGun = (weaponStats[heldName] !== undefined);
    var heldStats = weaponStats[heldName];
    if (isHoldingGun) { loadClip(heldItem); }
    var wantsAction = !buildMode && reloadFrames===0 && useFrames===0 && (keys[32] || (mouseIsPressed && dragSlot < 0 && gameMouseY < GAME_H - 80));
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
                    particles.push({
                        x: px + cos(angleAim) * 18,
                        y: py + sin(angleAim) * 18,
                        vx: cos(casingAngle) * random(2, 4),
                        vy: sin(casingAngle) * random(2, 4),
                        size: 3,
                        r: 240, g: 190, b: 60,
                        life: 1.0, decay: 0.08
                    });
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
        punchProgress += 0.16;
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

    if (isPunching && punchProgress >= 0.3 && punchProgress <= 0.7 && !hasHitTarget && !isHoldingGun) {
        var activeOffset = (activeHand === 0) ? leftOffset : rightOffset;
        var activeHandY = (activeHand === 0) ? -20 : 20;
        var fistLocalX = 20 + activeOffset;

        var fistWorldX = px + cos(angle) * fistLocalX - sin(angle) * activeHandY;
        var fistWorldY = py + sin(angle) * fistLocalX + cos(angle) * activeHandY;

        for (var i = trees.length - 1; i >= 0; i--) {
            var tr = trees[i];
            var fistDistT = dist(fistWorldX, fistWorldY, tr.x, tr.y);

            if (fistDistT <= tr.r + (handSize / 2)) {
                tr.health -= 1;
                tr.hitTimer = 6;
                hasHitTarget = true;
                addParticles(fistWorldX, fistWorldY, 38, 168, 88, 6);

                if (tr.health <= 0) {
                    woodCount += 10;
                    addParticles(tr.x, tr.y, 140, 90, 40, 16);
                    worldCollisionDirty = true; trees.splice(i, 1);
                }
                break;
            }
        }

        if (!hasHitTarget) {
            for (var j = rocks.length - 1; j >= 0; j--) {
                var rkObj = rocks[j];
                var fistDistR = dist(fistWorldX, fistWorldY, rkObj.x, rkObj.y);

                if (fistDistR <= rkObj.r + (handSize / 2)) {
                    rkObj.health -= 1;
                    rkObj.hitTimer = 6;
                    hasHitTarget = true;
                    addParticles(fistWorldX, fistWorldY, 150, 165, 180, 6);

                    if (rkObj.health <= 0) {
                        stoneCount += 10;
                        addParticles(rkObj.x, rkObj.y, 112, 132, 153, 16);
                        worldCollisionDirty = true; rocks.splice(j, 1);
                    }
                    break;
                }
            }
        }

        if (!hasHitTarget) {
            for (var k = crates.length - 1; k >= 0; k--) {
                var crObj = crates[k];
                var fistDistC = dist(fistWorldX, fistWorldY, crObj.x, crObj.y);

                if (fistDistC <= (crObj.s / 2) + (handSize / 2)) {
                    crObj.health -= 1;
                    crObj.hitTimer = 6;
                    hasHitTarget = true;
                    addParticles(fistWorldX, fistWorldY, 229, 162, 93, 6);

                    if (crObj.health <= 0) {
                        dropCrateLoot(crObj.x, crObj.y);
                        addParticles(crObj.x, crObj.y, 220, 142, 74, 18);
                        worldCollisionDirty = true; crates.splice(k, 1);
                        promptMessage = "Destroyed Crate!";
                        promptTimer = 80;
                    }
                    break;
                }
            }
        }

        if (!hasHitTarget) {
            for (var m = ammoCrates.length - 1; m >= 0; m--) {
                var acObj = ammoCrates[m];
                var fistDistA = dist(fistWorldX, fistWorldY, acObj.x, acObj.y);

                if (fistDistA <= (acObj.s / 2) + (handSize / 2)) {
                    acObj.health -= 1;
                    acObj.hitTimer = 6;
                    hasHitTarget = true;
                    addParticles(fistWorldX, fistWorldY, 46, 180, 90, 6);

                    if (acObj.health <= 0) {
                        dropAmmoLoot(acObj.x, acObj.y);
                        addParticles(acObj.x, acObj.y, 46, 180, 90, 18);
                        worldCollisionDirty = true; ammoCrates.splice(m, 1);
                        promptMessage = "Destroyed Ammo Crate!";
                        promptTimer = 80;
                    }
                    break;
                }
            }
        }
        if (!hasHitTarget) {
            for (var fistBot = 0; fistBot < bots.length; fistBot++) {
                if (bots[fistBot].team !== 0 && bots[fistBot].hp > 0 && dist(fistWorldX, fistWorldY, bots[fistBot].x, bots[fistBot].y) < 35) {
                    damageBot(bots[fistBot], 4, true);
                    hasHitTarget = true;
                    break;
                }
            }
        }
    }

    updateBots();
    updateThrowables();
    resolveFighterCollisions();
    pushMatrix();
    translate(camX, camY);
    scale(zoomFactor);

    drawGround();

    drawHouses();
    drawBuiltWalls();

    for (var i = 0; i < trees.length; i++) {
        if (trees[i].hitTimer > 0) {
            trees[i].hitTimer--;
        }
        if (nearView(trees[i].x, trees[i].y, 130)) { drawTree(trees[i]); }
    }

    for (var j = 0; j < rocks.length; j++) {
        if (rocks[j].hitTimer > 0) {
            rocks[j].hitTimer--;
        }
        if (nearView(rocks[j].x, rocks[j].y, 100)) { drawRock(rocks[j]); }
    }

    for (var k = 0; k < crates.length; k++) {
        if (crates[k].hitTimer > 0) {
            crates[k].hitTimer--;
        }
        if (nearView(crates[k].x, crates[k].y, 70)) { drawCrate(crates[k]); }
    }

    for (var m = 0; m < ammoCrates.length; m++) {
        if (ammoCrates[m].hitTimer > 0) {
            ammoCrates[m].hitTimer--;
        }
        if (nearView(ammoCrates[m].x, ammoCrates[m].y, 70)) { drawAmmoCrate(ammoCrates[m]); }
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
    drawFighter(px,py,angle,heldName,skinIndex,recoil,muzzleFlashTimer,leftOffset,rightOffset,false);

    for (var bIdx = 0; bIdx < bushes.length; bIdx++) {
        var b = bushes[bIdx];
        var isPlayerInside = dist(px, py, b.x, b.y) < b.r;
        if (nearView(b.x,b.y,b.r+25)) { drawBush(b, isPlayerInside); }
    }

    drawRoofs(true);
    drawStormRing();

    popMatrix();
    noStroke();
    var t = 210;
    if (mouseX < width/2 && mouseY < height/2) {
        t = 20;
    }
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
    else { drawOutlinedText("R: reload  P: pause  Q: build  C: "+orderNames[squadOrder]+"  X: drop",300,515,12); }

    drawMinimap();
    drawCombatHUD();
    drawActionHUD();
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
drawPlane = function(x, y, ang, sc, isShadow) {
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
        fill(118, 192, 204);
        ellipse(48, 0, 30, 20);
    }

    popMatrix();
};

drawSkydiver = function(x, y, sc, chute) {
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
    fill(skinRGB[skinIndex][0], skinRGB[skinIndex][1], skinRGB[skinIndex][2]);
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

updateDrop = function() {
    if (phase === "plane") {
        planeX += cos(planeAngle) * planeSpeed;
        planeY += sin(planeAngle) * planeSpeed;
        planeTravel += planeSpeed;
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

        fvx += (tx - fvx) * 0.08;
        fvy += (ty - fvy) * 0.08;
        fx += fvx;
        fy += fvy;
        fallTimer++;

        if (fallTimer >= fallTotal) {
            fx = constrain(fx,-WORLD_HALF+80,WORLD_HALF-80);
            fy = constrain(fy,-WORLD_HALF+80,WORLD_HALF-80);
            phase = "ground";
            promptMessage = "Landed! Find a weapon!";
            promptTimer = 100;
            addParticles(fx, fy, 235, 235, 235, 14);
            var landingGun = randomWeaponName();
            droppedItems.push({x:fx+75,y:fy,type:"weapon",name:landingGun,rarity:randomRarity()});
            droppedItems.push({x:fx-45,y:fy+65,type:"ammo",ammoType:weaponStats[landingGun].ammo,amount:60});
            droppedItems.push({x:fx-65,y:fy-60,type:"special",name:"Medkit",rarity:0});
        }
    }

    px = fx;
    py = fy;
};

drawDrop = function() {
    var camX = (GAME_W / 2) - fx;
    var camY = (GAME_H / 2) - fy;

    pushMatrix();
    translate(camX, camY);

    drawGround();

    drawHouses();

    for (var i = 0; i < trees.length; i++) {
        if (nearView(trees[i].x, trees[i].y, 130)) { drawTree(trees[i]); }
    }

    for (var j = 0; j < rocks.length; j++) {
        if (nearView(rocks[j].x, rocks[j].y, 100)) { drawRock(rocks[j]); }
    }

    for (var k = 0; k < crates.length; k++) {
        if (nearView(crates[k].x, crates[k].y, 70)) { drawCrate(crates[k]); }
    }

    for (var m = 0; m < ammoCrates.length; m++) {
        if (nearView(ammoCrates[m].x, ammoCrates[m].y, 70)) { drawAmmoCrate(ammoCrates[m]); }
    }

    drawChests();
    for (var n = 0; n < bushes.length; n++) {
        if (nearView(bushes[n].x,bushes[n].y,bushes[n].r+25)) {
            drawBush(bushes[n], false);
        }
    }

    drawRoofs(false);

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
    if (paused) { drawPause(); return; }
    if (phase === "ground") {
        runGame();
    } else {
        updateDrop();
        drawDrop();
    }
};

}; // Game
var menuKeyPressed = function() {
    if (!editingName) { return; }
    if (keyCode === 13) {
        if (nickname.length === 0) { nickname = "Player"; }
        editingName = false;
        return;
    }
    if (keyCode === 8) {
        nickname = nickname.substring(0, nickname.length - 1);
        return;
    }
    var typed = typeof key === "number" ? String.fromCharCode(key) : "" + key;
    if (typed.length === 1 && nickname.length < 13 &&
        ((typed >= "a" && typed <= "z") || (typed >= "A" && typed <= "Z") ||
         (typed >= "0" && typed <= "9") || typed === " " || typed === "_" || typed === "-")) {
        nickname += typed;
    }
};

var menuMousePressed = function() {
    if (screen === "settings") {
        if (overRect(backX,backY,backW,backH)) { screen="home"; }
        for (var setting=0;setting<4;setting++) {
            if (overRect(250,130+setting*78,285,48)) {
                if (setting===0) { matchSettings.weaponSet=(matchSettings.weaponSet+1)%5; }
                if (setting===1) { matchSettings.health=matchSettings.health===200?50:matchSettings.health===50?100:200; }
                if (setting===2) { matchSettings.ammoScale=matchSettings.ammoScale===3?1:matchSettings.ammoScale+1; }
                if (setting===3) { matchSettings.sniperZoom=matchSettings.sniperZoom===0.66?0.5:matchSettings.sniperZoom===0.5?0.8:0.66; }
            }
        }
        return;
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
    if (inMenu) { menuKeyPressed(); }
    else { gameKeyPressed(); }
};
keyReleased = function() {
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
