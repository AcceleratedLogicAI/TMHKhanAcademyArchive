// Variables

var colX = 0;
var colY = 0;
var colW = 0;
var colH = 0;

// Key Stuffs
var rightPressed = false;
var leftPressed = false;
var upPressed = false;
var downPressed = false;
var keys = [];

/** Character Variables **/
// Position
var charX = 100;
var charY = 100;
var charW = 20;
var charH = 20;

// Movement
var charSpeed = 2;

// General Functions
var collide = function(x, y, w, h, x1, y1, w1, h1){
    if (x <= x1 + w1 && x + w > x1 && y <= y1 + h1 && y + h > y1){
        println("dwasd");
        return true;
    }
};

// Draw Function
draw = function() {
    noStroke();
    background(255, 255, 255);
    /** Movement **/ {
    // Important 
    keyPressed = function() {keys[keyCode] = true;};
    keyReleased = function(){keys[keyCode] = false;};
    
    // If the Keys are True
    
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
    
    // Movement

    if (rightPressed === true){
        charX += charSpeed;
    }
    if (leftPressed === true){
        charX -= charSpeed;
    }
    if (upPressed === true){
        charY -= charSpeed;
    }
    if (downPressed === true){
        charY += charSpeed;
    }
    }
    
    // Char
    fill(255, 0, 0);
    rect(charX, charY, charW, charH);
    
    // Col
    fill(0, 0, 0);
    rect(20, 20, 20, 20);
    
      /** Collision **/
    if (collide(charX, charY, charW, charH, 20, 20, 20, 20) === true) {
    
    // Left
    if (charX > colX + colW){
        charX = colX;
    }
    
    // Right
    if (charX <= colX + colW){
        charX = colX + colW + 2;
    }
    
    } 
};
