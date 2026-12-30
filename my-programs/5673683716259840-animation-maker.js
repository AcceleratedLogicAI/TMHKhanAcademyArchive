// Precision Freehand Animator (Dynamic Size)
var scenes = [];
var currentFrame = []; 
var currentStroke = []; 
var currentColor = [0, 0, 0]; 
var currentWeight = 5; // Brush thickness
var toolMode = "FREE"; // "FREE" or "LINE"
var startX = 0, startY = 0; // For the straight line tool
var isDrawing = false;

var mode = "EDIT";
var currentScene = 0;
var timer = 0;
var holdTime = 10; 
var onionSkin = true; 

var palette = [
    [0, 0, 0], [255, 0, 0], [255, 165, 0], [255, 255, 0], 
    [0, 200, 0], [0, 0, 255], [160, 32, 240], [255, 255, 255]
];

// Draw a complete frame (now supports dynamic thickness)
var drawScene = function(frame, alphaVal) {
    for (var s = 0; s < frame.length; s++) {
        var strk = frame[s];
        
        if (alphaVal !== undefined) {
            stroke(strk[0], strk[1], strk[2], alphaVal); 
        } else {
            stroke(strk[0], strk[1], strk[2]); 
        }
        
        strokeWeight(strk[3]); // Apply the saved brush size
        
        // Coordinates now start at index 4
        for (var i = 4; i < strk.length; i += 4) {
            line(strk[i], strk[i+1], strk[i+2], strk[i+3]);
        }
    }
};

var checkButton = function(bx, by, bw, bh) {
    return (mouseX >= bx && mouseX <= bx + bw && mouseY >= by && mouseY <= by + bh);
};

var drawButton = function(label, bx, by, bw, bh) {
    fill(220, 220, 220);
    if (checkButton(bx, by, bw, bh)) { fill(170, 170, 170); }
    stroke(0, 0, 0);
    strokeWeight(1.5);
    rect(bx, by, bw, bh);
    
    fill(0, 0, 0);
    textSize(12);
    textAlign(CENTER, CENTER);
    text(label, bx + bw/2, by + bh/2);
    textAlign(LEFT, BASELINE); 
};

mouseClicked = function() {
    if (mouseY <= 70) {
        
        // --- TOP ROW ---
        if (checkButton(10, 10, 50, 25)) { 
            if (mode === "EDIT") { scenes.push(currentFrame.slice()); currentFrame = []; }
        }
        else if (checkButton(70, 10, 50, 25)) { 
            if (mode === "EDIT") { scenes.push(currentFrame.slice()); }
        }
        else if (checkButton(130, 10, 50, 25)) { 
            if (mode === "EDIT") { currentFrame = []; }
        }
        else if (checkButton(190, 10, 50, 25)) { 
            if (mode === "EDIT") {
                if (currentFrame.length > 0) { scenes.push(currentFrame.slice()); currentFrame = []; }
                if (scenes.length > 0) { mode = "PLAY"; currentScene = 0; timer = 0; }
            } else {
                mode = "EDIT";
                if (scenes.length > 0) { currentFrame = scenes.pop(); }
            }
        }
        else if (checkButton(250, 10, 60, 25)) { 
            println("/* === COPY EVERYTHING BELOW THIS LINE === */");
            println("var animationData = [");
            for (var i = 0; i < scenes.length; i++) {
                println("  [");
                for (var s = 0; s < scenes[i].length; s++) {
                    println("    [" + scenes[i][s].join(", ") + "],");
                }
                println("  ],");
            }
            println("];");
            println("var currentScene = 0; var timer = 0; var holdTime = " + holdTime + ";");
            println("var drawScene = function(frame) {");
            println("    for (var s = 0; s < frame.length; s++) {");
            println("        var strk = frame[s];");
            println("        stroke(strk[0], strk[1], strk[2]);");
            println("        strokeWeight(strk[3]);");
            println("        for (var i = 4; i < strk.length; i += 4) {");
            println("            line(strk[i], strk[i+1], strk[i+2], strk[i+3]);");
            println("        }");
            println("    }");
            println("};");
            println("draw = function() {");
            println("    background(255, 255, 255);");
            println("    if (animationData.length > 0) {");
            println("        drawScene(animationData[currentScene]);");
            println("        timer++;");
            println("        if (timer > holdTime) {");
            println("            currentScene++; timer = 0;");
            println("            if (currentScene >= animationData.length) { currentScene = 0; }");
            println("        }");
            println("    }");
            println("};");
            println("/* === COPY EVERYTHING ABOVE THIS LINE === */");
        }
        else if (checkButton(320, 10, 75, 25)) { 
            if (mode === "EDIT") { onionSkin = !onionSkin; }
        }
        
        // --- BOTTOM ROW ---
        var cx = 10;
        for (var c = 0; c < palette.length; c++) {
            if (checkButton(cx, 40, 20, 20)) {
                currentColor = [palette[c][0], palette[c][1], palette[c][2]];
            }
            cx += 30;
        }
        
        // Size and Tool Buttons
        if (checkButton(260, 40, 20, 20) && currentWeight > 1) { currentWeight--; }
        if (checkButton(330, 40, 20, 20) && currentWeight < 50) { currentWeight++; }
        if (checkButton(360, 40, 80, 20)) { 
            toolMode = (toolMode === "FREE") ? "LINE" : "FREE"; 
        }
    }
};

