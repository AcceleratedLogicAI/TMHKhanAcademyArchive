// Sub or no cookie
//https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
// To be honest, I don't see why it looks sad.
noStroke();
pushMatrix();
translate(200, 100);
scale(2);
// Star
fill(174, 211, 217);
quad(0, 0, -50, 20, 0, 40, 50, 20);
triangle(-25, 20, 0, -25, 25, 20);
triangle(-25, 20, -25, 70, 20, 20);
triangle(-25, 20, 25, 70, 20, 20);
// Eyes
fill(255, 255, 255);
ellipse(-10, 20, 15, 15);
ellipse(10, 20, 15, 15);
// Pupils
fill(0, 0, 0);
arc(17, 20, 11, 12.5, 100, 260);
arc(-3, 20, 11, 12.5, 100, 260);
// Lines
stroke(3, 82, 135);
strokeWeight(2);
noFill();
arc(-10, 50, 46, 20, -125, -12);
arc(-10, 55, 37, 20, -136, -73);
arc(-15, 61, 37, 20, -118, -74);
arc(-10, 65, 37, 20, -136, -100);
line(-20, 63, -24, 59);
line(-24, 63, -16, 59);
arc(14, 50, 17, 10, -160, -22);
arc(18, 56, 14, 10, -160, -47);
arc(17, 53, 18, 10, -160, -47);
popMatrix();
