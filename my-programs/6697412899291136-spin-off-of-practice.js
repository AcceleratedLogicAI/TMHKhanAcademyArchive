// buttons to add






var rst = function() {
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    textSize(12);
}; rst();
var allArr = function(arr) {
    for (var i = 0; i < arr.length; i++) {
        if (!arr[i]) {return false;}
    }
    return true;
};
var mouseWithin = function(x0, y0, x1, y1) {
    return mouseX > x0 && mouseY > y0 && mouseX < x1 && mouseY < y1;};
var money = 0;
var spinTypesUnlocked = 5;
var spinnersUnlocked = 0;
var multiplier = 1;
var autoSpins = [0, 0, 1];

var news;
var scenes = ["Title", "Spinners", "Store"];
var scene = 1;
var losesInARow = 0;
var buttons = [];
var shopButtons = [];
var button = function() {};
var drawButtons = function() {
    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].scene === scene) {
            buttons[i].run();
        }
    }
};
var onClickButtons = function() {
    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].scene === scene) {
            if (buttons[i].mouseIn()) {
                buttons[i].onClick();
            }
        }
    }
};
var drawShopButtons = function() {
    for (var i = 0; i < shopButtons.length; i++) {
        if (shopButtons[i].scene === scene) {
            shopButtons[i].run();
        }
    }
};
{
    var drawAutoSpin = function(x, y) {
        stroke(194, 194, 194);
        pushMatrix();
        translate(x, y);
        fill(209, 209, 209);
        rect(0, 0, 100, 60);
        fill(0, 0, 0);
        text("AutoSpins\n" + autoSpins[0] + " / " + autoSpins[1], 0, 0);
        popMatrix();
    };
    var addAutoSpins = function() {
        autoSpins[0] += autoSpins[2];
        if (autoSpins[0] > autoSpins[1]) {
            autoSpins[0] = autoSpins[1];
        }
    };
} // draw autoSpin

{
    var moneyMessages = [];
    var moneyMessage = function(message) {
        this.p = [0, 45];
        this.message = message;
        this.dead = false;
        this.speed = 1;
        this.draw = function() {
            pushMatrix();
            translate(this.p[0], this.p[1]);
            text(this.message, 0, 0);
            popMatrix();
        };
        this.update = function() {
            this.p[1] -= this.speed;
            if (this.p[1] <= -15) {
                this.dead = true;
            }
        };
        this.run = function() {
            this.draw();
            this.update();
        };
    };
    var aMM = function(message) {
        moneyMessages.push(new moneyMessage(message));
    };
    var runMoneyMessages = function() {
        for (var i = moneyMessages.length-1; i >= 0; i--) {
            moneyMessages[i].run();
            if (moneyMessages[i].dead) {
                moneyMessages.splice(i, 1);
            }
        }
    };
    var drawMoney = function(x, y, s) {
        stroke(255, 255, 255);
        pushMatrix();
        translate(x, y);
        scale(s);
        fill(176, 176, 176);
        rect(0, 0, 160, 60, 5);
        fill(0, 0, 0);
        textSize(12);
        text("Money $ " + money, 0, -15);
        if (multiplier > 1) {
            text("Multiplier " + multiplier + " X", 0, 10);
        }
        runMoneyMessages();
        popMatrix();
    };
} // draw money

