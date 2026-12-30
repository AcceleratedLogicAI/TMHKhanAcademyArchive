
rectMode(CENTER);
textAlign(CENTER, CENTER);
imageMode(CENTER);

var puzzleSize = 600;
var gridSize = 3;
var alternateShuffles = 0;
var winBool = false;

var puzzleImage = 0; // working on this part
var timer = [0, 0];


var runTmer = function() {
    textSize(30);
    fill(0, 0, 0);
        
    if (!winBool) {
        
        timer[1]++;
        if (timer[1] >= 100) {
            timer[1] = 0;
            timer[0]++;
        }
        
        text(timer[0], 300, 30);
        fill(13, 255, 0);
        text(timer[0], 301, 32);
    } else {
        text(timer[0], 300, 30);
        
        if (timer[0] < 5) {
            fill(0, 255, 38);
            if (frameCount % 30 < 10) {
                fill(255, 0, 0);
            } else if (frameCount % 30 < 10) {
                fill(255, 255, 255);
            }
        } else if (timer[0] < 7) {
            fill(0, 255, 55);
        } else if (timer[0] < 9) {
            fill(44, 201, 26);
        } else if (timer[0] < 15) {
            fill(85, 255, 0);
        } else if (timer[0] < 30) {
            fill(230, 255, 0);
        } else if (timer[0] < 60) {
            fill(255, 149, 0);
        } else {
            fill(255, 0, 0);
        }
        
        text(timer[0], 301, 32);
    }
    
};






var pieceSize = puzzleSize / gridSize;
var puzzleShuffled = false;
var puzzleX = 0;
var puzzleY = 0;

var oddShape = function(x, y, verticesNumber, rotation, length) {
    pushMatrix();
    beginShape();
    
    var currentX = x;
    var currentY = y;
    var angle = 0;
    
    vertex(currentX, currentY);
    
    for (var i = 0; i < verticesNumber; i++) {
        
        currentX += cos(angle) * length;
        currentY += sin(angle) * length;
        
        vertex(currentX, currentY);
        
        angle += rotation;
    }
    
    endShape();
    
    popMatrix();
};
var i;

var colorF = function(arrLocation, iValue) {
    
    
    if (arrLocation === 0) {
        fill(20, 26, 50 + iValue * 7);
    } else if (arrLocation === 1) {
        fill(5, 89 + iValue * 3, 26);
    } else if (arrLocation === 2) {
        fill(115 + iValue * 3, 113 + iValue * 3, 6);
    } else if (arrLocation === 3) {
        fill(5 + iValue * 7, 25, 26);
    }
};


var puzzleImage0 = function() {
    noStroke();
    fill(0, 0, 0);
    rect(300, 300, 600, 600);
    var xL = 300;
    var yL = 300;
    var s = 146;
    var s2 = 111;
    var s3 = 80;
    for (var i = 0; i < 30; i++) {
        colorF(0, i);
        rect(xL - s + i * 2, yL - s + i * 2, 170, 170);
        
        
        colorF(1, i);
        rect(xL + s - i * 2, yL - s + i * 2, 170, 170);
        
        colorF(2, i);
        rect(xL + s - i * 2, yL + s - i * 2, 170, 170);
        
        colorF(3, i);
        rect(xL - s + i * 2, yL + s - i * 2, 170, 170);
    }
    
    
    for (var i = 0; i < 30; i++) {
        colorF(1, i);
        rect(xL - s2 + i * 2, yL - s2 + i * 2, 100, 100);
        
        
        colorF(0, i);
        rect(xL + s2 - i * 2, yL - s2 + i * 2, 100, 100);
        
        colorF(3, i);
        rect(xL + s2 - i * 2, yL + s2 - i * 2, 100, 100);
        
        colorF(2, i);
        rect(xL - s2 + i * 2, yL + s2 - i * 2, 100, 100);
    }
    
    for (var i = 0; i < 30; i++) {
        colorF(3, i);
        rect(xL - s3 + i * 2, yL - s3 + i * 2, 40, 40);
        
        
        colorF(2, i);
        rect(xL + s3 - i * 2, yL - s3 + i * 2, 40, 40);
        
        colorF(1, i);
        rect(xL + s3 - i * 2, yL + s3 - i * 2, 40, 40);
        
        colorF(0, i);
        rect(xL - s3 + i * 2, yL + s3 - i * 2, 40, 40);
    }
};

var puzzleImage1 = function() {
    background(0, 255, 251);
    fill(255, 0, 0);
    rect(200, 100, 100, 100);
    
    fill(0, 199, 83);
    rect(200, 300, 200, 100);
    
    
    
    fill(0, 55, 255);
    rect(400, 500, 300, 80);
    
    
};



var puzzleImages = [
    puzzleImage0,
    puzzleImage1
];


var images = [];

var puzzle = [];
var emptySpace;
var makePuzzle = function() {
    
    puzzle = [];
    
    pieceSize = puzzleSize / gridSize;
    
    for (var i = 0; i < gridSize * gridSize; i++) {
        puzzle.push(i);
    }
    
    // The last position starts as the empty space.
    emptySpace = puzzle.length - 1;
};






