/**************************
James Cote - 3/1/2022
 
Interactive Discord Server
(close enough to books, right?)

-Click Once to mute
-Click Twice to kick

Enjoy!
***************************/

//Holy commands
textAlign(CENTER,CENTER);
var backGround = color(47,49,54);
background(backGround);

var font = createFont("monospace");
textFont(font);

/***********
 Objects
************/

//object + array ;))
var profile = [
    {
        title: "VestGamer",
        talking: false,
        faceColor: [240,228,199],
        faceLength: 36,
        faceHeight: 50,
        hairColor: [165,107,21,255],
        eyeColor: [134,164,157],
        blinkingTimer: 0,
        blinkingTimerEnd: random(200,500),
        noseSize: 8,
        neckThickness: 10,
        backgroundC: [255,239,88],
        leftChat: false,
        muted: false
    },
    {
        title: "Kitten #1",
        talking: false,
        faceColor: [255,200,200],
        faceLength: 33,
        faceHeight: 41,
        hairColor: [0,0,0,255],
        eyeColor: [100,100,200],
        blinkingTimer: 0,
        blinkingTimerEnd: random(200,500),
        noseSize: 5,
        neckThickness: 10,
        backgroundC: [200,50,50],
        leftChat: false,
        muted: false
    },
    {
        title: "Kitten #2",
        talking: false,
        faceColor: [255,255,255],
        faceLength: 36,
        faceHeight: 45,
        hairColor: [100,200,100,255],
        eyeColor: [100,200,100],
        blinkingTimer: 0,
        blinkingTimerEnd: random(200,500),
        noseSize: 5,
        neckThickness: 10,
        backgroundC: [50,50,200],
        leftChat: false,
        muted: false
    },
    {
        title: "Kitten #3",
        talking: false,
        faceColor: [200,200,200],
        faceLength: 36,
        faceHeight: 41,
        hairColor: [0,0,0,255],
        eyeColor: [200,100,100],
        blinkingTimer: 0,
        blinkingTimerEnd: random(200,500),
        noseSize: 5,
        neckThickness: 10,
        backgroundC: [50,200,50],
        leftChat: false,
        muted: false
    },
    {
        title: "masao",
        talking: true,
        faceColor: [239,206,130],
        faceLength: 34,
        faceHeight: 44,
        hairColor: [40,20,20,255],
        eyeColor: [53,44,21],
        blinkingTimer: 0,
        blinkingTimerEnd: random(200,500),
        noseSize: 7,
        neckThickness: 10,
        backgroundC: [246,238,216],
        leftChat: false,
        muted: false
    },
    {
        title: "IAmSpeed",
        talking: false,
        faceColor: [107,82,24],
        faceLength: 37,
        faceHeight: 44,
        hairColor: [50,20,20,255],
        eyeColor: [50,41,18],
        blinkingTimer: 0,
        blinkingTimerEnd: random(200,500),
        noseSize: 3,
        neckThickness: 10,
        backgroundC: [200,200,200],
        leftChat: false,
        muted: false
    },
    {
        title: "justK3ii",
        talking: true,
        faceColor: [245,230,158],
        faceLength: 37,
        faceHeight: 41,
        hairColor: [0,0,0,255],
        eyeColor: [98,47,25],
        blinkingTimer: 0,
        blinkingTimerEnd: random(200,500),
        noseSize: 3,
        neckThickness: 10,
        backgroundC: [247,192,168],
        leftChat: false,
        muted: false
    },
    {
        title: "LunarEmerald",
        talking: false,
        faceColor: [247,230,180],
        faceLength: 37,
        faceHeight: 48,
        hairColor: [130,98,67,255],
        eyeColor: [138,99,41],
        blinkingTimer: 0,
        blinkingTimerEnd: random(200,500),
        noseSize: 4,
        neckThickness: 10,
        backgroundC: [0,0,0],
        leftChat: false,
        muted: false
    },
    {
        title: "SlikeSpitfire",
        talking: false,
        faceColor: [180,157,95],
        faceLength: 37,
        faceHeight: 48,
        hairColor: [0,0,0,255],
        eyeColor: [0,0,0],
        blinkingTimer: 0,
        blinkingTimerEnd: random(200,500),
        noseSize: 5,
        neckThickness: 10,
        backgroundC: [200,100,100],
        leftChat: false,
        muted: false
    },
    {
        title: "Sheen",
        talking: false,
        faceColor: [210,187,145],
        faceLength: 37,
        faceHeight: 48,
        hairColor: [110,88,57,255],
        eyeColor: [55,105,55],
        blinkingTimer: 0,
        blinkingTimerEnd: random(200,500),
        noseSize: 5,
        neckThickness: 10,
        backgroundC: [230,180,54],
        leftChat: false,
        muted: false
    },
    {
        title: "Shii",
        talking: true,
        faceColor: [240,217,175],
        faceLength: 37,
        faceHeight: 52,
        hairColor: [145,84,45,255],
        eyeColor: [120,80,80],
        blinkingTimer: 0,
        blinkingTimerEnd: random(200,500),
        noseSize: 7,
        neckThickness: 10,
        backgroundC: [100,200,150],
        leftChat: false,
        muted: false
    },
    {
        title: "Discord Mod",
        talking: true,
        faceColor: [250,237,225],
        faceLength: 50,
        faceHeight: 40,
        hairColor: [105,44,25,255],
        eyeColor: [100,180,80],
        blinkingTimer: 0,
        blinkingTimerEnd: random(200,500),
        noseSize: 2,
        neckThickness: 18,
        backgroundC: [100,100,100],
        leftChat: false,
        muted: false
    }
];
/********
Functions
*********/

