
/*

My attempt at words

For all the people who think ai is so terrible, here are my own words. :D

Imagine if you will our reality as it stands within a tiny section. This section has the same particles as our universe. This universe continues on as if it were the only possible universe. Now for those who already know about the butterfly effect theory, you can skip ahead, but for those just tuning in, imagine one of those particles is changed just slightly. Within this closed system we can see how this change makes greater and greater difference as time progresses. In this demonstration I alter one of nine particles within a closed system and mark it's interactions. 
*/

/*
Chat GPT fixing my word salad

This demonstration visualizes the butterfly effect within a simple
closed system.

Two identical systems are created, each containing the same particles with the same starting positions and velocities. In one system, a single particle is altered by only a few degrees.

At first, the difference is almost impossible to detect. However,
every interaction carries information forward. As particles collide, the consequences of that small change spread throughout the system. Over time, the systems become increasingly different despite beginning from nearly identical conditions.

Although represented here with moving particles, the same principle
can be observed in many areas of life. A small decision, a single
experience, a minor change in a neural network, or a slight variation in a physical system can produce dramatically different outcomes when given enough time and interactions.

The highlighted particles trace how the influence of the original
change propagates through the system.


--- Overall Message ---

Every moment contains many potential futures. Most small changes appear insignificant when they occur, but their consequences continue to interact with the world long after the original event has passed. As those interactions accumulate, tiny differences can grow into dramatically different outcomes. This simulation explores that idea by comparing two nearly identical systems separated by only a small change and observing how that difference propagates over time.


*/

rectMode(CENTER);
textAlign(CENTER, CENTER);
var overlap = overlap || false;

var project0 = [];
var project1 = [];
var wallSize = 200;

var ball = function(i) {
    this.i = i;
    this.x = -50 + (this.i % 3) * 50;
    this.y = -50 + floor(this.i/3) * 50;
    this.initChange = false;
    this.power = 0.3;
    this.angle = floor(random(0, 360));
    
    this.vX = cos(this.angle) * this.power;
    this.vY = sin(this.angle) * this.power;
    this.chosen = false;
    this.anti = false;
    this.c1Arr = [color(133, 7, 133), color(250, 0, 250), color(21, 68, 235), color(0, 227, 15), color(255, 242, 0), color(255, 132, 8)];
    this.changed = 0;
    this.D = 20;
    this.cShift = function(otherBall) {
        if (otherBall.chosen || otherBall.anti || otherBall.initChange) {
            this.changed = (this.changed + 1) % this.c1Arr.length;
            this.initChange = true;
        }
    };
    this.match = function(otherBall) {
        this.vX = otherBall.vX;
        this.vY = otherBall.vY;
    };
    this.wallCheck = function() {
        var half = this.D / 2;
        
        if (this.x - half < -wallSize/2 || this.x + half > wallSize/2) {
            this.vX *= -1;
        }
        
        if (this.y - half < -wallSize/2 || this.y + half > wallSize/2) {
            this.vY *= -1;
        }
    };
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        if (this.chosen) {
            fill(255, 0, 0);
            if (frameCount % 20 < 10) {fill(0);}
        }
        else if (this.anti) {
            fill(0, 230, 255);
            if (frameCount % 20 < 10) {fill(0);}
        }
        else {fill(this.c1Arr[this.changed], 150);}
        ellipse(0, 0, this.D, this.D);
        popMatrix();
    };
    this.update = function() {
        this.x += this.vX;
        this.y += this.vY;
        this.wallCheck();
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};

var numOfBalls = 9;

