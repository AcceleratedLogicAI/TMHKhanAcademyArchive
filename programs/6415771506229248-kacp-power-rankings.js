/**
    The first ever KACP GOAT power rankings!! 👑 
    Though a potentially contraversial discussion this is my vision.
    Let me know what you think down below and don't forget to check out my subscription page at the link below! 🤟 The captain has some bangers in development... 🫣
    
    Quest of the Ring
    Flickering Stone TD
    Avatar War 3 - Intensive Ultimatum
    
    My apologies for the confusion about not having Dat on the list: it's a long story, but I originally had him top 3 then moved him down because his body of work wasn't as extensive as the other coders' and then some stuff happened with my WIP and he got accidentally deleted from the list. When I remade the program I just forgot to re-add him so I swapped him out with Willard. Anyway, should be better now.
    
    Also - the only reason Willard is so low is because he really only has one fantastic project in Minekhan and really hasn't done much creation beside that.
    
    DISCLAIMER
    I don't have an analytical or statistical way to back up my rankings which is why they are always going to be contraversial. It's just my opinion, y'all are entitled to have your own. Why? Because I don't know about any of you, but I live in a free country! Murca! Let's go!!!

*/

size(500, 500, P2D);

var scene = 0, clicked = false, num = 0, shake = 0;


function RiseTxt(startY, endY, msg, x, ts, Space, c, s, S){
    this.endY = endY;
    this.startY = startY;
    this.msg = msg;
    this.x = x;
    this.txt = [];
    this.ts = ts;
    this.Space = Space;
    this.TS = 0;
    this.c = c;
    this.S = S;
    
    for(var i = 0; i<this.msg.length; i++){
        this.txt.push(startY);
        this.space = this.x;
        
    }
    this.draw = function() {
        
        var spacing = this.x;
        for(var i = 0; i<this.msg.length; i++){
            pushMatrix();
            translate(spacing, this.txt[i]);
            
            this.s = this.s = lerp(this.s, this.S, 0.06)||(this.endY-this.txt[i])/(this.startY-this.endY)*2+this.TS;
            if(this.s===s){
                
            }
            
            scale(this.s);
            textSize(12);
            
            fill(0, 100);
            
            text(this.msg[i], 2, 2);
            
            fill(this.c);
            
            text(this.msg[i], 0, 0);
            
            
            popMatrix();
            
            spacing += this.Space;
            this.TS = lerp(this.TS, this.ts, 0.013);
        }
    };
    this.run = function(){
        this.draw();
        
        for(var i = 0; i<this.msg.length; i++){
            if (i === 0){
                    this.txt[0] = lerp(this.txt[0], this.endY, 0.12);
                }
                else if (this.txt[i-1]<this.endY+120){
                    this.txt[i] = lerp(this.txt[i], this.endY, 0.12);
                }
        }
        
        this.done = this.txt[this.txt.length-1] < this.endY + 1;
    
    };
}

