// Draw Function
draw = function() {
    strokeWeight(3);
    stroke(82, 186, 63);
    // Background
    background(122, 255, 99);
    // Lines going down
    for (var i = 0; i <= 600;i += 40){
        line(600, i, 0, i);
    }
    for (var i = 0; i <= 600;i += 40){
        line(i, 600, i, 0);
    }
};