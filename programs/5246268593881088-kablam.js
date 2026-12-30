// store stuff in images{
//main background
{
noStroke();
background(0, 0, 0);
fill(87, 83, 79);
rect(0, 500, width, 100);

//stick player
strokeWeight(10);
//player 1
stroke(0, 255, 0);
//legs
line(50, 500, 75, 400);
line(100, 500, 75, 400);
//body
line(75, 400, 75, 300);
//head
fill(0, 255, 0);
ellipse(75, 300, 40, 40);
//arms
noFill();
arc(105, 324, 59, 82, 390, 535);
arc(121, 322, 86, 131, 428, 567);

//player 2
stroke(0, 0, 255);
//legs
line(550, 500, 525, 400);
line(500, 500, 525, 400);
//body
line(525, 400, 525, 300);
//head
fill(0, 0, 255);
ellipse(525, 300, 40, 40);
//arms
noFill();
arc(496, 324, 59, 82, 370, 521);
arc(482, 322, 86, 131, 366, 485);
    
strokeWeight(1);
stroke(0, 0, 0);
var mainBck = get();
}
//story
{
//creats background
background(0, 0, 0);
noStroke();
textSize(20);

//divides frames
stroke(255, 255, 255);
strokeWeight(1);
line(300, 0, 300, 600);
line(0, 300, 600, 300);

//frame 1 {
fill(0, 255, 0);
//head
stroke(0, 255, 0);
ellipse(150, 150, 100, 100);

//mouth
fill(255, 0, 0);
ellipse(166, 175, 36, 24);

//body
fill(0, 255, 0);
rect(138.25, 190, 20.5, 110);

//arms
stroke(0, 255, 0);
strokeWeight(15);
line(138.25, 200, 92, 290);
line(158.75, 200, 268, 210);

//text
noFill();
strokeWeight(1);
stroke(255, 255, 255);
ellipse(100, 50, 165, 90);
textAlign(CENTER, CENTER);
fill(255, 255, 255);
text("Did you eat my\npizza?", 100, 50);
//}
    
//frame 2 {
//head
fill(0, 0, 255);
stroke(0, 0, 255);
ellipse(450, 150, 100, 100);

//face
fill(255, 0, 0);
ellipse(440, 175, 36, 24);

//body
fill(0, 0, 255);
rect(438.25, 190, 20.5, 110);

//arms
strokeWeight(15);
stroke(0, 0, 255);
line(438.25, 200, 404, 287);
line(460.5, 200, 500, 285);

//text
stroke(255, 255, 255);
strokeWeight(1);
noFill();
ellipse(495, 45, 165, 77);
fill(255, 255, 255);
text("No, I ate my pizza,", 495, 45);
//}

//frame 3 {
 //head
fill(0, 0, 255);
stroke(0, 0, 255);
ellipse(150, 450, 100, 100);

//face
fill(255, 0, 0);
ellipse(160, 475, 36, 24);

//body
fill(0, 0, 255);
rect(138.25, 490, 20.5, 110);

//arms
strokeWeight(15);
stroke(0, 0, 255);
line(138.25, 500, 100, 591);
line(160.5, 500, 200, 591);

//text
stroke(255, 255, 255);
strokeWeight(1);
noFill();
ellipse(100, 354, 195, 95);
fill(255, 255, 255);
text("which I found\nin your kitchen.\nFinders keepers.", 100, 350);
//}

//frame 4{

//head
fill(0, 255, 0);
stroke(0, 255, 0);
ellipse(450, 450, 100, 100);

//face
fill(255, 0, 0);
ellipse(440, 475, 36, 24);

//body
fill(0, 255, 0);
rect(438.25, 491, 20.5, 110);

//arms
stroke(0, 255, 0);
strokeWeight(15);
line(438.25, 500, 337, 511);
line(460.5, 500, 500, 587);

//text
noFill();
strokeWeight(1);
stroke(255, 255, 255);
ellipse(497, 350, 180, 77);
fill(255, 255, 255);
text("Alright! Put 'em up!", 497, 350);
noStroke();
//}

var stry = get();
}
//}

