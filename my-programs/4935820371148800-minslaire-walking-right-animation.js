// --- 1. INITIAL VARIABLE DECLARATIONS ---
var gridSize = 32; 
var cellSize = 320 / gridSize; 
var grid = [];
var history = []; 
var selectedColorIndex = 0;

var palette = [
    { r: 0, g: 0, b: 0 },       // 0: Black
    { r: 255, g: 255, b: 255 }, // 1: White
    { r: 255, g: 0, b: 0 },     // 2: Red
    { r: 255, g: 128, b: 0 },   // 3: Orange
    { r: 255, g: 255, b: 0 },   // 4: Yellow
    { r: 0, g: 255, b: 0 },     // 5: Green
    { r: 0, g: 255, b: 255 },    // 6: Cyan (Visor)
    { r: 0, g: 0, b: 255 },     // 7: Blue
    { r: 140, g: 140, b: 140 }, // 8: Gray (Main Armor)
    { r: 90, g: 90, b: 90 }     // 9: Dark Gray (Accents)
];

// Rebuilds/resizes the canvas map array matrix
var initGrid = function() {
    grid = [];
    for (var i = 0; i < gridSize * gridSize; i++) {
        grid.push(1); 
    }
    history = []; 
};

// Generates a right-facing walking robot character dynamically based on time/frame phase
var loadRobotWalker = function(phase) {
    initGrid();
    
    var setPixel = function(r, c, colorIdx) {
        if (r >= 0 && r < 32 && c >= 0 && c < 32) {
            grid[(r * 32) + c] = colorIdx;
        }
    };

    // Animation Bobbing Offset (0 or 1 pixel down based on animation loop phase)
    var bob = 0;
    if (phase === 1 || phase === 3) {
        bob = 1;
    }

    // --- HEAD (Facing Right: Visor pushed to the right side) ---
    for (var r = 5 + bob; r <= 11 + bob; r++) {
        for (var c = 11; c <= 21; c++) {
            setPixel(r, c, 8); // Armor Gray base
        }
    }
    // Head Outlines
    for (var c = 11; c <= 21; c++) { setPixel(5 + bob, c, 0); setPixel(11 + bob, c, 0); }
    for (var r = 5 + bob; r <= 11 + bob; r++) { setPixel(r, 11, 0); setPixel(r, 21, 0); }
    
    // Cyan Visor / Eyes (Shifted Right)
    for (var vr = 7 + bob; vr <= 8 + bob; vr++) {
        for (var vc = 17; vc <= 20; vc++) {
            setPixel(vr, vc, 6);
        }
        setPixel(vr, 21, 0); // Visor front boundary edge
    }

    // --- TORSO / BODY CONTAINER ---
    for (var br = 12 + bob; br <= 22 + bob; br++) {
        for (var bc = 10; bc <= 20; bc++) {
            setPixel(br, bc, 8);
        }
    }
    // Torso Outlines
    for (var bc = 10; bc <= 20; bc++) { setPixel(12 + bob, bc, 0); setPixel(22 + bob, bc, 0); }
    for (var br = 12 + bob; br <= 22 + bob; br++) { setPixel(br, 10, 0); setPixel(br, 20, 0); }
    
    // Jetpack on back (Left side because character faces right)
    for (var jr = 14 + bob; jr <= 20 + bob; jr++) {
        setPixel(jr, 8, 0); setPixel(jr, 9, 2); 
    }

    // --- ANIMATED ARMS (Swinging back and forth) ---
    if (phase === 0 || phase === 2) {
        // Arm resting straight down
        for (var ar = 14 + bob; ar <= 20 + bob; ar++) {
            setPixel(ar, 15, 9); setPixel(ar, 16, 0);
        }
    } else if (phase === 1) {
        // Arm swinging Forward (Right)
        for (var i = 0; i <= 4; i++) {
            setPixel(14 + bob + i, 15 + i, 9);
            setPixel(14 + bob + i, 16 + i, 0);
        }
    } else if (phase === 3) {
        // Arm swinging Backward (Left)
        for (var i = 0; i <= 4; i++) {
            setPixel(14 + bob + i, 15 - i, 9);
            setPixel(14 + bob + i, 16 - i, 0);
        }
    }

    // --- ANIMATED LEGS (Walking sequence matrix) ---
    if (phase === 0) {
        // Legs together / standing stance
        for (var lr = 23; lr <= 28; lr++) {
            setPixel(lr, 12, 9); setPixel(lr, 13, 0); // Left Leg
            setPixel(lr, 17, 9); setPixel(lr, 18, 0); // Right Leg
        }
    } else if (phase === 1) {
        // Left Leg Back, Right Leg Forward
        for (var i = 0; i <= 5; i++) {
            setPixel(23 + i, 12 - floor(i/2), 9); // Left Leg tracking left
            setPixel(23 + i, 17 + floor(i/2), 9); // Right Leg tracking right
        }
    } else if (phase === 2) {
        // Mid-stride crossover stance
        for (var lr = 23; lr <= 28; lr++) {
            setPixel(lr, 14, 9);
            setPixel(lr, 16, 9);
        }
    } else if (phase === 3) {
        // Left Leg Forward, Right Leg Back
        for (var i = 0; i <= 5; i++) {
            setPixel(23 + i, 12 + floor(i/2), 9); // Left Leg tracking right
            setPixel(23 + i, 17 - floor(i/2), 9); // Right Leg tracking left
        }
    }
};

