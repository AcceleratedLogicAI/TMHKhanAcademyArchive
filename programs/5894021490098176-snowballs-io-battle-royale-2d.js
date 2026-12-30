var saveCode = 24; //Change this to skip ahead :D

/***
Welcome to Snowballs.io my 12'th official game, and the 2nd or 3rd Real Battle royale on Khan Academy!! 

RATE THIS GAME
down in the T&T there is a thread for Ratings, Simply replace the question marks with your rating and post it in the thread. Your feedback will be much appreciated by me!

Gameplay: ?/10
Complexity: ?/10
Enjoyment: ?/10
Lag: ?/10
Overall: ?/10
Extra input: ?


UPDATES: 
time glitch Fixed
Spectate Fixed
Circle glitch possibly fixed
Bullets more visible
pause button [incomplete]
Fix Gun glitch [incomplete]

ABOUT
I started this game in early january 2021 with gigantic hopes, imaginations and ideas. Soon after starting it, I realized that I didnt have the ability to create efficient enough code in order to keep it from lagging (Take my Hunted game for example)
but after taking a break for a while, my mind subconciously found a solution, and pushed it to the forefront of my mind: "Thats it!" I shouted, and rushed to my computer to do it.
The solution was Modes. I would have different modes that the A.I. would do, and have conditionals to switch them. After about 2 days of on and off programming, it was done.
I was thrilled at the outcome honestly, and thanks to VEXCESS and his team, lag is pretty much out of the question for those with a benchmark of 2700 or more. Sadly, after this I have to halt my programming because my parents would like me to get my drivers permit. But be sure to subscribe to know when i get back :)


CREDITS
VEXCESS + TEAM (Lag Reduction)
Leafer Studios (Camera follow idea)
Subscribers (Beta Testing + Feedback)
The Lord (for giving me the ability to comprehend)


EXPERIENCING PROBLEMS?
Simply Report the problem and scenario down in the T&T, and I will do my best to fix it.


FREQUENTLY ASKED QUESTIONS
Q. I use an apple mouse, and cant pick up items, what do I do?
A. Simply press the letter F instead 

Q. this game is really fun, but I am on an old computer, how do I reduce lag?
A. In the settings page, (button on the far right) change tini map to true, and 25 players to true

Q. I turned 25 players on, but the game starts off with 75 players, why?
A. your probably turned on 75 players in the settings, which overwrites the 25 players setting


SINCE YOUVE READ THIS FAR
why not consider subscribing? Its free, and on top of that, your name would be guarenteed to be a name on one of the cows in my next game (Specifically Moomoo.io). 

https://www.khanacademy.org/computer-programming/Sub_to_Corin_Fist/5781861949784064

***/
 
var showThumbnail = false;
var Debuging = false; //want to see how the A.I work?

frameRate(60);
var ActualFrames = 0;

//Subscribers have first Priority :)
var names = ["Poiema07", "JP", "Saphira", "AFpants", "Harry Potter", "Yaejoo", "Timothy", "Samwise", "Noah H.", "newninja", "Woolstone", "Starlight", "User", "Brutal Ninja", "Castle Crasher", "Viper Programming", "ClovenBob", "Owen Foley", "TML", "Cluttered Mind", "BrenErso", "byrondmaxwell", "Cosmic", "βlank Σxpression", "Preetham Sivalingam", "#[|CW11|]", "DFC", "Red Arrow", "The #1 Dragon Proponent", "Milligan", "CowboysFan232", "AlphaSierra", "PK", "Panth3r", "Alex Trounce","The No-Sock Guy","NL","Electric Dolphin",

    "Green Ghost", "Isaac Emerald", "Bennimus", "Arrowhead Co.", "Chester Banks", "Admin", "Hacker101", "Boom HAha", "Weeeee", "Corin", "Fists", "ApolloDragon", "Themselves", "the Dark Knight", "Lone Ranger", "Frozone", "Happy", "Friends", "Vexcess", "Cubic Coding", "Light runner", "Eregon Blaze", "Xenon", "Apex", "Loyalty", "Mr. JS", "Gray Wolf", "Xacer", "Willard", "Legolas Greenleaf", "Bryce", "Tegoon", "JentGent", "Python", "Weather", "Daniel T", "Tachyon", "Aqua217", "Kruxe"
];


/***Global Variables***/
var ww = width; //just making the width shorter
var hh = height; //and the height
var mx; //mouse X
var my; //mouse Y

textFont(createFont("Arial Bold")); //curly
textAlign(CENTER, CENTER); //In css it would be margin:auto
rectMode(CENTER); //squared?

var scene = "Load"; // dont know why i put this here
var keys = []; //dont want to many right?

var scaling = 1; //cool animations for scene switching
var scalespd = 0.1;
var decel = 0.00001;

var delagging = false; //make house less nice and players dumb
var smolPlayers = false; //bring down to 25 players
var bigPlayers = false;

var throwSnow = getSound("rpg/battle-swing"); //whap
var heal = getSound("rpg/step-heavy"); //slurp
var boost = getSound("rpg/water-bubble"); //Bang
var shoot = getSound("retro/hit1"); //Boom
var MySound = false; // you like sound?
var shootVolume = 0.10; // what about volume?
var volume = 0.20; //more?
var ss = 200 - 50; //distance to get to the center of the tree
var initGame = false; //Before the game starts..
var spectate = false; //if your spectating
var DeathFade = 140; //When You die, this fades
var enemy = []; //Enemy Array
var GameCalculated = false; //calculate game results
var beginTme = 0; //at the beginning of the game..
var smallMap = false; //Tini map

/***Collisions***/
function rectorec(x1, y1, x2, y2, w1, h1, w2, h2) {
    return (x1 + w1 > x2 && x1 < x2 + w2 && y1 + h1 > y2 && y1 < y2 + h2);
}

function ptorect(x1, y1, x2, y2, w2, h2) {
    return (x1 > x2 && y1 > y2 && x1 < x2 + w2 && y1 < y2 + h2);
}

function ctorect(cx, cy, cr, rx, ry, rw, rh) {
    var TsX = cx;
    var TsY = cy;

    if (cx < rx) {
        TsX = rx;
    } else
    if (cx > rx + rw) {
        TsX = rx + rw;
    }
    if (cy < ry) {
        TsY = ry;
    } else
    if (cy > ry + rh) {
        TsY = ry + rh;
    }

    var distX = cx - TsX;
    var distY = cy - TsY;
    var distance = sqrt((distX * distX) + (distY * distY));

    return (distance <= cr / 2);

}

/***UI kit — one look for every panel, button and title***/
var uiFont = createFont("Arial Bold");
var UI = {
    ink: color(17, 30, 54),
    ink2: color(34, 54, 88),
    line: color(124, 178, 238),
    ice: color(64, 156, 255),
    warm: color(255, 152, 38),
    good: color(84, 214, 130),
    muted: color(160, 186, 220),
};
var pageNames = {
    "Menu": "Home",
    "Gun Loadout": "Guns",
    "Instructions": "Help",
    "Battle Status": "Stats",
    "Missions": "Quests",
    "Loadout": "Outfits",
    "settings": "Settings",
};

function panel(x, y, w, h, r) {
    rectMode(CORNER);
    noStroke();
    fill(5, 15, 35, 60);
    rect(x, y + 6, w, h, r);
    fill(UI.ink, 228);
    stroke(UI.line, 60);
    strokeWeight(2);
    rect(x, y, w, h, r);
    noStroke();
}

//Chunky button with a pressed-in bottom edge; returns true while hovered
function uiButton(x, y, w, h, label, c, size) {
    var over = ptorect(mx, my, x, y, w, h);
    var down = over ? (mouseIsPressed ? 3 : -2) : 0;
    rectMode(CORNER);
    noStroke();
    fill(5, 15, 35, 70);
    rect(x, y + 7, w, h, 12);
    fill(lerpColor(c, color(0, 0, 0), 0.35));
    rect(x, y + 4, w, h, 12);
    fill(over ? lerpColor(c, color(255, 255, 255), 0.18) : c);
    rect(x, y + down, w, h, 12);
    fill(255, 255, 255, 45);
    rect(x + 5, y + down + 4, w - 10, h / 2 - 4, 8);
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(size || 20);
    text(label, x + w / 2, y + h / 2 + down);
    if (over) {
        cursor(HAND);
    }
    return over;
}

function tile(x, y, w, h, picked, over) {
    rectMode(CORNER);
    fill(over ? lerpColor(UI.ink2, color(255, 255, 255), 0.12) : UI.ink2);
    if (picked) {
        stroke(UI.ice);
        strokeWeight(3);
    } else {
        stroke(255, 255, 255, 18);
        strokeWeight(2);
    }
    rect(x, y, w, h, 10);
    noStroke();
}

function lockOverlay(x, y, w, h) {
    var cx = x + w / 2;
    var cy = y + h / 2;
    rectMode(CORNER);
    noStroke();
    fill(8, 16, 32, 175);
    rect(x, y, w, h, 10);
    noFill();
    stroke(UI.muted);
    strokeWeight(3);
    arc(cx, cy - 3, 14, 18, 180, 360);
    noStroke();
    fill(UI.muted);
    rect(cx - 9, cy - 3, 18, 14, 3);
}

//One half of a two-way switch (Hands/Hats, SnowGun/SnowBomb); returns true while hovered
function segTab(x, y, w, h, name, active) {
    var over = ptorect(mx, my, x, y, w, h);
    rectMode(CORNER);
    noStroke();
    if (active) {
        fill(UI.ice);
        rect(x + 3, y + 3, w - 6, h - 6, 9);
    } else if (over) {
        fill(255, 255, 255, 20);
        rect(x + 3, y + 3, w - 6, h - 6, 9);
    }
    fill(active ? color(255, 255, 255) : UI.muted);
    textAlign(CENTER, CENTER);
    textSize(17);
    text(name, x + w / 2, y + h / 2);
    if (over) {
        cursor(HAND);
    }
    return over;
}

//A keyboard key, right edge at x
function keycap(x, y, label) {
    textSize(15);
    var w = max(44, textWidth(label) + 22);
    rectMode(CORNER);
    noStroke();
    fill(150, 172, 205);
    rect(x - w, y - 18, w, 38, 8);
    fill(236, 243, 252);
    rect(x - w, y - 20, w, 35, 8);
    fill(UI.ink);
    textAlign(CENTER, CENTER);
    text(label, x - w / 2, y - 3);
}

//The box every pickup sits in
function lootTile(glow) {
    rectMode(CORNER);
    if (glow === true) {
        noStroke();
        fill(UI.ice, 70);
        rect(-6, -6, 62, 62, 14);
        stroke(UI.ice);
    } else {
        stroke(150, 175, 210);
    }
    strokeWeight(2);
    fill(255, 255, 255, 190);
    rect(0, 0, 50, 50, 10);
    noStroke();
}

//Top-down snowy pine, drawn at 2x so it stays sharp when the game scales it to 400px
function snowTree(a) {
    pushMatrix();
    translate(203, 203);
    noStroke();
    if (a === 255) {
        fill(10, 30, 50, 40);
        ellipse(8, 10, 370, 370);
    }
    var layers = [[196, 160, color(30, 104, 66)], [150, 120, color(42, 132, 80)], [100, 78, color(62, 160, 96)], [52, 40, color(84, 182, 112)]];
    for (var l = 0; l < layers.length; l++) {
        fill(layers[l][2], a);
        beginShape();
        for (var d = 0; d < 360; d += 15) {
            var r = d % 30 === 0 ? layers[l][0] : layers[l][1];
            vertex(cos(d + l * 7) * r, sin(d + l * 7) * r);
        }
        endShape(CLOSE);
    }
    //snow resting on the branches
    fill(245, 250, 255, a * 0.85);
    for (var d = 200; d < 300; d += 30) {
        ellipse(cos(d) * 150, sin(d) * 150, 46, 26);
        ellipse(cos(d + 15) * 95, sin(d + 15) * 95, 34, 20);
    }
    ellipse(-12, -14, 30, 22);
    if (a < 255) {
        //see-through canopy shows the trunk, which is what you actually bump into
        fill(120, 84, 52);
        rect(-50, -50, 100, 100, 22);
        fill(100, 68, 40);
        ellipse(0, 0, 50, 50);
    }
    popMatrix();
}

/***Scaling the page***/
function scaler() {
    if (scene !== "Game" || beginTme >= 0.5) {
        scaling -= scalespd;
        scalespd -= decel;
    }
    if (scaling <= 1) {
        scaling = 1;
    }

    scalespd = constrain(scalespd, 0, 10);
}

/**The Text Function**/
function write(txt, x, y, s, r) {
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    textAlign(CENTER);
    textSize(100);

    fill(5, 15, 35, 80);
    text(txt, 0, 10);
    fill(UI.ink);
    for (var a = 0; a < 360; a += 45) {
        text(txt, cos(a) * 7, sin(a) * 7);
    }
    fill(255, 255, 255);
    text(txt, 0, 0);
    popMatrix();
}

/***Notifications***/
function Notification(text, existTime) {
    this.x = -5;
    this.y = -80;
    this.speed = 5;
    this.existTime = existTime;
    this.existing = 0;
    this.text = text;
    this.colorOpacity = 255;

}
Notification.prototype.styles = function() {
    var a = constrain(this.colorOpacity, 0, 255);
    rectMode(CORNER);
    noStroke();
    fill(5, 15, 35, a * 0.3);
    rect(ww / 2 - 160, this.y + 56, 320, 52, 14);
    fill(UI.ink, a);
    rect(ww / 2 - 160, this.y + 50, 320, 52, 14);
    fill(UI.warm, a);
    ellipse(ww / 2 - 132, this.y + 76, 14, 14);
    fill(255, 255, 255, a);
    textAlign(CENTER, CENTER);
    textSize(20);
    text(this.text, ww / 2 + 8, this.y + 76);
};
Notification.prototype.update = function() {
    this.y += this.speed;
    this.speed *= 0.9;

    this.existing += 0.02;

    if (this.existing >= this.existTime) {
        this.colorOpacity -= 12;
    }
};
var notify = []; 

/***The Titles of the scenes, Loading and Logo***/
function TitleMenu() {
    write(pageNames[scene] || scene, ww / 2, 112, 0.6, 0);
    rectMode(CENTER);
    noStroke();
    fill(UI.ice);
    rect(ww / 2, 132, 70, 6, 3);
}
function Logo(x,y,s,s1,rot,color){
     fill(color);   
    stroke(0,0,0,10);
    pushMatrix();
    translate(width/2.08+x,height/3+y);
    scale(s,s1);
    rotate(rot);
pushMatrix();
    translate(-174,-174);
beginShape();
vertex(163, 61);
vertex(132, 72);
vertex(106, 86);
vertex(75, 131);
vertex(57, 176);
vertex(53, 201);
vertex(44, 221);
vertex(34, 252);
vertex(33, 135);
vertex(98, 70);
vertex(127, 44);
vertex(158, 47);
vertex(183, 57);
vertex(163, 61);
endShape(CLOSE);


beginShape();
vertex(158, 39);
vertex(258, 41);
vertex(347, 134);
vertex(330, 183);
vertex(310, 129);
vertex(282, 92);
vertex(246, 68);
vertex(231, 91);
vertex(197, 87);
vertex(210, 59);
vertex(193, 57);
vertex(159, 39);
endShape(CLOSE);


beginShape();
vertex(224, 358);
vertex(127, 360);
vertex(75, 306);
vertex(35, 265);
vertex(54, 211);
vertex(55, 214);
vertex(71, 270);
vertex(102, 306);
vertex(135, 328);
vertex(144, 308);
vertex(182, 308);
vertex(166, 337);
vertex(188, 338);
vertex(202, 347);
endShape(CLOSE);

beginShape();
vertex(258, 359);
vertex(205, 342);
vertex(205, 340);
vertex(223, 336);
vertex(263, 321);
vertex(307, 286);
vertex(329, 230);
vertex(350, 173);
vertex(350, 265);
endShape(CLOSE);
pushMatrix();
translate(-16,50);
rotate(-10);
beginShape();
vertex(186, 105);
vertex(152, 97);
vertex(96, 119);
vertex(78, 142);
vertex(60, 205);
vertex(94, 248);
vertex(115, 237);
vertex(132, 213);
vertex(93, 236);
vertex(78, 211);
vertex(93, 162);
vertex(129, 121);
vertex(216, 116);
vertex(175, 118);

endShape(CLOSE);

beginShape();
vertex(152, 265);
vertex(188, 299);
vertex(165, 294);
vertex(143, 282);
vertex(112, 266);
vertex(161, 182);
vertex(186, 120);
vertex(178, 128);
vertex(154, 119);
vertex(124, 120);
vertex(94, 132);
vertex(79, 142);
vertex(97, 115);
vertex(140, 95);
vertex(211, 93);
vertex(258, 94);
vertex(287, 115);
vertex(298, 131);
vertex(251, 112);
vertex(216, 116);
vertex(208, 133);
vertex(242, 156);
vertex(275, 171);
vertex(283, 207);
vertex(256, 179);
vertex(199, 164);
endShape(CLOSE);
popMatrix();
popMatrix();
    
popMatrix();    
noStroke();
}

//{
function SnowGun(x, y, color,r,s) {
    pushMatrix();
    translate(x, y);
    rotate(r);
    scale(s);
    fill(207, 207, 207);
    rectMode(CENTER);
    stroke(0, 0, 0);
    strokeWeight(1);
    rect(0, -12, 14, 62, 5);
    rect(0, 0, 14, 62, 5);
    rect(0, 0, 14, 4, 5);
    rect(0, 27, 14, 26, 5);
    fill(133, 133, 133);
    rect(0, -35, 14, 1, 5);
    fill(color);
    rect(-1, -16, 5, 28, 5);
    rect(0, 15, 18, 28, 5);


    for (var i = 0; i < 23; i += 3) {
        fill(56, 56, 56, 20);
        noStroke();
        rect(0, -5, +i, 75, 5);
    }

    popMatrix();
}

function SnowGun2(x, y, color,r,s) {
    pushMatrix();
    translate(x, y);
    rotate(r);
    scale(s);
    rectMode(CENTER);
    stroke(0, 0, 0);
    strokeWeight(1);
    fill(color);
    rect(0, 3, 18, 27, 2);
    fill(143, 143, 143);
    rect(0, -12, 14, 62, 5);
    rect(0, 0, 14, 62, 5);
    rect(0, 0, 14, 4, 5);
    rect(0, 27, 14, 26, 5);
    fill(71, 71, 71);
    rect(0, -35, 14, 1, 5);
    fill(43, 43, 43, 300);
    rect(0, 19, 13, 36, 5);
    fill(color);
    rect(0, 11, 14, 7, 2);
    rect(0, 21, 14, 7, 2);
    rect(0, -21, 4, 13, 2);
    for (var i = 0; i < 23; i += 3) {
        fill(56, 56, 56, 20);
        noStroke();
        rect(0, -5, +i, 75, 5);
    }

    popMatrix();
}

