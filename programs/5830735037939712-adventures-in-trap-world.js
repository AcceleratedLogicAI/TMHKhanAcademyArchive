/**
_________________________________________________________________

                          Adventures In
                           Trap World
_________________________________________________________________
   
                          Synapse[ECO2124]
_________________________________________________________________   
    This is my first legitemate pixel platformer, the gist of the game is to not die. Pretty simple 'eh? Nope. Post your score in the t&t, (spin-off proof required) and if it is high enough, I'll add it to the presently very empty leaderboard. I also made a pixel mouse, it turned out pretty well. Character was also all designed by myself.
_________________________________________________________________   
log

*   2/22/20201: 14 votes! Game in developement stage.

*   2/23/20201: 22 votes! Game is still unfinished.

*   2/24/20201: 30 votes! Game is still unfinished. Closer though

*   .etc: still 30 votes, almost ready to release!
_________________________________________________________________
CEDITS:

Green Ghost and Agent T for the original engine witch I based this one off of, But I decide to pretty much rewrite everything because I didn't like parts of how they did it.
_________________________________________________________________


    
**/
//unused camera function object{
var cam = {
    x : 0,
    y : 0
};
//}

//a few variables{
var shadow = true;
var deaths = 0;
var sweater = "red";
var ell;

var explosions = [];
var coins = 0;
//}

//particle system objects/classes{
var explode = function() {
    for (var i = 0; i < explosions.length; i ++) {
        if (explosions[i].opacity > 0) {
            explosions[i].x += explosions[i].speed;
            explosions[i].opacity -= explosions[i].speed;
            explosions[i].radius += explosions[i].speed/50;
            fill(166, 0, 0, explosions[i].opacity);
            rectMode(CENTER);
            for (var j = 0; j < 20; j ++) {
                pushMatrix();
                translate(explosions[i].mx, explosions[i].my);
                rotate(j*18);
                rect(explosions[i].x, 0, explosions[i].radius + 20, explosions[i].radius);
                popMatrix();
            }
        }
    }
};
var Particle = function(position) {
    this.acceleration = new PVector(0, 0.5);
    this.velocity = new PVector(random(-2, 2),random(-2, 0));
    this.position = position.get();
    this.timeToLive = 100;

};
Particle.prototype.run = function() {
    this.update();
    this.display();
};
Particle.prototype.update = function() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.timeToLive -= 2;
};
Particle.prototype.display = function() {
    noStroke();
    strokeWeight(2);
    var col = 138;
    
    fill(212, 0, 0,this.timeToLive);
    rect(this.position.x, this.position.y, 6, 6);
    
    fill(112, 0, 0,this.timeToLive);
    rect(this.position.x, this.position.y, 3, 3);

};
Particle.prototype.isDead = function() {
    if (this.timeToLive < -31) {
        return true;
    }else {
        return false;
    }
};

var particles = [];

var Particle2 = function(position) {
    this.acceleration = new PVector(0, 0);
    this.velocity = new PVector(random(-3, 3),random(-3, 3));
    this.position = position.get();
    this.timeToLive = 100;

};
Particle2.prototype.run = function() {
    this.update();
    this.display();
};
Particle2.prototype.update = function() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.timeToLive -= 5;
};
Particle2.prototype.display = function() {
    noStroke();
    strokeWeight(2);
    var col = 138;
    
    fill(255, 64, 0, this.timeToLive);
    rect(this.position.x, this.position.y, 6, 6);
    

};
Particle2.prototype.isDead = function() {
    if (this.timeToLive < -31) {
        return true;
    }else {
        return false;
    }
};

var particles2 = [];

var Particle3 = function(position) {
    this.acceleration = new PVector(0, 0);
    this.velocity = new PVector(random(-2, 2),random(-2, 2));
    this.position = position.get();
    this.timeToLive = 150;

};
Particle3.prototype.run = function() {
    this.update();
    this.display();
};
Particle3.prototype.update = function() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.timeToLive -= 2;
};
Particle3.prototype.display = function() {
    noStroke();
    strokeWeight(2);
    var col = 138;
    
    fill(199, 186, 0,this.timeToLive);
    rect(this.position.x, this.position.y, 6, 6);
    

};
Particle3.prototype.isDead = function() {
    if (this.timeToLive < -31) {
        return true;
    }else {
        return false;
    }
};

var particles3 = [];

var Particle4 = function(position) {
    this.acceleration = new PVector(0, 0);
    this.velocity = new PVector(random(-2, 2),random(-2, 2));
    this.position = position.get();
    this.timeToLive = 100;

};
Particle4.prototype.run = function() {
    this.update();
    this.display();
};
Particle4.prototype.update = function() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.timeToLive -= 2;
};
Particle4.prototype.display = function() {
    noStroke();
    strokeWeight(2);
    var col = 138;
    
    fill(50, 50, 50,this.timeToLive);
    rect(this.position.x, this.position.y, 6, 6);
    

};
Particle4.prototype.isDead = function() {
    if (this.timeToLive < -31) {
        return true;
    }else {
        return false;
    }
};

var particles4 = [];

var Particle5 = function(position) {
    this.acceleration = new PVector(0, 0);
    this.velocity = new PVector(random(-1, 1),random(-1, 1));
    this.position = position.get();
    this.timeToLive = 150;

};
Particle5.prototype.run = function() {
    this.update();
    this.display();
};
Particle5.prototype.update = function() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.timeToLive -= 2;
};
Particle5.prototype.display = function() {
    noStroke();
    strokeWeight(2);
    var col = 138;
    
    fill(105, 58, 0, this.timeToLive);
    rect(this.position.x, this.position.y, 3, 4);
    

};
Particle5.prototype.isDead = function() {
    if (this.timeToLive < -31) {
        return true;
    }else {
        return false;
    }
};

var particles5 = [];

var Particle6 = function(position) {
    this.acceleration = new PVector(0, -0.1);
    this.velocity = new PVector(random(0, 1),random(-0, 1));
    this.position = position.get();
    this.timeToLive = 150;

};
Particle6.prototype.run = function() {
    this.update();
    this.display();
};
Particle6.prototype.update = function() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.timeToLive -= 2;
};
Particle6.prototype.display = function() {
    noStroke();
    strokeWeight(2);
    var col = 138;
    
    fill(0, 12, 186,this.timeToLive);
    rect(this.position.x, this.position.y, 4, 4);
    

};
Particle6.prototype.isDead = function() {
    if (this.timeToLive < -31) {
        return true;
    }else {
        return false;
    }
};

var particles6 = [];

var Particle8 = function(position) {
    this.acceleration = new PVector(0, 0.1);
    this.velocity = new PVector(random(0, 10),random(-60, 3));
    this.position = position.get();
    this.timeToLive = 100;

};
Particle8.prototype.run = function() {
    this.update();
    this.display();
};
Particle8.prototype.update = function() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    //this.timeToLive -= 2;
};
Particle8.prototype.display = function() {
    noStroke();
    strokeWeight(2);
    pushMatrix();
    translate(this.position.x, this.position.y);
    fill(0, 71, 125,100);
    rect(0, 0, 5, 5);
    popMatrix();

};
Particle8.prototype.isDead = function() {
    if (this.timeToLive < -31) {
        return true;
    }else {
        return false;
    }
};

var particles8 = [];

//}

//logo {
var logo = function(x, y) {
    textAlign(CENTER, CENTER);
    rectMode(CENTER);
    textSize(10);
    pushMatrix();
    translate(x, y);
    scale(0.76, 0.76);
    rotate(19+sin(frameCount*10)*10);
    
    fill(125, 125, 125);
    text("ECO2124", 1, 1);
    fill(255, 255, 255);
    text("ECO2124", 0, 0);
    particles4.push(new Particle4(new PVector(x, y)));
    popMatrix();
};
//}

//arrays of the block images {
var wb = 1;
var bitmaps = [
[   
        "022220220",
        "200112012",
        "201112002",
        "201120221",
        "022212012",
        "200112012",
        "201112012",
        "200121220",
        "022222222"
    ],  
     [   
        "213333202",
        "031233330",
        "033133320",
        "212333330",
        "023332132",
        "033333230",
        "231123330",
        "033233310",
        "233333321"
    ],
[
".........",
".........",
".........",
".........",
".........",
".........",
"65.461.63",
"656441123",
".1334333.",
    ],
    
    [
        ".........",
        "...005...",
        "..02235..",
        ".0241235.",
        ".0241235.",
        ".0241235.",
        ".0241235.",
        "..02235..",
        "...005...",
        ".........",
    ],
        [
        "..........",
        "..........",
        "..........",
        "...2......",
        "...2......",
        "1...3...2.",
        "31..32.02.",
        "3311200301",
        "0020203002",

    ],
        [
        "6320132663",
        "2124023202",
        "0211104642",
        "0361001220",
        "2303120332",
        "0320136040",
        "0316223230",
        "0111022330",
        "6003120063",
    ],
    [

        ".....1...",
        ".....0...",
        ".....0..0",
        "0...03020",
        "01.203030",
        "002302003",
        "020302303",
        "023023030",
        "023030230",
        "0..0..03.",
        "0......0.",
    ],
    [
        "....4444",
        "...400004",
        "..40000004",
        "..44044004",
        ".4440440404",
        "4400004044444",
        ".4404400044",
        "...4040444",
        "....44444",
        "",
    ],
    [
        "0000110000",
        "0000000000",
        "1110001111",
        "0000110000",
        "0000000000",
        "1111000001",
        "0000000111",
        "0100010000",
        "0000110000",
    ],
    [
        ".0011100..",
        ".0000020..",
        ".0111200..",
        "..00020...",
        "..01000...",
        "...020....",
        "...010....",
        "...020....",
        "....0.....",
        "....0.....",   
    ], [
        "0220211000",
        "1322330030",
        "0023132130",
        "0223230021",
        "0002300310",
        "2332101132",
        "1032022212",
        "1332012331",
        "0102011200",
    ], [
        "21111111220", 
        "20000200000", 
        "..12221...", 
        ".121.121..", 
        "121...121.", 
        ".121.121..", 
        "..12221...", 
        "21111111220", 
        "20000000000",                         
    ], [
        "..........",
        ".01100000.",
        ".11110001.",
        ".11000100.",
        ".11111100.",
        "....11....",
        "....10....",
        "....00....",
        ".00111000.",
    ], [
        "01.....01",
        "011111101",
        "01.....01",
        "01.....01",
        "011111101",
        "01.....01",
        "01.....01",
        "011111101",
        "01.....01",
    ], [
        "..........",
        ".....33...",
        "....321...",
        "33.34.2...",
        "21334..334",
        ".2444.341.",
        "...343412.",
        "..34443...",
        "3444334434",   
        "..434..43.",
        "..43....3.",
        "..4....3..",
    ], [
        "    0",
        "   01",
        "2201 ",
        " 22  ",
        "2 2  "
    ], 
        [   
        "222220222",
        "200112012",
        "201112002",
        "201120221",
        "022212012",
        "200112012",
        "201112012",
        "200121220",
        "022222222"
    ],
    [
        "...4.......",
        "...31......",
        ".....1.....",
        "....000....",
        "...00000...",
        "..0200000..",
        "..0200000..",
        "..0200000..",
        "...02000...",
        "....000....",
    ],
    [
        "...........",
        "...........",
        "......0000.",
        "...00012121",
        "00021212121",
        "...00011111",
        "......0000.",
        "...........",
        "...........",
    ],
        [
        "..........",
        "..........",
        "000.......",
        "121000....",
        "121212000.",
        "111000....",
        "000.......",
        "..........",
        "..........",
    ],
        [
        "6320132663",
        "2124023202",
        "0211104642",
        "0361001220",
        "2303120332",
        "0320136040",
        "0316223230",
        "0111022330",
        "6003120063",
    ],
    [
        "20122110120",
        "10233320231",
        "10333002332",
        "23032302232",
        "22033330331",
        "13332333300",
        "13002320232",
        "23033303330",
        "11111212210",
    
    ],
    [   
        "022220220",
        "200112012",
        "201112002",
        "201120221",
        "022212012",
        "200112012",
        "201112012",
        "200121220",
        "022222222"
    ], 
    [   
        "022220220",
        "200112012",
        "201112002",
        "201120221",
        "022212012",
        "200112012",
        "201112012",
        "200121220",
        "022222222"
    ], 

];
//}

//pixel art function{
var Art4 = function(x, y, size, pallet, art, s) {
    pushMatrix();
    
    translate(x, y);
    
    for(var i = 0; i < s[art].length;i++) {
        
        for(var j = 0; j < s[art][i].length;j++) {
            
            fill(pallet[s[art][i][j]]);
            noStroke();

            rect(-30+j*size, 0+i*size, size, size);
        }
    
    }
    
    popMatrix();
    
};
//}

//'if' statements checking for which background to use {
if (wb === 1) {
    var bcolors = {
        "b": color(60, 79, 59), //black
        "w": color(71, 158, 112),
        "g": color(36, 179, 103), //grey
        "t": color(0, 176, 21), //dark grey
        "h":color(199, 2, 2),//red
        "r":color(148, 0, 0),//red
        "o":color(78, 156, 84),//blue
        "e":color(82, 212, 255),//blue
        "d":color(61, 145, 80), 
        "a":color(60, 110, 61),//blue
        "s":color(255, 237, 122),//bullet color
        ".": color(57, 84, 84, 0), //backgound
    };
}else if (wb === 2) {
    var bcolors = {
    "w": color(26, 186, 37),
    "g": color(2, 18, 1), //grey
    "t": color(0, 0, 0), //dark grey
    "h":color(18, 11, 1),//red
    "r":color(15, 6, 4),//red
    "o":color(27, 0, 201),//blue
    "e":color(82, 212, 255),//blue
    "d":color(0, 103, 214), 
    "b":color(2, 10, 0), 
    "f":color(3, 13, 0), 
    "a":color(15, 5, 1), 
    "s":color(255, 237, 122),//bullet color
    ".": color(57, 84, 84, 0), //backgound
};

    
}
//}

