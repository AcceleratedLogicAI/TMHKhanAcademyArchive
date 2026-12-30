var TEXTWORDS = 850; // right text
var textwords = -550; // left text
var Outereye = 850; // right eye
var Innereye = 850; // right eye
var outereye = -250; // left eye
var innereye = -250; // left eye
var redmouth = 850; // right mouth
var bluemouth = -250; // left mouth
var redRect = -550; // left side
var blueRect = 850; // right side
draw = function() {
    background(0, 0, 0); // background
    
    
    // outer edge of the wanted poster
    fill(171, 130, 101);
    rect(156, 96, 300, 400);
    
    // inner edge of the wanted poster
    fill(181, 115, 62);
    rect(166, 104, 280, 380);
    
    // the wanted text
    fill(0, 0, 0);
    textSize(75);
    text("Wanted", 166, 166);
    
    // the picture outer edge
    fill(171, 130, 101);
    rect(208, 185, 200, 200);
    
    // the picture inner edge
    fill(181, 115, 62);
    rect(213, 190, 190, 190);
    
    // the reward text
    fill(0, 0, 0);
    textSize(25);
    text("$50,000 reward", 220, 410);
    
    // the name text
    fill(0, 0, 0);
    textSize(25);
    text("thieves: ninja turtles", 190, 440);
    
    // the pizza box
    fill(171, 130, 101);
    rect(235, 210, 150, 150);
    
    // the circle in the middle of the pizza box
    fill(171, 130, 101);
    strokeWeight(9);
    stroke(181, 115, 62);
    ellipse(311, 280, 100, 100);
    
    // the font for the text
    pushMatrix();
    var f = createFont("cursive");
    textFont(f);
    fill(181, 115, 62);
    textSize(22);
    text("PIZZA", 275, 289);
    popMatrix();
    
    
    
    noStroke();
    
    
    fill(255, 0, 0);
    rect(redRect, 0, 300, 600);
    
    fill(13, 0, 255);
    rect(blueRect, 0, 300, 600);
    
    fill(13, 0, 255);
    textSize(50);
    text("Pizza Pizza", textwords, 50);
    
    
    fill(255, 0, 0);
    textSize(50);
    text("Pizzzzaa!!!!!!!", TEXTWORDS, 50);
    
    
    fill(255, 0, 0);
    stroke(13, 0, 255);
    strokeWeight(5);
    arc(bluemouth, 341, 217, 183, 91, 177);
    
    fill(13, 0, 255);
    stroke(255, 0, 0);
    strokeWeight(5);
    arc(redmouth, 341, 217, 183, 3, 91);
    
    noStroke();
    
    fill(13, 0, 255);
    ellipse(outereye, 242, 70, 70);
    
    fill(255, 0, 0);
    ellipse(innereye, 242, 50, 50);
    
    fill(255, 0, 0);
    ellipse(Outereye, 242, 70, 70);
    
    fill(13, 0, 255);
    ellipse(Innereye, 242, 50, 50);
    
    
         if (textwords < 10) {
        textwords += 1;
    } else if (textwords >= 10) {
        textwords += 0;
    }
    
    
    
        if (TEXTWORDS > 304) {
        TEXTWORDS -= 1;
    } else if (TEXTWORDS <= 304) {
        TEXTWORDS += 0;
    }
    
    
    
    
                if (Outereye > 369) {
        Outereye -= 1;
    } else if (Outereye <= 369) {
        Outereye += 0;
    }
    
    
    
    
    
    
    
            if (Innereye > 380) {
        Innereye -= 1;
    } else if (Innereye <= 380) {
        Innereye += 0;
    }
    
    
    
    
    
    
    
    
    
    
    
         if (outereye < 227) {
        outereye += 1;
    } else if (outereye >= 227) {
        outereye += 0;
    }
    
    
    
    
    
    
    
         if (innereye < 240) {
        innereye += 1;
    } else if (innereye >= 240) {
        innereye += 0;
    }
    
    
    
    
    
    
    
    
    if (redmouth > 302) {
        redmouth -= 1;
    }
    
    
    
    
    
    if (bluemouth < 299) {
        bluemouth += 1;
    }
    
    if (redRect < 0) {
        redRect += 1;
    }
    
    if (blueRect > 300) {
        blueRect -= 1;
    }
};