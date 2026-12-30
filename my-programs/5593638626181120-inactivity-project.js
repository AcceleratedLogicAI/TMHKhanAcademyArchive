// Variables
var scene1 = [];
// Draw Function
draw = function() {
    background(240, 240, 240);
    fill(255, 0, 0);
        text(pmouseX + ", " + pmouseY, 20, 20);
    if (mouseIsPressed){
        strokeWeight(10);
        point(pmouseX, pmouseY);
        scene1.push(pmouseX, pmouseY);
        
    }
    
};