var Sprites = {
    logoTexture: function(){
        background(122, 122, 122);
        for(var i = 0;i<11818;i+=1){
        
            var a = random(83,103);
            fill(a,a,a);
            noStroke();
            pushMatrix();
                translate(random(0,width),random(0,height));
                rotate(-10);
                rect(0,0,50,1);
            popMatrix();
        }
        return get(0,0,width,height);
    },
    backgroundtext: function(){
        background(33, 33, 33);
        for(var i = -54;i<height;i+=10){
            for(var xx = 0;xx<width;xx+=5){
                var a = random(27,36);
            fill(a,a,a);
            noStroke();
            pushMatrix();
                translate(xx,height-i);
            triangle(-6,13,0+random(0,4),31+random(2,85),-11,-3);
            popMatrix();
        }}        
        return get(0,0,width,height);
    },
    Logofortexturing: function(){
        background(0,0,0,0);
        Logo(0,0,1,1,0,color(219, 219, 219));
        textSize(60);
        textFont(createFont("fantasy"));
        text("C o r i n  F i s t",width/2,height/1.1);
        textFont(uiFont); //fix: the logo set "fantasy" and never switched back
        return get(0,0,width,height);
    },
    logoShadows: function(){
        background(0,0,0,0);
        
        for(var i =0;i<10;i++){
            Logo(i/3,i/2,1+i/90,1+i/90,0,color(92, 11, 11,10));   
        }
        
        Logo(0,0,1.05,1.05,0,color(56, 56, 56,40));   
        Logo(14,1,1.05,0.87,0,color(0, 0, 0,30));   
        
        return get(0,0,width,height);        
    },
    texturedLogo:function(){
        Sprites.logoTexture.mask(Sprites.Logofortexturing);
        image(Sprites.Logofortexturing,0,0);
        return get(0,0,width,height);
    },    
    gameMap: function() {
        rectMode(CORNER);
        background(238, 244, 250);
        noStroke();
        for (var i = 0; i < 260; i++) {
            fill(random(1) < 0.5 ? color(255, 255, 255, 150) : color(214, 226, 240, 120));
            var d = random(4, 14);
            ellipse(random(10, ww - 10), random(10, hh - 10), d, d * 0.6);
        }
        stroke(222, 232, 244);
        strokeWeight(2);
        noFill();
        for (var i = 0; i < ww; i += 100) {
            line(i, 0, i, hh);
            line(0, i, ww, i);
        }
        return get(0, 0, ww, hh);
    },
    randomPlayer: function() {
        pushMatrix();

        translate(44, 53);
        stroke(250, 210, 185);
        strokeWeight(2);
        //Body
        fill(250, 226, 205);
        ellipse(0, 0, 70, 70);
        //Hat
        stroke(189, 27, 54);
        fill(214, 19, 19);
        arc(0, 0, 70, 70, 0, 180);
        arc(0, 0, 70, 22, -180, 0);
        fill(255, 255, 255);
        ellipse(0, 16, 20, 20);

        stroke(250, 210, 185);
        fill(250, 226, 205);
        ellipse(-30, -39, 20, 20);
        ellipse(43, -21, 20, 20);

        popMatrix();
        return get(0, 0, 97, 89);
    },
    Snowball: function() {
        pushMatrix();
        translate(18, 18);

        noStroke();
        fill(103, 179, 245, 20);
        for (var i = 0; i < 36; i++) {
            ellipse(0, 0, i, i);
        }
        fill(255, 255, 255, 20);
        for (var i = 0; i < 30; i++) {
            ellipse(0, 0, i, i);
        }
        popMatrix();
        return get(0, 0, 35, 35);
    },
    Tree: function() {
        snowTree(255);
        return get(0, 0, 406, 406);
    },
    TreeInvis: function() {
        snowTree(110);
        return get(0, 0, 406, 406);
    },
    Atomic: function() {
        pushMatrix();
        translate(103, 103);
        fill(255, 255, 255, 0);
        stroke(0, 0, 0);
        strokeWeight(4);
        ellipse(0, 0, 200, 200);
        fill(0, 0, 0);
        for (var i = -4; i < 307; i += 121) {
            arc(0, 0, 200, 200, i, i + 72);
        }
        popMatrix();
        return get(0, 0, 205, 205);
    },
    Skull: function() {
        rectMode(CORNER);
        pushMatrix();
        translate(-14, -15);
        scale(1.07);

        noStroke();
        fill(140, 140, 140, 180);
        beginShape();
        curveVertex(106, 130);
        curveVertex(106, 130);
        curveVertex(117, 117);
        curveVertex(129, 106);
        curveVertex(128, 103);
        curveVertex(123, 97);
        curveVertex(110, 78);
        curveVertex(94, 53);
        curveVertex(83, 32);
        curveVertex(73, 19);
        curveVertex(59, 19);
        curveVertex(50, 25);
        curveVertex(46, 35);
        curveVertex(47, 46);
        curveVertex(50, 52);
        curveVertex(48, 53);
        curveVertex(43, 51);
        curveVertex(33, 47);
        curveVertex(24, 49);
        curveVertex(17, 57);
        curveVertex(16, 71);
        curveVertex(26, 80);
        curveVertex(46, 89);
        curveVertex(70, 104);
        curveVertex(95, 123);
        curveVertex(108, 130);
        endShape();

        beginShape();
        curveVertex(270, 106);
        curveVertex(270, 106);
        curveVertex(281, 116);
        curveVertex(290, 127);
        curveVertex(295, 126);
        curveVertex(302, 121);
        curveVertex(322, 108);
        curveVertex(346, 94);
        curveVertex(368, 85);
        curveVertex(379, 79);
        curveVertex(385, 68);
        curveVertex(381, 55);
        curveVertex(369, 49);
        curveVertex(355, 50);
        curveVertex(346, 55);
        curveVertex(343, 53);
        curveVertex(348, 46);
        curveVertex(352, 34);
        curveVertex(348, 23);
        curveVertex(341, 18);
        curveVertex(332, 18);
        curveVertex(323, 22);
        curveVertex(315, 35);
        curveVertex(303, 58);
        curveVertex(292, 77);
        curveVertex(271, 106);
        endShape();

        beginShape();
        curveVertex(114, 262);
        curveVertex(114, 262);
        curveVertex(124, 272);
        curveVertex(137, 284);
        curveVertex(133, 290);
        curveVertex(124, 302);
        curveVertex(108, 326);
        curveVertex(91, 353);
        curveVertex(81, 373);
        curveVertex(71, 383);
        curveVertex(59, 382);
        curveVertex(47, 373);
        curveVertex(46, 359);
        curveVertex(50, 348);
        curveVertex(48, 346);
        curveVertex(42, 350);
        curveVertex(31, 353);
        curveVertex(19, 347);
        curveVertex(16, 336);
        curveVertex(19, 326);
        curveVertex(33, 317);
        curveVertex(54, 306);
        curveVertex(81, 288);
        curveVertex(114, 262);
        endShape();

        beginShape();
        curveVertex(261, 283);
        curveVertex(261, 283);
        curveVertex(272, 275);
        curveVertex(283, 264);
        curveVertex(287, 268);
        curveVertex(311, 285);
        curveVertex(341, 303);
        curveVertex(368, 315);
        curveVertex(383, 326);
        curveVertex(383, 341);
        curveVertex(376, 350);
        curveVertex(361, 352);
        curveVertex(345, 346);
        curveVertex(342, 346);
        curveVertex(347, 351);
        curveVertex(352, 366);
        curveVertex(347, 379);
        curveVertex(334, 383);
        curveVertex(320, 378);
        curveVertex(314, 368);
        curveVertex(299, 337);
        curveVertex(281, 311);
        curveVertex(261, 283);
        endShape();

        ellipse(199, 191, 190, 190);
        rect(150, 265, 14, 52);
        rect(179, 268, 13, 49);
        rect(207, 268, 12, 49);
        rect(233, 266, 13, 51);
        fill(0, 0, 0, 210);
        ellipse(146, 193, 56, 56);
        ellipse(253, 193, 56, 54);
        triangle(177, 243, 199, 208, 222, 244);
        popMatrix();
        return get(0, 0, 400, 400);
    },
    Setting: function() {
        background(0, 0);
        for (var i = 0; i < 360; i += 60) {
            pushMatrix();
            translate(19, 18);
            rotate(i);
            rectMode(CORNER);
            stroke(255, 255, 255);
            noFill();
            strokeWeight(8);
            ellipse(0, 0, 20, 20);
            rect(10, 0, 8, 0);
            popMatrix();
        }
        return get(0, 0, 36, 36);
    },
    Loadout: function() {
        pushMatrix();
        translate(18, 18);
        scale(0.9);
        noStroke();
        rectMode(CENTER);
        stroke(255, 255, 255);
        noFill();
        strokeWeight(3);
        ellipse(0, 0, 30, 30);
        arc(0, 3, 31, 35, -180, 0);
        ellipse(0, -9, 10, 10);
        ellipse(-10, 15, 10, 10);
        ellipse(10, 15, 10, 10);
        popMatrix();
        return get(0, 0, 70, 75);

    },
    GunSkin: function() {
        pushMatrix();
        translate(18, 18);
        scale(0.9);
        rotate(33);
        noStroke();
        rectMode(CENTER);
        stroke(255, 255, 255);
        noFill();
        strokeWeight(3);
        rect(0, 0, 27, 10);
        rect(0, 0, 12, 0);
        rotate(-12);
        rect(19, 8, 8, 21);
        rect(19, 8, 0, 12);
        arc(11, 10, 10, 10, -295, -144);
        popMatrix();
        return get(0, 0, 79, 85);
    },
    Help: function() {
        pushMatrix();
        translate(15, 18);

        rectMode(CENTER);
        stroke(255, 255, 255);
        strokeWeight(2);
        noFill();
        rect(0, 0, 24, 30);

        for (var i = 0; i < 24; i += 5) {
            rect(0, -10 + i, random(10, 20), 0);
        }

        popMatrix();
        return get(0, 0, 55, 68);
    },
    floorBoard: function() {
        rectMode(CORNER);
        noStroke();
        fill(191, 130, 65);
        rect(0, 0, 740, 740);


        for (var i = 0; i < 228; i += 20) {
            strokeWeight(2);
            stroke(0, 0, 0, 70);
            rect(i, 0, 0, 750);
            rect(i, random(49, 140), 20, 1);
            rect(i, random(0, 65), 20, 1);
        }
        return get(0, 0, 90, 90);
    },
    Missions: function() {
        pushMatrix();
        translate(18, 18);
        scale(1.4);
        noStroke();
        rectMode(CENTER);
        stroke(255, 255, 255);
        strokeWeight(3);
        noFill();
        ellipse(0, 0, 20, 20);
        strokeWeight(2);
        arc(0, 0, 10, 10, -90, 0);
        arc(0, 0, 10, 10, -266, -179);
        ellipse(0, 0, 2, 2);
        popMatrix();
        return get(0, 0, 67, 67);
    },
    Play: function() {
        pushMatrix();
        translate(18, 18);

        noStroke();
        rectMode(CENTER);
        stroke(255, 255, 255);
        noFill();
        strokeWeight(3);
        rect(0, 0, 30, 30);
        triangle(-7, -9, -7, 9, 7.5, 0);
        popMatrix();
        return get(0, 0, 69, 69);
    },
    upgrade: function() {
        pushMatrix();
        translate(23, 23);
        stroke(255, 255, 255);
        strokeWeight(4);
        noFill();
        ellipse(0, 0, 40, 40);
        strokeWeight(3);
        line(0, -14, 4, -8);
        line(0, -14, -3, -8);

        fill(255, 255, 255);
        noStroke();
        rectMode(CENTER);
        rect(-8, 2, 3, 20, 2);
        rect(0, -1, 3, 26, 2);
        rect(8, 2, 3, 20, 2);
        popMatrix();
        return get(0, 0, 89, 89);
    },
    backdrop: function() {
        image(Sprites.gameMap, 0, 0);
        image(Sprites.Tree, 60, 57, 203, 203);
        image(Sprites.Tree, 380, 288, 203, 203);
        image(Sprites.Tree, -56, 443, 203, 203);
        image(Sprites.Tree, 456, -120, 203, 203);
        image(Sprites.Snowball, 211, 443);
        image(Sprites.Snowball, 336, 229);
        image(Sprites.Snowball, 33, 316);
        rectMode(CORNER);
        noStroke();
        fill(22, 52, 100, 120);
        rect(0, 0, ww, hh);
        return get(0, 0, ww, hh);
    },
    Dresser: function() {
        rectMode(CORNER);
        pushMatrix();
        translate(1, 1);
        stroke(0, 0, 0);
        strokeWeight(3);
        fill(92, 43, 10);
        rect(0, 0, 200, 40);
        fill(120, 69, 36);
        noStroke();
        rect(20, 6, 160, 30);
        triangle(20, 6, 20, 36, 6, 20);
        triangle(180, 6, 180, 36, 195, 20);
        fill(214, 188, 149);
        rect(25, 12, 15, 20);
        rect(154, 10, 15, 20);
        popMatrix();
        return get(0, 0, 203, 43);
    },
    DrawerDown: function() {
        rectMode(CORNER);
        pushMatrix();
        translate(1, 1);
        //Drawer
        stroke(0, 0, 0);
        strokeWeight(3);
        fill(130, 130, 130);
        ellipse(30, 70, 10, 10);
        fill(148, 84, 16);
        rect(0, 0, 60, 70);
        fill(120, 69, 36, 70);
        for (var i = 0; i < 70; i += 10) {
            noStroke();
            rect(2, i + 2, 57, 6);
        }
        popMatrix();
        return get(0, 0, 64, 78);
    },
    DrawerUp: function() {
        rectMode(CORNER);
        pushMatrix();
        translate(63, 77);
        rotate(180);
        //Drawer
        stroke(0, 0, 0);
        strokeWeight(3);
        fill(130, 130, 130);
        ellipse(30, 70, 10, 10);
        fill(148, 84, 16);
        rect(0, 0, 60, 70);
        fill(120, 69, 36, 70);
        for (var i = 0; i < 70; i += 10) {
            noStroke();
            rect(2, i + 2, 57, 6);
        }
        popMatrix();
        return get(0, 0, 64, 78);
    },
    Gun1Black: function() {
        SnowGun(11, 44, color(0, 0, 0));
        return get(0, 0, 21, 85);
    },
    Gun1Red: function() {
        SnowGun(11, 44, color(227, 0, 19));
        return get(0, 0, 21, 85);
    },
    Gun1Blue: function() {
        SnowGun(11, 44, color(42, 107, 235));
        return get(0, 0, 21, 85);
    },
    Gun1Green: function() {
        SnowGun(11, 44, color(16, 204, 29));
        return get(0, 0, 21, 85);
    },
    Gun1Yello: function() {
        SnowGun(11, 44, color(255, 183, 0));
        return get(0, 0, 21, 85);
    },
    Gun1White: function() {
        SnowGun(11, 44, color(255, 255, 255));
        return get(0, 0, 21, 85);
    },
    Gun1Brown: function() {
        SnowGun(11, 44, color(135, 93, 42));
        return get(0, 0, 21, 85);
    },
    Gun1Purple: function() {
        SnowGun(11, 44, color(108, 13, 145));
        return get(0, 0, 21, 85);
    },
    Gun1Pink: function() {
        SnowGun(11, 44, color(250, 45, 219));
        return get(0, 0, 21, 85);
    },
    Gun1Orange: function() {
        SnowGun(11, 44, color(237, 139, 33));
        return get(0, 0, 21, 85);
    },

    Gun2Black: function() {
        SnowGun2(11, 44, color(0, 0, 0));
        return get(0, 0, 21, 85);
    },
    Gun2Red: function() {
        SnowGun2(11, 44, color(227, 0, 19));
        return get(0, 0, 21, 85);
    },
    Gun2Blue: function() {
        SnowGun2(11, 44, color(42, 107, 235));
        return get(0, 0, 21, 85);
    },
    Gun2Green: function() {
        SnowGun2(11, 44, color(16, 204, 29));
        return get(0, 0, 21, 85);
    },
    Gun2Yello: function() {
        SnowGun2(11, 44, color(255, 183, 0));
        return get(0, 0, 21, 85);
    },
    Gun2White: function() {
        SnowGun2(11, 44, color(255, 255, 255));
        return get(0, 0, 21, 85);
    },
    Gun2Brown: function() {
        SnowGun2(11, 44, color(135, 93, 42));
        return get(0, 0, 21, 85);
    },
    Gun2Purple: function() {
        SnowGun2(11, 44, color(108, 13, 145));
        return get(0, 0, 21, 85);
    },
    Gun2Pink: function() {
        SnowGun2(11, 44, color(250, 45, 219));
        return get(0, 0, 21, 85);
    },
    Gun2Orange: function() {
        SnowGun2(11, 44, color(237, 139, 33));
        return get(0, 0, 21, 85);
    },

};


//Falling snow over the menu backdrop
var flakes = [];
for (var i = 0; i < 80; i++) {
    flakes.push({ x: random(0, ww), y: random(0, hh), s: random(2, 5), v: random(0.5, 1.6) });
}
function menuBackdrop() {
    image(Sprites.backdrop, 0, 0);
    noStroke();
    for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.v;
        f.x += sin(frameCount * 2 + i * 37) * 0.4;
        if (f.y > hh + 5) {
            f.y = -5;
            f.x = random(0, ww);
        }
        fill(255, 255, 255, 120 + f.s * 25);
        ellipse(f.x, f.y, f.s, f.s);
    }
}

var curLoad = 0,
    loaded = false,
    loadFading = 0; //load variables

var Load = function() {
    var obj = Object.keys(Sprites);
    background(0, 0);
    Sprites[obj[curLoad]] = Sprites[obj[curLoad]]();
    curLoad++;
    background(36, 36, 36);
    if (curLoad < obj.length) {
        loaded = false;

    } else {
        loaded = true;
        scene = "Logo";
    }

    background(UI.ink);
    rectMode(CORNER);
    noStroke();
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(30);
    text("SNOWBALLS.IO", width / 2, height / 2 - 40);
    fill(255, 255, 255, 30);
    rect(width / 2 - 150, height / 2, 300, 12, 6);
    fill(UI.ice);
    rect(width / 2 - 150, height / 2, 300 * curLoad / obj.length, 12, 6);

};
//} Loading...

//{
//Shrinking the cover of the square
var letItShrink = false;

function transintologo(boxposx,boxposy,offsetx,offsety,randomSpd){
    this.x1 = boxposx;
    this.y1 = boxposy;
    this.x2 = offsetx;
    this.y2 = offsety;
    this.spdx = 10;
    this.spdy = 10;
    this.fade = 255;
    this.rspd = randomSpd;
}
transintologo.prototype.draw1 = function(){
    fill(255, 255, 255,this.fade);
    if(this.fade>254){
    noStroke();
    rect(this.x1,this.y1,15,15);
    }

};
transintologo.prototype.draw = function(){
    fill(10,10,10,this.fade);
    noStroke();
    rect(this.x1+this.x2,this.y1+this.y2,15,15);
};
transintologo.prototype.update = function(){
  
    this.x2-=this.spdx;
    this.y2-=this.spdy;
    
    this.spdx = this.x2/(this.rspd);
    this.spdy = this.y2/(this.rspd);
    
    if(this.x2>-1&&this.x2<1&&this.y2>-1&&this.y2<1){
        this.fade-=2;this.spdy = 0;
        this.spdx = 0;
    }

};
var tr = [];

