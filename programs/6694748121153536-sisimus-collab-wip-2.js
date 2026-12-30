
/**

@Collab_Members:
 1. Red Arrow
 2. Magma 
 3. Deeeep.io
 4. Kai. H
 5. Mila Sulthana
 
@Goal:
A runner game that goes through different areas (like desert, jungle, arctic, etc.) with different obstacles in each area.

@Done:
 1. Desert background (Red Arrow)
 2. Basic game mechanics (Red Arrow)

@To_Do:
 1. Backgrounds:
    a. jungle (Deeeep.io)
    b. arctic
    c. ocean
    d. city
 2. Obstacles
 3. Improved character graphics
 4. Title scene
 5. how / credits scenes
 6. death / restart scene



*/

//settings
rectMode(CORNER);
textAlign(CENTER, CENTER);
smooth();

//variables
var scene = "play";
var f = createFont("Arial black");
var f2 = createFont("Verdana Italic");
var clicked = false;
var keys = [];
var typed = [];
var vertices = [];
var obstacles = [];
var platform = 525;
var speed = 1;
var lines = [];
var bgX = 0;
var bgNum = 0;
var stX = 0;


//page transitions
var trans = function(){
    this.size = 600;
    this.speed = -7;   
    this.run = false;
    this.goto = undefined;
    
    this.op = 0;
    this.opSpeed = 10;
};
trans.prototype.play = function(to){
    this.run = true;
    this.goto = to;
};
trans.prototype.draw = function(){
    
	noStroke();
	rectMode(CENTER);
    if(this.run){
        
        //display
        rectMode(CORNER);
        noStroke();
        fill(255, this.op);
        rect(0, 0, 600, 600);
		
		
		//changes scene
        if(this.op >= 255){
            scene = this.goto;
            this.opSpeed = -10;
        }    
        
        this.op += this.opSpeed;
        
        //resets
        if(this.op < 0){
			this.run = false;
			this.op = 0;
			this.opSpeed = 10;
        }
    }  
    rectMode(CORNER);
}; 
var transition = new trans();

//random functions
function gradient(col1, col2, y, h){
    for(var i = 0; i < h; i++){
        strokeWeight(2);
        stroke(lerpColor(col1, col2, i/h));
        line(0, i+y, width, i+y);
    }
}
function sceneTrans(x){
    pushMatrix();
        translate(x, 0);
        
        for(var i = 0; i < 5; i++){
            noStroke();
            
            fill(0, 150-(i*20));
            rect(i*5-7, 0, 10, 600);
            
            fill(0, 150-(i*20));
            rect(i*-5-7, 0, 10, 600);
        }
        
        
    popMatrix();  
}

