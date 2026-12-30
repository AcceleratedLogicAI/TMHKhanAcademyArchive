// Vars and Setup
var fade = 0;
var turn = 468;
frameRate(100);
var footY = 0;
var footYPlus = 1;
var time = 1000;
var fade1 = -100;
// Draw =...
draw = function() {
    // Time is ticking
    time++;
    if (time >= 0 && time <= 300){
        background(0, 0, 0);
noFill();
strokeWeight(5);
stroke(255, 0, 0);
arc(300, 300, width, height/5, turn, 223);
turn = turn - 3;
// The Text
fill(0, 204, 255, fade);
textSize(height/20);
text("The Multiverse Hero", width/2 - height/5, height/2);
fill(0, 204, 255, fade - 300);
textSize(height/25);
text("Presents", width/2 - 50, height/2 + 100);
if (turn >= 100){
    fade = fade + 4;
}
    }
    if (time >= 300 && time <= 1000){
        background(135, 122, 255);
        // Floor 
        noStroke();
        fill(255, 0, 119);
        rect(0, 300, 600, 300);
        // Leg
        stroke(0, 0, 0);
        strokeWeight(50);
        line(472, -20, 244, 424);
        line(132, 416 + footY, 244, 424);
        footY = footY + 1;
        if (footY >= 30){
            footY = footY - 20;
        }
        // Title
        fill(255, 255, 255, fade1);
        textFont(createFont("Google Sans"));
        textSize(100);
        text("Rick Roll", 20, 243);
        fade1++;
    }
    if (time >= 1000 && time <= 140000000){
        // Background
        background(135, 122, 255);
        // Floor
        noStroke();
        fill(255, 0, 119);
        rect(0, 300, 600, 300);
        // strokeWeight
        strokeWeight(5);
        stroke(255, 0, 0);
    }
};
