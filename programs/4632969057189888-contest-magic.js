/**
        
                    Contest: Magic
    
         I have completed __% of Khan Academy's 
        'Intro to JS' and have been programming 
                    for __ months.
    
          I would prefer to be placed in the
          [Beginner, Intermediate, Advanced]
                       bracket
                       
    
    TODO:
     - Fill out statements above
     - Save your entry as a spin-off of this program
     - Have fun!

**/

//{


// Particles
var Particle = function(init) {
    this.pos = init.position || new PVector(width/2, height/2);
    this.accel = init.acceleration || new PVector(0.1, 0.2);

    this.velocity = init.velocity || new PVector(0, 0);

    this.lifespan = init.lifespan || 200;
    this.maxLife = this.lifespan;
    this.deathRate = init.deathRate || 1;
    
    this.size = init.size || random(1,3);
    this.color = init.color || color(255,0,0);
    // color(235 + random(-10,10), 191 + random(-10,10), 61 + random(-10,10));
    this.transparency = init.transparency || 1; // 0 - 1
};
Particle.prototype.isAlive = function() {
    // checks to see if particle is alive (on screen and within its lifespan)
    return this.lifespan > 0 && 
        this.pos.x > 0 && 
        this.pos.x < width &&
        this.pos.y > 0 &&
        this.pos.y < height;
};
Particle.prototype.update = function() {
    // updates particle's position, acceleration, and lifespan
    this.velocity.add(this.accel);
    this.pos.add(this.velocity);
    this.lifespan -= this.deathRate;
    
    this.transparency = this.lifespan/this.maxLife; // transparency is based on lifespan - fades completely once the lifespan reaches 0
};
Particle.prototype.draw = function() {
    // draws the particle
    noStroke();
    fill(this.color, this.transparency * 255);
    ellipse(this.pos.x, this.pos.y, this.size, this.size);
};
Particle.prototype.run = function() {
    // helper function to combine update + draw
    this.update();
    this.draw();
};

// Magic Hat
function magicHat(x, y, s, rabbitEars) {
    pushMatrix();
    translate(x + 30, y - 15);

    scale(s / 553);
    noStroke();
    
    // the hat
    fill(40);
    rect(50, 150, 300, 250);
    arc(200, 397, 298.5, 35, 0, 180);
    
    // banner
    fill(227, 63, 63);
    rect(50, 175, 300, 75);
    arc(200, 248, 300, 20, 0, 180);
    for (var i = 0; i < 30; i++) {
        fill(255, 255, 255, 20 - i);
        arc(200, 188 + i, 300, 20 + i, 0, 180);
    }
    
    
    // brim
    fill(40);
    ellipse(200, 160, 450, 100);
    for (var i = 0; i < 30; i++) {
        fill(40 + i/4);
        rect(63 + i, 121, 10, 79);
        rect(131 - i, 119, 10, 85);
    }
    
    fill(5);
    ellipse(200, 147.5, 325, 62.5);
    
    if(rabbitEars) {
        
        fill(230);
        
        // left ear
        beginShape();
        vertex(85, 162.5);
        vertex(135, 175.4);
        curveVertex(145, 105);
        vertex(110, 15);
        curveVertex(75, 115);
        vertex(85, 170.1);
        endShape(CLOSE);
        
        // right ear
        beginShape();
        vertex(231, 117);
        vertex(262.5, 176);
        curveVertex(265, 105);
        vertex(210, 20);
        curveVertex(195, 115);
        vertex(205, 178);
        endShape(CLOSE);
        
        fill(255, 171, 251);
        
        // inside left ear
        beginShape();
        vertex(95, 162.5);
        vertex(129, 174.4);
        curveVertex(138, 115);
        vertex(112, 29);
        curveVertex(80, 118);
        vertex(93, 170.1);
        endShape(CLOSE);
        
        // inside right ear
        beginShape();
        vertex(221, 117);
        vertex(255.8, 176);
        curveVertex(258, 108);
        vertex(212, 30);
        curveVertex(201, 115);
        vertex(211, 178);
        endShape(CLOSE);
        
    }
    
    popMatrix();
}
function rabbitEars(x, y, s) {
    pushMatrix();
    translate(x + 30, y - 15);

    scale(s / 553);
    noStroke();
    
    fill(230);
        
    // left ear
    beginShape();
    vertex(85, 162.5);
    vertex(135, 175.4);
    curveVertex(145, 105);
    vertex(110, 15);
    curveVertex(75, 115);
    vertex(85, 170.1);
    endShape(CLOSE);
    
    // right ear
    beginShape();
    vertex(231, 117);
    vertex(262.5, 176);
    curveVertex(265, 105);
    vertex(210, 20);
    curveVertex(195, 115);
    vertex(205, 178);
    endShape(CLOSE);
    
    fill(255, 171, 251);
    
    // inside left ear
    beginShape();
    vertex(95, 162.5);
    vertex(129, 174.4);
    curveVertex(138, 115);
    vertex(112, 29);
    curveVertex(80, 118);
    vertex(93, 170.1);
    endShape(CLOSE);
    
    // inside right ear
    beginShape();
    vertex(221, 117);
    vertex(255.8, 176);
    curveVertex(258, 108);
    vertex(212, 30);
    curveVertex(201, 115);
    vertex(211, 178);
    endShape(CLOSE);
    
    popMatrix();
}

