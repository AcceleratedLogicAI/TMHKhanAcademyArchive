rectMode(CENTER);
textAlign(CENTER, CENTER);
{
    var scenes = ["title", "game", "upgrades", "battle", "victory"];
    var scene = 1;
    var i,t;
var r = function(number1, number2) {
    if (Array.isArray(number1)) {return number1[floor(random(number1.length))];
    } else if (!number2) {number2 = number1;number1 = 0;}
    return floor(random(number1, number2));
};
var mouseWithin = function(x0, y0, x1, y1) {
    return mouseX > x0 && mouseX < x1 && mouseY > y0 && mouseY < y1;
};
var keys = [];
keyReleased = function() {
    keys[keyCode] = false;
};
keyPressed = function() {
    // println(keyCode);
    keys[keyCode] = true;
};
}

var allTradeGoods = [];
{
var good = function(Name, id) {
    this.name = Name;
    this.id = id;
    this.qty = 0;
};
allTradeGoods.push(new good("Wood", 0));
allTradeGoods.push(new good("Metal", 1));
allTradeGoods.push(new good("Grass", 2));
allTradeGoods.push(new good("Crystal", 3));
allTradeGoods.push(new good("Rocks", 4));

allTradeGoods.push(new good("Plank", 5));
allTradeGoods.push(new good("Tools", 6));
allTradeGoods.push(new good("Cloth", 7));
allTradeGoods.push(new good("Quartz", 8));
allTradeGoods.push(new good("Stone", 9));
}

var gainGood = function(name, qty) {
    for (var i = 0; i < allTradeGoods.length; i++) {
        t = allTradeGoods[i];
        if (t.name === name) {
            t.qty += qty;
        }
    }
};

var actionList = ["Rest"];
var actionChoice = 0;
var previousAction = 0;
var energy = [2.0, 5.0, 0.01, 0.0]; // current, max, rest, auto
var gold = [0, 10, 0, 0.01]; // current max auto work

var woodCuttingRate = 0.05; // rates add a 0 for real game
var metalGatherRate = 0.05;
var grassGatherRate = 0.05;
var crystalGatherRate = 0.05;
var rockGatherRate = 0.05;

var plankRatio = [0.05, 0.01]; // ratios
var toolRatio = [0.05, 0.01];
var clothRatio = [0.05, 0.01];
var quartzRatio = [0.05, 0.01];
var stoneRatio = [0.05, 0.01];


var actionButtons = [];
{
var actionButton = function(p, id) {
    this.x = p[0];
    this.y = p[1];
    this.w = 70;
    this.w2 = this.w/2;
    this.h = 20;
    this.h2 = this.h/2;
    this.id = id;
    this.textName = "";
    this.selected = false;
    this.unlocked = false;
    this.unlocked = true;
    this.mouseIn = function() {
        return this.unlocked && mouseWithin(this.x - this.w2, this.y - this.h2, this.x + this.w2, this.y + this.h2);
    };
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(255, 255, 255);
        if (this.mouseIn()) {fill(240, 79, 143);}
        if (actionChoice === this.id) {
            fill(20, 217, 66);
        }
        rect(0, 0, 70, 20);
        fill(0, 0, 0);
        textSize(10);
        text(this.textName, 0, 0);
        popMatrix();
    };
    this.run = function() {
        if (this.unlocked) {
            this.draw();
        }
    };
    this.getId = function() {
        if (this.id === 0) {
            this.textName = "Rest";
            this.unlocked = true;
        } else if (this.id === 1) {
            this.textName = "Work";
            this.unlocked = true;
        } else if (this.id === 2) {
            this.textName = "Gather Wood";
        } else if (this.id === 3) {
            this.textName = "Gather Metal";
        } else if (this.id === 4) {
            this.textName = "Gather Grass";
        } else if (this.id === 5) {
            this.textName = "Gather Crystal";
        } else if (this.id === 6) {
            this.textName = "Gather Rocks";
        } else if (this.id === 7) {
            this.textName = "Make Planks";
        } else if (this.id === 8) {
            this.textName = "Make Tools";
        } else if (this.id === 9) {
            this.textName = "Make Cloth";
        } else if (this.id === 10) {
            this.textName = "Make Quartz";
        } else if (this.id === 11) {
            this.textName = "Make Stone";
        }
    };this.getId();
};

