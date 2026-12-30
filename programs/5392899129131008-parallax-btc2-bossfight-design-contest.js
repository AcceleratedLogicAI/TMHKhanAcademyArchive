/**
 * @Credits//{
 * Emerald Design by Fireball:
 * https://www.khanacademy.org/computer-programming/i/5361331057770496
 * Back mountains from Python's ATD (Adventure To Dreamland)
 * https://www.khanacademy.org/computer-programming/adventure-in-dreamland/5713783629742080
 * Tropical Canyon/Mountain similar to TLOZ:
 * https://www.khanacademy.org/computer-programming/the-legend-of-zelda/5855115300044800
 * 
 * Parallax Code by How-Code:
 * https://www.khanacademy.org/profile/kaid_985421224837749778143910/discussion
 * 
 * Unfortunately the original parallax demo was replaced by a recent prototype :(
 * 
 * (Totem Pole, Palmtree, and middle ground by RomanStarCoder)
 * !All assets are rightfully owned by their respective owners!
 * //}
 * Yes another contest with a twist:
 * BOSSFIGHTS
 * you can design a bossfight(s) for any of the levels:
 * Emerald Expanse (Shown) (Done)
 * Rumble Rock (Done)
 * Mechanical Madness (Done)
 * Dusty Desert 
 * Working Woods (Done)
 * Casino Central (Done)
 * Aluminum Acropolis (Done)
 * Teal Trench (?Done)
 * Submerged Seaweed (Kinda?)
 * Sky-opolis (Done)
 * Death Cube (Somewhat done)
 * 
 * Rules:
 * Needs Cubelord or must have a Cubelord Influence
 * Attacks should be around 2-4 
 * Be creative!
 * Also official BTC2 ost dropped (only 2 I uploaded)
 * https://youtu.be/xE_ROQq_4bQ
 * 
 * 
 * Info Board:
 * ---------------------------------------
 * KA Username:                          -
 * Name of Bossfight:                    -
 * Attacks:                              -
 * HMH (how many hits):                  -
 * Which level:                          -
 * ---------------------------------------
 * 
 * 
 * 
 * 
 * 
**/



//{

var circlesx = mouseX;
var circlesy = mouseY;
var cloudx = 550;

//{
noStroke();
background(161, 87, 3);
noStroke();
    rect(0, 0, 0, 0, 0);
    fill(3, 166, 3);
    rect(0, 0, 40, 15);
    fill(3, 166, 3);
    rect(0, 10, 15, 20-sin((millis()/1)), 5);
    rect(25, 10, 15, 20+sin(millis()/1), 5);
    fill(140, 137, 140);
    ellipse(10, 35, 10, 10);
var ograssl = get(0, 0, 40, 40);
for(var i = 0; i < 600; i ++){
        var st = color(0, 106, 255);
        var end = color(0, 22, 133);
        var elpo = lerpColor(st, end, i / 600);
        fill(elpo);
        rect(0, i, 800, 1);
    }
var waterf = get();
background(255, 255, 255, 1);
fill(0, 107, 0);
ellipse(10, 50, 20, 20);
ellipse(30, 40, 45, 45);
ellipse(50, 50, 20, 20);
var obusch = get(0, 0, 60, 60);
noStroke();
        fill(161, 87, 3);
        rect(0, 0, 40, 40);
        fill(140, 137, 140);
        ellipse(10, 10, 15, 15);
        ellipse(28, 10, 10, 10);
        ellipse(28, 28, 15, 15);
        
