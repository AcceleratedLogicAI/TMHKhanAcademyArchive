
/*
    Superhot KA
    November 2021
    
    NOTE: you may need to restart
    the program to get the font working.
    
    *CREDIT*: to the aptly named Superhot Team
    for making the original Off-KA game.
    
    i don't know what to else say here. I feel like I should,
    but I have very few comments on... anything really. 
    
    in lieu of better content, I'll just say this:
    this was supposed to be released about 2 weeks ago.
    the first week I was too busy, the second I took a break.
    so here we are! better late than never says I.
    
    oh, I was able to complete the whole tutorial in 18.5 seconds >:D
    rollmark360 beat me at 17 seconds :D
    
*//**
    let's see how it feels to be mango:
    
    sub pls i beg u
    https://www.khanacademy.org/computer-programming/levis-sub-page/6272917622194176
    
    lol feels great! I wish I was a comedian

**/





// setup functions     {

var treb = createFont("trebuchet MS");


// i am a genius!!
// so is Tachyon whose code gave me hints lol
// sets up a basic PFont instance
var mono = createFont("monospace");
// set up properties to have fallbacks
mono.css = "normal normal normal 20px/27px \"monaco\", monspace";

// enables sub-pixel rendering
smooth();

noiseSeed(undefined);
frameRate(60);
cursor(CROSS);

// }


var scores = ([
    ["Levi F.", 4578],
    ["The Lich King", 32854],
    ["Blank Expression", 16179],
    ["NL #Midsane", 15989],
    ["Patamatic", 4641],
    ["Ibraheem Ahmed", 5863],
    ["JSCoder", 8491],
    ["eerie_wolf", 8250],
    ["Carsten", 10037],
    ["Tator", 8336],
    ["werto2", 5413],
    ["coconut_man", 11064],
    ["Kendra Walters", 45311],
    ["Petah Man 73", 6348],
    ["Cowboi's Fan", 16983],
    ["Psychic Fox", 6105],
    ["Electric Dolphin", 4233],
    ["Mr. Winston", 25553],
    ["eඞ", 12353],
    ["choco", 5028],
    ["Ram Izach Simbre", 19262],
    ["BROLMIGHT", 46765],
    ["Loki", 20575],
    ["TheBigPotatoe", 53893],
    ["Baconator", 7858],
    ["OrangesAreCool", 32379],
    ["BD Coding", 7742],
    ["R.S.T.", 15570],
    ["THE CHICKEN LORD", 29387],
    ["170884", 10317],
    ["Vector Ninja", 48140],
    ["Prof. Wordsandwhich", 21276],
    ["SXB", 15544],
    ["Willy", 4716],
    ["JOSEPHISREBELLING", 6602],
    ["StormyHugo426", 10187],
    ["vkomm1", 5353],
    ["Legolordoftherings", 5372],
    ["Art Guy", 9989],
    ["Mine3000", 5791],
    ["RandomCoder", 4513],
    ["FundaysWithFox", 6128],
    ["Ganoojjee", 16000],
    ["TMH", 61089],
    ["CanonRouge24", 4094],
    ["noob text", 20665],
    ["depulachu", 22130],
    ["RJR", 6504],
    ["Fortune Cookie", 35774],
    ["TheDoughSmith", 5414],
    ["In Saen", 5974],
    [":/", 5981],
    ["Zachary K.", 10422],
    //["", ],
    
]).sort(function(a, b) { return a[1] - b[1]; });


// global variables    {
var keys = [], autoKeys = [], pBullets = [], eBullets = [], e = [], level = [], items = [], parts = [], txts = [], cache = [];


// scenes
var page, game, catchphrase, outro, win, menu, gameStatic;

var title = ["SUPER", "HOT"];
var outros = ["rebooting..."];
var menuText = "︎";
var messages = [
    "you're finally out.\ncool, isn't it?",
    "yeah. how long was I in?",
    "about 4 hours",
    "felt like minutes.",
    "everyone says that.\nwhat did you get?",
    "idk. a bunch of random stuff.\nthe developer is terrible at levels",
    "definitly lol",
];
var mtimer = 0, mind = 0, mdlay = -1;


var p = {}, bs = 50, press = false, latePress = false, elevator = {}, trans = 255, runTrans = false, delta = 0.1, intro = false, ct = 0, ot = 0, dTime = 0, playTime = 0, menuScroll = 2, lvl = 0, sTime = 0, cImg = get();
var printScroll = 0, printGo = true;

// object constructors
var Player, Block, Bullet, Enemy, Elevator, Hide, Door, Item, Part, Empty;


var cRed = color(240, 9, 44);
var cBg = color(249, 252, 251);
var cBlock = color(221, 232, 235);
var cBullet = color(255, 183, 0);
var cPlayer = color(52, 92, 97);
var cBlack = color(0, 40, 59);
var cHaze = color(117, 245, 245);
cBlack = cPlayer;



var cam = {
    x: 0,
    y: 0,
    
    vx: 0,
    vy: 0,
    
    mx: 0,
    my: 0,
    
    lag: 10,
};
var gunTypes = {
    "p": {
        rld: 50,
        spread: 10,
        lng: 15,
        multi: 1,
        auto: false,
        full: "pistol",
    },
    "s": {
        rld: 70,
        spread: 20,
        lng: 25,
        multi: 7,
        auto: false,
        full: "shotgun",
    },
    "r": {
        rld: 70,
        spread: 0,
        lng: 30,
        multi: 1,
        auto: false,
        full: "sniper",
    },
    "g": {
        rld: 60,
        spread: 0,
        lng: 2,
        multi: 1,
        auto: false,
        full: "grenade",
    },
    "h": {
        rld: 2,
        spread: 10,
        lng: 20,
        multi: 1,
        auto: true,
        full: "minigun",
    },
};

// }


// global functions    {

var staticky = function() {
    noStroke();
    background(cBg);
    for(var i = 0; i < width; i += 30) {
        if(noise(frameCount/2 + i/30) < 0.4) {
            fill(cBg);
            rect(0, i, width, 30);
            fill(lerpColor(cBlack, cBg, constrain(noise(frameCount/4 + i/30)*2.3 - 0.3, 0, 1)));
            for(var j = 0; j < width; j += 20) {
                rect(j, i, 10, 30);
            }
        } else {
            
            fill(lerpColor(cBlack, cBg, constrain(noise(frameCount/4 + i/30)*2.3 - 0.3, 0, 1)));
            rect(0, i, width, 30);
            
        }
    }
};
var runStatic = function(f) {
    return function() {
        staticky();
        sTime++;
        if(sTime > 30) {
            draw = f;
            sTime = 0;
        }
    };
};
var haze = (function() {
    background(0, 0, 0, 0);
    noFill();
    strokeWeight(300);
    stroke(213, 237, 236, 10);
    for(var i = 0; i < 100; i++) {
        ellipse(width/2, height/2, i*14 + 500, i*14 + 500);
    }
    return get();
})();

