/**                              [Completed 01.03.2020]

This is a Magic 8 Ball of sorts -

Can You ask it questions?                           Yes.
Does it give answers?                               Yes...
Are the answers helpful and do they make sense?     Well... I cannot promise that
Does the ball ask you questions?                    Oddly enough, yes!
Does the ball have an attitude?                     Maybe a little bit...

There are a variety of answers that you can get.

To run the magic ball, you'll need to [impatiently] tap on the table and/or answer the ball when it speaks to you. If you do 'leave' at any stage you can restart the program by clicking anywhere in the dark frame (or restart button if you like).

There shouldn't be any issues, but if there is anything that seems like a glitch, please restart the program.

And finally - I hope you enjoy it!
    
    - Little Tiger
    
    
Ps. The 'Hidden Question' is not so much of a question (though it does have a question in it :P). It is located where the 8 of the 8 ball should be. If you can't unscramble the words after it then look below 

**/

/**No Magic Eight Ball Is Complete Without It's Eight - 
    As Sure As People Wish To Know Their Fate
    But With Computer Generated Answers, Can One Be Sure
    That These Are The Answers That Were Being Looked For?
    Perhaps The Thing To Do Now, Is Not To Ask Fortune At Random
    From No Less, An Unknown Spirit Or Phantom -
    But, Alright! If You Must Proceed
    Please Do This Advice Of Mine Heed:
    One Should Search Within Oneself For The True Facts
    Not In A Blue-Lit Screen Shattered With Cracks**/ //The undeciphered words for the challenge if you didn't crack the whole thing :)




                                    /**THE VARIABLES**/

var currentScene;

var answers = [
    "         Yes,\nThat May Be", 
    "     Most\nCertainly", " That Is\nUnlikely", 
    "       Not In A\nMillion Years", 
    "One Would \n       Hope", 
    "They Cannot\n    Tell You", 
    "  That Was Not\n  The Question\nYou Were Going\n         To Ask", 
    "     That Is\nImpossible", 
    "That Is A\n  Secret", 
    "Wouldn't You\nLike to Know", 
    "Perhaps Not", 
    "That Could \n   Happen", 
    "They Are \n   Bored", 
    "      That Is \n  Something\n To Consider", 
    ]; 

var randomness = floor(random(0, 11));
var randomness1 = floor(random(0, 3));
var randomness2 = floor(random(4, 7));
var randomness3 = floor(random(8, 11));
var randomness4 = floor(random(11, 14));

var curtainPosL = 0;
var curtainPosR = 400;

var curtainSpeedL = 0;
var curtainSpeedR = 0;

var visibility = 1;
var visibility2 = 1;
var visibility3 = 1;
var visibility4 = 1;

var fade = 1;
var darken = 0;
var appear = 10;
var fadeIn = 1;

var f = createFont("fantasy");

