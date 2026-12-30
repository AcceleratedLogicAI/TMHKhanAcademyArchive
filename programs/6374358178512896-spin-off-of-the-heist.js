/**

Note: If you got offended by this program, I am sorry. I tried to make this as kid-freindly as possible by including stereotypical Wild West characters and other things. 

Created by The_Emperor

Name of the program created by TheInfiltrator

Make sure to read the instructions carefully before playing.


Enjoy The Game!!!

Update:
I shortened the wait times.



To Submit Your High Score To The Leaderboards, please Post Your Score And Username In The Tips And Thanks Section With A Spinoff. Please Be Honest and do not cheat. I Will Try To Update Often. Also, Please Report Any Bugs/Glitches That You Found To The Tips And Thanks Section.









If you want, check out my other programs:

Total War Mini Movie
https://www.khanacademy.org/cs/total-war-mini-movie/6260226580021248

Target Shootout
https://www.khanacademy.org/cs/target-shootout/5454355817299968

Zombie Run
https://www.khanacademy.org/cs/zombie-run/4567933354770432







*/



var scene = 0;
var introColour = 100;
var introColour2 = 0;
var introColourChange = 5;
var scan = 0;
var scanTime = 0;
var colour1 = 400;
var colour2 = 400;
var colour3 = 400;
var colour4 = 400;
var colour5 = 400;
var colour6 = 400;
var newsColour = 0;
var news = "3";
var angle = 0;
var timeSet = false;
var StartTime = 0;
var Time = 0;
var cash = 5;
var cashSet = false;
var score = 0;
var moneyGrab = 0;
var bombTime = 0;
var roadX = 0;
var MapMovement = -5;
var obstacleX = 450;
var obstacleChoose = false;
var obstacleType = 0;
var horsex = 30;
var horsey = 200;
var run = false;
var horse1 = 0;
var horse2 = 0;
var legMovement = 5;
var death = false;
var jump = false;
var cactusX = 0;
var coinsGrab = 0;



//highscores
var highScores = ["Jaiden Hudson - 42316","The #17 Canvas Size Proponent  - $32326 ","Ğļ∑ллỳ Μ∑ЃЃι‡‡ - $24071","Charlie - $18890","Noah - $13233","The_Emperor - $12211","mr. smart's assistant - $10176","@rrichards19 - $10103","Future Champion Bronco - $9887", "WeWantRicky - 9220","Ben Lou - $8950"];


//score

score = moneyGrab + coinsGrab;



var dynamite = function(x,y) {
    this.x = x;
    this.y = y;
};



dynamite.prototype.draw = function(x,y) {
    strokeWeight(2);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    rect(this.x + 18,this.y-20,4,30);
    fill(255, 183, 0);
    rect(this.x + 15, this.y - 25,10,10);
    fill(255, 0, 0);
    rect(this.x-5,this.y,20,50);
    rect(this.x + 25,this.y,20,50);
    rect(this.x + 10,this.y + 5,20,50);
    fill(107, 46, 0);
    rect(this.x - 5,this.y + 20,50,10);
};


var bombList = [];



var moneyList = [];



var money = function(x,y) {
  this.x = x;
  this.y = y;
};



money.prototype.draw = function() {
      fill(0, 150, 18);
    strokeWeight(2);
    stroke(0, 0, 0);
    rect(this.x,this.y,30,15);
    fill(0, 0, 0);
    textSize(10);
    text("$",this.x + 15, this.y + 7);
};



if (cashSet === true) {
    for (var c = 0; c < cash; c += 1) {
        moneyList.push = (new money(random(0,360),random(0,-500)));
    }
}


//coins
var coins = function(x,y) {
    this.x = x;
    this.y = y;
};

coins.prototype.draw = function() {
    strokeWeight(3);
    stroke(0, 0, 0);
    fill(255, 242, 0);
    ellipse(this.x,this.y,10,10);
};

var coinsList = [];

