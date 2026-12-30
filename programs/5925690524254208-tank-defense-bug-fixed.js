/**
Im sorry everyone, the bug is fixed now.

Hey guys, this is my third (lame) game, Tank Defense. ;P

First of all, a big thanks to everyone who gave me advice and help on some of my first programs when I started coding.

This is my biggest game so far, with over 1100 lines!

I tried to focus on cool and realistic graphics in this game, but as you can see that is not necessarily my gifting.

I was planning to make my logo and put it in the intro, but the game took longer to make than I expected, so that wasn't possible. 

Btw, I just released my logo and sub page. check them out!

Enjoy!

First day: top row of hotlist! wow! first time for me.

Second day: Second on hotlist! Let's go!

Second day: First on hotlist! Yay! Thanks guys!

DON'T ASK TO BE ON THE LB, I HAVE CEASED UPDATING IT. THANK YOU.

**/

//key functions and array
var keys = [];
keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;
};
//a var lol
var scene;
//making a desert background
var bg= function(xOff){
    noStroke();
    var xoff = 0.0;
    for (var x = 0; x <= 1000; x+=10) {
        var yoff = 0.0;
        for (var y = 0; y <= 700; y+=10) {
            var bright = map(noise(xoff, yoff), 0, 1, 0, 255);
            fill(bright+30, bright, bright-50);
            rect(x, y, 10, 10);
            yoff += 0.09;
        }
        xoff += xOff;
    }
};
//player Object-Oriented Programming
var AAT = function(){
    this.x = 100;
    this.y = 600/2;
    this.speed = 5;
    this.w = 30;
    this.h = 85;
    this.health = 100;
    this.baseHealth = 200;
    this.damage = 20;
    this.kills = 0;
    this.money = 0;
    this.reload = 30;
};
AAT.prototype.draw = function() {
    pushMatrix();
    strokeWeight(1);
    stroke(22, 77, 0);
        translate(this.x, this.y);
        rectMode(CENTER);
        //track guards
        fill(24, 94, 0);
        rect(-20, -1, 13, 86, 3);
        fill(21, 77, 0);
        rect(20, -1, 13, 86, 3);
        //main body
        fill(23, 92, 0);
        rect(0, 5, 42, 62);
        rect(0, 5, 30, 50);
        fill(19, 74, 0);
        rect(0, -34, 27, 17);
        fill(17, 66, 0);
        rect(0, 38, 27, 5);
        fill(20, 71, 1);
        quad(-20, -25, -13, -18, -13, 30, -20, 36);
        fill(15, 56, 0);
        quad(21, -25, 13, -18, 13, 30, 21, 36);
        fill(19, 74, 0);
        quad(21, -25, 13, -19, -13, -19, -20, -25);
        fill(17, 66, 0);
        quad(21, 36, 13, 29, -13, 29, -20, 36);
        //turret
        fill(32, 110, 0);
        rect(0, 5, 35, 30, 15);
        ellipse(-5, 0, 9, 9);
        fill(31, 110, 0);
        rect(16, 5, 9, 8, 10);
        fill(27, 97, 0);
        rect(41, 5, 50, 4, 5);
        fill(39, 130, 0);
        rect(65, 5, 9, 6, 5);
        fill(7, 23, 0);
        stroke(0);
        ellipse(69, 5, 1, 3);
        noStroke();
        //healthbar
        fill(255, 0, 0);
        stroke(179, 48, 48);
        rect(1, -60, this.health, 5, 1);
        noStroke();
        noFill();
    popMatrix();
};
AAT.prototype.move = function(){
    if(keys[DOWN]){this.y = constrain(this.y+this.speed, 40, 600-40);}
    if(keys[UP]){this.y = constrain(this.y-this.speed, 40, 600-40);}
};
var a = new AAT();
//enemy tank Object-Oriented Programming
var Enemy = function(x, y){
    this.x = width;
    this.y = random(20, 560);
    this.vx = random(1.2, 2.4);
    this.w = 60;
    this.h = 38;
    this.opacity = 255;
    this.health = 100;
    this.damage = 5;
};
Enemy.prototype.draw = function() {
    pushMatrix();
    rectMode(CORNER);
    translate(this.x, this.y);
    noFill();
    stroke(100, 79, 35, this.opacity);
    //main body
    fill(56, 56, 56, this.opacity);
    rect(-2, 0, 64, 22, 2);
    fill(92, 92, 92, this.opacity);
    rect(0, -8, 60, 8, 3);
    fill(74, 74, 74, this.opacity);
    rect(0, 22, 60, 8, 3);
    fill(51, 51, 51, this.opacity);
    quad(5, -3, 13, 4, 13, 19, 5, 26);
    fill(97, 97, 97, this.opacity);
    quad(5, -3, 13, 4, 48, 4, 56, -3);
    fill(41, 41, 41, this.opacity);
    quad(48, 4, 56, -3, 56, 26, 48, 19);
    fill(18, 18, 18, this.opacity);
    quad(5, 26, 13, 20, 48, 20, 56, 26);
    //turret
    fill(97, 97, 97, this.opacity);
    rect(21, -1, 29, 24, 2);
    fill(0, 0, 0, this.opacity);
    ellipse(43, 7, 8, 8);
    fill(66, 66, 66, this.opacity);
    rect(31, 5, 10, 2);
    fill(41, 41, 41, this.opacity);
    quad(22, 0, 16, 6, 16, 18, 22, 23);
    fill(66, 66, 66, this.opacity);
    quad(16, 8, 16, 16, 9, 14, 9, 10);
    stroke(59, 59, 59, this.opacity);
    fill(77, 77, 77, this.opacity);
    rect(-37, 10, 46, 3);
    rectMode(CENTER);
    fill(82, 82, 82, this.opacity);
    rect(-40, 11, 5, 5);
    rectMode(CORNER);
    noFill();
    noStroke();
    rect(0, -8, this.w, this.h);
    rectMode(CENTER);
    popMatrix();
};
Enemy.prototype.move = function() {
    this.x-=this.vx;
    if(this.x < 500){
        if(this.y>45&&this.y<185){
            this.y+=this.vx;
        }
        if(this.y>395&&this.y<535){
            this.y+=this.vx;
        }
    }
};
//game over boolean
var gameO = false;
//functions for ally tanks
var Ally = function(x, y){
    this.x = x;
    this.y = y;
    this.damage = 20;
    this.health = 100;
    this.w = 60;
    this.h = 38;
    this.opacity = 255;
    this.vx = 5;
    this.ty = 1000;
};
Ally.prototype.draw = function() {
    pushMatrix();
    rectMode(CORNER);
    translate(this.x, this.y);
    noFill();
    stroke(79, 79, 79, this.opacity);
    //main body
    fill(100, 90, 66, this.opacity);
    rect(-2, 0, 64, 22, 2);
    fill(129, 102, 70, this.opacity);
    rect(0, -8, 60, 8, 3);
    fill(115, 98, 61, this.opacity);
    rect(0, 22, 60, 8, 3);
    fill(115, 85, 36, this.opacity);
    quad(5, -3, 13, 4, 13, 19, 5, 26);
    fill(120, 95, 46, this.opacity);
    quad(5, -3, 13, 4, 48, 4, 56, -3);
    fill(95, 75, 46, this.opacity);
    quad(48, 4, 56, -3, 56, 26, 48, 19);
    fill(100, 85, 36, this.opacity);
    quad(5, 26, 13, 20, 48, 20, 56, 26);
    //turret
    fill(110, 105, 42, this.opacity);
    rect(12, -1, 29, 24, 2);
    fill(0, 0, 0, this.opacity);
    ellipse(22, 7, 8, 8);
    fill(66, 66, 66, this.opacity);
    rect(23, 5, 10, 2);
    fill(110, 83, 46, this.opacity);
    quad(42, 0, 49, 6, 49, 18, 42, 23);
    fill(115, 91, 46, this.opacity);
    quad(49, 8, 49, 16, 57, 14, 57, 10);
    stroke(90, 70, 39, this.opacity);
    fill(130, 105, 46, this.opacity);
    rect(57, 10, 46, 3);
    rectMode(CENTER);
    fill(100, 105, 46, this.opacity);
    rect(105, 11, 5, 5);
    rectMode(CORNER);
    noFill();
    noStroke();
    rect(0, -8, this.w, this.h);
    rectMode(CENTER);
    popMatrix();
};
//negative and positive step sizes
var nYSS;
var pYSS;
Ally.prototype.move = function(){
    if(this.y<75){
        nYSS = -4;
        pYSS = 5;
    }else if(this.y>=425){
        nYSS = -5;
        pYSS = 4;
    }else if(this.y>=75&&this.y<425){
        nYSS = -5;
        pYSS = 6;
    }
    var yStepSize = map(noise(this.ty), 0, 1, nYSS, pYSS);
    if(gameO === false){
        this.y = constrain(this.y+yStepSize, 0, height-100);
    }
    this.ty += 0.01;
};

