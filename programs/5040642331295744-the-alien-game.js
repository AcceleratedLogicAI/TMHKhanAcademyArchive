/*
The Alien, 
Vortex, 2022

--------------------------------------------------

@SUBSCRIBE:

Subscribe, or the aliens will invade earth next >:D

https://www.khanacademy.org/cs/i/6618845601546240

--------------------------------------------------

@INFO:

This program was made for Khantober 2022, week 1.

This game in my opinion, isn't my best game, and isn't that fun... But hopefully you guys enjoy it :)

@HOW {
Click the how button :P
}

*/

//Loops & Variables {
var keys = [];
var gt = [];
var bullet = [];
var bullets = [];
var stars = [];

var canMove = true;
var scene = "menu";
var click = false;
var rot = 0;
var level = 0;
var txt = "Kill all the enemies to activate the portal";
var fade = true;
var opacity = 240;

var player = {
x: 0,
y: 0,
clr: color(97, 214, 98),
reload: 20,
damage: 10,
enemies: 3,
health: 100,
h: 100,
lives: 1,
};
var cam = {
x: 0,
y: 0,
maxX: 500,
maxY: 500,
};
var trans = {
x1: -150,
x2: 750,
x3: -150,
x4: 750,

y1: -150,
y2: 750,
y3: 750,
y4: -150,

running: false,
timer: 0,
to: null,

};

randomSeed(6);

for (var i = 0; i < 70; i ++) {
    gt.push({
    
    x: random(-1300, 1300),
    y: random(-1300, 1300),
    r: random(50, 70),
    
    
    });
}
for (var i = 0; i < 150; i ++) {
    stars.push({
    
    x: random(0, 600),
    y: random(0, 600),
    r: random(2, 4),
    opacity: random(140, 200),
    
    
    });
    
}
//}

//Keys {
keyPressed = function() {
keys[keyCode] = true;
};
keyReleased = function() {
keys[keyCode] = false;
};
//}

//Function & Graphics {
var collide = function(x, y, w, h, name) {
    return(x + w / 2 > name.x - name.w / 2 && y + h / 2 > name.y - name.h / 2 && x - w / 2 < name.x + name.w / 2 &&  y - h / 2 < name.y + name.h / 2);
};
var collision = function(x, y, w, h, name) {

    if (collide(x, y - h / 2, w - 12, 4, name)) {
        name.y = y - h / 2 - name.h / 2;
        
        if (keys[DOWN] || keys[83]) {
        name.yv = 0;
        }
        
    }
    if (collide(x, y + h / 2 + 5, w - 12, 4, name)) {
        name.y = y + h / 2 + name.h / 2 + 5;
        
        if (keys[UP] || keys[87]) {
        name.yv = 0;
        }
        
    }
    if (collide(x - w / 2, y, 4, h - 6, name)) {
        name.x = x - w / 2 - name.w / 2;
    } 
    if (collide(x + w / 2, y, 4, h - 6, name)) {
        name.x = x + w / 2 + name.w / 2;
    }
 
};

var alien = function(x, y, r, rot, clr) {
pushMatrix();
translate(x, y);
scale(r / 50);
rotate(rot);

noStroke();
fill(clr);

ellipse(0, 6, 31, 42);
ellipse(0, -6, 50, 42);


fill(0);

pushMatrix();
translate(-10, -2);
rotate(40);

ellipse(0, 0, 14, 10);

popMatrix();

pushMatrix();
translate(10, -2);
rotate(-40);

ellipse(0, 0, 14, 10);

popMatrix();

pushMatrix();
translate(-8, -18);
rotate(-45);

fill(255, 60);
ellipse(0, 0, 12, 8);
ellipse(1, 8, 8, 5);

popMatrix();


strokeWeight(2);
stroke(0);
noFill();

arc(0, 14, 8, 4, -160, -20);

noStroke();


popMatrix();
};
var bg = function() {
background(4, 0, 74);

noStroke();

for (var i = 0; i < stars.length; i ++) {
    
    fill(255, stars[i].opacity);
    
    ellipse(stars[i].x, stars[i].y, stars[i].r, stars[i].r);
    
}


    for (var i = 0; i < 1200; i += 3) {
        
    }

    fill(207, 183, 135);
    ellipse(300, 529, 1000, 600);

    noStroke();
    strokeWeight(6);    
    
    stroke(122, 65, 12);
    noFill();
    
    ellipse(400, 400, 50, 50);
    ellipse(173, 516, 150, 150);
    
    ellipse(246, 311, 40, 40);
    ellipse(76, 340, 74, 74);
    ellipse(492, 586, 250, 250);
    ellipse(578, 340, 74, 74);

};
var coolText = function(txt, x, y, r, clr) {
    
    textAlign(CENTER, CENTER);
    textFont(createFont("Trebuchet ms Bold"), r);

    fill(0, 50);
    text(txt, x - r / 7, y + r / 7);

    
    for(var i = 0; i < 360; i+=20){
        fill(0);
        text(txt, x + sin(i) * r / 12, y + cos(i) * r / 12);
    }

    fill(clr);
    text(txt, x, y);
};
var transition = function() {
fill(0);
rectMode(CENTER);
noStroke();

rect(trans.x1, trans.y1, 300, 300);
rect(trans.x2, trans.y2, 300, 300);
rect(trans.x3, trans.y3, 300, 300);
rect(trans.x4, trans.y4, 300, 300);

if (trans.running) {
    
    trans.timer ++;

    
    trans.x1 = lerp(trans.x1, 150, 0.1);
    trans.y1 = lerp(trans.y1, 150, 0.1);    

    trans.x2 = lerp(trans.x2, 450, 0.1);
    trans.y2 = lerp(trans.y2, 450, 0.1);    

    trans.x3 = lerp(trans.x3, 150, 0.1);
    trans.y3 = lerp(trans.y3, 450, 0.1);    

    trans.x4 = lerp(trans.x4, 450, 0.1);
    trans.y4 = lerp(trans.y4, 150, 0.1);
    
    if (trans.timer > 100) {
        scene = trans.to;
        
        trans.running = false;
        
    }
    
}
else {

        trans.to = null;

    trans.x1 = lerp(trans.x1, -150, 0.1);
    trans.y1 = lerp(trans.y1, -150, 0.1);    

    trans.x2 = lerp(trans.x2, 750, 0.1);
    trans.y2 = lerp(trans.y2, 750, 0.1);    

    trans.x3 = lerp(trans.x3, -150, 0.1);
    trans.y3 = lerp(trans.y3, 750, 0.1);    

    trans.x4 = lerp(trans.x4, 750, 0.1);
    trans.y4 = lerp(trans.y4, -150, 0.1);    
    
}

};

