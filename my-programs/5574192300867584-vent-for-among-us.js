var vent = function(x, y){
// The Back
pushMatrix();
stroke(255, 0, 0);
strokeWeight(1);
translate(x, y);
fill(0, 0, 0);
quad(0, 0, 50, 0, 60, -20, 10, -20);
// Top
quad(0, -40, 50, -40, 60, -20, 10, -20);
// Little Guy
fill(255, 0, 0);
bezier(10, 0, 30, -30, 30, -30, 45, 0);
// Little Guy's Glasses
fill(0, 179, 255);
noStroke();
rect(20, -15, 15, 10, 20);
// Text
fill(255, 0, 0);
textSize(20);
text("VENT", 0, 10);
popMatrix();
};
// Background
background(0, 0, 0);
// Vent Icon
vent(20, 81);
// Text
fill(255, 255, 255);
