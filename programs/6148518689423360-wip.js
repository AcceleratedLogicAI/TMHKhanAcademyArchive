



var scene = 3;
textAlign(CENTER, CENTER);
rectMode(CENTER);
var countDown = [300];
var invincibleCheat = false;
var plr = [30, 20, 30, 30];
var dir = [0, 0];
var speed = 3; // speed of player
var board = "OverWritten";
var playerPoints = 0;
var playerHealth = [3, 3];
var shield = [1, 500];
var gameOver = function() {};
var intersectRect = function(a, b){
    // returns rectangle intersect  [left, top, w, h]    
    var lft = (a[0] > b[0]) ? a[0] : b[0];
    var top = (a[1] > b[1]) ? a[1] : b[1];
    var rgt = ((a[0]+a[2]) < (b[0]+b[2])) ? a[0]+a[2] : b[0]+b[2];
    var btm = ((a[1]+a[3]) < (b[1]+b[3])) ? a[1]+a[3] : b[1]+b[3];
    if (lft<rgt && top<btm){
        return [lft, top, rgt-lft, btm-top];
    }
};
{ // superShapes
// superText("test", 200, 200, 50, 0, 0, -5);
// superA(200, 220, 20, 20, 0, 180, 0);
// superR(200, 200, 20, 20, 0);
// superE(200, 200, 20, 20, 0);
// superRT(200, 200, 20, 20, 0);
// superT(200, 200, 20, 20, 0);

var superText=function(message, textX, textY, textS, textR, pointX, pointY, showdot) {
    pushMatrix();
    translate(textX, textY);
    rotate(textR);
    textSize(textS);
    text(message, pointX, pointY);
    if (showdot && showdot === 1) {
        noStroke();
        fill(255, 0, 0);
        ellipse(pointX - pointX, pointY - pointY, 5, 5);
        noFill();
    }
    popMatrix();
};
var superRT = function(triX, triY, triW, triH, triR, pointX, pointY, showdot) {
    if (!pointX && !pointY) {
        pointX = 0;
        pointY = 0;
    }
    pushMatrix();
    translate(triX, triY);
    rotate(triR);
    triangle(pointX, pointY, 
    pointX, pointY - triH, 
    pointX + triW, pointY);
    
    if (showdot && showdot === 1) {
        fill(255, 0, 0);
        ellipse(pointX - pointX, pointY - pointY, 5, 5);
    }
    popMatrix();
};
var superT = function(triX, triY, triW, triH, triR, pointX, pointY, showdot) {
    if (!pointX && !pointY) {
        pointX = 0;
        pointY = 0;
    }
    pushMatrix();
    translate(triX, triY);
    rotate(triR);
    triangle(pointX, pointY - triH, pointX + triW / 2 , 
            pointY + triH / 2, pointX -(triW / 2), 
            pointY + triH / 2);
            
    if (showdot && showdot === 1) {
        fill(255, 0, 0);
        ellipse(pointX - pointX, pointY - pointY, 5, 5);
    }
    popMatrix();
};
var superE = function(cirX, cirY, cirW, cirH, cirRot, pointX, pointY, showdot) {
    if (!pointX && !pointY) {
        pointX = 0;
        pointY = 0;
    }
    pushMatrix(); 
    translate(cirX, cirY); 
    rotate(cirRot);
    ellipse(pointX, pointY, cirW, cirH);
    if (showdot && showdot === 1) {
        fill(255, 0, 0);
        ellipse(pointX - pointX, pointY - pointY, 5, 5);
        noFill();
    }
    popMatrix();
};
var superR = function(recX, recY, recW, recH, recRot, pointX, pointY, curve, showdot) {
    if (!pointX && !pointY) {
        pointX = 0;
        pointY = 0;
    }
    if (!curve) {
        curve = 0;
    }
    pushMatrix(); 
    translate(recX, recY); 
    rotate(recRot);
    rect(pointX, pointY, recW, recH, curve);
    if (showdot && showdot === 1) {
        fill(255, 0, 0);
        ellipse(pointX - pointX, pointY - pointY, 5, 5);
    }
    popMatrix();
    
};
var superA=function(arcX,arcY,arcW,arcH,arcA1,arcA2,arcRot,pointX,pointY,showdot) {
    if (!pointX && !pointY) {
        pointX = 0;
        pointY = 0;
    }
    pushMatrix(); 
    translate(arcX, arcY); 
    rotate(arcRot);
    arc(pointX, pointY, arcW, arcH, arcA1, arcA2);
    if (showdot && showdot === 1) {
        fill(255, 0, 0);
        ellipse(pointX - pointX, pointY - pointY, 5, 5);
    }
    popMatrix();
};
} // superShapes
{ // fireflies
var firefly = function(X, Y) {
    this.position = new PVector (X, Y);
    this.size = random(4, 6);
    this.velocity = new PVector (random(-1, 1), random(-1, 1));
    this.timer = random(0, 30);
    this.timerMax = random(30, 70);
    this.r = random(60, 80);
    this.g = random(50, 255);
    this.b = random(0, 0);
};
firefly.prototype.display = function() {
    for (var i = 0; i < 8; i++) {
        fill(this.r, this.g, this.b, 25);
        ellipse(this.position.x, this.position.y, this.size + i * 4, this.size + i * 4);
    }
    
    
    
    fill(this.r, this.g, this.b, 250);
    ellipse(this.position.x + this.velocity.x * 3, this.position.y + this.velocity.y * 3, this.size + -3, this.size + -3);
    
    fill(this.r, this.g, this.b);
    ellipse(this.position.x, this.position.y, this.size , this.size);
    
    
};
firefly.prototype.update = function() {
    if (this.timer > this.timerMax) {
        this.r = random(75, 100);
        this.g = random(100, 255);
        this.timer = 0;
    } else {
        this.timer+=random(0.01, 2);
    }
    
    if (this.timer> this.timerMax) {
        this.velocity.x = random(-0.5, 0.5);
        this.velocity.y = random(-0.5, 0.5);
    }
    
    if (this.position.x > width - 175) {
        this.velocity.x = -1;
    }
    if (this.position.x < 175) {
        this.velocity.x = 1;
    }
    this.position.x += this.velocity.x;
    
    if (this.position.y > height - 250) {
        this.velocity.y = -1;
    }
    if (this.position.y < 150) {
        this.velocity.y = 1;
    }
    this.position.y += this.velocity.y;
};
var fireFlies = [];
var firefliesBack = [];
for (var fireflyNumber = 0; fireflyNumber < 60; fireflyNumber++) {
    fireFlies.push(new firefly(random(50, width - 50), random(50, height - 50)));
    firefliesBack.push(new firefly(random(50, width - 50), random(50, height - 50)));
}

var drawFireflies = function() {
    for (var i = 0; i < fireFlies.length; i++) {
        fireFlies[i].display();
        fireFlies[i].update();
    }
};
} // fireflies
{ // close clouds
var cloud = function() {
    this.MMHeight = [25, 100]; // minMaxHeight
    this.MMVel = 0.2;
    this.MMWid = [40, 90];
    this.MMHei = [12, 20];
    
    
    this.position = new PVector(random(25, width - 25), 
    random(this.MMHeight[0], this.MMHeight[1])); // 25 50
    
    this.velocity = new PVector(random(-this.MMVel, this.MMVel), 0);
    
    this.xRand1 = floor(random(-29, -6));
    this.xRand2 = floor(random(6, 29));
    this.w = random(this.MMWid[0], this.MMWid[1]);
    this.h = random(this.MMHei[0], this.MMHei[0]);
    this.direction = floor(random(1, 3));
    this.thick = floor(random(50, 150));
};
cloud.prototype.display = function() {
    noStroke();
    fill(255, 255, 255, this.thick);
    ellipse(this.position.x, this.position.y, this.w, this.h);
    ellipse(this.position.x + this.xRand1, this.position.y + 7, this.w + 9, this.h - 3);
    ellipse(this.position.x + this.xRand2, this.position.y + 3, this.w - 24, this.h - 9);
};
cloud.prototype.update = function() {
    if (this.velocity.x < 0.09 && this.velocity.x > -0.09) {
        this.velocity.x = 0.1;
    }
    if (this.position.x < -105 || this.position.x > 705) {
        this.position.y = random(this.MMHeight[0], this.MMHeight[1]);
        this.velocity = new PVector(random(-this.MMVel, this.MMVel), 0);
        this.xRand1 = floor(random(-29, -6));
        this.xRand2 = floor(random(6, 29));
        this.w = random(this.MMWid[0], this.MMWid[1]);
        this.h = random(this.MMHei[0], this.MMHei[0]);
        this.direction = floor(random(1, 3));
        this.thick = floor(random(50, 150));
        
        if (this.direction === 1) {
            this.position.x = 700;
            this.velocity.x = -0.2;
        }
        if (this.direction === 2) {
            this.position.x = -100;
            this.velocity.x = 0.2;
        }
    }
    this.position.x += this.velocity.x;
};

var Allclouds = [];
for (var cloudNumber = 0; cloudNumber < floor(random( 7, 30)); cloudNumber++) {
    Allclouds.push(new cloud());
}
var drawClouds = function() {
    for (var j = 0; j < Allclouds.length; j++) {
        Allclouds[j].display();
        Allclouds[j].update();
    }
};

} // clouds
{ // stars
var starx = [];
var stary = [];
var starColor = [];
var starSize = [];
var flicker = [];
var rotated = [];
for (var starNumber = 0; starNumber < 610; starNumber++) {
    starx.push(random(5, width - 5));
    stary.push(random(5, height - 5));
    starColor.push(color(random(0, 255), random(0, 255), random(0, 255)));
    starSize.push(random(0.5, 2));
    flicker.push(floor(random(0, 100)));
    rotated.push(floor(random(0, 360)));
}
var drawStars = function() {
    noStroke();
    for (var i = 0; i < starx.length; i++) {
        if (rotated[i] > 360) {
            rotated[i] = 0;
        }
        rotated[i]+= 0.2;
        if (flicker[i] === 0) {
            starColor[i] = color(random(0, 255), random(0, 255), random(0, 255));
        }
        flicker[i] = floor(random(0, 100));
        fill(starColor[i]);
        pushMatrix();
        translate(starx[i], stary[i]);
        rotate(rotated[i]);
        ellipse(13, 6, starSize[i], starSize[i]);
        popMatrix();
    }
};
} // stars