for (var c = 0; c < 8; c += 1) {
    coinsList.push(new coins((50 * c), 220));
}



    var Logo = function(x,y) {
    this.x = x;
    this.y = y;
   fill(41, 41, 41);
    strokeWeight(5);
    stroke(21, 255, 0,introColour2);
    ellipse(this.x,this.y,50,50);
    noStroke();

    
    fill(0, 255, 38,introColour2);
    quad(this.x+ 5,this.y-25,this.x+12,this.y-20,this.x+-5,this.y-2,this.x - 15,this.y-5);
    quad(this.x+ 13,this.y+6,this.x+3,this.y+9,this.x+-15,this.y+-6,this.x - 7,this.y-11);
    triangle(this.x-9,this.y+20,this.x+2,this.y+7,this.x+12,this.y+6);
    //created by The_Emperor
    fill(0, 255, 38,introColour2);
    textSize(12);
    text("THE_EMPEROR",this.x,this.y + 35);
    strokeWeight(1);
    stroke(0, 0, 0);

};



var intro = function() {
background(41, 41, 41);
for (var i = 0; i < 20; i += 1) {
stroke(0, 255, 9, introColour - (i* 10));
strokeWeight(6);
line(i * -6 + scan,0,i * -6 + scan,400);
scan += 0.25;

if (scan >= 500) {
    scan = -100;
    i = 0;

}
}



textAlign(CENTER,CENTER);
fill(0, 255, 38,introColour2);
textSize(50);
text("THE_EMPEROR",200,120);
introColour2 = introColour2 + introColourChange;



textSize(15);
text("Created By",200,70);



Logo(200,224);



if (introColour2 > 270) {
    introColourChange = -5;
    scanTime += 1;
}

if (introColour2 < 10) {
    introColourChange = 5;
}


if (introColour2 >= 400) {
    textSize(20);
    text("Click Anywhere", 200,300);







}

if (scanTime >= 3) {
    introColourChange = 400;

}

};





var scene1 = function() {
    noCursor();
    textAlign(CENTER,CENTER);
    scene = 1;
    background(69, 69, 69);
    
    strokeWeight(2);
    stroke(150, 150, 150);
    
    for (var b = 0; b < 20; b+= 1) {
        line(100 * b - 700 + random(1,50), 400, 200, 0);
    }
    
    fill(251, 255, 0);
    textSize(50);
    text("THE HEIST",200,30);


    //buttons
    strokeWeight(5);
    stroke(255, 221, 0);
    fill(153, 153, 153,colour3);
    rect(30,260,100,50,10);
    textSize(17);
    fill(255, 204, 0);
    text("In$truction$",80,280);

    

    

    if (mouseX > 30 && mouseX < 130 && mouseY > 260 && mouseY < 310) {
        colour3 = 200;
    } 
    else {
        colour3 = 400;
    }

    

    fill(153, 153, 153,colour4);
    rect(150,260,100,50,10);
    textSize(20);
    fill(255, 204, 0);
    text("Extra$",203,280);

    

    

     if (mouseX > 150 && mouseX < 250 && mouseY > 260 && mouseY < 310) {
        colour4 = 200;
    } 

    else {

        colour4 = 400;

    }

    

    fill(153, 153, 153,colour5);
    rect(270,260,100,50,10);
    textSize(14);
    fill(255, 204, 0);
    text("Leaderboard$",322,280);

    

    

     if (mouseX > 270 && mouseX < 370 && mouseY > 260 && mouseY < 310) {

        colour5 = 200;

    } 

    else {

        colour5 = 400;

    }

    

    fill(153, 153, 153,colour6);
    rect(150,330,100,50,10);
    textSize(25);
    fill(255, 204, 0);
    text("$tart",196,351);

    

    

     if (mouseX > 150 && mouseX < 250 && mouseY > 330 && mouseY < 380) {

        colour6 = 200;

    } 

    else {

        colour6 = 400;

    }

    

    

    //decoration
    fill(0, 0, 0);
    strokeWeight(1);
    stroke(0, 0, 0);
    fill(21, 158, 0);

    for (var m = 0; m < 30; m += 1) {

    quad(180,220 - (5 * m),220,220 - (5 * m),240,210 - (5 * m),200,210 - (5 * m));    

    }

    for (var m = 0; m < 20; m += 1) {

    quad(94,208 - (5 * m),136,222 - (5 * m),163,215 - (5 * m),122,203 - (5 * m));    

    }

    textSize(100);
    fill(255, 191, 0);
    text("$",50,151);
    text("$",350,151);

    

    


    Logo(350,350);

    

    

    

    //mouse

noStroke();
fill(255, 0, 0);
ellipse(mouseX,mouseY,15,15);

};



