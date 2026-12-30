// Number of planets
var NUM_BODIES = 3;

// 'cold' or 'bw' or 'rainbow'
var THEME = 'cold';

// Show a duplicate planet system where a single planet is offset by a tenth of a pixel
// Demonstrates chaotic nature of system
var GHOST_PLANETS = false;

// Disable for high NUM_BODIES
var RESET_ON_OUT_OF_BOUNDS = true;

// Tries to automatically balance the taste of 
// many constants. Recommended values: 1-10
// Alternatively, manually set them below...
var SOFTENING = 2;

// Force of gravity
var ACC_SCALE = 130;

// How far off the edge planets can travel before resetting simulation
var EDGE_PADDING = 10;
if(!RESET_ON_OUT_OF_BOUNDS){
    EDGE_PADDING = Infinity;
}
// Friendliness of collisions via extra distance in some abritrary dimension
var EXTRA_DIST = 25*pow(2,SOFTENING);

var TYPICAL_DIST = 300;
// Speed of simulation
var TIME_SCALE = (sq(TYPICAL_DIST) + EXTRA_DIST)/(sq(TYPICAL_DIST) + 100);


var BODY_RADIUS = 10;
var VEL_RAND_SCALE = min(1,sq(100)/sq(EXTRA_DIST));
var INIT_DISTRIBUTION = 100;


var themes = {
    cold: {
        minHue: 130,
        maxHue: 230,
        saturation: 255,
    },
    rainbow: {
        minHue: 0,
        maxHue: 210,
        saturation: 200,
    },
    bw: {
        minHue: null,
        maxHue: null,
        saturation: null
    }
};
function Vector2D(x, y){
    this.x = x;
    this.y = y;
}
Vector2D.prototype.plus = function(v){
    return new Vector2D(this.x+v.x, this.y+v.y);
};
Vector2D.prototype.minus = function(v){
    return this.plus(v.timesScalar(-1));
};
Vector2D.prototype.timesScalar = function(k){
    return new Vector2D(this.x*k, this.y*k);
};
Vector2D.prototype.magnitude = function(){
    return Math.sqrt(Math.pow(this.x,2) + Math.pow(this.y,2));
};
Vector2D.prototype.unit = function(){
    return this.timesScalar(1 / this.magnitude());
};
Vector2D.prototype.distanceTo = function(v){
	return Math.sqrt( Math.pow(v.x-this.x, 2) + Math.pow(v.y-this.y, 2) );
};


function Body(c) {
    this.color = c;
    this.pos = new Vector2D(random(200-INIT_DISTRIBUTION, 200+INIT_DISTRIBUTION), random(200-INIT_DISTRIBUTION, 200+INIT_DISTRIBUTION));
    this.vel = new Vector2D(random(-1,1)*VEL_RAND_SCALE, random(-1,1)*VEL_RAND_SCALE);
}

var frames = 0;
Body.prototype.draw = function() {
    noStroke();
    fill(this.color);
    if(THEME === 'rainbow'){
        fill((hue(this.color)+frames*2)%255, saturation(this.color), brightness(this.color), alpha(this.color));
    }else if(THEME === 'bw'){
        fill(0,0,0,alpha(this.color));
    }
    ellipse(this.pos.x, this.pos.y, BODY_RADIUS, BODY_RADIUS);
};
function System(bodies){
    this.bodies = bodies;
    this.normalize();
}
System.prototype.normalize = function(){
    var totalVel = new Vector2D(0,0);
    for(var i in this.bodies){
        totalVel = totalVel.plus(this.bodies[i].vel);
    }
    var velAdjust = totalVel.timesScalar(-1/this.bodies.length);
    for(var i in this.bodies){
        this.bodies[i].vel = this.bodies[i].vel.plus(velAdjust);
    }
    
    var totalPos = new Vector2D(0,0);
    for(var i in this.bodies){
        totalPos = totalPos.plus(this.bodies[i].pos);
    }
    var posAdjust = totalPos.timesScalar(-1/this.bodies.length);
    for(var i in this.bodies){
        this.bodies[i].pos = this.bodies[i].pos.plus(posAdjust).plus(new Vector2D(200,200));
    }
};
System.prototype.run = function(){
    this.update();
    
    this.draw();
};
System.prototype.update = function(){
    this.normalize();
    for(var i in this.bodies){
        this.bodies[i].pos = this.bodies[i].pos.plus(this.bodies[i].vel.timesScalar(TIME_SCALE));
    }
    for(var i in this.bodies){
        for(var j in this.bodies){
            if(i === j){
                continue;
            }
            // j on i
            var dist = sqrt(sq(this.bodies[i].pos.distanceTo(this.bodies[j].pos)) + EXTRA_DIST);
            var mag = ACC_SCALE/sq(dist);
            var dir = this.bodies[j].pos.minus(this.bodies[i].pos).unit();
            var acc = dir.timesScalar(mag);
            this.bodies[i].vel = this.bodies[i].vel.plus(acc.timesScalar(TIME_SCALE));
            if (abs(200 - this.bodies[i].pos.x) > 200 + EDGE_PADDING){
                this.reset();
            } else if (abs(200 - this.bodies[i].pos.y) > 200 + EDGE_PADDING){
                this.reset();
            }
        }
    }
};

System.prototype.draw = function(){
    for(var i in this.bodies){
       this.bodies[i].draw();
    }
};




var sys2 = new System([]);

System.prototype.reset = function(){
    if(this === sys2){
        return;
    }
    for(var i in this.bodies){
       this.bodies[i] = new Body(this.bodies[i].color);
    }
    
    var clonedBodies = [];
    for (var i in this.bodies){
        var body = new Body(color(hue(this.bodies[i].color),saturation(this.bodies[i].color),brightness(this.bodies[i].color),30));
        body.pos.x = this.bodies[i].pos.x + 0.1;
        body.pos.y = this.bodies[i].pos.y;
        body.vel.x = this.bodies[i].vel.x;
        body.vel.y = this.bodies[i].vel.y;
        clonedBodies.push(body);
    }
    sys2.bodies = clonedBodies;
    this.normalize();
};

colorMode(HSB);

var bodies = [];

var minHue = themes[THEME].minHue;
var maxHue = themes[THEME].maxHue;
var hueDiff = (maxHue - minHue) / max(1,NUM_BODIES - 1);

for(var i=0; i < NUM_BODIES; i++){
    bodies.push(new Body(color(minHue + i*hueDiff, themes[THEME].saturation, 255)));
}
var sys = new System(bodies);
sys.bodies[0].pos.x+=2000;

mouseReleased = function(){
    sys.reset();
};

background(0);
var draw = function() {
    frames++;
    fill(0,0,0,40);
    if(THEME === 'bw'){
        fill(0, 0, 255,70);
    }
    rect(-10,-10,420,420);
    sys.run();
    if(GHOST_PLANETS){
        sys2.run();
    }
};
