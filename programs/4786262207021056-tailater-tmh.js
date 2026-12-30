
/**

Just a quick little graphic...

Probably spent 20 mins on it so far and I'm planning on adding more stuff later.

Stalkers will know when it's finished lol

I reused the star code from one of my other graphics. 


**/

smooth();
/* Credit to Daniel T (@dkareh) for this loop protector */
(function(){return this;})().LoopProtector.prototype.leave = function(){};


/** Tail **/
var Tail = function(x,y,sx,sy,r,fc,sc,sw){
    pushMatrix();
    pushStyle();
    translate(x,y);
    scale(sx,sy);
    rotate(r);
    fill(fc);
    stroke(sc);
    strokeWeight(sw);
    beginShape();
    curveVertex(-166,-113); curveVertex(-122,-97); curveVertex(-54,-72); curveVertex(-12,-14); curveVertex(22,-10); curveVertex(64,-62); curveVertex(166,-103); curveVertex(183,-106); curveVertex(162,-59); curveVertex(130,38); curveVertex(56,66); curveVertex(43,92); curveVertex(38,156); curveVertex(-27,153); curveVertex(-30,92); curveVertex(-45,66); curveVertex(-113,38); curveVertex(-143,-63); curveVertex(-155,-97); curveVertex(-166,-113); curveVertex(-122,-97); curveVertex(-54,-72); 
    endShape();
    popStyle();
    popMatrix();
};

/** Water **/
var Water = function(trnslt, x,y,sx,sy,r,fc,sc,sw){

    pushMatrix();
    translate(0, trnslt);
    pushStyle();
    translate(x,y);
    scale(sx,sy);
    rotate(r);
    fill(fc);
    stroke(sc);
    strokeWeight(sw);
    beginShape();
    curveVertex(-95,54); curveVertex(-61,32); curveVertex(-22,57); curveVertex(17,20); curveVertex(53,65); curveVertex(88,22); curveVertex(133,40); curveVertex(216,27); curveVertex(173,91); curveVertex(110,132); curveVertex(9,154); curveVertex(-93,126); curveVertex(-154,77); curveVertex(-185,26); curveVertex(-117,54); curveVertex(-60,32); curveVertex(-22,57); /**/
    endShape();
    popStyle();
    popMatrix();
};


/** Variables **/
var waterLevel = 0; //Water Level
var waterUp = false; //If Water Is Moving Up

var clrs = [255, 0, 0]; //Colors
var clrSpeed = 5; //Color Changing Speed

var gravity = 10; //Gravity For Rain
var rains = []; //Store Rain
var intensity = 40; //Rain Intensity

var spin = 0; // This is for the spinning of those oter circle things

var tailShake = 0; // Changes Tail
var tailUp = true;
/** Rain function (Not done yet) **/
var rain = function (x, y) {
    this.x = x + 84;
    this.y = y;
    
    this.life = 339;
    
    this.dead = false;
    this.deadTimer = 7;
};
rain.prototype.update = function () {
    if (!this.dead) {
        this.y += gravity;
    }
    
    this.life -= gravity;
};
rain.prototype.display = function () {
    noStroke();
    if (!this.dead) {
        fill(0, 0, 0, 100);
        noStroke();
        ellipse(this.x, this.y, 5, 5);
    } else if (this.deadTimer > 0) {
        stroke(clrs[0], clrs[1], clrs[2]);
        //When you can't decide what color to make the lines and you remember you still have the code from the color changing stars
        strokeWeight(1);
        line(this.x - 10, this.y, this.x + 10, this.y);
        this.deadTimer --;
    }
    
    if (this.life <= 0) {
        this.dead = true;
    }
};
for (var i = 0; i < intensity; i ++) {
    rains.push(new rain(random(width), random(0, -50)));
}

