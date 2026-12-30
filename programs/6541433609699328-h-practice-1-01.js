
rectMode(CENTER);

var cleric = function() {this.recoverMana = function() {};};
var you = new cleric();
var scene = 3;

var party = [];
var runArr = function(arr) {
    for (var i = 0; i < arr.length; i++) {
        arr[i].run();
    }
};
var characterType = function(type) {
    this.i = party.length;
    this.characterType = type;
    this.closeCombat = false;
    this.tank = false;
    this.p = [85, 360 - this.i * 35, 200, 30];
    this.dead = false;
    this.hp = [20, 20];
    this.dps = [0, 200, 2, 2];
    this.shield = [5, 100];
    this.armor = 0;
    this.discription = "";
    this.takeDamage = function(amount) {
        var totalDamage = amount;
        if (this.shield[0] > 0) {
            if (this.shield[0] > totalDamage) {
                this.shield[0] -= totalDamage;
            } else {
                var difference = totalDamage - this.shield[0];
                //println(difference);
                totalDamage -= this.shield[0];
                this.shield[0] = 0;
                this.hp[0] -= totalDamage;
            }
        } else {
            this.hp[0] -= amount;
        }
        
        if (this.hp[0] <= 0) {
            this.dead = true;
            this.hp[0] = 0;
            var allDead = true;
            for (var i = 0; i < party.length; i++) {
                if (!party[i].dead) {
                    allDead = false;
                }
            }
            if (allDead) {
                println("Game Over");
            }
        }
        
    };
    this.mouseIn = function() {
        var t = [mouseX, mouseY];
        return !this.dead && t[0] > this.p[0] && t[1] > this.p[1] &&
        t[0] < this.p[0] + this.p[2] && t[1] < this.p[1] + this.p[3];
    };
    
    this.draw = function() {
        rectMode(CORNER);
        pushMatrix();
        stroke(0, 0, 0);
        translate(this.p[0], this.p[1]);
        fill(255, 255, 255);
        rect(0, 0, this.p[2], this.p[3]);
        
        fill(255, 0, 0);
        rect(0, 0, this.hp[0] / this.hp[1] * this.p[2], this.p[3]);
        
        fill(255, 238, 0, 220);
        rect(0, 0, this.shield[0] / this.shield[1] * this.p[2], this.p[3]);
        
        textAlign(LEFT, TOP);
        fill(0, 0, 0);
        text(this.characterType, 5, 9);
        
        textAlign(RIGHT, TOP);
        fill(0, 0, 0);
        text(this.hp[0] + " / " + this.hp[1] + " hp", this.p[2] - 5, 9);
        
        if (this.mouseIn()) {
            fill(255, 255, 255, 40);
            rect(0, 0, this.p[2], this.p[3]);
        }
        
        
        popMatrix();
        rectMode(CENTER);
    };
    this.getWarriorType = function() {
        this.tank = true;
        this.hp[0] = 40;
        this.hp[1] = 40;
        this.armor = 2;
        this.discription = "";
    };
    this.getRangerType = function() {
        this.dps = [0, 200, 3, 3];
        this.armor = 0;
        this.discription = "";
    };
    this.getBarbarianType = function() {
        this.dps = [0, 200, 3, 4];
        this.closeCombat = true;
        this.hp[0] = 30;
        this.hp[1] = 30;
        this.armor = 1;
        this.discription = "";
    };
    this.getType = function() {
        switch(this.characterType) {
            case "Warrior" : this.getWarriorType(); break;
            case "Ranger" : this.getRangerType(); break;
            case "Barbarian" : this.getBarbarianType(); break;
        }
    };
    this.getType();
    
    
    
    this.run = function() {
        this.draw();
    };
};

party.push(new characterType("Warrior"));
party.push(new characterType("Ranger"));
party.push(new characterType("Barbarian"));