// controls logic{
var k = [keyCode];
var keyPressed = function() {
    k[keyCode] = true;
};
var keyReleased = function() {
    k[keyCode] = false;
};
//}

// variables
var scene = 1;
var hovering = false;
var start = false;
var gameTimer = 200;
var gameTimerTimer = 0;
var winner;
var col = color(255, 255, 255);

// set overall font
textFont(createFont('fantasy'), 20);

//btn stuff{
var Btn = function(x, y, s, label, drawingScene, variable, type) {
    this.x = x;
    this.y = y; 
    this.s = s;
    this.l = label;
    this.d_s = drawingScene;
    this.v = variable;
    this.tp = type;
    
    // original color
    this.fill = color(255, 255, 255);
    
    // draw button
    this.draw = function() {
        
        // ensure only drawn on correct scene
        if(scene === this.d_s) {
            
            // main rectangle of button
            noFill();
            stroke(this.fill);
            rectMode(CENTER);
            rect(this.x, this.y, 200 * this.s, 40 * this.s);
            
            // button label
            textSize(25 * this.s);
            fill(this.fill);
            textAlign(CENTER, CENTER);
            text(this.l, this.x, this.y);
        }
    };
    
    // detect mouse over button
    this.mouseOver = function(x, y) {
        return  x > this.x - (200/2 * this.s) && 
                x < this.x + (200/2 * this.s) && 
                y > this.y - (40/2 * this.s) && 
                y < this.y + (40/2 * this.s);
    };
    
    // change button color based on mouse over
    this.hover = function() {
        if(this.mouseOver(mouseX, mouseY) && 
           this.d_s === scene) {
               
            // if hover
            this.fill = color(255, 0, 0);
            hovering = true;
        }else{
            
            // if not hover
            this.fill = color(255, 255, 255);
        }
    };
    
    // call button clicks
    this.clicked = function() {
        if(this.mouseOver(mouseX, mouseY) && 
           this.d_s === scene) {
               
            // different outputs based on type of buttons   
            switch(this.tp) {
                
                // scene change buttons
                case 1:
                    scene = this.v;
                break;
                
                // println buttons
                case 2:
                    println("Sub to Stephen: \n\nhttps://www.khanacademy.org/computer-programming/my-sub-page/4594638639546368\n\nSub to Andrew: \n\nhttps://www.khanacademy.org/computer-programming/andrews-subpage/4869646762065920");
                break;
            }
        }
    };
};

// holds buttons
var btns = [];
//menu buttons
{
    btns.push(new Btn(300, 250, 1, "Play", 1, 3, 1));
    btns.push(new Btn(300, 300, 1, "How", 1, 2, 1));
    btns.push(new Btn(300, 350, 1, "Credits", 1, 5, 1));
    btns.push(new Btn(300, 400, 1, "Subscribe", 1, 1, 2));
}
// back buttons for credits and how scenes
{
btns.push(new Btn(300, 450, 1, "Back", 2, 1, 1));
btns.push(new Btn(300, 450, 1, "Back", 5, 1, 1));
}

// buttons on story scene
{
    btns.push(new Btn(550, 550, 0.5, "Continue", 3, 4, 1));
    btns.push(new Btn(50, 550, 0.5, "Back", 3, 1, 1));
}

// end scene buttons
{
btns.push(new Btn(131, 542, 0.55, 'Home', 6, 1, 1));
btns.push(new Btn(469, 542, 0.55, 'Again', 6, 4, 1));
btns.push(new Btn(300, 542, 1, 'Subscribe', 6, 1, 2));
}
//}

