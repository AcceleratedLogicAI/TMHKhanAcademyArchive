size(600,600,P2D);
var yea = year();
var da = day();
var mon = month();
// The Graphic Char Fuction
var char = function(x, y, l, r, g, b, s){
pushMatrix();
scale(s / 400);
stroke(0, 0, 0);
strokeWeight(10);
fill(r - 67, g - 5, b - 25);
rect(x+73,y+113,55,82,10);//leg
rect(x+3,y+106,53,82,10);//leg
if(l === false){
rect(x + -38,y+35,53,90,33);//tank
}
else{
rect(x+112,y+35,53,90,33);//tank
}
rect(x, y, 129, 152, 50);//body shading/base
fill(r, g, b);
arc(x+66,y+34,123,120,180,386);//head
noStroke();
ellipse(x+66,y+63,115,148); //body light

stroke(0, 0, 0);
strokeWeight(10);
fill(153, 203, 203);
if(l === true){
rect(x + -5, y + 24,89,49, 40);//window in suit
noStroke();
fill(255, 255, 255);
rect(x + 8, y + 36, 38, 10, 10);//light on window
fill(r, g, b);
rect(x + 135, y + 42,19,18,10);
}
else{
rect(x+49,y+24,89,49, 40);//window in suit
noStroke();
fill(255, 255, 255);
rect(x+80,y+36,38,10,10);//light on window
fill(r, g, b);
rect(x+-25,y+42,19,18,10);
}
fill(r - 67, g - 5, b - 25);
rect(x + 77,y+135,47,57,10);//leg
rect(x + 113,y+107,11,57,10);//leg
rect(x+6,y+141,47,44,10);//leg
rect(x+6,y+108,17,44,10);//leg
popMatrix();
};
var stars = [];

var star = function(x, y, s, movespeed){
    this.x = x;
    this.y = y;
    this.s = s;
    this.ms = movespeed;
};
star.prototype.draw = function() {
    fill(255);
    ellipse(this.x, this.y, this.s, this.s);
    this.x += this.ms;
    if(this.x > 700){
        this.x = -100;
    }
};

var over = function(x, y, w, h){
    if(mouseX>x&&mouseX<x+w&&mouseY>y&&mouseY<y+h){
        return true;
    }
};

var menubtn = function(x, y, w, h, nextscene){
    stroke(255);
    if(over(x, y, w, h)){
        stroke(0, 255, 0);
    }
    strokeWeight(5);
    fill(0);
    rect(x, y, w, h, 20);
    noStroke();
};

var menu = function(){
   
    
};



var clicked = false;

mouseClicked = function () {
    clicked = true;
};

var cam = {
    x: 0,
    y: 0,
};

//Used to create a rectangle button
var rButton = function(options) {
    this.x = options.x;
    this.y = options.y;
    //if w not passed in then default to width of 100
    this.w = options.w || 100;
    //if h not passed in then default to height of 50
    this.h = options.h || 50;
    this.content = options.content;
    this.func = options.func;
    
    //Checks if the mouse is over the button
    this.over = function() {
        return (mouseX > this.x && 
                mouseX < this.x + this.w && 
                mouseY > this.y && 
                mouseY < this.y + this.h);
    };
    //Draws the button and runs the function if it's clicked
    this.draw = function() {
        noStroke();
        
        //Change the color of the button if the mouse is over it
        if(this.over()) {
            fill(69, 66, 69); //change this to what color you want
        }
        else {
            fill(0, 0, 0); //change this to what color you want
        }
        
        //Draw the button
        rect(this.x, this.y, 166, 37,20);
        
        //Draw the text on the button
        pushStyle();
            textAlign(CENTER, CENTER);
            textSize(22);
            fill(255);
            text(this.content, this.x + this.w / 1.5, 435 + this.h / 2);
        popStyle();
        
        //If the mouse was clicked and the mouse was over the button
        if(clicked && this.over()) {
            //Run the function
            this.func();
        }
    };
};