var txts = [

    //Python
    new RiseTxt(600, 210, "TOP PROJECT: RIDDLE SCHOOL (1600+)", 40, 1.2, 12, color(255)),
    
    //Larry
    new RiseTxt(600, 210, "   TOP PROJECT: KAmazed (300+)", 40, 1.2, 12, color(255)),
    
    //Tegoon
    new RiseTxt(600, 210, "TOP PROJECT: Ice and Fire (2100+)", 40, 1.2, 12, color(255)),
    
    //Iron
    new RiseTxt(600, 210, "TOP PROJECT: Escape the Castle 2 (300+)", 40, 1.1, 10.5, color(255)),
    
    //Legolas
    new RiseTxt(600, 210, "TOP PROJECT: VOLCANO RUN (1600+)", 40, 1.2, 12, color(255)),
    
    //Mushy
    new RiseTxt(600, 210, "     TOP PROJECT: Tablet (600+)", 40, 1.1, 11, color(255)),
    
    //Levi
    new RiseTxt(600, 210, "TOP PROJECT: The Small Things (1000+)", 40, 1.1, 11, color(255)),
    
    //NitOwl
    new RiseTxt(600, 210, "TOP PROJECT: Midnight Wonders (400+)", 40, 1.1, 11, color(255)),
    
    //Xenon
    new RiseTxt(600, 210, "  TOP PROJECT: Tank Attack (1800+)", 40, 1.1, 11, color(255)),
    
    //Arc
    new RiseTxt(600, 210, "  TOP PROJECT: Happy Blockz (700+)", 40, 1.1, 11, color(255)),
    
    //Lite
    new RiseTxt(600, 210, "  TOP PROJECT: Harry and Rese (400+)", 40, 1.1, 11, color(255)),
    
    //Emerald
    new RiseTxt(600, 210, "  TOP PROJECT: Current (2000+)", 40, 1.1, 11, color(255)),
    
    //Arrow
    new RiseTxt(600, 210, "  TOP PROJECT: Nova (500+)", 40, 1.1, 11, color(255)),
    
    //loyalty
    new RiseTxt(600, 210, "  TOP PROJECT: 75 things (1200+)", 40, 1.1, 11, color(255)),
    
    //Chester
    new RiseTxt(600, 210, "  TOP PROJECT: Frost (1400+)", 60, 1.1, 11, color(255)),
    
    //czs
    new RiseTxt(600, 210, "  TOP PROJECT: Lost Realm of Arthor (200+)", 10, 1.1, 11, color(255)),
  
    //xacer
    new RiseTxt(600, 210, "  TOP PROJECT: don't fall (1600+)", 10, 1.1, 11, color(255)),
    
    //Liam K
    new RiseTxt(600, 210, "  TOP PROJECT: KhanRoyale (900+)", 60, 1.1, 11, color(255)),
    
    //mo
    new RiseTxt(600, 210, "  TOP PROJECT: HELIX JUMP (6700+)", 40, 1.1, 11, color(255)),
    
    //dat
    new RiseTxt(600, 210, "  TOP PROJECT: karlson (1200+)", 60, 1.1, 11, color(255)),
    
    //gray wolf
    new RiseTxt(600, 210, "  TOP PROJECT: Dragon (2100+)", 70, 1.1, 11, color(255)),
    
    //jentgent
    new RiseTxt(600, 210, "  TOP PROJECT: RODEO STAMPEDE (1100+)", 30, 1.1, 11, color(255)),
    
    //Daniel T
    new RiseTxt(600, 210, "  TOP PROJECT: Don't Dare Your Friend 3 (600+)", -10, 1.1, 11, color(255)),
    
    //Corin
    new RiseTxt(600, 210, "  TOP PROJECT: MooMoo.io (900+)", 30, 1.1, 11, color(255)),
    
    //gg
    new RiseTxt(600, 210, "  TOP PROJECT: The Secret World (3800+)", 30, 1.1, 11, color(255)),
    
     new RiseTxt(600, 210, "", 30, 1.1, 11, color(255)),
     new RiseTxt(600, 210, "", 30, 1.1, 11, color(255)),
     new RiseTxt(600, 210, "That's a rap! Let me know what you think in the comments!", 25, 1.0, 8, color(0, 0, 0)),
    new RiseTxt(600, 210, "", 30, 1.1, 11, color(255)),
];    

//Transition
//[

var Trans = {
    run: false, 
    faded:0,
    speed: 6,
    s: "",
    r:0,
    w:0,
    i:0
    
};
function reset(){
    Trans.faded = 0;
    Trans.speed = 6;
    Trans.i = get();
    Trans.w = 500;
    Trans.r = 0;
    
}
function trans(){
    scene = Trans.s;
    imageMode(CENTER);
    pushMatrix();
    translate(250, 250);
    scale(Trans.w);
    rotate(Trans.r);
        image(Trans.i, 0, 0, 1, 1);
    popMatrix();
    
    Trans.r = lerp(Trans.r, -390, 0.12);
    
    if(Trans.faded<20){
        Trans.w+=15;
    }
    else{
        Trans.w-=15;
    }
    
    if(Trans.w === 20){
        shake = 20;
    }
    
    Trans.w = constrain(Trans.w, 0, 2000);
    
    Trans.faded++;
}
function runTrans(s){
    Trans.run = true;
    reset();
    Trans.s = s;
}

//]

