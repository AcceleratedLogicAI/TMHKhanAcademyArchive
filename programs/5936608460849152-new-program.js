// Will You Compete? - Made for the Pyrazul finale program
// 1 player has the cursor and can spawn traps, that player tries to stop everyone else from reaching the goal
// Scoring:
// Killing a player grants 1 point
// Killing everyone grants 3 additional points
// Reaching the exit grants 2 points
// Reaching the exit solo grants 3 additional points

var keys = [];
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};

var press = false;
var click = false;
mousePressed = function() {
    press = true;
};
mouseClicked = function() {
    click = true;
};

var mouseIsOut = true;
mouseOut = function() {
    mouseIsOut = true;
};
mouseOver = function() {
    mouseIsOut = false;
};

var rectCollide = function(obj1, obj2) {
    return ((obj1.x + obj1.w > obj2.x) && (obj1.x < obj2.x + obj2.w) && (obj1.y + obj1.h > obj2.y) && (obj1.y < obj2.y + obj2.h));
};

var teamCols = [color(0, 0, 255), color(255, 0, 0), color(0, 200, 0), color(196, 0, 255)];
var turn = 0;
var controls = [
    [87, 83, 65, 68],
    [UP, DOWN, LEFT, RIGHT],
    [84, 71, 70, 72],
    [73, 75, 74, 76]
];
var players = [];
function Player(x, y, team) {
    this.x = x;
    this.y = y;
    this.xV = 0;
    this.yV = 0;
    this.w = 30;
    this.h = 60;
    this.team = team;
    this.col = teamCols[team];
    this.invulnerable = false;
    this.points = 0;
    this.jumpTime = 0;
    this.controls = {
        up: controls[team][0],
        down: controls[team][1],
        left: controls[team][2],
        right: controls[team][3]
    };
    this.draw = function() {
        fill(this.col);
        noStroke();
        rect(this.x, this.y, this.w, this.h);
    };
    this.updatePlatformer = function() {
        this.yV += 0.2;
        if (keys[this.controls.up] && this.jumpTime > 0) {
            this.yV = -5;
        }
        if (keys[this.controls.left] && this.xV > -5) {
            this.xV -= 5/3;
        }
        if (keys[this.controls.right] && this.xV < 5) {
            this.xV += 5/3;
        }
        if (this.xV > 0.5) {
            this.xV -= 0.5;
        } else if (this.xV < -0.5) {
            this.xV += 0.5;
        } else {
            this.xV = 0;
        }
        this.x += this.xV;
        this.y += this.yV;
        this.jumpTime --;
    };
    this.updateTD = function() {
        if (keys[this.controls.up] && this.yV > -5) {
            this.yV -= 5/3;
        }
        if (keys[this.controls.down] && this.yV < 5) {
            this.yV += 5/3;
        }
        if (keys[this.controls.left] && this.xV > -5) {
            this.xV -= 5/3;
        }
        if (keys[this.controls.right] && this.xV < 5) {
            this.xV += 5/3;
        }
        
        if (this.xV > 0.5) {
            this.xV -= 0.5;
        } else if (this.xV < -0.5) {
            this.xV += 0.5;
        } else {
            this.xV = 0;
        }
        
        if (this.yV > 0.5) {
            this.yV -= 0.5;
        } else if (this.yV < -0.5) {
            this.yV += 0.5;
        } else {
            this.yV = 0;
        }
        
        this.x += this.xV;
        this.y += this.yV;
    };
}
players.push(new Player(0, 0, 0));
players.push(new Player(45, 0, 1));
players.push(new Player(90, 0, 2));
players.push(new Player(135, 0, 3));

