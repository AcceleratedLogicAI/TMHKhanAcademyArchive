/** This program is just for fun. Originally by Chickenfarmer2009. To get in the ranking list select the choices you really like.**/

//Let me know how much you are like me in the T&T


/**CHECK OUT (my sister's one) -
*https://www.khanacademy.org/computer-programming/are-you-like-labeeba-maryam/5324297301835776
**/

/**RANKINGS of the Ajwad Ibraaheem alikes:
 
True #1: Ajwad Ibraaheem 100%

#2: CodeNinja12 47%, DakotaLaughery 47%

#3: Labeeba Maryam 42% (she's my sister.), RomanStarCoder ⭐ 42%, Lily 42%, moocho brazos🌻✝️ 42%,
TheMessenger 42%

#4: Anas 'Abdullaah 37% (he's my 1st brother.), Avonlea Brickman 37%

#5: Chickenfarmer2009 32%, The Multiverse Hero 32%, I Need Sleep 32%, AmethystSky 32%, ℂ𝕠𝕠𝕜𝕚𝕖 32%

#6: sugarnlight 26%, NL 26%, ▪Dipper98▪ 26%, 义光 26%

#7:🔥 HolyGirlSing2010🔥 21%, BoazonDaCat 21%, mr mishmash 21%

#8: Stellar 16%, Saalih 'Abdurrahmaan: 16% (he's my 2nd brother, also he have no account Lol! cos he is just 7)

#9: SwankyMan 11%, Panda15 11%

**/


var questionos = 19;
var ho = 0;
var clicked = false;
var scene = 0;

