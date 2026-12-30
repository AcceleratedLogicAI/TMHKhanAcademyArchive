var keys = [];
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};
var superR = function(x, y, w, h, r) {
    pushMatrix();
    translate(x, y);
    rotate(r);
    rect(0, 0, w, h);
    popMatrix();
};
var player = function() {
    this.p = new PVector(300, 320);
    this.v = new PVector();
    this.a = new PVector();
    this.aimLocation = new PVector(103, 20);
    this.r = 270;
    this.movementSpeed = 3;
    this.rotateSpeed = 3;
    this.aimForce = 60;
    
    this.move = function() {
        //println(keyCode);
        if (keys[RIGHT] || keys[68]) {
            this.r += this.rotateSpeed;
        } 
        if (keys[LEFT] || keys[65]) {
            this.r -= this.rotateSpeed;
        }
        if (keys[UP] || keys[87]) {
            this.a = new PVector(sin(90 - this.r), cos(90 -this.r));
        }
        if (keys[DOWN] || keys[83]) {
            this.a = new PVector(sin(270 - this.r), cos(270 -this.r));
        } 
        if (keys[81]) {
            this.a = new PVector(sin(180 - this.r), cos(180 -this.r));
        } 
        if (keys[69]) {
            this.a = new PVector(sin(-this.r), cos(-this.r));
        }
    };
    
    this.shots = [];
    this.shotSpeed = 5;
    this.shot = function(p, v, s) {
        this.p = p;
        this.v = v;
        this.v.mult(s);
        this.dead = false;
        this.bulletSystems = ["Dead Off Border Timer", "Pass Border Timer", "Bounce Border Timer"];
        this.bulletSystem = 2;
        this.timeArray = [20, 20, 30, 40, 50]; // countdown
        this.timeChosen = 3;
        this.timeArray[0] = this.timeArray[this.timeChosen];
        this.draw = function() {
            pushMatrix();
            translate(this.p.x, this.p.y);
            fill(255, 0, 0);
            ellipse(0, 0, 12, 12);
            popMatrix();
        };
        
        this.countDown = function() {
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
        };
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
        
        this.runSystems = function() {
            switch(this.bulletSystem) {
                case 0: this.system0(); break;
                case 1: this.system1(); break;
                case 2: this.system2(); break;
            }
        };
        } // systems
        this.update = function() {
            this.p.add(this.v);
            this.runSystems();
        };
        this.run = function() {
            this.draw();
            this.update();
        };
    };
    this.takeAShot = function() {
        this.shots.push(new this.shot(new PVector(this.p.x, this.p.y), 
        new PVector(sin(90 - this.r), cos(90 -this.r)), 
        this.shotSpeed));
    };
    this.firingTime = [0, 20];
    this.runShots = function() {
        if (this.firingTime[0] > 0) {
            this.firingTime[0]--;
        } else {
            if (keys[32]) {
                this.takeAShot();
                this.firingTime[0] = this.firingTime[1];
            }
        }
        for (var i = this.shots.length-1; i >= 0; i--) {
            this.shots[i].run();
            if (this.shots[i].dead === true) {
                this.shots.splice(i, 1);
            }
        }
    };
    
    
    this.draw = function() {
        noStroke();
        pushMatrix();
        translate(this.p.x, this.p.y);
        fill(255, 255, 255);
        ellipse(0, 0, 25, 25);
        pushMatrix();
        rotate(this.r);
        translate(this.aimForce, 0);
        noFill();
        stroke(41, 196, 217);
        ellipse(0, 0, 20, 20);
        stroke(25, 179, 43);
        for (var i = 0; i < 4; i++) {
            rotate(i * 90);
            rect(-1, -1, 1, 10);
        }
        popMatrix();
        popMatrix();
        this.runShots();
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

var enemy = function() {
    this.p = new PVector(100, 20);
    this.v = new PVector();
    this.a = new PVector();
    this.aimLocation = new PVector(103, 20);
    this.r = 90;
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

var p1 = new player();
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
var checkHits = function() {
    for (var i = 0; i < p1.shots.length; i++) {
        var t = p1.shots[i];
        if (dist(t.p.x, t.p.y, e1.p.x, e1.p.y) < 20) {
            //println("Hit!");
            t.dead = true;
        }
    }
};
var bg = new gameBg();

draw = function() {
    bg.run();
    p1.run();
    e1.run();
    checkHits();
};
























