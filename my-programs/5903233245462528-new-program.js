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
triangle(x + -118, y + -62, x + -115, y + 20, x + 2, y + -20);
// The Shooter

// The Top

// The Back

// The Trigger


popMatrix();
};
gun(0, 168, 116);
