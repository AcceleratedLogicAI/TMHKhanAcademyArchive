/**

██████████████████████████████████████
█─▄▄▄─█─▄▄─█▄─▀█▀─▄█▄─▄─▀██▀▄─██─▄─▄─█
█─███▀█─██─██─█▄█─███─▄─▀██─▀─████─███
▀▄▄▄▄▄▀▄▄▄▄▀▄▄▄▀▄▄▄▀▄▄▄▄▀▀▄▄▀▄▄▀▀▄▄▄▀▀

By TDJ

For Khantober 2022 Week 2.

@Subscribe: https://www.khanacademy.org/computer-programming/tdjs-homepage/4838951661649920

Leaderboard:
 110 - roberts.honor
**/

size(600, 600, P2D);

// {
var scene = "logo";

rectMode(CENTER);
textFont(createFont('Calibri Bold'));
textAlign(CENTER, CENTER);

noStroke();

var base = {
    x: 25,
    y: 430,
    w: 50,
    h: 70,
};
var p;// player
var enemies = [];// enemies

var resetGame;

var clicked;
mousePressed = function() {
    clicked = true;
};

var keys = {};
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};

function collide(a, b) {
    return a.x - a.w / 2 < b.x + b.w / 2 &&
        a.x + a.w / 2 > b.x - b.h / 2 &&
        a.y - a.h / 2 < b.y + b.h / 2 &&
        a.y + a.h / 2 > b.y - b.h / 2;
}

var count = 0;// killed enemies count
// } setup

// {
var mainBackdrop = (function() {
    for (var i = 0; i < 61; i++) {
        for (var j = 0; j < 61; j++) {
            fill(17, 120 + random(-10, 10), 63);
            rect(i * 10, j * 10, 10, 10);
        }
    }
    
    return get();
}) ();

var backdrop = (function() {
    background(0, 0);
    
    var c1 = color(17, 128, 67);
    var c2 = color(0, 0, 0);
    
    for (var i = 0; i < height; i++) {
        fill(lerpColor(c2, c1, i/800));
        rect(300, i, 600, 1);
    }
    
    fill(4, 36, 8);
    rect(300, 525, 600, 150);
    
    return get();
}) ();

var Base = (function() {
    background(0, 0);
    
    pushMatrix();
    translate(base.w/2, base.h/2);
    
    for (var i = 0; i < 20; i++) {
        fill(179 - (i * 7), 164 - (i * 7), 30);
        rect(5 - (i * 4), base.h/4 - (i * 10), base.w + 10, base.h/2);
    }
    
    popMatrix();
    
    return get();
}) ();

var menuImg = (function() {
    background(0, 0);
    
    pushMatrix();
    translate(0, 0);
    scale(1.2);
    
    // player
    pushMatrix();
    translate(250, 240);
    
    for (var i = 0; i < 25; i++) {
        fill(25, 43, 120, 50 - (i * 2));
        rect(-i, 0 + i, 30 - i, 50 - (i * 2));
    }
    
    fill(25, 43, 120);
    rect(0, 0, 30, 50);
    fill(14, 28, 84);
    rect(-7, 0, 5, 10, 5);
    rect(7, 0, 5, 10, 5);
    fill(14, 28, 84);
    rect(20, 0, 10, 4);
    
    for (var i = 0; i < 3; i++) {
        rect(30 + (i * 30), 0, 2, 2);
    }
    popMatrix();
    
    // enemy
    pushMatrix();
    translate(400, 240);
    
    for (var i = 0; i < 25; i++) {
        fill(150, 33, 33, 50 - (i * 2));
        rect(i, 0 + i, 30 - i, 50 - (i * 2));
    }
    
    fill(150, 33, 33);
    rect(0, 0, 30, 50);
    fill(110, 23, 23);
    rect(-7, 0, 5, 10, 5);
    rect(7, 0, 5, 10, 5);
    
    for (var i = 0; i < 30; i++) {
        
    }
    
    popMatrix();
    
    popMatrix();
    
    return get();
}) ();
// } images