var cleric = function() {
    this.spellSelection = 1;
    
    this.healingBonus = 0;
    this.level = 1;
    this.mana = [4, 4, 1, 500, 500];
    this.unlocked = 4;
    this.casting = false;
    this.costs = [3, 1, 2];
    this.healingScalar = 1;
    this.overHealing = 0;
    this.notEnoughManas = 0;
    
    this.spells = [
        ["Cure Light Wounds", "Heals for (2 + your healing bonus) + (your level * 2)", 0, 300],
        
        ["Healing Hands", "Heals for (2 + your healing bonus) + (your level * 2)", false, 0, 300, "Target Player"],
        ];
    this.manaBubbles = [];
    
    this.keyCheck = function() {
        if (keyCode >= 49 && keyCode <= 56) {
            if (keyCode < 49 + this.unlocked) {
                this.spellSelection = (keyCode - 48);
            } else {
                println("Not set up yet");
            }
        }
    };
    
    this.manaBubble = function() {
        this.x = 27;
        this.y = 50;
        this.s = floor(random(4, 8));
        this.dead = false;
        this.stage = 0;
        
        this.stage0 = function() {
            if (this.y > -92) {
                this.y --;
            } else {
                this.stage = 1;
            }
        };
        this.stage1 = function() {
            if (this.x > 5) {
                this.x --;
            } else {
                this.stage = 2;
            }
        };
        this.stage2 = function() {
            if (this.y < 29) {
                this.y ++;
            } else {
                this.stage = 3;
            }
        };
        this.stage3 = function() {
            if (this.x > -30) {
                this.x --;
            } else {
                this.dead = true;
                you.recoverMana();
            }
        };
        
        
        
        
        this.draw = function() {
            pushMatrix();
            translate(this.x, this.y);
            fill(32, 211, 214);
            ellipse(0, 0, this.s, this.s);
            popMatrix();
        };
        this.update = function() {
            switch(this.stage) {
                case 0 : this.stage0(); break;
                case 1 : this.stage1(); break;
                case 2 : this.stage2(); break;
                case 3 : this.stage3(); break;
            }
        };
        this.run = function() {
            this.draw();
            this.update();
        };
    };
    
    this.recoverMana = function() {
        this.mana[0] = min(this.mana[1], this.mana[0]+1);
        
    };
    this.drawCastBar = function(value) {
        pushMatrix();
        translate(187, 30);
        fill(0, 0, 0);
        text("Cast Bar", 75, -20);
        fill(255, 255, 255);
        rect(0, 0, 100, 14);
        fill(0, 0, 0);
        rect(0, 0, 100 * value, 14);
        popMatrix();
    };
    this.bubbleGenerator = function() {
        
        var temp = floor(random(max(1, this.mana[2]/2), this.mana[2]));
        
        this.mana[3] += temp;
        
        if (this.mana[0] < this.mana[1] && this.mana[3] >= this.mana[4]) {
            this.manaBubbles.push(new this.manaBubble());
            this.mana[3] = 0;
        }
    };
    this.runBubbles = function() {
        for (var i = this.manaBubbles.length-1; i >= 0; i--) {
            this.manaBubbles[i].run();
            if (this.manaBubbles[i].dead) {
                this.manaBubbles.splice(i, 1);
            }
        }
        this.bubbleGenerator();
    };
    this.manaCheckCast = function(value) {
        if (this.mana[0] >= value) {
            this.mana[0] -= value;
            return true;
        } else {
            this.notEnoughManas++;
        }
    };
    
    this.cureLightWounds = function(player) {
    if (this.spells[0][2] === 0 && this.casting === false) {
        if (this.manaCheckCast(this.costs[0])) {
            this.spells[0][2] = this.spells[0][3];
            var healAmount = this.healingBonus + 2 + this.level * (2 * this.healingScalar);
            player.hp[0] += healAmount;
            if (player.hp[0] > player.hp[1]) {
                this.overHealing += player.hp[0] - player.hp[1];
                player.hp[0] = player.hp[1];
            }
        }
    }
    };
    this.healingHands = function(player) {
    if (this.spells[1][2] === false && this.casting === false) {
        if (this.manaCheckCast(this.costs[1])) {
            this.casting = true;
            this.spells[1][2] = true;
            this.spells[1][5] = player;
        }
    }
    };
    this.healingHandsActivate = function() {
        if (!this.spells[1][5].dead) {
        var healAmount = this.healingBonus + 2 + this.level * (2 * this.healingScalar);
            this.spells[1][5].hp[0] += healAmount;
            if (this.spells[1][5].hp[0] > this.spells[1][5].hp[1]) {
                this.overHealing += this.spells[1][5].hp[0] - this.spells[1][5].hp[1];
                this.spells[1][5].hp[0] = this.spells[1][5].hp[1];
            }
        }
    };
    this.spells.push(this.cureLightWounds);
    this.spells.push(this.healingHands);
    this.recoverSpells = function() {
        rectMode(CORNER);
        fill(0, 0, 0);
            rect(13, 42, 35, (this.spells[0][2] / this.spells[0][3]) * -33);
        if (this.spells[0][2] >= 0) {
            
            this.spells[0][2]--;
            if (this.spells[0][2] < 0) {
                this.spells[0][2] = 0;
            }
        }
        if (this.spells[1][2]) {
            var temp = this.spells[1][3] / this.spells[1][4];
            this.drawCastBar(temp);
            if (this.spells[1][3] < this.spells[1][4]) {
                this.spells[1][3]++;
            } else {
                this.healingHandsActivate();
                this.spells[1][3] = 0;
                this.spells[1][2] = false;
                this.casting = false;
            }
        }
        rectMode(CENTER);
    };
    
    this.drawCureLightWounds = function(x, y) {
        pushMatrix();
        translate(x, y);
        fill(255, 255, 255);
        rect(0, 0, 35,35);
        popMatrix();
    };
    
    this.drawHealingHands = function(x, y) {
        pushMatrix();
        translate(x, y);
        fill(255, 255, 255);
        rect(0, 0, 35,35);
        popMatrix();
    };
    
    
    this.drawSpells = function(x, y) {
        pushMatrix();
        translate(x, y);
        fill(255, 0, 0);
        rect(0, 0, 280, 80);
        
        
        this.drawCureLightWounds(-120, -20);
        if (this.unlocked > 1) {
            this.drawHealingHands(-120, 19);
        }
        
        
        
        noFill();
        strokeWeight(3);
        stroke(87, 207, 117);
        if (this.spellSelection === 1) {
            rect(-120, -20, 35, 35);
        } else if (this.spellSelection === 2) {
            rect(-120, 20, 35, 35);
        }
        
        
        stroke(0, 0, 0);
        strokeWeight(1);
        
        popMatrix();
    };
    this.spellBar = function() {
        this.drawSpells(150, 45);
        this.recoverSpells();
    };
    this.manaBar = function() {
        pushMatrix();
        translate(349, 130);
        fill(212, 110, 26);
        
        
        
        rectMode(CORNER);
        rect(-50, -125, 95, 385);
        fill(255, 255, 255);
        rect(-45, -100, 20, 135);
        
        fill(27, 187, 212);
        rect(-45, 35, 20, (this.mana[0] / this.mana[1]) * -135);
        textAlign(CENTER);
        fill(0, 0, 0);
        text("M\na\nn\na\n\n" + this.mana[0] + "\n/\n" + this.mana[1], -10, -88);
        
        text("Over Healing", 0, 120);
        
        text(this.overHealing, 0, 140);
        
        
        
        text("No Mana", 0, 160);
        
        text(this.notEnoughManas, 0, 180);
        
        
        rectMode(CENTER);
        fill(0, 26, 255);
        noStroke();
        rect(-18, 30, 33, 10);
        rect(4, -35, 10, 140);
        
        rect(15, -94, 33, 25);
        rect(27, -23, 10, 134);
        
        fill(255, 255, 255);
        rect(0, 73, 77, 64);
        
        fill(11, 11, 158);
        rect(0, 84, 77, 41);
        this.runBubbles();
        
        fill(9, 8, 84);
        rect(26, 65, 15, 48);
        
        popMatrix();
    };
    this.castSpell = function(player) {
        switch(this.spellSelection) {
            case 1: this.cureLightWounds(player); break;
            case 2: this.healingHands(player); break;
        }
        
    };
    this.run = function() {
        this.spellBar();
        this.manaBar();
    };
};
var you = new cleric();

