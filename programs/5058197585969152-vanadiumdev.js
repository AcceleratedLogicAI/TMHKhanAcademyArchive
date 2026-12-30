/*
You know that time of the year when your head is fuzzy and don't know what to do and just make something completely unnecessary? No? Oh well here's a new subpage anyway...
Hope you like it :>
*/

var clicked = false;

var scene = "home";

var b = 0;
var speed = 0;

var keys = [];
keyPressed = function(){
    keys[keyCode]=true;
};
keyReleased = function(){
    keys[keyCode]=false;
};

//NO LOOKIE
//{
    //{
        //{
            //{
                //{
                    //{
                        //{
                            //{
                                //{
                                    //{
                                        var loadGoogleFont = (function () {
                                            return this.Function(
                                            "gfName", 
                                            "gfName = gfName.replace ( /\\s+/g, '+' );" + 
                                            "var subsets = Array.prototype.slice.call ( arguments, 1, arguments.length - 1 );" + 
                                            "var url = 'https://fonts.googleapis.com/css?family=' + gfName + ( subsets.length > 0 ? '&amp;subset=' + subsets : '' ), callback = arguments [ arguments.length - 1 ];" +
                                            "var gfs = document.querySelectorAll('link[href=\"' + url+'\"]');" + 
                                            "if (!gfs.length) {" + 
                                                "var f = document.createElement('link');" + 
                                                "f.setAttribute('rel', 'stylesheet');" + 
                                                "f.setAttribute('type', 'text/css');" + 
                                                "f.onload = callback;" +    
                                                "f.setAttribute('href', url);" + 
                                                "document.head.appendChild(f);" + 
                                            "} else if (typeof callback === 'function') {" + 
                                                "callback.call(gfs[0]);" + 
                                            "}"
                                            );
                                        })();
                                        loadGoogleFont("Dongle");
                                        loadGoogleFont("Dongle Bold");
                                        loadGoogleFont("Pavanam");
                                    //}
                                //}
                            //}
                        //}
                    //}
                //}
            //}
        //}
    //} 
//}

var CircleButton = function(x, y, s, txt, txts, sceneSwitch){
    this.x = x;
    this.y = y;
    this.s = s;
    this.txt = txt;
    this.txts = txts;
    this.sceneSwitch = sceneSwitch;
};

CircleButton.prototype.display = function() {
    fill(255, 255, 255, 100);
    stroke(53, 132, 184);
    strokeWeight(5);
    textFont(createFont("Dongle"));
    if(dist(mouseX, mouseY, this.x, this.y) < this.s/2){
        textFont(createFont("Dongle Bold"));
        this.s+=15;
        this.txts+=5;
        cursor("pointer");
    }
    ellipse(this.x, this.y, this.s, this.s);
    fill(53, 132, 184);
    textSize(this.txts);
    textAlign(CENTER, CENTER);
    text(this.txt, this.x, this.y);
};

CircleButton.prototype.whenClicked = function() {
    if(clicked && (dist(mouseX, mouseY, this.x, this.y) < this.s/2)){
        scene = this.sceneSwitch;
    }
};

var RectButton = function(x, y, w, h, txt, txts, whatHappensWhenClicked){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.txt = txt;
    this.txts = txts;
    this.whatHappensWhenClicked = whatHappensWhenClicked;
};

RectButton.prototype.display = function(){
    fill(0, 0, 255);
    textFont(createFont("mono"));
    if(mouseX >= this.x && mouseX <= this.x + this.w && mouseY >= this.y && mouseY <= this.y + this.h){
        textFont(createFont("mono Bold"));
        fill(0, 100, 255);
        cursor("pointer");
    }
    noStroke();
    rect(this.x, this.y, this.w, this.h, 20);
    textAlign(CENTER, CENTER);
    textSize(this.txts);
    fill(100, 200, 255);
    text(this.txt, this.x+this.w/2, this.y+this.h/2);
};

RectButton.prototype.whenClicked = function(){
    if(clicked && mouseX >= this.x && mouseX <= this.x + this.w && mouseY >= this.y && mouseY <= this.y + this.h){
        println(this.whatHappensWhenClicked);
    }
};

