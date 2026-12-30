

// === Global State Manager ===
var currentScreen = "MENU"; // "MENU", "CONVERTER", "COMPUTER_GAME"

// === Menu Button Definitions ===
var button1 = {x: 100, y: 150, w: 200, h: 50};
var button2 = {x: 100, y: 220, w: 200, h: 50};

// === Shared Helper Function ===
/**
 * Converts a base-10 integer into its balanced ternary string representation.
 */
var convertToBalancedTernary = function(n) {
    if (n === 0) { return "0"; }
    var result = "";
    var num = n;
    while (num !== 0) {
        var remainder = ((num % 3) + 3) % 3;
        if (remainder === 0) {
            result = "0" + result;
            num = num / 3;
        } else if (remainder === 1) {
            result = "1" + result;
            num = (num - 1) / 3;
        } else if (remainder === 2) {
            result = "T" + result;
            num = (num + 1) / 3;
        }
    }
    return result;
};


// =======================================================
// === SIMULATION 1: BALANCED TERNARY CONVERTER
// =======================================================
var conv_currentNumber = 0;
var conv_ternaryString = "0";

var conv_drawTrits = function(s) {
    var tritWidth = 35;
    var totalWidth = s.length * tritWidth;
    var xStart = 200 - totalWidth / 2 + tritWidth / 2;
    var y = 310;
    for (var i = 0; i < s.length; i++) {
        var c = s.charAt(i);
        var x = xStart + i * tritWidth;
        stroke(255, 255, 255);
        strokeWeight(2);
        if (c === '1') {
            fill(100, 255, 100);
            ellipse(x, y, 30, 30);
        } else if (c === '0') {
            fill(150, 150, 150);
            rectMode(CENTER);
            rect(x, y, 30, 30);
        } else if (c === 'T') {
            fill(255, 100, 100);
            triangle(x, y - 15, x - 15, y + 15, x + 15, y + 15);
        }
        fill(0, 0, 0);
        noStroke();
        textSize(16);
        textAlign(CENTER, CENTER);
        text(c, x, y + 1);
    }
};

var keyPressedConverter = function() {
    if (keyCode === UP) {
        conv_currentNumber++;
    } else if (keyCode === DOWN) {
        conv_currentNumber--;
    }
    conv_ternaryString = convertToBalancedTernary(conv_currentNumber);
};

var drawConverter = function() {
    background(25, 25, 50);
    textAlign(CENTER, CENTER);
    fill(255, 255, 255);
    textSize(22);
    text("Balanced Ternary Converter", 200, 40);
    textSize(16);
    text("Press UP and DOWN arrows\nto change the number.", 200, 85);

    fill(170, 255, 170);
    textSize(30);
    text("Base 10", 200, 150);
    textSize(40);
    text(conv_currentNumber, 200, 190);

    fill(170, 170, 255);
    textSize(30);
    text("Balanced Base 3", 200, 250);
    textSize(40);
    text(conv_ternaryString, 200, 290);
    
    conv_drawTrits(conv_ternaryString);
    
    // Menu instruction
    fill(255, 255, 0);
    textSize(12);
    textAlign(LEFT);
    text("Press 'M' for Menu", 10, 385);
};


// =======================================================
// === SIMULATION 2: TERNARY COMPUTER & REACTION GAME
// =======================================================
var game_regA = 0, game_regB = 0, game_pc = 0, game_output = 0;
var game_halted = false;
var game_MEMORY_SIZE = 32;
var game_memory = [];
var game_score = 0;
var game_gameState = "PLAY";
var game_lastTargetOutput = -2;
var game_speed = 15;
var game_program = [
    8, 1, 3, 21, 8, 10, 3, 22, 4, 20, 5, 21, 6, 3, 20, 5, 22,
    7, 10, 21, 9, 24, 8, 0, 3, 20, 4, 20, 2, 9, 8, 0
];

var game_initialize = function() {
    game_regA = 0; game_regB = 0; game_pc = 0; game_output = 0;
    game_halted = false;
    game_lastTargetOutput = -2;
    game_speed = 15;
    game_memory = [];
    for (var i = 0; i < game_MEMORY_SIZE; i++) {
        game_memory.push(0);
    }
    for (var i = 0; i < game_program.length; i++) {
        game_memory[i] = game_program[i];
    }
};

