/*
Ayman Farhad
June 21st
My final challenge is to build a house that includes some repeating elements. I have also added an interactive door and a background
*/

//sky
noStroke();  // no outline for the rect

var count = 1;  // keep track of door knocks

for(var y = 0; y<height; y++){
    fill(y/470*255, y/255*255, 255);
    rect(0, y, width, 1);  //
}

//grass
for(var x=0; x<400; x+=100) {
    image(getImage("cute/GrassBlock"),x,234);
}
for(var x=0; x<400; x+=100) {
    image(getImage("cute/GrassBlock"),x,269);
}
    
//trees and buildings
image(getImage("cute/TreeTall"),8,124,81,227);
image(getImage("cute/TreeTall"),338,114,34,227);
image(getImage("cute/ShadowSouth"),371,235,50,167);
image(getImage("cute/WallBlockTall"),367,192,56,130);

//shading
image(getImage("cute/ShadowEast"),-96,147,175,227);
image(getImage("cute/ShadowWest"),0,176,136,202);
image(getImage("cute/ShadowWest"),338,196,73,168);
image(getImage("cute/ShadowEast"),244,160,124,216);

//lines to hide the grass
stroke(97, 191, 76);
strokeWeight(6);
line(101,322,101,400);
line(201,324,201,400);
image(getImage("cute/ShadowNorth"),0,200,343,275);

//driveway
strokeWeight(1);
stroke(148, 148, 148);
fill(232, 232, 232);
quad(238,320,341,320,378,400,200,400);
beginShape();
vertex(230,339);
vertex(205,334);
vertex(201,320);
vertex(184,320);
vertex(180,350);
vertex(221,359);
endShape();

//random chunk of wall
image(getImage("cute/ShadowSouth"),69,184,62,253);
stroke(212, 212, 212);
fill(245, 245, 245);
rect(127,174,10,157);
stroke(138, 138, 138);
fill(189, 189, 189);
quad(138,175,149,196,149,320,138,332);

//master bedroom 
strokeWeight(1);
stroke(138, 138, 138);
fill(189, 189, 189);
quad(244,168,234,176,234,244,244,244);
stroke(148, 148, 148);
fill(245, 245, 245);
beginShape();
vertex(244,168);
vertex(244,244);
vertex(307,244);
vertex(307,188);
vertex(290,168);
endShape(CLOSE);

//master bedroom (roof and windows)
stroke(212, 212, 212);
beginShape();
vertex(240,159);
vertex(240,164);
vertex(291,164);
vertex(316,194);
vertex(316,187);
vertex(292,159);
endShape(CLOSE);
stroke(138, 138, 138);
fill(189, 189, 189);
quad(239,159,239,164,228,172,228,166);
stroke(212, 212, 212);
fill(48, 48, 48);
beginShape();
vertex(229,172);
vertex(234,175);
vertex(244,168);
vertex(290,168);
vertex(308,189);
vertex(311,188);
vertex(291,164);
vertex(239,165);
endShape(CLOSE);
noStroke();
triangle(307,184,315,194,307,197);
stroke(0, 0, 0);
strokeWeight(2);
fill(125, 203, 255);
rect(270,174,12,30);
rect(270,209,12,30);

//master balcony
stroke(227, 157, 77);
line(308,235,342,235);
line(340,235,340,243);
for(var x=310; x<339; x+=5) {
    stroke(0, 0, 0);
    strokeWeight(1);
    line(x,236,x,243);
}

//main entrance
image(getImage("cute/ShadowNorth"),138,178,107,284);
strokeWeight(1);
fill(227, 227, 227);
noStroke();
rect(159,249,66,60);
stroke(148, 148, 148);
fill(245, 245, 245);
quad(236,239,224,249,224,310,236,320);
quad(236,239,224,249,159,249,148,239);
quad(159,249,148,239,148,320,159,310);
rect(159,304,65,5);
rect(154,309,75,6);
rect(148,313,88,7);
image(getImage("cute/ShadowNorth"),148,233,87,29);

//window of main entrance
stroke(0, 0, 0);
fill(125, 203, 255);
rect(165,264,12,33);
rect(205,264,12,33);

//door
stroke(107, 48, 0);
fill(240, 177, 101);
rect(181,264,20,40);
fill(166, 166, 166);
stroke(0, 0, 0);
ellipse(184,287,3,3);
var y = 269;
while(y<301) {
    stroke(0, 0, 0);
    line(185,y,197,y);
    y+=7;
}

//left bedroom
stroke(212, 212, 212);
fill(245, 245, 245);
rect(59,195,68,12);
fill(48, 48, 48);
quad(59,207,75,214,127,214,127,207);
stroke(158, 158, 158);
fill(227, 227, 227);
rect(75,214,51,30);
stroke(0, 0, 0);
fill(125, 203, 255);
image(getImage("cute/ShadowSouth"),75,123,51,175);
image(getImage("cute/ShadowNorthEast"),75,183,51,97);

