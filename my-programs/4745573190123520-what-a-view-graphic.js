// https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
// The Background
background(121, 189, 125);
// Mountains
noStroke();
fill(210, 214, 180);
triangle(320, 353, 2, 353, 158, 20);
fill(224, 235, 164);
triangle(291, 36, 119, 362, 401, 359);
// The Rocks
fill(179, 138, 14);
rect(0, 350, width, 50);
triangle(20, 229, 239, 359, 20, 368);
// Sign
fill(170, 170, 170);
rect(200, 260, 20, 90);
rect(160, 200, 100, 100);
// The Warning Sign
fill(204, 255, 0);
pushMatrix();
translate(183, 211);
scale(1.4);
triangle(20, 12, 37, 40, 3, 40);
fill(0, 0, 0);
textSize(20);

popMatrix();
text("!", 209, 256);