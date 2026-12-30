rectMode(CENTER);
textAlign(CENTER, CENTER);

// =====================================================
// EMPTY DECLARATIONS (prevents order issues)
// =====================================================

var addEvent = function() {};
var pickRandomEvent = function() {};
var handleTileEvent = function() {};

// =====================================================
// GLOBAL SCENE SYSTEM
// =====================================================

var scenes = ["Title", "Settings", "Game", "Win"];
var currentScene = 2;

// =====================================================
// PLAYER CONTROL SYSTEM
// =====================================================

var gameState = "TURN_START";
var currentPlayerIndex = 0;
var stepsRemaining = 0;
var moveTimer = 0;
var diceAnim = 0;
var winnerId = -1;

var selectedPlayers = [];

// =====================================================
// MESSAGE SYSTEM
// =====================================================

var messages = [];
var messageColors = [
    color(11, 140, 32),   // green
    color(255, 0, 0),     // red
    color(199, 34, 199),  // purple
    color(0),             // black
    color(201, 191, 4)    // gold
];

var addMessage = function(m, c1) {
    messages.push([m, c1]);
    if (messages.length > 5) {
        messages.shift();
    }
};

var drawMessages = function() {

    pushMatrix();
    translate(486, 338);

    fill(255);
    stroke(0);
    rect(0, 0, 215, 190, 8);

    textAlign(LEFT, TOP);
    textSize(12);

    var startY = -90;
    var lineHeight = 36;

    for (var i = 0; i < messages.length; i++) {
        fill(messageColors[messages[i][1]]);
        text(messages[i][0], -98, startY + i * lineHeight, 190, 66);
    }

    popMatrix();
};

// =====================================================
// EVENT SYSTEM
// =====================================================

var events = {
    blue: [],
    red: [],
    shop: [],
    green: []
};

addEvent = function(type, eventObj) {
    events[type].push(eventObj);
};

pickRandomEvent = function(type, player) {

    var pool = [];
    var list = events[type];

    for (var i = 0; i < list.length; i++) {
        if (list[i].requirement(player)) {
            pool.push(list[i]);
        }
    }

    if (pool.length === 0) {
        return null;
    }

    return pool[floor(random(pool.length))];
};

// =====================================================
// MAP SETUP
// =====================================================

var nodes = [];

var addNode = function(arr) {
    nodes.push({
        x: arr[0],
        y: arr[1],
        type: arr[2],
        next: nodes.length + 1
    });
};

var allNodes = [[1,0,0],[2,0,1],[3,0,0],[3,1,1],[3,2,3],[4,2,2],[4,1,0],[5,1,1],[6,1,2],[6,2,1],[5,2,3],[5,3,2],[4,3,0],[4,4,0],[3,4,0],[3,5,1],[4,5,3],[4,6,2],[3,6,1],[2,6,1],[1,6,2],[1,5,2],[2,5,1],[2,4,3],[1,4,1],[1,3,1],[0,3,0],[0,2,0],[1,2,3],[2,2,3],[2,1,2],[1,1,2]];

var createMap = function() {
    for (var i = 0; i < allNodes.length; i++) {
        var t = allNodes[i];
        addNode([50 + t[0]*75, 25 + t[1]*65, t[2]]);
    }
    nodes[nodes.length-1].next = 0;
};

createMap();

// =====================================================
// PLAYER CLASS
// =====================================================

var Player = function(id, name, col, type) {

    this.id = id;
    this.name = name;
    this.col = col;
    this.type = type;

    this.currNode = 0;
    this.x = nodes[0].x;
    this.y = nodes[0].y;

    this.triforce = 0;
    this.hasCandle = false;

    if (type === "Link") {
        this.rupees = 15;
    }
    else if (type === "Ganon") {
        this.rupees = 20;
    }
    else {
        this.rupees = 5;
        this.hasCandle = true;
    }
};

var players = [
    new Player(0, "Link", color(0,200,0), "Link"),
    new Player(1, "Ganon", color(200,0,0), "Ganon"),
    new Player(2, "Zelda", color(200,100,255), "Zelda")
];

var isHuman = function(i) {
    for (var j = 0; j < selectedPlayers.length; j++) {
        if (selectedPlayers[j] === i) {
            return true;
        }
    }
    return false;
};

// =====================================================
// DEFINE EVENTS
// =====================================================

// BLUE (good)

addEvent("blue", {
    requirement: function(p){ return p.type === "Link"; },
    effect: function(p){
        p.rupees += 10;
        addMessage("Tingle gives Link 10 rupees!", 0);
    }
});