// platform functions
var Platform = function(x, y, length) {
    this.x = x;
    this.y = y;
    this.length = length;
    this.g_onPlatform = false;
    
    // draw platform
    this.draw = function() {
        
        // drawing presets
        noFill();
        rectMode(LEFT);
        stroke(255, 255, 255);
        strokeWeight(1);
        
        // actual platform
        rect(this.x, this.y, this.length, 15);
        
        // lights on platforms
        for(var i = this.x; i < this.x + this.length; i += 25) {
            fill(0, 200, 255);
            noStroke();
            ellipse(10 + i, this.y + 9, 10, 10);
        }
    };
    
    // prepares to support player on platform
    this.setUpSupport = function(player, attack) {
        if(!attack) {
            player.y = this.y -70;
            player.a1Y = this.y - 30;
            player.a2Y = this.y - 30;
            player.l1Y = this.y;
            player.l2Y = this.y;
        }
    };
    
    // hold players
    this.supportPlayers = function(g, b) {
        // work with green player
        if(g.l1Y >= this.y && 
           g.l1Y <= this.y + 10 || 
           g.l2Y >= this.y && 
           g.l2Y <= this.y + 10) {
            if(g.x > this.x && 
               g.x < this.x + this.length) {
                    this.setUpSupport(g, g.attack);
                    g.jumpable = true;
                    g.constrain = true;
            }
        } else if(!g.attack) {
            g.constrain = false;
        }
        
        // blue player
        if(b.l1Y >= this.y && 
           b.l1Y <= this.y + 10 || 
           b.l2Y >= this.y && 
           b.l2Y <= this.y + 10) {
            if(b.x > this.x && 
               b.x < this.x + this.length) {
                    this.setUpSupport(b, b.attack);
                    b.jumpable = true;
                    b.constrain = true;
            }
        } else if(!b.attack) {
            b.constrain = false;
        } 
        // }
    };
};

// hold platforms
var platforms = [];

// create platforms
{
    platforms.push(new Platform(0, 585, 600));
    platforms.push(new Platform(0, 400, 150));
    platforms.push(new Platform(450, 400, 150));
    platforms.push(new Platform(150, 270, 300));
    platforms.push(new Platform(125, 110, 150));
    platforms.push(new Platform(325, 110, 150));
}

