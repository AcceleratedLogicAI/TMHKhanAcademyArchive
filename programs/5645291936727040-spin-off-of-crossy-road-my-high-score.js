/**
Arrow keys or WASD to move.
Avoid the cars and trains and don't fall into the water.
Collect coins to buy new characters in the shop.
If you get into the leaderboard, put your score in the Tips & Thanks. Scores higher than 250 require spinoff proof.

Press T to get save code. Paste on line 26.

Made by wealR for ICC 2024

Sub here if you like it: 
https://www.khanacademy.org/computer-programming/my-subpage/5681493063155712

More than 2000 lines of code!!!

Credit to Larry Serflaten for Old 8-bit style (ATARI) font:
http://www.khanacademy.org/cs/retro-font/2583796852

Characters Credit:
Snowballs.io - https://www.khanacademy.org/computer-programming/i/5894021490098176
Superhot KA - https://www.khanacademy.org/computer-programming/i/4784812908920832
**/


// Copy down here
var saveCode = [true,10,10,15,20,30,30,50,0];
//Stop copy

var coinsCollected = saveCode.pop();
var characterCosts = saveCode;
noStroke();

var leaderboard = [['wealR', 319], ['Nobody', 0], ['Nobody', 0], ['Nobody', 0], ['Nobody', 0], ['Nobody', 0], ['Nobody', 0], ['Nobody', 0], ['Nobody', 0], ['Nobody', 0]];


var cDescriptions = ['Chicken', 'Mallard', 'Pigeon', 'Baby Duck', 'Snowballs.io', 'Superhot KA Blue', 'Superhot KA Red', 'Kirby'];

var charAt = 0;
var charX = 0;
//So that I know when a certain key is released
var keysR = [];
var keyReleased = function(){
    keysR[keyCode] = true;
    if(keysR[84]){
        println('var saveCode = [' + characterCosts.toString() + ',' + coinsCollected + '];');
    }
};

//Collisions - Credit to Liam K.
function rectRect(x1, y1, w1, h1, x2, y2, w2, h2){
    return x1 + w1 > x2 && y1 + h1 > y2 && x1 < x2 + w2 && y1 < y2 + h2;
}

//Arrays that store the different objects
var grassBackings = [];
var roads = [];
var particles = [];
var loseParticles = [];
var cars = [];
var trains = [];
var logs = [];
var coins = [];

//Some variables
var dead = false;
var cameraX = 185;
var cameraY = 185;
var addNewType = false;
var moving = false;
var touchingLog = false;
var inRiver = false;
var score = 0;

var newY = -120;
var timer = 0;
var scene = 'game';
var movedFirstMove = false;