var scene2 = function() {
    scene = 2;
    background(255, 234, 181);
    if (timeSet === true && scene === 2) {
        StartTime = frameCount;
        timeSet = false;

    }

    for (var d = 0; d < bombList.length; d += 1) {

        bombList[d].draw();

    }

    textAlign(CENTER,CENTER);
    fill(150, 98, 8);
    strokeWeight(2);
    stroke(0, 0, 0);
    rect(0,0,400,80);
    fill(10, 169, 255);
    textSize(35);
    text("CLICK TO PLACE DYNAMITE!!!", 25,-67,350,200);

    Time = round((StartTime - frameCount + 250) / 50);

    
    textSize(60);
    
    text("CLICK NOW!!!",200,150);
    
    text(Time,200,220);

    if (Time <= 0) {
        fill(71, 53, 0);
        rect(0,0,400,400);
        fill(255, 0, 0);
        textSize(20);
        text("Now Stop Clicking!!!",200,100);
        text("You Placed Down " + bombList.length + " Sets Of Dynamite!!!",200,150);
        text("You Earned Yourself " + bombTime + " Seconds!",200,200);
        text("Wait For It, Wait For It...",200,280);
        text(Time + 1, 200,320);
        if (Time < -1) {
            colour1 = 0;
            scene = 3;

        }

    }


    Logo(350,350);
    

};



var scene3 = function() {

    scene = 3;

    background(0, 0, 0);
    noStroke();

    
    fill(112, 112, 112,colour1);
    ellipse(300,150,100 + colour1,100 + colour1);
    ellipse(120,280,90 + colour1,90 + colour1);
    ellipse(190,80,50 + colour1,50 + colour1);
    colour1 += 3;
    fill(255, 213, 0);
    textSize(50);
    textAlign(CENTER,CENTER);
    pushMatrix();
translate(200 + angle,180 + angle);
rotate(angle);
 text("BOOM!!!",0,0);
popMatrix();
angle = random(-3,3);
textSize(20);
fill(255, 221, 0);
text("Click To Continue",200,250);



if (colour1 > 600) {

    scene = 3;

}    



Logo(350,350);   









};