function setGradient(x, y, w, h, color1, color2) {
    noFill();
    
    for(var i = y; i <= y + h; i++) {
        var inter = map(i, y, y + h, 0, 1);
        var c = lerpColor(color1, color2, inter);
        stroke(c);
        line(i, x, i, x+w);
    }
}

function Bubble(x, y){
    this.x = x;
    this.y = y;
    this.w = 0;
    this.W = random(10, 30);
    this.xv = random(-1, 1);
    this.yv = random(-1, 1);
}
Bubble.prototype.draw = function() {
    stroke(255, 100);
    strokeWeight(this.w/5);
    fill(255, 80);
    ellipse(this.x, this.y, this.w, this.w);
    
    ellipse(this.x+this.w/6, this.y-this.w/4, this.w/4, this.w/4);
};
Bubble.prototype.run = function(){
    this.draw();
    
    this.x+=this.xv;
    this.y+=this.yv;
    
    this.w = lerp(this.w, this.W, 0.01);

    if(this.x-this.w/2<=0){
        this.xv = -this.xv;
    }
    if(this.x+this.w/2>=width){
        this.xv = -this.xv;
    }
    if(this.y-this.w/2>height||this.y+this.w/2<0){
        this.live = false;
    }
};
var bubbles = [];

for(var i = 0; i<15; i++){
    bubbles.push(new Bubble(random(50, 450), random(50, 450)));
}

function drawBubbles(){
    for(var j = bubbles.length-1; j>-1; j--){
        
        bubbles[j].run();
        
        if(bubbles[j].live===false){
            bubbles.splice(j, 1);
        }
    }
}

function bground(){
    setGradient(0, 0, width, height, color(255, 136, 0), color(255, 181, 97));
    
    for(var i = 0; i<500; i+=68){
        strokeWeight(10);
        stroke(255, 70+sin(frameCount*1)*40);
        line(-10, i, 510, i+7);
    }
    
    drawBubbles();
    
    for(var i = 0; i<500; i+=68){
        strokeWeight(10);
        stroke(255, 70-sin(frameCount*1)*40);
        line(-10, i-32, 510, i-25);
    }
    
    if(bubbles.length<15){
        bubbles.push(new Bubble(random(15, 485), random(15, 485)));
    }
    
}

