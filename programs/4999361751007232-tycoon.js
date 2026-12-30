

/***************************
 
  
  
 
 
   click the button to get money
 
   move with wasd
 
   rotate the camera with the left and right arrow keys

   move the camera up and down with the up and done arrow keys
 
  
    
      

       subscribe to wolf games 
       
    https://www.khanacademy.org/computer-programming/wolf-games/4877978087047168


****************************/

var g = createGraphics(width, height, P3D);

g.lights();
g.noStroke();
g.directionalLight(  55, 55, 65, 0, 236, 0);

var upgrades = {};
var appearBlocks = [];
var keys = [];
var clickHeld = false;
var invincibleTimer = 0;
var canJump = false;
var level = 1;
var gravity = 0;
var swing = 0;
var levelBuilt = false;
var money = 0;
var playerBodyAngle = 0; 
var moveSpeed = 10;

var yaw = 0;
var btnX = 20;
var btnY = 50;
var btnW = 100;
var btnH = 30;
var moveX = 0;
var mouseCamMode = true;
var moveZ = 0;
var lastClickFrame = 0;
var p = {
    x: 0,
    y: 0,
    z: 0,
    w: 150,
    h: 299,
    l: 150
};
var cam = {
    x: 0,
    y: -800,
    z: -1000,
    smoothness: 0.1,
    angle: 0,
    pitch: 0,
    distance: 900
};
var RENDER_DIST_SQ = 2200 * 2200; 

keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;
};

angleMode = "radians";
var mouse = {x: 0, y: 0};
var scopeOut = function(p) {
    return function(){return this;}()[p];
};
var handleMove = function(e) {
    if(!scopeOut('document').pointerLockElement) { return; }
    mouse.x += e.movementX * 0.8;
    mouse.y += e.movementY * 0.005;
    mouse.y = constrain(mouse.y, -60, 60);
};
mousePressed = function(){
    if(mouseX > btnX && mouseX < btnX + btnW &&
       mouseY > btnY && mouseY < btnY + btnH){
        mouseCamMode = !mouseCamMode;
        var doc = scopeOut('document');
        if(!mouseCamMode && doc.exitPointerLock){
            doc.exitPointerLock();
        }
        return;
    }

    if(mouseCamMode){
        var c = scopeOut('document').querySelector('canvas');
        c.requestPointerLock();
        if(!c._mouseHandlerAdded){
            c.addEventListener('mousemove', handleMove);
            c._mouseHandlerAdded = true;
        }
    }
};
var block = function(x, y, z, w, h, l){ 
    g.pushMatrix();
g.translate(x, y, z);

g.fill(255, 255, 255);
g.box(w, h, l);
g.popMatrix();
    var dx = p.x - x;
    var dy = p.y - y;
    var dz = p.z - z;

    var overlapX = (w/2 + p.w/2) - Math.abs(dx);
    var overlapY = (h/2 + p.h/2) - Math.abs(dy);
    var overlapZ = (l/2 + p.l/2) - Math.abs(dz);

    if(overlapX > 0 && overlapY > 0 && overlapZ > 0){

        if(overlapY < overlapX && overlapY < overlapZ){
          
            if(dy > 0){
   
                p.y += overlapY;
                gravity = 0;
            } else {
             
                p.y -= overlapY;
                gravity = 0;
                canJump = true;
            }
        }
        else if(overlapX < overlapZ){
         
            p.x += dx > 0 ? overlapX : -overlapX;
        }
        else{
        p.z += dz > 0 ? overlapZ : -overlapZ;
        }
    }
};

var getCamDist = function(forwardX, forwardZ){
    var maxD = cam.distance;
    var minD = 150;
    var py = p.y;
    var cy = p.y - 400;

    var safeD = maxD;

    for(var d = minD; d <= maxD; d += 30){
        var tx = p.x - forwardX * d;
        var ty = py + (cy - py) * (d / maxD);
        var tz = p.z - forwardZ * d;

        var hit = false;
        for(var i = 0; i < appearBlocks.length; i++){
            var b = appearBlocks[i];
            if(!upgrades[b.id]){ continue; }
            if(b.type === "portal"){ continue; }

            var pad = 30;
            if(tx > b.x - b.w/2 - pad && tx < b.x + b.w/2 + pad &&
               ty > b.y - b.h/2 - pad && ty < b.y + b.h/2 + pad &&
               tz > b.z - b.l/2 - pad && tz < b.z + b.l/2 + pad){
                hit = true;
                break;
            }
        }

        if(hit){
            safeD = d - 30;
            break;
        }
    }

    if(safeD < minD){ safeD = minD; }
    return safeD;
};

var tree = function(x, y, z, w, h, l){
    g.pushMatrix();
    g.translate(x, y + -232, z);

       g.fill(133, 114, 36);
    g.box(50+ 1, 500 + -10, 50 + 1);
    g.popMatrix();
  g.pushMatrix();
    g.translate(x, y + -518, z);

       g.fill(0, 204, 54);
    g.sphere(197);
    g.popMatrix();
   
};

var drawBush = function(x, y, z, size){
    g.pushMatrix();
    g.translate(x, y, z);
    g.fill(0, 150, 0); 
    g.noStroke();
    g.sphere(100);
    
    g.popMatrix();
    
    
        g.pushMatrix();
    g.translate(x + 112, y + -55, z);
    g.fill(0, 150, 0); 
    g.noStroke();
    g.sphere(100);
    
    g.popMatrix();
    
    
        g.pushMatrix();
    g.translate(x+ 131, y, z);
    g.fill(0, 150, 0); 
    g.noStroke();
    g.sphere(100);
    
    g.popMatrix();
};

var drawFlower = function(x, y, z, size){
    g.pushMatrix();
    g.translate(x, y, z);
    g.fill(255, 0, 200); 
    g.noStroke();
    for(var i=0;i<5;i++){
        g.pushMatrix();
        g.rotateY(i * TWO_PI / 5);
        g.translate(size/2, 0, 0);
        g.sphere(size/4, 6, 6); 
        g.popMatrix();
    }
    g.fill(255, 200, 0); 
    g.sphere(size/6, 6, 6);
    g.popMatrix();
};

var Greenblock = function(x, y, z, w, h, l){ 
    g.pushMatrix();
g.translate(x, y, z);

g.fill(0, 138, 0);
g.box(w, h, l);
g.popMatrix();
    var dx = p.x - x;
    var dy = p.y - y;
    var dz = p.z - z;

    var overlapX = (w/2 + p.w/2) - Math.abs(dx);
    var overlapY = (h/2 + p.h/2) - Math.abs(dy);
    var overlapZ = (l/2 + p.l/2) - Math.abs(dz);

    if(overlapX > 0 && overlapY > 0 && overlapZ > 0){

        if(overlapY < overlapX && overlapY < overlapZ){
          
            if(dy > 0){
   
                p.y += overlapY;
                gravity = 0;
            } else {
             
                p.y -= overlapY;
                gravity = 0;
                canJump = true;
            }
        }
        else if(overlapX < overlapZ){
         
            p.x += dx > 0 ? overlapX : -overlapX;
        }
        else{
        p.z += dz > 0 ? overlapZ : -overlapZ;
        }
    }
};

var lavaBlock = function(x, y, z, w, h, l){
    g.pushMatrix();
    g.translate(x, y, z);

var flash = (sin(frameCount * 0.05) + 1) / 2;


var r1 = 356, g1 = 0,   b1 = 0;

var r2 = 255, g2 = 120, b2 = 0;

var r = r1 + (r2 - r1) * flash;
var gCol = g1 + (g2 - g1) * flash;
var b = 0;

g.fill(r, gCol, b);

    g.box(w, h, l);
    g.popMatrix();

   if(p.x + p.w/2 > x - w/2 &&
   p.x - p.w/2 < x + w/2 &&
   p.y + p.h/2 > y - h/2 &&
   p.y - p.h/2 < y + h/2 &&
   p.z + p.l/2 > z - l/2 &&
   p.z - p.l/2 < z + l/2){

if(p.x - p.w / 2 < x + w / 2 && p.x + p.w / 2 > x - w / 2 && p.y - p.h / 2 < y + h / 2 && p.y + p.h / 2 > y - h / 2 && p.z - p.l / 2 < z + l / 2 && p.z + p.l / 2 > z - l / 2){

p.x = 0;
p.y = -300;
p.z = 0;
gravity = 0;
}
}
};

var portalBlock = function(x, y, z, w, h, l){
    g.pushMatrix();
    g.translate(x, y, z);
    g.noStroke();
    g.fill(198, 0, 242);
    g.sphere(w / 2); 
    g.popMatrix();

    if(p.x + p.w/2 > x - w/2 &&
       p.x - p.w/2 < x + w/2 &&
       p.y + p.h/2 > y - h/2 &&
       p.y - p.h/2 < y + h/2 &&
       p.z + p.l/2 > z - l/2 &&
       p.z - p.l/2 < z + l/2){

       level += 1;
       p.x = 0; p.y = 0; p.z = 0;
       gravity = 0; canJump = false;
     
    }
};

var generatorBlock = function(x, y, z, w, h, l){

    g.pushMatrix();
    g.translate(x, y, z);
    g.fill(60, 60, 60);
    g.box(w, h, l);
    g.popMatrix();

    g.pushMatrix();
    g.translate(x, y - h/2 - 10, z);
    g.fill(120);
    g.box(w - 20, 10, l - 20);
    g.popMatrix();

    var dx = p.x - x;
    var dy = p.y - y;
    var dz = p.z - z;

    var overlapX = (w/2 + p.w/2) - Math.abs(dx);
    var overlapY = (h/2 + p.h/2) - Math.abs(dy);
    var overlapZ = (l/2 + p.l/2) - Math.abs(dz);

    if(overlapX > 0 && overlapY > 0 && overlapZ > 0){

        if(overlapY < overlapX && overlapY < overlapZ){
            if(dy > 0){
                p.y += overlapY;
                gravity = 0;
            } else {
                p.y -= overlapY;
                gravity = 0;
                canJump = true;
            }
        }
        else if(overlapX < overlapZ){
            p.x += dx > 0 ? overlapX : -overlapX;
        }
        else{
            p.z += dz > 0 ? overlapZ : -overlapZ;
        }
    }

    if(frameCount % 120 === 0){
        money += 5;
    }


    
    var dxc = p.x - x, dzc = p.z - z;
if(dxc*dxc + dzc*dzc < 1500*1500){
    var t = (frameCount % 120) / 120;
    var itemZ = z - l/2 + t * l;
    g.pushMatrix();
    g.translate(x, y - h/2 - 25, itemZ);
    g.fill(255, 220, 0);
    g.box(20, 20, 20);
    g.popMatrix();
}
};

