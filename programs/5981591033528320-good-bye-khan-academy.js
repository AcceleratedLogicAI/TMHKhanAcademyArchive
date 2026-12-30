/**
 * This is a project my team and I started to make a long time ago.
 * I've mooved on from KA now, but I thought I'd at least show off what we had so far.
 * 
 * Im making videos on YouTube now!
 * I you wanna check me out look up, PB Blacksmithing, on YouTube.
 * 
 *                          Good bye!
 * 
 * P.S. You guys are all so nice!
*/

//Go here to join team #MysteryMettle [Inactive]
//https://www.khanacademy.org/computer-programming/mysterymettle-homepage-editing/6610097659756544

var scene = "menu";

var level = 0;

var hold = "none";
var keys = function(x, y, r, s) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.s = s;
    
    pushMatrix();
    translate(x, y);
    rotate(r);
    scale(s);
    
        stroke(255, 164, 18);
        noFill();
        strokeWeight(3);
        rect(-3, -3, 6, 6, 3);
        
        fill(255, 164, 18);
        strokeWeight(1);
        rect(-1, 3, 2, 10, 3);
        rect(1, 7, 3, 2, 3);
        rect(1, 11, 3, 2, 3);
    popMatrix();
};

var keys2 = function(x, y, r, s) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.s = s;
    
    pushMatrix();
    translate(x, y);
    rotate(r);
    scale(s);
    
        stroke(255, 164, 18);
        noFill();
        strokeWeight(3);
        rect(-3, -3, 6, 6, 3);
        
        fill(255, 164, 18);
        strokeWeight(1);
        rect(-1, 3, 2, 10, 3);
        rect(1, 7, 3, 2, 3);
        rect(1, 11, 3, 2, 3);
    popMatrix();
};

var pryBar = function(x, y, r, s) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.s = s;
    
    pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        scale(this.s);
        
        fill(71, 71, 71);
        quad(0, -7, 3, -7, 4, 17, 1, 15);
        quad(0, -7, 3, -7, 6, -11, 3, -12);
        quad(9, -13, 11, -8, 6, -11, 3, -12);
        quad(1, 14, 4, 16, 2, 22, -1, 22);
        
    popMatrix();
};

var bar = function(x, y, r, s) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.s = s;
    
    pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        scale(this.s);
        
        stroke(74, 74, 74);
        fill(117, 117, 117);
        quad(-3, -22, 4, -22, 5, 33, -3, 33);
        
    popMatrix();
};

var bomb = function(x, y, r, s) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.s = s;
    
    pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        scale(this.s);
        
        stroke(36, 36, 36);
        fill(5, 69, 8);
        quad(-10, -20, 10, -20, 10, 20, -10, 20);
        quad(-3, -20, 4, -20, 4, 20, -3, 20);
        fill(92, 92, 92);
        quad(-10, -5, 10, -5, 10, 7, -10, 7);
        noFill();
        stroke(0, 0, 0);
        arc(4, -22, 10, 20, 169, 290);
        
        
    popMatrix();
};

var flower = function(x, y, r, s) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.s = s;
    
    pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        scale(this.s);
        
        
        noFill();
        stroke(56, 115, 0);
        strokeWeight(2);
        arc(0, 0, 5, 45, -61, 77);
        
        fill(255, 0, 0);
        stroke(89, 89, 89);
        strokeWeight(1);
        arc(5, -21, 17, 10, -96, 93);
        arc(-3, -21, 17, 10, -277, -77);
        arc(1, -26, 10, 17, -183, 4);
        arc(1, -17, 10, 17, 4, 178);
        
        fill(255, 208, 0);
        noStroke();
        ellipse(1, -21, 8, 8);
        
        
    popMatrix();
};

var can = function(x, y, r, s) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.s = s;
    
    pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        scale(this.s);
        
        
        stroke(189, 189, 189);
        strokeWeight(1);
        fill(224, 224, 224);
        quad(-15, -20, 15, -20, 10, 20, -10, 20);
        quad(15, -20, 19, -15, 12, 23, 11, 20);
        quad(-9, -15, 19, -15, 12, 23, -7, 23);
        quad(-9, -15, -14, -20, -10, 20, -7, 23);
        
        stroke(184, 184, 184);
        strokeWeight(3);
        noFill();
        quad(-15, -20, 16, -20, 19, -15, -9, -15);
        
        
        
    popMatrix();
};


var menuScreen = function() {
    background (145, 145, 145);
    
    noStroke();
    fill(87, 85, 80);
    triangle(-2,401,408,406,200,175);
    fill(173, 173, 173);
    triangle(-2,0,400,0,200,175);
    fill(138, 138, 138);
    rect(165,144,70,70);
    fill(97, 95, 91);
    rect(185,167,33,47);
    fill(0, 0, 0);
    ellipse(213,193,5,5);
    stroke(0, 0, 0);
    strokeWeight(5);
    fill(255, 255, 255);
    beginShape();
    vertex(30,129);
    vertex(30,210);
    vertex(97,176);
    vertex(97,136);
    endShape(CLOSE);
    stroke(0, 0, 0);
    line(71,189,71,138);
    line(32,171,96,154);
    noStroke();
    fill(255, 253, 242,150);
    beginShape();
    vertex(31,129);
    vertex(31,203);
    vertex(115,407);
    vertex(408,406);
    vertex(269,248);
    vertex(95,136);
    endShape(CLOSE);
};

var text2 = function(t, x, y, r) {
    this.t = t;
    this.x = x;
    this.y = y;
    this.r = r;
    
    pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        
        text(this.t, 0, 0);
    popMatrix();
    
};

var Button = function(config) {
    this.x = config.x || 0;
    this.y = config.y || 0;
    this.width = config.width || 150;
    this.height = config.height || 70;
    this.label = config.label || "~Click~";
    this.color = config.color || color(255, 0, 0);
    this.radius = config.radius || 0;
    this.onClick = config.onClick || function() {};
};
Button.prototype.draw = function() {
    fill(this.color);
    rect(this.x, this.y, this.width, this.height, this.radius);
    textSize(20);
    fill(0, 0, 0);
    text(this.label, this.x + this.width/2, this.y + this.height/2);
};
Button.prototype.isMouseInside = function() {
    return mouseX > this.x &&
           mouseX < (this.x + this.width) &&
           mouseY > this.y &&
           mouseY < (this.y + this.height);
};
Button.prototype.handleClick = function() {
    if (this.isMouseInside()) {
        this.onClick();
    }
};
var btn1 = new Button({
    x: 150,
    y: 175,
    width: 100,
    height: 50,
    radius: 5,
    color: color(89, 89, 89),
    label: "~Play~",
    onClick: function() {
        scene = "game";
    },
});


//room1
var blanket = true;
var bars = true;

//room2
var door = true;

//room3
var broken = false;

//room4
var ventOpen = false;
var bombTime = 300;
var bombOn = false;
var bombIn = false;
var exploded = false;

//room4 and 5
var shake = 0;


//room6
var canOver = false;
var cabnet_open = false;

