// Setup
frameRate(10);
// The Variables
var m = createFont("monospace");
var timer = 0;
var scene = 0;
var time = 1;
// The Functions
var dead = function(x, y, r, g, b){
pushMatrix();
translate(x, y);
noStroke();
fill(r, -g, b);
rect(191,252,27,28,21);
rect(194, 277,9,15,10);
rect(208, 277,9,15,10);
fill(255, 255, 255);
rect(200,241,9,12,10);
ellipse(201,242,6,6);
ellipse(209,242,6,6);
popMatrix();
};
var comp = function(x, y){
fill(92, 92, 92);
rect(x + 140, y + 20, 70, 90);
fill(19, 176, 10);
stroke(0, 0, 0);
strokeWeight(5);
rect(x + 150, y + 20, 50, 50, 20);
fill(209, 198, 198);
rect(x + 155, y + 76, 40, 15);
noStroke();

};
var speechbubble = function() {
noStroke();
fill(209, 209, 209);
ellipse(267,71,196,100);
textSize(10);
triangle(195,100,170,70,119,78);
fill(0, 0, 0);
text("Ha Ha Ha.now that\nI am running away\nfrom the body\nno one will notice that I am an\nimposter!!!",204,51);
};
var cast = function(){
background(3, 224, 197,210);
scale(width/600, height/600);
// The Text
textFont(createFont("monospace"));
textSize(40);
fill(252, 249, 249);
text("Cast: Code10",100,0,90,90);
//Color orange
textSize(30);
fill(255, 153, 0);
text("Orange: Code10",100,30,1000,90);
//Color red
textSize(30);
fill(255, 0, 0);
text("Red: Zen",100,64,1000,90);
//Color Yellow
textSize(30);
fill(234, 250, 5);
text("Yellow: Anish",100,98,1000,90);
//Color Green
textSize(30);
fill(49, 245, 19);
text("Green: Azzuli",100,122,1000,90);
//Color purple
textSize(30);
fill(140, 0, 255);
text("Purple: WinstonWinner000",100, 146, 1000,90);
//Color cyan
textSize(30);
fill(0, 255, 213);
text("Cyan: The Multiverse Hero", 100, 170, 1000, 90);
//Color Brown
textSize(30);
fill(84, 45, 4);
text("Brown: Timothy ",100, 200,1000,90);
//Color Dark Blue
textSize(30);
fill(6, 39, 204);
text("DarkBlue: Cake and Cookies",100, 230,1000,90);
};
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
// The Scenes
var scene1 = function(){
// The Background
background(0, 0, 0);
// Characters
character(-10, 119, false, 235, 103, 17, 260); // Orange
character(79, 119, false, 235, 17, 17, 260);// Red
character(189, 119, false, 235, 223, 17, 270);// Yellow
character(295, 119, false, 91, 223, 17, 280); // Green
character(823, 119, true, 29, 9, 165, 250); // Purple
character(620, 119, true, 139, 55, 17, 275); // Light Blue
character(475, 119, true, 116, 164, 162, 280); // Brown
character(359, 108, true, 116, -41, 162, 290); // Dark blue
// The Text
textFont(createFont("monospace"));
textSize(80);
fill(255, 0, 0);
text("There are 2 \nImpostors \n Among Us", 20, 314);
};
var scene2 = function(){
// The Cafe 
cafe(0, 0);
// Characters
character(672, 1274, false, 235, 103, 17, 100);
character(811, 1529, false, 235, 17, 17, 100);
character(674, 1002, false, 235, 223, 17, 100);
character(1587, 1369, true, 91, 223, 17, 100);
character(1435, 1533, true, 29, 9, 165, 100);
character(1611, 1120, true, 139, 55, 17, 100);
character(767, 749, false, 116, 164, 162, 100);
character(1571, 781, true, 116, -41, 162, 100);
};
var scene3 = function(){
pushMatrix();
// The Table
fill(115, 16, 10);
rect(0,0,600,600);
noStroke();
fill(87, 85, 85);
rect(158, 397, 309, -154);
fill(19, 176, 10);
stroke(0, 0, 0);
strokeWeight(5);
rect(168, 258, 290, 119);
noStroke();
// The Computers
comp(20, 20);
comp(90, 20);
comp(155, 20);
popMatrix();
// The Characters
character(850, 615, false, 235, 17, 17, 100);
character(1066, 714, true, 116, -41, 162, 100);};
var scene4 = function(){
pushMatrix();
// The Table
fill(115, 16, 10);
rect(0,0,600,600);
noStroke();
fill(87, 85, 85);
rect(158, 397, 309, -154);
fill(19, 176, 10);
stroke(0, 0, 0);
strokeWeight(5);
rect(168, 258, 290, 119);
noStroke();
// The Computers
comp(20, 20);
comp(90, 20);
comp(155, 20);
popMatrix();
// The Characters
character(850, 615, false, 235, 17, 17, 100);
dead(83, -87);
};
var scene5 = function(){
pushMatrix();
// The Table
fill(115, 16, 10);
rect(0,0,600,600);
noStroke();
fill(87, 85, 85);
rect(158, 397, 309, -154);
fill(19, 176, 10);
stroke(0, 0, 0);
strokeWeight(5);
rect(168, 258, 290, 119);
noStroke();
// The Computers
comp(20, 20);
comp(90, 20);
comp(155, 20);
popMatrix();
// The Characters
character(1611, 720, true, 139, 55, 17, 100);
dead(83, -87);
};
var scene6 = function(){
pushMatrix();
// The Table
fill(115, 16, 10);
rect(0,0,600,600);
noStroke();
fill(87, 85, 85);
rect(158, 397, 309, -154);
fill(19, 176, 10);
stroke(0, 0, 0);
strokeWeight(5);
rect(168, 258, 290, 119);
noStroke();
// The Computers
comp(20, 20);
comp(90, 20);
comp(155, 20);
popMatrix();
// The Characters
character(850, 615, true, 139, 55, 17, 100);
pushMatrix();
translate(110, -82);
noStroke();
fill(116, -41, 162);
rect(191,252,27,28,21);
rect(194, 277,9,15,10);
rect(208, 277,9,15,10);
fill(255, 255, 255);
rect(200,241,9,12,10);
ellipse(201,242,6,6);
ellipse(209,242,6,6);
fill(255, 0, 0);
text("DEAD BODY REPORTED",90,300,1000,90);
character(850, 905, true, 25, 100, 90, 105);
popMatrix();};
var scene7 = function(){
// The Text
background(6, 94, 90);
tebox(20, "Who reported?", 235, 103, 17, 20);
tebox(142, "I did. TMH was running \naway from the body.", 139, 55, 17, 463);
tebox(283, "No, I did", 25, 100, 90, 1059);
tebox(424, "I don't think any of you did it. \nMaybe it was orange", 29, 9, 165, 1627);
};
var scene8 = function(){
// The Text
background(6, 94, 90);
tebox(20, "No, I think you are the impostor.", 235, 103, 17, 20);
tebox(142, "Think of it this way:\n An impostor\nwants to know who reported her/him so \nthat she \ncould kill her.", 29, 9, 165, 463);
tebox(283, "Maybe it was someone else who didn't chat.\nI bring purple to the case!  ", 25, 100, 90, 1059);
tebox(424, "Purple was the one that died.", 29, 9, 165, 1627);

};
var scene9 = function(){
// The Text
tebox(20, "I bring red to the chat.", 25, 100, 90, 20);
tebox(142, "I didn't do anything.", 235, 17, 17, 463);
tebox(283, "Red was taking to long on her *task* ", 9, 9, 165, 1059);
tebox(424, "Vote her out", 9, 9, 165, 1627);
};
var scene10 = function(){
background(0, 0, 0);
for (var x = 1; x < 41; x++) {
    for (var i = 0; i < 600; i += random(5, 53)) {
        fill(181,0,0);
        stroke(255,255,255);
        strokeWeight(4);//change for the thickness of the stars
        point(i, x * 15);
    }
}
character(223, 269, false, 235, 51, 8, 277);
fill(255, 0, 0);
rect(53,21,226,55,5);
fill(255, 255, 255);
textSize(20);
text("Red was a Imposter\n 1 imposter remains",58,40);
};
var scene11 = function(){
cafe();
character(256, 227, true, 139, 55, 17, 120);
dead(20, 20, 20, 235, 103, 17);
speechbubble();

};
var scene12 = function(){
// The Background
background(0, 0, 0);
// The Text
tebox(20, "Who died?", 116, 164, 162, 20);
tebox(146, "Dark Blue", 116, 223, 17, 543);
tebox(253, "He was my blue brother", 116, 164, 162, 931);
tebox(403, "I saw brown kill him", 235, 103, 17, 1567);
};
draw = function() {
// Makes the timer tick
timer = timer + time;
// The scene Changer
if (timer >= 0 && timer <= 100 || scene === 0){
cast();
}
if (timer >= 100 && timer <= 150 || scene === 1){
scene1();
}

if (timer >= 150 && timer <= 200 || scene === 2){
scene2();
}
if (timer >= 200 && timer <= 220 || scene === 3){
scene3();
}
if (timer >= 220 && timer <= 240 || scene === 4){
scene4();
}
if (timer >= 240 && timer <= 290 || scene === 5){
scene5();
}
if (timer >= 290 && timer <= 320 || scene === 6){
scene6();
}
if (timer >= 320 && timer <= 400 || scene === 7){
scene7();
}
if (timer >= 400 && timer <= 480 || scene === 8){
scene8();
}
if (timer >= 480 && timer <= 520 || scene === 9){
scene9();
}
if (timer >= 520 && timer <= 550 || scene === 10){
scene10();
}
if (timer >= 550 && timer <= 600 || scene === 11){
scene11();
}
};
