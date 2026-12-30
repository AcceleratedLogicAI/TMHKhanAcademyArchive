/**
 This is the logo for my youtube channel @multiversestudios1
 I'm planning to put it in the next video, tell me if it's good or not.
**/
// 100 by 100
noStroke();
// Variables
var scene = 0;
var time = 0;
var colorTurn = 0;
var textEnlarge = -10;
var infTurn = -900;
var rotate1 = 0;
var move1 = 0;
var rotate2 = 0;
var move2 = 0;
var rotate3 = 0;
var move3 = 0;
var rotate4 = 0;
var move4 = 0;
var rotate5 = 0;
var move5 = 0;
var rotate6 = 0;
var move6 = 0;
var rotate7 = 0;
var move7 = 0;
var rotate8 = 0;
var move8 = 0;
var rotate9 = 0;
var move9 = 0;
draw = function() {
    
// Time goes tick tick tick
time++;
// Scene 1 Red
if (time >= 0 && time <= 100){
    rotate1 += 10;
move1 += 10;
pushMatrix();
translate(600 - move1, 250);
rotate(0 + rotate1);
background(255, 255, 255);
    fill(255, 0, 0);
    rect(0, 0, 160, 40);
popMatrix();
    
}
// Scene 2 Green
if (time >= 100 && time <= 200){
    rotate2 += 10;
move2 += 10;
pushMatrix();
translate(600 - move2, 300);
rotate(0 + rotate2);
background(255, 255, 255);
    fill(0, 255, 0);
    rect(0, 0, 160, 40);
popMatrix();
    
}
// Scene 3 Blue
if (time >= 200 && time <= 300){
    rotate3 += 10;
move3 += 10;
pushMatrix();
translate(600 - move3, 300);
rotate(0 + rotate3);
background(255, 255, 255);
    fill(0, 0, 255);
    rect(0, 0, 160, 40);
popMatrix();
    
}
// Scene 4 Yellow
if (time >= 300 && time <= 400){
    rotate4 += 10;
move4 += 10;
pushMatrix();
translate(600 - move4, 300);
rotate(0 + rotate4);
background(255, 255, 255);
    fill(255, 255, 0);
    rect(0, 0, 160, 40);
popMatrix();
    
}
// Scene 5 Light Blue
if (time >= 400 && time <= 500){
    rotate5 += 10;
move5 += 10;
pushMatrix();
translate(600 - move5, 300);
rotate(0 + rotate5);
background(255, 255, 255);
    fill(0, 255, 255);
    rect(0, 0, 160, 40);
popMatrix();
    
}
if (time >= 500 && time <= 1000000000000000000000000){
pushMatrix();
translate(-850, -750);
scale(4);
// M
noStroke();
colorTurn -= 3;
background(255, 255, 255);
fill(255 + colorTurn, 0 + colorTurn, 0 + colorTurn);
rect(250, 250, 40, 10);
fill(0 + colorTurn, 255 + colorTurn, 0 + colorTurn);
rect(290, 250, 40, 10);
fill(0 + colorTurn, 0 + colorTurn, 255 + colorTurn);
rect(250, 260, 10, 40);
fill(255 + colorTurn, 255 + colorTurn, 0 + colorTurn);
rect(285, 260, 10, 40);
fill(0 + colorTurn, 255 + colorTurn, 255 + colorTurn);
rect(320, 260, 10, 40);
// Infinity
noFill();
stroke(0, 0, 0);
strokeWeight(3);
arc(272.5, 235, 32.5, 20, 0, 0 + infTurn);
arc(307.5, 235, 32.5, 20, 0, 0 + infTurn);
infTurn += 9;
// Text
textEnlarge += 0.5;
if (textEnlarge >= 10){
    textEnlarge -= 0.5;
}
fill(0, 0, 0);
textSize(10 + textEnlarge);
text("Multzinity", 248, 315);
popMatrix();
}
};

