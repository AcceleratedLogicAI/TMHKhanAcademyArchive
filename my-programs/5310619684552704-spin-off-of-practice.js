var scenes = ["Title", "Info", "Settings", "Game", "Results"];
var currentScene = scenes[0];

var numberOfPlayers = 1;
var difficultyIndex = 0;
var difficultyNames = ["Easy", "Medium", "Hard"];
var aiAccuracy = [0.60, 0.80, 0.95];
var aiStutterRate = [0.25, 0.12, 0.03];
var aiDelayMax = [100, 65, 30];

var player1Keys = [81, 87, 69, 82]; // Q, W, E, R
var player1Labels = ["Q", "W", "E", "R"];
var player2Keys = [85, 73, 79, 80]; // U, I, O, P
var player2Labels = ["U", "I", "O", "P"];

var player1Health = [6, 6];
var player2Health = [6, 6];

var playerHand = [];
var player2Hand = [];
var MM = [1, 9];

var revealArr = [0, 0, 180];
var guessTimer = [0, 25];
var oppoGuessTimer = 0;

var paused = true;
var animating = false;
var animationTimer = [0, 30];
var hitFlashTimer = 0;

var soundArr = [false];
var displayMessageArr = ["", 0, 120];

var rst = function() {
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    strokeWeight(1);
    stroke(0);
    noStroke();
    textSize(16);
}; 
rst();

var playSoundFunction = function(val) {
    if (soundArr[0]) {
        // Safe sound hook
    }
};

var isMouseOver = function(x, y, w, h) {
    return (mouseX >= x - w / 2 && mouseX <= x + w / 2 && mouseY >= y - h / 2 && mouseY <= y + h / 2);
};

var addOneNot = function(arrMM, notArr) {
    var lowNumber = arrMM[0];
    var highNumber = arrMM[1];
    var possibles = [];
    
    for (var i = lowNumber; i <= highNumber; i++) {
        var found = false;
        for (var j = 0; j < notArr.length; j++) {
            if (notArr[j] === i) {
                found = true;
            }
        }
        if (!found) {
            possibles.push(i);
        }
    }
    
    if (possibles.length > 0) {
        var chosen = floor(random(possibles.length));
        return possibles[chosen];
    }
    return lowNumber;
};

var addCardToHand = function(hand) {
    if (hand.length > 0) {
        var t = addOneNot([MM[0], MM[1]], hand);
        hand.push(t);
    } else {
        hand.push(floor(random(MM[0], MM[1] + 1)));
    }
    hand.sort();
};

var makeHands = function() {
    playerHand = [];
    player2Hand = [];
    for (var i = 0; i < 4; i++) {
        addCardToHand(playerHand);
        addCardToHand(player2Hand);
    }
};

var getNewNumber = function() {
    revealArr[0] = floor(random(MM[0], MM[1] + 1));
};

var resetGame = function() {
    player1Health[0] = player1Health[1];
    player2Health[0] = player2Health[1];
    makeHands();
    revealArr[0] = 0;
    revealArr[1] = 0;
    animating = false;
    paused = true;
    guessTimer[0] = 0;
    oppoGuessTimer = 0;
    hitFlashTimer = 0;
};

var dealDamage = function(playerHealthArr) {
    playSoundFunction(0);
    playerHealthArr[0]--;
    hitFlashTimer = 8;
    if (playerHealthArr[0] <= 0) {
        currentScene = "Results";
    }
};

var takeGuess = function(guess, playerNumber) {
    if (guess === revealArr[0]) {
        if (playerNumber === 1) {
            dealDamage(player2Health);
            displayMessageArr[0] = "P1 HIT!";
        } else {
            dealDamage(player1Health);
            displayMessageArr[0] = "P2 HIT!";
        }
    } else {
        if (playerNumber === 1) {
            dealDamage(player1Health);
            displayMessageArr[0] = "P1 MISS!";
        } else {
            dealDamage(player2Health);
            displayMessageArr[0] = "P2 MISS!";
        }
    }
    
    displayMessageArr[1] = displayMessageArr[2];
    animationTimer[0] = animationTimer[1];
    animating = true;
};

var oppoGuessFunction = function() {
    if (paused || animating || revealArr[0] === 0) {
        return;
    }
    
    var accuracy = aiAccuracy[difficultyIndex];
    var stutter = aiStutterRate[difficultyIndex];
    
    var matchIndex = -1;
    for (var i = 0; i < player2Hand.length; i++) {
        if (player2Hand[i] === revealArr[0]) {
            matchIndex = i;
        }
    }
    
    var targetIndex = -1;
    if (matchIndex !== -1 && random(1) < accuracy) {
        targetIndex = matchIndex;
    } else if (random(1) < stutter) {
        targetIndex = floor(random(player2Hand.length));
    }
    
    if (targetIndex !== -1 && guessTimer[0] <= 0) {
        guessTimer[0] = guessTimer[1];
        takeGuess(player2Hand[targetIndex], 2);
        player2Hand.splice(targetIndex, 1);
        addCardToHand(player2Hand);
    }
};

