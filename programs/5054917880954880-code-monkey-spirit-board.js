

var yourQuestion = "Type your question here";

























rectMode(CENTER);
textAlign(CENTER,CENTER);


var member = {};

var gotoTest = true;
var topRow = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
var midRow = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];
var bottomRow = ["Z", "X", "C", "V", "B", "N", "M"];
var pQuestion = "";
var startX = 50;
var startY = 140;
var spacing = 50;
for (var i in topRow) {
    member[topRow[i]] = [startX + i * spacing, startY];
}

for (var i in midRow) {
    member[midRow[i]] = [10 + startX + i * spacing, startY + spacing];
}

for (var i in bottomRow) {
    member[bottomRow[i]] = [40 + startX + i * spacing, startY + spacing * 2];
}

var goto = function(point0, point1) {
    if (point0[0] > point1[0]) {
        point0[0]--;
        gotoTest = false;
    } else if (point0[0] < point1[0]) {
        point0[0]++;
        gotoTest = false;
    }
    
    if (point0[1] > point1[1]) {
        point0[1]--;
        gotoTest = false;
    } else if (point0[1] < point1[1]) {
        point0[1]++;
        gotoTest = false;
    }
};

var device = function() {
    this.secretMessages = [];
    
    
    
    this.addMessage = function(message, rarity) {
        var commonRarity = 40;
        var uncommonRarity = 30;
        var rareRarity = 10;
        var legendaryRarity = 1;
        
        
        if (rarity === "C") {
            for (var i = 0; i < commonRarity; i++) {
                this.secretMessages.push(message);
            }
        } else if (rarity === "U") {
            for (var i = 0; i < uncommonRarity; i++) {
                this.secretMessages.push(message);
            }
        } else if (rarity === "R") {
            for (var i = 0; i < rareRarity; i++) {
                this.secretMessages.push(message);
            }
        } else if (rarity === "L") {
            for (var i = 0; i < legendaryRarity; i++) {
                this.secretMessages.push(message);
            }
        }
    };
    
    {
    this.addMessage("No", "C");
    this.addMessage("Yes", "C");
    this.addMessage("Maybe", "C");
    this.addMessage("Ask again later", "C");
    this.addMessage("Unclear", "U");
    this.addMessage("Definitely", "C");
    this.addMessage("Probably", "C");
    this.addMessage("Probably not", "C");
    this.addMessage("Doubtful", "U");
    this.addMessage("Certainly", "U");
    this.addMessage("Focus than try again", "R");
    this.addMessage("I do not know", "U");
    this.addMessage("Possibly", "U");
    this.addMessage("That seems likely", "C");
    this.addMessage("That seems unlikely", "C");
    this.addMessage("No chance", "U");
    this.addMessage("Of course", "U");
    this.addMessage("Without a doubt", "U");
    this.addMessage("Do not count on it", "R");
    this.addMessage("You already know", "R");
    this.addMessage("It is certain", "C");
    this.addMessage("Outlook good", "C");
    this.addMessage("Outlook not so good", "C");
    this.addMessage("Outlook is software for emails", "R");
    this.addMessage("Signs point to yes", "U");
    this.addMessage("Cannot predict now", "R");
    this.addMessage("Better not tell you now", "R");
    this.addMessage("The future is buffering", "L");
    this.addMessage("Yes but in a different timeline", "L");
    this.addMessage("You are asking the wrong question about that", "L");
    this.addMessage("For entertainment purposes only", "L");
    } // add messages
    
    this.messageToMake = "";
    this.p0 = [300, 400];
    this.p1 = [];
    this.steps = [
        "Wait for question", "Decide message", "Move to letters", "Move to rest"];
    this.step = 0;
    this.currentLetter = 0;
    this.messageDrawn = "";
    this.atRest = [300, 400];
    
    this.draw = function() {
        pushMatrix();
        translate(this.p0[0], this.p0[1]);
        noFill();
        for (var i = 0; i < 30; i++) {
            stroke(255 - i * 5, 0 + i * 15, 0);
            arc(0, 0, 40 + i * 2, 40 + i * 2, 0, 360);
            
        }
        
        
        for (var i = 0; i < 3; i++) {
            
            stroke(
                (frameCount * 3) % 255, 
            (180 + frameCount * 2) % 255, 
            0);
            
            triangle(
                0, -45, 
            21 + i * 6, 21 + i * 3, 
            -21 - i * 6, 21 + i * 3);
        }
        popMatrix();
        
        colorMode(HSB);
        fill((frameCount * 0.2) % 255, 255, 255);
        text(this.messageDrawn, 300, 30);
        colorMode(RGB);
        
        fill(255, 255, 255);
        text(yourQuestion, 300, 520);
        
        text("Don't forget a question mark at the end.", 300, 570);
        
    };
    this.update = function() {
    
    if (yourQuestion !== pQuestion) {
        pQuestion = yourQuestion;
        this.step = 0;
        this.messageDrawn = "";
        this.messageToMake = "";
        this.currentLetter = 0;
    }
    
    if (this.step === 0) {
        if (yourQuestion.length > 0 && yourQuestion[yourQuestion.length - 1] === "?") {
            this.step = 1;
        }
    }
    
    else if (this.step === 1) {
        this.messageToMake = this.secretMessages[floor(random(this.secretMessages.length))];
        this.step = 2;
    }
    
    else if (this.step === 2) {
        if (this.messageToMake[this.currentLetter] === " ") {
            this.currentLetter++;
            this.messageDrawn += " ";
            return;
        }
        
        var letterToMatch = this.messageToMake[this.currentLetter].toUpperCase();
        this.p1[0] = member[letterToMatch][0];
        this.p1[1] = member[letterToMatch][1];
        
        gotoTest = true;
        goto(this.p0, this.p1);
        
        if (gotoTest) {
            this.messageDrawn += this.messageToMake[this.currentLetter];
            this.currentLetter++;
            if (this.currentLetter === this.messageToMake.length) {
                this.step = 3;
            }
        }
    }
    
    else if (this.step === 3) {
        this.p1[0] = this.atRest[0];
        this.p1[1] = this.atRest[1];
        goto(this.p0, this.p1);
    }
};

    this.run = function() {
        this.draw();
        this.update();
    };
};
var magic = new device();





var pnts = [];

for (var i = 0; i < 200; i++) {
    pnts.push([floor(random(0, 600)), 0 + i % 200]);
    pnts.push([floor(random(0, 600)), 400 + i % 200]);
    pnts.push([floor(random(0, 600)), 200 + i % 200]);
}
var drawPnts = function() {
    noStroke();
    
    for (var i in pnts) {
        fill(45, 120 + i % 100, 64, 200);
        text(i%2, pnts[i][0], pnts[i][1]);
        pnts[i][1]+= 0.5 + (i%4) * 0.2;
        if (pnts[i][1] > height) {
            pnts[i][1] = 0;
        }
    }
};



draw = function() {
    background(41, 41, 41);
    drawPnts();
    textSize(20);
    stroke(0);
    for (var Key in member) {
        var t = member[Key];
        fill(209, 209, 209);
        rect(t[0], t[1], 40, 40);
        fill(0, 0, 0);
        text(Key, t[0], t[1]);
    }
    
    magic.run();
};













































































































