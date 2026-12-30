/**
   Pretty Simple Chess Game
   
   Working on Chess Bot, Checkmate and Pawn Logic
   Optimizing Code and Why is there 50+ Votes?
   
   *Kings and black Queen are current bugged, debugging*

   Click a piece to play.
   Click off of piece to deselect
*/
/*Code*/
var colors = [
    color(255, 255, 255, 0),      // Transparent
    color(255, 255, 255),   // White
    color(200, 200, 200),   // Light gray
    color(100, 100, 100),   // Dark gray
    color(50, 50, 50),      // Darker gray
    color(0, 0, 0),          // Black
    color(196, 169, 33),     //Gold
    color(176, 26, 176)     //Magenta
];
var pixelArtPieces = {
    P: [ // White pawn
        [0, 0, 5, 5, 5, 5, 0, 0],
        [0, 5, 1, 1, 1, 2, 5, 0],
        [0, 5, 1, 1, 2, 2, 5, 0],
        [0, 5, 1, 2, 2, 2, 5, 0],
        [0, 0, 5, 1, 2, 5, 0, 0],
        [0, 5, 1, 2, 2, 2, 5, 0],
        [0, 5, 1, 2, 2, 2, 5, 0],
        [0, 0, 5, 1, 2, 5, 0, 0],
        [0, 5, 1, 2, 2, 2, 5, 0],
        [5, 1, 2, 2, 2, 2, 2, 5],
        [5, 1, 2, 2, 2, 2, 2, 5],
        [5, 5, 5, 5, 5, 5, 5, 5]
    ],
    R: [ // White rook
        [5, 5, 0, 0, 5, 5, 0, 5],
        [5, 1, 5, 5, 1, 1, 5, 5],
        [5, 1, 1, 1, 2, 2, 2, 5],
        [5, 1, 2, 2, 2, 2, 2, 5],
        [5, 5, 5, 5, 5, 5, 5, 5],
        [0, 5, 1, 1, 2, 2, 5, 0],
        [0, 5, 1, 1, 2, 2, 5, 0],
        [0, 5, 1, 2, 2, 2, 5, 0],
        [0, 5, 1, 2, 2, 2, 5, 0],
        [5, 5, 5, 5, 5, 5, 5, 5],
        [5, 1, 1, 2, 2, 2, 2, 5],
        [5, 5, 5, 5, 5, 5, 5, 5]
    ],
    N: [  // White knight
        [0, 5, 5, 5, 5, 0, 0, 0],
        [0, 5, 1, 1, 1, 5, 0, 0],
        [0, 0, 5, 1, 2, 1, 5, 0],
        [0, 5, 1, 2, 2, 2, 1, 5],
        [5, 1, 1, 2, 2, 2, 2, 5],
        [5, 5, 5, 1, 2, 2, 2, 5],
        [0, 0, 5, 1, 2, 2, 2, 5],
        [0, 5, 1, 1, 2, 2, 5, 0],
        [0, 5, 1, 2, 2, 2, 5, 0],
        [0, 5, 5, 5, 5, 5, 5, 0],
        [5, 1, 1, 2, 2, 2, 2, 5],
        [5, 5, 5, 5, 5, 5, 5, 5]
    ], 
    B: [ // White bishop
        [0, 0, 5, 5, 5, 5, 0, 0],
        [0, 5, 1, 1, 2, 2, 5, 0],
        [0, 5, 1, 2, 2, 2, 5, 0],
        [0, 0, 5, 1, 2, 5, 0, 0],
        [0, 5, 1, 2, 2, 2, 5, 0],
        [5, 1, 2, 2, 2, 5, 1, 5],
        [5, 1, 2, 2, 5, 1, 2, 5],
        [5, 1, 2, 2, 2, 2, 2, 5],
        [0, 5, 1, 2, 2, 2, 5, 0],
        [0, 5, 5, 5, 5, 5, 5, 0],
        [5, 1, 1, 2, 2, 2, 2, 5],
        [5, 5, 5, 5, 5, 5, 5, 5]
    ],  
    Q: [ // White queen
        [0, 0, 0, 7, 7, 0, 0, 0],
        [0, 0, 0, 7, 7, 0, 0, 0],
        [0, 5, 0, 0, 0, 0, 5, 0],
        [5, 1, 5, 0, 0, 5, 1, 5],
        [5, 1, 1, 5, 5, 1, 2, 5],
        [5, 1, 2, 1, 1, 2, 2, 5],
        [5, 1, 2, 2, 2, 2, 2, 5],
        [0, 5, 1, 2, 2, 2, 5, 0],
        [0, 5, 1, 2, 2, 2, 5, 0],
        [0, 5, 5, 5, 5, 5, 5, 0],
        [5, 1, 1, 2, 2, 2, 2, 5],
        [5, 5, 5, 5, 5, 5, 5, 5]
    ],  
    K: [ // White king
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 6, 6, 0, 0, 0],
        [0, 5, 0, 6, 6, 0, 5, 0],
        [0, 5, 0, 0, 0, 0, 5, 0],
        [5, 5, 0, 5, 5, 0, 5, 5],
        [5, 1, 5, 1, 1, 5, 1, 5],
        [5, 1, 1, 2, 2, 1, 2, 5],
        [5, 1, 2, 2, 2, 2, 2, 5],
        [0, 5, 1, 2, 2, 2, 5, 0],
        [0, 5, 5, 5, 5, 5, 5, 0],
        [5, 1, 1, 2, 2, 2, 2, 5],
        [5, 5, 5, 5, 5, 5, 5, 5]
    ],  
    p: [ // Black pawn
        [0, 0, 5, 5, 5, 5, 0, 0],
        [0, 5, 3, 3, 3, 4, 5, 0],
        [0, 5, 3, 3, 4, 4, 5, 0],
        [0, 5, 3, 4, 4, 4, 5, 0],
        [0, 0, 5, 3, 4, 5, 0, 0],
        [0, 5, 3, 4, 4, 4, 5, 0],
        [0, 5, 3, 4, 4, 4, 5, 0],
        [0, 0, 5, 3, 4, 5, 0, 0],
        [0, 5, 3, 4, 4, 4, 5, 0],
        [5, 3, 4, 4, 4, 4, 4, 5],
        [5, 3, 4, 4, 4, 4, 4, 5],
        [5, 5, 5, 5, 5, 5, 5, 5]
    ],  
    r: [ // Black rook
        [5, 5, 0, 0, 5, 5, 0, 5],
        [5, 3, 5, 5, 3, 3, 5, 5],
        [5, 3, 3, 3, 4, 4, 4, 5],
        [5, 3, 4, 4, 4, 4, 4, 5],
        [5, 5, 5, 5, 5, 5, 5, 5],
        [0, 5, 3, 3, 4, 4, 5, 0],
        [0, 5, 3, 3, 4, 4, 5, 0],
        [0, 5, 3, 4, 4, 4, 5, 0],
        [0, 5, 3, 4, 4, 4, 5, 0],
        [5, 5, 5, 5, 5, 5, 5, 5],
        [5, 3, 3, 4, 4, 4, 4, 5],
        [5, 5, 5, 5, 5, 5, 5, 5]
    ],  
    n: [ // Black knight
        [0, 5, 5, 5, 5, 0, 0, 0],
        [0, 5, 3, 3, 3, 5, 0, 0],
        [0, 0, 5, 3, 4, 3, 5, 0],
        [0, 5, 3, 4, 4, 4, 3, 5],
        [5, 3, 3, 4, 4, 4, 4, 5],
        [5, 5, 5, 3, 4, 4, 4, 5],
        [0, 0, 5, 3, 4, 4, 4, 5],
        [0, 5, 3, 3, 4, 4, 5, 0],
        [0, 5, 3, 4, 4, 4, 5, 0],
        [5, 5, 5, 5, 5, 5, 5, 0],
        [5, 3, 3, 4, 4, 4, 4, 5],
        [5, 5, 5, 5, 5, 5, 5, 5]
    ],  
    b: [ // Black bishop
        [0, 0, 5, 5, 5, 5, 0, 0],
        [0, 5, 3, 3, 4, 4, 5, 0],
        [0, 5, 3, 4, 4, 4, 5, 0],
        [0, 0, 5, 3, 4, 5, 0, 0],
        [0, 5, 3, 4, 4, 4, 5, 0],
        [5, 3, 4, 4, 4, 5, 3, 5],
        [5, 3, 4, 4, 5, 3, 4, 5],
        [5, 3, 4, 4, 4, 4, 4, 5],
        [0, 5, 3, 4, 4, 4, 5, 0],
        [0, 5, 5, 5, 5, 5, 5, 0],
        [5, 3, 3, 4, 4, 4, 4, 5],
        [5, 5, 5, 5, 5, 5, 5, 5]
    ],  
    q: [ // Black queen
        [0, 0, 0, 7, 7, 0, 0, 0],
        [0, 0, 0, 7, 7, 0, 0, 0],
        [0, 5, 0, 0, 0, 0, 5, 0],
        [5, 3, 5, 0, 0, 5, 3, 5],
        [5, 3, 3, 5, 5, 3, 4, 5],
        [5, 3, 4, 3, 3, 4, 4, 5],
        [5, 3, 4, 4, 4, 4, 4, 5],
        [0, 5, 3, 4, 4, 4, 5, 0],
        [0, 5, 3, 4, 4, 4, 5, 0],
        [0, 5, 5, 5, 5, 5, 5, 0],
        [5, 3, 3, 4, 4, 4, 4, 5],
        [5, 5, 5, 5, 5, 5, 5, 5]
    ], 
    k: [ // Black king
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 6, 6, 0, 0, 0],
        [0, 5, 0, 6, 6, 0, 5, 0],
        [0, 5, 0, 0, 0, 0, 5, 0],
        [5, 5, 0, 5, 5, 0, 5, 5],
        [5, 3, 5, 3, 3, 5, 3, 5],
        [5, 3, 3, 4, 4, 3, 4, 5],
        [5, 3, 4, 4, 4, 4, 4, 5],
        [0, 5, 3, 4, 4, 4, 5, 0],
        [0, 5, 5, 5, 5, 5, 5, 0],
        [5, 3, 3, 4, 4, 4, 4, 5],
        [5, 5, 5, 5, 5, 5, 5, 5]
    ]
};
var pieces = [
    ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
    ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
    ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
];
var selectedPiece = null; // Variable to track the selected piece
var currentTurn = 'W';  // 'W' for White, 'B' for Black
// Function to draw the chessboard
var drawBoard = function() {
    for (var i = 0; i < 8; i++) {
        for (var j = 0; j < 8; j++) {
            if ((j+i)%2===0) {
                fill(168, 140, 69); // White squares
            } else {
                fill(92, 60, 31); // Black squares
            }
            rect(i * 75, j * 75, 75, 75);
        }
    }
};
println("Use Gray Bar to Lower");
// Function to draw a piece at a specific location
var drawPiece = function(piece, x, y) {
    var art = pixelArtPieces[piece];
    if (art) {
        var size = 6; // Size of each pixel in the 8x8 grid
        for (var row = 0; row < 12; row++) {
            for (var col = 0; col < 8; col++) {
                var colorIndex = art[row][col];
                var color = colors[colorIndex];
                fill(color);
                noStroke();
                rect(x * 76 + (col+2) * size, y * 75 + (row+0.5) * size, size, size);
            }
        }
    }
};
// Function to draw all pieces on the board
var drawPieces = function() {
    for (var y = 0; y < 8; y++) {
        for (var x = 0; x < 8; x++) {
            var piece = pieces[y][x];
            if (piece !== '') {
                drawPiece(piece, x, y);
            }
        }
    }
};
// Function to check if a position is attacked by any enemy piece
// Function to check if a position is attacked by any enemy piece
function isUnderAttack(x, y, color) {
    for (var row = 0; row < 8; row++) {
        for (var col = 0; col < 8; col++) {
            var targetPiece = pieces[row][col];
            if (targetPiece !== '' && (targetPiece === targetPiece.toLowerCase()) !== (color === 'white')) {
                var pieceType = targetPiece.toUpperCase().charCodeAt(0) - 'A'.charCodeAt(0);

                // Check each piece type's attacking pattern
                if (pieceType === 15) { // Pawn
                    var pawnMoves = (targetPiece === targetPiece.toUpperCase()) ?
                        [[col - 1, row - 1], [col + 1, row - 1]] :
                        [[col - 1, row + 1], [col + 1, row + 1]];
                    for (var i = 0; i < pawnMoves.length; i++) {
                        if (pawnMoves[i][0] === x && pawnMoves[i][1] === y) {
                            return true;
                        }
                    }
                } else if (pieceType === 17) { // Rook
                    if (row === y || col === x) {
                        for (var i = 1; i < 8; i++) {
                            if (row + i < 8 && col === x) {
                                if (pieces[row + i][col] === targetPiece) {
                                    return true;
                                } else if (pieces[row + i][col] !== '') {
                                    break;
                                }
                            }
                            if (row - i >= 0 && col === x) {
                                if (pieces[row - i][col] === targetPiece) {
                                    return true;
                                } else if (pieces[row - i][col] !== '') {
                                    break;
                                }
                            }
                            if (col + i < 8 && row === y) {
                                if (pieces[row][col + i] === targetPiece) {
                                    return true;
                                } else if (pieces[row][col + i] !== '') {
                                    break;
                                }
                            }
                            if (col - i >= 0 && row === y) {
                                if (pieces[row][col - i] === targetPiece) {
                                    return true;
                                } else if (pieces[row][col - i] !== '') {
                                    break;
                                }
                            }
                        }
                    }
                } else if (pieceType === 1) { // Bishop
                    if (Math.abs(row - y) === Math.abs(col - x)) {
                        for (var i = 1; i < 8; i++) {
                            if (row + i < 8 && col + i < 8) {
                                if (pieces[row + i][col + i] === targetPiece) {
                                    return true;
                                } else if (pieces[row + i][col + i] !== '') {
                                    break;
                                }
                            }
                            if (row - i >= 0 && col + i < 8) {
                                if (pieces[row - i][col + i] === targetPiece) {
                                    return true;
                                } else if (pieces[row - i][col + i] !== '') {
                                    break;
                                }
                            }
                            if (row + i < 8 && col - i >= 0) {
                                if (pieces[row + i][col - i] === targetPiece) {
                                    return true;
                                } else if (pieces[row + i][col - i] !== '') {
                                    break;
                                }
                            }
                            if (row - i >= 0 && col - i >= 0) {
                                if (pieces[row - i][col - i] === targetPiece) {
                                    return true;
                                } else if (pieces[row - i][col - i] !== '') {
                                    break;
                                }
                            }
                        }
                    }
                } else if (pieceType === 16) { // Queen
                    if (row === y || col === x || Math.abs(row - y) === Math.abs(col - x)) {
                        for (var i = 1; i < 8; i++) {
                            if (row + i < 8 && col === x) {
                                if (pieces[row + i][col] === targetPiece) {
                                    return true;
                                } else if (pieces[row + i][col] !== '') {
                                    break;
                                }
                            }
                            if (row - i >= 0 && col === x) {
                                if (pieces[row - i][col] === targetPiece) {
                                    return true;
                                } else if (pieces[row - i][col] !== '') {
                                    break;
                                }
                            }
                            if (col + i < 8 && row === y) {
                                if (pieces[row][col + i] === targetPiece) {
                                    return true;
                                } else if (pieces[row][col + i] !== '') {
                                    break;
                                }
                            }
                            if (col - i >= 0 && row === y) {
                                if (pieces[row][col - i] === targetPiece) {
                                    return true;
                                } else if (pieces[row][col - i] !== '') {
                                    break;
                                }
                            }
                            if (row + i < 8 && col + i < 8) {
                                if (pieces[row + i][col + i] === targetPiece) {
                                    return true;
                                } else if (pieces[row + i][col + i] !== '') {
                                    break;
                                }
                            }
                            if (row - i >= 0 && col + i < 8) {
                                if (pieces[row - i][col + i] === targetPiece) {
                                    return true;
                                } else if (pieces[row - i][col + i] !== '') {
                                    break;
                                }
                            }
                            if (row + i < 8 && col - i >= 0) {
                                if (pieces[row + i][col - i] === targetPiece) {
                                    return true;
                                } else if (pieces[row + i][col - i] !== '') {
                                    break;
                                }
                            }
                            if (row - i >= 0 && col - i >= 0) {
                                if (pieces[row - i][col - i] === targetPiece) {
                                    return true;
                                } else if (pieces[row - i][col - i] !== '') {
                                    break;
                                }
                            }
                        }
                    }
                } else if (pieceType === 13) { // Knight
                    var knightMoves = [
                        [col + 2, row + 1], [col + 2, row - 1], [col - 2, row + 1], [col - 2, row - 1],
                        [col + 1, row + 2], [col + 1, row - 2], [col - 1, row + 2], [col - 1, row - 2]
                    ];
                    for (var i = 0; i < knightMoves.length; i++) {
                        if (knightMoves[i][0] === x && knightMoves[i][1] === y) {
                            return true;
                        }
                    }
                }
            }
        }
    }
    return false;
}