//cat Ears
var drawEars = function(numPro,x,row) {
    var earX = x % 400;
    var earY = 120*row - 70;
    
    strokeWeight(0.0001);
    fill(profile[numPro].faceColor[0]-20,profile[numPro].faceColor[1]-20,profile[numPro].faceColor[2]-20);
    triangle(earX-25,earY-5, earX, earY+4, earX-8, earY+20);
    triangle(earX+25,earY-5, earX, earY+4, earX+8, earY+20);
};

//cat whiskers
var drawWhiskers = function(numPro,x,row) {
    var earX = x % 400;
    var earY = 120*row - 49;
    
    noFill();
    stroke(120, 120, 120);
    strokeWeight(0.5);
    arc(earX, earY, 20, 10, 110, 160);
    arc(earX-13, earY+5, 20, 10, 20, 70);
    arc(earX+15, earY+5, 20, 10, 110, 160);
    arc(earX+2, earY, 20, 10, 20, 70);
};


//hair back function
var drawHairBack = function(numPro,x,row) {
    //Discord Mod
    if (profile[numPro].title === "Discord Mod"){
        strokeWeight(0.001);
        fill(profile[numPro].hairColor[0]-20,profile[numPro].hairColor[1]-20,profile[numPro].hairColor[2]-20);
        ellipse(x % 400, 120*row - 45, 45, 45);
    }
    
    //VestGamer
    if (profile[numPro].title === "VestGamer"){
        strokeWeight(0.001);
        fill(profile[numPro].hairColor[0]-20,profile[numPro].hairColor[1]-20,profile[numPro].hairColor[2]-20);
        ellipse(x % 400, 120*row - 55, 45, 45);
    }
    
    //IamSpeed
    if (profile[numPro].title === "IAmSpeed") {
        stroke(profile[numPro].hairColor[0]-20,profile[numPro].hairColor[1]-20,profile[numPro].hairColor[2]-20);
        noFill();
        strokeWeight(3);
        var hairX = x % 400;
        var hairY = 120*row-62;
        arc(hairX, hairY+8, 40, 10, 180, 360);
        arc(hairX, hairY+4, 50, 10, 180, 360);
    }
    
    //masao
    if (profile[numPro].title === "masao") {
        fill(profile[numPro].hairColor[0], profile[numPro].hairColor[1], profile[numPro].hairColor[2]);
        strokeWeight(0.0001);
        var hairX = x % 400;
        var hairY = 120*row - 57;
        
        ellipse(hairX, hairY, 40, 40);
        quad(hairX+6,hairY-18,hairX-6,hairY-18,hairX+18,hairY+18,hairX-18,hairY+18);
        
        noFill();
        stroke(profile[numPro].hairColor[0], profile[numPro].hairColor[1], profile[numPro].hairColor[2]);
        strokeWeight(1.5);
        
        //little strands
            for (var hairTexture = 0; hairTexture < 7; hairTexture ++){
                arc(hairX, hairY+(5)-(hairTexture*3), 44-(hairTexture)*2, 5, 180, 360);
            
            
        }
    }
    
    //SlikeSpitFire
    if (profile[numPro].title === "SlikeSpitfire"){
        stroke(profile[numPro].hairColor[0]-20, profile[numPro].hairColor[1]-20, profile[numPro].hairColor[2]-20);
        strokeWeight(7);
        var hairX = x % 400;
        var hairY = 120*row - 57;
        
        noFill();
        arc(hairX-20,hairY+20,20,20,0,50);
        arc(hairX+20,hairY+20,20,20,484,500);
    }
    
    //lunarEmerald
    if (profile[numPro].title === "LunarEmerald") {
        fill(profile[numPro].hairColor[0], profile[numPro].hairColor[1], profile[numPro].hairColor[2]);
        strokeWeight(0.0001);
        var hairX = x % 400;
        var hairY = 120*row - 57;
        
        ellipse(hairX, hairY, 40, 43);
    }
    
    //Sheen
    if (profile[numPro].title === "Sheen") {
        fill(profile[numPro].hairColor[0], profile[numPro].hairColor[1], profile[numPro].hairColor[2]);
        strokeWeight(0.0001);
        var hairX = x % 400;
        var hairY = 120*row - 57;
        
        ellipse(hairX, hairY, 40, 43);
    }
    
    //Shii
    if (profile[numPro].title === "Shii"){
        fill(profile[numPro].hairColor[0], profile[numPro].hairColor[1], profile[numPro].hairColor[2]);
        strokeWeight(0.0001);
        var hairX = x % 400;
        var hairY = 120*row - 57;
        
        ellipse(hairX,hairY+5,45,50);
        
        stroke(profile[numPro].hairColor[0], profile[numPro].hairColor[1], profile[numPro].hairColor[2]);
        noFill();
        strokeWeight(5);
        arc(hairX-20,hairY+20,20,20,0,80);
        arc(hairX+20,hairY+20,20,20,454,500);
        arc(hairX-15,hairY+26,20,20,0,80);
        arc(hairX+15,hairY+26,20,20,454,500);
    }
    
    //justK3ii
    if (profile[numPro].title === "justK3ii"){
        fill(profile[numPro].hairColor[0], profile[numPro].hairColor[1], profile[numPro].hairColor[2]);
        strokeWeight(0.0001);
        var hairX = x % 400;
        var hairY = 120*row - 57;
        
        //backHair Shape
        ellipse(hairX, hairY+7, 45, 50);
        rect(hairX-22.5, hairY+6, 45, 24);
        
        stroke(profile[numPro].hairColor[0]+20, profile[numPro].hairColor[1]+20, profile[numPro].hairColor[2]+20);
        strokeWeight(3);
        noFill();
        
        //strands
        fill(138, 56, 26);
        stroke(135, 45, 12);
        for (var i = 0; i < 10; i++){
            var randomLength = random(5,7);
            if (i === 4){arc(hairX,hairY+7,(5*i)-3,20,180,270);}
            else {arc(hairX,hairY+27+randomLength,(5*i)-3,randomLength*3,180,360);}
        }
        
        fill(profile[numPro].hairColor[0]+20, profile[numPro].hairColor[1]+20, profile[numPro].hairColor[2]+20);
        stroke(profile[numPro].hairColor[0]+20, profile[numPro].hairColor[1]+20, profile[numPro].hairColor[2]+20);
        for (var i = 0; i < 10; i++){
            var randomLength = random(5,7);
            if (i === 4){arc(hairX,hairY-7,(5*i)-3,20,180,270);}
            else {arc(hairX,hairY+22+randomLength,(5*i)-3,randomLength*3,180,360);}
        }
        
    }
    
    //Kittens Ears
    if (profile[numPro].title === "Kitten #1") {drawEars(numPro,x,row);}
    if (profile[numPro].title === "Kitten #2") {drawEars(numPro,x,row);}
    if (profile[numPro].title === "Kitten #3") {drawEars(numPro,x,row);}
    
    
};

