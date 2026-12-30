var drawMagMa = function(x, y, s) {
pushMatrix();
translate(x, y);
scale(s);
// The Top Part
fill(255, 0, 0);
strokeWeight(5);
beginShape();
vertex(164, 114);
vertex(346, 114);
vertex(375, 136);
vertex(375, 166);
vertex(346, 180);
vertex(164, 180);
endShape(CLOSE);
// The Back
quad(164, 180, 220, 180, 236, 272, 180, 272);
line(279, 179, 231, 240);
// The Trigger
line(241, 181, 251, 197);
// The Ammo Clip
popMatrix();
};
drawMagMa(0, 0, 1);