var createPuzzleImages = function() {
    
    images = [];
    
    // Draw the selected picture
    puzzleImages[puzzleImage]();
    
    // Capture the entire canvas
    var fullImage = get(
        0,
        0,
        width,
        height
    );
    
    // Cut the picture into puzzle pieces
    for (var i = 0; i < gridSize * gridSize; i++) {
        
        var row = floor(i / gridSize);
        var col = i % gridSize;
        
        var piece = get(
    puzzleX + col * pieceSize,
    puzzleY + row * pieceSize,
    pieceSize,
    pieceSize
);
        
        images.push(piece);
    }
    
    // Restore the normal background
    background(220);
};

createPuzzleImages();







var createPuzzlePieces = function() {
    
    makePuzzle();
    createPuzzleImages();
    
};
var drawPuzzle = function() {
    
    for (var i = 0; i < puzzle.length; i++) {
        
        var row = floor(i / gridSize);
        var col = i % gridSize;
        
        var x = puzzleX + col * pieceSize + pieceSize / 2;
        var y = puzzleY + row * pieceSize + pieceSize / 2;
        
        // Don't draw the empty space
        if (i !== emptySpace || winBool) {
            
        
        // The value tells us which original
        // image piece belongs here.
        image(
            images[puzzle[i]],
            x,
            y,
            pieceSize,
            pieceSize
        );
        if (!winBool) {
            textSize(20);
            fill(255, 255, 255);
            text(puzzle[i], x, y);
        }
        
        }
        
    }
    
};

var canSlide = function(index) {
    
    var row = floor(index / gridSize);
    var col = index % gridSize;
    
    var emptyRow = floor(emptySpace / gridSize);
    var emptyCol = emptySpace % gridSize;
    
    // Same row
    if (row === emptyRow &&
        abs(col - emptyCol) === 1) {
        
        return true;
    }
    
    // Same column
    if (col === emptyCol &&
        abs(row - emptyRow) === 1) {
        
        return true;
    }
    
    return false;
};
var checkPuzzleSolved = function() {
    if (!puzzleShuffled) {return false;}
    for (var i = 0; i < puzzle.length; i++) {
        
        if (puzzle[i] !== i) {
            return false;
        }
    }
    winBool = true;
    return true;
};

var slidePiece = function(index) {
    
    if (!canSlide(index)) {
        return;
    }
    
    var temp = puzzle[index];
    
    puzzle[index] = puzzle[emptySpace];
    puzzle[emptySpace] = temp;
    
    emptySpace = index;
    
    checkPuzzleSolved();
};
var moveList = [];
var undoMoves = function() {
    for (var i = moveList.length - 1; i >= 0; i--) {
        slidePiece(moveList[i]);
    }
};
var shufflePuzzle = function() {
    moveList = [];
    puzzleShuffled = false;
    
    createPuzzlePieces();
    
    var lastMove = -1;
    var shuffleMoves = gridSize * gridSize * 20;
    if (alternateShuffles) {
        shuffleMoves = alternateShuffles;
    }
    for (var i = 0; i < shuffleMoves; i++) {
        
        var possibleMoves = [];
        
        for (var j = 0; j < puzzle.length; j++) {
            
            if (j !== lastMove && canSlide(j)) {
                possibleMoves.push(j);
            }
        }
        
        if (possibleMoves.length > 0) {
            
            var choice = floor(
                random(possibleMoves.length)
            );
            
            var move = possibleMoves[choice];
            moveList.push(move);
            slidePiece(move);
            
            lastMove = move;
        }
    }
    //undoMoves();
    puzzleShuffled = true;
    
};

draw = function() {
    
    background(220);
    
    drawPuzzle();
    runTmer();
    //puzzleImage0(); //for drawing purposes
    
};


mouseClicked = function() {
    if (!winBool) {
        var col = floor(
            (mouseX - puzzleX) / pieceSize
        );
        
        var row = floor(
            (mouseY - puzzleY) / pieceSize
        );
        
        if (col < 0 || col >= gridSize ||
            row < 0 || row >= gridSize) {
            
            return;
        }
        
        var index = row * gridSize + col;
        
        slidePiece(index);
    }
};


shufflePuzzle();



var keyChecks = [LEFT, UP, RIGHT, DOWN];

var keySlideLeft = function() {
    var index = emptySpace + 1;
    
    if (emptySpace % gridSize === gridSize - 1) {
        return;
    }
    
    slidePiece(index);
    
};

var keySlideUp = function() {
    
    var index = emptySpace + gridSize;
    
    if (emptySpace >= puzzle.length - gridSize) {
        return;
    }
    
    slidePiece(index);
    
};

var keySlideRight = function() {
    var index = emptySpace - 1;
    
    if (emptySpace % gridSize === 0) {
        return;
    }
    
    slidePiece(index);
    
};

var keySlideDown = function() {
    
    var index = emptySpace - gridSize;
    
    if (emptySpace < gridSize) {
        return;
    }
    
    slidePiece(index);
    
};



keyPressed = function() {
    
    if (keyCode === keyChecks[0]) {
        keySlideLeft();
        
    } else if (keyCode === keyChecks[1]) {
        keySlideUp();
        
    } else if (keyCode === keyChecks[2]) {
        keySlideRight();
        
    } else if (keyCode === keyChecks[3]) {
        keySlideDown();
    }
};

