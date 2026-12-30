/**
Started 7/8/24
**/
// Variables
var keys = [];
var charX = 0;
var charY = 0;
var collision = function(x, y, w, h){
rect(x, y, w, h);
// Ifs
// Top

};
// Draw
keyPressed = function() {keys[keyCode] = true;};
    keyReleased = function(){keys[keyCode] = false;};
draw = function() {
    
    background(255, 0, 0);
    noStroke();
    // Movement
    if (keys[UP] === true){
        charY--;
    } else if (keys[DOWN] === true){
        charY++;
    }
    
    
    if (keys[LEFT] === true){
        charX--;
    } else if (keys[RIGHT] === true){
        charX++;
    }
    
    
    // Character
    rect(0 + charX, 0 + charY, 20, 20);
    // Collision
    collision(300, 300, 40, 40);
};