//Used to create a rectangle button
var aButton = function(options) {
    this.x = options.x;
    this.y = options.y;
    //if w not passed in then default to width of 100
    this.w = options.w || 100;
    //if h not passed in then default to height of 50
    this.h = options.h || 50;
    this.content = options.content;
    this.func = options.func;
    
    //Checks if the mouse is over the button
    this.over = function() {
        return (mouseX > this.x && 
                mouseX < this.x + this.w && 
                mouseY > this.y && 
                mouseY < this.y + this.h);
    };
    //Draws the button and runs the function if it's clicked
    this.draw = function() {
        noStroke();
        
        //Change the color of the button if the mouse is over it
        if(this.over()) {
            fill(69, 66, 69); //change this to what color you want
        }
        else {
            fill(0, 0, 0); //change this to what color you want
        }
        
        //Draw the button
        rect(this.x, this.y, 97, 99,11);
        
        //Draw the text on the button
        pushStyle();
            textAlign(CENTER, CENTER);
            textSize(22);
            fill(255);
            text(this.content, this.x + this.w / 2.1, 111 + this.h / 2);
        popStyle();
        
        //If the mouse was clicked and the mouse was over the button
        if(clicked && this.over()) {
            //Run the function
            this.func();
        }
    };
};

//Used to create a rectangle button
var RectButton = function(options) {
    this.x = options.x;
    this.y = options.y;
    //if w not passed in then default to width of 100
    this.w = options.w || 100;
    //if h not passed in then default to height of 50
    this.h = options.h || 50;
    this.content = options.content;
    this.func = options.func;
    
    //Checks if the mouse is over the button
    this.over = function() {
        return (mouseX > this.x && 
                mouseX < this.x + this.w && 
                mouseY > this.y && 
                mouseY < this.y + this.h);
    };
    //Draws the button and runs the function if it's clicked
    this.draw = function() {
        noStroke();
        
        //Change the color of the button if the mouse is over it
        if(this.over()) {
            fill(69, 66, 69); //change this to what color you want
        }
        else {
            fill(0, 0, 0); //change this to what color you want
        }
        
        //Draw the button
        rect(this.x, this.y, 165, 67,20);
        
        //Draw the text on the button
        pushStyle();
            textAlign(CENTER, CENTER);
            textSize(22);
            fill(255);
            text(this.content, this.x + this.w / 2, this.y + this.h / 2);
        popStyle();
        
        //If the mouse was clicked and the mouse was over the button
        if(clicked && this.over()) {
            //Run the function
            this.func();
        }
    };
};
noStroke();
var x = 68;
var y = 136;
var x1 = 275;
var y1 = 372;
var x2 = 452;
var y2 = 166;

var scene = "home";




//Create a rectangle button
var homeButtonRect = new RectButton(
    {
        x: 0,
        y: 0,
        w: 100,
        h: 50,
        content: "Home", 
        func: function() {
            //Change the scene to "home"
            scene = "home";
        }
    }
);



//Create a rectangle button
var howButtonRect = new RectButton(
    {
        x: 103,
        y: 352,
        content: "      \n       1 Player", 
        func: function() {
            scene = "how";
        }
    }
);

var aButtonRect = new aButton(
    {
        x: 5,
        y: 51,
        content: " Account", 
        func: function() {
            scene = "account";
        }
    }
);

//Create a rectangle button
var creditsButtonRect = new rButton(
    {
        x: 103,
        y: 440,
        content: "       How To Play", 
        func: function() {
            scene = "credits";
        }
    }
);
//Create a rectangle button
var fButtonRect = new rButton(
    {
        x: 302,
        y: 440,
        content: "    Freeplay", 
        func: function() {
            scene = "free";
        }
    }
);

//Create a rectangle button
var ccButtonRect = new RectButton(
    {
        x: 303,
        y: 350,
        content: "\n      Online", 
        func: function() {
            scene = "Customize";
        }
    }
);