/**Creating the blocks that cover the screen**/
for(var xx = 0;xx<width/2;xx+=15){
    for(var yy = 0;yy<height;yy+=15){
        tr.push(new transintologo(xx,yy,random(-500,-300),random(-500,height+500),random(10,20)));
        tr.push(new transintologo(xx+width/2,yy,random(500,300),random(-500,height+500),random(10,20)));
    }   
}


var daFade = 255;

function LogoScn(){
    this.ended = 200;
    this.FadeIn = -150;
}
LogoScn.prototype.draw = function(){
    rectMode(CORNER);
    this.ended = tr.length;
    
    image(Sprites.backgroundtext,0,0);
    image(Sprites.logoShadows,0,0);
    image(Sprites.logoTexture,0,0);


  
    for(var i = tr.length - 1; i >= 0; i--) {  
        tr[i].draw1();
    }    
    
    for(var i = tr.length - 1; i >= 0; i--) {  
        tr[i].draw();
        tr[i].update();
        if(tr[i].fade<=0){
            tr.splice(i,1);
        }
    }
    
    if(this.ended<=0){
        this.FadeIn+=2;
    }
    if(this.FadeIn>255){
        scene = "Menu";
    }
    
    fill(0,0,0,this.FadeIn);
    rect(0,0,width,height);
    rectMode(CENTER);
};
var LogoScn = new LogoScn();

//} Logo...

/***The Bottom Row of Buttons***/
function Button(x, y, w, h, page) {
    var over = ptorect(mx, my, x - w / 2, y - h / 2, w, h);

    //Looks
    if (scene === "Game") {
        uiButton(x - w / 2, y - h / 2, w, h, page === "Menu" ? "Return to Menu" : "Spectate", page === "Menu" ? UI.ice : UI.warm, 20);
    } else {
        rectMode(CENTER);
        noStroke();
        if (scene === page) {
            fill(UI.ice);
            rect(x, y, w, h, 12);
        } else if (over) {
            fill(255, 255, 255, 25);
            rect(x, y, w, h, 12);
        }
        pushMatrix();
        translate(x, y - 9);
        switch (page) {
            case "settings":
                image(Sprites.Setting, -15, -15, 30, 30);
                break;
            case "Loadout":
                image(Sprites.Loadout, -18, -19);
                break;
            case "Missions":
                image(Sprites.Missions, -18, -18);
                break;
            case "Battle Status":
                image(Sprites.upgrade, -18, -18, 70, 70);
                break;
            case "Instructions":
                image(Sprites.Help, -15, -17);
                break;
            case "Gun Loadout":
                image(Sprites.GunSkin, -22, -24);
                break;
            case "Menu":
                image(Sprites.Play, -19, -18);
                break;
        }
        popMatrix();
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(13);
        text(pageNames[page], x, y + 21);
    }

    //Control
    if (over) {
        cursor(HAND);
        if (mouseIsPressed) {
            if (scene !== page) {
                scene = page;
                scaling = 1.3;
                scalespd = 0.01;
                daFade = 100;
            }
            if (page === "Game" && enemy.length > 0) {
                spectate = true;
            }
        }
    }

}

function drawButton() {
    var pages = ["Menu", "Gun Loadout", "Instructions", "Battle Status", "Missions", "Loadout", "settings"];
    var slot = ww / pages.length;
    rectMode(CORNER);
    noStroke();
    fill(UI.ink, 235);
    rect(0, hh - 74, ww, 74);
    fill(UI.line, 50);
    rect(0, hh - 74, ww, 2);
    for (var i = 0; i < pages.length; i++) {
        Button(slot * i + slot / 2, hh - 37, slot - 10, 62, pages[i]);
    }
}

/***Transition fade****/
function transFade() {
    fill(UI.ink, daFade);
    noStroke();
    rectMode(CENTER);
    rect(ww / 2, hh / 2, ww, hh);
    daFade -= 2;
    noStroke();
}

/***Scenes***/

//{
function PlayButton() {
    if (uiButton(190, 352, 220, 62, "BATTLE", UI.warm, 30) && mouseIsPressed) {
        scene = "Game";
        initGame = false;
        scaling = 1.5;
        scalespd = 0.05;
    }
}

var Input = false;
var Name = "";

function NameInput() {
    var over = ptorect(mx, my, 190, 282, 220, 52);
    if (over && Input === false) {
        cursor(TEXT);
        if (mouseIsPressed) {
            Input = true;
        }
    }
    //Deselect
    if (Input === true && over === false && mouseIsPressed) {
        Input = false;
    }

    rectMode(CORNER);
    fill(236, 243, 252);
    if (Input === true) {
        stroke(UI.ice);
        strokeWeight(3);
    } else {
        noStroke();
    }
    rect(190, 282, 220, 52, 12);
    noStroke();

    textAlign(CENTER, CENTER);
    textSize(24);
    if (Name.length < 1) {
        fill(150, 165, 190);
        text("Enter name", ww / 2, 307);
    } else {
        fill(UI.ink);
        text(Name, ww / 2, 307);
    }

    //Blinking text thingy
    if (Input === true) {
        fill(UI.ink, 150 + sin(frameCount * 10) * 100);
        rectMode(CENTER);
        rect(ww / 2 + 3 + textWidth(Name) / 2, 308, 2, 28);
    }
}

//Putting it all together
function Scene_Menu() {
    menuBackdrop();

    textSize(100);
    write("SNOWBALLS.IO", ww / 2, 150, min(0.82, 540 / textWidth("SNOWBALLS.IO")), 0);

    rectMode(CENTER);
    noStroke();
    fill(UI.ink, 210);
    rect(ww / 2, 184, 210, 30, 15);
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(15);
    text("THE  BATTLE  ROYALE", ww / 2, 184);

    panel(170, 236, 260, 226, 20);
    fill(UI.muted);
    textAlign(CENTER, CENTER);
    textSize(14);
    text("YOUR NAME", ww / 2, 262);

    NameInput();
    PlayButton();

    fill(UI.muted);
    textAlign(CENTER, CENTER);
    textSize(13);
    text("WASD to move  ·  click to throw", ww / 2, 440);

    transFade();
}
//} Menu...

//{
var settingInfo = {
    "Delag": ["Delag", "Simpler roofs for slow computers"],
    "25 Players": ["25 Players", "Smaller lobby, less lag"],
    "75 Players": ["75 Players", "Bigger lobby, overrides 25"],
    "Sound": ["Sound", "Throws, shots and healing"],
    "Tini Map": ["Tiny Map", "Half-size map, faster rounds"],
};
function Switching(x, y, w, h, type) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.constant = false;
    this.type = type;
    this.knob = 0;
    this.held = false;
}
Switching.prototype.draw = function() {
    var over = ptorect(mx, my, this.x - this.w / 2, this.y - this.h / 2, this.w, this.h);

    //Controls: one flip per click
    if (over) {
        cursor(HAND);
        if (mouseIsPressed && this.held === false) {
            this.constant = !this.constant;
        }
    }
    this.held = mouseIsPressed;
    this.knob = lerp(this.knob, this.constant ? 1 : 0, 0.25);

    //The Looks
    var info = settingInfo[this.type];
    textAlign(LEFT, CENTER);
    fill(255, 255, 255);
    textSize(19);
    text(info[0], 140, this.y - 9);
    fill(UI.muted);
    textSize(13);
    text(info[1], 140, this.y + 12);

    var travel = this.w / 2 - this.h / 2;
    rectMode(CENTER);
    noStroke();
    fill(lerpColor(color(70, 88, 120), UI.good, this.knob));
    rect(this.x, this.y, this.w, this.h, this.h / 2);
    fill(255, 255, 255);
    ellipse(this.x - travel + this.knob * travel * 2, this.y, this.h - 8, this.h - 8);

    switch (this.type) {
        case "Delag":
            delagging = this.constant;
            break;
        case "25 Players":
            smolPlayers = this.constant;
            break;
        case "Sound":
            MySound = this.constant;
            break;
        case "75 Players":
            bigPlayers = this.constant;
            break;
        case "Tini Map":
            smallMap = this.constant;
            break;
    }

};

var delag = new Switching(430, 190, 64, 32, "Delag");
var smolPlayer = new Switching(430, 250, 64, 32, "25 Players");
var bgPlayer = new Switching(430, 310, 64, 32, "75 Players");
var youSound = new Switching(430, 370, 64, 32, "Sound");
var tiniMap = new Switching(430, 430, 64, 32, "Tini Map");

function Scene_Setting() {
    menuBackdrop();
    TitleMenu();
    panel(110, 152, 380, 316, 18);
    rectMode(CORNER);
    noStroke();
    fill(255, 255, 255, 14);
    for (var i = 0; i < 4; i++) {
        rect(130, 219 + i * 60, 340, 1);
    }
    delag.draw();
    smolPlayer.draw();
    bgPlayer.draw();
    youSound.draw();
    tiniMap.draw();
    transFade();
}
//} Settings...

//{
function Help_Text() {
    var cmdkeys = ["WASD", "Q", "SPACE", "L-CLICK", "R-CLICK / F", "M"];
    var instruct = ["Move", "Snowball", "Switch gun", "Shoot", "Pick up", "Map"];

    panel(60, 152, 480, 340, 18);
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(17);
    text("Collect snowballs and gear, avoid the shrinking\ncircle, and be the last one standing.", ww / 2, 196);

    for (var i = 0; i < 6; i++) {
        var x = i < 3 ? 190 : 430;
        var y = 262 + (i % 3) * 58;
        keycap(x, y, cmdkeys[i]);
        fill(255, 255, 255);
        textAlign(LEFT, CENTER);
        textSize(16);
        text(instruct[i], x + 12, y - 3);
    }

    fill(UI.muted);
    textAlign(CENTER, CENTER);
    textSize(14);
    text("Heal by clicking a med-kit, bandage or pill at the top", ww / 2, 458);
}

function Scene_Help() {
    menuBackdrop();
    TitleMenu();
    Help_Text();
    transFade();
}
//} Instructions...

//{
var loadout = {

    cap: 0,
    hand: 0,
    col: color(214, 13, 13),
};
var buyHand = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var buyHat = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var sect = "Hand";

function hatTexture(x, y, s, type, r) {
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    switch (type) {
        case 0:
            fill(250, 226, 205);
            noStroke();
            arc(0, -11, 50, 50, -360, 0);

            break;
        case 1:
            fill(227, 13, 13);
            break;
        case 2:
            fill(0, 0, 0);
            break;
        case 3:
            fill(250, 197, 63);
            break;
        case 4:
            fill(65, 154, 250);
            break;
        case 5:
            fill(32, 189, 50);
            break;
        case 6:
            fill(189, 105, 32);
            break;
        case 7:
            fill(255, 148, 61);
            break;
        case 8:
            fill(255, 61, 255);
            break;
        case 9:
            fill(148, 13, 148);
            break;
        case 10:
            fill(255, 255, 255);
            break;
        case 11:
            stroke(82, 82, 82);
            strokeWeight(4);
            fill(166, 166, 166);
            arc(0, 0, 70, 70, -180, 0);
            arc(0, -1, 70, 49, 0, 180);
            arc(0, 11, 61, 70, -180, 0);
            arc(0, 20, 31, 47, -180, 0);
            break;
        case 12:

            stroke(140, 107, 59);
            strokeWeight(3);

            fill(199, 171, 109);
            arc(0, -4, 90, 68, 0, 386);
            arc(0, 0, 90, 58, 0, 180);

            fill(199, 171, 109);
            ellipse(0, -3, 53, 50);

            stroke(140, 107, 59);
            strokeWeight(3);
            fill(199, 171, 109);
            ellipse(0, -5, 50, 44);
            break;
        case 13:
            stroke(79, 0, 79);
            strokeWeight(4);
            fill(79, 15, 79);
            arc(0, 0, 70, 70, -180, 0);
            arc(0, -1, 70, 54, 0, 180);
            stroke(94, 29, 94);
            strokeWeight(5);
            ellipse(0, 0, 50, 50);
            stroke(117, 47, 117);
            ellipse(0, 0, 30, 30);
            stroke(148, 62, 148);
            ellipse(0, 0, 10, 10);
            break;
        case 14:
            stroke(66, 66, 66);
            strokeWeight(2);
            fill(64, 64, 64);
            arc(0, 0, 70, 70, -180, 0);
            arc(0, -1, 70, 66, 0, 180);
            stroke(126, 223, 230);
            strokeWeight(3);
            ellipse(0, 0, 55, 55);
            for (var i = 47; i < 60; i++) {
                noFill();
                stroke(84, 202, 217, 30);
                strokeWeight(5);
                ellipse(0, 0, i, i);
            }
            break;




    }
    if (type <= 10 && type >= 1) {
        stroke(0, 0, 0, 60);
        arc(0, 0, 70, 70, -180, 0);
        arc(0, -1, 70, 22, 0, 180);
        fill(255, 255, 255);
        ellipse(0, -16, 20, 20);
    }

    popMatrix();
}

function handTexture(x, y, s, type, r) {
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    switch (type) {

        case 0:
            fill(250, 226, 205);
            break;

        case 1:
            fill(227, 13, 13);
            break;

        case 2:
            fill(0, 0, 0);
            break;

        case 3:
            fill(250, 197, 63);
            break;

        case 4:
            fill(65, 154, 250);
            break;

        case 5:
            fill(32, 189, 50);
            break;

        case 6:
            fill(189, 105, 32);
            break;

        case 7:
            fill(255, 148, 61);
            break;

        case 8:
            fill(255, 61, 255);
            break;

        case 9:
            fill(148, 13, 148);
            break;

        case 10:
            fill(255, 255, 255);
            break;
        case 11:
            fill(179, 179, 179);
            break;
        case 12:
            fill(219, 197, 153);
            break;
        case 13:
            stroke(0, 0, 0, 30);
            strokeWeight(2);
            fill(158, 29, 158);
            ellipse(0, 0, 20, 20);
            noFill();
            stroke(112, 0, 112);
            strokeWeight(2);
            ellipse(0, 0, 12, 12);
            ellipse(0, 0, 5, 5);
            break;
        case 14:
            stroke(0, 0, 0, 30);
            strokeWeight(2);
            fill(77, 77, 77);
            ellipse(0, 0, 20, 20);
            noFill();
            stroke(107, 209, 227, 70);
            strokeWeight(2);
            for (var i = 6; i < 12; i++) {
                ellipse(0, 0, 5 + i, 5 + i);
            }

            break;
    }
    if (type <= 12) {
        stroke(0, 0, 0, 30);
        strokeWeight(2);
        ellipse(0, 0, 20, 20);
    }
    popMatrix();
}

function clothes_switcher(x, y, s, type, num) {
    var owned = type === "Hand" ? buyHand[num] === 1 : buyHat[num] === 1;
    var picked = type === "Hand" ? loadout.hand === num : loadout.cap === num;
    var over = ptorect(mx, my, x, y, s, s);

    //Looks
    tile(x, y, s, s, picked, over && owned);
    switch (type) {
        case "Hand":
            handTexture(x + s * 0.3, y + s / 2, 0.85, num, 0);
            handTexture(x + s * 0.7, y + s / 2, 0.85, num, 0);
            break;
        case "Hat":
            hatTexture(x + s / 2, y + s * 0.62, 0.5, num, 0);
            break;
    }

    //Controls
    if (over && owned) {
        cursor(HAND);
        if (mouseIsPressed) {
            if (type === "Hand") {
                loadout.hand = num;
            } else {
                loadout.cap = num;
            }
        }
    }

    //Locked
    if (owned === false) {
        lockOverlay(x, y, s, s);
    }
}

function tabs(x, y, w, h, name, type) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.name = name;
    this.type = type;
}
tabs.prototype.draw = function() {
    var active = this.type === 1 ? sect === "Hand" : sect === "Hat";
    if (segTab(this.x, this.y, this.w, this.h, this.name, active) && mouseIsPressed) {
        sect = this.type === 1 ? "Hand" : "Hat";
    }
};
var tab = new tabs(56, 166, 169, 40, "Hands", 1);
var Htab = new tabs(225, 166, 169, 40, "Hats", 2);

function Loadout(x, y, s, hand, hat) {

    pushMatrix();

    translate(x, y);
    scale(s);
    stroke(250, 210, 185);
    strokeWeight(2);
    //Body
    fill(250, 226, 205);
    ellipse(0, 0, 70, 70);
    handTexture(-25, 32, 1, hand, 0);
    handTexture(25, 32, 1, hand, 0);
    //Hat
    hatTexture(0, 0, 1.03, hat, 0);
    popMatrix();
}

function Scene_Loadout() {
    buyHand.length = 15;
    buyHat.length = 15;
    for (var i = 0; i < saveCode; i++) {
        buyHand[i] = 1;
        buyHat[i] = 1;
    }

    menuBackdrop();
    TitleMenu();
    panel(40, 152, 370, 300, 18);
    panel(425, 152, 135, 300, 18);

    rectMode(CORNER);
    noStroke();
    fill(0, 0, 0, 70);
    rect(56, 166, 338, 40, 12);
    tab.draw();
    Htab.draw();

    for (var i = 0; i < 5; i += 1) {
        clothes_switcher(64 + i * 66, 220, 58, sect, i);
        clothes_switcher(64 + i * 66, 286, 58, sect, 5 + i);
        clothes_switcher(64 + i * 66, 352, 58, sect, 10 + i);
    }
    fill(UI.muted);
    textAlign(CENTER, CENTER);
    textSize(12);
    text("Earn XP from quests to unlock more", 225, 431);

    textSize(13);
    text("PREVIEW", 492, 180);
    noStroke();
    fill(0, 0, 0, 50);
    ellipse(492, 336, 96, 24);
    Loadout(492, 290, 1.2, loadout.hand, loadout.cap);
    transFade();

}
//} Loadout...

//{
var tsk = {
    kill: 0,
    dmg: 0,
    furn: 0,
    tme: 0,
    win: 0,
};
var ex = 0;
var exMax = 0;
var taskChoose = 1; //what task you are on
var Earn = 90; //How much XP you will earn
var task_Requirement = 10;
var Progress = 0;
var tasks = ["", "Eliminate Enemies", "Destroy furniture", "Damage Enemies", "Survive Time", "Win the game"];
taskChoose = round(random(1, 5));
exMax = round(random(150, 220));

var changeTaskLimit = 0;
var taskTime = 1;
var chooseTask = true;

function Scene_Mission() {

    if (taskTime <= 0) {
        taskTime = 300;
        changeTaskLimit = 0;
    }

    menuBackdrop();
    TitleMenu();
    panel(90, 160, 420, 290, 18);

    textAlign(CENTER, CENTER);
    fill(UI.muted);
    textSize(14);
    text("CURRENT QUEST", ww / 2, 192);
    fill(255, 255, 255);
    textSize(32);
    text(tasks[taskChoose], ww / 2, 228);

    //reward chip
    rectMode(CENTER);
    noStroke();
    fill(UI.warm);
    rect(ww / 2, 270, 116, 32, 16);
    fill(255, 255, 255);
    textSize(18);
    text("+" + Earn + " XP", ww / 2, 270);

    //progress bar
    var done = constrain(round(Progress) / task_Requirement, 0, 1);
    rectMode(CORNER);
    fill(0, 0, 0, 90);
    rect(130, 312, 340, 26, 13);
    if (done > 0) {
        fill(UI.good);
        rect(130, 312, max(26, 340 * done), 26, 13);
    }
    fill(255, 255, 255);
    textSize(15);
    text(round(Progress) + " / " + task_Requirement, ww / 2, 325);

    fill(UI.muted);
    textSize(14);
    text("Press ENTER for a different quest", ww / 2, 384);
    textSize(12);
    text(changeTaskLimit + " / 25 rerolls used  ·  resets every 5 minutes", ww / 2, 408);
    transFade();


    if (keys[10] && chooseTask === false && changeTaskLimit < 25) {
        chooseTask = true;
    }


}