function backgroundDesign() {
    background(255);
    noStroke();
    fill(167, 215, 232);
    ellipse(60, 40 + sin(frameCount * 1) * 10, 70, 70);
    ellipse(211, 135 + sin(frameCount * 1.25) * 10, 40, 40);
    fill(217, 237, 255);
    ellipse(51, 214 + sin(frameCount * 0.75) * 10, 70, 70);
    ellipse(334, 320 + sin(frameCount * 1.5) * 10, 20, 20);
    fill(121, 143 + sin(frameCount * 1.75) * 10, 209);
    ellipse(200, 222 + sin(frameCount * 1.9) * 7, 70, 70);
    ellipse(385, 40 + sin(frameCount * 0.5) * 20, 60, 60);
    fill(0, 153, 255);
    ellipse(121, 353 + sin(frameCount * 1) * 10, 30, 30);
    ellipse(313, 235 + sin(frameCount * 1) * 5, 50, 50);
}

var drawSceneHome = function(){
    textFont(createFont("Pavanam"));
    textAlign(CENTER, CENTER);
    textSize(40);
    fill(random(0, 100), 0, b);
    text("VanadiumDev", 200, 100);
    fill(75, 75, 75);
    var aboutButton = new CircleButton(100, 275, 75, "About", 27.5, "about");
    aboutButton.display();
    aboutButton.whenClicked();
    
    var subButton = new CircleButton(200, 275, 75, "Sub", 27.5, "sub");
    subButton.display();
    subButton.whenClicked();
    
    var projectsButton = new CircleButton(300, 275, 75, "Projects", 27.5, "projects");
    projectsButton.display();
    projectsButton.whenClicked();
    
    var gamesButton = new CircleButton(200, 355, 60, "Games", 25, "games");
    gamesButton.display();
    gamesButton.whenClicked();
};

var translation = 0;

var drawSceneAbout = function(){
    pushMatrix();
    translate(0, translation);
    textFont(createFont("Pavanam"));
    textAlign(CENTER, CENTER);
    textSize(50);
    fill(100, 100, 100);
    text("About", 202.5, 102.5);
    fill(random(0, 100), 0, b);
    text("About", 200, 100);
    textSize(15);
    text("(Scroll down using arrow keys)", 200, 150);
    textSize(20);
    fill(random(0, 75), random(0, 75), random(0, 75));
    text("Chill nonchalant dude", 0, 175, 400, 400);
    
    if (keys[UP]){
        translation +=3;
    }
    if (keys[DOWN]){
        translation -=3;
    }
    if(translation >= 0){
        translation -= 3;
    } else if(translation <= -200){
        translation += 3;
    }
    popMatrix();
    
    var homeButton = new CircleButton(360, 40, 60, "Home", 27.5, "home");
    homeButton.display();
    homeButton.whenClicked();
};

var drawSceneSub = function(){
    textFont(createFont("Pavanam"));
    textAlign(CENTER, CENTER);
    textSize(50);
    fill(100, 100, 100);
    text("Sub", 202.5, 102.5);
    fill(random(0, 100), 0, b);
    text("Sub", 200, 100);
    textSize(20);
    fill(random(0, 75), random(0, 75), random(0, 75));
    text("To subscribe to me post a period or anything less than 3 characters. Why should you sub, you ask? Well if you DO sub to me, you'll be getting notifications whenever I release and awesome program or if I just want to tell you guys something :)", 0, 50, 400, 400);
    
    var homeButton = new CircleButton(360, 40, 60, "Home", 27.5, "home");
    homeButton.display();
    homeButton.whenClicked();
};

