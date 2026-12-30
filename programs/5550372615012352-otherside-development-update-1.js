/*
    Welcome to the first development update! I do plan on making more of these so tell me what you think!
    
    Link to the demo: https://www.khanacademy.org/computer-programming/otherside-demo/4676868706582528
*/
























var f = createFont("Arial Bold");
var fb = createFont("Arial Black");
textFont(f, 25);
textAlign(CENTER, TOP);

// {
background(0, 0);
fill(0, 160, 0);
noStroke();
beginShape();
vertex(0, 400);
vertex(0, 200);
bezierVertex(100, 150, 150, 200, 300, 250);
bezierVertex(360, 270, 350, 250, 400, 230);
vertex(400, 400);
endShape();
var normalImg0 = get();

background(0, 0);
beginShape();
vertex(0, 400);
vertex(0, 230);
bezierVertex(40, 220, 80, 250, 100, 280);
bezierVertex(120, 310, 150, 310, 170, 300);
bezierVertex(200, 292, 210, 280, 230, 290);
bezierVertex(250, 300, 300, 250, 400, 200);
vertex(400, 400);
endShape();
var normalImg1 = get();

background(0, 0);
fill(30, 70, 0);
noStroke();
beginShape();
vertex(0, 400);
vertex(0, 200);
bezierVertex(100, 150, 150, 200, 300, 250);
bezierVertex(360, 270, 350, 250, 400, 230);
vertex(400, 400);
endShape();
var sunsetImg0 = get();

background(0, 150, 200);
for (var i = 0; i < 400; i ++) {
    fill(lerpColor(color(0, 150, 200), color(201, 90, 0), min(i/300, 1)));
    rect(0, i, 400, 1);
}
var sunsetSky = get();

background(0, 0, 50);
for (var i = 0; i < random(25, 50); i ++) {
    fill(random(200, 255), random(200, 255), random(200, 255));
    var s = random(1, 5);
    ellipse(random(5, 395), random(5, 395), s, s);
}
var nightSky = get();

background(0, 0);
fill(70, 80, 70);
noStroke();
for (var i = 0; i < 250; i ++) {
    fill(lerpColor(color(100, 100, 120), color(70, 80, 70), i/125));
    pushMatrix();
        translate(0, i);
        beginShape();
        vertex(0, 400);
        vertex(0, 200);
        bezierVertex(100, 150, 150, 200, 300, 250);
        bezierVertex(360, 270, 350, 250, 400, 230);
        vertex(400, 400);
        endShape();
    popMatrix();
}
var rainImg0 = get();
// } Images
function grass(x, y, sides, corners) {
    fill(100, 80, 0);
    rect(x, y, 20, 20);
    fill(0, 200, 0);
    if (sides[0]) {
        rect(x, y, 20, 5);
        triangle(x, y, x, y + 10, x + 5, y + 4);
        triangle(x + 2, y, x + 8, y + 10, x + 12, y);
        triangle(x + 20, y, x + 20, y + 10, x + 9, y + 4);
    }
    if (sides[1]) {
        rect(x + 15, y, 5, 20);
        triangle(x + 20, y, x + 12, y, x + 16, y + 5);
        triangle(x + 20, y + 2, x + 10, y + 8, x + 20, y + 12);
        triangle(x + 20, y + 20, x + 12, y + 20, x + 16, y + 12);
    }
    if (sides[2]) {
        rect(x, y + 15, 20, 5);
        triangle(x + 20, y + 20, x + 20, y + 10, x + 15, y + 16);
        triangle(x + 18, y + 20, x + 9, y + 10, x + 6, y + 20);
        triangle(x, y + 20, x, y + 10, x + 8, y + 16);
    }
    if (sides[3]) {
        rect(x, y, 5, 20);
        triangle(x, y + 20, x + 9, y + 20, x + 4, y + 15);
        triangle(x, y + 20, x + 10, y + 15, x, y + 8);
        triangle(x, y, x + 9, y, x + 4, y + 8);
    }
    if (corners[0]) {
        triangle(x, y, x + 9, y, x, y + 6);
        triangle(x + 6, y, x, y + 10, x, y);
    }
    if (corners[1]) {
        triangle(x + 20, y, x + 14, y, x + 20, y + 10);
        triangle(x + 20, y, x + 12, y, x + 20, y + 7);
    }
    if (corners[2]) {
        triangle(x, y + 20, x + 5, y + 20, x, y + 9);
        triangle(x, y + 20, x + 9, y + 20, x, y + 15);
    }
    if (corners[3]) {
        triangle(x + 20, y + 20, x + 14, y + 20, x + 20, y + 10);
        triangle(x + 20, y + 20, x + 12, y + 20, x + 20, y + 14);
        triangle(x + 15, y + 20, x + 20, y + 14, x + 14, y + 14);
    }
}
function background1() {
    background(0, 200, 255);
    image(normalImg0, 0, 0);
}
var confettis = [];
function Confetti(x, y, w, h, col) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.col = col;
    this.rx = random(360);
    this.ry = random(360);
    this.rz = random(360);
    this.xV = random(-2, 2);
    this.yV = random(3, 5);
    this.rxV = random(-5, 5);
    this.ryV = random(-5, 5);
    this.rzV = random(-5, 5);
    this.draw = function() {
        fill(this.col);
        pushMatrix();
        translate(this.x, this.y);
        scale(sin(this.rx), sin(this.ry));
        rotate(this.rz);
        rect(-this.w/2, -this.h/2, this.w, this.h);
        popMatrix();
        this.x += this.xV;
        this.y += this.yV;
        this.rx += this.rxV;
        this.ry += this.ryV;
        this.rz += this.rzV;
    };
}
var particles = [];
function Particle(x, y, xV, yV, type, life) {
    this.x = x;
    this.y = y;
    this.xV = xV;
    this.yV = yV;
    this.type = type;
    this.life = life;
    this.draw = function() {
        switch(this.type) {
            case 0:
                fill(150, 150, 250, 100);
                ellipse(this.x, this.y, 4, 4);
            break;
        }
    };
    this.update = function() {
        this.x += this.xV;
        this.y += this.yV;
        this.life --;
    };
}
var sceneTime = 0;
var switchDemoBg = createGraphics(400, 400, 1);
switchDemoBg.background(0, 200, 255);
switchDemoBg.image(normalImg0, -298, 0);
switchDemoBg.image(normalImg1, 102, 0);
switchDemoBg.fill(255, 0, 0);
switchDemoBg.rect(192.5, 365, 15, 15);

