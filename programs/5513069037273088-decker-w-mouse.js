var sceneControls = false;
var rst = function() {
rectMode(CENTER);
textAlign(CENTER, CENTER);
noStroke();
textSize(12);
}; rst();
var mia = function(arr) {
    return mouseX > arr[0] && mouseY > arr[1] && mouseX < arr[0] + arr[2] && mouseY < arr[1] + arr[3];
};

var grid = [];

var email = function(id) {
    this.id = id;
    this.unlocked = false;
    if (this.id === 0) {this.unlocked = true;}
    this.p = [105, 110 + this.id * 25];
    this.getId = function() {
        if (this.id === 0) {
            
        } else 
        if(this.id === 1) {
            
        } else 
        if(this.id === 2) {
            
        } else 
        if(this.id === 3) {
            
        }
    }; this.getId();
    
    this.draw = function() {
        pushMatrix();
        translate(this.p[0], this.p[1]);
        
        fill(1, 69, 25);
        rect(0, 0, 200, 20);
        
        popMatrix();
    };
    
    this.run = function() {
        this.draw();
    };
};
var emailFunction = function() {
    this.emailArr = [];
    this.readingArr = [false, 0];
    for (var i = 0; i < 12; i++) {
        this.emailArr.push(new email(i));
    }
    this.serverDraw = function() {
        pushMatrix();
        translate(81, 47);
        fill(2, 120, 44);
        rect(0, 0, 150, 70);
        fill(255, 255, 255);
        textSize(40);
        text("E-MAIL", 0, 0);
        fill(13, 227, 35);
        text("E-MAIL", -2, -2);
        rst();
        popMatrix();
    };
    this.draw = function() {
        this.serverDraw();
        for (var i = 0; i < this.emailArr.length; i++) {
            this.emailArr[i].run();
        }
    };
    this.run = function() {
        this.draw();
    };
}; var emailSystem = new emailFunction();

var mission = function(arr) {
    
};
var missionsFunction = function() {
    this.missions = [];
    
    this.addMission = function(arr) {
        this.missions.push(new mission(arr));
    };
    this.addMission([0, 1, 3]);
    this.draw = function() {
        
    };
    this.run = function() {
        
    };
};
var Charlie = new missionsFunction();

var cpuArr = [];
var cpu = function(id) {
    this.id = id;
    this.level = [0, 5];
    this.unlocked = false;
    if (this.id === 0) {this.unlocked = true;}
    this.levels = [100, 150, 200, 250, 300, 500];
    this.costs = [20000, 40000, 80000, 150000, 250000, 1000000];
    this.p = [222, 229];
    
    
    this.getId = function() {
        if (this.id === 0) {
            this.p = [70, 230];
        } else 
        if(this.id === 1) {
            this.p = [160, 230];
        } else 
        if(this.id === 2) {
            this.p = [70, 310];
        } else 
        if(this.id === 3) {
            this.p = [160, 310];
        }
    }; this.getId();
    
    this.levelCheck = function() {
        return this.unlocked && this.level[0] < this.level[1];
    };
    
    this.miaCheck = function() {
        return this.levelCheck() && 
        mia([(this.p[0] - 40), this.p[1] - 35, 80, 70]);
    };
    this.upgrade = function(value) {
        this.level[0]++;
    };
    this.draw = function() {
        pushMatrix();
        translate(this.p[0], this.p[1]);
        var t = this.level;
        fill(1, 69, 25);
        rect(0, 0, 80, 70);
        
        fill(255, 255, 255);
        rect(0, -12, 80, 2);
        textAlign(CENTER, CENTER);
        text("Cpu Slot " + this.id, 0, -23);
        textAlign(LEFT, CENTER);
        text("Lvl " + t[0], -38, -1);
        
        text(this.levels[t[0]] + " TB", -40, 13);
        if (t[0] < t[1]) {
            var nextLevelCost = this.costs[t[0] + 1];
            text("Cost " + nextLevelCost, -39, 26);
            
        }
        popMatrix();
    };
    
    this.run = function() {
        this.draw();
    };
};
for (var i = 0; i < 4; i++) {
    cpuArr.push(new cpu(i));
}

