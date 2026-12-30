// Variables
var x = 0;
var y = 0;
var z = 0;
var rect1S = 20;
var rect2S = 0;
// Draw Function
draw = function() {
    // Background
    background(255, 0, 0);
    // Rect 1
    pushMatrix();

    rect(200, 200, rect1S, 20);
    popMatrix();
    // Rect 2
    pushMatrix();
    scale(1, 1);
    
    rect(220, 200, rect2S, 20);
    popMatrix();
    rect1S = rect1S - 0.1;
    rect2S = rect2S - 0.1;
};