var msg = [
    
//Python    
"Last active: 4 years ago\n\nProjects include:\n   Adventure in Dreamland\n    Uncharted Land\n    World of Kapros", 

//Larry Serflaten
"Currently Active\n\nProjects include:\n   Free Form TD\n    Cannon Wars\n    Maze Run\n\nMember of KA Challenge Council",

//Tegoon
"Last active: 2 years ago\n\nProjects include:\n   Zombie Arena 2\n    Aurora\n    Frontier Offensive",

//Iron
"Semi-Active\n\nProjects include:\n   Infinite 3D Runner\n    Hoppy Beaver Extreme\n    Planes 1\n\nFounder of Primavera",

//Legolas
"Last active: 1 year ago\n\nProjects include:\n   EON ATTACK (ft Tegoon)\n    Lakeside Cottage\n    Magical Midnight",

//Mushy
//Levi
"Barely Active\n\nProjects include:\n   Save the Universe\n    Jumpermen (1 & 2)\n    Dessert Defense",

//Levi
"Semi-Active\n\nProjects include:\n   Superhot KA\n    Soulfire TD\n    ssspiders",

//NitOwl
"Last Active: 2 years ago\n\nProjects include:\n   Willow Tree\n    Nature Creek\n    Fairy Meadow",

//Xenon
"Last Active: 5 months ago\n\nProjects include:\n   Kingdom Rush\n    Survivalist (1 & 2)\n    Ruin Runner",

//Arc
"Last Active: 2 years ago\n\nProjects include:\n   Unblock It (ft Xacer)\n    Color Jump\n    SPIKEZ\n    Home (ft NitOwl007)",

//Lite
"Last Active: 2 months ago\n\nProjects include:\n   Downtown\n    Mad Hatter\n    Naranja Estate\n\nMost 1000 Kelvins in KACP history\n60,000,000+ Energy Points",

//Emerald
"Last Active: 1 year ago\n\nProjects include:\n   Emoji Game\n    Adventures of the South Pole\n    Fly Bird\n    GRAVITY",

//Arrow
"Last Active: 2 years ago\n\nProjects include:\n   Stacky Block\n    Natasha\n    Skis\n    Joe.\n• Coc Champs Captain\n• 2nd Most under-rated coder in KACP",

//loyalty
"Active\n\nProjects include:\n   Interstellar\n    Inspire\n    Darkness\n    okay?\n• Guardian",

//chester
"Last Active: 10 months ago\n\nProjects include:\n   Monsters University\n    Legend of the Last Ninja\n    Fly Home\n    Obi Run Kenobi\n• Founder of Khantober - biggest and\nlongest-running event in KACP history",

//czs
"semi-active\n\nProjects include:\n   Avatar\n    Kingdom Invasion\n    Rocket Wars\n    Journey to the Underworld\n• Most under-rated coder in KACP history",

//xacer
"semi-active\n\nProjects include:\n   Green Homepage\n    Geometry Smash\n    Planet\n    4d Julia Fractal",

//liam
"semi-active\n\nProjects include:\n   Risk\n    Elf Ski\n    Pro Racerz\n    TANKS",

//arrowhead
"Last Active: 4 years ago\n\nProjects include:\n   Falling Ballz\n    CIV - I\n    John Doe\n    Flashbender 3D",

//dat
"Semi-active\n\nProjects include:\n   Bee Swarm\n    Plants v Zombies\n    \n    ",

//Gray Wolf
"Last Active: 6 months ago\n\nProjects include:\n   Baby Groot\n    Halloween\n    Baby Yoda\n    Flappy Bird\n    BB-8",

//JentGent
"Last Active: 1 year ago\n\nProjects include:\n   Redball Hook\n    SKI\n    To the Moon and Back\n    Jelly Shift\n    Golf!",

//Daniel T
"Last Active: 2 years ago\n\nProjects include:\n   2021 Porsche Taycan\n    Just Beginning\n    Reaching Higher\n    Infinite\n    Abduction\n    SPECTRAL",

//Corin
"Last Active: 3 months ago\n\nProjects include:\n   AVAWARS\n    Lego Star Wars\n    Infiltration\n    Night of the Ninja\n    Spell Bound\n• CoC Scoring Champion",

//Green Ghost
"Semi-active\n\nProjects include:\n   Kingdom Defense\n    Snake 2\n    Relativity\n    Chromatic Quadrilaterals 2\n    The Wanderer\n    Mystys",

"",
"",
"",
"",
"",
];

var links = ["https://www.khanacademy.org/profile/kaid_608263976290021020967717", "https://www.khanacademy.org/profile/larryserflaten", "https://www.khanacademy.org/profile/kaid_496323856316872262554856", "https://www.khanacademy.org/profile/ncochran2", "https://www.khanacademy.org/profile/indeluin", "https://www.khanacademy.org/profile/mushyavocado", "https://www.khanacademy.org/profile/levicoder", "https://www.khanacademy.org/profile/kaid_607413902639112014082643", "https://www.khanacademy.org/profile/kaid_1088685075013843225245914", "https://www.khanacademy.org/profile/kaid_1173743019606462635001282/projects", "https://www.khanacademy.org/profile/kaid_486291797225131982323911/projects", "https://www.khanacademy.org/profile/kaid_98250319499372249175870/projects", "https://www.khanacademy.org/profile/kaid_125546068146291180258877/projects", "https://www.khanacademy.org/profile/kaid_716488551714127278797372/projects", "https://www.khanacademy.org/profile/kaid_910220310264858588057640/projects", "https://www.khanacademy.org/profile/kaid_676584471536152741627316", "https://www.khanacademy.org/profile/kaid_936620259368561719366955/projects", "https://www.khanacademy.org/profile/kaid_160653079463992085090428/projects", "https://www.khanacademy.org/profile/kaid_1088841568924126317052037/projects","https://www.khanacademy.org/profile/kaid_585930138674289802884730/projects", "https://www.khanacademy.org/profile/kaid_639291037700385781852565/projects", "https://www.khanacademy.org/profile/kaid_1111444645373975142506044/projects", "https://www.khanacademy.org/profile/kaid_1088724296543359205380923/projects", "https://www.khanacademy.org/profile/kaid_900163032076602341489733/projects", "https://www.khanacademy.org/profile/kaid_145655330786057731504264/projects", "","","https://www.khanacademy.org/computer-programming/homepage/5745065487974400","","","","",];