var scene4 = function() {

    scene = 4;

        if (timeSet === true && scene === 4) {

        StartTime = frameCount;

        timeSet = false;

    }

    if (cashSet === true) {

    for (var c = 0; c < cash; c += 1) {

        moneyList.push(new money(random(0,360),random(0,-500)));

        

    }

    cashSet = false;

    }

    

    //background
    background(181, 255, 243);
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 237, 120);
    rect(0,268,400,200);
    //bank
    fill(112, 75, 0);
    rect(20,20,360,280,5);
    fill(115, 77, 0);
    strokeWeight(2);
    stroke(0, 0, 0);

    

    for (var h = 0; h < 10; h += 1) {

        for (var l = 0; l < 5; l += 1) {

            rect(l * 72 + 20, h * 28 + 20,72,28,5); 

        }

    }

    

    fill(82, 55, 0);
    rect(10,10,380,50,10);
    fill(135, 88, 0);
    rect(30,75, 340,60);
    rect(50,135, 40,170);
    rect(300,135, 40,170);
    strokeWeight(5);
    fill(179, 107, 0);
    rect(140,200,60,100);
    ellipse(186,260,5,5);
    rect(200,200,60,100);
    ellipse(216,260,5,5);

    

    //cracks
    strokeWeight(5);
    stroke(0, 0, 0);
    line(39,28,130,51);
    line(185,39,130,51);
    line(280,49,180,39);
    line(280,49,347,20);
    fill(255, 204, 0);
    textSize(40);
    text("Bank",200,106);

    

    

     //money

    

    for (var c = 0; c < moneyList.length; c += 1) {

        moneyList[c].draw();

        moneyList[c].y += 8;

        if (moneyList[c].y > 400) {
            moneyList[c].y = -20;
            moneyList[c].x = random(0,360);

        }

        if (moneyList[c].x > mouseX - 50 && moneyList[c].x < mouseX + 25 && moneyList[c].y > 340 && moneyList[c].y < 360)  {
            moneyGrab += 20;
            playSound(getSound("rpg/coin-jingle"));
            newsColour = 400;
            news = "+ $20!";
            moneyList[c].x = 500;

        }

    }

    

    //player
    fill(255, 244, 209);
    strokeWeight(3);
    stroke(0, 0, 0);
    ellipse(mouseX,380,60,70);
    rect(mouseX - 35, 340, 70,20);
    fill(0, 82, 0);
    textSize(30);
    text("$",mouseX,380);

    

    //time

    Time = round((StartTime + 100 - frameCount + (bombTime * 50)) / 50);

    

        //info panel

    fill(161, 86, 0);
    stroke(0, 0, 0);
    strokeWeight(3);
    quad(230,0,240,50,400,60,400,0);
    fill(0, 0, 0);
    textSize(18);
    text("Money: " + moneyGrab,300,15);
    text("Time Left: " + Time,310,38);
    if (colour2 < 10) {
    fill(0, 106, 255,newsColour);
    textSize(40);
    text(news,300,180);
    newsColour += -3;
    
    }
    
    

    if (colour2 > 0) {

        fill(0, 0, 0,colour2);

    rect(0,0,400,400);

    colour2 += -2;

    

    if (colour2 < 255 && colour2 > 220) {

        news = "3";

        newsColour = 400;

    }

    

     if (colour2 < 220 && colour2 > 170) {

        news = "2"; 

        newsColour = 400;

    }

    

    if (colour2 < 170 && colour2 > 110) {

        news = "1";

        newsColour = 400;

    }

    

    if (colour2 < 100 && colour2 > 1) {

        news = "GO!!!";

        newsColour = 400;

        timeSet = true;

    }

    fill(89, 133, 255,newsColour);

    textSize(60);

    text(news,200,200);

    }

    newsColour += -5;

    
    if (Time < 4 && colour2 < 10) {
        textSize(100);
        fill(0, 149, 255);
        text(Time,200,200);
    }
    

   

    //text(moneyList.length,200,230);

    Logo(350,350);

    
    if (Time <= -1) {
        scene = 5;
    }
    

};





var scene5 = function() {
    scene = 5;
    textAlign(CENTER,CENTER);
    background(148, 89, 0);
    fill(0, 0, 0);
    textSize(20);
    text("You Stole $" + moneyGrab + "!!!",200,100);
    text("However, The Sheriff Has Arrived! \n Ride You Horse To Escape!",200,194);
    text("Click To Continue", 200, 300);

    Logo(350,350);

};

    