function TaskChangement() {
    if (Progress < task_Requirement) {
        switch (taskChoose) {
            case 1:
                Progress = tsk.kill;
                break;
            case 2:
                Progress = tsk.furn;
                break;
            case 3:
                Progress = tsk.dmg;
                break;
            case 4:
                Progress = tsk.tme;
                break;
            case 5:
                Progress = tsk.win;
                break;
        }
    }
    
    //when the task is completed
    if (Progress >= task_Requirement||chooseTask === true) {
        if (chooseTask === true) {
            changeTaskLimit++;
            chooseTask = false;
        }
        if (Progress >= task_Requirement) {
            ex += Earn;
            notify.push(new Notification("Quest Completed!",3 ));
        }
        
        Progress = 0;
        taskChoose = round(random(1, 5));
        switch (taskChoose) {
            case 1:
                task_Requirement = round(random(5, 20));
                Earn = round(random(45, 150));
                break;
            case 2:
                task_Requirement = round(random(15, 25));
                Earn = round(random(45, 100));
                break;
            case 3:
                task_Requirement = round(random(200, 1300));
                Earn = round(random(80, 160));
                break;
            case 4:
                task_Requirement = round(random(300, 600));
                Earn = round(random(45, 100));
                break;
            case 5:
                task_Requirement = round(random(2, 4));
                Earn = round(random(120, 180));
                break;
        }

        tsk = {
            kill: 0,
            dmg: 0,
            furn: 0,
            tme: 0,
            win: 0,
        };
    }
    
    if (ex >= exMax&&scene==="Menu") {
        ex = 0;
        exMax = round(random(150, 220));
        saveCode++;
        notify.push(new Notification("New Skins unlocked!",3 ));
    }
}
//} Missions...

//{
var bstats = {
    kills: 0,
    wins: 0,
    dmg: 0,
};

function Scene_BattleStatus() {

    menuBackdrop();
    TitleMenu();

    var labels = ["WINS", "KILLS", "DAMAGE"];
    var values = [bstats.wins, bstats.kills, round(bstats.dmg)];
    for (var i = 0; i < 3; i++) {
        var x = 60 + i * 165;
        panel(x, 152, 150, 104, 16);
        textAlign(CENTER, CENTER);
        fill(UI.muted);
        textSize(14);
        text(labels[i], x + 75, 180);
        fill(255, 255, 255);
        textSize(34);
        text(values[i], x + 75, 220);
    }

    panel(60, 272, 480, 196, 18);
    fill(UI.muted);
    textAlign(CENTER, CENTER);
    textSize(14);
    text("UP NEXT", ww / 2, 298);

    //the next skin unlocks at saveCode; there are 15 (0-14)
    if (saveCode <= 14) {
        Loadout(ww / 2, 342, 1, saveCode, saveCode);
    } else {
        fill(255, 255, 255);
        textSize(22);
        text("Every skin unlocked!", ww / 2, 350);
    }

    rectMode(CORNER);
    noStroke();
    fill(0, 0, 0, 90);
    rect(130, 410, 340, 22, 11);
    if (ex > 0) {
        fill(UI.ice);
        rect(130, 410, max(22, 340 * constrain(ex / exMax, 0, 1)), 22, 11);
    }
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(13);
    text(ex + " / " + exMax + " XP", ww / 2, 421);
    transFade();

}
//} Battle Status...

//{
var Gsect = "Gun";
var gunSkin = {
    gun: 1,
    bomb: 1,
};
var buyGun = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var buyBomb = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

function Gtabs(x, y, w, h, name, type) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.name = name;
    this.type = type;
}
Gtabs.prototype.draw = function() {
    var active = this.type === 1 ? Gsect === "Gun" : Gsect === "Bomb";
    if (segTab(this.x, this.y, this.w, this.h, this.name, active) && mouseIsPressed) {
        Gsect = this.type === 1 ? "Gun" : "Bomb";
    }
};
var G1tab = new Gtabs(56, 166, 169, 40, "SnowGun", 1);
var G2tab = new Gtabs(225, 166, 169, 40, "SnowBomb", 2);

function GunTexture(x, y, s, type, type2, rot) {
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(rot);
    switch (type) {

        case 0:
            image(Sprites.Gun1Black, 0, -32);
            break;

        case 1:
            image(Sprites.Gun1Red, 0, -32);
            break;

        case 2:
            image(Sprites.Gun1Blue, 0, -32);
            break;

        case 3:
            image(Sprites.Gun1Green, 0, -32);
            break;

        case 4:
            image(Sprites.Gun1Yello, 0, -32);
            break;

        case 5:
            image(Sprites.Gun1White, 0, -32);
            break;

        case 6:
            image(Sprites.Gun1Brown, 0, -32);
            break;
        case 7:
            image(Sprites.Gun1Purple, 0, -32);
            break;
        case 8:
            image(Sprites.Gun1Pink, 0, -32);
            break;
        case 9:
            image(Sprites.Gun1Orange, 0, -32);
            break;
    }
    switch (type2) {

        case 0:
            image(Sprites.Gun2Black, 0, -32);
            break;

        case 1:
            image(Sprites.Gun2Red, 0, -32);
            break;

        case 2:
            image(Sprites.Gun2Blue, 0, -32);
            break;

        case 3:
            image(Sprites.Gun2Green, 0, -32);
            break;

        case 4:
            image(Sprites.Gun2Yello, 0, -32);
            break;

        case 5:
            image(Sprites.Gun2White, 0, -32);
            break;

        case 6:
            image(Sprites.Gun2Brown, 0, -32);
            break;
        case 7:
            image(Sprites.Gun2Purple, 0, -32);
            break;
        case 8:
            image(Sprites.Gun2Pink, 0, -32);
            break;
        case 9:
            image(Sprites.Gun2Orange, 0, -32);
            break;
    }
    popMatrix();
}

function Gun_switcher(x, y, s, h, type, num) {
    var owned = type === "Gun" ? buyGun[num] === 1 : buyBomb[num] === 1;
    var picked = type === "Gun" ? gunSkin.gun === num : gunSkin.bomb === num;
    var over = ptorect(mx, my, x, y, s, h);

    //Looks
    tile(x, y, s, h, picked, over && owned);
    switch (type) {
        case "Gun":
            GunTexture(x + s / 2 - 9.5, y + 33, 0.9, num, -1, 0);
            break;
        case "Bomb":
            GunTexture(x + s / 2 - 9.5, y + 33, 0.9, -1, num, 0);
            break;
    }

    //Controls
    if (over && owned) {
        cursor(HAND);
        if (mouseIsPressed) {
            if (type === "Gun") {
                gunSkin.gun = num;
            } else {
                gunSkin.bomb = num;
            }
        }
    }

    //Locked
    if (owned === false) {
        lockOverlay(x, y, s, h);
    }
}

function Scene_GunSkin() {
    for (var i = 0; i < saveCode; i++) {
        buyGun[i] = 1;
        buyBomb[i] = 1;
    }

    menuBackdrop();
    TitleMenu();
    panel(40, 152, 370, 300, 18);
    panel(425, 152, 135, 300, 18);

    rectMode(CORNER);
    noStroke();
    fill(0, 0, 0, 70);
    rect(56, 166, 338, 40, 12);
    G1tab.draw();
    G2tab.draw();

    for (var i = 0; i < 5; i += 1) {
        Gun_switcher(64 + i * 66, 222, 58, 84, Gsect, i);
        Gun_switcher(64 + i * 66, 314, 58, 84, Gsect, 5 + i);
    }
    fill(UI.muted);
    textAlign(CENTER, CENTER);
    textSize(12);
    text("Earn XP from quests to unlock more", 225, 428);

    textSize(13);
    text("PREVIEW", 492, 180);
    if (Gsect === "Gun") {
        GunTexture(476, 299, 1.5, gunSkin.gun, -1, 0);
    } else {
        GunTexture(476, 299, 1.5, -1, gunSkin.bomb, 0);
    }
    transFade();
}

//} Gun Skins

//{
var MapSize = 18000;
var cam = {
    x: 0,
    y: 0,
};

function DrawMap(cx, cy) {
    //fix: only the (at most 4) tiles on screen; drawing all 900 every frame was a big source of lag
    var x0 = max(0, floor((cx - ww / 2) / ww) * ww);
    var y0 = max(0, floor((cy - hh / 2) / hh) * hh);
    for (var i = x0; i < MapSize && i < cx + ww / 2; i += ww) {
        for (var j = y0; j < MapSize && j < cy + hh / 2; j += hh) {
            image(Sprites.gameMap, i, j);
        }
    }
}

//} The Map...

var gstat = {
    Gbul: 0,
    Bomb: 0,
    med: 0,
    band: 0,
    pill: 0,
    equip: 2,

};

//{

function snowBoom(x, y, size, v1, v2, spd, type) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.v1 = v1;
    this.v2 = v2;
    this.spd = spd;
    this.type = type;
}
snowBoom.prototype.draw = function() {
    if (this.type === 0 || this.type === undefined) {
        fill(245, 245, 245);
        stroke(36, 167, 255, 100);
        strokeWeight(2);
        ellipse(this.x, this.y, this.size, this.size);
    } else if (this.type === 5) {
        fill(145, 93, 36, 130);
        stroke(94, 45, 12, 50);
        strokeWeight(2);
        rectMode(CENTER);
        rect(this.x, this.y, this.size, this.size);
    }
    this.x += this.v1;
    this.y += this.v2;

    this.size -= this.spd;
    rectMode(CORNER);
};
var sbom = [];

function snowBalls(x, y, size, color) {
    pushMatrix();
    translate(x, y);
    fill(255, 255, 255);
    stroke(color, 50);
    strokeWeight(2);
    ellipse(0, 0, size, size);
    fill(color, 34);
    for (var i = 0; i < size; i += 3) {
        noStroke();
        ellipse(0, 0, i, i);
    }

    popMatrix();
}


function Ammo(x, y, size, glow, type, amnt) {
    pushMatrix();
    translate(x, y);

    rectMode(CORNER);

    lootTile(glow);


    if (type === 1) {
        snowBalls(size / 2, size / 2, 20, color(37, 184, 42));
    }
    if (type === 2) {
        snowBalls(size / 2, size / 2, 20, color(214, 23, 23));
    }

    popMatrix();

    size = 50;
}
var amo = [];


function medical(x, y, size, glow, none, scaler) {
    pushMatrix();
    translate(x, y);
    scale(scaler);
    rectMode(CORNER);
    if (none === false) {
        lootTile(glow);
    }
    fill(255, 255, 255);
    rect(5, 10, 40, 30, 5);
    fill(201, 24, 24);
    rect(10, 20, 30, 10, 1);
    rect(20, 13, 10, 24, 1);

    popMatrix();

    size = 50;

}
var MedKit = [];


function bandage(x, y, size, glow, none, scaler) {
    pushMatrix();
    translate(x, y);
    scale(scaler);
    rectMode(CORNER);
    if (none === false) {
        lootTile(glow);
    }
    rectMode(CORNER);
    strokeWeight(2);
    stroke(23, 23, 23, 100);

    fill(255, 255, 255);
    stroke(0, 0, 0);
    rect(23, 12, 20, 26, 2);
    rect(12, 12, 8, 30, 2);
    rect(24, 12, 8, 30, 2);
    ellipse(23, 40, 19, 10);
    noStroke();
    fill(255, 255, 255);
    rect(13, 15, 20, 25, 2);
    stroke(0, 0, 0);
    ellipse(23, 15, 20, 10);
    strokeWeight(1);
    ellipse(23, 15, 15, 6);
    ellipse(23, 15, 9, 3);
    noFill();
    arc(23, 23, 19, 7, 0, 180);
    arc(23, 31, 18, 7, 0, 180);
    arc(23, 37, 19, 7, 0, 180);
    stroke(255, 255, 255);

    popMatrix();

    size = 50;

}
var band = [];


function pillsDraw(x, y, size, glow, none, scaler) {
    pushMatrix();
    translate(x, y);
    scale(scaler);
    rectMode(CORNER);
    if (none === false) {
        lootTile(glow);
    }
    rectMode(CORNER);
    noStroke();
    fill(0, 0, 0);
    rect(5, 17, 39, 17, 10);
    fill(255, 255, 255);
    rect(7, 19, 26, 13, 10);
    fill(0, 0, 0);
    rect(23, 17, 12, 17, 10);
    rect(10, 26, 12, 4, 10);
    fill(255, 255, 255);
    ellipse(36, 27, 7, 7);

    popMatrix();

    size = 50;

}
var pills = [];


var Trees = [];

function Tree(x, y, size, show) {
    var ss = 200 - 50;

    pushMatrix();
    translate(x, y);
    if (show === false) {
        image(Sprites.Tree, 0, 0, 400, 400);
    } else {
        image(Sprites.TreeInvis, 0, 0, 400, 400);
    }
    fill(255, 0, 0);
    // rect(ss,ss,size,size);
    popMatrix();

    for (var i = 0; i < MedKit.length; i++) {
        if (rectorec(x + ss, y + ss, MedKit[i].x, MedKit[i].y, size, size, MedKit[i].size, MedKit[i].size)) {
            MedKit.splice(i, 1);
            continue;
        }
    }
    for (var i = 0; i < band.length; i++) {
        if (rectorec(x + ss, y + ss, band[i].x, band[i].y, size, size, band[i].size, band[i].size)) {
            band.splice(i, 1);
            continue;
        }
    }

    for (var i = 0; i < pills.length; i++) {
        if (rectorec(x + ss, y + ss, pills[i].x, pills[i].y, size, size, pills[i].size, pills[i].size)) {
            pills.splice(i, 1);
            continue;
        }
    }
    for (var i = 0; i < Trees.length; i++) {
        if (rectorec(x + 100, y + 100, Trees[i].x + 100, Trees[i].y + 100, 300, 300, 300, 300) && Trees[i].x !== x) {
            Trees[i].dead = true;

        }
    }

}

function Skulls(x, y, name) {
    image(Sprites.Skull, x - 35, y - 25, 70, 70);

    fill(122, 122, 122);
    textSize(18);
    text(name, x, y + 53);
}
var skull = [];

function Roof(x, y, type) {


    pushMatrix();
    translate(x, y + 5);
    rectMode(CORNER);
    if (type === 1) {
        for (var i = 7; i < 674; i += 59) {
            for (var j = 8; j < 359; j += 37) {
                stroke(61, 27, 15, 200);
                strokeWeight(2);
                fill(179, 116, 68);
                rect(j + 6, i, 43, 66);
                fill(122, 78, 47);
                rect(j + 343, i, 43, 66);

            }
        }
        fill(0, 0, 0, 200);
        rect(740 / 2 + 15, 0, 4, 727);
    } else
    if (type === 2) {
        fill(179, 116, 68);
        rect(0, 6, 387, 726);
        fill(145, 89, 49);
        rect(388, 6, 348, 726);
        fill(0, 0, 0, 200);
        rect(740 / 2 + 15, 0, 4, 727);
    }

    popMatrix();
}

var home = [];

function House(x, y, size, id, show, drawitems) {
    rectMode(CORNER);


    pushMatrix();
    translate(x, y);

    noStroke();

    //Frame
    fill(191, 130, 65);
    rect(0, 0, 740, 740);

    //Texture
    for (var i = 0; i < 720; i += 80) {
        for (var j = 0; j < 720; j += 80) {
            image(Sprites.floorBoard, i, j);
        }
    }
    //More Texture
    noStroke();
    fill(214, 188, 137);
    rect(400, 540, 331, 196);
    for (var i = 412; i < 692; i += 60) {
        for (var j = 564; j < 731; j += 60) {
            fill(199, 159, 84);
            rect(i, j - 3, 30, 30);
            rect(i + 30, j + 27, 30, 30);
        }
    }


    //Edges [NEED COLLISION]
    fill(107, 47, 25);
    stroke(0, 0, 0);
    strokeWeight(4);
    rect(0, 0, 558, 20);
    rect(181, 720, 558, 20);
    rect(0, 20, 20, 720);
    rect(719, 0, 20, 720);




    //Boards that [need collision]
    fill(209, 172, 117);
    rect(22, 275, 558, 20);
    rect(255, 117, 20, 158);
    rect(22, 296, 20, 100);
    rect(102, 296, 20, 100);
    rect(202, 296, 20, 100);
    rect(302, 296, 20, 100);
    rect(402, 296, 20, 100);
    rect(502, 296, 20, 100);
    rect(400, 542, 319, 20);

    //Mat
    fill(94, 17, 17);
    noStroke();
    rect(570, 25, 130, 80, 3);
    for (var i = 25; i < 107; i += 7) {
        rect(564, i, 141, 3);
    }
    fill(128, 32, 32);
    noStroke();
    rect(600, 25, 70, 80, 3);
    for (var i = 40; i < 103; i += 15) {
        ellipse(602, i + -5, 20, 18);
        ellipse(668, i + -5, 20, 18);
    }
    fill(94, 17, 17);
    noStroke();
    quad(678, 65, 635, 85, 591, 65, 635, 44);
    popMatrix();

    for (var i = 0; i < Trees.length; i++) {
        if (rectorec(x, y, Trees[i].x, Trees[i].y, size, size, 500, 500)) {
            Trees.splice(i, 1);
            continue;
        }
    }
    for (var i = 0; i < MedKit.length; i++) {
        if (rectorec(x, y, MedKit[i].x, MedKit[i].y, size, size, MedKit[i].size, MedKit[i].size) && MedKit[i].inhouse === false) {
            MedKit.splice(i, 1);
            continue;
        }
    }
    for (var i = 0; i < band.length; i++) {
        if (rectorec(x, y, band[i].x, band[i].y, size, size, band[i].size, band[i].size) && band[i].inhouse === false) {
            band.splice(i, 1);
            continue;
        }
    }
    for (var i = 0; i < pills.length; i++) {
        if (rectorec(x, y, pills[i].x, pills[i].y, size, size, pills[i].size, pills[i].size) && pills[i].inhouse === false) {
            pills.splice(i, 1);
            continue;
        }
    }
    for (var i = 0; i < home.length; i++) {
        if (rectorec(x, y, home[i].x, home[i].y, 740, 740, 740, 740) && home[i].id !== id) {
            initGame = false;
        }
    }

    for (var i = 0; i < amo.length; i++) {
        if (rectorec(x, y, amo[i].x, amo[i].y, size, size, amo[i].size, amo[i].size) && amo[i].inhouse === false) {
            amo.splice(i, 1);
            continue;
        }
    }
}
var HomeID;


