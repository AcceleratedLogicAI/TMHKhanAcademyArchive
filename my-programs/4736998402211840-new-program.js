/** Variables **/
// Setup
frameRate(100);
// Time
var time = 0;
var speed = 1;
var maxTime = 10000;
// Video
var scene = 1;
// Logo
var fade = 0;
var turn = 468;
/** Draw Function **/
draw = function() {
    // Time Setup
    time = time + speed;
    // Keeps Scenes Going
    if (time >= 0 && time <= 300){
        scene = 1;
    }
    if (time >= 300 && time <= 600){
        scene = 2;
    }
    // Scenes
    if (scene === 1){
    //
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
    fade = fade + 3;
}


    //
    }
    if (scene === 2){
        background(0, 0, 0);
    }
    // Line with Time
    strokeWeight(5);
    stroke(255, 255, 255);
    for (var i = 0; i <= 600; i = i + width/time){
        point(i, 500);
    }
    fill(255, 255, 255);
    textSize(20);
    text(time + "/" + maxTime, 20, 520);
    
};