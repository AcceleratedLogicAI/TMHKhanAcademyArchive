// Vars
var rot = 0;
// The Draw Function
draw = function() {
// Background
background(119, 130, 133);
// The First Thing
stroke(0, 0, 0);
strokeWeight(2);
pushMatrix();
translate(200, 200);
rotate(rot);
fill(247, 255, 0);
quad(0, 0, -10, -10, 20, 0, -10, 10);
// Dark Part
noStroke();
fill(204, 207, 0);
triangle(0, 0, 20, 0, -10, 10);
popMatrix();
// Animation
rot++;
};