//A lot of functions
function Grass(y, type){
    this.y = y;
    this.type = type;
    this.colors = [color(0, 161, 3), color(0, 166, 3)];
    this.display = function(){
        //It's either light green or dark green
        fill(this.colors[this.type]);
        rect(-200, this.y, 800, 40);
    };
}
function Particle(x, y, vh){
    this.x = x;
    this.y = y;
    this.c = color(0, 0, 0, 5);
    this.xDir = random(-2, 2);//The direction it goes in x-axis
    this.yDir = random(0.5, 1.5);//The direction it goes in y-axis
    this.opac = 150;//Opacity
    this.vh = vh;//What direction the player is going in
    this.display = function(){
        pushMatrix();
        translate(this.x, this.y);
        fill(this.c, this.opac);
        ellipse(0, 0, 4, 4);
        popMatrix();
    };
    this.move = function(){
        //If the player is going-
        if(this.vh === 'l'){
            //left, go right
            this.xDir = random(0.5, 1.5);
            this.yDir = random(-2, 2);
            this.vh = false;
        } else if(this.vh === 'r'){
            //right, go left
            this.xDir = random(-0.5, -1.5);
            this.yDir = random(-2, 2);
            this.vh = false;
        } else if(this.vh === 'd'){
            //down, go up
            this.xDir = random(-2, 2);
            this.yDir = random(-0.5, -1.5);
            this.vh = false;
        }
        this.x += this.xDir;
        this.y += this.yDir;
        this.opac -= 1;
    };
    this.done = function(){
        return this.opac < 1;//Return if it is invisible
    };
    this.update = function(){
        this.display();
        this.move();
    };
}
function loseParticle(x, y, c){
    this.x = x;
    this.y = y;
    this.c = c[Math.round(random())];//chooses a random color from the array
    this.xDir = random(-0.5, 0.5);
    this.yDir = random(-0.5, 0.5);
    this.opac = 150;
    this.display = function(){
        pushMatrix();
        translate(this.x, this.y);
        fill(this.c, this.opac);
        ellipse(0, 0, 7, 7);
        popMatrix();
    };
    this.move = function(){
        this.x += this.xDir;
        this.y += this.yDir;
        this.opac -= 1;
    };
    this.done = function(){
        return this.opac < 1;
    };
    this.update = function(){
        this.display();
        this.move();
    };
}
function Characters(x, y, type, sz){
    pushMatrix();
    translate(x - ((sz - 1) * 5), y - ((sz - 1) * 20));
    scale(sz);
    switch (type){
        case 0:
            fill(255);
            rect(15, 10, 10, 16);
            fill(215);
            rect(25, 18, 4, 10);
            rect(11, 18, 4, 10);
            rect(15, 25, 11, 4);
            rect(16, 29, 9, 2);
            fill(255, 0, 0);
            rect(18, 13, 4, 8);
            fill(255, 136, 0);
            rect(18, 6, 4, 4);
        break;
        case 1:
            fill(0, 115, 0);
            rect(15, 10, 10, 16);
            fill(110, 64, 21);
            rect(25, 18, 4, 10);
            rect(11, 18, 4, 10);
            rect(15, 25, 11, 4);
            rect(16, 29, 9, 2);
            fill(255, 200, 0);
            rect(17, 7, 6, 3);
            fill(255);
            rect(14, 12, 1, 4);
            rect(25, 12, 1, 4);
        break;
        case 2:
            translate(0, 4);
            fill(145, 148, 151);
            rect(15, 10, 10, 10);
            fill(122);
            rect(15, 20, 10, 5);
            rect(12, 19, 3, 2);
            rect(25, 19, 3, 2);
            rect(12, 15, 3, 2);
            rect(25, 15, 3, 2);
            fill(63);
            rect(15, 25, 10, 2);
            rect(12, 21, 3, 2);
            rect(25, 21, 3, 2);
            rect(12, 17, 3, 2);
            rect(25, 17, 3, 2);
            rect(19, 7, 2, 3);
            fill(200, 202, 203);
            rect(19, 8, 2, 2);
            fill(255);
            rect(14, 12, 1, 4);
            rect(25, 12, 1, 4);
        break;
        case 3:
            fill(255, 252, 71);
            rect(15, 10, 10, 12);
            fill(237, 221, 0);
            rect(25, 15, 4, 10);
            rect(11, 15, 4, 10);
            rect(15, 22, 11, 4);
            rect(16, 26, 9, 2);
            fill(255, 68, 0);
            rect(18, 6, 4, 4);
        break;
        case 4:
            stroke(239, 210, 187);
            fill(250, 226, 203);
            ellipse(20, 19, 20, 20);
            ellipse(11, 13, 7, 7);
            ellipse(29, 13, 7, 7);
            noStroke();
        break;
        case 5:
            fill(62, 92, 97);
            ellipse(20, 19, 20, 20);
            stroke(62, 92, 97);
            strokeWeight(3);
            line(20, 0, 20, 6);
            strokeWeight(2);
            stroke(237, 237, 237);
            line(23, 13, 23, 18);
            line(17, 13, 17, 18);
            noStroke();
        break;
        case 6:
            fill(216, 74, 90);
            ellipse(20, 19, 20, 20);
            stroke(62, 92, 97);
            strokeWeight(3);
            line(20, 0, 20, 6);
            strokeWeight(2);
            stroke(237, 237, 237);
            line(23, 13, 23, 18);
            line(17, 13, 17, 18);
            noStroke();
        break;
        case 6:
            fill(216, 74, 90);
            ellipse(20, 19, 20, 20);
            stroke(62, 92, 97);
            strokeWeight(3);
            line(20, 0, 20, 6);
            strokeWeight(2);
            stroke(237, 237, 237);
            line(23, 13, 23, 18);
            line(17, 13, 17, 18);
            noStroke();
        break;
        case 7:
            fill(179, 41, 56);
            ellipse(12, 20 + sin(frameCount * 10) * 3, 7, 7);
            ellipse(28, 20 + cos(frameCount * 10) * 3, 7, 7);
            fill(244, 181, 205);
            ellipse(20, 19, 20, 20);
            ellipse(11, 15, 6, 6);
            ellipse(29, 16, 6, 6);
            fill(0);
            ellipse(23, 11, 2, 4);
            ellipse(17, 11, 2, 4);
            fill(255);
            ellipse(23, 10.5, 1, 2);
            ellipse(17, 10.5, 1, 2);
        break;
    }
    popMatrix();
}
function Player(x, type){
    this.x = x;
    this.y = 305;
    this.w = 30;
    this.h = 20;
    this.dirX = x;//How much we have to change the x by
    this.dirY = this.y - 120;//How much we have to change the y by
    this.yChange = this.y;//If you go down, the camera doesn't change
    this.r = 0;//rotation
    this.s = 1.2;//scale
    this.turn = false;//if you are turning
    this.jump = false;//if you are jumping
    this.jumpS = 0.02;//jump speed
    this.type = type;
    this.display = function(){
        pushMatrix();
        if(this.type === 2){
            translate(1, 2);
        }
        translate(this.x + 19, this.y + 19);
        scale(this.s);
        rotate(this.r);
        translate(-19, -19);
        if(this.type === 2){
            translate(-1, -2);
        }
        Characters(0, 0, this.type, 1);
        popMatrix();
    };
    this.move = function(){
        //If you are carried outside of the screen by a log
        if(cameraX > 380 || cameraX < 0){
            dead = true;
        }
        
        if(keysR[38] || keysR[87]){
            if(this.yChange === 185){
                this.dirY += 40;
                grassBackings.push(new Grass(185 - this.dirY, ((this.dirY + 55) / 40) % 2));
                if(newY > (-300-cameraY)){
                    addNewType = true;
                }
            } else {
                this.yChange -= 40;
            }
            this.turn = false;
            keysR[87] = false;
            keysR[38] = false;
            this.jump = true;
        } else if(keysR[40] || keysR[83]){
            if(this.yChange < 340){
                this.yChange += 40;
            }
            this.turn = 'down';
            keysR[40] = false;
            keysR[83] = false;
            this.jump = true;
        } else if(keysR[37] || keysR[65]){
            if(this.dirX + 40 <= 380){
                this.dirX += 40;
            }
            this.turn = 'left';
            keysR[37] = false;
            keysR[65] = false;
            this.jump = true;
        } else if(keysR[39] || keysR[68]){
            if(this.dirX - 40 >= 0){
                this.dirX -= 40;
            }
            this.turn = 'right';
            keysR[39] = false;
            keysR[68] = false;
            this.jump = true;
        }
        
        //Jumping makes you bigger
        if(this.jump){
            this.s += this.jumpS;
            if(this.s > 1.4){
                this.jumpS = -0.07;
            }
            if(this.s < 1.2){
                this.jumpS = 0.05;
                this.jump = false;
                this.s = 1.2;
            }
        }
        
        //So that the camera doesn't increment by 40.
        if(cameraX > this.dirX){
            if(cameraX - this.dirX < 5){
                cameraX -= 1;
            } else {
                cameraX -= 5;
                if(frameCount % 3 === 0){particles.push(new Particle(408 - cameraX, this.y - (cameraY - 218), 'r'));}
            }
        } else if(cameraX < this.dirX){
            if(this.dirX - cameraX < 5){
                cameraX += 1;
            } else {
                cameraX += 5;
                if(frameCount % 3 === 0){particles.push(new Particle(408 - cameraX, this.y - (cameraY - 218), 'l'));}
            }
        }
        if(cameraY > this.dirY){
            cameraY -= 5;
            moving = true;
            if(frameCount % 3 === 0){particles.push(new Particle(408 - cameraX, this.y - (cameraY - 218), 'd'));}
        } else if(cameraY < this.dirY){
            cameraY += 5;
            moving = true;
            if(frameCount % 3 === 0){particles.push(new Particle(408 - cameraX, this.y - (cameraY - 218), 'u'));}
        } else {
            moving = false;
        }
        //For when you go down and camera doesn't change
        if(this.y > this.yChange){
            this.y -= 5;
            particles.push(new Particle(408 - cameraX, this.y - (cameraY - 218), 'u'));
            movedFirstMove = true;
        } else if(this.y < this.yChange){
            this.y += 5;
            particles.push(new Particle(408 - cameraX, this.y - (cameraY - 218), 'd'));
            movedFirstMove = true;
        }
        
        //Rotation stuff
        if(this.r === 270){
            this.r = -90;
        }
        if(this.r === -180){
            this.r = 180;
        }
        if(this.turn === 'left' && (this.r !== -90 && this.r !== 270)){
            if(this.r >= 180){
                this.r += 5;
            } else {
                this.r -= 5;
            }
        } else if(this.turn === 'right' && this.r !== 90){
            if(this.r > 90){
                this.r -= 5;
            } else {
                this.r += 5;
            }
        } else if(this.turn === 'down' && this.r !== 180){
            if(this.r <= -90){
                this.r -= 5;
            } else {
                this.r += 5;
            }
        } else if(!this.turn && this.r !== 0){
            if(this.r > 0){
                this.r -= 5;
            } else {
                this.r += 5;
            }
        }
    };
    this.update = function(){
        this.display();
        //Can't move if you are dead
        if(timer === 0){
            this.move();
        }
    };
}
for(var i = 0; i < characterCosts.length; i++){
    if(characterCosts[i] === true){
        var player = new Player(185, i);
        break;
    }
}
function Coin(x, y){
    this.x = x;
    this.y = y;
    this.collected = false;
    this.timer = 0;
    this.done = false;
    this.display = function(){
        pushMatrix();
        translate(this.x, this.y);
        scale(0.6);
        fill(255, 217, 0);
        rect(5, 0, 20, 5);
        rect(0, 5, 30, 20);
        rect(5, 25, 20, 5);
        fill(156, 0, 0);
        rect(10, 9, 10, 3);
        rect(10, 18, 10, 3);
        rect(10, 9, 3, 10);
        popMatrix();
    };
    this.collideP = function(){
        var playerY = player.y - (cameraY - 200);
        var playerX = 385 - cameraX;
        return rectRect(this.x, this.y, 18, 18, playerX + 10, playerY + 5, player.w, player.h);
    };
    this.handleColP = function(){
        if(this.collideP()){
            this.collected = true;
        }
    };
    this.moveToCorner = function(){
        if(this.timer === 0){
            this.y = player.y;
            this.x = 185;
            this.timer++;
        }
        if(this.x < 362){
            this.x += 7;
        }
        if(this.y > 22){
            this.y -= 7;
        } else if(this.x >= 362 && this.y <= 22){
            if(this.timer === 1){
                coinsCollected++;
                this.done = true;
                this.timer++;
            }
        }
    };
    this.collideLog = function(obj){
        return rectRect(obj.x, obj.y, obj.w, 40, this.x, this.y, 18, 18);
    };
    this.update = function(){
        this.display();
        this.handleColP();
    };
}
var coinToShow = new Coin(372, 20);
function Car(x, y, dir){
    this.x = x;
    this.y = y;
    this.speed = random(3, 4);
    this.colorScheme = [[color(163, 199, 136), color(182, 229, 141)], [color(88, 145, 201), color(108, 146, 196)], [color(231, 0, 22), color(241, 0, 22)], [color(230, 107, 0), color(240, 120, 0)], [color(163, 70, 163), color(201, 113, 201)]];
    this.colorIndex = Math.round(random(0, 4));
    this.type = random() * 3;
    this.w = 50;
    this.dir = dir;
    this.display = function(){
        pushMatrix();
        translate(this.x, this.y + 7.5);
        textAlign(LEFT, BASELINE);
        if(this.dir < 0){
            scale(-1, 1);
            translate(-this.w, 0);
        }
        if(this.type < 2){
            //Normal Cars
            fill(this.colorScheme[this.colorIndex][0]);
            rect(0, 0, 50, 25, 5);
            fill(this.colorScheme[this.colorIndex][1]);
            rect(4, 6, 24, 13);
            rect(35, 2, 13, 21);
            fill(45, 89, 108);
            beginShape();
            vertex(35, 1);
            bezierVertex(38, 13, 38, 13, 35, 24);
            vertex(27, 18);
            bezierVertex(28, 12, 28, 12, 27, 7);
            endShape();
            quad(34, 1, 27, 6, 19, 6, 19, 1);
            quad(34, 24, 27, 19, 19, 19, 19, 24);
            beginShape();
            vertex(5, 6);
            bezierVertex(4, 11, 4, 11, 5, 19);
            vertex(3, 24);
            bezierVertex(1.5, 12.5, 1.5, 12.5, 3, 1);
            endShape();
            quad(17, 1, 17, 6, 8, 6, 5, 1);
            quad(17, 24, 17, 19, 8, 19, 5, 24);
            fill(245, 92, 67);
            rect(1, 0, 2, 2, 20, 0, 0, 0);
            rect(1, 23, 2, 2, 0, 0, 0, 100);
            rect(47, 0, 2, 2, 0, 20, 0, 0);
            rect(47, 23, 2, 2, 0, 0, 20, 0);
        } else if(this.type < 2.5){
            //Police Car
            fill(43, 149, 214);
            rect(0, 0, 50, 25, 5);
            fill(66, 168, 237);
            rect(1, 1, 10, 23, 3);
            beginShape();
            vertex(35, 2);
            vertex(48, 3);
            vertex(48, 22);
            vertex(35, 23);
            bezierVertex(37, 12, 37, 12, 35, 2);
            endShape();
            fill(215, 233, 228);
            rect(8, 2, 27, 21, 2);
            fill(46, 78, 101);
            beginShape();
            vertex(35, 23);
            bezierVertex(37, 12, 37, 12, 35, 2);
            vertex(30, 5);
            bezierVertex(31, 12.5, 31, 12.5, 30, 20);
            endShape();
            beginShape();
            vertex(34, 2);
            vertex(28, 5);
            vertex(22, 5);
            vertex(22, 2);
            endShape();
            beginShape();
            vertex(34, 23);
            vertex(28, 20);
            vertex(22, 20);
            vertex(22, 23);
            endShape();
            beginShape();
            vertex(20, 2);
            vertex(20, 5);
            vertex(15, 5);
            vertex(10, 2);
            endShape();
            beginShape();
            vertex(20, 23);
            vertex(20, 20);
            vertex(15, 20);
            vertex(10, 23);
            endShape();
            beginShape();
            vertex(13, 6);
            bezierVertex(12.25, 12, 12.25, 12, 13, 19);
            vertex(8, 22);
            bezierVertex(6, 12.5, 6, 12.5, 8, 3);
            endShape();
            fill(218, 231, 233);
            pushMatrix();
            textFont(createFont("Trebuchet MS"), 5);
            rotate(-90);
            text("POLICE", -21, 43);
            popMatrix();
            pushMatrix();
            textFont(createFont("Trebuchet MS"), 3);
            rotate(90);
            text("POLICE", 8, -3);
            popMatrix();
            fill(0, 176, 253);
            rect(25, 6, 2, 4);
            fill(83, 96, 95);
            rect(25, 10, 2, 4);
            fill(230, 0, 12);
            rect(25, 14, 2, 4);
            fill(161, 6, 42);
            rect(0, 4, 1, 4);
            rect(0, 17, 1, 4);
            fill(107, 128, 133);
            rect(48, 2, 2, 3, 5, 0, 5, 0);
            rect(48, 20, 2, 3, 5, 0, 5, 0);
            fill(224, 192, 122);
            rect(48, 1, 1.5, 1.5, 0.5);
            rect(48, 22, 1.5, 1.5, 0.5);
        } else if(this.type <= 3){
            //The big truck
            translate(0, -5);
            this.w = 95;
            fill(128, 54, 64);
            rect(0, 0, 70, 35, 2);
            fill(101, 59, 71);
            rect(5, -0.6, 20, 1);
            rect(5, 35, 20, 1);
            fill(146, 173, 179);
            rect(59, -2, 10, 2, 2, 2, 0, 0);
            rect(59, 35, 10, 2, 0, 0, 2, 2);
            fill(185, 119, 105);
            rect(2, 2, 67, 30.5);
            for(var i = 0; i < 4; i++){
                fill(123, 53, 58);
                rect(9 + i * 15, 0, 0.5, 35);
                fill(185, 119, 105);
                rect(10 + i * 15, 1, 3, 33);
                fill(211, 145, 129);
                rect(13 + i * 15, 1, 0.5, 33);
            }
            fill(141, 123, 122);
            rect(70, 1, 25, 33, 0, 5, 5, 0);
            fill(191, 172, 168);
            rect(70, 5, 12, 25);
            rect(84.5, 2, 9, 31, 0, 10, 10, 0);
            fill(33, 71, 93);
            rect(81, -3, 3, 4, 0, 5, 0, 0);
            rect(81, 34, 3, 4, 0, 0, 5, 0);
            beginShape();
            vertex(85, 2);
            bezierVertex(88, 17, 88, 17, 85, 33);
            vertex(78, 30);
            bezierVertex(80, 17, 80, 17, 78, 5);
            endShape();
            quad(83, 2, 77, 5, 72, 5, 72, 2);
            quad(83, 33, 77, 30, 72, 30, 72, 33);
            fill(228, 140, 59);
            rect(93, 4, 2, 2);
            rect(93, 30, 2, 2);
            fill(150);
            rect(93, 6, 2, 3);
            rect(93, 27, 2, 3);
        }
        popMatrix();
    };
    this.move = function(){
        if(this.dir > 0){
            this.x += this.speed;
        } else {
            this.x -= this.speed;
        }
    };
    this.collideP = function(){
        var playerY = player.y - (cameraY - 200);
        var playerX = 385 - cameraX;
        return rectRect(this.x, this.y + 2.5, this.w, 30, playerX + 10, playerY + 5, player.w, player.h);
    };
    this.update = function(){
        this.display();
        this.move();
    };
}
function Train(x, y, dir){
    this.x = x;
    this.y = y;
    this.numOfCars = Math.round(random(3, 6));
    this.w = this.numOfCars * 105;
    this.dir = dir;
    this.display = function(){
        pushMatrix();
        translate(this.x, this.y);
        if(this.dir < 0){
            scale(-1, 1);
            translate(-this.w, 0);
        }
        for(var i = 0; i < this.numOfCars; i++){
            fill(59, 59, 59);
            rect(0 + i * 105, 2.5, 100, 35, 10);
            if(i === 0){
                fill(0, 102, 3);
                rect(0 + i * 105, 2.5, 100, 10, 10, 0, 0, 0);
                rect(0 + i * 105, 28, 100, 10, 0, 0, 0, 10);
                fill(92);
                rect(20 + i * 105, 12.5, 10, 15);
                rect(-2 + i * 105, 12.5, 13, 15, 5, 0, 0, 5);
            } else if(i === this.numOfCars - 1){
                fill(0, 102, 3);
                rect(0 + i * 105, 2.5, 100, 10, 0, 10, 0, 0);
                rect(0 + i * 105, 28, 100, 10, 0, 0, 10, 0);
                fill(92);
                rect(88 + i * 105, 12.5, 13, 15, 0, 5, 5, 0);
                rect(70 + i * 105, 12.5, 10, 15);
            } else {
                fill(0, 102, 3);
                rect(0 + i * 105, 2.5, 100, 10);
                rect(0 + i * 105, 28, 100, 10);
                fill(92);
                rect(15 + i * 105, 12.5, 10, 15);
                rect(74 + i * 105, 12.5, 10, 15);
            }
            if(i !== this.numOfCars - 1){
                fill(110, 110, 110);
                rect(100 + i * 105, 17.5, 5, 5);
            }
        }
        popMatrix();
    };
    this.move = function(){
        if(this.dir < 0){
            this.x -= 10;
        } else {
            this.x += 10;
        }
    };
    this.collideP = function(){
        var playerY = player.y - (cameraY - 200);
        var playerX = 385 - cameraX;
        return rectRect(this.x - 10, this.y + 2.5, this.w, 35, playerX + 10, playerY + 5, player.w, player.h);
    };
    this.update = function(){
        this.display();
        this.move();
    };
}
function Log(x, y, direction){
    this.x = x;
    this.y = y;
    this.w = random(50, 120);
    this.yPos = [];
    this.xPos = [];
    this.topPos = [];
    this.rightPos = [];
    this.botPos = [];
    this.leftPos = [];
    this.setPos = 0;
    this.dir = direction;
    this.speed = 1;
    this.timer = 0;
    this.display = function(){
        pushMatrix();
        translate(this.x, this.y);
        if(this.setPos === 0){
            for(var i = 0; i < 40; i++){
                this.xPos.push(random(3, this.w - 3));
            }
            for(var i = 0; i < 40; i++){
                this.yPos.push(random(7, 31));
            }
            for(var i = 0; i < Math.round(this.w / 10); i++){
                this.topPos.push(random(3, 6));
            }
            for(var i = 1; i < 4; i++){
                this.rightPos.push(random(this.w - 3, this.w + 3));
            }
            for(var i = Math.round(this.w / 10) - 1; i >= 0; i--){
                this.botPos.push(random(32, 36));
            }
            for(var i = 3; i > 0; i--){
                this.leftPos.push(random(-3, 3));
            }
            this.setPos++;
        }
        fill(156, 83, 0);
        beginShape();
        vertex(0, 5);
        for(var i = 0; i < Math.round(this.w / 10); i++){
            vertex(i * 10, this.topPos[i]);
        }
        vertex(this.w, 5);
        for(var i = 1; i < 4; i++){
            vertex(this.rightPos[i], i * 10);
        }
        vertex(this.w, 35);
        for(var i = Math.round(this.w / 10) - 1; i >= 0; i--){
            vertex(i * 10, this.botPos[i]);
        }
        vertex(0, 35);
        for(var i = 3; i > 0; i--){
            vertex(this.leftPos[i], i * 10);
        }
        endShape();
        strokeWeight(1);
        for(var i = 0; i < 20; i++){
            stroke(87, 54, 0);
            line(this.xPos[i], this.yPos[i], this.xPos[i + 20], this.yPos[i]);
        }
        noStroke();
        popMatrix();
    };
    this.move = function(){
        if(this.dir < 0){
            this.speed = -1;
        } else if(this.dir >= 0){
            this.speed = 1;
        }
        this.x += this.speed;
    };
    this.collideP = function(){
        var playerY = player.y - (cameraY - 200);
        var playerX = 385 - cameraX;
        return rectRect(this.x + 4, this.y, this.w - 8, 40, playerX + 10, playerY + 5, 20, 30);
    };
    this.handleColP = function(){
        if(this.collideP()){
            if(this.dir >= 0){
                player.dirX -= 1;
            } else {
                player.dirX += 1;
            }
        }
    };
    this.update = function(){
        this.display();
        this.move();
        this.handleColP();
    };
}
function RoadType(y, type, dir){
    this.y = y;
    this.type = type;
    this.timeNew = random(2, 10);
    this.trainComing = false;
    this.dir = dir;
    this.timer = 0;
    this.display = function(){
        pushMatrix();
        translate(15, this.y);
        switch(type) {
            case 'roadM':
                fill(82, 82, 82);
                rect(-200, 0, 800, 40);
                fill(140, 140, 140);
                for(var i = 0; i < 10; i++){
                    rect(-225 + i * 100, -2, 50, 4);
                    rect(-225 + i * 100, 38, 50, 4);
                }
            break;
            case 'road': 
                fill(82, 82, 82);
                rect(-200, 0, 800, 40);
            break;
            case 'railway':
                fill(61, 35, 0);
                for(var i = 0; i < 35; i++){
                    rect(-200 + i * 25, 2.5, 5, 35);
                }
                fill(94, 94, 94);
                rect(-200, 5, 800, 5);
                rect(-200, 30, 800, 5);
                if(this.trainComing){
                    fill(255, 0, 0, 50);
                    rect(-200, 5, 800, 30);
                }
            break;
            case 'river':
                fill(0, 137, 191);
                rect(-200, 0, 800, 40);
            break;
        }
        popMatrix();
    };
    this.addObjects = function(){
        switch(this.type){
            case 'road':
            case 'roadM':
                this.timeNew--;
                if(this.timeNew < 0){
                    if(this.dir > 0){
                        cars.push(new Car(-300, this.y, this.dir));
                    } else {
                        cars.push(new Car(650, this.y, this.dir));
                    }
                    this.timeNew = random(140, 160);
                }
            break;
            case 'railway':
                this.timeNew--;
                if(this.timeNew < 0){
                    if(this.dir < 0){
                        trains.push(new Train(850, this.y, this.dir));
                    } else {
                        trains.push(new Train(-800, this.y, this.dir));
                    }
                    this.timeNew = random(400, 500);
                }
                if(this.timeNew > 50 && this.timeNew < 300){
                    this.trainComing = false;
                } else {
                    this.trainComing = true;
                }
            break;
            case 'river':
                this.timeNew--;
                if(this.timeNew < 0){
                    if(this.dir >= 0){
                        logs.push(new Log(-350, this.y, this.dir));
                        if(random() > 0.7){
                            coins.push(new Coin(random(-340 + (logs[logs.length - 1].w) - 20, -340), this.y + 11));
                        }
                    } else {
                        logs.push(new Log(650, this.y, this.dir));
                        if(random() > 0.7){
                            coins.push(new Coin(random(651, 651 + logs[logs.length - 1].w  - 20), this.y + 11));
                        }
                    }
                    this.timeNew = random(300, 350);
                }
            break;
        }
    };
    this.collideP = function(){
        var playerY = player.y - (cameraY - 200);
        var playerX = 385 - cameraX;
        return rectRect(15, this.y, 400, 40, playerX + 10, playerY + 5, 20, 30);
    };
    this.fallIntoRiver = function(){
        if(this.collideP()){
            this.timer++;
            if(this.timer === 6){
                if(!touchingLog){
                    inRiver = true;
                    dead = true;
                }
                this.timer = 0;
            }
            if(touchingLog){
                this.timer = 0;
            }
        }
    };
    this.update = function(){
        this.display();
        this.addObjects();
        if(this.type === 'river'){
            this.fallIntoRiver();
        }
        this.collideP();
    };
}