var rest = new actionButton([59, 20], 0);
var work = new actionButton([59, 40], 1);
var gatherWood = new actionButton([59, 60], 2);
var gatherMetal = new actionButton([59, 80], 3);
var gatherGrass = new actionButton([59, 100], 4);
var gatherCrystal = new actionButton([59, 120], 5);
var gatherRocks = new actionButton([59, 140], 6);
var makePlanks = new actionButton([129, 60], 7);
var makeTools = new actionButton([129, 80], 8);
var makeCloth = new actionButton([129, 100], 9);
var makeStone = new actionButton([129, 120], 10);
var makeQuartz = new actionButton([129, 140], 11);

actionButtons.push(rest);
actionButtons.push(work);
actionButtons.push(gatherWood);
actionButtons.push(gatherMetal);
actionButtons.push(gatherGrass);
actionButtons.push(gatherCrystal);
actionButtons.push(gatherRocks);
actionButtons.push(makePlanks);
actionButtons.push(makeTools);
actionButtons.push(makeCloth);
actionButtons.push(makeStone);
actionButtons.push(makeQuartz);
}

var drawActionButtons = function() {
    actionButtons.forEach(function(a) {a.run();});
};
var runAction = function() {
    gold[0] += gold[2];
    
    if (actionChoice === 1) {
        // working
        if (energy[0] > 0) {
            energy[0] -= 0.01;
            gold[0] += gold[3];
        } else {
            previousAction = 1;
            actionChoice = 0;
        }
    } else if (actionChoice === 2) {
        // gathering wood
        if (energy[0] > 0) {
            energy[0] -= 0.01;
            allTradeGoods[0].qty += woodCuttingRate;
        } else {
            previousAction = 2;
            actionChoice = 0;
        }
    } else if (actionChoice === 3) {
        // gathering metal
        if (energy[0] > 0) {
            energy[0] -= 0.01;
            allTradeGoods[1].qty += metalGatherRate;
        } else {
            previousAction = 3;
            actionChoice = 0;
        }
    } else if (actionChoice === 4) {
        // gathering grass
        if (energy[0] > 0) {
            energy[0] -= 0.01;
            allTradeGoods[2].qty += grassGatherRate;
        } else {
            previousAction = 4;
            actionChoice = 0;
        }
    } else if (actionChoice === 5) {
        // gathering crystal
        if (energy[0] > 0) {
            energy[0] -= 0.01;
            allTradeGoods[3].qty += crystalGatherRate;
        } else {
            previousAction = 5;
            actionChoice = 0;
        }
    } else if (actionChoice === 6) {
        // gathering rocks
        if (energy[0] > 0) {
            energy[0] -= 0.01;
            allTradeGoods[4].qty += rockGatherRate;
        } else {
            previousAction = 6;
            actionChoice = 0;
        }
    } else if (actionChoice === 7) {
        // making wood into planks
        if (energy[0] > 0 && allTradeGoods[0].qty > plankRatio[0]) {
            energy[0] -= 0.01;
            allTradeGoods[5].qty += plankRatio[1];
            allTradeGoods[0].qty -= plankRatio[0];
        } else {
            previousAction = 7;
            actionChoice = 0;
        }
    } else if (actionChoice === 8) {
        // making metal into tools
        if (energy[0] > 0 && allTradeGoods[1].qty > toolRatio[0]) {
            energy[0] -= 0.01;
            allTradeGoods[6].qty += toolRatio[1];
            allTradeGoods[1].qty -= toolRatio[0];
        } else {
            previousAction = 8;
            actionChoice = 0;
        }
        
    } else if (actionChoice === 9) {
        // making grass into cloth
        if (energy[0] > 0 && allTradeGoods[2].qty > clothRatio[0]) {
            energy[0] -= 0.01;
            allTradeGoods[7].qty += clothRatio[1];
            allTradeGoods[2].qty -= clothRatio[0];
        } else {
            previousAction = 9;
            actionChoice = 0;
        }
    } else if (actionChoice === 10) {
        // making crystal into quartz
        if (energy[0] > 0 && allTradeGoods[3].qty > quartzRatio[0]) {
            energy[0] -= 0.01;
            allTradeGoods[8].qty += quartzRatio[1];
            allTradeGoods[3].qty -= quartzRatio[0];
        } else {
            previousAction = 10;
            actionChoice = 0;
        }
    } else if (actionChoice === 11) {
        // making rocks into stone
        if (energy[0] > 0 && allTradeGoods[4].qty > stoneRatio[0]) {
            energy[0] -= 0.01;
            allTradeGoods[9].qty += stoneRatio[1];
            allTradeGoods[4].qty -= stoneRatio[0];
        } else {
            previousAction = 11;
            actionChoice = 0;
        }
    }
    
    
    
    if (gold[0] > gold[1]) {
        gold[0] = gold[1];
    }
};
var runEnergyBar = function(x, y) {
    pushMatrix();
    translate(x, y);
    rectMode(CORNER);
    fill(255, 255, 255);
    rect(0, 0, 100, 10);
    fill(250, 233, 47);
    rect(0, 0, (energy[0] / energy[1]) * 100, 10);
    rectMode(CENTER);
    popMatrix();
    
    if (energy[0] <= energy[1]) {
        energy[0] += energy[3];
        if (actionChoice === 0) {
            energy[0] += energy[2];
        }
    }
    if (energy[0] > energy[1]) {
        energy[0] = energy[1];
    }
    
    
};
var runGoods = function(x, y) {
    pushMatrix();
    translate(x, y);
    fill(255, 255, 255);
    rect(0, 0, 100, 180);
    textAlign(RIGHT, CENTER);
    fill(0, 0, 0);
    textSize(12);
    text("Gold: " + floor(gold[0]) + " / " + gold[1], 46, 80);
    for (var i = 0; i < allTradeGoods.length; i++) {
        if (allTradeGoods[i].qty !== 0) {
            t = allTradeGoods[i];
            text(t.name + " / " + floor(t.qty), 46, 65 - i * 15);
        }
    }
    textAlign(CENTER, CENTER);
    
    popMatrix();
    
    
    
    
};
var drawUpgradeButton = function() {
    this.x = 49; this.y = 377;
    this.w = 50; this.h = 30;
    this.mouseIn = function() {
        return mouseX > this.x - this.w/2 && mouseX < this.x + this.w/2 && 
        mouseY > this.y - this.h/2 && mouseY < this.y + this.h/2;
    };
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(255, 255, 255);
        if (this.mouseIn()) {
            if (mouseIsPressed) {
                scene = 2;
            }
            fill(31, 219, 31);
        }
        rect(0, 0, this.w, this.h);
        fill(0, 0, 0);
        text("Upgrades", 0, 0);
        popMatrix();
    };
    this.run = function() {
        this.draw();
    };
};
var ugb = new drawUpgradeButton();
var drawWarButton = function() {
    this.x = 245; this.y = 377;
    this.w = 50; this.h = 30;
    this.mouseIn = function() {
        return mouseX > this.x - this.w/2 && mouseX < this.x + this.w/2 && 
        mouseY > this.y - this.h/2 && mouseY < this.y + this.h/2;
    };
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(255, 255, 255);
        if (this.mouseIn()) {
            if (mouseIsPressed) {
                scene = 3;
            }
            fill(224, 85, 85);
        }
        rect(0, 0, this.w, this.h);
        fill(0, 0, 0);
        text("War", 0, 0);
        popMatrix();
    };
    this.run = function() {
        this.draw();
    };
};
var wb = new drawWarButton();








