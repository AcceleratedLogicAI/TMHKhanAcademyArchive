// Find the different one and click it! Click directly on it for a point. If you miss it there is no punishment, you just get a new puzzle.


var r = function(v0, v1) {
    if (!v1) {v1 = v0; v0 = 0;}
    return floor(random(v0, v1));
};
var mW = function(x0, y0, x1, y1) {
    return mouseX >= x0 && mouseY >= y0 && mouseX <= x1 && mouseY <= y1;
};

var scenes = ["Title", "Menu", "Game", "Results"];
var scene = 0;

{
var superText = function(message, x, y, r) {
    pushMatrix();
    translate(x, y);
    rotate(r);
    text(message, 0, 0);
    popMatrix();
};
var gridSizes = [5, 10, 20];
var difficulties = ["Easy", "Medium", "Hard"];
var difficulty = 1;
var timer = [0, 62, 0, true];
var correct = 0;
var grid = [];
var originalDifferences = [["0", "O"], ["l", "1"], ["M", "N"], ["b", "d"], ["a", "e"], ["S", "5"], ["A", "V"], ["D", "B"], ["8", "9"], ["B", "P"], ["R", "P"], ["E", "F"], ["Z", "2"], ["Q", "O"], ["1", "L"], ["4", "A"]];
var differences = [["0", "O"], ["l", "1"], ["M", "N"], ["b", "d"], ["a", "e"], ["S", "5"], ["A", "V"], ["D", "B"], ["8", "9"], ["B", "P"], ["R", "P"], ["E", "F"], ["Z", "2"], ["Q", "O"], ["1", "L"], ["4", "A"]];
var differentChoice = r(differences.length);
var space = function(i, j) {
    this.i = i;
    this.j = j;
    this.sizes = [[25, 25], [25, 25], [14, 14]];
    this.wh = this.sizes[difficulty];
    this.hwh = [this.wh[0]/2, this.wh[1]/2];
    this.xborder = 10;
    this.yborder = 10;
    this.x = this.xborder + this.wh[0] + this.i * this.wh[0];
    this.y = this.yborder + this.wh[1] + this.j * this.wh[1];
    this.different = false;
    this.cheat = false;
    this.mouseIn = function() {
        return mouseX > this.x - this.hwh[0] && mouseY > this.y - this.hwh[1] && mouseX < this.x + this.hwh[0] && mouseY < this.y + this.hwh[1];
    };
    this.textLetter = function() {
        textSize(14);
        var temp = [0, 0];
        temp[0] = differences[differentChoice][0];
        temp[1] = differences[differentChoice][1];
        fill(9, 44, 125);
        if (this.different) {
            text(temp[1], 0, 0);
        } else {
            text(temp[0], 0, 0);
        }
        
    };
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(48, 227, 255);
        if (this.mouseIn()) {
            fill(187, 114, 252);
        }
        if (this.cheat) {
            if (this.different) {
                fill(255, 0, 0);
            }
        }
        rect(0, 0, this.wh[0], this.wh[1]);
        
        this.textLetter();
        popMatrix();
    };
    this.run = function() {
        this.draw();
    };
};
}
{
var makeGrid = function() {
    grid = [];
    for (var i = 0; i < gridSizes[difficulty]; i++) {
        var temp = [];
        for (var j = 0; j < gridSizes[difficulty]; j++) {
            temp.push(new space(i, j));
        }
        grid.push(temp);
    }
};
var makePuzzle = function() {
    makeGrid();
    var temp = [r(grid.length), r(grid.length)];
    grid[temp[0]][temp[1]].different = true;
    differentChoice = r(differences.length);
};
var startGame = function() {
    makePuzzle();
    timer[0] = 0;
    correct = 0;
};startGame();

var drawScore = function() {
    pushMatrix();
    translate(157, 352);
    fill(4, 0, 255);
    stroke(0, 191, 255);
    strokeWeight(9);
    rect(0, 0, 280, 80, 8);
    fill(0, 251, 255);
    textSize(40);
    textAlign(LEFT, CENTER);
    text("Score", -130, 0);
    
    textAlign(RIGHT, CENTER);
    text(correct, 130, 0);
    textAlign(CENTER, CENTER);
    textSize(14);
    popMatrix();
};
var drawTimer = function() {
    pushMatrix();
    translate(353, 52);
    fill(4, 0, 255);
    stroke(0, 191, 255);
    strokeWeight(7);
    rect(0, 0, 60, 60, 8);
    fill(0, 255, 115);
    textSize(12);
    textAlign(CENTER, CENTER);
    text("TIMER", 0, -12);
    var temp = timer[1] - timer[0] - 1;
    textAlign(CENTER, CENTER);
    text(temp, 0, 14);
    textAlign(CENTER, CENTER);
    textSize(14);
    popMatrix();
};
var updateTimer = function() {
    if (timer[2] !== second()) {
        timer[0]++;
    }
    if (timer[0] >= timer[1]) {
        // times up
        scene = 3;
    }
    timer[2] = second();
};
var runTimer = function() {
    drawTimer();
    if (!timer[3]) {
        updateTimer();
    }
};
var drawPause = function() {
    pushMatrix();
    translate(353, 225);
    fill(4, 0, 255);
    stroke(0, 191, 255);
    strokeWeight(7);
    rect(0, 0, 60, 60, 8);
    fill(0, 255, 115);
    noStroke();
    rect(-7, 0, 6, 30, 8);
    rect(7, 0, 6, 30, 8);
    fill(0, 0, 0);
    textSize(14);
    text("PAUSE", 0, 50);
    
    popMatrix();
};
var runSpaces = function() {
    for (var i = 0; i < grid.length; i++) {
        for (var j = 0; j < grid[i].length; j++) {
            grid[i][j].run();
        }
    }
};

var checkIfCorrect = function() {
    for (var i = 0; i < grid.length; i++) {
        for (var j = 0; j < grid[i].length; j++) {
            if (grid[i][j].mouseIn()) {
                if (grid[i][j].different) {
                    correct++;
                }
            }
        }
    }
    makePuzzle();
};
var displayPaused = function() {
    pushMatrix();
    translate(147, 155);
    rotate(-45);
    scale(1 + sin(frameCount * 10) * 0.05);
    stroke(0, 17, 255);
    fill(0, 251, 255);
    rect(0, 0, 250, 100, 6);
    fill(0, 140, 255);
    textSize(50);
    text("PAUSED", 0, 0);
    textSize(14);
    popMatrix();
};
var drawEyes = function() {
    pushMatrix();
    translate(318, 80);
    fill(255, 255, 255);
    stroke(112, 98, 112);
    ellipse(-26, 0, 50, 50);
    ellipse(7, 0, 50, 50);
    fill(0, 0, 0);
    ellipse(-38, 10, 20, 20);
    ellipse(-7, 13, 20, 20);
    popMatrix();
    noStroke();
};
var drawDifficulty = function() {
    
    pushMatrix();
    translate(200, 64);
    fill(110, 193, 245);
    rect(0, 0, 70, 50);
    fill(172, 118, 247);
    rect(0, -43, 70, 25);
    fill(12, 153, 31);
    rect(52, 0, 30, 50);
    fill(16, 230, 191);
    rect(-52, 0, 30, 50);
    fill(0, 0, 0);
    text(difficulties[difficulty], 0, 0);
    
    text("Difficulty", 0, -45);
    popMatrix();
};
var drawDifferences = function() {
    
    for (var i = 0; i < differences.length; i++) {
        fill(255, 255, 255);
        rect(350, 20 + i * 20, 10, 10);
        
        fill(0);
        text(differences[i], 376, 20 + i * 20);
    }
};
var resetGame = function() {
    timer[0] = 0;
    correct = 0;
};
}

