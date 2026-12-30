// The Variable
var livM = 10;
draw = function() {
// The Background
background(0, 255, 242);
// The Table
noStroke();
fill(133, 133, 133);
rect(150, 400, 300, 200);
// The Roller
fill(255, 255, 255);
rect(0, 539, width, 30);
// The Live
fill(255, 0, 0);
rect(15, 20, 80, 50);
textSize(23);
fill(255, 255, 255);
text("LIVE", 20, 51);
ellipse(83, 42, livM, livM);
// Makes The Live Circle Get Big

if (livM >= 20){
livM = livM - 10;
} 

};