var framesToTime = function(f) {
    f = (f/60).toFixed(2);
    return (f > 60 ? floor(f/60) + ":" : "") + floor(f % 60) + "." + floor((f % 1)*100) + "";
};

/** Credit to KWC for this **//*
var new__ = (0 || function () {
    var obj = Object.create(this.prototype);
    this.apply(obj, arguments);
    return obj;
});

var R = function(x, y) {
    this.x = x;
    this.y = y;
    
};
println(Object.create);*/

var coll = function(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
};
var init = function(x, y, b) {
    return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h;
};
var nearestOnRect = function(p, s) {
    return {x: constrain(p.x, s.x, s.x + s.w), y: constrain(p.y, s.y, s.y + s.h), rad: 0};
};
var ccColide = function(p, c) {
    if(dist(p.x, p.y, c.x, c.y) < p.rad + c.rad) {
        var a = atan2(p.x - c.x, p.y - c.y);
        p.x = c.x + sin(a)*(p.rad + c.rad);
        p.y = c.y + cos(a)*(p.rad + c.rad);
    }
};
var cCollide = function(a) {
    
    for(var i = 0; i < level.length; i++) {
        for(var j = 0; j < level[i].length; j++) {
            if(!level[i][j].go) {
                var n = nearestOnRect(a, level[i][j]);
                ccColide(a, n);
            
            }
        }
    }
};
var lineCirc = function(xa, ya, xb, yb, cx, cy, cr) {
    var a = atan2(xb - xa, yb - ya), d = dist(xa, ya, cx, cy);
    return dist(xa, ya, xb, yb) > d && dist(xa + sin(a)*d, ya + cos(a)*d, cx, cy) < cr;
};
var ps = function(a, b) {
    return dist(b.x + b.w/2, b.y + b.h/2, p.x, p.y) - dist(a.x + a.w/2, a.y + a.h/2, p.x, p.y);
};


var glowText = function(t, x, y, s) {
    s = s || 4;
    fill(cHaze, 20);
    for(var i = 0; i < 360; i += 36) {
        text(t, x + sin(i)*s, y + cos(i)*s);
    }
    
    fill(250);
    text(t, x, y);
};
var shadeBlock = function(x, y, w, h, px, py) {
    px = px || p.x;
    py = py || p.y;
    
    var a1 = atan2((x) - (px), (y) - (py));
    var a2 = atan2((x + w) - (px), (y) - (py));
    var a3 = atan2((x + w) - (px), (y + h) - (py));
    var a4 = atan2((x) - (px), (y + h) - (py));
    
    quad(x, y, x + sin(a1)*1000, y + cos(a1)*1000,
    x + w + sin(a3)*1000, y + h + cos(a3)*1000, x + w, y + h);
    quad(x + w, y, x + w + sin(a2)*1000, y + cos(a2)*1000,
    x + sin(a4)*1000, y + h + cos(a4)*1000, x, y + h);
    rect(x, y, w, h);
};
var ammoG = function(x, y, n) {
    pushMatrix();
    translate(x - 7, y);
    for(var i = 0; i < 30; i += 10) {
        arc(10 + i, 8, 6, 16, 180, 360);
        rect(7 + i, 8, 6, 11);
    }
    
    textAlign(LEFT, 3);
    textSize(25);
    text(p.ammo, 45, 10);
    popMatrix();
};


// }


// user interaction    {

mousePressed = function() {
    press = true;
    latePress = true;
};
mouseReleased = function() {
    press = false;
    latePress = false;
};



keyPressed = function() {
    keys[keyCode] = true;
    //println(keyCode);
};
keyReleased = function() {
    keys[keyCode] = false;
};

// }


