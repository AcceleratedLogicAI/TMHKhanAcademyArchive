






/*
        jobs to do
        
    teach to TMH
    
    make resets for new game
    
    
    // to do later
    
    create inventory scene???
    balance the whole game perfectly
    
    
    // working on
    teach to TMH
    
    Hey there TMH! Finally got it mostly working today.
    People will comment to you their scores at the end and you can go to the high score function on line 723. Inside the function you will find an array called this.allScores. You will also find a simple demonstration for how to add a name to the scores. addName("Name", score, gamelength); When people give you their comment you can copy and paste it anywhere after line 766 where the example is. This will have the program automatically add the name and score to the list, sort the list, trim the list, and then it will give you a printout. All you have to do is take the new print out and copy over the old print out and it will keep track of all the scores. Let me know if you have any questions. We can release this finally tomorrow when you are ready.
    
    
*/


var candyNames = ["Candy Corn", "Candied Apples", "Twizzlers", "Starburst", "Skittles", "M&M’s", "Hershey’s", "Snickers", "KitKat"];
{
var printOutFinished = false;
var scene = [0, 0];
var ratioOfEvents = 0.5;
var rst = function() {
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    strokeWeight(1);
    noStroke();
    textSize(12);
}; rst();
var fr = function(number1, number2) {
    if (Array.isArray(number1)) {return number1[floor(random(number1.length))];
    } else if (!number2) {number2 = number1; number1 = 0;}
    return floor(random(number1, number2));
};
var mW = function(x0, y0, x1, y1) {
    return mouseX > x0 && mouseX < x1 && mouseY > y0 && mouseY < y1;
};
var superR = function(x, y, w, h, r) {
    pushMatrix();
    translate(x, y);
    rotate(r);
    rect(0, 0, w, h);
    popMatrix();
};
var keys = [];
var battleReset = [0, 5];
var resetUpgrades = false;
} // assorted goodies
{
var chosenFont = createFont("cursive");
textFont(chosenFont);

var titleGraves = [];

var drawingGrid = function(x, y, cr, wh) {
    pushMatrix();
    noFill();
    stroke(255, 0, 0);
    for (var i = 0; i < cr; i++) {
        for (var j = 0; j < cr; j++) {
            var halfwayi = wh/2 + i * wh - cr/2 * wh;
            var halfwayj = wh/2 + j * wh - cr/2 * wh;
            rect(halfwayi, halfwayj, wh, wh);
        }
    }
    rst();
    popMatrix();
};
{
var tree = function(x, y) {
    pushMatrix();
    translate(x, y);
    scale(0.6);
    noStroke();

    fill(69, 27, 5);
    rect(0, 43, 23, 149);

    fill(17, 33, 7);
    ellipse(0,-39,90,90);
    ellipse(-23,-19,90,90);
    ellipse(16,0,90,90);
    ellipse(0,-83,90,90);
    ellipse(30,-59,90,90);
    ellipse(39,-20,90,90);
    ellipse(-38,-60,90,90);
    ellipse(-33,-44,90,90);
    ellipse(0,0,90,90);
    popMatrix();
};
var grass = function(x, y, s, c1) {
    pushMatrix();
    translate(x, y);
    scale(s);
    fill(c1);
    beginShape();
    vertex(210, 299);
    vertex(190, 299);
    vertex(185, 264);
    vertex(166, 260);
    vertex(147, 244);
    vertex(129, 235);
    vertex(153, 232);
    vertex(178, 245);
    vertex(141, 204);
    vertex(118, 193);
    vertex(141, 187);
    vertex(169, 212);
    vertex(183, 225);
    vertex(156, 138);
    vertex(184, 188);
    vertex(190, 101);
    vertex(203, 188);
    vertex(238, 134);
    vertex(221, 184);
    vertex(212, 214);
    vertex(252, 182);
    vertex(277, 183);
    vertex(258, 196);
    vertex(229, 218);
    vertex(212, 247);
    vertex(236, 229);
    vertex(267, 231);
    vertex(251, 240);
    vertex(229, 251);
    vertex(208, 264);
    endShape(CLOSE);
    popMatrix();
};
var grave = function(x, y, s, r){
pushMatrix();
translate(x, y);
scale(s);
rotate(r);
strokeWeight(1);
// Body
noStroke();
fill(13 + y * 0.2);
ellipse(0, 0, 50, 50);
rect(0, 20, 50, 50);

// R
stroke(0, 0, 0);
noFill();
line(-20, 0, -20, 20);
arc(-20, 5, 10, 10, -90, 90);
line(-20, 10, -15, 20);
// I
line(-10, 0, 0, 0);
line(-5, 20, -5, 0);
line(-10, 20, 0, 20);
// P
arc(10, 5, 10, 10, -90, 90);
line(10, 0, 10, 20);
// Crack
line(20, 28, 0, 33);
line(20, 38, 0, 33);
line(20, 37, 0, 46);
// Zombie "STUFF"
noStroke();
fill(55, 255, 0, 60);
ellipse(3, 41, 20, 10);
ellipse(12, 25, 20, 10);
popMatrix();};
var titleSize = [0, 0.05];
var drawTitle = function(x, y, s){
// 20 gap 50 height, 30 width
noFill();
pushMatrix();
translate(10, 10);
scale(0.7);
strokeWeight(5);
stroke(255, 255, 255);
// T
line(0, 0, 50, 0);
line(25, 0, 25, 50);
// H
line(70, 0, 70, 50);
line(65, 25, 105, 25);
line(100, 0, 100, 50);
// E
line(120, 0, 120, 50);
line(115, 0, 150, 0);
line(115, 25, 150, 25);
line(115, 50, 150, 50);
// C
arc(205, 25, 50, 50, -270, -90);
// H
line(220, 0, 220, 50);
line(215, 25, 255, 25);
line(250, 0, 250, 50);
// O
ellipse(285, 25, 30, 50);
// C
arc(335, 25, 50, 50, -270, -90);
// O
ellipse(360, 25, 30, 50);
// L
line(390, 0, 390, 50);
line(390, 50, 410, 50);
// A
line(445, 0, 430, 50);
line(445, 0, 460, 50);
line(430, 30, 460, 30);
// T
line(480, 0, 530, 0);
line(505, 0, 505, 50);
// I
line(565, 0, 565, 50);
line(550, 0, 580, 0);
line(550, 50, 580, 50);
// E
line(600, 0, 600, 50);
line(595, 0, 630, 0);
line(595, 25, 630, 25);
line(595, 50, 630, 50);
// R
line(650, 0, 650, 50);
arc(650, 15, 50, 30, -90, 90);
line(650, 30, 670, 50);
// S
arc(700, 10, 20, 25, -273, -40);
arc(700, 35, 20, 25, -90, 150);
// O
ellipse(760, 25, 30, 30);
// F
line(800, 15, 800, 40);
line(820, 15, 800, 15);
line(815, 25, 800, 25);
popMatrix();
pushMatrix();
translate(30, 0);
scale(0.7);
noStroke();
fill(255, 157, 0);
// H
rect(10, 150, 10, 100, 10);
rect(30, 150, 50, 10, 10);
rect(55, 150, 10, 100, 10);
// A
noFill();
stroke(255, 157, 0);
strokeWeight(10);
line(115, 105, 90, 195);
line(115, 105, 150, 195);
line(105, 160, 134, 160);
// L
line(180, 195, 180, 105);
line(180, 195, 225, 195);
// L
line(250, 195, 250, 105);
line(250, 195, 295, 195);
// O
ellipse(350, 150, 50, 95);
// W
line(425, 195, 400, 105);
line(425, 195, 450, 105);
line(475, 195, 450, 105);
line(475, 195, 500, 105);
// E
line(530, 105, 530, 195);
line(530, 105, 580, 105);
line(530, 145, 580, 145);
line(530, 195, 580, 195);
// E
line(610, 105, 610, 195);
line(610, 105, 660, 105);
line(610, 145, 660, 145);
line(610, 195, 660, 195);
// N
line(690, 105, 690, 195);
line(690, 105, 730, 195);
line(730, 105, 730, 195);
popMatrix();
rst();
popMatrix();};
var drawMoon = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);

for (var i = 0; i < 8; i++) {
    fill(184, 184, 184, 10);
    ellipse(0, 0, 100 + i * 20, 100 + i * 20);
}



for (var i = 0; i < 6; i++) {
    fill(214 - i * 6);
ellipse(0, 0, 50 - i * 5, 50 - i * 5);
}


popMatrix();
};
var gateLatch = [0, 2, false];
var drawFenceTop = function(x, y) {
    pushMatrix();
    translate(x, y + -240);
    scale(0.3);
    
    rect(0, -12, 0, 40, -35);
    rect(0, -12, 60, 50);
    popMatrix();
};
var openAmount = 0;
var drawFence = function() {
    if (gateLatch[0] < -2) {
        openAmount++;
    }
    
    for (var i = 0; i < 5; i++) {
        fill(28, 28, 28);
        rect(315 + i * 70 + openAmount, 380 + i * 20, 16, 460);
        drawFenceTop(315 + i * 70 + openAmount, 382 + i * 20);
        fill(28, 28, 28);
        rect(285 - i * 70 - openAmount, 380 + i * 20, 16, 460);
        drawFenceTop(285 - i * 70 - openAmount, 382 + i * 20);
    }
    
    fill(38, 38, 38);
    rect(290 - openAmount, 300, 20, 65);
    rect(310 + openAmount, 300, 20, 65);
    
    fill(0, 0, 0);
    rect(300, 300, 2, 65);
    fill(87, 87, 87);
    ellipse(314, 303, 6, 6);
    pushMatrix();
    translate(283, 300);
    rotate(gateLatch[0]);
    if (gateLatch[2]) {
        if (gateLatch[0] > -90) {
            gateLatch[0] -= gateLatch[1];
        } else if (gateLatch[0] <= -90) {
            gateLatch[0] = -90;
            gateLatch[2] = false;
        }
    }
    var c1 = 96;
    fill(c1);
    rect(12, 0, 32, 9);
    noFill();
    stroke(c1);
    arc(31, 3, 10, 14, 180, 360);
    noStroke();
    popMatrix();
};
var resetFence = function() {
    openAmount = 0;
    gateLatch[0] = 0;
    gateLatch[2] = false;
};
} // title art

var Penny_Image = function() {
    stroke(135, 59, 5);
        fill(222, 118, 13);
        ellipse(0, 0, 40, 40);
        
        noStroke();
        fill(176, 79, 0);
        ellipse(0, -6, 20, 20);
        ellipse(-1, 10, 27, 20);
        
        fill(130, 60, 7);
        arc(0, -6, 20, 20, 189, 364);
        
        ellipse(-5, -4, 6, 4);
};

