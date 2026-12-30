/**
 * sub?
 * https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
Note: charY - colY = the top
charY = the bottom
12/17/21
After A month of hard work I made it!!!!!!!!!!!!**/
// Vars
var scene = 2;
var charX = 580;
var charY = 20;
var health = 10;
var colX = 100;
var colY = 100;
var colW = 2;
var colH = 2;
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
var bean = function(x, y, flip, r, g, b){
// The Body
pushMatrix();
translate(x, y);
scale(flip, 1);
// Body
fill(r, g, b); // put in the vars here
stroke(0, 0, 0);
strokeWeight(5);
rect(0, 0, 40, 60, 20);
// Feet
fill(r - 30, g - 30, b - 30); // Put in 30 Darker var
rect(0, 40, 15, 40, 20);
rect(25, 40, 15, 40, 20);
/**The Over**/
// Body
noStroke();
fill(r, g, b); // put in the vars here
rect(0, 0, 40, 60, 20);
// Feet
fill(r - 30, g - 30, b -30); // Put in 30 Darker var
rect(0, 40, 15, 40, 20);
rect(25, 40, 15, 40, 20);
// Shading
rect(10, 5, 30, 55, 20);
// Glass
stroke(0, 0, 0);
fill(0, 113, 148);
rect(10, 10, 40, 20, 20);
fill(115, 222, 255);
noStroke();
rect(20, 12.5, 30, 10, 20);
fill(255, 255, 255);
rect(30, 12.5, 15, 5, 20);
popMatrix();};
// Draw Function
draw = function() {
   
    background(158, 158, 158);
    noStroke();
    // Char Stuff
    fill(255, 255, 255);
    bean(width/2, height/2, 1, 100, 100, 100);
    if (keyIsPressed && keyCode === UP){
        charY = charY + 0.9999;
    }
    
    if (keyIsPressed && keyCode === LEFT){ 
        charX = charX + 0.9999;
    }
    if (keyIsPressed && keyCode === RIGHT){
        charX = charX - 0.9999;
    }
    if (keyIsPressed && keyCode === DOWN){
        charY = charY - 0.9999;
    }
    pushMatrix();
    translate(charX, charY);
    for (var i = 0; i <= 600; i++){
    col(i, i);}
popMatrix();
};