// green player
var Green = function(x, y) {
    
    // life
    this.life = 100;
    
    // main x and y positions
    this.x = x;
    this.y = y;
    
    //arm and leg positions{
    this.a1X = this.x + 10;
    this.a2X = this.x - 10;
    this.a1Y = this.y + 40;
    this.a2Y = this.y + 40;
    this.l1X = this.x + 10;
    this.l2X = this.x - 10;
    this.l1Y = this.y + 70;
    this.l2Y = this.y + 70;
    //}
    
    // jump timer
    this.jumper = 0;
    
    // not sure what this does. Must ask Stephen
    this.attacker = 0;
    
    // time attacks
    this.timer = 0;
    
    //determines direction
    this.direction = "right";
    
    //booleans{
    this.jump = false;
    this.jumpable = false;
    this.crouch = false;
    this.left = false;
    this.right = false;
    
    this.jump_attack = false;
    this.left_attack = false;
    this.crouch_attack = false;
    this.right_attack = false;
    
    this.on_platform = false;
    
    this.constrain = false;
    
    this.attack = false;
    //}
    
    // draw
    this.draw = function() {
        
        // label
        textFont(createFont('fantasy'), 15);
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        text("P1", this.x, this.y - 30);
        
        // drawing presets
        fill(0, 255, 0);
        noStroke();
        
        // head
        ellipse(this.x, this.y, 25, 25);
        
        // torso
        strokeWeight(5);
        stroke(0, 255, 0);
        line(this.x, this.y, this.x, this.y + 40);
        
        // arms
        line(this.x, this.y + 15, this.a1X, this.a1Y);
        line(this.x, this.y + 15, this.a2X, this.a2Y);
        
        // legs
        line(this.x, this.y + 40, this.l1X, this.l1Y);
        line(this.x, this.y + 40, this.l2X, this.l2Y);
        
        fill(255, 0, 0);
        noStroke();
        if(this.direction === "right") {
            ellipse(this.x + 5, this.y + 5, 10, 5);
        }else if(this.direction === "left") {
            ellipse(this.x - 5, this.y + 5, 10, 5);
        }
    };
    
    // movement tool
    this.movePositions = function(axis, amount) {
        switch(axis) {
            case "horizontal":
                this.x += amount;
                this.a1X += amount;
                this.a2X += amount;
                this.l1X += amount;
                this.l2X += amount;
            break;
            case "vertical":
                this.y += amount;
                this.a1Y += amount;
                this.a2Y += amount;
                this.l1Y += amount;
                this.l2Y += amount;
            break;
        }
    };
    
    // fall
    this.fall = function() {
        if(!this.jump && !this.constrain) {
            this.movePositions("vertical", 10);
        }
    };
    
    // jump controls
    this.jumpControls = function() {
        if(this.jump) {
            this.movePositions("vertical", -10);
            this.jumper ++;
            this.jumpable = false;
            if(this.jumper > 20) {
                this.jump = false;
                this.jumper = 0;
            }
        }
        
    };
    
    // store all poses
    this.pose = function(move) {
        
        switch(move) {
            case 'lP':
                this.a1X = this.x + 10;
                this.a2X = this.x - 30;
                this.a1Y = this.y + 30;
                this.a2Y = this.y + 15;
                this.l1X = this.x + 10;
                this.l2X = this.x - 10;
                this.l1Y = this.y + 70;
                this.l2Y = this.y + 70;
            break;
            case 'rP':
                this.a1X = this.x + 30;
                this.a2X = this.x - 10;
                this.a1Y = this.y + 15;
                this.a2Y = this.y + 30;
                this.l1X = this.x + 10;
                this.l2X = this.x - 10;
                this.l1Y = this.y + 70;
                this.l2Y = this.y + 70;
            break;
            case 'lK':
                this.a1X = this.x + 10;
                this.a2X = this.x - 10;
                this.a1Y = this.y + 40;
                this.a2Y = this.y + 40;
                this.l1X = this.x + 10;
                this.l2X = this.x - 40;
                this.l1Y = this.y + 70;
                this.l2Y = this.y;
            break;
            case 'rK':
                this.a1X = this.x + 10;
                this.a2X = this.x - 10;
                this.a1Y = this.y + 40;
                this.a2Y = this.y + 40;
                this.l1X = this.x + 40;
                this.l2X = this.x - 10;
                this.l1Y = this.y;
                this.l2Y = this.y + 70;
            break;
            case 'uCR':
                this.a1X = this.x + 27;
                this.a2X = this.x - 10;
                this.a1Y = this.y - 12;
                this.a2Y = this.y + 40;
                this.l1X = this.x + 10;
                this.l2X = this.x - 10;
                this.l1Y = this.y + 70;
                this.l2Y = this.y + 70;
            break;
            case 'uCL':
                this.a1X = this.x + 10;
                this.a2X = this.x - 27;
                this.a1Y = this.y + 40;
                this.a2Y = this.y - 12;
                this.l1X = this.x + 10;
                this.l2X = this.x - 10;
                this.l1Y = this.y + 70;
                this.l2Y = this.y + 70;
            break;
            case 'none':
                this.a1X = this.x + 10;
                this.a2X = this.x - 10;
                this.a1Y = this.y + 30;
                this.a2Y = this.y + 30;
                this.l1X = this.x + 10;
                this.l2X = this.x - 10;
                this.l1Y = this.y + 70;
                this.l2Y = this.y + 70;
            break;
        }
    };
    
    // move
    this.move = function() {
        
        // non-attack moves
        if(!k[83]) {
            this.attack = false;
            this.timer = 0;
            this.timer += 0;
            
            // left
            if(k[65] && this.x > 12.5) {
                this.movePositions("horizontal", -3);
                this.direction = "left";
            }
            
            // right
            if(k[68] && this.x < 587.5) {
                this.movePositions("horizontal", 3);
                this.direction = "right";
            }
            
            // jump
            if(k[87] && this.jumpable) {
                this.jump = true;
            }
        }
        
        // attack moves
        if(k[83]) {
            
            // control attack
            this.attack = true;
            this.timer++;
            if(this.timer >= 10) {
                this.attack = false;
            }
            
            if(this.direction === "left") {
                if(k[65]) {
                    this.pose("lK");
                }else if(k[87]) {
                    this.pose("uCL");
                } else{
                    this.pose("lP");
                }
            }else if(this.direction === "right") {
                if(k[68]) {
                    this.pose("rK");
                }else if(k[87]) {
                    this.pose("uCR");
                }else{
                    this.pose("rP");
                }
            }
        }else{
            this.pose('none');
        }
    };
    
    // player collisions (body hits)
    this.pow = function(other) {
        if(this.attack) {
            
            // if facing left
            if(this.direction === 'left') {
                if(other.x < this.x && other.x > this.x - 35) {
                    if(other.y > this.y - 100 && other.y < this.y + 10) {
                        other.life --;
                        if(other.x >= 12.5) {
                            other.x -= 10;
                        }
                    }
                }
                
            } 
            // if facing right
            else if(this.direction === 'right') {
                if(other.x > this.x && other.x < this.x + 35) {
                    if(other.y > this.y - 100 && other.y < this.y + 10) {
                        other.life --;
                        if(other.x <= 587.5) {
                            other.x += 10;
                        }
                    }
                }
            }
        }
    };
    
    // player collisions(face hits)
    this.smack = function(other) {
        if(this.direction === 'left') {
            if(dist(other.x, other.y, this.l2X, this.l2Y) < 15 || dist(other.x, other.y, this.a2X, this.a2Y) < 15) {
                other.life -= 2;
                if(other.x >= 12.5) {
                    other.x -= 10;
                }
            }
        } else if(this.direction === 'right') {
            if(dist(other.x, other.y, this.l1X, this.l1Y) < 15 || dist(other.x, other.y, this.a1X, this.a2Y) < 15) {
                other.life -= 2;
                if(other.x <= 587.5) {
                    other.x += 10;
                }
            }
        }
    };
};
var verde = new Green(50, 300);

