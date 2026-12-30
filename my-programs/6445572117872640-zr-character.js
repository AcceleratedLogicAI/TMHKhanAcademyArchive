// --- Player State & Settings ---
var px = 200;
var py = 200;
var playerSpeed = 3.5;
var bodySize = 65;
var handSize = 24;

// Input Tracking
var keys = [];

// Punching State
var isPunching = false;
var punchProgress = 0;
var activeHand = 0; // Alternates between 0 (left) and 1 (right)

// --- Event Handlers ---
keyPressed = function() {
    keys[keyCode] = true;
};

keyReleased = function() {
    keys[keyCode] = false;
};

// --- Main Loop ---
draw = function() {
    // Canvas Background
    background(112, 158, 68);

    // Movement (WASD: W=87/119, A=65/97, S=83/115, D=68/100, plus Arrow keys)
    if (keys[87] || keys[119] || keys[UP]) {
        py -= playerSpeed;
    }
    if (keys[83] || keys[115] || keys[DOWN]) {
        py += playerSpeed;
    }
    if (keys[65] || keys[97] || keys[LEFT]) {
        px -= playerSpeed;
    }
    if (keys[68] || keys[100] || keys[RIGHT]) {
        px += playerSpeed;
    }

    // Keep player within canvas bounds
    px = constrain(px, bodySize / 2, width - bodySize / 2);
    py = constrain(py, bodySize / 2, height - bodySize / 2);

    // Punch Trigger (Spacebar = 32)
    if (keys[32] && !isPunching) {
        isPunching = true;
        punchProgress = 0;
        if (activeHand === 0) {
            activeHand = 1;
        } else {
            activeHand = 0;
        }
    }

    // Animate Punch
    var leftOffset = 0;
    var rightOffset = 0;

    if (isPunching) {
        punchProgress += 0.15;
        var punchExtension = sin(punchProgress * 180) * 25;

        if (activeHand === 0) {
            leftOffset = punchExtension;
        } else {
            rightOffset = punchExtension;
        }

        if (punchProgress >= 1) {
            isPunching = false;
            punchProgress = 0;
        }
    }

    // Aim toward mouse location
    var angle = atan2(mouseY - py, mouseX - px);

    // Render Character
    pushMatrix();
    translate(px, py);
    rotate(angle);

    // Style configuration matching character image
    stroke(55, 50, 45);
    strokeWeight(4);
    fill(248, 203, 128);

    // Hands
    ellipse(22 + leftOffset, -22, handSize, handSize);
    ellipse(22 + rightOffset, 22, handSize, handSize);

    // Main Body
    ellipse(0, 0, bodySize, bodySize);

    popMatrix();
};