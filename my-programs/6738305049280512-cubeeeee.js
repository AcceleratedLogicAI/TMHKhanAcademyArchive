// ==========================================
//   GENIUS 3D ENGINE 2.0 (REMASTERED)
// ==========================================

angleMode = "degrees";

// --- 1. Configuration & Global State ---
var keys = [];
var renderQueue = []; 
var particles = [];

// Player Physics
var pPos = new PVector(0, -60, 0); 
var pVel = new PVector(0, 0, 0);
var speed = 5;         // Faster movement
var gravity = 0.6;
var jumpForce = -14;   // Higher jump
var isGrounded = false;

// Camera Settings (Chase Camera)
var camPos = new PVector(0, -200, 400);
var camYaw = 0;
var camPitch = 25;
var camDist = 450;     // Distance from player
var camHeight = 120;   // Height above player

// Pre-calculated trig
var cosY, sinY, cosP, sinP;

// Input Handling
keyPressed = function() { keys[keyCode] = true; };
keyReleased = function() { keys[keyCode] = false; };

// --- 2. The 3D Math Core ---

var project = function(x, y, z) {
    var rx = x - camPos.x;
    var ry = y - camPos.y;
    var rz = z - camPos.z;

    var dx = rx * cosY - rz * sinY;
    var dz = rz * cosY + rx * sinY;
    
    var dy = ry * cosP - dz * sinP;
    var finalZ = dy * sinP + dz * cosP;

    if (finalZ < 10) { return null; }
    
    var fov = 400 + (pVel.mag() * 2); // Dynamic FOV based on speed
    var screenX = (dx * fov) / finalZ + width / 2;
    var screenY = (dy * fov) / finalZ + height / 2;
    var scale = fov / finalZ;

    return { x: screenX, y: screenY, s: scale, z: finalZ };
};

var pushCube = function(x, y, z, w, h, d, c) {
    var hw = w/2, hh = h/2, hd = d/2;
    // 8 Corners
    var v = [
        {x: x-hw, y: y-hh, z: z-hd}, {x: x+hw, y: y-hh, z: z-hd},
        {x: x+hw, y: y+hh, z: z-hd}, {x: x-hw, y: y+hh, z: z-hd},
        {x: x-hw, y: y-hh, z: z+hd}, {x: x+hw, y: y-hh, z: z+hd},
        {x: x+hw, y: y+hh, z: z+hd}, {x: x-hw, y: y+hh, z: z+hd}
    ];

    // 6 Faces with lighting multipliers
    var faces = [
        {idx: [0, 1, 5, 4], shade: 1.3}, // Top
        {idx: [3, 2, 6, 7], shade: 0.4}, // Bottom
        {idx: [4, 5, 6, 7], shade: 0.9}, // Front
        {idx: [0, 1, 2, 3], shade: 0.9}, // Back
        {idx: [0, 3, 7, 4], shade: 0.7}, // Left
        {idx: [1, 2, 6, 5], shade: 0.7}  // Right
    ];

    for (var i = 0; i < faces.length; i++) {
        var f = faces[i];
        var p2d = [];
        var avgZ = 0;
        var valid = true;
        
        for (var j = 0; j < 4; j++) {
            var pt = v[f.idx[j]];
            var proj = project(pt.x, pt.y, pt.z);
            if (!proj) { valid = false; break; }
            p2d.push(proj);
            avgZ += proj.z;
        }

        if (valid) {
            // Apply lighting to color
            var r = red(c) * f.shade;
            var g = green(c) * f.shade;
            var b = blue(c) * f.shade;
            
            renderQueue.push({
                type: 'quad',
                pts: p2d,
                dist: avgZ / 4,
                c: color(r, g, b)
            });
        }
    }
};

var pushShadow = function(x, y, z, s) {
    var p = project(x, y, z);
    if(p) {
        renderQueue.push({
            type: 'shadow',
            x: p.x, y: p.y,
            r: s * p.s,
            dist: p.z
        });
    }
};

// --- 3. Game Objects & Logic ---

// Improved Level Layout (Spiral Tower)
var platforms = [
    {x: 0, y: 50, z: 0, w: 300, h: 20, d: 300, c: color(80, 80, 90)}, // Main Base
    {x: 0, y: -20, z: 250, w: 100, h: 20, d: 100, c: color(255, 100, 100)},
    {x: 180, y: -70, z: 300, w: 100, h: 20, d: 100, c: color(100, 255, 100)},
    {x: 250, y: -120, z: 150, w: 100, h: 20, d: 100, c: color(100, 100, 255)},
    {x: 150, y: -170, z: 0, w: 80, h: 20, d: 80, c: color(255, 255, 0)},
    {x: 0, y: -220, z: -100, w: 60, h: 20, d: 60, c: color(255, 0, 255)},
    {x: -150, y: -270, z: 0, w: 120, h: 20, d: 120, c: color(0, 255, 255)} // Top
];