var opponents = function() {
    this.enemies = [];
    this.completionReward = [];
    this.scenario = 0;
    
    this.enemy = function(name, position) {
        this.p = position;
        this.type = name;
        this.w = 50;
        this.dead = false;
        this.effectNames = ["", "", "", "", ""];
        this.effects = [false, false, false, false, false];
        this.attackTimer = [0, 100];
        this.hp = [200, 200];
        
        // settings
        this.fixedInfo = false;
        
        this.effect0 = function() {
            fill(255, 0, 0);
            rect(0, 27, 20, 17);
        };
        this.effect1 = function() {
            fill(0, 0, 0);
            rect(20, 27, 20, 17);
        };
        this.effect2 = function() {
            fill(0, 55, 255);
            rect(40, 27, 20, 17);
        };
        this.effect3 = function() {
            fill(255, 230, 0);
            rect(60, 27, 20, 17);
        };
        this.effect4 = function() {
            fill(0, 255, 251);
            rect(80, 27, 20, 17);
        };
        
        
        
        this.drawHp = function() {
            fill(255, 0, 0);
            text("HP", 14, 54);
            text(this.hp[0] + " / " + this.hp[1], 68, 54);
        };
        this.drawEffects = function() {
            if (this.effects[0]) {
                this.effect0();
            }
            if (this.effects[1]) {
                this.effect1();
            }
            if (this.effects[2]) {
                this.effect2();
            }
            if (this.effects[3]) {
                this.effect3();
            }
            if (this.effects[4]) {
                this.effect4();
            }
        };
        this.takeDamage = function(amount) {
        
        };
        this.trainingDummyIcon = function() {
            var m = [mouseX, mouseY];
            pushMatrix();
            fill(255, 255, 255);
            rect(0, 0, this.w, this.w);
            popMatrix();
        };
        this.trainingDummyInfo = function(m) {
            if (this.fixedInfo) {
                m = [190, 6];
            }
            pushMatrix();
            translate(m[0], m[1]);
            fill(0, 0, 0);
            rect(-1, 0, 103, 100);
            fill(255, 255, 255);
            rect(5, 7, 90, 17);
            //rect(5, 27, 90, 17);
            rect(5, 47, 90, 17);
            textAlign(CENTER, CENTER);
            fill(255, 0, 0);
            textSize(10);
            text("Training Dummy", 50, 14);
            this.drawEffects();
            this.drawHp();
            popMatrix();
        };
        this.trainingDummyAttack = function() {
            
            var attackTypes = [["Regular Attack", 0.5]];
            var att = random(1);
            var attackType = 0;
            for (var i = attackTypes.length-1; i >= 0; i--) {
                if (att < attackTypes[i][1]) {
                    attackType = i;
                }
            }
            
            var validTargets = [];
            for (var i = 0; i < party.length; i++) {
                if (!party[i].dead) {
                    validTargets.push(i);
                }
            }
            
            var target = "Warrior";
            
            if (attackType === 0) {
                
                
                var attackDamage = floor(random(1, 14));
                
                
                if (validTargets.length > 2) {
                    var r = random(1);
                    if (r < 0.35) {
                        target = "Barbarian";
                        if (r < 0.15) {
                            target = "Ranger";
                        }
                    }
                    // all alive
                } else if (validTargets.length > 1) {
                    if (validTargets[0] === 0) {
                        if (validTargets[1] === 1) {
                            // tank and ranger
                            var r = random(1);
                            if (r < 0.30) {
                                target = "Ranger";
                            }
                            
                            
                        } else if (validTargets[1] === 2) {
                            // tank and barbarian
                            var r = random(1);
                            if (r < 0.35) {
                                target = "Barbarian";
                            }
                        }
                    } else if (validTargets[0] === 1) {
                        // barbarian and ranger
                        target = "Barbarian";
                        var r = random(1);
                        if (r < 0.45) {
                            target = "Ranger";
                        }
                        
                    }
                } else {
                    if (validTargets[0] === 0) {
                        // tank only
                        target = "Warrior";
                    } else if (validTargets[0] === 1) {
                        // ranger only
                        target = "Ranger";
                    } else if (validTargets[0] === 2) {
                        // barbarian only
                        target = "Barbaian";
                    }
                }
                
                
                if (target === "Warrior") {
                    party[0].takeDamage(attackDamage);
                } else if (target === "Ranger") {
                    party[1].takeDamage(attackDamage);
                } else if (target === "Barbarian") {
                    party[2].takeDamage(attackDamage);
                }
                
                
                
                
            } else if (attackType === 1) {
                //println("second attack");
            } else if (attackType === 2) {
                //println("third attack");
            } else {
                println("You messed up.");
            }
            
            
            
        };
        
        this.setArr = function(arr) {
            
        };
        this.drawIcon = function() {};
        this.infoWindow = function() {};
        this.doAttack = function() {};
        this.runAttack = function() {
            this.attackTimer[0]++;
            if (this.attackTimer[0] >= this.attackTimer[1]) {
                this.attackTimer[0] = 0;
                this.doAttack();
            }
        };
        this.getType = function() {
            if (this.type === "Training Dummy") {
                this.setArr([]);
                this.drawIcon = this.trainingDummyIcon;
                this.infoWindow = this.trainingDummyInfo;
                this.doAttack = this.trainingDummyAttack;
            }
        };
        this.getType();
        this.mouseIn = function(m) {
            if (m[0] > this.p[0] && m[0] < this.p[0] + this.w) {
                if (m[1] > this.p[1] && m[1] < this.p[1] + this.w) {
                    return true;
                }
            }
        };
        this.draw = function() {
            pushMatrix();
            translate(this.p[0], this.p[1]);
            this.drawIcon();
            popMatrix();
            if (this.mouseIn([mouseX, mouseY]) === true) {
                this.infoWindow([mouseX + 20, mouseY + -20]);
            }
            
        };
        
        this.run = function() {
            this.draw();
            this.runAttack();
        };
    };
    this.addBad = function(name, position) {
        this.enemies.push(new this.enemy(name, position));
    };
    this.scenario0 = function() {
        for (var i = 0; i < 4; i++) {
            for (var j = 0; j < 3; j++) {
                //this.addBad("Training Dummy", [35 + i * 76, 133 + j * 55]);
            }
        }
        
        this.addBad("Training Dummy", [155, 188]);
    };
    
    this.loadScenario = function(value) {
        switch(value) {
            case 0: this.scenario0(); break;
        }
    };
    this.loadScenario(0);
    
    this.runBaddies = function() {
        rectMode(CORNER);
        for (var i = this.enemies.length-1; i >= 0; i--) {
            this.enemies[i].run();
            if (this.enemies[i].dead === true) {
                this.enemies.splice(i, 1);
            }
        }
        rectMode(CENTER);
    };
    
    
    this.run = function() {
        
        this.runBaddies();
    };
};
var opponent = new opponents();

