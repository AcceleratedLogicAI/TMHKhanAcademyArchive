/**
Started 7/8/24
**/
// Variables
frameRate(60);
var rightPressed = false;
var leftPressed = false;
var upPressed = false;
var downPressed = false;
var keys = [];
// Variables for player
var charSpeed = 2;
var charX = 177;
var charY = 145;
var charW = 20;
var charH = 20;
// Variables for Collisions
var colW = 90;
var colH = 40;
var colX = 200;
var colY = 200;

// Draw
draw = function() {
    // Checks if a key is pressed.
    keyPressed = function() {keys[keyCode] = true;};
   keyReleased = function(){keys[keyCode] = false;};
    background(255, 0, 0);
    noStroke();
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
  
    // TOP
    if (charY + charH >= colY &&  charY + charH <= colY + charSpeed &&  charX + charW >= colX && charX <= colX + colW){
        charY = colY - charH;
    } else {
        charSpeed = 2;
    }
    // Bottom
    if (charY >= colY + colH && charY <= colY + colH && charX + charW >= colX && charX <= colX + colW){
        charY = colY + colH+charSpeed;
    } else {
        charSpeed = 2;
    }
    // Left
    if (charX + charW >= colX &&  charX + charW <= colX + charSpeed &&  charY + charH >= colY && charY <= colY + colH){
        charX = colX - charW;
    } else {
        charSpeed = 2;
    }
    // Right
    if (charX >= colX + colW && charX <= colX + colW && charY + charH >= colY && charY <= colY + colH){
        charX = colX + colW + charSpeed;
    } else {
        charSpeed = 2;
    }
    // Character
    fill(0, 0, 0);
    rect(charX, charY, charW, charH);
    fill(255, 255, 255);
    // Collision rects
    rect(colX, colY, colW, colH);
    rect(colX, colY, colW, colH);
    

};
