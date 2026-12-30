// The Variables
var buX = 0;
var elliX = 0;
var elliM = 20;
// The Functions
var bumblebee = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);

// Seats
fill(0, 0, 0);
rect(150, 257, 24, 10, 20);
rect(150, 233, 10, 28, 10);
rect(240, 257, 24, 10, 20);
rect(240, 233, 10, 28, 10);
// The Front
fill(209, 209, 4);
noStroke();
quad(426, 299, 426, 271, 317, 255, 317, 299);
// The Windshield
quad(320, 290, 289, 284, 289, 228, 314, 226);
// The Seats
rect(114, 263, 180, 20);
// The Wheels
fill(181, 181, 181);
rect(117, 282, 200, 20);
fill(0, 0, 0);
ellipse(299, 302, 30, 30);
ellipse(162, 302, 30, 30);
// The Wheel Things
fill(209, 209, 4);
rect(117, 277, 29, 25);
rect(180, 277, 100, 25);
popMatrix();
};
// The Draw Function
draw = function() {
// The Background
background(140, 232, 255);
// The Ground
// Bumblebee Animation
bumblebee(buX, 359, 0.5);
buX = buX + 5;
// The Loop
for (var elliX = -100;elliX <= buX;elliX+=50){
fill(140, 140, 140);
ellipse(elliX, 503, elliM, elliM);
}
elliM = elliM + 0.1;
};
