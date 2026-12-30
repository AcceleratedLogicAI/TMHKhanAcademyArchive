// The Variables
var xPos = 200;
var yPos = 200;
var xWid = 10;
var yWid = 10;
var words = ["HELP!                                                                                                         ", "Hull breached!", "SOS", "We're going down!"];
var rando = random(0, 2000);
var r = 70;
// The Draw function
draw = function() {
// The Background
background(0, 0, 0);
// The Ellipse
fill(r, r, r);
ellipse(xPos, yPos, xWid, yWid);
// The Movement
xPos = xPos + random(-10, 10);
yPos = yPos + random(-10, 10);
// The Size
xWid = xWid + random(-1, 2);
yWid = yWid + random(-1, 2);
// The Color
r++;
fill(255, 0, 0);
text(words, rando, 20);

};