addEvent("blue", {
    requirement: function(p){ return p.type === "Zelda"; },
    effect: function(p){
        p.rupees += 7;
        addMessage("Zelda receives 7 rupees!", 0);
    }
});

addEvent("blue", {
    requirement: function(p){ return p.type === "Ganon"; },
    effect: function(p){
        p.rupees -= 5;
        addMessage("Cuccos attack Ganon! -5", 1);
    }
});

// RED (bad)

addEvent("red", {
    requirement: function(p){ return p.type === "Link"; },
    effect: function(p){
        p.rupees -= 5;
        addMessage("Link broke a pot! -5", 1);
    }
});

addEvent("red", {
    requirement: function(p){ return p.type === "Zelda"; },
    effect: function(p){
        p.rupees -= 2;
        addMessage("Royal repairs cost 2.", 1);
    }
});

addEvent("red", {
    requirement: function(p){ return p.type === "Ganon"; },
    effect: function(p){
        p.rupees += 10;
        addMessage("Ganon shakes down villager! +10", 1);
    }
});

// SHOP (Triforce + Candle)

addEvent("shop", {
    requirement: function(p){ return p.rupees >= 20; },
    effect: function(p){
        p.rupees -= 20;
        p.triforce++;
        addMessage(p.name + " bought Triforce piece!", 4);
    }
});

addEvent("shop", {
    requirement: function(p){ return p.rupees >= 15 && !p.hasCandle; },
    effect: function(p){
        p.rupees -= 15;
        p.hasCandle = true;
        addMessage(p.name + " bought a Candle!", 2);
    }
});

addEvent("shop", {
    requirement: function(p){ return true; },
    effect: function(p){
        addMessage("Nothing affordable here.", 3);
    }
});

// GREEN (secret)

addEvent("green", {
    requirement: function(p){ return p.hasCandle; },
    effect: function(p){
        p.rupees += 15;
        addMessage("Secret bush treasure! +15", 2);
    }
});

addEvent("green", {
    requirement: function(p){ return !p.hasCandle; },
    effect: function(p){
        addMessage("Too dark... need candle.", 3);
    }
});

// =====================================================
// TILE HANDLER (NEW ENGINE)
// =====================================================

handleTileEvent = function(p) {

    var tile = nodes[p.currNode];
    var typeName;

    if (tile.type === 0) { typeName = "blue"; }
    else if (tile.type === 1) { typeName = "red"; }
    else if (tile.type === 2) { typeName = "shop"; }
    else { typeName = "green"; }

    var event = pickRandomEvent(typeName, p);

    if (event !== null) {
        event.effect(p);
    }

    p.rupees = max(0, p.rupees);
};

// =====================================================
// UPDATE GAME
// =====================================================
var superT = function(x, y, w, h, r) {
    pushMatrix();
    translate(x, y);
    rotate(r);
    triangle(0, -h/2, w/2, h/2, -w/2, h/2);
    popMatrix();
};
var updateGame = function() {

    var p = players[currentPlayerIndex];

    if (gameState === "TURN_START") {
        if (!isHuman(currentPlayerIndex)) {
            gameState = "ROLLING";
        }
    }

    else if (gameState === "ROLLING") {
        diceAnim++;
        if (diceAnim > 20) {
            stepsRemaining = floor(random(1,7));
            diceAnim = 0;
            addMessage(p.name + " rolled " + stepsRemaining + "!", 4);
            gameState = "MOVING";
        }
    }

    else if (gameState === "MOVING") {
        moveTimer++;
        if (moveTimer > 20) {
            p.currNode = nodes[p.currNode].next;
            stepsRemaining--;
            moveTimer = 0;
            if (stepsRemaining <= 0) {
                gameState = "LANDED";
            }
        }
    }

    else if (gameState === "LANDED") {

        handleTileEvent(p);

        if (p.triforce >= 3) {
            winnerId = p.id;
            currentScene = 3;
            return;
        }

        currentPlayerIndex++;
        currentPlayerIndex %= players.length;
        gameState = "TURN_START";
    }
};