var battleScene = function() {
    textSize(12);
    textAlign(CENTER, CENTER);
    background(148, 5, 5);
    runArr(party);
    you.run();
    opponent.run();
};


var displayInfo = function() {
    this.charInfoSelected = 2;
    
    this.warriorImg = function() {
        fill(255, 0, 0);
        textSize(20);
        text("Insert Warrior Image Here", 87, 135);
    };
    this.rangerImg = function() {
        fill(255, 0, 0);
        textSize(20);
        text("Insert Ranger Image Here", 87, 135);
    };
    this.barbarianImg = function() {
        fill(255, 0, 0);
        textSize(20);
        text("Insert Barbarian Image Here", 87, 135);
    };
    
    
    
    this.bg = function() {
        background(148, 5, 5);
        fill(255, 255, 255);
        rect(200, 20, 200, 30);
        rect(200, 135, 300, 175);
        rect(200, 310, 375, 150);
        fill(0, 255, 55);
        rect(355, 20, 70, 30);
        fill(255, 149, 0);
        rect(50, 20, 70, 30);
    };
    
    
    this.warriorInfo = function() {
        this.warriorImg();
        fill(0, 0, 0);
        textSize(20);
        text("Warrior", 166, 28);
        //ellipse(200, 28, 4, 4);
        rect(200, 31, 100, 2);
        
        fill(255, 0, 0);
        textSize(15);
        text("The warrior is a basic tank, capable of taking the majority of the damage. Their armor and health is much higher, and their damage is lower. Tanks keep the rest of the party from taking damage as often.", 26, 244, 350, 400);
        
    };
    this.rangerInfo = function() {
        this.rangerImg();
        fill(0, 0, 0);
        textSize(20);
        text("Ranger", 170, 28);
        //ellipse(200, 28, 4, 4);
        rect(200, 31, 100, 2);
        
        fill(255, 0, 0);
        textSize(15);
        text("The ranger is a ranged damage dealer They don't take damage as often and are somewhat squishy when engaged in direct combat. They make up for this dealing more damage than the tank.", 26, 244, 350, 400);
    };
    this.barbarianInfo = function() {
        this.barbarianImg();
        
        fill(0, 0, 0);
        textSize(20);
        text("Barbarian", 155, 28);
        //ellipse(200, 28, 4, 4);
        rect(200, 31, 100, 2);
        fill(255, 0, 0);
        textSize(15);
        text("The barbarian is a close ranged dps(damage per second). They have a small amount of toughness and they have excellent damage. Their weakness is that being close range they will take damage somewhat often, even with the tank doing their best.", 26, 244, 350, 400);
    };
    
    this.drawInfo = function() {
        textAlign(LEFT, BOTTOM);
        switch(this.charInfoSelected) {
            case 0 : this.warriorInfo(); break;
            case 1 : this.rangerInfo(); break;
            case 2 : this.barbarianInfo(); break;
        }
        textAlign(CENTER, CENTER);
    };
    this.run = function() {
        this.bg();
        this.drawInfo();
        
    };
};
var infoScene = new displayInfo();