/** Draw Loop **/
draw = function () {
    
    background(255, 255, 255);
    
    // Sky (Ace Rogers)
    noStroke();
    for (var i = 0; i < 175; i++) {
        fill((1 * i), 0, 50);
        ellipse(207, 197, 350, 350 - (2 * i));
    }
    
    noFill();
    stroke(clrs[0], clrs[1], clrs[2]);
    strokeWeight(6);
    ellipse(207, 197, 350, 350); // framing
    
    // Inner framing spinning thing (Ace Rogers)
    noFill();
    strokeCap(SQUARE);
    stroke(0);
    for (var i = 0; i < 10; i++) {
        pushMatrix();
            translate(207, 197);
            rotate((i * 36) - spin);
            
            arc(0, 0, 370, 370, -10, 10);
            
        popMatrix();
    }
    // Outer framing spinning thing (Ace Rogers)
    for (var i = 0; i < 12; i++) {
        pushMatrix();
            translate(207, 197);
            rotate((i * 30) + spin);
            
            arc(0, 0, 390, 390, -10, 10);
            
        popMatrix();
    }
    spin += 0.5; // This makes them spin 
    
    // Tail Moving Credit to Nightwaves for base
    if (tailShake <= -5) {
        tailUp = false;
    }
    if (tailShake < 5 && tailUp === false) {
    tailShake = tailShake + 0.1;
    } else {
    tailUp = true;
     tailShake = tailShake - 0.1;
    }
    
    
    
    //basic Moon
    noStroke();
    fill(255, 244, 148);
    ellipse(208,72,66,66);
    
    // Inner Moon (Ace Rogers)
    noStroke();
    for (var i = 0; i < 43; i++) {
        fill(40 +(1 * i), 0, 50);
        ellipse(220, 72 + (0.4 * i), 44 - (0.5 * i), 44 - i);
    }
    
    // Glow Of Moon (Ace Rogers)
    noStroke();
    for (var i = 0; i < 50; i++) {
        fill(255, 244, 148, 0 + (0.2 * i));
        ellipse(208, 72, 150 - (2 * i), 150 - (2 * i));
    }
    
    //Water Animation (NightwavesStudios)
    if (waterLevel <= 0) {
        waterUp = false;
    }
    if (waterLevel < 10 && waterUp === false) {
    waterLevel = waterLevel + 0.1;
    } else {
    waterUp = true;
     waterLevel = waterLevel - 0.1;
    }
    
    //Stars
    {
    
    stroke(clrs[0], clrs[1], clrs[2]);
    fill(clrs[0], clrs[1], clrs[2]);
    var star = function(x,y,s){
        strokeWeight(3);
    pushMatrix();
    translate(x,y);
    scale(s);
    line(5, 20, 35, 20);
    line(10, 40, 35, 20);
    line(10, 40, 20, 5);
    line(30, 40, 20, 5);
    line(30, 40, 5, 20);
    popMatrix();
    };
    // Stars
    star(85, 246, 0.6);
    star(317, 234, 0.5);
    star(112, 99, 0.3);
    star(222, 128, 0.6);
    //Extremely smol
    strokeWeight(1);
    stroke(clrs[0], clrs[1], clrs[2]);

    point(283, 135);
    point(111, 126);
    point(96, 98);
    point(329, 126);
    point(65, 102);
    point(63, 185);
    point(287, 148);
    point(68, 150);
    point(45, 141);
    
    point(212, 180);
    point(378, 212);
    point(367, 139);
    point(370, 204);
    point(311, 253);
    point(301, 82);
    
    //really smol
    strokeWeight(2);
    point(127, 99);
    point(180, 133);
    point(66, 120);
    point(255, 104);
    point(356, 232);
    point(208, 133);
    point(58, 185);
    point(266, 49);
    point(123, 59);
    point(79, 91);
    point(160, 68);
    point(51, 164);
    point(250, 79);
    point(290, 74);
    point(349, 113);
    point(199, 121);
    point(114, 138);
    point(230, 153);
    point(371, 190);
    point(430, 286);
    point(530, 129);
    point(336, 106);
    point(270, 119);
    point(114, 76);
    point(321, 91);
    point(286, 104);
    point(183, 170);
    
    //smoll
    strokeWeight(3);
    point(100, 114);
    point(270, 141);
    point(78, 122);
    point(171, 100);
    point(351, 124);
    point(91, 82);
    point(138, 135);
    point(341, 94);
    point(79, 102);
    point(59, 118);
    point(74, 225);
    point(87, 192);
    point(225, 172);
    point(334, 224);
    point(323, 76);
    point(306, 114);
    point(300, 130);
    point(323, 110);
    point(323, 210);
    point(567, 110);
    point(453, 160);
    point(523, 110);
    
    //sorta big
    strokeWeight(4);
    point(144, 103);
    point(337, 180);
    point(43, 189);
    point(180, 34);
    point(260, 36);
    point(243, 116);
    point(349, 206);
    
    //Bigger
    strokeWeight(5);
    point(151, 49);
    point(306, 70);
    point(75, 162);
    point(89, 229);
    point(50, 219);
    
    //BIG
    strokeWeight(6);
    point(65, 249);
    point(340, 239);
    point(286,51);
    point(230,30);
    point(358,155);
    point(249,147);
    point(275,75);
    
    }
    
    
    //Stars Change Color 
    {
    
    /** This one changes it from Red to Orange **/
    if (clrs[1] < 255 && clrs[0] >= 255 && clrs[2] <= 0) {
        clrs[1] += clrSpeed;
    }
    
    /** This one changes it from Orange to Yellow **/
    if (clrs[1] >= 255 && clrs[0] > 0) {
        clrs[0] -= clrSpeed;
    }
    
    /** This one changes it from Yellow to Green **/
    if (clrs[0] <= 0) {
        clrs[2] += clrSpeed;
    }
    
    /** This one changes it from Green to Cyan to Blue **/
    if (clrs[2] >= 255 && clrs[1] > 0) {
        clrs[1] -= clrSpeed;
    }
    
    /** This one changes it from Blue to Purple **/
    if (clrs[1] <= 0 && clrs[0] < 255) {
        clrs[0] += clrSpeed;
    }
    
    /** This one changes it from Purple to Pink to Red **/
    if (clrs[0] >= 255 && clrs[2] > 0) {
        clrs[2] -= clrSpeed;
    }
    
    }
    Tail(200, 205, 0.8, 0.7, -5 + tailShake, 22, 0, 12);
    Water(waterLevel, 196, 245, 0.76, 0.80, 0, 0xFF0000FF, 0xFF000000, 4);
    Water(waterLevel, 201, 284, 0.61, 0.51, 0, 0xF999C9FF, 0xFF000000, 4);
};


