/**
Started 7/20/2021
Finished
Subscribe?
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
The MULTIVERSE COMICS #1
https://www.khanacademy.org/computer-programming/the-multiverse-comics-1-task-trouble/5817578348822528**/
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
textSize(15);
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
textFont(createFont("Google Sans"));
text(t, 20, 20);
if (mi < 10){
text(h + ":" + "0" + mi, 350, 400);}
else {
    text(h + ":" + mi, 350, 400);
}
if (h >= 12){
    h = h - 12;
}
// Live Thing
noStroke();
fill(255, 0, 0);
rect(10, 350, 50, 30);
ellipse(70, 365, 10, 10);
fill(255, 255, 255);
textSize(20);
textFont(createFont("Roboto"));
text("LIVE", 15, 372.5);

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
normScene("Khan Academy");
}
if (time >= 120 && time <= 150){
normScene("The program is most likely a meme or a comic");
}
if (time >= 150 && time <= 180){
normScene("One example is THE MULTIVERSE COMICS by The Multiverse Hero\n which is me");
}
if (time >= 180 && time <= 200){
normScene("It got almost 100 votes and it's highest spot on\n the hotlist was 19th");
}
if (time >= 180 && time <= 200){
normScene("It got almost 100 votes and it's highest spot on\n the hotlist was 19th");
}
if (time >= 200 && time <= 220){
normScene("Why do these memes get so many votes?");
}
if (time >= 220 && time <= 280){
normScene("Maybe users like funny programs and \n even if they are low-quality\n they still vote them up");
}
if (time >= 280 && time <= 320){
    normScene("Say what you think in the tips and thanks.");
}
};
