// Variables
var x = 0;
var p = 1;
draw = function() {
// The Background
background(255, 0, 0);
// The Head
noFill();
strokeWeight(3);
ellipse(280, 290, 70, 70);
// The Body
line(280, 325, 280, 380);
// Right Leg 1
line(280, 380, 300, 400);
// Right Leg 2
line(295, 450, 300, 400);
// Left Leg 1
line(280, 380, 260, 400);
// Left Leg 2
line(265, 450, 260, 400);
// Right Hand
line(280, 325, x + 300, 370);
// Left Hand
line(280, 325, x + 260, 370);
// Right Eye
point(300, 280);
// Left Eye
point(270, 280);
// Mouth
arc(280, 300, 20, 10, 14, 191);
if (x <= 50){
x = x + p;}
else {
    p = -20;
}
if (x <= 50){
x = x + p;}
else {
x = 0;
}
};