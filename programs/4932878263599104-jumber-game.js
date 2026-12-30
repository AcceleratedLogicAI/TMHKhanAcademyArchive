/*
Welcome to JUMBER!

This is a puzzle game/platformer involving moving number blocks and adding and multiplying them together.

This is my first game I've made in 9 months, since I've primarily switched to making off-KA games and working on other types of coding. 

However, I do plan on releasing a large-scale 3D game that I've been working on for a while sometime in the next few months; more details on this will be out soon.
*/






























var keys = [];

var clicked = false;

var keyPressed = function() {
    keys[keyCode] = true;
};

var keyReleased = function() {
    keys[keyCode] = false;
};

var mouseClicked = function() {
    clicked = true;
};

textFont(createFont("Avenir"));

textAlign(CENTER, CENTER);

textSize(60);

rectMode(CENTER);

noStroke();

var WD = 20;
var HT = 20;

var kabooms = [];


/*
    [
        "xxxxxxxxxxxxxxxxxxxxxxxx",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "xxxxxxxxxxxxxxxxxxxxxxxx"
    ]

[
    "xxxxxxxxxxxxx",
    "x...........x",
    "x...........x",
    "x...........x",
    "x...........x",
    "x...........x",
    "x...........x",
    "x...........x",
    "x...........x",
    "x...........x",
    "x...........x",
    "x...........x",
    "x...........x",
    "xxxxxxxxxxxxx"
]

[
    "xxxxxxxxx",
    "x.......x",
    "x.......x",
    "x.......x",
    "x.......x",
    "x.......x",
    "x.......x",
    "x.......x",
    "x.......x",
    "xxxxxxxxx"
]
*/

