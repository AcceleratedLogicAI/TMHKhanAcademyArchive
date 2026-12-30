// Vertex Tool??? I found a weid glitch in KA that makes your program's name into a spin-offf version, but doesn't make an actual spin-off...https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
var points = [];
mousePressed = function(){
points.push(mouseX, mouseY);
};
keyPressed = function (){
// Giving The Code
    for (var i1 = 0; i1 <= points.length; i1 += 4){ 
    println("line(" + floor(points[0+i1]) + "," + floor(points[1+i1]) + "," + floor(points[2+i1]) + "," + floor(points[3+i1]) + ");");} 
};
draw = function() {
    stroke(0, 0, 0); // Color of Line
    background(255, 255, 255);
    strokeWeight(5);
    for (var i = 0; i <= points.length; i+=4){ 
        point(points[0+i],points[1+i]);
        line(points[0+i],points[1+i],points[2+i],points[3+i]);
    }
};