//The roads to start with
roads.push(new RoadType(80, 'roadM', random(-1, 1)), new RoadType(120, 'road', random(-1, 1)), new RoadType(40, 'road', random(-1, 1)));

//Push some grass on first
for(var i = 0; i < 12; i++){
    grassBackings.push(new Grass(i * 40, i % 2));
}

var rectSz = 1;

//This is made by me
function crossyRoad(x, y){
    var pixelSize = 4;
    var colors = {
        'w': color(255, 255, 255),
        'b': color(0, 0, 0),
    }; 
    var pixelArt = [
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'bbwwwwwwwwwbbwwwwwwwwwbbbbwwwwwwwwbbbbwwwwwwwwwbbbwwwwwwwwwbbwwwwbbwwwwb',
        'bwwwwwwwwwwbbwwwwwwwwwwbbwwwwwwwwwwbbwwwwwwwwwwbbwwwwwwwwwwbbwwwwbbwwwwb',
        'bwwwbbbbbbbbbwwwwbbwwwwbbwwwwbbwwwwbbwwwwbbbbbbbbwwwwbbbbbbbbwwwwbbwwwwb',
        'bwwwbbbbbbbbbwwwwbbwwwwbbwwwwbbwwwwbbwwwwbbbbbbbbwwwwbbbbbbbbwwwwbbwwwwb',
        'bwwwbbbbbbbbbwwwwwwwwwbbbwwwwbbwwwwbbwwwwwwwwwbbbwwwwwwwwwbbbwwwwwwwwwwb',
        'bwwwbbbbbbbbbwwwwwwwwwbbbwwwwbbwwwwbbbwwwwwwwwwbbwwwwwwwwwbbbbwwwwwwwwbb',
        'bwwwbbbbbbbbbwwwwbbwwwwbbwwwwbbwwwwbbbbbbbbwwwwbbbbbbbbwwwwbbbbbwwwwbbbb',
        'bwwwbbbbbbbbbwwwwbbwwwwbbwwwwwwwwwwbbbbbbbbwwwwbbbbbbbbwwwwbbbbbwwwwbbbb',
        'bwwwwwwwwwwbbwwwwbbwwwwbbwwwwwwwwwwbbwwwwwwwwwwbbwwwwwwwwwwbbbbbwwwwbbbb',
        'bbwwwwwwwwwbbwwwwbbwwwwbbbwwwwwwwwbbbwwwwwwwwwbbbwwwwwwwwwbbbbbbwwwwbbbb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        '            bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        '            bwwwwwwwwwbbbbwwwwwwwwbbbbwwwwwwwwbbbwwwwwwwwbbb',
        '            bwwwwwwwwwwbbwwwwwwwwwwbbwwwwwwwwwwbbwwwwwwwwwwb',
        '            bwwwwbbwwwwbbwwwwbbwwwwbbwwwwbbwwwwbbwwwwbbwwwwb',
        '            bwwwwbbwwwwbbwwwwbbwwwwbbwwwwbbwwwwbbwwwwbbwwwwb',
        '            bwwwwwwwwwbbbwwwwbbwwwwbbwwwwwwwwwwbbwwwwbbwwwwb',
        '            bwwwwwwwwwbbbwwwwbbwwwwbbwwwwwwwwwwbbwwwwbbwwwwb',
        '            bwwwwbbwwwwbbwwwwbbwwwwbbwwwwbbwwwwbbwwwwbbwwwwb',
        '            bwwwwbbwwwwbbwwwwwwwwwwbbwwwwbbwwwwbbwwwwbbwwwwb',
        '            bwwwwbbwwwwbbwwwwwwwwwwbbwwwwbbwwwwbbwwwwwwwwwwb',
        '            bwwwwbbwwwwbbbwwwwwwwwbbbwwwwbbwwwwbbwwwwwwwwwbb',
        '            bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
    ];
    pushMatrix();
    translate(x, y);
    for(var i = 0; i < pixelArt.length; i++) {
        for(var j = 0; j < pixelArt[i].length; j++) {
            var char = pixelArt[i][j];
            if(char !== " ") {
                noStroke();
                fill(colors[char]);
                rect(j * pixelSize, i * pixelSize, pixelSize, pixelSize);
            }
        }
    }
    popMatrix();
}

