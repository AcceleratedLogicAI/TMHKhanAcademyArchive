/**Started 10/6/22 
 Finished 10/9/22
 Released 10/12/22
Did you notice that oh-noes is keep on not working?
Sub or you will explode!
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// Variables and Setup
size(400, 400, P3D); // Hahaha 3D
var handSwing = 10;
var handSwingPlus = 0;
var footSwing = 100;
var footSwingPlus = 0;
var stickX = 0;
var grenadeY = -160;
var explosionV = 0;
var time = -1;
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
        background(255, 255, 255);
        // Stickman
        stickMan(300, 200, 1, "black");
        // Eyes
        point(295, 195);
        point(305, 195);
        // Mouth
        line(295, 205, 305, 205);
        /**Stick Bond**/ 
    pushMatrix();
    pushStyle();
    translate(200, 300);
    fill(255, 0, 0);
    stroke(0, 0, 0);
    strokeWeight(3);
    // Parachute
    line(0, 20, 25, -50);
    line(0, 20, -25, -50);
    arc(0, -50, 50, 50, 180, 360);
    // Head
    ellipse(0, 0, 30, 30);
    // Hair
    line(-10, -10, -10, -20);
    line(0, -15, 0, -25);
    line(10, -10, 10, -20);
    // Eyes
    point(7.5, -2.5);
    point(-7.5, -2.5);
    // Mouth
    line(-5, 10, 5, 10);
    // Body
    line(0, 15, 0, 50);
    // Feet
    line(7.5, 80, 0, 50);
    line(-7.5, 80, 0, 50);
    // Hands
    line(0, 15, 10, 40);
    line(0, 15, -10, 40);
    popStyle();
    popMatrix();
    // FIRE!!!!
    fire(20, 200, 2);
