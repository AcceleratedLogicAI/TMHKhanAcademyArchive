/** This game works best with a Right/Left Click & A Scroller Button on your mouse. A mobile version may be added in later versions of the game.

WASD to move.

Space to Reload if using bow, gun, or sling shot. Otherwise it is used to auto switch to your main weapon.

Left Click to lauch attack, or to select an option after right clicking, or to use something or switch weapons when hovering the Item Bar.
**/
//  Variables
var xMove = 0;
var yMove = -500;

var Username_Here = "Warrior_" + round(random(0, 1000));

var Pointing = "Left";
var cursorType = "crosshair";

mouseButton =+ 0;

var mouseYrC = "Unknown";
var mouseXrC = "Unknown";
var OptionOn = false;
var keysPress = [];




var Player = function(name, x, y, color) {
this.name = name;
this.x = x;
this.y = y;
this.color = color;
};
Player.prototype.draw = function() {
    
    pushMatrix();
    translate(this.x,this.y);
    rotate(atan2(mouseY-height/2, mouseX-width/2));
    noStroke();
fill(this.color);
ellipse(0, 0, 50, 50);

ellipse( 20 ,  -36, 15, 15);
ellipse( 40 ,  8, 15, 15);
popMatrix();
fill(0);
text(this.name, this.x - 30, this.y + 40);
};

var MainPlayer = new Player(Username_Here, 380, 350, color(250, 199, 13));

var ItemsBar = function(x, y) {
this.x = x;
this.y = y;
};
ItemsBar.prototype.draw = function(item1, item2, item4) {
    
};

var Enemy = function(x, y, hp, atk, name) {
this.x = x;
this.y = y;
this.hp =hp;
this.atk=atk;
this.name = name;
};
Enemy.prototype.draw = function() {
fill(130, 123, 123);
ellipse(this.x, this.y, 50, 50);
fill(0);
text(this.name, this.x - 30, this.y + 40);
};

var Merchant = function(name, items) {
this.name = name;
this.items = items;
};
Merchant.prototype.draw = function(x, y) {
fill(255, 132, 0);
rect(x, y, 100, 50);
};

var BobTheWeaponMerchant = new Merchant("Bob", "What do you think yur doin?\nThis store's only for real Warriors!\nNot someone like you skinny lad! Shooo Now!");

var Gate = function() {};
Gate.prototype.draw = function(x, y) {
    fill(0);
    rect(x, y, 100, 100, 5);
};

var YourGate = new Gate();
var EnemyGate = new Gate();

draw = function() {
    //Wall Graphic + Wall Collisions {
    background(112, 111, 111);
    
    if (yMove > 500) {
yMove =+ 500;
}   
else if (yMove < -500) {
    yMove =+ -500;
}

if (xMove > 500) {
xMove =+ 500;
}   
else if (xMove < -500) {
    xMove =+ -500;
}

    //}
    
    
//Arena Main Floor {
    fill(145, 108, 6);
    rect(xMove - 160, yMove - 190, 1080, 1070);
pushMatrix();
translate(xMove, yMove);
// The Base
fill(158, 158, 158);
strokeWeight(5);
rect(20, 20, 200, 200);
rect(220, 20, 30, 50);
noStroke();
rect(215, 22.5, 10, 45);
// Top Lines
stroke(138, 138, 138);
line(215, 140, 25, 140);
line(40, 215, 40, 25);
line(90, 215, 90, 25);
line(140, 215, 140, 25);
line(190, 215, 190, 25);
line(220, 65, 220, 25);
line(235, 65, 235, 25);
line(220, 45, 245, 45);

popMatrix();

//}

//Cursor {
    cursor(cursorType);
//}

//Player {
    textSize(13);
    MainPlayer.draw();
    //}
    
    //Merchants {
   BobTheWeaponMerchant.draw(xMove + 0, yMove - 240);
   //}
   
   //Movement {
   if (keyCode === keyCode) {
   
    if (keyCode === 32 && Pointing) {
        
    }
   }
   //}
    if (keysPress[65] || keyCode === 37 && keyIsPressed) {
        debug("Moved Left");
        xMove = xMove + 3;
    }
    else if (keysPress[68] || keyCode === RIGHT && keyIsPressed) {
        xMove = xMove - 3;
        debug("Moved Right");
    }
   if (keysPress[87] || keyCode === 38 && keyIsPressed) {
       debug("Moved Up");
        yMove = yMove + 3;
       
    }
     else if (keysPress[83] || keyCode === DOWN && keyIsPressed) {
         debug("Moved Down");
        yMove = yMove - 3;
       
    }
// X, Y Cordinates {   
   fill(0);
   textSize(20);
   text("X: " + xMove + "  Y: " + yMove, 0, 20);
   //}

//Right Click/Left Click/Middle Click - Options {
if (mouseButton === 39 & mouseIsPressed === true) {
    mouseXrC =+ mouseX;
    mouseYrC =+ mouseY;
    
}
   if (mouseButton === 39) {
       pushMatrix();
       translate(mouseXrC  - 50, mouseYrC - 50);
       OptionOn =+ true;
       stroke(0);
       strokeWeight(0.1);
       fill(300, 300, 300);
       rect(50, 50, 150, 15);
          rect(50, 65, 150, 15);
        rect(50, 80, 150, 15);
       fill(0);
       textSize(15);
       text("Retry", 50, 63);
       text("Home", 50, 78);
       text("Stats", 50, 92);
       popMatrix();
       //debug("Options Bar Opened");
   }
   else if (mouseButton === 37) {
       OptionOn =+ false;
       //debug("Options Bar Closed");
       
   }
   // The Inventory
   stroke(0, 0, 0);
   strokeWeight(5);
   fill(255, 255, 255);
  rect(50, 450, 500, 100);
  line(250, 450, 250, 550);
  line(350, 450, 350, 550);
  line(450, 450, 450, 550);
  line(150, 450, 150, 550);
  line(550, 500, 50, 500);
   //}
};
keyPressed = function() {
    keysPress[keyCode] = true;
};
keyReleased = function() {
    keysPress[keyCode] = false;
};
/**END**/