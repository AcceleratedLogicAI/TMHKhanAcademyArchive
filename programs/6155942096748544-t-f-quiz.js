/******************************************************************************************************************************************************************************
* It's been a year or two atleast since I've last been active on Khan Academy.
*
* I decided to get back on after awhile and make a program.
*
* This is a T/F quiz about some interesting things that you may have not known.
*
* If you have any more interesting facts that you would like to tell me about and add to the program then please let me know below in the comments.
*
* I hope you have fun with this program and make sure to let me know what your scores are at the end.
*
* Thanks!
*
* Thanks!
*
* Thanks!
*
* Thanks!
* 
* Here is a Link to my subpage: https://www.khanacademy.org/computer-programming/greenleafstudio-sub-page/4725116519677952 
******************************************************************************************************************************************************************************/
var questions = ["GreenLeafStudio is back", "The NFL team in Washington DC is called the Washington Redskins", "There are 219 episodes of F.R.I.E.N.D.S out right now", "The Tampa Bay Buccaneers won the superbowl in 2021", "We landed on the moon for the first time on June 20, 1969", "404 is an error message meaning that the internet is down.", "Muscles make up 30-50% of our body weight", "Our body is about 80% water.", "The author of Harry Potter was J. K. Rowling.", "As of May 14, 2021, the humans beaten the amount of ants on Earth", "Beyblades were made in China", "Federal Minimum wage is $7.25 per hour", "Addison Rae is 20 years old", "The salary of a president is $500,000", "Clouds cover up 67% of the Earth at any time", "Carrots help with your eyesight", "The average person in the US spends about two weeks of their life waiting for the red light to turn green", "Turkeys can fly", "Saturn has 7 rings", "The sweet potato is very closely related to the potato.", "France won the world cup in 2020", "Domesticated cats don't have night vision.", "Xbox has sold over 2.8 million consoles", "The Star Wars movies were released in order 1, 2, 3, 4, 5 and 6.", "Birthdays are good for you; the more birthdays you have, the longer you live.", "Nike originally wanted to call its company Dimension 6.", "The Panthers won the superbowl in 2016", "M&M stands for mars and moordale", "The Great Wall of China is longer than the distance from London to Bejing", "The only thing stronger than spider's silk is steel.", "If you touch a baby bird, the mother will reject it from that point on.", "Math isn't short for mathematics.", "Ss is short for screenshot", "Michael Jackson had a sister who also sang, named Jennifer.", "Part of April is in winter.", "Carbon dioxide is worse for our atmosphere than methane.", "Khan Academy is terrible", "You are awesome"];
{
    var answers = [true, false, false, true, false, false, true, true, true, false, false, true, true, false, true, false, true, false, true, false, false, false, true, false, true, true, false, false, true, false, false, false, true, false, false, true, false, true];
}

var questionOn = 0;
var gameState = "mainscreen";
var answer = "";
var timer = 10;
var timer2 = 75;
var needsReseting = false;
var score = 0;
textAlign(CENTER, BOTTOM);

var checkMark = function(x, y) {
    
    stroke(0, 255, 0);
    strokeWeight(20);
    line(x, y, x+18, y+15);
    line(x+54, y-34, x+18, y+15);
    
};

var bigX = function(x, y) {
    
    stroke(255, 0, 0);
    strokeWeight(20);
    line(x, y, x+36, y+42);
    line(x+36, y, x, y+42);
    
};

var mainMenu = function() {
   
    background(255, 255, 255);
    
    checkMark(174, 78);
    bigX(182, 162);
    
    fill(0, 0, 0);
    textSize(62);
    text("TRUE", 200, 103);
    text("FALSE", 200, 218);
    text("?", 200, 299);
    textSize(29);
    text("or", 200, 142);
    
    noStroke();
    if(mouseX >= 100 && mouseX <= 300 && mouseY >= 312 && mouseY <= 365) {
        fill(0, 187, 255);
        cursor(HAND);
        if(mouseIsPressed) {
            gameState = "quizmode";
        }
    } else {
        cursor(ARROW);
        fill(0, 213, 255);
    }
    rect(100, 312, 200, 53, 10);
    fill(0, 0, 0);
    textSize(30);
    text("Play", 200, 354);
    
};

