var xPos = 10;
var yPos = 100;

var x = 370;
var y = 10;

draw = function() {
    background(20, 24, 51);
    fill(242, 239, 194);
    ellipse(xPos, yPos, 10, 10);
    
    xPos += 2;
    yPos += 0.5;
    
    ellipse(x, y, 10, 10);
    
    x += -2;
    y += 0.5;
};