var titleScene = function() {
    noStroke();
    fill(47, 206, 224);
    rect(200, 200, 400, 400);
    fill(14, 7, 143);
    rect(200, 200, 360, 360, 8);
    
    fill(232, 235, 26);
    textSize(50);
    superText("ODD", 137, 110, -20);
    fill(39, 207, 196);
    superText("ODD", 135, 112, -20);
    
    
    fill(39, 207, 196);
    textSize(129);
    superText("1", 205, 85, -4);
    
    fill(232, 235, 26);
    superText("1", 202, 90, -4);
    
    
    fill(232, 235, 26);
    textSize(67);
    superText("OUT", 135, 177, -20);
    fill(39, 207, 196);
    superText("OUT", 133, 180, -20);
    
    pushMatrix();
    translate(226, 381);
    rotate(19);
    scale(2.68, 2.08);
    fill(255, 255, 255);
    rect(0, 0, 100, 100);
    fill(0, 0, 0);
    textSize(14);
    for (var i = 0; i < 7; i++) {
        for (var j = 0; j < 6; j++) {
            if (i !== 0 || j !== 0) {
                text("l", -40 + i * 12, -30 + j * 14);
            }
        }
    }
    text("1", -40, -30);
    popMatrix();
    
    drawEyes();
    // border
    fill(47, 206, 224);
    rect(200, 395, 400, 31);
    
    rect(395, 200, 31, 400);
    
    fill(255, 217, 0);
    textSize(21);
    superText("Click To", 306, 158);
    superText("Start", 306, 200, sin(frameCount * 1.00) * 15);
    
};