textAlign(CENTER);
var outLineText = function(message, x, y, sizo){
    var realY = y;
    textSize(sizo + 1);
    fill(128, 196, 164);
    text(message, x, realY);
    textSize(sizo);
    fill(43, 87, 34);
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
    gradient(x, y, w, h, color(206, 235, 205), color(66, 130, 74), 'right');
    noFill();
    stroke(26, 110, 46);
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
textFont(createFont("fantasy"));
draw = function() {
    gradient(0, 0, 400, ho, color(43, 255, 230), color(10, 120, 135));
    switch(scene){
        case 0:
            outLineText("Are you like \nAjwad Ibraaheem?", 200, 50, 40);
            button(109, 200, 187, 77, 'right', "Let's Find Out", 28);
        break;
        case 1:
            outLineText("What is your favorite color\nfrom here?", 200, 60, 30);
            button(10, 200, 150, 80, 'wrong', "Turqiouse", 25);
            button(230, 200, 150, 80, 'wrong', "White", 25);
            button(10, 300, 150, 80, 'right', "Cyan", 25);
            button(230, 300, 150, 80, 'wrong', "Royal Blue", 25);
        break;
        case 2:
            outLineText("And your favorite animal?", 200, 70, 35);
            button(10, 200, 150, 80, 'right', "Lion", 30);
            button(230, 200, 150, 80, 'wrong', "Chicken", 30);
            button(10, 300, 150, 80, 'wrong', "Tiger", 30);
            button(230, 300, 150, 80, 'wrong', "Cat", 30);
        break;
        case 3:
            outLineText("Out of the choices, what's your\nmost favorite Game?", 200, 60, 30);
            button(10, 200, 150, 80, 'wrong', "Call of Duty", 25);
            button(230, 200, 150, 80, 'wrong', "FIFA 22", 30);
            button(10, 300, 150, 80, 'wrong', "Minecraft", 30);
            button(230, 300, 150, 80, 'right', "Endless Sky", 30);
        break;
        case 4:
            outLineText("What's your favorite KA genre?\n(Out of those below)", 200, 60, 29);
            button(10, 200, 150, 80, 'right', "Platformer", 30);
            button(230, 200, 150, 80, 'wrong', "RPG", 30);
            button(10, 300, 150, 80, 'wrong', "Dodge game", 25);
            button(230, 300, 150, 80, 'wrong', "Graphic", 30);
        break;
        case 5:
            outLineText("Favorite food?", 200, 60, 40);
            button(10, 200, 150, 80, 'wrong', "Pizza", 30);
            button(230, 200, 150, 80, 'wrong', "Schnitzel", 30);
            button(10, 300, 150, 80, 'right', "Burger", 30);
            button(230, 300, 150, 80, 'wrong', "Kabab", 27);
        break;
        case 6:
            outLineText('Say, "Lemons cool!!"', 200, 60, 30);
            button(10, 200, 150, 80, 'wrong', "don't wanna say", 20);
            button(230, 200, 150, 80, 'wrong', "What?", 22);
            button(10, 300, 150, 80, 'right', "Lemon's cool!!", 20);
            button(230, 300, 150, 80, 'wrong', "Blah Blah.", 24);
        break;
        case 7:
            outLineText("Favorite football player [soccer]\n(If you've never watched soccer\njust pick a random one)", 200, 60, 26);
            button(10, 200, 150, 80, 'wrong', "Andrea Pirlo", 25);
            button(230, 200, 150, 80, 'wrong', "Davor Šuker", 25);
            button(10, 300, 150, 80, 'wrong', "Michael Ballack", 20);
            button(230, 300, 150, 80, 'right', "Raul Gonzalez", 23);
        break;
        case 8:
            outLineText("Your favorite soda-drink?", 200, 60, 30);
            button(10, 200, 150, 80, 'wrong', "Not really..", 30);
            button(230, 200, 150, 80, 'wrong', "Fanta", 30);
            button(10, 300, 150, 80, 'right', "Coca Cola", 30);
            button(230, 300, 150, 80, 'wrong', "Sprite", 30);
        break;
        case 9:
            outLineText("Favorite fruit?", 200, 60, 40);
            button(10, 200, 150, 80, 'wrong', "Banana", 30);
            button(230, 200, 150, 80, 'right', "Watermelon", 25);
            button(10, 300, 150, 80, 'wrong', "Apple", 30);
            button(230, 300, 150, 80, 'wrong', "Grape", 27);
        break;
        case 10:
            outLineText("Favorite sweet food?", 200, 60, 40);
            button(10, 200, 150, 80, 'wrong', "Custard", 30);
            button(230, 200, 150, 80, 'wrong', "Ice Cream", 28);
            button(10, 300, 150, 80, 'wrong', "Doughnut", 30);
            button(230, 300, 150, 80, 'right', "Cake", 27);
        break;
        case 11:
            outLineText("From the choices below, \nwho is your favorite actor?", 200, 60, 30);
            
            outLineText("(I like all of them, though! One is most favorite)", 200, 131, 20);
            button(10, 200, 150, 80, 'wrong', "Arnold Schwarzenegger", 16);
            button(230, 200, 150, 80, 'wrong', "Sean Connery", 24);
            button(10, 300, 150, 80, 'right', "Harrison Ford", 24);
            button(230, 300, 150, 80, 'wrong', "Chris Evans", 24);
        break;
        case 12:
            outLineText("Favorite school subject?\n[Besides Programming]", 200, 60, 40);
            button(10, 200, 150, 80, 'wrong', "Math", 30);
            button(230, 200, 150, 80, 'wrong', "Grammer", 28);
            button(10, 300, 150, 80, 'right', "Science", 30);
            button(230, 300, 150, 80, 'wrong', "History", 27);
        break;
        case 13:
            outLineText("Out of the choices, what's your\nmost favorite country in Soccer?", 200, 60, 30);
            button(10, 200, 150, 80, 'right', "Spain", 30);
            button(230, 200, 150, 80, 'wrong', "Italy", 30);
            button(10, 300, 150, 80, 'wrong', "Germany", 30);
            button(230, 300, 150, 80, 'wrong', "Croatia", 30);
        break;
        case 14:
            outLineText("Which princess is the fairest?", 200, 60, 30);
            button(10, 200, 150, 80, 'wrong', "Aurora", 30);
            button(230, 200, 150, 80, 'wrong', "Snow White", 28);
            button(10, 300, 150, 80, 'right', "Cinderella", 30);
            button(230, 300, 150, 80, 'wrong', "Ariel", 30);
        break;
        case 15:
            outLineText("Your favorite sport?", 200, 60, 40);
            outLineText("(I like two among these, but one is most favorite)", 200, 90, 20);
            button(10, 200, 150, 80, 'wrong', "Tennis", 30);
            button(230, 200, 150, 80, 'wrong', "Basketball", 30);
            button(10, 300, 150, 80, 'wrong', "Cricket", 30);
            button(230, 300, 150, 80, 'right', "Soccer", 30);
        break;
        case 16:
            outLineText("What do you say about Duolingo?", 200, 60, 25);
            button(10, 200, 150, 80, 'wrong', "Good.", 30);
            button(230, 200, 150, 80, 'wrong', "I don't know.", 25);
            button(10, 300, 150, 80, 'right', "Awesome!!!", 28);
            button(230, 300, 150, 80, 'wrong', "Don't tell me!", 25);
        break;
        case 17:
            outLineText("Your favorite musical instrument?", 200, 60, 25);
            button(10, 200, 150, 80, 'wrong', "Piano", 30);
            button(230, 200, 150, 80, 'right', "Guitar", 30);
            button(10, 300, 150, 80, 'wrong', "Accordion", 28);
            button(230, 300, 150, 80, 'wrong', "Violin", 30);
        break;
        case 18:
            outLineText("From the choices below, \nwho is your favorite actress?", 200, 60, 30);
            
            outLineText("(I like all of them, though! One is most favorite)", 200, 131, 20);
            button(10, 200, 150, 80, 'right', "Sandra Bullock", 24);
            button(230, 200, 150, 80, 'wrong', "Zeta Jones", 24);
            button(10, 300, 150, 80, 'wrong', "Sydney Sweeney", 20);
            button(230, 300, 150, 80, 'wrong', "Kelly Preston", 20);
        break;
        case 19:
            outLineText("From the choices below, \nwho is your favorite Bollywood actor?", 200, 60, 23);
            button(10, 200, 150, 80, 'wrong', "Shah Rukh Khan", 20);
            button(230, 200, 150, 80, 'right', "Aamir Khan", 24);
            button(10, 300, 150, 80, 'wrong', "Arjun Rampal", 22);
            button(230, 300, 150, 80, 'wrong', "I don't know", 22);
        break;
        case 20:
            outLineText("From the choices below, \nwho is your favorite Bollywood actress?", 200, 60, 23);        button(10, 200, 150, 80, 'wrong', "I Don't know", 22);
            button(230, 200, 150, 80, 'wrong', "Anushka Sharma", 18);
            button(10, 300, 150, 80, 'right', "Katrina Kaif", 24);
            button(230, 300, 150, 80, 'wrong', "Aishwaria Rai", 22);
        break;
        case 21:
          outLineText("Out of these, which one are you \n better in?", 200, 60, 25);
            button(10, 200, 150, 80, 'wrong', "Drawing", 30);
            button(230, 200, 150, 80, 'wrong', "Writing", 30);
            button(10, 300, 150, 80, 'wrong', "Coding", 30);
            button(230, 300, 150, 80, 'right', "Gaming", 30);
        break;
        case 22:
            outLineText("You are " + round(questionos / 19 * 100) + "% \nlike \nAjwad Ibraaheem!", 200, 150, 40);
        
    }
    if(ho < 400){
        ho += 5;
    }
    clicked = false;
};