// level code          {
var levels = [
    [
        ["p", 100, "time moves only when you move".split(" ")],
        [
        "aaaaaaaaaaaaaaaaaaaaaaaaa",
        "a                       aa",
        "a @                     -a", 
        "a                       aa",
        "aaaaaaaaaaaaaaaaaaaaaaaaa",
        ],
        ["Arrow keys or\nWASD to move", 250, 125],
        ["Click to shoot", 500, 125],
        ["Head over to\nthat elevator", 750, 125],
        ["R to restart the level\nat any time", 1000, 125],
    ],
    [
        ["p", 10, ["head", "shot"]],
        [
        "aaaaaaaaaaaaaaaa",
        "a              aa",
        "a @       ep9    -a",
        "a              aa",
        "aaaaaaaaaaaaaaaa",
        ],
    ],
    [
        ["p", 10, "shoot down the door".split(" ")],
        [
        "aaaaaaaaaaaaaaaa",
        "a         a    aa",
        "a @       d    -a",
        "a         a    aa",
        "aaaaaaaaaaaaaaaa",
        ],
    ],
    [
        ["p", 10, "grab his gun".split(" ")],
        [
        "aaaaaaaaaaaaaaaaaaa",
        "a      es9  d     ep5 aa",
        "a         a       -a",
        "a@        a     ep5 aa",
        "aaaaaaaaaaaaaaaaaaa",
        ],
        ["use SPACE to\npick up guns", 250, 125],
        ["take this elevator\nto exit the simulation", 725, 125],
    ],
    [],
    
    [
        ["p", 4, "open your eyes".split(" ")],
        [
        "aaaaaaaaa",
        "a     ep5 aa",
        "a       -a",
        "a @     aa",
        "a     ep5 a",
        "aaaaaaaaa",
        ],
    ],
    [
        ["p", 0, "we have been watching you".split(" ")],
        [
        "aaaaaaaaaaaaaaaaaaaa",
        "a                  a",
        "a  ip1   aaaaaaaa    a",
        "a     aa-es3   aa    a",
        "a     aaa    aaep9   a",
        "a @    aaaadaaa    a",
        "a                  a",
        "aaaaaaaaaaaaaaaaaaaa",
        ],
    ],
    [
        ["p", 2, "your time has come".split(" ")],
        [
        "aaaaaaaaa",
        "a     ep7 a",
        "a  @    a",
        "a       a",
        "a     ep2 a",
        "adddaaaaa",
        "a      es2aa",
        "a       -a",
        "a aa    aa",
        "a  ep2    a",
        "aaaaaaaaa",
        ],
    ],
    [
        ["p", 0, "you will crush the Agents".split(" ")],
        [
        "aaaaaaaa",
        "a      a",
        "a @   es9a",
        "a      a",
        "a      a",
        "a ip4    a",
        "a      a",
        "aaddaaaa",
        "a   aep5 a",
        "a      aa",
        "a ep5    -a",
        "a      aa",
        "aaaaaaaa",
        ],
    ],
    [
        ["s", 2, "you will purge this fear".split(" ")],
        [
        "aaaaaaaaaaa",
        "a ep5       a",
        "a      ep5  a",
        "a         a",
        "aes5  a ep12  a",
        "a   a   es9 a",
        "a  ep5a     a",
        "aa|aa ep9 ep9 a",
        "aaaaa     a",
        "a   a   a a",
        "a @       a",
        "a   a     a",
        "aaaaaaaaaaa",
        ],
    ],
    [
        ["p", 0, "your time is now".split(" ")],
        [
        "       aaaaaaaaaaaaaaaaaaaaaa",
        "       a     a a    ep5       a",
        "       a es5   a a            a",
        "       a     a a       a   es9a",
        "aaaaaaaaa   aaaa    aaaaaaaaa",
        "a            es5       aa",
        "a @  ip5               -a",
        "a                  ep5 a",
        "aaaaaaaaaaaaaaaaaaaaaa",
        ],
    ],
    [
        ["p", 2, "we have seen your strength".split(" ")],
        [
        "aaaaaaaaaaaaa",
        "a           a",
        "a ep9       ep9 a",
        "a           a",
        "a           a",
        "a           a",
        "a     @     a",
        "a           a",
        "a           a",
        "a           a",
        "a ep9       ep9 a",
        "a           a",
        "aaaaadddaaaaa",
        "    a is9 a",
        "aaaaa   aaaaa",
        "a           a",
        "a      aa   a",
        "a           a",
        "a           a",
        "a es9   es9   es9 a",
        "aaaaaa      a",
        "a-es5         a",
        "aa aaaaaaaaaa",
        " aep5a",
        " aaa",
        ],
    ],
    [
        ["p", 0, "wake up neo".split(" ")],
        [
        "     a",
        "            aa",
        "aaaaaa  a",
        "a          a       aa",
        "a @                -aa",
        "a             aa   aa",
        "aaaaaa   aa",
        "       a",
        "              aaa",
        ],
    ],
    
    [],
    
    [
        ["g", 10, "grenades go brrrrr".split(" ")],
        [
            "         aaaaaaaaa",
            "         a ep8  ep8  a",
            "aaaaaaaaaa       a",
            "a        a       aa",
            "a @              -a",
            "a        a       aa",
            "aaaaaaaaaa       a",
            "         a ep8  ep8  a",
            "         aaaaaaaaa",
        ],
        ["or when they\ntouch a wall.", 350, 225],
        ["Grenades burst\nwhere you clicked,", 150, 225],
    ],
    [
        ["h", 10000, "break 'em all".split(" ")],
        [
            "aaaaaaaaaaaaaaaa",
            "adddddddddddddda",
            "adddddddddddddda",
            "adddddddddddddda",
            "adddddddddddddda",
            "adddddddddddddda",
            "addddd   ddddddaa",
            "addddd @ dddddd-a",
            "addddd   ddddddaa",
            "adddddddddddddda",
            "adddddddddddddda",
            "adddddddddddddda",
            "adddddddddddddda",
            "adddddddddddddda",
            "adddddddddddddda",
            "aaaaaaaaaaaaaaaa",
        ],
    ],
    [
        ["r", 20, "I am deadshot".split(" ")],
        [
            "aaaaaaaaaaa",
            "a         a",
            "aep9   ep9   ep9a",
            "a         a",
            "a  ep9   ep9  a",
            "a         a",
            "aep9   ep9   ep9a",
            "a         a",
            "a  ep9   ep9  a",
            "a         a",
            "aep9   ep9   ep9a",
            "a         a",
            "a  ep9   ep9  a",
            "a         a",
            "a         a",
            "a         a",
            "a    @    a",
            "a         a",
            "aaaaa|aaaaa",
            "    aaa",
        ],
    ],
    [
        ["p", 0, "again but no ammo".split(" ")],
        [
            "aaaaaaaaaaa",
            "a    ihm    a",
            "aep3   ep3   ep3a",
            "a         a",
            "a  ep3   ep3  a",
            "a         a",
            "aep3   ep3   ep3a",
            "a         a",
            "a  ep3   ep3  a",
            "aaaaa aaaaa",
            "aep3   ep3   ep3a",
            "a         a",
            "a  ep3   ep3  a",
            "a         a",
            "a         a",
            "a         a",
            "a         a",
            "a         a",
            "a         a",
            "a    @    a",
            "a         a",
            "aaaaa|aaaaa",
            "    aaa",
        ],
    ],
    [
        ["g", 10, "decimated".split(" ")],
        [
            "     aaa",
            "aaaaaa|aaaaaa",
            "a           a",
            "a ep9ep9     ep9ep9 a",
            "a ep9       ep9 a",
            "a   aa aa   a",
            "a   a   a   a",
            "a     @     a",
            "a   a   a   a",
            "a   aa aa   a",
            "a ep9       ep9 a",
            "a ep9ep9     ep9ep9 a",
            "a           a",
            "aaaaaaaaaaaaa",
        ],
    ],
    [
        ["p", 0, "pls no".split(" ")],
        [
            "     aaa",
            "aaaaaa|aaaaaa",
            "a           a",
            "a eg9         a",
            "a           a",
            "a           a",
            "a        a  a",
            "a     @     a",
            "a           a",
            "a   a       a",
            "a           a",
            "a       a   a",
            "a       ip9   a",
            "aaaaaaaaaaaaa",
        ],
    ],
    [
        ["g", 200, "we have seen your OP-ness".split(" ")],
        [
        "aaaaaaaaaaaaa",
        "a           a",
        "a ep9       ep9 a",
        "a           a",
        "a           a",
        "a           a",
        "a     @     a",
        "a           a",
        "a           a",
        "a           a",
        "a ep9       ep9 a",
        "a           a",
        "aaaaadddaaaaa",
        "    a is9 a",
        "aaaaa   aaaaa",
        "a           a",
        "a      aa   a",
        "a           a",
        "a           a",
        "a es9   es9   es9 a",
        "aaaaaa      a",
        "a-es5         a",
        "aa aaaaaaaaaa",
        " aep5a",
        " aaa",
        ],
    ],
    [
        ["p", 10, "life is a donut".split(" ")],
        [
            "     aaaaa",
            "   aa     aa",
            "  a    es5    a",
            " a           a",
            " a     a     a",
            "a  ep9  aaa  @  a",
            "a    aa aa    a",
            "a   aa   aaaaaa",
            "a  es9 aa aa|aaa",
            "a     aaaep9ep9  a",
            " a  ep9  a ep9ep9ep9 a",
            " a   ep9    ep9ep9ep9a",
            "  a  ep9      a",
            "   aa     aa",
            "     aaaaa",
        ],
    ],
], lvl = 11;
var fillLevel = function(l) {
    intro = intro === false ? (levels[l][0][2]) || ["catch", "phrase"] : intro;
    
    txts = [];
    for(var i = 2; i < levels[l].length; i++) {
        txts.push(levels[l][i]);
    }
    
    p = new Player(0, 0);
    p.gun = levels[l][0][0];
    p.ammo = levels[l][0][1];
    
    l = levels[l][1];
    level = [];
    e = [];
    pBullets = [];
    eBullets = [];
    parts = [];
    items = [];
    var xOff = 0;
    
    
    for(var y = 0; y < l.length; y++) {
        xOff = 0;
        level.push([]);
        for(var x = 0; x < l[y].length; x++) {
            switch(l[y][x]) {
                case "a": {
                    level[y].push(new Block(xOff*bs, y*bs));
                    break;
                } case "@": {
                    p.x = xOff*bs + bs/2;
                    p.y = y*bs + bs/2;
                    level[y].push(new Empty());
                    break;
                } case "-": {
                    level[y].push(new Elevator(xOff*bs, y*bs, l[y][x]));
                    break;
                } case "|": {
                    level[y].push(new Elevator(xOff*bs, y*bs, l[y][x]));
                    break;
                } case "d": {
                    level[y].push(new Door(xOff*bs, y*bs, l[y][x]));
                    break;
                } case "e": {
                    var am = (typeof ~~l[y][x + 3] > 0 ? (l[y][x + 2])*10 + ~~l[y][x + 3] : ~~(l[y][x + 2]));
                    e.push(new Enemy(xOff*bs + bs/2, y*bs + bs/2, l[y][x + 1], am));
                    x += 2;
                    level[y].push(new Empty());
                    break;
                } case "i": {
                    var am = (typeof ~~l[y][x + 3] > 0 ? (l[y][x + 2])*10 + ~~l[y][x + 3] : ~~(l[y][x + 2]));
                    if(l[y][x + 2] === "m") {
                        am = 1000;
                    }
                    items.push(new Item(xOff*bs + bs/2, y*bs + bs/2, l[y][x + 1], am));
                    x += 2;
                    level[y].push(new Empty());
                    break;
                } default: {
                    
                    level[y].push(new Empty());
                    break;
                }
            }
            xOff ++;
        }
    }
    
};
// }


