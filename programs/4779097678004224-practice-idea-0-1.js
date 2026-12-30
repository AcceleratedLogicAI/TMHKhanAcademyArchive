
// Mathazar the Marvelous Math Magician



// To Do :

/**
 * Graphics
 * 
 * a: come up with ideas to add to title scene???
 * b: make scene0 picture
 * c: make scene1 picture
 * d: make scene2 picture
 * 
**/

/**
 * Interactions
 * 
 * a: make interaction 0 - Fractions
 * b: create interaction 1 and idea - ???
 * c: create interaction 2 and idea for later - ???
 * 
**/

/**
 * Story
 * a: revise pages 0 - 3
**/

/**
 * Character List
 * Mathazar - main and player character
 * Edwin - Kind lumberjack, lives in forest
 * ?????? - animated book companion [tempName0]
 * 
**/



rectMode(CENTER);
textAlign(CENTER, CENTER);
var mia = function(arr) {
    var x = arr[0];
    var y = arr[1];
    var wid = arr[2];
    var hgt = arr[3];
    return mouseX > x - wid/2 && mouseX < x + wid/2 && mouseY > arr[1] - hgt/2 && mouseY < arr[1] + hgt/2;
    
};
// --- Global Border Settings ---
var borderW = 550;
var borderH = 550;
var alphaFill = 255;
// --- Scenes Array ---
var scenes = ["Title", "Story", "Interaction", "Ending"];
var getHelp = function() {};
var currentScene = scenes[0]; // Start at Title
var currentPage = 0;  // Start at first page
var currentInteraction = 0; 
var currentEnding = 0;

// --- Helper Function: Draw Text with Border ---
var drawTextBox = function(msg) {
    fill(255, 230, 200, alphaFill); // parchment color
    stroke(80, 40, 0, alphaFill);
    strokeWeight(4);
    rect(width/2, height/2, borderW, borderH, 20);
    fill(0, 0, 0, alphaFill);
    noStroke();
    textSize(18);
    text(msg, 
    width/2 - (borderW-20)/2, 
    height/2 - (borderH-20)/2, 
    borderW-20, 
    borderH-20);
};



