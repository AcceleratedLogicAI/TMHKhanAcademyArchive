// The Variables
var btn1x = 0;
var btn1y = 0;
var btn1w = 0;
var btn1h = 0;
var rot = 0;
var bulletPlace = 0;
// The Draw Function
draw = function() {
// The Background
background(86, 191, 186);
// The Gun
pushMatrix();
translate(width/2, height/2);
var a = atan2(mouseY-height/2, mouseX-width/2);
fill(0, 44, 64);
translate(0, 0);
rotate(a);

fill(145, 5, 5);
ellipse(bulletPlace, 0, width/5, 20);
rect(-12, -5, width/5, 10);

popMatrix();
if (mouseIsPressed){
bulletPlace = bulletPlace + 1;

}
if (a === (20, 20)){
    fill(0, 0, 0);
    textSize(20);
    text(20, 20, 20);
}

};
