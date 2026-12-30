/**
Started and Finished on 8/5/2021
Subscribe?
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// Background
background(158, 146, 146);
pushMatrix();
translate(184, 52);
// The Head
fill(255, 255, 255);
noStroke();
rect(0, 0, 10, 60);
rect(0, 0, 50, 10);
rect(50, 0, 10, 60);
// Ears
arc(5, 30, 20, 30, 90, 270);
arc(55, 30, 20, 30, -90, 90);
// The Faceplate
fill(163, 163, 163);
rect(10, 10, 40, 50);
// Nose
stroke(0, 0, 0);
rect(25, 30, 10, 12.5);
rect(25, 30, 10, 10);
// Mouth
line(40, 50, 20, 50);
// Eyes
noStroke();
fill(0, 238, 255);
rect(15, 20, 10, 5, 20);
rect(35, 20, 10, 5, 20);
// Black Thing
fill(0, 0, 0);
triangle(-10, -20, 30, 25, 30, 10);
triangle(70, -20, 30, 25, 30, 10);
// The Chest
// The White Part
fill(255, 255, 255);
rect(-35, 60, 140, 70);
// Glass Part
fill(0, 166, 255);
rect(-25, 65, 120, 60);
// Left Foot
fill(255, 255, 255);
rect(-30, 150, 40, 170);
// Right Foot
fill(255, 255, 255);
rect(60, 150, 40, 170);
// Details on Left Foot
rect(-35, 240, 50, 30);
stroke(0, 0, 0);
line(-30, 210, 10, 210);
line(-30, 280, 10, 280);
rect(-30, 310, 40, 10);
// Details on Left Foot
noStroke();
rect(55, 240, 50, 30);
stroke(0, 0, 0);
stroke(0, 0, 0);
line(60, 210, 100, 210);
line(60, 280, 100, 280);
rect(60, 310, 40, 10);
// Small Under Thing
noStroke();
fill(255, 0, 0);
quad(-35, 130, 105, 130, 85, 200, -10, 200);
stroke(0, 0, 0);
fill(0, 0, 0, 0);
rect(15, 130, 40, 70);
// Left Hand
// The Back
noStroke();
fill(255, 255, 255);
rect(-75, 60, 40, 120);
// Medical Symbol
fill(255, 0, 0);
rect(-60, 70, 10, 30);
rect(-70, 80, 30, 10);
fill(179, 179, 179);
quad(-60, 250, -50, 250, -35, 180, -75, 180);
// Right Hand
// The Back
noStroke();
fill(255, 255, 255);
rect(105, 60, 40, 120);
// Medical Symbol
fill(255, 0, 0);
rect(120, 70, 10, 30);
rect(110, 80, 30, 10);
// Fingers
rect(135, 180, 10, 25);
rect(125, 195, 20, 10);
rect(105, 180, 10, 20);
// Shininess
fill(255, 255, 255, 100);
triangle(95, 95, 95, 125, -25, 125);
// Lines on drill
stroke(0, 0, 0);
line(-60, 250, -47.5, 235);
line(-63, 230, -40, 200);
// line on hand
line(145, 195, 135, 195);
popMatrix();

