// The Variables and setup
var scene = 1;
var rot1 = 60;
// The Draw function
draw = function() {
// Background
background(130, 31, 31);
// The Pocket Watch
fill(255, 255, 255);
stroke(255, 221, 0);
strokeWeight(10);
pushMatrix();
translate(200, 0);
rotate(rot1);
line(0, 0, 0, 200);
ellipse(0, 200, 50, 50);
stroke(0, 0, 0);
point(0, 200);
popMatrix();
rot1--;
// Text
textSize(20);
fill(0, 0, 0);
text("Hypnosis is easy", 20, 20);
};