var drawmenuBg = function() {
    for (var i = 0; i < 50; i++) {
        for (var j = 0; j < 50; j++) {
            fill(0, 251 - i * 2, 255 - j * 3);
            rect(398 - i * 8, 1 + j * 8, 8, 8);
        }
    }
};
var menuScene = function() {
    drawmenuBg();
    textSize(14);
    fill(255, 255, 255);
    rect(350, 360, 80, 50);
    fill(22, 201, 123);
    rect(160, 333, 80, 50);
    fill(75, 242, 172);
    rect(165, 330, 80, 50);
    
    fill(0, 0, 0);
    text("Start", 350, 360);
    text("RESET LIST", 165, 330);
    drawDifferences();
    drawDifficulty();
    
    text("Select a difficulty level", 183, 127);
    
    text("Any differences too hard on your eyes?\nRemove a few here and keep your favorites.", 164, 188);
    
    text("Remove too many?\nReset the list below.", 165, 243);
    
    text("→", 315 + sin(frameCount * 8) * 8, 180);
    text("↑", 195, 105 - sin(frameCount * 8) * 4);
    text("↓", 165, 280 - sin(frameCount * 8) * 4);
    
};
var gameScene = function() {
    background(0, 119, 255);
    if (!timer[3]) {runSpaces();} else {displayPaused();}
    drawScore();
    runTimer();
    drawPause();
};
var cpuText = function(m, x, y, s) {
    if (!s) {s=1;}
    pushMatrix();
    translate(x, y);
    scale(s);
    fill(14, 242, 37);
    for (var i = 0; i < 10; i++) {
        fill(16, 100 + i * 12, 2);
        textSize(20);
        text(m, 0 + i * 0.5, 0 + i * 0.5);
    }
    popMatrix();
};

var highScores = [
    ["Denisons5", 45, "PROMISE", 42, "SP", 41],
    ["ChickenFarmer", 20, "PandaProgram", 19],
    ["Ahsȯka Tano", 13, "CHUM", 11]
    ];