var images = {
    threeD: function(){
        background(0, 0);
        pushMatrix();
        rotate(11);
        for(var i = 0; i < 10; i++){
            crossyRoad(50 - i * 2, 0 + i * 2);
        }
        popMatrix();
        return get(0, 0, 400, 400);
    },
};
//Converters functions to images
function cacheImages(obj) {
    var keys = Object.keys(obj);
    for (var i = 0; i < keys.length; i++) {
        images[keys[i]] = images[keys[i]]();
    }
}
cacheImages(images);

//Also made by me
var crossyRX = 35;
var pixelSizeN = 3;
var colorsN = {
        'w': color(255, 255, 255),
        'b': color(0, 0, 0),
    }; 
var numbers = [
    [
        ' bbbbbbbbbb ',
        'bbwwwwwwwwbb',
        'bwwwwwwwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwwwwwwwb',
        'bbwwwwwwwwbb',
        ' bbbbbbbbbb ',
    ],
    [
        'bbbbbbb ',
        'bwwwwbbb',
        'bwwwwwbb',
        'bbwwwwbb',
        'bbwwwwbb',
        ' bwwwwbb',
        ' bwwwwbb',
        ' bwwwwbb',
        ' bwwwwbb',
        ' bwwwwbb',
        ' bwwwwbb',
        ' bbbbbbb',
    ],
    [
        'bbbbbbbbbbbb',
        'bwwwwwwwwwbb',
        'bwwwwwwwwwwb',
        'bbbbbbbwwwwb',
        'bbbbbbbwwwwb',
        'bbwwwwwwwwwb',
        'bwwwwwwwwwbb',
        'bwwwwbbbbbbb',
        'bwwwwbbbbbbb',
        'bwwwwwwwwwwb',
        'bwwwwwwwwwwb',
        'bbbbbbbbbbbb',
    ],
    [
        'bbbbbbbbbbbb',
        'bwwwwwwwwwbb',
        'bwwwwwwwwwwb',
        'bbbbbbbwwwwb',
        'bbbbbbbwwwwb',
        '  bwwwwwwwbb',
        '  bwwwwwwwbb',
        'bbbbbbbwwwwb',
        'bbbbbbbwwwwb',
        'bwwwwwwwwwwb',
        'bwwwwwwwwwbb',
        'bbbbbbbbbbbb',
    ],
    [
        'bbbbbbbbbbbb',
        'bwwwwbbwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwwwwwwwb',
        'bbwwwwwwwwwb',
        'bbbbbbbwwwwb',
        ' bbbbbbwwwwb',
        '      bwwwwb',
        '      bwwwwb',
        '      bbbbbb',
    ],
    [
        'bbbbbbbbbbbb',
        'bwwwwwwwwwwb',
        'bwwwwwwwwwwb',
        'bwwwwbbbbbbb',
        'bwwwwbbbbbbb',
        'bwwwwwwwwwbb',
        'bbwwwwwwwwwb',
        'bbbbbbbwwwwb',
        'bbbbbbbwwwwb',
        'bwwwwwwwwwwb',
        'bwwwwwwwwwbb',
        'bbbbbbbbbbbb',
    ],
    [
        ' bbbbbbbbbbb',
        'bbwwwwwwwwwb',
        'bwwwwwwwwwwb',
        'bwwwwbbbbbbb',
        'bwwwwbbbbbbb',
        'bwwwwwwwwwbb',
        'bwwwwwwwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwwwwwwwb',
        'bbwwwwwwwwbb',
        ' bbbbbbbbbbb',
    ],
    [
        'bbbbbbbbbbb ',
        'bwwwwwwwwwbb',
        'bwwwwwwwwwwb',
        'bbbbbbbwwwwb',
        'bbbbbbbwwwwb',
        '      bwwwwb',
        '      bwwwwb',
        '      bwwwwb',
        '      bwwwwb',
        '      bwwwwb',
        '      bwwwwb',
        '      bbbbbb',
    ],
    [
        ' bbbbbbbbbb ',
        'bbwwwwwwwwbb',
        'bwwwwwwwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwbbwwwwb',
        'bbwwwwwwwwbb',
        'bbwwwwwwwwbb',
        'bwwwwbbwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwwwwwwwb',
        'bbwwwwwwwwbb',
        ' bbbbbbbbbb ',
    ],
    [
        ' bbbbbbbbbb ',
        'bbwwwwwwwwbb',
        'bwwwwwwwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwbbwwwwb',
        'bwwwwwwwwwwb',
        'bbwwwwwwwwwb',
        'bbbbbbbwwwwb',
        'bbbbbbbwwwwb',
        'bwwwwwwwwwwb',
        'bwwwwwwwwwbb',
        'bbbbbbbbbbbb',
    ],
];
var numberImgs = [];
background(0, 0);
for(var d = 0; d < numbers.length; d++){
    background(0, 0, 0, 0);
    for(var i = 0; i < numbers[d].length; i++) {
        for(var j = 0; j < numbers[d][i].length; j++) {
            var char = numbers[d][i][j];
            if(char !== " ") {
                noStroke();
                fill(colorsN[char]);
                rect(j * pixelSizeN, i * pixelSizeN, pixelSizeN, pixelSizeN);
            }
        }
    }
    numberImgs[d] = get(0, 0, 400, 400);
}