// object constructors {

var Player = function(x, y) {
    this.x = x;
    this.y = y;
    
    this.gun = "g";
    this.ammo = 2;
    
    this.vx = 0;
    this.vy = 0;
    
    this.rad = 20;
    
    this.clr = cPlayer;
    
    this.speed = 2;
    this.health = 1;
    
    this.r = 0;
    this.sneak = false;
    
    this.shotTime = 0;
    this.freeze = false;
    
    
    cam.x = this.x + 100;
    cam.y = this.y + 100;
    
    this.draw = function() {
        
        pushMatrix();
        translate(this.x, this.y);
        rotate(-this.r);
        fill(this.clr);
        ellipse(0, 0, this.rad*2, this.rad*2);
        
        if(this.ammo > 0) {
            stroke(cBlack);
            strokeWeight(5);
            line(0, this.rad + 10, 0, this.rad + 10 + gunTypes[this.gun].lng);
        }
        strokeWeight(3);
        stroke(237, 237, 237);
        line(-6, 4, -6, 12);
        line(6, 4, 6, 12);
        popMatrix();
        noStroke();
        //rect(this.x - this.health/4, this.y - this.rad - 10, this.health/2, 3);
    };
    this.update = function() {
        
        var vx = 0, vy = 0;
        if(!this.freeze) {
            if(keys[UP] || keys[87]) {
                vy -= this.speed;
            }
            if(keys[DOWN] || keys[83]) {
                vy += this.speed;
            }
            if(keys[LEFT] || keys[65]) {
                vx -= this.speed;
            }
            if(keys[RIGHT] || keys[68]) {
                vx += this.speed;
            }
        
        }
        
        if(dist(vx, vy, 0, 0) !== 0) {
            var a = atan2(vx, vy), s = keys[16] ? 0.4 : 1;
            this.vx += sin(a)*this.speed*s;
            this.vy += cos(a)*this.speed*s;
            //level.sort(ps);
        }
        
        this.vx *= 0.7;
        this.vy *= 0.7;
        
        var px = this.x, py = this.y;
        
        this.x += this.vx;
        var n = nearestOnRect(p, this);
        cCollide(this, this.vx, 0);
        
        this.y += this.vy;
        cCollide(this, 0, this.vy);
        
        
        delta = dist(this.x, this.y, px, py)/5 + 0.05;
        
        this.r = atan2(cam.mx - this.x, cam.my - this.y);
        
        this.gx = this.x + sin(this.r)*(this.rad + 10 + gunTypes[this.gun].lng);
        this.gy = this.y + cos(this.r)*(this.rad + 10 + gunTypes[this.gun].lng);
        
        if(this.shotTime > 0) {
            this.shotTime += 1*delta;
        }
        if(this.shotTime >= gunTypes[this.gun].rld) {
            this.shotTime = 0;
        }
        
        if(floor(this.shotTime) === 0 && press && this.ammo > 0) {
            for(var i = 0; i < gunTypes[this.gun].multi; i++) {
                pBullets.push(new Bullet(this.gx, this.gy, this.gun, this.r + random(-gunTypes[this.gun].spread, gunTypes[this.gun].spread)));
            
            }
            if(!gunTypes[this.gun].auto) {
                press = false;
            } else {
                this.shotTime++;
            }
            this.ammo--;
        }
        if(this.health <= 0 || keys[82]) {
            runTrans = true;
            this.health = 0;
        }
        
    };
    this.all = function() {
        this.update();
        this.draw();
    };
    
};
Enemy = function(x, y, gun, ammo) {
    this.x = x;
    this.y = y;
    
    this.x = x;
    this.y = y;
    
    this.health = 1;
    this.gun = gun;
    this.ammo = ammo || 0;
    this.mode = this.ammo > 0 ? "shooty" : "punchy";
    
    if(this.gun === "h") {
        this.ammo *= 200;
    }
    
    this.vx = 0;
    this.vy = 0;
    
    this.rad = 20;
    this.aggro = false;
    this.shotTime = 0;
    this.delay = 7;
    
    this.speed = 0.4;
    this.r = 0;
    
    this.dropGun = function() {
        if(this.ammo > 0) {
            items.push(new Item(this.x, this.y, this.gun, this.ammo));
        }
        for(var i = 0; i < 10; i++) {
            parts.push(new Part(this.x, this.y, random(0, 360), random(0, 5), cRed, this.rad*2));
        }
    };
    this.draw = function() {
        
        noStroke();
        fill(cRed);
        pushMatrix();
        translate(this.x, this.y);
        rotate(-this.r);
        ellipse(0, 0, this.rad*2, this.rad*2);
        
        if(this.ammo > 0) {
            stroke(cBlack);
            strokeWeight(5);
            line(0, this.rad + 10, 0, this.rad + 10 + gunTypes[this.gun].lng);
        }
        
        strokeWeight(3);
        stroke(237, 237, 237);
        line(-6, 0, -6, 9);
        line(6, 0, 6, 9);
        popMatrix();
    };
    this.update = function() {
        this.r = atan2(p.x - this.x, p.y - this.y);
        if(dist(this.x, this.y, p.x, p.y) > 40 && this.aggro) {
            
            
            this.vx += sin(this.r)*this.speed;
            this.vy += cos(this.r)*this.speed;
        }
        
        for(var i = 0; i < e.length; i++) {
            if(dist(this.x, this.y, e[i].x, e[i].y) < 70 && this.x !== e[i].x && this.y !== e[i].y) {
                var a2 = atan2(this.x - e[i].x, this.y - e[i].y);
                this.vx += sin(a2)*0.1;
                this.vy += cos(a2)*0.1;
            }
        }
        
        this.vx *= 0.9;
        this.vy *= 0.9;
        
        this.x += this.vx*delta;
        cCollide(this, this.vx, 0);
        
        this.y += this.vy*delta;
        cCollide(this, 0, this.vy);
        
        if(!this.aggro) {
            this.aggro = true;
            for(var i = 0; i < level.length; i++) {
                for(var j = 0; j < level[i].length; j++) {
                    if(lineCirc(this.x, this.y, p.x, p.y, level[i][j].x + bs/2, level[i][j].y + bs/2, bs/2) && !level[i][j].go) {
                        this.aggro = false;
                    }
                }
            }
        }
        
        for(var i = pBullets.length - 1; i >= 0; i--) {
            if(dist(this.x, this.y, pBullets[i].x, pBullets[i].y) < this.rad && pBullets[i].time < 1000) {
                this.health--;
                pBullets[i].time = 1000;
            }
        }
        
        
        if(this.mode === "shooty") {
            if(this.aggro) {
                this.delay -= 1*delta;
            }
            if(this.shotTime > 0) {
                this.shotTime += 1*delta;
            }
            if(this.shotTime >= gunTypes[this.gun].rld) {
                this.shotTime = 0;
            }
            if(this.delay <= 0 && floor(this.shotTime) === 0 && this.aggro && this.ammo > 0) {
                for(var i = 0; i < gunTypes[this.gun].multi; i++) {
                    eBullets.push(new Bullet(this.x + sin(this.r)*(this.rad + 10 + gunTypes[this.gun].lng), this.y + cos(this.r)*(this.rad + 10 + gunTypes[this.gun].lng), this.gun, this.r + random(-gunTypes[this.gun].spread, gunTypes[this.gun].spread), "e"));
                
                }
                this.shotTime++;
                this.ammo--;
            }
        } else {
            
        }
        
    };
    this.all = function() {
        this.draw();
        this.update();
    };
};


