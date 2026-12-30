
rectMode(CENTER);
textAlign(CENTER, CENTER);
noStroke();

var scene = 0;

var rCS = [8, 8, 40, 20];
rCS[3] = rCS[2] / 2;

var winArr = [false, false];

var spaces0 = [];
var spaces1 = [];

var alphabet = "abcdefghijklmnopqrstuvwxyz";

var message0 = [];
var message1 = [];

var nextButton = [400, 350, 120, 40, "Next"];

var fr = function(v0, v1) {
    if (!v1) {
        v1 = v0;
        v0 = 0;
    }
    return floor(random(v0, v1));
};

var mouseWithin = function(v0, v1, v2, v3) {
    if (mouseX < v0 || mouseY < v1 ||
        mouseX > v2 || mouseY > v3) {
        return false;
    }
    return true;
};

var autoInput = function(arr, arrName) {
    var word = "";

    for (var i = 0; i < arr.length; i++) {
        word += alphabet[arr[i]];
    }

    if (arrName === 1) {
        message1.push(word);
    } else {
        message0.push(word);
    }
};

var addMessages = function() {

    // Scene 0
    autoInput([22, 7, 24]);
    autoInput([3, 14]);
    autoInput([2, 14, 3, 4, 17, 18]);
    autoInput([15, 17, 4, 5, 4, 17]);
    autoInput([3, 0, 17, 10]);
    autoInput([12, 14, 3, 4]);

    // Scene 1
    autoInput([1, 4, 2, 0, 20, 18, 4], 1);
    autoInput([19, 7, 4], 1);
    autoInput([11, 8, 6, 7, 19], 1);
    autoInput([11, 20, 17, 4, 18], 1);
    autoInput([19, 14, 14], 1);
    autoInput([12, 0, 13, 24], 1);
    autoInput([1, 20, 6, 18], 1);
};

var Space = function(i, j, message) {

    this.i = i;
    this.j = j;

    this.ij = this.i * rCS[0] + this.j;

    this.x = 30 + rCS[3] + i * rCS[2];
    this.y = 30 + rCS[3] + j * rCS[2];

    this.colors = [
        color(0),
        color(255, 0, 0),
        color(250, 163, 0),
        color(36, 222, 57),
        color(243, 255, 23)
    ];

    this.colors2 = [
        color(252, 70, 70),
        color(255, 175, 46),
        color(90, 245, 111),
        color(242, 238, 5)
    ];

    this.connects = [
        fr(1, 5),
        fr(1, 5),
        fr(1, 5),
        fr(1, 5)
    ];

    this.sets = [false, false, false, false];

    this.rot = fr(0, 4);

    this.letter = "";

    // Get this space's letter from the message
    if (message.length > this.j) {
        if (message[this.j].length > this.i) {
            this.letter = message[this.j][this.i];
        }
    }


    //==============================================
    // Edge Functions
    //==============================================

    this.setLeft = function() {
        if (this.i === 0) {
            this.sets[0] = true;
            this.connects[0] = 0;
        }
    };

    this.setTop = function() {
        if (this.j === 0) {
            this.sets[1] = true;
            this.connects[1] = 0;
        }
    };

    this.setRight = function() {
        if (this.i === rCS[0] - 1) {
            this.sets[2] = true;
            this.connects[2] = 0;
        }
    };

    this.setBottom = function() {
        if (this.j === rCS[1] - 1) {
            this.sets[3] = true;
            this.connects[3] = 0;
        }
    };

    this.setEdges = function() {
        this.setLeft();
        this.setTop();
        this.setRight();
        this.setBottom();
    };


    //==============================================
    // Neighbor Functions
    //==============================================

    this.getAndSetLeft = function() {
        if (this.i > 0) {
            var neighbor = this.grid[this.i - 1][this.j];
            this.connects[0] = neighbor.connects[2];
        }
    };

    this.getAndSetUp = function() {
        if (this.j > 0) {
            var neighbor = this.grid[this.i][this.j - 1];
            this.connects[1] = neighbor.connects[3];
        }
    };

    this.getAndSetRight = function() {
        if (this.i < rCS[0] - 1) {
            var neighbor = this.grid[this.i + 1][this.j];
            this.connects[2] = neighbor.connects[0];
        }
    };

    this.getAndSetDown = function() {
        if (this.j < rCS[1] - 1) {
            var neighbor = this.grid[this.i][this.j + 1];
            this.connects[3] = neighbor.connects[1];
        }
    };

    this.getAndSetAll = function() {
        this.getAndSetLeft();
        this.getAndSetUp();
        this.getAndSetRight();
        this.getAndSetDown();
    };

    this.getPossibles = function() {
        this.setEdges();
        this.getAndSetAll();
    };


    //==============================================
    // Interaction
    //==============================================

    this.mouseIn = function() {
        return mouseWithin(
            this.x - rCS[3],
            this.y - rCS[3],
            this.x + rCS[3],
            this.y + rCS[3]
        );
    };

    this.rotateLeft = function() {
        this.rot++;

        if (this.rot > 3) {
            this.rot = 0;
        }
    };


    //==============================================
    // Drawing
    //==============================================

    this.draw = function() {

        pushMatrix();

        translate(this.x, this.y);
        rotate(this.rot * 90);

        noStroke();

        fill(0);

        if (this.mouseIn()) {
            fill(69, 69, 69);
        }

        rect(0, 0, 40, 40);

        fill(this.colors[this.connects[0]]);
        rect(-10, 0, 20, 4);

        fill(this.colors[this.connects[1]]);
        rect(0, -10, 4, 20);

        fill(this.colors[this.connects[2]]);
        rect(10, 0, 20, 4);

        fill(this.colors[this.connects[3]]);
        rect(0, 10, 4, 20);

        popMatrix();
    };

    this.drawLetter = function() {

        pushMatrix();

        translate(this.x, this.y);

        fill(255);

        if (winArr[scene]) {
            fill(this.colors2[this.j % this.colors2.length]);
        }

        textSize(20);

        var letterValue = null;

        for (var i = 0; i < alphabet.length; i++) {
            if (alphabet[i] === this.letter) {
                letterValue = i;
            }
        }

        if (letterValue !== null) {

            var shift = this.rot;

            letterValue = (letterValue + alphabet.length + shift) %
                alphabet.length;

            text(alphabet[letterValue], 20, 20);
        }

        popMatrix();
    };
};