var lv3Old = [
    "                                               b",
    "                                               b",
    "                                               b",
    "                                               b",
    "                                               b",
    "                                               b",
    "                                               b",
    "                                               b",
    "                                                ",
    " bbbbbbbbbbb          bbbbbb            bbbbbbbb",
    "       bbbbb          bbbbbb            bbbbbbbb",
    "bbbbbb bbbbb          bbbbbb            bbbbbbbb",
    "bbbb   bbbbb          bbbbbb            bbbbbbbb",
    "bbbb bbbbbbb          bbbbbb            bbbbbbbb",
    "bbbb    bbbb          bbbbbb            bbbbbbbb",
    "bbbbbbb bbbb          bbbbbb            bbbbbbbb",
    "bbbbbbb               bbbbbb            bbbbbbbb",
    "bbbbbbbbbbbb          bbbbbb            bbbbbbbb",
    "bbbbbbbbbbbb          bbbbbb^^^^^^^^^^^^bbbbbbbb",
    "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
];
var lv3New = [
    "                                                ",
    "                                                ",
    "                                                ",
    "                                                ",
    "                                                ",
    "                                                ",
    "                                                ",
    "                                                ",
    "                                                ",
    "                                               b",
    "                                               b",
    "                                               b",
    "                                        bbbbbbbb",
    "                      bbbbbb            bbbbbbbb",
    "                      bbbbbb            bbbbbbbb",
    "b                     bbbbbb            bbbbbbbb",
    "b                     bbbbbb            bbbbbbbb",
    "bbbbbbbbbbbb          bbbbbb            bbbbbbbb",
    "bbbbbbbbbbbb          bbbbbb^^^^^^^^^^^^bbbbbbbb",
    "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
];

