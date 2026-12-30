/*************************************
SUB https://www.khanacademy.org/computer-programming/flash-fires-subpage/6188766210244608
*************************************/
{
var dlay = 20;
var a = 300;
var currentScene;
var subX = 40;
var subY = 560;
var sub;
var playButton = 175;
var credits = 175;
var how = 175;
var back = 180;
var block_size = 20;
var blocks = [];
var player;
var update;
var level_map;
var level = 0;
var levels;
var keys = [];
var txtX = 200;
var txtY = 100;
var txtMove = 0;
var logoX = -250;
var logoY = 200;
var presentsX = -500;
var playerSpeed = 5;
}

var logo = function() {
    pushMatrix();
    scale(1.5);
    fill(255, 102, 0);
    stroke(242, 181, 58);
    strokeWeight(8);
    beginShape();
    curveVertex(logoX + 36,logoY + 65); 
    curveVertex(logoX + 73,logoY - 60); 
    curveVertex(logoX + 67,logoY + 10); 
    curveVertex(logoX + 44,logoY + 84); 
    curveVertex(logoX - 40,logoY + 72); 
    curveVertex(logoX - 70,logoY - 89);
    curveVertex(logoX - 10,logoY - 10);
    curveVertex(logoX - 28,logoY - 145); 
    curveVertex(logoX + 20,logoY - 88); 
    curveVertex(logoX + 25,logoY - 32); 
    curveVertex(logoX + 36,logoY + 11); 
    curveVertex(logoX + 72,logoY - 60); 
    curveVertex(logoX + 67,logoY + 31); /**/
    endShape();
    noFill();
    stroke(0, 0, 0);
    strokeWeight(3);
    arc(logoX + 6, logoY + 38, 75, 75, 55, 125);
    fill(255, 255, 255);
    noStroke();
    rect(logoX - 30, logoY + 29, 20, 15, 0, 5, 20, 20);  
    rect(logoX + 17, logoY + 29, 20, 15, 5, 0, 20, 20);  
    fill(0, 0, 0);
    ellipse(logoX - 20, logoY + 32, 8, 8);  
    ellipse(logoX + 26, logoY + 32, 8, 8);  
    rect(logoX - 30, logoY + 25, 20, 5);  
    rect(logoX + 17, logoY + 25, 20, 5);  
    triangle(logoX + 17, logoY + 25, logoX + 24, logoY + 30, logoX + 11, logoY + 35);
    triangle(logoX - 10, logoY + 25, logoX - 17, logoY + 30, logoX - 1, logoY + 35);
    textSize(40);
    fill(224, 203, 0);
    text("Flash Fire", logoX - 80, logoY + 147); 
    fill(0);
    text("Flash Fire", logoX - 78, logoY + 145); 
    fill(224, 203, 0);        
    text("Presents", presentsX - 2, 392);
    fill(0);
    text("Presents", presentsX, 390);
    popMatrix();
};
var keyPressed = function() {
    keys[keyCode] = true;
};
var keyReleased = function() {
    keys[keyCode] = false;
};
function collide(obj1, obj2) {
    return obj1.x<obj2.x+obj2.w&&obj1.x+obj1.w>obj2.x&& 
    obj1.y<obj2.y+obj2.h&&obj1.y+obj1.h>obj2.y;
}

function Bullet(x, y) {
    this.x = x;
    this.y = y;
}
Bullet.prototype.draw = function() {
    fill(255, 77, 0);
    rect(this.x, this.y, 6, 2, 7);
    this.x += 10;
};
var bullets = [];

