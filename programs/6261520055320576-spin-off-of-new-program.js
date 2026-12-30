// You have to spin the thing fast, or else it won't work.
var score = 0;
var side = 0;
// The Draw Function
draw = function() {
var a = atan2(mouseY-height/2, mouseX-width/2);
// The Background
background(86, 191, 186);
// The Gun
pushMatrix();
translate(width/2, height/2);
translate(0, 0);
rotate(a);
noStroke();
fill(255, 255, 255);
rect(0, 0, 100, 10);
popMatrix();
text(a, 200, 20);
text(score, 20, 20);
mouseMoved = function(){
    if (dist(pmouseX, pmouseY, mouseX, mouseY) >= 70){
score++;
}
};

};