var npcs = [];
function NPC(x, y, type) {
    this.x = x;
    this.y = y;
    this.xV = 0;
    this.yV = 0;
    this.keys = [];
    this.type = type;
    this.doPhysics = true;
    this.mouth = 0; // 0 = neutral, 1 = happy, -1 = sad
    this.eyes = 0; // 0 = normal, 1 = happy, -1 = angry
    this.faceOffset = 0;
    this.doFaceOffset = false;
    this.sequence = -1;
    this.sequenceTime = 0;
    this.sequenceIndex = -1;
    this.timeSinceGrounded = 10;
    this.draw = function() {
        if (this.type === 0) {
            fill(0);
            rect(this.x, this.y, 15, 15);
            
            var faceOffset = this.doFaceOffset ? this.faceOffset : this.xV;
            fill(255);
            ellipse(this.x + 4.5 + faceOffset, this.y + 4, 4, 4);
            ellipse(this.x + 11.5 + faceOffset, this.y + 4, 4, 4);
            rect(this.x + 3 + faceOffset, this.y + 10, 9, 1);
        }
    };
    this.update = function() {
        if (this.keys[LEFT] && !this.keys[RIGHT]) {
            this.xV -= 0.25;
        } else if (this.keys[RIGHT] && !this.keys[LEFT]) {
            this.xV += 0.25;
        } else {
            if (this.xV > 0) {
                this.xV -= 0.5;
            }
            if (this.xV < 0) {
                this.xV += 0.5;
            }
            if (abs(this.xV) < 0.5) {
                this.xV = 0;
            }
        }
        this.xV = constrain(this.xV, -3, 3);
        this.x += this.xV;
        
        if (this.keys[UP]) {
            this.yV = -4;
            this.keys[UP] = false;
        }
        this.yV += 0.15;
        this.y += this.yV;
        this.timeSinceGrounded ++;
    };
}


