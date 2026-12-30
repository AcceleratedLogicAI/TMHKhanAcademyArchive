/* jshint esnext: true */

{
    // --- Configuration ---
    var gridResolution = 100;
    var cellSize = width / gridResolution;
    var drawing = []; 
    var visited = []; // Used for the segmentation algorithm
    
    // --- State Management ---
    var mode = "RECOGNIZE"; // Modes: "RECOGNIZE" or "TRAIN"
    var trainingDigit = 0;
    var trainingData = []; // Stores {digit: N, data: [q0...q8]}
    
    for (var i = 0; i < gridResolution * gridResolution; i++) {
        drawing[i] = 0;
        visited[i] = false;
    }

    // --- Training Helper ---
    var exportTrainingData = function() {
        var code = "// Training Data Export\nvar customData = [\n";
        for (var i = 0; i < trainingData.length; i++) {
            var d = trainingData[i];
            
            var formattedData = "";
            for (var j = 0; j < d.data.length; j++) {
                formattedData += d.data[j].toFixed(3);
                if (j < d.data.length - 1) {
                    formattedData += ", ";
                }
            }
            
            code += "  { digit: " + d.digit + ", data: [" + formattedData + "] },\n";
        }
        code += "];";
        println("--- TRAINING CODE GENERATED ---");
        println(code);
        println("-------------------------------");
    };

    // --- The "Brain" (Single Digit Logic) ---
    var analyzeDigit = function(digitPixels) {
        if (digitPixels.length < 15) { 
            return null; 
        }

        var minX = gridResolution, maxX = -1;
        var minY = gridResolution, maxY = -1;

        for (var i = 0; i < digitPixels.length; i++) {
            var p = digitPixels[i];
            if (p.x < minX) { minX = p.x; }
            if (p.x > maxX) { maxX = p.x; }
            if (p.y < minY) { minY = p.y; }
            if (p.y > maxY) { maxY = p.y; }
        }

        var bW = (maxX - minX) + 1;
        var bH = (maxY - minY) + 1;
        var q = [0, 0, 0, 0, 0, 0, 0, 0, 0];
        
        for (var i = 0; i < digitPixels.length; i++) {
            var p = digitPixels[i];
            var normX = (p.x - minX) / bW;
            var normY = (p.y - minY) / bH;
            var rX = floor(normX * 3);
            var rY = floor(normY * 3);
            if (rX > 2) { 
                rX = 2; 
            }
            if (rY > 2) { 
                rY = 2; 
            }
            q[rY * 3 + rX]++;
        }

        for (var i = 0; i < 9; i++) { 
            q[i] /= digitPixels.length; 
        }

        var s = [0,0,0,0,0,0,0,0,0,0];
        s[0] = q[0]+q[1]+q[2]+q[3]+q[5]+q[6]+q[7]+q[8] - (q[4]*3);
        s[1] = q[1]+q[4]+q[7] - (q[0]+q[2]+q[3]+q[5]+q[6]+q[8]);
        s[2] = q[1]+q[2]+q[4]+q[6]+q[7] - (q[0]+q[5]);
        s[3] = q[1]+q[2]+q[4]+q[5]+q[7]+q[8] - (q[0]+q[3]+q[6]);
        s[4] = q[0]+q[2]+q[3]+q[4]+q[5]+q[8] - (q[1]+q[6]+q[7]);
        s[5] = q[0]+q[1]+q[3]+q[4]+q[5]+q[7]+q[8] - (q[2]+q[6]);
        s[6] = q[0]+q[3]+q[4]+q[5]+q[6]+q[7]+q[8] - (q[2]*2);
        s[7] = q[0]+q[1]+q[2]+q[4]+q[5]+q[7] - (q[3]+q[6]);
        s[8] = 1.0 - abs(q[3]-q[5]) - abs(q[1]-q[7]);
        s[9] = q[0]+q[1]+q[2]+q[3]+q[4]+q[5]+q[8] - (q[6]*2);

        var best = 0, maxS = -999;
        for (var d = 0; d < 10; d++) {
            if (s[d] > maxS) { 
                maxS = s[d]; 
                best = d; 
            }
        }
        
        return { 
            digit: best.toString(), 
            raw: q,
            minX: minX, 
            minY: minY, 
            maxX: maxX, 
            maxY: maxY 
        };
    };

    // --- Multi-Object Segmentation (Connected Components) ---
    var getBlobs = function() {
        for (var i = 0; i < visited.length; i++) { 
            visited[i] = false; 
        }
        var blobs = [];
        
        // "tolerance" defines how many pixels away the AI searches for 
        // parts of the same character. 
        var tolerance = 3; 

        for (var i = 0; i < drawing.length; i++) {
            if (drawing[i] > 0 && !visited[i]) {
                var newBlob = [];
                var stack = [i];
                visited[i] = true;

                while (stack.length > 0) {
                    var curr = stack.pop();
                    var cx = curr % gridResolution;
                    var cy = floor(curr / gridResolution);
                    newBlob.push({x: cx, y: cy});

                    // Search in an area around the pixel based on tolerance
                    for (var offX = -tolerance; offX <= tolerance; offX++) {
                        for (var offY = -tolerance; offY <= tolerance; offY++) {
                            var nx = cx + offX;
                            var ny = cy + offY;
                            var nIdx = ny * gridResolution + nx;
                            
                            if (nx >= 0 && nx < gridResolution && ny >= 0 && ny < gridResolution) {
                                if (drawing[nIdx] > 0 && !visited[nIdx]) {
                                    visited[nIdx] = true;
                                    stack.push(nIdx);
                                }
                            }
                        }
                    }
                }
                blobs.push(newBlob);
            }
        }
        return blobs;
    };

    draw = function() {
        background(255);
        cellSize = width / gridResolution;

        // Only draw if mouse is pressed AND we are below the UI header
        if (mouseIsPressed && mouseY > 100) {
            var gx = floor(mouseX / cellSize);
            var gy = floor(mouseY / cellSize);
            for(var bx = -1; bx <= 1; bx++) {
                for(var by = -1; by <= 1; by++) {
                    var nx = gx + bx, ny = gy + by;
                    if (nx >= 0 && nx < gridResolution && ny >= 0 && ny < gridResolution) {
                        drawing[ny * gridResolution + nx] = 1;
                    }
                }
            }
        }

        // Render ink
        fill(40);
        noStroke();
        for (var i = 0; i < drawing.length; i++) {
            if (drawing[i] > 0) {
                rect((i % gridResolution) * cellSize, floor(i / gridResolution) * cellSize, cellSize, cellSize);
            }
        }

        // --- Mode UI Background ---
        fill(240);
        rect(0, 0, width, 100);
        fill(0);
        textSize(14);
        text("Mode: " + mode, 15, 25);
        
        // Mode Switcher Buttons
        fill(mode === "RECOGNIZE" ? 100 : 200);
        rect(150, 10, 100, 30, 5);
        fill(mode === "TRAIN" ? 100 : 200);
        rect(260, 10, 80, 30, 5);
        fill(255);
        text("Recognize", 165, 30);
        text("Train", 285, 30);

        if (mode === "RECOGNIZE") {
            // Process all separate numbers
            var blobs = getBlobs();
            var results = [];
            
            for (var i = 0; i < blobs.length; i++) {
                var res = analyzeDigit(blobs[i]);
                if (res) {
                    results.push(res);
                }
            }

            // Sort results from left to right (by minX)
            results.sort(function(a, b) {
                return a.minX - b.minX;
            });

            var fullResultString = "";
            var spaceThreshold = 15; 
            
            for (var i = 0; i < results.length; i++) {
                var res = results[i];
                
                if (i > 0) {
                    var gap = res.minX - results[i-1].maxX;
                    if (gap > spaceThreshold) {
                        fullResultString += "    "; 
                    }
                }
                
                fullResultString += res.digit;
                
                // Draw local bounding box
                noFill();
                stroke(0, 150, 255, 150);
                strokeWeight(1);
                rect(res.minX * cellSize, res.minY * cellSize, (res.maxX - res.minX + 1) * cellSize, (res.maxY - res.minY + 1) * cellSize);
                
                fill(0, 102, 255);
                textSize(16);
                text(res.digit, res.minX * cellSize, (res.minY * cellSize) - 5);
            }

            fill(0, 100, 255);
            textSize(22);
            text("Detected: " + (fullResultString || "..."), 15, 70);
            
            fill(150);
            textSize(11);
            text("Draw numbers. Press 'C' to clear.", 15, 90);
            
        } else {
            // Training Mode UI
            fill(255, 0, 0); 
            textSize(18);
            text("TRAINING DIGIT: " + trainingDigit, 15, 60);
            
            fill(100); 
            textSize(12);
            text("Draw " + trainingDigit + ". Spacebar to save & clear.", 15, 85);
            text("Samples: " + trainingData.length, 280, 85);
            
            // Export Button
            fill(0, 150, 0);
            rect(350, 10, 120, 30, 5);
            fill(255);
            text("Generate Code", 365, 30);
        }
    };

    // Handle clicks for UI buttons
    mouseClicked = function() {
        if (mouseY < 40) {
            if (mouseX > 150 && mouseX < 250) { 
                mode = "RECOGNIZE"; 
            }
            if (mouseX > 260 && mouseX < 340) { 
                mode = "TRAIN"; 
            }
            if (mode === "TRAIN" && mouseX > 350 && mouseX < 470) {
                exportTrainingData();
            }
        }
    };

    keyPressed = function() {
        if (keyCode === 67 || keyCode === 99) { // C key
            for (var i = 0; i < drawing.length; i++) { 
                drawing[i] = 0; 
            }
        }
        
        if (mode === "TRAIN") {
            if (keyCode === 32) { // Spacebar: Save current drawing as sample
                var blobs = getBlobs();
                if (blobs.length > 0) {
                    var res = analyzeDigit(blobs[0]); 
                    if (res) {
                        trainingData.push({ digit: trainingDigit, data: res.raw });
                        for (var i = 0; i < drawing.length; i++) { 
                            drawing[i] = 0; 
                        } 
                    }
                }
            }
            if (keyCode >= 48 && keyCode <= 57) { // 0-9 keys
                trainingDigit = keyCode - 48;
            }
        }
    };
}