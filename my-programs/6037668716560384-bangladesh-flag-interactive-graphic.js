draw = function() {
// The Variable
var a = atan2(mouseY-height/2, mouseX-width/2);
// The 
pushMatrix();
translate(width/2, height/2);
noStroke();
fill(255, 0, 0);
translate(3, -3);
rotate(a);
rect(-12, -5, width/6, 10);
fill(0, 102, 36);
rect(89, 6.5, 300, -10);
popMatrix();
// The Secret Rectangles
fill(255, 255, 255);
rect(0, 0, width/10, height);
rect(0, 0, width, height/6);
rect(540, 0, width/10, height);
rect(0, 500, width, height/6);
};