var drawBackdrop = function() {

noStroke();

background(77, 0, 77);



//Wall shading
    fill(69, 0, 69);
    rect(0, 0, 300, 300);
    fill(66, 0, 66);
    rect(0, 0, 220, 300);
    fill(61, 0, 61);
    rect(0, 0, 160, 300);
    fill(56, 0, 56);
    rect(0, 0, 100, 300);

    //table
    fill(36, 13, 0);
    rect(0, 250, 400, 200);
        //Lighting
        fill(33, 12, 0);
        rect(0, 250, 380, 200);
        fill(31, 11, 0);
        rect(0, 250, 350, 200);
        fill(28, 10, 0);
        rect(0, 250, 320, 200);
        fill(26, 9, 0);
        rect(0, 250, 280, 200);
        //Shading
        fill(23, 8, 0);
        rect(0, 250, 130, 200);
        fill(20, 7, 0);
        rect(0, 250, 100, 200);
        fill(15, 5, 0);
        rect(0, 250, 70, 200);
        fill(8, 3, 0);
        rect(0, 250, 50, 200);
    
    //Cloth
    fill(84, 13, 0);
    triangle(50, 270, 350, 270, 200, 350);
    quad(50, 270, 350, 270, 200, 230, 200, 230);
        //lighting
        fill(89, 13, 0);
        triangle(70, 265, 350, 270, 200, 350);
        fill(97, 15, 0);
        triangle(90, 260, 350, 270, 200, 350);
        fill(110, 17, 0);
        triangle(110, 243, 350, 270, 200, 350);
        fill(130, 20, 0);
        triangle(130, 250, 335, 277, 205, 345);
        fill(150, 20, 0);
        triangle(150, 245, 320, 285, 215, 340);
        
        //Decoration
        fill(176, 127, 14);
            //Front
            ellipse(200, 355, 10, 10);
            stroke(186, 133, 0);
            noFill();
            strokeWeight(3);
            arc(193, 360, 10, 10, 0, 70);
            arc(198, 360, 10, 10, 0, 70);
            arc(198, 360, 10, 10, 206, 265);
            //Left
            noStroke();
            fill(94, 66, 0);
            ellipse(47, 270, 10, 8);
            stroke(84, 59, 0);
            noFill();
            strokeWeight(3);
            arc(40, 273, 10, 10, 0, 70);
            arc(34, 270, 22, 5, -70, 84);
            //Right
            noStroke();
            fill(204, 143, 0);
            ellipse(353, 270, 10, 8);
            stroke(219, 171, 59);
            noFill();
            strokeWeight(3);
            arc(354, 264, 10, 10, 0, 70);
            arc(365, 274, 22, 5, 120, 274);
    
    
    
    noStroke();
    
    //Ball shadow
    fill(0, 0, 0, 100);
    ellipse(178, 275, 180, 50);
    
    //Ball body
    fill(0, 0, 0);
    ellipse(200, 200, 200, 200);
        //Shading/lighting
        fill(10, 10, 10);
        ellipse(205, 197, 190, 190);
        fill(15, 15, 15);
        ellipse(210, 196, 180, 180);
        fill(20, 20, 20);
        ellipse(215, 190, 160, 160);
        fill(26, 26, 26);
        ellipse(220, 180, 140, 140);
        fill(33, 33, 33);
        ellipse(225, 177, 130, 130);
        fill(43, 43, 43);
        ellipse(230, 172, 110, 110);
        fill(54, 54, 54);
        ellipse(233, 168, 90, 90);
        fill(59, 59, 59);
        ellipse(237, 165, 70, 70);
    
    //White ball
    fill(184, 184, 184);
    ellipse(200, 200, 100, 100);
        //Shading/lighting
        fill(196, 196, 196);
        ellipse(204, 197, 90, 90);
        fill(204, 204, 204);
        ellipse(208, 194, 80, 80);
        fill(214, 214, 214);
        ellipse(212, 189, 70, 70);
        fill(224, 224, 224);
        ellipse(215, 187, 55, 55);
        fill(237, 237, 237);
        ellipse(220, 182, 40, 40);

    
    //Curtains
    fill(94, 0, 0, 200);
        //Left
        arc(curtainPosL - 15, 0 + curtainSpeedL, 300, 400, 0, 180);
        rect(curtainPosL - 60, 175 + curtainSpeedL, 100, 300, 10);
        fill(87, 0, 0, 200);
        arc(curtainPosL - 15, -18 + curtainSpeedL, 300, 400, 0, 180);
        fill(112, 9, 9, 200);
        rect(curtainPosL - 81, 89 + curtainSpeedL, 100, 300, 10);
        fill(87, 0, 0, 200);
        arc(curtainPosL - 12, 80 + curtainSpeedL, 96, 597, 0, 180);
        fill(125, 0, 0, 180);
        rect(curtainPosL - 113, 175 + curtainSpeedL, 100, 300, 10);
        fill(110, 6, 6, 200);
        arc(curtainPosL - 41, 80 + curtainSpeedL, 76, 520, 0, 180);
        fill(79, 0, 0, 150);
        arc(curtainPosL - 17, -20 + curtainSpeedL, 239, 465, 0, 180);
        fill(105, 0, 0, 150);
        arc(curtainPosL - 57, -18 + curtainSpeedL, 300, 361, 0, 180);
        fill(87, 0, 0, 200);
        arc(curtainPosL - 84, -3 + curtainSpeedL, 290, 520, 0, 180);
        fill(97, 0, 0, 150);
        arc(curtainPosL - 127, -24 + curtainSpeedL, 290, 520, 0, 180);
        fill(82, 0, 0, 150);
        arc(curtainPosL - 68, -105 + curtainSpeedL, 260, 474, 0, 180);
        //Rope
        stroke(255, 191, 0);
        strokeWeight(15);
        noFill();
        arc(curtainPosL + -40, curtainSpeedL + 195, 159, 73, 0, 131);
            //Rope shading 
            stroke(204, 146, 0);
            strokeWeight(10);
            arc(curtainPosL + -42, curtainSpeedL + 193, 159, 73, 0, 131);
            stroke(217, 170, 52);
            strokeWeight(6);
            arc(curtainPosL + -39, curtainSpeedL + 196, 159, 73, 0, 131);
        
        
        noStroke();
        fill(143, 14, 14, 180);
        //Right
        arc(curtainPosR + 15, -4 + curtainSpeedR, 300, 400, 0, 180);
        rect(curtainPosR + -40, 175 + curtainSpeedR, 100, 300, 10);
        fill(82, 0, 0, 150);
        arc(curtainPosR - 16, -105 + curtainSpeedR, 260, 474, 0, 180);
        fill(107, 30, 30, 150);
        rect(curtainPosR + -26, -37 + curtainSpeedR, 100, 400, 10);
        fill(143, 8, 8, 150);
        rect(curtainPosR + -10, -11 + curtainSpeedR, 100, 400, 10);
        fill(59, 2, 2, 100);
        rect(curtainPosR + -10, -11 + curtainSpeedR, 100, 400, 10);
        fill(161, 29, 29, 150);
        arc(curtainPosR + 16, -3 + curtainSpeedR, 121, 634, 0, 180);
        fill(79, 0, 0, 150);
        arc(curtainPosR + 19, -28 + curtainSpeedR, 260, 511, 0, 180);
        fill(92, 16, 16, 200);
        rect(curtainPosR + -30, -71 + curtainSpeedR, 100, 400, 10);
        fill(77, 0, 0, 150);
        arc(curtainPosR + 31, -91 + curtainSpeedR, 183, 474, 0, 180);
        fill(92, 17, 17, 100);
        rect(curtainPosR + -10, -11 + curtainSpeedR, 100, 400, 10);
        arc(curtainPosR + 15, -4 + curtainSpeedR, 300, 400, 0, 180);
        fill(110, 11, 11, 100);
        arc(curtainPosR + 47, -4 + curtainSpeedR, 300, 400, 0, 180);
        fill(74, 0, 0, 100);
        arc(curtainPosR + 75, -4 + curtainSpeedR, 280, 460, 0, 180);
            //Rope
            stroke(255, 191, 0);
            strokeWeight(15);
            noFill();
            arc(curtainPosR + 34, curtainSpeedR + 183, 159, 73, 27, 170);
            stroke(212, 171, 8);
            strokeWeight(8);
            arc(curtainPosR + 35, curtainSpeedR + 179, 159, 73, 27, 170);
            stroke(186, 161, 0);
            strokeWeight(5);
            arc(curtainPosR + 35, curtainSpeedR + 185, 159, 73, 27, 170);
noStroke();

}; // Pretty much everything you see is in here


                                        /**THE SCENES**/
            
        // It is possible that the order of these only makes sense to me... hmmm :P
                                        

