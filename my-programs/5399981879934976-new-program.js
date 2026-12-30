// The Variables and Setup
var carY = 373;
var carR = 0;
var explosionM = 0;
var fade = 300;
var pinkY = 300;
frameRate(100);
var scene = 0;
var timer = 0;
var logox = 0;
draw = function() {
// The Timer
timer++;
// The Ifs
if (timer >= 0 && timer <= 500){
scene = 0;
}
if (timer >= 500 && timer <= 1000){
scene = 1;
}
if (timer >= 1000 && timer <= 1500){
scene = 2;
}
if (timer >= 1500 && timer <= 2000){
scene = 3;
}
if (timer >= 2000 && timer <= 2500){
scene = 4;
}
if (timer >= 2500 && timer <= 3000){
scene = 5;
}
if (timer >= 3000 && timer <= 3500){
scene = 6;
}
// The Scenes
if (scene === 0){// Background
background(0, 217, 255);
pushMatrix();
scale(2, 2);
translate(-173, -115);
// The Hilt
fill(128, 0, 0);
noStroke();
rect(190, 190, 15, 30);
rect(170, 197.5, 20, 15);
// The Sword
fill(161, 161, 161);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
// The Text
textSize(10);
fill(0, 0, 0);
text("The Multiverse Hero", 207, 215);

// The Hilt
fill(128, 0, 0);
pushMatrix();
translate(logox, 0);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
popMatrix();
logox++;
popMatrix();} 
if (scene === 1){
// The Background
background(0, 217, 255);
// Road
noStroke();
fill(0, 0, 0);
rect(0, height - 30, width, 30);
fill(225, 255, 0);
for (var x = 33; x <= 600; x += 100){
rect(x, 380, 50, 10);
}
// Building
fill(184, 184, 184);
rect(0, 120, width, 250);
fill(0, 0, 0);
rect(150, 300, 20, 70);
rect(350, 300, 20, 70);
rect(105, 280, 300, 30);
// Text
fill(255, 255, 255);
textSize(20);
text("Khan Square", 208, 301);
// The Car
pushMatrix();
translate(174, carY);
rotate(carR);
fill(235, 235, 5);
arc(0, 0, 90, 75, -180, 0);
fill(0, 255, 234);
arc(-5, -12, 70, 45, -180, 0);
fill(0, 0, 0);
ellipse(23, 5, 20, 20);
ellipse(-26, 5, 20, 20);
popMatrix();
fill(255, 0, 0, fade);
ellipse(227, 405, explosionM, explosionM);
carR += 2;
carY -= 2;
explosionM += 1;
if (explosionM >= 200){
explosionM -= 1;
fade--;
}
image(getImage("creatures/Winston"), 20, 337, 50, 50);
pushMatrix();
translate(288, pinkY + 10);
rotate(pinkY - 300);
image(getImage("avatars/mr-pink-green"), 0, 0, 50, 50);
popMatrix();
pinkY -= 1;}
if (scene === 2){
// The Background
background(0, 217, 255);
// Road
noStroke();
fill(0, 0, 0);
rect(0, height - 30, width, 30);
fill(225, 255, 0);
for (var x = 33; x <= 600; x += 100){
rect(x, 380, 50, 10);
}
// Building
fill(184, 184, 184);
rect(0, 120, width, 250);
fill(0, 0, 0);
rect(150, 300, 20, 70);
rect(350, 300, 20, 70);
rect(105, 280, 300, 30);
// Text
fill(255, 255, 255);
textSize(20);
text("Khan Square", 208, 301);
// The Car
pushMatrix();
translate(174, carY);
rotate(carR);
fill(235, 235, 5);
arc(0, 0, 90, 75, -180, 0);
fill(0, 255, 234);
arc(-5, -12, 70, 45, -180, 0);
fill(0, 0, 0);
ellipse(23, 5, 20, 20);
ellipse(-26, 5, 20, 20);
popMatrix();
fill(255, 0, 0, fade);
ellipse(227, 405, explosionM, explosionM);

image(getImage("creatures/Winston"), 20, 337, 50, 50);
// Text
fill(255, 255, 255);
text("NOOOOO", 20, 326);
}
if (scene === 3){
// The Background
background(0, 217, 255);
// Road
noStroke();
fill(0, 0, 0);
rect(0, height - 30, width, 30);
fill(225, 255, 0);
for (var x = 33; x <= 600; x += 100){
rect(x, 380, 50, 10);
}
// Building
fill(184, 184, 184);
rect(0, 120, width, 250);
fill(0, 0, 0);
rect(150, 300, 20, 70);
rect(350, 300, 20, 70);
rect(105, 280, 300, 30);
// Text
fill(255, 255, 255);
textSize(20);
text("Khan Square", 208, 301);
// The Car
pushMatrix();
translate(174, carY);
rotate(carR);
fill(235, 235, 5);
arc(0, 0, 90, 75, -180, 0);
fill(0, 255, 234);
arc(-5, -12, 70, 45, -180, 0);
fill(0, 0, 0);
ellipse(23, 5, 20, 20);
ellipse(-26, 5, 20, 20);
popMatrix();
fill(255, 0, 0, fade);
ellipse(227, 405, explosionM, explosionM);

image(getImage("creatures/Winston"), 20, 337, 50, 50);
// Text
fill(255, 255, 255);
text("Mr. Green!", 20, 326);
}
if (scene === 4){// The Background
background(158, 158, 158);
/** 
Table
fill(0, 0, 0);
rect(200, 200, 200, 50);
rect(200, 200, 50, 200);
rect(400, 200, 50, 200);**/
// Winston
image(getImage("creatures/Winston"), 4, 197, 200, 200);
// Spunky Sam
image(getImage("avatars/spunky-sam"), 266, 147, 250, 250);
fill(0, 166, 255);
noStroke();
// Text
textSize(20);
fill(0, 0, 0);
text("He's really gone?\n He was so young", 342, 127);}
if (scene === 5){// The Background
background(158, 158, 158);
/** 
Table
fill(0, 0, 0);
rect(200, 200, 200, 50);
rect(200, 200, 50, 200);
rect(400, 200, 50, 200);**/
// Winston
image(getImage("creatures/Winston"), 4, 197, 200, 200);
// Spunky Sam
image(getImage("avatars/spunky-sam"), 266, 147, 250, 250);
fill(0, 166, 255);
noStroke();
// Text
textSize(20);
fill(0, 0, 0);
text("I think we need to call a \ncouncil of the avatars", 28, 127);}
if (scene === 6){
// Background
background(255, 255, 255);
// Old Spice Man
image(getImage("avatars/old-spice-man"), 350, 150, 100, 100);
// The Podium
fill(143, 0, 0);
noStroke();
rect(400, 330, 200, 70);
quad(400, 200, 450, 180, 450, 330, 400, 330);

// Winston
pushMatrix();
scale(-1, 1);
image(getImage("creatures/Winston"), -662, 128, 200, 200);
// PIceratops
image(getImage("avatars/piceratops-ultimate"), -242, 171, 100, 100);
// Hopper
image(getImage("creatures/Hopper-Happy"), -217, 286, 100, 100);
popMatrix();
// Oh Noes! It's the error buddy!
image(getImage("creatures/OhNoes-Hmm"), 20, 20, 100, 100);
// The Text
fill(0, 0, 0);
textSize(20);
text("As you all know, Mr. Green is gone.", 206, 121);
}
};
