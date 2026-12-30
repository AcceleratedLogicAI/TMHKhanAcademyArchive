var inputCode = "// Main game loop\nvar gravity = 0.5;\nif (score > 10) {\n    // 1. Set the textSize\n    textSize(20);\n}";
// The rules (i used AI for that annoying regex)
var rules = [
    {
        name: "AI Comment Style",
        regex: /\/\/\s*---+\s*\w+\s*---+/g
    },
    {
        name: "Dumb Comments",
        regex: /var\s+\w+\s*=\s*\d+;\s*\/\/\s*the\s+\w+\s+variable/gi
    },
    {
        name: "Generative Fix Comments",
        regex: /\/\/\s*I\s+fixed\s+this\s+for\s+you/gi
    },
    {
        name: "Step-by-step Comments",
        regex: /\/\/\s*\d+\.\s+\w+/gi
    },
    {
        name: "Main Game Loop Header",
        regex: /\/\/\s*Main\s+game\s+loop/gi
    },
    {
        name: "Game Logic Header",
        regex: /\/\/\s*Game\s+logic/gi
    },
    {
        name: "Explicit HTML/Setup wrappers",
        regex: /(void\s+setup\(\)|void\s+draw\(\))/gi
    },
    {
        name: "Overly Descriptive Variables",
        regex: /var\s+gravity\s*=/gi
    }
];

var detectedFlags = [];
var totalScore = 0;

var analyzeCode = function(code) {
    detectedFlags = [];
    var lines = code.split("\n");
    var totalLines = lines.length;
    if (totalLines === 0) {
        totalLines = 1;
    }
    var aiLinesCount = 0;
    var flagMap = {};
    // Goes through every line looking to see if it is Ai generated
    for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        var isAiLine = false;
        for (var j = 0; j < rules.length; j++) {
            var rule = rules[j];
            rule.regex.lastIndex = 0;
            if (rule.regex.test(line)) {
                isAiLine = true;
                if (!flagMap[rule.name]) {
                    flagMap[rule.name] = true;
                    detectedFlags.push(rule.name);
                }
            }
        }
        if (isAiLine) {
            aiLinesCount++;
        }
    }
    
    totalScore = Math.round((aiLinesCount / totalLines) * 100);
    totalScore = constrain(totalScore, 0, 100);
};

analyzeCode(inputCode);

draw = function() {
    background(20, 24, 33);
    
    fill(255, 255, 255);
    textSize(24);
    textAlign(CENTER, TOP);
    text("AI Code Detector 2.0", 200, 20);
    
    noFill();
    stroke(50, 55, 70);
    strokeWeight(15);
    ellipse(200, 130, 120, 120);
    
    // nice ittle circle lol
    strokeWeight(15);
    strokeCap(ROUND);
    if (totalScore < 30) {
        stroke(46, 204, 113);
    } else if (totalScore < 60) {
        stroke(241, 196, 15);
    } else {
        stroke(231, 76, 60);
    }
    
    var angle = map(totalScore, 0, 100, 0, 360);
    arc(200, 130, 120, 120, -90, angle - 90);
    
    fill(255, 255, 255);
    textSize(28);
    textAlign(CENTER, CENTER);
    text(totalScore + "%", 200, 130);
    
    textSize(16);
    var verdict = "Clean Code (Human)";
    if (totalScore >= 30 && totalScore < 60) {
        verdict = "Suspicious Code";
    } else if (totalScore >= 60) {
        verdict = "AI Generated Code Detected!";
    }
    text(verdict, 200, 210);
    
    stroke(50, 55, 70);
    strokeWeight(1);
    line(30, 235, 370, 235);
    
    fill(180, 190, 200);
    textSize(14);
    textAlign(LEFT, TOP);
    text("Detected Red Flags:", 40, 245);
    
    if (detectedFlags.length === 0) {
        fill(100, 120, 140);
        text("- None! Code looks completely handwritten.", 50, 275);
    } else {
        for (var j = 0; j < detectedFlags.length; j++) {
            fill(230, 100, 100);
            text("• " + detectedFlags[j], 50, 275 + (j * 20));
        }
    }
};