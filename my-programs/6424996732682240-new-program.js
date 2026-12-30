// Thanks to cake ad cookies for the bean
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
var tebox = function(y, te, r, g, b, y2){
// The Back
fill(126, 252, 252);
noStroke();
rect(20, y, 500, 100, 20);
// Text
fill(0, 0, 0);
textSize(20);
text(te, 76, y + 36);
character(95, y2 + 152, false, r, g, b, 100);
};
// The Text
tebox(20, "I think brown's th", 116, 164, 162, 20);
tebox(142, "I didn't do anything.", 235, 17, 17, 463);
tebox(283, "Red was taking to long on her *task* ", 9, 9, 165, 1059);
tebox(424, "Vote her out", 9, 9, 165, 1627);

