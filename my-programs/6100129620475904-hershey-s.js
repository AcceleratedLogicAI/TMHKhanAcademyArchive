pushMatrix();
translate(200, 200);
noStroke();
// Base
fill(130, 30, 30);
rect(0, 0, 120, 60);
// Outline
fill(107, 10, 10);
rect(5, 5, 110, 5);
rect(5, 5, 5, 45);
rect(5, 50, 110, 5);
rect(110, 5, 5, 45);
// Text
fill(0, 0, 0);
textSize(20);
text("Hershey's", 15, 35);
popMatrix();
