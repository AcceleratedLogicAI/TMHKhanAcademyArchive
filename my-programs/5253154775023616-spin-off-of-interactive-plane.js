draw = function() {
// The Variables and Setup
angleMode = "degrees";
// The Background
background(117, 82, 82);
// The Chassis
fill(0, 44, 64);
noStroke();
beginShape();
vertex(500, 512);
vertex(490, 490);
vertex(394, 420);
vertex(253, 395);
vertex(57, 293);
vertex(93, 400);
endShape();
// The Machine Gun
rect(295, 425, 20, 75, 20);
// The Cockpit
fill(0, 196, 255);
quad(253, 394, 252, 399, 392, 453, 394, 419);
// The Gun
pushMatrix();
translate(width/2, height/2);
var a = atan2(mouseY-height/2, mouseX-width/2);
fill(0, 44, 64);
translate(3, 188);
rotate(a);
rect(-12, -5, width/5, 10);

if (mouseIsPressed){
fill(255, 0, 0);
rect(89, 5, 200, -10);

}
popMatrix();
};
