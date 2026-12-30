// Variables
var time = "day";
var nightColor = color(255, 0, 0);
var nightFade = 0;
draw = function() {
    nightFade = nightFade - 1;
    nightColor = nightColor - 1;
    if (nightFade <= -100){
    time = "night";
    } 
    // Background
    if (time === "day"){
        nightColor = color(0, 204, 255);
    }
    else {  nightColor = color(0, 0, 0);}
// Background
background(nightColor);
// test rect
fill(255 + nightFade, 0 + nightFade, 0 + nightFade);
rect(20, 20, 20, 20);
};