var ramArr = [];
var ram = function(id) {
    this.id = id;
    this.level = [0, 5];
    this.unlocked = false;
    if (this.id === 0 || this.id === 1) {this.unlocked = true;}
    this.levels = [2, 4, 8, 16, 24, 42];
    this.costs = [5000, 15000, 40000, 100000, 150000, 300000];
    this.p = [325 + floor(this.id/4) * 90, 110 + (this.id % 4) * 45];
    this.wh = [80, 40];
    this.max = 2;
    this.used = 0;
    
    
    
    this.levelCheck = function() {
        return this.unlocked && this.level[0] < this.level[1];
    };
    
    this.miaCheck = function() {
        return this.levelCheck() && 
        mia([(this.p[0] - this.wh[0]/2), 
        this.p[1] - this.wh[1] / 2, this.wh[0], this.wh[1]]);
    };
    this.upgrade = function(value) {
        this.level[0]++;
        this.max = this.levels[this.level[0]];
    };
    this.draw = function() {
        pushMatrix();
        translate(this.p[0], this.p[1]);
        var t = this.level;
        fill(1, 69, 25);
        rect(0, 0, this.wh[0], this.wh[1]);
        
        fill(255, 255, 255);
        rect(0, -5, this.wh[0], 2);
        textAlign(CENTER, CENTER);
        text("Ram Slot " + this.id, 0, -13);
        textAlign(LEFT, CENTER);
        
        text(this.levels[t[0]] + " GB", -40, 3);
        if (t[0] < t[1]) {
            var nextLevelCost = this.costs[t[0] + 1];
            text("Cost " + nextLevelCost, -39, 14);
            
        }
        popMatrix();
    };
    
    this.run = function() {
        this.draw();
    };
};
for (var i = 0; i < 8; i++) {
    ramArr.push(new ram(i));
}

var HDArr = [];
var hd = function(id) {
    this.id = id;
    this.level = [0, 5];
    this.unlocked = false;
    if (this.id === 0) {this.unlocked = true;}
    this.levels = [20, 40, 80, 150, 300, 500];
    this.costs = [20000, 25000, 50000, 150000, 200000, 300000];
    this.p = [328 + this.id/4 * 378, 298];
    this.wh = [80, 40];
    
    this.levelCheck = function() {
        return this.unlocked && this.level[0] < this.level[1];
    };
    
    this.miaCheck = function() {
        return this.levelCheck() && 
        mia([(this.p[0] - this.wh[0]/2), 
        this.p[1] - this.wh[1] / 2, this.wh[0], this.wh[1]]);
    };
    this.upgrade = function(value) {
        this.level[0]++;
    };
    this.draw = function() {
        pushMatrix();
        translate(this.p[0], this.p[1]);
        var t = this.level;
        fill(7, 117, 45);
        rect(0, 0, this.wh[0], this.wh[1]);
        
        fill(255, 255, 255);
        rect(0, -5, this.wh[0], 2);
        textAlign(CENTER, CENTER);
        text("Hard Drive " + this.id, 0, -13);
        textAlign(LEFT, CENTER);
        
        text(this.levels[t[0]] + " GB", -40, 3);
        if (t[0] < t[1]) {
            var nextLevelCost = this.costs[t[0] + 1];
            text("Cost " + nextLevelCost, -39, 14);
            
        }
        popMatrix();
    };
    
    this.run = function() {
        if (this.unlocked) {
            this.draw();
        }
    };
};
for (var i = 0; i < 3; i++) {
    HDArr.push(new hd(i));
}

var motherBoardsArr = [];
var motherboard = function(id) {
    this.id = id;
    this.name = "";
    this.cpuSlots = 0;
    this.ramSlots = 0;
    this.hdSlots = 0;
    this.cost = 0;
    
    
    this.setter = function(name, v0, v1, v2, v3) {
        this.name = name;
        this.cpuSlots = v0;
        this.ramSlots = v1;
        this.hdSlots = v2;
        this.cost = v3;
    };
    
    this.getId = function() {
        if (this.id === 0) {
            this.setter("ValuTex T-100", 1, 2, 1, 10000);
        } else 
        if(this.id === 1) {
            this.setter("Xenabot XC-150", 1, 4, 1, 50000);
        } else 
        if(this.id === 2) {
            this.setter("Raptor XLC-200", 2, 4, 2, 200000);
        } else 
        if(this.id === 3) {
            this.setter("ARJ-RT 2000", 2, 6, 2, 325000);
        } else 
        if(this.id === 4) {
            this.setter("SSJ-XLC 3000", 3, 6, 2, 750000);
        } else 
        if(this.id === 5) {
            this.setter("Ulti-Max 4300", 4, 8, 3, 1500000);
        }
    }; this.getId();
};