var game_cpuCycle = function() {
    if (game_halted || game_pc >= game_MEMORY_SIZE) { return; }
    var opcode = game_memory[game_pc];
    if (opcode === 0) { game_halted = true; }
    else if (opcode === 2) { game_output = game_regA; game_pc++; }
    else if (opcode === 3) { game_memory[game_memory[game_pc + 1]] = game_regA; game_pc += 2; }
    else if (opcode === 4) { game_regA = game_memory[game_memory[game_pc + 1]]; game_pc += 2; }
    else if (opcode === 5) { game_regB = game_memory[game_memory[game_pc + 1]]; game_pc += 2; }
    else if (opcode === 6) { game_regA = game_regA + game_regB; game_pc++; }
    else if (opcode === 7) { game_regA = game_regA - game_regB; game_pc++; }
    else if (opcode === 8) { game_regA = game_memory[game_pc + 1]; game_pc += 2; }
    else if (opcode === 9) { game_pc = game_memory[game_pc + 1]; }
    else if (opcode === 10) { game_pc = (game_regA === 0) ? game_memory[game_pc + 1] : (game_pc + 2); }
    else if (opcode === 11) { game_pc = (game_regA < 0) ? game_memory[game_pc + 1] : (game_pc + 2); }
    else { game_halted = true; }
};

var game_drawCPU = function() {
    fill(220, 220, 255);
    textSize(14);
    textAlign(LEFT);
    text("## CPU REGISTERS ##", 230, 25);
    text("A: " + convertToBalancedTernary(game_regA) + " (" + game_regA + ")", 230, 50);
    text("B: " + convertToBalancedTernary(game_regB) + " (" + game_regB + ")", 230, 70);
    text("PC: " + game_pc, 230, 90);
    fill(game_halted ? color(255, 150, 150) : color(150, 255, 150));
    text(game_halted ? "HALTED" : "RUNNING", 230, 110);
};

var game_drawMemory = function() {
    var xStart = 230, yStart = 135, cols = 4, cellW = 42, cellH = 32;
    fill(220, 220, 255);
    textSize(14);
    textAlign(LEFT);
    text("## MEMORY ##", 230, 125);
    textAlign(CENTER, CENTER);
    for (var i = 0; i < game_MEMORY_SIZE; i++) {
        var x = xStart + (i % cols) * cellW;
        var y = yStart + floor(i / cols) * cellH;
        if (i === game_pc && !game_halted) { fill(255, 255, 0, 150); }
        else if (i === 20) { fill(100, 100, 255, 150); }
        else { fill(50, 50, 50); }
        stroke(100);
        strokeWeight(1);
        rect(x, y, cellW, cellH);
        fill(150);
        textSize(9);
        text(i, x + cellW / 2, y + 8);
        fill(255);
        textSize(12);
        text(game_memory[i], x + cellW / 2, y + 22);
    }
};

var game_drawGame = function() {
    noFill();
    stroke(100);
    strokeWeight(1);
    rect(10, 10, 200, 380);
    if (game_gameState === "GAMEOVER") {
        fill(255, 100, 100);
        textAlign(CENTER, CENTER);
        textSize(30);
        text("GAME OVER", 110, 120);
        fill(255, 255, 255);
        textSize(20);
        text("Score: " + game_score, 110, 180);
        textSize(14);
        text("Press UP ARROW\nto restart", 110, 230);
        return;
    }
    
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(20);
    text("Trit-Reaction", 110, 40);
    textSize(14);
    text("Press UP on '1'", 110, 70);
    fill(255, 255, 0);
    textSize(30);
    text("Score: " + game_score, 110, 350);
    
    var target = '0';
    var targetColor = color(150, 150, 150);
    if (game_output === 7) {
        target = '1';
        targetColor = color(100, 255, 100);
    } else if (game_output === 3 || game_output === 5) {
        target = 'T';
        targetColor = color(255, 100, 100);
    }
    
    fill(targetColor);
    noStroke();
    textSize(150);
    textAlign(CENTER, CENTER);
    text(target, 110, 200);
    
    if (game_output === 8 && game_lastTargetOutput !== 7) {
        game_gameState = "GAMEOVER";
    }
    if (game_output === 8 && game_lastTargetOutput === 7) {
        game_lastTargetOutput = -2;
    }
};