//The home scene
var home = function() {
    //Background for the home scene
    size(600,600,P2D);
background(0, 0, 0);

var stars = [];

var star = function(x, y, s, movespeed){
    this.x = x;
    this.y = y;
    this.s = s;
    this.ms = movespeed;
};
star.prototype.draw = function() {
    fill(255);
    ellipse(this.x, this.y, this.s, this.s);
    this.x += this.ms;
    if(this.x > 700){
        this.x = -100;
    }
};

var over = function(x, y, w, h){
    if(mouseX>x&&mouseX<x+w&&mouseY>y&&mouseY<y+h){
        return true;
    }
};




 noStroke();
    for(var i = stars.length; i < 50; i++){
        stars.push( new star(random(0, 600), random(10, 590), random(2, 10), random(1, 5)) );
    }
    
    for(var x = 0; x < stars.length; x++){
        stars[x].draw();
    }
    

   
fill(255, 255, 255);
    textSize(18);

    text("v" + yea + "." + mon + "." + da, 71, 15);
    
  
    textFont(createFont('Aerial Bold'), 70);
    text('Among Us', 137, 120);
    //Buttons that allow you to go to the how/credit scenes
    
    howButtonRect.draw();
    creditsButtonRect.draw();
    ccButtonRect.draw();
   fButtonRect.draw();
   aButtonRect.draw();
   // Characters
pushMatrix();
translate(0, 115);
char(-10, 119, false, 235, 103, 17, 260);
char(79, 119, false, 235, 17, 17, 260);
char(189, 119, false, 235, 223, 17, 270);
char(295, 119, false, 91, 223, 17, 280);
char(823, 119, true, 29, 9, 165, 250);
char(620, 119, true, 139, 55, 17, 275);
char(475, 119, true, 116, 164, 162, 280);
char(359, 108, true, 116, -41, 162, 290);
popMatrix();
   
};

