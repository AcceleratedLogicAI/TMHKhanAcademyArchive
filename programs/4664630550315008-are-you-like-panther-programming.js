/**
RANKINGS write your score in T&T

Panther Programming ~ 100%
Render ~ 91% wow
LT ~ 82%
Doggie ~ 82%
KhanLearner ~ 72%
Dragon Studios ~ 64%
BorbonBaseball17 ~ 64%
bernicemcd ~ 64%
Graham Brown ~ 64%
Mantis2026 ~ 64%
HappyHelloHi.XD ~ 64%
Torrent Force ~ 55%
Cookie ~ 55% ~ 55%
caca orange 
Rain ~ 45%
goatgirl413 ~ 45%
BookNerdProgramming ~ 45%
TMH ~ 45%
HeavyWeaponsGuy ~ 45%
Sariah 🌹 ~ 45%
Hedwig ~ 45%
Q]Q]Q] ~ 36%
justusscot ~ 36%
Emee 🌸🦋 ~ 36%
Anonymous Racoon ~ 27%
The Stalker (PizzaSkies) ~ 27%
D]D]D {SEE BIO} ~ 27%

**/


var questionos = 11;
var ho = 0;
var clicked = false;
var scene = 0;

textAlign(CENTER);
var outLineText = function(message, x, y, sizo){
    var realY = y;
    textSize(sizo + 1);
    fill(122, 40, 122);
    text(message, x, realY);
    textSize(sizo);
    fill(0, 0, 0);
    text(message, x, realY);
};


var gradient = function(x, y, w, h, start, end, direction){
    //if we don't define direction, it's down by default.
    if(direction === undefined){
        direction = 'down';
    }
    //settings
    noStroke();
    rectMode(CORNER);
    //draw a gradient going down
    if(direction === 'down'){
        for(var i = 0; i < h; i ++){
            var lepo = lerpColor(start, end, i / h);
            fill(lepo);
            rect(x, i + y, w, 1);
        }
    }
    //draw a gradient going right
    if(direction === 'right'){
        for(var i = 0; i < w; i ++){
            var lep = lerpColor(start, end, i / w);
            fill(lep);
            rect(i + x, y, 1, h);
        }
    }
    /**OH NOES STUFF**/
    /*If Oh Noes annoys you, then you don't have to copy this part of the code. I still recomend that you do though. If not, maybe copy the docs as well, lines 6 - 12*/
    if(direction !== 'right' && direction !== 'down' && direction !== undefined){
        throw{
            message: "Uh oh, looks like your direction is not correct. Remember, it has to be 'down', 'right', or you don't have to define it at all."
        };
    }
    if(arguments.length < 6){
        throw{
            message: "Uh oh, you need at least 6 arguments in your gradient function!\nYou need an x, y, width, height, starting color, and ending color!\ngradient(x, y, w, h, start, end, *direction);"
        };
    }
    if(arguments.length > 7){
        throw{
            message: "gradient() takes 6 or 7 arguments, not " + arguments.length + "!"  
        };
    }
};

var button = function(x, y, w, h, type, message, siz){
    gradient(x, y, w, h, color(184, 17, 184), color(139, 8, 214), 'right');
    noFill();
    stroke(224, 47, 77);
    strokeWeight(10);
    rect(x, y, w, h, 5);
    outLineText(message, x + w / 2, y + h / 2.3, siz);
    if(clicked && mouseX > x && mouseY > y && mouseX < x + w && mouseY < y + h){
        if(type !== 'right'){
            questionos --;
        }
        scene ++;
        ho = 0;
    }
};

