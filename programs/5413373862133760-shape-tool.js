// Shape Tool?????????????  click to usehttps://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
var points = [];
mousePressed = function(){
points.push(mouseX, mouseY);
points.push(mouseX, mouseY);
};
keyPressed = function (){
// Giving The Code
    println("beginShape();");
    for (var i1 = 0; i1 <= points.length - 4; i1 += 4){ 
    println("vertex(" + points[0+i1] + "," + points[1+i1] + "," + points[2+i1] + "," + points[3+i1] + ");");} 
    println("endShape();");
};
draw = function() {
    stroke(0, 0, 0); // Color of Line
    background(255, 255, 255);
    strokeWeight(5);
    beginShape();
    for (var i = 0; i <= points.length; i+=4){ 
        vertex(points[0+i],points[1+i],points[2+i],points[3+i]);
    }
    endShape();
};
