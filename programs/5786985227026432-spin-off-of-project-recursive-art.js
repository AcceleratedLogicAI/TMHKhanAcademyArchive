var randomColor = function() {
    return color(random(0, 255), random(0, 255), random(0, 255));
};

var drawRandomShape = function(x, y, size) {
    if (size > 20) {
        ellipse(x, y, size, size);
    } else {
        rect(x - size / 2, y - size / 2, size, size);
    }
};

var drawShape = function(x, y, size, xOffset, yOffset) {
    stroke(randomColor());
    drawRandomShape(x, y, size);
    
    var newSize = size / 1.4;
    if (newSize >= 2) {
        drawShape(x - xOffset / 2, 
                  y - yOffset, 
                  newSize, 
                  xOffset - newSize, 
                  yOffset - newSize);
        drawShape(x - xOffset, 
                  y - yOffset / 2, 
                  newSize, 
                  xOffset + newSize, 
                  yOffset + newSize);
    }
};

noFill();
drawShape(width/2, height/2, 80, 0, 0);
