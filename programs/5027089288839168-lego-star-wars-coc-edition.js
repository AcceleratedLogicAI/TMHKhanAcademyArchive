/**********************************************
 * FOR BEST EXPERIENCE: Please add ?width=1200 
 * To the end of your URL. 
 * -Thanks
 * 
 * INTRO AND MENU INSTRUCTIONS
 * -Enter: select / skip intro
 * -arrow keys: move selections.
 * 
 * FOR THE JUDGES (just a few smol things to note about this program){
 * -The sounds: using the current sounds khan allows, we manipulated them to create different sounds
 * -2 Player mode: Adds a whole new level of complexity to the game 
 * -The Graphics: With over 4000 lines of graphics, I hope ya'll appreciate them :)
 * -FOR BEST EXPERIENCE: Please add ?width=1200&&height=600
 * - Highly reccommended that you play the game all the way through before ya'll make ur judgements :)
 * }
 * 
 * CHARACTER INSTRUCTIONS 

        Player 1
        ------------------------
        Move Left: a
        Move Right: d
        Jump: w
        Build: s
        Shoot/Swing Lightsaber: SPACE
        
        
        Player 2
        ------------------------
        Move Left: LEFT
        Move Right: RIGHT
        Jump: UP
        Build: DOWN
        Shoot/Swing Lightsaber: SHIFT
        
        
        ------------------------
        Swap characters: 1 and 2
        
        
        All Modes:
        ------------------------
        Reset Level: r
        
*****************************************/


var Comp = [
[
"Corin Fist,",
"Doctor137,",
"Logix Indie,",
"Samurai,",
"aquagirl",
"Virtuosa"
],

[
"TayyabR,",
"Ganoojjee,",
"The Lich King,  ",
"  SecretCoder,",
"Elijahbrix",


],

[
"    Longtreader",
"          Hawkeye",
"Empty",
"Empty",
"Empty",

],
];


/**********************************************/
//GLOBAL VARIABLES//
/**********************************************/
rectMode(CENTER);
frameRate(30);

//credit to KWC for the new object function
Object.constructor.prototype.new = function() {
    var obj = Object.create(this.prototype);
    this.apply(obj, arguments);
    return obj;
};

//single or duel player mode
var singlePlayer = false;
//clicked the mouse or not
var clicked = false;
//holds what key(s) were pressed
var keys = [];
//holds what key(s) were pressed
var keyclick = false;
//what the current scene it
var scene = "menu";
//holds the images
var images;
//sound on or off
var sound = true;
//Invinsibility on or off
var invinsibility = false;
//Infinite money on or off
var infiniteMoney = false;

var Tipsandstuff = true;


//player 1 and player 2
var P1, P2;
//mouse is over the button
var ButtonOver = 0;
//what sectoin to go to
var Section = 0;

//death by falling
var fallY = 0;

//arrays for holding all the game items
var blocks = [];
var items = [];
var lazers = [];
var bouncyLegos = []; //Bouncy legos to build 
var buildLegos = []; //Lego building
var bodyExplosions = []; //Body explosions
var enemies = [];
var lazerBeams = [];
var flyingDroids = [];
var minikits = [];
var switches = [];
//portal to complete the level
var portal;
//how to
var instruct = {
    show: true,
    active:true,
    yoff: 0
};


/**********************************************/
//SOUNDS//
/**********************************************/
var EnemyDie1 = getSound("rpg/hit-thud");
EnemyDie1.audio.volume = 0.3;
var EDie2 = EnemyDie1.audio;
EDie2.preservesPitch = false;
EDie2.playbackRate = 1.3;

var DroneDie = getSound("rpg/battle-spell");
DroneDie.audio.volume = 0.2;
var DroneDies = DroneDie.audio;
DroneDies.preservesPitch = false;
DroneDies.playbackRate = 1.9;

var LegoSound = getSound("rpg/hit-whack");
LegoSound.audio.preservesPitch = false;
LegoSound.audio.playbackRate = 2.3;

var LazerSound = getSound("retro/laser1");
LazerSound.audio.preservesPitch = false;
LazerSound.audio.playbackRate = 1.9;

var LightSaberS = getSound("retro/jump1");
LightSaberS.audio.volume = 0.05;
LightSaberS.audio.preservesPitch = false;
LightSaberS.audio.playbackRate = 0.1;

var LightSaberUp = getSound("retro/boom1");
LightSaberUp.audio.volume = 0.3;
LightSaberUp.audio.preservesPitch = false;
LightSaberUp.audio.playbackRate = 2.3;

// we get a sound
var LightSaberDown = getSound("retro/laser2");
LightSaberDown.audio.volume = 0.3;
LightSaberDown.audio.preservesPitch = false;
LightSaberDown.audio.playbackRate = 0.6;

var DieSound = getSound("rpg/hit-clop");
DieSound.audio.volume = 0.3;
DieSound.audio.preservesPitch = false;
DieSound.audio.playbackRate = 1.7;

var HurtSound = getSound("rpg/giant-hyah");
HurtSound.audio.volume = 0.7;
HurtSound.audio.preservesPitch = false;
HurtSound.audio.playbackRate = 2.0;

var BadHurtSound = getSound("rpg/giant-no");
BadHurtSound.audio.volume = 0.7;
BadHurtSound.audio.preservesPitch = false;
BadHurtSound.audio.playbackRate = 2.3;

var HealHeart = getSound("rpg/water-bubble");
HealHeart.audio.volume = 0.7;
HealHeart.audio.preservesPitch = false;
HealHeart.audio.playbackRate = 1.6;

var CoinCollect = getSound("rpg/coin-jingle");
CoinCollect.audio.volume = 0.4;
CoinCollect.audio.preservesPitch = false;
CoinCollect.audio.playbackRate = 1.2;


var PersonDie = getSound("rpg/giant-yah");
PersonDie.audio.volume = 0.2;
var Pdies = PersonDie.audio;
Pdies.preservesPitch = false;
Pdies.playbackRate = 2.0;


var BoxDie = getSound("retro/boom2");
BoxDie.audio.volume = 0.2;
var BoxDie2 = BoxDie.audio;
BoxDie2.preservesPitch = true;
BoxDie2.playbackRate = 4.0;


var CollectMinikit = getSound("rpg/water-slosh");
CollectMinikit.audio.volume = 0.2;
var CoilMin = CollectMinikit.audio;
CoilMin.preservesPitch = true;
CoilMin.playbackRate = 2.9;


/**********************************************/
//COLLISION LIBRARY//
/**********************************************/
function CollisionManager() {
    this.rectRect = function(a, b) {
        return  a.x <       b.x + b.w && 
                a.x + a.w > b.x && 
                a.y <       b.y + b.h && 
                a.y + a.h > b.y;
    };
    this.circCirc = function(a, b) {
        return  dist(a.x, a.y, b.x, b.y) < (a.diameter + b.diameter) / 2;
    };
    this.rectCirc = function(a, b) {
        var closestX = constrain(b.x, a.x, a.x + a.w);
        var closestY = constrain(b.y, a.y, a.y + a.h);
        return dist(b.x, b.y, closestX, closestY)  <= b.diameter / 2;
    };
}
var collisionManager = CollisionManager.new();


/**********************************************/
//LOGOS AND BLOCKS//
/**********************************************/
function gtext2(txt, x, y, s, r, texture, glow) {

    textSize(s); //Size of the text
    fill(texture); //Color

    for (var i = 0; i < 360; i += 10) {
        text(txt, x + sin(i) * glow / 25, y + cos(i) * glow / 25); //Basically it goes around and around in a circle to make that glow
    }

    fill(texture); //color
    text(txt, x, y); //Text over it
}
function tekBlock(x, y, s,s2) {
    rectMode(CORNER);
    pushMatrix();
        translate(x, y);
        scale(s,s2);
        
        translate(-50,-50);
        //base
        //rect(51, 51, 298, 298);
        
        //base lerp {
        var c1 = color(62, 62, 62);
        var c2 = color(222, 222, 222);
        noStroke();
        for(var i = 50; i < 200; i += 1) {
            fill(lerpColor(c1, c2, i/200));
            rect(50 , i + 0, 300, 6);
        }  
        
        var c1 = color(255, 255, 255);
        var c2 = color(122, 122, 122);
        noStroke();
        for(var i = 50; i < 200; i += 1) {
            fill(lerpColor(c1, c2, i/200));
            rect(50 , i + 150, 300, 6);
        }  
        
        //}
        
        //dividing dark lines {
        noStroke();
        fill(148, 148, 148);
        
        //down
        rect(110, 50, 2, 215);
        rect(200, 50, 2, 305);
        rect(290, 50, 2, 305);
        
        //side ways
        rect(50, 155, 60, 2);
        rect(110, 180, 19, 2);
        rect(128, 155, 2, 27);
        rect(130, 155, 219, 2);
        rect(50, 247, 125, 2);
        rect(173, 228, 2, 20);
        rect(174, 227, 27, 2);
        rect(202, 247, 75, 2);
        rect(275, 228, 2, 20);
        rect(275, 227, 17, 2);
        rect(290, 247, 60, 2);
        
        //}
        
        //top lines {
        
        //1
        rect(50, 60, 60, 2);
        rect(50, 75, 15, 2);
        rect(63, 75, 2, 25);
        rect(50, 100, 15, 2);
        rect(80, 105, 30, 2);
        rect(80, 107, 2, 50);
        
        //2
        rect(170, 60, 30, 2);
        rect(170, 50, 2, 10);
        rect(110, 75, 35, 2);
        rect(145, 75, 2, 27);
        rect(147, 100, 54, 2);
        rect(110, 121, 30, 2);
        rect(138, 123, 2, 33);
        
        //3
        rect(201, 60, 16, 2);
        rect(215, 50, 2, 10);
        rect(230, 60, 60, 2);
        rect(200, 100, 35, 2);
        rect(233, 101, 2, 54);
        rect(270, 101, 2, 54);
        rect(271, 100, 21, 2);
        
        stroke(156, 156, 156);
        noFill();
        strokeWeight(2);
        rect(240, 67, 27, 27);
        noStroke();
        fill(176, 176, 176);
        
        //4
        rect(290, 60, 16, 2);
        rect(305, 52, 2, 10);
        rect(290, 100, 60, 2);
        rect(325, 115, 2, 40);
        rect(326, 115, 24, 2);
        //}
        
        //middle lines {
        
        //1
        rect(55, 155, 2, 93);
        
        //2
        //nothing
        
        //3
        rect(235, 208, 2, 40);
        rect(235, 208, 20, 2);
        rect(255, 155, 2, 55);
        
        //4
        rect(330, 210, 2, 39);
        
        //}
        
        //bottom lines {
        
        //1
        rect(110, 263, 20, 2);
        rect(129, 248, 2, 16);
        rect(50, 310, 105, 2);
        rect(105, 310, 2, 45);
        rect(75, 336, 50, 2);
        rect(123, 336, 2, 19);
        rect(75, 336, 2, 19);
        rect(155, 295, 2, 35);
        rect(155, 295, 45, 2);
        rect(155, 330, 45, 2);
        rect(180, 330, 2, 24);
        //2
        rect(260, 248, 2, 44);
        rect(261, 290, 30, 2);
        rect(201, 312, 50, 2);
        rect(250, 313, 2, 20);
        rect(250, 332, 41, 2);
        rect(202, 340, 41, 2);
        rect(242, 340, 2, 15);
        
        //3
        rect(314, 248, 2, 60);
        rect(292, 306, 22, 2);
        rect(327, 310, 22, 2);
        rect(327, 335, 22, 2);
        rect(326, 310, 2, 27);
        rect(290, 340, 60, 2);
    
        //}

    popMatrix();
}
function sandBlock(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    noStroke();
    translate(-50,-50);
    
    fill(56, 56, 54);
    rect(50, 50, 300, 300);
    
    stroke(124, 118, 111);
    strokeWeight(2);
    
    //bricks {
    fill(190, 176, 165);
    rect(55, 55, 90, 20, 7);
    rect(150, 55, 110, 75, 7);
    rect(265, 55, 81, 20, 7);
    
    rect(55, 80, 30, 80, 7);
    rect(90, 80, 55, 50, 7);
    rect(265, 80, 31, 31, 7);
    rect(300, 80, 45, 65, 7);
    
    rect(90, 135, 90, 25, 7);
    rect(185, 135, 75, 50, 7);
    rect(265, 115, 30, 110, 7);
    
    rect(300, 151, 45, 30, 7);
    rect(300, 186, 45, 40, 7);
    
    rect(56, 165, 90, 25, 7);
    rect(150, 165, 30, 55, 7);
    rect(185, 190, 75, 30, 7);
    
    rect(95, 195, 50, 65, 7);
    rect(55, 195, 35, 30, 7);
    rect(55, 230, 35, 30, 7);
    
    rect(149, 225, 111, 35, 7);
    rect(265, 230, 80, 30, 7);
    
    rect(55, 265, 35, 35, 7);
    rect(95, 265, 80, 35, 7);
    rect(180, 265, 120, 35, 7);
    rect(305, 265, 40, 35, 7);
    
    rect(55, 305, 85, 40, 7);
    rect(145, 305, 110, 40, 7);
    rect(260, 305, 84, 40, 7);
    
    //}
    
    //pebbles {
    stroke(181, 171, 163);
    
    fill(169, 157, 147);
    ellipse(120, 65, 8, 8);
    
    ellipse(180, 79, 19, 15);
    ellipse(210, 99, 14, 11);
    ellipse(176, 112, 10, 13);
    ellipse(231, 112, 11, 3);
    ellipse(243, 75, 5, 13);
    
    ellipse(330, 60, 9, 6);
    ellipse(286, 68, 16, 4);
    
    ellipse(288, 89, 4, 4);
    ellipse(272, 89, 4, 4);
    ellipse(281, 96, 4, 4);
    ellipse(273, 105, 4, 4);
    ellipse(289, 102, 4, 4);
    
    ellipse(320, 97, 12, 7);
    ellipse(313, 116, 7, 7);
    ellipse(327, 131, 6, 10);
    
    ellipse(132, 121, 11, 5);
    ellipse(132, 97, 7, 7);
    ellipse(102, 100, 12, 7);
    ellipse(110, 115, 7, 8);
    
    ellipse(63, 105, 7, 8);
    ellipse(68, 148, 12, 8);
    
    ellipse(106, 148, 6, 8);
    ellipse(141, 142, 6, 6);
    ellipse(167, 149, 6, 6);
    
    ellipse(197, 153, 6, 6);
    ellipse(227, 146, 6, 12);
    ellipse(239, 170, 12, 6);
    ellipse(205, 173, 6, 6);
    
    ellipse(271, 143, 6, 12);
    ellipse(285, 130, 12, 6);
    ellipse(285, 150, 6, 6);
    ellipse(289, 167, 6, 10);
    ellipse(275, 185, 6, 6);
    ellipse(285, 203, 8, 8);
    
    ellipse(315, 159, 12, 5);
    ellipse(333, 163, 6, 5);
    ellipse(314, 168, 6, 5);
    ellipse(328, 173, 10, 5);
    
    ellipse(311, 204, 8, 8);
    ellipse(328, 195, 9, 4);
    ellipse(330, 211, 8, 8);
    
    ellipse(73, 173, 6, 5);
    ellipse(96, 177, 9, 9);
    ellipse(122, 181, 12, 6);
    
    ellipse(160, 181, 7, 7);
    ellipse(170, 177, 7, 7);
    ellipse(172, 188, 7, 7);
    ellipse(160, 200, 5, 10);
    ellipse(171, 210, 7, 7);
    
    ellipse(200, 198, 12, 7);
    ellipse(200, 212, 5, 11);
    ellipse(239, 211, 9, 7);
    ellipse(220, 204, 7, 7);
    ellipse(242, 199, 4, 7);
    
    ellipse(163, 237, 12, 7);
    ellipse(192, 250, 7, 7);
    ellipse(222, 241, 8, 10);
    
    ellipse(64, 206, 8, 6);
    ellipse(73, 217, 6, 6);
    ellipse(82, 209, 14, 4);
    
    ellipse(105, 212, 7, 11);
    ellipse(118, 226, 7, 9);
    ellipse(119, 244, 7, 11);
    ellipse(130, 208, 9, 9);
    
    ellipse(282, 241, 12, 7);
    ellipse(323, 238, 11, 7);
    ellipse(301, 250, 10, 5);
    
    ellipse(67, 239, 6, 10);
    ellipse(78, 250, 6, 6);
    
    ellipse(66, 275, 12, 8);
    ellipse(79, 289, 7, 7);
    
    ellipse(105, 276, 6, 6);
    ellipse(135, 273, 11, 6);
    ellipse(118, 288, 8, 8);
    ellipse(156, 281, 6, 6);
    
    ellipse(219, 275, 6, 6);
    ellipse(196, 281, 10, 8);
    ellipse(234, 291, 10, 8);
    ellipse(265, 278, 10, 8);
    
    ellipse(315, 276, 6, 8);
    ellipse(334, 280, 6, 6);
    ellipse(323, 289, 9, 6);
    
    ellipse(65, 330, 9, 9);
    ellipse(94, 316, 13, 9);
    ellipse(120, 332, 8, 9);
    
    ellipse(161, 332, 16, 7);
    ellipse(214, 327, 14, 8);
    
    ellipse(281, 332, 16, 7);
    ellipse(306, 317, 8, 13);
    ellipse(327, 326, 7, 7);
    
    
    
    
    
    
    
    
    
    //}

    popMatrix();
}
function Lego_Logo_Outline(x,y,s){
    pushMatrix();
        translate(x,y);
        scale(s);
        translate(-200,-200);
        noStroke();
        
        fill(255, 0, 0);
        rectMode(CENTER);
        rect(200,200,300,300);
        stroke(0, 0, 0);
        noFill();
        strokeWeight(2);
        ellipse(334,137,15,15);
        fill(0, 0, 0);
        textAlign(CENTER,CENTER);
        textFont(createFont("Arial Italic"),11);
        text("R",334,137);
        
        noStroke();
        fill(255, 208, 0);
        //Yello
        beginShape();
            vertex(144, 143);
            bezierVertex(144, 143, 122, 119, 93, 148);
            bezierVertex(69, 189, 65, 214, 64, 231);
            bezierVertex(62, 231, 66, 281, 124, 256);
            bezierVertex(147, 269, 164, 262, 178, 255);
            bezierVertex(210, 273, 234, 255, 241, 250);
            bezierVertex(255, 264, 294, 277, 322, 231);
            bezierVertex(339, 201, 338, 175, 339, 165);
            bezierVertex(332, 141, 308, 120, 266, 144);
            bezierVertex(245, 127, 221, 134, 203, 141);
            bezierVertex(180, 125, 155, 136, 148, 140);
        endShape(CLOSE);
        //black
        fill(0, 0, 0);
        beginShape();
            vertex(140, 157);
            bezierVertex(140, 157, 142, 138, 116, 142);
            bezierVertex(103, 144, 90, 159, 72, 218);
            bezierVertex(68, 245, 75, 254, 98, 255);
            bezierVertex(108, 256, 119, 252, 124, 246);
            bezierVertex(137, 259, 152, 256, 162, 254);
            bezierVertex(171, 250, 175, 249, 179, 245);
            bezierVertex(196, 266, 230, 254, 242, 238);
            bezierVertex(254, 265, 286, 256, 297, 250);
            bezierVertex(317, 236, 322, 208, 323, 208);
            bezierVertex(330, 194, 334, 170, 329, 158);
            bezierVertex(321, 147, 314, 139, 293, 142);
            bezierVertex(293, 142, 278, 141, 269, 152);
            bezierVertex(264, 161, 263, 153, 255, 145);
            bezierVertex(240, 141, 216, 137, 203, 152);
            bezierVertex(194, 137, 160, 136, 143, 153);
        endShape(CLOSE);
        
        //White text
        fill(255, 255, 255);
        beginShape();
            vertex(123, 150);
            bezierVertex(123, 150, 110, 146, 101, 167);
            bezierVertex(86, 195, 82, 213, 79, 226);
            bezierVertex(79, 226, 74, 251, 102, 247);
            bezierVertex(119, 245, 131, 228, 118, 221);
            bezierVertex(118, 221, 112, 219, 105, 221);
            bezierVertex(115, 197, 126, 177, 129, 167);
            bezierVertex(132, 155, 129, 153, 127, 151);
        endShape(CLOSE);
        
        beginShape();
            vertex(173, 150);
            bezierVertex(173, 150, 155, 148, 145, 165);
            bezierVertex(137, 184, 128, 202, 126, 218);
            bezierVertex(122, 246, 148, 254, 169, 242);
            bezierVertex(185, 228, 176, 213, 149, 221);
            bezierVertex(152, 216, 150, 213, 154, 207);
            bezierVertex(167, 210, 181, 208, 181, 190);
            bezierVertex(176, 182, 165, 185, 162, 186);
            bezierVertex(162, 186, 164, 179, 166, 174);
            bezierVertex(173, 174, 176, 174, 183, 174);
            bezierVertex(197, 172, 205, 151, 180, 150);
        endShape(CLOSE);
        
        beginShape();
            vertex(233, 170);
            bezierVertex(233, 170, 229, 167, 222, 172);
            bezierVertex(215, 184, 210, 197, 206, 211);
            bezierVertex(201, 222, 208, 232, 218, 220);
            bezierVertex(222, 217, 223, 213, 223, 210);
            bezierVertex(219, 209, 210, 206, 219, 195);
            bezierVertex(223, 188, 239, 187, 244, 193);
            bezierVertex(250, 197, 246, 214, 241, 223);
            bezierVertex(232, 239, 220, 252, 194, 246);
            bezierVertex(176, 237, 180, 221, 184, 201);
            bezierVertex(192, 182, 198, 167, 206, 160);
            bezierVertex(205, 161, 213, 151, 224, 151);
            bezierVertex(224, 151, 235, 148, 247, 152);
            bezierVertex(247, 152, 259, 155, 257, 166);
            bezierVertex(257, 174, 255, 180, 249, 184);
            bezierVertex(245, 185, 239, 186, 235, 184);
            bezierVertex(230, 182, 232, 176, 233, 173);
        endShape(CLOSE);
        
        beginShape();
            vertex(295, 170);
            bezierVertex(295, 170, 298, 159, 300, 150);
            bezierVertex(315, 150, 325, 158, 322, 179);
            bezierVertex(316, 206, 311, 220, 303, 230);
            bezierVertex(291, 250, 274, 247, 265, 247);
            bezierVertex(246, 240, 248, 224, 252, 207);
            bezierVertex(259, 178, 267, 165, 275, 157);
            bezierVertex(283, 152, 287, 151, 294, 150);
            bezierVertex(297, 150, 298, 150, 299, 150);
            bezierVertex(308, 156, 301, 164, 294, 171);
            bezierVertex(293, 165, 285, 181, 282, 189);
            bezierVertex(279, 199, 276, 206, 274, 214);
            bezierVertex(272, 221, 273, 228, 280, 224);
            bezierVertex(286, 221, 291, 205, 296, 191);
            bezierVertex(300, 181, 302, 170, 297, 170);
        endShape();
    popMatrix();
}
function ST(x,y,sx,sy,r){
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        rotate(r);
        translate(-94,-141);
        beginShape();
            vertex(13, 168);
            bezierVertex(13, 168, 58, 168, 70, 168);
            bezierVertex(70, 168, 73, 165, 70, 163);
            bezierVertex(71, 165, 63, 155, 58, 148);
            bezierVertex(58, 148, 53, 131, 66, 122);
            bezierVertex(74, 116, 85, 118, 94, 118);
            bezierVertex(94, 118, 120, 118, 185, 118);
            bezierVertex(185, 126, 185, 133, 185, 140);
            bezierVertex(168, 140, 160, 140, 151, 140);
            bezierVertex(151, 140, 151, 158, 151, 190);
            bezierVertex(145, 190, 130, 190, 128, 190);
            bezierVertex(128, 190, 128, 166, 128, 139);
            bezierVertex(110, 139, 108, 139, 89, 139);
            bezierVertex(89, 140, 89, 141, 89, 143);
            bezierVertex(93, 147, 99, 153, 103, 159);
            bezierVertex(103, 159, 104, 163, 104, 169);
            bezierVertex(104, 175, 103, 178, 101, 181);
            bezierVertex(93, 190, 87, 191, 79, 191);
            bezierVertex(66, 191, 54, 191, 27, 191);
            bezierVertex(27, 191, 20, 191, 13, 191);
        endShape(CLOSE);
    popMatrix();
}
function drawSt(x,y,sx,sy,r){
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        rotate(r);
        
        stroke(0, 0, 0,100);
        strokeWeight(15);
        ST(6,5,1,1,0);
        
        stroke(171, 171, 171);
        strokeWeight(15);
        ST(0,0,1,1,0);
        
        for(var i = 0; i < 10; i++){
            stroke(200-i*4);
            strokeWeight(i);
            ST(0,0,1,1,0);
        }
        
        fill(255, 255, 255);
        noStroke();
        ST(0,0,1,1,0);  
        
    popMatrix();
}
function A(x,y,sx,sy,r,mid){
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        rotate(r);
        translate(-220,-141);
        if(!mid){
        beginShape();
            vertex(206, 118);
            bezierVertex(206, 118, 224, 118, 246, 118);
            bezierVertex(246, 118, 255, 149, 268, 191);
            bezierVertex(262, 191, 249, 191, 244, 191);
            bezierVertex(242, 186, 241, 183, 240, 180);
            bezierVertex(225, 180, 217, 180, 212, 180);
            bezierVertex(212, 179, 209, 188, 208, 191);
            bezierVertex(201, 191, 192, 191, 184, 191);
            bezierVertex(190, 172, 201, 137, 204, 124);
        endShape(CLOSE);
        }else{
        beginShape();
            vertex(227, 146);
            bezierVertex(227, 146, 224, 151, 222, 159);
            bezierVertex(226, 159, 228, 159, 230, 159);
            bezierVertex(230, 159, 229, 155, 228, 150);
        endShape(CLOSE);
        }
    popMatrix();
}
function drawA(x,y,sx,sy,r){
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        rotate(r);
        
        stroke(0, 0, 0,100);
        strokeWeight(15);
        A(6,5,1,1,0);
        
        stroke(171, 171, 171);
        strokeWeight(15);
        A(0,0,1,1,0);

        for(var i = 0; i < 10; i++){
            stroke(200-i*4);
            strokeWeight(i);
            A(0,0,1,1,0);
        }
        
        fill(255, 255, 255);
        noStroke();
        A(0,0,1,1,0);  
        noFill();
       
        strokeWeight(3);
        stroke(135, 135, 135);
        A(-2,0,1.3,1.2,0,true);

        strokeWeight(1);
        stroke(163, 163, 163);
        fill(0,0,0);
        A(0,0,1.2,1.2,0,true);
    popMatrix();
}
function R(x,y,sx,sy,r,mid){
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        rotate(r);
        translate(-309,-141);
        if(!mid){
        beginShape();
            vertex(282, 118);
            bezierVertex(282, 118, 282, 149, 281, 191);
            bezierVertex(290, 191, 300, 191, 309, 191);
            bezierVertex(309, 174, 309, 171, 309, 167);
            bezierVertex(320, 177, 327, 184, 330, 187);
            bezierVertex(337, 191, 338, 191, 349, 191);
            bezierVertex(359, 191, 377, 191, 387, 191);
            bezierVertex(387, 186, 387, 175, 387, 168);
            bezierVertex(387, 168, 371, 168, 347, 168);
            bezierVertex(341, 165, 342, 164, 343, 162);
            bezierVertex(344, 162, 351, 157, 355, 150);
            bezierVertex(359, 138, 355, 131, 349, 125);
            bezierVertex(343, 120, 339, 119, 334, 118);
            bezierVertex(314, 118, 293, 118, 289, 118);
        endShape(CLOSE);
        }
        else{
        beginShape();
            vertex(310, 136);
            bezierVertex(310, 136, 319, 136, 328, 136);
            bezierVertex(333, 137, 337, 147, 328, 149);
            bezierVertex(313, 149, 311, 149, 310, 149);
        endShape(CLOSE);
        }
    popMatrix();
}
function drawR(x,y,sx,sy,r){
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        rotate(r);
        
        stroke(0, 0, 0,100);
        strokeWeight(15);
        R(6,5,1,1,0);
        
        stroke(171, 171, 171);
        strokeWeight(15);
        R(0,0,1,1,0);
        
        for(var i = 0; i < 10; i++){
            stroke(200-i*4);
            strokeWeight(i);
            R(0,0,1,1,0);
        }
        
        fill(255, 255, 255);
        noStroke();
        R(0,0,1,1,0);  
        noFill();
       
        strokeWeight(5);
        stroke(135, 135, 135);
        R(-2,0,1,1,0,true);
        fill(0,0,0);
        strokeWeight(1);
        stroke(163, 163, 163);
        R(0,0,1,1,0,true);
    popMatrix();
}
function W(x,y,sx,sy,r){
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        rotate(r);
        translate(-69,-244);

        beginShape();
            vertex(15, 209);
            bezierVertex(15, 209, 29, 209, 42, 209);
            bezierVertex(42, 209, 47, 224, 51, 238);
            bezierVertex(51, 239, 56, 225, 61, 209);
            bezierVertex(70, 209, 72, 209, 86, 209);
            bezierVertex(90, 223, 93, 230, 95, 238);
            bezierVertex(95, 238, 99, 225, 103, 209);
            bezierVertex(114, 209, 124, 209, 128, 209);
            bezierVertex(124, 224, 110, 269, 106, 281);
            bezierVertex(102, 281, 98, 281, 82, 281);
            bezierVertex(80, 271, 77, 263, 72, 248);
            bezierVertex(70, 255, 68, 265, 62, 281);
            bezierVertex(48, 281, 43, 281, 38, 281);
        endShape(CLOSE);
      
    popMatrix();
}
function drawW(x,y,sx,sy,r){
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        rotate(r);
        
        stroke(0, 0, 0,100);
        strokeWeight(15);
        W(6,5,1,1,0);
        
        stroke(171, 171, 171);
        strokeWeight(15);
        W(0,0,1,1,0);
        
        
        for(var i = 0; i < 10; i++){
            stroke(200-i*4);
            strokeWeight(i);
            W(0,0,1,1,0);
        }
        
        fill(255, 255, 255);
        noStroke();
        W(0,0,1,1,0);  
        noFill();
      
    popMatrix();
}
function RS(x,y,sx,sy,r){
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        rotate(r);
        translate(-299,-241);

        beginShape();
        vertex(306, 258);
        bezierVertex(306, 258, 319, 258, 329, 258);
        bezierVertex(336, 256, 329, 252, 326, 248);
        bezierVertex(326, 248, 317, 239, 317, 228);
        bezierVertex(317, 228, 319, 214, 337, 209);
        bezierVertex(368, 209, 377, 209, 387, 209);
        bezierVertex(387, 209, 387, 219, 387, 230);
        bezierVertex(369, 230, 359, 230, 347, 230);
        bezierVertex(348, 235, 350, 236, 353, 239);
        bezierVertex(353, 239, 361, 246, 363, 254);
        bezierVertex(363, 260, 364, 265, 357, 274);
        bezierVertex(357, 274, 351, 280, 344, 281);
        bezierVertex(344, 281, 332, 281, 313, 281);
        bezierVertex(301, 281, 295, 281, 282, 281);
        bezierVertex(276, 282, 267, 273, 252, 257);
        bezierVertex(252, 266, 252, 272, 252, 281);
        bezierVertex(245, 281, 232, 281, 225, 281);
        bezierVertex(225, 281, 225, 233, 225, 209);
        bezierVertex(237, 209, 260, 209, 277, 209);
        bezierVertex(290, 210, 297, 220, 298, 224);
        bezierVertex(299, 231, 302, 239, 293, 247);
        bezierVertex(291, 249, 289, 251, 286, 253);
        bezierVertex(285, 258, 292, 258, 294, 258);
        endShape(CLOSE);
    popMatrix();
}
function drawRS(x,y,sx,sy,r){
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        rotate(r);
        
        stroke(0, 0, 0,100);
        strokeWeight(15);
        RS(6,5,1,1,0);
        
        stroke(171, 171, 171);
        strokeWeight(15);
        RS(0,0,1,1,0);

        for(var i = 0; i < 10; i++){
            stroke(200-i*4);
            strokeWeight(i);
            RS(0,0,1,1,0);
        }
        
        fill(255, 255, 255);
        noStroke();
        RS(0,0,1,1,0);  

        strokeWeight(2);
        stroke(135, 135, 135);
        fill(0,0,0);
        R(-53,-7,1,1,0,true);    
        
    popMatrix();
}
function STARLOGO(x,y,sx,sy,r){
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        rotate(r);

        translate(-203,-268);
        drawSt(89,200);
        fill(196, 85, 196);
        drawR(318,200);
        drawA(221,200);
        fill(0,0,0);
        drawW(62,324);
        drawA(162,312);

        fill(0,0,0);
        noStroke();
        drawRS(305,323);
    popMatrix();
}


