/**
 * Subscribe?
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// The Variables
var rot = 0;
var not = 69;
// The Draw Function
draw = function() {

// The Background
background(0, 0, 0);
for (var i = 0; i <= 400; i += 50){
    fill(255, 255, 255);
    ellipse(i, 1, 1, 1);
for (var x = 0; x <= 400; x += 50){
ellipse(i, x, 1, 1);
}
}
pushMatrix();
translate(not, 139);
rotate(rot);
// The Head
fill(0, 136, 255);
noStroke();
ellipse(0, 0, 50, 50);
rect(-25, 0, 50, 50);
// Legs
rect(-25, 30, 20, 45, 20);
rect(5, 30, 20, 45, 20);
// Visor
fill(0, 217, 255);
rect(-20, 0, 40, 15, 20);
textSize(15);
fill(255, 255, 255);
text("I'm the impostor", 20, 20);
popMatrix();
rot++;
not++;
// The Text
textSize(20);

text("When you have to go to school...", 20, 20);
    
};