// Opening scene ..."Hmmmmm"
var drawScene1 = function() {
    currentScene = 1;
    background(235, 247, 255);
    drawBackdrop();
    fill(239, 214, 255, 120);
    textFont(f);
    textSize(39);
    text("Hmmm...", 136, height/5);
};

// "I Sense You Have Questions
var drawScene2 = function() {
    currentScene = 2;
    background(173, 239, 255);
    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(25);
    text("I Sense You Have Questions...", 55, 80);
    
};

// "Is This True?" + yes or no choice
var drawScene3 = function() {
    currentScene = 3;
    background(173, 239, 255);
    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(30);
    text("Is This True?", 120, 80);
    
    //Left Answer Box
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(60, 345, 80, 40);
    textSize(20);
    text("Yes, It Is", 68, 375); 
    
    //Right Answer Box
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(255, 345, 80, 40);
    textSize(17);
    text("No,", 285, 362);
    text("It Is Not So", 259, 380);
    
    noStroke();
    
};

//Choice was yes ... what is your question?
var drawScene4 = function() {
    currentScene = 4;
    
    background(194, 255, 222);
    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(30);
    text("Very Well, Ask Away -", 72, 80);
    textSize(15);
    text("But You Must Choose Your Question Wisely", 70, 100); 
    
    //I have chosen my question
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(100, 363, 200, 30);
    textSize(17);
    fill(239, 214, 255, 120);
    text("I Have Chosen My Question", 107, 385);

    
    noStroke();
    
    
};