/**********************************************/
//BACKGROUNDS//
/**********************************************/
var blueSky = false;
function crate(x, y, sx, sy) {
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    
    //crate and stuff
    pushMatrix();
    translate(15, 0);
    fill(129, 107, 78);
    rect(186, 435, 61, 70);
    
    fill(150, 133, 107);
    beginShape();
    vertex(246, 506);
    vertex(262, 500);
    vertex(262, 432);
    vertex(247, 436);
    endShape();
    
    fill(199, 174, 141);
    rect(183, 432, 79, 4);
    
    //beam
    fill(95, 70, 54);
    rect(251, 456, 2, 48);
    fill(140, 119, 93);
    rect(253, 455, 2, 48);
    
    fill(165, 141, 115);
    rect(249, 451, 6, 4);
    popMatrix();
    
    
    popMatrix();
}
function entrance(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    
    fill(57, 43, 50);
    arc(485, 460, 15, 108, 181, 359.4);
    
    fill(88, 68, 59);
    beginShape();
    vertex(478, 437);
    vertex(479, 437);
    vertex(485, 460);
    vertex(478, 460);
    endShape(CLOSE);
    
    fill(126, 106, 106);
        beginShape();
    vertex(479, 437);
    vertex(482, 437);
    vertex(488, 460);
    vertex(484, 460);
    endShape(CLOSE);
    
    
    popMatrix();
}
function pole(x, y, sx, sy) {
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    
    //detail poles
    fill(109, 90, 65);
    

    beginShape();
    vertex(145, 325);
    vertex(146, 322);
    vertex(224, 404);
    vertex(224, 408);
    endShape(CLOSE);
    
    fill(155, 128, 106);
        beginShape();
    vertex(151, 324);
    vertex(146, 322);
    vertex(224, 404);
    vertex(227, 404);
    endShape(CLOSE);
    
    rect(224, 404, 4, 4);
    
    popMatrix();
}
function building1WithStairs(x, y, sx, sy) {
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    //building 1 with stairs {
    
    //wall
    
    fill(136, 118, 108);
    beginShape();
    vertex(0, 260);
    vertex(90, 280);
    vertex(90, 470);
    vertex(0, 460);
    endShape();
    
    fill(48, 48, 48);
    beginShape();
    vertex(0, 260);
    vertex(90, 272);
    vertex(90, 285);
    vertex(0, 265);
    endShape();
    
    fill(145, 130, 112);
    beginShape();
    vertex(0, 250);
    vertex(95, 270);
    vertex(95, 285);
    vertex(0, 265);
    endShape();
    
    //slant
    fill(103, 87, 72);
    beginShape();
    vertex(65, 355);
    vertex(75, 340);
    vertex(135, 410);
    vertex(135, 500);
    vertex(94, 500);
    vertex(65, 480);
    endShape(CLOSE);
    
    fill(133, 110, 87);
    beginShape();
    vertex(134, 410);
    vertex(235, 410);
    vertex(235, 500);
    vertex(134, 500);
    endShape(CLOSE);
    
    //shade
        fill(46, 46, 46);
    beginShape();
    vertex(132, 425);
    vertex(235, 426);
    vertex(233, 419);
    endShape();
    
    fill(133, 110, 87);
    rect(135, 410, 100, 15);
    

    
    //roof
    //fill(221, 206, 175);
    fill(199, 174, 141);
    //noFill();
    //stroke(0, 0, 0);
    
    beginShape();
    vertex(90, 305);
    vertex(100, 307);
    vertex(105, 310);
    vertex(111, 316);
    vertex(115, 324);
    vertex(150, 324);
    vertex(233, 410);
    vertex(135, 410);
    vertex(75, 340);
    vertex(90, 340);
    vertex(90, 305);
    
    endShape();
    
    
    
    
    noStroke();
    
    
    fill(28, 26, 28);
    rect(-5, 319, 20, 103);
    
    fill(121, 100, 79);
    beginShape();
    vertex(30, 465);
    vertex(2, 382);
    vertex(0, 382);
    vertex(0, 560);
    vertex(16, 560);
    endShape();
    
    fill(121, 100, 79);
    beginShape();
    vertex(1, 382);
    vertex(2, 339);
    vertex(7, 319);
    vertex(10, 340);
    vertex(14, 370);
    vertex(13, 414);
    vertex(30, 480);
    vertex(60, 480);
    vertex(135, 530);
    vertex(170, 530);
    vertex(170, 510);
    vertex(150, 510);
    vertex(70, 455);
    vertex(40, 455);
    vertex(26, 410);
    vertex(26, 369);
    vertex(18, 318);
    vertex(-12, 318);
    
    endShape();
    
    //stairs
    
    //fill(43, 43, 43);
    beginShape();
    vertex(67, 476);
    vertex(147, 530);
    vertex(137, 530);
    vertex(68, 485);
    endShape(CLOSE);
    
    
    
    fill(121, 100, 79);
    beginShape();
    vertex(140, 530);
    vertex(140, 527);
    vertex(70, 550);
    vertex(70, 553);
    
    endShape(CLOSE);
    beginShape();
    vertex(130, 520);
    vertex(130, 525);
    vertex(60, 547);
    vertex(41, 545);
    
    endShape(CLOSE);

    beginShape();
    vertex(118, 511);
    vertex(118, 516);
    vertex(60, 536);
    vertex(41, 534);
    endShape(CLOSE);
    
    beginShape();
    vertex(102, 501);
    vertex(102, 509);
    vertex(40, 530);
    vertex(42, 520);
    endShape(CLOSE);
    
    beginShape();
    vertex(90, 492);
    vertex(90, 498);
    vertex(69, 506);
    vertex(68, 499);
    endShape(CLOSE);
    

    pole();
    //pole(-55, 0, 1.0, 1.0);
    //pole(-25, 0, 1.0, 1.0);
    
    noStroke();
    
    
    fill(184, 163, 143);
    beginShape();
    vertex(26, 462);
    vertex(23, 440);
    vertex(10, 404);
    endShape();
    
    //stroke(0, 0, 0);
    //noFill();
    beginShape();
    vertex(38, 450);
    vertex(43, 450);
    vertex(28, 410);
    vertex(28, 340);
    vertex(26, 318);
    vertex(20, 304);
    vertex(15, 300);
    vertex(5, 299);
    vertex(1, 302);
    vertex(-6, 323);
    vertex(0, 318);
    vertex(17, 318);
    vertex(25, 365);
    vertex(25, 410);
    endShape(CLOSE);
    

    beginShape();
    vertex(170, 510);
    vertex(170, 507);
    vertex(150, 507);
    vertex(75, 455);
    vertex(70, 455);
    vertex(150, 510);
    vertex(170, 510);
    endShape();
    
    
    
    
    noStroke();
    fill(199, 174, 141);
    rect(10, 470, 60, 90);
    ellipse(40, 469, 60, 50);
    ellipse(40, 555, 60, 25);
    

    
    
    
    //}
    
    popMatrix();
}
function blackTower(x, y, sx, sy) {
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    
    fill(17, 16, 21);
    rect(246, 300, 65, 55);
    rect(246, 339, 5, 50);
    rect(270, 339, 10, 50);
    rect(254, 361, 16, 28);
    rect(307, 340, 16, 48);
    arc(240, 389, 20, 25, 180, 360);
    
    rect(259, 285, 40, 15);
    rect(259, 265, 5, 20);
    rect(269, 265, 8, 20);
    rect(281, 265, 3, 20);
    rect(288, 265, 11, 36);
    rect(284, 265, 8, 11);
    rect(262, 265, 8, 5);
    
    rect(257, 240, 44, 25);
    rect(257, 215, 20, 25);
    rect(281, 215, 7, 25);
    rect(293, 215, 8, 25);
    rect(276, 226, 8, 8);
    rect(276, 215, 19, 5);
    
    rect(257, 180, 2, 35);
    rect(259, 180, 1, 8);
    rect(259, 207, 4, 8);
    
    rect(271, 140, 3, 77);
    rect(268, 144, 3, 12);
    rect(270, 195, 5, 20);
    
        rect(285, 175, 2, 40);
    rect(283, 195, 4, 20);
    
            rect(299, 155, 2, 60);
    rect(297, 204, 4, 20);
    
    
    popMatrix();
}
function tower1(x, y, sx, sy) {
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    
    
        fill(150, 141, 123);
    rect(30, 170, 100, 20);
    fill(205, 188, 170);
    arc(79, 170, 100, 95, 180, 360);
    fill(150, 141, 123);
    rect(15, 186, 130, 100);
    fill(205, 188, 170);
    arc(80, 186, 130, 10, 180, 360);
    fill(150, 141, 123);
    rect(0, 285, 160, 165);
    fill(205, 188, 170);
    arc(79, 286, 160, 10, 180, 360);
    
    
    
    
    
    stroke(46, 35, 45);
    line(145, 450, 145, 285);
    line(130, 281, 130, 187);
    
    
    
    
    strokeWeight(2);
    line(152, 429, 152, 392);
    line(152, 343, 152, 305);
    
        line(137, 215, 137, 195);
    line(137, 265, 137, 245);
    
    
    noStroke();
    fill(150, 141, 123);

    beginShape();
    vertex(145, 286);
    vertex(160, 286);
    vertex(147, 278);
    vertex(133, 278);
    endShape(CLOSE);
    
    fill(205, 188, 170);
    
        beginShape();
    vertex(151, 286);
    vertex(160, 286);
    vertex(147, 278);
    vertex(137, 278);
    endShape(CLOSE);
    
    
    pushMatrix();
    translate(-17, -100);
    fill(150, 141, 123);
        beginShape();
    vertex(145, 286);
    vertex(160, 286);
    vertex(147, 278);
    vertex(133, 278);
    endShape(CLOSE);
    
    fill(205, 188, 170);
    
        beginShape();
    vertex(151, 286);
    vertex(160, 286);
    vertex(147, 278);
    vertex(137, 278);
    endShape(CLOSE);
    
    popMatrix();
    
    
    
    
    popMatrix();
}
function tower2(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    fill(42, 41, 58);
    //rect(143, 214, 55, 10);
    
    fill(156, 147, 128);
    rect(148, 200, 45, 100);
    rect(145, 184, 51, 35);
    arc(170, 184, 51, 10, 180, 360);
    fill(42, 41, 58);
    rect(147, 221, 47, 1);
    
    fill(205, 188, 170);
    arc(170, 186, 51, 40, 180, 360);
    
    popMatrix();
}
function tower3(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    fill(161, 142, 121);
    rect(600, 314, 70, 75);
    rect(605, 270, 60, 45);
    fill(29, 25, 39);
    rect(605, 310, 60, 5);
    fill(69, 60, 68);
    rect(607, 305, 56, 5);
    fill(205, 188, 170);
    arc(635, 270, 55, 45, 180, 360);
    fill(161, 142, 121);
    arc(635, 271, 60, 30, 180, 360);
    
    
    popMatrix();
}
function backBlackTower(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    fill(76, 67, 87);
    rect(619, 277, 28, 34);
    
    fill(52, 43, 64);
    rect(619, 295, 7, 7);
    rect(638, 295, 7, 7);
    rect(610, 310, 40, 75);
     rect(615, 340, 40, 45);
    rect(575, 366, 40, 20);
    
    fill(76, 67, 87);
    rect(613, 313, 33, 35);
    rect(626, 345, 24, 51);
    rect(600, 374, 40, 13);
    
    popMatrix();
}
function tower4(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    
        //lighter back
    fill(189, 171, 153);
    rect(698, 297, 29, 44);
    
    rect(709, 274, 8, 44);
    rect(710, 266, 6, 44);
    
    //back
    fill(78, 69, 89);
    rect(701, 310, 23, 45);
    rect(700, 295, 25, 20);
    //bottom
    fill(128, 119, 123);
    rect(695, 341, 35, 30);
    rect(700, 330, 25, 10);
    
    //top
    rect(703, 285, 20, 10);
    arc(713, 286, 19, 15, 180, 360);
    
    //lighter
    fill(189, 171, 153);
    rect(703, 312, 19, 17);
    rect(702, 298, 21, 15);
    
    
    popMatrix();
}

function background3(x, y) {
    pushMatrix();
    translate(x, y);
    noStroke();
    
    //background {
    if(blueSky === false) {
        
        var c1 = color(231, 156, 83);
    var c2 = color(250, 0, 0);
    for(var i = 0; i < height; i +=6) {
        noStroke();
        fill(lerpColor(c1, c2, i/width));
        rect(0 , i, width, 6);
    }  
    //background(231, 156, 83);
    
    }
    else if(blueSky === true) {
    background(107, 157, 227);
    }
    
    //}
    
    //suns {
    //if(blueSky === false) {
    fill(239, 197, 68);
    ellipse(875, 55, 60, 60);
    fill(240, 172, 65);
    ellipse(975, 115, 35, 35);
    
    //}
    
    
    //}

    //towers {
    //the very back {
    
    
    fill(150, 141, 123);

    beginShape();
    vertex(533, 370);
    vertex(545, 370);
    vertex(545, 330);
    vertex(550, 330);
    vertex(550, 325);
    vertex(560, 325);
    vertex(560, 300);
    vertex(605, 300);
    vertex(605, 400);
    vertex(533, 400);
    endShape();
    
    rect(605, 280, 159, 187);
    
        fill(52, 43, 64);
    rect(560, 323, 44, 1);
    
    
    
    //tops
    fill(205, 188, 170);
    arc(583, 300, 46, 10, 181, 360);
    arc(684, 282, 159, 61, 181, 360);
    
    fill(150, 141, 123);
    arc(583, 300, 46, 4, 181, 360);
    arc(684, 283, 159, 25, 181, 360);
    
    
    noStroke();
    //}
    
    tower2();
    tower1(-20, 0, 1);
    tower1(98, 174, 1.2, 0.9);
    tower1(382, 176, 0.8, 0.5);
    tower3(68, 171, 0.7);
    tower3(17, -75, 1.2);
    backBlackTower(-18, 0);
    //tower4(90, 45, 0.9);
    tower4(-21, 24, 1.0);
    
    
    //}
    
    //ground {
    if(blueSky === false) {
    fill(222, 182, 135);
    }
    else if(blueSky === true) {
    fill(231, 219, 176);
    }
    
    //fill(231, 219, 176); //<-- goes good with blue sky
    rect(0, 400, 2000, 200);
    //}
    
    /////////////////////QUAKER SIDE 😏
    
    //black { 
    //wall
    fill(122, 112, 98);
    rect(576, 385, 115, 53);
    fill(205, 188, 170);
    rect(576, 385, 115, 2);
    rect(605, 389, 5, 5);
    fill(100, 77, 58);
    rect(650, 395, 25, 43);
    
    fill(40, 27, 38);
    rect(478, 383, 100, 60);
    rect(497, 380, 5, 5);
    rect(523, 379, 5, 5);
    rect(550, 378, 5, 5);
    rect(578, 415, 25, 28);
    ellipse(627, 398, 22, 18);
    rect(603, 398, 40, 40);
    

    
    fill(147, 118, 100);
    rect(568, 383, 2, 60);
    rect(560, 395, 19, 2);
    rect(560, 414, 19, 2);
    rect(560, 415, 9, 8);
    rect(560, 432, 19, 2);
    
    
    
    rect(579, 432, 25, 2, 2);
    rect(583, 415, 2, 28, 2);
    rect(570, 422, 33, 2, 2);
    rect(597, 415, 2, 28, 2);
    
    
    
    rect(477, 397, 20, 8);
    arc(524, 400, 15, 16, 180, 360);
    
    fill(73, 65, 76);
        rect(606, 401, 34, 33, 0);
    //rect(606, 419, 15, 15, 0);
    //rect(625, 419, 15, 15, 0);
    //rect(625, 401, 15, 15, 0);
    
        //tower thingy idk 
    fill(94, 81, 85);
    rect(615, 385, 5, 55);
    rect(630, 385, 5, 55);
    rect(616, 361, 18, 25);
    fill(43, 35, 58);
    rect(619, 330, 13, 31);
    
    //}
    
    //___________________RIGHT SIDE
    
    //last building on the right {
    fill(201, 181, 170);
    ellipse(693, 404, 40, 50);
    
    //round
    fill(205, 188, 170);
    ellipse(787, 365, 100, 105);
    
    
    fill(134, 97, 81);
    beginShape();
        vertex(665, 450);
        vertex(665, 407);
        vertex(690, 407);
        vertex(690, 365);
        vertex(732, 365);
        vertex(732, 450);
    endShape(CLOSE);
    //top
    fill(205, 188, 170);
    rect(688, 364, 45, 3);
    beginShape();
    vertex(733, 364);
    vertex(765, 340);
    vertex(769, 340);
    vertex(732, 370);
    endShape(CLOSE);
    
    fill(134, 97, 81);
    beginShape();
    vertex(734, 368);
    vertex(768, 340);
    vertex(768, 470);
    vertex(732, 450);
    endShape(CLOSE);
    //corner
    fill(101, 75, 60);
    rect(732, 367, 3, 83);
    
    //idk
    fill(72, 42, 33);
    rect(778, 345, 22, 43);

    beginShape();
    vertex(781, 341);
    vertex(803, 331);
    vertex(803, 345);
    endShape();
    
    fill(73, 47, 41);
    rect(803, 331, 10, 10);
    fill(104, 76, 62);
    rect(805, 332, 6, 7);
    noStroke();
    
    
    fill(135, 108, 90);
    rect(775, 340, 65, 5);
    
    
        fill(205, 188, 170);
    beginShape();
    vertex(768, 490);
    vertex(733, 490);
    vertex(729, 488);
    vertex(741, 467);
    vertex(759, 465);
    vertex(770, 471);
    endShape();
    

    
    fill(89, 62, 47);
        beginShape();
    vertex(768, 385);
    vertex(767, 468);
    vertex(759, 465);
    vertex(763, 385);
    endShape();
    
    noStroke();
    
    //3d shade
    fill(118, 95, 80);
    beginShape();
    vertex(768, 340);
    vertex(775, 340);
    vertex(790, 359);
    vertex(790, 362);
    vertex(795, 368);
    vertex(800, 385);
    vertex(800, 490);
    vertex(735, 490);
    vertex(745, 470);
    vertex(768, 470);
    endShape(CLOSE);
    crate(890, 105, -0.7, 0.7);
    
    fill(133, 112, 99);
     beginShape();
    vertex(768, 386);
    vertex(762, 389);
    vertex(758, 349);
    vertex(768, 341);
    endShape();
    
    
        fill(205, 188, 170);
    beginShape();
    vertex(763, 388);
    vertex(758, 467);
    vertex(762, 466);
    vertex(765, 385);
    endShape();
    
    //back wall
    fill(130, 94, 80);
    rect(800, 345, 40, 145);
    
    
    
    
    
    
    
    noStroke();
    //}
    
    //log {
    fill(205, 188, 170);
    ellipse(1195, 255, 170, 170);
    
    pushMatrix();
    translate(-1526, -795);
    scale(3.2);
        fill(72, 42, 33);
    

    beginShape();
    vertex(780, 346);
    vertex(780, 337);
    vertex(825, 322);
    vertex(825, 341);
    endShape();
    
    fill(73, 47, 41);
    rect(825, 322, 19, 19);
    fill(104, 76, 62);
    rect(827, 324, 15, 15);
    
    popMatrix();
    //}
    
    //middle building on the right {
    pushMatrix();
    translate(5, 0);
    
    fill(138, 118, 102);
    beginShape();
    vertex(812, 495);
    vertex(820, 185);
    vertex(850, 150);
    vertex(850, 520);
    endShape(CLOSE);
    
    fill(122, 96, 76);
    beginShape();
    vertex(850, 520);
    vertex(850, 150);
    vertex(950, 150);
    vertex(1000, 520);
    endShape();
    rect(965, 289, 50, 231);
    
    
    
    fill(212, 180, 166);
        beginShape();
    vertex(816, 308);
    vertex(817, 304);
    vertex(850, 285);
    vertex(850, 288);
    endShape(CLOSE);
    
    fill(52, 36, 46);
    beginShape();
    vertex(850, 287);
    vertex(850, 284);
    vertex(967, 284);
    vertex(968, 287);
    endShape();
    //rect(881, 309, 132, 210);
    
    
    //entrance
    
    fill(212, 180, 166);

    beginShape();
    vertex(820, 398);
    vertex(808, 398);
    vertex(782, 500);
    vertex(820, 500);
    endShape();
    
    fill(100, 81, 75);
    beginShape();
    vertex(820, 400);
    vertex(810, 400);
    vertex(785, 500);
    vertex(820, 500);
    endShape();
    
    pushMatrix();
    translate(15, 0);
        fill(212, 180, 166);

    beginShape();
    vertex(820, 398);
    vertex(808, 398);
    vertex(782, 510);
    vertex(820, 510);
    endShape();
    
    fill(100, 81, 75);
    beginShape();
    vertex(820, 400);
    vertex(810, 400);
    vertex(785, 510);
    vertex(820, 510);
    endShape();
    
    popMatrix();
    
    
    
    
    noStroke();
    
    
    popMatrix();
    
    
    
    
    //}
    
    //first building on the right {
    
    
    
    fill(128, 104, 92);

    beginShape();
    vertex(880, 519);
    vertex(880, 322);
    vertex(915, 295);
    vertex(915, 535);
    endShape(CLOSE);
    
    fill(105, 85, 71);

    beginShape();
    vertex(915, 535);
    vertex(915, 295);
    vertex(1200, 295);
    vertex(1200, 535);
    endShape(CLOSE);
    
    //end
    fill(138, 117, 98);
        beginShape();
    vertex(1135, 535);
    vertex(1135, 227);
    vertex(1200, 203);
    vertex(1200, 650);
    endShape(CLOSE);
    
    //entrance's
    fill(17, 17, 5);
    rect(950, 419, 148, 115);
    arc(1024, 420, 147, 165, 180, 360);
    
    fill(71, 52, 52);
    rect(887, 405, 21, 115);
    arc(897.6, 406, 21, 115, 180, 360);
    beginShape();
    vertex(886, 520);
    vertex(908, 518);
    vertex(907, 530);
    endShape();
    
    
    
    noStroke();
    //}
    
    //-------------------LEFT SIDE
    //Adobe go Brrrr {
    
    fill(201, 181, 170);
    ellipse(415, 400, 113, 100);
    
    fill(135, 109, 92);
    beginShape();
    vertex(440, 400);
    vertex(450, 400);
    vertex(450, 390);
    vertex(470, 390);
    vertex(470, 460);
    vertex(438, 460); 
    endShape();
    rect(530, 390, 20, 10);
    
    
    fill(150, 119, 100);
    beginShape();
    vertex(470, 390);
    vertex(478, 390);
    vertex(480, 400);
    vertex(545, 400);
    vertex(545, 390);
    vertex(560, 390);
    vertex(560, 458);
    vertex(470, 460);
    endShape();
    
    //entrances
    entrance();
    entrance(30, -1);
    entrance(60, -2);
    
    noStroke();
    //}
    
    //uhh second one {
    
    //roof
    fill(198, 178, 145);
    beginShape();
    vertex(315, 360);
    vertex(374, 360);
    vertex(440, 400);
    vertex(349, 400);
    endShape();
    
    fill(100, 77, 58);
    beginShape();
    vertex(345, 394);
    vertex(440, 400);
    vertex(440, 470);
    vertex(345, 470);
    endShape();
    
    
    fill(113, 91, 79);
    //noFill();
    //stroke(0, 0, 0);
    beginShape();
    vertex(280, 360);
    vertex(315, 360);
    vertex(355, 395);
    vertex(349, 410);
    vertex(280, 410);
    endShape();
    
    
    
    
    noStroke();
    //}
    
    //small wall and building 1 {
        fill(101, 83, 68);
    rect(210, 389, 120, 111);
    
    fill(107, 88, 73);
        beginShape();
    vertex(330, 389);
    vertex(205, 389);
    vertex(350, 387);
    vertex(350, 491);
    vertex(330, 500);
    endShape();
    
    //buidings 
    building1WithStairs(0, 0);
    
    //}
    
    //smallwall crates {
    
    //enger7 tank hahahaha
    //I bet no one will read this 😏
    
    
    
    fill(56, 51, 65);
    
    rect(276, 494, 38, 6);
    rect(295, 491, 15, 6);
    
    beginShape();
    vertex(315, 500);
    vertex(315, 490);
    vertex(320, 485);
    vertex(320, 475);
    vertex(315, 470);
    vertex(315, 450);
    vertex(320, 445);
    vertex(320, 435);
    vertex(315, 430);
    vertex(315, 417);
    vertex(310, 415);
    vertex(310, 500);
    
    endShape(CLOSE);
    noStroke();
    
    
    fill(158, 140, 125);
    rect(244, 410, 65, 80, 10);
    fill(249, 246, 232);
    arc(277, 415, 65, 26, -180, 0);
    
    
    
    
    
    
    
    //crate and stuff
    crate();
    
    //crate gen ig
    fill(125, 112, 101);
    rect(180, 483, 15, 25, 4);
    rect(180, 460, 3, 25);
    rect(192, 460, 3, 25);
    rect(187, 460, 3, 25);
    rect(180, 456, 15, 10);
    fill(138, 122, 109);
    rect(177, 455, 20, 6);
    
    
    
    blackTower(57, 78, 0.8);
    
    
    
    
    
    
    
    
    
    //}
    

    popMatrix();
}