// Gradient
function getGradient() {
    var mainColor = color(108, 119, 217);
    var blurVal = 30;
    background(0);
    noStroke();
    
    for (var i = 0; i < 600; i ++) {
        // fill(mainColor);
        noFill();
        stroke(lerpColor(mainColor, color(0), i/600));
        // fill(lerpColor(color(0), mainColor, i/100),10);
        pushMatrix();
            
            translate(width/2 + blurVal, height/2 + blurVal);
            ellipse(0, 0, i*1.3, i);
        popMatrix();
    }
    
    filter(BLUR, blurVal);
    return get(0,0,600,600);
}
var gradient = gradient || getGradient();

// Particle Colors
var colors = [
    color(255, 255, 168), // yellow
    color(148, 244, 255), // blue
    color(238, 150, 255) // pink
];
var curColor = 0;
var getColor = function() {
    // returns the "next" color in the cycle for particle gradient
    
    // increment curColor by random amount
    curColor += random(-1, 5);
    
    // currently this is hard-coded - might want to change so you can add as many colors as you want
    curColor = curColor % 300;
    var lerpPercent = (curColor % 100) / 100;
    // println(curColor + "," + lerpPercent);
    
    if (curColor < 100) {
        return lerpColor(colors[0], colors[1], lerpPercent);
    }
    else if (curColor < 200) {
        return lerpColor(colors[1], colors[2], lerpPercent);
    }
    else {
        return lerpColor(colors[2], colors[0], lerpPercent);
    }
};

var particles = [];
var origin = new PVector(width/2, 310);

