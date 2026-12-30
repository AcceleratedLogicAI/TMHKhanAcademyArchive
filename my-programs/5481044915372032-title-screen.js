// i tried to make it, but idk what the name is...


// scene control
var scenes = ["Title", "Settings", "Game", "Results"];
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
var santaSpeedArray = [0.5, 1, 1.5, 2.0];
var globalSantaSpeed = [1, 1];
var gearCoolArr = [0, 10];
var present = function(c1) {};
var score = [0, 50];
var projectiles = [];
var jetProjectile = [];
var houses = [];
var stars = [];
var presents = [];
var darkHouses = [];
var clouds = [];

rectMode(CENTER);
noStroke();


// functions
{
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
    this.type = 0;
    this.x = 300;
    this.y = 500;
    
    this.treeXs = [random(-2, 3), random(-2, 3), floor(random(0, 2))];
    this.snowHat = floor(random(0, 2));
    this.snowHat = 2;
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
        //scale(3);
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
    this.items = ["Snowman"];
    this.itemArray = [];
    this.spawnTimer = [0, 100];
    
    this.spawner = function() {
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


var house = function(i) {
    this.x = 100 + i * 500;
    this.y = 423;
    
    this.colors = [color(9, 176, 20)];
    this.c1 = 0;
    this.colorChoice = this.colors[this.c1];
    
    this.wall0 = [-26, -104, 4, 50];
    this.wall1 = [26, -104, 4, 50];
    this.speed = 2;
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
    
    
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(this.colorChoice);
        rect(0, 0, 299, 126);
        
        this.drawChimney();
        
        fill(71, 71, 71);
        trap(0, -86, 153, 28, 25);
        
        
        popMatrix();
    };
    
    this.update = function() {
        this.speed = 1 * globalSantaSpeed[1];
        this.x -= this.speed;
        if (this.x < -200) {this.x = width + 200;}
    };
    this.run = function() {
        this.draw();
        this.update();
    };
    
    
};
houses.push(new house(0));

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

    this.checkDelivery = function() {
    var h = this.house;
    var half = this.size / 2;

    var chimneyBottom = h.y + h.wall0[1] + h.wall0[3] / 2;

    var leftEdge = h.x + h.wall0[0] + h.wall0[2] / 2;

    var rightEdge = h.x + h.wall1[0] - h.wall1[2] / 2;

    var fits = this.x - half >= leftEdge &&
        this.x + half <= rightEdge;

    if (fits && this.y - half >= chimneyBottom) {
        score[0]++;
        if (score[0] >= score[1]) {
            currentScene = "Results";
        }
        this.dead = true;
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

        // Wall world coordinates
        var wallX = h.x + wall[0];
        var wallY = h.y + wall[1];

        var wallW = wall[2];
        var wallH = wall[3];

        // Present boundaries
        var half = this.size / 2;

        // Check vertical overlap
        var overlapY = this.y + half > wallY - wallH / 2 &&
            this.y - half < wallY + wallH / 2;

        // Check horizontal overlap
        var overlapX = this.x + half > wallX - wallW / 2 &&
            this.x - half < wallX + wallW / 2;

        if (overlapX && overlapY) {

            // Determine which side was hit
            if (previousX <= wallX) {

                this.x = wallX - wallW / 2 - half;
                this.vx = -max(abs(this.vx) * this.bounce, 1.5);

                this.rotateSpeed -= 3;

            } else {

                this.x = wallX + wallW / 2 + half;
                this.vx = max(abs(this.vx) * this.bounce, 1.5);

                this.rotateSpeed += 3;

            }
        }
    };

    this.checkChimney = function(previousX) {
        if (!this.house) {return;}

        this.checkWall(this.house.wall0, previousX);
        this.checkWall(this.house.wall1, previousX);
    };

    this.update = function() {
        var previousX = this.x;
    
        this.updatePhysics();
        this.checkChimney(previousX);
        this.checkDelivery();
    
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
    this.drawHitBox = true;
    this.onHit = function() {
        this.dead = true;
        onHitEffect[0] = true;
        Santa.lifeArr[0]--;
        if (Santa.lifeArr[0] <= 0) {
            currentScene = "Results";
        }
    };
    
    this.stableJet = function() {
        fill(255, 0, 0);
        ellipse(0, 0, 25, 6); // body
        ellipse(-8, -1, 10, 10); // head 
        
        superT(13, -2, 3, 7, -104);
        
        fill(0, 0, 0);
        ellipse(-7, -2, 3, 3); // eye
        fill(255, 149, 0);
        superT(-15, 0, 2, 4, -104); // beak
        
    };
    this.jetState0 = function() {
        // wings up
        fill(140, 5, 5);
        superE(5, -5, 16, 4, -30);
        this.stableJet();
        
        fill(140, 5, 5);
        superE(7, -5, 16, 4, -30);
        
    };
    this.jetState1 = function() {
        // wings midway
        fill(140, 5, 5);
        superE(5, -2, 16, 4, 0);
        this.stableJet();
        
        fill(140, 5, 5);
        superE(7, -2, 16, 4, 0);
    };
    this.jetState2 = function() {
        // wings down
        fill(140, 5, 5);
        superE(5, 5, 16, 4, 25);
        this.stableJet();
        
        fill(140, 5, 5);
        superE(7, 5, 16, 4, 25);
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
                fill(255, 0, 0);
                rect(0, 0, this.w, this.h);
            }
        } else if (this.locationState[0] === 0) {
            pushMatrix();
            translate(width - 20, this.y);
            if (frameCount % 20 < 10) {
            fill(255, 0, 0);
            ellipse(0, 0, 30, 30);
            this.drawState();
            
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
            this.x -= this.speed * globalSantaSpeed[1];
            if (this.x < -20) {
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
    this.jetTimer[0] = 0;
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
    this.x = 6 + i * 10;
    this.y = 10 + floor(random(150));
    this.s = random(1, 3);
    if (random(1) < 0.25) {this.s += 1;}
    
    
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
var coverFront = function() {
    fill(94, 94, 94);
    rect(300, 550, 602, 125);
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
}






// scenes

var titleScene = function() {
    bg();
    runAll(darkHouses);
    letItSnow.draw0();
    runAll(clouds);
    runAll(houses);
    coverFront();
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
    text("IDK", 302, 82);
    fill(255);
    text("IDK", 300, 80);
    
    textSize(14);
    fill(0);
    text("DELIVER " + score[1] + " PRESENTS!", 301, 114);
    fill(255, 234, 0);
    text("DELIVER " + score[1] + " PRESENTS!", 300, 113);
    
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
    

};
var settingsScene = function() {
    bg();
    drawAll(darkHouses);
    letItSnow.draw0();
    drawAll(clouds);
    drawAll(houses);
    coverFront();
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
    
    drawScore();
    Santa.run();
    tim.run();
    runAll(clouds);
    runAll(presents);
    
    runAll(houses);
    coverFront();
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
    coverFront();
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

mouseClicked = function() {
    if (currentScene === "Title") {
        if (overRect(300, 292, 210, 52)) {
            resetGame();
            currentScene = "Game";
        } else if (overRect(300, 356, 210, 44)) {
            currentScene = "Settings";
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
    }
};




// main draw

draw = function() {
    switch(currentScene) {
        case "Title" : titleScene(); break;
        case "Settings" : settingsScene(); break;
        case "Game" : gameScene(); break;
        case "Results" : resultsScene(); break;
    }
};