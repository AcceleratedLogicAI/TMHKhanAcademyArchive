/**
 * Go Here to see the project, this is my work place, this link is to the original place where Among Us will be https://www.khanacademy.org/computer-programming/project-rebuilt-among-us/6080630785785856
VEXCESS: Navigation, bean
silverleaf12: Shields
PagaSaur: Admin
Daniel T: weapons
TheCodingLegend: Cafeteria, Engine Rooms
Ethan J: O2
Caige: Hallway outside communications, Security
NHBubba: Communications
Potato De Bato: Storage
SpiderFan01: personal maps and dark corridor
newninja: medbay
BirdySparrowCatcher: hallway outside lower engine
*/
//Loop Protector by @dkareh
(function(){return this;})().LoopProtector.prototype.leave = function(){};
//Pick your name here!⬇
var name = "astronaut321";
var state = "menu";
var orientation = false;
var playerX = -1894;
var playerY = -484;
var playerSpeed = 7;
var right = false;
var aligned = false;
var diverted = false;
var canAlign = false;
var canDivert = false;
var clicked = false;
var navTaskDone = false;
var navTextUp = 300;
var navDown = 100;
var navAlignTimer = 0;
var img;
var mapUp = false;

//these arrays hold the x and y values of all the NPCs. Add more values to add more players.
var NPCx = [-900];
var NPCy = [-46];


//i'm thinking this array should hold wether or not the NPCs are alive. 
var NPCstatuses = [];

//makes the dead body fall
var deadStep = [];

//this variable is self explanatory
var areYouImpostor = true;

//try changing this
var howFarAwayDoYouHaveToBeToKill = 88;

//this changes to true when you are close to an NPC
var canYouKill = [false];

var cantKill = 50;

var KillCharacter = function(x, y, s, col, step) {
  /** Author: Superelectronic12@Superelectronic **/
  this.step = step;
  pushMatrix();
  translate(x, y);
  scale(s);
noStroke();

if(step>=1&&step <30){
 fill(0, 0, 0);
            
            rect(181, 198, 43, 27, 13);
            rect(170, 200, 14, 24, 10);
            rect(182, 211, 21, 27, 10);
            rect(206, 211, 18, 24, 10);
            
          
         
           
           fill(0);
            ellipse(201,203,40,22);
             fill(lerpColor(color(0, 0, 0), col, 0.6));
            ellipse(202,202,35,16);
             fill(lerpColor(color(0, 0, 0), col, 0.2));
            ellipse(202,202,30,12);
            
            
            
            fill(lerpColor(color(0, 0, 0), col, 0.6));
            rect(173, 203, 8, 18, 55);
          
            rect(185, 212, 14, 24, 63);
            rect(210, 221, 10, 11, 23);
            triangle(195, 218, 185, 207, 185, 231);
            triangle(201, 219, 187, 220, 185, 221);
            triangle(220, 230, 221, 206, 208, 219);
            rect(189, 212, 27, 9);
            triangle(220, 216, 220, 228, 210, 215);
            
            fill(110);
            ellipse(200,195,7,7);
            ellipse(206,195,7,7);
            
            rect(200.5,195,5,10);
           fill(220);
            ellipse(200,195,5,5);
            ellipse(206,195,5,5);
             rect(201.5,195,3,10);
              ellipse(203,196,6,4);
           fill(lerpColor(color(0, 0, 0), col, 0.2));
            ellipse(203,206,10,4);
}
if(step>=1&&step<2){
     fill(220,0,0);
            ellipse(196,196,31,9);
             ellipse(191,199,32,9);
}
if(step>=2&&step<3){
     fill(220,0,0);
            ellipse(193,196,31,9);
             ellipse(188,199,32,9);
}
if(step>=3&&step<4){
     fill(220,0,0);
            ellipse(192,195,28,9);
             ellipse(187,198,28,9);
}
if(step>=4&&step<5){
     fill(220,0,0);
            ellipse(190,195,25,8);
             ellipse(185,198,25,8);
}
if(step>=5&&step<6){
     fill(220,0,0);
            ellipse(185,192,25,8);
             ellipse(180,195,25,8);
}
if(step>=6&&step<7){
     fill(220,0,0);
            ellipse(178,190,25,6);
             ellipse(173,194,20,6);
}
if(step>=7&&step<8){
     fill(220,0,0);
            ellipse(172,188,20,6);
             ellipse(170,192,16,6);
}
if(step>=8&&step<9){
     fill(220,0,0);
            ellipse(167,188,15,5);
             ellipse(167,192,12,6);
}
if(step>=9&&step<10){
     fill(220,0,0);
            ellipse(162,189,11,3);
             ellipse(165,193,9,4);
}
if(step>=10&&step<11){
     fill(220,0,0);
            ellipse(160,189,7,2);
             ellipse(160,194,5,2);
}

if(step>=30&&step <33){
 fill(0, 0, 0);
            pushMatrix();
         
            rect(181, 198, 43, 27, 13);
            rect(170, 200, 14, 16, 10);
            rect(182, 211, 21, 27, 10);
            rect(206, 211, 18, 24, 10);
            
          
         
           
           fill(0);
            ellipse(201,210,40,22);
             fill(lerpColor(color(0, 0, 0), col, 0.6));
            ellipse(202,209,35,16);
             fill(lerpColor(color(0, 0, 0), col, 0.2));
            ellipse(202,209,30,12);
            
            
            
            fill(lerpColor(color(0, 0, 0), col, 0.6));
            rect(173, 203, 8, 10, 55);
          
            rect(185, 219, 14, 16, 63);
            rect(210, 221, 10, 11, 23);
            triangle(195, 218, 185, 215, 185, 231);
            triangle(201, 219, 187, 220, 185, 221);
            triangle(220, 230, 221, 213, 208, 219);
            rect(189, 218, 27, 5);
            triangle(220, 225, 220, 226, 210, 215);
            
            
            
            pushMatrix();
            translate(0,47);
            scale(1,0.8);
            fill(110);
            ellipse(200,195,7,7);
            ellipse(206,195,7,7);
            
            rect(200.5,195,5,10);
           fill(220);
            ellipse(200,195,5,5);
            ellipse(206,195,5,5);
             rect(201.5,195,3,10);
              ellipse(203,196,6,4);
              
           fill(lerpColor(color(0, 0, 0), col, 0.2));
            ellipse(203,206,10,4);
            popMatrix();
            popMatrix();
}


if(step>=33&&step <36){
 fill(0, 0, 0);
            pushMatrix();
         
            rect(181, 198, 43, 27, 13);
           
       
            
          
         
           
     
            
               fill(lerpColor(color(0, 0, 0), col, 0.5));
               rect(185, 200, 36, 24, 13);
               
           
        
            
           
         
           
            
            
                  fill(0);
            ellipse(201,215,40,22);
             fill(lerpColor(color(0, 0, 0), col, 0.6));
            ellipse(202,214,35,16);
             fill(lerpColor(color(0, 0, 0), col, 0.2));
            ellipse(202,214,30,12);
            
            fill(0);
             rect(180, 195, 18, 12, 10);
             fill(lerpColor(color(0, 0, 0), col, 0.6));
            rect(182, 197, 14, 8, 55);
            
            pushMatrix();
            translate(0,376);
            scale(1,-0.8);
            fill(110);
            ellipse(200,195,7,7);
            ellipse(206,195,7,7);
            
            rect(200.5,195,5,10);
           fill(220);
            ellipse(200,195,5,5);
            ellipse(206,195,5,5);
             rect(201.5,195,3,10);
              ellipse(203,196,6,4);
              
           fill(lerpColor(color(0, 0, 0), col, 0.2));
            ellipse(203,206,10,4);
            popMatrix();
            popMatrix();
}

 if(step>=36){
 fill(0, 0, 0);
            pushMatrix();
        
            rect(181, 198, 43, 27, 13);
           
       
            
          
         
           
     
            
               fill(lerpColor(color(0, 0, 0), col, 0.5));
               rect(185, 200, 36, 24, 13);
               
           
        
            
           
         
           
            
            
                  fill(0);
            ellipse(201,219,40,27);
             fill(lerpColor(color(0, 0, 0), col, 0.6));
            ellipse(202,219,35,21);
             fill(lerpColor(color(0, 0, 0), col, 0.2));
            ellipse(202,219,30,17);
            
             pushMatrix();
            
            fill(0);
             rect(185, 195, 28, 12, 10);
             ellipse(189,204,14,14);
             fill(lerpColor(color(0, 0, 0), col, 0.6));
            rect(187, 197, 24, 8, 55);
             ellipse(189,204,10,10);
            popMatrix();
            pushMatrix();
            translate(-67,438);
            scale(1.2,-1.2);
            rotate(-6);
            fill(110);
            ellipse(200,195,7,7);
            ellipse(206,195,7,7);
            
            rect(200.5,195,5,10);
           fill(220);
            ellipse(200,195,5,5);
            ellipse(206,195,5,5);
             rect(201.5,195,3,10);
              ellipse(203,196,6,4);
              
           fill(lerpColor(color(0, 0, 0), col, 0.2));
            ellipse(203,206,10,4);
            popMatrix();
            popMatrix();
}

  popMatrix();

this.step+=1;
};

for(var i = 0; i < NPCy.length; i++) {
    NPCstatuses.push(true);
    deadStep.push(1);
    canYouKill.push(false);
}

var beanColors = [
  color(197,17,17),// Red
  color(19,47,210),// Blue
  color(18,127,45),// Green
  color(237,83,185),// Pink
  color(239,125,14),// Orange
  color(244,244,88),// Yellow
  color(63,72,78),// Black
  color(213,224,239),// White
  color(107,48,188),// Purple
  color(114,73,30),// Brown
  color(57,254,219),// Cyan
  color(80,239,58)// Lime
];

var walk = 0;

background(0, 0, 0);

var sabatogedCaf = false;

var alignCourseNav = function(tx, ty) {
pushMatrix();
translate(tx, ty);
rectMode(CORNER);
fill(0, 21, 255);
stroke(92, 92, 92);
strokeWeight(16);
rect(45, 45, 307, 268, 4);
stroke(255, 255, 255);
strokeWeight(1);
for(var i = 64; i < 336; i+=30){
    line(i, 54, i, 303);
    
}
for(var i = 64; i < 312; i+=30) {
    line(54, i, 342, i);
    
}
strokeWeight(13);
point(215, 185);
noFill();
strokeWeight(5);
if(mouseX-tx > 50 && mouseX-tx < 346 && mouseY-ty > 50 && mouseY-ty < 40+268 && dist(mouseX-tx, mouseY-ty, 215, 185) > 20 && navTaskDone === false){
ellipse(mouseX-tx, mouseY-tx, 50, 50);
line(56, mouseY-ty, 343, mouseY-ty);
line(mouseX-tx, 91 - 35, mouseX-tx, 300);
}
if(dist(mouseX-tx, mouseY-ty, 215, 185) < 20) {
    stroke(21, 255, 0);
    ellipse(215, 185, 50, 50);
line(56, 185, 343, 185);
line(215, 91-35, 215, 300);
    if(dist(mouseX-tx, mouseY-ty, 215, 185) < 20 && clicked) {
    navTaskDone = true;
    }

}
if(navTaskDone === true) {
    noFill();
     ellipse(215, 185, 50, 50);
line(56, 185, 343, 185);
line(215, 91-35, 215, 300);
    textSize(40);
    fill(255, 255, 255);
    textFont(createFont("sans-serif"));
    text("Task Completed", 56, navTextUp);
    

}
if(navTextUp > 150 && navTaskDone === true) {
    navTextUp-=6;
}
if(navTextUp === 150) {
    navAlignTimer+=1/60;
}
popMatrix();
};

//code by Tiny252112 starts here
var KillButton = function(x, y, s) {
  /** Author: Tiny252112@Tiny252112 **/
  pushMatrix();
  translate(x, y);
  scale(s);

    var o = 200;
  var p = 200;
  
  noStroke();
  //De blod
  fill(255, 0, 0, cantKill);
  ellipse(o-19, p+12, 10, 28);
  ellipse(o, p+4, 49, 41);
  ellipse(o-9, p+23, 9, 22);
  ellipse(o-1, p+26, 10, 25);
  ellipse(o+8, p+8, 19, 49);
  ellipse(o+20, p+16, 8, 29);
  ellipse(o-26, p+31, 7, 10);
  ellipse(o+22, p+37, 7, 10);
  //De skoll outline
  stroke(255, 255, 255, cantKill);
  strokeWeight(4);
  fill(0, 0, 0, cantKill);
  ellipse(o, p, 64, 45);
  fill(0, 0, 0, cantKill);
  ellipse(o, p+3, 43, 22);
  fill(0, 0, 0, cantKill);
  ellipse(o, p, 50, 21);
  fill(0, 0, 0, cantKill);
  noStroke();
  //De skoll
  noStroke();
  fill(215, 218, 224, cantKill);
  ellipse(o, p, 50, 35);
  fill(163, 163, 163, cantKill);
  ellipse(o, p+3, 43, 22);
  fill(215, 218, 224, cantKill);
  ellipse(o, p, 42, 21);
  fill(215, 218, 224, cantKill);
  strokeWeight(2);
  stroke(0, 0, 0, cantKill);
  quad(o-10, p+7, o+10, p+7, o+6, p+25, o-6, p+25);
  //The teeth lines
  strokeWeight(1);
  stroke(0, 0, 0, cantKill);
  line(o-1, p+25, o-2, p+14);
  line(o+3, p+25, o+3, p+17);
  //Eyes
  fill(150, 0, 0, cantKill);
  quad(o-7, p-3, o-6, p+7, o-14, p+2, o-15, p-5);
  quad(o+7, p-3, o+6, p+7, o+14, p+2, o+15, p-5);
  noStroke();
  fill(255, 255, 255, cantKill);
  ellipse(o+11, p-2, 4, 2);
  ellipse(o-11, p-2, 4, 2);
  //The eyebrow bone lines
  strokeWeight(1.5);
  stroke(163, 163, 163, cantKill);
  line(o+5, p-5, o+15, p-9);
  line(o-5, p-5, o+15, p-9);
  line(o+19, p, o+19, p-5);
  line(o-19, p, o-19, p-5);
  //"KILL"
  strokeWeight(6);
  stroke(158, 0, 0, cantKill);
  line(o-23, p+13, o-28, p-14);
  line(o-32, p+1, o-14, p-18);
  line(o-28, p-3, o-12, p+10);
  line(o-6, p+12, o-7, p-13);
  line(o+4, p+12, o+1, p-14);
  line(o+5, p+12, o+12, p+7);
  line(o+18, p+12, o+15, p-14);
  line(o+19, p+12, o+26, p+7);
  strokeWeight(4);
  stroke(0, 0, 0, cantKill);
  line(o-23, p+13, o-28, p-14);
  line(o-32, p+1, o-14, p-18);
  line(o-28, p-3, o-12, p+10);
  line(o-6, p+12, o-7, p-13);
  line(o+4, p+12, o+1, p-14);
  line(o+5, p+12, o+12, p+7);
  line(o+18, p+12, o+15, p-14);
  line(o+19, p+12, o+26, p+7);

  popMatrix();
};
//code by Tiny252112 ends here

var drawCharacter = function(x, y, size, facingLeft, col, cycle){
    rectMode(LEFT);
    pushMatrix();
        translate(x-200*size, y-200*size);
        scale(size);
        if (facingLeft) {
            scale(-1, 1);
            translate(-400, 0);
        }
        
        noStroke();
        if(cycle === 0){
            fill(0, 0, 0);
            ellipse(203, 173, 39, 26);
            rect(181, 166, 45, 57, 13);
            rect(170, 181, 14, 43, 10);
            rect(182, 211, 21, 27, 10);
            rect(206, 211, 18, 24, 10);
            
            fill(col);
            rect(174, 186, 7, 33, 63);
            rect(177, 186, 4, 33);
            rect(187, 165, 31, 34, 63);
            rect(190, 180, 32, 34, 63);
            rect(188, 175, 32, 34, 63);
            
            fill(lerpColor(color(0, 0, 0), col, 0.6));
            rect(174, 192, 7, 27, 55);
            rect(177, 192, 4, 27);
            rect(185, 210, 14, 24, 63);
            rect(210, 221, 10, 11, 23);
            triangle(192, 221, 186, 179, 185, 221);
            triangle(201, 219, 187, 198, 185, 221);
            triangle(220, 219, 222, 202, 208, 219);
            rect(189, 212, 27, 7);
            triangle(220, 216, 220, 228, 210, 215);
            
            fill(0, 0, 0);
            rect(194, 173, 36, 22, 63);
            
            fill(75, 100, 110);
            rect(198, 176, 29, 16, 63);
            
            fill(150, 200, 220);
            rect(201, 176, 24, 10, 63);
            
            fill(255, 255, 255);
            rect(207, 176, 15, 7, 63);
            
        }else if(cycle === 1){
            fill(0, 0, 0);
            ellipse(203, 173, 39, 26);
            rect(181, 166, 45, 57, 13);
            rect(170, 181, 14, 43, 10);
            
            fill(col);
            rect(174, 186, 7, 33, 63);
            rect(177, 186, 4, 33);
            rect(187, 165, 31, 34, 63);
            rect(190, 180, 32, 34, 63);
            rect(188, 175, 32, 34, 63);
            
            fill(lerpColor(color(0, 0, 0), col, 0.6));
            rect(174, 192, 7, 27, 55);
            rect(177, 192, 4, 27);
            
            
            pushMatrix();
                translate(176, 210);
                rotate(26);
                fill(0, 0, 0);
                rect(17, -3, 10, 15, 28);
                rect(0, 0, 26, 15, 28);
                
                translate(3, 1);
                fill(lerpColor(color(0, 0, 0), col, 0.6));
                rect(0, 0, 20, 10, 28);
                rect(10, -5, 10, 10, 28);
            popMatrix();
            
             pushMatrix();
                translate(216, 209);
                rotate(44);
                
                fill(0, 0, 0);
                rect(0, -3, 29, 18, 23);
                
                fill(lerpColor(color(0, 0, 0), col, 0.6));
                rect(0, 0, 26, 11, 23);
            popMatrix();
            
            triangle(192, 221, 186, 179, 185, 221);
            triangle(201, 219, 187, 198, 185, 221);
            triangle(220, 219, 222, 202, 208, 219);
            rect(189, 212, 27, 7);
            triangle(220, 216, 220, 228, 210, 215);
            
            fill(0, 0, 0);
            rect(194, 173, 36, 22, 63);
            
            fill(75, 100, 110);
            rect(198, 176, 29, 16, 63);
            
            fill(150, 200, 220);
            rect(201, 176, 24, 10, 63);
            
            fill(255, 255, 255);
            rect(207, 176, 15, 7, 63);
        }else if(cycle === 2){
            fill(0, 0, 0);
            ellipse(203, 173, 39, 26);
            rect(181, 166, 45, 57, 13);
            rect(170, 181, 14, 43, 10);
            
            fill(col);
            rect(174, 186, 7, 33, 63);
            rect(177, 186, 4, 33);
            rect(187, 165, 31, 34, 63);
            rect(190, 180, 32, 34, 63);
            rect(188, 175, 32, 34, 63);
            
            fill(lerpColor(color(0, 0, 0), col, 0.6));
            rect(174, 192, 7, 27, 55);
            rect(177, 192, 4, 27);
            
            pushMatrix();
                translate(214, 213);
                rotate(81);
                
                fill(0, 0, 0);
                rect(0, -3, 26, 20, 23);
                
                fill(lerpColor(color(0, 0, 0), col, 0.6));
                rect(0, 0, 23, 13, 23);
            popMatrix();
            
            pushMatrix();
                translate(174, 224);
                rotate(-10);
                fill(0, 0, 0);
                rect(0, -2, 31, 16, 28);
                
                translate(3, 1);
                fill(lerpColor(color(0, 0, 0), col, 0.6));
                rect(0, 0, 25, 10, 28);
                rect(15, -3, 10, 5, 28);
            popMatrix();
            
            triangle(192, 221, 186, 179, 185, 221);
            triangle(201, 219, 187, 198, 185, 221);
            triangle(220, 219, 222, 202, 208, 219);
            rect(189, 212, 27, 7);
            
            fill(0, 0, 0);
            rect(194, 173, 36, 22, 63);
            
            fill(75, 100, 110);
            rect(198, 176, 29, 16, 63);
            
            fill(150, 200, 220);
            rect(201, 176, 24, 10, 63);
            
            fill(255, 255, 255);
            rect(207, 176, 15, 7, 63);
        }else if(cycle === 3){
            fill(0, 0, 0);
            ellipse(203, 173, 39, 26);
            rect(181, 166, 45, 57, 13);
            rect(170, 181, 14, 43, 10);
            
            fill(col);
            rect(174, 186, 7, 33, 63);
            rect(177, 186, 4, 33);
            rect(187, 165, 31, 34, 63);
            rect(190, 180, 32, 34, 63);
            rect(188, 175, 32, 34, 63);
            
            fill(lerpColor(color(0, 0, 0), col, 0.6));
            rect(174, 192, 7, 27, 55);
            rect(177, 192, 4, 27);
            triangle(192, 221, 186, 179, 185, 221);
            triangle(201, 219, 187, 198, 185, 221);
            triangle(220, 219, 222, 202, 208, 219);
            rect(189, 212, 27, 7);
            
            pushMatrix();
                translate(213, 214);
                rotate(90);
                
                fill(0, 0, 0);
                rect(0, -1, 28, 18, 6);
                
                fill(lerpColor(color(0, 0, 0), col, 0.6));
                rect(-2, 2, 27, 12, 4);
            popMatrix();
            
            pushMatrix();
                translate(212, 214);
                rotate(90);
                
                fill(0, 0, 0);
                rect(0, -4, 17, 32, 23);
                
                fill(lerpColor(color(0, 0, 0), col, 0.6));
                rect(-2, 0, 16, 24, 6);
            popMatrix();
            
            fill(0, 0, 0);
            rect(194, 173, 36, 22, 63);
            
            fill(75, 100, 110);
            rect(198, 176, 29, 16, 63);
            
            fill(150, 200, 220);
            rect(201, 176, 24, 10, 63);
            
            fill(255, 255, 255);
            rect(207, 176, 15, 7, 63);
        }
        
        
    popMatrix();
    rectMode(CENTER);
};

var keys = [];
    
var drawVent = function(x, y){
  pushMatrix();
    translate(x-116, y-118);
    
    strokeWeight(4);
    stroke(7, 4, 7);
    fill(136, 153, 159);
    rect(116, 118, 57, 42, 13);
    
    noStroke();
    fill(73, 86, 102);
    beginShape();
    vertex(124, 127);
    vertex(132, 125);
    vertex(162, 125);
    vertex(166, 128);
    vertex(123, 128);
    endShape();
    beginShape();
    vertex(123, 134);
    vertex(130, 132);
    vertex(162, 132);
    vertex(167, 135);
    vertex(123, 135);
    endShape();
    beginShape();
    vertex(123, 140);
    vertex(129, 138);
    vertex(162, 138);
    vertex(166, 141);
    vertex(124, 141);
    endShape();
    beginShape();
    vertex(123, 146);
    vertex(128, 144);
    vertex(160, 144);
    vertex(166, 147);
    vertex(123, 147);
    endShape();
    beginShape();
    vertex(123, 152);
    vertex(129, 150);
    vertex(162, 150);
    vertex(166, 153);
    vertex(123, 153);
    endShape();
    
    ellipse(122, 124, 3, 3);
    ellipse(167, 125, 3, 3);
    ellipse(169, 152, 3, 3);
    ellipse(122, 155, 3, 3);
  popMatrix();
};

var drawNavigationRoom = function(x, y, s){
    rectMode(CORNER);
    pushMatrix();
        translate(x, y);
        scale(s);
        
        //first wall
        noStroke();
        pushMatrix();
            translate(-51, 154);
            fill(29, 38, 43);
            rect(102, 11, 53, 12);
            fill(18, 27, 31);
            rect(102, 23, 53, 6);
            fill(8, 13, 15);
            rect(102, 26, 53, 4);
            fill(48, 62, 69);
            rect(102, 29, 53, 33);
            fill(8, 13, 15);
            rect(102, 60, 53, 6);
            fill(34, 49, 54);
            rect(102, 63, 53, 6);
            fill(32, 43, 48);
            rect(102, 68, 53, 21);
            fill(0, 0, 0);
            rect(102, 89, 53, 7);
        popMatrix();
        
        //second wall
        fill(29, 38, 43);
        rect(102, 12, 208, 11);
        fill(18, 27, 31);
        rect(102, 23, 208, 6);
        fill(8, 13, 15);
        rect(102, 26, 208, 4);
        fill(48, 62, 69);
        rect(102, 29, 208, 33);
        fill(8, 13, 15);
        rect(102, 60, 208, 6);
        fill(34, 49, 54);
        rect(102, 63, 208, 6);
        fill(32, 43, 48);
        rect(102, 68, 208, 21);
        fill(0, 0, 0);
        rect(102, 89, 208, 6);
        
        noFill();
        stroke(0, 0, 0);
        rect(101, 31, 5, 8, 5);
        rect(199, 50, 5, 8, 5);
        rect(205, 31, 5, 8, 5);
        rect(304, 50, 5, 8, 5);
        
        noStroke();
        fill(8, 13, 15);
        rect(204, 12, 3, 79);
        
        //third wall
        stroke(0, 0, 0);
        strokeWeight(4);
        fill(25, 33, 37);
        beginShape();
        vertex(312, 14);
        vertex(491, 163);
        vertex(491, 237);
        vertex(312, 94);
        vertex(312, 14);
        endShape();
        fill(39, 58, 70);
        beginShape();
        curveVertex(489, 218);
        curveVertex(489, 218);
        curveVertex(489, 169);
        curveVertex(478, 158);
        curveVertex(385, 79);
        curveVertex(367, 68);
        curveVertex(348, 67);
        curveVertex(332, 74);
        curveVertex(325, 83);
        curveVertex(345, 100);
        curveVertex(489, 219);
        curveVertex(489, 219);
        endShape();
        strokeWeight(5);
        stroke(0, 0, 0);
        line(418, 111, 418, 119);
        line(418, 119, 421, 128);
        line(422, 128, 423, 142);
        line(423, 142, 421, 147);
        line(421, 146, 416, 150);
        strokeWeight(3);
        stroke(0, 0, 0);
        line(418, 111, 418, 119);
        line(418, 119, 421, 128);
        line(422, 128, 423, 142);
        line(423, 142, 421, 147);
        line(421, 146, 416, 150);
        
        //stuff on top wall
        strokeWeight(2);
        stroke(0, 0, 0);
        fill(180, 142, 83);
        rect(102, 44, 25, 6);
        strokeWeight(3);
        stroke(0, 0, 0);
        fill(138, 151, 156);
        rect(125, 33, 40, 24, 2);
        noStroke();
        fill(179, 179, 179);
        beginShape();
        vertex(134, 39);
        vertex(146, 45);
        vertex(158, 39);
        vertex(158, 53);
        vertex(146, 46);
        vertex(134, 53);
        vertex(134, 39);
        endShape();
        fill(0, 0, 0);
        strokeWeight(2);
        stroke(102, 102, 102);
        ellipse(146, 46, 4, 4);
        
        stroke(0, 0, 0);
        fill(98, 105, 110);
        rect(237, 31, 34, 27, 3);
        noStroke();
        fill(24, 24, 31);
        rect(241, 36, 27, 19, 2);
        stroke(73, 76, 87);
        beginShape();
        curveVertex(234, 66);
        curveVertex(249, 43);
        curveVertex(255, 40);
        curveVertex(261, 43);
        curveVertex(261, 59);
        endShape();
        beginShape();
        curveVertex(259, 62);
        curveVertex(259, 47);
        curveVertex(251, 47);
        curveVertex(236, 81);
        endShape();
        ellipse(255, 50, 1, 1);
        noStroke();
        fill(172, 12, 12);
        ellipse(263, 55, 5, 5);
        
        
        //floor
        noStroke();
        fill(68, 89, 102);
        beginShape();
        vertex(51, 250);
        vertex(103, 250);
        vertex(104, 95);
        vertex(313, 95);
        vertex(493, 241);
        vertex(494, 385);
        vertex(313, 533);
        vertex(103, 533);
        vertex(103, 379);
        vertex(51, 380);
        vertex(51, 250);
        endShape();
        
        stroke(64, 84, 92);
        fill(71, 93, 105);
        for(var y = 98; y < 535; y += 40){
          for(var x = 108; x < 296; x += 40){
            rect(x, y, 34, 33);
          }
        }
        
        //part on top of main floor
        strokeWeight(3);
        stroke(49, 61, 75);
        rect(51, 262, 252, 8);
        rect(50, 368, 253, 8);
        beginShape();
        curveVertex(304, 375);
        curveVertex(304, 376);
        curveVertex(360, 373);
        curveVertex(383, 368);
        curveVertex(398, 352);
        curveVertex(403, 313);
        curveVertex(392, 278);
        curveVertex(367, 264);
        curveVertex(324, 262);
        curveVertex(303, 262);
        curveVertex(303, 264);
        curveVertex(303, 270);
        curveVertex(307, 270);
        curveVertex(346, 271);
        curveVertex(363, 274);
        curveVertex(379, 283);
        curveVertex(387, 299);
        curveVertex(389, 334);
        curveVertex(383, 351);
        curveVertex(363, 365);
        curveVertex(303, 368);
        curveVertex(303, 368);
        curveVertex(304, 376);
        endShape();
        line(304, 376, 304, 263);
        
        fill(95, 119, 133);
        rect(51, 270, 251, 98);
        beginShape();
        curveVertex(304, 273);
        curveVertex(304, 270);
        curveVertex(352, 272);
        curveVertex(375, 281);
        curveVertex(386, 297);
        curveVertex(389, 331);
        curveVertex(385, 348);
        curveVertex(374, 360);
        curveVertex(360, 365);
        curveVertex(309, 367);
        curveVertex(304, 363);
        curveVertex(304, 365);
        curveVertex(304, 310);
        endShape();
        
        stroke(82, 104, 122);
        for(var i = 0; i < 8; i++){
          line(78+i*30, 361, 78+i*30, 277);
        }
        stroke(49, 61, 75);
        fill(71, 93, 105);
        rect(318, 314, 70, 6);
        
        fill(59, 75, 87);
        rect(399, 298, 48, 42);
        
        //panels on floor
        stroke(47, 57, 70);
        strokeWeight(2);
        fill(56, 82, 99);
        rect(140, 197, 137, 49);
        noStroke();
        fill(83, 120, 144);
        rect(141, 199, 135, 6);
        stroke(47, 57, 70);
        fill(100, 129, 146);
        rect(205, 198, 5, 47);
        
        pushMatrix();
          translate(0, 196);
          stroke(47, 57, 70);
          strokeWeight(2);
          fill(56, 82, 99);
          rect(140, 197, 137, 49);
          noStroke();
          fill(83, 120, 144);
          rect(141, 199, 135, 6);
          stroke(47, 57, 70);
          fill(100, 129, 146);
          rect(205, 198, 5, 47);
        popMatrix();
        
        //red stripes on floor
        noStroke();
        fill(113, 62, 87);
        rect(112, 529, 191, 3);
        rect(111, 381, 11, 148, 10);
        rect(103, 380, 20, 10, 10);
        rect(290, 377, 13, 155);
        rect(290, 102, 12, 159);
        rect(113, 101, 189, 10, 10);
        rect(112, 102, 10, 153, 10);
        rect(54, 250, 67, 6, 10);
        
        drawVent(116, 118);
        drawVent(116, 475);
        
        //top chair
        strokeWeight(4);
        stroke(0, 0, 0);
        fill(14, 20, 27);
        beginShape();
        curveVertex(342, 173);
        curveVertex(342, 173);
        curveVertex(363, 181);
        curveVertex(369, 192);
        curveVertex(367, 201);
        curveVertex(359, 206);
        curveVertex(332, 219);
        curveVertex(312, 214);
        curveVertex(291, 200);
        curveVertex(284, 149);
        curveVertex(295, 135);
        curveVertex(313, 141);
        curveVertex(334, 153);
        curveVertex(342, 174);
        curveVertex(342, 174);
        endShape();
        noStroke();
        fill(57, 77, 90);
        beginShape();
        curveVertex(321, 161);
        curveVertex(321, 161);
        curveVertex(325, 156);
        curveVertex(330, 153);
        curveVertex(323, 147);
        curveVertex(303, 138);
        curveVertex(293, 137);
        curveVertex(287, 144);
        curveVertex(295, 150);
        curveVertex(321, 161);
        endShape();
        fill(31, 45, 54);
        beginShape();
        curveVertex(330, 104);
        curveVertex(330, 218);
        curveVertex(329, 199);
        curveVertex(321, 176);
        curveVertex(320, 163);
        curveVertex(321, 162);
        curveVertex(286, 147);
        curveVertex(286, 148);
        curveVertex(286, 156);
        curveVertex(287, 173);
        curveVertex(290, 189);
        curveVertex(293, 200);
        curveVertex(300, 208);
        curveVertex(318, 215);
        curveVertex(330, 229);
        endShape();
        fill(22, 32, 39);
        beginShape();
        curveVertex(330, 217);
        curveVertex(330, 217);
        curveVertex(335, 216);
        curveVertex(341, 214);
        curveVertex(366, 199);
        curveVertex(364, 185);
        curveVertex(354, 192);
        curveVertex(345, 198);
        curveVertex(340, 202);
        curveVertex(340, 188);
        curveVertex(339, 172);
        curveVertex(333, 155);
        curveVertex(328, 154);
        curveVertex(321, 161);
        curveVertex(320, 174);
        curveVertex(330, 216);
        endShape();
        fill(55, 74, 87);
        beginShape();
        curveVertex(326, 186);
        curveVertex(361, 186);
        curveVertex(360, 182);
        curveVertex(343, 175);
        curveVertex(342, 180);
        curveVertex(342, 189);
        curveVertex(341, 201);
        curveVertex(351, 194);
        curveVertex(369, 187);
        endShape();
        strokeWeight(2);
        stroke(0, 0, 0);
        line(342, 188, 352, 181);
        
        //middle chair
        strokeWeight(3);
        stroke(0, 0, 0);
        fill(14, 20, 27);
        beginShape();
        curveVertex(411, 330);
        curveVertex(411, 330);
        curveVertex(414, 323);
        curveVertex(419, 295);
        curveVertex(414, 281);
        curveVertex(400, 279);
        curveVertex(375, 280);
        curveVertex(374, 269);
        curveVertex(370, 240);
        curveVertex(358, 231);
        curveVertex(345, 235);
        curveVertex(329, 256);
        curveVertex(329, 276);
        curveVertex(345, 329);
        curveVertex(359, 334);
        curveVertex(373, 333);
        curveVertex(400, 333);
        curveVertex(411, 331);
        curveVertex(411, 331);
        endShape();
        noStroke();
        fill(57, 77, 90);
        beginShape();
        curveVertex(344, 266);
        curveVertex(344, 266);
        curveVertex(355, 252);
        curveVertex(366, 240);
        curveVertex(358, 233);
        curveVertex(349, 235);
        curveVertex(341, 242);
        curveVertex(331, 257);
        curveVertex(331, 270);
        curveVertex(336, 262);
        curveVertex(344, 265);
        endShape();
        fill(23, 34, 41);
        beginShape();
        curveVertex(331, 265);
        curveVertex(331, 265);
        curveVertex(336, 261);
        curveVertex(344, 265);
        curveVertex(349, 282);
        curveVertex(353, 300);
        curveVertex(356, 313);
        curveVertex(360, 321);
        curveVertex(379, 321);
        curveVertex(397, 319);
        curveVertex(410, 321);
        curveVertex(409, 329);
        curveVertex(395, 331);
        curveVertex(369, 331);
        curveVertex(351, 332);
        curveVertex(345, 323);
        curveVertex(332, 281);
        curveVertex(331, 270);
        curveVertex(332, 265);
        endShape();
        fill(31, 45, 53);
        beginShape();
        curveVertex(357, 316);
        curveVertex(357, 316);
        curveVertex(373, 284);
        curveVertex(373, 283);
        curveVertex(372, 267);
        curveVertex(370, 247);
        curveVertex(364, 241);
        curveVertex(344, 266);
        curveVertex(345, 268);
        curveVertex(348, 277);
        curveVertex(351, 289);
        curveVertex(357, 315);
        endShape();
        fill(55, 75, 88);
        beginShape();
        curveVertex(357, 316);
        curveVertex(357, 316);
        curveVertex(368, 297);
        curveVertex(375, 283);
        curveVertex(380, 282);
        curveVertex(389, 282);
        curveVertex(399, 281);
        curveVertex(411, 282);
        curveVertex(417, 292);
        curveVertex(414, 314);
        curveVertex(410, 320);
        curveVertex(402, 319);
        curveVertex(385, 320);
        curveVertex(359, 321);
        curveVertex(357, 305);
        endShape();
        strokeWeight(1.5);
        stroke(0);
        line(359, 268, 371, 254);
        line(371, 288, 366, 276);
        line(366, 276, 364, 262);
        line(366, 275, 358, 284);
        line(352, 276, 357, 285);
        line(358, 284, 360, 295);
        line(360, 295, 359, 306);
        line(369, 311, 386, 309);
        line(386, 309, 402, 309);
        line(403, 287, 389, 289);
        line(390, 289, 377, 288);
        line(390, 290, 386, 309);
        
        //bottom chair
        strokeWeight(2);
        stroke(0, 0, 0);
        fill(14, 20, 27);
        beginShape();
        curveVertex(374, 480);
        curveVertex(374, 483);
        curveVertex(364, 474);
        curveVertex(361, 442);
        curveVertex(363, 434);
        curveVertex(357, 422);
        curveVertex(339, 420);
        curveVertex(309, 427);
        curveVertex(300, 437);
        curveVertex(301, 457);
        curveVertex(305, 474);
        curveVertex(306, 494);
        curveVertex(321, 511);
        curveVertex(334, 517);
        curveVertex(336, 514);
        curveVertex(375, 514);
        endShape();
        noStroke();
        fill(57, 77, 90);
        beginShape();
        curveVertex(316, 440);
        curveVertex(316, 440);
        curveVertex(329, 437);
        curveVertex(346, 435);
        curveVertex(358, 435);
        curveVertex(359, 429);
        curveVertex(352, 422);
        curveVertex(337, 422);
        curveVertex(319, 426);
        curveVertex(306, 431);
        curveVertex(311, 434);
        curveVertex(315, 439);
        endShape();
        fill(22, 32, 40);
        beginShape();
        curveVertex(344, 505);
        curveVertex(344, 505);
        curveVertex(333, 499);
        curveVertex(325, 491);
        curveVertex(324, 474);
        curveVertex(323, 454);
        curveVertex(318, 437);
        curveVertex(311, 432);
        curveVertex(303, 434);
        curveVertex(302, 448);
        curveVertex(304, 463);
        curveVertex(308, 474);
        curveVertex(308, 494);
        curveVertex(316, 504);
        curveVertex(335, 514);
        curveVertex(344, 505);
        endShape();
        fill(33, 46, 54);
        beginShape();
        curveVertex(344, 441);
        curveVertex(319, 440);
        curveVertex(326, 437);
        curveVertex(352, 433);
        curveVertex(360, 435);
        curveVertex(357, 441);
        curveVertex(348, 443);
        curveVertex(328, 447);
        curveVertex(350, 447);
        curveVertex(358, 445);
        curveVertex(359, 449);
        curveVertex(361, 471);
        curveVertex(358, 476);
        curveVertex(336, 485);
        curveVertex(324, 491);
        curveVertex(323, 486);
        curveVertex(322, 450);
        curveVertex(315, 441);
        endShape();
        fill(52, 71, 83);
        beginShape();
        curveVertex(344, 505);
        curveVertex(345, 506);
        curveVertex(359, 495);
        curveVertex(373, 485);
        curveVertex(369, 482);
        curveVertex(360, 477);
        curveVertex(333, 488);
        curveVertex(337, 485);
        curveVertex(324, 491);
        curveVertex(329, 497);
        curveVertex(342, 505);
        endShape();
        strokeWeight(1.5);
        stroke(0);
        line(333, 477, 333, 465);
        line(333, 465, 328, 453);
        line(333, 465, 351, 460);
        line(351, 460, 350, 449);
        line(351, 460, 354, 473);
        line(354, 497, 347, 493);
        line(347, 493, 340, 490);
        line(367, 488, 359, 481);
        
        //main dashboard
        stroke(0, 0, 0);
        fill(61, 64, 76);
        rect(423, 255, 11, 17, 100);
        fill(0, 0, 0);
        beginShape();
        curveVertex(491, 367);
        curveVertex(491, 367);
        curveVertex(452, 398);
        curveVertex(439, 404);
        curveVertex(424, 394);
        curveVertex(422, 383);
        curveVertex(418, 371);
        curveVertex(408, 362);
        curveVertex(407, 352);
        curveVertex(413, 346);
        curveVertex(437, 332);
        curveVertex(437, 331);
        curveVertex(438, 319);
        curveVertex(437, 262);
        curveVertex(424, 259);
        curveVertex(409, 256);
        curveVertex(403, 249);
        curveVertex(404, 239);
        curveVertex(407, 226);
        curveVertex(416, 215);
        curveVertex(437, 216);
        curveVertex(471, 219);
        curveVertex(489, 225);
        curveVertex(493, 238);
        curveVertex(493, 367);
        curveVertex(491, 367);
        endShape();
        noStroke();
        fill(69, 76, 90);
        beginShape();
        curveVertex(439, 399);
        curveVertex(439, 402);
        curveVertex(440, 365);
        curveVertex(428, 351);
        curveVertex(417, 349);
        curveVertex(410, 353);
        curveVertex(411, 361);
        curveVertex(420, 369);
        curveVertex(424, 377);
        curveVertex(426, 391);
        curveVertex(433, 398);
        curveVertex(439, 399);
        endShape();
        fill(46, 50, 59);
        beginShape();
        vertex(443, 401);
        vertex(471, 379);
        vertex(489, 365);
        vertex(490, 330);
        vertex(479, 341);
        vertex(459, 356);
        vertex(444, 364);
        vertex(444, 384);
        endShape();
        fill(82, 89, 99);
        beginShape();
        curveVertex(436, 360);
        curveVertex(442, 362);
        curveVertex(468, 346);
        curveVertex(488, 328);
        curveVertex(489, 306);
        curveVertex(489, 245);
        curveVertex(483, 225);
        curveVertex(441, 218);
        curveVertex(416, 218);
        curveVertex(407, 232);
        curveVertex(406, 251);
        curveVertex(420, 256);
        curveVertex(437, 256);
        curveVertex(441, 272);
        curveVertex(441, 328);
        curveVertex(428, 340);
        curveVertex(415, 347);
        curveVertex(426, 348);
        curveVertex(435, 353);
        curveVertex(441, 360);
        endShape();
        fill(93, 99, 107);
        beginShape();
        curveVertex(440, 331);
        curveVertex(440, 331);
        curveVertex(458, 319);
        curveVertex(479, 312);
        curveVertex(486, 313);
        curveVertex(489, 309);
        curveVertex(489, 242);
        curveVertex(489, 242);
        curveVertex(485, 239);
        curveVertex(472, 241);
        curveVertex(457, 248);
        curveVertex(440, 258);
        curveVertex(441, 265);
        curveVertex(440, 331);
        endShape();
        stroke(0, 0, 0);
        strokeWeight(1);
        fill(72, 71, 80);
        ellipse(434, 343, 6, 2);
        ellipse(442, 339, 6, 2);
        ellipse(450, 334, 6, 2);
        ellipse(456, 328, 6, 2);
        ellipse(450, 315, 6, 4);
        ellipse(450, 307, 6, 4);
        ellipse(459, 304, 6, 4);
        ellipse(459, 312, 6, 4);
        fill(57, 107, 142);
        beginShape();
        curveVertex(469, 310);
        curveVertex(469, 310);
        curveVertex(475, 308);
        curveVertex(482, 306);
        curveVertex(482, 298);
        curveVertex(482, 287);
        curveVertex(479, 287);
        curveVertex(477, 293);
        curveVertex(469, 298);
        curveVertex(469, 309);
        curveVertex(469, 309);
        endShape();
        beginShape();
        if(aligned === false) {
            stroke(255, 255, 0);
            fill(255, 255, 0);
            beginShape();
            fill(255, 255, 0);
        curveVertex(451, 284);
        curveVertex(451, 284);
        curveVertex(452, 294);
        curveVertex(463, 294);
        curveVertex(476, 284);
        curveVertex(481, 270);
        curveVertex(478, 261);
        curveVertex(469, 260);
        curveVertex(460, 265);
        curveVertex(453, 276);
        curveVertex(450, 289);
        curveVertex(451, 285);
        endShape();
        }
        fill(57, 107, 142);
        curveVertex(451, 284);
        curveVertex(451, 284);
        curveVertex(452, 294);
        curveVertex(463, 294);
        curveVertex(476, 284);
        curveVertex(481, 270);
        curveVertex(478, 261);
        curveVertex(469, 260);
        curveVertex(460, 265);
        curveVertex(453, 276);
        curveVertex(450, 289);
        curveVertex(451, 285);
        endShape();
        //fill(255, 0, 0, 100);
        //ellipse(463, 275, 350, 350);
        if(aligned === false) {
            fill(255, 255, 0);
            beginShape();
            if(dist(playerX, playerY, 463, 275) < 550) {
                fill(255, 255, 255);
                canAlign = true;
                fill(255, 255, 0, 200);
            }
            else{
            fill(255, 255, 0, 50);
            canAlign = false;
            }
        curveVertex(451, 284);
        curveVertex(451, 284);
        curveVertex(452, 294);
        curveVertex(463, 294);
        curveVertex(476, 284);
        curveVertex(481, 270);
        curveVertex(478, 261);
        curveVertex(469, 260);
        curveVertex(460, 265);
        curveVertex(453, 276);
        curveVertex(450, 289);
        curveVertex(451, 285);
        endShape();
        }
        stroke(0, 0, 0);
        fill(57, 107, 142);
        beginShape();
        curveVertex(482, 257);
        curveVertex(482, 257);
        curveVertex(481, 242);
        curveVertex(472, 243);
        curveVertex(466, 247);
        curveVertex(466, 253);
        curveVertex(468, 255);
        curveVertex(474, 255);
        curveVertex(481, 257);
        curveVertex(481, 257);
        endShape();
        stroke(0, 0, 0);
        line(441, 252, 442, 244);
        line(442, 244, 445, 237);
        line(433, 248, 434, 242);
        line(434, 242, 436, 237);
        line(425, 246, 425, 241);
        line(425, 241, 428, 235);
        line(416, 249, 417, 242);
        line(417, 242, 420, 236);
        fill(181, 0, 0);
        ellipse(441, 247, 6, 2);
        ellipse(435, 239, 6, 2);
        ellipse(426, 241, 6, 2);
        ellipse(420, 236, 6, 2);
        fill(143, 141, 122);
        rect(442, 258, 4, 9, 100);
        rect(450, 254, 4, 10, 100);
        rect(457, 249, 4, 11, 100);
        fill(57, 107, 142);
        beginShape();
        curveVertex(457, 235);
        curveVertex(457, 235);
        curveVertex(462, 226);
        curveVertex(453, 224);
        curveVertex(426, 222);
        curveVertex(422, 223);
        curveVertex(419, 226);
        curveVertex(421, 229);
        curveVertex(457, 235);
        curveVertex(457, 235);
        endShape();
        //steering wheel
        fill(29, 39, 46);
        stroke(0, 0, 0);
        strokeWeight(2);
        beginShape();
        curveVertex(430, 320);
        curveVertex(430, 320);
        curveVertex(436, 313);
        curveVertex(434, 291);
        curveVertex(426, 280);
        curveVertex(422, 283);
        curveVertex(425, 295);
        curveVertex(429, 318);
        curveVertex(429, 318);
        endShape();
        beginShape();
        curveVertex(436, 287);
        curveVertex(436, 287);
        curveVertex(438, 267);
        curveVertex(434, 253);
        curveVertex(428, 248);
        curveVertex(425, 252);
        curveVertex(428, 259);
        curveVertex(432, 271);
        curveVertex(432, 282);
        curveVertex(434, 286);
        curveVertex(434, 286);
        endShape();
        beginShape();
        curveVertex(432, 284);
        curveVertex(432, 284);
        curveVertex(447, 294);
        curveVertex(445, 298);
        curveVertex(440, 300);
        curveVertex(435, 297);
        curveVertex(432, 288);
        endShape();
        noStroke();
        fill(45, 61, 74);
        beginShape();
        curveVertex(431, 295);
        curveVertex(431, 295);
        curveVertex(431, 288);
        curveVertex(426, 282);
        curveVertex(424, 287);
        curveVertex(430, 295);
        endShape();
        beginShape();
        curveVertex(435, 267);
        curveVertex(435, 267);
        curveVertex(433, 254);
        curveVertex(428, 250);
        curveVertex(427, 256);
        curveVertex(430, 259);
        curveVertex(434, 265);
        endShape();
        
        //mini dashboard
        noStroke();
        fill(0, 0, 0);
        beginShape();
        curveVertex(422, 195);
        curveVertex(422, 195);
        curveVertex(421, 159);
        curveVertex(401, 138);
        curveVertex(355, 103);
        curveVertex(340, 104);
        curveVertex(327, 114);
        curveVertex(323, 123);
        curveVertex(325, 130);
        curveVertex(338, 140);
        curveVertex(381, 168);
        curveVertex(387, 181);
        curveVertex(389, 191);
        curveVertex(399, 194);
        curveVertex(408, 198);
        curveVertex(414, 201);
        curveVertex(421, 197);
        endShape();
        fill(68, 75, 89);
        beginShape();
        curveVertex(395, 192);
        curveVertex(394, 191);
        curveVertex(409, 184);
        curveVertex(420, 177);
        curveVertex(420, 193);
        curveVertex(420, 193);
        curveVertex(414, 199);
        curveVertex(407, 196);
        curveVertex(396, 193);
        endShape();
        fill(100, 110, 117);
        beginShape();
        curveVertex(391, 180);
        curveVertex(391, 190);
        curveVertex(407, 183);
        curveVertex(419, 172);
        curveVertex(417, 157);
        curveVertex(402, 142);
        curveVertex(356, 106);
        curveVertex(344, 104);
        curveVertex(328, 117);
        curveVertex(326, 127);
        curveVertex(341, 139);
        curveVertex(382, 165);
        curveVertex(389, 177);
        curveVertex(391, 187);
        endShape();
        stroke(0, 0, 0);
        fill(57, 110, 151);
        beginShape();
        vertex(393, 182);
        vertex(413, 169);
        vertex(409, 158);
        vertex(391, 172);
        vertex(393, 181);
        endShape();
        beginShape();
        vertex(386, 164);
        vertex(390, 160);
        vertex(390, 156);
        vertex(387, 152);
        vertex(381, 151);
        vertex(375, 154);
        vertex(385, 163);
        endShape();
        beginShape();
        vertex(395, 154);
        vertex(399, 151);
        vertex(400, 146);
        vertex(396, 142);
        vertex(390, 141);
        vertex(385, 144);
        vertex(396, 154);
        endShape();
        beginShape();
        vertex(369, 148);
        vertex(383, 137);
        vertex(362, 119);
        vertex(356, 123);
        vertex(350, 129);
        vertex(348, 134);
        vertex(369, 147);
        endShape();
        ellipse(339, 127, 4, 4);
        ellipse(332, 122, 4, 4);
        ellipse(344, 119, 4, 4);
        ellipse(338, 114, 4, 4);
        ellipse(345, 108, 4, 4);
        ellipse(352, 113, 4, 4);
        
        //entrance
        strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 12, 110, 3);
        for(var i = 0; i < 20; i++){
          line(40, 275+i*5, 48, 275+i*5);
        }
        
        noStroke();
        fill(0, 0, 0);
        beginShape();
        curveVertex(36, 182);
        curveVertex(36, 182);
        curveVertex(36, 254);
        curveVertex(40, 268);
        curveVertex(49, 270);
        curveVertex(54, 255);
        curveVertex(54, 193);
        curveVertex(52, 181);
        curveVertex(36, 180);
        endShape();
        
        stroke(0, 0, 0);
        fill(87, 122, 131);
        rect(37, 181, 15, 15);
        fill(131, 168, 180);
        rect(37, 196, 15, 52);
        fill(176, 213, 225);
        beginShape();
        curveVertex(45, 249);
        curveVertex(38, 249);
        curveVertex(40, 265);
        curveVertex(46, 268);
        curveVertex(50, 266);
        curveVertex(52, 258);
        curveVertex(51, 249);
        curveVertex(38, 258);
        endShape();
        fill(0, 0, 0);
        rect(98, 166, 4, 83);
    popMatrix();
};

var WeaponsRoom = function(x,y,s){
    pushMatrix();
    translate(x,y);
    scale(s);
        
        //{
        
            // floor body
            fill(194, 182, 154);
            stroke(0);
            strokeWeight(1);
            strokeCap(SQUARE);
            strokeJoin(MITER);
            beginShape();
                vertex(-59, -110);
                vertex(9, -110);
                vertex(138, 17);
                vertex(76, 16);
                bezierVertex(76, 16, 78, 45, 56, 69);
                vertex(55, 165);
                vertex(-36, 165);
                vertex(-36, 95);
                bezierVertex(-36, 95, -47, 94, -57, 86);
                vertex(-133, 85);
                vertex(-133, 80);
                vertex(-139, 80);
                vertex(-140, 13);
                vertex(-96, 13);
                bezierVertex(-96, 13, -94, -28, -63, -52);
                vertex(-63, -110);
            endShape(CLOSE);
            
            // floor texture
            noFill();
            stroke(0, 0, 0);
            strokeWeight(1);
            beginShape();
                vertex(-140, 18);
                vertex(-93, 19);
                bezierVertex(-93, 19, -89, 19, -89, 14);
                bezierVertex(-89, 14, -95, -17, -60, -46);
                bezierVertex(-60, -46, -57, -46, -58, -52);
                vertex(-58, -110);
            endShape();
            beginShape();
                vertex(-133, 80);
                vertex(-58, 79);
                bezierVertex(-58, 79, -55, 79, -54, 80);
                bezierVertex(-54, 80, -43, 89, -37, 88);
            endShape();
            line(131, 12, 74, 12);
            stroke(0, 0, 0, 70);
            strokeWeight(1);
            ellipse(-10, 15, 137, 134);
        
        //} floor
        pushMatrix();
        scale(0.5);
        drawVent(-103, -207);
        popMatrix();
        //{
            
            // base top
            fill(99, 108, 136);
            stroke(0);
            strokeWeight(1.5);
            beginShape();
                vertex(26, 34);
                bezierVertex(26, 34, 51, 21, 40, -4);
                bezierVertex(40, -4, 32, -26, -3, -28);
                bezierVertex(-3, -28, -27, -30, -44, -15);
                bezierVertex(-44, -15, -66, 1, -46, 28);
                bezierVertex(-46, 28, -38, 38, -23, 41);
                vertex(-21, 33);
                bezierVertex(-21, 33, 4, 36, 18, 26);
            endShape(CLOSE);
            // base sides
            fill(64, 70, 89);
            beginShape();
                vertex(26, 34);
                vertex(29, 40);
                bezierVertex(29, 40, 40, 33, 42, 24);
                vertex(41, 17);
                bezierVertex(41, 17, 36, 30, 26, 34);
            endShape(CLOSE);
            beginShape();
                vertex(-23, 41);
                vertex(-24, 49);
                bezierVertex(-24, 49, -63, 45, -54, 0);
                bezierVertex(-54, 0, -59, 31, -23, 41);
            endShape(CLOSE);
            // red things (fastening to floor?)
            fill(160, 44, 44);
            stroke(3, 3, 3);
            beginShape();
                vertex(33, 8);
                bezierVertex(33, 8, 53, 1, 50, 28);
                bezierVertex(50, 28, 41, 35, 40, 29);
                bezierVertex(40, 29, 41, 16, 32, 19);
                bezierVertex(32, 19, 25, 16, 33, 8);
            endShape(CLOSE);
            stroke(0, 0, 0);
            beginShape();
                vertex(15, -21);
                bezierVertex(15, -21, 13, -10, 31, -16);
                vertex(33, -14);
                bezierVertex(33, -14, 38, -23, 25, -29);
                bezierVertex(25, -29, 16, -29, 15, -21);
            endShape(CLOSE);
            beginShape();
                vertex(-50, -15);
                bezierVertex(-50, -15, -56, -10, -55, -5);
                bezierVertex(-55, -5, -54, -2, -50, -5);
                bezierVertex(-50, -5, -44, 0, -39, -7);
                bezierVertex(-39, -7, -36, -19, -50, -15);
            endShape(CLOSE);
            stroke(18, 18, 18);
            beginShape();
                vertex(-49, 40);
                bezierVertex(-49, 40, -51, 22, -35, 24);
                bezierVertex(-35, 24, -27, 27, -32, 34);
                bezierVertex(-32, 34, -35, 34, -35, 45);
                bezierVertex(-35, 45, -47, 51, -49, 40);
            endShape(CLOSE);
            // red lines on base
            noFill();
            stroke(160, 44, 44);
            line(-51, 8, -37, 7);
            line(-48, 21, -33, 16);
            line(-22, -23, -19, -13);
            line(9, -24, 1, -12);
            line(18, -4, 32, -9);
            line(20, 6, 36, 3);
            line(17, 17, 28, 24);
            // chair swivel base top
            fill(124, 132, 154);
            stroke(0);
            strokeWeight(1.5);
            beginShape();
                vertex(-16, -10);
                bezierVertex(-16, -10, 2, -14, 12, -2);
                bezierVertex(12, -2, 20, 10, 2, 18);
                bezierVertex(2, 18, -26, 26, -24, 4);
                bezierVertex(-24, 1, -23, -7, -16, -10);
            endShape(CLOSE);
            // chair swivel base 
            fill(28, 31, 46);
            beginShape();
                vertex(14, 7);
                bezierVertex(14, 7, 15, 25, -12, 23);
                vertex(-18, 18);
                bezierVertex(-18, 18, 5, 26, 14, 7);
            endShape(CLOSE);
            // chair
            fill(39, 39, 102);
            strokeWeight(1.5);
            beginShape();
                vertex(-19, -9);
                bezierVertex(-19, -9, -17, -12, -11, -7);
                vertex(4, 3);
                bezierVertex(4, 3, 9, 7, 6, 14);
                bezierVertex(6, 14, -4, 21, -20, 25);
                bezierVertex(-20, 25, -36, 15, -36, 10);
                bezierVertex(-36, 10, -37, 1, -40, -6);
                bezierVertex(-40, -6, -31, 1, -24, 3);
                bezierVertex(-24, 3, -38, -2, -40, -6);
                bezierVertex(-40, -6, -47, -14, -39, -20);
                bezierVertex(-39, -20, -31, -21, -29, -16);
                bezierVertex(-29, -16, -21, -8, -16, -7);
                bezierVertex(-16, -7, -12, -4, -14, 4);
                bezierVertex(-14, 4, -14, 9, -13, 11);
                bezierVertex(-13, 11, -15, 7, -13, 3);
                bezierVertex(-13, 3, -11, -5, -19, -9);
            endShape(CLOSE);
            // shadow on chair
            fill(0, 0, 0, 51);
            noStroke();
            beginShape();
                vertex(-43, -14);
                bezierVertex(-43, -14, -25, 2, -14, 2);
                bezierVertex(-14, 2, -15, 16, -11, 22);
                vertex(-20, 25);
                bezierVertex(-20, 25, -35, 15, -36, 11);
                bezierVertex(-36, 11, -42, -11, -43, -14);
            endShape(CLOSE);
            // another shadow
            fill(0, 0, 0, 38);
            beginShape();
            vertex(-13, 12);
                bezierVertex(-13, 12, 4, 8, 5, 4);
                bezierVertex(5, 4, 8, 8, 6, 14);
                bezierVertex(-1, 18, -10, 21, -10, 21);
                bezierVertex(-10, 21, -13, 17, -13, 12);
            endShape(CLOSE);
            //screen
            noStroke();
            fill(88, 201, 88,130);
            quad(-9,-80,40,-50,39,-10,-6,-36);
            // controls
            fill(120, 33, 33);
            stroke(15, 12, 12);
            strokeWeight(2);
            beginShape();
                vertex(-10, -26);
                vertex(-10, -14);
                bezierVertex(-10, -14, -7, -4, -3, -14);
                vertex(-3, -25);
                bezierVertex(-3, -25, -3, -28, -7, -28);
                bezierVertex(-7, -28, -9, -29, -10, -26);
            endShape(CLOSE);
            beginShape();
                vertex(6, -20);
                vertex(6, -8);
                bezierVertex(6, -8, 8, 2, 12, -8);
                vertex(12, -19);
                bezierVertex(12, -19, 12, -22, 8, -22);
                bezierVertex(8, -22, 6, -23, 6, -20);
            endShape(CLOSE);
            // step up to chair top
            fill(100, 112, 139);
            strokeWeight(1);
            beginShape();
                vertex(-21, 33);
                vertex(-23, 41);
                bezierVertex(-23, 41, 18, 40, 23, 31);
                vertex(19, 26);
                bezierVertex(19, 26, 7, 36, -21, 33);
            endShape(CLOSE);
            // step up to chair side
            fill(107, 117, 148);
            beginShape();
                vertex(-23, 41);
                vertex(-23, 47);
                bezierVertex(-23, 47, 20, 49, 28, 38);
                vertex(26, 34);
                vertex(23, 32);
                bezierVertex(23, 32, 20, 39, -23, 41);
            endShape(CLOSE);
            
        //} clear asteroids task
        
        //{
        
            // wall with power thingy
            fill(65, 54, 43);
            stroke(0, 0, 0);
            strokeWeight(2);
            quad(9, -153, 10, -109, 114, -7, 116, -49);
            // window
            fill(139, 172, 188);
            noStroke();
            quad(16, -142, 16, -109, 110, -17, 111, -49);
            // wall part
            fill(83, 67, 35);
            stroke(33, 27, 16);
            strokeWeight(2);
            quad(116, -50, 114, -7, 139, 16, 139, -26);
            // power thing cable
            noFill();
            stroke(147, 120, 0);
            strokeWeight(3);
            line(125, -17, 125, 2);
            // power box edge
            stroke(0);
            strokeWeight(2);
            beginShape();
                vertex(121, -29);
                vertex(133, -20);
                vertex(133, -6);
                vertex(120, -17);
            endShape();
            // power box
            fill(200);
            noStroke();
            quad(121, -28, 120, -17, 132, -7, 132, -19);
            
        //} wall with power thingy
        
        //{
        
            // top wall
            fill(113, 105, 80);
            stroke(0);
            strokeWeight(2);
            beginShape();
                vertex(-135, -153);
                vertex(8, -154);
                vertex(9, -110);
                vertex(-59, -110);
                vertex(-59, -118);
                bezierVertex(-59, -118, -59, -121, -62, -121);
                bezierVertex(-62, -121, -64, -120, -65, -118);
                vertex(-64, -97);
                vertex(-66, -97);
                bezierVertex(-66, -97, -67, -105, -80, -110);
                vertex(-135, -110);
            endShape(CLOSE);
            // box on wall
            fill(114, 112, 128);
            strokeWeight(1);
            quad(-50, -135, -50, -119, -31, -119, -31, -135);
            fill(26);
            noStroke();
            quad(-48, -132, -48, -122, -33, -122, -33, -132);
            fill(113, 106, 81);
        
        //} top wall
        
        //{
        
            // thing that looks like a stove or something xD
            fill(54, 54, 103);
            stroke(0);
            strokeWeight(1.4);
            beginShape();
                vertex(-135, -139);
                bezierVertex(-135, -139, -131, -153, -116, -153);
                bezierVertex(-116, -153, -105, -154, -97, -135);
                bezierVertex(-97, -135, -95, -127, -95, -111);
                vertex(-95, -86);
                bezierVertex(-95, -86, -99, -69, -134, -71);
                vertex(-135, -70);
            endShape(CLOSE);
            // red glowy things
            fill(255, 85, 85);
            stroke(26);
            beginShape();
                vertex(-117, -142);
                vertex(-116, -113);
                bezierVertex(-116, -113, -119, -111, -120, -113);
                bezierVertex(-120, -113, -120, -139, -117, -142);
            endShape(CLOSE);
            beginShape();
                vertex(-113, -144);
                bezierVertex(-113, -144, -106, -124, -107, -115);
                bezierVertex(-107, -115, -105, -114, -103, -118);
                bezierVertex(-103, -118, -105, -136, -113, -144);
            endShape(CLOSE);
            beginShape();
                vertex(-108, -146);
                bezierVertex(-108, -146, -96, -127, -96, -123);
                vertex(-96, -126);
                bezierVertex(-96, -126, -97, -142, -108, -146);
            endShape(CLOSE);
            beginShape();
                vertex(-122, -142);
                bezierVertex(-122, -142, -129, -127, -128, -115);
                bezierVertex(-128, -115, -136, -118, -122, -142);
            endShape(CLOSE);
            beginShape();
                vertex(-134, -126);
                bezierVertex(-134, -126, -132, -139, -124, -145);
                bezierVertex(-124, -145, -138, -138, -134, -126);
            endShape(CLOSE);
            // more cracks things without glow
            fill(26);
            noStroke();
            beginShape();
                vertex(-127, -149);
                bezierVertex(-127, -149, -117, -146, -122, -151);
                bezierVertex(-123, -151, -126, -151, -127, -149);
            endShape(CLOSE);
            beginShape();
                vertex(-117, -152);
                bezierVertex(-117, -152, -117, -146, -114, -152);
                bezierVertex(-114, -152, -114, -152, -117, -152);
            endShape(CLOSE);
            beginShape();
                vertex(-110, -152);
                bezierVertex(-110, -152, -117, -148, -108, -150);
                bezierVertex(-108, -150, -108, -151, -110, -152);
            endShape(CLOSE);
            
            // texture on blue-ish thingy
            noFill();
            stroke(13);
            beginShape();
                vertex(-135, -117);
                bezierVertex(-135, -117, -128, -105, -108, -110);
                bezierVertex(-108, -110, -98, -113, -95, -125);
            endShape();
            strokeWeight(1);
            beginShape();
                vertex(-135, -113);
                bezierVertex(-135, -113, -127, -103, -110, -107);
                bezierVertex(-110, -107, -100, -108, -95, -119);
            endShape();
            beginShape();
                vertex(-114, -105);
                vertex(-114, -98);
                bezierVertex(-114, -98, -104, -96, -102, -101);
                vertex(-103, -107);
                bezierVertex(-103, -107, -109, -104, -114, -105);
            endShape(CLOSE);
            strokeWeight(1);
            line(-110, -104, -110, -99);
            line(-106, -104, -106, -99);
            // light shading
            fill(255, 255, 255, 26);
            noStroke();
            beginShape();
                vertex(-131, -124);
                bezierVertex(-131, -124, -117, -112, -120, -95);
                bezierVertex(-120, -95, -103, -90, -102, -80);
                vertex(-102, -78);
                bezierVertex(-102, -78, -95, -82, -95, -86);
                vertex(-95, -126);
                bezierVertex(-95, -126, -96, -150, -118, -153);
                bezierVertex(-118, -153, -133, -139, -131, -124);
            endShape(CLOSE);
            
            // blue green floor in top left section
            fill(31, 107, 107);
            stroke(0);
            beginShape();
                vertex(-94, -86);
                bezierVertex(-94, -86, -98, -79, -101, -78);
                bezierVertex(-101, -78, -101, -60, -101, -58);
                bezierVertex(-101, -58, -95, -43, -78, -38);
                bezierVertex(-78, -38, -69, -49, -63, -52);
                vertex(-63, -97);
                vertex(-66, -97);
                bezierVertex(-66, -97, -63, -84, -69, -81);
                bezierVertex(-69, -81, -73, -79, -84, -79);
                bezierVertex(-84, -79, -87, -79, -88, -84);
                bezierVertex(-88, -84, -88, -88, -93, -87);
                bezierVertex(-93, -87, -94, -87, -94, -86);
            endShape(CLOSE);
            
            // texture on floor
            fill(255, 255, 255, 26);
            noStroke();
            beginShape();
                vertex(-64, -71);
                vertex(-95, -71);
                bezierVertex(-95, -71, -99, -68, -95, -65);
                vertex(-82, -64);
                vertex(-82, -56);
                vertex(-77, -49);
                vertex(-72, -53);
                vertex(-75, -56);
                vertex(-75, -65);
                vertex(-64, -65);
            endShape(CLOSE);
            
            // purple pipe on the right
            fill(78, 25, 82);
            strokeWeight(1);
            beginShape();
                vertex(-96, -110);
                vertex(-81, -110);
                bezierVertex(-81, -110, -68, -107, -66, -93);
                bezierVertex(-66, -93, -63, -84, -71, -81);
                bezierVertex(-71, -81, -87, -77, -87, -82);
                bezierVertex(-87, -82, -87, -88, -92, -87);
                vertex(-97, -87);
                bezierVertex(-97, -87, -99, -88, -99, -98);
                bezierVertex(-99, -98, -100, -110, -96, -110);
            endShape(CLOSE);
            // red dots in pipe
            fill(170, 0, 0);
            stroke(85, 0, 0);
            strokeWeight(1);
            ellipse(-92, -104, 4, 4);
            ellipse(-79, -100, 4, 4);
            fill(219, 78, 78);
            stroke(214, 41, 41);
            ellipse(-72, -89, 4, 4);
            // light shading - right pipe
            fill(255, 255, 255, 26);
            noStroke();
            beginShape();
                vertex(-99, -100);
                bezierVertex(-99, -100, -74, -103, -67, -92);
                bezierVertex(-67, -92, -64, -104, -79, -108);
                bezierVertex(-81, -108, -96, -112, -97, -106);
            endShape(CLOSE);
            
            // purple pipe running top down
            fill(78, 25, 82);
            stroke(0);
            strokeWeight(1);
                beginShape();
                vertex(-135, -87);
                bezierVertex(-135, -87, -130, -94, -120, -94);
                bezierVertex(-120, -94, -104, -95, -101, -78);
                vertex(-101, -58);
                bezierVertex(-101, -58, -97, -44, -78, -38);
                bezierVertex(-78, -38, -93, -15, -94, -1);
                bezierVertex(-94, -1, -102, -5, -106, -8);
                bezierVertex(-106, -8, -108, -19, -112, -25);
                bezierVertex(-112, -25, -106, -12, -106, -8);
                vertex(-106, 12);
                vertex(-135, 12);
                vertex(-135, -26);
                bezierVertex(-135, -26, -130, -31, -125, -31);
                bezierVertex(-125, -31, -130, -32, -135, -26);
            endShape(CLOSE);
            // red dots in pipe
            fill(212, 0, 0);
            stroke(85, 0, 0);
            strokeWeight(1);
            ellipse(-121, -84, 6, 6);
            ellipse(-121, -66, 6, 6);
            fill(219, 78, 78);
            strokeWeight(1);
            ellipse(-121, -48, 6, 6);
            strokeWeight(1);
            ellipse(-103, -38, 6, 6);
            strokeWeight(1);
            ellipse(-121, -31, 6, 6);
            ellipse(-121, -14, 6, 6);
            ellipse(-121, 4, 6, 6);
            // light shading - top down pipe
            fill(255, 255, 255, 26);
            noStroke();
            beginShape();
                vertex(-126, -92);
                bezierVertex(-126, -92, -118, -96, -109, -90);
                vertex(-109, -64);
                bezierVertex(-109, -64, -104, -41, -81, -34);
                vertex(-89, -18);
                bezierVertex(-89, -18, -105, -26, -107, -30);
                bezierVertex(-107, -30, -112, -33, -113, -27);
                vertex(-113, 12);
                vertex(-125, 12);
            endShape(CLOSE);
        
        //} top left corner stuff
        
        //{
        
            // top floor edge
            fill(116, 103, 67);
            stroke(0, 0, 0);
            strokeWeight(1);
            quad(76, 16, 138, 17, 139, 23, 77, 23);
            // wall underneath top floor
            fill(60, 49, 35);
            stroke(19, 16, 10);
            quad(122, 23, 130, 30, 139, 30, 139, 23);
            // top floor edge curved
            fill(88, 77, 54);
            stroke(25, 22, 11);
            strokeWeight(1);
            beginShape();
                vertex(76, 23);
                bezierVertex(76, 23, 72, 57, 56, 69);
                vertex(56, 76);
                bezierVertex(56, 76, 75, 59, 76, 23);
            endShape(CLOSE);
            // blue-ish green floor
            fill(32, 107, 107);
            noStroke();
            beginShape();
                vertex(77, 23);
                vertex(123, 23);
                vertex(129, 30);
                bezierVertex(129, 30, 113, 30, 102, 50);
                bezierVertex(102, 50, 82, 44, 76, 36);
                bezierVertex(76, 36, 77, 28, 77, 23);
            endShape(CLOSE);
            
            // purple pipe
            fill(77, 25, 81);
            stroke(0);
            beginShape();
                vertex(138, 30);
                bezierVertex(138, 30, 115, 25, 102, 51);
                bezierVertex(102, 51, 116, 56, 139, 55);
            endShape(CLOSE);
            // circles in pipe
            fill(128, 78, 0);
            strokeWeight(1);
            ellipse(132, 37, 3, 3);
            ellipse(123, 39, 3, 3);
            ellipse(113, 47, 4, 5);
            // light shadow
            fill(255, 255, 255, 40);
            noStroke();
            beginShape();
                vertex(138, 32);
                bezierVertex(138, 32, 119, 31, 115, 44);
                bezierVertex(115, 44, 128, 37, 138, 38);
            endShape(CLOSE);
            
            // another purple pipe
            fill(75, 28, 79);
            stroke(0);
            strokeWeight(1);
            beginShape();
                vertex(76, 36);
                bezierVertex(76, 36, 97, 57, 139, 55);
                vertex(139, 104);
                bezierVertex(139, 104, 85, 115, 56, 84);
                vertex(56, 75);
                bezierVertex(56, 75, 67, 68, 76, 36);
            endShape(CLOSE);
            // another part of the pipe
            fill(101, 46, 106);
            beginShape();
                vertex(97, 91);
                bezierVertex(97, 91, 89, 95, 96, 101);
                bezierVertex(96, 101, 107, 116, 107, 132);
                bezierVertex(107, 132, 107, 154, 112, 153);
                vertex(139, 154);
                vertex(139, 103);
                vertex(139, 93);
                bezierVertex(139, 93, 112, 93, 109, 95);
                bezierVertex(109, 95, 108, 93, 105, 92);
            endShape();
            // more circles
            fill(128, 78, 0);
            strokeWeight(1);
            ellipse(110, 102, 4, 3);
            ellipse(115, 117, 4, 4);
            ellipse(116, 131, 3, 4);
            ellipse(118, 144, 3, 3);
            // texture in pipe
            fill(0, 0, 0, 77);
            noStroke();
                beginShape();
                vertex(138, 100);
                bezierVertex(138, 100, 117, 97, 117, 102);
                bezierVertex(117, 102, 133, 104, 139, 102);
            endShape(CLOSE);
            beginShape();
                vertex(138, 113);
                bezierVertex(138, 113, 121, 109, 122, 118);
                bezierVertex(122, 118, 134, 121, 139, 116);
            endShape(CLOSE);
            beginShape();
                vertex(138, 128);
                bezierVertex(138, 128, 121, 124, 121, 132);
                bezierVertex(121, 132, 134, 134, 139, 131);
            endShape(CLOSE);
            beginShape();
                vertex(138, 140);
                bezierVertex(138, 140, 121, 136, 121, 144);
                bezierVertex(121, 144, 134, 147, 139, 143);
            endShape(CLOSE);
            // more texture
            noFill();
            stroke(0);
            strokeWeight(1.5);
            bezier(119, 101, 119, 101, 110, 104, 139, 103);
            bezier(122, 115, 122, 115, 115, 119, 139, 118);
            bezier(123, 129, 123, 129, 116, 133, 139, 131);
            bezier(123, 142, 123, 142, 116, 145, 139, 144);
            // circles
            strokeWeight(1);
            fill(198, 57, 57);
            stroke(88, 0, 0);
            ellipse(90, 63, 7, 7);
            fill(0, 0, 0, 128);
            stroke(0);
            ellipse(107, 68, 7, 7);
            ellipse(125, 72, 7, 7);
            // light shading
            fill(255, 255, 255, 38);
            noStroke();
            beginShape();
                vertex(138, 61);
                bezierVertex(126, 62, 105, 57, 90, 52);
                bezierVertex(90, 52, 82, 48, 75, 62);
                bezierVertex(75, 62, 64, 76, 91, 79);
                bezierVertex(91, 79, 122, 85, 138, 83);
            endShape();
            // dark shading on pipe
            fill(78, 25, 82);
            beginShape();
                vertex(101, 91);
                bezierVertex(101, 91, 119, 136, 115, 152);
                bezierVertex(115, 152, 108, 156, 108, 142);
                bezierVertex(108, 142, 106, 130, 107, 126);
                bezierVertex(107, 125, 103, 108, 95, 99);
                bezierVertex(95, 99, 91, 94, 97, 92);
            endShape(CLOSE);
            // blue-ish green floor lower
            fill(31, 107, 107);
            stroke(0);
            strokeWeight(1);
            beginShape();
                vertex(56, 84);
                vertex(55, 155);
                vertex(112, 154);
                bezierVertex(112, 154, 108, 151, 107, 141);
                bezierVertex(107, 141, 107, 121, 103, 115);
                bezierVertex(103, 115, 100, 106, 98, 104);
                bezierVertex(98, 104, 72, 102, 56, 84);
            endShape(CLOSE);
            // shadows on the floor
            fill(0, 0, 0, 77);
            noStroke();
            beginShape();
                vertex(56, 85);
                vertex(56, 100);
                bezierVertex(56, 100, 81, 113, 93, 113);
                bezierVertex(93, 113, 103, 125, 99, 135);
                bezierVertex(100, 138, 96, 144, 106, 153);
                vertex(111, 154);
                bezierVertex(111, 154, 105, 149, 107, 132);
                bezierVertex(107, 132, 106, 117, 98, 105);
                bezierVertex(98, 105, 75, 103, 56, 85);
            endShape(CLOSE);
            quad(77, 23, 77, 30, 129, 29, 122, 23);
        
        //} bottom right corner stuff
        
        //{
            
            // edge of top floor
            fill(117, 104, 67);
            stroke(52, 46, 30);
            strokeWeight(1);
            beginShape();
                vertex(-133, 86);
                vertex(-58, 86);
                bezierVertex(-58, 86, -50, 93, -37, 95);
                vertex(-37, 153);
                vertex(-38, 153);
                vertex(-38, 102);
                bezierVertex(-38, 102, -53, 97, -58, 91);
                vertex(-133, 91);
            endShape(CLOSE);
            // end of purple pipe
            fill(77, 25, 82);
            stroke(0);
            strokeWeight(1.5);
            quad(-106, 91, -107, 119, -133, 95, -133, 91);
            // blue-ish green floor
            fill(31, 107, 107);
            noStroke();
                beginShape();
                vertex(-106, 91);
                vertex(-58, 91);
                bezierVertex(-58, 91, -54, 98, -38, 102);
                vertex(-38, 153);
                vertex(-72, 153);
                vertex(-106, 120);
            endShape(CLOSE);
            // floor texture
            noFill();
            stroke(255, 255, 255, 26);
            strokeWeight(1);
            beginShape();
                vertex(-88, 91);
                vertex(-88, 119);
                bezierVertex(-88, 119, -88, 122, -84, 121);
                vertex(-57, 121);
            endShape();
            fill(255, 255, 255, 26);
            noStroke();
            beginShape();
                vertex(-50, 98);
                vertex(-62, 98);
                bezierVertex(-62, 98, -71, 101, -63, 105);
                vertex(-49, 105);
                vertex(-49, 123);
                bezierVertex(-49, 123, -49, 126, -46, 128);
                vertex(-38, 136);
                vertex(-38, 129);
                bezierVertex(-38, 129, -43, 126, -43, 120);
                vertex(-43, 105);
                vertex(-38, 105);
                vertex(-38, 102);
                bezierVertex(-38, 102, -46, 100, -50, 98);
            endShape(CLOSE);
        
        //} bottom left stuff
        
        //{
        
            // bottom right railing posts
            fill(120, 33, 33);
            stroke(0, 0, 0);
            strokeWeight(1.5);
            beginShape();
                vertex(113, 14);
                vertex(113, 3);
                vertex(108, 3);
                vertex(108, 13);
                bezierVertex(108, 13, 110, 16, 113, 14);
            endShape(CLOSE);
            beginShape();
                vertex(82, 3);
                vertex(88, 3);
                vertex(87, 14);
                bezierVertex(87, 14, 85, 16, 82, 14);
            endShape(CLOSE);
            beginShape();
                vertex(69, 38);
                vertex(70, 47);
                bezierVertex(70, 47, 66, 51, 65, 47);
                bezierVertex(65, 47, 69, 41, 69, 38);
            endShape(CLOSE);
            beginShape();
                vertex(60, 54);
                vertex(60, 62);
                bezierVertex(60, 62, 60, 66, 56, 62);
                vertex(55, 58);
                bezierVertex(55, 58, 60, 55, 60, 54);
            endShape(CLOSE);
            beginShape();
                vertex(73, 24);
                vertex(74, 31);
                bezierVertex(74, 31, 72, 35, 71, 32);
                bezierVertex(71, 32, 73, 27, 73, 24);
            endShape(CLOSE);
            // bottom right railing main bar
            fill(153, 42, 42);
            beginShape();
                vertex(50, 164);
                vertex(50, 58);
                bezierVertex(50, 58, 71, 44, 68, 8);
                bezierVertex(68, 8, 68, -1, 80, -1);
                vertex(129, -1);
                bezierVertex(129, -1, 136, -2, 136, 7);
                vertex(137, 14);
                bezierVertex(137, 14, 134, 17, 132, 14);
                vertex(132, 8);
                bezierVertex(132, 8, 133, 3, 127, 3);
                vertex(77, 3);
                bezierVertex(77, 3, 74, 3, 73, 8);
                bezierVertex(73, 8, 78, 40, 55, 59);
                vertex(55, 165);
            endShape(CLOSE);
            
            // bottom left railing posts
            fill(120, 33, 33);
            stroke(0, 0, 0);
            strokeWeight(1.5);
            beginShape();
                vertex(-114, 72);
                vertex(-110, 72);
                vertex(-110, 82);
                bezierVertex(-110, 82, -112, 84, -114, 82);
            endShape(CLOSE);
            beginShape();
                vertex(-89, 73);
                vertex(-85, 73);
                vertex(-85, 83);
                bezierVertex(-85, 83, -87, 86, -89, 83);
            endShape(CLOSE);
            beginShape();
                vertex(-65, 73);
                vertex(-61, 73);
                vertex(-61, 83);
                bezierVertex(-61, 83, -63, 85, -65, 83);
            endShape(CLOSE);
            beginShape();
                vertex(-49, 80);
                vertex(-46, 82);
                vertex(-45, 89);
                bezierVertex(-45, 89, -47, 92, -50, 89);
            endShape(CLOSE);
            // bottom left railing main bar
            fill(152, 42, 42);
            beginShape();
                vertex(-133, 80);
                vertex(-133, 75);
                bezierVertex(-133, 75, -133, 72, -128, 72);
                vertex(-60, 72);
                bezierVertex(-60, 72, -56, 72, -55, 74);
                bezierVertex(-55, 74, -46, 84, -37, 84);
                bezierVertex(-37, 84, -35, 85, -36, 89);
                vertex(-36, 164);
                vertex(-31, 164);
                vertex(-31, 87);
                bezierVertex(-31, 87, -31, 80, -38, 79);
                bezierVertex(-38, 79, -46, 78, -51, 71);
                bezierVertex(-51, 71, -54, 67, -61, 68);
                vertex(-133, 68);
                bezierVertex(-133, 68, -137, 68, -137, 73);
                vertex(-138, 80);
            endShape(CLOSE);
            
            // top left railing posts
            stroke(0, 0, 0);
            fill(120, 33, 33);
            strokeWeight(1.5);
            beginShape();
                vertex(-116, 4);
                vertex(-111, 4);
                vertex(-111, 14);
                bezierVertex(-111, 14, -113, 17, -116, 14);
            endShape(CLOSE);
            beginShape();
                vertex(-97, 4);
                vertex(-93, 3);
                vertex(-93, 15);
                bezierVertex(-93, 15, -95, 17, -98, 15);
            endShape(CLOSE);
            beginShape();
                vertex(-86, -29);
                vertex(-82, -35);
                vertex(-82, -24);
                bezierVertex(-82, -24, -84, -23, -86, -24);
            endShape(CLOSE);
            beginShape();
                vertex(-75, -44);
                vertex(-72, -47);
                vertex(-72, -39);
                bezierVertex(-72, -39, -73, -37, -75, -39);
            endShape(CLOSE);
            beginShape();
                vertex(-64, -51);
                vertex(-61, -55);
                vertex(-61, -48);
                bezierVertex(-61, -48, -62, -47, -64, -48);
            endShape(CLOSE);
            // top left railing main bar
            fill(152, 42, 42);
            stroke(0, 0, 0);
            strokeWeight(1.5);
            beginShape();
                vertex(-139, 14);
                vertex(-139, 5);
                bezierVertex(-139, 5, -139, 0, -131, 0);
                vertex(-101, -1);
                bezierVertex(-101, -1, -96, 0, -96, -6);
                bezierVertex(-96, -6, -100, -33, -68, -55);
                bezierVertex(-68, -55, -62, -57, -64, -65);
                vertex(-64, -118);
                bezierVertex(-64, -118, -63, -120, -61, -120);
                bezierVertex(-61, -120, -60, -120, -59, -118);
                vertex(-60, -60);
                bezierVertex(-60, -60, -59, -53, -65, -51);
                bezierVertex(-65, -51, -93, -36, -92, -3);
                bezierVertex(-92, -3, -92, 4, -99, 4);
                vertex(-131, 4);
                bezierVertex(-131, 4, -134, 4, -134, 7);
                vertex(-135, 14);
                bezierVertex(-135, 14, -136, 16, -137, 16);
                bezierVertex(-137, 16, -139, 16, -139, 14);
            endShape(CLOSE);
        
        //} railing
        
    popMatrix();
};


var higherTask = function(x, y, size) {
    
    pushMatrix();
    translate(x, y);
    scale(size);    
    
    strokeWeight(2);
    stroke(0, 0, 0);
    fill(191, 166, 4);    
    beginShape();
    curveVertex(247, 26);
    curveVertex(272, 61);
    curveVertex(276, 54);
    curveVertex(276, 42);
    curveVertex(280, 44);
    curveVertex(279, 64);
    curveVertex(269, 67);
    curveVertex(248, 71);
    endShape();    

    fill(173, 173, 173);    
    rect(250, 59, 22, 14, 2);
    
    noStroke();
    fill(56, 56, 56);
    ellipse(262, 66, 2, 2);
    
    fill(214, 214, 214);
    triangle(267, 71, 263, 66, 267, 61);
    triangle(257, 71, 261, 66, 257, 61);    
    
    popMatrix();
    
};
var lowerTask = function(x, y, size) {
    
    pushMatrix();
    translate(x, y);
    scale(size);        
    
    stroke(0, 0, 0);
    fill(143, 143, 143);    
    beginShape();
    curveVertex(6, 274);
    curveVertex(8, 335); 
    curveVertex(26, 343); 
    curveVertex(29, 339);  
    curveVertex(29, 321);      
    curveVertex(34, 321);     
    curveVertex(35, 321);    
    curveVertex(35, 342); 
    curveVertex(32, 348);     
    curveVertex(12, 349);
    curveVertex(3, 355);    
    endShape();

    fill(173, 173, 173);    
    rect(22, 309, 22, 21, 2);
    
    fill(212, 212, 212);        
    ellipse(33, 322, 10, 10);
    
    noStroke();
    fill(143, 143, 143);       
    rect(24, 310, 19, 5, 2);    
    
    fill(0, 0, 0);
    ellipse(36, 322, 1, 1);
    ellipse(35, 320, 1, 1);
    ellipse(32, 320, 1, 1);
    ellipse(30, 322, 1, 1);
    ellipse(33, 322, 1, 1);
    ellipse(32, 324, 1, 1);
    ellipse(35, 324, 1, 1);
    
    popMatrix();
    
};
var shields = function (x, y, size) {
    
    pushMatrix();
    translate(x, y);
    scale(size);
    
    //ground
    {
    
    noStroke();
    fill(117, 117, 117);
    beginShape();
    vertex(65, 83);     
    vertex(2, 136);
    vertex(2, 399);    
    vertex(168, 399);
    vertex(320, 249);     
    vertex(318, 82);    
    endShape();
    
    stroke(87, 87, 87);
    rect(261, 164, 15, 10, 2);
    rect(272, 176, 9, 6, 2);
    rect(269, 144, 9, 6, 2);
    
    noStroke();
    fill(255, 213, 0);
    rect(222, 155, 92, 6);
    rect(266, 152, 48, 1);    
    rect(266, 141, 1, 11); 
    rect(216, 140, 51, 1);
    rect(277, 195, 38, 6);
    rect(277, 195, 6, 22);
    rect(253, 211, 28, 6);
    rect(273, 193, 42, 1);
    rect(273, 194, 1, 8);
    rect(249, 201, 24, 1);
    rect(285, 202, 29, 1);
    rect(285, 203, 1, 28);
    rect(245, 230, 41, 1);
    rect(250, 238, 35, 6);
    rect(279, 238, 6, 45);
    rect(250, 266, 44, 6);
    rect(291, 237, 6, 35);
    rect(291, 237, 26, 6);
    rect(256, 236, 33, 1);
    rect(288, 233, 1, 4);
    rect(288, 233, 33, 1);
    rect(267, 273, 27, 1);
    rect(267, 273, 1, 11);
    rect(247, 283, 20, 1);
    rect(274, 255, 1, 38);    
    rect(268, 255, 7, 1);    
    rect(268, 249, 1, 7); 
    rect(259, 249, 9, 1);  
    rect(91, 136, 43, 6);  
    rect(73, 153, 56, 6);  
    rect(56, 170, 56, 6);  
    rect(29, 188, 56, 6);  
    rect(29, 274, 6, 73);  
    rect(55, 304, 6, 40);  
    rect(55, 298, 59, 6);  
    rect(89, 304, 6, 19);  
    rect(89, 318, 29, 6);
    rect(81, 316, 1, 22);
    rect(81, 316, 6, 1);
    rect(86, 303, 1, 13);
    rect(52, 295, 41, 1);
    rect(52, 295, 1, 30);
    rect(27, 307, 1, 38);
    rect(21, 307, 6, 1);
    rect(21, 277, 1, 30);
    rect(49, 284, 1, 38);
    rect(91, 132, 43, 1);

    triangle(286, 283, 279, 291, 279, 283);
    
    fill(0, 50);
    ellipse(167, 271, 188, 152);
    
    rect(3, 271, 70, 20);
    rect(214, 125, 103, 20);
    rect(84, 108, 103, 20);

    triangle(73, 278, 73, 291, 76, 291);
    
    }
    
    //raised floor part
    {
    
    strokeWeight(2);
    stroke(138, 136, 110);
    fill(171, 169, 142);
    beginShape();
    vertex(78, 277);
    vertex(3, 277);    
    vertex(3, 200);    
    vertex(79, 200);    
    vertex(85, 184);  
    vertex(92, 173);      
    vertex(112, 156);        
    vertex(122, 152);       
    vertex(124, 150);    
    vertex(124, 83);
    vertex(316, 83);        
    vertex(317, 137);       
    vertex(219, 137);       
    vertex(219, 166);
    vertex(223, 169);
    vertex(231, 179);      
    vertex(239, 193);     
    vertex(244, 213);
    vertex(261, 249);        
    vertex(254, 279);    
    vertex(246, 294);     
    vertex(238, 303);
    vertex(219, 347);    
    vertex(167, 388);
    vertex(3, 388);      
    vertex(3, 336);
    vertex(124, 336);     
    vertex(124, 326);    
    vertex(108, 319);
    vertex(93, 308);    
    vertex(83, 292);    
    vertex(80, 282);    
    endShape();
    
    strokeWeight(2);
    stroke(138, 136, 110);
    fill(219, 216, 178);
    beginShape();
    vertex(79, 271);
    vertex(3, 271);    
    vertex(3, 200);    
    vertex(79, 200);    
    vertex(85, 184);  
    vertex(92, 173);      
    vertex(112, 156);        
    vertex(122, 152);       
    vertex(124, 150);    
    vertex(124, 83);
    vertex(317, 83);        
    vertex(317, 130);       
    vertex(223, 130);       
    vertex(223, 166);
    vertex(227, 169);
    vertex(235, 179);      
    vertex(244, 193);     
    vertex(250, 213);
    vertex(250, 246);        
    vertex(243, 270);    
    vertex(231, 287);     
    vertex(224, 297);
    vertex(225, 343);    
    vertex(167, 398);
    vertex(3, 397);      
    vertex(3, 336);
    vertex(124, 336);     
    vertex(124, 319);    
    vertex(108, 314);
    vertex(93, 302);    
    vertex(83, 283);    
    vertex(79, 272);    
    endShape();

    stroke(148, 145, 117);    
    fill(199, 196, 167);
    beginShape();
    vertex(82, 208);
    vertex(3, 208);    
    vertex(3, 200);    
    vertex(79, 200);    
    vertex(85, 184);  
    vertex(92, 173);      
    vertex(112, 156);        
    vertex(122, 152);       
    vertex(124, 150);    
    vertex(124, 83);
    vertex(132, 83);      
    vertex(132, 155);
    vertex(128, 159);     
    vertex(113, 164);    
    vertex(102, 174);
    vertex(92, 190);    
    vertex(86, 206);    
    vertex(83, 208);    
    endShape();

    beginShape();
    vertex(222, 121);
    vertex(317, 121);     
    vertex(316, 130);    
    vertex(232, 130);    
    vertex(232, 166);
    vertex(235, 169);    
    vertex(248, 192);    
    vertex(259, 212);    
    vertex(259, 248);
    vertex(253, 270);    
    vertex(245, 287);    
    vertex(235, 297);    
    vertex(234, 333);    
    vertex(223, 344);    
    vertex(223, 294);    
    vertex(229, 286);    
    vertex(242, 270);
    vertex(249, 252);    
    vertex(248, 212);    
    vertex(242, 195);
    vertex(230, 177);    
    vertex(224, 172);
    vertex(222, 170);    
    vertex(221, 121);    
    endShape();

    beginShape();
    vertex(79, 271);
    vertex(3, 271);    
    vertex(3, 263);    
    vertex(79, 263);    
    vertex(85, 264);  
    vertex(92, 282);      
    vertex(105, 300);        
    vertex(122, 310);       
    vertex(133, 314);    
    vertex(132, 343);
    vertex(3, 343);        
    vertex(3, 336);
    vertex(124, 336);     
    vertex(124, 319);    
    vertex(108, 314);
    vertex(93, 302);    
    vertex(83, 283);    
    vertex(79, 272);    
    endShape();

    strokeWeight(3);
    stroke(196, 193, 171);
    fill(219, 216, 178);
    ellipse(165, 234, 145, 149);

    pushMatrix();
    translate(6, -3);
    
    strokeWeight(4);
    line(198, 266, 198, 210);
    line(118, 262, 118, 210);    
    line(159, 180, 197, 208);
    line(157, 180, 118, 209);   
    line(197, 266, 159, 292);
    line(118, 262, 157, 293);  
    line(185, 241, 170, 254);
    line(185, 239, 172, 226);
    line(148, 254, 169, 254);
    line(148, 225, 170, 225);
    line(145, 254, 132, 242);
    line(145, 225, 132, 240);

    strokeWeight(2);
    line(158, 287, 147, 260);
    line(158, 287, 168, 260);
    line(158, 188, 147, 219);
    line(158, 189, 168, 219);
    line(193, 214, 188, 235);
    line(193, 263, 188, 245);
    line(123, 260, 128, 243);
    line(123, 214, 128, 236);
    
    popMatrix();
    
    noStroke();
    fill(196, 193, 171);
    triangle(4, 247, 4, 245, 83, 244);
    triangle(4, 238, 4, 236, 83, 236);    
    triangle(4, 226, 4, 228, 96, 227); 
    triangle(4, 218, 4, 216, 102, 218);
    triangle(144, 84, 143, 160, 142, 84);
    triangle(156, 84, 154, 154, 154, 84);
    triangle(169, 84, 167, 154, 167, 84);
    triangle(179, 84, 178, 153, 181, 84);
    triangle(189, 84, 188, 156, 191, 84);
    
    triangle(202, 98, 200, 165, 200, 98);
    triangle(212, 105, 209, 177, 210, 106);    
    triangle(214, 351, 211, 302, 212, 353);       
    triangle(204, 360, 201, 309, 202, 364);
    triangle(191, 374, 191, 315, 193, 372);
    triangle(180, 385, 180, 315, 182, 381);
    triangle(170, 388, 168, 315, 168, 388);
    triangle(160, 375, 158, 315, 158, 375);
    triangle(149, 363, 148, 315, 147, 363);
    triangle(141, 354, 141, 315, 139, 353);
    
    rect(200, 97, 116, 2);
    rect(210, 105, 106, 2);    
    rect(3, 387, 167, 2);   
    rect(3, 374, 157, 2);
    rect(3, 363, 146, 2);
    rect(3, 352, 137, 2);
    
    pushMatrix();
    scale(0.6);
    drawVent(278, 564);
    popMatrix();
    }

    //walls
    {
    
    strokeWeight(3);
    stroke(0, 0, 0);
    fill(128, 115, 89);
    rect(233, 41, 84, 48, 1);
    rect(79, 44, 43, 73, 1);
    rect(3, 124, 8, 74);    
    
    quad(80, 45, 80, 117, 11, 184, 11, 102);
    
    strokeWeight(1);
    stroke(115, 102, 77);
    rect(237, 45, 36, 19, 1);
    rect(276, 45, 36, 19, 1);
    rect(237, 66, 36, 19, 1);
    rect(276, 66, 36, 19, 1);
    rect(239, 47, 3, 3, 1);
    rect(278, 59, 3, 3, 1);
    rect(83, 89, 36, 24, 1);
    rect(83, 48, 16, 39, 1);
    rect(102, 48, 16, 39, 1);
    rect(115, 49, 2, 2, 1);
    rect(84, 49, 2, 2, 1);
    rect(115, 91, 2, 2, 1);
    
    line(243, 81, 238, 85);
    
    quad(64, 64, 75, 54, 75, 68, 63, 115);
    quad(50, 75, 61, 66, 61, 118, 50, 115);
    quad(33, 89, 46, 78, 47, 106, 33, 115);
    quad(15, 105, 30, 92, 31, 121, 15, 151);

    
    noStroke();
    fill(0, 30);
    quad(316, 89, 317, 41, 304, 68, 305, 89);
    quad(299, 41, 317, 41, 304, 68, 305, 68);
    quad(111, 103, 110, 115, 127, 120, 124, 97);
    quad(111, 103, 110, 116, 97, 117, 98, 105);
    quad(82, 103, 87, 115, 97, 115, 98, 104);

    higherTask();
    
    }

    //left light bulb generators
    {
    
    pushMatrix();
    translate(-13, 1);
    scale(1.1);
    
    pushMatrix();
    translate(14, -13);

    strokeWeight(2);    
    stroke(89, 89, 89);
    fill(173, 173, 173);
    beginShape();
    curveVertex(70, 63);
    curveVertex(60, 137);       
    curveVertex(82, 143);    
    curveVertex(82, 126);    
    curveVertex(72, 123);    
    curveVertex(60, 134);    
    curveVertex(81, 218);    
    endShape();       

    fill(143, 143, 143);
    beginShape();
    curveVertex(69, 63);
    curveVertex(60, 129);       
    curveVertex(82, 134);    
    curveVertex(80, 123);    
    curveVertex(72, 123);    
    curveVertex(60, 134);    
    curveVertex(81, 218);    
    endShape();      
    
    stroke(240, 222, 132);
    fill(255, 247, 207);
    beginShape();
    curveVertex(81, 200);
    curveVertex(63, 128);   
    curveVertex(64, 79);    
    curveVertex(75, 71);    
    curveVertex(80, 79);     
    curveVertex(81, 97);
    curveVertex(79, 127);
    curveVertex(64, 129);    
    curveVertex(57, 110);    
    endShape();

    popMatrix();

    strokeWeight(2);    
    stroke(89, 89, 89);
    fill(173, 173, 173);
    beginShape();
    curveVertex(70, 63);
    curveVertex(60, 137);       
    curveVertex(82, 143);    
    curveVertex(82, 126);    
    curveVertex(72, 123);    
    curveVertex(60, 134);    
    curveVertex(81, 218);    
    endShape();        

    fill(143, 143, 143);
    beginShape();
    curveVertex(69, 63);
    curveVertex(60, 129);       
    curveVertex(82, 134);    
    curveVertex(80, 123);    
    curveVertex(72, 123);    
    curveVertex(60, 134);    
    curveVertex(81, 218);    
    endShape();      

    stroke(240, 222, 132);
    fill(255, 247, 207);
    beginShape();
    curveVertex(81, 200);
    curveVertex(63, 128);   
    curveVertex(64, 79);    
    curveVertex(75, 71);    
    curveVertex(80, 79);     
    curveVertex(81, 97);
    curveVertex(79, 127);
    curveVertex(64, 129);    
    curveVertex(57, 110);    
    endShape();
    pushMatrix();
    translate(-15, 15);
    
    stroke(89, 89, 89);
    fill(173, 173, 173);
    beginShape();
    curveVertex(70, 63);
    curveVertex(60, 137);       
    curveVertex(82, 143);    
    curveVertex(82, 126);    
    curveVertex(72, 123);    
    curveVertex(60, 134);    
    curveVertex(81, 218);    
    endShape();       

    fill(143, 143, 143);
    beginShape();
    curveVertex(69, 63);
    curveVertex(60, 129);       
    curveVertex(82, 134);    
    curveVertex(80, 123);    
    curveVertex(72, 123);    
    curveVertex(60, 134);    
    curveVertex(81, 218);    
    endShape();      
    
    stroke(240, 222, 132);
    fill(255, 247, 207);
    beginShape();
    curveVertex(81, 200);
    curveVertex(63, 128);   
    curveVertex(64, 79);    
    curveVertex(75, 71);    
    curveVertex(80, 79);     
    curveVertex(81, 97);
    curveVertex(79, 127);
    curveVertex(64, 129);    
    curveVertex(57, 110);    
    endShape();
    popMatrix();

    pushMatrix();
    translate(-32, 32);
    
    stroke(89, 89, 89);
    fill(173, 173, 173);
    beginShape();
    curveVertex(70, 63);
    curveVertex(60, 137);       
    curveVertex(82, 143);    
    curveVertex(82, 126);    
    curveVertex(72, 123);    
    curveVertex(60, 134);    
    curveVertex(81, 218);    
    endShape();       
    
    quad(127, 98, 126, 93, 120, 95, 121, 100);
    quad(104, 108, 111, 107, 112, 112, 105, 113);    
    quad(88, 123, 89, 128, 97, 127, 95, 122);        
    quad(72, 138, 72, 145, 81, 143, 77, 135);         
    
    fill(143, 143, 143);
    beginShape();
    curveVertex(69, 63);
    curveVertex(60, 129);       
    curveVertex(82, 134);    
    curveVertex(80, 123);    
    curveVertex(72, 123);    
    curveVertex(60, 134);    
    curveVertex(81, 218);    
    endShape();      
    
    stroke(240, 222, 132);
    fill(255, 247, 207);
    beginShape();
    curveVertex(81, 200);
    curveVertex(63, 128);   
    curveVertex(64, 79);    
    curveVertex(75, 71);    
    curveVertex(80, 79);     
    curveVertex(81, 97);
    curveVertex(79, 127);
    curveVertex(64, 129);    
    curveVertex(57, 110);    
    endShape();

    popMatrix();

    stroke(255);
    arc(39, 133, 5, 29, -302, 75);
    arc(39, 159, 7, 29, -186, 5);    
    arc(57, 116, 5, 29, -302, 75);
    arc(57, 142, 7, 29, -186, 5);       
    arc(72, 99, 5, 29, -302, 75);
    arc(72, 127, 7, 29, -186, 5);      
    arc(87, 86, 5, 29, -302, 75);
    arc(87, 114, 7, 29, -186, 5);      


    popMatrix();
    
    }
    
    //rails
    {
    
    strokeWeight(2);
    stroke(0, 0, 0);
    fill(153, 42, 42);
    rect(25, 250, 5, 16);
    rect(62, 250, 5, 16);
    rect(84, 263, 5, 16);
    rect(97, 284, 5, 16);
    rect(113, 296, 5, 16);    
    rect(124, 324, 5, 16);    
    rect(98, 324, 5, 16);      
    rect(66, 324, 5, 16);    
    rect(32, 324, 5, 16);
    
    rect(25, 189, 5, 16);
    rect(61, 189, 5, 16);
    rect(82, 177, 5, 16);
    rect(96, 157, 5, 16);
    rect(109, 146, 5, 16);
    rect(125, 138, 5, 16);

    arc(27, 248, 20, 39, 74, 100);
    arc(64, 248, 20, 39, 74, 100);
    arc(86, 261, 20, 39, 74, 100);
    arc(99, 282, 20, 39, 74, 100);
    arc(115, 294, 20, 39, 74, 100);
    arc(126, 322, 20, 39, 74, 100);
    arc(100, 322, 20, 39, 74, 100);
    arc(68, 322, 20, 39, 74, 100);
    arc(34, 322, 20, 39, 74, 100);
    
    arc(127, 136, 20, 39, 74, 100);
    arc(111, 144, 20, 39, 74, 100);
    arc(98, 155, 20, 39, 74, 100);
    arc(84, 175, 20, 39, 74, 100);
    arc(63, 187, 20, 39, 74, 100);
    arc(27, 187, 20, 39, 74, 100);
    arc(7, 188, 20, 39, 74, 100);
    
    beginShape();
    curveVertex(29, 252);
    curveVertex(9, 267);  
    curveVertex(6, 264);  
    curveVertex(8, 248);
    curveVertex(25, 246);    
    curveVertex(73, 246);       
    curveVertex(82, 250);       
    curveVertex(93, 269);    
    curveVertex(105, 285);    
    curveVertex(128, 301);   
    curveVertex(132, 307);
    curveVertex(130, 324);
    curveVertex(114, 326);    
    curveVertex(87, 326);   
    curveVertex(19, 326);      
    curveVertex(11, 333);     
    curveVertex(12, 343);
    curveVertex(5, 338);
    curveVertex(10, 321);
    curveVertex(46, 320);
    curveVertex(118, 320);
    curveVertex(126, 312);
    curveVertex(124, 306);
    curveVertex(118, 302);
    curveVertex(100, 288);
    curveVertex(81, 259);
    curveVertex(73, 252);
    curveVertex(41, 251); 
    curveVertex(28, 251);    
    curveVertex(13, 252); 
    curveVertex(10, 266);
    curveVertex(15, 312);    
    endShape();

    beginShape();
    curveVertex(6, 252);
    curveVertex(10, 206);  
    curveVertex(10, 193); 
    curveVertex(18, 189);     
    curveVertex(65, 190);
    curveVertex(82, 188);
    curveVertex(87, 175);
    curveVertex(99, 157);
    curveVertex(117, 145);
    curveVertex(126, 141);    
    curveVertex(130, 134);
    curveVertex(130, 88);
    curveVertex(128, 84);
    curveVertex(125, 85);
    curveVertex(125, 89);
    curveVertex(125, 129);
    curveVertex(120, 137);
    curveVertex(94, 154);
    curveVertex(80, 177);
    curveVertex(70, 185);
    curveVertex(20, 185);    
    curveVertex(6, 188);
    curveVertex(5, 207);    
    curveVertex(3, 246);    
    endShape();
    
    pushMatrix();
    translate(15, 0);
    
    rect(221, 269, 5, 16);
    rect(233, 248, 5, 16);    
    rect(235, 197, 5, 16);     
    rect(228, 173, 5, 16);
    rect(214, 154, 5, 16);
    rect(222, 109, 5, 16);
    rect(246, 109, 5, 16);
    rect(273, 109, 5, 16);

    arc(223, 267, 20, 39, 74, 100);
    arc(235, 245, 20, 39, 74, 100);
    arc(237, 195, 20, 39, 74, 100);
    arc(230, 171, 20, 39, 74, 100);
    arc(216, 152, 20, 39, 74, 100);
    arc(224, 107, 20, 39, 74, 100);
    arc(248, 107, 20, 39, 74, 100);
    arc(275, 107, 20, 39, 74, 100);

    beginShape();
    curveVertex(209, 527);
    curveVertex(217, 335);
    curveVertex(218, 290);
    curveVertex(228, 268);
    curveVertex(241, 242);
    curveVertex(244, 210);
    curveVertex(236, 180);
    curveVertex(227, 161);
    curveVertex(217, 149);
    curveVertex(217, 116);    
    curveVertex(226, 111);
    curveVertex(252, 110);
    curveVertex(290, 112);    
    curveVertex(295, 126);
    curveVertex(300, 124);
    curveVertex(296, 107);
    curveVertex(271, 105);
    curveVertex(224, 106);
    curveVertex(212, 111);
    curveVertex(211, 130);    
    curveVertex(211, 147);
    curveVertex(213, 155);
    curveVertex(226, 169);
    curveVertex(239, 211);     
    curveVertex(235, 243);   
    curveVertex(222, 267);    
    curveVertex(214, 284);    
    curveVertex(213, 319);     
    curveVertex(213, 338);    
    curveVertex(214, 493);    
    endShape();
    
    popMatrix();
    
    
    }
    
    //right light bulb generators
    {

    pushMatrix();
    translate(-34, -23);
    scale(1.1);

    strokeWeight(2);
    stroke(89, 89, 89);
    fill(173, 173, 173);
    beginShape();
    curveVertex(287, 256);
    curveVertex(312, 254);
    curveVertex(309, 255);     
    curveVertex(301, 252);       
    curveVertex(301, 237);    
    curveVertex(311, 236);    
    curveVertex(320, 236);    
    curveVertex(320, 248);    
    curveVertex(314, 218);    
    endShape();        

    fill(156, 156, 156);
    beginShape();
    curveVertex(287, 256);
    curveVertex(319, 248);
    curveVertex(309, 248);     
    curveVertex(302, 245);       
    curveVertex(302, 237);    
    curveVertex(311, 236);    
    curveVertex(320, 236);    
    curveVertex(320, 248);    
    curveVertex(314, 218);    
    endShape();   

    stroke(240, 222, 132);
    fill(255, 247, 207);
    beginShape();
    curveVertex(304, 200);
    curveVertex(319, 189);   
    curveVertex(318, 139);    
    curveVertex(305, 137);    
    curveVertex(302, 167);     
    curveVertex(304, 238);
    curveVertex(318, 230);    
    curveVertex(291, 218);    
    endShape();

    stroke(255);
    arc(311, 156, 5, 29, -302, 75);

    stroke(240, 222, 132);
    fill(255, 247, 207);
    beginShape();
    curveVertex(304, 200);
    curveVertex(319, 239);   
    curveVertex(318, 162);    
    curveVertex(304, 157);    
    curveVertex(302, 193);     
    curveVertex(304, 238);
    curveVertex(318, 230);    
    curveVertex(291, 218);    
    endShape();

    stroke(255);
    arc(311, 177, 5, 29, -302, 75);
    
    stroke(240, 222, 132);
    fill(255, 247, 207);
    beginShape();
    curveVertex(304, 200);
    curveVertex(319, 239);   
    curveVertex(318, 182);    
    curveVertex(304, 179);    
    curveVertex(302, 210);     
    curveVertex(304, 238);
    curveVertex(318, 238);    
    curveVertex(291, 218);    
    endShape();
    
    stroke(255);
    arc(311, 207, 5, 29, -302, 75);
    arc(311, 235, 7, 29, -186, 5);    
    
    popMatrix();
    
    }

    //control table
    {
    
    lowerTask(0, -37, 1.1);
    
    stroke(0, 0, 0);
    fill(173, 173, 173);
    beginShape();
    curveVertex(-44, 347);
    curveVertex(3, 331);
    curveVertex(14, 338);  
    curveVertex(15, 351);      
    curveVertex(16, 378);    
    curveVertex(18, 384); 
    curveVertex(30, 384);     
    curveVertex(72, 384);       
    curveVertex(94, 384);    
    vertex(101, 386);
    vertex(102, 390);    
    curveVertex(102, 397);        
    curveVertex(93, 398);   
    curveVertex(12, 398);       
    curveVertex(3, 397);
    curveVertex(3, 391);
    curveVertex(3, 331);        
    curveVertex(7, 375);    
    endShape();          
    
    noStroke();
    fill(143, 143, 143);
    beginShape();
    curveVertex(-44, 347);
    curveVertex(3, 331);
    curveVertex(9, 338);  
    curveVertex(9, 351);      
    curveVertex(10, 378);    
    curveVertex(11, 389); 
    curveVertex(30, 390);     
    curveVertex(72, 390);       
    curveVertex(94, 390);    
    vertex(101, 390);
    vertex(101, 390);    
    curveVertex(101, 395);        
    curveVertex(93, 397);   
    curveVertex(12, 397);       
    curveVertex(4, 397);
    curveVertex(4, 391);
    curveVertex(4, 331);        
    curveVertex(7, 375);    
    endShape();        
    
    fill(0, 0, 0);
    quad(11, 337, 11, 340, 15, 350, 14, 343);
    quad(11, 343, 11, 346, 15, 354, 14, 348);    
    quad(11, 349, 11, 352, 15, 358, 14, 353);    
    quad(11, 357, 11, 367, 14, 368, 14, 359);       
    quad(11, 374, 11, 378, 14, 379, 14, 374);           
    
    rect(91, 385, 2, 1);
    rect(81, 385, 4, 1);
    rect(75, 385, 1, 1);
    rect(71, 385, 2, 1);
    rect(58, 385, 9, 1);
    rect(44, 385, 9, 1);
    rect(39, 385, 2, 1);       
    rect(34, 385, 2, 1);    
    rect(29, 385, 2, 1);
    
    }
    
    popMatrix();
    
};

var O2 = function(x, y, s) {
    /** Author:  ПΣЩПIПJΛ @n3wninja **/
    pushMatrix();
    translate(x, y);
    scale(s);

    // Code {
    fill(110, 122, 110);
    beginShape();
    vertex(300, 250);
    vertex(300, 350);
    vertex(0, 350);
    vertex(0, 200);
    vertex(100, 50);
    vertex(100, 0);
    vertex(300, 0);
    vertex(300, 50);
    endShape();
    
    noStroke();
    fill(90, 97, 90);
    rect (100, 0, 200, 50);
    fill(110, 122, 110);
    quad(150, 0, 250, 0, 275, 50, 125, 50);
    
    noFill();
    //outline
    beginShape();
    vertex(300, 250);
    vertex(300, 350);
    vertex(0, 350);
    vertex(0, 200);
    vertex(100, 50);
    vertex(100, 0);
    vertex(300, 0);
    vertex(300, 50);
    endShape();
    
    noFill();
    strokeWeight(10);
    stroke(25);
    beginShape();
    vertex(300, 250);
    vertex(300, 350);
    vertex(0, 350);
    vertex(0, 200);
    vertex(100, 50);
    vertex(100, 0);
    vertex(300, 0);
    vertex(300, 50);
    endShape();
    
    noFill();
    strokeWeight(4);
    stroke(50);
    beginShape();
    vertex(300, 250);
    vertex(300, 350);
    vertex(0, 350);
    vertex(0, 200);
    vertex(100, 50);
    vertex(100, 0);
    vertex(300, 0);
    vertex(300, 50);
    endShape();
    
    
    strokeWeight(3);
    stroke(0, 20);
    for (var j = 60; j < 228; j += 6) {
        line (155 - j/1.5, j, 299, j);
    }
    for (var i = 228; i < 345; i += 6) {
        line (8, i, 299, i);
    }
    
    stroke(0, 0, 0);
    fill(122, 130, 122);
    beginShape();
    vertex(76, 175);
    vertex(125, 175);
    vertex(145, 140);
    vertex(300, 140);
    vertex(300, 100);
    vertex(86, 100);
    endShape(CLOSE);
    
    beginShape();
    vertex(40, 225);
    vertex(90, 225);
    vertex(50, 300);
    vertex(285, 300);
    vertex(285, 250);
    vertex(295, 250);
    vertex(295, 345);
    vertex(6, 345);
    vertex(6, 276);
    endShape(CLOSE);
    
    /*
    strokeWeight(1);
    stroke(0);
    fill(150);
    rect (296, 50, 50, 75);
    stroke(125);
    strokeWeight(2);
    rect (316, 55, 20, 65);
    rect (324, 70, 5, 35, 3);
    */
    
    noStroke();
    rect (318, 76, 10, 12);
    
    fill (100);
    rect(106, 50, 190, 37);
    
    fill(125);
    beginShape();
    vertex(115, 52);
    vertex(150, 52);
    vertex(152, 65);
    vertex(153, 52);
    vertex(290, 52);
    vertex(290, 80);
    vertex(115, 80);
    endShape();
    arc(116, 66, 15, 27, -270, -90);
    
    fill(75);
    rect(106, 87, 190, 45);
    fill(63, 92, 71);
    rect(136, 93, 150, 30);
    fill(65, 107, 77);
    rect(146, 98, 50, 25, 20, 20, 0, 0);
    rect(224, 98, 60, 25, 20, 20, 0, 0);
    fill(81, 125, 94);
    rect(165, 112, 10, 5, 20);
    rect(157, 105, 5, 3, 20);
    rect(256, 101, 10, 5, 20);
    rect(255, 101, 5, 8, 20);
    rect(270, 111, 5, 5, 20);
    rect(256, 117, 5, 2, 20);
    
    fill(112, 112, 112);
    arc (215, 120, 75, 30, -360, -180);
    rect (177, 80, 75, 40);
    fill(140, 140, 140);
    arc (215, 120, 65, 30, -360, -180);
    rect (182, 80, 65, 40);
    fill(74, 130, 171);
    rect(178, 40, 75, 40);
    fill(94, 161, 209);
    rect(180, 40, 70, 35);
    fill(63, 121, 163);
    ellipse(215, 80, 75, 30);
    fill(80, 149, 201);
    ellipse(215, 80, 70, 25);
    fill(93, 118, 135);
    ellipse(215, 80, 45, 15);
    fill(46, 124, 179);
    ellipse(215, 40, 75, 30);
    fill(47, 141, 204);
    ellipse(215, 40, 70, 25);
    
    fill(3, 84, 35);
    pushMatrix();
    translate(210, 72);
    rotate(49);
    noStroke();
    beginShape();
    vertex(0, 0);
    vertex(-5, -5);
    vertex(-2, -7);
    vertex(-2, -10);
    vertex(0, -12);
    vertex(1, -15);
    vertex(0, -20);
    vertex(2, -22);
    vertex(3, -24);
    vertex(4, -30);
    vertex(10, -32);
    vertex(8, -28);
    vertex(9, -25);
    vertex(12, -22);
    vertex(11, -20);
    vertex(15, -15);
    vertex(13, -10);
    vertex(16, -5);
    vertex(10, 0);
    vertex(5, 5);
    vertex(0, 3);
    endShape(CLOSE);
    popMatrix();
    
    fill(5, 102, 44);
    pushMatrix();
    translate(210, 76);
    rotate(-80);
    noStroke();
    beginShape();
    vertex(0, 0);
    vertex(-5, -5);
    vertex(-2, -7);
    vertex(-2, -10);
    vertex(0, -12);
    vertex(1, -15);
    vertex(0, -20);
    vertex(2, -22);
    vertex(3, -24);
    vertex(4, -30);
    vertex(10, -32);
    vertex(8, -28);
    vertex(9, -25);
    vertex(12, -22);
    vertex(11, -20);
    vertex(15, -15);
    vertex(13, -10);
    vertex(16, -5);
    vertex(10, 0);
    vertex(5, 5);
    vertex(0, 3);
    endShape(CLOSE);
    popMatrix();
    
    fill(3, 102, 43);
    pushMatrix();
    translate(210, 76);
    rotate(10);
    noStroke();
    beginShape();
    vertex(0, 0);
    vertex(-5, -5);
    vertex(-2, -7);
    vertex(-2, -10);
    vertex(0, -12);
    vertex(1, -15);
    vertex(0, -20);
    vertex(2, -22);
    vertex(3, -24);
    vertex(4, -30);
    vertex(10, -32);
    vertex(8, -28);
    vertex(9, -25);
    vertex(12, -22);
    vertex(11, -20);
    vertex(15, -15);
    vertex(13, -10);
    vertex(16, -5);
    vertex(10, 0);
    vertex(5, 5);
    vertex(0, 3);
    endShape(CLOSE);
    popMatrix();
    
    fill(4, 112, 47);
    pushMatrix();
    translate(210, 78);
    rotate(-50);
    noStroke();
    beginShape();
    vertex(0, 0);
    vertex(-5, -5);
    vertex(-2, -7);
    vertex(-2, -10);
    vertex(0, -12);
    vertex(1, -15);
    vertex(0, -20);
    vertex(2, -22);
    vertex(3, -24);
    vertex(4, -30);
    vertex(10, -32);
    vertex(8, -28);
    vertex(9, -25);
    vertex(12, -22);
    vertex(11, -20);
    vertex(15, -15);
    vertex(13, -10);
    vertex(16, -5);
    vertex(10, 0);
    vertex(5, 5);
    vertex(0, 3);
    endShape(CLOSE);
    popMatrix();
    
    strokeWeight(1);
    stroke(54, 54, 54);
    fill(115);
    beginShape();
    vertex(260, 50);
    vertex(260, 65);
    vertex(268, 75);
    vertex(280, 75);
    vertex(288, 70);
    vertex(288, 45);
    endShape();
    
    fill(100);
    noStroke();
    beginShape();
    vertex(287, 50);
    vertex(283, 65);
    vertex(280, 75);
    vertex(280, 75);
    vertex(288, 70);
    vertex(288, 45);
    endShape();
    
    stroke(54, 54, 54);
    fill(115);
    
    arc (274, 53, 29, 15, -360, -299);
    arc (274, 60, 29, 15, -261, -180);
    
    ellipse(274, 47, 29, 15);
    
    fill(50);
    ellipse(274, 47, 25, 9);
    
    //Oxegen controller {
    stroke(100);
    fill(161, 161, 161);
    rect (210, 105, 16, 20);
    
    strokeWeight(3.5);
    point(213, 110);
    point(218, 110);
    point(223, 110);
    point(213, 115);
    point(218, 115);
    point(223, 115);
    point(213, 120);
    point(218, 120);
    point(223, 120);
    //}
    
    //wall {
    stroke(0, 0, 0);
    fill(125);
    strokeWeight(3);
    quad (105, 55, 105, 130, 7, 275, 7, 200);
    quad (105, 55, 105, 130, 75, 175, 75, 100);
    quad (75, 100, 75, 175, 42, 224, 42, 148);
    
    strokeWeight(1);
    noFill();
    quad (42, 190, 42, 148, 25, 176, 26, 215);
    quad (7, 240, 5, 204, 25, 174, 26, 215);
    quad (42, 190, 42, 224, 25, 248, 26, 215);
    quad (7, 240, 7, 273, 25, 249, 26, 215);
    
    fill(10, 125, 27);
    pushMatrix();
    translate(83, -120);
    stroke(50);
    arc (16, 212, 13, 15, -450, -270);
    arc (17, 212, 10, 15, -270, -90);
    
    line(17, 212, 12, 212);
    line(17, 212, 17, 206);
    line(17, 212, 22, 212);
    line(17, 212, 17, 218);
    
    line(17, 212, 13, 208);
    line(17, 212, 21, 208);
    line(17, 212, 13, 216);
    line(17, 212, 21, 216);
    popMatrix();
    
    pushMatrix();
    translate(70, -105);
    stroke(50);
    arc (16, 212, 13, 15, -450, -270);
    arc (17, 212, 10, 15, -270, -90);
    
    line(17, 212, 12, 212);
    line(17, 212, 17, 206);
    line(17, 212, 22, 212);
    line(17, 212, 17, 218);
    
    line(17, 212, 13, 208);
    line(17, 212, 21, 208);
    line(17, 212, 13, 216);
    line(17, 212, 21, 216);
    popMatrix();
    
    pushMatrix();
    translate(0, -2);
    stroke(50);
    arc (16, 212, 13, 15, -450, -270);
    arc (17, 212, 10, 15, -270, -90);
    
    line(17, 212, 12, 212);
    line(17, 212, 17, 206);
    line(17, 212, 22, 212);
    line(17, 212, 17, 218);
    
    line(17, 212, 13, 208);
    line(17, 212, 21, 208);
    line(17, 212, 13, 216);
    line(17, 212, 21, 216);
    popMatrix();
    
    pushMatrix();
    translate(2, 31);
    stroke(50);
    arc (16, 212, 13, 15, -450, -270);
    arc (17, 212, 10, 15, -270, -90);
    
    line(17, 212, 12, 212);
    line(17, 212, 17, 206);
    line(17, 212, 22, 212);
    line(17, 212, 17, 218);
    
    line(17, 212, 13, 208);
    line(17, 212, 21, 208);
    line(17, 212, 13, 216);
    line(17, 212, 21, 216);
    popMatrix();
    
    pushMatrix();
    translate(18, 9);
    stroke(50);
    arc (16, 212, 13, 15, -450, -270);
    arc (17, 212, 10, 15, -270, -90);
    
    line(17, 212, 12, 212);
    line(17, 212, 17, 206);
    line(17, 212, 22, 212);
    line(17, 212, 17, 218);
    
    line(17, 212, 13, 208);
    line(17, 212, 21, 208);
    line(17, 212, 13, 216);
    line(17, 212, 21, 216);
    popMatrix();
    
    pushMatrix();
    translate(17, -23);
    stroke(50);
    arc (16, 212, 13, 15, -450, -270);
    arc (17, 212, 10, 15, -270, -90);
    
    line(17, 212, 12, 212);
    line(17, 212, 17, 206);
    line(17, 212, 22, 212);
    line(17, 212, 17, 218);
    
    line(17, 212, 13, 208);
    line(17, 212, 21, 208);
    line(17, 212, 13, 216);
    line(17, 212, 21, 216);
    popMatrix();
    
    stroke(0, 55);
    strokeWeight(1.5);
    line(75, 136, 107, 99);
    
    strokeWeight(1);
    //}
    
    //pipe (for cleaning filter task) {
    
    fill(100);
    
    stroke(20);
    beginShape();
    vertex(95, 130);
    vertex(107, 110);
    vertex(130, 110);
    vertex(130, 135);
    vertex(115, 160);
    bezierVertex(102, 168, 84, 165, 80, 160);
    bezierVertex(76, 155, 74, 128, 95, 130);
    endShape();
    arc(95, 140, 3, 15, -180, -90);
    
    noStroke();
    fill(125);
    beginShape();
    vertex(95, 160);
    bezierVertex(76, 163, 82, 146, 86, 141);
    bezierVertex(89, 154, 105, 136, 105, 130);
    bezierVertex(131, 143, 114, 152, 113, 158);
    endShape();
    
    stroke(50);
    fill(115);
    beginShape();
    vertex(108, 131);
    vertex(118, 117);
    vertex(127, 117);
    vertex(131, 133);
    vertex(120, 148);
    bezierVertex(120, 135, 117, 135, 108, 131);
    endShape();
    
    stroke(75);
    line(126, 118, 117, 131);
    line(108, 131, 117, 131);
    line(120, 141, 117, 131);
    
    stroke(0);
    line(123, 141, 121, 131);
    line(127, 139, 124, 125);
    line(131, 133, 128, 120);
    
    //}
    
    // empty chute (lever) {
    
    stroke(50);
    quad (51, 170, 69, 150, 71, 161, 53, 180);
    strokeWeight(2);
    line(58, 167, 55, 157);
    line(64, 163, 61, 151);
    strokeWeight(5);
    line(52, 155, 64, 145);
    stroke(100);
    point(52, 155);
    
    //}
    
    // green grossness (under pipes) {
    
    noStroke();
    fill(75);
    quad (38, 231, 80, 230, 41, 300, 6, 277);
    triangle(6, 277, 26, 277, 6, 300);
    rect(6, 310, 289, 36);
    fill(100);
    rect(6, 315, 70, 31);
    rect(80, 315, 85, 31);
    rect(170, 315, 60, 31);
    rect(235, 315, 45, 31);
    
    quad (40, 236, 70, 235, 47, 275, 15, 275);
    quad (13, 280, 46, 280, 33, 300, 7, 297);
    
    fill(60);
    rect(246, 315, 45, 31);
    
    fill(63, 92, 71);
    rect(6, 320, 70, 27);
    rect(80, 320, 85, 27);
    rect(170, 320, 60, 27);
    rect(235, 320, 45, 27);
    
    quad (45, 241, 69, 240, 47, 275, 20, 275);
    quad (12, 283, 43, 283, 33, 300, 7, 297);
    
    fill(65, 107, 77);
    rect(6, 325, 70, 22, 10, 5, 0, 0);
    rect(80, 330, 85, 17, 0, 10, 0, 0);
    rect(170, 325, 60, 22, 10, 5, 0, 0);
    rect(235, 328, 45, 19, 0, 10, 0, 0);
    
    quad (45, 245, 63, 245, 47, 275, 26, 275);
    
    fill(81, 125, 94);
    rect(45, 250, 5, 5, 10);
    rect(45, 253, 10, 5, 10);
    rect(40, 264, 5, 2, 10);
    rect(42, 263, 4, 4, 10);
    
    rect(53, 339, 10, 5, 10, 5, 10, 0);
    rect(67, 329, 5, 3, 10, 5, 10, 0);
    rect(53, 333, 2, 3, 10, 5, 10, 0);
    
    rect(101, 329, 8, 10, 10, 2, 10, 10);
    rect(88, 340, 2, 3, 10, 2, 10, 10);
    
    rect(178, 332, 8, 5, 10, 2, 10, 10);
    rect(184, 335, 8, 2, 0, 10, 10, 10);
    rect(208, 331, 8, 8, 5, 2, 10, 10);
    rect(194, 339, 4, 3, 10, 2, 10, 10);
    
    rect(237, 332, 3, 4, 10, 2, 10, 10);
    rect(239, 332, 2, 7, 10, 2, 10, 10);
    
    //}
    
    //pipes {
    pushMatrix();
    translate(0, 0);
    stroke(0, 0, 0);
    strokeWeight(5);
    fill(100);
    rect(6, 285, 40, 60, 15, 15, 0, 0);
    noStroke();
    fill(125);
    rect(12, 285, 34, 60, 15, 15, 0, 0);
    stroke(50);
    strokeWeight(1);
    arc(35, 318, 20, 5, -103, 3);
    
    stroke(75);
    fill(100);
    ellipse (27, 300, 30, 25);
    ellipse (27, 299, 29, 22);
    fill(115);
    ellipse (27, 298, 23, 18);
    
    fill(100);
    ellipse (27, 331, 30, 25);
    ellipse (27, 330, 29, 22);
    fill(115);
    ellipse (27, 329, 23, 18);
    
    stroke(25);
    line(19, 325, 35, 325);
    line(17, 328, 37, 328);
    line(19, 332, 35, 332);
    
    line(19, 294, 35, 294);
    line(17, 298, 37, 298);
    line(19, 302, 35, 302);
    
    popMatrix();
    
    pushMatrix();
    translate(115, 0);
    stroke(0, 0, 0);
    strokeWeight(5);
    fill(100);
    rect(6, 285, 40, 60, 15, 15, 0, 0);
    noStroke();
    fill(125);
    rect(12, 285, 34, 60, 15, 15, 0, 0);
    stroke(50);
    strokeWeight(1);
    arc(35, 318, 20, 5, -103, 3);
    
    stroke(75);
    fill(100);
    ellipse (27, 300, 30, 25);
    ellipse (27, 299, 29, 22);
    fill(115);
    ellipse (27, 298, 23, 18);
    
    fill(100);
    ellipse (27, 331, 30, 25);
    ellipse (27, 330, 29, 22);
    fill(115);
    ellipse (27, 329, 23, 18);
    
    stroke(25);
    line(19, 325, 35, 325);
    line(17, 328, 37, 328);
    line(19, 332, 35, 332);
    
    line(19, 294, 35, 294);
    line(17, 298, 37, 298);
    line(19, 302, 35, 302);
    popMatrix();
    
    pushMatrix();
    translate(238, 0);
    stroke(0, 0, 0);
    strokeWeight(5);
    fill(100);
    rect(6, 285, 40, 60, 15, 15, 0, 0);
    noStroke();
    fill(125);
    rect(12, 285, 34, 60, 15, 15, 0, 0);
    stroke(50);
    strokeWeight(1);
    arc(35, 318, 20, 5, -103, 3);
    
    stroke(75);
    fill(100);
    ellipse (27, 300, 30, 25);
    ellipse (27, 299, 29, 22);
    fill(115);
    ellipse (27, 298, 23, 18);
    
    fill(100);
    ellipse (27, 331, 30, 25);
    ellipse (27, 330, 29, 22);
    fill(115);
    ellipse (27, 329, 23, 18);
    
    stroke(25);
    line(19, 325, 35, 325);
    line(17, 328, 37, 328);
    line(19, 332, 35, 332);
    
    line(19, 294, 35, 294);
    line(17, 298, 37, 298);
    line(19, 302, 35, 302);
    popMatrix();
    
    //}
    
    //}
    
    popMatrix();
};

var caffloor = function(x, y, s) {
    /** Author: Daniel T & Prisha **/
    var msk = createGraphics(width,height, P2D); // change #1 - moved inside
    msk.background(0);
    msk.fill(255);
    // outline of shape
    msk.pushMatrix();
    msk.translate(10,-43);
    msk.scale(1);
        msk.fill(255);
        msk.stroke(0);
        msk.strokeWeight(1);
        msk.beginShape();
            msk.vertex(35, 46);
            msk.vertex(169, 45);
            msk.vertex(229, 105);
            msk.vertex(229, 138);
            msk.vertex(230, 139);
            msk.vertex(230, 140);
            msk.vertex(232, 141);
            msk.vertex(232, 162);
            msk.vertex(230, 162);
            msk.vertex(230, 211);
            msk.vertex(176, 266);
            msk.vertex(48, 266);
            msk.vertex(-5, 214);
            msk.vertex(-5, 163);
            msk.vertex(-8, 163);
            msk.vertex(-8, 141);
            msk.vertex(-6, 141);
            msk.vertex(-6, 139);
            msk.vertex(-5, 138);
            msk.vertex(-5, 87);
        msk.endShape(CLOSE);
    msk.popMatrix();
    msk = msk.get(); //change #2 - remember that get() returns an image

    //And do the same thing for the texture...
    //change #3 woops! Forgot to tell you that you have to create another image, sorry!!
    //So you're basically creating another image whose mask will be msk
    var img = createGraphics(width, height, P2D); //lots of change over here
    img.noStroke();
    img.fill(224, 217, 208);
    img.rect(0,0,300,300);// main floor color
    
    for(var i = -10; i < 200; i += 50){
        for(var j = 0; j < 200; j += 50){
            img.strokeWeight(1);
            img.stroke(201, 192, 181);
            img.line(i+10,j+80,i+90,j);
            img.line(i+90,j+80,i+10,j);
        }
    }// lines
    
    for(var i = -75; i < 250; i += 50){
        for(var j = -75; j < 300; j += 50){
            img.pushMatrix();
            img.translate(i,j);
            img.scale(0.8);
                img.noStroke();
                img.fill(201, 192, 181);
                img.quad(20,0,0,20,20,40,40,20);
            img.popMatrix();
        }
    }// big squares 1
    for(var i = -100; i < 250; i += 50){
        for(var j = -50; j < 300; j += 50){
            img.pushMatrix();
            img.translate(i,j);
            img.scale(0.8);
                img.noStroke();
                img.fill(201, 192, 181);
                img.quad(20,0,0,20,20,40,40,20);
            img.popMatrix();
        }
    }// big squares 2
    for(var i = -94; i < 250; i += 50){
        for(var j = -70; j < 300; j += 50){
            img.pushMatrix();
            img.translate(i,j);
            img.scale(0.5);
                img.noStroke();
                img.fill(201, 192, 181);
                img.quad(20,0,0,20,20,40,40,20);
            img.popMatrix();
        }
    }// little squares 1
    for(var i = -119; i < 250; i += 50){
        for(var j = -94; j < 300; j += 50){
            img.pushMatrix();
            img.translate(i,j);
            img.scale(0.5);
                img.noStroke();
                img.fill(201, 192, 181);
                img.quad(20,0,0,20,20,40,40,20);
            img.popMatrix();
        }
    }// little squares 2
    img = img.get(); //change - remember to capture the image
    img.mask(msk); //mask it
    
    //Then draw the image
    pushMatrix();
        translate(x,y);
        scale(s);
        image(img, -125, -110); //change-obviously we want to draw the img according to x,y and s
    popMatrix();
    
};
var drawTable = function(x, y, s) {
    /**Author: |-VEXCESS-|**/
    pushMatrix();
        translate(x+2, y+9);
        scale(s/100);
        translate(-250, -240);
        
        noStroke();
        fill(0, 0, 0, 75);
        ellipse(250, 241, 247, 155);
        
        noFill();
        strokeCap(SQUARE);
        stroke(0, 0, 0, 75);
        strokeWeight(27);
        arc(278, 239, 296, 176, 190, 250);
        arc(131, 237, 469, 202, -51, -9);
        strokeWeight(32);
        arc(106, 243, 508, 223, -1, 47);
        arc(298, 247, 328, 179, 118, 183);
        
        stroke(0, 0, 0);
        strokeWeight(30);
        arc(278, 232, 296, 176, 189, 251);
        arc(131, 230, 469, 202, -52, -8);
        strokeWeight(26);
        arc(109, 238, 508, 223, -2, 48);
        arc(295, 241, 328, 179, 117, 184);
        
        stroke(65, 120, 160);
        strokeWeight(14);
        arc(278, 232, 296, 176, 190, 250);
        arc(131, 230, 469, 202, -51, -9);
        strokeWeight(14);
        arc(109, 238, 508, 223, -1, 47);
        arc(295, 241, 328, 179, 118, 183);
        
        strokeWeight(4.6);
        stroke(0, 0, 0);
        fill(0, 0, 0);
        ellipse(247, 226, 195, 149);
        
        fill(65, 120, 160);
        ellipse(247, 222, 195, 139);
    popMatrix();
};
var computer = function(x, y, s) {
    /**Author: Wyatt-Matthews(#RavenclawFTW) Edited by The Coding Legend**/
    pushMatrix();
    translate(x, y);
    scale(s);
        strokeCap(PROJECT);
        strokeWeight(5);
        stroke(0);
        fill(161, 180, 196);
        quad(-7, -40, 44, -44, 54, 6, 2, 9);
        quad(38, 37, 89, 33, 54, 6, 1, 9);
        stroke(107, 130, 123);
        fill(79, 255, 79);
        quad(3, -32, 37, -34, 43, -2, 9, 0);
        noStroke();
        fill(184, 255, 171);
        ellipse(12, -25, 4, 4);
        ellipse(18, -26, 4, 4);
        ellipse(24, -26, 4, 4);
        ellipse(30, -27, 4, 4);
        ellipse(13, -19, 4, 4);
        ellipse(19, -20, 4, 4);
        ellipse(25, -20, 4, 4);
        ellipse(31, -21, 4, 4);
        ellipse(14, -13, 4, 4);
        ellipse(20, -14, 4, 4);
        ellipse(26, -14, 4, 4);
        ellipse(33, -15, 4, 4);
        ellipse(15, -7, 4, 4);
        ellipse(21, -8, 4, 4);
        ellipse(28, -8, 4, 4);
        ellipse(35, -9, 4, 4);
        stroke(107, 130, 123);
        strokeCap(ROUND);
        strokeWeight(5);
        line(80, 29, 40, 32);
        line(10, 12, 40, 32);
        stroke(93, 112, 106);
        line(61, 23, 50, 24);
        point(26, 15);
        point(33, 15);
        point(41, 14);
        point(50, 14);
        point(34, 22);
        point(40, 20);
        point(47, 19);
        point(55, 16);
        point(62, 19);
        noFill();
        stroke(0);
        strokeWeight(5);
        quad(-7, -40, 44, -44, 54, 6, 2, 9);
        quad(38, 37, 89, 33, 54, 6, 1, 9);
    popMatrix();
};
var emergencyButton = function(x, y, s) {
    /**Author: The Coding Legend**/
    pushMatrix();
    translate(x, y);
    scale(s);
    strokeWeight(1);
    fill(255, 213, 0);
    rect(190, 177, 60, 82);
    fill(150, 150, 150);
    rect(200, 200, 40, 50);
    line(201, 242, 239, 242);
    fill(255, 143, 143);
    ellipse(220, 223, 25, 25);
    fill(255, 66, 66);
    ellipse(220, 220, 25, 25);
    fill(181, 181, 181);
    rect(200, 187, 40, 13);
    fill(255, 225, 0);
    ellipse(210, 194, 8, 8);
    ellipse(228, 194, 8, 8);
    strokeWeight(4);
    line(192, 195, 198, 195);
    translate(0, 12);
    line(192, 195, 199, 195);
    translate(0, 12);
    line(192, 195, 199, 195);
    translate(0, 12);
    line(192, 195, 199, 195);
    translate(0, 12);
    line(192, 195, 199, 195);
    line(242, 195, 249, 195);
    translate(0, -12);
    line(242, 195, 249, 195);
    translate(0, -12);
    line(242, 195, 249, 195);
    translate(0, -12);
    line(242, 195, 249, 195);
    translate(0, -12);
    line(242, 195, 248, 195);
    line(199, 187, 192, 180);
    line(241, 187, 249, 180);
    line(199, 251, 192, 258);
    line(241, 251, 248, 258);
    translate(2, 0);
    line(235, 185, 235, 179);
    translate(-11, 0);
    line(235, 185, 235, 179);
    translate(-11, 0);
    line(235, 185, 235, 179);
    translate(-11, 0);
    line(235, 185, 235, 179);
    translate(33, 73);
    line(235, 185, 235, 179);
    translate(-11, 0);
    line(235, 185, 235, 179);
    translate(-11, 0);
    line(235, 185, 235, 179);
    translate(-11, 0);
    line(235, 185, 235, 179);
    popMatrix();
};
var cafeteria = function(x, y, s) {
    /**Author: The Coding Legend**/
    pushMatrix();
    translate(x, y);
    scale(s);
    //Cafeteria floor
    caffloor(200, 200, 1.5);
    //Tables
    drawTable(190, 195, 30);
    drawTable(115, 275, 30);
    drawTable(115, 105, 30);
    drawTable(265, 275, 30);
    drawTable(265, 105, 30);
    //Walls at the top
    noStroke();
    fill(81, 124, 134);
    translate(0, -12);
    quad(21, 128, 21, 114, 80, 53, 80, 67);
    rect(80, 52, 200, 15);
    fill(130, 67, 86);
    translate(0, 14);
    quad(21, 125, 21, 114, 80, 53, 80, 65);
    rect(80, 53, 200, 12);
    fill(81, 124, 134);
    quad(280, 37, 280, 52, 370, 140, 370, 127);
    fill(130, 67, 86);
    quad(274, 61, 280, 52, 370, 140, 370, 155);
    fill(57, 57, 69);
    rect(87, 38, 186, 26, 3);
    fill(73, 107, 128);
    rect(95, 42, 170, 18, 2);
    stroke(90, 90, 117);
    strokeWeight(5);
    line(120, 40, 120, 60);
    translate(28, 0);
    line(125, 40, 125, 60);
    translate(28, 0);
    line(125, 40, 125, 60);
    translate(28, 0);
    line(125, 40, 125, 60);
    translate(33, 0);
    line(125, 40, 125, 60);
    translate(-117, 0);
    strokeWeight(3);
    stroke(0, 0, 0);
    line(80, 39, 80, 63);
    line(80, 65, 20, 127);
    line(280, 38, 280, 64);
    line(280, 64, 370, 155);
    line(80, 65, 280, 64);
    strokeWeight(1);
    noFill();
    quad(45, 80, 45, 90, 52, 82, 52, 72);
    fill(173, 173, 173);
    translate(162, -75);
    scale(0.7);
    quad(230, 230, 230, 250, 200, 220, 200, 200);
    fill(82, 82, 82);
    scale(0.7);
    translate(145, 150);
    quad(230, 230, 230, 250, 200, 220, 200, 200);
    translate(97, 99);
    fill(0, 0, 0);
    strokeWeight(3);
    scale(0.7);
    quad(230, 230, 230, 250, 200, 220, 200, 200);
    computer(-450, 180, 0.51);
    emergencyButton(-390, 290, 0.6);
    popMatrix();
};
function adminRoom(x, y, s){
        pushMatrix(); 
        /** Author: PagaSaur@AkulNG **/
        translate(x, y);
        scale(s);
        //Code{
        translate(-200, -228);
        strokeWeight(2);
        
        noStroke();
        fill(170, 184, 188);
        beginShape();
            vertex(-2, -9);
            vertex(-2, 504);
            vertex(38, 502);
            vertex(497 - 50, 504);
            vertex(598 - 50, 409);
            vertex(619 - 50, 386);
            vertex(569 , -9);
        endShape(CLOSE);
        //The biiig purple mat{
        stroke(45, 23, 33);
        fill(123, 80, 90);
        beginShape();
            vertex(-1, 88);
            vertex(-1, 235);
            vertex(9, 235);
            vertex(9, 502);
            vertex(497 - 50, 502);
            vertex(610 - 50, 394);
            vertex(610 - 50, 157);
            vertex(517 - 50, 157);
            vertex(517 - 50, 88);
        endShape(CLOSE);
        
            // Inner shapes of mat{
            pushMatrix();
                    translate(-42, -19);
                    scale(1.07);
                    scale(1.09, 1.06);
            pushMatrix();
            translate(-10, 0);
            beginShape();
                vertex(176, 219);
                vertex(402, 216);
                vertex(468, 274);
                vertex(470, 361);
                vertex(386, 440);
                vertex(192, 440);
                vertex(112, 360);
                vertex(111, 278);
            endShape(CLOSE);
            
            fill(78, 42, 58);
            quad(402, 217, 176, 220, 176, 226, 401,223);
            quad(176, 226, 176, 220, 112, 278, 112,283);
            quad(402, 222, 402, 218, 468, 274, 468,280);
            popMatrix();
            
            //The second one
            pushMatrix();
            strokeWeight(2.2);
            translate(21, 40);
            scale(0.89);
            fill(123, 80, 90);
            beginShape();
                vertex(176, 219);
                vertex(402, 216);
                vertex(468, 274);
                vertex(470, 361);
                vertex(386, 440);
                vertex(192, 440);
                vertex(112, 360);
                vertex(111, 278);
            endShape(CLOSE);
            
            fill(78, 42, 58);
            quad(402, 217, 176, 220, 176, 226, 401,223);
            quad(176, 226, 176, 220, 112, 278, 112,283);
            quad(402, 222, 402, 218, 468, 274, 468,280);
            popMatrix();
            popMatrix();//}
        //}
        
        //Admin Table{
            pushMatrix();
            translate(-64, -105);
            scale(1.19);
            scale(1.09, 1.16);
            noStroke();
            fill(84, 44, 64);
            rect(165, 286, 208, 103, 5);
            strokeWeight(3.3);
            stroke(0, 0, 0);
            fill(46, 75, 67);
                rect(217, 370, 101, 11);
                rect(157, 355, 225, 16);
            strokeWeight(2.7);
            fill(86, 113, 100);
                rect(156.6, 265, 225.8, 90);
                
                //The left side controller thingy of the table{
                fill(255, 254, 255);
                noStroke();
                rect(155, 277, 32, 66, 4, 2, 7, 0);
                strokeWeight(3.3);
                stroke(0);
                fill(158, 187, 175);
                strokeJoin(ROUND);
                beginShape();
                    vertex(157.5, 286);
                    vertex(157.5, 340);
                    bezierVertex(158, 340, 160, 338, 162, 338);
                    vertex(184, 338);
                    vertex(184, 280);
                    vertex(166, 280);
                    bezierVertex(164, 280, 157, 279, 157.5, 286);
                endShape();
                
                fill(44, 152, 91);
                noStroke();
                beginShape();
                    vertex(157, 339);
                    vertex(183, 340);
                    vertex(182, 315);
                    bezierVertex(195, 312, 157, 311, 158.1, 314);
                endShape();
                
                stroke(0, 0, 0);
                strokeWeight(1.4);
                line(159, 314, 182, 314);
                noFill();
                
                strokeWeight(3.3);
                stroke(0);
                beginShape();
                    vertex(157.5, 286);
                    vertex(157.5, 340);
                    bezierVertex(158, 340, 160, 338, 162, 338);
                    vertex(184, 338);
                    vertex(184, 280);
                    vertex(166, 280);
                    bezierVertex(164, 280, 157, 279, 157.5, 286);
                endShape();
                
                strokeWeight(1.2);
                stroke(147, 230, 179);
                beginShape();
                vertex(160, 322);
                vertex(159.6, 317);
                bezierVertex(166, 315, 176, 317, 181, 317);
                vertex(181.1, 322);
                endShape();
                
                strokeWeight(1.2);
                stroke(147, 230, 179);
                beginShape();
                vertex(160, 330);
                vertex(159.9, 336);
                bezierVertex(166, 334, 176, 335, 181, 335);
                vertex(181.1, 332);
                endShape();
                
                line(171, 331, 172, 321);
                line(176, 325, 166, 326);
                
                fill(147, 230, 179);
                ellipse(171, 326, 6.7, 6.8);
                
                fill(104, 131, 117);
                noStroke();
                    
                function dots(x, y, s){
                pushMatrix();
                translate(168+x, 271+y);
                scale(s);
                beginShape();
                vertex(138,291);
                bezierVertex(273,245,260,395,200,407);
                bezierVertex(36,444,131,246,153,299);
                endShape();
                popMatrix();}
                
                function dots2(x, y, s){
                    pushMatrix();
                    translate(168 + x, 271 + y);
                    scale(s);
                    beginShape();
                    vertex(148,88);
                    bezierVertex(252,77,247,201,150,197);
                    bezierVertex(124,185,120,97,148,88);
                    endShape();

                    popMatrix();
                }
                
                function spacebar(x, y, s){
                    pushMatrix();
                    translate(168 + x, 271 + y);
                    scale(s, 0.169);
                    beginShape();
                    vertex(148,105);
                    bezierVertex(170,93,157,230,145,198);
                    bezierVertex(144,181,143,118,148,105);
                    endShape();


                    popMatrix();
                }
                
                dots(0, 0, 0.040);
                dots(-6, 12, 0.040);
                dots2(-3, 19, 0.064);
                spacebar(-47, -2, 0.275);
                dots2(1, 28, 0.055);
                dots(-2, 7, 0.040);
                dots(-7, 4, 0.039);
                dots(-6, 19, 0.037);
                dots(-4, 22, 0.045);
                dots(-11, 23, 0.037);//}
                //Card swipe task{
                pushMatrix();
                strokeWeight(3.3);
                stroke(0);
                fill(157, 186, 174);
                beginShape();
                vertex(359, 341);
                vertex(359, 279);
                bezierVertex(372, 278, 388, 280, 392, 282);
                vertex(392, 298);
                bezierVertex(393, 300, 386, 302, 384, 299);
                vertex(384, 345);
                bezierVertex(376, 341, 367, 341, 359, 341);
                
                endShape();
                popMatrix();
                
                fill(108, 141, 132);
                noStroke();
                rect(378, 297, 6, 47);
                fill(25, 29, 30);
                ellipse(387, 294, 4, 6);
                triangle(387, 294,390, 301,392, 294);
                fill(5, 8, 7);
                beginShape();
                    vertex(378, 299);
                    vertex(378, 298);
                    vertex(384, 298);
                    vertex(387, 293);
                    vertex(387, 297);
                    vertex(387, 298);
                    vertex(387, 301);
                endShape();
                fill(19, 58, 43);
                rect(377, 282, 5, 14);
                fill(17, 31, 28);
                rect(378.5, 293, 3, 3);
                fill(18, 71, 49);
                rect(362.5, 301, 8, 36);
                fill(19, 58, 43);
                rect(368, 301, 3, 36);
                
                stroke(15, 31, 28);
                rect(381, 283, 0, 10);
                rect(378, 283, 0, 2);
                rect(378, 283, 2, 0);
                stroke(12, 36, 25);
                rect(363.5, 302, 0, 34);
                rect(364, 302, 4, 0);
                rect(364, 336, 6, 0);
                fill(12, 36, 25);
                rect(368, 302, 2, 4);
                stroke(10, 24, 17);
                rect(370.5, 333, 0, 3);
                
                noFill();
                stroke(66, 154, 114);
                strokeWeight(0.4);
                point(365, 310);
                
                stroke(66, 154, 114);
                strokeWeight(1.4);
                point(366, 309);
                
                stroke(66, 154, 114);
                strokeWeight(2.0);
                point(365.3, 306);
                
                strokeWeight(2);
                point(365, 328);
                
                strokeWeight(2.4);
                point(366, 332);
                
                strokeWeight(2.4);
                point(366.5, 324);
                
                strokeWeight(2.4);
                point(365.5, 323);
                
                strokeWeight(1.7);
                point(366.4, 319);
                
                strokeWeight(1.7);
                point(366.4, 316);
                
                strokeWeight(2.4);
                point(365.8, 315);
                
                strokeWeight(2.4);
                point(366.6, 314.5);
                
                stroke(86, 112, 101);
                strokeWeight(3.9);
                for(var a = 0; a < 12; a += 5){
                for(var v = 0; v < 12; v += 5){
                pushMatrix();
                translate(359.4 + a, 278.6 + v);
                scale(0.023);
                fill(86, 112, 101);
                noStroke();
                beginShape();
                vertex(194,145);
                bezierVertex(302,129,284,312,173,317);
                bezierVertex(100,314,111,146,173,145);
                endShape();
                popMatrix();
                
                }}
                
                noFill();
                strokeWeight(1.3);
                stroke(37, 46, 46);
                line(386, 294, 386, 280);
                stroke(15, 20, 19);
                strokeWeight(1.7);
                beginShape();
                vertex(360, 298);
                vertex(383, 298);
                bezierVertex(380, 298, 385, 299, 386, 294);
                endShape();
                
                pushMatrix();
                strokeWeight(3.3);
                noFill();
                stroke(0);
                beginShape();
                vertex(359, 341);
                vertex(359, 279);
                bezierVertex(372, 278, 388, 280, 392, 282);
                vertex(392, 298);
                bezierVertex(393, 300, 386, 302, 384, 299);
                vertex(384, 345);
                bezierVertex(376, 341, 367, 341, 359, 341);
                
                endShape();
                popMatrix();
                //}
                
            strokeWeight(2.7);
            stroke(20, 34, 29);
            strokeJoin(MITER);
                //The screen{
            fill(52, 178, 106);
                rect(200, 281, 140, 57);
                noStroke();
                fill(44, 152, 91);
                for(var i = 0 ; i < 135 ; i += 4.9){
                    for(var u = 0; u < 49; u += 4.8){
                    rect(202.5 + i, 284 + u, 3, 3);
                }
                }//}
                
                //The Map{
                function admin_map(x, y, color){
                pushMatrix();
                    translate(-10+ x, 19 + y);
                    scale(1.27);
                    strokeWeight(2.2);
                    stroke(color);
                    noFill();
                    
                    beginShape();
                    vertex(181, 207);
                    vertex(175 + 15, 207);
                    vertex(175 + 15, 215);
                    vertex(178, 215);
                    vertex(178, 209);
                    endShape(CLOSE);
                    rect(185, 215, 0, 11);
                    rect(177, 221, 14, 0);
                    rect(178, 217, 0, 8);
                    rect(173, 218, 5, 0);
                    rect(173, 224, 5, 0);
                    rect(174, 223, 0, 4);
                    rect(174, 215, 0, 4);
                    rect(174, 215, 0, 4);
                    rect(178, 215, -8, 0);
                    rect(178, 227, -8, 0);
                    pushMatrix();
                    translate(-10, 9.8);
                    rotate(16);
                    rect(230, 159, 5, 0);
                    popMatrix();
                    pushMatrix();
                    translate(-98, 126.8);
                    rotate(-16);
                    rect(230, 159, 5, 0);
                    popMatrix();
                    rect(168, 216, 0, 11);
                    strokeWeight(1.8);
                    rect(191, 216, 5, 8);
                    
                    strokeWeight(2.2);
                    rect(191, 210, 18, 0);
                    rect(201, 210, 0, 2);
                    rect(204, 233, 0, 2);
                    rect(189, 233, 7, 0);
                    rect(195, 233, 0, 3);
                    rect(194, 236, 17, 0);
                    
                    strokeWeight(1.7);
                    rect(210, 226, 16, 0);
                    rect(226, 230, 14, 0);
                    rect(226, 236, 11, 0);
                    rect(220, 222, 18, 0);
                    rect(213, 220, 15, 0);
                    rect(257, 217.8, 6, 0);
                    rect(257, 226.1, 6, 0);
                    
                    strokeWeight(2.2);
                    rect(219, 219.9, 0, 6);
                    rect(227, 222, 0, 9);
                    rect(227, 220.2, 14, 0);
                    rect(233, 214.5, 8, 0);
                    rect(240, 215, 0, 6);
                    rect(244, 212, 0, 16);
                    rect(244, 217, -3, 0);
                    line(244, 222, 244+13, 222);
                    rect(256, 217, 0, 10);
                    rect(265, 219, 0, 5);
                    line(262, 226, 265, 224);
                    line(262, 218, 265, 219);
                    
                    pushMatrix();
                        translate(8, 4.4);
                        beginShape();
                            vertex(205, 215);
                            vertex(201, 212);
                            vertex(201, 201);
                            vertex(204, 198);
                            vertex(218, 198);
                            vertex(224, 203);
                            vertex(224, 212);
                            vertex(220, 215);
                        endShape();
                    popMatrix();
                    
                    pushMatrix();
                        translate(8, 4.4);
                        beginShape();
                            vertex(217, 222);
                            vertex(217, 236);
                            vertex(208, 236);
                            vertex(204, 232);
                            vertex(204, 223);
                        endShape();
                    popMatrix();
                    
                    pushMatrix();
                        translate(8, 4.4);
                        beginShape();
                            vertex(228, 224);
                            vertex(239, 224);
                            vertex(239, 228);
                            vertex(235, 233);
                            vertex(229, 233);
                        endShape();
                    popMatrix();
                    
                    pushMatrix();
                        translate(8, 414);
                        scale(1.0, 0.9);
                        scale(1.0, -1.0);
                        beginShape();
                            vertex(229, 226);
                            vertex(231, 224);
                            vertex(239, 224);
                            vertex(239, 228);
                            vertex(235, 233);
                            vertex(229, 233);
                        endShape(CLOSE);
                    popMatrix();
                        
                    strokeWeight(2.2);
                    
                    pushMatrix();
                        translate(0, -1);
                        strokeJoin(ROUND);
                        beginShape();
                            vertex(237, 224);
                            vertex(237, 240);
                            vertex(236, 241);
                            vertex(234, 242);
                            vertex(231, 243);
                            vertex(228, 242);
                            vertex(226, 240);
                        endShape();
                    popMatrix();
                    
                        strokeJoin(MITER);
                    pushMatrix();
                        translate(0, -1);
                        beginShape();
                            vertex(207, 214);
                            vertex(198, 214);
                            vertex(198, 223);
                            vertex(209, 223);
                            vertex(209, 220);
                            vertex(207, 218);
                        endShape(CLOSE);
                    popMatrix();
                        
                    pushMatrix();
                        translate(2, 446);
                        scale(1,  -1.0);
                        beginShape();
                            vertex(207, 214);
                            vertex(198, 214);
                            vertex(198, 223);
                            vertex(209, 223);
                            vertex(209, 222);
                            vertex(207, 220);
                        endShape(CLOSE);
                    popMatrix();
                    
                    strokeWeight(2.2);
                    pushMatrix();
                        translate(0, 442);
                        scale(1,  -1.0);
                        
                        beginShape();
                            vertex(181, 207);
                            vertex(175 + 15, 207);
                            vertex(175 + 15, 215);
                            vertex(178, 215);
                            vertex(178, 209);
                        endShape(CLOSE);
                        
                    popMatrix();
                popMatrix();}
                admin_map(6, 8, color(19, 98, 47));
                admin_map(6, 4, color(165, 235, 195));
                
                //}
            popMatrix();
        //}
        
        //Download task{
        pushMatrix();
        translate(-5, 0);
        strokeWeight(3.3);
        stroke(0);
        fill(119, 135, 146);
        rect(5, -7, 120, 86);
        strokeWeight(2.29);
        stroke(84, 103, 112);
        noFill();
        rect(12, 0, 106, 72);
        line(13, 35, 118, 35);
        pushMatrix();
        fill(119, 135, 146);
        translate(-10, 0);
        quad(74, 72, 39, 35, 74, 1, 109, 35);
        popMatrix();
        strokeWeight(3.3);
        stroke(0);
        pushMatrix();
        translate(-16, -3);
        scale(1.08);
        pushMatrix();
        translate(8, 4);
        scale(0.91);
        fill(93, 107, 110);
        rect(49, 18, 44, 35, 2);
        noStroke();
        fill(24, 26, 30);
        rect(55, 24, 33, 24, 4);
        popMatrix();
        stroke(93, 107, 110);
        noFill();
        curve(58, 54, 66, 33, 80, 33, 80, 48);
        pushMatrix();
        translate(0, 1);
        curve(65, 49, 70, 37, 76, 37, 80, 48);
        popMatrix();
        strokeWeight(3.8);
        point(73, 43);
        stroke(208, 14, 19);
        strokeWeight(5.1);
        point(82, 49);
        popMatrix();
        popMatrix();
        //}
        
        //O2{
        strokeWeight(1.7);
        
        stroke(58, 73, 70);
        fill(133, 151, 150);
            rect(474, 83, 94, 66);
        for(var d = 0; d < 49; d += 12){
        for(var b = 0; b < 86.4; b += 11.3){
        pushMatrix();
        translate(48 + b, -64 + d);
        scale(1.24);
        scale(0.71, 1.00);
        strokeWeight(2.2);
        point(487.1, 123.9);
        strokeWeight(2.0);
        point(488.5, 122.9);
        strokeWeight(1.6);
        point(489.6, 121.9);
        popMatrix();}
        for(var c = 0; c < 86.3; c += 11.3){
        pushMatrix();
        translate(48, -10);
        translate(-57 + c, -23 + d);
        line(495, 129, 491, 126);
        popMatrix();}}
            
        strokeWeight(2.8);
        stroke(0);
        fill(119, 135, 146);
        rect(478, -7, 56, 90);
        strokeWeight(2.29);
        stroke(84, 103, 112);
        noFill();
        rect(483, -2, 46, 81);
        line(529, 37, 483, 37);
        stroke(199, 210, 220);
        pushMatrix();
        translate(-7, 0);
        strokeWeight(5.22);
        beginShape();
        vertex(501, 8);
        vertex(501, 14);
        bezierVertex(498, 28, 522, 24, 513, 6);
        bezierVertex(506, -1, 502, 6, 501, 8);
        endShape();
        popMatrix();
        
        pushMatrix();
        scale(0.79);
        strokeJoin(ROUND);
        translate(148, 19);
        strokeWeight(5.35);
        beginShape();
        vertex(501, 8);
        bezierVertex(504, -4, 517, 9, 502, 17);
        bezierVertex(504, 17, 511, 18, 512, 17);
        endShape();
        popMatrix();
        
        strokeWeight(3.83);
        stroke(0);
        fill(155, 176, 182);
        rect(490, 48, 30, 30, 1);
        noStroke();
        fill(92, 114, 114);
        rect(492, 51, 27, 3, 1);
        noFill();
        stroke(0);
        rect(490, 48, 30, 30, 1);
        pushMatrix();
        translate(-137, -309);
        scale(1.30);
            for(var a = 0; a < 15; a += 5){
            for(var v = 0; v < 13; v += 5){
            pushMatrix();
                translate(485 + a, 278+ v);
                scale(0.022);
                fill(86, 112, 101);
                noStroke();
                beginShape();
                vertex(194,145);
                bezierVertex(302,129,284,312,173,317);
                bezierVertex(100,314,111,146,173,145);
                endShape();
            popMatrix();
            }}
        popMatrix();
        
        strokeWeight(1.46);
        stroke(0);
        pushMatrix();
            fill(126, 167, 167);
            beginShape();
                vertex(535,90);
                vertex(535,-8);
                vertex(568,-8);
                vertex(568,113);
                vertex(561,113);
                bezierVertex(566,113,544,114,535,90);
            
            endShape();
            noStroke();
            fill(79, 113, 120);
            rect(555, -9, 12, 121);
            quad(535, -9, 536, 91, 539, 94, 539, -9);
            
            stroke(0);
            noFill();
            beginShape();
                vertex(535,90);
                vertex(535,-8);
                vertex(568,-8);
                vertex(568,113);
                vertex(561,113);
                bezierVertex(566,113,544,114,535,90);
            
            endShape();
        popMatrix();
            
            
        //}
        
        //Computers{
        var computer = function(x, y, s){
            pushMatrix();
            translate(x, y);
            scale(s);
        //The computers{
        pushMatrix();
        translate(15, 0);
        scale(0.91);
        fill(117, 134, 145);
        stroke(0);
                strokeWeight(3.3);
                rect(162, -7, 97, 95);
                
                fill(57, 65, 67);
                rect(166, 1, 88, 68, 1);
                fill(131, 229, 173);
                rect(173, 8, 74, 53, 1);
                fill(79, 106, 97);
                rect(162, 69, 97, 30);
                fill(43, 73, 71);
                rect(162, 99, 97, -8);
                fill(150, 181, 168);
                pushMatrix();
                translate(0, 10);
                strokeWeight(2.1);
                stroke(48, 48, 48);
                //{
                beginShape();
                vertex(178, 64);
                vertex(247, 64);
                bezierVertex(254, 65, 253, 76, 247, 76);
                vertex(172, 76);
                bezierVertex(168, 76, 171, 65, 178, 64);
                endShape();//}
                fill(46, 152, 93);
                //{
                beginShape();
                vertex(211, 64);
                vertex(247, 64);
                bezierVertex(254, 65, 253, 76, 247, 76);
                vertex(211, 76);
                bezierVertex(210, 78, 207, 68, 211, 64);
                endShape();
                //}
                strokeWeight(2.3);
                stroke(107, 120, 116);
                point(179, 72);
                point(183, 68);
                point(186, 72);
                point(190, 68);
                stroke(136, 216, 171);
                noFill();
                beginShape();
                vertex(219, 67);
                vertex(215, 67);
                vertex(215, 72);
                vertex(218, 73);
                endShape();
                beginShape();
                vertex(243, 67);
                vertex(248, 69);
                vertex(248, 72);
                vertex(243, 73);
                endShape();
                fill(136, 216, 171);
                noStroke();
                triangle(229, 67, 224, 71, 237, 69);
                
            fill(84, 44, 64);
            rect(164, 91, 110, 18, 0);
        popMatrix();
        popMatrix();
        
        //}
        
            //The seperators{
                pushMatrix();
                stroke(0);
                strokeWeight(3.3);
                fill(90, 105, 115);
                beginShape();
                vertex(140, -7);
                vertex(140, 106);
                bezierVertex(144, 120, 159, 136, 162, 107);
                vertex(162, -7);
                endShape(CLOSE);
                
                fill(54, 69, 71);
                strokeWeight(2);
                quad(139, -5, 147, -5, 147, 115, 141, 107);
                quad(162, -5, 155, -5, 154, 121, 162, 114);
                
                noStroke();
                fill(0, 0, 0, 70);
                rect(160.4, 24, -18.9, 38, 2);
                
                strokeWeight(3.3);
                stroke(0);
                noFill();
                beginShape();
                vertex(140, -7);
                vertex(140, 106);
                bezierVertex(144, 120, 159, 136, 162, 107);
                vertex(162, -7);
                endShape(CLOSE);
        popMatrix();//}
        popMatrix();
        };
        
        computer(-20, 0, 1.00);
        computer(91, 0, 1.00);
        computer(203, 0, 1.00);
            //The seperator{
                pushMatrix();
                translate(315, 0);
                stroke(0);
                strokeWeight(3.3);
                fill(90, 105, 115);
                beginShape();
                vertex(140, -7);
                vertex(140, 106);
                bezierVertex(144, 120, 159, 136, 162, 107);
                vertex(162, -7);
                endShape(CLOSE);
                
                fill(54, 69, 71);
                strokeWeight(2);
                quad(139, -5, 147, -5, 147, 115, 141, 107);
                quad(162, -5, 155, -5, 154, 121, 162, 114);
                
                noStroke();
                fill(0, 0, 0, 70);
                rect(160.4, 24, -18.9, 38, 2);
                
                strokeWeight(3.3);
                stroke(0);
                noFill();
                beginShape();
                vertex(140, -7);
                vertex(140, 106);
                bezierVertex(144, 120, 159, 136, 162, 107);
                vertex(162, -7);
                endShape(CLOSE);
        popMatrix();//}
        
        //Details on the computer{
        stroke(58, 127, 89);
        noFill();
        rect(156, 13, 6, 33);
        rect(164, 13, 6, 33);
        rect(172, 13, 6, 33);
        rect(180, 13, 6, 33);
        ellipse(196, 23, 12, 12);
        ellipse(210, 23, 12, 12);
        ellipse(196, 39, 12, 12);
        ellipse(210, 39, 12, 12);
        line(210, 23, 214, 20);
        line(196, 39, 199, 42);
        line(210, 39, 206, 35);
        line(196, 23, 191, 23);
        
        pushMatrix();
        strokeWeight(1.3);
        translate(-83, -11);
        scale(1.19);
        ellipse(419, 45, 10, 10);
        ellipse(432, 45, 10, 10);
        popMatrix();
        pushMatrix();
        strokeWeight(2);
        translate(428, 38);
        scale(0.76);
        point(0, 4);
        point(1, 3);
        point(0, 9);
        point(1, 8);
        point(2, 8);
        popMatrix();
        strokeJoin(ROUND);
        
        strokeWeight(1.3);
        pushMatrix();
        translate(8, 0);
        beginShape();
        vertex(318, 53);
        vertex(295, 53);
        vertex(293, 51);
        vertex(293, 13);
        vertex(295, 11);
        vertex(317, 11);
        vertex(320, 12);
        vertex(320, 51);
        endShape(CLOSE);
        popMatrix();
        
        pushMatrix();
        translate(-26, -2);
        beginShape();
        vertex(319, 53);
        vertex(298, 53);
        vertex(295, 50);
        vertex(295, 37);
        vertex(320, 37);
        vertex(323, 41);
        vertex(323, 50);
        endShape(CLOSE);
        popMatrix();
        
        pushMatrix();
        translate(-26, -24);
        beginShape();
        vertex(319, 53);
        vertex(298, 53);
        vertex(295, 50);
        vertex(295, 37);
        vertex(320, 37);
        vertex(323, 41);
        vertex(323, 50);
        endShape(CLOSE);
        popMatrix();
        
        pushMatrix();
        translate(-36, -6);
        scale(1.08);
        pushMatrix();
        translate(0, 5);
        beginShape();
        vertex(390, 27);
        bezierVertex(388, 38, 392, 45, 397, 49);
        vertex(397, 43);
        vertex(400, 48);
        bezierVertex(411, 40, 410, 33, 411, 24);
        endShape();
        popMatrix();
        
        arc(400, 27, 18, 19, 180, 360);
        line(392, 27, 408, 27);
        
        line(392, 23, 408, 23);
        line(395, 19, 395, 27);
        line(399, 19, 399, 27);
        line(404, 19, 404, 27);
        popMatrix();
        
        
        
        noStroke();
        fill(58, 127, 89);
        strokeJoin(MITER);
        rect(156, 38, 6, 8);
        rect(164, 19, 6, 27);
        rect(172, 28, 6, 18);
        rect(180, 16, 6, 30);
        rect(156, 49, 6, 2);
        rect(164, 49, 3, 4);
        rect(168, 49, 2, 4);
        rect(172, 49, 3, 4);
        rect(175, 49, 2, 4);
        rect(179, 49, 3, 4);
        rect(183, 49, 3, 4);
        textSize(4);
        text("STUFF", 412, 29);
        text("STUFF", 412, 29);
        text("STUFF", 412, 29);
        text("STUFF", 412, 29);
        text("HEllHALL", 409, 19);
        text("HEllHALL", 409, 19);
        text("HEllHALL", 409, 19);
        text("HEllHALL", 409, 19);
        text("REDSUS", 423, 24);
        text("REDSUS", 423, 24);
        text("REDSUS", 423, 24);
        text("REDSUS", 423, 24);
        textSize(3);
        text("Hello, daniel t is \n awsome, i'm cool. Random words  that don't mean anything.", 271, 16, 24, 12);
        text("Hello, daniel t is \n awsome, i'm cool. Random words  that don't mean anything.", 271, 16, 24, 12);
        text("Hello, daniel t is \n awsome, i'm cool. Random words  that don't mean anything.", 271, 16, 24, 12);
        text("Random words that don't mean anything. Why are you reading this. Hello, why", 271, 37, 24, 12);
        text("Random words that don't mean anything. Why are you reading this. Hello, why", 271, 37, 24, 12);
        text("Random words that don't mean anything. Why are you reading this. Hello, why", 271, 37, 24, 12);
        text("Random words that don't mean anything. Why are you reading this. Hello, why, stop, stoop, yay, you found the easter egg, now stop reading, go and awe at the admin table , gooo, why r u reading, goodbye", 302, 13, 24, 65);
        text("Random words that don't mean anything. Why are you reading this. Hello, why, stop, stoop, yay, you found the easter egg, now stop reading, go and awe at the admin table , gooo, why r u reading, goodbye", 302, 13, 24, 65);
        text("Random words that don't mean anything. Why are you reading this. Hello, why, stop, stoop, yay, you found the easter egg, now stop reading, go and awe at the admin table , gooo, why r u reading, goodbye", 302, 13, 24, 65);//}
        
        //}
        
        //The chairs{
        var chair = function(x, y){
        pushMatrix();
        translate(16 + x, 9 + y);
        scale(0.89);
        noStroke();
        fill(84, 44, 64);
        
        pushMatrix();
        translate(-25, 0);
        scale(1.13, 1.00);
        pushMatrix();
        translate(-9, -2);
        scale(1.04, 1.00);
        beginShape();
        vertex(172, 133);
        vertex(222, 129);
        bezierVertex(226, 146, 209, 147, 207, 147);
        vertex(181, 147);
        bezierVertex(170, 148, 163, 142, 166, 126);
        endShape();
        
        popMatrix();
        
        stroke(61, 13, 19);
        strokeWeight(3.8);
        fill(140, 29, 57);
        pushMatrix();
        translate(0, 11);
        scale(1.00, 1.00);
        beginShape();
        vertex(182, 120);
        vertex(206, 120);
        bezierVertex(218, 121, 221, 117, 220, 109);
        vertex(220, 76);
        bezierVertex(222, 50, 163, 49, 166, 77);
        vertex(166, 98);
        bezierVertex(159, 131, 188, 117, 195, 120);
        endShape();
        popMatrix();
        popMatrix();
        
        
        pushMatrix();
        translate(-27, 0);
        scale(1.14, 1.00);
        pushMatrix();
        beginShape();
        vertex(172, 120);
        vertex(206, 120);
        bezierVertex(218, 121, 221, 117, 220, 109);
        vertex(220, 76);
        bezierVertex(222, 50, 163, 49, 166, 77);
        vertex(166, 86);
        bezierVertex(166, 121, 166, 117, 172, 120);
        endShape();
        popMatrix();
        
        noStroke();
        fill(196, 70, 82);
        
        pushMatrix();
        beginShape();
        vertex(220, 76);
        bezierVertex(222, 50, 163, 49, 166, 82);
        bezierVertex(182, 66, 187, 70, 191, 69);
        vertex(202, 69);
        bezierVertex(204, 70, 212, 66, 221, 102);
        endShape();
        popMatrix();
        
        
        noFill();
        stroke(61, 13, 19);
        strokeWeight(3.8);
        pushMatrix();
        beginShape();
        vertex(172, 120);
        vertex(206, 120);
        bezierVertex(218, 121, 221, 117, 220, 109);
        vertex(220, 76);
        bezierVertex(222, 50, 163, 49, 166, 77);
        vertex(166, 86);
        bezierVertex(166, 121, 166, 117, 172, 120);
        endShape();
        popMatrix();
        popMatrix();
        popMatrix();};
        chair(0, 0);
        chair(226, 0);
        translate(-26, -17);
        scale(1.08);
        stroke(61, 13, 19);
        strokeWeight(3.5);
        fill(140, 29, 57);
        
        pushMatrix();
        beginShape();
        vertex(278, 102);
        bezierVertex(275, 138, 285, 144, 318, 138);
        bezierVertex(340, 132, 332, 102, 318, 103);
        vertex(278, 102);
        endShape();
        popMatrix();
        
        pushMatrix();
        translate(2, 0);
        beginShape();
        vertex(275, 100);
        vertex(283, 122);
        bezierVertex(286, 132, 307, 134, 307, 129);
        bezierVertex(313, 54, 279, 49, 275, 88);
        vertex(275, 98);
        endShape();
        popMatrix();
        
        noStroke();
        fill(197, 70, 81);
        
        pushMatrix();
        translate(2, 86);
        beginShape();
        vertex(297, 19);
        bezierVertex(293, -8, 293, -6, 280, -18);
        bezierVertex(309, -40, 306, 20, 307, 19);
        bezierVertex(300, 29, 298, 20, 297, 19);
        endShape();
        popMatrix();
        
        pushMatrix();
        beginShape();
        vertex(311, 104);
        vertex(324, 104);
        bezierVertex(340, 116, 326, 146, 329, 124);
        bezierVertex(321, 128, 326, 129, 308, 131);
        endShape();
        popMatrix();
        
        fill(84, 44, 64);
        pushMatrix();
        beginShape();
        vertex(330, 132);
        bezierVertex(333, 148, 322, 146, 320, 148);
        bezierVertex(326, 147, 295, 152, 285, 147);
        bezierVertex(272, 139, 286, 124, 280, 134);
        bezierVertex(315, 151, 327, 127, 330, 132);
        endShape();
        popMatrix();
        
        stroke(61, 13, 19);
        strokeWeight(3.5);
        noFill();
        pushMatrix();
        beginShape();
        vertex(278, 102);
        bezierVertex(275, 138, 285, 144, 318, 138);
        bezierVertex(340, 132, 332, 102, 318, 103);
        vertex(314, 102);
        endShape();
        popMatrix();
        
        pushMatrix();
        translate(2, 0);
        beginShape();
        vertex(275, 100);
        vertex(283, 122);
        bezierVertex(286, 132, 307, 134, 307, 129);
        bezierVertex(313, 54, 279, 49, 275, 88);
        vertex(275, 98);
        endShape();
        popMatrix();
        //}
        
        //The Vent(you can change it if you want if you're adding vent animation){
        pushMatrix();
        translate(-23, 15);
        scale(1.33, 0.98);
        fill(148, 173, 178);
        stroke(0);
        strokeWeight(3.4);
        strokeJoin(ROUND);
        beginShape();
        vertex(58, 435);
        vertex(58, 448);
        bezierVertex(58, 463, 62, 461, 64, 462);
        vertex(94, 462);
        bezierVertex(94, 463, 101, 461, 101, 457);
        vertex(101, 435);
        bezierVertex(101, 426, 100, 423, 95, 422);
        vertex(69, 422);
        bezierVertex(61, 422, 58, 423, 58, 435);
        endShape();
        noStroke();
        fill(81, 100, 117);
        for(var ab = 0; ab < 27; ab+= 6){
            pushMatrix();
            translate(0, -4 + ab);
        quad(61, 436, 97, 436,91, 432,69, 432);
        popMatrix();
        }
        noFill();
        stroke(81, 100, 117);
        strokeWeight(2.1);
        point(64, 427);
        point(95, 427);
        point(64, 458);
        point(96, 458);
        strokeJoin(MITER);
        popMatrix();
        //}
        //}
        popMatrix();
    }
//Tiles on the left
var tile1 = function(x, y) {
    pushMatrix();
    translate(x, y);
    
    //The tile
    fill(132, 162, 173);
    stroke(90, 113, 115);
    strokeWeight(2);
    rect(0, 113, 70, 105, 15);
    
    //Lines in the tile
    strokeWeight(1.5);
    stroke(115, 150, 156);
    noFill();
    rect(5, 120, 3, 90, 20);
    rect(13, 116, 3, 98, 20);
    rect(21, 116, 3, 98, 20);
    rect(29, 116, 3, 98, 20);
    rect(37, 116, 3, 98, 20);
    rect(45, 116, 3, 98, 20);
    rect(53, 116, 3, 98, 20);
    rect(61, 120, 3, 90, 20);
    
    popMatrix();
};

//Tiles on the right
var tile2 = function(x, y) {
    pushMatrix();
    translate(x, y);
    
    //The tile
    fill(132, 162, 173);
    stroke(90, 113, 115);
    strokeWeight(2);
    rect(295, 113, 100, 105, 15);
    
    //Lines in the tile
    strokeWeight(1.5);
    stroke(115, 150, 156);
    noFill();
    rect(295 + 6, 120, 4, 90, 20);
    rect(295 + 18, 116, 4, 98, 20);
    rect(295 + 30, 116, 4, 98, 20);
    rect(295 + 42, 116, 4, 98, 20);
    rect(295 + 54, 116, 4, 98, 20);
    rect(295 + 66, 116, 4, 98, 20);
    rect(295 + 78, 116, 4, 98, 20);
    rect(295 + 90, 120, 4, 90, 20);
    
    popMatrix();
};

//Tiles on the bottom
var tile3 = function(x, y) {
    pushMatrix();
    translate(x, y);
    
    //The tile
    fill(132, 162, 173);
    stroke(90, 113, 115);
    strokeWeight(2);
    rect(340, 218, 135, 55, 15);
    
    //Lines in the tile
    strokeWeight(1.5);
    stroke(115, 150, 156);
    noFill();
    rect(346, 224, 122, 3, 20);
    rect(346, 232, 122, 3, 20);
    rect(346, 240, 122, 3, 20);
    rect(346, 248, 122, 3, 20);
    rect(346, 256, 122, 3, 20);
    rect(346, 264, 122, 3, 20);
    
    popMatrix();
};

var commsHallway = function(x, y, s) {
  /** Author: Caige @CaigePrograms **/
  pushMatrix();
  translate(x, y);
  scale(s);
  
  //Walls and the floor
  noStroke();
  fill(65, 109, 123);
  rect(0, 5, 600, 105);
  fill(107, 142, 148);
  rect(0, 110, 600, 110);
  rect(320, 220, 177, 120);
  
  //Lighting on the wall
  fill(84, 132, 145);
  quad(140, 20, 160, 100, 375, 100, 400, 20);
  
  //Tiles
  tile1(0, 0);
  tile1(70, 0);
  tile1(140, 0);
  tile1(210, 0);
  tile2(0, 0);
  tile2(100, 0);
  tile2(200, 0);
  tile3(0, 0);
  tile3(0, 55);
  
  //Grate in the floor
  stroke(33, 44, 49);
  fill(57, 85, 90);
  strokeWeight(2);
  rect(281, 110, 14, 95);
  
  //Lines in the grate
  stroke(41, 56, 57);
  line(284, 116, 292, 116);
  line(284, 122, 292, 122);
  line(284, 128, 292, 128);
  line(284, 134, 292, 134);
  line(284, 140, 292, 140);
  line(284, 146, 292, 146);
  line(284, 152, 292, 152);
  line(284, 158, 292, 158);
  line(284, 164, 292, 164);
  line(284, 170, 292, 170);
  line(284, 176, 292, 176);
  line(284, 182, 292, 182);
  line(284, 188, 292, 188);
  line(284, 194, 292, 194);
  line(284, 200, 292, 200);
  
  //Lights on the bottom
  fill(59, 82, 89);
  strokeWeight(2);
  stroke(0, 0, 0);
  rect(320, 225, 15, 114);
  rect(480, 225, 15, 114);
  
  //Lines between the lights
  line(320, 260, 335, 260);
  line(320, 295, 335, 295);
  line(320, 330, 335, 330);
  line(495, 260, 480, 260);
  line(495, 295, 480, 295);
  line(495, 330, 480, 330);
  
  //The lights
  fill(203, 242, 247);
  stroke(28, 47, 52);
  rect(323, 230, 8, 24, 3);
  rect(323, 265, 8, 24, 3);
  rect(323, 300, 8, 24, 3);
  rect(483, 230, 8, 24, 3);
  rect(483, 265, 8, 24, 3);
  rect(483, 300, 8, 24, 3);
  
  //Wall on the bttom right
  fill(49, 48, 49);
  stroke(0, 0, 0);
  strokeWeight(4);
  rect(0, 221, 320, 10, 0, 3, 0, 0);
  rect(280, 205, 15, 15, 3, 3, 0, 0);
  rect(310, 221, 10, 55, 0, 3, 0, 0);
  
  noStroke();
  rect(282, 213, 12, 13);
  rect(305, 223, 10, 7);
  rect(312, 270, 7, 8);
  
  //Lights on the top
  fill(59, 81, 85);
  strokeWeight(5);
  stroke(0, 0, 0);
  rect(0, 95, 600, 15);
  
  //Lines between the lights
  line(20, 95, 20, 110);
  line(55, 95, 55, 110);
  line(90, 95, 90, 110);
  line(125, 95, 125, 110);
  line(160, 95, 160, 110);
  line(195, 95, 195, 110);
  line(230, 95, 230, 110);
  line(345, 95, 345, 110);
  line(380, 95, 380, 110);
  line(415, 95, 415, 110);
  line(450, 95, 450, 110);
  line(485, 95, 485, 110);
  line(520, 95, 520, 110);
  line(555, 95, 555, 110);
  line(590, 95, 590, 110);
 
  //The lights
  stroke(26, 52, 59);
  fill(202, 248, 249);
  rect(26, 98, 24, 8, 3);
  rect(61, 98, 24, 8, 3);
  rect(96, 98, 24, 8, 3);
  rect(131, 98, 24, 8, 3);
  rect(166, 98, 24, 8, 3);
  rect(201, 98, 24, 8, 3);
  rect(236, 98, 24, 8, 3);
  rect(315, 98, 24, 8, 3);
  rect(350, 98, 24, 8, 3);
  rect(385, 98, 24, 8, 3);
  rect(420, 98, 24, 8, 3);
  rect(455, 98, 24, 8, 3);
  rect(490, 98, 24, 8, 3);
  rect(525, 98, 24, 8, 3);
  rect(560, 98, 24, 8, 3);
  
  //Verticle lines on the wall
  strokeWeight(2);
  stroke(54, 93, 107);
  line(530, 20, 530, 93);
  line(370, 20, 370, 93);
  
  //Purple line
  stroke(74, 65, 156);
  strokeWeight(5);
  line(0, 55, 290, 55);
  line(330, 55, 380, 55);
  
  //S
  strokeWeight(3);
  line(390, 55, 398, 55);
  line(398, 55, 398, 49);
  line(390, 49, 398, 49);
  line(390, 43, 390, 49);
  line(390, 43, 398, 43);
  
  //T
  line(404, 43, 413, 43);
  line(408, 43, 408, 55);
  
  //O
  noFill();
  rect(418, 42, 8, 12);
  
  //R
  line(434, 43, 434, 55);
  line(434, 43, 442, 43);
  line(442, 43, 442, 49);
  line(434, 49, 442, 49);
  line(434, 49, 442, 55);
  
  //A
  line(448, 43, 448, 55);
  line(448, 43, 456, 43);
  line(456, 43, 456, 55);
  line(448, 49, 456, 49);
  
  //G
  line(470, 43, 462, 43);
  line(462, 43, 462, 55);
  line(470, 55, 462, 55);
  line(470, 55, 470, 49);
  line(470, 49, 466, 49);
  
  //E
  line(476, 55, 476, 43);
  line(476, 55, 482, 55);
  line(476, 43, 482, 43);
  line(476, 49, 482, 49);
  
  //Orange line
  strokeWeight(5);
  stroke(206, 170, 74);
  line(600, 75, 490, 75);
  
  //S
  strokeWeight(3);
  line(480, 75, 472, 75);
  line(480, 75, 480, 69);
  line(480, 69, 472, 69);
  line(472, 69, 472, 63);
  line(480, 63, 472, 63);
  
  //D
  line(466, 75, 458, 75);
  line(458, 75, 458, 63);
  line(458, 63, 462, 63);
  line(462, 63, 466, 67);
  line(466, 67, 466, 75);
  
  //L
  line(452, 75, 444, 75);
  line(444, 75, 444, 63);
  
  //E
  line(438, 75, 430, 75);
  line(438, 69, 430, 69);
  line(438, 63, 430, 63);
  line(430, 75, 430, 63);
  
  //I
  line(424, 75, 424, 63);
  
  //H
  line(418, 75, 418, 63);
  line(418, 69, 410, 69);
  line(410, 75, 410, 63);
  
  //S
  line(404, 75, 398, 75);
  line(404, 75, 404, 69);
  line(404, 69, 398, 69);
  line(398, 69, 398, 63);
  line(398, 63, 404, 63);
  
  //Wires on the wall
  stroke(57, 52, 41);
  strokeWeight(2);
  line(70, 20, 70, 50);
  line(70, 50, 60, 60);
  line(60, 93, 60, 60);
  line(73, 20, 73, 93);
  line(76, 60, 76, 20);
  line(76, 60, 86, 70);
  line(86, 70, 86, 80);
  line(86, 80, 126, 80);
  line(126, 80, 131, 75);
  line(131, 75, 255, 75);
  line(255, 75, 260, 80);
  line(260, 80, 600, 80);
  
  //Pipes on the the wall
  strokeWeight(2);
  stroke(49, 69, 66);
  fill(90, 109, 107);
  rect(30, 20, 8, 62);
  rect(39, 84, 510, 8);
  rect(28, 82, 12, 12, 0, 0, 0, 10);
  rect(538, 82, 12, 12, 0, 10, 0, 0);
  rect(52, 82, 8, 12, 10);
  rect(342, 82, 8, 12, 10);
  line(140, 84, 140, 92);
  line(320, 84, 320, 92);
  line(520, 84, 520, 92);
  
  //Door in the wall
  fill(181, 219, 232);
  strokeWeight(1);
  stroke(108, 147, 160);
  quad(297, 95, 295, 110, 280, 110, 278, 95);
  fill(158, 190, 198);
  stroke(67, 99, 110);
  rect(279, 38, 16, 56, 5, 5, 0, 0);
  noStroke();
  fill(105, 137, 143);
  rect(279, 25, 16, 13);
  
  //Door outline
  beginShape();
  noFill();
  strokeWeight(3);
  stroke(19, 29, 31);
  vertex(297, 25);
  vertex(297, 95);
  vertex(295, 110);
  vertex(280, 110);
  vertex(278, 95);
  vertex(278, 25);
  endShape();
  
  //Squares above the hanging lights
  fill(91, 93, 88);
  strokeWeight(2);
  stroke(46, 48, 45);
  rect(250, 20, 10, 10);
  rect(315, 20, 10, 10);
  
  //Wall at the top
  fill(49, 48, 49);
  stroke(16, 28, 24);
  strokeWeight(3);
  rect(0, 5, 600, 15);
  rect(277, 13, 20, 17, 0, 0, 10, 10);
  noStroke();
  rect(270, 9, 30, 10);
  
  //Hanging lights
  strokeWeight(2);
  fill(165, 161, 149);
  stroke(47, 51, 42);
  rect(245, 25, 20, 40, 4);
  rect(310, 25, 20, 40, 4);
  fill(115, 109, 102);
  noStroke();
  rect(245, 25, 20, 5, 10);
  rect(310, 25, 20, 5, 10);
  fill(199, 247, 249);
  stroke(38, 53, 50);
  rect(250, 32, 10, 30, 10);
  rect(315, 32, 10, 30, 10);
  stroke(47, 51, 42);
  noFill();
  rect(245, 25, 20, 40, 4);
  rect(310, 25, 20, 40, 4);
  
  //Wall on the bottom right
  strokeWeight(5);
  fill(50, 48, 49);
  stroke(0, 0, 0);
  rect(495, 220, 10, 60, 3, 0, 0, 0);
  rect(495, 220, 105, 10, 3, 0, 0, 0);
  noStroke();
  rect(595, 222, 5, 7);
  rect(497, 227, 7, 7);
  rect(497, 275, 7, 7);
  
  popMatrix();
};
var communications = function(x, y, s) {
  /** Author: Dream@DreamWasntTaken **/
    pushMatrix();
    //translate(x-43, y-150); //see my note at the end 
    translate(x, y);
    scale(s);
    
  //outline of the room to scale



//background(79, 111, 122);
fill(79, 111, 122);
beginShape();
vertex(24, 100);
vertex(383, 100);
vertex(383, 213);
vertex(24, 213);
endShape(CLOSE);
stroke(0);
strokeWeight(1);
line(199,47,24,46);
line(382,47,340,46);
line(24,222+47,24,47);
line(384,222+47,384,47);
line(305,203+111+47,384,222+47);
line(306,313+47,106,314+47);
line(106,313+47,24,222+47);
line(197,86,334,86);

fill(128, 160, 171);
noStroke();
beginShape();
vertex(384,192);
vertex(384,222+47);
vertex(306,312+47);
vertex(107,314+47);
vertex(25,222+47);
vertex(25,192);
endShape(CLOSE);

var imlazy = function(x, y, s) {
    pushMatrix();

    translate(x, y);
    scale(s);
beginShape();
curveVertex(219,  300);
curveVertex(383,  198);
curveVertex(276,  151);
curveVertex(148,  151);
curveVertex(25, 193);
curveVertex(132, 202);
endShape();
    popMatrix();
}; 

imlazy(0,12,1);

stroke(87, 87, 87);
/**var ComFloorX = 15;
for (ComFloorX = 12; ComFloorX <= 147; ComFloorX+=15){

line(27,126+ComFloorX,34+ComFloorX,85);
}**/
/** Author: NHBubba@NHBubba **/
line(27,126,34,85);
line(27,138,46,85);
line(27,150,58,85);
line(27,162,70,85);
line(27,174,82,85);
line(27,186,94,85);
line(27,198,106,85);
line(27,210,118,85);
line(27,222,130,85);
line(27,234,142,85);
line(27,246,154,85);
line(27,258,166,85);
line(27,270,178,85);
line(33,276,190,85);
line(39,282,202,85);
line(45,288,214,85);
line(51,294,226,85);
line(57,300,238,85);
line(63,306,250,85);
line(69,312,262,85);
line(75,318,274,85);
line(81,324,286,85);
line(87,330,298,85);
line(93,336,310,85);
line(99,342,322,85);
line(105,348,334,85);
line(111,354,346,85);
line(117,360,358,85);
line(129,360,370,85);
line(141,360,382,85);
line(153,360,382,97);
line(165,360,382,109);
line(177,360,382,121);
line(189,360,382,133);
line(201,360,382,145);
line(213,360,382,157);
line(225,360,382,169);
line(237,360,382,181);
line(249,360,382,193);
line(261,360,382,205);
line(273,360,382,217);
line(285,360,382,229);
line(297,360,382,241);
line(329,330,382,253);
line(332,330,382,265);

/** Author: Dream@DreamWasntTaken **/
strokeWeight(3);
stroke(0, 0, 0);
fill(160, 189, 149);
rect(23,46,206,62);
rect(334,47,49,62);

var commsMachines = function(x, y, s) {
  /** Author: CaigePrograms **/
  pushMatrix();
  translate(x, y);
  scale(s);

  stroke(0);
  strokeWeight(4);
  fill(39, 46, 52);
  rect(9, 0, 80, 90);
  rect(4, 4, 72, 82, 2);
  line(4, 18, 76, 18);
  line(4, 35, 76, 35);
  line(4, 53, 76, 53);
  line(4, 70, 76, 70);
  noFill();
  strokeWeight(2);
  ellipse(12, 12, 5, 5);
  ellipse(70, 12, 5, 5);
  ellipse(30, 13, 3, 3);
  rect(26, 24, 25, 5, 3);
  rect(8, 40, 20, 2);
  rect(8, 42, 20, 2);
  rect(8, 44, 20, 2);
  rect(50, 40, 20, 2);
  rect(50, 42, 20, 2);
  rect(50, 44, 20, 2);
  ellipse(20, 62, 5, 5);
  ellipse(60, 62, 5, 5);
  ellipse(34, 79, 5, 5);
  ellipse(46, 79, 5, 5);
  fill(0);
  ellipse(18, 13, 3, 3);
  ellipse(22, 13, 3, 3);
  rect(12, 40, 2, 4);
  rect(18, 42, 2, 10);
  rect(25, 40, 2, 6);
  rect(50, 40, 2, 7);
  rect(52, 40, 2, 4);
  rect(60, 35, 2, 6);
  ellipse(14, 81, 3, 3);
  ellipse(19, 81, 3, 3);
  ellipse(24, 81, 3, 3);
  ellipse(14, 77, 3, 3);
  ellipse(19, 77, 3, 3);
  ellipse(24, 77, 3, 3);
  ellipse(58, 81, 3, 3);
  ellipse(63, 81, 3, 3);
  ellipse(68, 81, 3, 3);
  ellipse(58, 77, 3, 3);
  ellipse(63, 77, 3, 3);
  ellipse(68, 77, 3, 3);
  fill(32, 34, 35);
  noStroke();
  rect(44, 9, 4, 4);
  rect(52, 9, 4, 4);
  rect(60, 9, 4, 4);
  fill(60, 88, 81);
  rect(48, 9, 4, 4);
  rect(56, 9, 4, 4);
  fill(52, 68, 57);
  rect(9, 22, 12, 10);
  rect(59, 22, 13, 10);
  stroke(0);
  rect(28, 58, 22, 8, 3);
  
  strokeWeight(4);
  stroke(0);
  fill(48, 56, 67);
  rect(80, 0, 80, 90);
  fill(107, 112, 119);
  rect(80, 0, 79, 55, 3);
  fill(33, 34, 41);
  rect(87, 7, 64, 41, 3);
  fill(109, 119, 126);
  ellipse(106, 22, 27, 27);
  ellipse(133, 22, 27, 27);
  rect(94, 41, 50, 7);
  fill(148, 139, 151);
  rect(115, 41, 10, 7);
  line(120, 56, 120, 90);
  noStroke();
  fill(31, 32,39);
  ellipse(106, 22, 5, 5);
  pushMatrix();
  translate(106, 22);
  rotate(frameCount * 1.5);
  quad(-1, -3, 1, -3, 4, -10, -4, -10);
  quad(-4, 1, -2, 2, -6, 9, -11, 2);
  quad(3, 1, 2, 4, 6, 9, 11, 2);
  popMatrix();
  ellipse(132, 22, 5, 5);
  pushMatrix();
  translate(132, 22);
  rotate(frameCount * 1.5);
  quad(-1, -3, 1, -3, 4, -10, -4, -10);
  quad(-4, 1, -2, 2, -6, 9, -11, 2);
  quad(3, 1, 2, 4, 6, 9, 11, 2);
  popMatrix();
  
  stroke(0);
  fill(25, 28, 34);
  rect(0, -25, 80, 25);
  rect(80, -25, 80, 25);
  
  popMatrix();
};      



/** Author: Dream@DreamWasntTaken **/
strokeWeight(1);
stroke(71, 70, 70);
var ComLineX = 10;
for (ComLineX = 7; ComLineX <= 200; ComLineX+=10){
line(33+ComLineX,45,33+ComLineX,109);
}
for (ComLineX = 312; ComLineX <= 346; ComLineX+=10){
line(33+ComLineX,45,33+ComLineX,109);
}
strokeWeight(3);
stroke(0, 0, 0);
fill(74, 63, 44);
beginShape();
vertex(205, 81);
bezierVertex(212, 127, 180, 125, 146, 121);
bezierVertex(136, 116, 129, 125, 125, 81);
endShape();
line(126,80,205,81);
stroke(140, 113, 91);
fill(140, 113, 91);
beginShape();
vertex(203, 83);
bezierVertex(205, 124, 166, 111, 170, 114);
bezierVertex(134, 112, 129, 104, 128, 83);
endShape();

stroke(0, 0, 0);
fill(184, 210, 227);
quad(144,93,165,87,165,70,144,77);
fill(124, 137, 143);
quad(144,93,136,86,136,70,144,77);
fill(90, 98, 102);
quad(165,69,157,63,136,70,143,77);
strokeWeight(1);
line(142,78,142,82);
line(140,76,140,80);
line(138,74,138,78);

line(142,88,142,84);
line(140,86,140,82);
line(138,84,138,80);
strokeWeight(2);
line(144,71,155,68);
strokeWeight(1);
ellipse(153,82,10,10);
fill(36, 38, 41);
ellipse(160,76,3,3);
ellipse(161,83,3,3);
ellipse(153,82,5,5);
strokeWeight(3);
line(152,79,151,77);
point(165,87);

strokeWeight(1);
stroke(121, 168, 166);
fill(171, 206, 217);
quad(181,96,169,110,153,104,166,90);

pushMatrix();
translate(1,12);
rotate(-5);
quad(181,96,169,110,153,104,166,90);

textSize(4);
rotate(-36);
fill(0, 0, 0);
text("Red is really\nsus...",61,177);
popMatrix();



strokeWeight(1.2);
stroke(0, 0, 0);
noFill();
beginShape();
curveVertex(13,  131);
curveVertex(167,  86);
curveVertex(151,  100);
curveVertex(172,  117);
curveVertex(183, 100);
curveVertex(109, 114);
endShape();
fill(59, 59, 59);
ellipse(168,96,8,10);
fill(20, 36, 22);
ellipse(169,96,3,5);
noFill();
arc(172,99,18,17,-107,-37);
fill(59, 59, 59);
ellipse(180,99,8,10);
fill(20, 36, 22);
ellipse(182,99,3,5);


var table = function(x,y,s){
    pushMatrix();
    translate(x,y);
    scale(s);
pushMatrix();
translate(0,-7);
fill(138, 119, 90);

rect(23,152,38,76,14);
rect(24,153,24,76);
noStroke();
rect(29,154,22,74);



stroke(0, 0, 0);
translate(407,378);
rotate(180);
rect(23,152,38,76,14);
rect(24,153,24,76);
noStroke();
rect(29,154,22,74);

translate(0,12);
fill(204, 179, 141);
rect(25,194,35,21,14);
rect(25,148,35,21,7);
rect(25,161,35,42);
rect(25,148,12,67);

translate(-62,71);
rotate(-23);
fill(46, 46, 46);
strokeWeight(5);
stroke(0, 0, 0);
rect(27,155,5,45);
fill(71, 71, 71);
quad(27,155,32,155,48,120,43,120);
fill(99, 168, 92);
quad(48,119,33,156,33,194,44,156);
strokeWeight(4);
line(48,121,45,156);
line(32,198,45,156);
noStroke();

popMatrix();

fill(204, 179, 141);
rect(25,194,35,21,7);
rect(25,148,35,21,14);
rect(25,161,35,42);
rect(25,148,12,67);

fill(46, 46, 46);
stroke(0, 0, 0);
rect(27,155,5,45);
fill(71, 71, 71);
quad(27,155,32,155,48,120,43,120);
fill(99, 168, 92);
quad(48,119,33,156,33,194,44,156);
strokeWeight(2);
line(48,121,45,156);
line(32,198,45,156);
    popMatrix();
};
table(0,41,1);

fill(61, 61, 61);
strokeWeight(3);
quad(48,204,58,208,53,222,43,217);
noFill();
stroke(71, 71, 71);
pushMatrix();
translate(15,64);
scale(0.7);

quad(48,204,58,208,53,222,43,217);
popMatrix();

stroke(33, 33, 33);
strokeWeight(2);
point(50,211);
point(50-1,211+2);
point(50-2,211+4);
point(50+2,211+2);
point(50+1,211+4);
point(50,211);
point(50,211);
point(50,211);
point(50,211);

stroke(0, 0, 0);
line(42,211,43,211);

stroke(109, 130, 127);
fill(178, 209, 205);
quad(56,231,52,246,37,238,43,224);

fill(59, 59, 59);
stroke(0, 0, 0);
ellipse(49,233,12,8);
line(48,235,49,231);

noFill();
strokeWeight(1.5);
beginShape();
vertex(36, 229);
bezierVertex(46, 219, 36, 229, 45, 232);
endShape();

strokeWeight(1);
stroke(0, 0, 0);
fill(51, 51, 51);
pushMatrix();
rotate(-12);
translate(-59,52);
rect(346,213,21,40);
fill(28, 28, 28);
noStroke();
rect(348,221,4,24);
rect(359,217,4,4);
rect(359,224,4,4);
rect(359,231,4,4);
rect(359,231+7,4,4);
rect(359,231+7+7,4,4);
rect(353,234+0+7,4,4);
rect(353,234+0+7-7,4,4);
rect(353,234+0+7-7-7,4,4);
rect(353,234+0+7-7-7-7,4,4);


popMatrix();
stroke(0, 0, 0);
fill(26, 26, 26);

triangle(365,238,344,239,365,234);
beginShape();

//dauntless studios below
    pushMatrix();
    translate(198, 54);
    scale(s/2);
    
    // Code
    fill(0);
    rect(0, 0, 25, 20, 4);
    fill(148, 148, 148);
    rect(2, 2, 21, 16, 1);
    fill(71, 71, 71);
    rect(4, 4, 17, 12, 1);
    fill(255, 0, 0);
    rect(17, 14, 2, 4);
    strokeCap(SQUARE);
    fill(148);
    arc(12, 15, 7, 7, 231, 311);
    noFill();
    stroke(148);
    strokeWeight(2);
    arc(12, 13, 8, 8, 219, 332);
    arc(12, 10, 11, 8, 205, 354);
    /** Author: NHBubba@NHBubba **/
    pushMatrix();
    translate(0, 74);
    beginShape();
    fill(8, 207, 247);
    stroke(0);
    curveVertex(-41,256);
    curveVertex(-30,215);
    curveVertex(-10,205);
    curveVertex(0,246); 
    curveVertex(17,262); 
    curveVertex(20,275); 
    curveVertex(-20,275); 
    curveVertex(-31,246); 
    curveVertex(-30,215); 
    curveVertex(-10,195);
    endShape();
    beginShape();
    fill(131, 149, 153,150);
    noStroke();
    curveVertex(-41,256);
    curveVertex(-30,215);
    curveVertex(-24,246); 
    curveVertex(-16,268); 
    curveVertex(20,275); 
    curveVertex(-20,275); 
    curveVertex(-31,246); 
    curveVertex(-30,215); 
    curveVertex(-10,195);
    endShape();
    stroke(0);
    strokeWeight(2);
    line(-10,260,2,250);
    strokeWeight(2);
  beginShape();
  stroke(0);
  fill(138, 119, 90);
  curveVertex(18,247); 
  curveVertex(13,279);
  curveVertex(67,263);
  curveVertex(62,305);
  curveVertex(-46,306); 
  curveVertex(-42,267);
  curveVertex(13,279); 
  curveVertex(77,263);
  endShape();
  
  beginShape();
  noStroke();
  fill(204, 179, 141);
  curveVertex(18,247); 
  curveVertex(13,279);
  curveVertex(67,263);
  curveVertex(50,303);
  curveVertex(-34,304); 
  curveVertex(-42,267);
  curveVertex(13,279); 
  curveVertex(77,263);
  endShape();
  fill(104);
  stroke(0);
  quad(20,270,70,260,70,300,20,305);
  fill(80);
  quad(25,275,70,265,70,300,25,304);
  fill(0,0,0,100);
  triangle(20,270,20,305,50,302);
  fill(3);
  quad(30,280,70,270,70,300,30,302);
  fill(99, 96, 96);
  noStroke();
  arc(48, 274, 31, 36, -10, 166);
  noFill();
  stroke(0);
  arc(44, 283, 5,5, 250, 375);
  arc(48, 281, 5,5, 250, 375);
  arc(52, 279, 5,5, 250, 375);

  fill(150);
  quad(-15,295,0,290,0,305,-15,307);
  quad(-15,295,-35,288,-35,303,-15,307);
  quad(-35,288,-15,295,0,290,-26,280);
  noFill();
  stroke(30);
  strokeWeight(2);
  ellipse(-19,288,20,15);
  fill(61, 156, 84);
  ellipse(-21,281,5,10);
  fill(104);
  ellipse(-18,281,5,10);
  ellipse(-13,281,5,10);
  fill(61, 156, 84);
  ellipse(-21,294,10,5);
  ellipse(-10,282,5,10);
  popMatrix();
 pushMatrix();
 translate(31, -1);
 fill(242, 180, 87);
 stroke(87, 77, 62);
 rect(167,-5,5,15);
 fill(128);
 stroke(0);
 rect(157,10,25,15);
 fill(148);
 noStroke();
 rect(160,13,19,9);
 fill(194, 186, 186,100);
 triangle(169,17,161,14,161,22);
 triangle(169,17,178,14,178,22);
 fill(90);
 ellipse(169,17,4,4);
 popMatrix();
  popMatrix();
  
  //rect(106,306,217,0);



commsMachines(24, 62, 0.64);





    popMatrix();

};
var storageroomfloor = function (a,b,c){ 
  /** mightylordjackson: Name@stormytrooper7 **/
 pushMatrix();
  translate(a, b);
  scale(c); 
  
  
var a= 600;
var b = 15;
var c = 0;
fill(92, 101, 109);
beginShape();
vertex(120, 0);
vertex(600, 0);
vertex(600, 600);
vertex(119, 600);
vertex(0, 500);
vertex(0, 150);
endShape(CLOSE);
stroke(112, 105, 105);
fill(126, 118, 86);
  for (var i = 0; i < 6; i++) {
      rect(i * 105, 0, b, a);
      rect(0, i * 105, a, b);
  }
 
      //code
      
//Floor  mightylordJackson
//crates Dream
      
      
      
      
      
      
      
      
      
      //Created by dream
      translate(100, 140);
      var Storage_Boxes = function(x, y, s) {
  /** dream:@DreamWasntTaken **/
  pushMatrix();
  translate(x, y);
  scale(s);

//center big box
fill(128, 179, 124);
stroke(0, 0, 0);
strokeWeight(15);
rect(18,140,209,169,1);
strokeWeight(5);
rect(23,145,199,159);
strokeWeight(2);
line(81,218,24,218);
line(93,250,83,218);
line(221,218,164,218);
line(102,331,164,218);
fill(255, 255, 255);
textSize(8);
text("Side",32,209,50,50);
text("Overside",187,211,50,50);
fill(82, 128, 82);
rect(18,57,210,83);
rect(22,61,200,74);
triangle(227,61,237,198,227,306);

// Side blue Box
var Blue_Box = function(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
  stroke(0, 0, 0);
strokeWeight(8);
fill(145, 208, 242);
rect(-75,115,92,139);
strokeWeight(1);
fill (15, 15, 15);
line(15,124,-65,124);
line(17,248,-65,248);
line(-54,247,-54,125);
line(-54+10,247,-54+10,125);
line(-54+20,247,-54+20,125);
line(-54+30,247,-54+30,125);
line(-54+40,247,-54+40,125);
line(-54+50,247,-54+50,125);
line(-54+60,247,-54+60,125);
stroke(0, 0, 0);
strokeWeight(8);
fill(131, 164, 230);
rect(-75,-47,171,158);
line(19,117,-73,-41);
  popMatrix();
};

Blue_Box(0,-57,1);
// Side red box
strokeWeight(8);
fill(133, 58, 58);
rect(96,-44,173,99);
rect(100,-37,162,87);
fill(168, 98, 98);
rect(231,56,38,164);
line(252,57,252,217);

//gas can
var Gas_Can = function(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
fill(113, 189, 199);
stroke(0, 0, 0);
rect(257,187,45,58);
arc(280,245,44,24, 0, 180);
fill(160, 224, 232);
ellipse(280,189,44,24);
fill(87, 159, 161);
noStroke();
arc(258,254,68,-118,51,86);
strokeWeight(1);
fill(92, 81, 81);
ellipse(280,182,33,20);
popMatrix();
};
Gas_Can(0,0,1);
Gas_Can(16,44,1);

//the small boxes facing the same way
stroke(0, 0, 0);
var Small_Box = function(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
  stroke(0, 0, 0);
strokeWeight(8);
fill(97, 135, 94);
quad(14,74,15,6,69,41,69,114);
fill(42, 92, 44);
quad(122,74,126,6,69,41,69,114);
fill(77, 110, 60);
quad(15,6,70,-21,127,6,68,40);
strokeWeight(1);

quad(18,72,18,13,64,43,65,106);
fill(42, 92, 44);
quad(117,71,120,17,76,43,74,103);
fill(77, 110, 60);
quad(24,6,70,-16,114,5,70,32);
strokeWeight(2);

line(30,49,19,39);
line(63,75,52,67);
line(30,49,32,74);
line(44,84,52,67);
line(33,75,44,85);

line(76,75,117,47);


fill(255, 255, 255);
ellipse(70,26,10,5);
popMatrix();
}; // Code

Small_Box(45,261,1);
Small_Box(16,-3,1.05);
Small_Box(-187,79,0.9);
  popMatrix();
};      
Storage_Boxes(161,108,0.5);

 
 popMatrix();
};

var Gas_Can = function(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
fill(113, 189, 199);
stroke(0, 0, 0);
strokeWeight(8);
rect(257,187,45,58);
arc(280,243,44,24, 0, 180);
noStroke();
fill(160, 224, 232);
ellipse(280,189,44,24);
fill(87, 159, 161);
arc(258,254,68,-118,51,86);
strokeWeight(1);
fill(92, 81, 81);
ellipse(280,182,33,20);
popMatrix();
};
var Small_Box = function(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
  stroke(0, 0, 0);
strokeWeight(8);
fill(97, 135, 94);
quad(14,74,15,6,69,41,69,114);
fill(42, 92, 44);
quad(122,74,126,6,69,41,69,114);
fill(77, 110, 60);
quad(15,6,70,-21,127,6,68,40);
strokeWeight(1);

quad(18,72,18,13,64,43,65,106);
fill(42, 92, 44);
quad(117,71,120,17,76,43,74,103);
fill(77, 110, 60);
quad(24,6,70,-16,114,5,70,32);
strokeWeight(2);

line(30,49,19,39);
line(63,75,52,67);
line(30,49,32,74);
line(44,84,52,67);
line(33,75,44,85);

line(76,75,117,47);


fill(255, 255, 255);
ellipse(70,26,10,5);
popMatrix();
};
var storageRoom = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
/**PotatoDeBato@MashedSaltyPotato**/
storageroomfloor();
//Walls
fill(156, 156, 156);
stroke(156, 156, 156);
quad(0, 150, 0, 110, 120, 0, 120, 30);
strokeWeight(2);
stroke(0, 0, 0);
line(120, 0, 120, 30);
strokeWeight(1);
stroke(156, 156, 156);
rect(121, 0, 360, 40);
//rect(450, 0, 150, 40);
//Black out other parts
fill(0, 0, 0);
stroke(0, 0, 0);
triangle(0, 0, 120, 0, 0, 110);
triangle(0, 600, 0, 500, 120, 600);
//Black and yellow caution
//Yellow lines
strokeWeight(15);
stroke(255, 234, 0);
line(427, 600, 427, 535);
line(530, 535, 427, 535);
line(530, 535, 530, 600);
//Black quads
fill(8, 8, 8);
stroke(0, 0, 0);
strokeWeight(1);
translate(448, 528);
scale(0.5);
quad(0, 0, 20, 0, 0, 30, -20, 30);
translate(50, 0);
quad(0, 0, 20, 0, 0, 30, -20, 30);
translate(50, 0);
quad(0, 0, 20, 0, 0, 30, -20, 30);
translate(50, 0);
quad(0, 0, 20, 0, 0, 30, -20, 30);
rotate(270);
translate(-33, -207);
quad(0, 0, 20, 0, 0, 30, -20, 30);
translate(-50, 0);
quad(0, 0, 20, 0, 0, 30, -20, 30);
translate(-50, 0);
quad(0, 0, 20, 0, 0, 30, -20, 30);
rotate(0);
translate(80, 206);
quad(0, 0, 20, 0, 0, 30, -20, 30);
translate(-50, 0);
quad(0, 0, 20, 0, 0, 30, -20, 30);
translate(-50, 0);
quad(0, 0, 20, 0, 0, 30, -20, 30);
//Small box
scale(2);
rotate(90);
translate(-525, -604.5);
stroke(0, 0, 0);
Small_Box(95, 30, 0.4);
//Gas cans
Gas_Can(-40, -40, 0.5);
Gas_Can(-60, -20, 0.5);
Gas_Can(-90, 10, 0.5);
popMatrix();
};

var personalMap = function(x, y, s) {

pushMatrix();
translate(x*1.00, y*1.33);
scale(s*1.00);

strokeWeight(1);
fill(0, 89, 255, 200);
stroke(235, 235, 235, 200);

//cafe

beginShape();
vertex(x*-0.10, y*-0.90);
vertex(x*0.14, y*-0.90);
vertex(x*0.29, y*-0.78);
vertex(x*0.29, y*-0.49);
vertex(x*0.14, y*-0.38);
vertex(x*-0.10, y*-0.38);
vertex(x*-0.22, y*-0.51);
vertex(x*-0.22, y*-0.80);
vertex(x*-0.10, y*-0.90);
endShape();

//nav

beginShape();
vertex(x*0.96, y*-0.41);
vertex(x*0.96, y*-0.31);
vertex(x*0.93, y*-0.25);
vertex(x*0.83, y*-0.25);
vertex(x*0.83, y*-0.46);
vertex(x*0.92, y*-0.46);
vertex(x*0.96, y*-0.41);
endShape();

//weapons

beginShape();
vertex(x*0.39, y*-0.79);
vertex(x*0.39, y*-0.64);
vertex(x*0.43, y*-0.59);
vertex(x*0.55, y*-0.59);
vertex(x*0.55, y*-0.70);
vertex(x*0.49, y*-0.79);
vertex(x*0.39, y*-0.79);
endShape();

//upper engine

beginShape();
vertex(x*-0.60, y*-0.78);
vertex(x*-0.60, y*-0.56);
vertex(x*-0.77, y*-0.56);
vertex(x*-0.77, y*-0.74);
vertex(x*-0.72, y*-0.78);
vertex(x*-0.60, y*-0.78);
endShape();

//lower engine

beginShape();
vertex(x*-0.60, y*-0.15);
vertex(x*-0.60, y*0.08);
vertex(x*-0.74, y*0.08);
vertex(x*-0.78, y*0.04);
vertex(x*-0.78, y*-0.15);
vertex(x*-0.60, y*-0.15);
endShape();

//reactor

beginShape();
vertex(x*-0.82, y*-0.60);
vertex(x*-0.82, y*-0.52);
vertex(x*-0.76, y*-0.52);
vertex(x*-0.76, y*-0.28);
vertex(x*-0.82, y*-0.28);
vertex(x*-0.82, y*-0.20);
vertex(x*-0.86, y*-0.20);
vertex(x*-0.95, y*-0.27);
vertex(x*-0.95, y*-0.51);
vertex(x*-0.86, y*-0.60);
vertex(x*-0.82, y*-0.60);
endShape();

//medbay


beginShape();
vertex(x*-0.44, y*-0.62);
vertex(x*-0.24, y*-0.62);
vertex(x*-0.24, y*-0.46);
vertex(x*-0.17, y*-0.40);
vertex(x*-0.17, y*-0.36);
vertex(x*-0.39, y*-0.36);
vertex(x*-0.44, y*-0.41);
vertex(x*-0.44, y*-0.62);
endShape();

//security

beginShape();
vertex(x*-0.56, y*-0.53);
vertex(x*-0.60, y*-0.49);
vertex(x*-0.60, y*-0.28);
vertex(x*-0.47, y*-0.28);
vertex(x*-0.47, y*-0.49);
vertex(x*-0.51, y*-0.53);
vertex(x*-0.56, y*-0.53);
endShape();

//electrical

beginShape();
vertex(x*-0.43, y*0.02);
vertex(x*-0.43, y*-0.30);
vertex(x*-0.17, y*-0.30);
vertex(x*-0.17, y*-0.22);
vertex(x*-0.23, y*-0.16);
vertex(x*-0.23, y*-0.06);
vertex(x*-0.30, y*0.02);
vertex(x*-0.43, y*0.02);
endShape();

//storage

beginShape();
vertex(x*-0.17, y*0.06);
vertex(x*-0.17, y*-0.13);
vertex(x*-0.10, y*-0.21);
vertex(x*0.10, y*-0.21);
vertex(x*0.10, y*0.26);
vertex(x*-0.08, y*0.26);
vertex(x*-0.17, y*0.15);
endShape();

//admin

beginShape();
vertex(x*0.13, y*-0.34);
vertex(x*0.32, y*-0.34);
vertex(x*0.32, y*-0.19);
vertex(x*0.28, y*-0.15);
vertex(x*0.13, y*-0.15);
vertex(x*0.13, y*-0.34);
endShape();

//coms

beginShape();
vertex(x*0.13, y*0.03);
vertex(x*0.35, y*0.03);
vertex(x*0.35, y*0.19);
vertex(x*0.31, y*0.23);
vertex(x*0.17, y*0.23);
vertex(x*0.13, y*0.19);
vertex(x*0.13, y*0.03);
endShape();

//shields

beginShape();
vertex(x*0.43, y*-0.18);
vertex(x*0.63, y*-0.18);
vertex(x*0.63, y*-0.05);
vertex(x*0.54, y*0.05);
vertex(x*0.38, y*0.05);
vertex(x*0.38, y*-0.13);
vertex(x*0.43, y*-0.18);
endShape();

//02

beginShape();
vertex(x*0.43, y*-0.54);
vertex(x*0.43, y*-0.36);
vertex(x*0.27, y*-0.36);
vertex(x*0.27, y*-0.45);
vertex(x*0.35, y*-0.51);
vertex(x*0.35, y*-0.54);
vertex(x*0.43, y*-0.54);
endShape();






//HALLWAYS

fill(163, 214, 255, 200);

beginShape();
vertex(x*0.29, y*-0.74);
vertex(x*0.39, y*-0.74);
vertex(x*0.39, y*-0.64);
vertex(x*0.29, y*-0.64);
endShape();

beginShape();
vertex(x*0.47, y*-0.59);
vertex(x*0.47, y*-0.51);
vertex(x*0.43, y*-0.51);
vertex(x*0.43, y*-0.41);
vertex(x*0.56, y*-0.41);
vertex(x*0.56, y*-0.38);
vertex(x*0.46, y*-0.38);
vertex(x*0.46, y*-0.18);
vertex(x*0.54, y*-0.18);
vertex(x*0.54, y*-0.31);
vertex(x*0.83, y*-0.31);
vertex(x*0.83, y*-0.41);
vertex(x*0.71, y*-0.41);
vertex(x*0.71, y*-0.48);
vertex(x*0.53, y*-0.48);
vertex(x*0.53, y*-0.59);
endShape();

beginShape();
vertex(x*-0.22, y*-0.74);
vertex(x*-0.60, y*-0.74);
vertex(x*-0.60, y*-0.64);
vertex(x*-0.41, y*-0.64);
vertex(x*-0.41, y*-0.62);
vertex(x*-0.33, y*-0.62);
vertex(x*-0.33, y*-0.64);
vertex(x*-0.22, y*-0.64);
vertex(x*-0.22, y*-0.74);
endShape();

beginShape();
vertex(x*-0.64, y*-0.56);
vertex(x*-0.64, y*-0.42);
vertex(x*-0.60, y*-0.42);
vertex(x*-0.60, y*-0.32);
vertex(x*-0.64, y*-0.32);
vertex(x*-0.64, y*-0.15);
vertex(x*-0.72, y*-0.15);
vertex(x*-0.72, y*-0.32);
vertex(x*-0.76, y*-0.32);
vertex(x*-0.76, y*-0.42);
vertex(x*-0.72, y*-0.42);
vertex(x*-0.72, y*-0.56);
vertex(x*-0.64, y*-0.56);
endShape();

beginShape();
vertex(x*-0.60, y*-0.08);
vertex(x*-0.60, y*0.02);
vertex(x*-0.54, y*0.02);
vertex(x*-0.54, y*0.16);
vertex(x*-0.17, y*0.16);
vertex(x*-0.17, y*0.06);
vertex(x*-0.35, y*0.06);
vertex(x*-0.35, y*0.02);
vertex(x*-0.43, y*0.02);
vertex(x*-0.43, y*0.06);
vertex(x*-0.45, y*0.06);
vertex(x*-0.45, y*-0.08);
vertex(x*-0.60, y*-0.08);
endShape();

beginShape();
vertex(x*-0.02, y*-0.38);
vertex(x*0.07, y*-0.38);
vertex(x*0.07, y*-0.34);
vertex(x*0.13, y*-0.34);
vertex(x*0.13, y*-0.24);
vertex(x*0.07, y*-0.24);
vertex(x*0.07, y*-0.21);
vertex(x*-0.01, y*-0.21);
vertex(x*-0.01, y*-0.38);
endShape();

beginShape();
vertex(x*0.10, y*-0.10);
vertex(x*0.10, y*-0.00);
vertex(x*0.20, y*-0.00);
vertex(x*0.20, y*0.03);
vertex(x*0.28, y*0.03);
vertex(x*0.28, y*-0.00);
vertex(x*0.38, y*-0.00);
vertex(x*0.38, y*-0.10);
vertex(x*0.10, y*-0.10);
endShape();

fill(255, 255, 255);
textSize(s + 6.89);
text("CAFETERIA", x*-0.10, y*-0.71);
text("ELECTRICAL", x*-0.42, y*-0.24);
text("UPPER ENGINE", x*-0.77, y*-0.69);
text("LOWER ENGINE", x*-0.78, y*-0.01);
text("REACTOR", x*-0.95, y*-0.47);
text("MEDBAY", x*-0.42, y*-0.57);
textSize(s + 5.89);
text("SECURITY", x*-0.62, y*-0.46);
textSize(s + 6.89);
text("STORAGE", x*-0.13, y*-0.04);
text("ADMIN", x*0.16, y*-0.30);
textSize(s + 5.89);
text("COMMUNICATIONS", x*0.09, y*0.20);
textSize(s + 6.89);
text("SHIELDS", x*0.41, y*-0.04);
text("NAVIGATION", x*0.73, y*-0.35);
text("O2", x*0.36, y*-0.50);
text("WEAPONS", x*0.33, y*-0.67);

};
var lightCMUhallway = function(x, y, s) {
/*
var x = -105;
var speed = 2;
*/

/**Created By astronaut321 @openPodBayDoorsHal **/

var doorsSabatoged = false;


var doors = 74;
var downDoors = 23;
pushMatrix();
    translate(x, y);
    scale(s);
//draw= function() {
    
   
strokeWeight(1);   
fill(127, 173, 199);
rect(-105, 79, 339+139, 74);
fill(132, 201, 209);
noStroke();
arc(123, 79, 71, 145, 0, 180);
arc(290, 79, 71, 145, 0, 180);
arc(9, 79, 71, 145, 0, 180);

stroke(127, 199, 199);
line(191, 80, 191, 146);
line(-81, 80, -81, 146);
line(350, 80, 350, 146);


noStroke();
strokeWeight(4);
fill(232, 232, 232);
stroke(0, 0, 0);
rect(369, 79, 26, 74);
strokeWeight(1);
fill(196, 196, 196);
rect(-105, 153, 499, 84);
rect(150, 236, 120, 88);
noStroke();
fill(130, 130, 130);
rect(4, 153, 13, 85);
rect(117, 153, 13, 85);
rect(283, 153, 13, 85);
rect(381, 153, 13, 85);
rect(-105, 153, 13, 85);
rect(-105, 153, 500, 6);

fill(199, 234, 255);
rect(113, 79, 20, 73, 0, 0, 10, 10);
rect(280, 79, 20, 73, 0, 0, 10, 10);

//floor plating
stroke(115, 115, 115);
noFill();



rect(21, 159, 41, 73, 10);
rect(70, 159, 41, 73, 10);
rect(136, 159, 41, 73, 10);
rect(186, 159, 41, 73, 10);
rect(235, 159, 41, 73, 10);
rect(301, 159, 35, 73, 10);
rect(341, 159, 35, 73, 10);
rect(153, 239, 112, 37, 10);
rect(153, 281, 112, 37, 10);

rect(-42, 159, 41, 73, 10);
rect(-87, 159, 41, 73, 10);

for(var l = 21; l<59; l+=6){
line(l, 225, l, 166);

}

for(var l = 76; l<108; l+=6){
line(l, 225, l, 166);

}

for(var l = 141; l<172; l+=6){
line(l, 225, l, 166);

}
for(var l = 192; l<227; l+=6){
line(l, 225, l, 166);

}

for(var l = 241; l<273; l+=6){
line(l, 225, l, 166);

}
for(var l = 307; l<333; l+=6){
line(l, 225, l, 166);

}

for(var l = 347; l<373; l+=6){
line(l, 225, l, 166);

}
for(var l = 244; l<277; l+=7){
line(160, l, 258, l);

}

for(var l = 286; l<316; l+=7){
line(160, l, 258, l);

}

for(var l = -36; l<-1; l+=6){
line(l, 225, l, 166);

}

for(var l = -81; l<-46; l+=6){
line(l, 225, l, 166);

}
stroke(0, 242, 255);
 line(-104, 156, 392, 156);

textFont(createFont("monospace"));
fill(255, 196, 0);
text("CAFETERIA", 200, 98);
stroke(255, 196, 0);
line(367, 103, 200, 103);

fill(255, 0, 0);
text("ENGINE", 146, 124);
stroke(255, 0, 0);
line(185, 129, -103, 129);


noStroke();
fill(199, 234, 255);
rect(113, 79, 20, 73, 0, 0, 10, 10);
rect(280, 79, 20, 73, 0, 0, 10, 10);
rect(0, 79, 20, 73, 0, 0, 10, 10);
strokeWeight(4);
stroke(133, 133, 133);
fill(0, 234, 255);
rect(264, 84, 10, 28, 5);
rect(306, 84, 10, 28, 5);
rect(138, 84, 10, 28, 5);
rect(98, 84, 10, 28, 5);
rect(25, 84, 10, 28, 5);
rect(-17, 84, 10, 28, 5);

strokeWeight(6);

fill(74, 74, 74);
noStroke();
rect(56, 79, 8, 74);
rect(68, 79, 8, 74);
stroke(0, 0, 0);
line(50, 82, 50, 133);
line(82, 82, 82, 136);
noFill();
stroke(0, 0, 0);

arc(27, 136, 45, 28, 0, 90);
arc(105, 136, 45, 28, 90, 180);
line(105, 150, 391, 150);
line(-103, 150, 32, 150);


strokeWeight(1);
stroke(0, 0, 0);
line(113, 142, 133, 142);
line(-1, 142, 19, 142);
line(280, 142, 300, 142);
noStroke();

fill(94, 94, 94);
rect(-105, 70, 498, 10);
rect(-105, 237, 255, 10);
rect(270, 237, 123, 10);
rect(270, 237, 10, 86);
rect(140, 237, 10, 86);
    
//DOORS
/*
rect(-105, 79, 26, doors);
rect(369, 79, 26, doors);
stroke(0, 0, 0);
rect(150, 254, downDoors, 70);
rect(269, 254, 0-downDoors, 70);
arc(downDoors+150, 287, 20, 20, 90, 270);
arc(270-downDoors, 287, 20, 20, 270, 270+180);

x+=speed;
fill(255, 0, 0);
ellipse(x, 150, 30, 30);

if(doorsSabatoged === true && x === 352) {
    speed = -2;
}
if(doorsSabatoged === true && x === -65) {
    speed = 2;
}

keyPressed = function() {
if(keyCode === ENTER) {
    doorsSabatoged = true;
}
else if(keyCode === SHIFT) {
    doorsSabatoged = false;
}
};

if(doorsSabatoged === true && doors < 157){
    doors+=6;
}

if(doorsSabatoged === false && doors > 72) {
    doors-=6;
}
if(doorsSabatoged===true && downDoors < 54) {
    downDoors+=6;
}
if(doorsSabatoged===false && downDoors > 23) {
    downDoors-=6;
}
*/
//};
popMatrix();
};

//These (i.e. beds boxes by the entrance and the vent) were made entirely by DauntlessStudios {
var medBayWallCross = function(x, y, s) {
  /** Author: Name@dauntlessStudios **/
    pushMatrix();
    translate(x, y);
    scale(s);

    
    
    // Code
    noStroke();
    fill(184, 68, 101);
    rect(1, 0, 5, 14);
    rect(-4, 4, 15, 5);
    
    popMatrix();
};
var medBayWallLeft = function(x, y, s) {
    /** Author: Name@dauntlessStudios **/
    pushMatrix();
    translate(x, y);
    scale(s);
    
    // Code
    strokeWeight(2);
    stroke(0, 0, 0);
    fill(167, 209, 207);
    rect(0, 0, 100, 60);
    
    noStroke();
    fill(116, 191, 214);
    rect(1, 41, 98, 10);
    fill(63, 165, 196);
    rect(1, 47, 98, 12);
    
    strokeWeight(2);
    stroke(41, 41, 41);
    noFill();
    line(44, 0, 44, 58);
    line(0, 19, 100, 19);
    line(0, 10, 100, 10);

    line(37, 14, 40, 14);
    line(48, 55, 50, 55);
    
    medBayWallCross(71, 24, 1);

    popMatrix();
};
var medBayWallRight = function(x, y, s) {
    /** Author: Name@dauntlessStudios **/
    pushMatrix();
    translate(x, y);
    scale(s);
    
    // Code
    strokeWeight(2);
    stroke(0, 0, 0);
    fill(167, 209, 207);
    rect(0, 0, 100, 60);
    
    noStroke();
    fill(116, 191, 214);
    rect(1, 41, 98, 10);
    fill(63, 165, 196);
    rect(1, 47, 98, 12);
    
    strokeWeight(2);
    stroke(41, 41, 41);
    noFill();
    line(63, 0, 63, 58);
    line(0, 19, 100, 19);
    line(0, 10, 100, 10);

    line(68, 14, 70, 14);
    line(57, 55, 59, 55);
    
    medBayWallCross(31, 24, 1);

    popMatrix();
};
var vent = function(x, y, s) {
    /** Author: Name@dauntlessStudios **/
    pushMatrix();
    translate(x, y);
    scale(s);

    // Code
    stroke(61, 61, 61);
    strokeWeight(2);
    fill(133, 133, 133);
    rect(0, 0, 25, 20, 1);
    
    noStroke();
    fill(59, 59, 59);
    arc(13, 6, 20, 4, 180, 360);
    arc(13, 10, 20, 4, 180, 360);
    arc(13, 14, 20, 4, 180, 360);
    arc(13, 18, 20, 4, 180, 360);
    popMatrix();
};
var medBayBedRight = function(x, y, s) {
  /** Author: Name@dauntlessStudios **/
    pushMatrix();
    translate(x, y);
    scale(s);

    // Code
    strokeWeight(3);
    stroke(0, 0, 0);
    fill(214, 214, 214);
    rect(11, 14, 42, 33, 1, 1, 1, 15);
    rect(0, 8, 52, 33, 1);
    stroke(0, 0, 0);
    fill(54, 100, 168);
    rect(0, 0, 52, 35, 0, 0, 2, 5);
    noStroke();
    fill(56, 155, 201);
    rect(4, 1, 50, 29, 0, 0, 2, 5);
    
    stroke(112, 111, 112);
    strokeWeight(2);
    fill(140, 176, 194);
    bezier(35, -2, 62, -10, 53, 5, 54, 29);
    bezier(35, -2, 30, 48, 47, 22, 55, 30);
    noStroke();
    fill(232, 232, 232);
    bezier(35, 1, 55, -8, 49, 5, 50, 26);
    bezier(37, -2, 29, 45, 47, 14, 50, 28);
    
    strokeWeight(2);
    stroke(133, 133, 133);
    fill(204, 202, 204);
    beginShape();
    vertex(44, 43);
    vertex(44, 48);
    vertex(49, 52);
    vertex(54, 52);
    vertex(54, 43);
    endShape();
    
    beginShape();
    vertex(48, 45);
    vertex(48, 48);
    vertex(49, 48);
    vertex(51, 48);
    vertex(51, 46);
    endShape();

    popMatrix();
};
var medBayBedLeft = function(x, y, s) {
  /** Author: Name@dauntlessStudios **/
    pushMatrix();
    translate(x, y);
    scale(s);

    // Code
    strokeWeight(3);
    stroke(0, 0, 0);
    fill(214, 214, 214);
    rect(0, 14, 42, 33, 1, 1, 19, 1);
    rect(0, 8, 52, 33, 1);
    stroke(0, 0, 0);
    fill(54, 100, 168);
    rect(0, 0, 52, 35, 0, 0, 2, 5);
    noStroke();
    fill(56, 155, 201);
    rect(-2, 1, 50, 29, 0, 0, 6, 5);
    
    stroke(112, 111, 112);
    strokeWeight(2);
    fill(140, 176, 194);
    bezier(15, -2, -15, -16, 2, 35, 0, 29);
    bezier(16, -2, 18, 29, 23, 32, -1, 30);
    noStroke();
    fill(232, 232, 232);
    bezier(14, -2, -11, -11, 7, 35, 3, 29);
    bezier(13, -2, 16, 9, 21, 32, 4, 26);
    
    strokeWeight(2);
    stroke(133, 133, 133);
    fill(204, 202, 204);
    beginShape();
    vertex(12, 43);
    vertex(12, 48);
    vertex(9, 52);
    vertex(0, 52);
    vertex(0, 43);
    endShape();
    
    beginShape();
    vertex(4, 45);
    vertex(4, 48);
    vertex(6, 48);
    vertex(7, 48);
    vertex(7, 46);
    endShape();

    popMatrix();
};
//}

// This (i.e. medbay scanner) was all made by Tiny252112 {

var Scanner = function (x, y, s) {
  /** Tiny252112@Tiny252112 **/
  pushMatrix();
  translate(x, y);
  scale(s);
  stroke(3, 3, 3);
  strokeWeight(2);
  fill(179, 179, 179);
  //Back bibblybob thing
  ellipse(200, 187, 25, 31);
  fill(201, 201, 201);
  noStroke();
  ellipse(202, 181, 18, 17);
  stroke(5, 5, 5);
  //Scanning circle
  fill(179, 179, 179);
  ellipse(200, 214, 74, 36);
  fill(201, 201, 201);
  ellipse(200, 200, 74, 39);
  fill(99, 219, 151);
  ellipse(200, 200, 60, 28);
  fill(81, 179, 123);
  noStroke();
  ellipse(216, 199, 22, 9);
  ellipse(184, 199, 22, 9);
  ellipse(200, 192, 22, 9);
  ellipse(200, 207, 22, 9);
  stroke(186, 219, 200);
  line(200, 192, 200, 189);
  line(200, 208, 200, 205);
  line(184, 198, 174, 198);
  line(224, 198, 214, 198);
  line(215, 192, 185, 206);
  line(185, 192, 215, 206);
  stroke(0, 0, 0);
  //Left bibblybob thing
  fill(179, 179, 179);
  rotate(20);
  ellipse(217, 141, 21, 35);
  rotate(-20);
  //Right bibblybob thing
  fill(179, 179, 179);
  rotate(-20);
  ellipse(158, 278, 21, 35);
  //Front bibblybob thing
  rotate(20);
  ellipse(200, 226, 27, 39);
  //Shine for the left, middle, and right
  fill(201, 201, 201);
  noStroke();
  ellipse(201, 222, 22, 29);
  ellipse(158, 201, 17, 20);
  ellipse(241, 202, 15, 19);
  popMatrix();
};

//}

// this (i.e. inspect sample) was made completely by Flora {

var INSAMP = function(x, y, s) {
  /** Author: 🌸 Ŧl๏гค 🌸@ Misty333**/
  pushMatrix();
  translate(x, y);
  scale(s);
  
  
  
  
  
  
  
  
  
  
  //start code
  
  strokeWeight(1);
  
  fill(216, 235, 240);
  
 
  pushMatrix();
  
  rotate(35);
  
  
 
pushMatrix();
rotate(-36);
fill(33, 140, 255);
noStroke();
rect(-3,21,11,16,0);
rect(3,35,5,6,0);
rect(6,40,2,2,0);
rect(-7,16,10,18,0);
stroke(0, 0, 0);

popMatrix();

pushMatrix();
rotate(0);
noStroke();
fill(0, 174, 255);

arc(32,31,65,44,236,244);



stroke(0, 0, 0);
popMatrix();

  
  fill(216, 235, 240);
  
  
 
  quad(18, 14, 8, -14, -28, -14, -18, 14); //Main Moniter body
  
  
  
  
  
  
  
  fill(159, 221, 242);
  
  noStroke();
  quad(-18,-16,14,-16,8,-14,-28,-14);
  stroke(0, 0, 0);
  line(11,-16,-18,-16);
  line(-18,-16,-28,-14);
  line(8,-14,-28,-14);
  
  
  stroke(0, 0, 0);
  popMatrix();
  
  
  
  pushMatrix();
  
  rotate(16);
  rect(12,-11,3,30,0);
  
  popMatrix();
  
  
  
 
  
  
 pushMatrix();
 
 rotate(35);
 fill(33, 140, 255);
 quad(14, 11, 7, -11, -24, -11, -16, 11);
 
 popMatrix();
 










pushMatrix();

rotate(36);
noStroke();

arc(18,25,85,17,103,269);
fill(0, 174, 255);
arc(11,25,50,17,31,113);

fill(0, 124, 181);

fill(0, 134, 196);
arc(18,25,85,17,103,269);



fill(0, 116, 240);


arc(-2,25,65,14,59,172);
arc(5,27,65,14,59,172);


fill(0, 174, 255);


arc(18,14,55,39,56,164);



popMatrix();

 



pushMatrix();
fill(196, 225, 255);
rotate(36);


quad(0, 29, 17, 14, -18, 14, -33, 27);

stroke(0, 0, 0);
strokeCap(ROUND);
strokeWeight(-81);
line(18,14,-18,14);
line(18,14,6,24);
line(-34,27,-15,28);
line(-18,14,-34,27);
strokeCap(PROJECT);


popMatrix();
 
 
 
 
 pushMatrix();

rotate(36);
noStroke();
fill(129, 186, 204);
quad(-5, 23, 4, 16, -18, 16, -27, 23);
fill(104, 149, 163);
quad(-24, 25, -4, 25, -3, 23, -27, 23);
quad(4, 16, 3, 19, -4, 25, -5, 23);


popMatrix();
 
  pushMatrix();

rotate(43);
noStroke();

fill(153, 205, 222);
rect(-16,18,3,2,1);
rect(-11,18,3,2,1);
rect(-19,21,2,2,1);
rect(-16,21,3,2,1);
rect(-9,17,3,2,1);
rect(-8,17,3,2,1);
rect(-5,17,3,2,1);
rect(0,16,3,2,1);
rect(-14,21,3,2,1);
rect(-11,21,2,2,1);
rect(-14,18,6,2,1);
rect(-4,17,6,2,1);
rect(-20,22,6,2,1);
rect(-11,20,6,2,1);
rect(-8,21,6,2,1);
rect(-17,19,3,2,1);
rect(-5,19,3,2,1);
rect(-2,19,3,1,1);
rect(-21,24,3,1,1);
rect(-16,23,3,1,1);
rect(-12,23,3,1,1);

stroke(0, 0, 0);
line(-21,27,-2,25);
line(5,18,-2,25);
line(-16,18,-23,26);
line(-21,27,-23,26);
line(5,18,6,16);
line(-16,18,6,16);
popMatrix();
 
 
  pushMatrix();
fill(137, 181, 196);

stroke(0, 0, 0);
rotate(-23);
ellipse(-14,15,6,5);

fill(166, 208, 222);
arc(-14,15,6,5,-132,27);

popMatrix();
 

 
 
 
 pushMatrix();

rotate(11);
fill(216, 235, 240);
quad(-41, -22, -42, -4, -22, -1, -21, -19);
fill(86, 209, 92);
quad(-38, -19, -39, -6, -25, -4, -24, -17);



popMatrix();
 
 
pushMatrix();

rotate(15);
noStroke();
fill(66, 161, 69);
rect(-38,-15,1,10,3);
rect(-28,-14,1,10,3);
rect(-36,-15,2,10,3);
rect(-31,-15,2,10,3);
rect(-33,-15,1,10,3);
popMatrix();
 
 
 
 pushMatrix();
rotate(33);
stroke(212, 225, 255);
line(-2,-6,-3,-7);
line(-4,-6,-3,-7);
line(-4,-6,-5,-7);
line(-6,-6,-5,-7);
line(-6,-6,-7,-7);
line(-8,-6,-7,-7);
line(-8,-6,-9,-7);
line(-10,-6,-9,-7);
line(-10,-6,-11,-7);
line(-12,-6,-11,-7);
line(-12,-6,-13,-7);
line(-14,-6,-13,-7);
line(0,-4,-16,-4);

noFill();

ellipse(-12,2,4,4);
rect(-10,-3,4,8,2);
rect(-3,0,1,1,2);
rect(-1,0,2,1,2);
rect(2,0,2,1,2);
rect(5,0,1,1,2);

ellipse(-12,0,4,4);

rect(-3,3,1,1,2);
rect(-1,3,2,1,2);
rect(4,3,2,1,2);
rect(2,3,1,1,2);



 popMatrix();
 
 stroke(82, 82, 82);
 
 strokeCap(PROJECT);
 line(7,23,7,30);
 line(9,32,7,30);

 
 stroke(110, 110, 110);
 line(9,23,9,30);
 line(6,35,9,30);
 line(6,35,13,46);
 stroke(82, 82, 82);
  line(9,32,9,46);
 
 
 
 
 
 stroke(0, 0, 0);
 line(-22,0,6,21);
 line(-20,2,6,21);
 line(-21,1,-7,12);
 
 
 
 //end code
 
 
 
 
 
 
 
 
  popMatrix();
}; 


//}

/*This part was made by newninja*/
var medbay = function(x, y, s) {
    /** Author:  ПΣЩПIПJΛ @n3wninja **/
    pushMatrix();
    translate(x, y);
    scale(s);
    
    rect(0, 0, 10, 12);
    // Code
    fill(100);
    
    //outline
    beginShape();
    vertex(188, -45);
    vertex(188, 0);
    vertex(275, 0);
    vertex(275, 200);
    vertex (425, 340);
    vertex (425, 425);
    vertex (75, 425);
    vertex(0, 350);
    vertex(0, 0);
    vertex(88, 0);
    vertex(88, -45);
    endShape();
    
    //floor
    strokeWeight(2);
    stroke(66, 63, 63);
    fill(164, 169, 184);
    rect (0, 0, 91.6, 160);
    rect (0, 164, 91.6, 160);
    rect (183, 0, 91.6, 160);
    rect (183, 164, 91.6, 160);
    beginShape();
    vertex(277, 200);
    vertex(279, 390);
    vertex (425, 390);
    vertex(425, 345);
    endShape();
    rect (183, 328, 91.6, 94);
    rect (279, 393, 142, 35);
    beginShape();
    vertex (2, 326);
    vertex (92, 326);
    vertex (92, 425);
    vertex (77, 425);
    vertex (2, 345);
    endShape(CLOSE);
    
    //center floor
    strokeWeight(1);
    fill(143, 148, 161);
    stroke(116, 119, 125);
    rect (92, 37, 91, 10);
    rect (93, 47, 50, 30);
    rect (146, 47, 34, 30);
    rect (93, 80, 30, 70);
    rect (126, 80, 54, 70);
    rect (93, 153, 50, 60);
    rect (146, 153, 34, 60);
    rect (93, 216, 30, 70);
    rect (126, 216, 54, 70);
    rect (93, 289, 55, 80);
    rect (151, 289, 29, 80);
    rect (93, 372, 45, 50);
    rect (141, 372, 39, 50);
    
    //shadows
    noStroke();
    fill(0, 50);
    rect (13, 0, 66, 323);
    rect (196, 0, 66, 160);
    rect (196, 164, 66, 160);
    triangle (262, 260, 262, 393, 407, 393);
    rect (196, 327, 66, 95);
    rect (262, 393, 145, 34);
    beginShape();
    vertex (13, 326);
    vertex (80, 326);
    vertex (80, 425);
    vertex (65, 425);
    vertex (13, 357);
    endShape(CLOSE);
    
    //wall with computer
    stroke(0);
    strokeWeight(5);
    fill(186, 175, 175);
    quad(279, 200, 425, 340, 425, 390, 279, 260);
    noStroke();
    fill(63, 165, 196);
    quad(279, 240, 425, 370, 425, 390, 279, 260);
    fill(116, 191, 214);
    quad(279, 250, 425, 380, 425, 390, 279, 260);
    stroke(50, 90, 117);
    strokeWeight(1.5);
    line(284, 227, 415, 345);
    line(284, 235, 415, 353);
    noStroke();
    
    //boxes by the enterance (by DauntlessStudios)
    medBayWallLeft(0, 0, 0.9);
    medBayWallRight(183, 0, 0.9);
    
    
    pushMatrix();
    scale(0.6);
    drawVent(32, 400);
    popMatrix();
    //beds (by DauntlessStudios)
    medBayBedRight(205, 140, 1.2);
    medBayBedRight(205, 65, 1.2);
    medBayBedLeft(6, 65, 1.2);
    medBayBedLeft(6, 140, 1.2);
    
    //outlines
    
    noFill();
    strokeWeight(10);
    stroke(0, 0, 0);
    beginShape();
    vertex(188, -45);
    vertex(188, 0);
    vertex(275, 0);
    vertex(275, 200);
    vertex (425, 340);
    vertex (425, 425);
    vertex (75, 425);
    vertex(0, 350);
    vertex(0, 0);
    vertex(88, 0);
    vertex(88, -45);
    endShape();
    
    noFill();
    strokeWeight(2);
    stroke(0, 0, 0);
    beginShape();
    vertex(188, -45);
    vertex(188, 0);
    vertex(275, 0);
    vertex(275, 200);
    vertex (425, 340);
    vertex (425, 425);
    vertex (75, 425);
    vertex(0, 350);
    vertex(0, 0);
    vertex(88, 0);
    vertex(88, -45);
    endShape();
    
    //entrance
    stroke(40);
    strokeWeight(1);
    fill(50);
    rect (102, 27, 80, 10);
    rect (102, 29, 80, 6);
    
    for (var i = 102; i < 182; i += 5) {
        line (i, 29, i, 35);
    }
    
    fill(195, 209, 214);
    noStroke();
    rect(93, -10, 10, 60, 2, 2, 0, 0);
    fill(166, 166, 166);
    rect(93, 48, 10, 5);
    stroke(132, 144, 181);
    noFill();
    strokeWeight(1);
    line(93, 30, 96, 30);
    line(96, 30, 96, 40);
    line (93, 40, 96, 40);
    line(93, -2, 96, -2);
    line(96, -2, 96, 8);
    line (93, 8, 96, 8);
    fill(208, 220, 224);
    arc(103, 19, 20, 20, -260, -90);
    fill(186, 200, 204);
    arc(103, 19, 13, 13, -260, -90);
    
    pushMatrix();
    translate (276, 42);
    rotate (180);
    fill(195, 209, 214);
    noStroke();
    rect(93, -10, 10, 60, 2, 2, 2, 2);
    fill(166, 166, 166);
    rect(93, -10, 10, 5);
    stroke(132, 144, 181);
    noFill();
    strokeWeight(1);
    line(93, 30, 96, 30);
    line(96, 30, 96, 40);
    line (93, 40, 96, 40);
    line(93, -2, 96, -2);
    line(96, -2, 96, 8);
    line (93, 8, 96, 8);
    fill(208, 220, 224);
    arc(103, 19, 20, 20, -260, -90);
    fill(186, 200, 204);
    arc(103, 19, 13, 13, -260, -90);
    popMatrix();
    
    stroke(20);
    fill(50);
    rect (93, - 47, 10, 38);
    stroke(0);
    fill(50);
    rect (93, - 30, 10, 20);
    strokeWeight(1);
    fill(148, 172, 214);
    arc (100, -30, 6, 25, -180, 0);
    
    stroke(20);
    fill(50);
    rect (173, - 47, 10, 38);
    stroke(0);
    fill(50);
    rect (173, - 30, 10, 20);
    strokeWeight(1);
    fill(148, 172, 214);
    arc (177, -30, 6, 25, -180, 0);
    
    pushMatrix();
    translate(106, -44);
    stroke(70);
    fill(150);
    beginShape();
    vertex(5, 0);
    vertex (60, 0);
    vertex (65, 5);
    vertex (65, 30);
    vertex(60, 35);
    vertex(5, 35);
    vertex(0, 30);
    vertex(0, 5);
    vertex(5, 0);
    endShape();
    
    fill(130);
    noStroke();
    rect(5, 3, 55, 3, 10, 10, 0, 0);
    rect(3, 8, 59, 3, 10, 10, 0, 0);
    rect(3, 13, 59, 3, 10, 10, 0, 0);
    rect(3, 18, 59, 3, 10, 10, 0, 0);
    rect(3, 23, 59, 3, 10, 10, 0, 0);
    rect(5, 28, 55, 3, 10, 10, 0, 0);
    popMatrix();
    
    pushMatrix();
    translate(106, -9);
    strokeWeight(5);
    stroke(201, 96, 96);
    fill(150);
    beginShape();
    vertex(5, 0);
    vertex (60, 0);
    vertex (65, 5);
    vertex (65, 30);
    vertex(60, 35);
    vertex(5, 35);
    vertex(0, 30);
    vertex(0, 5);
    vertex(5, 0);
    endShape();
    
    fill(130);
    noStroke();
    rect(5, 3, 55, 3, 10, 10, 0, 0);
    rect(3, 8, 59, 3, 10, 10, 0, 0);
    rect(3, 13, 59, 3, 10, 10, 0, 0);
    rect(3, 18, 59, 3, 10, 10, 0, 0);
    rect(3, 23, 59, 3, 10, 10, 0, 0);
    rect(5, 28, 55, 3, 10, 10, 0, 0);
    popMatrix();
    
    // wires
    stroke(92, 68, 3);
    noFill();
    beginShape();
    vertex(304, 370);
    bezierVertex(324, 340, 350, 375, 375, 350);
    vertex(375, 335);
    vertex(365, 325);
    vertex(365, 330);
    vertex(380, 345);
    vertex(380, 350);
    bezierVertex(324, 381, 350, 352, 300, 375);
    endShape();
    
    //inspect sample (by Flora)
    pushMatrix();
    rotate(6);
    INSAMP (392, 265, 0.74);
    popMatrix();
    
    // scanner (by Tiny252112)
    Scanner (125, 225, 0.75);
    
    popMatrix();
};


var drawEngine = function(x, y, s) {
    /** Created By: |-VEXCESS-| **/
    pushMatrix();
        translate(x, y);
        scale(s/325);
        translate(-9, -21);
        
        //main body
        stroke(0, 0, 0);
        strokeWeight(2);
        rectMode(LEFT);
        fill(155, 100, 90);
        rect(10, 57, 267, 193);
        
        fill(0, 0, 0);
        rect(280, 60, 15, 10);
        
        noStroke();
        fill(0, 0, 0);
        ellipse(273, 153, 105, 194);
        fill(155, 100, 90);
        ellipse(271, 153, 105, 193);
        
        fill(205, 165, 155);
        rect(64, 79, 195, 14);

        noFill();
        strokeCap(SQUARE);
        strokeWeight(6);
        stroke(0, 0, 0);
        arc(267, 153, 12, 190, 90, 270);
        strokeWeight(4);
        stroke(40, 200, 200);
        arc(267, 153, 12, 190, 90, 270);
        stroke(171, 255, 255);
        arc(267, 153, 12, 190, 133, 245);
        
        strokeWeight(1.5);
        stroke(0, 0, 0);
        arc(275, 153, 12, 190, 90, 270);
        
        //shadow under bottom rail
        noStroke();
        fill(0, 0, 0, 70);
        rect(90, 213, 185, 36);
        arc(275, 213, 71, 71, 0, 90);
        
        //the box
        stroke(0, 0, 0);
        strokeWeight(2);
        fill(125, 155, 150);
        rect(11, 170, 78, 23);
        fill(90, 120, 120);
        rect(11, 193, 78, 22);
        fill(70, 96, 90);
        rect(11, 215, 78, 85);
        fill(90, 125, 120);
        quad(90, 193, 90, 145, 106, 157, 107, 203);
        fill(90, 130, 130);
        triangle(90, 193, 90, 216, 107, 203);
        fill(70, 90, 90);
        quad(90, 216, 90, 300, 106, 286, 107, 203);
        
        //stuff on the box
        noFill();
        stroke(80, 105, 100);
        rect(13, 205, 24, 8);
        rect(44, 195, 13, 18);
        stroke(40, 50, 50);
        rect(63, 205, 22, 8, 2);
        
        stroke(90, 60, 55);
        line(75, 211, 76, 261);
        line(63, 263, 76, 261);
        
        stroke(25, 90, 30);
        line(69, 209, 72, 208);
        line(69, 209, 69, 266);
        line(63, 267, 69, 266);
        
        stroke(45, 60, 90);
        line(78, 208, 81, 212);
        line(82, 231, 81, 212);
        bezier(82, 230, 80, 235, 95, 261, 62, 258);
        
        fill(130, 150, 150);
        stroke(0, 0, 0);
        strokeWeight(3);
        beginShape();
        vertex(19,239);
        vertex(57,239);
        vertex(63,280);
        vertex(26,280);
        vertex(19,276);
        vertex(19,239);
        endShape(CLOSE);
        noFill();
        strokeWeight(2);
        stroke(50, 60, 60);
        line(20,238, 24,280);
        arc(55, 259, 10, 30, 90, 250);
        noStroke();
        fill(10, 20, 10);
        quad(24,244, 27,275, 48,275, 44,244);
        fill(0, 130, 0);
        ellipse(29, 254, 3, 3);
        ellipse(34, 254, 3, 3);
        ellipse(39, 254, 3, 3);
        ellipse(30, 259, 3, 3);
        ellipse(35, 259, 3, 3);
        ellipse(31, 264, 3, 3);
        ellipse(36, 264, 3, 3);
        ellipse(41, 264, 3, 3);
        fill(10, 20, 10);
        stroke(125, 125, 125);
        ellipse(40, 260, 7, 5);
        ellipse(49, 260, 5, 5);
        
        //outer clamp things
        strokeWeight(2);
        stroke(55, 35, 35);
        fill(120, 70, 70);
        beginShape();
        curveVertex(265,81);
        curveVertex(266,80);
        curveVertex(282,83);
        curveVertex(292,91);
        curveVertex(291,98);
        curveVertex(278,95);
        curveVertex(247,98);
        curveVertex(241,93);
        curveVertex(246,84);
        curveVertex(264,80);
        endShape(CLOSE);
        
        beginShape();
        curveVertex(255,193);
        curveVertex(256,194);
        curveVertex(273,193);
        curveVertex(289,188);
        curveVertex(294,191);
        curveVertex(278,209);
        curveVertex(255,213);
        curveVertex(242,207);
        curveVertex(245,196);
        curveVertex(255,194);
        endShape(CLOSE);
        
        //inner clamp things
        noStroke();
        fill(155, 100, 90);
        beginShape();
        curveVertex(265,82);
        curveVertex(266,82);
        curveVertex(282,85);
        curveVertex(292,93);
        curveVertex(289,94);
        curveVertex(278,90);
        curveVertex(253,92);
        curveVertex(248,85);
        curveVertex(264,82);
        endShape(CLOSE);
        
        beginShape();
        curveVertex(255,195);
        curveVertex(256,196);
        curveVertex(273,195);
        curveVertex(289,190);
        curveVertex(292,191);
        curveVertex(278,200);
        curveVertex(255,205);
        curveVertex(247,202);
        curveVertex(248,197);
        curveVertex(255,196);
        endShape(CLOSE);
        
        //rail outline1
        noFill();
        stroke(0, 0, 0);
        strokeWeight(9);
        line(296, 65, 325, 65);
        arc(320, 74, 18, 18, -90, 0);
        line(329, 70, 329, 254);
        
        //rails1
        stroke(185, 135, 70);
        strokeWeight(3);
        line(296, 65, 325, 65);
        arc(320, 74, 18, 18, -90, 0);
        line(329, 70, 329, 254);
        
        //satellite dish on box
        stroke(0, 0, 0);
        fill(0, 0, 0);
        beginShape();
        curveVertex(98,283);
        curveVertex(100,284);
        curveVertex(93,273);
        curveVertex(95,255);
        curveVertex(100,246);
        curveVertex(113,250);
        curveVertex(117,255);
        curveVertex(122,267);
        curveVertex(120,278);
        curveVertex(100,284);
        endShape(CLOSE);
        strokeWeight(6);
        line(105, 264, 127, 247);
        line(112, 272, 127, 247);
        strokeWeight(2);
        fill(60, 70, 70);
        ellipse(130, 244, 7, 7);
        fill(35, 40, 50);
        ellipse(107, 262, 10, 31);
        fill(45, 50, 55);
        beginShape();
        curveVertex(98,283);
        curveVertex(98,283);
        curveVertex(94,273);
        curveVertex(94,255);
        curveVertex(100,246);
        curveVertex(112,250);
        curveVertex(106,255);
        curveVertex(105,264);
        curveVertex(112,279);
        curveVertex(100,284);
        endShape(CLOSE);
        fill(145, 145, 145);
        beginShape();
        vertex(105,230);
        vertex(117,224);
        vertex(125,247);
        vertex(119,253);
        vertex(112,249);
        vertex(106,231);
        endShape(CLOSE);
        fill(33, 33, 33);
        stroke(184, 0, 0);
        beginShape();
        vertex(110,232);
        vertex(115,230);
        vertex(121,245);
        vertex(116,248);
        endShape(CLOSE);
        stroke(65, 70, 85);
        line(102, 257, 105, 273);
        line(102, 257, 107, 249);
        line(102, 257, 96, 257);
        line(99, 267, 98, 257);
        line(102, 251, 98, 257);
        line(98, 252, 96, 257);
        
        //engine front light
        strokeWeight(2);
        stroke(15, 95, 140);
        fill(20, 215, 215);
        ellipse(321, 158, 12, 66);
        noStroke();
        fill(230, 255, 255);
        ellipse(322, 146, 7, 35);
        
        //other lights
        strokeWeight(2);
        stroke(15, 95, 140);
        fill(20, 215, 215);
        beginShape();
        vertex(289,71);
        vertex(296,78);
        vertex(304,91);
        vertex(311,113);
        vertex(297,89);
        vertex(281,68);
        endShape(CLOSE);
        
        beginShape();
        vertex(277,101);
        vertex(288,104);
        vertex(296,108);
        vertex(304,115);
        vertex(311,127);
        vertex(300,119);
        vertex(287,112);
        vertex(277,109);
        endShape(CLOSE);
        
        beginShape();
        vertex(276,138);
        vertex(291,138);
        vertex(304,140);
        vertex(308,142);
        vertex(308,144);
        vertex(298,147);
        vertex(276,147);
        endShape(CLOSE);
        
        beginShape();
        vertex(277,176);
        vertex(291,171);
        vertex(304,165);
        vertex(312,163);
        vertex(312,166);
        vertex(305,172);
        vertex(288,182);
        vertex(281,183);
        vertex(278,182);
        vertex(276,179);
        endShape(CLOSE);
        
        beginShape();
        vertex(285,223);
        vertex(291,218);
        vertex(301,208);
        vertex(313,192);
        vertex(315,192);
        vertex(313,199);
        vertex(301,223);
        vertex(289,234);
        vertex(286,236);
        vertex(283,232);
        endShape(CLOSE);
        
        noStroke();
        fill(230, 255, 255);
        beginShape();
        vertex(289,73);
        vertex(296,80);
        vertex(304,93);
        vertex(311,111);
        vertex(297,84);
        vertex(282,68);
        endShape(CLOSE);
        
        beginShape();
        vertex(277,104);
        vertex(288,107);
        vertex(296,111);
        vertex(304,118);
        vertex(311,127);
        vertex(300,117);
        vertex(289,111);
        vertex(279,108);
        endShape(CLOSE);
        
        beginShape();
        vertex(277,141);
        vertex(291,142);
        vertex(304,143);
        vertex(308,143);
        vertex(308,142);
        vertex(298,145);
        vertex(277,146);
        endShape(CLOSE);
        
        beginShape();
        vertex(277,177);
        vertex(291,172);
        vertex(304,166);
        vertex(312,164);
        vertex(311,166);
        vertex(305,169);
        vertex(288,179);
        vertex(281,180);
        vertex(279,176);
        vertex(277,179);
        endShape(CLOSE);
        
        beginShape();
        vertex(285,225);
        vertex(291,219);
        vertex(301,209);
        vertex(313,193);
        vertex(314,191);
        vertex(313,194);
        vertex(301,217);
        vertex(289,229);
        vertex(287,230);
        vertex(284,230);
        endShape(CLOSE);
        
        //rail outline 2
        noFill();
        stroke(0, 0, 0);
        strokeWeight(10);
        line(107, 221, 329, 221);
        for(var i = 0; i < 6; i++){
            line(142+i*32.2, 222, 142+i*32.2, 254);
        }
        
        //rails 2
        stroke(185, 135, 70);
        strokeWeight(3);
        line(107, 221, 329, 221);
        for(var i = 0; i < 6; i++){
            line(142+i*32.2, 222, 142+i*32.2, 254);
        }
        
        //grate/vent thing
        stroke(50, 45, 40);
        strokeWeight(2);
        fill(85, 105, 95);
        arc(106, 110, 8, 69, 100, 260);
        line(106, 75, 193, 75);
        line(106, 144, 193, 144);
        
        noStroke();
        fill(85, 105, 95);
        arc(190, 110, 8, 69, 93, 260);
        fill(60, 80, 85);
        rect(105, 76, 88, 10, 4);
        fill(40, 60, 60);
        rect(105, 84, 88, 2);
        fill(125, 120, 90);
        rect(105, 85, 81, 44);
        fill(161, 159, 138);
        rect(105, 93, 81, 8);
        fill(90, 85, 65);
        rect(105, 129, 81, 14);
        
        strokeWeight(2);
        noFill();
        stroke(50, 45, 40);
        arc(194, 110, 8, 69, 100, 260);
        stroke(70, 55, 40);
        for(var i = 0; i < 7; i++){
            arc(128+i*8.5, 110, 8, 69, 112, 225);
        }
        
        for(var i = 0; i < 5; i++){
            noStroke();
            fill(40, 60, 50);
            rect(105-sin(i*40)*3, 81+i*12.5, 13, 2);
            fill(110, 125, 110);
            rect(105-sin(i*40)*3, 83+i*12.5, 11, 2);
            fill(85, 105, 95);
            rect(105-sin(i*40)*2, 85+i*12, 11, 10);
            
            stroke(15, 95, 140);
            fill(230, 255, 255);
            ellipse(115-sin(i*40)*2, 88+i*12.5, 4, 9);
            
            pushMatrix();
                translate(295, 0);
                scale(-1, 1);
            
                noStroke();
                fill(40, 60, 50);
                rect(104+sin(i*40)*3, 81+i*12.5, 13, 2);
                fill(110, 125, 110);
                rect(105+sin(i*40)*3, 83+i*12.5, 11, 2);
                fill(85, 105, 95);
                rect(105+sin(i*40)*2, 85+i*12, 11, 10);
                
                stroke(15, 95, 140);
                fill(230, 255, 255);
                ellipse(115+sin(i*40)*2, 88+i*12.5, 4, 9);
            popMatrix();
        }
        
        //pipe on top of body
        noStroke();
        fill(30, 30, 30);
        rect(81, 54, 150, 18, 10);
        rect(81, 59, 150, 13, 1);
        rect(81, 49, 30, 18, 10);
        fill(90, 80, 70);
        rect(83, 56, 146, 10, 10);
        rect(83, 50, 26, 20, 10);
        fill(70, 60, 50);
        rect(83, 64, 146, 6, 1);
        rect(108, 60, 2, 7, 2);
        rect(128, 58, 2, 9, 2);
        rect(159, 58, 2, 9, 2);
        rect(197, 60, 2, 9, 2);
        fill(30, 30, 30);
        rect(99, 54, 10, 2, 2);
        
        //backbase
        strokeWeight(2);
        stroke(40, 25, 20);
        fill(85, 45, 45);
        beginShape();
        vertex(11,22);
        vertex(38,24);
        vertex(48,36);
        vertex(63,47);
        vertex(70,58);
        vertex(69,72);
        vertex(66,86);
        vertex(65,103);
        vertex(68,132);
        vertex(66,170);
        vertex(10,170);
        vertex(11,73);
        endShape(CLOSE);
        fill(100, 50, 50);
        beginShape();
        vertex(11,22);
        vertex(38,24);
        vertex(48,36);
        vertex(57,45);
        vertex(54,58);
        vertex(49,72);
        vertex(53,86);
        vertex(42,103);
        vertex(59,132);
        vertex(56,170);
        vertex(10,170);
        vertex(11,73);
        endShape(CLOSE);
        noStroke();
        fill(115, 70, 70);
        rect(10, 65, 40, 59, 10);
        fill(85, 45, 45);
        stroke(40, 25, 20);
        arc(64, 100, 30, 142, 105, 235);
        
        stroke(30, 30, 30);
        fill(70, 60, 50);
        beginShape();
            vertex(11,23);
            vertex(31,22);
            curveVertex(46,37);
            vertex(49,71);
            vertex(30,73);
            vertex(12,68);
            vertex(10,29);
            vertex(13,22);
            vertex(29,22);
        endShape(CLOSE);
        noStroke();
        fill(90, 80, 70);
        beginShape();
            vertex(10,24);
            vertex(30,22);
            curveVertex(45,37);
            vertex(49,68);
            vertex(39,71);
            vertex(34,51);
            vertex(15,34);
            vertex(23,42);
            vertex(15,35);
            vertex(14,30);
            vertex(15,23);
            vertex(29,23);
        endShape(CLOSE);
        strokeWeight(2);
        stroke(70, 60, 50);
        line(33, 23, 19, 56);
        line(48, 44, 27, 66);
        
        //pipe on base
        stroke(45, 40, 40);
        fill(70, 80, 80);
        beginShape();
        vertex(11,62);
        vertex(23,62);
        vertex(29,64);
        vertex(36,67);
        vertex(38,72);
        vertex(36,78);
        vertex(30,80);
        vertex(11,78);
        endShape(CLOSE);
        noStroke();
        fill(100, 115, 110);
        beginShape();
        vertex(11,63);
        vertex(23,63);
        vertex(29,65);
        vertex(36,68);
        vertex(37,72);
        vertex(36,75);
        vertex(30,75);
        vertex(21,71);
        vertex(11,70);
        endShape(CLOSE);
        stroke(70, 80, 80);
        line(21, 63, 17, 72);
        line(35, 67, 30, 77);
        
        //pipe from back panel to box 2 (grey)
        noStroke();
        fill(50, 50, 50);
        rect(54, 110, 33, 30, 15);
        rect(65, 113, 25, 65, 25);
        fill(70, 80, 80);
        rect(56, 112, 29, 26, 15);
        rect(67, 114, 21, 62, 25);
        fill(100, 110, 110);
        beginShape();
        vertex(64,113);
        vertex(74,113);
        vertex(81,115);
        vertex(87,122);
        vertex(87,128);
        vertex(87,168);
        vertex(81,171);
        vertex(75,170);
        vertex(74,169);
        vertex(73,152);
        vertex(74,137);
        vertex(75,130);
        vertex(71,126);
        vertex(65,126);
        vertex(62,122);
        vertex(62,116);
        endShape(CLOSE);
        noFill();
        stroke(70, 80, 80);
        line(69, 165, 80, 165);
        arc(77, 153, 27, 15, -120, -60);
        arc(78, 149, 27, 15, -120, -50);
        line(74, 135, 86, 122);
        line(68, 133, 74, 118);
        
        //pipe from base to box
        noStroke();
        fill(55, 35, 30);
        rect(15, 117, 23, 63, 60);
        rect(15, 164, 56, 19, 60);
        rect(47, 170, 25, 19, 7);
        fill(70, 60, 50);
        rect(17, 119, 19, 59, 60);
        rect(17, 166, 52, 15, 60);
        rect(49, 170, 21, 17, 7);
        fill(90, 80, 70);
        rect(22, 119, 13, 51, 60);
        rect(22, 166, 46, 5, 60);
        rect(54, 169, 15, 14, 3);
        noFill();
        stroke(70, 60, 50);
        line(18, 139, 29, 138);
        arc(28, 149, 20, 15, 50, 130);
        arc(61, 181, 27, 15, -130, -50);
        
        //pipe on main body
        noStroke();
        fill(35, 20, 15);
        rect(107, 189, 50, 24);
        rect(107, 189, 115, 24, 85);
        fill(70, 60, 50);
        rect(107, 191, 50, 20);
        rect(107, 191, 113, 20, 85);
        fill(90, 80, 70);
        rect(107, 199, 50, 12);
        rect(107, 198, 112, 13, 85);
        noFill();
        stroke(70, 60, 50);
        arc(140, 201, 10, 26, -11, 51);
        arc(152, 201, 35, 26, -10, 20);
        arc(188, 201, 20, 26, -13, 51);
        
        //pipe of body grey
        stroke(50, 50, 50);
        fill(65, 75, 75);
        beginShape();
        curveVertex(109,180);
        curveVertex(139,184);
        curveVertex(168,181);
        curveVertex(172,168);
        curveVertex(183,164);
        curveVertex(196,164);
        curveVertex(237,165);
        curveVertex(242,169);
        curveVertex(241,172);
        curveVertex(232,173);
        curveVertex(194,173);
        curveVertex(186,174);
        curveVertex(181,180);
        curveVertex(176,189);
        curveVertex(146,193);
        curveVertex(111,195);
        curveVertex(107,188);
        curveVertex(110,185);
        curveVertex(140,184);
        endShape(CLOSE);
        noStroke();
        fill(105, 115, 115);
        beginShape();
        curveVertex(109,181);
        curveVertex(139,185);
        curveVertex(168,182);
        curveVertex(172,169);
        curveVertex(183,165);
        curveVertex(196,165);
        curveVertex(237,166);
        curveVertex(241,169);
        curveVertex(240,169);
        curveVertex(232,169);
        curveVertex(194,169);
        curveVertex(186,169);
        curveVertex(175,171);
        curveVertex(171,186);
        curveVertex(146,189);
        curveVertex(112,191);
        curveVertex(108,189);
        curveVertex(111,186);
        curveVertex(140,185);
        endShape(CLOSE);
        stroke(65, 75, 75);
        line(114, 186, 114, 194);
        line(137, 186, 138, 193);
        line(198, 166, 197, 172);
        line(230, 165, 230, 168);
    popMatrix();
};//By |-VEXCESS-|
var EngineFloor = function(x, y, s, trueOrFalse) {
    /**Author ꘘລԺల ລຟລɎ ッ@FadeAway Edited by The Coding Legend**/
    pushMatrix();
        translate(x, y);
        scale(s);
        //squares
        for(var i = 0; i < 231; i += 41) {
            for (var f = 0; f < 217; f += 41) {
                strokeWeight(2);
                stroke(82, 73, 67);
                fill(93, 89, 84);
                rectMode(CENTER);
                rect(x + i, y + f, 40, 40);
                noStroke();
                fill(80, 77, 69);
                rect(x+11 + i , y+0 + f, 3, 12);
                rect(x+-12 + i , y+0 + f, 3, 12);
            }
            
        }
        //takes hides of the squares
        noStroke();
        fill(0, 0, 0);
        if (trueOrFalse) {
            triangle(x+-75, y+113, x+-16, y+-16, x+54, y+-17);
        } else {
            triangle(x-21, y+226, x+-21, y+170, x+38, y+226);
        }
    popMatrix();
};//By ꘘລԺల ລຟລɎ ッ
var drawUpperEngine = function(x, y, s) {
    /**Author: The Coding Legend**/
    pushMatrix();
    
    translate(x, y);
    scale(s);
    //Engine floor
    
    EngineFloor(10, 10, 1.9, true);
    //Tubes
    rectMode(CENTER);
    fill(171, 124, 52);
    rect(223, 305, 460, 15, 10);
    rect(223, 135, 460, 15, 10);
    //Bottom set
    fill(147, 133, 115);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(-270, -170);
    //Top set
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(-270, 170);
    //Vent
    pushMatrix();
    scale(0.9);
    rectMode(CORNER);
    drawVent(370, 60);
    popMatrix();
    rectMode(CENTER);
    //Walls
    stroke(0, 0, 0);
    fill(115, 111, 102);
    strokeWeight(1.5);
    rect(250, 0, 300, 70);
    quad(100, -13, 100, 35, 16, 111, -13, 90);
    //Small shadow in the corner
    fill(81, 78, 68);
    noStroke();
    rect(393, 29, 17, 10);
    //Metal thing
    strokeWeight(10);
    stroke(60, 64, 63);
    line(300, 30, 300, -13);
    line(300, 5, 320, 5);
    line(320, 5, 320, -13);
    //Wires (I think)
    strokeWeight(5);
    stroke(31, 28, 22);
    line(340, -13, 343, 15);
    line(356, -13, 353, 7);
    //Mop
    strokeWeight(8);
    stroke(84, 83, 76);
    line(260, -13, 265, 23);
    rotate(-15);
    stroke(175, 172, 163);
    ellipse(240, 97, 20, 8);
    rotate(15);
    triangle(245, 34, 248, 37, 242, 38);
    //Other Wires
    stroke(0, 0, 0);
    noFill();
    beginShape();
        curveVertex(97, 52);
        curveVertex(26, 79);
        curveVertex(100, 144);
        curveVertex(497, 227);
    endShape();
    translate(12, 2);
    beginShape();
        curveVertex(-78, 52);
        curveVertex(15, 79);
        curveVertex(100, 144);
        curveVertex(497, 227);
    endShape();
    translate(-12, -15);
    //Ellipse thing
    stroke(0, 0, 0);
    strokeWeight(1);
    fill(173, 173, 173);
    ellipse(62, 57, 15, 25);
    //Wires attached to box
    stroke(255, 213, 0);
    strokeWeight(3);
    line(200, 30, 210, 30);
    line(226, -13, 210, 30);
    //Box
    stroke(0, 0, 0);
    rect(190, 30, 20, 20);
    //Drawing engine
    drawEngine(0, 100, 270);
    popMatrix();
};
var drawLowerEngine = function(x, y, s) {
    /**Author: The Coding Legend**/
    pushMatrix();
    translate(x, y);
    scale(s);
    background(0, 0, 0);
    //Engine floor
    EngineFloor(10, 10, 1.9, false);
    //Tubes
    fill(171, 124, 52);
    rect(180, 305, 460, 15, 10);
    rect(180, 135, 460, 15, 10);
    //Bottom set
    fill(147, 133, 115);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(-270, -170);
    //Top set
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(-270, 170);
    //Vent
    scale(0.5);
    translate(380, 690);
    fill(179, 179, 179);
    stroke(0, 0, 0);
    strokeWeight(3);
    rect(350, 50, 60, 50, 15);
    stroke(135, 135, 135);
    translate(0, -3);
    line(329, 38, 371, 38);
    translate(0, 10);
    line(329, 38, 371, 38);
    translate(0, 10);
    line(329, 38, 371, 38);
    translate(0, 10);
    line(329, 38, 371, 38);
    translate(-380, -690);
    scale(2);
    //Walls
    stroke(0, 0, 0);
    fill(115, 111, 102);
    strokeWeight(1.5);
    rect(64, 0, 150, 70);
    rect(325, 0, 150, 70);
    //Box
    fill(153, 153, 153);
    rect(130, 20, 15, 12);
    //Black wire
    strokeWeight(4);
    line(270, -13, 273, 20);
    //IKD What. Ladder?
    fill(78, 76, 63);
    stroke(78, 76, 63);
    rect(315, -13, 20, 89);
    stroke(95, 94, 82);
    strokeWeight(6);
    beginShape();
        vertex(325, -13);
        vertex(300, 0);
        vertex(325, 10);
        vertex(300, 28);
    endShape();
    strokeWeight(7);
    stroke(78, 74, 53);
    line(300, -13, 300, 30);
    line(330, -13, 330, 30);
    translate(-240, 0);
    fill(78, 76, 63);
    stroke(78, 76, 63);
    rect(315, -13, 20, 85);
    stroke(95, 94, 82);
    strokeWeight(6);
    beginShape();
        vertex(325, -13);
        vertex(300, 0);
        vertex(325, 10);
        vertex(300, 28);
    endShape();
    strokeWeight(8);
    stroke(78, 74, 53);
    line(300, -13, 300, 30);
    line(330, -13, 330, 30);
    translate(240, -10);
    //Lines
    stroke(122, 122, 122);
    strokeWeight(5);
    for (var i = 0; i < 5; i++) {
        stroke(94, 108, 115);
        line(345 + i * 3, -13, 345 + i * 3, 40);
        stroke(102, 102, 102);
        line(345 + i * 6, -13, 345 + i * 6, 41);
        stroke(54, 52, 54);
        line(345 + i * 7, -13, 345 + i * 7, 41);
    }
    noStroke();
    fill(92, 89, 83);
    rect(29, -13, 54, 112.5);
    //Drawing engine
    drawEngine(0, 100, 270);
    popMatrix();
};

var drawDarkCorridor = function(x, y, s) {
    
    pushMatrix();
    translate(x, y);
    scale(s, s);
    
    rectMode(CENTER);
    
    strokeWeight(0.5);
    stroke(71, 61, 46);
    fill(148, 135, 115);
    rect(x, y+(s*48.3333*0.2), s*128, s*48.3333);
    rect(x+(s*0), y+(s*48.3333*-0.2197), s*134, s*9);
    rect(x, y+(s*48.3333*1.2), s*128, s*48.3333);
    rect(x, y+((s*48.3333*2.1)), s*128, s*48.3333);
    
    rect(x, y+((s*48.3333*3)), s*128, s*48.3333);
    rect(x, y+((s*48.3333*4)), s*128, s*48.3333);
    rect(x, y+((s*48.3333*4.9)), s*128, s*48.3333);
    
    rect(x, y+((s*48.3333*5.85)), s*128, s*48.3333);
    rect(x, y+((s*48.3333*6.85)), s*128, s*48.3333);
    rect(x, y+((s*48.3333*7.8)), s*128, s*48.3333);
    
    rect(x+((s*48.3333*1.83)), y+((s*48.3333*3.953)), s*48.3333, s*128);
    rect(x+((s*48.3333*2.83)), y+((s*48.3333*3.953)), s*48.3333, s*128);
    
    rect(x+((s*48.3333*-1.83)), y+((s*48.3333*3.953)), s*48.3333, s*128);
    rect(x+((s*48.3333*-2.83)), y+((s*48.3333*3.953)), s*48.3333, s*128);
    
    fill(103, 83, 120);
    stroke(94, 76, 110);
    
    textSize(s*19);

    rect(x+((s*48.3333*-2.93)), y+((s*48.3333*3.231)), s*25.5, s*40, 3);
    rect(x+((s*48.3333*-2.93)), y+((s*48.3333*4.727)), s*25.5, s*40, 3);
    text("REACTOR", x+(s*-160), y+(s*199));
    
    textSize(s*18.5);
    
    fill(77, 120, 90);
    stroke(73, 115, 85);
    rect(x+((s*48.3333*2.95)), y+((s*48.3333*3.223)), s*25.5, s*40, 3);
    rect(x+((s*48.3333*2.95)), y+((s*48.3333*4.765)), s*25.5, s*40, 3);
    text("SECURITY", x+(s*65), y+(s*201));
    
    fill(41, 79, 112);
    rect(x+((s*15*0.00)), y+((s*2*-2.5)), s*128, s*4);
    fill(53, 91, 122);
    rect(x+((s*15*0.00)), y+((s*2*198.4)), s*142, s*10);
    fill(173, 173, 173);
    rect(x+((s*15*-4.42)), y+((s*2*198.21)), s*5, s*7, 5);
    rect(x+((s*15*-4.42*0.87)), y+((s*2*198.21)), s*5, s*7, 5);
    rect(x+((s*15*-4.42*0.73)), y+((s*2*198.21)), s*5, s*7, 5);
    rect(x+((s*15*-4.42*0.58)), y+((s*2*198.21)), s*5, s*7, 5);
    rect(x+((s*15*-4.42*0.43)), y+((s*2*198.21)), s*5, s*7, 5);
    rect(x+((s*15*-4.42*0.28)), y+((s*2*198.21)), s*5, s*7, 5);
    rect(x+((s*15*-4.42*0.12)), y+((s*2*198.21)), s*5, s*7, 5);
    rect(x+((s*15*-4.42*-0.04)), y+((s*2*198.21)), s*5, s*7, 5);
    rect(x+((s*15*-4.42*-0.19)), y+((s*2*198.21)), s*5, s*7, 5);
    rect(x+((s*15*-4.42*-0.34)), y+((s*2*198.21)), s*5, s*7, 5);
    rect(x+((s*15*-4.42*-0.51)), y+((s*2*198.21)), s*5, s*7, 5);
    rect(x+((s*15*-4.42*-0.66)), y+((s*2*198.21)), s*5, s*7, 5);
    rect(x+((s*15*-4.42*-0.81)), y+((s*2*198.21)), s*5, s*7, 5);
    rect(x+((s*15*-4.42*-0.96)), y+((s*2*198.21)), s*5, s*7, 5);
    
    fill(53, 91, 122);
    rect(x+((s*15*-11.02)), y+((s*2*96)), s*10, s*142);
    fill(173, 173, 173);
    
    rect(x+((s*15*-6.01*1.84)), y+((s*1*126.6)), s*7, s*5, 5);
    rect(x+((s*15*-6.01*1.84)), y+((s*1*136.1)), s*7, s*5, 5);
    rect(x+((s*15*-6.01*1.84)), y+((s*1*147.2)), s*7, s*5, 5);
    rect(x+((s*15*-6.01*1.84)), y+((s*1*156.1)), s*7, s*5, 5);
    rect(x+((s*15*-6.01*1.84)), y+((s*1*166.8)), s*7, s*5, 5);
    rect(x+((s*15*-6.01*1.84)), y+((s*1*176.9)), s*7, s*5, 5);
    rect(x+((s*15*-6.01*1.84)), y+((s*1*187.7)), s*7, s*5, 5);
    rect(x+((s*15*-6.01*1.84)), y+((s*1*196.9)), s*7, s*5, 5);
    rect(x+((s*15*-6.01*1.84)), y+((s*1*207.5)), s*7, s*5, 5);
    rect(x+((s*15*-6.01*1.84)), y+((s*1*216.8)), s*7, s*5, 5);
    rect(x+((s*15*-6.01*1.84)), y+((s*1*226.8)), s*7, s*5, 5);
    rect(x+((s*15*-6.01*1.84)), y+((s*1*236.0)), s*7, s*5, 5);
    rect(x+((s*15*-6.01*1.84)), y+((s*1*245.2)), s*7, s*5, 5);
    rect(x+((s*15*-6.01*1.84)), y+((s*1*254.5)), s*7, s*5, 5);
    
    
    fill(53, 91, 122);
    rect(x+((s*15*11.04)), y+((s*2*96)), s*10, s*142);
    fill(173, 173, 173);
    
    rect(x+((s*15*6.00*1.84)), y+((s*1*126.6)), s*7, s*5, 5);
    rect(x+((s*15*6.00*1.84)), y+((s*1*136.1)), s*7, s*5, 5);
    rect(x+((s*15*6.00*1.84)), y+((s*1*147.2)), s*7, s*5, 5);
    rect(x+((s*15*6.00*1.84)), y+((s*1*156.1)), s*7, s*5, 5);
    rect(x+((s*15*6.00*1.84)), y+((s*1*166.8)), s*7, s*5, 5);
    rect(x+((s*15*6.00*1.84)), y+((s*1*176.9)), s*7, s*5, 5);
    rect(x+((s*15*6.00*1.84)), y+((s*1*187.7)), s*7, s*5, 5);
    rect(x+((s*15*6.00*1.84)), y+((s*1*196.9)), s*7, s*5, 5);
    rect(x+((s*15*6.00*1.84)), y+((s*1*207.5)), s*7, s*5, 5);
    rect(x+((s*15*6.00*1.84)), y+((s*1*216.8)), s*7, s*5, 5);
    rect(x+((s*15*6.00*1.84)), y+((s*1*226.8)), s*7, s*5, 5);
    rect(x+((s*15*6.00*1.84)), y+((s*1*236.0)), s*7, s*5, 5);
    rect(x+((s*15*6.00*1.84)), y+((s*1*245.2)), s*7, s*5, 5);
    rect(x+((s*15*6.00*1.84)), y+((s*1*254.5)), s*7, s*5, 5);
    
    
    
    popMatrix();
    
};

var securityComputer = function(x, y, s) {
  /** Author: Dream@DreamWasntTaken **/
  pushMatrix();
  translate(x, y);
  scale(s);
  stroke(0, 0, 0);
strokeWeight(6);
fill(179, 204, 197);
quad(118,23,0,105,2,183,117,102);

rect(117,23,108,78);
quad(225,23,348,105,353,183,225,102);

strokeWeight(2);
fill(107, 128, 125);
quad(250,38,308,67,320,133,258,94);
quad(109,87,66,109,73,65,119,36);
quad(233,26,222,84,128,84,116,27);
fill(210, 250, 239);
quad(255,46,302,70,314,125,263,93);
quad(104,86,72,102,79,68,114,44);
quad(226,39,218,79,132,79,122,38);
stroke(53, 59, 64);
strokeWeight(5);
line(230,29,118,30);

strokeWeight(3);
noFill();
beginShape();
curveVertex(12,  -12);
curveVertex(83,  103);//no
curveVertex(108,  116);
curveVertex(126,  114);
curveVertex(123, 69);//dont moove
curveVertex(201, 115);
endShape();


beginShape();
curveVertex(232,  -40);
curveVertex(283,  113);//no
curveVertex(293,  145);
curveVertex(258,  136);
curveVertex(230, 54);//dont moove
curveVertex(201, 154);
endShape();




stroke(0, 0, 0);
strokeWeight(6);
fill(128, 106, 87);
beginShape();
curveVertex(128,  -68);
curveVertex(221,  86);//no
curveVertex(229,  116);
curveVertex(126,  114);
curveVertex(131, 83);//dont moove
curveVertex(124, 130);
endShape();
fill(207, 185, 166);
strokeWeight(1);
beginShape();
stroke(207, 185, 166);
vertex(134, 85);
vertex(216, 84);
vertex(229, 105);
vertex(221, 112);
vertex(141,112);
vertex(122,105);
endShape(CLOSE);
fill(255, 255, 255);
rect(138,90,42,11);
ellipse(204,94,10,12);
stroke(255, 111, 0);
fill(191, 152, 107);
quad(331,93,332,133,327,128,327,90);
stroke(0, 0, 0);
fill(255, 255, 255);
quad(325,148,324,129,340,137,341,157);
strokeWeight(3);
fill(112, 111, 111);
quad(11,115,12,193,59,160,57,83);
fill(56, 47, 47);
quad(-3,109,-1,185,14,194,12,113);
quad(-3,109,39,77,56,83,12,113);
line(22,93,31,96);
line(31,96,37,175);
line(57,103,13,138);
strokeWeight(5);
stroke(255, 0, 0);
point(27,136);
point(41,127);
point(53,145);
stroke(0, 255, 17);
point(52,136);
point(22,166);
point(41,152);
noFill();
rect(47,139,12,12);
popMatrix();

};
var restOfSecurity = function(x, y, s) {
  /** Author: CaigePrograms **/
  pushMatrix();
  translate(x, y);
  scale(s);
  
  strokeWeight(3);
  noStroke();
  fill(58, 105, 94);
  rect(57, 62, 57 + 192, 387 + 32);
  fill(85, 132, 110);
  arc(307 - 141, 50, 270, 250, 10, 145);
  
  stroke(66, 100, 84);
  strokeWeight(2);
  line(307 - 31, 387 + 93, 57 + 250 - 31, 62);
  line(307 - 93, 387 + 93, 57 + 250 - 93, 62);
  line(307 - 155, 387 + 93, 57 + 250 - 155, 62);
  line(307 - 217, 387 + 93, 57 + 250 - 217, 62);
  line(57, 480 - 31, 57 + 250, 480 - 31);
  line(57, 480 - 93, 57 + 250, 480 - 93);
  line(57, 480 - 155, 57 + 250, 480 - 155);
  line(57, 480 - 217, 57 + 250, 480 - 217);
  line(57, 480 - 279, 57 + 250, 480 - 279);
  line(57, 480 - 341, 57 + 250, 480 - 341);
  line(57, 480 - 403, 57 + 250, 480 - 403);
  
  stroke(0); 
  fill(35, 40, 49);
  rect(57 + 240, 450, 10, 30);
  rect(57 + 240, 420, 10, 30);
  rect(57, 450, 10, 30);
  rect(57, 420, 10, 30);
  
  pushMatrix();
  scale(0.75);
  drawVent(325, 550);
  popMatrix();
  
  noStroke();
  fill(30, 67, 64, 100);
  rect(307 - 55, 480 - 115, 55, 20, 0, 0, 0, 10);
  rect(307 - 101, 480 - 195, 45, 20, 0, 0, 0, 10);
  rect(307 - 96, 387 + 120 - 195, 36, 26, 20);
  
  stroke(0, 0, 0);
  strokeWeight(5);
  fill(91, 76, 58);
  rect(307 - 101, 480 - 230, 101, 40, 10, 0, 0, 10);
  rect(307 - 55, 480 - 190, 55, 80, 0, 0, 0, 10);
  noStroke();
  rect(307 - 53, 480 - 191, 53, 10, 0, 0, 0, 10);
  stroke(0, 0, 0);
  noFill();
  
  line(307 - 91, 480 - 190, 57 + 193, 387 + 93 - 190);
  line(307 - 48, 480 - 110, 57 + 248, 387 + 93 - 110);
  arc(307 - 93, 480 - 195, 10, 10, 90, 180);
  arc(307 - 48, 480 - 115, 10, 10, 90, 180);
  
  strokeWeight(2);
  stroke(56, 63, 56);
  fill(156, 186, 176);
  quad(307 - 38, 480 - 194, 307 - 54, 480 - 199, 307 - 40, 480 - 223, 307 - 26, 480 - 214);
  stroke(0);
  strokeWeight(1);
  line(307 - 39, 480 - 200, 307 - 48, 480 - 205);
  line(307 - 37, 480 - 203, 307 - 46, 480 - 208);
  line(307 - 35, 480 - 206, 307 - 44, 480 - 211);
  line(307 - 33, 480 - 209, 307 - 42, 480 - 214);
  strokeWeight(2);
  stroke(56, 63, 56);
  quad(307 - 46, 480 - 193, 307 - 60, 480 - 200, 307 - 48, 480 - 220, 307 - 34, 480 - 212);
  stroke(0);
  strokeWeight(1);
  line(307 - 46, 480 - 198, 307 - 55, 480 - 203);
  line(307 - 44, 480 - 201, 307 - 53, 480 - 206);
  line(307 - 42, 480 - 204, 307 - 51, 480 - 209);
  line(307 - 40, 480 - 207, 307 - 49, 480 - 212);
  strokeWeight(3);
  stroke(31, 38, 42);
  fill(31, 38, 42);
  quad(307 - 43, 480 - 148, 307 - 35, 480 - 139, 307 - 29, 480 - 143, 307 - 38, 480 - 153);
  quad(307 - 31, 480 - 151, 307 - 17, 480 - 148, 307 - 16, 480 - 154, 307 - 29, 480 - 159);
  fill(103, 106, 118);
  ellipse(307 - 39, 480 - 148, 6, 6);
  ellipse(307 - 35, 480 - 144, 6, 6);
  ellipse(307 - 27, 480 - 154, 6, 6);
  ellipse(307 - 20, 480 - 152, 6, 6);
  stroke(60, 49, 37);
  fill(160, 150, 127);
  beginShape();
  quad(307 - 38, 480 - 175, 307 - 24, 480 - 162, 307 - 12, 480 - 173, 307 - 29, 480 - 190);
  endShape();
  noStroke();
  fill(48, 55, 75);
  rect(307 - 91, 480 - 234, 16, 16, 4);
  
  strokeWeight(2);
  fill(78, 89, 90);
  stroke(0, 0, 0);
  rect(307 - 84, 480 - 161, 10, 10, 20);
  
  fill(98, 115, 91);
  stroke(39, 55, 39);
  rect(307 - 96, 480 - 183, 36, 26, 20);
  noStroke();
  fill(60, 82, 60);
  rect(307 - 92, 480 - 162, 30, 5, 0, 0, 20, 20);
  noFill();
  stroke(39, 55, 39);
  rect(307 - 96, 480 - 183, 36, 26, 20);
  
  fill(78, 89, 90);
  stroke(24, 36, 40);
  rect(307 - 138, 480 - 375, 10, 10, 20);
  fill(115, 123, 96);
  stroke(47, 56, 50);
  rect(307 - 151, 480 - 399, 36, 26, 20);
  noStroke();
  fill(84, 86, 61);
  rect(307 - 146, 480 - 378, 26, 6, 20);
  noFill();
  stroke(47, 56, 50);
  rect(307 - 151, 480 - 399, 36, 26, 20);
  fill(84, 86, 61);
  rect(300 - 151, 480 - 407, 36, 26, 20);
  noStroke();
  fill(115, 123, 96);
  rect(300 - 147, 480 - 407, 27, 7, 20);
  noFill();
  stroke(47, 56, 50);
  rect(300 - 151, 480 - 407, 36, 26, 20);
  fill(78, 89, 90);
  stroke(24, 36, 40);
  rect(307 - 147, 480 - 393, 10, 10, 20);
  strokeWeight(5);
  line(307 - 138, 480 - 373, 307 - 142, 387 + 93 - 382);
  
  strokeWeight(3);
  stroke(0);
  line(57, 75, 57, 200);
  line(57, 480, 57, 387);
  line(57, 480, 57 + 250, 387 + 93);
  line(307, 480, 57 + 250, 62);
  
  stroke(0);
  securityComputer(59,-12,0.71);
  
  popMatrix();
};

var ReactorRoom = function(x,y,s){
    /** Author: Daniel T @danieltheurich**/
    
    pushMatrix();
    translate(x-200,y-315);
    scale(s+1);
        
        //{
        
        pushMatrix();
        translate(0,18);
        scale(1.0);
            
            // floor main
            fill(84, 66, 102);
            stroke(0, 0, 0);
            strokeWeight(1);
            beginShape();
                vertex(90, 70);
                vertex(53, 96);
                vertex(53, 200);
                vertex(90, 224);
                vertex(111, 225);
                vertex(111, 189);
                vertex(144, 189);
                vertex(144, 162);
                vertex(146, 162);
                vertex(146, 137);
                vertex(144, 137);
                vertex(144, 107);
                vertex(111, 106);
                vertex(111, 70);
            endShape(CLOSE);
            
            // texture
            noFill();
            stroke(26);
            strokeWeight(1.2);
            line(87, 113, 108, 130);
            line(86, 117, 104, 132);
            strokeWeight(0.8);
            beginShape();
                vertex(108, 131);
                vertex(108, 172);
                vertex(85, 192);
                vertex(65, 192);
                vertex(65, 190);
                vertex(84, 190);
                vertex(104, 172);
                vertex(104, 132);
            endShape();
            line(104, 138, 108, 138);
            line(104, 162, 108, 162);
            
            // more texture
            stroke(51);
            strokeWeight(1);
            beginShape();
                vertex(95, 71);
                vertex(95, 118);
                vertex(144, 118);
                vertex(144, 107);
                vertex(120, 106);
                vertex(120, 136);
            endShape();
            line(111, 93, 65, 93);
            line(71, 88, 71, 102);
            line(119, 164, 120, 188);
            line(87, 190, 111, 191);
            strokeWeight(1);
            beginShape();
                vertex(71, 192);
                vertex(71, 211);
                vertex(111, 211);
            endShape();
            line(95, 183, 95, 224);
            fill(148, 142, 164);
            
            // enterance
            stroke(26);
            strokeWeight(0.8);
            beginShape();
                vertex(108, 136);
                vertex(144, 136);
                vertex(144, 137);
                vertex(146, 137);
                vertex(146, 162);
                vertex(144, 162);
                vertex(144, 164);
                vertex(108, 164);
            endShape(CLOSE);
            
            // light texture
            noFill();
            stroke(255, 255, 255,70);
            strokeWeight(0.3);
            beginShape();
                vertex(86, 122);
                vertex(90, 122);
                vertex(90, 121);
            endShape();
            beginShape();
                vertex(86, 124);
                vertex(90, 124);
                vertex(90, 162);
                vertex(83, 162);
            endShape();
            beginShape();
                vertex(92, 122);
                vertex(92, 129);
                vertex(100, 129);
            endShape();
            beginShape();
                vertex(102, 131);
                vertex(92, 131);
                vertex(92, 168);
                vertex(104, 168);
            endShape();
            beginShape();
                vertex(85, 164);
                vertex(90, 164);
                vertex(90, 184);
            endShape();
            beginShape();
                vertex(104, 170);
                vertex(92, 170);
                vertex(92, 183);
            endShape();
            line(76, 164, 76, 190);
            line(74, 161, 74, 190);
            
            // light shadow
            fill(255, 255, 255, 40);
            noStroke();
            beginShape();
                vertex(61, 84);
                bezierVertex(61, 84, 120, 101, 123, 149);
                bezierVertex(123, 149, 129, 190, 73, 213);
                vertex(64, 206);
            endShape(CLOSE);
            
            // floor main overshadow
            fill(0, 0, 0,30);
            stroke(0);
            strokeWeight(1);
            beginShape();
                vertex(90, 70);
                vertex(53, 96);
                vertex(53, 200);
                vertex(90, 224);
                vertex(111, 225);
                vertex(111, 189);
                vertex(144, 189);
                vertex(144, 162);
                vertex(146, 162);
                vertex(146, 137);
                vertex(144, 137);
                vertex(144, 107);
                vertex(111, 106);
                vertex(111, 70);
            endShape(CLOSE);
            
        popMatrix();
        
        //} floor + floor texture
        
        //{
        
        // accept diverted power wall
        fill(115, 66, 189);
        quad(111, 108, 145, 108, 144, 124, 111, 124);
        //accept diverted power thingy
        fill(68, 33, 120);
        stroke(0, 0, 0);
        strokeWeight(1);
        beginShape();
            vertex(117, 109);
            bezierVertex(117, 109, 111, 119, 117, 124);
            vertex(139, 124);
            bezierVertex(139, 124, 146, 117, 139, 109);
        endShape(CLOSE);
        //accept diverted power thingy
        fill(179);
        stroke(26);
        strokeWeight(0.9);
        quad(124, 115, 124, 120, 131, 120, 131, 115);
        //accept diverted power thingy
        noFill();
        stroke(173, 173, 10);
        strokeWeight(1);
        beginShape();
        vertex(132, 118);
        vertex(136, 118);
        vertex(136, 109);
        endShape();
        
        // cables
        noFill();
        stroke(0, 0, 0);
        strokeWeight(1);
        bezier(137, 108, 137, 108, 144, 127, 144, 109);
        strokeWeight(0.7);
        bezier(114, 108, 114, 108, 121, 117, 137, 108);
        bezier(117, 108, 117, 108, 110, 131, 136, 109);
        
        //} accept diverted power
        
        //{
        
        // reactor meltdown wall
        fill(141, 95, 211);
        stroke(0, 0, 0);
        strokeWeight(1);
        quad(90, 72, 90, 88, 111, 88, 111, 72);
        // reactor meltdown thingy
        fill(68, 33, 120);
        stroke(23, 11, 40);
        strokeWeight(1);
        beginShape();
            vertex(96, 73);
            bezierVertex(96, 73, 88, 80, 96, 88);
            vertex(106, 88);
            bezierVertex(106, 88, 112, 83, 106, 73);
        endShape(CLOSE);
        // reactor meltdown thingy
        fill(128);
        stroke(0);
        strokeWeight(0.7);
        quad(98, 75, 98, 84, 104, 84, 104, 75);
        // reactor meltdown thingy
        fill(0, 255, 255);
        noStroke();
        quad(99, 79, 103, 79, 103, 83, 99, 83);
        
        // cable going from reactor meltdown to the reactor
        noFill();
        stroke(26);
        strokeWeight(1);
        beginShape();
            vertex(101, 84);
            vertex(101, 99);
            vertex(71, 119);
        endShape();
        
        //} reactor meltdown
        
        //{
        
        // another wall
        fill(101, 78, 123);
        stroke(0);
        strokeWeight(1);
        quad(53, 97, 90, 72, 90, 88, 53, 114);
        
        // part of the reactor
        fill(166, 193, 230);
        stroke(42, 127, 255);
        strokeWeight(0.6);
        beginShape();
            vertex(84, 81);
            bezierVertex(84, 81, 89, 81, 88, 86);
            vertex(81, 90);
            bezierVertex(81, 90, 81, 86, 79, 85);
        endShape(CLOSE);
        strokeWeight(0.5);
        beginShape();
            vertex(81, 92);
            bezierVertex(81, 92, 86, 92, 83, 97);
            vertex(81, 98);
        endShape(CLOSE);
        
        // manifolds box
        fill(81, 75, 95);
        stroke(11, 11, 40);
        strokeWeight(0.8);
        beginShape();
            vertex(76, 84);
            bezierVertex(76, 84, 81, 84, 81, 92);
            vertex(81, 101);
            vertex(69, 109);
            bezierVertex(69, 109, 70, 101, 69, 95);
            bezierVertex(69, 95, 69, 91, 64, 91);
        endShape(CLOSE);
        // manifolds lock
        fill(128);
        stroke(0);
        beginShape();
            vertex(71, 102);
            vertex(77, 101);
            vertex(77, 103);
            vertex(71, 105);
            vertex(71, 103);
        endShape(CLOSE);
        // manifolds cable
        fill(102);
        stroke(0);
        strokeWeight(0.6);
        quad(73, 104, 73, 108, 74, 108, 74, 104);
        
        // lights
        fill(158, 198, 255);
        stroke(76, 148, 255);
        strokeWeight(0.6);
        ellipse(72, 95, 3, 3);
        ellipse(75.5, 93.5, 3, 3);
        ellipse(79, 92, 3, 3);
        ellipse(73, 99, 3, 3);
        ellipse(76, 98, 3, 3);
        ellipse(79, 96.5, 3, 3);
        // side of manifolds box
        fill(35, 35, 67);
        stroke(17, 0, 43);
        strokeWeight(0.9);
        beginShape();
            vertex(62, 96);
            bezierVertex(62, 96, 62, 92, 64, 91);
            bezierVertex(64, 91, 70, 91, 70, 99);
            bezierVertex(70, 99, 70, 107, 69, 109);
            vertex(67, 109);
            bezierVertex(67, 109, 71, 105, 68, 99);
            bezierVertex(68, 99, 66, 94, 62, 96);
        endShape(CLOSE);
        
        // top reactor pipe
        fill(66, 51, 101);
        stroke(0, 0, 0);
        beginShape();
            vertex(63, 95);
            bezierVertex(63, 95, 53, 99, 53, 104);
            vertex(53, 128);
            bezierVertex(53, 128, 53, 126, 58, 125);
            vertex(58, 124);
            vertex(65, 120);
            vertex(65, 112);
            bezierVertex(65, 112, 65, 109, 67, 108);
            bezierVertex(67, 108, 70, 103, 68, 99);
            bezierVertex(68, 99, 67, 96, 63, 95);
        endShape(CLOSE);
        // window in pipe
        fill(0, 255, 255);
        stroke(0, 147, 242);
        beginShape();
            vertex(57, 110);
            vertex(57, 120);
            bezierVertex(57, 120, 61, 119, 63, 121);
            bezierVertex(63, 121, 63, 114, 63, 114);
            bezierVertex(63, 114, 62, 111, 57, 110);
        endShape(CLOSE);
        
        // cables
        noFill();
        stroke(0);
        strokeWeight(1);
        bezier(83, 77, 83, 77, 91, 87, 98, 73);
        strokeWeight(0.8);
        bezier(104, 73, 104, 73, 104, 85, 109, 72);
        bezier(79, 79, 79, 79, 85, 93, 86, 75);
        
        
        // top of main reactor construction
        fill(89, 89, 171);
        stroke(0, 0, 0);
        strokeWeight(0.7);
        beginShape();
            vertex(62, 123);
            bezierVertex(62, 123, 70, 114, 79, 123);
            bezierVertex(79, 123, 72, 128, 62, 123);
        endShape(CLOSE);
        // top edge
        fill(0, 0, 0);
        stroke(28, 0, 28);
        beginShape();
            vertex(62, 122);
            bezierVertex(62, 122, 60, 123, 58, 123);
            bezierVertex(58, 123, 71, 130, 82, 123);
            bezierVertex(82, 123, 81, 122, 79, 122);
            bezierVertex(79, 122, 70, 128, 62, 122);
        endShape(CLOSE);
        // top edge
        fill(74, 33, 83);
        stroke(0, 0, 0);
        beginShape();
            vertex(58, 124);
            vertex(57, 125);
            bezierVertex(57, 125, 67, 132, 83, 126);
            vertex(82, 123);
            bezierVertex(82, 123, 72, 129, 58, 124);
        endShape(CLOSE);
        // top cylinder body
        fill(86, 101, 135);
        stroke(0, 0, 0);
        strokeWeight(0.8);
        beginShape();
            vertex(57, 125);
            bezierVertex(57, 125, 67, 131, 83, 126);
            vertex(83, 125);
            bezierVertex(83, 125, 85, 125, 85, 129);
            vertex(85, 151);
            bezierVertex(85, 151, 77, 160, 61, 154);
            bezierVertex(61, 154, 58, 154, 53, 152);
            vertex(53, 128);
            bezierVertex(53, 128, 54, 126, 57, 125);
        endShape(CLOSE);
        // cylinder bending out
        fill(73, 68, 130);
        stroke(0, 0, 0);
        beginShape();
            vertex(85, 148);
            bezierVertex(85, 148, 87, 148, 86, 150);
            bezierVertex(86, 150, 89, 152, 87, 154);
            bezierVertex(87, 154, 79, 166, 53, 157);
            vertex(53, 152);
            bezierVertex(53, 152, 72, 162, 85, 151);
        endShape(CLOSE);
        
        // texture crack
        noFill();
        stroke(21, 21, 44);
        bezier(55, 126, 55, 126, 72, 136, 84, 127);
        
        // glowy things on reactor
        fill(219, 255, 255);
        stroke(113, 178, 255);
        strokeWeight(1);
        beginShape();
            vertex(57, 125);
            bezierVertex(57, 125, 53, 126, 54, 129);
            vertex(54, 154);
            bezierVertex(54, 154, 56, 156, 58, 154);
            vertex(58, 129);
            bezierVertex(58, 129, 62, 125, 57, 125);
        endShape(CLOSE);
        beginShape();
            vertex(62, 132);
            vertex(62, 156);
            bezierVertex(62, 156, 64, 160, 69, 156);
            vertex(69, 132);
            bezierVertex(69, 132, 69, 123, 62, 132);
        endShape(CLOSE);
        beginShape();
            vertex(76, 130);
            vertex(75, 155);
            bezierVertex(75, 155, 80, 160, 82, 154);
            vertex(82, 131);
            bezierVertex(82, 131, 78, 123, 76, 130);
        endShape(CLOSE);
        beginShape();
            vertex(83, 124);
            bezierVertex(83, 124, 86, 123, 86, 128);
            vertex(86, 149);
            bezierVertex(86, 149, 86, 148, 85, 148);
            vertex(85, 127);
            bezierVertex(85, 127, 84, 125, 83, 124);
        endShape(CLOSE);
        
        // texturing on cylinder body
        noFill();
        stroke(0, 0, 0);
        strokeWeight(1);
        line(60, 139, 60, 155);
        line(72, 140, 72, 157);
        line(84, 136, 84, 152);
        
        // bottom of cylinder body
        fill(110, 104, 158);
        stroke(0, 0, 0);
        strokeWeight(0.8);
        beginShape();
            vertex(88, 153);
            vertex(88, 171);
            bezierVertex(88, 171, 85, 182, 67, 180);
            bezierVertex(67, 180, 69, 175, 66, 171);
            bezierVertex(66, 171, 58, 163, 53, 171);
            vertex(53, 157);
            bezierVertex(53, 157, 71, 164, 82, 158);
            bezierVertex(82, 158, 86, 156, 88, 153);
        endShape(CLOSE);
        // shadow
        fill(0, 0, 0, 77);
        noStroke();
        beginShape();
            vertex(61, 159);
            vertex(61, 168);
            bezierVertex(61, 168, 56, 165, 54, 171);
            vertex(53, 157);
            bezierVertex(53, 157, 59, 159, 61, 159);
        endShape(CLOSE);
        // more glowy things
        fill(191, 255, 255);
        ellipse(80, 164, 4, 7);
        ellipse(68, 166, 4, 7);
        
        // glowy pipe coming out of cylinder
        fill(117, 114, 151);
        stroke(63, 61, 93);
        strokeWeight(0);
        beginShape();
            vertex(74, 175);
            bezierVertex(74, 175, 74, 169, 79, 169);
            bezierVertex(79, 169, 74, 168, 73, 171);
            bezierVertex(73, 171, 72, 174, 74, 175);
        endShape(CLOSE);
        // glowy pipe coming out of cylinder
        fill(198, 255, 255);
        stroke(142, 186, 255);
        beginShape();
            vertex(78, 169);
            bezierVertex(78, 169, 86, 170, 85, 183);
            bezierVertex(85, 183, 82, 190, 78, 184);
            bezierVertex(78, 184, 81, 179, 74, 175);
            bezierVertex(74, 175, 73, 170, 78, 169);
        endShape(CLOSE);
        // glowy pipe coming out of cylinder
        fill(153);
        stroke(102);
        beginShape();
            vertex(78, 184);
            bezierVertex(78, 184, 81, 189, 85, 184);
            vertex(86, 186);
            bezierVertex(86, 186, 82, 191, 78, 186);
        endShape(CLOSE);
        
        // reactor meltdown
        fill(102);
        stroke(0);
        strokeWeight(0.8);
        quad(97, 242, 97, 241, 104, 241, 104, 242);
        // cable enterance to reactor
        fill(77);
        stroke(26);
        strokeWeight(0.8);
        beginShape();
            vertex(69, 180);
            vertex(70, 177);
            vertex(73, 177);
            vertex(74, 180);
            bezierVertex(74, 180, 71, 180, 69, 180);
        endShape(CLOSE);
        // reactor - reactor meltdown cable
        noFill();
        strokeWeight(1);
        beginShape();
            vertex(72, 179);
            vertex(71, 214);
            vertex(101, 233);
            vertex(101, 241);
        endShape();
        
        // bottom pipe of reactor
        fill(89, 89, 141);
        stroke(0);
        strokeWeight(1);
        beginShape();
            vertex(53, 171);
            bezierVertex(53, 171, 57, 164, 63, 169);
            bezierVertex(63, 169, 70, 172, 67, 180);
            vertex(66, 226);
            vertex(53, 218);
        endShape(CLOSE);
        // shading
        fill(0, 0, 0, 51);
        noStroke();
        beginShape();
            vertex(66, 185);
            bezierVertex(66, 185, 66, 167, 56, 172);
            vertex(56, 219);
            vertex(53, 217);
            vertex(54, 171);
            bezierVertex(54, 171, 55, 166, 62, 168);
            bezierVertex(62, 168, 69, 171, 67, 180);
        endShape(CLOSE);
        // windows in pipe
        fill(126, 255, 255);
        stroke(0, 155, 155);
        strokeWeight(0.7);
        beginShape();
            vertex(59, 181);
            vertex(59, 191);
            bezierVertex(59, 191, 64, 190, 65, 195);
            vertex(65, 186);
            bezierVertex(65, 186, 64, 181, 59, 181);
        endShape(CLOSE);
        beginShape();
            vertex(59, 202);
            vertex(58, 212);
            bezierVertex(58, 212, 64, 211, 65, 216);
            vertex(65, 207);
            bezierVertex(65, 207, 64, 202, 59, 202);
        endShape(CLOSE);
        
        //} the reactor
        
        //{
        
        // side
        fill(61, 61, 135);
        stroke(0, 0, 0);
        strokeWeight(0.6);
        quad(84, 167, 94, 171, 94, 175, 85, 175);
        // side
        fill(24, 24, 89);
        stroke(0, 0, 0);
        quad(94, 171, 96, 166, 96, 173, 94, 175);
        // top
        fill(114, 114, 174);
        stroke(0, 0, 0);
        beginShape();
            vertex(84, 167);
            bezierVertex(84, 167, 87, 165, 87, 163);
            vertex(96, 166);
            vertex(94, 171);
        endShape(CLOSE);
        // keys
        fill(26);
        stroke(0);
        quad(90, 165, 88, 167, 93, 169, 94, 167);
        
        // outline
        noFill();
        strokeWeight(0.8);
        line(86, 167, 88, 164);
        beginShape();
            vertex(87, 163);
            vertex(96, 166);
            vertex(96, 173);
            vertex(94, 176);
            vertex(85, 175);
            vertex(84, 166);
            bezierVertex(84, 166, 87, 164, 87, 163);
        endShape(CLOSE);
        
        //} start reactor box
        
        //{
        
        // idk
        fill(5, 5, 5);
        noStroke();
        quad(111, 225, 89, 209, 86, 212, 111, 230);
        fill(179);
        beginShape();
            vertex(111, 226);
            vertex(91, 211);
            vertex(88, 211);
            vertex(89, 213);
            vertex(111, 229);
        endShape(CLOSE);
        noFill();
        stroke(0, 255, 255);
        strokeWeight(1);
        line(94, 215, 110, 227);
        
        // another idk
        fill(3, 3, 3);
        noStroke();
        quad(144, 150, 109, 149, 109, 153, 144, 153);
        fill(179);
        beginShape();
            vertex(144, 150);
            vertex(112, 150);
            vertex(110, 151);
            vertex(111, 152);
            vertex(144, 152);
        endShape(CLOSE);
        noFill();
        stroke(0, 255, 255);
        strokeWeight(1);
        line(115, 151, 144, 151);
        
        // another idk
        stroke(8, 8, 8);
        strokeWeight(0.8);
        quad(111, 118, 89, 127, 91, 130, 111, 121);
        stroke(0, 255, 255);
        beginShape();
            vertex(91, 128);
            vertex(111, 119);
            vertex(93, 127);
        endShape();
        stroke(204);
        strokeWeight(1);
        line(111, 119, 91, 128);
        stroke(0, 255, 255);
        strokeWeight(0.6);
        line(111, 119, 94, 127);
        
        // another idk
        fill(3, 3, 3);
        noStroke();
        quad(144, 182, 108, 182, 108, 185, 144, 185);
        fill(179);
        beginShape();
            vertex(144, 183);
            vertex(111, 182);
            vertex(110, 184);
            vertex(111, 185);
            vertex(144, 185);
        endShape(CLOSE);
        noFill();
        stroke(0, 255, 255);
        strokeWeight(1);
        line(115, 184, 144, 184);
        
        //} idk what these are called
        
        //{
        pushMatrix();
        scale(0.2);
        drawVent(458, 1133);
        popMatrix();
        // vent higher
        pushMatrix();
        scale(0.2);
        drawVent(458, 461);
        popMatrix();
        
        //} vents
        
    popMatrix();
};

var IDK = function(x, y, s) {

    /** Author Name: BirdySparrowCatcher **/

    pushMatrix();

    translate(x, y);
    scale(s);

    //FIRST PART

    //{

    stroke(0, 0, 0);
    strokeWeight(1);
    fill(112, 112, 112);

    beginShape();

    vertex(15, 190);
    vertex(15, 185);
    vertex(174, 185);
    vertex(174, 292);
    vertex(198, 292);
    vertex(235, 292);
    vertex(235, 297);
    vertex(198, 297);
    vertex(198, 302);
    vertex(192, 302);
    vertex(192, 297);
    vertex(168, 297);
    vertex(168, 190);

    endShape();

    noStroke();
    rect(98, 190, 6, 6);
    stroke(0, 0, 0);
    strokeWeight(2);

    fill(120, 137, 143);

    beginShape();

    vertex(23, 231);
    vertex(23, 223);
    vertex(168, 223);
    vertex(168, 331);
    vertex(197, 331);
    vertex(197, 337);
    vertex(161, 337);
    vertex(161, 232);

    endShape();

    var c = 26;
    while (c < 90) {
    stroke(0, 0, 0);
    strokeWeight(0.3);
    fill(225, 238, 242);
    rect(c, 225, 7, 3, 20);

    c+=15;
}

    var c = 37;
    while (c < 95) {
    noStroke();
    fill(0, 0, 0);
    rect(c, 224, 1, 7);

    c+=15;
}

    var c = 110;
    while (c < 156) {
    stroke(0, 0, 0);
    fill(225, 238, 242);
    rect(c, 225, 7, 3, 20);

    c+=15;
}

    var c = 121;
    while (c < 160) {
    noStroke();
    fill(61, 61, 61);
    rect(c-3, 224, 1, 7);

    c+=15;
}

    var c = 235;
    while (c < 347) {
    stroke(0, 0, 0);
    fill(225, 238, 242);
    rect(163, c, 3, 7, 20);

    c+=15;
}

    var c = 231;
    while (c < 323) {
    noStroke();
    fill(61, 61, 61);
    rect(165, c-3, 8, 1);

    c+=15;
}

    noStroke();
    fill(0, 0, 0);
    rect(170, 332, 1, 4);
    stroke(0, 0, 0);
    fill(225, 238, 242);
    rect(175, 332, 7, 3, 20);

var pillarThing2 = function(x, y) {
    pushMatrix();

    translate(x, y);

    stroke(0, 0, 0);
    strokeWeight(2);
    fill(255, 255, 255);
    rect(99, 196, 6, 27);
    noStroke();
    fill(154, 191, 196);
    rect(99, 196, 6, 4);
    fill(215, 226, 227);
    rect(99, 199, 6, 23);
    stroke(61, 61, 61);
    strokeWeight(2);
    fill(225, 244, 247);
    quad(105, 224, 104, 230, 100, 230, 99, 224);
    noStroke();
    quad(104, 224, 103, 229, 101, 229, 100, 224);
    rect(100, 223, 4, 2);

    popMatrix();

};

    pillarThing2(0, 0);

    noStroke();
    fill(215, 226, 227);
    rect(94, 251, 74, 40);

var tileType1 = function(x, y, sx, sy, angle) {

    pushMatrix();

    pushStyle();

    translate(x, y);
    rotate(angle);
    scale(sx, sy);

    stroke(0, 0, 0, 50);
    strokeWeight(1);

    beginShape();

    vertex(24, 237);
    vertex(24, 265);
    vertex(28, 268);
    vertex(56, 268);
    vertex(60.5, 265);
    vertex(60.5, 237);
    vertex(56, 233);
    vertex(28, 233);
    vertex(24, 237);

    endShape();

    stroke(0, 0, 0, 10);

    rect(27, 237, 3, 25, 20);
    rect(53, 237, 3, 25, 20);

    var t = 33;
    while (t < 50) {
    rect(t, 235, 2, 30);

    t+=5;
}

    popStyle();

    popMatrix();

};

    tileType1(0, 0);
    tileType1(37, 0);
    tileType1(170, 95, 1.2, 1.05);
    tileType1(214, 95, 1.2, 1.05);
    tileType1(258, 95, 1.2, 1.05);
    noStroke();
    fill(0, 0, 0, 30);

    var v = 235;
    while (v < 265) {
    rect(18, v, 5, 0.5);

    v+=4;
}

    stroke(0, 0, 0);
    strokeWeight(2);
    fill(154, 191, 196);
    rect(28, 190, 70, 33);
    noStroke();
    fill(0, 0, 0, 30);
    rect(65, 191, 1, 31);

    var k = 195;
    while (k < 215) {
    ellipse(68, k, 1, 1);

    k+=4;
}

    stroke(61, 61, 61);
    fill(240, 240, 240);
    rect(15, 195, 14, 34);
    fill(138, 138, 138);
    rect(15, 190, 14, 5);
    stroke(138, 138, 138);
    strokeWeight(0.3);
    fill(204, 204, 204);
    rect(18, 199, 10, 27);
    noFill();
    stroke(0, 0, 0, 70);
    strokeWeight(1);

    beginShape();

    vertex(20, 210);
    bezierVertex(22, 205, 25, 205, 25, 210);
    vertex(25, 220);
    vertex(21, 220);
    vertex(21, 213);

    endShape();

    strokeWeight(0.3);
    stroke(61, 61, 61);
    fill(120, 137, 143);
    rect(16, 230, 8, 41);

    noStroke();
    fill(222, 118, 131);
    rect(30, 210, 67, 2);
    fill(0, 0, 0, 30);

    beginShape();

    vertex(30, 191);
    vertex(38, 191);
    bezierVertex(40, 200, 43, 213, 55, 222);
    vertex(30, 222);

    endShape();

    stroke(0, 0, 0);
    strokeWeight(0.3);
    fill(131, 151, 158);

    beginShape();

    vertex(35, 191);
    vertex(35, 217);
    bezierVertex(35, 217, 37, 220, 40, 220);
    vertex(92, 220);
    vertex(92, 217);
    vertex(38, 217);
    vertex(38, 191);

    endShape();

var pipeCover = function(x, y) {

    pushMatrix();

    translate(x, y);

    beginShape();

    vertex(35, 213);
    bezierVertex(35, 220, 35, 220, 40, 220);
    bezierVertex(43, 220, 43, 220, 43, 215);
    vertex(38, 215);
    vertex(40, 215);
    vertex(40, 213);
    vertex(35, 213);

    endShape();

    popMatrix();

};

    pipeCover(0, 0);

    rect(67, 215, 3, 5, 20);
    noStroke();
    fill(0, 0, 0, 100);
    rect(57, 217, 1, 3);
    fill(126, 142, 148);
    rect(92, 218, 5, 1);
    fill(143, 162, 168);
    rect(92, 216, 5, 2);
    fill(126, 142, 148);
    rect(92, 215, 5, 1);

var pillarThing1  = function(x, y, angle) {

    pushMatrix();

    translate(x, y);

    noStroke();
    fill(120, 137, 143);
    rect(98, 230, 7, 37);
    fill(0, 0, 0, 100);

    var v = 232;
    while (v < 265) {
    rect(99, v, 5, 0.5);

    v+=2;

}

    popMatrix();

};

    pillarThing1(0, 0);

    noFill();
    stroke(87, 98, 99);
    strokeWeight(1);

    //}

    //SECOND PART

    //{

    stroke(0, 0, 0);
    strokeWeight(2);
    fill(154, 191, 196);
    rect(105, 190, 63, 33);
    noStroke();
    fill(0, 0, 0, 30);
    rect(135, 191, 1, 31);

    var k = 195;
    while (k < 215) {
    ellipse(138, k, 1, 1);

    k+=4;
}

    fill(222, 118, 131);
    rect(106, 210, 20, 2);

    textSize(7);
    text("EN", 127, 212);
    textSize(7);
    text("G", 135, 212);
    textSize(7);
    text("INE", 141, 212);

    fill(0, 0, 0, 30);

    beginShape();

    vertex(167, 191);
    vertex(153, 191);
    bezierVertex(147, 217, 147, 217, 127, 222);
    vertex(167, 222);

    endShape();

    stroke(0, 0, 0);
    strokeWeight(0.3);
    fill(131, 151, 158);
    rect(106, 217, 47, 3);
    fill(107, 107, 107);

    beginShape();

    vertex(160, 223);
    bezierVertex(160, 215, 157, 217, 153, 217);
    vertex(153, 220);
    vertex(156, 220);
    vertex(156, 223);

    endShape();

    fill(131, 151, 158);
    rect(143, 215, 3, 5, 20);
    noStroke();
    fill(0, 0, 0, 100);
    rect(113, 217, 1, 3);
    fill(97, 97, 97);
    rect(162, 191, 1, 31);
    fill(148, 139, 139);
    rect(163, 191, 1, 31);
    fill(97, 97, 97);
    rect(164, 191, 1, 31);
    fill(148, 139, 139);
    rect(165, 191, 1, 31);
    fill(97, 97, 97);
    rect(166, 191, 2, 31);
    stroke(102, 99, 99);
    strokeWeight(1);
    fill(148, 139, 139);
    rect(161, 222, 6, 2);
    noStroke();
    fill(215, 226, 227);
    rect(105, 231, 55, 148);
    rect(160, 338, 31, 41);

    stroke(0, 0, 0, 50);
    strokeWeight(1);

    beginShape();

    vertex(105, 237);
    vertex(105, 265);
    vertex(110, 268);
    vertex(153, 268);
    vertex(158, 265);
    vertex(158, 237);
    vertex(153, 233);
    vertex(110, 233);
    vertex(105, 237);

    endShape();

    stroke(0, 0, 0, 10);

    rect(107, 237, 3, 25);
    rect(151, 237, 3, 25);

    var t = 112;
    while (t < 150) {
    rect(t, 235, 2, 30);

    t+=5;
}

var tileType2 = function(x, y, angle) {

    pushMatrix();

    pushStyle();

    translate(x, y);
    rotate(angle);

    stroke(0, 0, 0, 50);
    strokeWeight(1);
    fill(215, 226, 227);

    beginShape();

    vertex(118, 268);
    vertex(113, 272);
    vertex(113, 300);
    vertex(118, 304);
    vertex(153, 304);
    vertex(158, 300);
    vertex(158, 272);
    vertex(153, 268);
    vertex(117, 268);

    endShape();

    stroke(0, 0, 0, 10);

    rect(118, 271, 34, 2);
    rect(118, 298, 34, 2);

    var t = 277;
    while (t < 295) {
    rect(115, t, 40, 2);

    t+=5;
}

    popStyle();

    popMatrix();

};

    tileType2(0, 0, 0);
    tileType2(0, 36, 0);
    tileType2(0, 72, 0);
    pushMatrix();
    scale(1.3, 1);
    tileType2(69, 34, 0);
    tileType2(69, -2, 0);
    popMatrix();

    stroke(0, 0, 0, 50);
    strokeWeight(1);

    beginShape();

    vertex(162, 340);
    vertex(158, 344);
    vertex(158, 372);
    vertex(162, 376);
    vertex(186, 376);
    vertex(190, 372);
    vertex(190, 344);
    vertex(186, 340);
    vertex(162, 340);

    endShape();

    stroke(0, 0, 0, 10);
    rect(161, 345, 2, 25);
    rect(184, 345, 2, 25);

    var t = 165;
    while (t < 183) {
    rect(t, 342, 2, 31);

    t+=5;
}

    pillarThing1(93, 108);
    pillarThing2(92.5, 107);

    //}

    //THIRD PART

    //{

    stroke(0, 0, 0);
    strokeWeight(2);
    fill(154, 191, 196);
    rect(168, 297, 23, 34);
    stroke(0, 0, 0);
    strokeWeight(0.3);
    fill(131, 151, 158);
    rect(175, 325, 15, 3);
    rect(171, 298, 3, 23);
    pipeCover(136, 108);
    pushMatrix();
    rotate(180);
    pipeCover(-262, -543.5);
    popMatrix();

var lanternThing = function(x, y) {

    pushMatrix();

    translate(x, y);

    stroke(0, 0, 0);
    strokeWeight(0.3);
    fill(161, 140, 117);
    rect(86, 191, 5, 3);
    fill(207, 186, 163);
    rect(84, 193, 8, 17, 2);
    fill(252, 252, 252);
    rect(86, 196, 4, 12, 2);

    popMatrix();

};

    lanternThing(0, 0);
    lanternThing(24, 0);
    lanternThing(95, 107);
    lanternThing(117.5, 107);
    lanternThing(215, 107);
    
    stroke(0, 0, 0);
    strokeWeight(1);
    fill(112, 112, 112);
    rect(296, 292, 34.5, 5);

    //}

pushMatrix();
scale(0.7);
translate(0, 219);
    stroke(0, 0, 0);
    strokeWeight(2);
    fill(112, 112, 112);

    beginShape();

    vertex(10, 162);
    vertex(134, 162);
    vertex(134, 156);
    vertex(143, 156);
    vertex(143, 323);
    vertex(272, 323);
    vertex(274, 318);
    vertex(282, 318);
    vertex(284, 323);
    vertex(472, 323);
    vertex(472, 330);
    vertex(135, 330);
    vertex(135, 170);
    vertex(10, 170);
    vertex(10, 162);

    endShape();

    stroke(0, 0, 0);
    fill(120, 137, 143);
    rect(143, 163, 8, 160);

    var c = 167;
    while (c < 320) {
    stroke(0, 0, 0);
    strokeWeight(0.3);
    fill(225, 238, 242);
    rect(144, c, 4, 10, 20);

    c+=22;
}

    var c = 183;
    while (c < 295) {
    noStroke();
    fill(0, 0, 0);
    rect(144, c, 6, 1);

    c+=22;
    stroke(23, 23, 23);
    fill(225, 238, 242);
    rect(291, 255, 10, 4, 20);
    rect(319, 255, 10, 4, 20);
    fill(0, 0, 0);
    rect(309, 256, 1, 5);
}
popMatrix();
popMatrix();
};

var cursivefont = createFont("cursive");
var regularfont = createFont("sans-serif");
var electrical = function(x,y,s){
         /** Author: Superelectronic12@Superelectronic **/
/** POV: you entered electrical  ̿̿ ̿̿ ̿̿ ̿'̿'\̵͇̿̿\з= ( ▀ ͜͞ʖ▀) **/
    pushMatrix();
    translate(x,y);
    scale(s);


noStroke();
fill(97, 97, 64);
rect(0,0,400,600);
rect(400,140,190,40);
rect(0,600,250,150);
rect(0,749,150,120);
triangle(400,170,600,172,400,350);

triangle(249,600,400,600,249,750);

fill(117, 117, 81);
strokeWeight(2);
stroke(64, 64, 40);
rect(0,100,600,10);
rect(0,100,10,770);
rect(180,100,420,40);
rect(0,350,220,120);
beginShape();

vertex(600,130);
vertex(600,170);
vertex(590,180);
vertex(590,130);
endShape();

beginShape();
vertex(399,350);
vertex(390,360);
vertex(390,600);
vertex(399,600);
vertex(399,350);


endShape();
noStroke();
rect(0,100,600,9);
rect(181,100,419,39);
rect(0,100,9,500);


fill(79, 79, 55);
strokeWeight(2);
stroke(64, 64, 40);
rect(10,110,170,10);
rect(180,140,410,10);
rect(10,470,210,10);








fill(145, 145, 101);
stroke(20);
rect(0,-5,600,105);

noStroke();
fill(69, 69, 48);
rect(20,130,50,40,10);


fill(99, 99, 70);
rect(25,40,40,30);
rect(130,45,30,20);
noStroke();
fill(0,0,0,30);
rect(170,60,70,50);
rect(170,100,70,10);

rect(250,60,70,50);
rect(250,100,70,10);

rect(330,60,70,50);
rect(330,100,70,10);


fill(124, 140, 143);
strokeWeight(3);
stroke(82, 106, 110);
rect(190,40,70,75);
rect(270,40,70,75);
rect(350,40,70,75);


fill(104, 122, 125);
rect(190,20,70,20);
rect(270,20,70,20);
rect(350,20,70,20);

fill(80);
stroke(91, 101, 102);
rect(245,70,8,16,5);
rect(355,70,8,16,5);

fill(184, 184, 184);
noStroke();
rect(215,50,20,15,2);
rect(375,50,20,15,2);
fill(79, 77, 107);
rect(215,50,20,5,2);
rect(375,50,20,5,2);
textFont(cursivefont,8);

fill(0);
text("010",217,62);
text("10 1",377,62);
textFont(regularfont);
fill(119, 141, 145);
stroke(111, 131, 135);
rect(285,50,40,30);

noStroke();
fill(111, 131, 135);
ellipse(290,55,3,3);
ellipse(320,55,3,3);
ellipse(290,75,3,3);
ellipse(320,75,3,3);


rect(285,85,40,25);


strokeWeight(2);
fill(130, 127, 127);
stroke(115, 113, 113);
rect(440,1,159,43);
fill(133, 130, 130);
rect(440,47 ,159,90);
fill(166, 161, 161);
rect(440,34,159,100);
rect(440,69,53,30);



line(493,0,493,133);
line(546,0,546,133);
line(466,70,466,96);


noStroke();
fill(115, 113, 113);
rect(442,115,12,2,5);
rect(442,118,12,2,5);
rect(442,121,12,2,5);
rect(442,124,12,2,5);
rect(442,127,12,2,5);

rect(477,115,12,2,5);
rect(477,118,12,2,5);
rect(477,121,12,2,5);
rect(477,124,12,2,5);
rect(477,127,12,2,5);
pushMatrix();
translate(107,0);
rect(442,115,12,2,5);
rect(442,118,12,2,5);
rect(442,121,12,2,5);
rect(442,124,12,2,5);
rect(442,127,12,2,5);

rect(477,115,12,2,5);
rect(477,118,12,2,5);
rect(477,121,12,2,5);
rect(477,124,12,2,5);
rect(477,127,12,2,5);



popMatrix();

rect(500,115,12,2,5);

fill(0,0,0,50);
rect(500,50,40,50);

fill(140, 140, 140);
rect(570,60,25,2,5);
rect(560,110,20,2,5);
rect(570,86,2,24,5);

fill(255,255,255,50);
rect(445,45,5,10,5);
rect(445,47,5,6,5);


fill(80);
stroke(91, 101, 102);
rect(472,78,4,8,5);
rect(455,78,4,8,5);


strokeWeight(2);
stroke(168, 3, 3);
fill(0,0,0,0);
bezier(440,0,445,50,460,65,450,69);

fill(0);
noStroke();
arc(505,133,20,-15,0,180);
strokeWeight(3);
stroke(112, 0, 0);
fill(0,0,0,0);
bezier(510,130,445,270,250,270,200,370);
stroke(20, 20, 20);
bezier(500,128,400,150,400,300,230,230);
//bezier(0,200,400,150,-100,300,228,230);
stroke(4, 0, 59);
bezier(505,130,475,270,130,270,120,370);
stroke(4, 0, 59);
bezier(508,128,400,270,230,270,80,360);
stroke(121, 125, 11);
bezier(506,130,300,240,320,200,420,330);
stroke(112, 0, 0);
bezier(500,128,430,270,230,270,100,370);



strokeWeight(3);
stroke(82, 106, 110);
fill(104, 122, 125);
rect(1,340,210,40);
fill(124, 140, 143);
rect(1,380,210,75);
rect(1,370,210,10);
line(70,380,70,455);
line(70,410,130,410);

line(130,380,130,455);


fill(40);
strokeWeight(2);
stroke(60);
rect(103,420,4,8,5);
rect(93,420,4,8,5);
fill(255,255,255,20);
noStroke();
rect(75,415,10,5,5);
rect(76,415,6,5,5);
rect(77,415,1,5,5);
fill(0,0,0,50);
rect(7,385,58,65);
fill(25);
rect(138,383,23,67);
rect(178,383,23,67);
for(var i = 0; i<6; i++){
    fill(89, 16, 2);
 rect(138,385+(i*11),8,3,3);   
  rect(153,391+(i*11),8,3,3); 
 fill(38, 46, 6);
 rect(138,391+(i*11),8,3,3); 
  rect(153,385+(i*11),8,3,3); 
  pushMatrix();
  translate(40,0);
   fill(89, 16, 2);
 rect(138,385+(i*11),8,3,3);   
  rect(153,391+(i*11),8,3,3); 
 fill(38, 46, 6);
 rect(138,391+(i*11),8,3,3); 
  rect(153,385+(i*11),8,3,3); 
  
  popMatrix();
}


strokeWeight(3);
stroke(8, 4, 66);
line(0,290,160,373);
stroke(0);
line(0,250,150,375);
stroke(120,0,0);
line(0,270,165,375);
stroke(0);
fill(0,0,0,0);
bezier(192,430,300,470,100,510,0,500);
stroke(9, 3, 40);
bezier(188,435,150,490,350,510,397,500);
stroke(9, 3, 40);
bezier(154,400,140,400,100,410,0,310);
pushMatrix();
scale(2);
drawVent(10, 60);
popMatrix();

//find meeeee
if(diverted === false) {
            fill(255, 255, 0);
            beginShape();
            if(dist(playerX, playerY, -2937, 335) < 150) {
                fill(255, 255, 255);
                canDivert = true;
                strokeWeight(3);
                stroke(255, 255, 0);
                fill(255, 255, 0, 200);
                rectMode(CENTER);
                rect(145, 55, 25, 15);
            }
            else{
            fill(255, 255, 0, 50);
            canDivert = false;
            rectMode(CENTER);
            strokeWeight(3);
                stroke(255, 255, 0);
                rect(145, 55, 25, 15);
            }
}
popMatrix();
};


cafeteria(0, 0, 1.6);
img = get();

//menu button extra sizes
var pbew = 0;
var hbew = 0;
var cbew = 0;

//stars for menu background
var starXs = [];
for(var i = 0; i < 30; i++) {
    starXs.push(random(0, 600));
}
var starYs = [];
for(var i = 0; i < 30; i++) {
    starYs.push(random(0, 600));
}
var starSs = [];
for(var i = 0; i < 30; i++) {
    starSs.push(random(1, 3));
}

//and finally here is the code for the actual game

draw=function() {
if(!mouseIsPressed) {
        clicked = false;
    }
if(state === "menu") {
    background(0, 0, 0);
    fill(255, 255, 255);
    noStroke();
    for(var i in starXs) {
        ellipse(starXs[i], starYs[i], starSs[i]+1, starSs[i]+1);
        starXs[i]-=starSs[i];
        if(starXs[i] < -3) {
            starXs[i] = 603;
            starYs[i] = random(0, 600);
        }
    }
    textFont(createFont("Comic Sans MS Thin"));
    textAlign(CENTER, CENTER);
    textSize(70);
    text("  MONG US", 300, 100);
    textSize(30);
    text("Read the Credits page before playing", 300, 155);
    textSize(40+pbew/10);
    text("PLAY", 300, 380);
    textSize(40+hbew/10);
    text("HOW", 300, 460);
    textSize(40+cbew/10);
    text("CREDITS", 300, 540);
    textAlign(LEFT, BASELINE);
    drawCharacter(width/2, height/2-30, 2, orientation, beanColors[5], 1);
    noFill();
    stroke(255, 255, 255);
    strokeWeight(10);
    rect(300, 380, 300+pbew, 50, 2);
    rect(300, 460, 300+hbew, 50, 2);
    rect(300, 540, 300+cbew, 50, 2);
    fill(255, 255, 255);
    if(mouseX > 150-pbew && mouseX < 450+pbew && mouseY > 380-25 && mouseY < 380+25) {
        pbew = 20;
        cursor("POINTER");
        if(clicked) {
            cursor("DEFAULT");
            state = "game";
        }
    }
    else if (mouseX > 150-hbew && mouseX < 450+hbew && mouseY > 460-25 && mouseY < 460+25) {
        hbew = 20;
        cursor("POINTER");
        if(clicked) {
            cursor("DEFAULT");
            state = "how";
        }
    }
    else if (mouseX > 150-hbew && mouseX < 450+hbew && mouseY > 540-25 && mouseY < 540+25) {
        cbew = 20;
        cursor("POINTER");
        if(clicked) {
            cursor("DEFAULT");
            state = "credits";
        }
    }
    else {
        pbew = 0;
        hbew = 0;
        cbew = 0;
        cursor("DEFAULT");
    }
    strokeWeight(3);
    //among us character that looks like "A"
    pushMatrix();
    scale(0.7);
    translate(20, 85);
    line(100, 100, 120, 100);
    line(150, 100, 170, 100);
    line(120, 100, 120, 80);
    line(150, 100, 150, 80);
    noFill();
    smooth();
    arc(135, 79, 30, 30, -180, 0);
    bezier(100, 100, 61, -26, 196, -85, 170, 100);
    bezier(173, 70, 193, 50, 180, 2, 168, 9);
    rect(130, 20, 50, 30, 10);
    popMatrix();
}
if(state === "game") {
background(0, 0, 0);


//navigation room
drawNavigationRoom(-playerX, -playerY, 1.1);
//weapons room
fill(76, 84, 89);
rect(-playerX-954, -playerY+-480, 30, 73);
stroke(31, 31, 31);
rect(-playerX-949, -playerY+-470, 20, 55);
WeaponsRoom(-playerX-627, -playerY-439, 2.2);
//o2 room
O2(-playerX-1211, -playerY+-75, 1.45);
//shields room
shields(-playerX+-872, -playerY+963, 1.8);
//cafeteria
pushMatrix();
scale(1.6, 1.6);
image(img, -playerX/1.6-1299, -playerY/1.6-504);
popMatrix();
//admin room
adminRoom(-playerX-1077, -playerY+689, 1);

//communications room
communications(-playerX-1514, -playerY+1378, 1.60);
//medbay
medbay(-playerX-2550, -playerY-248, 1.9);

//electrical
electrical(-playerX-2710, -playerY+600, 0.5);

//part of hallway connecting lower engine, storage, and electrical {
rectMode(CORNER);
fill(225, 238, 242);
noStroke();
rect(-playerX-2805, -playerY+1131, 334, 110); 
rect(-playerX-2710, -playerY+950, 150, 290);
stroke(0, 0, 0);
    strokeWeight(2);
    fill(154, 191, 196);
    rect(-playerX-2802, -playerY+1029, 90, 85);
    rect(-playerX-2559, -playerY+1029, 86, 85);
    
    stroke(0, 0, 0);
    strokeWeight(3);
    fill(120, 137, 143);
    rect(-playerX-2802, -playerY+1029+86, 90, 13);
    rect(-playerX-2559, -playerY+1029+86, 85, 13);
    stroke(0, 0, 0);
    strokeWeight(1.0);
    fill(131, 151, 158);
    rect(-playerX-2802, -playerY+1099, 50, 8);
rectMode(CENTER);
//}
//hallway connecting lower engine, electrical, and storage
//{
IDK(-playerX-3300, -playerY+287, 2.5);
//}

//engine rooms
//upper engine
drawUpperEngine(-playerX-3320, -playerY-648, 1.3);
//lower engine
EngineFloor(-playerX/2.9+-1235, -playerY/2.9+186, 1.9, false);
drawEngine(-playerX+-3622, -playerY+531);
rectMode(CORNER);
//drawLowerEngine(-playerX-3476, -playerY+514, 1.3);
//security room
restOfSecurity(-playerX-3098, -playerY-50, 1.3);
//reactor room
ReactorRoom(-playerX-4005, -playerY-318, 4.1);
rectMode(CORNER);

//hallway from o2 to shields
//{
fill(125, 150, 158);
noStroke();
rect(-playerX+-415, -playerY+143, 198, 479);
rect(-playerX+-707, -playerY+-75, 198, 246);
rect(-playerX+-775, -playerY+143, 360, 143);
rect(-playerX+-650, -playerY+622, 433, 155);
rect(-playerX+-650, -playerY+765, 198, 322);
rect(-playerX+-650, -playerY+765, 198, 246);
fill(66, 66, 66);
rect(-playerX-232, -playerY+143, 15, 123);
rect(-playerX-232, -playerY+418, 15, 359);
rect(-playerX-509, -playerY+128, 292, 15);
rect(-playerX-775, -playerY+128, 68, 15);
rect(-playerX-707, -playerY+-75, 15, 218);
rect(-playerX-524, -playerY+-75, 15, 218);
stroke(37, 55, 57);
pushMatrix();
scale(1.4);
rectMode(CORNER);
translate(-playerX/1.4-605, -playerY/1.4+-167);
        fill(76, 114, 125);
        rect(38, 260, 12, 110, 3);
        for(var i = -3; i < 20; i++){
          line(40, 275+i*5, 48, 275+i*5);
        }
popMatrix();
fill(105, 128, 149);
stroke(0, 0, 0);
rect(-playerX-775, -playerY+55, 68, 73);
rect(-playerX-508, -playerY+55, 292, 73);
rect(-playerX-651, -playerY+547, 235, 73);
noStroke();
fill(87, 105, 122);
rect(-playerX-742, -playerY+56, 2, 71);
pushMatrix();
translate(-playerX-717, -playerY+430);
scale(1.777);
strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 110, 12, 3);
        for(var i = 0; i < 18; i++){
          line(i*6+42, 262, i*6+42, 271);
        }
popMatrix();
rectMode(CORNER);

//for(var toNav = -playerX-769; toNav < -playerX+-680; toNav+=52) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(-playerX-774, -playerY+129, 30, 10, 20);
    rect(-playerX-740, -playerY+129, 30, 10, 20);
    fill(5, 4, 5);
    noStroke();
    rect(-playerX-743, -playerY+131, 2, 10);
    rect(-playerX-708, -playerY+131, 2, 10);
//}
for(var toNav1 = -playerX-1282; toNav1 < -playerX+-987; toNav1+=51) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(toNav1+774, -playerY+129, 30, 10, 20);
    rect(-playerX-740, -playerY+129, 30, 10, 20);
    fill(5, 4, 5);
    noStroke();
    rect(toNav1+762, -playerY+131, 2, 10);
    rect(-playerX-708, -playerY+131, 2, 10);
}
pushMatrix();
translate(-playerX-887, -playerY+47);
strokeWeight(2);
        stroke(0, 0, 0);
        fill(255, 196, 0);
        rect(130, 8, 5, 26);
        strokeWeight(3);
        fill(138, 151, 156);
        rect(125, 33, 40, 24, 2);
        noStroke();
        fill(179, 179, 179);
        beginShape();
        vertex(134, 39);
        vertex(146, 45);
        vertex(158, 39);
        vertex(158, 53);
        vertex(146, 46);
        vertex(134, 53);
        vertex(134, 39);
        endShape();
        fill(0, 0, 0);
        strokeWeight(2);
        stroke(102, 102, 102);
        ellipse(146, 46, 4, 4);
        popMatrix();
stroke(99, 99, 99);
line(-playerX+-506, -playerY+104, -playerX+-323, -playerY+104);
line(-playerX+-323, -playerY+104, -playerX+-313, -playerY+90);
line(-playerX+-313, -playerY+90, -playerX+-313, -playerY+57);
line(-playerX+-345, -playerY+104, -playerX+-313-22, -playerY+90);
line(-playerX+-313-22, -playerY+90, -playerX+-313-22, -playerY+57);
line(-playerX+-263, -playerY+104, -playerX+-275, -playerY+90);
line(-playerX+-275, -playerY+90, -playerX+-275, -playerY+57);
line(-playerX+-262, -playerY+104, -playerX+-219, -playerY+104);
fill(87, 105, 122);
rect(-playerX-361, -playerY+57, 2, 69);
rect(-playerX-612, -playerY+549, 2, 69);
fill(84, 84, 84);
stroke(64, 64, 64);
rect(-playerX-465, -playerY+56, 10, 60, 0, 0, 0, 30);
rect(-playerX-465, -playerY+106, 247, 10, 0, 0, 0, 30);
rect(-playerX-450, -playerY+56, 5, 40, 0, 0, 0, 30);
rect(-playerX-450, -playerY+92, 232, 5, 0, 0, 0, 30);
rect(-playerX-545, -playerY+548, 5, 65, 0, 0, 30, 0);
rect(-playerX-650, -playerY+610, 109, 5, 0, 0, 50, 0);
noStroke();
fill(255, 255, 255, 25);
arc(-playerX-507, -playerY+57, 220, 145, 0, 90);
arc(-playerX+-218, -playerY+57, 220, 145, 90, 180);
stroke(64, 64, 64);
fill(168, 168, 168);
rect(-playerX-484, -playerY+60, 12, 35, 4);
rect(-playerX+-235, -playerY+60, 12, 35, 4);

noStroke();
fill(201, 248, 255);
rect(-playerX-481, -playerY+66, 7, 23, 10);
rect(-playerX+-232, -playerY+66, 7, 23, 10);
stroke(64, 64, 64);
fill(168, 168, 168);
rect(-playerX-646, -playerY+552, 12, 35, 4);
rect(-playerX+-431, -playerY+552, 12, 35, 4);
rect(-playerX+-472, -playerY+552, 12, 35, 4);

noStroke();
fill(201, 248, 255);
rect(-playerX-643, -playerY+558, 7, 23, 10);
rect(-playerX+-428, -playerY+558, 7, 23, 10);
rect(-playerX+-469, -playerY+558, 7, 23, 10);
/*
pushMatrix();
scale(1.4);
stroke(37, 55, 57);
translate(-playerX/1.4-400, -playerY/1.4+-167);
        fill(76, 114, 125);
        rect(38, 270, 12, 101, 3);
        for(var i = 0; i < 20; i++){
          line(40, 275+i*5, 48, 275+i*5);
        }
popMatrix();
*/
noFill();
stroke(105, 132, 140);
rect(-playerX+-487, -playerY+145, 241/3, 138, 10);
rect(-playerX+-402, -playerY+145, 241/3, 138, 10);
rect(-playerX+-317, -playerY+145, 241/3, 138, 10);
rect(-playerX+-396, -playerY+296, 159, 159, 10);
rect(-playerX+-396, -playerY+459, 159, 159, 10);
rect(-playerX+-348, -playerY+629, 110, 138, 10);
rect(-playerX+-433, -playerY+629, 241/3, 138, 10);
rect(-playerX+-596, -playerY+145, 241/3+3, 138, 10);
rect(-playerX+-684, -playerY+145, 241/3+3, 138, 10);
rect(-playerX+-772, -playerY+145, 241/3+3, 138, 10);
rect(-playerX+-689, -playerY+60, 161, 241/3, 10);
rect(-playerX+-689, -playerY+-60, 161, 241/3, 10);
//to shields
rect(-playerX+-645, -playerY+639, 187, 241/3, 10);
rect(-playerX+-645, -playerY+723, 187, 241/3, 10);
rect(-playerX+-645, -playerY+807, 187, 241/3, 10);
rect(-playerX+-645, -playerY+919, 187, 241/3, 10);
rect(-playerX+-645, -playerY+1004, 187, 241/3, 10);
strokeWeight(1);
for(var toNavF = -playerX-479; toNavF < -playerX+-232; toNavF+=10) {
    rect(toNavF-3, -playerY+150, 2, 128);
}
for(var toNavF = -playerY-60; toNavF < -playerY+255; toNavF+=10) {
    rect(-playerX-391, toNavF+362, 150, 2);
}
for(var toNavF = -playerX-426; toNavF < -playerX+-232; toNavF+=10) {
    rect(toNavF-3, -playerY+634, 2, 128);
}
for(var toNavF = -playerX-764; toNavF < -playerX+-511; toNavF+=10) {
    rect(toNavF-3, -playerY+150, 2, 128);
}
for(var toNavF = -playerY-417; toNavF < -playerY+-220; toNavF+=10) {
    rect(-playerX-684, toNavF+362, 150, 2);
}
for(var toNavF = -playerY-417; toNavF < -playerY+-172; toNavF+=10) {
    rect(-playerX-641, toNavF+1060, 179, 2);
}
for(var toNavF = -playerY-417; toNavF < -playerY+-265; toNavF+=10) {
    rect(-playerX-641, toNavF+1340, 179, 2);
}
pushMatrix();
translate(-playerX-552, -playerY+-160);
scale(1.2);
strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 12, 110, 3);
        for(var i = 0; i < 20; i++){
          line(40, 275+i*5, 48, 275+i*5);
        }
        
        noStroke();
        fill(0, 0, 0);
        beginShape();
        curveVertex(36, 182);
        curveVertex(36, 182);
        curveVertex(36, 254);
        curveVertex(40, 268);
        curveVertex(49, 270);
        curveVertex(54, 255);
        curveVertex(54, 193);
        curveVertex(52, 181);
        curveVertex(36, 180);
        endShape();
        
        stroke(0, 0, 0);
        fill(87, 122, 131);
        rect(37, 181, 15, 15);
        fill(131, 168, 180);
        rect(37, 196, 15, 52);
        fill(176, 213, 225);
        beginShape();
        curveVertex(45, 249);
        curveVertex(38, 249);
        curveVertex(40, 265);
        curveVertex(46, 268);
        curveVertex(50, 266);
        curveVertex(52, 258);
        curveVertex(51, 249);
        curveVertex(38, 258);
        endShape();
popMatrix();
noStroke();
fill(255, 255, 255, 25);
arc(-playerX-649, -playerY+549, 150, 145, 0, 90);
arc(-playerX+-457, -playerY+549, 150, 145, 90, 180);
fill(66, 66, 66);
noStroke();
rect(-playerX-650, -playerY+622, 250, 15);
strokeWeight(2);
for(var toNav = -playerX-645; toNav < -playerX+-402; toNav+=52) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(toNav, -playerY+623, 30, 10, 20);
    fill(5, 4, 5);
    noStroke();
    rect(toNav-11, -playerY+625, 2, 10);
}
pushMatrix();
translate(-playerX-498, -playerY+331);
scale(1.2);
strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 12, 110, 3);
        for(var i = 0; i < 20; i++){
          line(40, 275+i*5, 48, 275+i*5);
        }
        
        noStroke();
        fill(0, 0, 0);
        beginShape();
        curveVertex(36, 182);
        curveVertex(36, 182);
        curveVertex(36, 254);
        curveVertex(40, 268);
        curveVertex(49, 270);
        curveVertex(54, 255);
        curveVertex(54, 193);
        curveVertex(52, 181);
        curveVertex(36, 180);
        endShape();
        
        stroke(0, 0, 0);
        fill(87, 122, 131);
        rect(37, 181, 15, 15);
        fill(131, 168, 180);
        rect(37, 196, 15, 52);
        fill(176, 213, 225);
        beginShape();
        curveVertex(45, 249);
        curveVertex(38, 249);
        curveVertex(40, 265);
        curveVertex(46, 268);
        curveVertex(50, 266);
        curveVertex(52, 258);
        curveVertex(51, 249);
        curveVertex(38, 258);
        endShape();
popMatrix();



noStroke();
fill(66, 66, 66);
rect(-playerX-415, -playerY+286, 15, 336);
drawVent(-playerX-625, -playerY+650, 1);
//}
//the hallway outside navigation
//{
strokeWeight(2);
fill(105, 128, 149);
noStroke();
rect(-playerX-200, -playerY+200, 239, 73); 
stroke(0, 0, 0);
rect(-playerX+-20, -playerY+225, 30, 20, 1);
fill(125, 150, 158);
noStroke();
rect(-playerX+-200, -playerY+275, 241, 143);
fill(92, 92, 92);
textSize(20);
text("Z", -playerX-10, -playerY+243);
fill(66, 66, 66);
rect(-playerX-200, -playerY+275, 241, 15);
strokeWeight(2);
for(var toNav = -playerX-200; toNav < -playerX+22; toNav+=52) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(toNav, -playerY+277, 30, 10, 20);
    fill(5, 4, 5);
    noStroke();
    rect(toNav-11, -playerY+277, 2, 10);
}
for(var toNav = -playerY+145; toNav < -playerY+267; toNav+=42) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(-playerX+-230, toNav, 10, 30, 20);
    fill(5, 4, 5);
    noStroke();
    rect(-playerX-232, toNav+33, 15, 3);
}
for(var toNav = -playerY+-75; toNav < -playerY+102; toNav+=42) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(-playerX+-521, toNav, 10, 30, 20);
    fill(5, 4, 5);
    noStroke();
    rect(-playerX-523, toNav+33, 15, 3);
}
for(var toNav = -playerY+-75; toNav < -playerY+102; toNav+=42) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(-playerX+-704, toNav, 10, 30, 20);
    fill(5, 4, 5);
    noStroke();
    rect(-playerX-708, toNav+33, 15, 3);
}
for(var toNav = -playerY+423; toNav < -playerY+749; toNav+=45) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(-playerX+-230, toNav, 10, 30, 20);
    fill(5, 4, 5);
    noStroke();
    rect(-playerX-232, toNav+35, 15, 3);
}
for(var toNav = -playerY+291; toNav < -playerY+603; toNav+=42) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(-playerX+-414, toNav, 10, 30, 20);
    fill(5, 4, 5);
    noStroke();
    rect(-playerX-415, toNav+33, 15, 3);
}


stroke(99, 99, 99);
line(-playerX+-200, -playerY+270, -playerX+-80, -playerY+270);
line(-playerX+-25, -playerY+250, -playerX+38, -playerY+250);
line(-playerX+-80, -playerY+270, -playerX+-25, -playerY+250);


noStroke();
fill(150, 0, 0);
textFont(createFont("monospace"));
textSize(15);
text("NAVIGATION", -playerX-175, -playerY+255);
rect(-playerX-90, -playerY+252, 129, 3);

fill(87, 105, 110);
rect(-playerX-83, -playerY+200, 5, 73);

fill(84, 84, 84);
stroke(64, 64, 64);
rect(-playerX-60, -playerY+200, 10, 70, 0, 0, 0, 30);
rect(-playerX-60, -playerY+260, 99, 10, 0, 0, 0, 30);

fill(168, 168, 168);
rect(-playerX-195, -playerY+205, 12, 35, 4);
rect(-playerX+21, -playerY+205, 12, 35, 4);

noStroke();
fill(201, 248, 255);
rect(-playerX-192, -playerY+211, 7, 23, 10);
rect(-playerX+24, -playerY+211, 7, 23, 10);
fill(255, 255, 255, 25);

arc(-playerX-200, -playerY+200, 125, 145, 0, 90);
arc(-playerX+40, -playerY+200, 125, 145, 90, 180);

//the detail on the floor

noFill();
stroke(105, 132, 140);
rect(-playerX+-200, -playerY+295, 241/3, 118, 10);
rect(-playerX+-120, -playerY+295, 241/3, 118, 10);
rect(-playerX+-40, -playerY+295, 241/3, 118, 10);
strokeWeight(1);
for(var toNavF = -playerX-193; toNavF < -playerX+46; toNavF+=11) {
    rect(toNavF-3, -playerY+300, 2, 107);
}
pushMatrix();
translate(-playerX-258, -playerY+0);
scale(1.1);
strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 12, 110, 3);
        for(var i = 0; i < 20; i++){
          line(40, 275+i*5, 48, 275+i*5);
        }
        
        noStroke();
        fill(0, 0, 0);
        beginShape();
        curveVertex(36, 182);
        curveVertex(36, 182);
        curveVertex(36, 254);
        curveVertex(40, 268);
        curveVertex(49, 270);
        curveVertex(54, 255);
        curveVertex(54, 193);
        curveVertex(52, 181);
        curveVertex(36, 180);
        endShape();
        
        stroke(0, 0, 0);
        fill(87, 122, 131);
        rect(37, 181, 15, 15);
        fill(131, 168, 180);
        rect(37, 196, 15, 52);
        fill(176, 213, 225);
        beginShape();
        curveVertex(45, 249);
        curveVertex(38, 249);
        curveVertex(40, 265);
        curveVertex(46, 268);
        curveVertex(50, 266);
        curveVertex(52, 258);
        curveVertex(51, 249);
        curveVertex(38, 258);
        endShape();
popMatrix();
//}
//the hallway connecting weapons and cafeteria
//{
fill(125, 150, 158);
noStroke();
rect(-playerX+-1115, -playerY+-406, 164, 142);
pushMatrix();
translate(-playerX-999, -playerY+-744);
scale(1.3);
strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 12, 110, 3);
        for(var i = -2; i < 20; i++){
          line(40, 275+i*5, 48, 275+i*5);
        }
popMatrix();

fill(66, 66, 66);
rect(-playerX-1114, -playerY+-406, 164, 15);
fill(98, 119, 138);
noStroke();
rect(-playerX-1115, -playerY+-479, 161, 69);
fill(87, 105, 122);
rect(-playerX-1055, -playerY-478, 2, 68);
fill(255, 255, 255, 25);
arc(-playerX-1115, -playerY+-480, 125, 136, 0, 90);
arc(-playerX-955, -playerY+-480, 125, 136, 90, 180);
strokeWeight(2);
for(var toNav = -playerX-1100; toNav < -playerX+-954; toNav+=52) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(toNav, -playerY+-405, 30, 10, 20);
    fill(5, 4, 5);
    noStroke();
    rect(toNav-11, -playerY-405, 2, 10);
}

noFill();
stroke(105, 132, 140);
rect(-playerX+-1114, -playerY-387, 241/3-2, 118, 10);
rect(-playerX+-1032, -playerY-387, 241/3-2, 118, 10);
strokeWeight(1);
for(var toNavF = -playerX-1108; toNavF < -playerX+-946; toNavF+=11) {
    rect(toNavF-3, -playerY-381, 2, 107);
}
pushMatrix();
translate(-playerX-1182, -playerY+-744);
scale(1.3);
rectMode(CORNER);
strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 12, 110, 3);
        for(var i = -2; i < 20; i++){
          line(40, 275+i*5, 48, 275+i*5);
        }
popMatrix();
fill(168, 194, 196);
rect(-playerX-1145, -playerY+-480, 30, 73);
stroke(118, 148, 148);
rect(-playerX-1140, -playerY+-470, 20, 55);
//}
//hallway connecting cafeteria, storage, and admin
//{
fill(125, 150, 158);
rect(-playerX+-1675, -playerY+137, 198, 836);
noStroke();
rect(-playerX+-1478, -playerY+553, 200, 142);
noStroke();
fill(98, 119, 138);
stroke(0, 0, 0);
rect(-playerX-1477, -playerY+468, 199, 69);
noStroke();
fill(255, 255, 255, 25);
arc(-playerX-1477, -playerY+468, 130, 150, 0, 90);
arc(-playerX-1272, -playerY+468, 130, 150, -270, -180);
stroke(13, 13, 13);
strokeWeight(3);
fill(66, 66, 66);
rect(-playerX-1477, -playerY+536, 199, 15);
rect(-playerX-1675, -playerY+137, 15, 636);
rect(-playerX-1490, -playerY+137, 15, 414);
rect(-playerX-1490, -playerY+696, 15, 77);
fill(168, 168, 168);
rect(-playerX-1450, -playerY+473, 12, 35, 4);
rect(-playerX-1313, -playerY+473, 12, 35, 4);
fill(201, 248, 255);
strokeWeight(1);
rect(-playerX-1447, -playerY+476, 6, 28, 10);
rect(-playerX-1310, -playerY+476, 6, 28, 10);
strokeWeight(3);
pushMatrix();
translate(-966, 215);
for(var toNav = -playerY+-75; toNav < -playerY+314; toNav+=42) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(-playerX+-521, toNav, 10, 30, 20);
    fill(5, 4, 5);
    noStroke();
    rect(-playerX-523, toNav+33, 15, 3);
}
popMatrix();
pushMatrix();
translate(-966, 774);
for(var toNav = -playerY+-75; toNav < -playerY+14; toNav+=42) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(-playerX+-521, toNav, 10, 30, 20);
    fill(5, 4, 5);
    noStroke();
    rect(-playerX-523, toNav+33, 15, 3);
}
popMatrix();
pushMatrix();
translate(-966, 215);
for(var toNav = -playerY+-75; toNav < -playerY+523; toNav+=42.6) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(-playerX+-707, toNav, 10, 30, 20);
    fill(5, 4, 5);
    noStroke();
    rect(-playerX-709, toNav+33, 15, 3);
}
popMatrix();
//thing 1 {
pushMatrix();
translate(-playerX-1515, -playerY+296);
scale(1.1, 0.95);
strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 12, 159, 3);
        for(var i = 0; i < 30; i++){
          line(40, 275+i*5, 48, 275+i*5);
        }
        
        noStroke();
        fill(0, 0, 0);
        beginShape();
        curveVertex(36, 182);
        curveVertex(36, 182);
        curveVertex(36, 254);
        curveVertex(40, 268);
        curveVertex(49, 270);
        curveVertex(54, 255);
        curveVertex(54, 193);
        curveVertex(52, 181);
        curveVertex(36, 180);
        endShape();
        
        stroke(0, 0, 0);
        fill(87, 122, 131);
        rect(37, 181, 15, 15);
        fill(131, 168, 180);
        rect(37, 196, 15, 52);
        fill(176, 213, 225);
        beginShape();
        curveVertex(45, 249);
        curveVertex(38, 249);
        curveVertex(40, 265);
        curveVertex(46, 268);
        curveVertex(50, 266);
        curveVertex(52, 258);
        curveVertex(51, 249);
        curveVertex(38, 258);
        endShape();
popMatrix();
//}
//thing 2 {

pushMatrix();
translate(-playerX-1334, -playerY+296);
scale(1.1, 0.95);
strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 12, 159, 3);
        for(var i = 0; i < 30; i++){
          line(40, 275+i*5, 48, 275+i*5);
        }
        
        noStroke();
        fill(0, 0, 0);
        beginShape();
        curveVertex(36, 182);
        curveVertex(36, 182);
        curveVertex(36, 254);
        curveVertex(40, 268);
        curveVertex(49, 270);
        curveVertex(54, 255);
        curveVertex(54, 193);
        curveVertex(52, 181);
        curveVertex(36, 180);
        endShape();
        
        stroke(0, 0, 0);
        fill(87, 122, 131);
        rect(37, 181, 15, 15);
        fill(131, 168, 180);
        rect(37, 196, 15, 52);
        fill(176, 213, 225);
        beginShape();
        curveVertex(45, 249);
        curveVertex(38, 249);
        curveVertex(40, 265);
        curveVertex(46, 268);
        curveVertex(50, 266);
        curveVertex(52, 258);
        curveVertex(51, 249);
        curveVertex(38, 258);
        endShape();
popMatrix();
//
//}
pushMatrix();
translate(-339, 943);
for(var toNav = -playerX-1100; toNav < -playerX+-954; toNav+=52) {
    stroke(0, 0, 0);
    fill(201, 248, 255);
    rect(toNav, -playerY+-405, 30, 10, 20);
    fill(5, 4, 5);
    noStroke();
    rect(toNav-11, -playerY-405, 2, 10);
}
popMatrix();
pushMatrix();
translate(-1338, 280);
fill(105, 128, 149);
stroke(0, 0, 0);
strokeWeight(2);
rect(-playerX+-20, -playerY+225, 30, 20, 1);
fill(92, 92, 92);
textSize(20);
text("Z", -playerX-10, -playerY+243);
popMatrix();
strokeWeight(2);
stroke(79, 97, 112);
var alx = 1371;
var aly = 470;
line(-playerX-alx, -playerY+aly, -playerX-alx, -playerY+aly+63);
noFill();
stroke(105, 132, 140);
rect(-playerX+-1455, -playerY+556, 241/3, 135, 10);
rect(-playerX+-1455+241/3, -playerY+556, 241/3, 135, 10);
pushMatrix();
strokeWeight(1);
translate(-1257, 264);
for(var toNavF = -playerX-193; toNavF < -playerX+-31; toNavF+=11) {
    rect(toNavF-3, -playerY+294, 2, 131, 2);
}
popMatrix();
pushMatrix();
translate(-1258, -157);
noFill();
stroke(105, 132, 140);
rect(-playerX+-396, -playerY+296, 159, 159, 10);
rect(-playerX+-396, -playerY+459, 159, 159, 10);
rect(-playerX+-396, -playerY+459+163, 159, 159, 10);
rect(-playerX+-396, -playerY+459+163*2, 159, 143, 10);
popMatrix();
pushMatrix();
translate(-1254, 623);
strokeWeight(1);
for(var toNavF = -playerY-479; toNavF < -playerY+160; toNavF+=9) {
    rect(-playerX-396, toNavF, 150, 2);
}
popMatrix();

//}
//hallway connecting cafeteria, upper engine, and medbay
//{
lightCMUhallway(-playerX-2579, -playerY-599, 1.4);
//}
//hallway connecting upper engine, reactor, security, and lower engine
//{
drawDarkCorridor(-playerX/2.15+-1510, -playerY/2.15+-15, 1.15);
//}

//storage room
rectMode(CORNER);
storageRoom(-playerX-2469, -playerY+777, 1.65);

//hallway from shields to storage
//{
commsHallway(-playerX-1469, -playerY+1220, 1);
pushMatrix();
translate(-playerX-1527, -playerY+1042);
scale(1.1);
strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 12, 110, 3);
        for(var i = 0; i < 20; i++){
          line(40, 275+i*5, 48, 275+i*5);
        }
        
        noStroke();
        fill(0, 0, 0);
        beginShape();
        curveVertex(36, 182);
        curveVertex(36, 182);
        curveVertex(36, 254);
        curveVertex(40, 268);
        curveVertex(49, 270);
        curveVertex(54, 255);
        curveVertex(54, 193);
        curveVertex(52, 181);
        curveVertex(36, 180);
        endShape();
        
        stroke(0, 0, 0);
        fill(87, 122, 131);
        rect(37, 181, 15, 15);
        fill(131, 168, 180);
        rect(37, 196, 15, 52);
        fill(176, 213, 225);
        beginShape();
        curveVertex(45, 249);
        curveVertex(38, 249);
        curveVertex(40, 265);
        curveVertex(46, 268);
        curveVertex(50, 266);
        curveVertex(52, 258);
        curveVertex(51, 249);
        curveVertex(38, 258);
        endShape();
popMatrix();
//}

//doors that don't close
//{
pushMatrix();
translate(-playerX-751, -playerY+-487);
scale(1.547);
rectMode(CORNER);
strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 110, 12, 3);
        for(var i = 0; i < 18; i++){
          line(i*6+42, 262, i*6+42, 271);
        }
popMatrix();
pushMatrix();
translate(-playerX-720, -playerY+620);
scale(1.8);
strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 110, 12, 3);
        for(var i = 0; i < 18; i++){
          line(i*6+42, 262, i*6+42, 271);
        }
popMatrix();
pushMatrix();
translate(-playerX-751, -playerY+-371);
scale(1.547);
strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 110, 12, 3);
        for(var i = 0; i < 18; i++){
          line(i*6+42, 262, i*6+42, 271);
        }
//}
rectMode(CORNER);

//player controls
//{
stroke(255, 0, 0);
        if(keys[RIGHT] || keys[LEFT] || keys[UP] || keys[DOWN] || keys[87] || keys[83] || keys[65] || keys[68]) {
            clicked = false;
        walk +=0.2;
        if(keys[LEFT] || keys[65]) {
        orientation = true;
        if(get(272, 307) !== color(0, 0, 0) && get(272, 281) !== color(0, 0, 0) && get(278, 328) !== color(0, 0, 0) && keys[LEFT]|| keys[65] && get(272, 307) !== color(0, 0, 0) && get(272, 281) !== color(0, 0, 0) && get(278, 328) !== color(0, 0, 0)) {
            playerX-=playerSpeed;
        }
    }
    if(keys[RIGHT] || keys[68]) {
        orientation = false;
        //for(var i = 307; i > 300; i--) {
        if(get(325, 307) !== color(0, 0, 0) && get(327, 281) !== color(0, 0, 0) && get(325, 328) !== color(0, 0, 0) && keys[RIGHT] || get(325, 307) !== color(0, 0, 0) && get(327, 281) !== color(0, 0, 0) && get(325, 328) !== color(0, 0, 0) && keys[68]) {
            playerX+=playerSpeed;
        }
        
    
    }
    if(keys[DOWN] || keys[83]) {
        if(get(291, 335) !== color(0, 0, 0) && get(303, 335) !== color(0, 0, 0) && get(317, 335) !== color(0, 0, 0)) {
        playerY+=playerSpeed;
        }
    }
    if(keys[UP] || keys[87]) {
        if(get(289, 292) !== color(0, 0, 0) && get(304, 292) !== color(0, 0, 0) && get(317, 292) !== color(0, 0, 0)) {
        playerY-=playerSpeed;
        }
    }

}
else{
        walk = 0;
    }

    
    if(walk > 3){
        walk = 0;
    }
//}
//}

//npcs {
//this is the NPC
pushMatrix();
scale(0.6);
    for(var i = 0; i < NPCy.length; i++) {
    if(NPCstatuses[i] === true) {
    drawCharacter(NPCx[i], NPCy[i], 1, false, beanColors[i+1], 0);
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(20);
    textFont(createFont("sans serif"));
    text("Dummy "+i, NPCx[i], NPCy[i]-60);
    fill(255, 255, 255, 100);
    //println(dist(playerX/2+43, playerY/5+95, NPCx[i], NPCy[i]));
//ellipse(NPCx[i], NPCy[i], howFarAwayDoYouHaveToBeToKill, howFarAwayDoYouHaveToBeToKill);
    if(dist(playerX/2+43, playerY/5+95, NPCx[i], NPCy[i]) < howFarAwayDoYouHaveToBeToKill/2) {
        canYouKill[i] = true;
        cantKill = 255;
        if(clicked && mouseX > 370 && mouseX < 430 && mouseY > 300) {
            NPCstatuses[i] = false;
            //clicked = false;
        }
    }
    else {
        canYouKill[i] = false;
        cantKill = 70;
    }
    }
    else {
        //dead body code
        rectMode(CORNER);
        KillCharacter(NPCx[i]-195, NPCy[i]-200, 1, beanColors[i+1], deadStep[i]);
        deadStep[i]++;
    }
    }
    popMatrix();
    //}
popMatrix();
//task order
//{
rectMode(CORNER);
textAlign(LEFT, BASELINE);
fill(255, 255, 255, 100);
noStroke();
rect(10, 10, 250, 100);
fill(255, 255, 255);
textSize(20);
text("Tasks:", 15, 35);
if(aligned === false) {
    fill(255, 255, 255);
}
else{
    fill(0, 255, 0);
}
textFont(createFont("sans-serif"));
text("Navigation: Align Course", 15, 57);
if(diverted === false) {
    fill(255, 255, 255);
    text("Electrical: Divert Power", 15, 80);
}
else if(diverted === "half") {
    fill(255, 255, 0);
    text("Communications: Accept Power", 15, 80);
}
else {
    fill(255, 255, 0);
    text("Communications: Accept Power", 15, 80);
}

fill(255, 255, 255);
stroke(135, 135, 135);
strokeWeight(1);
ellipse(565, 35, 50, 50);
ellipse(565, 35, 45, 45);
ellipse(500, 35, 50, 50);
ellipse(500, 35, 45, 45);
text("🗺️", 487, 41);
text("⚙️️", 565-13, 41);
noStroke();

//if(canAlign) {
    fill(255, 0, 0);
    triangle(490, 500, 560, 500, 525, 575);
    fill(255, 255, 255);
    triangle(490, 500, 560, 500, 525, 565);
    fill(0, 0, 0);
    textFont(createFont("Comic Sans MS"));
    text("USE", 504, 535);
//}
//else{
    //fill(255, 0, 0);
    //triangle(490, 500, 560, 500, 525, 575);
    //fill(255, 255, 255);
    //triangle(490, 500, 560, 500, 525, 565);
    //fill(0, 0, 0);
    //textFont(createFont("Comic Sans MS"));
    //text("USE", 504, 535);
//}
if(navDown > 500 || canAlign === false) {
    fill(0, 0, 0, 150);
    if(canDivert) {
        fill(255, 255, 255, 0);
    }
    triangle(490, 500, 560, 500, 525, 575);
}
//}
//draws the main character
rectMode(CORNER);
drawCharacter(width/2, height/2, 0.9, orientation, beanColors[0], round(walk));
fill(255, 255, 255);
if(areYouImpostor) {
    KillButton(200, 325, 1);
    fill(255, 0, 0);
}
textAlign(CENTER, CENTER);
textFont(createFont("sans-serif"));
text(name, width/2, height/2-50);
textAlign(LEFT, BASELINE);

//your map
if(mapUp) {
    personalMap(300, 300, 1.0);
}


//task 
if(clicked === true && mouseX > 500 && mouseY > 500 && canAlign === true) {
    aligned = null;
    clicked = false;
}
if(clicked === true && mouseX > 500 && mouseY > 500 && canDivert === true) {
    diverted = "doing";
    clicked = false;
}

if(aligned === null) {
    fill(0, 0, 0, 100);
    rectMode(CORNER);
    rect(0, 0, width, height);
    alignCourseNav(100, navDown);
    clicked = false;
}
if(diverted === "doing") {
    fill(0, 0, 0, 100);
    rectMode(CORNER);
    rect(0, 0, width, height);
    fill(156, 156, 156);
    rect(100, 100, 400, 400);
    clicked = false;
}

if(navTextUp <= 150 && navAlignTimer > 0.5) {
    navDown+=15;
}
if(navDown > 600) {
    aligned = true;
}

//pulls up your personal map
if(clicked && dist(mouseX, mouseY, 500, 35) < 25) {
    if(!mapUp) {
    mapUp = true;
    clicked = false;
    }
    else {
        mapUp = false;
        clicked = false;
    }
}
         
if(NPCstatuses[0] === false) {
    cantKill = 50;
}
         

/*
background(0, 0, 255);
textFont(createFont("monospace"));
fill(255, 255, 255);
text("A fatal error occurred and the program was forced to\nshut down.\n\n\n\nReason for error:\na", 20, 200);
*/
}
if(state === "how") {
    _clearLogs();
    println("How page not yet added, will feature instructions on how to play if people don't already know.");
    state = "menu";
}
if(state === "credits") {
    _clearLogs();
    println("Credits page not yet added, will feature the names of all the people we took code from.");
    state = "menu";
}
};

keyPressed = function() {
keys[keyCode] = true;
};

keyReleased = function() {
keys[keyCode] = false;
};

mousePressed = function() {
clicked = true;
};