var odirt = get(0, 0, 40, 40);
var r = 300;
var u = 300;
background(255, 255, 255, 0);
fill(181, 102, 23);
rect(300, 300, 110, 111, 15);
fill(252, 252, 192, 50);
rect(302, 300, 40, 110, 20);
rect(302, 300, 40, 110, 20);
rect(302, 300, 40, 110, 20);
rect(302, 300, 40, 110, 20);
rect(302, 300, 40, 110, 20);
fill(250, 241, 158, 40);
rect(302, 300, 85, 110, 20);
rect(302, 300, 85, 110, 20);
rect(302, 300, 85, 110, 20);
var pole = get(300, 300, 110, 110);
background(255, 255, 255, 0);
fill(207, 207, 207);
rect(210, 305, 285, 20);
rect(240, 350, 225, 20);
fill(181, 102, 23);
rect(300, 300, 110, 110, 15);
fill(252, 252, 192, 50);
rect(302, 300, 40, 110, 20);
rect(302, 300, 40, 110, 20);
rect(302, 300, 40, 110, 20);
rect(302, 300, 40, 110, 20);
rect(302, 300, 40, 110, 20);
fill(250, 241, 158, 40);
rect(302, 300, 85, 110, 20);
rect(302, 300, 85, 110, 20);
rect(302, 300, 85, 110, 20);
var pole1 = get(210, 305, 290, 110);
background(255, 255, 255, 0);
image(pole1, 70, 300);
strokeWeight(3);
stroke(0, 255, 9);
fill(2, 115, 4);
ellipse(185, 330, 30, 50);
ellipse(245, 330, 30, 50);
ellipse(215, 390, 50, 30);
var pole2 = get(70, 300, 270, 110);
image(pole, 160, 410);
ellipse(185, 450, 40, 25);
ellipse(245, 450, 40, 25);
ellipse(215, 490, 30, 30);
var pole3 = get(160, 410, 110, 110);
image(pole, 360, 410);
pushMatrix();
rotate(18);
ellipse(508, 302, 40, 25);
rotate(-27);
ellipse(367, 510, 40, 25);
popMatrix();

arc(415, 500, 80, 40, 140, 393);
var pole4 = get(360, 410, 110, 110);
noStroke();
var emerald = function(x, y, s, r) {
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    fill(76, 199, 84, 200);
    triangle(0, 20, 20, 0, 20, 31);
    fill(3, 176, 44, 200);
    triangle(20, 0, 20, 31, 40, 20);
    fill(4, 227, 42, 200);
    triangle(0, 20, 20, 31, 15, 51);
    fill(17, 143, 28, 200);
    triangle(40, 20, 20, 31, 25, 51);
    fill(22, 148, 35, 200);
    triangle(20, 31, 15, 51, 25, 51);
    popMatrix();
};


emerald(0, 500, 2.6, -40);
var Emerald = get(0, 470, 139, 139);
background(255, 255, 255, 0);
fill(191, 89, 6);
        rect(r+9, u, 20, 40);
        rect(r+5, u-40, 20, 40);
        rect(r, u-80, 20, 40);
        rect(r+9, u-120, 20, 40);
        rect(r+5, u+40, 20, 40);
        rect(r+9, u+80, 20, 40);
        rect(r+6, u+120, 20, 50);
        fill(5, 161, 31);
        rect(r, u-160, 40, 40);
        rect(r+40, u-160, 40, 40);
        rect(r-40, u-160, 40, 40);
        rect(r-50, u-140, 40, 40);
        rect(r-60, u-130, 40, 40);
        rect(r+60, u-130, 40, 40);
        rect(r+70, u-170, 30, 30);
        rect(r+80, u-180, 30, 30);
        rect(r-70, u-180, 30, 30);
        rect(r-65, u-230, 30, 30);
        rect(r+65, u-230, 30, 30);
        rect(r-80, u-180, 30, 30);
        rect(r-75, u-110, 35, 35);
        rect(r+75, u-110, 35, 35);
        rect(r, u-180, 40, 40);
        rect(r-10, u-195, 30, 30);
        rect(r+25, u-195, 30, 30);
        rect(r+35, u-205, 30, 30);
        rect(r-35, u-205, 30, 30);
        rect(r-45, u-215, 30, 30);
        rect(r+45, u-215, 30, 30);
        fill(247, 101, 3);
        rect(r+30, u-120, 30+sin(frameCount*3), 30+sin(frameCount*3));
        rect(r-20, u-120, 25+sin(frameCount*3), 25+sin(frameCount*3));
        fill(255, 136, 0, 100);
        rect(r+12, u, 13, 35);
        rect(r+12, u, 13, 35);
        rect(r+12, u, 13, 35);
        rect(r+12, u, 13, 35);
        rect(r+8, u-40, 14, 37);
        rect(r+8, u-40, 14, 37);
        rect(r+8, u-40, 14, 37);
        rect(r+3, u-80, 14, 37);
        rect(r+3, u-80, 14, 37);
        rect(r+3, u-80, 14, 37);
        rect(r+3, u-80, 14, 37);
        rect(r+12, u-120, 12, 37);
        rect(r+12, u-120, 12, 37);
        rect(r+12, u-120, 12, 37);
        rect(r+9, u+120, 13, 37);
        rect(r+9, u+120, 13, 37);
        rect(r+9, u+120, 13, 37);
        rect(r+12, u+80, 13, 37);
        rect(r+12, u+80, 13, 37);
        rect(r+12, u+80, 13, 37);
        rect(r+8, u+40, 13, 37);
        rect(r+8, u+40, 13, 37);
        rect(r+8, u+40, 13, 37);
        fill(250, 239, 82);
        rect(r+16, u, 3, 35);
        rect(r+12, u-40, 3, 37);
        rect(r+8, u-80, 3, 37);
        rect(r+14, u-120, 3, 37);
        rect(r+14, u+120, 3, 37);
        rect(r+16, u+80, 3, 37);
        rect(r+12, u+40, 3, 37);
        fill(255, 153, 0);
        rect(r+1, u-4, 35, 5);
        rect(r-8, u-44, 40, 5);
        rect(r-2, u-85, 35, 5);
        rect(r-6, u+35, 45, 5);
        rect(r+1, u+75, 35, 5);
        rect(r-6, u+115, 45, 5);
        var palmtree = get(220, 70, 200, 410);
