var ciX = 0;
draw = function() {
// The Outer Circle
stroke(0, 0, 0);
strokeWeight(100);
fill(163, 163, 163);
ellipse(width/2, height/2, width/1.2, height/1.2);
// Laser
fill(0, 115, 255);
noStroke();
ellipse(width/2, height/2, ciX, ciX);
ciX = ciX + 6;
};