var drawComputerGame = function() {
    background(20, 20, 30);
    if (game_gameState === "PLAY") {
        game_speed = 15 - min(13, floor(game_score / 2));
        if (!game_halted && frameCount % game_speed === 0) {
            game_cpuCycle();
        }
    }
    game_drawGame();
    game_drawCPU();
    game_drawMemory();
    
    // Menu instruction
    fill(255, 255, 0);
    textSize(12);
    textAlign(LEFT);
    text("Press 'M' for Menu", 230, 385);
};

var keyPressedComputerGame = function() {
    if (game_gameState === "GAMEOVER") {
        if (keyCode === UP) {
            game_initialize();
            game_score = 0;
            game_gameState = "PLAY";
        }
        return;
    }
    if (game_gameState === "PLAY") {
        if (keyCode === UP) {
            if (game_output === 7) {
                game_score++;
                game_lastTargetOutput = 7;
            } else {
                game_gameState = "GAMEOVER";
            }
        }
    }
};


// =======================================================
// === MAIN MENU & EVENT HANDLERS
// =======================================================

/**
 * Draws the main menu screen.
 */
var drawMenu = function() {
    background(50, 50, 70);
    
    // Title
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(30);
    text("Ternary Simulations", 200, 60);
    textSize(16);
    text("Click to select a program", 200, 100);
    
    // --- Button 1: Converter ---
    // Check for hover
    if (mouseX > button1.x && mouseX < button1.x + button1.w &&
        mouseY > button1.y && mouseY < button1.y + button1.h) {
        fill(150, 150, 255);
        stroke(255);
    } else {
        fill(80, 80, 150);
        stroke(180);
    }
    strokeWeight(2);
    rectMode(CORNER);
    rect(button1.x, button1.y, button1.w, button1.h, 5); // Rounded rect
    
    fill(255, 255, 255);
    noStroke();
    textSize(20);
    textAlign(CENTER, CENTER);
    text("1. Number Converter", button1.x + button1.w/2, button1.y + button1.h/2);

    // --- Button 2: Computer Game ---
    // Check for hover
    if (mouseX > button2.x && mouseX < button2.x + button2.w &&
        mouseY > button2.y && mouseY < button2.y + button2.h) {
        fill(255, 150, 150);
        stroke(255);
    } else {
        fill(150, 80, 80);
        stroke(180);
    }
    strokeWeight(2);
    rectMode(CORNER);
    rect(button2.x, button2.y, button2.w, button2.h, 5); // Rounded rect
    
    fill(255, 255, 255);
    noStroke();
    textSize(20);
    textAlign(CENTER, CENTER);
    text("2. Computer Game", button2.x + button2.w/2, button2.y + button2.h/2);
};

/**
 * Main draw loop - functions as a state machine.
 */
draw = function() {
    if (currentScreen === "MENU") {
        drawMenu();
    } else if (currentScreen === "CONVERTER") {
        drawConverter();
    } else if (currentScreen === "COMPUTER_GAME") {
        drawComputerGame();
    }
};

/**
 * Main mouseClicked handler.
 */
mouseClicked = function() {
    if (currentScreen === "MENU") {
        // Check button 1
        if (mouseX > button1.x && mouseX < button1.x + button1.w &&
            mouseY > button1.y && mouseY < button1.y + button1.h) {
            currentScreen = "CONVERTER";
            // Initialize converter state
            conv_currentNumber = 0;
            conv_ternaryString = "0";
        }
        // Check button 2
        if (mouseX > button2.x && mouseX < button2.x + button2.w &&
            mouseY > button2.y && mouseY < button2.y + button2.h) {
            currentScreen = "COMPUTER_GAME";
            // Initialize game state
            game_initialize();
            game_score = 0;
            game_gameState = "PLAY";
        }
    }
};

/**
 * Main keyPressed handler.
 */
keyPressed = function() {
    // Global key 'M' to return to menu
    // 77 is the keyCode for 'M'
    if (keyIsPressed && keyCode === 77) {
        currentScreen = "MENU";
        
        // Reset the game if we leave it
        if(game_gameState === "GAMEOVER") {
            game_initialize();
            game_score = 0;
        }
        return; // Stop processing other keys
    }

    // Pass key events to the active simulation
    if (currentScreen === "CONVERTER") {
        keyPressedConverter();
    } else if (currentScreen === "COMPUTER_GAME") {
        keyPressedComputerGame();
    }
};

// Start the program
game_initialize(); // Pre-init the game