var sizeOfNumbers = 1;
var reachedSpecial = 0;
var scoreDis = 0;
function numberFont(x, y, digits, sz){
    var string = digits.toString();
    pushMatrix();
    translate(x + 50, y + 50);
    scale(sizeOfNumbers);
    scale(sz);
    translate(-50, -50);
    var xNum = 0;
    if(sz === 0.75){
        for(var i = string.length - 1; i >= 0; i--){
            if(i !== string.length - 1){
                if(string[i] === '1'){
                    xNum -= 21;
                } else {
                    xNum -= 33;
                }
            }
            image(numberImgs[string[i]], xNum, 0);
        }
    } else {
        for(var i = 0; i < string.length; i++){
            image(numberImgs[string[i]], xNum, 0);
            if(string[i] === '1'){
                xNum += 21;
            } else {
                xNum += 33;
            }
        }
    }
    popMatrix();
    return xNum;
}
function calculateWidth(digits){
    var string = digits.toString();
    var width = 0;
    for(var i = 0; i < string.length; i++){
        if(string[i] === '1'){
            width += 21;
        } else {
            width += 33;
        }
    }
    return width;
}

function Button(x, y, sz, type){
    this.x = x;
    this.y = y;
    this.sz = sz;
    this.type = type;
    this.w = 32;
    this.display = function(){
        pushMatrix();
        translate(this.x - (this.w / 2 * this.sz), this.y);
        var pixelSize = this.sz;
        var colors = {
            'b': color(92, 195, 255),
            'd': color(0, 100, 158),
            'w': color(255, 255, 255),
        }; 
        var pixels;
        if(this.type === 'play'){
            pixels = [
                ' wwwwwwwwwwwwwwwwwwwwwwwwwwwwww ',
                'wwbbbbbbbbbbbbbbbbbbbbbbbbbbbbww',
                'wbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbw',
                'wbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbw',
                'wbbbbbbbbbbwwbbbbbbbbbbbbbbbbbbw',
                'wbbbbbbbbbbwwwwbbbbbbbbbbbbbbbbw',
                'wbbbbbbbbbbwwwwwwbbbbbbbbbbbbbbw',
                'wbbbbbbbbbbwwwwwwwwbbbbbbbbbbbbw',
                'wbbbbbbbbbbwwwwwwwwwwbbbbbbbbbbw',
                'wbbbbbbbbbbwwwwwwwwwwwbbbbbbbbbw',
                'wbbbbbbbbbbwwwwwwwwwwbbbbbbbbbbw',
                'wbbbbbbbbbbwwwwwwwwbbbbbbbbbbbbw',
                'wbbbbbbbbbbwwwwwwbbbbbbbbbbbbbbw',
                'wbbbbbbbbbbwwwwbbbbbbbbbbbbbbbbw',
                'wbbbbbbbbbbwwbbbbbbbbbbbbbbbbbbw',
                'wbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbw',
                'wbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbw',
                'wwbbbbbbbbbbbbbbbbbbbbbbbbbbbbww',
                ' wwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
            ];
        } else if(this.type === 'lead'){
            this.w = 28;
            pixels = [
                ' wwwwwwwwwwwwwwwwwwwwwwwww ',
                'wwbbbbbbbbbbbbbbbbbbbbbbbww',
                'wbbbbbbbbbbbbbbbbbbbbbbbbbw',
                'wbbbbbbbbbbbbbbbbbbbbbbbbbw',
                'wbbbbbbbbbbwwwwwbbbbbbbbbbw',
                'wbbbbbbbbbbwbbwwbbbbbbbbbbw',
                'wbbbbbbbbbbwwbwwwwwwwbbbbbw',
                'wbbbbbbbbbbwwbwwwbbbwbbbbbw',
                'wbbbbbwwwwwwwbwwwwwbwbbbbbw',
                'wbbbbbwbbbwwbbbwwbbbwbbbbbw',
                'wbbbbbwwwbwwwwwwwbwwwbbbbbw',
                'wbbbbbwbbbwwwwwwwbbbwbbbbbw',
                'wbbbbbwwwbwwwwwwwwwwwbbbbbw',
                'wbbbbbwbbbwwwwwwwwwwwbbbbbw',
                'wbbbbbwwwwwwwwwwwwwwwbbbbbw',
                'wbbbbbbbbbbbbbbbbbbbbbbbbbw',
                'wbbbbbbbbbbbbbbbbbbbbbbbbbw',
                'wwbbbbbbbbbbbbbbbbbbbbbbbww',
                ' wwwwwwwwwwwwwwwwwwwwwwwww',
            ];
        } else if(this.type === 'characters'){
            this.w = 28;
            pixels = [
                ' wwwwwwwwwwwwwwwwwwwwwwwwww ',
                'wwbbbbbbbbbbbbbbbbbbbbbbbbww',
                'wbbbbbbbbbbbbwwbbbbbbbbbbbbw',
                'wbbbbbbbbbbbbwwbbbbbbbbbbbbw',
                'wbbbbbbbbbwwwwwwwwbbbbbbbbbw',
                'wbbbbbbbbbwwwwwwwwbbbbbbbbbw',
                'wbbbbbbbbbwbwwwwbwbbbbbbbbbw',
                'wbbbbbbbbbwwwwwwwwbbbbbbbbbw',
                'wbbbbbbbbbwwwbbwwwbbbbbbbbbw',
                'wbbbbbbbbbwwwwwwwwbbbbbbbbbw',
                'wbbbbbbbbbwwwbbwwwbbbbbbbbbw',
                'wbbbbbbbwwwwwbbwwwwwbbbbbbbw',
                'wbbbbbbbwwwwwwwwwwwwbbbbbbbw',
                'wbbbbbbbbbwwwwwwwwbbbbbbbbbw',
                'wbbbbbbbbbwwwwwwwwbbbbbbbbbw',
                'wbbbbbbbbbbbwbbwbbbbbbbbbbbw',
                'wbbbbbbbbbbwwbbwwbbbbbbbbbbw',
                'wwbbbbbbbbbbbbbbbbbbbbbbbbww',
                ' wwwwwwwwwwwwwwwwwwwwwwwwww ',
            ];
        }
        for(var i = 0; i < pixels.length; i++) {
            for(var j = 0; j < pixels[i].length; j++) {
                var char = pixels[i][j];
                if(char !== " ") {
                    noStroke();
                    fill(colors[char]);
                    rect( j * pixelSize, i * pixelSize, pixelSize, pixelSize);
                }
            }
        }
        popMatrix();
    };
    this.mouseOver = function(){
        return mouseX > (this.x - (this.w / 2) * this.sz) && mouseX < (this.x + (this.w / 2) * this.sz) && mouseY > this.y && mouseY < (this.y + 19 * this.sz);
    };
    this.handleMouseOver = function(){
        if(this.mouseOver()){
            this.sz = 3.5;
            this.y = y - 5;
        } else {
            this.sz = 3;
            this.y = y;
        }
    };
    this.handleMouseClick = function(){
        if(this.mouseOver()){
            if(this.type === 'play'){
                scene = 'game';
                //Reset everything
                logs = [];
                coins = [];
                particles = [];
                cars = [];
                trains = [];
                grassBackings = [];
                roads = [];
                loseParticles = [];
                cameraX = 185;
                cameraY = 185;
                for(var i = 0; i < characterCosts.length; i++){
                    if(characterCosts[i] === true){
                        player = new Player(185, i);
                        break;
                    }
                }
                
                //The roads to start with
                roads.push(new RoadType(80, 'roadM', random(-1, 1)), new RoadType(120, 'road', random(-1, 1)), new RoadType(40, 'road', random(-1, 1)));
                
                //Push some grass on first
                for(var i = 0; i < 12; i++){
                    grassBackings.push(new Grass(i * 40, i % 2));
                }
                inRiver = false;
                dead = false;
                timer = 0;
                crossyRX = 35;
                movedFirstMove = false;
                reachedSpecial = 0;
                newY = -120;
                scoreDis = 0;
                rectSz = 1;
                keysR = [];
            }
            else if(this.type === 'lead'){
                scene = 'lead';
            }
            else if(this.type === 'characters'){
                for(var i = 0; i < characterCosts.length; i++){
                    if(characterCosts[i] === true){
                        charAt = i;
                        charX = i * 400;
                        break;
                    }
                }
                scene = 'characters';
            }
        }
    };
}
var btnPlay = new Button(200, 250, 3, 'play');
var btnBack = new Button(200, 325, 3, 'play');
var btnLead = new Button(100, 250, 3, 'lead');
var btnChar = new Button(300, 250, 3, 'characters');
var highScore = 0;
var inLead = false;
var cTri1C = color(96, 206, 238);
var cTri2C = color(96, 206, 238);


