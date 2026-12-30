/**
Want to make a Transformers Show?
https://www.khanacademy.org/computer-programming/transformers-the-series-poster/5379286057828352
Subscribe
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// The Text
fill(0, 0, 0);
textSize(50);
text("Vote For Your Favorite\n Transformers Character", 20, 40);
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
sat(x - 15, y, 1);
};
at(20, 20, 1);
// The Decepticon Sign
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
dn(20, 116, 1);