var grid = [
    [
        "xxxxxx",
        "x....x",
        "x....x",
        "x....x",
        "x.1.1x",
        "xxxxxx"
    ],
    [
        "xxxxxxxx",
        "x......x",
        "x......x",
        "x....3.x",
        "x...xxxx",
        "x......x",
        "x.3....x",
        "xxxxxxxx"
    ],
    [
    "xxxxxxxxx",
    "x.......x",
    "x.......x",
    "x.......x",
    "x.......x",
    "x.......x",
    "x.......x",
    "x.......x",
    "x.2.1.3.x",
    "xxxxxxxxx"
    ],
    [
    "xxxxxxxxx",
    "x.......x",
    "x......6x",
    "x3...xxxx",
    "xxx.....x",
    "x.....5.x",
    "x...xxxxx",
    "x.......x",
    "x.....2.x",
    "xxxxxxxxx"
    ],
    [
    "xxxxxxxxx",
    "x...3..1x",
    "x.xxxxxxx",
    "x..5....x",
    "xxxxxx..x",
    "x.......x",
    "x.......x",
    "x.......x",
    "x.2.4.6.x",
    "xxxxxxxxx"
    ],
    [
    "xxxxxxxxx",
    "x.......x",
    "x.......x",
    "x1..6.5.x",
    "xx..xxxxx",
    "x.......x",
    "x.x....xx",
    "x....3..x",
    "x1...x.5x",
    "xxxxxxxxx"
    ],
    [
        "xxxxxxxxxxxxxxx",
        "x.............x",
        "x.............x",
        "x.............x",
        "x.............x",
        "x..........7..x",
        "x.........xxxxx",
        "x.............x",
        "x.......5.....x",
        "x.....xxxx....x",
        "x....x........x",
        "x.............x",
        "x....4........x",
        "xxxxxxxxxxxxxxx"
    ], //27
    [
        "xxxxxxxxxxxxxxxxxxxxxxxx",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x..........xzzzzzzzzzzzx",
        "x..........y...........x",
        "x........x.y...........x",
        "x..........y...........x",
        "x.......x..y...........x",
        "x..........y...........x",
        "x....x.....y...........x",
        "x..........y...........x",
        "x...9..7...y..2........x",
        "xxxxxxxxxxxxxxxxxxxxxxxx"
    ], //8
    [
        "xxxxxxxxxxxxxxxxxxxxxxxx",
        "x......................x",
        "x......................x",
        "x..............3.8.8.3.x",
        "x..............xxxxxxxxx",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x............3.6.......x",
        "x...........xxxxxx.....x",
        "x...........y..........x",
        "x......x....y..........x",
        "x..x........y..........x",
        "x...........y..........x",
        "x...........y..........x",
        "xx..........y..........x",
        "x...........y..........x",
        "x...7...9...y...4..5.2.x",
        "xxxxxxxxxxxxxxxxxxxxxxxx"
    ], //323
    [
        "xxxxxxxxxxxxxxxxxxxxxxxx",
        "x......................x",
        "x......................x",
        "x......................x",
        "x.6.7.....xxxxxx.......x",
        "xxxxxx.................x",
        "x...........5.2........x",
        "x.........xxxxxxxxx....x",
        "x......................x",
        "x......................x",
        "x........xzzzzzzzzzzzzzx",
        "x........x.............x",
        "x..7.....xxxxx.........x",
        "xxxx.........x.........x",
        "x..xxxxx.xxx.x.........x",
        "x..........x...........x",
        "x..........x...........x",
        "x..........y...........x",
        "x...5......y.2.....8.1.x",
        "xxxxxxxxxxxxxxxxxxxxxxxx"
    ], //6617
    [
        "xxxxxxxxxxxxxxxxxxxxxxxx",
        "x......................x",
        "x......................x",
        "x............5.6.......x",
        "x...........xxxxx......x",
        "x......................x",
        "x......................x",
        "x.4........2..9........x",
        "xxxxxzzzxxxxxxxxxxx....x",
        "x......................x",
        "x......................x",
        "x........x.............x",
        "x.....x.....x..........x",
        "x.x.........x..........x",
        "x...........x..........x",
        "x...........x..........x",
        "xx..........x..........x",
        "x...........x..........x",
        "x.8.7..4..4.x..5..3..8.x",
        "xxxxxxxxxxxxxxxxxxxxxxxx"
    ], //16679
    [
        "xxxxxxxxxxxxxxxxxxxxxxxx",
        "x......................x",
        "x......................x",
        "x....1.................x",
        "xxxxxxxxxxxxxx.........x",
        "x.....y............9.9.x",
        "x.....y...........xxxxxx",
        "x.....y...........y....x",
        "x.7.3.y.4.6.......y....x",
        "xxxxxxxxxxxx......y....x",
        "x.................y....x",
        "x.................xxxxxx",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x......................x",
        "x.4..5..........2...9..x",
        "xxxxxxxxxxxxxxxxxxxxxxxx"
    ], //1101
    [
        "xxxxxxxxxxxxx",
        "x...........x",
        "x...........x",
        "x.6.1.......x",
        "xxxxxx......x",
        "x...........x",
        "x...........x",
        "xzzzx..xzzzzx",
        "x......y....x",
        "x......y....x",
        "x....x.y...xx",
        "x......y....x",
        "x.9..7.y..8.x",
        "xxxxxxxxxxxxx"
    ], //55
    [
        "xxxxxxxxxxxxx",
        "x...........x",
        "x...........x",
        "x...........x",
        "x...........x",
        "x....6.6....x",
        "x...xxxzzzzzx",
        "x.....y.....x",
        "x..x..y.....x",
        "x.....y...x.x",
        "x.x...y.....x",
        "x.....y.....x",
        "x..8..y..3..x",
        "xxxxxxxxxxxxx"
    ], //0
    [
        "xxxxxxxxxxxxx",
        "x..y........x",
        "x..y........x",
        "x..y..6..5..x",
        "x..x..xzzxzzx",
        "x.....y.....x",
        "x.....y..6..x",
        "xzzx..x..x..x",
        "x........y..x",
        "x........y..x",
        "x..x..x..xzzx",
        "x..y..y.....x",
        "x2.y5.y...9.x",
        "xxxxxxxxxxxxx"
    ], //97
    [
        "xxxxxxxxxxxxxxxxxxxxxxxx",
        "x......................x",
        "x......................x",
        "x.9.................5..x",
        "xxxxxxxxxxxzzzzxxxxxxxxx",
        "x......................x",
        "x......................x",
        "x........xxxxxxxx......x",
        "x......x..........x....x",
        "x......................x",
        "x....x..............x..x",
        "x......................x",
        "x..x..............x....x",
        "x......................x",
        "xx..................x..x",
        "x......................x",
        "x.x...................xx",
        "x......................x",
        "x.9.6.....4.8.4...2.5..x",
        "xxxxxxxxxxxxxxxxxxxxxxxx"
    ], //1816
    [
        "xxxxxxxxx",
        "x4......x",
        "xxx.....x",
        "x......6x",
        "x.....xxx",
        "x.......x",
        "x.3.....x",
        "xxxxx...x",
        "x2......x",
        "xxxxxxxxx"
    ], //74
    [
        "xxxxxxxxx",
        "x..3..3.x",
        "x.xxxxxxx",
        "x3.3.3..x",
        "xxxxxxx.x",
        "x.......x",
        "x.......x",
        "x.......x",
        "x.......x",
        "xxxxxxxxx"
    ], //84
    [
        "xxxxxxxxx",
        "x6......x",
        "xx....5.x",
        "x...xxxxx",
        "x.......x",
        "x.......x",
        "x.......x",
        "xxxxxxx.x",
        "x.9...3.x",
        "xxxxxxxxx"
    ], //102
    [
        "xxxxxxxxx",
        "x.......x",
        "x5...9..x",
        "xx...xx6x",
        "x..3...xx",
        "x..x....x",
        "x.x.xx..x",
        "x.....x.x",
        "x..4....x",
        "xxxxxxxxx"
    ], //68,
    [
        "xxxxxxxxxxxxxxxxxxxxxxxx",
        "x......................x",
        "x......................x",
        "x...x...x.xxxxx.x..x...x",
        "x....x.x..x...x.x..x...x",
        "x.....x...x...x.x..x...x",
        "x.....x...x...x.x..x...x",
        "x.....x...x...x.x..x...x",
        "x.....x...xxxxx.xxxx...x",
        "x......................x",
        "x......................x",
        "x..x....x....x.x.x..x..x",
        "x..x....x....x.x.xx.x..x",
        "x...x..x.x...x.x.xx.x..x",
        "x...x..x.x...x.x.x.xx..x",
        "x....x.x..x.x..x.x.xx..x",
        "x....x.x..x.x..x.x..x..x",
        "x.....x....x...x.x..x..x",
        "x..8...................x",
        "xxxxxxxxxxxxxxxxxxxxxxxx"
    ],
    
];