{
var CandyCorn_Image = function() {
    fill(251, 255, 0);
    triangle(0, -20, 10, 22, -10, 22);
    quad(0, -20, -10, 22, -16, 15, -20, 11);
    fill(255, 200, 0);
    triangle(0, -20, 8, 14, -8, 14);
    quad(0, -20, -8, 13, -16, 4, -9, -5);
    fill(255, 255, 255);
    triangle(0, -20, 6, 4, -6, 4);
    quad(0, -20, -4, 5, -11, -5, -9, -5);
    
    
};
var CandiedApples_Image = function() {
    scale(0.4);
    fill(158, 78, 12);
    rect(0, 13, 6, 80);
    
    fill(230, 12, 12);
    arc(10, -20, 40, 60, -90, 90);
    arc(-10, -20, 40, 60, 90, 270);
    ellipse(0, -24, 30, 70);
    ellipse(0, 4, 39, 30);
    
    fill(143, 57, 10);
    arc(0, -50, 20, 20, 180, 360);
    arc(0, -20, 61, 67, 180, 360);
    arc(0, -20, 60, 34, 0, 180);
    
    ellipse(-21, -7, 5, 23);
    ellipse(14, -7, 5, 21);
    ellipse(-5, 2, 4, 23);
    ellipse(-4, 9, 6, 12);
};
var Twizzlers_Image = function() {
    scale(0.6);
    translate(0, 15);
    for (var h = 0; h < 3; h++) {
    for (var i = 0; i < 20; i++) {
        for (var j = 0; j < 6; j++) {
            fill(255 - j * 5, 0 + j * 20, 0 + j * 20);
            ellipse(h * 10 - 10 + sin(60 * j + i * 40) * 3, -45 + i * 3, 2, 4);
        }
    }
    }
};
var Starburst_Image = function() {
    scale(0.4);
    fill(153, 0, 0);
    rect(0, 0, 80, 80);
    
    fill(179, 179, 179);
    ellipse(0, 10, 40, 40);
    triangle(2, -34, 16, 0, -16, 0);
    fill(140, 0, 0);
    ellipse(6, 16, 20, 20);
    
    fill(179, 179, 179);
    ellipse(4, 14, 20, 20);
    
    fill(163, 12, 12);
    textSize(30);
    text("S", 10, 5);
    
};
var Skittles_Image = function() {
// Base
noStroke();
fill(255, 0, 0);
ellipse(0, 0, 30, 30);
// Shine
fill(255, 255, 255, 100);
ellipse(1, -1.5, 25, 26);
// Text
fill(255, 255, 255);
textSize(20);
text("S", 7, 0);
};
var MMS_Image = function() {
// Base
noStroke();
fill(8, 133, 20);
ellipse(0, 0, 30, 30);
// Shine
fill(255, 255, 255, 40);
ellipse(1, -1.5, 25, 26);
// Text
fill(255, 255, 255);
textSize(20);
text("M", 8, 0);
};
var Hersheys_Image = function() {
    scale(0.4);
    fill(143, 143, 143);
    rect(0, 0, 95, 50);
    fill(102, 43, 0);
    rect(0, 0, 85, 50);
    
    
    fill(222, 222, 222);
    textSize(8);
    pushMatrix();
    translate(-15, -11);
    scale(1, 1.8);
    text("HERSHEY S", 25, 0);
    popMatrix();
    textSize(18);
    text("'", 7, -14);
    
    
    fill(255, 255, 255);
    textSize(8);
    pushMatrix();
    translate(-15, -11);
    text("Milk", 15, 14);
    text("Chocolate", 15, 25);
    popMatrix();
    
    
    fill(138, 62, 8);
    stroke(66, 34, 10);
    for (var i = 0; i < 3; i++) {
        for (var j = 0; j < 3; j++) {
            rect(19 + i * 8, -19 + j * 8, 8, 8);
        }
    }
    rst();
    
};
var Snickers_Image = function() {
    scale(0.4);
    textAlign(CENTER, CENTER);
    fill(102, 46, 4);
    rect(0, 0, 90, 40);
    triangle(0, 0, 55, -30, 55, 30);
    triangle(0, 0, -55, -30, -55, 30);
    
    fill(255, 0, 0);
    rect(0, 0, 75, 35);
    
    fill(255, 255, 255);
    rect(0, 0, 70, 30);
    textSize(12);
    fill(0, 13, 255);
    text("SNICKERS", 0, 0);
    
};
var KitKat_Image = function() {
    scale(0.4);
    textAlign(CENTER, CENTER);
    fill(255, 0, 0);
    rect(0, 0, 100, 65);
    fill(255, 195, 122);
    ellipse(0, -7, 63, 35);
    
    fill(255, 0, 0);
    ellipse(-2, -7, 53, 29);
    
    fill(255, 255, 255);
    textSize(23);
    text("Kit-Kat", 0, -7);
    fill(184, 122, 30);
    quad(-40, 15, 
    40, 10, 
    38, 25, 
    -42, 30);
    
    fill(0, 0, 0);
    textSize(9);
    pushMatrix();
    translate(0, 20);
    scale(2, 1);
    rotate(-4);
    text("Kit-Kat", 0, 0);
    popMatrix();
    
};
} // candies

var marketDisplayBackground = function() {
    background(0, 0, 0);
    fill(255, 255, 255);
    
};
var upgradeShopDisplayBackground = function() {
    background(0, 0, 0);
    fill(255, 255, 255);
    text("Upgrade Shop Placeholder", 300, 300);
};
var inventoryDisplayBackground = function() {
    background(0, 0, 0);
    fill(255, 255, 255);
    text("Inventory Placeholder", 300, 300);
};

var signArr = ["aving"];
var neonLetter = function(m, x, y, ts) {
    pushMatrix();
    translate(x, y);
    textSize(ts + 5);
    fill(7, 130, 48);
    text(m, 0, 0);
    textSize(ts);
    fill(0, 209, 70);
    text(m, 0, 0);
    textSize(ts + 15);
    fill(0, 209, 70, 100);
    text(m, 0, -2);
    popMatrix();
};
var bankDisplaySign = function() {
    pushMatrix();
    translate(300, 185);
    scale(1);
    
    
    
    for (var i = 0; i < 5; i++) {
        fill(30 + i * 10);
        rect(-10 + i * 2, -10 + i * 2, 240, 140);
    }
    
    
    fill(89, 89, 89);
    rect(0, 0, 240, 140);
    
    
    
    
    for (var i = 0; i < signArr[0].length; i++) {
        neonLetter(signArr[0][i], -40 + i * 20, -35, 25);
    }
    neonLetter("$", -67, -43, 50);
    neonLetter("$", 62, -35, 25);
    neonLetter("&", 0, -3, 21);
    
    fill(0, 0, 0);
    rect(-90, 33, 50, 55);
    
    for (var i = 0; i < 4; i++) {
        
        rect(-40 + i * 45, 40, 40, 40);
    }
    
    fill(189, 189, 189);
    stroke(140, 140, 140);
    // B
    superR(-105, 35, 2, 46, 0);
    superR(-97, 13, 21, 2, 0);
    superR(-97, 55, 21, 2, 0);
    superR(-84, 19, 2, 15, -45);
    superR(-84, 40, 2, 15, -45);
    superR(-84, 50, 2, 15, 45);
    superR(-84, 29, 2, 15, 45);
    fill(102, 102, 102);
    ellipse(-94, 23, 8, 5);
    ellipse(-94, 44, 8, 5);
    
    
    ellipse(-40, 38, 5, 8);
    
    fill(189, 189, 189);
    // o
    superR(-49, 38, 2, 20, 0);
    superR(-32, 38, 2, 20, 0);
    superR(-44, 25, 2, 10, 45);
    superR(-37, 25, 2, 10, -45);
    superR(-35, 50, 2, 10, 45);
    superR(-45, 50, 2, 10, -45);
    
    
    // n
    superR(-6, 43, 2, 20, 0);
    superR(-1, 31, 2, 20, 45);
    superR(7, 40, 2, 30, 0);
    
    // e
    superR(47, 38, 14, 2, 0);
    superR(50, 34, 10, 2, 45);
    superR(42, 34, 10, 2, -45);
    superR(42, 45, 18, 2, 61);
    superR(50, 51, 12, 2, -27);
    
    // s
    superR(95, 38, 13, 2, 45);
    superR(93, 50, 16, 2, -45);
    superR(93, 29, 16, 2, -45);
    
    rst();
    popMatrix();
};

var bankDisplayBackground = function() {
    background(0, 0, 0);
    bankDisplaySign();
};


} // ImagesNeeded








var gameLengths = [15, 30, 45, 60, 90, 180, 360, 1000];
var gameLengthChoice = 1;
var inventorySpace = [0, 100];


{
var newsTicker = function() {}; 
var walterCronkite = new newsTicker();

var market = function() {};
var free = new market();

var dayDisplay = function() {};
var clock = new dayDisplay();

var game = function() {}; 
var chocMarket = new game();

var bank = function() {};
var firstHonest = new bank();

var battleScene = function() {};
var zombee = new battleScene();
var hospital = function() {
    
}; var stGodsMemorial = new hospital();

} // empty functions written later



var highScores = function() {
    this.allScoreNames = gameLengths;
    
    
    
    
    {
        
        
    this.allScores = [[["Pete", 10000], ["Charles", 9000], ["Adam", 8000], ["Curtis", 7000], ["Cindy", 6000], ["Dave", 5000]], [["Olivia", 15000], ["Stephen", 14000], ["Pete", 13000], ["Mary", 12000], ["Bob", 10000], ["Nick", 9000]], [["1001Programmer1001", 25000], ["Sue", 23000], ["Scott", 20000], ["John", 19000], ["Harry", 18000], ["Cindy", 15000]], [["Bobby", 37000], ["1001Programmer1001", 35000], ["Daniel", 34000], ["Glen", 32000], ["Leah", 30000], ["Kevin", 29000]], [["Barry", 45000], ["Jerry", 43000], ["Olivia", 40000], ["Adam", 38000], ["Mary", 35000], ["Oliver", 33333]], [["Dave", 52000], ["Linda", 50000], ["Sue", 48000], ["John", 46000], ["Oliver", 43166], ["Jo", 40842]], [["Wally", 75845], ["Pete", 73808], ["Frank", 71769], ["Charles", 70901], ["Daniel", 69576], ["Sue", 68165]], [["Mary", 99999], ["Oliver", 95938], ["1001Programmer1001", 94333], ["John", 93160], ["Adam", 92949], ["Nick", 90255]]];
    
    
    } // this all scores array
    
    
    
    this.getPrintOut = function() {
        var t = "";
        t += "this.allScores = [";
        for (var i = 0; i < this.allScores.length; i++) {
            t += "[[";
            for (var j = 0; j < this.allScores[i].length; j++) {
                var t2 = this.allScores[i][j];
                t += '"';
                t += t2[0];
                t += '"';
                t += ", ";
                t += t2[1];
                
                if (j !== this.allScores[i].length-1) {
                    t += "], [";
                } else {
                    t += "]";
                }
            }
            t += "]";
            if (i !== this.allScores.length-1) {
                t += ", ";
            }
        }
        t += "];";
        println(t);
    }; 
    this.addName = function(name, score, days) {
        var t = this.allScores[days];
        t.push([name, score]);
        t.sort(function(a, b) {return b[1]-a[1];});
        if (t.length > 5) {
            t.splice(6, 1);
        }
        this.getPrintOut();
    };
    
    
    // this.addName("Bob", 20, 0);
    
    
    
    
    this.currentDisplayScoreValue = gameLengthChoice;
    this.displayStar = getImage("cute/Star");
    imageMode(CENTER);
    this.drawStar = function(x, y) {
        image(this.displayStar, x, y, 20, 30);
    };
    this.drawScores = function() {
        var t = this.allScores[this.currentDisplayScoreValue];
        
        for (var i = 0; i < t.length; i++) {
            pushMatrix();
            translate(0, -65 + i * 40);
            
            
            fill(17, 176, 194);
            rect(0, 0, 400, 30);
            
            fill(0, 0, 0);
            rect(-185, 0, 30, 30);
            textSize(13);
            textAlign(LEFT, CENTER);
            fill(255, 255, 255);
            text((i + 1), -190, 0);
            text(t[i][0], -162, 0);
            
            textAlign(RIGHT, CENTER);
            text(t[i][1], 195, 0);
            
            popMatrix();
        }
    };
    this.draw = function() {
        pushMatrix();
        translate(300, 300);
        fill(255, 0, 0);
        rect(0, 0, 400, 500);
        
        
        
        fill(255, 255, 255);
        rect(0, -200, 350, 60);
        
        textSize(60);
        
        fill(0, 43, 255);
        text("High Score", 0, -205);
        var race = floor(frameCount % 30 / 10);
        
        
        for (var i = 0; i < 16; i++) {
            if ((0 + i) % 3 === race) {
                this.drawStar(-185 + i * 25, -160);
            }
            
            if ((1 + i) % 3 === race) {
                this.drawStar(190 - i * 25, -245);
            }
        }
        for (var i = 0; i < 3; i++) {
            if ((1 + i) % 3 === race) {
                this.drawStar(190, -185 - i * 20);
            }
            
        }
        rst();
        
        
        
        fill(0, 255, 4);
        rect(-125, 0, 150, 300);
        
        fill(8, 143, 8);
        rect(125, 0, 150, 300);
        for (var i = 0; i < 100; i ++) {
            var t = lerpColor(color(0, 255, 4), color(8, 143, 8), i/100);
            fill(t);
            rect(-50 + i, 0, 1, 300);
            
        }
        
        
        fill(0, 0, 0);
        var t = this.allScoreNames;
        var t2 = this.currentDisplayScoreValue;
        textSize(20);
        text(t[t2] + " Day Length Records", 0, -135);
        
        
        fill(0, 255, 4);
        rect(-110, 200, 150, 70);
        rect(110, 200, 150, 70);
        
        fill(219, 21, 219);
        rect(0, -100, 400, 40);
        fill(255, 255, 255);
        text("Place/Name", -120, -100);
        text("Score", 170, -100);
        
        
        fill(255, 255, 255);
        rect(-185, -135, 30, 30);
        rect(184, -135, 30, 30);
        
        
        this.drawScores();
        rst();
        popMatrix();
    };
    
    this.run = function() {
        this.draw();
    };
};
var highScoreSystem = new highScores();