//In That Case, You Should Go
var drawScene5 = function() {
    currentScene = 5;

    background(194, 255, 222);
    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(30);
    text("In That Case, You Should Go", 30, 80);
    
    //Leave
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(158, 363, 80, 30);
    textSize(20);
    text("Leave", 175, 385);

    
    noStroke();

};

//The Spirits Say (question 1)...
var drawScene6 = function() {
    currentScene = 6;
    
    background(194, 255, 222);
    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(30);
    text("The Spirits Say...", 101, 80);

    //Shadowy reflection things
    fill(143, 143, 143, 10);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    
    fill(87, 11, 87, 0 + visibility);
    
    
//                                      ANSWERS TO QUESTIONS

    
    if (randomness1 === 0) {
        
        textSize(15);
        text(answers[0], 165, 195);
    } //Yes that may be
    
    else if (randomness1 === 1) {

        textSize(15);
        text(answers[1], 170, 195);
    }//Most certainly
    
    else if (randomness1 === 2) {

        textSize(15);
        text(answers[2], 175, 195);
    }//That is unlikely
    
    else if (randomness1 === 3) {

        textSize(15);
        text(answers[3], 160, 195);
    }//Not in a million years
    
    else if (randomness === 4) {

        textSize(15);
        text(answers[4], 165, 200);
    }//One would hope
    
    else if (randomness === 5) {

        textSize(15);
        text(answers[5], 165, 195);
    }//They cannot tell you
    
    else if (randomness === 6) {

        textSize(11);
        text(answers[6], 164, 188);
    }//That was not the question you were going to ask 
    
    else if (randomness === 7) {

        textSize(15);
        text(answers[7], 165, 195);
    }//That is impossible
    
    else if (randomness === 8) {

        textSize(15);
        text(answers[8], 173, 195);
    }//That is a secret
    
    else if (randomness === 9) {

        textSize(15);
        text(answers[9], 158, 200);
    }//Wouldn't you  like to know
    
    else if (randomness === 10) {

        textSize(15);
        text(answers[10], 165, 205);
    }//Perhaps not
    
    else if (randomness === 11) {
        textSize(15);
        text(answers[11], 165, 195);
    }//That could happen

visibility++;

//I have another question
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(102, 363, 200, 30);
    textSize(20);
    fill(239, 214, 255, 80);
    text("I Have Another Question", 105, 385);

};

//Mustn't ask too many questions
var drawScene7 = function() {
    currentScene = 7;
    
    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(25);
    text("One Mustn't Ask Too Many Questions", 15, 80);

    //Shadowy reflection things
    fill(143, 143, 143, 10);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);


    //Ask Anyway
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(136, 363, 120, 30);
    textSize(20);
    fill(239, 214, 255, 80);
    text("Ask Anyway", 150, 385);

};


// These two shall only appear in the end

