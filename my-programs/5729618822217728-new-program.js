var xplus = 1;
var x = 0;
frameRate(100);
draw = function() {
    noStroke();
    background(0, 0, 0);
    fill(255, 251, 0);
    rect(150, 20, 100, x);
    x += xplus;
    
    fill(0, 0, 0);
    rect(175, 100, 50, 100);
    rect(180, 70, 40, 100);
    rect(200, 100, 40, 50);
    rect(160, 100, 40, 50);
    rect(175, 200, 20, 50);
    rect(205, 200, 20, 50);
    if (x >= 230){
        xplus = 0;
        fill(0, 255, 230);
        
        rect(185, 80, 10, 5);
        rect(205, 80, 10, 5);
    }
};