for (var i = 0; i < 6; i++) {
    motherBoardsArr.push(new motherboard(i));
}
var amountWithCommas = function(val) {
    return val.toLocaleString();
};
var you = 0;
var progEquipSpecs = function() {
    pushMatrix();
    translate(85, 48);
    fill(3, 97, 11);
    rect(0, 0, 150, 70);
    fill(0, 255, 26);
    var totalAvail = 0;
    var totalUsed = you.equipmentWeight;
    for (var i = 0; i < ramArr.length; i++) {
        if (ramArr[i].unlocked) {
            totalAvail += ramArr[i].max;
            totalUsed += ramArr[i].used;
        }
    }
    text(totalUsed + " / " + totalAvail + " TB Ram Used", 0, 0);
    popMatrix();
};

var currentScene = [0, 0];

var player = function() {
    this.money = 250000;
    this.cpuSpecsArr = ["name", 0, [0, 1], [0, 2], [0, 1], 0];
    this.equipmentWeight = 0;
    this.totalRam = 2;
    this.missionArr = [0, false, []];
    this.getMb = function() {
        var t = this.cpuSpecsArr;
        var t2 = motherBoardsArr[this.cpuSpecsArr[1]];
        t[0] = t2.name;
        t[5] = 10000;
        
    }; this.getMb();
    
    this.updateMb = function() {
        var t = this.cpuSpecsArr;
        var t2 = motherBoardsArr[1 + this.cpuSpecsArr[1]];
        if (t2.cost <= this.money) {
        this.money -= t2.cost;
        t[0] = t2.name;
        
        if (t2.cpuSlots > t[2][1]) {
            for (var i = 0; i < t2.cpuSlots; i++) {
                if (!cpuArr[i].unlocked) {
                    cpuArr[i].unlocked = true;
                }
            }
        }
        t[2][1] = t2.cpuSlots;
        
        
        if (t2.ramSlots > t[2][1]) {
            for (var i = 0; i < t2.ramSlots; i++) {
                if (!ramArr[i].unlocked) {
                    ramArr[i].unlocked = true;
                }
            }
        }
        t[3][1] = t2.ramSlots;
        
        
        t[4][1] = t2.hdSlots;
        t[5] = t2.cost;
        t[1]++;
        }
    };
    
    this.drawMoney = function(x, y) {
        pushMatrix();
        translate(x, y);
        fill(0, 92, 11);
        rect(0, 0, 120, 70);
        fill(255, 255, 255);
        rect(0, -13, 120, 2);
        textAlign(LEFT, CENTER);
        fill(0, 255, 47);
        text("Money", -59, -25);
        textAlign(RIGHT, CENTER);
        var moneyWithCommas = amountWithCommas(this.money);
        text("$ " + moneyWithCommas, 54, 24);
        popMatrix();
    };
    this.drawSpecs = function(x, y) {
        pushMatrix();
        translate(x, y);
        fill(0, 238, 255);
        rect(0, 0, 120, 100);
        fill(255, 255, 255);
        rect(0, -25, 120, 2);
        textAlign(LEFT, CENTER);
        fill(0, 0, 0);
        text(this.cpuSpecsArr[0], -59, -35);
        text("CPU Slots : " + this.cpuSpecsArr[2][1], -59, -15);
        text("RAM Slots : " + this.cpuSpecsArr[3][1], -60, 0);
        text("HDrive Slots : " + this.cpuSpecsArr[4][1], -60, 15);
        
        text("Cost : " + amountWithCommas(this.cpuSpecsArr[5]), -60, 39);
        popMatrix();
    };
    this.drawSpecsUpgrade = function(x, y) {
        if (this.cpuSpecsArr[1] < 5) {
            pushMatrix();
        translate(x, y);
        fill(43, 222, 40);
        rect(0, 0, 120, 100);
        fill(255, 255, 255);
        rect(0, -25, 120, 2);
        textAlign(LEFT, CENTER);
        fill(0, 0, 0);
        var t = motherBoardsArr[(this.cpuSpecsArr[1] + 1)];
        text(t.name, -59, -35);
        text("CPU Slots : " + t.cpuSlots, -59, -15);
        text("RAM Slots : " + t.ramSlots, -60, 0);
        text("HDrive Slots : " + t.hdSlots, -60, 15);
        fill(255, 0, 0);
        if (this.money >= t.cost) {
            fill(0, 0, 0);
        }
        text("Cost : " + amountWithCommas(t.cost), -60, 39);
        
        fill(255, 255, 255);
        rect(47, 37, 20, 20);
        fill(0, 0, 0);
        rect(46, 37, 16, 16);
        textSize(30);
        fill(12, 242, 139);
        text("+", 38, 37);
        rst();
        popMatrix();
        }
    };
    this.drawCpuSpecs = function() {
        pushMatrix();
        translate(240, 270);
        fill(2, 77, 19);
        rect(0, 0, 60, 150);
        textAlign(RIGHT, CENTER);
        fill(0, 255, 60);
        text("Cpu Total", 26, -65);
        textAlign(RIGHT, CENTER);
        var total = 0;
        for (var i = 0; i < cpuArr.length; i++) {
            if (cpuArr[i].unlocked) {
                pushMatrix();
                translate(26, -45 + i * 25);
                fill(0, 255, 60);
                text("CPU " + i, 0, 0);
                fill(242, 255, 0);
                var t = cpuArr[i];
                text(t.levels[t.level[0]] + " TB", 0, 12);
                total += t.levels[t.level[0]];
                popMatrix();
            }
        }
        
        text(total + " TB", 26, 66);
        
        popMatrix();
    };
    this.drawCpu = function() {
        for (var i = 0; i < cpuArr.length; i++) {
            if (cpuArr[i].unlocked) {
                cpuArr[i].run();
            }
        }
        this.drawCpuSpecs();
    };
    this.drawRamSpecs = function() {
        pushMatrix();
        translate(510, 176);
        fill(2, 77, 19);
        rect(0, 0, 100, 175);
        
        var total = 0;
        for (var i = 0; i < ramArr.length; i++) {
            var t = ramArr[i];
            if (t.unlocked) {
            pushMatrix();
            textAlign(LEFT, CENTER);
            if (i >= 4) {
                textAlign(RIGHT, CENTER);
            }
            translate(-42 + floor(i / 4) * 87, -74 + (i % 4) * 30);
            fill(251, 255, 0);
            text(t.levels[t.level[0]] + "GB", 0, 0);
            total += t.levels[t.level[0]];
            popMatrix();
            }
        }
        
        fill(255, 255, 255);
        rect(0, 67, 100, 2);
        rst();
        fill(230, 255, 0);
        text(round(this.equipmentWeight) + " / " + total + " GB Used", 0, 79);
        
        popMatrix();
    };
    this.drawRam = function() {
        var count = 0;
        for (var i = 0; i < ramArr.length; i++) {
            if (ramArr[i].unlocked) {
                ramArr[i].run();
                count += ramArr[i].levels[ramArr[i].level[0]];
            }
            this.totalRam = count;
        }
        this.drawRamSpecs();
    };
    this.drawHDSpecs = function() {
        fill(0, 46, 8);
        rect(423, 310, 275, 70);
    };
    this.drawHD = function() {
        this.drawHDSpecs();
        var total = 0;
        for (var i = 0; i < HDArr.length; i++) {
            if (HDArr[i].unlocked) {
                HDArr[i].run();
                total += HDArr[i].levels[HDArr[i].level[0]];
            }
        }
        fill(255, 255, 255);
        rect(423, 325, 275, 2);
        rst();
        fill(9, 255, 0);
        text(total + " GB Total" , 423, 335);
    };
    
    this.drawSceneControl = function(x, y) {
        if (!sceneControls) {
            sceneControls = true;
        }
        pushMatrix();
        translate(x, y);
        fill(0, 77, 15);
        rect(0, 0, 390, 70);
        fill(0, 255, 102);
        textSize(12);
        textAlign(LEFT, CENTER);
        var locations = ["Home", "ProgEquip", "Missions", "Shop", "Research", "Email", "Sell Files", "Repair"];
        for (var i = 0; i < locations.length; i++) {
            text(locations[i], -190 + floor(i/3) * 160, -25 + (i%3) * 25);
        }
        rst();
        popMatrix();
    };
    
    
};
var you = new player();