var gameUpgrades = [];




var goldMaxUpgrade = function() {
    this.p = [30, 30];
    this.dead = false;
    this.level = 0;
    this.wh = [20, 20];
    
    this.upgradeTimer = [0, 50];
    
    this.mouseIn = function() {
        return mouseX > this.p[0] - this.wh[0] && mouseX < this.p[0] + this.wh[0] && 
        
        mouseY > this.p[1] - this.wh[1] && mouseY < this.p[1] + this.wh[1];
    };
    this.checkCost = function() {
        switch(this.level) {
            case 0: return gold[0] >= 5;
            case 1: return gold[0] > 20;
        }
        return false;
    };
    this.levelUp = function() {
        if (this.level === 0) {
            gold[0] -= 5;
            gold[1] += 15;
        } else if (this.level === 1) {
            gold[0] -= 20;
            gold[1] += 50;
        }
        
        this.level++;
        if (this.level === 2) {
            this.dead = true;
        }
    };
    this.upgradeClick = function() {
        this.upgradeTimer[0] = this.upgradeTimer[1];
        if (this.checkCost()) {
            this.levelUp();
        }
    };
    this.runUpgradeTimer = function() {
        if (this.upgradeTimer[0] > 0) {
            this.upgradeTimer[0]--;
            if (this.upgradeTimer[0] < 0) {
                this.upgradeTimer[0] = 0;
            }
        }
    };
    this.tt = function() {
        if (this.mouseIn()) {
            pushMatrix();
            translate(250, 325);
                fill(184, 184, 184);
                rect(0, 0, 100, 150);
                fill(0, 0, 0);
                if (this.level === 0) {
                    text("Cost : 5 gold\nIncrease gold max by 15.", -40, -60, 80, 120);
                } else if (this.level === 1) {
                    text("Cost : 20 gold\nIncrease gold max by 50.", -40, -60, 80, 120);
                }
            popMatrix();
        }
    };
    this.draw = function() {
        rectMode(CENTER);
        stroke(0, 0, 0);
        this.runUpgradeTimer();
        pushMatrix();
        translate(this.p[0], this.p[1]);
        fill(255, 255, 255);
        if (this.mouseIn()&& this.upgradeTimer[0] === 0) {
            fill(189, 189, 189);
            if (mouseIsPressed && this.upgradeTimer[0] === 0) {
                this.upgradeClick();
            }
        }
        rect(0, 0, this.wh[0] * 2, this.wh[1] * 2);
        fill(0, 0, 0);
        text("Gold Pouch", -15, -20, 30, 40);
        popMatrix();
        this.tt();
    };
    this.run = function() {
        this.draw();
    };
};
var gmu = new goldMaxUpgrade();