var drawPage0 = function() {
    this.clickAreasRevealed = true;
    this.animations = [[false, 100, 100], [false, 0, 0]];
    this.clickAreaArrs = [[472, 400, 60, 60], [0, 0, 0, 0]];
    
    
    this.anim0Non = function() {
        // non bubbling cauldron
        fill(255, 255, 255);
        rect(0, 0, 80, 40);
        fill(255, 0, 0);
        text("Cauldron", 0, 0);
    };
    this.anim0Tru = function() {
        // bubbling cauldron
        fill(0, 255, 4);
        rect(0, 0, 80, 40);
        fill(255, 0, 0);
        text("Bubbling\nCauldron", 0, 0);
    };
    
    this.drawAnim = function(value) {
        pushMatrix();
        var t = this.clickAreaArrs[value];
        translate(t[0], t[1]);
        
        if (value === 0) {
            if (this.animations[value][0] === true) {
                this.anim0Tru();
            } else if (this.animations[value][0] === false) {
                this.anim0Non();
            }
        }
        popMatrix();
    };
    
    this.drawAnimationArea = function() {
        if (alphaFill === 0) {
            
            
            this.drawAnim(0);
            
            if (this.clickAreasRevealed) {
                for (var i = 0; i < this.animations.length; i++) {
                    var t = this.clickAreaArrs[i];
                    pushMatrix();
                    translate(t[0], t[1]);
                    fill(204, 252, 255, 80);
                    rect(0, 0, t[2], t[3]);
                    popMatrix();
                }
            }
        }
    };
    this.runAnimates = function() {
        for (var i = 0; i < this.animations.length; i++) {
            if (this.animations[i][0] === true) {
                // countdown
                this.animations[i][1]--;
                if (this.animations[i][1] <= 0) {
                    // times up
                    this.animations[i][0] = false;
                    
                    this.animations[i][1] = this.animations[i][2];
                    // reset [1] to [2]
                }
            }
        }
        
        this.drawAnimationArea();
        
    };
    this.animateStart = function(animateLocation) {
        var t = this.animations[animateLocation];
        if (t[0] === false) {
            t[0] = true;
            t[1] = t[2];
        }
    };
    
    
    this.checkClickArea = function(Arr) {
        return mia(Arr);
    };
    
    this.clickCheck = function() {
        
        for (var i = 0; i < this.clickAreaArrs.length; i++) {
            
            var t = this.clickAreaArrs[i];
            if (this.checkClickArea(t)) {
                
                this.animateStart(i);
                
                return;
            }
        }
    };
    
    
    this.studyBg = function() {
    noStroke();
    
    // --- ROOM STRUCTURE ---
    // back wall
    fill(170, 160, 150);
    rect(300, 250, 400, 300);
    
    // floor
    fill(120, 90, 70);
    quad(100, 400, 500, 400, 600, 600, 0, 600);
    
    // ceiling beam (across top)
    fill(100, 70, 40);
    rect(300, 50, 600, 100);
    
    // left beam
    fill(77, 34, 12);
    quad(0, 0, 100, 100, 100, 400, 0, 600);
    
    // right beam
    quad(600, 0, 500, 100, 500, 400, 600, 600);
    
    
    // --- CHALKBOARD ---
    fill(40, 90, 40); // green board
    rect(365, 220, 250, 150);
    
    // wooden border
    noFill();
    stroke(120, 80, 40);
    strokeWeight(12);
    rect(371, 220, 250, 150);
    noStroke();
    
    
    
    // --- WINDOW (arched at top center) ---
    fill(240, 220, 100); // glowing yellow
    
    
    fill(240, 220, 100);
    rect(173, 135, 120, 60);  // bottom rectangle part
    
    // window frame
    noFill();
    stroke(100, 70, 40);
    strokeWeight(8);
    
    
    rect(175, 135, 120, 60);
    noStroke();
    
    
    
    
    // --- BOOKSHELF ---
fill(100, 70, 40);
rect(171, 280, 100, 250);  // bookshelf body

// shelves
fill(120, 90, 60);
for (var y = 0; y <= 4; y++) {
    rect(171, 175 + y * 55, 100, 10);
}

// books (lots of them, colors cycle)
var colors = [
    [200,50,50],   // red
    [50,100,200],  // blue
    [220,180,60],  // yellow
    [100,200,120], // green
    [160,80,180],  // purple
    [240,120,40],  // orange
];

var totalBooks = 20; // adjust for how full the shelf is

for (var i = 0; i < totalBooks; i++) {
    var col = colors[i % colors.length];
    fill(col[0], col[1], col[2]);
    
    var shelfIndex = floor(i / 5);      // 5 books per shelf
    var x = 129 + (i % 5) * 20;         // horizontal position
    var y = 206 + shelfIndex * 55;      // vertical by shelf
    
    rect(x, y, 15, 40);
}

    
    
    
};



    
    this.draw = function() {
        
        background(0, 0, 0);
        
        this.studyBg();
        
        
        
        this.runAnimates();
    };
    
};
var dp0 = new drawPage0();

var drawPage1 = function() {
    
    this.draw = function() {
        background(255, 0, 0);
        fill(0, 0, 0);
        text("Picture of Mathazar working on their cauldron", 300, 300);
    };
    
};
var dp1 = new drawPage1();

var drawPage2 = function() {
    
    this.draw = function() {
        background(255, 0, 0);
        fill(0, 0, 0);
        text("Math diagrams of fractions and list of rules about fractions", 300, 300);
    };
    
};
var dp2 = new drawPage2();





// page displayed is + 1


