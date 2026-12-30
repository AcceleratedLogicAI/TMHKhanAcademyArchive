/**
Started 7/21/24
Finished 7/25/24
**/

// Variables
frameRate(60);
var health = 100; 
// Key Stuffs
var rightPressed = false;
var leftPressed = false;
var upPressed = false;
var downPressed = false;
var keys = [];
// Character Stuffs
var charSpeed = 1; 
var charX = 177;
var charY = 145;
var charW = 20;
var charH = 20;
var colW = 90;
var colH = 40;
var colX = 200;
var colY = 200;
var charCollide = false;
// General Stuffs
var level = 0;
var move = 1;
// Draw
draw = function() {
    
background(10, 10, 0);


var col = function(colX, colY, colW, colH){
this.colX = colX;
this.colY = colY;
this.colW = colW;
this.colH = colH;

col.prototype.draw = function() {
    fill(38, 255, 0);
    rect(this.colX, this.colY, this.colW, this.colH);
};
col.prototype.collide = function() {
    // TOP
    if (charY + charH >= this.colY &&  charY + charH <= this.colY + charSpeed &&  charX + charW >= colX && charX <= colX + this.colW){
        charY = this.colY - charH;

        
    } else {
        charSpeed = 1; 

    }
    // Bottom
    if (charY >= this.colY + this.colH - charSpeed && charY <= this.colY + this.colH && charX + charW >= this.colX && charX <= this.colX + this.colW){
        charY = this.colY + this.colH+charSpeed;

    } else {
        charSpeed = 1; 

    }
    // Left
    if (charX + charW >= this.colX &&  charX + charW <= this.colX + charSpeed &&  charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX - charW;
        health--;
    } else {

    }
    // Right
    if (charX >= this.colX + this.colW - charSpeed && charX <= this.colX + this.colW && charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX + this.colW+charSpeed;
        health--;
    } else {
        charSpeed = 1; 

    }
};
col.prototype.levelUp = function() {
    // TOP
    if (charY + charH >= this.colY &&  charY + charH <= this.colY + charSpeed &&  charX + charW >= colX && charX <= colX + this.colW){
        charY = this.colY - charH;
    } else {
        charSpeed = 1; 
    }
    // Bottom
    if (charY >= this.colY + this.colH - charSpeed && charY <= this.colY + this.colH && charX + charW >= this.colX && charX <= this.colX + this.colW){
        charY = this.colY + this.colH+charSpeed;
    } else {
        charSpeed = 1; 
    }
    // Left
    if (charX + charW >= this.colX &&  charX + charW <= this.colX + charSpeed &&  charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX - charW;
    } else {
        charSpeed = 1; 
    }
    // Right
    if (charX >= this.colX + this.colW - charSpeed && charX <= this.colX + this.colW && charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX + this.colW+charSpeed;
    } else {
        charSpeed = 1; 
    }
};
};
    keyPressed = function() {keys[keyCode] = true;};
    keyReleased = function(){keys[keyCode] = false;};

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

    // Physics
    charY++;
    if (charCollide === true){
    charY--;}
    // Character
    fill(255, 255, 255);
    rect(charX, charY, charW, charH);

    // Level 1
    fill(255, 0, 0);
    var col1 = new col(200, 200, 20, 20);
    col1.draw();
    col1.collide();
};