// Snapshot logging engine
var saveState = function() {
    var state = [];
    for (var i = 0; i < grid.length; i++) {
        state.push(grid[i]);
    }
    history.push(state);
    if (history.length > 25) { history.shift(); }
};

var undo = function() {
    if (history.length > 0) { grid = history.pop(); }
};

// --- 2. INPUT HANDLERS & NAVIGATION ---
mousePressed = function() {
    if (mouseX >= 0 && mouseX < 320 && mouseY >= 0 && mouseY < 320) {
        saveState();
    }
};

mouseClicked = function() {
    if (mouseY >= 330 && mouseY <= 355) {
        for (var i = 0; i < palette.length; i++) {
            var btnX = 10 + (i * 20);
            if (mouseX >= btnX && mouseX <= btnX + 16) {
                selectedColorIndex = i;
            }
        }
    }

    if (mouseX >= 220 && mouseX <= 270 && mouseY >= 325 && mouseY <= 350) {
        println("// --- GENERATED PIXEL ART CODE ---");
        println("noStroke();");
        for (var r = 0; r < gridSize; r++) {
            for (var c = 0; c < gridSize; c++) {
                var idx = (r * gridSize) + c;
                if (grid[idx] !== 1) {
                    var p = palette[grid[idx]];
                    println("fill(" + p.r + ", " + p.g + ", " + p.b + ");");
                    println("rect(" + (c * cellSize) + ", " + (r * cellSize) + ", " + cellSize + ", " + cellSize + ");");
                }
            }
        }
        println("// --------------------------------");
    }

    if (mouseX >= 280 && mouseX <= 330 && mouseY >= 325 && mouseY <= 350) {
        saveState();
        for (var k = 0; k < grid.length; k++) { grid[k] = 1; }
    }

    if (mouseY >= 360 && mouseY <= 385) {
        if (mouseX >= 220 && mouseX <= 270) {
            gridSize = 8; cellSize = 320 / gridSize; initGrid();
        }
        if (mouseX >= 280 && mouseX <= 330) {
            gridSize = 16; cellSize = 320 / gridSize; initGrid();
        }
        if (mouseX >= 340 && mouseX <= 390) {
            gridSize = 32; cellSize = 320 / gridSize;
        }
    }
};

keyPressed = function() {
    if (keyCode === 122 || keyCode === 90) { undo(); }
};

