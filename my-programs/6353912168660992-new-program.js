// The Variables
var lhX = 0;
var rhx = 0;
draw = function() {
    // The Background
    background(193, 219, 0);
// The Left Hand
strokeWeight(5);
fill(255, 255, 0);
rect(lhX + 100, 230, 10, 40);
lhX--;
if (lhX <= -10){
lhX++;
}
// The Back
rect(100, 200, 50, 100);
// The Windshield
fill(0, 166, 255);
rect(100, 200, 50, 20);
// The Roof Windshield
rect(110, 240, 30, 30, 10);

};