var drawTitle = function() {

    background(10, 15, 25);

    // Big Title
    textAlign(CENTER, CENTER);
    fill(255, 215, 0);
    textSize(50);
    text("TRIFORCE QUEST", 300, 200);

    // Subtitle
    fill(255);
    textSize(18);
    text("A Rupee-Fueled Race for Power", 300, 250);

    // Start Button
    fill(40, 120, 255);
    rect(300, 350, 200, 60, 12);

    fill(255);
    textSize(24);
    text("START GAME", 300, 350);
};
var drawSettings = function() {

    background(10, 15, 25);

    fill(255, 215, 0);
    textSize(40);
    text("SETTINGS", 300, 100);

    textSize(18);
    fill(255);
    text("Select Human Controlled Players", 300, 150);

    // ------------------------------------
    // Player Toggle Buttons
    // ------------------------------------

    for (var i = 0; i < players.length; i++) {

        var x = 300;
        var y = 220 + i * 90;

        var selected = isHuman(i);

        stroke(255);
        strokeWeight(2);

        if (selected) {
            fill(players[i].col);
        } else {
            fill(60);
        }

        rect(x, y, 260, 60, 12);

        fill(255);
        noStroke();
        textSize(20);
        text(players[i].name, x, y);
    }

    // ------------------------------------
    // Start Button
    // ------------------------------------

    var canStart = selectedPlayers.length > 0;

    stroke(255);
    strokeWeight(2);

    if (canStart) {
        fill(40, 120, 255);
    } else {
        fill(80);
    }

    rect(300, 500, 220, 70, 14);

    fill(255);
    noStroke();
    textSize(24);
    text("START GAME", 300, 500);
};

var drawPips = function() {
    fill(0);
    if (stepsRemaining === 1) {
        ellipse(0, 0, 10, 10);
    } else if (stepsRemaining === 2) {
        ellipse(-20, -20, 10, 10);
        ellipse(20, 20, 10, 10);
    } else if (stepsRemaining === 3) {
        ellipse(0, 0, 10, 10);
        ellipse(-20, -20, 10, 10);
        ellipse(20, 20, 10, 10);
    } else if (stepsRemaining === 4) {
        ellipse(20, -20, 10, 10);
        ellipse(-20, 20, 10, 10);
        ellipse(-20, -20, 10, 10);
        ellipse(20, 20, 10, 10);
    } else if (stepsRemaining === 5) {
        ellipse(0, 0, 10, 10);
        ellipse(20, -20, 10, 10);
        ellipse(-20, 20, 10, 10);
        ellipse(-20, -20, 10, 10);
        ellipse(20, 20, 10, 10);
    } else if (stepsRemaining === 6) {
        ellipse(-20, 0, 10, 10);
        ellipse(20, 0, 10, 10);
        ellipse(20, -20, 10, 10);
        ellipse(-20, 20, 10, 10);
        ellipse(-20, -20, 10, 10);
        ellipse(20, 20, 10, 10);
    }
};
var drawDice = function() {
    pushMatrix();
    translate(239, 218);
    fill(255, 255, 255);
    rect(0, 0, 80, 80);
    textAlign(CENTER, CENTER);
    textSize(40);
    
    if (gameState === "ROLLING") {
        fill(0, 0, 0);
        text(floor(random(1,7)), 0, 0);
    }
    
    drawPips();
    
    
    
    
    if (currentPlayerIndex === 0) {
        fill(20, 201, 53);
    } else if (currentPlayerIndex === 1) {
        fill(199, 20, 20);
    } else if (currentPlayerIndex === 2) {
        fill(210, 25, 230);
    }
    if (gameState === "MOVING") {
        //text(stepsRemaining, 0, 0);
    } 
    if (gameState === "TURN_START") {
        fill(0, 0, 0);
        textSize(20);
        text("Roll", 0, 0);
    }
    
    
    popMatrix();
};
var drawGame = function() {
    updateGame(); 
    background(20,25,30);

    // -------------------------------------------------
    // 1. Draw Path Lines
    // -------------------------------------------------
    stroke(80);
    strokeWeight(6);
    for (var i = 0; i < nodes.length; i++) {
        var nextNode = nodes[nodes[i].next];
        line(nodes[i].x, nodes[i].y, nextNode.x, nextNode.y);
    }

    // -------------------------------------------------
    // 2. Draw Board Spaces
    // -------------------------------------------------
    rectMode(CENTER);
    stroke(255);
    strokeWeight(2);

    for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];

        if (n.type === 0) {
            fill(40, 100, 255);
        }
        else if (n.type === 1) {
            fill(255, 50, 50);
        }
        else if (n.type === 2) {
            fill(255, 215, 0);
        }
        else {
            fill(34, 139, 34);
        }

        rect(n.x, n.y, 34, 34, 6);
    }

    // -------------------------------------------------
    // 3. Draw Players
    // -------------------------------------------------
    for (var i = 0; i < players.length; i++) {
        var p = players[i];

        p.x = lerp(p.x, nodes[p.currNode].x, 0.15);
        p.y = lerp(p.y, nodes[p.currNode].y, 0.15);

        fill(p.col);
        stroke(255);
        ellipse(p.x + (i*4-4), p.y + (i*4-4), 22, 22);
    }

    // -------------------------------------------------
    // 4. Player Status Bar (Bottom Panel)
    // -------------------------------------------------
    pushMatrix();
    translate(300, 550);

    fill(0, 0, 0, 160);
    noStroke();
    rect(0, 0, 560, 90, 10);

    textAlign(CENTER, CENTER);

    for (var i = 0; i < players.length; i++) {

        var p = players[i];

        pushMatrix();
        translate(-180 + i * 180, 0);

        // Highlight current turn
        if (i === currentPlayerIndex) {
            stroke(255, 255, 0);
            strokeWeight(3);
        } else {
            stroke(255);
            strokeWeight(1);
        }

        fill(p.col);
        rect(0, 8, 120, 80, 8);

        
        noStroke();
        textSize(14);
        fill(0);
        text(p.name, -34, -20);
        text("$" + p.rupees, 34, -20);
        fill(255);
        text(p.name, -34, -19);
        text("$" + p.rupees, 35, -19);
        
        
        
        fill(0, 0, 0);
        if (p.triforce > 2) {fill(251, 255, 0);}
        superT(0, 0, 20, 20, 0);
        
        
        fill(0, 0, 0);
        if (p.triforce > 1) {fill(251, 255, 0);}
        superT(10, 20, 20, 20, 0);
        
        fill(0, 0, 0);
        if (p.triforce > 0) {fill(251, 255, 0);}
        superT(-10, 20, 20, 20, 0);
        
        
        
        
        

        if (p.hasCandle) {
            fill(0, 0, 0);
            textSize(10);
            text("Candle", 40, 39);
            
            fill(207, 207, 207);
            rect(42, 11, 4, 23);
            rect(42, -2, 2, 4);
            fill(255, 0, 0);
            ellipse(42, -7, 6, 12);
            fill(127, 168, 255);
            ellipse(42, -5, 4, 7);
            
            fill(237, 237, 47);
            arc(42, 22, 24, 8, 0, 180);
            text(0, 54, 19);
        }

        popMatrix();
    }

    popMatrix();
    drawMessages();
    drawDice();
};

