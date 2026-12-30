// Welcome to Balls!
// Just avoid the bad guys and survive as long as possible
// Arrow Keys to move
// I can barely even beat hard, so anything past that is impressive
// Epilepsy Warning any time you lose
// This is my first game in over 3 years, so I hope you like it!
// If you want to sub, do it here:https://www.khanacademy.org/computer-programming/spy-potatos-sub-page/4906422468296704
//{
var scene = 1;
var x = 200;
var y = 200;
var mouth = 0;
var mouthopen = true;
var dead = false;
var difficulty = 0;
var scoreGoal = 0;
var win = false;
var score = 0;
var input = [];
var badGuysLeft = [];
var badGuysUp = [];
var badGuysRight = [];
var badGuysDown = [];
var clickTimer = 0;
textAlign(CENTER);
rectMode(CENTER);
var player = function() {
    noStroke();
    fill (0, 153, 255);
    ellipse(x,y,40,40);
    noFill();
    stroke(0, 0, 0);
    arc(x,y+5,20,mouth,-900,90);
    ellipse(x-5,y-10,5,5);
    ellipse(x+5,y-10,5,5);
    if (mouth<=0) {
        mouthopen=true;
    }
    if (mouth >= 10) {
        mouthopen=false;
    }
    if (mouthopen) {
        mouth++;
    }
    if (!mouthopen) {
        mouth--;
    }
    if (x > 380) {
        x = 380;
    }
    if (x < 20) {
        x = 20;
    }
    if (y > 380) {
        y = 380;
    }
    if (y < 20) {
        y = 20;
    }
};
//left {
var badGuyLeft = function(x,y) {
    this.badX = x;
    this.badY = y;
    this.speedX = random(1,4);
    this.speedY = random(-2.5,2.5);
};
badGuyLeft.prototype.display = function() {
    noStroke();
    fill(255, 0, 0);
    ellipse(this.badX, this.badY, 40, 40);
    noFill();
    stroke(0, 0, 0);
    arc(this.badX,this.badY+5,20,mouth,-900,90);
    ellipse(this.badX-6,this.badY-10,5,5);
    ellipse(this.badX+6,this.badY-10,5,5);
};
badGuyLeft.prototype.move = function() {
    this.badX += this.speedX;
    this.badY += this.speedY;
    if (dist(x, y, this.badX, this.badY)<=40) {
        dead = true;
    }
    if (this.badX >= 450) {
        this.badX = -30;
        this.badY = random(0,400);
        this.speedX = random(1,4);
        this.speedY = random(-2.5,2.5);
    }
};
badGuyLeft.prototype.collide = function() {
    if (dist(this.badX,this.badY,x,y) < 40) {
        dead=true;
    }
};

//}
//Right {
var badGuyRight = function(x,y) {
    this.badX = x;
    this.badY = y;
    this.speedX = random(-4,-1);
    this.speedY = random(-2.5,2.5);
};
badGuyRight.prototype.display = function() {
    noStroke();
    fill(255, 0, 0);
    ellipse(this.badX, this.badY, 40, 40);
    noFill();
    stroke(0, 0, 0);
    arc(this.badX,this.badY+5,20,mouth,-900,90);
    ellipse(this.badX-6,this.badY-10,5,5);
    ellipse(this.badX+6,this.badY-10,5,5);
};
badGuyRight.prototype.move = function() {
    this.badX += this.speedX;
    this.badY += this.speedY;
    if (dist(x, y, this.badX, this.badY)<=40) {
        dead = true;
    }
    if (this.badX <= -50) {
        this.badX = 410;
        this.badY = random(0,400);
        this.speedX = random(-4,-1);
        this.speedY = random(-2.5,2.5);
    }
};
badGuyRight.prototype.collide = function() {
    if (dist(this.badX,this.badY,x,y) < 40) {
        dead=true;
    }
};

