//Started 6/14/21
//Finished -/-/--/
//Released -/-/--/

/*Milestone

6/13/21 TFD Productions is founded by TheFireDragos.
6/14/21 ANDROID Programming is founded.
6/14/21 The AMONG US show is started.
6/14/21 TFD Productions start production on AMONG US!
6/14/21 My first program to have over 100 lines of code!
6/14/21 Accidentially released early.
6/15/21 My first program to reach over 200 lines of code!
6/17/21 God Bless all the 14 who have voted on this project! God Bless You all!
6/17/21 It has been out for 3 days and we now have 15 votes, averaging 5 votes a day!!!
6/17/21 My first program to have over 300 lines of code

*/

var currentScene;

var drawScene1 = function() {

currentScene = 1;

background(0, 0, 0);

//SHADY FIGURE 1
fill(66, 49, 49);
noStroke();
rect(151, 218, 39, 60);
stroke(0, 0, 0);
rect(118, 218, 37, 60);
noStroke();
ellipse(155, 196, 80, 100);
stroke(0, 0, 0);
fill(7, 87, 80);
rect(131, 168, 50, 40);

//SHADY FIGURE 2
fill(66, 49, 49);
noStroke();
rect(251, 218, 39, 60);
stroke(0, 0, 0);
rect(218, 218, 37, 60);
noStroke();
ellipse(255, 196, 80, 100);
stroke(0, 0, 0);
fill(7, 87, 80);
rect(231, 168, 50, 40);

//TITLE
fill(250, 250, 250);
textSize(50);
text("AMONG US", 67, 125);

//SEASON NUMBER
textSize(30);
text("SEASON 1", 132, 330);

//EPISODE NUMBER
textSize(20);
text("EPISODE 1 : THE VOYAGE", 80, 370);

};

var drawScene2 = function() {
  
  currentScene = 2;
  
  background(0, 0, 0);
  fill(130, 126, 126);
textSize(50);
text("ANDROID", 95, 134);
textSize(30);
text("PROGRAMMING", 100, 200);
text("PRESENTS...", 125, 248);

};

var drawScene3 = function() {

currentScene = 3;

background(0, 0, 0);
fill(255, 166, 0);
text("A", 100, 130);
textSize(60);
text("TFD", 100, 200);
textSize(30);
text("PRODUCTIONS", 110, 250);
text("SHOW", 110, 300);

};

var drawScene4 = function() {

currentScene = 4;

background(0, 0, 0);
fill(250, 250, 250);
textSize(50);
text("AMONG US", 60, 200);
playSound(getSound("retro/whistle1"));

};

var drawScene5 = function(){

currentScene = 5;

background(0, 0, 0);

textSize(30);
text("IN THE SKELD...", 100, 200);

};

var drawScene6 = function() {

currentScene = 6;

background(94, 83, 83);

//MOON
fill(0, 0, 0);
ellipse(200, 200, 300, 300);
fill(163, 158, 158);
ellipse(200, 200, 90, 90);
fill(115, 110, 110);
ellipse(210, 190, 30, 30);
//STAR
noStroke();
fill(250, 250, 250);
ellipse(250, 250, 10, 10);
//ENGINE
playSound(getSound("retro/thruster-long"));

};

var drawScene7 = function() {

currentScene = 7;

//WALL
background(117, 100, 100);
//WINDOW
fill(0, 0, 0);
ellipse(200, 200, 40, 40);
//FLOOR
fill(135, 124, 124);
rect(0, 266, 400, 160);
//BLUE
fill(0, 21, 255);
stroke(0, 0, 0);
rect(101, 268, 19, 40);
rect(84, 268, 17, 40);
ellipse(102, 256, 60, 80);
stroke(0, 0, 0);
fill(0, 255, 234);
rect(100, 232, 30, 20);

//YELLOW
fill(255, 242, 0);
stroke(0, 0, 0);
rect(301, 268, 19, 40);
rect(284, 268, 17, 40);   
ellipse(302, 256, 60, 80);
stroke(0, 0, 0);
fill(0, 255, 234);
rect(275, 232, 30, 20);

//CHATBOX 1
line(120, 200, 160, 180);
fill(250, 250, 250);
ellipse(210, 155, 100, 80);
fill(0, 0, 0);
textSize(10);
text("Yet another", 185, 145);
text("successful launch.", 170, 155); 

//CHATBOX 2
line(275, 220, 250, 225);
fill(250, 250, 250);
ellipse(200, 240, 100, 80);
fill(0, 0, 0);
text("Yes Indeed.", 175, 240);

//PICTURE()
fill(255, 255, 255);
rect(20, 100, 40, 50);
fill(255, 0, 0);
ellipse(35, 115, 15, 15);

};

