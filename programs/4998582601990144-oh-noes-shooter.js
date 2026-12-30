// Variables
var b = -1;
var scene = 1;
// Draw Function
draw = function() {
if (scene === 1){
// The Background
background(0, 255, 255);
// Oh-Noes
image(getImage("creatures/OhNoes-Happy"), 130, 150);
filter(BLUR, b);
// The Sniper View
strokeWeight(300);
noFill();
stroke(0, 0, 0);
ellipse(189, 198, 470, 470);
// The Little Thing
strokeWeight(3);
stroke(255, 0, 0);
ellipse(190, 190, 20, 20);
line(190, 170, 190, 160);
line(190, 210, 190, 220);
keyPressed = function(){
b = b + 1;
};}
if (b >= 30){
  // Background
background(255, 0, 0);
// Text
fill(255, 255, 255);
textSize(20);
text("Why did you do that?\nOh-noes is a valuable member of Khan\nAcademy. Without him, \n most programs wouldn't exist!", 20, 20);
}
};
