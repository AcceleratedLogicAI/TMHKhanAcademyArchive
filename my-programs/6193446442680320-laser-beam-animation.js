/**
Started 7/21/24
**/
// println("https://www.khanacademy.org/computer-programming/spin-off-of-aquadem-wip/5316982969122816?height=675&width=1200&editor=yes");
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
// Draw
draw = function() {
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

var collision1 = new collision(20, 0 + plus1, 20, 20, 10, 10);
    collision1.draw();
    collision1.collide();

    keyPressed = function() {keys[keyCode] = true;};
   keyReleased = function(){keys[keyCode] = false;};
    for (var level1 = 0; level1 <= level; level1++){
    var collision2 = new collision(0 + level1, 0 + level1, random(1, 20), random(1, 20));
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
  
   level++;
    // Character
    fill(0, 0, 0);
    rect(charX, charY, charW, charH);


};