var makeProjects = function() {
    for (var i = 0; i < numOfBalls; i++) {
        project0.push(new ball(i));
    }
    
    for (var i = 0; i < numOfBalls; i++) {
        project1.push(new ball(i));
    }
    for (var i = 0; i < project1.length; i++) {
        var t0 = project0[i];
        var t1 = project1[i];
        t1.match(t0);
        
    }
    var pick1 = floor(random(project1.length));
    
    var change = -1 * floor(random(0, 2)) + floor(random(2, 5));
    
    var tempPick = project1[pick1];
    project1[pick1].angle += change;
    
    tempPick.vX = cos(tempPick.angle) * tempPick.power;
    tempPick.vY = sin(tempPick.angle) * tempPick.power;
    
    
    
    
    
    project1[pick1].chosen = true;
    project0[pick1].anti = true;
};
makeProjects();

var collisionCheck0 = function() {
    for (var i = 0; i < project0.length; i++) {
        for (var j = i + 1; j < project0.length; j++) {
            
            var a = project0[i];
            var b = project0[j];
            
            var dx = b.x - a.x;
            var dy = b.y - a.y;
            var dist = sqrt(dx*dx + dy*dy);
            
            if (dist < (a.D/2 + b.D/2)) {
                
                // swap velocities
                var tempVX = a.vX;
                var tempVY = a.vY;

                a.vX = b.vX;
                a.vY = b.vY;

                b.vX = tempVX;
                b.vY = tempVY;
                
                a.cShift(b);
                b.cShift(a);
            }
        }
    }
};
var collisionCheck1 = function() {
    for (var i = 0; i < project1.length; i++) {
        for (var j = i + 1; j < project1.length; j++) {
            
            var a = project1[i];
            var b = project1[j];
            
            var dx = b.x - a.x;
            var dy = b.y - a.y;
            var dist = sqrt(dx*dx + dy*dy);
            
            if (dist < (a.D/2 + b.D/2)) {
                
                // swap velocities
                var tempVX = a.vX;
                var tempVY = a.vY;

                a.vX = b.vX;
                a.vY = b.vY;

                b.vX = tempVX;
                b.vY = tempVY;
                
                a.cShift(b);
                b.cShift(a);
                
            }
        }
    }
};

var drawProject0 = function(x, y) {
    
    pushMatrix();
    translate(x, y);
    fill(255, 255, 255, 140);
    rect(0, 0, wallSize, wallSize);
    for (var i = 0; i < project0.length; i++) {
        project0[i].draw();
    }
    popMatrix();
};

var drawProject1 = function(x, y) {
    pushMatrix();
    translate(x, y);
    fill(186, 186, 186, 140);
    rect(0, 0, wallSize, wallSize);
    for (var i = 0; i < project1.length; i++) {
        project1[i].draw();
    }
    popMatrix();
};

var drawProjects = function() {
    drawProject0(200, 200);
    
    
    drawProject0(200, 400);
    drawProject0(400, 400);
    
    
    if (overlap) {
        drawProject0(400, 200);
    }
    
    drawProject1(400, 200);
    
    collisionCheck0();
    collisionCheck1();
    for (var i = 0; i < project0.length; i++) {
        project0[i].update();
    }
    
    
    for (var i = 0; i < project1.length; i++) {
        project1[i].update();
    }
    
};

draw = function() {
    background(0, 252, 248);
    fill(255, 251, 0);
    arc(0, 0, 120, 120, 0, 90);
    
    fill(15, 186, 75);
    rect(300, 570, 602, 100);
    
    
    fill(56, 255, 126);
    rect(50, 300, 100, 440);
    
    fill(238, 255, 0);
    rect(50, 300, 40, 420);
    
    
    var m = "BUTTERFLIES";
    for (var i = 0; i < m.length; i++) {
        fill(0, 0, 0);
        text(m[i], 50, 109 + i * 37);
        fill(255, 0, 0);
        text(m[i], 51, 112 + i * 37);
    }
    
    
    
    
    
    drawProjects();
    textAlign(CENTER, CENTER);
    fill(255, 0, 0);
    textSize(40);
    text("Press Space for Overlap", 300, 50);
};

keyPressed = function() {
    if (keyCode === 32) {
        overlap = !overlap;
    }
};

mouseClicked = function() {
    Program.restart();
};






































































































