/**
    HOW TO PLAY:
    - Click the screen before you type for the first time.
    - Press the keys in the order of the alphabet.
    - At the end of the game, press any key to retry.
    
    NOTE:
    - Drag the println() box up to see more statistics.
*/

/** Code: */
var alphabet = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"],
    letter = 0,
    fail = false,
    win = false,
    time = {
            start: 0,
            finish: 0,
            final: 0
        },
    scores = {
        fastest: null,
        slowest: null,
        allTimes: [],
        wins: 0,
        loses: 0
    },
    average = 0,
    calculated = false;
keyPressed = function () {
    if (fail || win) {
        fail = false;
        win = false;
        time.start = 0;
        time.finish = 0;
        letter = 0;
        return;
    }
    calculated = false;
    if (time.start === 0) {
        time.start = millis();
    }
    if (key.toString() === "z" && alphabet[letter] === "z") {
        time.finish = millis();
        time.final = (time.finish - time.start) / 1000;
        if (time.final < scores.fastest || scores.fastest === null) {
            scores.fastest = time.final;
        }
        if (time.final > scores.slowest || scores.slowest === null) {
            scores.slowest = time.final;
        }
        scores.allTimes.push(time.final);
        scores.wins++;
        win = true;
    } else if (key.toString() === alphabet[letter]) {
        letter++;
    } else {
        time.finish = millis();
        scores.loses++;
        fail = true;
    }
};
draw = function() {
    background(0);
    if (fail) {
        fill(255, 0, 0);
        textAlign(CENTER, CENTER);
        textSize(50);
        text(alphabet[letter], 200, 120);
        text("Game Over!", 200, 50);
        textSize(30);
        text("Your Time:\n" + ((time.finish - time.start) / 1000) + " sec", 200, 200);
        textSize(16);
        text("Press any key to retry.", 200, 265);
        text("Expand this box to see statistics.", 200, 320);
        _clearLogs();
        println("Fastest Time: " + scores.fastest +
                "\nSlowest Time: " + scores.slowest +
                "\nAverage Time: " + (average / scores.allTimes.length).toFixed(3) +
                "\nWins: " + scores.wins + 
                "\nLoses: " + scores.loses + 
                "\nWin/Loss Ratio: " + (scores.wins / scores.loses));
    } else if (win) {
        fill(0, 255, 0);
        textAlign(CENTER, CENTER);
        textSize(50);
        text("You Win!", 200, 50);
        textSize(30);
        text("Your Time:\n" + ((time.finish - time.start) / 1000) + " sec", 200, 150);
        textSize(16);
        text("Press any key to retry.", 200, 265);
        text("Expand this box to see statistics.", 200, 320);
        if (!calculated) {
            for (var i = 0; i < scores.allTimes.length; i++) {
                average += scores.allTimes[i];
            }
            calculated = true;
        }
        _clearLogs();
        println("Fastest Time: " + scores.fastest +
                "\nSlowest Time: " + scores.slowest +
                "\nAverage Time: " + (average / scores.allTimes.length).toFixed(3) +
                "\nWins: " + scores.wins + 
                "\nLoses: " + scores.loses + 
                "\nWin/Loss Ratio: " + (scores.wins / scores.loses));
    } else {
        fill(0, 255, 0);
        textAlign(CENTER, CENTER);
        textSize(50);
        text(alphabet[letter], 200, 200);
    }
};






















// Hello!