//arrays for bullets, allies and enemies
var allies = [];
var tanks = [];
var bullets = [];
//how often an enemy appears
var eF = 220;
//button objects and functions
var speedUB1 = {
    x:200,
    y:610,
    l:'+1 speed',
    price:30,
    used:false
};
var speedUB2 = {
    x:200,
    y:655,
    l:'+2 more speed',
    price:50,
    used:false
};
var reloadUB1 = {
    x:400,
    y:610,
    l:'+5 reload',
    price:50,
    used:false
};
var reloadUB2 = {
    x:400,
    y:655,
    l:'+8 more reload',
    price:80,
    used:false
};
var playerHealthUB = {
    x:600,
    y:610,
    l:'+50% player health',
    price:100,
    used:false
};
var baseHealthUB = {
    x:600,
    y:655,
    l:'+20% base health',
    price:150,
    used:false,
};
var allyUB1 = {
    x:800,
    y:610,
    l:'An ally tank',
    price:200,
    used:false,
};
var allyUB2 = {
    x:800,
    y:655,
    l:'Another ally tank',
    price:250,
    used:false,
};
var backBtn = {
    x:(width/2)-32,
    y:600,
    l:'Back', 
    used:false,
    price:0
};
var isMouseIn = function(btn) {
    return (mouseX >= btn.x &&
            mouseX <= (btn.x+100) &&
            mouseY >= btn.y && 
            mouseY <= (btn.y+32));
};
var drawBtn = function(btn){
    if(btn.used === false){
        if(isMouseIn(btn)){
            fill(135);
        }else{
            fill(145);
        }
    }else{fill(115);}
    strokeWeight(1);
    stroke(88);
    rect(btn.x, btn.y, 106, 32, 5);
    if(scene!=='game'){
        textSize(18);
    }else{
    textSize(13);
    }
    fill(59, 59, 59);
    if(a.money>=btn.price){
        fill(59);
    }else{
        fill(168, 52, 52);
    }
    if(scene ==='how'||scene === 'leaderboard'){
        translate(0, 6);
    }
    text(btn.l, btn.x+53, btn.y+9);
    if(scene === 'game'){
        textSize(11);
        text("Cost: "+ btn.price, btn.x+53, btn.y+25);
    if(scene ==='how'||scene === 'leaderboard'){
        translate(0, -6);
    }
    }
};
//scene functions
var Menu = function(){
    scene = 'menu';
};
var o = 255;
var Game = function(){
    scene = 'game';
};
var Defeated = function(){
    gameO = true;
};
var How = function(){
    scene = 'how';
    bg(0.07);
    fill(50, 50, 50, 60);
    rect(100, 200, 800, 350, 5);
    rect(97, 197, 806, 356, 5);
    textSize(19);
    textAlign(CENTER);
    fill(105);
    text("Welcome to Tank Defense.\nYou are the commander of a large battle tank, defending\na key military base against enemy light tanks.\nHowever, due to a problem with your communications system,\nyou can not call for reinforcements from the relatively nearby base.\nAs you fight, you can purchase upgrades for your tank\nfrom the shop, using the money you gain from destroying enemy tanks.\nYou may also hire military contractor tanks(mercenaries)\nto help you, but they are expensive.\nIf you let enough enemies through to the base,\nit will be taken, so defend it at all costs!\nUse the SPACEBAR to fire missiles,\nand the UP and DOWN arrow keys to move.", 499, 239);
    fill(0);
    text("Welcome to Tank Defense.\nYou are the commander of a large battle tank, defending\na key military base against enemy light tanks.\nHowever, due to a problem with your communications system,\nyou can not call for reinforcements from the relatively nearby base.\nAs you fight, you can purchase upgrades for your tank\nfrom the shop, using the money you gain from destroying enemy tanks.\nYou may also hire military contractor tanks(mercenaries)\nto help you, but they are expensive.\nIf you let enough enemies through to the base,\nit will be taken, so defend it at all costs!\nUse the SPACEBAR to fire missiles,\nand the UP and DOWN arrow keys to move.", 500, 240);
};
var LB = function(){
    scene = 'leaderboard';
    bg(0.07);
    fill(50, 50, 50, 60);
    rect(100, 200, 800, 350, 5);
    rect(97, 197, 806, 356, 5);
    textSize(25);
    textAlign(CORNER);
    fill(105);
    text("General: James H-164 kills\nLieutenant General: Falconer3-147 kills\nMajor General: AEYandell-136 kills\nBrigadier General: Chris Studios-129 kills\nColonel: 25mentni-128 kills\nLieutenant Colonel: Bladesmith-127 kills\nMajor: 16733-121 kills\nCaptain: Kunal Sharma-113 kills\nFirst Lieutenant: Andrew Wu-110 kills\nSecond Lieutenant: VEXCESS-108 kills", 149, 249);
    fill(0);
    text("General: James H-164 kills\nLieutenant General: Falconer3-147 kills\nMajor General: AEYandell-136 kills\nBrigadier General: Chris Studios-129 kills\nColonel: 25mentni-128 kills\nLieutenant Colonel: Bladesmith-127 kills\nMajor: 16733-121 kills\nCaptain: Kunal Sharma-113 kills\nFirst Lieutenant: Andrew Wu-110 kills\nSecond Lieutenant: VEXCESS-108 kills", 150, 250);
};
//james h 164, chris studios 129
draw = function() {
    /**if(scene === 'thumbnail'){
        bg(0.03);
        for(var i = 0; i <= height; i++){
            var c1 = color(88, 134, 214);
            var c2 = color(189, 182, 140, 30);
            noStroke();
            fill(lerpColor(c1, c2, i/(615)));
            rect(0, i, width, 1);
        }
        
        pushMatrix();
        translate(-250,-210);
        scale(1.15);
            //the barriers
            fill(107, 45, 23);
            rotate(5);
            rect(285, 535, 7, 40);
            rect(317, 535, 7, 40);
            rect(347, 535, 7, 40);
            fill(107, 42, 14);
            strokeWeight(1);
            stroke(97, 23, 23);
            rect(270, 548, 100, 9);
            rotate(-10);
            noStroke();
            rect(595, 607, 7, 40);
            rect(631, 607, 7, 40);
            rect(666, 607, 7, 40);
            stroke(97, 23, 23);
            strokeWeight(1);
            rect(585, 620, 100, 9);
            rotate(5);
            //dirt track
            stroke(143, 132, 79, 130);
            strokeWeight(8);
            noFill();
            beginShape();
                vertex(313, 606);
                vertex(317, 619);
                vertex(317, 633);
                vertex(328, 672);
                vertex(340, 703);
            endShape();
            strokeWeight(15);
            beginShape();
                vertex(629, 562);
                vertex(603, 570);
                vertex(588, 586);
                vertex(574, 614);
                vertex(571, 640);
                vertex(575, 670);
                vertex(566, 703);
            endShape();
            strokeWeight(12);
            beginShape();
                vertex(573, 546);
                vertex(535, 570);
                vertex(525, 586);
                vertex(511, 614);
                vertex(511, 640);
                vertex(512, 684);
                vertex(505, 703);
            endShape();
            strokeWeight(9);
            beginShape();
                vertex(372, 546);
                vertex(394, 570);
                vertex(406, 586);
                vertex(418, 614);
                vertex(431, 640);
                vertex(439, 659);
                vertex(440, 703);
            endShape();
            strokeWeight(11);
            beginShape();
                vertex(317, 546);
                vertex(330, 570);
                vertex(347, 586);
                vertex(373, 614);
                vertex(375, 640);
                vertex(386, 676);
                vertex(397, 703);
            endShape();
            beginShape();
                vertex(466, 604);
                vertex(467, 640);
                vertex(460, 676);
                vertex(460, 703);
            endShape();
            beginShape();
                vertex(225, 604);
                vertex(244, 599);
                vertex(273, 607);
                vertex(291, 602);
                vertex(306, 611);
            endShape();
            beginShape();
                vertex(637, 605);
                vertex(656, 595);
                vertex(685, 592);
                vertex(703, 595);
                vertex(732, 585);
            endShape();
            strokeWeight(3);
            stroke(130, 112, 45, 100);
            beginShape();
                vertex(313, 606);
                vertex(317, 619);
                vertex(317, 633);
                vertex(328, 672);
                vertex(340, 703);
            endShape();
            strokeWeight(4);
            beginShape();
                vertex(629, 562);
                vertex(603, 570);
                vertex(588, 586);
                vertex(574, 614);
                vertex(571, 640);
                vertex(575, 670);
                vertex(566, 703);
            endShape();
            strokeWeight(3);
            beginShape();
                vertex(573, 546);
                vertex(535, 570);
                vertex(525, 586);
                vertex(511, 614);
                vertex(511, 640);
                vertex(512, 684);
                vertex(505, 703);
            endShape();
            beginShape();
                vertex(372, 546);
                vertex(394, 570);
                vertex(406, 586);
                vertex(418, 614);
                vertex(431, 640);
                vertex(439, 659);
                vertex(440, 703);
            endShape();
            beginShape();
                vertex(317, 546);
                vertex(330, 570);
                vertex(347, 586);
                vertex(373, 614);
                vertex(375, 640);
                vertex(386, 676);
                vertex(397, 703);
            endShape();
            beginShape();
                vertex(466, 600);
                vertex(467, 640);
                vertex(460, 676);
                vertex(460, 703);
            endShape();
            stroke(117, 111, 48);
            beginShape();
                vertex(225, 601);
                vertex(244, 596);
                vertex(273, 604);
                vertex(291, 599);
                vertex(306, 608);
            endShape();
            beginShape();
                vertex(637, 602);
                vertex(656, 592);
                vertex(685, 588);
                vertex(703, 591);
                vertex(734, 583);
            endShape();
            strokeWeight(1);
            //the tank
            stroke(61, 34, 13);
            fill(50);
            rotate(-41);
            rect(-56, 689, 15, 67, 10);
            rect(-13, 718, 15, 67, 10);
            rotate(41);
            noStroke();
            fill(0, 60);
            quad(414, 562, 448, 632, 524, 615, 513, 596);
            quad(488, 623, 498, 643, 502, 641, 492, 622);
            fill(55, 94, 41);
            quad(515, 592, 463, 589, 502, 583, 465, 543);
            fill(60, 122, 39);
            quad(427, 544, 465, 589, 451, 589, 413, 546);
            fill(56, 79, 47);
            quad(508, 593, 461, 544, 461, 541, 515, 580);
            fill(72, 128, 53);
            quad(502, 582, 461, 540, 473, 539, 515, 580);
            fill(66, 102, 52);
            quad(462, 584, 495, 579, 506, 593, 467, 598);
            fill(54, 74, 47);
            quad(450, 589, 454, 600, 467, 598, 463, 587);
            fill(65, 94, 55);
            quad(501, 582, 506, 593, 519, 591, 515, 580);
            fill(54, 77, 45);
            quad(454, 600, 411, 551, 414, 546, 450, 588);
            fill(66, 102, 52);
            quad(454, 586, 508, 578, 499, 569, 456, 575);
            fill(59, 128, 53);
            quad(456, 575, 499, 569, 466, 539, 428, 543);
            fill(55, 82, 45);
            quad(454, 586, 457, 574, 428, 543, 421, 549);
            translate(0, -12);
            rotate(-40);
            fill(65, 102, 50);
            ellipse(-8, 734, 33, 37);
            fill(71, 130, 64);
            ellipse(-7, 732, 31, 36);
            stroke(45, 89, 37);
            rotate(-15);
            ellipse(-188, 704, 7, 8);
            rotate(20);
            fill(65, 107, 50);
            rect(54, 736, 7, 8, 5);
            fill(75, 122, 60);
            rect(56, 739, 3, 40, 5);
            rect(55, 774, 5, 8, 5);
            fill(20);
            rect(56, 778, 3, 3, 5);
        popMatrix();
        
        
        textFont(createFont("Times New Roman Bold"));
        textAlign(CENTER, CENTER);
        
        pushMatrix();
        translate(0,70);
            noStroke();
            fill(100);
            rect(50, 30, 502, 121);
            for(var i = 32; i <= 148; i+=1){
                var c1 = color(180);
                var c2 = color(20);
                noStroke();
                fill(lerpColor(c1, c2, i/(350)));
                rect(52, i, 498, 1);
            }
            
            pushMatrix();
            scale(1,2.5);
                textSize(50);
                fill(75);
                text("TANK", 130, 35);
                text("DEFENSE", 425, 35);
            popMatrix();
            
            textFont(createFont("Times New Roman Italic"));
            textSize(40);
            fill(75);
            text("By Falconer3 ₮he ⋐ool ↁude", 300, 180);
            textFont(createFont("Times New Roman Bold"));
        
            
            // missile graphic
            rect(220, 73, 60, 40);
            rect(210, 73, 6, 40);
            arc(280, 93, 40, 40, -90, 90);
        popMatrix();
    }**/
    if(scene === 'menu'){
        bg(0.03);
        fill(94, 81, 49, 30);
        for(var i = 0; i <= height; i++){
            var c1 = color(88, 134, 214);
            var c2 = color(189, 182, 140, 30);
            noStroke();
            fill(lerpColor(c1, c2, i/(615)));
            rect(0, i, width, 1);
        }
        if(mouseX>140&&mouseX<425&&mouseY>200&&mouseY<300){
            fill(135); 
            cursor(CROSS);
        }else{
            fill(125); 
            cursor(ARROW);
        }
        stroke(97, 97, 97);
        strokeWeight(3);
        pushMatrix();
        translate(60, 0);
        rect(100, 200, 200, 100);
        rect(80, 200, 10, 100);
        rect(90, 215, 10, 70);
        translate(-1, 0);
        beginShape();
        curveVertex(300, 200);
        curveVertex(300, 200);
        curveVertex(330, 210);
        vertex(355, 230);
        vertex(365, 250);
        vertex(355, 270);
        curveVertex(330, 290);
        curveVertex(300, 300);
        curveVertex(300, 300);
        endShape();
        fill(90);
        textFont(createFont("Times New Roman"));
        textAlign(CENTER, CENTER);
        textSize(30);
        text("Instructions", 215, 250);
        popMatrix();
        
        if(mouseX>580&&mouseX<865&&mouseY>200&&mouseY<300){
            fill(135); 
            cursor(CROSS);
        }else{
            fill(125);
        }
        pushMatrix();
        translate(500, 0);
        rect(100, 200, 200, 100);
        rect(80, 200, 10, 100);
        rect(90, 215, 10, 70);
        translate(-1, 0);
        beginShape();
        curveVertex(300, 200);
        curveVertex(300, 200);
        curveVertex(330, 210);
        vertex(355, 230);
        vertex(365, 250);
        vertex(355, 270);
        curveVertex(330, 290);
        curveVertex(300, 300);
        curveVertex(300, 300);
        endShape();
        fill(90);
        textFont(createFont("Times New Roman"));
        textAlign(CENTER, CENTER);
        textSize(30);
        text("Hall of\nHeroes", 215, 250);
        popMatrix();
        
        if(mouseX>330&&mouseX<615&&mouseY>345&&mouseY<445){
            fill(135); 
            cursor(CROSS);
        }else{
            fill(125);
        }
        pushMatrix();
        translate(250, 145);
        rect(100, 200, 200, 100);
        rect(80, 200, 10, 100);
        rect(90, 215, 10, 70);
        translate(-1, 0);
        beginShape();
        curveVertex(300, 200);
        curveVertex(300, 200);
        curveVertex(330, 210);
        vertex(355, 230);
        vertex(365, 250);
        vertex(355, 270);
        curveVertex(330, 290);
        curveVertex(300, 300);
        curveVertex(300, 300);
        endShape();
        fill(90);
        textFont(createFont("Times New Roman"));
        textAlign(CENTER, CENTER);
        textSize(30);
        text("Battle", 215, 250);
        popMatrix();
        fill(125);
        rect(100, 30, 800, 120);
        for(var i = 32; i <= 148; i+=1){
            var c1 = color(180);
            var c2 = color(20);
            noStroke();
            fill(lerpColor(c1, c2, i/(350)));
            rect(102, i, 797, 1);
        }
        textSize(80);
        fill(75);
        text("TANK", 280, 90);
        textSize(62);
        text("DEFENSE", 700, 90);
        rect(435, 73, 60, 40);
        rect(425, 73, 6, 40);
        arc(495, 93, 40, 40, -90, 90);
        translate(10, 0);
        
        ////the art
        //the barriers
        fill(107, 45, 23);
        rotate(5);
        rect(285, 535, 7, 40);
        rect(317, 535, 7, 40);
        rect(347, 535, 7, 40);
        fill(107, 42, 14);
        strokeWeight(1);
        stroke(97, 23, 23);
        rect(270, 548, 100, 9);
        rotate(-10);
        noStroke();
        rect(595, 607, 7, 40);
        rect(631, 607, 7, 40);
        rect(666, 607, 7, 40);
        stroke(97, 23, 23);
        strokeWeight(1);
        rect(585, 620, 100, 9);
        rotate(5);
        //dirt track
        stroke(143, 132, 79, 130);
        strokeWeight(8);
        noFill();
        beginShape();
            vertex(313, 606);
            vertex(317, 619);
            vertex(317, 633);
            vertex(328, 672);
            vertex(340, 703);
        endShape();
        strokeWeight(15);
        beginShape();
            vertex(629, 562);
            vertex(603, 570);
            vertex(588, 586);
            vertex(574, 614);
            vertex(571, 640);
            vertex(575, 670);
            vertex(566, 703);
        endShape();
        strokeWeight(12);
        beginShape();
            vertex(573, 546);
            vertex(535, 570);
            vertex(525, 586);
            vertex(511, 614);
            vertex(511, 640);
            vertex(512, 684);
            vertex(505, 703);
        endShape();
        strokeWeight(9);
        beginShape();
            vertex(372, 546);
            vertex(394, 570);
            vertex(406, 586);
            vertex(418, 614);
            vertex(431, 640);
            vertex(439, 659);
            vertex(440, 703);
        endShape();
        strokeWeight(11);
        beginShape();
            vertex(317, 546);
            vertex(330, 570);
            vertex(347, 586);
            vertex(373, 614);
            vertex(375, 640);
            vertex(386, 676);
            vertex(397, 703);
        endShape();
        beginShape();
            vertex(466, 604);
            vertex(467, 640);
            vertex(460, 676);
            vertex(460, 703);
        endShape();
        beginShape();
            vertex(225, 604);
            vertex(244, 599);
            vertex(273, 607);
            vertex(291, 602);
            vertex(306, 611);
        endShape();
        beginShape();
            vertex(637, 605);
            vertex(656, 595);
            vertex(685, 592);
            vertex(703, 595);
            vertex(732, 585);
        endShape();
        strokeWeight(3);
        stroke(130, 112, 45, 100);
        beginShape();
            vertex(313, 606);
            vertex(317, 619);
            vertex(317, 633);
            vertex(328, 672);
            vertex(340, 703);
        endShape();
        strokeWeight(4);
        beginShape();
            vertex(629, 562);
            vertex(603, 570);
            vertex(588, 586);
            vertex(574, 614);
            vertex(571, 640);
            vertex(575, 670);
            vertex(566, 703);
        endShape();
        strokeWeight(3);
        beginShape();
            vertex(573, 546);
            vertex(535, 570);
            vertex(525, 586);
            vertex(511, 614);
            vertex(511, 640);
            vertex(512, 684);
            vertex(505, 703);
        endShape();
        beginShape();
            vertex(372, 546);
            vertex(394, 570);
            vertex(406, 586);
            vertex(418, 614);
            vertex(431, 640);
            vertex(439, 659);
            vertex(440, 703);
        endShape();
        beginShape();
            vertex(317, 546);
            vertex(330, 570);
            vertex(347, 586);
            vertex(373, 614);
            vertex(375, 640);
            vertex(386, 676);
            vertex(397, 703);
        endShape();
        beginShape();
            vertex(466, 600);
            vertex(467, 640);
            vertex(460, 676);
            vertex(460, 703);
        endShape();
        stroke(117, 111, 48);
        beginShape();
            vertex(225, 601);
            vertex(244, 596);
            vertex(273, 604);
            vertex(291, 599);
            vertex(306, 608);
        endShape();
        beginShape();
            vertex(637, 602);
            vertex(656, 592);
            vertex(685, 588);
            vertex(703, 591);
            vertex(734, 583);
        endShape();
        strokeWeight(1);
        //the tank
        stroke(61, 34, 13);
        fill(50);
        rotate(-41);
        rect(-56, 689, 15, 67, 10);
        rect(-13, 718, 15, 67, 10);
        rotate(41);
        noStroke();
        fill(69, 34, 34, 130);
        quad(414, 562, 448, 632, 524, 615, 513, 596);
        quad(488, 623, 498, 643, 502, 641, 492, 622);
        fill(55, 94, 41);
        quad(515, 592, 463, 589, 502, 583, 465, 543);
        fill(60, 122, 39);
        quad(427, 544, 465, 589, 451, 589, 413, 546);
        fill(56, 79, 47);
        quad(508, 593, 461, 544, 461, 541, 515, 580);
        fill(72, 128, 53);
        quad(502, 582, 461, 540, 473, 539, 515, 580);
        fill(66, 102, 52);
        quad(462, 584, 495, 579, 506, 593, 467, 598);
        fill(54, 74, 47);
        quad(450, 589, 454, 600, 467, 598, 463, 587);
        fill(65, 94, 55);
        quad(501, 582, 506, 593, 519, 591, 515, 580);
        fill(54, 77, 45);
        quad(454, 600, 411, 551, 414, 546, 450, 588);
        fill(66, 102, 52);
        quad(454, 586, 508, 578, 499, 569, 456, 575);
        fill(59, 128, 53);
        quad(456, 575, 499, 569, 466, 539, 428, 543);
        fill(55, 82, 45);
        quad(454, 586, 457, 574, 428, 543, 421, 549);
        translate(0, -12);
        rotate(-40);
        fill(65, 102, 50);
        ellipse(-8, 734, 33, 37);
        fill(71, 130, 64);
        ellipse(-7, 732, 31, 36);
        stroke(45, 89, 37);
        rotate(-15);
        ellipse(-188, 704, 7, 8);
        rotate(20);
        fill(65, 107, 50);
        rect(54, 736, 7, 8, 5);
        fill(75, 122, 60);
        rect(56, 739, 3, 40, 5);
        rect(55, 774, 5, 8, 5);
        fill(20);
        rect(56, 778, 3, 3, 5);
        rotate(35);
        translate(-10, 12);
        
        fill(0, o);
        rect(0, 0, width, height);
        fill(150, o);
        textSize(30);
        textAlign(CENTER, CENTER);
        text("Falconer3 ₮he ⋐ool ↁude\n\n\nPresents...", 499, 299);
        fill(255, o);
        text("Falconer3 ₮he ⋐ool ↁude\n\n\nPresents...", 500, 300);
        if(frameCount>100){
            o-=3;
        }
    }
    if(scene === 'game'){
        background(255, 255, 255);
        bg(0.07);
        rectMode(CORNER);
        //shop rect
        fill(255);
        stroke(125, 125, 125);
        strokeWeight(6);
        rect(0, 600, 1000, 100);
        strokeWeight(1);
        for(var i = 600; i <= 696; i+=1){
            var c1 = color(255);
            var c2 = color(0);
            noStroke();
            fill(lerpColor(c1, c2, i/450));
            rect(3, i, 994, 1);
        }
        //shop upgrade buttons
        drawBtn(speedUB1);
        drawBtn(speedUB2);
        drawBtn(reloadUB1);
        drawBtn(reloadUB2);
        drawBtn(playerHealthUB);
        drawBtn(baseHealthUB);
        drawBtn(allyUB1);
        drawBtn(allyUB2);
        //shop label and player stats
        pushMatrix();
            rotate(90);
            textSize(25);
            fill(74, 74, 74);
            text("S H O P", 650, -160);
            textSize(20);
            text("S T A T S", 650, -22);
            rotate(-90);
            strokeWeight(3);
            stroke(117, 117, 117);
            line(140, 600, 140, 700);
            line(180, 600, 180, 700);
            line(42, 600, 42, 700);
            line(42, 650, 140, 650);
            textSize(18);
            text("Money:\n" + a.money, 90, 625);
            text("Kills:\n" + a.kills, 90, 675);
        popMatrix();
        //the barriers
        pushMatrix();
            rectMode(CENTER);
            rotate(22);
            stroke(115, 0, 0);
            fill(138, 0, 0);
            rect(340, 360, 8, 100);
            fill(125, 0, 0);
            rect(335, 360, 5, 10);
            rect(335, 325, 5, 10);
            rect(335, 395, 5, 10);
            rotate(-35);
            fill(138, 0, 0);
            rect(130, 145, 8, 100);
            fill(125, 0, 0);
            rect(125, 110, 5, 10);
            rect(125, 145, 5, 10);
            rect(125, 180, 5, 10);
        popMatrix();
        //calling the player
        a.draw();
        a.move();
        //enemy logic
        if(frameCount%100 === 0){
        eF= constrain(eF-2, 40, 220);
        }
        if(frameCount%eF === 0){
            tanks.push(
                new Enemy()
            );
        }
        if(gameO===false){
            
            for(var i in tanks){
                tanks[i].draw();
                tanks[i].move();
                fill(255, 0, 0);
                stroke(179, 48, 48);
                rect(tanks[i].x+30, tanks[i].y-25, tanks[i].health/2, 5, 1);
                noStroke();
                noFill();
            }
        }
        //bullet logic
        if(keys[32]){
            if(frameCount%a.reload === 0){
                bullets.push(
                    {
                        x:a.x+65,
                        y:a.y+5,
                        w:10,
                        h:5,
                        vx:10
                    }
                );
            }
        }
        if(gameO===false){
            for(var b in bullets){
                noStroke();
                var bullet = bullets[b];
                bullet.x+=bullet.vx;
                fill(0, 0, 0);
                rect(bullet.x, bullet.y, bullet.w, bullet.h, 5);
                fill(255, 111, 0);
                var fY = random(bullet.y-2, bullet.y+4);
                triangle(bullet.x-5, bullet.y-2, bullet.x-5, bullet.y+3, bullet.x-25, fY);
                var fY2 = random(bullet.y-6, bullet.y+8);
                triangle(bullet.x-5, bullet.y-2, bullet.x-5, bullet.y+3, bullet.x-25, fY2);
            }
        }
        //loops for collision logic
        for(var i in tanks){
            var tank = tanks[i];
            if(a.x < tank.x + tank.w && 
                a.x + a.w > tank.x && 
                a.y-40 < tank.y + tank.h && 
                a.y-40 + a.h > tank.y&&tank.health!==0) {
                tank.health = 0;
                a.health-=tank.damage;
                a.kills++;
                a.money+=5;
            }
        }
        for(var i in tanks){
            var tank = tanks[i];
            for(var b in bullets){
                var bullet = bullets[b];
                if(bullet.x < tank.x + tank.w && 
                    bullet.x + bullet.w > tank.x && 
                    bullet.y < tank.y + tank.h && 
                    bullet.y + bullet.h > tank.y&&tank.health!==0) {
                    bullet.x = 1100;
                    if(tank.health-a.damage<=0){
                        a.kills++; 
                        a.money+=10;
                    }
                    tank.health-=a.damage;
                }
            }
        }
        for(var i in tanks){
            var tank = tanks[i];
            if(tank.x<=-60){
                tanks.splice(i, 1);
                a.baseHealth-=10;
            }
        }
        for(var i in tanks){
            var tank = tanks[i];
            if(tank.health <= 0){
                tank.opacity -= 1;
                tank.vx = 0;
            }
            if(tank.opacity <= 0){
                tank.x = 1200;
            }
            if(tank.x >= 1200){
                tanks.splice(i, 1);
            }
        }
        //Ally logic
        for(var m in allies){
            allies[m].draw();
            allies[m].move();
            fill(255, 0, 0);
            stroke(179, 48, 48);
            rect(allies[m].x+30, allies[m].y-25, allies[m].health/2, 5, 1);
            noStroke();
            noFill();
    }
        for(var m in allies){
            var ally = allies[m];
            if(ally.health <= 0){
                ally.opacity -= 1;
                ally.vx = 0;
            }
            if(ally.opacity <= 0){
                ally.x = 1200;
            }
            if(ally.x >= 1200){
                ally.splice(i, 1);
            }
        }
        for(var m in allies){
            var ally = allies[m];
            if(frameCount%a.reload === 0){
                bullets.push(
                    {
                        x:ally.x+95,
                        y:ally.y+11,
                        w:10,
                        h:5,
                        vx:10
                    }
                );
            }
        }    
        for(var m in allies){
            var ally = allies[m];
            for(var i in tanks){
                var tank = tanks[i];
                if(ally.x < tank.x + tank.w && 
                    ally.x + ally.w > tank.x && 
                    ally.y-40 < tank.y + tank.h && 
                    ally.y-40 + ally.h > tank.y&&tank.health!==0) {
                    tank.health = 0;
                    ally.health-=tank.damage;
                    a.kills++;
                    a.money+=5;
                }
            }
        }
    
    if(a.baseHealth <= 0||a.health <= 0){
        Defeated();
    }
    //base healthbar
    fill(255, 0, 0);
    stroke(179, 48, 48);
    rect(20, 300, 8, a.baseHealth, 2);
    noStroke();
    noFill();
    }
    if(scene === 'how'){
        strokeWeight(3);
        fill(125);
        rect(100, 30, 800, 120);
        for(var i = 32; i <= 148; i+=1){
            var c1 = color(180);
            var c2 = color(20);
            noStroke();
            fill(lerpColor(c1, c2, i/(height-352)));
            rect(102, i, 797, 1);
        }
        textSize(75);
        textAlign(CENTER, CENTER);
        fill(90);
        text("Instructions", 500, 90);
        drawBtn(backBtn);
    }else if(scene === 'leaderboard'){
        strokeWeight(3);
        fill(125);
        rect(100, 30, 800, 120);
        for(var i = 32; i <= 148; i+=1){
            var c1 = color(180);
            var c2 = color(20);
            noStroke();
            fill(lerpColor(c1, c2, i/(height-352)));
            rect(102, i, 797, 1);
        }
        textSize(75);
        textAlign(CENTER, CENTER);
        fill(90);
        text("Hall of Heroes", 500, 90);
        drawBtn(backBtn);
    }
    if(gameO){
        fill(0, 0, 0, 150);
        rectMode(CORNER);
        rect(0, 0, width, height-100);
        for(var i in tanks){
            var tank = tanks[i];
            tank.vx=0;
        }
        a.speed = 0;
        textSize(30);
        textAlign(CENTER, CENTER);
        fill(0);
        text("DEFEAT", 499, 199);
        textSize(20);
        text("Enemy tanks overrun the base.\nWith such an important victory in their hands,\nyour enemies eventually win the war.\nHowever, you fought valiantly,\n and your name will not be forgotten.\nPost your number of kills in the\nTips and Thanks section, and you may be\na candidate for the Hall of Heroes,\nwhere only the highest ranking officers are commemorated.\n\nClick anywhere to restart the program.", 499, 384);
        fill(155);
        textSize(30);
        text("DEFEAT", 500, 200);
        textSize(20);
        text("Enemy tanks overrun the base.\nWith such an important victory in their hands,\nyour enemies eventually win the war.\nHowever, you fought valiantly,\n and your name will not be forgotten.\nPost your number of kills in the\nTips and Thanks section, and you may be\na candidate for the Hall of Heroes,\nwhere only the highest ranking officers are commemorated.\n\nClick anywhere to restart the program.", 500, 385);
    }
    /**if(width!==1000||height!==700){
        fill(0);
        rect(0, 0, width, height);
    }**/
};
mouseClicked = function(){
    if(scene === 'menu'){
        if(o<=0){
            if(mouseX>140&&mouseX<425&&mouseY>200&&mouseY<300){
                How();
        }
            if(mouseX>580&&mouseX<865&&mouseY>200&&mouseY<300){
                LB();
            }
            if(mouseX>330&&mouseX<615&&mouseY>345&&mouseY<445){
                Game();
            }
        }
    }
    if(scene === 'game'){
        if(speedUB1.used === false){
            if(isMouseIn(speedUB1)){
                if(a.money>=speedUB1.price){
                    a.money -= speedUB1.price;
                    speedUB1.used = true;
                    a.speed += 1;
                }
            }
        }
        if(speedUB2.used === false){
            if(isMouseIn(speedUB2)){
                if(a.money>=speedUB2.price){
                    a.money -= speedUB2.price;
                    speedUB2.used = true;
                    a.speed += 2;
                }
            }
        }
        if(reloadUB1.used === false){
            if(isMouseIn(reloadUB1)){
                if(a.money>=reloadUB1.price){
                    a.money -= reloadUB1.price;
                    reloadUB1.used = true;
                    a.reload -= 5;
                }
            }
        }
        if(reloadUB2.used === false){
            if(isMouseIn(reloadUB2)){
                if(a.money>=reloadUB2.price){
                    a.money -= reloadUB2.price;
                    reloadUB2.used = true;
                    a.reload -= 8;
                }
            }
        }
        if(playerHealthUB.used === false){
            if(isMouseIn(playerHealthUB)){
                if(a.money>=playerHealthUB.price){
                    a.money -= playerHealthUB.price;
                    playerHealthUB.used = true;
                    a.health = a.health * 1.5;
                }
            }
        }
        if(baseHealthUB.used === false){
            if(isMouseIn(baseHealthUB)){
                if(a.money>=baseHealthUB.price){
                    a.money -= baseHealthUB.price;
                    baseHealthUB.used = true;
                    a.baseHealth = a.baseHealth * 1.2;
                }
            }
        }
        if(allyUB1.used === false){
            if(isMouseIn(allyUB1)){
                if(a.money>=allyUB1.price){
                    a.money -= allyUB1.price;
                    allyUB1.used = true;
                    allies.push(
                        new Ally(220, 150)
                    );
                }
            }
        }
        if(allyUB2.used === false){
            if(isMouseIn(allyUB2)){
                if(a.money>=allyUB2.price){
                    a.money -= allyUB2.price;
                    allyUB2.used = true;
                    allies.push(
                        new Ally(220, 350)
                    );
                }
            }
        }
    }
    if(scene === 'how'||scene === 'leaderboard'){
        if(isMouseIn(backBtn)){
            Menu();
        }
    }
    if(gameO === true){
        Program.restart();
    }
};
//making sure the screen is 1000 pixels wide
if(width!==1000||height!==700){
    fill(0);
    rect(0, 0, width, height);
    println("Tank Defense was designed to be played widescreen.\nPlease follow this link:\nhttps://www.khanacademy.org/computer-programming/tank-defense-re-release/5925690524254208?width=1000&&height=700&&editor=no");
}
Menu();
