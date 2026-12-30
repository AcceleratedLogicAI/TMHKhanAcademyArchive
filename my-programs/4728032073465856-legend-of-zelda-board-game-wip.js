// ==========================================
// CONFIGURATION
// ==========================================
var gameState = "TURN_START"; 
var currentPlayerIndex = 0;
var stepsRemaining = 0;
var moveTimer = 0;
var diceAnim = 0;
var winnerId = -1;
var statusMsg = "Choose your destiny!";

// --- Map Setup ---
var nodes = [];
var createMap = function() {
    nodes.push({x: 50,  y: 300, type: 0, next: 1}); // Blue
    nodes.push({x: 50,  y: 150, type: 1, next: 2}); // Red
    nodes.push({x: 50,  y: 50,  type: 2, next: 3}); // Shop
    nodes.push({x: 200, y: 50,  type: 0, next: 4}); // Blue
    nodes.push({x: 350, y: 50,  type: 1, next: 5}); // Red
    nodes.push({x: 350, y: 200, type: 3, next: 6}); // Green (Bush)
    nodes.push({x: 350, y: 300, type: 2, next: 7}); // Shop
    nodes.push({x: 200, y: 300, type: 1, next: 0}); // Red -> Loop
};
createMap();

// --- Player Logic ---
var Player = function(id, name, col, type) {
    this.id = id;
    this.name = name;
    this.col = col;
    this.type = type; // "Link", "Ganon", "Zelda"
    this.currNode = 0;
    this.x = nodes[0].x;
    this.y = nodes[0].y;
    this.rupees = 15;
    this.triforce = 0;
    this.hasCandle = (type === "Zelda"); // Zelda starts with it
};

var players = [
    new Player(0, "Link", color(0, 200, 0), "Link"),
    new Player(1, "Ganon", color(200, 0, 0), "Ganon"),
    new Player(2, "Zelda", color(200, 100, 255), "Zelda")
];

// ==========================================
// MAIN DRAW LOOP
// ==========================================
draw = function() {
    background(20, 25, 30);
    
    // 1. Draw Path
    stroke(80);
    strokeWeight(6);
    for (var i = 0; i < nodes.length; i++) {
        var nextNode = nodes[nodes[i].next];
        line(nodes[i].x, nodes[i].y, nextNode.x, nextNode.y);
    }
    
    // 2. Draw Nodes
    for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (n.type === 0) { fill(40, 100, 255); }      // Blue
        else if (n.type === 1) { fill(255, 50, 50); }  // Red
        else if (n.type === 2) { fill(255, 215, 0); }  // Shop
        else { fill(34, 139, 34); }                    // Bush
        
        stroke(255);
        strokeWeight(2);
        rectMode(CENTER);
        rect(n.x, n.y, 34, 34, 5);
    }
    
    // 3. Update & Draw Players
    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        p.x = lerp(p.x, nodes[p.currNode].x, 0.15);
        p.y = lerp(p.y, nodes[p.currNode].y, 0.15);
        
        fill(p.col);
        stroke(255);
        ellipse(p.x + (i*4-4), p.y + (i*4-4), 22, 22);
    }
    
    // 4. Game States
    if (gameState === "ROLLING") {
        diceAnim++;
        fill(255);
        textSize(40);
        text(floor(random(1, 7)), 185, 190);
        if (diceAnim > 25) {
            stepsRemaining = floor(random(1, 7));
            gameState = "MOVING";
            diceAnim = 0;
        }
    } 
    else if (gameState === "MOVING") {
        moveTimer++;
        if (moveTimer > 20) {
            var p = players[currentPlayerIndex];
            p.currNode = nodes[p.currNode].next;
            stepsRemaining--;
            moveTimer = 0;
            if (stepsRemaining <= 0) { gameState = "LANDED"; }
        }
    } 
    else if (gameState === "LANDED") {
        var p = players[currentPlayerIndex];
        var n = nodes[p.currNode];
        
        // Character Specific Logic
        if (n.type === 0) { // Blue Tile
            if (p.type === "Link") { p.rupees += 10; statusMsg = "Link loves Blue! +10"; }
            else if (p.type === "Ganon") { p.rupees -= 10; statusMsg = "Ganon hates Blue! -10"; }
            else { p.rupees += 2; statusMsg = "Zelda feels fine. +2"; }
        }
        else if (n.type === 1) { // Red Tile
            if (p.type === "Ganon") { p.rupees += 10; statusMsg = "Ganon loves Red! +10"; }
            else if (p.type === "Link") { p.rupees -= 10; statusMsg = "Link hates Red! -10"; }
            else { p.rupees -= 2; statusMsg = "Zelda is wary. -2"; }
        }
        else if (n.type === 2) { // Shop
            if (p.rupees >= 20) { p.rupees -= 20; p.triforce++; statusMsg = "TRIFORCE ACQUIRED!"; }
            else { statusMsg = "Not enough Rupees for Shop!"; }
        }
        else if (n.type === 3) { // Bush
            if (p.hasCandle) { p.rupees += 15; statusMsg = "Candle found a secret! +15"; }
            else { statusMsg = "A dark bush... need a candle."; }
        }
        
        p.rupees = max(0, p.rupees); // No negative money
        
        if (p.triforce >= 3) { gameState = "WIN"; winnerId = p.id; } 
        else {
            currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
            gameState = "TURN_START";
        }
    }
    
    // 5. UI
    fill(0, 0, 0, 150);
    rect(200, 370, 400, 60);
    fill(255);
    textSize(12);
    textAlign(CENTER);
    text(statusMsg, 200, 335);
    
    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        fill(p.col);
        textAlign(LEFT);
        text(p.name + ": $" + p.rupees + " | T:" + p.triforce, 15 + (i*130), 380);
        if (p.hasCandle) { text("🕯️", 100 + (i*130), 380); }
    }
    
    if (gameState === "TURN_START") {
        fill(255);
        rect(200, 180, 120, 40, 10);
        fill(0);
        textAlign(CENTER);
        text("ROLL: " + players[currentPlayerIndex].name, 200, 185);
    }
    
    if (gameState === "WIN") {
        fill(255, 215, 0);
        textSize(30);
        text(players[winnerId].name + " WINS!", 200, 150);
    }
};

mouseClicked = function() {
    if (gameState === "TURN_START") {
        gameState = "ROLLING";
    }
};