// {
function Player(x, y) {
    this.x = x;
    this.y = y;
    this.w = 30;
    this.h = 50;
    
    this.health = 100;
    
    this.xVel = 0;
    this.yVel = 0;
    
    this.direction = 1;
    
    this.particles = [];
    this.bullets= [];
    this.canFire = true;
}
Player.prototype = {
    display: function() {
        // drawing particles
        for (var i = 0; i < this.particles.length; i++) {
            var part = this.particles[i];
            
            pushMatrix();
            translate(part.x, part.y);
            rotate(part.r);
            fill(9, 20, 161, part.o);
            rect(0, 0, part.w, part.w);
            popMatrix();
            
            part.x += part.xv;
            part.y += part.yv;
            part.r += 2;
            part.o += -1;
        }
        
        // player
        fill(25, 43, 120);
        rect(this.x, this.y, this.w, this.h);
        // eyes
        fill(14, 28, 84);
        rect(this.x - 7 + (this.direction * 2), this.y, 5, 10, 5);
        rect(this.x + 7 + (this.direction * 2), this.y, 5, 10, 5);
        // gun
        fill(14, 28, 84);
        rect(this.x + ((this.w/2 + 5) * this.direction), this.y, 10, 4);
    },
    
    update: function() {
        // constraining player
        this.x = constrain(this.x, this.w/2, 600 - this.w/2);
        this.y = constrain(this.y, this.h/2, 450);
        
        // pushing particles
        if (frameCount % 1 === 0) {
            this.particles.push({
                x: this.x,
                y: this.y,
                w: random(1, 10),
                r: random(0, 360),
                o: random(20, 200),
                xv: random(-0.5, 0.5),
                yv: random(-0.5, 0.5),
            });
        }
        
        // removing particles
        for (var i = this.particles.length - 1; i >= 0; i--) {
            var part = this.particles[i];
            
            if (part.o <= 0) {
                this.particles.splice(i, 1);
            }
        }
        
        // bullets
        if ((keys[32] || clicked) && this.canFire) {
            this.bullets.push({
                x: this.x,
                y: this.y,
                w: 2,
                h: 2,
                xv: this.direction * 3,
            });
        } else {
            this.canFire = true;
        }
        
        if (keys[32]) {
            this.canFire = false;
        }
        
        // key movement
        if (keys[LEFT] || keys[65]) {
            this.xVel = -3;
            this.direction = -1;
        } else if (keys[RIGHT] || keys[68]) {
            this.xVel = 3;
            this.direction = 1;
        } else {
            this.xVel = 0;
        }
        
        if (keys[UP] || keys[87]) {
            this.yVel = -5;
        }
        
        // moving player
        this.x += this.xVel;
        this.y += this.yVel;
        this.yVel += 0.25;
        
        // don't fall too far!!
        if (this.y >= 450) {
            this.yVel = -0.25;
        }
    },
};

p = new Player(100, 300);
// } player

