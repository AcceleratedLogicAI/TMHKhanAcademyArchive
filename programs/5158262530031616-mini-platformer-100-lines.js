// No I am not "back". I was just bored. Also it's not for TCW.
function isTouching(a, b) { return a.x + a.width > b.x && a.x < b.x + b.width && a.y + a.height > b.y && a.y < b.y + b.height; }
function Entity(x, y, w, h) { this.x = x; this.y = y; this.width = w; this.height = h; }
var PLAYER_WIDTH = 20, PLAYER_HEIGHT = 25, GRAVITY = 0.3, BLOCK_SIZE = 40, blocks = [], Player, loadLevel, levelWidth = 0, levelHeight = 0, collisionTypes, blockTypes, player = null, keys = [], levelIndex = 0, levels = [["#-------##","#---------","#----#^---","----###---","~#----#--^","##----#--#","---#--#---","---#--#-!-","@-##~~#^#^","##########",],["----@-----","---###----","---~~~----","---###----","^^^^^^^-^^","#######-##","#---------","#---------","#!------^^","###~~~####",],["----------","#---------","#---------","#----##---","##----#---","##----#---","---#--#---","---#--#-!-","@-##~~#^##","##########",],["----------","----------","------^--#","-----###--","-#---#----","-----#----","-@--#-----","-#-----!--","------##^-","~~~~~~###~",],["#-----###-","#---##----","-#-#-#----","--#---#---","-#--#--#--","#--#@#--#-","=#---#--#-","--###--#--","-#----#-#-","#-!-###--#-",],["----------","----------","-#-####-#-","---#@-#---","-#-##-#-#-","---#--#---","-#-#-#--#-","-!-#-------","-#-####-#-","~~~####~~~",],["----------","----^-----","----#-----","----!-##--","----#---#-","---#-#----","----~---#-","---~-~----","--~-@---#-","##########",],[ "#-#-#-#-#-", "-#-0-0-#-#", "#-0-#-0-#-", "-!-#-#-0-#", "#-#-#-#-0-", "-#-#-#-0-#", "#-#-#-0-#-", "-#-#@0-#-#", "#-#-#-#-#-", "-#-#-#-#-#", ],["----------","----------","----------","----------","----------","----@-----","----------","----------","----------","##########",], ];
keyPressed = function() { keys[key] = keys[keyCode] = true; };
keyReleased = function() { keys[key] = keys[keyCode] = false; };
function nextLevel() { loadLevel(levelIndex + 1); }
collisionTypes = {
    "solid": { 
        x: function(a, b) { 
            a.x = a.prevX < b.x ? b.x - a.width : b.x + b.width; a.velocityX = 0; }, 
        y: function(a, b) {
            a.y = a.prevY < b.y ? b.y - a.height : b.y + b.height; 
            if (a.y < b.y) { a.isGrounded = true; }
            a.velocityY = 0; },
    },
    "goal": { x: nextLevel, y: function() {}, },
    "death": { x: function() { loadLevel(levelIndex); }, y: function() {} },
    "none": { x: function() {}, y: function() {}, },
};
blockTypes = {
    "@": function(x, y) {
        player = player || new Player(x, y);
        player.x = x;
        player.y = y;
    },
    "#": { collide: "solid", render: function(block) {
            fill(0);
            rect(block.x, block.y, block.width, block.height); 
        },
    },
    "!": { collide: "goal", render: function(block) { 
            fill(251, 0, 255);
            rect(block.x, block.y, block.width, block.height); 
        },
    },
    "^": { collide: "death", render: function(block) {
            fill(100);
            triangle(block.x + block.width / 2, block.y, block.x, block.y + block.height, block.x + block.width, block.y + block.height); 
        },
    },
    "~": { collide: "death", render: function(block) {
            fill(255, 100, 0); var s = block.width * 0.25;
            arc(block.x + s, block.y + s, s * 2, s * 2, -180, 0);
            arc(block.x + block.width - s, block.y + s, s * 2, s * 2, -180, 0);
            rect(block.x, block.y + s, block.width, block.height - s);
        },
    },
    "0": { collide: "none", render: function(){}, },
};
blockTypes[0].render = blockTypes["#"].render;
function Block(x, y, type) {
    Entity.call(this, x, y, BLOCK_SIZE, BLOCK_SIZE);
    this.type = type; this.collisionType = collisionTypes[blockTypes[type].collide];
    this.render = function() { blockTypes[type].render(this); } || function() {};
}
function loadLevel(index) {
    blocks.length = 0;
    levelIndex = index;
    var level = levels[index];
    levelWidth = Math.max.apply(null, level.map(function(row) { return row.length; })) * BLOCK_SIZE; levelHeight = level.length * BLOCK_SIZE;
    level.forEach(function (array, row) {
        array.split("").forEach(function(id, column) {
            var x = column * BLOCK_SIZE, y = row * BLOCK_SIZE;
            if (!blockTypes[id]) { return; }
            else if (typeof blockTypes[id] === "function") { blockTypes[id](x, y); }
            else { blocks.push(new Block(x, y, id)); }
        });
    });
}
function Player(x, y) {
    Entity.call(this, x, y, PLAYER_WIDTH, PLAYER_HEIGHT);
    this.velocityY = 0; this.jumpHeight = 7.5; this.speed = 3;
}
Player.prototype.draw = function() {
    this.prevX = this.x; this.prevY = this.y; this.velocityX = 0;
    if (keys[LEFT]) { this.velocityX -= this.speed; }
    if (keys[RIGHT]) { this.velocityX += this.speed; }
    this.x += this.velocityX;
    blocks.forEach(function(block) { 
        if (isTouching(this, block)) { block.collisionType.x(this, block); }
    }.bind(this));
    this.velocityY += GRAVITY;
    if (keys[UP] && this.isGrounded) { this.velocityY -= this.jumpHeight; }
    this.y += this.velocityY;
    this.isGrounded = false;
    blocks.forEach(function(block) { 
        if (isTouching(this, block)) { block.collisionType.y(this, block); }
    }.bind(this));
    this.x = constrain(this.x, 0, levelWidth - this.width); this.y = constrain(this.y, 0, levelHeight - this.height);
    fill(255, 0, 0);
    rect(this.x, this.y, this.width, this.height);
};
loadLevel(0); noStroke();
draw = function() {
    background(255);
    blocks.forEach(function(block) { block.render(); });
    player.draw();
    if (levelIndex === levels.length - 1) { textSize(20); textAlign(CENTER, CENTER); text("YOU WIN\nYOU BEAT 100 LINES OF CODE\ngood for you", width / 2, 100); }
}; // 100 lines