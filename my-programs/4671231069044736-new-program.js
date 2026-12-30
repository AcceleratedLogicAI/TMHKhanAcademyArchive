var Tent = function(x, y, col){
pushMatrix();
translate(x, y);
// Base
noStroke();
// Top
if (col === "red"){
fill(255, 0, 0);}
if (col === "blue"){
fill(0, 0, 255);}
if (col === "green"){
fill(0, 255, 0);}
if (col === "teal"){
fill(0, 255, 255);}
if (col === "purple"){
fill(255, 0, 255);}

triangle(0, 0, 120, 0, 60, -62);
rect(0, 0, 20, 100);
rect(100, 0, 20, 100);
rect(0, 0, 100, 20);

// The Top of the Curtains
fill(161, 161, 161);
arc(20, 20, 20, 50, 0, 90);
arc(100, 20, 20, 50, -270, -180);
// Triangles
triangle(20, 100, 50, 100, 20, 40);
stroke(0, 0, 0);
strokeWeight(2.5);
line(20, 40, 30, 97.5);
line(20, 40, 40, 97.5);

pushMatrix();
scale(-1, 1);
translate(-120, 0);
noStroke();
triangle(20, 100, 50, 100, 20, 40);
stroke(0, 0, 0);
strokeWeight(2.5);
line(20, 40, 30, 97.5);
line(20, 40, 40, 97.5);
popMatrix();

// Beads?
fill(255, 234, 117);
ellipse(22.5, 42.5, 5, 5);
ellipse(97.5, 42.5, 5, 5);

popMatrix();
};
Tent(20, 20, "green");