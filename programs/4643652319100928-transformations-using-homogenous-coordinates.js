
/**
 * Multiplies two matrices together
 */
var multiplyMatrices = function(matrix1, matrix2) {
    if (matrix1[0].length !== matrix2.length) {
        throw "incompatible matrices";
    }
    var solution = [];
    for (var i = 0; i < matrix1.length; i++) {
        var temp = [];
        for (var j = 0; j < matrix2[0].length; j++) {
            
            var entry = 0;
            for (var m1 = 0; m1 < matrix1[0].length; m1++) {
                entry = entry + matrix1[i][m1] * matrix2[m1][j];
            }
            temp[j] = entry;
            
        }
        solution[i] = temp;
    }
    return solution;
};

/**
 * Prints out a matrix according to the parameters given
 */
var displayMatrix = function(matrix, x, y, w, h, color) {
    
    stroke(color);
    strokeWeight(h / 50);
    line(x, y, x, y + h);
    line(x, y, x + h * 0.10, y);
    line(x, y + h, x + h * 0.10, y + h);
    
    line(x + w, y, x + w, y + h);
    line(x + w, y, x + w - h * 0.10, y);
    line(x + w, y + h, x + w - h * 0.10, y + h);

    
    fill(color);
    textAlign(LEFT, TOP);
    textFont(createFont("monospace"));
    textSize(h * 0.3);
    for (var i = 0; i < matrix.length; i++) {
        for (var j = 0; j < matrix[0].length; j++) {
            text(matrix[i][j], x + j * w * 0.35 + 30 * h * 0.005, y + i * h * 0.32);
        }
    }
    
};

var a = 0;
var h = 0;
var k = 0;
var s = 1.0;
var t = 1.0;

var translator = [
    [1, 0, h],
    [0, 1, k],
    [0, 0, 1],
];

var rotator = [
    [cos(a), -sin(a), 0],
    [sin(a), cos(a), 0],
    [0, 0, 1]
];

var scaler = [
    [s, 0, 0],
    [0, t, 0],
    [0, 0, 1],
];

var x = [
    [0],
    [0],
    [1]
];


for (var i = 0; i < 12; i++) {
    for (var j = 0; j < 12; j++) {
        stroke(230, 230, 230);
        strokeWeight(1);
        line(0, j * 50, width, j * 50);
        line(j * 50, 0, j * 50, height);
    }
}
stroke(0, 0, 0);
line(300, 0, 300, height);
line(0, 300, width, 300);

fill(0, 0, 0);
textSize(20);
text("x = ", 370, 62);
text("=>", 462, 62);
displayMatrix(x, 410, 30, 40, 50, color(0, 0, 0));


x = multiplyMatrices(translator, x);
x = multiplyMatrices(scaler, x);
x = multiplyMatrices(rotator, x);



displayMatrix(translator, 30, 30, 100, 50, color(255, 0, 0));
displayMatrix(rotator, 30, 90, 140, 50, color(242, 222, 0));
displayMatrix(scaler, 30, 150, 140, 50, color(0, 217, 4));


displayMatrix(x, 500, 30, 75, 51, color(0, 0, 0));

translate(300, 300);

noStroke();
ellipse(x[0], x[1], 20, 20);

