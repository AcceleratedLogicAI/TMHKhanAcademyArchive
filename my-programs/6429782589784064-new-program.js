// Variables
var cX = 0;
var cY = 0;
frameRate(60);
// The Draw Function
draw = function() {
    background(255, 0, 0);
    pushMatrix();
translate(cX, cY);
rect(111, 20, 20, 99);
popMatrix();
// The Keycodes
    // Keycodes
      // Keycodes
    if (keyIsPressed && keyCode === UP){
        background(0, 255, 38);
        cY = cY - 1;
    }
    if (keyIsPressed && keyCode === 65){
         background(0, 255, 38);
        cY = cY + 1;
    }
    if (keyIsPressed && keyCode === LEFT){
        background(0, 255, 38);
        cX = cX - 1;
    }
    if (keyIsPressed && keyCode === 68){
         background(0, 255, 38);
        cX = cX + 1;
    }

ellipse(20, 20, 20, 20);
};