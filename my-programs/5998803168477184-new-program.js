// Put this in the top of the code
var elec = function(x, y, r, g, b){
// 
// The Body
pushMatrix();
translate(x, y);
fill(r, g, b);
rect(349, 282, 250, 100);
rect(349, 223, 250, 59);
// The Warning Sign
fill(204, 255, 0);
pushMatrix();
translate(492, 293);
scale(1.4);
triangle(20, 12, 37, 40, 3, 40);
popMatrix();
fill(0, 0, 0);
textSize(20);
text("!", 519, 342);
// The Divider
line(470, 282, 470, 382);

/// Outlet
fill(0, 0, 0);
rect(368, 296, 20, 75, 20);
rect(429, 296, 20, 75, 20);
popMatrix();
};
// The Background
background(124, 133, 75);
// Wire
strokeWeight(3);
noFill();
beginShape();
vertex(387, 236);
bezierVertex(399, -82, 234, 462, 258, 97);
endShape();
// The Wires
line(391, 222, 600, -4);
line(391, 234, 600, 8);
line(433, 302, 600, 58);
line(459, 264, 600, 90);
line(411, 361, 600, 12);
line(454, 234, 600, 8);
line(372, 264, 600, 20);
line(376, 264, 600, 90);
stroke(255, 0, 0);
line(391, 303, 600, 3);
line(391, 319, 600, 42);
line(438, 222, 600, 80);
line(391, 283, 600, 100);
line(391, 359, 600, 86);
line(493, 222, 600, 38);
stroke(0, 0, 0);
// Wire
noFill();
beginShape();
vertex(384, 361);
bezierVertex(399, 145, 286, 535, 179, 398);
endShape();
// The Electric things
elec(0, 0, 177, 184, 201);
elec(-181, -234, 212, 214, 210);
// The Side
noStroke();
fill(135, 139, 161);
rect(-1, 533, 480, 72);
// Triangle
triangle(0, 229, 0, 735, 384, 577);
// Side 2
rect(-2, 20, 72, 600);