/** GLADIATOR.IO
 * 
 * a game by Team CodemasterZ
 * 
 * 
 ** DESCRIPTION
 * 
 * This game works best with a Right/Left Click & A Scroller Button on your mouse. A mobile version may be added in later versions of the game.
 * 
 * WASD to move.
 * 
 * Space to Reload if using bow, gun, or sling shot. Otherwise it is used to auto switch to your main weapon.
 * 
 * Left Click to lauch attack, or to select an option after right clicking, or to use something or switch weapons when hovering the Item Bar.
 * 
 * 
 ** CREDITS
 * 
 * Nightwaves Coding: Team Leader
 * Chris Studios: Enemy AI
 * TMH, MajorlyMinor: Graphics
 * SuperNova: Code Organization
 * 
 * @Nightwaves Let me know what I forgot :)
 * 
**/

//// CODE {

// DEBUG MODE {

// This provides a variety of changes to make the code editor's job more convenient. No cheats will be accessible this way in the final release, though ;)
var debugMode = true;

// }

// SETTINGS {

var camSpeed = 0.05;
var arenaWidth = 1000;
var arenaHeight = 1000;

// }

// VARIABLES {

// key tracking
var keys = [];

// this is whether or not a fight is currently going on
var fighting = false;

// }

// KEY TRACKING {

keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};

//}

// CAMERA OBJECT {

var Camera = function(speed) {
    // x and y are the coordinates the camera is currently focusing on
    this.x = 0;
    this.y = 0;
    // speed is how fast the camera moves to follow its subject
    this.speed = speed;
};
Camera.prototype.applyTo = function(scene) {
    // This function draws the scene with camera tranformations applied.
    
    pushMatrix();
    translate(width/2 - this.x, height/2 - this.y);
    scene();
    popMatrix();
};
Camera.prototype.shiftMouse = function() {
    // The mouse coordinates are adjusted here so that they correspond to the shifted scene.
    return { x: mouseX + this.x, y: mouseY + this.y };
};
Camera.prototype.follow = function(x, y) {
    // This moves the camera towards the coordinates given.
    
    this.x = lerp(this.x, x, this.speed);
    this.y = lerp(this.y, y, this.speed);
};

var cam = new Camera(camSpeed);

// }

// PLAYER OBJECT {

var Player = function(spawnX, spawnY, speed, name) {
    // spawnX and spawnY correspond to the place where the player will first appear, and where they reappear when defeated.
    this.spawnX = spawnX;
    this.spawnY = spawnY;
    
    
    // x and y are the player's current position
    this.x = spawnX;
    this.y = spawnY;
    
    
    // how fast the player moves (pixels per second)
    this.speed = speed;
    
    
    // should be obvious
    this.name = name;
    
    
    // targetX and targetY are the coordinates of the current eligible attack target (null if none is eligible)
    this.targetX = null;
    this.targetY = null;
    
    
    // facingX and facingY are the pointer coordinates
    this.facingX = 0;
    this.facingY = 0;
};
Player.prototype.draw = function() {
    noStroke();
    pushMatrix();
    translate(this.x, this.y);
    rotate(atan2(mouseY-height/2, mouseX-width/2));
    
    noStroke();
    fill(50, 100, 200);
    ellipse(0, 0, 50, 50); // body
    ellipse(30, -30, 15, 15); // left hand
    ellipse(30, 30, 15, 15); // right hand
    popMatrix();
    
    fill(0);
    textSize(15);
    text(this.name, this.x - 30, this.y + 40);
};
Player.prototype.move = function() {
    // actual movement
    if (keys[65]) {
        this.x -= this.speed;
    }
    else if (keys[68]) {
        this.x += this.speed;
    }
    if (keys[87]) {
        this.y -= this.speed;
    }
    else if (keys[83]) {
        this.y += this.speed;
    }
    
    // stay in the arena
    this.x = constrain(this.x, -arenaWidth/2, arenaWidth/2);
    this.y = constrain(this.y, -arenaHeight/2, arenaHeight/2);
};
Player.prototype.display = function() {
    this.draw();
    this.move();
};

var player = new Player(0, 400, 5, "Player_" + floor(random(0,1000)));

// }

// ENEMY OBJECT {

var Enemy = function(x, y, projectileDetectionRange, agility) {
    // coordinates
    this.x = x;
    this.y = y;
    
    // selectedWeapon is whatever the enemy is using
    this.weapon = null;
    // attackCooldown will be derived from the weapon
    this.attackCooldown = 0;
    // this will determine how easily an enemy can be hit
    this.pdr = projectileDetectionRange;
    // this is how fast the enemy changes direction
    this.agility = agility;
};
Enemy.prototype.draw = function() {
    ellipse(this.x, this.y, 50, 50);
    
    // enemy graphic (hands facing the top of the canvas pls)
    // @Graphic_Designers
};
Enemy.prototype.move = function() {
    // @AI_Designers
};
Enemy.prototype.attack = function(p) {
    // p represents the player to attack
    
    // @AI_Designers/@Gameplay_Designers
};
Enemy.prototype.display = function() {
    this.draw();
    this.move();
    
    // if player is in range,
    // enemy is ready to attack,
    // and a fight is going on, attack the player
    if (dist(player.x, player.y, this.x, this.y) < this.weapon.attackRange && this.attackCooldown <= 0) {
        this.attack(player);    
    }
};

// }

// GATE OBJECT {

var Gate = function() {
    // SN: I have absolutely no idea what this is for, I just copied it from the main program...
};

// }

// MAIN SCREEN {

var main = function() {
    // drawing the arena
    fill(148, 148, 107);
    stroke(0, 0, 0);
    strokeWeight(2);
    rect(-arenaWidth/2, -arenaHeight/2, arenaWidth, arenaHeight);
    
    // insert floor details here
    
    
    // @Graphic_Designers
    
    
    player.display();
};

// }

// DRAW {

draw = function() {
    background(117, 117, 117);
    cam.follow(player.x, player.y);
    cam.applyTo(main);
};

// }

//// }