//Need rest --- ok
var  drawScene8 = function() {
        currentScene = 8;
        
        drawBackdrop();
        fill(239, 214, 255, 120);
        textSize(25);
        text("Oh Well, Maybe On Another Day...", 35, 60);
        text("The Spirits, Too, Need Rest", 60, 85);
        
        //Understand
        noFill();
        strokeWeight(3);
        stroke(239, 214, 255, 80);
        rect(136, 363, 120, 30);
        textSize(20);
        fill(239, 214, 255, 80);
        text("Alright", 166, 385);
    
    
    };
//Close
var drawScene9 = function() {
        currentScene = 9;
        
        drawBackdrop();
        textSize(60);
        fill(18, 18, 18, 0 + appear);
        text("8", 183, 225);
    
        curtainPosR-=0.3;
             curtainPosL+=0.3;
             fill(0, 0, 0, 0 + darken);
             rect(0, 0, 400, 400);
             darken+=0.7;
    
        appear++;
        
        noFill();
        stroke(255, 255, 255, 0 + fadeIn);
        fill(255, 255, 255, 0 + fadeIn);
        text("Little", 110, -155 + fadeIn);
        text("Tiger", 150, -100 + fadeIn);
    
    fadeIn+=0.3;
        
        noStroke();
    
    };


                                        //SAVE FRAME
                            var drawScene10 = function() {
                                currentScene = 10;
                                
                                drawBackdrop();
                            
                            
            };


// Second Question/Answer
var drawScene11 = function() {
    currentScene = 11;
    
    background(194, 255, 222);
    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(30);
    text("The Spirits Say...", 101, 80);

    //Shadowy reflection things
    fill(143, 143, 143, 10);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    
    fill(87, 11, 87, 0 + visibility);
    
    
//                                      ANSWERS TO QUESTIONS

    
    fill(87, 11, 87, 0 + visibility2);
    
    if (randomness2 === 4) {

        textSize(15);
        text(answers[4], 165, 200);
    }//One would hope
    
    else if (randomness2 === 5) {

        textSize(15);
        text(answers[5], 165, 195);
    }//They cannot tell you
    
    else if (randomness2 === 6) {

        textSize(11);
        text(answers[6], 164, 188);
    }//That was not the question you were going to ask 
    
    else if (randomness2 === 7) {

        textSize(15);
        text(answers[7], 165, 195);
    }//That is impossible
    
    
visibility2++;

//I have another question
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(102, 363, 200, 30);
    textSize(20);
    fill(239, 214, 255, 80);
    text("I Have Another Question", 105, 385);



};

// Third Question/Answer
var drawScene12 = function() {
    currentScene = 12;
    
    background(194, 255, 222);
    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(30);
    text("The Spirits Say...", 101, 80);

    //Shadowy reflection things
    fill(143, 143, 143, 10);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    
    fill(87, 11, 87, 0 + visibility3);
    
    //ANSWERS
    if (randomness3 === 8) {

        textSize(15);
        text(answers[8], 173, 195);
    }//That is a secret
    
    else if (randomness3 === 9) {

        textSize(15);
        text(answers[9], 158, 200);
    }//Wouldn't you  like to know
    
    else if (randomness3 === 10) {

        textSize(15);
        text(answers[10], 165, 205);
    }//Perhaps not
    
    else if (randomness3 === 11) {
        textSize(15);
        text(answers[11], 165, 195);
    }//That could happen

visibility3++;

//I have another question
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(102, 363, 200, 30);
    textSize(20);
    fill(239, 214, 255, 80);
    text("I Have Another Question", 105, 385);


};

//You may not ask any other questions unless you please the spirits by proving yourself worthy 
var drawScene13 = function() {
    currentScene = 13;

    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(23);
    text("You May Not Ask Any Further Questions -\n                   Not Unless You Please\n The Spirits And Prove Yourself Worthy\n                         Of More Answers", 15, 50);
    

//How Do I Do That?
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(102, 363, 200, 30);
    textSize(20);
    fill(239, 214, 255, 80);
    text("Oh... How Do I Do That?", 112, 385);
    


};

