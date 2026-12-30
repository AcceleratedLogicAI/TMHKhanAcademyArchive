// The Variables
var camX = 219;
var camY = 63;
// Draw Function
draw = function() {
// Background
background(0, 255, 9);
// The Things
pushMatrix();
translate(camX, camY);
textSize(50);
fill(0, 0, 0);
text("Hello and welcome to my camera tutorial. First, make 2 variables, camX, and camY. Next, call the draw function Then, make a circle in the center of the screen. Finally, code this pushMatrix(); translate(camX, camY);// insert things here popMatrix();", 20, 20);
// The Base
pushMatrix();
translate(658, 1552);
fill(158, 158, 158);
strokeWeight(5);
rect(20, 20, 200, 200);
rect(220, 20, 30, 50);
noStroke();
rect(215, 22.5, 10, 45);
// Top Lines
stroke(138, 138, 138);
line(215, 140, 25, 140);
line(40, 215, 40, 25);
line(90, 215, 90, 25);
line(140, 215, 140, 25);
line(190, 215, 190, 25);
line(220, 65, 220, 25);
line(235, 65, 235, 25);
line(220, 45, 245, 45);
popMatrix();
popMatrix();
// Player Function
var player = function(x, y, s){
    pushMatrix();
    translate(x, y);
strokeWeight(5);
stroke(0, 0, 0);
fill(246, 255, 122);
ellipse(0, 0, 40, 40);
popMatrix();
};
player(300, 300);
// Keycodes
    if (keyIsPressed && keyCode === UP){

        camY = camY + 5;
    }
    if (keyIsPressed && keyCode === DOWN){

        camY = camY - 5;
    }
    if (keyIsPressed && keyCode === LEFT){

        camX = camX + 5;
    }
    if (keyIsPressed && keyCode === RIGHT){

        camX = camX - 5;
    }

};