var shot = function(x, y, r, rot, type) {
this.x = x;
this.y = y;
this.w = r;
this.h = r;
this.r = r;
this.rot = rot;
this.type = type;
this.speed = 10;
};
shot.prototype = {
run: function() {





pushMatrix();
translate(this.x, this.y);
scale(this.r / 16);
rotate(this.rot);



if (this.type === 1) {

fill(255, 20);

for (var i = 0; i < 20; i ++) {
    
    noStroke();
    ellipse(0, 0, i, i);
}

stroke(26, 255, 0);
strokeWeight(3);

line(random(-10, 10), random(-10, 10), random(-10, 10), random(-10, 10));
line(random(-10, 10), random(-10, 10), random(-10, 10), random(-10, 10));


}
if (this.type === 2) {

fill(255, 20);

for (var i = 0; i < 20; i ++) {
    
    noStroke();
    ellipse(0, 0, i, i);
}

stroke(255, 166, 0);
strokeWeight(3);

line(random(-10, 10), random(-10, 10), random(-10, 10), random(-10, 10));
line(random(-10, 10), random(-10, 10), random(-10, 10), random(-10, 10));


}

popMatrix();



this.x += cos(this.rot) * this.speed;
this.y += sin(this.rot) * this.speed;

},
};

var PLayer = function(x, y, clr) {
this.x = x;
this.y = y;
this.r = 60;
this.clr = clr;
this.rot = 0;
this.xv = 0;
this.yv = 0;
this.speed = 5;
this.w = 60;
this.h = 60;
this.damage = player.damage;
this.back = 10;
this.ammo = 0;
this.reload = player.reload;
};
PLayer.prototype = {
move: function() {
if (canMove) {

if (keys[LEFT] || keys[65]) {
    this.xv = lerp(this.xv, -this.speed, 0.2);
}
if (keys[RIGHT] || keys[68]) {
    this.xv = lerp(this.xv, this.speed, 0.2);
}
if (keys[UP] || keys[87]) {
    this.yv = lerp(this.yv, -this.speed, 0.2);
}
if (keys[DOWN] || keys[83]) {
    this.yv = lerp(this.yv, this.speed, 0.2);
}

this.x += this.xv;
this.y += this.yv;

if (!keys[LEFT] && !keys[RIGHT]) {
this.xv = lerp(this.xv, 0, 0.1);
}
if (!keys[UP] && !keys[DOWN]) {
this.yv = lerp(this.yv, 0, 0.1);
}

this.rot = atan2(mouseY - (this.y + cam.y), mouseX - (this.x + cam.x));

}

},
display: function() {
pushMatrix();
translate(this.x, this.y);

alien(0, 0, 50, this.rot - 90, this.clr);


popMatrix();
},
shoot: function() {
this.ammo ++;

if (mouseIsPressed && this.ammo > this.reload) {
    
    this.ammo = 0;
    
    var bulletX = cos(this.rot) * this.back;
    var bulletY = sin(this.rot) * this.back;

    bullet.push(new shot(this.x + bulletX, this.y + bulletY, 14, this.rot, 1));  
    

    
}


},

};
var Player = new PLayer(player.x, player.y, player.clr);