var goals = [2, 9, 5, 78, 29, 90, 27, 8, 323, 6617, 16679, 1101, 55, 0, 97, 1816, 74, 84, 102, 68, 0];

var diffs = [0, 1, 2, 6, 8, 7, 4, 1.5, 15, 27, 65, 58,11, 9, 18, 26, 7, 7.5, 12, 14, 100];

var nl = [];
for (var i = 0 ; i < diffs.length ; i++) {
    
    nl.push([diffs[i], i]);
}

nl.sort(function(a, b) { return a[0] - b[0]; });

var newgrid = [];
var newgoals = [];

for (var i = 0 ; i < nl.length ; i++) {
    //println(nl[i][1] + " " + nl[i][0]);
    newgrid.push(grid[nl[i][1]]);
    newgoals.push(goals[nl[i][1]]);
}

goals = newgoals;
grid = newgrid;

var cols = [[255, 0, 0], [0, 255, 0], [0, 0, 255], [255, 0, 255], [0, 255, 255], [255, 125, 0], [0, 125, 255], [255, 0, 125], [0, 255, 125], [0, 125, 125]];
cols = [];
var LOW = 100;
var HIGH = 200;
for (var i = 0 ; i < 100000 ; i++) {
    cols.push([LOW + parseInt(Math.random()*(HIGH - LOW), 10), LOW + parseInt(Math.random()*(HIGH - LOW), 10), LOW + parseInt(Math.random()*(HIGH - LOW), 10)]);
}

