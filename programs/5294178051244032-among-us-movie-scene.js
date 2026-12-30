//credit to @cake and cookies for the charactor?
//and also timothy??

//stop voting this up.it is only a scene for a random movie.
//:O

var cafe = function(x, y){
pushMatrix();
translate(x, y);
noStroke();
background(66, 66, 66);
fill(0, 34, 204);
rect(239, 228, 120, 120, 50);

rect(372, 242, 21, 104, 90);

rect(214, 248, 21, 83, 90);
rect(214, 310, 21, 25, 90);
rect(245, 196, 109, 25, 90);
rect(245, 360, 109, 25, 90);
quad(252,360,233,327,214,328,250,384);
quad(258,213,248,199,215,253,235,255);
quad(340,213,350,197,393,249,373,255);
quad(348,360,380,332,392,341,349,384);
fill(255, 255, 255);
rect(581, 254, 52, 55);
rect(271, -31, 52, 55);
rect(-35, 254, 52, 55);
rect(294, 579, 52, 55);
popMatrix();
};
cafe();
var dead = function(x, y){
pushMatrix();
translate(x, y);
noStroke();
fill(116, -41, 162);
rect(191,252,27,28,21);
rect(194, 277,9,15,10);
rect(208, 277,9,15,10);
fill(255, 255, 255);
rect(200,241,9,12,10);
ellipse(200,242,6,6);
ellipse(209,242,6,6);
popMatrix();
};
dead();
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
character(256, 227, true, 222, 8, -56, 120);
var speechbubble = function() {
noStroke();
fill(209, 209, 209);
ellipse(267,71,196,100);
triangle(195,100,170,70,119,78);
fill(0, 0, 0);
text("Ha Ha Ha.now that\nI am running away\nfrom the body\nno one will notice that I am an\nimposter!!!",204,51);
};
speechbubble();
