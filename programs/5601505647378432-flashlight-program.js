


/*
Loop Protector
Credit to Daniel (@Dkareh)
*/
(function() {return this;})().LoopProtector.prototype.leave = function() {};

/** CUSTOMIZABLES! **/

var cellSize = 10;// Size of light pixels (gets laggy below 5)

var lightColor = color(39, 104, 145); // Color of the light

var gridlines = !true; // If this is on and you change the cell size, restart for this to take effect.

var img = getImage("avatars/spunky-sam"); // The image
var imgX = width / 1.5; // The image's X position
var imgY = height / 6; // The image's Y position

/** END OF CUSTOMIZABLES! **/


//{


imageMode(CENTER);

background(0, 0);
for (var i = 0;i <= max(width, height);i += cellSize) {
    line(0, i, width, i);
    line(i, 0, i, height);
}

var bg = get();

noStroke();

while (width % cellSize !== 0) {
    cellSize ++;
}

draw = function() {
    background(red(lightColor), green(lightColor), blue(lightColor), 255);
    
    image(img, imgX, imgY);
    
    
    for (var i = -width / cellSize;i < width / cellSize;i ++) {
        if ((floor(mouseX / cellSize) - i) * cellSize >= width) {
            continue;
        }
        else if ((floor(mouseX / cellSize) - i) * cellSize < 0) {
            break;
        }
        for (var j = -height / cellSize;j < height / cellSize;j ++) {
            if ((floor(mouseY / cellSize) - j) * cellSize >= height) {
                continue;
            }
            else if ((floor(mouseY / cellSize) - j) * cellSize < 0) {
                break;
            }
            fill(0, abs((255 / (width / cellSize) * (i))) + abs((255 / (height / cellSize) * (j))));
            rect((floor(mouseX / cellSize) - i) * cellSize, (floor(mouseY / cellSize) - j) * cellSize, cellSize, cellSize);
        }
    }
    if (gridlines) {
        image(bg, 0, 0);
    }
};
//}


