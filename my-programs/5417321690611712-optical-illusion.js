draw = function() {
// The Background
stroke(0, 0, 0);
strokeWeight(5);
for (var i = 400; i >= 0; i -= 10){
    noFill();
    ellipse(200, 200, 20, i);
}
fill(255, 255, 255);
rect(100, 100, 200, 200);};