/**
  Old 8-bit style (ATARI) font made by Larry Serflaten is copied from
  http://www.khanacademy.org/cs/retro-font/2583796852
  Used with permission
**/

//{
var letters = Array(127).fill(0);
// each pattern holds the vertical representation of
// the glyph (in 2-byte hexidecimal notation).
// 33-47 = "!"#$&%'()*+,-./"
letters[33] = 0x0018181818001800;  // !
letters[34] = 0x0066666600000000;  // "
letters[35] = 0x0066FF6666FF6600;  // # ...
letters[36] = 0x183E603C067C1800;
letters[37] = 0x00666C1830664600;
letters[38] = 0x1C361C386F663B00;
letters[39] = 0x0018181800000000;
letters[40] = 0x000E1C18181C0E00;
letters[41] = 0x0070381818387000;
letters[42] = 0x00663CFF3C660000;
letters[43] = 0x0018187E18180000;
letters[44] = 0x0000000000181830;
letters[45] = 0x0000007E00000000;
letters[46] = 0x0000000000181800;
letters[47] = 0x00060C1830604000;
// 48-57 = 0-9
letters[48] = 0x003C666E76663C00;  // 0
letters[49] = 0x0018381818187E00;  // 1
letters[50] = 0x003C660C18307E00;  // 2 ...
letters[51] = 0x007E0C180C663C00;
letters[52] = 0x000C1C3C6C7E0C00;
letters[53] = 0x007E607C06663C00;
letters[54] = 0x003C607C66663C00;
letters[55] = 0x007E060C18303000;
letters[56] = 0x003C663C66663C00;
letters[57] = 0x003C663E060C3800;
// 58-64 = ":;<=>?@"
letters[58] = 0x0000181800181800;
letters[59] = 0x0000181800181830;
letters[60] = 0x060C1830180C0600;
letters[61] = 0x00003E00003E0000;
letters[62] = 0x6030180C18306000;
letters[63] = 0x003C660C18001800;
letters[64] = 0x003C666E6E603E00;
// 65-90 = A-Z
letters[65] = 0x00183C66667E6600;  // A
letters[66] = 0x007C667C66667C00;  // B
letters[67] = 0x003C666060663C00;  // C ...
letters[68] = 0x00786C66666C7800;
letters[69] = 0x007E607C60607E00;
letters[70] = 0x007E607C60606000;
letters[71] = 0x003E60606E663E00;
letters[72] = 0x0066667E66666600;
letters[73] = 0x007E181818187E00;
letters[74] = 0x0006060606663C00;
letters[75] = 0x00666C78786C6600;
letters[76] = 0x0060606060607E00;
letters[77] = 0x0063777F6B636300;
letters[78] = 0x0066767E7E6E6600;
letters[79] = 0x003C666666663C00;
letters[80] = 0x007C66667C606000;
letters[81] = 0x003C6666666C3600;
letters[82] = 0x007C66667C6C6600;
letters[83] = 0x003C603C06063C00;
letters[84] = 0x007E181818181800;
letters[85] = 0x0066666666667E00;
letters[86] = 0x00666666663C1800;
letters[87] = 0x0063636B7F776300;
letters[88] = 0x0066663C3C666600;
letters[89] = 0x0066663C18181800; 
letters[90] = 0x007E0C1830607E00;
// 91-96 = "[\]^_`"   // ` added for completeness 
letters[91] = 0x001E181818181E00;
letters[92] = 0x00406030180C0600;
letters[93] = 0x0078181818187800;
letters[94] = 0x00081C3663000000;
letters[95] = 0x000000000000FF00;
letters[96] = 0x0018180C00000000;
// 97-122 = a-z
letters[97] = 0x00003C063E663E00;
letters[98] = 0x0060607C66667C00;
letters[99] = 0x00003C6060603C00;
letters[100] = 0x0006063E66663E00;
letters[101] = 0x00003C667E603C00;
letters[102] = 0x000E183E18181800;
letters[103] = 0x00003E66663E067C;
letters[104] = 0x0060607C66666600;
letters[105] = 0x0018003818183C00;
letters[106] = 0x000600060606063C;
letters[107] = 0x0060606C786C6600;
letters[108] = 0x0038181818183C00;
letters[109] = 0x0000667F7F6B6300;
letters[110] = 0x00007C6666666600;
letters[111] = 0x00003C6666663C00;
letters[112] = 0x00007C66667C6060;
letters[113] = 0x00003E66663E0606;
letters[114] = 0x00007C6660606000;
letters[115] = 0x00003E603C067C00;
letters[116] = 0x00187E1818180E00;
letters[117] = 0x0000666666663E00;
letters[118] = 0x00006666663C1800;
letters[119] = 0x0000636B7F3E3600;
letters[120] = 0x0000663C183C6600;
letters[121] = 0x00006666663E0C78;
letters[122] = 0x00007E0C18307E00;
// 123-126 = "{|}~"  // {} and ~ added for completeness
letters[123] = 0x1C30306030301C00;
letters[124] = 0x1818181818181818;
letters[125] = 0x380C0C060C0C3800;
letters[126] = 0x000070DB0E000000;


// Use the drawLetter function to draw single letters

