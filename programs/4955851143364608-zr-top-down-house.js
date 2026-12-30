// Hooray 2 in a row of not AI!!!


// Grass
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

// Crates, but i won't show them.
var drawCrate = function(x, y, size) {
    pushMatrix();
    translate(x, y);
    
    // Outer crate box
    stroke(35, 20, 15);
    strokeWeight(2.5);
    fill(215, 142, 80);
    rect(0, 0, size, size, 4);
    
    // Inner square inset
    fill(235, 175, 115);
    rect(4, 4, size - 8, size - 8, 2);
    
    // Diagonal orange band across center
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

// Stacked Wood Planks thingy but i wont show
var drawWoodStack = function(x, y, angle) {
    pushMatrix();
    translate(x, y);
    rotate(radians(angle));
    
    stroke(35, 20, 15);
    strokeWeight(2);
    
    // Planks stacked on top of each other
    var offsetsX = [-2, 2, -1, 1];
    var offsetsY = [-12, -4, 4, 12];
    
    for (var i = 0; i < 4; i++) {
        fill(115, 52, 38);
        rect(-18 + offsetsX[i], offsetsY[i], 36, 10, 2);
        
        // Wood grain lines
        stroke(80, 32, 22);
        strokeWeight(1.5);
        line(-12 + offsetsX[i], offsetsY[i] + 5, 8 + offsetsX[i], offsetsY[i] + 5);
        stroke(35, 20, 15);
        strokeWeight(2);
    }
    
    popMatrix();
};

// House Main
var drawHouse = function() {
    var hx = 110;
    var hy = 65;
    var hw = 180;
    var hh = 180;
    
    // Top  window
    stroke(35, 20, 15);
    strokeWeight(3);
    fill(52, 128, 150);
    rect(hx + 45, hy - 18, 90, 25, 10);
    
    // Bottom window
    rect(hx + 45, hy + hh - 7, 90, 25, 10);
    
    // Right side door  base
    fill(172, 78, 68);
    rect(hx + hw - 5, hy + 50, 36, 80, 8);
    
    
    
    // Red arrow marker pointing right
    fill(215, 85, 80);
    strokeWeight(1.5);
    triangle(hx + hw + 18, hy + 82, hx + hw + 27, hy + 90, hx + hw + 18, hy + 98);
    
    // Outer walls
    stroke(35, 20, 15);
    strokeWeight(3.5);
    fill(112, 58, 36);
    rect(hx, hy, hw, hh, 3);
    
    // Inner floor
    fill(168, 108, 58);
    rect(hx + 14, hy + 14, hw - 28, hh - 28);
    
    // Door
    fill(232, 182, 118);
    strokeWeight(2);
    rect(hx + hw + -14, hy + 62, 14, 56, 3);
    
 
};

// Draw it 
draw = function() {
    drawGrassBackground();
    drawHouse();
};