/** New Zealand **/
// Base
pushMatrix();
rotate(40);
noStroke();
fill(0, 255, 34);
rect(275, 0, 20, 70);
popMatrix();
// Vertex Tool???
var points = [];
mousePressed = function(){
points.push(mouseX, mouseY);
};
draw = function() {
    stroke(255, 0, 0);
    background(191, 76, 76);
    strokeWeight(5);
    for (var i = 0; i <= points.length; i+=4){
        point(points[0+i],points[1+i]);
        line(points[0+i],points[1+i],points[2+i],points[3+i]);
    }
    // Giving The Code
    for (var i1 = 0; i1 <= points.length; i1++){ 
    println("point(" + points[0+i1] + "," + points[1+i1] + "," + points[2+i1] + "," + points[3+i1] + ");");
    
    }
};
