// We are coming back together. Feel free to subscribe to see the best coding we can do together as a team again.






rectMode(CENTER);
textAlign(CENTER, CENTER);
var idea = floor(random(0, 3));


var img0 = 0;


var tiltedText = function(arr) {
    pushMatrix();
    translate(arr[1], arr[2]);
    rotate(arr[3]);
    for (var i = 0; i < 8; i++) {
        if (i === 0) {
            fill(0);
        } else {
            fill(0, 20 + i * 20, 20 + i * 30);
        }
        text(arr[0], i, i);
    }
    
    noFill();
    strokeWeight(4);
    stroke(84, 181, 222);
    rect(4, 4, arr[4], arr[5], 20);
    
    
    popMatrix();
};
var variance = random(0);


var bouncers = [];

var bouncer = function(i) {
    this.p = new PVector(width / 2, height / 2);

    this.v = new PVector(0, 0);

    this.size = 10;
    this.speed = floor(i / 8) + 1;
    
    
    var angle = (i % 8) * 45;

    this.v.x = cos(angle + variance) * this.speed;
    this.v.y = sin(angle) * this.speed;
    
    this.c0 = color(0, 238, 255);
    this.c1 = color(0, 13, 255);
    
    this.lFactor = [10 + i, 100, 0.01];
    
    this.draw = function() {
        var t = lerpColor(this.c0, this.c1, this.lFactor[0]);
        fill(t);
        noStroke();
        ellipse(this.p.x, this.p.y, this.size, this.size);
    };

    this.update = function() {
        this.p.add(this.v);

        if (this.p.x < 0 || this.p.x > width) {this.v.x *= -1;}
        if (this.p.y < 0 || this.p.y > height) {this.v.y *= -1;}
        
        
        this.lFactor[0] += this.lFactor[2];
        if (this.lFactor[0] < 0 || this.lFactor[0] > this.lFactor[1]) {
            this.lFactor[2] *= -1;
        }
    };

    this.run = function() {
        this.update();
        this.draw();
    };
};

for (var i = 0; i < 32; i++) {
    bouncers.push(new bouncer(i));
}

var racers = [];

var racer = function(i, mag, r, r2) {
    
    this.r = r;
    this.r2 = r2;
    this.size = 10;
    this.mag = mag;
    
    this.c0 = color(0, 238, 255);
    this.c1 = color(0, 13, 255);
    
    this.lFactor = [10 + i, 100, 0.01];
    
    this.draw = function() {
        var t = lerpColor(this.c0, this.c1, this.lFactor[0]);
        fill(t);
        noStroke();
        pushMatrix();
        translate(200, 200);
        rotate(r2 + frameCount + i * this.r);
        if (idea === 0) {
            ellipse(0, this.mag + sin(30 * i + frameCount * 5) * 8, this.size, this.size);
        } else if (idea === 1) {
            ellipse(0, this.mag, this.size, this.size);
        }
        popMatrix();
    };

    this.update = function() {
        this.lFactor[0] += this.lFactor[2];
        if (this.lFactor[0] < 0 || this.lFactor[0] > this.lFactor[1]) {
            this.lFactor[2] *= -1;
        }
        
    };

    this.run = function() {
        this.update();
        this.draw();
    };
};

for (var i = 0; i < 5; i++) {
    racers.push(new racer(i, 20, 70, 0));
}
for (var i = 0; i < 8; i++) {
    racers.push(new racer(i, 37, 44.5, 45));
}
for (var i = 0; i < 12; i++) {
    racers.push(new racer(i, 62, 30.0, 0));
}
for (var i = 0; i < 24; i++) {
    racers.push(new racer(i, 87, 15, 0));
}

var runArr = function(arr) {
    for (var i = 0; i < arr.length; i++) {
        arr[i].run();
    }
};





var dnas = [];

var dna = function(i, width, spacing, offset, offsetY) {
    
    this.y = offsetY + i * spacing;
    this.x = 0 + sin(offset + i * 30) * width;
    this.size = 10;
    
    
    this.c0 = color(255, 0, 34);
    this.c1 = color(4, 255, 0);
    
    this.lFactor = [10 + i, 100, 0.001];
    
    this.draw = function() {
        var t = lerpColor(this.c0, this.c1, this.lFactor[0]);
        fill(t);
        noStroke();
        pushMatrix();
        translate(279, 52);
        ellipse(this.x, this.y, this.size, this.size);
        
        popMatrix();
    };

    this.update = function() {
        this.lFactor[0] += this.lFactor[2];
        if (this.lFactor[0] < 0 || this.lFactor[0] > this.lFactor[1]) {
            this.lFactor[2] *= -1;
        }
        
        this.x = 0 + sin(frameCount + offset + i * 30) * width;
        
    };

    this.run = function() {
        this.update();
        this.draw();
    };
};

for (var i = 0; i < 10; i++) {
    dnas.push(new dna(i, 60, 20, 0, 0));
    dnas.push(new dna(i, 60, 20, 90, 0));
    dnas.push(new dna(i, 60, 20, 180, 0));
    dnas.push(new dna(i, 60, 20, 270, 0));
    
    
    dnas.push(new dna(i, 20, 10, 0, 0));
    dnas.push(new dna(i, 20, 10, 180, 0));
    
    dnas.push(new dna(i, 20, 10, 0, 90));
    dnas.push(new dna(i, 20, 10, 180, 90));
}

var animated = function() {
    
    runArr(bouncers);
    
    if (idea < 2) {
        runArr(racers);
    } else if (idea === 2) {
        runArr(dnas);
    }
    if (frameCount % 500 < 250) {
            textSize(25 + sin(6 * frameCount) * 5);
        } else {
            textSize(25);
        }
        tiltedText(["Re-Introducing", 84, 84, -42, 200, 60]);
        
        if (frameCount % 500 > 250) {
            textSize(45 + sin(6 * frameCount) * 5);
        } else {
            textSize(45);
        }
        if (frameCount > 280) {
            tiltedText(["The Multiverse\nProgrammers", 200, 310, 0, 370, 140]);
        }
};

draw = function() {
    if (img0 === 0) {
        background(0, 0, 0);
        pushMatrix();
        noStroke();
        translate(width/2, 0);
        rotate(-45);
        for (var i = 0; i < 200; i++) {
            fill(255, 30 + i * 0.7);
            rect(-200, 0 + i * 3, 800, 3);
        }
        popMatrix();
        
        
        img0 = get();
    } else {
        image(img0, 0, 0);
        animated();
    }
};














































































































