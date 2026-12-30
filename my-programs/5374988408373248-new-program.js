var zombie = function(x, y, s){
// The Face
noStroke();
fill(0, 184, 12);
pushMatrix();
scale(s);
translate(x, y);
ellipse(0, 0, 50, 80);
rect(-25, 20, 50, 70);
// Hands
rect(25, 20, 50, 30);
rect(-70, 20, 50, 30);
// Feet
rect(5, 70, 20, 80);
rect(-25, 70, 20, 80);
// Eyes
fill(217, 217, 0);
ellipse(-10, -10, 20, 10);
ellipse(10, -10, 20, 10);
// Mouth
fill(255, 0, 0);
ellipse(0, 10, 20, 10);
popMatrix();};
zombie(249, 131, 1.1);
zombie(110, 202, 0.5);
zombie(91, 131, 2);
zombie(195, -15, 1);
zombie(110, 132, 0.3);
zombie(110, 162, 1);
// The Text
fill(0, 0, 0);
textSize(50);
text("ZOMBIES!", 20, 70);