var enemy = function(x, y, speed, type) {
this.x = x;
this.y = y;
this.w = 60;
this.h = 60;
this.rot = 0;
this.speed = 3;
this.s = speed;
this.type = type;
this.health = 50;
this.ded = 0;
this.ammo = 0;
};
enemy.prototype = {
run: function() {
pushMatrix();
translate(this.x, this.y);
scale(this.w / 60, this.h / 60);
rotate(this.rot - 90);

if (this.type === 1) {

alien(0, 0, 50, 0, color(222, 100, 214));

}

if (this.type === 2) {

alien(0, 0, 50, 0, color(255, 174, 0));
    
}

if (this.type === 3) {

alien(0, 0, 50, 0, color(94, 247, 219, 180));
    
}

if (this.type === 2) {

fill(255, 0, 0);
rect(0, -40, 50, 6, 2);

fill(67, 237, 33);
rect(0, -40, this.health * 2.5, 6, 2); 
    
}
else {
fill(255, 0, 0);
rect(0, -40, 50, 6, 2);

fill(67, 237, 33);
rect(0, -40, this.health, 6, 2);
}

popMatrix();


this.rot = atan2((Player.y + cam.y) - (this.y + cam.y), (Player.x + cam.x) - (this.x + cam.x));


if (this.type === 2) {
    
    if (dist(this.x, this.y, Player.x, Player.y) < (60 + 200) / 2) {
        
        
    }
    else {
    
    
    this.x += cos(this.rot) * this.s;
    this.y += sin(this.rot) * this.s;
    
    }
    
    
}

else {

this.x += cos(this.rot) * this.s;
this.y += sin(this.rot) * this.s;

}

this.s = lerp(this.s, this.speed, 0.1);

if (this.type === 2) {
    
    
    if (this.health > 20) {
        this.health = 20;
    }
    
    this.ammo ++; 
 
 
    if (this.ammo > 30) {
    
    this.ammo = 0;    
    
    var bX = cos(this.rot) * 10;
    var bY = sin(this.rot) * 10;

    bullets.push(new shot(this.x + bX, this.y + bY, 14, this.rot, 2));



    } 
 
    for (var i = bullets.length - 1; i >= 0; -- i) {
    
        if (dist(bullets[i].x, bullets[i].y, Player.x, Player.y) < (20 + 60) / 2) {
            player.h -= 10;
            this.health += 5;
            
            bullets.splice(i, 1);
            
            continue;
            
        }
    
    }    
    
    
}

else {

if (dist(this.x, this.y, Player.x, Player.y) < (60 + 60) / 2) {
    
    player.h -= 20;
    this.s = -10;
    
}

}

for (var i = bullet.length - 1; i >= 0; -- i) {
    
    if (collide(this.x, this.y, this.w - 5, this.h - 5, bullet[i])) {
        
        this.health -= player.damage;
        
        bullet.splice(i, 1);
        continue;
        
    }
    
    
}

if (this.health <= 0) {
    this.x = -1200;
    this.ded ++;
    
    if (this.ded < 2) {
        
        player.enemies --;
        
    }
    
}




},
};
var enemy1 = new enemy(300, 700, 3, 1);
var enemy2 = new enemy(500, 700, 3, 1);
var enemy3 = new enemy(100, 700, 3, 1);
var enemy4 = new enemy(-600, -600, 4, 2);
var enemy5 = new enemy(600, 600, 4, 2);
var enemy6 = new enemy(-600, -600, 4, 3);
var enemy7 = new enemy(600, 500, 4, 3);
var enemy8 = new enemy(-600, 500, 4, 2);
var enemy9 = new enemy(600, 500, 4, 2);
var enemy10 = new enemy(-600, 500, 4, 2);
var enemy11 = new enemy(600, 500, 4, 2);
var enemy12 = new enemy(-600, 500, 4, 2);
var enemy13 = new enemy(600, 500, 4, 2);
var enemy14 = new enemy(-600, 500, 4, 2);
var enemy15 = new enemy(600, 500, 4, 2);

var normal1 = new enemy(-150, -300, 3, 1);
var normal2 = new enemy(150, -300, 3, 1);
var normal3 = new enemy(150, 300, 3, 1);
var normal4 = new enemy(-150, 300, 3, 1);
var normal5 = new enemy(100, 500, 3, 1);
var normal6 = new enemy(-100, 500, 3, 1);
var normal7 = new enemy(-100, -200, 3, 1);
var normal8 = new enemy(-100, 500, 3, 1);
var normal9 = new enemy(100, -200, 3, 1);
var normal10 = new enemy(-150, -500, 3, 1);
var normal11 = new enemy(150, -500, 3, 1);
var normal12 = new enemy(-150, 500, 3, 1);
var normal13 = new enemy(150, 500, 3, 1);


var invis1 = new enemy(0, -500, 4, 3);
var invis2 = new enemy(-500, 0, 4, 3);
var invis3 = new enemy(500, 0, 4, 3);
var invis4 = new enemy(0, 200, 4, 3);
var invis5 = new enemy(-350, 0, 4, 3);
var invis6 = new enemy(350, 0, 4, 3);

var shooter1 = new enemy(0, 500, 4, 2);
var shooter2 = new enemy(0, 500, 4, 2);
var shooter3 = new enemy(0, 500, 4, 2);
var shooter4 = new enemy(0, 500, 4, 2);
var shooter5 = new enemy(-150, 200, 4, 2);
var shooter6 = new enemy(150, 200, 4, 2);
var shooter7 = new enemy(150, 600, 4, 2);
var shooter8 = new enemy(150, -600, 4, 2);
var shooter9 = new enemy(500, -200, 4, 2);
var shooter10 = new enemy(500, 0, 4, 2);
var shooter11 = new enemy(500, 200, 4, 2);
var shooter12 = new enemy(-500, -200, 4, 2);
var shooter13 = new enemy(-500, 0, 4, 2);
var shooter14 = new enemy(-500, 200, 4, 2);



var gameRestart = function() {



cam.x = 0;
cam.y = 0;
player.x = 0;
player.y = 0;
player.clr = color(97, 214, 98);
player.reload = 20;
player.damage = 10;
player.enemies = 3;
player.health = 100;
player.h = 100;
bullets = [];
bullet = [];

rot = 0;
level = 0;
txt = "Kill all the enemies to activate the portal";
fade = true;
opacity = 240;


};