//The how scene
var how = function() {
     var pressed = []; keyPressed = function() { pressed[keyCode] = pressed[key.toString().toLowerCase()] = true; }; keyReleased = function() { pressed[keyCode] = pressed[key.toString().toLowerCase()] = false; };
noStroke();
var x = 1443;
var y = 1178;
var cam = {
x: 0,
y: 0,
};
var left = false;
noStroke();
var character = function(){
pushMatrix();


scale(83 / 400);

stroke(0, 0, 0);
strokeWeight(10);
fill(128, 11, 41);
rect(x+73,y+113,55,82,10);//leg
rect(x+3,y+106,53,82,10);//leg
if(left===false){
rect(x+-38,y+35,53,90,33);//tank
}
else{
rect(x+112,y+35,53,90,33);//tank
}
rect(x,y,129,152,50);//body shading/base
fill(195, 16, 17);
arc(x+66,y+34,123,120,180,386);//head
noStroke();
ellipse(x+66,y+63,115,148); //body light

stroke(0, 0, 0);
strokeWeight(10);
fill(153, 203, 203);
if(left === true){
rect(x+-5,y+24,89,49, 40);//window in suit
noStroke();
fill(255, 255, 255);
rect(x+8,y+36,38,10,10);//light on window
fill(195, 16, 17);
rect(x+135,y+42,19,18,10);
}
else{
rect(x+49,y+24,89,49, 40);//window in suit
noStroke();
fill(255, 255, 255);
rect(x+80,y+36,38,10,10);//light on window
fill(195, 16, 17);
rect(x+-25,y+42,19,18,10);
}
fill(128, 11, 41);
rect(x+77,y+135,47,57,10);//leg
rect(x+113,y+107,11,57,10);//leg
rect(x+6,y+141,47,44,10);//leg
rect(x+6,y+108,17,44,10);//leg
fill(0, 0, 0);
rect(x-1442,y-1176,5244,72);
fill(255, 0, 0);
textSize(86);
text("Tasks Done",x-1353,y-1122);
popMatrix();
};
draw = function() {
background(105, 143, 150);

if(pressed[LEFT]||pressed[65]){
cam.x+=3;
left=true;
}
if (pressed[DOWN]||pressed[83]) {
cam.y-=3;
}
if (pressed[UP] || pressed[87]) {
cam.y+=3;

}

if (pressed[RIGHT]||pressed[68]) {
cam.x-=3;
left=false;
}






pushMatrix();
translate(cam.x, cam.y);

//Put other stuff here



//cafe
background(66, 66, 66);
fill(152, 166, 245);
rect(239, 228, 120, 120, 50);

rect(372, 242, 21, 104, 90);

rect(214, 248, 21, 83, 90);
rect(214, 310, 21, 25, 90);
rect(245, 196, 109, 25, 90);
rect(245, 360, 109, 25, 90);
quad(252,360,233,327,214,328,250,384);
quad(258,213,248,199,215,253,235,255);
quad(340,213,350,197,393,249,373,255);
quad(348,360,380,332,392,341,349,384);
fill(255, 255, 255);
rect(581, 254, 52, 55);
rect(271, -31, 52, 55);
rect(-35, 254, 52, 55);
rect(294, 579, 52, 55);

//tha button
fill(255, 213, 0);
rect(282, 270, 31,31);
fill(255, 255, 255);
rect(289, 276, 16,16);
fill(255, 102, 0);
rect(282, 276, 7, 6);
rect(282, 287, 7, 6);
rect(305, 276, 7, 6);
rect(305, 286, 7, 6);
rect(288, 293, 6, 7);
rect(301, 293, 6, 7);
rect(300, 270, 6, 7);
rect(290, 270, 6, 7);

fill(255, 0, 0);
ellipse(297, 285, 10, 10);
//naigation
fill(161, 8, 8);
rect(750, 300, 20, 40);
rect(750, 339, 58, 18);
stroke(0, 0, 0);
strokeWeight(13);
rect(775, 363, 1, 12);
rect(759, 387, 31, 1);
noStroke();
fill(48, 150, 32);
rect(864, 267, 75, 75);
stroke(0, 0, 0);
strokeWeight(6);
line(817, 338, 813, 315);
line(816, 338, 825, 354);
line(825, 356, 827, 332);
line(820, 348, 820, 381);
noStroke();
fill(158, 6, 6);
ellipse(812, 309, 18, 18);
ellipse(825, 332, 18, 18);
fill(92, 82, 82);
rect(-35, -32, 306, 56);
rect(-35, -32, 56, 286);
rect(-35, 309, 56, 286);
rect(578, -32, 56, 286);
rect(580, 309, 56, 286);
rect(323, -32, 306, 56);
rect(-35, 578, 329, 56);
rect(347, 578, 290, 56);
fill(53, 189, 162);
rect(973, 0, 42, 683);

//  engine rooms
  pushMatrix();
        translate(0, 800);
        scale(1);
        translate(-9, -21);
        stroke(0, 0, 0);
        strokeWeight(2);
        rectMode(LEFT);
        fill(155, 100, 90);
        rect(10, 57, 267, 193);
        noStroke();
        fill(0, 0, 0);
        ellipse(273, 153, 105, 194);
        fill(155, 100, 90);
        ellipse(271, 153, 105, 193);
        noFill();
        strokeCap(SQUARE);
        strokeWeight(6);
        stroke(0, 0, 0);
        arc(267, 153, 12, 190, 90, 270);
        strokeWeight(4);
        stroke(40, 200, 200);
        arc(267, 153, 12, 190, 90, 270);
        strokeWeight(1.5);
        stroke(0, 0, 0);
        arc(275, 153, 12, 190, 90, 270);
        strokeWeight(2);
        stroke(15, 95, 140);
        fill(20, 215, 215);
        ellipse(321, 158, 12, 66);
        noStroke();
        strokeWeight(2);
        stroke(15, 95, 140);
        fill(20, 215, 215);
        translate(10,-75);
        rect(0,180,250,10);
        rect(0,230,158,10);
        rect(0,280,250,10);        
        popMatrix();
        // engine room 2
  pushMatrix();
        translate(0, 800);
        scale(1);
        translate(-9, -21);
        stroke(0, 0, 0);
        strokeWeight(2);
        rectMode(LEFT);
        fill(155, 100, 90);
        rect(5, -1496, 267, 193);
        noStroke();
        fill(0, 0, 0);
        ellipse(273, -1400, 105, 194);
        fill(155, 100, 90);
        ellipse(271, -1400, 105, 193);
        noFill();
        strokeCap(SQUARE);
        strokeWeight(6);
        stroke(0, 0, 0);
        arc(267, -1400, 12, 190, 90, 270);
        strokeWeight(4);
        stroke(40, 200, 200);
        arc(267, -1400, 12, 190, 90, 270);
        strokeWeight(1.5);
        stroke(0, 0, 0);
        arc(275, -1400, 12, 190, 90, 270);
        strokeWeight(2);
        stroke(15, 95, 140);
        fill(20, 215, 215);
        ellipse(321, -1406, 12, 66);
        noStroke();
        strokeWeight(2);
        stroke(15, 95, 140);
        fill(20, 215, 215);
        translate(10,-75);
        rect(0,-1396,250,10);
        rect(0,-1336,158,10);
        rect(0,-1280,250,10);        
        popMatrix();
// the bed,{
 var bed = function(x,y) {
 pushMatrix();
  translate(x,y);
  scale(1);
  strokeWeight(3);
  stroke(74, 108, 145);
  fill(169, 169, 169);
  rect(-182, -102, 96, 65, 3);
  stroke(0, 98, 255);
  fill(0, 98, 255);
  rect(-180, -97, 95, 57, 3);
  fill(48, 169, 255);
  noStroke();
  rect(-177, -101, 95, 53, 3);
  fill(255, 0, 0);
  fill(74, 108, 145);
  stroke(153, 153, 153);
  fill(245, 245, 245);
  rect(-176, -99, 33, 46, 6);
  popMatrix();
 };
//}
//medbay{
fill(0, 136, 255);
bed(180,-50);
bed(180,-150);
bed(180,-250);
bed(345,-50);
bed(345,-150);
bed(345,-250);

  pushMatrix();
  translate(250,50);
  scale(1);
  stroke(0, 0, 0);
  strokeWeight(2);
  fill(179, 179, 179);
  ellipse(229, -162, 25, 31);
  fill(201, 201, 201);
  fill(179, 179, 179);
  ellipse(231, -139, 74, 36);
  fill(201, 201, 201);
  ellipse(232, -150, 74, 39);
  fill(99, 219, 151);
  ellipse(232, -153, 60, 28);
  fill(81, 179, 123);
  noStroke();
  stroke(0, 0, 0);
  noStroke();
  fill(179, 179, 179);
  rotate(20);
  ellipse(129, -202, 21, 35);
  rotate(-20);
  fill(179, 179, 179);
  rotate(-20);
  ellipse(303, -43, 21, 35);
  rotate(20);
  ellipse(231, -126, 27, 39);
  popMatrix();
  //}

//{
pushMatrix();
translate(600,800);
var comp = function(x, y){
fill(92, 92, 92);
rect(x + 140, y + 20, 70, 90);
fill(19, 176, 10);
stroke(0, 0, 0);
strokeWeight(5);
rect(x + 150, y + 20, 50, 50, 20);
fill(209, 198, 198);
rect(x + 155, y + 76, 40, 15);
noStroke();

};

fill(115, 16, 10);
rect(0,0,600,600);
noStroke();
fill(87, 85, 85);
rect(158, 397, 309, -154);
fill(19, 176, 10);
stroke(0, 0, 0);
strokeWeight(5);
rect(168, 258, 290, 119);
noStroke();
comp(20, 20);
comp(90, 20);
comp(155, 20);
popMatrix();
//}

//{
    pushMatrix();
  translate(-420,60);
  pushMatrix();
  strokeWeight(3);
  noStroke();
  fill(17, 94, 75);
  rect(20, 42, 350, 252,100);
  
  fill(85, 132, 110);
  fill(78, 89, 90);
  stroke(24, 36, 40);
  translate(0,50);
  stroke(47, 56, 50);
  noStroke();
  stroke(24, 36, 40);
  popMatrix();
    
  pushMatrix();
  translate(0, 0);
  scale(1);
  strokeWeight(3);
  fill(179, 204, 197);
  translate(-10,0);
  rect(107,23,138,78);
  
translate(20,0);
  strokeWeight(3);
quad(225,23,338,105,333,183,225,102);

  translate(-10,0);
quad(98,23,47,105,45,183,106,102);
popMatrix();
  strokeWeight(2);
  fill(107, 128, 125);
  quad(233,30,222,84,128,84,116,30);
  fill(210, 250, 239);
  quad(226,39,218,79,132,79,122,38);

  fill(207, 185, 166);
  strokeWeight(1);
  rect(125,85,100,25,50);
  fill(255, 255, 255);
  rect(138,90,72,11,10);

strokeWeight(2);
fill(107, 128, 125);
translate(-10,10);
quad(250,38,308,67,320,133,258,94);
quad(114,87,70,121,73,72,105,42);
fill(210, 250, 239);
quad(255,46,302,70,314,125,263,93);
quad(110,86,73,117,77,74,104,53);
stroke(53, 59, 64);
strokeWeight(5);
popMatrix();
//}

//{
pushMatrix();
translate(-450,450);
scale(0.6);
fill(128, 179, 124);
strokeWeight(3);
rect(18,140,209,169,1);
strokeWeight(1);
strokeWeight(2);
fill(255, 255, 255);
textSize(8);
fill(82, 128, 82);
rect(18,57,210,83);
stroke(0, 0, 0);
  pushMatrix();
  translate(160,210);
strokeWeight(3);
fill(97, 135, 94);
quad(14,74,15,6,69,41,69,114);
fill(42, 92, 44);
quad(122,74,126,6,69,41,69,114);
fill(77, 110, 60);
quad(15,6,70,-21,127,6,68,40);
strokeWeight(1);
popMatrix();
popMatrix();
//}

fill(255,255,255);
rect(-250,350,70,200);
rect(800,650,60,150);
rect(450,950,160,60);

  //vents{
  noStroke();
  fill(143, 143, 128);
rect(509, 552, 37, 19, 20);
  fill(0, 0, 0);
rect(512, 553, 31, 17, 20);
fill(110, 110, 102);
rect(512, 564, 30, 3);
rect(512, 556, 30, 3);
//}
//vent2{
  fill(143, 143, 128);
rect(678, 303, 37, 19, 20);
  fill(0, 0, 0);
rect(681, 304, 31, 17, 20);
fill(110, 110, 102);
rect(681, 307, 30, 3);
rect(681, 315, 30, 3);
//walls
rect(-36,-401,28,369);
rect(606,-401,28,369);
rect(-435,7,28,369);
rect(-410,7,375,26);
rect(-35,632,28,442);
rect(449,632,28,317);
rect(448,1012,28,74);
rect(-410,350,158,26);
rect(-176,350,141,26);
popMatrix();

//}

character();





};














    //Buttons that allow you to go back to the home scene
    homeButtonRect.draw();

};

