// The Variables and Setup
var handHeight = 20;
var plus = 1;
draw = function() {
// The Background
noStroke();
background(0, 123, 255);
// The Extra Snow
fill(255, 255, 255);
rect(0, 350, 400, 50);
// The Bottom Circle
noStroke();
ellipse(200, 300, 150, 150);
// The Middle Circle
ellipse(200, 200, 100, 100);
// The Top Circle
ellipse(200, 120, 75, 75);
// The Eyes
fill(0, 0, 0);
ellipse(197, 112, 15, 15);
ellipse(222, 112, 15, 15);
// The Hat
rect(160, 76, 77, 20);
rect(189, 20, 30, 60);
// The Hands
stroke(133, 0, 0);
strokeWeight(3);
line(160, 200, 95, 161);
line(240, 200, 313, handHeight + 161);

};