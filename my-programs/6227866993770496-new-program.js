/** Started on 7/15/2021 
Votes Log
7/15/2021 11: 26
3 votes
Check Out the real one:
https://www.khanacademy.org/computer-programming/rebuilt-among-us/6080630785785856
It's a work in progress, but It's almost finished!**/

// The Background
background(0, 0, 0);
// The Backpack
stroke(255, 255, 255);
fill(0, 0, 0);
strokeWeight(2);
rect(50, 100, 20, 40, 100);
// The Head
rect(10, 105, 50, 60);
ellipse(35, 105, 50, 50);
// The Legs
rect(10, 140, 20, 50, 20);
rect(40, 140, 20, 50, 20);
// The Head 2
noStroke();
fill(0, 0, 0);
rect(10, 105, 50, 60);
ellipse(35, 105, 50, 50);
// The Legs 2
rect(10, 140, 20, 50, 20);
rect(40, 140, 20, 50, 20);
// Visor
stroke(255, 255, 255);
strokeWeight(2);
rect(20, 100, 30, 20, 4);

// The M
line(70, 200, 90, 80);
line(110, 200, 90, 80);
line(110, 200, 130, 80);
line(150, 200, 130, 80);
// The O
arc(190, 140, 35, 120, 0, 360);
// The N
line(230, 200, 230, 80);
line(260, 200, 230, 80);
line(260, 200, 260, 80);
// The G
arc(290, 140, 30, 110, 0, 290);
line(305, 140, 315, 140);
// The U
arc(400, 100, 50, 200, 0, 180);
// The S
arc(450, 120, 20, 55, 90, 355);
arc(450, 175, 20, 55, -440, -180);
// The Background
background(0, 0, 0);
// The Backpack
stroke(255, 255, 255);
fill(0, 0, 0);
strokeWeight(2);
rect(50, 100, 20, 40, 100);
// The Head
rect(10, 105, 50, 60);
ellipse(35, 105, 50, 50);
// The Legs
rect(10, 140, 20, 50, 20);
rect(40, 140, 20, 50, 20);
// The Head 2
noStroke();
fill(0, 0, 0);
rect(10, 105, 50, 60);
ellipse(35, 105, 50, 50);
// The Legs 2
rect(10, 140, 20, 50, 20);
rect(40, 140, 20, 50, 20);
// Visor
stroke(255, 255, 255);
strokeWeight(2);
rect(20, 100, 30, 20, 4);

// The M
line(70, 200, 90, 80);
line(110, 200, 90, 80);
line(110, 200, 130, 80);
line(150, 200, 130, 80);
// The O
arc(190, 140, 35, 120, 0, 360);
// The N
line(230, 200, 230, 80);
line(260, 200, 230, 80);
line(260, 200, 260, 80);
// The G
arc(290, 140, 30, 110, 0, 290);
line(305, 140, 315, 140);
// The U
arc(400, 100, 50, 200, 0, 180);
// The S
arc(450, 120, 20, 55, 90, 355);
arc(450, 175, 20, 55, -440, -180);
var Bean = function(r, g, b, x, y, ro, left){
if (left === false){
pushMatrix();
translate(x, y);
rotate(ro);
// The Backpack
stroke(0, 0, 0);
strokeWeight(2);
fill(r, g, b);
rect(132, 116, 20, 40, 50);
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
rect(151, 113, 30, 36, 30);
// Glass
fill(0, 255, 255);
bezier(165, 130, 150, 106, 203, 120, 181, 129);
fill(255, 255, 255);
pushMatrix();
rotate(10);
rect(194, 86, 8, 4, 20);
popMatrix();

popMatrix();}
if (left === true){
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
}
stroke(0, 0, 0);
};
Bean();
// The Backpack
stroke(215, 40, 40);
strokeWeight(4);
fill(255, 0, 0);
rect(7, 210, 20, 40, 20);
// The Body
rect(20, 200, 40, 60, 100);
// Feet 
noStroke();
pushMatrix();
rotate(10);
rect(63, 243, 20, 30, 20);
rotate(-70);
rect(-206, 172, 20, 40, 20);
rotate(10);
rect(-205, 174, 20, 30, 20);
popMatrix();
// Visor
stroke(215, 40, 40);
fill(0, 238, 255);
stroke(0, 218, 235);
rect(33, 213, 20, 10, 20);
// The Line Things
stroke(215, 40, 40);
line(30, 260, 40, 250);
line(65, 260, 50, 250);
// The Back Person
pushMatrix();
rotate(-18);
translate(196, -85);
// The Circle
fill(0, 43, 255);
strokeWeight(2);
stroke(0, 0, 100);
ellipse(260, 242, 60, 60);
noStroke();
// The Rect
ellipse(260, 242, 60, 60);
rect(230, 250, 60, 80);
// The Hidden Rect
rect(230, 245, 60, 10);
// The Forward Lines
fill(0, 43, 255);
strokeWeight(2);
stroke(0, 0, 100);
line(275, 263, 265, 270);
line(249, 269, 240, 260);
line(277, 309, 264, 299);
line(248, 299, 240, 312);
// The Outline
line(277, 267, 277, 295);
line(237, 263, 240, 308);
line(251, 266, 262, 267);
// The Feet
rect(230, 320, 25, 50, 20);
rect(265, 320, 25, 50, 20);
noStroke();
// The Hidden Rect
rect(230, 318, 60, 15);
popMatrix();