//a continuation of more variables, defined or pre-defining {
var sped = 300;
var score = 0;
var scene, game, menu, story, how, shop, credits, leaders, colors2,amnt;
var playerX = -200;
var squares = [];
var click, overButton;
var fonts = [
    createFont("times new roman"),
    
    createFont("arial black"),
    
    createFont("Press Start 2p"),
    ];
//}

//smooth movement {
var Smooth = function(pos, dest, div) {
    return (dest - pos) / div;
};
//}

//more variables {
var reset, player;
var flash = 255;
var byy = 81;
var col = color(64, 64, 64);
var circ = [
[
"...............bbbb..............",
".............bbggggbb............",
"...........bbgg....ggbb..........",
"..........bgg........ggb.........",
".........bg............gb........",
".........bg............gb........",
"........bg..............gb.......",
"........bg..............gb.......",
".......bg................gb......",
".......bg................gb......",
".......bg................gb......",
".......bg................gb......",
"........bg..............gb.......",
"........bg..............gb.......",
".........bg............gb........",
".........bg............gb........",
"..........bgg........ggb.........",
"...........bbgg....ggbb..........",
".............bbggggbb............",
"...............bbbb..............",

        
        ],
        ];
//}

//button constructers: {
var sbutton = function(x, y, s, txt, txtS, sceneTo) {
    textFont(fonts[2], 10);
    fill(102, 102, 102);
    strokeWeight(s / 26);
    stroke(255, 255, 255);
};
var button = function(x, y, s, txt, txtS, sceneTo) {
    textFont(fonts[2], 10);
    fill(102, 102, 102);
    strokeWeight(s / 26);
    stroke(255, 255, 255);
    if (dist(x, y, mouseX, mouseY) <= s / 2) {
        overButton = true;
        fill(col);
        if (click) {
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            scene = sceneTo;
            if (scene === game) {
                reset();
            }
        }
        
        s += amnt;
    }

    ellipse(x, y, s, s);
    //     pushMatrix();
    // scale(1);
    // Art4(x-86, y-66, 7, bcolors, 0, circ);
    fill(110, 110, 110);
    // popMatrix();
     arc(x, y, s, s, -70, 110);
    textSize(txtS);
    textAlign(CENTER, CENTER);
    fill(255, 255, 255);
    text(txt, x, y);
    noStroke();
};
var button2 = function(x, y, s, txt, txtS, sceneTo, a, swtr, tet,bought) {
    bought = false;
    textFont(fonts[2], 10);
    fill(102, 102, 102);
    strokeWeight(s / 26);
    stroke(255, 255, 255);
    if (dist(x, y, mouseX, mouseY) <= s / 2) {
        overButton = true;
        fill(64, 64, 64);
        if (bought === false) {
            if (click && coins >= a) {
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            //flash = 255;
            sweater = swtr;
            coins -= a;
            a = 0;
            
        }
        }else if (bought === true) {
            if (click) {
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            //flash = 255;
            sweater = swtr;
            
        }
        }
        
        s += 5;
    }
    
    ellipse(x, y, s, s);
    textSize(txtS);
    textAlign(CENTER, CENTER);
    fill(255, 255, 255);
    text(txt, x, y);
    text(tet, x+150, y);
    noStroke();
};
var button3 = function(x, y, s, txt, txtS, sceneTo, a, swtr, tet) {
    textFont(fonts[2], 10);
    fill(102, 102, 102);
    strokeWeight(s / 26);
    stroke(255, 255, 255);
    if (dist(x, y, mouseX, mouseY) <= s / 2) {
        overButton = true;
        fill(64, 64, 64);
        if (click) {
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            particles4.push(new Particle4(new PVector(x, y)));
            //flash = 255;
            sweater = swtr;
        }
        
        s += 5;
    }
    
    ellipse(x, y, s, s);
    textSize(txtS);
    textAlign(CENTER, CENTER);
    fill(255, 255, 255);
    text(txt, x, y);
    text(tet, x+150, y);
    noStroke();
};
if (wb === 1) {
    var hill = [
    [
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
"......................................................................................ggg",
"..............................................gggg..................................gggww",
"gg................................d.........ggggwwg..............................gggggwww",
"gwgg..............................dd.....ggggggggwwg............................gdgggggww",
"ddwdg...........................ddddddd.gdgdgggggwwwgg....................d.....ddggggggw",
"dddddg.d..d................d..dddddddddddddgggggggwwwwg...................dd..d.ddddggggd",
"dddddddddd....ooooooo.......ddddddddddddddddggdggggwwwwg..............d..dddddddddddddddd",
"ddddaaaaadddboooooooooood.ddddddddddddddddddddddddggdwwwgg....d....d.dddddddddddddddddddd",
"dddbaaaaaabbdodoooooooooodddddddddddddddddddddddddddddwwwwg..dd.....ddddddddddbbddddddddd",
"ddbbaaababbaadddooodoodddddddddddddddddddddddddddddddddwdwdddddddddddddddbdddbbdddddddddd",
"dbbaaaaabbbaabddddddddddddddddddddddddddddddddddddddddddddddddddddbddddddbbdbbddbddddddbd",
"bbbbabaabbbbbaaabdddddaaaaaaaaaaaaaddddddddddddddddddddddddddddddddbbdddddbbbbdbddddbddbd",
"bbbbbbbbbbbbbabbaaaaaaaaaaaaaaaaaaaaaaabdddddddddddddddddddddddbddddbbdbdddbbbbbbddbbbbbb",
"bbbbbbbbbbbbbbabbaaaaaaaaaaaaaaaaaaaaaaabaaaaabddddddddddddbddddbbdbbbbdbbbbbbbbbbbbbbbbb",
"bbbbbbbbbbbbbbbbbbaaaaaabaaaaaaaaaaaaaabbaaaaabbbddddbddddbbdddbbddbbbbbbbbbbbbbbbbbbbbbb",
"bbbbbbbbbbbbbbbbbbbbbaaabbbaaabaaabaaabbbbbbaaabbbbbbbbbbbbbbddbbbbbbbbbbbbbbbbbbbbbbbbbb",
"bbbbbbbbbbbbbbbbbbbbbbbbbbbbabbaabbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",

        ],
    [
"........................................................................................",
"........................................................................................",
"........................................................................................",
"........................................................................................",
"........................................................................................",
"........................................................................................", 
".....................................................bbbb...............................",
"...................................................bb....b..............................",
"..................................................b......b..............................",
"................................................bb........b.............................",
"...........................bb..................b...........b............................",
".........................bb..bbb..............b.............b...........................",
"........................b.......bb...........b..............b...........................",
"......................bb..........bbb.......b................b......bbbb................",
"....................bb...............b......b................b.....b....b...............",
"...................b..................b....b..................b...b......b..............",
"..................b....................bb.b....................b.b........b.............",
".................b.......................b......................bb.........b............",
"...............bb.......................b.........................b.........b...........",
"..............b........................b...........................bb........bb.........",
".............b........................b..............................b.........b........",
"...........bb........................b................................b.........b.......",
"..........b..........................b................................b..........b......",
".........b..........................b..................................b..........b.....",
"........b.........................bb....................................b.........b.....",
".......b.........................b.................................................b....",
".....bb........................bb...................................................bb..",
"...bb.........................b.......................................................bb",
"..b...........................b.........................................................",
".b..........................bb..........................................................",
"b.......................................................................................",
"........................................................................................",
"........................................................................................",
"........................................................................................",
"........................................................................................",
"........................................................................................",
"........................................................................................",
        ],
    ];
}else if (wb === 2) {
    var hill = [
    [
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
".........................................................................................",
"......................aaaaa..............................................................",
"....................aa..a..aa............................................................",
"...................a....a....a...........................................................",
"..................aaa...a...aaa..........................................................",
"..................a..a..a..a..a..........................................................",
".................a....a.a.a....a.........................................................",
".................a.....aaa.....a.........................................................",
".................aaaaaaaaaaaaaaa.........................................................",
".................a.....aaa.....a.........................................................",
".................a....a.a.a....a.........................................................",
"..................a..a..a..a..a..........................................................",
"..................a.a...a...a.a..........................................................",
"...................aa..aaa..aa..........................................................b",
".......g.....g......aaa.a.aaa..........................................................bb",
"b..g.ggggg....gg......aa.aa.........................................................b.bbb",
"bbggggggggggggggggaaaaa.ggaa..........b..............................................bbbb",
"ggggggggggggggggggggggggg..aa........bb............................................bbbbbb",
"gggggggggggggfgggggggggggggaa.g....bbbbbbb..b.................hhh.....hh.......b.bbbbbbbb",
"ggggggggfgggfgggggggggggggggggggbbbbbbbbbbbb........g........hhhhh...hhhh..b...bbbbbggggg",
"gggggggggfgffggggggggggggggggggggggbbbbbbbbbb.b.....g.g..g..hhrrrhh.hhhhhh.bbbbbbgggggggg",
"gggfggggfffffffgggggggggggggggggggggggggbbbbbbbb...g..gggggg.rrtrr...rttggggggggggggggfgg",
"ggfgfffffffffffffffggggggggfgggggggggggggggggggggggggggggggggggggg...rtggggggggggggggfggg",
"fffffffffffffffffffffgggggfggggggggggggggggggggggggggggggggggggggggggggggggggggfgggggffff",
"ffffffffffffffffffffffffffffgggfgggggggggggggggggggggggggggggggggggggggggggggggffffffffff",
"ffffffffffffffffffffffffffffffffffggggggggggggggggggggggggggggggggggggggggggggfffffffffff",
"fffffffffffffffffffffffffffffffffffgggggfggggggggggggggggggggggggggfgggggggffffffffffffff",
"fffffffffffffffffffffffffffffffffffffggffgggggggggffffffggggggggggfggggggffffffffffffffff",
"ffffffffffffffffffffffffffffffffffffffffffggggfggffffffffffggggggffgggfffffffffffffffffff",
"fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",

        ],    
    ];
}
    var clouds = [
[
".....................ddd....................",
".................ddddwwwd...................",
"................dwwwgwwwwddd................",
"...............dgwwwgwwwwwewdd..............",
"...............dgwwwwgwwwwwwwwd.............",
"...............dgewwwwwwwewwwwd.............",
"................dgggggwwggwwggd.............",
".................dgggdggdgggdd..............",
"..................ddd.dd.ddd................",
    ],
[
".................ddd........................",
"...............ddwwwdd......................",
"............dddggwwwwddddd..................",
"...........dwwwwgwwwwdwwwwddd...............",
"..........dwwwwwwwwwwwwwwwwddd..............",
"..........dwwwwwewwwwwwwwwwwwwdd............",
"..........dwwwwwwewwwwwwwwwwwwwwdd..........",
"..........dwwwwwgewwwwwwwwwwwwewwwd.........",
"...........dgwwwgewwwwewwwwgewggwwwd........",
"............dgggdgwwwggewwwggedggwd.........",
".............ddd.dgggggdgggddd.ddd..........",
"..................ddddd.ddd.................",


    ],
[
"................dddd....dddd................",
"...............dwwwwd..dwwwwd...............",
"..............dgwwwwwddgwwwwwd..............",
"..............dgwwwwwwegwwwwwwd.............",
".............ddgwwwwwwegwwwwwwd.ddd.........",
"............dwwggwwwwwegwwwwwwgdwwwd........",
"........ddddgwwggggwwweggwwwwgwwwwwwdd......",
".......dwwwwgwwwwwwwwwwweggwwwgwwwwwwwdd....",
"......dgwwwggggwwwwwgwwwwwwwwwgwwgwwwwwwd...",
"......dgwwwgggwwwwwgwwwwwgwwwwwggggwwwwwwdd.",
"....ddwwwwwwgwwwwwwgwwwwwgwwwwwwwwwwwwggeeed",
"...dggggwwwggwwwwwwgwwwwgegwwwwwwwwgggdddddd",
"...dddddgggdewwwggggwwwgddggwwwweggddd......",
"........ddd.deggddddgggd..dggggggdd.........",
".............ddd....ddd....dddddd...........",
    ],
    ];
    var colors5 = {
    "b": color(0, 0, 0), //black
    "w": color(255, 255, 255),
    "g": color(163, 163, 163), //grey
    "t": color(0, 176, 21), //dark grey
    "h":color(199, 2, 2),//red
    "r":color(148, 0, 0),//red
    "o":color(27, 0, 201),//blue
    "e":color(82, 212, 255),//blue
    "d":color(0, 103, 214), 
    "s":color(255, 237, 122),//bullet color
    ".": color(57, 84, 84, 0), //backgound
};
var colors6 = {
    "b": color(0, 0, 0), //black
    "w": color(110, 110, 110),
    "g": color(61, 61, 61), //grey
    "t": color(0, 176, 21), //dark grey
    "h":color(199, 2, 2),//red
    "r":color(148, 0, 0),//red
    "o":color(10, 2, 69),//blue
    "e":color(40, 58, 64),//blue
    "d":color(48, 48, 48), 
    "s":color(255, 237, 122),//bullet color
    ".": color(57, 84, 84, 0), //backgound
};
var c1 = 255;

var c2 = 158;

var c3 = 84;

var c4 = 319;

var c5 = 274;

var c6 = 0;
var float = -59;
var a;

//}
var star = [];
//draw stars loop {
for (var i = 0; i < 100; i++) {
    star.push(new PVector(random(0,width), random(0, height)));
}
//}

