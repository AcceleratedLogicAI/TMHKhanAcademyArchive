// The Background
background(0, 225, 255);
// Cloud
fill(255, 255, 255);
noStroke();
ellipse(124, 58, 143, 44);
ellipse(272, 128, 122, 56);
// The Text
fill(0, 0, 0);
textSize(20);
text("PIceratops was alone", 20, 20);

// Boulders
image(getImage("cute/BrownBlock"), 0, 230);
image(getImage("cute/BrownBlock"), 100, 230);
image(getImage("cute/BrownBlock"), 200, 230);
image(getImage("cute/BrownBlock"), 300, 230);
// The PIceratops
image(getImage("avatars/piceratops-ultimate"), 245, 200);