// Mini 5
pushMatrix();
translate(width/2, height/2);
fill(196, 196, 196);
noStroke();

// Head
bezier(-20, 0, 0, -100, 20, 0, 20, 0);
// Body
rect(20, 0, -40, 70);
popMatrix();