var blocks = [];
var nums = [];

var numSel = 0;

var Block = function(x, y, t) {
    this.x = x;
    this.y = y;
    this.w = WD;
    this.h = HT;
    this.t = t;
    if (t === undefined) {
        this.t = 0;
    }
};

Block.prototype.draw = function() {
    if (this.t === 2) {
        fill(200, 0, 0);
        rect(this.x + this.w/2, this.y + this.h/2, this.w, this.h / 10);
    }
    else if (this.t === 1) {
        fill(200, 0, 0);
        rect(this.x + this.w/2, this.y + this.h/2, this.w / 10, this.h);
    }
    else {
        fill(50, 50, 50);
        rect(this.x + this.w/2, this.y + this.h/2, this.w, this.h, 12 * (WD / 60));
    }
};

var Num = function(val, x, y, ind) {
    this.n = val;
    this.x = x;
    this.y = y;
    this.w = WD;
    this.h = HT;
    this.ind = ind;
    this.velx = 0;
    this.vely = 0;
    this.falling = true;
    this.speed = 8;
    this.gravity = 0.3;
    this.gs = 10;
    this.dead = false;
};

Num.prototype.draw = function() {
    
    if (!this.dead) {
        this.vely += this.gravity * (HT / 50);
        
        fill(cols[this.n % cols.length][0], cols[this.n % cols.length][1], cols[this.n % cols.length][2], 190);
        if (numSel !== this.ind) {
                fill(cols[this.n % cols.length][0], cols[this.n % cols.length][1], cols[this.n % cols.length][2], 50);
        }
        rect(this.x + this.w/2, this.y + this.h/2, this.w, this.h, 12);
        fill(255, 255, 255);
        textSize(30 * (WD / 80));
        if (this.n < 100) {
            textSize(46 * (WD / 80));
        }
        if (this.n < 10) {
            textSize(56 * (WD / 80));
        }
        textFont(createFont("AvenirNext-Bold"));
        text(this.n, this.x + this.w/2, this.y + this.h/2);
        textFont(createFont("Avenir"));
        
        
        
        
        
        this.velx = 0;
        
        if (this.ind === numSel) {
            if (keys[UP] && !this.falling) {
                this.vely = -this.gs * (HT / 50);
                this.falling = true;
            }
            
            if (keys[RIGHT]) {
                this.velx += this.speed * (WD / 50);
            }
            if (keys[LEFT]) {
                this.velx -= this.speed * (WD / 50);
            }
            
        }
        
    
        this.falling = true;
        
        
        
        
        
        this.x += this.velx;
        
        for (var i = 0 ; i < blocks.length ; i++) {
            
            if (blocks[i].x + blocks[i].w > this.x && blocks[i].x < this.x + this.w && blocks[i].y + blocks[i].h > this.y && blocks[i].y < this.y + this.h && blocks[i].t === 0) {
                if (this.velx > 0) {
                    this.velx = 0;
                    this.x = blocks[i].x - this.w;
                }
                
                if (this.velx < 0) {
                    this.x = blocks[i].x + blocks[i].w;
                    this.velx = 0;
                }
            }
            else if (blocks[i].x + blocks[i].w / 10 > this.x && blocks[i].x < this.x + this.w && blocks[i].y + blocks[i].h > this.y && blocks[i].y < this.y + this.h && blocks[i].t === 1) {
                if (this.velx > 0) {
                    this.x = blocks[i].x + blocks[i].w / 20;
                }
                if (this.velx < 0) {
                    this.x = blocks[i].x - blocks[i].w / 20 - this.w;
                }
                
                this.n = this.n % 10;
            }
            
        }
        
        this.y += this.vely;
        
        for (var i = 0 ; i < blocks.length ; i++) {
            
            if (blocks[i].x + blocks[i].w > this.x && blocks[i].x < this.x + this.w && blocks[i].y + blocks[i].h > this.y && blocks[i].y < this.y + this.h && blocks[i].t === 0) {
                if (this.vely > 0) {
                    //println("DOWN " + frameCount + " " + i);
                    this.vely = 0;
                    this.y = blocks[i].y - this.h;
                    this.falling = false;
                }
                
                if (this.vely < 0) {
                    this.y = blocks[i].y + blocks[i].h;
                    this.vely = 0;
                }
                
                
            }
            else if (blocks[i].x + blocks[i].w > this.x && blocks[i].x < this.x + this.w && blocks[i].y + blocks[i].h / 2 + blocks[i].h / 20 > this.y && blocks[i].y + blocks[i].h / 2 - blocks[i].h / 20 < this.y + this.h && blocks[i].t === 2) {
                if (this.vely > 0) {
                    this.y = blocks[i].y + blocks[i].h/2 + blocks[i].h / 20;
                }
                if (this.vely < 0) {
                    this.y = blocks[i].y + blocks[i].h / 2 - blocks[i].h / 20 - this.h;
                }
                

                this.n = this.n % 10;
            }
        }
        
        
        if (numSel === this.ind) {
            //println(nums[0].vely + " " + nums[1].vely);
        }
        
        if (numSel !== this.ind) {
        
            for (var i = 0 ; i < nums.length ; i++) {
                if (i === this.ind || nums[i].dead) {
                    continue;
                }
                if (this.x + this.w >= nums[i].x && this.x <= nums[i].x + nums[i].w && this.y + this.h >= nums[i].y && this.y <= nums[i].y + nums[i].h) {
                    nums[i].x = (this.x + nums[i].x) / 2;
                    nums[i].y = (this.y + nums[i].y) / 2;
                    

                    if (nums[i].vely > 0 || this.vely > 0) {
                        nums[i].n *= this.n;
                    }
                    else {
                        nums[i].n += this.n;
                    }
                    
                    kabooms.push([this.x, this.y, 0, nums[i].n]);

                    this.dead = true;
                }
            }
        }
        
        
        
        
    }
};


