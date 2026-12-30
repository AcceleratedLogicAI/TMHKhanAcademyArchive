draw = function() {
// The Background
background(49, 194, 0);
// The Body
pushMatrix();
translate(209, 150);
noStroke();
fill(248, 197, 116);
ellipse(200, 220, 100, 100);
// The Gun
strokeWeight(5);
stroke(0, 0, 0);
fill(0, 128, 128);
ellipse(213, 303, 28, 106);
// The Rect
fill(2, 90, 184);
rect(187, 337, 48, 20, 20);
// The Point
fill(0, 0, 0);
triangle(225, 358, 204, 358, 214.5, 425);
// The Hands
fill(248, 197, 116);
ellipse(231, 276, 30, 30);
ellipse(204, 330, 30, 30);
popMatrix();
/**The Gun**/
fill(0, 0, 0);
var gun = function(rotat, x, y){
pushMatrix();
rotate(rotat);
fill(0, 0, 0);
// The Counterbalance
noFill();
strokeWeight(5);
stroke(0, 0, 0);
fill(0, 0, 0);
// The Scope
rect(252, 58, 10, 20);
rect(252, 58, 33, 10, 20);
// The Top
rect(151, 76, 342, 37);
// The Back
rect(185, 93, 30, 109, 20);
// The Trigger
rect(248, 111, 10, 40);
rect(220, 141, 25, 10);
rect(238, 116, 2, 15);
// The White Things
fill(255, 255, 255);
rect(477, 78, 15, 15);
rect(459, 92, 15, 15);
rect(443, 78, 15, 15);
};
gun(0, 168, 116);
if (mouseIsPressed){
// The Red Thing
fill(255, 0, 0, 20);
stroke(224, 0, 0, 20);
quad(283, 65, 283, 56, 610, 20, 610, 76);}
};