var runGuessTimer = function() {
    if (guessTimer[0] > 0) {
        guessTimer[0]--;
    }
};

var runAnimations = function() {
    if (animationTimer[0] > 0) {
        animationTimer[0]--;
        if (animationTimer[0] <= 0) {
            animationTimer[0] = 0;
            guessTimer[0] = 0;
            revealArr[0] = 0;
            revealArr[1] = 0;
            animating = false;
        }
    }
};

var lC1 = function(v) {
    var count = v[0];
    var x = v[1];
    var y = v[2];
    var rectWidth = v[3];
    var rectHeight = v[4];
    var spacing = v[5];
    var color1 = v[6];
    var color2 = v[7];

    for (var i = 0; i < count; i++) {
        var lerpAmount = 0;
        if (count > 1) {
            lerpAmount = i / (count - 1);
        }
        fill(lerpColor(color1, color2, lerpAmount));
        rect(x, y + i * spacing, rectWidth, rectHeight);
    }
};

var drawCard = function(x, y, val, labelKey) {
    pushMatrix();
    translate(x, y);
    
    noStroke();
    fill(0, 0, 0, 40);
    rect(3, 3, 50, 75, 6);
    
    stroke(0);
    strokeWeight(1);
    fill(255, 255, 255);
    rect(0, 0, 50, 75, 6);
    
    fill(220, 20, 20);
    textSize(22);
    text(val, 0, -10);
    
    fill(235, 235, 235);
    rect(0, 22, 32, 18, 4);
    fill(0, 0, 0);
    textSize(12);
    text(labelKey, 0, 22);
    
    popMatrix();
};

var drawPlayerHand = function(startX, y, hand, labels) {
    for (var i = 0; i < hand.length; i++) {
        drawCard(startX + (i * 62), y, hand[i], labels[i]);
    }
};

var drawPlayerHealth = function(x, y, healthArr, title) {
    pushMatrix();
    translate(x, y);
    
    fill(189, 95, 0);
    rect(0, 0, 110, 85, 8);
    
    fill(255, 255, 255);
    textSize(12);
    text(title, 0, -30);
    
    textSize(24);
    for (var i = 0; i < 6; i++) {
        var hx = -32 + (i % 3) * 32;
        var hy = -5 + floor(i / 3) * 28;
        var pulse = (healthArr[0] > i) ? sin(frameCount * 0.1) * 2 : 0;
        
        fill(0, 0, 0);
        text("♥", hx - 1, hy - 1);
        
        if (healthArr[0] > i) {
            fill(255, 40, 40);
            text("♥", hx, hy + pulse);
        } else {
            fill(100, 100, 100);
            text("♥", hx, hy);
        }
    }
    popMatrix();
};

var drawSound = function(x, y) {
    pushMatrix();
    translate(x, y);
    
    var isHover = isMouseOver(x, y, 50, 50);
    fill(isHover ? 230 : 255);
    rect(0, 0, 50, 50, 6);
    
    textSize(11);
    fill(0);
    text("(M)ute", 0, -18);
    textSize(22);
    text("🔊", 0, 8);
    
    if (!soundArr[0]) {
        textSize(34);
        fill(255, 0, 0);
        text("❌", 0, 6);
    }
    popMatrix();
};

var drawRevealed = function() {
    if (!animating && !paused) {
        if (numberOfPlayers === 1) {
            oppoGuessTimer++;
            if (oppoGuessTimer > aiDelayMax[difficultyIndex]) {
                oppoGuessTimer = 0;
                oppoGuessFunction();
            }
        }
        
        revealArr[1]++;
        if (revealArr[1] >= revealArr[2]) {
            revealArr[1] = 0;
            getNewNumber();
        }
    } else if (paused && !animating) {
        textSize(26);
        fill(0, 0, 0);
        text("PAUSED", width / 2, 198);
        
        fill(0, 238, 255);
        if (frameCount % 40 < 20) {
            fill(12, 196, 45);
        }
        text("PAUSED", width / 2, 200);
        
        textSize(15);
        fill(0, 0, 0);
        text("Press SPACE to Resume", width / 2, 230);
    }
    
    rectMode(CORNER);
    stroke(0);
    fill(220, 220, 220);
    rect(250, 310, 100, 10, 4);
    
    fill(255, 50, 50);
    rect(250, 310, (revealArr[1] / revealArr[2]) * 100, 10, 4);
        
    rst();
    
    pushMatrix();
    translate(width / 2, 250);
    
    noStroke();
    fill(0, 0, 0, 40);
    rect(4, 4, 75, 105, 8);
    
    stroke(0);
    fill(255, 255, 255);
    rect(0, 0, 75, 105, 8);
    
    if (revealArr[0] !== 0) {
        fill(200, 0, 0);
        textSize(36);
        text(revealArr[0], 0, 0);
    } else {
        fill(180, 180, 180);
        rect(0, 0, 50, 80, 4);
    }
    popMatrix();
    rst();
};