var createSpaces = function(message) {

    var newSpaces = [];

    for (var i = 0; i < rCS[0]; i++) {

        var temp = [];

        for (var j = 0; j < rCS[1]; j++) {

            temp.push(new Space(i, j, message));
        }

        newSpaces.push(temp);
    }

    // Give each space access to its own grid
    for (var i = 0; i < newSpaces.length; i++) {
        for (var j = 0; j < newSpaces[i].length; j++) {
            newSpaces[i][j].grid = newSpaces;
        }
    }

    // Determine possible connections
    for (var i = 0; i < newSpaces.length; i++) {
        for (var j = 0; j < newSpaces[i].length; j++) {
            newSpaces[i][j].getPossibles();
        }
    }

    return newSpaces;
};

var allZeroCheck = function(grid) {

    for (var i = 0; i < grid.length; i++) {
        for (var j = 0; j < grid[i].length; j++) {

            if (grid[i][j].rot !== 0) {
                return false;
            }
        }
    }

    return true;
};

var checkWin = function(grid, winIndex) {

    if (!winArr[winIndex]) {

        if (allZeroCheck(grid)) {
            winArr[winIndex] = true;
        }
    }
};

var drawSpaces = function(grid) {

    for (var i = 0; i < grid.length; i++) {
        for (var j = 0; j < grid[i].length; j++) {
            grid[i][j].draw();
        }
    }

    for (var i = 0; i < grid.length; i++) {
        for (var j = 0; j < grid[i].length; j++) {
            grid[i][j].drawLetter();
        }
    }
};

var drawNextButton = function() {

    if (winArr[0]) {

        fill(255);
        rect(
            nextButton[0],
            nextButton[1],
            nextButton[2],
            nextButton[3]
        );

        fill(0);
        textSize(18);
        text(
            nextButton[4],
            nextButton[0],
            nextButton[1]
        );
    }
};

var nextButtonClicked = function() {

    return mouseWithin(
        nextButton[0] - nextButton[2] / 2,
        nextButton[1] - nextButton[3] / 2,
        nextButton[0] + nextButton[2] / 2,
        nextButton[1] + nextButton[3] / 2
    );
};

var drawScene0 = function() {

    background(18, 18, 18);

    drawSpaces(spaces0);

    checkWin(spaces0, 0);

    drawNextButton();
};

var drawScene1 = function() {

    background(18, 18, 18);

    drawSpaces(spaces1);

    checkWin(spaces1, 1);
};

addMessages();

spaces0 = createSpaces(message0);
spaces1 = createSpaces(message1);

draw = function() {

    if (scene === 0) {
        drawScene0();

    } else if (scene === 1) {
        drawScene1();
    }
};

mouseClicked = function() {

    // Scene 0
    if (scene === 0) {

        if (!winArr[0]) {

            for (var i = 0; i < spaces0.length; i++) {
                for (var j = 0; j < spaces0[i].length; j++) {

                    if (spaces0[i][j].mouseIn()) {
                        spaces0[i][j].rotateLeft();
                    }
                }
            }

        } else if (nextButtonClicked()) {

            scene = 1;
        }
    }


    // Scene 1
    else if (scene === 1) {

        if (!winArr[1]) {

            for (var i = 0; i < spaces1.length; i++) {
                for (var j = 0; j < spaces1[i].length; j++) {

                    if (spaces1[i][j].mouseIn()) {
                        spaces1[i][j].rotateLeft();
                    }
                }
            }
        }
    }
};

