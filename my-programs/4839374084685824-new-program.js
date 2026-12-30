
pushMatrix();
translate(200, 200);
// The Strap
stroke(0, 0, 0);
fill(71, 71, 71);
strokeWeight(4);
rect(0, 10, 25, 10, 20);
// Face
fill(212, 212, 212);
rect(10, 0, 30, 50, 20);
// Eyes
stroke(176, 0, 0);
fill(255, 0, 0);
rect(15, 20, 10, 5, 20);
rect(30, 20, 10, 5, 20);
// Mask Holes
stroke(0, 0, 0);
ellipse(30, 40, 1, 1);
ellipse(25, 40, 1, 1);
ellipse(30, 35, 1, 1);
ellipse(25, 35, 1, 1);
// Weird Things On Top
fill(186, 186, 186);
noStroke();
ellipse(20, 10, 5, 5);
ellipse(30, 10, 5, 5);
popMatrix();