var slide = 0;
var light =  "off";
var rooms = function(x, y, type, sliding) {
    this.x = x;
    this.y = y;
    this.type = type;
    this.sliding = true;
    
    
    pushMatrix();
    translate(x, y);
    strokeWeight(1);
    
    switch(type) {
        case 'room1': {
            var lock1 = dist(mouseX, mouseY, slide + 160, y + 267);
            strokeWeight(1);
            //Walls
            {
                noStroke();
                fill(130, 130, 130);
                rect(50, 48, 100, 273);
                rect(50, 48, 300, 122);
                rect(251, 48, 100, 273);
                
                stroke(105, 105, 105);
                fill(158, 158, 158);
                quad(0, 0, 51, 48, 52, 322, 0, 400);
                fill(189, 189, 189);
                quad(400, 400, 351, 321, 52, 321, 0, 400);
                fill(150, 150, 150);
                quad(400, 400, 350, 321, 350, 48, 400, 0);
                fill(94, 94, 94);
                quad(0, 0, 51, 48, 351, 48, 400, 0);
            }
            
            //window
            {
                //sky
                if (light === "on") {
                    fill(0, 24, 112);
                } else {
                    fill(54, 182, 217);
                }
                quad(35, 208, 34, 134, -1, 125, -1, 216);
                
                //frame
                fill(207, 207, 207);
                quad(38, 209, 38, 134, 27, 135, 27, 207);
                quad(-1, 122, 38, 134, 27, 135, -1, 129);
                quad(39, 209, -1, 218, -1, 212, 27, 207);
                
                //bars
                fill(138, 138, 138);
                quad(29, 209, 29, 133, 21, 132, 21, 210);
                quad(12, 212, 12, 129, 4, 127, 5, 214);
                
                
            }
            
            //light switch
            {
                //body
                fill(143, 143, 143);
                rect(259, 215, 15, 25);
                
                //switch
                fill(105, 105, 105);
                stroke(79, 79, 79);
                rect(263, 221, 7, 12);
                
                //switch on/off
                if (light === "on") {
                    rect(262, 222, 9, 2);
                } else if (light === "off") {
                    rect(262, 230, 9, 2);
                }
            }
            
            //Door
            {
                
                pushMatrix();
                translate(slide, 0);
                stroke(115, 115, 115);
                
                fill(156, 156, 156);
                rect(150, 170, 100, 150);
                
                //door window
                {
                    fill(0, 0, 0);
                    rect(156, 176, 88, 59);
                    
                    fill(168, 168, 168);
                    quad(245, 176, 245, 236, 242, 233, 241, 179);
                    quad(156, 236, 245, 236, 242, 233, 159, 233);
                    quad(156, 236, 156, 176, 159, 179, 159, 233);
                    quad(246, 176, 156, 176, 159, 179, 241, 179);
                    
                    for(var x = 163; x < 240; x += 22) {
                        fill(125, 125, 125);
                        rect(x, 177, 6, 57);
                    }
                }
                
                //Lock
                {
                    noStroke();
                    fill(125, 125, 125);
                    ellipse(160, 267, 15, 15);
                    
                    fill(8, 8, 8);
                    ellipse(160, 265, 5, 5);
                    rect(159, 266, 2, 6);
                    
                }
                
                popMatrix();
            }
            
            //Light
            {
                stroke(110, 110, 110);
                
                //border
                fill(0, 0, 0);
                quad(245, 12, 138, 12, 147, 15, 237, 15);
                quad(146, 24, 138, 12, 147, 15, 153, 25);
                quad(245, 12, 237, 24, 230, 26, 237, 15);
                
                //Light on/off
                if (light === "on") {
                    fill(246, 247, 202);
                } else {
                    fill(99, 99, 99);
                }
                
                //light filment
                quad(232, 25, 151, 24, 147, 15, 237, 15);
            }
            
            //bed
            {
                stroke(61, 61, 61);
                
                //bunk
                fill(130, 90, 34);
                quad(293, 287, 327, 328, 327, 321, 293, 279);
                quad(395, 329, 327, 328, 326, 321, 395, 322);
                quad(351, 280, 395, 323, 327, 321, 293, 279);
                
                //bunk suports
                triangle(341, 329, 380, 361, 381, 329);
                quad(381, 361, 341, 329, 336, 328, 375, 359);
                
                //pillow
                fill(227, 227, 227);
                quad(348, 272, 359, 281, 309, 282, 300, 272);
                quad(296, 278, 305, 290, 309, 282, 300, 272);
                quad(364, 291, 305, 290, 309, 281, 359, 281);
                
                if(blanket === true) {
                    //blanket
                    fill(0, 125, 48);
                    quad(365, 292, 388, 315, 321, 314, 304, 293);
                    quad(303, 316, 320, 337, 321, 314, 304, 293);
                } else if (blanket === false) {
                    if (hold === "key") {
                        keys(mouseX, mouseY, 0);
                    } else {
                        keys(342, 301, -38);
                    }
                    
                    stroke(74, 74, 74);
                    fill(0, 125, 48);
                    quad(321, 292, 348, 315, 321, 314, 304, 293);
                    quad(303, 333, 319, 358, 321, 314, 304, 293);
                    
                }
                
            }
            
            //If statments
            {
                if(lock1 < 15/2 && hold === 'key') {
                    sliding = true;
                }
                if(sliding === true) {
                    slide ++;
                }
                if(slide >= 100) {
                    hold = 'none';
                    level ++;
                    slide = 0;
                }
                
                
            }
            
            stroke(0, 0, 0);
        } break;
        case 'room2': {
            var lock1 = dist(mouseX, mouseY, slide + 160, y + 245);
            
            strokeWeight(1);
            
            //Walls
            {
                noStroke();
                fill(133, 133, 133);
                rect(50, 48, 100, 273);
                rect(50, 48, 300, 122);
                rect(251, 48, 100, 273);
                
                stroke(125, 125, 125);
                fill(145, 145, 145);
                quad(0, 0, 51, 48, 52, 322, 0, 400);
                fill(189, 189, 189);
                quad(400, 400, 351, 321, 52, 321, 0, 400);
                fill(166, 166, 166);
                quad(400, 400, 350, 321, 350, 48, 400, 0);
                fill(97, 97, 97);
                quad(0, 0, 51, 48, 351, 48, 400, 0);
            }
            
            //light switch
            {
                //body
                fill(143, 143, 143);
                rect(259, 215, 15, 25);
                
                //switch
                fill(105, 105, 105);
                stroke(79, 79, 79);
                rect(263, 221, 7, 12);
                
                //switch on/off
                if (light === "on") {
                    rect(262, 222, 9, 2);
                } else if (light === "off") {
                    rect(262, 230, 9, 2);
                }
            }
            
            //Door
            {
                pushMatrix();
                translate(slide, 0);
                stroke(115, 115, 115);
                
                fill(133, 133, 133);
                rect(150, 170, 100, 150);
                
                fill(102, 102, 102);
                stroke(64, 64, 64);
                rect(159, 182, 35, 54);
                rect(204, 182, 35, 54);
                rect(204, 253, 35, 54);
                rect(159, 253, 35, 54);
                
                
                //Lock
                {
                    noStroke();
                    fill(102, 90, 35);
                    ellipse(160, 245, 15, 15);
                    
                    fill(8, 8, 8);
                    ellipse(160, 243, 5, 5);
                    rect(159, 243, 2, 6);
                    
                    popMatrix();
                    
                }
                
                
            }
            
            //left door
            {
                if (door === true) {
                    stroke(99, 99, 99);
                    //door frame
                    fill(105, 105, 105);
                    quad(15, 152, 46, 156, 45, 331, 17, 376);
                    
                    //door handle
                    fill(135, 135, 135);
                    ellipse(22, 267, 9, 13);
                    
                    fill(0, 0, 0);
                    ellipse(22, 267, 3, 8);
                    
                    //window frame
                    fill(0, 0, 0);
                    quad(21, 164, 41, 166, 41, 225, 22, 229);
                    
                    fill(135, 135, 135);
                    quad(21, 164, 41, 166, 38, 170, 21, 169);
                    quad(41, 225, 41, 166, 38, 170, 38, 221);
                    quad(41, 225, 22, 229, 22, 225, 38, 221);
                    
                    //window bars
                    fill(82, 82, 82);
                    quad(23, 167, 29, 167, 30, 225, 24, 227);
                    quad(32, 168, 37, 168, 37, 224, 32, 225);
                } else if (door === false) {
                    stroke(99, 99, 99);
                    fill(48, 48, 48);
                    quad(15, 152, 46, 156, 45, 331, 17, 376);
                    fill(89, 89, 89);
                    quad(42, 159, 46, 156, 45, 331, 42, 331);
                    fill(89, 89, 89);
                    quad(42, 159, 46, 156, 15, 152, 15, 155);
                    fill(64, 64, 64);
                    quad(42, 159, 40, 284, 17, 284, 15, 155);
                    
                    if (hold === "key") {
                        keys(mouseX, mouseY, 0, 1);
                    } else {
                        keys(26, 282, -71, 0.49);
                    }
                    stroke(99, 99, 99);
                    fill(64, 64, 64, 100);
                    quad(42, 159, 40, 338, 17, 374, 15, 155);
                }
                
            }
            
            //right door
            {
                //door frame
                fill(105, 105, 105);
                quad(390, 152, 357, 156, 357, 331, 385, 376);
                
                //door handle
                fill(135, 135, 135);
                ellipse(381, 267, 9, 13);
                
                fill(0, 0, 0);
                ellipse(381, 267, 3, 8);
                
                //window frame
                fill(0, 0, 0);
                quad(383, 164, 362, 166, 362, 225, 381, 229);
                
                fill(133, 133, 133);
                quad(362, 225, 362, 166, 366, 170, 366, 221);
                quad(383, 164, 362, 166, 366, 170, 383, 169);
                quad(362, 225, 381, 229, 381, 223, 366, 221);
                
                //window bars
                fill(82, 82, 82);
                quad(367, 224, 367, 167, 372, 167, 372, 225);
                quad(375, 226, 375, 166, 380, 166, 380, 227);
            }
            
            //Security cam.
            {
                stroke(0, 0, 0);
                
                fill(56, 56, 56);
                quad(356, 46, 353, 41, 348, 55, 350, 60);
                quad(349, 43, 353, 41, 348, 55, 343, 54);
                fill(61, 61, 61);
                quad(340, 55, 351, 52, 339, 60, 329, 60);
                quad(354, 62, 351, 52, 339, 60, 342, 66);
                quad(331, 66, 329, 61, 339, 60, 342, 66);
                
                //entena
                line(338, 58, 336, 46);
                
                //lens
                fill(255, 0, 0);
                quad(333, 64, 331, 63, 337, 62, 340, 65);
                
            }
            
            //Light
            {
                
                pushMatrix();
                    translate(226, 0);
                    scale(2.93, 1.0);
                    stroke(105, 105, 105);
                    
                    //border
                    fill(61, 61, 61);
                    quad(245 - 200, 12, 138 - 200, 12, 147 - 200, 15, 237 - 200, 15);
                    quad(146 - 200, 24, 138 - 200, 12, 147 - 200, 15, 153 - 200, 25);
                    quad(245 - 200, 12, 237 - 200, 24, 230 - 200, 26, 237 - 200, 15);
                    
                    //Light on/off
                    if (light === "on") {
                        fill(246, 247, 202);
                    } else {
                        fill(99, 99, 99);
                    }
                    
                    //light filment
                    quad(232 - 200, 25, 151 - 200, 24, 147 - 200, 15, 237 - 200, 15);
                popMatrix();
            }
            
            //door key
            {
                if (hold === 'key2') {
                    keys2(mouseX, mouseY);
                } else if (door === true) {
                    keys2(336, 317, -75);
                }
            }
            
            
            //If statements
            {
                if(lock1 < 15/2 && hold === 'key') {
                    sliding = true;
                }
                if(sliding === true) {
                    slide ++;
                }
                if(slide >= 100) {
                    hold = 'none';
                    level ++;
                    slide = 0;
                }
            }
            
            stroke(0, 0, 0);
        } break;
        case 'room3': {
            var lock1 = dist(mouseX, mouseY, slide + 270, y + 245);
            
            //Walls
            {
                noStroke();
                fill(130, 130, 130);
                rect(49, 48, 213, 273);
                rect(104, 48, 412, 122);
                rect(352, 52, 100, 273);
                
                stroke(105, 105, 105);
                fill(158, 158, 158);
                quad(0, 0, 51, 48, 52, 322, 0, 400);
                fill(189, 189, 189);
                quad(400, 400, 401, 321, 52, 321, 0, 400);
                fill(94, 94, 94);
                quad(0, 0, 51, 48, 401, 48, 400, 0);
            }
            
            
            //Door
            {
                pushMatrix();
                translate(slide, 0);
                stroke(115, 115, 115);
                
                fill(133, 133, 133);
                rect(262, 170, 89, 150);
                
                fill(102, 102, 102);
                stroke(64, 64, 64);
                rect(268, 182, 35, 54);
                rect(309, 182, 35, 54);
                rect(309, 253, 35, 54);
                rect(268, 253, 35, 54);
                
                
                //Lock
                {
                    noStroke();
                    fill(102, 90, 35);
                    ellipse(270, 245, 15, 15);
                    
                    fill(8, 8, 8);
                    ellipse(270, 243, 5, 5);
                    rect(269, 243, 2, 6);
                    
                    popMatrix();
                    
                }
                
                
            }
            
            //table
            {
                stroke(54, 54, 54);
                fill(125, 125, 125);
                
                quad(192, 352, 77, 352, 78, 293, 195, 295);
                quad(212, 251, 75, 252, 50, 294, 225, 295);
                
                line(198,295,79,294);
                rect(49,294,175,14);
            }
            
            //screen
            {
                
                stroke(59, 59, 59);
                
                fill(99, 99, 99);
                quad(198, 161, 191, 167, 191, 227, 198, 234);
                quad(85, 234, 92, 227, 192, 227, 198, 234);
                quad(85, 234, 92, 227, 91, 167, 85, 161);
                quad(198, 161, 190, 168, 91, 167, 85, 161);
                
                if (broken === false) {
                    fill(0, 255, 47);
                    rect(91,167,100,60);
                    
                    if (light === 'on') {
                        fill(0, 255, 47);
                        rect(91,167,100,60);
                        textSize(18);
                        fill(0, 0, 0);
                        text("Light: ON", 141, 196);
                    } else if (light === "off") {
                        fill(255, 0, 0);
                        rect(91,167,100,60);
                        textSize(18);
                        fill(0, 0, 0);
                        text("Light: OFF", 141, 196);
                    }
                    
                }
                if (broken === true) {
                    light = "on";
                    fill(0, 0, 0);
                    beginShape();
                    vertex(118, 218);
                    vertex(141, 221);
                    vertex(141, 212);
                    vertex(147, 205);
                    vertex(157, 213);
                    vertex(161, 201);
                    vertex(175, 205);
                    vertex(167, 198);
                    vertex(160, 190);
                    vertex(156, 180);
                    vertex(150, 180);
                    vertex(148, 173);
                    vertex(145, 183);
                    vertex(139, 178);
                    vertex(129, 187);
                    vertex(124, 187);
                    vertex(124, 180);
                    vertex(120, 193);
                    vertex(109, 187);
                    vertex(117, 198);
                    vertex(108, 198);
                    vertex(104, 202);
                    vertex(109, 202);
                    vertex(116, 206);
                    vertex(109, 207);
                    vertex(117, 212);
                    vertex(108, 215);
                    vertex(117, 223);
                    vertex(117, 217);
                    endShape();
                    
                    if (hold === 'key') {
                        keys(mouseX, mouseY, 0, 1.00);
                    } else {
                        keys(134, 200, 38, 0.59);
                    }
                }
                
                
                
            }
            
            //key board
            {
                stroke(43, 43, 43);
                fill(99, 99, 99);
                quad(103, 264, 99, 276, 171, 275, 168, 263);
                quad(98, 278, 99, 276, 171, 275, 172, 277);
                
                //keys
                stroke(71, 71, 71);
                for(var x = 103; x < 170; x += 4) {
                    line(x, 264, x, 275);
                }
                for(var y = 263; y < 277; y += 4) {
                    line(103, y, 167, y);
                }
                
                
            }
            
            //mouse
            {
                //mouse pad
                fill(99, 99, 99);
                quad(177, 258, 181, 275, 203, 275, 198, 258);
                
                //mouse
                pushMatrix();
                    translate(190, 266);
                    rotate(-21);
                    scale(1.15);
                    
                    fill(0, 0, 0);
                    ellipse(0, 0, 7, 11);
                    
                    stroke(115, 115, 115);
                    line(3, -1, -3, -2);
                    line(0, -5, 0, -2);
                popMatrix();
                
            }
            
            //Security cam.
            {
                stroke(0, 0, 0);
                
                fill(56, 56, 56);
                quad(356, 46, 353, 41, 348, 55, 350, 60);
                quad(349, 43, 353, 41, 348, 55, 343, 54);
                fill(61, 61, 61);
                quad(340, 55, 351, 52, 339, 60, 329, 60);
                quad(354, 62, 351, 52, 339, 60, 342, 66);
                quad(331, 66, 329, 61, 339, 60, 342, 66);
                
                //entena
                line(338, 58, 336, 46);
                
                //lens
                fill(255, 0, 0);
                quad(333, 64, 331, 63, 337, 62, 340, 65);
                
            }
            
            //Door stop
            {
                if (hold === "doorStop") {
                    pushMatrix();
                        translate(mouseX-275, mouseY - 315);
                        
                        fill(125, 125, 125);
                        beginShape();
                        
                        vertex(290, 321);
                        vertex(267, 321);
                        vertex(266, 315);
                        vertex(271, 309);
                        vertex(274, 309);
                        vertex(280, 311);
                        vertex(285, 311);
                        vertex(289, 314);
                        vertex(290, 320);
                        endShape();
                        
                        
                        line(278, 315, 272, 317);
                        line(278, 315, 281, 317);
                    popMatrix();
                } else {
                    fill(125, 125, 125);
                    beginShape();
                    
                    vertex(290, 321);
                    vertex(267, 321);
                    vertex(266, 315);
                    vertex(271, 309);
                    vertex(274, 309);
                    vertex(280, 311);
                    vertex(285, 311);
                    vertex(289, 314);
                    vertex(290, 320);
                    endShape();
                    
                    
                    line(278, 315, 272, 317);
                    line(278, 315, 281, 317);
                }
            }
            
            //If statements
            {
                if(lock1 < 15/2 && hold === 'key') {
                    sliding = true;
                }
                if(sliding === true) {
                    slide ++;
                }
                if(slide >= 89) {
                    hold = 'none';
                    level ++;
                    slide = 0;
                }
            }
            
        } break;
        case 'room4': {
            
            
            if (shake > -1) {
                translate(random(-10, 10), random(-10, 10));
            }
            shake --;
            
            if (exploded === false) {
                light = "on";
                //Walls
                {
                    noStroke();
                    fill(130, 130, 130);
                    rect(49, 48, 300, 273);
                    
                    strokeWeight(1);
                    stroke(105, 105, 105);
                    fill(158, 158, 158);
                    quad(0, 0, 51, 48, 52, 322, 0, 400);
                    fill(189, 189, 189);
                    quad(400, 400, 401, 321, 52, 321, 0, 400);
                    fill(94, 94, 94);
                    quad(0, 0, 51, 48, 401, 48, 400, 0);
                    fill(158, 158, 158);
                    quad(400, 0, 349, 48, 349, 322, 400, 400);
                }
                
                //Vent
                {
                    
                    //hole
                    fill(56, 56, 56);
                    quad(121, 352, 126, 330, 56, 330, 42, 353);
                    fill(94, 94, 94);
                    quad(57, 352, 60, 353, 56, 330, 42, 353);
                    fill(84, 84, 84);
                    quad(121, 352, 60, 352, 56, 330, 126, 330);
                    
                    if (ventOpen === false) {
                        //Cover
                        fill(117, 117, 117);
                        quad(121, 352, 126, 330, 56, 330, 42, 353);
                        stroke(71, 71, 71);
                        fill(97, 97, 97);
                        quad(61, 349, 68, 333, 59, 333, 50, 349);
                        fill(97, 97, 97);
                        quad(80, 349, 86, 333, 76, 333, 70, 349);
                        fill(97, 97, 97);
                        quad(99, 349, 104, 333, 93, 333, 89, 349);
                        fill(97, 97, 97);
                        quad(117, 349, 121, 333, 111, 333, 107, 349);
                    } else if (ventOpen === true) {
                        fill(117, 117, 117);
                        quad(130, 290, 126, 330, 56, 330, 62, 290);
                        stroke(71, 71, 71);
                        fill(97, 97, 97);
                        quad(72, 298, 70, 325, 64, 325, 66, 298);
                        fill(97, 97, 97);
                        quad(89, 298, 86, 325, 79, 325, 82, 298);
                        fill(97, 97, 97);
                        quad(105, 298, 101, 325, 95, 325, 98, 298);
                        fill(97, 97, 97);
                        quad(121, 298, 118, 325, 110, 325, 112, 298);
                    }
                    
                }
                
                //button table
                {
                    //stand
                    fill(138, 138, 138);
                    quad(359, 339, 358, 295, 334, 295, 334, 339);
                    fill(145, 145, 145);
                    quad(328, 321, 329, 289, 334, 295, 334, 339);
                    fill(153, 153, 153);
                    quad(348, 288, 329, 289, 334, 295, 359, 296);
                    
                    strokeWeight(2);
                    stroke(0, 0, 0);
                    fill(255, 179, 0);
                    quad(347, 308, 347, 308, 339, 322, 355, 322);
                    textSize(11);
                    fill(255, 0, 0);
                    text("!", 347, 315);
                    
                    strokeWeight(1);
                    stroke(74, 74, 74);
                    
                    //button
                    if (mouseIsPressed && mouseX > 334 && mouseX < 352 && mouseY > 284 && mouseY < 295) {
                        fill(255, 0, 0);
                        ellipse(343, 292, 18, 5);
                        ellipse(343, 291, 18, 5);
                    } else {
                        fill(255, 0, 0);
                        ellipse(343, 292, 18, 5);
                        ellipse(343, 289, 18, 5);
                    }
                    
                }
                
                //window
                {
                    //outside
                    fill(0, 47, 148);
                    quad(155, 161, 155, 220, 251, 220, 251, 161);
                    //frame
                    fill(140, 140, 140);
                    quad(159, 216, 155, 220, 251, 220, 247, 216);
                    fill(117, 117, 117);
                    quad(159, 216, 155, 220, 155, 162, 159, 166);
                    fill(87, 87, 87);
                    quad(248, 166, 251, 161, 155, 161, 159, 166);
                    fill(117, 117, 117);
                    quad(248, 166, 251, 160, 251, 221, 248, 217);
                    
                    //bars
                    fill(117, 117, 117);
                    quad(168, 164, 175, 164, 176, 217, 168, 217);
                    quad(208, 164, 218, 164, 218, 217, 208, 217);
                    quad(233, 164, 242, 164, 242, 217, 233, 217);
                    
                    if (hold === "bar" && ventOpen === false) {
                        bar(mouseX, mouseY, 90);
                    } else if (ventOpen === true) {
                        bar(142, 341, 26, 0.80);
                    } else {
                        bar(187, 185, -20, 0.98);
                    }
                    
                    if (ventOpen === true) {
                        fill(212, 212, 212, 100);
                        rect(77, 239, 34, 39, 10);
                        
                        fill(0, 0, 0);
                        text("↓", 94, 256);
                    }
                    
                }
                
                //bomb hole
                {
                    
                    fill(48, 48, 48);
                    quad(171, 260, 171, 292, 234, 292, 234, 260);
                    quad(177, 260, 178, 282, 228, 281, 229, 260);
                    quad(171, 292, 178, 282, 228, 281, 234, 292);
                    
                    if (hold === "bomb") {
                        fill(110, 110, 110);
                        quad(171, 260, 168, 232, 237, 232, 234, 260);
                        
                        fill(61, 61, 61);
                        stroke(48, 48, 48);
                        rect(181, 257, 10, 2, 5);
                        rect(209, 257, 10, 2, 5);
                    } else {
                        stroke(145, 145, 145);
                        fill(130, 130, 130);
                        quad(171, 260, 171, 292, 234, 292, 234, 260);
                    }
                    
                    if (bombIn === true) {
                        hold = "none";
                    }
                    
                    stroke(110, 110, 110);
                }
                
                if (hold === "bomb") {
                    bomb(mouseX, mouseY, 0, 1.00);
                }
                
                
            } else {
                light = "off";
                //wall
                {
                    noStroke();
                    fill(130, 130, 130);
                    rect(49, 48, 300, 273);
                    
                    strokeWeight(1);
                    stroke(105, 105, 105);
                    fill(158, 158, 158);
                    quad(0, 0, 51, 48, 52, 322, 0, 400);
                    fill(189, 189, 189);
                    quad(400, 400, 401, 321, 52, 321, 0, 400);
                    fill(94, 94, 94);
                    quad(0, 0, 51, 48, 401, 48, 400, 0);
                    fill(158, 158, 158);
                    quad(400, 0, 349, 48, 349, 322, 400, 400);
                    
                    //hole
                    fill(92, 92, 92);
                    beginShape();
                    vertex(103, 162);
                    vertex(118, 155);
                    vertex(135, 157);
                    vertex(117, 125);
                    vertex(167, 166);
                    vertex(172, 137);
                    vertex(185, 166);
                    vertex(230, 166);
                    vertex(216, 177);
                    vertex(256, 188);
                    vertex(269, 188);
                    vertex(236, 193);
                    vertex(260, 194);
                    vertex(288, 188);
                    vertex(287, 206);
                    vertex(310, 206);
                    vertex(301, 211);
                    vertex(310, 225);
                    vertex(319, 225);
                    vertex(316, 244);
                    vertex(319, 252);
                    vertex(313, 270);
                    vertex(308, 270);
                    vertex(315, 274);
                    vertex(322, 270);
                    vertex(320, 285);
                    vertex(312, 289);
                    vertex(307, 299);
                    vertex(313, 309);
                    vertex(302, 311);
                    vertex(289, 317);
                    vertex(279, 317);
                    vertex(260, 308);
                    vertex(262, 319);
                    vertex(249, 318);
                    vertex(231, 310);
                    vertex(224, 311);
                    vertex(220, 319);
                    vertex(195, 316);
                    vertex(197, 305);
                    vertex(189, 318);
                    vertex(175, 318);
                    vertex(158, 301);
                    vertex(147, 280);
                    vertex(124, 275);
                    vertex(153, 274);
                    vertex(112, 265);
                    vertex(108, 249);
                    vertex(95, 249);
                    vertex(90, 235);
                    vertex(104, 225);
                    vertex(94, 209);
                    vertex(94, 190);
                    endShape(CLOSE);
                    
                    pushMatrix();
                        scale(0.95);
                        translate(11, 13);
                        //hole
                        fill(0, 0, 0);
                        beginShape();
                        vertex(103, 162);
                        vertex(118, 155);
                        vertex(135, 157);
                        vertex(117, 125);
                        vertex(167, 166);
                        vertex(172, 137);
                        vertex(185, 166);
                        vertex(230, 166);
                        vertex(216, 177);
                        vertex(256, 188);
                        vertex(269, 188);
                        vertex(236, 193);
                        vertex(260, 194);
                        vertex(288, 188);
                        vertex(287, 206);
                        vertex(310, 206);
                        vertex(301, 211);
                        vertex(310, 225);
                        vertex(319, 225);
                        vertex(316, 244);
                        vertex(319, 252);
                        vertex(313, 270);
                        vertex(308, 270);
                        vertex(315, 274);
                        vertex(322, 270);
                        vertex(320, 285);
                        vertex(312, 289);
                        vertex(307, 299);
                        vertex(313, 309);
                        vertex(302, 311);
                        vertex(289, 317);
                        vertex(279, 317);
                        vertex(260, 308);
                        vertex(262, 319);
                        vertex(249, 318);
                        vertex(231, 310);
                        vertex(224, 311);
                        vertex(220, 319);
                        vertex(195, 316);
                        vertex(197, 305);
                        vertex(189, 318);
                        vertex(175, 318);
                        vertex(158, 301);
                        vertex(147, 280);
                        vertex(124, 275);
                        vertex(153, 274);
                        vertex(112, 265);
                        vertex(108, 249);
                        vertex(95, 249);
                        vertex(90, 235);
                        vertex(104, 225);
                        vertex(94, 209);
                        vertex(94, 190);
                        endShape(CLOSE);
                    popMatrix();
                }
                
                //Vent
                {
                    
                    //hole
                    fill(56, 56, 56);
                    quad(121, 352, 126, 330, 56, 330, 42, 353);
                    fill(94, 94, 94);
                    quad(57, 352, 60, 353, 56, 330, 42, 353);
                    fill(84, 84, 84);
                    quad(121, 352, 60, 352, 56, 330, 126, 330);
                    
                    
                }
                
                //button table
                {
                    //stand
                    fill(138, 138, 138);
                    quad(359, 339, 358, 295, 334, 295, 334, 339);
                    fill(145, 145, 145);
                    quad(328, 321, 329, 289, 334, 295, 334, 339);
                    fill(153, 153, 153);
                    quad(348, 288, 329, 289, 334, 295, 359, 296);
                    
                    strokeWeight(2);
                    stroke(0, 0, 0);
                    fill(255, 179, 0);
                    quad(347, 308, 347, 308, 339, 322, 355, 322);
                    textSize(11);
                    fill(255, 0, 0);
                    text("!", 347, 315);
                    
                    strokeWeight(1);
                    stroke(74, 74, 74);
                    
                    //button
                    if (mouseIsPressed && mouseX > 334 && mouseX < 352 && mouseY > 284 && mouseY < 295) {
                        fill(255, 0, 0);
                        ellipse(343, 292, 18, 5);
                        ellipse(343, 291, 18, 5);
                    } else {
                        fill(255, 0, 0);
                        ellipse(343, 292, 18, 5);
                        ellipse(343, 289, 18, 5);
                    }
                    
                }
            }
            
            
            
            
            
        } break;
        case 'room5': {
            
            light = "off";
            
            if (shake > -1) {
                translate(random(-10, 10), random(-10, 10));
            }
            shake --;
            
            //Walls
            {
                noStroke();
                fill(61, 61, 61);
                rect(49, 48, 300, 273);
                
                stroke(105, 105, 105);
                fill(99, 99, 99);
                quad(0, 0, 51, 48, 52, 322, 0, 400);
                fill(87, 87, 87);
                quad(400, 400, 401, 321, 52, 321, 0, 400);
                fill(66, 66, 66);
                quad(0, 0, 51, 48, 401, 48, 400, 0);
                fill(105, 105, 105);
                quad(400, 0, 349, 48, 349, 322, 400, 400);
                
            }
            
            //vent 
            {
                fill(79, 79, 79);
                quad(39, 12, 106, 13, 131, 36, 66, 36);
                fill(61, 61, 61);
                quad(39, 12, 68, 13, 67, 36, 66, 36);
            }
            
            //ladder
            {
                
                fill(64, 41, 0);
                quad(55, 334, 64, 334, 74, 61, 66, 60);
                quad(100, 334, 109, 334, 118, 61, 109, 60);
                quad(73, 81, 73, 91, 108, 91, 108, 81);
                quad(72, 117, 72, 127, 107, 127, 107, 117);
                quad(71, 150, 70, 160, 106, 160, 106, 150);
                quad(70, 188, 69, 200, 104, 200, 105, 188);
                quad(69, 229, 68, 240, 103, 240, 104, 229);
                quad(67, 268, 66, 279, 102, 279, 103, 268);
                quad(66, 305, 65, 315, 101, 316, 101, 305);
                
            }
            
            //bomb
            {
                stroke(59, 59, 59);
                fill(82, 37, 0);
                quad(281, 323, 337, 334, 325, 293, 283, 293);
                
                if (hold !== "bomb") {
                    bomb(309, 302, -55, 0.94);
                }
                
                stroke(59, 59, 59);
                fill(82, 37, 0);
                quad(325, 329, 337, 334, 337, 302, 325, 293);
                quad(286, 334, 337, 334, 337, 302, 286, 302);
                quad(287, 334, 282, 322, 282, 295, 286, 302);
                quad(287, 326, 282, 312, 282, 303, 286, 311);
                quad(286, 323, 337, 324, 337, 314, 286, 313);
                quad(289, 301, 334, 301, 337, 302, 286, 302);
                quad(289, 301, 285, 295, 282, 294, 286, 302);
                quad(323, 293, 334, 301, 337, 302, 324, 292);
                
            }
            
            
            fill(212, 212, 212, 100);
            rect(77, 74, 34, 39, 10);
            
            textSize(17);
            fill(0, 0, 0);
            text("↑", 93, 89);
            
            if (hold === "bomb") {
                bomb(mouseX, mouseY, 0, 1.00);
            }
            
            
        } break;
        case 'room6': {
            
            light = "on";
            
            //Walls
            {
                noStroke();
                fill(89, 106, 255);
                rect(49, 48, 300, 273);
                
                stroke(176, 176, 176);
                fill(89, 106, 255);
                quad(0, 0, 51, 48, 52, 322, 0, 400);
                fill(245, 233, 182);
                quad(400, 400, 401, 321, 52, 321, 0, 400);
                fill(227, 227, 227);
                quad(0, 0, 51, 48, 401, 48, 400, 0);
                fill(89, 106, 255);
                quad(400, 0, 349, 48, 349, 322, 400, 400);
                
            }
            
            //chair
            {
                stroke(46, 46, 46);
                fill(0, 0, 0);
                
                //seat
                quad(366, 292, 362, 333, 346, 310, 351, 270);
                quad(366, 292, 362, 333, 365, 337, 369, 291);
                quad(366, 292, 369, 292, 354, 270, 351, 270);
                quad(334, 332, 362, 333, 346, 310, 324, 312);
                quad(334, 332, 362, 333, 364, 337, 334, 336);
                
                //swivle stand
                rect(357, 348, 5, 5, 30);
                quad(359, 350, 351, 351, 345, 350, 361, 348);
                quad(351, 336, 351, 351, 345, 350, 345, 337);
                quad(360, 361, 351, 351, 345, 350, 355, 361);
                rect(356, 360, 5, 5, 30);
                
            }
            
            //desk
            {
                stroke(99, 86, 38);
                fill(99, 58, 0);
                
                quad(285, 322, 286, 286, 287, 287, 287, 324);
                quad(319, 324, 319, 286, 287, 287, 287, 324);
                quad(349, 335, 319, 286, 287, 287, 304, 335);
                quad(349, 335, 349, 375, 305, 376, 304, 335);
                quad(349, 335, 349, 343, 305, 343, 304, 335);
                quad(287, 286, 288, 295, 305, 343, 304, 335);
                quad(302, 335, 303, 372, 305, 376, 304, 343);
                
            }
            
            //pappers
            {
                strokeWeight(1);
                stroke(150, 150, 150);
                fill(255, 255, 255);
                quad(308, 315, 329, 314, 324, 304, 305, 305);
                quad(310, 326, 329, 321, 324, 309, 305, 315);
                
                stroke(0, 0, 0);
                line(307, 306, 310, 312);
                line(311, 306, 313, 313);
                line(315, 306, 316, 312);
                line(318, 306, 319, 310);
                line(321, 306, 322, 310);
                
                
                line(308, 316, 312, 324);
                line(311, 315, 316, 323);
                line(314, 314, 320, 322);
                line(318, 313, 323, 321);
                line(323, 315, 325, 320);
                
            }
            
            //pen
            {
                strokeWeight(1);
                stroke(89, 89, 89);
                fill(89, 89, 89);
                quad(317, 330, 330, 329, 329, 328, 315, 329);
                stroke(110, 110, 110);
                line(329, 328, 331, 328);
                line(316, 330, 322, 331);
                
            }
            
            //flower vase
            {
                
                
                //flower
                if (hold === "none") {
                    flower(305, 276, 1, 0.77);
                }
                flower(310, 280, 1, 0.63);
                
                
                //vice
                fill(199, 225, 255, 100);
                stroke(166, 166, 166);
                strokeWeight(0.5);
                quad(317, 281, 299, 281, 302, 276,  314, 276);
                quad(317, 273, 299, 273, 302, 276,  314, 276);
                fill(0, 104, 207, 100);
                quad(312, 294, 303, 294, 299, 289,  317, 289);
                quad(317, 281, 299, 281, 299, 289,  317, 289);
                
                
                //flower stage 2
                if (hold === "flower" && canOver === false) {
                    flower(mouseX, mouseY, 1, 0.7);
                } else if (canOver === true) {
                    flower(271, 376, -84, 0.7);
                }
                
                
            }
            
            //vent
            {
                fill(145, 143, 145);
                stroke(0, 0, 0);
                strokeWeight(1);
                quad(107, 326, 57, 326, 46, 345,  100, 345);
                fill(125, 125, 125);
                quad(107, 326, 57, 326, 57, 345,  100, 345);
                
                if (ventOpen === false) {
                    fill(130, 130, 130);
                    stroke(110, 110, 110);
                    strokeWeight(1);
                    quad(107, 326, 57, 326, 46, 345,  100, 345);
                    
                    fill(74, 74, 74);
                    stroke(0, 0, 0);
                    quad(67, 329, 60, 329, 52, 342,  60, 342);
                    quad(78, 329, 71, 329, 65, 342,  71, 342);
                    quad(90, 329, 83, 329, 77, 342,  83, 342);
                    quad(101, 329, 95, 329, 89, 342,  95, 342);
                    
                } else if (ventOpen === true) {
                    fill(130, 130, 130);
                    stroke(110, 110, 110);
                    strokeWeight(1);
                    quad(107, 326, 57, 326, 63, 292,  111, 293);
                    
                    fill(74, 74, 74);
                    stroke(0, 0, 0);
                    quad(67, 322, 61, 322, 66, 297,  71, 297);
                    quad(77, 322, 70, 322, 74, 297,  82, 297);
                    quad(88, 322, 81, 322, 85, 297,  93, 297);
                    quad(102, 322, 93, 322, 97, 297,  106, 297);
                    
                    if (ventOpen === true) {
                        fill(212, 212, 212, 100);
                        rect(66, 239, 34, 39, 10);
                        
                        fill(0, 0, 0);
                        textSize(16);
                        text("↓", 83, 256);
                    }
                    
                }
                
            }
            
            //cabnet
            {
                fill(168, 168, 168);
                stroke(0, 0, 0);
                strokeWeight(1);
                quad(220, 139, 220, 183, 290, 183,  290, 139);
                
                fill(168, 168, 168);
                quad(295, 142, 295, 186, 290, 183,  290, 139);
                
                fill(168, 168, 168);
                quad(225, 167, 220, 161, 290, 161,  295, 167);
                
                fill(168, 168, 168);
                quad(225, 187, 220, 183, 290, 183,  295, 187);
                
                fill(168, 168, 168);
                quad(220, 139, 220, 183, 226, 188,  226, 143);
                
                fill(196, 196, 196);
                quad(220, 139, 227, 142, 296, 142,  290, 139);
                
                if (cabnet_open === false) {
                    stroke(0, 0, 0);
                    strokeWeight(1);
                    
                    fill(145, 145, 145);
                    quad(226, 143, 226, 187, 261, 187,  261, 143);
                    quad(295, 143, 294, 187, 261, 187,  261, 143);
                    
                    fill(99, 99, 99);
                    quad(250, 156, 250, 173, 260, 173,  260, 156);
                    quad(272, 156, 272, 173, 262, 173,  262, 156);
                    
                    fill(0, 0, 0);
                    ellipse(255, 161, 5, 5);
                    rect(253, 162, 3, 6);
                    
                } else {
                    stroke(0, 0, 0);
                    strokeWeight(1);
                    
                    fill(145, 145, 145);
                    quad(226, 143, 226, 187, 198, 189,  197, 145);
                    quad(295, 143, 294, 187, 324, 189,  325, 146);
                    
                    if (hold === "prybar") {
                        pryBar(mouseX, mouseY, 0, 1.15);
                    } else if (ventOpen === false) {
                        pryBar(260, 184, -91, 0.90);
                    } else {
                        pryBar(129, 332, 23, 0.86);
                    }
                }
                
                
            }
            
            //key
            {
                
                fill(51, 23, 0);
                noStroke();
                rect(323, 355, 10, 3);
                rect(326, 352, 3, 3);
                rect(330, 352, 3, 3);
                
                strokeWeight(3);
                stroke(51, 23, 0);
                noFill();
                ellipse(320, 357, 7, 7);
                if (canOver === true && hold !== "key" && cabnet_open !== true) {
                    keys(319, 357, -90, 1.00);
                }
                if (hold === "key") {
                    keys(mouseX, mouseY, 0, 1.00);
                }
            }
            
            //trash can
            {
                if (canOver === false) {
                    can(325, 365, 0, 1.00);
                }
                if (canOver === true) {
                    can(291, 371, -82, 1.00);
                }
            }
            
        } break;
        case 'room7': {
            
            light = "on";
            
            background(158, 158, 158);
            
            textSize(30);
            fill(0, 0, 0);
            text("To be continued...  never.", 200, 86);
            
            textSize(18);
            fill(46, 46, 46);
            text("If you haven't noticed, I'm inactive.\nI have moved on. I am now 18.\nI am now making videos on YouTube!\nI'm a blacksmith. If you're intrested\njust look up, PB Blacksmithing, on YouTube.\n\n\nThank you guys for all the fun you gave me,\nit's been a blast!", 200, 238);
            
            
        } break;
        
    }
    
    if (bombOn === true) {
        fill(0, 0, 0);
        textSize(40);
        if (level === 3) {
            text("GET DOWN!", 200, 76);
        }
        text(round(bombTime/60), 200, 119);
        
        bombTime -= 1;
        if (bombTime < 1) {
            exploded = true;
            bombOn = false;
            shake = 50;
        }
    }
    
    //What to do when the light is off
    if (light === "off") {
        noFill();
        strokeWeight(557);
        stroke(0, 0, 0);
        
        for (var s = 700; s > 632; s -= 19) {
            stroke(0, 0, 0, 100);
            ellipse(mouseX, mouseY, s, s);
        }
        
        stroke(0, 0, 0, 100);
        rect(0, 0, width, height);
        strokeWeight(1);
    }
    
    popMatrix();
};


