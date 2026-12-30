/**
Started 7/21/24
Finished 7/25/24
**/

// Variables
frameRate(60);
var health = 100; 
var rightPressed = false;
var leftPressed = false;
var upPressed = false;
var downPressed = false;
var keys = [];
var charSpeed = 2;
var charX = 177;
var charY = 145;
var charW = 20;
var charH = 20;
var colW = 90;
var colH = 40;
var colX = 200;
var colY = 200;
var t = 0;
var g = 210;
var gPlus = 0;
var plus1 = 0;
var plus1a = 1;
var level = 0;
var move = 1;
// Draw
draw = function() {
    if (width < 1200 || height < 675){


println("https://www.khanacademy.orgcomputer-programming/kas-first-169-game/4780539733524480?height=675&width=1200&editor=no");
}
background(10, 10, g);
g += 0.1;
 if (g >= 250){
g = 210;
}

var collision = function(colX, colY, colW, colH){
this.colX = colX;
this.colY = colY;
this.colW = colW;
this.colH = colH;

collision.prototype.draw = function() {
    fill(38, 255, 0);
    rect(this.colX, this.colY, this.colW, this.colH);
};
collision.prototype.collide = function() {
    // TOP
    if (charY + charH >= this.colY &&  charY + charH <= this.colY + charSpeed &&  charX + charW >= colX && charX <= colX + this.colW){
        charY = this.colY - charH;
        health--;
    } else {
        charSpeed = 2;
    }
    // Bottom
    if (charY >= this.colY + this.colH - charSpeed && charY <= this.colY + this.colH && charX + charW >= this.colX && charX <= this.colX + this.colW){
        charY = this.colY + this.colH+charSpeed;
        health--;
    } else {
        charSpeed = 2;
    }
    // Left
    if (charX + charW >= this.colX &&  charX + charW <= this.colX + charSpeed &&  charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX - charW;
        health--;
    } else {
        charSpeed = 2;
    }
    // Right
    if (charX >= this.colX + this.colW - charSpeed && charX <= this.colX + this.colW && charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX + this.colW+charSpeed;
        health--;
    } else {
        charSpeed = 2;
    }
};
collision.prototype.levelUp = function() {
    // TOP
    if (charY + charH >= this.colY &&  charY + charH <= this.colY + charSpeed &&  charX + charW >= colX && charX <= colX + this.colW){
        charY = this.colY - charH;
    } else {
        charSpeed = 2;
    }
    // Bottom
    if (charY >= this.colY + this.colH - charSpeed && charY <= this.colY + this.colH && charX + charW >= this.colX && charX <= this.colX + this.colW){
        charY = this.colY + this.colH+charSpeed;
    } else {
        charSpeed = 2;
    }
    // Left
    if (charX + charW >= this.colX &&  charX + charW <= this.colX + charSpeed &&  charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX - charW;
    } else {
        charSpeed = 2;
    }
    // Right
    if (charX >= this.colX + this.colW - charSpeed && charX <= this.colX + this.colW && charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX + this.colW+charSpeed;
    } else {
        charSpeed = 2;
    }
};
};


    keyPressed = function() {keys[keyCode] = true;};
   keyReleased = function(){keys[keyCode] = false;};
   // laser Loops
   for (var level1 = 0; level1 <= level; level1++){
    var collision2 = new collision(0 + level1 + move, 0 + level1, random(1, 20), random(1, 20));
    collision2.draw();
    collision2.collide();
    } 

    for (var level1 = 0; level1 <= level; level1 += 10){
    var collision2 = new collision(0 + level1 + move, 0 - level1 + 1000, random(1, 20), random(1, 20));
    collision2.draw();
    collision2.collide();
    } 
        for (var level1 = 0; level1 <= level; level1 += 10){
    var collision2 = new collision(410 + level1 + move, + 405, random(1, 20), random(1, 20));
    collision2.draw();
    collision2.collide();
    } 
    for (var level1 = 0; level1 <= level; level1 += 5){
    var collision2 = new collision(689 + move, 0 + level1, random(1, 20), random(1, 20));
    collision2.draw();
    collision2.collide();
    } 
    noStroke();
    if (plus1 <= 20){
    plus1 += level;}
    else{
        plus1 = 0;
    }
    // Movement Ifs
    
    if (keys[UP] === true) {
        upPressed = true;
    } else {
        upPressed = false;
    }
    
    if (keys[DOWN] === true) {
        downPressed = true;
    } else {
        downPressed = false;
    }
    
    if (keys[LEFT] === true) {
        leftPressed = true;
    } else {
        leftPressed = false;
    }
    
    if (keys[RIGHT] === true) {
        rightPressed = true;
    } else {
        rightPressed = false;
    }
    //Movement
    if (upPressed === true){
        charY -= charSpeed;
    }
    if (downPressed === true){
        charY += charSpeed;
    }
    if (rightPressed === true){
        charX += charSpeed;
    }
    if (leftPressed === true){
        charX -= charSpeed;
    }
  if (level <= 675){
   level+= 3;}
   else {
       level-=3;
   }

   if (move <= random(0, 1150)) {
       move += random(-10, 10);
   }
    // Character
    fill(255, 255, 255);
    rect(charX, charY, charW, charH);
    fill(0, 0, 0);
    textSize(20);

    
    if (charX >= width){
        // Sub for free FPS 
// https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
// Sub to my Youtube Channel called Multzinity for a free RTX 4090.

// Variables
var rtD = 1; // Change the density of light

var t = 0;
var f = this.__frameRate;
var bolt = function(x, y, x1, y1, s, c1, c2, c3, s){
this.x = x1  + random(0, 600);
this.y = y1  + random(0, 600);
this.x1 = x1;
this.y1 = y1;
this.s = s;
this.c1 = c1;
this.c2 = c2;
this.c3 = c3;
this.s = s;
};
bolt.prototype.rand = function(){};
bolt.prototype.draw = function() {
    fill(0, 255, 4);
    strokeWeight(this.s);
    stroke(this.c1, this.c2, this.c3);
    line(this.x, this.y, this.x1, this.y1);
    line(this.x, this.y, this.x1 + random(this.x1, 0), this.y1);
    
};
draw = function() { 
    {var rArray = ["never gonna give you up", "never gonna let you down", "never gonna save goodbye"];}
    background(0, 0, 0);
for (var i = 0; i <= rtD; i++){
    var bolt1 = new bolt(0, 0, 0, 0, 255, random(0,255), random(255, 0),random(255, 0), random(1,50));
    bolt1.draw();}
    rtD += 5;
        fill(255, 255, 255);
        textSize(20);
        text(this.__frameRate +"FPS", 20, 20);
        
        if (this.__frameRate <= 40){
            background(255, 0, 0);
        bolt.prototype.draw = function() {
            i = 10;
            fill(this.c1, this.c2, this.c3);
    text(rArray, this.x, this.y);
    
};
for (var i = 0; i <= 20; i++){
    var bolt1 = new bolt(0, 0, 0, 0, 255, random(0,255), random(255, 0),random(255, 0), random(1,50));
    bolt1.draw();}
    fill(255, 255, 255);
        text("Sigma" +"FPS", 20, 20);

      }
};

        
    }
    
    textSize(20);
    text(this.__frameRate, 20, 20);
};