// {
function Enemy(x, y, type) {
    this.x = x;
    this.y = y;
    this.w = 30;
    this.h = 50;
    
    this.health = 100;
    
    this.xVel = 0;
    this.yVel = 0;
    
    this.particles = [];
}
Enemy.prototype = {
    display: function() {
        // drawing particles
        for (var i = 0; i < this.particles.length; i++) {
            var part = this.particles[i];
            
            pushMatrix();
            translate(part.x, part.y);
            rotate(part.r);
            fill(150, 33, 33, part.o);
            rect(0, 0, part.w, part.w);
            popMatrix();
            
            part.x += part.xv;
            part.y += part.yv;
            part.r += 2;
            part.o += -2;
        }
        
        // enemy
        fill(150, 33, 33);
        rect(this.x, this.y, this.w, this.h);
        // eyes
        fill(110, 23, 23);
        rect(this.x - 7 + (this.xVel * 2), this.y, 5, 10, 5);
        rect(this.x + 7 + (this.xVel * 2), this.y, 5, 10, 5);
    },
    
    update: function() {
        // constraining enemy
        this.y = constrain(this.y, this.h/2, 500 - this.h/2);
        
        // pushing particles
        if (frameCount % 2 === 0) {
            this.particles.push({
                x: this.x,
                y: this.y,
                w: random(1, 10),
                r: random(0, 360),
                o: random(20, 200),
                xv: random(-0.5, 0.5),
                yv: random(-0.5, 0.5),
            });
        }
        
        // removing particles
        for (var i = this.particles.length - 1; i >= 0; i--) {
            var part = this.particles[i];
            
            if (part.o <= 0) {
                this.particles.splice(i, 1);
            }
        }
        
        // updating movement
        if (this.x < base.x) {
            this.xVel = 3;
        } else if (this.x > base.x) {
            this.xVel = -3;
        }
        
        // moving enemy
        this.x += this.xVel;
        this.y += this.yVel;
        
        // types' behaviour
        if (this.x < base.x + (base.w * 2) && this.y < base.y) {
            this.yVel += 0.2;
        }
        
        // collision with bullets
        for (var i = p.bullets.length - 1; i >= 0; i--) {
            var b = p.bullets[i];
            
            if (collide(this, b)) {
                if (this.type === "fly") {
                    this.health -= 100;
                } else {
                    this.health -= 50;
                }
                
                p.bullets.splice(i, 1);
            }
        }
    },
};
// } enemies

// {
var tran = {
    timer: 0,
    run: false,
    o: 0,
};

var next = "menu";// scene after transition

function transition() {
    noStroke();
    fill(0, tran.o);
    rect(300, 300, 600, 600);
    
    if (tran.run) {
        tran.o = lerp(tran.o, 255, 0.1);
        tran.time++;
    } else {
        tran.o = lerp(tran.o, 0, 0.1);
        tran.time = 0;
    }
    
    if (tran.time >= 60) {
        scene = next;
        tran.run = false;
    }
}
// } transition

// {
function Button(config) {
    this.border = 6;
    
    this.x = config.x - this.border/2;
    this.y = config.y;
    this.w = config.w;
    this.h = config.h;
    this.txt = config.txt;
    
    this.clr = color(255);
    
    this.inside = 0;
    
    this.scene = config.scene;
}
Button.prototype = {
    display: function() {
        if (mouseX > this.x &&
            mouseX < this.x + this.w &&
            mouseY > this.y &&
            mouseY < this.y + this.h) {
            this.inside = lerp(this.inside, this.w, 0.05);
            
            if (this.scene !== "sub") {
                if (clicked && tran.run === false) {
                    next = this.scene;
                    tran.run = true;
                    
                    if (this.txt === "Retry?" || this.txt === "Play") {
                        resetGame();
                    }
                }
            } else {
                if (clicked) {
                    println("Sub here: https://www.khanacademy.org/computer-programming/tdjs-homepage/4838951661649920");
                }
            }
        } else {
            this.inside = lerp(this.inside, -10, 0.05);
        }
        
        // inside
        noStroke();
        fill(0, 20);
        quad(this.x, this.y, this.x + this.inside + 10, this.y, this.x + this.inside, this.y + this.h, this.x, this.y + this.h);
        
        // border
        noFill();
        strokeWeight(this.border);
        stroke(this.clr);
        quad(this.x, this.y, this.x + this.w + 10, this.y, this.x + this.w, this.y + this.h, this.x, this.y + this.h);
        
        fill(this.clr);
        textSize(30);
        text(this.txt, this.x + this.w/2, this.y + this.h/2);
    }
};

var playBtn = new Button({
    x: 0,
    y: 350,
    w: 300,
    h: 50,
    txt: "Play",
    scene: "game",
});
var howBtn = new Button({
    x: 0,
    y: 420,
    w: 300,
    h: 50,
    txt: "How",
    scene: "how",
});
var subBtn = new Button({
    x: 0,
    y: 490,
    w: 300,
    h: 50,
    txt: "Subscribe",
    scene: "sub",
});
var backBtn = new Button({
    x: 0,
    y: 500,
    w: 300,
    h: 50,
    txt: "Back",
    scene: "menu",
});
var retryBtn = new Button({
    x: 0,
    y: 430,
    w: 300,
    h: 50,
    txt: "Retry?",
    scene: "game",
});
// } buttons

