// A
pushMatrix();
translate(20, 20);
stroke(0);
strokeWeight(5);
// Right
line(0, 0, 10, 50);
// Left
line(0, 0, -10, 50);
// Straight
line(-10, 30, 10, 30);
popMatrix();
// B
pushMatrix();
translate(50, 20);
stroke(0);
strokeWeight(5);
// Line
line(0, 0, 0, 50);
// Arc On top
noFill();
arc(0, 10, 40, 25, -90, 90);
// Arc On Bottom
arc(0, 35, 40, 25, -90, 90);
popMatrix();
// C
pushMatrix();
translate(100, 20);
stroke(0);
strokeWeight(5);
// Arc 
arc(0, 25, 40, 50, 90, 270);
popMatrix();
// D
pushMatrix();
translate(120, 20);
stroke(0);
strokeWeight(5);
// Line
line(0, 0, 0, 50);
// Arc On Right
arc(0, 25, 40, 50, -90, 90);
popMatrix();
// E
pushMatrix();
translate(150, 20);
stroke(0);
strokeWeight(5);
// Big Line
line(0, 0, 0, 50);
// Top Line
line(0, 0, 20, 0);
// Middle Line
line(0, 25, 20, 25);
// Bottom Line
line(0, 50, 20, 50);
popMatrix();
// F
pushMatrix();
translate(180, 20);
stroke(0);
strokeWeight(5);
// Big Line
line(0, 0, 0, 50);
// Top Line
line(0, 0, 20, 0);
// Middle Line
line(0, 25, 20, 25);
popMatrix();
// G
pushMatrix();
translate(200, 25);
stroke(0);
strokeWeight(5);
// Main Curve
arc(20, 20, 25, 50, 0, 315);
// Line
line(20, 20, 30, 20);
popMatrix();
// H
pushMatrix();
translate(240, 20);
stroke(0);
strokeWeight(5);
// First Line
line(0, 0, 0, 50);
// Middle Line
line(0, 25, 20, 25);
// Final Line
line(25, 0, 25, 50);
popMatrix();
// H
pushMatrix();
translate(270, 20);
stroke(0);
strokeWeight(5);
// Top Line
line(0, 0, 25, 0);
// Middle Line
line(12.5, 0, 12.5, 50);
// Bottom Line
line(0, 50, 25, 50);
popMatrix();