/**
    ****************
    *Stickwar lecacy
    *By Avenger
    *Oct.2 2024
    ****************
@Attention
PLEASE REPORT ALL BUGS,GLITCHES OR TIPS THAT YOU COME ACROSS, I WOULD LOVE TO MAKE IT AS ENJOYABLE AS POSSIBLE FOR EVERYONE! THANK YOU!

@Huge_thanks_to
Khan Academy
Liam K.
Lerry Serflaten

@Subcribe
https://www.khanacademy.org/computer-programming/avengers-sub-page/5088508691267584

@Notes
This is a rip-off of a real game, 
It's for Khantober, 
< 3000 lines of code
*/

///****Hackables****///
var upgrades = 0;//player's upgrades
var maxlevel = 1;//the max level a player can choose from
var GoldS = 150;//player's gold
















//jshint evil:true
var click = false;//did the user click?
mouseClicked = function(){
    click = true;
};
var scene = "logo";//< ----------------- change this to "home"
var ABL = createFont("Arial Black Italic");
var SeB = createFont("Serif Bold");
//{
var logoy = 200;//the pieces of metal's y cord
var logorot = 0;//the rotaing cutter
var gotime = 100;//time before it stars cutting
var logofill = 0;//turning the screen black
//}vars for logo (logo)
//{
var rectbutton = function(x, y, fills, txt, action) {
    pushMatrix();
    translate(x, y);
	noStroke();
	fill(fills);
	rect(0, 5, 100, 50, 10);
	fill(0, 0, 0, 100);
	rect(0, 5, 100, 50, 10);
	fill(fills);
	rect(0, 0, 100, 50, 10);
	fill(255, 255, 255, 50);
	noStroke();
	rect(0, 0, 100, 25, 10, 10, 0, 0);
	if (mouseX>x&&mouseX<x+100&&mouseY>y&&mouseY<y+55) {
		fill(0, 0, 0, 100);
		rect(0, 0, 100, 55, 10);
	}
	fill(255, 255, 255);
	textAlign(CENTER, CENTER);
	textFont(ABL, 25);
	text(txt, 50, 25);
	textAlign(LEFT);
	if (mouseX>x&&mouseX<x+100&&mouseY>y&&mouseY<y+55&&click) {
		action();
	}
	
	popMatrix();
};//buttons
var bowGuy = function(x, y, s){
    var fether = function(x, y, s, rot){
        pushMatrix();
        translate(x, y);
        scale(s);
        rotate(rot);
        stroke(0, 0, 0);
        strokeWeight(2);
        fill(84, 66, 3);
        beginShape();
            vertex(0, -15);
            vertex(10, -25);
            vertex(8, 0);
            vertex(0, 10);
            vertex(-8, 0);
            vertex(-10, -25);
            vertex(0, -15);
        endShape();
        line(0, -15, 0, 20);
        popMatrix();
    };
    pushMatrix();
    translate(x, y);
    scale(s);
    //bow
    stroke(255, 255, 255);
    strokeWeight(1);
    line(0, 90, 30, 40);
    line(0, 90, 30, 193);
    stroke(0, 0, 0);
    strokeWeight(2);
    fill(92, 74, 8);
    triangle(0, 85, 0, 90, 80, 120);
    fill(74, 74, 74);
    triangle(80, 113, 74, 125, 100, 129);
    strokeWeight(11);
    noFill();
    bezier(30, 190, 68, 120, 80, 100, 30, 40);
    strokeWeight(7);
    stroke(102, 65, 1);
    bezier(30, 190, 68, 120, 80, 100, 30, 40);
    strokeWeight(2);
    stroke(0, 0, 0);
    fill(23, 23, 23);
    //body
    beginShape();
        vertex(-10, 40);
        vertex(-30, 160);
        vertex(-10, 180);
        vertex(-20, 230);
        vertex(0, 230);
        vertex(5, 200);
        vertex(35, 230);
        vertex(60, 230);
        vertex(-10, 150);
        vertex(5, 70);
        vertex(50, 130);
        vertex(55, 130);
        vertex(60, 125);
        vertex(65, 130);
        vertex(70, 120);
        vertex(70, 110);
        vertex(55, 100);
        vertex(10, 40);
    endShape();
    ellipse(0, 0, 80, 80);
    triangle(-10, 40, -30, 40, -15, 65);
    fill(255, 255, 255);
    bezier(0, 0, 10, 10, 10, 20, 25, 10);
    //quiver
    fether(-58, 17, 1, -30);
    fether(-73, 20, 1, -30);
    fether(-80, 27, 1, -30);
    fether(-65, 20, 1, -30);
    fether(-70, 28, 1, -30);
    fill(71, 38, 3);
    quad(-80, 50, -40, 25, 45, 160, 20, 180);
    rotate(-34);
    rect(-101, -4, 60, 10, 5);
    rotate(34);
    popMatrix();
};//archer on the front page
var spearGuy = function(x, y, s, s1){
    pushMatrix();
    translate(x, y);
    scale(s, s1);
    stroke(0, 0, 0);
    strokeWeight(2);
    //spear
    fill(66, 65, 66);
    rect(-80, -40, 10, 300);
    fill(110, 109, 109);
    arc(-75, -40, 15, 6, 0, 180);
    beginShape();
        vertex(-83, -40);
        vertex(-83, -50);
        vertex(-90, -45);
        vertex(-75, -95);
        vertex(-60, -45);
        vertex(-68, -50);
        vertex(-68, -40);
    endShape();
    //body
    fill(23, 23, 23);
    beginShape();
        vertex(-15, 35);
        vertex(-33, 80);
        vertex(-60, 30);
        vertex(-57, 23);
        vertex(-62, 18);
        vertex(-65, 25);
        vertex(-65, 15);
        vertex(-75, 10);
        vertex(-90, 15);
        vertex(-90, 25);
        vertex(-80, 50);
        vertex(-80, 35);
        vertex(-75, 33);
        vertex(-70, 35);
        vertex(-70, 60);
        vertex(-40, 110);
        vertex(-30, 115);
        vertex(-25, 115);
        vertex(-5, 60);
        vertex(-5, 160);
        vertex(-30, 225);
        vertex(-10, 225);
        vertex(5, 190);
        vertex(20, 225);
        vertex(40, 225);
        vertex(15, 160);
        vertex(15, 60);
        vertex(40, 85);
        vertex(50, 70);
        vertex(20, 35);
    endShape();
    ellipse(0, 0, 80, 80);
    fill(255, 255, 255);
    bezier(-10, 5, -10, 10, -20, 20, -30, -5);
    bezier(-5, 5, -5, 10, 10, 20, 20, -5);
    //helmet
    fill(110, 109, 109);
    beginShape();
        vertex(10, 50);
        vertex(10, 20);
        vertex(20, 10);
        vertex(20, -5);
        vertex(-5, 5);
        vertex(-5, 20);
        vertex(-10, 20);
        vertex(-10, 5);
        vertex(-30, -5);
        vertex(-30, 10);
        vertex(-20, 20);
        vertex(-20, 50);
        vertex(-40, 10);
        vertex(-40, -10);
        vertex(40, -10);
        vertex(40, 15);
        vertex(10, 50);
    endShape();
    arc(0, -9, 80, 80, 180, 361);
    fill(222, 7, 7);
    beginShape();
        vertex(0, -30);
        vertex(-10, -50);
        vertex(-20, -40);
        vertex(-35, -50);
        vertex(-35, -60);
        vertex(-30, -65);
        vertex(-20, -75);
        vertex(0, -75);
        vertex(15, -70);
        vertex(30, -60);
        vertex(45, -40);
        vertex(50, -10);
        vertex(40, -15);
        vertex(35, -30);
        vertex(25, -40);
        vertex(0, -30);
    endShape();
    //sheild
    fill(217, 4, 4);
    ellipse(70, 140, 100, 200);
    fill(94, 94, 94);
    ellipse(75, 140, 90, 190);
    noStroke();
    fill(54, 54, 54);
    ellipse(80, 140, 60, 160);
    stroke(0, 0, 0);
    fill(102, 102, 102);
    beginShape();
        vertex(31, 150);
        vertex(80, 90);
        vertex(120, 130);
        vertex(120, 150);
        vertex(80, 110);
        vertex(33, 170);
    endShape();
    popMatrix();
};
var grave = function(x, y, s){
    pushMatrix();
    translate(x, y);
    scale(s);
    stroke(0, 0, 0);
    strokeWeight(2);
    fill(82, 82, 82);
    rect(0, 0, 50, 50);
    arc(25, 2, 50, 50, 180, 360);
    fill(0, 0, 0);
    textFont(SeB, 0);
    textSize(10);
    text("R.I.P", 13, 10);
    line(10, 15, 40, 15);
    line(10, 20, 40, 20);
    line(10, 25, 40, 25);
    line(10, 30, 40, 30);
    line(10, 35, 40, 35);
    popMatrix();
};//grave stones
var opacity = 250;//black screen 
var logo = function(x, y, w, h){
    pushMatrix();
    translate(x, y);
    scale(w, h);
    strokeCap(SQUARE);
    rectMode(CORNER);
    noFill();
    stroke(1, 5, 41);
    strokeWeight(10);
    arc(290, 320, 320, 320, -213, 112);
    fill(22, 57, 115);
    stroke(0, 0, 0);
    strokeWeight(3);
    beginShape();
    vertex(150, 470);
    vertex(290, 180);
    vertex(340, 180);
    vertex(360, 390);
    vertex(310, 392);
    vertex(310, 240);
    vertex(300, 240);
    vertex(200, 470);
    vertex(150, 470);
    endShape();
    line(275, 299, 309, 299);
    line(256, 341, 309, 341);
    line(310, 290, 354, 320);
    line(310, 350, 354, 320);
    noStroke();
    rect(250, 300, 70, 40);
    popMatrix();
    strokeWeight(1); 
};//mah logo
//}vars for main screen (home)
//{
var WiseGuy = function(x, y, s, s1){
    pushMatrix();
    translate(x, y);
    scale(s, s1);
    stroke(0, 0, 0);
    strokeWeight(2);
    fill(163, 3, 155, 120+cos(frameCount * 4) * 15);
    pushMatrix();
    scale(0.6);
    rotate(-40);
    translate(-440, -420);
    beginShape();
    vertex(294, 281+cos(frameCount * 4) * 10);
    vertex(299, 296);
    vertex(297, 305);
    vertex(288, 316);
    vertex(272, 321);
    vertex(258, 320);
    vertex(248, 316);
    vertex(236, 295);
    vertex(236, 261+cos(frameCount * 5) * 10);
    vertex(247, 252+cos(frameCount * 4) * 10);
    vertex(246, 262+cos(frameCount * 5) * 10);
    vertex(246, 271+cos(frameCount * 4) * 10);
    vertex(250, 284+cos(frameCount * 5) * 10);
    vertex(260, 290+cos(frameCount * 4) * 10);
    vertex(262, 276+cos(frameCount * 5) * 10);
    vertex(259, 256+cos(frameCount * 4) * 10);
    vertex(267, 234+cos(frameCount * 5) * 10);
    vertex(274, 256+cos(frameCount * 4) * 10);
    vertex(275, 270+cos(frameCount * 5) * 10);
    vertex(280, 276+cos(frameCount * 4) * 10);
    vertex(286, 250+cos(frameCount * 5) * 10);
    vertex(299, 245+cos(frameCount * 4) * 10);
    vertex(292, 260+cos(frameCount * 5) * 10);
    vertex(294, 283+cos(frameCount * 4) * 10);
    endShape();
    popMatrix();
    //staff
    fill(92, 44, 2);
    triangle(-110, 0, -110, 15, -100, 20);
    beginShape();
    vertex(-90, 20);
    vertex(-100, 15);
    vertex(-110, 15);
    vertex(-125, 10);
    vertex(-120, 20);
    vertex(-140, 25);
    vertex(-140, 30);
    vertex(-135, 30);
    vertex(-115, 30);
    vertex(-95, 35);
    endShape();
    fill(23, 23, 23);
    //body
    pushMatrix();
    scale(0.8);
    translate(-195, -180);
    beginShape();
    vertex(220, 226);
    vertex(290, 270);
    vertex(264, 280);
    vertex(291, 270);//
    vertex(320, 290);
    vertex(320, 300);
    vertex(310, 295);
    vertex(300, 300);
    vertex(300, 305);
    vertex(320, 315);
    vertex(310, 320);
    vertex(290, 315);
    vertex(270, 310);
    vertex(255, 300);
    vertex(263, 280);//
    vertex(208, 249);
    vertex(216, 338);
    vertex(209, 400);
    vertex(173, 401);
    vertex(184, 334);
    vertex(176, 253);
    vertex(126, 312);
    vertex(118, 316);
    vertex(105, 309);
    vertex(68, 235);
    vertex(79, 208);
    vertex(90, 198);
    vertex(99, 206);
    vertex(110, 210);
    vertex(122, 217);
    vertex(113, 230);
    vertex(108, 242);
    vertex(121, 277);
    vertex(121, 292);
    vertex(121, 278);
    vertex(169, 226);
    vertex(220, 226);
    endShape();
    popMatrix();
    line(70, 105, 82, 100);
    //head
    fill(23, 23, 23);
    ellipse(0, 0, 80, 80);
    //hat
    rotate(10);
    //face
    fill(255, 255, 255);
    arc(-25, -5, 20, 20, 0, 180);
    arc(5, -2, 20, 20, 0, 180);
    fill(41, 41, 41);
    ellipse(0, -20, 170, 40);
    arc(1, -20, 93, 10, 0, 190);
    rotate(-10);
    //hat
    fill(41);
    beginShape();
    vertex(-40, -30);
    vertex(20, -100);
    vertex(40, -100);
    vertex(50, -100);
    vertex(30, -80);
    vertex(50, -10);
    endShape();
    //beard
    fill(102, 102, 102);
    beginShape();
    vertex(-20, 20);
    vertex(5, 25);
    vertex(5, 50);
    vertex(0, 80);
    vertex(-10, 75);
    vertex(-25, 85);
    vertex(-25, 70);
    vertex(-35, 75);
    vertex(-20, 45);
    vertex(-20, 20);
    endShape();
    //mouth
    noStroke();
    fill(0, 0, 0);
    rotate(10);
    arc(-2, 35, 10+cos(frameCount * 4) * 5, 10+cos(frameCount * 6) * 3, 180, 360);
    rotate(-10);
    //staff
    stroke(0);
    fill(92, 44, 2);
    beginShape();
    vertex(-63, 35);
    vertex(55, 80);
    vertex(50, 90);
    vertex(0, 70);
    vertex(-40, 60);
    vertex(-69, 45);
    vertex(-63, 35);
    endShape();
    beginShape();
    vertex(94, 94);
    vertex(130, 110);
    vertex(130, 115);
    vertex(125, 120);
    vertex(85, 100);
    vertex(85, 96);
    endShape();
    popMatrix();
};//the wizard
var slide = 0;//which thing the wizard is talking about
var speaches = ["Click on the speach bubble\nto continue.", "Click on a lighted level to\nfight a battle.", "While in a battle there are\nbuttons at the top you can use\nto buy troops.", "On the right there are 3 buttons, \nthe one with a castle means that\n all your troops will retreat to\nyour castle.", "The one with the shield means\nthat the troops will take defensive\npositions.", "The one with the sword means\nthat all your troops will attack.", "To navigate left and right, move\nyour mouse all the way to the left\nto go left and all the\nway to the right to go right","If you win a battle you will gain\nan upgrade point which you\nuse in the shop to upgrade\none of your troops.", "Try to win all the battles!"];//what the wizard says
var talk = function(x, y){
    pushMatrix();
    translate(x, y);
    fill(255, 255, 255);
    stroke(0, 0, 0);
    strokeWeight(3);
    beginShape();
        vertex(0, 0);
        vertex(200, 0);
        vertex(200, 100);
        vertex(170, 100);
        vertex(180, 140);
        vertex(240, 200);
        vertex(200, 180);
        vertex(150, 150);
        vertex(100, 100);
        vertex(0, 100);
        vertex(0, 0);
    endShape();
    fill(0, 0, 0);
    textFont(ABL, 10);
    textAlign(CENTER, CENTER);
    text(speaches[slide], 100, 50);
    if(mouseX>x&&mouseX<x+200&&mouseY>y&&mouseY<y+100&&click){
        slide+=1;
        if(slide>speaches.length-1){
            slide=0;
        }
    }
    popMatrix();
};//the speach bubble
//}vars for how (how)
//{
var Upbutton = function(x, y, action, hight) {
    pushMatrix();
    translate(x, y);
    strokeWeight(2);
	stroke(110, 83, 1);
	fill(54, 49, 1);
	rect(0, 5, 31, 31);
	fill(0, 81, 255);
	noStroke();
	rect(1, 35, 29, -hight*10);
	if (mouseX>x&&mouseX<x+30&&mouseY>y&&mouseY<y+30&&click&&upgrades>0&&hight<3) {
	    upgrades=upgrades-1;
		action();
	}
	popMatrix();
};//upgrade button
var strength = {
    miner: 0.05, 
    club: 0.4, 
    bow: 0.2, 
    spear: 0.8, 
    wizard: 1
};//how much dmg each charater does
var lvl = {
    M: 0, 
    C: 0, 
    A: 0, 
    Cen: 0, 
    W: 0, 
};//what level each charater is at
var tree = function(x, y, s, s1, rot){
    pushMatrix();
    translate(x, y);
    scale(s, s1);
    rotate(rot);
    fill(12, 36, 1);
    noStroke();
    quad(0, -20, 10, 5, 0, -5, -10, 5);
    quad(0, -10, 15, 25, 0, 15, -15, 25);
    quad(0, 0, 20, 45, 0, 35, -20, 45);
    popMatrix();
};//tree graphic
//}vars for upgrades (upgrades)
//{
var Zomspawnsp = 500;//how fast the zombies spawn
var curlvl = 0;//the players current level
//}vars for level picking (level)
//{
var Golds = {
    x1: 200, 
    y1: 200, 
    x2: 310, 
    y2: 290, 
};//gold piles locations
var player_gold = GoldS;
var noiseScale=random(0.02, 0.01);//noise scale for mountains
var n=random(10);
var gold = function(x, y, s, s1){
    pushMatrix();
    translate(x, y);
    scale(s, s1);
    fill(158, 155, 0);
    stroke(99, 97, 7);
    beginShape();
        vertex(20, 20);
        vertex(15, 0);
        vertex(20, -5);
        vertex(25, 1);
        vertex(25, 20);
    endShape();
    beginShape();
        vertex(25, 20);
        vertex(20, 0);
        vertex(25, -5);
        vertex(35, 1);
        vertex(30, 20);
    endShape();
    beginShape();
        vertex(30, 20);
        vertex(25, 5);
        vertex(30, 0);
        vertex(35, 5);
        vertex(35, 20);
    endShape();
    beginShape();
        vertex(40, 20);
        vertex(40, 5);
        vertex(45, -5);
        vertex(50, 5);
        vertex(45, 20);
    endShape();
    beginShape();
        vertex(35, 20);
        vertex(30, 5);
        vertex(35, -5);
        vertex(45, 5);
        vertex(40, 20);
    endShape();
    stroke(69, 69, 69);
    fill(110, 110, 110);
    rect(20, 20, 20, 10, 10);
    rect(10, 20, 20, 10, 10);
    rect(14, 12, 20, 10, 10);
    rect(35, 20, 25, 10, 15);
    rect(29, 13, 25, 10, 15);
    rotate(20);
    rect(40, 0, 20, 10, 10);
    rotate(-20);
    popMatrix();
};//gold pile graphics
var Game = {
    x: 0, // map's x 
    speed: 5, //speed at which map moves
    map: 850, //map size
    player: -1, //player's castle health
    enemy: 100, //enemy's health
    advance: 2, //are you defence, normal or awfence
    pause: false, //is the game paused?
    spawn: 320, //where new people spawn
    archers: 0, //player's archers
    in_castel: false, 
    attacktime: 200, 
};//game vars
var crossedthatline = false;//if this is true the zombie will start comming
var cirbutton = function(x, y, w, h, action, other) {
	fill(189, 199, 4);
	stroke(122, 102, 0);
	strokeWeight(1);
	ellipse(x, y, w, h);
	if (dist(mouseX, mouseY, x, y) <= w / 2&&click&&other) {
		action();
	}
	if (dist(mouseX, mouseY, x, y) <= w / 2) {
		fill(0, 0, 0, 100);
		noStroke();
	    ellipse(x, y, w, h);
	}
	stroke(0, 0, 0);
};//circle buttons
var grass = function(x, y, s){
    pushMatrix();
    translate(x, y);
    scale(s);
    stroke(1, 46, 7);
    fill(16, 71, 1);
    beginShape();
    vertex(5, 0);
    vertex(cos(frameCount) * 7, -20);
    vertex(10, -10);
    vertex(15+cos(frameCount) * 7, -25);
    vertex(20, -10);
    vertex(30+cos(frameCount) * 7, -17);
    vertex(30, 0);
    endShape();
    popMatrix();
};
var grassX = [];
var grassY = [];