//once again check for which background images to use, with 'get'{
if (wb === 1) {
    //scene stuff {
    background(27, 25, 133);
    for (var i = 0; i < height; i ++) {
        //stroke(112, 179, 255, i / 2 + 95);
        stroke(92, 168, 255,i / 2 + 35);
        line(0, i, width, i);
    }
    noStroke();
    fill(255, 255, 255, 20);
    // for (var i = 28; i < 58; i+=1) {
    //     triangle(-3, -7, 13, -12, random(9, 493), random(50, 600));
    // }
    fill(255, 255, 255, 20);
    noStroke();
    
    filter(BLUR, 4);
    Art4(33, 235, 7, bcolors, 0, hill);
    Art4(c1, 200+sin(frameCount*5) * -3-float, 2, colors5, 2, clouds);
        
        Art4(c2, 244+sin(frameCount*5) * 3-float, 2, colors5, 1, clouds);
        
        Art4(c2+250, 155+sin(frameCount*5) * 3-float, 2, colors5, 2, clouds);
        
        
        Art4(c3, 291+sin(frameCount*5) * 5-float, 2, colors5, 2, clouds);
        
        
        Art4(c4, 290+sin(frameCount*5) * -4-float, 2.5, colors5, 2, clouds);
        
        
        Art4(c5, 123+sin(frameCount*5) * -5-float, 3, colors5, 0, clouds);
        
        
        Art4(c6, 175+sin(frameCount*-5) * -5-float, 3, colors5, 2, clouds);
        
    
        
    
        fill(16, 56, 0);
    rect(0, 600, width, 200);
    Art4(83, 109, 4, colors5, 0, clouds);
    
    filter(BLUR,2);
    var back = get();
}else if (wb === 2) {

    background(9, 0, 20);
    for (var i = 0; i < height; i ++) {
        stroke(38, 0, 115,i / 2 + 35);
        line(0, i, width, i);
    }
    noStroke();
    fill(255, 255, 255, 20);
    
    filter(BLUR, 2);
    for (var i = 0; i < star.length; i++) {
        noStroke();
        fill(255, 255, 255);
        rect(star[i].x, star[i].y, 1,1);

    }

    Art4(33, 235, 7, bcolors, 0, hill);
    Art4(c1, 217+sin(frameCount*5) * -3-float, 2, colors6, 2, clouds);
        
        Art4(c2+10, 237+sin(frameCount*5) * 3-float, 2, colors6, 1, clouds);
        
        Art4(c2+272, 155+sin(frameCount*5) * 3-float, 2, colors6, 2, clouds);
        
        
        Art4(c3, 221+sin(frameCount*5) * 5-float, 2, colors6, 2, clouds);
        
        
        Art4(c4+125, 257+sin(frameCount*5) * -4-float, 2.5, colors6, 2, clouds);
        
        
        Art4(c5+20, 123+sin(frameCount*5) * -5-float, 3, colors6, 0, clouds);
        
        
        Art4(c6-10, 169+sin(frameCount*-5) * -5-float, 3, colors6, 2, clouds);
        
    
        
    
        fill(16, 56, 0);
    rect(0, 600, width, 200);
    Art4(83, 109, 4, colors6, 0, clouds);
    // fill(0, 0, 0, 100);
    // rect(0, 0, width, height);
    filter(BLUR,2);

    var back = get();
}
//}
var menu = function() {
    background(0, 0, 0);
    for (var i = 0; i < height; i ++) {
    //stroke(112, 179, 255, i / 2 + 95);
    stroke(28, 28, 28,i / 2 + 35);
    line(0, i, width, i);
}    for (var i = 0; i < height; i ++) {
    //stroke(112, 179, 255, i / 2 + 95);
    stroke(28, 28, 28,i / 2 + 35);
    line(0, i, width, i);
}
    fill(255, 255, 255);
    textFont(fonts[2], 10);
    button(width/2, 300+byy, 150, "start", 26, story);
    textSize(40);
    button(width/2+120, 399+byy, 120, "how", 24, how);
    button(width/2-120, 399+byy, 120, "leaders", 16, leaders);
    button(width/2, 457+byy, 65, "shop", 13, shop);
    
    
    
    
};



var cn = 0;
var sise = 40;
var x1 = 90;
var y1 = 230;

var x2 = 90;
var y2 = 280;

var x3 = 90;
var y3 = 330;

var x4 = 90;
var y4 = 380;

 
var tra = 0;

var tra2 = 255;
var dtime = 0;
var distime = 0;
var stop = false;

var g1 = false;

var g2 = false;

var g3 = false;

var restime = 0;

var distime2 = 0;

var distime3 = 0;

var re = false;
var stop2 = false;
var stop3 = false;

var winners = ["Synapse - 91",];

how = function() {
    background(0, 0, 0);
    textFont(fonts[2], 60);
    textAlign(CENTER, CENTER);
    textSize(16);
    fill(125, 125, 125);
    text("HOW\n\n\nArrow keys to move, avoid traps,\nand obviously deadly objects.\n(And maybe not obvious ones too...)", 300, 250);
    button( 71, 460, 86, "back", 19, menu);
};
leaders = function() {
 
    
        background(0, 0, 0);
    textFont(fonts[2], 60);
    textAlign(CENTER, CENTER);
    textSize(30);
    fill(125, 125, 125);
    text("LEADERBOARD\n\n", 300, 150);
    textSize(20);
    for (var i = 0; i < winners.length; i ++) {
        text(winners[i], 300, i * 49+189);    
    }
    
    button( 71, 460, 86, "back", 19, menu);
};
story = function() {
    background(0, 0, 0);
    textFont(fonts[2], 60);
    textAlign(CENTER, CENTER);
    textSize(16);
    fill(125, 125, 125);
    text("WELCOME\n\n\nYou are a kid named Billy,attempting\n to traverse the dangers of trap \nworld.\nSo far, nobody has succeeded.\nBut you are determined\n to be the first.\n\n\nGood Luck!", 300,250);
    button( 46, 460, 76, "play", 15, game);
};
shop = function() {
    background(23, 23, 23);
    for (var i = 0; i < height; i ++) {
    //stroke(112, 179, 255, i / 2 + 95);
    stroke(28, 28, 28,i / 2 + 35);
    line(i-3000, -1000, width, i+200);
}

textSize(40);
pushMatrix();
// translate(-10, 10);
fill(120, 120, 120);
text("SHOP", width/2+2, 47);
fill(255, 255, 255);
text("SHOP", width/2, 46);
textSize(20);
text("coins: "+ coins, width/2-200, 47);
pushMatrix();
    
    button2(150, 220, 85, "$20", 20, story, 20, "blue", "blue");
    
    button2(150, 320, 85, "$40", 20, story, 40, "purple","purple");
    
    button2(150, 420, 85, "$60", 20, story, 60, "green","green");
    
    button2(150, 520, 85, "$90", 20, story, 90, "rainbow","rainbow");
    
    button2(150, 120, 85, "$0", 20, story, 90, "red","red");
button( 500, 100, 86, "back", 19, menu);
};
var blockSize = 27;
var messages = [
    "Welcome!",
    "You are in trap world.\nTry to survive.",
    "That is a spring.\nIt will launch you\nhigher than you can\n jump.\n\n",
    "Avoid spikes\nand other traps...",
    "1",
    "DANGER\ndo not enter\nunder ANY\ncircumstance.\n",
    "2",
    "3",
    "4",
    "You've made it though\nthe cave!\ncongratulations!\n",
    "one word, JUMP.",
    "6",
    "7",
    "8",
    "HAHAHAHAH!\nalmost got you!",
    "0",
    "a",
    "s",
    "e",
    "f",
    "g",
    "Well, that was\nfun!",
    "e",
    "Almost there!",
    "Jump on th blue\nthing.\n\n\n",
    "Well done! You've made it though\nWorld 1! Now lets see if you can pass World 2!",
    ];
var colors = [
    {
    "." : color(255, 255, 255, 0),
    "0" : color(80, 80, 80),
    "1" : color(120, 120, 110),
    "2" : color(51, 51, 42),
    },
    {
    "." : color(255, 255, 255, 0),
    "0" : color(168, 168, 168),
    "1" : color(199, 199, 199),
    "2" : color(148, 148, 148),
    "3" : color(222, 222, 222),
    
        
    }, {
        
    "." : color(255, 255, 255, 0),
    "1": color(0, 19, 224),
    "2": color(0, 17, 173),
    "3": color(0, 12, 120),
    "4": color(93, 0, 222),
    "5": color(60, 0, 117),
    "6": color(78, 0, 222, 100),
    }, {
        "." : color(255, 255, 255, 0),
        "0" : color(199, 186, 0),
        "1" : color(242, 169, 0),
        "2" : color(224, 187, 65),
        "3" : color(230, 164, 78),
        "4" : color(250, 198, 135),
        "5" : color(148, 137, 12)
    }, 
    {
        "." : color(255, 255, 255, 0),
        "0" : color(44, 217, 28),
        "1" : color(41, 191, 25),
        "2" : color(33, 158, 19),
        "3" : color(23, 110, 13),
    },{
        "." : color(255, 255, 255, 0),
        "0" : color(156, 107, 8),
        "1" : color(122, 73, 0),
        "2" : color(115, 78, 5),
        "3" : color(79, 57, 14),
        "4" : color(156, 117, 43),
        "6" : color(107, 107, 107),
    },
    {
        "." : color(255, 255, 255, 0),
        "0" : color(64, 64, 64),
        "1" : color(82, 84, 81),
        "2" : color(125, 115, 125),
        "3" : color(214, 214, 214),
        "4" : color(130, 0, 0),
        
    }, {
        "." : color(255, 255, 255, 0),
        "0" : color(237, 237, 237),
        "1" : color(217, 217, 217,100),
        "2" : color(200, 50, 255),
        "3" : color(173, 173, 173),
        "4" : color(79, 79, 79, 200),
        "5" : color(214, 0, 0),
        "6" : color(138, 8, 8),
    }, {
        "." : color(255, 255, 255, 0),
        "0" : color(230, 215, 200),
        "1" : color(235, 225, 205),
        "2" : color(240, 235, 210)
    }, {                    
        "." : color(255, 255, 255, 0),
        "0" : color(64, 64, 64),
        "1" : color(82, 82, 82)
    
    }, {
        
        "." : color(255, 255, 255, 0),
        "0" : color(9, 112, 1),
        "1" : color(5, 161, 26),
        "2": color(9, 135, 0),
        "3" : color(5, 161, 26,100),

    
    },
    {
        
        "." : color(255, 255, 255, 0),
        "0" : color(82, 58, 3),
        "1" : color(69, 117, 114),
        "2": color(47, 70, 71)    
    },
    {
        
        "." : color(255, 255, 255, 0),
        "0" : color(87, 60, 2),
        "1" : color(112, 80, 7),
        "2": color(184, 184, 180)  
    },
    {                    
        "." : color(255, 255, 255, 0),
        "0" : color(92, 58, 0),
        "1" : color(117, 70, 0)
    },
    {                    
        "." : color(255, 255, 255, 0),
        "0" : color(238, 111, 252),
        "1" : color(245, 10, 45),
        "2" : color(181, 4, 4),
        "3" : color(11, 171, 0),
        "4" : color(10, 115, 0),
    
    },
    {
        "." : color(255, 255, 255, 0),
        "0" : color(212, 255, 253),
        "1" : color(122, 122, 122),
        "2" : color(0, 16, 56)
    },
    {
        "." : color(255, 255, 255, 0),
    "0" : color(80, 80, 80),
    "1" : color(120, 120, 110),
    "2" : color(51, 51, 42),
    },
    {
        "." : color(255, 255, 255, 0),
        "0" : color(0, 0, 0),
        "1" : color(69, 69, 69),
        "2" : color(74, 74, 74),
        "3" : color(255, 119, 0),
        "4" : color(255, 64, 0),
    },
    {
        "." : color(255, 255, 255, 0),
        "0" : color(82, 82, 82),
        "1" : color(69, 69, 69),
        "2" : color(168, 168, 168),
        "3" : color(255, 119, 0),
        "4" : color(255, 64, 0),        
        },
        {
        "." : color(255, 255, 255, 0),
        "0" : color(82, 82, 82),
        "1" : color(69, 69, 69),
        "2" : color(168, 168, 168),
        "3" : color(255, 119, 0),
        "4" : color(255, 64, 0),        
        },
        {
        "." : color(255, 255, 255, 0),
        "0" : color(156, 107, 8),
        "1" : color(122, 73, 0),
        "2" : color(115, 78, 5),
        "3" : color(79, 57, 14),
        "4" : color(156, 117, 43),
        "6" : color(107, 107, 107),
    },
    {
        "." : color(255, 255, 255, 0),
        "0" : color(82, 82, 82),
        "1" : color(69, 69, 69),
        "2" : color(43, 30, 69),
        "3" : color(54, 51, 48),
        "4" : color(255, 64, 0),
    },
        {
    "." : color(255, 255, 255, 0),
    "0" : color(80, 80, 80),
    "1" : color(120, 120, 110),
    "2" : color(51, 51, 42),
    },
        {
    "." : color(255, 255, 255, 0),
    "0" : color(80, 80, 80),
    "1" : color(120, 120, 110),
    "2" : color(51, 51, 42),
    },

];

//}

// objects object{
var objects = objects || [
    {
        map : [
            "    0",
            "   01",
            "2201 ",
            " 22  ",
            "2 2  "
        ],
        color : {
            "." : color(255, 255, 255, 0),
            "0" : color(212, 255, 253),
            "1" : color(122, 122, 122),
            "2" : color(0, 16, 56)
          
        }
    }, {
        map : [
            "00000",
            "12121",
            "12121",
            "11111",
            " 0 0"
        ], 
        color : {
            "." : color(255, 255, 255, 0),
            "0" : color(232, 178, 0),
            "1" : color(242, 226, 0),
            "2" : color(0, 16, 56)
        }
    }
];
//}

//the all important pixelsize variable:
var pixelSize = 3;