//Truly, Mustn't ask too many questions (aftr 2nd Q)
var drawScene14 = function() {
    currentScene = 14;
    
    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(25);
    text("                                  Truly, \nOne Mustn't Ask Too Many Questions", 15, 50);

    //Shadowy reflection things
    fill(143, 143, 143, 10);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);


    //Ask Anyway
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(136, 363, 120, 30);
    textSize(20);
    fill(239, 214, 255, 80);
    text("Ask Anyway", 150, 385);

};

//How to please the spirits 
var drawScene15 = function() {
    currentScene = 15;
    
    
    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(23);
    text("You Must Find The Hidden Question\n         And Decipher Its Meaning... \n Only Then Will You Know The Truth", 40, 50);
    
    

//No thanks/Accept
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(56, 333, 100, 50);
    textSize(18);
    fill(239, 214, 255, 80);
    text("     Actually, \nNo Thank You", 236, 355);
    textSize(20);
    noFill();
    rect(233, 333, 102, 50);
    fill(239, 214, 255, 80);
    text("Challenge \n Accepted", 65, 355);



};

//Challenge Search
var drawScene16 = function() {
    currentScene = 16;
    
    drawBackdrop();
    //By No Means Am I Completely Hidden... Just A Part Of Me
    fill(239, 214, 255, 120);
    textSize(23);
    text("By No Means Am I Completely Hidden...\n                          Just A Part Of Me", 20, 60);

    fill(0, 0, 0, 5);
    textSize(60);
    text("8", 183, 225);
    
    fill(255, 255, 255, 200);
    ellipse(random(165, 230), random(160, 240), 5, 5);
    ellipse(random(165, 230), random(160, 240), 2, 2);
    ellipse(random(165, 230), random(160, 240), 5, 5);
    fill(255, 255, 255, 100);
    ellipse(random(165, 230), random(160, 240), 3, 3);
    ellipse(random(165, 230), random(160, 240), 2, 2);
    ellipse(random(165, 230), random(160, 240), 5, 5);
    ellipse(random(165, 230), random(160, 240), 3, 3);
    

};

//Decipher Page
var drawScene17 = function() {
    currentScene = 17;
    drawBackdrop();
    
    fill(239, 214, 255, 200);
    textSize(30);
    text("The Spirits Say...", 101, 80);
    
    fill(0, 0, 0, 100);
    rect(0, 0, 400, 400);

    fill(239, 214, 255, 200);
    textSize(15);
    text("              No Mgiac Eghit Blal Is Cletompe Wtohuit It's Ehgit - \n                    As Srue As Ppolee Wsih To Konw Tehir Ftae \n       But Wiht Cmtepour Grnteaeed Asrwens, Can One Be Srue \n      Taht Tehse Are The Anwerss Taht Wree Benig Lkooed For? \nPraphes The Tnihg To Do Now, Is Not To Ask Funtroe At Rdonam \n                     Form No Less, An Uwkonnn Sriipt Or Ptanhom \n                                 But, Arlghit!  If You Msut Pcoeerd -\n                            Psleae Do This Avdcie Of Mnie Heed: \n          One Slhuod Srcaeh Whtiin Oeesnlf For The Ture Ftcas \n                 Not In A Bule-Lit Srecen Sthreeatd Whit Ckcras.", 12, 125);
    
    /**
    
    No Mgiac Eghit Blal Is Cletompe Wtohuit It's Ehgit - \n
    As Srue As Ppolee Wsih To Konw Tehir Ftae \n
    But Wiht Cmtepour Grnteaeed Asrwens, Can One Be Srue \n
    Taht Tehse Are The Anwerss Taht Wree Benig Lkooed For? \n
    Praphes The Tnihg To Do Now, Is Not To Ask Funtroe At Rdonam \n
    Form No Less, An Uwkonnn Sriipt Or Ptanhom \n
    But, Arlghit - If You Msut Pcoeerd \n
    Psleae Do This Avdcie Of Mnie Heed: \n
    One Slhuod Srcaeh Whtiin Oeesnlf For The Ture Ftcas \n
    Not In A Bule-Lit Srecen Sthreeatd Whit Ckcras. \n
    
    
    **/ //The above text again
    
    
    
    //Understand
        noFill();
        strokeWeight(3);
        stroke(239, 214, 255, 80);
        rect(136, 363, 120, 30);
        textSize(20);
        fill(239, 214, 255, 80);
        text("I Understand", 145, 385);
        
    //Don't Understand
        noFill();
        strokeWeight(3);
        stroke(239, 214, 255, 80);
        rect(115, 326, 160, 30);
        textSize(20);
        fill(239, 214, 255, 80);
        text("I Don't Understand", 120, 350);
    

};