{
var sText = function(m, x, y, c1, c2, WrapArr) {
    if (!c2) {c2 = color(0);}
    if (!c1) {c1 = color(255, 0, 0);}
    if (!WrapArr) {
        pushMatrix();
        translate(x, y);
        fill(c2);
        text(m, 0, 0);
        fill(c1);
        text(m, 1, 1);
        popMatrix();
    } else {
        var wa = WrapArr;
        pushMatrix();
        translate(x, y);
        fill(c2);
        text(m, wa[0], wa[1], wa[2], wa[3]);
        fill(c1);
        text(m, wa[0] + 1, wa[1] + 1, wa[2], wa[3]);
        popMatrix();
    }
};
var progress = function(v0, v1) {scene[0] = v0; scene[1] = v1;};
var sceneTrans = function() {
    this.changing = [false, 0, 10, 1];
    this.changeTo = [0, 0];
    this.change = function(sceneArray) {
        if (!this.changing[0]) {
            this.changeTo[0] = sceneArray[0];
            this.changeTo[1] = sceneArray[1];
            this.changing[0] = true;
        }
    };
    this.draw = function() {
        if (this.changing[0]) {
            fill(0, 0, 0, this.changing[1]);
            rect(width/2, height/2, width + 4, height + 4);
        }
    };
    this.update = function() {
        if (this.changing[0]) {
            if (this.changing[3] === 1) {
                this.changing[1] += this.changing[2];
                if (this.changing[1] > 255) {
                    this.changing[3] = 0;
                    this.changing[2] *= -1;
                    progress(this.changeTo[0], this.changeTo[1]);
                }
            } else if (this.changing[3] === 0) {
                if (this.changing[1] > 0) {
                    this.changing[1] += this.changing[2];
                } else if (this.changing[1] <= 0) {
                    this.changing[2] *= -1;
                    this.changing[3] = 1;
                    this.changing[0] = false;
                    this.changing[1] = 0;
                }
            }
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var sT = new sceneTrans();

var notPair = function(v0, v1, arr01) {
    for (var a = 0; a < arr01.length; a++) {
        var temp0 = arr01[a][0] === v0;
        var temp1 = arr01[a][1] === v1;
        if (temp0 && temp1) {return true;}
    }
};
var all = function(arr) {
    var temp = true;
    for (var i = 0; i < arr.length; i++) {
        if (!arr[i]) {
            temp = false;
        }
    }
    return temp;
};

var logo = function() {
    this.lineArr = [0, 600, 12];
    this.nameMoveArr = [-300, 0, 6];
    this.state = [0, 0];
    this.delay = 100;
    
    
    this.drawLine = function() {
        // Line
        stroke(0, 0, 0);
        strokeWeight(8);
        var t = this.lineArr;
        line(0, 600, t[0], 600 - t[0]);
        if (t[0] < t[1]) {
            t[0] += t[2];
        } else {
            var t = this.nameMoveArr;
            if (t[0] < t[1]) {
                t[0] += t[2];
                if (t[0] >= t[1]) {
                    t[0] = t[1];
                    this.state[0] = 1;
                }
            }
        }
    };
    this.draw1001 = function() {
        pushMatrix();
        translate(200 + this.nameMoveArr[0], 200);
        text("1001programmer1001", 0, 0);
        popMatrix();
    };
    this.drawTMH = function() {
        pushMatrix();
        translate(400 + -this.nameMoveArr[0], 400);
        text("The Multiverse Hero", 0, 0);
        popMatrix();
    };
    
    this.draw = function() {
        
        // Text
        textSize(20);
        fill(0, 0, 0);
        if (this.state[0] === 0) {
            // Background
            background(255, 255, 255);
            textSize(20);
            this.drawTMH();
            this.draw1001();
            this.drawLine();
        } else {
            if (this.delay > 0) {
                this.delay--;
            } else {
                for (var i = 0; i < 3; i++) {
                    noStroke();
                    pushMatrix();
                    translate(300, 300);
                    rotate(-45 + this.state[1]);
                    rectMode(CENTER);
                    rect(0, 0, 900, 8);
                    popMatrix();
                    
                    if (this.state[1] < 180) {
                        this.state[1] ++;
                    } else {
                        sT.change([0, 1]);
                    }
                }
            }
        }
    };
    
    this.run = function() {
        this.draw();
    };
}; var dualLogo = new logo();

var buttons = [];
var button = function(s, position, txt, wH, oC) {
    this.scene = s;
    this.p = position;
    this.textSize = txt[1];
    this.buttonText = txt[0];
    this.c1 = color(27, 108, 179);
    this.c2 = color(14, 150, 105);
    this.w = wH[0];
    this.h = wH[1];
    this.textColor = color(255, 255, 255);
    this.mouseIn = function() {
            var temps = [
                (mouseX > this.p[0] - this.w /2),
                (mouseX < this.p[0] + this.w /2),
                (mouseY > this.p[1] - this.h /2),
                (mouseY < this.p[1] + this.h /2),
                ];
            return all(temps);
        };
    this.draw = function() {
        pushMatrix();
        translate(this.p[0], this.p[1]);
        fill(this.c1);
        if (this.mouseIn()) {
            fill(this.c2);
        }
        rect(0, 0, this.w, this.h);
        fill(this.textColor);
        textSize(this.textSize);
        text(this.buttonText, 0, 0);
        popMatrix();
    };
    this.run = function() {
        this.draw();
    };
    this.onClick = oC;
};

var eventList = [
    "No News", "Candy Corn Cheap", "Candy Corn Expensive", "Candied Apples Cheap", "Candied Apples Expensive", "Twizzlers Cheap", "Twizzlers Expensive", "Starburst Cheap", "Starburst Expensive", "Skittles Cheap", "Skittles Expensive", "M&M’s Cheap", "M&M’s Expensive", "Hershey’s Cheap", "Hershey’s Expensive", "Snickers Cheap", "Snickers Expensive", "KitKat Cheap", "KitKat Expensive"];
var events = [];
var createStartingEvents = function() {
    
    if (random(1) > ratioOfEvents) {
        // event happens
        events.push(fr(1, eventList.length));
    } else {
        events.push(0);
    }
    
    if (random(1) > ratioOfEvents) {
        // event happens
        events.push(fr(1, eventList.length));
    } else {
        events.push(0);
    }
    
}; 
createStartingEvents();
var createTomorrowsEvents = function() {
    walterCronkite.updateNewsDay();
};
}// button stuff and event list
{

{
var upgradeFunction = function(arr) {
    this.level = 0;
    this.arr = arr[0];
    this.costs = arr[1];
    this.maxLevel = this.arr.length;
    
    this.x = 0;
    this.y = 0;
    this.wh = [140, 80];
    this.writingText = "";
    this.mouseCheck = function() {
        return mW(this.x - this.wh[0]/2, this.y - this.wh[1]/2,
        this.x + this.wh[0]/2, this.y + this.wh[1]/2);
    };
    this.draw = function(x, y) {
        this.x = x;
        this.y = y;
        pushMatrix();
        translate(x, y);
        fill(255, 106, 0);
        if (this.mouseCheck()) {
            fill(255, 0, 0);
        }
        rect(0, 0, this.wh[0], this.wh[1], 15);
        for (var i = 0; i < this.maxLevel; i++) {
            fill(153, 77, 0);
            if (this.level > i) {
                fill(12, 173, 66);
            }
            rect(11 + i * 10, -20, 8, 30, 8);
        }
        fill(255, 255, 255);
        textSize(15);
        text(this.writingText, -30, -5);
        if (this.level < this.maxLevel) {
            fill(0);
            text("Cost", 40, 4);
            fill(255, 255, 255);
            if (this.costs[this.level] > chocMarket.pennies) {
                fill(255, 0, 0);
            }
            textSize(15);
            text("$" + this.costs[this.level], 38, 20);
        }
        popMatrix();
    };
    this.checkCost = function() {
        if (chocMarket.pennies >= this.costs[this.level]) {
            return true;
        }
        return false;
    };
    this.onBuy = function() {};
    this.pay = function() {
        chocMarket.pennies -= this.costs[this.level];
    };
    this.attemptToBuy = function() {
        if (this.level < this.maxLevel) {
            if (this.checkCost()) {
                this.pay();
                this.onBuy();
                this.level++;
            }
        }
    };
}; 
var allUpgrades = [];
var addUpgrade = function(name, arr0, arr1, onBuy) {
    var cU = allUpgrades.length;
    allUpgrades.push(new upgradeFunction ([arr0, arr1]));
    allUpgrades[cU].writingText = name;
    allUpgrades[cU].onBuy = onBuy;
    
};
} // how to upgrade

{
addUpgrade("Upgrade\nInventory", [300, 500, 1000, 5000, 10000, 25000], [600,1000,2000,10000,20000,50000], 
    function() {
        inventorySpace[1] = this.arr[this.level];
    }
);

addUpgrade("Upgrade\nNumber", [2, 3], [0, 0], 
    function() {
        zombee.powerBarrArr[1] = this.arr[this.level];
    }
);

addUpgrade("Upgrade\nHealth", [100, 200, 500, 1000, 2500, 5000], [500, 800, 1850, 3000, 5000, 7500], 
    function() {
        zombee.playerHealth[1] = this.arr[this.level];
    }
);

addUpgrade("Player\nArmor", [1, 3, 5, 10, 25], 
[600, 1200, 1800, 3500, 5500], 
    function() {
        zombee.playerArmor = this.arr[this.level];
    }
);


addUpgrade("Player\nDamage", [1, 3, 5, 10, 25], 
[600, 1200, 1800, 3500, 5500], 
    function() {
        zombee.powerBarrArr[2] = this.arr[this.level];
    }
);

addUpgrade("Player\nWeapon", [1, 3, 5, 10, 25], 
[1000, 3000, 5000, 10000, 25000], 
    function() {
        zombee.powerBarrArr[3] = this.arr[this.level];
    }
);


addUpgrade("Max\nDamage", [9, 25, 50, 100, 500, 1000], 
[600, 1200, 1800, 3500, 5500, 7500], 
    function() {
        zombee.maxValue++;
    }
);

addUpgrade("Upgrade\nBank", [1, 2, 3, 4, 5, 6], 
[250, 500, 1250, 2500, 6250, 25000], 
    function() {
        firstHonest.upgradeLevel();
    }
);







} // finished upgrades




} // upgrades


var addBackButton = function(scene1) {
    buttons.push(
        new button([2, scene1], [540, 540], ["Back", 14], 
        [70, 30], 
        function() {
            sT.change([2, 0]);
        }));
};
var drawGameLengths = function(x, y, wh) {
    pushMatrix();
    translate(x, y);
    textSize(20);
    fill(255, 255, 255);
    text("Game Length - " + gameLengths[gameLengthChoice] + " Days", 100, 40);
    stroke(0, 0, 0);
    textSize(10);
    for (var i = 0; i < gameLengths.length; i++) {
        pushMatrix();
        translate(i * wh, 0);
        fill(255, 255, 255);
        if (mouseX > x + i * wh - (wh/2) && mouseX < x + i * wh + wh/2) {
            if (mouseY > y - wh/2 && mouseY < y + wh/2) {
                if (gameLengthChoice !== i) {
                    fill(196, 196, 196);
                    if (mouseIsPressed) {
                        gameLengthChoice = i;
                    highScoreSystem.currentDisplayScoreValue = i;
                    }
                }
            }
        }
        rect(0, 0, wh, wh);
        fill(255, 0, 0);
        text(gameLengths[i], 0, 0);
        popMatrix();
    }
    popMatrix();
};


var scene00 = function() {
    dualLogo.run();
};
var scene01 = function() {
    background(0, 5, 77);
    
    fill(22, 122, 11);
    rect(300, 500, width, 300);
    
    for (var i = 0; i < 50; i++) {
        fill(0, 0, 0, 200 - i * 4);
        rect(300, 352 + i * 5, width, 5);
        rect(300, 352 - i * 5, width, 5);
    }
    
    drawMoon(490, 80, 1);
    for (var i = 0; i < 4; i++) {
        for (var j = 0; j < 4; j++) {
            grave(78 + i * 160 + j * -8, 350 + sq(j) * 15, 0.33 + j * 0.15);
        }
    }
    grass(68, 370, 0.17, color(4, 115, 26));
    grass(252, 398, 0.26, color(18, 163, 45));
    grass(404, 370, 0.12, color(4, 94, 20));
    tree(489, 300);
    
    
    
    drawFence();
    drawTitle(300, 90);
    
};

var scene10 = function() {
    textSize(12);
    background(0, 0, 0);
    drawGameLengths(width/2-120, 50, 30);
    rst();
};
var scene11 = function() {
    background(0, 0, 0);
    textSize(20);
    textSize(40);
    sText("Happy Halloween!!", width/2, 50, 
    color(158, 10, 2), color(random(120, 240), 26, 26));
    textSize(20);
    sText("Welcome to The Chocolatiers of Halloween. The game where\nyou buy and sell candies on Halloween to help raise pennies\nfor Charity! Good luck in getting a high score!\nRemember to stay safe when having fun. Never lose your sense\nof your surroundings. You never know when                       may\nbe lurking!!", width/2, 191, color(110, 50, 0), color(171, 128, 9));
    
    sText("The objective of this game is to score as high as possible\nat the end of your period of time. Buy and sell candy at the\nmarket to make pennies so you can afford upgrades. As you play\nyour information of high and low prices gets better so you\nknow better when to buy and when to sell. Each day the prices\nof the candies are randomized.", width/2, 391, color(110, 50, 0), color(171, 128, 9));
    textSize(30);
    
    fill(15, 120, 9);
    text("Zombies", 473, 228);
    
    if (frameCount % 40 < 20) {
        fill(15, 186, 9);
        text("Zombies", 475, 230);
    } else {
        fill(48, 219, 40);
        text("Zombies", 475, 230);
    }
    
    
    
};



var drawPennies = function() {
    this.x = 570;
    this.y = 30;
    this.wh = 40;
    this.s = [1, 1];
    this.flipping = [false, 0.1];
    this.freeMoney = false;
    this.mWCheck = function() {
        var t0 = this.x;
        var t1 = this.y;
        var t2 = this.wh/2;
        if (mW(t0 - t2, t1 - t2, t0 + t2, t1 + t2)) {
            return true;
        }
        return false;
    };
    this.update = function() {
        if (this.flipping[0]) {
            if (this.s[0] > -1) {
                this.s[0] -= this.flipping[1];
            } else {
                if (this.freeMoney) {
                    chocMarket.pennies += 1000000;
                }
                this.flipping[0] = false;
                this.s[0] = 1;
            }
        }
    };
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        
        fill(0, 0, 0);
        rect(-210, 40, 340, 25);
        
        fill(0, 0, 0);
        rect(-210, 0, 340, 50);
        textAlign(RIGHT, CENTER);
        
        var temp = chocMarket.pennies + "";
        
        if (temp.length < 2) {temp = "00" + chocMarket.pennies;}
        if (temp.length < 3) {temp = "0" + chocMarket.pennies;}
        
        fill(40, 235, 49);
        textSize(40);
        
        text("$" + temp, -42, 0);
        ellipse(-86, 12, 4, 4);
        
        
        
        textSize(12);
        fill(255, 69, 69);
        text(chocMarket.debt + " Debt", -42, 41);
        
        textAlign(LEFT, CENTER);
        fill(12, 237, 42);
        firstHonest.drawAccountInfo(-375, 40);
        
        
        rst();
        fill(255, 255, 255);
        if (this.mWCheck()) {
            if (!this.flipping[0] && mouseIsPressed) {
                this.flipping[0] = true;
            }
        }
        rect(0, 0, 50, 50);
        pushMatrix();
        scale(this.s[0], 1);
        Penny_Image();
        popMatrix();
        
        popMatrix();
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var PennysPennies = new drawPennies();


var fish = function() {
    this.x = 300;
    this.y = 486;
    this.blink = false; 
    this.dir = 1;
    this.speed = 1;
    this.c1 = color(7, 86, 189);
    
    this.draw = function() {
        pushMatrix();
        this.y = 460 + sin(frameCount * 2) * 8;
        translate(this.x, this.y);
        
        scale(this.dir, 1);
        
        // body
        fill(this.c1);
        ellipse(0, 0, 30, 20);
        
        
        // fish scales
        fill(this.c1, 80);
        stroke(0, 0, 0);
        
        for (var i = 0; i < 6; i++) {
            arc(-7 + i * 3, -8 - i * 0.2, 3, 3, -90, 90);
            arc(-4 + i * 3, -5, 4, 4, -90, 90);
            arc(-3 + i * 3, -1, 3, 4, -90, 90);
            arc(-4 + i * 3, 3, 4, 4, -90, 90);
            arc(-5 + i * 3, 7 - i * 0.2, 2, 3, -90, 90);
        }
        
        
        
        
        
        
        
        stroke(this.c1);
        var heights = [1, 2, 3, 4, 5, 4, 3, 2];
        
        for (var i = 0; i < heights.length; i++) {
            line(-6 + i * 2, -8 - heights[i] * 0.7, 2 + sin(frameCount * 3) * 2 -7 + i * 2, -13 - heights[i] * 0.2);
        }
        
        
        // tail
        var tailWiggleSpeed = 8; // how fast you wiggle
        
        fill(this.c1, 180);
        
        triangle(15, 0, 
        25 + sin(25 + frameCount * tailWiggleSpeed) * 2, -10, 
        25 + sin(frameCount * tailWiggleSpeed) * 2, 10);
        
        
        //eye
        fill(0, 0, 0, 200);
        ellipse(-8, -2, 5, 7);
        
        
        popMatrix();
    };
    this.reverseDirection = function() {
        this.dir *= -1; // switches 1 to -1 and back again
    };
    this.update = function() {
        this.x += (this.dir * -1) * this.speed;
        if (this.x < 130 || this.x > 420) {
            this.reverseDirection();
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var DaveTheFish = new fish();
var bgEye = function(x, y, s) {
    this.x = x;
    this.y = y;
    this.s = s;
    
    this.open = 0.0;
    this.blinking = [false, 1, floor(random(1000))];
    this.target = 0;
    this.eyeColor = color(184, 18, 18);
    
    this.type = 0;
    this.drawType0 = function() {
        var dX = (DaveTheFish.x - this.x) * 0.05;
        var dY = (DaveTheFish.y - this.y) * 0.05;
        if (this.target === 1) {
            var dX = (mouseX - this.x) * 0.04;
            var dY = (mouseY - this.y) * 0.04;
        }
        ellipse(0, 0, 45, 49); // center of eye at (0, 0)
        
        
        fill(0, 0, 0);
        ellipse(dX, dY, 10, 17);
    };
    this.eyeLid = function() {
        noStroke();
        fill(0, 0, 0);
        rect(0, -50 + 25 * this.open, 50, 50);
        rect(0, 50 - 25 * this.open, 50, 50);
    };
    this.drawType = function() {
        switch(this.type) {
            case 0 : this.drawType0(); break;
            
        }
    };
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y); // translate to position
        scale(this.s); // scale by s
        
        //eyeball
        noStroke();
        fill(this.eyeColor);
        
        this.drawType();
        
        
        this.eyeLid();
        
        popMatrix();
    };
    
    
    this.update = function() {
    
        if (this.blinking[0]) {// if it is time to blink
            if (this.blinking[1] === 0) { // and the stage is 0
                if (this.open < 1) { // if the eye is below 1
                    this.open += 0.1; // we close it
                    if (this.open >= 1) { // if greater or equal
                        this.blinking[1] = 1; // we move to next stage of blinking
                    }
                }
            } else if (this.blinking[1] === 1) { // when in stage 1
                if (this.open > 0) { // when greater than 0
                    this.open -= 0.1; // we reopen it
                    if (this.open <= 0) { // when less than or equal to zero our blink is done, we reset values
                        this.open = 0; // we set open to 0 to remove the squares
                        this.blinking[0] = false; // we are done blinking
                        this.blinking[1] = 0; // the stage should start at 0 again.
                    }
                }
            }
        } else { // if we aren't blinking
            this.blinking[2]--; // we countdown to blink time
            if (this.blinking[2] <= 0) { // if less than zero
                this.blinking[0] = true; // we have blinking!
                this.blinking[2] = floor(random(1000));// blinking patterns can be annoying so we change up the timing.
            }
        }
        
        if (this.target === 0 && frameCount > 20000) {
            var r = random(1);
            if (r < 0.0007) {
                this.target = 1;
            }
        }
    };
    
    
    this.run = function() {
        this.draw();
        this.update();
        
    };
};

var oddScene = function() {
    this.bg = [0];
    this.bgEyes = [];
    
    this.addBgEye = function(x, y, s) {
        this.bgEyes.push(new bgEye(x, y, s));
    };
    
    this.addEyes = function() { // makes the eyes
        for (var i = 0; i < 8; i++) {
            this.addBgEye(
                80 + ((i % 4) * 140) + floor(random(-50, 50)),
            355 + floor(i/4) * 150 + floor(random(-25, 25)),
            0.1 * floor(random(5, 10))); // s
        }
    };  this.addEyes();
    
    this.runEyes = function() {
        for (var i = 0; i < this.bgEyes.length; i++) {
            this.bgEyes[i].run();
        }
    };
    this.bowl = function() {
        pushMatrix();
        translate(0, 123);
        noStroke();
        //water in bowl
        fill(148, 226, 252, 40);
        beginShape();
            vertex(458, 275);
            bezierVertex(478, 301, 460, 496, 288, 508); 
            bezierVertex(160, 495, 73, 389, 101, 278);
        endShape();

        //fish bowl
        fill(217, 230, 255, 40);
        beginShape();
            vertex(406, 200);
            bezierVertex(537, 306, 431, 510, 289, 507);
            bezierVertex(126, 510, 37, 314, 141, 200);
        endShape();
        popMatrix();
    };
    
    
    
    this.drawBg = function() {
        if (this.bg[0] === 0) {
            background(0, 0, 0);
            
        }
    };
    this.draw = function() {
        this.drawBg();
        this.runEyes();
        DaveTheFish.run();
        this.bowl();
        rst();
        
    };
    
    this.run = function() {
        this.draw();
    };
}; var os = new oddScene();
var scene20 = function() {
    os.run();
    PennysPennies.run();
    walterCronkite.run();
    clock.run();
    
};

var scene21 = function() {
    // market
    marketDisplayBackground();
    free.run();
};
var scene22 = function() {
    upgradeShopDisplayBackground();
    
    for (var i = 0; i < allUpgrades.length; i++) {
        var xPos = 66 + 150 * (i % 4);
        var yPos = 140 + floor(i / 4) * 100;
        allUpgrades[i].draw(xPos, yPos);
    }
    
    PennysPennies.draw();
};
var scene23 = function() {
    inventoryDisplayBackground();
};
var scene24 = function() {
    bankDisplayBackground();
    PennysPennies.run();
};

var scene25 = function() {
    background(0, 0, 0);
    fill(255, 0, 0);
    text("High Scores", 300, 300);
    highScoreSystem.run();
};

var scene26 = function() {
    stGodsMemorial.run();
};
var scene30 = function() {
    zombee.run();
};
var scene40 = function() {
    background(0, 0, 0);
    fill(255, 0, 0);
    text("A Winner is You!\nXD", 300, 300);
    text("Care to submit your score?", 300, 350);
    var score = chocMarket.pennies - chocMarket.debt + firstHonest.account + firstHonest.bonusMoney;
    var t2 = "Copy and Paste the Printout and Fill out your Khan Academy ID.";
    var t = 'addName("Your ID", ' + score + ", " + gameLengthChoice + ");";
    text(t2 + "\n\n\n" + t, 300, 400);
    if (!printOutFinished) {
        println(t);
        printOutFinished = true;
    }
};

var drawButtons = function() {
    rst();
    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].scene[0] === scene[0] && buttons[i].scene[1] === scene[1]) {
            buttons[i].run();
        }
    }
};
draw = function() {
    rst();
    if (scene[0] === 0) {
        if (scene[1] === 0) {
            scene00();
        } else if (scene[1] === 1) {
            scene01();
        }
    } else if (scene[0] === 1) {
        if (scene[1] === 0) {
            scene10();
        } else if (scene[1] === 1) {
            scene11();
        }
    } else if (scene[0] === 2) {
        if (scene[1] === 0) {
            scene20();
        } else if (scene[1] === 1) {
            scene21();
        } else if (scene[1] === 2) {
            scene22();
        } else if (scene[1] === 3) {
            scene23();
        } else if (scene[1] === 4) {
            scene24();
        } else if (scene[1] === 5) {
            scene25();
        } else if (scene[1] === 6) {
            scene26();
        }
    } else if (scene[0] === 3) {
        if (scene[1] === 0) {
            scene30();
        }
    } else if (scene[0] === 4) {
        if (scene[1] === 0) {
            scene40();
        }
    }
    
    
    drawButtons();
    sT.run();
};



mouseClicked = function() {
    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].scene[0] === scene[0] && buttons[i].scene[1] === scene[1]) {
            if (buttons[i].mouseIn()) {
                buttons[i].onClick();
            }
        }
    }
    
    if (scene[0] === 2 && scene[1] === 2) {
        // upgradeScene
        
        for (var i = 0; i < allUpgrades.length; i++) {
            if (allUpgrades[i].mouseCheck()) {
                allUpgrades[i].attemptToBuy();
            }
        }
        
    } else if (scene[0] === 0 && scene[1] === 0) {
        scene[1] = 1;
    } else if (scene[0] === 3 && zombee.sceneDisplayArr[0] === 1) {
        if (!zombee.explained) {zombee.explained = true;}
    }
    
};



