draw = function() {
// One Eyed
var oneEyed = function(x, y){
pushMatrix();
translate(x, y);
noStroke();
// Body
fill(238, 255, 0);
rect(20, 20, 40, 70, 20);
// Hands
rect(55, 50, 20, 10, 20);
rect(5, 50, 20, 10, 20);
fill(0, 0, 0);
rect(70, 50, 5, 10, 20);
rect(5, 50, 5, 10, 20);
// Goggles
fill(255, 255, 255);
strokeWeight(4);
stroke(130, 130, 130);
ellipse(40, 40, 20, 20);
noStroke();
fill(0, 0, 0);
ellipse(40, 40, 5, 5);
// Feet
fill(0, 230, 255);
rect(20, 80, 15, 20, 20);
rect(45, 80, 15, 20, 20);
// Suspenders
rect(20, 70, 40, 20);
stroke(0, 225, 255);
strokeWeight(6);
line(30, 70, 25, 45);
line(50, 70, 55, 45);
popMatrix();

};
// Two-Eyed
var twoEyed = function(x, y){
pushMatrix();
translate(x, y);
noStroke();
// Body
fill(238, 255, 0);
rect(20, 20, 40, 70, 20);
// Hands
rect(55, 50, 20, 10, 20);
rect(5, 50, 20, 10, 20);
fill(0, 0, 0);
rect(70, 50, 5, 10, 20);
rect(5, 50, 5, 10, 20);
// Goggles
fill(255, 255, 255);
strokeWeight(4);
stroke(130, 130, 130);
ellipse(30, 40, 15, 15);
ellipse(50, 40, 15, 15);
noStroke();
fill(0, 0, 0);
ellipse(30, 40, 5, 5);
ellipse(50, 40, 5, 5);
// Feet
fill(0, 225, 255);
rect(20, 80, 15, 20, 20);
rect(45, 80, 15, 20, 20);
// Suspenders
rect(20, 70, 40, 20);
stroke(0, 225, 255);
strokeWeight(6);
line(30, 70, 25, 55);
line(50, 70, 55, 55);
popMatrix();
};
// The First Scene

// Background
background(97, 218, 255);
noStroke();
// Ground
fill(10, 199, 0);
rect(0, height/2, width, height/2);
// Minions
twoEyed(20, 181);
oneEyed(137, 181);
// LInes

};
