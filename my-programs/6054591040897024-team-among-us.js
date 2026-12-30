/**
Start Date 3/29/2021**/
// The Variables
var scene = "title";
var btn1y = 198;
var btn1x = 155;
var btn2x = 155;
var btn2y = 315;
var bat1x = -50;
var bat2x = 650;
var fade = 0;
var x = 0;
var vent = function(x, y){
// The Back
pushMatrix();
stroke(255, 0, 0);
strokeWeight(1);
translate(x, y);
fill(0, 0, 0);
quad(0, 0, 50, 0, 60, -20, 10, -20);
// Top
quad(0, -40, 50, -40, 60, -20, 10, -20);
// Little Guy
fill(255, 0, 0);
bezier(10, 0, 30, -30, 30, -30, 45, 0);
// Little Guy's Glasses
fill(0, 179, 255);
noStroke();
rect(20, -15, 15, 10, 20);
// Text
fill(255, 0, 0);
textSize(20);
text("VENT", 0, 10);
popMatrix();
};
// The Draw Function
draw = function() {
if (scene === "title"){
// The Title Screen
background(0, 0, 0);
// The Title
fill(255, 255, 255);
textSize(60);
textFont((createFont("Comic Sans")));
text("Team", bat1x, 111);
text("Among Us", bat2x, 165);
// Vent
vent(469, 510);
// Makes the Battlebots go right
bat1x = bat1x + 5;
if (bat1x >= 150){
    bat1x = 150;
}
// Makes the Sniper Sh t go left
bat2x = bat2x - 5;
if (bat2x <= 140){
    bat2x = 140;

}


// The Play Button Object
fill(153, 224, 255);
noStroke();
rect(btn1x, btn1y, 200, 100);
textSize(40);
fill(0, 0, 0);
text("About", 160, 260);
// The How Button object
fill(153, 224, 255);
rect(btn2x, btn2y, 201, 106);
fill(0, 0, 0);
text("Join Now!", 160, 382);

// Makes The Buttons Work
if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + 200 && mouseY <= btn1y + 100 && mouseY >= btn1y){
    // The Variables
var x = 0;
var y = 0;
var s = 0;
var btnX = 100;
var btnY = 100;
var btnWidth = 100;
var btnHeight = 100;
var stellyH = 5;
var scene = 1;
// Cursor Setup
cursor("crosshairs");

var btnX = 100;
var btnY = 100;


// The draw function
draw = function() {
if (scene === 1){
// Background
background(0, 0, 0);
// Text
fill(255, 255, 255);
text("Our goal is to create a version of\n Among Us that doesn't take long\n and is easy to play, and with \ndifferent modes. Restart and \nclick on the join button to help\n us with this goal.😀".substring(0, x), 20, 40);
// Text Thing
x = x + 0.3;
}

};


}
if (mouseIsPressed && mouseX >= btn2x && mouseX <= btn2x + 200 && mouseY <= btn2y + 100 && mouseY >= btn2y){
    background(255, 255, 255);
    fill(0, 0, 0);
    textSize(40);
    println("Joining is easy! Just fill out this form:\nHow long have you been programming?\nHave you ever played Among Us?\nWhat job do you want to do? Graphics, Gameplay, AI, Tester (Note:  You can do as many jobs as you like.\n How active are you?\n And that's it");
}}
};