var game = function() {
    this.days = [0, gameLengths[gameLengthChoice]];
    this.debt = 0;
    this.pennies = 0;
    
    this.planEventTomorrow = function() {
        
    };
    this.nextDay = function() {};
    
    this.create = function() {
        
    };
}; var chocMarket = new game();

var newsTicker = function() {
    this.tickerInfo = "";
    this.todaysNews = "Welcome Blue Flapper.";
    this.tomorrowsNews = "";
    this.updateNewsDay = function() {
        events[0] = events[1];
        var r = random(1);
        if (random(1) < ratioOfEvents) {
            events[1] = floor(random(1, eventList.length));
        } else {
            events[1] = 0;
        }
        this.todaysNews = eventList[events[0]];
        
        var chanceOfKnowingTomorrowsNews = 0.25;
        
        if (random(1) < chanceOfKnowingTomorrowsNews) {
            this.tomorrowsNews = eventList[events[1]];
        } else {
            this.tomorrowsNews = "";
        }
    };this.updateNewsDay();
    this.draw = function() {
        pushMatrix();
        translate(width/2 + 45, 140);
        fill(0, 0, 0);
        rect(0, 0, 500, 100);
        fill(255, 0, 0);
        textAlign(RIGHT, CENTER);
        textSize(16);
        text("Today's News\n" + this.todaysNews, 200, 20);
        textAlign(LEFT, CENTER);
        if (this.tomorrowsNews.length > 0) {
            text("Tomorrow's News\n" + this.tomorrowsNews, -320, 20);
        } else {
            text("Tomorrow's News\n???????", -320, 20);
        }
        
        
        popMatrix();
    };
    this.run = function() {
        this.draw();
    };
}; var walterCronkite = new newsTicker();
var messages = [];
var addMessage = function(m) {
        messages.push(m);
        if (messages.length > 3) {
            messages.splice(0, 1);
        }
    };
