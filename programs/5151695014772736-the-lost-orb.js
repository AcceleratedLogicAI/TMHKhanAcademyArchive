/**
                    Ⲧⲏⲉ 𝓛ⲟ𝛓ⲧ Ⲟꞅⲃ
                    
                       by TDJ
                       
    @Subscribe: https://www.khanacademy.org/computer-programming/tdjs-homepage/4838951661649920
     
    @Judges' information {
                            Contest: Magic
                            
                 I have completed 100% of Khan Academy's 
                'Intro to JS' and have been programming 
                            for 22 months.
                            
                  I would prefer to be placed in the
                              [Beginner]
                               bracket
                               
            TODO:
            ✓ - Fill out statements above
            ✓ - Save your entry as a spin-off of this program
            ✓ - Have fun!
            
    }
**/

// preventing the 100x100 glitch
size(600, 600, P2D);

// {
// current scene
var scene = "menu";

var level = "first";// current level

var p; // player
var o; // orb
var bullets = []; // player bullets array
var enemies = []; // enemies array
var rocks = []; // rocks array
var trees = []; // trees array
var lotuses = []; // lotuses array

var particles = []; // particles array

// camera
var cam = {
    x: 0,
    y: 0,
};

// size of each level
var levels = {
    first: {
        w: 3000,
        h: 200,
    },
    second: {
        w: 500,
        h: 500,
    },
    plain: {
        w: 1800,
        h: 1200,
    },
    valley: {
        w: 1200,
        h: 600,
    },
    forest: {
        w: 800,
        h: 800,
    },
    field: {
        w: 800,
        h: 400,
    },
    narrow: {
        w: 3000,
        h: 300,
    },
    final: {
        w: 3000,
        h: 1000,
    },
};

// size of game area
var arena = {
    w: levels[level].w,
    h: levels[level].h,
};

noStroke(); // removes border on shapes

rectMode(CENTER); // draw rectangles from center
textAlign(CENTER, CENTER); // draw text from center
textFont(createFont('Calibri Bold')); // font

// circle to circle collision
function circCirc(a, b) {
    return dist(a.x, a.y, b.x, b.y) <= (a.d + b.d) / 2;
}

// } globals

// {
var keys = [];

keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};

var clicked;
mousePressed = function() {
    clicked = true;
};

// } keys & clicking

// {
var next = ""; // which scene to change to after transition
var tran = {
    o: 0,
    time: 0,
    run: false,
};

// } scene transition setup

// {
var fade = 255;
var instructions = {
    first: "Begin the journey...",
    second: "Danger lurks ahead...",
    plain: "Get to the other side",
    valley: "Dodge the rocks",
    forest: "Find the orb...",
    field: "You will need all your magic...",
    final: "Run",
};

// } instructions

// {
function Button(config) {
    this.x = config.x;
    this.y = config.y;
    this.w = config.w;
    this.h = config.h;
    this.txt = config.txt;
    this.scene = config.scene;
    
    this.inW = 0;
    this.max = this.w;
}
Button.prototype = {
    display: function() {
        if (mouseX > this.x - this.w/2 &&
            mouseX < this.x + this.w/2 &&
            mouseY > this.y - this.h/2 &&
            mouseY < this.y + this.h/2) {
            this.inW = lerp(this.inW, this.max, 0.1);
            
            if (clicked && tran.run === false) {
                tran.run = true;// run the transition
                next = this.scene;// scene after the transition
            }
        } else {
            this.inW = lerp(this.inW, 0, 0.1);
        }
        
        rectMode(LEFT);
        
        // inside rect
        noStroke();
        fill(255, 50);
        rect(this.x - this.w/2, this.y - this.h/2, this.inW, this.h);
        // border rect
        stroke(255);
        strokeWeight(8);
        noFill();
        rect(this.x - this.w/2, this.y - this.h/2, this.w, this.h);
        
        // text
        fill(255);
        textSize(this.h/2);
        text(this.txt, this.x, this.y);
        
        rectMode(CENTER);
    },
};

var playBtn = (new Button({
    x: 300,
    y: 360,
    w: 300,
    h: 70,
    txt: "Play",
    scene: "intro",
}));
var howBtn = (new Button({
    x: 300,
    y: 450,
    w: 300,
    h: 70,
    txt: "How",
    scene: "how",
}));
var aboutBtn = (new Button({
    x: 300,
    y: 540,
    w: 300,
    h: 70,
    txt: "About",
    scene: "about",
}));
var backBtn = (new Button({
    x: 300,
    y: 550,
    w: 300,
    h: 70,
    txt: "Back",
    scene: "menu",
}));
var retryBtn = (new Button({
    x: 300,
    y: 550,
    w: 300,
    h: 70,
    txt: "Retry?",
    scene: "game",
}));

