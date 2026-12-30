// Variables and Setup
var planeX = 0;
var bomb1Y = 0;
var bomb2Y = 0;
var scene = 1;
noStroke();
// Draw Function
draw = function() {
    if (scene === 1){
// Background
background(148, 255, 253);
// Cloud
fill(255, 255, 255);
ellipse(200, 300, 375, 50);
/*Plane*/
pushMatrix();
translate(planeX, 0);
// Body
fill(0, 0, 0);
ellipse(100, 20, 60, 20);
// Wings
triangle(100, 10, 100, 30, 20, 20);
// Glass
fill(0, 255, 251);
quad(120, 17.5, 100, 15, 100, 22.5, 120, 25);
popMatrix();
// planeX++;
}
};
