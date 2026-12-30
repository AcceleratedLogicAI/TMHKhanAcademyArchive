/**
Want to help?
Just comment in the join thread what you want to do.
Members
1. The Multiverse Hero
2. Crafter
3. Annabanana07**/
var hash = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);
stroke(0, 0, 0);
line(10, 0, 10, 23);
line(20, 0, 19, 28);
line(1, 15, 25, 15);
line(5, 8, 30, 5);
popMatrix();
noStroke();
};
// Background
background(143, 143, 143);
pushMatrix();
translate(250, 0);
scale(0.5);
pushMatrix();
translate(388, 451);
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
// The Chest
noStroke();
fill(255, 255, 0);
rect(61, 132, 120, 157);
// Legs
rect(61, 288, 40, 90);
rect(140.5, 288, 40, 90);
// Things on legs
stroke(0, 0, 0);
arc(81, 379, 40, 28, -180, 0);
arc(161, 379, 40, 28, -180, 0);
// The Grill
stroke(0, 0, 0);
fill(166, 166, 166);
beginShape();
// The Right Side Top
vertex(175, 150);
// The Right Side Bottom 
vertex(175, 170);
// The Right Middle Bottom
vertex(165, 180);
// The Left Middle Bottom
vertex(80, 180);
// The Left Side Bottom
vertex(70, 170);
// The Left Side Top
vertex(70, 150);
// The Left Middle Top
vertex(80, 140);
vertex(165, 140);
endShape(CLOSE);
line(170, 150, 80, 150);
line(170, 160, 80, 160);
line(170, 170, 80, 170);
// The Head
// The Antennae
pushMatrix();
fill(255, 255, 0);
stroke(0, 0, 0);
rotate(20);
translate(105, 20);
rect(0, 0, 20, 20);
rotate(-35);
translate(37, 16);
rect(0, 0, 20, 20);
popMatrix();
// The Head
pushMatrix();
noStroke();
fill(255, 255, 0);
ellipse(121, 93, 68, -115);
popMatrix();
// The Eyes
pushMatrix();
fill(0, 0, 0);
rotate(20);
ellipse(163, 39, 20, 30);
rotate(-40);
ellipse(65, 123, 20, 30);
popMatrix();
// Hands
fill(255, 255, 0);
noStroke();
quad(61, 133, 61, 171, -18, 213, 11, 173);
noStroke();
quad(181, 133, 181, 171, 259, 190, 257, 178);
// The Hashes
hash(72, 346, 0.45);
hash(128, 109, 0.7);
hash(210, 162, 0.6);
hash(91, 268, 0.3);
// Scratch
fill(0, 0, 0);
beginShape();
vertex(78, 163);
vertex(85, 167);
vertex(121, 164);
vertex(101, 164);
vertex(154, 169);
vertex(148, 164);
vertex(86, 154);
endShape();
// Holes
stroke(0, 0, 0);
strokeWeight(4);
point(172, 215);
point(84, 145);
point(57, 168);
// Jagged
fill(143, 143, 143);
noStroke( );
triangle(57, 223, 65, 211, 50, 197);
triangle(181, 268, 169, 264, 181, 257);
popMatrix();
// The Transformer
var tf = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);
// The T
fill(51, 51, 51);
strokeWeight(5);
stroke(124, 148, 148);
quad(125 + 30, 119, 81 + 30, 119, 81 + 30, 218, 124 + 30, 268);
// The F
quad(235, 136, 302, 136, 280, 171, 235, 171);
quad(125 + 70, 119, 81 + 160, 119, 81 + 160, 218, 124 + 70, 268);
// The Big Header
quad(303, 117, 329, 75, 29, 75, 71, 117);
filter(BLUR, 2);
popMatrix();
};
tf(104, 281, 1);
textSize(15);
text("T   R   A   N   S   F   O   R   M   E   R   S", 158, 563);
textSize(12);
text("The Series", 254, 575);
var dn = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);
// The Left Mask Part
fill(106, 45, 163);
noStroke();
triangle(196, 296, 122, 188, 126, 254);
// The Right Mask Part
triangle(213, 296, 268, 188, 265, 254);
// The Main Thing
beginShape();
vertex(284, 154);
vertex(204, 300);
vertex(77, 107);
vertex(70, 45);
vertex(86, 93);
vertex(143, 100);
vertex(168, 153);
vertex(196, 183);
vertex(216, 157);
vertex(236, 103);
vertex(277, 95);
vertex(295, 42);
endShape();
// The Head Piece
beginShape();
vertex(168, 139);
vertex(144, 35);
vertex(181, 95);
vertex(212, 94);
vertex(248, 30);
vertex(216, 132);
vertex(196, 171);
endShape();
// The Eyes
fill(255, 0, 247);
triangle(265, 166, 226, 221, 218, 182);
triangle(128, 164, 177, 221, 175, 182);
// The Four Rectangles
pushMatrix();
rotate(10);
fill(255, 255, 255);
rect(132, 103, 50, 5);
rect(142, 116, 50, 5);
rotate(-20);
rect(187, 182, 50, 5);
rect(194, 170, 50, 5);
popMatrix();
// Head thing
triangle(194, 137, 200, 110, 184, 109);
};
dn(-70, 20, 1);
// The Autobot Signia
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
sat(-17, -70, 1);
};
at(-3, -64, 1);