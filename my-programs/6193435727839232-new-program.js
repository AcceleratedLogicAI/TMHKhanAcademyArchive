var drawKillBill = function(x, y, s) {
pushMatrix();
translate(x, y);
scale(s);
// The Big Top Part
noFill();
strokeWeight(5);
stroke(0, 0, 0);
beginShape();
vertex(136, 30);
vertex(434, 30);
vertex(434, 51);
vertex(384, 63);
vertex(120, 61);
endShape(CLOSE);
// The Trigger
ellipse(143, 94, 20, 20);
ellipse(143, 130, 10, 10);
rect(121, 72, 41, 94);
line(198, 86, 208, 101);
rect(172, 72, 91, 56);
rect(183, 85, 63, 28, 20);
// The Ammo Storage
quad(340, 72, 306, 72, 322, 141, 356, 141);
// The Line

line(131, 43, 431, 43);
popMatrix();
};
drawKillBill(20, 506, 0.3);
drawKillBill(20, 506, 4.8);
// The Stickman