//draw Hair Front
var drawHairFront = function(numPro,x,row) {
    
    /* hair front */
    //Discord Mod Front
    fill(profile[numPro].hairColor[0],profile[numPro].hairColor[1],profile[numPro].hairColor[2]);
    if (profile[numPro].title === "Discord Mod"){
        stroke(profile[numPro].hairColor[0],profile[numPro].hairColor[1],profile[numPro].hairColor[2]);
        noFill();
        strokeWeight(2);
        
        //beard
        for (var i = 0; i < 5; i++){
            for (var r = 0; r < 5; r++){
                arc(x % 400 - 10 + (i*5), 120*row-40 + (r*5),4-r,4,0,360);
            }
        }
        
        //fedora
        fill(33, 33, 33);
        strokeWeight(0.0001);
        quad(x%400-15, 120*row-60, x%400+15, 120*row-60, x%400+7, 120*row-80, x%400-7, 120*row-80);
    }
    
    //VestGamer Front
    if (profile[numPro].title === "VestGamer") {
        quad(x % 400-14, 120*row-90,x % 400-10, 120*row-69, x % 400+20, 120*row-65,x % 400+8, 120*row-80);
        quad(x % 400+14, 120*row-90,x % 400+10, 120*row-69, x % 400-20, 120*row-65,x % 400-8, 120*row-80);
        quad(x % 400+22, 120*row-80,x % 400+18, 120*row-69, x % 400-12, 120*row-65,x % 400, 120*row-80);
        quad(x % 400+6, 120*row-80,x % 400+2, 120*row-69, x % 400-28, 120*row-65,x % 400-16, 120*row-80);
        
        noFill();
        stroke(profile[numPro].hairColor[0],profile[numPro].hairColor[1],profile[numPro].hairColor[2]);
        strokeWeight(2);
        arc(x % 400+4, 120*row - 70, 17, 20, 80, 180);
    }
    
    //IamSpeed Front
    if (profile[numPro].title === "IAmSpeed") {
        stroke(profile[numPro].hairColor[0],profile[numPro].hairColor[1],profile[numPro].hairColor[2]);
        noFill();
        strokeWeight(3);
        var hairX = x % 400;
        var hairY = 120*row-72;
        arc(hairX, hairY, 10, 20, 0, 180);
        arc(hairX-5, hairY, 10, 20, 20, 200);
        arc(hairX+5, hairY, 10, 20, -20, 160);
        arc(hairX, hairY+10, 30, 10, 180, 360);
        arc(hairX, hairY, 30, 10, 0, 180);
        arc(hairX, hairY+8, 40, 10, 180, 360);
        
        //hat
        fill(11, 91, 153);
        strokeWeight(0.0001);
        
        arc(hairX, hairY+6, 25, 25, 180, 360);
        fill(252, 252, 252);
        ellipse(hairX, hairY+5, 10, 10);
        fill(11, 91, 153);
        arc(hairX, hairY+6, 25, 10, 0, 180);
    }
    
    //masao Front
    if (profile[numPro].title === "masao") {
        fill(profile[numPro].hairColor[0]+20, profile[numPro].hairColor[1]+20, profile[numPro].hairColor[2]+20);
        strokeWeight(0.0001);
        var hairX = x % 400;
        var hairY = 120*row - 72;
        
        ellipse(hairX-3, hairY+3, 20, 10);
        ellipse(hairX+3, hairY, 20, 12);
    }
    
    //Sheen Front
    if (profile[numPro].title === "Sheen") {
        fill(profile[numPro].hairColor[0]+20, profile[numPro].hairColor[1]+20, profile[numPro].hairColor[2]+20);
        strokeWeight(0.0001);
        var hairX = x % 400;
        var hairY = 120*row - 67;
        
        ellipse(hairX-3, hairY, 20, 15);
        ellipse(hairX+3, hairY, 20, 16);
        
        stroke(profile[numPro].hairColor[0]+20, profile[numPro].hairColor[1]+20, profile[numPro].hairColor[2]+20);
        noFill();
        strokeWeight(3);
        arc(hairX-10, hairY+4, 10, 10, 0, 360);
        arc(hairX+12, hairY+1, 10, 10, 0, 360);
    }
    
    //justK3ii Front
    if (profile[numPro].title === "justK3ii") {
        stroke(profile[numPro].hairColor[0]+20, profile[numPro].hairColor[1]+20, profile[numPro].hairColor[2]+20);
        strokeWeight(1);
        var hairX = x % 400;
        var hairY = 120*row - 67;
        noFill();
        
        for (var i = 0; i < 8; i++){
            var randomLength = random(5,7);
            if (i === 4){arc(hairX,hairY+7,(5*i)-3,20,180,270);}
            else {arc(hairX,hairY+randomLength,(5*i)-3,randomLength*3,180,360);}
        }
    }
    
    //LunarEmerald Front
    if (profile[numPro].title === "LunarEmerald") {
        fill(profile[numPro].hairColor[0]+20, profile[numPro].hairColor[1]+20, profile[numPro].hairColor[2]+20);
        strokeWeight(0.0001);
        var hairX = (x % 400)-3;
        var hairY = 120*row - 67;
        
        ellipse(hairX-3, hairY, 20, 15);
        ellipse(hairX+3, hairY, 20, 16);
        
        stroke(profile[numPro].hairColor[0]+20, profile[numPro].hairColor[1]+20, profile[numPro].hairColor[2]+20);
        noFill();
        strokeWeight(3);
        arc(hairX-10, hairY+4, 10, 10, 0, 360);
        arc(hairX-6, hairY+6, 10, 10, 0, 360);
    }
    
    //SlikeSpitFire Front
    if (profile[numPro].title === "SlikeSpitfire"){
        stroke(profile[numPro].hairColor[0]+20, profile[numPro].hairColor[1]+20, profile[numPro].hairColor[2]+20);
        strokeWeight(3);
        var hairX = x % 400;
        var hairY = 120*row - 67;
        
        noFill();
        strokeWeight(4.5);
        arc(hairX, hairY+12, 36, 40, 140, 400);
        arc(hairX, hairY+14, 40, 40, 180, 360);
        arc(hairX, hairY+10, 40, 40, 180, 360);
        strokeWeight(3);
        arc(hairX+22,hairY+15,10,20,90,230);
        arc(hairX-22,hairY+15,10,20,300,450);
        arc(hairX+22,hairY+12,10,20,90,230);
        arc(hairX-22,hairY+12,10,20,300,450);
        arc(hairX+19,hairY+18,10,20,270,360);
        arc(hairX-6,hairY-2,10,10,90,280);
    }
    
    //Shii Front
    if (profile[numPro].title === "Shii"){
        var hairX = x % 400;
        var hairY = 120*row - 67;
        image(getImage("cute/Star"),hairX-25,hairY-30,50,50);
    }
    
    
    //Kittens Front
    
    if (profile[numPro].title === "Kitten #1") {drawWhiskers(numPro,x,row);}
    if (profile[numPro].title === "Kitten #2") {drawWhiskers(numPro,x,row);}
    if (profile[numPro].title === "Kitten #3") {drawWhiskers(numPro,x,row);}
};