mouseClicked = function() {
    
    //jail {
    
    //room 1
    if(level === 0) {
        if (light === "off") {
            if (mouseX > 259 && mouseX < 274 && mouseY > 215 && mouseY < 240) {
                light = "on";
            }
        } else if (light === "on") {
            if (mouseX > 259 && mouseX < 274 && mouseY > 215 && mouseY < 240) {
                light = "off";
            }
            
            if (mouseX > 310 && mouseX < 375 && mouseY > 290 && mouseY < 315 && blanket === true) {
                blanket = false;
            }
            if (blanket === false && mouseX > 338 && mouseX < 352 && mouseY > 296 && mouseY < 312) {
                hold = "key";
            }
            
            
        }
        
        
        
    }
    
    //room2
    if (level === 1) {
        if (light === "off") {
            if (mouseX > 259 && mouseX < 274 && mouseY > 215 && mouseY < 240) {
                light = "on";
            }
        } else if (light === "on") {
            if (mouseX > 259 && mouseX < 274 && mouseY > 215 && mouseY < 240) {
                light = "off";
            }
            
            if (mouseX > 332 && mouseX < 350 && mouseY > 311 && mouseY < 321) {
                hold = "key2";
            }
            
            if (hold === "key2" && mouseX > 16 && mouseX < 45 && mouseY > 153 && mouseY < 338) {
                door = false;
                hold = "none";
            }
            if (door === false && mouseX > 23 && mouseX < 34 && mouseY > 278 && mouseY < 286) {
                hold = "key";
            }
            
        }
        
        
        
    }
    
    //room3
    if (level === 2) {
        if (mouseX > 91 && mouseX < 191 && mouseY > 167 && mouseY < 227) {
            if (light === "on") {
                light = "off";
            } else if (light === "off") {
                light = "on";
            }
        }
        
        if (light === "on") {
            if (mouseX > 266 && mouseX < 290 && mouseY > 308 && mouseY < 320) {
                hold = "doorStop";
            }
        }
        
        if (mouseX > 128 && mouseX < 136 && mouseY > 196 && mouseY < 208) {
            hold = "key";
        }
        
        if (hold === "doorStop" && mouseX > 92 && mouseX < 191 && mouseY > 167 && mouseY < 227) {
            broken = true;
            hold = "none";
        }
        
    }
    
    //room4
    if (level === 3) {
        
        if (mouseX > 178 && mouseX < 198 && mouseY > 165 && mouseY < 216) {
            if (ventOpen === false) {
                hold = "bar";
            }
        }
        if (mouseX > 50 && mouseX < 123 && mouseY > 330 && mouseY < 359) {
            if (hold !== "bar") {
                textSize(40);
                fill(0, 0, 0);
                text("Tt's Stuck", 200, 100);
            } else if (hold === "bar") {
                ventOpen = true;
            }
            
        }
        if (ventOpen === true && exploded === false && mouseX > 78 && mouseX < 111 && mouseY > 239 && mouseY < 278) {
            level ++;
        }
        
        if (hold === "bomb" && mouseX > 170 && mouseX < 235 && mouseY > 260 && mouseY < 293) {
            bombIn = true;
        }
        if (exploded === false && bombIn === true && mouseX > 334 && mouseX < 352 && mouseY > 284 && mouseY < 295) {
            bombOn = true;
        }
        if (exploded === true) {
            if (mouseX > 102 && mouseX < 313 && mouseY > 166 && mouseY  < 312) {
                level += 2;
                
                ventOpen = false;
            }
        }
        
    }
    
    //room5
    if (level === 4) {
        
        if (mouseX > 77 && mouseX < 112 && mouseY > 74 && mouseY < 114) {
            level = 3;
        }
        if (mouseX > 282 && mouseX  < 335 && mouseY > 282 && mouseY < 302) {
            hold = "bomb";
        }
        
    }
    
    //room6
    if (level === 5) {
        if (mouseIsPressed && mouseX > 299 && mouseX < 318 && mouseY > 249 && mouseY < 294 && canOver !== true) {
            hold = "flower";
        }
        
        if (mouseX > 310 && mouseX < 343 && mouseY > 342 && mouseY < 353 && hold === "flower") {
            canOver = true;
        }
        
        if (canOver === true && mouseX > 314 && mouseX < 334 && mouseY > 350 && mouseY < 361) {
            hold = "key";
        }
        
        if (hold === "key" && mouseX > 248 && mouseX < 261 && mouseY > 154 && mouseY < 173) {
            cabnet_open = true;
            hold = "";
        }
        
        if (mouseX > 247 && mouseX < 280 && mouseY > 174 && mouseY < 182) {
            hold = "prybar";
        }
        
        if (hold === "prybar" && mouseX > 48 && mouseX < 105 && mouseY > 232 && mouseY < 344) {
            ventOpen = true;
            hold = "none";
        }
        
        if (ventOpen === true  && mouseX > 66 && mouseX < 100 && mouseY > 240 && mouseY < 277) {
            level ++;
            
            ventOpen = false;
        } 
        
    }
    
    
    btn1.handleClick();
};

