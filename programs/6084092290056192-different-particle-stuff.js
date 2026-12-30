// a thing

// global variables {
var randomGen = new Random(1);
// }

// useful functions {

// parameters:
// - center: number that is center of random distribution
// - range: total deviation from center in both directions
// returns: random value in uniform distribution
// effects: none
function random_centered(center, range) {
    return random(-1, 1) * range + center;
}

// parameters:
// - center: number that is center of random distribution
// - range: total deviation from center in both directions
// returns: random value in triangular distribution
// effects: none
function triangular(center, range) {
    return (random_centered(center, range) + random_centered(center, range)) / 2;
}

// parameters:
// - center: number that is center of random distribution
// - range: total deviation from center in both directions
// returns: random value in normal/gaussian distribution
// effects: none
function gaussian(center, range) {
    return randomGen.nextGaussian() * range + center; 
}

// parameters:
// - c: base color
// - r: red variation
// - g: green variation
// - b: blue variation
// - a: transparency variation
// - distribution: random distribution to use
// returns: color with variation
// effects: none
function vary_color(c, r, g, b, a, distribution) {
    var result;
    if (distribution === "uniform") {
        result = color(random_centered(red(c), r), random_centered(green(c), g), random_centered(blue(c), b), random_centered(alpha(c), a));
    }
    else if (distribution === "triangle") {
        result = color(triangular(red(c), r), triangular(green(c), g), triangular(blue(c), b), triangular(alpha(c), a));
    }
    else if (distribution === "normal") {
        result = color(gaussian(red(c), r), gaussian(green(c), g), gaussian(blue(c), b), gaussian(alpha(c), a));
    }
    
    result = color(constrain(red(result), 0, 255), constrain(green(result), 0, 255), constrain(blue(result), 0, 255), constrain(alpha(result), 0, 255));
    
    return result;
}

function fade_color(c, a) {
    return color(red(c), green(c), blue(c), a);
}
// }

// particle class {

function Particle(x, y, w, h, xv, yv, xa, ya, shape, color, fadeSpeed, fadeAccel, hollow) {
    this.x = x; // number | pixels (position)
    this.y = y; // number | pixels (position)
    this.w = w; // number | pixels (size)
    this.h = h; // number | pixels (size)
    this.xv = xv; // number | pixels (velocity)
    this.yv = yv; // number | pixels (velocity)
    this.xa = xa; // number | pixels (acceleration)
    this.ya = ya; // number | pixels (acceleration)
    this.shape = shape; // string | "rect" or "ellipse"
    this.color = color; // custom | color()
    this.opacity = 255;
    this.fadeSpeed = fadeSpeed; // number | color opacity (speed)
    this.fadeAccel = fadeAccel; // number | color opacity (acceleration)
    this.hollow = hollow; // boolean
}

// parameters: none
// returns: none
// effects: particle is drawn and moved
Particle.prototype.display = function() {
    if (this.hollow) {
        noFill();
        stroke(fade_color(this.color, this.opacity));
    }
    else {
        noStroke();
        fill(fade_color(this.color, this.opacity));
    }
    
    if (this.shape === "rect") {
        rect(this.x - this.w / 2, this.y - this.h / 2, this.w, this.w);
    }
    else if (this.shape === "ellipse") {
        ellipse(this.x, this.y, this.w, this.h);
    }
    
    this.xv += this.xa;
    this.yv += this.ya;
    this.x += this.xv;
    this.y += this.yv;
    this.opacity -= this.fadeSpeed;
    this.fadeSpeed += this.fadeAccel;
};

Particle.prototype.is_gone = function(xmin, xmax, ymin, ymax, buffer) {
    return (this.x < (xmin - buffer) ||
        this.x > (xmax + buffer) ||
        this.y < (ymin - buffer) ||
        this.y > (ymax + buffer) ||
        this.opacity <= 0);
};

// }

// particle manager class {

function ParticleManager() {
    this.particles = [];
}
ParticleManager.prototype.burst = function(x, y, size, color_, maxVel, rgbVary, fadeSpeed, numParticles) {
    for (var i = 0; i < numParticles; i++) {
        this.particles.push(new Particle(x, y, size, size, triangular(0, maxVel), triangular(0, maxVel), 0, 0, "rect", vary_color(color_, rgbVary, rgbVary, rgbVary, 0, "normal"), fadeSpeed, 0, false));
    }
};
ParticleManager.prototype.run = function() {
    pushStyle();
    for (var i = 0; i < this.particles.length; i++) {
        this.particles[i].display();
        if (this.particles[i].is_gone(0, width, 0, height, 10)) {
            this.particles.splice(i, 1);
            i--;
        }
    }
    popStyle();
};

var pm = new ParticleManager();
// }

// main {
draw = function() {
    background(255);
    pm.run();
    if (frameCount % 40 === 0) {
        pm.burst(random(width), random(height), 10, color(random(0), random(255), random(0)), 3, 40, 3, 10);
    }
};
// }







