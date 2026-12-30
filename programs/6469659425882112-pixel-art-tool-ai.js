// Made using Gemini for the most part, but Gemini isn't the best at writing PJS code, so I had to debug a lot.
// --- 1. INITIAL VARIABLE DECLARATIONS ---
var gridSize = 16;
var cellSize = 320 / gridSize; // Dynamic cell calculation inside 320x320 workspace
var grid = [];
var history = []; // Stack to preserve board history states for Undoing
var selectedColorIndex = 0;

var palette = [
    { r: 0, g: 0, b: 0 },       // Black
    { r: 255, g: 255, b: 255 }, // White
    { r: 255, g: 0, b: 0 },     // Red
    { r: 255, g: 128, b: 0 },   // Orange
    { r: 255, g: 255, b: 0 },   // Yellow
    { r: 0, g: 255, b: 0 },     // Green
    { r: 0, g: 255, b: 255 },    // Cyan
    { r: 0, g: 0, b: 255 },     // Blue
    { r: 128, g: 0, b: 128 },   // Purple
    { r: 255, g: 105, b: 180 }  // Pink
];

// Rebuilds/resizes the canvas map array matrix
var initGrid = function() {
    grid = [];
    for (var i = 0; i < gridSize * gridSize; i++) {
        grid.push(1); // Default layout fills with white (palette slot 1)
    }
    history = []; // Clear canvas history timelines upon format change
};

// Captures active canvas snapshot before a stroke structural mutation
var saveState = function() {
    var state = [];
    for (var i = 0; i < grid.length; i++) {
        state.push(grid[i]);
    }
    history.push(state);
    
    // Limits history stack depth to prevent heap size memory overflows
    if (history.length > 25) {
        history.shift();
    }
};

// Pops the previous matrix state off the history stack
var undo = function() {
    if (history.length > 0) {
        grid = history.pop();
    }
};

// Run initial system configuration boot
initGrid();

// --- 2. INPUT HANDLERS & TRACKERS ---
mousePressed = function() {
    // Saves state only if starting a drawing gesture inside grid limits
    if (mouseX >= 0 && mouseX < 320 && mouseY >= 0 && mouseY < 320) {
        saveState();
    }
};

mouseClicked = function() {
    // Palette selection layout scanner bounds
    if (mouseY >= 330 && mouseY <= 355) {
        for (var i = 0; i < palette.length; i++) {
            var btnX = 10 + (i * 20);
            if (mouseX >= btnX && mouseX <= btnX + 16) {
                selectedColorIndex = i;
            }
        }
    }

    // EXPORT Button coordinate trigger matrix (Optimized to Array format)
    if (mouseX >= 220 && mouseX <= 270 && mouseY >= 325 && mouseY <= 350) {
        println("// --- GENERATED ARRAY PIXEL ART CODE ---");
        println("var artGridSize = " + gridSize + ";");
        println("var artCellSize = 320 / artGridSize;");
        
        // Print the custom palette dictionary maps
        println("var artPalette = [");
        for (var pIdx = 0; pIdx < palette.length; pIdx++) {
            var cp = palette[pIdx];
            var trailingComma = (pIdx < palette.length - 1) ? "," : "";
            println("    { r: " + cp.r + ", g: " + cp.g + ", b: " + cp.b + " }" + trailingComma);
        }
        println("];");

        // Construct linear map grid contents safely layout row by row
        println("var artData = [");
        for (var r = 0; r < gridSize; r++) {
            var rowString = "    ";
            for (var c = 0; c < gridSize; c++) {
                var idx = (r * gridSize) + c;
                rowString = rowString + grid[idx];
                if (r !== gridSize - 1 || c !== gridSize - 1) {
                    rowString = rowString + ", ";
                }
            }
            println(rowString);
        }
        println("];");

        // Universal dynamic rendering compiler engine string
        println("noStroke();");
        println("for (var i = 0; i < artData.length; i++) {");
        println("    if (artData[i] !== 1) {");
        println("        var cIdx = artData[i];");
        println("        fill(artPalette[cIdx].r, artPalette[cIdx].g, artPalette[cIdx].b);");
        println("        var col = i % artGridSize;");
        println("        var row = floor(i / artGridSize);");
        println("        rect(col * artCellSize, row * artCellSize, artCellSize, artCellSize);");
        println("    }");
        println("}");
        println("// -----------------------------------------");
    }

    // CLEAR Button coordinate trigger matrix
    if (mouseX >= 280 && mouseX <= 330 && mouseY >= 325 && mouseY <= 350) {
        saveState();
        for (var k = 0; k < grid.length; k++) {
            grid[k] = 1;
        }
    }

    // Dynamic Grid Matrix Format switchers (Row click handling zone)
    if (mouseY >= 360 && mouseY <= 385) {
        if (mouseX >= 220 && mouseX <= 270) {
            gridSize = 8;
            cellSize = 320 / gridSize;
            initGrid();
        }
        if (mouseX >= 280 && mouseX <= 330) {
            gridSize = 16;
            cellSize = 320 / gridSize;
            initGrid();
        }
        if (mouseX >= 340 && mouseX <= 390) {
            gridSize = 32;
            cellSize = 320 / gridSize;
            initGrid();
        }
    }
};

