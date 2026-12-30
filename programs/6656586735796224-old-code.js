
// scene control
var scenes = ["Title", "Settings", "Game", "Results", "High Score"];
var currentScene = scenes[0];

// controls
var keys = [];
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};

// tools
var drawAll = function(arr) {
    for (var i in arr) {
        arr[i].draw();
    }
};
var runAll = function(arr) {
    for (var i = arr.length - 1; i >= 0; i--) {
        arr[i].run();

        if (arr[i].dead) {
            arr.splice(i, 1);
        }
    }
};

// drawing tools
var superE = function(x, y, w, h, r) {
    pushMatrix();
    translate(x, y);
    rotate(r);
    ellipse(0, 0, w, h);
    popMatrix();
};
var superT = function(x, y, w, h, r) {
    pushMatrix();
    translate(x, y);
    rotate(r);
    triangle(0, -h, w, h, -w, h);
    popMatrix();
};
var superR = function(x, y, w, h, r) {
    pushMatrix();
    translate(x, y);
    rotate(r);
    rect(0, 0, w, h);
    popMatrix();
};
var trap = function(x, y, w, h, wg) {
    pushMatrix();
    translate(x, y);
    
    quad(-w, 0, w, 0, w + wg, h, -w - wg, h);
    
    popMatrix();
};
var overRect = function(x, y, w, h) {
    return mouseX > x - w / 2 && mouseX < x + w / 2 && mouseY > y - h / 2 && mouseY < y + h / 2;
};

// variables
var presentColors = [color(227, 53, 227), color(235, 191, 30), color(23, 171, 212), color(4, 201, 47), color(255, 0, 0)];
var nextPresentColor = 0;
var countTimer = [-1, 0];
var santaSpeedArray = [0.5, 1, 1.5, 3.0];
var globalSantaSpeed = [1, 1];
var gearCoolArr = [0, 10];
var present = function(c1) {};
var score = [0, 50];
var projectiles = [];
var houses = [];
var stars = [];
var presents = [];
var darkHouses = [];
var clouds = [];
var backgroundValues = [];
var oddColors = [];

rectMode(CENTER);
textAlign(CENTER, CENTER);
noStroke();


// functions