function Text(txt, x, y, tS, c){
    //textFont(createFont("Trebuchet MS Bold"));

    fill(0, 100);
    textSize(tS);
    
    text(txt, x+tS/19, y+tS/32);
    
    fill(c);
    textSize(tS);
    text(txt, x, y);
}

function linkButton(x, y, w, h, other){
    noStroke();
    fill(0, 30);
    rect(x+3, y+3, w, h, 10, 0, 10, 0);
    
    fill(255, 100);
    rect(x, y, w, h, 10, 0, 10, 0);
    
    textSize(20);
    
    if(other===""){
        fill(0, 30);
        text("P   R   O   F   I   L   E", (x+w/2)+3, (y+h/2)+1);
        
        fill(255);
        text("P   R   O   F   I   L   E", x+w/2, y+h/2);
    }
    else{
        fill(0, 30);
        text("S  U  B  S  C  R  I  B  E", (x+w/2)+3, (y+h/2)+1);
        
        fill(255);
        text("S  U  B  S  C  R  I  B  E", x+w/2, y+h/2);
    }
    
    if(mouseX>x&&mouseX<x+w&&mouseY>y&&mouseY<y+h){
        fill(0, 30);
        rect(x, y, w, h, 10, 0, 10, 0);
        
        cursor("Pointer");
        
        if(clicked){
            println(links[scene]);
        }
    }
}

function pushText(){
    textAlign(CORNER, CORNER);
    Text(msg[scene].substring(0,num), 101, 255, 20, 255);
    num+=0.56;
    textAlign(CENTER, CENTER);
}

var hover = false;

function Rect(x, y, w, h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.o = 255;
    this.r = 0;
    this.oW = w+25;
    this.rot = random(-20, 20);
}
Rect.prototype.draw = function() {
    noFill();
    stroke(255, 255, 255, this.o);
    strokeWeight(2);
    
    rectMode(CENTER);
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.r);
    rect(0, 0, this.w, this.h, 10);
    popMatrix();
    
    rectMode(CORNER);
    
    this.w+=2;
    this.h+=2;
    this.o-=3;
    
    if(this.w>this.oW){
        this.r = lerp(this.r, this.rot, 0.02);
    }
};
var Rects = [];

function button(x, y, w, dir, s){
    noStroke();
    
    fill(0, 20);
    ellipse(x+4, y+4, w, w);
    
    fill(255, 100);
    ellipse(x, y, w, w);
    
    textSize(w/2);
    
    fill(0, 100);
    text(dir, x+2, y+2);
    
    fill(255);
    text(dir, x, y);
    
    if(dist(mouseX, mouseY, x, y)<w/2){
        fill(0, 50);
        ellipse(x, y, w, w);
        cursor("Pointer");
        
        hover = true;
        
        if(clicked){
            runTrans(s);
        }
    }
    else{
        hover = false;
    }
}


//thumbnail
//[
var title = (function(){
    
background(0, 0);
var msk = createGraphics(width, height, P2D);

msk.background(0);
msk.noStroke();
msk.fill(255, 255, 255);
msk.textSize(120);
msk.textAlign(CENTER, CENTER);
msk.textFont(msk.createFont("Tahoma Bold"));
msk.text("POWER", 250, 80);

msk.textSize(90);
msk.text("RANKINGS", 250, 153);
msk.textSize(30);
//msk.text("for The Code Wars 2022", 250, 135);

msk = msk.get();

var bkg = createGraphics(width, height, P2D);

    
    var c1 = color(255, 106, 0);// gradient top color
    var c2 = color(255, 0, 0);// gradient bottom color
    for (var i = 0; i < 600; i += 1) {
        bkg.strokeWeight(1);
        bkg.stroke(lerpColor(c1,c2, i / 600));
        bkg.line(i,0,i,500);
    }
    
    bkg.noStroke();
    bkg.fill(255, 251, 0);
    bkg.ellipse(185, 200, 200, 200);
    
    bkg.fill(0, 0, 0);
    bkg.ellipse(296, 153, 200, 200);
    
    bkg.fill(255, 119, 0);
    bkg.ellipse(360, 153, 150, 150);
    
    for(var i = 1; i<217; i+=5.8){
        bkg.fill(255, 255, 255, 8);
        bkg.noStroke();
        bkg.ellipse(259, 134, i, i);
        bkg.ellipse(129, 134, i, i);
        bkg.ellipse(392, 134, i, i);
    }
    var w = random(10, 132);
    
    bkg = bkg.get();
    bkg.mask(msk);
    
    image(bkg,0,0);

return get();

})();

