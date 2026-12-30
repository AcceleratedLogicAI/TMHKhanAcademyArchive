pushMatrix();
translate(200, 200);
// Base
noStroke();
fill(255, 0, 0);
ellipse(0, 0, 40, 40);
// Shine
fill(255, 255, 255, 100);
ellipse(5, -10, 38, 20);
// Text
fill(255, 255, 255);
textSize(10);
textFont("courier");
text("M", -5, 5);
popMatrix();