var drawLetter = function(ltr, x, y, z){
    // get letter pattern 
    // (requires Lo and Hi values for bit shifting)
    var codeLo= letters[ltr.charCodeAt(0)];
    var codeHi = codeLo / 0x100000000;
    var code = codeLo;
    // calc cell size from letter size
    var s = (z > 8) ? floor(z / 8): 1;
    // vert loop
    for (var i=8; i--;){
        // get 2-byte hexadecimal value
        var seg = code & 0xFF;
        code >>= 8;
        var yy = y + (i * s);
        // horz loop
        for (var xx= x + (s * 7); xx >= 0; xx -= s){
            if (seg & 1){
               rect(xx, yy, s, s);
            }
            seg >>= 1;
        }
        if (i === 4){code = codeHi;}
    }
};


// Use the drawWords function to draw a string of text

var drawWords = function(word, x, y, z){
// word = string to draw
// x   = x position (LEFT)
// y   = y position (TOP)
// z   = font size (reduced to multiples of 8)

    // validate input
    if (typeof word !== "string"){
        word = word.toString();
    }
    // calc size (multiple of 8) 
    var s = (z > 8) ? floor(z/8) * 8 : 8;
    var xx = x; 
    // loop through word(s)
    for (var i=0; i<word.length; i++){
        drawLetter(word.substring(i, i + 1), xx, y, s);
        xx += s;
    }
};
//}Font

function mouseInsideBox(x1, x2, y1, y2){
    return mouseX > x1 && mouseX < x2 && mouseY > y1 && mouseY < y2;
}

function shopBtns(x, y, txt, cost, index){
    this.x = x;
    this.y = y;
    this.txt = txt;
    this.cost = cost;
    this.s = 1;
    this.index = index;
    this.display = function(){
        pushMatrix();
        translate(this.x - ((this.s - 1) * 100), this.y - ((this.s - 1) * 25));
        scale(this.s);
        stroke(255);
        strokeWeight(3);
        if(this.cost > coinsCollected){
            fill(0, 0, 0, 50);
        } else if(this.cost === true){
            fill(0, 0, 0, 50);
        } else { 
            noFill();
        }
        rect(0, 0, 200, 50);
        noStroke();
        strokeWeight(1);
        fill(255);
        drawWords(this.txt, (100) - this.txt.length * 8, 18, 16);
        popMatrix();
    };
    this.mouseOver = function(){
        return mouseX > this.x - charX && mouseX < this.x - charX + 200 && mouseY > this.y && mouseY < this.y + 50;
    };
    this.handleMouseOver = function(){
        if(this.mouseOver() && (this.cost <= coinsCollected || !this.cost)){
            if(this.cost !== true){
                if(this.s < 1.1){
                    this.s += 0.01;
                }
            }
        } else {
            if(this.s > 1){
                this.s -= 0.01;
            }
        }
    };
    this.handleClick = function(){
        if(this.mouseOver() && this.cost !== true){
            if(!this.cost){
                for(var i in characterCosts){
                    if(characterCosts[i] === true){
                        characterCosts[i] = false;
                        break;
                    }
                }
                characterCosts[this.index] = true;
            }
            else if(this.cost <= coinsCollected){
                characterCosts[this.index] = false;
                coinsCollected -= this.cost;
            }
        }
    };
}
var btns = [];
for(var i = 0; i < cDescriptions.length; i++){
    if(characterCosts[i] === true){
        btns[i] = new shopBtns(100 + i * 400, 250, "EQUIPPED", true, i);
    } else if(!characterCosts[i]){
        btns[i] = new shopBtns(100 + i * 400, 250, "EQUIP", false, i);
    } else {
        btns[i] = new shopBtns(100 + i * 400, 250, "BUY(" + characterCosts[i] + ")", characterCosts[i], i);
    }
}

