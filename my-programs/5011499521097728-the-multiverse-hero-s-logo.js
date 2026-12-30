/**https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// The Variables
var swordX = 0;
draw = function() {
// Background
background(0, 217, 255);
pushMatrix();
scale(2, 2);
translate(-173, -188);
// The Hilt
fill(128, 0, 0);
noStroke();
rect(190, 190, 15, 30);
rect(170, 197.5, 20, 15);
// The Sword
fill(161, 161, 161);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
// The Text
textSize(10);
fill(0, 0, 0);
text("The Multiverse Hero", 207, 215);

// The Hilt
fill(128, 0, 0);
pushMatrix();
translate(swordX, 0);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
popMatrix();
swordX++;
popMatrix();
};