function cloud(x, y, w, h, xOff, yOff, min, d){
    pushMatrix();
    translate(x, y);
    
    var x = 0;
    for(var i = 0; i < w; i++) {
        var y2 = 0;
        for(var j = 0; j<h; j++){
            //var h2 = -125+j*0.30;
            
            var c = map(noise(x, y2), 0, 1, min+j*d, 800);
            strokeWeight(1);
            stroke(173, 173, 173, c);
            point(i, j);
            
            y2-=yOff;
        }
        x+=xOff;
}
    popMatrix();
}

var mist = (function(){
    background(0, 0);
    
    
    cloud(0, 81, 500, (500*0.9), 0.005, 0.0036, -1749, 4);
    
   // filter(BLUR, 2.0);
    
    //background(0, 0);
    
    return get();
})();

var orb = (function(){

    for(var i = 0; i<400; i+=3){
        fill(255, 0, 0, 1);
        noStroke();
        ellipse(250, 250, i, i);
    }
    
    return get();

})();

var power = (function(){
    background(0, 0, 0);
    
    textAlign(CENTER, CENTER);
    
    fill(255);
    textSize(26);
    text("C A P T A I N   L O N G T R E A D E R ' S", 250, 145);
    
    image(orb, 0, 0);
    image(title, 0, 129);
    image(mist, 0, 0);
   
    return get();
})();

//]

