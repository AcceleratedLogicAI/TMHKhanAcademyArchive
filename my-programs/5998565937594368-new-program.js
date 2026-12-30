// The Variables
var btnBy = 0;
var btnBx = 550;
var btnBW = 50;
var btnBH = 50;
var pR = 20;
var pG = 20;
var pB = 20;
var scene = "CUSTOMIZE";
// The Draw Function
draw = function() {
// The Background
background(0, 0, 0);
// Player
var player = function(x, y, r, g, b, s, r){
if (r === true){
pushMatrix();
translate(-161, -132);
translate(x, y);
scale(s);
// Backpack
strokeWeight(5);
fill(r, g, b);
stroke(0, 0, 0);
rect(107, 111, 40, 60, 20);
// Body
rect(122, 118, 72, 53, 20);
arc(164, 128, 80, 70, -175, 0);
// Top Line Thing
noFill();
strokeWeight(6);
strokeWeight(4);
arc(161, 170, 21, 7, 81, 149);
// The Light
fill(r + 40, g + 40, b + 40);
noStroke();
beginShape();
vertex(130, 114);
vertex(193, 120);
vertex(181, 159);
vertex(149, 156);
vertex(129, 125);
endShape();
quad(121, 125, 127, 110, 118, 114, 113, 123);
arc(164, 128, 80, 66, -175, 0);
// Visor
fill(0, 124, 207);
stroke(0, 0, 0);
rect(168, 102, 50, 30, 20);
noStroke();
fill(112, 198, 255);
rect(177, 105, 40, 20, 20);
fill(255, 255, 255);
rect(189, 109, 25, 7.5, 20);
// Feet 2
fill(r, g, b);
noStroke();
rect(130, 160, 25, 50, 20);
rect(170, 160, 25, 50, 20);
// Top Line Thing
noFill();
stroke(0, 0, 0);
strokeWeight(6);
line(148, 174, 170, 174);
strokeWeight(4);
arc(151, 170, 21, 7, 81, 160);
popMatrix();}
else {
pushMatrix();
translate(-161, -132);
translate(x, y);
scale(s);
// Backpack
strokeWeight(5);
rect(172, 111, 40, 60, 20);
// Body
rect(122, 118, 72, 53, 20);
arc(164, 128, 80, 70, -175, 0);
// Lines
stroke(0, 0, 0);
line(150, 199, 150, 177);
line(170, 197, 170, 177);
// Top Line Thing
noFill();
strokeWeight(6);
line(148, 174, 170, 174);
strokeWeight(4);
arc(151, 170, 21, 7, 81, 160);
// The Light
noStroke();
beginShape();
vertex(130, 114);
vertex(193, 120);
vertex(181, 159);
vertex(149, 156);
vertex(129, 125);
endShape();
quad(121, 125, 127, 110, 118, 114, 113, 123);
arc(164, 128, 80, 66, -175, 0);
// Visor
fill(0, 124, 207);
stroke(0, 0, 0);
rect(99, 102, 50, 30, 20);
noStroke();
fill(112, 198, 255);
rect(102, 105, 40, 20, 20);
fill(255, 255, 255);
rect(103, 109, 25, 7.5, 20);
// Feet 2

noStroke();
rect(130, 160, 25, 50, 20);
rect(170, 160, 25, 50, 20);
// Top Line Thing
noFill();
stroke(0, 0, 0);
strokeWeight(6);
line(148, 174, 170, 174);
strokeWeight(4);
arc(151, 170, 21, 7, 81, 160);
popMatrix();
}
};
player(20, 43, pR, pG, pB, 2, true);
// The Back Button Object
fill(255, 255, 255);
noStroke();
rect(btnBx, btnBy, btnBW, btnBH);
strokeWeight(4);
stroke(255, 0, 0);
line(550, 0, 600, 50);
line(600, 0, 550, 50);
textSize(59);
// The Back Button
// Makes The Buttons Work
if (mouseIsPressed && mouseX >= btnBx && mouseX <= btnBx + btnBW && mouseY <= btnBy + btnBH && mouseY >= btnBy){
scene = "main";   
cursor("pointer");
}
if (keyIsPressed && keyCode === 49){
pR = 201;
pG = 0;
pB = 0;
}
if (keyIsPressed && keyCode === 50){
pR = 201;
pG = 66;
pB = 0;
}
if (keyIsPressed && keyCode === 51){
pR = 53;
pG = 232;
pB = 0;
}
if (keyIsPressed && keyCode === 52){
pR = 42;
pG = 0;
pB = 0;
}
if (keyIsPressed && keyCode === 53){
pR = 0;
pG = 105;
pB = 186;
}
if (keyIsPressed && keyCode === 54){
pR = 42;
pG = 215;
pB = 238;
}
if (keyIsPressed && keyCode === 55){
pR = 20;
pG = 20;
pB = 20;
}
if (keyIsPressed && keyCode === 56){
pR = 205;
pG = 205;
pB = 205;
}

// Red
player(375, 150, 201, 0, 0, 1, true);
// Orange
player(500, 150, 201, 66, 0, 1, true);
// Green
player(375, 300, 53, 232, 0, 1, true);
// Brown
player(500, 300, 42, 0, 0, 1, true);
// Blue
player(375, 450, 0, 105, 186, 1, true);
// Teal
player(500, 450, 42, 215, 238, 1, true);
// Black
player(225, 450, 20, 20, 20, 1, true);
// White
player(100, 450, 205, 205, 205, 1, true);
};