// }
var Mount = function(col, ScaleX, ScaleY, TranslateX, TranslateY) {
    resetMatrix();
    scale(ScaleX * 1.5, ScaleY * 1.5);
    translate(TranslateX, TranslateY);
    
    noStroke();
    fill(col);
    beginShape();
    vertex(169, 192);
    vertex(140, 212);
    vertex(130, 210);
    vertex(70, 240);
    vertex(30, 250);
    vertex(-10, 265);
    vertex(-10, 400);
    vertex(410, 400);
    vertex(410, 280);
    vertex(370, 270);
    vertex(350, 261);
    vertex(320, 251);
    vertex(290, 221);
    vertex(278, 200);
    vertex(255, 176);
    vertex(239, 186);
    vertex(223, 191);
    vertex(200, 206);
    vertex(184, 201);
    vertex(169, 192);
    endShape();
    resetMatrix();
};
//image assets (for space)
//{
background(255, 255, 255, 1);
Mount(color(252, 128, 5), 0.8, 0.5, 365, 365);
    Mount(color(235, 133, 7), 0.8, 0.5, 110, 370);
    Mount(color(237, 164, 7), 0.8, 0.5, -125, 380);
var bmounts = get(0, 0, 800, 600);
for(var i = 0; i < 30; i++){
    
    
    image(ograssl, i * 2 * 9 * 2, 150);
    image(odirt, i * 2 * 9 * 2, 190);
    image(odirt, i * 2 * 9 * 2, 230);
}
image(odirt, 0, 150);
image(odirt, 0, 110);
image(odirt, 360, 150);
image(odirt, 320, 150);
image(odirt, 680, 150);
image(odirt, 720, 150);
image(odirt, 720, 110);
image(odirt, 680, 110);
image(odirt, 320, 110);
image(odirt, 360, 110);
image(ograssl, 0, 70);
image(ograssl, 320, 70);
image(ograssl, 360, 70);
image(ograssl, 680, 70);
image(ograssl, 720, 70);
image(obusch, -15, 20);
image(obusch, 310, 20);
image(obusch, 350, 20);
image(obusch, 670, 20);
image(obusch, 710, 20);
for(var i = 0; i < 8; i++){
image(obusch, i * 2 * 9 * 2 + 25, 95);
image(obusch, i * 2 * 9 * 2 + 390, 95);
}
fill(0, 149, 255);
rect(200, 155, 40, 115);
rect(80, 155, 40, 115);
rect(500, 155, 40, 115);
rect(639, 155, 40, 115);
var mpara = get(0, 0, 800, 300);
background(255, 255, 255, 0);
fill(255, 115, 0);
rect(0, 40, 35, 235, 7);
rect(50, 60, 35, 215, 7);
rect(80, 40, 35, 235, 7);
rect(210, 80, 35, 195, 7);
rect(270, 80, 35, 195, 7);
rect(300, 70, 35, 200, 7);
rect(350, 70, 55, 200, 7);
rect(465, 40, 35, 230, 7);
rect(670, 50, 35, 230, 7);
rect(700, 70, 35, 210, 7);

