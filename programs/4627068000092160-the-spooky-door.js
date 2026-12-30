
textAlign(CENTER, CENTER);
rectMode(CENTER);

var upgrades = [];
var upgrade = function(i) {
    this.i = i;
    this.name = "";
    this.cost = [[0, 0]];
    this.unlocked = false;
    
    
    
    this.getI = function() {
        
    };this.getI();
};
for (var i = 0; i < 30; i++) {
    upgrades.push(new upgrade(i));
}

var temp = [0, 0, 40];
var runT = function() {
    temp[1]--;
    if (temp[1] <= 0) {
        temp[1] = temp[2];
        temp[2] = floor(random(0, 4) * 3);
        var r = floor(random(1));
        if (r === 0) {
            temp[0] = floor(random(0, 5)) * 15;
        }
    }
};
var wallAxe = function() {
    fill(61, 61, 61);
    quad(315, 260, 339, 262, 337, 139, 314, 152);
    fill(79, 46, 46);
    quad(320, 255, 339, 255, 337, 139, 320, 152);
    fill(120, 120, 120, temp[0] * 0.4);
    quad(315, 260, 339, 262, 337, 139, 314, 152);
    quad(320, 255, 339, 255, 337, 139, 320, 152);
};
var lightFlicker = function() {
    fill(180, 3, 3, temp[0]);
    quad(152, 150, 248, 150, 270, 130, 130, 130);
    
    fill(56, 56, 56);
    quad(191, 147, 203, 147, 206, 137, 189, 137);
    fill(184, 184, 184, temp[0] * 2);
    quad(195, 147, 199, 147, 202, 139, 192, 139);
    stroke(41, 27, 2);
    fill(66, 11, 11);
    quad(113, 288, 122, 277, 117, 139, 107, 130);
    noStroke();
    fill(36, 36, 36);
    ellipse(119, 217, 5, 10);
    fill(80, 80, 80, temp[0] * 0.5);
    quad(113, 288, 122, 277, 117, 139, 107, 130);
    fill(120, 120, 120, temp[0] * 0.5);
    ellipse(119, 217, 5, 10);
    
    wallAxe();
    noStroke();
};
var openDoor = [1.0, 0, 2000];
var d = 1.0;
var drawSpookyDoor = function() {
    if (openDoor[1] < openDoor[2]) {
        openDoor[1]++;
    } else {
        if (openDoor[0] > 0.1) {
            openDoor[0]-= 0.005;
        }
        openDoor[1]++;
        if (openDoor[1] > openDoor[2] + 500) {
            d += d * 0.05;
        }
    }
    pushMatrix();
    translate(180, 227);
    pushMatrix();
    translate(19, -21);
    scale(d);
    fill(10 + temp[0] * 0.2);
    ellipse(0, 0, 16, 15);
    ellipse(0, 19, 14, 30);
    fill(173, 16, 16);
    ellipse(-3, -2, 2, 2);
    ellipse(3, -2, 2, 2);
    popMatrix();
    popMatrix();
    pushMatrix();
    translate(187, 227);
    scale(openDoor[0], 1);
    fill(41, 29, 15);
    quad(-5, -45, 22, -45, 23, 30, -3, 30);
    if (frameCount % temp[2] < 8) {
        fill(0, 0, 0);
        ellipse(18, -7, 4, 4);
    }
    
    fill(150, 50, 50, temp[0] * 0.7);
    quad(-5, -45, 22, -45, 23, 30, -3, 30);
    popMatrix();
};
draw = function() {
    runT();
    background(153, 0, 0);
    noStroke();
    for (var i = 0; i < 100; i++) {
        fill(0, 0, 0, 8 - i * 0.04);
        rect(200, 200, i * 4, i * 4);
    }
    strokeWeight(2);
    stroke(51, 0, 0, 150);
    //stroke(255, 0, 0);
    line(140, 140, 0, 0);
    line(140, 260, 0, 400);
    line(260, 140, 400, 0);
    line(260, 260, 400, 400);
    noStroke();
    lightFlicker();
    
    
    drawSpookyDoor();
};





































































































