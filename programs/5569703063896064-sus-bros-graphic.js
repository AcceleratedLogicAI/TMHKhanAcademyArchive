/**
SUb for more sussy graphics and more https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
var bean = function(x, y, flip, r, g, b){
// The Body
pushMatrix();
translate(x, y);
scale(flip, 1);
// Body
fill(r, g, b); // put in the vars here
stroke(0, 0, 0);
strokeWeight(5);
rect(0, 0, 40, 60, 20);
// Feet
fill(r - 30, g - 30, b - 30); // Put in 30 Darker var
rect(0, 40, 15, 40, 20);
rect(25, 40, 15, 40, 20);
/**The Over**/
// Body
noStroke();
fill(r, g, b); // put in the vars here
rect(0, 0, 40, 60, 20);
// Feet
fill(r - 30, g - 30, b -30); // Put in 30 Darker var
rect(0, 40, 15, 40, 20);
rect(25, 40, 15, 40, 20);
// Shading
rect(10, 5, 30, 55, 20);
// Glass
stroke(0, 0, 0);
fill(0, 113, 148);
rect(10, 10, 40, 20, 20);
fill(115, 222, 255);
noStroke();
rect(20, 12.5, 30, 10, 20);
fill(255, 255, 255);
rect(30, 12.5, 15, 5, 20);
popMatrix();};
var deadBody = function(x, y, r, g ,b){
pushMatrix();
translate(x, y);
strokeWeight(5);
// Feet
fill(r, g, b);// Put in var
rect(10, -30, 20, 20, 20);
rect(-30, -30, 20, 20, 20);
// Outside
ellipse(0, 0, 50, 50);
// Under
fill(255, 0, 0);
ellipse(0, 0, 30, 30);
// Bone
fill(255, 255, 255);
ellipse(0, 0, 10, 10);
popMatrix();
};
deadBody(50, 300, 20, 20, 216);
deadBody(350, 300, 20, 237, 52);
bean(200, 200, 1, 255, 0 , 0);
bean(200, 200, -1, 100, 200, 100);
/**Hockey**/

pushMatrix();
translate(291, 203);
// The Strap
stroke(0, 0, 0);
fill(71, 71, 71);
strokeWeight(4);
rect(0, 10, 25, 10, 20);
// Face
fill(212, 212, 212);
rect(10, 0, 30, 50, 20);
// Eyes
stroke(176, 0, 0);
fill(255, 0, 0);
rect(15, 20, 10, 5, 20);
rect(30, 20, 10, 5, 20);
// Mask Holes
stroke(0, 0, 0);
ellipse(30, 40, 1, 1);
ellipse(25, 40, 1, 1);
ellipse(30, 35, 1, 1);
ellipse(25, 35, 1, 1);
// Weird Things On Top
fill(186, 186, 186);
noStroke();
ellipse(20, 10, 5, 5);
ellipse(30, 10, 5, 5);
popMatrix();
// Text
fill(255, 0, 0);
textSize(50);
text("𝕊𝕌𝕊 𝔹ℝ𝕆𝕊", 20, 115);