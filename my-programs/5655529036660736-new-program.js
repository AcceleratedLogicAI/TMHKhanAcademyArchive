// The Variables
var laserX = 0;
draw = function() {
// The Background
background(117, 82, 82);
pushMatrix();
// The Chassis
var pX = random(0, 20);
translate(pX, pX);
fill(0, 44, 64);
noStroke();
beginShape();
vertex(500, 512);
vertex(490, 490);
vertex(394, 420);
vertex(253, 395);
vertex(57, 293);
vertex(93, 400);
endShape();
// The Cockpit
fill(0, 196, 255);
quad(253, 394, 252, 399, 392, 453, 394, 419);
// Gun
fill(0, 44, 64);
rect(306, 441, 30, 55, 20);
rect(315, 481, 54, 15);
fill(255, 0, 0);
rect(367, 481, laserX, 15);
laserX = laserX + 2;
popMatrix();
};