// --- Page Functions (for Story scene) ---
var page0 = function() {
    var t = "In the cozy glow of candlelight, Mathazar the Marvelous sat hunched over a bubbling cauldron. Though still young by wizardly standards, his eyes gleamed with wisdom far beyond his years. Tonight, he brewed a potion of healing for a friend in need. Beside him, a curious enchanted book floated patiently, tipping slightly in the air as though nodding approvingly to his work.\n\n Mathazar’s study was filled with shelves of dusty tomes, piles of scrolls filled  with strange numbers and symbols. The flying book circled the cauldron and stopped on a page that showed a diagram of fractions, as if to remind Mathazar of some forgotten formula. With a warm chuckle, the magician stirred the potion and said, 'Yes, yes, I know... Fractions are the same as a division problem, and they can be equal to many different decimal patterns.'";
    drawTextBox(t);
};

var page1 = function() {
    var t = 'The cauldron gave off a gentle puff of steam, curling like numbers written in the air. Mathazar’s enchanted book fluttered its pages until it landed on a chart of glowing triangles.\n\nMathazar adjusted his spectacles and muttered, "Fractions again? I suppose even potions need their ingredients balanced." He tapped the cauldron lightly, and the bubbling brew shifted colors in response.\n\n"Luckily we will not have to do this alone." Mathazar set down his spoon and looks at you with a smile. "Ah, I see we have company! You must be clever to find your way into my study."\n\nHe gives a kind nod and adds, "Perhaps you would care to join me on a little journey? My book and I could use a sharp mind like yours."';
    drawTextBox(t);
};

var page2 = function() {
    
    var t = '"In this first activity I need you to help me solve a few fraction problems. Often you will need to simplify or expand the fraction to get the correct ratio. Remember it is fine to change up the numbers on a fraction through multiplication and division, as long as you do to the top, what you do to the bottom."\n\n"Once we have this potion brewed I can take it to my friend Edwin. He is a lumberjack who lives out in the woods as well. He is quite kind towards many animals, and most speak kindly of him. [tempName0] will be there in the top right corner with a  multiplication table to help you if you need it. Though I believe the potion may be a bit better if you refrain from using it. Still that is your choice and either would definitely help to get the potion complete."';
    drawTextBox(t);
};