var buyPad = function(x, y, z, id, cost, name, requires, action){
    if(upgrades[id]){ return; }
    if(requires && !upgrades[requires]){ return; }
  var dx = x - p.x;
    var dz = z - p.z;
    if(dx*dx + dz*dz > 1500*1500){ return; } 
    
    g.pushMatrix();
    g.translate(x, y, z);
    if(money >= cost){ g.fill(50, 255, 80); }
    else             { g.fill(255, 60, 60); }
    
    
      
g.scale(1, 0.4, 1);
g.sphere(60);

      g.popMatrix();
      
         g.pushMatrix();
    g.translate(x, y+ 10, z);
    g.fill(180, 180, 180);
    g.box(100, 20, 100);
    g.popMatrix();

      

    
   g.pushMatrix();
g.translate(x, y - 120, z);

var angleToPlayer = Math.atan2(p.z - z, p.x - x);
g.rotateY(-angleToPlayer + PI);

g.textAlign(CENTER, CENTER);

g.fill(0);
g.textSize(28);
g.text(name, 0, -30);

g.textSize(32);
g.text("$" + cost, 0, 5);

g.popMatrix();
    if(Math.abs(p.x - x) < 80 &&
       Math.abs(p.y - y) < 200 &&
       Math.abs(p.z - z) < 80){
        if(money >= cost){
            money -= cost;
            upgrades[id] = true;
            action();
        }
    }
};
var eHeld = false;

var ClickBlock = function(x, y, z, w, h, l){

    g.pushMatrix();
    g.translate(x, y, z);

    g.fill(255, 255, 255);
    g.box(w, h, l);

    g.popMatrix();

    g.pushMatrix();
    g.translate(x, y - h/2 - 15, z);

    if(frameCount - lastClickFrame < 20){
        g.fill(0, 255, 0);
    } else {
        g.fill(255, 0, 0);
    }

    g.box(40, 20, 40);

    g.popMatrix();

    var dx = p.x - x;
    var dy = p.y - y;
    var dz = p.z - z;

    var overlapX = (w/2 + p.w/2) - Math.abs(dx);
    var overlapY = (h/2 + p.h/2) - Math.abs(dy);
    var overlapZ = (l/2 + p.l/2) - Math.abs(dz);

    if(overlapX > 0 && overlapY > 0 && overlapZ > 0){

        if(overlapY < overlapX && overlapY < overlapZ){

            if(dy > 0){

                p.y += overlapY;
                gravity = 0;
            } else {

                p.y -= overlapY;
                gravity = 0;
                canJump = true;
            }
        }
        else if(overlapX < overlapZ){

            p.x += dx > 0 ? overlapX : -overlapX;
        }
        else{
            p.z += dz > 0 ? overlapZ : -overlapZ;
        }
    }

   
    var distToButton = dist(p.x, p.y, p.z, x, y, z);

    if(distToButton < 220){

     
        g.pushMatrix();
        g.translate(x, y - 140, z);


        g.fill(0);
      
        g.textAlign(CENTER, CENTER);
        g.textSize(30);
        g.text("PRESS E", 0, 0);

        g.popMatrix();

        if(keys[69] && !eHeld){

            money += 1;

            eHeld = true;
            lastClickFrame = frameCount;
        }
    }

    if(!keys[69]){
        eHeld = false;
    }
};

var Greyblock = function(x, y, z, w, h, l){
    g.pushMatrix();
    g.translate(x, y, z);
    g.fill(98, 112, 98);
    g.box(w, h, l);
    g.popMatrix();

   var dx = p.x - x;
    var dy = p.y - y;
    var dz = p.z - z;

    var overlapX = (w/2 + p.w/2) - Math.abs(dx);
    var overlapY = (h/2 + p.h/2) - Math.abs(dy);
    var overlapZ = (l/2 + p.l/2) - Math.abs(dz);

    if(overlapX > 0 && overlapY > 0 && overlapZ > 0){

        if(overlapY < overlapX && overlapY < overlapZ){
          
            if(dy > 0){
   
                p.y += overlapY;
                gravity = 0;
            } else {
             
                p.y -= overlapY;
                gravity = 0;
                canJump = true;
            }
        }
        else if(overlapX < overlapZ){
         
            p.x += dx > 0 ? overlapX : -overlapX;
        }
        else{
        p.z += dz > 0 ? overlapZ : -overlapZ;
        }
    }
};

var Glassblock = function(x, y, z, w, h, l){
    g.pushMatrix();
g.translate(x, y, z);

    g.specular(255);
g.shininess(20);
g.fill(150, 220, 255, 120);
g.box(w, h, l);
g.popMatrix();

    var dx = p.x - x;
    var dy = p.y - y;
    var dz = p.z - z;

    var overlapX = (w/2 + p.w/2) - Math.abs(dx);
    var overlapY = (h/2 + p.h/2) - Math.abs(dy);
    var overlapZ = (l/2 + p.l/2) - Math.abs(dz);

    if(overlapX > 0 && overlapY > 0 && overlapZ > 0){

        if(overlapY < overlapX && overlapY < overlapZ){
          
            if(dy > 0){
   
                p.y += overlapY;
                gravity = 0;
            } else {
             
                p.y -= overlapY;
                gravity = 0;
                canJump = true;
            }
        }
        else if(overlapX < overlapZ){
         
            p.x += dx > 0 ? overlapX : -overlapX;
        }
        else{
        p.z += dz > 0 ? overlapZ : -overlapZ;
        }
    }
};

var carpetblock = function(x, y, z, w, h, l){
    g.pushMatrix();
    g.translate(x, y, z);
    g.fill(0, 174, 255);
    g.box(w, h, l);
    g.popMatrix();

   var dx = p.x - x;
    var dy = p.y - y;
    var dz = p.z - z;

    var overlapX = (w/2 + p.w/2) - Math.abs(dx);
    var overlapY = (h/2 + p.h/2) - Math.abs(dy);
    var overlapZ = (l/2 + p.l/2) - Math.abs(dz);

    if(overlapX > 0 && overlapY > 0 && overlapZ > 0){

        if(overlapY < overlapX && overlapY < overlapZ){
          
            if(dy > 0){
   
                p.y += overlapY;
                gravity = 0;
            } else {
             
                p.y -= overlapY;
                gravity = 0;
                canJump = true;
            }
        }
        else if(overlapX < overlapZ){
         
            p.x += dx > 0 ? overlapX : -overlapX;
        }
        else{
        p.z += dz > 0 ? overlapZ : -overlapZ;
        }
    }
};

var addAppearBlock = function(x, y, z, w, h, l, id, type){
    appearBlocks.push({
        x: x,
        y: y,
        z: z,
        w: w,
        h: h,
        l: l,
        id: id,
        type: type || "normal"
    });
};


var drawAppearBlock = function(b){

    if(!upgrades[b.id]){ return; }
    
  var dx = b.x - p.x;
    var dz = b.z - p.z;
    var distSq = dx*dx + dz*dz;
    if(distSq > RENDER_DIST_SQ){ return; }


    
    
    if (b.type === "normal"){
        block(b.x, b.y, b.z, b.w, b.h, b.l);
    }
    else if(b.type === "lava"){
        lavaBlock(b.x, b.y, b.z, b.w, b.h, b.l);
    } 
    else if(b.type === "portal"){
        portalBlock(b.x, b.y, b.z, b.w, b.h, b.l);
    } 
    else if(b.type === "generator"){
        generatorBlock(b.x, b.y, b.z, b.w, b.h, b.l);
    }
    else if(b.type === "grey"){
        Greyblock(b.x, b.y, b.z, b.w, b.h, b.l);
    }
    else if(b.type === "carpet"){
        carpetblock(b.x, b.y, b.z, b.w, b.h, b.l);
    }
      else if(b.type === "money"){
        carpetblock(b.x, b.y, b.z, b.w, b.h, b.l);
    }
    else if(b.type === "glass"){
    Glassblock(b.x, b.y, b.z, b.w, b.h, b.l);
}
};

var drawPlayer = function() {

    var isMoving = keys[87] || keys[83]  || keys[65] || keys[68];
    if(isMoving){
        swing = sin(frameCount * 0.3) * 0.6;
    } else {
        swing *= 0.8;   
    }

    g.pushMatrix();
    g.translate(p.x, p.y, p.z);

    if(moveX !== 0 || moveZ !== 0){
        var targetAngle = Math.atan2(moveX, moveZ);
        playerBodyAngle += (targetAngle - playerBodyAngle) * 0.1;
    }
    g.rotateY(playerBodyAngle); 

    // body
    g.pushMatrix();
    g.fill(0, 200, 50);
    g.box(90, 110, 50);
    g.popMatrix();

   g.pushMatrix();
g.translate(0, -90, 0);
g.fill(255, 220, 180);
g.box(60, 60, 60);

g.noStroke();
g.fill(0);
g.pushMatrix();
g.translate(-12, -5, -31);
g.ellipse(0, 0, 12, 16);
g.popMatrix();
g.pushMatrix();
g.translate(12, -5, -31);
g.ellipse(0, 0, 12, 16);
g.popMatrix();

g.noFill();
g.stroke(0);
g.strokeWeight(3);
g.pushMatrix();
g.translate(0, 8, -31);
g.arc(0, 0, 26, 18, 0, PI);
g.popMatrix();
g.noStroke();

g.popMatrix();

    // left arm 
    g.pushMatrix();
    g.translate(-56, -55, 0);   
    g.rotateX(swing);
    g.translate(0, 45, 0);      
    g.fill(0, 180, 40);
    g.box(25, 90, 25);
    g.popMatrix();

    // right arm
    g.pushMatrix();
    g.translate(53, -55, 0);
    g.rotateX(-swing);
    g.translate(0, 45, 0);
    g.fill(0, 180, 40);
    g.box(25, 90, 25);
    g.popMatrix();

    // left leg 
    g.pushMatrix();
    g.translate(-29, 40, 0);  
    g.rotateX(-swing);
    g.translate(0, 45, 0);
    g.fill(50);
    g.box(30, 90, 30);
    g.popMatrix();

    // right leg
    g.pushMatrix();
    g.translate(29, 40, 0);
    g.rotateX(swing);
    g.translate(0, 45, 0);
    g.fill(50);
    g.box(30, 90, 30);
    g.popMatrix();

    g.popMatrix();
};



