/**Started 7/5/24 
 Finished 7/8/24
 Released 7/8/24
My Subpage
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
Obsta07's Subpage
https://www.khanacademy.org/computer-programming/sub-to-obsta07/6295863248863232
1001Programmer1001's Subpage
https://www.khanacademy.org/computer-programming/1001-subscription-page/6604971018600448

// KA COALITION PAGE
https://www.khanacademy.org/computer-programming/ka-coalition-wip/5292406639869952
VOTES LOG
7/8/24 12:54PM
Just done 30 minutes ago and already 4 votes! My best start yet!
7/8/24 2:50PM
7 Votes 12th on the HL
7/9/24 7:33AM
14 Votes 8th on HL
7/9/24 8:21PM
30 VOTES! 2nd on HL
7/10/24 10:27AM
37 Votes 3rd on HL Second-Most Voted Program on the HL and in total!
7/10/24 7:54PM
45 Votes! 4th now, I think this program is about to fall.
7/11/24 8:19PM
50 VOTES!!!!!!!!!!!!!!!!!!!! MY 2nd most-voted program in both accounts!!!!!!!!!!!!!!! Hooray!
**/
{// Variables and Setup
size(600, 600, P3D);
var t = createFont("bauhaus 93");
var iWas1 = 255;
var iWas2 = 255;
var iWas3 = 255;
var iWas4 = 0;
var iWas5 = 255;
var sword = function(x, y, s, r){  
    // Sword
       noStroke();
pushMatrix();
rotate(r);
scale(s);
// Blade
fill(161, 161, 161);
translate(x, y);
quad(0, 0, 0, 100, 10, 100, 10, 10);
// Base
fill(0, 0, 0);
rect(0, 100, 10, 50);

popMatrix();};
var colorTurn = 0;
var textEnlarge = -10;
var infTurn = -900;
var bean = function(r, g, b, x, y, ro){
pushMatrix();
translate(x, y);
rotate(ro);
// Shadowing
noStroke();
fill(140, 140, 140);
ellipse(163, 164, 50, 30);
// The Backpack
stroke(0, 0, 0);
strokeWeight(2);
fill(r, g, b);
rect(170, 116, 20, 40, 50);
// The Legs
rect(143, 137, 15, 33, 100);
rect(166, 137, 15, 30, 100);
// The Body
rect(143, 110, 38, 45, 224);
// The Legs 2
noStroke();
fill(r, g, b);
rect(145, 137, 13, 33, 100);
rect(166, 137, 13, 30, 100);
// The Light part
fill(r + 40, g + 40, b + 40);
rect(147, 113, 30, 36, 30);
// Glass
fill(0, 255, 255);
bezier(148, 130, 142, 114, 174, 114, 172, 126);
fill(255, 255, 255);
rect(154, 119, 8, 4, 20);
popMatrix();
};
var bean1 = function(x, y, flip, r, g, b){
// The Body
pushMatrix();
translate(x, y);
scale(flip, 1);
// Body
fill(r, g, b); // put in the vars here
stroke(0, 0, 0);
strokeWeight(5);
rect(0, 0, 40, 60, 20);
// Feet
fill(r - 30, g - 30, b - 30); // Put in 30 Darker var
rect(0, 40, 15, 40, 20);
rect(25, 40, 15, 40, 20);
/**The Over**/
// Body
noStroke();
fill(r, g, b); // put in the vars here
rect(0, 0, 40, 60, 20);
// Feet
fill(r - 30, g - 30, b -30); // Put in 30 Darker var
rect(0, 40, 15, 40, 20);
rect(25, 40, 15, 40, 20);
// Shading
rect(10, 5, 30, 55, 20);
// Glass
stroke(0, 0, 0);
fill(0, 113, 148);
rect(10, 10, 40, 20, 20);
fill(115, 222, 255);
noStroke();
rect(20, 12.5, 30, 10, 20);
fill(255, 255, 255);
rect(30, 12.5, 15, 5, 20);
popMatrix();};
var stelly = function(x, y, s){noStroke();
pushMatrix();
translate(x, y);
scale(s);
// Star
fill(174, 211, 217);
quad(0, 0, -50, 20, 0, 40, 50, 20);
triangle(-25, 20, 0, -25, 25, 20);
triangle(-25, 20, -25, 70, 20, 20);
triangle(-25, 20, 25, 70, 20, 20);
// Eyes
fill(255, 255, 255);
ellipse(-10, 20, 15, 15);
ellipse(10, 20, 15, 15);
// Pupils
fill(0, 0, 0);
arc(17, 20, 11, 12.5, 100, 260);
arc(-3, 20, 11, 12.5, 100, 260);
// Lines
stroke(3, 82, 135);
strokeWeight(2);
noFill();
arc(-10, 50, 46, 20, -125, -12);
arc(-10, 55, 37, 20, -136, -73);
arc(-15, 61, 37, 20, -118, -74);
arc(-10, 65, 37, 20, -136, -100);
line(-20, 63, -24, 59);
line(-24, 63, -16, 59);
arc(14, 50, 17, 10, -160, -22);
arc(18, 56, 14, 10, -160, -47);
arc(17, 53, 18, 10, -160, -47);
popMatrix();
};
var handSwing = 10;
var handSwingPlus = 0;
var footSwing = 100;
var footSwingPlus = 0;
var stickX = 0;
var grenadeY = -160;
var explosionV = 0;
var time = 500;
var timePlus = 0;
var framerRate = 100;
var paused = false; // If you want to pause it
var textX = 0;
var eyeSlit = 0;
var parachuteY = 0;
var thumbnail = true;
frameRate(framerRate);
var stickManWalking = function(x, y){
    pushStyle();
    // Stick-Man
    pushMatrix();
    translate(x + stickX, y);
    // Head
    noFill();
    stroke(0, 0, 0);
    strokeWeight(5);
    ellipse(0, 0, 20, 20);
    // Eye
    point(5, -2.5);
    // Mouth
    line(0, 10, 0, 30);
    // Hand
    translate(0, 10);
    rotate(handSwing - 10);
    stroke(7, 7, 7);
    line(0, 0, 0, 25);
    stroke(0, 0, 0);
    popMatrix();
    pushMatrix();
    translate(stickX, 10 + y);
    rotate(-handSwing);
    line(0, 0, 0, 25);
    
    popMatrix();
    // Feet
    pushMatrix();
    translate(x + stickX, y + 30);
    rotate(footSwing);
    line(0, 0, 0, 25);
    popMatrix();
    // Feet
    pushMatrix();
    translate(x + stickX, y + 30);
    rotate(-footSwing);
    line(0, 0, 0, 25);
    popMatrix();
    
    // Hand Animation
    if (handSwing > -10){
        handSwingPlus = 2;
    }
    
    if (handSwing <= -45){
        handSwingPlus = -2;
    }
    handSwing -= handSwingPlus;
    // Foot Animation
    if (footSwing > 20){
        footSwingPlus = 2;
    }
    
    if (footSwing <= -45){
        footSwingPlus = -2;
    }
    footSwing -= footSwingPlus;
    stickX += 1;
    
    popStyle();
    };
var tree = function(x, y, s){
    pushMatrix();
    translate(x, y);
    scale(s);
    // Trunk
    fill(171, 48, 48);
    rect(0, 0, 30, 100);
    // Top
    fill(0, 173, 52);
    triangle(-20, 0, 50, 0, 10, -100);
    popMatrix();
    };
var textX2 = 0;
var subtitleBox = function(x, y, w, h, t){
    textX2 += 0.1;
    noStroke();
    // Subtitle Box
fill(0, 0, 0, 130);
rect(x, y, w, h);
// Text
fill(255, 255, 255);
textSize(20);
text(t.substring(0, textX2), x + 10, y + 20);

};
var fireX = 10;
var fire = function(x, y, s){
    // Fire
    pushMatrix();
    noStroke();
    translate(x, y);
    scale(s);
    fill(255, 64, 64);
    triangle(fireX, 0, 0, 20, 20, 20);
    fill(255, 136, 0);
    triangle(fireX, 5, 5, 20, 15, 20);
    fill(255, 230, 0);
    triangle(fireX, 10, 15, 20, 10, 20);
    fireX += 0.5;
    if (fireX >= 15){
        fireX = 5;
    }
    popMatrix();};
var stickMan = function(x, y, scene, color, r, g, b, t){ 
// Stick Man
noFill();
// Coloring
switch (color){
    case "black":
    stroke(0);
    break;
    case "white":
    stroke(255, 255, 255);
    break;
    case "red":
    stroke(255, 0, 0);
    break;
    case "blue":
    stroke(0, 0, 255);
    break;
    case "green":
    stroke(0, 255, 0);
    break;
    case "blue-green":
    stroke(0, 255, 255);
    break;
    case "custom":
    stroke(r, g, b, t);
    break;
}

strokeWeight(5);
pushMatrix();
translate(x, y);
switch (scene){
    case 1:{
// Head
ellipse(0, 0, 30, 30);
// Back, Which is 50 pixels down
line(0, 15, 0, 50);
// Right-hand Leg 30 pixels down, 20 pixels right
line(20, 80, 0, 50);
// Left-hand Leg 30 pixels down, 20 pixels left
line(-20, 80, 0, 50);
// Right-hand Hand 20 pixels down, 30 right
line(30, 40, 0, 20);
// Left-hand Hand 20 pixels down, 30 left
line(-30, 40, 0, 20);
popMatrix();}
break;
    case 2:
// Head
ellipse(0, 0, 30, 30);
// Back, Which is 50 pixels down
line(0, 15, 0, 50);
// Right-hand Leg 30 pixels down, 20 pixels right
line(20, 80, 0, 50);
// Left-hand Leg 30 pixels down, 20 pixels left
line(-20, 80, 0, 50);
// Right-Hand Hand 0 pixels down, 30 right
line(30, 20, 0, 20);
// Left-hand Hand 20 pixels down, 30 left
line(-30, 40, 0, 20);
popMatrix();
break;
case 3:
// Head
ellipse(0, 0, 30, 30);
// Back, Which is 50 pixels down
line(0, 15, 0, 50);
// Right-hand Leg 30 pixels down, 20 pixels right
line(20, 80, 0, 50);
// Left-hand Leg 30 pixels down, 20 pixels left
line(-20, 80, 0, 50);
// Right-Hand Hand 20 pixels down, 30 right
line(30, 40, 0, 20);
// Left-hand Hand 0 pixels down, 30 left
line(-30, 20, 0, 20);
popMatrix();
break;
case 4:
// Head
ellipse(0, 0, 30, 30);
// Back, Which is 50 pixels down
line(0, 15, 0, 50);
// Right-hand Leg 30 pixels down, 20 pixels right
line(20, 80, 0, 50);
// Left-hand Leg 30 pixels down, 20 pixels left
line(-20, 80, 0, 50);
// Right-Hand Hand 20 pixels down, 30 right
line(30, 20, 0, 20);
// Left-hand Hand 0 pixels down, 30 left
line(-30, 20, 0, 20);
popMatrix();
break;
case 5:
// Head
ellipse(0, 0, 30, 30);
// Back, Which is 50 pixels down
line(0, 15, 0, 50);
// Right-hand Leg 30 pixels down, 20 pixels right
line(20, 80, 0, 50);
// Left-hand Leg 30 pixels down, 20 pixels left
line(-20, 80, 0, 50);
// Right-Hand Hand 15 pixels down, 30 right
line(30, 15, 0, 20);
// Left-hand Hand 0 pixels down, 30 left
line(-30, 20, 0, 20);
popMatrix();
break;
}
};
noStroke();    
textFont(createFont("Roboto Medium"));
// Draw Function
draw = function() {
mouseReleased = function(){
thumbnail = false;
};
    if (thumbnail === true){
        // Background
        background(0, 200, 255);
        noStroke();
       // Title
       fill(0, 0, 0);
       textSize(100);
       var t = createFont("bauhaus 93");
       textFont(t);
       text("I WAS....\nMy Life Story", 5, 100);
       // Grass
       fill(47, 255, 0);
       rect(0, 300, 600, 300);
       tree(50, 375, 1);
       // Blue Leaf
       image(getImage("avatars/leaf-blue"), 435, 160, 100, 100);
       // Fire
       fire(181, 496, 3);
       // Amongi
       bean(255, 107, 20, 240, 309);
       bean1(294, 436, 1, 89, 20, 200);
       // Stickman
       stickMan(140, 400, 2, 'black');
       // Sword
       sword(577, 556, 0.5, 18);
       // Multzinity Logo
       pushMatrix();
       // Stelly
       stelly(475, 325, 1);
       // Click
       textSize(20);
       text("Click to Continue", 225, 575);
translate(-83, 124);
scale(1);
popMatrix();


    }
    if (thumbnail === false){
    // timer goes tick
    if (paused === false){
    time += timePlus;}
    // Original scene
    background(255, 255, 255);
    // Text
    fill(0, 0, 0);
    textSize(20);
    text("This Video is the story of my life on KA, starting from 8 years ago, \n                     and ending when I release this video.".substring(0, textX), 10, 300);
    textX += 0.3;
    if (mouseIsPressed){
        timePlus = 1;
    }
    // Logo
    if (time >= -500 && time <= 0){}
    if (time >= 0 && time <= 400){
        // Background
        background(255, 255, 255);
        pushMatrix();
        scale(4);
        translate(-212.5, -212.5);
       // M
noStroke();
colorTurn -= 3;
fill(255 + colorTurn, 0 + colorTurn, 0 + colorTurn);
rect(250, 250, 40, 10);
fill(0 + colorTurn, 255 + colorTurn, 0 + colorTurn);
rect(290, 250, 40, 10);
fill(0 + colorTurn, 0 + colorTurn, 255 + colorTurn);
rect(250, 260, 10, 40);
fill(255 + colorTurn, 255 + colorTurn, 0 + colorTurn);
rect(285, 260, 10, 40);
fill(0 + colorTurn, 255 + colorTurn, 255 + colorTurn);
rect(320, 260, 10, 40);
// Infinity
noFill();
stroke(0, 0, 0);
strokeWeight(3);
arc(272.5, 235, 32.5, 20, 0, 0 + infTurn);
arc(307.5, 235, 32.5, 20, 0, 0 + infTurn);
infTurn += 9;
// Text
textEnlarge += 0.5;
if (textEnlarge >= 10){
    textEnlarge -= 0.5;
}
fill(0, 0, 0);
textSize(10 + textEnlarge);
text("Multzinity", 248, 315);
popMatrix();
    }
    if (time >= 400 && time <= 1100){ 
    // Background
    background(0, 200, 255);
    noStroke();
     // Clouds
    fill(255, 255, 255);
    ellipse(120, 50, 200, 40);
    ellipse(290, 115, 100, 20);
    // Grass
    fill(0, 255, 26);
    rect(0, 200, width, height);
    // Trees
    tree(429, 151, 1);
    // Stickman
    stickManWalking(0, 200);
    // More trees
    tree(200, 215, 1.5);
    // People
    image(getImage("avatars/avatar-team"), 100, 300);
    stickMan(100, 250, 3, 'black');
    stickMan(350, 200, 5, 'red');
    stickMan(450, 300, 1, 'blue');
    stickMan(250, 500, 2, 'blue-green');
    stickMan(150, 450, 4, 'red');
    // Subtitle
    subtitleBox(55, 500, 500, 30, "Were you there during the golden age of KA(2015-16)?");
    }
    if (time >= 1100 && time <= 1400){
        background(255, 255, 255);
        noStroke();
textSize(100);
fill(0, 0, 0, iWas1);
text("I was", 190, 300);
iWas1--;
    } // I was
    if (time >= 1400 && time <= 2000){ 
        pushMatrix();
        scale(0.5);
        translate(20, 20);
    // Background
    background(255, 255, 255);
    noStroke();
     // Clouds
    fill(255, 255, 255);
    ellipse(120, 50, 200, 40);
    ellipse(290, 115, 100, 20);
    // Grass
    fill(0, 255, 26);
    rect(0, 200, width, 100000000, height);
    // Trees
    tree(429, 151, 1);
    // More trees
    tree(200, 215, 1.5);
    // People
    image(getImage("avatars/avatar-team"), 100, 300);
    stickMan(100, 250, 3, 'black');
    stickMan(350, 200, 5, 'red');
    stickMan(450, 300, 1, 'blue');
    stickMan(250, 500, 2, 'blue-green');
    stickMan(150, 450, 4, 'red');
    popMatrix();
    // Subtitle
    subtitleBox(55, 500, 500, 30, "I saw it from a distance because I had a child account.");
    }
    if (time >= 2000 && time <= 2500){ 
        pushMatrix();
        scale(0.1);
        translate(1849, 20);
    // Background
    background(255, 255, 255);
    noStroke();
     // Clouds
    fill(255, 255, 255);
    ellipse(120, 50, 200, 40);
    ellipse(290, 115, 100, 20);
    // Grass
    fill(0, 255, 26);
    rect(0, 200, width, 1000, height);
    // Trees
    tree(429, 151, 1);
    // More trees
    tree(200, 215, 1.5);
    // People
    image(getImage("avatars/avatar-team"), 100, 300);
    stickMan(100, 250, 3, 'black');
    stickMan(350, 200, 5, 'red');
    stickMan(450, 300, 1, 'blue');
    stickMan(250, 500, 2, 'blue-green');
    stickMan(150, 450, 4, 'red');
    popMatrix();
    // Subtitle
    subtitleBox(55, 500, 500, 30, "I always dreamed of being there.");
    }
    if (time >= 2500 && time <= 2800){ 
        pushMatrix();
        scale(0.1);
        translate(1849, 20);
    // Background
    background(255, 255, 255);
    noStroke();
     // Clouds
    fill(255, 255, 255);
    ellipse(120, 50, 200, 40);
    ellipse(290, 115, 100, 20);
    // Grass
    fill(0, 255, 26);
    rect(0, 200, width, 1000, height);
    // Trees
    tree(429, 151, 1);
    // More trees
    tree(200, 215, 1.5);
    // People
    image(getImage("avatars/avatar-team"), 100, 300);
    stickMan(100, 250, 3, 'black');
    stickMan(350, 200, 5, 'red');
    stickMan(450, 300, 1, 'blue');
    stickMan(250, 500, 2, 'blue-green');
    stickMan(150, 450, 4, 'red');
    popMatrix();
    // Subtitle
    subtitleBox(55, 500, 500, 30, "Until One day...");
    }
    if (time >= 2800 && time <= 3100){
        background(255, 255, 255);
        noStroke();
textSize(100);
fill(0, 0, 0, iWas2);
text("I was", 190, 300);
iWas2--;
    } // I was
    if (time >= 3100 && time <= 3500){
        background(255, 255, 255);
        noStroke();
        stickMan(300, 300, 1, 'black');
        for (var i1 = 0; i1 < 600; i1 += 60){
        for(var i = 0; i < 600; i += 100){
stickMan(0 + i1, 0 + i, 1, 'black');}
}
subtitleBox(200, 550, 200, 30, "I made a team, until");
    } 
    if (time >= 3500 && time <= 4000){
        background(255, 255, 255);
        noStroke();
        stickMan(300, 300, 1, 'black');
    
textSize(100);
fill(0, 0, 0, iWas3);
text("They all Left", 20, 200);
iWas3--;
    } 
    if (time >= 4000 && time <= 4500){
        background(255, 255, 255);
        noStroke();
        stickMan(300, 300, 1, 'black');
    
textSize(100);
fill(255, 255, 255, iWas4);
rect(0, 0, 600, 600);
iWas4++;
fill(0, 0, 0, iWas5);
text("And I did, too", 5, 200);
iWas5--;
    } 
    if (time >= 4500 && time <= 5000){
        background(255, 255, 255);
        noStroke();
    
textSize(35);
fill(255, 255, 255);
fill(0, 0, 0);
text("I left and made a Youtube channel\ncalled Multzinity ", 5, 200);
 // Background
      
        pushMatrix();
        scale(2);
        translate(-150, -50);
       // M
noStroke();
colorTurn -= 3;
fill(255 + colorTurn, 0 + colorTurn, 0 + colorTurn);
rect(250, 250, 40, 10);
fill(0 + colorTurn, 255 + colorTurn, 0 + colorTurn);
rect(290, 250, 40, 10);
fill(0 + colorTurn, 0 + colorTurn, 255 + colorTurn);
rect(250, 260, 10, 40);
fill(255 + colorTurn, 255 + colorTurn, 0 + colorTurn);
rect(285, 260, 10, 40);
fill(0 + colorTurn, 255 + colorTurn, 255 + colorTurn);
rect(320, 260, 10, 40);
// Infinity
noFill();
stroke(0, 0, 0);
strokeWeight(3);
arc(272.5, 235, 32.5, 20, 0, 0 + infTurn);
arc(307.5, 235, 32.5, 20, 0, 0 + infTurn);
infTurn += 9;
// Text
textEnlarge += 0.5;
if (textEnlarge >= 10){
    textEnlarge -= 0.5;
}
fill(0, 0, 0);
textSize(10 + textEnlarge);
text("Multzinity", 248, 315);
popMatrix();
    
    }
    if (time >= 5000 && time <= 5500){
        background(255, 255, 255);
        noStroke();
    
textSize(35);
fill(255, 255, 255);
fill(0, 0, 0);
text("To Fix my mistake, I'm making a team\nwith my friends Obsta07 and\n1001Programmer1001.", 5, 200);
    } 
    if (time >= 5500 && time <= 6000){
        background(255, 255, 255);
        noStroke();
    
textSize(35);
fill(255, 255, 255);
fill(0, 0, 0);
text("Subscribe to get details on it soon.", 5, 200);
    } 

}
};
} // Code