//The Player
function Player(x, y) {
    this.x = x;
    this.y = y;
    this.prevX = x;
    this.prevY = y;
    this.w = 18;
    this.h = 18;
    this.gravity = 0;
    this.canJump = false;
    this.health = 25;
}
Player.prototype = {
    display: function() {
        // Draw the Player
        fill(25, 71, 0);
        rect(this.x, this.y, this.w, this.h, 8);
        fill(240, 209, 96);
        rect(this.x, this.y, 18, 7, 6, 6, 0, 0);
        fill(0);
        ellipse(this.x + 14, this.y + 4, 5, 4);
        rect(this.x - 5, this.y + 7, 16, 2, 6);
        rect(this.x + 5, this.y + 3, 8, 1, 3);
        rect(this.x + 5, this.y + 4, 1, 2, 3);
        rect(this.x, this.y + 7, 35, 2);
        rect(this.x + 33, this.y + 6, 1, 2);
        triangle(this.x - 5, this.y + 8, this.x + 27, this.y + 8, this.x - 5, this.y + 12);
        fill(0, 0, 0);
        arc(this.x + 9, this.y + 2, 18, 10, 180, 360);
    },  
    update: function() {
        this.prevX = this.x;
        this.prevY = this.y;
        
        this.y += this.gravity;
        this.gravity += 0.5;
        for(var i = 0; i < blocks.length; i++) {
            
                if(collide(this, blocks[i]) && (blocks[i].type === 'lava' || blocks[i].type === 'spike')) {
                    this.health -= 1;
                }
                if (collide(this, blocks[i]) && (blocks[i].type === 'heal')) {
                    if (this.health <= 25) {
                        this.health += 1/2;
                    }
                }
            if(collide(this, blocks[i])) {
                this.gravity = 0;
                if(this.prevY < blocks[i].prevY) {
                    this.canJump = true;
                    if(blocks[i].type === "trampoline") {
                        this.gravity -= 16;
                    }
                    if (blocks[i].type === "water") {
                        playerSpeed = 2;
                    } else {
                        playerSpeed = 5;
                    }
                }
                this.y = (this.prevY < blocks[i].prevY) ? blocks[i].y - this.h : blocks[i].y + blocks[i].h;
            }
        }
        if(keys[LEFT]) {    
            this.x -= playerSpeed;
        }
        if(keys[RIGHT]) {
            this.x += playerSpeed;
        }
        for(var i = 0; i < blocks.length; ++ i) {
                if (collide(this, blocks[i]) && (blocks[i].type === 'lava' || blocks[i].type === 'spike')) {
                    this.health -= 1;
                }
                if (collide(this, blocks[i]) && (blocks[i].type === 'heal')) {
                    if (this.health <= 25) {
                        this.health += 1/2;
                    }
                }
            if(collide(this, blocks[i])) {
                this.x = (this.prevX < blocks[i].prevX) ? blocks[i].x - this.w : blocks[i].x + blocks[i].h;
            }
    }
    if (this.health <= 0) {
        update();
        this.health = 25;
    }

        if (currentScene === 6 && keys[82]){
    update();
    this.health = 25;
        }
        
        if(keys[UP] && this.canJump) {
            this.gravity = -8;
        }
        this.canJump = false;
                
    },
};
player = new Player(200, 200);
function Block(x, y, type) {
    this.x = x;
    this.y = y;
    this.w = block_size + 0.5;
    this.h = block_size + 0.5;
    this.type = type;
    this.prevX = x;
    this.prevY = y;
}