//functions to draw level pixelart{
var drawPixelArt = function(bitmapNum, x, y, ps) {
    for (var i = 0; i < bitmaps[bitmapNum].length; i ++) {
        for (var j = 0; j < bitmaps[bitmapNum].length; j ++) {
            if (bitmaps[bitmapNum][i].charAt(j) === ".") {
                continue;
            }
            noStroke();
            fill(lerpColor(colors[bitmapNum][bitmaps[bitmapNum][i].charAt(j)], color (50, 30, 0), 0.2));
            rect(x + j * ps, y + i * ps, ps, ps);
        }
    }
};

var drawPixelArt2 = function(bitmapNum, x, y, ps) {
    for (var i = 0; i < objects[bitmapNum].map; i ++) {
        for (var j = 0; j < objects[bitmapNum].map[i]; j ++) {
            noStroke();
            fill(lerpColor(colors[bitmapNum][bitmaps[bitmapNum][i].charAt(j)], color (50, 30, 0), 0.2));
            rect(x + j * ps, y + i * ps, ps, ps);
        }
    }
};
//}


//keypress-storage array
var keys = [];

//sprites for player, ie: jump, idle maps, and health and mouse sprites, stored in arrays{
var jump = [
        [
"...............bbbb..............",
"..............bdsssb.............",
".............bdsssssb............",
"............bdsdsbdbsb...........",
"...........bbddssbsbsbb..........",
"..........bssbsdssdssbsb.........",
"..........bdsbddssssdbdb.........",
"...........bbbbdddsdbhb..........",
"...........brrbbbbbbrrb..........",
"............bhhrrrrrhb...........",
".............bhhhhrhbb...........",
"..............bhhrrbb............",
"..............brhhrhb............",
"..............brhhrrb............",
"..............bhhrrrb............",
"..............bbbbbbb............",
"..............beeeoob............",
".............bgeobeob............",
".............bgoebeob............",
".............bgobgob.............",
".............bbbbbb..............",

],
        [
"...............bbbb..............",
"..............bdsssb.............",
".............bdsssssb............",
"............bdsdsbdbsb...........",
"...........bbddssbsbsbb..........",
"..........bssbsdssdssbsb.........",
"..........bdsbddssssdbdb.........",
"...........bbbbdddsdbhb..........",
"...........brrbbbbbbrrb..........",
"............bhhrrrrrhb...........",
".............bhhhhrhbb...........",
"..............bhhrrbb............",
"..............brhhrhb............",
"..............brhhrrb............",
"..............bhhrrrb............",
"..............bbbbbbb............",
"..............beeeoob............",
".............bgeobeob............",
".............bgoebeob............",
".............bgobgob.............",
".............bbbbbb..............",

],
        [
"...............bbbb..............",
"..............bdsssb.............",
".............bdsssssb............",
"............bdsdsbdbsb...........",
"...........bbddssbsbsbb..........",
"..........bssbsdssdssbsb.........",
"..........bdsbddssssdbdb.........",
"...........bbbbdddsdbhb..........",
"...........brrbbbbbbrrb..........",
"............bhhrrrrrhb...........",
".............bhhhhrhbb...........",
"..............bhhrrbb............",
"..............brhhrhb............",
"..............brhhrrb............",
"..............bhhrrrb............",
"..............bbbbbbb............",
"..............beeeoob............",
".............bgeobeob............",
".............bgoebeob............",
".............bgobgob.............",
".............bbbbbb..............",

],
        [
"...............bbbb..............",
"..............bdsssb.............",
".............bdsssssb............",
"............bdsdsbdbsb...........",
"...........bbddssbsbsbb..........",
"..........bssbsdssdssbsb.........",
"..........bdsbddssssdbdb.........",
"...........bbbbdddsdbhb..........",
"...........brrbbbbbbrrb..........",
"............bhhrrrrrhb...........",
".............bhhhhrhbb...........",
"..............bhhrrbb............",
"..............brhhrhb............",
"..............brhhrrb............",
"..............bhhrrrb............",
"..............bbbbbbb............",
"..............beeeoob............",
".............bgeobeob............",
".............bgoebeob............",
".............bgobgob.............",
".............bbbbbb..............",

],
    ];
var idle = [
    [
"...............bbbb..............",
"..............bdsssb.............",
".............bdsssssb............",
"............bdsssddssb...........",
"............bdsdsbsbsb...........",
"............bdsssbdbsb...........",
".............bddssssdb...........",
"..............bdddddb............",
"..............bbbbbb.............",
".............brhhhhrb............",
"............brhhhhhhrb...........",
"............bhhhhrrbrb...........",
"...........bhhrbhhrbhrb..........",
"...........bbbbrhhhrbbb..........",
"...........bdsbhhhrrbsb..........",
"............bb.bbbbbbb...........",
"..............beoboeb............",
".............beeobeob............",
".............bggggbggb...........",
".............bbbbbbbbb...........",

],
    [
"...............bbbb..............",
"..............bdsssb.............",
".............bdsssssb............",
"............bdsssddssb...........",
"............bdsdsbsbsb...........",
"............bdsssbdbsb...........",
".............bddssssdb...........",
"..............bdddddb............",
"..............bbbbbb.............",
".............brhhhhrb............",
"............brhhhhhhrb...........",
"............bhhhhrrbrb...........",
"...........bhhrbhhrbhrb..........",
"...........bbbbrhhhrbbb..........",
"...........bdsbhhhrrbsb..........",
"............bb.bbbbbbb...........",
"..............beoboeb............",
".............beeobeob............",
".............bggggbggb...........",
".............bbbbbbbbb...........",

],
    [
"...............bbbb..............",
"..............bdsssb.............",
".............bdsssssb............",
"............bdsssddssb...........",
"............bdsdsbsbsb...........",
"............bdsssbdbsb...........",
".............bddssssdb...........",
"..............bdddddb............",
"..............bbbbbb.............",
".............brhhhhrb............",
"............brhhhhhhrb...........",
"............bhhhhrrbrb...........",
"...........bhhrbhhrbhrb..........",
"...........bbbbrhhhrbbb..........",
"...........bdsbhhhrrbsb..........",
"............bb.bbbbbbb...........",
"..............beoboeb............",
".............beeobeob............",
".............bggggbggb...........",
".............bbbbbbbbb...........",

],
[
"...............bbbb..............",
"..............bdsssb.............",
".............bdsssssb............",
"............bdsssddssb...........",
"............bdsdsssssb...........",
"............bdsbbbdbbb...........",
".............bddssssdb...........",
"..............bdddddb............",
"..............bbbbbb.............",
".............brhhhhrb............",
"............brhhhhhhrb...........",
"............bhhhhrrbrb...........",
"...........bhhrbhhrbhrb..........",
"...........bbbbrhhhrbbb..........",
"...........bdsbhhhrrbsb..........",
"............bb.bbbbbbb...........",
"..............beoboeb............",
".............beeobeob............",
".............bggggbggb...........",
".............bbbbbbbbb...........",

],
    ];
var maps = [
     [
"...............bbbb..............",
"..............bdsssb.............",
".............bdsssssb............",
"............bdsdssdssb...........",
"............bddssbsbsb...........",
"............bdsdsbdbsb...........",
".............bdsssssdb...........",
"..............bdsssdb............",
"..............bbbbbb.............",
".............brhhhhrb............",
"...........bbrrhhhhhrbb..........",
"..........bdbhhhhrrrrbsb.........",
"..........bssbbrhhrhhbdb.........",
"...........bb.brhhhrbbb..........",
"..............bhhhrrb............",
"..............bbbbbbb............",
".............beoebeob............",
"............beoeobeoobb..........",
"............bgggb.bgggb..........",
".............bbbb.bbbb...........",

],

    [


".................................",
"...............bbbb..............",
"..............bdsssb.............",
".............bdsssssb............",
"............bdsdssdssb...........",
"............bddssbsbsb...........",
"............bdsdsbdbsb...........",
".............bdsssssdb...........",
"..............bdsssdb............",
"..............bbbbbb.............",
".............bhhhhhbb............",
".............bhhhrhrb............",
"............bhrbhhrhsb...........",
"............bbbrhhhrsb...........",
"............bsbhhhrhbb...........",
".............bbbbbbbb............",
"..............beobeob............",
"..............beobeob............",
"...............bggbb.............",
"................bbb..............",

],

[
"...............bbbb..............",
"..............bdsssb.............",
".............bdsssssb............",
"............bdsdssdssb...........",
"............bddsssbsbb...........",
"............bdsdssbdbb...........",
".............bdsssssdb...........",
"..............bdsssdb............",
"..............bbbbbb.............",
"..............bbhhhrb............",
".............bbbbhhrb............",
"............bhbhsbhhb............",
"............bbbhsbhhb............",
".............bbbbhhrb............",
"..............bhhhrrb............",
"..............bbbbbbb............",
".............beoebeobb...........",
"............beoeo.beeeb..........",
"............bgggb.bbggb..........",
".............bbbb..bbb...........",

],
[


".................................",
"...............bbbb..............",
"..............bdsssb.............",
".............bdsssssb............",
"............bdsdssdssb...........",
"............bddsssbsbb...........",
"............bdsdssbdbb...........",
".............bdsssssdb...........",
"..............bdsssdb............",
"..............bbbbbb.............",
".............bhhhhhbb............",
".............bhhhhrrb............",
"............bhrbhhhrsb...........",
"............bbbrhhhhsb...........",
"............bsbhhhrhbb...........",
".............bbbbbbbb............",
"..............beoeeob............",
"..............beobeob............",
"...............bggbb.............",
"...............bbbb..............",

],
    ];
var mouse = [

[
"w............",
"ww...........",
"w6w..........",
"w66w.........",
"w666w........",
"w6666w.......",
"w66666w......",
"w666666w.....",
"w6666666w....",
"w66666666w...",
"w666666666w..",
"w6666666666w.",
"w666666wwwww.",
"w666w66w.....",
"w66w.w66w....",
"w6w..w66w....",
"ww....w66w...",
"......w66w...",
".......ww....",
".............",
],
    [
"w............",
"ww...........",
"www..........",
"wwww.........",
"wwwww........",
"wwwwww.......",
"wwwwwww......",
"wwwwwwww.....",
"wwwwwww......",
"wwwwww.......",
"....www......",
".....ww......",
".............",
        ],
    
    ];
var heart = [
    [
"...............bbbb..............",
"..............bdsssb.............",
".............bdsssssb............",
"............bdsssddssb...........",
"............bdsdsbsbsb...........",
"............bdsssbdbsb...........",
".............bddssssdb...........",
"..............bdddddb............",
"..............bbbbbb.............",
        ],
//     [
// "..00.00..",
// ".0110110.",
// "012111110",
// "011111110",
// "031111130",
// ".0311130.",
// "..03130..",
// "...030...",
// "....0....",
//         ],
    ];
//}
    
//which sprite is the player currently in?
var current_sprite = idle;

//stor blocks
var blocks = {};

//more player/boss variables, boss is presently unused{
var startX = 80, startY = 180;
var pSpeed = 3, pJump = 8, gAmount = 0.4;
var bossX = -55, bossY = -56, bossLives = 0;
var bossVel, bossYVel;
var playerLives = 3;
//}

//lose scene:
var lose = function() {

    stop = false;

    g1 = false;
    
    g2 = false;
    
    g3 = false;
    
    restime = 0;
    distime2 = 0;
    distime3 = 0;

    re = false;
    stop2 = false;
    stop3 = false;
    dtime = 0;
    distime = 0;
    deaths = 0;
    startY = 100;
    background(0, 0, 0);
    fill(255, 0, 0, tra);
    textFont(fonts[2], 20);
    textAlign(CENTER, CENTER);
    text("GAME OVER", width/ 2, height / 2);
    
    tra += 1;
    button(width/2, 500, 91, "menu", 20, menu);
    fill(0, 0, 0, tra2);
    rect(244,441,200,200);
    if (tra >= 200) {
        tra2 -= 2;
    }
    if (click) {
        scene = menu;
    }
    
    
};

//more variables {
var curLevel = 0;
var newLevel, nextLevel = false;
var world = 0;
var WORLDS = [];
var MAP = WORLDS[world];
//}


//check if two blocks or the player and block are colliding, if so, return pos1.x + pos1.w > pos2.x && pos1.x < pos2.x + pos2.w && pos1. y + pos1.h > pos2.y && pos1.y < pos2.y + pos2.h;  {
var collide = function(pos1, pos2) {
    return pos1.x + pos1.w > pos2.x && pos1.x < pos2.x + pos2.w && pos1. y + pos1.h > pos2.y && pos1.y < pos2.y + pos2.h;
};

//}

var designs = designs || {}; 

//replace strings:
var replaceStr = function(str, replacement, index) {
    var str2 = str.substring(0, index);
    var str3 = str.substring(index + 1, str.length);
    return str2 + replacement + str3;
};


//here's a bunch of stuff. These things include checking what kind of block is there when you hit it and what happens, ie: nothing = nothing happens, hurt = damages you and returns your player to startX and startY. etc Also includes blood function which pushes multiple particles through a particles array. {
var nothing = {
    left : function() {
        return;
    },
    right : function() {
        return;
    },
    top : function() {
        return;
    },
    bottom : function() {
        return;
    },
};

var solid = {
    left : function(obj, self) {
        obj.x = self.x - obj.w;
    },
    right : function(obj, self) {
        obj.x = self.x + self.w;
    },
    top : function(obj, self) {
        obj.y = self.y - obj.h;
        obj.canJump = true;
        obj.gravity = 0;
    },
    bottom : function(obj, self) {
        obj.y = self.y + obj.h;
        obj.gravity = 1;
    },
};
var exe = function(x, y) {
    

    explosions.push(
        {
            mx: x,
            my: y,
            x: -20,
            speed: 5,
            
            radius: 0,
            opacity: 255,
            
            
        }
        );
};
var blood = function(x, y) {
    deaths += 1;
    particles.push(new Particle(new PVector(x, y)));
    particles.push(new Particle(new PVector(x, y)));
    particles.push(new Particle(new PVector(x, y)));
    particles.push(new Particle(new PVector(x, y)));
    particles.push(new Particle(new PVector(x, y)));
    particles.push(new Particle(new PVector(x, y)));
    particles.push(new Particle(new PVector(x, y)));
    particles.push(new Particle(new PVector(x, y)));
    particles.push(new Particle(new PVector(x, y)));
    particles.push(new Particle(new PVector(x, y)));
    particles.push(new Particle(new PVector(x, y)));
};

