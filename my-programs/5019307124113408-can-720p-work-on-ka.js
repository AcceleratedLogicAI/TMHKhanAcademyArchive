println("https://www.khanacademy.org/computer-programming/can-720p-work-on-ka/5019307124113408?width=1280&height=720&editor=no")
;
println("W" + width);
println("H" + height);
background(255, 255, 255);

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
var charSpeed = 2;
var charX = 177;
var charY = 145;
var charW = 20;
var charH = 20;
var colW = 90;
var colH = 40;
var colX = 200;
var colY = 200;

// Draw
draw = function() {
    var collision = function(colX, colY, colW, colH){
this.colX = colX;
this.colY = colY;
this.colW = colW;
this.colH = colH;
collision.prototype.draw = function() {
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
    if (charY >= this.colY + this.colH && charY <= this.colY + this.colH && charX + charW >= this.colX && charX <= this.colX + this.colW){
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
    if (charX >= this.colX + this.colW && charX <= this.colX + this.colW && charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX + this.colW+charSpeed;
    } else {
        charSpeed = 2;
    }
};
};
var collision1 = new collision(20, 20, 20, 20);
    keyPressed = function() {keys[keyCode] = true;};
   keyReleased = function(){keys[keyCode] = false;};
    background(255, 0, 0);
    noStroke();
    // Movement Ifs
    fill(255, 0, 0);
rect(charX, charY, 1920, 1080);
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
  
   
    // Character
    fill(0, 0, 0);
    rect(charX, charY, charW, charH);
    fill(255, 255, 255);
    
    collision1.draw();
    collision1.collide();

};
