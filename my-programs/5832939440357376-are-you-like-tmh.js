
/**
**/


var questionos = 11;
var ho = 0;
var clicked = false;
var scene = 0;

textAlign(CENTER);
var outLineText = function(message, x, y, sizo){
    var realY = y;
    textSize(sizo + 1);
    fill(255, 255, 255);
    text(message, x, realY);
    textSize(sizo);
    fill(0, 0, 0);
    text(message, x, realY);
};

/*gradient function by Chickenfarmer2009*/
/*^^^^^^^^DO NOT DELETE THIS^^^^^^^^^^*/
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
    gradient(x, y, w, h, color(209, 102, 102), color(161, 161, 161), 'right');
    noFill();
    stroke(0, 30, 71);
    strokeWeight(10);
    rect(x, y, w, h, 5);
    outLineText(message, x + w / 2, y + h / 1.5, siz);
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
textFont(createFont("Comic Sans"));
draw = function() {
    gradient(0, 0, 400, ho, color(235, 235, 235), color(92, 2, 2));
    switch(scene){
        case 0:
            outLineText("Are you like \nTMH", 200, 50, 40);
            button(100, 200, 200, 100, 'right', "Find Out", 50);
        break;
        case 1:
            outLineText("Out of the choices below, \nwhat is your favorite color?", 200, 60, 30);
            button(10, 200, 150, 80, 'right', "Blue", 30);
            button(230, 200, 150, 80, 'wrong', "Red", 30);
            button(10, 300, 150, 80, 'wrong', "Black", 30);
            button(230, 300, 150, 80, 'wrong', "Do I care?", 30);
        break;
        case 2:
            outLineText("Favorite animal?", 200, 70, 40);
            button(10, 200, 150, 80, 'wrong', "Cat", 30);
            button(230, 200, 150, 80, 'right', "Rutabaga", 30);
            button(10, 300, 150, 80, 'wrong', "Chicken", 30);
            button(230, 300, 150, 80, 'wrong', "Fish", 30);
        break;
        case 3:
            outLineText("Out of the choices, \nwhat's your favorite video game?", 200, 60, 27);
            button(10, 200, 150, 80, 'wrong', "Minecraft", 30);
            button(230, 200, 150, 80, 'right', "Rocket League", 27);
            button(10, 300, 150, 80, 'wrong', "Para-Maniac", 30);
            button(230, 300, 150, 80, 'wrong', "Fortnite", 30);
        break;
        case 4:
            outLineText("What's your favorite KA genre?\n(Out of those below)", 200, 60, 29);
            button(10, 200, 150, 80, 'wrong', "Platformer", 30);
            button(230, 200, 150, 80, 'right', "Meme", 30);
            button(10, 300, 150, 80, 'wrong', "Dodge game", 25);
            button(230, 300, 150, 80, 'wrong', "Graphic", 30);
        break;
        case 5:
            outLineText("Favorite food?", 200, 60, 40);
            button(10, 200, 150, 80, 'right', "Lasanga", 30);
            button(230, 200, 150, 80, 'wrong', "Pizza", 30);
            button(10, 300, 150, 80, '<a></a>', "Ramen", 30);
            button(230, 300, 150, 80, 'wrong', "Chicken lol", 27);
        break;
        case 6:
            outLineText('Say, "Never Mess With TMH"📸', 200, 60, 40);
            button(10, 200, 150, 80, 'wrong', "Whaaaa?", 30);
            button(230, 200, 150, 80, 'wrong', "Why", 22);
            button(10, 300, 150, 80, 'right'," NEVER!", 20);
            button(230, 300, 150, 80, 'wrong', "NO", 24);
        break;
        case 7:
            outLineText("Best superpower?", 200, 60, 40);
            button(10, 200, 150, 80, 'wrong', "Speed", 30);
            button(230, 200, 150, 80, 'wrong', "Telekinesis", 27);
            button(10, 300, 150, 80, 'right', "Future Prediction", 20);
            button(230, 300, 150, 80, 'wrong', "Mind reading", 25);
        break;
        case 8:
            outLineText("Favorite Pokemon)", 200, 60, 26);
            button(10, 200, 150, 80, 'wrong', "Pikachu", 30);
            button(230, 200, 150, 80, 'wrong', "Clefairy", 30);
            button(10, 300, 150, 80, 'right', "Arceus", 30);
            button(230, 300, 150, 80, 'wrong', "What that?", 27);
        break;
        case 9:
            outLineText("Favorite drink?", 200, 60, 40);
            button(10, 200, 150, 80, 'wrong', "Clouds", 30);
            button(230, 200, 150, 80, 'wrong', "Prime", 30);
            button(10, 300, 150, 80, 'right', "Milk", 30);
            button(230, 300, 150, 80, 'wrong', "Apple Juice", 27);
        break;
        case 10:
            outLineText("Favorite fruit?", 200, 60, 40);
            button(10, 200, 150, 80, 'wrong', "Banana", 30);
            button(230, 200, 150, 80, 'right', "Watermelon", 25);
            button(10, 300, 150, 80, 'wrong', "Apple", 30);
            button(230, 300, 150, 80, 'wrong', "Lemon", 27);
        break;
        case 11:
            outLineText("Favorite school subject?\n(Besides Programming]", 200, 60, 40);
            button(10, 200, 150, 80, 'wrong', "Math", 30);
            button(230, 200, 150, 80, 'wrong', "Grammar", 28);
            button(10, 300, 150, 80, 'right', "Science", 30);
            button(230, 300, 150, 80, 'wrong', "History", 27);
        break;
        case 12:
            outLineText("You are " + round(questionos / 11 * 100) + "% \nlike \nChickenfarmer2009!", 200, 150, 40);
        
    }
    if(ho < 400){
        ho += 5;
    }
    clicked = false;
};