var setLevel = function(l) {
    blocks = [];
    nums = [];
    
    var level = grid[l];
    
    var TOP = 50;
    
    WD = 600 / level[0].length;
    HT = (600 - TOP) / level.length;
    
    for (var i = 0 ; i < level.length ; i++) {
        for (var j = 0 ; j < level[i].length ; j++) {
            if (level[i][j] === 'x') {
                blocks.push(new Block(j * WD, TOP + i * HT));
            }
            else if (level[i][j] === 'y') {
                blocks.push(new Block(j * WD, TOP + i * HT, 1));
            }
            else if (level[i][j] === 'z') {
                blocks.push(new Block(j * WD, TOP + i * HT, 2));
            }
            else if (level[i][j] === '.') {
                
            }
            else {
                nums.push(new Num(parseInt(level[i][j], 10), j*WD, TOP + i*HT, nums.length));
            }
        }
    }
};

var level = 0;//grid.length - 1;

var maxlevel = 0;

var scene = "menu";

var numbs = [];

for (var i = 0 ; i < 40 ; i++) {
    numbs.push([Math.random() * 600, parseInt(Math.random() * 99, 10), 0 + parseInt(Math.random() * 600, 10), Math.random() * 200 + 200]);
}

for (var i = 0 ; i < 600 ; i += 40) {
    numbs.push([i, parseInt(Math.random() * 99, 10), 290 + parseInt(Math.random() * 80, 10), Math.random() * 80 + 80]);
}

setLevel(level);

var instr = ["Click on a number to select it, and move the selected number using the arrow keys.\n\nIf two numbers collide and neither number is jumping, the two numbers' values will be added together.\n\nYour goal in each level is to make each number block equal to the specified \"goal value\" shown at the top of the screen.\n\nPress 'R' to reset a level.", "If two numbers collide and one of the numbers is jumping, the two numbers' values will be multiplied together.", "If a number goes through a red barrier, its value will be taken modulo 10 (i.e. only the last digit of the number will remain).", "No new instructions for this level. Good luck!", "One more reminder: you can select different numbers by clicking on them", "This is the end of the tutorial. Good luck!"];

