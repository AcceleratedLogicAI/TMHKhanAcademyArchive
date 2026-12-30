/**
Jul 16/2021**/
// The Background
background(0, 0, 0);
// Red
pushMatrix();
translate(135, 285);
// The Big Part
strokeWeight(7);
fill(210, 0, 0);
beginShape();
vertex(181, 200);
bezierVertex(233, 39, 113, 53, 71, 200);
bezierVertex(48, 377, 115, 220, 120, 200);
bezierVertex(220, 373, 178, 197, 180, 200);
endShape(CLOSE);
// Shadow
noStroke();
fill(163, 163, 163, 200);
bezier(117, 130, 101, 149, 97, 238, 179, 147);
// The Visor
stroke(0, 99, 112);
strokeWeight(4);
fill(143, 255, 233);
ellipse(151, 131, 65, 56);
fill(0, 168, 168);
noStroke();
ellipse(151, 123, 50, 20);
popMatrix();
// Yellow
pushMatrix();
translate(8, 49);
rotate(10);
// The Big Part
strokeWeight(7);
fill(209, 209, 0);
beginShape();
vertex(181, 200);
bezierVertex(201, 39, 66, 53, 71, 200);
bezierVertex(48, 377, 115, 220, 120, 200);
bezierVertex(157, 339, 178, 197, 180, 200);
endShape(CLOSE);
// Shadow
noStroke();
fill(163, 163, 163, 200);
bezier(104, 114, 98, 149, 97, 238, 159, 147);
// The Visor
stroke(0, 99, 112);
strokeWeight(4);
fill(143, 255, 233);
ellipse(134, 131, 65, 56);
fill(0, 168, 168);
noStroke();
ellipse(138, 123, 50, 20);
popMatrix();
// The Among us thing
// The Backpack
noFill();
stroke(255, 255, 255);
fill(0, 0, 0);
noFill();
strokeWeight(2);
rect(50, 100, 20, 40, 100);
// The Head
rect(10, 105, 50, 60);
ellipse(35, 105, 50, 50);
// The Legs
rect(10, 140, 20, 50, 20);
rect(40, 140, 20, 50, 20);
// The Head 2
noStroke();
fill(0, 0, 0);
rect(10, 105, 50, 60);
ellipse(35, 105, 50, 50);
// The Legs 2
rect(10, 140, 20, 50, 20);
rect(40, 140, 20, 50, 20);
// Visor
stroke(255, 255, 255);
strokeWeight(2);
rect(20, 100, 30, 20, 4);
// The M
line(70, 200, 90, 80);
line(110, 200, 90, 80);
line(110, 200, 130, 80);
line(150, 200, 130, 80);
// The O
arc(190, 140, 35, 120, 0, 360);
// The N
line(230, 200, 230, 80);
line(260, 200, 230, 80);
line(260, 200, 260, 80);
// The G
arc(290, 140, 30, 110, 0, 290);
line(305, 140, 315, 140);
// The U
arc(400, 100, 50, 200, 0, 180);
// The S
arc(450, 120, 20, 55, 90, 355);
arc(450, 175, 20, 55, -440, -180);