// } buttons

// {
var pixel = (function() {
    background(0, 0);
    
    for (var i = 0; i < width/10 + 1; i++) {
        for (var j = 0; j < height/10 + 1; j++) {
            fill(0, random(0, 20));
            rect(i * 10, j * 10, 10, 10);
        }
    }
    
    return get();
}) ();

var orb = (function() {
    // shape to mask
    background(0, 0, 0);
    fill(255);
    ellipse(20, 20, 20, 20);
    var shape = get();
    
    // texture
    background(0, 0, 0, 0);
    
    randomSeed(99);
    
    for (var i = 0; i < 15; i++) {
        fill(random(0, 30), random(0, 50), random(200, 255), random(50, 150));
        ellipse(random(10, 30), random(10, 30), 5, 5);
    }
    var texture = get();
    
    // masking it
    if (texture) {
        texture.mask(shape);
    }
    
    background(0, 0, 0, 0);
    // glow
    for (var i = 0; i < 20; i++) {
        fill(13, 4, 191, 50 - i * 3);
        ellipse(20, 20, i + 20, i + 20);
    }
    
    image(texture, 0, 0);
    
    return get();
}) ();

var Wizard = (function() {
    background(0, 0);
    
    // cape
    fill(19, 13, 130);
    beginShape();
        vertex(300, 275);
        bezierVertex(465, 265, 450, 500, 450, 600);
        vertex(162, 600);
        bezierVertex(150, 600, 135, 265, 300, 275);
    endShape();
    
    // face
    fill(245, 188, 108);
    ellipse(300, 200, 200, 200);
    
    // eyes
    fill(43, 43, 43);
    ellipse(250, 180, 20, 20);
    ellipse(350, 180, 20, 20);
    
    // nose
    fill(235, 174, 89);
    ellipse(300, 195, 20, 30);
    
    // mouth
    fill(252, 151, 252);
    bezier(260, 250, 280, 270, 320, 270, 340, 250);
    
    // hat
    fill(19, 13, 130);
    beginShape();
        vertex(300, 140);
        bezierVertex(300, 140, 406, 162, 400, 149);
        bezierVertex(400, 104, 350, 70, 300, -50);
        bezierVertex(300, -50, 250, 70, 200, 140);
        bezierVertex(200, 172, 260, 145, 300, 140);
    endShape();
    
    return get();
}) ();

var lotus = (function() {
    background(0, 0, 0, 0);
    
    // glow
    for (var i = 0; i < 10; i++) {
        fill(255, 148, 255, 50 - i * 5);
        ellipse(20, 20, 2 * i + 10, 2 * i + 10);
    }
    
    fill(255, 150, 255);
    ellipse(20, 20, 10, 10);
    
    return get();
}) ();

var Dagger = (function() {
    background(0, 0, 0, 0);
    
    pushMatrix();
    translate(20, 50);
    
    // blade
    stroke(161, 161, 161);
    fill(201, 201, 201);
    triangle(-2, 0, 2, 0, 0, -30);
    line(0, 0, 0, -30);
    
    // crosspiece & pommel
    noStroke();
    fill(92, 62, 30);
    rect(0, 2, 10, 2, 2);
    rect(0, 5, 2, 6, 2);
    
    popMatrix();
    
    return get();
}) ();

var Bursts = (function() {
    background(0, 0);
    
    // circles
    fill(255);
    ellipse(2, 2, 2, 2);
    ellipse(10, 5, 2, 2);
    ellipse(9, 0, 3, 3);
    ellipse(14, 2, 2, 2);
    ellipse(15, 10, 3, 3);
    
    return get();
}) ();

var Blast = (function() {
    background(0, 0);
    
    for (var i = 0; i < 20; i++) {
        // glow
        fill(255, 255 - (i * 12.75));
        ellipse(10, 10, i, i);
        
        // points
        pushMatrix();
        translate(10, 10);
        rotate(i * 36);
        rect(0, 0, 20, 1);
        popMatrix();
    }
    
    return get();
}) ();

function tree(x, y, w, h) {
    fill(12, 64, 9);
    triangle(x - w/2, y, x, y - h, x + w/2, y);
}

var backdrop = (function() {
    background(42, 175, 232);
    
    randomSeed(0);
    
    // trees
    for (var i = 0; i < 25; i++) {
        tree(i * random(20, 60) + 10, 300 + random(20, 50), random(50, 70), random(100, 200));
    }
    
    // ground
    fill(89, 181, 72);
    ellipse(300, 490, 2000, 400);
    
    fill(0, 50);
    rect(300, 300, 600, 600);
    
    return get();
}) ();