var drawWin = function() {

    background(41, 186, 43);

    // win scene
};

// =====================================================
// SCENE MANAGER
// =====================================================

var runScenes = function() {

    if (currentScene === 0) {
        drawTitle();
    }
    else if (currentScene === 1) {
        drawSettings();
    }
    else if (currentScene === 2) {
        drawGame();
    }
    else if (currentScene === 3) {
        drawWin();
    }

};

draw = function() {
    runScenes();
};

// =====================================================
// MOUSE INPUT
// =====================================================

mouseClicked = function() {

    // ----------------------------
    // TITLE -> SETTINGS
    // ----------------------------
    if (currentScene === 0) {

        if (mouseX > 200 && mouseX < 400 &&
            mouseY > 320 && mouseY < 380) {

            currentScene = 1;
        }
    }

    // ----------------------------
    // SETTINGS INTERACTION
    // ----------------------------
    else if (currentScene === 1) {

        // Toggle player buttons
        for (var i = 0; i < players.length; i++) {

            var x = 300;
            var y = 220 + i * 90;

            if (mouseX > x - 130 && mouseX < x + 130 &&
                mouseY > y - 30 && mouseY < y + 30) {

                // Toggle player
                var found = false;

                for (var j = 0; j < selectedPlayers.length; j++) {
                    if (selectedPlayers[j] === i) {
                        selectedPlayers.splice(j, 1);
                        found = true;
                        break;
                    }
                }

                if (!found) {
                    selectedPlayers.push(i);
                }
            }
        }

        // Start button
        if (mouseX > 190 && mouseX < 410 &&
            mouseY > 465 && mouseY < 535 &&
            selectedPlayers.length > 0) {

            currentScene = 2;
            gameState = "TURN_START";
            currentPlayerIndex = 0;
        }
    }

    // ----------------------------
    // GAME CLICK (Roll Dice)
    // ----------------------------
    else if (currentScene === 2) {

        if (gameState === "TURN_START" &&
            isHuman(currentPlayerIndex)) {

            gameState = "ROLLING";
        }
    }
};


addMessage("The Adventure Begins!", 1);




















