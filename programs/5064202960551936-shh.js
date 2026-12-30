//poggers dolphin, nate :)

//dont vote this it aint kwality

var dolphin = function(x, y, size, rotation) {
    noStroke();
    
    pushMatrix();
    rotate(rotation || 0);
    translate(x, y);
    scale(size);
    
    // body
    fill(0, 157, 255);
    beginShape();
    vertex(192,63);
    bezierVertex(165,99,148,154,150,197);
    bezierVertex(96,130,116,32,192,63);
    endShape();
    
    // mouth
    beginShape();
    vertex(210,58);
    bezierVertex(172,80,170,110,167,97);
    bezierVertex(155,89,186,38,212,55);
    endShape();
    
    // spoiler
    beginShape();
    vertex(143,117);
    bezierVertex(124,120,134,104,88,121);
    bezierVertex(81,85,198,50,143,117);
    endShape();
    
    // flipper
    beginShape();
    vertex(104,230);
    bezierVertex(137,207,125,166,128,167);
    bezierVertex(128,188,163,218,156,244);
    bezierVertex(139,216,122,229,100,230);
    endShape();
    
    popMatrix();
};

draw = function() {
    background(255, 255, 255);
    dolphin(10, 10, 1.0);
};