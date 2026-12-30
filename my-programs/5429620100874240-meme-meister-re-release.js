/**Sub, it's the law:
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// Vars
var scene = -1;
var time = -500;
var rot = 0;
var not = 69;
var rot1 = 0;
var not1 = 69;
var swordX = 0;
var r = 0;
var g = 0;
var b = 0;
var vent = function(x, y){
// The Back
pushMatrix();
stroke(255, 0, 0);
strokeWeight(1);
translate(x, y);
fill(0, 0, 0);
quad(0, 0, 50, 0, 60, -20, 10, -20);
// Top
quad(0, -40, 50, -40, 60, -20, 10, -20);
// Little Guy
fill(255, 0, 0);
bezier(10, 0, 30, -30, 30, -30, 45, 0);
// Little Guy's Glasses
fill(0, 179, 255);
noStroke();
rect(20, -15, 15, 10, 20);
// Text
fill(255, 0, 0);
textSize(20);
text("VENT", 0, 10);
popMatrix();
};
var bean1 = function(r, g, b, x, y, ro){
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
var bean = function(x, y, flip, r, g, b){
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
var deadBody = function(x, y, r, g ,b){
pushMatrix();
translate(x, y);
strokeWeight(5);
// Feet
fill(r, g, b);// Put in var
rect(10, -30, 20, 20, 20);
rect(-30, -30, 20, 20, 20);
// Outside
ellipse(0, 0, 50, 50);
// Under
fill(255, 0, 0);
ellipse(0, 0, 30, 30);
// Bone
fill(255, 255, 255);
ellipse(0, 0, 10, 10);
popMatrix();
};
frameRate(100);
draw = function() {
    time++;
    if (time >= -500 && time <= 0){
    scene = -1;
    } 
    if (scene >= 0 && time <= 500){
        scene = 0;
    }
    if (time >= 500 && time <= 1000){
        scene = 1;
    }
    if (time >= 1000 && time <= 1500){
        scene = 2;
    }
     if (time >= 1500 && time <= 2000){
        scene = 3;
    }
    if (time >= 2000 && time <= 2500){
        scene = 4;
    }
    if (time >= 2500 && time <= 3000){
        scene = 5;
    }
     if (time >= 3000 && time <= 3500){
        scene = 6;
    }
    if (scene === -1){
        
// Background
background(r, g, b);
// Text
textSize(50);
fill(0, 0, 0);
text("MEME-MEISTER", 0, 200);
r++;
g++;
b++;
bean1(20, 20, 20, 20, -35, 0);
bean(93, 259, -1, 20, 256, 0);
deadBody(66, 85, 20, 20, 20);
    }
    if (scene === 0){// Background
background(0, 217, 255);
pushMatrix();
scale(2, 2);
translate(-173, -115);
// The Hilt
fill(128, 0, 0);
noStroke();
rect(190, 190, 15, 30);
rect(170, 197.5, 20, 15);
// The Sword
fill(161, 161, 161);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
// The Text
textSize(10);
fill(0, 0, 0);
text("The Multiverse Hero", 207, 215);

// The Hilt
fill(128, 0, 0);
pushMatrix();
translate(swordX, 0);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
popMatrix();
swordX++;
popMatrix();}
    if (scene === 1){
// The Background
background(0, 0, 0);
for (var i = 0; i <= 400; i += 50){
    fill(255, 255, 255);
    ellipse(i, 1, 1, 1);
for (var x = 0; x <= 400; x += 50){
ellipse(i, x, 1, 1);
}
}
pushMatrix();
translate(not, 139);
rotate(rot);
image(getImage("creatures/OhNoes"), 0, 0);
popMatrix();
rot = rot + 3;
not++;
// The Text
textSize(20);

text("If only...", 20, 20);
    }
    if (scene === 2){
        // The Background
background(0, 0, 0);
for (var i = 0; i <= 400; i += 50){
    fill(255, 255, 255);
    ellipse(i, 1, 1, 1);
for (var x = 0; x <= 400; x += 50){
ellipse(i, x, 1, 1);
}
}
pushMatrix();
translate(not1, 139);
rotate(rot1);
// The Head
fill(0, 136, 255);
noStroke();
ellipse(0, 0, 50, 50);
rect(-25, 0, 50, 50);
// Legs
rect(-25, 30, 20, 45, 20);
rect(5, 30, 20, 45, 20);
// Visor
fill(0, 217, 255);
rect(-20, 0, 40, 15, 20);
textSize(15);
fill(255, 255, 255);
text("I'm the impostor", 20, 20);
popMatrix();
rot1++;
not1++;
// The Text
textSize(20);
text("When you have to go to school...", 20, 20);
    }
    if (scene === 3){
        background(255, 255, 255);
    deadBody(50, 300, 20, 20, 216);
deadBody(350, 300, 20, 237, 52);
bean(200, 200, 1, 255, 0 , 0);
bean(200, 200, -1, 100, 200, 100);
/**Hockey**/

pushMatrix();
translate(291, 203);
// The Strap
stroke(0, 0, 0);
fill(71, 71, 71);
strokeWeight(4);
rect(0, 10, 25, 10, 20);
// Face
fill(212, 212, 212);
rect(10, 0, 30, 50, 20);
// Eyes
stroke(176, 0, 0);
fill(255, 0, 0);
rect(15, 20, 10, 5, 20);
rect(30, 20, 10, 5, 20);
// Mask Holes
stroke(0, 0, 0);
ellipse(30, 40, 1, 1);
ellipse(25, 40, 1, 1);
ellipse(30, 35, 1, 1);
ellipse(25, 35, 1, 1);
// Weird Things On Top
fill(186, 186, 186);
noStroke();
ellipse(20, 10, 5, 5);
ellipse(30, 10, 5, 5);
popMatrix();
// Text
fill(255, 0, 0);
textSize(50);
text("𝕊𝕌𝕊 𝔹ℝ𝕆𝕊", 20, 115);}
    if (scene === 4){// Background
background(168, 168, 168);
// The Background
stroke(0, 0, 0);
strokeWeight(5);
for (var i = 0; i <= 400; i += 30){
    fill(79, 79, 79);
    rect(i, 0, 30, height);
}
// The Sign
fill(255, 255, 255);
rect(20, 20, 360, 100);
fill(0, 0, 0);
textSize(30);
text("Welcome to the Vents", 40, 50);
textSize(20);
text("Population: 1", 40, 80);
// Bean
bean1(20, 20, 20, 20, 20);}
    if (scene === 5){
// Background
background(0, 0, 0);
// Vent Icon
vent(154, 127);
// Text
fill(255, 255, 255);
textSize(50);
text("Venters Gonna", 20, 45);
}
    if (scene === 6){
        background(143, 143, 143);
        // Beans and stuff
deadBody(313, 233, 200, 10, 10);
deadBody(281, 147, 255, 255, 255);
deadBody(229, 233, 53, 140, 194);
deadBody(214, 343, 20, 10, 100);
deadBody(313, 335, 0, 250, 10);
deadBody(128, 301, 255, 100, 10);
deadBody(313, 67, 220, 216, 13);
bean(143, 20, -1, 50, 50, 50);
// Text
fill(0, 0, 0);
textSize(20);
text("Huh, what a nice day!", 20, 177);}
};