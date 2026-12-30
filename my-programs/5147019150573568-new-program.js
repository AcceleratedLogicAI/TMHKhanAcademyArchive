/**
Started May 19, 2021**/
// The Variables
var charX = 0;
var charY = 500;
var he = 100;
var she = 50;
var cup = false;
var guon = false;
var shon = false;
var ax = 413;
var ay = 388;
var acup = false;
var aiguon = false;
var aishon = false;
var aihe = 100;
var aishe = 50;
// The Draw Function
draw = function() {
// The Background
background(66, 62, 62);
// Keypressed statements
if (keyIsPressed && keyCode === UP){
cup = true;
charY = charY - 1;
} else {
    cup = false;
}
if (keyIsPressed && keyCode === LEFT){
charX = charX - 1;
}
if (keyIsPressed && keyCode === RIGHT){
charX = charX + 1;
}
if (keyIsPressed && keyCode === DOWN){
    guon = true;
    line(charX + 10, charY + 40, 600, charY + 40);
}
if (keyIsPressed){}
if (keyIsPressed){}
// The Player
var player = function(x, y, guon, shon){
strokeWeight(5);
stroke(255, 0, 0);
image(getImage("creatures/Winston"), x, y, 80, 80);
};
player(charX, charY);
// The AI
image(getImage("avatars/purple-pi"), ax, ay, 80, 80);
if (guon === true && ay === charY){
    aishon = true;
}
// Makes the Gravity
if (cup === false){
charY = charY + 1;
}
if (acup === false){
ay = ay + 1;
}
// Makes it stop
if (charY >= 520){
charY = charY - 1;
}
if (ay >= 520){
ay = ay - 1;
}
// Side Collisions
if (charX <= 0){
charX = 0;
}
if (charX >= 600){
charX = 600;
}
};