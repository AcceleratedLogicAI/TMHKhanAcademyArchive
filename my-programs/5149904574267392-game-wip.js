/**
Started 7/8/24
**/
// Variables
var rightPressed = false;
var leftPressed = false;
var upPressed = false;
var downPressed = false;
var keys = [];
var charX = 0;
var charY = 0;
var collision = function(x, y, w, h){
rect(x, y, w, h);
// Ifs
// Top

};
// Draw
draw = function() {
    keyPressed = function() {keys[keyCode] = true;};
   keyReleased = function(){keys[keyCode] = false;};
    background(255, 0, 0);
    noStroke();
    // Movement Ifs
    
    if (keyIsPressed && keyCode === UP && keys[UP] === true) {
        upPressed = true;
    } 
    
    if (keyIsPressed && keyCode === DOWN && keys[DOWN] === true) {
        downPressed = true;
    } 
    if (keys[LEFT] === true){
    if (keyIsPressed && keyCode === LEFT) {
        leftPressed = true;
    } }
    if (keys[RIGHT] === true){
    if (keyIsPressed && keyCode === RIGHT) {
        rightPressed = true;
    } }
    println(keys);
    //Movement
    if (upPressed === true){
        charY--;
    }
    if (downPressed === true){
        charY++;
    }
    if (rightPressed === true){
        charX++;
    }
    if (leftPressed === true){
        charX--;
    }
    // Character
    rect(300 + charX, 300 + charY, 20, 20);
    // Collision
    
};