//Next round of questions... what is your question (FINAL QUESTION)
var drawScene18 = function() {
    currentScene = 18;
    
    background(194, 255, 222);
    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(30);
    text("Very Well, Ask Away -", 68, 60);
    textSize(15);
    text("However, This Will Be Your Final Question:\n                              Choose Wisely", 65, 80);
    
    //I have chosen my question
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(100, 363, 200, 30);
    textSize(17);
    text("I Have Chosen My Question", 107, 385);

    
    noStroke();
    
    
    
    
};

//The answer to the new questions --- THERE IS AN ELSE{} IN HERE
var drawScene19 = function() {
    currentScene = 19;
    
    background(194, 255, 222);
    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(30);
    text("The Spirits Say...", 101, 80);

    //Shadowy reflection things
    fill(143, 143, 143, 10);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    
    // ANSWERS TO FINAL QUESTION
    
    fill(87, 11, 87, 0 + visibility4);
    
    
    
    if (randomness4 === 11) {
        textSize(15);
        text(answers[11], 165, 200);
    }//That could happen
    
    
    else if (randomness4 === 13) {
        textSize(13);
        text(answers[13], 165, 190);
    }
    
    else {
            textSize(15);
            text(answers[12], 172, 200);
            fill(239, 214, 255, 120);
            textSize(16);
            text("                                    Hmmm,\nPerhaps They Were Not Pleased Afterall", 70, 320);
    } //Bored <<<---------THERE IS AN ELSE{} HERE
    

visibility4++;
    

//No other questions
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(102, 363, 200, 30);
    textSize(20);
    fill(239, 214, 255, 80);
    text("I Guess That's All Then", 110, 385);
};

//Departure
var drawScene20 = function() {
    currentScene = 20;
    
    //With All Your Questions Answered, \n It Is Now Time For You To Depart
    drawBackdrop();
    fill(239, 214, 255, 120);
    textSize(25);
    text("With All Your Questions Answered, \n  It Is Now Time For You To Depart", 30, 60);

    //Shadowy reflection things
    fill(143, 143, 143, 10);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 20, 20);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 30, 30);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);
    ellipse(random(120, 270), random(100, 300), 10, 10);


    //Goodbye
    noFill();
    strokeWeight(3);
    stroke(239, 214, 255, 80);
    rect(130, 363, 140, 30);
    textSize(20);
    fill(239, 214, 255, 80);
    text("Farewell, Spirits", 135, 385);


};


                                        /**THE ANIMATION**/

draw = function() {
     
     if (currentScene === 6) { 
        drawScene6();
     }
     
     if (currentScene === 9) {
         drawScene9();
         
     }
     
    if (currentScene === 7) {
        drawScene7();
    }
    
    if (currentScene === 11){
        drawScene11();
    }
    
    if (currentScene === 12) {
        drawScene12();
    }
     
    if (currentScene === 14) {
        drawScene14();
    } 
    
    if (currentScene === 16) {
        drawScene16();
    }
    
    if (currentScene === 19) {
        drawScene19();
    }
    
    if (currentScene === 20) {
        drawScene20();
    }
    
}; //A bunch of if() statements

                                        /**INTERACTION**/

