


// candy list
var candies = [];
var candyNames = ["Candy Corn", "Candied Apples", "Twizzlers", "Starburst", "Skittles", "M&M’s", "Hershey’s", "Snickers", "KitKat"];




{
var Penny_Image = function() {
    fill(255, 0, 0);
    ellipse(0, 0, 40, 40);
};
var CandyCorn_Image = function() {
    
};
var CandiedApples_Image = function() {
    
};
var Twizzlers_Image = function() {
    
};
var Starburst_Image = function() {
    
};
var Skittles_Image = function(x, y, size, colorR, colorG, colorB) {
        
pushMatrix();
translate(x, y);
scale(size);
// Base
noStroke();
fill(colorR, colorG, colorB);
ellipse(0, 0, 30, 30);
// Shine
fill(255, 255, 255, 100);
ellipse(5, -10, 38, 20);
// Text
fill(255, 255, 255);
textSize(20);
textFont("courier");
text("S", -10, 7.5);
popMatrix();

};
var MMS_Image = function(x, y, size, colorR, colorG, colorB) {
    
pushMatrix();
translate(x, y);
scale(size);
// Base
noStroke();
fill(colorR, colorG, colorB);
ellipse(0, 0, 40, 40);
// Shine
fill(255, 255, 255, 100);
ellipse(5, -10, 38, 20);
// Text
fill(255, 255, 255);
textSize(20);
textFont("courier");
text("M", -10, 7.5);
popMatrix();

};
var Hersheys_Image = function() {
    
};
var Snickers_Image = function() {
    
};
var KitKat_Image = function() {
    
};
} // ImagesNeeded


var candy = function(i) {
    this.i = i;
    this.name = candyNames[this.i];
};

for (var i = 0; i < candyNames.length; i++) {
    candies.push(new candy(i));
}

// I will need graphics for these candies. The picture of the candies will be small, but feel free to make them any size and I should be able to fit them in. Also the title scene needs work. It will be a halloween candy trading game. I have a lot of ideas, but not a lot of code yet. I will work on fixing that now.










var gameLengths = [30, 60, 90, 120, 150, 300, 500, 1000];
var gameLengthChoice = 2;

var startingDebts = [500, 1000, 2000, 5000];
var startingDebtChoice = 0;



var game = function() {
    this.create = function() {
        
    };
}; var chocMarket = new game();















var rst = function() {
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    noStroke();
    textSize(12);
}; rst();
var r = function(number1, number2) {
    if (Array.isArray(number1)) {return number1[floor(random(number1.length))];
    } else if (!number2) {number2 = number1; number1 = 0;}
    return floor(random(number1, number2));
};
var mW = function(x0, y0, x1, y1) {
    return mouseX > x0 && mouseX < x1 && mouseY > y0 && mouseY < y1;
};
var keys = [];
keyPressed = function() {
    // println(keyCode);
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};

var scene = [0, 1];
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
//progress(1, 1);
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
    this.bgimg = 0;
    this.timer = [0, 250];
    //this.timer = [0, -1];
    this.nums = [];
    this.pos = [];
    this.speeds = [];
    this.sizes = [];
    this.addNums = function() {
        for (var i = 0; i < 16; i++) {
            var temp = [i % 2, 145 + (i % 8) * 16, floor(random(127, 277))]; // 127 277
            this.nums.push(temp[0]);
            this.pos.push([temp[1], temp[2]]);
            this.speeds.push(random(0.8, 1.5));
            this.sizes.push(random(10, 16));
        }
    };this.addNums();
    this.drawNums = function() {
        textSize(14);
        for (var i = 0; i < this.nums.length; i++) {
            fill(11, 179, 11);
            textSize(this.sizes[i]);
            text(this.nums[i], this.pos[i][0], this.pos[i][1]);
            this.pos[i][1] += this.speeds[i];
            if (this.pos[i][1] >= 277) {
                this.pos[i][1] = 127;
                this.nums[i] = 1 - this.nums[i];
                this.speeds[i] = random(0.8, 1.5);
                this.sizes[i] = random(10, 16);
            }
        }
    };
    this.tree = function(x, y, s) {
        pushMatrix();
        translate(x, y);
        scale(s || 1);
        fill(145 - r(20), 107 + r(20), 19);
        var lp = 50 + r(7);
        quad(0, -24, 8, -24, 7, 43, 0, lp);
        fill(130, 76, 2);
        quad(0, -24, -8, -24, -7, 43, 0, lp);
        fill(117, 71, 6);
        rect(3, 0, 1, 13);
        fill(87, 67, 39);
        rect(4, 29, 1, 13);
        
        fill(201, 146, 70);
        rect(-4, 6, 1, 13);
        fill(82, 52, 9);
        rect(-5, 36, 1, 10);
        
        for (var i = 0; i < 9; i++) {
            for (var j = 0; j < 6; j++) {
                var test = true;
                if (notPair(i, j, [[0, 0], [1, 0], [0, 1], [8, 0], [7, 0], [8, 1]])) {
                    test = false;
                }
                if (test) {
                    fill(22, 171 + r(45), 54);
                    rect(-15 + i * 4 + r(-2, 2), -50 + j * 5 + r(-1, 1), 5, 5);
                }
            }
        }
        popMatrix();
    };
    this.bg = function() {
        if (this.bgimg === 0) {
            for (var i = 0; i < 400; i++) {
                fill(20, 198, 222);
                fill(237 - i * 1.2, 188, 40 + i * 0.8);
                rect(200, i, 400, 1);
            }
            fill(8, 143, 17);
            rect(200, 320, 400, 200);
            for (var i = 0; i < 200; i++) {
                fill(0, 0, 0, 150 - i * 1);
                rect(200, 218 + i, 400, 1);
            }
            for (var i = 0; i < 6; i++) {
                for (var j = 0; j < 8; j++) {
                this.tree(38 + i * 64 + r(-25, 25), 166 + j * 14, 0.8 + j * 0.20);
            }}
            
            this.bgimg = get();
        } else {
            image(this.bgimg, 0, 0);
            // any animation
        }
    };
    this.drawMonitor = function() {
        fill(0, 0, 0);
            rect(200, 200, 150, 150);
            
            this.drawNums();
            
            noFill();
            stroke(138, 138, 138);
            strokeWeight(15);
            rect(200, 200, 150, 150);
            noStroke();
            fill(48, 51, 49);
            ellipse(273, 275, 13, 13);
            strokeWeight(2);
            stroke(41, 217, 82);
            noFill();
            ellipse(273, 275, 13, 13);
            line(273, 275, 273, 271);
    };
    this.drawLogoTitle = function() {
        var arr = [1, 0, 0, 1];
            fill(0, 0, 0);
            rect(200, 30, 200, 60);
            textSize(15);
            for (var i = 0; i < arr.length; i ++) {
                fill(0, 225, 255);
                if (arr[i] === 0) {fill(0, 255, 38);}
                text(arr[i], 125 + i * 50, 31 + sin(5 * frameCount + i * 240) * 20);
                text(arr[i], 125 + i * 50, 31 - sin(5 * frameCount + i * 240) * 20);
            }
            textSize(35);
            
            fill(201, 83, 201);
            text("Programmer", 200, 25);
    };
    
    this.draw = function() {
        this.drawMonitor();
        this.drawLogoTitle();
    };
    this.update = function() {
        if (this.timer[0] > this.timer[1]) {
            progress(0, 1);
            this.timer[0] = 0;
        } else {
            this.timer[0]++;
        }
    };
    this.run = function() {
        this.bg();
        this.update();
        this.draw();
    };
};
var logoRunner = new logo();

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






