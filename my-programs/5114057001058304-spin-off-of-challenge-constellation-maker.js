var xPositions = [];
var yPositions = [];

background(9, 5, 59);
var drawStars = function() {
    
    
    imageMode(CENTER);
    for (var i = 0; i < yPositions.length; i++) {
        noStroke();
        ellipse(xPositions[i], yPositions[i], 1, 1);
    }
};

draw = function() {

mouseDragged = function(){
        xPositions.push(mouseX);
        yPositions.push(mouseY);
        drawStars();};
        
    
};
mouseDragged = function(){
println(xPositions);};