var scene6 = function() {
    scene = 6;

    if (obstacleChoose === true) {
        obstacleX = 470;
        obstacleType = round(random(1,3));
        obstacleChoose = false;
    }

    //background
    background(156, 252, 255);
    noStroke();
    fill(255, 228, 130);
    rect(0,150,400,200);
    fill(0, 194, 6);
    stroke(0, 0, 0);
    strokeWeight(3);
    ellipse(200 + cactusX,260,30,200);
    line(200 + cactusX,160,200 + cactusX,240);
    strokeWeight(1);
    fill(255, 221, 135);
    rect(100 + roadX,240,100,170,10);
    rect(0 + roadX,240,100,170,10);
    rect(200 + roadX,240,100,170,10);
    rect(300 + roadX,240,100,170,10);
    rect(400 + roadX,240,100,170,10);
    rect(500 + roadX,240,100,170,10);
    rect(600 + roadX,240,100,170,10);
    roadX += MapMovement;
    if (roadX < - 100) {
    roadX = 1;
    }
    cactusX += MapMovement * 0.5;
    if (cactusX < -220) {
        cactusX = 420;
    }


//cowboy

stroke(0, 0, 0);
strokeWeight(2);
fill(140, 89, 0);
quad(horsex + 69,horsey + 10,horsex  + 53, horsey + 10,horsex + 60,horsey - 20,horsex + 88,horsey - 39);
quad(horsex + 110,horsey + -17,horsex  + 103, horsey + -8,horsex + 81,horsey - 20,horsex + 90,horsey - 39);
quad(horsex + -1, horsey + -2, horsex + -9, horsey + 26,horsex + -5, horsey + 26, horsex + 2, horsey + 6); 
quad(horsex + 55,horsey + 20,horsex + 69, horsey + 22, horsex + 66 + horse1, horsey + 60, horsex + 57 + horse1, horsey + 60);
quad(horsex + 55,horsey + 20,horsex + 69, horsey + 22, horsex + 66 + horse2, horsey + 60, horsex + 57 + horse2, horsey + 60);
quad(horsex + 3,horsey + 20,horsex + 15, horsey + 22, horsex + 10 + horse2, horsey + 60, horsex + 1 + horse2, horsey + 60);
quad(horsex + 3,horsey + 20,horsex + 15, horsey + 22, horsex + 10 + horse1, horsey + 60, horsex + 1 + horse1, horsey + 60);
rect(horsex,horsey - 5,70,30,5);
fill(0, 0, 0);
ellipse(horsex + 93,horsey - 28,5,5);
fill(0, 138, 138);
rect(horsex + 32,horsey-7,10,40,10);
fill(255, 237, 191);
ellipse(horsex +38,horsey-42,20,25);
fill(128, 85, 0);
ellipse(horsex + 37,horsey - 58,12,15);
fill(143, 0, 0);
rect(horsex + 30,horsey-33,15,30);
fill(128, 85, 0);
ellipse(horsex + 39,horsey - 52,32,12);
fill(112, 0, 0);
quad(horsex + 32,horsey - 20, horsex + 32, horsey - 30,horsex + 73, horsey - 22, horsex + 69, horsey + -14);

//movement
if (horse1 > - 3 && run === true) {
horse1 += legMovement * - 1;
horse2 += legMovement;
} 

if (horse1 < - 2) {
    run = false;
} 

if (run === false && horse1 < 30) {
    horse1 += legMovement;
    horse2 += legMovement * - 1;
} 

if (horse1 > 29) {
    run = true;
}

if (keyIsPressed && death === false && keyCode === UP && horsey >= 200) {
    jump = true;
}
if (jump === true && horsey > 60) {
    horsey += -5;
}
if (horsey <= 60) {
    jump = false;
}
if (jump === false && horsey <= 200) {
    horsey += 5;
}

//obstacle
if (obstacleType === 1) {
fill(0, 196, 23);
strokeWeight(3);
stroke(0, 0, 0);
arc(obstacleX,293,30,217,180,360);
line(obstacleX,290,obstacleX,190);
obstacleX += MapMovement;
if (obstacleX - 15 > horsex && obstacleX + 15 < horsex + 70 && horsey > 100) {
    death = true;
}
if (obstacleX <= -20) {
    obstacleChoose = true;
}
}
else if (obstacleType === 2 || obstacleType === 3) {
fill(0, 196, 23);
strokeWeight(3);
stroke(0, 0, 0);
arc(obstacleX,293,40,180,180,360);
line(obstacleX,290,obstacleX,210);
obstacleX += MapMovement;
if (obstacleX - 20 > horsex && obstacleX + 20 < horsex + 70 && horsey > 130) {
    death = true;
} 
if (obstacleX <= -20) {
    obstacleChoose = true;
}
}




for (var c = 0; c < 8; c += 1) {
         coinsList[c].draw();
         coinsList[c].x += MapMovement;
         if (coinsList[c].x < -5) {
             coinsList[c].x = 410;
             coinsList[c].y = 220;
         }
         if (horsey > 180 && horsex < coinsList[c].x + 5 && horsex + 70 > coinsList[c].x - 5 && death === false) {
             coinsGrab += 1;
             coinsList[c].y = 430;
         }
     }


if (death === true) {
    fill(0, 0, 0);
    rect(0,0,400,400);
    fill(255, 0, 0);
    textSize(25);
    text("Your Horse Got Injured \n And Is Unable To Continue. \n You Escaped On Foot With $" + score,200,60);
    score = moneyGrab + coinsGrab;
    text("Your Final Score Is $" + score,200,290);
    text("Click To Continue",200,320);
    fill(21, 184, 0);
    textSize(160);
    text("$",200,190);
    text("$",100,190);
    text("$",300,190);
    textSize(20);
    text("Save As Spinoff For Leaderboard!\n   V V V",200,360);
    
}
else {
    fill(171, 103, 0);
strokeWeight(3);
stroke(0, 0, 0);
quad(200,50,400,60,400,0,200,0);
fill(0, 0, 0);
textSize(20);
text("Coins Picked Up: " + coinsGrab,300,20);
}




Logo(350,350);


};