//backgrounds
function desertBG(x){
    
    pushMatrix();
        translate(x, 0);
        //sky
        gradient(color(255, 255, 255), color(255, 238, 212), 0, 315);
        
        //layer 1 (from top)
        noStroke();
        fill(245, 214, 174);
        beginShape();
            vertex(215, 270);
            vertex(258, 266);
            vertex(262, 261);
            vertex(265, 245);
            vertex(265, 233);
            vertex(269, 235);
            vertex(272, 242);
            vertex(273, 251);
            vertex(274, 260);
            vertex(278, 260);
            vertex(281, 252);
            vertex(284, 246);
            vertex(291, 248);
            vertex(292, 256);
            vertex(299, 263);
            vertex(314, 271);
            vertex(323, 265);
            vertex(326, 236);
            vertex(328, 226);
            vertex(338, 226);
            vertex(341, 236);
            vertex(342, 248);
            vertex(339, 252);
            vertex(343, 254);
            vertex(344, 259);
            vertex(349, 272);
            vertex(347, 278);
            vertex(365, 288);
            vertex(365, 310);
            vertex(215, 310);
            vertex(215, 270);
        endShape();
        
        //layer 2
        fill(201, 132, 62);
        beginShape();
            vertex(0, 300);
            vertex(25, 299);
            vertex(54, 288);
            vertex(68, 269);
            vertex(70, 222);
            vertex(71, 205);
            vertex(82, 203);
            vertex(88, 214);
            vertex(96, 215);
            vertex(99, 185);
            vertex(102, 147);
            vertex(108, 149);
            vertex(109, 164);
            vertex(117, 166);
            vertex(119, 117);
            vertex(127, 108);
            vertex(154, 112);
            vertex(153, 108);
            vertex(176, 109);
            vertex(188, 123);
            vertex(189, 185);
            vertex(196, 191);
            vertex(197, 168);
            vertex(201, 172);
            vertex(202, 210);
            vertex(212, 218);
            vertex(213, 242);
            vertex(224, 275);
            vertex(249, 281);
            vertex(320, 302);
            vertex(348, 295);
            vertex(374, 277);
            vertex(417, 254);
            vertex(418, 210);
            vertex(420, 204);
            vertex(426, 205);
            vertex(427, 232);
            vertex(432, 232);
            vertex(440, 223);
            vertex(440, 183);
            vertex(448, 168);
            vertex(447, 127);
            vertex(447, 103);
            vertex(455, 95);
            vertex(457, 76);
            vertex(464, 71);
            vertex(493, 71);
            vertex(494, 66);
            vertex(524, 70);
            vertex(527, 79);
            vertex(531, 155);
            vertex(527, 185);
            vertex(535, 214);
            vertex(538, 207);
            vertex(540, 191);
            vertex(544, 193);
            vertex(549, 206);
            vertex(551, 225);
            vertex(557, 244);
            vertex(560, 231);
            vertex(565, 217);
            vertex(573, 220);
            vertex(574, 236);
            vertex(577, 255);
            vertex(585, 281);
            vertex(600, 300);
            vertex(600, 450);
            vertex(0, 450);
            vertex(0, 300);
        endShape();
        
        //layer 3
        noStroke();
        fill(199, 100, 0);
        beginShape();
            vertex(0, 350);
            vertex(57, 350);
            vertex(78, 355);
            vertex(120, 342);
            vertex(125, 333);
            vertex(146, 325);
            vertex(169, 323);
            vertex(175, 317);
            vertex(180, 318);
            vertex(185, 326);
            vertex(198, 331);
            vertex(225, 342);
            vertex(296, 353);
            vertex(312, 355);
            vertex(307, 350);
            vertex(313, 352);
            vertex(311, 348);
            vertex(316, 351);
            vertex(320, 348);
            vertex(320, 352);
            vertex(326, 351);
            vertex(323, 357);
            vertex(341, 354);
            vertex(347, 348);
            vertex(358, 345);
            vertex(373, 348);
            vertex(396, 343);
            vertex(403, 334);
            vertex(426, 338);
            vertex(440, 343);
            vertex(451, 341);
            vertex(467, 348);
            vertex(502, 358);
            vertex(517, 342);
            vertex(526, 337);
            vertex(536, 335);
            vertex(533, 329);
            vertex(538, 330);
            vertex(538, 326);
            vertex(542, 328);
            vertex(547, 326);
            vertex(547, 331);
            vertex(552, 331);
            vertex(543, 334);
            vertex(552, 335);
            vertex(562, 333);
            vertex(566, 329);
            vertex(572, 329);
            vertex(575, 333);
            vertex(586, 348);
            vertex(600, 350);
            vertex(600, 600);
            vertex(0, 600);
        endShape();
        
        //layer 4
        fill(176, 74, 26);
        beginShape();
            vertex(0, 400);
            vertex(34, 412);
            vertex(63, 415);
            vertex(76, 409);
            vertex(78, 390);
            vertex(72, 389);
            vertex(74, 378);
            vertex(79, 378);
            vertex(81, 383);
            vertex(85, 380);
            vertex(85, 371);
            vertex(91, 370);
            vertex(90, 391);
            vertex(86, 394);
            vertex(86, 400);
            vertex(87, 407);
            vertex(101, 409);
            vertex(135, 410);
            vertex(143, 404);
            vertex(157, 401);
            vertex(171, 402);
            vertex(175, 394);
            vertex(191, 397);
            vertex(226, 407);
            vertex(228, 399);
            vertex(244, 393);
            vertex(259, 389);
            vertex(260, 376);
            vertex(255, 373);
            vertex(255, 362);
            vertex(258, 361);
            vertex(261, 368);
            vertex(264, 369);
            vertex(265, 355);
            vertex(269, 355);
            vertex(268, 372);
            vertex(272, 369);
            vertex(271, 373);
            vertex(267, 377);
            vertex(266, 388);
            vertex(279, 388);
            vertex(294, 392);
            vertex(340, 400);
            vertex(374, 394);
            vertex(410, 393);
            vertex(412, 405);
            vertex(425, 401);
            vertex(462, 390);
            vertex(490, 390);
            vertex(499, 407);
            vertex(529, 409);
            vertex(554, 422);
            vertex(549, 415);
            vertex(557, 418);
            vertex(558, 410);
            vertex(561, 418);
            vertex(570, 415);
            vertex(563, 424);
            vertex(571, 424);
            vertex(600, 400);
            vertex(600, 600);
            vertex(0, 600);
        endShape();
    popMatrix();
}
function jungleBG(x){
    
    pushMatrix();
        translate(x, 0);
        
        gradient(color(39, 184, 51), color(3, 92, 40), 0, 600);
        fill(255, 100);
        textFont(f, 40);
        text("Jungle background\nhere", 300, 300);
         
    popMatrix();
}
function arcticBG(x){
    
    pushMatrix();
        translate(x, 0);
        
        gradient(color(255, 255, 255), color(204, 247, 255), 0, 600);
        fill(0, 100);
        textFont(f, 40);
        text("Arctic background\nhere", 300, 300);
         
    popMatrix();
}
function oceanBG(x){
    
    pushMatrix();
        translate(x, 0);
        
        gradient(color(141, 163, 230), color(5, 0, 69), 0, 600);
        fill(255, 100);
        textFont(f, 40);
        text("ocean background\nhere", 300, 300);
         
    popMatrix();
}
function cityBG(x){
    
    pushMatrix();
        translate(x, 0);
        
        gradient(color(255, 255, 255), color(0, 0, 0), 0, 600);
        fill(255, 100);
        textFont(f, 40);
        text("city background\nhere", 300, 300);
         
    popMatrix();
}
var backgrounds = [
    desertBG,
    desertBG,
    jungleBG,
    jungleBG,
    arcticBG,
    arcticBG,
    oceanBG,
    oceanBG,
    cityBG,
    cityBG,
    desertBG
];

