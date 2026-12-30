// Vars
var lightF = 1;
var backgroundR = 0;
var backgroundG = 0;
var backgroundB = 0;
frameRate(1000000000000);
// Draw Function
draw = function() {
    for (var ontitaboom = 0; ontitaboom >= -1; ontitaboom++){
    // Background
    background(backgroundR, backgroundG, backgroundB);
    // White and black
    if (lightF === 2){
        backgroundB = 255;
        backgroundG = 255;
        backgroundR = 255;
    }
      if (lightF === 1){
        backgroundB = 0;
        backgroundG = 0;
        backgroundR = 0;
    }
    // Light F
    lightF++;
    // Back and Forth
    if (lightF >= 2){
        lightF = 1;
    }
    lightF++;}
};