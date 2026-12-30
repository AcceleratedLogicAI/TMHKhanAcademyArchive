// Variables and Setup
stroke(0);
strokeWeight(5);
textSize(20);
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
// Scene 1
rect(0, 0, 80, 110);
stickMan(40, 20, 1, "black");
fill(0);
text(1, 35, 25);
noFill();
// Scene 2
rect(80, 0, 80, 110);
stickMan(120, 20, 2, "black");
fill(0);
text(2, 115, 25);
noFill();
// Scene 3
rect(160, 0, 80, 110);
stickMan(200, 20, 3, "black");
fill(0);
text(3, 195, 25);
noFill();
// Scene 3
rect(240, 0, 80, 110);
stickMan(280, 20, 4, "black");
fill(0);
text(4, 275, 25);
noFill();