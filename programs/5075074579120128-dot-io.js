
// Your Name
var name = 'Hello';

// World Size
var worldSize = 2000;


/**
 * Takes a long time to load on HARD
 * 
 * All of the code was made by me yours truely, Roger!
 * 
 * 5th on the hot list: 8/28/2021
 * 10th on the hot list: 8/29/2021
 * 
 * thank u Electric Dolphin ⚡️🐬 for the pointers.
 **/
 
{
colorMode(HSB);
textAlign(CENTER, CENTER);

var x = worldSize/2;
var y = worldSize/2;
var xv = 0;
var yv = 0;

var s = 50;

var col = random(0, 255);

var dif = 'easy';
var dif2 = 0;
var dif3 = -1;

var keys = [];

var setTimeout = function() {
    this[["KAInfiniteLoopSetTimeout"]](Infinity);
};

var npc = function(x, y) {
    this.x = x;
    this.y = y;
    this.xv = random(-4, 4);
    this.yv = random(-4, 4);
    this.s = random(50, 500);
    this.s2 = this.s;
    this.col = random(0, 255);
    this.txt = ['Bob', 'Dave', 'Kayla', 'Sophi', 'E.T', 'Liz', 'Steve', 'Popcorn', 'Alexa', 'Deja Vu', 'Deja Vu', 'Deja Vu', 'The Flash', 'Particle Programs', 'Leo'];
    this.t2 = floor(random(0, this.txt.length));
    this.see = 0;
    this.see2 = 0;
    this.t = 1000;
    
    this.r1 = random(0, 4);
    this.r2 = random(0, -4);
};
npc.prototype.run = function() {
    this.display();
    this.move();
    this.kill_die();
    this.seeN();
};
npc.prototype.display = function() {
    this.r = floor(random(0, 50));
    if (this.see === 0 && this.see2 === 0 && this.t >= 1000) {
    strokeWeight(this.s/10);
    stroke(this.col, 255, 150);
    fill(this.col, 255, 255);
    ellipse(this.x, this.y, this.s, this.s);
    fill(255, 255, 255, 100);
    noStroke();
    //rect(this.x - this.s/2, this.y - this.s/2, this.s/2*2, this.s/2*2);
    
    textSize(this.s/3);
    fill(0, 0, 0);
    text(this.txt[this.t2], this.x, this.y + this.s/1.3);
    }
    

};
npc.prototype.move = function() {
    if (this.see2 === 0) {
    this.x += this.xv;
    this.y += this.yv;
    }
    
    if (this.y < -worldSize + this.s/2) {
        this.y = -worldSize + this.s/2;
        this.yv = random(-4, 4);
    }
    if (this.y > worldSize*2 - this.s/2) {
        this.y = worldSize*2 - this.s/2;
        this.yv = random(-4, 4);
    }
    if (this.x < -worldSize + this.s/2) {
        this.x = -worldSize + this.s/2;
        this.xv = random(-4, 4);
    }
    if (this.x > worldSize*2 - this.s/2) {
        this.x = worldSize*2 - this.s/2;
        this.xv = random(-4, 4);
    }
    
    if (this.x > x && this.x < x + width*1.2 && this.y < y && this.s > s && this.s < s+100) {
        this.xv = this.r2;
        this.yv = this.r1;
    }
    if (this.x > x && this.x < x + width*1.2 && this.y > y && this.s > s && this.s < s+100) {
        this.xv = this.r2;
        this.yv = this.r2;
    }
    if (this.x < x && this.x > x - width*1.2 && this.y < y && this.s > s && this.s < s+100) {
        this.xv = this.r1;
        this.yv = this.r1;
    }
    if (this.x < x && this.x > x - width*1.2 && this.y > y && this.s > s && this.s < s+100) {
        this.xv = this.r1;
        this.yv = this.r2;
    }
    
    
    if (this.x > x && this.x > x - width*1.2 && this.y < y && this.s < s) {
        this.xv = this.r1;
        this.yv = this.r2;
    }
    if (this.x > x && this.x > x - width*1.2 && this.y > y && this.s < s) {
        this.xv = this.r1;
        this.yv = this.r1;
    }
    if (this.x < x && this.x > x - width*1.2 && this.y < y && this.s < s) {
        this.xv = this.r2;
        this.yv = this.r2;
    }
    if (this.x < x && this.x > x - width*1.2 && this.y > y && this.s < s) {
        this.xv = this.r2;
        this.yv = this.r1;
    }
};
npc.prototype.kill_die = function() {
    if (x > this.x - this.s/2 && x < this.x + this.s/2 && y > this.y - this.s/2 && y < this.y + this.s/2 && s < this.s && this.see2 === 0 && this.t >= 1000 && s >= 49) {
        s += -1;
        this.s += 1;
    }
    if (x > this.x - s/2 - this.s/5 && x < this.x + s/2 + this.s/5 && y > this.y - s/2 - this.s/5 && y < this.y + s/2 + this.s/5 && s > this.s && this.see2 === 0 && this.t >= 1000) {
        s += floor(this.s/8);
        this.see2 = 1;
        this.t = 0;
    }
    if (this.see2 === 1) {
        this.t += 1;
    }
    if (this.t >= 1000) {
        this.see2 = 0;
    }
    
};
npc.prototype.seeN = function() {
    if (this.x > x - width*1.2 - this.s/2 && this.x < x + width*1.2 + this.s/2 && this.y > y - height*1.2 - this.s/2 && this.y < y + height*1.2 + this.s/2) {
        this.see = 0;
    }
    else {
        this.see = 1;
    }
};


var dot = function(x, y) {
    this.x = x;
    this.y = y;
    this.col = random(0, 255);
    this.see = 0;
    this.see2 = 0;
    this.t = 1000;
};
dot.prototype.run = function() {
    this.display();
    this.grow();
    this.seeN();
};
dot.prototype.display = function() {
    if (this.see === 0 && this.see2 === 0) {
    stroke(this.col, 255, 150, 100);
    fill(this.col, 255, 255);
    ellipse(this.x, this.y, 20, 20);
    }
};
dot.prototype.grow = function() {
    if (x > this.x - s/2 && x < this.x + s/2 && y > this.y - s/2 && y < this.y + s/2 && this.see2 === 0) {
        s += 1;
        this.see2 = 1;
        this.t = 0;
    }
};
dot.prototype.seeN = function() {
    if (this.x > x - width*1.2 && this.x < x + width*1.2 && this.y > y - height*1.2 && this.y < y + height*1.2) {
        this.see = 0;
    }
    else {
        this.see = 1;
    }
    if (this.see2 === 1) {
        this.t += 1;
    }
    if (this.t > 1000) {
        this.see2 = 0;
    }
};

var npcs = [];
var npcs2 = [];
var npcs3 = [];
var dots = [];


for (var o = -worldSize; o <= worldSize*2; o += random(300, 1000)) {
for (var i = -worldSize; i <= worldSize*2; i += random(300, 1000)) {
if (i > x - width && i < x + width && o > y - height && o < y + height) {}
else {
   npcs.push(new npc(i, o)); 
}
}
}
for (var o = -worldSize; o <= worldSize*2; o += random(800, 1000)) {
for (var i = -worldSize; i <= worldSize*2; i += random(800, 1000)) {
if (i > x - width && i < x + width && o > y - height && o < y + height) {}
else {
   npcs2.push(new npc(i, o)); 
}
}
}
for (var o = -worldSize; o <= worldSize*2; o += random(300, 500)) {
for (var i = -worldSize; i <= worldSize*2; i += random(300, 500)) {
if (i > x - width && i < x + width && o > y - height && o < y + height) {}
else {
   npcs3.push(new npc(i, o)); 
}
}

}


for (var o = -worldSize + 10; o < worldSize*2 - 10; o += random(100, 200)) {
for (var i = -worldSize + 10; i < worldSize*2 - 10; i += random(100, 200)) {
   dots.push(new dot(random(-worldSize, worldSize*2), random(-worldSize, worldSize*2))); 
}
}

var load = 0;
var lo = 255;

var start = true;
var settings = false;
var how = false;

var d = 0;

draw = function() {
    background(240);
    setTimeout();
    pushMatrix();
    
    translate(-x/2.3 + 250, -y/2.3 + 250);
    scale(1/2.3);
    

    strokeWeight(5);
    stroke(0, 0, 0, 100);
    for (var i = -worldSize; i <= worldSize*2; i += 50) {
        if (i > x-width*1.2 && i < x+width*1.2) {
        line(i, -worldSize, i, worldSize*2);
        }
    }
    for (var i = -worldSize; i <= worldSize*2; i += 50) {
        if (i > y-height*1.2 && i < y+height*1.2) {
        line(-worldSize, i, worldSize*2, i);
        }
    }
    if (start === false && settings === false && how === false && load > 13) {
    for (var i = 0; i < dots.length; i ++) {
        dots[i].run();
    }
    if (dif === 'normal') {
    for (var i = 0; i < npcs.length; i ++) {
        npcs[i].run();
    }
    }
    if (dif === 'easy') {
    for (var i = 0; i < npcs2.length; i ++) {
        npcs2[i].run();
    }
    }
    if (dif === 'hard') {
    for (var i = 0; i < npcs3.length; i ++) {
        npcs3[i].run();
    }
    }
    
    }
    else {
        
    }
    
    strokeWeight(s/10);
    stroke(col, 255, 150);
    fill(col, 255, 255);
    ellipse(x, y, s, s);
    fill(255, 255, 255, 100);
    noStroke();
    //rect(x - s/2, y - s/2, s, s);
    
    fill(255, 0, 0);
    textSize(s/3);
    text(name, x, y + s/1.3);
    
    popMatrix();
    noStroke();
    fill(0, 0, 0, 150);
    rect(0, 460, 150, 70);
    
    fill(255, 0, 255);
    textSize(20);
    text('SIZE: ' + s, 70, 480);
    
    if (load>100) {
    noStroke();
    fill(0, 0, 255, lo);
    rect(0, 0, width, height);
    lo += -5;
    }
    
    x += xv;
    y += yv;
    
    if (y < -worldSize + s/2) {
        y = -worldSize + s/2;
        yv = 0;
    }
    if (y > worldSize*2 - s/2) {
        y = worldSize*2 - s/2;
        yv = 0;
    }
    if (x < -worldSize + s/2) {
        x = -worldSize + s/2;
        xv = 0;
    }
    if (x > worldSize*2 - s/2) {
        x = worldSize*2 - s/2;
        xv = 0;
    }
    
    if (keys[LEFT]) {
        x -= 5;
    }
    if (keys[RIGHT]) {
        x += 5;
    }
    if (keys[UP]) {
        y -= 5;
    }
    if (keys[DOWN]) {
        y += 5;
    }
    
    if (s < 50) {
        fill(0, 100);
        rect(-worldSize, -worldSize, worldSize*2, worldSize*2);
        
        textSize(50);
        fill(255, 0, 255);
        text('You Lose!', 250, 250);
        
        noFill();
        stroke(0, 0, 0);
        rect(0, 0, 500, 100);
        
        fill(255, 0, 255);
        text('RESTART', 250, 50);
        
        if (mouseIsPressed && mouseY < 100) {
            start = true;
            settings = false;
            how = false;
            x = worldSize;
            y = worldSize;
            s = 50;
        }
        
        frameRate(1);
    }
    
    
    
    if (start === false && settings === false && how === false) {
    load += 1;
    }
    
    if (load < 100) {
        background(0, 0, 255);
        
        strokeWeight(20);
        stroke(120, 200, 255);
        noFill();
        arc(250, 250, 200, 200, 0, load*3.7);
        
        textSize(50);
        fill(0, 0, 0);
        text(load + '%', 250, 250);
        
    }
    
    if (start === true) {
        background(240);
        frameRate(60);
        settings = false;
        how = false;
        textSize(50);
        strokeWeight(5);
        stroke(255, 0, 0, 100);
        for (var i = 0; i <= width; i += 50) {
            line(i, 0, i, height);
            line(0, i, width, i);
        }
        
        strokeWeight(1);
        stroke(0);
        
        fill(10, 200, 255);
        rect(125, 290, 250, 100, 20);
        
        fill(150, 200, 255);
        rect(150, 400, 200, 80, 20);
        
        fill(80, 200, 255);
        rect(150, 200, 200, 80, 20);
        
        fill(255, 0, 255);
        text('Settings', 250, 235);
        text('Play', 250, 335);
        text('How', 250, 435);

        fill(255, 0, 0);
        textSize(80);
        text('D  t.i  ', 250, 100);
        
        strokeWeight(10);
        stroke(d, 255, 255, 100);
        fill(d, 255, 255);
        ellipse(225, 110, 40, 40);
        ellipse(335, 110, 40, 40);
        
        fill(255, 0, 0);
        textSize(15);
        text('version: 1.3\nby -Roger-' ,450, 475);
        textSize(20);
        //text('there are\n ' + worldSize*worldSize*9 + '\n little blocks' ,80, 455);
        
        if (mouseIsPressed && mouseY > 200 && mouseY < 200 + 80) {
            settings = true;
        }
        if (mouseIsPressed && mouseY > 290 && mouseY < 290 + 100) {
            start = false;
        }
        if (mouseIsPressed && mouseY > 400 && mouseY < 400 + 80) {
            how = true;
        }
        
        
        d += 1;
        if (d > 255) {
            d = 0;
        }
    }
    
    if (settings === true) {
        background(240);
        strokeWeight(1);
        stroke(0);
        start = false;
        
        fill(80, 200, 255);
        rect(70, 180, 360, 80, 20);
        fill(255, 0, 0);
        text('difficulty: ' + dif, 250, 220);
        
        fill(10, 200, 255);
        rect(370, 5, 120, 50, 20);
        fill(255, 0, 0);
        text('Back', 430, 30);
        
        if (mouseIsPressed && mouseX > 370 && mouseY < 55) {
            start = true;
        }
        mousePressed = function() {
        if (mouseIsPressed && mouseY > 180 && mouseY < 180 + 80) {
            dif3 += 1;
        }
        };
        mouseReleased = function() {
        if (mouseIsPressed && mouseY > 180 && mouseY < 180 + 80) {
            dif2 = 0;
        }
        };

        if (dif3 === 0) {
            dif = 'easy';
        }
        if (dif3 === 1) {
            dif = 'normal';
        }
        if (dif3 === 2) {
            dif = 'hard';
            textSize(40);
            text('WARNING: extreme lag\nand you will probably die', 250, 320);
        }
        if (dif3 > 2) {
            dif3 = 0;
        }
        
    }
    
    if (how === true) {
        background(240);
        strokeWeight(1);
        stroke(0);
        start = false;
        
        text('Avoid Big AI\'s, and eat little dots and little AI\'s. Arrow Keys to move.', 50, 50, 400, 400);
        
        fill(10, 200, 255);
        rect(370, 5, 120, 50, 20);
        fill(255, 0, 0);
        text('Back', 430, 30);
        
        if (mouseIsPressed && mouseX > 370 && mouseY < 55) {
            start = true;
        }
        
    }
    
    if (s >= 1500) {
        frameRate(1);
        fill(255, 0, 255, 150);
        rect(-worldSize, -worldSize, worldSize*2, worldSize*2);
        
        fill(255, 0, 0);
        textSize(50);
        text('YAY! YOU! BEAT!\n THE! GAME!!!', 250, 250);
        
        strokeWeight(5);
        noFill();
        stroke(0, 0, 0);
        rect(0, 0, 500, 100);
        
        fill(255, 0, 0);
        text('RESTART', 250, 50);
        
        if (mouseIsPressed && mouseY < 100) {
            Program.restart();
        }
        
    }
    
};
keyPressed = function() {
keys[keyCode] = true;

};
keyReleased = function() {
    keys[keyCode] = false;
};
}// the messy code! and DON"T TOUCH THIS!