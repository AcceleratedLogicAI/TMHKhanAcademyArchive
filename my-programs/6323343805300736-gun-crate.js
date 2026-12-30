// Crate
strokeWeight(10);
fill(125, 0, 0);
rect(0, 0, 200, 200);
rect(25, 25, 150, 150, 5);
// Lines
line(0, 0, 25, 25);
line(200, 0, 175, 25);
line(0, 200, 25, 175);
line(200, 200, 175, 175);
// GUN Symbol
fill(230, 255, 0);
pushMatrix();
rotate(-30);
translate(-65, 100);
scale(0.4);
// The Big Top Part
noFill();
strokeWeight(7);
stroke(0, 0, 0);
beginShape();
vertex(136, 30);
vertex(434, 30);
vertex(434, 51);
vertex(384, 63);
vertex(120, 61);
endShape(CLOSE);
// The Trigger
ellipse(143, 94, 20, 20);
ellipse(143, 130, 10, 10);
rect(121, 72, 41, 94);
line(198, 86, 208, 101);
rect(172, 72, 91, 56);
rect(183, 85, 63, 28, 20);
// The Ammo Storage
quad(340, 72, 306, 72, 322, 141, 356, 141);
// The Line

line(131, 43, 431, 43);
popMatrix();