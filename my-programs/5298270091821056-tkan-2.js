/**
Started 8/9/2021
Finished
Subscribe?
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
TKAN 1
https://www.khanacademy.org/computer-programming/the-khan-academy-news-1/5414402106802176
**/
// The Variables and Setup
var mouthwidth = 0;
var scrollX = 0;
var time = 0;
var m = month();
var s = second();
var y = year();
var d = day();
var mi = minute();
var h = hour();
frameRate(10);
var normScene = function(t){
// Background
background(0, 166, 255);
// The Body
noStroke();
fill(255, 0, 0);
rect(178, 183, 30, 83);
// Face
fill(128, 78, 78);
ellipse(193, 175, 35, 50);
// The Eyes
fill(255, 255, 255);
ellipse(188, 163, 10, 6);
ellipse(200, 163, 10, 6);
fill(0, 0, 0);
ellipse(188, 163, 5, 5);
ellipse(200, 163, 5, 5);
// Hair
beginShape();
vertex(208, 165);
vertex(212, 141);
vertex(192, 148);
vertex(176, 151);
vertex(176, 160);
vertex(202, 158);
endShape();
// The Mouth
noStroke();
fill(191, 19, 19);
arc(193, 184, 26, mouthwidth, 0, 180);
// Makes it move
mouthwidth = mouthwidth + 5;
// Makes it stop moving
if (mouthwidth >= 20){
    mouthwidth = 1;
}
// Desk
fill(0, 51, 255);
rect(20, 213, 312, 127);
// Back
fill(0, 0, 0);
rect(330, 335, 50, 50);
// T
stroke(0, 166, 255);
strokeWeight(2);
line(337, 342, 337, 351);
line(333, 342, 343, 342);
// K
line(365, 356, 365, 342);
line(366, 349, 373, 342);
line(366, 349, 373, 356);
// A
line(337, 375, 340, 362);
line(343, 375, 340, 362);
line(344, 371, 338, 371);
// N
line(357, 372, 357, 362);
line(362, 372, 357, 362);
line(362, 372, 363, 362);
// The Text
fill(0, 0, 0);
text(t, 20, 20);
};
// The Draw Function
draw = function() {
// Time ticker
time++;
if (time >= 0 && time <= 50){
    normScene("Hello and welcome to THE KHAN ACADEMY NEWS");}
if (time >= 50 && time <= 100){
normScene("Have Fun Watching!");
}
if (time >= 100 && time <= 120){
normScene("We are on the scene of the trial\n of oh-noes");
}
if (time >= 120 && time <= 150){
// The Background
background(255, 255, 255);
// The Judge
fill(138, 5, 5);
image(getImage("avatars/spunky-sam"), 130, 41);
fill(138, 5, 5);
rect(150, 150, 100, 100);
fill(0, 0, 0);
textSize(20);
text("Judge", 172, 180);
// The Prosecutor
fill(138, 5, 5);
image(getImage("avatars/starky-sapling"), 1, 154);
fill(138, 5, 5);
rect(20, 250, 100, 100);
fill(0, 0, 0);
text("Prosecutor", 20, 279);
// The
fill(138, 5, 5);
image(getImage("creatures/Winston"), 274, 167, 100, 100);

fill(138, 5, 5);
rect(280, 250, 100, 100);
fill(0, 0, 0);

text("Lawyer", 282, 279);
// Text
text("Judge: Let us Begin", 20, 20);

}
if (time >= 150 && time <= 180){
// The Background
background(255, 255, 255);
// The Judge
fill(138, 5, 5);
image(getImage("avatars/spunky-sam"), 130, 41);
fill(138, 5, 5);
rect(150, 150, 100, 100);
fill(0, 0, 0);
textSize(20);
text("Judge", 172, 180);
// The Prosecutor
fill(138, 5, 5);
image(getImage("avatars/starky-sapling"), 1, 154);
fill(138, 5, 5);
rect(20, 250, 100, 100);
fill(0, 0, 0);
text("Prosecutor", 20, 279);
// The
fill(138, 5, 5);
image(getImage("creatures/Winston"), 274, 167, 100, 100);

fill(138, 5, 5);
rect(280, 250, 100, 100);
fill(0, 0, 0);

text("Lawyer", 282, 279);
// Text
text("Starky: Oh-noes has been charged for \nprogrammer harrassment", 20, 20);
}
if (time >= 180 && time <= 200){
// The Background
background(255, 255, 255);
// The Judge
fill(138, 5, 5);
image(getImage("avatars/spunky-sam"), 130, 41);
fill(138, 5, 5);
rect(150, 150, 100, 100);
fill(0, 0, 0);
textSize(20);
text("Judge", 172, 180);
// The Prosecutor
fill(138, 5, 5);
image(getImage("avatars/starky-sapling"), 1, 154);
fill(138, 5, 5);
rect(20, 250, 100, 100);
fill(0, 0, 0);
text("Prosecutor", 20, 279);
// The
fill(138, 5, 5);
image(getImage("creatures/Winston"), 274, 167, 100, 100);

fill(138, 5, 5);
rect(280, 250, 100, 100);
fill(0, 0, 0);

text("Lawyer", 282, 279);
// Text
text("Starky: He also took hopper hostage", 20, 20);
}
if (time >= 200 && time <= 220){
// The Background
background(255, 255, 255);
// The Judge
fill(138, 5, 5);
image(getImage("avatars/spunky-sam"), 130, 41);
fill(138, 5, 5);
rect(150, 150, 100, 100);
fill(0, 0, 0);
textSize(20);
text("Judge", 172, 180);
// The Prosecutor
fill(138, 5, 5);
image(getImage("avatars/starky-sapling"), 1, 154);
fill(138, 5, 5);
rect(20, 250, 100, 100);
fill(0, 0, 0);
text("Prosecutor", 20, 279);
// The
fill(138, 5, 5);
image(getImage("creatures/Winston"), 274, 167, 100, 100);

fill(138, 5, 5);
rect(280, 250, 100, 100);
fill(0, 0, 0);

text("Lawyer", 282, 279);
// Text
text("Winston: We don't have proof of that", 20, 20);
}
if (time >= 220 && time <= 280){
// The Background
background(255, 255, 255);
// The Judge
fill(138, 5, 5);
image(getImage("avatars/spunky-sam"), 130, 41);
fill(138, 5, 5);
rect(150, 150, 100, 100);
fill(0, 0, 0);
textSize(20);
text("Judge", 172, 180);
// The Prosecutor
fill(138, 5, 5);
image(getImage("avatars/starky-sapling"), 1, 154);
fill(138, 5, 5);
rect(20, 250, 100, 100);
fill(0, 0, 0);
text("Prosecutor", 20, 279);
// The
fill(138, 5, 5);
image(getImage("creatures/Winston"), 274, 167, 100, 100);

fill(138, 5, 5);
rect(280, 250, 100, 100);
fill(0, 0, 0);

text("Lawyer", 282, 279);
// Text
text("Starky: Then Let's see what\n hopper has to say", 20, 20);
}
if (time >= 280 && time <= 320){
    // The Background
    background(255, 0, 0);
    // Hopper
    image(getImage("creatures/Hopper-Happy"), 20, 20);
    text("I was taken hostage by starky", 20, 20);
}
if (time >= 280 && time <= 320){
    // The Background
    background(255, 0, 0);
    // Hopper
    image(getImage("creatures/Hopper-Happy"), 20, 20);
    text("To be continued", 20, 20);
}
};