var scene7 = function() {
    scene = 7;
    background(64, 64, 64);
    fill(255, 230, 0);
    textSize(20);
    text("Howdy, partner! \n You are in the Wild West and you are \n the leader of the White Hand Bandits, \n an outlaw gang. Today, you are going to \n rob the town bank. If you are successful, \n you will be rich (and Wanted by the \n sheriff and his deputies). In order to \n complete the mission, you must accomplish \n three tasks.",200,170);
    
    fill(17, 255, 0,colour2);
    strokeWeight(5);
    stroke(0, 0, 0);
    rect(0,300,400,100);
    fill(0, 0, 0);
    textSize(50);
    text("Next",200,350);
    
    if (mouseY > 300) {
        colour2 = 200;
    }
    else {
        colour2 = 400;
    }
    noStroke();
    fill(255, 0, 0);
    ellipse(mouseX,mouseY,10,10);
};

var scene8 = function() {
    scene = 8;
    background(64, 64, 64);
    
      fill(255, 230, 0);
    textSize(20);
    text("The first task is to place the dynamite. \n Click the mouse rapidly to place the \n dynamite. The location does not \n matter. The more you place, the \n more time you get to take the money, \n which is the next task.",200,130);
    
    fill(17, 255, 0,colour2);
    strokeWeight(5);
    stroke(0, 0, 0);
    rect(0,300,400,100);
    fill(0, 0, 0);
    textSize(50);
    text("Next",200,350);
    
    if (mouseY > 300) {
        colour2 = 200;
    }
    else {
        colour2 = 400;
    }
    noStroke();
    fill(255, 0, 0);
    ellipse(mouseX,mouseY,10,10);
    
    strokeWeight(2);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    rect(53,190,4,30);
    fill(255, 183, 0);
    rect(50, 180,10,10);
    fill(255, 0, 0);
    rect(25,220,20,50);
    rect(45,210,20,50);
    rect(65,220,20,50);
    fill(107, 46, 0);
    rect(25,230,60,10);
};

var scene9 = function() {
    scene = 9;
    background(64, 64, 64);
    
    fill(255, 230, 0);
    textSize(20);
    text("The dynamite that you placed will blow up \n the bank vault, making the money fly into \n the air. You have to use your bag to \n catch them. Remember, money can only \n go in the TOP of the bag. ",200,120);
    
    fill(17, 255, 0,colour2);
    strokeWeight(5);
    stroke(0, 0, 0);
    rect(0,300,400,100);
    fill(0, 0, 0);
    textSize(50);
    text("Next",200,350);
    
    fill(255, 244, 209);
    strokeWeight(3);
    stroke(0, 0, 0);
    ellipse(200,260,60,70);
    rect(200 - 35, 220, 70,20);
    fill(0, 82, 0);
    textSize(30);
    text("$",200,260);
    line(200,180,200,230);
    
    if (mouseY > 300) {
        colour2 = 200;
    }
    else {
        colour2 = 400;
    }
    noStroke();
    fill(255, 0, 0);
    ellipse(mouseX,mouseY,10,10);
};

var scene10 = function() {
    scene = 10;
    background(64, 64, 64);
    
    fill(255, 230, 0);
    textSize(20);
    
    text("When the time runs out, you have to \n escape on your horse. Ride as \n far and long as possible, collecting \n coins along the way. Press the UP \n key to jump over obstacles. \n Good Luck!",200,150);
    
    fill(17, 255, 0,colour2);
    strokeWeight(5);
    stroke(0, 0, 0);
    rect(0,300,400,100);
    fill(0, 0, 0);
    textSize(50);
    text("Return",200,350);
    
    if (mouseY > 300) {
        colour2 = 200;
    }
    else {
        colour2 = 400;
    }
    noStroke();
    fill(255, 0, 0);
    ellipse(mouseX,mouseY,10,10);
};
//da_empEr0r
var scene11 = function() {
    scene = 11;
    background(64, 64, 64);
    
    fill(255, 230, 0);
    textSize(20);
    
    text("Created by The_Emperor \n Thanks For Playing! \n My Other Popular Programs:",200,100);
    textSize(12);
    text("Target Shootout \n https://www.khanacademy.org/cs/target-shootout/5454355817299968 \n Zombie Run \n https://www.khanacademy.org/cs/zombie-run/4567933354770432 \n Total War Mini Movie \n https://www.khanacademy.org/cs/total-war-mini-movie/6260226580021248",200,200);
    
    fill(17, 255, 0,colour2);
    strokeWeight(5);
    stroke(0, 0, 0);
    rect(0,300,400,100);
    fill(0, 0, 0);
    textSize(50);
    text("Return",200,350);
    
    if (mouseY > 300) {
        colour2 = 200;
    }
    else {
        colour2 = 400;
    }
    noStroke();
    fill(255, 0, 0);
    ellipse(mouseX,mouseY,10,10);
};