var drawScene8 = function(){

//INSIDE YELLOWS SUIT 1
background(122, 121, 112);

currentScene = 8;

//VIEW FROM YELLOWS SUIT
stroke(0, 0, 0);
fill(117, 100, 100);
rect(110, 150, 200, 200);
stroke(0, 255, 255);
ellipse(200, 200, 50, 50);
fill(0, 0, 0);
stroke(0, 0, 0);
ellipse(250, 260, 40, 40);
fill(135, 124, 124);
triangle(310, 350, 110, 350, 110, 236);
fill(252, 252, 252);
rect(190, 185, 20, 30);
fill(255, 0, 0);
ellipse(198, 196, 10, 10);

};

var drawScene9 = function(){

currentScene = 9;

//WALL
background(117, 100, 100);

//WINDOW
fill(0, 0, 0);
ellipse(200, 200, 40, 40);

//FLOOR
fill(135, 124, 124);
rect(0, 266, 400, 160);

//BLUE
fill(0, 21, 255);
stroke(0, 0, 0);
rect(101, 268, 19, 40);
rect(84, 268, 17, 40);
ellipse(102, 256, 60, 80);
stroke(0, 0, 0);
fill(0, 255, 234);
rect(75, 225, 30, 20);

//YELLOW
fill(255, 242, 0);
stroke(0, 0, 0);
rect(301, 268, 19, 40);
rect(284, 268, 17, 40);   
ellipse(302, 256, 60, 80);
stroke(0, 0, 0);
fill(0, 255, 234);
rect(275, 225, 30, 20);

//CHATBOX 3
line(275, 220, 250, 225);
fill(250, 250, 250);
ellipse(200, 240, 100, 80);
fill(0, 0, 0);
text("Hello,", 185, 240);
text("Whats that?", 171, 250);

//PICTURE()
fill(255, 255, 255);
rect(20, 100, 40, 50);
fill(255, 0, 0);
ellipse(35, 115, 15, 15);


}; 

var drawScene10 = function() {
    
    
//WALL
background(117, 100, 100);

//WINDOW
fill(0, 0, 0);
ellipse(200, 200, 40, 40);

//FLOOR
fill(135, 124, 124);
rect(0, 266, 400, 160);

//PICTURE()
fill(255, 255, 255);
rect(20, 100, 40, 50);
fill(255, 0, 0);
ellipse(35, 115, 15, 15);

//YELLOW
fill(0, 255, 234);
rect(35, 215, 30, 20);
fill(255, 242, 0);
stroke(0, 0, 0);
rect(51, 268, 19, 40);
rect(34, 268, 17, 40);   
ellipse(52, 256, 60, 80);
stroke(0, 0, 0);
ellipse(50, 115, 30, 30);

//BLUE
fill(0, 21, 255);
stroke(0, 0, 0);
rect(101, 268, 19, 40);
rect(84, 268, 17, 40);
ellipse(102, 256, 60, 80);
stroke(0, 0, 0);
fill(0, 255, 234);
rect(75, 225, 30, 20);

};

var drawScene11 = function() {

currentScene = 11;

background(252, 252, 252);
fill(8, 4, 4);
rect(50, 338, 124, 26);
fill(8, 4, 4);
rect(50, 163, 124, 26);
fill(252, 252, 252);
rect(70, 189, 85, 149);
textSize(30);
text("Cloak 1 Virus", 200, 200);
text("All must DIE!", 200, 241);
fill(242, 83, 83);
ellipse(97, 218, 50, 50);
ellipse(99, 254, 50, 50);
ellipse(125, 216, 50, 50);
ellipse(126, 312, 50, 50);
ellipse(97, 300, 50, 50);
ellipse(126, 265, 50, 50);
ellipse(106, 232, 50, 50);
fill(0, 0, 0);

};

var drawScene12 = function() {};

mouseClicked = function() {
    if (currentScene === 1) {
        drawScene2();
    } else if (currentScene === 2) {
        drawScene3();
    } else if (currentScene === 3) {
        drawScene4();
    } else if (currentScene === 4) {
        drawScene5();
    } else if (currentScene === 5) {
        drawScene6();
    } else if (currentScene === 6) {
        drawScene7();
    } else if (currentScene === 7) {
        drawScene8();
    } else if (currentScene === 8) {
        drawScene9();
    } else if (currentScene === 9) {
        drawScene10();
    } else if (currentScene === 10) {
        drawScene11();
    } else if (currentScene === 11) {
        drawScene12();
    } else if (currentScene === 12) {
        drawScene1();
    }
};

drawScene1();
//drawScene2();
//drawScene3();
//drawScene4();
//drawScene5();
//drawScene6();
//drawScene7();
//drawScene8();
//drawScene9();
//drawScene10();
//drawScene11();