var programsArr = [];
var programFunction = function(id) {
    this.id = id;
    this.names = ["Appraise", "Lockpick", "Radar", "Sleaze", "Snip", "Cloak", "Shield", "Trace Jam", "Poison", "Flash", "Drill"];
    this.name = this.names[this.id] || "Unknown Program";
    this.unlocked = false;
    this.level = [[0, 10], [0, 10]]; // level, cost reduction
    this.reductionValue = 0.80;
    this.equipped = false;
    
    this.costsToRun = [1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    this.costsToEquip = [0.25, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    
    this.currentCost = 0;
    this.costGrowth = 1.25;
    
    this.getInit = function(value) {
        
        this.valuesArr = [0.4, 1.8, 1.6, 0.9, 1.3, 2.3, 1.3, 1.4, 2.4, 1.2, 0.8];
        this.costsToEquip[0] = this.valuesArr[this.id];
    };
    
    this.getCost = function() {
        this.currentCost = this.costsToEquip[this.level[0][0]];
        
        this.getInit();
        for (var i = 1; i < this.costsToEquip.length; i++) {
            this.costsToEquip[i] = this.costsToEquip[i - 1] * this.costGrowth;
            this.costsToEquip[i] = this.costsToEquip[i].toFixed(2);
            this.costsToEquip[i] *= 1.0;
        }
        this.currentCost = this.costsToEquip[0];
    };this.getCost();
    
    this.p = [146, 102 + this.id * 28];
    this.wh = [270, 26];
    
    this.miaCheck = function() {
        return mia([(this.p[0] - this.wh[0]/2), 
        this.p[1] - this.wh[1] / 2, this.wh[0], this.wh[1]]);
    };
    
    this.drawUnequiped = function() {
        fill(17, 214, 83);
        rect(0, 0, this.wh[0], this.wh[1]);
        textAlign(LEFT, CENTER);
        fill(0, 0, 0);
        text(this.name, -131, 0);
        textAlign(RIGHT, CENTER);
        text(this.currentCost + " TB To Equip", 129, 0);
        
        rst();
    };
    this.drawEquiped = function() {
        fill(7, 117, 45);
        rect(0, 0, this.wh[0], this.wh[1]);
        textAlign(LEFT, CENTER);
        fill(255, 251, 0);
        text(this.name, -131, 0);
        text(this.currentCost + " TB", 76, 0);
        
        rst();
    };
    
    this.draw = function() {
        pushMatrix();
        translate(this.p[0], this.p[1]);
        
        if (this.equipped) {
            this.drawEquiped();
        } else {
            this.drawUnequiped();
        }
        
        
        popMatrix();
    };
    
    this.run = function() {
        if (this.unlocked) {
            this.draw();
        }
    };
};
for (var i = 0; i < 11; i++) {
    programsArr.push(new programFunction(i));
}

var bg = 0;
var makeBG = function() {
    var make2dArray =function(cols, rows) {
    var arr = new Array(cols);
    for (var i = 0; i < arr.length; i++) {
        arr[i] = new Array(rows);
    }
    return arr;
};
textAlign(CENTER, CENTER); rectMode(CENTER);
var xOff = 5;
var yOff = 5;
var cellWidth = 15;
var cols = 40;
var rows = 40;
var grid = make2dArray(cols, rows);

var cell = function(x, y, w, i, j) {
    this.x = x; this.y = y; this.w = w; this.i = i; this.j = j;
    this.type = floor(random(0, 5));
    this.C1 = color(0, 0, 0);
    this.draw = function() {
        strokeWeight(2);
        if (this.type === 0) {
            stroke(this.C1);
            line(this.x - this.w/2, this.y - this.w/2, this.x + this.w/2, this.y + this.w/2);
        } else if (this.type === 1){
            stroke(this.C1);
            line(this.x + this.w/2, this.y - this.w/2, this.x - this.w/2, this.y + this.w/2);
        } else if (this.type === 2){
            fill(191, 191, 191);
            noStroke();
            ellipse(this.x + this.w/2, this.y - this.w/2, 5, 5);
        } else if (this.type === 3){
            stroke(196, 188, 32);
            strokeWeight(2);
            line(this.x - this.w/2, this.y - this.w/2, this.x + this.w/2, this.y + this.w/2);
            //line(this.x + this.w/2, this.y - this.w/2, this.x - this.w/2, this.y + this.w/2);
        } else if (this.type === 4){
            stroke(196, 188, 32);
            strokeWeight(2);
            line(this.x + this.w/2, this.y - this.w/2, this.x - this.w/2, this.y + this.w/2);
        }
    };
};
for (var i = 0; i < cols; i++) {
    for (var j = 0; j < rows; j++) {
        grid[i][j] = new cell(xOff + i * cellWidth, yOff + j * cellWidth, cellWidth, i, j);
    }
}
    
    
    
    background(19, 120, 24);
    for (var i = 0; i < cols; i++) {
        for (var j = 0; j < rows; j++) {
            grid[i][j].draw();
        }
    }
    bg = get(0, 0, 400, 400);
};

var colors = [color(0, 0, 0), color(19, 69, 19), color(104, 242, 89), color(14, 153, 56)];

var vt = function(x, y) {
    pushMatrix();
    translate(x, y);
    beginShape();
    vertex(80, 200);
    vertex(100, 180);
    vertex(300, 180);
    vertex(320, 200);
    vertex(320, 250);
    vertex(300, 270);
    vertex(100, 270);
    vertex(80, 250);
    endShape();
    popMatrix();
};


var sceneNames = ["0Title", "1Info", "2Shop", "3ProgEquip", "4Research", "5Missions", "6Email", "7Sell Files", "8Repair"];

var scenes = [];

var scene = function(arr) {
    this.arr = arr;
    this.infoDrawn = false;
    this.infoDrawn = true;
    this.titleDraw = function() {
        if (bg === 0) {
        makeBG();
    }
    image(bg, 0, 0);
    fill(19, 214, 91);
    vt(100, -157);
    textSize(70);
    for (var i in colors) {
        fill(colors[i]);
        text("Decker", width/2 - i, 64 - i * 2);
    }
    noStroke();
    fill(75, 166, 76);
    vt(100, 105);
    
    fill(227, 227, 227);
    ellipse(193, 300, 5, 5);
    ellipse(406, 300, 5, 5);
    ellipse(193, 355, 5, 5);
    ellipse(406, 355, 5, 5);
    rst();
    textSize(20);
    fill(255);
    text("Click To Start", 300, 329);
    
    };
    this.shopDraw = function() {
        background(0, 0, 0);
        you.drawSpecs(90, 140);
        you.drawSpecsUpgrade(210, 140);
        you.drawMoney(92, 47);
        you.drawCpu();
        you.drawRam();
        you.drawHD();
        you.drawSceneControl(365, 48);
    };
    this.infoDraw = function() {
        background(4, 94, 26);
        fill(255, 255, 255);
        text("This is a recreation of a game that never got the recognition it deserved. ", 300, 30);
    };
    this.emailDraw = function() {
        background(0, 0, 0);
        you.drawSceneControl(365, 48);
        emailSystem.run();
        if (!this.infoDrawn) {
            this.infoDraw();
        }
    };
    this.progEquipDraw = function() {
        background(0, 0, 0);
        you.drawSceneControl(365, 48);
        progEquipSpecs();
        for (var i = 0; i < programsArr.length; i++) {
            programsArr[i].run();
        }
        
        
    };
    
    this.missionsDraw = function() {
        background(4, 71, 12);
        Charlie.run();
        
    };
    
    this.draw = function() {
        background(4, 71, 12);
    };
    this.getArr = function() {
        if (this.arr[0] === 0) {
            if (this.arr[1] === 0) {
                this.draw = this.titleDraw;
            }
        } else if (this.arr[0] === 1) {
            if (this.arr[1] === 0) {
                this.draw = this.emailDraw;
            }
        } else if (this.arr[0] === 2) {
            if (this.arr[1] === 0) {
                this.draw = this.shopDraw;
            }
        } else if (this.arr[0] === 3) {
            if (this.arr[1] === 0) {
                this.draw = this.progEquipDraw;
            }
        } else if (this.arr[0] === 4) {
            if (this.arr[1] === 0) {
                //this.draw = this.progEquipDraw;
            }
        } else if (this.arr[0] === 5) {
            if (this.arr[1] === 0) {
                this.draw = this.missionsDraw;
            }
        }
    }; this.getArr();
    this.run = function() {
        this.draw();
    };
};

var title = new scene([0, 0]);
var email = new scene([1, 0]);
var shop = new scene([2, 0]);
var progEquip = new scene([3, 0]);

var researchScene = new scene([4, 0]);
var missionScene = new scene([5, 0]);



scenes.push(title);
scenes.push(email);
scenes.push(shop);
scenes.push(progEquip);
scenes.push(researchScene);
scenes.push(missionScene);



var runScene = function() {
    sceneControls = false;
    for (var i = 0; i < scenes.length; i ++) {
        if (scenes[i].arr[0] === currentScene[0] && scenes[i].arr[1] === currentScene[1]) {
            scenes[i].run();
        }
    }
};

draw = function() {
    runScene();
};
var programEquipper = function() {
    for (var i = 0; i < programsArr.length; i++) {
        if (programsArr[i].miaCheck()) {
            var avail = you.totalRam - you.equipmentWeight;
            var required = programsArr[i].currentCost;
            
            if (!programsArr[i].equipped) {
            if (avail >= required) {
                you.equipmentWeight += programsArr[i].currentCost;
                programsArr[i].equipped = !programsArr[i].equipped;
            }
            } else {
                you.equipmentWeight -= programsArr[i].currentCost;
                programsArr[i].equipped = !programsArr[i].equipped;
            }
        }
    }
};
var locationsCheckFunction = function() {
    if (sceneControls) {
    if (mia([170, 15, 80, 16])) {
            println("127.0.0.1");
        } else if (mia([170, 35, 80, 16])) {
            currentScene[0] = 3;
            currentScene[1] = 0;
        } else if (mia([170, 65, 80, 16])) {
            currentScene[0] = 5;
            currentScene[1] = 0;
        } else if (mia([330, 15, 80, 16])) {
            currentScene[0] = 2;
            currentScene[1] = 0;
        } else if (mia([330, 35, 80, 16])) {
            println(4);
        } else if (mia([330, 65, 80, 16])) {
            currentScene[0] = 1;
            currentScene[1] = 0;
        } else if (mia([490, 15, 80, 16])) {
            println(6);
        } else if (mia([490, 35, 80, 16])) {
            println(7);
        } else if (mia([490, 65, 80, 16])) {
            //println(8);
        }
    }
};
mouseClicked = function() {
    if (currentScene[0] === 0 && currentScene[1] === 0) {
        currentScene[0] = 1;
        
    } else if (currentScene[0] === 1 && currentScene[1] === 0) {
        if (!email.infoDrawn) {
            email.infoDrawn = true;
        } else {
            locationsCheckFunction();
            
        }
    } else if (currentScene[0] === 2 && currentScene[1] === 0) {
        if (mia([247, 167, 20, 20])) {
            you.updateMb();
        }
        for (var i = 0; i < cpuArr.length; i++) {
            if (cpuArr[i].miaCheck()) {
                var nextAmount = cpuArr[i].costs[1 + cpuArr[i].level[0]];
                if (you.money >= nextAmount) {
                    cpuArr[i].upgrade(you.money);
                    you.money -= nextAmount;
                }
            }
        }
        
        for (var i = 0; i < ramArr.length; i++) {
            if (ramArr[i].miaCheck()) {
                var nextAmount = ramArr[i].costs[1 + ramArr[i].level[0]];
                if (you.money >= nextAmount) {
                    ramArr[i].upgrade(you.money);
                    you.money -= nextAmount;
                }
            }
        }
        
        for (var i = 0; i < HDArr.length; i++) {
            if (HDArr[i].miaCheck()) {
                var nextAmount = HDArr[i].costs[1 + HDArr[i].level[0]];
                if (you.money >= nextAmount) {
                    HDArr[i].upgrade(you.money);
                    you.money -= nextAmount;
                }
            }
        }
        
        locationsCheckFunction();
    } else if (currentScene[0] === 3 && currentScene[1] === 0) {
        locationsCheckFunction();
        programEquipper();
    }
};



















































































