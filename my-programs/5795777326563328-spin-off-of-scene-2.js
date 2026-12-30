// Variables
var cX = 10;
var cY = 300;
var scopeY = 0;
var hash = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);
stroke(0, 0, 0);
line(10, 0, 10, 23);
line(20, 0, 19, 28);
line(1, 15, 25, 15);
line(5, 8, 30, 5);
popMatrix();
noStroke();
};
// Draw Function
draw = function() {
// Background
background(140, 232, 255);
// Ground
fill(125, 125, 125);
noStroke();
rect(0, height/2, width, height/2);
// Smoke
fill(156, 156, 156, cY);
strokeWeight(2);
ellipse(width/2, height/2, cX, cX);
cX++;
cY = cY - 0.6;
// The Chest
noStroke();
fill(255, 255, 0);
rect(61, 132, 120, 157);
// Legs
rect(61, 288, 40, 90);
rect(140.5, 288, 40, 90);
// Things on legs
stroke(0, 0, 0);
arc(81, 379, 40, 28, -180, 0);
arc(161, 379, 40, 28, -180, 0);
// The Grill
stroke(0, 0, 0);
fill(166, 166, 166);
beginShape();
// The Right Side Top
vertex(175, 150);
// The Right Side Bottom 
vertex(175, 170);
// The Right Middle Bottom
vertex(165, 180);
// The Left Middle Bottom
vertex(80, 180);
// The Left Side Bottom
vertex(70, 170);
// The Left Side Top
vertex(70, 150);
// The Left Middle Top
vertex(80, 140);
vertex(165, 140);
endShape(CLOSE);
line(170, 150, 80, 150);
line(170, 160, 80, 160);
line(170, 170, 80, 170);
// The Head
// The Antennae
pushMatrix();
fill(255, 255, 0);
stroke(0, 0, 0);
rotate(20);
translate(105, 20);
rect(0, 0, 20, 20);
rotate(-35);
translate(37, 16);
rect(0, 0, 20, 20);
popMatrix();
// The Head
pushMatrix();
noStroke();
fill(255, 255, 0);
ellipse(121, 93, 68, -115);
popMatrix();
// The Eyes
pushMatrix();
fill(0, 0, 0);
rotate(20);
ellipse(163, 39, 20, 30);
rotate(-40);
ellipse(65, 123, 20, 30);
popMatrix();
// Hands
fill(255, 255, 0);
noStroke();
quad(61, 133, 61, 171, -18, 213, 11, 173);
noStroke();
quad(181, 133, 181, 171, 259, 190, 257, 178);
// The Hashes
hash(72, 346, 0.45);
hash(128, 109, 0.7);
hash(210, 162, 0.6);
hash(91, 268, 0.3);
// Scratch
fill(0, 0, 0);
beginShape();
vertex(78, 163);
vertex(85, 167);
vertex(121, 164);
vertex(101, 164);
vertex(154, 169);
vertex(148, 164);
vertex(86, 154);
endShape();
// Holes
stroke(0, 0, 0);
strokeWeight(4);
point(172, 215);
point(84, 145);
point(57, 168);
// Jagged
fill(140, 232, 255);
noStroke( );
triangle(57, 223, 65, 211, 50, 197);
triangle(181, 268, 169, 264, 181, 257);
// The Sniper View
pushMatrix();
translate(-66, scopeY);
strokeWeight(width + 80);
noFill();
stroke(0, 0, 0);
ellipse(189, 198, 870, 870);
// The Little Thing
strokeWeight(3);
stroke(255, 0, 0);
ellipse(190, 190, 20, 20);
line(190, 170, 190, 160);
line(190, 210, 190, 220);
scopeY--;
if (scopeY <= -91){
scopeY++;
}
popMatrix();
};
