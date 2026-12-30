/************************
BIGGEST GAME I'VE MADE YET!!!!!!!! 
+10,000 lines of code!
Use keys W,A,S,D to move
    leftClick will fire
    and right Click will switch whats in your hand

I hope you guys enjoy!




p.s. stay tuned for updates, u can post a period in the chat string labeled UPDATE NOTIFICATION to do so.


Please don't forget to subscribe to me if you enjoy the game!
    
    link to my subpage ==> https://www.khanacademy.org/computer-programming/teacons-subpage/4683270402818048


The first time the game loads, you may want to click restart, other wise the mine won't work! just a huge bug that I don't know how to fix.
******************************/
/**
 * started march 18th 2021
 * released august 24th 2021
 * 
**/





var Ascale = 2/3;
var mScale = 5/6;
var scene = 0;
var rows = 9;
var columns = 9;
var correction = 0;
/*********************
 * 
 * Logo variables
 * 
**********************/


/*******************
 * 
 * Game Variables 
 * 
*******************/
var mineMaxHealth = rows*columns*80;
var mineHealth = mineMaxHealth;
var currencys = [];
var people = [];
var blocks = [];
var lava = [];
var centers = [];
var playerLives = 3;
var mineTrembleX = 0; 
var mineTrembleY = 0;
var deathFade = 0;
var activationKey;
var mineShots = [];
var inputs = [];
var masterX = -floor(rows/2)*50 + 325;
var masterY = 300;
var mxspd = 0;
var myspd = 0;
var centerDirection;
var distanceFromCenter;
var returnToCenterX;
var returnToCenterY;

var toolSelection = [];
var weaponSelection = [];
var gadgetSelection = [];
var SapphireBlock;
var AmethystBlock;
var EmeraldBlock;
var RubyBlock;
var GoldBlock;
var DirtBlock;
var Stone;
var BedRock;


var padButtons = [];




var blocktypes = [SapphireBlock, AmethystBlock, EmeraldBlock, RubyBlock, GoldBlock, GoldBlock, DirtBlock, Stone];
var spawnNum = 5;
var spawnTypes = ["Mole", "Bug", "Lava", "Spider"];
//var spawnTypes = ["Bug"];


var MaxBatteryPower = 1000;
var batteryPower = MaxBatteryPower;
var batteryLv = 1;
var playerInventory = [[], [], [], []];
var PlayerItems = [];
var time = 0;
var mineLv = 1;
/****************
 * Currencies * 
****************/
var xp = 0;
var blueGems = 0;
var greenGems = 0;
var purpleGems = 0;
var redGems = 0;
var gold = 0;

var relicCount = 0;

var totalBlueGems = 0;
var totalGreenGems = 0;
var totalPurpleGems = 0;
var totalRedGems = 0;
var totalGold = 50;

var boosts = [];
/*******************
 * 
 * Menu Variables
 * 
*******************/
var notices = [];
var randomColor = [];
var randSizex = [];
var randSizey = [];
var randomX = [];
var randomY = [];
var randomGrain = [];
var swing = 0;
var speed = 4;
for(var i = 0; i < 50; i++) {
    randomColor.push(random(-20, 20));
    randSizex.push(random(25, 75));
    randSizey.push(random(25, 75));
    randomX.push(random(100));
    randomY.push(random(-200, 200));
}
for(var i = 0; i < 100; i++) {
    randomGrain.push(random(25, 100));
}
var fade = 0;
var rockX = [];
var rockY = [];
var rockSize = [];
var rockSpeed = [];
var x;
var y;
var achievements = [];

/*******************
 * 
 * mine selcetion Variables
 * 
*******************/
var page = 0;
var gadgetNum = 1;
var slideWeapons = 0;
var slideTools = 0;
var slideGadgets = 0;
var moveWeapons = 0;
var moveTools = 0;
var moveGadgets = 0;
var effects = [];
var lightning  = [0];
/*******************
 * 
 * shop Variables
 * 
*******************/
var items = [[], [], []];
var altGadget = [];
var costBoxs = [[], [], []];
var rentBoxs = [[],[],[], []];
var RentButtons = [[],[],[], []];
var BuyButtons = [[], [], []];
var shopPage = 0;
/*****/
var itemClass = 0;
/****/
var itemNum = 0;
var ripSpotX = [];
var ripSpotY = [];
for(var i = 0; i < 1000; i++) {
    ripSpotX.push(random(-5, 5));
    ripSpotY.push(random(-5, 5));
    
}

for(var i = 0; i < 39; i++) {
    blocktypes.push(Stone);
}
for(var i = 10; i < 19; i++) {
    blocktypes.push(DirtBlock);
}

var romanHelmetColor = [];
for(var i = 0; i < 160; i++) {
    romanHelmetColor.push(random(175, 225));
}

var totalRelics = [];

imageMode(CENTER);
var imgs = [[], [], []];
var timer = 0;
var frames = 0;
var minePage = 0;
var images2load = [
    {
    width: 100,
    height: 100,
    img: function(time){
    background(0, 0);
    var m = time*3.6*2;
    rectMode(CENTER);
    pushMatrix();
    translate(50, 45);
    rotate(0);
    scale(1);
    noStroke();
    for(var i = 0; i < 10; i++) {
        fill(255, 100, 100);
        triangle(-5, -20, 5, -20, 0, -35);
    }
    for(var i = 0; i < 5; i++) {
        pushMatrix();
        translate(0, -33);
        rotate(i*18 - 40);
        stroke(255, 50, 50);
        line(-10, 0, 10, 0);
        popMatrix();
    }
    
    for(var j = -1; j < 2; j++) {
            if(j === 0) {
                continue;
            }
            noStroke();
        for(var i = 0; i < 10; i++) {
            fill(150 - i*10, 75 - i*5, 0);
            pushMatrix();
            if(j === 1) {
                translate(10*j, sin(m/2*j)*5);
                rotate(20*j + sin(m/2*j)*5*j);
            } else {
                translate(10*j, cos(m/2*j)*5);
                rotate(20*j + cos(m/2*j)*10*j);
            }
            ellipse(j*i/3, -i/2 - 15, 15 - i, 30 - i*2);
            popMatrix();
            
            pushMatrix();
            if(j === 1) {
                translate(10*j, cos(m/2*j)*5 + 15);
                rotate(20*j + cos(m/2*j)*5*j + 150);
            } else {
                translate(10*j, sin(m/2*j)*5 + 15);
                rotate(20*j + sin(m/2*j)*10*j - 150);
            }
            ellipse(j*i/3, -i/2 - 15, 15 - i, 30 - i*2);
            popMatrix();
            
        }
    }
    for(var i = 0; i < 5; i++) {
        pushMatrix();
        fill(255 - i*10, 100, 100);
        rotate(cos(m/2 + i*50)*(i*2));
        rect(0, i*5 + 30, 8 - i, 7);
        popMatrix();
    }
    for(var i = 0; i < 10; i++) {
        noStroke();
        fill(150 - i*10, 75 - i*5, 0);
        ellipse(0, i/2 + 10, 30 - i*2, 40 - i/2);
        ellipse(0, -10, 20 - i*2, 30);
        
        
    }
    for(var j = -1; j < 2; j++) {
        if(j === 0) {
            continue;
        }
        for(var i = 0; i < 5; i++) {
            noStroke();
            if(true) {
                fill(i*51, 0, 0);
            } else {
                fill(i*51);
            }
            ellipse(j*i/3 + 5*j, -20, 5 - i, 10 - i*2);
        }
    }
    popMatrix();
     },},
    {
    width: 120,//Width of the image
    height: 120,//Height of the image
    img: function(time){
        background(0,0);
        var m = time*3.6*4;
        rectMode(CENTER);
        pushMatrix();
        translate(60, 35);
        rotate(0);
        scale(2);
        fill(50);
        ellipse(0, 0, 20, 30);
        for(var i = 0; i < 2; i++) {
            for(var j = 0; j < 10; j++) {
                noStroke();
                fill(j*25 + random(-50, 50), 0, 0);
                ellipse(-7 + 14*i, -10, 10 - j, 5 - j/2);
            }
        }
        for(var i = 0; i < 5; i++) {
            pushMatrix();
            fill(75 - i*10);
            rotate(sin(m/2 - i*36)*(20-i));
            for(var j = -1; j < 2; j++) {
                strokeWeight(2);
                stroke(150 - i*10, 0, 0);
                line(0, i*8, (-20 + i*4)*j, i*8);
            }
            noStroke();
            rect(0, i*(8), 25 - i*5, 10, 10);
            popMatrix();
        }
        popMatrix();
         },//For loading one image
},
    {
    width: 80,
    height: 80,
    img: function(time){
    background(200, 0);
    var m = time*3.6*2;
    pushMatrix();
    translate(40, 40);
    
    scale(1/2);
    rotate(-90 + cos(m/2)*8 + 90);
    for(var i = 0; i < 10; i++) {
        if(i === 0 || i === 5) {
            continue;
        }
        pushMatrix();
        translate(0, 0);
        rotate(-20 + i*40 + cos(m/2 + i*90)*10 + 180);
        for(var j = -2; j < 3; j++) {
            stroke(20 + j*10);
            pushMatrix();
            rotate(sin(m/2)*20);
            line(j, 0, j, 30);
            
            if(i < 3 || i > 4 && i < 8) {
                line(j, 30, j + 10, 60 + cos(m/2 + i*90)*10);
            } else {
                line(j, 30, j - 10, 60 + sin(m/2 + i*90)*10);
            }
            popMatrix();
        }
        
        popMatrix();
    }
    for(var j = -1; j < 2; j++) {
        if(j === 0) {
            continue;
        }
        for(var i = 0; i < 5; i++) {
            fill(i*50);
            noStroke();
            pushMatrix();
            rotate(tan(m/5*j)/2);
            ellipse(j*5, -20, 10-i*2, 20-i*3);
            popMatrix();
        }
    }
    noStroke();
    for(var i = 0; i < 20; i++) {
        fill(i*5);
        ellipse(i/4, -5 + i/4, 30 - i*3/2, 40 - i*2);
        ellipse(i/4, i/2 + 25, 40 - i*2, 45 - i*2);
    }
    for(var j = -1; j < 2; j++) {
            for(var k = 0; k < 5; k++) {
                fill(k*50, 0, 0);
                ellipse(j*8 + k/2*j, abs(j*3) - 18, 5 + abs(5*j) - k*2, 5 + abs(j*5) - k*2);
            }
        }
    
    popMatrix();
     },
    },
    
     

];
var blockImages2load = [
    {width: 50,
    height: 50,
    img: function() {
        background(100, 50, 25);
        fill(100, 50, 25);
        rect(0, 0, 50, 50);
        noStroke();
        rectMode(CENTER);
        for(var i = 0; i < 10; i++) {
            for(var j = 0; j < 10; j++) {
                var randColor = random(50, 150);
                var randSize = round(random(10));
                stroke(randColor, randColor/2, randColor/4);
                fill(randColor, randColor/2, randColor/4);
                strokeWeight(randSize);
                rect(i*randSize, j*randSize, randSize, randSize, 100/(randSize+1));
            }
        }
    },
    },//dirt
    {width: 50,
    height: 50,
    img: function() {
        background(0);
        fill(100);
        noStroke();
        rect(25, 25, 50, 50);
        rectMode(CENTER);
        for(var i = 0; i < 10; i++) {
            for(var j = 0; j < 10; j++) {
                var randColor = random(50, 150);
                var randSize = round(random(10));
                stroke(randColor);
                fill(randColor);
                strokeWeight(randSize);
                rect(i*randSize, j*randSize, randSize, randSize);
            }
        }
    },
    },//stone
    {width: 50,
    height: 50,
    img: function() {
        background(0);
        fill(50);
        noStroke();
        rect(25, 25, 50, 50);
        
        rectMode(CENTER);
        for(var i = 0; i < 10; i++) {
            for(var j = 0; j < 10; j++) {
                var randColor = random(50, 150);
                var randSize = round(random(10));
                stroke(randColor*3/7);
                fill(randColor*3/7);
                strokeWeight(randSize);
                rect(i*randSize, j*randSize, randSize, randSize);
            }
        }
    },
    },//bedrock
    {width: 50,
    height: 50,
    img: function() {
        background(0);
        fill(250, 250, 0);
        noStroke();
        rect(25, 25, 50, 50);
        
        rectMode(CENTER);
        for(var i = 0; i < 10; i++) {
            for(var j = 0; j < 10; j++) {
                var randColor = random(50, 150);
                var randSize = round(random(10));
                stroke(randColor);
                fill(randColor);
                if(random(1) < 0.2) {
                    fill(randColor*2, randColor*3/2, 0);
                    stroke(randColor*2, randColor*3/2, 0);
                }
                
                
                strokeWeight(randSize);
                rect(i*randSize, j*randSize, randSize, randSize, 100/(randSize+1));
            }
        }
    },
    },//gold
    {width: 50,
    height: 50,
    img: function() {
        background(0);
        fill(200, 0, 0);
        noStroke();
        rect(25, 25, 50, 50);
        
        rectMode(CENTER);
        for(var i = 0; i < 10; i++) {
            for(var j = 0; j < 10; j++) {
                var randColor = random(50, 150);
                var randSize = round(random(10));
                stroke(randColor);
                fill(randColor);
                if(random(1) < 0.1) {
                    //fill(randColor*3/2, 0, 0);
                    //stroke(randColor*3/2, 0, 0);
                }
                
                
                strokeWeight(randSize);
                rect(i*randSize, j*randSize, randSize, randSize, 100/(randSize+1));
            }
        }
    },
    },//ruby 
    {width: 50,
    height: 50,
    img: function() {
        background(0);
        fill(0, 200, 0);
        noStroke();
        rect(25, 25, 50, 50);
        
        rectMode(CENTER);
        for(var i = 0; i < 10; i++) {
            for(var j = 0; j < 10; j++) {
                var randColor = random(50, 150);
                var randSize = round(random(10));
                stroke(randColor);
                fill(randColor);
                if(random(1) < 0.2) {
                    fill(0, randColor*3/2, 0);
                    stroke(0, randColor*3/2, 0);
                }
                
                
                strokeWeight(randSize);
                rect(i*randSize, j*randSize, randSize, randSize, 100/(randSize+1));
            }
        }
    },
    },//emerald
    {width: 50,
    height: 50,
    img: function() {
        background(0);
        fill(200, 0, 200);
        noStroke();
        rect(25, 25, 50, 50);
        
        rectMode(CENTER);
        for(var i = 0; i < 10; i++) {
            for(var j = 0; j < 10; j++) {
                var randColor = random(50, 150);
                var randSize = round(random(10));
                stroke(randColor);
                fill(randColor);
                if(random(1) < 0.2) {
                    fill(randColor*3/2, 0, randColor*3/2);
                    stroke(randColor*3/2, 0, randColor*3/2);
                }
                
                
                strokeWeight(randSize);
                rect(i*randSize, j*randSize, randSize, randSize, 100/(randSize+1));
            }
        }
    },
    },//amethyst
    {width: 50,
    height: 50,
    img: function() {
        background(0);
        fill(0, 0, 200);
        noStroke();
        rect(25, 25, 50, 50);
        
        rectMode(CENTER);
        for(var i = 0; i < 10; i++) {
            for(var j = 0; j < 10; j++) {
                var randColor = random(50, 150);
                var randSize = round(random(10));
                stroke(randColor);
                fill(randColor);
                if(random(1) < 0.2) {
                    fill(0, 0, randColor*3/2);
                    stroke(0, 0, randColor*3/2);
                }
                
                
                strokeWeight(randSize);
                rect(i*randSize, j*randSize, randSize, randSize, 100/(randSize+1));
            }
        }
    },
    },//sappphire
    {width: 200,
    height: 100,
    img: function() {
        background(75);
        for(var i = 0; i < 100; i++) {
            for(var j = 0; j < 50; j++) {
                if(i > 0 && i < 99 && j > 0 && j < 49) {
                    continue;
                }
                stroke(cos(i + j)*50 + 155);
                fill(255);
                strokeWeight(10);
                point(i*2, j*2);
            }
        }
        for(var i = 0; i < 9; i++) {
            noStroke();
            for(var j = 0; j < 10; j ++) {
                fill(100 + j*10);
                ellipse(15 + i*21, 15, 10 - j, 10 - j);        
            }
        }
        for(var i = 0; i < 9; i++) {
            noStroke();
            for(var j = 0; j < 10; j ++) {
                fill(100 + j*10);
                ellipse(15 + i*21, -15 + 100, 10 - j, 10 - j);        
            }
        }
        for(var i = 0; i < 3; i++) {
            noStroke();
            for(var j = 0; j < 10; j ++) {
                fill(100 + j*10);
                ellipse(15, 30 + 18*i, 10 - j, 10 - j);        
            }
        }
        for(var i = 0; i < 3; i++) {
            noStroke();
            for(var j = 0; j < 10; j ++) {
                fill(100 + j*10);
                ellipse(200 - 17, 32 + 18*i, 10 - j, 10 - j);        
            }
        }
    },
    },//buttons
    {width: 150,
    height: 200,
    img: function() {
        background(75);
        for(var i = 0; i < 150; i++) {
            for(var j = 0; j < 200; j++) {
                strokeWeight(1);
                stroke(0, sin(i + j)*100 + 150, 0);
                point(i, j);
            }
        }
        for(var i = 0; i < 150; i++) {
            for(var j = 0; j < 200; j++) {
                if(i > 0 && i < 149 && j > 0 && j < 199) {
                    continue;
                }
                strokeWeight(20);
                stroke(sin(i + j)*100 + 150);
                point(i, j);
            }
        }
        
    },
    },//owned box
    {width: 150,
    height: 200,
    img: function() {
        background(75);
        for(var i = 0; i < 150; i++) {
            for(var j = 0; j < 200; j++) {
                strokeWeight(1);
                stroke(0, sin(i+j)*100 + 150, sin(i + j)*100 + 150);
                point(i, j);
            }
        }
        for(var i = 0; i < 150; i++) {
            for(var j = 0; j < 200; j++) {
                if(i > 0 && i < 149 && j > 0 && j < 199) {
                    continue;
                }
                strokeWeight(20);
                stroke(sin(i + j)*100 + 150);
                point(i, j);
            }
        }
        
    },
    },//notowned box
    {width: 600,
    height: 600,
    img: function() {
        background(0, 0);
        for(var i = 0; i < 100; i ++) {
            for(var j = 0; j < 100; j++) {
                var density = dist(300, 300, i*6, j*6)*2/3;
                fill(0, density);
                noStroke();
                rect(i*6 + 3, j*6 + 3, 6, 6);
            }
        }
    },
    }, // atmoshpere
    {width: 200,
    height: 200,
    img: function() {
        background(0, 0);
        for(var i = 0; i < 100; i ++) {
            for(var j = 0; j < 100; j++) {
                if(dist(100, 100, i*2, j*2) >= 100) {
                    continue;
                }
                stroke(cos(i*2 + j*2 + 175)*50 + 150);
                strokeWeight(4);
                point(i*2, j*2);
            }
        }
        for(var i = 0; i < 20; i++){
            for(var j = 0; j < 5; j++) {
                fill(j*40 + 50);
                noStroke();
                ellipse(cos(i*18)*90 + 100, sin(i*18)*90 + 100, 10 - j*2, 10 - j*2);
            }
        }
    },
    }
    ];
var load = function(){
    background(0);
    for(var j = 0; j < images2load.length; j++) {    
        for(var i = 0; i < 100; i++) {
            images2load[j].img(i);
            imgs[j].push(get(0,0,images2load[j].width,images2load[j].height));
        }
    }
    for(var i = 0; i < blockImages2load.length; i++) {
        blockImages2load[i].img();
        imgs.push(get(0,0, blockImages2load[i].width, blockImages2load[i].height));
    }
        
    scene++;
};



keyPressed = function() {
    inputs[keyCode] = true;
};
keyReleased = function() {
    inputs[keyCode] = false;
};
var clicked = false;
mouseClicked = function() {
    clicked = true;
};

Array.prototype.move = function(from, to) {
    this.splice(to, 0, this.splice(from, 1)[0]);
};
Array.prototype.replace = function(where, add) {
    this.splice(where, 1, add);
};

var compare = function(a, b) {
    if(a.currentNum/a.numReq > b.currentNum/b.numReq) {
        return -1;
    }
    if(a.currentNum/a.numReq < b.currentNum/b.numReq) {
        return 1;
    }
    return 0;
};

var notice = function(x, y, num, scene, button) {
    this.x = x;
    this.y = y;
    this.num = num;
    this.scene = scene;
    this.attachedTo = button;
    this.new = true;
};
notice.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    scale(1/2);
    strokeWeight(5);
    stroke(255, 50, 0);
    fill(255, 150, 0);
    ellipse(0, 0, 30, 35);
    fill(200 + 100*cos(frameCount*5), 0, 0);
    textSize(30);
    pushMatrix();
    scale(1 + cos(frameCount*5)/2);
    text(this.num, 0, 0);
    popMatrix();
    popMatrix();
    if(this.attachedTo.mouseIsInside() && mouseIsPressed) {
        this.new = false;
    }
};

var Button = function(config) {
    this.x = config.x;
    this.y = config.y;
    this.type = config.type || "turner";
    this.width = config.width || 80;
    this.height = config.height || 50;
    this.label = config.label;
    this.onClick = config.onClick || function() {};
    this.scene = config.scene;
    this.color = config.color || color(150);
    this.buy = config.buy || function() {
        return true;
    };
    this.image = function() {
        image(imgs[11], this.x, this.y, this.width, this.height);
        };
    this.cost = config. cost || 0;
    this.costScreen = config.costScreen || function() {};
    this.notify = false;
    this.checkForNotification = config.checkForNotification || function() {};
};
Button.prototype.notice = function() {
    pushMatrix();
    translate(this.x + this.width/2*cos(-45), this.y - this.height/2*cos(-45));
    scale(1/2);
    strokeWeight(5);
    stroke(255, 50, 0);
    fill(255, 150, 0);
    ellipse(0, 0, 30, 35);
    fill(200 + 100*cos(frameCount*5), 0, 0);
    textSize(30);
    pushMatrix();
    scale(1 + cos(frameCount*5)/2);
    text("!", 0, 0);
    popMatrix();
    popMatrix();
};
Button.prototype.draw = function() {
    this.image();
    if(this.mouseIsInside()) {
        fill(255);

    } else {
        fill(this.color);

    }
    if(this.checkForNotification()) {
        this.notify = true;
    }
    
    textAlign(CENTER, CENTER);
    textSize(20);
    text(this.label, this.x, this.y);
    if(this.mouseIsInside()) {
        if(this.type === "spend") {
                this.costScreen();
        }
    }
    rectMode(CENTER);
    if(this.notify) {
        this.notice();
    }
};
Button.prototype.mouseIsInside = function() {
    return mouseX > this.x - this.width/2 &&
           mouseX < this.x + this.width/2 &&
           mouseY > this.y - this.height/2 &&
           mouseY < this.y + this.height/2 &&
           this.scene === scene;
};
Button.prototype.handleMouseClicked = function() {
    if(this.mouseIsInside() && this.buy()) {
        this.onClick();
        this.notify = false;
    }
};

var BuyButton = function(config) {
    this.item = config.item;
    this.x = this.item.buttonX;
    this.y = this.item.buttonY;
    this.width = 50;
    this.height = 30;
    this.label = "Buy";
    this.num = config.num;
    
    this.onClick = this.item.buy;
    this.scene = this.item.scene;
    this.color = config.color || color(150);
    this.goldCost = this.item.goldCost;
    this.redGemCost = this.item.redGemCost;
    this.greenGemCost = this.item.greenGemCost;
    this.purpleGemCost = this.item.purpleGemCost;
    this.blueGemCost = this.item.blueGemCost;
    this.reqLevel = this.item.reqLevel;
    this.owned= false;
    this.type = this.item.item.type;
    this.cost = [[this.goldCost, "Gold - "], [this.redGemCost, "Ruby - "], [this.greenGemCost, "Emerald - "], [this.purpleGemCost, "Amethyst - "], [this.blueGemCost, "Sapphire - "], [this.reqLevel, "Lv: "]];
    this.image = function() {
        image(imgs[11], this.x, this.y, this.width, this.height);
        };
};
BuyButton.prototype.mouseIsInside = function() {
    return mouseX > this.x - this.width/2 &&
           mouseX < this.x + this.width/2 &&
           mouseY > this.y - this.height/2 &&
           mouseY < this.y + this.height/2 &&
           this.scene === scene;
};
BuyButton.prototype.checkForBuying = function() {
    return totalGold >= this.goldCost &&
           totalBlueGems >= this.blueGemCost &&
           totalGreenGems >= this.greenGemCost &&
           totalPurpleGems >= this.purpleGemCost &&
           totalRedGems >= this.redGemCost &&
           this.owned === false;
};
BuyButton.prototype.handleMouseClicked = function() {
    if(this.checkForBuying() && this.mouseIsInside()) {
        this.onClick();
        this.item.owned = true;
    }
};
BuyButton.prototype.draw = function() {
    this.image();
    if(this.checkForBuying()) {
        fill(0, 255, 0);
    } else {
        fill(this.color);
    }
    rectMode(CENTER);
    stroke(100, 0, 0);
    
    textAlign(CENTER, CENTER);
    textSize(20);
    text(this.label, this.x, this.y);
    if(this.mouseIsInside()) {
        fill(100, 100);
        rectMode(CORNER);
        rect(mouseX, mouseY, 100, 60); 
        for(var j = 0; j < this.cost.length; j++) {
            
            fill(255);
            textSize(10);
            textAlign(LEFT, TOP);
            text(this.cost[j][1] + this.cost[j][0], mouseX + 20, mouseY + j*10);
            textSize(20);

        }
    }
};

var PadButton = function(config) {
    this.x = config.x;
    this.y = config.y;
    this.width = config.width || 50;
    this.height = config.height || 50;
    this.label = config.label;
    this.onClick = config.onClick || function() {};
    this.scene = config.scene;
    this.color = config.color || color(150);
    this.time = 0;
};
PadButton.prototype.draw = function() {
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    strokeWeight(2);
    stroke(this.time*5);
    for(var i = -5; i < 6; i++) {
        fill(97, 58, 10);
        rect(this.x + i*5, this.y, this.width/10, this.height);
    }
    noFill();
    ellipse(this.x, this.y + 10, 20, 20);
    fill(100);
    ellipse(this.x, this.y + (this.height/2)*3/4, 5, 5);

    fill(255, 0, 0, 255 - this.time*10);
    textSize(20);
    text(this.label, this.x, this.y - 10);
};
PadButton.prototype.checkForPlayer = function() {
    return people[0].x < this.x + this.width/2 &&
           people[0].x > this.x - this.width/2 &&
           people[0].y < this.y + this.height/2 &&
           people[0].y > this.y - this.height/2;
};
PadButton.prototype.activate = function() {
    if(this.checkForPlayer()) {
        this.time++;
    } else {
        this.time = 0;
    }
    if(this.time > 40) {
        this.onClick();
    }
};
PadButton.prototype.update = function() {
    this.draw();
    this.activate();
    this.x -= mxspd;
    this.y -= myspd;
};

var BoostPads = function(x, y, type) {
    this.x  = x;
    this.y = y;
    this.active = true;
    this.time = 200;
    this.reload = 600;
    this.type = type;
    this.size = 50;
};
BoostPads.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    strokeWeight(1);
    var m = millis();
    rectMode(CENTER);
    fill(0, sin(m/5)*100 + 150, 0);
    rect(0, 0, this.size, this.size);
    fill(255, 255, 0);
    textAlign(CENTER, CENTER);
    textSize(16);
    text(this.type + "\nBoost", 0, 0);
    noFill();
    strokeWeight(3);
    if(this.time > 0) {
        stroke(0, 255, 255);
        arc(0, 0, 50, 50, 0, 360*this.time/200);
    } else {
        stroke(255, 0, 0);
        arc(0, 0, 50, 50, 0, 360 - 360*this.reload/600);
    }
    popMatrix();
};
BoostPads.prototype.checkForPlayer = function() {
    return people[0].x < this.x + this.size/2 &&
           people[0].x > this.x - this.size/2 &&
           people[0].y < this.y + this.size/2 &&
           people[0].y > this.y - this.size/2;
};
BoostPads.prototype.effect = function() {
    if(this.type === "Health" && this.time > 0 && this.checkForPlayer()) {
        people[0].health++;
        this.time--;
    }
    if(this.type === "Power" && this.time > 0 && this.checkForPlayer()) {
        batteryPower++;
        this.time--;
    }
};
BoostPads.prototype.regenerate = function() {
    if(this.time <= 0) {
        this.reload--;
    }
    if(this.reload <= 0) {
        this.time = 200;
        this.reload = 600;
    }
};
BoostPads.prototype.update = function() {
    this.draw();
    this.effect();
    this.regenerate();
    this.x -= mxspd;
    this.y -= myspd;
};


var CircleButton = function(config) {  
    this.x = config.x;
    this.y = config.y;
    this.radius = config.radius || 75;
    this.onClick = config.onClick || function() {};
    this.scene = config.scene;
    this.draw = config.draw;
    this.notify = false;
    this.checkForNotification = config.checkForNotification || function() {};
    this.img = function() {
        image(imgs[15], 0, 0, this.radius, this.radius);
    };
};
CircleButton.prototype.notice = function() {
    pushMatrix();
    translate(this.x + this.radius/2*cos(-45), this.y + this.radius/2*sin(-45));
    scale(1/2);
    strokeWeight(5);
    stroke(255, 50, 0);
    fill(255, 150, 0);
    ellipse(0, 0, 30, 35);
    fill(200 + 100*cos(frameCount*5), 0, 0);
    textSize(30);
    pushMatrix();
    scale(1 + cos(frameCount*5)/2);
    text("!", 0, 0);
    popMatrix();
    popMatrix();
};
CircleButton.prototype.mouseIsInside = function() {
    return dist(this.x, this.y, mouseX, mouseY) < this.radius/2 &&
           this.scene === scene;
};
CircleButton.prototype.handleMouseClicked = function() {
    if(this.mouseIsInside()) {
        this.onClick();
    }
};
CircleButton.prototype.notifyingFunction = function() {
    if(this.checkForNotification()) {
        this.notify = true;
    }
    if(this.notify) {
        this.notice();
    }
};


var BankCoin = function(x, y) {
    this.x = x;
    this.y = y;
    this.direction = random(-135, -45);
    this.speed = random(3, 7);
    this.life = 255*2;
    this.time = 0;
};
BankCoin.prototype.draw = function() {
    translate(this.x, this.y);
    rotate(this.time*this.speed);
    strokeWeight(2);
    stroke(255, 255, 0, this.life);
    fill(250, 200, 0, this.life);
    ellipse(0, 0, 20, 20);
    fill(200, 100, 0, this.life);
    textAlign(CENTER, CENTER);
    textSize(20);
    text("$", 0, 0);
    resetMatrix();
    
};
BankCoin.prototype.update = function() {
    var xspd = cos(this.direction)*this.speed;
    var yspd = sin(this.direction)*this.speed;
    this.x += xspd;
    this.y += yspd + 0.01*this.time*this.time;
    this.draw();
    this.time++;
    this.life -= 10;
};



var coins = [];

var ToolTab = new Button({
    x: 200,
    y: 175,
    label: "Tools",
    width: 100,
    color: color(200, 200, 0),
    scene: 6,
    checkForNotification: function() {
        for(var i = 0; i < BuyButtons[0].length; i++) {
            return BuyButtons[0][i].checkForBuying() &&
                   shopPage !== 0;

        }
    },
    onClick: function() {
        shopPage = 0;
    },
});
var WeaponsTab = new Button({
    x: 300,
    y: 175,
    label: "Weapons",
    width: 100,
    color: color(200, 0, 0),
    scene: 6,
    checkForNotification: function() {
        for(var i = 0; i < BuyButtons[1].length; i++) {
            return BuyButtons[1][i].checkForBuying() &&
                   shopPage !== 1;

        }
    },
    onClick: function() {
        shopPage = 1;
    },
});
var GadgetTab = new Button({
    x: 400,
    y: 175, 
    width: 100, 
    label: "Gadgets",
    color: color(0, 200, 0),
    scene: 6,
    checkForNotification: function() {
        for(var i = 0; i < BuyButtons[2].length; i++) {
            return BuyButtons[2][i].checkForBuying() &&
                   shopPage !== 2;

        }
    },
    onClick: function() {
        shopPage = 2;
    },
});

var Bank = new CircleButton({
    x: 400,
    y: 525,
    radius: 80,
    scene: 4,
    /*checkForNotification: function() {
        return deposit.notify;
    },*/
    draw: function() {
        translate(this.x, this.y);
        strokeWeight(2);
        fill(0, 0, 0);
        stroke(255, 0, 0);
        //ellipse(0, 0, this.radius, this.radius);
        this.img();
        scale(this.radius/100);
        rectMode(CENTER);
        noStroke();
        fill(50);
        rect(0, 10, 30, 30);
        strokeWeight(3);
        for(var j = 0; j < 2; j++) {
            for(var i = 0; i < 10; i++) {
                strokeWeight(2);
                stroke(175 - i*10);
                line(15 + i - 40*j, 0, 15 + i - 40*j, 25);
            }
        }
        
        noStroke();
        fill(200);
        rect(-1, -5, 55, 10);
        stroke(156, 156, 156);
        triangle(-23, -10, 0, -30, 23, -10);
        for(var i = 0; i < 5; i++) {
            strokeWeight(1);
            rect(-1, 20 + i*2.5, 40 + i*3, 5/2);
        }
        fill(0, 0, 0);
        textAlign(CENTER, CENTER);
        text("Bank", 0, -5);
        textSize(15);
        text("$", 0, -17.5);
            
        //this.notifiyingFunction();
        resetMatrix();
    },
    onClick: function() {
        scene = 5;
    }
    
});
var shop = new CircleButton({
    x: 500,
    y: 525,
    radius:80,
    scene: 4,
    draw: function() {
        translate(this.x, this.y);
        strokeWeight(2);
        fill(0, 0, 0);
        stroke(255, 0, 0);
        ellipse(0, 0, this.radius, this.radius);
        scale(this.radius/100);
        rectMode(CENTER);
        noStroke();
        fill(100, 50, 0);
        rect(0, 0, 60, 50);
        for(var j = 0; j < 2; j++) {
            noFill();
            strokeWeight(2);
            stroke(87, 80, 78);
            ellipse(-20 + j*40, 25, 30, 30);
            for(var i = 0; i < 8; i++) {
                line(-20 + j*40, 25, cos(i*45 + 12.5)*12 + -20 + j*40, sin(i*45 + 12.5)*12 + 25);
            }
        }
        fill(80, 40, 0);
        rect(0, -10, 50, 25);
        for(var i = 0; i < 10; i++) {
            noStroke();
            fill(80 - i*4, 40 - i*2, 0);
            rect(0, -10, 50 - i*2, 25 - i*2);
        }
        fill(255, 0, 0);
        text("Shop", 0, -5);
        stroke(200);
        fill(255, 0, 0);
        noStroke();
        quad(-30, -25, 30, -25, 45, -15, -45, -15);
        stroke(200);
        line(-30, 0, -43, -15);
        line(30, 0, 43, -15);
        strokeWeight(1);
        resetMatrix();
    },
    onClick: function() {
        scene = 6;
    }
});
var mine76 = new CircleButton({
    x: 300,
    y: 525,
    radius: 80,
    scene: 4,
    draw: function() {
        translate(this.x, this.y);
        strokeWeight(2);
        fill(0, 0, 0);
        stroke(255, 0, 0);
        ellipse(0, 0, this.radius, this.radius);
        scale(this.radius/100);
        rectMode(CENTER);
        pushMatrix();
        rotate(-20);
        for(var i = 0; i < 10; i++) {
            stroke(200 - i*18, 100 - i*9, 0);
            line(i/2, -15, i/2, 25);
        }
        for(var i = 0; i < 10; i++) {
            stroke(200 - i*18, 100 - i*9, 0);
            noFill();
            arc(4 + i/2, 25, 8, 10, 90, 180);
        }
        strokeWeight(3);
        stroke(150);
        arc(0, -5, 50, 10, -160, 20);
        popMatrix();
        fill(255, 0, 0);
        text("Mine 76", 0, -28);
        resetMatrix();
    },
    onClick: function() {
        scene = 10;
        time = 0;
    }
});
var inventory = new CircleButton({
    x: 200, 
    y: 525,
    radius: 80,
    scene: 4,
    draw: function() {
        translate(this.x, this.y);
        strokeWeight(2);
        fill(0, 0, 0);
        stroke(255, 0, 0);
        ellipse(0, 0, this.radius, this.radius);
        scale(this.radius/100);
        rectMode(CENTER);
        pushMatrix();
        noStroke();
        fill(153, 153, 153);
        rect(0, 0, 50, 75);
        
        textSize(10);
        textAlign(CENTER, CENTER);
        fill(125);
        rect(0, 7.5, 40, 60);
        strokeWeight(1);
        for(var j = 0; j < 2; j++) {
            for(var i = 0; i < 5; i++) {
                stroke(0);
                line(-5 + j*20, -15 + i*4, -15 + j*20, -15 + i*4);
            }
            ellipse(-5 + j*10, 7, 2, 2);
            ellipse(-5 + j*10, 10, 5, 5);
        }
        stroke(0);
        line(0, -22.5, 0, 37.5);
        fill(0);
        text("Inventory", 0, -27.5);
        popMatrix();
        resetMatrix();
    },
    onClick: function() {
        scene = 9;
    }
});
var quests = new CircleButton({
    x: 100, 
    y: 525,
    radius: 80,
    scene: 4,
    draw: function() {
        translate(this.x, this.y);
        strokeWeight(2);
        fill(0, 0, 0);
        stroke(255, 0, 0);
        ellipse(0, 0, this.radius, this.radius);
        translate(0, -20);
        scale(this.radius/100);
        rectMode(CENTER);
        pushMatrix();
        scale(3/2);
        noFill();
        stroke(200, 200, 0);
        line(-15, 5, 15, 5);
        arc(0, 5, 30, 30, 0, 180);
        for(var i = 0; i < 20; i ++) {
            noStroke();
            fill(255 - i, 255 - i*5, 0);
            arc(0, i, 20 - i/2, 50 - i*2, 0, 180);
            stroke(255 - i, 255 - i*5, 0);
            line(0, 20, (i-10)*2/3, 30);
            stroke(150 - i*5);
            strokeWeight(2);
            line(i - 10, 32, i - 10, 40);
        }
        popMatrix();
        var message = "Achievements";
        message.split();
        textSize(12);
        for(var i = 0; i < message.length; i++) {
            pushMatrix();
            translate(60 + -message.length/2*10 - cos(i*15 + 15/2)*40, 22 - sin(i*15 + 15/2)*40);  
            rotate(i*15 + 15/2 - 90);
            text(message[i], 0, 0);
            popMatrix();
        }
        
        popMatrix();
        resetMatrix();
    },
    onClick: function() {
        scene = 14;
        achievements.sort(compare);
        for(var i = 0; i < achievements.length; i++) {
            achievements[i].y = 50 + 105*i;
        }
        
    }
});

var back = new Button({
    x: 225,
    y: 550,
    label: "Back",
    color: color(200, 0, 0),
    scene: 10,
    onClick: function() {
        page--;
    }
    
});
var next = new Button({
    x: 375,
    y: 550,
    label: "Next",
    color: color(0, 200, 0),
    scene: 10,
    onClick: function() {
        page++;
    }
});
var deposit = new Button({
    x: 400, 
    y: 200,
    label: "Deposit",
    color: color(250, 250, 0),
    scene: 5,
    onClick: function() {
        totalBlueGems += blueGems;
        totalGreenGems += greenGems;
        totalRedGems += redGems;
        totalGold += gold;
        totalPurpleGems += purpleGems;
        for(var i = 0; i < round(gold/10); i++) {
            coins.push(new BankCoin(this.x, this.y));
        }
        gold = 0;
        greenGems = 0;
        redGems = 0;
        blueGems = 0; 
        greenGems = 0;
        purpleGems = 0;
        for(var i = 0; i < BuyButtons.length; i++) {
            for(var j = 0; j < BuyButtons[i].length; j++) {
                if(BuyButtons[i][j].checkForBuying()) {
                    notices.push(new notice(shop.x + cos(-45)*shop.radius/2, shop.y + sin(-45)*shop.radius/2, "!", 4, shop));
                }
            }
        }
        
    },
    checkForNotification: function() {
        return gold > 0;
    },
});
var invest = new Button({
    x: 400,
    y: 300,
    label: "Invest",
    color: color(250, 200, 0),
    scene: 5,
    onClick: function() {
        scene = 7;
    }
});
var exchange = new Button({
    x: 400,
    y: 400,
    label: "Trade",
    color: color(250, 150, 0),
    scene: 5,
    onClick: function() {
        scene = 8;
    }
});

var BackfromBank = new Button({
    x: 550,
    y: 550,
    scene: 5,
    label: "Exit",
    color: color(200, 0, 0),
    onClick: function() {
        scene = 4;
    }
});
var BackfromShop = new Button({
    x: 550,
    y: 550,
    scene: 6,
    label: "Exit",
    color: color(200, 0, 0),
    onClick: function() {
        scene = 4;
    }
});
var BackfromStockMarket = new Button({
    x: 550,
    y: 550,
    scene: 7,
    label: "Exit",
    color: color(200, 0, 0),
    onClick: function() {
        scene = 5;
    }
});
var BackfromExchange = new Button({
    x: 550,
    y: 550,
    scene: 8,
    label: "Exit",
    color: color(200, 0, 0),
    onClick: function() {
        scene = 5;
    }
});
var BackfromInventory = new Button({
    x: 550,
    y: 550,
    scene: 9,
    label: "Exit",
    color: color(200, 0, 0),
    onClick: function() {
        scene = 4;
    }
});
var BackfromMine = new Button({
    x: 50,
    y: 550,
    scene: 10,
    label: "Exit",
    color: color(200, 0, 0),
    onClick: function() {
        scene = 4;
    }
});
var BackToInventory = new Button({
    x: 300,
    y: 500,
    color: color(200, 0, 0),
    scene: 13,
    label: "Leave",
    onClick: function() {
            scene = 9;
    }
});
var playButton = new Button({
    x: 200, 
    y: 400,
    scene:2,
    label: "PLAY",
    onClick: function() {
        for(var i = 0; i < BuyButtons.length; i++) {
            for(var j = 0; j < BuyButtons[i].length; j++) {
                if(BuyButtons[i][j].checkForBuying()) {
                    notices.push(new notice(shop.x + cos(-45)*shop.radius/2, shop.y + sin(-45)*shop.radius/2, "!", 4, shop));
                }
            }
        }
        scene = 4;
        
    }
});
var BackfromQuest = new Button({
    x: 50,
    y: 550,
    scene: 14,
    label: "Exit",
    color: color(200, 0, 0),
    onClick: function() {
        scene = 4;
    }
});


var storageTools = new CircleButton({
    x: 150,
    y: 150,
    radius: 200,
    scene: 9,
    draw: function() {
        pushMatrix();
        translate(this.x, this.y);
        stroke(0);
        if(dist(this.x, this.y, mouseX, mouseY) < this.radius/2) {
            fill(255, 255, 0);
        } else {
            fill(200, 200, 0);
        }
        this.img();
        
        scale(1.5, 1);
        textSize(50);
        text("Tools", 0, 0);
        popMatrix();
    },
    onClick: function() {
        scene = 13;
        itemClass = 0;
        itemNum = 0;
    }
});
var storageWeapons = new CircleButton({
    x: 450,
    y: 150,
    radius: 200,
    scene: 9,
    draw: function() {
        pushMatrix();
        translate(this.x, this.y);
        stroke(0);
        if(dist(this.x, this.y, mouseX, mouseY) < this.radius/2) {
            fill(255, 0, 0);
        } else {
            fill(200, 0, 0);
        }
        this.img();
        scale(0.9, 1);
        textSize(50);
        text("Weapons", 0, 0);
        popMatrix();
    },
    onClick: function() {
        scene = 13;
        itemClass = 1;
        itemNum = 0;
    }
});
var storageGadgets = new CircleButton({
    x: 150,
    y: 420,
    radius: 200,
    scene: 9,
    draw: function() {
        pushMatrix();
        translate(this.x, this.y);
        stroke(0);
        if(dist(this.x, this.y, mouseX, mouseY) < this.radius/2) {
            fill(0, 255, 0);
        } else {
            fill(0, 200, 0);
        }
        this.img();
        scale(1, 1);
        textSize(50);
        text("Gadgets", 0, 0);
        popMatrix();
    },
    onClick: function() {
        scene = 13;
        itemClass = 2;
        itemNum = 0;
    }
});
var storageRelics = new CircleButton({
    x: 450,
    y: 420,
    radius: 200,
    scene: 9,
    draw: function() {
        pushMatrix();
        translate(this.x, this.y);
        stroke(0);
        if(dist(this.x, this.y, mouseX, mouseY) < this.radius/2) {
            fill(255, 0, 255);
        } else {
            fill(200, 0, 200);
        }
        
        this.img();
        scale(1.4, 1);
        textSize(50);
        text("Relics", 0, 0);
        popMatrix();
    },
    onClick: function() {
        scene = 13;
        itemClass = 3;
        itemNum = 0;
    }
});



var BuyRedGems = new Button({
    x: 350,
    y: 150,
    scene: 8,
    width: 150,
    color: color(200, 0, 0),
    type: "spend",
    label: "Buy Rubies",
    buy: function() {
        return totalGold >= 500 &&
               totalGreenGems >= 2 &&
               totalPurpleGems >= 2 &&
               totalBlueGems >= 2;
    },
    onClick: function() {
        totalGold -= 500;
        totalGreenGems -= 2;
        totalPurpleGems -= 2;
        totalBlueGems -= 2;
        
        totalRedGems += 5;
    },
    costScreen: function() {
        rectMode(CORNER);
        fill(0, 200);
        strokeWeight(1);
        rect(mouseX, mouseY, 100, 65);
        var cost = [["Gold - ", 500], ["Emerald - ", 2], ["Amethyst - ", 2], ["Sapphire - ", 2], ["Rubies: ", "+5"]];
        for(var j = 0; j < cost.length; j++) {
            textSize(12.5);
            textAlign(LEFT, TOP);
            fill(255, 0, 0);
            text(cost[j][0] + cost[j][1], mouseX + 15, mouseY + j*12.5);
        }
        textSize(20);
    },
});
var BuyGreenGems = new Button({
    x: 350,
    y: 250,
    scene: 8,
    width: 150,
    color: color(0, 200, 0),
    type: "spend",
    label: "Buy Emeralds",
    buy: function() {
        return totalGold >= 500 &&
               totalRedGems >= 2 &&
               totalPurpleGems >= 2 &&
               totalBlueGems >= 2;
    },
    onClick: function() {
        totalGold -= 500;
        totalRedGems -= 2;
        totalPurpleGems -= 2;
        totalBlueGems -= 2;
        
        totalGreenGems += 5;
    },
    costScreen: function() {
        rectMode(CORNER);
        fill(0, 200);
        strokeWeight(1);
        rect(mouseX, mouseY, 100, 65);
        var cost = [["Gold - ", 500], ["Ruby - ", 2], ["Amethyst - ", 2], ["Sapphire - ", 2], ["Emeralds: ", "+5"]];
        for(var j = 0; j < cost.length; j++) {
            textSize(12.5);
            textAlign(LEFT, TOP);
            fill(0, 255, 0);
            text(cost[j][0] + cost[j][1], mouseX + 15, mouseY + j*12.5);
        }
        textSize(20);
    },
});
var BuyPurpleGems = new Button({
    x: 350,
    y: 350,
    scene: 8,
    width: 150,
    color: color(200, 0, 200),
    type: "spend",
    label: "Buy Amethyst",
    buy: function() {
        return totalGold >= 500 &&
               totalRedGems >= 2 &&
               totalGreenGems >= 2 &&
               totalBlueGems >= 2;
    },
    onClick: function() {
        totalGold -= 500;
        totalRedGems -= 2;
        totalGreenGems -= 2;
        totalBlueGems -= 2;
        
        totalPurpleGems += 5;
    },
    costScreen: function() {
        rectMode(CORNER);
        fill(0, 200);
        strokeWeight(1);
        rect(mouseX, mouseY, 100, 65);
        var cost = [["Gold - ", 500], ["Ruby - ", 2], ["Emerald - ", 2], ["Sapphire - ", 2], ["Amenthyst: ", "+5"]];
        for(var j = 0; j < cost.length; j++) {
            textSize(12.5);
            textAlign(LEFT, TOP);
            fill(255, 0, 255);
            text(cost[j][0] + cost[j][1], mouseX + 15, mouseY + j*12.5);
        }
        textSize(20);
    },
});
var BuyBlueGems = new Button({
    x: 350,
    y: 450,
    scene: 8,
    width: 150,
    color: color(0, 200, 200),
    type: "spend",
    label: "Buy Sapphires",
    buy: function() {
        return totalGold >= 500 &&
               totalRedGems >= 2 &&
               totalPurpleGems >= 2 &&
               totalGreenGems >= 2;
    },
    onClick: function() {
        totalGold -= 500;
        totalRedGems -= 2;
        totalPurpleGems -= 2;
        totalGreenGems -= 2;
        
        totalBlueGems += 5;
    },
    costScreen: function() {
        rectMode(CORNER);
        fill(0, 200);
        strokeWeight(1);
        rect(mouseX, mouseY, 100, 65);
        var cost = [["Gold - ", 500], ["Ruby - ", 2], ["Amethyst - ", 2], ["Emerald - ", 2], ["Sapphires: ", "+5"]];
        for(var j = 0; j < cost.length; j++) {
            textSize(12.5);
            textAlign(LEFT, TOP);
            fill(0, 255, 255);
            text(cost[j][0] + cost[j][1], mouseX + 15, mouseY + j*12.5);
        }
        textSize(20);
    },
});

var upgradeMine = new Button({
    x: 400, 
    y: 300,
    width: 100,
    label: "Upgrade\nMine",
    type: "spend",
    scene: 7,
    cost: 100,
    onClick: function() {
        if(rows >= 19) {
            columns++;
        } else {
            rows++;
            correction++;
            columns++;
        }
        mineLv++;
        totalGold -= this.cost;
        spawnNum ++;
    },
    buy: function() {
        return totalGold >= this.cost;
    },
    costScreen: function() {
        rectMode(CORNER);
        fill(0, 200);
        strokeWeight(1);
        rect(mouseX, mouseY, 100, 40);
        var cost = ["Gold - ", this.cost];
        textSize(12.5);
        textAlign(LEFT, TOP);
        fill(0, 255, 255);
        text(cost[0] + cost[1], mouseX + 15, mouseY + 12.5);
        textSize(20);
    },
    
    
}); 
var upgradePower = new Button({
    x: 400, 
    y: 375,
    width: 100,
    label: "Upgrade\nBattery",
    type: "spend",
    scene: 7,
    onClick: function() {
        batteryLv ++;
        totalGold -= 250;
        MaxBatteryPower += 50;
    },
    buy: function() {
        return totalGold >= 250;
    },
    costScreen: function() {
        rectMode(CORNER);
        fill(0, 200);
        strokeWeight(1);
        rect(mouseX, mouseY, 100, 40);
        var cost = ["Gold - ", 250];
        textSize(12.5);
        textAlign(LEFT, TOP);
        fill(0, 255, 255);
        text(cost[0] + cost[1], mouseX + 15, mouseY + 12.5);
        textSize(20);
    },
});



var storageNext = new Button({
    x: 500,
    y: 500,
    scene: 13,
    color: color(255, 0, 0),
    label: "Next",
    onClick: function() {
            itemNum++;
    }
});
var storageBack = new Button({
    x: 100,
    y: 500,
    scene: 13,
    color: color(255, 0, 0),
    label: "Previous",
    onClick: function() {
            itemNum--;
    }
});

var continuegame = new Button({
    x: 300,
    y: 500,
    scene: 11,
    label: "Continue",
    color: color(150),
    onClick: function() {
            playerLives --;
            scene = 4;
            deathFade = 0;
            people[0].health = people[0].maxHealth;
            PlayerItems.length = 0;
            blueGems = 0;
            greenGems = 0;
            purpleGems = 0;
            redGems = 0;
            gold = 0;
            relicCount = 0;
            
    }
});
var restartGame = new Button({
    x: 200,
    y: 200,
    label: "Restart",
    scene: 12,
    color: color(200, 0, 0),
    onClick: function() {
        scene = 2;
        Program.restart();
        
    }
});
var leaveMine = new PadButton({
    x: floor(rows/2) * 50 - 50 + masterX,
    y: masterY - 100,
    scene: 3,
    label: "Exit",
    color: color(125, 75, 0),
    onClick: function() {
        scene = 10;
        this.time = 0;
        page = 0;
        for(var i = 0; i < blocks.length; i++) {
            blocks[i].broken = true;
        }
        minePage = 0;
        blocks = [];
        currencys.length = 0;
        people.length = 1;
        centers.length = 0;
        lava.length = 0;
        rockX.length = 0;
        rockY.length = 0;
        rockSize.length = 0;
        rockSpeed.length = 0;
        effects.length = 0;
        PlayerItems.length = 0;
        boosts.length = 0;
        for(var i = 0; i < rentBoxs.length; i++) {
            for(var j = 0; j < rentBoxs[i].length; j++) {
                rentBoxs[i][j].owned = false;
                RentButtons[i][j].owned = false;
            }
        }
        for(var i = 0; i < items[2].length; i++) {
            items[2][i].usesLeft = items[2][i].numberOfUses;
            altGadget[i].usesLeft = altGadget[i].numberOfUses;
        }
        if(relicCount > 0) {
            for(var i = 0; i < relicCount; i++) {
                var selected = floor(random(totalRelics.length));
                var selectedIndex = totalRelics[selected];
                playerInventory[3].push(totalRelics[selected]);
                totalRelics.splice(selected, 1);
            }
            notices.push(new notice(inventory.x + cos(-45)*inventory.radius/2, inventory.y + sin(-45)*inventory.radius/2, relicCount, 4, inventory));
            notices.push(new notice(storageRelics.x + cos(-45)*storageRelics.radius/2, storageRelics.y + sin(-45)*storageRelics.radius/2, relicCount, 9, storageRelics));
            
        }
        if(gold > 0 || redGems > 0 || greenGems > 0 || purpleGems > 0|| blueGems > 0) {
            notices.push(new notice(Bank.x + cos(-45)*Bank.radius/2, Bank.y + sin(-45)*Bank.radius/2, '!', 4, Bank));
        }
        relicCount = 0;
        for(var i = 0; i < achievements.length; i++) {
            if(achievements[i].finished) {
                notices.push(new notice(quests.x + cos(-45)*quests.radius/2, quests.y + sin(-45)*quests.radius/2, "!", 4, quests));
                break;
            }
        } 
    
    }
});

var ShockWave = function(x, y,range, color, weapon) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.range = range;
    this.time = 7;
    this.active = true;
    this.weapon = weapon;
};
ShockWave.prototype.push = function() {
    for(var i = 0; i < people.length; i++) {
        var direction = atan2(this.y - people[i].y, this.x - people[i].x);
        var blast = (this.range - dist(this.x, this.y, people[i].x, people[i].y))/15;
        var correctedBlast = constrain(blast, 0, this.range);
        people[i].x -= cos(direction)*(correctedBlast/(people[i].size/50));
        people[i].y -= sin(direction)*(correctedBlast/(people[i].size/50));
        people[i].health -= correctedBlast/2;
        
    }
};
ShockWave.prototype.update = function() {
    if(this.time <= 0) {
        this.acitve = false;
    }
    if(this.time > 0 && this.active === true) {
        this.push();
        
    }
    if(this.time === 6) {
        for(var i = 0; i < 20; i++) {
            mineShots.push(new this.weapon(this.x + random(-10, 10), this.y + random(-10, 10), random(360), 75, 10, "Weapon", true, false, this.color));
        }
    }
    noFill();
    var ctime = constrain(this.time, 0, 7);
    stroke(this.color, 210 - (7 - ctime)*30);
    
    ellipse(this.x, this.y, (this.range/7)*(7 - ctime), (this.range/7)*(7 - ctime));
    this.x -= mxspd;
    this.y -= myspd;
    this.time --;
};

var BlackHole = function(x, y, range, weapon) {
    this.x = x;
    this.y = y;
    this.range = 50;
    this.time = 50;
    this.active = true;
    this.weapon = weapon;
};
BlackHole.prototype.draw = function() {
    var m = millis();
    pushMatrix();
    translate(this.x, this.y);
    rotate(m/2);
    fill(11);
    noStroke();
    ellipse(this.range*2/150 - this.time*(2/5), 0, this.range*2, this.range*2);
    for(var i = 0; i < 10; i++) {
        fill(10-i);
        ellipse(this.range*2/150 - i*(this.range*2/150), 0, this.range/(i), this.range/(i));
    }
    popMatrix();
};
BlackHole.prototype.pull = function() {
    if(this.active === true) {
        for(var i = 0; i < people.length; i++) {
            var direction = atan2(this.y - people[i].y, this.x - people[i].x);
            var pull = (this.range - dist(this.x, this.y, people[i].x, people[i].y))/5;
            var correctedPull = constrain(pull, 0, this.range);
            people[i].x -= -cos(direction)*correctedPull;
            people[i].y -= -sin(direction)*correctedPull;
            people[i].health -= correctedPull/2;
        }
    }
};
BlackHole.prototype.update = function() {
    if(this.time <= 0) {
        this.active = false;
        mineShots.push(new ShockWave(this.x, this.y, 100, color(0), this.weapon));
    }
    this.draw();
    this.pull();
    this.x -= mxspd;
    this.y -= myspd;
    if(this.time > 40) {
        this.range += 10;
    } else {
        this.range -= 2.5;
    }
    this.time --;
};

var WebNet = function(x, y, radius) {
    this.x = x;
    this.y = y;
    this.last = 600;
    this.radius = radius;
    this.active = true;
    this.num = round(random(20, 30));
    this.direction = random(-45, 45);
    this.thickness = [];
    this.color = [];
    for(var i = 0; i < this.num; i++) {
        this.thickness.push(random(1, 3));
    }
    this.fade = 255;
};
WebNet.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.direction);
    for(var i = 0; i < 5; i++) {
        noFill();
        stroke(200, this.fade);
        ellipse(0, 0, (i)*(this.radius*2/5), (i)*(this.radius*2/5));
    }
    for(var i = 0; i < this.num; i++) {
        pushMatrix();
        strokeWeight(this.thickness[i]);
        stroke(this.color[i], this.fade);
        rotate(i*(360/this.num));
        line(0, 0, 0, this.radius);
        popMatrix();
    
    }
    if(this.last < 10) {
        this.fade -= 25.5;
    }
    popMatrix();
};
WebNet.prototype.stick = function() {
    if(dist(people[0].x, people[0].y, this.x, this.y) <= this.radius && this.last > 1) {
        people[0].speed = people[0].maxSpeed/8;
    } else {
        people[0].speed = people[0].maxSpeed;
    }
    if(this.last <= 0) {
        this.active = false;
    }
};
WebNet.prototype.update = function() {
    this.stick();
    this.draw();
    this.last --;
    this.x -= mxspd;
    this.y -= myspd;
    
    
};

var Net = function(x, y) {
    this.x = x;
    this.y = y;
    this.last = 300;
    this.size = 100;
    this.active = true;
    this.fade = 255;
};
Net.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    for(var i = 0; i < 10; i++) {
        stroke(200, 200, 50);
        strokeWeight(2);
        line(-55 + i*10, -55, -55 + i*10, 55);
        line(-55, -55 + i*10, 55, -55 + i*10);
    }
    popMatrix();
};
Net.prototype.checkForPlayer = function() {
    return people[0].x < this.x + this.size/2 &&
           people[0].x > this.x - this.size/2 &&
           people[0].y < this.y + this.size/2 &&
           people[0].y > this.y - this.size/2;
};
Net.prototype.stick = function() {
    if(this.checkForPlayer() && this.last > 1) {
        people[0].speed = people[0].maxSpeed/4;
    } else {
        people[0].speed = people[0].maxSpeed;
    }
    if(this.last <= 0) {
        this.active = false;
    }
};
Net.prototype.update = function() {
    this.stick();
    this.draw();
    this.last --;
    this.x -= mxspd;
    this.y -= myspd;
    
    
};

var GlueSpt = function(x, y) {
    this.x = x;
    this.y = y;
    this.time = 600;
    this.radius = 50*sqrt(2)/2;
    this.active = true;
    this.xpos = [];
    this.ypos = [];
    this.size = [];
    this.drawColor = [];
    for(var i = 0; i < 10; i++) {
        this.xpos.push(random(-25, 25));
        this.ypos.push(random(-25, 25));
        this.size.push(random(5, 15)*2);
        this.drawColor.push(random(200, 255));
    }
};
GlueSpt.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    
    for(var i = 0; i < this.xpos.length; i++) {
        fill(0, this.drawColor[i], 0);
        noStroke();
        ellipse(this.xpos[i], this.ypos[i], this.size[i], this.size[i]);
    }
    popMatrix();
};
GlueSpt.prototype.stick = function() {
    for(var i = 0; i < people.length; i++) {
        if(dist(people[i].x, people[i].y, this.x, this.y) < this.radius && people[i].type !== "Player" && this.time > 0) {
            people[i].speed = people[i].maxSpeed/4;
        } else {
            people[i].speed = people[i].maxSpeed;
        }
    }
};
GlueSpt.prototype.update = function() {
    this.stick();
    this.draw();
    this.time--;
    this.x -= mxspd;
    this.y -= myspd;
    if(this.time <= 0) {
        this.active  = false;
    }
};

var Projectile = function(x, y, direction, range, attack, type) {
    this.x = x;
    this.y = y;
    this.direction = direction;
    this.range = range;
    this.attack = attack;
    this.type = type;
};
Projectile.prototype.deactivate = function() { 
    var distance = dist(this.x, this.y, this.startX, this.startY);
    return distance > this.range;
};
Projectile.prototype.move = function() {
    this.xspd = cos(this.direction)*this.speed;
    this.yspd = sin(this.direction)*this.speed;
    if(this.deactivate()) {
        this.active = false;
        this.effect();
    }
    this.x -= this.xspd + mxspd;
    this.y -= this.yspd + myspd;
    this.startX -= mxspd;
    this.startY -= myspd;
};
Projectile.prototype.checkForHit = function(blocks) {
    return this.x >= blocks.x - blocks.size/2 &&
           this.x <= blocks.x + blocks.size/2 &&
           this.y >= blocks.y - blocks.size/2 &&
           this.y <= blocks.y + blocks.size/2;
};
Projectile.prototype.hit = function() {
    for(var i = 0; i < blocks.length; i++) {
        if(this.checkForHit(blocks[i])) {
            if(this.impact === false) {
                this.active = true;
            } else {
                this.active = false;
            }
            
            this.effect();
            blocks[i].hit = 200;
            if(this.type === "Mining") {
                blocks[i].health -= this.attack;
            } else {
                blocks[i].health -= this.attack/2;
            }
        }
    }
    for(var i = 0; i < people.length; i++) {
        if(this.checkForHit(people[i]) && !this.enemies) {
            if(this.impact) {
                this.active = false;
            } else {
                this.active = true;
            }
            this.effect();
            if(this.type === "Weapon" && !this.enemies) {
                people[i].health -= this.attack - people[i].armour;
                if(people[i].maxHealth <= 100) {
                    people[i].reloadTime = 0;
                }
            }
        }
    }
    if(this.checkForHit(people[0]) && this.enemies) {
            people[0].health -= this.attack;
        if(this.impact) {
            this.active = false;
        } else {
            this.active = true;
        }
        this.effect();

    }
};


var Bullet = function(x, y, direction, range, attack, type, impact, enemies, color) {
    Projectile.call(this, x, y, direction, range, attack, type);
    this.startX = x;
    this.startY = y;
    this.xspd = 0;
    this.yspd = 0;
    this.active = true;
    this.speed = 25;
    this.impact = impact;
    this.enemies = enemies || false;
    this.color = color || color(255);
};
Bullet.prototype = Object.create(Projectile.prototype);
Bullet.prototype.draw = function() {
    for(var i = 0; i < 10; i++) {
        var xlength = (this.xspd/this.speed)*i*i;
        var ylength = (this.yspd/this.speed)*i*i;
        strokeWeight(6 - i/2);
        stroke(this.color, 110 - i*i);
        line(this.x, this.y, this.x + xlength, this.y + ylength);
    }
};
Bullet.prototype.update = function() {
    this.hit();
    this.draw();
    this.move();
    
};
Bullet.prototype.effect = function() {
};

var PlasmaRound = function(x, y, direction, range, attack, type) {
    Projectile.call(this, x, y, direction, range, attack, type);
    this.active = true;
    this.startX = x;
    this.startY = y;
    this.speed = 20;
    this.impact = true;
    this.enemies = false;
};
PlasmaRound.prototype = Object.create(Projectile.prototype);
PlasmaRound.prototype.draw = function() {
    translate(this.x, this.y);
    rotate(this.direction);
    for(var i = 50; i > 0; i--) {
        var m = millis();
        noFill();
        strokeWeight(1);
        stroke(cos(m/2 - i*7.2)*55 + 200, 0, cos(m/2 - i*7.2)*55 + 200, 255 - i*6 + random(-10, 10));
        arc(i, 0, 40 - i/2, 10 - i/5, 120 + cos(m/2 + i*7.2)*60 - (50 - i)*3/2, 240 + sin(m/2 + i*7.2)*60 + (50 - i) * 3/2);
    }

    resetMatrix();
};
PlasmaRound.prototype.effect = function() {
    if(this.active === false) {
        effects.push(new ShockWave(this.x, this.y, 150, color(255, 0, 255), Bullet));
    }
};
PlasmaRound.prototype.update = function() {
    this.draw();
    this.move();
    this.hit();
    if(this.active === false) {
        this.effect();
    }

};

var Grenade = function(x, y, direction, range, attack, type, effect) {
    Projectile.call(this, x, y, direction, range, attack, type);
    this.startX = x;
    this.startY = y;
    this.speed = 20;
    this.impact = false;
    this.active = true;
    this.enemies = false;
    this.effect = effect || function() {
             mineShots.push(new ShockWave(this.x, this.y, 100, color(255, 100, 0), Bullet));
    };
    this.time = 45;
    this.size = 25;
};
Grenade.prototype = Object.create(Projectile.prototype);
Grenade.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    fill(0, 255, 0);
    ellipse(0, 0, 10, 10);
    popMatrix();
};
Grenade.prototype.slowDown = function() {
    this.speed = floor(this.speed*19/20);
};
Grenade.prototype.checkForHit = function() {
    return this.time <= 0;
};
Grenade.prototype.CheckForBounce = function(people) {
    return dist(people.x, people.y, this.x, this.y) < people.size/2 + 5;
};
Grenade.prototype.bounce = function() {
    for(var i = 0; i < people.length; i++) {
        if(this.CheckForBounce(people[i])) {
            if(people[i].size > this.size) {
                var direc = atan2(this.y - people[i].y, this.x - people[i].x);
                this.x = cos(direc)*(5 + people[i].size/2) + people[i].x;
                this.y = sin(direc)*(5 + people[i].size/2) + people[i].y;
                 people[i].x = cos(direc + 180)*(5 + people[i].size/2) + this.x;
                people[i].y = sin(180 + direc)*(5 + people[i].size/2) + this.y;
                this.direction = 180 + direc;

            } else if(people[i].size <= this.size) {
                 var direc = atan2(this.y - people[i].y, this.x - people[i].x);
                people[i].x = cos(direc + 180)*(5 + people[i].size/2) + this.x;
                people[i].y = sin(180 + direc)*(5 + people[i].size/2) + this.y;
                this.speed = this.speed/2;
            }
        }
    }
    for(var i = 0; i < blocks.length; i++) {
        if(this.CheckForBounce(blocks[i])) {
            var direc = atan2(this.y - blocks[i].y, this.x - blocks[i].x);
            this.x = cos(direc)*(5 + blocks[i].size/2) + blocks[i].x;
            this.y = sin(direc)*(5 + blocks[i].size/2) + blocks[i].y;
            this.direction =180 + direc;
        }
    }
};
Grenade.prototype.hit = function() {
    if(this.checkForHit()) {
        this.effect();
        for(var i = 0; i < 150; i++) {
            mineShots.push(new Bullet(this.x, this.y, random(360), 75, 10, "Weapon", true, false, color(255, random(255), 0)));
        }
        this.active = false;
        
    }
};
Grenade.prototype.update = function() {
    this.move();
    this.slowDown();
    this.draw();
    this.hit();
    this.bounce();
    this.time--;
    
    
    
};

var BlackHoleRound = function(x, y, direction, range, attack, type) {
    Projectile.call(this, x, y, direction, range, attack, type);
    this.startX = x;
    this.startY = y;
    this.xspd = 0;
    this.yspd = 0;
    this.active = true;
    this.speed = 20;
    this.impact = true;
    this.enemies = false;
};
BlackHoleRound.prototype = Object.create(Projectile.prototype);
BlackHoleRound.prototype.draw = function() {
    translate(this.x, this.y);
    rotate(this.direction);
    fill(0);
    ellipse(0, 0, 15, 10);
    resetMatrix();
};
BlackHoleRound.prototype.effect = function() {
        effects.push(new BlackHole(this.x, this.y, 200, Bullet));
};
BlackHoleRound.prototype.update = function() {
    this.draw();
    this.move();
    this.hit();
};

var NetRound = function(x, y, direction, range, attack, type) {
    Projectile.call(this, x, y, direction, range, attack, type);
    this.active = true;
    this.startX = x;
    this.startY = y;
    this.speed = 20;
    this.impact = true;
    this.enemies = true;
    this.time = 0;
    this.placeSpeed = 5;
    this.attack = 0;
};
NetRound.prototype = Object.create(Projectile.prototype);
NetRound.prototype.effect = function() {
    effects.push(new Net(this.x, this.y));
};
NetRound.prototype.update = function() {
    this.move();
    this.hit();
    if(this.time%this.placeSpeed === 0) {
        effects.push(new Net(this.x, this.y));
    }
    this.time++;
};

var Web = function(x, y, direction, range, attack, type) {
    Projectile.call(this, x, y, direction, range, attack, type);
    this.active = true;
    this.startX = x;
    this.startY = y;
    this.speed = 20;
    this.impact = true;
    this.enemies = true;
    this.width = [];
    this.xpos = [];
    this.ypos = [];
    this.spin = 0;
    for(var i = 0; i < 10; i ++) {
        this.width.push(random(-5, 5));
        this.xpos.push(random(-2, 2));
        this.ypos.push(random(-2, 2));
    }
};
Web.prototype = Object.create(Projectile.prototype);
Web.prototype.effect = function() {
    effects.push(new WebNet(this.x, this.y, 35));
};
Web.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.spin);
    for(var i = 0; i < 10; i++) {
        noFill();
        stroke(175);
        ellipse(this.xpos[i], this.ypos[i], 10 - this.width[i], 10);
    }
    popMatrix();
    this.spin++;
};
Web.prototype.update = function() {
    this.draw();
    this.move();
    this.hit();
};

var Hook = function(x, y, direction, range, attack, type) {
    Projectile.call(this, x, y, direction, range, attack, type);
    this.active = true;
    this.startX = x;
    this.startY = y;
    this.speed = 20;
    this.impact = false;
    this.enemies = true;
    this.returning = false;
    
};
Hook.prototype = Object.create(Projectile.prototype);
Hook.prototype.draw = function() {
    strokeWeight(2);
    stroke(200);
    line(this.x, this.y, this.startX, this.startY);
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.direction);
    
    for(var i = 0; i < 5; i++) {
        arc(0, 0, 20 - i*5, 30 - i*5, -90, 90);
    }
    popMatrix();
};
Hook.prototype.effect = function() {
    this.returnToStart();
    if(dist(people[0].x, people[0].y, this.x, this.y) < people[0].size && this.returning) {
        people[0].x = this.x;
        people[0].y = this.y;
    }
    
};
Hook.prototype.returnToStart = function() {
    this.direction = 180 + atan2(this.startY - this.y, this.startX - this.x);
    this.returning = true;
    
};
Hook.prototype.hit = function() {
    if(this.checkForHit(people[0]) && this.enemies) {
            people[0].health -= this.attack;
        if(this.impact) {
            this.active = false;
        } else {
            this.active = true;
        }
        this.effect();

    }
};
Hook.prototype.update = function() {
    this.draw();
    this.move();
    this.hit();
    if(dist(this.x, this.y, this.startX, this.startY) >= this.range) {
        this.returnToStart();
    }
    if(dist(this.x, this.y, this.startX, this.startY) < 20 && this.returning) {
        this.active = false;
    }
};


var Flame = function(x, y, direction, range, attack, type) {
    Projectile.call(this, x, y, direction, range, attack, type);
    this.startX = x;
    this.startY = y;
    this.xspd = 0;
    this.yspd = 0;
    this.active = true;
    this.speed = 10;
    this.impact = false;
    this.maxAttack = this.attack;
    this.size = (this.maxAttack + 3) - this.attack;
    this.enemies = false;
};
Flame.prototype = Object.create(Projectile.prototype);
Flame.prototype.draw = function() {
    noStroke();
    fill(255, 255*(this.attack/this.maxAttack), 0, (this.size*this.size)/5);
    ellipse(this.x, this.y, this.size, this.size);
};
Flame.prototype.effect = function() {};
Flame.prototype.innerWorkings = function() {
    this.attack -= 3/7;
    if(this.attack <= 0 ) {
        this.active = false;
    }
    this.size = (this.maxAttack*8 + 3) - this.attack*8;
    for(var i = 0; i < blocks.length; i++){
        if(dist(blocks[i].x, blocks[i].y, this.x, this.y) < blocks[i].size/2 + 10) {
            var direction = atan2(blocks[i].y - this.y, blocks[i].x - this.x);
            this.x = cos(180 + direction)*(10 + blocks[i].size/2) + blocks[i].x;
            this.y = sin(180 + direction)*(10 + blocks[i].size/2) + blocks[i].y;
        }
    }
    
};
Flame.prototype.checkForHit = function(blocks) {
    return dist(blocks.x, blocks.y, this.x, this.y) < this.size/2;
};
Flame.prototype.hit = function() {
    for(var i = 0; i < people.length; i++) {
        if(this.checkForHit(people[i])) {
            if(this.impact) {
                this.active = false;
            } else {
                this.active = true;
            }
            this.effect();
            if(this.type === "Weapon") {
                people[i].health -= this.attack;
            }
        }
    }
};
Flame.prototype.update = function() {
    this.draw();
    this.move();
    this.hit();
    this.innerWorkings();

};

var ElecBolt = function(x, y, direction, range, attack, type, num, target, xcorrec, ycorrec) {
    Projectile.call(this, x, y, direction, range, attack, type);
    this.target = target;
    this.startX = x;
    this.startY = y;
    this.active = true;
    this.speed = 15;
    this.impact = true;
    this.enemies = false;
    this.xspd = 0;
    this.yspd = 0;
    this.num = num;
    this.lightning = [0];
    for(var i = 0; i < 5; i ++) {
        this.lightning.push(random(-5, 5));
    }
    

};
ElecBolt.prototype = Object.create(Projectile.prototype);
ElecBolt.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.direction + 90);
    for(var i = 0; i < this.lightning.length; i++) {
        if(random(1) < 0.5) {
            this.lightning[i] = random(-5, 5);
        }
        stroke(0, 255 - random(50), 255);
        strokeWeight(random(2, 5));
        line(this.lightning[i-1], -5*i, this.lightning[i], -5*i - 5);
    }
    
    popMatrix();
};
ElecBolt.prototype.effect = function() {
    for(var i = 0; i < people.length; i++) {
        if(i === this.target || i === 0) {
            continue;
        }
        if(dist(people[i].x, people[i].y, this.x, this.y) < 75 && this.num > 0) {
            var direction = atan2(people[i].y - this.y, people[i].x - this.x);
            mineShots.push(new ElecBolt(this.x + cos(direction )*people[i].size/2, this.y + sin(direction)*people[i].size/2, direction + 180, 75, this.attack, this.type, this.num - 1, i));
            people[i].reloadTime = -5;
            people[i].fireTime = -5;
            break;
        }
    }
};
ElecBolt.prototype.update = function() {
    this.draw();
    this.move();
    this.hit();
};

var DynomiteCrate = function(x, y) {
    this.x = x;
    this.y = y;
    this.time = 100;
    this.size = 46;
    this.active = true;
};
DynomiteCrate.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    rectMode(CENTER);
    fill(255, 0, 0);
    rect(0, 0, this.size, this.size, 5);
    popMatrix();
    
    
};
DynomiteCrate.prototype.checkForExplosion = function() {
    return this.time <= 0;
};
DynomiteCrate.prototype.checkForObstruct = function(people){
    var distance = dist(this.x, this.y, people.x, people.y);
    return distance <= this.size/2 + people.size/2 &&
           people.type !== "Bugs";
};
DynomiteCrate.prototype.obstruct = function(people) {
    var direc = atan2(this.y - people.y, this.x - people.x);
    if(this.checkForObstruct(people) && this.size > people.size) {
        people.x = cos(direc + 180)*(this.size/2 + people.size/2) + this.x;
        people.y = sin(direc + 180)*(this.size/2 + people.size/2) + this.y;
            
    } else if(this.checkForObstruct(people) && this.size <= people.size) {
        this.x = cos(direc)*(this.size/2 + people.size/2) + people.x;
        this.y = sin(direc)*(this.size/2 + people.size/2) + people.y;
    }
};
DynomiteCrate.prototype.explode = function() {
    if(this.checkForExplosion()) {
        for(var i = 0; i < 100; i++) {
            mineShots.push(new Bullet(this.x, this.y, random(360), 150, 30, "Weapon", true, false, color(255, random(255), 0)));
            mineShots.push(new Bullet(this.x, this.y, random(360), 150, 30, "Mining", false, false, color(255, random(255), 0)));
        }
        mineShots.push(new ShockWave(this.x, this.y, 150, color(255, 100, 0), Bullet));
        this.active = false;
    }
};
DynomiteCrate.prototype.update = function() {
    for(var i = 0; i < people.length; i++) {
        if(i ===0) {
            continue;
        }
        this.obstruct(people[i]);
    }
    for(var i = 0; i < blocks.length; i++) {
        this.obstruct(blocks[i]);
    }
    this.time--;
    this.explode();
    this.draw();
    this.x -= mxspd;
    this.y -= myspd;
};

var Flare = function(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 175;
    this.active = true;
    this.time = 150;
};
Flare.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    for(var i = 0; i < 50; i++) {
       noFill();
        strokeWeight(8);
        stroke(255, 100 + random(-5, 5), 0, (255 - (i*i)/10)/2);
        ellipse(0, 0, 2*i*this.radius/50, 2*i*this.radius/50);
    }
    popMatrix(); 
};
Flare.prototype.checkforEnemies = function(people) {
    return dist(people.x, people.y, this.x, this.y) < this.radius &&
           people.type !== "Player";
};
Flare.prototype.pushAway = function() {
    for(var i = 0; i < people.length; i++) {
        if(this.checkforEnemies(people[i])) {
            var direction = atan2(this.y - people[i].y, this.x - people[i].x);
        var blast = (this.radius - dist(this.x, this.y, people[i].x, people[i].y))/15;
        var correctedBlast = constrain(blast, 0, this.radius);
        people[i].x -= cos(direction)*(correctedBlast/(people[i].size/50));
        people[i].y -= sin(direction)*(correctedBlast/(people[i].size/50));
        
        }
    }
};
Flare.prototype.update = function() {
    this.time--;
    if(this.time <= 0) {
        this.active = false;
    }
    this.pushAway();
    this.draw();
    this.x -= mxspd;
    this.y -= myspd;
};


var px = 0;
var swingP = 0;
var Player = function(x, y) {
    this.x = masterX + floor(rows/2) * 50 - 50;
    this.y = masterY - 100;
    this.maxHealth = 500;
    this.health = this.maxHealth;
    this.direction = atan2(this.y - mouseY, this.x - mouseX);
    this.maxSpeed = 3;
    this.speed = this.maxSpeed;
    this.size = 35;
    this.xspd = 0;
    this.yspd = 0;
    this.type = "Player";
    this.moveDirection = this.direction;
    this.armour = 0;
};
Player.prototype.draw = function() {
    var m = millis()*2/3;
    swingP += px;
    noStroke();
    fill(255, 0, 0, 50);
    rectMode(CENTER);
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.direction);
    
   
        
    if(scene === 4) {
        
        if(inputs[65] || inputs[68] || inputs[87] || inputs[83]) {
            stroke(0, 0, 100);
            strokeWeight(10);
            line(0, this.size/10, sin(m*2/3)*20, this.size/10);
            line(0, -this.size/10, sin(-m*2/3)*20, -this.size/10);  
            stroke(240, 181, 118);
            strokeWeight(8);
            line(0, this.size*2/5, -cos(m*2/3)*15, this.size*2/5);
            line(0, -this.size*2/5, cos(m*2/3)*15, -this.size*2/5);
            strokeWeight(3);
            noStroke();
        }
    } else {
           
        if(inputs[65] || inputs[68] || inputs[87] || inputs[83]) {
            stroke(0, 0, 100);
            strokeWeight(10);
            line(0, this.size/10, sin(m*2/3)*20, this.size/10);
            line(0, -this.size/10, sin(-m*2/3)*20, -this.size/10);  
            strokeWeight(3);
            noStroke();
        }
        
        stroke(240, 181, 118);
        strokeWeight(8);
        line(0, this.size*2/5, -25, 0);
        line(0, -this.size*2/5, -10, -20);
        line(-10, -20, -17.5, -12);
        stroke(0, 0, 100);
            
    }
    stroke(240, 181, 118);
    strokeWeight(8);
    ellipse(0, this.size*2/5, 5, 5);
    ellipse(0, -this.size*2/5, 5, 5);
    noStroke();
    strokeWeight(2);
    fill(200, 100, 0);
    rect(0, 0, this.size/2, this.size, 50);
    fill(250, 200, 0);
    ellipse(-2.5, 0, this.size*7/12, this.size/2);
    fill(255, 255, 0);
    ellipse(0, 0, this.size/2, this.size/2);
    fill(100);
    rect(-5, 0, 2.5, 10, 5);


   

    popMatrix();
};
Player.prototype.healthBar = function() {
    var health = constrain(this.health, 0, this.maxHealth);
    fill(100, 0, 0);
    rectMode(CENTER);
    rect(300, 550, 500, 30);
    rectMode(CORNER); 
    fill(0, 255, 0);
    rect(50, 535, 500*health/this.maxHealth, 30);
    rectMode(CENTER);
};
Player.prototype.move = function() {
    var factor = 1;
    this.direction = atan2(this.y - mouseY, this.x - mouseX);
    if(inputs[65]) {
        this.moveDirection = this.direction + 90;
        factor = 1;
    } else if (inputs[68]) {
        this.moveDirection = this.direction - 90;
        factor = 1;
    } else if (inputs[87]) {
        this.moveDirection = this.direction + 180;
       factor = 1;
    } else if (inputs[83]) {
        this.moveDirection = this.direction;
        factor = 1;
    } else {
        factor = 0;
    }
    
    this.xspd = cos(this.moveDirection)*this.speed*factor;
    this.yspd = sin(this.moveDirection)*this.speed*factor;
    
};
Player.prototype.update = function() {
    this.draw();
    this.move();

    this.x += this.xspd - mxspd;
    this.y += this.yspd - myspd;
};

var Mob = function(x, y) {
    this.x = x;
    this.y = y;
    this.xLocation = this.x;
    this.yLocation = this.y;
    this.direction = random(-180, 180)*0;
    this.distance = 50;
    this.targetDirection = this.targetDirection;
    this.maxHealth = this.maxHealth;
    this.health = this.maxHealth;
    this.range = 300;
    this.attack = this.attack;
    this.maxSpeed = this.maxSpeed;
    this.speed = this.maxSpeed;
    this.attackRange = 20;
    this.reloadSpeed = 5;
    this.size = 10;
    this.reloadTime = -10;
    this.pathX = [];
    this.pathY = [];
    this.pathClear = [];
    this.clearPaths = [];
    for(var i = 0; i < 20; i++) {
        this.pathX.push(cos(i*18)*50 + this.x);
        this.pathY.push(sin(i*18)*50 + this.y);
        this.pathClear.push(true);
    }
    this.Aim = [];
    this.xspot = [];
    this.yspot = [];
    for(var i = 0; i < 10; i++) {
        this.xspot.push(cos(this.targetDirection)*i*25 + this.x);
        this.yspot.push(sin(this.targetDirection)*i*25 + this.y);
        this.Aim.push(true);
    }
    
};
Mob.prototype.checkForPath = function(blocks, pathx, pathy) {
    return  pathx < blocks.x + blocks.size/2 &&
            pathx > blocks.x - blocks.size/2 &&
            pathy < blocks.y + blocks.size/2 &&
            pathy > blocks.y - blocks.size/2;
};
/*Mob.prototype.move = function() {
    if(dist(this.x, this.y, this.xLocation, this.yLocation) < 0) {
        for(var i = 0; i < this.pathClear.length; i++) {
            for(var j = 0; j < blocks.length; j++) {
                if(this.checkForPath(blocks[j], this.pathX[i], this.pathY[i])) {
                    this.pathClear[i] = false;
                }
            }
        }
        if(this.pathClear[i]) {
            this.clearPaths.push(i);
        }
        this.direction = this.clearPaths[random(this.clearPaths.length - 1)];
        this.xLocation = cos(this.direction)*this.distance;
        this.yLocation = sin(this.direction)*this.distance;
    }
    var xspd = cos(this.direction)*this.speed;
    var yspd = sin(this.direction)*this.speed;
    this.x += xspd - mxspd;
    this.y += yspd - myspd;
};*/
Mob.prototype.healthBar = function() {
    var health = constrain(this.health, 0, this.maxHealth);
    noStroke();
    fill(255, 50);
    rectMode(CENTER);
    rect(this.x, this.y - 10, 50, 10);
    rectMode(CORNER);
    fill(255, 0, 0, 100);
    rect(this.x - 25, this.y - 15, 50*(health/this.maxHealth), 10);
    
};
Mob.prototype.checkForCollision = function(people) {
    return dist(this.x, this.y, people.x, people.y) < this.size/2 + people.size/2 &&
           dist(this.x, this.y, people.x, people.y) !== 0;
};
Mob.prototype.collide = function(people) {
    var direction = atan2(this.y - people.y, this.x - people.x);
    if(this.checkForCollision(people) && this.size <= people.size) {
        this.x = cos(direction)*(this.size + people.size)/2 + people.x;
        this.y = sin(direction)*(this.size + people.size)/2 + people.y;
    } else if(this.checkForCollision(people) && this.size >= people.size) {
        people.x = cos(180 + direction)*(this.size + people.size)/2 + this.x;
        people.y = sin(180 + direction)*(this.size + people.size)/2 + this.y;
    }
};
Mob.prototype.checkForCombat = function() {
    return dist(this.x, this.y, people[0].x, people[0].y) < this.attackRange &&
           this.reloadTime >= this.reloadSpeed;
};
Mob.prototype.combat = function() {
    if(this.checkForCombat() && this.targetDirection === this.direction) {
        people[0].health -= this.attack;
        this.reloadTime = 0;
        this.fireTime = 0;
    }
};
Mob.prototype.changeDirection = function() {
    if(dist(this.x, this.y, people[0].x, people[0].y) < this.range && this.aggressive) {
        this.direction = this.targetDirection;
    } else {
        if(random(10) < 1) {
            this.direction = random(-180, 180);
        }
        this.speed = 1;
    }
};
Mob.prototype.move = function() {
    var xspd = cos(this.direction)*this.speed;
    var yspd = sin(this.direction)*this.speed;
    this.x += xspd - mxspd;
    this.y += yspd - myspd;
    this.targetDirection = atan2(this.y - people[0].y, this.x - people[0].x) + 180;
    
    if(this.reloadTime >= this.reloadSpeed*3/2) {
        this.speed = this.maxSpeed;
    } else {
        this.speed = 0;
    }
    this.reloadTime++;
    for(var i = 0; i < people.length; i++) {
        this.collide(people[i]);
    }
};
Mob.prototype.checkForFire = function(blocks, x, y) {
    return x < blocks.x + blocks.size/2 &&
           x > blocks.x - blocks.size/2 &&
           y < blocks.y + blocks.size/2 &&
           y > blocks.y - blocks.size/2;
};
Mob.prototype.free = function(x, y) {
    for(var i = 0; i < blocks.length; i++) {
        return dist(x, y, blocks[i].x, blocks[i].y) > blocks[i].size/2;
    }
};
Mob.prototype.sensePlayer = function() {
    for(var i = 0; i < blocks.length; i++) {
        
        for(var j = 0; j < this.Aim.length; j++) {
            this.xspot[j] =cos(this.targetDirection)*j*25+this.x;
            this.yspot[j] =sin(this.targetDirection)*j*25+this.y;
            
            if(this.checkForFire(blocks[i], this.xspot[j], this.yspot[j])) {
                this.Aim[j] = false;
            }
            if(this.Aim[j] === false && j < this.Aim.length-1) {
                this.Aim[j+1] = false;
                
            }
            if(this.Aim[this.Aim.length - 1]) {
                this.fireRange = (this.Aim.length - 1)*25;
            }
            else if(this.Aim[j] && !this.Aim[j+1] && j < this.Aim.length - 1) {
                this.fireRange = (j)*25;
            }
        }
    }
    for(var i = 0; i < this.Aim.length; i++) {
        if(i === 0) {
            continue;
        }
        if(this.free(this.xspot[i], this.yspot[i]) && this.Aim[i-1] === true) {
            this.Aim[i] = true;
        }
        
    }
    if(this.free(this.xspot[0], this.yspot[0])) {
            this.Aim[0] = true;
        }

};
Mob.prototype.fire = function() {
    if(dist(people[0].x, people[0].y, this.x, this.y) < this.fireRange && this.fireTime >= this.fireRate) {
        this.projectile();
        
        this.fireTime = 0;
    }
    this.fireTime++;
};
Mob.prototype.bossMob = function() {
    if(dist(people[0].x, people[0].y, this.x, this.y) > 350 || this.combatCycle < 200) {
        this.direction = this.targetDirection;
    } else {
        if(random(100) < 1) {
            this.direction = random(360);
        }
    }
    if(this.attackCycle > 300) {
        this.combatCycle--;
    }
    if(this.attackCycle <= 300) {
        this.combatCycle = 200;
    }
    if(this.combatCycle <= 0) {
        this.attackCycle = 0;
    }
    this.attackCycle++;
    if(this.combatCycle < 200) {
        this.combat();
    }
};

var Bug = function(x, y) {
    this.x = x;
    this.y = y;
    this.direction = random(-180, 180);
    this.targetDirection = this.targetDirection;
    this.maxHealth = 50;
    this.health = this.maxHealth;
    this.range = 300;
    this.attack = 5;
    this.maxSpeed = random(2.25, 3.25);
    this.speed = this.maxSpeed;
    this.attackRange = 40;
    this.reloadSpeed = 5;
    this.size = 20;
    this.reloadTime = -10;
    this.type = "Bugs";
    this.aggressive = true;
    this.fireTime = 0;
    this.armour = 0;
    this.draw = function(frame) {
        pushMatrix();
        translate(this.x, this.y);
        rotate(this.direction + 90);
        image(imgs[1][frame], 0, 0, 30, 30);
        popMatrix();
    };
    this.scene = 0;
    
};
Bug.prototype = Object.create(Mob.prototype);
/*Bug.prototype.draw = function() {
    var m = millis();
    rectMode(CENTER);
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.direction + 90);
    scale(0.5);
    fill(50);
    ellipse(0, 0, 20, 30);
    for(var i = 0; i < 2; i++) {
        for(var j = 0; j < 10; j++) {
            noStroke();
            fill(j*25 + random(-50, 50), 0, 0);
            ellipse(-7 + 14*i, -10, 10 - j, 5 - j/2);
        }
    }
    for(var i = 0; i < 5; i++) {
        pushMatrix();
        fill(75 - i*10);
        rotate(sin(m/2 - i*36)*(20-i));
        for(var j = -1; j < 2; j++) {
            strokeWeight(2);
            stroke(150 - i*10, 0, 0);
            line(0, i*8, (-20 + i*4)*j, i*8);
        }
        noStroke();
        rect(0, i*(8), 25 - i*5, 10, 10);
        popMatrix();
    }
    popMatrix();
};*/
Bug.prototype.update = function() {
    this.move();
    this.changeDirection();
    this.scene += round(this.speed);
    this.draw(this.scene);
    this.scene += round(this.speed);
    if(this.scene > 99) {
        this.scene = 0;
    }
    this.healthBar();
    this.combat();
};

var GiantMole = function(x, y) {
    this.x= x;
    this.y = y;
    this.direction = random(-180, 180);
    this.targetDirection = this.targetDirection;
    this.maxHealth = 1000;
    this.health = this.maxHealth;
    this.range = 300;
    this.attack = 75;
    this.maxSpeed = 3;
    this.speed = this.maxSpeed;
    this.attackRange = 50;
    this.reloadSpeed = 100;
    this.size = 50;
    this.reloadTime = -10;
    this.type = "Mole";
    this.diffrence = random(-10, 10);
    this.aggressive = false;
    this.fireTime = 0;
    this.armour = 0;
    this.draw = function(frame) {
         pushMatrix();
         translate(this.x, this.y);
         rotate(this.direction + 90);
        image(imgs[0][frame], 0, 0, 100, 100);
         popMatrix();
    };
    this.scene = 0;
    
};
GiantMole.prototype = Object.create(Mob.prototype);
GiantMole.prototype.charge = function() {
    this.direction = this.targetDirection + this.diffrence;
    if(random(1) < 0.5 || true) {
        this.diffrence = random(-180, 180);
    }
    if(this.speed < this.maxSpeed) {
        this.speed += 0.1;
    }
    if(this.reloadTime <= 0) {
        this.speed = 0;
    }
};
GiantMole.prototype.mine = function() {
    for(var i = 0; i < blocks.length; i++) {
        if(dist(this.x, this.y, blocks[i].x, blocks[i].y) < 50) {
            blocks[i].health -= 10;
        }
    }
};
GiantMole.prototype.update = function() {
    if(this.health < this.maxHealth || dist(this.x, this.y, people[0].x, people[0].y) < 50) {
        this.aggressive = true;
    }
    
    if(this.aggressive === true) {
        this.combat();
        this.mine();
        this.charge();
        this.direction = this.targetDirection;
    }
    this.scene += round(this.speed);
    this.draw(this.scene);
    this.scene += round(this.speed);
    if(this.scene > 99) {
        this.scene = 0;
    }
    this.healthBar();
    this.move();
    this.changeDirection();
    

};

var Spider = function(x, y) {
    this.x = x;
    this.y = y;
    this.direction = random(-180, 180);
    this.targetDirection = this.targetDirection;
    this.maxHealth = 300;
    this.health = this.maxHealth;
    this.range = 500;
    this.attack = 50;
    this.maxSpeed = random(2, 2.5);
    this.speed = this.maxSpeed;
    this.attackRange = 50;
    this.reloadSpeed = 50;
    this.fireRate = 70;
    this.fireTime = -10;
    this.size = 35;
    this.reloadTime = -10;
    this.type = "Spider";
    this.armour = 0;
    this.aggressive = true;
    this.projectile = function() {
        mineShots.push(new Web(this.x, this.y, 180 +  this.targetDirection, this.fireRange, 0, "Weapon", true));
    };

    this.Aim = [];
    this.xspot = [];
    this.yspot = [];
    this.fireRange = 0;
    for(var i = 0; i < 10; i++) {
        this.xspot.push(cos(this.targetDirection)*i*25 + this.x);
        this.yspot.push(sin(this.targetDirection)*i*25 + this.y);
        this.Aim.push(true);
        
    }
    this.draw = function(frame) {
        pushMatrix();
        translate(this.x, this.y);
        rotate(this.direction + 90);
        image(imgs[2][frame], 0, 0, 80, 80);
        popMatrix();
    };
    this.scene = 0;
};
Spider.prototype = Object.create(Mob.prototype);
Spider.prototype.update = function() {
    this.move();
    this.changeDirection();
    
    this.healthBar();
    this.combat();
    this.fire();
    this.sensePlayer();
    if(dist(people[0].x, people[0].y, this.x, this.y) < this.attackRange || this.fireTime < 10) {
        this.speed = 0;
    } else {
        this.speed = this.maxSpeed;
    }
    this.scene += round(this.speed);
    this.draw(this.scene);
    this.scene += round(this.speed);
    if(this.scene > 99) {
        this.scene = 0;
    }
};

var Taruntula = function(x, y) {
    this.x = x;
    this.y = y;
    this.direction = random(-180, 180);
    this.targetDirection = this.targetDirection;
    this.maxHealth = 500;
    this.health = this.maxHealth;
    this.range = 600;
    this.attack = 60;
    this.maxSpeed = 3;
    this.speed = this.maxSpeed;
    this.attackRange = 50;
    this.reloadSpeed = 40;
    this.size = 50;
    this.reloadTime = -10;
    this.type = "Spider";
    this.aggressive = true;
    this.chargeTime = 0;
    this.chargeLast = 50;
    this.drawt = 0;
    this.rush = false;
    this.placeX = this.x;
    this.placeY = this.y;
    this.armour = 0;
};
Taruntula.prototype = Object.create(Mob.prototype);
Taruntula.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.direction + 90);
    for(var i = 0; i < 10; i++) {
        if(i === 0 || i === 5) {
            continue;
        }
        pushMatrix();
        translate(0, 0);
        rotate(-20 + i*40 - 90 + sin(this.drawt/2 + i*90)*5);
        for(var j = -2; j < 3; j++) {
            pushMatrix();
            for(var k = 0; k < 10; k++) {
                stroke(100 - (k%2)*10);
                line(k*3, -5, k*3, 5);
            }
            
            popMatrix();
            pushMatrix();
            rotate(-90);
            stroke(20 + j*5);
            if(i < 3 || i > 4 && i < 8) {
                line(j*2, 30, j + 10, 50 + sin(this.drawt/2 + i*90)*10);
            } else {
                line(j*2, 30, j - 10, 50 + sin(this.drawt/2 + i*90)*10);
            }
            popMatrix();
        }
        
        popMatrix();
    }
    for(var j = -1; j < 2; j++) {
        if(j === 0) {
            continue;
        }
        for(var i = 0; i < 5; i++) {
            fill(i*50);
            noStroke();
            pushMatrix();
            rotate(tan(this.drawt/5*j)/2);
            ellipse(j*5, -20, 10-i*2, 20-i*3);
            popMatrix();
        }
    }
    noStroke();
    for(var i = 0; i < 20; i++) {
        fill(120 - (i%10)*10);
        ellipse(0, i/2, 40 - i*3/2, 40 - i*2);
        ellipse(0, 35 + i, 50 - i*2, 60 - i*2);
    }
    for(var j = -1; j < 2; j++) {
            for(var k = 0; k < 5; k++) {
                fill(k*50, 0, 0);
                ellipse(j*8 + k/2*j, abs(j*3) - 18, 5 + abs(5*j) - k*2, 5 + abs(j*5) - k*2);
            }
        }
  
    popMatrix();
    this.drawt += (this.speed/2)*(16 + 2/3);
};
Taruntula.prototype.update = function() {
    this.move();
    this.changeDirection();
    //this.draw();
    this.healthBar();
    this.combat();
    if(dist(people[0].x, people[0].y, this.x, this.y) < this.attackRange && this.chareLast !== 50) {
        this.speed = 0;
    }
    this.drawt += this.speed*(16 + 2/3);
};

var ThrowingSpider =function(x, y) {
    this.x = x;
    this.y = y;
    this.direction = random(-180, 180);
    this.targetDirection = this.targetDirection;
    this.maxHealth = 150;
    this.health = this.maxHealth;
    this.range = 500;
    this.attack = 0;
    this.maxSpeed = 4;
    this.speed = this.maxSpeed;
    this.attackRange = 50;
    this.reloadSpeed = 50;
    this.fireRate = 70;
    this.fireTime = -10;
    this.size = 30;
    this.drawS = 0;
    this.reloadTime = -10;
    this.armour = 0;
    this.type = "Spider";
    this.aggressive = true;
    this.projectile = function() {
        mineShots.push(new Hook(this.x, this.y, 180 +  this.targetDirection, this.fireRange, 0, "Weapon"));
    };

    this.Aim = [];
    this.xspot = [];
    this.yspot = [];
    this.fireRange = 0;
    for(var i = 0; i < 12; i++) {
        this.xspot.push(cos(this.targetDirection)*i*25 + this.x);
        this.yspot.push(sin(this.targetDirection)*i*25 + this.y);
        this.Aim.push(true);
    }
};
ThrowingSpider.prototype = Object.create(Mob.prototype);
ThrowingSpider.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.direction + 90 + cos(this.drawS/2)*5);
    scale(2/3);
    for(var i = 0; i < 10; i++) {
        if(i === 0 || i === 5) {
            continue;
        }
        pushMatrix();
        translate(0, 0);
        rotate(-20 + i*40 + cos(this.drawS/2 + i*90)*10 + 180);
        for(var j = -2; j < 3; j++) {
            if(i%2 === 1) {
                stroke(100 + j*10, 100 + j*10, 0);
            } else{
                stroke(0 ,100 + j*10, 0);
            }
            pushMatrix();
            rotate(sin(this.drawS/2)*10);
            line(j, 0, j, 30);
            
            if(i < 3 || i > 4 && i < 8) {
                line(j, 30, j + 10, 60 + cos(this.drawS/2 + i*90)*10);
            } else {
                line(j, 30, j - 10, 60 + sin(this.drawS/2 + i*90)*10);
            }
            popMatrix();
        }
        
        popMatrix();
    }
    for(var j = -1; j < 2; j++) {
        if(j === 0) {
            continue;
        }
        for(var i = 0; i < 5; i++) {
            fill(i*50);
            noStroke();
            pushMatrix();
            rotate(tan(this.drawS/5*j)/2);
            ellipse(j*5, -20, 10-i*2, 20-i*3);
            popMatrix();
        }
    }
    noStroke();
    for(var i = 0; i < 20; i++) {
        if(i%4 < 3) {
            fill(100 + i*5, 100 + i*5, 0);
        } else {
            fill(0, i*5, 0);
        }
        ellipse(0, -5 + i/4, 30 - i*3/2, 40 - i*2);
        ellipse(0, i/2 + 25, 40 - i*2, 45 - i*2);
    }
    for(var j = -1; j < 2; j++) {
            for(var k = 0; k < 5; k++) {
                fill(0, k*50, 0);
                ellipse(j*8 + k/2*j, abs(j*3) - 18, 5 + abs(5*j) - k*2, 5 + abs(j*5) - k*2);
            }
        }
    popMatrix();
};
ThrowingSpider.prototype.update = function() {
    this.move();
    this.changeDirection();
    //this.draw();
    this.healthBar();
    this.combat();
    this.fire();
    this.sensePlayer();
    if(dist(people[0].x, people[0].y, this.x, this.y) < this.attackRange || this.fireTime < 20 || dist(people[0].x, people[0].y, this.x, this.y) < 200 && dist(people[0].x, people[0].y, this.x, this.y) > 150) {
        this.speed = 0;
    } else if(this.reloadTime >= this.reloadSpeed*3/2) {
        this.speed = this.maxSpeed;
    }
    this.drawS += (10*this.speed);
};

var RomanSoldier = function(x, y) {
    this.x = x;
    this.y = y;
    this.direction = random(-180, 180);
    this.targetDirection = this.targetDirection;
    this.maxHealth = 500;
    this.health = this.maxHealth;
    this.range = 600;
    this.attack = 60;
    this.maxSpeed = 4.5;
    this.speed = this.maxSpeed;
    this.attackRange = 50;
    this.reloadSpeed = 80;
    this.size = 40;
    this.reloadTime = -10;
    this.type = "Soldier";
    this.aggressive = true;
    this.shieldUp = false;
    this.armour = 2;
    this.drawT = 0;
    
};
RomanSoldier.prototype = Object.create(Mob.prototype);
RomanSoldier.prototype.draw = function() {
    var m = this.drawT;
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.direction + 90);
    stroke(200, 0, 0);
    strokeWeight(14);
    line(-10, 0, -10, sin(m/5 + 180)*20);
    line(10, 0, 10, sin(m/5)*20);
    if(this.shieldUp) {
        pushMatrix();
    fill(255, 200, 100);
        translate(-18, 0);
        rotate(sin(m/5)*0);
        rectMode(CORNER);
        strokeWeight(14);
        stroke(255, 200, 100);
        line(0, 0, 0, -25);
        noStroke();
        pushMatrix();
            translate(0, -25);
            rotate(-100);
            rect(-6, 0, 12, 25, 10);
            strokeWeight(12);
            stroke(255, 200, 100);
            line(0, 0, 0, 25);
            strokeWeight(5);
            noFill();
    stroke(150, 0, 0);
    arc(0, 10, 20, 60, -90, 90);
    stroke(200, 200, 0);
    strokeWeight(2);
    arc(0, 10, 20, 60, -80, 80);
            noStroke();
        popMatrix();
    popMatrix();
    
    
    // right Arm
    pushMatrix();
    scale(-1,1);
    fill(255, 200, 100);
        translate(-18, 0);
        rotate(-sin(m/5)*0);
        rectMode(CORNER);
        strokeWeight(14);
        stroke(255, 200, 100);
        line(0, 0, 0, -sin(m/5)*0);
        noStroke();
        pushMatrix();
            translate(0, -sin(m/5)*0);
            rotate(sin(m/5)*0 - 170);
            pushMatrix();
            strokeWeight(8);
            translate(0, 10);
            rotate(-80);
            stroke(20);
            line(-10, 0, 10, 0);
            strokeWeight(2);
            line(-10, -10, -10, 10);
            for(var i = -5; i < 6; i++) {
                stroke(175 + abs(i)*10);
                strokeWeight(2);
                line(-10, i, -60 + abs(i)*2, i);
            }
            popMatrix();
            strokeWeight(12);
            stroke(255, 200, 100);
            line(0, 0, 0, 15);
            noFill();
            
            noStroke();
        popMatrix();
    popMatrix();
    } else {
        pushMatrix();
    fill(255, 200, 100);
        translate(-18, 0);
        rotate(sin(m/5)*10);
        rectMode(CORNER);
        strokeWeight(14);
        stroke(255, 200, 100);
        line(0, 0, 0, sin(m/5)*15);
        noStroke();
        pushMatrix();
            translate(0, sin(m/5)*15);
            rotate(-sin(m/5)*30 - 180);
            rect(-6, 0, 12, 25, 10);
            strokeWeight(12);
            stroke(255, 200, 100);
            line(0, 0, 0, 25);
            noFill();
    strokeWeight(5);
    stroke(150, 0, 0);
    arc(0, 10, 20, 60, -90, 90);
    stroke(200, 200, 0);
    strokeWeight(2);
    arc(0, 10, 20, 60, -80, 80);
            noStroke();
        popMatrix();
    popMatrix();
    pushMatrix();
    scale(-1,1);
    fill(255, 200, 100);
        translate(-18, 0);
        rotate(-sin(m/5)*10);
        rectMode(CORNER);
        strokeWeight(14);
        stroke(255, 200, 100);
        line(0, 0, 0, -sin(m/5)*15);
        noStroke();
        pushMatrix();
            translate(0, -sin(m/5)*20);
            rotate(sin(m/5)*30 - 180);
            pushMatrix();
            strokeWeight(8);
            translate(0, 10);
            rotate(-80 + sin(m/5)*20);
            stroke(20);
            line(-10, 0, 10, 0);
            strokeWeight(2);
            line(-10, -10, -10, 10);
            for(var i = -5; i < 6; i++) {
                stroke(175 + abs(i)*10);
                strokeWeight(2);
                line(-10, i, -60 + abs(i)*2, i);
            }
            popMatrix();
            strokeWeight(12);
            stroke(255, 200, 100);
            line(0, 0, 0, 15);
            noFill();
            
            noStroke();
        popMatrix();
    popMatrix();
    }
    
    
    fill(200, 0, 0);
    rectMode(CENTER);
    noStroke();
    rect(0, 0, 35, 25, 5);
    for(var j = -1; j < 2; j++) {
        pushMatrix();
        scale(j);
        fill(255, 200, 100);
        ellipse(-18, 0, 20, 20);
        for(var i = 3; i > 0; i--) {
            fill(255 - 70*i);
            arc(-5 - i*5, 0, 15, 30 - i*5, 90, 270);
        }   
        popMatrix();
    }
    for(var i = 0; i < 10; i++) {
        
        fill(60 + i*10);
        ellipse(0, 0, 25 - i*2, 25 - i*2);
        
    }
    for(var i = -10; i < 11; i++) {
        fill(100 + (10 + i)*10, 0, 0);
        rect(0, 5 - (10 + i)/2, 10, 37 - (10 + i)*2);
    }
    
    popMatrix();
    this.drawT += this.speed*10;
    strokeWeight(2);
};
RomanSoldier.prototype.checkForShieldUp = function() {
    return dist(people[0].x, people[0].y, this.x, this.y) > 200 &&
           abs((this.direction) - (people[0].direction)) < 10 ||
           dist(people[0].x, people[0].y, this.x, this.y) > 200 &&
           abs((this.direction) - (people[0].direction)) > 350;
};
RomanSoldier.prototype.defend = function() {
    if(this.checkForShieldUp()) {
        this.shieldUp = true;
        
        
    } else {
        this.shieldUp = false;
    }
    if(this.shieldUp && this.reloadTime >= this.reloadSpeed*3/2) {
        this.speed = this.maxSpeed/3;
        this.armour = 8;
    } else if(this.reloadTime >= this.reloadSpeed*3/2) {
        this.speed = this.maxSpeed;
        this.armour = 2;
    }
};
RomanSoldier.prototype.update = function() {
    this.move();
    this.changeDirection();
    this.combat();
    this.defend();
    this.healthBar();

};

var Turret = function(x, y) {
    this.x = x;
    this.y = y;
    this.direction = random(-180, 180);
    this.targetDirection = this.targetDirection;
    this.maxHealth = 100;
    this.health = this.maxHealth;
    this.range = 500;
    this.attack = 20;
    this.maxSpeed = 0;
    this.speed = this.maxSpeed;
    this.fireRate = 10;
    this.fireTime = -10;
    this.size = 50;
    this.armour = 0;
    this.type = "Tower";

    this.drawT = 0;
    this.dead = false;
    this.projectile = function() {
        mineShots.push(new Bullet(this.x, this.y, 180 +  this.targetDirection, this.fireRange, this.attack, "Weapon", true, true, color(255, 0, 0)));
    };
    this.regenTime = 0;
    this.Aim = [];
    this.xspot = [];
    this.yspot = [];
    this.fireRange = 0;
    for(var i = 0; i < 15; i++) {
        this.xspot.push(cos(this.targetDirection)*i*25 + this.x);
        this.yspot.push(sin(this.targetDirection)*i*25 + this.y);
        this.Aim.push(true);
    }
};
Turret.prototype = Object.create(Mob.prototype);
Turret.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    rectMode(CENTER);
    strokeWeight(2);
    noStroke();
    fill(200, 0, 0);
    rect(0, 0, 50, 50, 10);
    fill(100, 50, 0);
    ellipse(0, 0, 50, 50);
    if(this.health > 0) {
        pushMatrix();
    rotate(this.targetDirection);
    translate(sin(this.drawT*2)*5, 0);
    fill(150, 75, 0);
    rect(0, 0, 60, 10, 5);
    fill(150);
    rect(0, 0, 55, 5);
    noFill();
    stroke(150, 75, 0);
    strokeWeight(5);
    arc(10, 0, 20, 60, -90, 90);
    stroke(200);
    strokeWeight(2);
    line(-25, 0, 10, 30);
    line(-25, 0, 10, -30);
    popMatrix();
    }
    
    strokeWeight(2);
    popMatrix();
};
Turret.prototype.regenerate = function() {
    if(this.health <= 0) {
        this.dead = true;
    }
    if(this.dead) {
        this.regenTime++;
    }
    if(this.regenTime >= 1800) {
        this.dead = false;
        this.health = this.maxHealth;
    }
    if(!this.dead) {
        this.regenTime = 0;
    }

};
Turret.prototype.update = function() {
    if(this.health > 0) {
        this.fire();
        this.sensePlayer();
    }
    this.move();
    this.draw();
    this.healthBar();
    this.regenerate();
    this.regenTime++;
    
};

var ScarabBeetle = function(x, y) {
    this.x = x;
    this.y = y;
    this.direction = random(-180, 180);
    this.targetDirection = this.targetDirection;
    this.maxHealth = 50;
    this.health = this.maxHealth;
    this.range = 300;
    this.attack = 5;
    this.maxSpeed = 4;
    this.speed = this.maxSpeed;
    this.attackRange = 40;
    this.reloadSpeed = 5;
    this.size = 25;
    this.reloadTime = -10;
    this.type = "Bugs";
    this.aggressive = true;
    this.fireTime = 0;
    this.armour = 0;
    
};
ScarabBeetle.prototype = Object.create(Mob.prototype);
ScarabBeetle.prototype.draw = function() {
    var m = millis();
    rectMode(CENTER);
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.direction + 90);
     scale(2/4);
    for(var i = 0; i < 8; i++) {
        if(i === 0 || i === 4) {
            continue;
        }
        pushMatrix();
        rotate(i*50 - 20 + sin(m/5 + i*30)*10);
        for(var j = -5; j < 5; j++) {
            stroke(0, 50 + j*10, 0);
            line(j/2, 0, j/2, 15 + abs(j*6));
        }
        
        popMatrix();
    }
    noStroke();
    fill(0, 100, 0);
    ellipse(0, 0, 20, 50);
    fill(200, 200, 0);
    ellipse(-8, -15, 5,5);
    ellipse(8, -15, 5,5);
    
    noStroke();
    for(var i = 0; i < 10; i++) {
        fill(i*20 + 50, i*20 + 50, 0);
        rect(0, 10, 35 - i*3.5, 20 - i*2, 0);
    }
    for(var i = 0; i < 10; i++) {
        fill(i*20 + 50, i*20 + 50, 0);
        rect(0, 10, 35 - i*3.5, 20 - i*2, 0);
        fill(0, 50 + i*20, 0);
        triangle(0, -20 + i*3/2, 20 - i, i/2, -20 + i, i/2);
        quad(-20 + i, i, -15 + i, 40 - i, 0, 50 - i, 0, 15 + i);
        pushMatrix();
        scale(-1, 1);
        quad(-20 + i, i, -15 + i, 40 - i, 0, 50 - i, 0, 15 + i);
        popMatrix();
    }
    for(var i = -1; i < 2; i++) {
        pushMatrix();
        scale(i, 1);
        translate(-18, 20);
        rotate(sin(m)*20 + 30);
        stroke(150, 0, 150, 120);
        fill(100, 0, 100, 60);
        arc(-25, 0, 50, 30, 0, 180);
        arc(-40, 0, 40, 50, 0, 180);
        rotate(-20);
        arc(-10, 5, 30, 30, 0, 180);
        popMatrix();
    }
    popMatrix();
};
ScarabBeetle.prototype.update = function() {
    this.move();
    this.changeDirection();
    this.healthBar();
    this.combat();
};



people.push(new Player(masterX + floor(rows/2) * 50 - 50, -100));

var Currency = function(x, y, direction) {
    this.x = x;
    this.y = y;
    this.direction = direction;
    this.size = 15;
    this.Currencytype = this.Currencytype;
    this.onGround = true;
};
Currency.prototype.moveToPlayer = function() {
    var direction = atan2(people[0].y - this.y, people[0].x - this.x);
    var distance = dist(this.x, this.y, people[0].x, people[0].y);
    var xspd = 0;
    var yspd = 0;
    var speed = (50 - distance)/5;
    var spd = constrain(speed, 0, 5);
    if(distance < 50) {
        xspd = cos(direction)*spd;
        yspd = sin(direction)*spd;
    }
    this.x += xspd - mxspd;
    this.y += yspd - myspd;
};
Currency.prototype.checkForPickUp = function() {
    return dist(this.x, this.y, people[0].x, people[0].y) < 5;
};
Currency.prototype.Collect = function() {
    if(this.checkForPickUp()) {
        this.pickUp();
        this.onGround = false;
    }
    
};

var Gold = function(x, y, direction) {
    this.x = x;
    this.y = y;
    this.direction = direction;
    this.size = 10;
    this.Currencytype = gold;
};
Gold.prototype = Object.create(Currency.prototype);
Gold.prototype.draw = function() {
    strokeWeight(2);
    fill(250, 250, 0);
    stroke(250, 150, 0);
    ellipse(this.x, this.y, this.size, this.size);
};
Gold.prototype.pickUp = function() {
    gold++;
};
Gold.prototype.update = function() {
    this.draw();
    this.Collect();
    this.moveToPlayer();
};

var Ruby = function(x, y) {
    this.x = x;
    this.y = y;
    this.size = 15;
    this.Currencytype = redGems;
};
Ruby.prototype = Object.create(Currency.prototype);
Ruby.prototype.draw = function() {
    strokeWeight(1);
    for(var i = 0; i < 3; i++) {
        stroke(250 - i*50, 0, 0);
        fill(100 + i*50, 0, 0);
        rect(this.x, this.y, this.size*5/8 - i*5, this.size - i*5, 5);
        
    }
};
Ruby.prototype.pickUp = function() {
    redGems++;
};
Ruby.prototype.update = function() {
    this.draw();
    this.Collect();
    this.moveToPlayer();
};

var Emerald = function(x, y) {
    this.x = x;
    this.y = y;
    this.size = 15;
    this.Currencytype = redGems;
};
Emerald.prototype = Object.create(Currency.prototype);
Emerald.prototype.draw = function() {
    strokeWeight(1);
    for(var i = 0; i < 3; i++) {
        stroke(0, 250 - i*50, 0);
        fill(0, 100 + i*50, 0);
        rect(this.x, this.y, this.size + i*2, this.size - i*6);
        
    }
};
Emerald.prototype.pickUp = function() {
    greenGems++;
};
Emerald.prototype.update = function() {
    this.draw();
    this.Collect();
    this.moveToPlayer();
};

var Amethyst = function(x, y) {
    this.x = x;
    this.y = y;
    this.size = 15;
};
Amethyst.prototype = Object.create(Currency.prototype);
Amethyst.prototype.draw = function() {
    strokeWeight(1);
    stroke(200, 0, 200);
    fill(100, 0, 100);
    triangle(this.x, this.y - this.size*2/3, this.x + 4, this.y -3, this.x - 4, this.y - 3);
    fill(75, 0, 75);
    rect(this.x, this.y + 4, this.size/2, this.size);
    fill(200, 0, 200);
    triangle(this.x - 5, this.y - this.size/2 + 7, this.x + 3 - 5, this.y - 9/4 + 7, this.x - 3 - 5, this.y - 9/4 + 7);
    fill(125, 0, 125);
    rect(this.x - 6, this.y + 8, this.size/4 + 2, this.size/2);
};
Amethyst.prototype.pickUp = function() {
    purpleGems++;
};
Amethyst.prototype.update = function() {
    this.draw();
    this.Collect();
    this.moveToPlayer();
};

var Sapphire = function(x, y) {
    this.x = x;
    this.y = y;
    this.size = 10;
};
Sapphire.prototype = Object.create(Currency.prototype);
Sapphire.prototype.draw = function() {
    strokeWeight(1);
    stroke(0, 0, 255);
    fill(0, 0, 100);
    ellipse(this.x, this.y, this.size*2, this.size*3/2);
    for(var i = 0; i < 3; i++) {
        strokeWeight(1.5);
        stroke(0, 0, 255);
        fill(0, 0, 150, 100);
        pushMatrix();
        translate(this.x, this.y);
        rotate(i*120);
        arc(0, 3, this.size, this.size, 0, 270);
        popMatrix();
    }
    
};
Sapphire.prototype.pickUp = function() {
    blueGems++;
};
Sapphire.prototype.update = function() {
    this.draw();
    this.Collect();
    this.moveToPlayer();
};

var Fossile = function(x, y) {
    this.x = x;
    this.y = y;
    this.xPos = [];
    this.yPos = [];
    this.Color = [];
    for(var i = 0; i < 10; i++) {
        var Color = random(255);
        this.xPos.push(random(-10, 10));
        this.yPos.push(random(-10, 10));
        this.Color.push(color(Color, Color/2, 0));
    }
};
Fossile.prototype = Object.create(Currency.prototype);
Fossile.prototype.draw = function () {
    pushMatrix();
    translate(this.x, this.y);
    for(var i = 0; i < 10; i++) {
        fill(this.Color[i]);
        noStroke();
        ellipse(this.xPos[i], this.yPos[i], 10, 10);
    }
    popMatrix();
};
Fossile.prototype.update = function () {
    this.draw();
    this.Collect();
    this.moveToPlayer();
};
Fossile.prototype.pickUp = function() {
    relicCount++;
};


var Block = function(x, y) {
    this.originalX = x;
    this.originalY = y;
    this.x = this.originalX;
    this.y = this.originalY;
    this.broken = false;
    this.health = 100;
    this.size = 50;
    this.reveal = false;
    this.neighbors = 4;
    this.hit = 0;
};
Block.prototype.blackedOut = function() {
    fill(0);
    noStroke();
    rect(this.x, this.y, this.size, this.size);
};
Block.prototype.hidden = function() {

    if(dist(this.x, this.y, people[0].x, people[0].y) < 60 || this.neighbors !== 4 || this.health < this.maxHealth) {
        this.reveal = true;
    }

    if(this.reveal === true) {
        this.draw();
    }
    if(this.reveal === false) {
        this.blackedOut();
    }
};
Block.prototype.neighbor = function(blocks) {
    if(this.health <= 0 && dist(this.x, this.y, blocks.x, blocks.y) <= 60) {
        blocks.neighbors--;
    }
};
Block.prototype.highlight = function() {
    pushMatrix();
    translate(this.x, this.y);
    var hit = constrain(this.hit, 0, 255);
    stroke(hit, 0, 0, hit);
    noFill();
    rect(0, 0, this.size, this.size);
    this.hit-= 10;
    popMatrix();
};
Block.prototype.isMouseInside = function() {
    return mouseX >= this.x - this.size/2 &&
           mouseX <= this.x + this.size/2 &&
           mouseY >= this.y - this.size/2 &&
           mouseY <= this.y + this.size/2;
};
Block.prototype.checkForObstruction = function(people) {
    var distance = dist(this.x, this.y, people.x, people.y);
    return distance <= this.size/2 + people.size/2 &&
           people.type !== "Bugs";
};
Block.prototype.obstruct = function(people) {
    var direc = atan2(people.y - this.y, people.x - this.x);
    var distance = dist(this.x, this.y, people.x, people.y);
    
    if(people.x - people.size*3/10 < this.x + this.size/2 && abs(direc) <= 45  && people.type !== "Bugs") {
        people.x = this.x + this.size/2 + people.size*3/10;
    } else if(people.x + people.size*3/10 > this.x - this.size/2 && direc >= 135 || direc <= -135 && people.x + people.size*3/10 > this.x - this.size/2 && people.type !== "Bugs") {
        people.x = this.x - this.size/2 - people.size*3/10;
    } else if(people.y - people.size*3/10 < this.y + this.size/2 && direc > 45 && direc < 135 && people.type !== "Bugs") {
        people.y = this.y + this.size/2 + people.size*3/10;
    } else if(people.y + people.size*3/10 > this.y - this.size/2 && direc < -45 && direc > -135 && people.type !== "Bugs") {
        people.y = this.y - this.size/2 - people.size*3/10;
    }

};
Block.prototype.runCode = function() {
    for(var i = 0; i < people.length; i++) {
        this.obstruct(people[i]);
    }
    if(this.health <= 0) {
        this.broken = true;
    }
};
Block.prototype.checkForBlockage = function(object) {
    return object.x < this.x + this.size/2 &&
           object.x > this.x - this.size/2 &&
           object.y < this.y + this.size/2 &&
           object.y > this.y - this.size/2 &&
           this.reveal === true;
};
Block.prototype.centerActivate = function() {
    for(var i = 0; i < centers.length; i++) {
        if(this.checkForBlockage(centers[i])) {
            centers[i].uncovered = true;
            this.health = 0;
        }
    }
};
Block.prototype.Broken = function() {
    if(this.health <= 0) {
        this.drop();
        this.broken = true;
        if(scene === 3) {   
            mineHealth -= 75;
        }
    }
    this.centerActivate();
};
Block.prototype.rCInsides = function() {
    this.Broken();
  
    for(var i = 0; i < people.length; i++) {
        this.obstruct(people[i]);
    }
    for(var i = 0; i < blocks.length; i++) {
        this.neighbor(blocks[i]); 
    }
    this.hidden();

    this.highlight();

};

var DirtBlock = function(x, y) {
    this.x = x;
    this.y = y;
    this.broken = false;
    this.size = 50;
    this.maxHealth = 75;
    this.health = this.maxHealth;
    this.reveal = false;
    this.neighbors = 4;
    this.hit = 0;
    this.type = "Dirt";
    this.draw = function() {
         pushMatrix();
         translate(this.x, this.y);
        image(imgs[3], 0, 0);
         popMatrix();
    };

};
DirtBlock.prototype = Object.create(Block.prototype);
DirtBlock.prototype.runCode = function() {
    this.rCInsides();
    
};
DirtBlock.prototype.drop = function() {
    currencys.push(new Gold(this.x, this.y, 100));
    if(random(1) < 0.1 && relicCount < totalRelics.length) {
        currencys.push(new Fossile(this.x, this.y));
    }
};
DirtBlock.prototype.update = function() {
    this.x -= mxspd;
    this.y -= myspd;
};


var Stone = function(x, y) {
    this.x = x;
    this.y = y;
    this.broken = false;
    this.size = 50;
    this.maxHealth = 300;
    this.health = this.maxHealth;
    this.reveal = false;
    this.neighbors = 4;
    this.hit = 0;
    this.type = "Stone";
    this.draw = function() {
         pushMatrix();
         translate(this.x, this.y);
        image(imgs[4], 0, 0);
         popMatrix();
    };
};
Stone.prototype = Object.create(Block.prototype);
Stone.prototype.drop = function() {
    for(var i = 0; i < 1; i++) {
        var randDist = random(20);
        var direct = random(360);
        currencys.push(new Gold(this.x + cos(direct)*randDist, this.y + cos(direct)*randDist));
        
    }
};
Stone.prototype.runCode = function() {
    this.rCInsides();
};
Stone.prototype.update = function() {
    this.x -= mxspd;
    this.y -= myspd;
};

var BedRock = function(x, y, size) {
    this.x = x;
    this.y = y;
    this.broken = false;
    this.size = size || 50;
    this.health = 300;
    this.reveal = false;
    this.neighbors = 4;
    this.hit = 0;
    this.draw = function() {
         pushMatrix();
         translate(this.x, this.y);
        image(imgs[5], 0, 0);
         popMatrix();
    };
};
BedRock.prototype = Object.create(Block.prototype);
BedRock.prototype.runCode = function() {
    this.broken = false;
    this.draw();
    for(var i = 0; i < people.length; i++) {
        this.obstruct(people[i]);
    }
};
BedRock.prototype.update = function() {
    this.x -= mxspd;
    this.y -= myspd;
};

var posx = [];
var posy = [];
var colorgold = [];
var GoldBlock = function(x, y) {
    this.x = x;
    this.y = y;
    this.broken = false;
    this.size = 50;
    this.maxHealth = 325 + random(-50, 50);
    this.health = this.maxHealth;
    this.value = floor(random(10, 25));
    this.reveal = false;
    this.neighbors = 4;
    this.hit = 0;
    this.type = "Gold";
    this.draw = function() {
         pushMatrix();
         translate(this.x, this.y);
        image(imgs[6], 0, 0);
         popMatrix();
    };
};
GoldBlock.prototype = Object.create(Block.prototype);
GoldBlock.prototype.drop = function() {
    for(var i = 0; i < this.value*1.5; i++) {
        var randDist = random(20);
        var direct = random(360);
        var xpos = cos(direct)*randDist;
        var ypos = sin(direct)*randDist;
        currencys.push(new Gold(this.x + xpos, this.y + ypos));
    }
};
GoldBlock.prototype.runCode = function() {
    this.rCInsides();
};
GoldBlock.prototype.update = function() {
    this.x -= mxspd;
    this.y -= myspd;
};

var colorRuby = [];
var RubyBlock = function(x, y) {
    this.x = x;
    this.y = y;
    this.size = 50;
    this.maxHealth = 350 + random(-50, 50);
    this.health = this.maxHealth;
    this.value = floor(random(3,5));
    this.reveal = false;
    this.neighbors = 4;
    this.hit = 0;
    this.type = "Ruby";this.draw = function() {
         pushMatrix();
         translate(this.x, this.y);
        image(imgs[7], 0, 0);
         popMatrix();
    };
};
RubyBlock.prototype = Object.create(Block.prototype);
RubyBlock.prototype.drop = function() {
    currencys.push(new Ruby(this.x, this.y));
};
RubyBlock.prototype.runCode = function() {
    this.rCInsides();
};
RubyBlock.prototype.update = function() {
    this.x -= mxspd;
    this.y -= myspd;
};

var colorEmerald = [];
var EmeraldBlock = function(x, y) {
    this.x = x;
    this.y = y;
    this.size = 50;
    this.maxHealth = 350 + random(-50, 50);
    this.health = this.maxHealth;
    this.value = floor(random(3,4));
    this.reveal = false;
    this.neighbors = 4;
    this.hit = 0;
    this.type = "Emerald";
    this.draw = function() {
         pushMatrix();
         translate(this.x, this.y);
        image(imgs[8], 0, 0);
         popMatrix();
    };
};
EmeraldBlock.prototype = Object.create(Block.prototype);
EmeraldBlock.prototype.drop = function() {
    currencys.push(new Emerald(this.x, this.y));
};
EmeraldBlock.prototype.runCode = function() {
    this.rCInsides();
};
EmeraldBlock.prototype.update = function() {
    this.x -= mxspd;
    this.y -= myspd;
};

var colorAmethyst = [];
var AmethystBlock = function(x, y) {
    this.x = x;
    this.y = y;
    this.size = 50;
    this.maxHealth = 350 + random(-50, 50);
    this.health = this.maxHealth;
    this.value = floor(random(3,4));
    this.reveal = false;
    this.neighbors = 4;
    this.hit = 0;
    this.type = "Amethyst";
    this.draw = function() {
         pushMatrix();
         translate(this.x, this.y);
        image(imgs[9], 0, 0);
         popMatrix();
    };
};
AmethystBlock.prototype = Object.create(Block.prototype);
AmethystBlock.prototype.drop = function() {
    currencys.push(new Amethyst(this.x, this.y));
};
AmethystBlock.prototype.runCode = function() {
    this.rCInsides();
};
AmethystBlock.prototype.update = function() {
    this.x -= mxspd;
    this.y -= myspd;
};

var colorSapphire = [];
var SapphireBlock = function(x, y) {
    this.x = x;
    this.y = y;
    this.size = 50;
    this.maxHealth = 350 + random(-50, 50);
    this.health = this.maxHealth;
    this.value = floor(random(3,4));
    this.reveal = false;
    this.neighbors = 4;
    this.hit = 0;
    this.type = "Sapphire";
    this.draw = function() {
         pushMatrix();
         translate(this.x, this.y);
        image(imgs[10], 0, 0);
         popMatrix();
    };
};
SapphireBlock.prototype = Object.create(Block.prototype);
SapphireBlock.prototype.drop = function() {
    currencys.push(new Sapphire(this.x, this.y));
};
SapphireBlock.prototype.runCode = function() {
    this.rCInsides();
};
SapphireBlock.prototype.update = function() {
    this.x -= mxspd;
    this.y -= myspd;
};

var WebBlock = function(x, y) {
    this.x = x;
    this.y = y;
    this.size = 50;
    this.broken = false;
    this.maxHealth = 100;
    this.health = this.maxHealth;
    this.reveal = true;
    this.hit = 0;
    this.neighbors = 4;
    this.time = 300;
    this.type = "Web";
};
WebBlock.prototype = Object.create(Block.prototype);
WebBlock.prototype.draw = function() {
    this.highlight();
    fill(200);
    rectMode(CENTER);
    rect(this.x, this.y, this.size, this.size, 100);
};
WebBlock.prototype.drop = function() {
    effects.push(new WebNet(this.x, this.y, 100));
};
WebBlock.prototype.runCode = function() {
    this.rCInsides();
};
WebBlock.prototype.update = function() {
    this.x -= mxspd;
    this.y -= myspd;
    this.time--;
    if(this.time <= 0) {
        people.push(new Taruntula(this.x, this.y));
        this.health = 0;
    }
    
};


var Lava = function(x, y, number) {
    this.x = x;
    this.y = y;
    this.number = number;
    this.alive = true;
    this.size = 50;
    this.damage = 150;
    this.time = 1;
    this.flowTime = floor(random(12, 17));
};
Lava.prototype.checkForDeactivation = function(blocks) {
    return dist(this.x, this.y, blocks.x, blocks.y) < 25;
};
Lava.prototype.checkForPlayer = function(people) {
    return people.x > this.x - this.size/2 &&
           people.x < this.x + this.size/2 &&
           people.y < this.y + this.size/2 &&
           people.y > this.y - this.size/2 &&
           this.time%20 === 1;
};
Lava.prototype.damagePlayer = function() {
    if(this.checkForPlayer(people[0]) && this.alive === true) {
        people[0].health -= this.damage/2;
    }
    if(this.damage <= 0) {
        this.alive = false;
    }
};
Lava.prototype.deactivate = function() {
    for(var i = 0; i < blocks.length; i++) {
        if(this.checkForDeactivation(blocks[i])) {
            this.alive = false;
        }
    }
    for(var i = 0; i < lava.length; i++) {
        if(this.checkForDeactivation(lava[i]) && this.time < lava[i].time) {
            this.alive = false;
            
        }
    }
};
Lava.prototype.spread = function() {
    if(this.number > 0 && this.damage >= 20 && this.time%(this.flowTime) === 0 && this.alive === true) {
            for(var i = 0; i < 4; i++) {
                lava.push(new Lava(cos(i*90)*50 + this.x, sin(i*90)*50 + this.y, this.number - 1));
            }
        }
   
};
Lava.prototype.draw = function() {
    noStroke();
    fill(this.damage*5, this.damage, 25);
    rect(this.x, this.y, this.size, this.size);
};
Lava.prototype.checkForCurrency = function(currency) {
    return currency.x > this.x - this.size/2 &&
           currency.x < this.x + this.size/2 &&
           currency.y < this.y + this.size/2 &&
           currency.y > this.y - this.size/2;
};
Lava.prototype.destroyCurrency = function() {
    for(var i = 0; i < currencys.length; i++) {
        if(this.checkForCurrency(currencys[i])) {
            currencys.splice(i, 1);
        }
    }   
};
Lava.prototype.update = function() {
    this.deactivate();
    if(this.alive === true) {
        this.draw();
    }
    this.destroyCurrency();
    this.damagePlayer();
    this.spread();
    this.time++;
    this.damage-= 0.5;

    this.x -= mxspd;
    this.y -= myspd;
    
};


var Spawner = function(x, y, type) {
    this.x = x;
    this.y = y;
    this.uncovered = false;
    this.alive = true;
    this.type = type;
};
Spawner.prototype.spawn = function() {
    if(this.type === "Lava") {
        lava.push(new Lava(this.x, this.y, 10));
    }
    if(this.type === "Bug") {
        for(var i = 0; i < 5; i++) {
            people.push(new Bug(this.x, this.y));
        }
    } 
    if(this.type === "Mole") {
        people.push(new GiantMole(this.x, this.y));
    }
    if(this.type === "Spider") {
        for(var i = 0; i < 2; i++) {
            people.push(new Spider(this.x, this.y));
        }
    }
    
};
Spawner.prototype.update = function() {
    if(this.uncovered === true && this.alive === true) {
        this.spawn();
        this.alive = false;
    }

    this.x -= mxspd;
    this.y -= myspd;
};

var Person = function(config) {
    this.x = config.x;
    this.y = config.y;
    this.headDirec = -90;
    this.LArmDirec = 0;
    this.LForeArmDirec = this.LArmDirec - 90;
    this.RArmDirec = -185;
    this.RForeArmDirec = this.RArmDirec;
    this.size = 30;
    this.control = config.control || function() {};
    this.center = {x: this.x, y: this.y};
    this.neck = {x: this.center.x, y: this.center.y - this.size*1.5};
    this.head = {x: this.neck.x + cos(this.headDirec)*this.size, y: this.neck.y + sin(this.headDirec)*this.size};
    this.leftShoulder = {x: this.center.x + this.size*3/2, y: this.center.y - this.size};
    this.rightShoulder = {x: this.center.x - this.size*3/2, y: this.center.y - this.size};
    this.leftElbow = {x: this.leftShoulder.x + cos(this.LArmDirec)*this.size*3/2, y: this.leftShoulder.y + sin(this.LArmDirec)*this.size*3/2};
    this.leftWrist = { x: this.leftElbow.x + cos(this.LForeArmDirec)*this.size*3/2, y: this.leftElbow.y + sin(this.LForeArmDirec)*this.size*3/2};
    this.leftHand = {x: this.leftWrist.x + cos(-90)*(this.size/2), y: this.leftWrist.y + sin(-90)*(this.size/2)};
    this.rightElbow = {x: this.rightShoulder.x + cos(this.RArmDirec)*this.size*3/2, y: this.rightShoulder.y + sin(this.RArmDirec)*this.size*3/2};
    this.rightWrist = {x: this.rightElbow.x + cos(-180)*this.size*3/2, y: this.rightElbow.y + sin(-180)*this.size*3/2};
    this.rightHand = {x: this.rightWrist.x + cos(-90)*(this.size/2), y: this.rightWrist.y + sin(-90)*(this.size/2)};
    
    this.bodySkin = config.bodySkin || function() {
        rect(this.center.x, this.center.x, this.size*3, this.size*3);
    };
    this.neckSkin = config.neckSkin || function() {
        rect(0, -this.size/2, this.size*3/5, this.size);

    };
    this.headSkin = config.headSkin || function() {
        ellipse(0, -this.size/2, this.size*3/2, this.size*2);
    };
    this.leftArmSkin = config.leftArmSkin || function() {
        rect(this.size*3/4, 0, this.size*3/2, this.size*3/5);
    };
    this.leftForeArmSkin = config.leftForeArmSkin || function() {
        rect(this.size*3/4, 0, this.size*3/2, this.size*3/5);
    };
    this.leftWristSkin = config.leftWristSkin || function() {
        
    };
    
    this.leftHandSkin = config.leftHandSkin || function() {
        translate(this.leftHand.x, this.leftHand.y);
        ellipse(0, 0, 20, 20);
        resetMatrix();
    };
    this.rightArmSkin = config.rightArmSkin || function() {
        rect(-this.size*3/4, 0, this.size*3/2, this.size*3/5);
    };
    this.rightForeArmSkin = config.rightForeArmSkin || function() {
        rect(-this.size*3/4, 0, this.size*3/2, this.size*3/5);
    };
    this.rightHandSkin = config.rightHandSkin || function() {
        translate(this.rightHand.x, this.rightHand.y);
        ellipse(0, 0, 20, 20);
        resetMatrix();
    };
    this.rightWristSkin = config.rightWristSkin || function() {
        
    };
    this.drawBody = function() {
        translate(this.x, this.y);
        this.bodySkin();
        resetMatrix();
    };
    this.drawNeck = function() {
        translate(this.neck.x, this.neck.y);
        rotate(this.headDirec + 90);
        this.neckSkin();
        resetMatrix();
    };
    this.drawHead = function() {
        translate(this.head.x, this.head.y);
        rotate(this.headDirec + 90);
        this.headSkin();
        resetMatrix();
    };
    this.drawLeftArm = function() {
        translate(this.leftShoulder.x, this.leftShoulder.y);
        rotate(this.LArmDirec);
        this.leftArmSkin();
        resetMatrix();
    };
    this.drawLeftForeArm = function() {
        translate(this.leftElbow.x, this.leftElbow.y);
        rotate(this.LForeArmDirec);
        this.leftForeArmSkin();
        resetMatrix();
    };
    this.drawLeftWrist = function() {
        translate(this.leftWrist.x, this.leftWrist.y);
        this.leftWristSkin();
        resetMatrix();
    };
    this.drawLeftHand = function() {
        translate(this.leftHand.x, this.leftHand.y);
        this.leftHandSkin();
        resetMatrix();
    };
    this.drawRightArm = function() {
        translate(this.rightShoulder.x, this.rightShoulder.y);
        rotate(this.RArmDirec - 180);
        this.rightArmSkin();
        resetMatrix();
    };
    this.drawRightWrist = function() {
        translate(this.rightWrist.x, this.rightWrist.y);
        this.rightWristSkin();
        resetMatrix();
    };
    this.drawRightForeArm = function() {
        translate(this.rightElbow.x, this.rightElbow.y);
        rotate(this.RForeArmDirec + 180);
        this.rightForeArmSkin();
        resetMatrix();
    };
    this.drawRightHand = function() {
        translate(this.rightHand.x, this.rightHand.y);
        this.rightHandSkin();
        resetMatrix();
    };
    
    
};
Person.prototype.update = function() {
    this.control();
    
    this.body = [this.leftShoulder, this.leftElbow, this.leftWrist, this.leftHand, this.rightShoulder, this.rightElbow, this.rightWrist,
    this.rightHand];
    

    fill(255);
    rectMode(CENTER);

    this.drawNeck();
    this.drawBody();
    this.drawHead();
    this.drawLeftArm();
    this.drawLeftWrist();
    this.drawLeftForeArm();
    this.drawRightArm();
    this.drawRightWrist();
    this.drawRightForeArm();

    this.drawLeftHand();
    this.drawRightHand();
    this.center = {x: this.x, y: this.y};
    this.neck = {x: this.center.x, y: this.center.y - this.size*1.5};
    this.head = {x: this.neck.x + cos(this.headDirec)*this.size, y: this.neck.y + sin(this.headDirec)*this.size};
    this.leftShoulder = {x: this.center.x + this.size*3/2, y: this.center.y - this.size};
    this.rightShoulder = {x: this.center.x - this.size*3/2, y: this.center.y - this.size};
    this.leftElbow = {x: this.leftShoulder.x + cos(this.LArmDirec)*this.size*3/2, y: this.leftShoulder.y + sin(this.LArmDirec)*this.size*3/2};
    this.leftWrist = { x: this.leftElbow.x + cos(this.LForeArmDirec)*this.size*3/2, y: this.leftElbow.y + sin(this.LForeArmDirec)*this.size*3/2};
    this.leftHand = {x: this.leftWrist.x + cos(-90)*(this.size/2), y: this.leftWrist.y + sin(-90)*(this.size/2)};
    this.rightElbow = {x: this.rightShoulder.x + cos(this.RArmDirec)*this.size*3/2, y: this.rightShoulder.y + sin(this.RArmDirec)*this.size*3/2};
    this.rightWrist = {x: this.rightElbow.x + cos(this.RForeArmDirec)*this.size*3/2, y: this.rightElbow.y + sin(this.RForeArmDirec)*this.size*3/2};
    this.rightHand = {x: this.rightWrist.x + cos(-90)*(this.size/2), y: this.rightWrist.y + sin(-90)*(this.size/2)};
       for(var i = 0; i < this.body.length; i++) {
            //ellipse(this.body[i].x, this.body[i].y, this.size*3/5, this.size*3/5);
       
    }
    
    
};

var banker = new Person({
    x: 150,
    y: 500,
    control: function() {
        this.headDirec = -95 + sin(frameCount*2)*5;
        this.LArmDirec = sin(frameCount)*5 - 185;
        this.LForeArmDirec = this.LArmDirec + cos(frameCount*2 + 180)*10 + 70;
        this.RArmDirec = cos(frameCount)*15 + 200;
        this.RForeArmDirec = this.RArmDirec + cos(frameCount)*30 + 55;
    },
    bodySkin: function() {
        fill(250);
        quad(-45,-45, 45, -45, 15, 35, -15, 35);
        for(var i = 0; i < 20; i++) {
            stroke(200);
            line(-30, -40 + i*3, 30, -40 + i*3);
        }
        noStroke();
        fill(200);
        rect(0, 0, 7, 90);
        for(var i = 0; i < 7; i++) {
            fill(100);
            ellipse(0, -30 + i*10, 5, 5);
        }
        for(var i = 1; i > -2; i--) {
            if(i === 0) {
                continue;
            }
        fill(0);
        stroke(0);
        triangle(-15 *i, -30, -45*i, -45, -30*i, -60);
        triangle(-15*i,-30, -45*i, -45, -45*i, -15);
        triangle(-45 * i,-45, -15*i, -7.5, -30*i, 30);
        triangle(-45*i, -15, -30*i, 30, -30*i, -20);
        triangle(-15*i, -10, i, 45, -30*i, 30);
        
        triangle(0, -45, -15*i, -55, -15*i, -35);
        }
        ellipse(0, -45, 10, 10);
        fill(255, 0, 0);
    
    },
    headSkin: function() {
        noStroke();
        fill(255, 180, 90);
        ellipse(0, -this.size/2, this.size*3/2, this.size*2);
        fill(255);
        ellipse(10, -20, 10, 5);
        fill(0, 0, 0);
        ellipse(8, -20, 4, 4);
        rect(-10, -20, 10, 1);
        fill(255, 170, 50);
        rect(0, -15, 10, 20, 100);
        stroke(0, 0, 0);
        arc(-10, -25, 15, 5/2, -180, 0);
        arc(10, -25, 15, 10, -180, -20);
        line(-2, -4, -15, 0);
        line(2, -4, 15, 0);
        stroke(200, 50, 50);
        arc(0, 5, 20, 5, -180, 0);
        noStroke();
        strokeWeight(0);
    },
    leftArmSkin: function() {
        noStroke();
        fill(0);
        ellipse(0, 0, 30, 30);
        quad(0, -15, 0, 15, 45, 10, 45, -10);
    },
    leftForeArmSkin: function() {
        noStroke();
        fill(0);
        ellipse(0, 0, 20, 20);
        quad(0, -10, 0, 10, 45, 10, 45, -10);
        fill(255, 255, 255);
        quad(45, 10, 45, -10, 30, -15, 30, 15);
        fill(100);
        ellipse(35, 7, 5, 5);
    },
    rightArmSkin: function() {
        noStroke();
        fill(0);
        ellipse(0, 0, 30, 30);
        quad(0, -15, 0, 15, -45, 10, -45, -10);
    },
    rightForeArmSkin: function() {
        noStroke();
        fill(0);
        ellipse(0, 0, 20, 20);
        quad(0, -10, 0, 10, -45, 10, -45, -10);
        fill(255, 255, 255);
        quad(-45, 10, -45, -10, -30, -15, -30, 15);
        fill(100);
        ellipse(-35, 7, 5, 5);
    },
    leftWristSkin: function() {
        fill(255, 200, 100);
        rect(0, 0, 20, 20, 50);
    },
    rightWristSkin: function() {
        fill(255, 200, 100);
        rect(0, 0, 20, 20, 50);
    },
    leftHandSkin: function() {
        strokeWeight(2);
        stroke(250, 250, 0);
        noFill();
        ellipse(0, -7.5, 4, 15);
        strokeWeight(1);
        noStroke();
        fill(255, 180, 80);
        pushMatrix();
        translate(2 ,0);
        rotate(-20);
        ellipse(0, 0, 7.5, 15);
        popMatrix();
        fill(255, 200, 100);
        quad(-15, 10, -10, 15, 5, 8, 0, 0);
        for(var i = 0; i < 4; i++) {
            ellipse(-15 + i*4, 10 - i*3, 4 + i*1.5, 4 + i*1.5);
        }
        
        

    },
    rightHandSkin: function() {
        pushMatrix();
        rotate(-30);
        rect(0, 10, 20, 10, 10);
        popMatrix();
        pushMatrix();
        rotate(50);
        for(var i = 0; i < 3; i++) {
            fill(255, 200, 100);
            rect(0, i*(5), 20, 5, 20);
        }
        rotate(240);
        rect(5, 10, 10, 5, 50);
        popMatrix();
        strokeWeight(2);
        stroke(0, 200, 200);
        fill(0, 255, 255);
        triangle(5, 0, -6, -10, 15, -10);
        quad(-6, -10, 15, -10, 10, -15, 0, -15);
        stroke(255);
        line(5, 0, 10, -10);
        line(5, 0, 0, -10);
        line(0, -10, 2.5, -15);
        line(10, -10, 7.5, -15);
    },

});
var ShopKeeper = new Person({
    x: 150,
    y: 500,
    control: function() {
        this.headDirec = -90 + sin(5*frameCount)*2;
        this.LArmDirec = sin(105)*5 - 324;
        this.LForeArmDirec = this.LArmDirec + cos(2)*10 + -21;
        this.RArmDirec = sin(frameCount)*5 + 60;
        this.RForeArmDirec = this.RArmDirec + cos(frameCount*2)*5 - 85;
    },
    headSkin: function() {
        noStroke();
        fill(200, 150, 75);
        ellipse(0, 0, 50, 50);
        
        // eyes
        strokeWeight(3);
        noFill();
        for(var i = -1; i < 2; i++) {
            if(i === 0) {
                continue;
            }
            stroke(200);
            arc(-15*i, 0, 20, 2, -180, 0);
            stroke(0);
            line(-8*i, 2, -18*i, 2);
        }
        noStroke();
        fill(200, 120, 50);
        rect(0, -10, 10, 40, 50);
        //hat
        fill(200, 200, 0);
        pushMatrix();
        translate(-5, 12);
        beginShape();
        vertex(-60, -15);
        vertex(60, -15);
        bezierVertex(25, -30, 30, -15, 20, -40);
        vertex(-15, -45);
        bezierVertex(-15, -10, -45, -24,-60, -15);
        endShape();
        popMatrix();
        noFill();
        stroke(200);
        for(var i = -1; i < 2; i++) {
            if(i === 0) {
                continue;
            }
            beginShape();
            vertex(-5*i, 10);
            bezierVertex(-10*i, 10, -20*i, 10, -20*i, 50);
            endShape();
        }
        stroke(79, 20, 20);
        fill(175, 25, 25);
        arc(0, 20, 20, 5, -180, 0);
    },
    neckSkin: function() {
        noStroke();
        fill(190, 120, 55);
        rect(0, 0, 30, 40);
    },
    rightHandSkin: function() {
        noStroke();
        
        fill(50, 100, 0);
        ellipse(10, 30, 20, 30);
        for(var i = -1; i < 2; i++) {
            pushMatrix();
            translate(10, 0);
            rotate(-30*i);
            ellipse(0, -5, 5, 20);
            popMatrix();
        }
        fill(255, 255, 0);
        textAlign(CENTER, CENTER);
        text("$", 10, 30);
        for(var i = 0; i < 4; i++) {
            noStroke();
            fill(200, 150, 75);
            rect(10 - i, i*5, 25 - i*2, 5, 10);
        }
    },
    bodySkin: function() {
        fill(0, 0, 255);
        quad(-40, -45, 40, -45, 50, 45, -50, 45);
        fill(100, 0, 0);
        stroke(255, 0, 0);
        beginShape();
        vertex(-15, -45);
        vertex(0, -20);
        vertex(-10, 0);
        vertex(-30, -45);
        endShape();
        beginShape();
        vertex(15, -45);
        vertex(35, -45);
        bezierVertex(0, 10, 20, -10, -35, 40);
        vertex(-45, 30);
        bezierVertex(-20, 10, 0, -10, 15, -45);
        endShape();
        
    },

    leftArmSkin: function() {
        noStroke();
        fill(0, 0, 150);
        ellipse(0, 0, 30, 30);
        quad(0, -15, 0, 15, 45, 10, 45, -10);
    },
    leftForeArmSkin: function() {
        noStroke();
        fill(0, 0, 150);
        ellipse(0, 0, 20, 20);
        quad(0, -10, 0, 10, 45, 10, 45, -10);

        quad(45, 30, 45, -10, 0, -10, 0, 10);

    },
    rightArmSkin: function() {
        noStroke();
        fill(0, 0, 150);
        ellipse(0, 0, 30, 30);
        quad(0, -15, 0, 15, -45, 10, -45, -10);
    },
    rightForeArmSkin: function() {
        noStroke();
        fill(0, 0, 150);
        ellipse(0, 0, 20, 20);
        quad(0, -10, 0, 10, -45, 10, -45, -10);
        quad(-45, 10, -45, -40, 0, -10, 0, 10);

    },
    leftWristSkin: function() {
        fill(200, 150, 75);
        rect(0, 0, 20, 20, 50);
    },
    rightWristSkin: function() {
        fill(200, 150, 75);
        rect(0, 0, 20, 20, 50);
    },
    leftHandSkin: function() {
        var m = millis();
        for(var i = 0; i < 4; i++) {
            pushMatrix();
            translate(2, 13);
            rotate(cos((m*60/1000)*10/2 + i*45)*30 - 20);
            rectMode(CORNER);
            fill(200 - i*8/3, 150 - i*2, 75 - i);
            rect(0, 0, 20 + i*2, 5);
            popMatrix();
        }
        rectMode(CENTER);
    },
    
});


var Tool = function(config) {
    this.trueX = cos(people[0].direction+20)*-25;
    this.trueY = sin(people[0].direction+20)*-25;
    this.x = people[0].x + this.trueX;
    this.y = people[0].y + this.trueY;
    this.time = 0;
    this.dangerLv = config.dangerLv || "Neutral";
    this.energyReq = config.energyReq;
    this.instability = config.instability || 0;
    this.name = config.name;
    this.impact = config.impact || true;
    this.rateOfFire = config.rateOfFire || 5;
    this.numOfRoundsFired = config.numOfRoundsFired || 1;
    this.trueDirection = atan2(mouseY - (this.y + this.trueY), mouseX - (this.x + this.trueX)) + 180;
    this.range = config.range;
    this.damage = config.damage;
    this.type = config.type;
    this.draw = config.draw || function() {};
    this.profile = config.profile;
    this.recoil = 0;
    this.firespt = 0;
    this.originalSpt = 0;
    this.color = config.color || color(255);
    this.fire = config.fire || function() {
        mineShots.push(new Bullet(this.x + this.trueX, this.y + this.trueY, this.trueDirection, this.range, this.damage, this.type, this.impact, false, this.color));
    };
    this.heatUp = 0;
    this.goldCost = config.goldCost;
    this.redGemCost = config.redGemCost;
    this.greenGemCost = config.greenGemCost;
    this.purpleGemCost = config.purpleGemCost;
    this.blueGemCost = config.blueGemCost;
    this.DPS = config.DPS || (this.damage*(60/this.rateOfFire/100)*this.numOfRoundsFired*10);
    this.description = config.description || function() {};
    this.rarity = config.rarity || "Normal";
    
};
Tool.prototype.checkForMine = function() {
    return this.time >= this.rateOfFire &&
           mouseIsPressed && 
           mouseButton === LEFT &&
           batteryPower >= this.energyReq &&
           scene === 3 ||
           this.time >= this.rateOfFire &&
           mouseIsPressed && 
           mouseButton === LEFT &&
           batteryPower >= this.energyReq &&
           scene === 13;
};
Tool.prototype.battery = function() {
    pushMatrix();
    translate(this.x, this.y);
    rotate(people[0].direction);
    noFill();
    strokeWeight(1);
    if(this.name !== "Flame Thrower") {
    stroke(0, 255, 255);
    arc(4, -8, 35, 30, -170, 20);
    }
    noStroke();
    fill(34, 69, 6);
    arc(9, 0, 20, 35, -105, 105);
    fill(97, 97, 97);
    ellipse(11, -6, 10, 10);
    ellipse(11, 6, 10, 10);
    fill(238, 255, 0);
    rect(20, -5, 3, 5);
    
    popMatrix();
    
};
Tool.prototype.mine = function() {
    this.trueX = cos(people[0].direction + 10)*-35;
    this.trueY = sin(people[0].direction + 10)*-35;
    this.trueDirection = atan2(mouseY - (this.y + this.trueY), mouseX - (this.x + this.trueX)) + 180;
    
    if(this.checkForMine() && time > 5) {
        this.fire();
        this.time = 0;
        batteryPower -= this.energyReq;
        mineHealth -= this.instability;
        this.recoil = -20;
        
    }
    this.recoil = (this.originalSpt - this.recoil)/3;
    this.time++;
};
Tool.prototype.update = function() {
    this.draw(); 
    this.battery();
    this.mine();
    this.x = people[0].x + mineTrembleX;
    this.y = people[0].y + mineTrembleY;
};


var Gadget = function(config) {
    this.x = config.x;
    this.y = config.y;
    this.type = "Gadget";
    this.activationKey = config.activationKey;
    this.name = config.name;
    this.numberOfUses = config.numberOfUses;
    this.usesLeft = this.numberOfUses;
    this.effect = config.effect || function() {};
    this.draw = config.draw || function() {};
    this.conditions = config.conditions || function() {};
    this.goldCost = config.goldCost;
    this.redGemCost = config.redGemCost;
    this.greenGemCost = config.greenGemCost;
    this.purpleGemCost = config.purpleGemCost;
    this.blueGemCost = config.blueGemCost;
    this.reload = 0;
    this.reloadTime = config.reloadTime;
    this.description = config.description || function() {};
};
Gadget.prototype.checkForUse = function() {
    return this.conditions() &&
           this.usesLeft > 0 &&
           this.reload >= this.reloadTime;
};
Gadget.prototype.use = function() {
    if(inputs[this.activationKey] && this.checkForUse()) {
        this.effect();
        this.usesLeft--;
        this.reload = 0;
    }
};
Gadget.prototype.gameUsage = function(x, y) {
    if(scene === 3) {
        this.use();
        this.reload++;
    for(var i = 0; i < this.usesLeft; i++) {
        noFill();
        if(this.checkForUse()) {
            stroke(0, 255, 0);
        } else {
            stroke(255, 0, 0);
        }
        pushMatrix();
        translate(x, y);
        if(this.activationKey === 16) {
            text("Shift", 0, 30);
        } else {
            text("Space", 0, 30);
        }
        scale(-1, 1);
        arc(0, 30, 50, 20, (180/this.numberOfUses)*(i), (180/this.numberOfUses)*(i+1) + 10);
        popMatrix();        
    }
    }
};
Gadget.prototype.profile = function(x, y, angle, Size) {
    this.gameUsage(x, y);
    this.draw(x, y, angle, Size);
    pushMatrix();
    textSize(15);
    fill(255);
        translate(x, y);
        if(this.activationKey === 16 && scene === 3) {
            text("Shift", 0, 30);
        } else if (scene === 3) {
            text("Space", 0, 30);
        }
    popMatrix();
};


var spin = 0;

items[2].push(new Gadget({
    name: "First Aid",
    goldCost: 75,
    redGemCost: 0,
    greenGemCost: 0,
    blueGemCost: 0,
    purpleGemCost: 0,
    numberOfUses: 2,
    reloadTime: 50,
    activationKey: 16,
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "The First Aid kit provides a large boost in health \n perfect if you need a infusion of health while battling beasts in the mine";
        message.split();
        textSize(20);
        fill(200, 0, 0);
        text("Number Of Uses - " + this.numberOfUses, 200, 250);
        fill(255);
        textSize(15);
        text(message, x, y);
    },
    draw: function(x, y, angle, Size) {
        translate(x, y);
        scale(Size);
        rectMode(CENTER);
        noStroke();
        for(var i = 0; i < 10; i++) {
            fill(75 - i*5, 75, 75 - i*5);
            rect(0, 0, 80, 50 - i, 10 + i*5);
        }
        for(var i = 0; i < 10; i++) {
            stroke(50 + i*5);
            noFill();
            arc(0, -25 - i/2, 35 + i/2, 30, -180, 0);
        }
        noStroke();
        fill(0, 50, 0);
        ellipse(0, 0, 35, 35);
        fill(200, 0, 0);
        noStroke();
        rect(0, 0, 10, 30);
        rect(0, 0, 30, 10);
        resetMatrix();
    },
    conditions: function() {
        return people[0].health < 1000;
    },
    effect: function() {
        people[0].health += 150;
    }, 
    
}));
items[2].push(new Gadget({
    name: "Battery Charger",
    goldCost: 80,
    redGemCost: 0,
    greenGemCost: 0,
    blueGemCost: 0,
    purpleGemCost: 0,
    numberOfUses: 2,
    reloadTime: 150,
    activationKey: 16,
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "Allways wanting more, but never having enough \n The Battery Charger is a miners best friend \n giving the miner the necessary resources for a last ditch effort";
        message.split();
        textSize(20);
        fill(200, 0, 0);
        text("Number Of Uses - " + this.numberOfUses, 200, 250);
        fill(255);
        textSize(15);
        text(message, x, y);
    },
    draw: function(x, y, angle, Size) {
        var m = millis();
        translate(x, y);
        scale(Size);
        for(var i = -8; i < 8; i++) {
            strokeWeight(2);
            stroke(100 - (8 + i)*6, 50 - (8 + i)*3, 0);
            line(i, -35, i, -30);
        }
        strokeWeight(2);
        for(var i = -20; i < 20; i++) {
            stroke(200 - (20 + i)*5);
            line(i, -30, i, 30);
        }
        for(var i = -20; i < 20; i++) {
            stroke(200 - (20 + i)*5, 200 - (20 + i)*5, 0);
            line(i, -15, i, 15);
        }
        pushMatrix();
        translate(0, 5);
        for(var i = 0; i < 10; i++) {
            stroke(0, 205 - cos(m/3 - i*18)*100, 255);
            strokeWeight((11 - i)/2);
            point(i - 5, -i*2 - 5);
            strokeWeight(5);
            point(i - 5, -i/3 - 5);
            strokeWeight((11 - i)/2);
            point(-i + 5, i*2 - 7);
        }
        
        popMatrix();
        resetMatrix();
    },
    conditions: function() {
        return batteryPower < MaxBatteryPower - 100;
    },
    effect: function() {
        batteryPower += 300;
    },
}));
items[2].push(new Gadget({
    name: "Dynamite Crate",
    goldCost: 150,
    redGemCost: 0,
    greenGemCost: 0,
    blueGemCost: 0,
    purpleGemCost: 0,
    numberOfUses: 1,
    reloadTime: 0,
    activationKey: 16,
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "Blows up  and destroys the blocks in its blast radius \n revealing the treasures buryed inside.";
        message.split();
        textSize(20);
        fill(200, 0, 0);
        text("Number Of Uses - " + this.numberOfUses, 200, 250);
        fill(255);
        textSize(15);
        text(message, x, y);
    },
    draw: function(x, y, angle, Size) {
        rectMode(CENTER);
        textAlign(CENTER, CENTER);
        translate(x, y);
        scale(Size);
        scale(7/10);
        for(var i = -3; i < 4; i++) {
            for(var j = -5; j < 5; j++) {
                strokeWeight(2);
                stroke(255 - (5+j)*20, 0, 0);
                line(j + i*12, -40, j + i*12, 40);
                stroke(0);
                line(0, -50, i*12, -40);
            }
        }
        for(var i = 0; i < 10; i++) {
            pushMatrix();
            translate(20, -70);
            rotate(45 + random(-45, 45));
            strokeWeight(random(1, 3));
            stroke(255, random(100, 255), 0);
            line(0, 0, 0, -20);
            popMatrix();
        }
        stroke(0);
        line(0, -50, 20, -70);
        fill(255, 0, 0);
        rect(0, 0, 90, 50, 5);
        fill(100, 0,0);
        pushMatrix();
        textSize(16);
        scale(1, 2);
        text("DYNAMITE", 0, 0);
        popMatrix();
        
        resetMatrix();
    },
    conditions: function() {
        return true;
    },
    effect: function() {
        mineShots.push(new DynomiteCrate(people[0].x, people[0].y));
    }, 
    
}));
items[2].push(new Gadget({
    name: "Flare",
    goldCost: 225,
    redGemCost: 0,
    greenGemCost: 0,
    blueGemCost: 0,
    purpleGemCost: 0,
    numberOfUses: 3,
    reloadTime: 50,
    activationKey: 16,
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "Due to the deapth of the mine\n the creatures inside are highly susceptible to the light\n making the Flare one of the best defense gadget you can get\n as the creatures won't get close in fear of the light";
        message.split();
        textSize(20);
        fill(200, 0, 0);
        text("Number Of Uses - " + this.numberOfUses, 200, 250);
        fill(255);
        textSize(15);
        text(message, x, y);
    },
    draw: function(x, y, angle, Size) {
        rectMode(CENTER);
        textAlign(CENTER, CENTER);
        translate(x, y);
        scale(Size);
        scale(3/4);
        rotate(30);
    for(var i = 0; i < 10; i++) {
        strokeWeight(random(1,5));
        stroke(255, random(50, 100), 0);
        line(random(-5, 5), -20, random(-15, 15), -70 + random(-50));
    }
    strokeWeight(2);
    for(var i = -10; i < 10; i++) {
        
       stroke(150 - i*10, 0, 0);
       line(i/2, -20, i/2, 30);
       line(i*4/6, -35, i*4/6, -20);
    }

    
        resetMatrix();
    },
    conditions: function() {
        return true;
    },
    effect: function() {
        mineShots.push(new Flare(people[0].x, people[0].y));
    }, 
    
}));
items[2].push(new Gadget({
    name: "Grenade",
    goldCost: 200,
    redGemCost: 0,
    greenGemCost: 0,
    blueGemCost: 0,
    purpleGemCost: 0,
    numberOfUses: 4,
    reloadTime: 25,
    activationKey: 16,
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "The grenade offers an extra offensive weapon \n blasting anything in its radius";
        message.split();
        textSize(20);
        fill(200, 0, 0);
        text("Number Of Uses - " + this.numberOfUses, 200, 250);
        fill(255);
        textSize(15);
        text(message, x, y);
    },
    draw: function(x, y, angle, Size) {
        rectMode(CENTER);
        textAlign(CENTER, CENTER);
        translate(x, y);
        scale(Size);
        rotate(30);
        strokeWeight(3);
        scale(3/2);
        noStroke();
        for(var i = 0; i < 8; i++) {
            fill(0, i*10 + 20, 0);
            ellipse(i/2, -i/2 + 4, 40 - i*5, 40 - i*5);
        }
        
        for(var i = -5; i < 5; i++) {
            stroke(0, (i+5)*8, 0);
            line(i*3/2, -15, i, -25);
            line(i, -25, i, -35);
            noFill();
            stroke((i +5)*10);
            arc(-5, -16 - i, 20, 30, 180 - (5 + i), 270);
        }
        stroke(150);
        strokeWeight(2);
        ellipse(-5, -25, 15, 15);
        resetMatrix();
    }, 
    conditions: function() {
        return true;
    },
    effect: function() {
        mineShots.push(new Grenade(people[0].x, people[0].y, people[0].direction, 300, 20, "Weapon"));
    },
    
}));
items[2].push(new Gadget({
    name: "Sticky Concoction",
    goldCost: 90,
    redGemCost: 0,
    greenGemCost: 0,
    blueGemCost: 0,
    purpleGemCost: 0,
    numberOfUses: 3,
    reloadTime: 100,
    activationKey: 16,
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "Placing a puddle of sticky glue on the ground \n slowing down monsters that may be chasing you";
        message.split();
        textSize(20);
        fill(200, 0, 0);
        text("Number Of Uses - " + this.numberOfUses, 200, 250);
        fill(255);
        textSize(15);
        text(message, x, y);
    },
    draw: function(x, y, angle, Size) {
        pushMatrix();
        textAlign(CENTER, CENTER);
        rectMode(CENTER);
        translate(x, y);
        rotate(-30);
        scale(Size*3/5);
        noStroke();
        fill(170);
        quad(80, -20, 80, 20, -80, 30, -80, -30);
        for(var i = -10; i < 11; i++) {
            strokeWeight(4);
            stroke(170 - (i+10)*7);
            line(-80, i*3, 80, i*2);
        }
        for(var i = 0; i < 20; i++) {
            strokeWeight(4);
            stroke(0, 180 - i*5, 0);
            line(-75 + i, i*3 - 30, 80, i);
        }
        strokeWeight(1);
        stroke(100);
        rect(-85, 0, 10, 60);
        for(var i = 0; i < 11; i++) {
            stroke(255);
            line(-80, -30 + i*6, -90, -30 + i*6);
        }
        for(var i = 12; i > -12; i--) {
            stroke(58 + (i+12)*8, 29 + (12 +i)*4, 0);
            strokeWeight(3);
            line(65, 0 - i*2, 85, 0 - i*2);
            line(85, -i*7/4, 120, -i/2);
        }
        textSize(20);
        fill(0, 0, 0);
        text("Sticky Spot", 0, 0);
        popMatrix();
    }, 
    conditions: function() {
        return true;
    },
    effect: function() {
        effects.push(new GlueSpt(people[0].x, people[0].y));
    },
    
}));
altGadget.push(new Gadget({
    name: "First Aid",
    goldCost: 10,
    redGemCost: 0,
    greenGemCost: 0,
    blueGemCost: 0,
    purpleGemCost: 0,
    numberOfUses: 2,
    reloadTime: 50,
    activationKey: 32,
    draw: function(x, y, angle, Size) {
        translate(x, y);
        scale(Size);
        rectMode(CENTER);
        noStroke();
        for(var i = 0; i < 10; i++) {
            fill(75 - i*5, 75, 75 - i*5);
            rect(0, 0, 80, 50 - i, 10 + i*5);
        }
        for(var i = 0; i < 10; i++) {
            stroke(50 + i*5);
            noFill();
            arc(0, -25 - i/2, 35 + i/2, 30, -180, 0);
        }
        noStroke();
        fill(0, 50, 0);
        ellipse(0, 0, 35, 35);
        fill(200, 0, 0);
        noStroke();
        rect(0, 0, 10, 30);
        rect(0, 0, 30, 10);
        resetMatrix();
    },
    conditions: function() {
        return people[0].health < 1000;
    },
    effect: function() {
        people[0].health += 150;
    }, 
    
}));
altGadget.push(new Gadget({
    name: "Battery Charger",
    goldCost: 10,
    redGemCost: 0,
    greenGemCost: 0,
    blueGemCost: 0,
    purpleGemCost: 0,
    numberOfUses: 2,
    reloadTime: 150,
    activationKey: 32,
    draw: function(x, y, angle, Size) {
        var m = millis();
        translate(x, y);
        scale(Size);
        for(var i = -8; i < 8; i++) {
            strokeWeight(2);
            stroke(100 - (8 + i)*6, 50 - (8 + i)*3, 0);
            line(i, -35, i, -30);
        }
        strokeWeight(2);
        for(var i = -20; i < 20; i++) {
            stroke(200 - (20 + i)*5);
            line(i, -30, i, 30);
        }
        for(var i = -20; i < 20; i++) {
            stroke(200 - (20 + i)*5, 200 - (20 + i)*5, 0);
            line(i, -15, i, 15);
        }
        pushMatrix();
        translate(0, 5);
        for(var i = 0; i < 10; i++) {
            stroke(0, 205 - cos(m/3 - i*18)*100, 255);
            strokeWeight((11 - i)/2);
            point(i - 5, -i*2 - 5);
            strokeWeight(5);
            point(i - 5, -i/3 - 5);
            strokeWeight((11 - i)/2);
            point(-i + 5, i*2 - 7);
        }
        
        popMatrix();
        resetMatrix();
    },
    conditions: function() {
        return batteryPower < MaxBatteryPower - 100;
    },
    effect: function() {
        batteryPower += 300;
    },
}));
altGadget.push(new Gadget({
    name: "Dynamite Crate",
    goldCost: 10,
    redGemCost: 0,
    greenGemCost: 0,
    blueGemCost: 0,
    purpleGemCost: 0,
    numberOfUses: 1,
    reloadTime: 0,
    activationKey: 32,
    draw: function(x, y, angle, Size) {
        rectMode(CENTER);
        textAlign(CENTER, CENTER);
        translate(x, y);
        scale(Size);
        scale(3/5);
        for(var i = -3; i < 4; i++) {
            for(var j = -5; j < 5; j++) {
                strokeWeight(2);
                stroke(255 - (5+j)*20, 0, 0);
                line(j + i*12, -40, j + i*12, 40);
                stroke(0);
                line(0, -50, i*12, -40);
            }
        }
        for(var i = 0; i < 10; i++) {
            pushMatrix();
            translate(20, -70);
            rotate(45 + random(-45, 45));
            strokeWeight(random(1, 3));
            stroke(255, random(100, 255), 0);
            line(0, 0, 0, -20);
            popMatrix();
        }
        stroke(0);
        line(0, -50, 20, -70);
        fill(255, 0, 0);
        rect(0, 0, 90, 50, 5);
        fill(100, 0,0);
        pushMatrix();
        textSize(16);
        scale(1, 2);
        text("DYNAMITE", 0, 0);
        popMatrix();
        
        resetMatrix();
    },
    conditions: function() {
        return true;
    },
    effect: function() {
        mineShots.push(new DynomiteCrate(people[0].x, people[0].y));
    }, 
    
}));
altGadget.push(new Gadget({
    name: "Flare",
    goldCost: 10,
    redGemCost: 0,
    greenGemCost: 0,
    blueGemCost: 0,
    purpleGemCost: 0,
    numberOfUses: 3,
    reloadTime: 50,
    activationKey: 32,
    draw: function(x, y, angle, Size) {
        rectMode(CENTER);
        textAlign(CENTER, CENTER);
        translate(x, y);
        scale(Size);
        rotate(30);
        scale(3/4);
    for(var i = 0; i < 10; i++) {
        strokeWeight(random(1,5));
        stroke(255, random(50, 100), 0);
        line(random(-5, 5), -20, random(-15, 15), -70 + random(-50));
    }
    strokeWeight(2);
    for(var i = -10; i < 10; i++) {
        
       stroke(150 - i*10, 0, 0);
       line(i/2, -20, i/2, 30);
       line(i*4/6, -35, i*4/6, -20);
    }

    
        resetMatrix();
    },
    conditions: function() {
        return true;
    },
    effect: function() {
        mineShots.push(new Flare(people[0].x, people[0].y));
    }, 
    
}));
altGadget.push(new Gadget({
    name: "Grenade",
    goldCost: 10,
    redGemCost: 0,
    greenGemCost: 0,
    blueGemCost: 0,
    purpleGemCost: 0,
    numberOfUses: 5,
    reloadTime: 25,
    activationKey: 32,
    draw: function(x, y, angle, Size) {
        rectMode(CENTER);
        textAlign(CENTER, CENTER);
        translate(x, y);
        scale(Size);
        rotate(30);
        strokeWeight(3);
        scale(3/2);
        noStroke();
        for(var i = 0; i < 8; i++) {
            fill(0, i*10 + 20, 0);
            ellipse(i/2, -i/2 + 4, 40 - i*5, 40 - i*5);
        }
        
        for(var i = -5; i < 5; i++) {
            stroke(0, (i+5)*8, 0);
            line(i*3/2, -15, i, -25);
            line(i, -25, i, -35);
            noFill();
            stroke((i +5)*10);
            arc(-5, -16 - i, 20, 30, 180 - (5 + i), 270);
        }
        stroke(150);
        strokeWeight(2);
        ellipse(-5, -25, 15, 15);
        resetMatrix();
    },
    conditions: function() {
        return true;
    },
    effect: function() {
        mineShots.push(new Grenade(people[0].x, people[0].y, people[0].direction, 300, 20, "Weapon"));
    }, 
    
}));
altGadget.push(new Gadget({
    name: "Sticky Concoction",
    goldCost: 10,
    redGemCost: 0,
    greenGemCost: 0,
    blueGemCost: 0,
    purpleGemCost: 0,
    numberOfUses: 3,
    reloadTime: 100,
    activationKey: 32,
    draw: function(x, y, angle, Size) {
        pushMatrix();
        textAlign(CENTER, CENTER);
        rectMode(CENTER);
        translate(x, y);
        rotate(-30);
        scale(Size*3/5);
        noStroke();
        fill(170);
        quad(80, -20, 80, 20, -80, 30, -80, -30);
        for(var i = -10; i < 11; i++) {
            strokeWeight(4);
            stroke(170 - (i+10)*7);
            line(-80, i*3, 80, i*2);
        }
        for(var i = 0; i < 20; i++) {
            strokeWeight(4);
            stroke(0, 180 - i*5, 0);
            line(-75 + i, i*3 - 30, 80, i);
        }
        strokeWeight(1);
        stroke(100);
        rect(-85, 0, 10, 60);
        for(var i = 0; i < 11; i++) {
            stroke(255);
            line(-80, -30 + i*6, -90, -30 + i*6);
        }
        for(var i = 12; i > -12; i--) {
            stroke(58 + (i+12)*8, 29 + (12 +i)*4, 0);
            strokeWeight(3);
            line(65, 0 - i*2, 85, 0 - i*2);
            line(85, -i*7/4, 120, -i/2);
        }
        textSize(20);
        fill(0, 0, 0);
        text("Sticky Spot", 0, 0);
        popMatrix();
    }, 
    conditions: function() {
        return true;
    },
    effect: function() {
        effects.push(new GlueSpt(people[0].x, people[0].y));
    },
    
}));

items[1].push(new Tool({
    name: "Pistol",
    range: 200,
    damage: 30,
    type: "Weapon",
    rateOfFire: 12,
    energyReq: 5,
    goldCost: 25,
    redGemCost: 0,
    greenGemCost: 0,
    purpleGemCost: 0,
    blueGemCost: 0,
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "A short range weapon that is commonly underestimated \n but due to its low energy requerments \n you can fire this lil guy all day long";
        message.split();
        fill(255);
        text(message, x, y);
    },
    draw: function() {
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        translate(this.recoil, 0);
        rectMode(CENTER);
        strokeWeight(2);
        noStroke();
        fill(25);
        ellipse(0, 2, 20, 15);
        for(var i = -5; i < 5; i++) {

            stroke(100 - abs(i*10));
            line(-15, i*3/4 + 2, 20, i*3/4 + 2);
        }
        noStroke();
        fill(0);
        rect(-16, 2, 2, 6);
        strokeWeight(5);
        stroke(75);
        line(10, 2, 15, 2);
        
        
        
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var size = 15;
        translate(x, y);
        scale(Size);
        rotate(angle);
        noStroke();
        rectMode(CENTER);
        
        fill(50);
        
        rect(12, 7, 60, 7,100);
        noFill();
        stroke(100);
        strokeWeight(2);
        pushMatrix();
        translate(-10, 0);
        rotate(-30);
        arc(0, 0, 5, 10, 0, 360);
        popMatrix();
        
        fill(100);
        noStroke();
        triangle(35, 0, 35, -3, 45, 0);
        noFill();
        stroke(100);
        arc(6, 15, 15, 15, 0, 135);
        arc(6, 15, 5, 8, 90, 270);
        fill(10);
        noStroke();
        rect(5, 10, 40, 8, 100);
        for(var i = 0; i < 10; i++) {
            strokeWeight(2);
            stroke(100 - i*10);
            line(-10 - i/2, i*3/4, 40, i*3/4);
            line(40, i*3/4, 45, i);
            line(-12 + i*3/2, 12, -20 + i*3/2, 30);
            noFill();
            arc(-18 + i/10, 3 + i/3, 10, 5, 90, 160 - i*5/2);
        }
        resetMatrix();
    }
}));
items[1].push(new Tool({
    name: "Rifle",
    range: 800,
    damage: 80,
    type: "Weapon",
    rateOfFire: 20,
    goldCost: 200,
    redGemCost: 0,
    greenGemCost: 0,
    purpleGemCost: 0,
    blueGemCost: 0,
    energyReq: 10,
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "Firing a bullet at high speeds \n gives this masterpiece the longest range money can buy \n paired with its attack\n this is one weapon every miner should have";
        message.split();
        fill(255);
        text(message, x, y);
    },
    draw: function() {
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        translate(this.recoil, 0);
        strokeWeight(2);
        for(var i = -5; i < 5; i++) {

            stroke(150 - (i+5)*10, 75 - (i + 5)*5, 0);
            line(-13, i + 2, 25, i + 2);
        }
        for(var i = 0; i < 10; i++) {
            strokeWeight(1);
            stroke(150 - i*10);
            line(0, i/4, -40, i/4);
        }
        
        
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var size = 15;
        translate(x, y);
        scale(Size);
        rotate(angle);
        for(var i = 0; i < 10; i++) {
            strokeWeight(size/10);
            stroke(100 - i*10);
            line(-size, i/(size*3/20) + size/20, size*6, i/(size*3/20) + size/20);
            stroke(100 - i*10, 50 - i*5, 0);
            strokeWeight(size*3/20);
            line(-size, size*7/20 + i*(size*3/40), size*2, size*7/20 + i/(size/10));
            noFill();
            arc(-size + i*(size/20), i*(size*3/40) + size*17/20, size, size, -180, -90);
            arc(-size*3/2, size*7/20 + i*(size/20), size, size/4, 0, 180);
            strokeWeight(size/4);
            line(-size*2, size*7/20 + i*(size/20), -size*4, size*7/20 + i*(size/10));
            
        }
        strokeWeight(size/10);
        stroke(110, 110, 110);
        arc(0, size, size/2, size/2, 0, 180);
        resetMatrix();
    }
}));
items[1].push(new Tool({
    name: "Shotgun",
    range: 300,
    damage: 10,
    type: "Weapon",
    rateOfFire: 40,
    goldCost: 250,
    redGemCost: 0,
    greenGemCost: 0,
    purpleGemCost: 0,
    blueGemCost: 0,
    energyReq: 20,
    numOfRoundsFired: 20,
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "If versitility is what you want \n then the Shotgun is what you need\n firing 20 bullets in an arc \n this weapon is perfect for swarms at a distance \n and killer against close quarter heavy weights";
        message.split();
        fill(255);
        text(message, x, y);
    },
    fire: function() {
        for(var i = 0; i < this.numOfRoundsFired; i++) {
            mineShots.push(new Bullet(this.x + this.trueX, this.y + this.trueY, this.trueDirection + random(-15, 15), this.range, this.damage, "Weapon", true, false, color(255)));
        }
    },
    draw: function() {
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        translate(this.recoil, 0);
        strokeWeight(2);
        for(var i = -5; i < 5; i++) {

            stroke(150 - (i+5)*10, 75 - (i + 5)*5, 0);
            line(-13, i + 2, 25, i + 2);
        }
        for(var i = 0; i < 10; i++) {
            strokeWeight(1);
            stroke(150 - i*10);
            for(var j = 0; j < 2; j++) {
                line(0, 2 + i/4 - j*5, -40, 2 + i/4 - j*5);
            }
            
        }
        
        
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var size = 15;
        translate(x, y);
        scale(Size);
        rotate(angle);
        for(var i = 0; i < 10; i++) {
            strokeWeight(size/10);
            stroke(100 - i*10);
            for(var j = 0; j < 2; j++) {
                line(-size, i/(size*3/20) + size/20 - 5*j, size*6, i/(size*3/20) + size/20-5*j);
            }
            
            stroke(100 - i*10, 50 - i*5, 0);
            strokeWeight(size*3/20);
            line(-size, size*7/20 + i*(size*3/40), size*2, size*7/20 + i/(size/10));
            noFill();
            arc(-size + i*(size/20), i*(size*3/40) + size*17/20 + 5, size*2, size*2, -180, -90 - i*3);
            arc(-size*3/2, -5 + i*(size/20)*2, size, size/4, 0, 180);
            strokeWeight(size/4);
            line(-size*2, -5 + i*(size/20)*2, -size*5 - i, -5 + i*(size/10)*2);
            
        }
        strokeWeight(size/10);
        stroke(110, 110, 110);
        arc(0, size, size/2, size/2, 0, 180);
        resetMatrix();
    }
}));
items[1].push(new Tool({
    name: "Light machinegun",
    range: 400,
    damage: 20,
    type: "Weapon",
    rateOfFire: 3,
    goldCost: 375,
    redGemCost: 0,
    greenGemCost: 0,
    purpleGemCost: 0,
    blueGemCost: 0,
    energyReq: 5,
    fire: function() {
        mineShots.push(new Bullet(this.x + this.trueX + random(-2.5, 2.5), this.y + this.trueY + random(-2.5, 2.5), this.trueDirection + random(-2,2), this.range, this.damage, this.type, true, false, color(255)));
    },
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "This fast loading weapon can pumps out rounds \n 2 times faster than its competition \n allowing users to kill targets with the least \n amount of wait time and energy";
        message.split();
        fill(255);
        text(message, x, y);
    },
    draw: function() {
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        translate(this.recoil, 0);
        
        noFill();
        for(var i = 0; i < 10; i++) {
            stroke(100 - i*10);
            line(10, i/2 - 3, 35, i/2 - 3);
        }
        for(var i = -2; i < 4; i++) {
            strokeWeight(3/2);
            stroke(150 - (i + 2)*15);
            line(-15, i*(2/3), -35, i*(2/3));
        }
        for(var i = -5; i < 5; i++) {
            stroke(200 - (i + 5)*20);
            line(-15, i + 2, 15, i);
        }
        for(var i = 0; i < 10; i++) {
            stroke(200 - i*20);
            line(10, i/2, -5, i/2);
        }
        arc(-2.5, 1, 2, 5, -90, 90);
        arc(7.5, 1, 2, 5, -90, 90);
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var size = 15;
        translate(x, y);
        scale(Size);
        rotate(angle);
        rectMode(CENTER);
        for(var i = 0; i < 10; i++) {
            pushMatrix();
            translate(-size*5/2, size*3/2);
            rotate(40);
            stroke(i*size/2);
            line(i*(size/20) + i%2, -size/2 + i*(size/20), i*(size/20), -size - i*(size/20));
            popMatrix();
            
        }
        noFill();
        strokeWeight(size/10);
        arc(-size, size*3/4, size*3/4, size*3/4, 0, 180);
        
        for(var i = 0; i < 10; i++) {
            strokeWeight(size/10);
            stroke(150 - i*10);
            line(-size*3, i/(size/4), size*4, i/(size/4));
            line(size, i/(size/4) + size*7/20, size*9/4, i/(size/4) + size*7/20);
            strokeWeight(size*3/20);
            line(-size*5/2, -size/20 + i/(size/10), -size*2, -size/20 + i/(size/10));
        }
        noStroke();
        fill(75);
        
        triangle(-size*4, 0, -size*4, size, -size*11/4, 0);
        fill(60);
        rect(-size*7/2, size/4, size*5/4, size*5/8, 10);
        fill(75);
        rect(0 ,size/5, size*5/2, size*3/4);
        fill(60);
        rect(0, size/4, size*5/2, size*3/20);
        rect(size*2, size/4, size/4, size*3/4);
        for(var i = 0; i < 10; i++) {
            strokeWeight(size/10);
            stroke(i*10);
            line(-size*17/4 + i/(size/10), i/(size/10) - size/20, -size*11/4, i/(size/10) - size/20);
            line(-size*17/4 + i/(size/10), i/(size/10), -size*17/4 + i/(size/10), i/(size/10) + size);
        }
        noStroke();
        triangle(-size*7/4, 0, -size*5/4, 0, -size*5/4, -size*3/8);
        rect(-size*3/4, -size/5, size, size*3/8);
        rect(-size*5/4, size*3/8, size*5/4, size);
        triangle(-size/4, 0, size*5/4, 0, -size/4, -size*3/8);
        for(var i = 0; i < 10; i++) {
            stroke(100 - i*10);
            line(-size*2, i*(size/20) - size, 0, i*(size/20) - size);
        }
        noStroke();
        fill(60);
        rect(-size, -size*3/4, size/2, size, 100);
        strokeWeight(size/10);
        stroke(50);
        arc(-size/2, -size*4/5, size/10, size/2, -90, 90);
        arc(-size*7/4, -size*4/5, size/10, size/2, -90, 90);
        resetMatrix();
    }
}));
items[1].push(new Tool({
    name: "Plasma Gun",
    range: 400,
    damage: 120,
    type: "Weapon",
    rateOfFire: 40,
    goldCost: 400,
    redGemCost: 0,
    greenGemCost: 0,
    purpleGemCost: 10,
    blueGemCost: 0,
    reqLevel: 0,
    energyReq: 30,
    instability: 100,
    dangerLv: "Dangerous",
    rarity: "Exotic",
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "This weapon, imported from the Legions of Africa, \n combines a large attack with the added bonus of \n pushing targets away\n but due to its relativly new design\n user safety can be a problem";
        message.split();
        fill(255);
        text(message, x, y);
    },
    fire: function () {
        mineShots.push(new PlasmaRound(this.x + this.trueX, this.y + this.trueY, this.trueDirection, this.range, this.damage, this.type));
    },
    draw: function() {
        var m = millis();
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        translate(this.recoil, 0);
        pushMatrix();
        translate(10, 0);
        for(var i = 0; i < 10; i++) {
            stroke(250 - abs(i - 5)*30);
            line(i - 5, 5, i - 5, 15);
        }
        for(var j = 0; j < 2; j++) {
            for(var i = 0; i < 10; i++) {
                stroke(cos(m/2 - i*12)*60 + 200, 0, cos(m/2 - i*12)*60 + 150);
                line(2 - i/2, 8 + j*4, 2 - i/2, 8 + j*4);
            }
        }
        for(var j = 0; j < 2; j++) {
            for(var i = 0; i < 30; i++) {
                strokeWeight(3);
                stroke(cos(m/2 - i*12)*60 + 200, 0, cos(m/2 - i*12)*60 + 150);
                line(-i, -3 + j*6, -i, -2 + j*6);
            }
        }
        strokeWeight(3);
        for(var i = 0; i < 10; i++) {
            stroke(255 - i*20);
            line(-5, -4 + i, 13, -4 + i);
            
        }
        
        
        for(var i = 0; i < 20; i++) {
            stroke(cos(m/2 - i*12)*60 + 200, 0, cos(m/2 - i*12)*60 + 150);
            line(10 - i*(2/3), 0, 10 - i*(2/3), 0);
        }

        
        for(var i = 0; i < 10; i++) {
            strokeWeight(3/2);
            stroke(255 - i*20);
            line(-35, -4 + i, -25, -4 + i);
        }
        popMatrix();
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var m = millis();
        fill(200);
        translate(x, y);
        scale(Size);
        translate(15, -10);
        scale(3/4);
        rotate(angle);
        for(var i = 0; i < 3; i++) {
            for(var j = 0; j < 10; j++) {
                strokeWeight(1);
                stroke(cos(m/2 - i*120)*100 + 150, 0, cos(m/2 - i*120)*100 + 150);
                arc(-55 + i*20, -j/2, 30, 10, 270 - j*2, 360);
            }
        }
        for(var j = 0; j < 40; j++) {
                pushMatrix();
                strokeWeight(3);
                translate(0, 0);
                stroke(cos(m/2 - j*9)*50 + 200, 0, cos(m/2 - j*9)*50 + 200);
                line(j*2, 0, j*2, 5);
                popMatrix();
        }
        
        
        for(var i = 0; i < 10; i++) {
            strokeWeight(3);
            stroke(200 - i*10);
            line(80, i - 1, 70, i - 1);
        }
        //noStroke();
        for(var i = 0; i < 10; i++) {
            stroke(200 - i*10);
            line(-40, i/2, -110, i/2);
        }
        for(var i = 0; i < 10; i++) {
            stroke(200 - i*10);
            line(0, i, -40, i*2);
            noFill();
            arc(-40 + i, 20 + i*2, 20, 40, -180, -90);
            arc(-80, 20 + i/2, 60, 40, -190 - i*2, -90);
        }
        stroke(200);
        pushMatrix();
        rotate(-20);
        arc(-30, 9, 20, 10, 0, 160);
        popMatrix();
        
        for(var i = 0; i < 3; i++) {
            stroke(cos(m/2 - i*120)*50 + 200, 0, cos(m/2 - i*120)*50 + 200);
            line(-30 + i*8, 2, -35 + i*8 + i*3, 12 - i*3);
        }
        arc(-37, 23, 20, 40, -180, -90);

        line(-70, 3, -55, 3);
        
        
        fill(100);
        //rect(0, 3, 30, 20);
        
        resetMatrix();
    }
}));
items[1].push(new Tool({
    name: "Flame Thrower",
    range: 200,
    damage: 10,
    type: "Weapon",
    rateOfFire: 1,
    goldCost: 450,
    redGemCost: 10,
    greenGemCost: 0,
    purpleGemCost: 0,
    blueGemCost: 0,
    energyReq: 7,
    dangerLv: "Dangerous",
    rarity: "Exotic",
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "If you want to dish out the damage \n then this weapon is a must have \n spewing large amounts of burning fire \n this bad boy can seriously destroy \n anything you may encounter in the Mine.";
        message.split();
        fill(255);
        text(message, x, y);
    },
    fire: function() {
        for(var i = 0; i < 2; i++) {
            mineShots.push(new Flame(this.x + this.trueX + random(-5, 5), this.y + this.trueY, this.trueDirection + random(-10, 10), this.range, this.damage, this.type));
        }
    },
    draw: function() {
        var m = millis();
        pushMatrix();
        translate(this.x, this.y);
        rotate(people[0].direction);
        
            for(var j = 0; j < 30; j++) {
                stroke(150 + this.heatUp, 150 + this.heatUp/2, 150 + this.heatUp/3);
                strokeWeight(4);
                point(-cos(j*19/3)*35/2 + 4, sin(-j*19/3)*15 -8);
            }
            for(var j = 0; j < 30; j++) {
                stroke(255, -tan(m/3 + j*3 + 90)*50 + this.heatUp, 0);
                strokeWeight(2);
                point(-cos(j*19/3)*35/2 + 4, sin(-j*19/3)*15 -8);
            }
            
        popMatrix();
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        
        rotate(this.trueDirection);
        translate(this.recoil, 0);
        if(mouseIsPressed) {
            this.heatUp += 3;
        } else {
            this.heatUp -= 15;
        }
        if(this.heatUp < 0) {
            this.heatUp = 0;
        }
        strokeWeight(2);
        for(var i = 0; i < 5; i++) {
            for(var j = 0; j < 30; j++) {
                stroke(255, -tan(m/3 + j*3)*50 + this.heatUp, 0);
                strokeWeight(5);
                point(j - 15,i);
            }
        }

        for(var i = 0; i < 5; i++) {
            strokeWeight(2);
            stroke(150 + this.heatUp, 150 + this.heatUp/2, 150 + this.heatUp/3);
            
            line(i*6 - 15, -2, i*6 - 10, 7);
        }
        line(-15, -2, 15, -2);
        line(-15, 6, 15, 6);
        line(15, -2, 15, 7);
        for(var i = -5; i < 6; i++) {
            strokeWeight(3);
           stroke(200 - (i+5)*10 + this.heatUp/2, 100 - (i+5)*5 + this.heatUp/4, 0);
           line(-15, i/2 + 1, -10 - 15, i*4/3 + 1);
        }
        
        
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var m = millis();
        pushMatrix();
        translate(x, y);
        scale(Size);
        strokeWeight(3);
        for(var i = -10; i < 11; i++) {
            stroke(75-abs(i*5), 150 - abs(i*10), 0);
            line(i*2, 0, i*2, 50);
        }
        noStroke();
        fill(250, 100, 0);
        ellipse(0, 40, 10, 10);
        popMatrix();
        translate(x, y);
        scale(Size);
        
        for(var j = 0; j < 60; j++) {
                stroke(150);
                strokeWeight(5);
                point(cos(j*3 + 90)*20, sin(j*3 + 90)*10 + 23/2);
                point(cos(j*3 + 270)*40, -sin(j*3 + 270)*10 + 64/2);
            }
        for(var j = 0; j < 60; j++) {
                stroke(sin(m/4)*50 + 200, -tan(m/3 - j*3)*25, 0);
                strokeWeight(3);
                point(cos(j*3 + 90)*20, sin(j*3 + 90)*10 + 23/2);
                point(cos(j*3 + 270)*40, -sin(j*3 + 270)*10 + 64/2);
                point(-15, 30 + j/4);
                stroke(150);
                strokeWeight(2);
            }
        
        rotate(angle);
        for(var i = 0; i < 8; i++) {
            for(var j = 0; j < 60; j++) {
                stroke(sin(m/4)*50 + 200, -tan(m/3 - j*3)*25, 0);
                strokeWeight(5);
                point(j,i);
                
            }
        } 
        for(var i = 0; i < 6; i++) {
            stroke(150);
            strokeWeight(4);
            line(i*10, -2, i*10 + 10, 8);
        }
        for(var i = 0; i < 2; i++) {
            line(0, i*10 - 2 , 60, i*10 - 2); 
            line(i*60, -2, i*60, 8);
        }
        for(var i = -5; i < 6; i++) {
            stroke(250 - (i+5)*20, 100 - (i+5)*8, 0);
            line(60, i + 3, 70, i*4/3 + 3);
        }
        for(var i = 0; i < 10; i++) {
            noFill();
            stroke(150 - i*10);
            arc(i + 10, i + 25, 20, 30 + i*2, -180, -90);
        }
        arc(12, 10, 30, 30, 0, 90);
        
        resetMatrix();
    }
}));
items[1].push(new Tool({
    name: "Gamma Gatling",
    range: 600,
    damage: 50,
    type: "Weapon",
    rateOfFire: 5,
    goldCost: 500,
    redGemCost: 0,
    greenGemCost: 10,
    purpleGemCost: 0,
    blueGemCost: 0,
    reqLevel: 0,
    energyReq: 15,
    instability: 1,
    rarity: "Exotic",
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "Its mean, its green, \n and its most definitely a killing machine \n designed, built, and produced,  \n here in the Federation of Eurasia \nthis weapon is so powerful it can almost be used as a mining drill \n as it fires heavy gamma bolts at watever you point at";
        message.split();
        fill(255);
        text(message, x, y);
    },
    fire: function() {
        mineShots.push(new Bullet(this.x + this.trueX + random(-5, 5), this.y + this.trueY + random(-5, 5), this.trueDirection + random(-3,3), this.range, this.damage, this.type, true, false, color(0, 255, 0)));
    },
    draw: function() {
        var m = millis();
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        translate(this.recoil, 0);
        pushMatrix();
        translate(15, 0);
        for(var i = -5; i < 5; i++) {
            strokeWeight(1);
            stroke(75 - (i + 5)*5);
            if(i === 0) {
                stroke(0, 255, 0);
                line(-10, sin(m/3)*4, -40, sin(m/3)*4);
            }
            line(-10, sin(m/3 + (i*36))*4, -40, sin(m/3 + (i*36))*4);
            
        }
        for(var i = -5; i < 5; i++) {
            strokeWeight(3);
            stroke(100 - (i + 5)*5);
            line(-15, i*5/4, -18, i*5/4);
            line(-40, i*5/4, -60, i*5/4);
        }
        for(var i = -5; i < 5; i++) {
            stroke(0, 50, 0);
            strokeWeight(3);
            line(-10, i*3/2, 10, i*3/2);
        }
        for(var i = 0; i < 10; i++) {
            
            strokeWeight(2);
            stroke(0, 255 + sin(m/5 - i*18)*100,0);
            for(var j = -1; j < 2; j ++) {
                point(-55 - i/2, j*5);
                point(-45 - i, j*(i)/2 - j*5);
                point(3 - i*(2+abs(j))/3, j*5);
            }
            point(-16.5, -i + 3);
            
        }
        strokeWeight(3);
        point(10,0);
        popMatrix();
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var m = millis();
        translate(x - 40, y + 35);
        scale(Size);
        rotate(angle);
        scale(9/16);
        strokeWeight(3);
        rectMode(CENTER);
        noStroke();
        fill(0, 50, 0);
        stroke(0, 80, 0);
        noFill();
        strokeWeight(2);
        arc(-50, -2, 10, 20, 90, 180);
        for(var i = 0; i < 15; i++) {
            stroke(0, 50, 0);
            strokeWeight(3);
            arc(-50 + i*2, 5, 20, 20, -90, 90);
        }
        strokeWeight(2);
        for(var j = 0; j < 5; j++) {
            for(var i = -10; i < 10; i++) {
                stroke(50 - i*5, 255);
                if(i === 0) {
                    stroke(0, 255, 0);
                }
                if(i === -1 || i === 1) {
                    stroke(0, 100, 0);
                }
                line(70, i*2/3 + sin(m/10 + 45 - j*72)*8, 220, i*2/3 + sin(m/10 + 45- j*72)*8);
            }
        }
        for(var i = -10; i < 10; i++) {
            stroke(0, 50 - i*2, 0);
            line(-60, -10 + i, 10, -10 + i);
            line(-60, -10+i, -85, 15 + i/4);
            line(-85, 15 + i/4, 0, 15 + i/4);
        } 
        for(var i = -10; i < 10; i++) {
            strokeWeight(4);
            stroke(0, 50 - i*2, 0);
            line(-10, 5 + i*5/2, 70, 5 + i*5/2);
        } 
        for(var i = -10; i < 10; i++) {
            strokeWeight(2);
            stroke(0, 50 - i*2, 0);
            line(10, -40+i/3, 50, -40+i/3);
            line(10, -40+i/3, 0 + i/2, -20);
            line(50, -40+i/3, 60 - i/2, -20);
        }
        for(var i = -20; i < 20; i++) {
            strokeWeight(3);
            stroke(75 - i*8/3 + sin(m/5 + i*9)*10);
            line(80, i, 90, i);
            line(95, i*5/6, 100, i*5/6);
            line(200, i, 270, i);
            line(180, i, 190, i);
        }
            for(var j = 0; j < 20; j++) {
                stroke(0, 255 + sin(m/5 - j*18)*100, 0);
                strokeWeight(2);
                point(j*2/3 - 65 - 10, -j*2/3 - 4 +10 );
                for(var k = 0; k < 3; k++) {
                    point(j*2/3 - 65 + 20*k, -j*2/3 - 4);
                    
                }
                point(j*3/2 - 50, -18);
                point(j - 20, -18);
                point(0 + j, -18);
                point(0, 23 - j);
                point(0, -18 + j);
                point(j, 3);
                point(20, j + 3);
                point(20, -j + 3);
                point(20 + j, 23);
                point(40, -j*3/4 + 23);
                point(40 - j/2, 8);
                point(20 + j*2, -18);
                point(60, -18+j*2);
                point(40 + j, -3);
                for(var k = 0; k < 3; k++) {
                    point(61 + j/2, -13 + 10*k);
                    point(200 + j/2, -13 + 10*k);
                    point(250 + j, -13 + 12*k);
                }
                point(210, 8 - j);
                point(210 + j, -2);
                point(230+j, -2 - j);
                point(230+j, -2 + j);
                point(185, -j + 7);
                point(85, 7 - j);
            }
        
        
        resetMatrix();
    }
}));
items[1].push(new Tool({
    name: "Power Tesla",
    range: 300,
    damage: 5,
    type: "Weapon",
    rateOfFire: 5,
    goldCost: 450,
    redGemCost: 0,
    greenGemCost: 0,
    purpleGemCost: 0,
    blueGemCost: 10,
    reqLevel: 0,
    energyReq: 8,
    rarity: "Exotic",
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "Don't let this baby's low DPS fool you \n Firing a round of electricty, this weapon is perfect \n if you need to escape as it stuns what ever it hits \n if faced with more than one foe \n the electric round will chain to the next 10 targets \n stunning it and whoever is unluky enough to be next to him.";
        message.split();
        fill(255);
        text(message, x, y);
    },
    fire: function() {
        mineShots.push(new ElecBolt(this.x + this.trueX, this.x + this.trueY, this.trueDirection, this.range, this.damage, this.type, 10, 0));
    },
    draw: function() {
        var m = millis();
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        translate(this.recoil, 0);
        pushMatrix();
        translate(10, 0);
        for(var i = 0; i < 10; i++) {
            strokeWeight(3);
            stroke(150 - i*15);
            line(5, i - 2, -15, i - 2);
            line(5, i/2 - 2.5, 10, i/2 - 2.5);
            line(-15, i*3/2 - 4, -30, i*3/2 - 4);
        }
        for(var i = -1; i < 2; i++) {
            noStroke();
            fill(255);
            ellipse(5*i - 3, 1, 3, 3);
            stroke(0, 255, 255);
            strokeWeight(random(1, 5));
            point(5*i - 3, 1);
           
        }
        for(var i = 0; i < 3; i++) {
            noFill();
            strokeWeight(2);
            stroke(0);
            arc(-10 - i*5, -5, 20, 5, -180, 0);
            arc(-10 - i*5, 8, 20, 5, 0, 180);
        }
        for(var i = 0; i < 10; i++) {
            strokeWeight(2);
            stroke(150 - i*15);
            line(10, i - 2, 15, i - 2);
        }
        for(var i = 0; i < 7; i++) {
            noFill();
            strokeWeight(1);
            stroke(255 - i*10);
            arc(-30 - i*2, 2, 3, 12 - i, 90, 270);
        }
        popMatrix();
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        
        var m = millis();
        translate(x - 20, y);
        scale(Size);
        rotate(angle);
        pushMatrix();
        translate(50, 0);
        scale(3/4);
        rectMode(CENTER);
        strokeWeight(2);
        stroke(100);
        arc(-65, 25, 20, 20, 0, 360);
        arc(-65, 22, 5, 10, 90, 280);
        
        for(var j = 0; j < 3; j++) {
            for(var i = 0; i < 10; i++) {
                noStroke();
                fill(200 - i*5, 200);
                rect(-85 + 20*j, -15, 15 - i, 30 - i/2, 50);
            }
        }

        for(var j = 0; j < 3; j++) {
            for(var i = 0; i < 10; i ++) {
                
                lightning.push(random(-10, 10));
                lightning[i] = random(-5, 5);
                strokeWeight(2);
                stroke(0, 200 - lightning[i]*5, 255);
                line(lightning[i-1] + j*20 - 85, -2*i - 7, lightning[i] + j*20 - 85, -2*i - 2-7);
            }
        }

        for(var i = 0; i < 10; i ++) {
            stroke(100 - (i)*10);
            strokeWeight(3);
            line(-150 + i, i - 8, -30, i - 8);
            line(-150 + i, -8 + i, -150 + i, 30 - i/2);
            
        }
        for(var i = 0; i < 10; i ++) {
            stroke(100 - (i)*10);
            strokeWeight(5);
            line(-40, i*3 - 8, -90, i*3 - 8);
            noFill();
            arc(-80 + i*3/2, 35, 20, 30, 180, 270);
            
        }
        
        for(var i = -10; i < 10; i++) {
            strokeWeight(3);
            stroke(100 - (10 + i)*5);
            line(-30, (10 + i)*4/5 - 10, 0, (10 + i)*3/2 - 10);
            line(0, 5 + i*3/2, 30, 5 + i*3/2);
            
        }
        
        for(var i = -1; i < 2; i++) {
            noStroke();
            fill(75);
            rect(i*20 - 65, -10, 18, 5, 30);
        }
        for(var i = -1; i < 2; i++) {
            fill(0, 50, 50);
            noStroke();
            ellipse(-65 + 20*i, i*3, 10, 10);
            ellipse(5 + 20*i, i*3, 10, 10);
            stroke(0);
            noFill();
            arc(-30 + 20*i, i*3, 70, 15, -180, 0);
            
        }
        
        
        for(var i = -5; i < 5; i++) {
            strokeWeight(1);
            stroke(100 - (5 + i)*10);
            line(32, i/2 + 5, 65, i/2 + 5);
        }
        for(var i = 0; i < 7; i ++) {
            noFill();
            strokeWeight(3);
            stroke(200 - 15*i);
            arc(31 + i*5, 5, 5, 30 - i*4, -90, 90);
        }
        for(var i = 0; i < 10; i ++) {
            noFill();
            strokeWeight(5);
            stroke(50);
            line(-140, i*2.5, 25 - 140, 0);
        }
        for(var i = 0; i < 10; i ++) {
            strokeWeight(3);
            stroke(0, 205 + cos(m/3 - i*36)*50, 255);
            point(i*2 - 80, 15);
        }
        popMatrix();
        resetMatrix();
    }
}));
items[1].push(new Tool({
    name: "Black Hole Launcher",
    range: 250,
    damage: 200,
    type: "Weapon",
    rateOfFire:40,
    goldCost: 600,
    redGemCost: 10,
    greenGemCost: 10,
    purpleGemCost: 10,
    blueGemCost: 10,
    reqLevel: 0,
    energyReq: 100,
    instability: 150,
    DPS: 150,
    dangerLv: "Extremly-Dangerous",
    rarity: "Experimental",
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "The newest design on the market \n this killing apparatus launches a grenade \n that produces a black hole killing almost everything \n in its path including you  \n use with extreme caution";
        message.split();
        fill(255);
        text(message, x, y);
    },
    fire: function() {
        mineShots.push(new BlackHoleRound(this.x + this.trueX, this.y + this.trueY, this.trueDirection, this.range, this.damage, this.type));
    },
    draw: function() {
        var m = millis();
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        translate(this.recoil, 0);
        pushMatrix();
        translate(10, 0);
        for(var i = 0; i < 10; i++) {
            stroke(100 - i*10);
            line(5, i - 2, -35, i - 2);
            line(5, i/2 - 2.5, 10, i/2 - 2.5);
        }
        for(var i = 0; i < 10; i++) {
            stroke(100 - i*10);
            line(10, i - 2, 15, i - 2);
        }
        stroke(255, sin(m/4)*100 + 200);
        for(var i = 0; i < 2; i++) {
            strokeWeight(1);
            line(0, -1 + i*4, -32, -1 + i*4);
        }
        popMatrix();
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        rectMode(CENTER);
        var m = millis();
        translate(x, y);
        scale(Size);
        rotate(angle);
        translate(15, -10);
        scale(3/4);
        strokeWeight(3);
        noStroke();
        fill(75);
        rect(0, 5, 60, 10);
        noFill();
        stroke(100);
        arc(-40, 5, 20, 20, -45, 135);
        for(var i = 0; i < 10; i++) {
            strokeWeight(3);
            stroke(100 - i*10);
            line(-60, i*7/4 - 15, 70, i*7/4 - 15);
        }
        
        for(var i = 0; i < 20; i++) {
            strokeWeight(3);
            stroke(100 - i*5);
            line(50, i*2 - 15, 70, i*2 - 15);
        }
        for(var i = 0; i < 20; i++) {
            strokeWeight(3);
            stroke(100 - i*5);
            line(50, i*2 - 15, 20, i*7/8 - 15);
        }
        for(var i = 0; i < 10; i++) {
            stroke(100 - i*10);
            line(-60, i - 12, -75, i - 12);
        }
        for(var i = 0; i < 10; i++) {
            stroke(100 - i*10);
            line(-55 + i, i*2 - 15, -65 + i, 15 + i*2);
        }
        for(var i = 0; i < 20; i++) {
            stroke(100 - i*5);
            beginShape();
            vertex(-75, -13 + i/2);
            vertex(-125 + i, -13 + i*4/3);
            vertex(-125 + i/2, 25 + i/2);
            endShape();
        }
        
        strokeWeight(2);

        stroke(255, sin(m/5)*100 + 200);
        line(-10, -11, 60, -11);
        line(60, -11, 68, -14);
        line(60, -11, 68, -8);
        for(var i = 0; i < 3; i++) {
            line(68, i*7, 45 + i*7, i*7);
            line(45 + i*7, i*7, 42 + i*7, 3 + i*7);
        }
        line(35, -5, 55, 17);
        line(35, -5, 0, -5); 
        for(var i = 0; i < 5; i++) {
            line(-25 + i*10, 4, -20 + i*10, 7);
        }
        line(-52, -6, -60, 19);
        line(-10, -11, -20, -6);
        line(-20, -6, -40, -6);
        line(-40, -6, -33, -13);
        line(-33, -13, -58, -13);
        line(-62, -12, -72, -12);
        line(-78, -12, -122, -12);
        line(-122, -12, -122, 5);
        line(-78, -5, -100, 4);
        line(-100, 4, -100, -5);
        line(-110, -5, -120, 25);
        line(-120, 15, -111, 18);
        resetMatrix();
    }
}));


items[0].push(new Tool({
    name: "Common Drill",
    range: 30,
    damage: 25,
    type: "Mining",
    goldCost: 25,
    redGemCost: 0,
    greenGemCost: 0,
    purpleGemCost: 0,
    blueGemCost: 0,
    energyReq: 1,
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "Having the best DPS to energy use ratio\n gives this tool more rounds per chargem\n the Common Drill is the most eco-friendly tool you can get";
        message.split();
        fill(255);
        text(message, x, y);
    },
    draw: function() {
        var x;
        var y;
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        pushMatrix();
        translate(10, 0);
        if(mouseIsPressed) {
            x = random(-1, 1);
            y = random(-1, 1);
            spin+= 15;
        } else {
            x = 0;
            y = 0;
        }
        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0);
            line(-15 + x, -5 + i*2/3 + y, 15 + x, -5 + i*2/3 + y);
            line(i*3/4 - 5 + x, 12 + y, i*3/4 - 5 + x, 3 + y);
        }
        noStroke();
        for(var i = 0; i < 5; i++) {
            fill(100 + i*20);
            pushMatrix();
            translate(-10 - i*4 + x, y);
            rotate(spin);
            ellipse(0, 0, 5, 20 - (i)*4);
            ellipse(0, 0, 20 - (i)*4, 5);
            popMatrix();
        }
        popMatrix();
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var size = 15;
        translate(x, y);
        scale(Size);
        rotate(angle);
        var t = millis();
        strokeWeight(2);

        
        noStroke();
        for(var i = 0; i < 20; i++) {
            pushMatrix();
            translate(size*2/3 + i*size/10, 0);
            rotate(t/10 + i*18);
            
            fill(100 + i*5);
            ellipse(0, 0, size*2/5, size*4/3 - i*size/30);
            ellipse(0, 0, size*4/3 - i*size/30, size*2/5);
            popMatrix();
        }
        noFill();
        stroke(200);
        arc(-size/6, size/2 + 3, size*2/3, size*2/3, 0, 180);

        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0 );
            line(-15, i - 5, 15, i - 5);
            
        }
        for(var i = 0 ; i < 10; i++) {
            stroke(250 - i*16/2, 200 - i*13/2, 0 );
            arc(-15, 5 + i/2, 40, 20, -180 - i*5, -90);
            strokeWeight(3/2);
            line(-15, -6 - i*3/4, (10 - i), -6 - i/4);
        }
        for(var i = 0; i < 10; i++) {
            strokeWeight(1);
            stroke(100 - i*10);
            line(0, i/5, 20, i/5);
            pushMatrix();
            translate(-12, 5);
            rotate(-60);
            strokeWeight(3/2);
            line(-15, i, i, i);
            
            popMatrix();
        }

        resetMatrix();
        noStroke();
        
    }
}));
items[0].push(new Tool({
    name: "Intermediate Drill",
    range: 30,
    damage: 50,
    type: "Mining",
    goldCost: 200,
    redGemCost: 0,
    greenGemCost: 0,
    purpleGemCost: 0,
    blueGemCost: 0,
    energyReq: 3,
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "The Intermediate Drill is all about balance\n combining the optimal degree of cuting speed and energy use\n makes this beauty extremly valuable for high energy requirement weapons \n while still having an optimal mining speed";
        message.split();
        fill(255);
        text(message, x, y);
    },
    draw: function() { 
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        pushMatrix();
        translate(10, 0);
        if(mouseIsPressed) {
            x = random(-1, 1);
            y = random(-1, 1);
            spin+= 10;
        } else {
            x = 0;
            y = 0;
        }
        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0);
            line(-15 + x, -5 + i*2/3 + y, 15 + x, -5 + i*2/3 + y);
            line(i*3/4 - 5 + x, 12 + y, i*3/4 - 5 + x, 3 + y);
        }
        fill(200);
        
        triangle(-25 + x, -10 + y, 0 + x, 0 + y, -25 + x, 10 + y);
        for(var j = -1; j < 2; j++) {
            for(var i = 0; i < 5; i++) {
                noStroke();
                pushMatrix();
                translate(-25 + x, y + j*7.5);
                pushMatrix();
                rotate(90);
                stroke(sin(-spin*5 + i*72) * 150 + 150);
                line(0, 0, -j*sin(spin*5 + i*72)*5, cos(spin*5 + i*72)*12.5);
                popMatrix();
                popMatrix();
            }
        }
        popMatrix();
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var size = 15;
        translate(x, y);
        scale(Size);
        rotate(angle);
        var t = millis();
        strokeWeight(size/10);

        for(var i = 0; i < 10; i++) {
            stroke(175 - i*15);
            line(0, i - 8, 25, i - 8);
        }

        
        noFill();
        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0 );
            line(-15, i - 5, 15, i - 5);
            
        }
        for(var i = 0 ; i < 10; i++) {
            stroke(250 - i*16/2, 200 - i*13/2, 0 );
            arc(-15, 5 + i/2, 40, 20, -180 - i*5, -90);
            strokeWeight(3/2);
            line(-15, -6 - i*3/4, (10 - i), -6 - i/4);
        }
        for(var i = 0; i < 10; i++) {
            stroke(100 - i*10);
            pushMatrix();
            translate(-12, 5);
            rotate(-60);
            strokeWeight(3/2);
            line(-15, i, i, i);
            popMatrix();
        }
        
        
        
        for(var i = 0; i < 3; i++) {
            for(var j = 0; j < 5; j++) {
                pushMatrix();
                translate(size*2 - i*size*3/20, 0 - i*size/5);
                stroke(150 + sin(t/5 + j*72)*100);
                rotate(j*72 + t/5 + i*20);
                line(0, 0, -size/2, size/2);
                popMatrix();
            }
        }

        
        for(var i = 0; i < 10; i++) {
            strokeWeight(2);
            stroke(200 - i*15);
            line(5, i/2 - 3, 30, i/2 - 3);
        }
        

        for(var i = 0; i < 5; i++) {
            strokeWeight(3/2);
            stroke(100 - i*15);
            line(-10, i/2 - 2, 10, i/2 - 2);
        }

 
        
        noFill();
        stroke(200);
        arc(-size/6, size/2 + 3, size*2/3, size*2/3, 0, 180);
        
        
        
        
        resetMatrix();
    }
}));
items[0].push(new Tool({
    name: "Long Nose Drill",
    range: 60,
    damage: 20,
    impact: false,
    type: "Mining",
    goldCost: 350,
    redGemCost: 2,
    greenGemCost: 2,
    purpleGemCost: 2,
    blueGemCost: 2,
    energyReq: 7,
    rarity: "Exotic",
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "Drilling through multiple layers \n of rock is what sets this drill apart from all others \n having a needle like drill bit allows you to drill through layers of rock \n revealing whats behind the walls your facing";
        message.split();
        fill(255);
        text(message, x, y);
    },
    fire: function() {
        mineShots.push(new Bullet(this.x + this.trueX, this.y + this.trueY, this.trueDirection, this.range, this.damage, "Mining", false, false, color(255)));  
    },
    draw: function() {
        var x;
        var y;
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        pushMatrix();
        translate(10, 0);
        if(mouseIsPressed) {
            x = random(-1, 1);
            y = random(-1, 1);
            spin+= 15;
        } else {
            x = 0;
            y = 0;
        }
        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0);
            line(-15 + x, -5 + i*2/3 + y, 15 + x, -5 + i*2/3 + y);
            line(i*3/4 - 5 + x, 12 + y, i*3/4 - 5 + x, 3 + y);
        }
        noStroke();
        for(var i = 0; i < 20; i++) {
            fill(100 + i*20);
            pushMatrix();
            translate(-10 - i*4 + x, y);
            rotate(spin);
            ellipse(0, 0, 5, 20 - (i));
            ellipse(0, 0, 20 - (i), 5);
            popMatrix();
        }
        popMatrix();
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var size = 15;
        translate(x, y);
        scale(Size);
        rotate(angle);
        var t = millis();
        strokeWeight(2);

        
        noStroke();
        for(var i = 0; i < 80; i++) {
            pushMatrix();
            translate(size*2/3 + i*size/10, 0);
            rotate(t/10 + i*18);
            
            fill(100 + i*5);
            ellipse(0, 0, size*2/5, size*4/3 - i*size/30);
            ellipse(0, 0, size*4/3 - i*size/30, size*2/5);
            popMatrix();
        }
        noFill();
        stroke(200);
        arc(-size/6, size/2 + 3, size*2/3, size*2/3, 0, 180);

        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0 );
            line(-15, i - 5, 15, i - 5);
            
        }
        for(var i = 0 ; i < 10; i++) {
            stroke(250 - i*16/2, 200 - i*13/2, 0 );
            arc(-15, 5 + i/2, 40, 20, -180 - i*5, -90);
            strokeWeight(3/2);
            line(-15, -6 - i*3/4, (10 - i), -6 - i/4);
        }
        for(var i = 0; i < 10; i++) {
            strokeWeight(1);
            stroke(100 - i*10);
            line(0, i/5, 20, i/5);
            pushMatrix();
            translate(-12, 5);
            rotate(-60);
            strokeWeight(3/2);
            line(-15, i, i, i);
            
            popMatrix();
        }

        resetMatrix();
        noStroke();
        
    }
}));
items[0].push(new Tool({
    name: "Pro-Drill",
    range: 30,
    damage: 75,
    type: "Mining",
    goldCost: 350,
    redGemCost: 0,
    greenGemCost: 0,
    purpleGemCost: 0,
    blueGemCost: 0,
    energyReq: 5,
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "While still maintaining the optimal range  \n this drill pushes the mining speed to a whole new level \n while still keeping the energy use to a minimum \n making it perfect for \n fast and safe exploration of the mine";
        message.split();
        fill(255);
        text(message, x, y);
    },
    draw: function() {
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        pushMatrix();
        translate(10, 0);
        if(mouseIsPressed) {
            x = random(-1, 1);
            y = random(-1, 1);
            spin+= 10;
        } else {
            x = 0;
            y = 0;
        }
        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0);
            line(-15 + x, -5 + i*2/3 + y, 15 + x, -5 + i*2/3 + y);
            line(i*3/4 - 5 + x, 12 + y, i*3/4 - 5 + x, 3 + y);
        }
        fill(100);
        ellipse(-20 + x, y, 20, 20);
        for(var i = 0; i < 8; i++) {
            strokeWeight(1);
            pushMatrix();
            translate(-20 + x, y + 0);
            rotate(spin + i*45);
            stroke(150 - sin(spin + i*45)*100);
            
            line(5 + x, 0 + y, 5 + x, 12 + y);
            line(0 + x, 0 + y, 12 + x, 5 + y);
            popMatrix();
        }
        for(var i = 0; i < 10; i++) {
            strokeWeight(2);
            stroke(abs(200 - i*20));
            line(-2.5, -3.5 + i/2, -27.5, -3.5 + i/2);
        }
        popMatrix();
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var size = 15;
        translate(x, y);
        scale(Size);
        rotate(angle);
        var t = millis();
        noStroke();
        strokeWeight(size/10);
        
        stroke(255);
        line(size*3, 0, size*3, size/2);
        fill(150);
        stroke(150);
        ellipse(size*3, 0, size*2, size*2/6);
        fill(200);
        noStroke();
        rect(size*7/4, size*2/5, size*3, size/4, 100);
        for(var i = 0; i < 20; i++) {
            pushMatrix();
            translate(size, 0);
            stroke(150 + sin(t/5 + i*18)*100);
            line(size*2, 0, size*2 + cos(t/5 + i*18)*size*7/4, sin(t/5 + i*18)*size/4);
            popMatrix();
        }
        
        stroke(255);
        line(size*3, 0, size*3, -size/2);
        noStroke();
        
        noFill();
        stroke(200);
        arc(-size/6, size/2 + 3, size*2/3, size*2/3, 0, 180);
        
        
        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0 );
            line(-15, i - 5, 15, i - 5);
            
        }
        for(var i = 0 ; i < 10; i++) {
            stroke(250 - i*16/2, 200 - i*13/2, 0 );
            arc(-15, 5 + i/2, 40, 20, -180 - i*5, -90);
            strokeWeight(3/2);
            line(-15, -6 - i*3/4, (10 - i), -6 - i/4);
        }
        for(var i = 0; i < 10; i++) {
            stroke(100 - i*10);
            pushMatrix();
            translate(-12, 5);
            rotate(-60);
            strokeWeight(3/2);
            line(-15, i, i, i);
            popMatrix();
        }
        for(var j = 0; j < 2; j++) {
            for(var i = 0; i < 10; i++) {
                stroke(250 - i*10);
                line(5, i/5 + 5 - 12*j, 50, i/5 + 5 - 12*j);
            }
        }
            
        resetMatrix();
    }
}));
items[0].push(new Tool({
    name: "Laser Drill",
    range: 300,
    damage: 10,
    rateOfFire: 1,
    type: "Mining",
    goldCost: 400,
    redGemCost: 5,
    greenGemCost: 0,
    purpleGemCost: 0,
    blueGemCost: 0,
    energyReq: 2,
    color: color(255, 0, 0),
    rarity: "Exotic",
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "In the mine, safety is of the utmost importance \n as you never know what dangers lurk underneath the earth \n taking this into account, the  designers created \n the Laser Drill, giving miners the safety of drilling at a safe distance";
        message.split();
        fill(255);
        text(message, x, y);
    },
    draw: function() {
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        pushMatrix();
        translate(10, 0);
        if(mouseIsPressed) {
            x = random(-1, 1);
            y = random(-1, 1);
            spin+= 10;
        } else {
            x = 0;
            y = 0;
        }
        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0);
            line(-15 + x, -5 + i*2/3 + y, 15 + x, -5 + i*2/3 + y);
            line(i*3/4 - 5 + x, 12 + y, i*3/4 - 5 + x, 3 + y);
        }
        
        for(var i = 0; i < 10; i ++) {
            strokeWeight(1);
            stroke(100 - i*10);
            if(i === 5) {
                stroke(255, 0 , 0);
                strokeWeight(2);
            }
            line(-15, i/2 - 2, -40, i/2 - 2);
        
        }
        for(var i = 0; i < 10; i++) {
            strokeWeight(2);
            stroke(abs(200 - i*20));
             if(i === 5) {
                stroke(255, 0 , 0);
                strokeWeight(3);
            }
            line(-2.5, -3.5 + i/2, -20, -3.5 + i/2);
        }
        popMatrix();
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var size = 15;
        translate(x, y);
        scale(Size);
        rotate(angle);
        var t = millis();
        noStroke();
        strokeWeight(size/10);
        
        
        
        
        noFill();
        stroke(200);
        arc(-size/6, size/2 + 3, size*2/3, size*2/3, 0, 180);
        
        for(var i = -5; i < 5; i++) {
            if(i === 0) {
                stroke(255, 0, 0);
            } else {
                stroke(100 - (i + 5)*10);
            }
            line(15, i*2/3, 50, i*2/3);
            line(15, i/2 - 4, 25, i/2 - 4);
        }
        
        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0 );
            line(-15, i - 5, 15, i - 5);
            
        }
        for(var i = 0 ; i < 10; i++) {
            stroke(250 - i*16/2, 200 - i*13/2, 0 );
            arc(-15, 5 + i/2, 40, 20, -180 - i*5, -90);
            strokeWeight(3/2);
            line(-15, -6 - i*3/4, (10 - i), -6 - i/4);
        }
        for(var i = 0; i < 10; i++) {
            stroke(100 - i*10);
            pushMatrix();
            translate(-12, 5);
            rotate(-60);
            strokeWeight(3/2);
            line(-15, i, i, i);
            popMatrix();
        }
        stroke(0);
        line(0, 10, 30, 10);
        
            
        resetMatrix();
    }
}));
items[0].push(new Tool({
    name: "Impact Power Drill",
    range: 20,
    damage: 100,
    type: "Mining",
    goldCost: 400,
    redGemCost: 2,
    greenGemCost: 2,
    purpleGemCost: 2,
    blueGemCost: 2,
    energyReq: 8,
    rarity: "Exotic",
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "The Impact Power Drill pours everything it gots \n into how hard and fast it can drill \n allowing you to almost run through the mine while drilling \n making it perfect for creating excape tunnels";
        message.split();
        fill(255);
        text(message, x, y);
    },
    draw: function() {
        var x;
        var y;
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        pushMatrix();
        translate(10, 0);
        if(mouseIsPressed) {
            x = random(-1, 1);
            y = random(-1, 1);
            spin+= 15;
        } else {
            x = 0;
            y = 0;
        }
        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0);
            line(-15 + x, -5 + i*2/3 + y, 15 + x, -5 + i*2/3 + y);
            line(i*3/4 - 5 + x, 12 + y, i*3/4 - 5 + x, 3 + y);
        }
        
        for(var i = 0; i < 5; i++) {
            pushMatrix();
            translate(-20 - i*2 + sin(spin*2)*10, 0);
            stroke(200 - i*10);
            rotate(spin + i*72);
            ellipse(0, 0, 1, 8 - i);
            popMatrix();
        }
        noStroke();
        for(var i = 0; i < 10; i ++) {
            fill(200 - i*20);
            ellipse(-10 + i + sin(spin*2)*((10 - i)/2), 0, 25 - i*2, 15 - i);
        }
        popMatrix();
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var size = 15;
        translate(x, y);
        scale(Size);
        rotate(angle);
        var t = millis();
        strokeWeight(2);

        
        
        for(var i = 0; i < 10; i ++) {
            pushMatrix();
            translate(40 + i + sin(t)*10, 2);
            stroke(200 - i*10);
            rotate(i*36 + t/5);
            ellipse(0, 0, 2, 11 - i);
            popMatrix();
        }
        noStroke();
        for(var i = 0; i < 10; i ++) {
            fill(200 - i*20);
            ellipse(25 - i + sin(t)*((10 - i)/2), 2, 40 - i*2, 20 - i);
        }
        noFill();
        stroke(200);
        arc(-size/6, size/2 + 3, size*2/3, size*2/3, 0, 180);

        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0 );
            line(-15, i - 5, 15, i - 5);
            
        }
        for(var i = 0 ; i < 10; i++) {
            stroke(250 - i*16/2, 200 - i*13/2, 0 );
            arc(-15, 5 + i/2, 40, 20, -180 - i*5, -90);
            strokeWeight(3/2);
            line(-15, -6 - i*3/4, (10 - i), -6 - i/4);
        }
        for(var i = 0; i < 10; i++) {
            strokeWeight(1);
            stroke(100 - i*10);
            line(0, i/5, 25 + sin(t)*5, i/5);
            pushMatrix();
            translate(-12, 5);
            rotate(-60);
            strokeWeight(3/2);
            line(-15, i, i, i);
            
            popMatrix();
        }

        resetMatrix();
        noStroke();
        
    }
}));
items[0].push(new Tool({
    name: "Tri-Drill",
    range: 60,
    damage: 25,
    type: "Mining",
    goldCost: 400,
    redGemCost: 2,
    greenGemCost: 2,
    purpleGemCost: 2,
    blueGemCost: 2,
    energyReq: 7,
    numOfRoundsFired: 3,
    rarity: "Exotic",
    description: function(x, y) {
        textAlign(CENTER, CENTER);
        var message = "It may not be the prettiest machine \n but it is absolutly the most versatile \n the angle of the three drills allows for bulk mining at a distance \n, or mining into a single block with all three heads";
        message.split();
        fill(255);
        text(message, x, y);
    },
    fire: function() {
        for(i = -1; i < this.numOfRoundsFired-1; i++) {
            mineShots.push(new Bullet(this.x + this.trueX, this.y + this.trueY, this.trueDirection + i*30, this.range, 25, "Mining", true, false, color(255)));
    }
    },
    draw: function() {
        var x;
        var y;
        pushMatrix();
        translate(this.x + this.trueX, this.y + this.trueY);
        rotate(this.trueDirection);
        pushMatrix();
        translate(10, 0);
        if(mouseIsPressed) {
            x = random(-1, 1);
            y = random(-1, 1);
            spin+= 15;
        } else {
            x = 0;
            y = 0;
        }
        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0);
            line(-15 + x, -5 + i*2/3 + y, 15 + x, -5 + i*2/3 + y);
            line(i*3/4 - 5 + x, 12 + y, i*3/4 - 5 + x, 3 + y);
        }
        noStroke();
        for(var j = -1; j < 2; j++) {
            pushMatrix();
            rotate(j*30);
            for(var i = 0; i < 5; i++) {
                fill(100 + i*20);
                pushMatrix();
                translate(-10 - i*8 + x, y);
                rotate(spin);
                ellipse(0, 0, 5, 20 - (i)*2);
                ellipse(0, 0, 20 - (i)*2, 5);
                popMatrix();
            }
            popMatrix();
        }
        popMatrix();
        popMatrix();
    },
    profile: function(x, y, angle, Size) {
        var size = 15;
        translate(x, y);
        scale(Size);
        rotate(angle);
        var t = millis();
        strokeWeight(2);

        
        noStroke();
        for(var j = -1; j < 2; j++) {
            
            pushMatrix();
            rotate(j*30);
            for(var i = 0; i < 20; i++) {
                pushMatrix();
                translate(size*2/3 + i*size/5, 0);
                rotate(t/10 + i*18);
                
                fill(100 + i*5);
                ellipse(0, 0, size*2/5, size*4/3 - i*size/30/2);
                ellipse(0, 0, size*4/3 - i*size/30/2, size*2/5);
                popMatrix();
            }
            popMatrix();
        }
        noFill();
        stroke(200);
        arc(-size/6, size/2 + 3, size*2/3, size*2/3, 0, 180);

        for(var i = 0; i < 15; i++) {
            stroke(250 - i*16, 200 - i*13, 0 );
            line(-15, i - 5, 15, i - 5);
            
        }
        for(var i = 0 ; i < 10; i++) {
            stroke(250 - i*16/2, 200 - i*13/2, 0 );
            arc(-15, 5 + i/2, 40, 20, -180 - i*5, -90);
            strokeWeight(3/2);
            line(-15, -6 - i*3/4, (10 - i), -6 - i/4);
        }
        for(var i = 0; i < 10; i++) {
            strokeWeight(1);
            stroke(100 - i*10);
            line(0, i/5, 20, i/5);
            pushMatrix();
            translate(-12, 5);
            rotate(-60);
            strokeWeight(3/2);
            line(-15, i, i, i);
            
            popMatrix();
        }

        resetMatrix();
        noStroke();
        
    }
}));
/*
for(var i = 0; i < items[2].length; i++) {
    playerInventory[2].push(items[2][i]);
}
var MotherSpider = function(x, y) {
    this.x = x;
    this.y = y;
    this.direction = random(-180, 180);
    this.targetDirection = this.targetDirection;
    this.maxHealth = 10000;
    this.health = this.maxHealth;
    this.range = 500;
    this.attack = 100;
    this.maxSpeed = 4;
    this.speed = this.maxSpeed;
    this.attackRange = 75;
    this.reloadSpeed = 100;
    this.placeTime = -50;
    this.reloadPlace = 200;
    this.size = 75;
    this.reloadTime = -10;
    this.type = "Spider";
    this.aggressive = true;
    this.drawS = 0;
    this.place = function() {
            blocks.push(new WebBlock(this.trueX, this.trueY));
    };
    this.trueX = cos(this.direction)*(this.size + 5) + this.x;
    this.trueY = sin(this.direction)*(this.size + 5) + this.y;
    this.combatCycle = 100;
    this.attackCycle = 0;
    this.armour = 0;
  
};
MotherSpider.prototype = Object.create(Mob.prototype);
MotherSpider.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.direction + 90);
    var m = millis();
    scale(11/8);
    for(var i = 0; i < 10; i++) {
        if(i === 0 || i === 5) {
            continue;
        }
        pushMatrix();
        translate(0, 0);
        rotate(-20 + i*40 + 180 + sin(this.drawS/3+ i*90)*10);
        for(var j = -2; j < 3; j++) {
            stroke(20+(j+2)*10, 0, 0);
            pushMatrix();
            rotate(0);
            line(j, 0, j, 30);
            if(i < 3 || i > 4 && i < 8) {
                line(j, 30, j + 10, 60 + sin(this.drawS/2 + i*90)*20);
            } else {
                line(j, 30, j - 10, 60 + sin(this.drawS/2 + i*90)*20);
            }
            popMatrix();
        }
        
        popMatrix();
    }
    for(var j = -1; j < 2; j++) {
        if(j === 0) {
            continue;
        }
        for(var i = 0; i < 5; i++) {
            fill(i*50);
            noStroke();
            pushMatrix();
            rotate(tan(this.drawS/5*j)/2);
            ellipse(j*5, -20, 10-i*2, 20-i*3);
            popMatrix();
        }
    }
    noStroke();
    for(var i = 0; i < 20; i++) {
        fill(20+i*4, 0, 0);
        ellipse(i/4, -5 + i/4, 30 - i*3/2, 40 - i*2);
        ellipse(i/4, i*2/3 + 35, 40 - i*2, 60 - i*2);
    }
    for(var j = -1; j < 2; j++) {
            for(var k = 0; k < 5; k++) {
                fill(k*50, k*50, 0);
                ellipse(j*8 + k/2*j, abs(j*3) - 18, 5 + abs(5*j) - k*2, 5 + abs(j*5) - k*2);
            }
        }
    for(var i = -10; i < 10; i++) {
        pushMatrix();
        rotate(-90);
        scale(1/2);
        stroke(255, 255 - (10 + i)*15, 0);
        line(-10 - abs(i)*2 - 50, i, 6 - abs(i) - 50, i);
        line(-10+abs(i), i, 10-abs(i), i);
        popMatrix();
    }
    popMatrix();
};
MotherSpider.prototype.drop = function() {
    if(this.placeTime >= this.reloadPlace && people.length < 11) {
        this.place();
        this.placeTime = 0;
    }
    this.placeTime++;
};
MotherSpider.prototype.update = function() {
    this.move();
    this.bossMob();
    //this.draw();
    this.drop();
    this.healthBar();
    this.trueX = cos(this.direction + 180)*(10 + this.size/2) + this.x;
    this.trueY = sin(this.direction + 180)*(10 + this.size/2) + this.y;
    this.drawS += 16*this.speed/2;
};

var Gladiator = function(x, y) {
    this.x = x;
    this.y = y;
    this.direction = random(-180, 180);
    this.targetDirection = this.targetDirection;
    this.maxHealth = 10000;
    this.health = this.maxHealth;
    this.range = 500;
    this.attack = 100;
    this.maxSpeed = 4.5;
    this.speed = this.maxSpeed;
    this.attackRange = 150;
    this.reloadSpeed = 100;
    this.size = 75;
    this.reloadTime = -10;
    this.type = "Warrior";
    this.aggressive = true;
    this.drawS = 0;
    this.Aim = [];
    this.xspot = [];
    this.yspot = [];
    this.fireRange = 0;
    this.fireRate = 200;
    this.fireTime = -10;
    this.projectile = function() {
        mineShots.push(new NetRound(this.x, this.y, 180 +  this.targetDirection, this.fireRange, this.attack, "Weapon"));
    };
    for(var i = 0; i < 8; i++) {
        this.xspot.push(cos(this.targetDirection)*i*20 + this.x);
        this.yspot.push(sin(this.targetDirection)*i*20 + this.y);
        this.Aim.push(true);
    }
    this.trueX = cos(this.direction)*(this.size + 5) + this.x;
    this.trueY = sin(this.direction)*(this.size + 5) + this.y;
    this.combatCycle = 100;
    this.attackCycle = 0;
    this.armour = 5;
};
Gladiator.prototype = Object.create(Mob.prototype);
Gladiator.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    var m = this.drawS;
    rotate(this.direction + 90);
    scale(1.6);
    pushMatrix();
    stroke(100, 50, 0);
    strokeWeight(14);
    line(-10, 0, -10, sin(m/5 + 180)*25);
    line(10, 0, 10, sin(m/5)*25);

        pushMatrix();
    fill(255, 200, 100);
        translate(-18, 0);
        rotate(sin(m/5)*10);
        rectMode(CORNER);
        strokeWeight(14);
        stroke(255, 200, 100);
        line(0, 0, 0, sin(m/5)*15);
        noStroke();
        pushMatrix();
            translate(0, sin(m/5)*15);
            rotate(-sin(m/5)*30 - 180);
            for(var i = -5; i < 6; i++) {
                strokeWeight(2);
                stroke(200, 200, 50);
                line(0, 25, -i*5, cos(m/5)*30 + 15);
                line(-i*3, cos(m/5)*30+15, -i*5, -30 + cos(m/5)*60 + 45);
                if(i > 0) {
                    continue;
                }
                line(-35 - i*5, -30 + cos(m/5)*(60+i*15) + 45, 35 + i*5, -30 + cos(m/5)*(60+i*2) + 45);
                line(-35 - i*5, -30 + cos(m/5)*(60+i*2) + 45, 35 + i*5, -30 + cos(m/5)*(60+i*15) + 45);
            }
            rect(-6, 0, 12, 25, 10);
            strokeWeight(12);
            stroke(255, 200, 100);
            line(0, 0, 0, 25);
            noFill();
    strokeWeight(5);
    
    stroke(150, 75, 0);
    
            noStroke();
        popMatrix();
    popMatrix();
    pushMatrix();
    scale(-1,1);
    fill(255, 200, 100);
        translate(-18, 0);
        rotate(-sin(m/5)*10);
        rectMode(CORNER);
        strokeWeight(14);
        stroke(255, 200, 100);
        line(0, 0, 0, -sin(m/5)*15);
        noStroke();
        pushMatrix();
            translate(0, -sin(m/5)*20);
            rotate(sin(m/5)*30 - 180);
            pushMatrix();
            strokeWeight(8);
            translate(0, 10);
            rotate(-80 + sin(m/5)*20);
            for(var i = -5; i < 6; i++) {
                strokeWeight(2);
                stroke(100 - i*10, 50 - i*5, 0);
                line(-75, i/4, 50, i/4);
                stroke(100 - i*10);
                line(-80, i, -75, 0);
                line(-80, i, -95, 0);
            }
            popMatrix();
            strokeWeight(12);
            stroke(255, 200, 100);
            line(0, 0, 0, 15);
            noFill();
            
            noStroke();
        popMatrix();
    popMatrix();
    
    
    fill(200, 100, 0);
    rectMode(CENTER);
    noStroke();
    rect(0, 0, 35, 25, 5);
    for(var j = -1; j < 1; j++) {
        pushMatrix();
        scale(j);
        fill(255, 200, 100);
        ellipse(-18, 0, 20, 20);
        for(var i = 4; i > 0; i--) {
            fill(200 - 70*i/2, 100 - 35*i/2, 0);
            arc(-5 - i*5, 0, 15, 30 - i*5, 90, 270);
        }   
        popMatrix();
    }
    for(var i = 0; i < 10; i++) {
        noFill();
        stroke(100 - i*10, 50 - i*5, 0);
        strokeWeight(1);
        arc(0, 5-i/2, 30 - i, 25, -180, 0);
        noStroke();
        fill(120 + i*10, 60 + i*5, 0);
        ellipse(0, 0, 25 - i*2, 25 - i*2);
        
        
    }
    for(var i = -10; i < 11; i++) {
        fill(50 + (10 + i)*10, 25 + (10+i)*5, 0);
        rect(0, 5 - (10 + i)/2, 5, 20 - (10 + i));
    }
    fill(200, 0, 0);
    ellipse(-4, -9, 5, 2);
    ellipse(4, -9, 5, 2);
    popMatrix();
    popMatrix();
};
Gladiator.prototype.update = function() {
    this.move();
    this.draw();
    this.healthBar();
    this.bossMob();
    this.fire();
    this.sensePlayer();
    this.drawS += this.speed*10;
    if(abs(this.fireTime - this.fireRate) < 10 || this.fireTime > this.fireRate) {
        this.direction = this.targetDirection;
    }
    
};
*/
var Relic = function(config) {
    this.name = config.name;
    this.profile = config.profile || function() {};
    this.description = config.description || function() {};
};

totalRelics.push(new Relic({
    name: "Egyptian Khopesh",
    profile: function(x, y, angle, size) {
        pushMatrix();
        translate(x, y);
        noStroke();
        scale(size/2);
        translate(100, 0);
        rotate(angle);
        fill(225, 200, 150);
        rect(0, 0, 50, 20);
        strokeWeight(3);
        
        for(var i = -10; i < 10; i++) {
            stroke(225 - (i+10)*5, 200- (i+10)*5, 150- (i+10)*5);
            line(10, i*5/4, -25, i);
            line(30, i, 20, i*5/4);
            line(20, i*5/4, abs(i), i*2);
            stroke(20 - (i+10)*2, 20 - (i+10)*2, 20 - (i+10)*2);
            line(30, i, 70, i);
            stroke(225 - (i+10)*5, 200- (i+10)*5, 150- (i+10)*5);
            line(70, i, 80, i);
            line(80, i, 100 + 10 - abs(i), i*3/2);
        }
        stroke(230);
        fill(200);
        beginShape();
        vertex(-25, -10);
        vertex(-80, -10);
        bezierVertex(-120, 40, -240, 40, -280, -10);
        vertex(-300, 10);
        bezierVertex(-270, 60, -100, 60, -60, 10);
        vertex(-25, 10);
        endShape();
        stroke(125, 100, 50);
        line(-25, 0, -70, 0);
        noFill();
        arc(-175, 0, 210, 80, 0, 180);
        popMatrix();
    },
    description: function(x, y) {
        fill(255);
        var message = "The khopesh, an Egyptian sickle-shaped sword that evolved from battle axes, \n was first depicted being used by King Eannatum, \n the creater of one \n of the first verifiable empires. \n This ancient weapon reined between the years 2500 BC and 1300 BC. \n The presence of this artifact implies that the ancient egyptians \n may have used Mine 76  as one of their royale graves.";
        text(message, x, y);
    },
}));
totalRelics.push(new Relic({
    name: "Imperial Roman Helmet",
    profile: function(x, y, angle, size) {
        rectMode(CENTER);
        pushMatrix();
        translate(x, y+20);
        noStroke();
        for(var i = -10; i < 10; i++) {
            strokeWeight(2);
            stroke(200 - i*i);
            line(20, -30, 97, -50 - i);
        }
        
        noStroke();
        for(var i = 0; i < 20; i++) {
            fill(200 - i*5);
            arc(20 + i, -20 + i, 100 - i*3, 100 - i*3, -190 - (i-10)*2, (20 -i));
            rect(-i/3 + 57, 17 + i/2, 20, 50 + i, 50);
            stroke(100 + 5);
            noFill();
            arc(30, 10 + i/2, 30, 30, -135 + i, 0);
            noStroke();
        }
        
        noFill();
        stroke(175);
        for(var i = 0; i < 20; i++) {
            stroke(200 - (i)*5);
            fill(200 - i*5);
            noFill();
            pushMatrix();
            rotate(25);
            translate(10, -5);
            arc(-22 + i/2, 42, 10, 10, -90, 90);
            fill(200 - i*5);
            arc(-7 + i/3, 48, 30, 30, 0, 180);
            arc(-20 + i/2, 20, 30, 30, 90, 270);
            fill(105);
            rect(2, 27, 24, 45);
            popMatrix();
            
        }
        stroke(252, 194, 1);
        noFill();
        pushMatrix();
        rotate(25);
        translate(10, -5);
        arc(-22, 42, 10, 10, -90, 90);
        arc(-4, 49, 38, 31, 0, 180);
        arc(-20, 20, 30, 33, 90, 270);
        line(2 + 27/2 - 1, 27 + 45/2, 3 + 27/2, 27 - 45/2);
        fill(255, 233, 18);
        ellipse(0, 40, 5, 5);
        ellipse(-10, 52, 5, 5);
        ellipse(-25, 20, 5, 5);
        popMatrix();
        ellipse(-10, -30, 7, 7);
        ellipse(10, -15, 7, 7);
        for(var i = 0; i < romanHelmetColor.length; i++) {
            strokeWeight(3);
            stroke(romanHelmetColor[i], 0, 0);
            line(60 + cos(-100 + i)*50, -40 + sin(-100 + i)*50, 60 + cos(-100 + i)*100, -40 + sin(-100 + i)*100);
        }
        
        stroke(150);
        fill(180);
        beginShape();
        vertex(60 + cos(-100)*50, -40 + sin(-100)*50);
        bezierVertex(60+cos(160/3 - 100)*50*sqrt(2), -40+sin(160/3 - 100)*50*sqrt(2), 60+cos(160*2/3-100)*50*sqrt(2), -40+sin(160*2/3 - 100)*50*sqrt(2), 60+cos(60)*50, -40+sin(60)*50);
        vertex(55+cos(60)*40, -40+sin(60)*40);
        bezierVertex(55+cos(160*2/3-100)*40*sqrt(2), -40+sin(160*2/3 - 100)*54*sqrt(2),55+cos(160/3 -100)*40*sqrt(2), -40+sin(160/3 - 100)*40*sqrt(2), 55+cos(-100)*40, -40+sin(-100)*40);
        vertex(60 + cos(-100)*50, -40 + sin(-100)*50);
        endShape();
        stroke(252, 194, 1);
        fill(255, 233, 18);
        ellipse(60, -84, 6, 6);
        ellipse(100, -55, 6, 6);
        ellipse(87, -7, 6, 6);
        strokeWeight(10);
        stroke(252, 194, 1);
        noFill();
        beginShape();
        vertex(-30, -28);
        bezierVertex(-10, -2, 0, -2, 20, 10 -2);
        endShape();
        strokeWeight(15);
        arc(29, 15, 20, -20, 0, 139);
        strokeWeight(10);
        line(39, 15, 42, 50);
        noStroke();
        popMatrix();
    },
    description: function(x, y) {
        fill(255);
        var message = "The Roman Galea you found appears to be an Imperial Galic Helmet. \n This type of helmet is considered the typical roman helmet. \n As the Roman empire grew and expanded, \n so did the armour, especially the helmet. \n This includes the plum, \n used to make the soldier look taller and intimidate the enemy.";
        text(message, x, y);
    },
}));
totalRelics.push(new Relic({
    name: "Chinese Guandao",
    profile: function(x, y, angle, size) {
        rectMode(CENTER);
        pushMatrix();
    
    
    translate(x, y);
    noStroke();
    scale(1/2*size);
    rotate(angle);
    for(var i = -5; i < 5; i++) {
        strokeWeight(3);
        
        stroke(150 - abs(i + 2)*20, 0, 0);
        line(-250, i, 0, i);
        stroke(250, 150 + abs(i + 2)*10, 0);
        line(0, i, 20, i);
        line(20, i, 25, i*2);
        line(25, i*5/3, 50 + abs(i), i*11/6);
        line(-250, i - 2, -260, i-2);
        line(-260, -2 + i*4/5, -280, -2);
        strokeWeight(5);
        point(0, i*3/2);
        point(15, i*3/2);
        if(i%2 === 0) {
            continue;
        }
        stroke(200, 0, 0);
        strokeWeight(2);
        line(20, i, 25, i*2);
    }
    for(var i = -5; i < 5; i++) {
        if(i%2 === 0) {
            continue;
        }
        stroke(200, 100, 0);
        strokeWeight(1);
        line(20, i, 25, i*2);
    }
    strokeWeight(1);
    fill(200);
    stroke(200);
    beginShape();
    vertex(45, -10);
    bezierVertex(79, -10, 91, -15, 100, -30);
    bezierVertex(110, -19, 101, -14, 100, -10);
    vertex(110, -15);
    bezierVertex(120 + cos(120)*5*sqrt(2), -15 + sin(120)*5*sqrt(2), 120 + cos(60)*5*sqrt(2), -15 + sin(120)*5*sqrt(2), 125, -15);
    bezierVertex(140 + cos(120)*5*sqrt(2), -15 + sin(120)*5*sqrt(2), 140 + cos(60)*5*sqrt(2), -15 + sin(120)*5*sqrt(2), 145, -15);
    bezierVertex(175, -10, 193, -10, 211, -35);
    bezierVertex(214, 3, 180, 26, 144, 19);
    vertex(45, 10);
    endShape();
    popMatrix();
    },
    description: function(x, y) {
        fill(255);
        var message = "The birth of this weapon is credited to the ancient chinese general, Guan Yu. \n This weapon, weighing upto 20lbs, takes extraordinary strength to fight with. \n This weapon is commonly used in martial arts fights \n and was used by chinese royalty on parade.";
        text(message, x, y);
    },
}));
/*
for(var i = 0; i < items[1].length; i++) {
    items[1][i].goldCost = 0;
    items[1][i].redGemCost = 0;
    items[1][i].blueGemCost = 0;
    items[1][i].greenGemCost = 0;
    items[1][i].purpleGemCost = 0;
}
*/
var RentBox = function(config) {
    this.x = config.x;
    this.y = config.y;
    this.item = config.item;
    this.name = config.name;
    this.goldCost = 0;
    this.redGemCost = 0;
    this.greenGemCost = 0;
    this.purpleGemCost = 0;
    this.blueGemCost = 0;
    this.owned = false;
    this.scene = config.scene;
    this.buttonX = this.x + 30;
    this.buttonY = this.y + 65;
    this.buy  = function() {
        if(this.type === "Mining") {
            PlayerItems.replace(0, items[0][this.num]);
        } else if (this.type === "Weapon") {
            PlayerItems.replace(1, items[1][this.num]);
        } else if (this.type === "Gadget" && page === 2) {
            PlayerItems.replace(2, items[2][this.num]);
            
        } else if (this.type === "Gadget" && page === 3) {
            PlayerItems.replace(3, altGadget[this.num]);
            
        }
        for(var i = 0; i < RentButtons.length; i++) {
            for(var j = 0; j < RentButtons[i].length; j++) {
                RentButtons[i][j].owned = false;
                rentBoxs[i][j].owned = false;
            }
        }
        this.owned = true;
        
    };

};

var CostBox = function(config) {
    this.item = config.item;
    this.name = this.item.name;
    this.goldCost = this.item.goldCost;
    this.redGemCost = this.item.redGemCost;
    this.greenGemCost = this.item.greenGemCost;
    this.purpleGemCost = this.item.purpleGemCost;
    this.blueGemCost = this.item.blueGemCost;
    this.reqLevel = this.item.reqLevel;
    this.num = config.num;
    this.scene = config.scene;
    this.owned = false;
    this.buy  = function() {
        totalGold -= this.goldCost;
        totalRedGems -= this.redGemCost;
        totalGreenGems -= this.greenGemCost;
        totalPurpleGems -= this.purpleGemCost;
        totalBlueGems -= this.blueGemCost;
     
        if(this.type === "Mining") {
            playerInventory[0].push(items[0][this.num]);
            rentBoxs[0].push(new RentBox({
                x: (rentBoxs[0].length)*150 + 75,
                y: 275,
                scene: 10,
                num: this.num,
                item: items[0][this.num],
                name: this.item.name
            }));
            RentButtons[0].push(new BuyButton({
                item: rentBoxs[0][rentBoxs[0].length - 1],
                num: this.num
            }));
        } else if (this.type === "Weapon") {
            playerInventory[1].push(items[1][this.num]);
            rentBoxs[1].push(new RentBox({
                x: (rentBoxs[1].length)*150 + 75,
                y: 275,
                scene: 10,
                num: this.num,
                item: items[1][this.num],
                name: this.item.name
            }));
            RentButtons[1].push(new BuyButton({
                item: rentBoxs[1][rentBoxs[1].length - 1],
                num: this.num
            }));
        } else if(this.type === "Gadget") {
            playerInventory[2].push(items[2][this.num]);
            rentBoxs[2].push(new RentBox({
                x: (rentBoxs[2].length)*150 + 75,
                y: 275,
                scene: 10,
                num: this.num,
                item: items[2][this.num],
                name: this.item.name
            }));
            RentButtons[2].push(new BuyButton({
                item: rentBoxs[2][rentBoxs[2].length - 1],
                num: this.num
            }));
            rentBoxs[3].push(new RentBox({
                x: (rentBoxs[3].length)*150 + 75,
                y: 275,
                scene: 10,
                num: this.num,
                item: altGadget[this.num],
                name: this.item.name
            }));
            RentButtons[3].push(new BuyButton({
                item: rentBoxs[3][rentBoxs[3].length - 1],
                num: this.num
            }));
        }
        this.owned = true;
    };
    this.x = config.x;
    this.y = config.y;
    this.buttonX = this.x + 30;
    this.buttonY = this.y + 65;
    this.img = imgs[13];

};
CostBox.prototype.draw = function() {
    translate(this.x, this.y);
    rectMode(CENTER);
    textAlign(CENTER);
    strokeWeight(2);
    
    if(this.owned === true) {
        this.img = imgs[12];
        
    } else {
        this.img = imgs[13];
    }
    image(this.img, 0, 0);
    textSize(15);
    fill(0);
    text(this.name, 0, -75);
    resetMatrix();
};
CostBox.prototype.update = function() {
    this.draw();
    this.item.profile(this.x , this.y, -45, 1);

};


RentBox.prototype = Object.create(CostBox.prototype);
RentBox.prototype.update = function() {
    this.draw();
    this.item.profile(this.x, this.y, -45, 1);
};

for(var j = 0; j < items.length; j++) {
    for(var i = 0; i < items[j].length; i++) {
        costBoxs[j].push(new CostBox({
            x: 75 + 150*i,
            y: 300,
            item: items[j][i],
            scene: 6, 
            num: i
        }));
        
    }
}
for(var j = 0; j < costBoxs.length; j++) {
    for(var i = 0; i < costBoxs[j].length; i++) {
        BuyButtons[j].push(new BuyButton({
                item: costBoxs[j][i],
                num: i
        }));
    }
}

var currencyCounter = function(config) {
    this.x = config.x;
    this.y = config.y;
    this.totalAmount = config.totalAmount;
    this.potentialAmount = config.potentialAmount;
    this.color = config.color;
    this.currency = config.currency;
};
currencyCounter.prototype.track = function() {
    rectMode(CORNER);
    textAlign(LEFT, TOP);
    textSize(20);
    fill(this.color);
    text(this.currency, this.x - 30, this.y - 25);
    stroke(0);
    strokeWeight(3);
    rect(this.x - 40, this.y, 60, 25, 100);
    fill(0);
    rect(this.x + 12, this.y, 35, 25);
    fill(0);
    textSize(20);
    text(this.totalAmount, this.x - 35, this.y);
    fill(0, 255, 0);
    text("+" + this.potentialAmount, this.x + 12, this.y);
    rectMode(CENTER);

};

var arenaName = "N/A";

var enterMine = new Button({
    x: 550,
    y: 550,
    label: "ENTER\nLv: " + mineLv,
    scene: 10,
    color: color(0, 200, 0),
    onClick: function() {
        mineTrembleX = 0;
        mineTrembleY = 0;
        masterX = -floor(rows/2)*50 + 325;
        masterY = 300;
        
        mineMaxHealth = rows*columns*80;
        mineHealth = mineMaxHealth;
        people[0].speed = people[0].maxSpeed;
        for(var i = 0; i < spawnNum; i++) {
            var startX = random(masterX + 25, masterX + rows*50 - 25);
            var startY = random(masterY + 450, masterY + 450 + (columns-1)*50);
            var threat = spawnTypes[floor(random(spawnTypes.length))];
            centers.push(new Spawner(startX - startX%50 - 25, startY - startY%50, threat));
        }
        leaveMine.x = masterX + 150 + floor((1+correction)/2)*50;
        leaveMine.y = masterY - 100;
        people[0].x = masterX + 150 + floor((1+correction)/2)*50;
        people[0].y = masterY - 50;
        for(var i = 0; i < rows; i++) {
            for(var j = 0; j < columns; j++) {
                var blockType = floor(random(blocktypes.length));
                blocks.push(new blocktypes[blockType](masterX + i*50, masterY + j*50 + 450));
            }
        }
        for(var i = 0; i < rows + 2; i++) {
            for(var j = 0; j < 2; j++) {
                 if(j === 0 && i === floor(rows/2)) {
                    continue;
                }
                blocks.push(new BedRock(masterX - 50 + i*50, masterY + 400 + (columns + 1)*50*j));
               
            }
}
        for(var i = 0; i < columns; i++) {
            for(var j = 0; j < 2; j++) {
                blocks.push(new BedRock(masterX - 50 + (rows + 1)*50*j, masterY + 450 + 50*i));
            }
}
        for(var i = 0; i < 10; i++) {
            for(var j = 0; j < 2; j++) {
                blocks.push(new BedRock(50 + masterX + floor(rows/2)*50 - 200*j, masterY + 350 - i*50));
            }
}
        for(var i = 0; i < 5; i++) {
            blocks.push(new BedRock(masterX + floor(rows/2)*50 + 50*i - 150, masterY - 150));
}
        //boosts.push(new BoostPads(masterX + 200, masterY + 200, "Power"));
        scene = 3;


    },
});
var EnterArena = new PadButton({
    x: floor(rows/2) * 50 - 50 + masterX,
    y: masterY + 100,
    scene: 3,
    onClick: function() {
        masterX = 0;
        masterY = 0;
        scene = 13;
        blocks.length = 0;
        currencys.length = 0;
        people.length = 1;
        centers.length = 0;
        lava.length = 0;
        rockX.length = 0;
        rockY.length = 0;
        rockSize.length = 0;
        rockSpeed.length = 0;
        effects.length = 0;
        leaveMine.x = masterX + 150;
        leaveMine.y = masterY + 100;
        people[0].x = masterX + 150;
        people[0].y = masterY + 150;
        people[0].speed = people[0].maxSpeed;
        /*
        if(random(1) < 1/2) {
            people.push(new Gladiator(500, 500));
            for(var i = 0; i < 8; i++) {
                people.push(new Turret(random(1200), random(1200)));
            }
            arenaName = "Gladiator";
        } else {
            people.push(new MotherSpider(500, 500));
            arenaName = "Spider";
        }
        */
        
        
        for(var i = 0; i < 8; i++) {
                //people.push(new Turret(random(1200), random(1200)));
            }
        boosts.push(new BoostPads(masterX + 350, masterY + 350, "Health"));
        boosts.push(new BoostPads(masterX + 850, masterY + 850, "Power"));
        for(var i = 0; i < 12; i++) {
            for(var j = 0; j < 12; j++) {
                if(i > 0 && i !== 11 && j!== 0 && j!== 11) {
                    continue;
                }
                blocks.push(new BedRock(i*160 + masterX - 150, j*160 + masterY - 150, 300));
            }
        }
        for(var i = 0; i < 24; i++) {
            for(var j = 0; j < 24; j++) {
                if(i > 0 && j!== 0) {
                    continue;
                }
                if(j >= 15 && j <= 24 || i >= 15 && i <= 24) {
                    continue;
                }
                blocks.push(new BedRock(i*50 + masterX + 250, j*50 + masterY + 250));
            }
        }
        for(var i = 0; i < 10; i++) {
            for(var j = 0; j < 10; j++) {
                if(i > 0 && i !== 9 && j!== 0 && j!== 9 || j >= 4 && j <= 5 || i >= 4 && i <= 5) {
                    continue;
                }
                blocks.push(new BedRock(i*50 + 500, j*50 + 500));
            }
        }
        for(var i = 0; i < 18; i++) {
            if(i > 5 && i < 10) {
                continue;
            }
            blocks.push(new BedRock(25*50 - 25, i*50 + 100));
            blocks.push(new BedRock(i*50 + 100, 25*50 - 25));
        }
        for(var i = 0; i < 4; i++) {
            for(var j = 0; j < 4; j++) {
                blocks.push(new BedRock(i*50 + 50*50 - 150, j*50 + 50*50 - 150));
            }
        }
    }
});

var slide = 0;
var move = 0;

var wordSize = 0;
var reflect = 0;
rectMode(CENTER);
textAlign(CENTER, CENTER);
var Achievement = function(config) {
    this.numReq = config.numReq;
    this.name = config.name;
    this.currentNum = config.currentNum || 0;
    this.goal = config.goal || function() { return true;};
    this.reward = config.reward || function() {
        totalGold += 100;
    };
    
    this.description = config.description;
    this.x = 300;
    this.y = config.y;
    this.plusNum = config.plusNum || 1;
    this.finished = false;
    this.xPos = [];
    this.yPos = [];
    this.type = config.type || "block";
    this.collected = false;
    for(var i = 0; i < 4; i++) {
        for(var j = -1; j < 2; j++){
            if(j === 0) {
                continue;
            }
            this.xPos.push(random(-150, 150));
        }
    }
    this.btn = function(x, y, width, height, recieveReward) {
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    var message = "COLLECT";
    if(mouseX < x + width/2 && mouseX > x - width/2 && mouseY < y + height/2 && mouseY > y - height/2) {
        fill(255);
        if(mouseIsPressed && this.finished && !this.collected) {
            this.reward();
            this.collected = true;
            
        }
    } else if(this.finished && !this.collected) {
        fill(0, 200 + sin(frameCount)*55, 0);
    } else {
        fill(100);
    }
    if(this.collected) {
        message = "COLLECTED";
        fill(50, 255, 50);
    } else {
        message = "COLLECT";
    }
    
    
    
    rect(x, y, width, height, 5);
    textSize(10);
    fill(0);
    text(message, x, y);

    
    
};

};
Achievement.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    rectMode(CENTER);
    fill(150, 75, 0);
    noStroke();
    rect(0, 0, 525, 100);
    
    for(var i = 0; i < 4; i++) {
        stroke(100, 50, 0);
        line(-525/2, i*25 - 50, 525/2, i*25 - 50);
        for(var j = -1; j < 2; j ++) {
            line(this.xPos[i], i*25 - 50, this.xPos[i], (i+1)*25 - 50);
        }
    }
    
    strokeWeight(3);
    
    noStroke();
    fill(200, 0, 0);
    rect(0, 30, 525, 10, 5);
    rectMode(CORNER);
    if(this.currentNum < this.numReq) {
        fill(0, 200, 200);
    } else {
        fill(0, 200, 0);
    }
    
    rect(-525/2, 25, 525*this.currentNum/this.numReq, 10, 5);
    for(var i = 0; i < 351/2; i++) {
        for(var j = 0; j < 106/2; j++) {
            if(i >= 3 && j >= 3 && i < 344/2 && j <= 99/2) {
                continue;
            }
            stroke(cos(frameCount - i + j)*80 + 175);
            //point(i*2 - 174, j*2 - 52.5);
        }
    }
    textSize(20);
    fill(200);
    text(this.name, 0, -25);
    fill(200);
    noStroke();
    ellipse(0, 30, 80, 30);
    fill(0);
    textSize(15);
    text(this.currentNum + "/" + this.numReq, 0, 30);
    this.description();
    
    popMatrix();
    this.btn(this.x + 175, this.y - 25, 60, 15);
};
Achievement.prototype.track = function() {
    

    if(this.currentNum >= this.numReq) {
        this.finished = true;
    }
    if(!this.finished) {
        this.goal();
    }
};
/*
achievements.push(new Achievement({
    name: "Rookie Miner",
    numReq: 1,
    y: 890,
    description: function() {
        fill(200);
        text("Cut 500 Blocks in the Mine", 0, 0);
    },
    goal: function() {
        var a = [];
        for(var i = 0; i < blocks.length; i++) {
            if(blocks[i].health <= 0 && scene === 3) {
                this.currentNum++;
            }
        }
    },
}));
achievements.push(new Achievement({
    name: "Veteran Miner",
    numReq: 1000,
    y: 1000,
    description: function() {
        fill(200);
        text("Cut 1000 Blocks in the Mine", 0, 0);
    },
    goal: function() {
        var a = [];
        
        for(var i = 0; i < blocks.length; i++) {
            if(blocks[i].health <= 0) {
                this.currentNum++;
            }
        }
    },
}));
achievements.push(new Achievement({
    name: "Pro Miner",
    numReq: 1500,
    y: 1105,
    description: function() {
        fill(200);
        text("Cut 1500 Blocks in the Mine", 0, 0);
    },
    goal: function() {
        var a = [];
        
        for(var i = 0; i < blocks.length; i++) {
            if(blocks[i].health <= 0) {
                this.currentNum++;
            }
        }
    },
}));
achievements.push(new Achievement({
    name: "Elite Miner",
    numReq: 2000,
    y: 1210,
    description: function() {
        fill(200);
        text("Cut 2000 Blocks in the Mine", 0, 0);
    },
    goal: function() {
        var a = [];
        
        for(var i = 0; i < blocks.length; i++) {
            if(blocks[i].health <= 0) {
                this.currentNum++;
            }
        }
    },
}));
*/
achievements.push(new Achievement({
    name: "Monster Hunter",
    numReq: 150,
    y: 50,
    type: "Mob",
    description: function() {
        fill(200);
        text("Kill " + this.numReq + " monsters", 0, 0);
    },
    goal: function() {
        for(var i = 0; i < people.length; i++) {
            if(people[i].health <= 0 && people[i].type !== "Player") {
                this.currentNum++;
            }
        } 
    },
    reward: function() {
        totalGold += 150;
    },
}));
achievements.push(new Achievement({
    name: "Mine Sweeper",
    numReq: 50,
    y: 50,
    type: "Mob",
    description: function() {
        fill(200);
        text("Kill " + this.numReq + " monsters", 0, 0);
    },
    goal: function() {
        for(var i = 0; i < people.length; i++) {
            if(people[i].health <= 0 && people[i].type !== "Player") {
                this.currentNum++;
            }
        } 
    },
    reward: function() {
        totalGold += 50;
    },
}));
achievements.push(new Achievement({
    name: "Bane of Mine 76",
    numReq: 600,
    y: 50,
    type: "Mob",
    description: function() {
        fill(200);
        text("Kill " + this.numReq + " monsters", 0, 0);
    },
    goal: function() {
        for(var i = 0; i < people.length; i++) {
            if(people[i].health <= 0 && people[i].type !== "Player") {
                this.currentNum++;
            }
        } 
    },
    reward: function() {
        totalGold += 600;
    },
}));
achievements.push(new Achievement({
    name: "Whack-a-Mole",
    numReq: 20,
    y: 155,
    type: "Mob",
    description: function() {
        fill(200);
        text("Kill" + this.numReq + " Moles", 0, 0);
    },
    goal: function() {
        for(var i = 0;i < people.length; i++) {
            if(people[i].health <= 0 && people.type === "Mole") {
                this.currentNum++;
            }
        }
    },
}));
achievements.push(new Achievement({
    name: "Arachnophobia",
    numReq: 40,
    y: 260,
    type: "Mob",
    description: function() {
        fill(200);
        text("Kill" + this.numReq + " Spiders", 0, 0);
    },
    goal: function() {
        for(var i = 0; i < people.length; i++) {
            if(people[i].health <= 0 && people[i].type === "Spider") {
                this.currentNum++;
            }
        } 
    }
}));
achievements.push(new Achievement({
    name: "Insecticide",
    numReq: 100,
    y: 365,
    type: "Mob",
    description: function() {
        fill(200);
        text("Kill" + this.numReq + " Cave Beetles", 0, 0);
    },
    goal: function() {
        for(var i = 0; i < people.length; i++) {
            if(people[i].health <= 0 && people[i].type === "Bugs") {
                this.currentNum++;
            }
        } 
    }
}));
achievements.push(new Achievement({
    name: "Jackpot",
    numReq: 50,
    y: 470,
    description: function() {
        fill(200);
        text("Cut 50 Gold Blocks", 0, 0);
    },
    goal: function() {
        for(var i = 0; i < blocks.length; i++) {
            if(blocks[i].health <= 0 && blocks[i].type === "Gold") {
                this.currentNum++;
            }
        } 
    }
}));
achievements.push(new Achievement({
    name: "Amethyst Addict",
    numReq: 25,
    y: 575,
    description: function() {
        fill(200);
        text("Cut 25 Amethyst Blocks", 0, 0);
    },
    goal: function() {
        for(var i = 0; i < blocks.length; i++) {
            if(blocks[i].health <= 0 && blocks[i].type === "Amethyst") {
                this.currentNum++;
            }
        } 
    }
}));
achievements.push(new Achievement({
    name: "Sapphire Searcher",
    numReq: 25,
    y: 680,
    description: function() {
        fill(200);
        text("Cut 25 Sapphire Blocks", 0, 0);
    },
    goal: function() {
        for(var i = 0; i < blocks.length; i++) {
            if(blocks[i].health <= 0 && blocks[i].type === "Sapphire") {
                this.currentNum++;
            }
        } 
    }
}));
achievements.push(new Achievement({
    name: "Emerald Enigma",
    numReq: 25,
    y: 785,
    description: function() {
        fill(200);
        text("Cut 25 Stone Blocks", 0, 0);
    },
    goal: function() {
        for(var i = 0; i < blocks.length; i++) {
            if(blocks[i].health <= 0 && blocks[i].type === "Emerald") {
                this.currentNum++;
            }
        } 
    }
}));
achievements.push(new Achievement({
    name: "Ruby Rescuer",
    numReq: 25,
    y: 785,
    description: function() {
        fill(200);
        text("Cut 25 Stone Blocks", 0, 0);
    },
    goal: function() {
        for(var i = 0; i < blocks.length; i++) {
            if(blocks[i].health <= 0 && blocks[i].type === "Ruby") {
                this.currentNum++;
            }
        } 
    }
}));
achievements.push(new Achievement({
    name: "Stone Slammer",
    numReq: 200,
    y: 785,
    description: function() {
        fill(200);
        text("Cut 200 Stone Blocks", 0, 0);
    },
    goal: function() {
        for(var i = 0; i < blocks.length; i++) {
            if(blocks[i].health <= 0 && blocks[i].type === "Stone") {
                this.currentNum++;
            }
        } 
    }
}));
achievements.push(new Achievement({
    name: "Dirt Cheap",
    numReq: 100,
    y: 785,
    description: function() {
        fill(200);
        text("Cut 100 Dirt Blocks", 0, 0);
    },
    goal: function() {
        for(var i = 0; i < blocks.length; i++) {
            if(blocks[i].health <= 0 && blocks[i].type === "Dirt") {
                this.currentNum++;
            }
        } 
    }
}));
achievements.push(new Achievement({
    name: "Sniper",
    numReq: 100,
    y: 785,
    description: function() {
        fill(200);
        text("Fire " + this.numReq + " Rounds Using the Rifle", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Rifle") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "Gun Slinger",
    numReq: 100,
    y: 785,
    description: function() {
        fill(200);
        text("Fire " + this.numReq + " Rounds Using the Pistol", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Pistol") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "BuckShot",
    numReq: 50,
    y: 785,
    description: function() {
        fill(200);
        text("Fire " + this.numReq + " Rounds Using the Rifle", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Shotgun") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "Blaze Of Glory",
    numReq: 200,
    y: 785,
    description: function() {
        fill(200);
        text("Fire " + this.numReq + " Rounds Using the Light Machine Gun", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Light machinegun") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "Shock Wave",
    numReq: 35,
    y: 785,
    description: function() {
        fill(200);
        text("Fire " + this.numReq + " Rounds Using the Plasma Gun", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Plasma Gun") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "Radioactive",
    numReq: 70,
    y: 785,
    description: function() {
        fill(200);
        text("Fire " + this.numReq + " Rounds Using the Gamma Gatling", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Gamma Gatling") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "Inferno",
    numReq: 150,
    y: 785,
    description: function() {
        fill(200);
        text("Fire " + this.numReq + " Rounds Using the Flame Thrower", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Flame Thrower") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "Blue lightning",
    numReq: 125,
    y: 785,
    description: function() {
        fill(200);
        text("Fire " + this.numReq + " Rounds Using the Power Tesla", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Power Tesla") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "Over the Event Horizan",
    numReq: 10,
    y: 785,
    description: function() {
        fill(200);
        text("Fire " + this.numReq + " Rounds Using the Black Hole launcher", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Black Hole Launcher") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "Buried Alive",
    numReq: 2,
    y: 785,
    description: function() {
        fill(200);
        text("Let the Mine Collapse On You " + this.numReq + " Times", 0, 0);
    },
    goal: function() {
        
        if(mineHealth <= 0 && scene === 3) {
            this.currentNum += 0.5;
        }
    }
}));
achievements.push(new Achievement({
    name: "Eco-Friend",
    numReq: 1000,
    y: 785,
    description: function() {
        fill(200);
        text("Fire 1000 Rounds Using the Common Drill", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Common Drill") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "The Dawn of Greatness",
    numReq: 333,
    y: 785,
    description: function() {
        fill(200);
        text("Fire 333 Rounds Using the Intermediate Drill", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Intermediate Drill") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "Fast & Furious",
    numReq: 250,
    y: 785,
    description: function() {
        fill(200);
        text("Fire 250 Rounds Using the Impact Power Drill", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Impact Power Drill") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "Beauty & the Beast",
    numReq: 300,
    y: 785,
    description: function() {
        fill(200);
        text("Fire 300 Rounds Using the Tri-Drill", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Tri-Drill") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "Laser Tag",
    numReq: 1000,
    y: 785,
    description: function() {
        fill(200);
        text("Fire 1000 Rounds Using the Laser Drill", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Laser Drill") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "Beneath the Surface",
    numReq: 300,
    y: 785,
    description: function() {
        fill(200);
        text("Fire 300 Rounds Using the Long Nose Drill", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Long Nose Drill") {
                this.currentNum++;
            }
        }
    }
}));
achievements.push(new Achievement({
    name: "Professional's Choice",
    numReq: 500,
    y: 785,
    description: function() {
        fill(200);
        text("Fire 500 Rounds Using the Pro-Drill", 0, 0);
    },
    goal: function() {
        if(PlayerItems.length > 0) {    
            if(PlayerItems[0].checkForMine() && PlayerItems[0].name === "Pro-Drill") {
                this.currentNum++;
            }
        }
    }
}));


for(var i = 0; i < achievements.length; i++) {
    achievements[i].y = 50 + 105*i;
}
/*achievements.push(new Achievement({
    name: "King Midas",
    numReq: 1000,
    y: 105,
    description: function() {
        fill(200);
        text("Deposit 1000 gold coins", 0, 0);
        this.plusNum = gold;
    },
    allgoldcollected: 30,
    target: function() {
          return deposit.mouseIsInside() && clicked === true;
    },
}));*/

var spiderSptX = 0;
var spiderSptY = 0;
var spiderCheck = true;
var introScreen = function() {
    if (wordSize > 350) {
        scene = 2;
    }
    var m = createFont("fantasy");
    background(0);
    rectMode(CORNER);
    textFont(m);
    var cwordSize = constrain(wordSize, 0, 110);
    textAlign(CENTER,CENTER);
    textSize(cwordSize*cwordSize/120);
    fill(102, 102, 102);
    text("     E A\n C O N", 300, 300);
    textSize(100/3);
    fill(255, 0, 0);
    
    text("Presents", 300 + 100/3, 300 + 125);
    fill(0, 1000 - wordSize*5);
    rect(230, 400, 200, 50);
    
    for(var i = 0; i < 10; i++) {
        noFill();
        strokeWeight(3);
        stroke(150-i*10);
        arc(200+i, 167+i/3, 90 + i, 20, -180 - i*2.5, -20+i*5);
        var creflect = constrain(reflect, 0, 180 + i*5);
        stroke(255, cos(reflect*2 + 180 + i*5)*127.5 + 127.5);
        strokeWeight(2 + cos(creflect*2 + 180 + i*5)*2);
        arc(200+i, 167 + i/3, 90 + i, 20, -180 + creflect - i*2.5, -179 + creflect - i*2.5);
    }
    strokeWeight(5);
    for(var i = 0; i < 10; i++) {
        stroke(100 - i*5, 50 - i*2.5, 0);
        line(200 + i, 150, 200 + i, 300 + (10 - i));
    }
    for(var i = 0; i < 10; i++) {
        stroke(150 - i*10);
        line(199 + i*12/10, 180, 195 + i*2, 155);
    }

    
    noStroke();
    rectMode(CENTER);
    fill(0, 0, 0, wordSize*2 - 500);
    rect(width/2, height/2, width, height);

    wordSize += 2;
    reflect += 2;

};
var menuScene = function() {

    mouseClicked = function() {
        playButton.handleMouseClicked();
    };
    var t = createFont("impact Bold");
    var f = createFont("fantasy Bold");

    background(50);
    
    for(var i = 0; i < 200; i++) {
        stroke(50 + i, 0, 0);
        line(0, i, 600, i);
    }
    for(var i = 0; i < 50; i++) {
        for(var j = 0; j < 50; j++) {
            noStroke();
            noStroke();
            fill(randomGrain[j]);
            rect(i*12, 400 + j*2 + j*12, 12 + j*2, 12);
        }
    }
    rectMode(CENTER);
    
    translate(300, 350);
    for(var i = 0; i < 200; i++) {
        pushMatrix();
        rotate(2);
        fill(75 - i*3/8);
        rect(0, -50, 400 - i*3/2, 400 - i*3/2);
        popMatrix();
        
    }
    stroke(255);
    line(0, -150, x, y);

    for(var i = 0; i < 100; i++) {
        pushMatrix();
        noFill();
        stroke(255 - random(50), 255 - i*2.5, 0 , 255 - i*2.5);
        ellipse(x, y, sq(i/8), sq(i/8));
        popMatrix();
    }
    pushMatrix();
    translate(x, y);
    rotate(swing);
    fill(80, 25, 20);
    rect(-10, 0, 5, 20);
    rect(10, 0, 5, 20);
    rect(0, -10, 20, 5);
    rect(0, 10, 20, 5);
    stroke(200);
    line(-8, 0, 8, 0);
    line(0, -8, 0, 8);
    fill(40, 12, 10);
    noStroke();
    triangle(-15, 0, -8, -15, -8, 15);
    popMatrix();

    x = cos(swing)*50;
    y = abs(sin(swing)*50) - 150;
    swing  = sin(frameCount * 10)*20 + 90;
    for(var i = 0; i < 50; i++) {

        noStroke();
        fill(randomColor[i]*2 + 100);
        rect(-300 + randomX[i], 0 + randomY[i], 50 + randSizex[i],  50 + randSizey[i], 50);
        fill(randomColor[i]*2 + 100);
        rect(220 + randomX[i], 0 + randomY[i], 50 + randSizex[i],  50 + randSizey[i], 50);
        ellipse(0 + randomY[i], -200 - randomX[i]/2, 100, 80);
        
    }

    
    rotate(2);
    strokeWeight(1);
    stroke(0);
    fill(50);
    rect(-165, 10, 30, 300);
    rect(0, 150, 360, 20);
    fill(100);
    rect(0, -150, 400, 20);
    rect(-190, 10, 20, 300);
    rect(0, 170, 400, 20);
    rect(190, 10, 20, 300);
    
    for(var i = 0; i < 17; i++) {
        if(i === 8 || i === 4 || i === 14 || i === 13) {
            continue;
        }
        strokeWeight(0);
        stroke(0);
        fill(100 + randomColor[i]);
        rect(-140 + i*20, 0, abs(20 + randSizey[i]/100), 205 + randSizex[i]);
        
        
    }
    
    noStroke();
    for(var i = 0; i < 2; i++) {
        noStroke();
        fill(50);
        rect(-165 + 350*i, 10, 30, 300);
        fill(128, 73, 41);
        triangle(-180 + 380*i, -100, -155 + 325*i, -110, -155 + 325*i, -90);
        rect(-75 + 175*i, -100, 165 - 20*i, 15);
        triangle(-180 + 380*i, 100, -155 + 325*i, 90, -155 + 325*i, 110);
        rect(-75 + 175*i, 100, 165 - 20*i, 15);
    noFill();
    strokeWeight(5);
    stroke(128, 73, 41);
    arc(-20 + 80*i, 0, 30, 10, 0, 180);
        
    }
    pushMatrix();
    for(var i = 0; i < 10; i++) {
        translate(i*8 + 280, 355);
        rotate(0);
        stroke(150);
        strokeWeight(3);
        ellipse(0, 0, 10, 10);
        resetMatrix();
    }
    popMatrix();
   
    for(var i = 0; i < 16; i++) {
        if(i === 8) {
            continue;
        }
        for(var j = 0; j < 2; j++) {
            noStroke();
            fill(200, 200, 200);
            ellipse(-140 + i*20, -100 + j*200, 5, 5);
            
        }
    }
    stroke(0);
    fill(50);
    arc(0, -150, 400, 250, -180, 0);
    fill(100);
    textAlign(CENTER,CENTER);
    textFont(f);
    textSize(60);
    text("Mine 76", 0, -200);
    
    textFont(t);
    fill(255, 0, 0);
    textSize(20);
    rotate(-2);
    text("DO NOT \n ENTER", -100, -25);
    resetMatrix();
    playButton.draw();
    fill(0,0,0,255 - fade);
    rect(300, 300, 600, 600);
    fade +=5;
};
var mineScreen = function() {
    
    
    var cmineHealth = constrain(mineHealth, 0, mineMaxHealth);
    var percent = cmineHealth/mineMaxHealth;
    pushMatrix();
    var m = millis();
    translate(300 - (300*mScale), 300 - (300*mScale));
    scale(mScale);
    translate(mineTrembleX, mineTrembleY);
    background(43, 16, 0);
    noStroke();
    if(percent <= 0.15) {
        mineTrembleX = random(-5,5);
        mineTrembleY = random(-5,5);
    }
    if(percent <= 0.1) {
        for(var i = 0; i < 5; i++) {
            rockX.push(random(width));
            rockY.push(random(0, -50));
            rockSize.push((random(1, 5)*(0.1 - percent)*200));
            rockSpeed.push(random(1, 3));
        }
    }
    
    
    for(var i = 0; i < effects.length; i++) {
        effects[i].update();
        if(effects[i].active === false) {
            effects.splice(i, 1);
        }
    }
    for(var i = 0; i < blocks.length; i++) {
        blocks[i].update();
        blocks[i].runCode();
        if(blocks[i].broken === true) {
            blocks.splice(i, 1);
            blocks[i].x -= mxspd;
            blocks[i].y -= myspd;
            
        }
    }
    for(var i = 0; i < centers.length; i++) {
        centers[i].update();
        if(centers[i].alive === false && i < centers.length - 1) {
            centers.splice(i, 1);
            centers[i].x -= mxspd;
            centers[i].y -= myspd;
        }
    }
    for(var i = 0; i < lava.length; i++) {
        lava[i].update();

        if(lava[i].alive === false && i < lava.length - 1) {
            lava.splice(i, 1);
            lava[i].x -= mxspd;
            lava[i].y -= myspd;
        }
    }
    for(var i = 0; i < boosts.length; i++) {
        boosts[i].update();
    }
    leaveMine.update();
    //EnterArena.update();
    
    for(var i = 0; i < currencys.length; i++) {
        currencys[i].update();
        
        if(this.currencys[i].onGround === false) {
            currencys.splice(i, 1);
        }
    }
    for(var i = 0; i < people.length; i++) {
        people[i].update();
        
        if(people[i].health <= 0 && i !== 0) {
            people.splice(i, 1);
        }
    }
    for(var i = 0; i < mineShots.length; i++) {
        mineShots[i].update();
        if(mineShots[i].active === false) {
            mineShots.splice(i, 1);
        }
    }
    popMatrix();
    image(imgs[14], 300, 300);
var goldTracker = new currencyCounter({
    x: 45,
    y: 30,
    totalAmount: totalGold,
    potentialAmount: gold,
    color: color(250, 175, 0),
    currency: "Gold"
});
var redGemTracker = new currencyCounter({
    x: 170,
    y: 30,
    totalAmount: totalRedGems,
    potentialAmount: redGems,
    color: color(200, 0, 0),
    currency: "Ruby"
});
var greenGemTracker = new currencyCounter({
    x: 295,
    y: 30,
    totalAmount: totalGreenGems,
    potentialAmount: greenGems,
    color: color(0, 200, 0), 
    currency: "Emerald"
});
var purpleGemTracker = new currencyCounter({
    x: 420,
    y: 30,
    totalAmount: totalPurpleGems,
    potentialAmount: purpleGems,
    color: color(100, 0, 100),
    currency: "Amethyst"
});
var blueGemTracker = new currencyCounter({
    x: 540,
    y: 30,
    totalAmount: totalBlueGems,
    potentialAmount: blueGems,
    color: color(0, 200, 200),
    currency: "Sapphire"
});


    mouseReleased = function() {
        if(mouseIsPressed && mouseButton === RIGHT && PlayerItems.length > 1) {
            PlayerItems.move(0, 1);
        }
    };


    for(var i = 0; i < PlayerItems.length && i < 4; i++) {
        if(i === 0) {
            pushMatrix();
            translate(300 - (300*mScale), 300 - (300*mScale));
            scale(mScale);
            PlayerItems[i].update();
            popMatrix();
            
        } else {
            fill(255, 50);
            strokeWeight(5);
            stroke(0, 200, 200);
            PlayerItems[i].profile(500, i*95 + 150,-50, 1);
        }
    }
    for(var i = 0; i < rockX.length; i++) {
        fill(0);
        noStroke();
        ellipse(rockX[i], rockY[i], rockSize[i], rockSize[i]);
        rockY[i] += rockSpeed[i]*5;
        if(rockY[i] > height+50) {
            rockY.splice(i,1);
            rockX.splice(i,1);
            rockSpeed.splice(i,1);
            rockSize.splice(i,1);
        }
    }
    if(mineHealth <= 0) {
        people[0].health = 0;
    }
    fill(50);
    stroke(75);
    strokeWeight(3);
    rectMode(CENTER);
    rect(300, 75, 507, 25, 50);
    fill(255, 200, 0);
    noStroke();
    rectMode(CORNER);
    textAlign(CENTER, CENTER);
    rect(300 - 250, 75 - 9, (percent)*500, 18, 50);
    fill((1 - percent)*255, (percent)*255, 0);
    textSize(sin(m/2)*(1 - percent)*5 + 20);
    text(round((percent)*100) + "%", 75, 75);
    textSize(20);
    noStroke();
    rectMode(CENTER);
    fill(0);
    rect(300, 30, 600, 60);
    
    // Power Panel
    pushMatrix();
    translate(25, 330);
    rotate(180);
    fill(100);
    rect(0, 0, 10, 505, 50);
    rectMode(CORNER);
    fill(50);
    rect(-3, -250, 6, 500, 50);
    fill(0, 255, 255);
    rect(-3, -250, 6, (batteryPower/MaxBatteryPower)*500, 50);
    popMatrix();
    
    blueGemTracker.track();
    goldTracker.track();
    redGemTracker.track();
    greenGemTracker.track();
    purpleGemTracker.track();
    time++;
    mineHealth -= (rows*columns)/100;
    resetMatrix();
    people[0].healthBar();
    masterX -= mxspd;
    masterY -= myspd;
    popMatrix();
   
};
var playMenuScreen = function() {
    background(0);
    mouseClicked = function() {
        Bank.handleMouseClicked();
        shop.handleMouseClicked();
        mine76.handleMouseClicked();
        inventory.handleMouseClicked();
        quests.handleMouseClicked();
    };
    
    var goldTracker = new currencyCounter({
    x: 45,
    y: 30,
    totalAmount: totalGold,
    potentialAmount: gold,
    color: color(250, 175, 0),
    currency: "Gold"
});
    var redGemTracker = new currencyCounter({
        x: 170,
        y: 30,
        totalAmount: totalRedGems,
        potentialAmount: redGems,
        color: color(200, 0, 0),
        currency: "Ruby"
});
    var greenGemTracker = new currencyCounter({
        x: 295,
        y: 30,
        totalAmount: totalGreenGems,
        potentialAmount: greenGems,
        color: color(0, 200, 0), 
        currency: "Emerald"
});
    var purpleGemTracker = new currencyCounter({
        x: 420,
        y: 30,
        totalAmount: totalPurpleGems,
        potentialAmount: purpleGems,
        color: color(100, 0, 100),
        currency: "Amethyst"
});
    var blueGemTracker = new currencyCounter({
        x: 540,
        y: 30,
        totalAmount: totalBlueGems,
        potentialAmount: blueGems,
        color: color(0, 200, 200),
        currency: "Sapphire"
});

    noStroke();
    fill(0);
    rect(300, 30, 600, 60);
    blueGemTracker.track();
    goldTracker.track();
    redGemTracker.track();
    greenGemTracker.track();
    purpleGemTracker.track();
    textAlign(CENTER, CENTER);
    mine76.draw();
    Bank.draw();
    shop.draw();
    inventory.draw();
    quests.draw();
    pushMatrix();
    translate(150, -200);
    scale(0.5);
    people[0].healthBar();
    popMatrix();
    // Power Panel
    pushMatrix();
    noStroke();
    translate(575, 330);
    rotate(180);
    fill(100);
    rect(0, 0, 10, 305, 50);
    rectMode(CORNER);
    fill(50);
    rect(-3, -150, 6, 300, 50);
    fill(0, 255, 255);
    rect(-3, -150, 6, (batteryPower/MaxBatteryPower)*300, 50);
    popMatrix();

};
var bankScreen = function() {
    translate(width/2, height/2);
    rotate(-45);
    background(200, 0, 0);
    for(var i = -9; i < 10; i++) {
        for(var j = -9; j < 10; j++) {
            noStroke();
            if(j%2 === 0 && i%2 === 0 || j%2 && i%2) {
                fill(150, 0, 0);
            } else {
                fill(175, 0, 0);
            }
            
            rect(i*50, j*50, 48, 48, 5);
        }
    }
    rotate(45);
    image(imgs[14], 0, 0);
    resetMatrix();

var goldTracker = new currencyCounter({
    x: 45,
    y: 30,
    totalAmount: totalGold,
    potentialAmount: gold,
    color: color(250, 175, 0),
    currency: "Gold"
});
var redGemTracker = new currencyCounter({
    x: 170,
    y: 30,
    totalAmount: totalRedGems,
    potentialAmount: redGems,
    color: color(200, 0, 0),
    currency: "Ruby"
});
var greenGemTracker = new currencyCounter({
    x: 295,
    y: 30,
    totalAmount: totalGreenGems,
    potentialAmount: greenGems,
    color: color(0, 200, 0), 
    currency: "Emerald"
});
var purpleGemTracker = new currencyCounter({
    x: 420,
    y: 30,
    totalAmount: totalPurpleGems,
    potentialAmount: purpleGems,
    color: color(100, 0, 100),
    currency: "Amethyst"
});
var blueGemTracker = new currencyCounter({
    x: 540,
    y: 30,
    totalAmount: totalBlueGems,
    potentialAmount: blueGems,
    color: color(0, 200, 200),
    currency: "Sapphire"
});
    
    noStroke();
    fill(0);
    rect(300, 30, 600, 60);
    
    blueGemTracker.track();
    goldTracker.track();
    redGemTracker.track();
    greenGemTracker.track();
    purpleGemTracker.track();
    
    for(var i = 0; i < coins.length; i++) {
        coins[i].update();
        if(coins[i].life <= 0) {
            coins.splice(i, 1);
        }
    }
    
    mouseClicked = function() {
        BackfromBank.handleMouseClicked();
        deposit.handleMouseClicked();
        invest.handleMouseClicked();
        exchange.handleMouseClicked();
    };
    banker.update();
    noStroke();
    BackfromBank.draw();
    noStroke();
    fill(100, 50, 0);
    rect(150, 575, 300, 100);
    invest.draw();
    deposit.draw();
    exchange.draw();


};
var investScreen = function() {
    translate(width/2, height/2);
    rotate(-45);
    background(200, 0, 0);
    for(var i = -9; i < 10; i++) {
        for(var j = -9; j < 10; j++) {
            noStroke();
            if(j%2 === 0 && i%2 === 0 || j%2 && i%2) {
                fill(150, 0, 0);
            } else {
                fill(175, 0, 0);
            }
            
            rect(i*50, j*50, 48, 48, 5);
        }
    }
    rotate(45);
    image(imgs[14], 0, 0);
    resetMatrix();
    var goldTracker = new currencyCounter({
            x: 45,
            y: 30,
            totalAmount: totalGold,
            potentialAmount: gold,
            color: color(250, 175, 0),
            currency: "Gold"
        });
    var redGemTracker = new currencyCounter({
            x: 170,
            y: 30,
            totalAmount: totalRedGems,
            potentialAmount: redGems,
            color: color(200, 0, 0),
            currency: "Ruby"
});
    var greenGemTracker = new currencyCounter({
            x: 295,
            y: 30,
            totalAmount: totalGreenGems,
            potentialAmount: greenGems,
            color: color(0, 200, 0), 
            currency: "Emerald"
});
    var purpleGemTracker = new currencyCounter({
            x: 420,
            y: 30,
            totalAmount: totalPurpleGems,
            potentialAmount: purpleGems,
            color: color(100, 0, 100),
            currency: "Amethyst"
});
    var blueGemTracker = new currencyCounter({
            x: 540,
            y: 30,
            totalAmount: totalBlueGems,
            potentialAmount: blueGems,
            color: color(0, 200, 200),
            currency: "Sapphire"
});
    
    noStroke();
    fill(0);
    rect(300, 30, 600, 60);
    
    blueGemTracker.track();
    goldTracker.track();
    redGemTracker.track();
    greenGemTracker.track();
    purpleGemTracker.track();
        
    mouseClicked = function() {
        BackfromStockMarket.handleMouseClicked();
        upgradeMine.handleMouseClicked();
        upgradePower.handleMouseClicked();
    };
    banker.update();
    
    noStroke();
    fill(100, 50, 0);
    rect(150, 575, 300, 100);
    upgradePower.draw();
    upgradeMine.draw();
    BackfromStockMarket.draw();
};
var Exchange = function() {
    translate(width/2, height/2);
    rotate(-45);
    background(200, 0, 0);
    for(var i = -9; i < 10; i++) {
        for(var j = -9; j < 10; j++) {
            noStroke();
            if(j%2 === 0 && i%2 === 0 || j%2 && i%2) {
                fill(150, 0, 0);
            } else {
                fill(175, 0, 0);
            }
            
            rect(i*50, j*50, 48, 48, 5);
        }
    }
    rotate(45);
    image(imgs[14], 0, 0);
    resetMatrix();
        
        var goldTracker = new currencyCounter({
                x: 45,
                y: 30,
                totalAmount: totalGold,
                potentialAmount: gold,
                color: color(250, 175, 0),
                currency: "Gold"
            });
        var redGemTracker = new currencyCounter({
            x: 170,
            y: 30,
            totalAmount: totalRedGems,
            potentialAmount: redGems,
            color: color(200, 0, 0),
            currency: "Ruby"
        });
        var greenGemTracker = new currencyCounter({
            x: 295,
            y: 30,
            totalAmount: totalGreenGems,
            potentialAmount: greenGems,
            color: color(0, 200, 0), 
            currency: "Emerald"
        });
        var purpleGemTracker = new currencyCounter({
            x: 420,
            y: 30,
            totalAmount: totalPurpleGems,
            potentialAmount: purpleGems,
            color: color(100, 0, 100),
            currency: "Amethyst"
        });
        var blueGemTracker = new currencyCounter({
            x: 540,
            y: 30,
            totalAmount: totalBlueGems,
            potentialAmount: blueGems,
            color: color(0, 200, 200),
            currency: "Sapphire"
        });
        
        banker.update();
        noStroke();
        fill(100, 50, 0);
        rect(150, 575, 300, 100);
        
        noStroke();
        fill(0);
        rect(300, 30, 600, 60);
        
        blueGemTracker.track();
        goldTracker.track();
        redGemTracker.track();
        greenGemTracker.track();
        purpleGemTracker.track();
        
        BuyRedGems.draw();
        BuyGreenGems.draw();
        BuyPurpleGems.draw();
        BuyBlueGems.draw();
        
        mouseClicked = function() {
            BackfromExchange.handleMouseClicked();
            BuyRedGems.handleMouseClicked();
            BuyGreenGems.handleMouseClicked();
            BuyPurpleGems.handleMouseClicked();
            BuyBlueGems.handleMouseClicked();
        };

        BackfromExchange.draw();

};
var shopScreen = function() {
    translate(width/2, height/2);
    rotate(-45);
    background(40, 20, 0);
    for(var i = -9; i < 10; i++) {
        for(var j = -9; j < 10; j++) {
            noStroke();
            if(j%2 === 0 && i%2 === 0 || j%2 && i%2) {
                fill(80, 40, 0);
            } else {
                fill(100, 50, 0);
            }
            
            rect(i*50, j*50, 48, 48, 5);
        }
    }
    rotate(45);
    image(imgs[14], 0, 0);
    resetMatrix();
    var goldTracker = new currencyCounter({
        x: 45,
        y: 30,
        totalAmount: totalGold,
        potentialAmount: gold,
        color: color(250, 175, 0),
        currency: "Gold"
    });
    var redGemTracker = new currencyCounter({
        x: 170,
        y: 30,
        totalAmount: totalRedGems,
        potentialAmount: redGems,
        color: color(200, 0, 0),
        currency: "Ruby"
    });
    var greenGemTracker = new currencyCounter({
        x: 295,
        y: 30,
        totalAmount: totalGreenGems,
        potentialAmount: greenGems,
        color: color(0, 200, 0), 
        currency: "Emerald"
    });
    var purpleGemTracker = new currencyCounter({
        x: 420,
        y: 30,
        totalAmount: totalPurpleGems,
        potentialAmount: purpleGems,
        color: color(100, 0, 100),
        currency: "Amethyst"
    });
    var blueGemTracker = new currencyCounter({
        x: 540,
        y: 30,
        totalAmount: totalBlueGems,
        potentialAmount: blueGems,
        color: color(0, 200, 200),
        currency: "Sapphire"
    });
        if(mouseIsPressed && mouseX !== pmouseX) {    
            move = dist(pmouseX, pmouseY, mouseX, mouseY)*((mouseX - pmouseX)/abs((mouseX - pmouseX)));
        } else {
            move = move*3/4;
        }
            
    for(var i = 0; i < items[shopPage].length; i++) {
        costBoxs[shopPage][i].update();
        costBoxs[shopPage][i].x = costBoxs[shopPage][i].x + move;
    }
    for(var i = 0; i < BuyButtons[shopPage].length; i++) {
        BuyButtons[shopPage][i].draw();
        BuyButtons[shopPage][i].x =  BuyButtons[shopPage][i].x + move;
    }
    mouseClicked = function() {
        BackfromShop.handleMouseClicked();
        ToolTab.handleMouseClicked();
        WeaponsTab.handleMouseClicked();
        GadgetTab.handleMouseClicked();
        for(var i = 0; i < BuyButtons[shopPage].length; i++) {
            BuyButtons[shopPage][i].handleMouseClicked();
        }
    };
    if(shopPage === 0) {
        ToolTab.height = 60;
        ToolTab.width = 120;
        ToolTab.y = 170;
    } else {
        ToolTab.height = 50;
        ToolTab.width = 100;
        ToolTab.y = 175;
    }
    if(shopPage === 1) {
        WeaponsTab.height = 60;
        WeaponsTab.width = 120;
        WeaponsTab.y = 170;
    } else {
        WeaponsTab.height = 50;
        WeaponsTab.width = 100;
        WeaponsTab.y = 175;
    }
    if(shopPage === 2) {
        GadgetTab.height = 60;
        GadgetTab.width = 120;
        GadgetTab.y = 170;
    } else {
        GadgetTab.height = 50;
        GadgetTab.width = 100;
        GadgetTab.y = 175;
    }
    
    rectMode(CENTER);
    noStroke();
    fill(0);
    rect(300, 30, 600, 60);
    blueGemTracker.track();
    goldTracker.track();
    redGemTracker.track();
    greenGemTracker.track();
    purpleGemTracker.track();
    ShopKeeper.update();
    noStroke();
    fill(100, 50, 0);
    rect(150, 575, 600, 100);
    BackfromShop.draw();
    ToolTab.draw();
    WeaponsTab.draw();
    GadgetTab.draw();
};
var InventoryScreen = function() {
    background(100);
    for(var i = 0; i < 50; i++) {
        noStroke();
        fill(0, i*2, i*2);
        rect(300, 300, 700 - i*14, 700 - i*14, 100);
    }
    mouseClicked = function() {
        BackfromInventory.handleMouseClicked();
        storageTools.handleMouseClicked();
        storageWeapons.handleMouseClicked();
        storageGadgets.handleMouseClicked();
        storageRelics.handleMouseClicked();
    };
    BackfromInventory.draw();
    storageTools.draw();
    storageWeapons.draw();
    storageGadgets.draw();
    storageRelics.draw();
};
var Storage = function() {
    for(var i = 0; i < 150/2; i++) {
        noStroke();
        if(itemClass === 0) {
            fill(i*2, i*2, 0);
        } else if (itemClass === 1) {
            fill(i*2, 0, 0);
        } else if (itemClass === 2) {
            fill(0, i*2, 0);
        } else {
            fill(i*2, 0, i*2);
        }
        //fill(i, 0, 0);
        rect(300, 300, 750 - i*10, 750 - i*10, 100);
    }
    mouseClicked = function() {
        if(itemNum > 0) {
            storageBack.handleMouseClicked();
        }
        if(itemNum < playerInventory[itemClass].length - 1) {
            storageNext.handleMouseClicked();
        }
        BackToInventory.handleMouseClicked();
    };
    if(itemNum > 0) {
        storageBack.draw();
    }
    if(itemNum < playerInventory[itemClass].length - 1) {
        storageNext.draw();
    }
    BackToInventory.draw();

    if(playerInventory[itemClass].length > 0) {
        playerInventory[itemClass][itemNum].profile(300, 150, 0, 2);
        fill(255, 0, 0);
        textSize(40);
        text(playerInventory[itemClass][itemNum].name, 300, 50);
        textSize(20);
        if(playerInventory[itemClass][itemNum].type === "Weapon" || playerInventory[itemClass][itemNum].type === "Mining") {
        text("DPS - " + playerInventory[itemClass][itemNum].DPS, 150, 250);
        fill(0, 255, 255);
        text("Energy Use - " + playerInventory[itemClass][itemNum].energyReq, 300, 250);
        fill(0, 200, 0);
        text("Range - " + playerInventory[itemClass][itemNum].range, 450, 250);
        var rarity = playerInventory[itemClass][itemNum].rarity;
        rarity.split();
        for(var i = 0; i < rarity.length; i++) {
            textSize(30);
            if(playerInventory[itemClass][itemNum].rarity === "Exotic") {
                fill(200 + sin(frameCount*3 - i*20)*50, 0, 200 + sin(frameCount*3 - i*20)*50);
            } else if(playerInventory[itemClass][itemNum].rarity === "Experimental") {
                fill(200 + sin(frameCount*3 - i*20)*50, cos(frameCount*3 - i*20)*50 + 200, 0);//200 + cos(frameCount*3 - i*20)*50);
            } else {
                fill(200 + sin(frameCount*3 - i*20)*50);
            }
            pushMatrix();
            translate(300, 80);
            scale(1, 1/2);
            text(rarity[i], i*20 - 15*rarity.length/2, 0);
            popMatrix();
            fill(0, 0, 200);
            textSize(20);
            text("Danger Lv: \n" + playerInventory[itemClass][itemNum].dangerLv, 300, 450);
        }
        }
        textSize(15);
        playerInventory[itemClass][itemNum].description(300, 320);
        
    } else {
        fill(0);
        text("It seems you don't have any items in this category", 300, 300);
    }
    
};
var EquipScreen = function() {
    translate(width/2, height/2);
    rotate(-45);
    background(0, 0, 0);
    for(var i = -9; i < 10; i++) {
        for(var j = -9; j < 10; j++) {
            noStroke();
            if(j%2 === 0 && i%2 === 0 || j%2 && i%2) {
                fill(50);
            } else {
                fill(75);
            }
            
            rect(i*50, j*50, 48, 48, 5);
        }
    }
    rotate(45);
    image(imgs[14], 0, 0);
    resetMatrix();
    
    textAlign(CENTER, CENTER);
    textSize(30);
    if(page === 0) {
        fill(200, 200, 0);
        text("Choose A Tool", 300, 150);
    } else if (page === 1) {
        fill(255, 0, 0);
        text("Choose A Weapon", 300, 150);
    } else {
        fill(0, 200, 0);
        text("Choose A Gadget", 300, 150);
    }
    if(mouseIsPressed && mouseX !== pmouseX) {    
            move = dist(pmouseX, pmouseY, mouseX, mouseY)*((mouseX - pmouseX)/abs((mouseX - pmouseX)));
    } else {
            move = move*3/4;
        }
    for(var j = 0; j < rentBoxs[page].length; j++) {
        rentBoxs[page][j].update();
        rentBoxs[page][j].x = j*150 + 75 + slide;
    }
    for(var i = 0; i < RentButtons[page].length; i++) {
        RentButtons[page][i].draw();
        RentButtons[page][i].x = rentBoxs[page][i].x + move;
        RentButtons[page][i].label = "Use";
        delete RentButtons[page][i].costScreen;
    }

    mouseClicked = function() {
        BackfromMine.handleMouseClicked();
        if(page !== 0) {
            back.handleMouseClicked();
        }
        if(page !== 3 && PlayerItems.length >  page) {
            next.handleMouseClicked();
        }
        for(var i = 0; i < RentButtons[page].length; i++) {
            RentButtons[page][i].handleMouseClicked();
        }
        enterMine.handleMouseClicked();
    };
    if(page !== 0) {
        back.draw();
    }
    if(page  !== 3 && PlayerItems.length > page) {
        next.draw();
    }
    
    BackfromMine.draw();
    enterMine.draw();
    enterMine.label = "ENTER\nLv: " + mineLv;
    var goldTracker = new currencyCounter({
        x: 45,
        y: 30,
        totalAmount: totalGold,
        potentialAmount: gold,
        color: color(250, 175, 0),
        currency: "Gold"
    });
    var redGemTracker = new currencyCounter({
        x: 170,
        y: 30,
        totalAmount: totalRedGems,
        potentialAmount: redGems,
        color: color(200, 0, 0),
        currency: "Ruby"
    });
    var greenGemTracker = new currencyCounter({
        x: 295,
        y: 30,
        totalAmount: totalGreenGems,
        potentialAmount: greenGems,
        color: color(0, 200, 0), 
        currency: "Emerald"
    });
    var purpleGemTracker = new currencyCounter({
        x: 420,
        y: 30,
        totalAmount: totalPurpleGems,
        potentialAmount: purpleGems,
        color: color(100, 0, 100),
        currency: "Amethyst"
    });
    var blueGemTracker = new currencyCounter({
        x: 540,
        y: 30,
        totalAmount: totalBlueGems,
        potentialAmount: blueGems,
        color: color(0, 200, 200),
        currency: "Sapphire"
    });
    
    rectMode(CENTER);
    noStroke();
    fill(0);
    rect(300, 30, 600, 60);
    blueGemTracker.track();
    goldTracker.track();
    redGemTracker.track();
    greenGemTracker.track();
    purpleGemTracker.track();
    

    slide += move;
    masterX -= mxspd;
    masterY -= myspd;
    
};
var deathScreen = function() {
    background(0, deathFade);
    textAlign(CENTER);
    textSize(20);
    page = 0;
        blocks.length = 0;
        currencys.length = 0;
        people.length = 1;
        centers.length = 0;
        lava.length = 0;
        rockX.length = 0;
        rockY.length = 0;
        rockSize.length = 0;
        rockSpeed.length = 0;
        effects.length = 0;
        PlayerItems.length = 0;
        boosts.length = 0;
        for(var i = 0; i < rentBoxs.length; i++) {
            for(var j = 0; j < rentBoxs[i].length; j++) {
                rentBoxs[i][j].owned = false;
                RentButtons[i][j].owned = false;
            }
        }
        for(var i = 0; i < items[2].length; i++) {
            items[2][i].usesLeft = items[2][i].numberOfUses;
            altGadget[i].usesLeft = altGadget[i].numberOfUses;
        }
    mouseClicked = function() {
        continuegame.handleMouseClicked();
    };
    continuegame.draw();
    fill(255);
    text("After not returning for 2 days, the villagers go in to find you. \n Lucky for you it wasn't to late.", 300, 200);
    deathFade++;
};
var restartScreen = function() {
    background(0);
    mouseClicked = function() {
        restartGame.handleMouseClicked();
    };
    for(var i = 0; i < 255; i++) {
        fill(i);
        noStroke();
        ellipse(300, 300, 850 - i*3, 850 - i*3);
    }
    fill(255, 0, 0);
    noStroke();
    rectMode(CENTER);
    
    pushMatrix();
    translate(400, 350);
    fill(75);
    for(var i = 0; i < 300; i++) {
        stroke(50);
        line(0, -i/2, 20, -10 - i/2);
        stroke(75);
        line(0, -i/2, -100, -50 - i/2);
        pushMatrix();
        stroke(50);
        translate(21, -10);
        beginShape();
            //vertex(-i/7, -150 + i/14);
            vertex(-100-i/7/2, -200+i/14/2);
            bezierVertex(-100 - i/14, -300 + i/28, 0 - i/14, -225 + i/28, -i/14, -150 + i/28);
        endShape();
        popMatrix();
    }
    textSize(30);
    
    pushMatrix();
    scale(2/3, 4/3);
    rotate(15);
    textAlign(LEFT, BOTTOM);
    fill(25);
    text("R I P", -140, -100);
    popMatrix();
    for(var i = 0; i < ripSpotX.length; i++) {
        fill(100, 50, 0);
        noStroke();
        pushMatrix();
        scale(-1, -1);
        rotate(10 + 115);
        ellipse(ripSpotX[i] - i/5, ripSpotY[i] - i%100 - i/15, 15, 15);
        popMatrix();
    }
    popMatrix();
    textAlign(CENTER, CENTER);
    textSize(18);
    fill(255);
    text("Yet again the mine claims another victim.", 300, 100);
    restartGame.draw();
    
};
var questMove = 0;
var questPage = function() {
    background(0, 0, 0);
    translate(width/2, height/2);
    rotate(-45);
    for(var i = -9; i < 10; i++) {
        for(var j = -9; j < 10; j++) {
            noStroke();
            if(j%2 === 0 && i%2 === 0 || j%2 && i%2) {
                fill(255, 201, 16);
            } else {
                fill(255, 161, 0);
            }
            
            rect(i*50, j*50, 48, 48, 5);
        }
    }
    rotate(45);
    image(imgs[14], 0, 0);
    resetMatrix();
    
    if(mouseIsPressed && mouseY !== pmouseY) {    
            questMove = dist(pmouseX, pmouseY, mouseX, mouseY)*((mouseY - pmouseY)/abs((mouseY - pmouseY)));
    } else {
            questMove = questMove*3/4;
        }
    for(var i = 0; i < achievements.length; i++) {
        achievements[i].draw();
        achievements[i].y = questMove + achievements[i].y;
    }
    mouseClicked = function() {
        BackfromQuest.handleMouseClicked();
    };
    BackfromQuest.draw();
};
var ArenaScene = function() {
    background(128, 47, 0);
    noStroke();
    pushMatrix();
    translate(300 - (300*Ascale), 300 - (300*Ascale));
    scale(Ascale);
    if(arenaName === "Gladiator") {
        if(random(5) < 0.01 && people.length < 15) {
            var randDirec = random(360);
            people.push(new RomanSoldier(people[0].x + cos(randDirec)*350, people[0].y + sin(randDirec)*350));
        }
    } 
    if(arenaName === "Spider") {
        if(random(5) < 0.01 && people.length < 12) {
            var randDirec = random(360);
            people.push(new ThrowingSpider(people[0].x + cos(randDirec)*350, people[0].y + sin(randDirec)*350));
        }
    }
    for(var i = 0; i < effects.length; i++) {
        effects[i].update();
        if(effects[i].active === false) {
            effects.splice(i, 1);
        }
    }
    for(var i = 0; i < blocks.length; i++) {
        blocks[i].update();
        blocks[i].runCode();
        if(blocks[i].broken === true) {
            blocks.splice(i, 1);
            if(i < blocks.length-1) {
                blocks[i].x -= mxspd;
                blocks[i].y -= myspd;
            }
        }
    }
    for(var i = 0; i < centers.length; i++) {
        centers[i].update();
        if(centers[i].alive === false && i < centers.length - 1) {
            centers.splice(i, 1);
            centers[i].x -= mxspd;
            centers[i].y -= myspd;
        }
    }
    for(var i = 0; i < lava.length; i++) {
        lava[i].update();

        if(lava[i].alive === false && i < lava.length - 1) {
            lava.splice(i, 1);
            lava[i].x -= mxspd;
            lava[i].y -= myspd;
        }
    }
    for(var i = 0; i < boosts.length; i++) {
        boosts[i].update();
    }
    
    leaveMine.update();
    for(var i = 0; i < currencys.length; i++) {
        currencys[i].update();
        
        if(this.currencys[i].onGround === false) {
            currencys.splice(i, 1);
        }
    }
    for(var i = 0; i < people.length; i++) {
        people[i].update();
        if(people[i].health <= 0 && i !== 0 || people[i].health <= 0) {
            if(people[i].type === "Tower") {
                continue;
            }
            people.splice(i, 1);
        }
    }
    for(var i = 0 ;i < mineShots.length; i++) {
        mineShots[i].update();
        if(mineShots[i].active === false) {
            mineShots.splice(i, 1);
        }
    }
    popMatrix();
    

var goldTracker = new currencyCounter({
    x: 45,
    y: 30,
    totalAmount: totalGold,
    potentialAmount: gold,
    color: color(250, 175, 0),
    currency: "Gold"
});
var redGemTracker = new currencyCounter({
    x: 170,
    y: 30,
    totalAmount: totalRedGems,
    potentialAmount: redGems,
    color: color(200, 0, 0),
    currency: "Ruby"
});
var greenGemTracker = new currencyCounter({
    x: 295,
    y: 30,
    totalAmount: totalGreenGems,
    potentialAmount: greenGems,
    color: color(0, 200, 0), 
    currency: "Emerald"
});
var purpleGemTracker = new currencyCounter({
    x: 420,
    y: 30,
    totalAmount: totalPurpleGems,
    potentialAmount: purpleGems,
    color: color(100, 0, 100),
    currency: "Amethyst"
});
var blueGemTracker = new currencyCounter({
    x: 540,
    y: 30,
    totalAmount: totalBlueGems,
    potentialAmount: blueGems,
    color: color(0, 200, 200),
    currency: "Sapphire"
});


    mouseReleased = function() {
        if(mouseIsPressed && mouseButton === RIGHT) {
            PlayerItems.move(0, 1);
        }
    };


    for(var i = 0; i < PlayerItems.length && i < 4; i++) {
        if(i === 0) {
            pushMatrix();
            translate(300 - (300*Ascale), 300 - (300*Ascale));
            scale(Ascale);
            PlayerItems[i].update();
            popMatrix();
            
        } else {
            fill(255, 50);
            strokeWeight(5);
            stroke(0, 200, 200);
            PlayerItems[i].profile(500, i*95 + 150,-50);
        }
    }
    strokeWeight(2);
    stroke(0);
    rectMode(CENTER);
    // Power Panel
    pushMatrix();
    translate(25, 330);
    rotate(180);
    fill(100);
    rect(0, 0, 10, 505, 50);
    rectMode(CORNER);
    fill(50);
    rect(-3, -250, 6, 500, 50);
    fill(0, 255, 255);
    rect(-3, -250, 6, (batteryPower/MaxBatteryPower)*500, 50);
    popMatrix();
    people[0].healthBar();
    blueGemTracker.track();
    goldTracker.track();
    redGemTracker.track();
    greenGemTracker.track();
    purpleGemTracker.track();
    time++;
};
load();
draw = function() {
    centerDirection = atan2(height/2 - people[0].y, width/2 - people[0].x);
    distanceFromCenter = dist(width/2, height/2, people[0].x, people[0].y)/2;
    returnToCenterX = cos(centerDirection)*distanceFromCenter;
    returnToCenterY = sin(centerDirection)*distanceFromCenter;
    
    mxspd = people[0].xspd - returnToCenterX;
    myspd = people[0].yspd - returnToCenterY;
    if(people[0].health <= 0) {
        scene = 11;
    }
    if(playerLives === 0) {
        scene = 12;
    }
    
    if(scene === 1) {
        introScreen();
    } else if(scene === 2) {
        menuScene();
    } else if(scene === 3) {
        mineScreen();
    } else if (scene === 4) {
        playMenuScreen();
    } else if(scene === 5) {
        bankScreen();
    } else if(scene === 6) {
        shopScreen();
    } else if (scene === 7) {
        investScreen();
    } else if (scene === 8) {
        Exchange();
    } else if (scene === 9) {
        InventoryScreen();
    } else if (scene === 10) {
        EquipScreen();
    } else if (scene === 11) {
        deathScreen();
    } else if (scene === 12) {
        restartScreen();
    } else if(scene === 13) {
        Storage();
    } else if (scene === 14) {
        questPage();
    }
    if(scene !== 3 && people[0].health < people[0].maxHealth) {
        people[0].health += 0.25;
        batteryPower += 1/4;
    }
    if(scene !== 3 && scene !== 13) {
        batteryPower += 1/2;
    }
    if(batteryPower > MaxBatteryPower) {
        batteryPower = MaxBatteryPower;
    }
    for(var i = 0; i < achievements.length; i++) {
        achievements[i].track();
        if(achievements[i].collected) {
            achievements.push(achievements.shift());
        }
    }
    for(var i = 0; i < notices.length; i++) {
        
        if(notices[i].scene !== scene) {
            continue;
        }
        notices[i].draw();
        if(notices[i].new === false) {
            notices.splice(i, 1);
        }
        
        
    }
    
    clicked = false;
    upgradeMine.cost = mineLv*mineLv*25;
};
scene = 3;
scene = 1;
frameCount = 0;
