draw = function() {
background(255, 255, 255);
// Back
strokeWeight(10);
ellipse(200, 200, 150, 150);
strokeWeight(1);
// Hour Line
pushMatrix();
translate(200, 200);
rotate(360/hour());
line(0, 0, 70, 20);
popMatrix();
// Minute Line
pushMatrix();
translate(200, 200);
rotate(360/minute());
line(20, 20, 0, 0);
popMatrix();
// Minute Line
pushMatrix();
translate(200, 200);
rotate(360/second());
line(20, 20, 0, 0);
popMatrix();
};