fill(181, 83, 4);
rect(25, 34, 35, 245, 7);
rect(235, 15, 35, 255, 7);
rect(435, 5, 35, 265, 7);
rect(635, 35, 35, 235, 7);
rect(110, 80, 35, 195, 7);
rect(320, 40, 35, 230, 7);
rect(400, 40, 35, 230, 7);
rect(565, 60, 15, 220, 7);
rect(730, 45, 35, 240, 7);



image(waterf, 145, 120, 65, 150);
image(waterf, 500, 120, 65, 150);
image(waterf, 580, 120, 55, 150);
var tmounts = get(0, 0, 800, 300);
//}
var bg2 = function(){
    
background(0, 68, 255);
    strokeWeight(8);
    stroke(255, 149, 0);
    fill(251, 255, 0);
    ellipse(440, 60, 60, 60);
    
noStroke();
fill(255, 255, 255, 190);
rect(0, 180, width, 150);
fill(237, 252, 251);
rect(cloudx+80, 180, 40, 10, 10);
rect(cloudx-300, 180, 40, 10, 10);
rect(cloudx-400, 150, 40, 10, 10);
rect(cloudx-200, 50, 40, 10, 10);
rect(cloudx, 150, 40, 10, 10);
rect(cloudx, 180, 40, 10, 10);
rect(cloudx-100, 150, 40, 10, 10);
rect(cloudx, 30, 40, 10, 10);

if(cloudx < 0){
    cloudx = 550;
}

for(var i = 0; i < 21; i++){
pushMatrix();
translate(-100 + (i * 100 - mouseX/15) % (width + 500), -mouseY/26 % height + 150);
image(bmounts, i * 9 * 2 * 3, -350);
popMatrix();
}

for(var i = 0; i < 20; i++){
pushMatrix();
translate(-100 + (i * 100 - mouseX/11) % (width + 500), -mouseY/16 % height + 100);
image(mpara, i * 13 * 8 * 6, 100);
popMatrix();
}

for(var i = 0; i < 22; i++){
    pushMatrix();
    translate(-100 + (i * 100 - mouseX/4) % (width + 500), -mouseY/9.5 % height + 100);
    image(tmounts, i * 13 * 8 * 6, 150);
    popMatrix();
    
    
}
};
draw = function() {
    

bg2();
cloudx = cloudx - 0.5;
image(palmtree, 100, 20);
image(palmtree, 400, 20);
image(pole3, 0, 320);
image(pole4, 0, 220);
image(Emerald, 180, 340);
image(Emerald, 480, 340);
noStroke();
noStroke();
fill(19, 163, 3);
rect(0, 420, width, 200);
fill(69, 69, 69, 150);
ellipse(80, 440, 70, 50);
fill(0, 47, 255);
ellipse(100, 400, 90, 90);
fill(255, 255, 255);
ellipse(80, 380, 30, 30);
ellipse(120, 380, 30, 30);
fill(0);
rect(300, 230, 190, 190);
rect(70, 365, 20, 5);
rect(110, 365, 20, 5);
ellipse(85, 379, 15, 15);
ellipse(125, 379, 15, 15);
fill(0, 221, 255);
ellipse(100, 405, 20, 20);
fill(255, 0, 0);
arc(110, 415, 40, 40, 3, 150);
textSize(170);
fill(255);
text("?", 320, 360);

textSize(30);
fill(0, 255, 221);
text("*Info on Highlighted Code*", 125, 550);
fill(0, 255, 55);
text("EVERYONE WINS BECAUSE \nTHEY'RE COOL!!", 120, 70);
fill(47, 0, 255);
textFont(createFont("Kristen ITC"));
textSize(60);
textFont(createFont("Impact Bold"));
text("Bluey The Circle's", 50, 150);
fill(0, 221, 255);
text("Bluey The Circle's", 52, 147);
fill(255, 255, 255);
text("Bluey The Circle's", 52, 144);
textSize(30);
fill(224, 4, 4);
text("Bossfight Design Contest", 150, 200);
fill(255, 0, 255);
text("Who will go against Bluey \n now?", 200, 450);



};
//}