//vertex functions
var Vertex = function(x, y){
    this.x = x;
    this.y = y;
};
Vertex.prototype.display = function(){
    vertex(this.x, this.y);
};

//player functions
var Player = function(x, y, width, height){
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    
    this.grav = 0.23;
    this.jumpHeight = 5;
    this.jumping = false;
    this.direction = "right";
    
    this.xVelocity = 0;
    
}; 
Player.prototype.moveX = function() {
	if (keys[RIGHT]) {
		this.xVelocity = 3.5;
		this.direction = "right";
	}
    else if (keys[LEFT]){
        this.xVelocity = -3.5;
        this.direction = "left";
    }
    else {
        this.xVelocity = 0;
    }
    
    this.x += this.xVelocity;
};
Player.prototype.moveY = function() {
	if (keys[UP] && !this.jumping) {
		this.jumping = this.jumpHeight;
	}
    if (this.jumping) {
        this.jumping -= this.grav;
        this.y -= this.jumping;
        if (this.y > platform) {
            this.jumping = false;
            this.y = platform;
        }
    }
};
Player.prototype.display = function() {
    
    this.x = constrain(this.x, 0, width-this.width);
    
    fill(92, 12, 12);
    noStroke();
    rect(this.x, this.y, this.width, this.height, 5);
    stroke(0);            
    if(this.direction === "right"){
        stroke(255, 255, 255);
        strokeWeight(6);
        point(this.x+this.width-7, this.y+12);
        stroke(0, 0, 0);
        strokeWeight(4);
        point(this.x+this.width-6, this.y+12);
        
        stroke(255, 255, 255);
        strokeWeight(2);
        line(this.x+this.width-8, this.y+22, this.x+this.width-2, this.y+22);
    }
    else if(this.direction === "left"){
        stroke(255, 255, 255);
        strokeWeight(6);
        point(this.x+7, this.y+12);
        stroke(0, 0, 0);
        strokeWeight(4);
        point(this.x+6, this.y+12);
        
        stroke(255, 255, 255);
        strokeWeight(2);
        line(this.x+8, this.y+22, this.x+1, this.y+22);
    }	
};
var player  = new Player(100, platform, 35, 35);

