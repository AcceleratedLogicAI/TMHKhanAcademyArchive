{// The Variables
var btn1x = 0;
var btn1y = 0;
var btn1w = 0;
var btn1h = 0;
var bulletX = 100;
var bulletY = 10;
var rise = 0;
var run = 0;
var thing = 1;
// The Draw Function
draw = function() {
// The Background
background(86, 191, 186);
// The Gun
pushMatrix();
translate(width/2, height/2);
var a = atan2(mouseY-height/2, mouseX-width/2);
fill(0, 44, 64);
translate(0, 0);
rotate(a);
fill(145, 5, 5);
rect(0, 0, 100, 1);
popMatrix();
ellipse(bulletX, bulletY, 10, 10);
if (a >= -90 && a <= -87.1875 && mouseIsPressed){
    bulletX = 310;
    bulletY = 200;
    rise = -4;
    run = 0.25;
}

if (a >= -90 && a <= -87.1875 && mouseIsPressed){
    bulletX = 310;
    bulletY = 200;
    rise = -4;
    run = 0.25;
}
if (a >= -87.1875 && a <= -84.375 && mouseIsPressed){
    bulletX = 315;
    bulletY = 205;
    rise = -4;
    run = 0.5;
}
if (a >= -84.375 && a <= -81.5625 && mouseIsPressed){
    
    bulletX = 320;
    bulletY = 210;
    rise = -4;
    run = 0.75;
} 


bulletX = bulletX + run;
bulletY = bulletY + rise;
text(a, 20, 20);
text(mouseX + "," + mouseY, 20, 50);
};
}