var owned = {
    miner: true, 
    club: true, 
    bow: false, 
    spear: false, 
    wizard: false, 
};//what troops the user can get

var characters = [];
var zombies = [];
//{
var Wiz = function(x, y, s, s1){
    pushMatrix();
    translate(x, y);
    scale(s, s1);
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    ellipse(10, -50, 15, 15);
    stroke(0, 0, 0);
    line(10, -45, 0, -20);
    line(0, -20, -5, 0);
    line(6, -13, 0, -19);
    line(6, -13, 8, 0);
    line(9, -35, 20, -35);
    line(9, -35, 15, -27);
    line(20, -30, 15, -27);
    line(-5, 0, -1, 0);
    line(7, 0, 11, 0);
    //staff
    strokeWeight(2);
    line(21, -60, 21, 0);
    //hat
    noStroke();
    fill(36, 1, 36);
    arc(10, -50, 30, 10, 180, 360);
    beginShape();
        vertex(22, -50);
        vertex(4, -80);
        vertex(4, -65);
        vertex(0, -50);
    endShape();
    popMatrix();
};
function Wizard (x, y, speed, stop, dmg) {
    
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.health = 100;
    this.range = 150;
    this.moving = true;
    this.stop = stop;
    this.dmg = strength.wizard;
    this.w = 1;
    
    this.type = "wizard";
    
}
Wizard.prototype.display = function () {
    if(Game.advance===1&&this.moving===true){
        if(this.x>0){
        this.x=this.x-this.speed;
        }
        if(this.y>Game.spawn){
        this.y=this.y-this.speed;
        }
        if(this.y<Game.spawn){
        this.y=this.y+this.speed;
        }
        this.w = -1;
    }//retreat
    if(Game.advance===2&&this.moving===true){
        if(this.x>400){
            this.x -= this.speed;
            this.w = -1;
        }
        if(this.x<400){
            this.x += this.speed;
            this.w = 1;
        }
        if(this.y>this.stop&&this.x>80){
                this.y=this.y-this.speed;
            }
        if(this.y<this.stop&&this.x>80){
                this.y=this.y+this.speed;
            }
    }//normal
    if(Game.advance===3&&this.moving===true){
        this.w = 1;
    }
    Wiz(this.x, this.y, this.w, 1);
    if(this.health<100){
        noStroke();
        fill(255, 0, 0);
        rect(this.x-20, this.y-95, 50, 5);
        fill(0, 255, 4);
        rect(this.x-20, this.y-95, this.health/2, 5);
        this.health = this.health+0.01; 
    }
};
Wizard.prototype.pickTarget = function(){
    var target;
    var closestDist = Infinity;
    
    for(var i = 0; i < zombies.length; i ++){
        
        var distance = dist(this.x, this.y, zombies[i].x, zombies[i].y);
        if(distance < closestDist){
            target = zombies[i];
            closestDist = distance;
        }
    }
    
    return(target);
};
Wizard.prototype.attack = function(){
    this.moving = true;
    if(Game.advance === 3){
        var target = this.pickTarget();
        if(target && dist(target.x, target.y, this.x, this.y) < 200){
            //find the angle
            var ang = atan2(this.y - target.y, this.x - target.x);
    
            //update movement
            this.x -= cos(ang) * this.speed;
            this.y -= sin(ang) * this.speed;
            
            this.moving = false;
        
        }
        else if(this.x < 1100){
            if(this.y>300){
                this.y -= this.speed;
            }
            if(this.y<270){
                this.y += this.speed;
            }
            this.x += this.speed;
        }
        if(this.x>1102){
            this.x=1100;
        }
    }
};