var blueLights = false;
function CorinsDarthVader(x, y, sx, sy) {
    pushMatrix();
    translate(x, y);
    scale(sx, sy);

var headColor = color(125, 4, 4);
fill(0,0,0);
noStroke();

//Head part{
beginShape();
    vertex(183, 5);
    bezierVertex(183, 5, 184, 90, 184, 156);
    bezierVertex(187, 158, 186, 149, 187, 142);
    bezierVertex(188, 113, 187, 80, 186, 1);
    bezierVertex(195, 1, 208, 1, 212, 1);
    bezierVertex(212, 36, 211, 94, 212, 142);
    bezierVertex(212, 142, 212, 157, 214, 156);
    bezierVertex(215, 152, 215, 144, 215, 112);
    bezierVertex(215, 75, 216, 38, 215, 5);
    bezierVertex(252, 5, 279, 14, 298, 41);
    bezierVertex(298, 41, 320, 73, 326, 157);
    bezierVertex(334, 170, 350, 190, 372, 252);
    bezierVertex(381, 279, 385, 292, 387, 304);
    bezierVertex(388, 311, 387, 315, 383, 320);
    bezierVertex(366, 339, 363, 343, 357, 349);
    bezierVertex(357, 349, 349, 312, 337, 266);
    bezierVertex(326, 232, 313, 212, 303, 201);
    bezierVertex(287, 186, 278, 184, 271, 183);
    bezierVertex(264, 182, 260, 182, 254, 183);
    bezierVertex(236, 191, 220, 212, 211, 221);
    bezierVertex(205, 225, 198, 232, 188, 221);
    bezierVertex(169, 200, 165, 196, 158, 190);
    bezierVertex(139, 179, 117, 176, 98, 199);
    bezierVertex(86, 214, 75, 228, 57, 281);
    bezierVertex(57, 281, 48, 321, 43, 349);
    bezierVertex(35, 345, 21, 324, 12, 313);
    bezierVertex(14, 295, 18, 282, 27, 255);
    bezierVertex(40, 222, 43, 214, 52, 196);
    bezierVertex(62, 174, 61, 171, 69, 163);
    bezierVertex(72, 156, 74, 147, 76, 133);
    bezierVertex(79, 112, 84, 89, 86, 82);
    bezierVertex(93, 49, 107, 35, 114, 27);
    bezierVertex(126, 17, 137, 11, 154, 7);
    bezierVertex(163, 6, 175, 5, 178, 5);
endShape(CLOSE);
//}


//Main face part{
    beginShape();
    vertex(49, 337);
    bezierVertex(49, 337, 69, 223, 109, 193);
    bezierVertex(122, 184, 145, 176, 176, 213);
    bezierVertex(194, 236, 202, 229, 209, 227);
    bezierVertex(241, 188, 250, 189, 261, 186);
    bezierVertex(282, 181, 299, 200, 309, 218);
    bezierVertex(310, 218, 334, 253, 348, 338);
    bezierVertex(334, 327, 317, 327, 308, 323);
    bezierVertex(308, 323, 297, 321, 289, 323);
    bezierVertex(287, 328, 282, 341, 278, 355);
    bezierVertex(250, 371, 218, 389, 199, 400);
    bezierVertex(199, 400, 156, 376, 121, 355);
    bezierVertex(116, 340, 112, 329, 111, 326);
    bezierVertex(111, 326, 108, 321, 100, 323);
    bezierVertex(100, 322, 69, 326, 52, 336);
    endShape(CLOSE);
//}


fill(headColor);

//Eyebrows{

beginShape();
    vertex(176, 174);
    bezierVertex(176, 174, 143, 137, 86, 181);
    bezierVertex(96, 186, 116, 158, 147, 165);
    bezierVertex(155, 167, 165, 171, 171, 172);
endShape();

beginShape();
vertex(223, 173);
bezierVertex(223, 173, 238, 161, 256, 160);
bezierVertex(257, 161, 275, 152, 311, 181);
bezierVertex(307, 182, 286, 167, 273, 166);
bezierVertex(273, 166, 256, 165, 244, 166);
bezierVertex(233, 170, 228, 173, 223, 176);
endShape();

//}


//Eyes{
beginShape();
vertex(185, 229);
bezierVertex(185, 229, 147, 172, 116, 194);
bezierVertex(94, 222, 156, 231, 183, 230);
endShape(CLOSE);

beginShape();
vertex(212, 230);
bezierVertex(212, 230, 258, 165, 284, 197);
bezierVertex(298, 225, 245, 228, 219, 230);
endShape(CLOSE);
//}

//Under eye thingys {
beginShape();
vertex(118, 229);
bezierVertex(118, 227, 130, 251, 178, 239);
bezierVertex(179, 247, 139, 259, 113, 228);
endShape();

beginShape();
vertex(217, 238);
bezierVertex(221, 238, 261, 253, 287, 223);
bezierVertex(278, 244, 257, 254, 221, 241);
endShape();
//}

//broken nose (obi-one punched it ig){
beginShape();
vertex(185, 244);
bezierVertex(185, 244, 200, 236, 215, 244);
bezierVertex(212, 234, 192, 233, 186, 241);
endShape();

beginShape();
vertex(189, 249);
bezierVertex(189, 249, 200, 237, 210, 250);
bezierVertex(203, 248, 198, 245, 189, 251);
endShape();
//}

//Skin wrinkles {
beginShape();
vertex(110, 252);
bezierVertex(110, 252, 117, 258, 124, 262);
bezierVertex(136, 259, 162, 254, 176, 263);
bezierVertex(178, 265, 185, 267, 165, 273);
bezierVertex(152, 283, 146, 297, 142, 321);
bezierVertex(137, 318, 144, 292, 149, 283);
bezierVertex(154, 271, 166, 268, 170, 266);
bezierVertex(170, 266, 153, 258, 124, 268);
bezierVertex(120, 264, 116, 261, 111, 255);
endShape();

beginShape();
vertex(292, 250);
bezierVertex(292, 250, 285, 258, 279, 265);
bezierVertex(272, 272, 253, 258, 230, 266);
bezierVertex(246, 276, 253, 274, 260, 321);
bezierVertex(260, 321, 258, 326, 256, 312);
bezierVertex(249, 288, 244, 274, 222, 268);
bezierVertex(216, 265, 225, 262, 235, 259);
bezierVertex(261, 257, 268, 261, 274, 262);
bezierVertex(278, 261, 280, 258, 289, 252);
endShape(CLOSE);

//}


fill(headColor);
stroke(headColor);




strokeWeight(6);
beginShape();
vertex(193, 285);
bezierVertex(193, 285, 167, 313, 134, 348);
bezierVertex(143, 347, 195, 349, 269, 349);
bezierVertex(254, 336, 216, 298, 200, 280);
endShape();

//Black face mask{
fill(0, 0, 0);
noStroke();
beginShape();
vertex(154, 333);
vertex(161, 327);
vertex(167, 321);
vertex(167, 344);
vertex(154, 344);
endShape(CLOSE);

beginShape();
vertex(187, 300);
vertex(187, 344);
vertex(174, 344);
vertex(174, 313);
endShape();

beginShape();
vertex(193, 293);
vertex(206, 293);
vertex(206, 344);
vertex(193, 344);
vertex(193, 344);
endShape();

beginShape();
vertex(213, 303);
vertex(214, 344);
vertex(225, 344);
vertex(225, 314);
endShape();

beginShape();
vertex(233, 322);
vertex(233, 322);
vertex(233, 344);
vertex(244, 344);
vertex(244, 333);
endShape();
//}

fill(headColor);
noStroke();

beginShape();
vertex(108, 288);
vertex(126, 353);
vertex(126, 353);
vertex(198, 394);
vertex(198, 394);
vertex(271, 353);
vertex(291, 288);
vertex(268, 337);
vertex(256, 341);
vertex(255, 347);
vertex(255, 347);
vertex(260, 355);
vertex(251, 359);
vertex(251, 359);
vertex(145, 359);
vertex(145, 359);
vertex(134, 360);
vertex(283, 358);
vertex(170, 359);
vertex(134, 356);
vertex(134, 356);
vertex(134, 340);
endShape();


stroke(headColor);
strokeWeight(3);
fill(0, 0, 0);
ellipse(199.5,281,20,20);


stroke(headColor);
fill(headColor);
strokeWeight(3);
ellipse(132,348,17,17);
ellipse(268,348,17,17);

fill(headColor);
stroke(0, 0, 0);
strokeWeight(3);
ellipse(132,348,14,14);
ellipse(268,348,14,14);


noStroke();
fill(0, 0, 0);
beginShape();
vertex(147, 362);
vertex(251, 362);
vertex(200, 390);
endShape(CLOSE);
popMatrix();
}
function commandConsole(x, y, sx, sy) {
    pushMatrix();
    translate(x - 500, y);
    scale(sx, sy);
    
    fill(23, 24, 26);
    stroke(6, 12, 15);

    //botom
    beginShape();
    vertex(805, 225);
    vertex(750, 225);
    vertex(750, 214);
    vertex(805, 214);
    endShape(CLOSE);
    
    
    //stroke(255, 0, 0);
    //noFill();
    
        beginShape();
    vertex(734, 206);
    vertex(750, 224);
    vertex(750, 214);
    vertex(734, 197);
    endShape(CLOSE);
    
    //left gray
    pushMatrix();
    //noStroke();
    fill(105, 112, 120);
    translate(-14, -15);
        beginShape();
    vertex(805, 140);
    vertex(790, 140);
    bezierVertex(796, 207, 729, 201, 755, 200);
    vertex(750, 200);
    vertex(763, 218);
    vertex(805, 221);
    endShape(CLOSE);
    popMatrix();
    
    
    
    //gray
    fill(105, 112, 120);
    
    noStroke();
    stroke(6, 12, 15);
    //noFill();
    beginShape();
    vertex(805, 140);
    vertex(790, 140);
    bezierVertex(796, 207, 729, 202, 750, 201);
    vertex(750, 204);
    vertex(750, 214);
    vertex(805, 214);
    endShape(CLOSE);
    
    noStroke();
    beginShape();
    vertex(735, 185);
    vertex(734, 195);
    vertex(750, 214);
    vertex(750, 205);
    endShape(CLOSE);
    stroke(6, 12, 15);
    
    
    //black curve
    fill(41, 37, 43);
    
    beginShape();
    vertex(802, 143);
    vertex(794, 143);
    bezierVertex(798, 215, 727, 202, 765, 210);
    vertex(765, 210);
    vertex(755, 210);
    vertex(800, 210);
    endShape(CLOSE);
    
    beginShape();
    vertex(736, 191);
    vertex(736, 193);
    vertex(748, 208);
    vertex(748, 207);
    endShape(CLOSE);
    
    
    //top
    stroke(6, 12, 15);
    fill(105, 112, 120);
    beginShape();
    vertex(790, 140);
    vertex(804, 140);
    vertex(791, 125);
    vertex(776, 125);
    endShape(CLOSE);
    
    
    fill(41, 37, 43);
        beginShape();
    vertex(793, 137);
    vertex(797, 137);
    vertex(789, 128);
    vertex(784, 128);
    endShape(CLOSE);
    
    
    
    
    //red strip
    fill(116, 31, 10);
        beginShape();
    vertex(798, 162);
    vertex(794, 162);
    vertex(788, 180);
    vertex(798, 180);
    endShape(CLOSE);
    
    //red button 
    fill(123, 106, 103);
    strokeWeight(1);
    //noStroke();
    ellipse(791, 132, 8, 6);
    
    fill(168, 48, 37);
    beginShape();
    vertex(788, 131);
    vertex(789, 120);
    vertex(794, 120);
    vertex(795, 131);
    endShape();
    
    noStroke();
    ellipse(791, 131, 5, 3);
    fill(194, 89, 79);
    ellipse(791, 122, 5, 3);
    
    //all the buttons and the control pannel 
    fill(128, 56, 46);
    stroke(6, 12, 15);
    strokeWeight(2);

    
    beginShape();
    vertex(780, 138);
    bezierVertex(780, 184, 744, 186, 745, 188);
    vertex(751, 195);
    bezierVertex(780, 185, 784, 169, 786, 145);
    
    endShape(CLOSE);
    
    //keyboard
    
    fill(235, 208, 147);
    noStroke();
    beginShape();
    vertex(748, 187);
    vertex(753, 193);
    vertex(760, 189);
    vertex(754, 185);
    endShape();
    
    //gray thing for detail
    fill(41, 52, 55);
    stroke(6, 12, 15);
    strokeWeight(1);
    beginShape();
    vertex(760, 181);
    vertex(765, 177);
    vertex(773, 182);
    vertex(766, 186);
    endShape(CLOSE);    
    
    //sonar
    strokeWeight(2);
    fill(50, 127, 53);
        beginShape();
    vertex(772, 169);
    vertex(778, 174);
    vertex(783, 163);
    vertex(778, 158);
    endShape(CLOSE);  
    
    
    
    //buttons on gray thing
    noStroke();
    fill(143, 150, 153);
    ellipse(765, 180, 2, 2);
    fill(133, 50, 52);
    ellipse(769, 183, 2, 2);
    

    
    
    noStroke();
    popMatrix();
}
function reactor(x, y, sx, sy, r) {
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    rotate(r);
    strokeWeight(1);
    //black base
    fill(9, 27, 39);
    //fill(255, 0, 0);
    noStroke();
    beginShape();
    vertex(515, 450);
    vertex(550, 481);
    vertex(665, 484);
    vertex(705, 450);
    vertex(705, 415);
    vertex(684, 305);
    vertex(650, 325);
    vertex(570, 325);
    vertex(535, 305);
    vertex(515, 415);
    endShape(CLOSE);
    
    //1
    stroke(176, 198, 211);
    fill(131, 157, 164);
    beginShape();
    vertex(517, 449);
    vertex(550, 479);
    vertex(550, 442);
    vertex(517, 415);
    endShape(CLOSE);
    
    //2
    fill(99, 131, 149);
    beginShape();
    vertex(665, 482);
    vertex(550, 479);
    vertex(550, 442);
    vertex(664, 444);
    endShape(CLOSE);
    
    //3
    pushMatrix();
    translate(1215, 2);
    scale(-1, 1);
    fill(65, 94, 110);
    beginShape();
    vertex(513, 447);
    vertex(550, 479);
    vertex(550, 442);
    vertex(513, 415);
    endShape(CLOSE);
    
    popMatrix();
    
    //4
    fill(142, 169, 178);
    beginShape();
    vertex(536, 318);
    vertex(566, 336);
    vertex(550, 442);
    vertex(517, 415);
    endShape(CLOSE);
    
    //5
    fill(119, 151, 164);
    beginShape();
    vertex(650, 338);
    vertex(566, 337);
    vertex(550, 442);
    vertex(665, 444);
    endShape(CLOSE);
    
    //6
    pushMatrix();
    translate(1216, 2);
    scale(-1, 1);
    fill(96, 124, 141);
    beginShape();
    vertex(533, 316);
    vertex(566, 336);
    vertex(550, 442);
    vertex(514, 415);
    endShape(CLOSE);
    popMatrix();
    
    noStroke();
    //top
        pushMatrix();
    translate(1, 0);
    //1
    fill(163, 192, 201);
    beginShape();
    vertex(537, 313);
    vertex(569, 331);
    vertex(571, 318);
    vertex(539, 300);
    endShape(CLOSE);
    
    //2
    fill(122, 158, 177);
    beginShape();
    vertex(647, 332);
    vertex(568, 331);
    vertex(571, 318);
    vertex(644, 318);
    endShape(CLOSE);
    
    //3
    fill(94, 127, 144);
    beginShape();
    vertex(646, 332);
    vertex(682, 312);
    vertex(680, 300);
    vertex(644, 318);
    endShape(CLOSE);
    
    
    //top round
    if(blueLights === true) {
    fill(148, 216, 231);
    }
    if(blueLights === false) {
    fill(227, 125, 98);
    }
    //noFill();
    beginShape();
    vertex(539, 300);
    vertex(570, 318);
    vertex(645, 318);
    vertex(680, 300);
    vertex(645, 288);
    vertex(575, 288);
    vertex(540, 300);
    endShape();
    
    fill(22, 26, 42);
    beginShape();
    vertex(549, 300);
    vertex(572, 312);
    vertex(642, 312);
    vertex(668, 300);
    vertex(645, 291);
    vertex(575, 291);
    vertex(550, 300);
    endShape();
    
    popMatrix();
    
    fill(243, 255, 241);
    
    strokeWeight(2);
    if(blueLights === true) {
    stroke(95, 152, 204);
    }
    if(blueLights === false) {
    stroke(227, 125, 98);
    }


    
    pushMatrix();
    translate(1, 0);
    ellipse(585, 305, 12, 6);
    ellipse(567, 300, 9, 6);
    ellipse(590, 295, 9, 5);
    ellipse(606, 302, 12, 6);
    ellipse(624, 295, 9, 5);
    ellipse(648, 300, 9, 5);
    ellipse(628, 305, 12, 6);
    popMatrix();
    
    //big lever
    noStroke();
    fill(94, 125, 140);
    beginShape();
    vertex(628, 365);
    vertex(588, 365);
    vertex(578, 442);
    vertex(638, 442);
    endShape(CLOSE);
    
    fill(144, 174, 183);
    beginShape();
    vertex(628, 425);
    vertex(588, 425);
    vertex(578, 442);
    vertex(638, 442);
    endShape(CLOSE);
    
    fill(56, 72, 94);
    rect(588, 365, 40, 60);
    
    strokeWeight(2);
    stroke(62, 81, 90);
    fill(211, 224, 230);
    
    pushMatrix();
    translate(593, 384);
    rotate(-15);
    rect(0, 0, 5, 39, 5);
    popMatrix();
    pushMatrix();
    translate(617, 384);
    rotate(15);
    rect(0, 0, 5, 39, 5);
    popMatrix();
    
    rect(593, 384, 5, 39, 5);
    rect(617, 384, 5, 39, 5);
    
    rect(588, 420, 39, 5, 5);
    rect(588, 384, 39, 5, 5);
    
    //wires
    noStroke();
    fill(76, 98, 113);
    //fill(55, 75, 93);
    rect(613, 370, 3, 10, 0);
    rect(620, 370, 3, 10, 0);
    rect(598, 369, 24, 2, 2);
    rect(597, 370, 3, 4, 0);
    
    fill(45, 62, 77);
    rect(613, 378, 3, 3, 0);
    rect(620, 378, 3, 3, 0);
    
    fill(158, 161, 127);
    rect(589, 373, 20, 10, 2);
    fill(218, 216, 178);
    noStroke();
    rect(593, 376, 2, 5, 2);
    rect(598, 376, 2, 5, 2);
    rect(603, 376, 2, 5, 2);
    
    
    //beams on both sides 
    fill(36, 54, 68);
    stroke(18, 34, 49);
    
    //left
    pushMatrix();
    translate(-13, -8);
        beginShape(); 
    vertex(550, 344);
    vertex(536, 412);
    vertex(543, 418);
    vertex(557, 349);
    endShape(CLOSE);
    popMatrix();
    
        pushMatrix();
    translate(2, 2);
        beginShape(); 
    vertex(549, 342);
    vertex(536, 412);
    vertex(545, 418);
    vertex(556, 347);
    endShape(CLOSE);
    
    popMatrix();
    
    
    
    //right
    pushMatrix();
    translate(1217, 0);
    scale(-1, 1);
    
        pushMatrix();
    translate(-13, -8);
        beginShape(); 
    vertex(550, 344);
    vertex(536, 412);
    vertex(543, 418);
    vertex(557, 349);
    endShape(CLOSE);
    popMatrix();
    
        pushMatrix();
    translate(2, 2);
        beginShape(); 
    vertex(549, 342);
    vertex(536, 413);
    vertex(545, 420);
    vertex(556, 347);
    endShape(CLOSE);
    
    popMatrix();
    
    popMatrix();
    
    
    
    
    noStroke();
    popMatrix();
}
function backVent(x, y, sx, sy, col){
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    fill(38, 60, 81);
    stroke(9, 22, 38);
    
    rect(700, 271, 65, 65);
    fill(19, 29, 41);
    rect(707, 278, 51, 51);
    fill(col);
    rect(710, 281, 45, 45);
    
    //fill(col);
    fill(43, 52, 59);
    noStroke();
    
    for(var i = 0; i < 40; i+=2) {
    rect(713, 285 + i, 40, 1);
    }
    popMatrix();
}
function crate2(x, y, sx, sy, r) {
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    rotate(r);
    noFill();
    
    
        fill(22, 26, 29);
    noStroke();
        beginShape();
    vertex(184, 178);
    vertex(152, 162);
    vertex(107, 163);
    vertex(107, 207);
    vertex(134, 229);
     vertex(183, 226);
    endShape(CLOSE);
    noFill();
    
    //fill
    //front
    fill(103, 115, 115);
    beginShape();
    vertex(139, 221);
    vertex(139, 185);
    vertex(177, 185);
    vertex(177, 219);
    endShape(CLOSE);
    
        //side
    beginShape();
    vertex(131, 217);
    vertex(131, 183);
    vertex(113, 172);
    vertex(113, 203);
    endShape(CLOSE);
    
        //top
    beginShape();
    vertex(167, 177);
    vertex(151, 169);
    vertex(123, 169);
    vertex(137, 177);
    endShape(CLOSE);
    
    //lines
    stroke(78, 92, 97);
    
    //front
    line(147, 184, 147, 220);
    line(158, 184, 158, 220);
    line(169, 184, 169, 220);
    
    //side
    line(128, 182, 128, 220);
    line(121.5, 177, 121.5, 214);
    line(116, 175, 116, 214);
    
    
    //top
    line(130, 170, 143, 177);
    line(137, 170, 150, 177);
    line(145, 170, 160, 177);
    
    //bind
    fill(93, 96, 90);
    stroke(21, 23, 23);
    strokeWeight(1);
    //front
    
    
    beginShape();
    vertex(177, 196);
    vertex(139, 198);
    vertex(139, 210);
    vertex(177, 207);
    endShape(CLOSE);
    
    //side
        beginShape();
    vertex(113, 185);
    vertex(113, 195);
    vertex(131, 208);
    vertex(131, 196);
    endShape(CLOSE);
    
    
    noFill();
    
    //stroke
    strokeWeight(5);
    stroke(133, 139, 143);
    //front
    beginShape();
    vertex(135, 225);
    vertex(135, 181);
    vertex(181, 181);
    vertex(180, 223);
    endShape(CLOSE);
    
    //side
    beginShape();
    vertex(135, 225);
    vertex(135, 180);
    vertex(110, 167);
    vertex(110, 205);
    endShape(CLOSE);
    
    //top
    beginShape();
    vertex(181, 180);
    vertex(151, 165);
    vertex(113, 166);
    vertex(134, 181);
    endShape(CLOSE);
    
    
    
    popMatrix();
}
function lightsForLightStick(x, y, sx, sy) {
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    
        //light off
    stroke(27, 36, 41);
    fill(32, 43, 55);
    rect(243, 20, 5, 15, 10);
    rect(283, 22, 5, 22, 10);
    
    rect(263, 47, 5, 35, 10);
    rect(293, 47, 5, 35, 10);
    
    rect(253, 67, 5, 38, 10);
    rect(273, 75, 5, 38, 10);
    rect(303, 79, 5, 38, 10);
    rect(313, 92, 5, 20, 10);
    
    rect(243, 107, 5, 20, 10);
    rect(283, 115, 5, 36, 10);
    
    rect(253, 147, 5, 24, 10);
    rect(293, 142, 5, 30, 10);
    rect(273, 145, 5, 24, 10);
    rect(273, 50, 5, 20, 10);
    rect(313, 144, 5, 19, 10);
    rect(313, 42, 5, 45, 10);
    
    //light on
    
    stroke(81, 110, 140);
    //stroke(153, 204, 255);
    fill(180, 209, 229);
    //stroke(157, 49, 33);
    //fill(217, 112, 84);
    rect(253, 24, 5, 15, 10);
    rect(263, 20, 5, 22, 10);
    rect(273, 24, 5, 20, 10);
    rect(293, 21, 5, 20, 10);
    rect(303, 20, 5, 20, 10);
    rect(313, 17, 5, 20, 10);
    
    rect(243, 40, 5, 40, 10);
    rect(253, 43, 5, 20, 10);
    
    rect(283, 49, 5, 20, 10);
    rect(303, 45, 5, 27, 10);
    
    
    rect(243, 86, 5, 15, 10);
    rect(263, 87, 5, 22, 10);
    rect(283, 76, 5, 33, 10);
    rect(293, 87, 5, 17, 10);
    
    rect(253, 112, 5, 29, 10);
    rect(263, 115, 5, 17, 10);
    rect(273, 115, 5, 26, 10);
    rect(293, 111, 5, 26, 10);
    rect(303, 121, 5, 26, 10);
    rect(313, 118, 5, 20, 10);
    
    rect(243, 135, 5, 29, 10);
    rect(263, 138, 5, 28, 10);
    rect(283, 156, 5, 17, 10);
    rect(303, 152, 5, 16, 10);
    
    
    popMatrix();
}
function lightStick(x, y, s, r) {
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    strokeWeight(2);
    
    
    //body
    fill(46, 59, 67);
    fill(41, 50, 57);
    stroke(13, 16, 22);
    rect(239, 2, 85, 590);
    arc(282, 589, 84.5, 28, 0, 180);
    
    lightsForLightStick(0, 0);
    lightsForLightStick(0, 152);
    lightsForLightStick(562, 304, -1, 1);
    lightsForLightStick(562, 457, -1, 0.8);
    popMatrix();
}
function step(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
        fill(121, 155, 165);
    beginShape();
    vertex(176, 255);
    vertex(162, 265);
    vertex(290, 265);
    vertex(290, 255);
    endShape(CLOSE);
    
    fill(60, 77, 88);
    beginShape();
    vertex(164, 271);
    vertex(162, 265);
    vertex(290, 265);
    vertex(290, 271);
    endShape(CLOSE);
    
    popMatrix();
}
function background2 (x, y) {
    pushMatrix();
    translate(x, y);
    background(32, 50, 68);
    noStroke();
    
    //back wall {
    stroke(9, 22, 38);
    fill(21, 37, 53);
    rect(330, 35, 60, 30);
    rect(330, 135, 60, 30);
    rect(330, 235, 60, 30);
    rect(330, 335, 60, 30);
    
    pushMatrix();
    translate(530, 0);
    rect(330, 35, 60, 30);
    rect(330, 135, 60, 30);
    rect(330, 235, 60, 30);
    rect(330, 335, 60, 30);
    
    popMatrix();
    
    fill(38, 60, 81);
    
    rect(680, 361, 105, 56);
    
    
    backVent(0, 0, 1, 1, color(53, 65, 75));
    backVent(-249, -205, 1, 1, color(53, 65, 75));
    
    backVent(-617, 20, 1.5, 1.0, color(13, 17, 20));
    backVent(-351, -230, 1.5, 1.0, color(13, 17, 20));
    
    
    fill(22, 30, 33);
    stroke(9, 22, 38);
    strokeWeight(2);
    rect(579, 333, 40, 10);
    rect(549, 260, 40, 10);
    rect(640, 291, 40, 10);
    
    pushMatrix();
    translate(1221, -165);
    scale(-1.0, 1);
        rect(579, 333, 40, 10);
    rect(549, 260, 40, 10);
    rect(640, 291, 40, 10);
    //rect(486, 304, 40, 10);
    popMatrix();
    
    rect(795, 145, 40, 10);
    rect(815, 300, 40, 10);
    
    rect(374, 284, 40, 10);
    rect(415, 155, 40, 10);
    //rect(382, 84, 40, 10);
    
    //}
    
    //left wall {
    
    //dark light blue with buttons that are going to be on it lol
    fill(44, 55, 64);
    //**
    
    beginShape();
    vertex(-1, -20);
    vertex(100, -20);
    vertex(150, 601);
    vertex(-1, 601);
    endShape();
    //**/
    
    
    /**
    beginShape();
    vertex(-1, -20);
    vertex(80, -20);
    vertex(135, 400);
    vertex(135, 603);
    vertex(-1, 601);
    endShape();
    //**/
    
    //the button frame 1 >:)
    stroke(0, 6, 15);
    strokeWeight(1);
    line(13, 140, 0, 19);
    strokeWeight(2);
    line(13, 140, 75, 106);
    line(68, 0, 75, 104);
    
    //the buttons in the frame 1 >:D
    
    //bottom row {
    noStroke();
    pushMatrix();
    translate(11, -1);
    rotate(-5);
    fill(16, 24, 33);
    rect(-5, 120, 4, 12, 6);
    rect(2, 117, 4, 12, 6);
    rect(9, 114, 4, 12, 6);
    rect(16, 111, 4, 12, 6);
    rect(23, 108, 4, 12, 6);
    rect(30, 105, 4, 12, 6);
    rect(37, 102, 4, 12, 6);
    rect(44, 98, 4, 12, 6);
    
    rect(-5, 105, 4, 12, 6);
    rect(2, 80, 4, 35, 6);
    rect(9, 100, 4, 12, 6);
    rect(16, 74, 4, 35, 6);
    rect(23, 94, 4, 12, 6);
    rect(30, 68, 4, 35, 6);
    rect(37, 88, 4, 12, 6);
    rect(44, 61, 4, 35, 6);
    
    rect(-5, 67, 4, 35, 6);
    rect(2, 65, 4, 12, 6);
    rect(9, 62, 4, 35, 6);
    rect(16, 59, 4, 12, 6);
    rect(23, 57, 4, 35, 6);
    rect(30, 53, 4, 12, 6);
    rect(37, 50, 4, 35, 6);
    rect(44, 46, 4, 12, 6);
    
    
    pushMatrix();
    translate(0, -53);
    //bottom row 2
    fill(16, 24, 33);
    rect(-5, 120, 4, 12, 6);
    rect(2, 117, 4, 12, 6);
    rect(9, 114, 4, 12, 6);
    rect(16, 111, 4, 12, 6);
    rect(23, 108, 4, 12, 6);
    rect(30, 105, 4, 12, 6);
    rect(37, 102, 4, 12, 6);
    rect(44, 98, 4, 12, 6);
    
    rect(-5, 105, 4, 12, 6);
    rect(2, 80, 4, 35, 6);
    rect(9, 100, 4, 12, 6);
    rect(16, 74, 4, 35, 6);
    rect(23, 94, 4, 12, 6);
    rect(30, 68, 4, 35, 6);
    rect(37, 88, 4, 12, 6);
    rect(44, 61, 4, 35, 6);
    
    rect(-5, 67, 4, 35, 6);
    rect(2, 65, 4, 12, 6);
    rect(9, 62, 4, 35, 6);
    rect(16, 59, 4, 12, 6);
    rect(23, 57, 4, 35, 6);
    rect(30, 53, 4, 12, 6);
    rect(37, 50, 4, 35, 6);
    rect(44, 46, 4, 12, 6);
    
    popMatrix();
    
    
    popMatrix();
    //}
    
    //button 2 frame and just coming back to this graphic from 5 days ago o.O
    stroke(21, 34, 44);
    strokeWeight(3);
    fill(39, 39, 39);
    
    beginShape();
    vertex(40, 350);
    vertex(16, 160);
    vertex(27, 153);
    vertex(52, 342);
    endShape(CLOSE);
    
    fill(39, 46, 52);
    beginShape();
    vertex(60, 337);
    vertex(35, 150);
    vertex(83, 126);
    vertex(105, 310);
    endShape(CLOSE);
    
    //buttons again {
    strokeWeight(2);

    
    fill(47, 64, 72);
    //noFill();
    beginShape();
    vertex(89, 225);
    vertex(79, 135);
    vertex(60, 145);
    vertex(71, 235);
    endShape(CLOSE);
    
        beginShape();
    vertex(67, 235);
    vertex(63, 205);
    vertex(49, 212);
    vertex(53, 242);
    endShape(CLOSE);
    
    beginShape();
    vertex(63, 330);
    vertex(58, 289);
    vertex(95, 268);
    vertex(100, 308);
    endShape(CLOSE);
    
    //darker buttons
    fill(32, 40, 47);
        beginShape();
    vertex(62, 198);
    vertex(55, 145);
    vertex(40, 152);
    vertex(48, 205);
    endShape(CLOSE);
    
    beginShape();
    vertex(67, 275);
    vertex(62, 246);
    vertex(54, 250);
    vertex(59, 280);
    endShape(CLOSE);
    
        beginShape();
    vertex(80, 268);
    vertex(76, 240);
    vertex(68, 244);
    vertex(72, 273);
    endShape(CLOSE);
    
    beginShape();
    vertex(93, 260);
    vertex(90, 233);
    vertex(82, 238);
    vertex(86, 265);
    endShape(CLOSE);
    
    fill(55, 70, 79);
    ellipse(50, 164, 5, 5);
    ellipse(53, 182, 5, 5);
    
    //}
    
    //bottom button things {
    
    fill(45, 51, 56);
    beginShape();
    vertex(47, 410);
    vertex(42, 371);
    vertex(108, 335);
    vertex(111, 370);
    endShape(CLOSE);
    
    fill(42, 54, 64);
    beginShape();
    vertex(110, 335);
    vertex(102, 339);
    vertex(102, 375);
    vertex(111, 371);
    endShape(CLOSE);
    
    fill(59, 75, 84);
    beginShape();
    vertex(110, 370);
    vertex(47, 409);
    vertex(46, 402);
    vertex(100, 371);
    endShape();
    
    beginShape();
    
    pushMatrix();
    
    translate(0, 0);
    rotate(-9);
    noStroke();
    fill(7, 14, 22);
    rect(-13, 374, 5, 24, 7);
    rect(-4, 370, 5, 24, 7);
    rect(6, 366, 5, 24, 7);
    rect(16, 363, 5, 24, 7);
    rect(26, 359, 5, 24, 7);
    rect(36, 356, 5, 24, 7);
    
    popMatrix();
    
    
    
    
    //}
    
    //the end of the buttons... I hope {
    //the button frame 1 >:)
    pushMatrix();
    translate(54, 410);
    scale(1.0, 2.0);
    stroke(0, 6, 15);
    strokeWeight(1);
    line(27, 141, -2, 15);
    strokeWeight(2);
    line(13, 140, 75, 104);
    line(61, -7, 86, 102);
    popMatrix();
    
    noStroke();
    pushMatrix();
    
        translate(60, 405);
    scale(1, 2.7);
    rotate(-17);
    
    //translate(72, 412);
    //scale(1, 2.0);
    //rotate(2);
    //bottom row {
    fill(16, 24, 33);
    rect(-5, 120, 4, 12, 6);
    rect(2, 117, 4, 12, 6);
    rect(9, 114, 4, 12, 6);
    rect(16, 111, 4, 12, 6);
    rect(23, 108, 4, 12, 6);
    rect(30, 105, 4, 12, 6);
    rect(37, 102, 4, 12, 6);
    rect(44, 98, 4, 12, 6);
    
    rect(-5, 105, 4, 6, 6);
    rect(2, 80, 4, 35, 6);
    rect(9, 100, 4, 12, 6);
    rect(16, 74, 4, 35, 6);
    rect(23, 94, 4, 12, 6);
    rect(30, 68, 4, 35, 6);
    rect(37, 88, 4, 12, 6);
    rect(44, 61, 4, 35, 6);
    
    rect(-5, 67, 4, 35, 6);
    rect(2, 65, 4, 12, 6);
    rect(9, 62, 4, 35, 6);
    rect(16, 59, 4, 12, 6);
    rect(23, 57, 4, 35, 6);
    rect(30, 53, 4, 12, 6);
    rect(37, 50, 4, 35, 6);
    rect(44, 46, 4, 12, 6);
    
    
    pushMatrix();
    translate(0, -53);
    //bottom row 2
    fill(16, 24, 33);
    rect(-5, 105, 4, 12, 6);
    rect(2, 117, 4, 12, 6);
    rect(9, 114, 4, 12, 6);
    rect(16, 111, 4, 12, 6);
    rect(23, 108, 4, 12, 6);
    rect(30, 105, 4, 12, 6);
    rect(37, 102, 4, 12, 6);
    rect(44, 98, 4, 12, 6);
    
    rect(-5, 134, 4, 12, 6);
    rect(2, 80, 4, 35, 6);
    rect(9, 100, 4, 12, 6);
    rect(16, 83, 4, 26, 6);
    rect(23, 180, 4, 12, 6);
    rect(30, 82, 4, 21, 6);
    rect(37, 88, 4, 12, 6);
    rect(44, 80, 4, 15, 6);
    
    rect(-5, 67, 4, 35, 6);
    rect(2, 66, 4, 12, 6);
    rect(9, 67, 4, 35, 6);
    rect(16, 67, 4, 12, 6);
    rect(23, 70, 4, 35, 6);
    rect(30, 69, 4, 12, 6);
    rect(37, 69, 4, 35, 6);
    rect(44, 66, 4, 12, 6);
    
    popMatrix();
    
    
    popMatrix();
    //}
    
    
    
    
    //light blue
    stroke(21, 34, 44);
    strokeWeight(2);
    fill(55, 68, 78);
    beginShape();
    vertex(-1, 150);
    vertex(55, 601);
    vertex(-1, 601);
    endShape();
    noStroke();
    
    
    //almost black
    fill(7, 11, 22);
    beginShape();
    vertex(-1, 350);
    vertex(38, 601);
    vertex(-1, 601);
    endShape();
    
    
    //navy
    fill(31, 38, 47);
    beginShape();
    vertex(-1, 375);
    vertex(30, 601);
    vertex(-1, 601);
    endShape();
    
    
    
    
    

    
    //}
    
    //next wall and dark under bridge{
    //lack underneath
        fill(3, 5, 8);
    beginShape();
    vertex(163, 464);
    vertex(880, 465);
    vertex(880, 605);
    vertex(170, 605);
    endShape();
    fill(15, 23, 34);
    beginShape();
    vertex(163, 464);
    vertex(256, 465);
    vertex(266, 605);
    vertex(170, 605);
    endShape();
    
    //1
    fill(29, 38, 45);
    stroke(4, 5, 8);
    beginShape();
    vertex(100, 0);
    vertex(152, 601);
    vertex(157, 601);
    vertex(105, 0);
    endShape();
    
    //2
    fill(59, 83, 83);
        beginShape();
    vertex(120, 0);
    vertex(175, 601);
    vertex(157, 601);
    vertex(105, 0);
    endShape();
    
    //3
    fill(38, 56, 58);
            beginShape();
    vertex(120, 0);
    vertex(157, 400);
    vertex(250, 399);
    vertex(225, 0);
    endShape();
    
    //}
    
    //next wall buttons {
    fill(39, 54, 54);
    stroke(4, 5, 8);
    
    //top
    beginShape();
    vertex(135, 0);
    vertex(143, 70);
    vertex(210, 37);
    vertex(208, 0);
    endShape();
    
    fill(19, 23, 26);
    beginShape();
    vertex(142, 0);
    vertex(149, 58);
    vertex(156, 54);
    vertex(150, 0);
    endShape();
    
    beginShape();
    vertex(184, 0);
    vertex(188, 37);
    vertex(162, 50);
    vertex(157, 0);
    endShape();
    
    beginShape();
    vertex(200, 0);
    vertex(202, 30);
    vertex(195, 34);
    vertex(191, 0);
    endShape();
    
    //below
    pushMatrix();
    translate(-28, 80);
    rotate(-26);
    
    rect(150, 80, 35, 15, 5);
    rect(191, 80, 35, 15, 5);
    
    popMatrix();
    
    
    
    
    //}
    
    //green door {
    
    fill(115, 153, 132);
    beginShape();
    vertex(156, 110);
    vertex(215, 80);
    vertex(225, 200);
    vertex(166, 234);
    endShape(CLOSE);
    
    noStroke();
    fill(52, 111, 53);
    beginShape();
    vertex(205, 87);
    vertex(214, 82);
    vertex(224, 200);
    vertex(212, 200);
    endShape(CLOSE);
    
    //door lights
        pushMatrix();
    rotate(-4);
    translate(-9, 10);
    fill(176, 246, 169);
    rect(209, 110, 6, 4, 7);
    rect(209, 116, 6, 4, 7);
    rect(209, 122, 6, 4, 7);
    rect(209, 128, 6, 4, 7);
    rect(209, 134, 6, 4, 7);
    popMatrix();
    
    pushMatrix();
    rotate(-4);
    translate(-9, 65);
    rect(209, 110, 7, 4, 7);
    rect(209, 116, 7, 4, 7);
    rect(209, 122, 7, 4, 7);
    rect(209, 128, 7, 4, 7);
    rect(209, 134, 7, 4, 7);
    popMatrix();
    
    //desgin
    stroke(89, 128, 101);
    strokeWeight(2);
    
    //top
    line(200, 105, 202, 128);
    line(191, 95, 192, 110);
    line(192, 110, 206, 102);
    
    line(168, 121, 170, 145);
    line(175, 103, 176, 115);
    line(160, 123, 175, 116);
    
    
    //middle
    line(209, 170, 195, 178);
    line(192, 135, 195, 178);
    line(192, 135, 206, 127);
    
    line(165, 195, 185, 183);
    line(181, 140, 185, 182);
    line(161, 152, 180, 141);
    
    //bottom
    line(204, 173, 205, 191);
    line(197, 198, 198, 207);
    line(198, 197, 211, 190);
    
    line(175, 189, 176, 204);
    line(186, 203, 187, 214);
    line(166, 213, 186, 202);
    
    
    
    //}
    
    
    
    //}
    
    //light stick hahaha {
    lightStick(-71, -114, 1.2, -4);
    lightStick(638, -42, 1.2, 4);
    //}
    
    //right wall and plateform{
    //side
    stroke(11, 28, 35);
    fill(40, 58, 68);
    
    beginShape();
    vertex(835, 365);
    vertex(835, 600);
    vertex(920, 600);
    vertex(920, 480);
    endShape();
    
    beginShape();
    vertex(920, 485);
    vertex(920, 600);
    vertex(1200, 600);
    vertex(1200, 500);
    endShape();
    
    //top
    
    fill(161, 162, 166);
    
    beginShape();
    vertex(850, 390);
    vertex(835, 365);
    vertex(1000, 340);
    vertex(1200, 500);
    vertex(920, 485);
    vertex(879, 450);
    endShape();
    
    //wall
    fill(42, 52, 61);
    beginShape();
    vertex(1000, 340);
    vertex(1025, 0);
    vertex(1200, 0);
    vertex(1200, 500);
    endShape(CLOSE);
    
    //the button frame 1 >:)
    pushMatrix();
    translate(1202, -1);
    rotate(0);
    scale(-2, 1);
    stroke(0, 6, 15);
    strokeWeight(1);
    line(13, 140, 7, -3);
    strokeWeight(2);
    line(13, 140, 73, 106);
    line(70, 0, 73, 104);
    
    //the buttons in the frame 1 >:D
    popMatrix();
    
    //bottom row {
    noStroke();
    pushMatrix();
    translate(1167, -4);
    rotate(3);
    scale(-2, 1);
    fill(16, 24, 33);
    rect(-5, 120, 4, 12, 6);
    rect(2, 117, 4, 12, 6);
    rect(9, 114, 4, 12, 6);
    rect(16, 111, 4, 12, 6);
    rect(23, 108, 4, 12, 6);
    rect(30, 105, 4, 12, 6);
    rect(37, 102, 4, 12, 6);
    rect(44, 98, 4, 12, 6);
    
    rect(-5, 105, 4, 12, 6);
    rect(2, 80, 4, 35, 6);
    rect(9, 100, 4, 12, 6);
    rect(16, 74, 4, 35, 6);
    rect(23, 94, 4, 12, 6);
    rect(30, 68, 4, 35, 6);
    rect(37, 88, 4, 12, 6);
    rect(44, 61, 4, 35, 6);
    
    rect(-5, 67, 4, 35, 6);
    rect(2, 65, 4, 12, 6);
    rect(9, 62, 4, 35, 6);
    rect(16, 59, 4, 12, 6);
    rect(23, 57, 4, 35, 6);
    rect(30, 53, 4, 12, 6);
    rect(37, 50, 4, 35, 6);
    rect(44, 46, 4, 12, 6);
    
     pushMatrix();
    translate(0, -53);
    //bottom row 2
    fill(16, 24, 33);
    rect(-5, 120, 4, 12, 6);
    rect(2, 117, 4, 12, 6);
    rect(9, 114, 4, 12, 6);
    rect(16, 111, 4, 12, 6);
    rect(23, 108, 4, 12, 6);
    rect(30, 105, 4, 12, 6);
    rect(37, 102, 4, 12, 6);
    rect(44, 98, 4, 12, 6);
    
    rect(-5, 105, 4, 12, 6);
    rect(2, 80, 4, 35, 6);
    rect(9, 100, 4, 12, 6);
    rect(16, 74, 4, 35, 6);
    rect(23, 94, 4, 12, 6);
    rect(30, 68, 4, 35, 6);
    rect(37, 88, 4, 12, 6);
    rect(44, 61, 4, 35, 6);
    
    rect(-5, 67, 4, 35, 6);
    rect(2, 65, 4, 12, 6);
    rect(9, 62, 4, 35, 6);
    rect(16, 59, 4, 12, 6);
    rect(23, 57, 4, 35, 6);
    rect(30, 53, 4, 12, 6);
    rect(37, 50, 4, 35, 6);
    rect(44, 46, 4, 12, 6);
    
    popMatrix();
    
    popMatrix();
    //}
    
    //red door {
    pushMatrix();
    translate(-216, -75);
    scale(1.2);
    //translate(-2, 7);
    
    //translate(1, 10);
    //translate(-6, -4);
    strokeWeight(2);
    
    stroke(40, 42, 43);
    
    //door
    if(blueLights === true) {
    fill(120, 105, 111);
    }
    if(blueLights === false) {
    fill(105, 116, 120);
    }
    beginShape();
        vertex(1124, 439);
    vertex(1175, 395);
    vertex(1162, 302);
    vertex(1060, 261);
    vertex(1040, 361);
    endShape();
    
    //door frame {
    fill(103, 106, 115);
    beginShape();
    vertex(1124, 439);
    vertex(1175, 395);
    vertex(1162, 302);
    vertex(1060, 261);
    vertex(1020, 308);
    vertex(1024, 358);
    
    vertex(1040, 372);
    vertex(1034, 313);
    vertex(1064, 275);
    vertex(1150, 310);
    vertex(1160, 390);
    vertex(1117, 433);
    endShape(CLOSE);
    
    if (blueLights === true) {
    fill(155, 78, 76);
    }
    if (blueLights === false) {
    fill(80, 123, 143);
    }
    beginShape();
    vertex(1040, 372);
    vertex(1055, 369);
    vertex(1048, 315);
    vertex(1034, 315);
    endShape(CLOSE);
    
        beginShape();
    vertex(1064, 275);
    vertex(1075, 280);
    vertex(1048, 315);
    vertex(1034, 315);
    endShape(CLOSE);
    
    fill(161, 162, 166);
    noStroke();
        beginShape();
    vertex(1040, 373);
    vertex(1055, 371);
    vertex(1126, 422);
    vertex(1111, 436);
    endShape(CLOSE);
    
    

    
    
    //last part 
    stroke(36, 37, 41);
    fill(44, 50, 51);
    //noFill();
            beginShape();
    vertex(1125, 440);
    vertex(1133, 440);
    vertex(1184, 395);
    vertex(1170, 299);
    vertex(1070, 260);
    vertex(1062, 261);
    
    vertex(1163, 302);
    vertex(1175, 394);
    vertex(1125, 438);
    endShape();
    
    noStroke();
    
//}
    
    //buttons {
    fill(113, 22, 11);
    ellipse(1042, 326, 6, 6);
    
    if(blueLights === true) {
    fill(227, 125, 98);
    }
    if(blueLights === false) {
    fill(114, 176, 184);
    }
    
    ellipse(1043, 326, 5, 5);
    pushMatrix();
    translate(1, 0);
    
    if(blueLights === true) {
    fill(248, 184, 174);
    stroke(244, 145, 150);
    }
    if(blueLights === false) {
    fill(214, 249, 250);
    stroke(78, 161, 238);
    }
    
    rect(1039, 335, 6, 1, 7);
    rect(1040, 342, 6, 1, 7);
    rect(1041, 349, 6, 1, 7);
    rect(1042, 356, 6, 1, 7);
     rect(1043, 363, 6, 1, 7);
    
    popMatrix();
    
        pushMatrix();
    translate(-24, 0);
    scale(1, 1.0);

    
    //fill(248, 184, 174);
    //stroke(244, 145, 150);
    rect(1066, 307, 5, 1, 7);
    rect(1071, 301, 5, 1, 7);
    rect(1076, 295, 5, 1, 7);
    rect(1081, 289, 5, 1, 7);
     rect(1085, 283, 5, 1, 7);
    
    popMatrix();
    
    //}

    
    
    stroke(11, 28, 35);
    
    //lines
    line(1110, 294, 1105, 320);
    
    line(1098, 325, 1105, 320);
    line(1098, 325, 1093, 349);
    line(1093, 350, 1097, 361);
     line(1091, 395, 1097, 361);
    
    //**
                //door step
    fill(179, 158, 160);
    fill(147, 128, 128);
    fill(161, 162, 166);
    stroke(48, 37, 38);
    beginShape();
    vertex(1048, 369);
    vertex(1048, 368);
    vertex(1054, 367);
    vertex(1129, 421);
    vertex(1125, 425);
    
    endShape(CLOSE);
    //**/
    
    popMatrix();
    //}
    
    //front crates
    crate2(831, 250);
    crate2(962, 371, 1.0, 0.5, 0);
    crate2(1048, 349, 0.5, 0.5, 0);
    //fence {
    fill(52, 59, 67);
    stroke(31, 31, 38);
    pushMatrix();
    translate(912, 330);
    rotate(82);
    rect(0, 0, 6, 66, 7);
    rect(11, 0, 6, 66, 7);
    popMatrix();
    
    pushMatrix();
    translate(982, 320);
    rotate(82);
    rect(0, 0, 6, 68, 7);
    rect(11, 0, 6, 68, 7);
    popMatrix();
    
    pushMatrix();
    translate(1007, 316);
    rotate(82);
    rect(0, 0, 6, 24, 7);
    rect(11, 0, 6, 24, 7);
    popMatrix();
    
    pushMatrix();
    translate(922, 466);
    rotate(3);
    rect(0, 0, 111, 6, 7);
    rect(0, -14, 110, 6, 7);
    popMatrix();
    
    pushMatrix();
    translate(1031, 472);
    rotate(3);
    rect(0, 0, 104, 6, 7);
    rect(0, -14, 105, 6, 7);
    popMatrix();
    
    pushMatrix();
    translate(1129, 478);
    rotate(3);
    rect(0, 0, 104, 6, 7);
    rect(0, -14, 105, 6, 7);
    popMatrix();
    
    
    //poles
    rect(840, 331, 6, 35, 7);
    
        pushMatrix();
    translate(847, 350);
    rotate(63);
    rect(0, 0, 32, 6, 7);
    rect(-12, -5, 32, 6, 7);
    popMatrix();
    
    rect(855, 355, 6, 35, 7);
    rect(910, 322, 6, 35, 7);
    rect(980, 311, 6, 35, 7);
    
    
    
    rect(880, 410, 6, 35, 7);
    
    pushMatrix();
    translate(885, 432);
    rotate(41);
    rect(0, 0, 53, 6, 7);
    rect(-9, -12, 51, 6, 7);
    popMatrix();
    
    rect(920, 445, 6, 35, 7);
    rect(1030, 452, 6, 35, 7);
    rect(1130, 457, 6, 35, 7);
    
    
//}
    
    //back crates 
    crate2(875, 187, 0.8, 0.8, 0);
    
    
    //sub to us sign {
    
    pushMatrix();
    translate(15, -43);
    //translate(8, -10);
    
    //front
    stroke(40, 43, 46);
    fill(86, 102, 110);
    beginShape();
    vertex(1054, 265);
    vertex(1155, 304);
    vertex(1155, 269);
    vertex(1055, 235);
    endShape(CLOSE);
    
    //side
    fill(55, 67, 67);
    beginShape();
    vertex(1159, 300);
    vertex(1155, 303);
    vertex(1155, 269);
    vertex(1158, 264);
    endShape(CLOSE);
    
    
    //top
    fill(120, 131, 133);
    beginShape();
    vertex(1063, 234);
    vertex(1055, 236);
    vertex(1155, 269);
    vertex(1158, 264);
    endShape(CLOSE);
    
    //black
    fill(26, 27, 32);
    beginShape();
    vertex(1060, 261);
    vertex(1149, 295);
    vertex(1149, 273);
    vertex(1061, 244);
    endShape(CLOSE);
    
    //red words
    pushMatrix();
    popMatrix();
    translate(1069, 261);
    rotate(19);
    if(blueLights === true) {
    fill(157, 33, 28);
    }
    if(blueLights === false) {
    fill(78, 161, 238);
    }
    
    textSize(15);
    text("Sub To Us", 0, 0);
    
    popMatrix();
    
    //}
    
    
    
    //}
    
    //Bridge 1 {
    
    //first layer plateform
    fill(124, 153, 163);
    stroke(39, 48, 55);
    
    beginShape();
    vertex(40, 450);
    vertex(120, 390);
    vertex(850, 390);
    vertex(880, 450);
    endShape(CLOSE);
    
    fill(60, 79, 86);
        beginShape();
    vertex(40, 450);
    vertex(40, 465);
    vertex(880, 465);
    vertex(880, 450);
    endShape(CLOSE);
    
    //black
    noStroke();
    fill(5, 16, 22);
    beginShape();
    vertex(70, 440);
    vertex(125, 400);
    vertex(840, 400);
    vertex(860, 440);
    endShape(CLOSE);
    
    //lighter
    fill(43, 60, 62);
    beginShape();
    vertex(80, 437);
    vertex(127, 403);
    vertex(838, 403);
    vertex(855, 437);
    endShape(CLOSE);
    
    //main
    fill(27, 40, 48);
    beginShape();
    vertex(90, 434);
    vertex(129, 406);
    vertex(836, 406);
    vertex(849, 434);
    endShape(CLOSE);
    
    //}
    
    //bridge 2 {
    pushMatrix();
    translate(131, -114);
    scale(0.8);
    
fill(124, 153, 163);
    stroke(39, 48, 55);
    
    beginShape();
    vertex(30, 440);
    vertex(129, 385);
    vertex(850, 385);
    vertex(880, 440);
    endShape(CLOSE);
    
    fill(60, 79, 86);
        beginShape();
    vertex(30, 440);
    vertex(30, 465);
    vertex(880, 465);
    vertex(880, 440);
    endShape(CLOSE);
    
    noStroke();
    fill(5, 16, 22);
    beginShape();
    vertex(45, 431);
    vertex(100, 393);
    vertex(840, 393);
    vertex(860, 430);

    endShape(CLOSE);
    
    fill(43, 60, 62);
    beginShape();
    vertex(43, 430);
    vertex(101, 396);
    vertex(838, 396);
    vertex(855, 428);
    endShape(CLOSE);
    
    fill(27, 40, 48);
        beginShape();
    vertex(43, 429);
    vertex(43, 425);
    vertex(90, 399);
    vertex(836, 399);
    vertex(849, 424);
    endShape(CLOSE);
    
    popMatrix();
    //}
    
    //stairs {
    
    //first collum 
    stroke(18, 33, 43);
    fill(135, 155, 162);
    beginShape();
    vertex(120, 398);
    vertex(125, 398);
    vertex(175, 240);
    vertex(170, 240);
    endShape(CLOSE);
    
    fill(60, 82, 93);
        beginShape();
    vertex(138, 390);
    vertex(125, 398);
    vertex(175, 242);
    vertex(175, 270);
    endShape(CLOSE);
    
    
    //steps
    step(5, -5);
    step(-3, 20);
    step(-11, 45);
    step(-19, 70);
    step(-27, 95);
    step(-31, 120);
    
    //second collum
    
    pushMatrix();
    translate(120, 0);
    
    stroke(18, 33, 43);
    fill(135, 155, 162);
    beginShape();
    vertex(120, 398);
    vertex(125, 398);
    vertex(175, 240);
    vertex(170, 240);
    endShape(CLOSE);
    
    fill(60, 82, 93);
    beginShape();
    vertex(138, 390);
    vertex(125, 398);
    vertex(175, 242);
    vertex(175, 270);
    endShape(CLOSE);
    
    
    popMatrix();
    
    
    
    
    
    //}
    
    //command console {
    commandConsole(349, -42, 1.2);
    //}
    
    //reactor {
    pushMatrix();
    translate(-60, -0);
    
    //pole
    fill(54, 78, 88);
    rect(545, 451, 125, 150);
    fill(86, 121, 147);
    rect(582, 451, 50, 50);
    fill(140, 172, 191);
    rect(532, 451, 50, 50);
    arc(542, 475, 50, 50, 90, 270);
    fill(44, 61, 72);
    rect(631, 451, 50, 50);
    arc(678, 475, 50, 50, 270, 450);
    noStroke();
    fill(129, 163, 172);
    rect(562, 504, 70, 96);
    
    pushMatrix();
    translate(-10, 0);
    fill(113, 147, 157);
    rect(612, 504, 10, 96);
    fill(95, 129, 143);
    rect(622, 504, 20, 96);
    fill(69, 97, 108);
    rect(640, 504, 10, 96);
    
    fill(113, 147, 157);
    rect(674, 504, 5, 96);
    
    fill(94, 130, 139);
    rect(572, 504, 5, 96);
    
    
    popMatrix();
    
    //middle
    reactor(0, 4, 1, 1, 0);
    reactor(-7, -420, 1, 1, -1);
    
    //reactor(0, 183, 1.0, -1.0);
    
    
    
    
    //around the reactor
    
    stroke(9, 22, 32);
    fill(58, 69, 79);
    beginShape();
    vertex(510, 451);
    bezierVertex(535, 509, 700, 505, 710, 450);
    vertex(790, 450);
    bezierVertex(805, 550, 665, 540, 620, 544);
    bezierVertex(540, 544, 435, 540, 430, 455);
    endShape(CLOSE);
    
    //plate
    stroke(9, 22, 32);
    fill(145, 181, 183);
    beginShape();
    vertex(510, 450);
    bezierVertex(535, 513, 700, 505, 710, 450);
    vertex(790, 450);
    bezierVertex(805, 535, 665, 530, 607, 531);
    bezierVertex(540, 530, 435, 530, 430, 450);
    endShape(CLOSE);
    
    //carpet
    
    //black
    noStroke();
    fill(5, 16, 22);
        beginShape();
    vertex(495, 440);
    bezierVertex(540, 535, 726, 505, 720, 440);
    vertex(785, 440);
    bezierVertex(805, 545, 600, 521, 600, 524);
    bezierVertex(565, 520, 440, 530, 436, 440);
    endShape(CLOSE);
    
    
    
    //lighter
    fill(43, 60, 62);
    beginShape();
    vertex(490, 437);
    bezierVertex(530, 545, 739, 507, 725, 436);
    vertex(780, 437);
    bezierVertex(806, 554, 520, 510, 619, 519);
    bezierVertex(565, 520, 440, 520, 440, 437);
    endShape(CLOSE);
    
    //main
    fill(27, 40, 48);
        vertex(488, 431);
    bezierVertex(540, 575, 739, 507, 725, 433);
    vertex(778, 428);
    bezierVertex(806, 560, 520, 510, 619, 519);
    bezierVertex(565, 520, 440, 520, 440, 431);
    endShape(CLOSE);
    
    
    
    
    
    popMatrix();
    //}
    
    //lights {
    

    
    
    
    
    //lights
    
    
    if(blueLights === true) {
    fill(115, 251, 250, 220); 
    
    }
    if(blueLights === false) {
    fill(222, 116, 92);
    }
    
    beginShape();
    vertex(541, 305);
    vertex(555, 305);
    vertex(550, 49);
    vertex(547, 49);
    endShape();
    
    
    if(blueLights === true) {
    fill(117, 239, 254, 200);
    }
    if(blueLights === false) {
    fill(245, 147, 116);
    }
    pushMatrix();
    translate(22, 4);
    beginShape();
    vertex(541, 305);
    vertex(555, 305);
    vertex(550, 46);
    vertex(547, 46);
    endShape();
    popMatrix();
    
    pushMatrix();
    translate(-21, 4);
    beginShape();
    vertex(541, 305);
    vertex(555, 305);
    vertex(550, 46);
    vertex(547, 46);
    endShape();
    popMatrix();
    
    if (blueLights === true) {
    fill(75, 169, 255, 120);
    }
    else if (blueLights === false) { 
    fill(224, 156, 118, 120);
    }
    pushMatrix();
    translate(42, 0);
    beginShape();
    vertex(541, 305);
    vertex(555, 305);
    vertex(550, 49);
    vertex(547, 49);
    endShape();
    popMatrix();
    
    pushMatrix();
    translate(-43, 0);
    beginShape();
    vertex(541, 305);
    vertex(555, 305);
    vertex(550, 49);
    vertex(547, 49);
    endShape();
    popMatrix();
    
    if (blueLights === false) {
    CorinsDarthVader(509, 105, 0.2);
    }
    
    
    
    
    //lerp
    //fill(217, 112, 84);
    //fill(125, 4, 4);
    
    if (blueLights === true) {
        
    var c1 = color(59, 120, 183, 100);
    var c2 = color(68, 156, 220, 255);
    for(var i = 50; i < 310; i +=7) {
        noStroke();
        fill(lerpColor(c1, c2, i/width));
        rect(510 , i + 0, 75, 7);
    } 
    
    }
    else if (blueLights === false) {
        
    var c1 = color(217, 112, 84, 100);
    var c2 = color(125, 4, 4, 255);
    for(var i = 50; i < 310; i +=7) {
        noStroke();
        fill(lerpColor(c1, c2, i/width));
        rect(510 , i + 0, 75, 7);
    } 
        
        
    }
    
    

    
    //}
    
    
    
    
    
    popMatrix();
}


