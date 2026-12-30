// The Variables
var btn1y = 469;
var btn1x = 103;
var btn2x = 155;
var btn2y = 315;
var cardx = 0;
var cardy = 0;
draw = function() {
textFont(createFont("Copperplate Gothic Light"), 20);
// The Backgroud
background(0, 0, 0);
// Body
fill(176, 176, 176);
rect(114, 102, 300, 300);
// Text
fill(0, 0, 0);
rect(104, 108, 200,40);
fill(156, 156, 156);
rect(318, 126, 81, 265, 20);
fill(255, 255, 255);
text('Please swipe card', 114, 130);
// The Line
strokeWeight(10);
line(cardx + 504, cardy + 104, 363, 385);
noStroke();
// The Back
fill(189, 189, 189);
rect(cardx + 103, cardy + 469, 195, 174, 30);
// The Brown
fill(92, 64, 23);
rect(cardx + 105, cardy + 509, 189, 90);
stroke(0, 0, 0);
strokeWeight(3);
// The Other line
line(cardx + 207, cardy + 597, 205, 511);
fill(179, 168, 168);
noStroke();
fill(0, 0, 0);
text('id- 127362etr3', cardx + 132, cardy + 469 + 37);
if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + 200 && mouseY <= btn1y + 100 && mouseY >= btn1y){
println("");
}
};