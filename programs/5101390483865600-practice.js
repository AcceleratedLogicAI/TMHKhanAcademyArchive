

{
var rst = function() {
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    strokeWeight(1);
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
var rNot = function(arr0, arr1) {
    var minNumber = arr0[0];
    var maxNumber = arr0[1];
    var possibles = [];
    for (var i = minNumber; i < maxNumber + 1; i++) {
        var numFound = false;
        for (var j = 0; j < arr1.length; j++) {
            if (!numFound) {
                if (i === arr1[j]) {
                    numFound = true;
                }
            }
        }
        if (!numFound) {
            possibles.push(i);
        }
        
    }
    
    var chosenNumber = possibles[floor(random(possibles.length))];
    return chosenNumber;
};
var copy2DArray = function(twoDArray) {
        var temp0 = [];
        for (var i = 0; i < twoDArray.length; i++) {
        var temp1 = [];
        for (var j = 0; j < twoDArray[i].length; j++) {
            temp1.push(twoDArray[i][j]);
        }
        temp0.push(temp1);
        }
        return (temp0);
    };
} // functions I created for ease

var scene = [0, 0];
var numberToFind = [0, 0];
var scoreLimit = [5, 0, [5, 10, 15]];
var spaces = [];
var keyArr = [81, 65, 90, 87, 83, 88, 69, 68, 67, 82, 70, 86];
var letterKeyArrs = [
    ["Q", "W", "E", "R"],
    ["A", "S", "D", "F"],
    ["Z", "X", "C", "V"],
    ];
var singlePlayerTimer = [false, 0, 0, -1];
{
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
} // scene transition

{
    var difficultySettingArr = [0];
    var equations = [];
    
    
    var equationsEasy = [
        ["0 + 0", "0 - 0", "0 * 0", "0 * 1", "0 * 2", "0 * 3", "0 * 4", "0 * 5", "0 * 6", "0 * 7", "0 * 8", "1 * 0", "1 - 1", "2 * 0", "2 - 2", "3 * 0", "3 - 3", "4 * 0", "4 - 4", "5 * 0", "5 - 5", "6 * 0", "6 - 6", "7 * 0", "7 - 7", "8 * 0", "8 - 8"], 
        ["0 + 1", "1 + 0", "1 - 0", "1 * 1", "2 - 1", "3 - 2", "4 - 3", "5 - 4", "6 - 5", "7 - 6", "8 - 7"], 
        ["0 + 2", "1 + 1", "1 * 2", "2 + 0", "2 - 0", "2 * 1", "3 - 1", "4 - 2", "5 - 3", "6 - 4", "7 - 5", "8 - 6"], 
        ["0 + 3", "1 + 2", "1 * 3", "2 + 1", "3 + 0", "3 - 0", "3 * 1", "4 - 1", "5 - 2", "6 - 3", "7 - 4", "8 - 5"],
        ["0 + 4", "1 + 3", "1 * 4", "2 + 2", "2 * 2", "3 + 1", "4 + 0", "4 - 0", "4 * 1", "5 - 1", "6 - 2", "7 - 3", "8 - 4"],
        ["0 + 5", "1 + 4", "1 * 5", "2 + 3", "3 + 2", "4 + 1", "5 + 0", "5 - 0", "5 * 1", "6 - 1", "7 - 2", "8 - 3"],
        ["0 + 6", "1 + 5", "1 * 6", "2 * 3", "2 + 4", "3 * 2", "3 + 3", "4 + 2", "5 + 1", "6 + 0", "6 - 0", "6 * 1", "7 - 1", "8 - 2"],
        ["0 + 7", "1 + 6", "1 * 7", "2 + 5", "3 + 4", "4 + 3", "5 + 2", "6 + 1", "7 + 0", "7 - 0", "7 * 1", "8 - 1"],
        ["0 + 8", "1 + 7", "1 * 8", "2 * 4", "2 + 6", "3 + 5", "4 * 2", "4 + 4", "5 + 3", "6 + 2", "7 + 1", "8 + 0", "8 - 0", "8 * 1"],
        ["1 + 8", "2 + 7", "3 * 3", "3 + 6", "4 + 5", "5 + 4", "6 + 3", "7 + 2", "8 + 1"],
        ];
        
    var equationsHard = [
        ["0 + 0", "0 - 0", "0 * 0", "0 * 1", "0 * 2", "0 * 3", "0 * 4", "0 * 5", "0 * 6", "0 * 7", "0 * 8", "1 * 0", "1 - 1", "2 * 0", "2 - 2", "3 * 0", "3 - 3", "4 * 0", "4 - 4", "5 * 0", "5 - 5", "6 * 0", "6 - 6", "7 * 0", "7 - 7", "8 * 0", "8 - 8", ], 
        ["0 + 1", "1 + 0", "1 - 0", "1 * 1", "2 - 1", "3 - 2", "4 - 3", "5 - 4", "6 - 5", "7 - 6", "8 - 7", "1 / 1", "2 / 2", "3 / 3", "4 / 4", "5 / 5", "6 / 6", "7 / 7", "8 / 8", "9 / 9", ], 
        ["0 + 2", "1 + 1", "1 * 2", "2 + 0", "2 - 0", "2 * 1", "3 - 1", "4 - 2", "5 - 3", "6 - 4", "7 - 5", "8 - 6", "2 / 1", "4 / 2", "6 / 3", "8 / 4", "10 / 5", "12 / 6", "14 / 7", "16 / 8", "18 / 9",], 
        ["0 + 3", "1 + 2", "1 * 3", "2 + 1", "3 + 0", "3 - 0", "3 * 1", "4 - 1", "5 - 2", "6 - 3", "7 - 4", "8 - 5", "3 / 1", "6 / 2", "9 / 3", "12 / 4", "15 / 5", "18 / 6", "21 / 7", "24 / 8", "27 / 9",],
        ["0 + 4", "1 + 3", "1 * 4", "2 + 2", "2 * 2", "3 + 1", "4 + 0", "4 - 0", "4 * 1", "5 - 1", "6 - 2", "7 - 3", "8 - 4", "4 / 1", "8 / 2", "12 / 3", "16 / 4", "20 / 5", "24 / 6", "28 / 7", "32 / 8", "36 / 9",],
        ["0 + 5", "1 + 4", "1 * 5", "2 + 3", "3 + 2", "4 + 1", "5 + 0", "5 - 0", "5 * 1", "6 - 1", "7 - 2", "8 - 3", "9 - 2", "5 / 1", "10 / 2", "15 / 3", "20 / 4", "25 / 5", "30 / 6", "35 / 7", "40 / 8", "45 / 9", ],
        ["0 + 6", "1 + 5", "1 * 6", "2 * 3", "2 + 4", "3 * 2", "3 + 3", "4 + 2", "5 + 1", "6 + 0", "6 - 0", "6 * 1", "7 - 1", "8 - 2", "6 / 1", "12 / 2", "18 / 3", "24 / 4", "30 / 5", "36 / 6", "42 / 7", "48 / 8", "54 / 9", ],
        ["0 + 7", "1 + 6", "1 * 7", "2 + 5", "3 + 4", "4 + 3", "5 + 2", "6 + 1", "7 + 0", "7 - 0", "7 * 1", "8 - 1", "7 / 1", "14 / 2", "21 / 3", "28 / 4", "35 / 5", "42 / 6", "49 / 7", "56 / 8", "63 / 9", ],
        ["0 + 8", "1 + 7", "1 * 8", "2 * 4", "2 + 6", "3 + 5", "4 * 2", "4 + 4", "5 + 3", "6 + 2", "7 + 1", "8 + 0", "8 - 0", "8 * 1", "8 / 1", "16 / 2", "24 / 3", "32 / 4", "40 / 5", "48 / 6", "56 / 7", "64 / 8", "72 / 9",],
        ["1 + 8", "2 + 7", "3 * 3", "3 + 6", "4 + 5", "5 + 4", "6 + 3", "7 + 2", "8 + 1", "9 / 1", "18 / 2", "27 / 3", "36 / 4", "45 / 5", "54 / 6", "63 / 7", "72 / 8", "81 / 9", ],
        
        
        ];
        
    var makeEquationsFunction = function(difficulty) {
        equations = [];
        if (difficulty === 0) {
            equations = copy2DArray(equationsEasy);
        } else {
            equations = copy2DArray(equationsHard);
        }
    };
    makeEquationsFunction(difficultySettingArr[0]);
    
}

//progress(2, 1);
var instructionsRead = false;
var runSinglePlayerTimer = function() {
    var t = singlePlayerTimer;
    t[1] = second();
    if (t[2] !== t[1]) {
        t[2] = t[1];
        t[3]++;
    }
};
var logo = function() {
    this.bgimg = 0;
    this.timer = [0, 250];
    //this.timer = [0, 100000000000000000000000000];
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
var space = function(ij) {
    this.x = 50 + ij[0] * 100;
    this.y = 150 + ij[1] * 100;
    this.answer = 0;
    this.equation = "empty";
    this.chosen = false;
    this.c1s = [color(255, 255, 255), color(255, 0, 0), color(11, 191, 29)];
    this.c1 = 0;
    this.mouseWithin = function() {
        return mW(this.x - 50, this.y - 50, this.x + 50, this.y + 50);
    };
    this.getEquation = function() {
        this.c1 = 0;
        this.chosen = false;
        var unequal = 1.0 * rNot([0, equations.length-1], [numberToFind[0]]);
        this.answer = unequal;
        var cN = floor(random(0, equations[unequal].length));
        
        this.equation = equations[unequal][cN];
        
        
    };
    this.getRight = function() {
        var randomEquation = r(equations[numberToFind[0]].length);
        this.equation = equations[numberToFind[0]][randomEquation];
        this.chosen = true;
        this.answer = numberToFind[0];
    };
    
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(this.c1s[this.c1]);
        rect(0, 0, 98, 98);
        
        fill(0, 0, 0);
        text(this.equation, 0, 0);
        popMatrix();
    };
    this.run = function() {
        this.draw();
    };
    
};
for (var i = 0; i < 4; i++) {
    for (var j = 0; j < 3; j++) {
        spaces.push(new space([i, j]));
    }
}
var game = function() {
    this.score = [0, 0];
    this.scoreDelayTimer = [false, 0, 0, 0, 50];
    
    this.makeQuestion = function() {};
    
    this.resetScoreAnswer = function() {
        this.scoreDelayTimer = [false, 0, 0, 0, 50];
        
        
        for (var i = 0; i < spaces.length; i++) {
            spaces[i].c1 = 0;
            this.makeQuestion();
            numberToFind[1] = 0;
        }
    };
    
    this.runScoreTimer = function() {
        var t = this.scoreDelayTimer;
        
        if (t[0]) {
            if (t[1] === -1) {
                fill(255, 0, 0);
                if (t[3] < t[4]) {
                    t[3]++;
                }
            } else if (t[1] === 1) {
                fill(15, 196, 48);
                if (t[3] < t[4]) {
                    t[3]++;
                }
            }
            var numberX = 1;
            if (numberToFind[1] === 1) {numberX = 2;}
            text(t[1], -75 + numberX * 50, 9 + t[3]);
        }
        if (t[3] >= t[4]) {
            this.resetScoreAnswer();
        }
    };
    this.makeQuestion = function() {
        numberToFind[0] = r(equations.length);
        var chosenSpace = r(spaces.length);
        for (var i = 0; i < spaces.length; i++) {
            spaces[i].getEquation();
            if (chosenSpace === i) {
                spaces[i].getRight();
            }
        }
    };
    this.drawScoreLimit = function() {
        pushMatrix();
        translate(146, 45);
        fill(255);
        rect(0, 0, 60, 70);
        
        fill(0, 0, 0);
        textSize(16);
        text("Points\nTo Win", 0, -12);
        text(scoreLimit[0], 0, 24);
        rst();
        this.runScoreTimer();
        popMatrix();
    };
    this.drawScore = function() {
        pushMatrix();
        translate(60, 50);
        fill(0);
        rect(0, 6, 100, 50);
        
        fill(255, 255, 255);
        rect(0, -30, 100, 20);
        fill(0, 0, 0);
        textSize(21);
        text("S c o r e", 0, -30);
        fill(255, 255, 255);
        rect(0, 6, 4, 48);
        textSize(30);
        text(this.score[0], -25, 6);
        text(this.score[1], 25, 6);
        this.runScoreTimer();
        popMatrix();
    };
    this.drawAnswer = function() {
        pushMatrix();
        translate(280, 50);
        fill(0);
        rect(0, 17, 200, 30);
        
        fill(255, 255, 255);
        rect(0, -20, 200, 40);
        fill(0, 0, 0);
        textSize(21);
        text("The answer is", 0, -20);
        fill(255);
        textSize(30);
        text(numberToFind[0], 0, 17);
        popMatrix();
    };
    this.drawSpaces = function() {
        stroke(0, 0, 0);
        textSize(25);
        for (var i = 0; i < spaces.length; i++) {
            spaces[i].run();
        }
    };
    this.drawLetterKeyArrs = function() {
        pushMatrix();
        translate(15, 115);
        textSize(12);
        fill(255, 0, 0);
        for (var i = 0; i < letterKeyArrs.length; i++) {
            for (var j = 0; j < letterKeyArrs[i].length; j++) {
                text(letterKeyArrs[i][j], 0 + j * 100, 0 + i * 100);
            }
        }
        popMatrix();
    };
    this.makeQuestion();
    this.guess = function(space) {
        var guessingPlayer = 1;
        if (numberToFind[1] === 1) {guessingPlayer = 2;}
        //println(guessingPlayer);
        space.c1 = 1;
        
        if (space.chosen) {
            space.c1 = 2;
            this.scoreDelayTimer[1] = 1;
            this.score[guessingPlayer-1] ++;
            if (this.score[guessingPlayer-1] >= scoreLimit[0]) {
                scene[1] = 1;
            }
        } else {
            this.score[guessingPlayer-1] --;
            this.scoreDelayTimer[1] = -1;
        }
        this.scoreDelayTimer[0] = true;
    };
    this.keyCheck = function() {
        if (numberToFind[1] === 0) {
            numberToFind[1] = 2;
            for (var i = 0; i < keyArr.length; i++) {
                if (keyCode === keyArr[i]) {
                    this.guess(spaces[i]);
                }
            }
        }
    };
    this.mouseCheck = function() {
        if (numberToFind[1] === 0) {
            for (var i = 0; i < spaces.length; i++) {
                if (spaces[i].mouseWithin()) {
                    numberToFind[1] = 1;
                    this.guess(spaces[i]);
                }
            }
        }
        
        
    };
    this.resetGame = function() {
        this.score[0] = 0;
        this.score[1] = 0;
        this.resetScoreAnswer();
        singlePlayerTimer[1] = 0;
        singlePlayerTimer[2] = 0;
        singlePlayerTimer[3] = -1;
    };
    
};

var idea = new game();

var getDivs = function(value) {
    var temp = [];
    if (value > 0) {
        for (var i = 1; i <= 10; i++) {
            for (var j = 1; j < 10; j++) {
                
                if (i === value) {
                    var textToAdd = "";
                textToAdd += '"'+ i * j + " / " + j + '"';
                textToAdd += ", ";
                temp += textToAdd;
                }
            }
        }
    }
    println(temp);
};
// getDivs(9);
var getFacters = function(values) {
    var temp = [];
    var minnie = 0;
    var maxie = 9;
    if (values=== false) {
        for (var i = minnie; i < maxie; i++) {
            for (var j = minnie; j < maxie; j++) {
                var textToAdd = "";
                var addNum = i + j;
                textToAdd += '"'+ i + " + " + j + " = " + addNum + '"';
                
                textToAdd += ", ";
                
                temp += textToAdd;
            }
        }
    } else {
        for (var i = minnie; i < maxie; i++) {
            for (var j = minnie; j < maxie; j++) {
                var addNum = i + j;
                if (addNum === values) {
                var textToAdd = "";
                textToAdd += '"'+ i + " + " + j + '"';
                textToAdd += ", ";
                temp += textToAdd;
                }
                var subNum = i - j;
                if (subNum === values) {
                var textToAdd = "";
                textToAdd += '"'+ i + " - " + j + '"';
                textToAdd += ", ";
                temp += textToAdd;
                }
                
                var multNum = i * j;
                if (multNum === values) {
                var textToAdd = "";
                textToAdd += '"'+ i + " * " + j + '"';
                textToAdd += ", ";
                temp += textToAdd;
                }
                
            }
        }
    }
    
    
    
    
    
    println(temp);
};
//getFacters(9);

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
        fill(0, 0, 0);
        rect(-1, -1, this.w, this.h);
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

var gameTitle = "Fast\nFacts";
var equatesArr = [
    "0 + 0 = 0", "0 + 1 = 1", "0 + 2 = 2", "0 + 3 = 3", "0 + 4 = 4", "0 + 5 = 5", "0 + 6 = 6", "0 + 7 = 7", "0 + 8 = 8", "1 + 0 = 1", "1 + 1 = 2", "1 + 2 = 3", "1 + 3 = 4", "1 + 4 = 5", "1 + 5 = 6", "1 + 6 = 7", "1 + 7 = 8", "1 + 8 = 9", "2 + 0 = 2", "2 + 1 = 3", "2 + 2 = 4", "2 + 3 = 5", "2 + 4 = 6", "2 + 5 = 7", "2 + 6 = 8", "2 + 7 = 9", "2 + 8 = 10", "3 + 0 = 3", "3 + 1 = 4", "3 + 2 = 5", "3 + 3 = 6", "3 + 4 = 7", "3 + 5 = 8", "3 + 6 = 9", "3 + 7 = 10", "3 + 8 = 11", "4 + 0 = 4", "4 + 1 = 5", "4 + 2 = 6", "4 + 3 = 7", "4 + 4 = 8", "4 + 5 = 9", "4 + 6 = 10", "4 + 7 = 11", "4 + 8 = 12", "5 + 0 = 5", "5 + 1 = 6", "5 + 2 = 7", "5 + 3 = 8", "5 + 4 = 9", "5 + 5 = 10", "5 + 6 = 11", "5 + 7 = 12", "5 + 8 = 13", "6 + 0 = 6", "6 + 1 = 7", "6 + 2 = 8", "6 + 3 = 9", "6 + 4 = 10", "6 + 5 = 11", "6 + 6 = 12", "6 + 7 = 13", "6 + 8 = 14", "7 + 0 = 7", "7 + 1 = 8", "7 + 2 = 9", "7 + 3 = 10", "7 + 4 = 11", "7 + 5 = 12", "7 + 6 = 13", "7 + 7 = 14", "7 + 8 = 15", "8 + 0 = 8", "8 + 1 = 9", "8 + 2 = 10", "8 + 3 = 11", "8 + 4 = 12", "8 + 5 = 13", "8 + 6 = 14", "8 + 7 = 15", "8 + 8 = 16"];
var equateBucket = [];
var equate = function(y) {
    this.x = floor(random(120, 280)); // 120 280
    this.y = y;
    this.speed = 1;
    this.chosenEquate = floor(random(equatesArr.length));
    this.equateText = equatesArr[this.chosenEquate];
    this.reset = function() {
        this.x = floor(random(120, 280));
        this.y = 161;
        this.chosenEquate = floor(random(equatesArr.length));
        this.equateText = equatesArr[this.chosenEquate];
    };
    this.update = function() {
        this.y -= this.speed;
        if (this.y < 2) {this.reset();}
    };
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(255, 255, 255);
        text(this.equateText, 0, 0);
        popMatrix();
    };
    
    this.run = function() {
        this.draw();
        this.update();
    };
};

