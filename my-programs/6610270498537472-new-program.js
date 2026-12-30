// The Body
noStroke();
fill(255, 255, 0);
pushMatrix();
translate(20, 20);
bezier(231, 261, 298, 26, 20, 20, 89, 270);
popMatrix();
// The Feet
pushMatrix();
translate(173, 264);
scale(1.5);
bezier(14, 11, 20, 20, 21, -23, 71, 41);
popMatrix();
pushMatrix();
translate(127, 225);
bezier(20, 20, 20, 92, 41, 24, -32, 99);
popMatrix();
// The Head
ellipse(171, 89, 120, 110);