var spellInfo = function() {
    this.charInfoSelected = 2;
    
    this.warriorImg = function() {
        fill(255, 0, 0);
        textSize(20);
        text("Insert Warrior Image Here", 87, 135);
    };
    this.rangerImg = function() {
        fill(255, 0, 0);
        textSize(20);
        text("Insert Ranger Image Here", 87, 135);
    };
    this.barbarianImg = function() {
        fill(255, 0, 0);
        textSize(20);
        text("Insert Barbarian Image Here", 87, 135);
    };
    
    
    
    this.bg = function() {
        background(148, 5, 5);
        fill(255, 255, 255);
        rect(200, 20, 200, 30);
        rect(200, 135, 300, 175);
        rect(200, 310, 375, 150);
        fill(0, 255, 55);
        rect(355, 20, 70, 30);
        fill(255, 149, 0);
        rect(50, 20, 70, 30);
    };
    
    
    this.warriorInfo = function() {
        this.warriorImg();
        fill(0, 0, 0);
        textSize(20);
        text("Warrior", 166, 28);
        //ellipse(200, 28, 4, 4);
        rect(200, 31, 100, 2);
        
        fill(255, 0, 0);
        textSize(15);
        text("The warrior is a basic tank, capable of taking the majority of the damage. Their armor and health is much higher, and their damage is lower. Tanks keep the rest of the party from taking damage as often.", 26, 244, 350, 400);
        
    };
    this.rangerInfo = function() {
        this.rangerImg();
        fill(0, 0, 0);
        textSize(20);
        text("Ranger", 170, 28);
        //ellipse(200, 28, 4, 4);
        rect(200, 31, 100, 2);
        
        fill(255, 0, 0);
        textSize(15);
        text("The ranger is a ranged damage dealer They don't take damage as often and are somewhat squishy when engaged in direct combat. They make up for this dealing more damage than the tank.", 26, 244, 350, 400);
    };
    this.barbarianInfo = function() {
        this.barbarianImg();
        
        fill(0, 0, 0);
        textSize(20);
        text("Barbarian", 155, 28);
        //ellipse(200, 28, 4, 4);
        rect(200, 31, 100, 2);
        fill(255, 0, 0);
        textSize(15);
        text("The barbarian is a close ranged dps(damage per second). They have a small amount of toughness and they have excellent damage. Their weakness is that being close range they will take damage somewhat often, even with the tank doing their best.", 26, 244, 350, 400);
    };
    
    this.drawInfo = function() {
        textAlign(LEFT, BOTTOM);
        switch(this.charInfoSelected) {
            case 0 : this.warriorInfo(); break;
            case 1 : this.rangerInfo(); break;
            case 2 : this.barbarianInfo(); break;
        }
        textAlign(CENTER, CENTER);
    };
    this.run = function() {
        this.bg();
        this.drawInfo();
        
    };
};
var spellinfoScene = new spellInfo();