textAlign(CENTER, CENTER);
draw = function() {
    background(0, 0, 0);
    
    switch(scene) {
        case "menu": {
            menuScreen();
            
            fill(0, 0, 0);
            textSize(59);
            
            text2("E", 78, 135 - 60, -19);
            text2("s", 127, 122 - 60, -13);
            text2("c", 170, 117 - 60, -6);
            text2("a", 222, 117 - 60, 6);
            text2("p", 270, 124 - 60, 12);
            text2("e", 311, 135 - 60, 15);
            
            noFill();
            stroke(0, 0, 0);
            strokeWeight(5);
            arc(198, 166, 350, 145, -135, -48);
            
            stroke(0, 0, 0);
            strokeWeight(1);
            btn1.draw();
            
            
        } break;
        case "game": {
            stroke(0, 0, 0);
            switch(level) {
                case 0: {
                    rooms(0, 0, 'room1', false);
                } break;
                case 1: {
                    rooms(0, 0, 'room2', false);
                } break;
                case 2: {
                    rooms(0, 0, 'room3', false);
                } break;
                case 3: {
                    rooms(0, 0, 'room4', false);
                    if (level === 3 && round(bombTime) === 1) {
                        level = 3.5;
                    }
                } break;
                case 3.5: {
                    background(133, 0, 0);
                    
                    fill(0, 0, 0);
                    textSize(58);
                    text("You died", 200, 120);
                    text("________", 200, 120);
                    
                    
                    
                    
                } break;
                case 4: {
                    rooms(0, 0, 'room5', false);
                } break;
                case 5: {
                    rooms(0, 0, 'room6', false);
                } break;
                case 6: {
                    rooms(0, 0, 'room7', false);
                } break;
                
            }
            
        } break;
        
    }
    
    
    //println("x" + mouseX + ", " + "y" + mouseY + ", hold: " + hold + ", light: " + light + ", room: " + (level + 1));
    
};

