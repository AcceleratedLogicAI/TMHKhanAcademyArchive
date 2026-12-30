// Super Mario!
pushMatrix();
translate(200, 200);
noStroke();
fill(255, 0, 0);
// Hat
rect(0, 0, 40, 10);
rect(10, -10, 10, 10);
fill(237, 237, 0);
rect(20, -10, 10, 10);
// Eye
fill(0, 0, 0);
rect(20, 10, 10, 10);
// Face
fill(255, 236, 140);
rect(10, 10, 10, 10);
rect(0, 10, 10, 10);
rect(0, 20, 10, 10);
rect(10, 20, 10, 10);
rect(20, 20, 10, 10);
rect(30, 20, 10, 10);
rect(0, 30, 10, 10);
rect(10, 30, 10, 10);
rect(30, 10, 10, 10);
// Mouth
fill(255, 0, 0);
rect(30, 30, 10, 10);
rect(20, 30, 10, 10);
// Body
fill(0, 145, 255);
for (var k = 40; k <= 80; k += 10){
rect(0, k, 40, 10);
}
// Foot
fill(0, 125, 214);
for (var k = 90; k <= 120; k += 10){
rect(0, k, 20, 10);
}
// Foot 2
rect(0, 130, 50, 10);
rect(0, 140, 50, 10);
popMatrix();
