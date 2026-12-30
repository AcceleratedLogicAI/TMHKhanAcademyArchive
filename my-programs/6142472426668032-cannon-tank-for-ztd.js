// Variables
var rotates = 0;
var cannonTankGraphic = function(x, y, r){
pushMatrix();
translate(x, y);
noStroke();
fill(110, 110, 110);
// Base
ellipse(0, 0, 50, 50);
// Cannon
pushMatrix();
rotate(r);
fill(0, 0, 0);
// Barrel
rect(-10, -10, 20, 75);
// Tip
rect(-20, 50, 40, 20);
// Stripes, starting with the closest to middle
stroke(255, 0, 0);
strokeWeight(3);
// 1
line(-7.5, 0, 0, 20);
line(7.5, 0, 0, 20);
// 2
line(-7.5, 20, 0, 47.5);
line(7.5, 20, 0, 47.5);
popMatrix();
popMatrix();
};
draw = function() {
    background(255, 255, 255);
cannonTankGraphic(200, 200, rotates);
rotates++;
};
