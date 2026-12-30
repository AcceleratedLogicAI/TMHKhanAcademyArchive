// The Variables and Setup
frameRate(10);
var scene = 0;
var t = 0; 
// Draw Function
draw = function() {
// Background
background(255, 255, 255);
// Makes the timer tick
t++;
// 1
var stickman = function(hbx, hby, llx, lly, rrx, rry, rbx, rby, lbx, lby, rhx, rhy, lhx, lhy, rhbx, rhby, lhbx, lhby, bdx, bdy, ex, ey){
// Stickman Head
strokeWeight(3);
stroke(0, 0, 0);
ellipse(hbx, hby, 40, 40);
// Body
line(hbx, hby + 20, bdx, bdy);
// Right Leg
line(rrx, rry, rbx, rby);
line(rrx, rry, 220, 519);
// Left Leg
line(llx, lly, lbx, lby);
line(llx, lly, 240, 521);
// Right Hand
line(rhx, rhy, rhbx, rhby - 23);
line(rhx, rhy, 247, 457);
// Left Hand
line(lhx, lhy, rhbx, rhby);
line(lhx, lhy, 211, 457);
// The Eyes
point(ex, ey);};
stickman(20, 122, 20, 200, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20);
};