// } images

// {
var fadeText = 0;// fade the text
var message = 0;// current message

// wizard's messages
var talks = ["Hello there!", "I need your help.", "I need you to bring back the magical orb\nfrom the forest.", "Beware! There are many dangers along the\nway!", "Here, I will give you 100 units of magic. That's\nas much as a little fellow like you can handle.", "If your magic runs out, you can use your dagger, \nor find a pink flower to give you a boost.", "Good luck!"];

// } wizard talk

// {
function Player(x, y) {
    this.x = x; // player x position
    this.y = y; // player x position
    this.d = 30; // player diameter
    
    this.health = 100; // player health
    
    this.r = 0; // player angle
    
    this.weapon = "dagger"; // current weapon
    this.attack = false;
    this.swipe = 0; // rotate dagger
    
    this.xVel = 0; // player x velocity
    this.yVel = 0; // player y velocity
    
    this.orb = false; // player has orb?
    
    this.blast_cool_down = 300; // cooldown for blasts
    this.blast = 60;// blasts timer
    this.explosion = 0;// diameter of explosion
    
    this.magic = 100; // amount of magic left
    
    this.particles = [];// array of particles
}
Player.prototype = {
    display: function() {
        // displaying/updating particles
        for (var i = 0; i < this.particles.length; i++) {
            var part = this.particles[i];
            
            pushMatrix();
            translate(part.x, part.y);
            rotate(part.r);
            fill(255, 210, 127, part.o);
            rect(0, 0, part.w, part.w);
            popMatrix();
            
            part.x += part.xv;
            part.y += part.yv;
            part.o -= 5;
            part.r += 2;
        }
        // removing particles
        for (var i = 0; i < this.particles.length; i++) {
            if (this.particles[i].o <= 0) {
                this.particles.splice(i, 1);
            }
        }
        
        pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        
        // body
        fill(255, 210, 127);
        ellipse(0, 0, this.d, this.d);
        
        // hands
        ellipse(15, -13, 8, 8);
        ellipse(15, 13, 8, 8);
        
        // eyes
        fill(0);
        ellipse(7, 5, 5, 5);
        ellipse(7, -5, 5, 5);
        
        // dagger
        if (this.weapon === "dagger") {
            pushMatrix();
            translate(15, 13);
            rotate(this.swipe + 70);
            fill(255, 0, 0);
            ellipse(0, 0, 1, 1);
            image(Dagger, -20, -57);
            popMatrix();
        }
        
        // explosion
        fill(255, 50);
        ellipse(0, 0, this.explosion, this.explosion);
        
        if (this.blast < 5) {
            this.explosion = 50;
        } else {
            this.explosion = 0;
        }
        
        // shadows around player
        noFill();
        strokeWeight(50);
        for (var i = 0; i < 20; i++) {
            stroke(0, i * 20);
            ellipse(0, 0, 100 + (i * 50), 100 + (i * 50));
        }
        noStroke();
        
        popMatrix();
    },
    
    collide: function() {
        // tree collision
        for (var i = 0; i < trees.length; i++) {
            var t = trees[i];
            
            var ang = atan2(this.y - t.y, this.x - t.x);
            
            if (circCirc(this, t) && (level === "forest" || level === "final")) {
                this.x = t.x + cos(ang) * (this.d/2 + t.d/2);
                this.y = t.y + sin(ang) * (this.d/2 + t.d/2);
            }
        }
    },
    
    update: function() {
        // constrain the player to game area
        this.x = constrain(this.x, this.d/2 - arena.w/2, arena.w/2 - this.d/2);
        this.y = constrain(this.y, this.d/2 - arena.h/2, arena.h/2 - this.d/2);
        
        // constraining health
        this.health = constrain(this.health, 0, 100);
        
        // collision with trees
        this.collide();
        
        // changing the x velocity
        if (keys[LEFT] || keys[65]) {
            this.xVel = -4;
        } else if (keys[RIGHT] || keys[68]) {
            this.xVel = 4;
        } else {
            this.xVel = 0;
        }
        
        // changing the y velocity
        if (keys[UP] || keys[87]) {
            this.yVel = -4;
        } else if (keys[DOWN] || keys[83]) {
            this.yVel = 4;
        } else {
            this.yVel = 0;
        }
        
        // switching weapon
        if (keys[49] || keys[97]) {
            this.weapon = "dagger";
        }
        if (keys[50] || keys[98]) {
            this.weapon = "bursts";
        }
        if (keys[51] || keys[99]) {
            this.weapon = "blasts";
        }
        
        // attacking
        switch(this.weapon) {
            case "dagger":
                if (clicked && mouseButton === LEFT) {
                    for (var i = enemies.length - 1; i >= 0; i--) {
                        var e = enemies[i];
                        
                        if (dist(this.x, this.y, e.x, e.y) <= 50) {
                            e.health -= 10;
                        }
                    }
                    
                    // moving dagger
                    this.attack = true;
                } else {
                    this.attack = false;
                }
                
                // moving the dagger
                if (this.attack) {
                    this.swipe = lerp(this.swipe, 200, 0.1);
                } else {
                    this.swipe = lerp(this.swipe, 0, 0.1);
                }
            break;
            
            case "bursts":
                // pushing bullets
                if (clicked && mouseButton === LEFT && this.magic >= 2) {
                    bullets.push({
                        x: this.x,
                        y: this.y,
                        d: 4,
                        xv: cos(this.r + random(-10, 10)) * 5,
                        yv: sin(this.r + random(-10, 10)) * 5,
                    });
                    
                    this.magic -= 2;// decreasing magic
                }
            break;
            
            case "blasts":
                // creating blasts
                if (this.blast_cool_down === 0) {
                    if (clicked  && mouseButton === LEFT && this.magic >= 20) {
                        this.blast = 0;
                        
                        for (var i = enemies.length - 1; i >= 0; i--) {
                            var e = enemies[i];
                            
                            if (dist(this.x, this.y, e.x, e.y) <= 100) {
                                e.health -= 50;
                            }
                        }
                        
                        this.blast_cool_down = 300;
                        
                        this.magic -= 20;
                    }
                }
            break;
        }
        
        this.blast++;// increasing blast timer
        
        // cooldown
        if (this.blast_cool_down > 0) {
            this.blast_cool_down--;
        }
        
        // collecting lotuses
        for (var i = lotuses.length - 1; i >= 0; i--) {
            var l = lotuses[i];
            
            if (dist(this.x, this.y, l.x, l.y) <= 20) {
                if (mouseIsPressed && mouseButton === RIGHT) {
                    lotuses.splice(i, 1); // remove lotus
                    this.magic += 20; // increase player's magic
                }
            }
        }
        
        // moving the player
        this.x += this.xVel;
        this.y += this.yVel;
        
        // rotating the player toward the mouse
        this.r = atan2(mouseY - this.y - cam.y, mouseX - this.x - cam.x);
        
        // pushing player particles
        if (frameCount % 10 === 0) {
            this.particles.push({
                x: this.x,
                y: this.y,
                w: random(2, 8),
                r: 0,
                o: 255,
                xv: random(-1, 1),
                yv: random(-1, 1),
            });
        }
    },
};

