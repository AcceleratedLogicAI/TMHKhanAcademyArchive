/**

I started this big game as a summer project, and now I'm concerned that I won't ever finish it. So I've been posting small peices of it as I finish them. The full thing will come out some time in September hopefully. Enjoy!

Arrow keys to move.
Space bar to swing sword.

When the power dials have loaded:

ctrl - fire blast, deals heavy damage on enemies. ("ouch")

alt - power blast, deals minimal damage and shoves enemies off screen ("I'll deal with you later")

shift - freezes all enemies in one direction for a limited amount of time. ("yes stopping time is possible")

when you are ready to fight start swinging your sword and have fun!

**/
//Extra vars{
var timeBoost = 1;
var playerX = 200;
var playerY = 300;
var falling = true;
var speed = 2.5;
var direction = "up";
var gravity = 0;
var playerColor = color(252, 0, 0);
var powerFill = color(55, 55, 55);
var swordDamage =  0.5;
var levelTime = 5;
var levelMinutes = 0;
var skyColor = 0;
var skyIncrease = false;
var health = 100;
var whichPower = [false, false, false];
var noPower1 = true;
var noPower2 = true;
var noPower3 = true;
var fireDamage = 2;
var powerPush = 200;
var midnight = false; 
var thing = "fire bonus";
var flameHealth = 1000;
var glassLife = 10;var playerX = 400;
var playerY = 300;
var falling = true;
var speed = 2.5;
var direction = "up";
var gravity = 0;
var playerColor = color(252, 0, 0);
var powerFill = color(55, 55, 55);
var swordDamage =  0.5;
var health = 100;
var whichPower = [false, false, false];
var noPower1 = true;
var noPower2 = true;
var noPower3 = true;
var fireDamage = 2;
var powerPush = 200;
var midnight = false; 
var thing = "fire bonus";
var flameHealth = 1000;
var glassLife = 10;
//}
var isItTrue = false;
function movement() {
    if(keyIsPressed && keyCode === 38) {
       playerY -= speed*2;    
        direction = "up";
    }
    if(keyIsPressed && keyCode === 37) {
            playerX -= speed;
            direction = "left";
    }
    if(keyIsPressed && keyCode === 39) {
            playerX += speed;
            direction = "right";
    }
    if(falling === true) {
        playerY += gravity; 
        gravity += 1/8;
        if(gravity > 5) {
            direction = "down";
        }
    }else{
        gravity = 0;    
    }
}
function Player() {
    this.x = 0;
    this.y = 0;
    this.fill = color(playerColor);
    this.d = "";
    this.fireIt = false;
    this.health = 100;
    this.swordRotate = 0;
    this.firing = false;
    this.swordSpeed = 10;
    this.fireBlast = 0;
    this.powerBlast = 0;
    this.glassX = 0;
    this.glassSize = 25;
}
Player.prototype.draw = function() {
    this.x = playerX;
    this.y = playerY;
    this.d = direction;
    rectMode(CENTER);
    pushMatrix();
    //sword{
    if(this.d === "right") {
        translate(this.x - 10, this.y - 5);
        rotate(this.swordRotate);
    }else if(this.d === "left" || this.d === "down"|| this.d === "up") {
        translate(this.x + 10, this.y - 5);
        rotate(-this.swordRotate);
    }
    fill(69, 30, 0);
    translate(10, 0);
    rect(-40, 0, 25, 6, 5);
    translate(8, 0);
    if(swordDamage <= 10) {
        fill(89 - swordDamage*10, 89 - swordDamage*10, 89 - swordDamage*10);
    }else if(swordDamage > 10 && swordDamage < 15) {
        fill(155, 155, 0);
    }else{
        fill(100, 255, 255);
        this.swordSpeed = 15;
    }
    rect(-55, 0, 5, 20);
    translate(14, 0);
    rect(-94, 0, 45, 6);
    triangle(-116, -3, -121, 0, -116, 3);
    popMatrix();
    fill(255, 255, 0);
    ellipse(this.x, this.y - 32.6, 30, 30);
    fill(this.fill);
    ellipse(this.x, this.y - 5, 25, 25);
    rect(this.x, this.y + 5, 25, 20);
    //}
    if(this.d === "left") {
        fill(this.fill);
        arc(this.x, this.y - 32.6, 30, 30, -120, 80);
        fill(255, 255, 0);
        pushMatrix();
        translate(this.x + 2, this.y - 32.6);
        rotate(-20);
        ellipse(-5, 0, 10, 29);
        popMatrix();
        fill(this.fill);
        arc(this.x + 3, this.y - 25, 10, 25, -10, 120);
        fill(0, 0, 0);
        ellipse(this.x - 12, this.y - 32, 4, 8);
        ellipse(this.x - 4, this.y - 32, 4, 8);
        fill(117, 62, 0);
        if(this.firing === false) {
            pushMatrix();
            translate(this.x - 15, this.y - 8);
            rotate(-25);
            rect(0, 0, 3, 50);
            fill(powerFill);
            ellipse(0, -28, 6, 12);
            popMatrix();
        }else{
            rect(this.x - 20, this.y, 50, 3);
            fill(powerFill);
            ellipse(this.x - 50, this.y, 12, 6);
        }
        fill(255, 255, 0);
        ellipse(this.x - 8, this.y - 1, 10, 5);
        fill(playerColor);
        stroke(0, 0, 0);
        arc(this.x, this.y - 3, 20, 15, -30, 150);
        if(whichPower[2] === true && this.firing === true) {
            noStroke();
            fill(255, 0, 0, 100);
            ellipse(this.x - 50, this.y, 25, 25);
            rect(this.x - 50 - this.fireBlast/2, this.y, this.fireBlast, 5);
            if(this.fireBlast < 150) {
                this.fireBlast += 5;
            }else{
                this.fireBlast = 0;
                noPower3 = true;
                whichPower[2] = false;
                powerFill = color(59, 59, 59);
                this.firing = false;
            }
        }
        if(whichPower[1] === true && this.firing === true) {
            noStroke();
            fill(255, 255, 255, 150);
            rect(this.x - 50 - this.glassX, this.y, 10, this.glassSize);
            if(this.glassX < 150) {
                this.glassX += 2;
                this.glassSize += 4;
            }else{
                this.glassX = 0;
                this.glassSize = 25;
                noPower2 = true;
                whichPower[1] = false;
                powerFill = color(59, 59, 59);
                this.firing = false;
            }
        }
        if(whichPower[0] === true && this.firing === true) {
            noStroke();
            fill(0, 255, 0, 100);
            ellipse(this.x - 50, this.y, 25, 25);
            triangle(this.x - 50, this.y, this.x - 50 - this.powerBlast, this.y - this.powerBlast/2, this.x - 50 - this.powerBlast, this.y + this.powerBlast/2);
            if(this.powerBlast < powerPush) {
                this.powerBlast += 5;
            }else{
                this.powerBlast = 0;
                noPower1 = true;
                whichPower[0] = false;
                powerFill = color(59, 59, 59);
                this.firing = false;
            }
        }
        
    }
    if(this.d === "right") {
        fill(this.fill);
        arc(this.x, this.y - 32.6, 30, 30, 90, 300);
        fill(255, 255, 0);
        pushMatrix();
        translate(this.x - 2, this.y - 32.6);
        rotate(20);
        ellipse(5, 0, 10, 29);
        popMatrix();
        fill(this.fill);
        arc(this.x - 3, this.y - 25, 10, 25, 80, 170);
        fill(0, 0, 0);
        ellipse(this.x + 12, this.y - 32, 4, 8);
        ellipse(this.x + 4, this.y - 32, 4, 8);
        fill(117, 62, 0);
        if(this.firing === false) {
            pushMatrix();
            translate(this.x + 15, this.y - 8);
            rotate(25);
            rect(0, 0, 3, 50);
            fill(powerFill);
            ellipse(0, -28, 6, 12);
            popMatrix();
        }else{
            rect(this.x + 20, this.y, 50, 3);
            fill(powerFill);
            ellipse(this.x + 50, this.y, 12, 6);
        }
        fill(255, 255, 0);
        ellipse(this.x + 8, this.y - 1, 10, 5);
        fill(playerColor);
        stroke(0, 0, 0);
        arc(this.x, this.y - 3, 20, 15, 30, 210);
        if(whichPower[2] === true && this.firing === true) {
            noStroke();
            fill(255, 0, 0, 100);
            ellipse(this.x + 50, this.y, 25, 25);
            rect(this.x + 50 - this.fireBlast/2, this.y, this.fireBlast, 5);
            if(this.fireBlast > -150) {
                this.fireBlast -= 5;
            }else{
                this.fireBlast = 0;
                noPower3 = true;
                whichPower[2] = false;
                powerFill = color(59, 59, 59);
                this.firing = false;
            }
        }
        if(whichPower[1] === true && this.firing === true) {
            noStroke();
            fill(255, 255, 255, 150);
            rect(this.x + 50 + this.glassX, this.y, 10, this.glassSize);
            if(this.glassX < 150) {
                this.glassX += 2;
                this.glassSize += 4;
            }else{
                this.glassX = 0;
                this.glassSize = 25;
                noPower2 = true;
                whichPower[1] = false;
                powerFill = color(59, 59, 59);
                this.firing = false;
            }
        }
        if(whichPower[0] === true && this.firing === true) {
            noStroke();
            fill(0, 255, 0, 100);
            ellipse(this.x + 50, this.y, 25, 25);
            triangle(this.x + 50, this.y, this.x + 50 + this.powerBlast, this.y - this.powerBlast/2, this.x + 50 + this.powerBlast, this.y + this.powerBlast/2);
            if(this.powerBlast < powerPush) {
                this.powerBlast += 5;
            }else{
                this.powerBlast = 0;
                noPower1 = true;
                whichPower[0] = false;
                powerFill = color(59, 59, 59);
                this.firing = false;
            }
        }
    }
    if(this.d === "up") {
        fill(0, 0, 0);
        ellipse(this.x - 6, this.y - 40, 8, 4);
        ellipse(this.x + 6, this.y - 40, 8, 4);   
        fill(117, 62, 0);
        rect(this.x + 20, this.y - 11, 3, 50);
        fill(255, 255, 0);
        ellipse(this.x + 23, this.y - 3, 10, 5);
        fill(this.fill);
        arc(this.x, this.y - 45, 20, 5, 170, 370);
        arc(this.x - 10, this.y - 30, 11, 30, 90, 270);
        arc(this.x + 10, this.y - 30, 11, 30, -90, 90);
        arc(this.x - 5, this.y - 24, 20, 20, 30, 210);
        arc(this.x + 5, this.y - 24, 20, 20, -30, 150);
        stroke(0, 0, 0);
        strokeWeight(1);
        arc(this.x + 16, this.y - 6, 20, 15, 40, 180);
        noStroke();
        fill(powerFill);
        ellipse(this.x + 20.5, this.y - 40, 6, 12);
    }
    if(this.d === "down") {
        fill(0, 0, 0);
        ellipse(this.x - 6, this.y - 30, 8, 4);
        ellipse(this.x + 6, this.y - 30, 8, 4);    
        fill(117, 62, 0);
        rect(this.x + 20, this.y - 11, 3, 50);
        fill(255, 255, 0);
        ellipse(this.x + 23, this.y - 3, 10, 5);
        fill(this.fill);
        arc(this.x, this.y - 35, 32, 26, 170, 370);
        arc(this.x - 10, this.y - 30, 11, 30, 90, 270);
        arc(this.x + 10, this.y - 30, 11, 30, -90, 90);
        arc(this.x - 5, this.y - 20, 20, 10, 30, 210);
        arc(this.x + 5, this.y - 20, 20, 10, -30, 150);
        stroke(0, 0, 0);
        strokeWeight(1);
        arc(this.x + 16, this.y - 6, 20, 15, 40, 180);
        noStroke();
        fill(powerFill);
        ellipse(this.x + 20.5, this.y - 40, 6, 12);
    }
    rectMode(CORNER);
    if(keyIsPressed && keyCode === 0) {
        this.swordRotate += this.swordSpeed;    
    }else{
        if(this.d === "right") {
            this.swordRotate = 180;    
        }else{
            this.swordRotate = 0;    
        }
    }
    if(keyIsPressed && keyCode !== 0 && keyCode < 35) {
        this.firing = true;
    }

};
var player1 = new Player();
function Dial(x, y, s, c, t, j) {
    this.x = x;
    this.y = y;
    this.s = s;
    this.c = c;
    this.w = 40;
    this.h = 40;
    this.orange = color(255, 77, 0);
    this.blue = color(0, 0, 120);
    this.teal = color(0, 140, 255);
    this.green = color(54, 186, 105);
    this.violet = color(55, 0, 184);
    this.purple = color(128, 0, 255);
    this.t = t;
    this.g = 0;
    this.j = j;
    this.stopped = false;
    this.upGrade = false;
}
Dial.prototype.draw = function() {
    noStroke();
    textSize(15);
    fill(140, 137, 137, 100);
    ellipse(this.x, this.y - 20, this.w, this.h);
    //IFs{    
        if(this.c === "red") {
            fill(255, 0, 0);
        }
        if(this.c === "orange") {
            fill(this.orange);
        }
        if(this.c === "yellow") {
            fill(255, 255, 0);
        }
        if(this.c === "green") {
            fill(0, 255, 0);
        }
        if(this.c === "aqua") {
            fill(this.green);
        }
        if(this.c === "blue") {
            fill(0, 0, 255);
        }
        if(this.c === "dark blue") {
            fill(this.blue);
        }
        if(this.c === "violet") {
            fill(this.violet);
        }
        if(this.c === "purple") {
            fill(this.purple);
        }
        if(this.c === "teal") {
            fill(this.teal);
        }
        if(this.c === "white") {
            fill(255, 255, 255);
        }
    //}
    arc(this.x, this.y - 20, this.w, this.h, this.y - 140, this.y + ((this.s * this.g) - 140));
    fill(140, 137, 137);
    ellipse(this.x, this.y - 20, this.w/1.5, this.h/1.5);
    fill(0, 0, 0);
    textAlign(CENTER, CENTER);
    text(this.t, this.x, this.y - 20);
    this.g += 1/60;
    if(this.g <= 360/this.s) {
        fill(140, 137, 137, 100);
        ellipse(this.x, this.y - 20, this.w, this.h);
    }
    if(this.g >= 360/this.s && this.j === "alt") {
        this.stopped = true;
        noPower1 = false;
    }
    if(this.g >= 360/this.s && this.j === "shift") {
        this.stopped = true;
        noPower2 = false;
    }
    if(this.g >= 360/this.s && this.j === "control") {
        this.stopped = true;
        noPower3 = false;
    }
    //moreIFs{
    if(keyIsPressed && keyCode === 18 && this.j === "alt" && this.stopped === true && noPower1 === false) {
        this.g = 0;
        this.stopped = false;
        powerFill = color(0, 255, 0);
        whichPower[0] = true;
    }
    if(keyIsPressed && keyCode === 16 && this.j === "shift" && this.stopped === true && noPower2 === false) {
        this.g = 0;
        this.stopped = false;
        powerFill = color(255, 255, 255);
        whichPower[1] = true;
    }
    if(keyIsPressed && keyCode === 17 && this.j === "control" && this.stopped === true && noPower3 === false) {
        this.g = 0;
        this.stopped = false;
        powerFill = color(255, 0, 0);
        whichPower[2] = true;
    }
    if(keyIsPressed && keyCode === 13 && this.j === "enter" && this.stopped === true) {
        this.g = 0;
        this.stopped = false;
    }//enter
    if(keyIsPressed && keyCode === 90 && this.j === "z" && this.stopped === true) {
        this.g = 0;
        this.stopped = false;
    }//z
    if(keyIsPressed && keyCode === 88 && this.j === "x" && this.stopped === true) {
        this.g = 0;
        this.stopped = false;
    }//x
    if(keyIsPressed && keyCode === 67 && this.j === "c" && this.stopped === true) {
        this.g = 0;
        this.stopped = false;
    }//c

//}
    if(this.upGrade === true) {
        this.s += 2;
        this.upGrade = false;
    }
};
var fireDial = new Dial(25, 45, 50, "red", "ctrl", "control");
var powerDial = new Dial(70, 45, 40, "green", "alt", "alt");
var glassDial = new Dial(115, 45, 20, "white", "shft", "shift");
function enimeis(x, y, type, gift, time) {
    //mage, chompers, spider bots, Entities, tanks, probes, 
    this.x = x;
    this.y = y;
    this.t = type;
    this.first = true;
    this.powerTime = 0;
    this.mouthY = 0;
    this.mouthTime = false;
    this.flamePulse = 0;
    this.flamePulseTime = false;
    this.flameRotate = 0;
    this.glass1 = false;
    this.glass2 = false;
    if(this.t === "zombie basic") {
        this.fillSkin = color(0, 150, 25);
        this.fillClothes = color(145, 85, 0);
        this.speed = 0.7;
        this.health = 100;
        this.barHealth = 100;
        this.broad = "zombie";
        this.damage = 0.1;
    }
    if(this.t === "zombie tough") {
        this.fillSkin = color(0, 150, 25);
        this.fillClothes = color(145, 85, 0);
        this.speed = 0.5;
        this.health = 250;
        this.barHealth = 250;
        this.broad = "zombie";
        this.damage = 0.15;
    }
    if(this.t === "zombie fast") {
        this.fillSkin = color(0, 150, 25);
        this.fillClothes = color(145, 85, 0);
        this.speed = 1.7;
        this.health = 75;
        this.barHealth = 75;
        this.broad = "zombie";
        this.damage = 0.05;
    }
    if(this.t === "zombie deadly") {
        this.fillSkin = color(0, 150, 25);
        this.fillClothes = color(145, 85, 0);
        this.speed = 0.8;
        this.health = 120;
        this.barHealth = 0;
        this.damage = 0.5;
        this.broad = "zombie";
    }
    if(this.t === "mini mage") {
        this.fillSkin = color(255, 255, 0);
        this.fillClothes = color(0, 47, 148);
        this.speed = 0.5;
        this.spellDamage = 0.1;
        this.health = 150;
        this.barHealth = 150;
        this.broad = "mage";
        this.damage = 0.2;
    }
    if(this.t === "apprentice") {
        this.fillSkin = color(255, 255, 0);
        this.fillClothes = color(0, 47, 148);
        this.speed = 0.5;
        this.health = 200;
        this.barHealth = 200;
        this.broad = "mage";
        this.spellDamage = 0.3;
        this.damage = 0.4;
    }
    if(this.t === "mage") {
        this.fillSkin = color(255, 255, 0);
        this.fillClothes = color(0, 47, 148);
        this.speed = 0.1;
        this.health = 350;
        this.barHealth = 350;
        this.broad = "mage";
        this.spellDamage = 0.6;
        this.damage = 1;
    }
    if(this.t === "bomb 1") {
        this.fill = color(0, 0, 0);
        this.speed = 0.5;
        this.health = 50;
        this.barHealth = 50;
        this.broad = "other";
        this.damage = 30;
    }
    if(this.t === "bomb 2") {
        this.fill = color(0, 0, 0);
        this.speed = 1;
        this.health = 100;
        this.barHealth = 100;
        this.broad = "other";
        this.damage = 50;
    }
    if(this.t === "chomper") {
        this.speed = 0.25;
        this.health = 350;
        this.barHealth = 350;
        this.broad = "other";
        this.damage = 0.4;
    }
    if(this.t === " mini chomper") {
        this.speed = 0.5;
        this.health = 150;
        this.barHealth = 150;
        this.broad = "other";
        this.damage = 0.2;
    }
    if(this.t === "prismite") {
        this.speed = 1.2;
        this.health = 400;
        this.barHealth = 400;
        this.broad = "";
        this.fillClothes = color(117, 74, 0);
        this.fillSkin = color(255, 236, 94);
        this.flameDamage = 0.05;
        this.damage = 0.5;
    }
    this.armRotate = 0;
    this.armRotateTime = false;
    this.lifeState = "alive";
    this.explode = false;
    this.explodeW = 0;
    this.explodeH = 0;
    this.gift = gift;
    this.time = time;
}
enimeis.prototype.draw = function() {
    noStroke();
    if(this.glass1 === true) {
        this.waitTime -= 1/60;
        if(this.waitTime > 0) {
            this.x += this.speed;
            this.damage = false;
        }else{
            this.waitTime = glassLife;
            this.glass1 = false;
        }
    }
    if(this.glass2 === true) {
        this.waitTime -= 1/60;
        if(this.waitTime > 0) {
            this.x -= this.speed;
        }else{
            this.waitTime = glassLife;                this.glass2 = false;
        }
    }
    if(this.lifeState === "alive") {
        if(this.health < this.barHealth*9/10) {
            rectMode(CENTER);
            fill(255, 0, 0, 200);
            rect(this.x, this.y - 55, 50, 10);    
            fill(255, 0, 0);
            rectMode(CORNER);
            rect(this.x - 25, this.y - 60, this.health*50/this.barHealth, 10);
            rectMode(CENTER);
        }
        if(this.broad !== "other") {
            if(this.t === "prismite") {
                rectMode(CORNER);
                    this.flameRotate += 2;
                    pushMatrix();
                    translate(this.x, this.y);
                    rotate(this.flameRotate);
                    fill(189, 0, 0, 150 + this.flamePulse);
                    rect(-100, 0, 100, 5);
                    rect(0, -100, 5, 100);
                    rect(0, 0, 100, 5);
                    rect(0, 0, 5, 100);
                
                    popMatrix();   
                    if(playerX > this.x - 100 && playerX < this.x + 100) {
                        health -= this.flameDamage;    
                    }
                    }
            fill(this.fillSkin);
            rectMode(CENTER);
            ellipse(this.x, this.y - 32.6, 30, 30);
            fill(this.fillClothes);
            ellipse(this.x, this.y - 5, 25, 25);
            rect(this.x, this.y + 5, 25, 20);
            if(this.d === "left") {
                if(this.broad === "mage") {
                    fill(this.fillClothes);
                    arc(this.x, this.y - 32.6, 30, 30, -120, 80);
                    fill(this.fillSkin);
                    pushMatrix();
                    translate(this.x + 2, this.y - 32.6);
                    rotate(-20);
                    ellipse(-5, 0, 10, 29);
                    popMatrix();
                    fill(this.fillClothes);
                    arc(this.x + 3, this.y - 25, 10, 25, -10, 120);
                    arc(this.x, this.y, 20, 20, -20, 100);
                    fill(74, 51, 0);
                    pushMatrix();
                    translate(this.x - 10, this.y);
                    rotate(-45);
                    rect(0, 0, 2, 75);
                    fill(0, 0, 255);
                    ellipse(-0.5, -35, 5, 10);
                    popMatrix();
                    fill(this.fillSkin);
                    ellipse(this.x - 5, this.y, 10, 5);
                    fill(this.fillClothes);
                    stroke(0, 0, 0);
                    arc(this.x, this.y - 5, 20, 20, -20, 120);
                    noStroke();
                }
                if(this.t !== "prismite") {
                    fill(0, 0, 0);
                }else{
                    fill(189, 0, 0);
                }
                ellipse(this.x - 12, this.y - 32, 4, 8);
                if(this.broad === "zombie") {
                    ellipse(this.x - 4, this.y - 32, 6, 10);
                }else{
                    ellipse(this.x - 4, this.y - 32, 4, 8);
                    if(this.t === "zombie tough") {
                        fill(255, 0, 0);
                        strokeWeight(2);
                        line(this.x + 20, this.y, this.x, this.y + 20);
                    }
                }
                if(this.t === "prismite") {
                    fill(this.fillSkin);
                    rect(this.x - 7, this.y - 20, 15, 15);
                    pushMatrix();
                    translate(this.x - 7, this.y);
                    rotate(75);
                    rect(0, 0, 3, 25);
                    ellipse(0.5, 0, 6, 6);
                    popMatrix();
                    fill(189, 0, 0);
                    for(var i = 0; i < 3; i++) {
                        rect(this.x - 12 + i*4, this.y - 15, 2, 8);    
                    }
                }
            }
            if(this.d === "right") {
                if(this.broad === "mage") {
                    fill(this.fillClothes);
                    arc(this.x, this.y - 32.6, 30, 30, 90, 300);
                    fill(this.fillSkin);
                    pushMatrix();
                    translate(this.x - 2, this.y - 32.6);
                    rotate(20);
                    ellipse(5, 0, 10, 29);
                    popMatrix();
                    fill(this.fillClothes);
                    arc(this.x - 3, this.y - 25, 10, 25, 80, 170);
                    fill(74, 51, 0);
                    pushMatrix();
                    translate(this.x + 10, this.y);
                    rotate(45);
                    rect(0, 0, 2, 75);
                    fill(0, 0, 255);
                    ellipse(0.5, -35, 5, 10);
                    popMatrix();
                    fill(this.fillSkin);
                    ellipse(this.x + 5, this.y, 10, 5);
                    fill(this.fillClothes);
                    stroke(0, 0, 0);
                    arc(this.x, this.y - 5, 20, 20, 50, 200);
                    noStroke();
                }
                if(this.t !== "prismite") {
                    fill(0, 0, 0);
                }else{
                    fill(189, 0, 0);
                }
                ellipse(this.x + 12, this.y - 32, 4, 8);
                if(this.broad === "zombie") {
                    ellipse(this.x + 4, this.y - 32, 6, 10);
                }else{
                    ellipse(this.x + 4, this.y - 32, 4, 8);    
                }
            }
        }
        if(this.broad === "other") {
            if(this.t === "bomb 1" || this.t === "bomb 2") {
                noStroke();
                rectMode(CENTER);
                fill(this.fill);
                ellipse(this.x, this.y - 5, 35, 35);
                fill(89, 89, 89);
                rect(this.x, this.y + 10, 35, 10, 5);
                pushMatrix();
                translate(this.x, this.y);
                rotate(25);
                fill(28, 28, 28);
                rect(0, -25, 25, 10, 5);
                popMatrix();
                fill(28, 28, 28);
                ellipse(this.x - 10, this.y + 10, 10, 10);
                ellipse(this.x, this.y + 10, 10, 10);
                ellipse(this.x + 10, this.y + 10, 10, 10);
                noFill();
                strokeWeight(2);
                stroke(0, 0, 0);
                arc(this.x + 25, this.y - 28, 30, 20, 180, 310);
                strokeWeight(1);
                if(this.x < 410 && this.x > 390) {
                    this.explode = true;
                    this.lifeState = "dead";
                    if(playerX > 325 && playerX < 475) {
                        if(playerX < 400) {
                            playerX -= 50;
                            
 
                        }
                        if(playerX > 400)
{
                            playerX += 50;    
                        }
                        health -= 15;
                    }
                }
            }
            if(this.t === "chomper" || this.t === "mini chomper") {
                rectMode(CENTER);
                if(this.d === "left") {
                    fill(100, 100, 110);
                    rect(this.x - 20, this.y - 25 - this.mouthY, 25, 10, 2);
                    rect(this.x - 20, this.y - 5 + this.mouthY, 25, 10, 2);
                }
                if(this.d === "right") {
                    fill(100, 100, 110);
                    rect(this.x + 20, this.y - 25 - this.mouthY, 25, 10, 2);
                    rect(this.x + 20, this.y - 5 + this.mouthY, 25, 10, 2);
                }
                fill(89, 89, 95);
                rect(this.x, this.y - 15,  30, 65);
                if(this.mouthTime === false) {
                    this.mouthY += 0.2;    
                }
                if(this.mouthY > 10) {
                    this.mouthTime = true;    
                }
                if(this.mouthTime === true) {
                    this.mouthY -= 0.2;    
                }
                if(this.mouthY < -5) {
                    this.mouthTime = false;    
                }
            }
        }
        if(this.x < 400) {
            this.x += this.speed + (timeBoost - 1);  
            this.d = "right";
        }
        if(this.x > 400) {
            this.x -= this.speed + (timeBoost - 1); 
            this.d = "left";
        }
        if(this.x > 325 && this.x < 475) {
            flameHealth -= 0.1;    
        }
        if(this.x > 390 && this.x < 410) {
            flameHealth -= this.damage;
        }
        if(this.x < playerX + 75 && this.x > playerX - 75 && this.y < playerY + 65) {
        if(keyIsPressed && keyCode === 0) {
            this.health -= swordDamage;
            if(playerX > this.x) {
                this.x -= this.speed/1.1;
            }else{
                this.x += this.speed/1.1;
            }
        }
        }
        if(powerFill === color(255, 0, 0) && direction === "left") {
            if(this.x > playerX - 150 && this.x < playerX) {
                this.health -= fireDamage;    
            }
        }
        if(powerFill === color(255, 0, 0) && direction === "right") {
            if(this.x < playerX + 150 && this.x > playerX) {
                this.health -= fireDamage;    
            }
        }
         if(powerFill === color(0, 255, 0) && direction === "left") {
            if(this.x > playerX - powerPush && this.x < playerX) {
                this.health -= 0.1;
                this.x -= 5;
            }
        }
        if(powerFill === color(0, 255, 0) && direction === "right") {
            if(this.x < playerX + powerPush && this.x > playerX) {
                this.health -= 0.1;
                this.x += 5;
            }
        }
        if(powerFill === color(255, 255, 255) && direction === "left") {
            this.glass2 = true;
        }
        if(powerFill === color(255, 255, 255) && direction === "right") {
            if(this.x < playerX + 400 && this.x > playerX) {
                this.glass1 = true;
            }
        }
        this.powerTime += 1/60;
        if(this.powerTime > 11) {
            this.powerTime = 0;    
        }
        if(this.broad === "mage") {
            if(this.x > playerX - 200 && this.x < playerX + 200) {
                if(round(this.powerTime)%5 === 0) {
                    fill(0, 115, 133);
                    health -= this.spellDamage;
                }else{
                    noFill();    
                }
                quad(this.x + 27, this.y - 20, this.x + 32, this.y - 27, playerX, playerY - 45, playerX, playerY + 20);   
            }
        }
    }
        if(this.explodeW > 1000) {
        this.explodeW = 0;
        this.explodeH = 0;
        this.explode = false;
    }
        if(this.health <= 0) {
            this.lifeState = "dead";    
        }
    if(this.lifeState === "dead") {
        if(this.broad !== "other") {
                this.x -= 1000;    
        }else{
                this.x += 1000;    
        }
        this.health = this.barHealth;
        if(this.first < 3) {
            if(this.gift === "sword") {
                swordDamage += 0.2;
            }
            if(this.gift === "sword bonus") {
                swordDamage += 0.5;    
            }
            if(this.gift === "fire") {
                fireDial.s += 5;    
            }
            if(this.gift === "fire bonus") {
                fireDamage += 0.3;    
            }
            if(this.gift === "power") {
                powerDial.s += 5;    
            }
            if(this.gift === "glass") {
                glassDial.s += 5;
            }
            if(this.gift === "glass bonus") {
                glassLife += 1;    
            }
            if(this.gift === "speed") {
                speed += 0.1;
            }
            if(this.gift === "power bonus") {
                powerPush += 5;    
            }
            if(this.gift === "life") {
                if(health < 120) {
                    health += 20; 
                    flameHealth += 10;
                }else{
                    flameHealth += 50;    
                }
            }
        }
        this.first++;
        if(levelTime < this.time) {
            this.lifeState = "alive";
        }
    }
    if(this.explode === true) {
        pushMatrix();
        this.explodeW += 20;
        this.explodeH += 15;
        translate(400, 350);
        rotate(-45);
        noFill();
        ellipse(0, 0, this.explodeW, this.explodeH);
        ellipse(0, 0, this.explodeW/2, this.explodeH/2);
        ellipse(0, 0, this.explodeW/3, this.explodeH/3);
        popMatrix();
    }
    if(this.flamePulseTime === false) {
        this.flamePulse++;    
    }
    if(this.flamePulse > 40) {
        this.flamePulseTime = true;    
    }
    if(this.flamePulseTime === true) {
        this.flamePulse--;
    }
    if(this.flamePulse < -40) {
        this.flamePulseTime = false;    
    }
};
var badGuy1 = new enimeis(800, 330, "zombie basic", thing, 6);
var badGuy2 = new enimeis(-100, 330, "zombie tough", "power bonus", 6);
var badGuy3 = new enimeis(1200, 330, "zombie tough", thing, 6);
var badGuy4 = new enimeis(-400, 330, "mini mage", "power bonus", 6);
var badGuy5 = new enimeis(1800, 330, "bomb 1", thing, 6);
var badGuy6 = new enimeis(-700, 330, "mini mage", "power bonus", 6);
//I have very original names
function topBar() {
    skyColor += 1/160*timeBoost;
    background(0, 69 - skyColor, 122 - skyColor);
    if(levelTime === 1) {
        skyIncrease = true;
    }
    if(skyIncrease === true) {
        fill(0, skyColor - 175, skyColor - 150);
        rect(0, 0, 800, 400);
    }
    levelMinutes += 1/480*timeBoost;
    if(levelMinutes > 5.55) {
        levelTime++;
        levelMinutes = 0;
    }
    if(levelTime > 12) {
        midnight = true;
        levelTime = 1;
    }
    if(levelTime > 10 || levelTime < 4) {
        fill(255, 255, 255);
    }else{
        fill(0, 0, 0);
    }
    text("sword: " + round(swordDamage*10)/10 + ", speed: " + round(speed*10)/10 + ", fire: " + round(fireDamage*10)/10, 550, 20);
    textSize(25);
    text(round(levelTime) + ":" + round(levelMinutes) + "0", 750, 20);
    fireDial.draw();
    powerDial.draw();
    glassDial.draw();
    
}

draw = function() {
    topBar();
    rectMode(CORNER);
    if(playerY > 330) {
        falling = false;
        playerY -= 0.5;
    }else{
        falling = true;    
    }
    noStroke();
    player1.draw();
    movement();
    noStroke();
    rectMode(CORNER);
    fill(0, 255, 26);
    rect(0, 345, 800, 5);
    fill(117, 51, 0);
    rect(0, 350, 800, 50);
    pushMatrix();
    fill(255 - health*2, 55 + health*3, 55 + health/3, 150);
    rect(200, 10, 100, 15);
    fill(255 - health*2, 55 + health*3, 55 + health/3);
    rect(200, 10, health, 15);
    if(health < 100) {
        health += 0.005;    
    }
    if(isItTrue === true) {
        badGuy1.draw();
        badGuy2.draw();
        badGuy3.draw();
        badGuy4.draw();
        badGuy5.draw();
        badGuy6.draw();
    }
    if(keyIsPressed && keyCode === 0) {
        isItTrue = true;
    }
};
