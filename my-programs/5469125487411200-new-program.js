
// Draw function
draw = function() {
    // Vars
var rotx = mouseX;
var roty = mouseY;
var charX = 200;
var charY = 200;
pushMatrix();
    background(255, 255, 255);
    strokeWeight(4);
    line(charY, charY, rotx, roty);
    fill(255, 0, 0);
    popMatrix();
    text(mouseX + "," + mouseY, 20, 20);
    if (rotx >= charX + 50){
        var rotx = charX + 49;
    }

};
