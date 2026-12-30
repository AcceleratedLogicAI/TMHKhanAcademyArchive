
var kitchen = function(x, y, s){
    pushMatrix();
    translate(x, y);
    scale(s);
// The Functions
var stove = function(cx, cy, s){
// The Tabletop
pushMatrix();
scale(s);
stroke(0, 0, 0);
strokeWeight(5);
fill(255, 255, 255);
rect(cx + 294, cy + 225, 150, 150, 20);
// The Plates
ellipse(cx + 405, cy + 340, 60, 60);
ellipse(cx + 405, cy + 340, 40, 40);
ellipse(cx + 331, cy + 340, 60, 60);
ellipse(cx + 331, cy + 340, 40, 40);
ellipse(cx + 331, cy + 266, 60, 60);
ellipse(cx + 331, cy + 266, 40, 40);
ellipse(cx + 405, cy + 266, 60, 60);
ellipse(cx + 405, cy + 266, 40, 40);
popMatrix();

};
// The Stoves
stove(180, 397, 0.7);
stove(149, 91, 0.7);  
// The Table
fill(117, 117, 117);
rect(156, 220, 150, 100, 20);
// The Sink
rect(177, 441, 150, 100, 20);
fill(0, 225, 255);
noStroke();
stroke(0, 0, 0);
strokeWeight(3);
rect(257, 455, 60, 80, 20);
rect(185, 455, 60, 80, 20);
// The Knife
pushMatrix();
translate(177, 178);
fill(82, 75, 82);
rect(20, 105, 10, 20);
fill(161, 161, 161);
triangle(12, 104, 33, 104, 28, 60);
popMatrix();
popMatrix();
};
kitchen(0, 0, 0.5);