mouseClicked = function(){
    clicked = true;
};
textFont(createFont("Impact"));
draw = function() {
    gradient(0, 0, 400, ho, color(17, 0, 255), color(0, 255, 170));
    switch(scene){
        case 0:
            outLineText("Are you like \nPanther Programming?", 200, 50, 40);
            button(100, 200, 200, 100, 'right', "  Find \n out", 36);
        break;
        case 1:
            outLineText("Out of the choices below, \nwhat is your favorite sport?", 200, 60, 30);
            button(10, 200, 150, 80, 'wrong', "Football", 30);
            button(230, 200, 150, 80, 'right', "Basketball", 30);
            button(10, 300, 150, 80, 'right', "clay \npidgeons", 30);
            button(230, 300, 150, 80, 'wrong', "Soccer", 30);
        break;
        case 2:
            outLineText("Favorite animal?", 200, 70, 40);
            button(10, 200, 150, 80, 'right', "Funnel web \nspider", 30);
            button(230, 200, 150, 80, 'wrong', "Falcon", 30);
            button(10, 300, 150, 80, 'right', "Therezino\nsaurus", 30);
            button(230, 300, 150, 80, 'wrong', "Blobfish", 30);
        break;
        case 3:
            outLineText("Out of the choices, \nwhat's your favorite type of pet? 5 are right", 200, 60, 27);
            button(10, 200, 150, 80, 'right', "Death adder", 30);
            button(230, 200, 150, 80, 'right', "Carpet python", 27);
            button(10, 300, 150, 80, 'right', "Lace moniter", 30);
            button(230, 300, 150, 80, 'right', "Bull Calf", 30);
        break;
        case 4:
            outLineText("What's your Car company?\n(Out of those below)", 200, 60, 29);
            button(10, 200, 150, 80, 'wrong', "Toyota", 30);
            button(230, 200, 150, 80, 'right', "Tesla", 30);
            button(10, 300, 150, 80, 'wrong', "Lexus", 25);
            button(230, 300, 150, 80, 'wrong', "Mercades", 30);
        break;
        case 5:
            outLineText("Favorite food \n(not including dessert)?", 200, 60, 40);
            button(10, 200, 150, 80, 'right', "Lamb chops", 30);
            button(230, 200, 150, 80, 'right', "Pizza", 30);
            button(10, 300, 150, 80, 'wrong', "Fish eyes", 30);
            button(230, 300, 150, 80, 'wrong', "Boiled cat food", 27);
        break;
        case 6:
            outLineText('favorite type of game?"', 200, 60, 40);
            button(10, 200, 150, 80, 'right',"Taming.io  ", 30);
            button(230, 200, 150, 80, 'wrong', "Fortnite?", 22);
            button(10, 300, 150, 80, 'right', "Goober Dash", 20);
            button(230, 300, 150, 80, 'wrong', "my little pony", 24);
        break;
        case 7:
            outLineText("Best superpower?", 200, 60, 40);
            button(10, 200, 150, 80, 'right', "Spiderman \npowers", 25);
            button(230, 200, 150, 80, 'wrong', "every time you fart a nuke \nhits a random city", 27);
            button(10, 300, 150, 80, 'wrong', "Speed", 30);
            button(230, 300, 150, 80, 'right', "Shape shifting", 25);
        break;
        case 8:
            outLineText("Favorite dog breed?", 200, 60, 26);
            button(10, 200, 150, 80, 'wrong', "Chinese \nCrested", 20);
            button(230, 200, 150, 80, 'right', "Dingo", 25);
            button(10, 300, 150, 80, 'wrong', "Australian \nShepherd", 20);
            button(230, 300, 150, 80, 'right', "Red dawg \n (cattle dog)", 24);
        break;
        case 9:
            outLineText("Favorite youtuber?", 200, 60, 40);
            button(10, 200, 150, 80, 'wrong', "Mr beast", 30);
            button(230, 200, 150, 80, 'wrong', "ssundee", 30);
            button(10, 300, 150, 80, 'right', "Mark\nAdams", 25);
            button(230, 300, 150, 80, 'right', "Capachilli", 20);
        break;
        case 10:
            outLineText("Favorite fruit?", 200, 60, 40);
            button(10, 200, 150, 80, 'wrong', "pumkin", 30);
            button(230, 200, 150, 80, 'wrong', "Capsicum", 25);
            button(10, 300, 150, 80, 'wrong', "Oatmeal XD", 24);
            button(230, 300, 150, 80, 'right', "Tomato", 27);
        break;
        case 11:
            outLineText("Favorite school subject?\n(Besides Programming)", 200, 60, 30);
            button(10, 200, 150, 80, 'right', "Math", 30);
            button(230, 200, 150, 80, 'wrong', "ELA", 28);
            button(10, 300, 150, 80, 'wrong', "Science", 30);
            button(230, 300, 150, 80, 'right', "History", 27);
        break;
        case 12:
            outLineText("You are " + round(questionos / 11 * 100) + "% \nlike \nPanther Programming!\nMy favrite songs\nlook in code at bottom", 200, 150, 40);
        
    }
    if(ho < 400){
        ho += 5;
    }
    clicked = false;
};

//Night ~~ SKZ