// The Blocks
Block.prototype.display = function() {
    this.prevX = this.x;
    this.prevY = this.y;
    switch(this.type) {
        case "trunk":
            fill(102, 82, 3);
            rect(this.x, this.y, this.w, this.h);
            stroke(92, 58, 0); 
            line(this.x + 5, this.y + 1, this.x + 5, this.y + 25);
            line(this.x + 10, this.y + 1, this.x + 10, this.y + 25);
            line(this.x + 15, this.y + 1 , this.x + 15, this.y + 25);
            line(this.x + 20, this.y + 1, this.x + 20, this.y + 25);

            noStroke();
        break;
        case "light leaves":
            fill(2, 140, 0);
            rect(this.x, this.y, this.w, this.h);
        break;
        case "dark leaves":
            fill(7, 66, 0);
            rect(this.x, this.y, this.w, this.h);
        break;
        case "sand":
            fill(223, 235, 132);
            rect(this.x, this.y, this.w, this.h);
        break;
        case "grass":
            fill(94, 66, 0);
            rect(this.x, this.y, this.w, this.h);
            fill(26, 255, 0);
            triangle(this.x, this.y, this.x, this.y + 10, this.x + 6, this.y);
            triangle(this.x + 26, this.y, this.x + 26, this.y + 10, this.x + 19, this.y);
            triangle(this.x + 6, this.y, this.x + 12, this.y + 10, this.x + 19, this.y);

        break;
        case "dirt":
            fill(94, 66, 0);
            rect(this.x, this.y, this.w, this.h);
        break;
        case "":
        break;
        case "":
        break;
        case "ice":
            fill(15, 199, 255);
            rect(this.x, this.y, this.w, this.h);
            break;
            case "brick":
                fill(94, 94, 94);
                rect(this.x, this.y, this.w, this.h);
                noFill();
                strokeWeight(1);
                stroke(0, 0, 0);
                rect(this.x - 1, this.y, this.w, this.h/2);
                line(this.x + 13, this.y + 14, this.x + 13, this.y + 25); 
                noStroke();

            break;
            case "lava":
                fill(207, 48, 0);
                rect(this.x, this.y, this.w, this.h);

            break;
            case "trampoline":
                fill(255, 242, 0);
                arc(this.x +  13, this.y + 5, this.w, this.h - 15, 180, 360);
            break;
            case "water":
                fill(0, 94, 255);
                rect(this.x + 1, this.y, this.w, this.h);
                noFill();
            break;
            case "spike":
                fill(48, 48, 48);
                triangle(this.x, this.y + 25, this.x + 14, this.y, this.x + 25, this.y + 25);
                fill(130, 130, 130);
                triangle(this.x, this.y + 25, this.x + 12.5, this.y + 2, this.x + 23, this.y + 25);
            break;
            case "heal":
                fill(255, 255, 255);
                rect(this.x, this.y, this.w, this.h);
                fill(145, 0, 0);
                rect(this.x + 10, this.y + 5, this.w - 20, this.h - 10);
                rect(this.x + 5, this.y + 10, this.w - 10, this.h - 20);
                noFill();
                stroke(0, 0, 0);
                rect(this.x + 2, this.y + 3, this.w - 5, this.h - 6);
                noStroke();
            break;
            /**
            case "chest":
                image(getImage("cute/ChestClosed"), this.x, this.y, this.w, this.h);
            break;
            **/
            } 
};
var level_key_index = {
    'b': 'brick',
    'l': 'lava',
    'p': 'player',
    '@': 'portal',
    '_': 'trampoline',
    'w': 'water',
    'i': 'ice',
    't': 'trunk',
    's': 'sand',
    'o': 'dark leaves',
    'g': 'grass',
    '0': 'snow',
    'd': 'dirt',
    'f': 'light leaves',
    '^': 'spike',
    '+': 'heal',
    'c': "chest",
    
};
levels = [
    [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "       @",
    "dddddddddddddddddddddddddddddd",
    
        ],
        [
            "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "                           p",
    "",
    "                           d",
    "",
    "",
    "",
    "",
    "",
    "",
    "                          @",
    "dddddddddddddddddddddddddddddd",
            ],
    ];
