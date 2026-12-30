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
image(getImage("creatures/OhNoes"), 0, 0);
popMatrix();
rot = rot + 3;
not++;
// The Text
textSize(20);

text("If only...", 20, 20);
    
};