function glow(x, y, sx, sy, type) {
    pushMatrix();
        translate(x, y);
        scale(sx, sy);
        
        noStroke();
        
        if(type === "red") {
            fill(65, 124, 219);
        }
        else {
           fill(90, 176, 81); 
        }
        
        rect(5, 5, 15, 210, 10);
        rect(5, 225, 15, 195, 10);
        rect(27, 5, 15, 75, 10);
        rect(27, 90, 15, 75, 10);
        rect(27, 175, 15, 75, 10);
        rect(27, 260, 15, 75, 10);
        rect(50, 5, 15, 210, 10);
        rect(50, 225, 15, 195, 10);
    popMatrix();
}
function starShipDetailThing(x, y) {
    pushMatrix();
        translate(x, y);
        stroke(38, 38, 38);
        strokeWeight(2);
        line(135, 10, 75, 210);
        line(135, 10, 210, 10);
        line(211, 10, 265, 210);
        line(76, 210, 265, 210);
        
        pushMatrix();
            translate(-10, 0);
            line(100, 195, 145, 195);
            line(165, 20, 145, 195);
        popMatrix();
        
        pushMatrix();
            translate(350, 0);
            scale(-1, 1);
            line(100, 195, 145, 195);
            line(165, 20, 145, 195);
        popMatrix();

        noFill();
        rect(85, 210, 170, 26);
        rect(88, 213, 164, 20);
        rect(75, 236, 190, 180);
        rect(78, 239, 184, 174);
        rect(85, 245, 45, 30);
        rect(210, 245, 45, 30);
        
        line(90, 280, 130, 280);
        line(131, 280, 155, 400);
        line(180, 400, 155, 400);
        line(206, 280, 180, 400);
        line(206, 280, 250, 280);
    popMatrix();
}
function mainBackground(type) {
    background(56, 56, 56);
    
    rectMode(CORNER);
    
    noStroke();
    fill(0, 0, 0);
    rect(0, 435, 1200, 175);
    var img = get();
    
    background(0, 0, 0, 0);
    
    //blur
    glow(12, 455, 1, 0.31, type);
    
    glow(1176, 455, 1, 0.32, type);
    
    pushMatrix();
        translate(-75, 75);
        glow(362, 381, 1, 0.32, type);
        glow(407, 381, 1, 0.31, type);
    popMatrix();
    
    pushMatrix();
        translate(12, 8);
        glow(587, 452, 1, 0.31, type);
    popMatrix();
    
    pushMatrix();
        translate(510, 65);
        glow(362, 391, 1, 0.31, type);
        glow(407, 391, 1, 0.32, type);
    popMatrix();
    
    filter(BLUR, 8);
    var mist = get();
    
    image(img, 0, 0);
    image(mist, 0, 0);
    
    stroke(0, 0, 0);
    strokeWeight(5);
    line(0, 599, 1200, 599);
    
    noStroke();
    glow(0, 0, 1, 1, type);
    starShipDetailThing(0, 0);
    glow(270, 0, 1, 1, type);
    glow(315, 0, 1, 1, type);
    starShipDetailThing(315, 0);
    glow(585, 0, 1, 1, type);
    starShipDetailThing(585, 0);
    glow(855, 0, 1, 1, type);
    glow(900, 0, 1, 1, type);
    starShipDetailThing(900, 0);
    glow(1123, 0, 1, 1, type);
}

//Starry Menu{
function StarMenu() {
    this.starryBackgroundTime = 0;
    this.cx = 0;
    this.cy = 0;
    this.cz = 0;
    this.czr = 0;
    this.colors = [
        color(255),
        color(232, 111, 111),
        color(230, 160, 89),
        color(230, 206, 120),
        color(255),
        color(118, 182, 222),
        color(113, 121, 227),
        color(129, 227, 225),
        color(255)
    ];
    this.colorpicked = 0;
    this.stars = [];
    this.init();
}
StarMenu.prototype.init = function() {
    for(var i = 0; i < 10000; i++) {
        this.colorpicked = round(random(10));
        this.stars.push([random(-2000, 2000), random(-2000, 2000), random(2000), this.colors[this.colorpicked]]);
    }
    this.stars.sort(function(a, b) {
        return b[2] - a[2];
    });
};
StarMenu.prototype.parallax = function(x, y, z, cx, cy, cz) {
    return [(x - (width / 2) - cx) * 2 / (z - cz) + (width / 2), (y - (height / 2) - cy) * 2 / (z - cz) + (height / 2), 2 / (z - cz)];
};
StarMenu.prototype.modifiedShine = function(x, y, s, c, shine) {
    for(var i = 0; i < 10; i++) {
        fill(c, i * -shine + 32);
        ellipse(x, y, i * 4 + (s * 10), i * 4 + (s * 10));
    }
};
StarMenu.prototype.draw = function() {
    background(0);
    noStroke();
    
    var ndisplayed = 0;
    for(var i = 0; i < this.stars.length; i++) {
        var star = this.stars[i];
        var coords = this.parallax(star[0], star[1], star[2], this.cx, this.cy, this.cz);
        if(coords[0] > 0 && coords[0] < width && coords[2] > 0.1) {
            fill(star[3]);
            ellipse(coords[0], coords[1], 10 * coords[2], 10 * coords[2]);
            ndisplayed++;
        }
        if(coords[0] > 0 && coords[0] < width && coords[2] > 0.8) { 
            this.modifiedShine(coords[0], coords[1], coords[2], color(star[3]), 2); 
        }
        if(coords[0] > 0 && coords[0] < width && coords[2] > 0.7) { 
            this.modifiedShine(coords[0], coords[1], coords[2], color(star[3]), 2.7); 
        }
        if(coords[0] > 0 && coords[0] < width && coords[2] > 0.6) {
            this.modifiedShine(coords[0], coords[1], coords[2], color(star[3]), 3.3);
        }
        if(coords[0] > 0 && coords[0] < width && coords[2] > 0.5) { 
            this.modifiedShine(coords[0], coords[1], coords[2], color(star[3]), 4);
        }
        if(coords[0] > 0 && coords[0] < width && coords[2] > 0.4) { 
            this.modifiedShine(coords[0], coords[1], coords[2], color(star[3]), 4.7); 
        }
        if(coords[0] > 0 && coords[0] < width && coords[2] > 0.3) { 
            this.modifiedShine(coords[0], coords[1], coords[2], color(star[3]), 5.3); 
        }
        if(coords[0] > 0 && coords[0] < width && coords[2] > 0.2) { 
            this.modifiedShine(coords[0], coords[1], coords[2], color(star[3]), 6); 
        }
        if(coords[0] > 0 && coords[0] < width && coords[2] > 0.1) { 
            this.modifiedShine(coords[0], coords[1], coords[2], color(star[3]), 8); 
        }
    }
    
    this.starryBackgroundTime++;
    if(this.starryBackgroundTime > 0) {
        this.cz += 0.058;
      //  this.cx+=10;
    }
    
    fill(255);
  //  text(stars.length,100,100);
};
var starMenu = StarMenu.new();

//}


/**********************************************/
//ITEM COSMETICS//
/**********************************************/
function halfHeart(x, y, sx, sy) {
    pushMatrix();
        translate(x, y);
        scale(sx, sy);
        translate(-200,-200);
        stroke(0, 0, 0);
        fill(255, 0, 0);
        strokeWeight(10);
        
        beginShape();
        vertex(200, 330);
        bezierVertex(157, 245, 115, 230, 85, 172);
        bezierVertex(40, 75, 145, 35, 200, 90);
        endShape();
        
        noStroke();
    popMatrix();
}
function heart(x, y, sx, sy) {
    pushMatrix();
        translate(x, y);
        scale(sx, sy);
        translate(-200,-200);
        stroke(0, 0, 0);
        fill(255, 0, 0);
        strokeWeight(10);
        
        beginShape();
        vertex(200, 330);
        bezierVertex(157, 245, 115, 230, 85, 172);
        bezierVertex(40, 75, 145, 35, 200, 90);
        endShape();
        
        pushMatrix();
            translate(400, 0);
            scale(-1, 1);
            
            beginShape();
            vertex(200, 330);
            bezierVertex(157, 245, 115, 230, 85, 172);
            bezierVertex(40, 75, 145, 35, 200, 90);
            endShape();
        popMatrix();
        
        pushMatrix();
            translate(27, 26);
            scale(0.8);
            noStroke();
            
            fill(231, 149, 149);
            beginShape();
            vertex(200, 330);
            bezierVertex(157, 245, 115, 230, 85, 172);
            bezierVertex(40, 75, 145, 35, 200, 90);
            endShape();
        popMatrix();
        
        pushMatrix();
            translate(62, 43);
            scale(0.6);
            noStroke();
            
            fill(255, 0, 0);
            beginShape();
            vertex(208, 420);
            bezierVertex(190, 327, 75, 222, 86, 172);
            bezierVertex(74, 99, 175, 43, 224, 84);
            endShape();
        popMatrix();
    popMatrix();
}
function heartFilled(x, y, sx, sy) {
    pushMatrix();
        translate(x, y);
        scale(sx, sy);
        translate(-200,-200);
        stroke(30, 30, 30);
        fill(30, 30, 30);
        strokeWeight(10);
        
        beginShape();
        vertex(200, 330);
        bezierVertex(157, 245, 115, 230, 85, 172);
        bezierVertex(40, 75, 145, 35, 200, 90);
        endShape();
        
        pushMatrix();
            translate(400, 0);
            scale(-1, 1);
            
            beginShape();
            vertex(200, 330);
            bezierVertex(157, 245, 115, 230, 85, 172);
            bezierVertex(40, 75, 145, 35, 200, 90);
            endShape();
            
        popMatrix();
    popMatrix();
}
function yellowStud(x, y, sx, sy, r,coloring) {
    noStroke();
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        scale(0.5);
        rotate(r);
        translate(-197,-195);
        
        fill(coloring);
        ellipse(199, 195, 50, 53);
        fill(0, 0, 0,70);
        ellipse(199, 195, 50, 53);

        fill(coloring);
        ellipse(197, 195, 50, 50);

        fill(coloring);
        ellipse(197, 196, 30, 30);
        
        fill(0, 0, 0,80);
        ellipse(197, 196, 30, 30);        

        fill(coloring);
        ellipse(195, 198, 27, 26);
        fill(0, 0, 0,30);
        ellipse(195, 198, 27, 26);
        
        fill(0, 0, 0);
        
        pushMatrix();
        translate(186, 198);
        //rectMode(CENTER);
        rotate(13);
        textSize(7);
        textFont(createFont("sansserif"), 7);
        text("LEGO", 0, 0);
        popMatrix();
    popMatrix();
}
function Presskey(x,y,s,color,whichkey,thetext){
    rectMode(CENTER);
    pushMatrix();
        translate(x,y);
        scale(s);
        noStroke();
        fill(219, 219, 219);
        rect(0,3,60,56,10);
        rect(0,0,50,50,10);
        rect(0,0,50,50,10);
        fill(color);
        rect(0,0,50,50,10);
        
        textFont(createFont("Arial Bold"),50);
        textAlign(CENTER,CENTER);
        fill(64, 64, 64);
        text(whichkey,0,0);
        fill(255, 255, 255);
        textSize(20);
        text(thetext,0,45);
        
    popMatrix();
}

function LazerBlaster(x, y, s,r) {
    pushMatrix();
        translate(x, y);
        scale(s);
        rotate(r);
        
        noStroke();
        rectMode(CORNER);
        translate(-134,-125);
        fill(0, 0, 0);
        rect(115, 188, 64, 10, 3);
        ellipse(171, 195, 31, 21);
        
        fill(20, 20, 20);
        rect(98, 182, 115, 10, 7);
    
        pushMatrix();
            translate(-4, 0);
            fill(20, 20, 20);
            rect(164, 168, 30, 8, 8);
            beginShape();
                vertex(190, 169);
                vertex(200, 165);
                vertex(200, 178);
                vertex(190, 175);
            endShape();
        popMatrix();

        fill(0, 0, 0);
        rect(170, 173, 18, 10);
        
        fill(28, 28, 28);
        rect(138, 180, 63, 14);

        //handle
        pushMatrix();
            translate(-52, 53);
            rotate(-15);
            rect(181, 186, 13, 33, 6);
        popMatrix();
    popMatrix();
}
var Guns = function(x, y, s, s1, r, t){
    pushMatrix();
        translate(x,y);
        scale(s,s1);
        rotate(r);
        noStroke();
        rectMode(CORNER);

        fill(77, 77, 77);
        arc(10,14,20,20,-270,0);
        rect(9,0,67,10,2);
        fill(143, 143, 143);
        rect(0,0,67,10);
        fill(107, 107, 107);
        rect(26,-4,50,8);
        rect(0,-4,15,10);        
        rect(25,-4,42,10);  
        arc(20,2,31,14,0,180);
        arc(0,3,31,14,92,271);
        rect(-5,6,72,4);    
        quad(-12,0,9,4,-3,40,-25,40);
        arc(8,13,20,20,-270,0);
        arc(14,21,20,7,-318,-201);
        arc(19,8,5,30,-318,-201);
        fill(122, 79, 33);
        quad(-12,16,-1,17,-9,37,-21,37);    
        fill(0,0,0,70);
        rect(-10,-3,16,13);
        rect(26,-3,36,2);
        rect(26,1,36,2);
        rect(26,6,36,2);
     
        rectMode(CENTER);
    popMatrix();
};
function Genlego(x, y, w, h, colors,fading){
    pushMatrix();
        translate(x,y);
        rectMode(CORNER);
        noStroke();
        for(var i = 0;i<w/2;i+=10){
            fill(colors,fading);
            rect(i*2+5,-4,10,10);
            
            fill(0, 0, 0,50);
            rect(i*2+5,-2,10,10);
        }
        fill(colors,fading);
        rect(0,0,w,h);
        fill(0, 0, 0,50);
        rect(0,2,w,h-2);
    popMatrix();
}
function LightSaber(x,y,sx,sy,r,roff,colors,OFF){
    rectMode(CENTER);
    noStroke();    
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        rotate(r);
        translate(0,roff);
        if(!OFF){
            fill(84, 84, 84);
            rect(0,-20,17,32,20);        
            for(var i = 0; i < 11; i++){
                fill(colors,20);
                rect(0,-86,10+i,151,20);
            }
    
            fill(255, 255, 255);
            rect(0,-84,10,151,20);
            
            for(var i = 0; i < 2; i++){
                fill(colors,random(10,50));
                rect(0,-86,10+i,151,20);
            }        
        }
        
        stroke(28, 28, 28);
        strokeWeight(2);
        fill(171, 171, 171);

        fill(105, 105, 105);
        arc(0.0,29,16,22,0,180);
        
        fill(161, 161, 161);
        rect(-5,0,16,21,5);  
        
        fill(161, 161, 161);
        rect(0,0,16,60);

        strokeWeight(1);
        for(var i = 0; i < 6; i++){
            fill(random(100,160));
            rect(-0.5,-20+i*4,15,6);
        }
        
    popMatrix();
}
function probe(x, y, s, r, colorTop, colorMiddle, colorLegs) {
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    
    //top {
    pushMatrix();
    translate(-22, -5);
    scale(1.1);

    //base
    fill(0, 0, 0);
    fill(colorTop);
    stroke(23, 8, 4);
    beginShape();
    vertex(100, 100);
    vertex(150, 75);
    vertex(235, 75);
    vertex(300, 100);
    vertex(300, 120);
    vertex(250, 135);
    vertex(149, 135);
    vertex(100, 120);
    endShape();
    noStroke();
    ellipse(100, 110, 20, 20);
    
    //rounded edges
    fill(2, 5, 2);
    ellipse(192, 80, 97, 22);
    ellipse(200, 130, 115, 22);
    ellipse(287, 123, 8, 8);
    
    //antanas 
    stroke(0, 0, 0);
    line(205, 70, 205, -15);
    line(225, 71, 225, -15);
    noStroke();
    
    pushMatrix();
    translate(111, 85);
    rotate(75);
    
    fill(2, 5, 2);
    rect(0, 0, 20, 5, 8);
    rect(-4, -12, 20, 5, 8);

    popMatrix();

    //eyes
    fill(33, 33, 33);
    ellipse(155, 100, 50, 50);
    fill(2, 5, 2);
    ellipse(152, 99, 42, 42);
    
    fill(205, 207, 190);
    //fill(107, 0, 0);
    arc(160, 96, 15, 20, -94, 0);
        fill(2, 5, 2);
    ellipse(160, 95, 6, 6);
    
    fill(19, 9, 4);
    ellipse(292, 110, 28, 28);
    fill(205, 207, 190);
    //fill(107, 0, 0);
    arc(298, 109, 10, 15, -94, 0);
            fill(2, 5, 2);
    ellipse(297, 108, 6, 6);

    //rect's
    fill(8, 9, 4);
    stroke(33, 33, 33);
    strokeWeight(2);
    rect(225, 83, 15, 10);
    rect(260, 99, 20, 13);
    
    //dot
    noStroke();
    fill(24, 21, 24);
    ellipse(200, 105, 25, 25);
    fill(2, 5, 2);
    ellipse(200, 104, 6, 6);

    popMatrix();
    //}
    
    //middle {
    
    //base 
    stroke(32, 14, 6);
    stroke(11, 11, 16);
    fill(33, 34, 34);
    fill(colorMiddle);
    strokeWeight(2);
    beginShape();
    vertex(80, 150);
    vertex(90, 140);
    vertex(290, 140);
    vertex(300, 140);
    vertex(310, 150);
    vertex(310, 165);
    vertex(300, 185);
    vertex(295, 185);
    vertex(285, 200);
    vertex(280, 204);
    vertex(280, 205);
    vertex(105, 205);
    vertex(101, 202);
    endShape(CLOSE);
    
    strokeWeight(5);
    line(85, 150, 307, 150);
    strokeWeight(2);
    
    fill(2, 2, 4);
    beginShape();
    vertex(120, 165);
    vertex(154, 165);
    vertex(156, 186);
    vertex(122, 186);
    endShape();
    
    beginShape();
    vertex(110, 165);
    vertex(116, 165);
    vertex(118, 186);
    vertex(112, 186);
    endShape();
    
    beginShape();
    vertex(280, 165);
    vertex(310, 165);
    vertex(299, 185);
    vertex(275, 186);
    endShape();
    
    rect(237, 165, 6, 9);
    
    //gun
    rect(80, 133, 29, 6);
    rect(67, 135, 15, 4);
    
    //}
    
    //legs {
    fill(0, 0, 0);
    fill(colorLegs);
    rect(145, 205, 80, 20);
    
    //back leg
    beginShape();
    vertex(170, 225);
    vertex(168, 257);
    vertex(164, 256);
    vertex(165, 227);
    endShape();    
    ellipse(166, 255, 8, 7);
    beginShape();
    vertex(168, 257);
    vertex(177, 294);
    vertex(174, 296);
    vertex(165, 259);
    endShape();    
    ellipse(175, 294, 8, 8);
    

    
    //side leg
    //fill(15, 7, 0);
    pushMatrix();
    translate(380, 62);
    scale(-1, 0.7);
    
    stroke(8, 6, 12);
    beginShape();
    vertex(115, 205);
    vertex(117, 225);
    vertex(125, 245);
    vertex(120, 285);
    vertex(130, 290);
    vertex(143, 205);
    endShape();
    ellipse(125, 290, 13, 13);
    beginShape();
    vertex(129, 296);
    vertex(161, 360);
    vertex(156, 361);
    vertex(122, 293);
    endShape();
    ellipse(157, 360, 8, 8);
    beginShape();
    vertex(160, 363);
    vertex(145, 410);
    vertex(146, 420);
    vertex(136, 426);
    vertex(133, 426);
    vertex(139, 420);
    vertex(138, 413);
    vertex(140, 408);
    vertex(137, 406);
    vertex(125, 420);
    vertex(125, 424);
    vertex(121, 426);
    vertex(121, 418);
    vertex(135, 402);
    vertex(142, 403);
    vertex(155, 363);
    endShape();
    
    popMatrix();
    
    
    
    //front leg
    pushMatrix();
    translate(0, 0);
    scale(1.0, 1.0);
    stroke(8, 6, 12);
    beginShape();
    vertex(115, 205);
    vertex(117, 225);
    vertex(125, 245);
    vertex(120, 285);
    vertex(130, 290);
    vertex(143, 205);
    endShape();
    ellipse(125, 290, 13, 13);
    beginShape();
    vertex(129, 296);
    vertex(161, 360);
    vertex(156, 361);
    vertex(122, 293);
    endShape();
    ellipse(157, 360, 8, 8);
    beginShape();
    vertex(160, 363);
    vertex(145, 410);
    vertex(146, 420);
    vertex(136, 426);
    vertex(133, 426);
    vertex(139, 420);
    vertex(138, 413);
    vertex(140, 408);
    vertex(137, 406);
    vertex(125, 420);
    vertex(125, 424);
    vertex(121, 426);
    vertex(121, 418);
    vertex(135, 402);
    vertex(142, 403);
    vertex(155, 363);
    endShape();
    popMatrix();
    
    //extras 
    
    //1
    
    beginShape();
    vertex(123, 250);
    vertex(90, 260);
    vertex(90, 263);
    vertex(122, 253);
    endShape();
    ellipse(91, 261, 5, 7);
    
    //2
    //noFill();
    beginShape();
    vertex(239, 224);
    vertex(215, 251);
    vertex(217, 256);
    vertex(245, 227);
    endShape();
    ellipse(216, 255, 9, 11);
    beginShape();
    vertex(214, 259);
    vertex(232, 308);
    vertex(234, 306);
    vertex(217, 252);
    endShape();
    ellipse(233, 308, 7, 7);
    
    
    //}
    
    popMatrix();
}
function minikit(x, y, s, r) {
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    noStroke();
    scale(0.8, 1.0);
    
    //base

    translate(120, 156);   
    fill(190, 201, 215);
    arc(57, 0, 113, 66, -179, 0);
    
    
    fill(178, 172, 173);
    rect(0, 0, 40, 130);
    //arc(40, 0, 76, 58, -179, -90);
    
    fill(190, 201, 215);
    rect(40, 0, 37, 130);
    
    
    fill(173, 190, 208);
    rect(75, 0, 40, 130);
    //arc(75, 0, 76, 58, -90, 0);
    
    //strips
    
    fill(121, 122, 127);
    rect(-10, 19, 133, 15);
    ellipse(-10, 24, 20, 20);
    fill(111, 104, 106);
    rect(13, 12, 10, 7);
    rect(97, 12, 10, 7);
    
    pushMatrix();
    translate(0, 80);
        fill(121, 122, 127);
    rect(-10, 19, 133, 15);
    ellipse(-10, 24, 20, 20);
    fill(111, 104, 106);
    rect(13, 12, 10, 7);
    rect(97, 12, 10, 7);
    popMatrix();
    
    //lights
    
    fill(56, 51, 40);
    ellipse(131, 20, 30, 30);
    ellipse(131, 100, 30, 30);
    rect(123, 2, 7, 106, 5);
    
    fill(254, 7, 12);
    ellipse(132, 21, 23, 23);
    fill(6, 251, 253);
    ellipse(132, 101, 23, 23);

    popMatrix();
}
function StarWarsOrb(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    
    scale(0.8, 1);
    
        //antana
    stroke(0, 0, 0);
    line(105, 227, 105, 120);
    fill(0, 0, 0);
    rect(97, 213, 18, 27);
    line(203, 227, 203, 77);
    rect(191, 170, 31, 27);

    //base
    fill(82, 102, 108);
    beginShape();
    vertex(85, 295);
    vertex(100, 325);
    vertex(120, 340);
    vertex(270, 340);
    vertex(290, 325);
    vertex(305, 295);
    endShape();
    
    //legs
    fill(24, 29, 32);
    rect(130, 340, 50, 10);
    rect(210, 340, 50, 10);
    
    //filter {
    pushMatrix();
    translate(4, 0);
    
    noStroke();
    pushMatrix();
    translate(0, 0);
    fill(98, 118, 125);
    rect(120, 296, 6, 43);
    fill(76, 86, 89);
    rect(126, 296, 6, 43);
    popMatrix();
    
        pushMatrix();
    translate(13, 0);
    fill(98, 118, 125);
    rect(120, 296, 6, 43);
    fill(76, 86, 89);
    rect(126, 296, 6, 43);
    popMatrix();
    
        pushMatrix();
    translate(26, 0);
    fill(98, 118, 125);
    rect(120, 296, 6, 43);
    fill(76, 86, 89);
    rect(126, 296, 6, 43);
    popMatrix();
    
        pushMatrix();
    translate(39, 0);
    fill(98, 118, 125);
    rect(120, 296, 6, 43);
    fill(76, 86, 89);
    rect(126, 296, 6, 43);
    popMatrix();
    
        pushMatrix();
    translate(52, 0);
    fill(98, 118, 125);
    rect(120, 296, 6, 43);
    fill(76, 86, 89);
    rect(126, 296, 6, 43);
    popMatrix();
    
        pushMatrix();
    translate(65, 0);
    fill(98, 118, 125);
    rect(120, 296, 6, 43);
    fill(76, 86, 89);
    rect(126, 296, 6, 43);
    popMatrix();
    
    pushMatrix();
    translate(78, 0);
    fill(98, 118, 125);
    rect(120, 296, 6, 43);
    fill(76, 86, 89);
    rect(126, 296, 6, 43);
    popMatrix();
    
        pushMatrix();
    translate(91, 0);
    fill(98, 118, 125);
    rect(120, 296, 6, 43);
    fill(76, 86, 89);
    rect(126, 296, 6, 43);
    popMatrix();
    
        pushMatrix();
    translate(104, 0);
    fill(98, 118, 125);
    rect(120, 296, 6, 43);
    fill(76, 86, 89);
    rect(126, 296, 6, 43);
    popMatrix();
    
        pushMatrix();
    translate(117, 0);
    fill(98, 118, 125);
    rect(120, 296, 6, 43);
    fill(76, 86, 89);
    rect(126, 296, 6, 43);
    popMatrix();
    
        pushMatrix();
    translate(130, 0);
    fill(98, 118, 125);
    rect(120, 296, 6, 43);
    fill(76, 86, 89);
    rect(126, 296, 6, 43);
    popMatrix();
    
    
    popMatrix();
    
    //}
    
    fill(109, 131, 152);
    fill(118, 144, 172);
    arc(196, 295, 222, 239, -180, 0);
    
    fill(32, 48, 63);
    rect(85, 291, 221, 6);
    rect(87, 274, 218, 4);
    rect(136, 194, 116, 4);
    
    fill(18, 19, 23);
    ellipse(151, 250, 55, 60);
    
    pushMatrix();
    translate(275, 252);
    rotate(-26);
    ellipse(0, 0, 34, 60);
    
    popMatrix();
    
    
    fill(32, 48, 63);
    rect(177, 200, 3, 5);
    rect(192, 200, 3, 5);
    rect(235, 240, 3, 5);
    
    //stroke(0, 0, 0);
    //noFill();
    
    beginShape();
    vertex(215, 215);
    vertex(215, 235);
    vertex(205, 235);
    vertex(205, 240);
    vertex(215, 240);
    vertex(215, 247);
    vertex(200, 247);
    vertex(200, 225);
    vertex(215, 215);
    endShape();
    fill(122, 0, 0);
    rect(220, 232, 10, 15);
    fill(13, 87, 0);
    rect(220, 216, 10, 12, 3);

    popMatrix();
}
function toilet(x, y, sx, sy) {
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    strokeWeight(2);    
    stroke(0, 0, 0);
    fill(217, 217, 255);
    
    //under
    arc(113, 269, 76, 90, -245, -180);
        
    //base
    beginShape();
    vertex(215, 340);
    vertex(206, 295);
    vertex(90, 295);
    bezierVertex(85, 294, 74, 310, 95, 312);
    bezierVertex(98, 323, 105, 335, 85, 345);
    endShape();
    
    //bottom
    beginShape();
    vertex(105, 340);
    vertex(70, 349);
    vertex(230, 349);
    vertex(205, 335);
    endShape();
    
    noFill();
    arc(165, 336, 60, 14, -135, -50);
    
    fill(217, 217, 255);
    
    //bowl
    arc(160, 269, 140, 90, -360, -180);
    
    //lid
    rect(120, 261, 112, 7, 6);
    fill(51, 50, 50);
    arc(177, 261, 110, 15, -539, -360);
    
    //tank
    fill(217, 217, 255);
    beginShape();
    vertex(120, 268);
    vertex(50, 268);
    vertex(43, 165);
    vertex(127, 165);
    endShape(CLOSE);
    
    
    //tank lid
    //fill(255, 255, 255);
    rect(38, 148, 92, 17, 3);

    popMatrix();
}
function radioBox(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    
    //base
    fill(0, 0, 0);
    rect(70, 146, 250, 120);
    
    //white lines
    noFill();
    stroke(163, 168, 166);
    rect(75, 160, 235, 100);
    rect(85, 195, 215, 55);
    
    //top base
    noStroke();
    fill(66, 73, 84);
    rect(95, 151, 195, 55);
    
    //white lines
    noFill();
    stroke(163, 168, 166);
    rect(99, 155, 186, 45);
    rect(101, 163, 183, 30);
    
    //circle thing
    noStroke();
    fill(0, 0, 0);
    rect(105, 161, 115, 35);
    
    pushMatrix();
    translate(-55, -35);
    scale(1.2);
    fill(198, 203, 204);
    ellipse(270, 178, 20, 20);
    fill(147, 149, 147);
    ellipse(270, 178, 15, 15);
    fill(198, 203, 204);
    ellipse(270, 178, 12, 12);
    fill(147, 149, 147);
    ellipse(270, 178, 7, 7);
    fill(198, 203, 204);
    ellipse(270, 178, 6, 6);
    popMatrix();
    
    //red button
    fill(159, 35, 23);
    ellipse(122, 179, 20, 20);
    fill(247, 247, 247);
    ellipse(150, 174, 5, 5);
    ellipse(165, 174, 5, 5);
    ellipse(180, 174, 5, 5);
    ellipse(195, 174, 5, 5);
    
    //bottom base
    fill(66, 73, 84);
    rect(95, 220, 40, 25);
    rect(135, 213, 120, 32);
    rect(255, 230, 40, 15);
    
        noFill();
    stroke(163, 168, 166);
    rect(144, 215, 105, 25);
    rect(242, 220, 51, 13);
    
    //circles
    noStroke();
    fill(168, 164, 111);
    ellipse(275, 213, 8, 8);
    ellipse(110, 213, 8, 8);
    fill(137, 123, 61);
    ellipse(275, 213, 5, 5);
    ellipse(110, 213, 5, 5);
    
    fill(247, 247, 247);
    ellipse(268, 225, 7, 7);
    ellipse(282, 225, 7, 7);
    ellipse(100, 225, 4, 4);
    ellipse(100, 232, 4, 4);
    
    //center
    fill(35, 37, 41);
    rect(165, 219, 67, 19);
    fill(254, 255, 255);
    rect(167, 222, 30, 13);
    fill(159, 36, 17);
    rect(200, 222, 30, 13);
    
    popMatrix();
}
function crateProp(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    strokeWeight(2);
    
    fill(182, 135, 83);
    stroke(103, 72, 33);
    rect(81, 75, 30, 250);
    rect(111, 75, 30, 250);
    rect(141, 75, 30, 250);
    rect(171, 75, 30, 250);
    rect(201, 75, 30, 250);
    rect(231, 75, 30, 250);
    
    //x
    stroke(116, 75, 32);
    fill(186, 142, 86);
    
    
    //1
    pushMatrix();
    translate(341, 0);
    scale(-1, 1);
    beginShape();
    vertex(80, 106);
    vertex(105, 106);
    vertex(260, 273);
    vertex(260, 294);
    vertex(238, 294);
    vertex(80, 125);
    endShape(CLOSE);
    popMatrix();
    
    //2
    beginShape();
    vertex(80, 106);
    vertex(105, 106);
    vertex(260, 273);
    vertex(260, 294);
    vertex(238, 294);
    vertex(80, 125);
    endShape(CLOSE);
    
    
    
    stroke(134, 97, 56);
    fill(197, 157, 102);
    rect(51, 75, 30, 250);
    rect(261, 75, 30, 250);
    
    rect(51, 75, 240, 30);
    rect(51, 295, 240, 30);
    
    //4 corners with 4 corners 
    noStroke();
    fill(104, 76, 43);
    rect(57, 82, 5, 5);
    rect(67, 82, 5, 5);
    rect(57, 92, 5, 5);
    rect(67, 92, 5, 5);
    
    pushMatrix();
    translate(212, 0);
    rect(57, 82, 5, 5);
    rect(67, 82, 5, 5);
    rect(57, 92, 5, 5);
    rect(67, 92, 5, 5);
    popMatrix();
    
    pushMatrix();
    translate(212, 221);
    rect(57, 82, 5, 5);
    rect(67, 82, 5, 5);
    rect(57, 92, 5, 5);
    rect(67, 92, 5, 5);
    popMatrix();
    
    pushMatrix();
    translate(0, 221);
    rect(57, 82, 5, 5);
    rect(67, 82, 5, 5);
    rect(57, 92, 5, 5);
    rect(67, 92, 5, 5);
    popMatrix();
    
    popMatrix();   
}
function satelite1(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    stroke(0, 0, 0);
    strokeWeight(1);
    fill(255, 255, 255);
    
    //bottom stand
    //circle
    
    
    fill(178, 172, 173);
    ellipse(145, 265, 75, 75);
    fill(173, 190, 208);
    ellipse(145, 265, 55, 55);
    
    fill(111, 104, 106);
    rect(120, 275, 50, 60);
    arc(146, 277, 49.6, 28, 180, 360);
    
    //dish base
    fill(190, 201, 215);
    beginShape();
    vertex(135, 250);
    vertex(110, 200);
    vertex(115, 180);
    vertex(120, 175);
    vertex(245, 270);
    vertex(240, 275);
    vertex(218, 280);
    vertex(165, 265);
    endShape(CLOSE);
    
    //triangle stripes 
    line(115, 180, 239, 274);
    line(111, 200, 218, 279);
    
    //red {
    fill(254, 7, 12);
    fill(6, 251, 253);
    beginShape();
    vertex(115, 180);
    vertex(139, 198);
    vertex(111, 200);
    endShape(CLOSE);
    
    beginShape();
    vertex(140, 221);
    vertex(139, 198);
    vertex(165, 218);
    endShape(CLOSE);
    
    beginShape();
    vertex(191, 238);
    vertex(168, 241);
    vertex(165, 218);
    endShape(CLOSE);
    
    beginShape();
    vertex(191, 238);
    vertex(217, 257);
    vertex(190, 258);
    endShape(CLOSE);
    
    beginShape();
    vertex(215, 276);
    vertex(217, 257);
    vertex(240, 275);
    vertex(220, 279);
    endShape(CLOSE);
    //}
    
    //blue {
    fill(6, 251, 253);
    //fill(254, 7, 12);
    
    beginShape();
    vertex(140, 221);
    vertex(139, 198);
    vertex(111, 200);
    endShape(CLOSE);
    
    beginShape();
    vertex(140, 221);
    vertex(168, 241);
    vertex(165, 218);
    endShape(CLOSE);
    
    beginShape();
    vertex(191, 238);
    vertex(168, 241);
    vertex(190, 258);
    endShape(CLOSE);
    
    beginShape();
    vertex(215, 276);
    vertex(217, 257);
    vertex(190, 258);
    endShape(CLOSE);
    
    //}
    
    //end
    line(148, 195, 211, 178);
    line(215, 248, 211, 178);
    
    line(180, 220, 211, 178);
    
    pushMatrix();
    translate(210, 171);
    rotate(32);
    
    fill(49, 166, 63);
    fill(254, 7, 12);
    
    rect(0, 0, 7, 10);
    arc(4, 3, 7, 10, 180, 360);
    
    popMatrix();
    
    //gray
    fill(178, 172, 173);
    ellipse(145, 265, 35, 35);
    fill(173, 190, 208);
    ellipse(145, 265, 15, 15);
    
    noStroke();
    
    fill(178, 172, 173);
    rect(130, 301, 5, 31);
    rect(155, 301, 5, 31);
    stroke(0, 0, 0);
    
    fill(121, 122, 127);
    rect(95, 332, 100, 10);
    
    fill(121, 122, 127);
    
    beginShape();
    vertex(80, 355);
    vertex(90, 340);
    vertex(200, 340);
    vertex(210, 355);
    vertex(185, 355);
    vertex(182, 349);
    vertex(108, 349);
    vertex(105, 355);
    endShape(CLOSE);

    popMatrix();
}
function blackTower(x, y, sx, sy) {
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    
    fill(17, 16, 21);
    rect(246, 300, 65, 55);
    rect(246, 339, 5, 50);
    rect(270, 339, 10, 50);
    rect(254, 361, 16, 28);
    rect(307, 340, 16, 48);
    arc(240, 390, 20, 25, 180, 360);
    
    rect(259, 285, 40, 15);
    rect(259, 265, 5, 20);
    rect(269, 265, 8, 20);
    rect(281, 265, 3, 20);
    rect(288, 265, 11, 36);
    rect(284, 265, 8, 11);
    rect(262, 265, 8, 5);
    
    rect(257, 240, 44, 25);
    rect(257, 215, 20, 25);
    rect(281, 215, 7, 25);
    rect(293, 215, 8, 25);
    rect(276, 226, 8, 8);
    rect(276, 215, 19, 5);
    
    rect(257, 180, 2, 35);
    rect(259, 180, 1, 8);
    rect(259, 207, 4, 8);
    
    rect(271, 140, 3, 77);
    rect(268, 144, 3, 12);
    rect(270, 195, 5, 20);
    
        rect(285, 175, 2, 40);
    rect(283, 195, 4, 20);
    
            rect(299, 155, 2, 60);
    rect(297, 204, 4, 20);
    popMatrix();
}
function fuelTank(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    stroke(0, 0, 0);
    
    
    //side detail
    fill(80, 82, 105);
    beginShape();
    vertex(113, 167);
    vertex(100, 162);
    vertex(102, 150);
    vertex(105, 146);
    vertex(109, 131);
    vertex(113, 127);
    vertex(113, 122);
    vertex(110, 117);
    vertex(113, 92);
    vertex(130, 92);
    endShape();

    //base
    fill(116, 124, 151);
    beginShape();
    vertex(120, 335);
    vertex(250, 335);
    vertex(260, 200);
    vertex(250, 90);
    vertex(120, 90);
    vertex(110, 200);
    endShape(CLOSE);
    
    fill(133, 136, 160);
    rect(117, 334, 135, 6);
    
    //strips 
    fill(251, 253, 253);
    rect(105, 190, 158, 20);
    noStroke();
    fill(63, 69, 85);
    rect(113, 168, 144, 5);

    //marking
    noFill();
    stroke(173, 181, 202);
    //fill(173, 181, 202);
    beginShape();
    vertex(200, 225);
    vertex(240, 225);
    vertex(240, 245);
    vertex(230, 245);
    vertex(230, 240);
    vertex(205, 240);
    vertex(205, 260);
    vertex(200, 260);
    endShape(CLOSE);

    rect(202, 231, 20, 5);
    
    //top buttons 
    noStroke();
    fill(65, 69, 63);
    rect(142, 105, 85, 61, 6);
    fill(108, 111, 115);
    beginShape();
    vertex(223, 159);
    vertex(221, 163);
    vertex(145, 163);
    vertex(145, 109);
    vertex(149, 109);
    vertex(149, 160);
    endShape();
    
    fill(34, 43, 36);
    pushMatrix();
    translate(370, 270);
    scale(-1, -1);
        beginShape();
    vertex(221, 159);
    vertex(221, 163);
    vertex(145, 163);
    vertex(145, 112);
    vertex(149, 112);
    vertex(149, 159);
    endShape();
    popMatrix();
    
    stroke(0, 0, 0);
    fill(215, 66, 54);
    rect(157, 114, 8, 25);
    fill(247, 225, 241);
    ellipse(161, 127, 7, 7);
    fill(210, 210, 210);
    ellipse(195, 135, 25, 25);
    ellipse(195, 135, 15, 15);
    fill(31, 31, 31);
    ellipse(195, 135, 7, 7);
    
    fill(114, 114, 114);
    rect(176, 121, 4, 25);
    fill(60, 60, 60);
    rect(176, 121, 4, 8);
    fill(151, 152, 147);
    rect(209, 128, 8, 20);
    rect(186, 112, 14, 6);
    
    //pump
    fill(174, 174, 176);
    pushMatrix();
    translate(254, 142);
    rotate(-5);
    
    rect(0, 0, 5, 25);
    rect(5, 2, 5, 20);
    popMatrix();
    
    fill(33, 33, 33);
    //noFill();
    beginShape();
    vertex(265, 143);
    bezierVertex(289, 146, 296, 154, 293, 170);
    vertex(251, 325);
     vertex(255, 268);
    bezierVertex(289, 143, 273, 171, 267, 163);
     
     
    endShape();

    popMatrix();
}


