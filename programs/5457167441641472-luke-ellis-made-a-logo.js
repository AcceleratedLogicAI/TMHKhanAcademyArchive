/* Cool Logo drawing. Not official Logo however; not creative enough. . .
------------------------------------------------------------------------------------------------*/

draw = function() { 
    background(16, 230, 102);
    
    var f18 = createFont("Monotype Corsiva", 95);
    textFont(f18, 95);
    fill(255, 43, 0);
    text("Luke" , 115, 166);
    text("Ellis", 115, 260); // Text 
    
    strokeWeight(5);
    line(125, 100, 290, 100);
    line(125, 275, 290, 275); // Lines above and below text 
    
    strokeWeight(1);
    for(var x = 1; x < 400; x += 2) {
    line (x^2, 1, x, 399);
    } // Makes multiple horizontal lines that are close together

    for(var y = 1; y < 400; y += 2) {
    line (1 , y^2, 399, y);
    } // Makes multiple vertical lines that are close together
    
    
};