var hurt = {
    left : function(obj) {
        blood(obj.x, obj.y);
        exe(obj.x+blockSize/2, obj.y+blockSize/2);
        obj.x = startX;
        obj.y = startY;
        obj.canJump = false;
        obj.gravity = 0;
        obj.dead = true;
    },
    right : function(obj) {
        blood(obj.x, obj.y);
        exe(obj.x+blockSize/2, obj.y+blockSize/2);
        obj.x = startX;
        obj.y = startY;
        obj.canJump = false;
        obj.gravity = 0;
        obj.dead = true;
    },
    top : function(obj) {
        blood(obj.x, obj.y);
        exe(obj.x+blockSize/2, obj.y+blockSize/2);
        obj.x = startX;
        obj.y = startY;
        
        obj.canJump = false;
        obj.gravity = 0;
        obj.dead = true;
    },
    bottom : function(obj) {
        blood(obj.x, obj.y);
        exe(obj.x+blockSize/2, obj.y+blockSize/2);
        obj.x = startX;
        obj.y = startY;
        obj.canJump = false;
        obj.gravity = 0;
        obj.dead = true;
    }
};

var bam = function(x, y) {
    particles3.push(new Particle3(new PVector(x, y)));
    particles3.push(new Particle3(new PVector(x, y)));
    particles3.push(new Particle3(new PVector(x, y)));
    particles3.push(new Particle3(new PVector(x, y)));
    particles3.push(new Particle3(new PVector(x, y)));
    particles3.push(new Particle3(new PVector(x, y)));
    particles3.push(new Particle3(new PVector(x, y)));
    particles3.push(new Particle3(new PVector(x, y)));
    particles3.push(new Particle3(new PVector(x, y)));
};
//bnc
var bounce = {
    left : solid.left,
    right : solid.right,
    top : function(obj, self) {
        self.el = ell;
        obj.y = self.y - obj.h;
        obj.canJump = false;
        obj.gravity = -pJump * 1.5;
    }, 
    bottom : solid.bottom
};

var coin = {
    left : function(obj, self) {
        if (!self.got) {
            coins ++;
            self.got = true;
            bam(obj.x+20, obj.y);
            MAP[curLevel][self.y / blockSize] = replaceStr(MAP[curLevel][self.y / blockSize], ".", self.x / blockSize);
        }
    }, 
    right : function(obj, self) {
        if (!self.got) {
            coins ++;
            self.got = true;
            bam(obj.x+20, obj.y);
            MAP[curLevel][self.y / blockSize] = replaceStr(MAP[curLevel][self.y / blockSize], ".", self.x / blockSize);
        }
    },
    top : function(obj, self) {
        if (!self.got) {
            coins ++;
            self.got = true;
            bam(obj.x+20, obj.y);
            MAP[curLevel][self.y / blockSize] = replaceStr(MAP[curLevel][self.y / blockSize], ".", self.x / blockSize);
        }
    },
    bottom : function(obj, self) {
        if (!self.got) {
            coins ++;
            self.got = true;
            bam(obj.x+20, obj.y);
            MAP[curLevel][self.y / blockSize] = replaceStr(MAP[curLevel][self.y / blockSize], ".", self.x / blockSize);
        }
    }
};

var ladder = {
    left : function(obj, self) {
        obj.canJump = true;
        obj.gravity = constrain(obj.gravity, -1, 1);
    }, 
    right : function(obj, self) {
        obj.canJump = true;
        obj.gravity = constrain(obj.gravity, -1, 1);
    },
    top : function(obj, self) {
        obj.canJump = true;
        obj.gravity = constrain(obj.gravity, -1, 1);
    },
    bottom : function(obj, self) {
        obj.canJump = true;
        obj.gravity = constrain(obj.gravity, -1, 1);
    }
};

var getSword = {
    left : function(obj, self) {
        if (obj.coins >= 40 && !self.bought) {
            obj.coins -= 40;
            obj.hasSword = true;
            self.bought = true;
        }
    }, 
    right : function(obj, self) {
        if (obj.coins >= 40 && !self.bought) {
            obj.coins -= 40;
            obj.hasSword = true;
            self.bought = true;
        }
    },
    top : function(obj, self) {
        if (obj.coins >= 40 && !self.bought) {
            obj.coins -= 40;
            obj.hasSword = true;
            self.bought = true;
        }
    },
    bottom : function(obj, self) {
        if (obj.coins >= 40 && !self.bought) {
            obj.coins -= 40;
            obj.hasSword = true;
            self.bought = true;
        }
    }
};

var gate = {
    left : function(obj, self) {
        obj.x = self.x - obj.w;
    },
    right : function(obj, self) {
        obj.x = self.x + self.w;
    },
    top : function(obj, self) {
        obj.y = self.y - obj.h;
        obj.canJump = true;
        obj.gravity = 0;
            world ++;
            MAP = WORLDS[world];
            curLevel = 0;
            obj.change = true;
            obj.x = 10;
            obj.y = 400;
        
    },
    bottom : function(obj, self) {
        obj.y = self.y + self.h;
        obj.gravity = 1;
    }
};

//}

//drawn message?
var drawnMessage = false;

//if you collide with a sign{
var sign = {
    left : function(obj, self) {
        if (drawnMessage) {
            return;
        }
        drawnMessage = true;
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(blockSize / 2);
        text(messages[curLevel], self.x + blockSize / 2, self.y - blockSize);
    }, 
    right : function(obj, self) {
        if (drawnMessage) {
            return;
        }
        drawnMessage = true;
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(blockSize / 2);
        text(messages[curLevel], self.x + blockSize / 2, self.y - blockSize);
    },
    top : function(obj, self) {
        if (drawnMessage) {
            return;
        }
        drawnMessage = true;
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(blockSize / 2);
        text(messages[curLevel], self.x + blockSize / 2, self.y - blockSize);
    },
    bottom : function(obj, self) {
        if (drawnMessage) {
            return;
        }
        drawnMessage = true;
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(blockSize / 2);
        text(messages[curLevel], self.x + blockSize / 2, self.y - blockSize);
    }
};
//}

/*
this is not fully filled out, missing about 10 objects.

0 - Stone
1 - Wood
2 - Crystal Gate
3 - Coin
4 - Grass
5 - Dirt
6 - Skull
7 - Virus
8 - Ruin
9 - Anvil
a - Hedge
b - Mushroom
c - Sign
d - Ladder
e - Flower
f - Sword
*/

//set amount of lives player has to 3:
var lifes = 3;

//assign each block character a collision. ie: sign, hurt, solid.etc {
var collisions = {
    "0" : solid,
    "1" : solid,
    "2" : gate,
    "3" : coin,
    "4" : nothing,
    "5" : solid,
    "6" : hurt,
    "7" : hurt,
    "8" : solid,
    "9" : hurt,
    "a" : solid,
    "b" : bounce,
    "c" : sign,
    "d" : ladder,
    "e" : nothing,
    "f" : getSword,
    "g" : solid,
    "h" : hurt,
    "i" : hurt,
    "j" : hurt,
    "k" : solid,
    "o" : hurt,
    "l" : solid,
    "m" : solid,
    "n" : solid,
    "*" : hurt,
};
//}

//assign kind of reactions null {
var reactionsLeft = {}, reactionsRight = {}, reactionsTop = {}, reactionsBottom = {};
//}

//loop through top, bottom, left, and right collisions{
for (var i in collisions) {
    reactionsLeft[i] = collisions[i].left;
    reactionsRight[i] = collisions[i].right;
    reactionsTop[i] = collisions[i].top;
    reactionsBottom[i] = collisions[i].bottom;
}
//}

//enemy constructors: {
var Enemy = function(x, y) {
    this.x = x * blockSize;
    this.y = y * blockSize;
    this.startX = this.x;
    this.startY = this.y;
    this.prevX = this.x;
    this.prevY = this.y;
    this.gravity = 0;
};
Enemy.prototype.display = function() {
    fill(255, 0, 0);
    rect(this.x, this.y, blockSize, blockSize);
};  
//}

//player & Block constructors: {
var Player = function(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.prevX = this.x;
    this.prevY = this.y;
    this.w = w;
    this.h = h;
    this.canJump = false;
    this.gravity = 0;
    this.d = "r";
    this.attackTime = 0;
    this.attacking = false;
    this.change = false;
    this.dead = false;
    this.invulnerable = false;
    this.timer = 60;
};
var Block = function(x, y, character, tmr) {
    this.el = blockSize;
    this.done = false;
    this.x = x * blockSize;
    this.y = y * blockSize;
    this.startX = this.x;
    this.startY = this.y;
    this.prevX = this.x;
    this.prevY = this.y;
    this.character = character;
    this.design = designs[character];
    this.w = blockSize;
    this.h = blockSize;
    this.got = false;
    this.activated = false;
    this.gravity = 0;
    this.timerr = 0;
};
//}

//a bunch more variables:{
var flip = -1;
var t = 0;
var t2 = 0;
var flip = -1;
var speed = 7;
var disp = 3;
player = new Player(startX, startY, blockSize, blockSize);
var walk = true;
//}

//more player functionalities{
Player.prototype.display = function() {
        if (this.hasSword && world !== 2) {
            pushMatrix();
            translate(this.x + blockSize / 2, this.y);
            rotate(-this.attackTime * (this.d === "l" ? -1 : 1));
            scale(this.d === "l" ? -1 : 1, 1);
            image(objects[0].img, blockSize / 10 * 3, -blockSize / 5);
            popMatrix();
        }
        if (!this.invulnerable || frameCount % 20 < 10) {
            image(objects[1].img, this.x, this.y);
        }

    };
Player.prototype.move = function() {
        this.moveX();
        this.moveY();
        this.attack();
    };
Player.prototype.moveX = function() {
        this.prevX = this.x;
        if (walk === true) {
            if (keys[LEFT]) {
                this.x -= pSpeed;
                this.d = "l";
            if (this.canJump === true) {
                if (frameCount % disp === 0) {
    particles5.push(new Particle5(new PVector(this.x+20, this.y+30)));
                }
            }
            }
            if (keys[RIGHT]) {
                this.x += pSpeed;
                this.d = "r";
                if (this.canJump === true) {
                if (frameCount % disp === 0) {
    particles5.push(new Particle5(new PVector(this.x, this.y+30)));
                }
                }
            
                }
        }
        if (blocks) {
            for (var i in blocks) {
                for (var j = 0; j < blocks[i].length; j ++) {
                    if (blocks[i][j].collide(this)) {
                        if (this.prevX < blocks[i][j].x) {
                            reactionsLeft[blocks[i][j].character] (this, blocks[i][j]);
                        }else {
                            reactionsRight[blocks[i][j].character] (this, blocks[i][j]);
                        }
                    }
                }
            }
            
        }
        
        if (this.x <= -this.w) {
            this.x = width - this.w;
            this.y --;
            if (curLevel > 0) {
                curLevel --;
                this.change = true;
                startX = this.x;
                startY = this.y;
            }
        }else if (this.x >= width) {
            this.x = 0;
            this.y --;
            if (curLevel < MAP.length - 1) {
                curLevel ++;
                this.change = true;
                startX = this.x;
                startY = this.y;
            }
        }
        
        if (collide(this, {x : bossX, y : bossY, w : designs.g.width, h : designs.g.height}) && !this.invulnerable) {
            this.invulnerable = true;
            this.gravity = -8;
            this.timer = 60;
            playerLives --;
        }

        this.timer --;
        if (this.timer < 0) {
            this.invulnerable = false;
        }
    };
// Player.prototype.moveY = function() {
    //     this.prevY = this.y;
    //     if ((keys[UP]) && this.canJump) {
    //         this.gravity = -pJump;
    //         this.canJump = false;
    //     }
    //     this.canJump = false;
    //     this.y += this.gravity;
    //     if (blocks) {
    //         for (var i in blocks) {
    //             for (var j = 0; j < blocks[i].length; j ++) {
    //                 if (blocks[i][j].collide(this)) {
    //                     if (this.prevY < blocks[i][j].x) {
    //                         reactionsTop[blocks[i][j].character] (this, blocks[i][j]);
    //                     }else {
    //                         reactionsBottom[blocks[i][j].character] (this, blocks[i][j]);
    //                     }
    //                 }
    //             }
    //         }
    //     }
        
    //     if (collide(this, {x : bossX, y : bossY, w : designs.g.width, h : designs.g.height}) && !this.invulnerable) {
    //         if (this.prevY < bossY) {
    //             bossLives --;
    //             bossYVel = 10;
    //         } else {
    //             this.invulnerable = true;
    //             this.timer = 60;
    //             playerLives --;
    //         }
    //         this.gravity = -8;
    //     }
        
    //     this.gravity += gAmount;
    // };
Player.prototype.moveY = function() {
        this.prevY = this.y;
        if (walk === true) {
            if ((keys[UP]) && this.canJump) {
                this.gravity = -pJump;
                this.canJump = false;
            }
        }
        this.canJump = false;
        this.y += this.gravity;
        if (blocks) {
            for (var i in blocks) {
                for (var j = 0; j < blocks[i].length; j++) {
                    if (blocks[i][j].collide(this)) {
                        if (this.prevY < blocks[i][j].y) {
                            reactionsTop[blocks[i][j].character](this, blocks[i][j]);
                        } else {
                            reactionsBottom[blocks[i][j].character](this, blocks[i][j]);
                        }
                    }
                }
            }
        }
        if (collide(this, {x : bossX, y : bossY, w : designs.g.width, h : designs.g.height}) && !this.invulnerable) {
            if (this.prevY < bossY) {
                bossLives --;
                bossYVel = 10;
            } else {
                this.invulnerable = true;
                this.timer = 60;
                playerLives --;
            }
            this.gravity = -8;
        }
        this.gravity += gAmount;
    };
