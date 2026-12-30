// 80 x 120
// Variables
var x = 200;
var y = 200;
var s = 1;
pushMatrix();
scale(s);
translate(x, y);
// Base
strokeWeight(5);
fill(161, 161, 161);
rect(0, 0, 80, 120, 20);
// Nuclear
strokeWeight(2);
fill(255, 242, 66);
ellipse(40, 60, 60, 60);
fill(0, 0, 0);
ellipse(40, 60, 10, 10);
// Top
beginShape();
vertex(35, 50);
vertex(25, 40);
vertex(35, 35);
vertex(45, 35);
vertex(55, 40);
vertex(45, 50);
endShape();
// Bottom
beginShape();
vertex(35, 70);
vertex(25, 75);
vertex(35, 85);
vertex(45, 85);
vertex(55, 75);
vertex(45, 70);
endShape();
// Right
beginShape();
vertex(50, 52.5);
vertex(55, 42.5);
vertex(65, 52.5);
vertex(65, 62.5);
vertex(55, 72.5);
vertex(50, 62.5);
endShape();
// Left
beginShape();
vertex(30, 52.5);
vertex(25, 42.5);
vertex(15, 52.5);
vertex(15, 62.5);
vertex(25, 72.5);
vertex(30, 62.5);
endShape();
popMatrix();