var interaction0 = function() {
    this.questionsMade = false;
    this.correctAnswer = null;
    this.possibles = [];
    this.score = 0;
    this.neededHelp = [false, false];
    this.currentQuestion = "";
    this.currentAnswer = 0;
    this.rightWrong = [0, 0];
    this.totalAsked = [0, 10];
    this.timer = [91, 91, 0, 0];
    this.aniPoints = [];
    this.runTimer = function() {
        var t = this.timer;
        t[2] = second();
        if (t[3] !== t[2]) {
            this.timer[0]--;
            t[3] = t[2];
        }
    };
    this.addPoints = function(amount) {
        if (amount > 0) {
            this.aniPoints.push([amount, -10, false]);
        } else if (amount < 0) {
            this.aniPoints.push([amount, 10, false]);
        }
        this.score += amount;
    };
    
    this.displayPoints = function() {
        for (var i = this.aniPoints.length-1; i >= 0; i--) {
            var t = this.aniPoints[i];
            var m = "";
            fill(68, 229, 250);
            if (t[0] > 0) {
                fill(0, 255, 51);
                m += "+";
                if (t[1] > -50) {
                    t[1]--;
                } else {t[2] = true;}
            } else {
                m += "-";
                if (t[1] < 50) {
                    t[1]++;
                } else {t[2] = true;}
            }
            m += t[0];
            text(m, 42, t[1]);
            if (t[2]) {
                this.aniPoints.splice(i, 1);
            }
        }
    };
    this.showHelp = function() {};
    
    this.makePossibles = function() {
    this.possibles = []; // reset so no duplicates

    for (var i = 1; i < 9; i++) {
        for (var j = 1; j < 9; j++) {
            if (j > i) {
                for (var mult = 2; mult <= 3; mult++) {
                    var newNum = i * mult;
                    var newDen = j * mult;

                    var question = "X / " + j + " = " + newNum + " / " + newDen;
                    var answer = i;
                        this.possibles.push([question, answer]);
                    }
                }
            }
        }

        this.currentQuestion = "";
    };

    this.makeQuestions = function() {
        if (this.possibles.length === 0) {
            this.makePossibles();
        }
        
        var c = floor(random(this.possibles.length));
        
        this.currentQuestion = this.possibles[c][0];
        this.currentAnswer = this.possibles[c][1];
        
        this.possibles.splice(c, 1);
        
        
        
        
        this.questionsMade = true;
    };
    
    this.draw = function() {
    if (!this.questionsMade) {
        this.makeQuestions();
    }
    pushMatrix();
    translate(300, 140);
    fill(17, 133, 40);
    rect(0, 0, 500, 200);
    fill(217, 217, 217);
    text("Seconds : " + this.timer[0] , 150, -80);
    
    text(this.totalAsked[0] + " / " + this.totalAsked[1], 0, -80);
    textAlign(LEFT, CENTER);
    
    text(this.currentQuestion, -240, 0);
    pushMatrix();
    translate(-240, -80);
    fill(255, 255, 0);
    text("Score " + this.score, 0, 0);
    this.displayPoints();
    popMatrix();
    
    textAlign(CENTER, CENTER);
    popMatrix();
    if (this.neededHelp[1]) {
        pushMatrix();
        translate(475, 125);
        fill(0, 0, 0);
        rect(0, 0, 250, 250);

        var colors = [
            color(255, 0, 0),     // a (1)
            color(240, 81, 19),   // b (2)
            color(240, 168, 14),  // c (3)
            color(247, 243, 15),  // d (4)
            color(5, 240, 40),    // e (5)
            color(22, 236, 240),  // f (6)
            color(178, 93, 252),  // g (7)
            color(255, 15, 255)   // h (8)
        ];

        var size = 8; // change to 5, 8, 12, etc.
        textAlign(CENTER, CENTER);

        for (var i = 1; i <= size; i++) {
            for (var j = 1; j <= size; j++) {
                // choose color by the larger index (so pattern is triangular)
                var idx = Math.max(i, j) - 1;
                if (idx >= colors.length) {
                    // if you don't have enough colors, cap to last color
                    idx = colors.length - 1;
                    // or to cycle instead: idx = idx % colors.length;
                }
                fill(colors[idx]);
                text(i * j, -140 + i * 30, -140 + j * 30);
            }
        }

        popMatrix();
    } else {
        pushMatrix();
        translate(568, 31);
        fill(0, 0, 0);
        rect(0, 0, 60, 60);
        fill(255, 0, 0);
        text("Table", 0, 19);
        if (!this.neededHelp[0]) {
            fill(frameCount % 255, -120 + frameCount % 255, -180 + frameCount % 255);
            text("Bonus", 0, 45);
        }
        
        fill(255, 0, 0);
        rotate(125);
        text("►", 0, 0);
        popMatrix();
    }
};

    this.clickCheck = function(givenValue) {
        
        this.totalAsked[0]++;
        var pointValue = 1 + floor(this.timer[0]/30);
        
        if (givenValue === this.currentAnswer) {
            this.addPoints(pointValue * 100);
            
        } else {
            this.addPoints(-pointValue * 200);
        }
        if (this.totalAsked[0] >= this.totalAsked[1]) {
            println("Quiz over");
        } else {
            this.makeQuestions();
        }
    };
    this.run = function() {
        this.draw();
        this.runTimer();
    };
};
var i0 = new interaction0();

var interactionPages = [3, 5, 7]; // example: page 3



var checkAnswer = function(givenValue) {
    if (currentScene === "Interaction") {
        switch(currentInteraction) {
            case 3 : i0.clickCheck(givenValue); break;
        }
    }
};