var button = function(x, y, txt, page, type) {
this.x = x;
this.y = y;
this.txt = txt;
this.page = page;
this.r = 70;
this.type = type;
};
button.prototype = {
run: function() {
pushMatrix();
translate(this.x, this.y);
scale(this.r / 50);

noStroke();
rectMode(CENTER);

if (this.type === 1) {
fill(0, 157, 255);
ellipse(0, 0, 80, 80);

fill(255, 30);
arc(0, 0, 80, 80, -90, 90);

fill(51, 134, 230);
rect(0, 0, 90, 13, 4);

}
if (this.type === 2) {
fill(196, 35, 245);
ellipse(0, 0, 80, 80);

fill(255, 30);
arc(0, 0, 80, 80, -90, 90);

fill(175, 55, 230);
rect(0, 0, 90, 13, 4);

}
if (this.type === 3) {
fill(53, 212, 125);
ellipse(0, 0, 80, 80);

fill(255, 30);
arc(0, 0, 80, 80, -90, 90);

fill(22, 179, 45);
rect(0, 0, 90, 13, 4);

}
if (this.type === 4) {
fill(230, 130, 37);
ellipse(0, 0, 80, 80);

fill(255, 30);
arc(0, 0, 80, 80, -90, 90);

fill(204, 111, 12);
rect(0, 0, 90, 13, 4);

}
if (this.type === 5) {
fill(230, 39, 39);
ellipse(0, 0, 80, 80);

fill(255, 30);
arc(0, 0, 80, 80, -90, 90);

fill(204, 12, 12);
rect(0, 0, 90, 13, 4);

}




fill(255);
textSize(this.r / 4);
text(this.txt, 0, 0);


popMatrix();

if (dist(this.x, this.y, mouseX, mouseY) <= this.r / 2 + 20) {
    
    cursor(HAND);
    
    this.r = lerp(this.r, 90, 0.1);
    
    
    if (click) {
    
    trans.timer = 0;
    trans.to = this.page;
    trans.running = true;
    
    if (this.txt === "Replay" || this.txt === "Menu") {
        
        gameRestart();
        
    }
    
        
    }
    
}
else {
    this.r = lerp(this.r, 70, 0.1);
}


}
};
var playBtn = new button(300, 430, "Play", 'play', 1);
var howBtn = new button(115, 430, "How", 'how', 2);
var winnersBtn = new button(485, 430, "Winners", 'winners', 3);
var backBtn = new button(80, 520, "Menu", 'menu', 4);
var replayBtn = new button(80, 520, "Replay", 'play', 5);
var menuBtn = new button(520, 520, "Menu", 'menu', 4);

var Block = function(x, y, r, name) {
rectMode(CENTER);
noStroke();

pushMatrix();
translate(x, y);
scale(r / 60);

fill(196, 140, 43);
rect(0, 0, 56, 56);

stroke(196, 140, 43);
strokeWeight(1);
strokeCap(SQUARE);

triangle(-28, 28, -4, 33, 0, 0);
triangle(28, 28, -4, 33, 0, 0);

triangle(-17, 0, -28, 28, -32, 0);
triangle(-17, 0, -28, -8, -32, 0);
triangle(-17, -25, -32, -28, -30, -5);

triangle(-32, -34, -32, -28, 10, -28);
triangle(28, -32, -6, -28, 28, -28);

triangle(17, 0, 28, 28, 32, 0);
triangle(17, 0, 28, -8, 32, 0);
triangle(17, -25, 31, -33, 30, -2);


noStroke();



popMatrix();

collision(x, y, r, r, name);
collision(x, y, r, r, enemy1);
collision(x, y, r, r, enemy2);
collision(x, y, r, r, enemy3);
collision(x, y, r, r, enemy4);
collision(x, y, r, r, enemy5);

collision(x, y, r, r, enemy8);
collision(x, y, r, r, enemy9);
collision(x, y, r, r, enemy10);
collision(x, y, r, r, enemy11);
collision(x, y, r, r, enemy12);
collision(x, y, r, r, enemy13);
collision(x, y, r, r, enemy14);

collision(x, y, r, r, normal1);
collision(x, y, r, r, normal2);
collision(x, y, r, r, normal3);
collision(x, y, r, r, normal4);
collision(x, y, r, r, normal5);
collision(x, y, r, r, normal6);
collision(x, y, r, r, normal7);
collision(x, y, r, r, normal8);
collision(x, y, r, r, normal9);
collision(x, y, r, r, normal10);
collision(x, y, r, r, normal11);
collision(x, y, r, r, normal12);
collision(x, y, r, r, normal13);

collision(x, y, r, r, shooter1);
collision(x, y, r, r, shooter2);
collision(x, y, r, r, shooter3);
collision(x, y, r, r, shooter4);
collision(x, y, r, r, shooter5);
collision(x, y, r, r, shooter6);
collision(x, y, r, r, shooter7);
collision(x, y, r, r, shooter8);
collision(x, y, r, r, shooter9);
collision(x, y, r, r, shooter10);
collision(x, y, r, r, shooter11);
collision(x, y, r, r, shooter12);
collision(x, y, r, r, shooter13);
collision(x, y, r, r, shooter14);

for (var i = bullet.length - 1; i >= 0; -- i) {
    
    if (collide(x, y, r, r, bullet[i])) {
        
        bullet.splice(i, 1);
        continue;
        
    }
    
    
}
for (var i = bullets.length - 1; i >= 0; -- i) {
    
    if (collide(x, y, r, r, bullets[i])) {
        
        bullets.splice(i, 1);
        continue;
        
    }
    
    
}


};
var portal = function(x, y, r, activated) {
pushMatrix();
translate(x, y);
scale(r / 60);
rotate(rot);

fill(255, 2);



for (var i = 10; i < 150; i ++) {
ellipse(0, 0, i, i);
} 

if (activated) {
    
    fill(208, 255, 207);
    ellipse(0, 0, 60, 60);
    rot += 4;
    
    if (dist(Player.x, Player.y, x, y) < (60 + 60) / 2) {

        activated = false;

        
        if (level < 9) {

        player.health = 100; 
        
        if (level === 1) {
        player.enemies = 2;
        Player.x = 0;
        Player.y = 0;
        txt = "Some enemies have guns";
        
        }

        if (level === 2) {
        player.enemies = 2;
        Player.x = 0;
        Player.y = 0;
        txt = "Some enemies can phase through\nblocks";
        
        }

        if (level === 3) {
        player.enemies = 4;
        Player.x = 0;
        Player.y = 0;
        txt = "Sometimes you have to find the portal";
        
        }

        if (level === 4) {
        player.enemies = 6;
        Player.x = 0;
        Player.y = 0;
        txt = "If you die you have to restart all over";
        
        }

        if (level === 5) {
        player.enemies = 6;
        Player.x = 0;
        Player.y = 0;
        txt = "Get ready for the jumpscare...";
        
        }
        
        if (level === 6) {
        player.enemies = 10;
        Player.x = 0;
        Player.y = 0;
        txt = "Run as fast as you can!!!";
        
        }

        if (level === 7) {
        trans.timer = 0;
        scene = "win";
        player.x = 0;
        player.y = 0;
        }
    
    
        opacity = 0;        
        fade = true;

        
    
        
        
        
        }
        
        else {
            
            //scene = 'win';
        }
        

        
    }
    
    
}

strokeWeight(4);
strokeCap(SQUARE);

if (activated) {
stroke(103, 207, 112);
}
else {
stroke(221, 232, 216);
rot = 0;
}

noFill();

arc(0, 0, 10, 10, -209, 0);
arc(0, 0, 20, 20, -403, -170);
arc(0, 0, 30, 30, -183, -67);
arc(0, 0, 40, 40, -48, 127);
arc(0, 0, 50, 50, 159, 284);
arc(0, 0, 60, 60, 260, 584);

noStroke();


strokeCap(ROUND);
noStroke();

popMatrix();
};
//}