function Bullet(x, y, size, angle, speed, type, damage, ltme, showtm, e, id) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.angle = angle;
    this.speed = speed;
    this.type = type;
    this.damage = damage;
    this.ltme = ltme;
    this.xplode = 0;
    this.showtm = showtm;
    this.e = e;
    this.id = id;
}
Bullet.prototype.draw = function() {
    if (this.showtm <= 0) {
        switch (this.type) {
            case 1:
                snowBalls(this.x, this.y, this.size, color(127, 204, 255));
                break;
            case 2:
                snowBalls(this.x, this.y, this.size, color(29, 173, 0));
                break;
            case 3:
                snowBalls(this.x, this.y, this.size, color(171, 0, 0));
                break;
        }
    }
    this.showtm -= 0.02;
    this.x -= sin(this.angle) * this.speed;
    this.y += cos(this.angle) * this.speed;
    this.ltme -= 0.02;

    for (var i = 0; i < Trees.length; i++) {
        if (ctorect(this.x, this.y, this.size, Trees[i].x + ss, Trees[i].y + ss, Trees[i].size, Trees[i].size)) {
            this.ltme = 0;
        }
    }
    for (var i = 0; i < home.length; i++) {
        var x = home[i].x;
        var y = home[i].y;
        var xx = this.x;
        var yy = this.y;
        //fix: this used to be "var ss", which JavaScript hoists over the
        //global tree offset used above, so every shot "hit" a tree on frame one
        var bs = this.size;
        if (ctorect(xx, yy, bs, x, y, 558, 20)) {
            this.ltme = 0;
        }
        if (ctorect(xx, yy, bs, x, y + 20, 20, 720)) {
            this.ltme = 0;
        }
        if (ctorect(xx, yy, bs, x + 181, y + 720, 558, 20)) {
            this.ltme = 0;
        }
        if (ctorect(xx, yy, bs, x + 719, y, 20, 720)) {
            this.ltme = 0;
        }

        if (ctorect(xx, yy, bs, x + 22, y + 275, 558, 20)) {
            this.ltme = 0;
        }
        if (ctorect(xx, yy, bs, x + 255, y + 117, 20, 158)) {
            this.ltme = 0;
        }
        if (ctorect(xx, yy, bs, x + 22, y + 296, 20, 100)) {
            this.ltme = 0;
        }
        if (ctorect(xx, yy, bs, x + 102, y + 296, 20, 100)) {
            this.ltme = 0;
        }
        if (ctorect(xx, yy, bs, x + 202, y + 296, 20, 100)) {
            this.ltme = 0;
        }
        if (ctorect(xx, yy, bs, x + 302, y + 296, 20, 100)) {
            this.ltme = 0;
        }
        if (ctorect(xx, yy, bs, x + 402, y + 296, 20, 100)) {
            this.ltme = 0;
        }
        if (ctorect(xx, yy, bs, x + 502, y + 296, 20, 100)) {
            this.ltme = 0;
        }
        if (ctorect(xx, yy, bs, x + 400, y + 542, 319, 20)) {
            this.ltme = 0;
        }
    }

};
var bul = [];


var furn = [];

function Furniture(x, y, w, h, type, drop, health, shk) {

    pushMatrix();
    translate(x + random(-shk, shk), y + random(-shk, shk));

    switch (type) {
        case 1:
            image(Sprites.Dresser, 0, 0);
            break;
        case 2:
            image(Sprites.DrawerDown, 0, 0);
            break;
        case 3:
            image(Sprites.DrawerUp, 0, 0);
            break;
    }

    popMatrix();



}
//} In-Game Objects

//{
function healP(x, y, v1, v2, type) {
    this.x = x;
    this.y = y;
    this.v1 = v1;
    this.v2 = v2;
    this.s = 1;
    this.type = type;
}
healP.prototype.draw = function() {

    pushMatrix();
    translate(this.x, this.y);
    scale(this.s);
    rotate(sin(frameCount * 5) * 100);
    if (this.type === 1) {
        fill(222, 24, 24);
        noStroke();
        rectMode(CENTER);
        rect(0, 0, 11, 5);
        rect(0, 0, 5, 11);
    } else {
        fill(24, 222, 54);
        noStroke();
        rectMode(CENTER);
        rect(0, 0, 15, 2);
        rect(0, 0, 2, 15);
    }
    popMatrix();


    this.v2 += 0.03;
    if (this.v2 > 0) {
        this.v2 = 0;
    }
    this.x += this.v1;
    this.y += this.v2;
    this.s -= 0.02;


};
var Heal = [];

function PlayerLook(x, y, s, r, throwit, wham, hx, hy, h1x, h1y) {

    throwit = 15 + sin((throwit - 1) * 15) * 15;

    pushMatrix();

    translate(x, y);
    scale(s);
    rotate(r);

    if (gstat.equip === 3) {
        handTexture(-18, 39 + sin(frameCount * 18) * 3, 1, loadout.hand);
        handTexture(18, 39 + sin(frameCount * -18) * 3, 1, loadout.hand);
        handTexture(-18, -33 + sin(frameCount * 18) * 3, 1, loadout.hand);
        handTexture(18, -33 + sin(frameCount * -18) * 3, 1, loadout.hand);
    }

    if (gstat.equip === 1) {
        GunTexture(+14, +81, 1.3, gunSkin.gun, -1, 180);
    }
    if (gstat.equip === 2) {
        GunTexture(+14, +74, 1.3, -1, gunSkin.bomb, 180);
    }
    stroke(250, 210, 185);
    strokeWeight(2);
    //Body
    fill(250, 226, 205);
    ellipse(0, 0, 70, 70);
    if (gstat.equip !== 3) {
        handTexture(25 + hx, 32 + hy, 1, loadout.hand);
    }
    if (gstat.equip === 1 || gstat.equip === 2) {
        handTexture(25 + hx, 32 + hy, 1, loadout.hand);
        handTexture(-25 + h1x, 32 + h1y, 1, loadout.hand);
    }
    if (wham === true && gstat.equip === 0) {
        handTexture(-25 + throwit / 2, 32 + throwit, 1, loadout.hand);


    } else if (gstat.equip === 0) {
        handTexture(-25, 32, 1, loadout.hand);
        snowBalls(-25, 39, 25, color(31, 165, 255));
    }
    //Hat
    hatTexture(0, 0, 1.02, loadout.cap);
    popMatrix();

}

function Player(x, y, s, r) {
    this.x = x; //Players Coordinates
    this.y = y; //Players Coordinates
    this.s = s; //Players size (radius)
    this.r = r; //Players Rotation
    this.name = "Unknown";

    this.speed = 6;
    this.dirX = 0;
    this.dirY = 0;
    this.mxspd = 0;
    this.health = 10;

    this.healTme = 0;
    this.healType = "";
    this.healAmnt = 10;
    this.healP = 1;
    this.stimulate = 0;
    this.healed = false;

    this.abletoShoot = true;
    this.reload = 0;
    this.bombReload = 0;
    this.switchTimer = 0;

    this.throwing = false;
    this.throwTme = 0;

    this.Rank = 20;
    this.kills = 0;
    this.damage = 0;
    this.damageTaken = 0;
    this.Surviv = 0;
}
Player.prototype.draw = function() {


    this.px = this.x;
    this.py = this.y;
    this.r = atan2(mouseY - ww / 2, mouseX - hh / 2) - 90;

    if (gstat.equip === 0) {
        PlayerLook(this.x, this.y, 0.8, this.r, this.throwTme, this.throwing, 0, 0, 0, 0);
    }
    if (gstat.equip === 1) {
        PlayerLook(this.x, this.y, 0.8, this.r, this.throwTme, this.throwing, -26, 6, 14, 51);

    }
    if (gstat.equip === 2) {
        PlayerLook(this.x, this.y, 0.8, this.r, this.throwTme, this.throwing, -26, 6, 11, 41);

    }
    if (gstat.equip === 3) {
        PlayerLook(this.x, this.y, 0.8, this.r, 0, false, -26, 6, 11, 41);

    }

    if (this.throwTme > 0) {
        this.throwing = true;
        this.throwTme++;
    }
    if (this.throwTme > 20) {
        this.throwTme = 0;
        this.throwing = false;
    }

    if (this.health > 0&&GameCalculated===false) {
        this.Surviv += 0.02;
    }



};
Player.prototype.shoot = function() {
    gstat.Gbul = constrain(gstat.Gbul, 0, 250);
    gstat.Bomb = constrain(gstat.Bomb, 0, 15);

    this.reload -= 0.02;
    this.bombReload -= 0.02;
    if (mouseIsPressed && mouseButton === LEFT && this.reload <= 0 && this.abletoShoot === true) {
        if (gstat.equip === 0) {
            if (MySound === true) {
                throwSnow.audio.volume = volume;
                playSound(throwSnow);
            }
            this.throwTme = 1;
            this.reload = 0.5;
            bul.push(new Bullet(this.x - sin(this.r + 20) * 35, this.y + cos(this.r + 20) * 35, 20, this.r, 7, 1, 8, 1, 0.1, "Good")); //fix: was this.r + sin(this.r) * 1015, a junk angle for the first frame
        }
        if (gstat.equip === 1 && gstat.Gbul > 0) {
            if (MySound === true) {
                shoot.audio.volume = shootVolume;
                playSound(shoot);
            }
            gstat.Gbul -= 1;
            this.reload = 0.1;
            bul.push(new Bullet(this.x + this.dirX, this.y + this.dirY, 15, this.r, 15, 2, 10, 1, 0.13, "Good"));

        }
        if (gstat.equip === 2 && gstat.Bomb > 0 && this.bombReload <= 0) {
            if (MySound === true) {
                shoot.audio.volume = shootVolume;
                playSound(shoot);
            }
            gstat.Bomb -= 1;
            this.reload = 2;
            this.bombReload = 2;
            bul.push(new Bullet(this.x + this.dirX, this.y + this.dirY, 20, this.r, 15, 3, 40, 1, 0.13, "Good"));
        }
    }

    if (keys[32]) {
        this.reload = 0.01;

        if (this.switchTimer <= 0) {

            if (gstat.equip === 1) {
                gstat.equip = 2;
            } else
            if (gstat.equip === 2) {
                gstat.equip = 1;
            } else {
                gstat.equip = 2;
            }
        }
        this.switchTimer = 1;
    } else {
        this.switchTimer -= 1;
    }

    if (keys[81] && gstat.equip !== 0) {
        gstat.equip = 0;
        this.reload = 0.02;
    }

};
Player.prototype.heal = function() {
    gstat.med = constrain(gstat.med, 0, 3);
    gstat.pill = constrain(gstat.pill, 0, 3);
    gstat.band = constrain(gstat.band, 0, 15);

    if (this.healTme > 0) {
        if (mouseIsPressed) {
            this.healed = true;
            this.healTme = 0;
            this.healAmnt = 0;
            this.speed = 4;

        }
        this.healed = false;
        this.speed = 2;
        this.healTme -= 0.02;
        if (frameCount % 20 === 0) {
            Heal.push(new healP(this.x + random(-20, 20), this.y + random(-10, 10), random(-1, 1), random(-1, -2), this.healP));
            Heal.push(new healP(this.x + random(-20, 20), this.y + random(-10, 10), random(-1, 1), random(-1, -2), this.healP));
        }
    } else if (this.healed === false) {
        this.speed = 4;
        this.abletoShoot = true;
        if (this.healType === "Meds" && gstat.med >= 1) {
            if (mouseIsPressed === false) {
                gstat.med--;
            }
            this.health += this.healAmnt;
        } else
        if (this.healType === "Bandages" && gstat.band >= 1) {
            if (mouseIsPressed === false) {
                gstat.band--;
            }
            this.health += this.healAmnt;
        } else
        if (this.healType === "Pills" && gstat.pill >= 1) {
            if (mouseIsPressed === false) {
                gstat.pill--;
                this.stimulate += 50;
            }

        }
        this.healed = true;
    }


    if (this.health >= 100) {
        this.health = 100;
    }
    if (this.stimulate >= 100) {
        this.stimulate = 100;
    }
    if (this.stimulate <= 0) {
        this.stimulate = 0;
    }

    if (this.health < 100 && this.stimulate > 0) {
        this.health += 0.03;
        this.stimulate -= 0.008;
    } else if (this.health === 100 && this.stimulate > 0) {
        this.stimulate -= 0.007;
    }

};
Player.prototype.move = function() {
    this.mxspd *= 0.60;
    this.dirY *= 0.60;
    this.dirX *= 0.60;

    if (keys[87] || keys[UP]) {
        this.mxspd = this.speed;
        this.y -= this.speed;
        this.dirY = -this.speed;
    }
    if (keys[83] || keys[DOWN]) {
        this.mxspd = this.speed;
        this.y += this.speed;
        this.dirY = this.speed;
    }
    if (keys[68] || keys[RIGHT]) {
        this.mxspd = this.speed;
        this.x += this.speed;
        this.dirX = this.speed;
    }
    if (keys[65] || keys[LEFT]) {
        this.mxspd = this.speed;
        this.x -= this.speed;
        this.dirX = -this.speed;
    }



};
Player.prototype.constrain = function() {
    if (this.x < 0 + this.s / 2) {
        this.x = this.s / 2;
    }
    if (this.y < 0 + this.s / 2) {
        this.y = this.s / 2;
    }
    if (this.x > MapSize - this.s / 2) {
        this.x = MapSize - this.s / 2;
    }
    if (this.y > MapSize - this.s / 2) {
        this.y = MapSize - this.s / 2;
    }
};
Player.prototype.rctCol = function(x, y, w, h) {

    if (ctorect(this.x, this.y, 45, x, y + 3, this.speed, h - 6)) {
        this.x -= this.speed;
    }
    if (ctorect(this.x, this.y, 45, x + 3, y + 3, w - 6, this.speed)) {
        this.y -= this.speed;
    }
    if (ctorect(this.x, this.y, 45, x + w + this.speed, y + 3, this.speed, h - 6)) {
        this.x += this.speed;
    }

    if (ctorect(this.x, this.y, 45, x + 3, y + h - this.speed - 3, w - 6, this.speed)) {
        this.y += this.speed;
    }

};
Player.prototype.solvCol = function() {
    var ss = 200 - 50;
    for (var i = 0; i < Trees.length; i++) {
        if (this.x > Trees[i].x && this.x < Trees[i].x + 600 && this.y > Trees[i].y && this.y < Trees[i].y + 600) {
            this.rctCol(Trees[i].x + ss, Trees[i].y + ss, Trees[i].size, Trees[i].size);
        }
    }
    for (var i = 0; i < MedKit.length; i++) {
        var Mx = MedKit[i].x;
        var My = MedKit[i].y;
        var MS = MedKit[i].size;
        if (ctorect(this.x, this.y, 45, Mx, My, MS, MS) && gstat.med < 3) {
            MedKit[i].glow = true;
            if (keys[70] || mouseIsPressed && mouseButton === RIGHT) {
                gstat.med += MedKit[i].amnt;
                MedKit.splice(i, 1);
                continue;
            }
        } else {
            MedKit[i].glow = false;
        }
    }
    for (var i = 0; i < band.length; i++) {
        var Mx = band[i].x;
        var My = band[i].y;
        var MS = band[i].size;
        if (ctorect(this.x, this.y, 45, Mx, My, MS, MS) && gstat.band < 15) {
            band[i].glow = true;
            if (keys[70] || mouseIsPressed && mouseButton === RIGHT) {
                gstat.band += band[i].amnt;
                band.splice(i, 1);
                continue;
            }
        } else {
            band[i].glow = false;
        }
    }
    for (var i = 0; i < amo.length; i++) {
        var Mx = amo[i].x;
        var My = amo[i].y;
        var MS = amo[i].size;
        if (ctorect(this.x, this.y, 45, Mx, My, MS, MS)) {
            if (amo[i].type === 1 && gstat.Gbul < 250) {
                amo[i].glow = true;
            }
            if (amo[i].type === 2 && gstat.Bomb < 15) {
                amo[i].glow = true;
            }
            if (keys[70] || mouseIsPressed && mouseButton === RIGHT) {
                if (amo[i].type === 1 && gstat.Gbul < 250) {
                    gstat.Gbul += amo[i].amnt;
                    amo.splice(i, 1);
                    continue;
                }
                if (amo[i].type === 2 && gstat.Bomb < 15) {
                    gstat.Bomb += amo[i].amnt;
                    amo.splice(i, 1);
                    continue;
                }

            }
        } else {
            amo[i].glow = false;
        }
    }
    for (var i = 0; i < pills.length; i++) {
        var Mx = pills[i].x;
        var My = pills[i].y;
        var MS = pills[i].size;
        if (ctorect(this.x, this.y, 45, Mx, My, MS, MS) && gstat.pill < 3) {
            pills[i].glow = true;
            if (keys[70] || mouseIsPressed && mouseButton === RIGHT) {
                gstat.pill += pills[i].amnt;
                pills.splice(i, 1);
                continue;
            }
        } else {
            pills[i].glow = false;
        }
    }
    for (var i = 0; i < home.length; i++) {
        this.rctCol(home[i].x, home[i].y, 558, 20);
        this.rctCol(home[i].x, home[i].y + 20, 20, 720);
        this.rctCol(home[i].x + 181, home[i].y + 720, 558, 20);
        this.rctCol(home[i].x + 719, home[i].y, 20, 720);

        this.rctCol(home[i].x + 22, home[i].y + 275, 558, 20);
        this.rctCol(home[i].x + 255, home[i].y + 117, 20, 158);
        this.rctCol(home[i].x + 22, home[i].y + 296, 20, 100);
        this.rctCol(home[i].x + 102, home[i].y + 296, 20, 100);
        this.rctCol(home[i].x + 202, home[i].y + 296, 20, 100);
        this.rctCol(home[i].x + 302, home[i].y + 296, 20, 100);
        this.rctCol(home[i].x + 402, home[i].y + 296, 20, 100);
        this.rctCol(home[i].x + 502, home[i].y + 296, 20, 100);
        this.rctCol(home[i].x + 400, home[i].y + 542, 319, 20);
        if (ctorect(this.x, this.y, 45, home[i].x, home[i].y + 5, 730, 725)) {
            home[i].show = true;
        } else {
            home[i].show = false;
        }
    }
    for (var i = 0; i < furn.length; i++) {
        this.rctCol(furn[i].x, furn[i].y, furn[i].w, furn[i].h);
    }
    for (var i = 0; i < bul.length; i++) {
        if (dist(this.x, this.y, bul[i].x, bul[i].y) < 15 + bul[i].size) {
            if (bul[i].e === "Bad") {
                this.health -= bul[i].damage;
                this.damageTaken += bul[i].damage;
                bul[i].ltme = 0;
            }

        }

    }
};
var you = new Player(1000, 1000, 50, 0);
//} The Player...