var drawFace = function(numPro,x,row) {
    
    //face
    strokeWeight(0.0001);
    fill(profile[numPro].faceColor[0]-10, profile[numPro].faceColor[1]-20, profile[numPro].faceColor[2]-20);
    rect(x%400-(profile[numPro].neckThickness/2),120*row-40,profile[numPro].neckThickness,26);
    fill(profile[numPro].faceColor[0], profile[numPro].faceColor[1], profile[numPro].faceColor[2]);
    ellipse(x % 400, 120*row - 50, profile[numPro].faceLength, profile[numPro].faceHeight);
    fill(255, 255, 255);
};

var drawBackDrop = function(numPro,x,row) {
    stroke(0, 0, 0);
    textSize(15);
    
    //backdrop
    fill(profile[numPro].backgroundC[0],profile[numPro].backgroundC[1],profile[numPro].backgroundC[2]);
    strokeWeight(0.001);
    ellipse(x % 400,120*row - 50,76,76);
};

var drawNose = function(numPro,x,row) {
    stroke(0, 0, 0);
    textSize(15);
    
    //nose
    fill(255, 0, 0);
    strokeWeight(0.0001);
    var noseX = x % 400;
    var noseY = 120*row-48;
    fill(profile[numPro].faceColor[0],profile[numPro].faceColor[1]-30,profile[numPro].faceColor[2]-30);
    triangle(noseX-(profile[numPro].noseSize/2.5),noseY,noseX+(profile[numPro].noseSize*2),noseY,noseX,noseY+10);  
};