draw = function() {
    if (scene === 0) {
        
    } else if (scene === 1) {
        infoScene.run();
    } else if (scene === 2) {
        spellinfoScene.run();
    } else if (scene === 3) {
        battleScene();
    }
};

mouseClicked = function() {
    //println(mouseX + " / " + mouseY);
    if (scene === 0) {
        
    } else if (scene === 1) {
        if (mouseButton === LEFT) {
            if (mouseX > 320 && mouseY > 4 && mouseX < 390 && mouseY < 35) {
                infoScene.charInfoSelected += 1;
                if (infoScene.charInfoSelected > 2) {
                    infoScene.charInfoSelected = 0;
                }
            } else if (mouseX > 15 && mouseY > 4 && mouseX < 85 && mouseY < 35) {
                infoScene.charInfoSelected -= 1;
                if (infoScene.charInfoSelected < 0) {
                    infoScene.charInfoSelected = 2;
                }
            }
        } else if (mouseButton === RIGHT) {
            scene = 2; // set up the spell info page
            scene = 3;
        }
    } else if (scene === 2) {
        
    } else if (scene === 3) {
        for (var i = 0; i < party.length; i++) {
            if (party[i].mouseIn()) {
                you.castSpell(party[i]);
            }
        }
    }
};

keyPressed = function() {
    you.keyCheck();
};



