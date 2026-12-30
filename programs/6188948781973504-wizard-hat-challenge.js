textAlign(CENTER, CENTER);
rectMode(CENTER);

{
var scrambleThePuzzleForPostGameWinners = false;
var showConnections = true;
var lws = function(p0, p1, segments) {
    
    this.point0 = p0;
    this.point1 = p1;
    this.numberOfSegments = segments;
    this.currentSegment = 0;
    this.firing = false;
    this.shorten = 1.00;
    this.lineGrowthChanger = [0.0, 1.0, 0.1];
    this.lineSegmentsCalculated = [];
    
    this.calculateSegments = function() {
        for (var i = 0; i < this.numberOfSegments; i++) {
            var x0 = lerp(this.point0[0], this.point1[0], i/this.numberOfSegments);
            var y0 = lerp(this.point0[1], this.point1[1], i/this.numberOfSegments);
            var x1 = lerp(this.point0[0], this.point1[0], (this.shorten+i)/this.numberOfSegments);
            var y1 = lerp(this.point0[1], this.point1[1], (this.shorten+i)/this.numberOfSegments);
            
            this.lineSegmentsCalculated.push([x0, y0, x1, y1]);
        }
    }; 
    this.calculateSegments();
    
    this.changingLength = true;
    
    this.drawInit = function() {
        var t = this.lineSegmentsCalculated[this.currentSegment];
        var t2 = lerp(t[2], t[0], 1 - this.lineGrowthChanger[0]);
        var t3 = lerp(t[3], t[1], 1 - this.lineGrowthChanger[0]);
        line(t[0], t[1], t2, t3);
        if (this.lineGrowthChanger[1] !== 1.0) {
            this.lineGrowthChanger[1] = 1.0;
        }
        if (this.lineGrowthChanger[0] < 1) {
            this.lineGrowthChanger[0] += this.lineGrowthChanger[2];
        }
    };
    
    this.drawOmega = function() {
        var t = this.lineSegmentsCalculated[this.currentSegment];
        var t2 = lerp(t[2], t[0], this.lineGrowthChanger[1]);
        var t3 = lerp(t[3], t[1], this.lineGrowthChanger[1]);
        
        line(t2, t3, t[2], t[3]);
        if (this.lineGrowthChanger[0] !== 0) {
            this.lineGrowthChanger[0] = 0;
        }
        if (this.lineGrowthChanger[1] > 0) {
            this.lineGrowthChanger[1] -= this.lineGrowthChanger[2];
        }
    };
    
    this.drawSegment = function() {
        var t = this.lineSegmentsCalculated[this.currentSegment];
        line(t[0], t[1], t[2], t[3]);
    };
    
    
    this.draw = function() {
        if (this.changingLength) {
            if (this.currentSegment === 0) {
                this.drawInit();
            } else if (this.currentSegment === this.numberOfSegments-1) {
                this.drawOmega();
            } else {
                this.drawSegment();
            }
        } else {
            this.drawSegment();
        }
    };
    
    this.update = function() {
        if (this.firing) {
            if (frameCount % 3 === 0) {
                this.currentSegment++;
                if (this.currentSegment > this.numberOfSegments-1) {
                    this.currentSegment = 0;
                    this.firing = false;
                }
            }
        }
    };
    this.run = function() {
        
        if (this.firing) {
            stroke(251, 255, 0);
            this.draw();
            this.update();
        }
    };
};

var scene = 0;
var page = [0, 3];
var moveList = [];
var toggles = [];
var winCheck = function() {};

var toggle = function(p, iArr) {
    this.p = p;
    this.i = iArr[0];
    this.neighbors = [];
    this.trueNeighbors = [];
    this.toggled = false;
    this.r = 10;
    this.lineSegments = [];
    this.shineNeighbors = function() {
        for (var i = 0; i < this.lineSegments.length; i++) {
            this.lineSegments[i].firing = true;
        }
    };
    this.mw = function() {
        return dist(mouseX, mouseY, this.p[0], this.p[1]) < this.r;
    };
    this.getNeighbors = function() {
        for (var i = 1; i < iArr.length; i++) {
            this.neighbors.push(iArr[i]);
            this.trueNeighbors.push(toggles[iArr[i]]);
            this.lineSegments.push(new lws(this.p, toggles[iArr[i]].p, 6));
        }
    };
    this.onClick = function() {
        moveList.push(this.i);
        this.toggled = !this.toggled;
        this.shineNeighbors();
        for (var i = 0; i < this.trueNeighbors.length; i++) {
            this.trueNeighbors[i].toggled = !this.trueNeighbors[i].toggled;
        }
        winCheck();
    };
    this.onClickShuffle = function() {
        this.toggled = !this.toggled;
        for (var i = 0; i < this.trueNeighbors.length; i++) {
            this.trueNeighbors[i].toggled = !this.trueNeighbors[i].toggled;
        }
    };
    this.draw = function() {
        pushMatrix();
        translate(this.p[0], this.p[1]);
        noStroke();
        fill(255, 0, 0);
        if (this.toggled) {
            fill(16, 204, 82);
        }
        ellipse(0, 0, this.r * 2, this.r * 2);
        textSize(10);
        fill(0, 0, 0);
        text(this.i, 0, 0);
        popMatrix();
    };
    this.drawNeighborConnects = function() {
        if (this.neighbors.length === 0) {
            this.getNeighbors();
        }
        stroke(255, 255, 255);
        for (var i = 0; i < this.neighbors.length; i++) {
            if (showConnections) {
                var t = this.trueNeighbors[i].p;
                line(this.p[0], this.p[1], t[0], t[1]);
            }
        }
        strokeWeight(3);
        for (var i = 0; i < this.lineSegments.length; i++) {
            this.lineSegments[i].run();
        }
        strokeWeight(1);
    };
    this.run = function() {
        this.draw();
    };
};

var addToggle = function(p, iArr) {
    toggles.push(new toggle(p, iArr));
};

var addToggleHat = function() {
addToggle([200, 50], [0, 1, 2]);

addToggle([175, 100], [1, 0, 2, 3, 4]);
addToggle([225, 100], [2, 0, 1, 4, 5]);

addToggle([150, 150], [3, 1, 4, 6, 7]);
addToggle([200, 150], [4, 1, 2, 3, 5, 7, 8]);
addToggle([250, 150], [5, 2, 4, 8, 9]);

addToggle([125, 200], [6, 3, 7]);
addToggle([175, 200], [7, 3, 4, 6, 8]);
addToggle([225, 200], [8, 4, 5, 7, 9]);
addToggle([275, 200], [9, 8, 5]);
};
addToggleHat();

var toggleList = [0, 1, 3, 7, 9];
for (var i = 0; i < toggleList.length; i++) {
    toggles[toggleList[i]].toggled = true;
}

var shuffle = function() {
    for (var i = 0; i < 100; i++) {
        var chosen = floor(random(toggles.length));
        toggles[chosen].onClickShuffle();
        
    }
};
if (scrambleThePuzzleForPostGameWinners) {
    shuffle();
}
var drawToggles = function() {
    textSize(14);
    for (var i in toggles) {
        toggles[i].drawNeighborConnects();
    }
    for (var i in toggles) {
        toggles[i].run();
    }
    
    
};


winCheck = function() {
    for (var i = 0; i < toggles.length; i++) {
        if (!toggles[i].toggled) {
            return false;
        }
    }
    scene = 2;
    var temp = "";
    temp += "moveList [";
    temp += moveList;
    temp += "]";
    println(temp);
};

var oC = [color(48, 48, 48), color(201, 201, 201), color(12, 212, 26)];
var sText = function(t, x, y) {
    var temp = page[0] % 2;
    fill(oC[temp]);
    text(t, 20 + x, 20 + y, width - 40, height - 40);
    
    fill(oC[2]);
    text(t, 21 + x, 22 + y, width - 40, height - 40);
    
};

var page0 = function() {
        noStroke();
        for (var i = 0; i < 200; i++) {
            fill(i);
            rect(200, 1 + i * 2, 402, 2);
        }
        textSize(30);
        sText("Wizard Hat\nChallenge", 0, -167);
        
        textSize(16);
        sText('You sit alone in a simple, warm, dark tavern. You look around the room and notice many kind patrons here. An older man with a long beard walks into the tavern. As he looks around the room also, he sees you and quickly makes his way towards you.\n\n "What a grand fine night to spend with scholared company." he says, sitting down besides you. Looking him over, you notice he has a very odd and unique pointed hat. A deep blue hat with stars upon it. Mesmerized you watch as it seems to almost shimmer and move on its own.', 0, 21);
        if (frameCount > 750 && frameCount % 30 < 15) {
            textSize(10);
            text("Click When\nDone Reading", 354, 30);
        }
};
var page1 = function() {
        textSize(16);
        sText('"Allow me to be direct. I am a traveling wizard and I often make a bit of coin on the side by challenging bright young minds like yourself. You see, This hat here is of a magical variety, and as you press in upon one area, it reverses the folds of the areas connected to it. It sounds a bit complicated, but I assure you it is quite simple once you get the hang of it.\n\nI want you to press my hat just properly to toggle all the areas green. Remember as you press on certain areas you will affect other parts of the hat. Pass the puzzle with the least number of moves and you will be credited upon the hats history of puzzle solvers extraordinaire."', 0, 2);
        
};
var page2 = function() {
    
        
        textSize(16);
        sText('As you take the hat in your hands, you begin to inspect it closely. "This looks like a fun challenge" you think. You begin to wonder the least amount of moves needed to solve the hat properly\n\nLooking at you, the wizard says, "When you solve the puzzle, your move history will be given from the hat. Remember to include it in your comments if you wish to make it onto the puzzle solvers historical wall. Good luck and above all have fun learning."', 0, 0);
        
};

var page2Slide = [0, 3];
var bg0 = 0;

var historyList = function() {
    this.fullList = [];
    this.shortList = [];
    
    this.addPlayerToList = function(name, moveArr) {
        this.fullList.push([name, moveArr.length, moveArr]);
    };
    this.addAllPlayersToList = function() {
        // this.addPlayerToList("The Wizard", [1,2,5,7,8]);
        
        this.addPlayerToList("The Multiverse Hero", [4,6,4,4,9,9,0,0,0,3,9,8,0,7,8,5,4,3,5,6,2,5,3,0,1,5,8,6,0,1,0,2,2,9,6,1,0,5,3]);
        this.addPlayerToList("Timeless Canyon", [7,2,5,1,8]);
        
        this.addPlayerToList("Cody The Coder", [5,7,4,2,8,4,1]);
        this.addPlayerToList("Jayce B.", [5,2,1,8,5,7,5]);
        this.addPlayerToList("Orange Octopus", [4,6,1,2,5,4,7,6,8]);
        
    };
    this.addAllPlayersToList();
    
    this.makeShortList = function() {
        
        this.fullList.sort(function(a, b) {return a[1] - b[1];});
        
        var temp = min(7, this.fullList.length);
        
        for (var i = 0; i < temp; i++) {
            this.shortList.push(this.fullList[i]);
        }
        
    };this.makeShortList();
    this.draw = function() {
        textSize(20);
        fill(255, 255, 255);
        for (var i = 0; i < this.shortList.length; i++) {
            var t = this.shortList[i];
            pushMatrix();
            translate(0, 500 + i * 28);
            textAlign(LEFT, CENTER);
            text(t[0], -180, 0);
            textAlign(RIGHT, CENTER);
            text(t[1] + " moves", 180, 0);
            textAlign(CENTER, CENTER);
            
            popMatrix();
        }
        
    };
    this.run = function() {
        this.draw();
    };
    
};
var winners = new historyList();
var drawTitleAndHat = function() {
    if (bg0 === 0) {
    textSize(30);
    sText("Wizard Hat Challenge", 0, 35);
    fill(17, 0, 255);
    triangle(100, 215, 200, 11, 300, 215);
    
    
    fill(255, 255, 255);
    for (var i = 0; i < 11; i++) { // 20
        for (var j = 0; j < 6; j++) {
        var maximum = 0 + i * 7.8;
        var starSize = random(0.5, 4);
        var amt = random(0, maximum);
        if (floor(random(2)) < 0.5) {
            amt *= -1;
        }
        ellipse(200 + amt, 46 + i * 13.8 + random(-4, 4), starSize, starSize);
        }
    }
    
    fill(17, 15, 150);
    quad(100, 215, 117, 180, 282, 180, 300, 215);
    
    
    
    bg0 = get();
    } else {
        image(bg0, 0, 0);
    }
};
var drawMoveList = function() {
    textSize(10);
    fill(255, 0, 0);
    text("Move List " + moveList, 30, 136, width - 60, height - 60);
};
}