draw = function() {
    // Background
    image(gradient, 0,0);
    
    // Typography
    //{
    //Contest: Magic letters
    pushMatrix(); //M
        scale(1.3);
        translate(110, 50);
        stroke(255, 255, 255);
        fill(255, 255, 255, 0);
        strokeWeight(7);
        bezier(25, 108, 23, 17, 44, 40, 47, 89);
        bezier(67, 108, 67, 30, 63, 29, 47, 89);
        
        strokeWeight(6);
        //A
        bezier(82, 108, 93, 86, 92, 76, 98, 73);
        bezier(106, 108, 105, 86, 101, 76, 98, 73);
        line(83, 93, 101, 93);
        line(91, 96, 101, 96);
        
        //G
        bezier(122, 102, 107, 84, 137, 62, 142, 75);
        bezier(121, 101, 131, 108, 148, 108, 152, 102);
        bezier(132, 94, 130, 86, 163, 87, 152, 102);
        
        //I
        bezier(170, 72, 167, 86, 170, 87, 170, 107);
        strokeWeight(3.8);
        bezier(174, 50, 158, 47, 158, 69, 174, 62);
        bezier(171, 54, 180, 45, 191, 54, 174, 62);
        bezier(171, 54, 170, 55, 162, 60, 162, 65);
        
        //C
        strokeWeight(6);
        bezier(212, 77, 207, 66, 185, 76, 184, 96);
        bezier(212, 98, 211, 109, 182, 111, 184, 96);
    popMatrix();

    //CONTEST
    pushMatrix();
        scale(1.0);
        translate(33,- 15);
        strokeWeight(4);
        
        //C
        bezier(209, 81, 210, 89, 195, 90, 201, 81);
        bezier(209, 81, 207, 66, 185, 76, 184, 96);
        bezier(212, 98, 211, 109, 182, 111, 184, 96);
        
        //O
        bezier(228, 93.05, 211, 92, 219, 118, 231, 101);
        bezier(227, 96, 232, 94, 238, 95, 228, 104);
        bezier(227, 96, 223, 101, 220, 102, 220, 108);
        bezier(240, 108, 241, 103, 237, 103, 241, 92);
        bezier(249, 108, 254, 108, 255, 92, 249, 86);
        line(241, 93, 249, 108);
        
        //T
        bezier(261, 109, 259, 108, 262, 92, 266, 86);
        bezier(265, 92, 278, 98, 268, 79, 266, 86);
        bezier(265, 92, 257, 90, 255, 79, 257, 86);
        
        //E
        bezier(281, 92, 267, 113, 274, 111, 285, 108);
        line(278, 92, 288, 92);
        line(274, 100, 284, 100);
        
        //S
        bezier(305, 92, 297, 86, 283, 102, 299, 98);
        bezier(293, 107, 297, 115, 312, 104, 300, 98);
        bezier(293, 107, 290, 102, 301, 103, 298, 104);
        
        //T
        bezier(313, 109, 312, 108, 312, 92, 316, 86);
        bezier(318, 92, 331, 98, 318, 79, 316, 86);
        bezier(318, 92, 310, 90, 305, 79, 307, 86);
        
        point(330, 99);
        point(330, 108);
    popMatrix();
    
    pushMatrix();
        scale(0.5);
        translate(330, 1035);
        strokeWeight(8);
        stroke(255, 255, 255);
        //D
        line(150, 85, 150, 115);
        bezier(145, 78, 146, 65, 179, 76, 173, 94);
        bezier(144, 105, 132, 118, 174, 105, 173, 94);
        line(50, 85, 50, 115);
        bezier(45, 78, 46, 65, 79, 76, 73, 94);
        bezier(44, 105, 32, 118, 74, 105, 73, 94);
        //E
        bezier(89, 74, 75, 113, 82, 111, 100, 108);
        line(84, 73, 108, 72);
        line(82, 90, 97, 90);
        bezier(269, 74, 255, 113, 262, 111, 280, 108);
        line(264, 73, 288, 72);
        line(262, 90, 277, 90);
        
        //A
        bezier(108, 108, 121, 86, 121, 76, 127, 73);
        bezier(136, 108, 134, 86, 129, 76, 127, 73);
        line(112, 93, 133, 93);
        line(114, 96, 133, 96);
        //L
        bezier(189, 74, 175, 113, 182, 111, 200, 108);
        //I
        bezier(210, 72, 207, 86, 210, 87, 210, 107);
        strokeWeight(3.8);
        bezier(214, 50, 198, 47, 198, 69, 214, 62);
        bezier(211, 54, 220, 45, 231, 54, 214, 62);
        bezier(211, 54, 210, 55, 202, 60, 202, 65);
        //N
        strokeWeight(8);
        bezier(225, 108, 223, 75, 218, 48, 247, 108);
        bezier(249, 108, 256, 91, 250, 68, 247, 65);
        //:
        point(297, 87);
        point(297, 100);
        
        // 10/2
        bezier(315, 78, 333, 73, 324, 66, 325, 70);
        line(325, 70, 325, 112);
        ellipse(354, 92, 31, 43);
        bezier(403, 68, 392, 44, 394, 134, 376, 124);
        bezier(417, 81, 404, 51, 480, 74, 413, 116);
        bezier(452, 113, 436, 122, 431, 102, 413, 116);
        ellipse(473, 80, 23, 25);
        ellipse(473, 104, 23, 25);
    popMatrix();
    //}
    
    // Magic Hat
    magicHat(125, 225, 400);
    
    // Particles
    //{
    // draw particles and remove "dead" ones
    var temp = [];
    for (var i = 0; i < particles.length; i++) {
        if (particles[i].isAlive()) {
            temp.push(particles[i]);
            particles[i].run();
        }
    }
    particles = temp;
    
    // add new particle based on position of origin
    particles.push(
        new Particle({
            position : new PVector(origin.x + random(-10, 10), origin.y + random(-10, 10)),
            acceleration: new PVector(random(-0.005, 0.005), random(-0.05, -0.025)),
            color : getColor()
        })
    );
    
    // used to get spiral effect
    origin.x = cos(millis()/4) * 75 + width/2;
    origin.y = sin(millis()/4) * 5 + 310;
    
    // println(particles.length);
    
    //}
    
    // Rabbit Ears
    rabbitEars(125, 225, 400);
};


//}