var scene12 = function() {
    scene = 12;
    background(64, 64, 64);
    
    fill(255, 230, 0);
    textSize(20);
    text("Largest Heists \n (Leaderboards)",200,50);
    
    //leaderboards
    for(var h = 0; h < highScores.length; h += 1) {
        textSize(15);
        text(highScores[h],200,h*20 + 90);
    }
    
    
    fill(17, 255, 0,colour2);
    strokeWeight(5);
    stroke(0, 0, 0);
    rect(0,300,400,100);
    fill(0, 0, 0);
    textSize(50);
    text("Return",200,350);
    
    if (mouseY > 300) {
        colour2 = 200;
    }
    else {
        colour2 = 400;
    }
    
    
    noStroke();
    fill(255, 0, 0);
    ellipse(mouseX,mouseY,10,10);
};

var draw = function() {

if (scene === 0) {
    intro();
}

else if (scene === 1) {
    scene1();
}

else if (scene === 2) {
    scene2();
}

else if (scene === 3) {
    scene3();
}

else if (scene === 4) {
    scene4();
}

else if (scene === 5) {
    scene5();
}

else if (scene === 6) {
    scene6();
}

else if (scene === 7) {
    scene7();
}

else if (scene === 8) {
    scene8();
}

else if (scene === 9) {
    scene9();
}

else if (scene === 10) {
    scene10();
}

else if (scene === 11) {
    scene11();
}

else if (scene === 12) {
    scene12();
}

};

if (scene === 120) {
    text("this game was created by The_Emperor",200,200);
}

mouseClicked = function() {

    if (scene === 0) {

        scene1();

        introColour2 = 400;

    } 

    else if (scene === 1) {

        if (mouseX > 150 && mouseX < 250 && mouseY > 330 && mouseY < 380) {
        colour1 = 0;
        colour2 = 400;
        timeSet = true;
        introColour2 = 400;
        bombTime = 0;
        bombList = [];
        moneyList = [];
        scene2();
        }
        else if (mouseX > 30 && mouseX < 130 && mouseY > 260 && mouseY < 310) {
        colour1 = 0;
        colour2 = 400;
        scene = 7;
        
        }
        else if (mouseX > 150 && mouseX < 250 && mouseY > 260 && mouseY < 310) {
        scene11();    
        }
        
        else if (mouseX > 270 && mouseX < 370 && mouseY > 260 && mouseY < 310) {
        scene12();
        }

    }

    else if (scene === 2 && Time > 0) {

        bombList.push(new dynamite(random(350),random(100,350)));

        bombTime += 1;

    }

    else if (scene === 3) {

        colour2 = 400;

        introColour2 = 400;

        cashSet = true;

        timeSet = true;
        
        coinsGrab = 0;
        
        moneyGrab = 0;

        scene4();

    }

    else if (scene === 5 && Time <= 0) {
        horsex = 30;
        horsey = 180;
        death = false;
        obstacleChoose = true; 
        scene6();

    }
    else if (scene === 6 && death === true) {
        scene1();
    }
    else if (scene === 7 && mouseY > 300) {
        scene8();
    }
    else if (scene === 8 && mouseY > 300) {
        scene9();
    }
    else if (scene === 9 && mouseY > 300) {
        scene10();
    }
    else if (scene === 10 && mouseY > 300) {
        scene1();
    }
    else if (scene === 11 && mouseY > 300) {
        scene1();
    }
    
    else if (scene === 12 && mouseY > 300) {
        scene1();
    }
};