var highlightMoves = function(piece, x, y) {
    var moves = [];
    var isWhitePiece = piece === piece.toUpperCase();
    var pieceType = piece.toUpperCase().charCodeAt(0) - 'A'.charCodeAt(0); // Convert letter to number
    var pieceColor = isWhitePiece ? 'white' : 'black';

    // Check the piece type and add moves accordingly
    if (pieceType === 15) {  // Pawn ('P')
        if (isWhitePiece) {
            // Move forward by 1 space if it's empty
            if (y > 0 && pieces[y - 1][x] === '') {
                moves.push([x, y - 1]);
            }
            // Capture diagonally left if there's an enemy piece
            if (x > 0 && y > 0 && pieces[y - 1][x - 1] !== '' && pieces[y - 1][x - 1] !== piece) {
                moves.push([x - 1, y - 1]);
            }
            // Capture diagonally right if there's an enemy piece
            if (x < 7 && y > 0 && pieces[y - 1][x + 1] !== '' && pieces[y - 1][x + 1] !== piece) {
                moves.push([x + 1, y - 1]);
            }
            // Double move from the starting position
            if (y === 6 && pieces[y - 2][x] === '') {
                moves.push([x, y - 2]);
            }
        } else {
            // Move forward by 1 space if it's empty
            if (y < 7 && pieces[y + 1][x] === '') {
                moves.push([x, y + 1]);
            }
            // Capture diagonally left if there's an enemy piece
            if (x > 0 && y < 7 && pieces[y + 1][x - 1] !== '' && pieces[y + 1][x - 1] !== piece) {
                moves.push([x - 1, y + 1]);
            }
            // Capture diagonally right if there's an enemy piece
            if (x < 7 && y < 7 && pieces[y + 1][x + 1] !== '' && pieces[y + 1][x + 1] !== piece) {
                moves.push([x + 1, y + 1]);
            }
            // Double move from the starting position
            if (y === 1 && pieces[y + 2][x] === '') {
                moves.push([x, y + 2]);
            }
        }
    }

    if (pieceType === 17) {  // Rook ('R')
        // Horizontal and vertical moves
        var i;
        for (i = 1; i < 8; i++) {
            if (x + i < 8) {
                if (pieces[y][x + i] === '') {
                    moves.push([x + i, y]);
                } else if (pieces[y][x + i] !== piece) {
                    moves.push([x + i, y]);
                    break;
                } else {
                    break;
                }
            }
        }
        for (i = 1; i < 8; i++) {
            if (x - i >= 0) {
                if (pieces[y][x - i] === '') {
                    moves.push([x - i, y]);
                } else if (pieces[y][x - i] !== piece) {
                    moves.push([x - i, y]);
                    break;
                } else {
                    break;
                }
            }
        }
        for (i = 1; i < 8; i++) {
            if (y + i < 8) {
                if (pieces[y + i][x] === '') {
                    moves.push([x, y + i]);
                } else if (pieces[y + i][x] !== piece) {
                    moves.push([x, y + i]);
                    break;
                } else {
                    break;
                }
            }
        }
        for (i = 1; i < 8; i++) {
            if (y - i >= 0) {
                if (pieces[y - i][x] === '') {
                    moves.push([x, y - i]);
                } else if (pieces[y - i][x] !== piece) {
                    moves.push([x, y - i]);
                    break;
                } else {
                    break;
                }
            }
        }
    }

    if (pieceType === 1) {  // Bishop ('B')
        // Diagonal moves
        var i;
        for (i = 1; i < 8; i++) {
            if (x + i < 8 && y + i < 8) {
                if (pieces[y + i][x + i] === '') {
                    moves.push([x + i, y + i]);
                } else if (pieces[y + i][x + i] !== piece) {
                    moves.push([x + i, y + i]);
                    break;
                } else {
                    break;
                }
            }
        }
        for (i = 1; i < 8; i++) {
            if (x - i >= 0 && y + i < 8) {
                if (pieces[y + i][x - i] === '') {
                    moves.push([x - i, y + i]);
                } else if (pieces[y + i][x - i] !== piece) {
                    moves.push([x - i, y + i]);
                    break;
                } else {
                    break;
                }
            }
        }
        for (i = 1; i < 8; i++) {
            if (x + i < 8 && y - i >= 0) {
                if (pieces[y - i][x + i] === '') {
                    moves.push([x + i, y - i]);
                } else if (pieces[y - i][x + i] !== piece) {
                    moves.push([x + i, y - i]);
                    break;
                } else {
                    break;
                }
            }
        }
        for (i = 1; i < 8; i++) {
            if (x - i >= 0 && y - i >= 0) {
                if (pieces[y - i][x - i] === '') {
                    moves.push([x - i, y - i]);
                } else if (pieces[y - i][x - i] !== piece) {
                    moves.push([x - i, y - i]);
                    break;
                } else {
                    break;
                }
            }
        }
    }

    if (pieceType === 16) {  // Queen ('Q')
        var qMoves = highlightMoves(String.fromCharCode('A'.charCodeAt(0) + 17), x, y); // Rook
        qMoves = qMoves.concat(highlightMoves(String.fromCharCode('A'.charCodeAt(0) + 1), x, y)); // Bishop
        moves = moves.concat(qMoves);
    }

    // King moves calculation
    if (pieceType === 10) {  // King ('K')
        var kingMoves = [
            [x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1],
            [x + 1, y + 1], [x - 1, y - 1], [x + 1, y - 1], [x - 1, y + 1]
        ];
    
        // Filter valid king moves
        for (var k = 0; k < kingMoves.length; k++) {
            var newX = kingMoves[k][0];
            var newY = kingMoves[k][1];
            if (newX >= 0 && newX < 8 && newY >= 0 && newY < 8) {
                var targetPiece = pieces[newY][newX];
                if (targetPiece === '' || targetPiece !== piece) {
                    // Check if the move is not under attack by any enemy piece
                    if (!isUnderAttack(newX, newY, pieceColor)) {
                        moves.push([newX, newY]);
                    }
                }
            }
        }
    }

    if (pieceType === 13) {  // Knight ('N')
        var knightMoves = [
            [x + 2, y + 1], [x + 2, y - 1], [x - 2, y + 1], [x - 2, y - 1],
            [x + 1, y + 2], [x + 1, y - 2], [x - 1, y + 2], [x - 1, y - 2]
        ];
        for (var n = 0; n < knightMoves.length; n++) {
            var newX = knightMoves[n][0];
            var newY = knightMoves[n][1];
            if (newX >= 0 && newX < 8 && newY >= 0 && newY < 8) {
                if (pieces[newY][newX] === '' || pieces[newY][newX] !== piece) {
                    moves.push([newX, newY]);
                }
            }
        }
    }

    // Remove moves where friendly pieces are
    moves = moves.filter(function(move) {
        var targetPiece = pieces[move[1]][move[0]];
        
        // Check if the move is valid:
        // 1. Target square is empty.
        // 2. Target piece is of the opposite case.
        return targetPiece === '' || 
               (targetPiece === targetPiece.toLowerCase() && piece === piece.toUpperCase() ||
                targetPiece === targetPiece.toUpperCase() && piece === piece.toLowerCase());
    });

    return moves;
};