var show = true;

var draw = function() {
    cursor(ARROW);

    switch (scene) {
        case "play":
            background(255, 255, 255);
            fill(cols[goals[level] % cols.length][0], cols[goals[level] % cols.length][1], cols[goals[level] % cols.length][2], 30);
            rect(300, 300, 600, 600);
            fill(255, 255, 255);
            textSize(120);
            textFont(createFont("AvenirNext-Bold"));
            text(goals[level], 300, 300);
            textFont(createFont("Avenir"));
            
            if (!show) {
            
                for (var i = 0 ; i < blocks.length ; i++) {
                    blocks[i].draw();
                }
                
                var found = false;
                
                for (var i = 0 ; i < nums.length ; i++) {
                    nums[i].draw();
                    
                    if (nums[i].dead === false && nums[i].n === goals[level]) {
                        found = true;
                    }
                    
                    if (mouseX >= nums[i].x && mouseX <= nums[i].x + nums[i].w && mouseY >= nums[i].y && mouseY <= nums[i].y + nums[i].h && !nums[i].dead) {
                        cursor(HAND);
                        if (clicked) {
                            numSel = i;
                        }
                    }
                }
                
                for (var i = kabooms.length - 1 ; i >= 0 ; i--) {
                    stroke(cols[kabooms[i][3]][0], cols[kabooms[i][3]][1], cols[kabooms[i][3]][2], 70);
                    strokeWeight(40);
                    noFill();
                    ellipse(kabooms[i][0], kabooms[i][1], kabooms[i][2], kabooms[i][2]);
                    kabooms[i][2] += 40;
                    
                    if (kabooms[i][2] >= 2000) {
                        kabooms.splice(i, 1);
                    }
                }
                
                noStroke();
                
                if (found) {
                    level++;
                    if (level < instr.length) {
                        show = true;
                    }
                    maxlevel = Math.max(level, maxlevel);
                    setLevel(level);
                }
                
                if (keys[82]) {
                    setLevel(level);
                }
                
                textFont(createFont("AvenirNext-Bold"));
                textSize(30);
                fill(0, 0, 0);
                text("Level " + (level+1), 100, 25);
                text("Goal: " + goals[level], 500, 25);
                if (mouseX >= 230 && mouseX <= 370 && mouseY >= 5 && mouseY <= 45) {
                    cursor(HAND);
                    fill(0, 0, 0, 50);
                    rect(300, 25, 150, 44, 5);
                    textSize(23);
                    fill(255, 255, 255);
                    text("Level Select", 300, 25);
                    if (clicked) {
                        scene = "levels";
                    }
                }
                else {
                    fill(0, 0, 0, 50);
                    rect(300, 25, 140, 40, 5);
                    textSize(20);
                    fill(255, 255, 255);
                    text("Level Select", 300, 25);
                }
            }
            else {
                fill(0, 0, 0);
                textSize(24);
                textFont(createFont("Avenir"));
                textAlign(LEFT, TOP);
                text(instr[level], 30, 100, 540, 600);
                textAlign(CENTER, CENTER);
                textSize(30);
                fill(0, 0, 0);
                textFont(createFont("AvenirNext-Bold"));
                text("Click to Start", 300, 520);
                if (clicked) {
                    show = false;
                }
            }
            
            break;
        case "menu":
            background(255, 255, 255);
            for (var i = 0 ; i < numbs.length ; i++) {
                var TP = 50;
                if (i >= 40) {
                    TP = 200;
                }
                fill(cols[numbs[i][1]][0], cols[numbs[i][1]][1], cols[numbs[i][1]][2], TP);
                rect(numbs[i][0], numbs[i][2], numbs[i][3], numbs[i][3], 12);
                fill(255, 255, 255, TP);
                textFont(createFont("AvenirNext-Bold"));
                textSize(numbs[i][3] / 2);
                text(numbs[i][1], numbs[i][0], numbs[i][2]);
            }
            
            fill(0, 0, 0);
            textFont(createFont("AvenirNext-Bold"));
            textSize(120);
            text("JUMBER", 300, 100);
            textSize(30);
            textFont(createFont("Avenir"));
            text("Number Jumper", 300, 180);
            if (mouseX >= 60 && mouseX <= 240 && mouseY >= 475 && mouseY <= 575) {
                cursor(HAND);
                fill(0, 0, 0, 50);
                rect(150, 525, 200, 120, 5);
                fill(255, 255, 255);
                textSize(46);
                textFont(createFont("AvenirNext-Bold"));
                text("Play", 150, 525);
                if (clicked) {
                    scene = "play";
                }
            }
            else {
                fill(0, 0, 0, 50);
                rect(150, 525, 180, 100, 5);
                fill(255, 255, 255);
                textSize(40);
                textFont(createFont("AvenirNext-Bold"));
                text("Play", 150, 525);
            }

            
            if (mouseX >= 360 && mouseX <= 540 && mouseY >= 475 && mouseY <= 575) {
                cursor(HAND);
                fill(0, 0, 0, 50);
                rect(450, 525, 200, 120, 5);
                fill(255, 255, 255);
                textSize(46);
                textFont(createFont("AvenirNext-Bold"));
                text("Levels", 450, 525);
                if (clicked) {
                    scene = "levels";
                }
            }
            else {
                fill(0, 0, 0, 50);
                rect(450, 525, 180, 100, 5);
                fill(255, 255, 255);
                textSize(40);
                textFont(createFont("AvenirNext-Bold"));
                text("Levels", 450, 525);
                
            }
            
            if (mouseX >= 60 && mouseX <= 240 && mouseY >= 475 && mouseY <= 575) {
                cursor(HAND);
            }
            
            break;
        case "levels":
            strokeWeight(1);
            background(255, 255, 255);
            for (var i = 0 ; i < 40 ; i++) {
                var TP = 50;
                if (i >= 40) {
                    TP = 200;
                }
                fill(cols[numbs[i][1]][0], cols[numbs[i][1]][1], cols[numbs[i][1]][2], TP);
                rect(numbs[i][0], numbs[i][2], numbs[i][3], numbs[i][3], 12);
                fill(255, 255, 255, TP);
                textFont(createFont("AvenirNext-Bold"));
                textSize(numbs[i][3] / 2);
                text(numbs[i][1], numbs[i][0], numbs[i][2]);
            }
            textFont(createFont("AvenirNext-Bold"));
            textSize(80);
            fill(0, 0, 0);
            text("LEVEL SELECT", 300, 75);
            stroke(0, 0, 0);
            line(0, 150, 600, 150);
            noStroke();
            var LC = 6;
            for (var i = 0 ; i < grid.length ; i++) {
                fill(0, 0, 0, 50);
                if (i === maxlevel) {
                    fill(200, 200, 0, 50);
                }
                else if (i < maxlevel) {
                    fill(0, 200, 0, 50);
                }
                var x = i % LC;
                var y = parseInt(i / LC, 10);
                var FAC = 4/5;
                var xx = x * (600 / LC) + (600 / (2 * LC));
                var yy = 150 + (600 / LC) * y + (600 / (2 * LC));
                textSize(40);
                
                if (i <= maxlevel && mouseX >= xx - (600/LC)*FAC/2 && mouseX <= xx + (600/LC)*FAC/2 && mouseY >= yy - (600/LC)*FAC/2 && mouseY <= yy + (600/LC)*FAC/2) {
                    FAC = 9/10;
                    cursor(HAND);
                    textSize(45);
                    if (clicked) {
                        scene = "play";
                        level = i;
                        setLevel(level);
                    }
                }
                rect(xx, yy, (600 / LC) * FAC, (600 / LC) * FAC, 12);
                fill(255, 255, 255, 200);
                textFont(createFont("AvenirNext-Bold"));
                text(i+1, xx, yy);
            }
            break;
    }
    
    clicked = false;

};