//{
function AILook(x, y, s, r, throwit, wham, hx, hy, h1x, h1y, equiped, hand, hat) {

    throwit = 15 + sin((throwit - 1) * 15) * 15;

    pushMatrix();

    translate(x, y);
    scale(s);
    rotate(r);

    if (equiped === 3) {
        handTexture(-18, 39 + sin(frameCount * 18) * 3, 1, hand);
        handTexture(18, 39 + sin(frameCount * -18) * 3, 1, hand);
        handTexture(-18, -33 + sin(frameCount * 18) * 3, 1, hand);
        handTexture(18, -33 + sin(frameCount * -18) * 3, 1, hand);
    }

    if (equiped === 1) {
        GunTexture(+14, +81, 1.3, gunSkin.gun, -1, 180);
    }
    if (equiped === 2) {
        GunTexture(+14, +74, 1.3, -1, gunSkin.bomb, 180);
    }

    stroke(250, 210, 185);
    strokeWeight(2);
    //Body
    fill(250, 226, 205);
    ellipse(0, 0, 70, 70);
    if (equiped !== 3) {
        handTexture(25 + hx, 32 + hy, 1, hand);
    }
    if (equiped === 1 || equiped === 2) {
        handTexture(25 + hx, 32 + hy, 1, hand);
        handTexture(-25 + h1x, 32 + h1y, 1, hand);
    }
    if (wham === true && equiped === 0) {
        handTexture(-25 + throwit / 2, 32 + throwit, 1, hand);


    } else if (equiped === 0) {
        handTexture(-25, 32, 1, hand);
        snowBalls(-25, 39, 25, color(31, 165, 255));
    }

    //Hat
    hatTexture(0, 0, 1, hat);
    popMatrix();

}

function AI(x, y, s, r, name, smart, handSkin, hatSkin) {
    this.x = x; //A.I Coordinates
    this.y = y; //A.I Coordinates
    this.s = s; //A.I size (radius)
    this.r = r; //A.I Rotation
    this.id = random(0, 100000000);

    this.moveTme = 0;
    this.RTurn = 0;
    this.fightRot = 0;
    this.speed = 4;

    this.destX = 0;
    this.destY = 0;
    this.colTme = 0;

    this.handSkin = handSkin;
    this.hatSkin = hatSkin;

    this.name = name;
    this.smart = smart;

    this.sights = 500; //radius in view

    this.equipped = 0;
    this.throwTme = 0;
    this.throwing = false;
    this.reload = 0;


    this.Medkits = 0;
    this.Pills = 0;
    this.Bandages = 0;
    this.GreenBul = 0;
    this.RedBul = 0;

    this.healTme = 0;
    this.healType = "";
    this.healAmnt = 10;
    this.healP = 1;
    this.healed = false;


    this.mood = "Moving";
    this.health = 100;
    this.stimulate = 0;

    this.diedBy = "nobody";



}
AI.prototype.draw = function() {

    if (this.x > you.x - width && this.x < you.x + width && this.y > you.y - height && this.y < you.y + height) {

        if (this.equipped === 0) {
            AILook(this.x, this.y, 0.8, this.r + 180, this.throwTme, this.throwing, 0, 0, 0, 0, this.equipped, this.handSkin, this.hatSkin);
        } else
        if (this.equipped === 1) {
            AILook(this.x, this.y, 0.8, this.r + 180, this.throwTme, this.throwing, -26, 6, 14, 51, this.equipped, this.handSkin, this.hatSkin);

        } else
        if (this.equipped === 2) {
            AILook(this.x, this.y, 0.8, this.r + 180, this.throwTme, this.throwing, -26, 6, 11, 41, this.equipped, this.handSkin, this.hatSkin);

        } else
        if (this.equipped === 3) {
            AILook(this.x, this.y, 0.8, this.r + 180, 0, false, -26, 6, 11, 41, this.equipped, this.handSkin, this.hatSkin);

        }
        fill(122, 122, 122);
        textSize(15);
        if (Debuging === true) {
            text(round(this.r), this.x, this.y - 120);
            text(this.mood, this.x, this.y - 50);

            text(round(this.x) + "/n" + round(this.y), this.x, this.y - 100);
            text(round(this.destX) + "/n" + round(this.destY), this.x, this.y + 50);
        }

    }



    switch (names[this.name]) {
        case "Poiema07":
            this.handSkin = 3;
            this.hatSkin = 3;
            //  this.x = you.x+100;
            //  this.y = you.y+100;
            break;
        case "Saphira":
            this.handSkin = 4;
            this.hatSkin = 4;
            break;
        case "Corin":
            this.handSkin = 12;
            this.hatSkin = 12;
            break;
        case "DFC":
            this.handSkin = 4;
            this.hatSkin = 4;
            break;
        case "Timothy":
            this.handSkin = 2;
            this.hatSkin = 2;
        break;
        case "Milligan":
            this.handSkin = 12;
            this.hatSkin = 12;            
        break;
        case "Woolstone":
            this.handSkin = 0;
            this.hatSkin = 12;     
            break;
        case 6:
            break;
        case 7:
            break;
        case 8:
            break;
        case 9:
            break;
        case 10:
            break;

    }

    if (this.health <= 0 && this.health > -50) {
        this.speed = 1;
        this.equipped = 3;
    }
    if (this.health < -50) {
        this.speed = 0;

    }

};
AI.prototype.move = function() {

    if (this.health <= 0) {
        this.mood = "Moving";
    }


    if (this.RTurn >= 360) {
        this.RTurn -= 360;
    } else if (this.RTurn <= -360) {
        this.RTurn += 360;
    }

    if (this.r >= 360) {
        this.r -= 360;
    } else if (this.r <= -360) {
        this.r += 360;
    }

    if (this.fightRot >= 360) {
        this.fightRot -= 360;
    } else if (this.fightRot <= -360) {
        this.fightRot += 360;
    }

    //Rotating
    if (this.mood !== "Fight") {
        if (this.r > this.RTurn + 2) {
            this.r -= 3;
        }
        if (this.r < this.RTurn - 2) {
            this.r += 3;
        }
    }


    switch (this.mood) {
        case "Moving":
            this.moveTme -= 0.03;
            this.colTme = 0;
            if (this.moveTme <= 0) {
                this.RTurn = random(0, 360);
                this.moveTme = random(2, 13);
            }
            this.x += sin(this.r) * this.speed;
            this.y -= cos(this.r) * this.speed;
            break;
        case "Collect":
            this.colTme += 0.03;
            this.x += sin(this.r) * this.speed;
            this.y -= cos(this.r) * this.speed;
            if (Debuging === true) {
                stroke(255, 0, 0);
                strokeWeight(4);
                line(this.x, this.y, this.destX, this.destY);
            }
            if (dist(this.x, this.y, this.destX, this.destY) < 95 || this.colTme > 5) {
                this.mood = "Moving";
            }
            break;
        case "EscapeCircle":
            this.x += sin(this.r) * this.speed;
            this.y -= cos(this.r) * this.speed;
            this.RTurn = -atan2(MapSize / 2 - this.x, MapSize / 2 - this.y) - 180;
            break;
        case "Healing":
            this.moveTme -= 0.03;
            this.colTme = 0;
            if (this.moveTme <= 0) {
                this.RTurn = random(0, 360);
                this.moveTme = random(2, 13);
            }
            this.x += sin(this.r) * this.speed;
            this.y -= cos(this.r) * this.speed;
            break;
        case "Fight":
            this.colTme += 0.03;
            if (this.RedBul > 0 && this.reload <= 1) {
                this.equipped = 2;
            } else if (this.GreenBul > 0 && this.reload <= 0.1) {
                this.equipped = 1;
            } else {
                this.equipped = 0;
            }
            this.x += sin(this.RTurn) * this.speed;
            this.y -= cos(this.RTurn) * this.speed;
            this.moveTme -= 0.03;
            if (this.moveTme <= 0) {
                this.RTurn = random(0, 360);
                this.moveTme = random(1, 5);
            }
            if (this.r > this.fightRot - 2) {
                this.r -= 3;
            }
            if (this.r < this.fightRot + 2) {
                this.r += 3;
            }
            if (this.colTme > 1) {
                this.mood = "Moving";
                this.equipped = 0;
            }
            break;


    }

    //Collecting
    for (var i in MedKit) {
        if (dist(this.x, this.y, MedKit[i].x, MedKit[i].y) < 400 && this.mood === "Moving" && this.Medkits < 3 && this.health > 0) {
            this.mood = "Collect";
            this.colTme = 0;
            this.destX = MedKit[i].x + 25;
            this.destY = MedKit[i].y + 25;
            this.RTurn = -atan2(this.destX - this.x, this.destY - this.y) + 180;
        }
    }
    for (var i in amo) {
        if (dist(this.x, this.y, amo[i].x, amo[i].y) < 400 && this.mood === "Moving") {
            if (this.GreenBul < 250 && amo[i].type === 1 || this.RedBul < 15 && amo[i].type === 2 && this.health > 0) {
                this.colTme = 0;
                this.mood = "Collect";
                this.destX = amo[i].x + 25;
                this.destY = amo[i].y + 25;
                this.RTurn = -atan2(this.destX - this.x, this.destY - this.y) + 180;
            }

        }
    }
    for (var i in pills) {
        if (dist(this.x, this.y, pills[i].x, pills[i].y) < 400 && this.mood === "Moving" && this.Pills < 3 && this.health > 0) {
            this.mood = "Collect";
            this.colTme = 0;
            this.destX = pills[i].x + 25;
            this.destY = pills[i].y + 25;
            this.RTurn = -atan2(this.destX - this.x, this.destY - this.y) + 180;

        }
    }
    for (var i in band) {
        if (dist(this.x, this.y, band[i].x, band[i].y) < 400 && this.mood === "Moving" && this.Bandages < 15 && this.health > 0) {
            this.mood = "Collect";
            this.colTme = 0;
            this.destX = band[i].x + 25;
            this.destY = band[i].y + 25;
            this.RTurn = -atan2(this.destX - this.x, this.destY - this.y) + 180;

        }
    }

    //hand movement
    if (this.throwTme > 0) {
        this.throwing = true;
        this.throwTme++;
    }
    if (this.throwTme > 20) {
        this.throwTme = 0;
        this.throwing = false;
    }

    //Fighting
    if (dist(this.x, this.y, you.x, you.y) < 331 && this.health > 0 && you.health > 0) {
        this.fightRot = -atan2(you.x - this.x, you.y - this.y) - 180 + random(-10, 10);
        this.mood = "Fight";
        this.colTme = 0;
    }

    for (var i in enemy) {
        if (dist(this.x, this.y, enemy[i].x, enemy[i].y) < 331 && this.health > 0 && enemy[i].id !== this.id) {
            this.fightRot = -atan2(enemy[i].x - this.x, enemy[i].y - this.y) - 180 + random(-10, 10);
            this.mood = "Fight";
            this.colTme = 0;
        }
    }
    //No going off the screen
    if (this.x < this.s / 2) {
        this.x = this.s / 2;
    }
    if (this.y < this.s / 2) {
        this.y = this.s / 2;
    }

    if (this.x > MapSize - this.s / 2) {
        this.x = MapSize - this.s / 2;
    }
    if (this.y > MapSize - this.s / 2) {
        this.y = MapSize - this.s / 2;
    }

    //Using Pills
    if (this.mood === "Moving" && this.Pills >= 1 && this.stimulate <= 50) {
        this.healTme = 5;
        this.healType = "Pills";
        this.healP = 2;
        this.mood = "Healing";
    }
    //Using Bandages
    if (this.mood === "Moving" && this.Bandages >= 1 && this.health <= 80 && this.health > 40) {
        this.healTme = 4;
        this.healAmnt = 20;
        this.healType = "Bandages";
        this.healP = 1;
        this.mood = "Healing";
    }
    if (this.mood === "Moving" && this.Bandages >= 1 && this.health <= 40 && this.Medkits <= 0) {
        this.healTme = 4;
        this.healAmnt = 20;
        this.healType = "Bandages";
        this.healP = 1;
        this.mood = "Healing";
    }
    //Using Medkits
    if (this.mood === "Moving" && this.Medkits >= 1 && this.health <= 40) {
        this.healTme = 7;
        this.healAmnt = 100;
        this.healType = "Meds";
        this.healP = 1;
        this.mood = "Healing";
    }
    //No extras
    if (this.Medkits > 3) {
        this.Medkits = 3;
    }
    if (this.Bandages > 15) {
        this.Bandages = 15;
    }
    if (this.Pills > 3) {
        this.Pills = 3;
    }
    if (this.GreenBul > 250) {
        this.GreenBul = 250;
    }
    if (this.RedBul > 15) {
        this.RedBul = 15;
    }
};
AI.prototype.shoot = function() {
    this.reload -= 0.02;

    if (this.reload < 0 && this.mood === "Fight") {
        if (this.equipped === 0) {
            this.throwTme = 1;
            this.reload = 0.5;
            bul.push(new Bullet(this.x, this.y, 20, this.r + 180, 7, 1, 8, 1, 0.1, "Bad", this.id));
        }
        if (this.equipped === 1 && this.GreenBul > 0 && this.r > this.fightRot - 60 && this.r < this.fightRot + 60) {
            this.GreenBul -= 1;
            this.reload = 0.1;
            bul.push(new Bullet(this.x, this.y, 15, this.r + 180, 15, 2, 10, 1, 0.13, "Bad", this.id));
        }
        if (this.equipped === 2 && this.RedBul > 0 && this.r > this.fightRot - 60 && this.r < this.fightRot + 60) {
            this.RedBul -= 1;
            this.reload = 2;
            bul.push(new Bullet(this.x, this.y, 20, this.r + 180, 15, 3, 40, 1, 0.13, "Bad", this.id));
        }
    }


};
AI.prototype.heal = function() {
    if (this.mood === "Healing" && this.health > 0) {

        if (this.healTme > 0) {
            this.healed = false;
            this.speed = 2;
            this.healTme -= 0.02;
            if (frameCount % 20 === 0) {
                Heal.push(new healP(this.x + random(-20, 20), this.y + random(-10, 10), random(-1, 1), random(-1, -2), this.healP));
                Heal.push(new healP(this.x + random(-20, 20), this.y + random(-10, 10), random(-1, 1), random(-1, -2), this.healP));
            }
        } else if (this.healed === false) {
            this.speed = 4;
            if (this.healType === "Meds" && this.Medkits >= 1) {
                this.Medkits--;
                this.health += this.healAmnt;
            } else
            if (this.healType === "Bandages" && this.Bandages >= 1) {
                this.Bandages--;
                this.health += this.healAmnt;
            } else
            if (this.healType === "Pills" && this.Pills >= 1) {
                this.Pills--;
                this.stimulate += 50;
            }
            this.healed = true;
            this.mood = "Moving";
        }



    } else {
        this.healed = true;
        this.healTme = 0;
        this.healAmnt = 0;
        this.speed = 4;
    }

    if (this.health >= 100) {
        this.health = 100;
    }
    if (this.stimulate >= 100) {
        this.stimulate = 100;
    }
    if (this.stimulate <= 0) {
        this.stimulate = 0;
    }

    if (this.health < 100 && this.stimulate > 0 && this.health > 0) {
        this.health += 0.03;
        this.stimulate -= 0.008;
    } else if (this.health === 100 && this.stimulate > 0) {
        this.stimulate -= 0.007;
    }

    if (this.health <= 0) {
        this.health -= 0.04;
    }

};
AI.prototype.rctCol = function(x, y, w, h) {

    if (ctorect(this.x, this.y, 45, x, y + 3, this.speed, h - 6)) {
        this.x -= this.speed;
    }
    if (ctorect(this.x, this.y, 45, x + 3, y + 3, w - 6, this.speed)) {
        this.y -= this.speed;
    }
    if (ctorect(this.x, this.y, 45, x + w + this.speed, y + 3, this.speed, h - 6)) {
        this.x += this.speed;
    }

    if (ctorect(this.x, this.y, 45, x + 3, y + h - this.speed - 3, w - 6, this.speed)) {
        this.y += this.speed;
    }

};
AI.prototype.solvCol = function() {

    if (this.x > you.x - width && this.x < you.x + width && this.y > you.y - height && this.y < you.y + height) {
        for (var i = 0; i < Trees.length; i++) {
            this.rctCol(Trees[i].x + ss, Trees[i].y + ss, Trees[i].size, Trees[i].size);
        }
        for (var i = 0; i < home.length; i++) {
            this.rctCol(home[i].x, home[i].y, 558, 20);
            this.rctCol(home[i].x, home[i].y + 20, 20, 720);
            this.rctCol(home[i].x + 181, home[i].y + 720, 558, 20);
            this.rctCol(home[i].x + 719, home[i].y, 20, 720);

            this.rctCol(home[i].x + 22, home[i].y + 275, 558, 20);
            this.rctCol(home[i].x + 255, home[i].y + 117, 20, 158);
            this.rctCol(home[i].x + 22, home[i].y + 296, 20, 100);
            this.rctCol(home[i].x + 102, home[i].y + 296, 20, 100);
            this.rctCol(home[i].x + 202, home[i].y + 296, 20, 100);
            this.rctCol(home[i].x + 302, home[i].y + 296, 20, 100);
            this.rctCol(home[i].x + 402, home[i].y + 296, 20, 100);
            this.rctCol(home[i].x + 502, home[i].y + 296, 20, 100);
            this.rctCol(home[i].x + 400, home[i].y + 542, 319, 20);
        }
        for (var i = 0; i < furn.length; i++) {
            this.rctCol(furn[i].x, furn[i].y, furn[i].w, furn[i].h);
        }
    }

    for (var i = 0; i < MedKit.length; i++) {
        if (ctorect(this.x, this.y, 45, MedKit[i].x, MedKit[i].y, MedKit[i].size, MedKit[i].size) && this.Medkits < 3 || MedKit[i].x < 0 && this.Medkits < 3 || MedKit[i].y < 0 && this.Medkits < 3) {
            this.Medkits++;
            MedKit.splice(i, 1);
            continue;
        }
    }
    for (var i = 0; i < band.length; i++) {
        var My = band[i].y;
        var MS = band[i].size;
        if (ctorect(this.x, this.y, 45, band[i].x, band[i].y, band[i].size, band[i].size) && this.Bandages < 15 || band[i].x < 0 && this.Bandages < 3 || band[i].y < 0 && this.Bandages < 3) {

            this.Bandages += 3;
            band.splice(i, 1);
            continue;
        }
    }
    for (var i = 0; i < amo.length; i++) {
        var Mx = amo[i].x;
        var My = amo[i].y;
        var MS = amo[i].size;
        if (ctorect(this.x, this.y, 45, Mx, My, MS, MS) || amo[i].x < 0 || amo[i].y < 0) {
            if (amo[i].type === 1 && this.GreenBul < 250) {
                this.GreenBul += amo[i].amnt;
                amo.splice(i, 1);
                continue;
            }
            if (amo[i].type === 2 && this.RedBul < 20) {
                this.RedBul += amo[i].amnt;
                amo.splice(i, 1);
                continue;
            }
        }

    }
    for (var i = 0; i < pills.length; i++) {
        var Mx = pills[i].x;
        var My = pills[i].y;
        var MS = pills[i].size;
        if (ctorect(this.x, this.y, 45, Mx, My, MS, MS) && this.Pills < 5) {
            this.Pills += 1;
            pills.splice(i, 1);
            continue;
        }
    }




    for (var i = 0; i < bul.length; i++) {
        if (dist(this.x, this.y, bul[i].x, bul[i].y) < 15 + bul[i].size) {
            if (bul[i].e === "Good" || bul[i].id !== this.id) {
                this.health -= bul[i].damage;
                if (bul[i].e === "Good") {
                    you.damage += bul[i].damage;
                }
                if (this.health <= 0 && bul[i].e === "Good" && this.diedBy === "nobody") {
                    this.diedBy = "Player";
                }
                if (this.health <= 0 && bul[i].e === "Bad" && this.diedBy === "nobody") {
                    this.diedBy = "OtherPlayer";
                }
                bul[i].ltme = 0;
            }

        }

    }

};