function scene1() {
    background1();
    pushMatrix();
    translate(0, 300);
    scale(5);
    for (var i = 0; i < 4; i ++) {
        grass(0 + i*20, 0, [1], []);
    }
    popMatrix();
    fill(255, 0, 0);
    rect(100, 225, 75, 75);
    fill(0);
    rect(225, 225, 75, 75);
    fill(255);
    ellipse(245, 245, 20, 20);
    ellipse(280, 245, 20, 20);
    noFill();
    stroke(255);
    strokeWeight(2);
    arc(262.5, 272.5, 40, 25, 0, 180);
    noStroke();
    fill(255);
    text("Otherside development update\n#1", 200, 40);
    textSize(15);
    text("Click to continue", 200, 370);
}
function scene2() {
    background1();
    fill(255);
    textAlign(CENTER, CENTER);
    text("Hello!\nThe scale of this project has\nbecome much bigger than I\noriginally intended, so I decided\nto make these development\nupdates to show you what I've\nbeen working on.", 200, 200);
}
function scene3() {
    background1();
    fill(255);
    text("First of all...", 200, 20);
}
function scene4() {
    background1();
    fill(255);
    text("First of all...\nGrass now has corners!!!!!", 200, 20);
    pushMatrix();
    translate(200, 200);
    scale(1.8);
    grass(-10, -10, [], [1, 1, 1, 1]);
    grass(-30, -10, [1, 0, 1, 1], []);
    grass(10, -10, [1, 1, 1, 0], []);
    grass(-10, -30, [1, 1, 0, 1], []);
    grass(-10, 10, [0, 1, 1, 1], []);
    popMatrix();
    
    confettis.push(new Confetti(random(400), -50, random(20, 40), random(10, 20), color(random(255), random(255), random(255))));
    for (var i = 0; i < confettis.length; i ++) {
        confettis[i].draw();
        if (confettis[i].y > 420) {
            confettis.splice(i, 1);
            i --;
        }
    }
}
function scene5() {
    background1();
    fill(255);
    textAlign(CENTER, CENTER);
    text("Alright let's get\ninto the interesting stuff.", 200, 200);
}
function scene6() {
    background1();
    fill(0, sceneTime*8.5 - 600);
    rect(0, 0, 400, 400);
    fill(255);
    textAlign(CENTER, CENTER);
    text("There's a new animation for\ngoing to the otherside.", 200, 200);
}
function scene7() {
    background(0);
    image(switchDemoBg, 25, 175, 150, 150);
    image(switchDemoBg, 225, 175, 150, 150);
    for (var i = 0; i < 21; i ++) {
        pushMatrix();
        translate(25, 175);
        scale(0.375);
        grass(i*20 - 14, 380, [1], []);
        popMatrix();
        pushMatrix();
        translate(225, 175);
        scale(0.375);
        grass(i*20 - 14, 380, [1], []);
        popMatrix();
    }
    
    var cycleTime = sceneTime % 240;
    if (cycleTime > 30 && cycleTime <= 150) {
        fill(0);
        rect(25, 175, 150, 150);
        fill(255);
        rect(25, 317.5, 150, 7.5);
        rect(97.1875, 311.875, 5.625, 5.625);
        for (var i = 0; i < 9; i ++) {
            triangle(i*7.5 + 19.75, 318.5, i*7.5 + 27.25, 318.5, i*7.5 + 23.5, 311);
        }
        fill(255, 510 - (cycleTime - 30)*8.5);
        rect(25, 175, 150, 150);
    }
    if (cycleTime > 150 && cycleTime <= 210) {
        fill(255, 510 - (cycleTime - 150)*8.5);
        rect(25, 175, 150, 150);
    }
    if (cycleTime > 30 && cycleTime <= 150) {
        fill(0, (cycleTime - 30)*8.5);
        rect(225, 175, 150, 150);
        fill(255, (cycleTime - 30)*8.5);
        rect(225, 317.5, 150, 7.5);
        rect(297.1875, 311.875, 5.625, 5.625);
        for (var i = 0; i < 9; i ++) {
            triangle(i*7.5 + 219.75, 318.5, i*7.5 + 227.25, 318.5, i*7.5 + 223.5, 311);
        }
    }
    if (cycleTime > 150 && cycleTime <= 180) {
        fill(0, 255 - (cycleTime - 150)*8.5);
        rect(225, 175, 150, 150);
        fill(255, 255 - (cycleTime - 150)*8.5);
        rect(225, 317.5, 150, 7.5);
        rect(297.1875, 311.875, 5.625, 5.625);
        for (var i = 0; i < 9; i ++) {
            triangle(i*7.5 + 219.75, 318.5, i*7.5 + 227.25, 318.5, i*7.5 + 223.5, 311);
        }
    }
    
    noFill();
    stroke(255);
    strokeWeight(6);
    rect(22, 172, 156, 156);
    rect(222, 172, 156, 156);
    noStroke();
    fill(255);
    textSize(20);
    text("Old", 100, 145);
    text("New", 300, 145);
}
function scene8() {
    background(0);
    fill(255);
    text("Level 3 got revamped to be\nmore straightforward.", 200, 20);
    
    fill(255);
    for (var i = 0; i < lv3Old.length; i ++) {
        for (var j = 0; j < 30; j ++) {
            if (lv3Old[i][j] === "b") {
                rect(j*5 + 25, i*5 + 200, 5, 5);
            }
            if (lv3Old[i][j] === "^") {
                triangle(j*5 + 25, i*5 + 205, j*5 + 30, i*5 + 205, j*5 + 27.5, i*5 + 200);
            }
        }
    }
    for (var i = 0; i < lv3New.length; i ++) {
        for (var j = 0; j < 30; j ++) {
            if (lv3New[i][j] === "b") {
                rect(j*5 + 225, i*5 + 200, 5, 5);
            }
            if (lv3New[i][j] === "^") {
                triangle(j*5 + 225, i*5 + 205, j*5 + 230, i*5 + 205, j*5 + 227.5, i*5 + 200);
            }
        }
    }
    
    noFill();
    stroke(255);
    strokeWeight(6);
    rect(22, 197, 156, 106);
    rect(222, 197, 156, 106);
    noStroke();
    fill(255);
    textSize(20);
    text("Old", 100, 170);
    text("New", 300, 170);
}
function scene9() {
    background(0);
    textSize(20);
    fill(255);
    textAlign(CENTER, CENTER);
    text("Code change: Level initialization\nhas been modified so that levels\nare less dependent on each other for\nhow they affect certain things.\nFor example, if you wanted to play\nlevel 4, previously you had to play\nlevel 3 first to get the double jump.\nNow you don't.\nThis is to prepare for a level select and\npossibly even a level editor.\nIt also just makes my life easier.", 200, 200);
}
function scene10() {
    background1();
    fill(0, 255 - (sceneTime*8.5 - 600));
    rect(0, 0, 400, 400);
    fill(255);
    textAlign(CENTER, CENTER);
    text("Now let's get into some\nbigger things.", 200, 200);
}
function scene11() {
    background1();
    fill(255);
    text("This is an NPC.", 200, 20);
    textSize(10);
    text("Previously the \"NPC\" was a part of the cutscene itself.", 200, 45);
    if (npcs.length === 0) {
        npcs.push(new NPC(-7.5, -7.5, 0));
    }
    pushMatrix();
    translate(200, 200);
    scale(2);
    for (var i = 0; i < npcs.length; i ++) {
        npcs[i].draw();
    }
    popMatrix();
}
function scene12() {
    background1();
    fill(255);
    text("It has the exact same physics\nas the player.", 200, 20);
    if (npcs.length === 0) {
        npcs.push(new NPC(-7.5, -7.5, 0));
    }
    pushMatrix();
    translate(200, 200);
    scale(2);
    for (var i = 0; i < npcs.length; i ++) {
        npcs[i].draw();
        npcs[i].update();
        if (npcs[i].y > 25) {
            npcs[i].y = 25;
            npcs[i].yV = 0;
        }
        if (sceneTime < 1) {
            npcs[i].yV = -3;
        }
    }
    grass(-90, 40, [1, 0, 1, 1], []);
    for (var x = -70; x < 70; x += 20) {
        grass(x, 40, [1, 0, 1, 0], []);
    }
    grass(70, 40, [1, 1, 1, 0], []);
    popMatrix();
}
function scene13() {
    background1();
    fill(255);
    text("What makes it special though\nare the scripted sequences.", 200, 20);
    if (npcs.length === 0) {
        npcs.push(new NPC(-7.5, -7.5, 0));
    }
    pushMatrix();
    translate(200, 200);
    scale(2);
    for (var i = 0; i < npcs.length; i ++) {
        npcs[i].draw();
        npcs[i].update();
        if (npcs[i].y > 25) {
            npcs[i].y = 25;
            npcs[i].yV = 0;
        }
    }
    grass(-90, 40, [1, 0, 1, 1], []);
    for (var x = -70; x < 70; x += 20) {
        grass(x, 40, [1, 0, 1, 0], []);
    }
    grass(70, 40, [1, 1, 1, 0], []);
    popMatrix();
}
function scene14() {
    background1();
    fill(255);
    text("Scripted sequences allow NPCs\nto move around and run\nfunctions that can do anything.", 200, 20);
    if (npcs.length === 0) {
        npcs.push(new NPC(-7.5, -7.5, 0));
    }
    pushMatrix();
    translate(200, 200);
    scale(2);
    if (sceneTime === 0) {
        npcs[0].sequenceTime = 19;
    }
    for (var i = 0; i < npcs.length; i ++) {
        npcs[i].draw();
        npcs[i].update();
        if (npcs[i].y > 25) {
            npcs[i].y = 25;
            npcs[i].yV = 0;
        }
        if (npcs[i].sequenceTime < 30) {
            npcs[i].keys[LEFT] = true;
            npcs[i].keys[RIGHT] = false;
        } else if (npcs[i].sequenceTime < 60) {
            npcs[i].keys[RIGHT] = true;
            npcs[i].keys[LEFT] = false;
        }
        npcs[i].sequenceTime ++;
        npcs[i].sequenceTime %= 60;
    }
    grass(-90, 40, [1, 0, 1, 1], []);
    for (var x = -70; x < 70; x += 20) {
        grass(x, 40, [1, 0, 1, 0], []);
    }
    grass(70, 40, [1, 1, 1, 0], []);
    popMatrix();
}
function scene15() {
    background1();
    fill(255);
    text("There was already a cutscene\nsystem, but unlike cutscenes,\nscripted sequences are more\ndynamic. They can respond to\npretty much anything, not\njust time.", 200, 20);
    if (npcs.length === 0) {
        npcs.push(new NPC(-7.5, -7.5, 0));
    }
    pushMatrix();
    translate(200, 200);
    scale(2);
    var sequenceTime = (sceneTime + 19) % 60;
    for (var i = 0; i < npcs.length; i ++) {
        npcs[i].draw();
        npcs[i].update();
        if (npcs[i].y > 25) {
            npcs[i].y = 25;
            npcs[i].yV = 0;
        }
        npcs[i].keys[LEFT] = false;
        npcs[i].keys[RIGHT] = false;
    }
    grass(-90, 40, [1, 0, 1, 1], []);
    for (var x = -70; x < 70; x += 20) {
        grass(x, 40, [1, 0, 1, 0], []);
    }
    grass(70, 40, [1, 1, 1, 0], []);
    popMatrix();
}
function scene16() {
    background1();
    fill(255);
    text("In addition, multiple NPCs can\nrun different sequences at the\nsame time!", 200, 20);
    if (npcs.length === 0) {
        npcs.push(new NPC(-7.5, -7.5, 0));
    }
    if (sceneTime === 60) {
        npcs.push(new NPC(-60, -7.5, 0));
        npcs[1].sequenceTime = 5;
    }
    if (sceneTime === 120) {
        npcs.push(new NPC(45, -7.5, 0));
    }
    pushMatrix();
    translate(200, 200);
    scale(2);
    for (var i = 0; i < npcs.length; i ++) {
        npcs[i].draw();
        npcs[i].update();
        if (npcs[i].y > 25) {
            npcs[i].y = 25;
            npcs[i].yV = 0;
        }
    }
    if (npcs[0].sequenceTime < 30) {
        npcs[0].keys[LEFT] = true;
        npcs[0].keys[RIGHT] = false;
    } else if (npcs[0].sequenceTime < 60) {
        npcs[0].keys[RIGHT] = true;
        npcs[0].keys[LEFT] = false;
    }
    npcs[0].sequenceTime ++;
    npcs[0].sequenceTime %= 60;
    
    if (npcs.length > 1) {
        var subseqTime = npcs[1].sequenceTime % 20;
        if (subseqTime < 10) {
            npcs[1].keys[LEFT] = true;
            npcs[1].keys[RIGHT] = false;
        } else if (subseqTime < 20) {
            npcs[1].keys[RIGHT] = true;
            npcs[1].keys[LEFT] = false;
        }
        if (npcs[1].sequenceTime === 0) {
            npcs[1].keys[UP] = true;
        }
        npcs[1].sequenceTime ++;
        npcs[1].sequenceTime %= 80;
    }
    
    if (npcs.length > 2) {
        if (npcs[2].y >= 25) {
            npcs[2].keys[UP] = true;
        }
    }
    grass(-90, 40, [1, 0, 1, 1], []);
    for (var x = -70; x < 70; x += 20) {
        grass(x, 40, [1, 0, 1, 0], []);
    }
    grass(70, 40, [1, 1, 1, 0], []);
    popMatrix();
}
function scene17() {
    background1();
    fill(255);
    textAlign(CENTER, CENTER);
    text("Bug time!", 200, 200);
    npcs = [];
}
function scene18() {
    background1();
    fill(255);
    text("On the level 4 cutscene, if you\ntime it right, you can go through\na wall. I know why it happens and\nhow to fix it but it's funny so I\nwon't.", 200, 20);
    grass(190, 240, [1, 1, 0, 1], []);
    for (var i = 0; i < 7; i ++) {
        grass(190, i*20 + 260, [0, 1, 0, 1], []);
    }
    fill(255, 0, 0);
    rect(205, 360, 15, 15);
}
function scene19() {
    background1();
    fill(255);
    textAlign(CENTER, CENTER);
    text("Anyway, that's pretty much\neverything. I do plan on making\nmore of these as development\nprogresses.\n\nKeep going for some tiny\nspoilers.", 200, 200);
}
function scene20() {
    background1();
    fill(255);
    textAlign(CENTER, CENTER);
    text("Alright, here's some new\nbackgrounds!", 200, 200);
}
function scene21() {
    image(sunsetSky, 0, 0);
    image(sunsetImg0, 0, 0);
}
function scene22() {
    image(nightSky, 0, 0);
    image(sunsetImg0, 0, 0);
}
function scene23() {
    background(100, 100, 120);
    image(rainImg0, 0, 0);
    for (var i = 0; i < 2; i ++) {
        particles.push(new Particle(random(-100, 500), -5, random(-0.5, 0.5), random(8, 10), 0, 55));
    }
    for (var i = 0; i < particles.length; i ++) {
        particles[i].draw();
        particles[i].update();
        if (particles[i].life <= 0) {
            particles.splice(i, 1);
            i --;
        }
    }
}

var scene = 0;
var scenes = [scene1, scene2, scene3, scene4, scene5, scene6, scene7, scene8, scene9, scene10, scene11, scene12, scene13, scene14, scene15, scene16, scene17, scene18, scene19, scene20, scene21, scene22, scene23];
mouseClicked = function() {
    scene ++;
    scene %= scenes.length;
    sceneTime = 0;
};

draw = function() {
    textFont(f, 25);
    textAlign(CENTER, TOP);
    scenes[scene]();
    // scene23();
    sceneTime ++;
};
draw();