//}
//Up {
var badGuyUp = function(x,y) {
    this.badX = x;
    this.badY = y;
    this.speedX = random(-2.5,2.5);
    this.speedY = random(1,4);
};
badGuyUp.prototype.display = function() {
    noStroke();
    fill(255, 0, 0);
    ellipse(this.badX, this.badY, 40, 40);
    noFill();
    stroke(0, 0, 0);
    arc(this.badX,this.badY+5,20,mouth,-900,90);
    ellipse(this.badX-6,this.badY-10,5,5);
    ellipse(this.badX+6,this.badY-10,5,5);
};
badGuyUp.prototype.move = function() {
    this.badX += this.speedX;
    this.badY += this.speedY;
    if (dist(x, y, this.badX, this.badY)<=40) {
        dead = true;
    }
    if (this.badY >= 450) {
        this.badY = -30;
        this.badX = random(0,400);
        this.speedY = random(1,4);
        this.speedX = random(-2.5,2.5);
    }
};
badGuyUp.prototype.collide = function() {
    if (dist(this.badX,this.badY,x,y) < 40) {
        dead=true;
    }
};
//}
//Down {
var badGuyDown = function(x,y) {
    this.badX = x;
    this.badY = y;
    this.speedX = random(-2.5,2.5);
    this.speedY = random(-4,-1);
};
badGuyDown.prototype.display = function() {
    noStroke();
    fill(255, 0, 0);
    ellipse(this.badX, this.badY, 40, 40);
    noFill();
    stroke(0, 0, 0);
    arc(this.badX,this.badY+5,20,mouth,-900,90);
    ellipse(this.badX-6,this.badY-10,5,5);
    ellipse(this.badX+6,this.badY-10,5,5);
};
badGuyDown.prototype.move = function() {
    this.badX += this.speedX;
    this.badY += this.speedY;
    if (dist(x, y, this.badX, this.badY)<=40) {
        dead = true;
    }
    if (this.badY <= -50) {
        this.badY = 420;
        this.badX = random(0,400);
        this.speedY = random(-4,-1);
        this.speedX = random(-2.5,2.5);
    }
};
badGuyDown.prototype.collide = function() {
    if (dist(this.badX,this.badY,x,y) < 40) {
        dead=true;
    }
};
//}
keyPressed = function() {
    input[keyCode] = true;
};
keyReleased = function() {
    input[keyCode] = false;  
};
var clicked = false;
mouseClicked = function() {
    clicked = true;
};
var menu = function() {
    clickTimer=0;
    textAlign(CENTER);
    textFont(createFont("Trebuchet MS"));
    textSize(25);
    rectMode(CENTER);
    if (mouseX>=125&&mouseX<=275&&mouseY>=180&&mouseY<220) {
        stroke(66, 162, 245);
        strokeWeight(3);
        fill(255, 255, 255);
        rect(200,200,150,40);
        fill(66, 162, 245);
        text("Play",200,210);
        cursor(HAND);
    }
    else {
        fill(66, 162, 245);
        stroke(255, 255, 255);
        rect(200,200,150,40);
        fill(255, 255, 255);
        text("Play",200,210);
    }
    fill(66, 162, 245);
    textSize(200);
    text("Balls", 196, 165);
    if (mouseX>=125&&mouseX<=275&&mouseY>=180&&mouseY<220&&clicked) {
        scene=2;
    }
};
var difficultySelect = function() {
    clickTimer++;
    difficulty=0;
    rectMode(CENTER);
    background(255, 255, 255);
    fill(66, 162, 245);
    textSize(40);
    textAlign(CENTER, CENTER);
    text("Select a Difficulty", 200, 80);
    noStroke();
    if (mouseX>=60&&mouseX<=140&&mouseY>=135&&mouseY<=215) {
        strokeWeight(3);
        stroke(66, 162, 245);
        fill(255, 255, 255);
        rect(100,175,80,80);
        fill(66, 162, 245);
        textSize(15);
        text("500 points\n4 balls", 100, 175);
        if (clicked && clickTimer >= 10) {
            scene=3;
            difficulty = 1;
            scoreGoal = 500;
            for (var i = 0; i < difficulty; i++) {
                badGuysUp.push(new badGuyUp(random(0,400), -20));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysRight.push(new badGuyRight(420, random(0,400)));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysLeft.push(new badGuyLeft(-20, random(0,400)));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysDown.push(new badGuyDown(random(0,400), 420));
            }
        }     
    }
    else {
        fill(66, 162, 245);
        rect(100,175,80,80);
        fill(255, 255, 255);
        textSize(20);
        text("Very\nEasy", 100, 175);
    }
    noStroke();
    if (mouseX>=160&&mouseX<=240&&mouseY>=135&&mouseY<=215) {
        strokeWeight(3);
        stroke(66, 162, 245);
        fill(255, 255, 255);    
        rect(200,175,80,80);
        fill(66, 162, 245);
        textSize(15);
        text("500 points\n8 balls", 200, 175);
        if (clicked && clickTimer >= 10) {
            scene=3;
            difficulty = 2;
            scoreGoal = 500;
            for (var i = 0; i < difficulty; i++) {
                badGuysUp.push(new badGuyUp(random(0,400), -20));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysRight.push(new badGuyRight(420, random(0,400)));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysLeft.push(new badGuyLeft(-20, random(0,400)));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysDown.push(new badGuyDown(random(0,400), 420));
            }
        }
    }
    else {
        fill(66, 162, 245);
        rect(200,175,80,80);
        fill(255, 255, 255);
        textSize(20);
        text("Easy", 200, 175);
    }
    noStroke();
    if (mouseX>=260&&mouseX<=340&&mouseY>=135&&mouseY<=215) {
        strokeWeight(3);
        stroke(66, 162, 245);
        fill(255, 255, 255); 
        rect(300,175,80,80);
        fill(66, 162, 245);
        textSize(15);
        text("1500 points\n8 balls", 300, 175);
        if (clicked && clickTimer >= 10) {
            scene=3;
            difficulty = 2;
            scoreGoal = 1500;
            for (var i = 0; i < difficulty; i++) {
                badGuysUp.push(new badGuyUp(random(0,400), -20));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysRight.push(new badGuyRight(420, random(0,400)));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysLeft.push(new badGuyLeft(-20, random(0,400)));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysDown.push(new badGuyDown(random(0,400), 420));
            }
        }
    }
    else {
        fill(66, 162, 245);
        rect(300,175,80,80);
        fill(255, 255, 255);
        textSize(20);
        text("Normal", 300, 175);
    }
    noStroke();
    if (mouseX>=60&&mouseX<=140&&mouseY>=235&&mouseY<=315) {
        strokeWeight(3);
        stroke(66, 162, 245);
        fill(255, 255, 255);
        rect(100,275,80,80);
        fill(66, 162, 245);
        textSize(15);
        text("3000 points\n12 balls", 100, 275);
        if (clicked && clickTimer >= 10) {
            scene=3;
            difficulty = 3;
            scoreGoal = 3000;
            for (var i = 0; i < difficulty; i++) {
                badGuysUp.push(new badGuyUp(random(0,400), -20));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysRight.push(new badGuyRight(420, random(0,400)));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysLeft.push(new badGuyLeft(-20, random(0,400)));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysDown.push(new badGuyDown(random(0,400), 420));
            }
        }
    }
    else {
        fill(66, 162, 245);
        rect(100,275,80,80);
        fill(255, 255, 255);
        textSize(20);
        text("Hard", 100, 275);
    }
    noStroke();
    if (mouseX>=160&&mouseX<=240&&mouseY>=235&&mouseY<=315) {
        strokeWeight(3);
        stroke(66, 162, 245);
        fill(255, 255, 255);
        rect(200,275,80,80);
        fill(66, 162, 245);
        textSize(15);
        text("3000 points\n16 balls", 200, 275);
        if (clicked && clickTimer >= 10) {
            scene=3;
            difficulty = 4;
            scoreGoal = 3000;
            for (var i = 0; i < difficulty; i++) {
                badGuysUp.push(new badGuyUp(random(0,400), -20));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysRight.push(new badGuyRight(420, random(0,400)));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysLeft.push(new badGuyLeft(-20, random(0,400)));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysDown.push(new badGuyDown(random(0,400), 420));
            }
        }
    }
    else {
        fill(66, 162, 245);
        rect(200,275,80,80);
        fill(255, 255, 255);
        textSize(20);
        text("Very\nHard", 200, 275);
    }
    noStroke();
    if (mouseX>=260&&mouseX<=340&&mouseY>=235&&mouseY<=315) {
        strokeWeight(3);
        stroke(66, 162, 245);
        fill(255, 255, 255);
        rect(300,275,80,80);
        fill(66, 162, 245);
        textSize(15);
        text("5000 points\n20 balls", 300, 275);
        if (clicked && clickTimer >= 10) {
            scene=3;
            difficulty = 5;
            scoreGoal = 5000;
            for (var i = 0; i < difficulty; i++) {
                badGuysUp.push(new badGuyUp(random(0,400), -20));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysRight.push(new badGuyRight(420, random(0,400)));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysLeft.push(new badGuyLeft(-20, random(0,400)));
            }
            for (var i = 0; i < difficulty; i++) {
                badGuysDown.push(new badGuyDown(random(0,400), 420));
            }
        }
    }
    else {
        fill(66, 162, 245);
        rect(300,275,80,80);
        fill(255, 255, 255);
        textSize(15);
        text("Impossible", 300, 275);
    }
    noStroke();
};
var game = function() {
    player(x,y);
    text("Score: "+score, 350, 30);
    for (var i = 0; i < badGuysLeft.length; i++) {
        badGuysLeft[i].move();
        badGuysLeft[i].display();
        badGuysLeft[i].collide();
    }
    for (var i = 0; i < badGuysRight.length; i++) {
        badGuysRight[i].move();
        badGuysRight[i].display();
        badGuysRight[i].collide();
    }
    for (var i = 0; i < badGuysUp.length; i++) {
        badGuysUp[i].move();
        badGuysUp[i].display();
        badGuysUp[i].collide();
    }
    for (var i = 0; i < badGuysUp.length; i++) {
        badGuysDown[i].move();
        badGuysDown[i].display();
        badGuysDown[i].collide();
    }
    if (keyIsPressed) {
        if (input[RIGHT]) {
            x+=3;
        }
        else if (input[LEFT]) {
            x-=3;
        }
        if (input[UP]) {
            y-=3;
        }
        else if (input[DOWN]) {
            y+=3;
        }
    }
    if (score<scoreGoal&&!dead) {
        score++;
    }
    else if (score>=scoreGoal) {
        if (scoreGoal===500&&difficulty===1) {
            scene=4;
        }
        if (scoreGoal===500&&difficulty===2) {
            scene=5;
        }
        if (scoreGoal===1500&&difficulty===2) {
            scene=6;
        }
        if (scoreGoal===3000&&difficulty===3) {
            scene=7;
        }
        if (scoreGoal===3000&&difficulty===4) {
            scene=8;
        }
        if (scoreGoal===5000&&difficulty===5) {
            scene=9;
        }
    }
    if (dead) {
        scene=10;
    }
};
var veryEasyWin = function() {
    background(52, 166, 7);
    fill(255, 255, 255);
    textSize(25);
    text("You beat the easiest difficulty!\n", 200, 185);
    textSize(10);
    text("(thats not worth celebrating\n so go beat the next one)",200,350);
};
var easyWin = function () {
    fill(255, 255, 255);
    background(52, 166, 7);
    text("Wow!\nYou beat Easy!\nI bet it was Easy, so go try the next one", 200, 180);
};
var normalWin = function () {
    fill(255, 255, 255);
    background(52, 166, 7);
    text("Nice!\nYou are now Normal!\nIf you want to be Hard, go beat Hard", 200, 180 );
};
var hardWin = function () {
    fill(255, 255, 255);
    background(52, 166, 7);
    textSize(22);
    text("Congrats!\n Not many people have ever beaten that\nHard level", 200, 180);
    textSize(10);
    text("I'm writing this before ever playing\nso I honestly have no idea how many people will beat it.", 200,350);
};
var veryHardWin = function () {
    fill(255, 255, 255);
    background(52, 166, 7);
    textSize(22);
    text("You are crazy\nEven I have never beat this Very Hard\nlevel", 200, 180);
    textSize(10);
    text("go outside", 200,350);
};
var impossibleWin = function () {
    fill(255, 255, 255);
    background(52, 166, 7);
    textSize(22);
    text("I don't know if any human will ever see\nthis screen. If you see this, it means\nthat you aren't human, because you\njust did something Impossible.", 200, 180);
    textSize(10);
    text("other than me, of course", 200,350);
};
var loss = function() {
    fill(random(0,255),random(0,255),random(255));
    background(255, 0, 0);
    textSize(40);
    text("HAHA!!! You LOST!!!!", 200, 200);
    textSize(30);
    text("You only got "+score+" points!!!", 200, 300);
    if (clicked) {
        Program.restart();
    }
};
draw = function() {
    textAlign(CENTER);
    textFont(createFont("Trebuchet MS"));
    background(255, 255, 255);
    if (scene === 1) {
        menu();
    }
    if (scene === 2) {
        difficultySelect();
    }
    if (scene === 3) {
        game();
    }
    if (scene === 4) {
        veryEasyWin();
    }
    if (scene === 5) {
        easyWin();
    }
    if (scene === 6) {
        normalWin();
    }
    if (scene === 7) {
        hardWin();
    }
    if (scene === 8) {
        veryHardWin();
    }
    if (scene === 9) {
        impossibleWin();
    }
    if (scene === 10) {
        loss();
    }
    cursor(ARROW);
    clicked=false;
};
//}
