/**Started 10/6/22 
 Finished 10/9/22
 Released 10/12/22
Did you notice that oh-noes is keep on not working?
Sub or you will explode!
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// Variables and Setup
size(400, 400, P3D); // Hahaha 3D
// Time Vars
var time = 1900;
var timePlus = 1;
var framerRate = 100; // Speed
var paused = false; // If you want to pause it
var thumbnail = false;
frameRate(framerRate);
// Scope Vars for second scene
var scopeZone = 0;
var scopeZonePlus = 1;
var scopeY = 0;
var scopeYPlus = 1;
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
var stickMan = function(x, y, scene, color, face, r, g, b, t){ 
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
switch (face){
    case "smile":
        point(-5, -5);
        point(5, -5);
        arc(0, 5, 10, 5, 0, 180);
        break;
        case "frown":
        point(-5, -5);
        point(5, -5);
        arc(0, 5, 10, -5, 0, 180);
        break;
        case "blank":
        point(-5, -5);
        point(5, -5);
        line(-5, 5, 5, 5);
        break;
}
switch (scene){
    case 1:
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
popMatrix();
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
        stickMan(50, 50, 2, "black", "frown");
        
       
// Title
fill(0, 0, 0);
textSize(20);
text("ANIMATION STATION EPISODE #2:\n           The Beginning Part 2\n\n\n\n\n\n\n\n\n Click to Begin!", 20, 20);
fill(255, 0, 0);
text("***SOUND WARNING***", 170, 400);
    }
    if (thumbnail === false){
    // timer goes tick
    if (paused === false){
    time += timePlus;}
 

    if (mouseIsPressed){
        timePlus = 1;
    }
    // Logo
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
    if (time >= 400 && time <= 800){ 
        noStroke();
    // Background
    background(0, 200, 255);
    // Back
    fill(201, 201, 201);
    rect(height/4, width/2, height/2, width/2);
    // Roof 
    triangle(75, 200, 325, 200, 200, 75);
    // Logo
    // Back
    fill(0, 106, 255);
    rect(100, 200, 200, 50);
    // Text
    fill(255, 255, 0);
    textSize(30);
    text("Codemart", 100, 240);
    // Logo
    stroke(255, 255, 0);
    line(270, 210, 270, 220);
    line(270, 230, 270, 240);
    line(250, 225, 260, 225);
    line(290, 225, 280, 225);
    // Doors
    noStroke();
    fill(255, 255, 255);
    rect(150, 300, 100, 100);
    // Line
    strokeWeight(1);
    stroke(0, 0, 0);
    line(200, 300, 200, 400);
    // Handles
    line(210, 340, 210, 360);
    line(190, 340, 190, 360);
    }
    if (time >= 800 && time <= 1800){ 
        noStroke();
    // Background
    background(0, 200, 255);
    // Back
    fill(201, 201, 201);
    rect(height/4, width/2, height/2, width/2);
    // Roof 
    triangle(75, 200, 325, 200, 200, 75);
    // Logo
    // Back
    fill(0, 106, 255);
    rect(100, 200, 200, 50);
    // Text
    fill(255, 255, 0);
    textSize(30);
    text("Codemart", 100, 240);
    // Logo
    strokeWeight(2);
    stroke(255, 255, 0);
    line(270, 210, 270, 220);
    line(270, 230, 270, 240);
    line(250, 225, 260, 225);
    line(290, 225, 280, 225);
    // Doors
    noStroke();
    fill(255, 255, 255);
    rect(150, 300, 100, 100);
    // Line
    stroke(0, 0, 0);
    line(200, 300, 200, 400);
    // Handles
    line(210, 340, 210, 360);
    line(190, 340, 190, 360);
    // Circle 
    noFill();
    strokeWeight(400);
    ellipse(width/2, height/2 + scopeY, 1000 - scopeZone, 1000 - scopeZone);
    scopeZone += scopeZonePlus;
    if (scopeZone >= 500){
        scopeZonePlus = 0;
        scopeY += scopeYPlus;
    }
    if (scopeY >= 150){
        scopeYPlus = 0;
    }
    }
    if (time >= 1800 && time <= 2400){ 
        noStroke();
    // Background
    background(0, 200, 255);
    // Back
    fill(201, 201, 201);
    rect(height/4, width/2, height/2, width/2);
    // Roof 
    triangle(75, 200, 325, 200, 200, 75);
    // Logo
    // Back
    fill(0, 106, 255);
    rect(100, 200, 200, 50);
    // Text
    fill(255, 255, 0);
    textSize(30);
    text("Codemart", 100, 240);
    // Logo
    strokeWeight(2);
    stroke(255, 255, 0);
    line(270, 210, 270, 220);
    line(270, 230, 270, 240);
    line(250, 225, 260, 225);
    line(290, 225, 280, 225);
    // Doors
    noStroke();
    fill(255, 255, 255);
    rect(150, 300, 100, 100);
    // Line
    stroke(0, 0, 0);
    line(200, 300, 200, 400);
    // Handles
    line(210, 340, 210, 360);
    line(190, 340, 190, 360);
    // Circle 
    noFill();
    strokeWeight(400);
    ellipse(width/2, height/2 + scopeY, 1000 - scopeZone, 1000 - scopeZone);
    scopeZone += scopeZonePlus;
    if (scopeZone >= 500){
        scopeZonePlus = 0;
        scopeY += scopeYPlus;
    }
    if (scopeY >= 150){
        scopeYPlus = 0;
    }
    }
   
    
    }
};


// Longest Program Yet!!