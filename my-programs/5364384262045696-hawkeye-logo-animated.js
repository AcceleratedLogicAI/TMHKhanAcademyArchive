/**Sub for more marvel programs
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
noFill();
// Variables
var arrowX = 0;
var arrowX2 = 0;
var r = 0;
var e = function(x, y, s, r){
// E
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    stroke(0, 0, 0);
    ellipse(0, 0, 80, 80);
    line(0, -55, 0, 55);
    line(-55, 0, 55, 0);
    popMatrix();
};
var f = createFont("cursive", 20);
draw = function() {
    background(255, 255, 255);
    // A
    fill(255, 56, 56);
    noStroke();
    ellipse(160, 160, 100, 100);
    fill(255, 255, 255);
    ellipse(160, 160, 75, 75);
    fill(255, 56, 56);
    ellipse(160, 160, 56.25, 56.25);
    fill(255, 255, 255);
    ellipse(160, 160, 42.1875, 42.1875);
    // E's
    e(370, 170, 0.9, r);
    e(480, 170, 0.9, r);
// Text
fill(230, 173, 0);
textSize(130);
textFont(f, 130);
text("H  wk y ", 20, 200);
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
arrow(arrowX, 160, 0);
arrow(arrowX2, arrowX2, 45);
if (arrowX >= 140){
    arrowX = 140;
    arrowX2 += 10;
}
if (arrowX2 >= 150){
    arrowX2 = 150;
    
}
r = r + 5;
if (r >= 720){
    r-=5;
}
};