var blocks = [];
function Block(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.draw = function() {
        fill(0);
        rect(this.x, this.y, this.w, this.h);
    };
    this.updatePlatformer = function() {
        for (var i = 0; i < players.length; i ++) {
            var p = players[i];
            if (rectCollide(this, p)) {
                if (p.y - p.yV + p.h <= this.y) {
                    p.y = this.y - p.h;
                    p.yV = 0;
                    p.jumpTime = 7;
                } else if (p.x - p.xV + p.w <= this.x) {
                    p.x = this.x - p.w;
                    p.xV = 0;
                } else if (p.x - p.xV >= this.x + this.w) {
                    p.x = this.x + this.w;
                    p.xV = 0;
                } else if (p.y - p.yV >= this.y + this.h) {
                    p.y = this.y + this.h;
                    p.yV = 0;
                }
            }
        }
    };
    this.updateTD = function() {
        for (var i = 0; i < players.length; i ++) {
            var p = players[i];
            if (rectCollide(this, p)) {
                if (p.y - p.yV + p.h <= this.y) {
                    p.y = this.y - p.h;
                    p.yV = 0;
                } else if (p.x - p.xV + p.w <= this.x) {
                    p.x = this.x - p.w;
                    p.xV = 0;
                } else if (p.x - p.xV >= this.x + this.w) {
                    p.x = this.x + this.w;
                    p.xV = 0;
                } else if (p.y - p.yV >= this.y + this.h) {
                    p.y = this.y + this.h;
                    p.yV = 0;
                }
            }
        }
    };
}
blocks.push(new Block(0, 500, 500, 100));
blocks.push(new Block(200, 300, 200, 100));

var deaths = [];
function Death(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.draw = function() {
        fill(255, 0, 0);
        rect(this.x - this.w*0.3, this.y - this.h*0.3, this.w*1.6, this.h*1.6);
    };
    this.updatePlatformer = function() {
        for (var i = 0; i < players.length; i ++) {
            var p = players[i];
            if (rectCollide(this, p) && !p.invulnerable) {
                p.dead = true;
            }
        }
    };
    this.updateTD = this.updatePlatformer;
}

var tempDeaths = [];
var trapTimer = 0;
function tempDeath(x, y, w, h, time) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.time = time;
    this.maxTime = time;
    this.draw = function() {
        noFill();
        if ((this.maxTime - this.time)%(this.maxTime/7*2) < this.maxTime/7) {
            stroke(255, 0, 0, 100);
        } else {
            stroke(255, 0, 0);
        }
        rect(this.x - this.w*0.3, this.y - this.h*0.3, this.w*1.6, this.h*1.6);
        noStroke();
        this.time --;
    };
}
function wyc() {
    background(255);
    players[turn].invulnerable = true;
    players[turn].x = -1000;
    var playersDead = 0;
    for (var i = 0; i < players.length; i ++) {
        if (players[i].dead) {
            stroke(players[i].col);
            strokeCap(SQUARE);
            strokeWeight(5);
            line(players[i].x, players[i].y + 15, players[i].x + 30, players[i].y + 45);
            line(players[i].x, players[i].y + 45, players[i].x + 30, players[i].y + 15);
            noStroke();
            playersDead ++;
        } else {
            players[i].draw();
            players[i].updatePlatformer();
        }
    }
    for (var i = 0; i < blocks.length; i ++) {
        blocks[i].draw();
        blocks[i].updatePlatformer();
    }
    for (var i = 0; i < tempDeaths.length; i ++) {
        tempDeaths[i].draw();
        if (tempDeaths[i].time <= 0) {
            deaths.push(new Death(tempDeaths[i].x, tempDeaths[i].y, tempDeaths[i].w, tempDeaths[i].h));
            deaths[deaths.length - 1].time = 45;
            tempDeaths.splice(i, 1);
            i --;
        }
    }
    for (var i = 0; i < deaths.length; i ++) {
        deaths[i].draw();
        deaths[i].updatePlatformer();
        deaths[i].time --;
        if (deaths[i].time <= 0) {
            deaths.splice(i, 1);
            i --;
        }
    }
    
    if (playersDead === players.length - 1) {
        deaths = [];
        for (var i = 0; i < players.length; i ++) {
            players[i].dead = false;
            players[i].x = i*45;
            players[i].y = 0;
            players[i].xV = 0;
            players[i].yV = 0;
            players[i].invulnerable = false;
        }
        turn ++;
        turn %= players.length;
        
    }
    
    cursor("none");
    if (!mouseIsOut) {
        fill(players[turn].col, 100 + trapTimer*7.75);
        triangle(mouseX, mouseY, mouseX, mouseY + 50, mouseX + 25, mouseY + 40);
    }
    if (mouseIsPressed && trapTimer >= 20) {
        tempDeaths.push(new tempDeath(mouseX - 5, mouseY - 5, 10, 10, 60));
        trapTimer = 0;
    }
    trapTimer ++;
}

draw = function() {
    wyc();
    
    press = false;
    click = false;
};