/** 
I present to you Confetti Basket, a game I made for New Year!

HOW TO PLAY: 
Use mouse to move the bowl
Collect as many confetti pieces as you can!

Spin-off proof is necessary this time to get on the leaderboard

LEADERBOARD:


1. Malygos 🐉  - 1220
2. ice to meet you - 1116
3. ★·.´ÃǪǗÃĹĮŇẸŘ`.·★ - 1079
4. ChooYumSpecial - 1105
5. The No-Sock Guy - 977
6. RivannaLovesCoding2008 - 915


All code is by me, although I did get the idea of rotating the rects from Vecxess.
**/







var confetti = [];
var score = 0;
var timer = 1500;
var start = false;
var playerX = 305;
var tTransparency = 255;
var TTFadeSpeed = 7.5;

for (var i = 0; i < 100; i++) {
    confetti.push(
        {
            x: random(0, width),
            y: random(-height, 0),
            w: random(7, 18),
            h: random(8, 20),
            rot: random(0, 360),
            rot_veloc: random(1.5, 3),
            fall_speed: random(2, 4),
            c1: random(0, 255),
            c2: random(0, 255),
            c3: random(0, 255),
            x_sway: random(-1.5, 1.5)
        }
    );
}

draw = function() {
    background(255, 255, 255);
    
    noStroke();
    
    mouseClicked = function() {
        start = true;
    };
    
    if (start === true) {
        timer -= 1;
        playerX = mouseX;
    }
    
    if (timer > 0 && timer < 1500) {
        fill(0, 0, 0);
        textFont(createFont("monospace"), 50);
        // text("Score: "+score, 282, 100);
        text(timer, 474, 100);
    }
    
    for (var i = 0; i < confetti.length; i++) {
        
        fill(confetti[i].c1, confetti[i].c2, confetti[i].c3);
        
        confetti[i].y += confetti[i].fall_speed;
        confetti[i].rot += confetti[i].rot_veloc;
        confetti[i].x += confetti[i].x_sway;
        
        pushMatrix();
        
        translate(confetti[i].x, confetti[i].y);
        rotate(confetti[i].rot);
        
        rect(0, 0, confetti[i].w, confetti[i].h);
        
        popMatrix();
        
        
    if (confetti[i].x > playerX && confetti[i].x < playerX+88 && confetti[i].y > 550)
    {
        confetti[i].c1 = 255;
        confetti[i].c2 = 255;
        confetti[i].c3 = 255;
        if (start === true && timer > 0) {
            score += 1;
        }
    }
        
        if (confetti[i].y > 610) {
            confetti[i].x = random(0, width);
            confetti[i].y = random(-height, 0);
            confetti[i].w = random(7, 18);
            confetti[i].h = random(8, 20);
            confetti[i].rot = random(0, 360);
            confetti[i].rot_veloc = random(1.5, 3);
            confetti[i].fall_speed = random(2, 4);
            confetti[i].c1 = random(0, 255);
            confetti[i].c2 = random(0, 255);
            confetti[i].c3 = random(0, 255);
            confetti[i].x_sway = random(-2, 2);
        }
    }
    
    fill(176, 98, 14);
    arc(playerX, 561, 127, 111, -3, 186);
    rect(playerX-60, 555, 123, 10);
    
    if (timer <= 0) {
        timer += 1;
        fill(0, 0, 0);
        textSize(69);
        text("Score: "+score, 86, 233);
        
        fill(0, 0, 0, tTransparency);
        textSize(30);
        text("Click to play again", 128, 377);
        
       tTransparency -= TTFadeSpeed;
        
        if (tTransparency < 0) {
            TTFadeSpeed = -TTFadeSpeed;
        }
        
        if (tTransparency > 250) {
            TTFadeSpeed = -TTFadeSpeed;
        }
       
        mouseClicked = function() {
            Program.restart();
        };
    }
    
    if (start === false) {
        textFont(createFont("monospace"), 30);
        fill(0, 0, 0, tTransparency);
        text("Click to start", 179, 225);
        
        tTransparency -= TTFadeSpeed;
        
        if (tTransparency < 0) {
            TTFadeSpeed = -TTFadeSpeed;
        }
        
        if (tTransparency > 250) {
            TTFadeSpeed = -TTFadeSpeed;
        }
        
        fill(0, 0, 0);
        textSize(60);
        text("Confetti Basket", 34, 100);
    }
};
