// PIceratops
pushMatrix();
scale(-1, 1);
image(getImage("avatars/piceratops-ultimate"), -194, 239);
popMatrix();
// The Text
fill(0, 0, 0);
textSize(20);
text("He created a virus that turned innocent\ncitizens of Khan Academy into...", 20, 20);
// Table
fill(150, 0, 0);
noStroke();
rect(0, 320, width, 200);
// Vial
fill(255, 0, 0, 100);
rect(182, 283, 20, 50);