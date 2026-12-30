// Setup
frameRate(50);
// The Functions
var gus = function(r, g, b, x, y){
// The Body
noStroke();
fill(r, g, b);
rect(x + 116, y + 311, 38, 57, 20);
// The Feet
rect(x + 120, y + 359, 15, 30, 20);
rect(x + 137, y + 359, 15, 30, 20);
// The glass thing
fill(0, 255, 255);
rect(x + 127, y + 324, 20, 10);
};
var table = function(cx, cy){
// The Tabletop
stroke(0, 0, 0);
strokeWeight(5);
fill(255, 255, 255);
rect(cx + 294, cy + 225, 150, 150, 20);
// The Plates
ellipse(cx + 405, cy + 340, 60, 60);
ellipse(cx + 405, cy + 340, 40, 40);
ellipse(cx + 331, cy + 340, 60, 60);
ellipse(cx + 331, cy + 340, 40, 40);
// Big One
ellipse(cx + 366, cy + 272, 90, 90);
ellipse(cx + 366, cy + 272, 70, 70);
// Chicken
fill(255, 255, 255);
rect(cx + 367, cy + 263, 20, 10, 20);
fill(122, 23, 23);
ellipse(cx + 348, cy + 271, 50, 30);
noStroke();
};
var comp = function(x, y){
fill(92, 92, 92);
rect(x + 140, y + 20, 70, 90);
fill(19, 176, 10);
stroke(0, 0, 0);
strokeWeight(5);
rect(x + 150, y + 20, 50, 50, 20);
fill(209, 198, 198);
rect(x + 155, y + 76, 40, 15);
noStroke();

};
var scene1 = function(){
// The Background
background(153, 153, 153);
// The Computers
comp(-7, 303);
comp(69, 303);
comp(138, 303);
// The Beans
gus(20, 20, 20, 20, 20); 
gus(-2, 255, -13, 380, 20);
// The Ground
fill(77, 75, 75);
rect(0, 410, width, 200);
// The Base
rect(201, 317, 20, 100, 20);
// The Thing
rect(201, 313, 90, 20, 20);
// The Other Thing
pushMatrix();
translate(56, 5);
quad(182, 330, 182, 309, 217, 279, 217, 366);
popMatrix();
// The Text
fill(0, 0, 0);
textSize(40);
text("Green Bean: What is that?", 19, 475);
};
var scene2 = function(){
// The Background
background(153, 153, 153);
// The Computers
comp(-7, 303);
comp(69, 303);
comp(138, 303);
// The Beans
gus(20, 20, 20, 20, 20); 
gus(-2, 255, -13, 380, 20);
// The Ground
fill(77, 75, 75);
rect(0, 410, width, 200);
// The Base
rect(201, 317, 20, 100, 20);
// The Thing
rect(201, 313, 90, 20, 20);
// The Other Thing
pushMatrix();
translate(56, 5);
quad(182, 330, 182, 309, 217, 279, 217, 366);
popMatrix();
// The Text
fill(0, 0, 0);
textSize(40);
text("Black Bean: A lamp", 19, 475);};
var scene2 = function(){
// The Background
background(153, 153, 153);
// The Computers
comp(-7, 303);
comp(69, 303);
comp(138, 303);
// The Beans
gus(20, 20, 20, 20, 20); 
gus(-2, 255, -13, 380, 20);
// The Ground
fill(77, 75, 75);
rect(0, 410, width, 200);
// The Base
rect(201, 317, 20, 100, 20);
// The Thing
rect(201, 313, 90, 20, 20);
// The Other Thing
pushMatrix();
translate(56, 5);
quad(182, 330, 182, 309, 217, 279, 217, 366);
popMatrix();
// The Text
fill(0, 0, 0);
textSize(40);
text("Black Bean: A lamp", 19, 475);};
// The Variables
var scene = 0;
// The Draw Function
draw = function() {

};
