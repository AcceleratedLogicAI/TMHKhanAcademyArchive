// The Variables
var btn1y = 198;
var btn1x = 155;
var num = 1;
draw = function() {
// The Background
background(255, 0, 0);
// The Play Button Object
fill(23, 89, 255);
noStroke();
rect(btn1x, btn1y, 200, 100);
textSize(30);
fill(0, 0, 0);
text("Vote Up • " + num, btn1x + 1, btn1y + 50);
// The Text
textSize(60);
text("If This Could Be Real\n\n\n\n\n\n            Votes", 20, 108);
// Makes The Buttons Work
if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + 200 && mouseY <= btn1y + 100 && mouseY >= btn1y){
    num = num + 1;
cursor("pointer");
}
if (mouseX >= btn1x && mouseX <= btn1x + 200 && mouseY <= btn1y + 100 && mouseY >= btn1y){
cursor("pointer");
} else{
    cursor();
}
};
