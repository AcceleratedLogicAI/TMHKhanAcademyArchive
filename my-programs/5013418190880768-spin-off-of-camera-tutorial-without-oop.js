/** Subscribe?
 * https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712 **/
// The Variables
var camX = 0;
var camY = 0;
var scene = 2;
var zomX = 0;
var zomY = -10;
var charHealth = 3;
// Draw Function
draw = function() {
    if (scene === 2){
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
// zombie
ellipse(zomX, zomY, 20, 20);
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
if (camY >= 900){
    camY = 900;
}
if (camY <= 0){
    camY = 0;
}
// Zombie AI
if (zomX >= camX){
    zomX = zomX - 1;}
if (zomX <= camX){
    zomX = zomX + 1;
}
if (zomX >= camY){
    
    zomY = zomY - 1;}
if (zomY <= camY){

    zomY = zomY + 1;
}
// Zombie wall Collisions
if (zomX <= 0){
    zomX = 0;
}
if (zomX >= 600){
    zomX = 600;
}
if (zomY >= 600){
    zomY = 600;
}
if (zomY <= 0){
    zomY = 0;
}
if (camY <= 0){
    camY = 0;
}
// Character Zombie Collison
if (zomX >= camX - 20 && zomX <= camX + 20 && zomY <= camY + 20 && zomY >= camY - 20 && scene === 2){
    charHealth = charHealth - 1;
}
}
};
