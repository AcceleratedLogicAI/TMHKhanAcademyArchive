// The Background
background(140, 232, 255);
var ratchet = function(x, y, r){
pushMatrix();
translate(x, y);
rotate(r);
// The Body
fill(255, 255, 255);
noStroke();
rect(0, 0, 150, 70, 20);
// Wheels
fill(0, 0, 0);
ellipse(20, 70, 30, 30);
ellipse(130, 70, 30, 30);
// Medical Sign
fill(255, 0, 0);
rect(60, 20, 10, 30);
rect(50, 30, 30, 10);
// The Windshield
fill(0, 238, 255);
rect(130, 10, 20, 40);
popMatrix();
};
ratchet(20, 514, 0);