{
var segment = function(start, stop, id) {
    this.start = start;
    this.stop = stop;
    this.id = id;
    this.c1 = color(168, 3, 3);
    this.c2 = color(255, 0, 0);
    this.withIn = false;
    this.angleIn = function(angle) {
        this.withIn = false;
        if (angle >= this.start && angle < this.stop) {
            this.withIn = true;
            return true;
        }
        
    };
    this.onLanding = function() {};
    this.draw = function() {
        fill(this.c1);
        if (this.withIn) {fill(this.c2);}
        arc(0, 0, 130, 130, this.start, this.stop);
    };
    this.update = function() {
        
    };
    this.run = function() {
        this.draw();
    };
    this.getId = function() {
        if (this.id === 0) {
            // lose
            this.c1 = color(168, 3, 3);
            this.c2 = color(255, 0, 0);
            this.onLanding = function() {
                losesInARow ++;
                if (losesInARow === 5) {
                    aMM("Sorry");
                }
            };
        } else if (this.id === 1) {
            // win 1
            this.c1 = color(0, 120, 30);
            this.c2 = color(0, 255, 34);
            this.onLanding = function() {
                var amount = 1 * multiplier;
                money += amount;
                aMM("$" + amount);
                losesInARow = 0;
            };
        } else if (this.id === 2) {
            // win 5
            this.c1 = color(173, 167, 7);
            this.c2 = color(255, 238, 0);
            this.onLanding = function() {
                var amount = 5 * multiplier;
                money += amount;
                aMM("$" + amount);
                losesInARow = 0;
            };
        }
    }; this.getId();
    this.setId = function(value) {
        this.id = value;
        this.getId();
    };
};
var spinners = [];
var spinner = function(id) {
    this.unlocked = false;
    this.p = [200, 358];
    this.s = 1;
    this.id = id;
    this.spinning = false;
    this.angle = 270;
    this.aVelocity = 0;
    this.aAcceleration = 0;
    this.drag = 0.1;
    this.accelerationForce = [15, 35];
    this.segments = [];
    this.spinTypes = ["negative0", "standard0", "probable0"];
    this.spinType = 0;
    this.autoSpinTimer = [30, 30];
    this.result = function() {
        for (var i = 0; i < this.segments.length; i++) {
            if (this.segments[i].angleIn(this.angle)) {
                this.segments[i].onLanding();
            }
        }
    };
    this.mouseWithin = function() {
        return dist(mouseX, mouseY, this.p[0], this.p[1]) < this.s * 65;
    };
    
    this.negativeSpin0 = function() {
        this.spinType = 0;
        this.segments = [];
        for (var i = 0; i < 4; i++) {
        this.segments.push(new segment(0 + i * 90, 44 + i * 90, 1));
        this.segments.push(new segment(45 + i * 90, 89 + i * 90, 0));
        }
        this.segments[2].setId(0);
    };
    this.standardSpin0 = function() {
        this.spinType = 1;
        this.segments = [];
        for (var i = 0; i < 4; i++) {
        this.segments.push(new segment(0 + i * 90, 44 + i * 90, 1));
        this.segments.push(new segment(45 + i * 90, 89 + i * 90, 0));
        }
    };
    this.probableSpin0 = function() {
        this.spinType = 2;
        this.segments = [];
        for (var i = 0; i < 4; i++) {
        this.segments.push(new segment(0 + i * 90, 44 + i * 90, 1));
        this.segments.push(new segment(45 + i * 90, 89 + i * 90, 0));
        }
        
        this.segments[1].id = 2;
        this.segments[1].getId();
        
    };
    
    
    
    
    
    
    
    this.spin = function() {
        if (this.spinning === false) {
            this.aAcceleration = random(this.accelerationForce[0],
            this.accelerationForce[1]);
            this.spinning = true;
        }
    };
    
    this.switchSpinner = function() {
        this.spinType++;
        if (this.spinType > this.spinTypes.length - 1 || 
        this.spinType > spinTypesUnlocked) {
            this.spinType = 0;}
        
        if (this.spinType === 0) {
            this.negativeSpin0();
        } else if (this.spinType === 1) {
            this.standardSpin0();
        } else if (this.spinType === 2) {
            this.probableSpin0();
        }
    };
    
    this.drawSegments = function() {
        noStroke();
        for (var i = 0; i < this.segments.length; i++) {
            this.segments[i].run();    
        }
    };
    this.drawSpinner = function() {
        rotate(this.angle);
        stroke(0, 0, 0);
        strokeWeight(2);
        fill(127, 127, 127);
        line(0, 0, 60, 0);
        triangle(40, -7, 40, 7, 60, 0);
        ellipse(0, 0, 16, 16);
    };
    this.draw = function() {
        pushMatrix();
        translate(this.p[0], this.p[1]);
        scale(this.s);
        this.drawSegments();
        this.drawSpinner();
        popMatrix();
    };
    this.update = function() {
        this.angle = ((this.angle += this.aVelocity) % 360);
        for (var i = 0; i < this.segments.length; i++) {
            if (this.segments[i].angleIn(this.angle)) {
                this.segments[i].withIn = true;
            } else {
                this.segments[i].withIn = false;
            }
        }
        this.aVelocity += this.aAcceleration;
        this.aAcceleration *= 0;
        if (this.spinning) {
            this.aVelocity -= this.drag;
            if (this.aVelocity < 0) {
                this.result();
                this.aVelocity = 0;
                this.spinning = false;
            }
        } else {
            
            if (autoSpins[0] > 0 && this.autoSpinTimer[0] <= 0) {
                this.spin();
                this.autoSpinTimer[0] = this.autoSpinTimer[1];
                autoSpins[0]--;
            }
            if (autoSpins[0] > 0) {
                this.autoSpinTimer[0]--;
            }
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
    this.getId = function() {
        if (this.id === 0) {
            this.p = [300, 500];
            this.s = 1.5;
            this.negativeSpin0();
        } else if (this.id === 1) {
            this.p = [110, 500];
            this.s = 1.3;
            this.probableSpin0();
        } else if (this.id === 2) {
            this.p = [490, 500];
            this.s = 1.3;
            this.probableSpin0();
        } else if (this.id === 3) {
            this.p = [410, 350];
            this.s = 1.0;
            this.probableSpin0();
        } else if (this.id === 4) {
            this.p = [200, 350];
            this.s = 1.0;
            this.probableSpin0();
        } else if (this.id === 5) {
            this.p = [300, 237];
            this.s = 0.8;
            this.probableSpin0();
        }
    };this.getId();
};

for (var i = 0; i < 6; i++) {
    spinners.push(new spinner(i));
}
var unlockSpinner = function() {
    if (spinnersUnlocked < spinners.length) {
        spinners[spinnersUnlocked].unlocked = true;
        spinnersUnlocked++;
    }
};unlockSpinner();
} // segmented spinners


{
    var drawStoreSign = function(x, y, s) {
        noStroke();
        pushMatrix();
        translate(x, y);
        scale(s);
        for (var i = 0; i < 10; i++) {
            fill(100 + i * 4.0);
            rect(-2 + i * 1, -2 + i * 1.5, 240, 70, 5);
        }
        textSize(50);
        fill(217, 217, 217);
        text("Store", 0, 6);
        rst();
        popMatrix();
    };
} // store sign

var titleScene = function() {
    
};
var gameScene = function() {
    background(220, 220, 220);
    noStroke();
    for (var i = 0; i < spinners.length; i++) {
        if (spinners[i].unlocked) {
            spinners[i].run();
        }
    }
    drawMoney(500, 49, 1.0);
    if (autoSpins[1] > 0) {
        drawAutoSpin(73, 49, 1.0);
    }
    text("NEWS: " + news, 200, 140);
    if (money <= 100){
        news = "A new business person says he can make it rich,\n his profit says otherwise...";
    }
    if (money >= 100 && money <= 200){
        news = "Spinner Corp Becomes publicly traded";
    }
    if (money >= 200 && money <= 300){
        news = "Spinner Corp starts to gain some speed ";
    }
};
var storeScene = function() {
    background(68, 166, 86);
    drawStoreSign(300, 80, 1);
    drawShopButtons();
};


var button = function(id) {
    this.id = id;
    this.scene = 0;
    this.textDisplay = "";
    this.textSize = 12;
    this.p = [0, 0];
    this.wh = [100, 50];
    this.onClick = function() {};
    this.mouseIn = function() {
        
        var temps = [false, false, false, false, false];
        temps[0] = this.scene === scene;
        if (temps[0]) {
            temps[1] = mouseX > this.p[0] - this.wh[0]/2;
            temps[2] = mouseX < this.p[0] + this.wh[0]/2;
            temps[3] = mouseY > this.p[1] - this.wh[1]/2;
            temps[4] = mouseY < this.p[1] + this.wh[1]/2;
        }
        
        return allArr(temps);
    };
    this.draw = function() {
        pushMatrix();
        translate(this.p[0], this.p[1]);
        stroke(117, 117, 117);
        fill(145, 145, 145);
        if (!this.mouseIn()) {
            fill(186, 186, 186);
        }
        rect(0, 0, this.wh[0], this.wh[1], 5);
        fill(255, 255, 255);
        textSize(this.textSize);
        text(this.textDisplay, 0, 0);
        popMatrix();
    };
    this.update = function() {
        
    };
    this.run = function() {
        this.draw();
        this.update();
    };
    this.setId = function(scene, textDisplay, ts, p) {
        this.scene = scene;
        this.textDisplay = textDisplay;
        this.textSize = ts;
        this.p = p;
    };
    this.getId = function() {
        if (this.id === 0) {
            // shop button
            this.setId(1, "Shop", 14, [530, 108]);
            this.onClick = function() {
                scene = 2;
            };
        } else if (this.id === 1) {
            // shop button
            this.setId(2, "BACK", 14, [60, 80]);
            this.onClick = function() {
                scene = 1;
            };
        }
    };this.getId();
};
var shopButton = function(id) {
    this.id = id;
    this.scene = 2;
    this.textDisplay = "";
    this.textSize = 12;
    this.p = [0, 0];
    this.wh = [130, 50];
    this.costs = [0, 0, 0, 0, 0];
    this.growthArrs = [1, 5, 10, 25, 50];
    this.level = 0;
    this.maxLevel = this.growthArrs.length;
    this.onClick = function() {};
    this.mouseIn = function() {
        var temps = [false, false, false, false, false];
        temps[0] = this.level < this.maxLevel && this.costs[this.level] <= money;
        if (temps[0]) {
            temps[1] = mouseX > this.p[0] - this.wh[0]/2;
            temps[2] = mouseX < this.p[0] + this.wh[0]/2;
            temps[3] = mouseY > this.p[1] - this.wh[1]/2;
            temps[4] = mouseY < this.p[1] + this.wh[1]/2;
        }
        //println(allArr(temps));
        return allArr(temps);
    };
    this.draw = function() {
        pushMatrix();
        translate(this.p[0], this.p[1]);
        stroke(117, 117, 117);
        fill(145, 145, 145);
        if (!this.mouseIn()) {
            fill(186, 186, 186);
        }
        rect(0, 0, this.wh[0], this.wh[1], 5);
        fill(255, 255, 255);
        textSize(this.textSize);
        text(this.textDisplay, 0, -11);
        textSize(20);
        text(this.costs[this.level], 0, 43);
        for (var i = 0; i < this.maxLevel; i++) {
            fill(255, 0, 0);
            if (this.level > i) {fill(9, 173, 25);}
            rect(-39 + i * 9, 7, 7, 17, 8);
        }
        popMatrix();
    };
    this.update = function() {
        
    };
    this.run = function() {
        this.draw();
        this.update();
    };
    this.setId = function(textDisplay, ts, p) {
        this.textDisplay = textDisplay;
        this.textSize = ts;
        this.p = p;
    };
    this.buy = function() {
        
    };
    this.getId = function() {
        
        // autospinMax button
        // autospinAmount button
        // addASpinner button
        // multiplier
        // spinTypes Unlocked
        // unlock new segments button
        if (this.id === 0) {
            this.costs = [0, 0, 0, 0, 0];
            this.growthArrs = [1, 5, 10, 25, 50];
            this.setId("AutoSpin Max", 14, [530, 175]);
            this.onClick = function() {
                this.buy();
                autoSpins[1] = this.growthArrs[this.level];
                this.level++;
            };
        } else if (this.id === 1) {
            this.costs = [0, 0, 0, 0, 0];
            this.growthArrs = [1, 3, 5, 10, 15];
            this.setId("AutoSpin Amount", 14, [530, 270]);
            this.onClick = function() {
                this.buy();
                autoSpins[2] = this.growthArrs[this.level];
                //scene = 2;
                this.level++;
            };
        } else if (this.id === 2) {
            this.costs = [0, 0, 0, 0, 0];
            this.growthArrs = [1, 2, 3, 4, 5];
            this.setId("Add Spinner", 14, [300, 175]);
            this.onClick = function() {
                this.buy();
                unlockSpinner();
                this.level++;
            };
        } else if (this.id === 3) {
            this.costs = [0, 0, 0, 0, 0];
            this.growthArrs = [1, 2, 3, 4, 5];
            this.setId("Multiplier", 14, [70, 175]);
            this.onClick = function() {
                this.buy();
                multiplier++;
                this.level++;
            };
        } else if (this.id === 4) {
            this.costs = [0, 0, 0, 0, 0];
            this.growthArrs = [1, 2, 3, 4, 5];
            this.setId("Spinner types", 14, [70, 275]);
            this.onClick = function() {
                this.buy();
                spinTypesUnlocked++;
                this.level++;
            };
        } else if (this.id === 5) {
            this.costs = [0, 0, 0, 0, 0];
            this.growthArrs = [1, 2, 3, 4, 5];
            this.setId("New Segment", 14, [300, 275]);
            this.onClick = function() {
                this.buy();
                spinTypesUnlocked++;
                this.level++;
            };
        }
    };this.getId();
};

for (var i = 0; i < 2; i++) {
    buttons.push(new button(i));
}

for (var i = 0; i < 6; i++) {
    shopButtons.push(new shopButton(i));
}



draw = function() {
    switch(scene) {
        case 0 : titleScene(); break;
        case 1 : gameScene(); break;
        case 2 : storeScene(); break;
    }
    drawButtons();
    
};


mouseClicked = function() {
    //println(mouseX + " / " + mouseY);
    if (scene === 1) {
        
        for (var i = 0; i < spinners.length; i++) {
        if (spinners[i].unlocked) {
            if (mouseButton === LEFT) {
                if (spinners[i].mouseWithin()) {
                    spinners[i].spin();
                }
            } else {
                if (!spinners[i].spinning && 
                spinners[i].mouseWithin()) {
                    spinners[i].switchSpinner();
                }
            }
        }
    }
    if (mouseWithin(24, 20, 124, 80)) {
        addAutoSpins();
    }
    } else if (scene === 0) {
        scene = 1;
    } 
    onClickButtons();
    if (scene === 2) {
        
        for (var i = 0; i < shopButtons.length; i++) {
            
            if (shopButtons[i].mouseIn()) {
                shopButtons[i].onClick();
            }
        }
    }
    
    
};





























































































