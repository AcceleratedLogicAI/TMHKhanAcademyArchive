//Made By Toby Langfels
//WARNING: VERY DIFFICULT
//You have a very high chance of rage quitting this game.
//Boss fight at the end!!!
{
var levelPass = 0;
var a = 300;
var currentScene;
var subX = 40;
var subY = 560;
var sub;
var playButton = 200;
var credits = 200;
var how = 200;
var back = 200;
var block_size = 32;
var blocks = [];
var player;
var update;
var level_map;
var level = 0;
var levels;
var keys = [];
var txtX = 200;
var txtY = 100;
var txtMove = 0;
var logoX = -250;
var logoY = 200;
var presentsX = -500;
var yodaSpeed = 6;
var dlay = 20;
var px = 54;
var py = 420;
var ex = 400;
var ey = 396;
var pgravity = 0;
var egravity = 0;
var canJump = true;
var frames = 3;
var eHealth = 80;
var pHealth = 80;
var fight = false;
var fit = 300;
var logo = function() {
    fill(255, 102, 0);
    stroke(242, 181, 58);
    strokeWeight(8);
    beginShape();
    curveVertex(logoX + 36,logoY + 65); 
    curveVertex(logoX + 73,logoY - 60); 
    curveVertex(logoX + 67,logoY + 10); 
    curveVertex(logoX + 44,logoY + 84); 
    curveVertex(logoX - 40,logoY + 72); 
    curveVertex(logoX - 70,logoY - 89);
    curveVertex(logoX - 10,logoY - 10);
    curveVertex(logoX - 28,logoY - 145); 
    curveVertex(logoX + 20,logoY - 88); 
    curveVertex(logoX + 25,logoY - 32); 
    curveVertex(logoX + 36,logoY + 11); 
    curveVertex(logoX + 72,logoY - 60); 
    curveVertex(logoX + 67,logoY + 31); /**/
    endShape();
    noFill();
    stroke(0, 0, 0);
    strokeWeight(3);
    arc(logoX + 6, logoY + 38, 75, 75, 55, 125);
    fill(255, 255, 255);
    noStroke();
    rect(logoX - 30, logoY + 29, 20, 15, 0, 5, 20, 20);  
    rect(logoX + 17, logoY + 29, 20, 15, 5, 0, 20, 20);  
    fill(0, 0, 0);
    ellipse(logoX - 20, logoY + 32, 8, 8);  
    ellipse(logoX + 26, logoY + 32, 8, 8);  
    rect(logoX - 30, logoY + 25, 20, 5);  
    rect(logoX + 17, logoY + 25, 20, 5);  
    triangle(logoX + 17, logoY + 25, logoX + 24, logoY + 30, logoX + 11, logoY + 35);
    triangle(logoX - 10, logoY + 25, logoX - 17, logoY + 30, logoX - 1, logoY + 35);
    textSize(40);
    fill(158, 158, 158);
    text("Flash Fire", logoX - 80, logoY + 147); 
    fill(74, 74, 74);
    text("Flash Fire", logoX - 78, logoY + 145); 
};
var keyPressed = function() {
    keys[keyCode] = true;
};
var keyReleased = function() {
    keys[keyCode] = false;
};
var cam = {
    x: 0,
    y: 0,
    };
var win = false;
}

function collide(obj1, obj2) {
    return obj1.x < obj2.x + obj2.w && obj1.x + obj1.w > obj2.x && obj1.y < obj2.y + obj2.h && obj1.y + obj1.h > obj2.y;
}
function Player(x, y) {
    this.x = x;
    this.y = y;
    this.prevX = x;
    this.prevY = y;
    this.w = 15;
    this.h = 15;
    this.gravity = 0;
    this.canJump = false;
    this.health = 25;
}
Player.prototype = {
    display: function() {
        // Draw the Player
        fill(144, 191, 103);
        triangle(this.x + 1, this.y + 2, this.x + 1, this.y + 7, this.x - 4, this.y);
        triangle(this.x + 14, this.y + 2, this.x + 15, this.y + 7, this.x + 19, this.y);
        rect(this.x, this.y, this.w, this.h, 5);
        fill(0, 0, 0);
        ellipse(this.x + 5, this.y + 4, 2, 2);
        ellipse(this.x + 12, this.y + 4, 2, 2);
        strokeWeight(1);
        stroke(0, 0, 0);
        line(this.x + 6, this.y + 8, this.x + 10, this.y + 8);
        noStroke();
        fill(237, 225, 118);
        rect(this.x, this.y + 10, this.w, this.h/3, 4);
        fill(212, 8, 8);
        rect(this.x - 5, this.y - 10, 25, 5);
        fill(0, 207, 14);
        rect(this.x - 5, this.y - 10, this.health, 5);
    },  
    update: function() {
        this.prevX = this.x;
        this.prevY = this.y;
        
        this.y += this.gravity;
        this.gravity += 0.5;
        for(var i = 0; i < blocks.length; i++) {
                
                if(collide(this, blocks[i])) {
                    if (blocks[i].type === 'spike' || blocks[i].type === 'cactus') {
                        this.health -= 1;
                    }
                    if (blocks[i].type === 'lava') {
                        this.health -= 5;
                    }
                    if (blocks[i].type === 'heal' && this.health <= 25) {
                        this.health += 0.5;
                    }
                    if (blocks[i].type === 'troop' && this.health <= 25) {
                        this.health -= 50;
                    }
                }
                
                
            if(collide(this, blocks[i])) {
                this.gravity = 0;
                if(this.prevY < blocks[i].prevY) {
                    this.canJump = true;
                    if(blocks[i].type === "trampoline") {
                        this.gravity -= 17;
                    }
                    if (blocks[i].type === "water") {
                        yodaSpeed = 2;
                    } else {
                        yodaSpeed = 8;
                    }
                }
                this.y = (this.prevY < blocks[i].prevY) ? blocks[i].y - this.h : blocks[i].y + blocks[i].h;
            }
        }
        if(keys[LEFT]) {    
            this.x -= yodaSpeed;
        }
        if(keys[RIGHT]) {
            this.x += yodaSpeed;
        }
        for(var i = 0; i < blocks.length; ++ i) {
                if(collide(this, blocks[i])) {
                    if (blocks[i].type === 'spike' || blocks[i].type === 'cactus') {
                        this.health -= 1;
                    }
                    if (blocks[i].type === 'lava') {
                        this.health -= 5;
                    }
                    if (blocks[i].type === 'heal' && this.health <= 25) {
                        this.health += 0.5;
                    }
                    if (blocks[i].type === 'troop' && this.health <= 25) {
                        this.health -= 50;
                    }
                }
            if(collide(this, blocks[i])) {
                this.x = (this.prevX < blocks[i].prevX) ? blocks[i].x - this.w : blocks[i].x + blocks[i].h;
            }
    }
    if (this.health <= 0) {
        update();
        this.health = 25;
    }

        if (currentScene === 6 && keys[82]){
            update();
            this.health = 25;
        }
        
        if(keys[UP] && this.canJump) {
            this.gravity = -8;
        }
        this.canJump = false;
                
    },
};
    
