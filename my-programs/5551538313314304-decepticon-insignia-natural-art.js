/** 
Before you go saying that the art is uneven, it's supposed to be like that. If everything was even, the world would never grow, ad we'll all be stuck with the current technology forever. We'll never find an habitable planet and we'll never have fun. 
Start 5/28/2021
Finish 5/28/2021*/
// Setup
frameRate(40);
// The Variables
var g = 255;
var b = 255;
// The Draw function
draw = function() {
// The Background
background(255, 255, 255);
// The Left Mask Part
fill(106, 45, 163);
noStroke();
triangle(196, 296, 122, 188, 126, 254);
// The Right Mask Part
triangle(213, 296, 268, 188, 265, 254);
// The Main Thing
beginShape();
vertex(284, 154);
vertex(204, 300);
vertex(77, 107);
vertex(70, 45);
vertex(86, 93);
vertex(143, 100);
vertex(168, 153);
vertex(196, 183);
vertex(216, 157);
vertex(236, 103);
vertex(277, 95);
vertex(295, 42);
endShape();
// The Head Piece
beginShape();
vertex(168, 139);
vertex(144, 35);
vertex(181, 95);
vertex(212, 94);
vertex(248, 30);
vertex(216, 132);
vertex(196, 171);
endShape();
// The Eyes
fill(255, g, b);
triangle(265, 166, 226, 221, 218, 182);
triangle(128, 164, 177, 221, 175, 182);

// The Four Rectangles
pushMatrix();
rotate(10);
fill(255, 255, 255);
rect(132, 103, 50, 5);
rect(142, 116, 50, 5);
rotate(-20);
rect(187, 182, 50, 5);
rect(194, 170, 50, 5);
popMatrix();
// Head thing
triangle(194, 137, 200, 110, 184, 109);
// The Quote
fill(0, 0, 0);
textSize(30);
text("Decepticons, Transform and Arise!\n~Megatron", 20, 394);
//
g--;
b--;
};