Bullet = function(x, y, t, r, who) {
    this.x = x;
    this.y = y;
    
    this.ox = x;
    this.oy = y;
    
    this.t = t;
    t = gunTypes[this.t];
    this.time = 0;
    this.tp = t;
    
    this.who = who || "p";
    
    this.pmx = who === "e" ? p.x : cam.mx;
    this.pmy = who === "e" ? p.y : cam.my;
    
    this.l = 0;
    
    this.r = r;
    
    this.vx = sin(r)*random(6, 7);
    this.vy = cos(r)*random(6, 7);
    
    this.alph = 255;
    
    this.all = function() {
        
        this.x += this.vx*delta;
        this.y += this.vy*delta;
        this.time += 1*delta;
        if(this.time <= 1000) {
            var i = constrain(~~(this.y/bs), 0, level.length - 1), j = constrain(~~(this.x/bs), 0, level[i].length - 1);
            //for(var i = 0; i < level.length; i++) {
                    if(init(this.x - this.vx, this.y - this.vy, level[i][j]) && level[i][j].go !== true) {
                        this.time = 1000;
                        this.x -= this.vx;
                        this.y -= this.vy;
                        
                        var n = constrain(30 - parts.length/10, 1, 30);
                        for(var k = 0; k < n; k++) {
                            parts.push(new Part(this.x, this.y, random(0, 360), random(0, 3), cBullet, random(7, 20)));
                        }
                        if(level[i][j].name === "door") {
                            level[i][j].go = true;
                            for(var k = 0; k < bs; k += (bs - n/2)/3) {
                                for(var l = 0; l < bs; l += (bs - n/2)/3) {
                                    parts.push(new Part(level[i][j].x + k, level[i][j].y + l, random(0, 360), random(0, 3), cRed, random(14, 40)));
                                }
                            }
                        }
                    }
                
            //}
        }
        this.l = min(dist(this.x, this.y, this.ox, this.oy)*0.6, 120);
        var n = constrain(min(this.l/10, this.alph/100), 0, 2.5);
        if(this.time >= 1000 || dist(this.x, this.y, this.pmx, this.pmy) < 20 && this.t === "g" || dist(this.x, this.y, p.x, p.y) > 1000) {
            
            this.l *= constrain(this.alph/255, 0, 1);
            this.alph -= 25*delta;
            this.vx = 0;
            this.vy = 0;
            if(this.t === "g") {
                this.time = 1000;
                this.t = "p";
                for(var i = 0; i < 360; i += 10) {
                    var b = new Bullet(this.x + sin(i)*10, this.y + cos(i)*10, "pistol", i + random(-10, 10));
                    if(this.who === "e") {
                        eBullets.push(b);
                    } else {
                        pBullets.push(b);
                    }
                }
            }
        }
        
        
        fill(cRed, this.alph);
        noStroke();
        triangle(this.x + sin(this.r + 90)*n, this.y + cos(this.r + 90)*n, this.x + sin(this.r - 90)*n, this.y + cos(this.r - 90)*n, this.x - sin(this.r)*this.l, this.y - cos(this.r)*this.l);
        if(this.time < 1000) {
            strokeWeight(this.t === "g" ? 10 : 5);
            stroke(cBlack);
            point(this.x, this.y);
        }
    };
};
Item = function(x, y, name, ammo) {
    this.x = x;
    this.y = y;
    
    if(false) {
        var a = atan2(p.x - this.x, p.y - this.y);
        var v = sq(dist(this.x, this.y, p.x, p.y)/50);
        this.vx = sin(a)*v;
        this.vy = cos(a)*v;
    } else {
        this.vx = 0;
        this.vy = 0;
    }
    
    this.rad = 20;
    
    this.name = name;
    this.ammo = ammo;
    
    this.despawn = false;
    
    this.all = function() {
        
        
        this.x += this.vx*delta;
        cCollide(this, this.vx, 0);
        
        this.y += this.vy*delta;
        cCollide(this, 0, this.vy);
        
        this.vx *= 1 - (0.05*delta);
        this.vy *= 1 - (0.05*delta);
        
        stroke(cBlack);
        strokeWeight(3);
        line(this.x - gunTypes[this.name].lng/2, this.y, this.x + gunTypes[this.name].lng/2, this.y);
        fill(cBlack);
        textAlign(3, 3);
        textSize(13);
        text((this.name === "h" ? "stupid " : "") + gunTypes[this.name].full + " : " + this.ammo, this.x, this.y - 13);
        
        if(keys[32] && dist(this.x, this.y, p.x, p.y) < p.rad + 10) {
            if(p.ammo > 0) {
                items.push(new Item(p.x, p.y, p.gun, p.ammo));
            }
            keys[32] = false;
            p.gun = this.name;
            p.ammo = this.ammo;
            this.despawn = true;
        }
    };
};

