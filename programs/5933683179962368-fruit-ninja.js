/* Second game in the last 3 years
Apples: 1 point
Oranges: 1 point
Grapes: 5 points
Pineapples: 20 points
Bombs: explode (dont do it)
This took way longer than it should have because im pretty dumb.
Yes I did copy the menu stuff from Balls because it worked and I already wasted enough time on this
Sub here: https://www.khanacademy.org/computer-programming/s-sub-page/4906422468296704
*/
//{
var clicked = false;
var release = false;
var slashes = [];
var fruits = [];
var bombs = [];
var ti = 0;
var t = 0;
var slashNum = 0;
var numOfSlashes = 1000;
var points = 0;
var explode = false;
var bombX = 0;
var bombY = 0;
var bombSize = 0;
var bombNum = 3;
var fruitNum = 0;
var clickTimer = 0;
var scene = 1;
var difficulty = 0;
var scoreGoal = 500;
rectMode(CENTER);
var explodeSize = 0;    
var fruitTypes = ["grapes", "apple", "orange", "pineapple"];
var slash = function(done, n) {
    this.done = done;
    this.n = n;
};
slash.prototype.display = function() {
    strokeWeight(1.5);
    if (clicked && !this.done&&clickTimer>10) {
        this.t = 0;
        this.x1 = mouseX;
        this.y1 = mouseY;
        this.release = false;
        this.released = false;
        this.pressed = false;
    }
    if (mouseIsPressed && !this.done) {
        this.pressed = true;
    }
    if (this.pressed && !this.done) {
        stroke(0, 0, 0);
        line(this.x1,this.y1,mouseX,mouseY);
        this.x2 = mouseX;
        this.y2 = mouseY;
    }
    if (release && !this.done) {
        this.release = true;
        this.pressed = false;
        this.x2 = mouseX;
        this.y2 = mouseY;
        this.ready = true;
        this.length = dist(this.x1,this.y1,this.x2,this.y2);
        this.xLength = (this.x2-this.x1);
        this.yLength = (this.y2-this.y1);
        this.slope = (this.y2-this.y1)/(this.x2-this.x1);
    }
    if  (this.release && !this.done) {
        this.released = true;
    }
    if (this.released && !this.done) {
        this.t++;
    }
    if (1<this.t<20 && !this.done) {
        stroke(0, 0, 0);
    }
    if (slashNum === this.n) {
        this.done = false;
    }
    
    if (this.t>=20) {
        noStroke();
        for (var i =0; i < fruits.length; i++) {
            if (fruits[i].apple) {
                points++;
                fruits[i].apple = false;
            }
            if (fruits[i].orange) {
                points++;
                fruits[i].orange = false;
            }
            if (fruits[i].grape) {
                points+=5;
                fruits[i].grape = false;
            }
            if (fruits[i].pineapple) {
                points+=20;
                fruits[i].pineapple =false;
            }
        }
        this.x1 = 0;
        this.y1 = 0;
        this.x2 = 0;
        this.y2 = 0;
    }   
    if (this.n === slashNum) {
        this.done = false;
    }
    else {
        this.done = true;
    }
    line(this.x1,this.y1,this.x2,this.y2);
};
var mousePressed = function() {
    clicked = true;
    slashNum++;
};
var mouseReleased = function() {
    release = true;
};
for (var i = 0; i < numOfSlashes; i++) {
    slashes.push(new slash(false,i));
}
var fruit = function(t, x, y, speedX) {
    this.type = t;
    this.x = x;
    this.y = y;
    this.speedX = speedX;
    this.split = false;
    this.splitSpin = 0;
    this.speedRight = 1;
    this.speedLeft = -1;
    this.leftX = this.x;
    this.rightX = this.x;
};
fruit.prototype.display = function() {
    if (this.type === "orange" && !this.split) {
        noStroke();
        fill(255, 128, 0);
        ellipse(this.x,this.y,50,50);
        fill(0, 0, 0);
        ellipse(this.x-5,this.y-10,1,1);
        ellipse(this.x-1,this.y+10,1,1);
        ellipse(this.x+5,this.y-3,1,1);
        ellipse(this.x+8,this.y+5,1,1);
        ellipse(this.x-13,this.y+5,1,1);
        this.leftX = this.x;
        this.rightX = this.x;
    }
    else if (this.type === "orange" && this.split) {
        fill(255, 128, 0);
        pushMatrix();
        translate(this.leftX-15,this.y);
        rotate(this.splitSpin);
        arc(0,0,50,50,80,260);
        popMatrix();
        pushMatrix();
        translate(this.rightX+15,this.y);
        rotate(this.splitSpin);
        arc(0,0,50,50,280,460);
        popMatrix();
        this.splitSpin+=3;
        this.leftX+=this.speedLeft;
        this.rightX+=this.speedRight;
    }
    if (this.type === "apple" && !this.split) {
        fill(255, 0, 0);
        noStroke();
        pushMatrix();
        translate(this.x+5,this.y+5);
        rotate(25);
        ellipse(0,0,30,40);
        popMatrix();
        pushMatrix();
        translate(this.x-5,this.y+5);
        rotate(-25);
        ellipse(0,0,30,40);
        popMatrix();
        fill(115, 54, 0);
        rect(this.x,this.y-15,6,12);
    }
    else if (this.type === "apple" && this.split) {
        fill(255, 0, 0);
        noStroke();
        pushMatrix();
        translate(this.rightX+15,this.y);
        rotate(this.splitSpin);
        noStroke();
        rotate(25);
        ellipse(0,0,30,40);
        rotate(-25);
        fill(255, 255, 255);
        arc(-6,4,23,40,90,270);
        fill(115, 54, 0);
        rect(-5,-17,3,12);
        popMatrix();
        
        pushMatrix();
        fill(255, 0, 0);
        translate(this.leftX-15,this.y);
        rotate(this.splitSpin);
        noStroke();
        rotate(-25);
        ellipse(0,0,30,40);
        rotate(25);
        fill(255, 255, 255);
        arc(6,4,23,40,270,450);
        fill(115, 54, 0);
        rect(4,-17,3,12);
        popMatrix();
        this.splitSpin+=3;
        this.leftX+=this.speedLeft;
        this.rightX+=this.speedRight;
    }
    if (this.type === "grapes" && !this.split) {
        fill(162, 0, 255);
        noStroke();
        ellipse(this.x-15,this.y-10,10,10);
        ellipse(this.x-5,this.y-10,10,10);
        ellipse(this.x+5,this.y-10,10,10);
        ellipse(this.x+15,this.y-10,10,10);
        ellipse(this.x-10,this.y,10,10);
        ellipse(this.x,this.y,10,10);
        ellipse(this.x+10,this.y,10,10);
        ellipse(this.x+5,this.y+10,10,10);
        ellipse(this.x-5,this.y+10,10,10);
        ellipse(this.x,this.y+20,10,10);
        fill(115, 54, 0);
        rect(this.x,this.y-18,6,12);
    }
    else if (this.type === "grapes" && this.split) {
        fill(162, 0, 255);
        noStroke();
        pushMatrix();
        translate(this.leftX,this.y);
        rotate(this.splitSpin);
        ellipse(-15,-10,10,10);
        ellipse(-5,-10,10,10);
        ellipse(-10,0,10,10);
        ellipse(-5,10,10,10);
        ellipse(-5,+10,10,10);
        arc(0,0,10,10,90,270);
        arc(0,20,10,10,90,270);
        fill(115, 54, 0);
        rect(-1.5,-18,3,12);
        popMatrix();
        pushMatrix();
        fill(162, 0, 255);
        translate(this.rightX,this.y);
        rotate(this.splitSpin);
        ellipse(15,-10,10,10);
        ellipse(5,-10,10,10);
        ellipse(10,0,10,10);
        ellipse(5,10,10,10);
        ellipse(5,+10,10,10);
        arc(0,0,10,10,270,450);
        arc(0,20,10,10,270,450);
        fill(115, 54, 0);
        rect(-1.5,-18,3,12);
        popMatrix();
        this.splitSpin+=3;
        this.leftX+=this.speedLeft;
        this.rightX+=this.speedRight;
    }
    if (this.type === "pineapple" && !this.split) {
        fill(255, 221, 0);
        noStroke();
        ellipse(this.x,this.y,35,50);
        fill(5, 158, 5);
        pushMatrix();
        translate(this.x+7,this.y-30);
        rotate(20);
        ellipse(0,0,10,30);
        popMatrix();
        pushMatrix();
        translate(this.x-7,this.y-30);
        rotate(-20);
        ellipse(0,0,10,30);
        popMatrix();
    }
    if (this.type === "pineapple" && this.split) {
        fill(255, 221, 0);
        noStroke();
        pushMatrix();
        translate(this.rightX+5,this.y);
        rotate(this.splitSpin);
        arc(0,0,35,50,-90,90);
        translate(7,-30);
        fill(5, 158, 5);
        rotate(20);
        ellipse(0,0,10,30);
        popMatrix();
        
        fill(255, 221, 0);
        pushMatrix();
        translate(this.leftX-5,this.y);
        rotate(this.splitSpin);
        arc(0,0,35,50,90,270);
        translate(-7,-30);
        fill(5, 158, 5);
        rotate(-20);
        ellipse(0,0,10,30);
        popMatrix();
        this.splitSpin+=3;
        this.leftX+=this.speedLeft;
        this.rightX+=this.speedRight;
    }
};
fruit.prototype.collide = function() {
    for (var i = 0; i < 1; i+=0.0001) {
        if (dist(this.x,this.y,slashes[slashNum].x1+i*slashes[slashNum].xLength,slashes[slashNum].y1+i*slashes[slashNum].yLength) < 25) {
            this.split = true;
            this.p++;
            this.currentlySplit = true;
            if (this.type === "apple") {
                this.apple = true;
            }
            else if (this.type === "orange") {
                this.orange = true;
            }
            else if (this.type === "grapes") {
                this.grape = true;
            }
            else if (this.type === "pineapple") {
                this.pineapple = true;
            }
        }   
    }
    if (this.currentlySplit) {
        this.p++;
    }
    this.currentlySplit = false;
    if (!this.currentlySplit&&this.p>=1) {
        if (this.type === "apple") {
            points++;
        }
        else if (this.type === "orange") {
            points++;
        }
        else if (this.type === "grapes") {
            points+=5;
        }
        else if (this.type === "pineapple") {
            points+=20;
        }
        this.p=0;
    }
};
fruit.prototype.move = function() {
    if (this.y > 108 && !this.goingDown) {
        this.speedY = -2*this.y/100+1;
    }
    if (this.y <= 108) {
        this.goingDown = true;
    }
    if (this.goingDown) {
        this.speedY = this.y/80;
    }
    this.x+=this.speedX;
    this.y+=this.speedY;
    if (this.y > 1000) {
        this.y = random(425,1000);
        this.goingDown = false;
        this.x = random(50,350);
        this.split = false;
        this.type = fruitTypes[round(random(0.3,2.55))];
        this.leftX = this.x;
        this.rightX = this.x;
    }
};
var bomb = function(x,y,speedX,speedY) {
    this.x=x;
    this.y = y;
    this.speedX = speedX;
    this.speedY = speedY;
    this.goingDown = false;
};
bomb.prototype.display = function() {
    noStroke();
    fill(0, 0, 0);
    ellipse(this.x,this.y,50,50);
    fill(120, 57, 5);
    rect(this.x, this.y-30, 5, 12);
    fill(255, 0, 0);
    ellipse(this.x,this.y-45,10,random(18,22));
    for (var i = 0; i < 1; i+=0.0001) {
        if (dist(this.x,this.y,slashes[slashNum].x1+i*slashes[slashNum].xLength,slashes[slashNum].y1+i*slashes[slashNum].yLength) < 25) {
            explode = true;
        }   
    }
    if (!explode) {
        if (this.y > 108 && !this.goingDown) {
            this.speedY = -2*this.y/100+1;
        }
        if (this.y <= 108) {
            this.goingDown = true;
        }
        if (this.goingDown) {
            this.speedY = this.y/80;
        }
        if (this.y > 1000) {
            this.y = random(425,1000);
            this.goingDown = false;
            this.x = random(50,350);
        }
    }
    this.x+=this.speedX;
    this.y+=this.speedY;
    if (explode) {
        bombX = this.x;
        bombY = this.y;
        this.speedY = 0;
        this.speedX = 0;
    }
};
var menu = function() {
    clickTimer=0;
    textAlign(CENTER);
    textFont(createFont("Trebuchet MS"));
    textSize(25);
    rectMode(CENTER);
    if (mouseX>=125&&mouseX<=275&&mouseY>=180&&mouseY<220) {
        stroke(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        strokeWeight(3);
        fill(255, 255, 255);
        rect(200,200,150,40);
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        text("Play",200,210);
        cursor(HAND);
    }
    else {
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        stroke(255, 255, 255);
        rect(200,200,150,40);
        fill(255, 255, 255);
        text("Play",200,210);
    }
    fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
    textSize(160);
    text("Fruit\nNinja", 196, 140);
    if (mouseX>=125&&mouseX<=275&&mouseY>=180&&mouseY<220&&clicked) {
        scene=2;
    }
};
var difficultySelect = function() {
    clickTimer++;
    difficulty=0;
    rectMode(CENTER);
    background(255, 255, 255);
    fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
    textSize(40);
    textAlign(CENTER, CENTER);
    text("Select a Difficulty", 200, 80);
    noStroke();
    if (mouseX>=60&&mouseX<=140&&mouseY>=135&&mouseY<=215) {
        strokeWeight(3);
        stroke(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        fill(255, 255, 255);
        rect(100,175,80,80);
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        textSize(13);
        text("A ton of fruit\nNo Bombs", 100, 175);
        if (clicked && clickTimer >= 10) {
            scene=3;
            difficulty = 1;
            for (var i = 0; i < 50; i++) {
            fruits.push(new fruit(fruitTypes[6], random(50,350),random(425,1000),random(-0.8,0.8)));
}
            for (var i = 0; i<0; i++) {
                bombs.push (new bomb(200,450,random(-0.8,0.8),3));
            }
        }     
    }
    else {
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        rect(100,175,80,80);
        fill(255, 255, 255);
        textSize(15);
        text("Impossible\n(to lose)", 100, 175);
    }
    noStroke();
    if (mouseX>=160&&mouseX<=240&&mouseY>=135&&mouseY<=215) {
        strokeWeight(3);
        stroke(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        fill(255, 255, 255);    
        rect(200,175,80,80);
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        textSize(12);
        text("A lot of fruit\nLow Bombs", 200, 175);
        if (clicked && clickTimer >= 10) {
            scene=3;
            difficulty = 2;
            scoreGoal = 500;
            for (var i = 0; i < 40; i++) {
            fruits.push(new fruit(fruitTypes[6], random(50,350),random(425,1000),random(-0.8,0.8)));
}
            for (var i = 0; i<1; i++) {
                bombs.push (new bomb(200,450,random(-0.8,0.8),3));
            }
        }
    }
    else {
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        rect(200,175,80,80);
        fill(255, 255, 255);
        textSize(20);
        text("Easy", 200, 175);
    }
    noStroke();
    if (mouseX>=260&&mouseX<=340&&mouseY>=135&&mouseY<=215) {
        strokeWeight(3);
        stroke(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        fill(255, 255, 255); 
        rect(300,175,80,80);
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        textSize(11.5);
        text("Normal Fruit\nNormal Bombs", 300, 175);
        if (clicked && clickTimer >= 10) {
            scene=3;
            difficulty = 2;
            scoreGoal = 1500;
            for (var i = 0; i < 10; i++) {
            fruits.push(new fruit(fruitTypes[6], random(50,350),random(425,1000),random(-0.8,0.8)));
}
            for (var i = 0; i<2; i++) {
                bombs.push (new bomb(200,450,random(-0.8,0.8),3));
            }
        }
    }
    else {
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        rect(300,175,80,80);
        fill(255, 255, 255);
        textSize(20);
        text("Normal", 300, 175);
    }
    noStroke();
    if (mouseX>=60&&mouseX<=140&&mouseY>=235&&mouseY<=315) {
        strokeWeight(3);
        stroke(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        fill(255, 255, 255);
        rect(100,275,80,80);
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        textSize(12);
        text("Low fruit\nA lot of bombs", 100, 275);
        if (clicked && clickTimer >= 10) {
            scene=3;
            difficulty = 3;
            scoreGoal = 3000;
            for (var i = 0; i < 5; i++) {
            fruits.push(new fruit(fruitTypes[6], random(50,350),random(425,1000),random(-0.8,0.8)));
}
            for (var i = 0; i<10; i++) {
                bombs.push (new bomb(200,450,random(-0.8,0.8),3));
            }
        }
    }
    else {
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        rect(100,275,80,80);
        fill(255, 255, 255);
        textSize(20);
        text("Hard", 100, 275);
    }
    noStroke();
    if (mouseX>=160&&mouseX<=240&&mouseY>=235&&mouseY<=315) {
        strokeWeight(3);
        stroke(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        fill(255, 255, 255);
        rect(200,275,80,80);
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        textSize(11);
        text("Very low Fruit\nA ton of bombs", 200, 275);
        if (clicked && clickTimer >= 10) {
            scene=3;
            difficulty = 4;
            scoreGoal = 3000;
            for (var i = 0; i < 2; i++) {
                fruits.push(new fruit(fruitTypes[6], random(50,350),random(425,1000),random(-0.8,0.8)));
}
            for (var i = 0; i<15; i++) {
                bombs.push (new bomb(200,450,random(-0.8,0.8),3));
            }
        }
    }
    else {
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        rect(200,275,80,80);
        fill(255, 255, 255);
        textSize(20);
        text("Very\nHard", 200, 275);
    }
    noStroke();
    if (mouseX>=260&&mouseX<=340&&mouseY>=235&&mouseY<=315) {
        strokeWeight(3);
        stroke(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        fill(255, 255, 255);
        rect(300,275,80,80);
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        textSize(11);
        text("No Fruit\nA ton of Bombs", 300, 275);
        if (clicked && clickTimer >= 10) {
            scene=3;
            difficulty = 5;
            scoreGoal = 5000;
            for (var i = 0; i < 0; i++) {
                fruits.push(new fruit(fruitTypes[6], random(50,350),random(425,1000),random(-0.8,0.8)));
}
            for (var i = 0; i<50; i++) {
                bombs.push (new bomb(200,450,random(-0.8,0.8),3));
            }
        }
    }
    else {
        fill(sin(3*frameCount)*255, cos(4*frameCount)*255, tan(5*frameCount)*255);
        rect(300,275,80,80);
        fill(255, 255, 255);
        textSize(15);
        text("Impossible", 300, 275);
    }
    noStroke();
};
var game = function() {
    for (var i = 0; i<fruits.length; i++) {
        fruits[i].display();
        fruits[i].collide();
        fruits[i].move();
    }
    for (var i = 0; i < slashes.length; i++) {
        if (slashNum >= i) {
            slashes[i].display();
        }
    }
    for (var i = 0; i < bombs.length; i++) {
        bombs[i].display();
    }
    fill(0, 0, 0);
    text(points, 370, 25);
};
var win = function() {
    background(5, 140, 14);
    textSize(50);
    text("You Won!!", 200, 200);
    if (clicked) {
        Program.restart();
    }
};
draw = function() {
    textFont(createFont("Trebuchet MS"));
    textAlign(CENTER,CENTER);
    cursor(ARROW);
    background(255, 255, 255);
    fill(0, 0, 0);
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
        win();
    }
    noStroke();
    if (points>=scoreGoal) {
        scene = 4;
    }
    fill(0, 0, 0);
    ti++;
    if (explode) {
        fill(255, 0, 0);
        ellipse(bombX, bombY, bombSize, bombSize);
        bombSize+=15;
        if (bombSize > 800) {
            fill(0, 0, 0);
            textSize(explodeSize);
            explodeSize++;
            text("You exploded!!!", 200, 200);
            if (explodeSize >= 50) {
                explodeSize = 50;
            }
            textSize(explodeSize/2.5);
            text("Score: "+points, 200, 300);
            if (clicked) {
                Program.restart();
            }
        }
    }
    clicked = false;
    release = false;
};
//}
