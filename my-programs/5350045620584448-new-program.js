// The Variables
var cam = false;
var microphone = false;
var btn1y = 500;
var btn1x = 0;
var btn1W = 50;
var btn1H = 100;
var btn2y = 500;
var btn2x = 50;
var btn2W = 50;
var btn2H = 100;
draw = function() {
if (cam === false && microphone === false){
// Background
background(255, 255, 255);
// The Backboard
noStroke();
fill(0, 0, 0);
rect(0, 500, width, 100);
// Mute
noFill();
stroke(255, 255, 255);
strokeWeight(2);
line(btn1x + btn1W, 500, btn1x + btn1W, height);
rect(15, 520, 20, 30, 100);
arc(25, 545, 25, 25, 0, 180);
line(25, 557, 25, 566);
line(20, 567, 30, 567);
// Makes The Buttons Work
if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1W && mouseY <= btn1y + btn1H && mouseY >= btn1y && microphone === false){
microphone = true;
// Line
strokeWeight(2);
stroke(0, 0, 0);
line(15, 558, 42, 520);
strokeWeight(1);
stroke(255, 0, 0);
line(15, 558, 42, 520);
}
if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1W && mouseY <= btn1y + btn1H && mouseY >= btn1y && microphone === true){
microphone = false;
// Mute
noFill();
stroke(255, 255, 255);
strokeWeight(2);
line(btn1x + btn1W, 500, btn1x + btn1W, height);
rect(15, 520, 20, 30, 100);
arc(25, 545, 25, 25, 0, 180);
line(25, 557, 25, 566);
line(20, 567, 30, 567);
}
if (mouseX >= btn1x && mouseX <= btn1x + btn1W && mouseY <= btn1y + btn1H && mouseY >= btn1y){
cursor("pointer");
} else{
    cursor();
}
// Makes The Buttons Work
if (mouseIsPressed && mouseX >= btn2x && mouseX <= btn2x + btn2W && mouseY <= btn2y + btn2H && mouseY >= btn2y){
cursor("pointer");
}
if (mouseX >= btn2x && mouseX <= btn2x + btn2W && mouseY <= btn2y + btn2H && mouseY >= btn2y){
cursor("pointer");
} else{
    cursor();
}
}


};
