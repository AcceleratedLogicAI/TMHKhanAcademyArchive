var grave = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);
// Body
noStroke();
fill(143, 143, 143);
ellipse(0, 0, 50, 50);
rect(-25, 0, 50, 50);
// R
stroke(0, 0, 0);
noFill();
line(-20, 0, -20, 20);
arc(-20, 5, 10, 10, -90, 90);
line(-20, 10, -15, 20);
// I
line(-10, 0, 0, 0);
line(-5, 20, -5, 0);
line(-10, 20, 0, 20);
// P
arc(10, 5, 10, 10, -90, 90);
line(10, 0, 10, 20);
// Crack
line(20, 5, 0, 20);
line(20, 30, 0, 20);
line(20, 30, 0, 30);
// Zombie "STUFF"
noStroke();
fill(55, 255, 0, 60);
ellipse(-10, 20, 20, 10);
ellipse(-5, 10, 20, 10);
popMatrix();};
grave(200, 200, 2);