// {
function resetGame() {
    p.x = 100;
    p.direction = 1;
    p.health = 100;
    p.particles.length = 0;
    p.bullets.length = 0;
    
    enemies.length = 0;
    
    count = 0;
}
// } resetting game

// {
function Logo() {
    this.x = -600;
}
Logo.prototype = {
    run: function() {
        background(0);
        
        for (var i = 0; i < 31; i++) {
            for (var j = 0; j < 31; j++) {
                fill(sin(frameCount + (i * j) * 10) * 20 + 125, 0, 0);
                rect(i * 20, j * 20, 20, 20);
            }
        }
        
        fill(255);
        textSize(100);
        text("TDJ", this.x, 300);
        
        this.x = lerp(this.x, 300, 0.05);
        
        if (frameCount >= 300) {
            next = "menu";
            tran.run = true;
        }
    },
};

var l = new Logo();
// } logo

// {
var scenes = {
    logo: function() {
        l.run();
    },
    
    menu: function() {
        textSize(100);
        fill(15, 74, 11);
        text("COMBAT", 305, 105);
        fill(255);
        text("COMBAT", 300, 100);
        
        image(menuImg, -90, -40);
        
        playBtn.display();
        howBtn.display();
        subBtn.display();
    },
    
    game: function() {
        image(backdrop, 0, 0);
        
        // base
        fill(255);
        image(Base, base.x - base.w/2, base.y - base.h/2);
        
        // bullets
        for (var i = 0; i < p.bullets.length; i++) {
            var b = p.bullets[i];
            
            fill(99, 99, 99);
            rect(b.x, b.y, b.w, b.h);
            
            b.x += b.xv;
        }
        // removing bullets
        for (var i = p.bullets.length - 1; i >= 0; i--) {
            var b = p.bullets[i];
            
            if (b.x < 0 || b.x > width) {
                p.bullets.splice(i, 1);
            }
        }
        
        // pushing enemies
        if (frameCount % 60 === 0) {
            enemies.push(new Enemy(600 + random(50, 200), 450, "normal"));
        }
        if (frameCount % 180 === 0) {
            enemies.push(new Enemy(600 + random(50, 200), random(0, 400), "fly"));
        }
        
        // drawing enemies
        for (var i = 0; i < enemies.length; i++) {
            var e = enemies[i];
            
            e.display();
            e.update();
        }
        // removing enemies
        for (var i = enemies.length - 1; i >= 0; i--) {
            var e = enemies[i];
            
            // if enemy is killed
            if (e.health <= 0) {
                enemies.splice(i, 1);
                count++;
            }
            
            // collide with base
            if (collide(e, base)) {
                enemies.splice(i, 1);
                p.health -= 20;
            }
        }
        
        // player
        p.display();
        p.update();
        
        // stats
        fill(255);
        textSize(20);
        text("Killed: " + count + "    Lives: " + p.health/20, 80, 15);
        
        // lose
        if (p.health <= 0) {
            scene = "retry";
        }
    },
    
    how: function() {
        textSize(70);
        fill(15, 74, 11);
        text("How", 305, 105);
        fill(255);
        text("How", 300, 100);
        
        textSize(30);
        text("Use WASD or the arrow keys to move.\nClick or spacebar to shoot.\nStop the enemies from reaching the\nstaircase of gold.", 300, 300);
        
        backBtn.display();
    },
    
    retry: function() {
        textSize(70);
        fill(15, 74, 11);
        text("You were defeated!", 305, 105);
        fill(255);
        text("You were defeated!", 300, 100);
        
        textSize(30);
        text("You killed " + count + " enemies.", 300, 300);
        
        retryBtn.display();
        backBtn.display();
    },
};
// } scenes

function draw() {
    image(mainBackdrop, 0, 0);
    scenes[scene]();
    
    // scene transition
    transition();
    
    clicked = false;
    
    // frame rate
    fill(255);
    textSize(15);
    text(round(this.__frameRate), 10, 590);
}
