// The Variables
var btn1x = 0;
var btn1y = 0;
var btn1w = 0;
var btn1h = 0;
var rot = 0;
// The Draw Function
draw = function() {
// The Background
background(86, 191, 186);
// The Gun
pushMatrix();
translate(width/2, height/2);
var a = atan2(mouseY-height/2, mouseX-width/2);
fill(0, 44, 64);
translate(0, 0);
rotate(a);
fill(145, 5, 5);
rect(-12, -5, width/5, 10);
fill(110, 110, 110);
triangle(88, 47, 69, -5, 105, -5);
triangle(88, -47, 69, -5, 105, -5);
popMatrix();
// The Bow
noFill();
stroke(163, 3, 3);
strokeWeight(3);
pushMatrix();
translate(20, 20);
arc(0, 210, 100, 100, -90, 90);
stroke(0, 0, 0);
arc(0, 210, 30, 100, 90, 265);
// The Arrow
line(5, 200, 77, 200);
line(20, 200, 10, 190);
line(20, 200, 10, 211);
fill(143, 143, 143);
noStroke();
triangle(90, 200, 70, 185, 70, 215);
popMatrix();
if (a === (20, 20)){
    fill(0, 0, 0);
    textSize(20);
    text(20, 20, 20);
}
};
