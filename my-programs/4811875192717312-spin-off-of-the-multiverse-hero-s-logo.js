/**https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// The Variables
var swordX = 0;
draw = function() {
// Background

var pixelart = function(x, y, size, pixels, colors){
    for(var a = 0; a < pixels.length; a++){
        for(var b = 0; b < pixels[a].length; b++){
            var thisLine = pixels[a];
            var thisPixel = thisLine[b];
            
            fill(colors[thisPixel]);
            rect((b*size)+x,(a*size)+y,size,size);
        }
    }
};

noStroke();

//Colors for the drawing
var colors = [
    color(255, 0, 0),
    color(255, 130.5, 0),
    color(255, 255, 0),
    color(0, 255, 0),
    color(0, 0, 255),
    color(255, 0, 255)
];

//Drawing
var rainbowThing = [
	[0,1,2,3,4,5],
	[1,2,3,4,5,0],
	[2,3,4,5,0,1],
	[3,4,5,0,1,2],
	[4,5,0,1,2,3],
	[5,0,1,2,3,4]
];

background(255, 255, 255);
pixelart(0, 0, 200/3, rainbowThing, colors);

pushMatrix();
scale(2, 2);
translate(-173, -188);
// The Hilt
fill(128, 0, 0);
noStroke();
rect(190, 190, 15, 30);
rect(170, 197.5, 20, 15);
// The Sword
fill(161, 161, 161);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
// The Text
textSize(10);
fill(0, 0, 0);
text("Rainbow Cuddles", 207, 215);

// The Hilt
fill(128, 0, 0);
pushMatrix();
translate(swordX, 0);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
popMatrix();
swordX++;
popMatrix();
if (swordX >= width){
    background(0);
    fill(255, 255, 255);
    textSize(30);
    text("presents", 200, 200);
}
};