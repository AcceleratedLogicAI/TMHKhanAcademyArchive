/**
 TimeLine for 1 
 Start Date 2/12/2021
Finish Date 2/17/2021*
 TimeLine for 2
 Start Date 2/17/2021
Finish Date 2/18/2021
Timeline for 3
  Start Date 6/15/2021*/
// Some Setup
frameRate(10);
// The Variables
var charX = 300;
var charY = 300;
var charHealth = 10;
var scene = 1;
var charColor = [23, 24, 10];
var zomX = 76;
var zomY = 61;
var btn1y = 266;
var btn1x = 218;
var timer = 0;
var backone = 255;
var backtwo = 255;
// The Background
background(0, 255, 38);
// The Draw Function
draw = function() {
    // The Character
var player = function(){
noStroke();
// The Player 1
fill(255, 240, 181);
strokeWeight(3);
stroke(0, 0, 0);
ellipse(charX, charY, 30, 30);
ellipse(charX - 8, charY + 24, 10, 10);
ellipse(charX + 8, charY + 24, 10, 10);};
    if (scene === 2){
    // The Timer
    timer = timer + 0.1;
    // Keycodes
    if (keyIsPressed && keyCode === UP && scene === 2){
        background(0, 255, 38);
        charY = charY - 5;
player = function(){
// The Player 2 
ellipse(charX, charY, 30, 30);
ellipse(charX + 8, charY - 26, 10, 10);
ellipse(charX - 8, charY - 26, 10, 10);};
    }
    if (keyIsPressed && keyCode === DOWN && scene === 2){
         background(0, 255, 38);
        charY = charY + 5;
    }
    if (keyIsPressed && keyCode === LEFT && scene === 2){
        background(0, 255, 38);
        charX = charX - 5;
    }
    if (keyIsPressed && keyCode === RIGHT && scene === 2){
         background(0, 255, 38);
        charX = charX + 5;
    }
// Zombie AI
if (zomX >= charX && scene === 2){
    background(0, 255, 38);
    zomX = zomX - 4;}
if (zomX <= charX && scene === 2){
    background(0, 255, 38);
    zomX = zomX + 4;
}
if (zomX >= charY && scene === 2){
    background(0, 255, 38);
    zomY = zomY - 4;}
if (zomY <= charY && scene === 2){
    background(0, 255, 38);
    zomY = zomY + 4;
}

// The Zombie
fill(100, 255, 150);
ellipse(zomX, zomY, 20, 20);

player();
// Character Wall Collisons
if (charX <= 0 && scene === 2){
    charX = charX + 1;
}
if (charX >= 600 && scene === 2){
    charX = charX - 1;
}
if (charY >= 600 && scene === 2){
    charY = charY - 1;
}
if (charY <= 0 && scene === 2){
    charY = charY + 1;
}
// Character Zombie Collison
if (zomX >= charX - 20 && zomX <= charX + 20 && zomY <= charY + 20 && zomY >= charY - 20 && scene === 2){
    charHealth = charHealth - 1;
}
// Red Plus 
fill(255, 0, 0);
rect(37, 50, 20, 50, 5);
fill(0, 0, 0);
textSize(19);
text("+", 42, 82);
// Red Minus
fill(255, 0, 0);
rect(37, 110, 20, 50, 5);
fill(0, 0, 0);
textSize(19);
text("-", 42, 138);
// Makes The Button Work
mouseClicked = function() {
    if (mouseX >= 36 && mouseX <= 57 &&
        mouseY >= 42 && mouseY <= 92 && scene === 2) {
        charColor[0] = charColor[0] + 10;   
    }
    
    if (mouseX >= 36 && mouseX <= 57 &&
        mouseY >= 110 && mouseY <= 160 && scene === 2) {
        charColor[0] = charColor[0] - 10;}

        };}
if (scene === 1){
    // The Play Button
    background(252, backone, backtwo);
    noStroke();
    fill(17, 255, 0);
    rect(btn1x, btn1y, 200, 200);
    fill(255, 0, 0);
    textSize(75);
    text("Play", 256, 364);
    // The Title
    fill(0, 0, 0);
    textSize(50);
    text("The Zombie Survivor\n                 3", 30, 90);
    // Color effect
    backone = backone - 1;
    backtwo = backtwo - 1;
    
    if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + 200 && mouseY >= btn1y && mouseY <= btn1y + 200){
        scene = 2;
    }
}
// Displays Character Health
if (charHealth <= 0 && scene === 2)
{   fill(255, 0, 0);
    textSize(100);
    text("You Lose ", 20, 288);
    charX = false;
    charY = false;
    
}
// If You win
if (timer >= 60 && charY === true){
    zomX = false;
    zomY = false;
    background(0, 94, 255);
    textSize(100);
    text("You win", 20, 66);
}

};