// --- 3. RUNTIME RENDER PIPELINE ---
draw = function() {
    background(240, 240, 240);

    // Only auto-animate if the user isn't currently drawing over it
    if (!mouseIsPressed && gridSize === 32) {
        // Cycles through animation frames 0, 1, 2, 3 every 10 frames (~6 times a second)
        var currentPhase = floor(frameCount / 10) % 4;
        loadRobotWalker(currentPhase);
    }

    // Manual Drawing Overrides
    if (mouseIsPressed) {
        if (mouseX >= 0 && mouseX < 320 && mouseY >= 0 && mouseY < 320) {
            var col = floor(mouseX / cellSize);
            var row = floor(mouseY / cellSize);
            var index = (row * gridSize) + col;
            if (index >= 0 && index < grid.length) {
                grid[index] = selectedColorIndex;
            }
        }

        // RGB Slider Logic
        if (mouseX >= 10 && mouseX <= 110) {
            var activeColor = palette[selectedColorIndex];
            var newValue = floor(map(mouseX, 10, 110, 0, 255));
            newValue = constrain(newValue, 0, 255);
            if (mouseY >= 353 && mouseY <= 361) { activeColor.r = newValue; }
            if (mouseY >= 365 && mouseY <= 373) { activeColor.g = newValue; }
            if (mouseY >= 377 && mouseY <= 385) { activeColor.b = newValue; }
        }
    }

    // Render Canvas Matrix Cells
    for (var r = 0; r < gridSize; r++) {
        for (var c = 0; c < gridSize; c++) {
            var idx = (r * gridSize) + c;
            var cellColor = palette[grid[idx]];
            fill(cellColor.r, cellColor.g, cellColor.b);
            stroke(gridSize === 32 ? 235 : 215);
            rect(c * cellSize, r * cellSize, cellSize, cellSize);
        }
    }

    // UI Panel Wrapper Deck
    fill(40, 44, 52); noStroke(); rect(0, 320, 400, 80);

    // Color Swatches
    for (var i = 0; i < palette.length; i++) {
        var btnX = 10 + (i * 20);
        fill(palette[i].r, palette[i].g, palette[i].b);
        if (i === selectedColorIndex) {
            stroke(255, 255, 255); strokeWeight(2);
        } else {
            stroke(0, 0, 0); strokeWeight(1);
        }
        rect(btnX, 330, 16, 16);
    }
    strokeWeight(1); 

    // Sliders
    var currentSelection = palette[selectedColorIndex];
    stroke(150, 40, 40); fill(255, 0, 0); rect(10, 356, 100, 3);
    var rx = map(currentSelection.r, 0, 255, 10, 110); stroke(0, 0, 0); rect(rx - 2, 353, 5, 9);
    
    stroke(40, 150, 40); fill(0, 255, 0); rect(10, 368, 100, 3);
    var gx = map(currentSelection.g, 0, 255, 10, 110); stroke(0, 0, 0); rect(gx - 2, 365, 5, 9);
    
    stroke(40, 40, 150); fill(0, 0, 255); rect(10, 380, 100, 3);
    var bx = map(currentSelection.b, 0, 255, 10, 110); stroke(0, 0, 0); rect(bx - 2, 377, 5, 9);

    fill(200, 200, 200); noStroke(); textSize(10);
    text("Z: Undo", 125, 365); text("Walk Animation (32x32)", 125, 380);

    fill(46, 204, 113); stroke(0, 0, 0); rect(220, 325, 50, 25);
    fill(255, 255, 255); textSize(11); text("EXPORT", 225, 342);

    fill(231, 76, 60); stroke(0, 0, 0); rect(280, 325, 50, 25);
    fill(255, 255, 255); text("CLEAR", 288, 342);

    if (gridSize === 8) { fill(52, 152, 219); } else { fill(100, 110, 120); }
    stroke(0, 0, 0); rect(220, 360, 50, 25); fill(255, 255, 255); text("8x8", 235, 377);

    if (gridSize === 16) { fill(52, 152, 219); } else { fill(100, 110, 120); }
    stroke(0, 0, 0); rect(280, 360, 50, 25); fill(255, 255, 255); text("16x16", 290, 377);

    if (gridSize === 32) { fill(52, 152, 219); } else { fill(100, 110, 120); }
    stroke(0, 0, 0); rect(340, 360, 50, 25); fill(255, 255, 255); text("32x32", 350, 377);
};