var market = function() {
    
    this.candyImgsArr = [];
    this.candies = [];
    this.messages = [];
    
    addMessage("Left Click to Purchase, Right Click to Sell.");
    addMessage("Buy Low, Sell High!");
    
    
    
    this.candy = function(i) {
        this.i = i;
        this.x = 40;
        
        this.spacing = 60;
        this.y = 40 + this.i * this.spacing;
        this.name = "";
        this.candyNames = [
            "Candy Corn", "Candied Apples", "Twizzlers", "Starburst", "Skittles", "M&M’s", "Hershey’s", "Snickers", "KitKat"];
        this.lowPrices = [];
        this.avgPrices = [];
        this.highPrices = [];
        this.currentAmount = 0;
        this.currentPrice = 4;
        this.onSale = false;
        this.rarity = false;
        this.saleValues = [-1, -1];
        this.name = this.candyNames[this.i];
        this.rememberPrices = [99999999, 0];
        this.picture = function() {};
        this.attemptToBuy = function(amount) {
            var calculatedCost = this.currentPrice * amount;
            var maxAmountPurchaseable = inventorySpace[1] - inventorySpace[0];
            var maxAffordable = floor(chocMarket.pennies / this.currentPrice);
            
            var amountToBuy = min(maxAffordable, maxAmountPurchaseable);
            amountToBuy = min(amount, amountToBuy);
            
            if (amountToBuy > 0) {
                var totalPrice = this.currentPrice * amountToBuy;
                var temp = "Buying " + amountToBuy + " units of " + this.name + " at " + this.currentPrice + " for " + totalPrice + ".";
                
                addMessage(temp);
                
                this.currentAmount += amountToBuy;
                inventorySpace[0] += amountToBuy;
                chocMarket.pennies -= totalPrice;
                
            }
        };
        this.attemptToSell = function(amount) {
            if (this.currentAmount >= amount) {
                var amountOfPennies = amount * this.currentPrice;
                var totalAmount = amount * this.currentPrice;
                
                var temp = "Selling " + amount + " units of " + this.name + " at " + this.currentPrice + " for " + totalAmount + ".";
                addMessage(temp);
                
                this.currentAmount -= amount;
                inventorySpace[0] -= amount;
                chocMarket.pennies += amountOfPennies;
            } else {
                var maxSellable = this.currentAmount;
                var amountOfPennies = maxSellable * this.currentPrice;
                
                
                
                var temp = "Selling " + maxSellable + " units of " + this.name + " at " + this.currentPrice + " for " + amountOfPennies + ".";
                addMessage(temp);
                
                
                
                this.currentAmount -= maxSellable;
                inventorySpace[0] -= maxSellable;
                chocMarket.pennies += amountOfPennies;
            }
        };
        this.drawInfo = function() {
            textAlign(LEFT, CENTER);
            fill(64, 27, 0);
            rect(90, -15, 100, 20);
            rect(90, 10, 100, 20);
            rect(367, -15, 100, 20);
            fill(245, 165, 17);
            text(this.name, 45, -15);
            text(this.currentAmount, 45, 10);
            textAlign(RIGHT, CENTER);
            text("Cost " + this.currentPrice, 415, -15);
        };
        this.drawMemory = function() {
            pushMatrix();
            translate(535, 255);
            fill(255, 255, 255);
            rect(0, 0, 110, 100);
            fill(0);
            text("Known prices\n" + this.name + "\n" + this.rememberPrices[0] + " - " + this.rememberPrices[1], 0, 0);
            popMatrix();
        };
        this.draw = function() {
            pushMatrix();
            translate(this.x, this.y);
            
            fill(255, 149, 0, 140);
            rect(195, 0, 450, 58);
            
            fill(0, 0, 0);
            rect(0, 0, 50, 50);
            
            fill(0, 0, 0);
            rect(375, 12, 50, 20);
            fill(255, 106, 0);
            text("INFO", 375, 12);
            
            this.drawInfo();
            
            
            this.picture();
            
            
            rst();
            popMatrix();
            
            var t = [
                this.x + 350,
                this.y + 2,
                this.x + 400,
                this.y + 22
                
                
                ];
            if (mW(t[0], t[1], t[2], t[3])) {
                this.drawMemory();
            }
            
            
        };
        this.remember = function() {
            if (this.currentPrice < this.rememberPrices[0]) {
                this.rememberPrices[0] = this.currentPrice;
            }
            
            if (this.currentPrice > this.rememberPrices[1]) {
                this.rememberPrices[1] = this.currentPrice;
            }
        };
        this.getNewPrice = function() {
            this.onSale = events[0] === this.saleValues[0];
            this.rarity = events[0] === this.saleValues[1];
            if (this.onSale) {
                this.currentPrice = fr(this.lowPrices[0], 
                this.lowPrices[1]);
            } else if (this.rarity) {
                this.currentPrice = fr(
                    this.highPrices[0], this.highPrices[1]);
            } else {
                this.currentPrice = fr(this.avgPrices[0], this.avgPrices[1]);
                
                this.remember();
                
            }
        };
        this.geti = function() {
            if (this.i === 0) {
                this.name = "Candy Corn";
                this.picture = CandyCorn_Image;
                this.lowPrices = [2, 10];
                this.avgPrices = [10, 30];
                this.highPrices = [40, 80];
                this.saleValues[0] = 1;
                this.saleValues[1] = 2;
                this.getNewPrice();
            } else if (this.i === 1) {
                this.name = "Candied Apple";
                this.picture = CandiedApples_Image;
                this.lowPrices = [10, 20];
                this.avgPrices = [20, 60];
                this.highPrices = [75, 100];
                this.saleValues[0] = 3;
                this.saleValues[1] = 4;
                this.getNewPrice();
            } else if (this.i === 2) {
                this.name = "Twizzlers";
                this.picture = Twizzlers_Image;
                this.lowPrices = [15, 30];
                this.avgPrices = [30, 90];
                this.highPrices = [105, 130];
                this.saleValues[0] = 5;
                this.saleValues[1] = 6;
                this.getNewPrice();
            } else if (this.i === 3) {
                this.name = "Starburst";
                this.picture = Starburst_Image;
                this.lowPrices = [130, 150];
                this.avgPrices = [150, 200];
                this.highPrices = [250, 300];
                this.saleValues[0] = 7;
                this.saleValues[1] = 8;
                this.getNewPrice();
            } else if (this.i === 4) {
                this.name = "Skittles";
                this.picture = Skittles_Image;
                this.lowPrices = [170, 200];
                this.avgPrices = [200, 260];
                this.highPrices = [280, 320];
                this.saleValues[0] = 9;
                this.saleValues[1] = 10;
                this.getNewPrice();
            } else if (this.i === 5) {
                this.name = "M&Ms";
                this.picture = MMS_Image;
                this.lowPrices = [210, 250];
                this.avgPrices = [250, 320];
                this.highPrices = [350, 400];
                this.saleValues[0] = 11;
                this.saleValues[1] = 12;
                this.getNewPrice();
            } else if (this.i === 6) {
                this.name = "Hershey's";
                this.picture = Hersheys_Image;
                this.lowPrices = [300, 1000];
                this.avgPrices = [1000, 2000];
                this.highPrices = [4500, 6000];
                this.saleValues[0] = 13;
                this.saleValues[1] = 14;
                this.getNewPrice();
            } else if (this.i === 7) {
                this.name = "Snickers";
                this.picture = Snickers_Image;
                this.lowPrices = [2000, 4500];
                this.avgPrices = [5000, 10000];
                this.highPrices = [12000, 50000];
                this.saleValues[0] = 15;
                this.saleValues[1] = 16;
                this.getNewPrice();
            } else if (this.i === 8) {
                this.name = "Kit-Kat";
                this.picture = KitKat_Image;
                this.lowPrices = [2000, 4500];
                this.avgPrices = [5000, 10000];
                this.highPrices = [12000, 50000];
                this.saleValues[0] = 17;
                this.saleValues[1] = 18;
                this.getNewPrice();
            }
            
            
            
            
            
        };this.geti();
    };
    for (var i = 0; i < candyNames.length; i++) {
        this.candies.push(new this.candy(i));
    }
    
    this.drawCandyImages = function() {
        for (var i = 0; i < this.candies.length; i++) {
            this.candies[i].draw();
        }
    };
    
    this.getNewPrices = function() {
        for (var i = 0; i < this.candies.length; i++) {
            this.candies[i].getNewPrice();
        }
    };
    
    this.drawInventorySpace = function(x, y) {
        pushMatrix();
        translate(x, y);
        fill(201, 86, 4);
        rect(0, 0, 110, 55);
        fill(79, 237, 76);
        textSize(16);
        textAlign(CENTER, CENTER);
        text("Inventory", 0, -18);
        text(inventorySpace[0] + " / " + inventorySpace[1], 
        0, 10);
        rst();
        popMatrix();
    };
    
    this.drawPennies = function(x, y) {
        pushMatrix();
        translate(x, y);
        fill(255, 255, 255);
        rect(0, 0, 110, 80);
        fill(255, 0, 0);
        textSize(25);
        text("Cash", 0, -30);
        textSize(16);
        fill(17, 163, 6);
        text(chocMarket.pennies, 0, -7);
        popMatrix();
    };
    this.draw = function() {
        this.drawCandyImages();
        this.drawInventorySpace(535, 40);
        this.drawPennies(535, 130);
    };
    
    
    this.messageAlpha = 0;
    
    this.drawMessages = function() {
        this.messageAlpha = 0;
        if (mouseX > width * 0.72) {
            this.messageAlpha = 255;
        }
        textAlign(LEFT, CENTER);
        pushMatrix();
        translate(530, 350);
        fill(255, 255, 255, this.messageAlpha);
        rect(0, 0, 120, 330);
        var sp = 110;
        textSize(12);
        
        for (var i = 0; i < messages.length; i++) {
            if (i % 2 === 0) {
                fill(0, 0, 0, this.messageAlpha);
            } else {
                fill(255, 0, 0, this.messageAlpha);
            }
            text(messages[i], -60, -175 + i * sp, 110, 115);
        }
        
        popMatrix();
        rst();
    };
    
    this.run = function() {
        this.draw();
        this.drawMessages();
    };
}; var free = new market();


