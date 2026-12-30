// Variables
var f = createFont("cursive", 20);
var f2 = createFont("serif", 20);

textFont(f, 130);

var quiver = []; // holds the arrows
var arrow = function(x, y, x2, y2, rot, v){
    this.x = x;
    this.y = y;
    this.x2 = x2;
    this.y2 = y2;
    this.v = v;
    this.rot = rot;
    this.drawHead = true;
    this.arrowSpeed = 20;
    this.draw = function() {
        // The 
        pushMatrix();
        translate(this.x, this.y);
        rotate(rot);
        stroke(0, 0, 0);
        strokeWeight(2);
        // The Last One Is The POINT!!
        fill(179, 179, 179);
        if (this.drawHead) { // head of the arrow if not in the target
            triangle(-20, 5, -20, -5, 0, 0);
        }
        
        // Shaft
        strokeWeight(5);
        line(-22, 0, -100, 0);
        
        strokeWeight(2); // fletchings
        stroke(154, 14, 156);
        fill(154, 24, 168);
        quad(-91, 0, -83, 0, -90, -6, -105, -9);
        quad(-92, 0, -83, 0, -90, 6, -105, 9);
        
        
        
        // Lower Stuff // guide streak
        stroke(178, 48, 207);
        line(-86, -1, -99, -8);
        line(-86, 1, -99, 8);
        
        // notch
        noFill(); 
        stroke(0);
        line(-110, 2, -102, 2);
        line(-110, -2, -102, -2);
        popMatrix();
    };
    
    this.update = function() {
        if (this.x < this.x2) {
            this.x += this.v[0];
        } else if (this.x > this.x2) {
            this.x -= this.v[0];
            if (this.x < this.x2) {
                this.x = this.x2;
                
            }
        }
        
        if (this.y < this.y2) {
            this.y += this.v[1];
        } else if (this.y > this.y2) {
            this.y -= this.v[1];
            if (this.y < this.y2) {
                this.y = this.y2;
                this.drawHead = false;
            }
        }
        
        
        
    };
    this.run = function() {
        this.draw();
        for (var i = 0; i < this.arrowSpeed; i++) {
            this.update();
        }
    };
};

quiver.push(new arrow(308, 600, 152, 149, -104, [0.379, 1.01]));
quiver.push(new arrow(376, 1000, 376, 132, -93, [1, 1.01]));
quiver.push(new arrow(519, 1400, 519, 132, -89, [1, 1.01]));
// three arrows given a position to start and stop a rotation and a velocity

var fade = 400;
var skinColor = color(255, 212, 168);
var fadeInMask = function(x, y) {
    if (fade > 0) {
        fade--;
    }
    textFont(f2, 162);
    strokeWeight(1);
    noStroke();
    pushMatrix();
    translate(x, y);
    fill(0, 0, 0);
    ellipse(0, 0, 226, 130);
    ellipse(0, 61, 262, 250);
    fill(skinColor);
    ellipse(0, 136, 209, 137);
    
    fill(150, 36, 150);
    text("H", -60, 52);
    fill(112, 10, 112);
    triangle(-35, 100, 145, -70, 145, 140);
    triangle(35, 100, -145, -70, -145, 140);
    
    fill(skinColor);
    ellipse(60, 85, 50, 50);
    ellipse(-60, 85, 50, 50);
    
    fill(255, 255, 255);
    ellipse(-60, 85, 30, 30);
    fill(22, 222, 192);
    ellipse(-60, 85, 20, 20);
    fill(0, 0, 0);
    ellipse(-60, 85, 8, 8);
    
    
    fill(255, 255, 255);
    ellipse(60, 85, 30, 30);
    fill(22, 222, 192);
    ellipse(60, 85, 20, 20);
    fill(0, 0, 0);
    ellipse(60, 85, 8, 8);
    
    // mouth
    
    fill(232, 135, 130);
    arc(0, 157, 110, 58, 0, 180);
    
    fill(247, 151, 91);
    arc(0, 160, 100, 46, 0, 180);
    
    fill(255, 255, 255);
    arc(0, 163, 87, 24, 0, 181);
    
    
    noFill();
    stroke(176, 176, 176);
    arc(0, 163, 87, 11, 0, 181);
    noStroke();
    
    
    
    
    
    popMatrix();
};




draw = function() {
    background(54, 64, 201);
    fadeInMask(300, 370); // runs the fade in mask
    
    fill(54, 64, 201, fade);
    rect(0, 0, width, height); // fades out
    
    // Shadow Text behind
    fill(0, 0, 0);
    textSize(130);
    textFont(f, 130);
    
    text("Hawkeye", 20, 200);
    // Text
    fill(121, 21, 143);
    text("Hawkeye", 22, 203);

    for (var i = 0; i < quiver.length; i++) {
        quiver[i].run(); // run the arrows
    }
};