keyPressed = function() {
    // Uses absolute ASCII definitions for character filtering: 'Z' = 90, 'z' = 122
    if (keyCode === 122 || keyCode === 90) {
        undo();
    }
};

// --- 3. RUNTIME RENDER PIPELINE ---
draw = function() {
    background(240, 240, 240);

    // Continuous block painting tracking mechanism
    if (mouseIsPressed) {
        if (mouseX >= 0 && mouseX < 320 && mouseY >= 0 && mouseY < 320) {
            var col = floor(mouseX / cellSize);
            var row = floor(mouseY / cellSize);
            var index = (row * gridSize) + col;
            
            if (index >= 0 && index < grid.length) {
                grid[index] = selectedColorIndex;
            }
        }

        // Real-time RGB Slider Drag Processing Logic
        if (mouseX >= 10 && mouseX <= 110) {
            var activeColor = palette[selectedColorIndex];
            var newValue = floor(map(mouseX, 10, 110, 0, 255));
            newValue = constrain(newValue, 0, 255);
            
            if (mouseY >= 353 && mouseY <= 361) {
                activeColor.r = newValue;
            }
            if (mouseY >= 365 && mouseY <= 373) {
                activeColor.g = newValue;
            }
            if (mouseY >= 377 && mouseY <= 385) {
                activeColor.b = newValue;
            }
        }
    }

    // Render Canvas Working Grids
    for (var r = 0; r < gridSize; r++) {
        for (var c = 0; c < gridSize; c++) {
            var idx = (r * gridSize) + c;
            var cellColor = palette[grid[idx]];
            fill(cellColor.r, cellColor.g, cellColor.b);
            stroke(225, 225, 225);
            rect(c * cellSize, r * cellSize, cellSize, cellSize);
        }
    }

    // Render Console UI Control deck wrapper
    fill(40, 44, 52);
    noStroke();
    rect(0, 320, 400, 80);

    // Draw Palette System Interfaces
    for (var i = 0; i < palette.length; i++) {
        var btnX = 10 + (i * 20);
        fill(palette[i].r, palette[i].g, palette[i].b);
        if (i === selectedColorIndex) {
            stroke(255, 255, 255);
            strokeWeight(2);
        } else {
            stroke(0, 0, 0);
            strokeWeight(1);
        }
        rect(btnX, 330, 16, 16);
    }
    strokeWeight(1); // Standardized normalization

    // --- COLOR PICKER MIXER SLIDERS ---
    var currentSelection = palette[selectedColorIndex];
    
    // Red Slider Track & Knob
    stroke(150, 40, 40);
    fill(255, 0, 0);
    rect(10, 356, 100, 3);
    var rx = map(currentSelection.r, 0, 255, 10, 110);
    stroke(0, 0, 0);
    rect(rx - 2, 353, 5, 9);
    
    // Green Slider Track & Knob
    stroke(40, 150, 40);
    fill(0, 255, 0);
    rect(10, 368, 100, 3);
    var gx = map(currentSelection.g, 0, 255, 10, 110);
    stroke(0, 0, 0);
    rect(gx - 2, 365, 5, 9);
    
    // Blue Slider Track & Knob
    stroke(40, 40, 150);
    fill(0, 0, 255);
    rect(10, 380, 100, 3);
    var bx = map(currentSelection.b, 0, 255, 10, 110);
    stroke(0, 0, 0);
    rect(bx - 2, 377, 5, 9);

    // Render Status and Keymap Instruction Strings
    fill(200, 200, 200);
    noStroke();
    textSize(10);
    text("Z: Undo", 125, 365);
    text("RGB Mixer", 125, 380);

    // Export Trigger Interface Block
    fill(46, 204, 113);
    stroke(0, 0, 0);
    rect(220, 325, 50, 25);
    fill(255, 255, 255);
    textSize(11);
    text("EXPORT", 225, 342);

    // Reset Canvas Interface Block
    fill(231, 76, 60);
    stroke(0, 0, 0);
    rect(280, 325, 50, 25);
    fill(255, 255, 255);
    text("CLEAR", 288, 342);

    // 8x8 Presets Switch Engine Interactor
    if (gridSize === 8) { fill(52, 152, 219); } else { fill(100, 110, 120); }
    stroke(0, 0, 0);
    rect(220, 360, 50, 25);
    fill(255, 255, 255);
    text("8x8", 235, 377);

    // 16x16 Presets Switch Engine Interactor
    if (gridSize === 16) { fill(52, 152, 219); } else { fill(100, 110, 120); }
    stroke(0, 0, 0);
    rect(280, 360, 50, 25);
    fill(255, 255, 255);
    text("16x16", 290, 377);

    // 32x32 Presets Switch Engine Interactor
    if (gridSize === 32) { fill(52, 152, 219); } else { fill(100, 110, 120); }
    stroke(0, 0, 0);
    rect(340, 360, 50, 25);
    fill(255, 255, 255);
    text("32x32", 350, 377);
};