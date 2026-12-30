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
popMatrix();
// The Autobot Sign
var sat = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);
// The Top Right
fill(255, 0, 0);
noStroke();
beginShape();
vertex(538, 158);
vertex(555, 155);
vertex(562, 208);
vertex(536, 263);
vertex(502, 269);
vertex(500, 228);
vertex(522, 210);
endShape(CLOSE);
// The Right Side Mask
beginShape();
vertex(559, 222);
vertex(559, 325);
vertex(512, 357);
vertex(517, 297);
vertex(545, 286);
vertex(535, 269);
endShape(CLOSE);
popMatrix();
};
var at = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);
// The Top
strokeWeight(30);
stroke(255, 0, 0);
noFill();
arc(450, 171, 103, -55, 1, 180);
fill(255, 0, 0);
line(501, 173, 454, 193);
line(399, 171, 443, 193);
// The Top Left
fill(255, 0, 0);
noStroke();
beginShape();
vertex(346, 149);
vertex(375, 155);
vertex(378, 191);
vertex(420, 220);
vertex(421, 267);
vertex(385, 265);
vertex(342, 204);
endShape(CLOSE);

// The Nose
beginShape();
vertex(436, 261);
vertex(471, 259);
vertex(489, 203);
vertex(451, 229);
vertex(421, 203);
endShape(CLOSE);
rect(434, 240, 40, 50);
// The Left Side Mask
beginShape();
vertex(344, 222);
vertex(380, 264);
vertex(378, 284);
vertex(413, 296);
vertex(413, 357);
vertex(378, 325);
endShape(CLOSE);
// The Top of the Mouth
beginShape();
vertex(427, 276);
vertex(416, 297);
vertex(416, 344);
vertex(425, 352);
vertex(439, 325);
vertex(470, 325);
vertex(481, 353);
vertex(495, 344);
vertex(492, 299);
vertex(480, 279);
vertex(479, 297);
vertex(428, 297);
endShape();
// The Bottom Mouth
quad(441, 333, 467, 333, 479, 360, 426, 360);
popMatrix();
// Right Side
sat(x - 15, y - 10, s + 0.03);
};
at(172, 129, 0.1);