var drawName = function (numPro,x,row) {
    textSize(15);
    
    //background
    fill(backGround);
    strokeWeight(0.0001);
    rect(x % 400 - 55, 120*row - 5, 110, 50);
    
    //name
    stroke(255, 255, 255);
    strokeWeight(0.0001);
    fill(255, 255, 255);
    textSize(11);
    if (profile[numPro].muted === false) {text(profile[numPro].title,x % 400, 120*row + 5);}
    else {text(profile[numPro].title + " 🔇",x % 400, 120*row + 5);}
};

/**********
Initial Draw
***********/

for (var numPro = 0; numPro < profile.length; numPro ++) {
    
    stroke(0, 0, 0);
    textSize(15);
    var x = ((numPro+1)*100)-50;
    //row changer
    var row = 1;
    if (x > 400){
        row ++;
    }
    if (x > 800){
        row ++;    
    }
    //profile maker
    drawName(numPro,x,row);
    
    drawBackDrop(numPro,x,row);
    
    noStroke();
    
    drawHairBack(numPro,x,row);
    
    drawFace(numPro,x,row);
    
    //eyes
    ellipse((x % 400)+8, 120*row - 55, 15, 15);
    ellipse((x % 400)-8, 120*row - 55, 15, 15);
    fill(profile[numPro].eyeColor[0],profile[numPro].eyeColor[1],profile[numPro].eyeColor[2]);
    ellipse((x % 400)+8, 120*row - 55, 9, 9);
    ellipse((x % 400)-8, 120*row - 55, 9, 9);
    fill(0, 0, 0);
    ellipse((x % 400)+8, 120*row - 55, 4, 4);
    ellipse((x % 400)-8, 120*row - 55, 4, 4);
    
    
    drawHairFront(numPro,x,row);
    
    drawNose(numPro,x,row);
    
    //talking
    if (profile[numPro].talking === true){
                //greenCircle
                stroke(32, 191, 23);
                strokeWeight(4);
                noFill();
                ellipse(x % 400, 120*row - 50,80,80);
            } else {
                stroke(backGround);
                strokeWeight(4);
                noFill();
                ellipse(x % 400, 120*row - 50,80,80);
                strokeWeight(3);
                stroke(profile[numPro].backgroundC[0],profile[numPro].backgroundC[1],profile[numPro].backgroundC[2]);
                ellipse(x % 400, 120*row - 50,75,75);
            }
}

