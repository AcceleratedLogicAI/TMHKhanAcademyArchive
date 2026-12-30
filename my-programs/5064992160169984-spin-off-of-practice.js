noStroke();
rectMode(CENTER);
textAlign(CENTER, CENTER);
{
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

var death = 0;

var numKind = "year";
var allTradeGoods = [];

var good = function(Name, id) {
    this.name = Name;
    this.id = id;
    this.qty = 0;
};

allTradeGoods.push(new good("Wood", 0));
allTradeGoods.push(new good("Soldiers", 0));

var level = 1;

var health = 25;

var time = 0;

var scene = 1;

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
var gold = [0, 25, 0, 0.01]; // current max auto work
var woodCuttingRate = 0.05;
var actionButtons = [];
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
    this.mouseIn = function() {
        return mouseWithin(this.x - this.w2, this.y - this.h2, this.x + this.w2, this.y + this.h2);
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
        this.draw();
    };
    this.getId = function() {
        if (this.id === 0) {
            this.textName = "Rest";
        } else if (this.id === 1) {
            this.textName = "Work";
        } else if (this.id === 2) {
            this.textName = "Gather Wood";
        }
    };this.getId();
};

var rest = new actionButton([50, 20], 0);
var work = new actionButton([120, 20], 1);
var gatherWood = new actionButton([190, 20], 2);
var gatherSoldiers = new actionButton([50, 40], 2);


actionButtons.push(rest);

actionButtons.push(work);
actionButtons.push(gatherWood);
actionButtons.push(gatherSoldiers);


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
            previousAction = 0;
            actionChoice = 0;
        }
    } else if (actionChoice === 2) {
        // gathering wood
        if (energy[0] > 0) {
            energy[0] -= 0.01;
            allTradeGoods[0].qty += woodCuttingRate;
        } else {
            previousAction = 1;
            actionChoice = 0;
        }
    }
    if (energy[0] <= 20){
    
    } 
    
    
    
    if (gold[0] > gold[1]) {
        gold[0] = gold[1];
    }
};




var runTime = function(x, y, r, g, b){
time++;
fill(r, g, b);
if (floor(time/1000) >= 2){
    numKind = "years";
} 
if (floor(time/1000) === 1){
numKind = "year";
}
if (floor(time/1000) < 1){
    numKind = "years";
}
text("Your empire is " + floor(time/1000) + " " + numKind + " old", x, y);
death = death + floor(time/10000);
};

var runGoods = function(x, y) {
    pushMatrix();
    translate(x, y);
    fill(255, 255, 255);
    rect(0, 0, 100, 180);
    textAlign(RIGHT, CENTER);
    fill(0, 0, 0);
    text("Gold: " + floor(gold[0]) + " / " + gold[1], 46, 80);
    for (var i = 0; i < allTradeGoods.length; i++) {
        t = allTradeGoods[i];
        text(t.name + " / " + floor(t.qty), 46, 65);
    }
    textAlign(CENTER, CENTER);
    
    popMatrix();
    
    
    
    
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
draw = function() {
    
    background(120, 113, 120);
    runEnergyBar(290, 20);
    runGoods(344, 302);
    runAction();
    drawActionButtons();
    runTime(59, 391, death, 0, 0);
};



mouseClicked = function() {
    actionButtons.forEach(function(a) {if (a.mouseIn()) {actionChoice = a.id;}});
};








