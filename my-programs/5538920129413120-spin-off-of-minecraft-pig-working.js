// Oct 28/ 2021
// The Variables
var scene = "title";
// Background
background(255, 255, 255);
draw = function() {
var pig = function(x, y, pigColor){
    // The Non-button stuff

var pigHealth = 5;// Can someone tell me a pig's health?
// 1
var btn1y = 300;
var btn1x = 200;
var btn1w = 80;
var btn1h = 40;
// 2
var btn2x = 270;
var btn2y = 280;
var btn2w = 40;
var btn2h = 40;
// 3
var btn3x = 200;
var btn3y = 330;
var btn3w = 20;
var btn3h = 40;
// 4
var btn4x = 260;
var btn4y = 330;
var btn4w = 20;
var btn4h = 40;
    pushMatrix();
    translate(x, y);

if (mouseIsPressed && mouseButton === RIGHT && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y || mouseIsPressed && mouseX >= btn2x && mouseX <= btn2x + btn2w && mouseY <= btn2y + btn2h && mouseY >= btn2y || mouseIsPressed && mouseX >= btn3x && mouseX <= btn3x + btn3w && mouseY <= btn3y + btn3h && mouseY >= btn3y || mouseIsPressed && mouseX >= btn4x && mouseX <= btn4x + btn4w && mouseY <= btn4y + btn4h && mouseY >= btn4y){
pigColor = color(255, 0, 0);

}
// Left-Click
else if (mouseIsPressed && mouseButton === LEFT && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y || mouseIsPressed && mouseX >= btn2x && mouseX <= btn2x + btn2w && mouseY <= btn2y + btn2h && mouseY >= btn2y || mouseIsPressed && mouseX >= btn3x && mouseX <= btn3x + btn3w && mouseY <= btn3y + btn3h && mouseY >= btn3y || mouseIsPressed && mouseX >= btn4x && mouseX <= btn4x + btn4w && mouseY <= btn4y + btn4h && mouseY >= btn4y){
pigColor = color(255, 255, 255);

}

else {pigColor = color(255, 140, 150);}
// Body
noStroke();
fill(pigColor);
rect(btn1x, btn1y, btn1w, btn1h);
// Head
rect(btn2x, btn2y, btn2w, btn2h);
// Back leg
rect(btn3x, btn3y, btn3w, btn3h);
// Front Leg
rect(btn4x, btn4y, btn4w, btn4h);
// Eye
// White
fill(255, 255, 255);
rect(btn4x + 25, btn4y - 40, 10, 5);
// Black
fill(0, 0, 0);
rect(btn4x + 35, btn4y - 40, 5, 5);
text(pigHealth, 20, 20);
popMatrix();
};
pig(20, 20);
};