/************************
Animation + interaction
*************************/

var mouseClickTimer = 8;
var mouseClickIndex = 0;

draw = function() {
    background(backGround);
    var profileLeft = 0;
    for (var numPro = 0; numPro < profile.length; numPro ++) {
        var x = ((numPro+1)*100)-50-(100*profileLeft);
        //row changer
        var row = 1;
        if (x > 400){
            row ++;
        }
        if (x > 800){
            row ++;    
        }
        
        strokeWeight(0.001);
        drawBackDrop(numPro,x,row);
        drawHairBack(numPro,x,row);
        drawFace(numPro,x,row);
        drawNose(numPro,x,row);
        drawName(numPro,x,row);
        
        //blinks
        if (profile[numPro].blinkingTimer >= profile[numPro].blinkingTimerEnd){
            profile[numPro].blinkingTimer = -10;
            profile[numPro].blinkingTimerEnd = random(30,1000);
        }
        
        if (profile[numPro].blinkingTimer < 0){
            //blink
            strokeWeight(0.0001);
            fill(profile[numPro].faceColor[0]-10,profile[numPro].faceColor[1]-20,profile[numPro].faceColor[2]-20);
            ellipse((x % 400)+8, 120*row - 55, 16, 16);
            ellipse((x % 400)-8, 120*row - 55, 16, 16);
            //drawHairFront(numPro);
        } else if (profile[numPro].blinkingTimer > 0){
            //eyes
            strokeWeight(0.0001);
            fill(255, 255, 255);
            ellipse((x % 400)+8, 120*row - 55, 15, 15);
            ellipse((x % 400)-8, 120*row - 55, 15, 15);
            fill(profile[numPro].eyeColor[0],profile[numPro].eyeColor[1],profile[numPro].eyeColor[2]);
            ellipse((x % 400)+8, 120*row - 55, 9, 9);
            ellipse((x % 400)-8, 120*row - 55, 9, 9);
            fill(0, 0, 0);
            ellipse((x % 400)+8, 120*row - 55, 4, 4);
            ellipse((x % 400)-8, 120*row - 55, 4, 4);
            
            //drawHairFront(numPro);
        }
        profile[numPro].blinkingTimer ++;
        
        //talking
        var profileChangeTalking = 0;
        if (profile[numPro].talking === true) {profileChangeTalking = floor(random(0,100));}
        else {profileChangeTalking = floor(random(0,250));}
        
        if (profileChangeTalking === 1) {
            if (profile[numPro].talking === true) {profile[numPro].talking = false;}
            else {profile[numPro].talking = true;}
        }
            
            //draw talking or not
            if (profile[numPro].talking === true && profile[numPro].muted === false){
                //greenCircle
                stroke(32, 191, 23);
                strokeWeight(4);
                noFill();
                ellipse(x % 400, 120*row - 50,80,80);
            } else {
                stroke(backGround);
                strokeWeight(5);
                noFill();
                ellipse(x % 400, 120*row - 50,80,80);
                strokeWeight(3);
                stroke(profile[numPro].backgroundC[0],profile[numPro].backgroundC[1],profile[numPro].backgroundC[2]);
                ellipse(x % 400, 120*row - 50,75,75);
            }
        
        strokeWeight(0.001);
        drawHairFront(numPro,x,row);
        
        //darken profile on mute
        if (profile[numPro].muted === true) {
            strokeWeight(0.0001);
            fill(0,0,0,30);
            ellipse(x % 400,120*row - 50,76,76);
        }
        
        //leftChat
        if (profile[numPro].leftChat === true) {
            fill(backGround);
            strokeWeight(0.0001);
            rect((x%400)-44, (120*row - 50)-44, 88, 110);
            rect(x % 400 - 55, 120*row - 5, 110, 50);
            profileLeft += 1;
        }
    }
    mouseClickTimer += 1;
    
    
    if (profileLeft === profile.length) {
        for (var numPro = 0; numPro < profile.length; numPro ++){
            profile[numPro].leftChat = false;
            profile[numPro].muted = false;
            profile[numPro].talking = false;
        }
    }
};

