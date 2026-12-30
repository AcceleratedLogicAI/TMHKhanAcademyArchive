// Variables
var ohNoesX1 = -100;
var ohNoesX1Plus = 1;
var time = 0;
var curtainMove = 0;
var curtainMovePlus = 1;
// Draw Function
draw = function() {
    
    // Background
    background(255, 0, 0);
    
    // Timer 
    time++;
    // Oh-Noes
    image(getImage("creatures/OhNoes-Happy"), ohNoesX1, 300);
    // Ifs
    if (ohNoesX1 >= 100){
        ohNoesX1Plus = 0;
        stroke(255, 255, 255);
        strokeWeight(15);
        line(200, 300, 220, 250);
        textSize(20);
        text("Welcome to the KA Movie", 100, 230); // Put the text here
        
    }
    // Ohnoes goes
    ohNoesX1 += ohNoesX1Plus;
    // Scene end
    if (time >= 400){
        stroke(0, 0, 0);
        pushMatrix();
        translate(curtainMove - 400, 0);
        fill(255, 0, 0);
        rect(0, 0, 400, 400);
    for (var i = 0; i < 400; i += 40){
    line(i, 0, i, 400);}
    popMatrix();
    curtainMove += curtainMovePlus;
    if (curtainMove >= 400){
        curtainMovePlus = 0;
    }
    }
};