//sliding door
stroke(0, 0, 0);
fill(125, 203, 255);
rect(82,223,12,20);
rect(95,223,12,20);
stroke(255, 255, 255);
strokeWeight(2.0);
line(95,224,95,242);

//left balcony
strokeWeight(1);
stroke(212, 212, 212);
fill(245, 245, 245);
rect(58,244,68,5);
fill(48, 48, 48);
quad(58,249,68,253,127,253,127,249);
strokeWeight(2);
stroke(227, 157, 77);
line(58,237,125,237);
line(63,237,63,243);
for(var x=65; x<126; x+=5) {
    stroke(0, 0, 0);
    strokeWeight(1);
    line(x,238,x,244);
}

//living room
stroke(158, 158, 158);
fill(235, 235, 235);
rect(69,253,57,68);
stroke(0, 0, 0);
strokeWeight(2);
fill(125, 203, 255);
rect(79,265,12,36);
rect(92,265,12,36);
rect(105,265,12,36);
image(getImage("cute/ShadowSouth"),69,197,57,109);
image(getImage("cute/ShadowNorthEast"),75,199,51,182);

//middle bedroom
strokeWeight(1);
stroke(212, 212, 212);
fill(245, 245, 245);
rect(146,195,93,10);
fill(48, 48, 48);
quad(146,206,150,211,234,211,240,206);
stroke(158, 158, 158);
strokeWeight(0.5);
fill(227, 227, 227);
rect(149,211,85,28);
strokeWeight(1);
stroke(0, 0, 0);
fill(125, 203, 255);
rect(173,215,15,23);
rect(189,215,15,23);
stroke(255, 255, 255);
strokeWeight(2.0);
line(189,216,189,234);
image(getImage("cute/ShadowSouth"),148,155,86,109);

//middle balcony
strokeWeight(1);
stroke(212, 212, 212);
fill(245, 245, 245);
rect(144,236,95,4);
strokeWeight(2);
stroke(227, 157, 77);
line(144,230,239,230);
stroke(227, 157, 77);
line(149,231,149,235);
line(234,231,234,235);
for(var x=151; x<232; x+=5) {
    stroke(0, 0, 0);
    strokeWeight(1);
    line(x,231,x,236);
}

//top balcony
strokeWeight(2);
stroke(227, 157, 77);
line(144,188,237,188);
stroke(227, 157, 77);
line(149,188,149,194);
line(234,188,234,194);
for(var x=151; x<232; x+=5) {
    stroke(0, 0, 0);
    strokeWeight(1);
    line(x,189,x,194);
}

//garage
stroke(148, 148, 148);
fill(245, 245, 245);
image(getImage("cute/ShadowSouth"),235,181,108,271);
rect(236,244,106,80);
stroke(69, 69, 69);
fill(171, 171, 171);
rect(249,255,80,69);
quad(250,256,257,260,257,318,250,325);
quad(257,318,322,318,329,324,250,324);
quad(251,256,257,261,322,261,329,256);
quad(329,256,322,260,322,318,329,324);

//garage door
stroke(212, 212, 212);
fill(240, 177, 101);
rect(257,261,64,62);
for(var y=265; y<320; y+=9) {
    stroke(0, 0, 0);
    line(257,y,321,y);
}

//sun
noStroke();
fill(255, 255, 0);
ellipse(0,0,175,175);
stroke(255, 255, 0);
strokeWeight(3);
line(30,95,40,131);
line(52,86,81,122);
line(80,62,127,109);
line(105,39,147,71);
line(106,20,155,20);


//clouds
var x = 71;
noStroke();
while(x<400) {
    noStroke();
    fill(200, 228, 230);
    ellipse(x-28,96,20,30);
    ellipse(x-8,96,30,40);
    ellipse(x+10,98,15,25);
    arc(x-10,106,48,20,0,180);
    x+=139;
}

//more trees and bushes
image(getImage("cute/TreeTall"),-24,191,64,171);
image(getImage("cute/TreeShort"),53,284,45,53);
image(getImage("cute/TreeUgly"),334,284,45,53);

//bug and rock
image(getImage("cute/EnemyBug"),350,306,8,10);
image(getImage("cute/Rock"),207,315,20,20);

//knocking on the door
mouseClicked = function() {
    if (mouseX>181 && mouseX<201 && mouseY>264 && mouseY<304 && count<=5) {
        playSound(getSound("rpg/hit-thud"));
        count++;
    }
    
    if (mouseX>181 && mouseX<201 && mouseY>264 && mouseY<304 && count===6) {
        //house owner will get mad and yell at you
        playSound(getSound("rpg/door-open"));
        image(getImage("cute/CharacterBoy"), 85,300,60,100);
        stroke(0, 0, 0);
        strokeWeight(1);
        fill(255, 255, 255);
        triangle(136,355,145,330,170,346);
        ellipse(185,310,100,75);
        var f = createFont("monospace");
        textFont(f,10);
        fill(0, 0, 0);
        text("HEY STOP THAT!", 145, 300);
        text("IT'S ANNOYING!",145,315);
        count++;
    }
};
