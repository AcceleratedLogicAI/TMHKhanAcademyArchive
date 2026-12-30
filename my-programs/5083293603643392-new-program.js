/**Power Button**/
pushMatrix();
noFill();
translate(30, 40);
noFill();
stroke(0, 0, 0);
strokeWeight(2);
arc(0, 0, 20, 20, -45, 240);
line(0, 0, 0, -15);
popMatrix();
/**Reload Button**/
pushMatrix();
noFill();
translate(210, 40);
noFill();
stroke(0, 0, 0);
strokeWeight(2);
arc(0, 0, 20, 20, 45, 315);
line(7.5, -7.5, -2.5, -2.5);
line(7.5, -7.5, -2.5, -17.5);
popMatrix();
/**Windows Button**/
pushMatrix();
translate(60, 30);
rect(0, 0, 10, 10);
rect(15, 0, 10, 10);
rect(15, 15, 10, 10);
rect(0, 15, 10, 10);
popMatrix();
/**Fullscreen Button**/
pushMatrix();
translate(240, 30);
rect(0, 0, 40, 30);
line(5, 5, 5, 10);
line(5, 5, 10, 5);
line(30, 25, 35, 25);
line(35, 25, 35, 20);
popMatrix();
/**Fullscreen Button**/
pushMatrix();
translate(300, 30);
rect(0, 0, 40, 30);
line(45, 0, 45, 30);
line(50, 0, 50, 30);
popMatrix();
// Light Button
pushMatrix();
translate(120, 40);
ellipse(0, 0, 20, 20);
line(10, 10, 15, 15);
line(-10, 10, -15, 15);
line(-10, -10, -15, -15);
line(10, -10, 15,- 15);
line(0, 20, 0, 15);
line(0, -20, 0, -15);
popMatrix();
// Dark Button
pushMatrix();
translate(170, 40);
ellipse(0, 0, 10, 10);
line(5, 5, 10, 10);
line(-5, 5, -10, 10);
line(-5, -5, -10, -10);
line(5, -5, 10,- 10);
line(0, 15, 0, 10);
line(0, -15, 0, -10);
popMatrix();
