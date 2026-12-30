// Basic Knight
pushMatrix();

translate(200, 200);
scale(0.05);
strokeWeight(3);

// Knight's Body
fill(204, 204, 204);
rect(0, 0, 25, 40, 255);

// Hands
ellipse(-10, 20, 10, 10);
ellipse(35, 20, 10, 10);

// Feet
beginShape();
vertex(0, 55);
vertex(10, 55);
vertex(10, 45);
endShape();
beginShape();
vertex(30, 55);
vertex(20, 55);
vertex(20, 45);
endShape();

// Head
rect(2.5, -10, 20, 20, 6);

/** Eye Holes
rect(7.5, -5, 2, 2);
rect(15, -5, 2, 2);
**/
popMatrix();