var storyClickChecker = function() {
    // Example multiple choice button layout (4 per row, 5 rows = 20 answers)
    this.answerButtonsArr = [];
    var startX = 100;
    var startY = 300;
    var w = 100;
    var h = 40;
    var gapX = 135;
    var gapY = 60;
    var value = 1;
    
    for (var row = 0; row < 5; row++) {
        for (var col = 0; col < 4; col++) {
            this.answerButtonsArr.push([startX + col*gapX, startY + row*gapY, w, h, value]);
            value++;
        }
    }

    // --- Mouse-in check ---
    this.mouseInButton = function(arr) {
        var x = arr[0];
        var y = arr[1];
        var w = arr[2];
        var h = arr[3];
        return mouseX > x - w/2 && mouseX < x + w/2 &&
               mouseY > y - h/2 && mouseY < y + h/2;
    };
    
    // --- Draw button ---
    this.drawButton = function(arr) {
        pushMatrix();
        translate(arr[0], arr[1]);
        fill(200, 200, 200);
        rect(0, 0, arr[2], arr[3], 10);
        fill(0);
        textSize(16);
        textAlign(CENTER, CENTER);
        text(arr[4], 0, 0);
        popMatrix();
    };
    
    // --- Draw buttons by scene ---
    this.drawButtons = function() {
        switch(currentScene) {
            case "Interaction":
                for (var i = 0; i < this.answerButtonsArr.length; i++) {
                    this.drawButton(this.answerButtonsArr[i]);
                }
                break;
            default:
                // no buttons for Title or Ending for now
                break;
        }
    };
    
    
    this.clickCheck = function() {
    
    switch(currentScene) {
        case "Title":
            currentScene = "Story";
            
        break;
        
        case "Story":
            if (alphaFill === 255) {
                currentPage++; // advance to next page
            
                if (interactionPages.indexOf(currentPage) !== -1) {
                    
                    currentScene = "Interaction";
                    // Optionally store which interaction we are on
                    currentInteraction = currentPage; 
                }
            } else {
                if (currentPage === 0) {
                    dp0.clickCheck(50);
                }
            }
        break;

        case "Interaction":
            if (mouseX > width - 60 && mouseY < 60) {
                getHelp();
            }
            for (var i = 0; i < this.answerButtonsArr.length; i++) {
                if (this.mouseInButton(this.answerButtonsArr[i])) {
                    var selectedValue = this.answerButtonsArr[i][4];
                    checkAnswer(selectedValue);
                    break; // only one click per mouse press
                }
            }
            break;
    }
};

    
    this.run = function() {
        this.drawButtons();
    };
};

var scc = new storyClickChecker();





var allTexts = ["Acc.mult(0)", "random(1)", "V.add(Acc)", "V.limit(MaxSpeed)", "P.add(V)", "P = [X, Y]", "A² + B² = C²", "X = -B ± √(B² - 4AC) / 2A", "A = π r²", "(A+B)² = A² + 2AB + B²", "Circ = 2π r", "A = 0.5 * B * H", "Sin = opp / hyp", "Cos = adj / hyp", "Tan = opp / adj", "e ^ (i π) + 1 = 0", "A = L x W", 
"P = 2L + 2W"];
var copyAllTexts = [];