/**********************************************/
//FACIAL COSMETICS//
/**********************************************/
function StormTrooper(x,y,sx,sy,r,blackprt){
    if(!blackprt){
        stroke(0, 0, 0);
    }
    else{
       stroke(189, 189, 189); 
    }
    pushMatrix();
        translate(x,y);
        scale(sx,sy);
        rotate(r);
        translate(-209,-182);
        
        if(!blackprt){
            fill(199, 199, 199);
        }   
        else{
            fill(255, 255, 255);
        }
        beginShape();
        vertex(335, 305);
        bezierVertex(335, 305, 321, 310, 303, 312);
        bezierVertex(306, 301, 318, 292, 329, 291);
        endShape();

        if(!blackprt){
            fill(0, 0, 0);
        }   
        else{
            fill(237, 237, 237);
        }
        beginShape();
            vertex(300, 324);
            bezierVertex(300, 324, 303, 326, 305, 328);
            bezierVertex(305, 328, 316, 315, 320, 306);
            bezierVertex(316, 305, 312, 303, 307, 304);
        endShape();
        
        fill(255, 255, 255);
        beginShape();
            vertex(137, 94);
            bezierVertex(137, 94, 122, 97, 118, 98);
            bezierVertex(118, 98, 115, 107, 108, 130);
            bezierVertex(112, 134, 117, 140, 122, 145);
        endShape();
        
        beginShape();
            vertex(124, 116);
            bezierVertex(124, 116, 101, 190, 82, 245);
            bezierVertex(83, 266, 99, 274, 118, 279);
            bezierVertex(118, 279, 137, 280, 157, 283);
            bezierVertex(185, 290, 193, 294, 202, 295);
            bezierVertex(216, 298, 228, 304, 236, 314);
            bezierVertex(250, 327, 259, 332, 279, 335);
            bezierVertex(300, 337, 303, 323, 321, 299);
            bezierVertex(328, 302, 333, 304, 335, 305);
            bezierVertex(340, 302, 338, 295, 341, 292);
            bezierVertex(341, 292, 344, 291, 346, 291);
            bezierVertex(344, 281, 344, 280, 336, 244);
            bezierVertex(334, 236, 333, 235, 333, 189);
            bezierVertex(332, 183, 331, 179, 330, 176);
            bezierVertex(330, 176, 329, 167, 331, 165);
            bezierVertex(331, 165, 334, 153, 329, 156);
        endShape();

        fill(217, 217, 217);
        
        beginShape();
            vertex(161, 122);
            bezierVertex(161, 122, 166, 138, 168, 143);
            bezierVertex(177, 146, 181, 148, 187, 150);
            bezierVertex(186, 158, 170, 156, 160, 153);
        endShape();
        
        beginShape();
            vertex(171, 143);
            bezierVertex(171, 143, 166, 146, 162, 150);
        endShape();
        
        fill(240, 240, 240);
        beginShape();
            vertex(144, 127);
            bezierVertex(144, 127, 142, 151, 133, 206);
            bezierVertex(137, 208, 156, 210, 167, 211);
            bezierVertex(178, 170, 180, 161, 182, 153);
            bezierVertex(181, 153, 172, 151, 164, 149);
            bezierVertex(165, 145, 163, 136, 163, 130);
        endShape();
        
        beginShape();
            vertex(121, 215);
            bezierVertex(121, 215, 128, 209, 133, 206);
        endShape();
        
        beginShape();
            vertex(168, 211);
            bezierVertex(168, 211, 169, 217, 170, 220);
        endShape();

        beginShape();
            vertex(170, 222);
            bezierVertex(170, 222, 175, 202, 182, 169);
            bezierVertex(182, 169, 180, 162, 181, 154);
        endShape();

        fill(214, 214, 214);
        beginShape();
            vertex(124, 116);
            bezierVertex(124, 116, 128, 128, 163, 130);
            bezierVertex(163, 125, 163, 122, 152, 120);
        endShape();

        if(!blackprt){
            fill(179, 179, 179);
        }   
        else{
            fill(230, 230, 230);
        }
        beginShape();
            vertex(137, 82);
            bezierVertex(137, 82, 129, 100, 125, 114);
            bezierVertex(250, 137, 270, 143, 279, 147);
            bezierVertex(284, 121, 274, 120, 267, 107);
        endShape();

        if(!blackprt){
            fill(51, 51, 51);
        }   
        else{
            fill(255, 255, 255);
        }
        
        beginShape();
            vertex(120, 111);
            bezierVertex(120, 111, 121, 115, 122, 119);
            bezierVertex(293, 152, 319, 158, 333, 161);
            bezierVertex(333, 161, 335, 158, 335, 156);
            bezierVertex(336, 154, 148, 116, 125, 111);
        endShape(CLOSE);
        
        fill(255, 255, 255);
        beginShape();
            vertex(144, 80);
            bezierVertex(144, 80, 130, 57, 188, 28);
            bezierVertex(237, 3, 343, 40, 332, 123);
        endShape(CLOSE);
        
        beginShape();
            vertex(129, 87);
            bezierVertex(129, 87, 161, 27, 240, 34);
            bezierVertex(299, 45, 345, 96, 333, 154);
            bezierVertex(333, 154, 308, 149, 280, 143);
            bezierVertex(281, 135, 282, 122, 268, 117);
            bezierVertex(224, 107, 221, 106, 145, 91);
        endShape(CLOSE);

        if(!blackprt){
            fill(184, 184, 184);
        }   
        else{
            fill(209, 209, 209);
        }
        beginShape();
            vertex(122, 118);
            bezierVertex(122, 118, 127, 122, 130, 123);
            bezierVertex(98, 215, 94, 233, 82, 249);
            bezierVertex(89, 223, 112, 154, 121, 126);
        endShape(CLOSE);

        fill(0, 0, 0);
        beginShape();
            vertex(331, 167);
            bezierVertex(331, 167, 330, 170, 330, 177);
            bezierVertex(330, 177, 328, 176, 326, 176);
            bezierVertex(324, 178, 314, 183, 303, 189);
            bezierVertex(296, 192, 293, 194, 291, 195);
            bezierVertex(290, 195, 287, 193, 285, 189);
            bezierVertex(284, 184, 282, 174, 282, 166);
            bezierVertex(282, 159, 286, 157, 292, 158);
            bezierVertex(307, 160, 317, 163, 328, 166);
        endShape(CLOSE);

        if(!blackprt){
            fill(105, 105, 105);
        }   
        else{
            fill(0, 0, 0);
        }
        beginShape();
            vertex(333, 232);
            bezierVertex(333, 232, 314, 245, 295, 258);
            bezierVertex(295, 258, 287, 264, 302, 258);
            bezierVertex(328, 246, 333, 243, 334, 242);
        endShape(CLOSE);
        
        if(!blackprt){
            fill(0, 0, 0);
        }   
        else{
            fill(255, 255, 255);
        }
        beginShape();
            vertex(304, 253);
            bezierVertex(304, 251, 306, 254, 307, 255);
            bezierVertex(307, 255, 311, 254, 312, 253);
            bezierVertex(312, 253, 311, 251, 310, 248);
        endShape(CLOSE);
        
        beginShape();
            vertex(316, 244);
            bezierVertex(316, 244, 318, 246, 319, 250);
            bezierVertex(322, 249, 323, 248, 324, 248);
            bezierVertex(324, 246, 322, 242, 321, 240);
        endShape();
        
        beginShape();
            vertex(325, 237);
            bezierVertex(325, 237, 327, 241, 330, 245);
            bezierVertex(332, 243, 335, 245, 329, 234);
        endShape();
        
        beginShape();
            vertex(233, 310);
            bezierVertex(233, 310, 246, 283, 296, 260);
            bezierVertex(284, 265, 248, 283, 234, 309);
        endShape();
        
        noFill();
        beginShape();
            vertex(139, 126);
            bezierVertex(139, 126, 122, 186, 117, 205);
            bezierVertex(111, 224, 150, 215, 211, 230);
            bezierVertex(254, 242, 286, 257, 292, 260);
        endShape();

        fill(255, 255, 255);
        beginShape();
            vertex(292, 261);
            bezierVertex(292, 261, 311, 238, 295, 217);
            bezierVertex(286, 204, 262, 178, 238, 172);
            bezierVertex(227, 220, 232, 205, 225, 233);
        endShape(CLOSE);

        beginShape();
            vertex(238, 173);
            bezierVertex(238, 173, 241, 181, 244, 195);
        endShape();

        fill(245, 245, 245);
        beginShape();
            vertex(168, 285);
            bezierVertex(168, 285, 163, 278, 163, 271);
            bezierVertex(167, 245, 179, 234, 183, 227);
            bezierVertex(188, 206, 191, 193, 193, 186);
            bezierVertex(182, 173, 184, 167, 184, 157);
            bezierVertex(189, 140, 195, 139, 203, 136);
            bezierVertex(210, 135, 212, 139, 218, 138);
            bezierVertex(226, 139, 230, 143, 235, 149);
            bezierVertex(237, 154, 239, 160, 239, 163);
            bezierVertex(238, 167, 238, 171, 237, 173);
            bezierVertex(234, 179, 230, 186, 221, 190);
            bezierVertex(215, 211, 214, 218, 212, 226);
            bezierVertex(211, 229, 208, 232, 203, 241);
            bezierVertex(203, 241, 194, 256, 191, 262);
            bezierVertex(191, 268, 191, 272, 190, 275);
            bezierVertex(191, 283, 195, 290, 200, 295);
        endShape();

        beginShape();
            vertex(179, 289);
            bezierVertex(179, 289, 173, 276, 175, 267);
            bezierVertex(178, 254, 183, 245, 188, 235);
            bezierVertex(197, 226, 198, 212, 200, 202);
            bezierVertex(202, 195, 202, 189, 200, 188);
            bezierVertex(200, 188, 195, 189, 195, 202);
            bezierVertex(193, 212, 192, 220, 191, 226);
            bezierVertex(189, 229, 184, 233, 180, 240);
            bezierVertex(180, 240, 172, 254, 171, 261);
            bezierVertex(168, 272, 170, 280, 174, 288);
        endShape();
        
        beginShape();
            vertex(189, 290);
            bezierVertex(189, 290, 185, 287, 184, 280);
            bezierVertex(184, 261, 191, 253, 196, 245);
            bezierVertex(196, 245, 201, 237, 205, 230);
            bezierVertex(206, 226, 208, 216, 210, 205);
            bezierVertex(210, 205, 212, 198, 213, 193);
            bezierVertex(213, 193, 212, 188, 207, 191);
            bezierVertex(205, 198, 204, 207, 202, 217);
            bezierVertex(202, 222, 201, 229, 197, 233);
            bezierVertex(191, 245, 185, 249, 182, 256);
            bezierVertex(181, 266, 176, 281, 185, 290);
        endShape();
        
        beginShape();
            vertex(213, 142);
            bezierVertex(213, 142, 223, 144, 231, 155);
            bezierVertex(231, 155, 237, 164, 231, 172);
            bezierVertex(231, 172, 226, 182, 216, 184);
            bezierVertex(211, 186, 210, 186, 200, 182);
            bezierVertex(189, 178, 189, 162, 189, 154);
            bezierVertex(195, 146, 200, 144, 206, 142);
        endShape(CLOSE);

        beginShape();
            vertex(208, 148);
            bezierVertex(208, 148, 215, 146, 219, 150);
            bezierVertex(227, 157, 227, 161, 226, 167);
            bezierVertex(224, 177, 217, 181, 207, 180);
            bezierVertex(196, 175, 194, 166, 194, 162);
            bezierVertex(196, 154, 201, 151, 205, 149);
        endShape(CLOSE);

        fill(245, 245, 245);
        beginShape();
            vertex(244, 194);
            bezierVertex(244, 194, 259, 206, 283, 228);
            bezierVertex(283, 228, 293, 234, 282, 244);
            bezierVertex(280, 249, 271, 244, 258, 237);
            bezierVertex(231, 226, 237, 225, 237, 214);
            bezierVertex(238, 207, 239, 202, 242, 196);
        endShape(CLOSE);

        beginShape();
            vertex(225, 233);
            bezierVertex(225, 233, 233, 227, 236, 226);
        endShape();

        if(!blackprt){
            fill(54, 54, 54);
        }   
        else{
            fill(207, 207, 207);
        }
        beginShape();
            vertex(201, 154);
            bezierVertex(201, 154, 199, 162, 196, 169);
            bezierVertex(196, 169, 207, 171, 222, 174);
            bezierVertex(223, 168, 224, 162, 224, 159);
            bezierVertex(216, 157, 207, 155, 203, 154);
        endShape(CLOSE);
    popMatrix();
}
function LegoEyes(x, y, sx, sy, r, type){
    pushMatrix();
        translate(x, y);
        scale(sx, sy);  
        rotate(r);
        
        switch(type){
            case 1:
                fill(0,0,0);
                noStroke();
                ellipse(0,0,20,20);
                fill(255, 255, 255);
                ellipse(-4,-2,6,6);
            break;
        }
    popMatrix();
}
function LegoEyeBrow(x, y, sx, sy, r, type){
    pushMatrix();
        translate(x, y);
        scale(sx, sy);  
        rotate(r);
        
        switch(type){
            case 1:
                strokeWeight(2);
                stroke(69, 35, 10);
                noFill();
                arc(0,0,20,10,-147,0);
            break;
            case 2:
                strokeWeight(2);
                stroke(0, 0, 0);
                noFill();
                arc(0,0,20,10,-147,0);
            break;
        }
    popMatrix();
}
function LegoMouth(x, y, sx, sy, r, type){
    pushMatrix();
        translate(x, y);
        scale(sx, sy);  
        rotate(r);
        
        switch(type){
            case 2:
            translate(-84,-66);
            strokeWeight(2);
            noFill();
            stroke(0, 0, 0);
            fill(232, 232, 232);
            beginShape();
            vertex(48, 57);
            bezierVertex(101, 79, 117, 36, 122, 66);
            bezierVertex(112, 82, 58, 70, 48, 65);
            endShape();
            
            stroke(182, 90, 57);
            fill(182, 90, 57);
            // line(92, 87, 105, 84);
            // line(114, 78, 105, 84);
            // line(125, 39, 130, 44);
            break;
            case 1:
                strokeWeight(9);
                stroke(0, 0, 0);
                noFill();
                arc(0,0,75,42,-93,0);
            break;
        }
    popMatrix();
}
function legoHairStyle1(x, y, s, s1, r) {
    pushMatrix();
        translate(x, y);
        scale(s,s1);
        rotate(r);
        translate(-173,-108);
        
        beginShape();
            vertex(151, 105);
            bezierVertex(153, 189, 165, 114, 161, 122);
            bezierVertex(188, 134, 162, 109, 198, 115);
            bezierVertex(202, 80, 150, 100, 152, 105);
        endShape();
    
        fill(0,0,0,50);
        noStroke();
        beginShape();
            vertex(151, 105);
            bezierVertex(153, 109, 165, 95, 174, 104);
            bezierVertex(194, 103, 162, 94, 198, 113);
            bezierVertex(202, 80, 150, 100, 152, 105);
        endShape();
    popMatrix();
}
function legoHairStyle2(x, y, s, s1, r) {
    pushMatrix();
        translate(x, y);
        scale(s,s1);
        rotate(r);
        translate(-173,-108);
        
        beginShape();
            vertex(151, 105);
            bezierVertex(153, 160, 165, 117, 169, 129);
            bezierVertex(185, 144, 162, 109, 198, 115);
            bezierVertex(202, 80, 150, 100, 152, 105);
        endShape();
    popMatrix();
}
function GirlHair(x,y,sx,sy){
        
    pushMatrix();
        translate(x, y);
        scale(sx, sy);
        
        translate(-228,-206);
        noStroke();
        fill(99, 54, 33);
        beginShape();
            vertex(148, 132);
            bezierVertex(156, 90, 242, 93, 239, 166);
            bezierVertex(245, 163, 249, 180, 241, 178);
            bezierVertex(245, 192, 259, 201, 247, 229);
            bezierVertex(248, 245, 238, 241, 240, 236);
            bezierVertex(241, 245, 242, 245, 243, 250);
            bezierVertex(247, 252, 242, 257, 236, 253);
            bezierVertex(234, 262, 240, 264, 233, 268);
            bezierVertex(222, 269, 224, 261, 223, 263);
            bezierVertex(218, 265, 218, 254, 219, 252);
            bezierVertex(215, 253, 213, 254, 213, 230);
            bezierVertex(215, 219, 208, 225, 204, 206);
            bezierVertex(206, 184, 161, 206, 176, 155);
            bezierVertex(167, 148, 165, 151, 164, 131);
            bezierVertex(153, 130, 159, 137, 148, 135);
        endShape(CLOSE);
    popMatrix();
}


/**********************************************/
//BLOCK EXPLOSIONS//
/**********************************************/
function ExplosionManager() {
    this.pieces = [];
    this.images = [];
}
ExplosionManager.prototype.setup = function() {
    background(255, 0, 0);
    image(images.explodableBlock2, 0, 0);
    for(var x = 0; x < 4; x++) {
        for(var y = 0; y < 6; y++) {
            this.images.push(
                get(80 / 4 * x,
                    80 / 6 * y,
                    80 / 4,
                    80 / 6)
            );
        }
    }
};
ExplosionManager.prototype.add = function(block) {
    for(var x = 0; x < 4; x++) {
        for(var y = 0; y < 6; y++) {
            this.pieces.push({
                x: block.x + block.w / 4 * x,
                y: block.y + block.h / 6 * y,
                w: block.w / 4,
                h: block.h / 6,
                vx: random(-6, 6),
                vy: random(-20, -15),
                gravity: 0.8,
                angle: 0,
                rot: random(-15, 15),
                color: block.color,
            });
        }
    }
};
ExplosionManager.prototype.draw = function() {
    noStroke();
    for(var i = this.pieces.length - 1; i >= 0; i--) {
        var piece = this.pieces[i];

        pushMatrix();
            translate((piece.x + piece.w / 2), (piece.y + piece.h / 2));
            rotate(piece.angle);

            image(this.images[i], -piece.w / 2, -piece.h / 2, piece.w, piece.h);
    
            piece.x+= piece.vx;
            piece.vy+= piece.gravity;
            piece.y+= piece.vy;
            piece.angle+= piece.rot;
        popMatrix();
        
        if(piece.y - piece.h > height * 2) {
            this.pieces.splice(i, 1);
        }
    }
};
var explosionManager = ExplosionManager.new();


/**********************************************/
//IMAGE LOADER//
/**********************************************/
function ImageLoader(s) {
    this.imageIndex = 0;
    this.loaded = false;
    this.scene = s;
    this.init();
}
ImageLoader.prototype.init = function() {
    //images to be loaded
    images = {
        backRight: function() {
            background(0, 0, 0, 0);
            
            mainBackground();
            filter(BLUR,1);
            return get(0, 0, width, height);
        },
        backLeft: function() {
            background(0, 0, 0, 0);

            mainBackground("red");
            filter(BLUR,1);
            return get(0, 0, width, height);
        },
        TechBlock: function() {
            background(0, 0, 0, 0);

            tekBlock(0,0,0.266,0.262);
            return get(0, 0, 80,80);
        },
        SandBlock: function() {
            background(0, 0, 0, 0);

            sandBlock(0,0,0.266,0.262);
            return get(0, 0, 80,80);
        },
        HelmetBlack: function() {
            background(0, 0, 0, 0);
            
            StormTrooper(200,200,1,0,true);
            filter(INVERT);
            return get(0, 0, 400,400);
        },
        probe: function() {
            background(0, 0, 0, 0);
            
            // probe(95, 239, 0.5, 0, color(59, 59, 59), color(59, 59, 59), color(59, 59, 59));
            // probe(95, 239, 0.5, 0, color(0, 0, 0), color(33, 34, 34), color(0, 0, 0));
            probe(95, 239, 0.5, 0, color((33, 34, 34)), color(33, 34, 34), color(0, 0, 0));
            
            return get(125, 225, 130, 230);
        },
        minikit: function() {
            background(0, 0, 0, 0);
            
            minikit();
            
            return get(80, 120, 135, 165);
        },
        box: function() {
            background(0, 0, 0, 0);
            
            crateProp(110, 100, 0.5);
            
            return get(132, 136, 128, 128);
        },
        explodableBlock0: function() {
            background(0, 0, 0, 0);
            
            var block = {
                w: 80,
                h: 120,
                n: 0
            };
            
            pushMatrix();
                scale(2);
                
                noStroke();
                for(var i = 0; i < block.w; i++) {
                    block.n+= 0.05;
                    fill(170 + noise(block.n) * 40);
                    rect(i, 0, 1, block.h);
                }
                
                fill(50, 150);
                rect(0, block.h * 0.1, block.w, block.h * 0.05);
                fill(250, 150);
                rect(0, block.h * 0.12, block.w, block.h * 0.04);
                rect(0, block.h * 0.00, block.w, block.h * 0.02);
                
                fill(50, 150);
                rect(0, block.h * 0.92, block.w, block.h * 0.05);
                fill(250, 150);
                rect(0, block.h * 0.93, block.w, block.h * 0.04);
            popMatrix();
            
            return get(0, 0, 160, 240);
        },
        explodableBlock1: function() {
            background(0, 0, 0, 0);
            
            var block = {
                w: 80,
                h: 120,
                n: 0
            };
            
            pushMatrix();
                scale(2);
                
                noStroke();
                for(var i = 0; i < block.w; i++) {
                    block.n+= 0.05;
                    fill(170 + noise(block.n) * 40);
                    rect(i, 0, 1, block.h);
                }
                
                fill(50, 150);
                rect(0, block.h * 0.1, block.w, block.h * 0.05);
                fill(250, 150);
                rect(0, block.h * 0.12, block.w, block.h * 0.04);
                rect(0, block.h * 0.00, block.w, block.h * 0.02);
                
                fill(50, 150);
                rect(0, block.h * 0.92, block.w, block.h * 0.05);
                fill(250, 150);
                rect(0, block.h * 0.93, block.w, block.h * 0.04);
                
                //small damage
                stroke(138, 136, 138, 150);
                strokeWeight(2);
                line(0, 30, 30, 50);
                line(30, 50, 15, 70);
                line(15, 70, 25, 110);
                line(30, 50, 80, 40);
                line(30, 50, 80, 100);
                strokeWeight(1);
            popMatrix();
            
            return get(0, 0, 160, 240);
        },
        explodableBlock2: function() {
            background(0, 0, 0, 0);
            
            var block = {
                w: 80,
                h: 120,
                n: 0
            };
            
            pushMatrix();
                scale(2);
                
                noStroke();
                for(var i = 0; i < block.w; i++) {
                    block.n+= 0.05;
                    fill(170 + noise(block.n) * 40);
                    rect(i, 0, 1, block.h);
                }
                
                fill(50, 150);
                rect(0, block.h * 0.1, block.w, block.h * 0.05);
                fill(250, 150);
                rect(0, block.h * 0.12, block.w, block.h * 0.04);
                rect(0, block.h * 0.00, block.w, block.h * 0.02);
                
                fill(50, 150);
                rect(0, block.h * 0.92, block.w, block.h * 0.05);
                fill(250, 150);
                rect(0, block.h * 0.93, block.w, block.h * 0.04);
                
                //small damage
                stroke(138, 136, 138, 150);
                strokeWeight(2);
                line(0, 30, 30, 50);
                line(30, 50, 15, 70);
                line(15, 70, 25, 110);
                line(30, 50, 80, 40);
                line(30, 50, 80, 100);
                //additional damage
                line(30, 50, 40, 20);
                line(55, 75, 80, 60);
                line(65, 85, 55, 110);
                line(45, 65, 20, 85);
                line(22, 100, 0, 90);
                line(15, 70, 0, 70);
                strokeWeight(1);
            popMatrix();
            
            return get(0, 0, 160, 240);
        },
        Bck2: function() {
            background2();
            filter(BLUR,2);
            return get(0, 0, width, height);
        },
        Bck3: function() {
            background3();
            filter(BLUR,2);
            return get(0, 0, width, height);
        },
    };
};
ImageLoader.prototype.load = function() {
    //loads the images before the game starts
    var obj = Object.keys(images);
    images[obj[this.imageIndex]] = images[obj[this.imageIndex]]();
    this.imageIndex++;


    if(this.imageIndex < obj.length){
        this.loaded = false;
    }
    else {
        explosionManager.setup();
        
        this.loaded = true;
        scene = this.scene;
    }

    background(56, 56, 56);
    pushStyle();
        fill(0, 0, 0);
        textAlign(CENTER, CENTER);
        textSize(40);
        text((this.imageIndex / Object.keys(images).length * 100).toFixed(0) + "%", width/2, height/2);
        noFill();
        stroke(65, 124, 219);
        strokeCap(SQUARE);
        strokeWeight(20);
        arc(width/2, height/2, height/2, height/2, 0, map(this.imageIndex / obj.length, 0, 1, 0, 360));
        stroke(90, 176, 81);
        arc(width/2, height/2, height * 0.4, height * 0.4, 0, map(this.imageIndex / obj.length, 0, 1, 0, 360));
        strokeWeight(1);
    popStyle();
};

var imageLoader = ImageLoader.new("play");


/**********************************************/
//LEGOS THAT GET BUILT//
/**********************************************/
function BouncyLego(x, y, offx, offy, piece, ID, w, h, colors){
    this.piece = piece;
    this.ID = ID;
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.colors = colors;
    this.offx = offx;
    this.offy = offy;
    this.bounceTimer = 0;
    this.bounceEffect = 0;
    this.transport = false;
    this.transported = false;
    this.die = false;
}
BouncyLego.prototype.draw = function(){
    if(dist(this.offx, this.offy, this.x, this.y) > 1 ){
        this.bounceTimer-= 0.02;
        this.fade = 100;
    }
    else if(!this.transported){
        this.transported = true;
        this.fade = 421;
        if(sound) {
            playSound(LegoSound);
        }
    }
    
    if(this.transport){
        this.offx = lerp(this.offx, this.x, 0.5);
        this.offy = lerp(this.offy, this.y, 0.5);
    }

    if(this.bounceTimer <= 0){
        this.bounceEffect = random(5,14);
        this.bounceTimer = random(1,3);
    }
    else{
        this.bounceEffect = lerp(this.bounceEffect,0,0.2);
    }
    
    rectMode(CORNER);
    
    pushMatrix();
        translate(this.offx, this.offy - this.bounceEffect);
        Genlego(0, 0, this.w, this.h, this.colors,112);
    popMatrix();
};


/**********************************************/
//PORTAL//
/**********************************************/
function Portal(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.angle = 0;
    this.active = false;
    this.colors = {
        active: color(153, 240, 165, 200),
        inactive: color(143, 143, 143, 200)
    };
}
Portal.prototype.draw = function() {
    pushMatrix();
        translate(this.x + this.w / 2, this.y + this.h / 2);
        rotate(this.angle++);
        
        pushStyle();
            noFill();
            stroke(this.active ? this.colors.active : this.colors.inactive);
            strokeWeight(5);
            ellipse(0, 0, this.w * 0.2, this.h * 0.3);
            rotate(this.angle++);
            ellipse(0, 0, this.w * 0.4, this.h * 0.6);
            rotate(this.angle++);
            ellipse(0, 0, this.w * 0.7, this.h * 0.8);
            rotate(this.angle--);
            ellipse(0, 0, this.w * 0.8, this.h);
            ellipse(0, 0, this.w, this.h * 0.8);
        popStyle();
    popMatrix();
};


/**********************************************/
//PARTICLES//
/**********************************************/
var ps = [];

function p_s(x, y, s, t, xvel, yvel, g, ss, fs, rs, c, f, ex, col, glow, visible,legoHeig) {
    this.x = x; //X position
    this.y = y; //Y position
    this.r = 0; //Rotation
    this.s = s; //Size
    this.ps = 0; //Size
    this.t = t; //Type [r,e] rect and ellipse

    this.xvel = xvel; //X velocity
    this.yvel = yvel; //Y velocity
    this.g = g; //Gravity

    this.ss = ss; //Shrink Speed;
    this.fs = fs; //Fade Speed;
    this.rs = rs; //Rotation speed

    this.c = c; //Color;
    this.f = f; //beginning opacity;
    this.pf = 0; //beginning opacity;
    this.ex = ex; //Explode type {0 = nothing 1 = all directions 2 = up 2 = down 4 = left}

    this.col = col; //Are you allowed to collide and bounce off objects boolean
    this.glow = glow; //If you glow or not
    this.visible = visible; //If you are visible above land or not
    
    this.legoHeig = legoHeig;
}
p_s.prototype.looks = function() {
    rectMode(CENTER);
    pushMatrix();
    translate(this.x, this.y); //X and Y positions
    rotate(this.r); //Rotation


    noStroke();
    fill(this.c, this.pf); //COlor and fade

    switch (this.t) {
        //If the type is a rectange
        case "r":
            //If its glowy have a glowy rectangle
            if(this.glow){
            for (var i = 0; i < 4; i++) {
                fill(this.c, this.pf / 14);
                rect(0, 0, this.ps + i * 3, this.ps + i * 3, 6);
            }
            }

            //Non glowy rectangle
            fill(this.c, this.pf);
            rect(0, 0, this.ps, this.ps);

            break;
            //If the type is ellipse
        case "e":
            //If its glowy do a glowy rectangle for some odd reason lol
            if(this.glow){
            for (var i = 0; i < 10; i++) {
                fill(this.c, this.pf / 20);
                rect(0, 0, this.ps + i * 2, this.ps + i * 2, 6);
            }
            }
            ellipse(0, 0, this.ps, this.ps); //Non glowy ellipse
            break;
        case "l":
            Genlego(0,0,this.legoHeig,this.ps,color(this.c),this.pf);
        break;
    }


    popMatrix();

    rectMode(CORNER); //Resetting rectMode back to corner

};
p_s.prototype.update = function() {

    this.x += this.xvel; //X and Y moving with the velocitys
    this.y += this.yvel;

    this.yvel += this.g; //Affecting the Y velocity with gravity

    this.s -= this.ss; //Shrinking the size 
    this.f -= this.fs; //Fading the fade
    this.r += this.rs; //Rotating the rotation

    this.ps = lerp(this.ps, this.s, 0.5); //Lerping the previous Size to the actual Size

    if (this.ex !== "dust") {
        this.pf = this.f; //Lerping the previous Size to the actual Size
    } else {
        this.pf = lerp(this.pf, this.f, 0.05); //Lerping the previous Size to the actual Size
    }

    if (this.ex === "fallfast") {
        if (this.yvel > 0) {
            this.s -= 0.3;
        }
    }

    //Tbh, i forget why i did this, but if the yvelocity is close to 0 and the size is less than 5 then set the yvelocity to 0
    if (this.yvel < 1 && this.yvel > -1 && this.s < 5) {
        //    this.yvel = 0;
    }

    if (this.f === -20) {
        for (var i = 0; i < 15; i++) {
            ps.push(p_s.new(this.x, this.y, random(5, this.s), "e", random(-5, 5), random(-1, -5), 0.2, 0.4, 0, 0, color(0, 0, 0), 255, "", true, false, true));
        }
    }

};
p_s.prototype.run = function() {
    this.looks(); //Running Everything
    this.update();
};


