// 7/12/2021
// The Variables
var rot = 861;
var vel = 0;
var col = color(0, 0, 0);
noStroke();
// The Draw Function
draw = function() {
    rectMode(CENTER);
    pushMatrix();
    translate(200, 200);
    rotate(rot);
    image(getImage("avatars/aqualine-sapling"), 20, 20, 100, 100);
    image(getImage("avatars/duskpin-sapling"), 20, 137, 100, 100);
    fill(col);
    rect(20, 20, 20, 20);
    rot++;
    col++;
    popMatrix();
    
};