var drawDisplayMessage = function() {
    if (displayMessageArr[0].length > 0) {
        fill(0, 0, 0);
        textSize(20);
        text(displayMessageArr[0], 300, 140);
        displayMessageArr[1]--;
        if (displayMessageArr[1] <= 0) {
            displayMessageArr[0] = "";
        }
    }
};

var drawTitleScene = function() {
    background(212, 142, 12);
    
    lC1([90, 300, 0, width, 2, 2, color(36, 208, 255), color(252, 208, 13)]);
    lC1([90, 300, 180, width, 2, 2, color(252, 208, 13), color(212, 142, 12)]);
    
    fill(227, 174, 29);
    rect(300, 120, 420, 120, 12);
    fill(251, 255, 0);
    rect(300, 120, 400, 100, 10);
    fill(135, 103, 16);
    rect(300, 120, 380, 80, 8);
    
    textSize(50);
    fill(0, 0, 0);
    text("QUICKDRAW", 302, 122);
    fill(255, 238, 0);
    text("QUICKDRAW", 300, 120);
    
    rst();
    var isHover = isMouseOver(300, 450, 240, 50);
    fill(isHover ? color(255, 200, 50) : color(140, 105, 18));
    rect(300, 450, 240, 50, 8);
    
    textSize(20);
    fill(255, 255, 255);
    text("Click to Start", 300, 450);
    rst();
};

var drawInfoScene = function() {
    background(212, 162, 26);
    
    fill(255, 255, 255);
    rect(300, 220, 480, 280, 12);
    
    fill(0, 0, 0);
    textSize(24);
    text("HOW TO PLAY", 300, 110);
    
    textSize(15);
    text("1. Match the central card with your hand cards.\n2. Correct match deals 1 damage to opponent.\n3. Incorrect match deals 1 damage to yourself!\n\nPlayer 1 Keys: Q, W, E, R\nPlayer 2 Keys: U, I, O, P\nSPACE: Pause / Resume", 300, 220);
    
    var isHover = isMouseOver(300, 430, 160, 40);
    fill(isHover ? color(255, 80, 80) : color(220, 40, 40));
    rect(300, 430, 160, 40, 6);
    fill(255, 255, 255);
    textSize(18);
    text("Settings >", 300, 430);
    rst();
};

var drawSettingsScene = function() {
    background(153, 153, 153);
    
    fill(255, 255, 255);
    textSize(26);
    text("GAME SETTINGS", 300, 80);
    
    textSize(18);
    text("Mode Selection", 300, 150);
    
    var btn1Hover = isMouseOver(210, 190, 150, 40);
    fill(numberOfPlayers === 1 ? color(50, 200, 50) : (btn1Hover ? 220 : 255));
    rect(210, 190, 150, 40, 6);
    fill(numberOfPlayers === 1 ? 255 : 0);
    textSize(14);
    text("1 Player (CPU)", 210, 190);
    
    var btn2Hover = isMouseOver(390, 190, 150, 40);
    fill(numberOfPlayers === 2 ? color(50, 200, 50) : (btn2Hover ? 220 : 255));
    rect(390, 190, 150, 40, 6);
    fill(numberOfPlayers === 2 ? 255 : 0);
    text("2 Players (Local)", 390, 190);
    
    if (numberOfPlayers === 1) {
        fill(255, 255, 255);
        textSize(18);
        text("CPU Difficulty", 300, 270);
        
        for (var i = 0; i < 3; i++) {
            var bx = 180 + (i * 120);
            var bHover = isMouseOver(bx, 310, 100, 36);
            fill(difficultyIndex === i ? color(0, 150, 255) : (bHover ? 220 : 255));
            rect(bx, 310, 100, 36, 6);
            fill(difficultyIndex === i ? 255 : 0);
            textSize(14);
            text(difficultyNames[i], bx, 310);
        }
    }
    
    var startHover = isMouseOver(300, 440, 180, 50);
    fill(startHover ? color(255, 60, 60) : color(220, 20, 20));
    rect(300, 440, 180, 50, 8);
    fill(255, 255, 255);
    textSize(22);
    text("START GAME", 300, 440);
    rst();
};

