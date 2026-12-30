/**Subscribe
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// The Red Background
fill(255, 0, 0);
noStroke();
ellipse(200, 200, 300, 300);
// The Middle circle
fill(255, 255, 255);
ellipse(200, 200, 100, 100);
// The Outer Circle
noFill();
strokeWeight(20);
stroke(255, 255, 255);
ellipse(200, 200, 200, 200);
// The Center Blue
fill(0, 43, 255);
noStroke();
ellipse(200, 200, 100, 100);
// The Star
fill(255, 255, 255);
beginShape();
vertex(200, 160);
vertex(210, 180);
vertex(240, 180);
vertex(210, 200);
vertex(225, 230);
vertex(200, 210);
vertex(170, 230);
vertex(190, 200);
vertex(160, 180);
vertex(190, 180);
endShape(CLOSE);
