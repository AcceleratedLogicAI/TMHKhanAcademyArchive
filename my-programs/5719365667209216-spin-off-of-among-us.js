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

var scene = "1p";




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






//cafe
background(66, 66, 66);
fill(0, 34, 255);
rect(239, 228, 120, 120, 50);
fill(255, 0, 0);
ellipse(594/2, 572/2, 40, 40);
rect(369, 254, 21, 25, 90);
rect(369, 310, 21, 25, 90);
rect(214, 254, 21, 25, 90);
rect(214, 310, 21, 25, 90);
rect(261, 196, 21, 25, 90);
rect(321, 196, 21, 25, 90);
rect(321, 358, 21, 25, 90);
rect(261, 358, 21, 25, 90);
fill(255, 255, 255);
rect(581, 254, 52, 55);
rect(271, -31, 52, 55);
rect(-35, 254, 52, 55);
rect(294, 579, 52, 55);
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
fill(194, 138, 41);
rect(99, 741, 202, 130, 40);
fill(255, 255, 255);
ellipse(272, 802, 96, 96);
stroke(219, 208, 208);
strokeWeight(9);
line(102, 806, 219, 804);
line(102, 854, 220, 809);
line(103, 759, 223, 809);
noStroke();
//medbay
fill(0, 136, 255);
rect(492, -144, 99, 35);
rect(492, -330+129-45, 99, 35);
rect(7, -226+129-45, 99, 35);
rect(7, -239, 99, 101);
rect(492, -344, 99, 35);
rect(7, -336, 99, 35);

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
  //vents
  fill(143, 143, 128);
rect(509, 552, 37, 19, 20);
  fill(0, 0, 0);
rect(512, 553, 31, 17, 20);
fill(110, 110, 102);
rect(512, 564, 30, 3);
rect(512, 556, 30, 3);
//vent2
  fill(143, 143, 128);
rect(678, 303, 37, 19, 20);
  fill(0, 0, 0);
rect(681, 304, 31, 17, 20);
fill(110, 110, 102);
rect(681, 307, 30, 3);
rect(681, 315, 30, 3);
popMatrix();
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



