{
    var shapes = [];
    var currentPoints = [];
    var mode = "SHAPE"; // "SHAPE" or "LINE"
    var currentColor = color(255, 0, 0);
    var previewColor = [255, 0, 0];

    var mousePressed = function() {
        // If clicking in the top UI area, don't add a point
        if (mouseY < 60) { return; }
        
        currentPoints.push({x: floor(mouseX), y: floor(mouseY)});
    };

    var keyPressed = function() {
        // Press ENTER to "Finish" the current shape/line and start a new one
        if (keyCode === ENTER && currentPoints.length > 0) {
            shapes.push({
                type: mode,
                points: currentPoints,
                col: currentColor
            });
            currentPoints = []; // Reset for the next object
            println("Object Saved! Total objects: " + shapes.length);
        }

        // Press 'S' for Shape, 'L' for Line
        if (keyCode === 83) { mode = "SHAPE"; }
        if (keyCode === 76) { mode = "LINE"; }
        
        // Press 'C' to cycle through some preset colors
        if (keyCode === 67) {
            previewColor = [random(255), random(255), random(255)];
            currentColor = color(previewColor[0], previewColor[1], previewColor[2]);
        }

        // Press 'P' to Print all code to console
        if (keyCode === 80) {
            println("--- GENERATED CODE ---");
            for (var i = 0; i < shapes.length; i++) {
                var s = shapes[i];
                println("fill(" + red(s.col) + "," + green(s.col) + "," + blue(s.col) + ");");
                if (s.type === "SHAPE") {
                    println("beginShape();");
                    for (var j = 0; j < s.points.length; j++) {
                        println("  vertex(" + s.points[j].x + "," + s.points[j].y + ");");
                    }
                    println("endShape(CLOSE);");
                } else {
                    for (var j = 0; j < s.points.length - 1; j++) {
                        println("  line(" + s.points[j].x + "," + s.points[j].y + "," + s.points[j+1].x + "," + s.points[j+1].y + ");");
                    }
                }
            }
        }
    };

    var draw = function() {
        background(240, 240, 240);
        
        // --- DRAW SAVED SHAPES ---
        for (var i = 0; i < shapes.length; i++) {
            var s = shapes[i];
            stroke(0);
            fill(s.col);
            if (s.type === "SHAPE") {
                beginShape();
                for (var j = 0; j < s.points.length; j++) {
                    vertex(s.points[j].x, s.points[j].y);
                }
                endShape(CLOSE);
            } else {
                for (var j = 0; j < s.points.length - 1; j++) {
                    line(s.points[j].x, s.points[j].y, s.points[j+1].x, s.points[j+1].y);
                }
            }
        }

        // --- DRAW ACTIVE PREVIEW ---
        stroke(150);
        fill(currentColor);
        if (mode === "SHAPE") {
            beginShape();
            for (var i = 0; i < currentPoints.length; i++) {
                vertex(currentPoints[i].x, currentPoints[i].y);
                ellipse(currentPoints[i].x, currentPoints[i].y, 4, 4);
            }
            endShape();
        } else {
            for (var i = 0; i < currentPoints.length; i++) {
                ellipse(currentPoints[i].x, currentPoints[i].y, 4, 4);
                if (i > 0) {
                    line(currentPoints[i-1].x, currentPoints[i-1].y, currentPoints[i].x, currentPoints[i].y);
                }
            }
        }

        // --- UI OVERLAY ---
        noStroke();
        fill(255, 255, 255, 200);
        rect(0, 0, width, 70);
        fill(0);
        textSize(12);
        text("MODE: " + mode + " (Press 'S' or 'L')", 10, 20);
        text("COLOR: (Press 'C' to random)", 10, 35);
        text("FINISH OBJECT: Press ENTER", 10, 50);
        text("EXPORT CODE: Press 'P'", 200, 20);
        
        // Color indicator
        fill(currentColor);
        rect(170, 25, 15, 15);
        stroke(0);
        noFill();
        rect(170, 25, 15, 15);
    };
}