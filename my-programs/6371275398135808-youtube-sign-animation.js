// The Variable
var x = 25;
draw = function() {
// Background
background(107, 107, 107);
// The Text
fill(0, 0, 0);
textSize(40);
text("YouTube", x, 150);
// The Rect
fill(255, 0, 0);
noStroke();
rect(20, 110, 70, 60, 100);
// The Triangle
fill(255, 255, 255);
pushMatrix();
translate(5, 0);
triangle(40, 150, 40, 125, 65, 137.5);
popMatrix();
x++;
if (x >= 100){
x--;
}
};