Player.prototype.attack = function() {
        if (!this.hasSword) {
            return;
        }
        if (!this.attacking) {
            if (this.attackTime < 1) {
                if (keys[DOWN] || keys [32]) {
                    this.attacking = true;
                }
            }else {
                this.attackTime -= 10;
            }
        }else {
            this.attackTime += 10;
            if (this.attackTime > 50) {
                this.attacking = false;
            }
            if (!!blocks[false || "7"]) {
                for (var i = blocks[false || "7"].length - 1; i >= 0; i --) {
                    var bad = blocks[false || "7"][i];
                    if (this.x + blockSize * 2 > bad.x && this.x - blockSize < bad.x + blockSize && this.y + blockSize > bad.y && this.y < bad.y + blockSize) {
                        blocks[false || "7"].splice(i, 1);
                    }
                }
            }
        }
    };
    //}

//7th particle system {
var Particle7 = function(position) {
    this.acceleration = new PVector(0,0.1);
    this.velocity = new PVector(random(0.2, -0.2),random(0, 0));
    this.position = position.get();
    this.timeToLive = 150;
    this.prt = 0;

};
Particle7.prototype.run = function() {
    if (this.prt < 100) {
        this.update();
        this.display();
    }
};
Particle7.prototype.update = function() {
        this.velocity.add(this.acceleration);
        this.position.add(this.velocity);
        this.timeToLive -= 1;
        this.prt += 1;
    
};
Particle7.prototype.display = function() {
    noStroke();
    strokeWeight(2);
    
    fill(255, 106, 0, this.timeToLive);
    rect(this.position.x, this.position.y, 5, 12);
    
    
    // if (this.position.x >= Block.x && this.position.x <= Block.x + blockSize && this.position.y >= Block.y && this.position.y <= Block.y + blockSize) {
    //      = -100;
    // }
    if (this.position.x >= player.x && this.position.x <= player.x + blockSize && this.position.y >= player.y && this.position.y <= player.y + blockSize) {
        player.x = startX;
        player.y = startY;
        deaths += 1;
    }

};
Particle7.prototype.isDead = function() {
    if (this.prt < 100) {
        if (this.timeToLive < -31) {
            return true;
        }else {
            return false;
        }
    }
};
var particles7 = [];
//}

//block functions, display & collide {
Block.prototype.display = function() {
    if (this.character === "f" && player.hasSword) {
        return;
    }
    if (this.character === "3") {
        scale(1, 1);
        translate(0, 0);
    }
    image(this.design, this.x, this.y + (this.character === "3" ? -12-sin(frameCount * 2 + this.x * 2) * blockSize / 5 : 0)+(this.character === "2" ? -5-sin(frameCount * 2 + this.x * 2) * blockSize / 5 : 0));
    
    
    
    if (this.character === "9" && player.x + blockSize > this.x && player.x < this.x + blockSize && player.y > this.y + blockSize) {
        this.activated = true;
    }
    
    if (this.character === "k" && player.x + blockSize > this.x && player.x < this.x + blockSize && player.y > this.y + blockSize) {
            this.p = true;
            // this.pt = 0;
            // if (this.pt <= 100) {
            //     this.pt += 1;
            // this.pour = true;
            // }else {
            //     this.pour = false;
            // }
            
        
    }
     
        if (this.character === "h" && player.x + blockSize > this.x && player.x < this.x + blockSize && player.y > this.y + blockSize) {
        this.activated = true;
    }
        if (this.character === "g" && player.x + blockSize > this.x && player.x < this.x + blockSize && player.y <= this.y - blockSize) {
        this.activated = true;
    }
    if (this.character === "m" && player.x + blockSize > this.x && player.x < this.x + blockSize && player.y <= this.y - blockSize) {
        this.acti = true;
    }
        if (this.character === "n" && player.x + blockSize > this.x && player.x < this.x + blockSize && player.y <= this.y - blockSize) {
        this.actin = true;
    }
    //     if (this.character === "k" && player.x + blockSize >= this.x && player.x <= this.x + blockSize && player.y <= this.y - blockSize) {
    //     this.x = -1000;
    //                 explosions.push(
    //     {
    //         mx: this.x+12.5,
    //         my: this.y+12.5,
    //         x: -20,
    //         speed: 10,
            
    //         radius: 0,
    //         opacity: 255,
            
            
    //     }
    //     );
    // }
 
    if (this.character === "i" && player.y >= this.y && player.y <= this.y + blockSize) {
        this.act = true;
    }
    if (this.p === true) {
        this.pt = 0;
        this.pt += 1;
    }
    if (this.acti === true) {
        this.x += 7;
    }
    if (this.actin === true) {
        this.x -= 7;
    }
        if (this.pt <= 10) {
            this.pt += 1;
            this.pour = true;
        }else {
            this.pour = false;
            this.pt = 100;
        }
    if (this.pour === true) {
        particles7.push(new Particle7(new PVector(this.x+blockSize/2, this.y+blockSize/2)));
    }

    if (this.character === "j" && player.y >= this.y && player.y <= this.y + blockSize) {
        this.activ = true;
    }
    if (this.character === "2") {
        if (frameCount % 8 === 0) {
particles6.push(new Particle6(new PVector(this.x+13, this.y+20+ sin(frameCount*-5) * 5)));
    
    }
    }
    //     if (this.character === "o" && player.x + blockSize > this.x && player.x < this.x + blockSize && player.y <= this.y - blockSize) {
        //     explosions.push(
        // {
        //     mx: this.x,
        //     my: this.y,
        //     x: -20,
        //     speed: 5,
            
        //     radius: 0,
        //     opacity: 255,
            
            
        // }
        // );
    // }
    if (this.character === "7") {
        var angle = atan2(player.y - this.y, player.x - this.x) + 90;
        this.x += sin(angle);
        this.y -= cos(angle);
    }
    if (this.activated) {
        this.gravity += gAmount;
        this.y += this.gravity;
        this.timerr += 1;
    }
    if (this.act) {
        this.one = 0;
        this.one += 8;
        this.acc = 0;
        this.acc += 8;
        this.x -= 8;
    }
    if (this.activ) {
        this.one = 0;
        this.one += 8;
        this.acc = 0;
        this.acc += 8;
        this.x += 8;
    }
    if (this.character === "h") {
            
            if (this.timerr > 30) {
particles2.push(new Particle2(new PVector(this.x, this.y)));
particles2.push(new Particle2(new PVector(this.x, this.y)));
particles2.push(new Particle2(new PVector(this.x, this.y)));
particles2.push(new Particle2(new PVector(this.x, this.y)));
particles2.push(new Particle2(new PVector(this.x, this.y)));
particles2.push(new Particle2(new PVector(this.x, this.y)));
            }
        }
    if (this.character === "g" && this.y > height * 1.2) {
        this.x = -10000;
    }
    if (this.character === "g" && this.activated) {
        this.gravity += gAmount;
        this.y += this.gravity;
    }
 
    //|| this.character === "h"
    if (this.character === "9" && this.y > height * 1.2) {
        this.activated = false;
        this.gravity = 0;
        this.y = this.startY;
    }

};  

Block.prototype.collide = function(other) {
    return collide(this, other);
};
//}

//create new Level {  
newLevel = function() {
    blocks = {};
    for (var i = 0; i < MAP[curLevel].length; i++) {
        for (var j = 0; j < MAP[curLevel][i].length; j++) {
            if (MAP[curLevel][i][j] !== "." && MAP[curLevel][i][j] !== "p") {
                if (blocks[MAP[curLevel][i][j]] === undefined) {
                    blocks[MAP[curLevel][i][j]] = [];
                }
                blocks[MAP[curLevel][i][j]].push(new Block(j, i, MAP[curLevel][i][j]));
            }else if (MAP[curLevel][i][j] === "p") {
                player.x = j * blockSize;
                player.y = j * blockSize;
                startX = j * blockSize;
                startY = i * blockSize;
            }
            
        }
    }
};
//}

//push more stars! {
var star = [];
for (var i = 0; i < 100; i++) {
    star.push(new PVector(random(0,width), random(0, height)));
}
//}

//unused shine stuff {
var shine = function() {

};
//}

//backgrounds that I don't use a lot {
var bg = function(level) {
    if (level === 0) {
    }else {
        background(43, 43, 43);
    }
};
//}

//make new blocks{
var makeNew = function() {
    var isAny = false;
    for (var i in blocks) {
        isAny = true;
        break;
    }
    if (!isAny) {
        newLevel();
    }
};
//}

//more variables {
var ex = 0;
var r = -306;
var a = 0;
var b = -1000;
var bvel = 0;
var bouncing = false;
var ok = false;
var h = -12;
var yposition = 525;
var a = 0;
//}

//win scene
var win = function() {
    score = round(coins * 2.4 - deaths * 2.3);
    
    if (score < 0) {
        score = 0;
    }
    
    background(0, 0, 0);
    textAlign(CENTER, CENTER);
    
    fill(255, 255, 255);
    textSize(23);
    text("CONGRATULATOINS!", width/2,115);
    textSize(ex-6);
    text("You have made it through the trap world\nalive!\n\n\nYou got an overall score of: " + score + " \n\nYou died: " + deaths + " times\n\nand got: " + coins + " coins", width/ 2, height / 2);

    //jeez! quite the string 'eh?
    ex += 1;
    if (ex >= 21) {
        ex = 21;
        r += 10;
    }
    textSize(14);
    text("\n\nPost your overall score in the t&t\n and I will add it to the leaderboard,\nif it is high enough.\n\nspin-off proof required", r, height / 2 + 122);
    if (r >= width/2) {
        r = width/2;
    }
    // if (click) {
    //     flash = 255;
    //     scene = menu;
    // }
    
    bvel += 0.5;
    b += bvel;
    // if (ok === false) {
        if (b > yposition && ! bouncing) {
            bvel = h;
            // ok = false;
            bouncing = false;
            h += 2;
            

            
        }
            if (h >= 1) {
                bouncing = true;
                // a = lerp(a, 360, 0.1);
            }
            
    // }
    if (bouncing === true && b > yposition) {
        b = yposition;
    }
    // pushMatrix();
    // translate(width/2, b);
    // rotate(a);
    button(width/2, b, 91, "menu", 20, menu);
    // if (click) {
    //     flash = 255;
    //     scenle = menu;
    // }
    // popMatrix();
    // if (click) {
    //     scene = menu;
    // }
    
    
};

//pre-define colors so I can change them in the drawfunction with trignometery:
var clrs, clrs2;

//colors for backgrounds, and players. etc {
var colors3 = {
    "b": color(0, 0, 0), //black
    "g": color(171, 88, 0), //grey
    "t": color(0, 176, 21), //dark grey
    "h":color(199, 2, 2),//red
    "r":color(148, 0, 0),//red
    "o":color(27, 0, 201),//blue
    "e":color(22, 0, 166),//blue
    "d":color(207, 193, 122), 
    "s":color(255, 237, 122),//bullet color
    ".": color(57, 84, 84, 0), //backgound
};
var colors4 = {
    ".": color(255, 255, 255,0),
    
    "0": color(0, 0, 0),
    
    "1": color(255, 0, 0),
    
    "2": color(255, 255, 255),
    
    "3": color(158, 0, 0),

};
//}

//loop through player, background, and mouse arrays to draw pixelart functions: {
var Art = function(x, y, size, pallet, art, s) {
    pushMatrix();
    
    translate(player.x+5,player.y-5);
    scale(-flip,1);   
    
    for(var i = 0; i < s[art].length;i++) {
        
        for(var j = 0; j < s[art][i].length;j++) {
            
            fill(pallet[s[art][i][j]]);
            noStroke();

            rect(-30+j*size, 0+i*size, size, size);
        }
    
    }
    
    popMatrix();
    
};

var Art2 = function(x, y, size, pallet, art, s) {
    pushMatrix();
    
    translate(x, y);
    scale(1,1);   
    
    for(var i = 0; i < s[art].length;i++) {
        
        for(var j = 0; j < s[art][i].length;j++) {
            
            fill(pallet[s[art][i][j]]);
            noStroke();

            rect(j*size, i*size, size, size);
        }
    
    }
    
    popMatrix();
    
};

var Art3 = function(x, y, size, pallet, art, s) {
    pushMatrix();
    
    translate(mouseX+30, mouseY);
    
    for(var i = 0; i < s[art].length;i++) {
        
        for(var j = 0; j < s[art][i].length;j++) {
            
            fill(pallet[s[art][i][j]]);
            noStroke();

            rect(-30+j*size, 0+i*size, size, size);
        }
    
    }
    
    popMatrix();
    
};
//}

//which sprite in the players array are you currently on.
var Moving = 0;

//print how many lives you have left after you die 5 times{
var life = function() {
    
    player.x = startX;
    player.y = startY;
    
    background(0, 0, 0);
    pushMatrix();
    translate(123, 257);
    if (lifes === 3) {
        Art4(66, 24, 5, colors2, 0, heart);
        
        Art4(126, 24, 5, colors2, 0, heart);
        
        Art4(185, 24, 5, colors2, 0, heart);
    }
    if (lifes === 2) {
        Art4(66, 24, 5, colors2, 0, heart);
        
        Art4(126, 24, 5, colors2, 0, heart);
        
    }
    if (lifes === 1) {
        Art4(66, 24, 5, colors2, 0, heart);
    }
    // if (lifes <= 0) {
    //     lose();
    // }
    
    popMatrix();

};
//}