//} The A.I.

//{
function drawObjects() {
    for (var i = 0; i < Trees.length; i++) {
        var Tx = Trees[i].x;
        var Ty = Trees[i].y;
        var Ts = Trees[i].size;
        if (Tx > you.x - (width + Ts) && Tx < you.x + width && Ty > you.y - (height + Ts) && Ty < you.y + height || beginTme < 1) {
            Tree(Trees[i].x, Trees[i].y, Trees[i].size, Trees[i].show);
        }

        if (you.x > Tx - 100 && you.x < Tx + 500 && you.y > Ty - 100 && you.y < Ty + 500) {
            Trees[i].show = true;
        } else {
            Trees[i].show = false;
        }

        if (Trees[i].dead === true) {
            Trees.splice(i, 1);
            continue;
        }
    }
}

function DrawMeds() {
    for (var i = 0; i < MedKit.length; i++) {
        var Tx = MedKit[i].x;
        var Ty = MedKit[i].y;
        if (Tx > you.x - width && Tx < you.x + width && Ty > you.y - height && Ty < you.y + height) {
            medical(Tx, Ty, MedKit[i].size, MedKit[i].glow, false);
        }
        if(Tx<-50||Tx>MapSize||Ty<-50||Ty>MapSize){
            MedKit.splice(i,1);
            continue;
        }
    }
    for (var i = 0; i < band.length; i++) {
        var Tx = band[i].x;
        var Ty = band[i].y;
        if (Tx > you.x - width && Tx < you.x + width && Ty > you.y - height && Ty < you.y + height) {
            bandage(Tx, Ty, band[i].size, band[i].glow, false);
        }
        if(Tx<-50||Tx>MapSize||Ty<-50||Ty>MapSize){
            band.splice(i,1);
            continue;
        }
    }
    for (var i = 0; i < pills.length; i++) {
        var Tx = pills[i].x;
        var Ty = pills[i].y;
        if (Tx > you.x - width && Tx < you.x + width && Ty > you.y - height && Ty < you.y + height) {
            pillsDraw(Tx, Ty, pills[i].size, pills[i].glow, false);
        }
        if(Tx<-50||Tx>MapSize||Ty<-50||Ty>MapSize){
            pills.splice(i,1);
            continue;
        }
    }
}

function drawHouse() {
    for (var i = 0; i < home.length; i++) {

        var Tx = home[i].x;
        var Ty = home[i].y;

        if (home[i].drawitems === false) {
            home[i].drawitems = true;
            MedKit.push({
                x: home[i].x + 140,
                y: home[i].y + 320,
                size: 50,
                amnt: 1,
                glow: false,
                inhouse: true,
            });
            MedKit.push({
                x: home[i].x + 240,
                y: home[i].y + 320,
                size: 50,
                amnt: 1,
                glow: false,
                inhouse: true,
            });
            pills.push({
                x: home[i].x + 47,
                y: home[i].y + 320,
                size: 50,
                amnt: 1,
                glow: false,
                inhouse: true,
            });
            band.push({
                x: home[i].x + 340,
                y: home[i].y + 320,
                size: 50,
                amnt: 3,
                glow: false,
                inhouse: true,
            });
            band.push({
                x: home[i].x + 440,
                y: home[i].y + 320,
                size: 50,
                amnt: 3,
                glow: false,
                inhouse: true,
            });
            furn.push({
                x: home[i].x + 35,
                y: home[i].y + 225,
                w: 203,
                h: 43,
                type: 1,
                drop: round(random(1, 4)),
                health: 50,
                shk: 0,
            }); //dresser in near middle
            furn.push({
                x: home[i].x + 290,
                y: home[i].y + 225,
                w: 203,
                h: 43,
                type: 1,
                drop: round(random(1, 4)),
                health: 50,
                shk: 0,
            }); //dresser in near middle
            furn.push({
                x: home[i].x + 22,
                y: home[i].y + 22,
                w: 60,
                h: 73,
                type: 2,
                drop: round(random(1, 4)),
                health: 50,
                shk: 0,
            }); //drawer in top left     
            furn.push({
                x: home[i].x + 656,
                y: home[i].y + 562,
                w: 60,
                h: 73,
                type: 2,
                drop: round(random(1, 4)),
                health: 50,
                shk: 0,
            }); //drawer in bottom right
            furn.push({
                x: home[i].x + 656,
                y: home[i].y + 465,
                w: 60,
                h: 73,
                type: 3,
                drop: round(random(1, 4)),
                health: 50,
                shk: 0,
            }); //drawer in bottom right
        }

        if (Tx > you.x - width * 2 && Tx < you.x + width && Ty > you.y - height * 2 && Ty < you.y + height || beginTme < 1) {
            House(Tx, Ty, home[i].size, home[i].id, home[i].show, home[i].drawitems);

        }

    }

}

function drawBullets() {
    for (var i = bul.length - 1; i >= 0; i--) {
        bul[i].draw();
        if (bul[i].showtm >= 0 && bul[i].e === "Good") {
            bul[i].angle = you.r;
        }

        if (bul[i].ltme <= 0) {
            for (var h = 0; h < 6; h++) {
                if (bul[i].xplode < 6) {
                    bul[i].xplode++;
                    if (bul[i].type !== 3) {
                        sbom.push(new snowBoom(bul[i].x, bul[i].y, 15, random(-3, 3), random(-3, 3), random(0.5, 1)));
                    } else {
                        sbom.push(new snowBoom(bul[i].x, bul[i].y, 25, random(-4, 4), random(-5, 5), random(0.2, 1)));
                        sbom.push(new snowBoom(bul[i].x, bul[i].y, 25, random(-4, 4), random(-5, 5), random(0.2, 1)));
                    }
                }
            }
            if (bul[i].xplode >= 6) {
                bul.splice(i, 1);
                continue;
            }
        }
    }
}

//} Drawing the objects

//{
var dc = {
    x: MapSize / 2,
    y: MapSize / 2,
    c: MapSize * 1.41,
    dps: 0.2,
    time: random(50, 80),
    mtime: 30,

};

function TheCircle() {
    stroke(170, 30, 70, 90);
    strokeWeight(MapSize);
    noFill();
    ellipse(dc.x, dc.y, dc.c + MapSize, dc.c + MapSize);
    stroke(255, 90, 100, 200);
    strokeWeight(8);
    ellipse(dc.x, dc.y, dc.c, dc.c);

    noStroke();
    fill(255, 0, 0, 20);
    //  ellipse(dc.x,dc.y,dc.c,dc.c);

    if (dc.time <= 0) {
        dc.mtime -= 0.02;
        dc.c -= 4;
        if (dc.mtime <= 0) {
            if (dc.c > 2000) {
                dc.mtime = 30;
            } else {
                dc.mtime = 20;
            }
            dc.time = round(random(50, 90));
        }

    } else {
        dc.time -= 0.02;
    }
    if (dist(you.x, you.y, dc.x, dc.y) > dc.c / 2 + 20 && initGame === true) {
        you.health -= dc.dps / max(1, enemy.length); //fix: divided by zero once the last enemy died
        if (you.health > 0) {
            you.damageTaken += dc.dps / max(1, enemy.length);
        }
    }
    for (var i in enemy) {
        //Red Circle of Death
        if (dist(enemy[i].x, enemy[i].y, dc.x, dc.y) > dc.c / 2 + 20 && initGame === true) {
            enemy[i].health -= dc.dps / max(1, enemy.length);
            if (enemy[i].health < 0 && enemy[i].diedBy === "nobody") {
                enemy[i].diedBy = "Circle";
            }
            if (enemy[i].mood === "Moving" || enemy[i].mood === "Collect" && enemy[i].colTme > 2) {
                enemy[i].mood = "EscapeCircle";
            }
        } else if (enemy[i].mood === "EscapeCircle") {
            enemy[i].mood = "Moving";
        }

    }

    fill(255, 0, 0);
    //   text(dc.mtime,you.x,you.y);
    fill(255, 0, 0);
    //   text(dc.time,you.x-50,you.y);    
}

function Spectater() {
    this.players = 0;
    this.switchTme = -5;
}
Spectater.prototype.draw = function() {
    // this.players = constrain(this.players,0,enemy.length);

    if (enemy.length > 0) {
        if (keys[RIGHT] && you.health <= 0) {
            if (this.switchTme < 0 && this.players < enemy.length - 1) {
                this.switchTme = 1;
                this.players++;
            }
        } else
        if (keys[LEFT] && you.health <= 0) {
            if (this.switchTme < 0 && this.players > 0) {
                this.switchTme = 1;
                this.players--;
            }
        } else {
            this.switchTme -= 1;
        }
    }

};
var spec = new Spectater();

function GMap() {
    this.show = false;
    this.showtme = 0;
}
GMap.prototype.draw = function() {

    //looks
    if (this.show === true) {
        var k = MapSize === 9000 ? 15 : 30; //world units per map pixel

        noStroke();
        rectMode(CORNER);
        fill(226, 236, 246);
        rect(0, 0, ww, hh);

        for (var i = 0; i < home.length; i++) {
            fill(176, 120, 78);
            rect(home[i].x / k, home[i].y / k, 740 / k, 740 / k, 2);
        }
        fill(52, 140, 84);
        for (var i = 0; i < Trees.length; i++) {
            ellipse((Trees[i].x + 200) / k, (Trees[i].y + 200) / k, 360 / k, 360 / k);
        }

        //The zone
        pushMatrix();
        translate(ww / 2, hh / 2);
        noFill();
        stroke(150, 30, 60, 110);
        strokeWeight(ww);
        ellipse(0, 0, dc.c / k + ww, dc.c / k + ww);
        stroke(255, 90, 100);
        strokeWeight(2);
        ellipse(0, 0, dc.c / k, dc.c / k);
        popMatrix();

        //You on the map
        var pulse = 14 + sin(frameCount * 6) * 4;
        noStroke();
        fill(UI.ice, 90);
        ellipse(you.x / k, you.y / k, pulse, pulse);
        stroke(UI.ink);
        strokeWeight(2);
        fill(255, 255, 255);
        ellipse(you.x / k, you.y / k, 8, 8);
        noStroke();

        fill(UI.ink, 220);
        rect(ww - 130, 10, 120, 32, 10);
        rect(10, 10, 90, 32, 10);
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(15);
        text((you.health > 0 ? enemy.length + 1 : enemy.length) + " Players", ww - 70, 26);
        text("FPS " + round(ActualFrames), 55, 26);
    }

    //Control


    if (keys[77]) {

        if (this.showtme < 0) {
            if (this.show === false) {
                this.show = true;
            } else if (this.show === true) {
                this.show = false;
            }
        }
        this.showtme = 1;
    } else {
        this.showtme--;
    }

};
var Game_Map = new GMap();

function healthBtns(x, y, w, h, tpe) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.tpe = tpe;
    this.hoverover = false;
}
healthBtns.prototype.draw = function() {
    if (ptorect(mx, my, this.x, this.y, this.w, this.h)) {
        this.hoverover = true;
        cursor(HAND);
        if (mouseIsPressed && you.healTme <= 0) {

            if (this.tpe === "Meds" && gstat.med >= 1 && you.health <= 100) {
                if (MySound === true) {
                    heal.audio.volume = volume;
                    playSound(heal);
                }

                you.healAmnt = 100;
                you.healTme = 7;
                you.healType = "Meds";
                you.healP = 1;
            } else
            if (this.tpe === "Pills" && gstat.pill >= 1) {

                you.healTme = 5;
                you.healType = "Pills";
                you.healP = 2;
                if (MySound === true) {
                    boost.audio.volume = volume;
                    playSound(boost);
                }
            } else
            if (this.tpe === "Bandages" && gstat.band >= 1 && you.health <= 100) {
                if (MySound === true) {
                    heal.audio.volume = volume;
                   playSound(heal);
                }

                you.healAmnt = 20;
                you.healTme = 4;
                you.healType = "Bandages";
                you.healP = 1;
            }
        }

        you.abletoShoot = false;
    } else {
        this.hoverover = false;
    }


};
var healB = [];

function ItemId(txt) {
    var label = "Pick up " + txt;
    textSize(15);
    var w = textWidth(label) + 52;
    var x = ww / 2 - w / 2;
    rectMode(CORNER);
    noStroke();
    fill(UI.ink, 220);
    rect(x, hh / 2 + 52, w, 34, 10);
    fill(236, 243, 252);
    rect(x + 6, hh / 2 + 57, 24, 24, 6);
    fill(UI.ink);
    textAlign(CENTER, CENTER);
    text("F", x + 18, hh / 2 + 68);
    fill(255, 255, 255);
    textAlign(LEFT, CENTER);
    text(label, x + 38, hh / 2 + 68);
}

function overdraw(healthy, stim, m, b, p, b1, b2, equip, hand) {

    noStroke();
    rectMode(CORNER);
    textAlign(CENTER, CENTER);

    //Health Bar
    var h = constrain(healthy, 0, 100);
    fill(UI.ink, 215);
    rect(146, 530, 308, 54, 14);
    fill(255, 255, 255, 20);
    rect(154, 552, 292, 24, 8);
    if (h > 60) {
        fill(UI.good);
    } else if (h > 30) {
        fill(250, 196, 60);
    } else {
        fill(215 + sin(frameCount * 10) * 40, 50, 50);
    }
    if (h > 0) {
        rect(154, 552, max(16, 292 * h / 100), 24, 8);
    }
    fill(255, 255, 255);
    textSize(16);
    text(round(h), 300, 564);

    //Stimulation bar
    fill(255, 255, 255, 20);
    rect(154, 539, 292, 7, 3);
    if (stim > 0) {
        fill(255, 170, 70);
        rect(154, 539, 292 * constrain(stim, 0, 100) / 100, 7, 3);
    }

    //Top row of item slots
    fill(UI.ink, 215);
    rect(86, -14, 428, 64, 14);
    for (var i = 0; i < 6; i++) {
        fill(255, 255, 255, 14);
        rect(i * 70 + 96, 4, 48, 42, 9);
    }

    //The buttons for healing you (light up when hovered)
    for (var i = healB.length - 1; i >= 0; i--) {
        healB[i].draw();
        if (healB[i].hoverover) {
            fill(UI.ice, 110);
            rect(healB[i].x - 4, 4, 48, 42, 9);
        }
    }

    //Item counts, orange when you can't carry more
    var full = color(255, 160, 60);
    textSize(13);
    textAlign(CENTER, CENTER);

    medical(105, 0, 0, true, true, 0.6);
    fill(m >= 3 ? full : color(255, 255, 255));
    text(m, 120, 37);

    bandage(175, -2, 0, true, true, 0.6);
    fill(b >= 15 ? full : color(255, 255, 255));
    text(b, 190, 37);

    pillsDraw(245, -1, 0, true, true, 0.6);
    fill(p >= 3 ? full : color(255, 255, 255));
    text(p, 260, 37);

    snowBalls(330, 17, 20, color(29, 173, 0));
    fill(b1 >= 250 ? full : color(255, 255, 255));
    text(b1, 330, 37);

    snowBalls(400, 17, 20, color(171, 0, 0));
    fill(b2 >= 15 ? full : color(255, 255, 255));
    text(b2, 400, 37);

    //Blue snowballs never run out
    snowBalls(470, 17, 20, color(107, 186, 255));
    noFill();
    stroke(255, 255, 255);
    strokeWeight(2);
    ellipse(465, 37, 9, 7);
    ellipse(474, 37, 9, 7);
    noStroke();

    //When The circle Shrinks counter
    var shrinking = dc.time <= 0;
    fill(shrinking ? color(220 + sin(frameCount * 10) * 30, 60, 60) : color(UI.ink, 215));
    rect(8, 6, 74, 38, 10);
    fill(236, 243, 252);
    ellipse(26, 25, 26, 26);
    image(Sprites.Atomic, 16, 15, 20, 20);
    fill(255, 255, 255);
    textSize(16);
    text(round(shrinking ? dc.mtime : dc.time), 58, 26);

    //Instructing the user how to pick up
    for (var i in pills) {
        if (pills[i].glow === true) {
            ItemId("PILLS (" + pills[i].amnt + ")");
        }
    }
    for (var i in amo) {
        if (amo[i].glow === true) {
            ItemId("AMMO (" + amo[i].amnt + ")");
        }
    }
    for (var i in MedKit) {
        if (MedKit[i].glow === true) {
            ItemId("MED-KIT (" + MedKit[i].amnt + ")");
        }
    }
    for (var i in band) {
        if (band[i].glow === true) {
            ItemId("BANDAGE (" + band[i].amnt + ")");
        }
    }

    //Which Gun you have equipped
    var keyHint = ["Q", "SPACE", "SPACE"];
    for (var i = 0; i < 3; i++) {
        fill(UI.ink, equip === i ? 230 : 150);
        if (equip === i) {
            stroke(UI.ice);
            strokeWeight(3);
        }
        rect(ww - 122, hh - 200 + i * 54, 112, 48, 10);
        noStroke();
        fill(UI.muted);
        textAlign(LEFT, CENTER);
        textSize(10);
        text(keyHint[i], ww - 116, hh - 190 + i * 54);
    }
    textAlign(CENTER, CENTER);
    GunTexture(ww - 54, hh - 131, 1, gunSkin.gun, -2, 90);
    GunTexture(ww - 54, hh - 79, 1, -2, gunSkin.bomb, 90);
    handTexture(ww - 50, hh - 176, 1, hand, 0);
    handTexture(ww - 80, hh - 176, 1, hand, 0);

    //The Name of the spectator
    if (spectate === true) {
        panel(130, 468, 340, 50, 14);
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(18);
        text("Spectating " + names[enemy[spec.players].name], ww / 2, 485);
        fill(UI.muted);
        textSize(12);
        text("LEFT / RIGHT arrows to switch players", ww / 2, 505);
        Button(ww / 2, hh / 7, 215, 40, "Menu");
    } else {
        fill(UI.ink, 215);
        rect(518, 6, 74, 38, 10);
        pushMatrix();
        translate(540, 25);
        scale(0.5);
        noFill();
        stroke(255, 255, 255);
        strokeWeight(4);
        ellipse(0, 0, 30, 30);
        line(0, -20, 0, 20);
        line(-20, 0, 20, 0);
        popMatrix();
        noStroke();
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(18);
        text(you.kills, 571, 26);
    }

}