/**********************************************/
//BLOCKS//
/**********************************************/
function Block(x, y, w, h, blockColor, blockType,sandy) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.color = blockColor;
    this.type = blockType;
    this.sandStone = sandy;
}
Block.prototype.draw = function() {
    switch(this.type) {
        case "b":
            rectMode(CORNER);
            noStroke();
            fill(this.color);
            rect(this.x, this.y, this.w, this.h);
            if(!this.sandStone){
                image(images.TechBlock,this.x, this.y);
            }
            else{
               image(images.SandBlock,this.x, this.y); 
            }
            break;
        case "lego":
            rectMode(CORNER);
            noStroke();
            fill(this.color);
            Genlego(this.x, this.y, this.w, this.h, this.color);
            rect(this.x, this.y, this.w, this.h);
            break;
        case "e": //explodable block
            noStroke();
            fill(this.color);
            rect(this.x, this.y, this.w, this.h);
            break;
        case "f": //block can be destroyed by force
            image(images.TechBlock,this.x, this.y);
            break;
        case "x":
            //some other type of block
            break;
    }
};

function SwitchBlock(x, y, w, h, blockColor, blockType, index,sandy) {
    Block.call(this, x, y, w, h, blockColor, blockType,sandy);
    this.on = false;
    this.index = index;
}
SwitchBlock.prototype = Object.create(Block.prototype);
SwitchBlock.prototype.draw = function() {
    if(!this.sandStone){
        image(images.TechBlock, this.x, this.y);
    }
    else{
       image(images.SandBlock,this.x, this.y); 
    }
    
    if(this.on) {
        fill(118, 250, 120, 200);
    }
    else {
        fill(247, 114, 107, 200);
    }
    noStroke();
    quad(   this.x + this.w * 0.1, this.y,
            this.x + this.w * 0.9, this.y,
            this.x + this.w * 0.8, this.y + this.h * 0.1,
            this.x + this.w * 0.2, this.y + this.h * 0.1);
};

function JediBlock(x, y, w, h, blockColor, blockType) {
    Block.call(this, x, y, w, h, blockColor, blockType);
    this.particles = [];
    this.setup();
}
JediBlock.prototype = Object.create(Block.prototype);
JediBlock.prototype.setup = function() {
    for(var i = 0; i < 30; i++) {
        this.particles.push({
            x: random(this.x, this.x + this.w),
            y: random(this.y, this.y + this.h),
            diameter: random(5, 15),
            color: random(150, 200),
            opacity: random(50, 100),
            vx: random(-10, 10),
            vy: random(-10, 10),
            timer: 0,
            speed: random(3, 7),
            offset: random(360) | 0,
            dx: 0,
            dy: 0
        });
    }
};
JediBlock.prototype.draw = function() {
    noStroke();
    for(var i = this.particles.length - 1; i >= 0; i--) {
        var particle = this.particles[i];
        
        particle.timer+= particle.speed;
        particle.dx = cos(particle.timer + particle.offset) * particle.vx;
        particle.dy = sin(particle.timer + particle.offset) * particle.vy;
        
        fill(particle.color, color.opacity);
        ellipse(particle.x + particle.dx, particle.y + particle.dy, particle.diameter, particle.diameter);
    }
};

function MoveableBlock(x, y, w, h, blockColor, blockType) {
    Block.call(this, x, y, w, h, blockColor, blockType);
    this.px = this.x;
    this.py = this.y;
    this.vx = 2;
    this.vy = 0;
    this.gravity = 1.5;
}
MoveableBlock.prototype = Object.create(Block.prototype);
MoveableBlock.prototype.move = function(dir) {
    this.px = this.x;
    
    this.x+= this.vx * dir;

    for(var j = 0; j < blocks.length; j++) {
        var block = blocks[j];
        
        if(block === this) {
            continue;
        }
        
        if(!(block instanceof JediBlock) && collisionManager.rectRect(block, this)) {
            if(this.px + this.w <= block.x){
                this.x = block.x - this.w;
            }
            else if(this.px >= block.x + block.w){
                this.x = block.x + block.w;
            }
        }
        
        if(block instanceof SwitchBlock && !block.on) {
            var b = {
                x: block.x,
                y: block.y - 10,
                w: block.w,
                h: block.h + 10
            };
            
            if(collisionManager.rectRect(b, this)) {
                block.on = true;
            }
        }
    }
};
MoveableBlock.prototype.fall = function() {
    this.py = this.y;
    
    this.vy+= this.gravity;
    this.y+= this.vy;
    
    for(var j = 0; j < blocks.length; j++) {
        var block = blocks[j];
        
        if(block === this) {
            continue;
        }
        
        if(collisionManager.rectRect(block, this)) {
            if(this.py + this.h <= block.y){
                this.y = block.y - this.h;
                this.vy = 0;
            }    
            else if(this.py >= block.y + block.h) {
                this.y = block.y + block.h;
                this.vy = 0;
            }
        }
        
        if(block instanceof SwitchBlock && !block.on) {
            var b = {
                x: block.x,
                y: block.y - 10,
                w: block.w,
                h: block.h + 10
            };
            
            if(collisionManager.rectRect(b, this)) {
                block.on = true;
            }
        }
    }
};
MoveableBlock.prototype.draw = function() {
    image(images.box, this.x, this.y, this.w, this.h);
};

function SlidingBlock(x, y, w, h, blockColor, blockType,sandy) {
    Block.call(this, x, y, w, h, blockColor, blockType,sandy);
    this.switch = undefined;
    this.vy = 5;
}
SlidingBlock.prototype = Object.create(Block.prototype);
SlidingBlock.prototype.move = function(dir) {
    if(this.switch.on) {
        this.h = constrain(this.h - this.vy, 1, Infinity);
    }
};
SlidingBlock.prototype.draw = function() {
    if(!this.sandStone){
        image(images.TechBlock, this.x, this.y, this.w, this.h);
    }
    else{
       image(images.SandBlock,this.x, this.y, this.w, this.h); 
    }
    
};

function FloorBlock(x, y, w, h, blockColor, blockType,sandy) {
    Block.call(this, x, y, w, h, blockColor, blockType,sandy);
    this.switch = undefined;
    this.vx = 5;
}
FloorBlock.prototype = Object.create(Block.prototype);
FloorBlock.prototype.move = function(dir) {
    if(this.switch.on) {
        this.w = constrain(this.w - this.vx, 1, Infinity);
    }
};
FloorBlock.prototype.draw = function() {
    if(!this.sandStone){
        image(images.TechBlock, this.x, this.y, this.w, this.h);
    }
    else{
       image(images.SandBlock,this.x, this.y, this.w, this.h); 
    }
};

function ExplodableBlock(x, y, w, h, blockColor, blockType) {
    Block.call(this, x, y, w, h, blockColor, blockType);
    //0 = undamaged, 1 = damaged, 2 = seriously damaged, 3 = exploded
    this.state = 0; 
}
ExplodableBlock.prototype = Object.create(Block.prototype);
ExplodableBlock.prototype.draw = function() {
    switch(this.state) {
        case 0: //undamaged block
            image(images.explodableBlock0, this.x, this.y, this.w, this.h);
            break;
        case 1: //dammage block
            image(images.explodableBlock1, this.x, this.y, this.w, this.h);
            break;
        case 2: //seriously dammage block
            image(images.explodableBlock2, this.x, this.y, this.w, this.h);
            break;
    }
};
ExplodableBlock.prototype.hit = function() {
    if(this.state < 3) {
        this.state++;
        if(this.state === 3) { //destroyed
            //add exploded bits of the block
            //explosionManager.add(this);
            P1.screens = 12;
            P2.screens = 12;
            if(sound){
                playSound(BoxDie);
            }
            for(var i = 0; i < 20;i++){
        ps.push(p_s.new(this.x+this.w/2,this.y+this.h/2,15,"l",random(-7,7),random(-6,3),0.6,0,0,random(-4,4),color(201, 201, 201),255,false,false,false,false,40));
    }
            //remove the block from the blocks array
            blocks.splice(blocks.indexOf(this), 1);
        }
    }
};


/**********************************************/
//LAZER BEAMS//
/**********************************************/
function LazerBeam(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.active = true;
    this.anim = {
        timer: 0,
        on: 240,
        off: 120
    };
}
LazerBeam.prototype.draw = function() {
    rectMode(CORNER);
    noStroke();
    //lazer
    if(this.active && random() < 0.90) {
        fill(250, 70, 109, 100);
        rect(this.x, this.y, this.w, this.h);
        rect(this.x + this.w * 0.25, this.y, this.w * 0.15, this.h);
        rect(this.x + this.w * 0.65, this.y, this.w * 0.15, this.h);
        
        ps.push(p_s.new(this.x+random(0,this.w),this.y+random(0,this.h),random(1,15),"r",random(-4,4),random(-3,3),0,0.8,0,2,color(237, 33, 33),255,false,false,false,false));
    }
    fill(0);
    //top and bottom
    rect(this.x - this.w * 0.4, this.y, this.w * 1.8, this.h * 0.1);
    rect(this.x - this.w * 0.4, this.y + this.h * 0.9, this.w * 1.8, this.h * 0.1);
};
LazerBeam.prototype.update = function() {
    if(this.active) {
        if(this.anim.timer++ === this.anim.on) {
            this.anim.timer = 0;
            this.active = false;
        }
        
        //check if player collision
        if(collisionManager.rectRect(P1, this)) {
            P1.health = 0;
        }
        if(!singlePlayer && collisionManager.rectRect(P2, this)) {
            P2.health = 0;
        }
        
        //check if enemy collision
        // for(var i = enemies.length - 1; i >= 0; i--) {
        //     var enemy = enemies[i];
            
        //     if(collisionManager.rectRect(enemy, this)) {
        //         enemy.health = 0;
        //     }
        // }
    }
    else {
        if(this.anim.timer++ === this.anim.off) {
            this.anim.timer = 0;
            this.active = true;
        }
    }
};
LazerBeam.prototype.run = function() {
    this.update();
    this.draw();
};


/**********************************************/
//FLYING DROIDS//
/**********************************************/
function Droid(x, y, w, h, droidColor, droidType) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.vx = random(1, 2) * (random() < 0.5 ? 1 : -1);
    this.color = droidColor;
    this.type = droidType;
}
Droid.prototype.draw = function() {
    noStroke();
    fill(this.color);
    rect(this.x, this.y, this.w, this.h);
};

function FlyingDroid(x, y, w, h, droidColor, droidType) {
    Droid.call(this, x, y, w, h, droidColor, droidType);
    this.base = {
        x: this.x,
        y: this.y
    };
    this.timer = random(360) | 0;
}
FlyingDroid.prototype = Object.create(Droid.prototype);
FlyingDroid.prototype.move = function() {
    this.timer++;
    this.x = this.base.x + sin(this.timer * 2) * 50;
    this.y = this.base.y + cos(this.timer * 1) * 30;
};
FlyingDroid.prototype.Dieit = function() {
    if(sound) {
        playSound(DroneDie);
    }
    P1.screens = 10;
    P2.screens = 10;
    for(var i = 0; i < 20;i++){
        ps.push(p_s.new(this.x+random(0,this.w),this.y+random(0,this.h/3),15,"l",random(-7,7),random(-6,3),0.6,0,0,random(-4,4),color(33, 33, 33),255,false,false,false,false,40));
    }
};

FlyingDroid.prototype.draw = function() {
    image(images.probe, this.x, this.y, this.w, this.h);
};
FlyingDroid.prototype.run = function() {
    this.move();
    this.draw();
};


/**********************************************/
//MINIKITS//
/**********************************************/
function MiniKit(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.base = {
        x: this.x,
        y: this.y
    };
    this.timer = random(360) | 0;
    
    this.die = false;
}
MiniKit.prototype.DieIt = function() {
    if(!this.die){
        if(sound){
            playSound(CollectMinikit);
        }
        for(var i = 0; i < 20;i++){
        ps.push(p_s.new(this.x+this.w/2,this.y+this.h/2,15,"l",random(-7,7),random(-6,3),0.6,0,0,random(-4,4),color(201, 201, 201),255,false,false,false,false,40));
    }
        for(var i = 0; i < 20;i++){
            ps.push(p_s.new(this.x+this.w/2,this.y+this.h/2,15,"r",random(-7,7),random(-6,6),0,1,0,random(-4,4),color(255, 196, 59),255,false,false,false,false,40));
        }
        this.die = true;
    }
};
MiniKit.prototype.draw = function() {
    image(images.minikit, this.x, this.y, this.w, this.h);
};
MiniKit.prototype.run = function() {
    this.draw();
};


/**********************************************/
//SWITCH BUTTON//
/**********************************************/
function SwitchButton(x, y, w, h, buttonType) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.type = buttonType;
    this.on = false;
}
SwitchButton.prototype.update = function() {
    
};
SwitchButton.prototype.draw = function() {
    noStroke();
    if(this.on) {
        fill(118, 250, 120);
    }
    else {
        fill(247, 114, 107);
    }
    
    rect(this.x, this.y, this.w, this.h);
};
SwitchButton.prototype.run = function() {
    this.update();
    this.draw();
};


/**********************************************/
//CAMERA//
/**********************************************/
function Cam(){
    this.x = 0; //Cam positions 
    this.y = 0;
    this.s = 1; //Scaling 
    this.camSpeed = 0.2; //
    this.img = null; //Null basically means nothing. your setting the image to nothing. 
}
Cam.prototype.follow = function(player){
    //Lerping the cam to the negative players X + the width divided by 2 - the players width
    this.x = lerp(this.x,-player.x + width / 2 - player.w / 2, this.camSpeed) | 0;
    
    //Same thing here, but with Y
    this.y = lerp(this.y,-player.y+height/2 - player.h/2,this.camSpeed) | 0; 
    
    //translating to the defined  X and Y positions
    translate(this.x,this.y); 

    //translating to the players x and y positions
    translate(player.x, player.y); 
    
    //Scaling of the camera 
    //this scale vv is basically saying: hey, im the one translating and controlling the scale.
    scale(1);
    
    //Translating to the negative. This allows the player camera to scale evenly and nicely
    translate(-player.x, -player.y);
};
Cam.prototype.get = function(player1, player2){
    this.img = get(width / 4, 0, width / 2, height); //Grabbing an image of the camera 
};
Cam.prototype.display = function(x, y, player1, player2){
    image(this.img, x, y, width / 2, height); //Drawing the image of the camera 
};  

var cam1 = Cam.new(); //Creating 2 new cameras 
var cam2 = Cam.new();


/**********************************************/
//KEY AND MOUSE//
/**********************************************/
mouseClicked = function() {
    //Making the Clicking true. (clicking will turn false because in draw function, click is set to false)
    clicked = true; 
};
keyPressed = function() {
    //Making whatever key you have pressed equal to true
    keys[keyCode] = keys[key] = true;
};
keyReleased = function() {
    
    if(keys[40]){
        ButtonOver++;
    }
    if(keys[38]){
        ButtonOver--;
    }
    //Making whatever key you have released equal to false
    keys[keyCode] = keys[key] = false;
};


/**********************************************/
//LEGO CHARACTER RIG//
/**********************************************/
function CharRig(character_type){
    this.showit  = false;
    this.x = 0; //Overall x position
    this.y = 0; //Overall Y position
    this.r = 0;//Overall rotation. 
    
    this.character_type = character_type;
    
    //Colors (are changed when characters are switched)
    this.headColor  = color(255, 214, 168);
    this.chestColor = color(74, 38, 4);
    this.TorsoColor = color(41, 21, 0);
    this.armRColor = color(61, 30, 1);
    this.armLColor = color(84, 43, 2);
    this.handColor = color(255, 213, 171);
    this.legLColor = color(23, 22, 23);
    this.legRColor = color(28, 28, 28);
    
    this.showRig = false;
}
CharRig.prototype.head = function(x, y, r,types){
    rectMode(CENTER);
    pushMatrix();
        translate(x,y);
        rotate(r); 
        
        translate(0,-30); //Offset to change rotation center
        
        stroke(0,0,0);
        strokeWeight(1);
        fill(this.headColor);
        rect(0,-10,30,50); //Top part of head
        rect(0,10,35,50); //bottom part of head
        rect(0,0,55,50,10); //head
        
        //Cosmetics and color changes 
        switch(types){
            case "hans_solo":
                this.headColor  = color(255, 209, 163);
                LegoEyes(-17,0,0.5,0.5,22,1);
                LegoEyeBrow(-15,-7,0.6,0.6,-9,1);
                fill(71, 32, 7);
                legoHairStyle1(3,-24,-1.5,1.4);
                LegoMouth(-18,11,0.2,-0.3,-10,1);
            break;
            case "storm_trooper":
                this.headColor  = color(255, 255, 255);
                StormTrooper(0,-3,-0.32,0.32,-10);
            break;
            case "storm_t_b":
                image(images.HelmetBlack,-200,-200);
            break;
            case "luke":
                this.headColor  = color(255, 209, 163);
                LegoEyes(-17,0,0.5,0.5,22,1);
                stroke(176, 152, 88);
                fill(227, 196, 145);
                legoHairStyle2(3,-24,-1.5,1.4);
                LegoMouth(-18,11,0.2,-0.2,-16,1);   
                
            break;
            
            case "leiaeaia":
                this.headColor  = color(242, 203, 164);
                LegoEyes(-17,0,0.5,0.5,-47,1);
                stroke(255, 255, 255);
                fill(227, 196, 145);
               // GirlHair(42,66,0.9,1.1);
               LegoMouth(-16,-6,0.4,0.2,-16,1);   
               LegoMouth(-19,7,0.1,-0.4,-16,1);   
               GirlHair(41,44,0.9,0.9);
                
                
            break;
        }
        
    popMatrix();  
    
    if(this.showRig){
        stroke(0,0,0);
        ellipse(x,y,10,10);
    }
};
CharRig.prototype.body = function(x, y, r, headX, headY, headR, armLR, armRR, legLR, legRR){
    rectMode(CENTER);
    pushMatrix();
        translate(x,y);
        strokeWeight(1);
        rotate(r);
        translate(0,-48);
        this.arm2(2,-20,armLR,this.character_type); //the back part of the arm 
    popMatrix();

    //The head and arms are attached to the bodies rotation and location 
    pushMatrix();
        translate(x,y);
        strokeWeight(1);
        this.legR(0,67-48,legLR,this.legLColor,this.character_type); //Back leg 
        
        rotate(r);
        translate(0,-48);

        fill(this.chestColor);
        stroke(0,0,0);
        rect(-2,0,43,80); //Chest 

        switch(this.character_type){
            case "hans_solo":
                this.chestColor = color(31, 28, 89);
                
            break;
            case "luke":
                this.chestColor = color(242, 242, 242);
                this.TorsoColor = color(222, 205, 165); 
            break;
            
            case "leiaeaia":
                this.chestColor = color(255, 238, 209);
                this.TorsoColor = color(255, 243, 214); 
            break;
            case "storm_trooper":
                this.chestColor = color(255, 255, 255);
                this.TorsoColor = color(0, 0, 0); 
                fill(212, 212, 212);
                noStroke();
                rect(0,3,37,5);
                for(var i = -1; i < 3; i++){
                    rect(-i*10+3,27,7,20);
                    rect(-i*10+3,-27,7,20);
                }
            break;
        } 

        this.head(headX,headY,headR,this.character_type); //Drawing the head
        
    popMatrix();    
   
    pushMatrix();
        translate(x,y);
        rotate(r);
        translate(0,-48);
        fill(this.TorsoColor);
        stroke(0,0,0);        
        rect(-2,47,43,15);
    popMatrix();

    pushMatrix();
        translate(x,y);
        this.leg(0,67-48,legRR,this.legRColor,this.character_type);
        rotate(r);
        translate(0,-48);
        
        this.arm(2,-20,armRR,this.character_type);      
    popMatrix(); 

 
    
    
    
    if(this.showRig){
        stroke(0,0,0);
        ellipse(x,y,10,10);
    }
};
CharRig.prototype.leg = function(x, y, r, thecolor,types){
    rectMode(CENTER);
    pushMatrix();
        translate(x,y);
        rotate(r);
        translate(2,34);
        fill(thecolor);
        stroke(0,0,0);
        strokeWeight(1);
        rect(0,0,35,65);
        rect(-11,23,35,20);
        ellipse(-3,-34,43,43);
        noStroke();
        rect(1,0,34,65);
        switch(types){
            case "hans_solo":
            break;
            case "luke":
                if(!this.showit){
                        LightSaber(0,-21,1,1,180-r/2,0,color(8, 130, 14),true);
                }
                break;
            case "storm_trooper":
                fill(0,0,0);
                rect(10,-6,4,30,10);
                rect(-7,-6,4,30,10);
                if(!this.showit){
                    LazerBlaster(-30,20,0.8,-120);
                }
                break;
        } 
        
    popMatrix();    

    if(this.showRig){
        stroke(0,0,0);
        ellipse(x,y,10,10);
    }
};
CharRig.prototype.legR = function(x, y, r, thecolor,types){
    rectMode(CENTER);
    pushMatrix();
        translate(x,y);
        rotate(r);
        translate(2,34);
        fill(thecolor);
        stroke(0,0,0);
        rect(0,0,35,65);
        rect(-11,23,35,20);
        ellipse(-3,-34,43,43);
        noStroke();
        rect(1,0,34,65);
        switch(types){
            case "hans_solo":
              this.legLColor = color(51, 25, 6);
               this.legRColor = color(64, 32, 9);
            break;
            case "luke":
                this.legLColor = color(212, 189, 127);
                this.legRColor = color(232, 211, 153);

            break;
            case "leiaeaia":
                this.legLColor = color(237, 223, 194);
                this.legRColor = color(247, 235, 212);

            break;
            case "storm_trooper":
                this.legLColor = color(194, 194, 194);
                this.legRColor = color(255, 255, 255); 
            break;
        } 
    popMatrix();    

    if(this.showRig){
        stroke(0,0,0);
        ellipse(x,y,10,10);
    }
};
CharRig.prototype.arm = function(x, y, r,types){
    rectMode(CENTER);
    pushMatrix();
        translate(x,y);
        rotate(r+10);
        translate(9,17);
        fill(this.armLColor);
        stroke(0,0,0);
        strokeWeight(1);
        
        quad(2,35,-20,27,-13,4,17,3);
        ellipse(0,0,33,33);
        ellipse(-8,-14,33,33);

        pushMatrix();
            translate(9,0);
            rotate(16);
            fill(this.handColor);
            rect(-9,36,13,20,3);
            
            pushMatrix();
                rotate(-5);
                translate(-208,-176);
                
                beginShape();
                    vertex(186, 219);
                    bezierVertex(186, 219, 177, 229, 182, 235);
                    bezierVertex(184, 236, 195, 233, 189, 221);
                endShape(CLOSE);
                
                beginShape();
                    vertex(189, 218);
                    bezierVertex(198, 223, 201, 224, 204, 221);
                    bezierVertex(204, 221, 213, 231, 196, 244);
                    bezierVertex(190, 242, 186, 242, 183, 241);
                    bezierVertex(183, 241, 188, 225, 184, 219);
                endShape(CLOSE);
            popMatrix();
         
            switch(types){
                case "hans_solo":
                    this.armLColor = color(23, 21, 82);
                    break;
                case "luke":
                    this.armLColor = color(232, 232, 232);
                    break;
                case "leiaeaia":
                    this.armLColor = color(242, 223, 194);
                    break;
                case "storm_trooper":
                    this.armLColor = color(212, 212, 212);
                    break;
            }             
            
            fill(this.handColor);
            pushMatrix();
                rotate(-5);
                translate(-208,-176);
                beginShape();
                    vertex(189, 218);
                    bezierVertex(198, 223, 201, 224, 204, 221);
                    bezierVertex(204, 221, 213, 231, 196, 244);
                    bezierVertex(190, 242, 186, 242, 183, 241);
                    bezierVertex(183, 241, 188, 225, 184, 219);
                endShape(CLOSE);
            popMatrix();

        popMatrix();
        
        fill(this.armLColor);
        noStroke();
        quad(-2,34,-15,27,-13,4,15,7);
        ellipse(-2,-4,27,26);
        ellipse(-8,-14,31,31);        
    popMatrix();
    
    if(this.showRig){
        stroke(0,0,0);
        ellipse(x,y,10,10);
    }
};
CharRig.prototype.arm2 = function(x, y, r,types){
    rectMode(CENTER);
    pushMatrix();
        translate(x,y);
        rotate(r);
        translate(9,17);
        fill(this.armRColor);
        stroke(0,0,0);
        quad(2,35,-20,27,-13,4,17,3);
        ellipse(0,0,33,33);
        ellipse(-8,-14,33,33);

        pushMatrix();
            translate(9,0);
            rotate(17);
            fill(this.handColor);
            pushMatrix();
                rotate(-31);
                translate(-203,-188);
                beginShape();
                vertex(154, 230);
                bezierVertex(154, 230, 157, 222, 162, 218);
                bezierVertex(164, 216, 166, 216, 165, 221);
                bezierVertex(162, 225, 160, 229, 154, 234);
                bezierVertex(154, 234, 153, 232, 154, 232);
                bezierVertex(157, 229, 161, 225, 162, 221);
                bezierVertex(160, 223, 157, 227, 155, 230);
                endShape(CLOSE);
            popMatrix();
            
            rect(-9,36,13,20,3);
        popMatrix();
        
        switch(types){
            case "hans_solo":
                this.armRColor = color(23, 21, 82);
                if(this.showit){
                    Guns(-37,50,-0.8,0.8,72,3);
                }
                this.handColor = color(255, 187, 158);
                break;
            case "storm_trooper":
                this.armRColor = color(255, 255, 255);
                this.handColor = color(0, 0, 0);
                if(this.showit){
                   // Guns(-37,50,-0.8,0.8,72,3);
                   LazerBlaster(-114,75,1.0,-70);
                }
                break;
                case "leiaeaia":
                    this.armRColor = color(242, 223, 194);
                    if(this.showit){
                        LazerBlaster(-114,75,1.0,-70);
                    }
                    this.handColor = color(255, 187, 158);
                    break;
                case "luke":
                    this.armRColor = color(232, 232, 232);
                    if(this.showit){
                        LightSaber(-24,54,1,1,-76,0,color(8, 130, 14));
                    }
                break;
        } 

        stroke(0,0,0);
        pushMatrix();
            translate(9,0);
            rotate(17);
            fill(this.handColor);
            pushMatrix();
                rotate(-37);
                translate(-208,-191);

                beginShape();
                vertex(165, 217);
                bezierVertex(165, 217, 172, 221, 181, 228);
                bezierVertex(183, 236, 175, 241, 173, 242);
                bezierVertex(169, 242, 167, 242, 166, 242);
                bezierVertex(166, 242, 162, 239, 154, 234);
                bezierVertex(160, 230, 164, 222, 165, 219);
                endShape();
            popMatrix();
            
            rect(-9,36,13,20,3);
        popMatrix();

        fill(this.armRColor);
        noStroke();
        quad(2,34,-15,27,-13,4,16,3);
        ellipse(-2,-4,27,26);
        ellipse(-8,-14,31,31);        
    popMatrix();    
    
    if(this.showRig){
        stroke(0,0,0);
        ellipse(x,y,10,10);
    }
    rectMode(CENTER);
};
CharRig.prototype.run = function(body, h_r, arm_L, arm_R, leg_L, leg_R,showit){
    this.showit = showit;
    pushMatrix();
        translate(this.x,this.y);
        rotate(this.r);
        scale(0.7); //Scaling it down 
        
        strokeWeight(1);
        
        this.body(0,48,body,0,-44,h_r,arm_L,arm_R,leg_L,leg_R); //Drawing the body with all the parts 
    popMatrix();
};

var hansSolo = CharRig.new("hans_solo");
var stormTrooper = CharRig.new("storm_trooper");
var Luke_skywalker = CharRig.new("luke");
var Leia = CharRig.new("leiaeaia");

var Expl = CharRig.new("luke");


/**********************************************/
//Exploding character rig//
/**********************************************/
function ExplodeBody(x,y,xvel,yvel,rspd,bodyType,bodyPart){
    this.x = x;
    this.y = y;
    this.r = 0;
    this.w = 20;
    this.h = 20;
    this.grav = 1.8;
    this.rspd = rspd;
    this.xvel = xvel; 
    this.yvel = yvel;
    this.bodyType = bodyType;
    this.bodyPart  = bodyPart;
    this.bounced = 0;
    this.timer = 2;
    this.die = false;
}
ExplodeBody.prototype.bodys = function(){
    switch(this.bodyPart){
        case "head":
            Expl.head(0,0,0,this.bodyType);
            this.w = 40;
            this.h = 20;
        break;
        case "leg":
            noStroke();
            Expl.leg(0,0,0,Luke_skywalker.legLColor,this.bodyType);
            this.w = 40;
            this.h = 80;
        break;
        case "arm":
            Expl.arm(0,0,0,this.bodyType);
            this.w = 40;
            this.h = 80;
        break;
    }
};
ExplodeBody.prototype.draw = function(){
    noStroke();
    fill(255, 10, 255);

    pushMatrix();
        translate(this.x+this.w/2,this.y+this.h/2);
        rotate(this.r);
        
        scale(0.6);
        
        if(this.timer>1){
           this.bodys();
        }
        else if(frameCount%5===0){
            this.bodys();
        }
    popMatrix();
};
ExplodeBody.prototype.update = function(){
    if(this.timer<=0){
        this.die = true;
    }
    this.timer-=0.02;
    this.x += this.xvel;
    this.y +=this.yvel;
    this.yvel+=this.grav;
 
    for(var i = 0; i < blocks.length; i++) {
        var block = blocks[i];
        
        if(collisionManager.rectRect(block, this)&&this.bounced<1) {
            if(this.y + this.h <= block.y+block.h/2){
                this.y = block.y - this.h;
                this.yvel = 0;
                this.xvel = 0;
            }  
            
            this.bounced++;
            this.yvel = -5;
        }
        else if(collisionManager.rectRect(block, this)) {
            if(this.y + this.h <= block.y+block.h/2){
                this.y = block.y - this.h;
                this.yvel = 0;
                this.xvel = 0;
            }    
        }
    }
};


/**********************************************/
//Items//
/**********************************************/
var Item = function(x, y,types,applygrav,xvel,yvel,Collected,endX,endY) {
    this.x = x;
    this.y = y;
    this.Collected = Collected;
    this.endX = endX;
    this.endY = endY;
    this.types = types;
    this.color = 0;
    this.diameter = 20;
    this.collision = false;
    this.applygrav = applygrav;
    this.xvel = xvel;
    this.yvel = yvel;
    this.colTime = 0.3;
    this.die = false;
    this.lerpTime = 2;
};
Item.prototype.draw = function() {
    this.colTime -=0.02;
    switch(this.types){
        case "silver":
            this.diameter = 40;
            this.color = color(219, 219, 219);
            yellowStud(this.x,this.y,cos(frameCount*5)*1,1,360,this.color);
        break;
        
        case "gold":
            this.diameter = 40;
            this.color = color(255, 193, 87);
            yellowStud(this.x,this.y,cos(frameCount*5)*1,1,360,this.color);
        break;
            
        case "blue":
            this.diameter = 40;
            this.color = color(0, 106, 255);
            yellowStud(this.x,this.y,cos(frameCount*5)*1,1,360,this.color);
        break;
            
        case "purple":
            this.diameter = 20;
            this.color = color(93, 0, 186);
            yellowStud(this.x,this.y,cos(frameCount*5)*1,1,360,this.color);
        break;
        
        case "heart":
            this.diameter = 60;
            heart(this.x,this.y,0.2);
        break;
        case "minikit":
            image(images.minikit, this.x, this.y, 54, 66);
        break;
    }
};
Item.prototype.Movetoend = function() {
    this.x = lerp(this.x,this.endX,0.1);
    this.y = lerp(this.y,this.endY,0.1);
    if(this.types === "heart"){
        this.lerpTime = 10;
    }
    else{
        this.lerpTime = 2;
    }
    
    if(dist(this.x,this.y,this.endX,this.endY)<this.lerpTime){
        this.collision = true;
    }
};
Item.prototype.collect = function(player) {
    if(collisionManager.rectCirc(player, this) && this.colTime < 0 && player.health > 0) {
        this.collision = true;
        
        switch(this.types){
            case "silver":
                player.coins +=10;
                if(sound) {
                    playSound(CoinCollect);
                }
            break;
            
            case "gold":
                player.coins +=100;
                if(sound) {
                    playSound(CoinCollect);
                }
            break;
                
            case "blue":
                player.coins+=1000;
                if(sound) {
                    playSound(CoinCollect);
                }
            break;
                
            case "purple":
                player.coins +=1000;
                if(sound) {
                    playSound(CoinCollect);
                }
            break;
            
            case "heart":
                player.health +=1;
                if(sound) {
                    playSound(HealHeart);
                }
            break;
        }
        
        if(player.ID === "P1" && singlePlayer){
            if(this.types === "heart"){
                items.push(Item.new(width/2,height/2+20,this.types,false,0,0,true,130,80));
            }
            else if(this.types !=="minikit"){
                items.push(Item.new(width/2,height/2+20,this.types,false,0,0,true,105,50));
            }
        }
        
        if(player.ID === "P2" && !singlePlayer){
            if(this.types === "heart"){
                items.push(Item.new(width-width/4,height/2+20,this.types,false,0,0,true,width-130,80));
            }
            else{
                items.push(Item.new(width-width/4,height/2+20,this.types,false,0,0,true,width-105,50));
            }
        }
        if(player.ID === "P1" && !singlePlayer){
            if(this.types === "heart"){
                items.push(Item.new(width/4,height/2+20,this.types,false,0,0,true,130,80));
            }
            else{
                items.push(Item.new(width/4,height/2+20,this.types,false,0,0,true,105,50));
            }
        }
    } 

    if(this.applygrav){
        this.x+=this.xvel;
        this.y+=this.yvel;
        this.yvel+=0.9;

        //check vertical collisions with blocks
        for(var i = 0; i < blocks.length; i++) {
            var block = blocks[i];
            
            if(collisionManager.rectCirc(block, this)) {
                this.xvel = 0;
                this.yvel = 0;
            }
        }    
    }
};
Item.prototype.display = function(player) {
    this.draw();
    
    if(this.Collected){
        this.Movetoend();
    }
    else{
        this.collect(player);
    }   
};


/**********************************************/
//LAZERS//
/**********************************************/
var Lazer = function(x, y, w, h, fof, xvel, yvel) {
    this.x = x;
    this.y = y;
    this.px = x;
    this.py = y;
    this.startX = x;
    this.xvel = xvel;
    this.yvel = yvel;
    this.w = w;
    this.h = h;
    this.fof = fof; //Friend or foe
    this.collision = false;
    this.velocityChanged = false;
};
Lazer.prototype.draw = function() {
    rectMode(CORNER);
 
    pushMatrix();
        translate(this.x+this.w/2,this.y+this.h/2);
        rectMode(CENTER);
        noStroke();
        
        for(var i = 0;i<15;i++){
            fill(227, 48, 48,10);
            rect(0,0,this.w+i,this.h+i,20);    
        }
        
        fill(255, 255, 255);
        rect(0,0,this.w,this.h,20);
        
        for(var i = 0;i<9;i++){
            fill(235, 76, 76,10);
            rect(0,0,this.w+i,this.h+i,20);    
        }
    popMatrix();
    
    this.x+=this.xvel;
};
Lazer.prototype.destroy = function(player) {
    for(var i = 0; i < blocks.length; i++) {
        var block = blocks[i];
        
        if(collisionManager.rectRect(block, this)) {
            this.collision = true;
            if(block instanceof ExplodableBlock) {
                block.hit();
            }
        }
    }
    
    for(var i = 0; i < enemies.length; i++) {
        var enemy = enemies[i];
        
        if(this.fof === "foe") {
            continue;
        }
        
        if(collisionManager.rectRect(enemy, this)) {
            this.collision = true;
            enemy.health-= 0.5;
        }
    }
    
    for(var i = 0; i < switches.length; i++) {
        var switchButton = switches[i];
        
        if(this.fof === "foe") {
            continue;
        }
        
        if(!switchButton.on && collisionManager.rectRect(switchButton, this)) {
            if(sound){
                playSound(LegoSound);
            }
            this.collision = true;
            switchButton.on = true;
        }
    }
    
    for(var i = flyingDroids.length - 1; i >= 0; i--) {
        if(this.fof === "foe") {
            continue; //only player bullets can destroy droids
        }
        
        var droid = flyingDroids[i];

        var droidCoords = {
            x: droid.x,
            y: droid.y + 45,
            w: droid.w,
            h: 85
        };
        
        if(collisionManager.rectRect(droidCoords, this)) {
            this.collision = true;
            
            for(var j = 0; j < 5; j++){
                items.push(Item.new(
                    random(droidCoords.x, droidCoords.x + droidCoords.w), 
                    random(droidCoords.y, droidCoords.y + droidCoords.h), 
                    "gold", 
                    true,random(-6, 6), 
                    random(-4, -2), 
                    false));   
            }
            flyingDroids[i].Dieit();
            flyingDroids.splice(i, 1);
        }
    }
    
    if( collisionManager.rectRect(player, this) && 
        player.showItems && 
        player.BodyType === "jedi" && 
        !this.velocityChanged && 
        player.armMode === "lightsaber" && 
        player.ligthSMode === 0) {
            this.xvel = -this.xvel;
            this.velocityChanged = true;
            this.fof = "friend";
    }
    else if(collisionManager.rectRect(player, this) && player.health > 0 && this.fof === "foe"){
        this.collision = true;
        
        player.health-= 1;
        player.screens = 4;
        
        if(sound) {
            playSound(HurtSound);
        }
    }
    
    if(dist(0, this.x, 0, this.startX) > 2000){
        this.collision = true;
    }
};
Lazer.prototype.display = function(playr) {
    this.draw();
    this.destroy(playr);
};