mouseClicked = function() {
    
    if (currentScene === 1 && mouseY > 250) {
        drawScene2();
        
    } //If it is opening scene and click, go to hmm scene
    
    else if (currentScene === 2 && mouseY > 250) {
        drawScene3();
    } //If it is hmm scene and click, go to true? scene
    
    else if (currentScene === 3 && mouseX > 60 && mouseX < 140 && mouseY > 345 && mouseY         < 380) {
        drawScene4();
    } //If answer yes, go to ask question scene
    
    else if (currentScene === 3 && mouseX > 250 && mouseX < 335 && mouseY > 345 && mouseY         < 380) {
        drawScene5();
    } //If no questions to ask, go to other scene
    
    else if (currentScene === 4 && mouseX > 100 && mouseX < 300 && mouseY > 363 && mouseY <         393) {
        drawScene6();
    } // Once question has been asked, goes to the answer to that question
    
    else if (currentScene === 6 && mouseX > 102 && mouseX < 302 && mouseY > 363 && mouseY <         393) {
        drawScene7();
    }// Shouldn't ask too many questions
    
    else if (currentScene === 7 && mouseX > 102 && mouseX < 302 && mouseY > 363 && mouseY <         393) {
        
        drawScene11();
    }// 2nd question
    
    else if (currentScene === 11 && mouseX > 102 && mouseX < 302 && mouseY > 363 && mouseY <         393) {
        
        drawScene14();
    }// Truly shouldn't ask too mnay questions
    
    else if (currentScene === 14 && mouseX > 102 && mouseX < 302 && mouseY > 363 && mouseY <         393) {
        
        drawScene12();
    }// 3rd question
    
    else if (currentScene === 8 && mouseX > 102 && mouseX < 302 && mouseY > 363 && mouseY <         393) {
        drawScene9();
    }// Understand
    
    else if (currentScene === 17 && mouseX > 102 && mouseX < 302 && mouseY > 363 && mouseY <         393) {
        drawScene18();
    }// Understand in challenge decipher
    
    else if (currentScene === 12 && mouseX > 102 && mouseX < 302 && mouseY > 363 && mouseY <         393) {
        drawScene13();
    }// No more questions unless --> to QUEST
   
   else if (currentScene === 13 && mouseX > 102 && mouseX < 302 && mouseY > 363 && mouseY <         393) {
        drawScene15();
    }// Describes QUEST
   
   
   else if (currentScene === 15 && mouseX > 233 && mouseX < 335 && mouseY > 333 && mouseY <         383) {
        drawScene5();
    }// No Thank You ---> leave scene
   
   else if (currentScene === 5 && mouseX > 152 && mouseX < 242 && mouseY > 363 && mouseY <         393) {
        drawScene9();
    }// Goes to the close
    
    else if (currentScene === 16 && mouseX > 185 && mouseX < 215 && mouseY > 175 && mouseY <         235) {
        drawScene17();
        
    }// Finding the 8 of the ball --> goes to decipher page
    
    else if (currentScene === 15 && mouseX > 56 && mouseX < 156 && mouseY > 333 && mouseY <         383) {
        drawScene16();
    }// Challenge accepted
    
    else if (currentScene === 17 && mouseX > 115 && mouseX < 275 && mouseY > 326 && mouseY <         356) {
        drawScene8();
    }// Don't Understand (deciphering) ---> spirits need rest
    
    else if (currentScene === 18 && mouseX > 102 && mouseX < 302 && mouseY > 363 && mouseY <         393) {
        
        drawScene19();
    }// FINAL QUESTION
    
    else if (currentScene === 19 && mouseX > 130 && mouseX < 270 && mouseY > 363 && mouseY <         393) {
        drawScene20();
    }// Departure/farewell
    
    else if (currentScene === 20 && mouseX > 102 && mouseX < 302 && mouseY > 363 && mouseY <         393) {
        drawScene9();
    }// Close again
    
    
                                    else if (currentScene === 9) {
                                        Program.restart();
                                    }// Restarts the program
                                    
                                    
                            else { cursor(HAND); } // Look! An else{} !!
                                    
                                    
   
}; // A bunch of if() and else if() statements, plus a bonus else{}

mouseOver = function() {
    if (currentScene === 10) {
        drawScene1();
    }// Opening
    
    
};


                                           /**OTHER**/


                                          drawScene10();
                                          
                                          
//   ^ Individual scenes can be looked at directly from here in the fashion shown above ^