var drawSceneProjects = function(){
    textFont(createFont("Pavanam"));
    textAlign(CENTER, CENTER);
    textSize(50);
    fill(100, 100, 100);
    text("Projects", 202.5, 82.5);
    fill(random(0, 100), 0, b);
    text("Projects", 200, 80);
    textSize(18);
    fill(random(0, 75), random(0, 75), random(0, 75));
    text("Here are my top 5 programs that I love:", 200, 160);
    
    var firstBestProject = new RectButton(25, 200, 100, 40, "My website\n(external)", 11, "https://vanadium-dev.github.io/");
    firstBestProject.display();
    firstBestProject.whenClicked();
    
    var secondBestProject = new RectButton(150, 200, 100, 40, "Spin Soccer\nv0.01", 12, "https://khanacademy.org/cs/i/5093516188368896");
    secondBestProject.display();
    secondBestProject.whenClicked();
    
    var thirdBestProject = new RectButton(275, 200, 100, 40, "Growing up\nwith Vortan", 12, "https://khanacademy.org/cs/i/6184558471888896");
    thirdBestProject.display();
    thirdBestProject.whenClicked();
    
    var fourthBestProject = new RectButton(75, 260, 100, 40, "Google", 12, "https://khanacademy.org/cs/i/4829795099033600");
    fourthBestProject.display();
    fourthBestProject.whenClicked();
    
    var fifthBestProject = new RectButton(210, 260, 100, 40, "Clicker++", 12, "https://khanacademy.org/cs/i/5625910695870464");
    fifthBestProject.display();
    fifthBestProject.whenClicked();
    
    fill(random(0, 75), random(0, 75), random(0, 75));
    textFont(createFont("arial Bold"));
    textSize(19);
    text("To see a full list of my projects, go here:", 200, 330);
    
    var allMyPrograms = new RectButton(150, 350, 100, 30, "Click Here", 11, "https://www.khanacademy.org/profile/HTMLforthewin/projects");
    allMyPrograms.display();
    allMyPrograms.whenClicked();
    
    var homeButton = new CircleButton(360, 40, 60, "Home", 27.5, "home");
    homeButton.display();
    homeButton.whenClicked();
};

var drawSceneGamesMenu = function(){
    textAlign(CENTER, CENTER);
    textSize(30);
    fill(150, 150, 255);
    textFont(createFont("Pavanam"));
    text("Room of Games", 200, 100);
    fill(0, 50, 200);
    textSize(15);
    text("Created By: Winter", 200, 150);
    
    var clickerButton = new CircleButton(250, 280 - sin(frameCount * 1.5) * 15, 60, "Clicker!", 14, "clickerHow");
    clickerButton.display();
    clickerButton.whenClicked();
    
    var pingPongButton = new CircleButton(150, 280 - sin(frameCount * 1.5) * 15, 60, "Ping\nPong!", 15, "pingPongHow");
    pingPongButton.display();
    pingPongButton.whenClicked();
    
    var runButton = new CircleButton(100 + sin(frameCount * 1.5) * 15, 350, 60, "Run!", 15, "runHow");
    runButton.display();
    runButton.whenClicked();
    
    var dodgeButton = new CircleButton(300 - sin(frameCount * 1.5) * 15, 350, 60, "Dodge!", 15, "dodgeHow");
    dodgeButton.display();
    dodgeButton.whenClicked();
    
    var homeButton = new CircleButton(360, 40, 60, "Home", 27.5, "home");
    homeButton.display();
    homeButton.whenClicked();
};

var drawSceneDodgeGame = function(){
    background(255, 255, 255);
};

