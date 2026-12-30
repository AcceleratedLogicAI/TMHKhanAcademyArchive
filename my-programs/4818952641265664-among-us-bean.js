// The Variables
var r = 0;
var g = 0;
var b = 0;
var x = 0;
var y = 0;
var ro = 0;
var bean = function(r, g, b, x, y, ro){
pushMatrix();
translate(x, y);
rotate(ro);
// Shadowing
noStroke();
fill(140, 140, 140);
ellipse(163, 164, 50, 30);
// The Backpack
stroke(0, 0, 0);
strokeWeight(2);
fill(r, g, b);
rect(170, 116, 20, 40, 50);
// The Legs
rect(143, 137, 15, 33, 100);
rect(166, 137, 15, 30, 100);
// The Body
rect(143, 110, 38, 45, 224);
// The Legs 2
noStroke();
fill(r, g, b);
rect(145, 137, 13, 33, 100);
rect(166, 137, 13, 30, 100);
// The Light part
fill(r + 40, g + 40, b + 40);
rect(147, 113, 30, 36, 30);
// Glass
fill(0, 255, 255);
bezier(148, 130, 142, 114, 174, 114, 172, 126);
fill(255, 255, 255);
rect(154, 119, 8, 4, 20);
popMatrix();
};


bean(20, 20, 20, 20, 20);
// The Use button
fill(255, 0, 0);
strokeWeight(3);
triangle(350, 350, 380, 350, 365, 385);
fill(255, 255, 255);
triangle(350, 350, 380, 350, 365, 375);
