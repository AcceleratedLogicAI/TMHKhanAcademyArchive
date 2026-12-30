// Variables, Functions, and Setup
size(400, 400, P2D);
frameRate(100);
textFont(createFont("Google Sans"));
var scene = "main";
var frame = 1;
var Nbtn = function(btn1x, btn1y, btn1w, btn1h, sceno, yourText, sizeText, r, g, b, tr, tg, tb){
    noStroke();
    fill(r, g, b);
    rect(btn1x, btn1y, btn1w, btn1h);
    
    if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
scene = sceno;   
}
// Text
textSize(sizeText);
fill(tr, tg, tb);
text(yourText, btn1x, btn1y + 50);
};
var twoEyed = function(x, y){
pushMatrix();
translate(x, y);
noStroke();
// Body
fill(238, 255, 0);
rect(20, 20, 40, 70, 20);
// Hands
rect(55, 50, 20, 10, 20);
rect(5, 50, 20, 10, 20);
fill(0, 0, 0);
rect(70, 50, 5, 10, 20);
rect(5, 50, 5, 10, 20);
// Goggles
fill(255, 255, 255);
strokeWeight(4);
stroke(130, 130, 130);
ellipse(30, 40, 15, 15);
ellipse(50, 40, 15, 15);
noStroke();
fill(0, 0, 0);
ellipse(30, 40, 5, 5);
ellipse(50, 40, 5, 5);
// Feet
fill(0, 225, 255);
rect(20, 80, 15, 20, 20);
rect(45, 80, 15, 20, 20);
// Suspenders
rect(20, 70, 40, 20);
stroke(0, 225, 255);
strokeWeight(6);
line(30, 70, 25, 55);
line(50, 70, 55, 55);
popMatrix();
};
var SimpleStickMan = function(x, y, scene, color, r, g, b, t){ 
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
    case "yellow":
    stroke(255, 221, 0);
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
}
};
var t = 6000;
// Logo
var point1x = 0;
var point1y = 10;
var point2x = 10;
var point2y = 20;
draw = function() {
    if (scene === "main"){
        // Background
        background(255, 255, 255);
    // Title
        fill(0, 0, 0);
    textSize(30);
    text("Animation Station Ep. 1\n            Hi-Quality", 40, 40);
    // Play Button
    Nbtn(150, 200, 100, 100, 2, "", 0, 245, 238, 0, 0, 0, 0);
    // Triangle
    fill(0, 0, 0);
    triangle(225, 250, 175, 285, 175, 215);
    // Hat Stickman
    pushMatrix();
    translate(100, 100);
    scale(1);
    noFill();
    stroke(0, 0, 0);
    strokeWeight(2);
    // Head
    ellipse(0, 0, 25, 30);
    // Body
    line(0, 15, 0, 75);
    // Left-Hand Left
    line(-10, 125, 0, 75);
    line(10, 125, 0, 75);
    // Left-Hand Hand
    line(0, 25, -15, 50);
    line(-20, 65, -15, 50);
    // Right-Hand Hand
    line(0, 25, 15, 50);
    line(20, 65, 15, 50);
    // Eyes
    point(-5, -5);
    point(5, -5);
    // Mouth
    arc(0, 5, 10, 10, 0, 180);
    // Hat
    fill(255, 0, 0);
    arc(0, -10, 20, -15, 0, 180);
    stroke(255, 0, 0);
    line(0, -12.5, 25, -12.5);
    popMatrix();
    }
    if (scene === 2){
        // Tick Tick
        t++;
        // Frame One
        if (t >= 0 && t <= 1000){
             // Background
    background(255, 255, 255);
    stroke(0, 0, 0);
    // Line
  strokeWeight(5);
  line(point1x, point1y, point2x, point2y);
  // Point2 stuff
  point2y = point2y + 1.1;
  point1y++;
  if (point2y >= 350){
  point2y = 350;

  } 
    if (point1y >= 350){
  point1y = 350;
  point1x++;
  } 
  // Cool stuff
  if (point2x >= point1x){
      
  }
   if (point2x <= point1x){
      point2x--;
  }
  if (point1x >= width){
      fill(0, 0, 0);
      textSize(30);
      text("TMH", width/2 - 20, height/2);
  }
        }
        if (t >= 1000 && t <= 2000){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 0, 0);
        text("Consider this Stickman", 20, 40);
        SimpleStickMan(200, 200, 1, "black");
        }
        if (t >= 2000 && t <= 2500){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 0, 0);
        text("Consider this Stickman", 20, 40);
        SimpleStickMan(200, 200, 1, "black");
        }
        if (t >= 2500 && t <= 3000){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 0, 0);
        text("Not very High-Quality\n maybe worth 1 vote.", 20, 40);
        SimpleStickMan(200, 200, 1, "black");
        }
        if (t >= 3000 && t <= 3500){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 0, 0);
        text("Now let's make him red.", 20, 40);
        SimpleStickMan(200, 200, 1, "red");
        }
        if (t >= 3500 && t <= 4000){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 0, 0);
        text("Still bad. Maybe an animation\n will help?", 20, 40);
        SimpleStickMan(200, 200, 1, "red");
        }
        if (t >= 4000 && t <= 4100){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 0, 0);
        text("Still bad. Maybe an animation\n will help?", 20, 40);
        SimpleStickMan(200, 200, 1, "green");
        }
        if (t >= 4100 && t <= 4200){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 0, 0);
        text("Still bad. Maybe an \nanimation will help?", 20, 40);
        SimpleStickMan(200, 200, 1, "blue");
        }
        if (t >= 4200 && t <= 4300){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 0, 0);
        text("Still bad. Maybe an animation\n will help?", 20, 40);
        SimpleStickMan(200, 200, 1, "yellow");
        }
        if (t >= 4300 && t <= 4400){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 0, 0);
        text("Still bad. Maybe an animation\n will help?", 20, 40);
        SimpleStickMan(200, 200, 1, "blue-green");
        }
        if (t >= 4400 && t <= 4500){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 0, 0);
        text("Still bad. Maybe an animation\n will help?", 20, 40);
        SimpleStickMan(200, 200, 1, "black");
        }
        if (t >= 4500 && t <= 5000){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 0, 0);
        text("That 'animation' is the best\n I can do.", 20, 40);
        SimpleStickMan(200, 200, 1, "black");
        }
        if (t >= 5000 && t <= 5500){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 94, 255);
        text("*Quits*", 20, 40);
        SimpleStickMan(200, 200, 1, "white");
        }
        if (t >= 5500 && t <= 5700){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 94, 255);
        text("*Quits*", 20, 40);
        SimpleStickMan(200, 200, 1, "black");
        }
        if (t >= 5700 && t <= 6000){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 0, 0);
        text("A week later...", 20, 40);
        SimpleStickMan(200, 200, 1, "black");
        }
        if (t >= 6000 && t <= 6500){
        // Background
        background(255, 255, 255);
        // Text
        fill(0, 0, 0);
        text("I made this!", 20, 40);
        twoEyed(200, 200);
        }
    }
};