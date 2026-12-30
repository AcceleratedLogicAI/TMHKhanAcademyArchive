draw = function() {
// The Variables and Setup
angleMode = "degrees";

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