draw = function() {
    pushMatrix();
        translate(random(-shake, shake), random(-shake, shake));
        shake = lerp(shake, 0, 0.06);
    
    bground();
    
    cursor();
    
    textAlign(CENTER, CENTER);
    textFont(createFont("Tahoma"));
    
    switch(scene){
        case 0:
            Text("25", 109, 100, 43, 255);
            Text("Python", 250, 100, 75, 255);
        break;    
        case 1:
            Text("24", 45, 100, 43, 255);
            Text("Larry Serflaten", 250, 100, 55, 255);
        break; 
        case 2:
            Text("23", 109, 100, 43, 255);
            Text("Tegoon", 250, 100, 75, 255);
            
        break;   
        case 3:
            Text("22", 41, 100, 43, 255);
            Text("Iron Programming", 275, 100, 52, 255);
        break;   
        case 4:
            Text("21", 45, 100, 43, 255);
            Text("Legolas Greenleaf", 275, 100, 52, 255);
        break;   
        case 5:
            Text("20", 43, 100, 43, 255);
            Text("Mushy Avocado", 280, 100, 60, 255);
            
        break;
        case 6:
            Text("19", 109, 100, 43, 255);
            Text("Levi F", 250, 100, 75, 255);
            
        break; 
        case 7:
            Text("18", 50, 100, 43, 255);
            Text("NitOwl007", 250, 100, 75, 255);
            
        break; 
        case 8:
            Text("17", 110, 100, 43, 255);
            Text("Xenon", 250, 100, 75, 255);
            
        break; 
        case 9:
            Text("16", 30, 100, 43, 255);
            Text("A Random Coder", 275, 100, 58, 255);
            
        break; 
        case 10:
            Text("15", 71, 100, 43, 255);
            Text("Light Runner", 275, 100, 58, 255);
            
        break; 
        case 11:
            Text("14", 58, 100, 43, 255);
            Text("Isaac Emerald", 275, 100, 58, 255);
            
        break; 
        case 12:
            Text("13", 85, 100, 43, 255);
            Text("Red Arrow", 254, 100, 58, 255);
            
        break; 
        case 13:
            Text("12", 83, 106, 43, 255);
            Text("Cavan P", 254, 100, 73, 255);
            
        break; 
        case 14:
            Text("11", 77, 106, 39, 255);
            Text("Chester Banks", 285, 100, 58, 255);
            
        break; 
        case 15:
            Text("10", 138, 106, 39, 255);
            Text("CZS", 249, 100, 83, 255);
            
        break; 
        case 16:
            Text("9", 116, 106, 39, 255);
            Text("xacer", 249, 100, 83, 255);
            
        break; 
        case 17:
            Text("8", 116, 106, 39, 255);
            Text("Liam K.", 249, 100, 68, 255);
            
        break; 
        case 18:
            Text("7", 89, 106, 31, 255);
            Text("Arrowhead Co.", 285, 100, 52, 255);
            
        break; 
        case 19:
            Text("6", 124, 106, 42, 255);
            Text("Dat", 246, 100, 63, 255);
            
        break; 
        case 20:
            Text("5", 95, 106, 36, 255);
            Text("Gray Wolf", 246, 100, 63, 255);
            
        break; 
        case 21:
            Text("4", 95, 106, 36, 255);
            Text("JentGent", 246, 100, 63, 255);
            
        break; 
        case 22:
            Text("3", 95, 106, 36, 255);
            Text("Daniel T", 246, 100, 63, 255);
            
        break; 
        case 23:
            Text("2", 95, 106, 36, 255);
            Text("Corin Fist", 246, 100, 63, 255);
            
        break; 
        case 24:
            Text("1", 63, 106, 36, 255);
            Text("Green Ghost", 253, 100, 63, 255);
            
        break; 
        
        case 26:
            fill(255);
            rect(150, 20, 200, 460, 10);
            
            textAlign(CORNER);
            Text("1.  ___________\n2.  _____________\n3.  ______________\n4.  _____________\n5.  _____________\n6.  _______________\n7.  _________\n8.  _______________\n9.  ________________\n10.  _________________\n11.  _________\n12.  ______________\n13.  ____________\n14.  _________\n15.  __________\n16.  _______\n17.  _______________\n18.  ____________\n19.  _______________\n20.  ________\n21.  ______\n22.  ______\n23.  ______________\n24.  _________\n25.  ______________", 160, 40, 13, color(255, 136, 0));
            
            textAlign(RIGHT);
            Text("Green Ghost\nCorin Fist\nDaniel T\nJentGent\nGray Wolf\nWillard\nArrowhead Co.\nLiam K.\nxacer\nCZS\nChester Banks\nCavan P\nRed Arrow\nIsaac Emerald\nLight Runner\nA Random Coder\nXenon\nNitOwl007\nLevi F\nMushy Avocado\nLegolas Greenleaf\nIron programming\nTegoon\nLarry Serflaten\nPython", 340, 40, 13, color(255, 136, 0));
            
            textAlign(CENTER, CENTER);
            
        break; 
        
        case 25:
            fill(255);
            rect(50, 50, 400, 100, 10);
            Text("Honorable Mentions", 250, 100, 43, color(255, 136, 0));
            
            Text("Willard\nKWC\nPrisha B.\nBenNimus\nLin Gh.\nLittleMoose", 250, 291, 30, 255);
        break; 
        
        case 27:
            
            if(frameCount%80===0){
                  Rects.push(new Rect(250, 100, 300, 50));
              }
              for(var i = Rects.length-1; i>0; i--){
                  Rects[i].draw();
                  if(Rects[i].o<0){
                      Rects.splice(i, 1);
                  }
              }
            
            fill(255);
            rect(10, 184, 480, 50, 10);
            
            linkButton(100, 85, 300, 33, "sub");
            
        break; 
        
    }
    
    pushText();
    
    txts[scene].run();
    txts[scene].run();
    if(scene>0){
        button(50, 380, 50, "<", scene-1);
    }
    if(scene<27){
        button(450, 380, 50, ">", scene+1);
    }
    
    if(scene<25){
        linkButton(80, 150, 300, 33, "");
    }
    
    if(Trans.run){
        trans();
    }
    
    popMatrix();
    
    scene = constrain(scene, 0, 28);
    
    clicked = false;
    
    
};
mouseClicked = function(){
    clicked = true;
};

keyPressed = function(){
    noLoop();
    imageMode(CORNER);
    image(power, 0, 0);
};