var buys = function(value, i, x, y) {
    buttons.push(
        new button([2, 1], [x, y + i * 60], 
        ["" + value, 10], 
        [25, 25], 
        function() {
            if (mouseButton === LEFT) {
                free.candies[i].attemptToBuy(value);
            } else if (mouseButton === RIGHT) {
                free.candies[i].attemptToSell(value);
            }
        }));
        buttons[buttons.length-1].c1 = color(247, 108, 22, 100);
        buttons[buttons.length-1].c2 = color(176, 60, 2);
        buttons[buttons.length-1].textColor = color(255, 255, 255, 200);
};

var marketButtons = function() {
    var amountsTop = [1, 5, 10, 25, 50, 100];
    var amountsBot = [250, 500, 1000, 2500, 5000];
    for (var i = 0; i < free.candies.length; i++) {
        for (var j = 0; j < amountsTop.length; j++) {
            buys(amountsTop[j], i, 195 + j * 30, 25);
        }
        for (var j = 0; j < amountsBot.length; j++) {
            buys(amountsBot[j], i, 195 + j * 30, 53);
        }
    }
    
    
        
        
        
        
}; marketButtons();

var dayDisplay = function() {
    
    this.draw = function(x, y) {
        if (!x) {
            pushMatrix();
            translate(95, 45);
            fill(255, 255, 255);
            rect(0, 0, 170, 80);
            
            textSize(18);
            var t = chocMarket.days;
            sText("Days " + t[0] + " / " + t[1], -30, 30, color(110, 110, 110));
            
            rectMode(CORNER);
            fill(138, 0, 0);
            rect(-85, 50, 100, 14);
            fill(255, 0, 0);
            var t = zombee.playerHealth;
            var ta = t[0] / t[1];
            rect(-85, 50, 100 * ta, 14);
            textAlign(LEFT, CENTER);
            text("Health " + t[0] + " / " + t[1], 25, 56);
            
            rst();
            
            popMatrix();
        } else {
            
        }
    };
    this.run = function() {
        this.draw();
    };
};
var clock = new dayDisplay();

{
var bank = function() {
    this.costs = [];
    this.account = 0;
    this.bonusMoney = 0;
    this.maxBalances = [1000, 2000, 5000, 10000, 25000, 100000];
    this.loanAmounts = [];
    this.interestRates = [];
    
    for (var i = 0; i < this.maxBalances.length; i++) {
        this.loanAmounts.push(this.maxBalances[i]/2);
        
        var amount = 25 + i * 1.5;
        amount /= 1000;
        this.interestRates.push(amount);
    }
    
    this.level = 0;
    this.upgradeLevel = function() {
        if (this.level < this.maxBalances.length-1) {
            this.level++;
        }
    };
    
    this.repayDebt = function() {
        if (chocMarket.pennies >= chocMarket.debt) {
                chocMarket.pennies -= chocMarket.debt;
                chocMarket.debt -= chocMarket.debt;
            } else {
                chocMarket.debt -= chocMarket.pennies;
                chocMarket.pennies = 0;
            }
    };
    this.takeLoan = function() {
        if (chocMarket.debt <= 0) {
            chocMarket.debt += this.loanAmounts[this.level];
            chocMarket.pennies += this.loanAmounts[this.level];
        }
    }; this.takeLoan();
    this.depositMoneyIntoAccount = function() {
        var maxAmountPossibleToDeposit = this.maxBalances[
            this.level] - this.account;
        var maxAmountAvailableToDeposit = chocMarket.pennies;
        var temp = [maxAmountPossibleToDeposit, maxAmountAvailableToDeposit];
        var actualAmount = min(temp[0], temp[1]);
        chocMarket.pennies -= actualAmount;
        this.account += actualAmount;
        
    };
    this.withdrawBonusMoney = function() {
        chocMarket.pennies += this.bonusMoney;
        this.bonusMoney = 0;
    };
    this.withdrawAccount = function() {
        chocMarket.pennies += this.account;
        this.account = 0;
    };
    this.drawAccountInfo = function(x, y) {
        pushMatrix();
        translate(x, y);
        var temp = [0, false];
        if (this.account === this.maxBalances[this.level]) {
            temp[0] = -5;
            temp[1] = true;
        }
        fill(0, 255, 55);
        text("Balance : " + this.account, 0, temp[0]);
        
        if (temp[1]) {
            fill(255, 102, 102);
            if (frameCount % 50 < 25) {
                fill(251, 255, 0);
            }
            text("Max Bank Balance", 0, 7);
        }
        
        fill(0, 255, 115);
        text("Bonus Money", 0, -50);
        text("$" + this.bonusMoney, 0, -30);
        
        popMatrix();
    };
    this.addInterestToAccount = function() {
        var temps = [0, this.maxBalances[this.level]];
        temps[0] = round(this.account + this.account * this.interestRates[this.level]);
        
        if (temps[0] > temps[1]) {
            this.bonusMoney += temps[0] - temps[1];
        }
        
        this.account = min(temps[0], temps[1]);
    };
};
var firstHonest = new bank();
} // bank