equateBucket.push(new equate(160));
equateBucket.push(new equate(120));
equateBucket.push(new equate(80));
equateBucket.push(new equate(40));

var drawEquates = function() {
    for (var i = 0; i < equateBucket.length; i++) {
        equateBucket[i].run();
    }
};
var runLight = function(x, y, d, l, sp, s, o) {
    var directions = "LURD";
    var colors = [color(255, 0, 0), color(255, 255, 255), color(14, 32, 235)];
    var lightSpeed = 0.10;
    if (d === 0) {
        for (var i = 0; i < l; i++) {
            pushMatrix();
            translate(x - i * sp, y);
            var t = round(o + lightSpeed * frameCount + i) % colors.length;
            fill(colors[t]);
            ellipse(0, 0, s, s);
            popMatrix();
        }
    } else if (d === 1) {
        for (var i = 0; i < l; i++) {
            pushMatrix();
            translate(x, y - i * sp);
            var t = round(o + lightSpeed* frameCount + i) % colors.length;
            fill(colors[t]);
            ellipse(0, 0, s, s);
            popMatrix();
        }
    } else if (d === 2) {
        for (var i = 0; i < l; i++) {
            pushMatrix();
            translate(x + i * sp, y);
            var t = round(o + lightSpeed * frameCount + i) % colors.length;
            fill(colors[t]);
            ellipse(0, 0, s, s);
            popMatrix();
        }
    } else if (d === 3) {
        for (var i = 0; i < l; i++) {
            pushMatrix();
            translate(x, y + i * sp);
            var t = round(o + lightSpeed * frameCount + i) % colors.length;
            fill(colors[t]);
            ellipse(0, 0, s, s);
            popMatrix();
        }
    }
};
var linesArr = [];
var lineOriginPoint = [200, 250, 1, -1];
var lineFunction = function(x, y, i) {
    this.x = x;
    this.y = y;
    this.i = i;
    this.c1 = [r(255), 255];
    this.alphaArr = [(this.i * 55) % 255];
    
    this.draw = function() {
        stroke(this.c1[0], 255, 255, this.alphaArr[0]);
        line(this.x, this.y, lineOriginPoint[0], lineOriginPoint[1]);
    };
    this.update = function() {
        
        var t = this.c1;
        if (t[0] > t[1]) {
            t[0]--;
        } else if (t[0] < t[1]) {
            t[0]++;
        } else {
            t[1] = r(255);
        }
        
        
        this.alphaArr[0]-=3;
        if (this.alphaArr[0] <= -150) {
            this.alphaArr[0] = 255;
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};

for (var i = 0; i < 10; i++) {
    linesArr.push(new lineFunction(0 , 400 - i * 24, i));
}
for (var i = 0; i < 10; i++) {
    linesArr.push(new lineFunction(0 + i * 45, 183, 10 + i));
}
for (var i = 0; i < 10; i++) {
    linesArr.push(new lineFunction(400 , 183 + i * 28, 20 + i));
}
for (var i = 0; i < 10; i++) {
    linesArr.push(new lineFunction(400 - i * 45, 400, 30 + i));
}

var runOriginPoint = function() {
    noStroke();
    fill(255, 255, 255, 2);
    for (var i = 0; i < 10; i++) {
        ellipse(lineOriginPoint[0], lineOriginPoint[1], 5+i*5, 5+i*5);
    }
    
    lineOriginPoint[0] += lineOriginPoint[2];
    if (lineOriginPoint[0] > width || lineOriginPoint[0] < 0) {
        lineOriginPoint[2] *= -1;
    }
    lineOriginPoint[1] += lineOriginPoint[3];
    if (lineOriginPoint[1] > height || lineOriginPoint[1] < 190) {
        lineOriginPoint[3] *= -1;
    }
};

var runLinesArr = function() {
    colorMode(HSB);
    for (var i = 0; i < linesArr.length; i++) {
        linesArr[i].run();
    }
    colorMode(RGB);
    runOriginPoint();
};

var scene01 = function() {
    fill(0, 0, 0, 25);
    rect(200, 200, 400, 400);
    
    fill(115, 97, 255);
    stroke(0, 230, 255);
    strokeWeight(4);
    rect(200, 80, 220, 150);
    rst();
    strokeWeight(1);
    
    drawEquates();
    
    
    textSize(50);
    fill(0, 0, 0);
    text(gameTitle, 200, 80);
    
    fill(44, 242, 225);
    text(gameTitle, 201, 83);
    
    // overcover
    fill(166);
    fill(255, 0, 0);
    stroke(0, 230, 255);
    strokeWeight(4);
    rect(201, 167, 409, 25);
    rect(221, -8, 409, 25);
    noStroke();
    rect(38, 80, 100, 160);
    rect(363, 80, 100, 160);
    strokeWeight(1);
    runLinesArr();
    rst();
    colorMode(HSB);
    for (var i = 0; i < 20; i++) {
        fill(255 - i * 5.5, 255, 255);
        rect(43, 0 + i * 4, 88, 10);
        rect(357, 0 + i * 4, 90, 10);
        
        rect(43, 160 - i * 4, 88, 10);
        rect(357, 160 - i * 4, 90, 10);
    }
    colorMode(RGB);
};

var addButtons = function() {
    buttons.push(new button([0, 1], [200, 365], ["Start", 14], [60, 30], function() {
    sT.change([1, 0]);
}));

    buttons.push(new button([1, 0], [200, 365], ["Next", 14], [80, 40], function() {
        if (!instructionsRead) {
            sT.change([1, 1]);
        } else {
            sT.change([2, 0]);
        }
    }));
    
    buttons.push(new button([1, 0], [118, 250], ["I", 14], [80, 40], function() {
        singlePlayerTimer[0] = true;
    }));
    
    buttons.push(new button([1, 0], [290, 250], ["II", 14], [80, 40], function() {
        singlePlayerTimer[0] = false;
    }));
    
    buttons.push(new button([1, 0], [330, 325], ["Easy", 14], [80, 20], function() {
        difficultySettingArr[0] = 0;
        makeEquationsFunction(difficultySettingArr[0]);
    }));
    buttons.push(new button([1, 0], [330, 355], ["Hard", 14], [80, 20], function() {
        difficultySettingArr[0] = 1;
        makeEquationsFunction(difficultySettingArr[0]);
    }));
    
    buttons.push(new button([1, 0], [200, 150], [scoreLimit[2][1], 14], [80, 40], function() {
    scoreLimit[1] = 1;
    scoreLimit[0] = scoreLimit[2][scoreLimit[1]];
    }));
    
    buttons.push(new button([1, 0], [300, 150], [scoreLimit[2][2], 14], [80, 40], function() {
    scoreLimit[1] = 2;
    scoreLimit[0] = scoreLimit[2][scoreLimit[1]];
    }));
    
    buttons.push(new button([1, 0], [100, 150], [scoreLimit[2][0], 14], [80, 40], function() {
    scoreLimit[1] = 0;
    scoreLimit[0] = scoreLimit[2][scoreLimit[1]];
    }));
    
    
    buttons.push(new button([1, 1], [200, 365], ["Start", 14], [80, 40], function() {
    sT.change([2, 0]);
    }));
    
    buttons.push(new button([2, 1], [200, 365], ["Reset", 14], [80, 40], function() {
    sT.change([1, 0]);
    idea.resetGame();
    }));
    
};addButtons();
var fireworksArrFront = [];
var fireworksArrBack = [];
fill(196, 65, 65);
var spark = function(arr) {
    this.p = [0, 0];
    this.v = [random(-1, 1), random(-3 -1)];
    this.dead = [false, floor(random(400, 700))];
    this.c1 = color(arr[0], arr[1], arr[2]);
    this.draw = function() {
        pushMatrix();
        translate(this.p[0], this.p[1]);
        fill(this.c1);
        ellipse(0, 0, 6, 6);
        popMatrix();
    };
    this.update = function() {
        this.p[0] += this.v[0];
        this.p[1] += this.v[1];
        this.v[1] += 0.05;
        if (!this.dead[0]) {
            this.dead[1]--;
            if (this.dead[1] <= 0) {
                this.dead[0] = true;
            }
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var rwbCount = 0;
var firework = function(px, py, vx, vy, t, c) {
    this.state = 0;
    this.type = t;
    this.p = [px, py];
    this.v = [vx, vy];
    this.colors = [[196, 65, 65], [255, 255, 255], [0, 179, 255]];
    
    this.c1 = rwbCount;
    rwbCount = (rwbCount +1) % 3;
    this.tempColor = this.colors[this.c1];
    this.fillC1 = color(this.tempColor[0], this.tempColor[1], this.tempColor[2]);
    this.sparks = [];
    this.numOfSparks = 20;
    
    this.explode = function() {
        this.state = 1;
        for (var i = 0; i < this.numOfSparks; i++) {
            var offColors = [];
            for (var j = 0; j < 3; j++) {
                var amount = this.tempColor[j];
                if (amount === 255) {
                    amount += r(-60, 0);
                } else if (amount === 0) {
                    amount += r(0, 60);
                } else {
                    amount += r(-60, 60);
                }
                
                amount = max(amount, 0);
                amount = min(amount, 255);
                offColors.push(amount);
            }
            
            this.sparks.push(new spark(offColors));
        }
    };
    this.type0State0 = function() {
        fill(this.fillC1);
        ellipse(0, 0, 6, 6);
    };
    this.type0State1 = function() {
        for (var s = this.sparks.length-1; s>= 0; s--) {
            this.sparks[s].run();
            if (this.sparks[s].dead[0]) {
                this.sparks.splice(s, 1);
            }
        }
        if (this.sparks.length === 0) {
            this.state = 2;
        }
    };
    this.draw = function() {
        if (this.state === 0) {
            pushMatrix();
            translate(this.p[0], this.p[1]);
            if (this.type === 0) {
                this.type0State0();
            }
            popMatrix();
        } else if (this.state === 1) {
            pushMatrix();
            translate(this.p[0], this.p[1]);
            if (this.type === 0) {
                this.type0State1();
            }
            popMatrix();
        }
    };
    this.update = function() {
        if (this.state === 0) {
            this.p[0] += this.v[0];
            this.p[1] += this.v[1];
            this.v[1] += 0.06;
            if (this.v[1] >= 1) {
                this.explode();
            }
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var launcher = function(x, y, xVel, yVel) {
    this.p = [x, y];
    this.vel = [xVel, yVel];
    this.cannonAim = [false, 0, 700, 50, 62];
    this.runCannon = function() {
        var t = this.cannonAim;
        if (!t[0]) {
            if (t[1] > 0) {
                t[1]--;
            } else {
                if (t[3] > t[4]) {
                    t[3]--;
                } else if (t[3] < t[4]) {
                    t[3]++;
                } else {
                    t[2] = floor(random(600, 800));
                    t[1] = t[2];
                    t[4] = floor(random(50, 65));
                }
            }
        }
    };
    
    this.fireworkArr = [0, 0, 100, 0, 0]; // front timer timer reset type color
    
    
    this.runFireworkArr = function() {
        var t = this.fireworkArr;
        if (t[1] > 0) {
            t[1]--;
        } else {
            if (!this.cannonAim[0]) {
            t[0] = floor(random(2));
            if (t[0]) {
                fireworksArrBack.push(new firework(this.p[0], this.p[1], this.vel[0], this.vel[1], t[3], t[4]));
            } else {
                fireworksArrFront.push(new firework(this.p[0], this.p[1], this.vel[0], this.vel[1], t[3], t[4]));
            }
            t[1] = t[2];
            }
        }
    };
    this.update = function() {
        this.runCannon();
        this.runFireworkArr();
    };
    this.run = function() {
        this.update();
        //println(fireworksArrFront.length + " / " + fireworksArrBack.length);
        
    };
};
var winLauncher = new launcher(59, 239, 2, -4);
var drawCannon = function() {
    pushMatrix(); // left cannon
    translate(34, 274);
    scale(0.54);
    var t = winLauncher.cannonAim[3];
    rotate(-t);
    noFill();
    stroke(181, 121, 9);
    strokeWeight(8);
    ellipse(-32, -10, 100, 100);
    stroke(173, 173, 173);
    for (var i = 0; i < 8; i++) {
        pushMatrix();
        translate(-20, 0);
        rotate(45 * i);
        line(0, 0, 40, 0);
        popMatrix();
    }
    strokeWeight(1);
    
    
    noStroke();
    fill(255, 0, 255);
    rect(0, 0, 176, 36);
    fill(238, 255, 0);
    rect(70, 0, 10, 36);
    noFill();
    stroke(181, 121, 9);
    strokeWeight(8);
    ellipse(-20, 0, 100, 100);
    strokeWeight(1);
    stroke(255, 255, 255);
    strokeWeight(3);
    for (var i = 0; i < 8; i++) {
        pushMatrix();
        translate(-20, 0);
        rotate(45 * i);
        line(0, 0, 40, 0);
        popMatrix();
    }
    popMatrix();
};

var scene10 = function() {
    background(181, 181, 181);
    textSize(20);
    fill(0, 0, 0);
    text("Game Length", 200, 50);
    text(scoreLimit[0], 200, 90);
    text("Single Player", 118, 200);
    text("Two Player", 293, 200);
    text("Difficulty", 328, 293);
    
    
    fill(97, 212, 120);
    text("Game Length", 201, 52);
    text(scoreLimit[0], 201, 92);
    text("Single Player", 119, 202);
    text("Two Player", 294, 202);
    text("Difficulty", 329, 295);
    
    
    noFill();
    stroke(255, 0, 26);
    for (var i = 0; i < scoreLimit[2].length; i ++) {
        if (scoreLimit[0] === scoreLimit[2][i]) {
            rect(99 + i * 100, 148, 88, 47);
        }
    }
    if (singlePlayerTimer[0]) {
        rect(117, 248, 88, 47);
    } else {
        rect(289, 249, 88, 47);
    }
    if (difficultySettingArr[0] === 0) {
        rect(329, 324, 88, 26);
    } else {
        rect(329, 353, 88, 26);
    }
    
    
    
    noStroke();
};
var keyRow = function(arr, x, y) {
    pushMatrix();
    translate(x, y);
    textSize(15);
    for (var i = 0; i < arr.length; i++) {
        pushMatrix();
        translate(i * 50, 0);
        fill(194, 194, 194);
        rect(-2 , 2, 30, 30);
        fill(255, 255, 255);
        rect(0, 0, 30, 30);
        fill(255, 0, 0);
        text(arr[i], 0, 0);
        popMatrix();
    }
    
    popMatrix();
};
var drawMouse = function(x, y) {
    pushMatrix();
    translate(x, y);
    fill(255);
    ellipse(0, -31, 50, 42);
    ellipse(0, -20, 50, 65);
    ellipse(0, -4, 50, 65);
    
    fill(194, 194, 194);
    arc(-4, -31, 39, 37, 180, 270);
    arc(4, -31, 39, 37, -90, 0);
    
    fill(0, 47, 255);
    ellipse(0, -39, 6, 18);
    noFill();
    stroke(143, 143, 143);
    strokeWeight(4);
    arc(-18, 15, 40, 90, 0, 90);
    strokeWeight(1);
    noStroke();
    
    popMatrix();
};
var scene11 = function() {
    if (!instructionsRead) {
        instructionsRead = true;
    }
    background(0, 0, 0);
    textSize(20);
    fill(255, 255, 255);
    text("This is a two player game. One player will\nuse the mouse and the other player will\nuse the left hand side of the keyboard. ", 200, 50);
    keyRow(["Q", "W", "E", "R"], 50, 200);
    keyRow(["A", "S", "D", "F"], 50, 240);
    keyRow(["Z", "X", "C", "V"], 50, 280);
    
    drawMouse(325, 235);
    fill(255);
    rect(266, 239, 8, 200);
    
    rect(150, 172, 240, 8);
    rect(150, 140, 240, 8);
    
    rect(330, 172, 120, 8);
    rect(330, 140, 120, 8);
    
    rect(34, 155, 8, 26);
    rect(386, 155, 8, 26);
    fill(30, 255, 0);
    textSize(20);
    text("Player 1", 136, 155);
    text("Player 2", 329, 155);
    
};

var scene20 = function() {
    background(255, 0, 0);
    stroke(0, 0, 0);
    runSinglePlayerTimer();
    idea.drawAnswer();
    idea.drawScoreLimit();
    for (var i = 0; i < 4; i++) {
        for (var j = 0; j < 3; j++) {
            fill(255, 255, 255);
            rect(50 + i * 100, 150 + j * 100, 100, 100);
        }
    }
    
    idea.drawSpaces();
    idea.drawScore();
    idea.drawLetterKeyArrs();
};
var scene21 = function() {
    winLauncher.run();
    background(0, 0, 0);
    for (var i = 0; i < fireworksArrBack.length; i++) {
        fireworksArrBack[i].run();
        if (fireworksArrBack[i].state === 2) {
            fireworksArrBack.splice(i, 1);
        }
    }
    
    fill(255, 255, 255);
    textSize(30);
    text("The Winner is", 200, 50);
    text("Your time was", 200, 190);
    fill(0, 30, 255);
    text("The Winner is", 201, 52);
    text("Your time was", 201, 191);
    
    
    var winnerName = "Undefined";
    if (idea.score[0] >= scoreLimit[0]) {
        winnerName = "Player 1";
    } else if (idea.score[1] >= scoreLimit[0]) {
        winnerName = "Player 2";
    }
    
    fill(255, 255, 255);
    textSize(70);
    text(winnerName, 200, 100);
    textSize(50);
    text(singlePlayerTimer[3] + " Seconds", 240, 250);
    fill(0, 30, 255);
    textSize(70);
    text(winnerName, 201, 102);
    textSize(50);
    text(singlePlayerTimer[3] + " Seconds", 242, 251);
    
    runLight(19, 17, 2, 19, 20, 13, 0);
    runLight(379, 18, 3, 15, 20, 13, 0);
    runLight(379, 298, 0, 19, 20, 13, 2);
    runLight(19, 277, 1, 13, 20, 13, 2);
    
    for (var i = 0; i < fireworksArrFront.length; i++) {
        fireworksArrFront[i].run();
        if (fireworksArrFront[i].state === 2) {
            fireworksArrFront.splice(i, 1);
        }
    }
    drawCannon();
    rst();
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
    if (scene[0] === 0 && scene[1] === 0) {
        scene[1] = 1;
    }
    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].scene[0] === scene[0] && buttons[i].scene[1] === scene[1]) {
            if (buttons[i].mouseIn()) {
                buttons[i].onClick();
            }
        }
    }
    if (scene[0] === 2 && scene[1] === 0) {
        idea.mouseCheck();
    }
};

keyPressed = function() {
    if (scene[0] === 2 && scene[1] === 0) {
        idea.keyCheck();
    }
};















































































