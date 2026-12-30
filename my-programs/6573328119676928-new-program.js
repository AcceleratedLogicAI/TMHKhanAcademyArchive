// Variables and Setup
var scene = 1;
var time = 0;
frameRate(100);
// Draw Function
draw = function() {
    // Time Function
    time++;
    // Scene 1
    if (scene === 1){
        // Background
background(196, 196, 196);
// Boxes
noFill();
stroke(0);
strokeWeight(2);
rect(20, height/2 - 100, width/3, height/3);
rect(20 + width/3, height/2 - 100, 360, height/3);
line(220, 375, 20, 375);
// E
pushMatrix();
translate(-40, 30);
rotate(-20);
fill(0);
rect(20, 250, 20, 100);
rect(40, 330, 60, 20);
rect(40, 290, 60, 20);
rect(40, 250, 60, 20);
popMatrix();
// Rating Text
textSize(20);
text("Everyone", 25, 395);
// Why it's rated 
text("Extreme sequences of guns \nand some mild violence", 250, 250);
// Fine Print
textSize(10);
text("(c) Khan Academy Rating Association", 20, 580);
    }
    // Scene 2
    if (scene === 2){
        // Background
background(196, 196, 196);
// Boxes
noFill();
stroke(0);
strokeWeight(2);
rect(20, height/2 - 100, width/3, height/3);
rect(20 + width/3, height/2 - 100, 360, height/3);
line(220, 375, 20, 375);
// E
pushMatrix();
translate(-40, 30);
rotate(-20);
fill(0);
rect(20, 250, 20, 100);
rect(40, 330, 60, 20);
rect(40, 290, 60, 20);
rect(40, 250, 60, 20);
popMatrix();
// Rating Text
textSize(20);
text("Everyone", 25, 395);
// Why it's rated 
text("Extreme sequences of guns \nand some mild violence", 250, 250);
// Fine Print
textSize(10);
text("(c) Khan Academy Rating Association", 20, 580);
    }
    };