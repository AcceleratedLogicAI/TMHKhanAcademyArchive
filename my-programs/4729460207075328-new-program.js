// The Background
background(0, 204, 255);
// The Fire
stroke(255, 0, 0);
fill(238, 255, 0);
strokeWeight(5);
triangle(330, 290, 257, 290, 300, 347);
// The Ground
fill(34, 255, 0);
noStroke();
rect(0, 500, width, 100);
// The Clouds
fill(255, 255, 255);
ellipse(261, 20, 70, 20);
ellipse(258, 29, 37, 22);
ellipse(361, 267, 70, 20);
ellipse(357, 255, 37, 22);
// The Grass
stroke(0, 0, 0);
strokeWeight(0.5);
fill(34, 255, 0);
triangle(286, 526, 274, 525, 278, 511);
noStroke();
// The Sun
fill(255, 255, 0);
ellipse(30, 20, 200, 200);
// The Ship
noFill();
strokeWeight(20);
stroke(255, 213, 0);
ellipse(297, 250, 100, 100);