//The credits scene
var credits = function() {
var color1 = color(0, 34, 255);
var color2 = color(184, 143, 61);
 
  for (var i = 0; i < 600; i ++) {
      
      stroke(lerpColor(color1,color2, i / 460));
      
       line(0,100000,i,i);
     
     line(i,i,40000,0);
      
     
      
      
  }
    
    pushStyle();
        textAlign(CENTER);
        //Title
        textSize(40);
        fill(255);
        text("how", 297, 100);
        //Content
        textSize(18);
        fill(0);
        text(" Arrow keys to move,(maybe a move bar for mobile)\n click to report, and space to kill if you are a imposter,", 312, 150);
    popStyle();

    //Buttons that allow you to go back to the home scene
    homeButtonRect.draw();

};


    


    //Buttons that allow you to go back to the home scene
    



//The credits scene
var cc = function() {
   background(255, 0, 0);


    //Buttons that allow you to go back to the home scene
    homeButtonRect.draw();

};
var free = function() {
   background(255, 0, 0);


    //Buttons that allow you to go back to the home scene
    homeButtonRect.draw();

};
var account = function() {
   background(255, 0, 0);


    //Buttons that allow you to go back to the home scene
    homeButtonRect.draw();

};

draw = function() {
    background(255);
    
    //Check to see what the value of scene is
    switch(scene) {
        case "home": //if scene is "home"
            home();  //display the home scene
            break;
        case "how":  //if scene is "how"
            how();   //display the how scene
            break;
        case "credits":  //if scene is "credits"
            credits();   //display the credits scene
            break;
case "free":  //if scene is "credits"
            free();   //display the credits scene
            break;
            case "account":  //if scene is "credits"
            account();   //display the credits scene
            break;
            case "Customize":  //if scene is "credits"
            cc();   //display the credits scene
            break;
    }
    
    //The if statement below does the same as the switch statement
    
    /*
    if(scene === "home") {
        home();
    }
    else if(scene === "how") {
        how();
    }
    else if(scene === "credits") {
        credits();
    }
    */

    //Reset clicked
    clicked = false;
};