var aniTitle = function() {
    
    this.problems = [];
    this.problem = function() {
        this.texts = ["1 + 1 = 2"];
        this.selected = 0;
        this.selectedText = "";
        
        
        this.getText = function() {
            if (copyAllTexts.length === 0) {
                for (var i = 0; i < allTexts.length; i++) {
                    copyAllTexts.push(allTexts[i]);
                }
            }
            
            this.selected = floor(random(copyAllTexts.length));
            this.selectedText = copyAllTexts[this.selected];
            copyAllTexts.splice(this.selected, 1);
        }; this.getText();
        
        this.p = [floor(random(100, 500)), floor(random(100, 500))];
        this.r = floor(random(360));
        
        this.cs = [[0, 0], [0, 0], [0, 0]];
        this.c1 = color(this.cs[0][0], this.cs[1][0], this.cs[2][0]);
        
        this.cs2 = [[0, 0], [0, 0], [0, 0]];
        this.c2 = color(this.cs[0][0], this.cs[1][0], this.cs[2][0]);
        
        
        
        this.dir = floor(random(8));
        this.dir2 = floor(random(2));
        
        
        
        this.reset = function() {
            this.dir = floor(random(8));
            this.dir2 = floor(random(2));
            if (this.dir === 0) {
                // go left
                this.p[0] = width;
                this.p[1] = floor(random(100, 400));
            } else if (this.dir === 1) {
                // go up
                this.p[1] = height;
                this.p[0] = floor(random(100, 400));
            } else if (this.dir === 2) {
                // go right
                this.p[0] = 0;
                this.p[1] = floor(random(100, 400));
            } else if (this.dir === 3) {
                // go down
                this.p[1] = 0;
                this.p[0] = floor(random(100, 400));
            }
            this.getText();
        };
        
        this.draw = function() {
            pushMatrix();
            translate(this.p[0], this.p[1]);
            rotate(this.r);
            fill(this.c1);
            text(this.selectedText, 0, 0);
            fill(this.c2);
            text(this.selectedText, cos(2 * frameCount) * 4, sin(frameCount) * 4);
            popMatrix();
        };
        this.update = function() {
            this.c1 = color(this.cs[0][0], this.cs[1][0], this.cs[2][0]);
            var test = true;
            for (var i = 0; i < this.cs.length; i++) {
                if (this.cs[i][0] !== this.cs[i][1]) {
                    test = false;
                    // move towards [1]
                    
                    if (this.cs[i][0] > this.cs[i][1]) {
                        this.cs[i][0]--;
                    } else if (this.cs[i][0] < this.cs[i][1]) {
                        this.cs[i][0]++;
                    }
                    
                }
            }
            if (test === true) {
                for (var i = 0; i < this.cs.length; i++) {
                    this.cs[i][1] = floor(random(150));
                }
            }
            
            this.c2 = color(this.cs2[0][0], this.cs2[1][0], this.cs2[2][0]);
            var test = true;
            for (var i = 0; i < this.cs2.length; i++) {
                if (this.cs2[i][0] !== this.cs2[i][1]) {
                    test = false;
                    // move towards [1]
                    
                    if (this.cs2[i][0] > this.cs2[i][1]) {
                        this.cs2[i][0]--;
                    } else if (this.cs2[i][0] < this.cs2[i][1]) {
                        this.cs2[i][0]++;
                    }
                    
                }
            }
            if (test === true) {
                for (var i = 0; i < this.cs2.length; i++) {
                    this.cs2[i][1] = floor(random(150, 255));
                }
            }
            
            
            if (this.dir2 === 0) {
                this.r ++;
            } else if (this.dir2 === 1) {
                this.r--;
            }
            var w = 80;
            if (this.dir === 0) {
                this.p[0]--;
            } else if (this.dir === 1) {
                this.p[1]--;
                
            } else if (this.dir === 2) {
                this.p[0]++;
                
            } else if (this.dir === 3) {
                this.p[1]++;
                
            } else if (this.dir === 4) {
                this.p[0]--;
                this.p[1]--;
                
            } else if (this.dir === 5) {
                this.p[1]--;
                this.p[0]++;
                
            } else if (this.dir === 6) {
                this.p[0]++;
                this.p[1]++;
                
            } else if (this.dir === 7) {
                this.p[1]++;
                this.p[0]--;
            }
            
            if (this.p[0] < 0 - w || this.p[1] < 0 - w || 
            this.p[0] > width - w || this.p[1] > height - w) {
                this.reset();
            }
        };
        this.run = function() {
            this.draw();
            this.update();
        };
    };
    for (var i = 0; i < 7; i++) {
        this.problems.push(new this.problem());
    }
    
    
    this.c1s = [color(0), color(277, 277, 277), color(146, 11, 156), color(135, 95, 8)];
    
    this.draw = function() {
        background(this.c1s[3]);
        stroke(0, 0, 0);
        fill(this.c1s[2]);
        rect(300, 300, 470, 550);
        
        
        
        for (var i = 0; i < this.problems.length; i++) {
            this.problems[i].run();
        }
        
        
        
        
        noStroke();
        fill(this.c1s[3]); // cover
        rect(300, 10, 602, 30);
        rect(300, 591, 602, 30);
        rect(30, 300, 70, 600);
        rect(571, 300, 70, 600);
        
        fill(this.c1s[2]);
        rect(69, 587, 6, 22);
        rect(310, 597, 488, 10);
        
        fill(115, 0, 135);
        rect(552, 330, 30, 535);
        
        
        
        
        noFill();
        stroke(255, 174, 0);
        for (var i = 0; i < 21; i++) {
            rect(303, 578 + i * 1, 461, 2);
            rect(536 + i * 1, 302 + i , 2, 540);
        }
        
        
        
        
        stroke(251, 255, 0);
        strokeWeight(5);
        for (var i = 0; i < 4; i++) {
            rect(300, 300, 350 + i * 24, 410 + i * 30);
        }
        noStroke();
        fill(255, 174, 0);
        triangle(535, 577, 560, 600, 535, 600);
        fill(0, 0, 0);
        textSize(31);
        text("Mathazar the Marvelous", 300, 150);
        textSize(20);
        text("Click to Begin the Adventure!", 300,  480);
        
        fill(this.c1s[1]);
        textSize(31);
        text("Mathazar the Marvelous", 300, 152);
        textSize(20);
        text("Click to Begin the Adventure!", 300,  482);
        
        strokeWeight(1);
        fill(207, 207, 11);
        triangle(66, 540, 100, 574, 66, 574);
        triangle(535, 540, 500, 574, 535, 574);
        
        triangle(66, 65, 100, 26, 66, 26);
        triangle(535, 65, 500, 26, 535, 26);
        
        
        fill(255, 255, 28);
        ellipse(80, 40, 5, 5);
        ellipse(520, 40, 5, 5);
        ellipse(80, 560, 5, 5);
        ellipse(520, 560, 5, 5);
        
        
    };
    this.update = function() {
        
    };
    this.run = function() {
        this.draw();
    };
};
var title0 = new aniTitle();
getHelp = function() {
    if (currentInteraction === 3) {
        if (!i0.neededHelp[0]) {
            i0.neededHelp[0] = !i0.neededHelp[0];
        }
        i0.neededHelp[1] = !i0.neededHelp[1];
    }
};
// --- Draw Functions ---
var drawTitle = function() {
    title0.run();
};