draw = function() {
    if (scene === 0) {
        var temp = page[0] % 2;
        if (temp === 0) {
            background(oC[1]);
        } else if (temp === 1) {
            background(oC[0]);
        }
        if (page[0] === 0) {
            page0();
        } else if (page[0] === 1) {
            page1();
        } else if (page[0] === 2) {
            page2();
        }
    }
    pushMatrix();
    translate(0, page2Slide[0]);
    if (scene >= 1) {
        background(255, 255, 255);
        
        drawTitleAndHat();
        drawToggles();
        drawMoveList();
    }
    if (scene === 2) {
        fill(255, 0, 0);
        textSize(30);
        text("Congratulations", 200, 280);
        if (page2Slide[0] > -400) {
            page2Slide[0] -= page2Slide[1];
        }
    }
    textSize(14);
    fill(0, 0, 0);
    rect(200, 600, 400, 400);
    pushMatrix();
    translate(200, 20);
    fill(255, 79, 255);
    textSize(30);
    text("Puzzle Solvers Historical Wall", 0, 430);
    fill(255, 255, 255);
    winners.run();
    
    popMatrix();
    
    popMatrix();
};

mouseClicked = function() {
    if (scene === 1) {
    for (var i in toggles) {
        if (toggles[i].mw()) {
            toggles[i].onClick();
        }
    }
    
    } else if (scene === 0) {
        page[0]++;
        if (page[0] >= page[1]) {
            scene = 1;
        }
    }
};