draw = function() {
    switch (scene){
        case 'game':
            background(64, 255, 105);
            pushMatrix();
            translate(cameraX - 200, cameraY - 200);
            for(var i = grassBackings.length - 1; i >= 0; i--){
                grassBackings[i].display();
                if(grassBackings[i].y > (600 - cameraY)){
                    grassBackings.splice(i, 1);
                }
            }
            for(var i = roads.length - 1; i >= 0; i--){
                roads[i].update();
                if((600 - cameraY) < roads[i].y){
                    roads.splice(i, 1);
                }
            }
            for(var i = particles.length - 1; i >= 0; i--){
                particles[i].update();
                if(particles[i].done()){
                    particles.splice(i, 1);
                }
            }
            if(timer === 0 || !inRiver){
                for(var i = logs.length - 1; i >= 0; i--){
                    logs[i].update();
                    if(logs[i].x > 650 || logs[i].x < -350){
                        logs.splice(i, 1);
                        continue;
                    }
                }
                
            }
            for(var i = logs.length - 1; i >= 0; i--){
                    if(logs[i].collideP()){
                        touchingLog = true;
                        break;
                    }
                    if(i === 0){
                        touchingLog = false;
                    }
                }
            for(var i = coins.length - 1; i >= 0; i--){
                if(!coins[i].collected){
                    if(coins[i].y > (600 - cameraY)){
                        coins.splice(i, 1);
                        continue;
                    }
                    coins[i].update();
                    for(var j = logs.length - 1; j >= 0; j--){
                        if(coins[i].collideLog(logs[j])){
                            coins[i].x += logs[j].speed;
                        }
                    }
                }
            }
            popMatrix();
            for(var i = coins.length - 1; i >= 0; i--){
                if(coins[i].collected){
                    coins[i].moveToCorner();
                    coins[i].update();
                }
                if(coins[i].done){
                    coins.splice(i, 1);
                }
            }
            if(timer < 50){
                player.update();
            }
            for(var i = loseParticles.length - 1; i >= 0; i--){
                loseParticles[i].update();
                if(loseParticles[i].done()){
                    loseParticles.splice(i, 1);
                }
            }
            pushMatrix();
            translate(cameraX - 200, cameraY - 200);
            if(timer !== 0  && inRiver){
                for(var i = logs.length - 1; i >= 0; i--){
                    logs[i].update();
                    if(logs[i].x > 650 || logs[i].x < -350){
                        logs.splice(i, 1);
                        continue;
                    }
                }
            }
            for(var i = cars.length - 1; i >= 0; i--){
                cars[i].update();
                if(cars[i].x > 650 || cars[i].x < -350){
                    cars.splice(i, 1);
                    continue;
                }
                if(cars[i].collideP()){
                    dead = true;
                }
            }
            for(var i = trains.length - 1; i >= 0; i--){
                trains[i].update();
                if(trains[i].x > 950 || trains[i].x < -950){
                    trains.splice(i, 1);
                    continue;
                }
                if(trains[i].collideP()){
                    dead = true;
                }
            }
            fill(0, 30);
            rect(-185, 200 - cameraY, 200, 400);
            rect(415, 200 - cameraY, 200, 400);
            popMatrix();
            if(crossyRX < 300){
                if(movedFirstMove){
                    crossyRX *= 1.07;
                }
                image(images.threeD, crossyRX, 49);
            }
            textAlign(CENTER, BASELINE);
            textFont(createFont("Avenir"), 15);
            fill(255, 300 - crossyRX);
            drawWords("Arrow keys/WASD to move", 16, 375, 20);
            if(addNewType){
                var randomNum = Math.round(random(0, 10));
                if(randomNum > 0 && randomNum < 4){
                    for(var i = 0; i < randomNum; i++){
                        var dirs;
                        if(roads[roads.length - 1].dir === -1){
                            dirs = [1, -1];
                        } else {
                            dirs = [-1, 1];
                        }
                        roads.push(new RoadType(newY, 'river', dirs[i % 1]));
                        newY -= 40;
                    }
                } else if(randomNum === 4){
                    roads.push(new RoadType(newY, 'railway', random(-1, 1)));
                    newY -= 40;
                } else if(randomNum === 8){
                    roads.push(new RoadType(newY, 'railway', random(-1, 1)));
                    newY -= 40;
                    coins.push(new Coin(40 * Math.round(random(1, 9)) + 11, newY + 51));
                    roads.push(new RoadType(newY, 'river', -1));
                    newY -= 40;
                    roads.push(new RoadType(newY, 'railway', random(-1, 1)));
                    newY -= 40;
                } else if(randomNum === 5){
                    roads.push(new RoadType(newY, 'road', random(-1, 1)));
                    newY -= 80;
                } else if(randomNum === 6){
                    roads.push(new RoadType(newY, 'road', random(-1, 1)));
                    newY -= 40;
                    roads.push(new RoadType(newY, 'roadM', random(-1, 1)));
                    newY -= 40;
                    coins.push(new Coin(40 * Math.round(random(1, 9)) + 11, newY + 51));
                    roads.push(new RoadType(newY, 'road', random(-1, 1)));
                    newY -= 80;
                } else if(randomNum === 7){
                    roads.push(new RoadType(newY, 'road', random(-1, 1)));
                    newY -= 40;
                    roads.push(new RoadType(newY, 'roadM', random(-1, 1)));
                    newY -= 40;
                    roads.push(new RoadType(newY, 'roadM', random(-1, 1)));
                    newY -= 40;
                    coins.push(new Coin(40 * Math.round(random(1, 9)) + 11, newY + 51));
                    roads.push(new RoadType(newY, 'road', random(-1, 1)));
                    newY -= 80;
                } else if(randomNum === 10){
                    roads.push(new RoadType(newY, 'road', random(-1, 1)));
                    newY -= 40;
                    coins.push(new Coin(40 * Math.round(random(1, 9)) + 11, newY + 51));
                    roads.push(new RoadType(newY, 'roadM', random(-1, 1)));
                    newY -= 40;
                    roads.push(new RoadType(newY, 'roadM', random(-1, 1)));
                    newY -= 40;
                    roads.push(new RoadType(newY, 'roadM', random(-1, 1)));
                    newY -= 40;
                    coins.push(new Coin(40 * Math.round(random(1, 9)) + 11, newY + 51));
                    roads.push(new RoadType(newY, 'road', random(-1, 1)));
                    newY -= 80;
                } else {
                    newY -= 40;
                }
                if(randomNum > 3 && randomNum !== 8){
                    coins.push(new Coin(40 * Math.round(random(1, 9)) + 11, newY + 51));
                }
                addNewType = false;
            }
            if(score !== 0 && movedFirstMove && timer === 0){
                numberFont(12, 12, score);
            }
            if(coinsCollected !== 0){
                if(coinsCollected.toString()[coinsCollected.toString().length - 1] === '1'){
                    numberFont(337, 0, coinsCollected, 0.75);
                } else {
                    numberFont(330, 0, coinsCollected, 0.75);
                }
                coinToShow.display();
            }
            if((score === 10 || score === 25 || score === 50 || score === 100) && score > reachedSpecial && typeof reachedSpecial === 'number'){
                    reachedSpecial = 'up';
            }
            if(typeof reachedSpecial === 'string'){
                if(reachedSpecial === 'up'){
                    sizeOfNumbers += 0.01;
                    if(sizeOfNumbers > 1.1){
                        reachedSpecial = 'down';
                    }
                }
                if(reachedSpecial === 'down'){
                    sizeOfNumbers -= 0.01;
                    if(sizeOfNumbers < 1){
                        sizeOfNumbers = 1;
                        reachedSpecial = score;
                    }
                }
            }
            score = constrain(Math.floor((cameraY + (310 - player.y) - 185) / 40), 0, Infinity);
            if(dead){
                timer++;
                if(timer < 50 && frameCount % 3 === 0){
                    for(var i = 0; i < 5; i++){
                        if(inRiver){
                            loseParticles.push(new loseParticle(207, 210 + (player.y - 185), [color(255, 255, 255), color(0, 115, 255)]));
                        } else {
                            loseParticles.push(new loseParticle(207, 210 + (player.y - 185), [color(69, 69, 69), color(255, 255, 255)]));
                        }
                    }
                }
            }
            if(timer > 50){
                fill(0, rectSz / 4);
                rect(0, 0, 400, 400);
                pushMatrix();
                translate(200, 200);
                stroke(255);
                strokeWeight(2);
                fill(96, 206, 238);
                rect(0 - rectSz * 1.2 / 2, 0 - rectSz / 2, rectSz * 1.2, rectSz, 2);
                noStroke();
                strokeWeight(1);
                popMatrix();
                if(rectSz < 250){
                    rectSz += 7;
                } else {
                    timer++;
                    if(score > highScore){
                        highScore = score;
                        for(var i in leaderboard){
                            if(leaderboard[i][0] === 'Your high'){
                                leaderboard.splice(i, 1);
                            }
                        }
                        if(highScore > leaderboard[9][1]){
                            leaderboard.push(["Your high", highScore]);
                            inLead = true;
                        }
                    }
                    if(scoreDis < score){
                        if(score - scoreDis > 50){
                            scoreDis++;
                        }
                        scoreDis++;
                    }
                    var xPad = calculateWidth(scoreDis);
                    fill(255);
                    if(score === highScore){
                        drawWords("NEW HIGHSCORE:", 90, 140, 16);
                        numberFont(200 - xPad / 2, 170, scoreDis);
                    } else {
                        drawWords("HIGHSCORE:", 130, 165, 16);
                        numberFont(200 - calculateWidth(highScore) / 2, 190, highScore);
                        drawWords("SCORE:", 160, 90, 16);
                        numberFont(200 - xPad / 2, 120, scoreDis);
                    }
                    
                    btnPlay.display();
                    btnPlay.handleMouseOver();
                    btnLead.display();
                    btnLead.handleMouseOver();
                    btnChar.display();
                    btnChar.handleMouseOver();
                }
            }
        break;
        case 'lead':
            background(96, 206, 238);
            fill(255);
            btnBack.display();
            btnBack.handleMouseOver();
            fill(255);
            drawWords("LEADERBOARD", 64, 20, 24);
            //Sorting function
            leaderboard.sort(function(a, b){
                if(a[1] > b[1]){
                    return -1;
                } else {
                    return 1;
                }
            });
            for(var i = 0; i < 10; i++){
                drawWords((i + 1) + '. ' + leaderboard[i][0] + ': ' + leaderboard[i][1], 32, 60 + i * 20, 16);
            }
            if(inLead){
                drawWords("You made it into the leaderboard", 68, 281, 8);
                drawWords("post your score in the T@T", 95, 294, 8);
                drawWords("spinoff proof required for scores higher than 250", 2, 307, 8);
            }
        break;
        case 'characters':
            background(96, 206, 238);
            btnBack.display();
            btnBack.handleMouseOver();
            if(coinsCollected.toString()[coinsCollected.toString().length - 1] === '1'){
                numberFont(337, 0, coinsCollected, 0.75);
            } else {
                numberFont(330, 0, coinsCollected, 0.75);
            }
            coinToShow.display();
            if(charX > charAt * 400){
                charX -= 20;
            } else if(charX < charAt * 400){
                charX += 20;
            }
            pushMatrix();
            translate(-charX, 0);
            for(var i = 0; i < cDescriptions.length; i++){
                fill(255);
                drawWords(cDescriptions[i], (200 + i * 400) - cDescriptions[i].toString().length * 8, 131, 16);
                Characters(165 + i * 400, 180, i, 2);
                btns[i].display();
                btns[i].handleMouseOver();
            }
            popMatrix();
            stroke(255);
            strokeWeight(3);
            fill(cTri1C);
            triangle(40, 150, 40, 250, 10, 200);
            fill(cTri2C);
            triangle(360, 150, 360, 250, 390, 200);
            if(mouseInsideBox(10, 40, 150, 250)){
                cTri1C = color(19, 190, 237);
            } else {
                cTri1C = color(96, 206, 238);
            }
            
            if(mouseInsideBox(360, 390, 150, 250)){
                cTri2C = color(19, 190, 237);
            } else {
                cTri2C = color(96, 206, 238);
            }
            noStroke();
            strokeWeight(1);
        break;
    }
};
mouseClicked = function(){
    if(timer > 100 && scene === 'game'){
        btnPlay.handleMouseClick();
        btnLead.handleMouseClick();
        btnChar.handleMouseClick();
    }
    if(scene === 'lead' || scene === 'characters'){
        btnBack.handleMouseClick();
    }
    if(scene === 'characters'){
        if(mouseInsideBox(10, 40, 150, 250) && charAt > 0){
            charAt -= 1;
            for(var i = 0; i < cDescriptions.length; i++){
                if(characterCosts[i] === true){
                    btns[i] = new shopBtns(100 + i * 400, 250, "EQUIPPED", true, i);
                } else if(!characterCosts[i]){
                    btns[i] = new shopBtns(100 + i * 400, 250, "EQUIP", false, i);
                } else {
                    btns[i] = new shopBtns(100 + i * 400, 250, "BUY(" + characterCosts[i] + ")", characterCosts[i], i);
                }
            }
        } else if(mouseInsideBox(360, 390, 150, 250) && charAt < cDescriptions.length - 1){
            charAt += 1;
            for(var i = 0; i < cDescriptions.length; i++){
                if(characterCosts[i] === true){
                    btns[i] = new shopBtns(100 + i * 400, 250, "EQUIPPED", true, i);
                } else if(!characterCosts[i]){
                    btns[i] = new shopBtns(100 + i * 400, 250, "EQUIP", false, i);
                } else {
                    btns[i] = new shopBtns(100 + i * 400, 250, "BUY(" + characterCosts[i] + ")", characterCosts[i], i);
                }
            }
        } else {
            for(var i = 0; i < cDescriptions.length; i++){
                btns[i].handleClick();
                if(characterCosts[i] === true){
                    btns[i] = new shopBtns(100 + i * 400, 250, "EQUIPPED", true, i);
                } else if(!characterCosts[i]){
                    btns[i] = new shopBtns(100 + i * 400, 250, "EQUIP", false, i);
                } else {
                    btns[i] = new shopBtns(100 + i * 400, 250, "BUY(" + characterCosts[i] + ")", characterCosts[i], i);
                }
            }
}
    }
};