var Cen = function(x, y, s, s1){
    pushMatrix();
    translate(x, y);
    scale(s, s1);
    //body
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    ellipse(0, -60, 15, 15);
    stroke(0, 0, 0);
    line(0, -50, 0, -20);
    line(0, -20, -5, 0);
    line(+6, -13, 0, -19);
    line(+6, -13, +8, 0);
    line(+1, -40, +16, -35);
    line(-5, 0, -1, 0);
    line(+7, 0, +11, 0);
    //spear
    strokeWeight(2);
    line(+16, -70, +16, 0);
    noStroke();
    fill(143, 143, 143);
    triangle(+13, -65, +19, -65, +16, -80);
    fill(84, 84, 84);
    triangle(+15, -65, +17, -65, +16, -75);
    //helmet
    fill(163, 5, 5);
    arc(0, -63, 30, 30, 180, 320);
    fill(107, 107, 107);
    arc(0, -60, 20, 20, 180, 360);
    beginShape();
    vertex(-10, -62);
    vertex(-12, -52);
    vertex(-8, -55);
    vertex(+8, -50);
    vertex(+12, -47);
    vertex(+8, -55);
    vertex(+8, -55);
    vertex(+0, -62);
    endShape();
    //shield
    fill(255, 0, 0);
    ellipse(0, -29, 25, 40);
    fill(92, 92, 92);
    ellipse(-1, -29, 25, 40);
    stroke(0, 0, 0);
    strokeWeight(0.5);
    line(-12, -20, -3, -30);
    line(+10, -20, -3, -30);
    line(-12, -24, -3, -35);
    line(+10, -24, -3, -35);

    popMatrix();
};
function Centurian (x, y, speed, stop, dmg) {
    
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.health = 100;
    this.range = 60;
    this.moving = true;
    this.stop = stop;
    this.dmg = strength.spear;
    this.w = 1;
    
    this.type = "centurian";
    
}
Centurian.prototype.display = function () {
    if(Game.advance===1&&this.moving===true){
        if(this.x > 0){
            this.x -= this.speed;
        }
        if(this.y>Game.spawn){
        this.y=this.y-this.speed;
        }
        if(this.y<Game.spawn){
        this.y=this.y+this.speed;
        }
        this.w = -1;
    }//retreat
    if(Game.advance===2&&this.moving===true){
        if(this.x>550){
            this.x -= this.speed;
            this.w = -1;
        }
        if(this.x<550){
            this.x += this.speed;
            this.w = 1;
        }
        if(this.y>this.stop&&this.x>80){
                this.y=this.y-this.speed;
            }
        if(this.y<this.stop&&this.x>80){
                this.y=this.y+this.speed;
            }
    }//normal
    if(Game.advance===3&&this.moving===true){
        this.w = 1;
    }
    Cen(this.x, this.y, this.w, 1);
    if(this.health<100){
        noStroke();
        fill(255, 0, 0);
        rect(this.x-25, this.y-90, 50, 5);
        fill(0, 255, 4);
        rect(this.x-25, this.y-90, this.health/2, 5);
        this.health = this.health+0.01; 
    }
};
Centurian.prototype.pickTarget = function(){
    var target;
    var closestDist = Infinity;
    
    for(var i = 0; i < zombies.length; i ++){
        
        var distance = dist(this.x, this.y, zombies[i].x, zombies[i].y);
        if(distance < closestDist){
            target = zombies[i];
            closestDist = distance;
        }
    }
    
    return(target);
};
Centurian.prototype.attack = function(){
    this.moving = true;
    if(Game.advance === 3){
        var target = this.pickTarget();
        if(target && dist(target.x, target.y, this.x, this.y) < 200){
            //find the angle
            var ang = atan2(this.y - target.y, this.x - target.x);
    
            //update movement
            this.x -= cos(ang) * this.speed;
            this.y -= sin(ang) * this.speed;
            
            this.moving = false;
        }
        else if(this.x < 1190){
            if(this.y>300){
                this.y -= this.speed;
            }
            if(this.y<270){
                this.y += this.speed;
            }
            this.x += this.speed;
        }
        if(this.x>1192){
            this.x=1190;
        }
    }
};