p = new Player(-arena.w/2, 0 - 15); // creating the player

// } player

// {
function Orb(x, y) {
    this.x = x;
    this.y = y;
    this.d = 20;
}
Orb.prototype = {
    display: function() {
        image(orb, this.x - this.d/2, this.y - this.d/2);
    },
    
    update: function() {
        if (circCirc(this, p)) {
            p.orb = true;
        }
        
        if (p.orb) {
            o.x = p.x + 15;
            o.y = p.y;
        }
    },
};

o = new Orb(random(-arena.w/2 + 200, arena.w/2 - 200), random(-arena.h/2 + 100, arena.h/2 - 100));// creating the orb

// } orb

// {
function Tree(x, y, branch) {
    this.x = x;
    this.y = y;
    this.d = 50; // diameter of tree trunk
    this.branch = branch; // diameter of leaves
    
    // opacity of leaves
    this.o = 255;
}
Tree.prototype = {
    display: function() {
        fill(120, 58, 26);
        ellipse(this.x, this.y, this.d, this.d);
        
        fill(36, 120, 26, this.o);
        ellipse(this.x, this.y, this.branch, this.branch);
    },
    
    collide: function() {
        // removing bullets
        for (var i = bullets.length - 1; i >= 0; i--) {
            var b = bullets[i];
            
            if (circCirc(this, b)) {
                bullets.splice(i, 1);
            }
        }
    },
    
    update: function() {
        // change leave opacity when player collides with leaves
        if (dist(this.x, this.y, p.x, p.y) <= (p.d + this.branch)/2) {
            this.o = 70;
        } else {
            this.o = 255;
        }
    },
};

