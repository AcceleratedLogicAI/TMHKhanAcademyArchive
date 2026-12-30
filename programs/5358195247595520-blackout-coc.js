/**
    Blackout [CoC]
   Fireball 2025
   
   pretty rushed, better things coming next challenge :)
   
   on the win screen, move your mouse to read the words (and see the confetti)
   
   @judges commenting is inside of the functions/objects/arrays
   
   @credits:
    team radar for help and ideas
    duke for help with implementing graphics and help with a bug in player movement
**/
//jshint ignore:start
//{
size(500, 500, P2D);
smooth();
noStroke();
textAlign(3, 3);
textFont(createFont("Arial Black Italic"));
//} setup functions
//{
function collide(obj1, obj2) {
    /**
        collide function
        @parameters {objects} checks if two rectangles are colliding
        @return basically an if statement, checks if these are true
    **/
    return (obj1.x < obj2.x + obj2.w && obj1.x + obj1.w > obj2.x && obj1.y < obj2.y + obj2.h && obj1.y + obj1.h > obj2.y);
} //rect rect collision
var scene = 'intro'; //change scenes
var keys = {}; //for pressing keys
var spawn = {
    x: 0, 
    y: 0
}; //where does the player spawn
var clicked = false; //was the canvas clicked
var level = 0; //what level
var bitmaps = [
    /**
        bitmaps array
        @array levels stored here
    **/
    [
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
        "bpb  b                 @b",
        "b b  b bbbbbbbbbbbbbbbbbb",
        "b b  b            b     b",
        "b b  bbbbbbbbbbbb b  b  b",
        "b b  b            b  b  b",
        "b b  b bbbbbbbbbbbb  b  b",
        "b b  b b          b  b  b",
        "b b  b bbbbbbbbb  b  b  b",
        "b b  b            b  b  b",
        "b b  b            b  b  b",
        "b b  b bbbbbbbbb  b  b  b",
        "b b  b b       b  b  b  b",
        "b b  b b  b    b  b  b  b",
        "b b  b b  b    b  b  b  b",
        "b b  b b  bbbbbb  b  b  b",
        "b b  b b          b  b  b",
        "b    b bbbbbbbbbbbb  b  b",
        "b    b               b  b",
        "b bbbbbbbbbbbbbbbbbbbb  b",
        "b b                     b",
        "b bbbbbbbbbbbbbbbbbbbb  b",
        "b                       b",
        "b                       b",
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
    ], //lvl 1
    [
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
        "b                       b",
        "b bbbbbbbbbbb bbbbbbbbb b",
        "b b         b b       b b",
        "b b bbbbb b b b bbbbb b b",
        "b b b   b b b b b     b b",
        "b b b   b b b b b bbbbb b",
        "b b b   b b b b b       b",
        "b b b     b b b bbbbbbbbb",
        "b b bbbbb b b b b       b",
        "b b b   b b b b b bbbbb b",
        "b b b   b b b b b     b b",
        "b b b   b b b b bbbbbbb b",
        "b b b   b b b b         b",
        "b b b     b b bbbbbbbbb b",
        "b b b bbbbb b b       b b",
        "b b b b   b b b bbbbbbb b",
        "b b b b   b b b b       b",
        "b b b b   b b b b  bbbbbb",
        "b b b b   b b b    b    b",
        "b b b bb bb b b    b    b",
        "b   b     b b b    b    b",
        "bbbbbbbbb b b b    b  bbb",
        "b@        b bpb       b@b",
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
    ], //lvl 2
    [
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
        "b               b       b",
        "b bbbbbbbbbbbbb b bbbbb b",
        "b b           b b b   b b",
        "b b bbbbbbb   b b b   b b",
        "b b b     b   b b b   b b",
        "b b b     b   b b b   b b",
        "b b b     b   b b b   b b",
        "b b b     b   b b b   b b",
        "b b b         b b b   b b",
        "b b b  bbbbbbbb b b   b b",
        "b b b  b      bpb b   b b",
        "b b b  b bbbb bbb b   b b",
        "b b b  b b  b b   b   b b",
        "b b b  b b  b b   b   b b",
        "b b b  b b  b b   b   b b",
        "b b b  b b  b b   b   b b",
        "b b b  b b  b b   b   b b",
        "b b b  b b  b b   b   b b",
        "b b b  b b  b b  @b   b b",
        "b b b  b b  b bbbbbbbbb b",
        "b b b  b b  b           b",
        "b b b  b b  b           b",
        "b   b    b  b           b",
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
    ], //lvl 3
    [
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
        "b                      pb",
        "b bbbbbbbbbbbbbbbbbbbbbbb",
        "b b                     b",
        "b b bbbbbbbbbbbbbbbbbbb b",
        "b b b                 b b",
        "b b b bbbbbbbbbbbbbbb b b",
        "b b b b          b    b b",
        "b b b b bbbbbbbb b bbbb b",
        "b b b   b        b      b",
        "b b bbbbb bbbbbbbbbbbbbbb",
        "b b     b               b",
        "b bbbbb bbbbbbbbbbbbbbb b",
        "b     b bb@b          b b",
        "b bbbbb b  b bbbbbbbb b b",
        "b       b  b b      b b b",
        "b bbbbbbb  b b      b b b",
        "b b     b    b      b b b",
        "b b bbbbbbbbbbbbbbbbb b b",
        "b b b                 b b",
        "b b   bbbbb           b b",
        "b b bbb               b b",
        "b b bbbbbbbbbbbbbbbbbbb b",
        "b b                     b",
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
    ], //lvl 4
    [
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
        "b                       b",
        "b bbbbbbbbb bbbbbbbbbbb b",
        "b b         b   b     b b",
        "b bbbbbbbbbbb b   b b b b",
        "b b         b bbbbbbb b b",
        "b b         b       b b b",
        "b b         bbbbbbb b b b",
        "b b           b     b b b",
        "b b           b bbbbb b b",
        "b b           b     b b b",
        "b bbbbbbbbbbbbbbbbb b b b",
        "b        b        b b b b",
        "b bbbbbbbb        b b b b",
        "b b      b        b b b b",
        "b b bbbb b        b b b b",
        "b b b    bbbbbbbbbb b b b",
        "b b b               b b b",
        "b b bbbbbbbbbbbbbbbbb b b",
        "b b                 b b b",
        "b bbbbbbbbbbbbbbbbb b b b",
        "b                   b@b b",
        "bbbbbbbbbbbbbbbbbbbbbbb b",
        "bp                      b",
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
    ], //lvl 5
    [
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
        "bb                   b  b",
        "bb bbbbbbbbbbbbbbbb  b  b",
        "bb b                 b  b",
        "bb b bbbbbbbbbbbbbbbbbbbb",
        "bb b b        b        @b",
        "bb b b bbbbbb b bbbbbbbbb",
        "bb b b b      b         b",
        "bb b b b bbbbbbbbbbbbbb b",
        "bb b   b                b",
        "bb bbbbbbbbbbbbbbbbbbbbbb",
        "bp                      b",
        "bb b bbbbbbbbbbbbbbbbbbbb",
        "bb b                b   b",
        "b  bbbbbbbbbbbbbb   b   b",
        "b b             b   b b b",
        "b b bbbbbbbbbbb b   b b b",
        "b b b           b   b b b",
        "b b b bbbbbbbbbbb   b b b",
        "b b b               b b b",
        "b b bbbbbbbbbbbbbbbbb b b",
        "b b                   b b",
        "b bbbbbbbbbbbbbbbbbbbbb b",
        "b                       b",
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
    ], //lvl 6
    [
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
        "b@b                   b b",
        "bbbbbbbbbbbb bbbbbbbbbbbb",
        "b b        b b        b b",
        "b b        b b        b b",
        "b b        b b        b b",
        "b b        b b        b b",
        "b b        b b        b b",
        "b b        b b        b b",
        "b b        b b        b b",
        "b b        b b        b b",
        "b b        b b        b b",
        "b bbbbbbbbbb bbbbbbbbbb b",
        "b           p         b b",
        "b bbbbbbbbbb bbbbbbbbbb b",
        "b b        b b        b b",
        "b b        b b        b b",
        "b b        b b        b b",
        "b b        b b        b b",
        "b b        b b        b b",
        "b b        b b        b b",
        "b b        b b        b b",
        "bbbbbbbbbbbb bbbbbbbbbbbb",
        "b@                    b@b",
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
    ], //lvl 7
    [
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
        "b                    bbpb",
        "b bbbbbbbbbbbbbbbbbb bb b",
        "b b                b    b",
        "b b   bbbbbbbbbbbb bbbbbb",
        "b     b          b b    b",
        "b bbbbb bbbbbbbb b   bb b",
        "b b     b      b bbbbbb b",
        "b b bbbbb bbbb b      b b",
        "b b       b    bbbbbb b b",
        "b bbbbbbbbb bbbb    b b b",
        "b b                 b b b",
        "b b bbbbbbb bbbbbbb b b b",
        "b b b       bbb   b b b b",
        "b b b bbbbbbb   b   b b b",
        "b b b b     b bbbbbbb b b",
        "b b b b bbb b b     b b b",
        "b b b   b   b b bbb b b b",
        "b b bbbbb bbb b bbb b b b",
        "b b b   b b     bbb b b b",
        "b b b   b bbbbbbbbb b   b",
        "b b b   b         b bbbbb",
        "b b bbbbbbbbbbbbbbb     b",
        "b b               b    @b",
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
    ], //lvl 8
    [
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
        "b                       b",
        "b                       b",
        "b                       b",
        "b                       b",
        "b                       b",
        "b                       b",
        "b                       b",
        "b                       b",
        "b                       b",
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
        "b                       b",
        "b bbbbbbbbbbbbbbbbbbbbb b",
        "b b                   b b",
        "b b bbbbbbbbbbbbbbbbb b b",
        "b b b               b b b",
        "b b b              b  b b",
        "b b b             b  b  b",
        "b b bbbbbb        b b   b",
        "b b b    b        b b  bb",
        "b b b  b b        b b bbb",
        "b b    b b        b b  bb",
        "b bbbbbb b        b  b  b",
        "b        b         b @bpb",
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
    ], //lvl 9
    [
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
        "b b                     b",
        "b b bbbbbbbbbbbbbbbbbbb b",
        "b b b                 b b",
        "b b b bbbbbbbbbbbbbbb b b",
        "b b b b             b b b",
        "b b b b bbbbbbbbbbb b b b",
        "b b b b b@        b b b b",
        "b b b b b       b b b b b",
        "b b b b bbbbbbbbb b b b b",
        "b b b b           b b b b",
        "b b b bbbbbbbbbbbbb b b b",
        "b b b               b b b",
        "b b bbbbbbbbbbbbbbbbb b b",
        "b b                   b b",
        "b bbbbbbbbbbbbbbbbbbbbb b",
        "b                       b",
        "b bbbbbbbbbbbbbbbbbbbbbbb",
        "b                       b",
        "bbbbbbbbbbbbbbbbbbbbbbb b",
        "b                     b b",
        "b bbbbbbbbbbbbbbbbbbbbb b",
        "b                       b",
        "bbbbbbbbbbbpbbbbbbbbbbbbb",
        "bbbbbbbbbbbbbbbbbbbbbbbbb",
    ], //lvl 10
]; //store the levels
//} variables
//{
for (var i = 0; i < width; i += 25) {
    for (var j = 0; j < height; j += 25) {
        fill(200 * noise(i / 20, j / 20));
        rect(i, j, 25, 25);
    }
}
var rock = get();
//} rock graphic
//{
var blocks = []; //store blocks here
var Block = (function() {
    /**
        Block function
        @constructor
        @parameters {number, string} x and y position, type of block
        @object store the block's functions inside (display, checkColl)
    **/
    Block = function(x, y, type) {
        this.x = x; //x position of block
        this.y = y; //y position of block
        this.w = 20; //block's width
        this.h = 20; //block's height
        this.type = type; //type of block
    };
    Block.prototype = { 
        display: function() {
            switch (this.type) {
                case 'block': {
                    image(rock, this.x, this.y, 20, 20);
                } //draw block graphic
                break;
                case 'portal': {
                    fill(random(0, 255), random(0, 255), random(0, 255)); //color
                    //pentagon shape
                    pushMatrix();
                        translate(this.x, this.y);
                        beginShape();
                            vertex(10, 3);
                            vertex(3, 9);
                            vertex(6, 17);
                            vertex(14, 17);
                            vertex(17, 9);
                        endShape();
                    popMatrix();
                } //draw portal
                break;
            } //draw graphics depending on block type
        }, //draw blocks
        checkColl: function(what) {
            return (collide(what, this)); //check for collisions with objects
        }
    };
    return Block; //set IIFE to constructor
})(); //block IIFE
var Player = (function() {
    /**
        Player function
        @constructor
        @parameters {number} x and y position
        @object (Player.prototype) store the player's functions inside (display, move, collide, reset)
    **/
    Player = function(x, y) {
        this.x = x; //x position
        this.y = y; //y position
        this.px = 0; //used in collisions
        this.py = 0; //used in collisions
        this.xv = 0; //x velocity
        this.yv = 0; //y velocity
        this.w = 20; //width
        this.h = 20; //height
    };
    Player.prototype = {
        display: function() {
            //player
            fill(0, 0, 255);
            rect(this.x, this.y, this.w, this.h);
            //player
            fill(0, 0, 255);
            rect(this.x, this.y, this.w, this.h);
        },
        move: function() {
            //set to real x and y
            this.px = this.x;
            this.py = this.y;
            //reset velocity
            this.xv = 0;
            this.yv = 0;
            //move player up
            if (keys[UP] || keys.w) {
                this.yv = 5;
                this.y -= this.yv;
            }
            //move player down
            if (keys[DOWN] || keys.s) {
                this.yv = 5;
                this.y += this.yv;
            }
            //move player left
            if (keys[LEFT] || keys.a) {
                this.xv = 5;
                this.x -= this.xv;
            }
            //move player right
            if (keys[RIGHT] || keys.d) {
                this.xv = 5;
                this.x += this.xv;
            }
        },
        collide: function(what) {
            if (what.checkColl(this)) {
                //collisions with the top of a block
                if (this.py <= what.y - this.h) {
                    this.y = what.y - this.h;
                    this.yv = 0;
                }
                //collisions with the bottom of a block
                else if (this.py >= what.y + what.h) {
                    this.y = this.py;
                    this.yv = -this.yv;
                }
                //collisions with the left of a block
                else if (this.px >= what.x + what.w) {
                    this.x = what.x + what.w;
                    this.xv = 0;
                }
                //collisions with the right of a block
                else if (this.px <= what.x - this.w) {
                    this.x = what.x - this.w;
                    this.xv = 0;
                }
            }
        },
        reset: function() {
            //spawn x back to beginning
            this.x = spawn.x;
            this.y = spawn.y;
        },
    };
    return Player; //set IIFE to constructor
})(); //player IIFE
var p = new Player(250, 250); //player instance
var Transition = (function() {
    /**
        Transition function
        @constructor
        @parameters {string} which scene will it go
        @function run the transition
    **/
    Transition = function(toWhere) {
        this.x = 500; //x position
        this.y = 0; //y position
        this.w = width; //width
        this.h = height; //height
        this.start = false; //start the transition
        this.toWhere = toWhere; //where does the transition go?
    };
    Transition.prototype.run = function() {
        //draw the transition
        fill(100);
        rect(this.x, this.y, this.w, this.h);
        if (this.start === false) {
            this.x = lerp(this.x, 500, 0.09);
        } //if start is false, reset
        if (this.start) {
            this.x = lerp(this.x, -100, 0.1);
        } //if start is true, make it move
        if (this.x <= 1) {
            scene = this.toWhere;
            this.start = false;
        } //change scene and reset transition
    };
    return Transition;
})(); //transition IIFE
var Button = (function() {
    /**
        Button function
        @constructor
        @parameters {numbers, string, color, function} x and y position, size, text, color, and which scene the button goes
        @object store the button's functions (run)
    **/
    Button = function(x, y, s, t, col, where) {
        this.x = x; //x position
        this.y = y; //y position
        this.s = s; //size
        this.r = 0; //rotation
        this.t = t; //text
        this.col = col; //button color
        this.transition = new Transition(where); //implement transition
    };
    Button.prototype = {
        run: function() {
            //{
            pushMatrix();
            translate(this.x, this.y);
            rotate(this.r);
            scale(this.s);
                fill(this.col);
                ellipse(0, 0, 30, 30);
                fill(0);
                textSize(8);
                text(this.t, 0, 0);
            popMatrix();
            //} draw the button
            //{
            if (dist(mouseX, mouseY, this.x, this.y) <= this.s * 15) {
                cursor(HAND);
                this.r = lerp(this.r, 360, 0.09);
                if (clicked) {
                    this.transition.start = true;
                }
            }
            else {
                this.r = lerp(this.r, 0, 0.09);
            }
            //} check for mouse hover
        }
    };
    return Button;
})(); //button IIFE
var Confetti = (function() {
    /**
        Confetti function
        @constructor
        @parameters {numbers, color} x pos, y pos, color
        @functions display, update, run
    **/
    Confetti = function(x, y, col) {
        this.x = x;
        this.y = y;
        this.col = col;
        this.r = random(0, 360);
    };
    Confetti.prototype.display = function() {
        rectMode(CENTER);
        pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
            noStroke();
            fill(this.col);
            rect(0, 0, 5, 20);
        popMatrix();
        rectMode(CORNER); //reset rect alignment
    };
    Confetti.prototype.update = function() {
        this.y++;
        this.r += random(1, 5);
        if (this.y >= height) {
            this.y = 0;
        }
    };
    Confetti.prototype.run = function() {
        this.update();
        this.display();
    };
    return Confetti;
})();
var confetti = [];
for (var i = 0; i < 100; i++) {
    confetti[i] = new Confetti(random(0, width), random(-height, 0), color(random(0, 255), random(0, 255), random(0, 255)));
}
//} IIFES
//{
function radar(x, y, s, r) {
    /**
        radar function
        @parameters {number} x position, y position, size, rotation
    **/
    pushMatrix();
        translate(x, y);
        scale(s);
        rotate(r);
        rotate(-r);
        noStroke();
        fill(200);
        rect(-15, -45, 30, 107);
        stroke(200);
        strokeWeight(10);
        line(-20, -45, -35, 55);
        line(20, -45, 35, 55);
        noStroke();
        fill(100);
        ellipse(0, -44, 160, 40);
        fill(200);
        ellipse(0, -50, 150, 30);
        rotate(r);
        fill(100);
        quad(-70, 30, -90, 70, 90, 70, 70, 30);
        stroke(100);
        strokeWeight(5);
        line(-30, -50, 0, -150);
        line(30, -50, 0, -150);
        line(0, -50, 0, -150);
        strokeWeight(1);
    popMatrix();
}
function outlineTxt(x, y, col1, col2, os, msg, txtSize) {
    /**
        outlineTxt function
        @parameters {number, number, color, color, number, string, number} x position, y position, outline color, text color, outline size, text displayed, text size
    **/
    textFont(createFont("Arial Black Italic"));
    textSize(txtSize);
    for (var i = 0; i < 360; i++) {
        fill(col1);
        text(msg, x + sin(i) * os, y + cos(i) * os);
    }
    fill(col2);
    text(msg, x, y);
}
var radarx = -width;
var txty = -height * 2;
var introT = new Transition('menu');
function intro() {
    /**
        intro function (for team radar)
        @function
    **/
    background(255);
    radar(radarx, height / 2, 1, 0);
    radarx = lerp(radarx, 250, 0.09);
    outlineTxt(250, txty, color(0), color(255), 4, "Team Radar Presents", 40);
    txty = lerp(txty, height * 0.67, 0.05);
    if (txty >= height * 0.66) {
        introT.start = true;
    }
}
//} intro
//{
function readLvl() {
    /**
        readLvl function
        @loops search through the arrays and place blocks where they should be according to the string
    **/
    blocks = []; //clear out blocks from previous levels
    for (var i = 0; i < bitmaps[level].length; i++) {
        for (var j = 0; j < bitmaps[level][i].length; j++) {
            if (bitmaps[level][i][j] === 'b') {
                blocks.push(new Block(j * 20, i * 20, 'block'));
            } //if it reads "b", make a new block
            else if (bitmaps[level][i][j] === 'p') {
                spawn.x = j * 20; //set spawn x
                spawn.y = i * 20; //set spawn y
                p.reset(); //move player to spawn points
            } //if it reads "p", spawn player here
            else if (bitmaps[level][i][j] === '@') {
                blocks.push(new Block(j * 20, i * 20, 'portal'));
            } //if it reads "@", make a portal here
        }
    }
}
readLvl();
//} load bitmaps
//{
var buttons = [
    new Button(250, 250, 2, "Play", color(255, 255, 0), 'game'),
    new Button(250, 350, 2, "How", color(255, 255, 0), 'how'),
    new Button(250, 400, 2, "Back", color(255, 255, 0), 'menu')
];
var winTransition = new Transition('win');
var scenes = {
    /**
        scenes object
        @object write functions for all the scenes and run them in draw function
    **/
    'intro': function() {
        intro();
    },
    'menu': function() {
        background(0);
        //{
        buttons[0].run();
        buttons[1].run();
        //} buttons
        outlineTxt(250, 100, color(255, 255, 0), color(0), 5, "Blackout", 60);
        //{
        for (var i = 25; i < 40; i++) {
            fill(220, (i * 2.6));
            ellipse(435, 250, i * 3, i * 3);
        }
        fill(255);
        ellipse(435, 250, 50, 50);
        fill(150, 150, 150);
        arc(435, 250, 70, 70, 180, 360);
        rect(425, 0, 20, 250);
        //} lamp
    },
    'how': function() {
        background(0);
        outlineTxt(250, 100, color(255, 255, 0), color(0), 5, "How", 40);
        outlineTxt(250, 250, color(255, 255, 0), color(0), 2, "Arrow keys or wasd to move. Find your way\nthrough the maze and complete all the\nlevels.", 20);
        buttons[2].run();
    },
    'game': function() {
        background(255, 255, 255);
        for (var i = 0; i < blocks.length; i++) {
            blocks[i].display();
            if (blocks[i].checkColl(p)) {
                switch (blocks[i].type) {
                    case 'block':
                        p.collide(blocks[i]);
                    break;
                    case 'portal':
                        if (level < bitmaps.length - 1) {
                            level++;
                            readLvl();
                        }
                        else {
                            winTransition.start = true;
                        }
                    break;
                }
            }
        }
        p.display();
        p.move();
        //{
        strokeWeight(20);
        noFill();
        for (var i = 0; i < 1300; i += 20) {
            stroke(0, 0, 0, i);
            ellipse(p.x + p.w / 2, p.y + p.h / 2, 20 + i, 20 + i);
        }
        strokeWeight(1);
        noStroke();
        //} flashlight effect (thanks duke)
    },
    'win': function() {
        background(0, 255, 0);
        for (var i = 0; i < confetti.length; i++) {
            confetti[i].run();
        }
        outlineTxt(250, 150, color(0), color(255), 4, "You Won!", 50);
        outlineTxt(250, 250, color(0), color(255), 5, "You escaped the labyrinth!", 30);
        //{
        strokeWeight(100);
        noFill();
        for (var i = 0; i < 1300; i += 100) {
            stroke(0, 0, 0, i);
            ellipse(mouseX, mouseY, 100 + i, 100 + i);
        }
        strokeWeight(1);
        noStroke();
        //} flashlight (again)
    }
};
//} buttons and scenes
draw = function() {
    noStroke();
    cursor(ARROW); //for buttons
    scenes[scene](); //run scenes
    //{
    introT.run();
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].transition.run();
    }
    winTransition.run();
    //} run transitions so they display on all screens
    //{
    textSize(15);
    fill(255);
    text(this.__frameRate, 470, 480);
    //} framerate
    clicked = false; //reset clicks
};
//{
keyPressed = function() {
    keys[keyCode] = true;
    keys[key.toString()] = true;
};
keyReleased = function() {
    delete keys[keyCode];
    delete keys[key.toString()];
};
mouseClicked = function() {
    clicked = true;
};
//} key/click functions
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    // you found the easter egg 🥚