function Bullet(x, y) {
    this.x = x;
    this.y = y;
}
Bullet.prototype.draw = function() {
    fill(26, 255, 0);
    rect(this.x, this.y, 8, 3, 7);
    this.x += 10;
};
var bullets = [];

function Missle(x, y) {
    this.x = x;
    this.y = y;
}
Missle.prototype.draw = function() {
    fill(255, 0, 0);
    rect(this.x, this.y, 10, 3, 7);
    this.x -= 10;
};
var missles = [];

function yoda(x, y) {
    fill(72, 158, 66);
    rect(x, y, 60, 80, 16);
    triangle(x + 12, y + 15, x, y - 10, x + 31, y);
    triangle(x + 15, y + 15, x + 10, y - 20, x + 29, y);
    fill(0, 0, 0);
    ellipse(x + 50, y + 15, 6, 6);
    stroke(0, 0, 0);
    strokeWeight(2);
    line(x + 45, y + 30, x + 58, y + 30);
    noStroke();
    fill(120);
    rect(x + 78, y + 40, 25, 5);
    rect(x + 78, y + 40, 5, 15);
    fill(245, 235, 125);
    rect(x, y + 40, 60, 41, 5);
    rect(x + 45, y + 45, 30, 10);
    fill(72, 158, 66);
    ellipse(x + 80, y + 50, 10, 10);
}

var blks = {
    'a': color(0),
    'b': color(255, 255, 255),
    'c': color(181, 181, 181),
    'd': color(97, 97, 97),
    'e': color(255, 0, 0),
    'f': color(43, 43, 43),
};
function enemy(s, x, y) {
    noStroke();
    var pixels = [
        "                   aaa",
        "                 aabbbaa",
        "                abbbbbbba",
        "               abbbbbbbbba",
        "               abbbbbbbcca",
        "               aaaaaaaaaaa",
        "               affffffbbba",
        "  a      a     afbfbffbbba",
        " afaaaaaafa    abbfbbbbfbba",
        "affffffffffa  abbfbfbbfbbba",
        "afeeefffffffaaabcbbbcbbbba",
        "aafffffadfddbdbabbdbbbbaaaa",
        "  aaaaa adfddbdbadadbaabbbba",
        "        adfdbbdbbabaabbbbbbfa",
        "         afaaaaaabbbcbbbaffbba",
        "                acccbcccaabffa",
        "                abbbcbbbaabbba",
        "                abbcbcbbaafbba",
        "                accbbbccaaffba",
        "                acccccccabaaa",
        "               abdbbbbbdba",
        "              accbdbabdbcca",
        "             abbbcca accbbba",
        "           aabbbbba   abbbbbaa",
        "          abbbbbbba   abbbbbbba",
        "          aaaaaaaaa   aaaaaaaaa",
        "",
        "",
        "",
        "",

    ];
    for (var i = 0; i < pixels.length; i++) {
        for (var j = 0; j < pixels[i].length; j++) {
            if (pixels[i][j] !== ' ') {
                fill(blks[pixels[i][j]]);
                rect(s * (j + x), s * (i + y), s, s);
            }
        }
    }
}

player = new Player(200, 200);

function Block(x, y, type) {
    this.x = x;
    this.y = y;
    this.w = block_size + 0.5;
    this.h = block_size + 0.5;
    this.type = type;
    this.prevX = x;
    this.prevY = y;
}