//how long do you show the life functions? 
var death_timer = 0;

//can't remember what this does.
var sty = 80;

//object of images.
var images = {
    'image1' : function() {
        fill(255, 0, 0);
        noStroke();
        rect(0, 0, 20, 20);
        return get(0, 0, 20, 20);
    }
};

//draw the game!!! & all the code that comes with it all packed in one function {
var game = function() {
    if (sweater === "purple") {
        pSpeed = 3.5;
    }
    if (sweater === "green") {
        pSpeed = 3.6;
    }
    if (sweater === "rainbow") {
        pSpeed = 4;
    }
    image(back, 0, 0);
    pushMatrix();
    // if (player.x < MAP.length)
    // translate(80+round(-player.x), height/2+180 -round(player.y));
    makeNew();
    drawnMessage = false;
    noStroke();
    bg(world);
    pushMatrix();

    for (var i in blocks) {
        for (var j = blocks[i].length - 1; j > -1; j --) {
            blocks[i][j].display();
            if (blocks[i][j].character === "7" && player.dead) {
                blocks[i][j].x = blocks[i][j].startX;
                blocks[i][j].y = blocks[i][j].startY;
            }
            if (blocks[i][j].got) {
                blocks[i].splice(j, 1);
            }
        }
    }

            
    popMatrix();
    // if (player.dead) {
    //     death_timer += 1;
        
    // }
    // if (death_timer >= 100) {
    //     player.dead = false;
    // }
    
    image(objects[1].img, 0, 0);
    player.display();
    player.move();
    if (nextLevel) {
        curLevel ++;
        newLevel();
        nextLevel = true;
    }
    if (player.change) {
        player.change = false;
        newLevel();
    }

    //text("Deaths: " + deaths, 10, 46);
    //text("Level: " + curLevel, 9,45);
    
    Art(flip+player.x, player.y, pixelSize-1.4, colors2, Moving, current_sprite);
    
    if (world === 2) {
        win();
    }
    if (world === 1) {
        wb = 2;
    }

    
    if (deaths >= 5) {
        lifes = 2;
        if (stop === false) {
            reset();
            // startY = sty;
            
            stop = true;
        }
        if (g1 === false) {
            if (distime < 200) {
                distime += 1;
                life();
            }else {
                //distime = 0;
                distime = 0;
                g1 = true;
            }
        }
    }
    if (deaths >= 10) {
        
        lifes = 1;
        
        if (stop2 === false) {
            reset();
            // startY = sty;
            stop2 = true;
        }
        
        if (distime2 < 200) {
            distime2 += 1;
            life();
        }else {
            //distime = 0;
        }
        
    }
    if (deaths >= 15) {
        lifes = 0;
      //stop = false;
        if (stop3 === false) {
            reset();
            // startY = sty;
            scene = lose;
            stop3 = true;
            tra = 0;

            tra2 = 255;
        }
        //scene = lose;
        // if (click) {
        //     reset();
        // }
    }
    if (curLevel <= 0) {
        if (player.x < 0) {
            player.x = 0;
        }
    }
    for (var i = particles.length-1; i >= 0; i--) {
        var p = particles[i];
        p.run();
        if (p.isDead()) {
            particles.splice(i, i);
        }
        
    }
    for (var i = particles3.length-1; i >= 0; i--) {
        var p = particles3[i];
        p.run();
        if (p.isDead()) {
            particles3.splice(i, i);
        }
        
    }

    for (var i = particles5.length-1; i >= 0; i--) {
        var p = particles5[i];
        p.run();
        if (p.isDead()) {
            particles5.splice(i, i);
        }
        
    }
    for (var i = particles6.length-1; i >= 0; i--) {
        var p = particles6[i];
        p.run();
        if (p.isDead()) {
            particles6.splice(i, i);
        }
        
    }
    
    
    for (var i = particles2.length-1; i >= 0; i--) {
        var p = particles2[i];
        p.run();
        if (p.isDead()) {
            particles2.splice(i, i);
        }
        
    }
    
    for (var i = particles7.length-1; i >= 0; i--) {
        var p = particles7[i];
        p.run();
        if (p.isDead()) {
            particles7.splice(i, i);
        }
        
    }
    for (var i = particles8.length-1; i >= 0; i--) {
        var p = particles8[i];
        p.run();
        if (p.isDead()) {
            particles8.splice(i, i);
        }
        
    }
    
    popMatrix();
button( 540, 60, 80, "back", 15, menu);
    fill(156, 156, 156);
    textAlign(LEFT, TOP);
    textSize(20);
    text("Coins: " + coins, 10, 10);
    // //text("Deaths: " + deaths, 10, 46);
    // score = round(player.coins * 2.4 - deaths * 2.3);
    // if (score < 0) {
    //     score = 0;
    // }
    //text("score: " + score, 10,46);
    fill(255, 255, 255);
    text("Coins: " + coins, 9, 9);
};
//}

//is the game loaded?
var loaded = loaded || false;

//if not, LOAD IT!!! {
var load = function() {
    for (var i = 0; i < bitmaps.length; i++) {
        background(255,255,255, 0);
        drawPixelArt(i, 0, 0, pixelSize);
        if (i < 10) {
            designs[String(i)] = get(0, 0, bitmaps[i][0].length * pixelSize, bitmaps[i].length * pixelSize);
        }else {
            designs[String.fromCharCode(i + 87)] = get(0, 0, bitmaps[i][0].length * pixelSize, bitmaps[i].length * pixelSize);
        }
    }
    for (var i = 0; i < objects.length; i ++) {
        background(255, 255, 255, 0);
        drawPixelArt2(i, 0, 0, pixelSize);
        objects[i].img = get(0, 0, blockSize, blockSize);
    }
    background(0, 0, 0);
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(40);
    text("Loading...", 250, 250);
    loaded = true;
    // if (loaded === true) {
    //     button( 71, 460, 86, "co", 19, menu);
    // }
};
//}

//more key codes for conveneiece.
/*
key codes:

0 - Stone
1 - Wood
2 - Crystal Gate
3 - Coin
4 - Grass
5 - Dirt
6 - Spikes
7 - ghost
8 - Ruin
9 - falling spike
a - Hedge
b - Mushroom
c - Sign
d - Ladder
e - Flower
f - Sword
*/