Empty = function() {
    this.go = true;
    this.name = "empty";
    this.x = 0;
    this.y = 0;
    
    this.all = function() {};
    this.shade = function() {};
};
Block = function(x, y) {
    this.x = x;
    this.y = y;
    this.w = bs;
    this.h = bs;
    this.name = "block";
    
    this.all = function() {
        fill(40);
        rect(this.x, this.y, this.w, this.h);
    };
    
    this.shade = function(a) {
        fill(cBlock);
        shadeBlock(this.x, this.y, this.w, this.h);
    };
    
};
Elevator = function(x, y, a) {
    this.x = x;
    this.y = y;
    
    this.a = a;
    this.w = bs;
    this.h = bs;
    this.name = "elevator";
    
    this.lp = lvl + 1;
    
    this.re = bs/2;
    this.go = false;
    
    this.draw = function() {
        fill(cBg);
        //rect(this.x, this.y, this.w, this.h);
        fill(cBlack);
        if(this.a === "|") {
            //shadeBlock(this.x, this.y, this.re, this.h);
            //shadeBlock(this.x + this.w - this.re, this.y, this.re, this.h);
            rect(this.x, this.y, this.re, this.h);
            rect(this.x + this.w - this.re, this.y, this.re, this.h);
        } else if(this.a === "-") {
            //shadeBlock(this.x, this.y, this.w, this.re);
            //shadeBlock(this.x, this.y + this.h - this.re, this.w, this.re);
            rect(this.x, this.y, this.w, this.re);
            rect(this.x, this.y + this.h - this.re, this.w, this.re);
        }
    };
    this.update = function() {
        if(p.x - p.rad >= this.x && p.x + p.rad <= this.x + this.w && p.y - p.rad >= this.y && p.y + p.rad <= this.y + this.h && p.health > 0) {
            this.re -= (this.re - bs/2)/10;
            lvl = this.lp;
            //this.update = function() {};
            runTrans = true;
            p.freeze = true;
        } else if(dist(this.x + this.w/2, this.y + this.h/2, p.x, p.y) < 200 && e.length === 0) {
            this.re -= (this.re - bs/20)/10;
            this.go = true;
        } else {
            this.re -= (this.re - bs/2)/10;
        }
        
    };
    this.shade = function() {};
    this.all = function() {
        this.update();
        this.draw();
    };
};
Door = function(x, y) {
    this.x = x;
    this.y = y;
    this.w = bs;
    this.h = bs;
    
    this.name = "door";
    
    this.go = false;
    
    this.all = function() {
        if(!this.go) {
            fill(cBlock);
            shadeBlock(this.x, this.y, this.w, this.h);
        }
        
    };
    
    this.shade = function(a) {
        
    };
    
};

var partAll = function(q) {
        fill(q.c, q.f);
        beginShape();
        for(var i = 0; i < 360; i += 120) {
            vertex(q.x + sin(i + q.r)*q.s/2, q.y + cos(i + q.r)*q.s/2);
        }
        endShape();
        q.r += 5*delta;
        
        if(q.s > -q.sv*10) {
            q.s += q.sv*delta;
        } else {
            q.f -= 5*delta;
        }
        
        q.x += q.vx*delta;
        q.y += q.vy*delta;
        
        var i = constrain(~~(this.y/bs), 0, level.length - 1), j = constrain(~~(this.x/bs), 0, level[i].length - 1);
        if(init(q.x, q.y, level[i][j]) && !level[i][j].go) {
            q.despawn = true;
        }
        
        
    };
Part = function(x, y, a, s, c, r) {
    this.x = x;
    this.y = y;
    
    this.vx = sin(a)*s;
    this.vy = cos(a)*s;
    
    this.s = r || random(6, 10);
    this.c = c;
    
    this.r = random(0, 360);
    
    this.sv = -this.s/20;
    this.despawn = false;
    
    this.f = 255;
};

// }


// page code           {
catchphrase = function() {
    fill(cBg, 255);
    rect(0, 0, width, height);
    fill(52, 92, 97);
    textAlign(3, 3);
    textFont(treb, 80);
    text(intro[floor(ct/30) - 1], 300, 300);
    ct++;
    image(haze, 0, 0);
    
    if(floor(ct/30) - 1 >= intro.length) {
        ct = 0;
        intro = false;
        draw = game;
        autoKeys.length = 0;
    }
};
outro = function() {
    //gameStatic();
    fill(cBg, 255);
    rect(0, 0, width, height);
    fill(52, 92, 97);
    textAlign(3, 3);
    textSize(120);
    text(title[floor((ot/60)%title.length)], 300, 300);
    ot++;
    image(haze, 0, 0);
    
    textSize(20);
    text("- click to continue -", 300, 500);
    
    if(press) {
        ot = 0;
        press = false;
        draw = runStatic(catchphrase);
        fillLevel(lvl);
    }
};
win = function() {
    background(20);
    
    fill(cBg);
    textFont(treb, 25);
    textLeading(40);
    
    
    background(20);
    fill(240);
    textSize(24);
    
    
    var n = 0;
    for(var i = 0; i < messages.length - 1 && i < mind; i++) {
        textAlign((i) % 2 ? LEFT : RIGHT);
        text(messages[i], (i) % 2 ? 50 : 550, 70 + n);
        var m = messages[i].split("\n").length;
        n += (textAscent() + textDescent())*m + 30;
    }
    
    if(i < messages.length) {
        textAlign((i) % 2 ? LEFT : RIGHT);
        text(messages[i].slice(0, ~~mtimer), (i) % 2 ? 50 : 550, 70 + n);
    }
    
    
    mtimer += 0.4;
    if(mtimer > messages[i].length + 1 && mdlay === -1 && mind < messages.length - 1) {
        mdlay = 120;
    }
    if(mdlay === 0) {
        mind++;
        mdlay = -1;
        mtimer = 0;
    } else if(mdlay !== -1) {
        mdlay --;
    }
    /*
    textAlign(LEFT, TOP);
    
    
    ot += 0.2;
    if(ot < 400) {
        glowText(message.slice(0, ~~ot) + ((~~ot % 10 < 6 || ot < message.length) && (message[~~ot - 1] !== " " && message[~~ot - 1] !== "\n") ? "|" : ""), 40, 50);
    } else if(ot > 500) {
        ot = 0;
        draw = runStatic(menu);
    }*/
    if(printGo) {
        fill(0);
        stroke(170);
        strokeWeight(6);
        rect(-10, height - printScroll, 620, 200);
        printScroll += (100 - printScroll)/10;
    }
    if(printScroll > 97 && printGo) {
        println("Your Time: " + playTime);
        if(playTime < scores[10][1] || scores.length < 10) {
            println("You were fast enough for the leaderboard!");
            println("copy this time into the scores thread in the T&T.");
        } else {
            println("You were not fast enough for the leaderboard.\nOnly high scores will be accepted.");
        }
        printGo = false;
        printScroll = 0;
    }
    if(mtimer > 150) {
        mtimer = 0;
        mdlay = 0;
        mind = 0;
        draw = runStatic(menu);
    }
};
// }


