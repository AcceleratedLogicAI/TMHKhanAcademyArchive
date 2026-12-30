var drawAmmoCrate = function(x, y, s, r, type){
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    
    if(type === 0){
        pushMatrix();
        
        stroke(25, 25, 25);
        strokeWeight(9);
    
        rectMode(CENTER);
        
        fill(102, 51, 0);
        rect(-138, 0, 76, 220);
        rect(-46, 0, 76, 220);
        rect(46, 0, 76, 220);
        rect(138, 0, 76, 220);
        
        rect(0, -55, 367, 75);
        rect(0, 55, 367, 75);
        
        strokeWeight(11);
        fill(83, 112, 84);
        rect(0, 0, 316, 154, 42);
        
        strokeWeight(8);
        fill(137, 167, 138);
        rect(-96, 0, 19, 92, 42);
        rect(-32, 0, 19, 92, 42);
        rect(32, 0, 19, 92, 42);
        rect(96, 0, 19, 92, 42);
        
        popMatrix();
    }
    else if(type === 1){
        pushMatrix();
        translate(0, -82);
        
        stroke(25, 25, 25);
        strokeWeight(9);
    
        rectMode(CORNER);
        
        fill(102, 51, 0);
        rect(-175, -100, 76, 364);
        rect(-84, -100, 76, 364);
        rect(7, -100, 76, 364);
        rect(98, -100, 76, 364);
        
        
        rectMode(CENTER);
        rect(0, -27, 367, 75);
        rect(0, 81, 367, 75);
        rect(0, 191, 367, 75);
        
        strokeWeight(11);
        fill(83, 112, 84);
        rect(0, 0, 316, 154, 42);
        
        strokeWeight(8);
        fill(137, 167, 138);
        rect(-96, 0, 19, 92, 42);
        rect(-32, 0, 19, 92, 42);
        rect(32, 0, 19, 92, 42);
        rect(96, 0, 19, 92, 42);
        
        translate(0, 164);
        strokeWeight(11);
        fill(83, 112, 84);
        rect(0, 0, 316, 154, 42);
        
        strokeWeight(8);
        fill(137, 167, 138);
        rect(-96, 0, 19, 92, 42);
        rect(-32, 0, 19, 92, 42);
        rect(32, 0, 19, 92, 42);
        rect(96, 0, 19, 92, 42);
        popMatrix();
    }
    
    rectMode(CORNER);
    popMatrix();
};

drawAmmoCrate(200, 105, 0.6, 0, 0);
drawAmmoCrate(200, 290, 0.4, 0, 1);
