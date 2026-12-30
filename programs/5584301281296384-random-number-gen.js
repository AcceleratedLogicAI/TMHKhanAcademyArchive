//sus

    
var txt = "Click";

var rando = function(lo, hi) {
    
    return(floor(random(lo, hi)));
};

draw = function() {
    
    background(0);
    fill(255);
    textSize(50);
    textFont(createFont('comic sans ms'));
    textAlign(CENTER, CENTER);
    text(txt, 200, 200);
};

mousePressed = function() {
    txt = rando(0, 43);
};

void(random() || 0);
