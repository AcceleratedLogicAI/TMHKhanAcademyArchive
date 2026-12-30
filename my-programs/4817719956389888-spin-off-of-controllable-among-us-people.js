/**
Started 5/10/2021
Log
Day 1 5/10/2021
Didn't do much
Day 2 5/11/2021
Cafeteria and Title Screenalmost finished and Khan Assassain and Doctor Zeus joined 
Day 3 5/12/2021
Admin Done
**/
var pressed = []; keyPressed = function() { pressed[keyCode] = pressed[key.toString().toLowerCase()] = true; }; keyReleased = function() { pressed[keyCode] = pressed[key.toString().toLowerCase()] = false; };
noStroke();
// The Chracter Variables
var x = 68;
var y = 136;
var colX = 143;
var colY = 200;
var colW = 454;
var colH = 391;

var direction = "l";
// Game Vars
var scene = "cafe";
// The Functions
var dead = function(){
fill(255,0,0);
rect(191,252,27,28,21);
rect(194,277,9,15,10);
rect(208,277,9,15,10);
fill(255, 255, 255);
rect(200,241,9,12,10);
ellipse(201,242,6,6);
ellipse(209,242,6,6);
};
var player = function(){
// The Body
fill(255, 0, 0);
rect(x, y, 27, 41, 21);
// The Feet
rect(x + 3, y + 37, 9, 15, 10);
rect(x + 16, y + 37, 9, 15, 10);
// The Backpack
rect(x - 8, y + 7, 11, 22, 10);
// The Glass
fill(0, 255, 255);
rect(x + 16, y + 11, 14, 8);
};
var table = function(cx, cy){
// The Tabletop
stroke(0, 0, 0);
strokeWeight(5);
fill(255, 255, 255);
rect(cx + 294, cy + 225, 150, 150, 20);
// The Plates
ellipse(cx + 405, cy + 340, 60, 60);
ellipse(cx + 405, cy + 340, 40, 40);
ellipse(cx + 331, cy + 340, 60, 60);
ellipse(cx + 331, cy + 340, 40, 40);
// Big One
ellipse(cx + 366, cy + 272, 90, 90);
ellipse(cx + 366, cy + 272, 70, 70);
// Chicken
fill(255, 255, 255);
rect(cx + 367, cy + 263, 20, 10, 20);
fill(122, 23, 23);
ellipse(cx + 348, cy + 271, 50, 30);
noStroke();
};
var comp = function(x, y){
fill(92, 92, 92);
rect(x + 140, y + 20, 70, 90);
fill(19, 176, 10);
stroke(0, 0, 0);
strokeWeight(5);
rect(x + 150, y + 20, 50, 50, 20);
fill(209, 198, 198);
rect(x + 155, y + 76, 40, 15);
noStroke();

};
draw = function() {
// The Background
background(115, 16, 10);
// Key Statements
if(pressed[LEFT]||pressed[65]){
direction = "l";
x--;
}
if (pressed[DOWN]||pressed[83]) {
    y++;
}  
if (pressed[UP] || pressed[87]) { 
    y--; 
    
} 
 
if (pressed[RIGHT]||pressed[68]) { 
direction = "r";
x++; 
}  
// This changes its direction
if (direction === "r"){
player = function(){
// The Body
fill(255, 0, 0);
rect(x, y, 27, 41, 21);
// 
rect(x + 3, y + 37, 9, 15, 10);
rect(x + 16,y+37,9,15,10);
rect(x-8,y+7,11,22,10);
// The Glass
fill(0, 255, 255);
rect(x + 16, y + 11,14,8);
};
}
if (direction === "l"){
player = function(){
// The Body
fill(255, 0, 0);
rect(x, y, 27, 41, 21);
// The Feet
rect(x + 3, y + 37, 9, 15, 10);
rect(x + 16, y + 37, 9, 15, 10);
// The Backpack
rect(x + 25, y + 7, 11, 22, 10);
// The Glass
fill(0, 255, 255);
rect(x + -4, y + 11,14,8);
};
}
if (scene === "cafe"){
// Character Wall Collisons
if (x <= 0){
    x = x + 1;
}
if (x >= 600){
    x = x - 1;
}
if (y >= 600){
    y = y - 1;
}
if (y <= 48){
scene = "com";
}
// Collisons
if (y >= colY && y <= colY + 1 && x >= colX && x <= colX + colW){
    y = colY;
}
if (x >= colX  && x <= colX + 1 && y >= colY && y <= 391){
x = colX;
}
if (x >= 453 && y <= 391 && y >= 229 && x <= 454){
x = 454;
}
if (x <= 454 && x >= 143 && y <= 391 && y >= 390){
y = 391;
}

// The Player
player();
// The Table
noStroke();
fill(87, 85, 85);
rect(158, 397, 309, -154);
fill(19, 176, 10);
stroke(0, 0, 0);
strokeWeight(5);
rect(168, 258, 290, 119);
noStroke();
// The X and Y
text(x, 20, 20);
text(y, 44, 20);
// The Computers
comp(20, 20);
comp(90, 20);
comp(155, 20);
}
// Comm room
if (scene === "com"){
//
background(255, 0, 0);
}
};
