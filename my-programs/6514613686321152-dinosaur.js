// The Background
background(0, 247, 255);
// The Road
fill(0, 0, 0);
rect(0, 456, width, height/4);
// The Shadow Legs
noStroke();
fill(4, 184, 25);
rect(34, 408, 50, 100, 20);
rect(204, 408, 50, 100, 20);
// The Teeth
fill(173, 0, 0);
triangle(334, 59, 313, 59, 324, 83);
triangle(298, 108, 308, 72, 323, 102);
// The Head
fill(0, 255, 30);
rect(212, 20, 150, 40, 20);
rect(212, 40, 30, 99);
rect(212, 93, 150, 40, 20);
// The Body
rect(212, 132, 70, 182);
rect(12, 312, 271, 127);
// Feet
fill(0, 255, 30);
rect(20, 414, 50, 100, 20);
rect(195, 414, 50, 100, 20);
// The Hand
strokeWeight(2);
stroke(0, 0, 0);
beginShape();
vertex(268, 251);
vertex(304, 236);
vertex(337, 176);
vertex(293, 216);
vertex(266, 205);
endShape();
noStroke();
// The Eyes
fill(255, 255, 255);
ellipse(252, 39, 30, 30);
fill(0, 0, 0);
ellipse(252, 39, 20, 25);