// blue player
var Blue = function(x, y) {
    
    // life
    this.life = 100;
    
    // main x and y positions
    this.x = x;
    this.y = y;
    
    //arm and leg positions{
    this.a1X = this.x + 10;
    this.a2X = this.x - 10;
    this.a1Y = this.y + 40;
    this.a2Y = this.y + 40;
    this.l1X = this.x + 10;
    this.l2X = this.x - 10;
    this.l1Y = this.y + 70;
    this.l2Y = this.y + 70;
    //}
    
    // jump timer
    this.jumper = 0;
    
    // still not sure what this does
    this.attacker = 0;
    
    // time attack
    this.timer = 0;
    
    //determines direction
    this.direction = "left";
    
    //booleans{
    this.jump = false;
    this.jumpable = false;
    this.left = false;
    this.right = false;
    
    this.on_platform = false;
    
    this.attack = false;
    
    this.constrain = false;
    //}
    
    // draw
    this.draw = function() {
        
        // label
        fill(255, 255, 255);
        textFont(createFont('fantasy'), 15);
        textAlign(CENTER, CENTER);
        text("P2", this.x, this.y - 30);
        
        // drawing presets
        noStroke();
        fill(0, 0, 255);
        
        // head
        ellipse(this.x, this.y, 25, 25);
        
        // torso
        strokeWeight(5);
        stroke(0, 0, 255);
        line(this.x, this.y, this.x, this.y + 40);
        
        // arms
        line(this.x, this.y + 15, this.a1X, this.a1Y);
        line(this.x, this.y + 15, this.a2X, this.a2Y);
        
        // legs
        line(this.x, this.y + 40, this.l1X, this.l1Y);
        line(this.x, this.y + 40, this.l2X, this.l2Y);
        
        // turn head by changing mouth position
        fill(255, 0, 0);
        noStroke();
        if(this.direction === "right") {
            ellipse(this.x + 5, this.y + 5, 10, 5);
        }else if(this.direction === "left") {
            ellipse(this.x - 5, this.y + 5, 10, 5);
        }
    };
    
    // movement tool
    this.movePositions = function(axis, amount) {
        switch(axis) {
            case "horizontal":
                this.x += amount;
                this.a1X += amount;
                this.a2X += amount;
                this.l1X += amount;
                this.l2X += amount;
            break;
            case "vertical":
                this.y += amount;
                this.a1Y += amount;
                this.a2Y += amount;
                this.l1Y += amount;
                this.l2Y += amount;
            break;
        }
    };
    
    // fall
    this.fall = function() {
        if(!this.jump && !this.constrain) {
            this.movePositions("vertical", 10);
        }
    };
    
    // jump controls
    this.jumpControls = function() {
        if(this.jump) {
            this.movePositions("vertical", -10);
            this.jumper ++;
            this.jumpable = false;
            if(this.jumper > 20) {
                this.jump = false;
                this.jumper = 0;
            }
        }
        
    };
    
    // store all poses
    this.pose = function(move) {
        switch(move) {
            case 'lP':
                this.a1X = this.x + 10;
                this.a2X = this.x - 30;
                this.a1Y = this.y + 30;
                this.a2Y = this.y + 15;
                this.l1X = this.x + 10;
                this.l2X = this.x - 10;
                this.l1Y = this.y + 70;
                this.l2Y = this.y + 70;
            break;
            case 'rP':
                this.a1X = this.x + 30;
                this.a2X = this.x - 10;
                this.a1Y = this.y + 15;
                this.a2Y = this.y + 30;
                this.l1X = this.x + 10;
                this.l2X = this.x - 10;
                this.l1Y = this.y + 70;
                this.l2Y = this.y + 70;
            break;
            case 'lK':
                this.a1X = this.x + 10;
                this.a2X = this.x - 10;
                this.a1Y = this.y + 15;
                this.a2Y = this.y + 15;
                this.l1X = this.x + 10;
                this.l2X = this.x - 40;
                this.l1Y = this.y + 70;
                this.l2Y = this.y;
            break;
            case 'rK':
                this.a1X = this.x + 10;
                this.a2X = this.x - 10;
                this.a1Y = this.y + 40;
                this.a2Y = this.y + 40;
                this.l1X = this.x + 40;
                this.l2X = this.x - 10;
                this.l1Y = this.y;
                this.l2Y = this.y + 70;
            break;
            case 'uCR':
                this.a1X = this.x + 27;
                this.a2X = this.x - 10;
                this.a1Y = this.y - 12;
                this.a2Y = this.y + 40;
                this.l1X = this.x + 10;
                this.l2X = this.x - 10;
                this.l1Y = this.y + 70;
                this.l2Y = this.y + 70;
            break;
            case 'uCL':
                this.a1X = this.x + 10;
                this.a2X = this.x - 27;
                this.a1Y = this.y + 40;
                this.a2Y = this.y - 12;
                this.l1X = this.x + 10;
                this.l2X = this.x - 10;
                this.l1Y = this.y + 70;
                this.l2Y = this.y + 70;
            break;
            case 'none':
                this.a1X = this.x + 10;
                this.a2X = this.x - 10;
                this.a1Y = this.y + 30;
                this.a2Y = this.y + 30;
                this.l1X = this.x + 10;
                this.l2X = this.x - 10;
                this.l1Y = this.y + 70;
                this.l2Y = this.y + 70;
            break;
        }
    };
    
    // move
    this.move = function() {
        if(!k[DOWN]) {
            this.attack = false;
            this.timer = 0;
            this.timer += 0;
            
            // left
            if(k[LEFT] && this.x > 12.5) {
                this.movePositions("horizontal", -3);
                this.direction = "left";
            }
            
            // right
            if(k[RIGHT] && this.x < 587.5) {
                this.movePositions("horizontal", 3);
                this.direction = "right";
            }
            
            // jump
            if(k[UP] && this.jumpable) {
                this.jump = true;
            }
        }
        if(k[DOWN]) {
            
            // control attack
            this.attack = true;
            this.timer++;
            if(this.timer >= 10) {
                this.attack = false;
            }
            
            if(this.direction === "left") {
                if(k[LEFT]) {
                    this.pose("lK");
                } else if(k[UP]) {
                    this.pose("uCL");
                } else{
                    this.pose("lP");
                }
            }else if(this.direction === "right") {
                if(k[RIGHT]) {
                    this.pose("rK");
                } else if(k[UP]) {
                    this.pose("uCR");
                } else{
                    this.pose("rP");
                }
            }
        }else {
            this.pose("none");
        }
    };
    
    // player collisions (body hits)
    this.pow = function(other) {
        if(this.attack) {
            
            // if facing left
            if(this.direction === 'left') {
                if(other.x < this.x && other.x > this.x - 35) {
                    if(other.y > this.y - 100 && other.y < this.y + 10) {
                        other.life --;
                        if(other.x >= 12.5) {
                            other.x -= 10;
                        }
                    }
                }
                
            } 
            // if facing right
            else if(this.direction === 'right') {
                if(other.x > this.x && other.x < this.x + 35) {
                    if(other.y > this.y - 100 && other.y < this.y + 10) {
                        other.life --;
                        if(other.x <= 587.5) {
                            other.x += 10;
                        }
                    }
                }
            }
        }
    };
    
    // player collisions(face hits)
    this.smack = function(other) {
        if(this.direction === 'left') {
            if(dist(other.x, other.y, this.l2X, this.l2Y) < 15 || dist(other.x, other.y, this.a2X, this.a2Y) < 15) {
                other.life -= 2;
                if(other.x >= 12.5) {
                    other.x -= 10;
                }
            }
        } else if(this.direction === 'right') {
            if(dist(other.x, other.y, this.l1X, this.l1Y) < 15 || dist(other.x, other.y, this.a1X, this.a2Y) < 15) {
                other.life -= 2;
                if(other.x <= 587.5) {
                    other.x += 10;
                }
            }
        }
    };
};
var azul = new Blue(550, 300);

