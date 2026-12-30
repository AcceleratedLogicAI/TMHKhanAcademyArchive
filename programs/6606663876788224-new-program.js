var PlayerBlock = function(x, y, s, col){
    var highlightThickness = s / 8;
    
    noStroke();
    rectMode(CENTER);
    
    fill(col);
    rect(x, y, s, s);
    
    fill(0, 50);
    beginShape();
    vertex(x - s / 2, y + s / 2);
    vertex(x - s / 2 + highlightThickness, y + s / 2 - highlightThickness);
    vertex(x + s / 2 - highlightThickness, y + s / 2 - highlightThickness);
    vertex(x + s / 2 - highlightThickness, y - s / 2 + highlightThickness);
    vertex(x + s / 2, y - s / 2);
    vertex(x + s / 2, y  + s / 2);
    endShape(CLOSE);
    
    fill(255, 80);
    beginShape();
    vertex(x - s / 2, y + s / 2);
    vertex(x - s / 2 + highlightThickness, y + s / 2 - highlightThickness);
    vertex(x - s / 2 + highlightThickness, y - s / 2 + highlightThickness);
    vertex(x + s / 2 - highlightThickness, y - s / 2 + highlightThickness);
    vertex(x + s / 2, y - s / 2);
    vertex(x - s / 2, y - s / 2);
    endShape(CLOSE);
};

/*
// Soft Pastels
PlayerBlock(20, 20, 40, color(255, 182, 193));
PlayerBlock(60, 20, 40, color(135, 206, 250));
PlayerBlock(100, 20, 40, color(152, 251, 152));
PlayerBlock(140, 20, 40, color(255, 218, 185));

// Vibrant Tones
PlayerBlock(220, 20, 40, color(255, 99, 71));
PlayerBlock(260, 20, 40, color(255, 165, 0));
PlayerBlock(300, 20, 40, color(255, 215, 0));
PlayerBlock(340, 20, 40, color(144, 238, 144));
*/
// Bold Primary Colors
PlayerBlock(50, 50, 100, color(255, 69, 0));
PlayerBlock(150, 50, 100, color(255, 140, 0));
PlayerBlock(250, 50, 100, color(0, 128, 255));
PlayerBlock(350, 50, 100, color(0, 204, 102));
/*
// Spring Palette
PlayerBlock(220, 65, 40, color(255, 192, 203));
PlayerBlock(260, 65, 40, color(255, 160, 122));
PlayerBlock(300, 65, 40, color(173, 216, 230));
PlayerBlock(340, 65, 40, color(144, 238, 144));

// Tropical Vibes
PlayerBlock(20, 110, 40, color(255, 127, 80));
PlayerBlock(60, 110, 40, color(255, 255, 102));
PlayerBlock(100, 110, 40, color(102, 205, 170));
PlayerBlock(140, 110, 40, color(135, 206, 250));

// Nature's Colors
PlayerBlock(220, 110, 40, color(222, 184, 135));
PlayerBlock(260, 110, 40, color(255, 228, 181));
PlayerBlock(300, 110, 40, color(147, 112, 219));
PlayerBlock(340, 110, 40, color(143, 188, 143));

// Fresh Greens
PlayerBlock(20, 155, 40, color(124, 252, 0));
PlayerBlock(60, 155, 40, color(127, 255, 0));
PlayerBlock(100, 155, 40, color(0, 255, 127));
PlayerBlock(140, 155, 40, color(0, 250, 154));

// Cozy Browns
PlayerBlock(220, 155, 40, color(210, 105, 30));
PlayerBlock(260, 155, 40, color(139, 69, 19));
PlayerBlock(300, 155, 40, color(160, 82, 45));
PlayerBlock(340, 155, 40, color(205, 133, 63));

// Sunset Tones
PlayerBlock(20, 200, 40, color(255, 99, 71));
PlayerBlock(60, 200, 40, color(255, 140, 0));
PlayerBlock(100, 200, 40, color(255, 69, 0));
PlayerBlock(140, 200, 40, color(255, 165, 0));

// Bright Accents
PlayerBlock(220, 200, 40, color(255, 105, 180));
PlayerBlock(260, 200, 40, color(255, 20, 147));
PlayerBlock(300, 200, 40, color(0, 255, 255));
PlayerBlock(340, 200, 40, color(255, 255, 0));

// Pastel Hues
PlayerBlock(20, 245, 40, color(175, 238, 238));
PlayerBlock(60, 245, 40, color(219, 112, 147));
PlayerBlock(100, 245, 40, color(238, 130, 238));
PlayerBlock(140, 245, 40, color(255, 182, 193));

// Ocean Blues
PlayerBlock(220, 245, 40, color(0, 128, 128));
PlayerBlock(260, 245, 40, color(70, 130, 180));
PlayerBlock(300, 245, 40, color(95, 158, 160));
PlayerBlock(340, 245, 40, color(176, 224, 230));

// Warm Yellows
PlayerBlock(20, 290, 40, color(255, 255, 0));
PlayerBlock(60, 290, 40, color(255, 215, 0));
PlayerBlock(100, 290, 40, color(240, 230, 140));
PlayerBlock(140, 290, 40, color(238, 232, 170));

// Muted Reds
PlayerBlock(220, 290, 40, color(220, 20, 60));
PlayerBlock(260, 290, 40, color(255, 69, 0));
PlayerBlock(300, 290, 40, color(205, 92, 92));
PlayerBlock(340, 290, 40, color(233, 150, 122));

// Bright Greens
PlayerBlock(20, 335, 40, color(127, 255, 0));
PlayerBlock(60, 335, 40, color(124, 252, 0));
PlayerBlock(100, 335, 40, color(173, 255, 47));
PlayerBlock(140, 335, 40, color(0, 255, 127));

// Rich Purples
PlayerBlock(220, 335, 40, color(128, 0, 128));
PlayerBlock(260, 335, 40, color(147, 112, 219));
PlayerBlock(300, 335, 40, color(186, 85, 211));
PlayerBlock(340, 335, 40, color(216, 191, 216));

// Cool Grays
PlayerBlock(20, 380, 40, color(169, 169, 169));
PlayerBlock(60, 380, 40, color(128, 128, 128));
PlayerBlock(100, 380, 40, color(192, 192, 192));
PlayerBlock(140, 380, 40, color(211, 211, 211));
*/