var portal = {
    x: 0,
    y: 0,
    w: 15, 
    h: 15,
    display: function() {
        fill(255, 255, 255);
        rect(this.x, this.y, this.w, this.h);
        fill(0, 0, 0);
        rect(this.x, this.y, this.w/2, this.h/2);
        rect(this.x + this.w/2, this.y + this.h/2, this.w/2, this.h/2);
        if(collide(this, player)) {
            if(level < levels.length - 1) {
                level ++;
                update();
                player.health = 25;
            } 
        }
    },
};
update = function() {
    blocks = [];
    level_map = levels[level];
        for(var i = 0; i < level_map.length; ++ i) {
        for(var j = 0; j < level_map[i].length; ++ j) {
            switch(level_key_index[level_map[i][j]]) {
                case "player":
                    player.x = 15/2 + j * block_size;
                    player.y = 15/2 + i * block_size;
                break;
                case "portal":
                    portal.x = 15 / 2 + j * block_size;
                    portal.y = i* block_size;
                break;
                default:
                    if(level_map[i][j] !== " ") {
                        blocks.push(new Block(j * block_size, i * block_size, level_key_index[level_map[i][j]]));
                    }
            }
        }
        }
};
var scene1 = function() {
    sub = false;
    noStroke();
    currentScene = 2;
    background(130, 86, 35);
    fill(22, 64, 0);
    ellipse(300, 250, playButton + 30, playButton + 30);
    ellipse(450, 450, how + 30, how + 30); 
    ellipse(150, 450, credits + 30, credits + 30);
    textSize(127);
    fill(4, 54, 0);
    text("SNIPE", 102, 100);
    fill(7, 110, 0);
    text("SNIPE", 105, 103);
    fill(69, 37, 0);
    ellipse(300, 250, playButton, playButton);
    ellipse(450, 450, how, how);
    ellipse(150, 450, credits, credits);
    fill(4, 43, 0);
    textSize(70);
    text("Play", 227, 274);
    textSize(50);
    text("Credits", 66, 469);
    textSize(70);
    text("How", 378, 469);
    fill(9, 128, 0);
    text("Play", 231, 271);
    textSize(50);
    text("Credits", 70, 466);
    textSize(70);
    text("How", 380, 466);
        noStroke();
        beginShape();
        fill(255, 140, 0);
        stroke(255, 140, 0);
        curveVertex(29, 510);
        curveVertex(20, 579);
        curveVertex(20, 560);
        curveVertex(30, 570);
        curveVertex(35, 531);
        curveVertex(45, 568);
        curveVertex(53, 544);
        curveVertex(59, 580);
        curveVertex(45, 590);
        curveVertex(26, 583);
        curveVertex(18, 579);
        curveVertex(5, 595);
        endShape();
        noFill();
        strokeWeight(5);
        stroke(255, 119, 0);
        ellipse(subX, subY, 60, 60);
    if (dist(mouseX, mouseY, 300, 250) < playButton/2) {
        playButton = 200;
    }else{ 
        playButton = 175;
    }
    if (dist(mouseX, mouseY, subX, subY) < 30) {
        sub = 1;
    } else { 
        sub = 0;
    }
    
    noStroke();
    noFill();
    if (sub === 1) {
    fill(255, 255, 255);
    triangle(30, 533, 50, 533, 40, 548);
    rect(5, 513, 70, 20);
    fill(0);
    textSize(15);
    text("Subscribe", 6, 528);
    }
    
   
if (dist(mouseX, mouseY, 150, 450) < credits/2) {
        credits = 200;
    }else{ 
        credits = 175;
    }
if (dist(mouseX, mouseY, 450, 450) < how/2) {
        how = 200;
    }else{ 
        how = 175;
    }    
};
var scene2 = function() {
    currentScene = 3;
    background(130, 86, 35);
    fill(22, 64, 0);
    ellipse(300, 450, back + 30, back + 30);
    fill(69, 37, 0);
    ellipse(300, 450, back, back);
    textSize(40);
    fill(13, 255, 0);
    textSize(51);
    text("Back", 242, 464);
    textSize(25);
    noStroke();
    if (dist(mouseX, mouseY, 300, 450) < back/2) {
        back = 210;
    } else {
        back = 180;
    }
};
var scene3 = function() {
    currentScene = 4;
    background(130, 86, 35);
    fill(22, 64, 0);
    ellipse(300, 450, back + 30, back + 30);
    fill(69, 37, 0);
    ellipse(300, 450, back, back);
    textSize(58);
    fill(13, 255, 0);
    text("Back", 235, 468);
    textSize(20);
    text("text", 5, 77);
    if (dist(mouseX, mouseY, 300, 450) < back/2) {
        back = 210;
    } else {
        back = 180;
    }

};
var torch = function(tx, ty) {
    scale(1);
    fill(196, 167, 0);
    triangle(tx, ty, tx - 7, ty - 30, tx + 7, ty - 30);
    ellipse(tx, ty - 4, 7, 7);
    fill(255, 85, 0, 150);
    triangle(random(tx - 2, tx + 2), random(ty - 50, ty - 60), tx - 7, ty - 30, tx + 7, ty - 30);
    triangle(random(tx + 5, tx + 9), random(ty - 42, ty - 45), tx - 7, ty - 30, tx + 7, ty - 30);
    triangle(random(tx - 5, tx - 9), random(ty - 37, ty - 43), tx - 7, ty - 30, tx + 7, ty - 30);
    fill(168, 59, 0, random(0, 50));
    ellipse(tx, ty - 40, 30, 30);
    fill(168, 59, 0, random(0, 50));
    ellipse(tx, ty - 40, 50, 50);
    fill(168, 59, 0, random(0, 50));
    ellipse(tx, ty - 40, 70, 70);
    fill(168, 59, 0, random(0, 50));
    ellipse(tx, ty - 40, 90, 90);
    fill(168, 59, 0, random(0, 50));
    ellipse(tx, ty - 40, 110, 110);
};
var scene5 = function() {
    currentScene = 6;
    noStroke();
    background(0, 58, 125);
    pushMatrix();
    for(var i = 0; i < blocks.length; ++ i) {
        blocks[i].display();
    }
    player.display();
    player.update();
    portal.display();
    popMatrix();
    for(var i = 0; i < bullets.length; i++) {
        bullets[i].draw();
        if (bullets[i].x >= 700) {
            bullets.splice(i, 1);
        }
    }
    dlay ++;
    if (keys[32] && dlay >= 20) {
            bullets.push(new Bullet(player.x + 35, player.y + 7));
            dlay = -20;
    }
};
var logoScene = function() {
    currentScene = 5;
    background(0, 25, 87);
    logo();
    logoX += 3;
    presentsX += 5;
    if (logoX >= 700) {
        scene1();
    }
};

