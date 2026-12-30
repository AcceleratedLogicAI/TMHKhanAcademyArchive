// grass
var drawGrassBackground = function() {
    background(88, 148, 62);
    stroke(72, 128, 50);
    strokeWeight(1.5);
    
    for (var x = 0; x <= width; x += 20) {
        line(x, 0, x, height);
    }
    
    for (var y = 0; y <= height; y += 20) {
        line(0, y, width, y);
    }
};

// crate
var drawCrate = function(x, y, size) {
    pushMatrix();
    translate(x, y);
    
    stroke(35, 20, 15);
    strokeWeight(2.5);
    fill(215, 142, 80);
    rect(0, 0, size, size, 4);
    
    fill(235, 175, 115);
    rect(4, 4, size - 8, size - 8, 2);
    
    pushMatrix();
    translate(size / 2, size / 2);
    rotate(radians(-45));
    fill(200, 125, 65);
    stroke(35, 20, 15);
    strokeWeight(2);
    rect(-size * 0.35, -4, size * 0.7, 8, 2);
    popMatrix();
    
    popMatrix();
};

// woodstack
var drawWoodStack = function(x, y, angle) {
    pushMatrix();
    translate(x, y);
    rotate(radians(angle));
    
    stroke(35, 20, 15);
    strokeWeight(2);
    
    var offsetsX = [-2, 2, -1, 1];
    var offsetsY = [-12, -4, 4, 12];
    
    for (var i = 0; i < 4; i++) {
        fill(115, 52, 38);
        rect(-18 + offsetsX[i], offsetsY[i], 36, 10, 2);
        
        stroke(80, 32, 22);
        strokeWeight(1.5);
        line(-12 + offsetsX[i], offsetsY[i] + 5, 8 + offsetsX[i], offsetsY[i] + 5);
        stroke(35, 20, 15);
        strokeWeight(2);
    }
    
    popMatrix();
};

// bighouse
var drawBigHouse = function(hx, hy) {
    var hw = 300;
    var hh = 260;
    
    // windows
    stroke(35, 20, 15);
    strokeWeight(3);
    fill(52, 128, 150);
    rect(hx + 30, hy - 14, 70, 20, 6);
    rect(hx + 200, hy - 14, 70, 20, 6);
    rect(hx + 30, hy + hh - 6, 70, 20, 6);
    rect(hx + 200, hy + hh - 6, 70, 20, 6);
    rect(hx - 14, hy + 40, 20, 50, 6);
    rect(hx - 14, hy + 170, 20, 50, 6);

    // outerwall
    strokeWeight(4);
    fill(95, 48, 30);
    rect(hx, hy, hw, hh, 6);
    
    // innerfloor
    fill(175, 115, 62);
    rect(hx + 12, hy + 12, hw - 24, hh - 24);
    

    // maindoor
    fill(232, 182, 118);
    strokeWeight(2);
    rect(hx + 138, hy + hh - 8, 36, 12, 2);
    
};

// main
draw = function() {
    drawGrassBackground();
    drawBigHouse(50, 40);
};