var drawGameScene = function() {
    background(245, 245, 245);
    
    fill(0, 0, 0);
    textSize(16);
    text("Player 1", 200, 25);
    text(numberOfPlayers === 1 ? "CPU Opponent" : "Player 2", 200, 575);
    
    drawPlayerHand(108, 80, playerHand, player1Labels);
    drawPlayerHand(108, 510, player2Hand, player2Labels);
    
    drawPlayerHealth(510, 80, player1Health, "P1 Health");
    drawPlayerHealth(510, 510, player2Health, numberOfPlayers === 1 ? "CPU Health" : "P2 Health");
    
    drawDisplayMessage();
    drawSound(50, 290);
    drawRevealed();
    runGuessTimer();
    runAnimations();
    
    if (hitFlashTimer > 0) {
        hitFlashTimer--;
        fill(255, 0, 0, 60);
        rectMode(CORNER);
        rect(0, 0, width, height);
        rst();
    }
};

var drawResultsScene = function() {
    background(35, 35, 35);
    
    textSize(38);
    if (player1Health[0] > 0) {
        fill(50, 255, 100);
        text("PLAYER 1 WINS!", width / 2, 200);
    } else {
        fill(255, 80, 80);
        text(numberOfPlayers === 1 ? "CPU WINS!" : "PLAYER 2 WINS!", width / 2, 200);
    }
    
    var isHover = isMouseOver(width / 2, 340, 200, 50);
    fill(isHover ? color(255, 200, 50) : color(200, 150, 30));
    rect(width / 2, 340, 200, 50, 8);
    fill(0, 0, 0);
    textSize(20);
    text("Play Again", width / 2, 340);
    rst();
};

var drawScenes = function() {
    switch (currentScene) {
        case "Title": drawTitleScene(); break;
        case "Info": drawInfoScene(); break;
        case "Settings": drawSettingsScene(); break;
        case "Game": drawGameScene(); break;
        case "Results": drawResultsScene(); break;
    }
};

draw = function() {
    drawScenes();
};

keyPressed = function() {
    if (keyCode === 32) {
        paused = !paused; 
        revealArr[0] = 0; 
        revealArr[1] = 0;
    }
    
    if (keyCode === 77) {
        soundArr[0] = !soundArr[0];
    }
        
    if (guessTimer[0] <= 0 && !paused && !animating && currentScene === "Game") {
        for (var i = 0; i < player1Keys.length; i++) {
            if (keyCode === player1Keys[i]) {
                guessTimer[0] = guessTimer[1];
                takeGuess(playerHand[i], 1);
                playerHand.splice(i, 1);
                addCardToHand(playerHand);
            }
        }
        
        if (numberOfPlayers === 2) {
            for (var j = 0; j < player2Keys.length; j++) {
                if (keyCode === player2Keys[j]) {
                    guessTimer[0] = guessTimer[1];
                    takeGuess(player2Hand[j], 2);
                    player2Hand.splice(j, 1);
                    addCardToHand(player2Hand);
                }
            }
        }
    }
};

makeHands();

mouseClicked = function() {
    if (currentScene === "Title") {
        if (isMouseOver(300, 450, 240, 50)) {
            currentScene = "Info";
        }
    } else if (currentScene === "Info") {
        if (isMouseOver(300, 430, 160, 40)) {
            currentScene = "Settings";
        }
    } else if (currentScene === "Settings") {
        if (isMouseOver(210, 190, 150, 40)) {
            numberOfPlayers = 1;
        } else if (isMouseOver(390, 190, 150, 40)) {
            numberOfPlayers = 2;
        }
        
        if (numberOfPlayers === 1) {
            for (var i = 0; i < 3; i++) {
                if (isMouseOver(180 + (i * 120), 310, 100, 36)) {
                    difficultyIndex = i;
                }
            }
        }
        
        if (isMouseOver(300, 440, 180, 50)) {
            resetGame();
            currentScene = "Game";
        }
    } else if (currentScene === "Game") {
        if (isMouseOver(50, 290, 50, 50)) {
            soundArr[0] = !soundArr[0];
        }
    } else if (currentScene === "Results") {
        if (isMouseOver(width / 2, 340, 200, 50)) {
            resetGame();
            currentScene = "Title";
        }
    }
};