
var pops = function(x) {
    this.dead = false;
    this.p = [x, 180];
    this.v = [random(-2, 2), random(-5, -2)];
    this.s = 2;
    this.gravity = 0.02;
    this.draw = function() {
        noStroke();
        fill(199, 199, 8);
        ellipse(this.p[0], this.p[1], this.s, this.s);
    };
    this.update = function() {
        if (this.s < 15) {
            this.s += 0.3;
        }
        this.p[0] += this.v[0];
        this.p[1] += this.v[1];
        this.v[1] += this.gravity;
        if (this.v[1] > 6) {
            this.v[1] = 6;
        }
        if (this.p[1] > 450) {this.dead = true;}
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};

var tornado = function() {
    this.charging = [0, 200];
    this.p = [130, 200];
    this.onFire = false;
    this.line = [];
    this.offSets = [];
    this.c1s = [];
    this.c2s = [];
    this.popCorns = [];
    
    this.addLine = function(arr) {
        var colors = [color(150 + floor(random(0, 30)), 0, 0), color(255 - floor(random(0, 30)), 255 - floor(random(0, 100)), 0)];
        var colors2 = [color(155 + floor(random(0, 40))), color(170 + floor(random(70, 140)))];
        
        this.c1s.push(colors[floor(random(colors.length))]);
        this.c2s.push(colors2[0]);
        this.line.push(arr);
        this.offSets.push([random(-2, 2), random(-2, 2), random(0.9, 1.3), random(0.9, 1.3), 3]);
        
    };
    this.addLines = function() {
        for (var i = 0; i < 30; i++) {
            this.addLine([70 - i * 5, 1 + i * 1.0]);
        }
    };
    this.addLines();
    this.reset = function() {
        this.onFire = false;
        this.p[0] = 130;
        this.charging[0] = 0;
    };
    this.drawPops = function() {
        for (var i = this.popCorns.length-1; i >= 0; i--) {
            this.popCorns[i].run();
            if (this.popCorns[i].dead) {
                this.popCorns.splice(i, 1);
            }
        }
    };
    this.draw = function() {
        pushMatrix();
        translate(this.p[0], this.p[1]);
        strokeWeight(3);
        
        
        if (this.onFire) {
            for (var i = 0; i < this.line.length; i++) {
                var t = this.line[i];
                var t2 = this.offSets[i];
                stroke(this.c1s[i]);
                line(-t[1] + t2[0], t[0] + t2[1], t[1] + t2[0], t[0] + t2[1]);
            }
        } else if (!this.onFire) {
            
            for (var i = 0; i < this.line.length; i++) {
                var t = this.line[i];
                var t2 = this.offSets[i];
                
                stroke(this.c2s[i]);
                line(-t[1] + t2[0], t[0] + t2[1], t[1] + t2[0], t[0] + t2[1]);
            }
        }
        popMatrix();
        this.drawPops();
    };
    this.update = function() {
        for (var i = 0; i < this.offSets.length; i++) {
            var t2 = this.offSets[i];
            t2[0] += t2[2];
            if (t2[0] > t2[4] || t2[0] < -t2[4]) {
                t2[2] *= -1;
            }
            t2[1] += t2[3];
            if (t2[1] > t2[4] || t2[1] < -t2[4]) {
                t2[3] *= -1;
            }
        }
        if (!this.onFire) {
            this.charging[0]++;
            if (this.charging[0] >= this.charging[1]) {
                this.onFire = true;
            }
        } else {
            if (this.p[0] > 200) {
                if (frameCount % 10 === 0) {
                    this.popCorns.push(new pops(this.p[0]));
                }
            }
            this.p[0]++;
            if (this.p[0] > 450) {
                this.reset();
            }
        }
    };
    this.run = function() {
        this.draw();
        this.update();
        this.drawPops();
    };
};

var horribleDisasters = [];

horribleDisasters.push(new tornado());

draw = function() {
    noStroke();
    background(0, 0, 0);
    fill(255, 0, 0);
    quad(0, 0, 138, 0, 100, 400, 0, 400);
    fill(0, 0, 0);
    text("West on Fire", 18, 200);
    
    fill(13, 143, 43);
    quad(138, 0, 269, 0, 306, 400, 100, 400);
    fill(0, 0, 0);
    text("Middle America Tornados\n+ corn in many states", 133, 200);
    
    fill(20, 198, 204);
    quad(269, 0, 400, 0, 400, 400, 304, 400);
    fill(0, 0, 0);
    text("Frozen Ice Tundra\nin the East", 298, 200);
    
    
    for (var i in horribleDisasters) {
        horribleDisasters[i].run();
    }
};