var scene00 = function() {
    logoRunner.run();
};
var scene01 = function() {
    background(0, 5, 77);
    fill(255, 0, 0);
    textSize(30);
    text("Title", width/2, 20);
};
buttons.push(new button([0, 1], [width/2, height/1.1], ["Start", 14], [60, 30], function() {
    sT.change([1, 0]);
}));


var addButtons = function() {
    buttons.push(
        new button([1, 0], [width/2, height/1.1], ["Next", 14], [80, 40], 
        function() {sT.change([1, 1]);}));
        
    buttons.push(
        new button([1, 1], [width/2, height/1.1], ["Next", 14], [80, 40], 
        function() {
            sT.change([2, 0]);
            
        }));
    
    
    chocMarket.create();
};
var gameMade = false;
var makeGame = function() {
    if (!gameMade) {
        addButtons();
        gameMade = true;
    }
};
var drawGameLengths = function(x, y, wh) {
    pushMatrix();
    translate(x, y);
    textSize(20);
    fill(255, 255, 255);
    text("Game Length - " + gameLengths[gameLengthChoice] + " Days", 100, 40);
    stroke(0, 0, 0);
    textSize(12);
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

var scene10 = function() {
    
    background(0, 0, 0);
    drawGameLengths(width/2-120, 50, 30);
};

var scene11 = function() {
    background(0, 0, 0);
    textSize(20);
    fill(255, 255, 255);
    text("Info", width/2, 50);
    text("Buy and sell candies this Halloween to help raise pennies\nfor charity!", width/2, height/2);
};





var drawPennies = function() {
    this.x = 570;
    this.y = 30;
    this.wh = 40;
    this.s = [1, 1];
    this.flipping = [false, 0.1];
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
                this.flipping[0] = false;
                this.s[0] = 1;
            }
        }
    };
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(255, 255, 255);
        if (this.mWCheck()) {
            if (!this.flipping[0] && mouseIsPressed) {
                this.flipping[0] = true;
            }
        }
        rect(0, 0, 50, 50);
        pushMatrix();
        scale(this.s[0], 1);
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
        popMatrix();
        
        popMatrix();
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};var PennysPennies = new drawPennies();

var scene20 = function() {
    background(255, 0, 0);
    PennysPennies.run();
};
var scene21 = function() {
    
};

var drawButtons = function() {
    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].scene[0] === scene[0] && buttons[i].scene[1] === scene[1]) {
            buttons[i].run();
        }
    }
};
draw = function() {
    rst();
    makeGame();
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
};




var store = function(i) {
    this.geti = function() {
        
    };
};

var game = function() {
    this.days = [0, gameLengths[gameLengthChoice]];
    this.events = [0, 0];
    this.stores = [];
    this.addStore = function() {
        
        this.stores.push(new store(this.stores.length));
    }; this.addStore();
    this.planEventTomorrow = function() {
        
    };
    this.nextDay = function() {
        
    };
    this.create = function() {
        
    };
}; var chocMarket = new game();




var overWrite = function() {
    scene[0] = 2;
    scene[1] = 0;
};overWrite();