var updatePlayer = function() {
    // 1. Camera Input
    if (keys[LEFT]) { camYaw += 3; }
    if (keys[RIGHT]) { camYaw -= 3; }
    // Constrain pitch to avoid flipping
    if (keys[UP]) { camPitch = constrain(camPitch + 2, 10, 60); }
    if (keys[DOWN]) { camPitch = constrain(camPitch - 2, 10, 60); }

    // 2. Movement Vectors based on Camera Angle
    var rad = -camYaw * (Math.PI/180); 
    var fwdX = Math.sin(rad);
    var fwdZ = Math.cos(rad);
    var rightX = Math.sin(rad - Math.PI/2);
    var rightZ = Math.cos(rad - Math.PI/2);

    // WASD Movement
    var moveX = 0;
    var moveZ = 0;
    
    if (keys[87]) { moveX += fwdX; moveZ += fwdZ; } // W
    if (keys[83]) { moveX -= fwdX; moveZ -= fwdZ; } // S
    if (keys[65]) { moveX += rightX; moveZ -= rightZ; } // A
    if (keys[68]) { moveX -= rightX; moveZ += rightZ; } // D

    // Normalize diagonal movement
    if (moveX !== 0 || moveZ !== 0) {
        pPos.x += moveX * speed;
        pPos.z += moveZ * speed;
    }

    // 3. Physics & Jumping
    if (keys[32] && isGrounded) { 
        pVel.y = jumpForce;
        isGrounded = false;
    }
    pVel.y += gravity;
    pPos.y += pVel.y;

    // 4. Collision
    isGrounded = false;
    var shadowY = 500; // Default shadow far below
    
    for (var i = 0; i < platforms.length; i++) {
        var p = platforms[i];
        var margin = 18;
        // Check X/Z bounds
        if (pPos.x > p.x - p.w/2 - margin && pPos.x < p.x + p.w/2 + margin &&
            pPos.z > p.z - p.d/2 - margin && pPos.z < p.z + p.d/2 + margin) {
            
            // Check Y (Landing)
            if (pPos.y >= p.y - p.h/2 - 25 && pPos.y <= p.y + p.h/2 + 10) {
                if (pVel.y > 0) {
                    pPos.y = p.y - p.h/2 - 25;
                    pVel.y = 0;
                    isGrounded = true;
                }
            }
            // Calculate shadow height for this platform
            // If player is above this platform, cast shadow here
            if (pPos.y < p.y - p.h/2 - 25) {
               // Simple logic: keep shadow on highest platform below player
               var floorY = p.y - p.h/2;
               if (floorY < shadowY) { shadowY = floorY; }
            }
        }
    }
    
    // Void Reset
    if (pPos.y > 1000) { pPos = new PVector(0, -100, 0); pVel.y = 0; }
    
    return shadowY;
};

// --- 4. Main Draw Loop ---

draw = function() {
    // Cyber-Sky Background
    background(20, 20, 35);
    
    // Draw 3D Floor Grid (Fake Horizon)
    pushMatrix();
    translate(0, height/2);
    noStroke();
    fill(30, 30, 45);
    rect(0, 0, width, height/2);
    stroke(50, 50, 80);
    strokeWeight(1);
    // Perspective lines
    for(var x = 0; x <= width; x+=40) {
        line(x, 0, (x-width/2)*4 + width/2, height/2);
    }
    popMatrix();

    // 1. Chase Camera Calculation (The Fix)
    // We calculate where the camera *wants* to be (Behind player)
    var rad = -camYaw * (Math.PI/180);
    var targetCamX = pPos.x - Math.sin(rad) * camDist; // -sin puts it behind
    var targetCamZ = pPos.z - Math.cos(rad) * camDist; // -cos puts it behind
    var targetCamY = pPos.y - camHeight;

    // Smooth Lerp
    camPos.x = lerp(camPos.x, targetCamX, 0.1);
    camPos.y = lerp(camPos.y, targetCamY, 0.1);
    camPos.z = lerp(camPos.z, targetCamZ, 0.1);

    cosY = cos(camYaw); sinY = sin(camYaw);
    cosP = cos(camPitch); sinP = sin(camPitch);

    renderQueue = [];

    // 2. Update & Render Prep
    var shadowY = updatePlayer();

    // Add Platforms
    for (var i = 0; i < platforms.length; i++) {
        var p = platforms[i];
        pushCube(p.x, p.y, p.z, p.w, p.h, p.d, p.c);
    }

    // Add Player Shadow (Critical for platforming)
    // Only draw if relatively close to ground
    if (shadowY < 400) {
        pushShadow(pPos.x, shadowY, pPos.z, 25);
    }

    // Add Player (Robot)
    // Animation bob
    var anim = 0;
    if (keys[87] || keys[83] || keys[65] || keys[68]) {
        anim = sin(frameCount * 25) * 8;
    }
    
    // Body
    pushCube(pPos.x, pPos.y - 15, pPos.z, 20, 25, 15, color(220));
    // Head/Visor
    pushCube(pPos.x, pPos.y - 35, pPos.z, 14, 14, 14, color(255, 200, 0));
    // Legs
    pushCube(pPos.x - 8, pPos.y, pPos.z + anim, 6, 15, 6, color(100));
    pushCube(pPos.x + 8, pPos.y, pPos.z - anim, 6, 15, 6, color(100));

    // 3. Render Sorted Queue
    renderQueue.sort(function(a, b) { return b.dist - a.dist; });

    for (var i = 0; i < renderQueue.length; i++) {
        var item = renderQueue[i];
        
        if (item.type === 'quad') {
            fill(item.c);
            stroke(0, 0, 0, 40);
            strokeWeight(1);
            beginShape();
            for(var k=0; k<4; k++) { vertex(item.pts[k].x, item.pts[k].y); }
            endShape(CLOSE);
            
        } else if (item.type === 'shadow') {
            noStroke();
            fill(0, 0, 0, 100); // Translucent black
            ellipse(item.x, item.y, item.r*2, item.r); // Flattened circle
        }
    }

    // UI Overlay
    fill(255);
    textSize(15);
    text("Genius Engine 2.0", 20, 30);
    textSize(12);
    text("WASD Move | ARROWS Cam | SPACE Jump", 20, 50);
};