var drawSceneDodgeHow = function(){
    background(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(30);
    fill(0, 0, 255);
    text("WILL BE ADDED IN THE FUTURE, SORRY.", 50, 50, 300, 300);
    
    var homeButton = new CircleButton(360, 40, 60, "Home", 15, "home");
    homeButton.display();
    homeButton.whenClicked();
};

var clicks = 0,  clicksPerClick = 1;
var s = 30;
    
var drawSceneClickerGame = function(){
    pushMatrix();
    scale(0.67, 1);
    
    var Btn = function(x, y, s, txt, txts, moreClicks, cost){
        this.x = x;
        this.y = y;
        this.s = s;
        this.txt = txt;
        this.txts = txts;
        this.moreClicks = moreClicks;
        this.cost = cost;
    };

    Btn.prototype.display = function() {
        fill(0);
        if(dist(mouseX, mouseY, this.x, this.y) < this.s/2){
            fill(30);
            cursor("pointer");
        }
        noStroke();
        ellipse(this.x, this.y, this.s, this.s);
        fill(255);
        textSize(this.txts);
        textAlign(CENTER, CENTER);
        text(this.txt, this.x, this.y);
    };

    Btn.prototype.whenClicked = function() {
        if(clicked && (dist(mouseX, mouseY, this.x, this.y) < this.s/2)){
            if(clicks >= this.cost){
                clicksPerClick+=this.moreClicks;
                clicks-=this.cost;
            }
        }
    };
    
    background(255, 255, 255);
    noFill();
    if(mouseX >= 100 && mouseX <= 500 && mouseY >= 175 && mouseY <= 250){
        fill(200);
        cursor("pointer");
    }
    stroke(0);
    strokeWeight(5);
    rect(100, 175, 400, 75);
    if(clicked && mouseX >= 100 && mouseX <= 500 && mouseY >= 175 && mouseY <= 250){
        clicks+=clicksPerClick;
    }
    textAlign(CENTER, CENTER);
    textSize(30);
    fill(0);
    textFont(createFont("arial Bold"));
    text(clicks + " Click(s)", 300, 200);
    textSize(12);
    text(clicksPerClick + " Click(s) Per Click", 300, 235);
    
    var cpc1Btn = new Btn(65, 70, 70, "+1 Clicks\nPer Click\nCost: 25", 11, 1, 25);
    cpc1Btn.display();
    cpc1Btn.whenClicked();
    
    var cpc2Btn = new Btn(220, 70, 70, "+2 Clicks\nPer Click\nCost: 100", 11, 2, 100);
    cpc2Btn.display();
    cpc2Btn.whenClicked();
    
    var cpc4Btn = new Btn(375, 70, 70, "+4 Clicks\nPer Click\nCost: 200", 11, 4, 200);
    cpc4Btn.display();
    cpc4Btn.whenClicked();
    
    var cpc8Btn = new Btn(535, 70, 70, "+8 Clicks\nPer Click\nCost: 500", 11, 8, 500);
    cpc8Btn.display();
    cpc8Btn.whenClicked();
    
    var cpc20Btn = new Btn(550, 160, 70, "+20 Clicks\nPer Click\nCost: 1k", 11, 20, 1000);
    cpc20Btn.display();
    cpc20Btn.whenClicked();
    
    var cpc100Btn = new Btn(550, 250, 70, "+100 Clicks\nPer Click\nCost: 5k", 11, 100, 5000);
    cpc100Btn.display();
    cpc100Btn.whenClicked();
    
    var cpc500Btn = new Btn(550, 340, 70, "+500 Clicks\nPer Click\nCost: 25k", 11, 500, 25000);
    cpc500Btn.display();
    cpc500Btn.whenClicked();
    
    var cpc1kBtn = new Btn(425, 340, 70, "+1k Clicks\nPer Click\nCost: 100k", 11, 1000, 100000);
    cpc1kBtn.display();
    cpc1kBtn.whenClicked();
    
    var cpc5kBtn = new Btn(300, 340, 70, "+5k Clicks\nPer Click\nCost: 500k", 11, 5000, 500000);
    cpc5kBtn.display();
    cpc5kBtn.whenClicked();
    
    var cpc25kBtn = new Btn(175, 340, 70, "+25k Clicks\nPer Click\nCost: 1m", 11, 25000, 1000000);
    cpc25kBtn.display();
    cpc25kBtn.whenClicked();
    
    var cpc50kBtn = new Btn(65, 340, 70, "+50k Clicks\nPer Click\nCost: 5m", 11, 50000, 5000000);
    cpc50kBtn.display();
    cpc50kBtn.whenClicked();
    
    var cpc100kBtn = new Btn(50, 250, 70, "+100k Clicks\nPer Click\nCost: 10m", 11, 100000, 10000000);
    cpc100kBtn.display();
    cpc100kBtn.whenClicked();
    
    var cpc1mBtn = new Btn(50, 160, 70, "+1m Clicks\nPer Click\nCost: 100m", 11, 1000000, 100000000);
    cpc1mBtn.display();
    cpc1mBtn.whenClicked();
    
    popMatrix();
};

var drawSceneClickerHow = function(){
    background(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(40);
    fill(200, 200, 200);
    text("How to Play", 200, 100);
    textSize(20);
    fill(100, 100, 100);
    text("Try to click as much as you can! Tell me your score in the Tips and Thanks :)", 0, 50, 400, 300);
    
    var playCollectButton = new CircleButton(200, 315, 100, "Play", 25, "clickerGame");
    playCollectButton.display();
    playCollectButton.whenClicked();
};

var drawSceneLose = function(){
    background(0, 0, 0);
    textAlign(CENTER, CENTER);
    textSize(50);
    fill(255, 255, 255);
    text("YOU LOSE", 200, 100);
    
    var menuButton = new CircleButton(200, 300, 100, "Menu", 25, "home");
    menuButton.display();
    menuButton.whenClicked();
};

var drawSceneWin = function(){
    background(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(50);
    fill(0, 0, 0);
    text("YOU WIN", 200, 100);
    
    var menuButton = new CircleButton(200, 300, 100, "Menu", 25, "home");
    menuButton.display();
    menuButton.whenClicked();
};

//credit to Pamela for making most of this game.
var drawScenePingPongGame = function(){
    var player1Y = height/2;
    var player2Y = height/2;
    var player1Score = 0;
    var player2Score = 0;
    var ball;
    var gameStarted = false;
    var t = 0;
    var PAUSE_TIME = 60;
    var PLAYER_MOVE_SPEED = 3;
    var BALL_SPEED = 5;
    var PADDLE_HEIGHT = 100;
    var PADDLE_WIDTH = 20;
    angleMode = "degrees";
    var Ball = function(position, speed) {
        this.position = position;
        this.speed = speed || BALL_SPEED;
        
        this.radius = 12;
        
        this.resetVelocity = function() {
            this.theta = random(0, 360);
            this.velocity = new PVector(
            this.speed*cos(this.theta), -this.speed*sin(this.theta));
            player2Y = height/2;
        };
        this.resetVelocity();
        
        this.draw = function() {
            fill(0, 100, 255);
            noStroke();
            ellipse(this.position.x, this.position.y,
            this.radius*2, this.radius*2);
        };
        
        this.collideWithPaddle = function(x, y) {
            if (this.position.x - this.radius < x + PADDLE_WIDTH/2 &&
            this.position.x + this.radius > x - PADDLE_WIDTH/2) {
                if (dist(0, this.position.y, 0, y) <
                PADDLE_HEIGHT/2 + this.radius) {
                    if (this.position.x > x) {
                        this.position.x = x + 
                        this.radius + PADDLE_WIDTH/2;
                    }
                    else if (this.position.x < x) {
                        this.position.x = x - 
                        this.radius - PADDLE_WIDTH/2;
                    }
                    this.velocity.mult(new PVector(-1, 1));
                }
            }
        };
        
        this.update = function() {
            //Handle wall collisions
            if (this.position.x < 0) {
                player2Score++;
                this.position = new PVector(width/2, height/2);
                gameStarted = false;
                this.resetVelocity();
            }
            else if (this.position.x > width) {
                player1Score++;
                this.position = new PVector(width/2, height/2);
                gameStarted = false;
                this.resetVelocity();
            }
            if (this.position.y < 0) {
                this.position.y = 0;
                this.velocity.mult(new PVector(1, -1));
            }
            else if (this.position.y > height) {
                this.position.y = height;
                this.velocity.mult(new PVector(1, -1));
            }
            
            //Handle paddle collisions
            this.collideWithPaddle(20, player1Y);
            this.collideWithPaddle(width-20, player2Y);
            
            this.position.add(this.velocity);
        };
    };
    ball = new Ball(new PVector(width/2, height/2));
    var drawScores = function() {
        var s;
        
        fill(255, 255, 255);
        textSize(20);
        
        s = "You: " + player1Score;
        text(s, width*0.25-textWidth(s)/2, 25);
        s = "COM: " + player2Score;
        text(s, width*0.75-textWidth(s)/2, 25);
    };
    var updatePlayer2 = function() {
        if (abs(player2Y-ball.position.y) < PLAYER_MOVE_SPEED){
            player2Y = ball.position.y;
        }
        else if (player2Y-ball.position.y >= PLAYER_MOVE_SPEED) {
            player2Y -= PLAYER_MOVE_SPEED;
        }
        else if (player2Y-ball.position.y <= PLAYER_MOVE_SPEED) {
            player2Y += PLAYER_MOVE_SPEED;
        }
    };
    //Move the player up
    var movePlayerUp = function() {
        player1Y -= PLAYER_MOVE_SPEED;
    };
    //Move the player down
    var movePlayerDown = function() {
        player1Y += PLAYER_MOVE_SPEED;
    };
    var drawPlayers = function() {
        //Constrain the player movement
        player1Y = constrain(player1Y, 0, 400);
        
        rectMode(CENTER);
        fill(0, 100, 255);
        rect(20, player1Y, PADDLE_WIDTH, PADDLE_HEIGHT);
        rect(width-20, player2Y, PADDLE_WIDTH, PADDLE_HEIGHT);
    };
    draw = function() {
        //Control Player 1
        if(keyIsPressed){
            if(keyCode === UP){
                movePlayerUp();   
        } else if(keyCode === DOWN){
                movePlayerDown();   
        }
        }
        //Draw the environment
        background(100, 0, 200);
        updatePlayer2();
        drawPlayers();
        drawScores();
        stroke(0, 200, 255);
        strokeWeight(2);
        line(width/2, 0, width/2, height);
        
        //Draw the ball
        ball.draw();
        
        if (!gameStarted) {
            t++;
            if (t >= PAUSE_TIME) {
                t = 0;
                gameStarted = true;
            }
            return;
        }
        
        ball.update();
        if(player1Score === 5){
            scene = "win";   
        }
        if(player2Score === 5){
            scene = "lose";
        }
    };
};

var drawScenePingPongHow = function(){
    background(100, 150, 200);
    textAlign(CENTER, CENTER);
    textSize(40);
    fill(200, 200, 200);
    text("How to Play", 200, 100);
    textSize(20);
    fill(100, 100, 100);
    text("Its quite simple. Move your paddle using\nthe UP and DOWN or the W ans S keys.\nWhoever gets to 5 wins!", 200, 200);
    var playPingPongButton = new CircleButton(200, 315, 100, "Play", 25, "pingPongGame");
    playPingPongButton.display();
    playPingPongButton.whenClicked();
    
};

var drawSceneRunGame = function(){
    background(255, 255, 255);
};

var drawSceneRunHow = function(){
    background(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(30);
    fill(0, 0, 255);
    text("WILL BE ADDED IN THE FUTURE, SORRY.", 50, 50, 300, 300);
    
    var homeButton = new CircleButton(360, 40, 60, "Home", 15, "home");
    homeButton.display();
    homeButton.whenClicked();
};

draw = function() {
    backgroundDesign();
    textFont(createFont("arial"));
    cursor("default");
    switch(scene) {
    case "home":
        drawSceneHome();
    break;
    case "about":
        drawSceneAbout();
    break;
    case "sub":
        drawSceneSub();
    break;
    case "projects":
        drawSceneProjects();
    break;
    case "games":
        drawSceneGamesMenu();
    break;
    case "dodgeHow":
        drawSceneDodgeHow();
    break;
    case "dodgeGame":
        drawSceneDodgeGame();
    break;
    case "clickerHow":
        drawSceneClickerHow();
    break;
    case "clickerGame":
        drawSceneClickerGame();
    break;
    case "pingPongHow":
        drawScenePingPongHow();
    break;
    case "pingPongGame":
        drawScenePingPongGame();
    break;
    case "runHow":
        drawSceneRunHow();
    break;
    case "runGame":
        drawSceneRunGame();
    break;
    case "lose":
        drawSceneLose();
    break;
    case "win":
        drawSceneWin();
    break;
    }
    
    //{
    speed+=0.05;
    b+=speed;
    
    if(b >= 255){
        speed = -5;   
    }
    //} //makes the cool background animated for all the scenes
    
    clicked = false;
    //background(255, 255, 255);
};

mouseClicked = function() {
    clicked = true;
};