//obstacle functions
var Obstacle = function(x, y, width, height){
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height; 
};
Obstacle.prototype.display = function(){
    noStroke();
    fill(217, 217, 217);
    rect(this.x, this.y, this.width, this.height);
};
Obstacle.prototype.update = function(player, jmp){
    this.x -= 3;
    if(this.x <= -50){
        this.x = random(650, 1050);
    }
};
Obstacle.prototype.collide = function(object){
    // if (rectCollision(object, this)){
    //     transition.play("death");   
    //     deathMessNum = 1;
    // }
};
for(var i = 0; i < 3; i++){
    obstacles.push(new Obstacle(random(650, 800), 500, 35, 60));
}

var Line = function(x, y, x2, y2){
    this.x = x;
    this.y = y;
    this.x2 = x2;
    this.y2 = y2;
};
Line.prototype.display = function(){
    strokeWeight(2);
    stroke(64, 64, 64);
    line(this.x, this.y, this.x2, this.y2);
};
Line.prototype.update = function(){
    this.x -= speed/5;
    this.x2 -= speed/5;
    
    if(this.x <= -5){
        this.x = 620-1; // 1 correction for speed
    }
    if(this.x2 <= -25){
        this.x2 = 600-1;
    }
};
for(var i = 0; i < 125; i++){
    lines.push(new Line(i*5-5, 563, i*5-25, 600));
}

//scenes
function playScene(){
    
    // translate(100, 100);
    // scale(0.6);
    
    background(255);  
    backgrounds[bgNum](bgX);
    backgrounds[bgNum+1](bgX+width);
    
    if(bgX <= -600){
        bgNum += 1;
        bgX = 0;
    }
    if(bgNum === backgrounds.length-1){
        bgNum = 0;
    }
    
    player.display();
    player.moveY();
    player.moveX();
    
    for(var i = 0; i < obstacles.length; i++){
        obstacles[i].display();
        obstacles[i].update();
    }
    
    noStroke();
    fill(50);
    rect(0, platform+35, 600, 50);
    
    for(var i = 0; i < lines.length; i++){
        lines[i].display();
        lines[i].update();
    }

    sceneTrans(stX);
    if(stX < -50){
        stX = (width*2)-50;
    }
    
    
    bgX -= speed;
    stX -= speed;
    
    // textFont(f, 30);
    // fill(255, 0, 0);
    // text(bgX, 200, 200);
    // text(bgNum + " / " + backgrounds.length, 200, 243);
    
}


//draw function
draw = function(){
    
    cursor(ARROW);
    
    switch(scene){
        case "play":
            playScene();
        break;
        
    }   
    
    typed[keyCode] = false;
    clicked = false;
    textFont(f2, 10);
    textAlign(CENTER, CENTER);
    fill(255, 100);
    text(this.__frameRate, 575, 590);
    transition.draw();
};


//mouse / key functions
function mouseClicked(){
    clicked = true;
}
function keyPressed(){
    keys[keyCode] = true;
}
function keyReleased(){
    keys[keyCode] = false;
    typed[keyCode] = true;
}











