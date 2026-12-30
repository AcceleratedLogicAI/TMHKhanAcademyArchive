// jshint esnext:true
/**Man, it's been a while since I was on KA**/
draw = function() {
background(255, 255, 255);

// With pistol
{pushMatrix();
translate(200, 200);
// Pistol
strokeWeight(4);
stroke(74, 74, 74);
fill(125, 125, 125);
rect(0, -5, 70, 10, 40);
// Hands
fill(0, 0, 0);
stroke(51, 51, 51);
rect(40, 0, 20, 20, 20);
rect(20, -20, 20, 20, 20);
// Base
ellipse(0, 0, 60, 60);
// Sunglasses 🕶
noStroke();
fill(255, 0, 0);
rect(0, -20, 10, 40, 20);

popMatrix();}

};