// pushing the trees
for (var i = 0; i < 20; i++) {
    trees.push(new Tree(random(-arena.w/2, arena.w/2), random(-arena.h/2, arena.h/2), random(100, 200)));
}

// } trees

// {
function Enemy(x, y) {
    this.x = x; // enemy x
    this.y = y; // enemy y
    this.d = 30; // enemy diameter
    
    this.health = 100; // enemy health
    
    this.r = 0; // enemy angle
    
    this.xVel = 0; // x velocity
    this.yVel = 0; // y velocity
}
Enemy.prototype = {
    display: function() {
        fill(83, 201, 83);
        rect(this.x, this.y - (this.d * 1.5), this.health, 4);
        
        pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        
        // body
        fill(156, 181, 82);
        ellipse(0, 0, this.d, this.d);
        
        // hands
        ellipse(15, -13, 8, 8);
        ellipse(15, 13, 8, 8);
        
        // eyes
        fill(82, 16, 16);
        ellipse(7, 5, 5, 5);
        ellipse(7, -5, 5, 5);
        
        popMatrix();
    },
    
    update: function() {
        // constraining
        this.x = constrain(this.x, -arena.w/2 + this.d/2, arena.w/2 - this.d/2);
        this.y = constrain(this.y, -arena.h/2 + this.d/2, arena.h/2 - this.d/2);
        
        // moving
        this.x += this.xVel;
        this.y += this.yVel;
        
        // move towards player
        if (dist(this.x, this.y, p.x, p.y) <= 150) {
            if (this.x < p.x) {
                this.xVel = 3;
            }
            
            if (this.x > p.x) {
                this.xVel = -3;
            }
            
            if (this.y < p.y) {
                this.yVel = 3;
            }
            
            if (this.y > p.y) {
                this.yVel = -3;
            }
        } else if (frameCount % 150 === 0) {
            this.xVel = random(-2, 2);
            this.yVel = random(-2, 2);
        }
        
        // rotating enemy
        this.r = atan2(p.y - this.y - cam.y, p.x - this.x - cam.x);
        
        // attacking player
        if (circCirc(this, p) && frameCount % 20 === 0) {
            p.health -= 5; // decrease player health
        }
        
        // colliding with bullets -> decrease health
        for (var i = bullets.length - 1; i >= 0; i--) {
            var b = bullets[i];
            
            if (circCirc(this, b)) {
                this.health -= 10;
                bullets.splice(i, 1);
            }
        }
    },
};

// pushing enemies
for (var i = 0; i < 20; i++) {
    enemies.push(new Enemy(random(-arena.w/2, arena.w/2), random(-arena.h/2, arena.h/2)));
}

function Rock(x, y, d, yv) {
    this.x = x;
    this.y = y;
    this.d = d; // diameter
    this.clr = random(100, 255); // color
    
    this.dead = false; // is rock hit?
    
    this.yVel = yv; // x velocity
}
Rock.prototype = {
    display: function() {
        fill(this.clr);
        ellipse(this.x, this.y, this.d, this.d);
    },
    
    update: function() {
        this.y += this.yVel; // moving rock
        
        // bullet-rock collision
        for (var i = bullets.length - 1; i >= 0; i--) {
            var b = bullets[i];
            
            if (circCirc(this, b)) {
                this.dead = true; // rock has been shot
                bullets.splice(i, 1); // remove bullet
            }
        }
    },
};

// } enemies

// {
function Lotus(x, y) {
    this.x = x;
    this.y = y;
    this.d = 6;
}
Lotus.prototype = {
    display: function() {
        image(lotus, this.x - this.d/2, this.y - this.d/2);
    },
};

// pushing the lotuses
for (var i = 0; i < 10; i++) {
    lotuses.push(new Lotus(random(-arena.w/2, arena.w/2), random(-arena.h/2, arena.h/2)));
}

// } lotus

// {
function reset() {
    // resetting player
    p.x = p.d/2 - arena.w/2;
    p.y = 0 - p.d/2;
    p.health = 100;
    
    // resetting dimensions
    arena.w = levels[level].w;
    arena.h = levels[level].h;
    
    // clearing arrays
    enemies.length = 0;
    trees.length = 0;
    rocks.length = 0;
    lotuses.length = 0;
    
    // pushing enemies
    for (var i = 0; i < 20; i++) {
        enemies.push(new Enemy(random(-arena.w/2, arena.w/2), random(-arena.h/2, arena.h/2)));
    }
    
    // pushing the trees
    for (var i = 0; i < 20; i++) {
        trees.push(new Tree(random(-arena.w/2, arena.w/2), random(-arena.h/2, arena.h/2), random(100, 200)));
    }
    
    // pushing lotuses
    for (var i = 0; i < 10; i++) {
        lotuses.push(new Lotus(random(-arena.w/2, arena.w/2), random(-arena.h/2, arena.h/2)));
    }
    
    fade = 255; // reset opacity of instructions
}