gameUpgrades.push(gmu);



// 0  pouch
// 1  axe
// 3  pickaxe
// 5  scythe
// 7  crystal harvester
// 9  stone harvester
// 2  work upgrade for gold
// 4  wood upgrade
// 6  metal upgrade
// 8  grass upgrade
// 10  crystal upgrade
// 11  rock upgrade


// next upgrade unlocks 

// 12 planks
// 13 planks ratio upgrade 0
// 14 planks ratio upgrade 1

// 15 tools unlock
// 16 tools ratio upgrade 0
// 17 tools ratio upgrade 1

// 18 cloth unlock
// 19 cloth ratio upgrade 0
// 20 cloth ratio upgrade 1

// 21 quartz unlock
// 22 quartz ratio upgrade 0
// 23 quartz ratio upgrade 1

// 24 stone unlock
// 25 stone ratio upgrade 0
// 26 stone ratio upgrade 1














var titleScene = function() {
    
};
var gameScene = function() {
    background(120, 113, 120);
    runEnergyBar(290, 20);
    runGoods(344, 302);
    runAction();
    drawActionButtons();
    ugb.run();
    wb.run();
};
var upgradeScene = function() {
    background(255, 255, 255);
    fill(255, 255, 255);
    rect(150, 200, 300, 400);
    
    textSize(14);
    fill(255, 0, 0);
    text("Upgrades", 146, 200);
    textAlign(LEFT, CENTER);
    text("Gold", 305, 340);
    textAlign(RIGHT, CENTER);
    text(floor(gold[0]), 395, 340);
    for (var i = 0; i < allTradeGoods.length; i++) {
        if (allTradeGoods[i].qty !== 0) {
        textAlign(LEFT, CENTER);
        text(allTradeGoods[i].name, 305, 310 - i * 30);
        textAlign(RIGHT, CENTER);
        text(floor(allTradeGoods[i].qty), 395, 310 - i * 30);
        }
    }
    textAlign(CENTER, CENTER);
    
    fill(255, 255, 255);
    if (mouseX > 300 && mouseY > 360) {
        if (mouseIsPressed) {
            scene = 1;
        }
        fill(255, 0, 0);
    }
    rect(350, 380, 99, 40);
    fill(0, 0, 0);
    text("Back", 353, 381);
    textSize(12);
    for (var i = gameUpgrades.length-1; i >= 0; i--) {
        gameUpgrades[i].run();
        if (gameUpgrades[i].dead) {
            
        }
    }
};
var battleScene = function() {
    background(255, 255, 255);
    fill(255, 0, 0);
    textSize(14);
    text("Battle", 200, 200);
};
var victoryScene = function() {
    
};

draw = function() {
    switch(scene) {
        case 0: titleScene(); break;
        case 1: gameScene(); break;
        case 2: upgradeScene(); break;
        case 3: battleScene();break;
        case 4: victoryScene(); break;
    }
    
};


mouseClicked = function() {
    if (scene === 1) {
        actionButtons.forEach(function(a) {if (a.mouseIn()) {actionChoice = a.id;}});
    }
};








