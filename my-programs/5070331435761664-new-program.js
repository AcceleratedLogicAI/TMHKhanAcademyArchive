strokeWeight(5);
// The Spike 
fill(255, 221, 0);
beginShape();
vertex(204, 469);
vertex(184, 469);
vertex(184, 513);
vertex(194, 532);
vertex(204, 513);
endShape(CLOSE);
// The Black Handle
fill(71, 68, 68);
rect(173, 197, 40, 300);
// The Holder
fill(255, 221, 0);
quad(220, 231, 230, 183, 143, 183, 166, 231);
// The Hammer
fill(150, 150, 150);
quad(258, 107, 258, 168, 234, 174, 234, 98);
quad(138, 93, 140, 150, 111, 142, 111, 113);
beginShape();
vertex(142, 105);
bezierVertex(98, 154, 173, 24, 195, 142);
bezierVertex(255, -35, 327, 332, 128, 149);
endShape();
