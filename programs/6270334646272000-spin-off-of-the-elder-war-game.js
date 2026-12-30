/**

**/

/**
 * Votes Log
 * 9/20/24: 21 VOTES
**/
// Started 9/12/24
// General Vars
var scene = 0;
var mathInterest = 0;
var englishInterest = 0;
var historyInterest = 0;
var scienceInterest = 0;

/** Important Functions **/


var Btn = function(x, y, w, h, goToScene, r, g, b, textR, textG, textB, textS, t, xOffset){
    
this.x = x;
this.y = y;
this.w = w;
this.h = h;
this.goToScene = goToScene;
this.r = r;
this.g = g;
this.b = b;
this.t = t;



Btn.prototype.click = function() {
    if (mouseIsPressed && mouseX >= this.x && mouseX <= this.x + this.w && mouseY <= this.y + this.h && mouseY >= this.y){
   scene = this.goToScene;
}
};

Btn.prototype.draw = function() {
    textMode(CENTER);
    noStroke();
    fill(r, g, b);
    rect(this.x, this.y, this.w, this.h);
    fill(textR, textG, textB);
    textSize(textS);
    text(t, x + xOffset, y + (h/2)+(textS/4));
};

};

var InterestBtn = function(x, y, w, h, r, g, b, textS, t){
    
this.x = x;
this.y = y;
this.w = w;
this.h = h;
this.r = r;
this.g = g;
this.b = b;
this.t = t;


InterestBtn.prototype.draw = function() {
        if (mouseIsPressed && mouseX >= this.x && mouseX <= this.x + this.w && mouseY <= this.y + this.h && mouseY >= this.y){
            switch(this.t){
        case "Math":
            mathInterest++;
            break;
        case "English":
            englishInterest++;
            break;
        case "History":
            historyInterest++;
            break;
        case "Science":
            scienceInterest++;
            break;
        
    }
}
    textMode(CENTER);
    noStroke();
    fill(r, g, b);
    rect(this.x, this.y, this.w, this.h);
    fill(0, 0, 0);
    textSize(textS);
    text(t, 20, 20);
    
};

};

var quizScene = function(text1, text2, text3, text4){
this.text1 = text1;
this.text2 = text2;
this.text3 = text3;
this.text4 = text4;

quizScene.prototype.draw = function() {

// Making the Buttons
var MathInterest = new InterestBtn(100, height/2, 200, 50, 73, 109, 231, 0, 0, 0, 50, this.text1);

var EnglishInterest = new InterestBtn(400, height/2, 200, 50, 73, 109, 231, 0, 0, 0, 50, this.text2);

var HistoryInterest = new InterestBtn(100, 400, 200, 50, 73, 109, 231, 0, 0, 0, 50, this.text3);

var ScienceInterest = new InterestBtn(400, 400, 200, 50, 73, 109, 231, 0, 0, 0, 50, this.text4);

// Making Each One
MathInterest.draw();

EnglishInterest.draw();

HistoryInterest.draw();

ScienceInterest.draw();
};
};


/** Calling Functions **/
// Play Button var in the first Screen
var playButton = new Btn(width/2 - 100, height/2 - 200, 200, 50, 1, 73, 109, 231, 0, 0, 0, 50, "Play", 55);  

var quiz1 = new quizScene(20, 20, 20, 20);

draw = function() {
    if (scene === 0){
    background(184, 184, 184);
    // Play button
    playButton.click();
    playButton.draw();
    }
    
    // Scene 1: Quiz
    if (scene === 1){
    background(255, 255, 255);
    quiz1.draw();

    }
    

};