var Arc = function(x, y, s , s1){
    pushMatrix();
    translate(x, y);
    scale(s, s1);
    strokeWeight(1);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    quad(-10, -45, 0, -50, 0, -25, -5, -25);
    line(-10, -55, -5, -40);
    line(-14, -55, -6, -40);
    line(-5, -55, -4, -40);
    line(-8, -57, -4, -40);
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    ellipse(0, -60, 15, 15);
    stroke(0, 0, 0);
    line(0, -50, 0, -20);
    line(0, -20, -5, 0);
    line(+6, -13, 0, -19);
    line(+6, -13, +8, 0);
    strokeWeight(1);
    stroke(255, 255, 255);
    line(+30, -60, -15, -20);
    stroke(0);
    strokeWeight(5);
    line(0, -50, +13, -30);
    line(-5, 0, -1, 0);
    line(+7, 0, +11, 0);
    strokeWeight(2);
    noFill();
    stroke(41, 24, 1);
    bezier(-15, -20, 0, -30, +20, -10, +30, -60);
    strokeWeight(1);
    popMatrix();
};
function Archer (x, y, speed, stop, dmg) {
    
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.health = 100;
    this.range = 100;
    this.moving = true;
    this.stop = stop;
    this.dmg = strength.bow;
    this.w = 1;
    this.type = "archer";
}
Archer.prototype.display = function () {
    if(Game.advance===1&&this.moving){
        if(this.x > 0){
            this.x -= this.speed;
        }
        if(this.y>Game.spawn){
        this.y=this.y-this.speed;
        }
        if(this.y<Game.spawn){
        this.y=this.y+this.speed;
        }
        this.w = -1;
    }//retreat
    if(Game.advance===2&&this.moving){
        if(this.x>450){
            this.x -= this.speed;
            this.w = -1;
        }
        if(this.x<450){
            this.x += this.speed;
            this.w = 1;
        }
        if(this.y>this.stop&&this.x>80){
                this.y=this.y-this.speed;
            }
        if(this.y<this.stop&&this.x>80){
                this.y=this.y+this.speed;
            }
    }//normal
    if(Game.advance===3&&this.moving){
        this.w = 1;
    }
    Arc(this.x, this.y, this.w, 1);
    if(this.health<100){
        noStroke();
        fill(255, 0, 0);
        rect(this.x-25, this.y-85, 50, 5);
        fill(0, 255, 4);
        rect(this.x-25, this.y-85, this.health/2, 5);
        this.health = this.health+0.01; 
    }
};
Archer.prototype.pickTarget = function(){
    var target;
    var closestDist = Infinity;
    
    for(var i = 0; i < zombies.length; i ++){
        
        var distance = dist(this.x, this.y, zombies[i].x, zombies[i].y);
        if(distance < closestDist){
            target = zombies[i];
            closestDist = distance;
        }
    }
    
    return(target);
};
Archer.prototype.attack = function(){
    this.moving = true;
    if(Game.advance === 3){
        var target = this.pickTarget();
        if(target && dist(target.x, target.y, this.x, this.y) < 200){
            //find the angle
            var ang = atan2(this.y - target.y, this.x - target.x);
    
            //update movement
            this.x -= cos(ang) * this.speed;
            this.y -= sin(ang) * this.speed;
            
            this.moving = false;
        
        }
        else if(this.x < 1150){           
            if(this.y>300){
                this.y -= this.speed;
            }
            if(this.y<270){
                this.y += this.speed;
            }
            this.x += this.speed;
        }
        if(this.x>1152){
            this.x=1150;
        }
    }
};

var Clu = function(x, y, s, s1){
    pushMatrix();
    translate(x, y);
    scale(s, s1);
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    ellipse(0, -60, 15, 15);
    stroke(0, 0, 0);
    line(0, -50, 0, -20);
    line(0, -20, -5, 0);
    line(+6, -13, 0, -19);
    line(+6, -13, +8, 0);
    line(0, -50, +6, -35);
    line(+15, -30, +6, -35);
    line(0, -50, -7, -40);
    line(-7, -30, -7, -40);
    line(-5, 0, -1, 0);
    line(+7, 0, +11, 0);
    strokeWeight(1);
    noStroke();
    fill(59, 35, 2);
    beginShape();
    vertex(+15, -30);
    vertex(+23, -40);
    vertex(+23, -45);
    vertex(+26, -50);
    vertex(+26, -55);
    vertex(+28, -60);
    vertex(+23, -65);
    vertex(+20, -64);
    vertex(+20, -60);
    vertex(+19, -56);
    vertex(+17, -53);
    vertex(+16, -50);
    vertex(+16, -45);
    vertex(+17, -43);
    vertex(+16, -40);
    vertex(+13, -30);
    endShape();
    fill(255, 255, 255);
    noStroke();
    triangle(+28, -60, +25, -58, +21, -62);
    triangle(+20, -60, +20, -55, +16, -56);
    triangle(+25, -50, +25, -55, +21, -52);
    triangle(+20, -44, +22, -50, +18, -49);

    popMatrix();
};
function Cluber (x, y, speed, stop, dmg) {
    
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.health = 100;
    this.range = 40;
    this.moving = true;
    this.stop = stop;
    this.dmg = strength.club;
    this.w = 1;
    
    this.type = "cluber";  //should be clubber
}
Cluber.prototype.display = function () {
    if(Game.advance===1&&this.moving===true){
        if(this.x > 0){
            this.x -= this.speed;
        }
        if(this.y>Game.spawn){
        this.y=this.y-this.speed;
        }
        if(this.y<Game.spawn){
        this.y=this.y+this.speed;
        }
        this.w = -1;
    }//retreat
    if(Game.advance===2&&this.moving===true){
        if(this.y>this.stop&&this.x>80){
                this.y=this.y-this.speed;
            }
        if(this.y<this.stop&&this.x>80){
                this.y=this.y+this.speed;
            }
        if(this.x>500){
            this.x -= this.speed;
            this.w = -1;
        }
        if(this.x<500){
            this.x += this.speed;
            this.w = 1;
        }
    }//normal
    if(Game.advance===3&&this.moving===true){
        this.w = 1;
    }//attack
    Clu(this.x, this.y, this.w, 1);
    if(this.health<100){
        noStroke();
        fill(255, 0, 0);
        rect(this.x-25, this.y-85, 50, 5);
        fill(0, 255, 4);
        rect(this.x-25, this.y-85, this.health/2, 5);
        this.health = this.health+0.01; 
    }
};
Cluber.prototype.pickTarget = function(){
    var target;
    var closestDist = Infinity;
    
    for(var i = 0; i < zombies.length; i ++){
        
        var distance = dist(this.x, this.y, zombies[i].x, zombies[i].y);
        if(distance < closestDist){
            target = zombies[i];
            closestDist = distance;
        }
    }
    
    return(target);
};
Cluber.prototype.attack = function(){
    this.moving = true;
    if(Game.advance === 3){
        var target = this.pickTarget();
        if(target && dist(target.x, target.y, this.x, this.y) < 200){
            //find the angle
            var ang = atan2(this.y - target.y, this.x - target.x);
    
            //update movement
            this.x -= cos(ang) * this.speed;
            this.y -= sin(ang) * this.speed;
            
            this.moving = false;
        
        }
        else if(this.x < 1200){
            if(this.y>300){
                this.y -= this.speed;
            }
            if(this.y<270){
                this.y += this.speed;
            }
            this.x += this.speed;
        }
        if(this.x>1202){
            this.x=1200;
        }
    }
};