// menu code           {
var menuFunc = [
    function() {
        menuScroll = 2;
        lvl = 5;
        intro = false;
        fillLevel(lvl);
        draw = runStatic(catchphrase);
        playTime = 0;
        trans = 255;
    },
    function() {
        menuScroll = 2;
        lvl = 0;
        intro = false;
        fillLevel(lvl);
        draw = runStatic(catchphrase);
        playTime = 0;
        trans = 255;
    },
    function() {
        menuText = "        S U P E R\n    ◼  ◼  ◼◼◼◼  ◼◼◼◼◼\n    ◼◼◼◼  ◼  ◼    ◼\n    ◼  ◼  ◼◼◼◼    ◼\n---------------------------\n Time moves when you move.\n\n\n     ---------------------\n    | the most innovative |\n    | shooter I've played |\n    |           in years! |\n     --------------------\\|︎";
    },
    function() {
        var s = "      FASTEST TIMES\n";
        for(var i = 0; i < scores.length && i < 10; i++) {
            s += "\n" + scores[i][0] + " ";
            var t = framesToTime(scores[i][1]);
            for(var j = scores[i][0].length + 1; j < 26 - t.length; j++) {
                s += ".";
            }
            s += " " + t;
        }
        menuText = s;
    },
    function() {
        menuScroll = 2;
        lvl = 14;
        intro = false;
        fillLevel(lvl);
        draw = runStatic(catchphrase);
        playTime = 0;
        trans = 255;
    },
];
menuFunc[2]();
var menuDelag = function() {
    fill(20, 100);
    rect(0, 0, 600, 600);
    menuScroll = menuScroll < 0 ? 4 : menuScroll % 5;
    
    
    noFill();
    strokeCap(SQUARE);
    
    stroke(cHaze, 2);
    for(var i = 50; i > 3; i -= i/5) {
        strokeWeight(i);
        rect(20, 20, 560, 560);
        line(200, 20, 200, 580);
    }
    
    
    strokeWeight(3);
    stroke(240);
    rect(20, 20, 560, 560);
    line(200, 20, 200, 580);
    line(20, 250, 200, 250);
    
    
    glowText(menuText, 230, 40);
    
    noStroke();
    fill(cRed, 10);
    for(var i = 20; i < 600; i += max(i/5, 1)) {
        rect(20 - i/2, i/200 + 40 + menuScroll*40 - textDescent(), 180 + i, textAscent() + textDescent() + 20 - i/100);
    }
    fill(cRed);
    rect(23, 40 + menuScroll*40 - textDescent(), 175, textAscent() + textDescent() + 20);
    
    
    textLeading(30);
    textAlign(LEFT, TOP);
    textFont(mono, 20);
    
    textLeading(40);
    glowText("superhot.exe\ntutorial.exe\nreadme.txt\nscores.txt\nEXTRA.exe", 30, 40);
    
    glowText("ARROW KEYS\nOR W/S\nTO SCROLL\n\nENTER/RETURN\nTO OPEN FILE", 30, 275);
    
    
    resetMatrix();
    
    if(random() < 0.1) {
        fill(20, 30);
        rect(0, 0, 600, 600);
    }
    
    if(keys[UP] || keys[87]) {
        keys[UP] = false;
        keys[87] = false;
        
        menuScroll--;
    }
    if(keys[DOWN] || keys[83]) {
        keys[DOWN] = false;
        keys[UP] = false;
        
        menuScroll++;
    }
    if(keys[ENTER]) {
        background(20);
        
        keys[ENTER] = false;
        menuFunc[menuScroll]();
    }
    
};
menu = function() {
    var img2 = get();
    background(0, 0, 0, 0);
    scale(3.5/6);
    
    menuScroll = menuScroll < 0 ? 4 : menuScroll % 5;
    
    
    noFill();
    strokeCap(SQUARE);
    
    stroke(cHaze, 2);
    for(var i = 50; i > 3; i -= i/5) {
        strokeWeight(i);
        rect(20, 20, 560, 560);
        line(200, 20, 200, 580);
    }
    
    
    strokeWeight(3);
    stroke(240);
    rect(20, 20, 560, 560);
    line(200, 20, 200, 580);
    line(20, 250, 200, 250);
    
    
    glowText(menuText, 230, 40);
    
    noStroke();
    fill(cRed, 5);
    for(var i = 20; i < 600; i += max(i/5, 1)) {
        rect(20 - i/2, i/100 + 40 + menuScroll*40 - textDescent(), 180 + i, textAscent() + textDescent() + 20 - i/50);
    }
    fill(cRed);
    rect(23, 40 + menuScroll*40 - textDescent(), 175, textAscent() + textDescent() + 20);
    
    
    textLeading(30);
    textAlign(LEFT, TOP);
    textFont(mono, 20);
    
    textLeading(40);
    glowText("superhot.exe\ntutorial.exe\nreadme.txt\nscores.txt\nEXTRA.exe", 30, 40);
    
    glowText("ARROW KEYS\nOR W/S\nTO SCROLL\n\nENTER/RETURN\nTO OPEN FILE", 30, 275);
    
    
    resetMatrix();
    
    var img = random() < 0.01 ? get(random(0, 2), random(0, 2), 350 - random(0, 1), 350 - random(0, 1)) : get(0, 0, 350, 350);
    fill(20, 100);
    image(img2, 0, 0, 600, 600);
    rect(0, 0, 600, 600);
    if(random() < 0.1) {
        fill(20, 100);
        rect(0, 0, 600, 600);
    }
    
    if(keys[UP] || keys[87]) {
        keys.length = 0;
        
        menuScroll--;
    }
    if(keys[DOWN] || keys[83]) {
        keys.length = 0;
        
        menuScroll++;
    }
    if(keys[ENTER]) {
        
        background(20);
        
        keys.length = 0;
        menuFunc[menuScroll]();
    }
    
    
    image(img, 0, 0, 600, 600);
    
    if(this.__frameRate < 10) {
        menu = menuDelag;
        draw = menu;
        this._clearLogs();
        println("framerate: " + ~~this.__frameRate);
        println("Switched over to a less laggy version");
    }
};
// }


