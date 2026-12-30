

var ROT_SPEED = 0.8; // Change to make the rays go faster or slower
var SCALE_SPEED = 2; // Change to make the sun shrink or grow faster or slower

var rays = [];
var rayRot = 0;
var sunScale = 1;

var Ray = function(x, y, rot) {
    this.x = x;
    this.y = y;
    this.rot = rot;
};
Ray.prototype.display = function() {
    this.move = sin(frameCount*14)*4;
    
    pushMatrix();
    translate(this.x, this.y);
    
    rotate(this.rot+rayRot);
    fill(255, 136, 0);
    beginShape();
    curveVertex(-70,-20); 
    curveVertex(-51-this.move,-98); 
    curveVertex(-38+this.move*2,-141); 
    curveVertex(-26-this.move,-114); 
    curveVertex(-20+this.move,-91);
    curveVertex(-23,-70);
    curveVertex(-55,-54); 
    curveVertex(-57+this.move,-83); 
    curveVertex(-50-this.move,-100); 
    curveVertex(-41,-105); 
    endShape();
    
    
    popMatrix();
};

var glasses = function() {
    fill(82, 82, 82);
    stroke(0, 0, 0);
    strokeWeight(3);
    pushMatrix();
    translate(200, 200);
    beginShape();
    vertex(8, -8);
    vertex(-8, -8);
    bezierVertex(-8, 4, -9, 12, -12, 15);
    bezierVertex(-27, 26, -60, 26, -70, 15);
    bezierVertex(-83, 1, -81, -29, -76, -28);
    bezierVertex(-67, -36, -20, -35, -9, -29);
    vertex(-8, -14);
    vertex(9, -14);
    vertex(10, -28);
    bezierVertex(20, -35, 67, -36, 76, -28);
    bezierVertex(81, -28, 85, 1, 71, 15);
    bezierVertex(60, 26, 27, 26, 12, 15);
    bezierVertex(9, 12, 7, 4, 8, -8);
    endShape();
    
    fill(0, 0, 0);
    quad(-72, -32, -90, -32, -90, -25, -80, -17);
    quad(72, -32, 90, -32, 90, -25, 80, -17);
    
    popMatrix();
    noStroke();
    
    fill(153, 153, 153);
    quad(127, 205, 155, 168, 164, 168, 132, 214);
    quad(143, 219, 177, 168, 190, 175, 157, 222);
    quad(214, 216, 240, 168, 251, 168, 222, 218);
    quad(239, 221, 265, 168, 276, 177, 256, 219);
   
};

for(var r = 0; r<10; r++) {
    rays.push(new Ray(196, 204, r*200));
}

var draw = function() {
    background(201, 255, 255);
    sunScale = 1+sin(frameCount*SCALE_SPEED)/8;
    
    pushMatrix();
    translate(200-200*sunScale, 200-200*sunScale);
    scale(sunScale);
    noStroke();
    for(var i = 0; i<10; i++) {
        fill(255, 220, 107);
        pushMatrix();
        translate(200, 197);
        rotate(i*36);
        translate(9, -89);
        beginShape();
        vertex(0, -32);
        bezierVertex(0, -48, 32, 14, 0, 13);
        bezierVertex(-23, 9, 3, -18, 0, -35);
        endShape();
        popMatrix();
    }
    for(var r = 0; r<rays.length; r++) {
        rays[r].display();   
    }
    
    fill(255, 196, 0);
    ellipse(width/2, height/2, 170, 170);
    
    for(var i = 0; i<36; i++) {
        fill(255, 219, 89, 30);
        ellipse(200, 200, i*4, i*4);
    }
    glasses();
    
    fill(227, 9, 9);
    beginShape();
    vertex(146, 239);
    bezierVertex(180, 244, 220, 242, 258, 239);
    vertex(258, 239);
    bezierVertex(218, 268, 182, 268, 146, 239);
    endShape();
    
    fill(255, 135, 135);
    beginShape();
    vertex(182, 258);
    bezierVertex(190, 244, 219, 249, 222, 258);
    vertex(200, 261);
    endShape();
    popMatrix();
    
    rayRot+=ROT_SPEED;
    
    
    
    
    
};