{
var battleScene = function() {
    {
    this.daysValue = [];
    this.powerBarrNames = ["0 - Current Level", "1 - vars to add", "2 - Strength", "3 - Weapon"];
    this.powerBarrArr = [0, 1, 1, 1];
    this.maxValues = [9, 25, 50, 100, 500, 1000];
    this.maxValue = 0;
    this.vars = [0, 0, 0, 0];
    this.ans = [0];
    this.explained = false;
    this.textInput = ["", 100];
    this.cinamons = [
        "Good Job.", "Nice One!", "Wonderful!", "Nice!", "Keep Going!", "Yes You Can!", "Excellent", "Terriffic!", "Proud Of You!", "Awesome", "Brilliant!", "Cool.", "Delightful!", "Einstein!", "Faster!", "Great!", "Heck Yeah!", "Good.", "Incredible", "Joyous!", "Math King!", "Number Crusher!", "Outstanding!", "Pow!", "Super!", "Radical!", "Nailed It!", "Universal!", "Very Good!", "Speed Is Key!", "You Got It!", "Zombies!", "Well Done!", "Fantastic!"]; // praises for the player
    this.flavor = 0;
    
    this.rightArr = ["", 100, 100];
    this.battleDrawArr = [400, 100, 400];
    this.barFallTimers = [100];
    this.currentFallTimer = 0;
    this.barFallTimer = 0;
    this.opponentAttackDamage = 1;
    this.playerArmor = 0;
    this.playerHealth = [50, 50];
    this.opponentHealth = [50, 50];
    
    this.attackSpeeds = [];
    
    var init = 500;
    var scalar = 25;
    for (var i = 0; i < 10; i++) {
        this.attackSpeeds.push(init - i * scalar);
    }
    
    this.attackSpeed = [0, init];
    
    }
    
    
    {
    this.paused = false;
    this.pausedCount = 0;
    this.displayScenes = ["Battle Intro", "Battle Scene", "Result Loss", "Result Victory", "Switch back to scene"];
    
    this.sceneDisplayArr = [0];
    } // scene vars
    
    this.getNewHealth = function() {
        // started at every battle
        
        var oneToTenInterval = (1 + floor( (chocMarket.days[0] / chocMarket.days[1]) * 10));
        
        this.opponentHealth[1] = oneToTenInterval * 50; // 50 - 500
        
        this.opponentHealth[0] = this.opponentHealth[1]; // heal
        this.attackSpeed[1] = this.attackSpeeds[-1 + oneToTenInterval];
        if (oneToTenInterval > 8) {
            this.opponentAttackDamage = 3;
        } else if (oneToTenInterval > 4) {
            this.opponentAttackDamage = 2;
        }
        
    };this.getNewHealth();
    
    this.pressedToPause = function() {
        if (!this.paused) {
            this.pausedCount++;
        }
        this.paused = !this.paused;
    };
    
    this.runTimerBarFall = function() {
        if (this.powerBarrArr[0] > 0) {
            this.barFallTimer++;
            var bonusTime = 0;
            
            if (this.powerBarrArr[0] === this.maxValues[this.maxValue]) {
                bonusTime = 50;
            }
            if (this.barFallTimer > this.barFallTimers[0] + bonusTime) {
                this.powerBarrArr[0] -= 1;
                this.barFallTimer = 0;
            }
        }
    };
    this.increaseBar = function() {
        var t = this.powerBarrArr;
        var t2 = t[1] * t[2] * t[3];
        t[0] = min(t[0] + t2, this.maxValues[this.maxValue]);
    };
    this.downText = function(m, x, y, spacing) {
        pushMatrix();
        translate(x, y);
        for (var i = 0; i < m.length; i++) {
            pushMatrix();
            translate(0, i * spacing);
            text(m[i], 0, 0);
            popMatrix();
        }
        
        popMatrix();
    };
    this.displayPowerBarrArr = function() {
        noStroke();
        pushMatrix();
        translate(-101, 0);
        rectMode(CENTER);
        fill(255, 255, 255);
        rect(0, 0, 80, 230);
        
        pushMatrix();
        translate(-5, -30);
        fill(161, 0, 0);
        rect(0, 0, 10, 100);
        rect(5, 60, 60, 10);
        ellipse(0, -50, 20, 20);
        fill(255, 0, 0);
        if (this.powerBarrArr[0] === this.maxValues[this.maxValue]) {
            ellipse(0, -50, 20, 20);
            fill(0, 0, 0);
            pushMatrix();
            translate(0, -50);
            for (var j = 0; j < 3; j++) {
                var time = frameCount % 30;
                if (floor(time / 10) !== j) {
                    for (var i = 0; i < 8; i++) {
                    pushMatrix();
                    rotate(45 + 45 * i);
                    translate(15 + j * 6, 0);
                    
                    ellipse(0, 0, 3, 3);
                
                popMatrix();
                }
                }
            }
            popMatrix();
        }
        fill(255, 0, 0);
        rectMode(CORNER);
        var bonusTime = 0;
        if (this.powerBarrArr[0] === this.maxValues[0]) {
            bonusTime = 50;
        }
        var tickLen = 60 * (this.barFallTimer / (bonusTime + this.barFallTimers[this.currentFallTimer]));
        rect(-5, 50, 10, -100 * (this.powerBarrArr[0] / this.maxValues[this.maxValue]));
        rect(-25, 55, 60 - tickLen, 10);
        
        fill(255, 0, 0);
        textSize(18);
        for (var i = 0; i < 3; i++) {
            text(this.powerBarrArr[1 + i], -17 + i * 25, 94);
            if (i < 2) {
                text("x", -4 + i * 25, 92);
            }
        }
        textSize(8);
        textAlign(CENTER, CENTER);
        fill(0, 0, 0);
        this.downText("Nums", -22, 106, 7);
        this.downText("Power", 3, 106, 7);
        this.downText("Weapon", 28, 106, 7);
        textSize(12);
        text("Player\nDmg", 25, -22);
        textSize(20);
        text(this.powerBarrArr[0], 25, 14);
        
        if (this.powerBarrArr[0] === this.maxValues[this.maxValue]) {
            textSize(12);
            var temp = false;
            var ct = [false, 20, color(255, 0, 0), color(0)];
            if (frameCount % ct[1] < ct[1]/2) {
                ct[0] = true;
            }
            fill(ct[2]);
            if (ct[0]) {
                fill(ct[3]);
            }
            text("Max", 25, 25);
            fill(ct[3]);
            if (ct[0]) {
                fill(ct[2]);
            }
            text("Power", 25, 40);
        }
        popMatrix();
        popMatrix();
        stroke(0, 0, 0);
        rectMode(CENTER);
        this.runTimerBarFall();
        
    };
    this.damageDisplayArr = [0, 0, 100];
    
    this.displayOpponentBar = function() {
        
        pushMatrix();
        textAlign(CENTER, CENTER);
        translate(0, -83);
        fill(191, 191, 191);
        rect(0, 0, 125, 65);
        
        pushMatrix();
        translate(-45, 15);
        rectMode(CORNER);
        fill(255, 0, 0);
        rect(0, 0, 80, 10);
        
        var t = this.opponentHealth;
        var t2 = t[0] / t[1];
        
        fill(255, 255, 255);
        rect(0, 0, 80 * t2, 10);
        
        textSize(15);
        fill(0, 0, 0);
        text("Zombies", 45, -35);
        text("HP " + t[0] + " / " + t[1], 43, -12);
        popMatrix();
        
        popMatrix();
        textAlign(RIGHT, CENTER);
        rectMode(CENTER);
    };
    this.displayPlayerBar = function() {
        rectMode(CENTER);
        textAlign(CENTER, CENTER);
        pushMatrix();
        
        translate(1, 81);
        fill(191, 191, 191);
        rect(0, 0, 125, 65);
        
        pushMatrix();
        translate(-41, 17);
        rectMode(CORNER);
        fill(255, 0, 0);
        rect(0, 0, 80, 10);
        fill(255, 255, 255);
        
        var t = this.playerHealth;
        var t2 = t[0] / t[1];
        
        rect(0, 0, 80 * t2, 10);
        
        fill(0, 0, 0);
        text("Player", 45, -35);
        text("HP " + t[0] + " / " + t[1], 43, -12);
        popMatrix();
        
        popMatrix();
        textAlign(RIGHT, CENTER);
        rectMode(CENTER);
    };
    
    this.displayRightArr = function() {
        if (this.rightArr[1] < this.rightArr[2]) {
        pushMatrix();
        translate(0, -60 - (this.rightArr[1] / this.rightArr[2]) * 40);
        fill(0, 255, 30);
        rect(0, 0, 100 + this.powerBarrArr[1] * 25, 20);
        fill(0, 0, 0);
        textAlign(CENTER, CENTER);
        textSize(20);
        text(this.rightArr[0], 0, 0);
        popMatrix();
        this.rightArr[1]+= 10;
        }
    };
    this.wrongArr = ["", 100, 100];
    this.displayWrongArr = function() {
        if (this.wrongArr[1] < this.wrongArr[2]) {
        pushMatrix();
        translate(0, 60 + (this.wrongArr[1] / this.wrongArr[2]) * 40);
        fill(255, 0, 17);
        rect(0, 0, 100 + this.powerBarrArr[1] * 25, 20);
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(20);
        text(this.wrongArr[0], 0, 0);
        popMatrix();
        this.wrongArr[1]+= 10;
        }
    };
    this.rN = function() {
        return floor(random(1, 10));
    };
    this.whenPaused = function() {
        fill(255, 255, 255);
        rect(-60, -50, 123, 99);
        
        fill(17, 176, 65);
        rect(-8, -15, 8, 30, 8);
        rect(4, -15, 8, 30, 8);
        
    };
    this.displayQuestion = function() {
        textSize(20);
        pushMatrix();
        translate(330, 200);
        fill(232, 232, 232);
        rect(0, 0, 125, 100);
        textAlign(CENTER, CENTER);
        rst();
        if (this.explained) {
            fill(0, 0, 0);
            rect(0, 0, 100, 2);
            var numb = this.powerBarrArr[1] + 1;
            for (var i = 0; i < numb; i++) {
                text(this.vars[i], -45 + i * 30, -25);
                if (i < numb-1) {
                    text("+", -30 + i * 30, -25);
                }
            }
            textAlign(RIGHT, CENTER);
            var tempText = "  ";
            if (frameCount % 50 < 25) {
                tempText = "_";
            }
            text(this.textInput[0] + tempText, 40, 30);
            
        } else {
            textSize(16);
            fill(0, 0, 0);
            text("Type or use your mouse to input numbers.", 4 - 125 / 2, -120 / 2, 125 - 8, 100);
            fill(255, 0, 0);
            text("Look here and\npress mouse\nbutton or\nany key to\ncontinue", 150, 0);
            text("◄", 80 + sin(4 * frameCount) * 8, 0);
            text("◄ Zombie Damage", 150 + sin(4 * frameCount) * 8, -130);
            fill(255, 255, 255);
            text("◄ Zombie Health", 150 + sin(4 * frameCount) * 8, -90);
            text("◄ Player Health", 150 + sin(4 * frameCount) * 8, 90);
            
            text("Player DMG Gauge ►", -250 + sin(4 * frameCount) * 8, -50);
            
            fill(255, 0, 0);
            text("Player Damage ►", -250 + sin(4 * frameCount) * 8, 60);
        }
        
        textAlign(RIGHT, CENTER);
        
        
        
        this.displayOpponentBar();
        this.displayPlayerBar();
        
        this.displayRightArr();
        this.displayWrongArr();
        
        
        
        /*
        */
        this.displayPowerBarrArr();
        this.countDown();
        if (this.paused) {
            this.whenPaused();
        }
        popMatrix();
    };
    this.getQuestion = function() {
        var t = this.powerBarrArr;
        this.ans[0] = 0;
        for (var i = 0; i < 4; i++) {
            if (t[1] >= i) {
                this.vars[i] = this.rN();
                this.ans[0] += this.vars[i];
            } else {
                this.vars[i] = 0;
            }
        }
        
    };this.getQuestion();
    
    this.onWrong = function() {
        var t = "";
        
        for (var i = 0; i < this.vars.length; i++) {
            if (this.vars[i] !== 0) {
                t += this.vars[i];
                if (i < this.powerBarrArr[1]) {
                    t += " + ";
                } else {
                    t += " = ";
                }
            }
        }
        t += this.ans[0];
        this.wrongArr[0] = t;
        this.wrongArr[1] = 0;
        
    };
    this.recentRights = [];
    this.hitOpponent = function() {
        this.opponentHealth[0] -= this.powerBarrArr[0];
        if (this.opponentHealth[0] <= 0) {
            this.sceneDisplayArr[0] = 3;
        }
    };
    this.takeHitFromOpponent = function() {
        this.opponentAttackDamage = 1;
        
        this.opponentAttackDamage -= this.playerArmor;
        this.opponentAttackDamage = max(this.opponentAttackDamage, 0);
        
        this.playerHealth[0] -= this.opponentAttackDamage;
        if (this.playerHealth[0] <= 0) {
            this.sceneDisplayArr[0] = 2;
        }
        
    };
    this.countDown = function() {
        {
        noStroke();
        pushMatrix();
        translate(-40, -132);
        fill(199, 199, 199);
        rect(0, 0, 203, 36);
        rect(3, -14, 128, 40, 8);
        fill(0, 0, 0);
        textSize(10);
        text("Attack Bar", 0, -26);
        textSize(14);
        text(this.opponentAttackDamage + " DMG", 78, -2);
        rectMode(CORNER);
        fill(16, 166, 54);
        rect(-93, -3, 135, 12);
        
        fill(50, 250, 100);
        var t = this.attackSpeed;
        var t2 = t[0]/t[1];
        var t3 = t2 > 0.8;
        if (t3 && frameCount % 10 < 5) {
            fill(164, 227, 16);
        }
        rect(-93, -3, 135 * t2, 12);
        popMatrix();
        } // draw countdown
        
        if (this.explained) {
            if (!this.paused) {
                this.attackSpeed[0]++;
            }
        }
        if (this.attackSpeed[0] >= this.attackSpeed[1]) {
            this.attackSpeed[0] = 0;
            this.takeHitFromOpponent();
        }
    };
    this.onCorrect = function() {
        if (this.recentRights.length === 0) {
            for (var i = 0; i < this.cinamons.length; i++) {
                this.recentRights.push(i);
            }
        }
        
        this.flavor = floor(random(0, this.recentRights.length));
        this.numberPicked = this.recentRights[this.flavor];
        this.rightArr[0] = this.cinamons[this.numberPicked];
        this.recentRights.splice(this.flavor, 1);
        this.rightArr[1] = 0;
        this.barFallTimer = 0;
        this.increaseBar();
        this.hitOpponent();
    };
    this.inputAnswer = function() {
        var textAnswer = this.textInput[0] * 1.0;
        if (textAnswer === this.ans[0]) {
            this.onCorrect();
        } else {
            this.onWrong();
        }
        this.getQuestion();
        this.textInput[0] = "";
    };
    this.onBackspace = function() {
        this.textInput[0] = this.textInput[0].slice(0,-1);
    };
    this.keyPressChecks = function() {
        if (keyCode >= 48 && keyCode <= 57) {
        this.textInput[0] += String.fromCharCode(keyCode);
    } else if (keyCode >= 96 && keyCode <= 105) {
        this.textInput[0] += String.fromCharCode(keyCode - 48);
    } else if (keyCode === ENTER || keyCode === RETURN) {
        this.inputAnswer();
    } else if (keyCode === BACKSPACE) {
        this.onBackspace();
    }
    };
    
    this.leftSide = function() {
        pushMatrix();
        translate(200 - this.battleDrawArr[0], 300);
        fill(255, 0, 0);
        rect(0, 0, 200, 200);
        fill(0, 0, 0);
        textSize(100);
        text("BAT", 0, 0);
        popMatrix();
    };
    this.rightSide = function() {
        pushMatrix();
        translate(400 + this.battleDrawArr[0], 300);
        fill(255, 0, 0);
        rect(0, 0, 200, 200);
        fill(0, 0, 0);
        textSize(100);
        text("TLE", 0, 0);
        popMatrix();
    };
    this.displayIntro = function() {
        
        if (this.battleDrawArr[0] > 0) {
            this.battleDrawArr[0]-= 8;
        }
        if (this.battleDrawArr[0] <= 0) {
            if (this.battleDrawArr[1] >= 0) {
                
                this.battleDrawArr[1] -= 1;
                if (this.battleDrawArr[1] <= 0) {
                    this.battleDrawArr[0] = this.battleDrawArr[2];
                    this.battleDrawArr[1] = 100;
                    this.sceneDisplayArr[0] = 1;
                }
            }
        }
        
        background(0, 0, 0);
        this.leftSide();
        this.rightSide();
        rst();
    };
    
    
    this.victoryCountDown = [200, 200];
    this.displayVictory = function() {
        background(0, 0, 0);
        fill(255, 0, 0);
        text("Violence was the answer\nwhen it came to zombies!", 300, 200);
        //text(this.victoryCountDown, 300, 300);
        this.victoryCountDown[0]--;
        if (this.victoryCountDown[0] <= 0) {
            this.victoryCountDown[0] = this.victoryCountDown[1];
            this.sceneDisplayArr[0] = 4;
        }
    };
    this.displayLoss = function() {
        background(0, 0, 0);
        fill(255, 0, 0);
        text("You died by zombie bit.\n\nGame Over.", 300, 200);
    };
    this.resetValues = function() {
        this.sceneDisplayArr[0] = 0;
        
    };
    this.returningToScene = function() {
        this.resetValues();
        sT.change([2, 0]);
        
    };
    this.run = function() {
        background(0, 0, 0);
        if (this.sceneDisplayArr[0] === 0) {
            this.displayIntro();
        } else if (this.sceneDisplayArr[0] === 1) {
            this.displayQuestion();
        } else if (this.sceneDisplayArr[0] === 2) {
            this.displayLoss();
        } else if (this.sceneDisplayArr[0] === 3) {
            this.displayVictory();
        } else if (this.sceneDisplayArr[0] === 4) {
            this.returningToScene();
        }
    };
};
var zombee = new battleScene();
    
} // battle scene