mousePressed = function() {
    if (currentScene === 2 && dist(mouseX, mouseY, 450, 450) < how/2) {
        scene2();
    }
    if (currentScene === 2 && dist(mouseX, mouseY, 150, 450) < credits/2) {
        scene3();
    }
    if (currentScene === 2 && dist(mouseX, mouseY, 300, 250) < playButton/2) {
        scene5();
    }
    if (currentScene === 3 && dist(mouseX, mouseY, 300, 450) < back/2) {
        scene1();
    }
    if (currentScene === 4 && dist(mouseX, mouseY, 300, 450) < back/2) {
        scene1();
    }
    if (currentScene === 2 && dist(mouseX, mouseY, subX, subY) < 30) {
        println("https://www.khanacademy.org/computer-programming/flash-fires-subpage/6188766210244608");
    }
};
update();
draw = function() {
    if (currentScene === 2) {
        scene1();
    }
    if (currentScene === 3) {
        scene2();
    }
    if (currentScene === 4) {
        scene3();
    }
    if (currentScene === 6) {
        scene5();
    }
    if (currentScene === 5) {
        logoScene();
    }
    if (currentScene === 6 && keys[82]){
        update();
    }
    if (logoX >= 700){
    fill(0, 25, 87, a);
   rect(-1, -1, width, height);
   a -= 2;
}
    if (currentScene >= 6) {
       fill(0, 51, 255);
    textSize(40);

    }
};
scene5();