/**********************************************/
//PLAYER//
/**********************************************/
function Player(x, y, character_type, player, fightKey,buildkey,ID){
    this.Char = [];
    
    this.ID = ID;
    
    this.ableBuild = false;
    
    this.screens = 0;
    
    this.respawnCoolDown = 2;
    this.health = 4;
    this.die = false;
    
    this.coins = 0;
    
    this.showItems = false;
    
    this.flipR = 0;
    this.PFlipR = 0;
    this.fliplerp = 0;
    
    this.BodyType = "jedi";
    this.personName = "unknown";
    
    this.spawn = {
        x: 0,
        y: 0
    };
    
    this.ligthSMode = 0; //Which part of fighting with the lightsaber are you on
    
    this.x = x;
    this.y = y;
    
    this.px = x; //Previous X and Y positions (gray wolf stuff)
    this.py = y;
    
    this.s = 0.8;
    
    this.w = 43;
    this.h = 150;

    this.fw = 43;
    this.fh = 150;

    this.lw = 43;
    this.lh = 150;

    this.swordW = 100;
    this.swordX = 100;
    
    this.fightKey = fightKey;
    this.buildkey = buildkey;
    
    this.player = player; //which player are you 
    
    this.scaleX = -1;
    
    //the types of characters 
    this.character_type = character_type;
    
    //Body positions 
    this.body = 5;
    this.head = -6;
    this.armL = 96;
    this.armR = -30;
    this.legL = 93;
    this.legR = 0;

    //previous body positions (for smoothness)
    this.Pbody = -26;
    this.Phead = 0;
    this.ParmL = 96;
    this.ParmR = -30;
    this.PlegL = 93;
    this.PlegR = 0;
    
    this.legMode = "stop";
    this.armMode = "run";
    this.bodyMode = "run";
    
    this.legLerp = 0;
    this.armLerp = 0;
    this.bodyLerp = 0;    
    
    //Movement
    this.xvel = 0;
    this.xvel_trans = 0.1; //Transition to max X velocity
    this.xvel_trans_back = 0.3; //Transition to 0 velocity

    this.yvel = 0; //When you jump or fall, the y position moves with this yvelocity variable
    this.max_xvel = 8; //Max X Moving velocity
    this.max_yvel = 20; //Max Y jumping and falling velocity
    this.max_yvel_fallcatch = 8; //Max Fall catch velocity till you cant jump redeeem

    this.jump_push = 15; //Jump Push. when you jump it boost you at a certain amount of speed
    this.gravity = 0.6; //Gravity that pushes player back to earth
    this.jump = false; //If the player can jump or not
    this.jumpMeasure = 0; // If you pressed the jump arrow right before you touched the ground, it will jump as soon as you touch the ground. Thus allowing you to make spiffy moves
    this.max_jump_measure = 0.2; //The time in between you in the ground that will register for you to be able to jump when you touch the ground
    
    this.direct_x = "left"; //What direction you are going
}
Player.prototype.Playrdie = function(){
    this.respawnCoolDown -=0.04;
    
    if(!this.die){
        bodyExplosions.push(ExplodeBody.new (this.x,this.y+20,0,0,0,this.character_type,"head"));
        bodyExplosions.push(ExplodeBody.new (this.x,this.y+60,random(-9,9),random(-10,-6),0,this.character_type,"leg"));
        bodyExplosions.push(ExplodeBody.new (this.x,this.y+30,random(-9,9),random(-10,-6),0,this.character_type,"arm"));
        bodyExplosions.push(ExplodeBody.new (this.x,this.y+30,random(-9,9),random(-10,-6),180,this.character_type,"arm"));
        this.die = true;
        if(sound) {
            playSound(DieSound);
            playSound(PersonDie);
        }
        this.screens = 14;
    }
    
    if(this.respawnCoolDown<=0){
        this.x = this.spawn.x;
        this.y = this.spawn.y;
        this.health = 4;
        this.respawnCoolDown = 4;
        this.die = false;
    }
};
Player.prototype.show = function(){
    this.lw = lerp(this.lw,this.fw,0.2);
    this.lh = lerp(this.lh,this.fh,0.2);
    
    
    if(this.flipR<=-360){
        this.flipR = 0;
        this.PFlipR = 0;
    }
    
    this.PFlipR = lerp(this.PFlipR,this.flipR,this.fliplerp);
    rectMode(CORNER);
  //  rect(this.x,this.y,this.w,this.h)    ;
    
    if(this.PFlipR>30&&this.BodyType === "jedi"||this.PFlipR<-30&&this.BodyType === "jedi"){
        if(this.direct_x === "left"){
            this.fw = 100;
            this.fh = 150;
        }
        else{

            this.fw = 0;
            this.fh = 150;
        
        }
    }
    else if(this.body<-50&&this.ableBuild){
        if(this.direct_x === "left"){
            this.fw = 120;
        }
        else{
            this.fw = -70;
        }
    }
    else if(dist(0,this.armR,0,36-this.Pbody)<2){
        if(this.direct_x==="left"){
            this.fw = 70;
        }
        else{
           this.fw = 0; 
        }
    }
    else if(this.PFlipR<30&&this.PFlipR>-30&&this.body>-20) {
        this.fw = 43;
        this.fh = 150;
    }    
    pushMatrix();
        translate(this.x + this.lw / 2,this.y + this.lh / 2);
        
        
        scale(this.s);
        scale(this.scaleX,1);
        if(this.BodyType === "jedi"){
            rotate(this.flipR);
        }
        switch(this.character_type){
            case "hans_solo":
                this.jump_push = 15; 
                this.personName = "Hans Solo";
                hansSolo.run(this.Pbody,this.Phead,this.ParmL,this.ParmR,this.PlegL,this.PlegR,this.showItems);
            break;
            case "luke":
                this.personName = "Luke Skywalker";
                Luke_skywalker.run(this.Pbody,this.Phead,this.ParmL,this.ParmR,this.PlegL,this.PlegR,this.showItems);
            break;
            case "leiaeaia":
                this.personName = "Princess leia";
                Leia.run(this.Pbody,this.Phead,this.ParmL,this.ParmR,this.PlegL,this.PlegR,this.showItems);
            break;
            
            
        }
    popMatrix();
};
Player.prototype.moveX = function() {
    this.px = this.x;

    this.x += this.xvel; //Adding the velocity to the x position
    
    if(this.direct_x === "left"){
        this.scaleX = lerp(this.scaleX,1,0.4);
        this.swordX = -50;
    }
    else{
        this.scaleX = lerp(this.scaleX,-1,0.4);
        this.swordX = 0;
    }
    
    if(dist(0,0,0,this.yvel)<=0.4&&this.jump){
        
        if(dist(0,0,0,this.xvel)<=0.9){
            this.legMode = "stop";
            this.armMode = "stop";
            this.bodyMode = "stop";
            
        }
        if(dist(0,0,0,this.xvel)>=1.0&&dist(0,0,0,this.xvel)<=6.0){
            this.legMode = "walk";
            if(!keys[this.fightKey]){
                this.armMode = "walk";
            }
            this.bodyMode = "walk";
            
        }
        else if(dist(0,0,0,this.xvel)>6.0){
            this.legMode = "run";
            if(!keys[this.fightKey]){
                this.armMode = "run";
            }
            this.bodyMode = "run";
            
        }
    }
    
    if(this.player === 1){
        if (keys.a || keys.A ) {
            this.xvel = lerp(this.xvel, -this.max_xvel, this.xvel_trans);
            this.direct_x = "left";
        } else
        if (keys.d || keys.D) {
            this.xvel = lerp(this.xvel, this.max_xvel, this.xvel_trans*2);
            this.direct_x = "right";
        } else {
            this.xvel = lerp(this.xvel, 0, this.xvel_trans_back); //Adding the velocity to the x position
        }
    }
    if(this.player === 2){
        if (keys[LEFT]) {
            this.xvel = lerp(this.xvel, -this.max_xvel, this.xvel_trans);
            this.direct_x = "left";
        } else
        if (keys[RIGHT]) {
            this.xvel = lerp(this.xvel, this.max_xvel, this.xvel_trans);
            this.direct_x = "right";
        } else {
            this.xvel = lerp(this.xvel, 0, this.xvel_trans_back); //Adding the velocity to the x position
        }
    }
    
    //check horizontal collisions with blocks
    for(var i = blocks.length-1; i >=0 ; i--) {
        var block = blocks[i];

        if(!(block instanceof JediBlock) && collisionManager.rectRect(block, this) || this.BodyType !== "jedi" &&(block instanceof JediBlock) && collisionManager.rectRect(block, this) ) {
            if(this.px + this.w <= block.x){
                this.x = block.x - this.w;
                
                if(block instanceof MoveableBlock&&this.xvel>0.3) {
                    block.move(1);
                    this.armMode = "push";
                }
                else if(block instanceof MoveableBlock) {
                    block.move(-1);
                    this.armMode = "push";
                }
            }
            else if(this.px >= block.x + block.w){
                this.x = block.x + block.w;
                
                if(block instanceof MoveableBlock&&this.xvel<-0.3) {
                    block.move(-1);
                    this.armMode = "push";
                }
                else if(block instanceof MoveableBlock) {
                    block.move(1);
                    this.armMode = "push";
                }
            }
        }
        
        if(block instanceof JediBlock && this.BodyType === "jedi" && collisionManager.rectRect(block, this)){
            for(var j = block.particles.length-1;j>=0;j--){
                block.particles[j].color = lerpColor(block.particles[j].color,color(73, 207, 50),0.02);
            }
        }
    }
};
Player.prototype.moveY = function() {
    this.py = this.y;
    this.y += this.yvel; //Adding the velocity to the y position

    this.yvel += this.gravity; //Adding gravity to the velocity

    if(this.player === 1){    
        if (keys.w || keys.W) {
            this.jumpMeasure = 0; //Setting the measuring of the jump to 0
    
            if (this.jump) { //If your able to jump, then jump
                this.yvel = -this.jump_push;
                this.jump = false;
            }
        }
    }
    if(this.player === 2){    
        if (keys[UP]) {
            this.jumpMeasure = 0; //Setting the measuring of the jump to 0
            
            if (this.jump) { //If your able to jump, then jump
                this.yvel = -this.jump_push;
                this.jump = false;
            }
        }
    }
    this.jumpMeasure += 0.02; //Adding the jumpmeasure



    //respawn if go into the void
    if(this.y > fallY) {
        this.health = 0;
    }   
    
    //check vertical collisions with blocks
    for(var i = 0; i < blocks.length; i++) {
        var block = blocks[i];
        
        if(collisionManager.rectRect(block, this)) {
     
     
            if(this.py + this.h <= block.y){
                
                if(!this.jump){
                    this.screens = 2;
                    this.jump = true;
                    this.fliplerp = 0.3;
                    this.flipR = 0;
                }
                this.y = block.y - this.h;
                this.fliplerp = 0.1;
                this.yvel = 0;
                
                   
                
                
            }    
            else if(this.py >= block.y + block.h) {
                this.y = block.y + block.h;
                this.yvel = 0;
                //this.flipR = 0;
            }
        }
    }



    if (this.yvel > this.max_yvel_fallcatch) {
        this.jump = false; //Setting jump to false if your falling too fast
       // if(!keys[this.fightKey]&&this.armMode !== "lightsaber"){
            this.armMode = "jump";
      //  }
        this.legMode = "jump";
        this.bodyMode = "jump";
    }
    if(this.yvel<-0.4){
      //  if(!keys[this.fightKey]&&this.armMode !== "lightsaber"){
            this.armMode = "jump";
       // }
        this.legMode = "jump";
        this.bodyMode = "jump";
        this.fliplerp = 0.5;
        this.flipR-=6;    
    }
    else{
        this.fliplerp = 0.5;
        if(this.flipR<0){
            this.flipR = 360+this.flipR;
        }
        
        if(this.flipR>0){
            this.flipR -= 6;
        }
    }

};
Player.prototype.update_legs = function(){
    this.PlegL = lerp(this.PlegL,this.legL,this.legLerp);
    this.PlegR = lerp(this.PlegR,this.legR,this.legLerp);
    
    switch(this.legMode){
        case "stop" :
            this.legLerp = lerp(this.legLerp,0.3,0.5);
            
            this.legL = 0;
            this.legR = 0;
        break;
        case "build" :
            this.legLerp = lerp(this.legLerp,0.3,0.5);
            
            this.legL = 0;
            this.legR = 0;
        break;
        case "jump" :
            this.legLerp = lerp(this.legLerp,0.05,0.5);
            if(this.BodyType === "jedi"&&this.yvel<0){
                
                 this.legL = 30;
                this.legR = 30;
            }
            else{
                this.legL = -25;
                this.legR = 25;
            }
            
        break;
        case "walk":
            this.legLerp = lerp(this.legLerp,0.5,0.1);
            
            this.legL = -sin(frameCount*10)*30;
            this.legR = sin(frameCount*10)*30;
        break;
        case "push":
            this.legLerp = lerp(this.legLerp,0.5,0.1);
            
            this.legL = -20-sin(frameCount*10)*30;
            this.legR = -20+sin(frameCount*10)*30;
        break;
        case "run":
            this.legLerp = lerp(this.legLerp,0.5,0.1);
            
            this.legL = -sin(frameCount*13)*50;
            this.legR = sin(frameCount*13)*50;
        break;
    }
};
Player.prototype.update_arms = function(){
    this.ParmL = lerp(this.ParmL,this.armL,this.armLerp);
    this.ParmR = lerp(this.ParmR,this.armR,this.armLerp);
    
    switch(this.armMode){
        case "stop":
            this.ligthSMode = 0;
            this.armLerp = lerp(this.armLerp,0.3,0.5);
            this.armL = 0;
            this.armR = 0;     
            
        break;
        case "walk":
            this.ligthSMode = 0;
            this.armLerp = lerp(this.armLerp,0.5,0.1);
            this.armL = -sin(frameCount*10)*30;
            this.armR = sin(frameCount*10)*30;            
        break;
        case "run":
            this.ligthSMode = 0;
            this.armLerp = lerp(this.armLerp,0.5,0.1);
            this.armL = -sin(frameCount*13)*50;
            this.armR = sin(frameCount*13)*50;            
        break;
        
        case "shoot":
           // this.armLerp = lerp(this.armLerp,0.5,0.1);

            if(frameCount%5===0){
                this.armL = 120-this.Pbody;
                if(sound) {
                    playSound(LazerSound);
                }
                
                if(this.direct_x ==="left"){
                    lazers.push(Lazer.new (this.x-75,this.y+56,30,6,"friend",-30));
                }
                else{
                    lazers.push(Lazer.new (this.x+85,this.y+56,30,6,"friend",30));
                }
            }
            else{
                this.armL = 70-this.Pbody;
            }
            
            if(dist(0,0,0,this.xvel)>0.1){
                this.armR = -23+sin(frameCount*6)*20;  
            }
            else{
                this.armR = 0;
            }
        break;
        case "push":
            this.ligthSMode= 0;
           // this.armLerp = lerp(this.armLerp,0.5,0.1);
            this.armL = 107-this.Pbody;
            this.armR = 36-this.Pbody;
        break;
        
        case "jump":
            this.ligthSMode=0;
            this.armLerp = lerp(this.armLerp,0.2,1);
            if(this.BodyType === "jedi"&&this.yvel<0){
                this.armL = 70-this.Pbody;
                this.armR = 41-this.Pbody;    
            }
            else{
                this.armL = 180-this.Pbody;
                this.armR = 151-this.Pbody;    
            }
        break;
        
        case "build":
            this.armLerp = lerp(this.armLerp,0.2,1);
            this.armL = 20-this.Pbody-sin(frameCount*30)*55;     
            this.armR = 0-this.Pbody+sin(frameCount*150)*15;            
        break;
        
        
        case "lightsaber":
            this.armLerp = lerp(this.armLerp,0.4,1);
            if(this.ligthSMode === 0){
                this.armL = 140 ;
                
                this.body = 1;
                if(this.ParmL>139&&this.Pbody>0){
                    this.ligthSMode = 1;
                    if(sound) {
                        playSound(LightSaberDown);
                    }
                }
            }
            if(this.ligthSMode === 1){
                this.armL = 5 ;
                if(this.ParmL<5.5){
                    this.ligthSMode = 0; 
                    if(sound) {
                        // playSound(LightSaberUp);
                    }
                }
            }

            if(dist(0, 0, 0, this.xvel)<=0.2){
                this.armR = 0;    
            }
            if(dist(0, 0, 0, this.xvel) >= 0.3 && dist(0, 0, 0, this.xvel) <= 6.0){
                this.armR = sin(frameCount*10)*30;   
            }
            else if(dist(0, 0, 0, this.xvel) > 6.0){
                this.armR = sin(frameCount*13)*50;   
            }
        break;      
    }        
};    
Player.prototype.update_body = function(){
    this.Pbody = lerp(this.Pbody,this.body,this.bodyLerp);
    this.Phead = lerp(this.Phead,this.head,this.bodyLerp);
    
    switch(this.bodyMode){
        case "stop":
            this.bodyLerp = lerp(this.bodyLerp,0.3,0.5);
            this.body = 0;
            this.head = 0;
        break;
        case "walk":
            this.bodyLerp = lerp(this.bodyLerp,0.3,0.5);
            this.body = -5-sin(frameCount*10)*10;
        break;
        
        case "run":
            this.bodyLerp = lerp(this.bodyLerp,0.2,0.5);
            this.body = -15+-sin(frameCount*13)*7;
        break;
        
        case "jump":
            this.bodyLerp = lerp(this.bodyLerp,0.05,0.8);
            if(this.BodyType === "jedi"&&this.yvel<0){
                 this.body = -80;
            }
            else{
                this.body = 10;
            }
        break;
        
        case "push":
            this.bodyLerp = lerp(this.bodyLerp,0.05,0.8);
            this.body = -14;
        break;

        case "build":
            this.bodyLerp = lerp(this.bodyLerp,0.20,0.8);
            this.body = -71+sin(frameCount*30)*30;
        break;
        
        case "lightsaber":
            this.bodyLerp = lerp(this.bodyLerp,0.2,0.5);
            if(this.ligthSMode === 1){
                this.body = -41;
                if(this.Pbody<-40.9){
                    this.ligthSMode = 0;
                }
            }
        break;


    }
};
Player.prototype.update_action = function(Keycode,key2){
    if(keys[key2]&&this.ableBuild){
        this.armMode = "build";
        this.legMode = "build";  
        this.bodyMode = "build";
        this.showItems = false;
    }
     if(keys[key2]&&!this.ableBuild){
        this.showItems = false;
    }   
    switch(this.character_type){
        
        case "hans_solo":
            this.jump_push = 15; 
            this.BodyType = "shoot";
            if(keys[Keycode]){
                this.armMode = "shoot";
                this.showItems = true;
            }
        break;
        case "leiaeaia":
            this.jump_push = 15; 
            this.BodyType = "shoot";
            if(keys[Keycode]){
                this.armMode = "shoot";
                this.showItems = true;
            }
        break;
        case "luke":
            this.jump_push = 20; 
            this.BodyType = "jedi";
            if(keys[Keycode]){   
                this.armMode = "lightsaber";
                this.showItems = true;
            }      
            
            if(this.showItems){
                
            }
            
            if(this.showItems){
                if(frameCount%2===0){
                    if(sound) {
                        playSound(LightSaberS);
                    }
                }
            }
            else if(this.armMode !== "lightsaber"){
                LightSaberS.audio.pause();
            }
    }
};
Player.prototype.overlay1 = function(xx,playr){
  pushMatrix();
    translate(xx,60);
        scale(0.6);
      fill(0, 0, 0);
      if(playr === "P1"){
        stroke(49, 80, 194);
      }
      if(playr === "P2"){
        stroke(56, 156, 36);
      }
      strokeWeight(6);
      ellipse(0,0,100,100);
      
      hansSolo.head(0,33,0,this.character_type);
    popMatrix();
};
Player.prototype.overlay2 = function(xx,playr){
    switch(playr){
        case "P1":
            yellowStud(110,50,cos(frameCount*5)*1,1,360,color(255, 200, 99));
            
            textAlign(CORNER,CENTER);
            fill(247, 192, 64);
            textFont(createFont("Arial Bold"),20);
            text(this.coins,130,51);
            
            for(var i = 0;i<4;i++){
                heartFilled(110+i*33,85,0.12);
            }
            for(var i = 0;i<this.health;i++){
                heart(110+i*33,85,0.12);
            }
            if(frameCount%20===0&&this.health>0){
                heart(110+(this.health-1)*33,85,0.13);
            }
        break;
        case "P2":
            textAlign(CORNER,CORNER);
            yellowStud(width-110,50,cos(frameCount*5)*1,1,360,color(255, 200, 99));
            
            textAlign(RIGHT,CENTER);
            fill(247, 192, 64);
            textFont(createFont("Arial Bold"),20);
            text(this.coins,width-130,51);
            
            for(var i = 0;i<4;i++){
                heartFilled(width-110-i*33,85,0.12);
            }
            for(var i = 0;i<this.health;i++){
                heart(width-110-i*33,85,0.12);
            }
            if(frameCount%20===0&&this.health>0){
                heart(width-110-(this.health-1)*33,85,0.13);
            }
          //  
        break;
    }
  
};
Player.prototype.run = function(){
    this.health = constrain(this.health,0,4);
    if(invinsibility){
        this.health = 4;
    }
    if(infiniteMoney){
        this.coins = 100000;
    }
    
    
    
    if(this.health>0){
        this.show();
        
        this.update_body();
        this.update_body();        
        
        this.update_arms();
        this.update_arms();
        
    
        this.moveX();
        this.moveY();
        this.moveX();
        this.moveY();
     
        this.update_legs();
        this.update_legs();
    
    
       
        this.update_action(this.fightKey,this.buildkey);
        this.update_action(this.fightKey,this.buildkey); 
    
    }
    else{
        this.Playrdie();
    }
    this.ableBuild = false; 
};

P1 = new Player(200, 200, "luke", 1, 32, 83,"P1");
P2 = new Player(314, 236, "hans_solo", 2, 16 ,40,"P2");


/**********************************************/
//ENEMY//
/**********************************************/
function Enemy(x, y, character_type){
    this.dieClicks = 0;
    this.ivebeenhit = false;
    this.health = 4;
    this.die = false;
    this.hitTme = 0;
    
    this.showTheWeapon = false;
    
    this.silver = round(random(3, 8)); //How many silver coins will the enemy drop when killed 
    this.gold = round(random(-2, 7)); //How many gold coins will the enemy drop when killed
    this.blue = round(random(-3, 1));//How many Blue coins will the enemy drop when killed

    this.mode = "patrol";  //What mode the AI is in 
    
    this.shootTimer = 0;
    
    this.triggered = false; //If the enemy has found you and seen you. then it will see you more easier 
    
    this.patrolTime = random(0,3); //Timer that ticks and goes down, when it hits zero, then the enemy switches directions
    
    this.MaxPT = random(1,4); //how fast is he going to switch back and forth 
    
    this.chaseTimer = 0; //WHen your chasing the player, this timer goes down, when it hits zero, then it stops chasing you for 1 second
    
    this.x = x;
    this.y = y;
    this.s = 0.8; //scaling of the character 
    
    this.w = 43; //Collision barriers 
    this.h = 150;
    
    this.scaleX = -1; //left and Right scaling depending on which way you face
    
    //the types of characters 
    this.character_type = character_type;
    
    //Body positions 
    this.body = 5;
    this.head = -6;
    this.armL = 96;
    this.armR = -30;
    this.legL = 93;
    this.legR = 0;

    //previous body positions (lerp to the body positions)
    this.Pbody = -26;
    this.Phead = 0;
    this.ParmL = 96;
    this.ParmR = -30;
    this.PlegL = 93;
    this.PlegR = 0;
    
    //What the body parts are doing 
    this.legMode = "stop";
    this.armMode = "run";
    this.bodyMode = "run";
    
    //lerp speeds
    this.legLerp = 0; 
    this.armLerp = 0;
    this.bodyLerp = 0;    

    //Movement
    this.xvel = 0;
    this.xvel_trans = 0.1; //Transition to max X velocity
    this.xvel_trans_back = 0.3; //Transition to 0 velocity

    this.yvel = 0; //When you jump or fall, the y position moves with this yvelocity variable
    this.max_xvel = 8; //Max X Moving velocity
    this.max_yvel = 20; //Max Y jumping and falling velocity

    this.jump_push = 15; //Jump Push. when you jump it boost you at a certain amount of speed
    this.gravity = 0.6; //Gravity that pushes player back to earth
    this.jump = false; //If the player can jump or not
    
    this.direct_x = "left"; //What direction you are going
}
Enemy.prototype.EDie = function(){
    P1.screens = 7;
    P2.screens = 7;
    if(!this.die&&this.dieClicks === 0){
        if(this.dieClicks === 0){
            if(sound) {
                playSound(EnemyDie1);
            }
            this.dieClicks = 1;
        }
    
        for(var i = 0;i<this.silver;i++){
            items.push(Item.new(this.x,this.y,"silver",true,random(-6,6),random(-4,-2),false));   
        }
        
        if(this.gold>0){
            for(var i = 0;i<this.gold;i++){
                items.push(Item.new(this.x,this.y,"gold",true,random(-6,6),random(-4,-2),false));   
            } 
        }
        
        if(this.blue>0){
            items.push(Item.new(this.x,this.y,"blue",true,random(-6,6),random(-4,-2),false));   
        }
        
        this.blue = round(random(-3, 1));//How many Blue coins will the enemy drop when killed
        items.push(Item.new(this.x,this.y,"heart",true,random(-5,5),-4,false));    
            
        bodyExplosions.push(ExplodeBody.new(this.x,this.y+20,0,0,0,this.character_type,"head"));
        bodyExplosions.push(ExplodeBody.new(this.x,this.y+60,random(-9,9),random(-10,-6),0,this.character_type,"leg"));
        bodyExplosions.push(ExplodeBody.new(this.x,this.y+30,random(-9,9),random(-10,-6),0,this.character_type,"arm"));
        bodyExplosions.push(ExplodeBody.new(this.x,this.y+30,random(-9,9),random(-10,-6),180,this.character_type,"arm"));

        
    }
    if(frameCount%3===0){
            if(this.dieClicks === 1){
                
                if(sound) {
                    playSound(LegoSound);
                }
                this.dieClicks = 2;
                this.die = true;
            }
    }
};
Enemy.prototype.show = function(){
    pushMatrix();
        translate(this.x+this.w/2,this.y+this.h/2);
        rectMode(CENTER);
       // rect(0,0,43,150); //Showing rectangle collisions 
        scale(this.s);
        scale(this.scaleX,1);
        switch(this.character_type){
            case "hans_solo":
                hansSolo.run(this.Pbody,this.Phead,this.ParmL,this.ParmR,this.PlegL,this.PlegR);
                break;
            case "storm_trooper":
                stormTrooper.run(this.Pbody,this.Phead,this.ParmL,this.ParmR,this.PlegL,this.PlegR,this.showTheWeapon);
                break;
        }
    popMatrix();
};
Enemy.prototype.moveX = function() {
    this.px = this.x;

    this.x += this.xvel; //Adding the velocity to the x position
    
    if(this.direct_x === "left"){
        this.scaleX = lerp(this.scaleX,1,0.4);
    }
    else{
        this.scaleX = lerp(this.scaleX,-1,0.4);
    }
    
    if(dist(0,0,0,this.yvel)<=0.4&&this.jump){
        if(dist(0,0,0,this.xvel)<=0.9){
            this.legMode = "stop";
            this.armMode = "stop";
        }
        if(dist(0,0,0,this.xvel)>=1.0&&dist(0,0,0,this.xvel)<=6.0){
            this.legMode = "walk";
            this.armMode = "walk";
        }
        else if(dist(0,0,0,this.xvel)>6.0){
            this.legMode = "run";
            this.armMode = "run";
        }
    }

    //check horizontal collisions with blocks
    for(var i = 0; i < blocks.length; i++) {
        var block = blocks[i];
        
        if(collisionManager.rectRect(block, this)) {
            if(this.px + this.w <= block.x){
                this.x = block.x - this.w;
                if(this.jump){
                    this.yvel = -this.jump_push;
                    this.jump = false;
                }
            }
            else if(this.px >= block.x + block.w){
                this.x = block.x + block.w;
                if(this.jump){
                    this.yvel = -this.jump_push;
                    this.jump = false;
                }
            }
        }
    }
};
Enemy.prototype.moveY = function() {
    this.py = this.y;
    
    this.y += this.yvel; //Adding the velocity to the y position

    this.yvel += this.gravity; //Adding gravity to the velocity

    if (this.yvel > this.max_yvel_fallcatch) {
        this.jump = false; //Setting jump to false if your falling too fast
        if(this.armMode!=="lightsaber"){
            this.armMode = "jump";
        }
        this.legMode = "jump";
    }
    if(this.yvel<-0.4){
        if(this.armMode!=="lightsaber"){
            this.armMode = "jump";
        }
        this.legMode = "jump";
    }

    //check vertical collisions with blocks
    for(var i = 0; i < blocks.length; i++) {
        var block = blocks[i];

        if(collisionManager.rectRect(block, this)) {
            if(this.py + this.h <= block.y){
                this.jump = true;
                this.y = block.y - this.h;
                this.yvel = 0;
            }    
            else if(this.py >= block.y + block.h) {
                this.y = block.y + block.h;
                this.yvel = 0;
            }
        }
    }
};
Enemy.prototype.update_legs = function(){
    this.PlegL = lerp(this.PlegL,this.legL,this.legLerp);
    this.PlegR = lerp(this.PlegR,this.legR,this.legLerp);
    
    switch(this.legMode){
        case "stop" :
            this.legLerp = lerp(this.legLerp,0.3,0.5);
            
            this.legL = 0;
            this.legR = 0;
        break;
        case "jump" :
            this.legLerp = lerp(this.legLerp,0.2,0.5);
            
            this.legL = -25;
            this.legR = 25;
        break;
        case "walk":
            this.legLerp = lerp(this.legLerp,0.5,0.1);
            
            this.legL = -sin(frameCount*10)*30;
            this.legR = sin(frameCount*10)*30;
        break;
        case "run":
            this.legLerp = lerp(this.legLerp,0.5,0.1);
            
            this.legL = -sin(frameCount*13)*50;
            this.legR = sin(frameCount*13)*50;
        break;
    }
};
Enemy.prototype.update_arms = function(){
    this.ParmL = lerp(this.ParmL,this.armL,this.armLerp);
    this.ParmR = lerp(this.ParmR,this.armR,this.armLerp);
    
    switch(this.armMode){
        case "stop":
            this.armLerp = lerp(this.armLerp,0.3,0.5);
            this.armL = 0;
            this.armR = 0;            
        break;
        case "walk":
            this.armLerp = lerp(this.armLerp,0.5,0.1);
            this.armL = -sin(frameCount*10)*30;
            this.armR = sin(frameCount*10)*30;            
        break;
        case "run":
            this.armLerp = lerp(this.armLerp,0.5,0.1);
            this.armL = -sin(frameCount*13)*50;
            this.armR = sin(frameCount*13)*50;            
        break;
        
        case "shoot":
            this.armLerp = lerp(this.armLerp,0.1,0.5);
            this.armL = 70-this.Pbody;
            this.armR = 63-this.Pbody;
        break;
        case "jump":
            this.armLerp = lerp(this.armLerp,0.2,1);
            this.armL = 170-this.Pbody;
            this.armR = 141-this.Pbody;            
        break;
    }
};
Enemy.prototype.update_body = function(){
    this.Pbody = lerp(this.Pbody,this.body,this.bodyLerp);
    this.Phead = lerp(this.Phead,this.head,this.bodyLerp);
    
    switch(this.legMode){
        case "stop":
            this.bodyLerp = lerp(this.bodyLerp,0.3,0.5);
            this.body = 0;
            this.head = 0;
        break;
        case "walk":
            this.bodyLerp = lerp(this.bodyLerp,0.3,0.5);
            this.body = -sin(frameCount*10)*3;
        break;
        
        case "run":
            this.bodyLerp = lerp(this.bodyLerp,0.2,0.5);
            this.body = -15+-sin(frameCount*13)*7;
        break;
        
        case "jump":
            this.bodyLerp = lerp(this.bodyLerp,0.05,0.8);
            this.body = 10;
        break;
    }
};
Enemy.prototype.chase = function(playr){
    this.showTheWeapon = true;
    this.shootTimer-=0.02;
    
    if(this.chaseTimer>0){
        this.chaseTimer-=0.02;
        if(this.x>playr.x+100){
            this.xvel = -3;
            this.legMode = "run";
            this.direct_x = "left";
        }
        else if(this.x<playr.x-100){
            this.xvel = 3;
            this.legMode = "run";
            this.direct_x = "right";
        }
        else{
           this.legMode = "stop"; 
           
            this.xvel = 0;
           
           this.chaseTimer=0.1;
        }
    }
    else{
        this.legMode = "stop"; 
        this.xvel = 0;
        
        if(this.chaseTimer<-1){
            this.chaseTimer=6;
        }
        if(this.x<playr.x){
            this.direct_x = "right";
        }
        else{
            this.direct_x = "left";
        }
    }
    
    if(this.shootTimer<=0){
        if(dist(this.x,this.y,playr.x,playr.y)<width/2){
            if(sound) {
                playSound(LazerSound);
            }
        }
        
        this.armL = random(270,350);
        this.armR = random(270,350);
        this.body += 10;
        this.shootTimer = random(1,1);
        if(this.direct_x === "left"){
            lazers.push(Lazer.new (this.x-45,this.y+57,30,6,"foe",-30));
        }
        else{
            lazers.push(Lazer.new(this.x+45,this.y+57,30,6,"foe",30));
        }
    }    
};
Enemy.prototype.update_action = function(){
    switch(this.character_type){
        case "storm_trooper":
            if(dist(this.x, this.y, P1.x, P1.y) < 100 && !this.triggered&&!P1.die || dist(this.x, this.y, P2.x, P2.y) < 100 && !this.triggered&&!P2.die){
                this.mode = "shoot";
                this.triggered = true;
            }
            else if(dist(this.x, this.y, P1.x, P1.y) < width / 3 && this.triggered&&!P1.die || dist(this.x, this.y, P2.x, P2.y) < width / 3 && this.triggered&&!P2.die){
                this.mode = "shoot";
            }
            else if(this.chaseTimer<=-1){
                this.mode = "patrol";
                this.showTheWeapon = false;
            }
            
            if(this.mode === "shoot"){
                this.armMode = "shoot";
                if(dist(this.x, this.y, P1.x, P1.y) < dist(this.x, this.y, P2.x, P2.y)){
                    this.chase(P1);
                }
                if(dist(this.x, this.y, P2.x, P2.y) < dist(this.x, this.y, P1.x, P1.y)){
                    this.chase(P2);
                }
            }
            if(this.mode === "patrol"){
                this.patrolTime-= 0.02;
                if(this.patrolTime<=0){
                    this.patrolTime = this.MaxPT;
                    if(this.direct_x === "left"){
                        this.direct_x = "right";
                    }
                    else{
                        this.direct_x = "left";
                    }
                }
                if(this.direct_x === "left"){
                    this.xvel = -2;
                }
                if(this.direct_x === "right"){
                    this.xvel = 2;
                }
            }
        break;
    }
};
Enemy.prototype.HitEnemy = function(playr){
    this.hitTme-=0.04;
    var objs = {
        x: playr.x+playr.swordX,
        y: playr.y,
        w: playr.swordW,      
        h: playr.h
    };
    
    if(playr.ligthSMode===1&&!this.ivebeenhit){
        if(collisionManager.rectRect(objs, this)){
            this.health-=2;
            this.ivebeenhit = true;
            playr.screens = 3;
            if(playr.direct_x==="left"){
                this.hitTme = 0.6;
                this.xvel = -3;
                this.yvel = -3;
            }
            else{
                this.hitTme = 0.5;
                this.xvel = 3;
                this.yvel = -3;  
            }
            if(sound) {
                playSound(BadHurtSound);
            }
        }
    }
    else if(playr.ligthSMode ===0&&this.ivebeenhit === true&&this.hitTme<0){
        this.ivebeenhit = false;
    }
};
Enemy.prototype.run = function(){
    this.chaseTimer-=0.02;
    this.show();
    
    this.update_action();
    
    this.update_legs();
    this.update_arms();
    this.update_body();
    
    this.update_legs();
    this.update_arms();
    this.update_body();
    
    this.moveX();
    this.moveY();
    
    this.moveX();
    this.moveY();

    if(this.health<=0){
        this.EDie();
    }
};


/**********************************************/
//BUILDING THINGS//
/**********************************************/
function BuildObject(x, y, offX, offY, btype){
    this.x = x; //x and Y pos 
    this.y = y;
    this.ox = offX; //Where the blocks to be built are 
    this.oy = offY;
    this.w = 0; //Is decided when the build type is chosen 
    this.h = 0;
    this.btype = btype; // choosing the build type 
    this.buildit = true; //Generate the bouncy legos that get built 
    this.buildPiece = 0; //which piece is being built 
    this.pieces = 0; //How many pieces there are 
    this.endTimer = 0; //Once everything is built there is like a 1 second gap inbetween destroying the legos u built 
    this.project_complete = false; //If you have built everything 
    this.generated = false;
    this.die = false;
}
BuildObject.prototype.build = function(){
    switch(this.btype){
        case 3:
            this.ID = "key";
            this.pieces = 90;  
            this.w = 380;
            this.h = 50;

            for(var i = 0; i < 10; i++){
                for(var j = 0; j < 2; j++){
                bouncyLegos.push(BouncyLego.new(this.x+i*20,20+this.y-j*20,random(this.ox,this.ox+this.w),random(this.oy+this.h/2,this.oy+this.h),this.buildPiece,"key",20,30,color(20, 20, 20)) );
                this.buildPiece++;
            }}
            for(var i = 0; i < 10; i++){
                for(var j = 0; j < 4; j++){
                bouncyLegos.push(BouncyLego.new(this.x+i*20+50,20+this.y-j*20,random(this.ox,this.ox+this.w),random(this.oy+this.h/2,this.oy+this.h),this.buildPiece,"key",20,30,color(20, 20, 20)) );
                this.buildPiece++;
            }}
            for(var i = 0; i < 10; i++){
            for(var j = 3; j < 6; j++){
                bouncyLegos.push(BouncyLego.new(this.x+i*20+100,20+this.y-j*20,random(this.ox,this.ox+this.w),random(this.oy+this.h/2,this.oy+this.h),this.buildPiece,"key",20,30,color(20, 20, 20)) );
                this.buildPiece++;
            }}
            
        break;
        
        case 4:
            this.ID = "bridge";
            this.pieces = 60;  
            this.w = 140;
            this.h = 50;

            for(var i = 0; i < 30; i++){
                for(var j = 0; j < 2; j++){
                bouncyLegos.push(BouncyLego.new(this.x+i*20,18+this.y+j*20,random(this.ox,this.ox+this.w),random(this.oy+this.h/2,this.oy+this.h),this.buildPiece,"bridge",20,30,color(60, 60, 60)) );
                this.buildPiece++;
            }}
            
        break;
    }
    
    this.buildPiece = 0;
    this.buildit = false;
};
BuildObject.prototype.update = function(player){
    if(this.buildit){
        this.build(); //Generating the legos that you build 
    }
    
    var obj = {
        x: this.ox,
        y: this.oy,
        w: this.w,
        h: this.h
    };
    if(collisionManager.rectRect(obj, player) ) {
        player.ableBuild = true;
        
        
    }
    if(collisionManager.rectRect(obj, player) && player.armMode === "build") {
        for(var i = bouncyLegos.length-1; i >= 0; i--){
            if(bouncyLegos[i].piece === this.buildPiece&&bouncyLegos[i].ID === this.ID){
                if(frameCount % 1===0){
                    bouncyLegos[i].transport = true;
                    this.buildPiece++;
                }
            }
        }
   }
   
   if(this.buildPiece >= this.pieces && !this.project_complete) {
       this.endTimer+= 0.04;
       if(this.endTimer > 0.2){
           this.project_complete = true;
           for(var i = bouncyLegos.length - 1; i >= 0; i--){
               if(bouncyLegos[i].ID === this.ID){
                   bouncyLegos[i].die = true;
               }
            }
       }
   }
   
   if(this.project_complete&&!this.generated) {
       switch(this.btype) {
            case 3:
                rectMode(CORNER);
                blocks.push(Block.new(this.x+100, this.y-80, 200, 70, color(43, 43, 43),"lego"));
                blocks.push(Block.new(this.x+50, this.y-40, 200, 90, color(43, 43, 43),"lego"));

                blocks.push(Block.new(this.x, this.y, 200, 50, color(43, 43, 43),"lego"));

            break;
            case 4:
                rectMode(CORNER);
                blocks.push(Block.new(this.x+20, this.y+18, 560, 60, color(43, 43, 43),"lego"));
                for(var i = 0; i < 20;i++){
        ps.push(p_s.new(this.x+random(0,560),this.y+random(0,60),15,"l",random(-7,7),random(-6,3),0.6,0,0,random(-4,4),color(33, 33, 33),255,false,false,false,false,40));
    }


            break;
        }
        this.generated = true;
        this.die = true;
   }
};              


