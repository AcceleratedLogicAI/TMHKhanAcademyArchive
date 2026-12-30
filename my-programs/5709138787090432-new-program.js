/**
Note: charY - colY = the top
charY = the bottom
12/17/21
After A month of hard work I made it!!!!!!!!!!!!**/
// Vars
var scene = 2;
var charX = 580;
var charY = 20;
var health = 10;
var ableUp = true;
var colX = 100;
var colY = 100;
var colW = 20;
var colH = 20;
var zomX = 76;
var zomY = 61;
var col = function(colX, colY){
    fill(0, 0, 0);
        rect(colX, colY, colW, colH);
    // Top
    if (charY >= colY - colH && charY <= colY - colH + 1 && charX >= colX - colW && charX <= colX  + colW){
        charY = colY - colH;
    }
    // Bottom
    if (charY <= colY + colH && charY >= colY + colH - 1 && charX >= colX - colW && charX <= colX  + colW){
        charY = colY + colH;
    }
    // Left
    if (charX >= colX - colW && charX <= colX - colW + 1 && charY >= colY - colH && charY <= colY + colH){
        charX = colX - colW;
    }
    // Right
    if (charX <= colX + colW && charX >= colX + colW - 1 && charY >= colY - colH && charY <= colY + colH){
        charX = colX + colW;
    }
    };
// Draw Function
draw = function() {
   
    background(158, 158, 158);
    noStroke();
    // Char Stuff
    fill(255, 255, 255);
    rect(charX, charY, colW, colH);
    if (keyIsPressed && keyCode === UP && ableUp === true){
        charY = charY - 2;
    }
    
    if (keyIsPressed && keyCode === LEFT){ 
        charX = charX - 1;
    }
    if (keyIsPressed && keyCode === RIGHT){
        charX = charX + 1;
    }
    if (keyIsPressed && keyCode === DOWN){
        charY = charY + 1;
    }
    for (var i = 0; i <= 600; i = i + 20){
    col(i, 0);}
    for (var i = 0; i <= 600; i = i + 20){
    col(i, 580);}
    
};