var quizMode = function() {
    
    if(needsReseting) {
        timer2 = 50;
        needsReseting = false;
    }
    cursor(ARROW);
    timer--;
    background(255, 255, 255);
    fill(0, 0, 0);
    textSize(25);
    text(questions[questionOn], 34, 11, 334, 400);
    
    checkMark(175, 275);
    bigX(182, 318);
    noStroke();
    
    fill(0, 0, 0);
    if(mouseX >= 156 && mouseX <= 156+87 && mouseY >= 257 && mouseY <= 257+20 && answer === "") {
        textSize(45);
        cursor(HAND);
        if(mouseIsPressed) {
            answer = true;
        }
    } else {
        textSize(36);
    }
    if(answer) {
        textSize(45);
    }
    text("TRUE", 200, 288);
    if(mouseX >= 151 && mouseX <= 151+98 && mouseY >= 330 && mouseY <= 330+20 && answer === "") {
        textSize(45);
        cursor(HAND);
        if(mouseIsPressed && timer < 0) {
            answer = false;
        }
    } else {
        textSize(36);
    }
    if(answer === false) {
        textSize(45);
    }
    text("FALSE", 200, 360);
    
    if(answer === answers[questionOn]) {
        timer2--;
        fill(0, 255, 0, 100);
        rect(0, 0, width, height);
        fill(0, 0, 0);
        textSize(50);
        text("Correct!", 200, 226);
        if(timer2 < 0) {
            score++;
            if(questionOn === questions.length-1) {
                gameState = "endscreen";
            } else {
                questionOn++;
                answer = "";
            }
            needsReseting = true;
        }
    }
    if(answer !== answers[questionOn] && answer !== "") {
        timer2--;
        fill(255, 0, 0, 100);
        rect(0, 0, width, height);
        fill(0, 0, 0);
        textSize(50);
        text("Incorrect!", 200, 226);
        if(timer2 < 0) {
            if(questionOn === questions.length-1) {
                gameState = "endscreen";
            } else {
                questionOn++;
                answer = "";
            }
            needsReseting = true;
        }
    }
    
};

var endScreen = function() {
    
    background(255, 255, 255);
    textSize(31);
    fill(0, 0, 0);
    text("Your final score was\n" + score + " out of " + questions.length + ".\nThat's " + round(score/questions.length*100) + "%!", 200, 134);
    if(round(score/questions.length*100) >= 75) {
        text("Great job!", 200, 170);
    }
    
    noStroke();
    if(mouseX >= 100 && mouseX <= 300 && mouseY >= 194 && mouseY <= 194+53) {
        fill(0, 187, 255);
        cursor(HAND);
        if(mouseIsPressed) {
            gameState = "mainscreen";
            questionOn = 0;
            answer = "";
            timer = 10;
            timer2 = 75;
            needsReseting = false;
            score = 0;
        }
    } else {
        cursor(ARROW);
        fill(0, 213, 255);
    }
    rect(100, 194, 200, 53, 10);
    fill(0, 0, 0);
    textSize(30);
    text("Play Again", 200, 236);
    imageMode(CENTER);
    image(getImage("avatars/old-spice-man"), 200, 323, 100, 100);
    
};

var x = -300;
var y = 200;
var s = 0;
var s2 = 0;
var t = 200;
var t2 = 170;
var ty = 0;
var ty2 = 0;
var r = 0;

var draw = function() {
    textAlign(CENTER, BOTTOM);
        if(s > 6) {
            s2+=0.3;    
        }
        if(t > 0 && s2 > 30) {
            t-=3;    
        }
        if(t2 < 360 && t < 90) {
            t2+=3;
        }
        if(x < 195 && t2 > 350) {
            x+=10;
            ty-=0.6;
            ty2+=1.1;
        }
        if(s2 > 100) {
            noStroke();
            fill(0, 0, 0, r);
            rect(0, 0, width, height);
            r+=2;
        }
        if(r > 255) {
            gameState = "mainscreen";
        }
     if(gameState === "mainscreen") {
        mainMenu();
    } else if (gameState === "quizmode") {
        quizMode();
    } else {
        endScreen();
    }
};