// } resetting the game

// {
var scenes = {
    menu: function() {
        fill(255);
        textSize(80);
        text("The Lost", 200, 70);
        textSize(150);
        text("ORB", 300, 170);
        
        // buttons
        playBtn.display();
        howBtn.display();
        aboutBtn.display();
        
        // drawing orb on menu
        image(orb, 290, 260);
        
        // fully resetting game
        level = "plain";
        reset();
        o.x = random(-arena.w/2 + 100, arena.w/2 - 100);
        o.y = random(-arena.h/2 + 100, arena.h/2 - 100);
    },
    
    how: function() {
        fill(255);
        textSize(50);
        text("How", 300, 100);
        
        textSize(30);
        text("Use WASD or the arrow keys to move.\nLeft click to attack.\nRight click to collect lotuses.\nTo go to the next level, get to the right side\nof the playing area.", 300, 300);
        
        backBtn.display();
    },
    
    about: function() {
        fill(255);
        textSize(50);
        text("About", 300, 100);
        
        textSize(30);
        text("Created for Contest: Magic.\nCredit to Green Ghost of circle\nto circle collisions.", 300, 300);
        
        backBtn.display();
    },
    
    intro: function() {
        // display wizard image
        image(Wizard, 0, 0);
        
        // wizard talking
        fill(0, fadeText);
        textSize(30);
        text(talks[message], 300, 550);
        
        // fading text in
        if (fadeText < 255) {
            fadeText = lerp(fadeText, 255, 0.05);
        }
        
        // changing text
        if (clicked) {
            fadeText = 0;
            message++;
        }
        
        // changin to next scene
        if (message > talks.length - 1) {
            scene = "game";
            level = "first";
        }
    },
    
    game: function() {
        background(0);
        
        // moving the camera
        cam.x = ~~lerp(cam.x, width/2 - p.x, 0.1);
        cam.y = ~~lerp(cam.y, height/2 - p.y, 0.1);
        
        pushMatrix();
        translate(cam.x, cam.y);
        
        // grass
        fill(154, 214, 128);
        rect(0, 0, arena.w, arena.h);
        
        pushMatrix();
        translate(-arena.w/2, -arena.h/2);
        scale(5);
        image(pixel, 0, 0);// pixel effect
        popMatrix();
        
        // displaying/updating bullets
        for (var i = 0; i < bullets.length; i++) {
            var b = bullets[i];
            
            // drawing bullets
            fill(255, 255, 255);
            ellipse(b.x, b.y, b.d, b.d);
            
            // moving bullets
            b.x += b.xv;
            b.y += b.yv;
        }
        
        // removing bullets
        for (var i = bullets.length - 1; i >= 0; i--) {
            var b = bullets[i];
            
            if (dist(p.x, p.y, b.x, b.y) >= 300) {
                bullets.splice(i, 1);
            }
        }
        
        // levels
        switch(level) {
            case "first":
                p.display(); // drawing the player
                p.update(); // updating the player
                
                // changing level
                if (p.x >= arena.w/2 - p.d/2) {
                    level = "second";
                    reset();
                    enemies.length = 2;// only 2 enemies on the next level
                }
            break;
            
            case "second":
                p.display(); // drawing the player
                p.update(); // updating the player
                
                // drawing/updating enemies
                for (var i = 0; i < enemies.length; i++) {
                    var e = enemies[i];
                    
                    e.display();
                    e.update();
                }
                
                // removing enemies
                for (var i = enemies.length - 1; i >= 0; i--) {
                    var e = enemies[i];
                    
                    // moving
                    e.x += e.xVel;
                    e.x += e.yVel;
                    
                    if (e.health <= 0) {
                        enemies.splice(i, 1);
                        
                        for (var j = 0; j < 10; j++) {
                            particles.push({
                                x: e.x,
                                y: e.y,
                                w: 4,
                                r: random(0, 360),
                                clr: color(108, 209, 54),
                                o: random(150, 255),
                                xv: random(-2, 2),
                                yv: random(-2, 2),
                            });
                        }
                    }
                }
                
                // changing level
                if (p.x >= arena.w/2 - p.d/2) {
                    level = "plain";
                    reset();
                }
            break;
            
            case "plain":
                // drawing lotuses
                for (var i = 0; i < lotuses.length; i++) {
                    var l = lotuses[i];
                    
                    l.display();
                }
                
                // drawing/updating enemies
                for (var i = 0; i < enemies.length; i++) {
                    var e = enemies[i];
                    
                    e.display();
                    e.update();
                }
                
                // removing enemies
                for (var i = enemies.length - 1; i >= 0; i--) {
                    var e = enemies[i];
                    
                    // moving
                    e.x += e.xVel;
                    e.x += e.yVel;
                    
                    if (e.health <= 0) {
                        enemies.splice(i, 1);
                        
                        for (var j = 0; j < 10; j++) {
                            particles.push({
                                x: e.x,
                                y: e.y,
                                w: 4,
                                r: random(0, 360),
                                clr: color(108, 209, 54),
                                o: random(150, 255),
                                xv: random(-2, 2),
                                yv: random(-2, 2),
                            });
                        }
                    }
                }
                
                p.display(); // drawing the player
                p.update(); // updating the player
                
                // changing level
                if (p.x >= arena.w/2 - p.d/2) {
                    level = "valley";
                    reset();
                }
            break;
            
            case "valley":
                p.display(); // drawing the player
                p.update(); // updating the player
                
                // pushing rocks
                if (frameCount % 20 === 0) {
                    rocks.push(new Rock(random(-arena.w/2, arena.w/2), random(-arena.w/2 - 100, -arena.w/2), random(50, 100), random(3, 7)));
                }
                
                // rocks
                for (var i = 0; i < rocks.length; i++) {
                    var r = rocks[i];
                    
                    r.display();
                    r.update();
                }
                
                for (var i = rocks.length - 1; i >= 0; i--) {
                    var r = rocks[i];
                    
                    if (r.y > arena.h) {
                        rocks.splice(i, 1);
                    }
                    
                    if (circCirc(p, r)) {
                        p.health -= 100;
                        rocks.splice(i, 1);
                    }
                }
                
                // changing level
                if (p.x >= arena.w/2 - p.d/2) {
                    level = "forest";
                    reset();
                    
                    // pushing new trees
                    for (var i = 0; i < 20; i++) {
                        trees.push(new Tree(random(0, arena.w/2), random(-arena.h/2, arena.h/2), random(100, 200)));
                    }
                    
                    // resetting orb position
                    o.x = random(-arena.w/2, arena.w/2);
                    o.y = random(-arena.h/2, arena.h/2);
                }
            break;
            
            case "forest":
                o.display(); // drawing the orb
                o.update(); // updating the orb
                
                p.display(); // drawing the player
                p.update(); // updating the player
                
                // displaying/updating trees
                for (var i = 0; i < trees.length; i++) {
                    var t = trees[i];
                    
                    t.display();
                    t.update();
                    
                    // prevent orb from spawning in a tree
                    if (circCirc(o, t) && !p.orb) {
                        // resetting orb position
                        o.x = random(-arena.w/2, arena.w/2);
                        o.y = random(-arena.h/2, arena.h/2);
                    }
                }
                
                // changing level
                if (p.x >= arena.w/2 - p.d/2 && p.orb === true) {
                    level = "field";
                    reset();
                    
                    // pushing new trees
                    for (var i = 0; i < 20; i++) {
                        //trees.push(new Tree(random(0, arena.w/2), random(-arena.h/2, arena.h/2), random(100, 200)));
                    }
                }
            break;
            
            case "field":
                // drawing lotuses
                for (var i = 0; i < lotuses.length; i++) {
                    var l = lotuses[i];
                    
                    l.display();
                }
                
                o.display(); // drawing the orb
                o.update(); // updating the orb
                
                p.display(); // drawing the player
                p.update(); // updating the player
                
                // changing level
                if (p.x >= arena.w/2 - p.d/2) {
                    level = "narrow";
                    reset();
                }
            break;
            
            case "narrow":
                // drawing/updating enemies
                for (var i = 0; i < enemies.length; i++) {
                    var e = enemies[i];
                    
                    e.display();
                    e.update();
                }
                
                // removing enemies
                for (var i = enemies.length - 1; i >= 0; i--) {
                    var e = enemies[i];
                    
                    // moving
                    e.x += e.xVel;
                    e.x += e.yVel;
                    
                    if (e.health <= 0) {
                        enemies.splice(i, 1);
                        
                        for (var j = 0; j < 10; j++) {
                            particles.push({
                                x: e.x,
                                y: e.y,
                                w: 4,
                                r: random(0, 360),
                                clr: color(108, 209, 54),
                                o: random(150, 255),
                                xv: random(-2, 2),
                                yv: random(-2, 2),
                            });
                        }
                    }
                }
                
                o.display(); // drawing the orb
                o.update(); // updating the orb
                
                p.display(); // drawing the player
                p.update(); // updating the player
                
                // changing level
                if (p.x >= arena.w/2 - p.d/2) {
                    level = "final";
                    reset();
                }
            break;
            
            case "final":
                o.display(); // drawing the orb
                o.update(); // updating the orb
                
                p.display(); // drawing the player
                p.update(); // updating the player
                
                // drawing/updating enemies
                for (var i = 0; i < enemies.length; i++) {
                    var e = enemies[i];
                    
                    e.display();
                    e.update();
                }
                
                // displaying/updating trees
                for (var i = 0; i < trees.length; i++) {
                    var t = trees[i];
                    
                    t.display();
                    t.update();
                }
                
                if (p.x >= arena.w/2 - p.d/2) {
                    scene = "win";
                }
            break;
        }
        
        popMatrix();
        
        // showing the weapon selected on the toolbar
        switch(p.weapon) {
            case "dagger":
                fill(89, 89, 89);
                rect(20, 20, 36, 36, 3);
            break;
            
            case "bursts":
                fill(89, 89, 89);
                rect(60, 20, 36, 36, 3);
            break;
            
            case "blasts":
                fill(89, 89, 89);
                rect(100, 20, 36, 36, 3);
            break;
        }
        
        // drawing the toolbar
        for (var i = 0; i < 3; i++) {
            fill(204, 204, 204);
            rect(20 + (i * 40), 20, 30, 30, 3);
        }
        
        pushMatrix();
        translate(22, -12);
        scale(0.75);
        rotate(30);
        image(Dagger, 0, 0);
        popMatrix();
        
        image(Bursts, 52, 15);
        
        image(Blast, 90, 10);
        fill(130, 130, 130);
        arc(100, 20, 20, 20, 0, p.blast_cool_down * 1.2);
        
        // health bar
        rectMode(LEFT);
        fill(232, 76, 89);
        rect(400, 0, 200, 25);
        fill(27, 224, 37);
        rect(400, 0, p.health * 2, 25);
        fill(255);
        textSize(20);
        text("Health", 500, 10);
        // magic bar
        fill(232, 109, 109);
        rect(200, 0, 200, 25);
        fill(221, 151, 222);
        rect(200, 0, p.magic * 2, 25);
        fill(255);
        text("Magic", 300, 10);
        rectMode(CENTER);
        
        // particles
        for (var i = 0; i < particles.length; i++) {
            var part = particles[i];
            
            pushMatrix();
            translate(part.x, part.y);
            rotate(part.r);
            fill(part.clr, part.o);
            rect(0, 0, part.w, part.w);
            popMatrix();
            
            part.x += part.xv;
            part.y += part.yv;
            part.o -= 3;
            part.r += 2;
        }
        
        for (var i = particles.length - 1; i >= 0; i--) {
            var part = particles[i];
            
            if (part.o <= 0) {
                particles.splice(i, 1);
            }
        }
        
        // resetting level
        if (p.health <= 0) {
            reset();
        }
        
        // instructions
        fill(255, fade);
        textSize(40);
        text(instructions[level], 300, 300);
        
        // decreasing fade
        fade--;
    },
    
    win: function() {
        fill(255);
        textSize(50);
        text("You won!", 300, 100);
        
        textSize(50);
        text("You retrieved the orb!\nGreat job!", 300, 300);
        
        textSize(20);
        text("If you think this game was too short/too easy,\nthen think how much time you saved. =]", 300, 450);
        
        backBtn.display();
        
        message = 0; // reset wizard's messages
        p.orb = false;// reset whether player has orb
    },
    
    retry: function() {
        fill(255);
        textSize(50);
        text("You died!", 300, 100);
        
        textSize(50);
        text("Mr Wizard demands more than that from you!", 300, 300);
        
        retryBtn.display();
    },
};

function draw() {
    background(0);
    image(backdrop, 0, 0); // background image
    
    try {
        scenes[scene]();// displaying the current scene
    } catch (errors) {
        println(errors);
    }
    
    // {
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
        // half-way through transition, change scene to the next scene
        scene = next;
        tran.run = false;// stop transition
    }
    // } scene transition
    
    // show fps in bottom left corner
    fill(255);
    textSize(10);
    text(round(this.__frameRate), 10, height - 10);
    
    // changing clicked back to false
    clicked = false;
    
    // when scene isn't game, apply pixel effect
    if (scene !== "game") {
        image(pixel, 0, 0);
    }
}

// } scenes & draw function
