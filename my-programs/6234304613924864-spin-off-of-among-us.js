var clicked = false;
mouseClicked = function () {
    clicked = true;
};

var cam = {
    x: 0,
    y: 0,
};

var stars = function() {

background(0, 19, 43);

for(var i = 0; i<50; i++){
    stroke(255);
    strokeWeight(1.7);
    point(random(0, 600), random(0, 600));
    strokeWeight(1.5);
    stroke(255, 100);
    point(random(0, 600), random(0, 600));
}// stars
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
            fill(51, 138, 196); //change this to what color you want
        }
        
        //Draw the button
        rect(this.x, this.y, this.w, this.h);
        
        //Draw the text on the button
        pushStyle();
            textAlign(CENTER, CENTER);
            textSize(18);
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
        x: 75,
        y: 236,
        content: "Play", 
        func: function() {
            scene = "how";
        }
    }
);

var playerIButtonRect = new RectButton(
    {
        x: 460,
        y: 236,
        content: "1 Player", 
        func: function() {
            scene = "1p";
        }
    }
);
var playerIIButtonRect = new RectButton(
    {
        x: 75,
        y: 236,
        content: "MultiPlayer", 
        func: function() {
            scene = "2p";
        }
    }
);
//Create a rectangle button
var creditsButtonRect = new RectButton(
    {
        x: 493,
        y: 150,
        content: "Credits\n& How", 
        func: function() {
            scene = "credits";
        }
    }
);

//Create a rectangle button
var ccButtonRect = new RectButton(
    {
        x: 272,
        y: 455,
        content: "Character\n Customize", 
        func: function() {
            scene = "Customize";
        }
    }
);


//The home scene
var home = function() {
    //Background for the home scene
    
    stars();
noStroke();
fill(255,0,0);
rect(x,y,27,41,21);
rect(x+3,y+37,9,15,10);
rect(x+16,y+37,9,15,10);
rect(x-8,y+7,11,22,10);

fill(158, 156, 158);
rect(x+16,y+11,14,8);

fill(34, 255, 0);
rect(x1,y1,27,41,21);
rect(x1+3,y1+37,9,15,10);
rect(x1+16,y1+37,9,15,10);
rect(x1+23,y1+7,11,22,10);

fill(158, 156, 158);
rect(x1-2,y1+11,14,8);


fill(255, 183, 0);
rect(x2,y2,27,41,21);
rect(x2+3,y2+37,9,15,10);
rect(x2+16,y2+37,9,15,10);
rect(x2+23,y2+7,11,22,10);

fill(158, 156, 158);
rect(x2-2,y2+11,14,8);

strokeWeight(4);
stroke(0, 221, 255);
fill(255,0,0);
rect(190,252,28,28,21);
noStroke();
fill(255, 255, 255);
rect(200,262,9,9,10);
ellipse(199,266,6,6);
ellipse(209,266,6,6);
fill(0, 221, 255);
ellipse(197,252,14,10);
ellipse(211,252,14,10);
textSize(40);
fill(255, 255, 255);
textFont(createFont("Algerian"));
text("Among Us",215,68);

    
    //Buttons that allow you to go to the how/credit scenes
    
    howButtonRect.draw();
    creditsButtonRect.draw();
    ccButtonRect.draw();
   
};

//The how scene
var how = function() {
   background(255, 0, 0);
    pushStyle();
        textAlign(CENTER);
        //Title
        textSize(40);
        fill(255);
        text("Play", 299, 100);
        //Content
        textSize(18);
        fill(0);
        text("Choose what mode you want it, only one player works right\n now", 312, 150);
    popStyle();

    //Buttons that allow you to go back to the home scene
    homeButtonRect.draw();
   playerIButtonRect.draw();
   playerIIButtonRect.draw();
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
        text("CREDITS & how", 297, 100);
        //Content
        textSize(18);
        fill(0);
        text("This is a collab of The Multiverse Hero & TimothyKPro  \n& TBNRBeast\n Khan Assassins helped on some of the graphics, \n\n Arrow keys to move, space to report if \nyou are not the impostor, and space to kill if you are,", 312, 150);
    popStyle();

    //Buttons that allow you to go back to the home scene
    homeButtonRect.draw();

};
//The credits scene
var Ip = function() {
    //Background for the credits scene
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
popMatrix();
};
draw= function() {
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

// engine room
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
//medbay
fill(0, 136, 255);
rect(492, -144, 99, 35);
rect(492, -330+129-45, 99, 35);
rect(7, -226+129-45, 99, 35);
rect(7, -239, 99, 101);
rect(492, -344, 99, 35);
rect(7, -336, 99, 35);
rect(-255, -191, 263, 35);
rect(-255, -29, 220, 35);
rect(-255, -240+129-45, 12, 128);
  pushMatrix();
  translate(0, 0);
  scale(1);
  stroke(0, 0, 0);
  strokeWeight(1);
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
  popMatrix();
  ellipse(231, -126, 27, 39);
// the bed,
 pushMatrix();
  translate(-50, 0);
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
  fill(181, 97, 7);
  noStroke();
  rect(-175,-152,38,33);
   fill(138, 74, 5);
  rect(-175,-119,38,15);
  popMatrix();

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
popMatrix();



    

//}


character();






character();

















};
};

    


    //Buttons that allow you to go back to the home scene
    


//The credits scene
var IIp = function() {
    //Background for the credits scene
    background(143, 143, 140);
    


    //Buttons that allow you to go back to the home scene
    homeButtonRect.draw();

};
//The credits scene
var cc = function() {
    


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
            case "1p":  //if scene is "credits"
            Ip();   //display the credits scene
            break;
            case "2p":  //if scene is "credits"
            IIp();   //display the credits scene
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