var dancingSneks = function() {
    this.rotatedX = function(x, y, z, theta) {
        return x * cos(theta) - z * sin(theta);
    };
    {
    this.off = [181, 126];
    
    this.scl = 7;
    
    this.p = [0.1, 0, 0];
    
    this.d = [0, 0, 0, 0.01];
    
    this.a = 10;
    this.b = 28;
    this.c = 8/3;

    this.points = [];

    this.angle = 0;
    this.rotateSpeed = 0.20;
    this.hasBG = floor(random(0, 2));
    }
    this.drawSnek = function(v) {
    beginShape();
    for (var i = 0; i < this.points.length; i++) {
        stroke((frameCount * v[0]) % 255, 255, 255);
        vertex(this.rotatedX(this.points[i][v[1]], this.points[i][v[2]], this.points[i][v[3]], this.angle%360)*this.scl + this.off[0], this.points[i][v[4]]*this.scl + this.off[1]);
    }
    endShape();
    };
    
    this.draw = function() {
        if (this.hasBG) {
            fill(frameCount * 0.02, 255, 255, 3);
            rect(0, 0, width, height);
        }
    
        this.drawSnek([3, 1, 1, 2, 1]);
        
        this.drawSnek([3, 1, 2, 1, 0]);
        
        this.drawSnek([2, 0, 1, 0, 2]);
        
        this.drawSnek([2, 2, 0, 1, 2]);
        
        this.drawSnek([1, 2, 2, 2, 0]);
        
        this.drawSnek([1, 1, 1, 1, 0]);
    };
    
    this.update = function() {
        for (var j = 0; j < 2; j++) {
            this.d[0] = (this.a * (this.p[1] - this.p[0])) * this.d[3];
            this.d[1] = (this.p[0] * (this.b - this.p[2]) - this.p[1]) * this.d[3];
            this.d[2] = (this.p[0] * this.p[1] - this.c * this.p[2]) * this.d[3];
            this.p[0] += this.d[0];
            this.p[1] += this.d[1];
            this.p[2] += this.d[2];
            if (this.points.length < 300) {
                this.points.push([this.p[0], this.p[1], this.p[2]]);
            } else {
                this.points.push([this.p[0], this.p[1], this.p[2]]);
                this.points.splice(0, 1);
            }
        }
        this.angle += this.rotateSpeed;
    };
    
    this.run = function() {
        noFill();
        colorMode(HSB);
        strokeWeight(2);
        this.draw();
        this.update();
        colorMode(RGB);
        stroke(0, 0, 0);
    };
};
var ds = new dancingSneks();
var drawHighScores = function() {
    pushMatrix();
    translate(200, 155);
    fill(3, 89, 7, 180);
    rect(0, 0, 372, 131);
    
    fill(29, 237, 36, 180);
    rect(0, 0, 130, 131);
    textSize(14);
    fill(25, 255, 94);
    text("EASY", -122, -46);
    text(highScores[0][0] + " " + highScores[0][1], -122, -9);
    text(highScores[0][2] + " " + highScores[0][3], -122, 29);
    
    fill(0, 115, 25);
    text("MEDIUM", 0, -46);
    text(highScores[1][0] + " " + highScores[1][1], -0, -9);
    text(highScores[1][2] + " " + highScores[1][3], -0, 29);
    
    fill(25, 255, 94);
    text("HARD", 122, -46);
    text(highScores[2][0] + " " + highScores[2][1], 122, -9);
    text(highScores[2][2] + " " + highScores[2][3], 122, 29);
    
    popMatrix();
};

var resultsScene = function() {
    fill(0, 0, 0, 3);
    rect(200, 200, 401, 401);
    ds.run();
    
    cpuText("Your Score\n" + correct, 200, 36, 1.3);
    
    
    
    drawHighScores();
    
    
    
    
    fill(3, 89, 7);
    rect(60, 365, 90, 40);
    fill(4, 255, 0);
    text("Reset", 60, 365);
};

draw = function() {
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    noStroke();
    
    if (scene === 0) {
        titleScene();
    } else if (scene === 1) {
        menuScene();
    } else if (scene === 2) {
        gameScene();
    } else if (scene === 3) {
        resultsScene();
    }
};

mouseClicked = function() {
    //println(mouseX + " / " + mouseY);
    if (scene === 0) {
        scene = 1;
    } else if (scene === 1) {
        // menu buttons
        if (mW(310, 335, 385, 385)) {
            scene = 2;
        } else if (mW(130, 40, 163, 90)) {
            if (difficulty > 0) {
                difficulty--;
            }
        } else if (mW(236, 40, 268, 90)) {
            if (difficulty < 2) {
                difficulty++;
            }
        } else if (mW(125, 305, 206, 355)) {
            
            differences = [];
            for (var i = 0; i < originalDifferences.length; i++) {
                differences.push(originalDifferences[i]);
            }
        } else {
            for (var i = differences.length - 1; i >= 0;  i--) {
                if (mW(345, 15 + i * 20, 355, 25 + i * 20)) {
                    if (differences.length > 7) {
                        differences.splice(i, 1);
                    }
                }
            }
        }
    } else if (scene === 2) {
        if (mW(320, 195, 380, 250)) {
            timer[3] = !timer[3];
        }
        checkIfCorrect();
    } else if (scene === 3) {
        if (mW(15, 345, 100, 385)) {
            resetGame();
            scene = 0;
        }
    }
};





