// Pistol
pushMatrix();
translate(200, 300);
noFill();
strokeWeight(3);
// Handle
quad(0, 0, -30, 50, -10, 50, 20, 0);
// Body
beginShape();
vertex(150, -5);
vertex(0, -5);
vertex(0, -30);
vertex(140, -30);
vertex(150, -25);
vertex(150, -5);
endShape();
popMatrix();