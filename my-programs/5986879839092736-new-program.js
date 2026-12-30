var px = 300;
var py = 300; 
var x = 0;
var y = 0;
draw = function() {
if (keyIsPressed && keyCode === RIGHT){
x = x + 1;
}
if (keyIsPressed && keyCode === LEFT){
    x = x - 1;
}
if (keyIsPressed && keyCode === UP){
   y = y - 1;
}
if (keyIsPressed && keyCode === DOWN){
    y = y + 1;
}
background(255, 0, 0);
rect(x, y, 20, 20);
rect(px, py, 20, 20);
// The AI Kill
if (x >= px - 100 && x <= px + 100 && y <= py + 100 && y >= py - 100){
    println("cd");
}

};