// the game bro        {
game = function() {
    //translate(70, 70);
    //scale(4/6);
    
    //cam.x += ((p.x + (mouseX - width/2)/3) - cam.x)/cam.lag;
    //cam.y += ((p.y + (mouseY - height/2)/3) - cam.y)/cam.lag;
    try {
    cam.x += ((p.x) - cam.x)/cam.lag;
    cam.y += ((p.y) - cam.y)/cam.lag;
    
    cam.mx = cam.x + mouseX - width/2;
    cam.my = cam.y + mouseY - height/2;
    
    translate(floor(-cam.x + width/2), floor(-cam.y + height/2));
    //scale(0.5);
    //translate(width/2, height/2);
    background(cBg);
    //background(252, 246, 229);
    
    fill(cBlack);
    textAlign(3, 3);
    textSize(20);
    for(var i = 0; i < txts.length; i++) {
        text(txts[i][0], txts[i][1], txts[i][2]);
    }
    
    for(var i = items.length - 1; i >= 0; i--) {
        items[i].all();
        if(items[i].despawn) {
            items.splice(i, 1);
        }
    }
    
    
    noStroke();
    for(var i = parts.length - 1; i >= 0; i--) {
        partAll(parts[i]);
        if(parts[i].despawn || parts[i].f <= 0) {
            parts.splice(i, 1);
        }
    }
    
    for(var i = e.length - 1; i >= 0; i--) {
        e[i].all();
        if(e[i].health <= 0) {
            e[i].dropGun();
            e.splice(i, 1);
        }
    }
    
    for(var i = pBullets.length - 1; i >= 0; i--) {
        pBullets[i].all();
        if(pBullets[i].alph <= 0) {
            pBullets.splice(i, 1);
        }
    }
    for(var i = eBullets.length - 1; i >= 0; i--) {
        eBullets[i].all();
        if(dist(eBullets[i].x, eBullets[i].y, p.x, p.y) < p.rad && eBullets[i].time < 1000) {
            eBullets[i].time = 1000;
            p.health--;
        }
        if(eBullets[i].alph <= 0) {
            eBullets.splice(i, 1);
        }
    }
    
    noStroke();
    p.all();
    
    
    for(var i = 0; i < level.length; i++) {
        for(var j = 0; j < level[i].length; j++) {
            level[i][j].all(p);
        }
    }
    for(var i = 0; i < level.length; i++) {
        for(var j = 0; j < level[i].length; j++) {
            if(!level[i][j].go && level[i][j].name === "door") {
            
                fill(cRed);
                rect(level[i][j].x, level[i][j].y, level[i][j].w, level[i][j].h);
            }
        }
    }
    for(var i = 0; i < level.length; i++) {
        for(var j = 0; j < level[i].length; j++) {
            level[i][j].shade(p);
        
        }
    }
    
    //crosshair();
    resetMatrix();
    
    dTime += delta;
    if(dTime >= 0.95) {
        var n = [];
        for(var i = 0; i < keys.length; i++) {
            if(keys[i] === true) {
                n.push(i);
            }
        }
        autoKeys.push([n, cam.mx, cam.my, latePress, cam.x, cam.y]);
        dTime = 0;
        latePress = false;
    }
    
    if(runTrans) {
        trans += (255 - trans)/10;
        if(trans >= 254) {
            if(lvl === 4 || lvl > levels.length - 1) {
                draw = runStatic(menu);
            } else if(lvl === 13) {
                draw = runStatic(win);
            } else {
                intro = (p.health <= 0) ? outros[~~random(outros.length)].split(" ") : false;
                draw = runStatic(catchphrase);
                fillLevel(lvl);
                dTime = 0;
            }
            
            runTrans = false;
        }
    } else {
        trans += -trans/10;
    }
    
    fill(cBg, trans);
    rect(0, 0, 600, 600);
    image(haze, 0, 0);
    
    textFont(treb);
    fill(cBlack, 255 - trans);
    ammoG(30, height - 45, 300);
    text(framesToTime(playTime), 30, 35);
    textAlign(RIGHT, 3);
    text(gunTypes[p.gun].full, width - 30, height - 35);
    text(round(this.__frameRate) + "fps", width - 30, 35);
    
    playTime++;
    } catch (er) {
        println(er);
    }
};
// }


// logo stuff          {


var initiateLogo = function() {
    this.snap = false;
    this.logoParts = [];
    for(var i = 1; i < 10; i ++) {
        var n = random(0, 360);
        this.logoParts.push({x: sin(n)*300*(10*i), y: cos(n)*300*(10*i), s: 1});
    }
    this.logoPartsGo = function(i) {
        fill(cBlack);
        i.x += (width/2 - i.x)/20;
        i.y += (height/2 - i.y)/20;
        if(dist(i.x, i.y, width/2, height/2) < 0.5) {
            i.s = 0;
            this.snap = true;
        }
        var s = lerp(i.s, 130, 1 - dist(i.x, i.y, width/2, height/2)/250);
        ellipse(i.x, i.y, s, s);
    };
    this.logo = function(x, y, s, n) {
        pushMatrix();
        translate(x, y);
        scale(s/300);
        noStroke();
        fill(cBlack);
        if(n || n === undefined) {
            ellipse(0, 0, 330, 330);
        }
        
        stroke(cBg);
        strokeCap(ROUND);
        strokeJoin(ROUND);
        
        // L
        noFill();
        strokeWeight(30);
        beginShape();
        vertex(-86.60, -50.00);
        vertex(-86.60, 50.00);
        vertex(-0.00, 100.00);
        endShape();
        
        // C
        beginShape();
        vertex(86.60, 50.00);
        vertex(0.00, 0.00);
        vertex(0.00, -100.00);
        vertex(86.60, -50.00);
        endShape();
        
        popMatrix();
        noStroke();
        
    };
    this.logoAll = function() {
        
        noStroke();
        for(var i = this.logoParts.length - 1; i >= 0; i--) {
            this.logoPartsGo(this.logoParts[i]);
            if(this.logoParts[i].s === 0) {
                this.logoParts.splice(i, 1);
            }
        }
        
        this.s -= (this.s - this.ts)/10;
        this.logo(width/2, height/2, 120, this.snap);
    };
};
var logo = new initiateLogo();
var logoTime = 0;
// }

fillLevel(lvl);
draw = function() {
    
    background(cBg);
    
    logo.logoAll();
    
    image(haze, 0, 0);
    logoTime++;
    
    
    fill(0, logoTime*4 - 1000);
    rect(0, 0, width, height);
    
    if(logoTime*4 - 1000 > 600) {
        draw = menu;
    }
};