function Initialize_Game() {
    if (smallMap) {
        MapSize = 9000;
    } else {
        MapSize = 18000;
    }
    if (initGame === false) {
        spectate = false;
        beginTme = 0;
        GameCalculated = false;
        dc = {
            x: MapSize / 2,
            y: MapSize / 2,
            c: MapSize * 1.4,
            dps: 0.2,
            time: random(50, 80),
            mtime: 30,

        };
        you.Surviv = 0;
        you.damageTaken = 0;
        you.kills = 0;
        you.damage = 0;
        you.health = 100;
        you.stimulate = 0;
        gstat.med = 0;
        gstat.band = 0;
        gstat.pill = 0;
        gstat.kills = 0;
        gstat.pleft = 50;
        gstat.Gbul = 0;
        gstat.Bomb = 0;
        gstat.equip = 0;
        amo = [];
        MedKit = [];
        band = [];
        pills = [];
        Trees = [];
        bul = [];
        home = [];
        enemy = [];
        sbom = [];
        skull = [];
        furn = [];
        HomeID = 1;
        DeathFade = 140;
        if (Name.length >= 1) {
            you.name = Name;
        }
        you.x = round(random(0, MapSize));
        you.y = round(random(0, MapSize));
        initGame = true;
        healB = []; //fix: three more of these piled up every match
        healB.push(new healthBtns(100, 5, 40, 40, "Meds"));
        healB.push(new healthBtns(240, 5, 40, 40, "Pills"));
        healB.push(new healthBtns(170, 5, 40, 40, "Bandages"));

        for (var i = 0; i < 150; i++) {
            amo.push({
                x: random(100, MapSize - 200),
                y: random(100, MapSize - 200),
                size: 50,
                glow: false,
                type: 1,
                inhouse: false,
                amnt: 60,
            });
        }
        for (var i = 0; i < 150; i++) {
            amo.push({
                x: random(100, MapSize - 200),
                y: random(100, MapSize - 200),
                size: 50,
                glow: false,
                type: 2,
                inhouse: false,
                amnt: 3,
            });
        }
        for (var i = 0; i < 50; i++) {
            MedKit.push({

                x: random(100, MapSize - 200),
                y: random(100, MapSize - 200),
                size: 50,
                amnt: 1,
                glow: false,
                inhouse: false,
            });
        }
        for (var i = 0; i < 50; i++) {
            band.push({

                x: random(100, MapSize - 200),
                y: random(100, MapSize - 200),
                size: 50,
                amnt: 3,
                glow: false,
                inhouse: false,
            });
        }
        for (var i = 0; i < 75; i++) {
            pills.push({
                x: random(100, MapSize - 200),
                y: random(100, MapSize - 200),
                size: 50,
                amnt: 1,
                glow: false,
                inhouse: false,
            });
        }
        for (var i = 0; i < 400; i++) {
            Trees.push({
                x: round(random(0, MapSize - 200)),
                y: round(random(0, MapSize - 200)),
                size: 98,
                show: false,

            });
        }
        for (var i = 0; i < 12; i++) {
            HomeID++;
            home.push({
                x: round(random(0, MapSize - 900)),
                y: round(random(0, MapSize - 900)),
                size: 740,
                id: HomeID,
                show: false,
                drawitems: false,
            });
        }

        if (smolPlayers === true & bigPlayers === false) {
            for (var i = 0; i < 25; i++) {
                var suit = round(random(0, 14));
                enemy.push(new AI(random(100, MapSize - 100), random(100, MapSize - 100), 50, 0, i, true, suit, suit));
            }
        }
        if (smolPlayers === false && bigPlayers === false) {
            for (var i = 0; i < 50; i++) {
                var suit = round(random(0, 14));
                enemy.push(new AI(random(100, MapSize - 100), random(100, MapSize - 100), 50, 0, i, true, suit, suit));
            }
        }
        if (bigPlayers === true) {
            for (var i = 0; i < 75; i++) {
                var suit = round(random(0, 14));
                enemy.push(new AI(random(100, MapSize - 100), random(100, MapSize - 100), 50, 0, i, true, suit, suit));
            }
        }


        Game_Map = new GMap();
    }
}

function EndScreen() {
    DeathFade *= 0.90;

    rectMode(CORNER);
    noStroke();
    fill(8, 16, 32, 170 - DeathFade);
    rect(0, 0, ww, hh);

    var won = you.Rank === 1;
    write(won ? "Victory!" : "Battle Results", ww / 2, 118 + sin(frameCount * 3) * 4, won ? 0.8 : 0.62, 0);

    panel(150, 150, 300, 270, 18);
    textAlign(CENTER, CENTER);
    fill(won ? UI.warm : UI.ice);
    textSize(48);
    text("#" + you.Rank, ww / 2, 194);
    fill(UI.muted);
    textSize(13);
    text("PLACE", ww / 2, 228);

    var labels = ["Kills", "Damage", "Damage taken", "Survived"];
    var values = [you.kills, round(you.damage), round(you.damageTaken), round(you.Surviv) + "s"];
    for (var i = 0; i < 4; i++) {
        var y = 268 + i * 38;
        fill(255, 255, 255, 14);
        rect(172, y - 15, 256, 30, 8);
        textSize(15);
        textAlign(LEFT, CENTER);
        fill(UI.muted);
        text(labels[i], 184, y);
        textAlign(RIGHT, CENTER);
        fill(255, 255, 255);
        text(values[i], 416, y);
    }

    if (enemy.length > 0) {
        Button(195, 470, 190, 50, "Menu");
        Button(405, 470, 190, 50, "Game");
    } else {
        Button(ww / 2, 470, 220, 50, "Menu");
    }

}

function Scene_Game() {

    beginTme += 0.03;
    if (mouseY < 46) {
        you.abletoShoot = false;
    } else {
        you.abletoShoot = true;
    }

    background(250, 250, 250);
    cursor('crosshair');

    if (you.health > 0 && enemy.length > 0) {
        you.move();
        you.constrain();
        you.solvCol();
        you.shoot();
    }


    pushMatrix();
    if (initGame === true && spectate === true && you.health <= 0 && enemy.length >= 2) {
        translate(-enemy[spec.players].x + ww / 2, -enemy[spec.players].y + hh / 2);
        you.x = enemy[spec.players].x;
        you.y = enemy[spec.players].y;
    } else {
        translate(-you.x + ww / 2, -you.y + hh / 2);
    }
    DrawMap(you.x, you.y);


    drawHouse();
    DrawMeds();

    for (var i in amo) {
        var Tx = amo[i].x;
        var Ty = amo[i].y;
        if (Tx > you.x - width && Tx < you.x + width && Ty > you.y - height && Ty < you.y + height) {
            Ammo(Tx, Ty, amo[i].size, amo[i].glow, amo[i].type);
        }
        if(Tx<-50||Tx>MapSize||Ty<-50||Ty>MapSize){
            amo.splice(i,1);
            continue;
        }
    }

    for (var i in skull) {
        Skulls(skull[i].x, skull[i].y, skull[i].name);
    }

    for (var i in furn) {
        var Tx = furn[i].x;
        var Ty = furn[i].y;
        var Tw = furn[i].w;
        var Th = furn[i].h;
        furn[i].shk *= 0.60;
        if (Tx > you.x - width && Tx < you.x + width && Ty > you.y - height && Ty < you.y + height) {

            Furniture(furn[i].x, furn[i].y, furn[i].w, furn[i].h, furn[i].type, furn[i].drop, furn[i].health, furn[i].shk);
            for (var j in bul) {
                if (ctorect(bul[j].x, bul[j].y, bul[j].size, furn[i].x, furn[i].y, furn[i].w, furn[i].h)) {
                    bul[j].ltme = 0;
                    furn[i].health -= bul[j].damage;
                    furn[i].shk = random(3, 5);
                }
            }
        }
        if (furn[i].health < 0) {
            tsk.furn++;
            furn[i].type = round(random(1, 5));
            switch (furn[i].type) {
                case 1:
                    band.push({
                        x: Tx + Tw / 2 - 25,
                        y: Ty + Th / 2 - 25,
                        size: 50,
                        amnt: 1,
                        glow: false,
                        inhouse: true,
                    });
                    break;
                case 2:
                    MedKit.push({
                        x: Tx + Tw / 2 - 25,
                        y: Ty + Th / 2 - 25,
                        size: 50,
                        amnt: 1,
                        glow: false,
                        inhouse: true,
                    });
                    break;
                case 3:
                    amo.push({
                        x: Tx + Tw / 2 - 25,
                        y: Ty + Th / 2 - 25,
                        size: 50,
                        glow: false,
                        type: 2,
                        inhouse: true,
                        amnt: 3,
                    });
                    break;
                case 4:
                    amo.push({
                        x: Tx + Tw / 2 - 25,
                        y: Ty + Th / 2 - 25,
                        size: 50,
                        glow: false,
                        type: 1,
                        inhouse: true,
                        amnt: 30,
                    });
                    break;
                case 5:
                    pills.push({
                        x: Tx + Tw / 2 - 25,
                        y: Ty + Th / 2 - 25,
                        size: 50,
                        glow: false,
                        inhouse: true,
                        amnt: 1,
                    });
                    break;
            }

            for (var k = 0; k < 10; k++) {
                sbom.push(new snowBoom(Tx + Tw / 2 + random(-Tw / 2, Tw / 2), Ty + Th / 2 + random(-Th / 2, Th / 2), 25, random(-2, 2), random(-2, 2), random(0.2, 1), 5));
            }

            furn.splice(i, 1);
            continue;
        }
    }

    drawBullets();
        if(spectate===false){
            spec.players=enemy.length-1;
        }
    for (var i = enemy.length - 1; i >= 0; i--) {
        
        if (enemy[i].x > you.x - width && enemy[i].x < you.x + width && enemy[i].y > you.y - height && enemy[i].y < you.y + height) {enemy[i].draw();}

        if (enemy[i].health > -50) {
            if (enemy.length >= 1) {
                enemy[i].solvCol();
                enemy[i].move();
                enemy[i].heal();
                enemy[i].shoot();
            }
        } else {
            if (enemy[i].diedBy === "Player") {
                you.kills++;
            }
            skull.push({
                x: enemy[i].x,
                y: enemy[i].y,
                name: names[enemy[i].name],
            });
            for (var j = 0; j < 40; j++) {
                sbom.push(new snowBoom(enemy[i].x, enemy[i].y, 25, random(-3, 3), random(-3, 3), random(0.1, 0.9)));
            }
            if (spec.players >= i && spec.players > 0) { //fix: going below 0 crashed spectate
                spec.players--;
            }

            if (enemy[i].Medkits > 0) {
                MedKit.push({
                    x: enemy[i].x - 100,
                    y: enemy[i].y + 50,
                    size: 50,
                    amnt: enemy[i].Medkits,
                    glow: false,
                    inhouse: true,
                });
            }
            if (enemy[i].Pills > 0) {
                pills.push({
                    x: enemy[i].x + 50,
                    y: enemy[i].y + 50,
                    size: 50,
                    amnt: enemy[i].Pills,
                    glow: false,
                    inhouse: true,
                });
            }
            if (enemy[i].Bandages > 0) {
                band.push({
                    x: enemy[i].x + 50,
                    y: enemy[i].y - 75,
                    size: 50,
                    amnt: enemy[i].Bandages,
                    glow: false,
                    inhouse: true,
                });
            }
            if (enemy[i].GreenBul > 0) {
                amo.push({
                    x: enemy[i].x - 100,
                    y: enemy[i].y - 75,
                    size: 50,
                    glow: false,
                    type: 1,
                    inhouse: true,
                    amnt: enemy[i].GreenBul,
                });
            }
            if (enemy[i].RedBul > 0) {
                amo.push({
                    x: enemy[i].x - 100,
                    y: enemy[i].y - 13,
                    size: 50,
                    glow: false,
                    type: 2,
                    inhouse: true,
                    amnt: enemy[i].RedBul,
                });
            }
            enemy.splice(i, 1);

            continue;
        }

    }

    if (you.health > 0) {
        you.draw();
        if (enemy.length > 0) {
            you.heal();
        }
    }

    for (var i = Heal.length - 1; i >= 0; i--) {
        Heal[i].draw();
        if (Heal[i].s <= 0.2) {
            Heal.splice(i, 1);
            continue;
        }
    }

    for (var i = sbom.length - 1; i >= 0; i--) {
        sbom[i].draw();
        if (sbom[i].size <= 0) {
            sbom.splice(i, 1);
            continue;
        }
    }

    for (var i = 0; i < home.length; i++) {
        var Tx = home[i].x;
        var Ty = home[i].y;
        if (Tx > you.x - width * 2 && Tx < you.x + width && Ty > you.y - height * 2 && Ty < you.y + height && spectate === false) {
            if (home[i].show === false && delagging === false) {
                Roof(Tx, Ty, 1);
            } else
            if (home[i].show === false && delagging === true) {
                Roof(Tx, Ty, 2);
            }
        }
    }

    drawObjects(); //Gotta change this

    TheCircle(); //The zone drawing
    popMatrix();

    var sp = spec.players; //when your spectating
    spec.draw();

    //The overlay that shows your stats
    if (you.health > 0) {
        overdraw(you.health, you.stimulate, gstat.med, gstat.band, gstat.pill, gstat.Gbul, gstat.Bomb, gstat.equip, loadout.hand);
    } else if (enemy.length > 1 && spectate === true) {
        overdraw(enemy[sp].health, enemy[sp].stimulate, enemy[sp].Medkits, enemy[sp].Bandages, enemy[sp].Pills, enemy[sp].GreenBul, enemy[sp].RedBul, enemy[sp].equipped, enemy[sp].handSkin);
    }

    //When you die, or when the game is over
    if (you.health <= 0 && spectate === false && initGame === true || enemy.length <= 0 && initGame === true || you.health < 0 && enemy.length === 1 && initGame === true) {
        if (GameCalculated === false) {
            GameCalculated = true;
            you.Rank = 1 + enemy.length;
            bstats.kills += you.kills;
            tsk.kill += you.kills;
            bstats.dmg += you.damage;
            tsk.dmg += you.damage;
            tsk.tme += you.Surviv;
            if (you.Rank === 1) {
                bstats.wins++;
                tsk.win++;
            }

            if (gstat.med > 0) {
                MedKit.push({
                    x: you.x - 100,
                    y: you.y + 50,
                    size: 50,
                    amnt: gstat.med,
                    glow: false,
                    inhouse: true,
                });
            }
            if (gstat.pill > 0) {
                pills.push({
                    x: you.x + 50,
                    y: you.y + 50,
                    size: 50,
                    amnt: gstat.pill,
                    glow: false,
                    inhouse: true,
                });
            }
            if (gstat.band > 0) {
                band.push({
                    x: you.x + 50,
                    y: you.y - 75,
                    size: 50,
                    amnt: gstat.band,
                    glow: false,
                    inhouse: true,
                });
            }
            if (gstat.Gbul > 0) {
                amo.push({
                    x: you.x - 100,
                    y: you.y - 75,
                    size: 50,
                    glow: false,
                    type: 1,
                    inhouse: true,
                    amnt: gstat.Gbul,
                });
            }
            if (gstat.Bomb > 0) {
                amo.push({
                    x: you.x - 100,
                    y: you.y - 13,
                    size: 50,
                    glow: false,
                    type: 2,
                    inhouse: true,
                    amnt: gstat.Bomb,
                });
            }

        }
        EndScreen();
        if (you.health <= 0) {
            if (DeathFade > 120) {
                skull.push({
                    x: you.x,
                    y: you.y,
                    name: you.name,
                });
                for (var j = 0; j < 40; j++) {
                    sbom.push(new snowBoom(you.x, you.y, 25, random(-3, 3), random(-3, 3), random(0.1, 0.9)));
                }
            }
        }
    } else if (enemy.length > 0) {
        Game_Map.draw();
    }


    if (keys[17] && Debuging === true) {
        you.health = -1;
        spectate = false;
    }

    Initialize_Game();


}
//} The Game

function SceneManage(scene) {
    switch (scene) {
        case "Load":
            Load();
            break;
        case "Logo":
            LogoScn.draw();
            break;
        case "Menu":
            Scene_Menu();
            drawButton();
            TaskChangement();
            break;
        case "settings":
            Scene_Setting();
            drawButton();
            break;
        case "Instructions":
            Scene_Help();
            drawButton();
            break;
        case "Loadout":
            Scene_Loadout();
            drawButton();
            break;
        case "Missions":
            Scene_Mission();
            drawButton();
            break;
        case "Battle Status":
            Scene_BattleStatus();
            drawButton();
            break;
        case "Gun Loadout":
            Scene_GunSkin();
            drawButton();
            break;
        case "Game":
            Scene_Game();
            break;
    }
    
    for (var i = notify.length-1;i>=0;i--) {
        notify[i].styles();
        notify[i].update();

        if (notify[i].colorOpacity <= 0) {
            notify.splice(i, 1);
            continue;
        }
    }
    
    TaskChangement();
}

// 1000 Kelvin taken from a Green Ghost
var badge = function(x, y, sz) {
    noStroke();
    rectMode(CORNER);
    fill(40, 125, 140);
    ellipse(x, y, sz, sz);
    fill(100, 165, 170);
    ellipse(x, y, sz / 1.12, sz / 1.12);
    fill(39, 142, 168);
    ellipse(x, y, sz / 1.3, sz / 1.3);
    
    fill(255, 255, 255);
    ellipse(x, y + sz / 5, sz / 6, sz / 6);
    rect(x - sz / 26, y - sz / 4, sz / 13, sz / 2, sz);
    fill(47, 120, 138);
    ellipse(x, y + sz / 5, sz / 12, sz / 12);
    rect(x - sz / 60, y - sz / 4.4, sz / 30, sz / 2.3, sz);
    for (var i = 0; i < 9; i++) {
        rect(x - sz / 34, y - sz / 5 + i * sz / 25, sz / 17, sz / 70);
    }
};

/***Drawing Everything***/
draw = function() {

    //Reduces lag - Vexcess
    this.PJSCodeInjector.prototype.hasOrHadDrawLoop = function() {
        return !(this.enableLoopProtect = false);
    };
    cursor(ARROW);

    pushMatrix();
        translate(300, 300);
        scale(scaling);
            pushMatrix();
            translate(-300, -300);
            SceneManage(scene);
            mx = mouseX;
            my = mouseY;
            scaler();
        popMatrix();
    popMatrix();

    if (keys[106]) {
        showThumbnail = true;
    }
    if (showThumbnail === true) {
        background(255, 255, 255);
        image(Sprites.backdrop, 0, 0);
        write("SNOWBALLS", 300, 116, 1.12,0);
        write("The Battle Royale", 300, 172, 0.5,0);
        write("By Corin Fist", 300, 572, 0.5,0);
        SnowGun(200,300,color(255, 0, 13),45,3);
        SnowGun2(400,300,color(255, 0, 13),-45,3);  
        snowBalls(300,343,70,color(31, 165, 255));
        snowBalls(312,438,20,color(31, 165, 255));
        snowBalls(289,452,20,color(31, 165, 255));
        snowBalls(312,398,20,color(31, 165, 255));
        snowBalls(289,392,20,color(31, 165, 255));
        snowBalls(289,418,20,color(31, 165, 255));
    }
    taskTime -= 0.02;

    ActualFrames = this.__frameRate;
};

/***As always, defining the keys***/
keyPressed = function() {
    keys[keyCode] = true;
    textSize(24); //fix: measure the name at the name box's size

    if (keyCode !== 8 && keyCode !== 16 && keyCode !== 10 && textWidth(Name) < 200 && Input === true) {
        Name += key.toString(Name);
    }
    if (Input === true && keyCode === 8 && Input === true) {
        Name = Name.substr(0, Name.length - 1);
    }

};
keyReleased = function() {
    keys[keyCode] = false;
};



