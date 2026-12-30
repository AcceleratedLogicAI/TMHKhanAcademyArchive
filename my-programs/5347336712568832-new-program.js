draw = function() {
background(255, 255, 255);
// Backpack
strokeWeight(5);
stroke(0, 0, 0);
fill(0, 78, 173);
arc(140, 131, 68, 72, 58, 269);
// Body
beginShape();
vertex(190, 198);
bezierVertex(234, 35, 88, 55, 131, 200);
endShape(CLOSE);
// The White thing
noStroke();
fill(255, 255, 255);
rect(151, 175, 20, 74);
// Lines
stroke(0, 0, 0);
line(150, 199, 150, 177);
line(170, 197, 170, 177);
// Top Line Thing
noFill();
strokeWeight(6);
line(148, 174, 170, 174);
strokeWeight(4);
arc(151, 170, 21, 7, 81, 160);
// The Light
fill(0, 119, 255);
noStroke();
beginShape();
vertex(199, 120);
bezierVertex(194, 90, 152, 60, 130, 120);
endShape(CLOSE);
beginShape();
vertex(130, 120);
vertex(193, 120);
vertex(181, 159);
vertex(149, 156);
vertex(130, 125);
endShape();
quad(136, 98, 127, 110, 118, 108, 120, 102);
// Visor
fill(0, 124, 207);
stroke(0, 0, 0);
rect(168, 102, 50, 30, 20);
noStroke();
fill(112, 198, 255);
rect(177, 105, 40, 20, 20);
fill(255, 255, 255);
rect(189, 109, 25, 7.5, 20);
// The Rects
fill(0, 0, 0);
rect(random(width, width - width + 10), random(height, height - height + 20), 10, 20);
rect(random(width, width - width + 40), random(height, height - height + 20), 20, 40);
rect(random(width, width - width + 20), random(height, height - height + 20), 20, 20);
rect(random(width, width - width + 10), random(height, height - height + 20), 20, 20);
rect(random(width, width - width + 90), random(height, height - height + 20), 200, 20);
rect(random(width, width - width + 10), random(height, height - height + 20), 20, 20);
rect(random(width, width - width + 1), random(height, height - height + 20), 20, 20);
rect(random(width, width - width + 1), random(height, height - height + 20), 60, 20);
rect(random(width, width - width + 10), random(height, height - height + 20), 20, 28);
rect(random(width, width - width + 90), random(height, height - height + 20), 20, 20);
// Filtering
filter(GRAY);
};