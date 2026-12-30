/** Subscribe?
 * https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712 **/
// The Variables
var camX = 0;
var camY = 0;
var col1X = 42;
var col1Y = 30;
var col1W = 200;
var col1H = 200;
// Draw Function
draw = function() {
// Background
background(0, 255, 9);
// The Things
pushMatrix();
translate(camX, camY);
fill(133, 133, 133);
rect(-320, -310, -40, 660); 
rect(-320, -310, 640, -80); 
rect(-315, 315, 635, 40); 
rect(320, 315, 80, -630); 
// Collision
rect(col1X, col1Y, col1W, col1H);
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
    // Character Wall Collisons
if (camX <= 0){
    camX = 0;
}
if (camX >= 600){
    camX = 600;
}
if (camY >= 600){
    camY = 600;
}
if (camY <= 0){
    camY = 0;
}
// Character Collisions
// Right X collision
if (camX === col1X && camY <= col1Y + col1H && camY >= col1Y){
    camX = col1X;
}

};