// scene functions
var menu = function() {
    
    // background
    image(mainBck, 0, 0);
    
    noFill();
    stroke(255, 255, 255);
    
    rectMode(CENTER);
    rect(300, 100, 250, 50);
    
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(50);
    
    text("KABLAM", 300, 90);
};
var how = function() {
    
    // background
    image(mainBck, 0, 0);
    
    // text presets
    fill(255, 255, 255);
    textSize(15);
    textAlign(LEFT, TOP);
    
    // green dude instructions
    text("Use WASD to control green player.\nS attacks.\nTry combining keys to find more moves", 50, 50, 200, 150);
    
    // blue dude instructions
    textAlign(RIGHT, TOP);
    text("Use Arrow keys to control blue player.\nDown attacks.\nTry combining keys to find more moves", 350, 50, 200, 150);
    
    // both dudes instructions
    textAlign(CENTER, TOP);
    text("And enjoy the game", 300, 200);
};
var story = function() {
    
    // background or in case foreground?
    image(stry, 0, 0);
};
var game = function() {
    background(0, 0, 0);
    fill(84, 64, 64);
    
    // start logic
    if(k[83] && k[DOWN]) {
        start = true;
    }
    
    // initial drawing of characters
    verde.draw();
    azul.draw();
    
    // move only when start = true
    if(start) {
        
        // reset winner variable (for later rounds)
        winner = '';
        
        // green functions
        verde.move();
        verde.jumpControls();
        verde.pow(azul);
        verde.smack(azul);
        verde.fall();
        
        // blue functions
        azul.move();
        azul.jumpControls();
        azul.pow(verde);
        azul.smack(verde);
        azul.fall();
        
        // game timer stuff
        gameTimerTimer++;
        if(gameTimerTimer % 40 === 0) {
            gameTimer--;
        }
    } else{
        fill(255, 255, 255);
        textFont(createFont('fantasy'), 15);
        text('Both players must press down\nto start.', 300, 200);
    }
    
    // platform stuff
    for(var i = 0; i < platforms.length; i ++) {
        platforms[i].draw();
        platforms[i].supportPlayers(verde, azul);
    }
    
    // life bars
    fill(255, 255, 255);
    rectMode(LEFT);
    rect(10, 10, 200, 20);
    rect(390, 10, 200, 20);
    fill(0, 255, 0);
    rect(10, 10, verde.life * 2, 20);
    fill(0, 0, 255);
    rect(390 + 2 * (100 - azul.life), 10, azul.life * 2, 20);
    
    // display timer
    fill(255, 255, 255);
    textFont(createFont('fantasy'), 30);
    textAlign(CENTER, CENTER);
    text(gameTimer, 300, 50);
    
    // switch to end scene based on timer
    if(gameTimer <= 0) {
        if(azul.life > verde.life) {
            winner = 'Blue';
            scene = 6;
        } else if(verde.life > azul.life) {
            winner = 'Green';
            scene = 6;
        } else{
            winner = 'Nobody';
            scene = 6;
        }
    }
    
    // switch to end scene based on KO
    if(verde.life <= 0) {
        if(azul.life > 0) {
            winner = 'Blue';
            scene = 6;
        } else {
            winner = 'Nobody';
            scene = 6;
        }
    } else if(azul.life <= 0) {
        if(verde.life > 0) {
            winner = 'Green';
            scene = 6;
        }
    }
};
var credits = function() {
    
    // background
    image(mainBck, 0, 0);

    // text
    fill(74, 74, 74);
    textFont(createFont('fantasy'), 15);
    textAlign(LEFT, TOP);
    text('KABLAM was created as a collaboration between Stephen and Andrew Killillay. The code is our own, as well as the story that accompanies it. We started work on this game in November for a competition called "codevember." Unfortunately, we did not have the skills to finish the game back then. We finished the game during the week off for Primavera challenge 5. The only code we kept from November were the graphics and the story.', 30, 200, 540, 600);
};
var end = function() {
    
    // background
    image(mainBck, 0, 0);
    fill(255, 255, 255);
    
    // game text
    textFont(createFont('fantasy'), 30);
    textAlign(CENTER, CENTER);
    text("GAME!!!", 300, 100);
    
    // sets text size. [duh]
    textSize(20);
    
    // chose text color based on who won
    if(winner === 'Green') {
        col = color(0, 255, 0);
    } else if(winner === 'Blue') {
        col = color(0, 0, 255);
    } else{
        col = color(255, 0, 0);
    }
    
    // telling who won 
    fill(col);
    text('Congratulations, ' + winner + '. You won.', 300, 200);
    
    // resets{
    start = false;
    gameTimer = 200;
    gameTimerTimer = 0;
    
    // reset green variables
    verde.life = 100;
    verde.x = 50;
    verde.y = 300;
    verde.a1X = verde.x + 10;
    verde.a2X = verde.x - 10;
    verde.a1Y = verde.y + 40;
    verde.a2Y = verde.y + 40;
    verde.l1X = verde.x + 10;
    verde.l2X = verde.x - 10;
    verde.l1Y = verde.y + 70;
    verde.l2Y = verde.y + 70;
    
    // reset blue variables
    azul.life = 100;
    azul.x = 550;
    azul.y = 300;
    azul.a1X = azul.x + 10;
    azul.a2X = azul.x - 10;
    azul.a1Y = azul.y + 40;
    azul.a2Y = azul.y + 40;
    azul.l1X = azul.x + 10;
    azul.l2X = azul.x - 10;
    azul.l1Y = azul.y + 70;
    azul.l2y = azul.y + 70;
};

draw = function() {
    
    // choose which scene to display
    if(scene === 1) {
        menu();
    }else if(scene === 2) {
        how();
    }else if(scene === 3) {
        story();
    }else if(scene === 4) {
        game();
    }else if(scene === 5) {
        credits();
    } else if(scene === 6) {
        end();
    }
    
    // button cursor stuff
    {
    hovering = false;
    for(var i = 0; i < btns.length; i ++) {
        btns[i].draw();
        btns[i].hover();
    }
    
    if(hovering) {
        cursor(HAND);
    }else{
        cursor("default");
    }
    }
    
};

// detect click on buttons
mouseClicked = function() {
    for(var i = 0; i < btns.length; i ++) {
        btns[i].clicked();
    }
};
