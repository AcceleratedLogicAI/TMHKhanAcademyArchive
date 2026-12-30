/*

creating a 3D game from scratch.

Arrows/WASD to move, mouse to look around

For the purposes of this 3D engine, x and y are the ground plane. Z is the vertical axis, with negative z-coords being at higher altitudes than positive. Points exist at objectively defined locations in this space. New subjective coordinates with an origin at a stationary camera are calculated on a frame-by-frame basis. The camera is fixed and the points translate and rotate around it.

todo:
    √ add z dimension to rendering
    √ pitch/yaw rotations
    roll rotation
    
    triangles
        construct from clockwise points
        whether or not to draw the triangle (clipping, facing)
        calc surface normal
        calc lighting based on light direction
        calc fog
        sort triangles based on depth
        
    ground path
        single path
        branching paths
        islands
        
    mesh
        basic vertical walls based on 2D ground path
        turn walls into steep canyon
            trianglize wall
            deform wall
        island meshes
        tunnel meshes
        transition from cliff to tunnel
        
        
*/

var mouse = {
    x: 0,
    y: 0,
};

var keys = {};
function keyPressed() {
    keys[keyCode] = true;
    keys[key] = true;
}
function keyReleased() {
    delete keys[keyCode];
    delete keys[key];
}

function Camera(x, y, z, rot, alt) {
    this.x = x;
    this.y = y;
    this.z = z;
    
    this.rot = rot || 0;
    this.alt = alt || 0;
    
    this.fov = width/2;
    this.planeDist = width*0.5;
    
    this.sinRot = sin(rot);
    this.cosRot = cos(rot);
    
    this.sinAlt = sin(alt);
    this.cosAlt = cos(alt);
    
    this.speed = 3;
}
Camera.prototype.update = function() {
    
    this.rot = mouse.x;
    this.sinRot = sin(this.rot);
    this.cosRot = cos(this.rot);
    
    mouse.y = constrain(mouse.y, -90, 90);
    this.alt = mouse.y;
    this.sinAlt = sin(this.alt);
    this.cosAlt = cos(this.alt);
    
};
Camera.prototype.move = function() {
    var fwd = 0, strafe = 0;
    if(keys.w || keys[UP]) {
        fwd -= this.speed;
    }
    if(keys.s || keys[DOWN]) {
        fwd += this.speed;
    }
    
    if(keys.a || keys[LEFT]) {
        strafe -= this.speed;
    }
    if(keys.d || keys[RIGHT]) {
        strafe += this.speed;
    }
    
    this.x += fwd*this.sinRot - strafe*this.cosRot;
    this.y += fwd*this.cosRot + strafe*this.sinRot;
    
    if(keys[32]) {
        this.z += this.speed;
    }
    if(keys[16]) {
        this.z -= this.speed;
    }
};
var cam = new Camera(200, 200, 200, 0);

function Point(x, y, z) {
    this.trueX = x;
    this.trueY = y;
    this.trueZ = z;
    
    this.x = x;
    this.y = y;
    this.z = z;
}
Point.prototype.calcPos = function() {
    var x = this.trueX - cam.x;
    var y = this.trueY - cam.y;
    var z = this.trueZ - cam.z;
    
    // this transforms a point in a similar way to a turret gun.
    // first rotate around the vertical axis. This is the compass direction the gun faces
    this.x = x*cam.cosRot - y*cam.sinRot;
    this.y = y*cam.cosRot + x*cam.sinRot;
    
    // next, rotate up and down for elevation like the barrel of the gun.
    this.z = z*cam.cosAlt - this.y*cam.sinAlt;
    this.y = this.y*cam.cosAlt + z*cam.sinAlt;
    
};
Point.prototype.render = function() {
        
    if(this.y < -40) {
        point(200*this.x/this.y + 200, 200 + 200*this.z/this.y);
    }
};


var points = [];
for(var x = 0; x <= 400; x += 40) {
    for(var y = 0; y <= 400; y += 40) {
        for(var z = 0; z <= 400; z += 40) {
            points.push(new Point(x, y, z));
        }
    }
}


// pointer lock code by SupremeChicken (more info inside) [
// (@SupremeChicken1235 - kaid_1105778867105888964182564)
// https://www.khanacademy.org/computer-programming/i/5006027257626624
var scopeOut = function(p) {
    return function(){return this;}()[p];
};
var handleMove = function(e) {
    if(!scopeOut('document').pointerLockElement) {return;}
    mouse.x += e.movementX;
    mouse.y += e.movementY;
};
var mousePressed = function() {
    scopeOut('document').getElementById('output-canvas').requestPointerLock();
    scopeOut('document').getElementById('output-canvas').onmousemove = handleMove;
};
// ]

draw = function() {
    background(255);
    
    cam.update();
    cam.move();
    
    strokeWeight(3);
    for(var i = 0; i < points.length; i++) {
        points[i].calcPos();
        points[i].render();
    }
    
    
    fill(255, 0, 0);
    text(cam.rot + "\n" + cam.alt, 10, 20);
};

