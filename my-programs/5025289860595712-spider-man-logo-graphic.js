/**
Sub?
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
pushMatrix();
translate(width/2, height/2- 100);
// half Circle
noStroke();
fill(0, 0, 0);
arc(0, 0, 50, 50, 90, 270);
// Half Hex
fill(0, 0, 0);
quad(-50, 30, -50, 80, 0, 100, 0, 0);
// Line closest to body down
stroke(0, 0, 0);
strokeWeight(10);
line(-60, 100, -60, 30);
// Line on the bottom of the ><
line(-60, 30, -40, 10);
// Line on the top of the ><
line(-40, 10, -60, -20);
// Line on top
line(-60, -60, -60, -20);
/**Next Line**/
pushMatrix();
translate(-20, 0);
// Line closest to body down
stroke(0, 0, 0);
strokeWeight(10);
line(-60, 100, -60, 30);
// Line on the bottom of the ><
line(-60, 30, -40, 10);
// Line on the top of the ><
line(-40, 10, -60, -20);
// Line on top
line(-60, -60, -60, -20);
popMatrix();
popMatrix();
/**Side 2**/
pushMatrix();
translate(width/2, height/2- 100);
scale(-1, 1);
// half Circle
noStroke();
fill(0, 0, 0);
arc(0, 0, 50, 50, 90, 270);
// Half Hex
fill(0, 0, 0);
quad(-50, 30, -50, 80, 0, 100, 0, 0);
// Line closest to body down
stroke(0, 0, 0);
strokeWeight(10);
line(-60, 100, -60, 30);
// Line on the bottom of the ><
line(-60, 30, -40, 10);
// Line on the top of the ><
line(-40, 10, -60, -20);
// Line on top
line(-60, -60, -60, -20);
/**Next Line**/
pushMatrix();
translate(-20, 0);
// Line closest to body down
stroke(0, 0, 0);
strokeWeight(10);
line(-60, 100, -60, 30);
// Line on the bottom of the ><
line(-60, 30, -40, 10);
// Line on the top of the ><
line(-40, 10, -60, -20);
// Line on top
line(-60, -60, -60, -20);
popMatrix();
popMatrix();

