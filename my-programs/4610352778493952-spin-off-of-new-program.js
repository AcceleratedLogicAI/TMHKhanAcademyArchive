

draw = function() {
    

/*
The draw function is like this.
draw = function() {
    bg.run();
    p1.run();
    e1.run();
    checkHits();
};

It is just running the four functions at the moment. First the background, then the player, the enemy, and the shot collision detection.

For controls I was thinking about continuous key pushing controlling the movements and firing so I used this method. Look below for more comments.

*/


var keys = []; // I created a keys array
keyPressed = function() { // when a key is pressed mark inside the array
    keys[keyCode] = true; // that it is true at that keyCode value
};
keyReleased = function() { // when released it will be false
    keys[keyCode] = false;
};

// This allows us to check if keys is true or if it is false, or null. If it hasn't been pressed it is null.


var superR = function(x, y, w, h, r) { // this is just a fancy rotating rectangle.
    pushMatrix();
    translate(x, y);
    rotate(r);
    rect(0, 0, w, h);
    popMatrix();
};



var player = function() { // this is our main player
    this.p = new PVector(300, 320);// position of player [x, y]
    this.v = new PVector(); // velocity of player
    this.a = new PVector(); // acceleration of player
    
    this.r = 270; // rotation of player
    this.aimForce = 60; // distance to aiming target
    
    this.movementSpeed = 3; // how fast you move
    this.rotateSpeed = 3; // how fawst you rotate
    
    
    this.move = function() {
        // originally I planned to try to make this against an ai, but it may be simpler making it two players. 
        
        if (keys[RIGHT] || keys[68]) { // rotate clockwise
            this.r += this.rotateSpeed;
        } 
        if (keys[LEFT] || keys[65]) { // rotate counter clockwise
            this.r -= this.rotateSpeed;
        }
        if (keys[UP] || keys[87]) { // move forward
            this.a = new PVector(sin(90 - this.r), cos(90 -this.r));
        }
        if (keys[DOWN] || keys[83]) { // move backward
            this.a = new PVector(sin(270 - this.r), cos(270 -this.r));
        } 
        if (keys[81]) { // strafe left
            this.a = new PVector(sin(180 - this.r), cos(180 -this.r));
        } 
        if (keys[69]) { // strafe right
            this.a = new PVector(sin(-this.r), cos(-this.r));
        }
    };
    
    this.shots = [];// array holds all our shots
    this.shotSpeed = 5; // projectile speed
    this.shot = function(p, v, s) { // each shot will be given a position a velocity and a scalar
        this.p = p; // position
        this.v = v; // velocity
        this.v.mult(s); // scalar
        
        this.dead = false; // when dead remove this shot from the array
        
        this.bulletSystems = ["Dead Off Border Timer", "Pass Border Timer", "Bounce Border Timer"];// different methods of firing bullets
        this.bulletSystem = 2; // which system is chosen
        
        this.timeArray = [20, 20, 30, 40, 50]; // countdown timers
        this.timeChosen = 3; //pick one
        this.timeArray[0] = this.timeArray[this.timeChosen]; // set [0] to that value and use that
        
        this.draw = function() { // draw a simple bullet
            pushMatrix();
            translate(this.p.x, this.p.y);
            fill(255, 0, 0);
            ellipse(0, 0, 12, 12);
            popMatrix();
        };
        
        this.countDown = function() {
            // This is the countdown to removal
            this.timeArray[0]--;
            if (this.timeArray[0]<= 0) {this.dead = true;}
        };
        {
        this.system0 = function() {
             if (this.p.x > width + 30|| this.p.x < 0 - 30 || 
            this.p.y > height + 30 || this.p.y < 0 - 30) {
                this.dead = true;
            }
            this.countDown();
        }; // different bullet systems
        this.system1 = function() {
            if (this.p.x > width + 30) {
                this.p.x = 0;
            } else if (this.p.x < 0 - 30) {
                this.p.x = width;
            } else if (this.p.y > height + 30) {
                this.p.y = width;
            } else if (this.p.y < 0 - 30) {
                this.p.y = height;
            }
            this.countDown();
        };
        this.system2 = function() {
            if (this.p.x > width - 15 || this.p.x < 0 + 15) {
                this.v.x *= -1;
            } 
            if (this.p.y > height - 15 || this.p.y < 0 + 15) {
                this.v.y *= -1;
            }
            this.countDown();
        };
        
        this.runSystems = function() { // run the specific used one
            switch(this.bulletSystem) {
                case 0: this.system0(); break;
                case 1: this.system1(); break;
                case 2: this.system2(); break;
            }
        };
        } // systems
        
        this.update = function() {
            this.p.add(this.v); // add velocity to position
            this.runSystems(); // run all the important stuff
        };
        this.run = function() {
            this.draw();
            this.update();
        };
    };
    
    this.takeAShot = function() { // this function takes a shot with given values
        this.shots.push(new this.shot(new PVector(this.p.x, this.p.y), // start at x and y
        new PVector(sin(90 - this.r), cos(90 -this.r)), // this rotation
        this.shotSpeed)); // and this velocity scalar
    };
    
    this.firingTime = [0, 20]; // time between firing
    
    this.runShots = function() { // runs all the shots
        if (this.firingTime[0] > 0) { // counts down till being able to fire again
            this.firingTime[0]--;
        } else {
            if (keys[32]) { // if spacebar
                this.takeAShot(); // pew pew
                this.firingTime[0] = this.firingTime[1]; // reset the firing time
            }
        }
        
        for (var i = this.shots.length-1; i >= 0; i--) { // backwards for loop
            this.shots[i].run(); // for all the shots, run them
            if (this.shots[i].dead === true) { // if they are dead, remove them from array
                this.shots.splice(i, 1);
            }
        }
    };
    
    
    this.draw = function() {
        noStroke();
        pushMatrix();
        translate(this.p.x, this.p.y);
        fill(255, 255, 255);
        ellipse(0, 0, 25, 25); // basic character
        
        pushMatrix();
        rotate(this.r); // aiming reticle
        translate(this.aimForce, 0);
        noFill();
        stroke(41, 196, 217);
        ellipse(0, 0, 20, 20);
        stroke(25, 179, 43);
        for (var i = 0; i < 4; i++) { // crosshair
            rotate(i * 90);
            rect(-1, -1, 1, 10);
        }
        popMatrix();
        popMatrix();
        this.runShots();
    };
    
    
    this.borderLoop = function() { // allows you to travel from one side to the opposite
        if (this.p.y > height) {
            this.p.y = 0;
        } else if (this.p.y < 0) {
            this.p.y = height;
        }
        
        if (this.p.x > width) {
            this.p.x = 0;
        } else if (this.p.x < 0) {
            this.p.x = width;
        }
    };
    
    this.drag = function() { // slows down your velocity
        this.v.mult(0.9); // reduced by 0.1 each frame
        
        if (this.v.x > 0 && this.v.x < 0.1) { // simplifies the x value to 0 when small enough
            this.v.x = 0;
        } else if (this.v.x < 0 && this.v.x > -0.1) {
            this.v.x = 0;
        }
        
        if (this.v.y > 0 && this.v.y < 0.1) { // simplifies the y value in the same way
            this.v.y = 0;
        } else if (this.v.y < 0 && this.v.y > -0.1) {
            this.v.y = 0;
        }
    };
    this.update = function() {
        this.borderLoop(); // loop through the screen
        this.move(); // move around
        this.v.add(this.a); // velocity plus acceleration
        this.a.mult(0); // null out acceleration
        this.v.limit(this.movementSpeed); // places a limit on the velocity value
        this.drag(); // drag our velocity to slow and stop us
        this.p.add(this.v); // add velocity to position
    };
    
    this.run = function() {
        this.draw();
        this.update();
    };
};

// the enemy will need to be reworked if we want to make it two player

var enemy = function() {
    this.p = new PVector(100, 20);
    this.v = new PVector();
    this.a = new PVector();
    
    this.r = atan2(mouseY-height/2, mouseX-width/2);
    this.movementSpeed = 3;
    this.rotateSpeed = 3;
    this.aimForce = 60;
    this.movements = [false, false, false, false, false, false];
    
    this.move = function() {
        if (this.movements[0]) {
            this.r += this.rotateSpeed;
        } else if (this.movements[1]) {
            this.r -= this.rotateSpeed;
        }
        if (this.movements[2]) {
            this.a = new PVector(sin(90 - this.r), cos(90 -this.r));
        } else if (this.movements[3]) {
            this.a = new PVector(sin(270 - this.r), cos(270 -this.r));
        } else if (this.movements[4]) {
            this.a = new PVector(sin(180 - this.r), cos(180 -this.r));
        } else if (this.movements[5]) {
            this.a = new PVector(sin(-this.r), cos(-this.r));
        }
    };
    this.shots = [];
    
    this.shotSpeed = 2;
    
    this.shot = function(p, a) {
        
    };
    this.draw = function() {
        noStroke();
        pushMatrix();
        translate(this.p.x, this.p.y);
        fill(255, 0, 0);
        ellipse(0, 0, 25, 25);
        pushMatrix();
        rotate(this.r);
        translate(this.aimForce, 0);
        noFill();
        stroke(255, 0, 0);
        ellipse(0, 0, 20, 20);
        popMatrix();
        popMatrix();
    };
    this.borderLoop = function() {
        if (this.p.y > height) {
            this.p.y = 0;
        } else if (this.p.y < 0) {
            this.p.y = height;
        }
        
        if (this.p.x > width) {
            this.p.x = 0;
        } else if (this.p.x < 0) {
            this.p.x = width;
        }
    };
    this.drag = function() {
        this.v.mult(0.9);
        if (this.v.x > 0 && this.v.x < 0.1) {
            this.v.x = 0;
        } else if (this.v.x < 0 && this.v.x > -0.1) {
            this.v.x = 0;
        }
        
        if (this.v.y > 0 && this.v.y < 0.1) {
            this.v.y = 0;
        } else if (this.v.y < 0 && this.v.y > -0.1) {
            this.v.y = 0;
        }
    };
    this.update = function() {
        
        this.borderLoop();
        this.move();
        this.v.add(this.a);
        this.a.mult(0);
        this.v.limit(this.movementSpeed);
        this.drag();
        this.p.add(this.v);
    };
    
    this.run = function() {
        this.draw();
        this.update();
    };
};

var p1 = new player(); // makes instances of player and enemy
var e1 = new enemy();


var gameBg = function() {
    this.img0 = 0;
    this.animation = function() {
        
    };
    
    this.run = function() {
        if (this.img0 === 0) {
            background(143, 143, 143);
            
            //this.img0 = get(0, 0, width, height);
        } else {
            image(this.img0, 0, 0);
            this.animation();
        }
    };
};
// simple background function. Meant to allow for a screen save image and then add animation, but all we have so far is a grey background.


var checkHits = function() { //detects player hitting enemy
    for (var i = 0; i < p1.shots.length; i++) {
        var t = p1.shots[i];
        if (dist(t.p.x, t.p.y, e1.p.x, e1.p.y) < 20) {
            println("Hit!");
            t.dead = true;
        }
    }
};
var bg = new gameBg();
    bg.run();
    p1.run();
    e1.run();
    checkHits();
};



// thats about it so far.




