fire(200, 150, 2);
// Title
fill(0, 0, 0);
textSize(20);
text("ANIMATION STATION EPISODE #1:\n           The Beginning Part 1\n\n\n\n\n\n\n\n\n Click to Begin!", 20, 20);
fill(255, 0, 0);
text("***SOUND WARNING***", 170, 400);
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
    text("This Video Contains Sound. If you don't \nwant it, mute your computer \n\n\n\n\n\n                    Click to Continue".substring(0, textX), 20, 20);
    textX += 0.3;
    if (mouseIsPressed){
        timePlus = 1;
    }
    // Logo
    if (time >= -400 && time <= 0){}
    if (time >= 0 && time <= 400){
        // Background
        background(255, 255, 255);
        // Head
        noFill();
        stroke(0, 0, 0);
        strokeWeight(5);
        ellipse(100, 200, 50, 50);
        // Eyes
        point(100, 185);
    point(110, 185);
    // Mouth
    arc(100, 200, 20, 20, 0, 180);
    // Body
    line(100, 225, 100, 300);
    // Hands starting with left-hand
    line(100, 260, 75, 240); 
    line(100, 260, 150, 210);
    // Legs
    line(75, 350, 100, 300);
    line(125, 350, 100, 300);
    // Text
    fill(0, 0, 0);
    textSize(100);
    text("TMH", 100, 180);
    noStroke();
    }
    if (time >= 400 && time <= 1000){ 
    // Background
    background(0, 200, 255);
     // Clouds
    fill(255, 255, 255);
    ellipse(120, 50, 200, 40);
    ellipse(290, 115, 100, 20);
    // Grass
    fill(0, 255, 26);
    rect(0, 200, width, height);
    // Trees
    tree(100, 151, 1);
    // Stickman
    stickManWalking(0, 200);
    // More trees
    tree(200, 151, 1.5);
    }
    if (time >= 1000 && time <= 1400){
        noStroke();
        // Background
    background(0, 200, 255);
    // Clouds
    fill(255, 255, 255);
    ellipse(110, 50, 200, 40);
    ellipse(280, 115, 100, 20);
    // Grass
    fill(0, 255, 26);
    rect(0, 200, width, height);
    // Stickman
    noFill();
    stroke(0, 0, 0);
    strokeWeight(3);
    ellipse(20, 200, 20, 20);
    // Eye
    point(25, 200);
// Mouth
line(25, 205, 20, 205);
// Body
line(20, 210, 20, 240);
// Hands
line(20, 210, 30, 230);
// Feet
line(20, 240, 25, 260);
line(20, 240, 15, 260);

// Gun Guy
ellipse(200, 200, 20, 20);
// Eye
strokeWeight(2.75);
point(195, 200);
strokeWeight(3);
point(200, 200);
// Body
line(200, 210, 200, 250);
// Hand
line(200, 220, 180, 220);
// Feet
line(190, 270, 200, 250);
line(200, 270, 200, 250);
// Mask
fill(255, 255, 255);
triangle(210, 202.5, 190, 202.5, 195, 220);
line(195, 202.5, 195, 220);
// Gun
fill(0, 0, 0);
rect(180, 215, 5, 10);
rect(180, 215, -15, 5);
    }
    if (time >= 1400 && time <= 1600){
        noStroke();
        // Background
    background(0, 200, 255);
    // Clouds
    fill(255, 255, 255);
    ellipse(110, 50, 200, 40);
    ellipse(280, 115, 100, 20);
    // Grass
    fill(0, 255, 26);
    rect(0, 200, width, height);
    // Stickman
    noFill();
    stroke(0, 0, 0);
    strokeWeight(3);
    ellipse(20, 200, 20, 20);
    // Eye
    point(25, 200);
// Mouth
line(25, 205, 20, 205);
// Body
line(20, 210, 20, 240);
// Hands
line(20, 210, 30, 230);
// Feet
line(20, 240, 25, 260);
line(20, 240, 15, 260);

// Gun Guy
ellipse(200, 200, 20, 20);
// Eye
strokeWeight(2.75);
point(195, 200);
strokeWeight(3);
point(200, 200);
// Body
line(200, 210, 200, 250);
// Hand
line(200, 220, 180, 220);
// Feet
line(190, 270, 200, 250);
line(200, 270, 200, 250);
// Mask
fill(255, 255, 255);
triangle(210, 202.5, 190, 202.5, 195, 220);
line(195, 202.5, 195, 220);
// Gun
noStroke();
fill(0, 0, 0);
rect(180, 215, 5, 10);
rect(180, 215, -15, 5);
// Subtitle Box
fill(0, 0, 0, 130);
rect(100, 300, 200, 30);
// Text
fill(255, 255, 255);
textSize(20);
text("Put your hands up!", 110, 320);
    }
    if (time >= 1600 && time <= 1800){
        noStroke();
        // Background
    background(0, 200, 255);
    // Clouds
    fill(255, 255, 255);
    ellipse(110, 50, 200, 40);
    ellipse(280, 115, 100, 20);
    // Grass
    fill(0, 255, 26);
    rect(0, 200, width, height);
    // Stickman
    noFill();
    stroke(0, 0, 0);
    strokeWeight(3);
    ellipse(20, 200, 20, 20);
    // Eye
    point(25, 200);
// Mouth
line(25, 205, 20, 205);
// Body
line(20, 210, 20, 240);
// Hands
line(20, 210, 20, 180);
// Feet
line(20, 240, 25, 260);
line(20, 240, 15, 260);

// Gun Guy
ellipse(200, 200, 20, 20);
// Eye
strokeWeight(2.75);
point(195, 200);
strokeWeight(3);
point(200, 200);
// Body
line(200, 210, 200, 250);
// Hand
line(200, 220, 180, 220);
// Feet
line(190, 270, 200, 250);
line(200, 270, 200, 250);
// Mask
fill(255, 255, 255);
triangle(210, 202.5, 190, 202.5, 195, 220);
line(195, 202.5, 195, 220);
// Gun
noStroke();
fill(0, 0, 0);
rect(180, 215, 5, 10);
rect(180, 215, -15, 5);
// Subtitle Box
fill(0, 0, 0, 130);
rect(100, 300, 200, 30);
// Text
fill(255, 255, 255);
textSize(20);
text("[Stickman] On it!", 110, 320);
    }
    if (time >= 1800 && time <= 2200){
        noStroke();
        // Background
    background(0, 200, 255);
    // Clouds
    fill(255, 255, 255);
    ellipse(110, 50, 200, 40);
    ellipse(280, 115, 100, 20);
    // Grass
    fill(0, 255, 26);
    rect(0, 200, width, height);
    // Stickman
    noFill();
    stroke(0, 0, 0);
    strokeWeight(3);
    ellipse(20, 200, 20, 20);
    // Eye
    point(25, 200);
// Mouth
line(25, 205, 20, 205);
// Body
line(20, 210, 20, 240);
// Hands
line(20, 210, 20, 180);
// Feet
line(20, 240, 25, 260);
line(20, 240, 15, 260);

// Gun Guy
ellipse(200, 200, 20, 20);
// Eye
strokeWeight(2.75);
point(195, 200);
strokeWeight(3);
point(200, 200);
// Body
line(200, 210, 200, 250);
// Hand
line(200, 220, 180, 220);
// Feet
line(190, 270, 200, 250);
line(200, 270, 200, 250);
// Mask
fill(255, 255, 255);
triangle(210, 202.5, 190, 202.5, 195, 220);
line(195, 202.5, 195, 220);
// Gun
noStroke();
fill(0, 0, 0);
rect(180, 215, 5, 10);
rect(180, 215, -10, 5);
// Grenade
fill(0, 130, 39);
ellipse(200, grenadeY + 95, 10, 10);
fill(79, 79, 79);
rect(197.5, grenadeY + 87.5, 2.5, 5);

grenadeY += 0.98;
if (grenadeY >= 200){
    grenadeY -= 2;
    playSound(getSound("rpg/hit-splat"));
}
// Subtitle Box
fill(0, 0, 0, 130);
rect(100, 300, 200, 30);
// Text
fill(255, 255, 255);
textSize(20);
text("[Gun Guy] Huh!?!", 110, 320);
    }
    if (time >= 2200 && time <= 2500){
        
        noStroke();
        // Background
    background(0, 200, 255);
    // Clouds
    fill(255, 255, 255);
    ellipse(110, 50, 200, 40);
    ellipse(280, 115, 100, 20);
    // Grass
    fill(0, 255, 26);
    rect(0, 200, width, height);
    // Stickman
    noFill();
    stroke(0, 0, 0);
    strokeWeight(3);
    ellipse(20, 200, 20, 20);
    // Eye
    point(25, 200);
// Mouth
line(25, 205, 20, 205);
// Body
line(20, 210, 20, 240);
// Hands
line(20, 210, 20, 180);
// Feet
line(20, 240, 25, 260);
line(20, 240, 15, 260);

// Gun Guy
ellipse(200, 200, 20, 20);
// Eye
strokeWeight(2.75);
point(195, 200);
strokeWeight(3);
point(200, 200);
// Body
line(200, 210, 200, 250);
// Hand
line(200, 220, 180, 220);
// Feet
line(190, 270, 200, 250);
line(200, 270, 200, 250);
// Mask
fill(255, 255, 255);
triangle(210, 202.5, 190, 202.5, 195, 220);
line(195, 202.5, 195, 220);
// Gun
noStroke();
fill(0, 0, 0);
rect(180, 215, 5, 10);
rect(180, 215, -10, 5);
// Explosion
fill(255, 128, 0);
ellipse(200, 300, explosionV, explosionV);
explosionV++;
if (explosionV >= 250){
    explosionV -= 2;
    playSound(getSound("rpg/giant-no"));
    playSound(getSound("retro/hit2"));
    playSound(getSound("retro/boom2"));
}
// Subtitle Box
fill(0, 0, 0, 130);
rect(100, 300, 200, 30);
// Text
fill(255, 255, 255);
textSize(20);
text("[Gun Guy] NOOOO", 110, 320);
    }
    if (time >= 2200 && time <= 2500){
        
        noStroke();
        // Background
    background(0, 200, 255);
    // Clouds
    fill(255, 255, 255);
    ellipse(110, 50, 200, 40);
    ellipse(280, 115, 100, 20);
    // Grass
    fill(0, 255, 26);
    rect(0, 200, width, height);
    // Stickman
    noFill();
    stroke(0, 0, 0);
    strokeWeight(3);
    ellipse(20, 200, 20, 20);
    // Eye
    point(25, 200);
// Mouth
line(25, 205, 20, 205);
// Body
line(20, 210, 20, 240);
// Hands
line(20, 210, 20, 180);
// Feet
line(20, 240, 25, 260);
line(20, 240, 15, 260);

// Gun Guy
ellipse(200, 200, 20, 20);
// Eye
strokeWeight(2.75);
point(195, 200);
strokeWeight(3);
point(200, 200);
// Body
line(200, 210, 200, 250);
// Hand
line(200, 220, 180, 220);
// Feet
line(190, 270, 200, 250);
line(200, 270, 200, 250);
// Mask
fill(255, 255, 255);
triangle(210, 202.5, 190, 202.5, 195, 220);
line(195, 202.5, 195, 220);
// Gun
noStroke();
fill(0, 0, 0);
rect(180, 215, 5, 10);
rect(180, 215, -10, 5);
// Explosion
fill(255, 128, 0);
ellipse(200, 300, explosionV, explosionV);
explosionV++;
if (explosionV >= 250){
    explosionV -= 2;
    playSound(getSound("rpg/giant-no"));
    playSound(getSound("retro/hit2"));
    playSound(getSound("retro/boom2"));
}
// Subtitle Box
fill(0, 0, 0, 130);
rect(100, 300, 200, 30);
// Text
fill(255, 255, 255);
textSize(20);
text("[Gun Guy] NOOOO", 110, 320);
    }
    if (time >= 2500 && time <= 3000){
        // Background
    background(0, 200, 255);
    // Head
    noFill();
    strokeWeight(5);
    stroke(0, 0, 0);
    ellipse(200, 200, 250, 250);
    // Mouth
    line(250, 275, 150, 275);
    // Eyes
    noStroke();
    fill(0, 0, 0);
    ellipse(280, 175, 40, 30 - eyeSlit);
    ellipse(120, 175, 40, 30 - eyeSlit);
    eyeSlit += 0.2;
    if (eyeSlit >= 25){
    eyeSlit -= 0.3;
    } 
    
    // Border
    rect(0, 0, width, height/2 - 100);
    rect(0, 300, width, height/2 - 100);
    // Subtitle
    subtitleBox(100, 350, 230, 30, "[Stickman] Who are you?");
    
    }
    if (time >= 3000 && time <= 4000){
        // Background
    background(0, 200, 255);
    // Grass
    fill(0, 255, 26);
    rect(0, 200, width, height);
    // Clouds
    fill(255, 255, 255);
    ellipse(20, 100, 200, 20);
    ellipse(300, 10, 100, 10);
    // Crater
    fill(105, 77, 77);
    arc(200, 200, 200, 150, 0, 180); 
    // Fires
    fire(230, 240, 1);
    fire(200, 200, 1.25);
    fire(150, 220, 0.75);
    fire(120, 220, 0.5);
    /**Stick Bond**/ 
    pushMatrix();
    pushStyle();
    translate(200, parachuteY);
    fill(255, 0, 0);
    stroke(20, 20, 20);
    strokeWeight(3);
    // Parachute
    line(0, 20, 25, -50);
    line(0, 20, -25, -50);
    arc(0, -50, 50, 50, 180, 360);
    // Head
    ellipse(0, 0, 30, 30);
    // Hair
    line(-10, -10, -10, -20);
    line(0, -15, 0, -25);
    line(10, -10, 10, -20);
    // Eyes
    point(7.5, -2.5);
    point(-7.5, -2.5);
    // Mouth
    line(-5, 10, 5, 10);
    // Body
    line(0, 15, 0, 50);
    // Feet
    line(7.5, 80, 0, 50);
    line(-7.5, 80, 0, 50);
    // Hands
    line(0, 15, 10, 40);
    line(0, 15, -10, 40);
    popStyle();
    popMatrix();
    // Subtitle
    subtitleBox(100, 350, 200, 30, "TO BE CONTINUED...");
    parachuteY += 0.5;
    }
    
    }
};


// Longest Program Yet!!