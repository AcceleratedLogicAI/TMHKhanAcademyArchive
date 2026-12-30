/** Sub 
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// Background
background(4, 199, 4);
// Boxes
noFill();
stroke(0);
strokeWeight(2);
rect(20, height/2 - 100, width/3, height/3);
rect(20 + width/3, height/2 - 100, 360, height/3);
line(220, 375, 20, 375);
// E
pushMatrix();
translate(-40, 30);
rotate(-20);
fill(0);
rect(20, 250, 20, 100);
pushMatrix();
rotate(-30);
rect(-110, 237.5, 20, 100);
popMatrix();
rect(75, 250, 20, 100);
popMatrix();
// Rating Text
textSize(20);
text("Nerds Only", 25, 395);
// Why it's rated 
text("Extreme sequences of math, skewl,\nand PODAD.", 250, 250);
// Fine Print
textSize(10);
text("(c) Mulzinity-Clee Rating Association", 20, 420);