var laserSize = 15;
var cat = {
    x: width/2,
    y: height/2,
    size: 50,
    speed: 0.05
};

draw = function() {
    background(102, 71, 17);
    
    //Body(?)
    noStroke();
    fill(255, 170, 0);
    ellipse(cat.x, cat.y, cat.size, cat.size);
    
    //Nose
    fill(240, 113, 200);
    ellipse(cat.x, cat.y + cat.size/6, cat.size/5, cat.size/5);
    
    //Eyes
    fill(38, 38, 38);
    ellipse(cat.x - cat.size/5, cat.y - cat.size/25, cat.size/5, cat.size/5);
    ellipse(cat.x + cat.size/5, cat.y - cat.size/25, cat.size/5, cat.size/5);
    
    //Ears
    fill(255, 170, 0);
    triangle(cat.x - cat.size * 0.6, cat.y - cat.size/2 , cat.x - cat.size/2, cat.y - cat.size/10, cat.x - cat.size * 3/10, cat.y - cat.size * 0.4);
    triangle(cat.x + cat.size * 0.6, cat.y - cat.size/2 , cat.x + cat.size/2, cat.y - cat.size/10, cat.x + cat.size * 3/10, cat.y - cat.size * 0.4);
    
    //Movement
    if (mouseIsPressed && mouseX > cat.x) {
        cat.x += cat.speed * (mouseX - cat.x);
    }
    if (mouseIsPressed && mouseX < cat.x) {
        cat.x -= cat.speed * (cat.x - mouseX);
    }
    if (mouseIsPressed && mouseY > cat.y) {
        cat.y += cat.speed * (mouseY - cat.y);
    }
    if (mouseIsPressed && mouseY < cat.y) {
        cat.y -= cat.speed * (cat.y - mouseY);
    }
    
    //Laser pointer
    if (mouseIsPressed) {
        fill(255, 0, 0);
        ellipse(mouseX, mouseY, laserSize, laserSize);
    }
};