{ // keyboard Interactions
var keyInput = [];
keyPressed = function(){keyInput[keyCode] = true;};
keyReleased = function(){keyInput[keyCode] = false;};
var keyCheck = function() {
    if (keyInput[RIGHT]) {
    
    } 
    if (keyInput[LEFT]) {
        
    } 
    if (keyInput[UP]) {
        
    } 
    if (keyInput[DOWN]) {
        
    } 
};
} // Keyboard Functions
keyCheck();
var fr = function(v0, v1) {
    if (!v1) {v1 = v0; v0 = 0;}
    return floor(random(v0, v1));
};
{
    var forEach = function(Array) {var l = Array.length;for (var i = 0; i < l; i++) {
        Array[i].run();
    }
};
} // forEach
var pointInRect = function(x, y, rx, ry, rw, rh) {
    return (x > rx && x < rx + rw && y > ry && y < ry + rh);
};
var takeDamage = function(amount) {
    if (!invincibleCheat) {
        if (shield[0] <= 0) {
            playerHealth[0] -= amount;
        }
        if (playerHealth[0] <= 0) {
            gameOver();
        }
    }
};

{
    var logo = function() {
        this.arr = [0, 255, 1, 0];
        this.smokes = [];
        
        this.addSmoke = function(x, y, size, lifeSpan, speed, offset, c1) {
            this.colors = [color(235, 81, 47)];
            this.colorChoice = 0;
            this.smokes.push([x, y, size, lifeSpan, speed, offset, this.colors[this.colorChoice], 0]);
        };
        this.smokeMachine = function() {
            // x, y, size, lifeSpan, speed, offset
            
            this.addSmoke(-14, -28, fr(1, 5), fr(40, 300), -0.4, 
            fr(400), 4);
        };
        
        this.drawSmoke = function() {
            if (frameCount % 5 === 0) {
                this.smokeMachine();
            }
            noStroke();
            for (var i = this.smokes.length-1; i >= 0; i--) {
                var t = this.smokes[i];
                fill(t[6]);
                ellipse(t[0], t[1], t[2], t[2]);
                t[1] += t[4];
                t[0] += sin(t[5] + frameCount * 1) * 0.13;
                t[3]--;
                if (t[3] <= 0) {
                    this.smokes.splice(i, 1);
                }
            }
        };
        this.draw = function() {
            fill(0, 0, 0, this.arr[0]);
            textSize(82);
            translate(width/2, -28 + height/2);
            fill(251, 255, 5);
            text("Team\nFirefly", 0, 0);
            
            this.drawSmoke();
            
            textSize(80);
            fill(242, 27, 59, 170);
            fill(255, 0, 0);
            text("Team\nFirefly", 0, 4);
            resetMatrix();
        };
        this.update = function() {
            if (this.arr[0] < this.arr[1]) {
                this.arr[0] += this.arr[2];
            }
        };
        this.run = function() {
            this.draw();
            this.update();
        };
    };
    var Logo = new logo();
    var scene0 = function() {
        background(4, 14, 69);
        drawStars();
        drawClouds();
        for (var i = 0; i < firefliesBack.length; i++) {
            firefliesBack[i].display();
            firefliesBack[i].update();
        }
        Logo.run();
        drawFireflies();
        
        if (Logo.arr[0] >= Logo.arr[1]) {
        if (Logo.arr[3] < 255) {
                fill(0, 0, 0, Logo.arr[3]);
                rect(width/2, height/2, width, height);
                Logo.arr[3] += 5;
            } else {
                scene = 1;
            }
        }
    };
    
    
var treat = function(p, t) {
    this.p = p;
    this.t = t;
    this.types = ["Digit"];
    this.typePoints = [100];
    this.growth = [0, 20, 1];
    this.points = false;
    this.dead = false;
    this.digit = 0;
    this.onContact = function() {};
    
    if (this.t === 0) {
        this.digit = board.numberValue || 0;
        this.onContact = function() {this.points = true;};
    }
    this.addPoints = function() {
        this.dead = true;
    };
    this.drawPoints = function() {
        fill(255, 255, 255, 270 - this.growth[0] / this.growth[1] * 255);
        textSize(15);
        text(this.typePoints[this.t], 0, 0 - this.growth[0]);
        
        for (var i = 0; i < 8; i++) {
            pushMatrix();
            translate(0, 0 - this.growth[0]);
            rotate(45 * i);
            rect(20 + this.growth[0], 0, 
            10 - this.growth[0] * 0.5, 2);
            popMatrix();
        }
        if (this.growth[0] < this.growth[1]) {
            this.growth[0] += this.growth[2];
        } else {
            this.addPoints();
        }
        
    };
    this.type0Draw = function() {
        fill(255, 255, 255);
        rect(0, 0, 30, 30);
        fill(255, 0, 0);
        textSize(15);
        text(this.digit, 0, 0);
    };
    this.type1Draw = function() {
        
    };
    
    this.draw = function() {
        pushMatrix();
        translate(p[0], p[1]);
        if (this.points === false) {
            if (this.t === 0) {this.type0Draw();}
            else if (this.t === 1) {this.type0Draw();}
        } else {
            this.drawPoints();
        }
        popMatrix();
    };
    this.update = function() {
        if (this.points === false) {
            
        if (intersectRect([this.p[0] - 30, this.p[1] - 30, 30, 30], 
        [plr[0] - 15, plr[1] - 15, 30, 30])) {
            this.onContact();
        }
        
        }
    };
    this.run = function() {
        this.draw ();
        this.update();
    };
};



var goodies = function() {
    this.basket = [];
    this.positions0 = [[100, 200], [160, 200], [440, 200], [500, 200], [480, 380], [130, 380], [190, 450], [430, 450], [530, 530], [80, 530], [300, 270]];
    this.digitValue = 0;
    this.addTreat = function(p, t) {
        var temp = new treat(p, t);
        temp.digit = this.digitValue;
        this.basket.push(temp);
        this.digitValue++;
    };
    for (var i = 0; i < this.positions0.length; i++) {
        this.addTreat([this.positions0[i][0], this.positions0[i][1]], 0);
    }
    
    this.run = function() {
        for (var i = this.basket.length-1; i >= 0; i--) {
            this.basket[i].run();
            if (this.basket[i].dead) {this.basket.splice(i,1);}
        }
    };
};
var treats = new goodies();

var goodieSpawningPoints0 = []; // digits
var goodieSpawningPoints1 = []; // powers?


var spawningPoints = [
        
        [569, 205, 0], [569, 389, 0], 
    [569, 104, 0], [569, 43, 0], [569, 505, 0], [569, 567, 0],
    
    
    [39, 567, 1], [89, 567, 1], 
    [258, 567, 1], [331, 567, 1], [515, 567, 1], [573, 567, 1],
    
    
    [39, 205, 2], [39, 389, 2], [39, 104, 2], [39, 43, 2], [39, 505, 2], [39, 567, 2],
    
    [39, 37, 3], [89, 37, 3], 
    [258, 37, 3], [331, 37, 3], [515, 37, 3], [573, 37, 3],
    
    
    ];
var previousSpawns = [15, 18];

var levelFunction = function() {
    this.levelColors = [color(43, 149, 230), 
    color(214, 43, 214)]; // level colors
    this.level = 0;
    this.walls = [];
    this.numberValue = 0;
    this.playerSpawn = [200, 200];
    
    {
    this.gunRecents = [];
    this.spawn0 = 50;
    this.gunSpawnTimer = [300, this.spawn0];
    this.guns = [];
    this.gun = function(position, direction, type) {
        this.p = position;
        this.directions = ["Left", "Up", "Right", "Down"];
        this.direction = direction;
        this.type = type;
        this.v0 = 10;
        this.velocity = [0, 0];
        this.bullets = [];
        this.bulletsToFire0 = [0, 5, 0, 10];
        this.bulletsToFire = this.bulletsToFire0;
        this.delayTime = 30;
        this.dead = false;
        this.bullet = function(position, type, velocity) {
            this.p = position;
            this.type = type;
            this.v0 = velocity;
            this.velocity = velocity;
            this.arr = [0, 0];
            this.dead = false;
            this.damage = 1;
            this.hitCheck = function() {
                return pointInRect(this.p[0], this.p[1], 
                plr[0], plr[1], plr[2], plr[3]);
            };
            this.draw0 = function() {
                fill(255, 0, 0);
                ellipse(0, 0, 5, 5);
                this.p[0] += this.velocity[0];
                this.p[1] += this.velocity[1];
                
                if (this.p[0] < 0 || this.p[0] > width || this.p[1] < 0 || this.p[1] > width) {this.dead = true;}
                
                
                
                
                
                if (this.hitCheck()) {
                    takeDamage(this.damage);
                    this.dead = true;
                }
            };
            this.bulletDraw = function() {};
            this.draw = function() {
                pushMatrix();
                translate(this.p[0], this.p[1]);
                this.bulletDraw();
                popMatrix();
            };
            
            this.run = function() {
                this.draw();
            };
            this.getType = function() {
                if (this.type === 0) {
                    this.bulletDraw = this.draw0;
                }
            };
            this.getType();
        };
        
        this.fire = function(position, type, velocity) {
            this.bullets.push(new this.bullet(position, type, velocity));
        };
        
        this.firingBullets = function() {
            if (this.delayTime > 0) {
                this.delayTime--;
            } else {
                
            if (this.bulletsToFire[0] < this.bulletsToFire[1]) {
                if (this.bulletsToFire[2] <= 0) {
    this.fire([this.p[0], this.p[1]], this.type, this.velocity);
                this.bulletsToFire[2] = this.bulletsToFire[3];
                this.bulletsToFire[0]++;
                } else {
                    this.bulletsToFire[2]--;
                }
                
            } else {
                if (this.bullets.length === 0) {
                    this.dead = true;
                }
            }
            }
        };
        this.bulletRunner = function() {
            for (var i = this.bullets.length-1; i >= 0; i--) {
                this.bullets[i].run();
                if (this.bullets[i].dead) {
                    this.bullets.splice(i, 1);
                }
            }
        };
        
        {
        this.dir00 = function() {
            // left
            fill(0, 255, 238);
            ellipse(0, 0, 4, 15);
            fill(156, 156, 156);
            rect(15, 0, 32, 4);
            rect(21, 0, 20, 9);
            
            
        };
        this.dir01 = function() {
            // up
            fill(0, 255, 238);
            ellipse(0, 0, 15, 4);
            fill(156, 156, 156);
            rect(0, 16, 4, 32);
            rect(0, 22, 9, 20);
            
            
        };
        this.dir02 = function() {
            // right
            fill(0, 255, 238);
            ellipse(0, 0, 4, 15);
            fill(156, 156, 156);
            rect(-15, 0, 32, 4);
            rect(-21, 0, 20, 9);
        };
        this.dir03 = function() {
            // down
            
            fill(0, 255, 238);
            ellipse(0, 0, 15, 4);
            fill(156, 156, 156);
            rect(0, -16, 4, 32);
            rect(0, -22, 9, 20);
            
            
        };
        }
        
        this.drawDir = function() {};
        
        this.draw = function() {
            this.bulletRunner();
            
            pushMatrix();
            translate(this.p[0], this.p[1]);
            
            this.drawDir();
            popMatrix();
        };
        this.run = function() {
            this.draw();
            this.firingBullets();
        };
        this.getType = function() {
            if (this.type === 0) {
                
                this.velocity = [-this.v0, 0];
                if (this.direction === 0) {
                    this.drawDir = this.dir00;
                } else if (this.direction === 1) {
                    this.drawDir = this.dir01;
                    this.velocity = [0, -this.v0];
                } else if (this.direction === 2) {
                    this.drawDir = this.dir02;
                    this.velocity = [this.v0, 0];
                } else if (this.direction === 3) {
                    this.drawDir = this.dir03;
                    this.velocity = [0, this.v0];
                }
                this.bulletsToFire = this.bulletsToFire0;
                
            }
            
        };
        this.getType();
        
        
    };
    this.makeGun = function(position, direction, type) {
        this.guns.push(new this.gun(position, direction, type));
    };
    this.notRecent = function(arr) {
        var chosen = null;
        for (var i = 0; i < arr.length; i++) {
            var found = false;
            for (var j = 0; j < previousSpawns.length; j++) {
                if (previousSpawns[j] === arr[i]) {
                    found = true;
                }
            }
            if (found === false) {
                var pickedAnswer = arr[i];
                previousSpawns.push(pickedAnswer);
                return pickedAnswer;
            }
        }
        
        var r = [];
        for (var i = 0; i < 10; i++) {
            r.push(floor(random(spawningPoints.length)));
        }
        return this.notRecent(r);
    };
    this.gunSpawner = function() {
        // timer countDown
        if (this.gunSpawnTimer[0] <= 0) {
        var r = [];
        for (var i = 0; i < 10; i++) {
            r.push(floor(random(spawningPoints.length)));
        }
        
        var temp = spawningPoints[this.notRecent(r)];
        var type = 0;
        this.makeGun([temp[0], temp[1]], temp[2], type);
        
        
        if (previousSpawns.length > 10) {
            previousSpawns.length = 10;
        }
        this.gunSpawnTimer[0] = this.spawn0;
        } else {
            this.gunSpawnTimer[0]--;
        }
        
        
    };
    this.gunRunner = function() {
        for (var i = this.guns.length-1; i >= 0; i--) {
            this.guns[i].run();
            if (this.guns[i].dead) {
                this.guns.splice(i, 1);
            }
        }
        this.gunSpawner();
    };
    } // guns
    
    this.setPlayer = function(x, y) {
        this.playerSpawn[0] = x;
        this.playerSpawn[1] = y;
        plr[0] = x;
        plr[1] = y;
        countDown[0] = 300;
        countDown[0] = 0; // remove this
        this.guns = [];
        this.gunSpawnTimer = [300, 50];
    };
    this.addWall = function(arr) {
        this.walls.push(arr);
    };
    this.startOfLevels = function() {
        this.numberValue = 0;
        
    };
    
    this.level0 = function() {
        {
        this.walls.push([0, -20, 110, 30]);
        this.walls.push([200, -20, 190, 30]);
        this.walls.push([490, -20, 110, 30]);
        this.walls.push([0, 591, 110, 30]);
        this.walls.push([200, 591, 190, 30]);
        this.walls.push([490, 591, 110, 30]);
        this.walls.push([-40, 10, 50, 115]);
        this.walls.push([-40, 200, 50, 195]);
        this.walls.push([-40, 490, 50, 115]);
        this.walls.push([590, 10, 50, 115]);
        this.walls.push([590, 200, 50, 195]);
        this.walls.push([590, 490, 50, 115]);
        } // outer walls
        
        {
        this.addWall([50, 75, 140, 20]); // L eyebrow
        this.addWall([410, 75, 140, 20]); // R eyebrow
        
        this.addWall([290, 110, 20, 130]); // nose
        
        this.addWall([80, 110, 100, 50]); // L eye
        this.addWall([420, 110, 100, 50]); // R eye
        
        this.addWall([110, 300, 390, 20]); // top of mouth
        
        for (var i = 0; i < 3; i++) {
            this.addWall([150 + i * 30, 325 + i * 25, 305 - i * 60, 20]);
            this.addWall([80 + i * 30, 410 + i * 30, 20, 20]);
            this.addWall([510 - i * 30, 410 + i * 30, 20, 20]);
        }
        } // face wall
        
        this.setPlayer(30, 20);
        this.spawningPoints = [[100, 200], ];
    };
        
    this.makeLevel = function() {
        this.walls = [];
        this.startOfLevels();
        
        switch(this.level) {
            case 0: this.level0(); break;
        }
    };
    this.makeLevel();
        
        
    this.drawWalls = function() {
        background(0, 0, 0);
        rectMode(CORNER);
        noStroke();
        fill(this.levelColors[this.level]);
        for (var w=this.walls.length; w--;){
            rect.apply(null, this.walls[w]);
        }
        rectMode(CENTER);
        treats.run();
    };
        
    this.draw = function() {
        this.drawWalls();
        this.gunRunner();
    };
        
    this.update = function() {
        this.sleep = "For the weak!";
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var board = new levelFunction();




var runShield = function() {
    if (shield[0] > 0) {
        shield[0]--;
        fill(255, 238, 0, 140);
        ellipse(15, 15, 50, 50);
    }
};

var drawPlayer = function(){
    pushMatrix();
    translate(plr[0], plr[1]);
    rectMode(CORNER);
    stroke(0);
    fill(128, 0, 192);
    rect(0, 0, plr[2], plr[3], 5);
    var t = playerHealth;
    var t2 = 30 / t[1];
    for (var i = 0; i < t[1]; i++) {
        fill(255, 255, 255);
        if (t[0] > i) {
            fill(161, 8, 153);
        }
        rect(0 + i * t2, 0, t2, 30, 2);
    }
    runShield();
    rectMode(CENTER);
    popMatrix();
};




// ****    GAME LOGIC



var plrMove = function(){
    // next move position
    var nxt = [plr[0]+dir[0], plr[1]+dir[1], plr[2], plr[3]];
    var usr = [dir[0], dir[1]];
    // test each wall
    for (var w=board.walls.length - 1; w >= 0;  w--){

        var wal = board.walls[w];
        var mov = intersectRect(nxt, wal);

        // if next move intersects wall (move plr to wall)
        if (mov){
            // left-right check
            if (mov[2] < mov[3]){
                // left side ?
                if (mov[0] === wal[0]){
                    plr[0] = wal[0] - plr[2];
                // else right    
                }else{
                    plr[0] = wal[0] + wal[2];
                }
                // stop L/R move
                usr[0] = 0;
            // up-down check
            }else if (mov[2] > mov[3]){
                // top side ? 
                if (mov[1] === wal[1]){
                    plr[1] = wal[1] - plr[3];
                // else bottom
                }else{
                    plr[1] = wal[1] + wal[3];
                }
                // stop U/D move
                usr[1] = 0;
            // exactly diagonal
            }else{
                // stop diagonal move
                if (mov[2]>speed || mov[3]>speed){
                    usr[0]=-usr[0];
                    usr[1]=-usr[1];
                }
                
            }
        }
    }
    // do move
    plr[0] += usr[0];
    plr[1] += usr[1];
    if (plr[0] < -plr[2]) {plr[0] = width;}
    else if (plr[0] > width + plr[2]) {plr[0] = -plr[2]/2;}
    
    if (plr[1] < -plr[3]) {plr[1] = height;}
    else if (plr[1] > height + plr[3]) {plr[1] = -plr[3]/2;}
    
};



var drawGame = function(){
    
    if (countDown[0] <= 0) {
        plrMove();
        board.draw();
        drawPlayer();
    } else {
        countDown[0]--;
        board.draw();
        drawPlayer();
        fill(0, 0, 0, 140);
        rect(width * 0.5, height * 0.5, width, height);
        fill(255, 0, 0);
        textSize(70);
        text(floor((countDown[0] + 100)/100), width/2, height/2);
    }
};

// ****    INPUT EVENTS

var keyPressed = function(){
    if (scene === 0) {
        
    } else if (scene === 1) {
        if (keyCode === ENTER || keyCode === RETURN) {
            scene = 2;
        }
    } else if (scene === 2) {
        if (keyCode === UP) {
            scene = 3;
        }
    } else if (scene === 3) {
        switch (keyCode){
        case UP : dir[1] = -speed; break;
        case DOWN : dir[1] = speed; break;
        case LEFT : dir[0] = -speed; break;
        case RIGHT : dir[0] = speed;
        }
    }
};
    
var keyReleased = function(){
    if (scene === 3) {
        switch (keyCode){
        case LEFT : 
        case RIGHT : dir[0] = 0; break;
        case UP : 
        case DOWN : dir[1] = 0; break;
        }
    }
};


// ****    ANIMATION
    var fadeIn = 255;
    var scene1 = function() {
        background(0, 225, 255);
        fill(255, 0, 0);
        textSize(80);
        text("Title", width/2, 50);
        if (fadeIn > 0) {
            fill(0, 0, 0, fadeIn);
            rect(width/2, height/2, width, height);
            fadeIn--;
        }
    };
    var scene2 = function() {
        background(4, 138, 38);
        // settings
        
    };
    var scene3 = function() {
        background(255, 0, 0);
        drawGame();
    };
    var scene4 = function() {
        background(255, 0, 0);
        // gameOverScene
    };
    
    var scene5 = function() {
        background(140, 83, 4);
        // shop
    };
    var scene6 = function() {
        
    };
    
    
    
    
    
    
    
    
    
} // all scenes
var gridOverLay = function() {
    noFill();
    
    for (var i = 0; i < 30; i++) {
        stroke(255, 255, 255);
        if (i % 5 === 0) {
            stroke(255, 251, 0);
        }
        for (var j = 0; j < 30; j++) {
            rect(5 + i * 20, 5 + j * 20, 20, 20);
        }
    }
};
draw = function() {
    if (scene === 0) {scene0();}
    if (scene === 1) {scene1();}
    if (scene === 2) {scene2();}
    if (scene === 3) {scene3();}
    if (scene === 4) {scene4();}
    if (scene === 5) {scene5();}
    if (scene === 6) {scene6();}
    //gridOverLay();
};



mouseClicked = function() {
    if (scene === 0) {
        scene = 1;
    } else if (scene === 1) {
        scene = 2;
    } else if (scene === 2) {
        scene = 3;
    }
};


var gameOver = function() {
    
    scene = 4;
};




























