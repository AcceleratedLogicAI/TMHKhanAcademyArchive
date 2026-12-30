// Old Spice Man
image(getImage("avatars/old-spice-man"), 350, 150, 100, 100);
// The Podium
fill(143, 0, 0);
noStroke();
rect(400, 330, 200, 70);
quad(400, 200, 450, 180, 450, 330, 400, 330);

// Winston
pushMatrix();
scale(-1, 1);
image(getImage("creatures/Winston"), -662, 128, 200, 200);
// PIceratops
image(getImage("avatars/piceratops-ultimate"), -242, 171, 100, 100);
// Hopper
image(getImage("creatures/Hopper-Happy"), -217, 286, 100, 100);
popMatrix();
// Oh Noes! It's the error buddy!
image(getImage("creatures/OhNoes-Hmm"), 20, 20, 100, 100);
// The Text
fill(0, 0, 0);
textSize(20);
text("As you all know, Mr. Green is gone.", 206, 121);