var previousProfileLeft = 0;
var profileLeftMouse = 0;
var profileLeftMouseChange = false;

mouseClicked = function () {
        profileLeftMouse = 0;
        for (numPro = 0; numPro < profile.length; numPro++) {
            var x = ((numPro+1)*100)-50-(100*profileLeftMouse);
            //row changer
            var row = 1;
            if (x > 400){
                row ++;
            }
            if (x > 800){
                row ++;    
            }
            var y = 120*row - 50;
            var profileX = x % 400;
            
            if (sqrt((sq(mouseX - profileX)) + (sq(mouseY - y))) < 40 && profile[numPro].leftChat === false) {
                if (previousProfileLeft < profileLeftMouse) {
                profileLeftMouseChange = true;
            } else {
                if (profile[numPro].muted === false) {profile[numPro].muted = true;}
                else {profile[numPro].muted = false;}
                
                //removes green circle
                if (profile[numPro].leftChat === false) {
                    stroke(backGround);
                    strokeWeight(5);
                    noFill();
                    ellipse(x % 400, 120*row - 50,80,80);
                    strokeWeight(3);
                    stroke(profile[numPro].backgroundC[0],profile[numPro].backgroundC[1],profile[numPro].backgroundC[2]);
                    ellipse(x % 400, 120*row - 50,75,75);
                }
                    
                //double tap = leave call
                if (mouseClickTimer < 20 && mouseClickIndex === numPro) {profile[numPro].leftChat = true;}
                
                //store what was clicked
                mouseClickIndex = numPro;
                }
            }
            
            if (profile[numPro].leftChat === true) {
                    profileLeftMouse += 1;
                }
        }
        
        mouseClickTimer = 0;
        
        if (profileLeftMouseChange === true){
            profileLeftMouseChange = false;
            previousProfileLeft = profileLeftMouse;
        }
};