mousePressed = function() {
    if (mode === "EDIT" && mouseY > 70) {
        // Start stroke with [R, G, B, Thickness]
        currentStroke = [currentColor[0], currentColor[1], currentColor[2], currentWeight];
        startX = mouseX;
        startY = mouseY;
        isDrawing = true;
    }
};

mouseDragged = function() {
    if (mode === "EDIT" && isDrawing) {
        // If freehand, push segments as we drag
        if (toolMode === "FREE") {
            currentStroke.push(pmouseX, pmouseY, mouseX, mouseY);
        }
    }
};

mouseReleased = function() {
    if (mode === "EDIT" && isDrawing) {
        // If line tool, only push the start and end coordinates upon release
        if (toolMode === "LINE") {
            currentStroke.push(startX, startY, mouseX, mouseY);
        }
        // Save the stroke if it has coordinate data
        if (currentStroke.length > 4) {
            currentFrame.push(currentStroke);
        }
        currentStroke = [];
        isDrawing = false;
    }
};

keyPressed = function() {
    if (keyCode === UP && holdTime > 2) { holdTime -= 2; }
    if (keyCode === DOWN) { holdTime += 2; }
};

draw = function() {
    background(255, 255, 255);
    
    if (mode === "EDIT") {
        if (onionSkin && scenes.length > 0) {
            drawScene(scenes[scenes.length - 1], 60); 
        }
        
        drawScene(currentFrame);
        
        // Draw the live preview of the tool being used
        if (isDrawing) {
            stroke(currentColor[0], currentColor[1], currentColor[2]);
            strokeWeight(currentWeight);
            
            if (toolMode === "FREE" && currentStroke.length > 4) {
                for (var i = 4; i < currentStroke.length; i += 4) {
                    line(currentStroke[i], currentStroke[i+1], currentStroke[i+2], currentStroke[i+3]);
                }
            } else if (toolMode === "LINE") {
                line(startX, startY, mouseX, mouseY);
            }
        }
        
        fill(100, 100, 100);
        textSize(13);
        text("Click & drag to draw. Size adjusts brush. Tool changes mode.", 10, height - 20); 
    } 
    else if (mode === "PLAY" && scenes.length > 0) {
        drawScene(scenes[currentScene]);
        timer++;
        if (timer > holdTime) {
            currentScene++; timer = 0;
            if (currentScene >= scenes.length) { currentScene = 0; }
        }
        fill(100, 100, 100);
        textSize(13);
        text("UP/DOWN arrows change speed. Delay: " + holdTime, 10, height - 20);
    }

    // --- UI MENU BAR ---
    fill(240, 240, 240);
    noStroke();
    rect(0, 0, width, 70); 
    stroke(0, 0, 0);
    strokeWeight(2);
    line(0, 70, width, 70);

    // Top Row
    drawButton("Save", 10, 10, 50, 25);
    drawButton("Dupe", 70, 10, 50, 25);
    drawButton("Clear", 130, 10, 50, 25);
    drawButton(mode === "EDIT" ? "Play" : "Edit", 190, 10, 50, 25);
    drawButton("Export", 250, 10, 60, 25);
    if (mode === "EDIT") {
        drawButton(onionSkin ? "Onion: ON" : "Onion: OFF", 320, 10, 75, 25);
    }
    
    // Bottom Row (Colors)
    var cx = 10;
    for (var c = 0; c < palette.length; c++) {
        fill(palette[c][0], palette[c][1], palette[c][2]);
        if (currentColor[0] === palette[c][0] && currentColor[1] === palette[c][1] && currentColor[2] === palette[c][2]) {
            strokeWeight(3); stroke(0, 0, 0);
        } else {
            strokeWeight(1); stroke(100, 100, 100);
        }
        rect(cx, 40, 20, 20);
        cx += 30;
    }
    fill(0, 0, 0);
    textSize(10);
    text("Eraser", cx - 30, 70);
    
    // Bottom Row (Size and Tools)
    if (mode === "EDIT") {
        drawButton("-", 260, 40, 20, 20);
        fill(0, 0, 0);
        textSize(12);
        textAlign(LEFT, BASELINE);
        text("Size: " + currentWeight, 285, 55);
        drawButton("+", 330, 40, 20, 20);
        
        drawButton("Tool: " + toolMode, 360, 40, 80, 20);
    }
};