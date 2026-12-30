var ferrisWheelRotate = 0;
draw = function() {
// Background
background(97, 247, 255);
// Clouds
noStroke();
fill(255, 255, 255);
ellipse(500, 90, 100, 50);
ellipse(305, 200, 150, 75);
pushMatrix();
translate(-100, 0);
/* Ferris Wheel */
// Base
fill(255, 0, 0);
rect(500, 580, 50, 20);
triangle(500, 580, 550, 580, 525, 400);
stroke(0, 0, 0);

// Wheel Place
strokeWeight(5);
noFill();
ellipse(525, 405, 300, 300);
pushMatrix();

translate(525, 405);
rotate(ferrisWheelRotate);
//ferrisWheelRotate++;
// Spokes?
strokeWeight(2);
// Horizontal
line(0, 0, -150, 0);
line(0, 0, 150, 0);
// Vertical
line(0, 0, 0, 150);
line(0, 0, 0, -150);
// Negative Diagonal
line(0, 0, -75, -125);
line(0, 0, 75, 125);
// Postive Diagonal
line(0, 0, -75, 125);
line(0, 0, 75, -125);
popMatrix();
// Point
fill(158, 158, 158);
ellipse(525, 405, 10, 10);
popMatrix();};