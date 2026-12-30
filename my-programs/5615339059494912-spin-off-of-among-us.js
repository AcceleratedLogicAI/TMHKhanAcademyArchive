var clicked = false;
mouseClicked = function () {
    clicked = true;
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
    
    
background(0, 0, 0);
fill(255, 255, 255);
ellipse(100,100,6,-3);
ellipse(291,66,6,-3);
ellipse(188,190,6,-3);
ellipse(76,325,6,-3);
ellipse(65,46,6,-3);
ellipse(252,148,6,-3);
ellipse(274,290,11,-3);
ellipse(274,468,11,-3);
ellipse(447,167,11,-3);
ellipse(168,318,11,-3);
ellipse(374,118,11,-3);
ellipse(485,100,6,-3);
ellipse(322,409,6,-3);
ellipse(533,421,6,-3);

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

fill(0, 255, 234);
rect(191,252,27,28,21);
rect(194,277,9,15,10);
rect(208,277,9,15,10);
fill(255, 255, 255);
rect(200,237,9,19,10);
ellipse(201,238,6,6);
ellipse(209,238,6,6);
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
    //Background for the how scene
    background(195, 199, 147);
    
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
    //Background for the credits scene
    background(143, 143, 140);
    
    pushStyle();
        textAlign(CENTER);
        //Title
        textSize(40);
        fill(255);
        text("CREDITS & how", 297, 100);
        //Content
        textSize(18);
        fill(0);
        text("This is a collab of The Multiverse Hero & TimothyKPro \n Khan Assassins helped on some of the graphics, \n\n Arrow keys to move, space to report if \nyou are not the impostor, and space to kill if you are,", 312, 150);
    popStyle();

    //Buttons that allow you to go back to the home scene
    homeButtonRect.draw();

};
//The credits scene
var Ip = function() {
    //Background for the credits scene
    var pressed = []; keyPressed = function() { pressed[keyCode] = pressed[key.toString().toLowerCase()] = true; }; keyReleased = function() { pressed[keyCode] = pressed[key.toString().toLowerCase()] = false; };
noStroke();
// The Chracter Variables
var x = 68;
var y = 136;
var direction = "l";
// The Functions
var dead = function(){
fill(255,0,0);
rect(191,252,27,28,21);
rect(194,277,9,15,10);
rect(208,277,9,15,10);
fill(255, 255, 255);
rect(200,241,9,12,10);
ellipse(201,242,6,6);
ellipse(209,242,6,6);
};
var navig = function(){
background(117, 117, 117);
fill(161, 8, 8);
rect(300, 300, 20, 40);
rect(300, 339, 58, 18);
stroke(0, 0, 0);
strokeWeight(13);
line(321, 388, 321, 362);
line(347, 389, 301, 389);
noStroke();
fill(48, 150, 32);
rect(421, 267, 75, 75);
stroke(0, 0, 0);
strokeWeight(6);
line(376, 338, 375, 315);
line(377, 338, 387, 354);
line(390, 356, 396, 322);
line(381, 348, 382, 381);
noStroke();
fill(158, 6, 6);
ellipse(377, 309, 18, 18);
ellipse(397, 318, 18, 18);

};
var player = function(){
// The Body
fill(255, 0, 0);
rect(x, y, 27, 41, 21);
// The Feet
rect(x + 3, y + 37, 9, 15, 10);
rect(x + 16, y + 37, 9, 15, 10);
// The Backpack
rect(x - 8, y + 7, 11, 22, 10);
// The Glass
fill(0, 255, 255);
rect(x + 16, y + 11,14,8);
};
var table = function(cx, cy){
// The Tabletop
stroke(0, 0, 0);
strokeWeight(5);
fill(255, 255, 255);
rect(cx + 294, cy + 225, 150, 150, 20);
// The Plates
ellipse(cx + 405, cy + 340, 60, 60);
ellipse(cx + 405, cy + 340, 40, 40);
ellipse(cx + 331, cy + 340, 60, 60);
ellipse(cx + 331, cy + 340, 40, 40);
// Big One
ellipse(cx + 366, cy + 272, 90, 90);
ellipse(cx + 366, cy + 272, 70, 70);
// Chicken
fill(255, 255, 255);
rect(cx + 367, cy + 263, 20, 10, 20);
fill(122, 23, 23);
ellipse(cx + 348, cy + 271, 50, 30);
noStroke();
};


draw = function() {
// The Background
background(184, 183, 204);
// Key Statements
if(pressed[LEFT]||pressed[65]){
direction = "l";
x--;
}
if (pressed[DOWN]||pressed[83]) {
    y++;
}  
if (pressed[UP] || pressed[87]) { 
    y--; 
    
} 
 
if (pressed[RIGHT]||pressed[68]) { 
direction = "r";
x++; 
}  
// This changes its direction
if (direction === "r"){
player = function(){
// The Body
fill(255, 0, 0);
rect(x, y, 27, 41, 21);
// 
rect(x + 3, y + 37, 9, 15, 10);
rect(x + 16,y+37,9,15,10);
rect(x-8,y+7,11,22,10);
// The Glass
fill(0, 255, 255);
rect(x + 16, y + 11,14,8);
};
}
if (direction === "l"){
player = function(){
// The Body
fill(255, 0, 0);
rect(x, y, 27, 41, 21);
// The Feet
rect(x + 3, y + 37, 9, 15, 10);
rect(x + 16, y + 37, 9, 15, 10);
// The Backpack
rect(x + 25, y + 7, 11, 22, 10);
// The Glass
fill(0, 255, 255);
rect(x + -4, y + 11,14,8);
};
}
// Character Wall Collisons
if (x <= 0){
    x = x + 1;
}
if (x >= 600){
    x = x - 1;
}
if (y >= 600){
    y = y - 1;
}
if (y <= 0){
    y = y + 1;
}
// Collisons
if (y >= 200 && x >= 143 && x <= 450){
    y = 200;
}
if (x >= 143){

}
// 
// The Player
player();

// The Tables
table(20, 20);
table(-134, 20);
// 

};

    


    //Buttons that allow you to go back to the home scene
    

};
//The credits scene
var IIp = function() {
    //Background for the credits scene
    background(143, 143, 140);
    


    //Buttons that allow you to go back to the home scene
    homeButtonRect.draw();

};
//The credits scene
var cc = function() {
    //Background for the credits scene
    background(255, 255, 0);
    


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



