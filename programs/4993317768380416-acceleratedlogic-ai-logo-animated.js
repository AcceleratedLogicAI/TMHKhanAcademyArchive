// original project https://www.khanacademy.org/computer-programming/acceleratedlogic-ai-logo/6737513768402944



var gearDepth = 22;
var speed = 0.40;

var orbiters = [];

var orbiter = function(array) {
    this.p = [];
    this.pLengthMax = 60;
    
    this.sizes = [array[1], array[2]];
    this.radiusSize = array[0];
    this.offSet = array[3];
    this.colorBright = color(0, 150, 255);
    this.colorDark = color(8, 8, 117);
    
    this.angle = 0;
    this.speed = 0.45;
    
    this.draw = function() {
        for (var i = 0; i < this.p.length; i++) {
            
            var colorAmount = i / (this.p.length - 1);
            
            var currentColor = lerpColor(
                this.colorDark,
                this.colorBright,
                colorAmount
            );
            
            fill(currentColor);
            noStroke();
            
            
            
            ellipse(
                this.p[i][0],
                this.p[i][1],
                this.sizes[1],
                this.sizes[1]
            );
            
            
            
        }
        
        if (this.p.length > 0) {
            var t = this.p.length-1;
            fill(0, 55, 255);
            ellipse(this.p[t][0], this.p[t][1], this.sizes[0], this.sizes[0]);
        }
        
    };
    
    this.update = function() {
        
        this.angle += this.speed;
        
        var x = cos(this.angle + this.offSet) * this.radiusSize;
        var y = sin(this.angle + this.offSet) * this.radiusSize;
        
        this.p.push([x, y]);
        
        if (this.p.length > this.pLengthMax) {
            this.p.shift();
        }
    };
    
    this.run = function() {
        this.draw();
        this.update();
    };
};

orbiters.push(new orbiter([160, 10, 8, 0]));
orbiters.push(new orbiter([140, 8, 6, -15]));
orbiters.push(new orbiter([180, 6, 4, -30]));

draw = function() {
    background(0, 0, 0);

    pushMatrix();
    translate(200, 200);
    rotate(frameCount * speed);
    fill(9, 25, 161);
    ellipse(0, 0, 210, 210);

    noFill();
    strokeWeight(2);
    stroke(0, 128, 255);
    ellipse(0, 0, 120, 120);

    strokeWeight(8);
    stroke(0, 128, 255);
    ellipse(0, 0, 80, 80);
    strokeWeight(5);

    noFill();
    stroke(0, 128, 255);

    beginShape();

    for (var i = 0; i < 14; i++) {
        var angle = i * 360 / 14;
        var nextAngle = angle + 360 / 14;

        var toothWidth = 360 / 14 * 0.27;

        vertex(
            cos(angle - toothWidth) * 100,
            sin(angle - toothWidth) * 100
        );

        vertex(
            cos(angle - toothWidth) * (100 + gearDepth),
            sin(angle - toothWidth) * (100 + gearDepth)
        );

        vertex(
            cos(angle + toothWidth) * (100 + gearDepth),
            sin(angle + toothWidth) * (100 + gearDepth)
        );

        vertex(
            cos(angle + toothWidth) * 100,
            sin(angle + toothWidth) * 100
        );
    }

    endShape(CLOSE);
    
    
    for (var i = 0; i < orbiters.length; i++) {
        orbiters[i].run();
    }
    
    
    
    noStroke();
    fill(0, 0, 0);
    ellipse(0, 0, 40, 40);

    popMatrix();
};