//Scenes {
var menu = function() {
bg();

coolText("The Alien", 300, 123, 110, color(41, 153, 54));

playBtn.run();
howBtn.run();
winnersBtn.run();
};
var how = function() {
bg();

coolText("Instructions", 300, 123, 88, color(41, 153, 54));

fill(255);
textSize(20);
text("Use the arrow keys / WASD to move.\n\nHold or click to shoot.\n\nShoot the aliens before they kill you.\n\nEnter the portal when once you have killed\nall the aliens\n\nSubscribe to Vortex, and enjoy your day :)", 300, 335);

backBtn.run();
};
var winners = function() {
bg();

coolText("Winners", 300, 123, 88, color(41, 153, 54));

fill(255);
textSize(40);
text("Vortex\nDanny Hpy\n-Dipper98-\nCould be you", 300, 335);

backBtn.run();
};
var game = function() {
    background(245, 208, 115);
    
    pushMatrix();
    translate(cam.x, cam.y);
    
    for (var i = 0; i < gt.length; i ++) {
        noFill();
        stroke(212, 175, 89);
        
        strokeWeight(gt[i].r / 8);
        
        ellipse(gt[i].x, gt[i].y, gt[i].r, gt[i].r);
        
    }
    
    for(var i = bullet.length - 1; i >= 0; --i) {
    bullet[i].run();
    }
    for(var i = bullets.length - 1; i >= 0; --i) {
    bullets[i].run();
    }    

    
    for (var i = -cam.maxY - 225; i < cam.maxY * 2 + 225; i += 60) {
        
        Block(cam.maxX + 250, i, 60, Player);
        
    }
    
    for (var i = -cam.maxY - 225; i < cam.maxY * 2 + 225; i += 60) {
        
        Block(-cam.maxX - 250, i, 60, Player);
        
    }
    for (var i = -cam.maxX - 225; i < cam.maxX * 2 + 225; i += 60) {
        
        Block(i, cam.maxY + 250, 60, Player);
        
    }
    
    for (var i = -cam.maxX - 225; i < cam.maxX * 2 + 225; i += 58) {
        
        Block(i, -cam.maxY - 250, 60, Player);
        
    } 
    
    


    if (level === 1) {

    textAlign(CENTER, CENTER);
    textSize(20);
    textFont(createFont("Trebuchet Ms Bold"));
    fill(255);

    Block(0, 200, 60, Player);
    Block(-58, 200, 60, Player);
    Block(-116, 200, 60, Player);    
    Block(-174, 200, 60, Player);
    Block(58, 200, 60, Player);
    Block(116, 200, 60, Player);    
    Block(174, 200, 60, Player);


    fill(255);
    
     
    
    
    
    if (player.enemies <= 0) {
    
    portal(0, 100, 60, true, 0);
    
    }
    else {
    
    portal(0, 100, 60, false, 0);
        
    }    
    

    enemy1.run();
    enemy2.run();
    enemy3.run();
    



    }
    if (level === 2) {

    textAlign(CENTER, CENTER);
    textSize(20);
    textFont(createFont("Trebuchet Ms Bold"));
    fill(255);

    Block(0, 200, 60, Player);
    Block(56, 200, 60, Player);
    Block(112, 200, 60, Player);
    Block(164, 200, 60, Player);
    Block(217, 200, 60, Player);
    Block(270, 200, 60, Player);
    Block(270, -60, 60, Player);
    Block(270, 0, 60, Player);
    Block(270, 60, 60, Player);     
    Block(270, 120, 60, Player);
    Block(270, 180, 60, Player);

    Block(0, -200, 60, Player);
    Block(-56, -200, 60, Player);
    Block(-112, -200, 60, Player);
    Block(-164, -200, 60, Player);
    Block(-217, -200, 60, Player);
    Block(-270, -200, 60, Player);
    Block(-270, 60, 60, Player);
    Block(-270, 0, 60, Player);
    Block(-270, -60, 60, Player);     
    Block(-270, -120, 60, Player);
    Block(-270, -180, 60, Player);


    fill(255);
    
    enemy4.run();
    enemy5.run();
     
    
    
    
    if (player.enemies <= 0) {
    
    portal(0, 100, 60, true, 0);
    
    }
    else {
    
    portal(0, 100, 60, false, 0);
        
    }
    

    enemy1.run();
    enemy2.run();
    enemy3.run();
    

    }
    if (level === 3) {

    textAlign(CENTER, CENTER);
    textSize(20);
    textFont(createFont("Trebuchet Ms Bold"));
    fill(255);

    Block(0, 200, 60, Player);
    Block(56, 200, 60, Player);
    Block(112, 200, 60, Player);
    Block(164, 200, 60, Player);
    Block(217, 200, 60, Player);
    Block(270, 200, 60, Player);
    Block(270, -60, 60, Player);
    Block(270, 0, 60, Player);
    Block(270, 60, 60, Player);     
    Block(270, 120, 60, Player);
    Block(270, 180, 60, Player);

    Block(0, -200, 60, Player);
    Block(-56, -200, 60, Player);
    Block(-112, -200, 60, Player);
    Block(-164, -200, 60, Player);
    Block(-217, -200, 60, Player);
    Block(-270, -200, 60, Player);
    Block(-270, 60, 60, Player);
    Block(-270, 0, 60, Player);
    Block(-270, -60, 60, Player);     
    Block(-270, -120, 60, Player);
    Block(-270, -180, 60, Player);

    Block(0, 200, 60, Player);
    Block(-56, 200, 60, Player);
    Block(-112, 200, 60, Player);
    Block(-164, 200, 60, Player);
    Block(-217, 200, 60, Player);
    Block(-270, 200, 60, Player);
    Block(-270, -60, 60, Player);
    Block(-270, 0, 60, Player);
    Block(-270, 60, 60, Player);     
    Block(-270, 120, 60, Player);
    Block(-270, 180, 60, Player);

    Block(0, -200, 60, Player);
    Block(56, -200, 60, Player);
    Block(112, -200, 60, Player);
    Block(164, -200, 60, Player);
    Block(217, -200, 60, Player);
    Block(270, -200, 60, Player);
    Block(270, 60, 60, Player);
    Block(270, 0, 60, Player);
    Block(270, -60, 60, Player);     
    Block(270, -120, 60, Player);
    Block(270, -180, 60, Player);

    fill(255);
    
    enemy6.run();
    enemy7.run();
     
    
    
    
    if (player.enemies <= 0) {
    
    portal(0, 100, 60, true, 0);
    
    }
    else {
    
    portal(0, 100, 60, false, 0);
        
    }
    


    

    }
    if (level === 4) {

    textAlign(CENTER, CENTER);
    textSize(20);
    textFont(createFont("Trebuchet Ms Bold"));
    fill(255);

    Block(0, 200, 60, Player);
    Block(0, 260, 60, Player);
    Block(0, 320, 60, Player);    
    Block(0, 380, 60, Player);  

    Block(0, -200, 60, Player);
    Block(0, -260, 60, Player);
    Block(0, -320, 60, Player);    
    Block(0, -380, 60, Player);  
     
    Block(200, 200, 60, Player);
    Block(260, 260, 60, Player);
    Block(320, 320, 60, Player);    
    Block(380, 380, 60, Player);  

    Block(-200, -200, 60, Player);
    Block(-260, -260, 60, Player);
    Block(-320, -320, 60, Player);    
    Block(-380, -380, 60, Player);     

    Block(200, 0, 60, Player);
    Block(260, 0, 60, Player);
    Block(320, 0, 60, Player);    
    Block(280, 0, 60, Player);  

    Block(-200, 0, 60, Player);
    Block(-260, 0, 60, Player);
    Block(-320, 0, 60, Player);    
    Block(-380, 0, 60, Player);  
     
    Block(-200, 200, 60, Player);
    Block(-260, 260, 60, Player);
    Block(-320, 320, 60, Player);    
    Block(-380, 380, 60, Player);  

    Block(200, -200, 60, Player);
    Block(260, -260, 60, Player);
    Block(320, -320, 60, Player);    
    Block(380, -380, 60, Player);     
    
    
    normal1.run();
    normal2.run();
    normal3.run();
    normal4.run();    
    
    
    
    if (player.enemies <= 0) {
    
    portal(-500, -500, 60, true, 0);
    
    }
    else {
    
    portal(-650, -650, 60, false, 0);
        
    }
    


    

    }     
    if (level === 5) {

    textAlign(CENTER, CENTER);
    textSize(20);
    textFont(createFont("Trebuchet Ms Bold"));
    fill(255);

    Block(0, 200, 60, Player);
    Block(56, 200, 60, Player);
    Block(112, 200, 60, Player);
    Block(164, 200, 60, Player);
    Block(217, 200, 60, Player);
    Block(270, 200, 60, Player);
    Block(270, -60, 60, Player);
    Block(270, 0, 60, Player);
    Block(270, 60, 60, Player);     
    Block(270, 120, 60, Player);
    Block(270, 180, 60, Player);

    Block(0, -200, 60, Player);
    Block(-56, -200, 60, Player);
    Block(-112, -200, 60, Player);
    Block(-164, -200, 60, Player);
    Block(-217, -200, 60, Player);
    Block(-270, -200, 60, Player);
    Block(-270, 60, 60, Player);
    Block(-270, 0, 60, Player);
    Block(-270, -60, 60, Player);     
    Block(-270, -120, 60, Player);
    Block(-270, -180, 60, Player);

    Block(0, 200, 60, Player);
    Block(-56, 200, 60, Player);
    Block(-112, 200, 60, Player);
    Block(-164, 200, 60, Player);
    Block(-217, 200, 60, Player);
    Block(-270, 200, 60, Player);
    Block(-270, -60, 60, Player);
    Block(-270, 0, 60, Player);
    Block(-270, 60, 60, Player);     



    Block(0, -200, 60, Player);
    Block(56, -200, 60, Player);
    Block(112, -200, 60, Player);
    Block(164, -200, 60, Player);
    Block(217, -200, 60, Player);
    Block(270, -200, 60, Player);
    Block(270, 60, 60, Player);
    Block(270, 0, 60, Player);
    Block(270, -60, 60, Player);     
    Block(270, -120, 60, Player);
    Block(270, -180, 60, Player);

    fill(255);
    
    invis1.run();
    invis2.run();
    invis3.run();

    normal5.run();     
    normal6.run();      

    shooter1.run();
    
    
    if (player.enemies <= 0) {
    
    portal(0, 100, 60, true, 0);
    
    }
    else {
    
    portal(0, 100, 60, false, 0);
        
    }
    

    enemy1.run();
    enemy2.run();

    } 
    if (level === 6) {
    
    Block(0, 100, 60, Player);
    Block(60, 100, 60, Player);
    Block(-60, 100, 60, Player);    
    Block(-120, 100, 60, Player); 
    Block(120, 100, 60, Player); 
    
    Block(120, 40, 60, Player); 
    Block(120, -20, 60, Player); 
    Block(120, -80, 60, Player);
    Block(120, -140, 60, Player);

    Block(-120, 40, 60, Player); 
    Block(-120, -20, 60, Player); 
    Block(-120, -80, 60, Player);
    Block(-120, -140, 60, Player);

    Block(0, -320, 60, Player);
    Block(60, -320, 60, Player);
    Block(120, -320, 60, Player);
    Block(180, -320, 60, Player);
    Block(240, -320, 60, Player);
    Block(300, -320, 60, Player);

    Block(300, -260, 60, Player);
    Block(300, -200, 60, Player);
    Block(300, -140, 60, Player);
    Block(300, -80, 60, Player);
    Block(300, -20, 60, Player);
    Block(300, 40, 60, Player);
    Block(300, 100, 60, Player);

    Block(-300, -260, 60, Player);
    Block(-300, -200, 60, Player);
    Block(-300, -140, 60, Player);
    Block(-300, -80, 60, Player);
    Block(-300, -20, 60, Player);
    Block(-300, 40, 60, Player);
    Block(-300, 100, 60, Player);

    Block(-60, -320, 60, Player);
    Block(-120, -320, 60, Player);
    Block(-180, -320, 60, Player);
    Block(-240, -320, 60, Player);
    Block(-300, -320, 60, Player);
    Block(-360, 340, 60, Player);
    Block(-420, 340, 60, Player);
    Block(-480, 340, 60, Player);
    Block(-540, 340, 60, Player);

    Block(0, 160, 60, Player);
    Block(0, 220, 60, Player);
    Block(0, 280, 60, Player);
    Block(0, 340, 60, Player);


    Block(0, 340, 60, Player);
    Block(60, 340, 60, Player);
    Block(120, 340, 60, Player);
    Block(180, 340, 60, Player);
    Block(240, 340, 60, Player);
    Block(300, 340, 60, Player);
    Block(360, 340, 60, Player);
    Block(420, 340, 60, Player);
    Block(480, 340, 60, Player);
    Block(540, 340, 60, Player);
    
    
    
    
    Block(-60, 340, 60, Player);
    Block(-120, 340, 60, Player);
    Block(-180, 340, 60, Player);
    Block(-240, 340, 60, Player);
    Block(-300, 340, 60, Player);

    Block(0, 400, 60, Player);
    Block(0, 460, 60, Player);
    Block(0, 520, 60, Player);    
    Block(0, 580, 60, Player);    
    Block(0, 640, 60, Player);    
    Block(0, 700, 60, Player);    

    Block(0, -380, 60, Player);
    Block(0, -440, 60, Player);
    Block(0, -500, 60, Player);    
    Block(0, -560, 60, Player);    
    Block(0, -620, 60, Player);    
    Block(0, -680, 60, Player);
    Block(0, -740, 60, Player);


    shooter5.run();
    shooter6.run();
    shooter7.run();

    normal7.run();
    normal8.run();
    normal9.run();
    

    if (player.enemies <= 0) {
    
    portal(100, -650, 60, true, 0);
    
    }
    else {
    
    portal(100, -650, 60, false, 0);
        
    }
    
    }   
    if (level === 7) {
    
    Block(-60, 200, 60, Player);
    Block(-120, 200, 60, Player);
    Block(-180, 200, 60, Player);
    Block(-240, 200, 60, Player);
    Block(-300, 200, 60, Player);    
    Block(60, 200, 60, Player);
    Block(120, 200, 60, Player);
    Block(180, 200, 60, Player);
    Block(240, 200, 60, Player);
    Block(300, 200, 60, Player);


    Block(-60, -200, 60, Player);
    Block(-120, -200, 60, Player);
    Block(-180, -200, 60, Player);
    Block(-240, -200, 60, Player);
    Block(-300, -200, 60, Player);    
    Block(60, -200, 60, Player);
    Block(120, -200, 60, Player);
    Block(180, -200, 60, Player);
    Block(240, -200, 60, Player);
    Block(300, -200, 60, Player);    

    Block(300, 140, 60, Player);  
    Block(300, 80, 60, Player); 
    Block(300, 20, 60, Player);
    Block(300, -40, 60, Player);
    Block(300, -100, 60, Player);
    Block(300, -160, 60, Player);

    Block(-300, 140, 60, Player);  
    Block(-300, 80, 60, Player); 
    Block(-300, 20, 60, Player);
    Block(-300, -40, 60, Player);
    Block(-300, -100, 60, Player);
    Block(-300, -160, 60, Player);

    Block(0, 500, 60, Player);
    Block(60, 500, 60, Player);
    Block(120, 500, 60, Player);
    Block(180, 500, 60, Player);
    Block(240, 500, 60, Player);
    Block(300, 500, 60, Player);
    Block(360, 500, 60, Player);
    Block(420, 500, 60, Player);
    Block(480, 500, 60, Player);
    Block(-60, 500, 60, Player);
    Block(-120, 500, 60, Player);
    Block(-180, 500, 60, Player);
    Block(-240, 500, 60, Player);
    Block(-300, 500, 60, Player);
    Block(-360, 500, 60, Player);
    Block(-420, 500, 60, Player);
    Block(-480, 500, 60, Player);

    Block(0, -500, 60, Player);
    Block(60, -500, 60, Player);
    Block(120, -500, 60, Player);
    Block(180, -500, 60, Player);
    Block(240, -500, 60, Player);
    Block(300, -500, 60, Player);
    Block(360, -500, 60, Player);
    Block(420, -500, 60, Player);
    Block(480, -500, 60, Player);
    Block(-60, -500, 60, Player);
    Block(-120, -500, 60, Player);
    Block(-180, -500, 60, Player);
    Block(-240, -500, 60, Player);
    Block(-300, -500, 60, Player);
    Block(-360, -500, 60, Player);
    Block(-420, -500, 60, Player);
    Block(-480, -500, 60, Player);


    shooter9.run();
    shooter10.run();
    shooter11.run();
    shooter12.run();
    shooter13.run();
    shooter14.run();

    normal10.run();
    normal11.run();
    normal12.run();
    normal13.run();
    
    invis4.run();
    invis5.run();
    invis6.run();
    

    if (player.enemies <= 0) {
    
    portal(0, -635, 60, true, 0);
    
    }
    else {
    
    portal(0, -635, 60, false, 0);
        
    }
    
    }   
        
    
    
    if (level === 0) {
    background(245, 208, 115);    
    }
    if (level === 8) {
    
        scene = "win";
    }
    
    
    //{

    Player.move();
    Player.display();
    Player.shoot();

    

    
    
    popMatrix();
    
    textFont(createFont("Trebuchet Ms Bold"), 30);
    textAlign(CENTER, CENTER);
    
    fill(255);
    
    text("Enemies left: " + player.enemies, 125, 22);
    text("Level: " + level + "/7 |", 113, 52);
    
    textSize(20);
    
    text("Lives left: " + player.lives, 442, 40);
    

    if (player.health <= 0) {
        player.lives --;
        player.health = 100;
        player.h = 100;
    }
    
    if (player.lives < 1) {
        trans.to = 'lose';
        trans.running = true;
        trans.timer = 0;
        player.lives = 3;
        
    }
    
    
    textSize(12);    
    text("fps:\n" + floor(this.__frameRate), 223, 53);
    
        fill(109, 237, 115, 100);
    rect(442, 40, 250, 50, 2);
    
    
    fill(21, 171, 13, 170);
    rect(442, 40, player.health * 2.5, 50, 2);
    
    fill(255);
    textSize(20);
    
    text("Lives left: " + player.lives, 442, 40);

    player.health = lerp(player.health, player.h, 0.1);
    
    
    if (Player.x < cam.maxX && Player.x > -cam.maxX) {
    
    cam.x = lerp(cam.x, 325 - Player.x - 50 / 2, 0.1) | 0;
    
    }
    
    if (Player.y < cam.maxY && Player.y > -cam.maxY) {
    
    cam.y = lerp(cam.y, 325 - Player.y - 50 / 2, 0.1) | 0;
    
    }
    
    if (Player.x > cam.maxX + 250) {
        Player.x = cam.maxX + 250;
    }
    if (Player.y > cam.maxY + 250) {
        Player.y = cam.maxY + 250;
    }    
    if (Player.x < -cam.maxX - 250) {
        Player.x = -cam.maxX - 250;
    }
    if (Player.y < -cam.maxY - 250) {
        Player.y = -cam.maxY - 250;
    }
    
    if (fade) {
        
        opacity += 3;
        
        canMove = false;
        
        if (opacity > 280) {
            fade = false;
        }
        
    }
    else {
        opacity -= 3;
        canMove = true;
    }
    
        
        fill(0, 0, 0, opacity);
        
        
        
        rect(300, 300, 600, 600);
        
        textSize(18);
        fill(255, opacity);
        text(txt, 300, 300);   
    
    //}
    
            if (opacity > 280) {
        
        player.h = 100;
        level ++;
        
        }
    
        if (level > 11) {
            scene = "win";
        }
    
};
var lose = function() {
bg();

coolText("Game Over!", 300, 123, 88, color(41, 153, 54));

fill(255);
textSize(23);

text("Well it looks like you died...\n\nRestart to play again", 300, 350);

};
var win = function() {
bg();
coolText("You Win!", 300, 123, 88, color(41, 153, 54));

fill(255);
textSize(23);
text("Congratulations defending your moon!\nTell me in the tips & thanks so I can add\nyou to the winners page :)\n\nRestart to play again", 300, 350);

};
//}

//Draw program { 
draw = function() {
cursor(ARROW);    
    
    switch(scene) {
        
        case 'menu':
            menu();
        break;    
        
        case 'how':
            how();
        break;
        
        case 'winners':
            winners();
        break;
        
        case 'play':
            game();
        break;    
        
        case 'lose':
            lose();
        break;    
        
        case 'win':
            win();
        break;    
        
    }
    
    transition();
    
click = false;    
};
mouseClicked = function() {
click = true;
};
//}


//1900 lines of code >:)