var Min = function(x, y, s, s1){
    pushMatrix();
    translate(x, y);
    scale(s, s1);
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    ellipse(0, -60, 15, 15);
    stroke(99, 69, 3);
    line(+20, -35, -3, -60);
    stroke(84, 84, 84);
    noFill();
    bezier(-10, -50, -10, -70, 0, -65, +10, -65);
    noStroke();
    fill(84, 84, 84);
    triangle(+12, -66, +11, -62, +17, -61);
    stroke(0, 0, 0);
    line(0, -50, 0, -20);
    line(0, -20, -5, 0);
    line(+6, -13, 0, -19);
    line(+6, -13, +8, 0);
    line(0, -50, +6, -35);
    line(+15, -40, +6, -35);
    line(0, -50, -7, -40);
    line(-7, -30, -7, -40);
    line(-5, 0, -1, 0);
    line(+7, 0, +11, 0);

    popMatrix();
};
function Miner (x, y, speed, pile) {
    
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.pile = pile;
    this.health = 100;
    this.w = 1;
    
    this.type = "miner";
    
}
Miner.prototype.display = function () {
    //{
    if(this.pile === 1&&this.x<Golds.x1&&Game.advance!==1){
        this.x=this.x+this.speed;
    }
    if(this.pile === 1&&this.y>Golds.y1&&this.x>80&&Game.advance!==1){
        this.y=this.y-this.speed;
    }
    if(this.pile === 1&&this.y<Golds.y1&&this.x>80&&Game.advance!==1){
        this.y=this.y+this.speed;
    }
    
    //}moving to pile 1
    //{
    if(this.pile === 2&&this.x<Golds.x2&&Game.advance!==1){
        this.x=this.x+this.speed;
    }
    if(this.pile === 2&&this.y<Golds.y2&&this.x>80&&Game.advance!==1){
        this.y=this.y+this.speed;
    }
    if(this.pile === 2&&this.y>Golds.y2&&this.x>80&&Game.advance!==1){
        this.y=this.y-this.speed;
    }
    //}moving to pile 2
    this.w = 1;
    if(Game.advance===1){
        if(this.x>0){
        this.x=this.x-this.speed;
        }
        if(this.y>Game.spawn){
        this.y=this.y-this.speed;
        }
        if(this.y<Game.spawn){
        this.y=this.y+this.speed;
        }
        this.w = -1;
    }//retreat
    if(this.pile === 1&&this.x>Golds.x1-5&&this.x<Golds.x1+5&&this.y>Golds.y1-5&&this.y<Golds.y1+5){
        player_gold=player_gold+strength.miner;
    }//gains for pile 1
    if(this.pile === 2&&this.x>Golds.x2-5&&this.x<Golds.x2+5&&this.y>Golds.y2-5&&this.y<Golds.y2+5){
        player_gold=player_gold+strength.miner;
    }//gains for pile 2
    Min(this.x, this.y, this.w, 1);
    if(this.health<100){
        noStroke();
        fill(255, 0, 0);
        rect(this.x-25, this.y-85, 50, 5);
        fill(0, 255, 4);
        rect(this.x-25, this.y-85, this.health/2, 5);
        this.health = this.health+0.01; 
    }
};
Miner.prototype.attack = function(){}; //NO FUNCTION BUT NEEDED SO THE GAME DOESNT CRASH
//}//character vars
//{
var Zom = function(x, y, s){
    pushMatrix();
    translate(x, y);
    scale(-s, s);
    strokeWeight(5);
    stroke(14, 41, 1);
    fill(14, 41, 1);
    ellipse(5, -55, 15, 15);
    line(0, -50, 0, -20);
    line(0, -20, -5, 0);
    line(+6, -13, 0, -19);
    line(+6, -13, +8, 0);
    line(0, -50, +6, -35);
    line(+15, -30, +6, -35);
    line(0, -45, 17, -40);
    line(-5, 0, -1, 0);
    line(+7, 0, +11, 0);
    strokeWeight(1);
    popMatrix();
};
function Zombie (x, y, speed, dmg) {
    
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.health = 100;
    this.range = 40;
    this.dmg = random(0.2, 0.3);
    
}
Zombie.prototype.display = function () {
    Zom(this.x, this.y, 1);
    if(this.health<100){
        noStroke();
        fill(255, 0, 0);
        rect(this.x-25, this.y-85, 50, 5);
        fill(0, 255, 4);
        rect(this.x-25, this.y-85, this.health/2, 5);
    }
};
Zombie.prototype.pickTarget = function(){
    var target;
    var closestDist = Infinity;
    
    for(var i = 0; i < characters.length; i ++){
        
        var distance = dist(this.x, this.y, characters[i].x, characters[i].y);
        if(distance < closestDist){
            target = characters[i];
            closestDist = distance;
        }
    }
    
    return(target);
};
Zombie.prototype.attack = function(){
    var target = this.pickTarget();
    if(target && dist(target.x, target.y, this.x, this.y) < 200){
        //find the angle
        var ang = atan2(this.y - target.y, this.x - target.x);

        //update movement
        this.x -= cos(ang) * this.speed;
        this.y -= sin(ang) * this.speed;
        
    }
    else if(this.x > 80){
        this.x -= this.speed;
        if(this.x<500){
        if(this.y>330){
            this.y -= this.speed;
        }
        if(this.y<330){
            this.y += this.speed;
            }
        }
    }
     if(this.x<78){
        this.x = 80;
    }
};
//}zombie vars
var lvlbutton = function(x, y, num, sped) {
    pushMatrix();
    translate(x, y);
	fill(122, 81, 0);
	stroke(122, 102, 0);
	strokeWeight(3);
	ellipse(0, 0, 40, 40);
	if (dist(mouseX, mouseY, x, y) <= 40 / 2&&click&&maxlevel>=num) {
		scene="game";
		Golds.x1 = random(170, 300);
		Golds.y1 = random(140, 240);
		Golds.x2 = random(170, 300);
		Golds.y2 = random(height-50, 240);
		Zomspawnsp = sped;
		curlvl = num;
		characters.push(new Miner(0, Game.spawn, random(0.5, 1), round(random(1, 2))));
	}
	textAlign(CENTER, CENTER);
	textFont(SeB, 30);
	fill(255, 251, 0);
	text(num, 0, 0);
	if(num>maxlevel){
	noStroke();
	fill(0, 0, 0, 110);
	ellipse(0, 0, 45, 45);
	}
	if (dist(mouseX, mouseY, x, y) <= 40 / 2&&maxlevel>=num) {
		fill(0, 0, 0, 100);
		noStroke();
	    ellipse(0, 0, 40, 40);
	}
	strokeWeight(1);
	stroke(0, 0, 0);
	popMatrix();
};//level buttons
//}vars for game (game)
//{
var helmety = function(x, y, s , r){
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    fill(168, 5, 5);
    arc(0, 13, 60, 70, -80, 60);
    noFill();
    arc(0, 65, 40, 10, 180, 362);
    fill(38, 38, 38);
    noStroke();
    rect(-20, 30, 40, 10);
    rect(-10, 39, 20, 21);
    stroke(54, 35, 0);
    strokeWeight(10);
    line(-5, 20, 25, 230);
    strokeWeight(1);
    stroke(0);
    fill(112, 112, 112);
    triangle(-5, 10, 10, 50, -10, 53);
    fill(71, 71, 71);
    stroke(0);
    beginShape();
    vertex(-30, 60);
    vertex(-30, 10);
    vertex(30, 10);
    vertex(30, 60);
    vertex(10, 80);
    vertex(10, 40);
    vertex(20, 40);
    vertex(20, 30);
    vertex(-20, 30);
    vertex(-20, 40);
    vertex(-10, 40);
    vertex(-10, 80);
    vertex(-30, 60);
    endShape();
    arc(0, 15, 60, 50, 180, 362);
    fill(255, 0, 0);
    rotate(-10);
    quad(-10, -25, 10, -20, 5, 5, -10, 0);
    fill(51, 30, 2);
    translate(-190, -60);
    scale(0.8);
    beginShape();
    vertex(168, 382);
    vertex(179, 369);
    vertex(198, 359);
    vertex(203, 342);
    vertex(233, 343);
    vertex(245, 356);
    vertex(264, 346);
    vertex(273, 356);
    vertex(277, 369);
    vertex(295, 377);
    vertex(299, 383);
    endShape();
    popMatrix();
    popMatrix();
};//the helmet on a stick
var thickness = 200;//the is the uncovering for the lose & win scene
//}vars for defeat (lose)
draw= function() {
    try{
    switch(scene){
        case "logo":
            //{
            background(77, 77, 77);
            //background
            stroke(0, 0, 0);
            strokeWeight(5);
            line(0, 50, 100, 50);
            line(150, 100, 100, 50);
            line(150, 100, 150, 400);
            line(100, 200, 150, 200);
            line(0, 250, 100, 200);
            line(330, 400, 330, 256);
            line(400, 100, 150, 100);
            line(400, 100, 500, 0);
            line(300, 260, 500, 260);
            stroke(18, 18, 18);
            strokeWeight(10);
            point(10, 10);
            point(470, 10);
            point(390, 90);
            point(160, 90);
            point(10, 40);
            //
            point(10, 60);
            point(95, 60);
            point(135, 100);
            point(135, 190);
            point(10, 230);
            //
            point(10, 260);
            point(10, 390);
            point(140, 390);
            point(140, 210);
            //
            point(160, 390);
            point(320, 390);
            //
            point(160, 110);
            //
            point(490, 30);
            point(490, 250);
            point(345, 250);
            //
            point(490, 270);
            point(345, 270);
            point(490, 380);
            point(345, 390);
            pushMatrix();
            //the hole
            noStroke();
            fill(20);
            ellipse(250, 200, 199, 199);
            fill(38, 38, 38);
            ellipse(250, 200, 169, 169);
            fill(255);
            textAlign(CENTER);
            textFont(ABL, 30);
            text("Avenger", 250, 190);
            textSize(20);
            text("Presents...", 250, 220);
            //the falling away peice
            fill(77);
            translate(0, logoy);
            ellipse(250, 0, 200, 200);
            fill(0);
            arc(153, 0, 10, 50, 90, 270);
            arc(250, -97, 50, 10, 180, 360);
            stroke(0, 0, 0);
            strokeWeight(5);
            line(300, 0, 150, 0);
            line(330, 59, 300, 0);
            strokeWeight(10);
            stroke(18, 18, 18);
            point(160, -10);
            point(160, 10);
            point(290, 10);
            point(320, 60);
            //the cutting tool
            popMatrix();
            strokeWeight(1);
            pushMatrix();
            stroke(0, 0, 0);
            translate(250, logoy);
            rotate(logorot);
            line(0, 0, 0, 100);
            if(logorot<720&&gotime<0){
                logorot += 5;
            }//make it start rotating
            gotime -= 1;//start the count down
            stroke(255, 0, 0);
            noFill();
            if(logorot>20){
                arc(0, 0, 200, 200, 60, 90);
                strokeWeight(4);
                stroke(156, 84, 6);
                point(random(-10, 10), random(95, 105));
                point(random(-10, 10), random(95, 105));
            }//makes it look hot and sparking
            popMatrix();
            stroke(64, 63, 64);
            arc(250, logoy, 200, 200, 90, logorot+90);
            if(logorot>719&&gotime<-200){
                logoy += 5; 
            }//make the piece fall away
            if(logoy > 600){
                logofill +=2;
            }//make the screen get darker
            fill(0, 0, 0, logofill);
            rect(0, 0, width, height);
            if(logofill>300){
                scene = "home";
            }//make the scene "home"
            //}intro
        break;
        case "home":
            //{
            //{
            background(255, 255, 255);
            noStroke();
            for(var i = 0; i <= 155; i++) { 
                fill(lerpColor(color(0, 53, 225), color(250, 100, 0), i/200));
                rect(0, i, width, i);
                }//sky
            for(var i = 0; i <= 140; i++) { 
                fill(lerpColor(color(6, 38, 1), color(20, 370, 5), i/500));
                arc(250, i+300, width+100, i+width/5, 180, 360);
                }//ground
            //}ground & sky
            rectbutton(320, 150, color(240, 0, 0), "PLAY", function(){
                scene="level";
            });//play button
            rectbutton(320, 220, color(28, 0, 240), "HOW", function(){
                scene = "how";
            });//back button
            //{
            textFont(ABL);
            textSize(60);
            pushMatrix();
            translate(160, 55);
            fill(232, 230, 197);
            for(var i = 0; i < 360; i+= 30) {
                text("Stick War", sin(i)*2, cos(i)*2);
            }
            fill(0, 0, 0);
            text("Stick War", 0, 0);
            popMatrix();
            textFont(SeB);
            textSize(30);
            text("L E G A C Y", 260, 90);
            //}words
            //{
            grave(80, 280, 0.4);
            grave(20, 300, 0.5);
            grave(60, 350, 0.7);
            grave(260, 260, 0.4);
            grave(250, 300, 0.5);
            grave(270, 350, 0.8);
            grave(320, 300, 0.6);
            grave(400, 290, 0.5);
            grave(370, 350, 0.9);
            strokeWeight(20);
            stroke(6, 43, 0);
            line(450, 420, 400, 350);
            //}graves and zombie
            bowGuy(220, 180);
            spearGuy(100, 180);
            logo(430, 320, 0.15, 0.15);
            if(click&&mouseX>450&&mouseY>340){
                println("Would you like to sub?\nhttps://www.khanacademy.org/computer-programming/avengers-sub-page/5088508691267584");
            }//did they click my logo
            //{
            noStroke();
            fill(0, 0, 0, opacity);
            rect(0, 0, width, height);
            if(opacity>0){
                opacity=opacity-5;
            }
            //}uncover
            //}home
        break;
        case "how":
            //{
            background(8, 8, 8);
            WiseGuy(380, 225);//wizard
            talk(85, 40);//what the wizard is saying
            rectbutton(20, 340, color(5, 89, 7), "BACK", function(){
                scene="home";
            });//back button
            //}how
        break;
        case "level":
            //{
            //{
            Game.attacktime = 200;
            Game.advance = 2;
            Game.pause=false;
            Game.x = 0;
            Game.player = 100;
            Game.enemy = 100;
            player_gold = GoldS;
            characters = [];
            Game.archers = 0;
            zombies = [];
            //}reset stats
            background(219, 185, 92);
            noStroke();
            for(var i = 0; i <= 200; i++) { 
                fill(lerpColor(color(220, 185, 92), color(54, 42, 3), i/300));
                rect(0, i, width, i);
            }//background
            fill(54, 42, 3);
            fill(0, 0, 0);
            textAlign(LEFT);
            textFont(SeB, 50);
            text("LEVELS", 270, 50);
            rect(270, 10, 195, 5);
            rect(270, 52, 195, 5);
            noFill();
            stroke(110, 77, 0);
            strokeWeight(10);
            bezier(50, 100, 1200, 150, -700, 300, 450, 300);//path
            //{
            stroke(184, 149, 149);
            lvlbutton(50, 100, 1, 500);
            lvlbutton(120, 105, 2, 470);
            lvlbutton(190, 110, 3, 470);
            lvlbutton(260, 115, 4, 300);
            lvlbutton(330, 122, 5, 220);
            lvlbutton(395, 135, 6, 190);
            lvlbutton(355, 190, 7, 190);
            lvlbutton(280, 205, 8, 180);
            lvlbutton(210, 225, 9, 180);
            lvlbutton(140, 245, 10, 185);
            lvlbutton(170, 290, 11, 170);
            lvlbutton(240, 295, 12, 175);
            lvlbutton(310, 295, 13, 180);
            lvlbutton(380, 295, 14, 250);
            lvlbutton(450, 300, 15, 90);
            //}levels
            rectbutton(10, 340, color(107, 62, 4), "BACK", function(){
                scene="home";
            });//back button
            rectbutton(120, 340, color(107, 62, 4), "SHOP", function(){
                scene="upgrades";
            });//shop button
            //}levels page
        break;
        case "upgrades":
            //{
            background(8, 136, 196);
            //{
            tree(10, 190, 2, 3, -10);
            tree(60, 190, 2, 3, -5);
            tree(120, 170, 2, 4, 10);
            tree(160, 190, 1, 2, 5);
            tree(200, 170, 2, 3, -10);
            tree(260, 160, 1, 3, 5);
            tree(320, 190, 2, 2, 10);
            tree(360, 190, 2, 3, -5);
            tree(415, 190, 2, 2, 5);
            tree(470, 190, 2, 3, 5);
            //}trees
            fill(5, 87, 2);
            line(0, 260, 600, 260);
            noStroke();
            arc(250, 400, width+300, 300, 180, 360);
            Min(40, 330, 1.5);
            Upbutton(65, 300, function(){
                lvl.M=lvl.M+1;
                strength.miner=strength.miner+0.025;
            }, lvl.M);//miner upgrade button
            Clu(125, 330, 1.5);
            Upbutton(150, 300, function(){
                lvl.C=lvl.C+1;
                strength.club=strength.club+0.2;
            }, lvl.C);//cluber upgrade button
            Arc(210, 330, 1.5);
            Upbutton(235, 300, function(){
                lvl.A=lvl.A+1;
                strength.bow=strength.bow+0.1;
            }, lvl.A);//archer upgrade button
            Cen(295, 330, 1.5);
            Upbutton(325, 300, function(){
                lvl.Cen=lvl.Cen+1;
                strength.spear=strength.spear+0.3;
            }, lvl.Cen);//centurian upgrade button
            Wiz(385, 330, 1.5);
            Upbutton(420, 300, function(){
                lvl.W=lvl.W+1;
                strength.wizard=strength.wizard+0.2;
            }, lvl.W);//wizard upgrade button
            fill(105, 105, 105);
            rect(316, 0, 3, 100);
            rect(496, 0, 3, 100);
            rect(21, 0, 3, 10);
            rect(191, 0, 3, 10);
            fill(87, 60, 3);
            rect(300, 10, 200, 100);
            rect(10, 10, 200, 50);
            fill(0, 0, 0);
            textSize(30);
            text("ARMORY", 30, 45);
            fill(41, 29, 0);
            text("ARMORY", 31, 46);
            rectbutton(390, 30, color(5, 89, 7), "BACK", function(){
                scene="level";
            });//back button
            //{
            strokeWeight(3);
            stroke(105, 105, 105);
            noFill();
            arc(315, 5, 10, 20, 80, 280);
            arc(495, 5, 10, 20, 80, 280);
            arc(25, 5, 10, 20, -20, 80);
            arc(195, 5, 10, 20, -20, 80);
            //}chains
            //{
            fill(4, 255, 0);
            stroke(0, 0, 0);
            strokeWeight(1);
            beginShape();
                vertex(330, 30);
                vertex(340, 45);
                vertex(335, 45);
                vertex(335, 60);
                vertex(325, 60);
                vertex(325, 45);
                vertex(320, 45);
                vertex(330, 30);
            endShape();
            fill(255, 255, 255);
            textSize(15);
            text(upgrades, 340, 60);
            //}upgrade indacation
            //}armory/upgrades/shop/whatever
        break;
        case "game":
            textFont(ABL);
            if(Game.pause===false){
                textAlign(LEFT);
                if(maxlevel>2){
                    owned.bow = true;
                }//allows user to get archer
                if(maxlevel>3){
                    owned.spear = true;
                }//allows user to get cluber
                if(maxlevel>4){
                    owned.wizard = true;
                }//allows user to get wizard
                //{
                noStroke();
                for(var i = 0; i <= 65; i++) { 
                    fill(lerpColor(color(0, 13, 125), color(212, 205, 11), i/100));
                    rect(0, i+10, width, i);
                }//sky
                pushMatrix();
                translate(Game.x, -130);
                for(var x=0; x < 1400; x++) {
                var noiseVal = noise((n+x)*noiseScale, noiseScale*50);
                    stroke(181, 179, 181);
                    strokeWeight(1);
                    line(x, noiseVal*400, x, noiseVal*146+300);
                }//snow
                popMatrix();
                pushMatrix();
                translate(Game.x, -120);
                for(var x=0; x < 1400; x++) {
                var noiseVal = noise((n+x)*noiseScale, noiseScale*50);
                    stroke(51, 51, 51);
                    strokeWeight(1);
                    line(x, noiseVal*400, x, noiseVal*146+300);
                }//light mountains
                popMatrix();
                pushMatrix();
                translate(Game.x, -90);
                for(var x=0; x < 1400; x++) {
                var noiseVal = noise((n+x)*noiseScale, noiseScale*50);
                    stroke(51, 51, 51);
                    strokeWeight(1);
                    line(x, noiseVal*400, x, noiseVal*146+300);
                }//dark mountains
                popMatrix();
                noStroke();
                for(var i = 0; i <= 140; i++) { 
                    fill(lerpColor(color(6, 38, 1), color(20, 370, 5), i/500));
                    rect(0, i+125, width, i);
                }//ground
                //}ground & sky
                pushMatrix();
                translate(Game.x, 0);
                for(var a = 0; a < 50; a++) {
                    grassX.push(random(0, 1350));
                    grassY.push(random(140, 390));
                    grass(grassX[a], grassY[a], 0.8);
                }//*drum roll*...grass!
                //{
                if(mouseX>width-50&&Game.x>-Game.map&&mouseY>120){
                    Game.x = Game.x - Game.speed;
                }//right
                if(mouseX<50&&Game.x<0&&mouseY>60){
                    Game.x = Game.x + Game.speed;
                
                }//left
                //}moving map
                //{
                gold(Golds.x1+35, Golds.y1-30, -1, 1);
                gold(Golds.x2-30, Golds.y2-30, 1);
                //}gold piles
                //{
                for (var i = 0; i < characters.length; i++) {
                    characters[i].display();
                    characters[i].attack();
                    if(characters[i].x<80){
                        Game.in_castle = true;
                    }//is there an archer in the castle
                    if(characters[i].x>80){
                        Game.in_castle = false;
                    }//or not
                    if(characters[i].x>1150&&characters[i].type === "archer"||characters[i].x>1100&&characters[i].type === "wizard"){
                        Game.enemy -= characters[i].dmg/25;
                    }//dmg delt to zombies' tower if character is ranged
                    if(characters[i].x>1200&&characters[i].type === "cluber"||characters[i].x>1190&&characters[i].type === "centurian"){
                        Game.enemy -= characters[i].dmg/20;
                    }//dmg delt to zombies' tower if character is melee
                    if(characters[i].x>800){
                        crossedthatline = true;
                    }//conferms that the user has begun their attack
                    else{
                        crossedthatline = false;
                    }
                    if(characters[i].health <= 0){
                        if(characters[i].type === "archer"){
                            Game.archers --;
                        }
                        characters.splice(i, 1);//get rid of the character if there health is less than zero
                    }//kill da character
                }
                //}draws characters
                //{
                if(Game.advance===1&&Game.archers > 0&&Game.in_castle){
                    Arc(70, 160);
                }//makes archer on top of castle
                strokeWeight(1);
                fill(77, 76, 76);
                stroke(0, 0, 0);
                beginShape();
                    vertex(0, 330);
                    vertex(80, 330);
                    vertex(80, 250);
                    vertex(85, 230);
                    vertex(100, 225);
                    vertex(100, 225);
                    vertex(100, 160);
                    vertex(110, 150);
                    vertex(110, 130);
                    vertex(90, 130);
                    vertex(90, 140);
                    vertex(80, 140);
                    vertex(80, 130);
                    vertex(60, 130);
                    vertex(60, 140);
                    vertex(50, 140);
                    vertex(50, 130);
                    vertex(30, 130);
                    vertex(30, 140);
                    vertex(20, 140);
                    vertex(20, 130);
                    vertex(0, 130);
                endShape();
                //{
                if(Game.player<100){
                    noStroke();
                    fill(255, 0, 0);
                    rect(0, 90, 100, 10);
                    fill(0, 255, 0);
                    rect(0, 90, Game.player, 10);
                }
                if(Game.player<75){
                    strokeWeight(2);
                    stroke(0, 0, 0);
                    line(99, 200, 60, 220);
                    line(79, 210, 70, 200);
                    line(60, 195, 70, 200);
                }
                if(Game.player<50){
                    strokeWeight(2);
                    stroke(0, 0, 0);
                    line(70, 215, 60, 250);
                    line(80, 265, 60, 250);
                    line(70, 245, 60, 250);
                    line(70, 257, 60, 280);
                    
                }
                if(Game.player<25){
                    strokeWeight(2);
                    stroke(0, 0, 0);
                    line(65, 230, 40, 245);
                    line(80, 290, 65, 272);
                    line(50, 310, 73, 282);
                    line(59, 300, 33, 282);
                }
                //}graphics for damaged castle
                //}castle
                //{
                //{
                fill(112, 112, 112);
                stroke(0, 0, 0);
                strokeWeight(2);
                quad(1300, 300, 1200, 300, 1210, 270, 1290, 270);
                beginShape();
                    vertex(1230, 270);
                    vertex(1235, 220);
                    vertex(1250, 200);
                    vertex(1250, 150);
                    vertex(1200, 150);
                    vertex(1200, 140);
                    vertex(1270, 140);
                    vertex(1290, 160);
                    vertex(1290, 200);
                    vertex(1280, 200);
                    vertex(1280, 165);
                    vertex(1265, 150);
                    vertex(1265, 200);
                    vertex(1280, 270);
                    vertex(1270, 270);
                    vertex(1255, 215);
                    vertex(1245, 230);
                    vertex(1240, 270);
                    vertex(1230, 270);
                endShape();
                ellipse(1260, 127, 35, 35);
                arc(1201, 145, 10, 10, 90, 270);
                arc(1285, 199, 10, 10, 0, 180);
                //}zombies statue
                //{
                if(Game.enemy<75){
                    stroke(0, 0, 0);
                    strokeWeight(1);
                    line(1206, 280, 1220, 290);
                    line(1226, 270, 1212, 284);
                    line(1230, 280, 1217, 279);
                    line(1230, 280, 1237, 285);
                }
                if(Game.enemy<50){
                    line(1230, 270, 1238, 260);
                    line(1235, 264, 1236, 240);
                    line(1236, 240, 1250, 200);
                    line(1266, 200, 1245, 215);
                }
                if(Game.enemy<25){
                    line(1266, 200, 1260, 235);
                    line(1276, 250, 1262, 225);
                    line(1260, 205, 1250, 170);
                }
                if(Game.enemy<100){
                    noStroke();
                    fill(255, 0, 0);
                    rect(1205, 305, 90, 10);
                    fill(0, 255, 0);
                    rect(1205, 305, Game.enemy-10, 10);
                }
                //}damage graphics for the zombie statue
                for (var i = 0; i < zombies.length; i++) {
                    zombies[i].display();
                    zombies[i].attack();
                    if(zombies[i].health <= 0){
                        zombies.splice(i, 1);//get rid of zombie if their life is less than zero
                    }//kill da zombie
                    if(Game.advance===1&&characters.length>0&&zombies[i].x<500&&Game.in_castle){
                        zombies[i].health-=(Game.archers*strength.bow)/10;
                    }//makes archer fire of zombie if on defence
                    if(zombies[i].x<80){
                        Game.player-=0.05;
                        
                    }//deleing dmg to player's castle
                    if(zombies[i].health <= 0){
                        zombies.splice(i, 1);//get rid of zombie if their life is less than zero
                    }//kill da zombie
                }
                if(Game.attacktime<0||crossedthatline){
                if (frameCount % Zomspawnsp < 1) {
                    zombies.push(new Zombie(1150, random(200, 350), random(0.5, 1), round(random(1, 2))));
                    if(Zomspawnsp>80){
                        Zomspawnsp -= 3;
                    }
                
                }
                if (frameCount % Zomspawnsp < 1 && Game.attacktime<-400) {
                    zombies.push(new Zombie(1150, random(200, 350), random(0.5, 1), round(random(1, 2))));
                    if(Zomspawnsp>80){
                        Zomspawnsp -= 3;
                    }
                
                }
                if (frameCount % Zomspawnsp < 1 && Game.attacktime<-1000) {
                    zombies.push(new Zombie(1150, random(200, 350), random(0.5, 1), round(random(1, 2))));
                }
                if (frameCount % Zomspawnsp < 1&&curlvl>8) {
                    zombies.push(new Zombie(1150, random(200, 350), random(0.5, 1), round(random(1, 2))));
                    if(Zomspawnsp>80){
                        Zomspawnsp -= 3;
                    }
                }
                }//zombie spawning
                //}enemys spawn
                popMatrix();
                //{
                strokeWeight(1);
                stroke(0, 0, 0);
                fill(79, 54, 3);
                arc(width, 0, 250, 250, 90, 180);
                beginShape();
                vertex(400, 0);
                vertex(0, 0);
                vertex(0, 60);
                vertex(300, 60);
                vertex(350, 30);
                vertex(380, 30);
                endShape();
                fill(46, 31, 1);
                arc(width, 0, 150, 150, 90, 180);
                cirbutton(width-95, 25, 40, 40, function(){
                    Game.advance = 1;
                }, width);//defend
                cirbutton(width-70, 70, 40, 40, function(){
                    Game.advance = 2;
                }, width);//normal
                cirbutton(width-25, 95, 40, 40, function(){
                    Game.advance = 3;
                }, width);//attack
                cirbutton(width-30, 30, 60, 60, function(){
                    Game.pause = true;
                }, width);//pause
                // these are the grapics for the buttons v
                //{
                fill(0);
                rect(395, 25, 18, 3);
                rect(395, 25, 5, 10);
                rect(408, 25, 5, 10);
                beginShape();
                vertex(395, 23);
                vertex(392, 20);
                vertex(392, 15);
                vertex(395, 15);
                vertex(396, 19);
                vertex(402, 19);
                vertex(402, 15);
                vertex(408, 15);
                vertex(408, 19);
                vertex(414, 19);
                vertex(414, 15);
                vertex(417, 15);
                vertex(417, 20);
                vertex(414, 23);
                endShape();
                //}castle
                //{
                noFill();
                quad(430, 55, 440, 65, 430, 85, 420, 65);
                fill(0);
                triangle(430, 55, 430, 85, 420, 65);
                //}sheild
                //{
                fill(0, 0, 0);
                quad(475, 77, 472, 84, 472, 100, 475, 100);
                fill(189, 199, 4);
                stroke(0);
                line(475, 77, 478, 84);
                line(478, 100, 478, 84);
                fill(0, 0, 0);
                rect(467, 100, 15, 3);
                rect(473, 102, 3, 7);
                rect(462, 20, 5, 20);
                rect(473, 20, 5, 20);
                //}sword
            //}right buttons thingys
                //{
                textSize(13);
                if(owned.miner){
                    cirbutton(30, 25, 40, 40, function(){
                        characters.push(new Miner(0, Game.spawn, random(0.5, 1), round(random(1, 2))));
                        player_gold=player_gold-150;
            }, characters.length<=49&&player_gold>149);//miner
                    fill(0, 0, 0);
                    text("150", 17, 56);
                    pushMatrix();
                    rotate(-35);
                    rect(10, 30, 2, 20);
                    noFill();
                    strokeWeight(2);
                    arc(11, 35, 20, 10, 180, 360);
                    strokeWeight(1);
                    popMatrix();
                }//if they can get the miner show this
                if(owned.club){
                    cirbutton(80, 25, 40, 40, function(){
                    characters.push(new Cluber(0, Game.spawn, random(1, 1.5), random(170, 380)));
                        player_gold=player_gold-125;
            }, characters.length<=49&&player_gold>124);//club
                    fill(0, 0, 0);
                    text("125", 65, 56);
                    beginShape();
                    vertex(75, 40);
                    vertex(77, 35);
                    vertex(76, 30);
                    vertex(74, 30);
                    vertex(77, 26);
                    vertex(76, 19);
                    vertex(81, 16);
                    vertex(83, 18);
                    vertex(85, 20);
                    vertex(84, 23);
                    vertex(85, 27);
                    vertex(82, 30);
                    vertex(83, 35);
                    vertex(80, 35);
                    vertex(77, 41);
                    endShape();
                }//if they can get the cluber show this
                if(owned.bow){
                    cirbutton(130, 25, 40, 40, function(){
                        characters.push(new Archer(0, Game.spawn, random(0.7, 1), random(170, 380)));
                        player_gold=player_gold-300;
                        Game.archers ++;
                }, characters.length<=49&&player_gold>299);//bow
                    fill(0, 0, 0);
                    text("300", 115, 56);
                    pushMatrix();
                    rotate(50);
                    noFill();
                    strokeWeight(3);
                    arc(103, -81, 30, 20, 180, 360);
                    strokeWeight(1);
                    fill(0, 0, 0);
                    popMatrix();
                    line(117, 15, 138, 40);
                    triangle(135, 15, 140, 20, 141, 14);
                    line(140, 15, 120, 35);
                    line(116, 34, 120, 35);
                    line(120, 38, 120, 35);
                }//if they can get the archer show this
                if(owned.spear){
                    cirbutton(180, 25, 40, 40, function(){
                        characters.push(new Centurian(0, Game.spawn, random(0.5, 1), random(170, 380)));
                        player_gold=player_gold-500;
            }, characters.length<=49&&player_gold>499);//spear
                    fill(0, 0, 0);
                    text("500", 165, 56);
                    beginShape();
                    vertex(177, 35);
                    vertex(172, 30);
                    vertex(172, 25);
                    vertex(182, 20);
                    vertex(187, 25);
                    vertex(187, 30);
                    vertex(186, 25);
                    vertex(182, 25);
                    vertex(181, 30);
                    vertex(187, 38);
                    endShape();
                    bezier(167, 30, 162, 12, 180, 15, 190, 20);
                }//if they can get the centurian show this
                if(owned.wizard){
                    cirbutton(230, 25, 40, 40, function(){
                        characters.push(new Wizard(0, Game.spawn, random(0.5, 0.8), random(170, 380)));
                        player_gold=player_gold-1200;
            }, characters.length<=49&&player_gold>1199);//wizard
                    fill(0, 0, 0);
                    text("1200", 210, 56);
                    beginShape();
                    vertex(245, 30);
                    vertex(220, 40);
                    vertex(227, 30);
                    vertex(221, 19);
                    vertex(215, 25);
                    vertex(220, 15);
                    vertex(233, 26);
                    endShape();
                }//if they can get the wizard show this
                characters.sort(function(chA, chB){return chA.y - chB.y;});//thanks to Lerry Serflaten for this! (it make the images apear behind another image if it is higher)
                //}character buying buttons
                //{
                fill(0, 0, 0);
                textSize(15);
                text(characters.length+" / 50", 280, 20);
                ellipse(270, 10, 7, 7);
                bezier(265, 20, 265, 10, 275, 10, 275, 20);
                text("$ "+round(player_gold), 260, 40);
                //}gold and persons shower
                //{
                for(var i = 0;i < characters.length;i++){
                    for(var j = 0;j < zombies.length;j++){
                        var Characters = characters[i];
                        var Zombies = zombies[j];
                        if(Characters.x>Zombies.x-Zombies.range&&Characters.x<Zombies.x+5&&Characters.y>Zombies.y-60&&Characters.y<Zombies.y){
                            Characters.health-=Zombies.dmg;
                        }//is the character in range of the zombie?
                        if(Zombies.x<Characters.x+Characters.range&&Zombies.x>Characters.x-5&&Characters.y>Zombies.y-60&&Characters.y<Zombies.y&&Game.advance!==1){
                            Zombies.health-=Characters.dmg;
                        }//is the zombie in range of the character?
                        
                    }
                }
                //}people attacking zombies & vice versa
                if(Game.player<0){
                    scene = "lose";
                    thickness = 200;
                }//did they lose
                if(Game.enemy<10){
                    scene = "win";
                    thickness = 200;
                }//or win?
                Game.attacktime -= 0.05;
                //}interactions bettween zombies and people
            }
            //{
            if(Game.pause){
                fill(77, 77, 77, 150);
                rect(0, 0, width, height);
                //{
                background(255, 255, 255);
                noStroke();
                for(var i = 0; i <= 155; i++) { 
                    fill(lerpColor(color(0, 53, 225), color(250, 100, 0), i/200));
                    rect(0, i, width, i);
                }//sky
                for(var i = 0; i <= 140; i++) { 
                    fill(lerpColor(color(6, 38, 1), color(20, 370, 5), i/500));
                    arc(250, i+300, width+100, i+width/5, 180, 360);
                }//ground
                //}ground & sky
                spearGuy(380, 180);
                spearGuy(120, 180, -1, 1);
                textFont(ABL, 60);
                fill(15, 15, 15);
                textAlign(CENTER);
                text("Paused", 250, 70);
                cirbutton(250, 190, 70, 70, function(){
                    Game.pause=false;
                }, width);//unpause
                fill(0, 0, 0);
                triangle(240, 170, 240, 210, 270, 190);
                cirbutton(250, 280, 70, 70, function(){
                    scene="level";
                }, width);//leave
                fill(0, 0, 0);
                triangle(245, 265, 245, 295, 230, 280);
                rect(244, 270, 20, 20);
                
            }
            //}//pause
        break;
        case "lose":
            //{
            //{
                noStroke();
                for(var i = 0; i <= 165; i++) { 
                    fill(lerpColor(color(0, 13, 125), color(212, 205, 11), i/220));
                    rect(0, i, width, i+100);
                }//sky
                pushMatrix();
                translate(Game.x, -5);
                for(var x=0; x < 600; x++) {
                var noiseVal = noise((n+x)*noiseScale, noiseScale*50);
                    stroke(181, 179, 181);
                    strokeWeight(1);
                    line(x, noiseVal*400, x, noiseVal*146+300);
                }//snow
                popMatrix();
                pushMatrix();
                translate(Game.x, 10);
                for(var x=0; x < 600; x++) {
                var noiseVal = noise((n+x)*noiseScale, noiseScale*50);
                    stroke(51, 51, 51);
                    strokeWeight(1);
                    line(x, noiseVal*400, x, noiseVal*146+300);
                }//light mountains
                popMatrix();
                pushMatrix();
                translate(Game.x, 50);
                for(var x=0; x < 600; x++) {
                var noiseVal = noise((n+x)*noiseScale, noiseScale*50);
                    stroke(51, 51, 51);
                    strokeWeight(1);
                    line(x, noiseVal*400, x, noiseVal*146+300);
                }//dark mountains
                popMatrix();
                noStroke();
                for(var i = 0; i <= 140; i++) { 
                    fill(lerpColor(color(6, 38, 1), color(20, 370, 5), i/200));
                    rect(0, i+325, width, i);
                }//ground
                //}background
            textAlign(CENTER);
            textFont(ABL, 60);
            fill(0, 0, 0);
            text("Defeat", 250, 70);
            cirbutton(250, 130, 70, 70, function(){
                scene="level";
            }, width);//leave button
            fill(0, 0, 0);
            triangle(245, 115, 245, 145, 230, 130);
            rect(244, 120, 20, 20);
            //{
            pushMatrix();
            fill(59, 58, 58);
            scale(0.8);
            translate(50, -70);
            beginShape();
            vertex(151, 498);
            vertex(168, 480);
            vertex(188, 481);
            vertex(199, 446);
            vertex(216, 442);
            vertex(248, 364);
            vertex(233, 355);
            vertex(242, 331);
            vertex(269, 343);
            vertex(262, 356);
            vertex(279, 364);
            vertex(290, 354);
            vertex(304, 361);
            vertex(301, 375);
            vertex(310, 380);
            vertex(315, 365);
            vertex(330, 375);
            vertex(325, 385);
            vertex(331, 388);
            vertex(340, 375);
            vertex(360, 389);
            vertex(355, 402);
            vertex(346, 399);
            vertex(296, 471);
            vertex(312, 477);
            vertex(316, 492);
            vertex(319, 497);
            endShape();
            popMatrix();
            helmety(250, 170, 0.9, 10);
            helmety(50, 200, 0.7, 10);
            helmety(450, 230, 0.6, 10);
            helmety(350, 270, 0.3, 10);
            helmety(150, 230, 0.5, 10);
            //}broken castle and centurian on a stick
            fill(0, 0, 0, thickness);
            rect(0, 0, width, height);
            thickness -= 1;
            //}defeat
        break;
        case "win":
            //{
            background(255, 255, 255);
            //{
                noStroke();
                for(var i = 0; i <= 65; i++) { 
                    fill(lerpColor(color(0, 13, 125), color(212, 205, 11), i/120));
                    rect(0, i, width, i+180);
                }//sky
                pushMatrix();
                translate(Game.x, -60);
                for(var x=0; x < 1400; x++) {
                var noiseVal = noise((n+x)*noiseScale, noiseScale*50);
                    stroke(181, 179, 181);
                    strokeWeight(1);
                    line(x, noiseVal*400, x, noiseVal*146+300);
                }//snow
                popMatrix();
                pushMatrix();
                translate(Game.x, -50);
                for(var x=0; x < 1400; x++) {
                var noiseVal = noise((n+x)*noiseScale, noiseScale*50);
                    stroke(51, 51, 51);
                    strokeWeight(1);
                    line(x, noiseVal*400, x, noiseVal*146+300);
                }//light mountains
                popMatrix();
                pushMatrix();
                translate(Game.x, -20);
                for(var x=0; x < 1400; x++) {
                var noiseVal = noise((n+x)*noiseScale, noiseScale*50);
                    stroke(51, 51, 51);
                    strokeWeight(1);
                    line(x, noiseVal*400, x, noiseVal*146+300);
                }//dark mountains
                popMatrix();
                noStroke();
                for(var i = 0; i <= 140; i++) { 
                    fill(lerpColor(color(6, 38, 1), color(20, 370, 5), i/500));
                    rect(0, i+280, width, i);
                }//ground
                //}ground & sky
            if(curlvl===15){
                scene="total win";
            }
            textFont(ABL, 60);
            textAlign(CENTER);
            fill(0, 0, 0);
            text("Victory", 250, 70);
            cirbutton(250, 130, 70, 70, function(){
                if(curlvl===maxlevel&&maxlevel<15){
                    maxlevel += 1;
                    upgrades += 1;
                }
                    scene="level";
            }, width);//leave
            fill(0, 0, 0);
            triangle(245, 115, 245, 145, 230, 130);
            rect(244, 120, 20, 20);
            //{
            fill(77, 77, 77);
            pushMatrix();
            beginShape();
            translate(90, 45);
            scale(0.6);
            vertex(228, 496);
            vertex(239, 433);
            vertex(270, 395);
            vertex(302, 495);
            vertex(315, 495);
            vertex(282, 377);
            vertex(283, 328);
            vertex(271, 322);
            vertex(265, 315);
            vertex(256, 315);
            vertex(257, 374);
            vertex(225, 423);
            vertex(207, 497);
            endShape();
            translate(70, 200);
            scale(0.8);
            beginShape();
            vertex(371, 377);
            vertex(371, 387);
            vertex(360, 392);
            vertex(355, 408);
            vertex(502, 408);
            vertex(474, 431);
            vertex(400, 431);
            vertex(400, 445);
            vertex(480, 447);
            vertex(518, 409);
            vertex(514, 351);
            vertex(503, 350);
            vertex(498, 377);
            vertex(372, 376);
            endShape();
            popMatrix();
            arc(376, 335, 5, 5, 180, 360);
            arc(326, 375, 8, 7, 90, 270);
            arc(420, 355, 30, 30, 180, 360);
            quad(210, 340, 290, 340, 300, 380, 200, 380);
            pushMatrix();
            fill(33, 20, 1);
            scale(0.6, 0.8);
            translate(450, 10);
            beginShape();
            vertex(220, 437);
            vertex(232, 430);
            vertex(241, 426);
            vertex(249, 431);
            vertex(260, 427);
            vertex(267, 432);
            vertex(277, 432);
            vertex(290, 437);
            endShape();
            popMatrix();
            //}broken statue
            fill(0, 0, 0, thickness);
            rect(0, 0, width, height);
            thickness -= 1;
            //}win
        break;
        case "total win":
            //{
            background(168, 168, 168);
            textFont(ABL, 60);
            textAlign(CENTER);
            fill(0, 0, 0);
            text("You won the\nwar!", 250, 70);
            textSize(20);
            text("Feel free to play the levels over again!\n\nAlso would you like to sub to me to\nsee more amazing games?", 250, 300);
            cirbutton(250, 230, 70, 70, function(){
                upgrades += 1;
                scene="level";
            }, width);//leave
            fill(0, 0, 0);
            triangle(245, 215, 245, 245, 230, 230);
            rect(244, 220, 20, 20);
            //}total win!
        break;
    }
    }
    catch(err){
        //println(err);
    }
    click = false;
    if(width < 500){
        throw{
            message: 'Please put this at the end of the url: "?width=500'
        };
    }//if the canvass is too small ohnoes will tell them =)
};