/**********************************************/
//TRANSITION//
/**********************************************/
function Trans(aspect){
    this.x = 0;
    this.y = 0;
    
    this.x1 = 0;
    this.y1 = 0;
    
    this.aspect = aspect;
    this.grabbed = false;
    this.speed = 8;
    this.acc = 0.4;
    
    this.pic1 = 0;
    this.pic2 = 0;
    
    this.die = false;
}
Trans.prototype.display = function(){
    if(!this.grabbed){
        if(this.aspect === 1){
            this.pic1 = get(0,0,width/2,height);
            this.pic2 = get(width/2,0,width/2,height);
            this.x1 = width/2;
        } else
        if(this.aspect === 2){
            this.pic1 = get(0,0,width,height/2);
            this.pic2 = get(0,height/2,width,height/2);
            this.y1 = height/2;
        }
        
        this.grabbed = true;
    }
    else{
        image(this.pic1,this.x,this.y);
        image(this.pic2,this.x1,this.y1);
    }
    
    
};
Trans.prototype.update = function(){
    this.speed+=this.acc;
    
    if(this.aspect === 1){
        this.x-=this.speed;
        this.x1+=this.speed;
        
        if(this.x<-width/2){
            this.die = true;
        }
    } else
    if(this.aspect === 2){
        this.y-=this.speed;
        this.y1+=this.speed;
        if(this.y<-height/2){
            this.die = true;
        }
    }
    
    
};
var tr = [];


/**********************************************/
//LEVEL MANAGER//
/**********************************************/
function LevelManager() {
    this.level = 0;
    this.BLOCK_WIDTH = 80;
    this.BLOCK_HEIGHT = 80;
    
    this.background = 0;
    this.Sandy = false;
    
    this.levels = [
         
        {
            bck:1,
            char: ["hans_solo","leiaeaia"],
            map: [
"                                                 b",
"                         v       k           v   b                   ",
"  bbbbbbbbbbO bbbbU              bbbbbbb         b   v               ",
"  b   e    bkkbbbb  bb                 b         e                   ",
"  b AB    ybbbbbb   bbbb               bb  v     e   k         k     ",
"  b   b   kbbbbbb  bbbbbN             bb        bbbbbb   bb   bbb    ",
"  bY bbbbbbbbbbb   bbbb   bb         vbo  bbbbbb b                   ",
"  bY bbbbbbbbbu   bbbb    b b         bb         b                   ",
"  bY bbbbbbbbbb   bbb    b  b         bbb   v    b                   ",
"  b  zzzzzzzzzz  bbb    bb   b    v    b         b                   ",
"  b              bb v  b b  kb         b  b      b                   ",
"  bbbbbbbbbbbbbbbb    b  b  bbb        b     bb  b                   ",
"  bbbbbbbbbbbbbbn    b   b    bb       b         b  v         v  v   ",
"  bbbbbbbbbbbbbbb   b    bbttt 5       5 ttt tttbb                   ",
"   v               b  k  6        m              6      m          kx",
"         k        bbbbbb    bbbbbbbb0bbbbbbbbbb     bb1bbbbbbbbbbbbbb",
"bbbbbbbbbbbbbbbbbb      bbbbb                 bbbbbbb                ",
"                                                                     ",
"                                                                     ",
"                                                                     ",
            ]
        },
        {
            bck:0,
            char: ["hans_solo","luke"],
            map: [
                " B        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbkbbbbbbbbbbbbbb    ",
                "    A  v  b  j         b                  b             b    ",
                "          bk           b                 ub             bb   ",
                " bY bbb   bbbb       m b                  b             b    ",
                "      bbb e            bee t            bbb         v   e  k ",
                "        b e     v   bbbbke  m             b             e    ",
                "       kbbbbbb      bbbbbb2bbbb           b         bbbbbbbbb",
                "bb        b  5      b          bbb        b             b    ",
                "          b         b             bbbb    b    v        b    ",
                "          b  bbbbbb0bk                bb  b             b    ",
                "          b         bbb                   b   bbbbb     j  k ",
                "          b                               b                  ",
                "          b       v                 t    bbb         bbbbbbbb",
                "          bU bb              v           bbbb        b  b    ",
                "          b    b       mmm          mmm  678         b  b    ",
                "          b     b   mm mmm  mm      mmm     v   t t    yb    ",
                "          b k m  b  mm mmm  mm  m   mmm              b  b    ",
                "          bbbbb3bbbbbbbbbN bbbbbbb1bbbbbbbbbbbbbbbbY bbbb    ",
                "                         bn         ececece          j  b    ",
                "                         b k      x ececece            kb    ",
                "                         bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb    ",
                "                                                             ",
                "                                                             ",
                "                                                             ",
                "                                                             ",
            ]
        },
        {
            bck:3,
            char: ["hans_solo","luke"],
            map: [
"                                                            ",
"bbbbbbbb                                                    ",
"b                                                           ",
"b                                                           ",
"b                                             k             ",
"bk                                            b             ",
"bbbbbbbbb                                     b            b",
"bb      b               k        b            bb           b",
"bye  v  bn             bbb                    b            b",
"bbe     b                       v          m  b   t  t     b",
"bbbb    bbbb   t                       bbbbbbbb          k b",
"b 6  B bb   bb             bb              b     bbbbbbbbbbb",
"bk      7     bb                           b     zzzzzzzz  b",
"bbb  m          bb      t   t  t   t       b               b",
"bbbU b1bb   t     b                     bbbb     bbbbbbbbN b",
" bb      bb   t     bbbbbbbbbbbbb2bbbbbbb 6    bb     b    b",
"  bb      bbb   t              B         t   bb       j    b",
"   bbb    b  bb                  v     t  bbb           x kb",
"      b   b    bbbbb        A        t  bb  b         bbbbbb",
"       b kb      bbb      m           bb    b        b      ",
"      bbbbbbbbbbbbbbbU bbbbbbbbb1bbY bb     b tttt  b       ",
"      b zzzzzzzzzzzzz  b     bu       b     bk    bb        ",
"      bk               b     b    b k b      bbbbb          ",
"      bbbbbbbbbbbbbbbbbb     bbbbbbbbbb                     ",
"                                                            ",
            ]
        },       
        
    ];
    this.init();
}
LevelManager.prototype.init = function() {
    //initial the first level
    this.build();
};
LevelManager.prototype.build = function() {
    this.background = this.levels[this.level].bck;
    
    
    //clear arrays ready for next map
    blocks.length = 0;
    lazerBeams.length = 0;
    items.length = 0;
    buildLegos.length = 0;
    lazers.length = 0;
    bouncyLegos.length = 0; 
    bodyExplosions.length = 0;
    enemies.length = 0;
    flyingDroids.length = 0;
    minikits.length = 0;
    switches.length = 0;
    
    if(this.background===3){
        this.Sandy = true;
    }
    else{
       this.Sandy = false; 
    }
    
    P1.Char = this.levels[this.level].char;
    P2.Char = this.levels[this.level].char;
    P1.character_type = P1.Char[0];
    P2.character_type = P1.Char[1];
    
    switch(this.level){
        case 1:
            this.Char = this.levels[this.level].char;
            
            buildLegos.push(BuildObject.new(
                140,
                542,
                0,
                510, 
                4
            ));
        break;
    }

    var curLevel = this.levels[this.level];
    
    fallY = curLevel.map.length * this.BLOCK_WIDTH + this.BLOCK_WIDTH * 10;
    
    var switchBlocks = [], slidingBlocks = [];
    var buttonBlocks = [], floorBlocks = [];

    for(var y = 0; y < curLevel.map.length; y++) {
        for(var x = 0; x < curLevel.map[y].length; x++) {
            var type = curLevel.map[y][x];
            
            switch(type) {
                case "x":
                    portal = Portal.new(
                        x * this.BLOCK_WIDTH,
                        y * this.BLOCK_HEIGHT,
                        this.BLOCK_WIDTH,
                        this.BLOCK_HEIGHT
                    );
                break;
                case "A": //player 1
                    P1.spawn.x = x * this.BLOCK_WIDTH;
                    P1.spawn.y = y * this.BLOCK_HEIGHT;
                    P1.x = P1.spawn.x;
                    P1.y = P1.spawn.y;
                    break;
                case "B": //player 2
                    P2.spawn.x = x * this.BLOCK_WIDTH;
                    P2.spawn.y = y * this.BLOCK_HEIGHT;
                    P2.x = P2.spawn.x;
                    P2.y = P2.spawn.y;
                    break;
                case "t":
                    enemies.push(Enemy.new(
                        x * this.BLOCK_WIDTH,
                        y * this.BLOCK_HEIGHT,
                        "storm_trooper"));
                    break;
                    
                case "b": //block
                case "f": //block can be destroyed by force
                var block;
                    block = Block.new (
                        x * this.BLOCK_WIDTH,
                        y * this.BLOCK_HEIGHT,
                        this.BLOCK_WIDTH,
                        this.BLOCK_HEIGHT,
                        color(43, 43, 43),
                        type,
                        this.Sandy
                    );
                

                    blocks.push(block);
                    break;
                case "5": //block that slides up (door)
                case "6": //block that slides up (door)
                case "7": //block that slides up (door)
                case "8": //block that slides up (door)
                case "9": //block that slides up (door)
                    var block = SlidingBlock.new (
                        x * this.BLOCK_WIDTH,
                        y * this.BLOCK_HEIGHT,
                        this.BLOCK_WIDTH,
                        this.BLOCK_HEIGHT * 2,
                        color(245, 73, 99),
                        type,
                        this.Sandy
                    );
                    blocks.push(block);
                    slidingBlocks.push(block);
                    break;
                case "0": //switch block
                case "1": //switch block
                case "2": //switch block
                case "3": //switch block
                case "4": //switch block
                    var block = SwitchBlock.new (
                        x * this.BLOCK_WIDTH,
                        y * this.BLOCK_HEIGHT,
                        this.BLOCK_WIDTH,
                        this.BLOCK_HEIGHT,
                        color(43, 43, 43),
                        type,
                        0,
                        this.Sandy
                    );
                    blocks.push(block);
                    switchBlocks.push(block);
                    break;
                case "m": //block can be moved by player (push or force?)
                    var block = MoveableBlock.new (
                        x * this.BLOCK_WIDTH,
                        y * this.BLOCK_HEIGHT,
                        this.BLOCK_WIDTH,
                        this.BLOCK_HEIGHT,
                        color(219, 169, 99),
                        type
                    );
                    blocks.push(block);
                    break;
                case "k": //minikit
                    var minikit = MiniKit.new (
                        x * this.BLOCK_WIDTH + 13,
                        y * this.BLOCK_HEIGHT + 14,
                        54,
                        66
                    );
                    minikits.push(minikit);
                    break;
                case "j": //block can be destroyed with force
                    var block = JediBlock.new (
                        x * this.BLOCK_WIDTH,
                        y * this.BLOCK_HEIGHT,
                        this.BLOCK_WIDTH,
                        this.BLOCK_HEIGHT * 2,
                        color(232, 220, 151),
                        type
                    );
                    blocks.push(block);
                    break;
                case "e": //explodable block
                    var block = ExplodableBlock.new(
                        x * this.BLOCK_WIDTH,
                        y * this.BLOCK_HEIGHT - this.BLOCK_HEIGHT / 2,
                        this.BLOCK_WIDTH,
                        this.BLOCK_HEIGHT * 1.5,
                        color(247, 86, 89),
                        type
                    );
                    blocks.push(block);
                    break;
                case "z": //lazer beam
                    var lazerBeam = LazerBeam.new (
                        x * this.BLOCK_WIDTH + this.BLOCK_WIDTH * 0.3,
                        y * this.BLOCK_HEIGHT,
                        this.BLOCK_WIDTH * 0.4,
                        this.BLOCK_HEIGHT * 2,
                        color(43, 43, 43),
                        type
                    );
                    lazerBeams.push(lazerBeam);
                    break;
                case "v": //flying droid
                    var droid = FlyingDroid.new (
                        x * this.BLOCK_WIDTH + this.BLOCK_WIDTH * 0.25,
                        y * this.BLOCK_HEIGHT,
                        130,
                        230,
                        color(168, 82, 222),
                        type
                    );
                    flyingDroids.push(droid);
                    break;
                case "c": //coin
                    var coin = Item.new (
                        x * this.BLOCK_WIDTH,
                        y * this.BLOCK_HEIGHT,
                        20
                    );
                    items.push(coin);
                    break;
                case "y":
                case "u":
                case "n":
                case "o":
                case "p":
                    if(curLevel.map[y][x-1] !== " ") {
                        var switchButton = SwitchButton.new (
                            x * this.BLOCK_WIDTH,
                            y * this.BLOCK_HEIGHT + this.BLOCK_HEIGHT * 0.4,
                            this.BLOCK_WIDTH * 0.1,
                            this.BLOCK_HEIGHT * 0.6,
                            type
                        );
                        switches.push(switchButton);
                        buttonBlocks.push(switchButton);
                    }
                    else {
                        var switchButton = SwitchButton.new (
                            x * this.BLOCK_WIDTH + this.BLOCK_WIDTH * 0.9,
                            y * this.BLOCK_HEIGHT + this.BLOCK_HEIGHT * 0.4,
                            this.BLOCK_WIDTH * 0.1,
                            this.BLOCK_HEIGHT * 0.6,
                            type
                        );
                        switches.push(switchButton);
                        buttonBlocks.push(switchButton);
                    }
                    
                    break;
                case "Y":
                case "U":
                case "N":
                case "O":
                case "P":
                    var block = FloorBlock.new (
                        x * this.BLOCK_WIDTH,
                        y * this.BLOCK_HEIGHT,
                        this.BLOCK_WIDTH * 2,
                        this.BLOCK_HEIGHT,
                        color(245, 73, 99),
                        type,
                        this.Sandy
                    );
                    blocks.push(block);
                    floorBlocks.push(block);
                    break;
                case "^": //spike (up)
                    
                    break;
                case "v": //spike (down)
                    
                    break;
                case "@": //portal
                    
                    break;
                case "l": //lava
                    
                    break;
                case "k": //key
                    
                    break;
                case "i": 
                    buildLegos.push(BuildObject.new (
                        x * this.BLOCK_WIDTH,
                        y * this.BLOCK_WIDTH+40,
                        x * this.BLOCK_WIDTH,
                        y * this.BLOCK_WIDTH+20, 
                        3
                        ));

                    break;
            }
        }
    }
    
    for(var i = 0; i < slidingBlocks.length; i++) {
        var index = (slidingBlocks[i].type | 0) - 5;
        
        for(var j = 0; j < switchBlocks.length; j++) {
            if((switchBlocks[j].type | 0) === index) {
                slidingBlocks[i].switch = switchBlocks[j];
            }
        }
    }
    
    for(var i = 0; i < floorBlocks.length; i++) {
        for(var j = 0; j < buttonBlocks.length; j++) {
            if((buttonBlocks[j].type.toUpperCase()) === floorBlocks[i].type) {
                floorBlocks[i].switch = buttonBlocks[j];
            }
        }
    }
};
LevelManager.prototype.draw = function(player) {


    for (var i = ps.length - 1; i >= 0; i--) {
        
        if (ps[i].visible) {
            continue;
        }
        ps[i].run();
        if (ps[i].s < 0 || ps[i].f < 0||ps[i].y>fallY) {
            ps.splice(i, 1);
        }
    } //Particles in the background 
   
    //Lazers
    for(var i = lazers.length - 1; i >= 0; i--) {
        lazers[i].display(player);
        
        if(lazers[i].collision) {
            lazers.splice(i, 1);
        }
    }
    
    //Flying droids
    for(var i = flyingDroids.length - 1; i >= 0; i--){
        flyingDroids[i].run();
    }

    //Enemys
    for(var i = enemies.length - 1; i >= 0; i--){
        enemies[i].run();
        enemies[i].HitEnemy(P1);
        if(enemies[i].die){
            enemies.splice(i,1);
        }
    }
    
    //Lazer Beams
    for(var i = lazerBeams.length - 1; i >= 0; i--){
        lazerBeams[i].run();
    }

    //Minikits
    for(var i = minikits.length - 1; i >= 0; i--){
        minikits[i].run();
        
        if(collisionManager.rectRect(player, minikits[i])) {
            minikits[i].DieIt();
            
        }
        if(minikits[i].die){
            P1.screens = 7;
            P2.screens = 7;
            minikits.splice(i, 1);
            if(minikits.length === 0) {
                portal.active = true;
            }
            continue;
        }
    }
    
    //Switches (Buttons)
    for(var i = switches.length - 1; i >= 0; i--){
        switches[i].run();
    }

    //EXPLODING HEADS AND LEGS
    for(var i = bodyExplosions.length - 1; i >= 0; i--){
        bodyExplosions[i].draw();
        bodyExplosions[i].update();
        if(bodyExplosions[i].die===true){
            bodyExplosions.splice(i,1);
        }
    }

    //Objects  that need to be built 
    for(var i = buildLegos.length - 1; i >= 0; i--){
        buildLegos[i].update(player);
        if(buildLegos[i].die){
            buildLegos.splice(i, 1);
        }
    }
    
    //Bouncy legos that the buildLegos makes
    for(var i = bouncyLegos.length - 1; i >= 0; i--){
        bouncyLegos[i].draw();
        if(bouncyLegos[i].die){
            bouncyLegos.splice(i, 1);
        }
    }

    //blocks
    noStroke();
    for(var i = blocks.length - 1; i >= 0; i--) {
        var block = blocks[i];
        
        block.draw();
        
        if(block instanceof SlidingBlock || block instanceof FloorBlock) {
            block.move();
        }
        
        //added this
        if(block instanceof MoveableBlock) {
            block.fall();
        }
    }
    
    //coins
    for(var i = items.length - 1; i >= 0; i--) {
        if(!items[i].Collected){
            items[i].display(player);
        }
        
        if(items[i].collision) {
            items.splice(i, 1);
        }
    }

    //portal
    portal.draw();
    
    if(portal.active && collisionManager.rectRect(player, portal)) {
        this.level++;
        tr.push(Trans.new(2));
        if(this.level === this.levels.length) {
            scene = "finished";
        }
        else {
            this.build();
        }
    }

};
LevelManager.prototype.show = function(playr) {
    for (var i = ps.length - 1; i >= 0; i--) {
        
        if (ps[i].visible) {
            continue;
        }
        ps[i].looks();
    } //Particles in the background 
   

    //Lazers
    for(var i = lazers.length - 1; i >= 0; i--) {
        lazers[i].display(playr);
    }


    //Flying droids
    for(var i = flyingDroids.length - 1; i >= 0; i--){
        flyingDroids[i].draw();
    }

    //Enemys
    for(var i = enemies.length - 1; i >= 0; i--){
        enemies[i].show();
        enemies[i].HitEnemy(P2);
    }
    
    //Lazer Beams
    for(var i = lazerBeams.length - 1; i >= 0; i--){
        lazerBeams[i].draw();
    }
    
    //Minikits
    for(var i = minikits.length - 1; i >= 0; i--){
        minikits[i].draw();
        
        if(collisionManager.rectRect(playr, minikits[i])) {
            minikits[i].DieIt();
            
        }
    }

    //Switches (Buttons)
    for(var i = switches.length - 1; i >= 0; i--){
        switches[i].draw();
    }

    //EXPLODING HEADS AND LEGS
    for(var i = bodyExplosions.length - 1; i >= 0; i--){
        bodyExplosions[i].draw();
    }

    //Objects  that need to be built 
    for(var i = buildLegos.length - 1; i >= 0; i--){
        buildLegos[i].update(playr);
    }
    
    //Bouncy legos that the buildLegos makes
    for(var i = bouncyLegos.length - 1; i >= 0; i--){
        bouncyLegos[i].draw();
    }
        
    //blocks
    noStroke();
    for(var i = blocks.length - 1; i >= 0; i--) {
        blocks[i].draw();
    }
    
    //coins
    for(var i = items.length - 1; i >= 0; i--) {
        if(!items[i].Collected){
            items[i].display(playr);
        }
    }



    //portal
    portal.draw();
    
    if(portal.active && collisionManager.rectRect(playr, portal)) {
        this.level++;
        tr.push(Trans.new(2));
        if(this.level === this.levels.length) {
            scene = "finished";
        }
        else {
            this.build();
        }
    }

};
var levelManager = LevelManager.new();


/**********************************************/
//STAR WARS INTRO TEXT (ICE TO MEET YOU MADE THIS)//
/**********************************************/
var messages = [
    ["Episode XIII","","The Imperial base","","Han Solo","and Princess Leia","Are once again trapped","in a secret imperial base","Attempting to escape,","Han Solo tricked the ","The enemy into letting them","keep a box, little knowing","that it held the secret","to their plan....","-----","Collect all minikits to unlock","The portal, and continue on..."],
];

function StarWarsIntro(message,s){
    pushMatrix();
        translate(width/2,50);
        scale(s);
        textSize(10);
        pushMatrix();
            translate(-200,-150);
            fill(242, 165, 58);
            for(var j = 0; j < message.length; j++){
        
        
                for(var i = 1; i < message[j].length/2; i++){
                    pushMatrix();
                        translate(200-i*15,200);
                        scale(1,cos(3*i));
                        rotate(-3*i);
                        scale(2,1);
                        rotate(17.5*i/2/5*3);
                        textAlign(CENTER,CENTER);
                        text(message[j][floor(message[j].length/2)-i-1],0,0);
                    popMatrix();
                }
        
                for(var i = 1; i < message[j].length/2+1; i++){
                    pushMatrix();
                    translate(200+i*12,200);
                    scale(1,cos(3*i));
                    rotate(3*i);
                    scale(2,1);
                    rotate(-17.5*i/2/5*3);
                    textAlign(CENTER,CENTER);
                    text(message[j][floor(message[j].length/2)+i-1],0,0);
                    popMatrix();
                }
                
                pushMatrix();
                    translate(200,200);
                    scale(2,1);
                    text(message[j][floor(message[j].length/2)-1],0,0);
                popMatrix();
        
                translate(200,200);
                scale(1.1);
                translate(-200,-185);
            }
    
            
        popMatrix();
        
    popMatrix();    
}

function GameIntro(message) {
    this.message = message;
    this.size = 7;
    this.activated = false;
}
GameIntro.prototype.run = function(){
    starMenu.draw();
    StarWarsIntro(this.message,this.size);
    
    this.size*=0.994;
    
    if(this.size<0.3){
        tr.push(Trans.new(2));
        scene = "load";
    }


    if(keys[10]&&!this.activated){
        this.activated = true;
        tr.push(Trans.new(2));
        scene = "load";
    }
    else if(!keys[10]){
        this.activated = false;
    }

};
var GameIntro = GameIntro.new(messages[0]);


/**********************************************/
//MENU BUTTONS//
/**********************************************/
var singlePlay;
var moneymoney;
var ReturnComplete;
function Buttons(x,y,ID,thetext,customAction){
    this.x = x;
    this.y = y;
    this.ID = ID;
    
    this.activated = false;
    this.thetext = thetext;
    
    this.customAction = customAction;
    
}
Buttons.prototype.ActivateID = function(){
    switch(this.customAction){
        case "single":
            scene = "intro";
            GameIntro.size = 8;
            singlePlayer = true;
            tr.push(Trans.new(2));
            GameIntro.activated = true;
        break;
        
        case "multi":
            scene = "intro";
            GameIntro.size = 8;
            singlePlayer = false;
            GameIntro.activated = true;
            tr.push(Trans.new(2));
        break;
        
        case "setup":
            Section = 1;
            ButtonOver = 1;
            moneymoney.activated = true;
        break;
        
        case "Completers":
            Section = 2;
            ButtonOver = 1;
            ReturnComplete.activated = true;
        break;
        
        case "sound":
            if(sound){
            
                sound = false;
            }
            else{
                sound = true;
            }
        break;
        case "Return":
            Section = 0;
            ButtonOver = -10;
            singlePlay.activated = true;
        break;
        case "invis":
            if(invinsibility){
            
                invinsibility = false;
            }
            else{
                invinsibility = true;
            }
        break;
        case "money":
            if(infiniteMoney){
            
                infiniteMoney = false;
            }
            else{
                infiniteMoney = true;
            }
        break;
        case "tips":
            if(Tipsandstuff){
            
                Tipsandstuff = false;
            }
            else{
                Tipsandstuff = true;
            }
        break;
        
    }
};
Buttons.prototype.draw = function(){
    textAlign(CENTER,CENTER);
    fill(212, 142, 12);
    textSize(30);
    text(this.thetext,this.x,this.y);
    
    if(ButtonOver === this.ID){
        fill(247, 229, 195);
        text(this.thetext,this.x,this.y);
    }
       
    if(ButtonOver === this.ID&&keys[10]&&!this.activated || ButtonOver === this.ID&&keys[32]&&!this.activated){
        this.activated = true;
        this.ActivateID();
    }
    else if(!keys[10] && !keys[32]){
        this.activated = false;
    }
    
    if(this.customAction === "sound"){
        this.thetext = "Sound : "+sound;
    }
    
    if(this.customAction === "invis"){
        this.thetext = "Invincibility : "+invinsibility;
    }
    
    if(this.customAction === "money"){
        this.thetext = "Infinite Money : "+infiniteMoney;
    }
    
    if(this.customAction === "tips"){
        this.thetext = "Tips : "+Tipsandstuff;
    }
    
};
var singlePlay = Buttons.new(width/2,350,1,"Single-Player","single");
var MultiPlayer = Buttons.new(width/2,400,2,"Multi-Player","multi");
var Setup = Buttons.new(width/2,450,3,"Setup","setup");
var Completer = Buttons.new(width/2,500,4,"Completers","Completers");
var Returnit = Buttons.new(width/2,580,5,"Return","Return");
var ReturnComplete = Buttons.new(width/2,580,1,"Return","Return");
var Tippys = Buttons.new(width/2,500,4,"Tips","tips");
var TurnSound = Buttons.new(width/2,450,3,"as","sound");
var invinsib = Buttons.new(width/2,400,2,"as","invis");
var moneymoney = Buttons.new(width/2,350,1,"as","money");
//Invinsibility on or off
var invinsibility = false;
//Infinite money on or off
var infiniteMoney = false;
var Tipsandstuff;

function instructions() {
    pushMatrix();
        translate(0, instruct.yoff);
        
        pushStyle();
            noStroke();
            fill(31, 31, 31, 150);
            rect(width/2 - 300, 0, 600, 600);
            quad(width/2 - 95, 600, width/2 + 95, 600, width/2 + 85, 625, width/2 - 85, 625);
            fill(196, 196, 196);
            quad(width/2 - 85, 575, width/2 + 85, 575, width/2 + 95, 600, width/2 - 95, 600);
            textAlign(CENTER, TOP);
            fill(255);
            textSize(11);
            text("Press H to show instructions", width / 2, 607);
            fill(64);
            text("Press H to hide instructions", width / 2, 583);
            fill(255);
            textSize(40);
            text("INSTRUCTIONS", width / 2, 30);
            
            textSize(15);
            text("PLAYER 1\n------------------\nMove Left: a\nMove Right: d\nJump: w\nBuild: s\nShoot/Swing Lightsaber: SPACE\n\nPLAYER 2\n------------------\nMove Left: LEFT\nMove Right: RIGHT\nJump: UP\nBuild: DOWN\nShoot/Swing Lightsaber: SHIFT\n\nOTHER\n------------------\nSwap Characters (Single Player Mode): 1 and 2\nReset Level: r", width / 2, 120);
        popStyle();
    popMatrix();
    
    if(instruct.active) {
        instruct.yoff = ceil(lerp(instruct.yoff, 0, 0.1));
    }
    else {
        instruct.yoff = floor(lerp(instruct.yoff, -600, 0.1));
    }
}


/**********************************************/
//GAMEPLAY SCENES (WITH MENU)//
/**********************************************/
function play() {
    background(186, 186, 186);
    if(levelManager.background === 0){
    image(images.backLeft,random(-P1.screens,P1.screens),random(-P1.screens,P1.screens));
    }
    if(levelManager.background === 1){
    image(images.Bck2,random(-P1.screens,P1.screens),random(-P1.screens,P1.screens));
    }
    if(levelManager.background === 3){
    image(images.Bck3,random(-P1.screens,P1.screens),random(-P1.screens,P1.screens));
    }    
    pushMatrix();
        cam1.follow(P1);
        translate(random(-P1.screens,P1.screens),random(-P1.screens,P1.screens));
        P1.screens = lerp(P1.screens,0,0.3);
        P2.screens = lerp(P2.screens,0,0.3);
    
        P1.run();
        
        levelManager.draw(P1);

        if(!singlePlayer){
            if(!P2.die){
                P2.show();
            }
            cam1.get(P1, P2);
        }
        else{
           P2.x = -2000; 
        }
    popMatrix();

    if(!singlePlayer){
        if(levelManager.background === 0){
            image(images.backRight,random(-P2.screens,P2.screens),random(-P2.screens,P2.screens));
        }
        if(levelManager.background === 1){
            image(images.Bck2,random(-P2.screens,P2.screens),random(-P2.screens,P2.screens));
        }
        if(levelManager.background === 3){
    image(images.Bck3,random(-P2.screens,P2.screens),random(-P2.screens,P2.screens));
    }  
        pushMatrix();
            translate(width / 4, 0);
        
            cam2.follow(P2);

            if(!P1.die){
                P1.show();
            }
            P2.run();
            
            levelManager.show(P2);
        popMatrix();
        
        cam1.display(0, 0, P1, P2);  
    
        fill(0, 0, 0);
        rectMode(CENTER);
        rect(width / 2, height / 2, 15, height);
        
        P2.overlay1(width-60,"P2");
        P2.overlay2(60,"P2");  
    }

    //coins
    for(var i = items.length - 1; i >= 0; i--) {
        if(items[i].Collected){
            items[i].display();
        }
    }
    
    fill(242, 228, 242);
   // text(round(P1.x)+'\n'+round(P1.y),100,60);
    
    P1.overlay1(60,"P1");
    P1.overlay2(60,"P1");
    
    pushStyle();
        //minikits to collect
        textAlign(CENTER, TOP);
        textSize(25);
        fill(255, 200);
        text("MINIKITS: " + minikits.length, width / 2, 30);
    popStyle();
    
    if(singlePlayer) {
        if(P1.character_type !== P1.Char[1] && keys[49]) { //1 luke
            P1.character_type = P1.Char[1];
            for(var i = 0;i<50;i++){
            ps.push(p_s.new(P1.x+random(0,P1.w),P1.y+random(0,P1.h),random(1,15),"e",random(-4,4),random(-3,3),0,1.3,0,2,color(53, 184, 53),255,false,false,false,false));
            }
        }
        else if(P1.character_type !== P1.Char[0] && keys[50]) { //2 hans_solo
            P1.character_type = P1.Char[0];
            for(var i = 0;i<50;i++){
            ps.push(p_s.new(P1.x+random(0,P1.w),P1.y+random(0,P1.h),random(1,15),"e",random(-4,4),random(-3,3),0,1.3,0,2,color(64, 153, 255),255,false,false,false,false));
            }
        }
        
        
        
        if(P1.ableBuild){
            Presskey(width/2,height-200,0.8,color(204, 204, 204),"S","build");
        }
    }
    else{
        
        if(P1.character_type !== P1.Char[1] && keys[49]) { //1 luke
            P1.character_type = P1.Char[1];
            P2.character_type = P2.Char[0];
            for(var i = 0;i<50;i++){
            ps.push(p_s.new(P1.x+random(0,P1.w),P1.y+random(0,P1.h),random(1,15),"e",random(-4,4),random(-3,3),0,1.3,0,2,color(53, 184, 53),255,false,false,false,false));
            }
        }
        else if(P1.character_type !== P1.Char[0] && keys[50]) { //2 hans_solo
            P1.character_type = P1.Char[0];
            P2.character_type = P2.Char[1];
            for(var i = 0;i<50;i++){
            ps.push(p_s.new(P1.x+random(0,P1.w),P1.y+random(0,P1.h),random(1,15),"e",random(-4,4),random(-3,3),0,1.3,0,2,color(64, 153, 255),255,false,false,false,false));
            }
        }
        
        if(P1.ableBuild){
            Presskey(width/4,height-200,0.8,color(204, 204, 204),"S","build");
        } 
        if(P2.ableBuild){
            Presskey(width-width/4,height-200,0.8,color(204, 204, 204),"V","Down Arrow to build");
        } 
    }


    if(keys[82]&&tr.length<1) { //r (reset level)
        levelManager.build();
        tr.push(Trans.new(2));
    }
    
    //show help when press h
    if((instruct.yoff === 0 || instruct.yoff === -600) && (keys.h || keys.H)) {
        instruct.active = !instruct.active;
    }
    
    // if(instruct.yoff > -600) {
        instructions();
    // }
    
}

function finished() {
    background(186, 186, 186);
    image(images.backLeft,random(-P1.screens,P1.screens),random(-P1.screens,P1.screens));
    
    pushStyle();
        textAlign(CENTER, TOP);
        fill(255, 200);
        textSize(50);
        text("COMPLETED", width / 2, 50);
        textSize(25);
        text("Congratulations, you completed all the levels\n\nAn updated version of this game is still being developed so stay tuned.", width / 2, 200);
    popStyle();
}

function Intro(){
    this.fade = -100;
    this.wordTime = 0;
    this.showOthers = false;
    this.scaleSize = 6;
    
    this.startedIt = false;
    
    this.showThing = 0;
}
Intro.prototype.draw = function(){
    this.wordTime +=0.02;
    textSize(11);
    if(!this.showOthers){
        if(this.fade<255&&this.wordTime<4){
            this.fade +=3;
        }
        else{
            this.fade-=4;
        }

        textFont(createFont("Arial"));
        textAlign(CENTER);
        fill(112, 195, 255,this.fade);
        textSize(40);
        text("A long time ago in a galaxy,\n far far away...                      ",width/2,height/2);

        if(this.wordTime>6){
            this.showOthers = true;
        }
    }

    if(this.showOthers){
        if(this.scaleSize>1){
            this.scaleSize-=0.06;
        }
        pushMatrix();
            translate(width/2,170-this.scaleSize*20);
            scale(this.scaleSize);
            translate(0,-170);
            STARLOGO(120,180);
            Lego_Logo_Outline(-190,180,0.6);
        popMatrix();    
    }
    
    if(this.scaleSize<1.4){
      //  
        if(!this.startedIt){
            rectMode(CORNER);
            if(this.showThing<40){
                this.showThing+=2;
            }
            
            for(var i = 0;i<this.showThing;i++){
                fill(87, 87, 87,5);
                noStroke();
                rect(0,height-150,width,-i);
                rect(0,height-150,width,i);
            }

            textFont(createFont("Arial Italic"));
            textAlign(CENTER,CENTER);
            fill(171, 171, 171);
            textSize(this.showThing/2);
            text("Press Enter",width/2,height-150);            
                
            if(keys[10] || keys[32]){
                this.startedIt = true;
                singlePlay.activated = true;    
            }
        }
    }
    else if(keys[10]){
        this.wordTime = 8;
        this.scaleSize = 1;
    }
    //this.startedIt = true;
};
var intro = new Intro();

function menu() {
    starMenu.draw();
    intro.draw();
    
    if(intro.startedIt)    {
        switch(Section){
            case 0:
                ButtonOver = constrain(ButtonOver,1,4);
                
                singlePlay.draw();
                MultiPlayer.draw();
                Setup.draw();
               Completer.draw();
            break;
            case 1:
                ButtonOver = constrain(ButtonOver,1,5);
                Returnit.draw();
                TurnSound.draw();
                invinsib.draw();
                moneymoney.draw();
                Tippys.draw();
            break;
            case 2:
                ButtonOver = constrain(ButtonOver,1,1);
                for (var i = 0; i < Comp.length; i++) {
                    for (var j = 0; j < Comp[i].length; j++) {
                        textAlign(CENTER,CENTER);
                        fill(212, 142, 12);
                        textSize(20);
                        text(Comp[i][j],width/2+j*120 -Comp[i].length*48,height/2+i*70);    
                    }
                }
                ReturnComplete.draw();
            break;
        }
    }    
}


/**********************************************/
//DRAW FUNCTION//
/**********************************************/
draw = function(){
    switch(scene) {
        case "menu":
            menu();
            break;
        case "intro":
            GameIntro.run();
            break;    
        case "load":
            imageLoader.load();
            break;
        case "play":
            play();
            break;
        case "finished":
        finished();
        break;
    }
    
    for(var i = tr.length-1;i>=0;i--){
        tr[i].display();
        tr[i].update();
        if(tr[i].die){
            tr.splice(i,1);
        }
    }
};
if(width < 1195 || width > 1205 || height < 595 || height > 605) {
    println("Please use one of the URLs below to view this game:\nWith code editor:\nhttps://www.khanacademy.org/cs/lego-star-wars/5027089288839168?width=1200&height=600\nWithout code editor:\nhttps://www.khanacademy.org/cs/lego-star-wars/5027089288839168?width=1200&height=600&editor=no");

}