{

var hitBoxesOverlap = function(a, b) {
    return a[0] - a[2] / 2 < b[0] + b[2] / 2 &&
           a[0] + a[2] / 2 > b[0] - b[2] / 2 &&
           a[1] - a[3] / 2 < b[1] + b[3] / 2 &&
           a[1] + a[3] / 2 > b[1] - b[3] / 2;
};

var sweptHitBox = function(previousX, currentX, y, w, h, target) {
    var left = min(previousX, currentX) - w / 2;
    var right = max(previousX, currentX) + w / 2;

    var top = y - h / 2;
    var bottom = y + h / 2;

    return left < target[0] + target[2] / 2 &&
           right > target[0] - target[2] / 2 &&
           top < target[1] + target[3] / 2 &&
           bottom > target[1] - target[3] / 2;
};

var leaderBoard = function() {
    this.places = [];
    this.placesMaxLength = 7;
    
    
    this.addPlace = function(arr) {
        this.places.push(arr);
        this.places.sort(function(a, b) {
            var timeA = a[1] * 60 + a[2];
            var timeB = b[1] * 60 + b[2];
        
            return timeA - timeB;
        });
    
        if (this.places.length > this.placesMaxLength) {
            this.places.splice(this.places.length - 1, 1);
        }
    };

    
    
    this.makeList = function() {
        this.addPlace(["Happy", 23, 80]);
        this.addPlace(["Holidays", 24, 90]);
        
        this.addPlace(["and", 25, 45]);
        
        this.addPlace(["Season's", 26, 62]);
        this.addPlace(["Greetings", 27, 90]);
        
        this.addPlace(["Merry", 28, 62]);
        this.addPlace(["Christmas", 29, 90]);
        
    };
    
    this.makeList();
    
    
    
    this.draw = function() {
        pushMatrix();
        translate(300, 300);
        fill(239, 255, 212);
        rect(0, 0, 300, 400);
        
        fill(173, 19, 19);
        rect(0, -140, 280, 100);
        
        fill(120, 11, 11);
        rect(0, 165, 280, 50);
        textSize(40);
        textAlign(CENTER, CENTER);
        var m = "Santa's\nBest List";
        fill(0);
        text(m, 0, -140);
        fill(255, 230, 0);
        text(m, 0, -137);
        
        textSize(24);
        var m = "Be Good to all";
        fill(0);
        text(m, 0, 165);
        fill(251, 255, 0);
        text(m, 0, 167);
        
        textSize(20);
        textAlign(LEFT, CENTER);
        for (var i = 0; i < this.places.length; i++) {
            pushMatrix();
            translate(0, -60 + i * 30);
            fill(207, 72, 72);
            
            if (i % 2 === 0) {fill(130, 17, 17);}
            if (i === 0) {
                fill(22, 227, 53);
                if (frameCount % 50 < 25) {
                    fill(64, 255, 54);
                }
            }
            rect(0, 0, 280, 20);
            
            textAlign(LEFT, CENTER);
            
            fill(0);
            text(1 + i + ")", -132, 0);
            
            fill(255);
            text(1 + i + ")", -131, 1);
            
            var t = this.places[i];
            var m = t[0] + "";
            
            textAlign(LEFT, CENTER);
            fill(0);
            text(m, -103, 0);
            
            fill(255);
            text(m, -102, 1);
            
            textAlign(RIGHT, CENTER);
            m = t[1] + " min " + t[2] + "";
            
            fill(0);
            text(m, 133, 0);
            
            fill(255);
            text(m, 132, 1);
            
            popMatrix();
        }
        
        popMatrix();
        textAlign(CENTER, CENTER);
    };
    this.update = function() {
        
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var highScoreBoard = new leaderBoard();
    
var gearShift = function(value) {
    if (value === 1) {
        globalSantaSpeed[0] = min(santaSpeedArray.length - 1, globalSantaSpeed[0] + 1);
        globalSantaSpeed[1] = santaSpeedArray[globalSantaSpeed[0]];
        
    } else if (value === -1) {
        globalSantaSpeed[0] = max(0, globalSantaSpeed[0] - 1);
        globalSantaSpeed[1] = santaSpeedArray[globalSantaSpeed[0]];
    }
};
var runGears = function() {
    if (gearCoolArr[0] !== 0) {
        gearCoolArr[0] = max(0, gearCoolArr[0] - 1);
    }
};



var foreGroundItem = function() {
    this.types = ["Steve The Snowman", "Small Tree"];
    this.type = floor(random(this.types.length));
    this.x = width + 20;
    this.y = floor(random(490, 560));
    
    this.treeXs = [random(-2, 3), random(-2, 3), floor(random(0, 2))];
    this.snowHat = floor(random(0, 2));
    
    this.hatColors = [color(5, 173, 245), color(247, 243, 10), color(227, 176, 25), color(184, 39, 184), color(10, 138, 29), color(235, 32, 9)];
    this.hatColor = floor(random(this.hatColors.length));
    
    this.hatC1 = this.hatColors[this.hatColor];
    this.dead = false;
    
    this.drawSmTree = function() {
        scale(2);
        fill(120, 85, 4);
        rect(0, 0, 8, 40);
        ellipse(0, 20, 8, 8);
        
        
        fill(19, 115, 35);
        ellipse(0, -20, 30, 24);
        
        
        
        fill(87, 66, 8);
        rect(this.treeXs[0], 18, 1, 8);
        rect(this.treeXs[1], 8, 1, 8);
        
        if (this.treeXs[2]) {
            fill(51, 51, 51);
            ellipse( 0, -3, 4, 3);
        }
    };
    this.drawSnowman = function() {
        fill(186, 186, 186);
        ellipse(0, 0, 44, 40);
        
        fill(194, 194, 194);
        ellipse(0, -20, 35, 30);
        
        fill(207, 207, 207);
        ellipse(0, -40, 20, 20);
        
        // eyes
        fill(0, 0, 0);
        ellipse(-4, -42, 3, 3);
        ellipse(4, -42, 3, 3);
        
        // mouth
        fill(0, 0, 0);
        ellipse(0, -32, 2, 2);
        ellipse(2, -33, 2, 2);
        ellipse(4, -33.5, 2, 2);
        ellipse(6, -35, 2, 2);
        
        ellipse(-2, -33, 2, 2);
        ellipse(-4, -33.5, 2, 2);
        ellipse(-6, -35, 2, 2);
        
        
        // nose
        fill(242, 171, 29);
        ellipse(0, -38, 3, 3);
        superT(0, -33, 1, 5, 180);
        
        fill(163, 111, 8); // arms
        superR(16, -29, 20, 2, -45);
        superR(22, -32, 8, 2, -14);
        superR(17, -33, 8, 2, -80);
        
        fill(125, 83, 6);
        superR(-16, -29, 20, 2, 45);
        superR(-22, -32, 8, 2, 14);
        superR(-18, -36, 8, 2, 100);
        
        
        fill(0, 0, 0); // buttons
        ellipse(0, -24, 2, 2);
        ellipse(0, -18, 2, 2);
        ellipse(0, -11, 2, 2);
        
        if (this.snowHat === 1) {
            fill(0, 0, 0); // hat
            ellipse(0, -48, 28, 8);
            fill(59, 59, 59);
            rect(0, -58, 16, 20);
            fill(135, 31, 8);
            rect(0, -51, 16, 2);
        
            fill(51, 51, 51);
            ellipse(0, -68, 16, 5);
        } else if (this.snowHat === 2) {
            fill(227, 227, 227); // hat
            
            for (var i = 0; i < 4; i++) {
                superR(0, -61, 12, 2, i * 45);
                
            }
            fill(217, 217, 217);
            ellipse(0, -61, 6, 6);
            
            fill(this.hatC1); // hat
            ellipse(0, -53, 19, 14);
            ellipse(-8, -48, 3, 14);
            ellipse(8, -48, 3, 14);
            
            fill(207); // hat
            ellipse(0, -47, 12, 4);
            
        }
        
        
    };
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        if (this.type === 0) {
            this.drawSnowman();
        } else if (this.type === 1) {
            this.drawSmTree();
        }
        
        popMatrix();
    };
    this.update = function() {
        this.x -= 1 * globalSantaSpeed[1];
        if (this.x <= -20) {
            this.dead = true;
        }
    };
    this.run = function() {
        this.draw();
        this.update();
        
    };
};
var foreGroundFunction = function() {
    this.itemArray = [];
    this.spawnTimer = [0, 600];
    
    this.spawner = function() {
        this.spawnTimer[0]--;
        if (this.spawnTimer[0] <= 0) {
            this.spawnTimer[0] = this.spawnTimer[1];
            this.itemArray.push(new foreGroundItem());
        }
    };
    
    
    this.draw = function() {
        runAll(this.itemArray);
    };
    this.update = function() {
        this.spawner();
        
        
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var sam = new foreGroundFunction();



var onHitEffect = [false, 0, 100];
var runOnHitEffect = function() {
    if (onHitEffect[0]) {
        onHitEffect[1]++;
        if (onHitEffect[1] >= onHitEffect[2]) {
            onHitEffect[1] = 0;
            onHitEffect[0] = false;
        }
    }
};
var drawSantaHead = function(x, y, s) {
    pushMatrix();
    
    translate(x, y);
    scale(s);
    
    // The head
    noStroke();
    fill(255, 229, 127);
    ellipse(0, 0, 200, 200);
    
    if (onHitEffect[0]) {
        strokeWeight(1);
        fill(0, 0, 0);
        ellipse(0, 60, 60, 50);
    } else {
        // The mouth
        strokeWeight(5);
        stroke(0, 0, 0);
        noFill();
        arc(0, -10, 141, 135, 58, 125);
    }
    
    var eyeSize = 30;
    if (onHitEffect[0]) {
        eyeSize = 40;
    }
    
    // The left eye
    noStroke();
    fill(242, 223, 223);
    ellipse(35, -20, eyeSize, eyeSize);
    
    fill(0, 0, 0);
    ellipse(35, -20, eyeSize, eyeSize);
    
    // The right eye
    fill(242, 223, 223);
    ellipse(-35, -20, eyeSize, eyeSize);
    
    fill(0, 0, 0);
    ellipse(-35, -20, eyeSize, eyeSize);
    
    // The nose
    fill(219, 195, 107);
    ellipse(6, 18, 8, 8);
    ellipse(-6, 18, 8, 8);
    
    // The beard
    fill(255, 255, 255, 150);
    ellipse(0, 98, 25, 25);
    ellipse(10, 94, 25, 25);
    ellipse(5, 81, 25, 25);
    ellipse(10, 106, 25, 25);
    ellipse(23, 100, 25, 25);
    ellipse(21, 77, 25, 25);
    ellipse(27, 87, 25, 25);
    ellipse(36, 94, 25, 25);
    ellipse(47, 85, 25, 25);
    ellipse(38, 71, 25, 25);
    ellipse(54, 69, 25, 25);
    ellipse(60, 73, 25, 25);
    ellipse(55, 59, 25, 25);
    ellipse(68, 59, 25, 25);
    ellipse(69, 48, 25, 25);
    ellipse(61, 39, 25, 25);
    ellipse(78, 43, 25, 25);
    ellipse(73, 32, 25, 25);
    ellipse(10, 37, 25, 25);
    ellipse(26, 34, 25, 25);
    ellipse(41, 30, 25, 25);
    ellipse(57, 30, 25, 25);
    
    ellipse(-10, 94, 25, 25);
    ellipse(-5, 81, 25, 25);
    ellipse(-10, 106, 25, 25);
    ellipse(-23, 100, 25, 25);
    ellipse(-21, 77, 25, 25);
    ellipse(-27, 87, 25, 25);
    ellipse(-36, 94, 25, 25);
    ellipse(-47, 85, 25, 25);
    ellipse(-38, 71, 25, 25);
    ellipse(-54, 69, 25, 25);
    ellipse(-60, 73, 25, 25);
    ellipse(-55, 59, 25, 25);
    ellipse(-68, 59, 25, 25);
    ellipse(-69, 48, 25, 25);
    ellipse(-61, 39, 25, 25);
    ellipse(-78, 43, 25, 25);
    ellipse(-73, 32, 25, 25);
    ellipse(-10, 37, 25, 25);
    ellipse(-26, 34, 25, 25);
    ellipse(-41, 30, 25, 25);
    ellipse(-57, 30, 25, 25);
    
    // The hat
    fill(222, 3, 3);
    beginShape();
    vertex(-76, -67);
    vertex(-51, -142);
    vertex(-88, -119);
    vertex(-40, -171);
    vertex(0, -164);
    vertex(76, -67);
    endShape();
    
    strokeWeight(2);
    stroke(194, 8, 8);
    line(-51, -142, -45, -158);
    
    // The hat brim
    noStroke();
    fill(255, 255, 255, 245);
    ellipse(-63, -66, 40, 40);
    ellipse(-48, -66, 40, 40);
    ellipse(-29, -66, 40, 40);
    ellipse(-11, -66, 40, 40);
    ellipse(8, -66, 40, 40);
    ellipse(29, -66, 40, 40);
    ellipse(47, -66, 40, 40);
    ellipse(69, -66, 40, 40);
    
    // The top of the hat
    ellipse(-86, -121, 45, 45);
    
    popMatrix();
};


var snowEffect = function() {
    this.snow0 = [];
    this.snow1 = [];
    
    this.amount0 = 200;
    this.amount1 = 100;
    
    for (var i = 0; i < this.amount0; i++) {
        this.snow0.push([floor(random(0, width + 50)), floor(random(-50, 490)), floor(random(1, 4))]);
    }
    for (var i = 0; i < this.amount1; i++) {
        this.snow1.push([floor(random(0, width + 150)), floor(random(0, height)), floor(random(3, 5))]);
    }
    
    
    this.draw0 = function() {
        for (var i = 0; i < this.snow0.length; i++) {
            var t = this.snow0[i];
            fill(117, 117, 117);
            ellipse(t[0], t[1], t[2], t[2]);
        }
    };
    
    this.draw1 = function() {
        for (var i = 0; i < this.snow1.length; i++) {
            var t = this.snow1[i];
            fill(232, 232, 232);
            ellipse(t[0], t[1], t[2], t[2]);
        }
    };
    this.update = function() {
        for (var i = 0; i < this.snow0.length; i++) {
            
            this.snow0[i][0] -= 0.15 * globalSantaSpeed[1];
            
            this.snow0[i][1] += 0.5;
            if (this.snow0[i][1] > 490 || this.snow0[i][0] < -5) {
                this.snow0[i][0] = floor(random(0, width)) + 100;
                this.snow0[i][1] = floor(random(-20, -5));
            }
        }
        
        
        
        
        
        for (var i = 0; i < this.snow1.length; i++) {
            
            this.snow1[i][0] -= 0.25 * globalSantaSpeed[1];
            
            this.snow1[i][1] += 0.85;
            if (this.snow1[i][1] > height || this.snow1[i][0] < -5) {
                this.snow1[i][0] = floor(random(0, width)) + 100;
                this.snow1[i][1] = floor(random(-20, -5));
            }
        }
    };
    
};
var letItSnow = new snowEffect();

var runCountTimer = function() {
    var t = second();
    var t2 = countTimer;
    if (t2[1] !== t) {
        t2[1] = t;
        t2[0]++;
    }
};
var displayCountTimer = function() {
    pushMatrix();
    translate(185, 77);
    fill(255, 0, 0);
    rect(0, 0, 100, 20);
    fill(255, 255, 255);
    rect(0, 0, 90, 16);
    fill(0);
    var t = countTimer[0];
    var m = 0;
    var t2 = 0;
    
    if (t >= 60) {
        m = floor(t/60);
        t2 = t % 60;
    }
    if (m === 0) {
        text(t + " s", 0, 0);
    } else {
        text(m + " m " + t2 + " s", 0, 0);
    }
    popMatrix();
};

var santa = function() {
    this.x = 195;
    this.y = 154;
    this.presentTimer = [0, 150];
    this.moveSpeed = 3;
    this.wh = [100, 50];
    this.xBorder = [0, width - this.wh[0]/2];
    this.yBorder = [this.wh[1]/2, 200];
    this.lifeArr = [3, 3];
    this.drawFaceLife = function() {
        fill(255, 0, 0);
        ellipse(0, 0, 30, 30);
    };
    this.drawLife = function() {
        pushMatrix();
        translate(160, 30);
        for (var i = 0; i < this.lifeArr[1]; i++) {
            if (this.lifeArr[0] > i) {
                drawSantaHead(0, 0, 0.15);
                translate(40, 0);
            }
        }
        
        popMatrix();
    };
    
    this.getHitBox = function() {
        return [
            this.x,
            this.y,
            this.wh[0],
            this.wh[1]
        ];
    };

    this.drawPresentTimer = function() {
        
        var t = this.presentTimer;
        rectMode(CORNER);
        pushMatrix();
        translate(16, 57);
        fill(255, 0, 0);
        rect(0, 0, 100, 10);
        fill(255, 255, 255);
        rect(0, 2, 100 - (t[0] / t[1]) * 100, 6);
        
        rectMode(CENTER);
        popMatrix();
    };
    this.drawGearShifter = function() {
        pushMatrix();
        translate(65, 75);
        
        
        fill(255, 0, 0);
        
        rect(0, 0, 100, 4);
        rect(0, 10, 100, 4);
        rect(-48, 5, 4, 10);
        rect(48, 5, 4, 10);
        
        
        
        pushMatrix();
        translate(-35 + globalSantaSpeed[0] * 20, 0);
        
        fill(181, 181, 181);
        ellipse(-8, 2, 10, 10);
        
        
        fill(255, 64, 43);
        ellipse(0, 0, 20, 20);
        
        fill(255, 255, 255);
        ellipse(0, 0, 16, 16);
        textSize(14);
        fill(0, 0, 0);
        text(1 + globalSantaSpeed[0], 0, 0);
        popMatrix();
        popMatrix();
    };
    this.dropPresent = function() {
        var t = this.presentTimer;
        
        if (t[0] === 0) {
            t[0] = t[1];
            presents.push(new present(this.x, this.y, nextPresentColor));
            nextPresentColor = floor(random(presentColors.length));
        }
        
        
    };
    this.updateTimer = function() {
        var t = this.presentTimer;
        if (t[0] !== 0) {
            t[0] = max(t[0] - 1, 0);
        }
    };
    this.drawSleigh = function() {
        var t = this.presentTimer;
        pushMatrix();
        translate(this.x - 10, this.y);
        scale(0.5, 0.5);
        
        // The bag
        noStroke();
        fill(186, 87, 0);
        ellipse(-34, -19, 62, 62);
        
        triangle(-47, -39, -47, -55, -59, -50);
        
        
        // The sleigh
        strokeWeight(5);
        stroke(189, 164, 0);
        fill(224, 0, 0);
        beginShape();
        vertex(82, -54);
        bezierVertex(96, -20, 134, 15, 92, 27);
        vertex(-30, 27);
        bezierVertex(-77, 30, -70, -39, -58, -41);
        bezierVertex(-52, 18, 96, -4, 82, -54);
        endShape();
        
        
        // Sliding things
        noFill();
        beginShape();
        vertex(-74, 48);
        vertex(57, 49);
        bezierVertex(165, 51, 130, 10, 114, 33);
        endShape();
        
        line(-34, 28, -45, 47);
        line(60, 28, 46, 47);
        
        
        // The rocket
        noStroke();
        fill(97, 92, 92);
        arc(-87, -5, 37, 37, -90, 90);
        
        stroke(255, 111, 0, 170);
        fill(247, 255, 0, 170);
        triangle(-89, -19, -89, 8, 
        -110 - (globalSantaSpeed[0] * 30), 
        -8 + sin(frameCount * 20) * 5);
        if (globalSantaSpeed[0] >= 2) {
            stroke(0, 4, 255, 170);
            fill(0, 255, 208, 170);
            
            triangle(-89, -19, -89, 8, 
        -50 - (globalSantaSpeed[0] * 25), 
        -8 + sin(frameCount * 20) * 3);
        }
        
        // The christmas lights string
        noFill();
        stroke(25, 115, 2);
        beginShape();
        vertex(84, -51);
        bezierVertex(89, 21, 12, 3, 8, -4);
        bezierVertex(-23, 29, -69, -12, -58, -42);
        endShape();
        
        
        // The lights
        noStroke();
        fill(255, 127, 127, 150);
        ellipse(86, -25, 15, 15);
        ellipse(25, 8, 15, 15);
        ellipse(-53, -3, 15, 15);
        
        fill(255, 3, 3);
        ellipse(86, -25, 7, 7);
        ellipse(25, 8, 7, 7);
        ellipse(-53, -3, 7, 7);
        
        fill(144, 255, 127, 150);
        ellipse(68, -14, 15, 15);
        ellipse(-5, -1, 15, 15);
        ellipse(-54, -24, 15, 15);
        
        fill(0, 255, 0);
        ellipse(68, -14, 7, 7);
        ellipse(-5, -1, 7, 7);
        ellipse(-54, -24, 7, 7);
        
        fill(255, 238, 127, 150);
        ellipse(61, 4, 15, 15);
        ellipse(-21, 14, 15, 15);
        
        fill(247, 255, 0);
        ellipse(61, 4, 7, 7);
        ellipse(-21, 14, 7, 7);
        
        fill(127, 253, 255, 150);
        ellipse(44, -3, 15, 15);
        ellipse(-33, -1, 15, 15);
        
        fill(0, 251, 255);
        ellipse(44, -3, 7, 7);
        ellipse(-33, -1, 7, 7);
        if (t[0] === 0) {
            fill(presentColors[nextPresentColor]);
            rect(0, this.wh[1]/2, 40, 40);
            noFill();
            stroke(255, 255, 0);
            superE(11, 0, 20, 11, -35);
            superE(-11, 0, 20, 11, 35);
            noStroke();
            fill(0, 50);
            rect(0, 13, 40, 8);
            
            fill(255, 242, 0);
            rect(0, 25, 5, 40);
        }
        popMatrix();
    };
    
    this.draw = function() {
        this.drawPresentTimer();
        this.drawLife();
        this.drawGearShifter();
        displayCountTimer();
        runCountTimer();
        this.drawSleigh();
        
        pushMatrix();
        translate(this.x, this.y);
        fill(255, 0, 0);
        //rect(0, 0, this.wh[0], this.wh[1]); // hit box
        popMatrix();
        
    };
    
    this.movement = function() {
        //println(keyCode);
        runGears();
        if (keys[RIGHT] || keys[68]) {
            this.x = min(this.x + this.moveSpeed, this.xBorder[1]);
        } else if (keys[LEFT] || keys[65]) {
            this.x = max(this.x - this.moveSpeed, this.wh[0]/2);
        }
        
        if (keys[UP] || keys[87]) {
            this.y = max(this.y - this.moveSpeed, this.yBorder[0]);
        } else if (keys[DOWN] || keys[83]) {
            this.y = min(this.y + this.moveSpeed, this.yBorder[1]);
        }
        
        if (keys[32]) {
            this.dropPresent();
        } else if (keys[81] && gearCoolArr[0] === 0) {
            gearShift(-1);
            gearCoolArr[0] = gearCoolArr[1];
        } else if (keys[69] && gearCoolArr[0] === 0) {
            gearShift(1);
            gearCoolArr[0] = gearCoolArr[1];
        }
        
    };
    this.update = function() {
        this.movement();
        this.updateTimer();
    };
    this.run = function() {
        this.draw();
        this.update();
    };
    
};
var Santa = new santa();


var fogLayers = function() {
    
    this.x = 300;
    this.y = 450;
    this.w = 602;
    this.h = 72;
    
    this.patches = [];
    
    for (var i = 0; i < 24; i++) {
        var a = 5 * -1 * random(0.05, 0.1);
        this.patches.push([
            -300 + i * 25, 
            floor(random(-23, 25)), 
            a, 
            floor(random(70, 120))
            
            
            ]);
    }
    this.runPatches = function() {
        for (var i = 0; i < this.patches.length; i++) {
            //println(i);
            var t = this.patches[i];
            pushMatrix();
            translate(t[0], t[1]);
            fill(130, 130, 130, 80);
            ellipse(0, 0, t[3], 10);
            popMatrix();
        }
    };
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(60, 140);
        rect(0, 0, this.w, this.h);
        this.runPatches();
        
        popMatrix();
    };
    this.update = function() {
        for (var i = 0; i < this.patches.length; i++) {
            var t = this.patches[i];
            
            t[0] += t[2];
        
            if (t[0] < -350) {
                t[1] = floor(random(-23, 25));
                t[3] = floor(random(70, 120));
                t[0] = 300 + t[3];
            }
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var fogMachine = new fogLayers();

var house = function() {
    this.x = 200;
    this.y = 423;
    
    this.colors = [color(7, 115, 12), color(115, 10, 10), color(120, 115, 16), color(166, 109, 16), color(11, 120, 120), color(8, 17, 150), color(130, 16, 130), color(88, 9, 110)];
    this.c1 = floor(random(this.colors.length));
    this.colorChoice = this.colors[this.c1];
    
    this.wall0 = [-26, -104, 4, 50];
    this.wall1 = [26, -104, 4, 50];
    this.speed = 2;
    
    this.offsetX = floor(random(-100, 100));
    
    this.drawChimney = function() {
        
        fill(255, 255, 255, 0);
        var t = this.wall0;
        rect(t[0], t[1], t[2], t[3]);
        
        var t = this.wall1;
        rect(t[0], t[1], t[2], t[3]);
        
        fill(161, 2, 2);
        rect(0, -105, 50, 50);
        
        
        fill(99, 99, 99);
        for (var i = 0; i < 5; i++) {
            for (var j = 0; j < 3; j++) {
                if (i < 4) {
                    rect(-14 + i * 10, -119 + j * 12, 2, 6);
                }
                rect(-19 + i * 10, -114 + j * 12, 2, 6);
            }
        }
        
        for (var j = 0; j < 3; j++) {
            rect(0, -117 + j * 12, 50, 2);
            rect(0, -111 + j * 12, 50, 2);
        }
        
        
        fill(130, 130, 130);
        rect(0, -129, 60, 10);
    };
    this.leftWindowX = floor(random(-6, -3)) * 20;
    this.rightWindowX = floor(random(4, 6)) * 20;
    
    this.windowLights = [false, false];
    if (random(1) < 0.04) {
        if (random(1) < 0.5) {
            this.windowLights[0] = true;
        } else {
            this.windowLights[1] = true;
        }
    }
    
    
    
    this.doorType = floor(random(3));
    
    this.lightC1 = [color(255, 0, 0), color(233, 237, 23), color(17, 219, 222), color(30, 235, 54), color(230, 21, 230), color(247, 161, 22)];
    this.lightsArr = [];
    var ra = floor(random(0, 6));
    for (var i = 0; i < 6; i++) {
        var t = (ra + i) % this.lightC1.length-0;
        this.lightsArr.push(t);
    }
    
    
    
    this.drawLight = function(x, y, c1) {
        pushMatrix();
        translate(x, y);
        
        fill(this.lightC1[c1], 100);
        ellipse(0, 0, 20, 20);
        fill(200, 20);
        ellipse(0, 0, 20, 20);
        
        fill(this.lightC1[c1]);
        ellipse(0, 0, 3, 4);
        popMatrix();
    };
    
    this.drawLeftWindow = function() {
        // The left window
        pushMatrix();
        translate(this.leftWindowX, -13);
        if (this.windowLights[0]) {
            fill(255, 234, 0, 120 + sin(frameCount * 20) * 5);
            rect(0, 0, 52, 59, 15);
        }
        strokeWeight(5);
        stroke(150, 142, 142);
        fill(110, 110, 110);
        if (this.windowLights[0]) {
            fill(237, 220, 29);
            stroke(201, 201, 201);
            
        }
        rect(0, 0, 30, 37);
        
        line(-15, 0, 15, 0);
        
        popMatrix();
        noStroke();
    };
    this.drawRightWindow = function() {
        // The right window
        pushMatrix();
        translate(this.rightWindowX, -13);
        if (this.windowLights[1]) {
            fill(255, 234, 0, 120 + sin(frameCount * 20) * 5);
            rect(0, 0, 52, 59, 15);
        }
        
        strokeWeight(5);
        stroke(148, 139, 139);
        fill(110, 110, 110);
        if (this.windowLights[1]) {
            fill(237, 220, 29); 
            stroke(186, 186, 186);
        }
        rect(0, 0, 30, 37);
        
        line(-15, 0, 15, 0);
        
        popMatrix();
        
        
        strokeWeight(1);
        noStroke();
    };
    this.drawGarlandLights = function() {
        pushMatrix();
        translate(0, 0);
        // draw garland
        noFill();
        strokeWeight(5);
        stroke(14, 92, 0);
        arc(-108, -58, 109, 23, 0, 180);
        arc(0, -58, 104, 23, 0, 180);
        arc(107, -58, 109, 23, 0, 180);
        noStroke();
        
        this.drawLight(-140, -47, this.lightsArr[0]);
        this.drawLight(-108, -42, this.lightsArr[1]);
        this.drawLight(-76, -47, this.lightsArr[2]);
        
        this.drawLight(-32, -47, this.lightsArr[3]);
        this.drawLight(0, -42, this.lightsArr[4]);
        this.drawLight(32, -47, this.lightsArr[5]);
        
        this.drawLight(76, -47, this.lightsArr[0]);
        this.drawLight(108, -42, this.lightsArr[1]);
        this.drawLight(140, -47, this.lightsArr[2]);
        
        
        
        popMatrix();
    };
    this.drawDoor = function() {
        stroke(107, 72, 6);
        strokeWeight(2);
        fill(125, 78, 11);
        rect(0, 27, 40, 70);
        strokeWeight(1);
        noStroke();
        if (this.doorType === 1) {
            fill(110, 110, 110);
            rect(0, 27, 26, 59);
            
        } else if (this.doorType === 2) {
            fill(99, 75, 8);
            rect(-10, 10, 13, 30);
            rect(-10, 46, 13, 30);
            rect(9, 10, 13, 30);
            rect(9, 46, 13, 30);
        }
        
        fill(143, 143, 143);
        ellipse(17, 27, 6, 6);
    };
    
    this.reset = function() {
        this.x = width + 300;
        this.c1 = floor(random(this.colors.length));
        this.colorChoice = this.colors[this.c1];
        this.offsetX = floor(random(-100, 100));
        this.leftWindowX = floor(random(-6, -3)) * 20;
        this.rightWindowX = floor(random(4, 6)) * 20;
        this.windowLights = [false, false];
        if (random(1) < 0.04) {
            if (random(1) < 0.5) {
                this.windowLights[0] = true;
            } else {
                this.windowLights[1] = true;
            }
        }
        this.doorType = floor(random(3));
        
        this.lightsArr = [];
        var ra = floor(random(0, 6));
        for (var i = 0; i < 6; i++) {
            var t = (ra + i) % this.lightC1.length-0;
            this.lightsArr.push(t);
        }
    };
    
    this.draw = function() {
        fill(94, 94, 94);
        rect(300, 544, 602, 125);
        
        pushMatrix();
        translate(this.x, this.y);
        this.drawChimney();
        
        pushMatrix();
        translate(this.offsetX, 0);
        
        fill(this.colorChoice);
        rect(0, 0, 300, 126);
        fill(0, 0, 0, 80);
        for (var i = 0; i < 9; i++) {
            rect(0, -50 + i * 14, 300, 1);
        }
        
        
        this.drawGarlandLights();
        
        this.drawLeftWindow();
        this.drawRightWindow();
        
        
        
        strokeWeight(1);
        noStroke();
        this.drawDoor();
        
        fill(71, 71, 71);
        trap(0, -86, 153, 28, 25);
        
        for (var i = 0; i < 8; i++) {
            fill(115, 115, 115);
            rect(0, 68 + i * 11, 43 + i * 4, 10);
        }
        popMatrix();
        
        popMatrix();
    };
    
    this.update = function() {
        this.speed = 1 * globalSantaSpeed[1];
        this.x -= this.speed;
        if (this.x < -300) {this.reset();}
    };
    this.run = function() {
        this.draw();
        this.update();
    };
    
    
};
houses.push(new house());

var darkHouse = function(i) {
    this.x = 10 + i * 60;
    this.y = 451;
    this.hang = floor(random(0, 16));
    this.c1 = floor(random(60, 85));
    this.speed = 0.45 * globalSantaSpeed[1];
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(this.c1);
        rect(0, 0, 38, 30 + this.hang);
        trap(0, -25, 21, 11, 5);
        popMatrix();
    };
    this.update = function() {
        this.speed = 0.45 * globalSantaSpeed[1];
        this.x-= this.speed;
        if (this.x < -20) {
            this.x = width + 30;
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
for (var i = 0; i < 11; i++) {
    darkHouses.push(new darkHouse(i));
}


var cloud = function(i) {
    this.alpha = 200;
    this.x = 130 + i * 300;
    this.y = floor(random(70, 225));
    this.speed = random(-0.4, -0.75);
    
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(80, this.alpha);
        ellipse(0, 0, 60, 30);
        ellipse(40, 0, 60, 30);
        ellipse(69, -17, 60, 30);
        ellipse(20, -17, 50, 20);
        ellipse(80, 0, 60, 30);
        
        fill(180, this.alpha);
        ellipse(0, -25, 60, 30);
        ellipse(40, -37, 60, 30);
        ellipse(69, -40, 60, 30);
        ellipse(20, -38, 50, 20);
        ellipse(53, -23, 60, 30);
        
        
        fill(120, this.alpha);
        ellipse(0, -9, 60, 30);
        ellipse(40, -27, 60, 30);
        ellipse(69, -26, 60, 30);
        ellipse(20, -28, 50, 20);
        ellipse(65, -16, 60, 30);
        
        
        
        popMatrix();
    };
    this.update = function() {
        this.x += this.speed * globalSantaSpeed[1];
        if (this.x <= -300) {
            this.x = 630;
            this.y = floor(random(70, 225));
            this.speed = random(-0.3, -0.75);
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
clouds.push(new cloud(0));
clouds.push(new cloud(1));

var present = function(x, y, c1) {
    this.x = x;
    this.y = y + 28;
    this.c1 = presentColors[c1];
    this.ay = 0.1;
    this.vy = 1;
    this.vx = 0;

    this.rotate = 0;
    this.rotateSpeed = 0;

    this.size = 20;
    this.bounce = 0.65;
    this.friction = 0.99;

    this.house = houses[0];
    this.dead = false;
    this.previousX = this.x;
    this.previousY = this.y;
    this.deliveryBonus = 10;
    
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        rotate(this.rotate);

        fill(this.c1);
        rect(0, 0, this.size, this.size);
        fill(0, 0, 0, 60);
        rect(0, -6, this.size, 4);
        
        fill(255, 251, 0);
        rect(0, 0, 3, this.size);
        
        
        stroke(255, 251, 0);
        noFill();
        superE(-7, -12, 12, 6, 35);
        superE(7, -12, 12, 6, -35);
        noStroke();
        
        popMatrix();
    };

    
    this.checkDelivery = function(previousX, previousY) {
        var h = this.house;
        if (!h || this.dead) {
            return;
        }
    
        var half = this.size / 2;
    
        var chimneyTop = h.y + h.wall0[1] - h.wall0[3] / 2;
    
        var previousBottom = previousY + half;
        var currentBottom = this.y + half;
    
        if (previousBottom < chimneyTop &&
            currentBottom >= chimneyTop) {
    
            var travelY = currentBottom - previousBottom;
            var crossing = (chimneyTop - previousBottom) / travelY;
    
            var crossingX = previousX +
                (this.x - previousX) * crossing;
    
            var houseSpeed = globalSantaSpeed[1];
            var houseX = h.x - houseSpeed * crossing;
    
            var leftEdge = houseX + h.wall0[0] + h.wall0[2] / 2;
            var rightEdge = houseX + h.wall1[0] - h.wall1[2] / 2;
    
            var fits = crossingX - half >= leftEdge - this.deliveryBonus &&
            crossingX + half <= rightEdge + this.deliveryBonus;
            if (fits) {
                score[0]++;
                this.dead = true;
    
                if (score[0] >= score[1]) {
                    currentScene = "Results";
                }
            }
        }
    };
    this.updatePhysics = function() {
        this.vy += this.ay;
        this.x += this.vx;
        this.y += this.vy;

        this.rotate += this.rotateSpeed;

        this.vx *= this.friction;
        this.rotateSpeed *= 0.995;
    };

    
    this.checkWall = function(wall, previousX) {
        var h = this.house;
        if (!h) {return;}
    
        var half = this.size / 2;
    
        var nextHouseX = h.x - h.speed;
    
        var wallX = nextHouseX + wall[0];
        var wallY = h.y + wall[1];
    
        var wallW = wall[2];
        var wallH = wall[3];
    
        var wallBox = [
            wallX,
            wallY,
            wallW,
            wallH
        ];
    
        var presentBox = [
            this.x,
            this.y,
            this.size,
            this.size
        ];
    
        if (!hitBoxesOverlap(presentBox, wallBox)) {
            return;
        }
    
        var previousRelativeX = previousX - h.x - wall[0];
        var currentRelativeX = this.x - nextHouseX - wall[0];
    
        if (previousRelativeX <= 0) {
            
            this.x = wallX - wallW / 2 - half;
    
            this.vx = -max(abs(this.vx) * this.bounce, 1.5);
    
            this.rotateSpeed -= 3;
    
        } else {
            
            this.x = wallX + wallW / 2 + half;
    
            this.vx = max(abs(this.vx) * this.bounce, 1.5);
    
            this.rotateSpeed += 3;
        }
    };

    
    this.checkChimney = function(previousX) {
        if (!this.house) {return;}
    
        this.checkWall(this.house.wall0, previousX);
        this.checkWall(this.house.wall1, previousX);
    };

    
    this.update = function() {
        var previousX = this.x;
        var previousY = this.y;
    
        this.updatePhysics();
    
        this.checkDelivery(previousX, previousY);
    
        if (!this.dead) {
            this.checkChimney(previousX);
        }
    
        if (this.y - this.size / 2 > height) {
            this.dead = true;
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};

var projectile = function(arr) {
    this.types = ["Bird", "Bat", "Jet"];
    this.type = arr[0];
    this.x = width + 20;
    this.y = floor(random(20, 200));
    this.w = 30;
    this.h = 10;
    
    this.state = [1, 2, 4, 4, 1];
    this.dead = false;
    this.locationState = [0, 0, 50];
    this.speed = 2;
    this.drawHitBox = false;
    
    if (this.type === 2) {
        this.w = 200;
        this.h = 100;
        this.speed = 8;
        this.x = width + this.w;
        this.y = floor(random(20, 100));
        //this.x = 400;
        //this.locationState[0] = 1;
        //this.speed = 0;
        //this.y = 200;
    }
    
    
    this.onHit = function() {
        this.dead = true;
        onHitEffect[0] = true;
        Santa.lifeArr[0]--;
        if (Santa.lifeArr[0] <= 0) {
            currentScene = "Results";
        }
    };
    
    this.stableJet = function() {
        
        fill(0, 255, 247);
        ellipse(-45, -10, 60, 14);
        fill(50);
        superT(53, -19, 12, 20, 16);
        
        fill(90);
        superT(-90, 0, 7, 12, -90);
        rect(22, 0, 85, 20);
        
        superT(61, -19, 12, 20, 16);
        //fill(255, 0, 0);
        ellipse(-33, 0, 114, 25);
        
        fill(120);
        superT(-23, 19, 10, 21, 180);
        superT(32, 19, 19, 24, 183);
        fill(90);
        rect(70, 0, 10, 20);
        rect(77, 0, 5, 16);
        rect(82, 0, 5, 12);
        
        fill(255, 0, 0);
        triangle(110 + sin(frameCount * 40) * 10, 0, 84, -6, 84, 6);
        fill(255, 234, 0);
        triangle(100 + sin(frameCount * 40) * 10, 0, 84, -4, 84, 4);
        
    };
    this.jetState0 = function() {
        this.stableJet();
    };
    this.jetState1 = function() {
        this.stableJet();
    };
    this.jetState2 = function() {
        this.stableJet();
    };
    
    
    this.stableBird = function() {
        fill(255, 0, 0);
        ellipse(0, 0, 25, 6); // body
        ellipse(-8, -1, 10, 10); // head 
        
        superT(13, -2, 3, 7, -104);
        
        fill(0, 0, 0);
        ellipse(-7, -2, 3, 3); // eye
        fill(255, 149, 0);
        superT(-15, 0, 2, 4, -104); // beak
        
    };
    this.birdState0 = function() {
        // wings up
        fill(140, 5, 5);
        superE(5, -5, 16, 4, -30);
        this.stableBird();
        
        fill(140, 5, 5);
        superE(7, -5, 16, 4, -30);
        
    };
    this.birdState1 = function() {
        // wings midway
        fill(140, 5, 5);
        superE(5, -2, 16, 4, 0);
        this.stableBird();
        
        fill(140, 5, 5);
        superE(7, -2, 16, 4, 0);
    };
    this.birdState2 = function() {
        // wings down
        fill(140, 5, 5);
        superE(5, 5, 16, 4, 25);
        this.stableBird();
        
        fill(140, 5, 5);
        superE(7, 5, 16, 4, 25);
    };
    
    
    
    
    this.stableBat = function() {
        fill(74, 74, 74);
        superT(-10, -8, 2, 4, -3); // ears
        
        
        fill(84, 84, 84);
        ellipse(0, 0, 25, 6); // body
        ellipse(-8, -1, 10, 10); // head 
        
        fill(69, 69, 69);
        superT(-4, -8, 2, 4, 3);
        
        fill(0, 0, 0);
        ellipse(-9, -2, 3, 3); // eye
        
        
    };
    this.batState0 = function() {
        // wings up
        fill(107, 107, 107);
        superE(5, -5, 16, 4, -30);
        this.stableBat();
        
        fill(84, 84, 84);
        superE(7, -5, 16, 4, -30);
        
    };
    this.batState1 = function() {
        // wings midway
        fill(107, 107, 107);
        superE(5, -2, 16, 4, 0);
        this.stableBat();
        
        fill(84, 84, 84);
        superE(7, -2, 16, 4, 0);
    };
    this.batState2 = function() {
        // wings down
        fill(107, 107, 107);
        superE(5, 5, 16, 4, 25);
        this.stableBat();
        
        fill(84, 84, 84);
        superE(7, 5, 16, 4, 25);
    };
    
    
    
    
    
    this.stateChange = function() {
        var t = this.state;
        t[2]--;
        if (t[2] <= 0) {
            t[2] = t[3];
            t[0]+= t[4];
            if (t[0] >= t[1] || t[0] <= 0) {
                t[4] *= -1;
            }
        }
    };
    
    this.checkSantaCollision = function(previousX) {
        if (this.locationState[0] !== 1 || this.dead) {
            return;
        }
    
        var santaBox = Santa.getHitBox();
    
        if (sweptHitBox(
            previousX,
            this.x,
            this.y,
            this.w,
            this.h,
            santaBox
        )) {
            this.onHit();
        }
    };

    this.drawState = function() {
        if (this.types[this.type] === "Bird") {
            switch(this.state[0]) {
                case 0 : this.birdState0(); break;
                case 1 : this.birdState1(); break;
                case 2 : this.birdState2(); break;
            }
        } else if (this.types[this.type] === "Bat") {
            switch(this.state[0]) {
                case 0 : this.batState0(); break;
                case 1 : this.batState1(); break;
                case 2 : this.batState2(); break;
            }
        } else if (this.types[this.type] === "Jet") {
            switch(this.state[0]) {
                case 0 : this.jetState0(); break;
                case 1 : this.jetState1(); break;
                case 2 : this.jetState2(); break;
            }
        }
    };
    this.draw = function() {
        pushMatrix();
        if (this.locationState[0] === 1) {
            translate(this.x, this.y);
            this.drawState();
            if (this.drawHitBox) {
                fill(255, 0, 0, 40);
                rect(0, 0, this.w, this.h);
            }
        } else if (this.locationState[0] === 0) {
            pushMatrix();
            translate(width - 20, this.y);
            if (frameCount % 20 < 10) {
            fill(176, 0, 0);
            rect(0, 0, this.w, this.h);
            if (this.type === 2) {
                textSize(40);
                fill(255, 255, 0);
                text("!", -50, 0);
            } else {
                this.drawState();
            }
            this.locationState[1]++;
            if (this.locationState[1] >= this.locationState[2]) {
                this.locationState[0] = 1;
            }
            }
            popMatrix();
        }
        popMatrix();
        
    };
    
    this.update = function() {
        this.stateChange();
    
        if (this.locationState[0] === 1) {
            var previousX = this.x;
    
            this.x -= this.speed * globalSantaSpeed[1];
    
            this.checkSantaCollision(previousX);
    
            if (this.x < -this.w) {
                this.dead = true;
            }
        }
    };

    this.run = function() {
        this.draw();
        this.update();
        
    };
};

var projectileSpawner = function() {
    this.timer = [150, 300];
    this.jetTimer = [2000, 2000];
    this.speed = 1;
    
    this.runTimer = function() {
        this.timer[0] -= this.speed * globalSantaSpeed[0];
        this.jetTimer[0] -= this.speed * globalSantaSpeed[0];
        
    };
    this.makeNewJet = function() {
        projectiles.push(new projectile([2]));
    };
    
    this.makeNewProjectile = function() {
        projectiles.push(new projectile([floor(random(0, 2))]));
    };
    
    this.draw = function() {
        runAll(projectiles);
    };
    
    this.update = function() {
        this.runTimer();
        if (this.timer[0] <= 0) {
            this.makeNewProjectile();
            this.timer[0] = this.timer[1];
        } else if (this.jetTimer[0] <= 0) {
            this.makeNewJet();
            this.jetTimer[0] = this.jetTimer[1];
        }
        
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var tim = new projectileSpawner();


var star = function(i) {
    this.x = 6 + (i% 80) * 10;
    this.y = 10 + floor(random(250));
    this.s = random(1, 3);
    if (random(1) < 0.25) {this.s += 1;}
    if (this.y > 200) {this.s *= 0.8;}
    
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(255);
        ellipse(0, 0, this.s, this.s);
        popMatrix();
    };
    
};
var makeNewStars = function() {
    stars = [];
    for (var i = 0; i < 60; i++) {
        stars.push(new star(i));
    }
};
makeNewStars();

var bg = function() {
    background(22, 50, 227);
    for (var i = 0; i < 300; i++) {
        fill(0, 100 + i/3);
        rect(width/2, 0 + i * 2, width + 2, 2);
    }
    drawAll(stars);
    
    fill(69, 69, 69);
    rect(300, 531, 600, 140);
    
    
};

var drawScore = function() {
    pushMatrix();
    translate(64, 30);
    fill(255, 0, 0);
    rect(0, 0, 120, 50);
    fill(255);
    var bs = 9;
    for (var i = 0; i < 14; i++) {
        ellipse(-52 + i * 8, -19, bs, bs);
        ellipse(-52 + i * 8, 19, bs, bs);
    }
    for (var i = 0; i < 5; i++) {
        ellipse(-52, -19 + i * 8, bs, bs);
        ellipse(52, -19 + i * 8, bs, bs);
    }
    
    
    
    
    textSize(16);
    textAlign(CENTER, CENTER);
    fill(0);
    var m = score[0] + " / " + score[1];
    text(m, 0, 0);
    fill(255);
    text(m, 0, 1);
    
    popMatrix();
    
};


// ui helpers
var drawFestiveBox = function(x, y, w, h, c1) {
    pushMatrix();
    translate(x, y);
    fill(0, 95);
    rect(4, 5, w, h);
    fill(c1);
    rect(0, 0, w, h);
    fill(255);
    var bs = 8;
    var hw = w / 2 - 8;
    var hh = h / 2 - 7;
    for (var ix = -hw; ix <= hw; ix += 10) {
        ellipse(ix, -hh, bs, bs);
        ellipse(ix, hh, bs, bs);
    }
    for (var iy = -hh; iy <= hh; iy += 10) {
        ellipse(-hw, iy, bs, bs);
        ellipse(hw, iy, bs, bs);
    }
    popMatrix();
};

var drawDecorPresent = function(x, y, s, c1) {
    pushMatrix();
    translate(x, y);
    scale(s);
    fill(c1);
    rect(0, 0, 26, 26);
    fill(0, 55);
    rect(0, -8, 26, 5);
    fill(255, 242, 0);
    rect(0, 0, 4, 26);
    stroke(255, 242, 0);
    strokeWeight(2);
    noFill();
    superE(-8, -15, 14, 7, 35);
    superE(8, -15, 14, 7, -35);
    noStroke();
    popMatrix();
};

var drawButton = function(label, x, y, w, h, baseCol, hoverCol) {
    var hover = overRect(x, y, w, h);
    var col = hover ? hoverCol : baseCol;
    var offY = hover ? -2 : 0;
    drawFestiveBox(x, y + offY, w, h, col);
    textAlign(CENTER, CENTER);
    textSize(20);
    fill(0);
    text(label, x, y + offY + 2);
    fill(255);
    text(label, x, y + offY);
};

var resetGame = function() {
    score[0] = 0;
    countTimer[0] = 0;
    countTimer[1] = second();
    globalSantaSpeed[0] = 1;
    globalSantaSpeed[1] = santaSpeedArray[1];
    gearCoolArr[0] = 0;
    onHitEffect[0] = false;
    onHitEffect[1] = 0;
    Santa.x = 195;
    Santa.y = 154;
    Santa.presentTimer[0] = 0;
    Santa.lifeArr[0] = Santa.lifeArr[1];
    presents = [];
    projectiles = [];
    tim.timer[0] = 150;
    tim.jetTimer[0] = 2000;
    houses[0].x = 100;
};


var drawOddBackground = function() {
    colorMode(HSB);
    var t = 80;
    if (!backgroundValues.length) {
        for (var i = 0; i < 100; i++) {
            backgroundValues.push(floor(random(100000000, 999999999)));
        }
        
        for (var i = 0; i < 11; i++) {
            oddColors.push(
                color((t + i * 3) % 255, 255, 200 - i * 10)
            );
        }
    }
    
    fill(t, 255, 150, 20);
    rect(width/2, height/2, width + 2, height + 2);
    
    
    noStroke();
    
    for (var j = 0; j < 15; j++) {
        for (var i = 0; i < 15; i++) {
            
            var index = i + j * 10;
            var value = backgroundValues[index] + "";
            
            pushMatrix();
            translate(20 + i * 40, 20 + j * 40);
            rotate(290);
            
            for (var k = 0; k < 10; k++) {
                
                var digit = 0;
                
                if (k < value.length) {
                    digit = value[k] * 1;
                }
                
                pushMatrix();
                rotate(40 * k);
                fill(oddColors[digit], 30);
                
                triangle(
                    0, -6,
                    31, 26,
                    -31, 26
                );
                
                popMatrix();
            }
            
            popMatrix();
            
            var phase = (i * 4 + j * 2) % 10;
            
            if (frameCount % 10 === phase) {
                backgroundValues[index] = floor(random(100000000, 999999999));
            }
        }
    }
    
    colorMode(RGB);
};
}


// scenes

var titleScene = function() {
    bg();
    runAll(darkHouses);
    letItSnow.draw0();
    runAll(clouds);
    runAll(houses);
    
    sam.run();
    letItSnow.draw1();
    letItSnow.update();
    
    // title banner
    drawFestiveBox(300, 92, 430, 86, color(214, 16, 16));
    drawDecorPresent(115, 42, 1.1, presentColors[2]);
    drawDecorPresent(485, 42, 1.1, presentColors[3]);
    
    textAlign(CENTER, CENTER);
    textSize(32);
    fill(0);
    var t = "Santa's Run";
    text(t, 302, 92);
    fill(255);
    text(t, 300, 90);
    
    // hovering sleigh
    var oldX = Santa.x;
    var oldY = Santa.y;
    Santa.x = 305;
    Santa.y = 205 + sin(frameCount * 4) * 5;
    drawSantaHead(Santa.x + 2, Santa.y - 14, 0.14);
    Santa.drawSleigh();
    Santa.x = oldX;
    Santa.y = oldY;
    
    // buttons
    drawButton("PLAY", 300, 292, 210, 52, color(15, 163, 30), color(34, 196, 50));
    drawButton("Controls", 300, 356, 210, 44, color(196, 22, 22), color(230, 45, 45));
    drawButton("High Scores", 300, 413, 210, 44, color(232, 217, 12), color(227, 230, 46));

};
var settingsScene = function() {
    bg();
    drawAll(darkHouses);
    letItSnow.draw0();
    drawAll(clouds);
    drawAll(houses);
    letItSnow.draw1();
    letItSnow.update();
    
    drawFestiveBox(300, 265, 420, 300, color(214, 16, 16));
    fill(245);
    rect(300, 275, 380, 210);
    
    textAlign(CENTER, CENTER);
    textSize(28);
    fill(0);
    text("SETTINGS & CONTROLS", 302, 145);
    fill(255);
    text("SETTINGS & CONTROLS", 300, 143);
    
    textSize(16);
    fill(20);
    text("FLY SLEIGH:  W A S D  or  ARROW KEYS", 300, 210);
    text("DROP PRESENT:  SPACEBAR", 300, 250);
    text("SHIFT GEARS:  Q (SLOWER) / E (FASTER)", 300, 290);
    text("GOAL:  DROP " + score[1] + " PRESENTS IN CHIMNEYS", 300, 330);
    
    drawButton("BACK", 300, 445, 180, 46, color(15, 163, 30), color(34, 196, 50));
};
var gameScene = function() {
    bg();
    runAll(darkHouses);
    letItSnow.draw0();
    fogMachine.run();
    drawScore();
    Santa.run();
    tim.run();
    runAll(clouds);
    runAll(presents);
    
    runAll(houses);
    
    letItSnow.draw1();
    
    letItSnow.update();
    runOnHitEffect();
    sam.run();
};
var resultsScene = function() {
    bg();
    drawAll(darkHouses);
    letItSnow.draw0();
    drawAll(clouds);
    drawAll(houses);
    drawAll(sam.itemArray);
    letItSnow.draw1();
    letItSnow.update();
    
    var won = score[0] >= score[1];
    onHitEffect[0] = !won;
    
    // results card
    drawFestiveBox(300, 255, 440, 355, color(214, 16, 16));
    fill(245);
    rect(300, 282, 396, 225);
    
    // header
    drawSantaHead(125, 125, 0.22);
    drawDecorPresent(475, 125, 1.25, won ? presentColors[3] : presentColors[0]);
    
    textAlign(CENTER, CENTER);
    textSize(30);
    var headline = won ? "CHRISTMAS SAVED!" : "SLEIGH WRECKED!";
    fill(0);
    text(headline, 302, 127);
    fill(won ? color(255, 234, 0) : color(255));
    text(headline, 300, 125);
    
    // format time
    var t = max(0, countTimer[0]);
    var m = floor(t / 60);
    var s = t % 60;
    var timeStr = (m > 0) ? (m + "m " + s + "s") : (s + "s");
    
    // rank
    var rank = "COAL IN STOCKING";
    if (won && t <= 90) {
        rank = "NORTH POLE LEGEND";
    } else if (won) {
        rank = "MASTER SLEIGH PILOT";
    } else if (score[0] >= 25) {
        rank = "SANTA'S HELPER";
    } else if (score[0] >= 10) {
        rank = "ROOKIE FLYER";
    }
    
    // stats
    textSize(18);
    fill(30);
    text("PRESENTS DELIVERED:   " + score[0] + " / " + score[1], 300, 205);
    text("FLIGHT TIME:   " + timeStr, 300, 245);
    text("LIVES LEFT:   " + max(0, Santa.lifeArr[0]) + " / " + Santa.lifeArr[1], 300, 285);
    
    fill(180, 15, 15);
    rect(300, 342, 340, 38);
    textSize(16);
    fill(255, 234, 0);
    text("RANK: " + rank, 300, 342);
    
    // buttons
    drawButton("PLAY AGAIN", 205, 475, 175, 48, color(15, 163, 30), color(34, 196, 50));
    drawButton("TITLE", 395, 475, 175, 48, color(196, 22, 22), color(230, 45, 45));
};
var highScoreScene = function() {
    drawOddBackground();
    highScoreBoard.run();
    drawButton("Back", 300, 553, 210, 44, color(20, 168, 57), color(46, 230, 86));
};

mouseClicked = function() {
    if (currentScene === "Title") {
        if (overRect(300, 292, 210, 52)) {
            resetGame();
            currentScene = "Game";
        } else if (overRect(300, 356, 210, 44)) {
            currentScene = "Settings";
        } else if (overRect(300, 413, 210, 44)) {
            currentScene = "High Score";
        }
    } else if (currentScene === "Settings") {
        if (overRect(300, 445, 180, 46)) {
            currentScene = "Title";
        }
    } else if (currentScene === "Results") {
        if (overRect(205, 475, 175, 48)) {
            resetGame();
            currentScene = "Game";
        } else if (overRect(395, 475, 175, 48)) {
            resetGame();
            currentScene = "Title";
        }
    } else if (currentScene === "High Score") {
         if (overRect(300, 553, 210, 44)) {
            currentScene = "Title";
        }
    }
};




// main draw

draw = function() {
    switch(currentScene) {
        case "Title" : titleScene(); break;
        case "Settings" : settingsScene(); break;
        case "Game" : gameScene(); break;
        case "Results" : resultsScene(); break;
        case "High Score" : highScoreScene(); break;
    }
};










































