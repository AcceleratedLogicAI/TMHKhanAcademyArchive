/**
 * Two Separate Static 3D Grids (Non-Stacked View)
 * Group A: 100 Cubes (10x10 Flat Plane)
 * Group B: 1000 Cubes (10x10x10 Block)
 */

var zoom = 400;
var targetZoom = 2200;
var camX = -300; 
var targetCamX = 600;
var tiltY = -200; // Look down from above to prevent stacking
var speed = 0.015;

var cubes1 = []; 
var cubes2 = []; 

// Projection Function with Y-axis tilt
var project = function(x, y, z) {
    var focalLength = 800;
    // We add tiltY to the y calculation to look down at the grids
    var perspective = focalLength / (z + zoom + focalLength);
    return {
        x: ((x - camX) * perspective) + width / 2,
        y: ((y - tiltY) * perspective) + height / 2,
        s: 18 * perspective
    };
};

// --- Group 1: 100 Cubes (Arranged as a 10x10 flat square) ---
for (var z = 0; z < 10; z++) {
    for (var x = 0; x < 10; x++) {
        cubes1.push({
            x: x * 50 - 250, 
            y: 100, // Fixed height makes it a flat floor
            z: z * 50,
            col: color(0, 200, 150)
        });
    }
}

// --- Group 2: 1000 Cubes (Arranged as a 10x10x10 block) ---
// Positioned far to the right and slightly back
for (var z = 0; z < 10; z++) {
    for (var y = 0; y < 10; y++) {
        for (var x = 0; x < 10; x++) {
            cubes2.push({
                x: x * 60 + 500, 
                y: y * 60 - 200, 
                z: z * 60 + 200,
                col: color(100, 100, 255)
            });
        }
    }
}

draw = function() {
    background(10, 12, 18);
    
    // Animation Logic
    zoom += (targetZoom - zoom) * speed;
    camX += (targetCamX - camX) * speed;

    rectMode(CENTER);
    noStroke();

    // Helper to draw objects
    var drawGroup = function(group) {
        // Draw from back (highest Z) to front (lowest Z) for correct depth
        for (var i = group.length - 1; i >= 0; i--) {
            var c = group[i];
            var p = project(c.x, c.y, c.z);
            
            // Draw "Shadow" first
            fill(0, 0, 0, 60);
            rect(p.x + 2, p.y + 2, p.s, p.s);
            
            // Draw Cube Face
            fill(c.col);
            rect(p.x, p.y, p.s, p.s);
            
            // Highlight top edge to emphasize 3D
            fill(255, 255, 255, 50);
            rect(p.x, p.y - p.s/2, p.s, p.s/4);
        }
    };

    drawGroup(cubes1);
    
    // Reveal 1000 cubes as we zoom out
    if (zoom > 600) {
        drawGroup(cubes2);
    }

    // Cinematic 16:9 Bars
    fill(0);
    rectMode(CORNER);
    rect(0, 0, width, height * 0.15);
    rect(0, height * 0.85, width, height * 0.15);
    
    // Labels
    fill(255);
    textSize(15);
    text("100 CUBES", project(-150, 150, 0).x, project(-150, 150, 0).y + 50);
    if(zoom > 1000) {
        text("1,000 CUBES", project(750, 450, 200).x, project(750, 450, 200).y + 50);
    }
};