//reset when you die enough to display the life funciton{
reset = function() {
    distime = 0;
    WORLDS = [

            
        [
            [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".e..4e....4.c....444e..",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "00000000000000000000000",
                        ],
            [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".4444e.c.4.......444e55",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "00000000000000000000000",
                        ],
            [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "............aaaaa......",
                            "...........aaaaaaa.....",
                            "...........aaaaaaa.....",
                            "............aaaaa......",
                            "..............1........",
                            "..............1........",
                            "..e...........1........",
                            "555..c.4.b..e4143e444.e",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555505555555055555",
                            "00000000000000000000000",
                        ],
            [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".................e..44.",
                            "..e4.c....63..6..550555",
                            "05555555005555555550505",
                            "50555505555555505555055",
                            "50555505555555505555055",
                            "00000000000000000000000",
                        ],
            [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "...444444446e4464446444",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "00555555555550555555505",
                            "00000000000000000000000",
                        ],
            [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "......................0",
                            ".....................00",
                            "..................e.000",
                            ".................050000",
                            "................0900000",
                            "...............00.00000",
                            "....................000",
                            "...e..................0",
                            "5555444.e...c...3..3...",
                            "55555555500000000000000",
                            "00555555550000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                        ],
            [   
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "000......9.9.9.9.......",
                            "00.....................",
                            "0......................",
                            ".......................",
                            "....6.....3.3.3....6...",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                        ],
            [   
                                "00000000000000000000000",
                                "00000000000000000000000",
                                "00000000000000000000000",
                                "00000000000000000000000",
                                "00000000000000000000000",
                                "00000000000000000000000",
                                "00000000000000000000000",
                                "00000000000000000000000",
                                "00000000000000000000000",
                                "00000000000000000000000",
                                "00000000000000000000000",
                                "00000000000000000000000",
                                "00000000.9.00ggg0000000",
                                "00000.............00000",
                                ".......................",
                                ".........3.............",
                                ".......................",
                                "........00........0....",
                                "......000006..63.000...",
                                "00000000000000000000000",
                                "00000000000000000000000",
                                "00000000000000000000000",
                                "00000000000000000000000",
                            ],
            [   
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000000",
                            "00000000000000000000005",
                            "0000000000000000000005.",
                            "000000000000000g00000..",
                            "00000000000000gg000.9..",
                            "00000000000000gg0......",
                            "00000000999............",
                            "00000..................",
                            "00.....................",
                            "...............3.......",
                            ".............3.0.......",
                            "............30000......",
                            "...6..6....3000000.....",
                            "00000000000000000000555",
                            "00000000000000000000055",
                            "00000000000000000000005",
                            "00000000000000000000000",
                        ],
            [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "00.....................",
                            "0000g..................",
                            "0000...................",
                            "00.....................",
                            "0......................",
                            ".......................",
                            ".......................",
                            "....e...............e..",
                            ".3..55...c...44444e.555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ],
            [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".............3333............i",
                            ".......e.....0000......",
                            ".......000000..........",
                            "..4....................",
                            "55555....c.4e6666......",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ],
            [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "......3...3....3.0g0...",
                            ".....d000ggg0g0g0......",
                            ".....d......................i",
                            ".4e..d..4446466666e66..",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ],
            [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "..................8888.",
                            ".......0gg.......888888",
                            "......88gg0.....8880008",
                            ".....888gg80...88800000",
                            "...d8800gg080....000000",
                            "...d.000gg00j...i000000",
                            "...d.000gg00j...i000000",
                            "...d.000.000j...i00..00",
                            "...d.000gg00j...i00..00",
                            ".4.d.00066004466600..00",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ],
            [   
                            "........h..h...........",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "............00000000000",
                            "............99...9..9.9",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "........gggg00.........",
                            ".......0......gg.......",
                            ".....e0................",
                            "0....0.................",
                            "0.4006666666666.4......",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ],
            [   
                            "..............90.....9.",
                            "...............9.......",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "............................i",
                            ".......................",
                            "...........444..c.....e4",
                            ".........00500gg00050gg",
                            "44e44444500000gg00050g0",
                            "55555555550050gg00000g0",
                            "55555555555000gg00000g0",
                            "55555555555000gg0500000",
                            "55555555555555555555555",
                            
                        ],
            [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "000..000000000000000000",
                            "..9..999999999999999999",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......3..3..3..3......",
                            "00000000000000000000000",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ],
            [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".44.6..........e.......",
                            "55555.4444e...i5....44e",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ],
            [   
                            "...............00000000",
                            "...............99999999",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "...............g.......",
                            "..............ig.......",
                            "...............g.......",
                            "...............g0......",
                            "..............ig00.....",
                            "..............ig000....",
                            "0.............bg0000...",
                            "555555555555000g5555555",
                            "555555555555555g5555555",
                            "555555555555555g5555555",
                            "55555555555555565555555",
                            
                        ],
            [   
                            "....h...h...h..........",
                            ".......................",
                            ".....................55",
                            "..................55555",
                            "....................555",
                            ".......................",
                            "............................i",
                            "...............5..55555",
                            "...............d5..5555",
                            "..............5d....555",
                            "...............d.....55",
                            "...............d.....55",
                            "...............d.....55",
                            "...............d5....55",
                            "...............dd....55",
                            "...............5d....55",
                            "................d....55",
                            "................d....55",
                            ".4444444444.....5....55",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ],
            [   
                            "55555555555555555555555",
                            "55555555555555595555555",
                            "555555555555555.5555555",
                            "..5555555555555.5555555",
                            "...555555555555.5555555",
                            "......555555555.5555555",
                            "....................555",
                            "5555.................55",
                            "5555555555555...5555555",
                            "55555555555555..5555555",
                            "55555555555555..5555555",
                            "5...5555555555..5555555",
                            "5.5..555555555..5555555",
                            "5.55..55555.....5555555",
                            "5.555...555.....9555555",
                            "5...55.............i555",
                            "5...555555555555.555555",
                            "5........i55555....5555",
                            "5......................",
                            "5655555................",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ], 
            [   
                            "55555555555555555555595",
                            "555555555555555555555.5",
                            "555555555555559559555.5",
                            "55555555555555.55.555.5",
                            "55555555555555.55.555.5",
                            "55555555555555.55.555.5",
                            "55555555555555.55.555.5",
                            "55555555555555.55.555.5",
                            "5555555...........555.5",
                            "5555555...............5",
                            "5555555..............i5",
                            "5555555...55555555555.5",
                            "55555555...5555555555.5",
                            "55555555......i555555.5",
                            "555555555......555555.5",
                            "5555555555.....555555.5",
                            "55555555555...5555555.5",
                            "55555555555..555555...5",
                            "....5555....555555....5",
                            "..........55555555.5555",
                            "555555555555555555.....",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ],
            [   
                            ".................hhhhhh",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "55555j.................",
                            "55559..................",
                            "...9...................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "44....................e",
                            "555......c4..........i5",
                            "5555....5555..44e4..i55",
                            "5.....e5555555555555555",
                            "......55555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ],
            [   
                            ".............999999.i5.",
                            ".......................",
                            ".......................",
                            ".......................",
                            "..........d...3.3..3i5.",
                            "..........d..5555555555",
                            "..........d55.......i5.",
                            "..........d............",
                            "..........d.........i5.",
                            "..........d............",
                            "..........d.........i5.",
                            "..........d............",
                            "..........d.........i5.",
                            "..........d............",
                            "..........d.........i5.",
                            "..........5............",
                            ".......................",
                            ".......................",
                            ".....444e...b..44..ei5.",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ],
            [   
                            ".......................",
                            "4......................",
                            "5......................",
                            "5......................",
                            "5......................",
                            "5..6....3...................",
                            "555555...3.................i",
                            "5j9999....3................i",
                            "5j.........3...............i",
                            "9j.........3...............i",
                            "...........3...............i",
                            "...........3...............i",
                            "...........3...............i",
                            ".......................",
                            "e......................",
                            "5j.....................",
                            "5......................",
                            "5....................4.",
                            "5343434344..c444..e4455",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ],
            [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".....................e.",
                            ".....................55",
                            ".....................55",
                            "..........42.........5i",
                            ".4e.......555........55",
                            "55544.ce.55555..e444455",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            "55555555555555555555555",
                            
                        ],
            // [   
            //                 ".......................",
            //                 ".......................",
            //                 ".......................",
            //                 ".......................",
            //                 ".......................",
            //                 ".......................",
            //                 ".......................",
            //                 ".......................",
            //                 ".......................",
            //                 ".......................",
            //                 "......................e",
            //                 "......................5",
            //                 "......................5",
            //                 "......................5",
            //                 "......................5",
            //                 ".........4cs.4.........5",
            //                 ".......e555555........5",
            //                 ".44444.55555555.e4e4445",
            //                 "55555555555555555555555",
            //                 "55555555555555555555555",
            //                 "55555555555555555555555",
            //                 "55555555555555555555555",
            //                 "55555555555555555555555",
                            
            //             ],
        ],
         [
        [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".........c.............",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                        ],
[   
                            ".........99999.......99",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "......3................",
                            ".................................i",
                            ".......llllllll........",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                        ],
                        [   
                            "99999999999999999999999",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................i",
                            ".......................",
                            ".......................",
                            "......................i",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                        ],
                        [   
                            "..........9999999......",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......d................",
                            ".......d0nnmmmm3.......i",
                            ".......d........m.......i",
                            ".......d..3.3.3.m........i",
                            ".......d000000000.........i",
                            ".......d..................i",
                            ".......d..................i",
                            ".......d6..33...............i",
                            ".......d0gggggggg......",
                            ".......d...............",
                            "...c...d...............",
                            "lll00000gggggggg0000000",
                            "llllllllgggggggg0000000",
                            "llllllllgggggggggg00000",
                            "llllllll66666666lllgg00",
                        ],
                        [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "mj.....................",
                            "mj.....................",
                            "mj.....................",
                            "mj.....................",
                            "mj.....................",
                            "mj.....................",
                            "mj.....................",
                            "mj.....................",
                            "mj.....................",
                            "mj..................mmm",
                            "mj.................nnnn",
                            ".................m.mmmm",
                            "....c..........n.n.nnn6",
                            "0000lllllllllllllllllll",
                            "000llllllllllllllllllll",
                            "00lllllllllllllllllllll",
                            "0llllllllllllllllllllll",
                        ],
                        [   
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "..............33.......",
                            ".............nmn33.....",
                            "..6.....3..nmnmnmm.3...",
                            "..l6.nnmnn33nnnnnnmnnn.",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                        ],
                        [   
                            "66666666666666666666666",
                            "..........3............",
                            "..........3............",
                            "..........3............",
                            "..........3............",
                            "..........b............",
                            "..........l............",
                            ".......................",
                            "..............36.......",
                            "..............b6......i",
                            ".............3l6......i",
                            "..............d3...6.3i",
                            "..........3...dlllnllll",
                            "..........3...ddddddddl",
                            "..........b.........idl",
                            "..........l.........3dl",
                            "....................idl",
                            "....................3dl",
                            ".......b666666666666idl",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                        ],
                        [   
                            "999999999..............",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            ".......................",
                            "............2..........iiiiiiiiiii",
                            "............l..........",
                            "...........lll.........",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                            "lllllllllllllllllllllll",
                        ],
                        
            ],
         
        //world 2
        [
            [   
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                "4....................e.",
                "5....................55",
                "5....................55",
                "5........4...........55",
                "5.......e55555.......55",
                "5e44.4..5555555434e..55",
                "55555555555555555555555",
                "55555555555555555555555",
                "55555555555555555555555",
                "55555555555555555555555",
                
            ],
                     [   
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                ".......................",
                "4.....................e",
                "5.....................5",
                "5.....................5",
                "5..........2..........5",
                "5.......e55555........5",
                "5.4444..5555555..e444e5",
                "55555555555555555555555",
                "55555555555555555555555",
                "55555555555555555555555",
                "55555555555555555555555",
                
            ],
            [
                "           9",
                "              9",
                "            9",
                "               ",
                "     0",
                "     0",
                "     0         9",
                "     02", 
                "   0000000",
                "   0  d  00000000000",
                "   0  0",
                "   0   0000000000000",
                "   0d              0",
                "   0 000000000000  0",
                "   0 0333          0",
                "   0 000000000000000",
                "   0               0",
                "   00000000000000  0",  
                "                   0",
                "00000000000000000000"
            ], [
                "          9    9",
                "                   ",
                "",
                "            ",
                "  ",
                "  44e 4 e",
                "  0000000",
                "  8888188         ",
                "  8888188b  6",
                "00000000000000000000",
                "              337 ",
                "000000d 000000000000",
                "0     d         aaa0",
                "0     d        aaaa0",
                "0     d         aaa0",
                "0     d          1 0",  
                "0d    d           10",
                "0     d           10",
                "066   dc        3 10",  
                "000000000000000000000"
            ], [
                "",
                "",
                "       7",
                "",
                "",
                " ",          
                "             000",
                "            00  0",
                "     6      0 6 40",
                "0000000000aa00000000",
                "        aaaa",  
                "0000     aa    00a00",
                "0      481444 aaaaa0",
                "0   488818188  aaa 0",
                "0   8888888188d 1  0",
                "0 88          d 11 0",
                "0 8           d 11 0",
                "0 8        3  d101 0",
                "0 44464446444 101010",  
                "00006600000000000000"
            ], [
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "         c         6",
                "00000  0000000000000",
                "     30 7       6",
                "00  000         6",
                "0               6",
                "0               6",
                "0   66          0",
                "0   006     000 0  ",
                "0     06    0   0",
                "0      0  0 0 000",
                "0 3       060     ",
                "00006600000000000000"
    
            ], [
                "",
                "     9",
                "",
                "",
                "",
                "",
                "",
                "",
                "6      ",
                "000000000000000000d ",
                "                  d ",
                " 3                d ",
                " 0   0            d ",
                " 00  0            d ",
                "     0 00    0     d ",
                "     0 0    00     d ",
                "     060  066      d ",
                "   0 000   00      d ",
                "   0        07     d ",
                "00000000bb0000000000"
            ]
                
        ], 
    ];
    blocks = [];
    player = new Player(startX, startY, 10, blockSize);
    playerLives = 3;
    curLevel = 0;
    world = 0;

    MAP = WORLDS[world];

};
//}

//assign the pre-defined variable scene to menu
scene = menu;

//a bunch more variables{
var ws = maps;

var x = -150;

var dir = 5;

var dvel = 0;

var hit = false;

var wt = 0;

var wx = width/2-90;

var ex2 = -40;

var sinn;

var c1 = 0;

var c2 = 158;

var c3 = 84;

var c4 = 319;

var c5 = 0;

var c6 = 0;
var float = -59;

//}

//Finally, draw everything out in one function {
draw = function() {
    a += 1;

    pushMatrix();
    var imageKeys = Object.keys(images);
    for (var i = 0; i < imageKeys.length; i ++) {
        var key = imageKeys[i];
        
        var img = images[key];
        if (typeof img === 'function') {
            background(0, 0, 0, 0);
            images[key] = img();
        }
    }
    amnt = sin(frameCount*10)*5;
    //sweater color objects, changes sweater based on which one you buy, or have on: {
    if (sweater === "red") {
        colors2 = {
            "b": color(69, 40, 8), //black
            "g": color(171, 88, 0), //grey
            "t": color(0, 176, 21), //dark grey
            "h":color(199, 2, 2),//red
            //"h":clrs,
            "r":color(148, 0, 0),//red
            "o":color(27, 0, 201),//blue
            "e":color(22, 0, 166),//blue
            "d":color(207, 193, 122), 
            "6":color(0, 0, 0,200), 
            "s":color(255, 237, 122),//bullet color
            ".": color(57, 84, 84, 0), //backgound
        };
    }else if (sweater === "rainbow") {
        
        colors2 = {
            "b": color(69, 40, 8), //black
            "g": color(171, 88, 0), //grey
            "t": color(0, 176, 21), //dark grey
            "h":clrs,
            "r":clrs2,//red
            "o":color(27, 0, 201),//blue
            "e":color(22, 0, 166),//blue
            "d":color(207, 193, 122), 
            "6":color(0, 0, 0,200), 
            "s":color(255, 237, 122),//bullet color
            ".": color(57, 84, 84, 0), //backgound
        };
    }else if (sweater === "blue") {
        colors2 = {
            "b": color(69, 40, 8), //black
            "g": color(153, 77, 0), //grey
            "t": color(0, 176, 21), //dark grey
            "h":color(0, 19, 189),
            "r":color(0, 8, 92),//blue
            "o":color(103, 101, 110),//blue
            "e":color(41, 41, 41),//blue
            "d":color(207, 193, 122), 
            "6":color(0, 0, 0,200), 
            "s":color(255, 237, 122),//bullet color
            ".": color(57, 84, 84, 0), //backgound
        };
    }else if (sweater === "purple") {
        colors2 = {
            "b": color(69, 40, 8), //black
            "g": color(153, 77, 0), //grey
            "t": color(0, 176, 21), //dark grey
            "h":color(145, 0, 189),
            "r":color(74, 0, 92),//blue
            "o":color(27, 0, 201),//blue
            "e":color(22, 0, 166),//blue
            "d":color(207, 193, 122), 
            "6":color(0, 0, 0,200), 
            "s":color(255, 237, 122),//bullet color
            ".": color(57, 84, 84, 0), //backgound
        };
    }else if (sweater === "green") {
        colors2 = {
            "b": color(69, 40, 8), //black
            "g": color(153, 77, 0), //grey
            "t": color(0, 176, 21), //dark grey
            "h":color(3, 189, 0),
            "r":color(0, 92, 9),//blue
            "o":color(27, 0, 201),//blue
            "e":color(22, 0, 166),//blue
            "d":color(207, 193, 122), 
            "6":color(0, 0, 0,200), 
            "s":color(255, 237, 122),//bullet color
            ".": color(57, 84, 84, 0), //backgound
        };
    }
    //}
    
    sinn = sin(frameCount * 5) * 255;
    colorMode(HSB);
    clrs = color((0 / 5 + 0 + frameCount*2) % 255, 150, 255);
    clrs2 = color((200 / 5 + 0 + frameCount*2) % 255, 150, 255);
    colorMode(RGB);
    if (!loaded) {
        load();
    }else {
        scene();


    
        if (frameCount%speed === 0) {
            Moving=(Moving+1) % current_sprite.length;
        }
            if (t > 0 && t < 2) {
                flip = 1;
            }
            if (t2 > 0 && t2 < 2) {
                flip = -1;
            }
        click = false;
        cursor(overButton ? "pointer" : "default");
        overButton = false;
        rectMode(CORNER);
        fill(255, 255, 255,flash);
        noStroke();
        rect(0, 0, width, height);
        flash -= 15;
       // println(player.y);
    if (keys[UP] && !player.canJump) {
        current_sprite = jump;
        shadow = false;
    }
    else if (keys[LEFT]) {
        speed = 7;
        if (player.canJump) {
            current_sprite = maps;
        }
        t2 = 0;
        t += 1;
        if (t > 2) {
            t = 1;
        }
        
    }else if (keys[RIGHT]) {
        
        speed = 7;
        if (player.canJump) {
            current_sprite = maps;
        }
        t = 0;
        t2 += 1;
        if (t2 > 2) {
            t2 = 1;
        }
        
    }else {
        if (player.canJump) {
            shadow = true;
            current_sprite = idle;
        }
        
        speed = 30;
    }
    }
    // if (scene === game && scene !== life) {
    
    // }
    if (scene === menu) {
        //speed = 30;
        
        speed = 7;
        fill(120, 120, 120);
        textSize(ex2+19);
        text("Adventures In", 292,81);
        fill(255, 255, 255);
        textSize(ex2+20);
        text("Adventures In", 292,81);
        textSize(ex2+34);
        fill(120, 120, 120);
        text("Trap World",283,125);
        
        textSize(ex2+35);
        fill(255, 255, 255);
        text("Trap World",283,125);
        //Art2(x, 155, 5, colors2,Moving, ws);
        dvel += 0.3;
        ex2 += 1;
        if (ex2 >= 0) {
            ex2 = 0;
        }
        x += dvel;
        if (hit === false) {
            if (x > wx) {
                //dvel = -5;
                hit = true;
                
            }
        }
        if (hit === true) {
            if (x > wx) {
                x = wx;
                wt += 1;
            }
        }
        
        if (wt > 5) {
            speed = 30;
            ws = idle;
            if (Moving === 1) {
                if (wt > 20) {
                    fill(255, 255, 255, 200);
                    textSize(15);
                    text("*Press Start", 297,274);
                }
            }
        }


        
    }
    
    //logo(565,565);
    
        cursor("none");
    
        for (var i = particles4.length-1; i >= 0; i--) {
        var p = particles4[i];
        p.run();
        if (p.isDead()) {
            particles4.splice(i, i);
        }
        }
    
    
    noStroke();
    fill(255, 0, 0,100);
//image(images['image-1'], 20, 20, 40, 40);
    popMatrix();
Art3(0, 0, 0.7, colors2,0, mouse);
// if (frameCount % 8 === 0) {
// if (wb === 2) {
//     particles8.push(new Particle8(new PVector(-100, -100)));
// }
// }

};
//}

//handles mouse & key presses {
mouseClicked = function() {
    click = true;
};
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};

//}
//whew! That's all!