{
    var hospital = function() {
        this.costPerPoint = 5;
        
        this.displayHealth = function(x, y) {
            pushMatrix();
            translate(x, y);
            fill(4, 128, 29);
            rect(0, -55, 180, 30);
            fill(255, 255, 255);
            rect(0, 0, 200, 80);
            fill(0, 0, 0);
            text("Health", 0, -30);
            var t = zombee.playerHealth;
            text(t[0] + " / " + t[1], 0, -10);
            var totalCost = (t[1] - t[0]) * this.costPerPoint;
            if (chocMarket.pennies >= totalCost) {
                text("Full Heal $" + totalCost, 0, 20);
            } else {
                var affordablePoints = floor(chocMarket.pennies/this.costPerPoint);
                
                text("Affordable $" + affordablePoints * this.costPerPoint, 0, 20);
            }
            fill(0, 255, 0);
            text("Cash", -72, -57);
            textAlign(RIGHT, CENTER);
            text("$" + chocMarket.pennies, 85, -57);
            fill(0);
            text("Cost\nPer\nPoint", 97, -12);
            fill(5, 31, 133);
            text("$ " + this.costPerPoint, 93, 28);
            rst();
            popMatrix();
        };
        this.healUp = function() {
            var t = zombee.playerHealth;
            var pointsMissing = t[1] - t[0];
            var totalCost = this.costPerPoint * pointsMissing;
            var affordablePoints = floor(chocMarket.pennies/this.costPerPoint);
            
            if (chocMarket.pennies >= totalCost) {
                chocMarket.pennies -= totalCost;
                zombee.playerHealth[0] += pointsMissing;
                
            } else {
                var affordableCost = affordablePoints * this.costPerPoint;
                chocMarket.pennies -= affordableCost;
                zombee.playerHealth[0] += affordablePoints;
                
            }
            
            
        };
        
        this.draw = function() {
            background(0, 0, 0);
            this.displayHealth(120, 80);
            
        };
        this.run = function() {
            this.draw();
        };
    }; var stGodsMemorial = new hospital();
} // hospital scene



chocMarket.newDay = function() {
    if (chocMarket.days[0] < chocMarket.days[1]) {
        chocMarket.days[0]++;
        // possible hint given for tomorrow
        createTomorrowsEvents();
        
        
        free.getNewPrices();
        
        // if debt add more debt
        if (chocMarket.debt > 0) {
            var interest = round(chocMarket.debt * 0.1);
            chocMarket.debt += interest;
        }
        
        firstHonest.addInterestToAccount();
        
        var battleRatio = 0.1;
        if (random(1) < battleRatio && battleReset[0] === 0) {
            sT.change([3, 0]);
            battleReset[0] = battleReset[1];
        } else {
            sT.change([2, 0]);
            if (battleReset[0] > 0) {
                battleReset[0] = round(battleReset[0]-1);
            }
        }
        
    } else {
        // game is over
        sT.change([4, 0]);
    }
};


{
var resetDays = function() {
    chocMarket.days[0] = 0;
    createTomorrowsEvents();
    createTomorrowsEvents();
    free.getNewPrices();
};
var resetUpgradesFunction = function() {
    
};
var resetInventory = function() {
    var forgetPrices = false;
    for (var i = 0; i < free.candies.length; i++) {
        var t = free.candies[i];
        if (forgetPrices) {
            t.rememberPrices = [99999999, 0];
            t.currentAmount = 0;
        }
    }
    if (resetUpgrades) {
        resetUpgradesFunction();
    }
    
};
var resetBank = function() {
    chocMarket.debt = 0;
    chocMarket.pennies = 0;
    firstHonest.account = 0;
    firstHonest.bonusMoney = 0;
};
var resetBattle = function() {
    zombee.getNewHealth();
    zombee.this.playerHealth[0] = this.playerHealth[1];
};
var resetGame = function() {
    resetDays();
    resetFence();
    resetBank();
    firstHonest.takeLoan();
    resetBattle();
};
} // resets

var addNumberButton = function(i) {
    {
        buttons.push(
        new button([3, 0], [30 + i * 60, 450], [i, 14], 
        [50, 50], 
        function() {
            zombee.textInput[0] += i;
        }));
    } // scene 3-0 battle buttons
};
var addButtons = function() {
    {
    buttons.push(new button([0, 1], [width/2, height/1.1], ["Start", 14], [60, 30], function() {
    gateLatch[2] = true;
    sT.change([1, 0]);
}));
    
    buttons.push(
        new button([2, 0], [140, 25], ["Next Day", 14], 
        [70, 30], 
        function() {
            
            chocMarket.newDay();
        }));
    
    buttons.push(new button([1, 0], [width/2, height/1.1], ["Next", 14], [80, 40], function() {sT.change([1, 1]);}));
        
    buttons.push(new button([1, 1], [width/2, height/1.1], ["Next", 14], [80, 40], function() {
            chocMarket.days[1] = gameLengths[gameLengthChoice];
            sT.change([2, 0]);
            
        }));
    } // scene 1-0 start button
    
    {
    buttons.push(
        new button([2, 0], [550, 240], ["Market", 14], [90, 60], 
        function() {
            sT.change([2, 1]);
            
        }));
    
    buttons.push(
        new button([2, 0], [450, 240], ["Upgrade\nShop", 14], [90, 60], 
        function() {
            sT.change([2, 2]);
        }));
    
    
    buttons.push(
        new button([2, 0], [350, 240], ["Inventory", 14], [90, 60], 
        function() {
            sT.change([2, 3]);
            
        }));
        
    buttons.push(
        new button([2, 0], [250, 240], ["Bank", 14], [90, 60], 
        function() {
            sT.change([2, 4]);
            
        }));
    
    buttons.push(
        new button([2, 0], [150, 240], ["Highscore", 14], [90, 60], 
        function() {
            sT.change([2, 5]);
            
        }));
    
    buttons.push(
        new button([2, 0], [50, 240], ["Hospital", 14], [90, 60], 
        function() {
            sT.change([2, 6]);
            
        }));
    
    
    } // scene 2 - 0 game buttons
    
    {
    buttons.push(
        new button([2, 4], [100, 310], ["Withdraw\nBonus", 14], [90, 60], 
        function() {
            firstHonest.withdrawBonusMoney();
        }));
    
    buttons.push(
        new button([2, 4], [500, 310], ["Repay\nDebt", 14], [90, 60], 
        function() {
            firstHonest.repayDebt();
        }));
    
    buttons.push(
        new button([2, 4], [400, 310], ["Deposit\nMoney", 14], [90, 60], 
        function() {
            firstHonest.depositMoneyIntoAccount();
        }));
    
    buttons.push(
        new button([2, 4], [300, 310], ["Withdraw\nMoney", 14], [90, 60], 
        function() {
            firstHonest.withdrawAccount();
        }));
    
    buttons.push(
        new button([2, 4], [200, 310], ["Take new\nLoan", 14], [90, 60], 
        function() {
            firstHonest.takeLoan();
        }));
    
    } // scene 2 - 1 bank buttons
    
    {
        buttons.push(
        new button([2, 5], [190, 500], ["Start A Whole\nNew Game", 14], 
        [150, 70], 
        function() {
            sT.change([0, 0]);
            resetGame();
        }));
        
        buttons.push(
        new button([2, 5], [410, 500], ["Go Back to Game", 14], 
        [150, 70], 
        function() {
            sT.change([2, 0]);
        }));
        
        buttons.push(
        new button([2, 5], [484, 165], [">", 14], 
        [30, 30], 
        function() {
            var t = highScoreSystem;
            var t2 = t.currentDisplayScoreValue + 1;
            var t3 = t.allScoreNames.length-1;
            t.currentDisplayScoreValue ++;
            if (t2 > t3) {
                t.currentDisplayScoreValue = 0;
            }
        }));
        
        buttons.push(
        new button([2, 5], [115, 165], ["<", 14], 
        [30, 30], 
        function() {
            var t = highScoreSystem;
            var t2 = t.currentDisplayScoreValue - 1;
            var t3 = t.allScoreNames.length;
            t.currentDisplayScoreValue --;
            if (t2 < 0) {
                t.currentDisplayScoreValue = t3-1;
            }
        }));
        
        
    } // scene 2 - 5 highscore buttons
    
    for (var i = 0; i < 4; i++) {
        addBackButton(1 + i);
    }
    
    addBackButton(6);
    
    {
        buttons.push(
        new button([2, 6], [115, 150], ["Heal", 14], 
        [150, 50], 
        function() {
            stGodsMemorial.healUp();
        }));
    } // scene 2-6 hospital buttons
    
    
    {
        for (var i = 0; i < 10; i++) {
            addNumberButton(0 + i);
        }
        
        buttons.push(
        new button([3, 0], [500, 520], ["Enter", 14], 
        [150, 50], 
        function() {
            zombee.inputAnswer();
        }));
        
        buttons.push(
        new button([3, 0], [100, 520], ["Delete", 14], 
        [150, 50], 
        function() {
            zombee.onBackspace();
        }));
        
        buttons.push(
        new button([3, 0], [300, 520], ["Pause", 14], 
        [150, 50], 
        function() {
            zombee.paused = !zombee.paused;
        }));
        
        
    } // scene 3-0 battle buttons
    
    {
        buttons.push(
        new button([4, 0], [300, 50], ["Restart", 14], 
        [150, 50], 
        function() {
            resetGame();
            sT.change([0, 0]);
        }));
    } // scene 2-6 hospital buttons
    
    
    chocMarket.create();
};

addButtons();

keyPressed = function() {
    // println(keyCode);
    keys[keyCode] = true;
    if (scene[0] === 3 && zombee.sceneDisplayArr[0] === 1) {
        if (zombee.explained) {
            zombee.keyPressChecks();
        } else {
            zombee.explained = true;
            
        }
    }
};
keyReleased = function() {
    keys[keyCode] = false;
};












































