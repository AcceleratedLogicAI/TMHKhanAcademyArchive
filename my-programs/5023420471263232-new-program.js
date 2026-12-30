// The Variables
var elliX = 35;
// The Draw Function
draw = function() {
    background(189, 136, 136);
noStroke();
fill(255, 0, 0);
ellipse(20, 20, 20, 20);
ellipse(elliX, 10, 10, 10);
ellipse(35, 30, 10, 10);
elliX++;
if (elliX === 45){
elliX--;
}
if (elliX === 40){
elliX = 35;
}
};
