// The Variables and Setup
var fade = 0;
var turn = 468;
// The Draw Function
draw = function() {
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
    fade = fade + 5;
}
};