Block.prototype.display = function() {
    this.prevX = this.x;
    this.prevY = this.y;
    switch(this.type) {
        case "trunk":
            fill(102, 82, 3);
            rect(this.x, this.y, this.w, this.h);
            stroke(92, 58, 0); 
            line(this.x + 7, this.y + 1, this.x + 7, this.y + 32);
            line(this.x + 14, this.y + 1, this.x + 14, this.y + 32);
            line(this.x + 21, this.y + 1 , this.x + 21, this.y + 32);
            line(this.x + 28, this.y + 1, this.x + 28, this.y + 32);

            noStroke();
        break;
        case "light leaves":
            fill(2, 140, 0);
            rect(this.x, this.y, this.w, this.h);
            fill(13, 112, 0);
            ellipse(this.x + 15, this.y + 15, 2, 2);
            ellipse(this.x + 5, this.y + 5, 2, 2);
            ellipse(this.x + 10, this.y + 20, 2, 2);
            ellipse(this.x + 20, this.y + 20, 2, 2);
            ellipse(this.x + 20, this.y + 5, 2, 2);
            ellipse(this.x + 15, this.y + 10, 2, 2);
        break;
        case "mansion":
            fill(0, 0, 0);
            rect(this.x, this.y, this.w, this.h);
        break;
        case "sand":
            fill(235, 215, 115);
            rect(this.x, this.y, this.w, this.h);
        break;
        case "grass":
            fill(94, 66, 0);
            rect(this.x, this.y, this.w, this.h);
            fill(26, 255, 0);
            triangle(this.x, this.y, this.x, this.y + 13, this.x + 8, this.y);
            triangle(this.x + 32, this.y, this.x + 32, this.y + 13, this.x + 24, this.y);
            triangle(this.x + 8, this.y, this.x + 15, this.y + 13, this.x + 24, this.y);
            fill(217, 181, 128);
            ellipse(this.x + 10, this.y + 5, 3, 3);
            fill(0, 0, 0);
            ellipse(this.x + 20, this.y + 15, 2, 1);
            fill(163, 123, 63);
            ellipse(this.x + 5, this.y + 20, 3, 3);

        break;
        case "dirt":
            fill(94, 66, 0);
            rect(this.x, this.y, this.w, this.h);
        break;
        case "cactus":
            fill(20, 117, 0);
            rect(this.x, this.y, this.w, this.h);
            fill(0, 0, 0);
            rect(this.x + 23, this.y + 1, 4, 1);
            rect(this.x + 22, this.y + 13, 4, 1);
            rect(this.x + 24, this.y + 5, 4, 1);
            rect(this.x + 25, this.y + 8, 4, 1);
            rect(this.x + 23, this.y + 23, 4, 1);
            rect(this.x + 24, this.y + 17, 4, 1);
            rect(this.x + 25, this.y + 20, 4, 1);
            rect(this.x - 3, this.y + 1, 4, 1);
            rect(this.x - 1, this.y + 13, 4, 1);
            rect(this.x - 1, this.y + 5, 4, 1);
            rect(this.x - 3, this.y + 8, 4, 1);
            rect(this.x - 2, this.y + 23, 4, 1);
            rect(this.x - 3, this.y + 17, 4, 1);
            rect(this.x - 1, this.y + 20, 4, 1);
            rect(this.x + 16, this.y + 13, 3, 1);
            rect(this.x + 4, this.y + 13, 2, 1);
            rect(this.x + 17, this.y + 5, 3, 1);
            rect(this.x + 9, this.y + 8, 1, 1);
            rect(this.x + 12, this.y + 23, 1, 1);
            rect(this.x + 6, this.y + 17, 2, 1);
            rect(this.x + 20, this.y + 20, 3, 1);
            rect(this.x + 6, this.y + 5, 3, 1);
            rect(this.x + 13, this.y + 19, 3, 1);
        break;
        case "snow":
            fill(235, 252, 255);
            rect(this.x, this.y, this.w, this.h);
            ellipse(this.x + 4, this.y, 8, 8);
            ellipse(this.x + 12, this.y, 8, 8);
            ellipse(this.x + 20, this.y, 8, 8);
            ellipse(this.x + 28, this.y, 8, 8);
        break;
        case "ice":
            fill(92, 213, 250);
            rect(this.x, this.y, this.w, this.h);
            fill(184, 250, 252);
            quad(this.x + 17, this.y, this.x + 20, this.y, this.x + 13, this.y + 25, this.x + 10, this.y + 25);
            break;
        case "brick":
            fill(94, 94, 94);
            rect(this.x, this.y, this.w, this.h);
            noFill();
            strokeWeight(1);
            stroke(0, 0, 0);
            rect(this.x - 1, this.y, this.w, this.h/2);
            line(this.x + 13, this.y + 17, this.x + 13, this.y + 32); 
            noStroke();

        break;
        case "lava":
            fill(207, 48, 0);
            rect(this.x, this.y, this.w, this.h);
            noFill();
            stroke(255, 41, 41);
            ellipse(this.x + 10, this.y + 5, 3, 3);
            ellipse(this.x + 5, this.y + 20, 3, 3);
            ellipse(this.x + 17, this.y + 15, 3, 3);
            noStroke();
        break;
        case "trampoline":
            fill(168, 168, 168);
            quad(this.x + 5, this.y + 25, this.x + 2, this.y + 25, this.x + 5, this.y + 5, this.x + 9, this.y + 5);
            quad(this.x + 20, this.y + 25, this.x + 23, this.y + 25, this.x + 20, this.y + 5, this.x + 16, this.y + 5);
            fill(4, 0, 255);
            ellipse(this.x + 13, this.y + 5, this.w, 10);
            fill(0);
            ellipse(this.x + 13, this.y + 5, this.w - 8, 5);
        break;
        case "water":
            fill(0, 94, 255);
            rect(this.x + 1, this.y, this.w, this.h);
            noFill();
            stroke(43, 216, 255, 100);
            ellipse(this.x + 10, this.y + 5, 3, 3);
            ellipse(this.x + 5, this.y + 20, 3, 3);
            ellipse(this.x + 17, this.y + 15, 3, 3);
            noStroke();
        break;
        case "spike":
            fill(48, 48, 48);
            triangle(this.x, this.y + 32, this.x + 7, this.y, this.x + 13, this.y + 32);
            triangle(this.x + 13, this.y + 32, this.x + 19, this.y, this.x + 25, this.y + 32);
            fill(130, 130, 130);
            triangle(this.x, this.y + 32, this.x + 6, this.y + 2, this.x + 12, this.y + 32);   
            triangle(this.x + 13, this.y + 32, this.x + 18, this.y + 2, this.x + 24, this.y + 32);   
        break;
        case "heal":
            fill(255, 255, 255);
            rect(this.x, this.y, this.w, this.h);
            fill(145, 0, 0);
            rect(this.x + 12, this.y + 5, this.w - 24, this.h - 10);
            rect(this.x + 5, this.y + 12, this.w - 10, this.h - 24);
            noFill();
            stroke(0, 0, 0);
            rect(this.x + 2, this.y + 3, this.w - 5, this.h - 6);
            noStroke();
        break;
        case "chest":
        fill(133, 73, 0);
        rect(this.x + 1, this.y, this.w, this.h, 5);
        stroke(0, 0, 0);
        line(this.x + 1 ,this.y + 10, this.x + 27, this.y + 10);
        noStroke();
        fill(255, 251, 0);
        rect(this.x + 12, this.y + 7, 5, 7);
        break;
        case "troop":
            fill(255, 255, 255);
            rect(this.x + 7, this.y, this.w - 14, this.h - 15, 25, 25, 5, 5);
            rect(this.x + 12, this.y + 16, 10, 9);
            rect(this.x + 12, this.y + 24, 3, 8);
            rect(this.x + 19, this.y + 24, 3, 8);
            rect(this.x + 10, this.y + 19, 3, 7);
            rect(this.x + 21, this.y + 19, 3, 7);
            fill(0);
            triangle(this.x + 9, this.y + 5, this.x + 15, this.y + 5, this.x + 10, this.y + 9);
            triangle(this.x + 23, this.y + 5, this.x + 17, this.y + 5, this.x + 22, this.y + 9);
            quad(this.x + 9, this.y + 15, this.x + 16, this.y + 10, this.x + 23, this.y + 15, this.x + 16, this.y + 13);
        break;
    }
};
var level_key_index = {
    'b': 'brick',
    'l': 'lava',
    'p': 'player',
    '@': 'portal',
    '_': 'trampoline',
    'w': 'water',
    'i': 'ice',
    't': 'trunk',
    's': 'sand',
    'm': 'mansion',
    'g': 'grass',
    '0': 'snow',
    'd': 'dirt',
    'f': 'light leaves',
    '^': 'spike',
    '+': 'heal',
    'c': 'chest',
    '#': 'cactus',
    '?': 'troop',
    
};
levels = [
    [
    "",
    " fff                                                                  fff",
    "fffff                                                                fffff",
    "fffff                                                                fffff",
    "fffff                                                                fffff",
    " fff                                                                  fff",
    "  t                                                                    t",
    "  t                                                                    t",
    "  t                                                                    t",
    "  t                                                                    t",  
    "  t   p                                                               @t",
    "gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
    
        ],
    [
    "",
    " fff                                                                  fff",
    "fffff                                                                fffff",
    "fffff                                                                fffff",
    "fffff                                                                fffff",
    " fff                                                                  fff",
    "  t                                                                    t",
    "  t                                                                    t",
    "  t                                                                    t",
    "  t                                                                    t",  
    "  t   p    ^^   ^^  ^   ^    ^^^   ^ ^  ^^  ^ ^ ^   ^  ^^^     ^ ^^  @ t",
    "gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
    
        ],
    [
    "",
    " fff                                                                  fff",
    "fffff                                                                fffff",
    "fffff                                                                fffff",
    "fffff                                                                fffff",
    " fff                                                                  fff",
    "  t                                                                    t",
    "  t                                                                    t",
    "  t                                                                    t",
    "  t                                                                    t",  
    "  t   p            l           l      l                              @ t",
    "gggggggggglllggllggggglggllggglllggggglgglgggllgllggglgllglllggglglggglggggg",
    
        ],
    [
    "",
    " fff                                                                  fff",
    "fffff                                                                fffff",
    "fffff                                                                fffff",
    "fffff                                                                fffff",
    " fff                                                                  fff",
    "  t                                +++                                 t",
    "  t                               +   +                                t",
    "  t                              +     +                               t",
    "  t++++++++++++++++++++++++++++++       +++++++++++++++++++++++++++++++t",  
    "  t  p                              ^                                @ t",
    "+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++",
    
        ],
    [
    "",
    " fff                                                                  fff",
    "fffff                                                                fffff",
    "fffff                                                                fffff",
    "fffff                                                                fffff",
    " fff                                                                  fff",
    "  t                                                                    t",
    "  t                                                                    t",
    "  t                                                                    t",
    "  t                                                                    t",  
    "  t   p                                                              @ t",
    "gggggggggggggg____________________________________________gggggggggggggggg",
    
        ],
    [
    "",
    " fff                                                                  fff",
    "fffff                                                                fffff",
    "fffff                                                                fffff",
    "fffff                                                                fffff",
    " fff                                                                  fff",
    "  t                                                                    t",
    "  t                                                                    t",
    "  t                                                                    t",
    "  t                                                                    t",  
    "  t   p                                                              @ t",
    "ggggggggggggggwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwgggggggggggggggg",
        ],
    [
    "",
    " fff                                                                   ",
    "fffff                                                                  ",
    "fffff                                                             b b b b",
    "fffff                                                             bbbbbbb",
    " fff                                                               bbbbb",
    "  t                                                                bbbbb",
    "  t                                                                bbbbbbbbbb",
    "  t                                                                bbbbbbbbbb",
    "  t                                                                bbbbbbbbbb",  
    "  t   p                                                            @bbbbbbbbbb",
    "ggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggddddd",
    
        ],
    [
    "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    "b                                                                  b",
    "b                                                                  bbbbbbbbbbbbbbbbb",
    "b  b          bbbbbb b b bbb b bbb b bbb b bbb b bbb b b                           b",
    "b  b          b                                        l   b       bbbbbbbbbbbbb b b",
    "b             b                                        l       bbb b           b b b",
    "b  b^^^^^^^^^^b                                        l           b           b b b",
    "bllbbbbbbbbbbbb                   b                    l           b           b b b",
    "b                          b              b            l           b           b b b",
    "b                    b                                 l           b           b b b",
    "b   bbbbbbbbbbbbbb                           bllllllllllllllllb    b           b b b",
    "b                                       b    bbbbbbbbbbbbbbbbbb    b           b b b",
    "b                   b                                              b           b b b",
    "b                                          bbbbbbbbbbbbbbbbbbbbbb__b           b b b",
    "b                        b                                         b           b b b",
    "b                                                                  b           b b@b",
    "b                              b             b                     b          b  bbb",
    "b                                            b  b                  b            bb",
    "b_            p                              b  b  b                           b",
    "blllllllbbbbbbbbbbbbbbbbbbbbbbbb       bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    "                               b       b                              ",
    "                               b       b                              ",
    "                               +       +                              ",
    "                               b^^^^^^^b                              ",
    "                               bbbbbbbbb                              ",
        ],
    [
    "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    "b@                                                                           b  b",
    "b       b b b b b b b          bb                                           b  bb",
    "b      b         b   b        bb               b   b   b   b               b  b b",
    "b     b         b     b        b              b b b b b b b b   bbbb      b  b  b",
    "b    b         b       b      bb  b  bbbbb  bb   b   b   b   b              b   b",
    "b   b         b         b      b   b       b                   b        b  b    b",
    "b                        b    bb    b     b                   b b      b        b",
    "bbbb    bbbbbb            b          bbbbb                   b   bbbb     b     b",
    "b      b      b            bbb                              b            b b    b",
    "b     b        b                     b p b                    bbbbbbbbbbb   b   b",
    "b    b             bbbbbbbbbbbbbb   bbbbbbb   bbbbbbbbbbbbbbb          b     b  b",
    "b bb b                          b  b       b  b                   b       b   llb",
    "b  b  b                        b  b         b  b                 b       b      b",
    "b   b  bb     bbbbbb        bbb  b           b                  b       b       b",
    "b    b              b                                       bbbbbbbbbbb         b",
    "b     bb     b       b    bbbbbbb              bbbbbb                  b        b",
    "b        b    b          b       b  bbbbbbbb  b      b          b       b       b",
    "b         b  b          b         b          b        bbbbb              b      b",
    "b_                     b           b        b                                  _b",
    "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        ],
    [
    "                 bb",
    "                 bb",
    "                 bb",
    "                 bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    "                 bb                                                      b",
    "                 bb                                                      b",
    "                 bb                                                      b",
    "                 b                                                       b",
    "                 l                                                       b",
    "                 l p     ^^^^ ^^^^ ^^^^ ^^^^ ^^^^ ^^^^ + ^^^^ ^^^^ ^^^^ ^b      ",
    "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb bbbbbbbbb",
    "b@               bbbb                                                 b b",
    "bb               bbbb                                                 b b",
    "b  b             bbdb                                                 b d",
    "b     b             b                                                 b b",
    "b         l  d   bd b                                                 b d",
    "b                db                                                   d b",
    "b^^^^^^^^^^^^^^^^ddbb                                                   d",
    "dddddddddddddddddbddbddddddddddddddddddddddddddddddddddddddddddddddddddddddddbddd",
    "dww",
    "ddw",
    "d w",
    "d w",
    "d w",
    "dwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwdddddddddddddddddddd",
    "ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
        ],
    [
        
    "b                                                 b                         b       ",
    "b                                                 b                         b       ",
    "b                                                 b                         b       ",
    "b                                                 b                         b       ",
    "b                                                 b                         b       ",
    "b                                                 b                         b       ",
    "b                                                 b                         b       ",
    "b                                                 b                         b       ",
    "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb                         bbbbbbbb",
    "b           b     b     b     b                                                    @",
    "b        b  b  b  b  b  b  b  b   bb       b                               b b b b b",
    "b        b  b  b  b  b  b  b  b    b   b      bbb                          bbbbbbbbb",
    "b        b  b  b  b  b  b  b  b   bbb           b                            bbbbb",
    "b        b  b  b  b  b  b  b  b    b            b                            bbbbb",
    "b        b  b  b  b  b  b  b  b   bb            b                            bbbbb",
    "b        b  b  b  b  b  b  b  b    b            b                            bbbbb",
    "b        b  b  b  b  b  b  b  b   bb            b                            bbbbb",
    "b        b  b  b  b  b  b  b  b    b            b_              _            bbbbb",
    "b p      b     b     b     b      bb           ^bllllllllllllllllllllllllllllbbbbb",
    "bbbbbbb__bbbb__bbbb__bbbb__bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        ],
    [
    "      fff                                                             fff", 
    "     fffff                                                           fffff", 
    "     fftff                                                           fftff", 
    "      ftf                                                             ftf", 
    "       t                                                               t", 
    "       t  l    l+      ^   ^   ^   ^   ^   ^   ^   ^   ^   ^   ^   ^  @t", 
    "sssssssslsss  sssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssl",
    "        lb                                                                    bl",
    "        lb b b b b b b                                                         bl",
    "        lb             b                                                      bl",
    "        lb                 b                                                  bl",
    "        lb                     b                                              bl",
    "        lb                        b                                           bl",
    "        lb                                                                    bl",
    "        lb                       bbl                                          bl",
    "        lb                bb lbl                                              bl",
    "        lb                                                                    bl",
    "        lb            lblb                                                     bl",
    "        lb                 lbl                                                bl",
    "        lb                     lbl                                            bl",
    "        lb                        lbl                                         bl",
    "        lb                            lbl                                     bl",
    "        lb                               lbl                                  bl",
    "        lb                                   +lbl                             bl",
    "        lb                                         lbl                        bl",
    "        lb                                             wbw                    bl",
    "        lb                                                 lbl                bl",
    "        lb                                                     lbl            bl",
    "        lb                                                        lbl         bl",
    "        lb                                                            lbl     bl",
    "        lb                                                              b     bl",
    "        lb                                                               b    bl",
    "       llb                                                                 p  bll",
    "ddddddlllbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbllld",
        ],
    [
    "s                                                                       s",
    "s                                                                       s",
    "s                    #     #   #   #          #         #               s",
    "s#  p     #          #     #   #   #   #   #  #         #               s        @",
    "sssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss  ssssssssssss ss",
    "sssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss  ssssssssssss ss",
    "sss                                   ssssss                         ssssssssssss ss",
    "sss  sssssssssssssssssssssssssssssss  ssssss  ssssss###s#s#s##s##ssssssssssssssss  s",
    "sss  sssssssssssssssssssssssssssssss  ssssss  sssssssssssssssssssssssssssssssssss  s",
    "sss  ssss                     ssssss  ssssss                sss                ss_ s",
    "sss  sss     sssssssss sssssssssssss  ssssssssss###s##ssss  ssssssssssssssssssssss s",
    "sss  ssss     ssssss         sssssss  ssssssssssssssssssss  sssssssss          sss s",
    "sss  sss     sssssss         sssssss  ssssssssssssssssssss  ssssssss  ssss     sss s",
    "sss  ssss     ssssss         sssssss                        sssssss  ssss      sss s",
    "sss  sss     sssssss         sssssss_sss##s#ss#s#ss#ss#sssssssssss  ssss       sss s",
    "sss  ssss     ssssss         sssssssssssssssssssssssssssssssssss   sssss       sss s",
    "ss+          sssssss                                              ssssss           s",
    "ssssssssssssssssssssssssssssss################################ssssssssssssssssssss_s",
        ],
    [
    "   www",
    "   wdw                                                 g",
    "   wdw                                                 d",
    "   wdw                                                 d",
    "   wdwwwwg                                           @ d",
    "   wdddddd  ggggggglgglglgglgglgglggglgglgglggglglgggggdgg",
    "   wd      gd",
    "   wd    ggd",
    "   wd   gdw",
    "   wd    dw",
    "   wd   gdw",
    "   wd    dw",
    "   wd   gdw",
    "   wd    dw",
    "   wd   gdw",
    "   wd    dw",
    "   wd   gdw",
    "   wd    dw",
    "   wd   gdw",
    "   wd    dw",
    "   wd   gdw",
    "   wd    dw",
    "   wd   gdw",
    "   wd   pdw",
    "   wdlgggdw",
    "gwwwwwwwwwwwwwwwwwwwwwwwwwwwg",
    "ddddddddddddddddddddddddddddd",
        ],
    [
    " fff                 fff                                           fff",
    "fffff               fffff                                         fffff",
    "fftff               fftff                                         fffff",
    " ftf                 ftf                                           fff",
    "  t                   t                                             t",
    "  tp    ^   ^   ^   ^ t                                             t", 
    "ggdgggggggggggggggg ggggggggggggggg gggggggg  ggggggggggggggggggggggddd",
    "                  d d             d d      d           d              d",
    "                  d d             d d      ddddddddddd dddddddddddddddd",
    "                  d d             d d                d d    d         l",
    "                  d d             d ddddldldldldldlddd d   d  ddddd @ l",
    "                  d d             d ddl             dd d  d  d     dwwwwwwwwwwwwwwww",
    "d                 d d             d d  d  ddddddddd dd ddd  d",
    "ddddddddddddddddddd dddddddddddddd  d  d  d       d dd     ddddddddd",
    "   d        d     d             dd _d  d  d       d d dddddll       d",
    "   d dddddd d     d             dd d   d  d       d d     d   dddd   d",
    "   d d    d d     ddddddddddddd dd d   d  d       d ld   d   d    d   d",
    "   d d    d ddddddddddddddddddd dd ddddd  d       d   ddd   d      d   d",
    "   d d    d                 ddd dd        d       d        d        d   d",
    "   d d    d                     dd_ddddddld       d__dddddd          d  d",
    " ddd dddddd_dddddddddddddddddddddddddddddddddddddddddddddddddddd  ddddd d",
    " d   d                                  d                               d",
    " d d dddddddddddddldddddddddddddddddddddd                      d  ddddddd",
    " d d              l                     d        d                l",
    " d d d            l                     d                  d      l",
    " d ddddlllldddddllllldddddddddddddddddddd      d                  l",
    " d                                                       d        l",
    " d^dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd"
        ],
    [
    "w",
    "w",
    "w                                                                                 wwwwwwwwwww",
    "w                                                                                 wdddddddddd",
    "w  p                                                                              wd",
    "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww    wd",
    "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddw    wd",
    "w                                                                 dddddddddddw    wd",
    "w                                                                   dddddddddw    wd",
    "w                     d   d   d    d   d   d   dwwwwwwwwwwwwwwwww      ddddddw    wd",
    "w                 d                             ddddddddddddddddw       dddddw    wd",
    "w             d                                                 w       @ddddw    wd",
    "w         d                                                   dwwwwwwwwwwwwddw    wd",
    "w     d                                                        dddddddddddd       wd",
    "wd                                                                          dw    wd",
    "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
    "ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
    "",
    "",
    "",
        ],
    [
    "                          mmmmmmmmmm",
    "                          mmmmmmmmmm",
    "                          mmmmmmmmmm",
    "                          mmmmmmmmmm",
    "                          mmmmmmmmmm",
    "                          mmmmmmmmmm",
    "0000                      mmmmmmmmmm",
    "000000                    mmmmmmmmmm",
    "00000000                  mmmmmmmmmm",
    "000000000                 mmmmmmmmmm",
    "000000000                 mmmmmmmmmm",
    "000000000                 mmmmmmmmmm",
    "000000000    p            @mmmmmmmmm",
    "iiiiiiiiiiiii00000000000000000000000",
        ],
    [
    "m                                                  m",
    "m                                                  m",
    "m                                                  m",
    "m                                                  m",
    "m@?   ?    ?   ?   ?   ?       ?   ?       ?       m",
    "mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm  mm",
    "m                                                m m",
    "m                                               m  m",
    "m    ?     ?  ?   ?   ?  ?     ?   ?   ?       m   m",
    "mm  mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm",
    "m m                                                m",
    "m  m                                               m",
    "m   m     ?    ?       ?  ?        ?  ?    ?       m",
    "mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm   mm",
    "m                                                m m",
    "m                                               m  m",
    "m?  p       ?      ?   ?       ?   ?       ?   m   m",
    "mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm",
        ],
    [
    "",
    "",
    "",
    "",
    "",
    "",
    " ddddd",
    " d   d",
    " d p d",
    "dddddddd",
        ],
    ];
var txt = [
    "Get to the portal",
    "Dodge the spikes",
    "Oh, and the lava takes off a LOT of health",
    "These things heal you",
    "And these are bouncy :)",
    "Water slows you down...a lot",
    "Have fun...is that a castle over there?",
    "",
    "Dang, where is that portal?",
    "",
    "The end of the castle is just ahead",
    "Oh no, more lava",
    "That's a cactus. Very sharp!!!",
    "Everyone's favorite obstacle :D",
    "Finally, flat land again",
    "Cross the lake",
    "Now it is winter time, but you've made it.",
    "The storm trooper mansion. Don't get caught.",
    "",
        ];
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{     
var scene5 = function() {
    currentScene = 5;
    var mand = function() {
        scale(1.5);
        noStroke();
        for (var i = 0; i < 600; i++) {
            fill(i + 255, -i + 255, i/3);
            rect(0, i, 600, 2);
        }
        fill(255, 251, 0);
        ellipse(130, 123, 250, 250);
        fill(87, 45, 0);
        noStroke();
        beginShape();
        curveVertex(300, 200);
        curveVertex(241,  233);
        curveVertex(327,  136);
        curveVertex(278,  153);
        curveVertex(263,  114);
        curveVertex(218, 262);
        curveVertex(132, 100);
        endShape();
        fill(36, 36, 36);
        rect(123, 250, 152, 189, 50, 50, 0, 0);
        quad(158, 264, 119, 260, 80, 400, 120, 400);
        quad(242, 264, 281, 260, 316, 400, 278, 400);
        fill(56, 56, 56);
        rect(146, 169, 108, 18);
        rect(150, 131, 100, 116, 300, 300, 0, 0);
        quad(150, 247, 188, 258, 214, 258, 250, 247);
        fill(0, 0, 0);
        rect(192, 168, 18, 90);
        rect(150, 168, 100, 9);
        triangle(208, 174, 251, 176, 209, 187);
        triangle(208, 174, 149, 176, 209, 190);
        fill(41, 41, 41);
        rect(194, 131, 14, 37, 3, 3, 0, 0);
        arc(150, 246, 70, 80, 271, 374);
        arc(250, 246, 70, 80, 166, 270);
        fill(92, 92, 92);
        rect(124, 260, 150, 121, 8);
        fill(31, 22, 0);
        arc(131, 322, 73, 148, 180, 287); 
        arc(270, 322, 73, 148, -108, 0); 
        pushMatrix();
        fill(31, 22, 0);
        rotate(-25);
        rect(71, 489, 56, 20);
        rotate(35);
        rect(139, 374, 56, 20);
        rect(185, 222, 60, 60, 15);
        rect(255, 256, 60, 60, 15);
        rotate(-23);
        rect(59, 331, 60, 60, 15);
        rect(131, 301, 60, 60, 15);
        popMatrix();
        fill(31, 22, 0);
        ellipse(258, 309, 15, 30);
        ellipse(142, 309, 15, 30);
        quad(200, 385, 149, 364, 200, 348, 252, 362);
        pushMatrix();
        rotate(38);
        fill(0, 0, 0);
        rect(346, 45, 20, 200, 15);
        fill(163, 163, 163);
        rect(348, 168, 16, 5);
        rect(348, 188, 16, 5);
        rect(348, 148, 16, 5);
        rect(348, 128, 16, 5);
        rect(348, 108, 16, 5);
        fill(0, 0, 0);
        rect(354, 98, 5, 100);
        popMatrix();
        scale(1);
        text("You Died", 10, 80);
    };
    if (pHealth <= 0) {
        mand();
        scale(1);
    } else if (eHealth <= 0 && win === true) {
        noStroke();
        fill(0, 102, 204);
        rect(0, 0, 600, 600);
        fill(217, 190, 37);
        textSize(130);
        text("YOU WIN", 10, 100);
        arc(300, 200, 200, 400, 0, 180);
        rect(270, 300, 60, 200);
        ellipse(300, 500, 170, 50);
        stroke(217, 190, 37);
        strokeWeight(10);
        noFill();
        ellipse(200, 270, 100, 130);
        ellipse(400, 270, 100, 130);
        if (levelPass >= 17) {
            fill(240, 217, 40);
            ellipse(300, 300, 30, 30);
        }
    } else {
        dlay++;
    background(23, 23, 23);
    fill(64, 37, 0);
    stroke(36, 18, 0);
    strokeWeight(5);
    rect(-5, 500, 611, 100);
    noStroke();
    fill(255, 0, 0);
    rect(px - 10, py - 40, 80, 7, 5);
    fill(38, 255, 0);
    rect(px - 10, py - 40, pHealth, 7, 5);
    yoda(px, py);
    fill(255, 0, 0);
    rect(ex + 40, ey - 30, 80, 7, 5);
    fill(38, 255, 0);
    rect(ex + 40, ey - 30, eHealth, 7, 5);
    noFill();
    enemy(4, ex/4, ey/4);
    if (fight === true) {
        fill(255, 0, 0, fit);
        textSize(100);
        textFont(createFont("Times New Roman"));
        text("FIGHT!", 138, 183);
        fit -= 2;
        py += pgravity;
        pgravity += 0.8;
        if (py >= 420) {
            py = 420;
        }
        if (py >= 420) {
            canJump = true;
        } else {
            canJump = false;
        }
        if (keys[38] && canJump === true) {
            canJump = false;
            pgravity = -20;
        }
        if (keys[32] && dlay >= 20) {
            bullets.push(new Bullet(px + 102, py + 40));
            dlay = 0;
        }
        for(var i = 0; i < bullets.length; i++) {
            bullets[i].draw();
            if (bullets[i].x >= 700) {
                bullets.splice(i, 1);
            }
        }
        for(var i = 0; i < bullets.length; i++) {
            if (bullets[i].x >= 420 && bullets[i].x <= 543 && bullets[i].y >= ey && bullets[i].y <= ey + 100) {
                eHealth -= 2;
                bullets.splice(i, 1);
            }
        }
        ey += egravity;
        egravity += 0.8;
        if (ey >= 395) {
            ey = 395;
        }
        if (ey >= 395) {
            canJump = true;
        } else {
            canJump = false;
        }
        frames ++;
        if (frames%(random(0, 1000)) <= 3 && canJump === true) {
            canJump = false;
            egravity = -20;
        }
        if (frames%(random(0, 100)) <= 1) {
            missles.push(new Missle(ex - 10, ey  + 39));
        }
        for(var i = 0; i < missles.length; i++) {
            missles[i].draw();
            if (missles[i].x <= -200) {
                missles.splice(i, 1);
            }
        }
        for(var i = 0; i < missles.length; i++) {
            if (missles[i].x >= 50 && missles[i].x <= 110 && missles[i].y >= py && missles[i].y <= py + 80) {
                pHealth -= 2;
                missles.splice(i, 1);
            }
        }
    } else {
        textFont(createFont("times"));
        textSize(73);
        fill(255, 255, 255);
        text("BOSS FIGHT", 80, 100);
        fill(255, 38, 0);
        textSize(50);
        text("STOP READ THIS", 80, 170);
        stroke(0, 0, 0);
        strokeWeight(10);
        fill(255, 222, 74);
        rect(200, 516, 200, 70, 14);
        if (mouseX >= 200 && mouseX <= 400 && mouseY >= 516 && mouseY <= 586){
            rect(190, 510, 220, 80, 14);
            if (mouseIsPressed) {
                fight = true;
            }
        }
        textSize(50);
        fill(0, 0, 0);
        text("Fight", 239, 565);
        fill(72, 255, 0);
        textSize(20);
        text("Hold space to fire and use the up arrow\nkey to jump. Try to dodge the enemy fire\nand kill the storm trooper. Be aware of\nyour health bar as you fight.", 120, 200);
        fill(255, 0, 0);
        textSize(20);
        text("IF YOU DIE, YOU LOSE AND HAVE\nTO START THE WHOLE GAME OVER!!!", 120, 295);
    }
    }
    
    

};
var portal = {
    x: 0,
    y: 0,
    w: 32, 
    h: 32,
    display: function() {
        fill(255, 241, 38, 50);
        for (var i = 0; i < 10; i ++) {
            ellipse(this.x + 16, this.y + 16, 4*i, 4*i);
        }
        if(collide(this, player)) {
            levelPass ++;
            if(level === 17) {
                scene5();
                level++;
            } else {
                level ++;
                update();
                player.health = 25;
            }
            
        }
    },
};
update = function() {
    blocks = [];
    level_map = levels[level];
        for(var i = 0; i < level_map.length; ++ i) {
        for(var j = 0; j < level_map[i].length; ++ j) {
            switch(level_key_index[level_map[i][j]]) {
                case "player":
                    player.x = 15/2 + j * block_size;
                    player.y = 15/2 + i * block_size;
                break;
                case "portal":
                    portal.x = 15 / 2 + j * block_size;
                    portal.y = i* block_size;
                break;
                default:
                    if(level_map[i][j] !== " ") {
                        blocks.push(new Block(j * block_size, i * block_size, level_key_index[level_map[i][j]]));
                    }
            }
        }
        }
};
var scene1 = function() {
    sub = false;
    noStroke();
    currentScene = 1;
    background(20, 20, 20);
    fill(255, 255, 255);
    ellipse(300, 250, playButton + 30, playButton + 30);
    ellipse(450, 450, how + 30, how + 30); 
    ellipse(150, 450, credits + 30, credits + 30);
    textSize(60);
    fill(119, 120, 91);
    text("The Adventures of\n       Baby Yoda", 40, 60);
    fill(28, 166, 18);
    text("The Adventures of\n       Baby Yoda", 43, 58);
    fill(0, 0, 0);
    ellipse(300, 250, playButton, playButton);
    ellipse(450, 450, how, how);
    ellipse(150, 450, credits, credits);
    fill(4, 54, 0);
    textSize(70);
    text("Play", 227, 274);
    textSize(50);
    text("Credits", 67, 469);
    textSize(70);
    text("How", 378, 469);
    fill(9, 128, 0);
    text("Play", 231, 272);
    textSize(50);
    text("Credits", 70, 467);
    textSize(70);
    text("How", 380, 467);
        noStroke();
        beginShape();
        fill(255, 140, 0);
        stroke(255, 140, 0);
        curveVertex(29, 510);
        curveVertex(20, 579);
        curveVertex(20, 560);
        curveVertex(30, 570);
        curveVertex(35, 531);
        curveVertex(45, 568);
        curveVertex(53, 544);
        curveVertex(59, 580);
        curveVertex(45, 590);
        curveVertex(26, 583);
        curveVertex(18, 579);
        curveVertex(5, 595);
        endShape();
        noFill();
        strokeWeight(5);
        stroke(255, 119, 0);
        ellipse(subX, subY, 60, 60);
        pushMatrix();
        translate(100, 500);
        rotate(-35);
        textSize(140);
        textFont(createFont("TaHoma"));
        fill(random(0, 200), random(0, 200), random(0, 200));
        text("EXTREME", -40, 0);
        popMatrix();
        textFont(createFont("Arial"));
    if (dist(mouseX, mouseY, 300, 250) < playButton/2) {
        playButton = 200;
    }else{ 
        playButton = 175;
    }
    if (dist(mouseX, mouseY, subX, subY) < 30) {
        sub = 1;
    } else { 
        sub = 0;
    }
    
    noStroke();
    noFill();
    if (sub === 1) {
    fill(255, 255, 255);
    triangle(30, 533, 50, 533, 40, 548);
    rect(5, 513, 70, 20);
    fill(0);
    textSize(15);
    text("Subscribe", 6, 528);
    }
    
   
if (dist(mouseX, mouseY, 150, 450) < credits/2) {
        credits = 200;
    }else{ 
        credits = 175;
    }
if (dist(mouseX, mouseY, 450, 450) < how/2) {
        how = 200;
    }else{ 
        how = 175;
    }    
};
var scene2 = function() {
    currentScene = 2;
    background(20, 20, 20);
    fill(255, 255, 255);
    ellipse(300, 450, back + 30, back + 30);
    fill(0, 0, 0);
    ellipse(300, 450, back, back);
    fill(6, 84, 0);
    textSize(40);
    text("¦    How    ¦", 206, 42);
    text("-------------", 216, 60); 
    fill(13, 189, 0);
    text("¦    How    ¦", 208, 40);
    text("-------------", 218, 58); 
    fill(4, 54, 0);
    text("Back", 255, 459);
    fill(7, 110, 0);
    text("Back", 257, 457);
    textSize(34);
    fill(46, 173, 0);
    text(" Use the arrow keys to move Yoda\nthrough the world. Avoid lava, cacti,\n storm troopers and spikes. Health\n blocks heal you  slowly. Press R to\nrestart the level. Defeat the boss at\n        the end to win the game.", 34, 92);
    noStroke();
    if (dist(mouseX, mouseY, 300, 450) < back/2) {
        back = 200;
    } else {
        back = 175;
    }
};
var scene3 = function() {
    currentScene = 3;
    background(20, 20, 20);
    fill(255, 255, 255);
    ellipse(300, 450, back + 30, back + 30);
    fill(0, 0, 0);
    ellipse(300, 450, back, back);
    fill(6, 84, 0);
    textSize(40);
    text("¦   Credits   ¦", 190, 42);
    text("-------------", 216, 60); 
    fill(13, 189, 0);
    text("¦   Credits   ¦", 190, 40);
    text("-------------", 218, 58); 
    fill(4, 54, 0);
    text("Back", 255, 459);
    fill(7, 110, 0);
    text("Back", 257, 457);
    textSize(38);
    fill(46, 173, 0);
    text("Me, Myself, and I.", 142, 100);
    if (dist(mouseX, mouseY, 300, 450) < back/2) {
        back = 200;
    } else {
        back = 175;
    }

};
var torch = function(tx, ty) {
    scale(1);
    fill(196, 167, 0);
    triangle(tx, ty, tx - 7, ty - 30, tx + 7, ty - 30);
    ellipse(tx, ty - 4, 7, 7);
    fill(255, 85, 0, 150);
    triangle(random(tx - 2, tx + 2), random(ty - 50, ty - 60), tx - 7, ty - 30, tx + 7, ty - 30);
    triangle(random(tx + 5, tx + 9), random(ty - 42, ty - 45), tx - 7, ty - 30, tx + 7, ty - 30);
    triangle(random(tx - 5, tx - 9), random(ty - 37, ty - 43), tx - 7, ty - 30, tx + 7, ty - 30);
    fill(168, 59, 0, random(0, 50));
    ellipse(tx, ty - 40, 30, 30);
    fill(168, 59, 0, random(0, 50));
    ellipse(tx, ty - 40, 50, 50);
    fill(168, 59, 0, random(0, 50));
    ellipse(tx, ty - 40, 70, 70);
    fill(168, 59, 0, random(0, 50));
    ellipse(tx, ty - 40, 90, 90);
    fill(168, 59, 0, random(0, 50));
    ellipse(tx, ty - 40, 110, 110);
};
var scene4 = function() {
    currentScene = 4;
    noStroke();
    if (level <= 6) {
    background(0, 107, 143);
    } else if (level > 6 && level < 11) {
        background(0, 0, 0);
        torch(300, 120);
        torch(300, 480);
        torch(75, 300);
        torch(525, 300);
    } else if (level >= 11 && level < 17) {
        background(0, 107, 143);
    } else if (level >= 17) {
        background(33, 33, 33);
        win = true;
    }
    cam.x = lerp(cam.x, width/2-20/2 - player.x, 0.1);
    cam.y = lerp(cam.y, height/2-20/2 - player.y, 0.1);
    pushMatrix();
    translate(cam.x, cam.y);
    for(var i = 0; i < blocks.length; ++ i) {
        blocks[i].display();
    }
    player.display();
    player.update();
    portal.display();
    popMatrix();
};
var logoScene = function() {
    currentScene = 6;
    background(105, 46, 46);
    logo();
    fill(181, 181, 181);        
    text("Presents", presentsX - 2, 392);
    fill(84, 84, 84);
    text("Presents", presentsX, 390);
    logoX += 7;
    presentsX += 10;
    if (logoX >= 700) {
        scene1();
    }
};

mousePressed = function() {
    if (currentScene === 1 && dist(mouseX, mouseY, 450, 450) < how/2) {
        scene2();
    }
    if (currentScene === 1 && dist(mouseX, mouseY, 150, 450) < credits/2) {
        scene3();
    }
    if (currentScene === 1 && dist(mouseX, mouseY, 300, 250) < playButton/2) {
        scene4();
    }
    if (currentScene === 2 && dist(mouseX, mouseY, 300, 450) < back/2) {
        scene1();
    }
    if (currentScene === 3 && dist(mouseX, mouseY, 300, 450) < back/2) {
        scene1();
    }
    if (currentScene === 1 && dist(mouseX, mouseY, subX, subY) < 30) {
        println("https://www.khanacademy.org/computer-programming/flash-fires-subpage/5533288566833152");
    }
};
update();

draw = function() {
    if (currentScene === 1) {
        scene1();
    }
    if (currentScene === 2) {
        scene2();
    }
    if (currentScene === 3) {
        scene3();
    }
    if (currentScene === 4) {
        scene4();
    }
    if (currentScene === 5) {
        scene5();
    }
    if (currentScene === 6) {
        logoScene();
    }
    if (currentScene === 4 && keys[82]){
        update();
    }
    if (logoX >= 700){
    fill(105, 46, 46, a);
   rect(-1, -1, width, height);
   a -= 2;
}
    if (currentScene === 4) {
       fill(255, 251, 0);
    textSize(20);
    text (txt [level], 10, 100);
    }
};
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}

scene1();
