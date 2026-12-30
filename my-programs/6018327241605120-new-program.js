// Variables
var arrowX = 0;
var arrowX2 = 0;
var f = createFont("cursive", 20);
draw = function() {
    background(255, 255, 255);
// Text
fill(230, 173, 0);
textSize(130);
textFont(f, 130);
text("Hawkeye", 20, 200);
var arrow = function(x, y, rot){
// The 
pushMatrix();
translate(x, y);
rotate(rot);
stroke(0, 0, 0);
strokeWeight(2);
// The Last One Is The POINT!!
noFill();
triangle(-20, 5, -20, -5, 0, 0);
// Shaft
line(-20, 0, -100, 0);
// Upper Stuff
line(-90, 0, -95, -5);
line(-80, 0, -85, -5);
// Lower Stuff
line(-90, 0, -95, 5);
line(-80, 0, -85, 5);

popMatrix();};
arrowX += 10;
arrowX += 10;
arrow(arrowX, 180, 0);
arrow(arrowX2, 190, -30);
if (arrowX >= 140){
    arrowX = 140;
    arrowX2 += 10;
}
if (arrowX2 >= 150){
    arrowX2 = 150;
    
}
};