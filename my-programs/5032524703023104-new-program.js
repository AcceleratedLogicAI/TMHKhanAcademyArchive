// The Background
background(0, 115, 255);
// The Transformer
var tf = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);
// The T
fill(51, 51, 51);
strokeWeight(5);
stroke(124, 148, 148);
quad(125 + 30, 119, 81 + 30, 119, 81 + 30, 218, 124 + 30, 268);
// The F
quad(235, 136, 302, 136, 280, 171, 235, 171);
quad(125 + 70, 119, 81 + 160, 119, 81 + 160, 218, 124 + 70, 268);
// The Big Header
quad(303, 117, 329, 75, 29, 75, 71, 117);
filter(BLUR, 2);
popMatrix();
};
tf(104, 281, 1);
textSize(15);
text("T   R   A   N   S   F   O   R   M   E   R   S", 158, 563);
textSize(12);
text("The Series", 254, 575);