var drawStory = function() {
    if (mouseX > width - 50 && mouseY > height - 50) {
        alphaFill = 0;}
    if (mouseX < 50 && mouseY < 50) {
        alphaFill = 255;}
    
    switch(currentPage) {
        case 0: dp0.draw(); break;
        case 1: dp1.draw(); break;
        case 2: dp2.draw(); break;
    }
    
    fill(0, 160, 220, alphaFill);
    rect(width/2, height/2, width + 2, height + 2);
    switch(currentPage) {
        case 0: page0(); break;
        case 1: page1(); break;
        case 2: page2(); break;
    }
        
    fill(0, alphaFill);
    text("Page " + (currentPage + 1), 300, 550);
};

var drawInteraction = function() {
    stroke(0);
    background(62, 194, 62);
    strokeWeight(1);
    scc.drawButtons();
    strokeWeight(1);
    switch(currentInteraction) {
        case 3 : i0.run(); break;
    }
    strokeWeight(1);
};

var drawEnding = function() {
    background(200, 100, 0);
    drawTextBox("The End!");
};

// --- Scene Controller ---
var draw = function() {
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    
    if (currentScene === "Title") {
        drawTitle();
    } else if (currentScene === "Story") {
        drawStory();
    } else if (currentScene === "Interaction") {
        drawInteraction();
    } else if (currentScene === "Ending") {
        drawEnding();
    }
};

mouseClicked = function() {
    scc.clickCheck();
};

var overwrite = function() {
    currentScene = "Story";
    //currentScene = "Interaction";
    currentPage = 0;
    //currentInteraction = 3;
    //alphaFill = 0;
};

overwrite();




















