background(0, 0, 0);
for (var x = 1; x < 41; x++) {
    for (var i = 0; i < 600; i += random(5, 53)) {
        fill(181,0,0);
        stroke(255,255,255);
        strokeWeight(4);//change for the thickness of the stars
        point(i, x * 15);
    }
}
var character = function(x, y, l, r, g, b, s){
pushMatrix();
scale(s / 400);
stroke(0, 0, 0);
strokeWeight(10);
fill(r - 67, g - 5, b - 25);
rect(x+73,y+113,55,82,10);//leg
rect(x+3,y+106,53,82,10);//leg
if(l === false){
rect(x + -38,y+35,53,90,33);//tank
}
else{
rect(x+112,y+35,53,90,33);//tank
}
rect(x, y, 129, 152, 50);//body shading/base
fill(r, g, b);
arc(x+66,y+34,123,120,180,386);//head
noStroke();
ellipse(x+66,y+63,115,148); //body light

stroke(0, 0, 0);
strokeWeight(10);
fill(153, 203, 203);
if(l === true){
rect(x + -5, y + 24,89,49, 40);//window in suit
noStroke();
fill(255, 255, 255);
rect(x + 8, y + 36, 38, 10, 10);//light on window
fill(r, g, b);
rect(x + 135, y + 42,19,18,10);
}
else{
rect(x+49,y+24,89,49, 40);//window in suit
noStroke();
fill(255, 255, 255);
rect(x+80,y+36,38,10,10);//light on window
fill(r, g, b);
rect(x+-25,y+42,19,18,10);
}
fill(r - 67, g - 5, b - 25);
rect(x + 77,y+135,47,57,10);//leg
rect(x + 113,y+107,11,57,10);//leg
rect(x+6,y+141,47,44,10);//leg
rect(x+6,y+108,17,44,10);//leg
popMatrix();
};
character(223, 269, false, 235, 51, 8, 277);
fill(255, 0, 0);
rect(53,21,226,55,5);
fill(255, 255, 255);
textSize(20);
text("Red was a Imposter two\n 2 imposters remain",58,40);