// Function to handle mouse clicks
var mouseClicked = function() {
    var x = Math.floor(mouseX / 75);
    var y = Math.floor(mouseY / 75);

    if (selectedPiece) {
        var pieceType = selectedPiece.piece;
        var validMoves = highlightMoves(pieceType, selectedPiece.x, selectedPiece.y);

        // Check if the clicked spot is a valid move
        var isValidMove = false;
        for (var i = 0; i < validMoves.length; i++) {
            if (validMoves[i][0] === x && validMoves[i][1] === y) {
                isValidMove = true;
                break;
            }
        }

        if (isValidMove) {
            // Check if it's the correct player's turn
            var isCurrentPlayerPiece = (currentTurn === 'W' && pieceType === pieceType.toUpperCase()) ||
                                        (currentTurn === 'B' && pieceType === pieceType.toLowerCase());

            if (isCurrentPlayerPiece) {
                // Move the piece
                pieces[y][x] = selectedPiece.piece;
                pieces[selectedPiece.y][selectedPiece.x] = ''; // Empty the original spot

                // Update turn
                currentTurn = (currentTurn === 'W') ? 'B' : 'W';

                // Print current turn
                println("Current turn: " + (currentTurn === 'W' ? "White" : "Black"));

                // Deselect the piece
                selectedPiece = null;
            } else {
                println("It's " + (currentTurn === 'W' ? "White's" : "Black's") + " turn. You cannot move opponent's pieces.");
            }
        } else {
            // Deselect the piece if the move is not valid
            selectedPiece = null;
        }
    } else {
        // Select the piece if there is no currently selected piece
        if (pieces[y][x] !== '') {
            var pieceType = pieces[y][x];
            var isCurrentPlayerPiece = (currentTurn === 'W' && pieceType === pieceType.toUpperCase()) ||
                                        (currentTurn === 'B' && pieceType === pieceType.toLowerCase());

            if (isCurrentPlayerPiece) {
                selectedPiece = {
                    piece: pieceType,
                    x: x,
                    y: y
                };
            } else {
                println("It's " + (currentTurn === 'W' ? "White's" : "Black's") + " turn. You cannot select opponent's pieces.");
            }
        }
    }
};
// Function to draw the chessboard and pieces
//change draw to mouseMoved if you want to play a long game without resetting
var draw = function() {
    // Clear the canvas
    background(255);

    // Draw the chessboard
    drawBoard();

    // Draw all pieces on the board
    drawPieces();

    // Highlight valid moves if a piece is selected
    if (selectedPiece) {
        var pieceType = selectedPiece.piece;
        var x = selectedPiece.x;
        var y = selectedPiece.y;
        var moves = highlightMoves(pieceType, x, y);

        // Highlight possible moves
        for (var i = 0; i < moves.length; i++) {
            var move = moves[i];
            fill(0, 255, 0, 100); // Semi-transparent green for moves
            rect(move[0] * 75, move[1] * 75, 75, 75);
        }
    }
};
drawBoard();
noStroke();
drawPieces();