draw = function(){
   

g.background(46, 189, 255);
g.camera();   

g.hint(DISABLE_DEPTH_TEST);  
g.noStroke();
var bandH = 8;
for(var i = 0; i < height; i += bandH){
    var inter = i / height;
    var r    = lerp(20, 255, inter);
    var gCol = lerp(120, 288, inter);
    g.fill(r, gCol, 255);
    g.rect(0, i, width, bandH + 1);
}
g.hint(ENABLE_DEPTH_TEST);   
yaw = radians(mouse.x);
var pitch = radians(mouse.y);
cam.angle = yaw;  

var forwardX = cos(yaw);
var forwardZ = sin(yaw);
var rightX = -sin(yaw);
var rightZ = cos(yaw);

if(keys[87]){ p.x += forwardX * moveSpeed; p.z += forwardZ * moveSpeed; }
if(keys[83]){ p.x -= forwardX * moveSpeed; p.z -= forwardZ * moveSpeed; }
if(keys[65]){ p.x -= rightX * moveSpeed; p.z -= rightZ * moveSpeed; }
if(keys[68]){ p.x += rightX * moveSpeed; p.z += rightZ * moveSpeed; }

if(keys[32] && canJump){
    gravity = -25;
    canJump = false;
}

p.y += gravity;
gravity += 1;
if(!mouseCamMode){
    if(keys[LEFT]){  mouse.x -= 2; }
    if(keys[RIGHT]){ mouse.x += 2; }
    if(keys[UP]){    mouse.y -= 2; }
    if(keys[DOWN]){  mouse.y += 2; }
    mouse.y = constrain(mouse.y, -60, 60);
}
var dist = constrain(915 + mouse.y / 20, 300, 1000);
g.camera(
    p.x - cos(yaw) * dist,
    p.y - 300 - sin(pitch) * 400,
    p.z - sin(yaw) * dist,
    p.x + cos(yaw) * 10,
    p.y + sin(pitch) * 10 - 50,
    p.z + sin(yaw) * 10,
    0, 1, 0
);
if(keys[87] || keys[UP]){ moveZ += 1; }
if(keys[83] || keys[DOWN]){ moveZ -= 1; }
if(keys[65]){ moveX -= 1; }
if(keys[68]){ moveX += 1; }


drawPlayer();
if(level === 1){
addAppearBlock(3560, -383,  150, 1470, 10, 1450, "floor2_2", "grey");
        addAppearBlock(4560, -383,  600,  380, 10,  700, "floor2_2", "grey");
        addAppearBlock(4560, -383, -525,  380, 10,  250, "floor2_2", "grey");

    ClickBlock(-116, 163, -200, 100, 100, 100);
    Greenblock(0, 300, 0, 20000, 100, 20000);

    buyPad(-500, 230, -200, "gen1",      0,   "Generator 1", null,        function(){});
    buyPad(-800, 230, -200, "gen2",      50,  "Generator 2", "gen1",      function(){});
    buyPad(-500, 230,  100, "floor1",    25,  "Floor 1",     "gen2",      function(){});
    buyPad(-800, 230,  100, "backWall",  50,  "Back Wall",   "floor1",    function(){});
    buyPad(-500, 230,  400, "leftWall",  50,  "Left Wall",   "backWall",  function(){});
    buyPad(-800, 230,  400, "rightWall", 50,  "Right Wall",  "leftWall",  function(){});
    buyPad(-500, 230,  700, "frontWall", 100, "Front Wall",  "rightWall", function(){});
    buyPad(-800, 230,  700, "carpet",    50,  "Carpet",      "frontWall", function(){});
    buyPad(-500, 230, 1000, "gen3",      170, "Generator 3", "carpet",    function(){});
    buyPad(-800, 230, 1000, "stairs",    200, "Stairs",      "gen3",      function(){});
    buyPad(-500, 230, 1300, "floor2",    250, "Floor 2",     "stairs",    function(){});
    buyPad(-800, 230, 1300, "walls2",    100, "2F Walls",    "floor2",    function(){});
    buyPad(-500, 230, 1600, "roof2",     200, "2F Roof",     "walls2",    function(){});

    buyPad(127, -408, 400, "gen4", 200, "Generator 4", "roof2", function(){});
    buyPad(559, -408, 400, "gen5", 300, "Generator 5", "gen4",  function(){});
    buyPad(969, -408, 400, "gen6", 400, "Generator 6", "gen5",  function(){});

    buyPad(2500, 230, -200, "gen1_2",      3000,  "Plot 2 Gen 1", "gen6",        function(){});
    buyPad(2200, 230, -200, "gen2_2",      3500,  "Generator 2",  "gen1_2",      function(){});
    buyPad(2500, 230,  100, "floor1_2",    3500,  "Floor 1",      "gen2_2",      function(){});
    buyPad(2200, 230,  100, "backWall_2",  4000,  "Back Wall",    "floor1_2",    function(){});
    buyPad(2500, 230,  400, "leftWall_2",  4000,  "Left Wall",    "backWall_2",  function(){});
    buyPad(2200, 230,  400, "rightWall_2", 4000,  "Right Wall",   "leftWall_2",  function(){});
    buyPad(2500, 230,  700, "frontWall_2", 5000,  "Front Wall",   "rightWall_2", function(){});
    buyPad(2200, 230,  700, "carpet_2",    4500,  "Carpet",       "frontWall_2", function(){});
    buyPad(2500, 230, 1000, "gen3_2",      5500,  "Generator 3",  "carpet_2",    function(){});
    buyPad(2200, 230, 1000, "stairs_2",    6500,  "Stairs",       "gen3_2",      function(){});
    buyPad(2500, 230, 1300, "floor2_2",    8000,  "Floor 2",      "stairs_2",    function(){});
    buyPad(2200, 230, 1300, "walls2_2",    9000,  "2F Walls",     "floor2_2",    function(){});
    buyPad(2500, 230, 1600, "roof2_2",    10500,  "2F Roof",      "walls2_2",    function(){});

    buyPad(3127, -408, 400, "gen4_2", 12000, "Generator 4", "roof2_2", function(){});
    buyPad(3559, -408, 400, "gen5_2", 15000, "Generator 5", "gen4_2",  function(){});
    buyPad(3969, -408, 400, "gen6_2", 20000, "Generator 6", "gen5_2",  function(){});

    if(!levelBuilt){
        levelBuilt = true;

        addAppearBlock(750, 254, 150, 2000, 10, 1600, "floor1", "grey");
        addAppearBlock(750, 244, 150, 1300, 10, 1100, "carpet", "carpet");

        addAppearBlock( 750, -69, -610, 2000, 638,   80, "backWall",  "normal");
        addAppearBlock(-210, -69,  150,   80, 638, 1600, "leftWall",  "normal");
        addAppearBlock(1710, -69,  150,   80, 638, 1600, "rightWall", "normal");

        addAppearBlock( -50,  -69, 910, 400, 638, 80, "frontWall", "normal");
        addAppearBlock( 275, -244, 910, 250, 288, 80, "frontWall", "normal");
        addAppearBlock( 275,  150, 910, 250, 200, 80, "frontWall", "normal");
        addAppearBlock( 450,  -69, 910, 100, 638, 80, "frontWall", "normal");
        addAppearBlock( 750, -269, 910, 500, 238, 80, "frontWall", "normal");
        addAppearBlock(1050,  -69, 910, 100, 638, 80, "frontWall", "normal");
        addAppearBlock(1225, -244, 910, 250, 288, 80, "frontWall", "normal");
        addAppearBlock(1225,  150, 910, 250, 200, 80, "frontWall", "normal");
        addAppearBlock(1550,  -69, 910, 400, 638, 80, "frontWall", "normal");

        addAppearBlock(127, 200, 0, 200, 100, 400, "gen1", "generator");
        addAppearBlock(559, 200, 0, 200, 100, 400, "gen2", "generator");
        addAppearBlock(969, 200, 0, 200, 100, 400, "gen3", "generator");

        addAppearBlock(1520,  208,  600, 300, 100, 350, "stairs", "normal");
        addAppearBlock(1520,  117,  450, 300, 100, 350, "stairs", "normal");
        addAppearBlock(1520,   26,  300, 300, 100, 350, "stairs", "normal");
        addAppearBlock(1520,  -65,  150, 300, 100, 350, "stairs", "normal");
        addAppearBlock(1520, -156,    0, 300, 100, 350, "stairs", "normal");
        addAppearBlock(1520, -247, -150, 300, 100, 350, "stairs", "normal");
        addAppearBlock(1520, -338, -300, 300, 100, 350, "stairs", "normal");

        addAppearBlock( 560, -383,  150, 1570, 10, 1400, "floor2", "grey");
        addAppearBlock(1520, -383,  686,  380, 10,  343, "floor2", "grey");
        addAppearBlock(1523, -396, -431,  380, 10,  250, "floor2", "grey");

        addAppearBlock(127, -438, 0, 200, 100, 400, "gen4", "generator");
        addAppearBlock(559, -438, 0, 200, 100, 400, "gen5", "generator");
        addAppearBlock(969, -438, 0, 200, 100, 400, "gen6", "generator");

        addAppearBlock( 750, -738, -610, 2000, 700,   80, "walls2", "normal");
        addAppearBlock(-210, -738,  150,   80, 700, 1600, "walls2", "normal");
        addAppearBlock(1710, -738,  150,   80, 700, 1600, "walls2", "normal");

        addAppearBlock( -50, -738, 910, 400, 700, 80, "walls2", "normal");
        addAppearBlock( 275, -944, 910, 250, 288, 80, "walls2", "normal");
        addAppearBlock( 275, -519, 910, 250, 262, 80, "walls2", "normal");
        addAppearBlock( 750, -738, 910, 700, 700, 80, "walls2", "normal");
        addAppearBlock(1225, -944, 910, 250, 288, 80, "walls2", "normal");
        addAppearBlock(1225, -519, 910, 250, 262, 80, "walls2", "normal");
        addAppearBlock(1550, -738, 910, 400, 700, 80, "walls2", "normal");

        addAppearBlock(750, -1093, 150, 2080, 10, 1660, "roof2", "grey");

        addAppearBlock(3750, 254, 150, 2000, 10, 1600, "floor1_2", "grey");
        addAppearBlock(3750, 244, 150, 1300, 10, 1100, "carpet_2", "carpet");

        addAppearBlock(3750, -69, -610, 2000, 638,   80, "backWall_2",  "normal");
        addAppearBlock(2790, -69,  150,   80, 638, 1600, "leftWall_2",  "normal");
        addAppearBlock(4710, -69,  150,   80, 638, 1600, "rightWall_2", "normal");

        addAppearBlock(2950,  -69, 910, 400, 638, 80, "frontWall_2", "normal");
        addAppearBlock(3275, -244, 910, 250, 288, 80, "frontWall_2", "normal");
        addAppearBlock(3275,  150, 910, 250, 200, 80, "frontWall_2", "normal");
        addAppearBlock(3450,  -69, 910, 100, 638, 80, "frontWall_2", "normal");
        addAppearBlock(3750, -269, 910, 500, 238, 80, "frontWall_2", "normal");
        addAppearBlock(4050,  -69, 910, 100, 638, 80, "frontWall_2", "normal");
        addAppearBlock(4225, -244, 910, 250, 288, 80, "frontWall_2", "normal");
        addAppearBlock(4225,  150, 910, 250, 200, 80, "frontWall_2", "normal");
        addAppearBlock(4550,  -69, 910, 400, 638, 80, "frontWall_2", "normal");

        addAppearBlock(3127, 200, 0, 200, 100, 400, "gen1_2", "generator");
        addAppearBlock(3559, 200, 0, 200, 100, 400, "gen2_2", "generator");
        addAppearBlock(3969, 200, 0, 200, 100, 400, "gen3_2", "generator");

        addAppearBlock(4520,  208,  600, 300, 100, 350, "stairs_2", "normal");
        addAppearBlock(4520,  117,  450, 300, 100, 350, "stairs_2", "normal");
        addAppearBlock(4520,   26,  300, 300, 100, 350, "stairs_2", "normal");
        addAppearBlock(4520,  -65,  150, 300, 100, 350, "stairs_2", "normal");
        addAppearBlock(4520, -156,    0, 300, 100, 350, "stairs_2", "normal");
        addAppearBlock(4520, -247, -150, 300, 100, 350, "stairs_2", "normal");
        addAppearBlock(4520, -338, -300, 300, 100, 350, "stairs_2", "normal");

        addAppearBlock(3560, -383,  150, 1470, 10, 1450, "floor2_2", "grey");
        addAppearBlock(4560, -383,  600,  380, 10,  700, "floor2_2", "grey");
        addAppearBlock(4560, -383, -525,  380, 10,  250, "floor2_2", "grey");

        addAppearBlock(3127, -438, 0, 200, 100, 400, "gen4_2", "generator");
        addAppearBlock(3559, -438, 0, 200, 100, 400, "gen5_2", "generator");
        addAppearBlock(3969, -438, 0, 200, 100, 400, "gen6_2", "generator");

        addAppearBlock(3750, -738, -610, 2000, 700,   80, "walls2_2", "normal");
        addAppearBlock(2790, -738,  150,   80, 700, 1600, "walls2_2", "normal");
        addAppearBlock(4710, -738,  150,   80, 700, 1600, "walls2_2", "normal");

        addAppearBlock(2950, -738, 910, 400, 700, 80, "walls2_2", "normal");
        addAppearBlock(3275, -944, 910, 250, 288, 80, "walls2_2", "normal");
        addAppearBlock(3275, -519, 910, 250, 262, 80, "walls2_2", "normal");
        addAppearBlock(3750, -738, 910, 700, 700, 80, "walls2_2", "normal");
        addAppearBlock(4225, -944, 910, 250, 288, 80, "walls2_2", "normal");
        addAppearBlock(4225, -519, 910, 250, 262, 80, "walls2_2", "normal");
        addAppearBlock(4550, -738, 910, 400, 700, 80, "walls2_2", "normal");

        addAppearBlock(3750, -1093, 150, 2080, 10, 1660, "roof2_2", "grey");
    }
}

for(var i = 0; i < appearBlocks.length; i++){
    drawAppearBlock(appearBlocks[i]);
}

    this.externals.context.drawImage(g.externals.canvas, 0, 0, width, height);
  
fill(0);
textSize(20);
text("Money: $" + money, 20, 30);
fill(220);
noStroke();
rect(btnX, btnY, btnW, btnH);
fill(0);
textSize(16);
text(mouseCamMode ? "mouse cam" : "arrow cam", btnX + 10, btnY + 20);
if (p.y >= 5000){

p.x = 0;
p.y = -300;
p.z = 0;
gravity = 0;
}
    
   
 
};
/********************
<!DOCTYPE html>

<html>
<head>

<meta http-equiv="Content-Type" content="text/html" charset="utf-8"/>

    
    <title>3d Platformer</title>
    <script src = 'https://cdn.jsdelivr.net/npm/babylonjs@6.23.0/babylon.min.js'></script>
    <script src = "https://cdn.jsdelivr.net/npm/cannon@0.6.2/build/cannon.min.js"></script>
   

    <style>
        body{
                overflow:hidden;
                margin:0;
            }

        #renderCanvas{
                width:600px;
                height: 600px;
                display:block;
            }

    #menu{
    position:absolute;
    left:0;
    top:0;
    width:100%;
    height:100%;
    background:#00D10A;
    color:white;
    text-align:center;
    z-index:1000;
    font-family:Arial;
}
#menu h1{
    font-size:100px;
    margin-top:47px;
}

#menu p{
    font-size:40px;
    margin-top:282px;
}

.btn{
    background:blue;
    color:black;
    border:solid black;

    position:absolute;
    left:35%;
    width:30%;
    height:70px;

    text-align:center;
    cursor:pointer;
    transition:0.5s;
    z-index:1001;
}

.btn:hover{
    width:90%;
    left:5%;
}

.btn h3{
    margin-top:20px;
}

#playBtn{
    top:209px;
}

#howBtn{
    top:298px;
}

#backBtn{
    top:10px;
    left:10px;
    width:120px;
    height:50px;
}
#howText{
    position:absolute;
    top:105px;
    left:10px;
    color:white;
    font-family:Arial;
    font-size:18px;
    z-index:1001;
}

    </style>
    <script>
window.addEventListener('DOMContentLoaded', function(){
    
    var canvas = document.getElementById('renderCanvas');
    const engine = new BABYLON.Engine(canvas, true, {
        preserveDrawingBuffer: true,
        stencil: true
    });

    let gameStarted = false;
    let heldBox = false;
    let ePressed = false;
    let currentLevel = 1;
    let levelObjects = [];     
    let levelObservers = [];  
    let signs = [];
    let ladders = [];
    let movableBlocks = [];
    let nearbySign = undefined;
    let signUI = document.getElementById("signUI");
    let signPrompt = document.getElementById("signPrompt");
    let signOpen = false;
    let maxHealth = 100;
    let health = 100;
    let displayHealth = 100;
    let flashAlpha = 0;
    let coins = [];       
    let coinCount = 0;  
    let gravityVector = new BABYLON.Vector3(0, -20, 0);
    let spawnRegistry = {};
    
    const menu = document.getElementById("menu");
    const playBtn = document.getElementById("playBtn");
    const howBtn = document.getElementById("howBtn");
    const backBtn = document.getElementById("backBtn");
    const fovUI = document.getElementById("fovUI");
    
var moneyBlocks = [];

setInterval(function () {
    coinCount += moneyBlocks.length;
    document.getElementById("coinCount").textContent = coinCount;
}, 1000);
    function run(){

        playBtn.onclick = function () {
        gameStarted = true;
        canvas.requestPointerLock();
        menu.remove();
        playBtn.remove();
        howBtn.remove();
        backBtn.remove();
loadLevel(1);
    fovUI.style.display = "block";
    document.getElementById("healthBarContainer").style.display = "block";
    document.getElementById("coinUI").style.display = "block";
};
        howBtn.onclick = function(){
            menu.innerHTML =
                "<h1 style='font-size:60px; margin-top:90px'>How To Play</h1>" +
                "<p style='font-size:32px; margin-top:0'>"  +
                "WASD = Move<br>" +
                "SPACE = Jump<br>" +
                "Avoid the Lava and Spikes<br>" +
                "Touch Flags to Save<br>" +
                 "E = read sign<br>" +
                "</p>";
            playBtn.style.display = "none";
            howBtn.style.display = "none";
            backBtn.style.display = "block";
        };
        backBtn.onclick = function(){
            menu.innerHTML = "<h1>3D Platformer</h1>";
            playBtn.style.display = "block";
            howBtn.style.display = "block";
            backBtn.style.display = "none";
        };

        const scene = new BABYLON.Scene(engine);
        scene.enablePhysics(gravityVector, new BABYLON.CannonJSPlugin());

        const physicsWorld = scene.getPhysicsEngine().getPhysicsPlugin().world;
        physicsWorld.broadphase = new CANNON.SAPBroadphase(physicsWorld);
        physicsWorld.allowSleep = true;
        scene.skipPointerMovePicking = true;

        const materialCache = {};
        function getMaterial(clr){
            let key;
            if (typeof clr === "string") {
                key = clr;
            } else {
                key = clr.toString();
            }
            if (materialCache[key]) {
                return materialCache[key];
            }
            const mat = new BABYLON.StandardMaterial("cachedMat", scene);
            if (typeof clr === "string") {
                mat.diffuseColor = BABYLON.Color3.FromHexString(clr);
            } else {
                mat.diffuseColor = clr;
            }
            mat.freeze();
            materialCache[key] = mat;
            return mat;
        }

     var keys = {};

window.addEventListener('keydown', function(e) {

    let key = e.key.toLowerCase();

    keys[key] = true;

    if (key === "e" && !ePressed) {

        ePressed = true;

        if (nearbySign !== undefined) {

            signOpen = !signOpen;

            if (signOpen) {
                signUI.style.display = "block";
                signUI.innerText = nearbySign.signText;
            } else {
                signUI.style.display = "none";
            }

            return;
        }

        let pressedButton = false;

        buttonBlocks.forEach(function(btn){

            if(btn.cooldown){
                return;
            }

            var dist = BABYLON.Vector3.Distance(
                player.position,
                btn.block.position
            );

            if(dist < 3){

                pressedButton = true;

                coinCount += 1;

                document.getElementById("coinCount").textContent =
                    coinCount;

                btn.cooldown = true;

                btn.material.diffuseColor =
                    new BABYLON.Color3(0, 1, 0);

                btn.material.emissiveColor =
                    new BABYLON.Color3(0, 1, 0);

                setTimeout(function(){

                    if(btn.top.isDisposed()){
                        return;
                    }

                    btn.material.diffuseColor =
                        new BABYLON.Color3(1, 0, 0);

                    btn.material.emissiveColor =
                        new BABYLON.Color3(0, 0, 0);

                    btn.cooldown = false;

                }, 300);
            }
        });

    
        if(!pressedButton){
            handlePickup();
        }
    }
});

window.addEventListener('keyup', function(e) {

    let key = e.key.toLowerCase();

    keys[key] = false;

    if(key === "e"){
        ePressed = false;
    }
});

        scene.clearColor = new BABYLON.Color3(0, 0.804, 1);

        const player = BABYLON.MeshBuilder.CreateSphere("player", {segments: 12, diameter: 2}, scene);
        player.material = new BABYLON.StandardMaterial("playerMaterial", scene);
        player.material.diffuseColor = new BABYLON.Color3(0, 0.804, 1);
        player.position = new BABYLON.Vector3(0, 15, 0);
        player.physicsImpostor = new BABYLON.PhysicsImpostor(
            player,
            BABYLON.PhysicsImpostor.SphereImpostor,
            {mass: 1, restitution: 0},
            scene
        );

        let canJump = true;
        let respawnPoint = new BABYLON.Vector3(0, 4, 0);
        let checkpoints = [];
        let lavas = [];
        let lavaPulse = 0;
        let lavaDir = 0.005;
        let movers = [];
    let portals = [];
    let coins = [];

        const moverColor = new BABYLON.Color3(0.7, 0.4, 0.9);
        const light = new BABYLON.HemisphericLight('light', new BABYLON.Vector3(0, 1, 0), scene);
        
        

        const camera = new BABYLON.FreeCamera("Camera", new BABYLON.Vector3(player.position.x, 10, player.position.z), scene);
        camera.attachControl(canvas, true);
        camera.fov = BABYLON.Tools.ToRadians(80);

        const fovSlider = document.getElementById("fovSlider");
        const fovValue = document.getElementById("fovValue");
        fovSlider.addEventListener("input", function () {
            const deg = Number(this.value);
            fovValue.textContent = deg;
            camera.fov = BABYLON.Tools.ToRadians(deg);
        });

        


        function createBox(x, y, z, w, h, d, xRot, yRot, zRot, clr, m, isMenu){
            const Box = BABYLON.MeshBuilder.CreateBox('Box', {width: w, height: h, depth: d}, scene);
            Box.material = getMaterial(clr);

            Box.position = new BABYLON.Vector3(x, y, z);
            Box.rotation = new BABYLON.Vector3(xRot, yRot, zRot);

            if (m === undefined){ m = 0; }

          if (m > 0) {
    Box.physicsImpostor = new BABYLON.PhysicsImpostor(
        Box,
        BABYLON.PhysicsImpostor.BoxImpostor,
        {mass: m, restitution: 0.5},
        scene
    );

    Box.isCarryable = true;

    Box.startPosition = Box.position.clone();
    Box.startRotation = Box.rotation.clone();

    movableBlocks.push(Box);
} else {
                Box.physicsImpostor = new BABYLON.PhysicsImpostor(
                    Box,
                    BABYLON.PhysicsImpostor.BoxImpostor,
                    {mass: 0, restitution: 0},
                    scene
                );
                Box.isCarryable = false;
                Box.freezeWorldMatrix();
            }


            levelObjects.push(Box);

            return Box;
        }
      var buttonBlocks = [];

function createButtonBlock(x, y, z){

    var block = createBox(
        x, y, z,
        2, 2, 2,
        0, 0, 0,
        "#888888"
    );

    var buttonTop = BABYLON.MeshBuilder.CreateCylinder(
        "buttonTop",
        {
            height: 0.4,
            diameter: 1.2
        },
        scene
    );

    buttonTop.position = new BABYLON.Vector3(
        x,
        y + 1.2,
        z
    );

    var mat = new BABYLON.StandardMaterial(
        "buttonMat",
        scene
    );

    mat.diffuseColor =
        new BABYLON.Color3(1, 0, 0);

    buttonTop.material = mat;

    levelObjects.push(buttonTop);

    buttonBlocks.push({
        block: block,
        top: buttonTop,
        material: mat,
        cooldown: false
    });

    return block;
}
        function createSphere(x, y, z, s, d, clr){
            const Sphere = BABYLON.MeshBuilder.CreateSphere('sphere', {segments: s, diameter: d}, scene);
            Sphere.material = new BABYLON.StandardMaterial("sphereMaterial", scene);
            Sphere.material.diffuseColor = clr;
            Sphere.position = new BABYLON.Vector3(x, y, z);
            Sphere.physicsImpostor = new BABYLON.PhysicsImpostor(Sphere, BABYLON.PhysicsImpostor.SphereImpostor, {mass: 1, restitution: 0.5}, scene);
            levelObjects.push(Sphere);
            return Sphere;
        }
        function createCylinder(x, y, z, h, dt, db, xRot, yRot, zRot, clr){
            const Cylinder = BABYLON.MeshBuilder.CreateCylinder("cylinder", {height: h, diameterTop: dt, diameterBottom: db}, scene);
            Cylinder.material = new BABYLON.StandardMaterial("cylinderMaterial", scene);
            Cylinder.material.diffuseColor = clr;
            Cylinder.position = new BABYLON.Vector3(x, y, z);
            Cylinder.rotation = new BABYLON.Vector3(xRot, yRot, zRot);
            Cylinder.physicsImpostor = new BABYLON.PhysicsImpostor(Cylinder, BABYLON.PhysicsImpostor.CylinderImpostor, {mass: 1, restitution: 0.5}, scene);
            levelObjects.push(Cylinder);
            return Cylinder;
        }
 function createMoneyBlock(x, y, z){

    var block = createBox(
        x, y, z,
        2, 2, 2,
        0, 0, 0,
        "#FFD700"
    );

    block.isMoneyBlock = true;
    moneyBlocks.push(block);

    return block;
}
        function createTorus(x, y, z, d, t, xRot, yRot, zRot, clr){
            const Torus = BABYLON.MeshBuilder.CreateTorus("torus", {diameter: d, thickness: t}, scene);
            Torus.material = new BABYLON.StandardMaterial("torusMaterial", scene);
            Torus.material.diffuseColor = clr;
            Torus.position = new BABYLON.Vector3(x, y, z);
            Torus.rotation = new BABYLON.Vector3(xRot, yRot, zRot);
            levelObjects.push(Torus);
            return Torus;
        }

    function respawn(){

    movableBlocks.forEach(function(box){

        if(box.isDisposed()){
            return;
        }

        box.position.copyFrom(box.startPosition);
        box.rotation.copyFrom(box.startRotation);

        box.physicsImpostor.setLinearVelocity(
            BABYLON.Vector3.Zero()
        );

        box.physicsImpostor.setAngularVelocity(
            BABYLON.Vector3.Zero()
        );

        box.physicsImpostor.forceUpdate();
    });

    player.physicsImpostor.setLinearVelocity(
        BABYLON.Vector3.Zero()
    );

    player.physicsImpostor.setAngularVelocity(
        BABYLON.Vector3.Zero()
    );

    player.position = respawnPoint.clone();
    canJump = true;
}
    function updateHealthBar(){

    const bar = document.getElementById("healthBar");
    const flash = document.getElementById("damageFlash");

    if (!bar) return;

    displayHealth += (health - displayHealth) * 0.15;

    let percent = (displayHealth / maxHealth) * 100;
    bar.style.width = percent + "%";

    flashAlpha *= 0.85;
    flash.style.opacity = flashAlpha;

    if (health <= 0){
        respawn();
        health = maxHealth;
        displayHealth = maxHealth;
    }
}
    function isGrounded(){
    let ray = new BABYLON.Ray(
        player.position,
        new BABYLON.Vector3(0, -1, 0),
        1.6
    );

    let hit = scene.pickWithRay(ray, function(m){
        return m !== player && m.physicsImpostor;
    });

    if (!hit || !hit.hit) return false;

    return hit.distance < 1.4;
}
    function handlePickup() {
            if (heldBox) { heldBox = false; return; }

            scene.meshes.forEach(function(mesh) {
                if (mesh.isCarryable && mesh !== player) {
                    let dist = BABYLON.Vector3.Distance(player.position, mesh.position);
                    if (dist < 4 && heldBox === false) {
                        heldBox = mesh;
                    }
                }
            });
        }
    
        
    function createMover(x, y, z, w, h, d, axis, range, speed){
            const mover = createBox(x, y, z, w, h, d, 0, 0, 0, moverColor);
            mover.unfreezeWorldMatrix();
            mover.homeX = x;
            mover.homeY = y;
            mover.homeZ = z;
            mover.axis = axis;
            mover.range = range;
            mover.speed = speed;
            mover.dir = 1;

            var moverUpdate = function(){
                var dx = 0, dy = 0, dz = 0;
                if (mover.axis === 'x'){
                    dx = mover.speed * mover.dir;
                    mover.position.x += dx;
                    if (mover.position.x > mover.homeX + mover.range){ mover.dir = -1; }
                    if (mover.position.x < mover.homeX - mover.range){ mover.dir = 1; }
                }
                if (mover.axis === 'y'){
                    dy = mover.speed * mover.dir;
                    mover.position.y += dy;
                    if (mover.position.y > mover.homeY + mover.range){ mover.dir = -1; }
                    if (mover.position.y < mover.homeY - mover.range){ mover.dir = 1; }
                }
                if (mover.axis === 'z'){
                    dz = mover.speed * mover.dir;
                    mover.position.z += dz;
                    if (mover.position.z > mover.homeZ + mover.range){ mover.dir = -1; }
                    if (mover.position.z < mover.homeZ - mover.range){ mover.dir = 1; }
                }
                mover.physicsImpostor.physicsBody.position.set(mover.position.x, mover.position.y, mover.position.z);

                if (player.intersectsMesh(mover, false) && player.position.y > mover.position.y){
                    player.position.x += dx;
                    player.position.y += dy;
                    player.position.z += dz;
                }
            };

            scene.registerAfterRender(moverUpdate);
            levelObservers.push(moverUpdate);
            return mover;
        }
    function createMoverLava(x, y, z, w, h, d, axis, range, speed){
            const lava = createLava(x, y, z, w, h, d);
            lava.unfreezeWorldMatrix();
            lava.homeX = x;
            lava.homeY = y;
            lava.homeZ = z;
            lava.axis = axis;
            lava.range = range;
            lava.speed = speed;
            lava.dir = 1;

            var lavaUpdate = function(){
                if (lava.axis === 'x'){
                    lava.position.x += lava.speed * lava.dir;
                    if (lava.position.x > lava.homeX + lava.range){ lava.dir = -1; }
                    if (lava.position.x < lava.homeX - lava.range){ lava.dir = 1; }
                }
                if (lava.axis === 'y'){
                    lava.position.y += lava.speed * lava.dir;
                    if (lava.position.y > lava.homeY + lava.range){ lava.dir = -1; }
                    if (lava.position.y < lava.homeY - lava.range){ lava.dir = 1; }
                }
                if (lava.axis === 'z'){
                    lava.position.z += lava.speed * lava.dir;
                    if (lava.position.z > lava.homeZ + lava.range){ lava.dir = -1; }
                    if (lava.position.z < lava.homeZ - lava.range){ lava.dir = 1; }
                }
                lava.physicsImpostor.physicsBody.position.set(lava.position.x, lava.position.y, lava.position.z);
            };

            scene.registerAfterRender(lavaUpdate);
            levelObservers.push(lavaUpdate);
            return lava;
        }
    function createCheckpoint(x, y, z){
            const pole = BABYLON.MeshBuilder.CreateCylinder('cpPole', {height: 4, diameter: 0.2}, scene);
            pole.material = new BABYLON.StandardMaterial("poleMaterial", scene);
            pole.material.diffuseColor = new BABYLON.Color3(0.45, 0.28, 0.12);
            pole.position = new BABYLON.Vector3(x, y + 2, z);
            pole.freezeWorldMatrix();

            const ball = BABYLON.MeshBuilder.CreateSphere('cpBall', {segments: 10, diameter: 0.45}, scene);
            ball.material = new BABYLON.StandardMaterial("ballMaterial", scene);
            ball.material.diffuseColor  = new BABYLON.Color3(1, 0.84, 0);
            ball.material.emissiveColor = new BABYLON.Color3(0.4, 0.3, 0.0);
            ball.position = new BABYLON.Vector3(x, y + 4, z);
            ball.freezeWorldMatrix();

            const flag = BABYLON.MeshBuilder.CreateDisc('cpFlag', {radius: 0.8, tessellation: 3}, scene);
            flag.material = new BABYLON.StandardMaterial("flagMaterial", scene);
            flag.material.diffuseColor  = new BABYLON.Color3(0.9, 0.1, 0.1);
            flag.material.emissiveColor = new BABYLON.Color3(0.4, 0.0, 0.0);
            flag.material.backFaceCulling = false;
            flag.position = new BABYLON.Vector3(x, y + 3.3, z - 0.4);
            flag.rotation = new BABYLON.Vector3(0, 1.5708, 0);

            const ring = BABYLON.MeshBuilder.CreateTorus('cpRing', {diameter: 5, thickness: 0.15, tessellation: 32}, scene);
            ring.material = new BABYLON.StandardMaterial("ringMaterial", scene);
            ring.material.diffuseColor  = new BABYLON.Color3(0.9, 0.1, 0.1);
            ring.material.emissiveColor = new BABYLON.Color3(0.4, 0.0, 0.0);
            ring.position = new BABYLON.Vector3(x, y + 0.05, z);
            ring.freezeWorldMatrix();

            flag.activated = false;
            flag.triggerPos = new BABYLON.Vector3(x, y, z);
            flag.ring = ring;
            flag.topY = y + 3.3;
            flag.bottomY = y + 0.7;
            flag.raising = false;
            flag.setEnabled(false);

            checkpoints.push(flag);
            levelObjects.push(pole, ball, flag, ring);
            return flag;
        }
    function createTrampoline(x, y, z, power){

    power = power || 40;

    const pole = BABYLON.MeshBuilder.CreateCylinder(
        "trampPole",
        {
            height: 1.2,
            diameter: 0.4
        },
        scene
    );

    pole.position = new BABYLON.Vector3(
        x,
        y - 0.6,
        z
    );

    const poleMat = new BABYLON.StandardMaterial(
        "poleMat",
        scene
    );

    poleMat.diffuseColor =
        new BABYLON.Color3(0.4, 0.4, 0.4);

    pole.material = poleMat;
    pole.freezeWorldMatrix();

    const tramp = BABYLON.MeshBuilder.CreateCylinder(
        "trampoline",
        {
            height: 0.25,
            diameter: 3
        },
        scene
    );

    tramp.position = new BABYLON.Vector3(
        x,
        y,
        z
    );

    const trampMat =
        new BABYLON.StandardMaterial(
            "trampMat",
            scene
        );

    trampMat.diffuseColor =
        new BABYLON.Color3(0, 0, 1);

    trampMat.emissiveColor =
        new BABYLON.Color3(0.2, 0.2, 1);

    tramp.material = trampMat;

    tramp.physicsImpostor =
        new BABYLON.PhysicsImpostor(
            tramp,
            BABYLON.PhysicsImpostor.CylinderImpostor,
            {
                mass: 0
            },
            scene
        );
    tramp.freezeWorldMatrix();

    levelObjects.push(pole);
    levelObjects.push(tramp);

    var trampUpdate = function(){

        if(player.intersectsMesh(tramp, false)){

            let vel =
                player.physicsImpostor.getLinearVelocity();

            if(vel.y < 0){

                player.physicsImpostor.setLinearVelocity(
                    new BABYLON.Vector3(
                        vel.x,
                        power,
                        vel.z
                    )
                );
            }
        }
    };

    scene.registerAfterRender(trampUpdate);
    levelObservers.push(trampUpdate);

    return tramp;
}
    function createLadder(x, y, z, height){

    const railMat =
        new BABYLON.StandardMaterial("railMat", scene);

    railMat.diffuseColor =
        new BABYLON.Color3(0.6, 0.4, 0.2);

    const leftRail = BABYLON.MeshBuilder.CreateBox(
        "leftRail",
        {
            width: 0.25,
            height: height,
            depth: 0.25
        },
        scene
    );

    leftRail.position =
        new BABYLON.Vector3(
            x - 0.8,
            y + height / 2,
            z
        );

    leftRail.material = railMat;
    leftRail.freezeWorldMatrix();

    const rightRail = BABYLON.MeshBuilder.CreateBox(
        "rightRail",
        {
            width: 0.25,
            height: height,
            depth: 0.25
        },
        scene
    );

    rightRail.position =
        new BABYLON.Vector3(
            x + 0.8,
            y + height / 2,
            z
        );

    rightRail.material = railMat;
    rightRail.freezeWorldMatrix();

    levelObjects.push(leftRail, rightRail);

    for(let i = 1; i < height; i += 1){

        const rung =
            BABYLON.MeshBuilder.CreateBox(
                "rung",
                {
                    width: 1.6,
                    height: 0.15,
                    depth: 0.25
                },
                scene
            );

        rung.position =
            new BABYLON.Vector3(
                x,
                y + i,
                z
            );

        rung.material = railMat;
        rung.freezeWorldMatrix();

        levelObjects.push(rung);
    }

    const climbZone =
        BABYLON.MeshBuilder.CreateBox(
            "climbZone",
            {
                width: 2,
                height: height,
                depth: 1
            },
            scene
        );

    climbZone.isVisible = false;

    climbZone.position =
        new BABYLON.Vector3(
            x,
            y + height / 2,
            z
        );
    climbZone.freezeWorldMatrix();

    ladders.push(climbZone);
    levelObjects.push(climbZone);

    return climbZone;
}
    function createFallingBlock(x, y, z, w, h, d, disappearTime){

    disappearTime = disappearTime || 2000;

    const block = createBox(x, y, z, w, h, d, 0, 0, 0, "#ff64c8");

    block.triggered = false;
    block.gone = false;

    const updateBlock = function(){

        if(block.isDisposed() || block.gone){
            return;
        }

        let playerAbove =
            player.intersectsMesh(block, false) &&
            player.position.y > block.position.y;

        if(playerAbove && !block.triggered){

            block.triggered = true;

            setTimeout(function(){

                if(block.isDisposed()){
                    return;
                }

                block.gone = true;

                block.setEnabled(false);

                if(block.physicsImpostor){
                    block.physicsImpostor.dispose();
                    block.physicsImpostor = null;
                }

            }, disappearTime);
        }
    };

    scene.registerAfterRender(updateBlock);
    levelObservers.push(updateBlock);

    return block;
}
function spawnById(id, position){

    var spawn = BABYLON.MeshBuilder.CreateSphere("spawn_" + id, {
        diameter: 2,
        segments: 16
    }, scene);

    spawn.position = position.clone();
    spawn.position.y += 2;

    var mat = new BABYLON.StandardMaterial("spawnMat_" + id, scene);
    mat.diffuseColor = new BABYLON.Color3(0, 1, 0);
    mat.emissiveColor = new BABYLON.Color3(0, 0.5, 0);
    spawn.material = mat;

    spawn.physicsImpostor = new BABYLON.PhysicsImpostor(
        spawn,
        BABYLON.PhysicsImpostor.SphereImpostor,
        { mass: 0, restitution: 0.5 },
        scene
    );

    var t = 0;

    var fade = function () {
        t += 0.02;

        spawn.scaling.x *= 1.01;
        spawn.scaling.y *= 1.01;
        spawn.scaling.z *= 1.01;

        spawn.material.alpha = 1 - t;

        if (t >= 1) {
            scene.unregisterAfterRender(fade);
            spawn.dispose();
        }
    };

    scene.registerAfterRender(fade);

    return spawn;
}
function addFloatingText(mesh, text) {

    const plane = BABYLON.MeshBuilder.CreatePlane("labelPlane", {
        width: 4,
        height: 1
    }, scene);

    plane.parent = mesh;
    plane.position.y = 2.5;

    const texture = new BABYLON.DynamicTexture("labelTex", {width:512, height:128}, scene);
    const ctx = texture.getContext();

    ctx.font = "bold 60px Arial";
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.fillText(text, 256, 80);

    texture.update();

    const mat = new BABYLON.StandardMaterial("labelMat", scene);
    mat.diffuseTexture = texture;
    mat.emissiveColor = new BABYLON.Color3(1,1,1);
    mat.backFaceCulling = false;
    mat.disableLighting = true;

    plane.material = mat;

    return plane;
}

function createAppearBlock(x, y, z, w, h, d, id){

    const block = createBox(
        x, y, z,
        w, h, d,
        0, 0, 0,
        "#AAAAAA"
    );

    block.appearId = id;

    block.setEnabled(false);

    if (!spawnRegistry[id]) {
        spawnRegistry[id] = [];
    }

    spawnRegistry[id].push(block);

    return block;
}
function createSpawnBlock(x, y, z, w, h, d, id, cost){

    var block = createBox(
        x, y, z,
        w, h, d,
        0, 0, 0,
        "#00AAFF"
    );

    block.cost = cost;
    block.id = id;
    block.bought = false;

    var label = addFloatingText(block, "Cost: " + cost);

    var updateBlock = function () {

        if (block.bought) return;

        if (
            player.intersectsMesh(block, false) &&
            coinCount >= cost
        ) {

            coinCount -= cost;
            document.getElementById("coinCount").textContent = coinCount;

            block.bought = true;

            if (block.physicsImpostor) {
                block.physicsImpostor.dispose();
                block.physicsImpostor = null;
            }

            block.setEnabled(false);
            label.dispose();

            if (spawnRegistry[id]) {
                spawnRegistry[id].forEach(function(obj){
                    obj.setEnabled(true);
                });
            }
        }
    };

    scene.registerAfterRender(updateBlock);

    return block;
}
    function createLava(x, y, z, w, h, d){
            const lava = BABYLON.MeshBuilder.CreateBox('lava', {width: w, height: h, depth: d}, scene);
            lava.material = new BABYLON.StandardMaterial("lavaMaterial", scene);
            lava.material.diffuseColor  = new BABYLON.Color3(1, 0.3, 0);
            lava.material.emissiveColor = new BABYLON.Color3(0.8, 0.2, 0);
            lava.position = new BABYLON.Vector3(x, y, z);
            lava.physicsImpostor = new BABYLON.PhysicsImpostor(lava, BABYLON.PhysicsImpostor.BoxImpostor, {mass: 0, restitution: 0.5}, scene);

         
        lava.physicsImpostor.registerOnPhysicsCollide(player.physicsImpostor, function(){
    health = 0;
flashAlpha = 0.8;
});
            lava.freezeWorldMatrix();

            lavas.push(lava);
            levelObjects.push(lava);
            return lava;
        }
    function createSign(x, y, z, text) {
    const post = BABYLON.MeshBuilder.CreateBox("signPost", {width: 0.4, height: 2, depth: 0.4}, scene);
    post.position = new BABYLON.Vector3(x, y + 1, z);

    const postMat = new BABYLON.StandardMaterial("postMat", scene);
    postMat.diffuseColor = new BABYLON.Color3(0.35, 0.22, 0.1);
    post.material = postMat;

    post.physicsImpostor = new BABYLON.PhysicsImpostor(
        post,
        BABYLON.PhysicsImpostor.BoxImpostor,
        { mass: 0 },
        scene
    );
    post.freezeWorldMatrix();

    const board = BABYLON.MeshBuilder.CreateBox("signBoard", {width: 2.5, height: 1.2, depth: 0.2}, scene);
    board.position = new BABYLON.Vector3(x, y + 2.2, z);

    const boardMat = new BABYLON.StandardMaterial("boardMat", scene);
    boardMat.diffuseColor = new BABYLON.Color3(0.35, 0.22, 0.1);
    board.material = boardMat;

    board.physicsImpostor = new BABYLON.PhysicsImpostor(
        board,
        BABYLON.PhysicsImpostor.BoxImpostor,
        { mass: 0 },
        scene
    );
    board.freezeWorldMatrix();

    board.signText = text;

    signs.push(board);
    levelObjects.push(post, board);

    return board;
}
    function createPortal(x, y, z, nextLevel) {

    const portal = BABYLON.MeshBuilder.CreatePolyhedron("portalDiamond", {
        type: 1
    }, scene);

    portal.position = new BABYLON.Vector3(x, y, z);
    portal.scaling = new BABYLON.Vector3(1.2, 1.2, 1.2);

    const mat = new BABYLON.StandardMaterial("portalMat", scene);
    mat.diffuseColor = new BABYLON.Color3(0.1, 0.6, 1.0);
    mat.emissiveColor = new BABYLON.Color3(0.0, 0.35, 0.9);
    mat.specularColor = new BABYLON.Color3(1, 1, 1);
    mat.alpha = 0.95;

    portal.material = mat;

    portal.triggered = false;

    var portalCheck = function () {
        if (portal.isDisposed()) { return; }

        portal.rotation.y += 0.01;
        portal.rotation.x += 0.005;

        if (!portal.triggered && player.intersectsMesh(portal, false)) {
            portal.triggered = true;

            setTimeout(function () {
                clearLevel();
                loadLevel(nextLevel);
            }, 150);
        }
    };

    scene.registerAfterRender(portalCheck);
    levelObservers.push(portalCheck);
    levelObjects.push(portal);

    return portal;
}
    function createSpike(x, y, z){

    const spike = BABYLON.MeshBuilder.CreateCylinder(
        "spike",
        {
            height: 2,
            diameterTop: 0,
            diameterBottom: 2,
            tessellation: 4
        },
        scene
    );

    spike.position = new BABYLON.Vector3(x, y + 1, z);

    const mat = new BABYLON.StandardMaterial("spikeMat", scene);
    mat.diffuseColor = new BABYLON.Color3(0.7, 0.7, 0.7);
    spike.material = mat;

    spike.physicsImpostor =
        new BABYLON.PhysicsImpostor(
            spike,
            BABYLON.PhysicsImpostor.CylinderImpostor,
            { mass: 0 },
            scene
        );
    spike.freezeWorldMatrix();

    let canDamage = true;

    spike.physicsImpostor.registerOnPhysicsCollide(
        player.physicsImpostor,
        function(){

            if(canDamage){

                health -= 20;
                flashAlpha = 0.4;

                canDamage = false;

                setTimeout(function(){
                    canDamage = true;
                }, 500);
            }
        }
    );

    levelObjects.push(spike);

    return spike;
}
    function createCoin(x, y, z){
            
            const coin = BABYLON.MeshBuilder.CreateCylinder("coin", {
                height: 0.15,
                diameter: 1.2,
                tessellation: 24
            }, scene);

            coin.position = new BABYLON.Vector3(x, y, z);
            coin.rotation.x = Math.PI / 2;   

            const coinMat = new BABYLON.StandardMaterial("coinMat", scene);
            coinMat.diffuseColor  = new BABYLON.Color3(1, 0.84, 0);
            coinMat.emissiveColor = new BABYLON.Color3(0.5, 0.4, 0.0);
            coin.material = coinMat;

            coin.collected = false;

            var coinUpdate = function(){
                if (coin.isDisposed()) { return; }

                coin.rotate(BABYLON.Axis.Y, 0.08, BABYLON.Space.WORLD);

                if (!coin.collected &&
                    BABYLON.Vector3.Distance(player.position, coin.position) < 2){
                    coin.collected = true;
                    coinCount += 1;
                    document.getElementById("coinCount").textContent = coinCount;
                    coin.dispose();
                }
            };

            scene.registerAfterRender(coinUpdate);
            levelObservers.push(coinUpdate);
            levelObjects.push(coin);
            coins.push(coin);
            return coin;
        }
    
   




    function loadLevel(level) {
            respawnPoint = new BABYLON.Vector3(0, 4, 0);
            player.physicsImpostor.setLinearVelocity(BABYLON.Vector3.Zero());
            player.physicsImpostor.setAngularVelocity(BABYLON.Vector3.Zero());
            player.position = new BABYLON.Vector3(0, 15, 0);
            currentLevel = level;

            if (level === 1) {
      // Main base
createBox(0, 0, 0, 12, 1, 12, 0, 0, 0, "#5fa342");
createBox(-0.5, -1, 18, 24, 3, 24, 0, 0, 0, "#5fa342");
createBox(-18, -1, 1, 24, 3, 24, 0, 0, 0, "#5fa342");
createBox(18, -1, 0, 24, 3, 24, 0, 0, 0, "#5fa342");
createBox(18, -1, 24, 24, 3, 24, 0, 0, 0, "#5fa342");
createBox(-18, -1, 25, 24, 3, 24, 0, 0, 0, "#5fa342");
createBox(18, -1, -24, 24, 3, 24, 0, 0, 0, "#5fa342");
createBox(-18, -1, -23, 24, 3, 24, 0, 0, 0, "#5fa342");
createBox(-1, -0.5, 31, 16, 2, 2, 0, 0, 0, "#5fa342");
createBox(0, -0.5, 33, 16, 2, 2, 0, 0, 0, "#5fa342");
createBox(0, -0.5, 35, 16, 2, 2, 0, 0, 0, "#5fa342");
createBox(-2, 0, 36.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(5.5, 0, 36.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(13, 0, 36.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(21, 0, 36.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(26, 0, 36.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(-3.5, 0, -30.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(-3.5, 0, -31.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(-3.5, 0, -32.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(-3.5, 0, -33.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(-3.5, 0, -34.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(2.5, 0, -30.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(3.5, 0, -31.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(3.5, 0, -32.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(3, 0, -33.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(3, 0, -34.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(2, 0, -35.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(-6, 0, -35.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(-14, 0, -35.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(-22, 0, -35.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(-26, 0, -35.5, 8, 1, 1, 0, 0, 0, "#5fa342");
createBox(-0.5, 1, 0, 12, 1, 12, 0, 0, 0, "#828282");
createBox(0, -0.25, -12, 12, 1.5, 12, 0, 0, 0, "#5fa342");
createBox(0, -0.25, -24, 12, 1.5, 12, 0, 0, 0, "#5fa342");
createBox(-0.5, 1, 12, 12, 1, 12, 0, 0, 0, "#828282");
createMoneyBlock(3, 3.5, 11);
createMoneyBlock(3, 3.5, 6.5);
createMoneyBlock(3, 3.5, 2);
createBox(-2, 1.75, 13.5, 4, 0.5, 4, 0, 0, 0, "#3278ff");
createBox(-2, 1.75, 9.5, 4, 0.5, 4, 0, 0, 0, "#3278ff");
createBox(-2, 1.75, 5.5, 4, 0.5, 4, 0, 0, 0, "#3278ff");
createBox(-2, 1.75, 1.5, 4, 0.5, 4, 0, 0, 0, "#3278ff");
createBox(-2, 1.75, -2, 4, 0.5, 4, 0, 0, 0, "#3278ff");
createBox(2, 1.75, 13.5, 4, 0.5, 4, 0, 0, 0, "#3278ff");
createBox(2, 1.75, 9.5, 4, 0.5, 4, 0, 0, 0, "#3278ff");
createBox(2, 1.75, 5.5, 4, 0.5, 4, 0, 0, 0, "#3278ff");
createBox(2, 1.75, 1.5, 4, 0.5, 4, 0, 0, 0, "#3278ff");
createBox(2, 1.75, -2, 4, 0.5, 4, 0, 0, 0, "#3278ff");
createBox(3.5, 3.5, 17.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(-0.5, 3.5, 17.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(-4.5, 3.5, 17.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(-6, 3.5, 15, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 3.5, 11, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 3.5, 3, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 3.5, -1, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 3.5, -4, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-3.5, 3.5, -5.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(0.5, 3.5, -5.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(3.5, 3.5, -5.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(5, 3.5, -3, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 3.5, 1, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 3.5, 5, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 3.5, 9, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 3.5, 13, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 3.5, 16, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 7.5, 16, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 7.5, 12.5, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 7.5, 9, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 7.5, 5, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 7.5, 1, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 7.5, -3, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-4.5, 7.5, -5.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(-0.5, 7.5, -5.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(3.5, 7.5, -5.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(5, 7.5, -3, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 7.5, 1, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 7.5, 5, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 7.5, 9, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 7.5, 13, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 7.5, 16, 1, 4, 4, 0, 0, 0, "#828282");
createBox(2.5, 7.5, 17.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(-1, 7.5, 17.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(-4.5, 7.5, 17.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(-4.5, 11.5, 17.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(-0.5, 11.5, 17.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(3.5, 11.5, 17.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(-6, 11.5, 15, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 11.5, 11, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 11.5, 7, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 11.5, 3, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 11.5, -1, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 11.5, -4, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-3.5, 11.5, -5.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(0.5, 11.5, -5.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(3.5, 11.5, -5.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(5, 11.5, -3, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 11.5, 1, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 11.5, 5, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 11.5, 9, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 11.5, 12.5, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 11.5, 16, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 15.5, 16, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 15.5, 12, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 15.5, 8, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 15.5, 4, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 15.5, 0, 1, 4, 4, 0, 0, 0, "#828282");
createBox(5, 15.5, -4, 1, 4, 4, 0, 0, 0, "#828282");
createBox(2.5, 15.5, -5.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(-1.5, 15.5, -5.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(-4.5, 15.5, -5.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(-6, 15.5, -3, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 15.5, 1, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 15.5, 5, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 15.5, 9, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 15.5, 13, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-6, 15.5, 16, 1, 4, 4, 0, 0, 0, "#828282");
createBox(-3.5, 15.5, 17.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(-0.5, 15.5, 17.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(3, 15.5, 17.5, 4, 4, 1, 0, 0, 0, "#828282");
createBox(0, 9.5, 11, 12, 1, 12, 0, 0, 0, "#828282");
createBox(-0.5, 17, 12, 12, 1, 12, 0, 0, 0, "#828282");
createBox(0, 9.5, 3.5, 12, 1, 12, 0, 0, 0, "#828282");
createBox(-0.5, 17, 0, 12, 1, 12, 0, 0, 0, "#828282");
createBox(-3.5, 9.75, -3.5, 4, 0.5, 4, 0, 0, 0, "#828282");
createBox(-1.5, 9.75, -3.5, 4, 0.5, 4, 0, 0, 0, "#828282");
createBox(-1.5, 9.25, -3, 4, 0.5, 4, 0, 0, 0, "#828282");
createBox(-3.5, 9.25, -3, 4, 0.5, 4, 0, 0, 0, "#828282");
createButtonBlock(-8, 1, 11);
            }

          
        }
    function clearLevel() {
        
            levelObservers.forEach(function(fn){ scene.unregisterAfterRender(fn); });
            levelObservers.length = 0;

         levelObjects.forEach(function(obj) {
   if (obj && !obj.isDisposed()) {
        if (obj.physicsImpostor) obj.physicsImpostor.dispose();
        obj.dispose();
    }
});
          
            levelObjects.length = 0;

            lavas.length = 0;
            checkpoints.length = 0;
            signs.length = 0;
            ladders.length = 0;
            movableBlocks.length = 0;
            nearbySign = undefined;
            signOpen = false;
            signUI.style.display = "none";
            signPrompt.style.display = "none";
            heldBox = false;
        }

        

    scene.registerAfterRender(function() {

            nearbySign = undefined;
        nearbySign = signs.find(function (sign) {
    return sign &&
        !sign.isDisposed() &&
        BABYLON.Vector3.Distance(player.position, sign.position) < 3.5;
});

            if (signOpen && !nearbySign) {
                signOpen = false;
                signUI.style.display = "none";
            }

            if (heldBox) {
                if (heldBox.isDisposed && heldBox.isDisposed()) {
                    heldBox = false;
                } else {
                    let forward = camera.getDirection(BABYLON.Axis.Z);
                    forward.y = 0;
                    forward = forward.normalize();
                    heldBox.position = new BABYLON.Vector3(
                        player.position.x + forward.x * 2.5,
                        player.position.y + 1.2,
                        player.position.z + forward.z * 2.5
                    );
                    heldBox.physicsImpostor.setLinearVelocity(BABYLON.Vector3.Zero());
                    heldBox.physicsImpostor.setAngularVelocity(BABYLON.Vector3.Zero());
                }
            }

            var vel = player.physicsImpostor.getLinearVelocity();
            player.physicsImpostor.setLinearVelocity(vel.scale(0.90));

            var forward = camera.getDirection(BABYLON.Axis.Z);
            forward.y = 0;
            forward = forward.normalize().scale(0.7);

            var right = camera.getDirection(BABYLON.Axis.X);
            right.y = 0;
            right = right.normalize().scale(0.7);

            if (gameStarted) {
                if (keys.w) { player.applyImpulse(forward, player.getAbsolutePosition()); }
                if (keys.s) { player.applyImpulse(forward.scale(-1), player.getAbsolutePosition()); }
                if (keys.a) { player.applyImpulse(right.scale(-1), player.getAbsolutePosition()); }
                if (keys.d) { player.applyImpulse(right, player.getAbsolutePosition()); }

               
             let grounded = isGrounded();

if (keys[' '] && grounded) {

    let vel = player.physicsImpostor.getLinearVelocity();

    player.physicsImpostor.setLinearVelocity(
        new BABYLON.Vector3(vel.x, 10, vel.z)
    );
}}

            if (player.position.y < -1) {
                respawn();
            }
let touchingLadder = ladders.some(function(ladder){
    return player.intersectsMesh(ladder, false);
});

if (touchingLadder) {

    let vel = player.physicsImpostor.getLinearVelocity();

    if (keys.w) {
        vel.y = 6;
    }
    else if (keys.s) {
        vel.y = -6;
    }
    else {
        vel.y = 0;
    }

    player.physicsImpostor.setLinearVelocity(vel);
}
            lavaPulse += lavaDir;
            if (lavaPulse > 1) { lavaPulse = 1; lavaDir = -0.005; }
            if (lavaPulse < 0) { lavaPulse = 0; lavaDir = 0.005; }

            var lavaColor = BABYLON.Color3.Lerp(
                new BABYLON.Color3(1, 0, 0),
                new BABYLON.Color3(1, 1, 0),
                lavaPulse
            );
            lavas.forEach(function(lava){
                lava.material.diffuseColor  = lavaColor;
                lava.material.emissiveColor = lavaColor.scale(0.5);
            });

            checkpoints.forEach(function(cp){
                if (!cp.activated && BABYLON.Vector3.Distance(player.position, cp.triggerPos) < 2.5){
                    cp.activated = true;
                    cp.material.diffuseColor  = new BABYLON.Color3(0.1, 0.9, 0.2);
                    cp.material.emissiveColor = new BABYLON.Color3(0.0, 0.5, 0.1);
                    cp.ring.material.diffuseColor  = new BABYLON.Color3(0.1, 0.9, 0.2);
                    cp.ring.material.emissiveColor = new BABYLON.Color3(0.0, 0.5, 0.1);
                    cp.position.y = cp.bottomY;
                    cp.setEnabled(true);
                    cp.raising = true;
                    respawnPoint = new BABYLON.Vector3(cp.triggerPos.x, cp.triggerPos.y + 2, cp.triggerPos.z);
                }
                if (cp.raising){
                    cp.position.y += 0.05;
                    if (cp.position.y >= cp.topY){
                        cp.position.y = cp.topY;
                        cp.raising = false;
                    }
                }
              

                
            });
updateHealthBar();
            camera.position = new BABYLON.Vector3(player.position.x, player.position.y + 0.5, player.position.z);
        });

   

        return scene;
    }

    const scene = run();

    engine.runRenderLoop(function(){
        scene.render();
    });

    window.addEventListener('resize', function(){
        engine.resize();
    });
});
    </script>
</head>
<body>

<div id="menu">
    <h1>Tycoon 2.0</h1>
</div>

<div class="btn" id="playBtn">
    <h3>Play</h3>
</div>

<div class="btn" id="howBtn">
    <h3>How To Play</h3>
</div>

<div class="btn" id="backBtn" style="display:none;">
    <h3>Back</h3>
</div>

<div id="fovUI" style="
    display:none;
    position:absolute;
    bottom:544px;
    left:360px;
    background:rgba(0, 0, 0,0.6);
    padding:10px;
    color:white;
    font-family:Arial;
    z-index:2000;
">
    FOV:
    <input id="fovSlider" type="range" min="60" max="120" value="80">
    <span id="fovValue">80</span>
</div>
<div id="signUI" style="
    position:absolute;
    bottom:20px;
    left:50%;
    transform:translateX(-50%);
    background:rgba(0,0,0,0.7);
    color:white;
    padding:12px;
    font-family:Arial;
    font-size:18px;
    display:none;
    z-index:3000;
    max-width:400px;
    text-align:center;
">
</div>

<div id="signPrompt" style="
    position:absolute;
    bottom:80px;
    left:50%;
    transform:translateX(-50%);
    background:rgba(0,0,0,0.5);
    color:white;
    padding:8px 12px;
    font-family:Arial;
    font-size:16px;
    display:none;
    z-index:3000;
">
Press E to read
</div>
<div id="healthBarContainer" style="
    display:none;
    position:absolute;
    top:20px;
    left:20px;
    width:200px;
    height:20px;
    background:black;
    border:2px solid white;
    z-index:3000;
">

    <div id="healthBar" style="
        width:100%;
        height:100%;
        background:red;
    "></div>

</div>
<div id="damageFlash" style="
    position:absolute;
    top:0;
    left:0;
    width:100%;
    height:100%;
    background:red;
    opacity:0;
    pointer-events:none;
    z-index:5000;
"></div>
<div id="coinUI" style="
    display:none;
    position:absolute;
    top:50px;
    left:20px;
    width:200px;
    color:white;
    font-family:Arial;
    font-size:16px;
    z-index:3000;
">
    Coins: <span id="coinCount">0</span>
</div>
<canvas id="renderCanvas"></canvas>

</body>
</html>
*******************/


