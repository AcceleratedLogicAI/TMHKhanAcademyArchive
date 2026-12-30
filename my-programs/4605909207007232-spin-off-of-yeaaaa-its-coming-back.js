/**
IMPORTANT:

If a scene does not move forward when being clicked, it means that scene is animated. You must wait for the animation to finish before continuing forward.

Some scenes are also set on timers with similar rules.



**/


/* 

I am aware the text is a bit hard to read in some areas. I will try to fix that in future updates.

With help from...


Tishey (objects and backgrounds)

RW Holmes (Some scenes)

HurricaneTheMan (Inactive) (The logo and a bit of storyline)

ɛʀɮɨʊʍ ǟաɛֆօʍɛռɛֆֆ (More scenes)

Tailx (Inactive) for the curtain at the beginning (Thank you!)

The Multiverse Hero (TMH) (Earth intro and credits)

minchj0 (Inactive) (Reviving the movie and the song)

WarmSausageTea (Some more scenes)

WinstonWinner000 (Even more scenes)

...And all of the others who stayed with the movie, I can't thank you enough for your patience, and enjoy the 3 year wait for this! We've been through a lot of ups and downs, but I hope you all enjoy!

*/

var scene=198;
var OhNoes=getImage("creatures/OhNoes-Happy");
var duskpin=getImage("avatars/duskpin-ultimate");
var piceratops=getImage("avatars/piceratops-ultimate");
var johnny=getImage("avatars/robot_male_1");
var winston=getImage("creatures/Winston");
var pi = getImage("avatars/piceratops-ultimate");
var prime = getImage("avatars/primosaur-ultimate");
var aqualine=getImage("avatars/aqualine-ultimate");
var leafers=getImage("avatars/leafers-ultimate");
var starky=getImage("avatars/starky-ultimate");
var sherrif=getImage("avatars/robot_male_3");
var johnny2=getImage("avatars/robot_male_2");
var sam = getImage("avatars/spunky-sam");
var hopper = getImage("creatures/Hopper-Happy");
var batX=199;
var batY=141;
var batRotate=0;
var antiRotate=0;
var OhNoesX=-108;
var thingsX=0;
var time=0;
var timetchnge=0;
var starlengthX=random(20,30);
var starlengthY=random(10,30);
var bombY=500;
var winstonX=-101;
var guyX=168;
var barY=175;
var barH=125;
var kaX = 0;
var zoomKa = 1;
var fadeKa = 300;
background(0);
var circle1x = 200;
var circle2x = 200;
var circle3x = 200;
var circle3y = 200;
var circle4x = 200;
var circle4y = 200;
var circle5x = 200;
var circle5y = 200;
var circle6x = 200;
var circle6y = 200;

var coverW = 0;
var coverS = 10;
var coverX=0;

var whiteW = 0;

var shade = 0;

var timer = 0;

{
    var font1=createFont("sans-serif");
    var font2=createFont("impact");
}


var ohnoesEvil=function(evilX,evilY){
if(scene===49||scene===50||scene===172){
var evilBadGuy = getImage("creatures/OhNoes-Hmm");
image(evilBadGuy,evilX,evilY);
}
else{
var evilBadGuy = getImage("creatures/OhNoes-Happy");
image(evilBadGuy,evilX,evilY);
}
strokeWeight(10);
stroke(0, 0, 0);
line(evilX+50,evilY+30,evilX+10,evilY+10);
line(evilX+50,evilY+30,evilX+90,evilY+10);
};

var drawamongGuy=function(amongguyX,amongguyY){
strokeWeight(3);
fill(209, 0, 0);
arc(amongguyX,amongguyY+2,37,33,-180,0);
rect(amongguyX-19,amongguyY,37,42,5);
rect(amongguyX-18,amongguyY+41,13,20,5);
rect(amongguyX+6,amongguyY+40,13,20,5);
arc(amongguyX-20,amongguyY+19,21,45,-270,-83);
fill(18, 219, 255);
ellipse(amongguyX+16,amongguyY+2,24,16);
noStroke();
fill(209,0,0);
rect(amongguyX-16,amongguyY-6,18,38);
rect(amongguyX-16,amongguyY+20,10,38);
rect(amongguyX+8,amongguyY+11,10,38);
};

var Reallyevil=function(RevilX,RevilY){
var mainBadGuy=getImage("creatures/Winston");
image(mainBadGuy,RevilX,RevilY,100,100);
strokeWeight(10);
stroke(0, 0, 0);
line(RevilX+26,RevilY+6,RevilX+62,RevilY+20);
line(RevilX+89,RevilY+7,RevilX+66,RevilY+20);
};

var drawCurtains = function() {
    
    var cR = 307;
var cRL = 400;
var cL = 118;

    stroke(0);
    strokeWeight(5);
    
    //Right Curtain
    fill(255, 0, 0);
    rect(cR,0,30,cRL);
    rect(cR-50,0,30,cRL);
    rect(cR-24,-5,30,cRL+5,30);
    rect(cR-106,0,30,cRL);
    rect(cR-77,-5,30,cRL+5,30);
    rect(cR+54,0,30,cRL);
    rect(cR+28,-5,30,cRL+5,30);
    rect(cR+74,-5,30,cRL+5,30);
    //Left curtain
    fill(255, 0, 0);
    rect(cL,0,30,cRL);
    rect(cL-50,0,30,cRL);
    rect(cL-24,-5,30,cRL+5,30);
    rect(cL-106,0,30,cRL);
    rect(cL-77,-5,30,cRL+5,30);
    rect(cL+52,0,30,cRL);
    rect(cL+28,-5,30,cRL+5,30);
    rect(cL-126,-5,30,cRL+5,30);
};




mouseClicked=function(){

if(scene!==-2&&scene!==0&&scene!==1&&scene!==3&&scene!==6&&scene!==7&&scene!==20&&scene!==43){
scene++;
}


if(scene===-2&&time>1200){
scene=0;
}
if(OhNoesX>119&&scene===3){
scene=4;
}

if(scene===6&&time>1.2){
scene=7;
}

if(scene===7&&bombY<131){
scene=8;
}
if(winstonX>400&&scene===20){
scene=21;
}
if(scene===43&&barH<116){
scene=44;
}

};


//scenes
{
    
var scene0=function(){

time++;
    
        strokeWeight(5);
        drawCurtains();
    
        
        fill(150, 138, 138);
        stroke(255, 255, 255);
        rect(10,5,380,50,50);
    
        
        fill(random(0,255),random(0,255),random(0,255));
        textSize(50);
        text("THE KA MOVIE",20,50);
        
    

    if(time>300 && OhNoesX < 100){
        strokeWeight(5);
        image(OhNoes,OhNoesX,285);
        OhNoesX++;
    }
    
    image(OhNoes,OhNoesX,285);
    
    if (time > 480 && time<600){
        stroke(189, 255, 189);
    strokeWeight(5);
    line(180,280,200,200);
    fill(189, 255, 189);
    textSize(20);
    text("Good afternoon, ladies and gentleKhan!",30,180);
    image(OhNoes,OhNoesX,285);
    }
    
    if (time>650 && time<850){
        stroke(189, 255, 189);
    strokeWeight(5);
    line(180,280,200,200);
    fill(189, 255, 189);
    textSize(20);
    text("It's the moment we've \nbeen waiting for since April 2021!",30,160);
    image(OhNoes,OhNoesX,285);
    }
    
    if (time>850 && time<1050){
        stroke(189, 255, 189);
    strokeWeight(5);
    line(180,280,200,200);
    fill(189, 255, 189);
    textSize(20);
    text("Now without further ado...",60,180);
    image(OhNoes,OhNoesX,285);
    }
        
    if (time>1050 && time<1200){
        stroke(189, 255, 189);
    strokeWeight(5);
    line(180,280,200,200);
    fill(189, 255, 189);
    textSize(20);
    text("THE KA MOVIE!",60,180);
    image(OhNoes,OhNoesX,285);
    }
    
    if(time>1200){
        OhNoesX-=2;
        textSize(20);
        fill(189, 255, 180);
        text("Please click to continue",60,180);
    }
    
};


    
    

var scene11111=function(){
OhNoesX = -188;
background(0, 0, 0);
fill(255, 255, 255);
textSize(20);
text("obsta07", 40, 100);
text("Presents", 265, 330);
    
noStroke();
    
fill(0, 9, 255, shade);
rect(0, 0, 190, 190);
triangle(210, 0, 386, 0, 210, 176);
fill(255, 0, 0, shade);
rect(210, 210, 190, 190);
triangle(400, 190, 400, 14, 224, 190);
fill(255, 0, 255, shade);
triangle(190, 224, 14, 400, 190, 400);
triangle(176, 210, 0, 210, 0, 386);
    

    

fill(255, 132, 0);
ellipse(circle1x, 200, 20, 20);
ellipse(circle2x, 200, 20, 20);
ellipse(circle3x, circle3y, 20, 20);
ellipse(circle4x, circle4y, 20, 20);
ellipse(circle5x, circle5y, 20, 20);
ellipse(circle6x, circle6y, 20, 20);

fill(255, 255, 255);
rect(0, 0, whiteW, 400);
fill(0, 0, 0);
rect(coverX, 0, coverW, 400);
    
circle1x += 2;
circle2x -= 2;
circle3y += 2;
circle4y -= 2;
circle5x += 2;
circle5y -= 2;
circle6x -= 2;
circle6y += 2;
    
    if (timer < 300){
        timer++;
    }
    if (timer > 100) {
        shade += 2;
    }
    if (timer > 200) {
        coverW += coverS; 
        
    if (timer>250){
        coverS-=10;
        scene++;
    }
}
};








var scene1=function(){
background(0);
    // Ka World
    pushMatrix();
    translate(width/2, height/2);
    scale(zoomKa);
    fill(79, 60, 252);
    ellipse(0, 0, width, height);
    fill(26, 194, 8);
    noStroke();
    // Land
    ellipse(30, 30, 60, 30);
       ellipse(0, 50, 20, 50);
          ellipse(144, 30, 16, 103);
       ellipse(-18, 1, 70, 100);
        ellipse(209, -8, 40, 23);
       ellipse(-67, 1, 80, 130);
       // Desert
       fill(204, 201, 8);
       ellipse(20, 0, 40, 60);
       ellipse(-54, -67, 154, 100);
       // Clouds
       fill(255);
        ellipse(1, 100, 160, 100);
       ellipse(-18, 130, 70, 100);
       
    popMatrix();
    // Text
    fill(255, 255, 255, fadeKa);
    textSize(60);
text("The KA Movie".substring(0, kaX), 20, 200);
kaX += 0.1;
if (kaX >= 5){
    fadeKa--;
    zoomKa += 0.01;
}
if (zoomKa >= 5){
    scene++;
}
};

var scene2=function(){
background(255, 255, 255);
fill(0, 0, 0);
textSize(20);
text("Ahh. The KA world. The perfect \n    place for happiness while \n                  programming. \n\nLet's see what Duskpin is up to in her\nprogramming activities.",10,20);

};

var scene3=function(){
background(163, 104, 33);

background(163, 104, 33);
pushMatrix();
translate(200, 100);
background(163, 104, 33);
scale(-1,1);
image(duskpin,0,33);
popMatrix();
scale(1,1);

//floor
noStroke();
fill(127, 0, 201);
rect(0,300,400,100);

//window
strokeWeight(10);
stroke(74, 28, 28);
fill(0, 196, 255);
rect(98,20,160,63);

//clouds
noStroke();
fill(255, 255, 255);
ellipse(138,56,15,15);
ellipse(146,56,15,15);
ellipse(155,56,15,15);
ellipse(146,49,15,15);

ellipse(188,46,15,15);
ellipse(196,46,15,15);
ellipse(205,46,15,15);
ellipse(196,39,15,15);

//chair
fill(51, 51, 51);
rect(78,164,15,88);
rect(78,249,110,15);
rect(125,264,15,45);
rect(83,291,100,15);
rect(83,306,10,9);
rect(173,306,10,9);
ellipse(88,321,13,13);
ellipse(178,321,13,13);

//desk
fill(51, 20, 20);
rect(198,231,100,93);

//computer
fill(0, 0, 0);
rect(255,181,40,50);
rect(217,162,8,53);
rect(225,183,16,8);
rect(233,191,8,40);
rect(221,225,30,6);
noFill();
strokeWeight(2);
stroke(0, 0, 0);
arc(248,209,20,20,20,142);

//outlet
fill(255, 255, 255);
noStroke();
rect(326,251,14,20);
fill(0, 0, 0);
rect(329,257,8,8);
noFill();
stroke(0);
arc(301,250,68,-48,-22,105);


//Oh Noes
if(OhNoesX<80){
image(OhNoes,OhNoesX,285);
}
if(OhNoesX<120){
OhNoesX+=0.8;
}
if(OhNoesX>80&&OhNoesX<120){
image(getImage("creatures/OhNoes-Hmm"),OhNoesX,285);
}
if(OhNoesX>120){
image(getImage("creatures/OhNoes"),OhNoesX,276);

noStroke();
fill(255, 255, 255);
rect(255,295,142,71,7);
triangle(241,339,256,349,256,325);

fill(0, 0, 0);
textSize(11);
text("Oh Noes!\n\nIt looks like you're \nmissing a semicolon.",267,308);

text("*SIGH*",72,149);
fill(0, 35, 122);

text("Show me where",272,363);
}

};

var scene4=function(){
time=0;
background(255, 255, 255);
fill(0, 0, 0);
textSize(25);
text("Oh dear. Oh Noes. How annoying.\nOh well, he's only here to help,\n          right?",19,174);
};

var scene5=function(){
background(0, 200, 255);
noStroke();
fill(0, 115, 0);
rect(0,220,400,180);
fill(0, 113, 189);
rect(292,75,72,168);
fill(179, 0, 0);
rect(20,75,72,168);
fill(56, 56, 56);
rect(123,151,133,94);

for(var windowX=23;windowX<92;windowX+=15){
for(var windowY=78;windowY<200;windowY+=20){
fill(0, 0, 0);
rect(windowX,windowY,7,13);
}}
for(var window2X=294;window2X<364;window2X+=15){
for(var window2Y=78;window2Y<200;window2Y+=20){
fill(0, 0, 0);
rect(window2X,window2Y,7,13);
}}
for(var window3X=126;window3X<256;window3X+=36){
for(var window3Y=155;window3Y<200;window3Y+=25){
fill(0, 0, 0);
rect(window3X,window3Y,15,15);
}}

fill(0, 0, 0);
rect(46,223,20,20);
rect(319,223,20,20);
rect(177,225,20,20);
//clouds & sun
fill(235, 223, 0);
ellipse(20,20,50,50);
fill(66, 66, 66);
for(var cloudX=112;cloudX<274;cloudX+=13){
ellipse(cloudX,110,30,30);
}
for(var cloud2X=125;cloud2X<260;cloud2X+=13){
ellipse(cloud2X,90,30,30);
}
fill(0,0,0,100);
quad(99,252,284,247,276,123,103,123);
strokeWeight(5);
stroke(219, 227, 0);
line(102,140,118,125);
line(102,140,116,167);
line(102,197,116,167);
line(102,197,116,230);

line(265,140,256,125);
line(266,140,262,167);
line(277,197,261,167);
line(277,197,268,230);

fill(0, 0, 0);
text("Later at Oh Noes' house...",57,58);
};

var scene6=function(){
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);


textSize(12);
strokeWeight(2);
fill(0, 0, 0);
rect(thingsX+3,220,168,124,20);
fill(0, 133, 16);
rect(thingsX+10,227,154,110,20);
fill(0, 0, 0);
text("https://www.evil.com/charts\n\n               9,900\n              10,000\nYou just need 100 more \nslip-ups! Good job!",thingsX+16,245);
stroke(0, 0, 0);
line(thingsX+57,282,thingsX+107,282);

fill(117, 117, 117);
strokeWeight(3);
rect(thingsX+20,20,14,50);
rect(thingsX+36,20,14,50);
rect(thingsX+52,20,14,50);
rect(thingsX+68,20,14,50);
rect(thingsX+84,20,14,50);


ohnoesEvil(183,259);

stroke(189, 255, 189);
strokeWeight(6);
if(time<1.2){
line(277,334,339,204);
}
fill(189, 255, 189);
textSize(17);
if(time<1.0){
text("Oh those fools! Paying me to help them. I will make \na bomb with my money and blow up the KA world! \nOnly 100 slip-ups needed! Now they shall pay for \ntheir insulting programs! I recently saw a program \nwhere I was about to be blown up by a tank. I will \nget revenge over them! Oh, I see another \ninsulting program...",12,75);
}
if(time>1.0&&time<1.2){
fill(144, 255, 144);
text("Ha! Ha! Ha! Oh I see it now...",173,186);
}
if(time>1.2){
text("Imagination time....",34,54);
}
if(time>1.0&&thingsX>-200){
thingsX-=1;
}
time+=0.001;
};

var scene7=function(){
background(255, 255, 255);
fill(0, 0, 0);
rect(0,52,400,100);
fill(255, 234, 0);
for(var starsX=0;starsX<400;starsX+=starlengthX){
for(var starsY=68;starsY<140;starsY+=starlengthY){
noStroke();
ellipse(starsX,starsY,3,3);
}}
fill(255, 255, 255,100);
rect(258,87,89,20,5);
fill(0, 174, 227);
rect(196,128,46,13,4);
fill(255, 255, 255);
textSize(12);
text("Edit Profile",275,101);
textSize(10);
text("111,890        10        0      15        4      3      7",202,138);
fill(0, 106, 255);
textSize(18);
text(" Donate        Lerb Gerb Plerb",158,25);
textSize(25);
text("Khan Academy",-155,26);

fill(0, 103, 194);
ellipse(254,136,8,8);
fill(161, 58, 230);
ellipse(286,136,8,8);
fill(204, 163, 0);
ellipse(308,136,8,8);
fill(0, 224, 52);
ellipse(336,136,8,8);
fill(237, 237, 237);
ellipse(365,136,8,8);
fill(196, 13, 0);
ellipse(388,136,8,8);

if(bombY>131){
strokeWeight(1);
stroke(0, 0, 0);
fill(255, 255, 255);
rect(182,bombY-50,44,112);
fill(0, 0, 0);
triangle(202,bombY-84,182,bombY-50,226,bombY-50);
quad(227,bombY+63,183,bombY+63,173,bombY+89,243,bombY+89);
rect(182,bombY-27,44,10);
rect(182,bombY+4,44,10);
rect(182,bombY+51,44,10);
}
noStroke();
if(bombY>130){
bombY-=5;
}
if(bombY<131){
fill(255, 0, 0);
triangle(137,69,99,82,89,20);
triangle(137,104,99,74,180,20);
triangle(137,104,99,74,308,39);
triangle(137,66,90,118,226,107);
triangle(137,66,90,118,30,77);
triangle(137,66,90,118,226,142);
triangle(137,66,90,118,183,209);
triangle(137,66,125,142,49,129);
fill(214, 136, 0);
triangle(137,66,90,118,159,173);
triangle(137,67,70,127,114,131);
triangle(137,66,90,118,59,82);
triangle(128,74,110,131,99,39);
triangle(122,66,119,132,175,25);
triangle(271,50,51,132,151,66);
triangle(205,106,64,122,157,74);
triangle(205,130,65,125,169,109);
fill(225, 250, 0);
triangle(187,104,76,88,116,66);
triangle(171,31,128,88,114,75);
triangle(240,57,128,101,114,75);
triangle(184,125,111,109,151,96);
triangle(142,146,99,109,151,96);
triangle(77,121,151,115,132,73);
triangle(71,87,151,115,132,73);
}
};

var scene8=function(){
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);
stroke(189, 255, 189);
strokeWeight(5);
line(292,289,339,204);
fill(189, 255, 189);
textFont(font1,14);
text("Oh Yeah. I can't wait! ",255,196);

ohnoesEvil(183,259);
};

var scene9=function(){
background(255, 255, 255);
fill(0, 0, 0);
textSize(25);
text("After Duskpin sees what's really\ngoing on, she and the other \navatars try to make a plan...",33,203);

};

var scene10=function(){
background(132,0,255);
textAlign(CENTER);
fill(9, 40, 133);
ellipse(200,200,400,400);
image(getImage("avatars/aqualine-ultimate"), 130, 1);
image(getImage("avatars/leafers-ultimate"), 280, 100);
pushMatrix();
scale(-1,1);
image(getImage("avatars/duskpin-ultimate"), -250, 250);
image(getImage("avatars/starky-ultimate"), -107, 96);
popMatrix();
fill(143, 136, 136);
ellipse(200,200,100,100);
fill(0, 0, 0);
strokeWeight(5);
line(200,150,200,247);
line(170,160,170,237);
line(230,160,230,237);
line(150,200,247,200);
line(162,230,237,230);
line(162,170,237,170);
fill(255, 235, 15);
textSize(18);
text("Calling all avatars! \nReport to the meeting room!",190,200);
};

var scene11=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

//text
stroke(56,56,56);
strokeWeight(5);
line(108,92,59,150);
fill(56, 56, 56);
text("We must make a plan \nto stop Oh Noes!",100,59);
};

var scene12=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

//text
stroke(94, 191, 255);
strokeWeight(5);
line(211,70,173,74);

textAlign(LEFT, BASELINE);
fill(94, 191, 255);
text("How about we take a \nnuclear reactor to power \na giant claw, which will...",9,24);
};

var scene13=function(){
stroke(0, 0, 0);
background(0, 115, 255);
drawamongGuy(guyX,300);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

//text
stroke(209, 0, 0);
strokeWeight(5);
line(203,250,192,290);
fill(209, 0, 0);
text("Hi guys! I got here \nas fast as I could!",106,218);
textSize(20);
text("Special guest: \n Among Us Guy!",250,350);
};

var scene14=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

//text
stroke(209, 0, 0);
strokeWeight(5);

line(143,149,150,278);
stroke(0, 0, 0);
drawamongGuy(150,300);
text("Fine! (But I think Leafers \nis pretty sus.)",60,121);

fill(94, 191, 255);
stroke(94, 191, 255);
strokeWeight(5);
line(208,70,138,50);
text("What?!? Would you \nget out of here!?",2,40);

fill(122, 255, 115);
stroke(122, 255, 115);
line(255,168,183,195);
text("Hey!",167,212);

};

var scene15=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

stroke(215, 156, 255);
strokeWeight(5);
line(278,259,190,309);

//text
textSize(15);
textAlign(LEFT, BASELINE);
fill(215, 156, 255);
text("Ok. As I was saying, before I got so weirdly \ninterrupted: Your thing won't work and what we \nneed is a giant robot that will shoot lazers all \naround him and then...",3,329);
};

var scene16=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

stroke(122, 255, 115);
strokeWeight(5);
line(255,164,173,243);

//text
textAlign(LEFT, BASELINE);
fill(122, 255, 115);
text("How about we hit him with a bat.",9,258);
};

var scene17=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

stroke(56, 56, 56);
strokeWeight(5);
line(46,178,87,102);

//text
textAlign(LEFT, BASELINE);
fill(56, 56, 56);
text("Let's do that!",38,93);
};

var scene18=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

stroke(255, 255, 255);
strokeWeight(5);
line(272,250,205,159);
line(232,70,207,159);
line(254,163,206,160);

//text
textAlign(LEFT, BASELINE);
fill(255, 255, 255);
textSize(25);
text("YAY!!!",127,173);
};

var scene19=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

stroke(215, 151, 255);
strokeWeight(5);
line(272,261,205,183);



//text
textAlign(LEFT, BASELINE);
fill(215, 151, 255);
textSize(15);
text("I agree with leafers, although \nthis is a little stressful.",56,173);
};

var scene20=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);



image(winston,winstonX,245,100,100);
if(winstonX>100&&winstonX<200){
stroke(255, 242, 0);
strokeWeight(5);
line(winstonX+50,284,200,200);
//text
textAlign(LEFT, BASELINE);
fill(255, 242, 0);
textSize(15);
text("Here Duskpin, have a donut.",112,186);
}

if(winstonX<500){
winstonX+=1.5;
}
if(winstonX<188){
noStroke();
fill(245, 135, 255);
ellipse(winstonX+100,270,20,20);
fill(125, 100, 49);
ellipse(winstonX+100,270,10,10);
}
if(winstonX>188){
noStroke();
fill(245, 135, 255);
ellipse(288,270,20,20);
fill(125, 100, 49);
ellipse(288,270,10,10);
fill(94, 191, 255);
stroke(94, 191, 255);
line(100,30,200,50);
text("Good ol' Winston.",20,20);
}
};

var scene21=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

//donut
noStroke();
fill(245, 135, 255);
ellipse(288,270,20,20);
fill(125, 100, 49);
ellipse(288,270,10,10);

//text
fill(215, 151, 255);
stroke(215,151,255);
strokeWeight(5);
text("Winston is so nice! Unlike \nyou Leafers.",69,193);
line(159,199,263,249);
};

var scene22=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

//donut
noStroke();
fill(245, 135, 255);
ellipse(288,270,20,20);
fill(125, 100, 49);
ellipse(288,270,10,10);

//text
fill(122, 255, 115);
stroke(122,255,115);
text("Hey! What did I do!?",110,147);
line(189,153,252,161);
};

var scene23=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

//donut
noStroke();
fill(245, 135, 255);
ellipse(288,270,20,20);
fill(125, 100, 49);
ellipse(288,270,10,10);

//text
fill(215, 151, 255);
stroke(215,151,255);
strokeWeight(5);
text("You never give people donuts \nto help them.",56,193);
line(159,199,263,249);
};

var scene24=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

//donut
noStroke();
fill(245, 135, 255);
ellipse(288,270,20,20);
fill(125, 100, 49);
ellipse(288,270,10,10);

//text
fill(122, 255, 115);
stroke(122,255,115);
text("Donuts make \npeople fat!",108,147);
line(189,153,252,161);
};

var scene25=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

//donut
noStroke();
fill(245, 135, 255);
ellipse(288,270,20,20);
fill(125, 100, 49);
ellipse(288,270,10,10);

//text
fill(122, 255, 115);
stroke(122,255,115);
text("*Bicker Bicker*",108,147);
line(189,153,252,161);
stroke(215, 151, 255);
fill(215, 151, 255);
text("*Bicker Bicker*",88,198);
line(151,206,279,253);

};

var scene26=function(){
background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

//donut
noStroke();
fill(245, 135, 255);
ellipse(288,270,20,20);
fill(125, 100, 49);
ellipse(288,270,10,10);

//text
fill(56, 56, 56);
stroke(56,56,56);
text("Guys, Stop! Let's go \ndefeat Oh Noes!",19,88);
line(95,115,51,173);
};

var scene27=function(){
background(0, 200, 255);
noStroke();
fill(0, 115, 0);
rect(0,220,400,180);
fill(0, 113, 189);
rect(292,75,72,168);
fill(179, 0, 0);
rect(20,75,72,168);
fill(56, 56, 56);
rect(123,151,133,94);

for(var windowX=23;windowX<92;windowX+=15){
for(var windowY=78;windowY<200;windowY+=20){
fill(0, 0, 0);
rect(windowX,windowY,7,13);
}}
for(var window2X=294;window2X<364;window2X+=15){
for(var window2Y=78;window2Y<200;window2Y+=20){
fill(0, 0, 0);
rect(window2X,window2Y,7,13);
}}
for(var window3X=126;window3X<256;window3X+=36){
for(var window3Y=155;window3Y<200;window3Y+=25){
fill(0, 0, 0);
rect(window3X,window3Y,15,15);
}}

fill(0, 0, 0);
rect(46,223,20,20);
rect(319,223,20,20);
rect(177,225,20,20);
//clouds & sun
fill(235, 223, 0);
ellipse(20,20,50,50);
fill(66, 66, 66);
for(var cloudX=112;cloudX<274;cloudX+=13){
ellipse(cloudX,110,30,30);
}
for(var cloud2X=125;cloud2X<260;cloud2X+=13){
ellipse(cloud2X,90,30,30);
}
fill(0,0,0,100);
quad(99,252,284,247,276,123,103,123);
strokeWeight(5);
stroke(219, 227, 0);
line(102,140,118,125);
line(102,140,116,167);
line(102,197,116,167);
line(102,197,116,230);

line(265,140,256,125);
line(266,140,262,167);
line(277,197,261,167);
line(277,197,268,230);

textSize(25);
var f = createFont("serif");
textFont(f);
fill(0, 0, 0);
text("Meanwhile again at Oh Noes' base...", 30, 63);
};

var scene28=function(){
    var f = createFont("arial");
    textFont(f);
OhNoesX=100;
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);

stroke(189,255, 189);
strokeWeight(5);
line(231,290,326,198);
fill(189, 255, 189);
textSize(15);
text("Anything new boss?",248,188);

ohnoesEvil(OhNoesX,259);
};

var scene29=function(){
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);

stroke(195, 199, 145);
strokeWeight(5);
line(446,216,326,198);
fill(195, 199, 145);
textSize(15);
text("???: Yes. The avatars are going to hit \nyou with a bat.",138,188);

ohnoesEvil(OhNoesX,259);
};

var scene30=function(){
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);

fill(189, 255, 189);
textSize(15);
text("",138,188);

ohnoesEvil(OhNoesX,259);

};

var scene31=function(){
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);

fill(189, 255, 189);
stroke(189, 255, 189);
textSize(15);
text("Hey Boss. Why do you hate the avatars?",69,188);
line(314,198,229,279);

ohnoesEvil(OhNoesX,259);

};

var scene32=function(){
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);

ohnoesEvil(OhNoesX,259);

fill(195, 199, 145);
stroke(195, 199, 145);
textSize(15);
text("???: I was never appreciated for my efforts, and was\nalways overshadowed\nby the bigger avatars.",38,188);
line(207,198,456,279);



};

var scene33=function(){
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);

fill(189, 255, 189);
stroke(189, 255, 189);
textSize(15);
text("Now I understand just how mean \nthe big-shot avatars are.",60,173);
line(240,186,228,279);

ohnoesEvil(OhNoesX,259);

};

var scene34=function(){
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);

ohnoesEvil(OhNoesX,259);

fill(195, 199, 145);
stroke(195, 199, 145);
textSize(15);
text("???: Which means that we're lucky that we captured two\n already!",20,188);
line(207,198,456,279);


};

var scene35=function(){
noStroke();
   background(74, 74, 74);
    fill(41,41,41);
    rect(0,300,400,100);
    
    fill(156, 151, 151);
    rect(70,150,258,25);
    rect(70,300,258,25);
    image(pi,90,180);
    image(prime,180,180);
for(var barX=80;barX<316;barX+=44){
fill(56, 56, 56);
rect(barX,175,15,125);
}



strokeWeight(6);
stroke(255, 0, 0);
line(150,180,125,100);
fill(255, 0, 0);
text("You won't get away with this!",20,90);
};

var scene36=function(){
noStroke();
   background(74, 74, 74);
    fill(41,41,41);
    rect(0,300,400,100);
    
    fill(156, 151, 151);
    rect(70,150,258,25);
    rect(70,300,258,25);
    image(pi,90,180);
    image(prime,180,180);
for(var barX=80;barX<316;barX+=44){
fill(56, 56, 56);
rect(barX,175,15,125);
}

strokeWeight(6);
stroke(182, 191, 21);
line(250,203,328,97);
fill(182, 191, 21);
text("You think we could use my shell and your fire \nbreath to bust out of this thing?",96,90);
};

var scene37=function(){
noStroke();
   background(74, 74, 74);
    fill(41,41,41);
    rect(0,300,400,100);
    
    fill(156, 151, 151);
    rect(70,150,258,25);
    rect(70,300,258,25);
    image(pi,90,180);
    image(prime,180,180);
for(var barX=80;barX<316;barX+=44){
fill(56, 56, 56);
rect(barX,175,15,125);
}

strokeWeight(6);
stroke(255, 64, 64);
line(150,190,125,147);
fill(255, 64, 64);
text("Yeah! Let's start now, while they have their backs to us.\n\nvar flameOn=false;\nvar meltBars=false;\nif (flameOn === true){meltBars = true}",20,21);
};

var scene38=function(){noStroke();
   background(74, 74, 74);
    fill(41,41,41);
    rect(0,300,400,100);
    
    fill(156, 151, 151);
    rect(70,150,258,25);
    rect(70,300,258,25);
    image(pi,90,180);
    image(prime,180,180);
for(var barX=80;barX<316;barX+=44){
fill(56, 56, 56);
rect(barX,175,15,125);
}

strokeWeight(6);
stroke(255, 64, 64);
line(150,190,125,147);
fill(255, 64, 64);
text("\nvar flameOn=fal;\nvar meltBars=false;\nif (flameOn === true){meltBars = true}",20,21);};

var scene39=function(){
noStroke();
background(74, 74, 74);
    fill(41,41,41);
    rect(0,300,400,100);
    
    fill(156, 151, 151);
    rect(70,150,258,25);
    rect(70,300,258,25);
    image(pi,90,180);
    image(prime,180,180);
for(var barX=80;barX<316;barX+=44){
fill(56, 56, 56);
rect(barX,175,15,125);
}

strokeWeight(6);
stroke(255, 64, 64);
line(150,190,125,147);
fill(255, 64, 64);
text("var flameOn=;\nvar meltBars=false;\nif (flameOn === true){meltBars = true}",20,73);
};

var scene40=function(){noStroke();
background(74, 74, 74);
    fill(41,41,41);
    rect(0,300,400,100);
    
    fill(156, 151, 151);
    rect(70,150,258,25);
    rect(70,300,258,25);
    image(pi,90,180);
    image(prime,180,180);
for(var barX=80;barX<316;barX+=44){
fill(56, 56, 56);
rect(barX,175,15,125);
}

strokeWeight(6);
stroke(255, 64, 64);
line(150,190,125,147);
fill(255, 64, 64);
text("var flameOn=tr;\nvar meltBars=false;\nif (flameOn === true){meltBars = true}",20,73);};

var scene41=function(){noStroke();
background(74, 74, 74);
    fill(41,41,41);
    rect(0,300,400,100);
    
    fill(156, 151, 151);
    rect(70,150,258,25);
    rect(70,300,258,25);
    image(pi,90,180);
    image(prime,180,180);
for(var barX=80;barX<316;barX+=44){
fill(56, 56, 56);
rect(barX,175,15,125);
}

strokeWeight(6);
stroke(255, 64, 64);
line(150,190,125,147);
fill(255, 64, 64);
text("var flameOn=true;\nvar meltBars=false;\nif (flameOn === true){meltBars = true}",20,73);};

var scene42=function(){
background(74, 74, 74);
    fill(41,41,41);
    rect(0,300,400,100);
    
    fill(156, 151, 151);
    rect(70,150,258,25);
    rect(70,300,258,25);
    image(pi,90,180);
    image(prime,180,180);
    fill(224, 0, 0);
    triangle(95,236,133,228,123,207);
    fill(255, 0, 0);
    text("SIZZZZZZZ",100,130);
for(var barX=80;barX<316;barX+=44){
fill(56, 56, 56);
rect(barX,175,15,125);
}

noStroke();
};

var scene43=function(){
    background(74, 74, 74);
    fill(41,41,41);
    rect(0,300,400,100);
    
    fill(156, 151, 151);
    rect(70,150,258,25);
    rect(70,300,258,25);
    image(pi,90,180);
    image(prime,180,180);
    fill(224, 0, 0);
    triangle(95,236,133,228,123,207);
    fill(255, 0, 0);
    text("SIZZZZZZZZZZZZZ",100,130);
for(var barX=80;barX<316;barX+=44){
fill(56, 56, 56);
rect(barX,barY,15,barH);
}
if(barH>115){
barH-=0.1;
barY+=0.1;
}
if(barH<=115){
fill(255, 0, 0);
text("*DENT*",300,130);
}
noStroke();};

var scene44=function(){
background(74, 74, 74);
fill(41,41,41);
    rect(0,300,400,100);
    
    fill(156, 151, 151);
    rect(70,150,258,25);
    rect(70,300,258,25);
    image(pi,90,180);
    image(prime,180,180);
    
for(var barX=80;barX<316;barX+=44){
fill(56, 56, 56);
rect(barX,barY,15,barH);
}
strokeWeight(6);
stroke(255, 64, 64);
line(150,190,202,80);
fill(255, 64, 64);
text("Ok. I weakened them. Now you hit them with your shell.",20,73);
noStroke();
};

var scene45=function(){
noStroke();
   background(74, 74, 74);
    fill(41,41,41);
    rect(0,300,400,100);
    
    fill(156, 151, 151);
    rect(70,150,258,25);
    rect(70,300,258,25);
    image(pi,90,180);
    image(prime,180,180);
for(var barX=80;barX<316;barX+=44){
fill(56, 56, 56);
rect(barX,barY,15,barH);
}

strokeWeight(6);
stroke(182, 191, 21);
line(250,203,328,97);
fill(182, 191, 21);
text("Ok. Ready. Steady. Go!!!",100,90);
};

var scene46=function(){
background(74, 74, 74);
fill(212, 184, 0);
noStroke();
ellipse(200,200,375,376);
fill(0, 0, 0);
textSize(100);
textAlign(CENTER,CENTER);
text("BOOM!",200,200);
};

var scene47=function(){
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);

fill(195, 199, 145);
stroke(195, 199, 145);
textSize(15);
textAlign(LEFT,BASELINE);
text("???: We must destroy Khan Academy!!!",96,183);
line(207,198,450,279);

ohnoesEvil(OhNoesX,259);
};

var scene48=function(){
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);

fill(195, 199, 145);
stroke(195, 199, 145);
textSize(15);
text("???: Hey! Look out!",151,188);
line(207,198,451,279);

ohnoesEvil(OhNoesX,259);};

var scene49=function(){
batX=75;
batY=254;
batX=75;
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);

fill(189, 255, 189);
stroke(189, 255, 189);
textSize(15);
text("Wait. What? ",155,185);
line(198,198,190,279);

ohnoesEvil(OhNoesX,259);};

var scene50=function(){
batX=75;
batY=254;
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);

fill(189, 255, 189);
stroke(189, 255, 189);
textSize(15);
text("*gasp*",155,185);


ohnoesEvil(OhNoesX,259);


noStroke();
image(johnny,-19,226);

fill(205,133,63);
rect(batX,batY,13,50,3);
quad(batX+3,batY+57,batX+11,batY+57,batX+13,batY+46,batX,batY+46);
rect(batX+3,batY+57,8,13);
fill(255, 255, 255);
rect(batX+3,batY+57,8,2);
rect(batX+3,batY+64,8,2);
fill(0, 116, 204);
rect(batX+3,batY+61,8,2);
rect(batX+3,batY+67,8,2);

};

var scene51=function(){
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);

fill(189, 255, 189);
stroke(189, 255, 189);
textSize(15);
text("*gasp*",155,185);


ohnoesEvil(OhNoesX,259);


noStroke();
image(johnny,-19,226);
rotate(batRotate);
fill(205,133,63);
rect(batX,batY,13,50,3);
quad(batX+3,batY+57,batX+11,batY+57,batX+13,batY+46,batX,batY+46);
rect(batX+3,batY+57,8,13);
fill(255, 255, 255);
rect(batX+3,batY+57,8,2);
rect(batX+3,batY+64,8,2);
fill(0, 116, 204);
rect(batX+3,batY+61,8,2);
rect(batX+3,batY+67,8,2);
rotate(antiRotate);

};

var scene52=function(){
batX=309;
batY=29;
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);

fill(189, 255, 189);
stroke(189, 255, 189);
textSize(15);
text("*gasp*",155,185);


ohnoesEvil(OhNoesX,259);


noStroke();
image(johnny,-19,226);
rotate(60);
fill(205,133,63);
rect(batX,batY,13,50,3);
quad(batX+3,batY+57,batX+11,batY+57,batX+13,batY+46,batX,batY+46);
rect(batX+3,batY+57,8,13);
fill(255, 255, 255);
rect(batX+3,batY+57,8,2);
rect(batX+3,batY+64,8,2);
fill(0, 116, 204);
rect(batX+3,batY+61,8,2);
rect(batX+3,batY+67,8,2);
rotate(-60);
};

var scene53=function(){
OhNoesX=-306;
noStroke();
background(64, 64, 64);
fill(41, 41, 41);
rect(0,300,400,100);




rotate(-78);
ohnoesEvil(OhNoesX,198);
rotate(78);

noStroke();
image(johnny,-19,226);
rotate(60);
fill(205,133,63);
rect(batX,batY,13,50,3);
quad(batX+3,batY+57,batX+11,batY+57,batX+13,batY+46,batX,batY+46);
rect(batX+3,batY+57,8,13);
fill(255, 255, 255);
rect(batX+3,batY+57,8,2);
rect(batX+3,batY+64,8,2);
fill(0, 116, 204);
rect(batX+3,batY+61,8,2);
rect(batX+3,batY+67,8,2);
rotate(-60);
stroke(0, 0, 0);
strokeWeight(10);
line(173,256,190,278);
line(173,275,190,258);
line(180,300,190,315);
line(173,314,190,299);
};

var scene54=function(){
var f = createFont("monospace");
textFont(f);
background(156, 148, 156);
fill(0, 0, 0);
textSize(22);
textAlign(CENTER,CENTER);
text("Meanwhile, at the Avatar HQ...",200,200);
};

var scene55=function(){
background(132,0,255);
textAlign(CENTER);
fill(9, 40, 133);
ellipse(200,200,400,400);

var f = createFont("arial");
textFont(f);
pushMatrix();
scale(-1,1);
image(getImage("avatars/duskpin-ultimate"), -250, 267);
image(getImage("avatars/starky-ultimate"), -114, 34);
image(getImage("avatars/aqualine-ultimate"), -230, 26);
image(getImage("avatars/leafers-ultimate"), -127, 247);
popMatrix();
fill(143, 136, 136);
ellipse(200,200,100,100);
fill(0, 0, 0);
strokeWeight(5);
line(200,150,200,247);
line(170,160,170,237);
line(230,160,230,237);
line(150,200,247,200);
line(162,230,237,230);
line(162,170,237,170);
fill(230, 127, 0);
textSize(18);
text("Avatars, this is \nHopper speaking, \nI've got some news: \nOh Noes \nwas tracked down \nand caught, but \nbefore they busted \nin they heard him \ntalking to someone.",320,20);
};

var scene56=function(){
background(132,0,255);
textAlign(CENTER);
fill(9, 40, 133);
ellipse(200,200,400,400);

pushMatrix();
scale(-1,1);
image(getImage("avatars/duskpin-ultimate"), -250, 267);
image(getImage("avatars/starky-ultimate"), -114, 34);
image(getImage("avatars/aqualine-ultimate"), -230, 26);
image(getImage("avatars/leafers-ultimate"), -127, 247);
popMatrix();
fill(143, 136, 136);
ellipse(200,200,100,100);
fill(0, 0, 0);
strokeWeight(5);
line(200,150,200,247);
line(170,160,170,237);
line(230,160,230,237);
line(150,200,247,200);
line(162,230,237,230);
line(162,170,237,170);
fill(230, 127, 0);
textSize(18);
text("He is at the jail \ncurrently being \ninterrogated. You\nmust come \nimmediately.",330,150);
};

var scene57=function(){
background(201, 183, 201);
textSize(30);
fill(0, 0, 0);
text("Ten minutes later, at the jail...",200,200);
};

var scene58=function(){
background(117, 117, 117);
fill(61, 61, 61);
text("Cell Block A",370,90);
noStroke();
rect(0,270,400,130);
fill(153, 153, 153);
rect(211,131,13,138);
rect(311,131,13,138);
rect(211,131,190,13);
for(var barX=231;barX<311;barX+=21){
    fill(54, 54, 54);
    rect(barX,144,10,126);
}
for(var barX=331;barX<403;barX+=21){
    fill(54, 54, 54);
    rect(barX,144,10,126);
}

stroke(0, 0, 0);
strokeWeight(3);
line(55,238,52,274);
line(68,238,72,274);
line(88,238,92,274);


image(sherrif,35,138,80,80);
stroke(128, 77, 37);
fill(196, 189, 154);
rect(20,20,108,71);


image(winston,71,54,10,10);

noStroke();
fill(0, 0, 0);
rect(31,24,7,10);
rect(114,37,7,10);

fill(30, 0, 255);
rect(53,30,7,10);
rect(51,62,7,10);

fill(0, 196, 186);
rect(74,27,7,10);
rect(28,63,7,10);

fill(0, 173, 6);
rect(106,68,7,10);
rect(73,77,7,10);

fill(255, 0, 225);
rect(101,26,7,10);
rect(40,77,7,10);

fill(255, 255, 255);
rect(48,42,7,10);
rect(97,48,7,10);

strokeWeight(2);
stroke(255, 0, 0);
line(57,34,34,30);
line(51,51,34,30);
line(57,34,51,51);
line(71,58,51,50);
line(32,68,34,30);
line(32,68,53,45);
line(74,53,57,34);
line(32,68,44,82);
line(45,83,73,64);
line(45,83,56,67);
line(51,48,56,67);
line(70,61,56,67);
line(45,83,76,84);
line(78,64,76,84);
line(110,74,76,84);
line(110,74,81,62);
line(110,74,100,54);
line(100,54,82,58);
line(100,54,118,43);
line(105,31,118,43);
line(105,32,80,54);
line(105,31,80,31);
line(56,35,80,31);
line(77,52,77,31);


noStroke();
//desk
fill(82, 22, 22);
rect(20,264,12,14);
rect(120,264,12,14);
rect(18,209,116,57);

//chair
fill(0, 0, 0);
ellipse(52,271,8,8);
ellipse(72,271,8,8);
ellipse(92,271,8,8);
};

var scene59=function(){
background(117, 117, 117);
fill(61, 61, 61);
textSize(30);
text("Cell Block A",370,90);
noStroke();
rect(0,270,400,130);
fill(153, 153, 153);
rect(211,131,13,138);
rect(311,131,13,138);
rect(211,131,190,13);
for(var barX=231;barX<311;barX+=21){
    fill(54, 54, 54);
    rect(barX,144,10,126);
}
for(var barX=331;barX<403;barX+=21){
    fill(54, 54, 54);
    rect(barX,144,10,126);
}

stroke(0, 0, 0);
strokeWeight(3);
line(55,238,52,274);
line(68,238,72,274);
line(88,238,92,274);


image(sherrif,35,138,80,80);
stroke(128, 77, 37);
fill(196, 189, 154);
rect(20,20,108,71);


image(winston,71,54,10,10);

noStroke();
fill(0, 0, 0);
rect(31,24,7,10);
rect(114,37,7,10);

fill(30, 0, 255);
rect(53,30,7,10);
rect(51,62,7,10);

fill(0, 196, 186);
rect(74,27,7,10);
rect(28,63,7,10);

fill(0, 173, 6);
rect(106,68,7,10);
rect(73,77,7,10);

fill(255, 0, 225);
rect(101,26,7,10);
rect(40,77,7,10);

fill(255, 255, 255);
rect(48,42,7,10);
rect(97,48,7,10);

strokeWeight(2);
stroke(255, 0, 0);
line(57,34,34,30);
line(51,51,34,30);
line(57,34,51,51);
line(71,58,51,50);
line(32,68,34,30);
line(32,68,53,45);
line(74,53,57,34);
line(32,68,44,82);
line(45,83,73,64);
line(45,83,56,67);
line(51,48,56,67);
line(70,61,56,67);
line(45,83,76,84);
line(78,64,76,84);
line(110,74,76,84);
line(110,74,81,62);
line(110,74,100,54);
line(100,54,82,58);
line(100,54,118,43);
line(105,31,118,43);
line(105,32,80,54);
line(105,31,80,31);
line(56,35,80,31);
line(77,52,77,31);


noStroke();
//desk
fill(82, 22, 22);
rect(20,264,12,14);
rect(120,264,12,14);
rect(18,209,116,57);

//chair
fill(0, 0, 0);
ellipse(52,271,8,8);
ellipse(72,271,8,8);
ellipse(92,271,8,8);

pushMatrix();
scale(-1,1);
image(aqualine,-129,203,120,120);
image(duskpin,-111,226,120,120);
image(leafers,-91,260,120,120);
image(starky,-82,284,120,120);
popMatrix();
stroke(120, 120, 120);
strokeWeight(5);
line(147,307,50,335);
stroke(75, 191, 69);
line(147,306,91,313);
stroke(227, 156, 255);
line(147,306,104,287);
stroke(87, 233, 255);
line(147,306,120,272);
fill(255, 255, 255);
textSize(20);
text("We need to see Oh Noes!",268,314);
};

var scene60=function(){
background(117, 117, 117);
fill(61, 61, 61);
textSize(30);
text("Cell Block A",370,90);
noStroke();
rect(0,270,400,130);
fill(153, 153, 153);
rect(211,131,13,138);
rect(311,131,13,138);
rect(211,131,190,13);
for(var barX=231;barX<311;barX+=21){
    fill(54, 54, 54);
    rect(barX,144,10,126);
}
for(var barX=331;barX<403;barX+=21){
    fill(54, 54, 54);
    rect(barX,144,10,126);
}

stroke(0, 0, 0);
strokeWeight(3);
line(55,238,52,274);
line(68,238,72,274);
line(88,238,92,274);


image(sherrif,35,138,80,80);
stroke(128, 77, 37);
fill(196, 189, 154);
rect(20,20,108,71);


image(winston,71,54,10,10);

noStroke();
fill(0, 0, 0);
rect(31,24,7,10);
rect(114,37,7,10);

fill(30, 0, 255);
rect(53,30,7,10);
rect(51,62,7,10);

fill(0, 196, 186);
rect(74,27,7,10);
rect(28,63,7,10);

fill(0, 173, 6);
rect(106,68,7,10);
rect(73,77,7,10);

fill(255, 0, 225);
rect(101,26,7,10);
rect(40,77,7,10);

fill(255, 255, 255);
rect(48,42,7,10);
rect(97,48,7,10);

strokeWeight(2);
stroke(255, 0, 0);
line(57,34,34,30);
line(51,51,34,30);
line(57,34,51,51);
line(71,58,51,50);
line(32,68,34,30);
line(32,68,53,45);
line(74,53,57,34);
line(32,68,44,82);
line(45,83,73,64);
line(45,83,56,67);
line(51,48,56,67);
line(70,61,56,67);
line(45,83,76,84);
line(78,64,76,84);
line(110,74,76,84);
line(110,74,81,62);
line(110,74,100,54);
line(100,54,82,58);
line(100,54,118,43);
line(105,31,118,43);
line(105,32,80,54);
line(105,31,80,31);
line(56,35,80,31);
line(77,52,77,31);


noStroke();
//desk
fill(82, 22, 22);
rect(20,264,12,14);
rect(120,264,12,14);
rect(18,209,116,57);

//chair
fill(0, 0, 0);
ellipse(52,271,8,8);
ellipse(72,271,8,8);
ellipse(92,271,8,8);

pushMatrix();
scale(-1,1);
image(aqualine,-129,203,120,120);
image(duskpin,-111,226,120,120);
image(leafers,-91,260,120,120);
image(starky,-82,284,120,120);
popMatrix();
stroke(184, 0, 0);
strokeWeight(5);
line(129,130,91,165);

fill(184, 0, 0);
textSize(20);
text("Okay. Just walk down that hall.\nBe careful though. Like most \ncriminals, he may be...\ntricky, and try to lie to you.",250,40);

stroke(94, 191, 255);
line(140,310,110,275);

fill(94, 191, 255);
text("Thank you, Sheriff Hal.",250,330);
    
};

var scene61=function(){
background(117, 117, 117);
fill(61, 61, 61);
noStroke();
rect(0,270,400,130);
stroke(94, 44, 44);
fill(89, 56, 35);
rect(140,107,120,160);
fill(0, 0, 0);
text("Interrogation",200,152);

pushMatrix();
scale(-1,1);
image(aqualine,-129,203,120,120);
image(duskpin,-111,226,120,120);
image(leafers,-91,260,120,120);
image(starky,-82,284,120,120);
popMatrix();
};

var scene62=function(){
background(0);
fill(176, 176, 176);
stroke(150, 150, 150);
rect(40,61,320,230);
fill(59, 21, 21);
noStroke();
rect(126,248,121,15);
rect(128,248,12,38);
rect(232,248,12,38);
fill(0, 0, 0);
text("DONALD'S OFFICE",190,90);
image(johnny2,42,199,87,87);
pushMatrix();
scale(-1,1);
image(OhNoes,-338,203,87,87);
popMatrix();
strokeWeight(5);
stroke(112, 112, 112);
line(103,158,97,211);
fill(112, 112, 112);
text("Who do you work for?",148,145);
};

var scene63=function(){
background(0);
fill(176, 176, 176);
stroke(150, 150, 150);
rect(40,61,320,230);
fill(59, 21, 21);
noStroke();
rect(126,248,121,15);
rect(128,248,12,38);
rect(232,248,12,38);
fill(0, 0, 0);
text("DONALD'S OFFICE",190,90);
image(johnny2,42,199,87,87);
pushMatrix();
scale(-1,1);
image(OhNoes,-338,203,87,87);
popMatrix();
strokeWeight(5);
stroke(182, 237, 184);
line(157,158,249,232);
fill(182, 237, 182);
text("I will never tell you!",148,145);
};

var scene64=function(){
background(0);
fill(176, 176, 176);
stroke(150, 150, 150);
rect(40,61,320,230);
fill(59, 21, 21);
noStroke();
rect(126,248,121,15);
rect(128,248,12,38);
rect(232,248,12,38);
fill(0, 0, 0);
text("DONALD'S OFFICE",190,90);
image(johnny2,42,199,87,87);
pushMatrix();
scale(-1,1);
image(OhNoes,-338,203,87,87);
popMatrix();
strokeWeight(5);
stroke(112, 112, 112);
line(103,158,97,211);
fill(112, 112, 112);
text("I'll give you a lollipop. 🍭",155,145);
};

var scene65=function(){
background(0);
fill(176, 176, 176);
stroke(150, 150, 150);
rect(40,61,320,230);
fill(59, 21, 21);
noStroke();
rect(126,248,121,15);
rect(128,248,12,38);
rect(232,248,12,38);
fill(0, 0, 0);
text("DONALD'S OFFICE",190,90);
image(johnny2,42,199,87,87);
pushMatrix();
scale(-1,1);
image(OhNoes,-338,203,87,87);
popMatrix();
strokeWeight(5);
stroke(182, 237, 184);
line(157,158,249,232);
fill(182, 237, 182);
text("Oh. Okay, I work for Winston.",198,145);
};

var scene66=function(){
background(0);
fill(176, 176, 176);
stroke(150, 150, 150);
rect(40,61,320,230);
fill(59, 21, 21);
noStroke();
rect(126,248,121,15);
rect(128,248,12,38);
rect(232,248,12,38);
fill(0, 0, 0);
text("DONALD'S OFFICE",190,90);
image(johnny2,42,199,87,87);
pushMatrix();
scale(-1,1);
image(OhNoes,-338,203,87,87);
popMatrix();
strokeWeight(5);
stroke(112, 112, 112);
line(103,158,97,211);
fill(112, 112, 112);
text("You are lying. Tell me\n who you work for!",148,125);
};

var scene67=function(){
background(0);
fill(176, 176, 176);
stroke(150, 150, 150);
rect(40,61,320,230);
fill(59, 21, 21);
noStroke();
rect(126,248,121,15);
rect(128,248,12,38);
rect(232,248,12,38);
fill(0, 0, 0);
textSize(20);
text("DONALD'S OFFICE",190,90);
image(johnny2,42,199,87,87);
pushMatrix();
scale(-1,1);
image(OhNoes,-338,203,87,87);
popMatrix();
pushMatrix();
scale(-1,1);
image(aqualine,-129,203,120,120);
image(duskpin,-111,226,120,120);
image(leafers,-91,260,120,120);
image(starky,-82,284,120,120);
popMatrix();

strokeWeight(5);
stroke(120, 120, 120);
strokeWeight(5);
line(147,307,50,335);
stroke(75, 191, 69);
line(147,306,91,313);
stroke(227, 156, 255);
line(147,306,104,287);
stroke(87, 233, 255);
line(147,306,120,272);
fill(255, 255, 255);
text("Oh Noes! Tell the truth.",260,313);
textSize(15);
};

var scene68=function(){
background(0);
textSize(15);
fill(176, 176, 176);
stroke(150, 150, 150);
rect(40,61,320,230);
fill(59, 21, 21);
noStroke();
rect(126,248,121,15);
rect(128,248,12,38);
rect(232,248,12,38);
fill(0, 0, 0);
textSize(20);
text("DONALD'S OFFICE",190,90);
image(johnny2,42,199,87,87);
pushMatrix();
scale(-1,1);
image(OhNoes,-338,203,87,87);
popMatrix();
pushMatrix();
scale(-1,1);
image(aqualine,-129,203,120,120);
image(duskpin,-111,226,120,120);
image(leafers,-91,260,120,120);
image(starky,-82,284,120,120);
popMatrix();
image(piceratops,293,237);
image(prime,298,277);

strokeWeight(5);
stroke(199, 189, 0);
strokeWeight(5);
line(200,70,293,351);
fill(199, 189, 0);
textAlign(CENTER);
textFont(font1,15);
text("Oh guys, you will not believe what happened!\n Oh Noes and Winston worked together and\nthey kidnapped us! Uhhhh, did we miss something?",200,16);

stroke(120, 120, 120);
strokeWeight(5);
line(147,377,50,335);
fill(120, 120, 120);
text("That traitor! \nHow could he?!",210,360);
stroke(75, 191, 69);
line(147,306,91,313);
stroke(227, 156, 255);
line(147,306,104,287);
stroke(87, 233, 255);
line(147,306,120,272);
fill(255, 255, 255);
text("WHAT?!?!!",200,320);
};

var scene69=function(){
background(0);
fill(176, 176, 176);
stroke(150, 150, 150);
rect(40,61,320,230);
fill(59, 21, 21);
noStroke();
rect(126,248,121,15);
rect(128,248,12,38);
rect(232,248,12,38);
fill(0, 0, 0);
textSize(20);
text("DONALD'S OFFICE",110,90);
image(johnny2,42,199,87,87);
pushMatrix();
scale(-1,1);
image(OhNoes,-338,203,87,87);
popMatrix();
pushMatrix();
scale(-1,1);
image(aqualine,-129,203,120,120);
image(duskpin,-111,226,120,120);
image(leafers,-91,260,120,120);
image(starky,-82,284,120,120);
popMatrix();
image(piceratops,293,237);
image(prime,298,277);

strokeWeight(5);
stroke(112, 112, 112);
line(103,158,97,211);
fill(112, 112, 112);
textAlign(LEFT);
textSize(15);
text("What is his weakness?",65,149);
};

var scene70=function(){
background(0);
textSize(15);
fill(176, 176, 176);
stroke(150, 150, 150);
rect(40,61,320,230);
fill(59, 21, 21);
noStroke();
rect(126,248,121,15);
rect(128,248,12,38);
rect(232,248,12,38);
fill(0, 0, 0);
textSize(20);
text("DONALD'S OFFICE",100,90);
image(johnny2,42,199,87,87);
pushMatrix();
scale(-1,1);
image(OhNoes,-338,203,87,87);
popMatrix();
pushMatrix();
scale(-1,1);
image(aqualine,-129,203,120,120);
image(duskpin,-111,226,120,120);
image(leafers,-91,260,120,120);
image(starky,-82,284,120,120);
popMatrix();
image(piceratops,293,237);
image(prime,298,277);

strokeWeight(5);
textSize(15);
stroke(182, 237, 184);
line(157,158,249,232);
fill(182, 237, 182);
text("A REALLY good frosted donut.\nI will send the blueprint for it over to\nyour base immediately.",80,110);
text("_______",92,110);
stroke(122, 255, 115);
fill(122, 255, 115);
line(100,320,120,330);
text("Maybe Sam could make it! \nHe's good with technology.",130,320);
};

var scene71=function(){
    background(0, 0, 0);
    fill(255, 255, 255);
    textFont(font2,90);
    text("Back at\nthe base...",15,170);
};

var scene72=function(){
    background(0, 115, 255);


//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

image(sam,200,200);

fill(0, 85, 255);
rect(130,140,100,100);
textFont(font1,15);
strokeWeight(5);
stroke(0, 247, 255);
line(350,100,300,200);
fill(0, 247, 255);

text("Hmm, what's this?",258,90);
};

var scene73=function(){
    background(0, 115, 255);

image(getImage("avatars/leafers-ultimate"), 253, 67);



pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
image(prime,-120,225);
image(getImage("avatars/aqualine-ultimate"), -189, 14);
image(getImage("avatars/duskpin-ultimate"), -199, 276);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);
fill(0, 85, 255);
rect(130,140,100,100);

image(sam,255,185);
image(pi,290,290);


//text
fill(56, 56, 56);
stroke(56,56,56);
text("Hi Sam!",12,94);
line(56,96,51,173);

stroke(0, 201, 212);
line(321,61,300,200);
fill(0, 201, 212);
textSize(15);
text("Hey there Starky. There\n is this strange blue \n paper on the meeting\n desk here.",230,17);
};

var scene74=function(){
    background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
image(sam,200,200);

pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
image(prime,-120,250);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);
fill(0, 85, 255);
rect(130,140,100,100);

image(sam,200,200);
image(pi,290,290);
image(hopper,100,250);


//text
fill(56, 56, 56);
stroke(56,56,56);
text("But wait!",100,100);
line(90,115,51,173);

stroke(255,187,0);
line(200,150,180,240);
fill(255, 187, 0);
textSize(15);
text("Hey Guys! I'm going to\n go try and stop Winston!",200,120);
};

var scene75=function(){
    background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
image(sam,200,200);

pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
image(prime,-120,250);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);
fill(0, 85, 255);
rect(130,140,100,100);

image(sam,200,200);
image(pi,290,290);


//text
fill(56, 56, 56);
stroke(56,56,56);
text("Ugh. This must be the \nblueprint Oh Noes sent us.",1,75);
line(95,100,51,173);

stroke(234, 0, 255);
line(250,190,300,200);
fill(234, 0, 255);
textSize(15);
text("But it's blank!",200,180);

stroke(255, 0, 0);
line(250,350,300,330);
fill(255, 0, 0);
textSize(15);
text("This is going \nby too fast!",150,350);
};

var scene76=function(){
    background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 280, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
image(sam,200,200);

pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
image(prime,-120,250);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);
fill(0, 85, 255);
rect(130,140,100,100);

image(sam,200,200);
image(pi,290,290);


//text
fill(245, 237, 17);
stroke(245,237,17);
text("I'm on it!",100,150);
line(95,155,51,280);

stroke(0, 255, 26);
line(250,100,280,120);
fill(0, 255, 26);
textSize(15);
text("Flip it over Primosaur!",100,90);
};

var scene77=function(){
    var f = createFont("fantasy");
    textFont(f);
    background(0, 0, 0);
    fill(255, 255, 255);
    textAlign(CENTER);
    textSize(40);
    text("Meanwhile... \n(again)",150,170);
    textAlign(LEFT);
};

var scene78=function(){
    var f = createFont("arial");
    textFont(f);
    background(0, 255, 255);
    stroke(0, 0, 0);
    drawamongGuy(200,200);
    textSize(15);
    text("Welp, looks like this is the end.",155,150);
    stroke(255, 0, 0);
    line(200,180,220,160);
    fill(255, 255, 255);
    stroke(255, 255, 255);
    ellipse(300,50,100,70);
    ellipse(100,350,100,70);
};

var scene79=function(){
    background(0, 255, 255);
    stroke(0, 0, 0);
    pushMatrix();
    translate(100,-50);
    rotate(22);
    drawamongGuy(200,200);
    textSize(15);
    text("Man, I had a good run too.",130,150);
    stroke(255, 0, 0);
    line(200,180,220,160);
    popMatrix();
    fill(255, 255, 255);
    stroke(255, 255, 255);
    ellipse(300,1,100,70);
    ellipse(100,180,100,70);
    ellipse(180,320,100,70);
};

var scene80=function(){
    background(0, 255, 255);
    stroke(0, 0, 0);
    translate(200,-100);
    rotate(45);
    drawamongGuy(200,200);
    textSize(15);
    text("They even took my knife away! The nerve of them!",31,150);
    rotate(-45);
    stroke(255, 0, 0);
    line(-1,250,25,250);
    fill(255, 255, 255);
    stroke(255, 255, 255);
    ellipse(300-200,1,100,70);
    ellipse(100-200,180,100,70);
    ellipse(180-200,400,100,70);
    
};

var scene81=function(){
    textFont(font2);
    
        background(0, 0, 0);
    fill(255, 255, 255);
    textSize(40);
    text(" Meanwhile, \nback at the base...",43,170);
};

var scene82=function(){
    background(0, 115, 255);
    var f = createFont("arial");
    textFont(f);


//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

image(getImage("creatures/Winston"), 20, 230);
fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(255, 230, 0);
line(350,100,170,300);
fill(251, 255, 0);
textSize(15);
text("Ow, ow, ow.",294,90);

strokeWeight(5);
stroke(196, 0, 255);
fill(0, 0, 0);
ellipse(62, 269, 20, 20);
textSize(40);
text("#", 40, 320);
};

var scene83=function(){
    background(0, 115, 255);


//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

image(getImage("creatures/Winston"), 20, 230);
fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(255, 230, 0);
line(350,120,170,300);
fill(251, 255, 0);
textSize(15);
text("Hopper was \nstronger than I \nthought. I hadn't \neven had time to- \nHey, a blueprint!",268,20);

strokeWeight(5);
stroke(196, 0, 255);
fill(0, 0, 0);
ellipse(62, 269, 20, 20);
textSize(40);
text("#", 40, 320);
};

var scene84=function(){
    background(0, 115, 255);


//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

image(getImage("creatures/Winston"), 20, 230);
fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(255, 230, 0);
line(350,100,170,300);
fill(251, 255, 0);
textSize(15);
text("Uh-oh, I think I hear \nsomething. Gotta hide \n under the table.",251,50);

strokeWeight(5);
stroke(196, 0, 255);
fill(0, 0, 0);
ellipse(62, 269, 20, 20);
textSize(40);
text("#", 40, 320);
};

var scene85=function(){
    background(0, 115, 255);


//table
noStroke();
image(getImage("creatures/Winston"), 100, 152);
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);


fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(255, 187, 0);
line(350,100,110,200);
fill(255, 187, 0);
textSize(15);
text("Okay, guys. Now that \nwe are prepared for \nthis, we are going to \nwar. Now, before we \nbegin...",250,20);

var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

stroke(0, 0, 0);
battleLeafers(245,150);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(105,10);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
line(battleS-200,battleS2+45,battleS+50,battleS2+45);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(200,250);

image(hopper,0,150);
};

var scene86=function(){
        background(0, 115, 255);


//table
noStroke();
image(getImage("creatures/Winston"), 100, 152);
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);


fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(255, 187, 0);
line(350,100,110,200);
fill(255, 187, 0);
textSize(15);
text("Starky, why are your \nlasers on? The war \nhasn't begun yet.",252,50);

var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

stroke(0, 0, 0);
battleLeafers(245,150);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(68,10);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
line(battleS-200,battleS2+45,battleS+50,battleS2+45);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(200,250);

image(hopper,0,150);
};

var scene87=function(){
        background(0, 115, 255);


//table
noStroke();
image(getImage("creatures/Winston"), 100, 152);
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);


fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(0, 0, 0);
line(350,100,280,300);
fill(0, 0, 0);
textSize(15);
text("I don't know. It won't \nlet me turn it off.",255,69);

var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};


battleLeafers(245,150);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(56,10);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
line(battleS-200,battleS2+45,battleS+50,battleS2+45);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(200,250);

image(hopper,0,150);
};

var scene88=function(){
       background(0, 115, 255);


//table
noStroke();
image(getImage("creatures/Winston"), 100, 152);
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);


fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(255, 187, 0);
line(350,100,110,200);
fill(255, 187, 0);
textSize(15);
text("Very well, then.",268,90);

var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

stroke(0, 0, 0);
battleLeafers(245,150);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(150,10);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
line(battleS-200,battleS2+45,battleS+50,battleS2+45);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(200,250);

image(hopper,0,150);
};

var scene89=function(){
    background(0, 115, 255);


//table
noStroke();
image(getImage("creatures/Winston"), 100, 152);
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);


fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(255, 187, 0);
line(350,100,110,200);
fill(255, 187, 0);
textSize(15);
text("Gentlemen...",310,80);

var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

stroke(0, 0, 0);
battleLeafers(245,150);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(150,10);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
line(battleS-200,battleS2+45,battleS+50,battleS2+45);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(200,250);

image(hopper,0,150);
};

var scene90=function(){
    background(0, 115, 255);


//table
noStroke();
image(getImage("creatures/Winston"), 100, 152);
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);


fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(255, 187, 0);
line(350,100,110,200);
fill(255, 187, 0);
textSize(30);
text("TO WAR!!!",250,90);

var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

stroke(0, 0, 0);
battleLeafers(245,150);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(70,10);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
line(battleS-200,battleS2+45,battleS+50,battleS2+45);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(200,250);

image(hopper,0,150);
};

var scene91=function(){
    background(0, 115, 255);

textAlign(CENTER);
//table
noStroke();
image(getImage("creatures/Winston"), 100, 160);
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);


fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(255, 187, 0);
line(250,100,70,200);
strokeWeight(5);
stroke(56, 56, 56);
line(250,100,70,150);
strokeWeight(5);
stroke(122, 255, 115);
line(250,100,70,250);
strokeWeight(5);
stroke(94, 191, 255);
line(250,100,70,275);
fill(251, 255, 0);
textSize(30);
text("TO WAR!!!",320,100);

};

var scene92=function(){
    background(0, 115, 255);


//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

image(getImage("creatures/Winston"), 20, 230);
fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(255, 230, 0);
line(350,100,170,300);
fill(251, 255, 0);
textSize(15);
text("Phew, that was a close \none.",320,60);

strokeWeight(5);
stroke(196, 0, 255);
fill(0, 0, 0);
ellipse(62, 269, 20, 20);
textSize(40);
text("#", 50, 320);

strokeWeight(5);
stroke(230, 0, 255);
fill(10, 0, 255);
ellipse(20, 20, 20, 20);

};

var scene93=function(){
        background(0, 115, 255);


//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

image(getImage("creatures/Winston"), 20, 230);
fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(255, 230, 0);
line(350,100,170,300);
fill(251, 255, 0);
textSize(15);
text("Wait, what is that?",320,60);

strokeWeight(5);
stroke(196, 0, 255);
fill(0, 0, 0);
ellipse(62, 269, 20, 20);
textSize(40);
text("#", 50, 320);

strokeWeight(5);
stroke(230, 0, 255);
fill(10, 0, 255);
ellipse(75, 215, 20, 20);

};

var scene94=function(){
    background(0, 115, 255);


//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

image(getImage("creatures/Winston"), 20, 230);
fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(255, 230, 0);
line(350,100,170,300);
fill(251, 255, 0);
textSize(15);
text("*gulp*",320,60);

strokeWeight(5);
stroke(196, 0, 255);
fill(0, 0, 0);
ellipse(62, 269, 20, 20);
textSize(40);
text("#", 50, 320);

strokeWeight(5);
stroke(230, 0, 255);
fill(10, 0, 255);
ellipse(100, 300, 20, 20);

};

var scene95=function(){
    background(0, 115, 255);
    
   
   strokeWeight(5);
   stroke(255, 255, 0);
    fill(255, 255, 255);
    ellipse(200, 200, 350, 350);
    fill(0, 0, 0);
    textSize(50);
    text("*POOF*", 200, 200);
};

var scene96=function(){
    background(0, 115, 255);


//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

image(getImage("creatures/BabyWinston"), 20, 230);
fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(255, 230, 0);
line(350,100,170,300);
fill(251, 255, 0);
textSize(15);
text("Goo-goo, gaa-gaa!",320,60);

};

var scene97=function(){
    background(0, 115, 255);


//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

image(getImage("creatures/BabyWinston"), 20, 230);
fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(187, 0, 255);
line(350,100,170,150);
fill(238, 0, 255);
textSize(15);
text("Thank you, Winston, for giving \nme that donut, earlier.",150,200);

image(getImage("avatars/duskpin-ultimate"), 364, 20);
};

var scene98=function(){
    background(45, 224, 224);
    var f = createFont("serif");
    textFont(f);
    fill(0, 0, 0);
    textSize(25);
    text("Meanwhile, at Winston's kitchen...", 200, 200);
};

var scene99=function(){
    var f = createFont("arial");
    textFont(f);
    background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    image(getImage("space/minus"), 325, 160);
    fill(0, 0, 0);
    ellipse(325, 220, 50, 50);
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    stroke(0, 0, 0);
    drawamongGuy(65,150);
    textSize(15);
    text("AAAH! Oh \nwow, I crashed.",60,100);
    
    fill(166, 166, 166);
    rect(217, 220, 30, 5);
    
    
};

var scene100=function(){
    background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    image(getImage("space/minus"), 325, 160);
    fill(0, 0, 0);
    ellipse(325, 220, 50, 50);
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    stroke(0, 0, 0);
    drawamongGuy(65,270);
    textSize(15);
    text("Hey, look! \nA knife, \nand a pan..",60,100);
    
    fill(166, 166, 166);
    rect(217, 220, 30, 5);
};

var scene101=function(){
    background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    image(getImage("space/minus"), 325, 160);
    fill(0, 0, 0);
    ellipse(325, 220, 50, 50);
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    stroke(0, 0, 0);
    drawamongGuy(270,270);
    textSize(15);
    text("Now, I'm so \nlucky. I have \nan extra \nweapon. With \n my lucky fry \npan, I can \nwhack people \nin the head, like \nRapunzel did.",60,30);
    stroke(255, 0, 0);
    line(100,145,282,238);
    
    noStroke();
    fill(166, 166, 166);
    rect(217, 220, 30, 5);
};
var scene102=function(){
    background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    stroke(0, 0, 0);
    drawamongGuy(270,270);
    fill(238, 255, 0);
    textSize(15);
    text("Goo-goo, \ngaa-gaa.",60,100);
    stroke(247, 255, 0);
    line(100,145,64,238);
    
    
    
    image(getImage("creatures/BabyWinston"), 20, 285, 50, 50);
};
var scene103=function(){
    background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    stroke(0, 0, 0);
    drawamongGuy(270,270);
    textSize(15);
    text("Oh, hello there. \nAre you lost?",60,30);
    stroke(255, 0, 0);
    line(100,145,282,238);
    
    
    
    image(getImage("creatures/BabyWinston"), 20, 285, 50, 50);
};
var scene104=function(){
    background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    stroke(0, 0, 0);
    drawamongGuy(270,270);
    fill(238, 255, 0);
    textSize(15);
    text("Yah. \nNo. \nuh, pad a er!",60,100);
    stroke(247, 255, 0);
    line(100,145,64,238);
    
    
    
    image(getImage("creatures/BabyWinston"), 20, 285, 50, 50);
};
var scene105=function(){
    background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    stroke(0, 0, 0);
    drawamongGuy(200,270);
    textSize(15);
    text("A pacifer \ncoming up!",60,30);
    stroke(255, 0, 0);
    line(100,145,196,238);
    
    noStroke();
    fill(0, 0, 0);
    rect(110, 90, 100, 80);
    
    image(getImage("creatures/BabyWinston"), 20, 285, 50, 50);
};
var scene106=function(){
    background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    stroke(0, 0, 0);
    drawamongGuy(120,270);
    textSize(15);
    text("Here you go, \nlittle one. Now, \nI must  \navenge \nmy \nfellow \ncrewmates.",60,30);
    stroke(255, 0, 0);
    line(100,145,130,238);
    
    strokeWeight(5);
    stroke(194, 144, 207);
    fill(242, 0, 255);
    ellipse(82, 283, 10, 10);
    
    
    
    image(getImage("creatures/BabyWinston"), 20, 285, 50, 50);
};
var scene107=function(){
    background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    stroke(0, 0, 0);
    drawamongGuy(240,270);
    textSize(15);
    text("TAKE GOOD \nCARE OF \nYOURSELF \nWHILE I'M \nGONE!!! \nBYE!!!",60,30);
    stroke(255, 0, 0);
    line(100,145,238,238);
    
    
    
    
    
    image(getImage("creatures/BabyWinston"), 20, 285, 50, 50);
    strokeWeight(5);
    stroke(194, 144, 207);
    fill(242, 0, 255);
    ellipse(40, 303, 10, 10);
};
var scene108=function(){
    background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    fill(255, 247, 0);
    textSize(15);
    text("*sucking*",60,110);
    stroke(221, 255, 0);
    line(100,145,117,238);
    
    
    
    
    
    image(getImage("creatures/BabyWinston"), 100, 285, 50, 50);
    strokeWeight(5);
    stroke(194, 144, 207);
    fill(242, 0, 255);
    ellipse(120, 303, 10, 10);
};
var scene109=function(){
    background(0, 115, 255);
    
   
   strokeWeight(5);
   stroke(255, 255, 0);
    fill(255, 255, 255);
    ellipse(200, 200, 350, 350);
    fill(0, 0, 0);
    textSize(50);
    text("*POOF*", 200, 200);
};
var scene110=function(){
    background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    fill(255, 247, 0);
    textSize(15);
    text("Finally, I am \nback to normal. \nNow, since that \nred dum-dum \ndidn't know \nabout the \npacifer turning \nme back to \nnormal...",60,30);
    stroke(221, 255, 0);
    line(100,145,117,238);
    
    
    
    
    
    image(getImage("creatures/Winston"), 100, 285, 75, 75);
    
};
var scene111=function(){
    background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    fill(255, 247, 0);
    textSize(15);
    text("...I AM FREE, \nAGAIN!!!",60,30);
    stroke(221, 255, 0);
    line(100,145,117,238);
    
    
    
    
    
    image(getImage("creatures/Winston"), 100, 285, 100, 100);
};
var scene112=function(){
    background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    fill(255, 247, 0);
    textSize(15);
    text("Also, I've got \nto get my \nfrying pan from \nthat idiot.",60,30);
    stroke(221, 255, 0);
    line(100,145,117,238);
    
    
    
    
    
    image(getImage("creatures/Winston"), 100, 285, 125, 125);
};
var scene113=function(){
     background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    fill(255, 247, 0);
    textSize(15);
    text("For I, Winston, \nthe boss of Oh \nNoes. Many \nviewers \nthought he \nwas the boss...",60,30);
    stroke(221, 255, 0);
    line(100,145,117,238);
    
    
    
    
    
    image(getImage("creatures/Winston"), 100, 285, 125, 125);
};
var scene114=function(){
   background(255, 255, 255);
   noStroke();
    image(getImage("space/background"), 0, 0, 400, 400);
    image(getImage("cute/WoodBlock"), 0, 300, 400, 100);
    fill(0, 0, 0);
    rect(10, 10, 100, 320);
    
    fill(150, 150, 150);
    rect(30, 180, 60, 150);
    
    fill(0, 0, 0);
    ellipse(70, 250, 30, 30);
    
    fill(255, 255, 255);
    rect(115, 180, 100, 150);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(0, 0, 0);
    line(113, 250, 215, 250);
    
    image(getImage("cute/DoorTallClosed"), 110, 20);
    
    noStroke();
    fill(255, 255, 255);
    rect(230, 230, 150, 100);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(250, 250, 100, 75);
    
    line(330, 260, 270, 260);
    
    noStroke();
    fill(150, 150, 150);
    rect(260, 265, 80, 50, 50);
    
    
    
    image(getImage("cute/RampSouth"), 250, 20);
    image(getImage("space/1"), 250, 75, 20, 20);
    image(getImage("space/2"), 285, 75, 20, 20);
    image(getImage("space/3"), 320, 75, 20, 20);
    image(getImage("space/4"), 250, 110, 20, 20);
    image(getImage("space/5"), 285, 110, 20, 20);
    image(getImage("space/6"), 320, 110, 20, 20);
    image(getImage("space/7"), 250, 145, 20, 20);
    image(getImage("space/8"), 285, 145, 20, 20);
    image(getImage("space/9"), 320, 145, 20, 20);
    image(getImage("space/0"), 285, 180, 20, 20);
    
    fill(255, 247, 0);
    textSize(15);
    text("I must get out \nof here, before \nI continue to \nbreak \nthe fourth wall.",60,30);
    stroke(221, 255, 0);
    line(100,145,117,238);
    
    
    
    
    
    image(getImage("creatures/Winston"), 100, 285, 125, 125);
};
var scene115=function(){
    background(255, 255, 255);
    fill(0, 0, 0);
    var f = createFont("monospace");
textFont(f);
    textSize(50);
    text("Meanwhile...", 200, 200);
    textSize(10);
    text("(In the next room over...)",200,230);
};
var scene116=function(){
    var f = createFont("arial");
    textFont(f);
    background(61, 36, 6);
    fill(99, 68, 22);
    rect(0, 300, 400, 100);
    image(getImage("avatars/robot_female_1"), 100, 180);
     stroke(0, 0, 0);
    drawamongGuy(270,240);
    
    fill(184, 184, 184);
    rect(230, 230, 10, 20);
};
var scene117=function(){
    background(61, 36, 6);
    fill(99, 68, 22);
    rect(0, 300, 400, 100);
    
    fill(184, 184, 184);
    rect(185, 195, 20, 10);
    image(getImage("avatars/robot_female_1"), 100, 180);
     stroke(0, 0, 0);
    drawamongGuy(270,240);
    
    fill(255, 0, 0);
    textSize(20);
    text("*stab*", 230, 200);
    
    
};
var scene118=function(){
      background(61, 36, 6);
    fill(99, 68, 22);
    rect(0, 300, 400, 100);
    image(getImage("avatars/robot_female_1"), 100, 180);
     stroke(0, 0, 0);
    drawamongGuy(270,240);
    
    fill(255, 0, 0);
    textSize(20);
    text("*DEAD BODY REPORTED*", 200, 350);
    
    fill(61, 36, 6);
    rect(120, 170, 87, 87);
    
    fill(255, 255, 255);
    rect(154, 227, 15, 30);
    ellipse(154, 227, 20, 20);
    ellipse(169, 227, 20, 20);
};
var scene119=function(){
    var f = createFont("monospace");
    textFont(f);
    background(200, 200, 200);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(30, 30, 350, 350, 100);
    rect(60, 60, 200, 50);
    
      stroke(0, 0, 0);
    drawamongGuy(300,70);
    
    fill(255, 0, 0);
    textSize(10);
    text("A dead body has been reported.", 155, 70);
};
var scene120=function(){
    background(200, 200, 200);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(30, 30, 350, 350, 100);
    rect(60, 60, 200, 50);
    
      stroke(0, 0, 0);
    drawamongGuy(300,70);
    
    fill(255, 0, 0);
    textSize(10);
    text("A dead body has been reported. \nHere are the results:", 155, 70);
};
var scene121=function(){
    background(200, 200, 200);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(30, 30, 350, 350, 100);
    rect(60, 60, 200, 50);
    
      stroke(0, 0, 0);
    drawamongGuy(300,70);
    
    fill(255, 0, 0);
    textSize(10);
    text("A dead body has been reported. \nHere are the results:", 155, 70);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(60, 150, 250, 200);
    
    fill(255, 0, 0);
    textSize(10);
    text("This is Renzo, speaking. I just want \nto say...I want people to respect me.\nIf they don't, I will feel \nbetrayed...no...NO! I WILL NOT FEEL \nBETRAYED, but I do want to become a \nhero. All I want to do is to help my", 175, 170);
    text("friends, my fellow crewmates, my \nteam! Today, I will save Khan \nAcademy. This is Renzo, signing off.", 175, 255);
};
var scene122=function(){
     background(161, 224, 127);
    fill(0, 0, 0);
    var f = createFont("Fantasy");
textFont(f);
    textSize(50);
    text("Meanwhile...\n(At a nearby field)", 200, 200);
};
var scene123=function(){
    var f = createFont("arial");
    textFont(f);
    background(4, 0, 252);
    
    image(getImage("avatars/duskpin-ultimate"), 100, 180);
    
    noStroke();
    fill(0, 255, 13);
    rect(0, 300, 400, 100);
    
    strokeWeight(3);
    stroke(247, 0, 255);
    fill(255, 0, 179);
    line(200,170,300,100);
    
    fill(255, 0, 230);
    textSize(15);
    text("I know one person who can help us win.", 220, 93);
};
var scene124=function(){
    //CODE{
background(0, 136, 255);
fill(97, 69, 21);
rect(40, 186, 50, 100);

fill(79, 50, 19);
rect(0, 238, 30, 60);

fill(79, 50, 19);
rect(31, 238, 368, 20);

fill(79, 50, 19);
rect(31, 278, 368, 20);

fill(79, 50, 19);
rect(369, 238, 30, 60);

var w = 74;
var wy = 0;
var r = 156;
var ry = 128;

// Draw the image at its default size
image(getImage("cute/CharacterBoy"), 100, 160);

// Draw a smaller image
image(getImage("cute/CharacterBoy"), 80, 234, 40, 80);

fill(34, 255, 0);
rect(0, 299, 399, 100);

fill(255, 255, 0);
ellipse(133, 100, 75, 75);

fill(255, 0, 0);
rect(200, 198, 118, 100);

fill(109, 96, 212);
//draw a triangle with vertices at
// (100, 100), (300, 100) and (200, 300)
triangle( 250, 140, 300, 200, 200, 200);

beginShape();
stroke(0, 0, 0);
strokeWeight(-13);
fill(109, 96, 212);
vertex(r+94, ry+12);
vertex(r+160, ry+15);
vertex(r+162, ry+70);
vertex(r+142, ry+70);
endShape(CLOSE);

strokeWeight(1);
fill(0, 255, 183);
rect(200, 230, 20, 20);

fill(0, 255, 183);
rect(220, 230, 20, 20);

fill(0, 255, 183);
rect(220, 250, 20, 20);

fill(0, 255, 183);
rect(200, 250, 20, 20);

fill(199, 110, 62);
rect(242, 238, 30, 60);

fill(181, 151, 98);
ellipse(264, 272, 10, 10);

fill(0, 255, 183);
rect(w+200, wy+230, 20, 20);

fill(0, 255, 183);
rect(w+220, wy+230, 20, 20);

fill(0, 255, 183);
rect(w+220, wy+250, 20, 20);

fill(0, 255, 183);
rect(w+200, wy+250, 20, 20);
//}


noStroke();
fill(0, 21, 105);
rect(320, 249, 50, 50);

fill(0, 21, 255);
arc(345, 250, 50, 100, 180, 360);


    
    //color of the clouds//
    fill(255, 255, 255);
    
    //top left//
    ellipse(51+150,39,35,35);
    
    //top right//
    ellipse(74+150,39,35,35);
    
    //bottom left//
    ellipse(52+150,66,35,35);
    
    //bottom right//
    ellipse(74+150,66,35,35);
    
    //left// 
    ellipse(91+150,52,35,35);
    
    //right//
    ellipse(37+150,52,35,35);
    
        
        //color of the clouds//
    fill(255, 255, 255);
    
    //top left//
    ellipse(289,39+30,35,35);
    
    //top right//
    ellipse(311,39+30,35,35);
    
    //bottom left//
    ellipse(290,66+30,35,35);
    
    //bottom right//
    ellipse(312,66+30,35,35);
    
    //left// 
    ellipse(270,52+30,35,35);
    
    //right//
    ellipse(333,52+30,35,35);

fill(255, 242, 0);
ellipse(46, 334, 40, 40);

fill(29, 143, 6);
rect(40,366,10,37);

fill(255, 0, 255);
ellipse(50, 305, 30, 30);
ellipse(69, 316, 30, 30);
ellipse(72, 337, 30, 30);
ellipse(51, 355, 30, 30);
ellipse(25, 350, 30, 30);
ellipse(16, 328, 30, 30);
ellipse(27, 309, 30, 30);


 
    




fill(13, 255, 0);
ellipse(50, 167, 50, 50);

fill(13, 255, 0);
ellipse(70, 167, 75, 75);

fill(13, 255, 0);
ellipse(99, 167, 50, 50);

fill(13, 255, 0);
ellipse(70, 187, 50, 50);

var bush = function (x,y,w,h) {
    noStroke();
    fill(0, 196, 10);
    ellipse(x+16,y+12,w+-55,h+1);
    ellipse(x+47,y+12,w+-55,h+1);
    ellipse(x+85,y+12,w+-55,h+1);
    ellipse(x+-5,y+9,w+-66,h-12);
    ellipse(x+-5,y+34,w+-66,h-12);
    ellipse(x+111,y+9,w+-66,h-12);
    ellipse(x+111,y+34,w+-66,h-12);
    ellipse(x+16,y+52,w+-55,h+-22);
    ellipse(x+58,y+52,w+-55,h+-22);
    ellipse(x+89,y+52,w+-55,h+-22);
    rect(x,y,w,h);
};
bush(252, 330, 107, 52);






      //seagles
    noFill();
    strokeWeight(5);
    stroke(0);
    arc(29, 56, 64, 83, -130, -69);    
    arc(61, 48, 64, 83, -130, -69); 
    arc(35, 82, 64, 83, -130, -69);    
    arc(69, 79, 64, 83, -130, -69);    
    
    
};
var scene125=function(){
    //CODE{
background(0, 136, 255);
fill(97, 69, 21);
rect(40, 186, 50, 100);

fill(79, 50, 19);
rect(0, 238, 30, 60);

fill(79, 50, 19);
rect(31, 238, 368, 20);

fill(79, 50, 19);
rect(31, 278, 368, 20);

fill(79, 50, 19);
rect(369, 238, 30, 60);

var w = 74;
var wy = 0;
var r = 156;
var ry = 128;

// Draw the image at its default size
image(getImage("cute/CharacterBoy"), 100, 160);

// Draw a smaller image
image(getImage("cute/CharacterBoy"), 80, 234, 40, 80);

fill(34, 255, 0);
rect(0, 299, 399, 100);

fill(255, 255, 0);
ellipse(133, 100, 75, 75);

fill(255, 0, 0);
rect(200, 198, 118, 100);

fill(109, 96, 212);
//draw a triangle with vertices at
// (100, 100), (300, 100) and (200, 300)
triangle( 250, 140, 300, 200, 200, 200);

beginShape();
stroke(0, 0, 0);
strokeWeight(-13);
fill(109, 96, 212);
vertex(r+94, ry+12);
vertex(r+160, ry+15);
vertex(r+162, ry+70);
vertex(r+142, ry+70);
endShape(CLOSE);

strokeWeight(1);
fill(0, 255, 183);
rect(200, 230, 20, 20);

fill(0, 255, 183);
rect(220, 230, 20, 20);

fill(0, 255, 183);
rect(220, 250, 20, 20);

fill(0, 255, 183);
rect(200, 250, 20, 20);

fill(199, 110, 62);
rect(242, 238, 30, 60);

fill(181, 151, 98);
ellipse(264, 272, 10, 10);

fill(0, 255, 183);
rect(w+200, wy+230, 20, 20);

fill(0, 255, 183);
rect(w+220, wy+230, 20, 20);

fill(0, 255, 183);
rect(w+220, wy+250, 20, 20);

fill(0, 255, 183);
rect(w+200, wy+250, 20, 20);
//}


noStroke();
fill(0, 21, 105);
rect(320, 249, 50, 50);

fill(0, 21, 255);
arc(345, 250, 50, 100, 180, 360);


    
    //color of the clouds//
    fill(255, 255, 255);
    
    //top left//
    ellipse(51+150,39,35,35);
    
    //top right//
    ellipse(74+150,39,35,35);
    
    //bottom left//
    ellipse(52+150,66,35,35);
    
    //bottom right//
    ellipse(74+150,66,35,35);
    
    //left// 
    ellipse(91+150,52,35,35);
    
    //right//
    ellipse(37+150,52,35,35);
    
        
        //color of the clouds//
    fill(255, 255, 255);
    
    //top left//
    ellipse(289,39+30,35,35);
    
    //top right//
    ellipse(311,39+30,35,35);
    
    //bottom left//
    ellipse(290,66+30,35,35);
    
    //bottom right//
    ellipse(312,66+30,35,35);
    
    //left// 
    ellipse(270,52+30,35,35);
    
    //right//
    ellipse(333,52+30,35,35);

fill(255, 242, 0);
ellipse(46, 334, 40, 40);

fill(29, 143, 6);
rect(40,366,10,37);

fill(255, 0, 255);
ellipse(50, 305, 30, 30);
ellipse(69, 316, 30, 30);
ellipse(72, 337, 30, 30);
ellipse(51, 355, 30, 30);
ellipse(25, 350, 30, 30);
ellipse(16, 328, 30, 30);
ellipse(27, 309, 30, 30);


 
    




fill(13, 255, 0);
ellipse(50, 167, 50, 50);

fill(13, 255, 0);
ellipse(70, 167, 75, 75);

fill(13, 255, 0);
ellipse(99, 167, 50, 50);

fill(13, 255, 0);
ellipse(70, 187, 50, 50);

var bush = function (x,y,w,h) {
    noStroke();
    fill(0, 196, 10);
    ellipse(x+16,y+12,w+-55,h+1);
    ellipse(x+47,y+12,w+-55,h+1);
    ellipse(x+85,y+12,w+-55,h+1);
    ellipse(x+-5,y+9,w+-66,h-12);
    ellipse(x+-5,y+34,w+-66,h-12);
    ellipse(x+111,y+9,w+-66,h-12);
    ellipse(x+111,y+34,w+-66,h-12);
    ellipse(x+16,y+52,w+-55,h+-22);
    ellipse(x+58,y+52,w+-55,h+-22);
    ellipse(x+89,y+52,w+-55,h+-22);
    rect(x,y,w,h);
};
bush(252, 330, 107, 52);






      //seagles
    noFill();
    strokeWeight(5);
    stroke(0);
    arc(29, 56, 64, 83, -130, -69);    
    arc(61, 48, 64, 83, -130, -69); 
    arc(35, 82, 64, 83, -130, -69);    
    arc(69, 79, 64, 83, -130, -69);    
    
    image(getImage("avatars/duskpin-ultimate"), 200, 10);
    
    
    fill(255, 255, 255);
    line(150,150,250,75);
    ellipse(85, 130, 130, 130);
    
    fill(0, 0, 0);
    textSize(10);
    text("Hello!\nDo you both\nwant to help\nus? If yes, then\nI need you to do\none thing.", 80, 80);
};
var scene126=function(){
    //CODE{
background(0, 136, 255);
fill(97, 69, 21);
rect(40, 186, 50, 100);

fill(79, 50, 19);
rect(0, 238, 30, 60);

fill(79, 50, 19);
rect(31, 238, 368, 20);

fill(79, 50, 19);
rect(31, 278, 368, 20);

fill(79, 50, 19);
rect(369, 238, 30, 60);

var w = 74;
var wy = 0;
var r = 156;
var ry = 128;

// Draw the image at its default size
image(getImage("cute/CharacterBoy"), 100, 160);

// Draw a smaller image
image(getImage("cute/CharacterBoy"), 80, 234, 40, 80);

fill(34, 255, 0);
rect(0, 299, 399, 100);

fill(255, 255, 0);
ellipse(133, 100, 75, 75);

fill(255, 0, 0);
rect(200, 198, 118, 100);

fill(109, 96, 212);
//draw a triangle with vertices at
// (100, 100), (300, 100) and (200, 300)
triangle( 250, 140, 300, 200, 200, 200);

beginShape();
stroke(0, 0, 0);
strokeWeight(-13);
fill(109, 96, 212);
vertex(r+94, ry+12);
vertex(r+160, ry+15);
vertex(r+162, ry+70);
vertex(r+142, ry+70);
endShape(CLOSE);

strokeWeight(1);
fill(0, 255, 183);
rect(200, 230, 20, 20);

fill(0, 255, 183);
rect(220, 230, 20, 20);

fill(0, 255, 183);
rect(220, 250, 20, 20);

fill(0, 255, 183);
rect(200, 250, 20, 20);

fill(199, 110, 62);
rect(242, 238, 30, 60);

fill(181, 151, 98);
ellipse(264, 272, 10, 10);

fill(0, 255, 183);
rect(w+200, wy+230, 20, 20);

fill(0, 255, 183);
rect(w+220, wy+230, 20, 20);

fill(0, 255, 183);
rect(w+220, wy+250, 20, 20);

fill(0, 255, 183);
rect(w+200, wy+250, 20, 20);
//}


noStroke();
fill(0, 21, 105);
rect(320, 249, 50, 50);

fill(0, 21, 255);
arc(345, 250, 50, 100, 180, 360);


    
    //color of the clouds//
    fill(255, 255, 255);
    
    //top left//
    ellipse(51+150,39,35,35);
    
    //top right//
    ellipse(74+150,39,35,35);
    
    //bottom left//
    ellipse(52+150,66,35,35);
    
    //bottom right//
    ellipse(74+150,66,35,35);
    
    //left// 
    ellipse(91+150,52,35,35);
    
    //right//
    ellipse(37+150,52,35,35);
    
        
        //color of the clouds//
    fill(255, 255, 255);
    
    //top left//
    ellipse(289,39+30,35,35);
    
    //top right//
    ellipse(311,39+30,35,35);
    
    //bottom left//
    ellipse(290,66+30,35,35);
    
    //bottom right//
    ellipse(312,66+30,35,35);
    
    //left// 
    ellipse(270,52+30,35,35);
    
    //right//
    ellipse(333,52+30,35,35);

fill(255, 242, 0);
ellipse(46, 334, 40, 40);

fill(29, 143, 6);
rect(40,366,10,37);

fill(255, 0, 255);
ellipse(50, 305, 30, 30);
ellipse(69, 316, 30, 30);
ellipse(72, 337, 30, 30);
ellipse(51, 355, 30, 30);
ellipse(25, 350, 30, 30);
ellipse(16, 328, 30, 30);
ellipse(27, 309, 30, 30);


 
    




fill(13, 255, 0);
ellipse(50, 167, 50, 50);

fill(13, 255, 0);
ellipse(70, 167, 75, 75);

fill(13, 255, 0);
ellipse(99, 167, 50, 50);

fill(13, 255, 0);
ellipse(70, 187, 50, 50);

var bush = function (x,y,w,h) {
    noStroke();
    fill(0, 196, 10);
    ellipse(x+16,y+12,w+-55,h+1);
    ellipse(x+47,y+12,w+-55,h+1);
    ellipse(x+85,y+12,w+-55,h+1);
    ellipse(x+-5,y+9,w+-66,h-12);
    ellipse(x+-5,y+34,w+-66,h-12);
    ellipse(x+111,y+9,w+-66,h-12);
    ellipse(x+111,y+34,w+-66,h-12);
    ellipse(x+16,y+52,w+-55,h+-22);
    ellipse(x+58,y+52,w+-55,h+-22);
    ellipse(x+89,y+52,w+-55,h+-22);
    rect(x,y,w,h);
};
bush(252, 330, 107, 52);






      //seagles
    noFill();
    strokeWeight(5);
    stroke(0);
    arc(29, 56, 64, 83, -130, -69);    
    arc(61, 48, 64, 83, -130, -69); 
    arc(35, 82, 64, 83, -130, -69);    
    arc(69, 79, 64, 83, -130, -69);    
    
    image(getImage("avatars/duskpin-ultimate"), 200, 10);
    
    
    fill(255, 255, 255);
    line(175,200,121,75);
    ellipse(85, 130, 130, 130);
    
    fill(0, 0, 0);
    textSize(10);
    text("Okay.\nWhat do we\nneed to do to \nyou guys?", 80, 80);
};
var scene127=function(){
    background(255, 255, 255);
    fill(0, 0, 0);
    var f = createFont("monospace");
textFont(f);
    textSize(50);
    text("Meanwhile...", 200, 200);
    textSize(30);
    text("(At the bedroom...)", 200, 250);
};
var scene128=function(){
    var f = createFont("arial");
    textFont(f);
    background(255, 247, 0);
    noStroke();
    fill(99, 68, 22);
    rect(0, 300, 400, 100);
    
    strokeWeight(2);
    stroke(0, 0, 0);
    fill(99, 68, 22);
    rect(370, 250, 25, 50);
    rect(270, 250, 100, 25);
    rect(245, 250, 25, 50);
    rect(100, 100, 100, 10);
    image(getImage("avatars/robot_male_1"), 80, 56, 50, 50);
    image(getImage("avatars/robot_male_2"), 120, 49, 50, 50);
    image(getImage("avatars/robot_male_3"), 170, 49, 50, 50);
    rect(100, 150, 100, 10);
    image(getImage("avatars/robot_female_1"), 80, 108, 50, 50);
    image(getImage("avatars/robot_female_2"), 120, 106, 50, 50);
    image(getImage("avatars/robot_female_3"), 159, 106, 50, 50);
    
    image(getImage("creatures/Winston"), 240, 135);
    fill(0, 0, 0);
    textSize(15);
    text("*snoring*", 285, 135);
    
    var bot1X=-40;


fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);

noStroke();
fill(255, 247, 0);
rect(270, 160, 85, 22);

strokeWeight(1);
stroke(0, 0, 0);
line(290, 175, 270, 175);
line(340, 175, 320, 175);
};
var scene129=function(){
    var f = createFont("arial");
    textFont(f);
    background(255, 247, 0);
    noStroke();
    fill(99, 68, 22);
    rect(0, 300, 400, 100);
    
    strokeWeight(2);
    stroke(0, 0, 0);
    fill(99, 68, 22);
    rect(370, 250, 25, 50);
    rect(270, 250, 100, 25);
    rect(245, 250, 25, 50);
    rect(100, 100, 100, 10);
    image(getImage("avatars/robot_male_1"), 80, 56, 50, 50);
    image(getImage("avatars/robot_male_2"), 120, 49, 50, 50);
    image(getImage("avatars/robot_male_3"), 170, 49, 50, 50);
    rect(100, 150, 100, 10);
    image(getImage("avatars/robot_female_1"), 80, 108, 50, 50);
    image(getImage("avatars/robot_female_2"), 120, 106, 50, 50);
    image(getImage("avatars/robot_female_3"), 159, 106, 50, 50);
    
    image(getImage("creatures/Winston"), 240, 135);
    fill(0, 0, 0);
    textSize(15);
    text("WAH!", 285, 135);
    
    var bot1X=-40;


fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);

fill(0, 0, 0);
textSize(30);
text("*BANG*", 55, 255);

};
var scene130=function(){
    var f = createFont("arial");
    textFont(f);
    background(61, 36, 6);
    noStroke();
    fill(99, 68, 22);
    rect(0, 300, 400, 100);
    image(getImage("avatars/robot_female_2"), 50, 180);
    image(getImage("avatars/robot_female_3"), 150, 180);
    
    fill(255, 255, 0);
    ellipse(330, 250, 100, 100);
     
     fill(0, 0, 0);
     ellipse(300, 230, 25, 25);
     ellipse(330, 230, 25, 25);
     
     fill(255, 0, 0);
     ellipse(315, 275, 50, 50);
     
     strokeWeight(3);
     stroke(255, 255, 0);
     line(163, 174, 314, 286);
     
     fill(255, 255, 0);
     textSize(30);
     text("AHH! \nWAKE UP YOU FOOLS! \nTHE AVATARS ARE HERE!", 200, 100);
     
     
    
    
};
var scene131=function(){
     var f = createFont("arial");
    textFont(f);
    background(61, 36, 6);
    noStroke();
    fill(99, 68, 22);
    rect(0, 300, 400, 100);
    image(getImage("avatars/robot_female_2"), 50, 180);
    image(getImage("avatars/robot_female_3"), 150, 180);
    
    fill(255, 255, 0);
    ellipse(330, 250, 100, 100);
     
     fill(0, 0, 0);
     ellipse(300, 230, 25, 25);
     ellipse(330, 230, 25, 25);
     
     fill(255, 0, 0);
     ellipse(315, 275, 50, 50);
     
     
     
     fill(150, 0, 0);
     textSize(15);
     text("We are awake.", 200, 165);
    fill(150, 76, 2);
     text("We are awake.", 100, 175);
};
var scene132=function(){
    var f = createFont("arial");
    textFont(f);
    background(61, 36, 6);
    noStroke();
    fill(99, 68, 22);
    rect(0, 300, 400, 100);
    image(getImage("avatars/robot_female_2"), 50, 180);
    image(getImage("avatars/robot_female_3"), 150, 180);
    
    fill(255, 255, 0);
    ellipse(330, 250, 100, 100);
     
     fill(0, 0, 0);
     ellipse(300, 230, 25, 25);
     ellipse(330, 230, 25, 25);
     
     fill(255, 0, 0);
     ellipse(315, 275, 50, 50);
     
     strokeWeight(3);
     stroke(255, 255, 0);
     line(163, 174, 314, 286);
     
     fill(255, 255, 0);
     textSize(30);
     text("GET MY \nDONUT \nBAZOOKA!", 200, 80);
};
var scene133=function(){
   var f = createFont("arial");
    textFont(f);
    background(61, 36, 6);
    noStroke();
    fill(99, 68, 22);
    rect(0, 300, 400, 100);
    image(getImage("avatars/robot_female_2"), 0, 180);
    image(getImage("creatures/Winston"), 115, 180);
    image(getImage("avatars/robot_female_3"), 220, 180);
    
    
     
     
     
     fill(150, 0, 0);
     textSize(15);
     text("We got it.", 275, 165);
     
     var bot1X=305;


fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);
    
};
var scene134=function(){
     var f = createFont("arial");
    textFont(f);
    background(61, 36, 6);
    noStroke();
    fill(99, 68, 22);
    rect(0, 300, 400, 100);
    image(getImage("avatars/robot_female_2"), 0, 180);
    image(getImage("avatars/robot_female_3"), 100, 180);
    
    
     var bot1X=200;

image(getImage("creatures/Winston"),bot1X+22,39,46,46);
fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);
     
     strokeWeight(3);
     stroke(255, 255, 0);
     line(163, 100, 260, 75);
     
     fill(255, 255, 0);
     textSize(15);
     text("NOW \nLET'S GO \nTO WAR!", 140, 100);
     
};
var scene135=function(){
    var f = createFont("arial");
    textFont(f);
    background(61, 36, 6);
    noStroke();
    fill(99, 68, 22);
    rect(0, 300, 400, 100);
    image(getImage("avatars/robot_female_2"), 0, 180);
    image(getImage("avatars/robot_female_3"), 100, 180);
    
    
     var bot1X=200;

image(getImage("creatures/Winston"),bot1X+22,39,46,46);
fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);
     
     strokeWeight(3);
     stroke(255, 255, 0);
     line(163, 100, 260, 75);
     
     fill(255, 255, 0);
     textSize(15);
     text("Ooh! \nA \ndonut!", 140, 100);
     
     strokeWeight(1);
     stroke(255, 255, 255);
     line(350, 150, 350, 0);
     
     strokeWeight(15);
     stroke(234, 0, 255);
     fill(61, 36, 6);
     ellipse(350, 150, 30, 30);
};
var scene136=function(){
    var f = createFont("arial");
    textFont(f);
    background(61, 36, 6);
    noStroke();
    fill(99, 68, 22);
    rect(0, 300, 400, 100);
    image(getImage("avatars/robot_female_2"), 0, 180);
    image(getImage("avatars/robot_female_3"), 100, 180);
    
    
     var bot1X=215;

image(getImage("creatures/Winston"),bot1X+22,39,46,46);
fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);
     
     strokeWeight(3);
     stroke(255, 255, 0);
     line(163, 100, 260, 75);
     
     fill(255, 255, 0);
     textSize(15);
     text("Come \nback \ndonut!", 140, 100);
     
     strokeWeight(1);
     stroke(255, 255, 255);
     line(375, 150, 400, 0);
     
     strokeWeight(15);
     stroke(234, 0, 255);
     fill(61, 36, 6);
     ellipse(375, 150, 30, 30);
};
var scene137=function(){
    background(255, 255, 255);
    textSize(30);
    fill(0, 0, 0);
    text("A few feet later...", 200, 200);
};
var scene138=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

var bot1X=51;

image(getImage("creatures/Winston"),bot1X+22,39,46,46);
fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);

strokeWeight(3);
     stroke(255, 255, 0);
     line(175, 60, 200, 75);
     
     fill(255, 255, 0);
     textSize(15);
     text("Gotcha!", 250, 100);
     
     strokeWeight(1);
     stroke(255, 255, 255);
     line(175, 100, 175, 0);
     
     strokeWeight(15);
     stroke(234, 0, 255);
     fill(61, 36, 6);
     ellipse(175, 100, 30, 30);
};
var scene139=function(){
     noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

var bot1X=51;

image(getImage("creatures/Winston"),bot1X+22,39,46,46);
fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);

strokeWeight(3);
     stroke(255, 255, 0);
     line(175, 60, 200, 75);
     
     fill(255, 255, 0);
     textSize(15);
     text("Oh boy...", 250, 100);
     
     strokeWeight(1);
     stroke(255, 255, 255);
     line(175, 100, 175, 0);
     
     strokeWeight(15);
     stroke(234, 0, 255);
     fill(61, 36, 6);
     ellipse(175, 100, 30, 30);
};
var scene140=function(){
    background(0, 200, 255);
   noStroke();
    fill(0, 115, 0);
rect(0,220,400,180);

fill(255, 207, 15);
rect(0, 210, 15, 30);
rect(20, 210, 15, 30);
rect(0, 180, 35, 30);
image(getImage("creatures/Winston"), 10, 170, 15, 15);

image(getImage("avatars/avatar-team"), 200, 200, 30, 30);

image(getImage("avatars/leafers-ultimate"), 300, 200, 30, 30);
image(getImage("avatars/aqualine-ultimate"), 315, 200, 30, 30);
image(getImage("avatars/starky-ultimate"), 330, 200, 30, 30);

fill(0, 0, 0);
textSize(30);
text("Meanwhile, \nthey are all at war! \nDun, dun, dun...", 200, 50);
};
var scene141=function(){
     noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

battleLeafers(225,150);

var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(225,185);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
line(battleS-200,battleS2+45,battleS+50,battleS2+45);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS2+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(225,225);

strokeWeight(5);
stroke(220, 230, 0);
line(300,100,200,168);
fill(200, 255, 0);
textSize(15);
text("Alright, team. \nNow that we are at war, \nI want to ask a question:", 250, 50);
};
var scene142=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

battleLeafers(225,150);

var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(225,185);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
line(battleS-200,battleS2+45,battleS+50,battleS2+45);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS2+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(225,225);

strokeWeight(5);
stroke(220, 230, 0);
line(300,100,200,168);
fill(200, 255, 0);
textSize(15);
text("Where's Duskpin?", 250, 50);
};
var scene143=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

battleLeafers(225,150);

var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(225,185);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
line(battleS-200,battleS2+45,battleS+50,battleS2+45);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS2+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(225,225);

strokeWeight(5);
stroke(200, 150, 200);
line(400,50,300,100);
fill(200, 150, 200);
textSize(15);
text("Looking for me?", 250, 50);
};
var scene144=function(){
noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

//A truck that is load with donuts.

//truck middle and front
fill(200, 100, 10);
rect(50, 150, 250, 100);
rect(300, 175, 75, 80, 30);

//truck light
fill(255, 230, 0);
rect(345, 200, 30, 30);

//truck top
fill(200, 100, 0);
rect(200, 50, 100, 100);

//truck window
fill(0, 200, 255);
rect(212, 63, 75, 75);

//a boy
image(getImage("cute/CharacterBoy"), 176, 60, 100, 100);

//steering wheel
strokeWeight(3);
stroke(0, 0, 0);
line(260, 125, 285, 138);
line(255, 135, 265, 115);

//wheels

//back wheel
strokeWeight(15);
stroke(0, 0, 0);
fill(255, 255, 255);
ellipse(75, 283, 50, 50);

//front wheel
strokeWeight(15);
stroke(0, 0, 0);
fill(255, 255, 255);
ellipse(275, 283, 50, 50);

//donuts
strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(55, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(55, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(55, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(55, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(55, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(55, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(55, 54, 10, 10);

//a boy's son
image(getImage("cute/CharacterBoy"), 99, 8, 50, 50);

image(getImage("avatars/duskpin-ultimate"), 200, 200);
strokeWeight(5);
stroke(179, 0, 255);
line(176, 185, 190, 240);

fill(179, 0, 255);
textSize(15);
text("Ta-da!", 179, 180);

};
var scene145=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

battleLeafers(225,150);

var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(225,185);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
line(battleS-200,battleS2+45,battleS+50,battleS2+45);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS2+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(225,225);

strokeWeight(5);
stroke(220, 230, 0);
line(300,100,200,168);
fill(200, 255, 0);
textSize(15);
text("Fantastic! Now, we have Winston's finest \nweakness", 250, 50);
};
var scene146=function(){
    background(255, 255, 255);
    image(getImage("creatures/Hopper-Happy"), -220, -108, 1000, 1000);
    
    strokeWeight(5);
    stroke(0, 0, 0);
    line(100, 246, 208, 365);
    
    fill(0, 0, 0);
    textSize(15);
    text("DONUTS!", 100, 246);
};
var scene147=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

var bot1X=51;

image(getImage("creatures/Winston"),bot1X+22,39,46,46);
fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);

strokeWeight(3);
     stroke(255, 255, 0);
     line(175, 60, 200, 75);
     
     fill(255, 255, 0);
     textSize(15);
     text("I must get my army \nat once!", 250, 100);
     
    
     
};
var scene148=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

var bot1X=200;

image(getImage("creatures/Winston"),bot1X+22,39,46,46);
fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);

image(getImage("avatars/robot_female_2"), 0, 100); 
image(getImage("avatars/robot_female_3"), 100, 100);

strokeWeight(3);
stroke(173, 3, 3);
line(55, 60, 30, 100);
line(55, 60, 155, 100);
fill(173, 3, 3);
textSize(10);
text("Here they are!", 40, 50);     
     
     
};
var scene149=function(){
   noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

//army of winstons and amelia bots
image(getImage("avatars/robot_female_1"), 0, 100);
image(getImage("avatars/robot_female_1"), 10, 100);
image(getImage("avatars/robot_female_1"), 20, 100);
image(getImage("avatars/robot_female_1"), 30, 100);
image(getImage("avatars/robot_female_1"), 40, 100);
image(getImage("avatars/robot_female_1"), 50, 100);
image(getImage("avatars/robot_female_1"), 60, 100);
image(getImage("avatars/robot_female_1"), 70, 100);
image(getImage("avatars/robot_female_1"), 80, 100);
image(getImage("avatars/robot_female_1"), 90, 100);
image(getImage("avatars/robot_female_1"), 100, 100);
image(getImage("avatars/robot_female_2"), 0, 150);
image(getImage("avatars/robot_female_2"), 10, 150);
image(getImage("avatars/robot_female_2"), 20, 150);
image(getImage("avatars/robot_female_2"), 30, 150);
image(getImage("avatars/robot_female_2"), 40, 150);
image(getImage("avatars/robot_female_2"), 50, 150);
image(getImage("avatars/robot_female_2"), 60, 150);
image(getImage("avatars/robot_female_2"), 70, 150);
image(getImage("avatars/robot_female_2"), 80, 150);
image(getImage("avatars/robot_female_2"), 90, 150);
image(getImage("avatars/robot_female_2"), 100, 150);
image(getImage("avatars/robot_female_3"), 0, 200);
image(getImage("avatars/robot_female_3"), 10, 200);
image(getImage("avatars/robot_female_3"), 20, 200);
image(getImage("avatars/robot_female_3"), 30, 200);
image(getImage("avatars/robot_female_3"), 40, 200);
image(getImage("avatars/robot_female_3"), 50, 200);
image(getImage("avatars/robot_female_3"), 60, 200);
image(getImage("avatars/robot_female_3"), 70, 200);
image(getImage("avatars/robot_female_3"), 80, 200);
image(getImage("avatars/robot_female_3"), 90, 200);
image(getImage("avatars/robot_female_3"), 100, 200);
image(getImage("creatures/Winston"), 0, 250);
image(getImage("creatures/Winston"), 10, 250);
image(getImage("creatures/Winston"), 20, 250);
image(getImage("creatures/Winston"), 30, 250);
image(getImage("creatures/Winston"), 40, 250);
image(getImage("creatures/Winston"), 50, 250);
image(getImage("creatures/Winston"), 60, 250);
image(getImage("creatures/Winston"), 70, 250);
image(getImage("creatures/Winston"), 80, 250);
image(getImage("creatures/Winston"), 90, 250);
image(getImage("creatures/Winston"), 100, 250);

};
var scene150=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

var bot1X=200;

image(getImage("creatures/Winston"),bot1X+22,39,46,46);
fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);

image(getImage("avatars/robot_female_2"), 0, 100); 
image(getImage("avatars/robot_female_3"), 100, 100);

strokeWeight(3);
stroke(255, 230, 0);
line(55, 60, 155, 60);
fill(196, 157, 0);
textSize(10);
text("Fascinating! \nNow, \narmy of \nWinstons \nand Amelia bots...\nATTACK!!!", 40, 40); 
};
var scene151=function(){
   noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

battleLeafers(225,150);

var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(225,185);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
line(battleS-200,battleS2+45,battleS+50,battleS2+45);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS2+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(225,225);

strokeWeight(5);
stroke(101, 102, 87);
line(265,288,190,317);
fill(63, 64, 59);
textSize(15);
text("Avatar Team, \nATTACK!!!", 164, 282);
};
var scene152=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);



strokeWeight(5);
stroke(38, 230, 0);
line(50,254,200,258);
fill(200, 255, 0);

strokeWeight(5);
stroke(0, 230, 219);
line(50,284,200,258);
fill(200, 255, 0);

strokeWeight(5);
stroke(89, 99, 98);
line(50,314,200,258);
fill(255, 255, 255);
textSize(15);
text("AAAH!!!", 250, 250);
};
var scene153=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

strokeWeight(5);
stroke(11, 158, 129);
line(235,70,87,168);
fill(11, 158, 129);
textSize(15);
text("What do we do, now?", 250, 50);
};
var scene154=function(){
       noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);



strokeWeight(5);
stroke(215, 0, 230);
line(95,245,172,284);

strokeWeight(5);
stroke(230, 0, 0);
line(118,245,172,284);

strokeWeight(5);
stroke(230, 196, 0);
line(176,245,172,284);

strokeWeight(5);
stroke(0, 230, 12);
line(142,245,172,284);

fill(255, 255, 255);
textSize(15);
text("Sing a song!", 204, 299);
};
var scene155=function(){
     noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

strokeWeight(5);
stroke(11, 158, 129);
line(235,70,87,168);
fill(11, 158, 129);
textSize(15);
text("Okay!", 250, 50);
};
var scene156=function(){
    background(255, 255, 255);
    //lyrics
{
image(getImage("avatars/avatar-team"), 100, 125);
//song playing



//Mr. Pants: There is war in Khan Academy.
//But we all know that the donuts are gluten free.
//And since the Winstons are turning into Baby Winstons.
//That means that the Avatar Team will always win.

//The Avatar Team Will Always Win.

//Also, Big Winston is really big.
//The donuts are flooding to his legs.
//And Renzo is about to stab its feet.
//And we all know that it's pretty neat.

//The bomb is about to explode in yeets

//Mr. Pants: Guys, I cannot do this in solo.
//Mr Pink, Marcimus, Leafers Jr., & Hopper: Okay!
//Hopper: All together now!

//Mr. Pants, Mr. Pink, Marcimus, Leafers Jr., & Hopper:
//Oh noes is already at jail.
//The truck has already failed.
//And Renzo is drowning in the sea
//of Donuts. Send help! Please?

//Hopper: Everyone! I need you all to harmonize along with this song!
//Mr. Pants: I wrote this, so we can all win!


//Mr. Pants, Mr. Pink, Marcimus, Leafers Jr., Hopper, Leafers, Aqualine, Starky, Duskpin, a boy, and the boy's son:
//If there was someone out there to stop the bomb before it explodes.
//Please, we didn't mean to break fourth-wall with the codes.
//oh, oh, oh,
//Nose

//Big Winston isn't turning into Baby Winston.
//We wonder why he isn't turning into
//Baby Winston, again and again!
//But we all know that we love you!

//Sam has cloned himself
//The Jonny bots had also cloned themselves
//And the bomb is almost to the ground
//But the truck is lucky to be found.

//A boy and his son are getting out around

//The truck exploded to wounds.

//And so, Khan Academy is safe once again!!!

//THE LYRICS ARE NOT COMPLETED YET. PLEASE WAIT A WHILE.
}
fill(0, 0, 0);
textSize(30);
text("The Avatar Team Will \n   Always Win", 190, 30);

textSize(15);
text("In the tune of ''Time Adventure'' from Adventure Time.", 190, 300);

};
var scene157=function(){
     background(0, 200, 255);
   noStroke();
    fill(0, 115, 0);
rect(0,220,400,180);

fill(255, 207, 15);
rect(0, 210, 15, 30);
rect(20, 210, 15, 30);
rect(0, 180, 35, 30);
image(getImage("creatures/Winston"), 10, 170, 15, 15);

image(getImage("avatars/avatar-team"), 200, 200, 30, 30);

image(getImage("avatars/leafers-ultimate"), 300, 200, 30, 30);
image(getImage("avatars/aqualine-ultimate"), 315, 200, 30, 30);
image(getImage("avatars/starky-ultimate"), 330, 200, 30, 30);

fill(0, 0, 0);
textSize(30);
text("🎵There is war in \nKhan Academy...🎵", 200, 50);

image(getImage("avatars/robot_female_2"), 0, 250, 30, 30);
image(getImage("avatars/robot_female_3"), 30, 250, 30, 30);
image(getImage("avatars/duskpin-ultimate"), 350, 200, 30, 30);
image(getImage("cute/CharacterBoy"), 360, 200, 30, 30);
image(getImage("cute/CharacterBoy"), 360, 215, 15, 15);
image(getImage("avatars/robot_female_1"), 0, 275, 30, 30);
image(getImage("avatars/robot_female_1"), 10, 275, 30, 30);
image(getImage("avatars/robot_female_1"), 20, 275, 30, 30);
image(getImage("avatars/robot_female_1"), 30, 275, 30, 30);
image(getImage("avatars/robot_female_1"), 40, 275, 30, 30);
image(getImage("avatars/robot_female_1"), 50, 275, 30, 30);
image(getImage("avatars/robot_female_1"), 60, 275, 30, 30);
image(getImage("avatars/robot_female_1"), 70, 275, 30, 30);
image(getImage("avatars/robot_female_1"), 80, 275, 30, 30);
image(getImage("avatars/robot_female_1"), 90, 275, 30, 30);
image(getImage("avatars/robot_female_1"), 100, 275, 30, 30);
image(getImage("avatars/robot_female_2"), 0, 290, 30, 30);
image(getImage("avatars/robot_female_2"), 10, 290, 30, 30);
image(getImage("avatars/robot_female_2"), 20, 290, 30, 30);
image(getImage("avatars/robot_female_2"), 30, 290, 30, 30);
image(getImage("avatars/robot_female_2"), 40, 290, 30, 30);
image(getImage("avatars/robot_female_2"), 50, 290, 30, 30);
image(getImage("avatars/robot_female_2"), 60, 290, 30, 30);
image(getImage("avatars/robot_female_2"), 70, 290, 30, 30);
image(getImage("avatars/robot_female_2"), 80, 290, 30, 30);
image(getImage("avatars/robot_female_2"), 90, 290, 30, 30);
image(getImage("avatars/robot_female_2"), 100, 290, 30, 30);
image(getImage("avatars/robot_female_3"), 0, 305, 30, 30);
image(getImage("avatars/robot_female_3"), 10, 305, 30, 30);
image(getImage("avatars/robot_female_3"), 20, 305, 30, 30);
image(getImage("avatars/robot_female_3"), 30, 305, 30, 30);
image(getImage("avatars/robot_female_3"), 40, 305, 30, 30);
image(getImage("avatars/robot_female_3"), 50, 305, 30, 30);
image(getImage("avatars/robot_female_3"), 60, 305, 30, 30);
image(getImage("avatars/robot_female_3"), 70, 305, 30, 30);
image(getImage("avatars/robot_female_3"), 80, 305, 30, 30);
image(getImage("avatars/robot_female_3"), 90, 305, 30, 30);
image(getImage("avatars/robot_female_3"), 100, 305, 30, 30);
image(getImage("creatures/Winston"), 0, 320, 30, 30);
image(getImage("creatures/Winston"), 10, 320, 30, 30);
image(getImage("creatures/Winston"), 20, 320, 30, 30);
image(getImage("creatures/Winston"), 30, 320, 30, 30);
image(getImage("creatures/Winston"), 40, 320, 30, 30);
image(getImage("creatures/Winston"), 50, 320, 30, 30);
image(getImage("creatures/Winston"), 60, 320, 30, 30);
image(getImage("creatures/Winston"), 70, 320, 30, 30);
image(getImage("creatures/Winston"), 80, 320, 30, 30);
image(getImage("creatures/Winston"), 90, 320, 30, 30);
image(getImage("creatures/Winston"), 100, 320, 30, 30);
};
var scene158=function(){
    {
noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

//A truck that is load with donuts.

//truck middle and front
fill(200, 100, 10);
rect(50, 150, 250, 100);
rect(300, 175, 75, 80, 30);

//truck light
fill(255, 230, 0);
rect(345, 200, 30, 30);

//truck top
fill(200, 100, 0);
rect(200, 50, 100, 100);

//truck window
fill(0, 200, 255);
rect(212, 63, 75, 75);

//a boy
image(getImage("cute/CharacterBoy"), 176, 60, 100, 100);

//steering wheel
strokeWeight(3);
stroke(0, 0, 0);
line(260, 125, 285, 138);
line(255, 135, 265, 115);

//wheels

//back wheel
strokeWeight(15);
stroke(0, 0, 0);
fill(255, 255, 255);
ellipse(75, 283, 50, 50);

//front wheel
strokeWeight(15);
stroke(0, 0, 0);
fill(255, 255, 255);
ellipse(275, 283, 50, 50);

//donuts
strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(55, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(55, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(55, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(55, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(29, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(35, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(34, 54, 10, 10);

//a boy's son
image(getImage("cute/CharacterBoy"), 99, 8, 50, 50);
}

strokeWeight(5);
stroke(0, 0, 0);
line(224, 132, 190, 200);
fill(0, 0, 0);
textSize(15);
text("Come on, son. Throw them!", 190, 215);

strokeWeight(5);
stroke(0, 0, 0);
line(122, 76, 300, 200);
fill(0, 0, 0);
textSize(15);
text("Okay, \ndaddy!", 311, 215);

fill(0, 0, 0);
textSize(30);
text("🎵But we \nall know that the donuts \nare gluten free.🎵", 180, 300);

};
var scene159=function(){
   noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);


//army of winstons and amelia bots
{
image(getImage("creatures/Winston"), 0, 100);
image(getImage("creatures/Winston"), 30, 100);
image(getImage("creatures/Winston"), 60, 100);
image(getImage("creatures/BabyWinston"), 90, 100);
image(getImage("creatures/Winston"), 120, 100);
image(getImage("creatures/Winston"), 150, 100);
image(getImage("creatures/Winston"), 180, 100);
image(getImage("creatures/BabyWinston"), 210, 100);
image(getImage("creatures/Winston"), 240, 100);
image(getImage("creatures/Winston"), 270, 100);
image(getImage("creatures/Winston"), 300, 100);
image(getImage("creatures/Winston"), 0, 150);
image(getImage("creatures/Winston"), 30, 150);
image(getImage("creatures/Winston"), 60, 150);
image(getImage("creatures/Winston"), 90, 150);
image(getImage("creatures/Winston"), 120, 150);
image(getImage("creatures/Winston"), 150, 150);
image(getImage("creatures/Winston"), 180, 150);
image(getImage("creatures/Winston"), 210, 150);
image(getImage("creatures/Winston"), 240, 150);
image(getImage("creatures/Winston"), 270, 150);
image(getImage("creatures/Winston"), 300, 150);
image(getImage("creatures/Winston"), 0, 200);
image(getImage("creatures/Winston"), 30, 200);
image(getImage("creatures/Winston"), 60, 200);
image(getImage("creatures/BabyWinston"), 90, 200);
image(getImage("creatures/BabyWinston"), 120, 200);
image(getImage("creatures/BabyWinston"), 150, 200);
image(getImage("creatures/BabyWinston"), 180, 200);
image(getImage("creatures/BabyWinston"), 210, 200);
image(getImage("creatures/Winston"), 240, 200);
image(getImage("creatures/Winston"), 270, 200);
image(getImage("creatures/Winston"), 300, 200);
image(getImage("creatures/Winston"), 0, 250);
image(getImage("creatures/Winston"), 30, 250);
image(getImage("creatures/Winston"), 60, 250);
image(getImage("creatures/BabyWinston"), 90, 250);
image(getImage("creatures/BabyWinston"), 120, 250);
image(getImage("creatures/BabyWinston"), 150, 250);
image(getImage("creatures/BabyWinston"), 180, 250);
image(getImage("creatures/BabyWinston"), 210, 250);
image(getImage("creatures/Winston"), 240, 250);
image(getImage("creatures/Winston"), 270, 250);
image(getImage("creatures/Winston"), 300, 250);
}

//donuts
{
    strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 25, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 50, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(200, 25, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(250, 50, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 25, 30, 30);




}

fill(0, 0, 0);
textSize(15);
text("🎵And since the Winstons are turning into Baby Winstons...🎵", 200, 100);

};
var scene160=function(){
     noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/robot_female_1"), 100, 100);
image(getImage("avatars/robot_female_2"), 100, 200);
image(getImage("avatars/robot_female_3"), 100, 300);

var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

battleLeafers(50,50);

fill(0, 0, 0);
textSize(15);
text("*crash*", 215, 120);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(250,175);

strokeWeight(6);
stroke(150, 0, 0);
line(130,230,72,245);
fill(150, 0, 0);
textSize(15);
text("You are\ncreeping \n me out.", 30, 230);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
line(battleS-200,battleS2+45,battleS+50,battleS2+45);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(250,292);

fill(0, 0, 0);
textSize(15);
text("                  *pew pew*", 215, 300);

textSize(15);
text("🎵That means that the Avatar Team will always win!🎵", 180, 50);

};
var scene161=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

strokeWeight(5);
stroke(11, 158, 129);
line(235,70,87,168);
fill(11, 158, 129);
textSize(15);
text("🎵The Avatar Team will always win!🎵", 220, 50);
};
var scene162=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

strokeWeight(5);
stroke(11, 158, 129);
line(235,70,87,168);
fill(11, 158, 129);
textSize(15);
text("🎵Also...🎵", 220, 50);
};
var scene163=function(){
         background(0, 200, 255);
   noStroke();
    fill(0, 115, 0);
rect(0,220,400,180);

var bot1X=51;

image(getImage("creatures/Winston"),bot1X+22,39,46,46);
fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);

image(getImage("avatars/avatar-team"), 300, 200, 30, 30);


fill(0, 0, 0);
textSize(29);
text("🎵Big Winston is really big...🎵", 200, 275);

//donuts
{
strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(50, 230, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 230, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 230, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(80, 230, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 230, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 230, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(110, 230, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 230, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 230, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(140, 230, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 220, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 220, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(80, 220, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 220, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 220, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(110, 220, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 220, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 220, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 210, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(80, 210, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 210, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 210, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(110, 210, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 210, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(80, 200, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 200, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 200, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(110, 200, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 190, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 190, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(200, 150, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 100, 10, 10);

strokeWeight(5);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 150, 10, 10);

}

};
var scene164=function(){
    background(0, 200, 255);
    strokeWeight(3);
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 0, 400, 155);
    
    stroke(0, 0, 0);
    fill(209, 0, 0);
    ellipse(200, -50, 100, 100);
    
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 155, 100, 250);
    rect(300, 155, 100, 250);
    
    stroke(0, 0, 0);
    var amongguyX=130;
var amongguyY=180;

strokeWeight(3);
fill(209, 0, 0);
arc(amongguyX,amongguyY+2,37,33,-180,0);
rect(amongguyX-19,amongguyY,37,42,5);
rect(amongguyX-18,amongguyY+41,13,20,5);
rect(amongguyX+6,amongguyY+40,13,20,5);
arc(amongguyX-20,amongguyY+19,21,45,-270,-83);
fill(18, 219, 255);
ellipse(amongguyX+16,amongguyY+2,24,16);
noStroke();
fill(209,0,0);
rect(amongguyX-16,amongguyY-6,18,38);
rect(amongguyX-16,amongguyY+20,10,38);
rect(amongguyX+8,amongguyY+11,10,38);

fill(0, 0, 0);
textSize(22);
text("                                                                  🎵The donuts are flooding to his legs...🎵", 0, 80);

//donuts
{
strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 250, 30, 30);
}
};
var scene165=function(){
    //The Donut Flood
{
    strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 0, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 30, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 60, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 90, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 120, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 150, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 180, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 210, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 240, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 270, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 300, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 330, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 360, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 390, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 390, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 390, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 390, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 390, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 390, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 390, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 390, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 390, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 390, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 390, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 390, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 390, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 390, 30, 30);
}

 image(getImage("cute/Rock"), -50, 126, 500, 300);

//Robo-Winston's Legs
stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 7, 100, 250);
    rect(300, 7, 100, 250);
    
//Robo-Winston's Feet
stroke(255, 217, 12);
    fill(255, 217, 15);
    arc(150, 265, 150, 150, 180, 360);

//Renzo and his knife
stroke(0, 0, 0);
    var amongguyX=130;
var amongguyY=125;

strokeWeight(3);
fill(209, 0, 0);
arc(amongguyX,amongguyY+2,37,33,-180,0);
rect(amongguyX-19,amongguyY,37,42,5);
rect(amongguyX-18,amongguyY+41,13,20,5);
rect(amongguyX+6,amongguyY+40,13,20,5);
arc(amongguyX-20,amongguyY+19,21,45,-270,-83);
fill(18, 219, 255);
ellipse(amongguyX+16,amongguyY+2,24,16);
noStroke();
fill(209,0,0);
rect(amongguyX-16,amongguyY-6,18,38);
rect(amongguyX-16,amongguyY+20,10,38);
rect(amongguyX+8,amongguyY+11,10,38);

fill(166, 166, 166);
    rect(160, 155, 5, 30);
    
    noStroke();
    fill(255, 0, 0);
    textSize(10);
    text("*stab*", 150, 215);
    
    fill(0, 0, 0);
    textSize(30);
    text("                              🎵And Renzo is \n                                   about to stab its feet...🎵", 50, 300);
};
var scene166=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

strokeWeight(5);
stroke(11, 158, 129);
line(235,70,87,168);
fill(5, 79, 64);
textSize(15);
text("🎵And we all know that it's \npretty neat!🎵", 220, 50);
};
var scene167=function(){
    {
noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

//A truck that is load with donuts.

//truck middle and front
fill(200, 100, 10);
rect(50, 150, 250, 100);
rect(300, 175, 75, 80, 30);

//truck light
fill(255, 230, 0);
rect(345, 200, 30, 30);

//truck top
fill(200, 100, 0);
rect(200, 50, 100, 100);

//truck window
fill(0, 200, 255);
rect(212, 63, 75, 75);

//a boy
image(getImage("cute/CharacterBoy"), 176, 60, 100, 100);

//steering wheel
strokeWeight(3);
stroke(0, 0, 0);
line(260, 125, 285, 138);
line(255, 135, 265, 115);

//wheels

//back wheel
strokeWeight(15);
stroke(0, 0, 0);
fill(255, 255, 255);
ellipse(75, 283, 50, 50);

//front wheel
strokeWeight(15);
stroke(0, 0, 0);
fill(255, 255, 255);
ellipse(275, 283, 50, 50);

//donuts
strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(55, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(70, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(85, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(100, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(115, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(130, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(145, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 144, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(190, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(175, 54, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 129, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 114, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 99, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 84, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 69, 10, 10);

strokeWeight(3);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(160, 54, 10, 10);



//a boy's son
image(getImage("cute/CharacterBoy"), 99, 97, 50, 50);
}

strokeWeight(1);
stroke(0, 0, 0);
line(127, 139, 108, 180);

fill(0, 0, 0);
textSize(10);
text("                  Oh...my...", 79, 194);

strokeWeight(5);
line(228, 139, 223, 180);

textSize(20);
text("                                      THE BOMB IS COMING!!!", 64, 226);
};
var scene168=function(){
    var bombY=500;
  
  noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,310,400,90);

//bomb
pushMatrix();
rotate(180);
translate(-390,-600);
strokeWeight(1);
stroke(0, 0, 0);
fill(255, 255, 255);
rect(182,bombY-50,44,112);
fill(0, 0, 0);
triangle(202,bombY-84,182,bombY-50,226,bombY-50);
quad(227,bombY+63,183,bombY+63,173,bombY+89,243,bombY+89);
rect(182,bombY-27,44,10);
rect(182,bombY+4,44,10);
rect(182,bombY+51,44,10);
popMatrix();

//The KA Headquarters
{
noStroke();
fill(255, 255, 255);
rect(160, 270, 50, 40);

fill(0, 21, 255);
textSize(30);
text("              KA", 125, 300);
}

image(getImage("avatars/avatar-team"), 84, 286, 30, 30);

//Robo-Winston
   {
    strokeWeight(3);
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 290, 5, 20);
    rect(10, 290, 5, 20);
    rect(0, 268, 17, 20);
    rect(18, 269, 10, 10);
    
    strokeWeight(1);
    stroke(0, 0, 0);
fill(255, 0, 0);
ellipse(10, 277, 10, 10);

image(getImage("creatures/Winston"), 2, 256, 15, 15);
}

strokeWeight(1);
stroke(0, 0, 0);
fill(0, 0, 0);
line(75, 276, 85, 294);

textSize(10);
text("                                                                  🎵The bomb is about to explode in yeets.🎵", 5, 250);

//army of Winstons and amelia bots, and baby winstons, (if neccessary)!
{
image(getImage("creatures/Winston"), 20, 329, 15, 15);
image(getImage("creatures/BabyWinston"), 52, 352, 15, 15);
image(getImage("avatars/robot_female_1"), 88, 329, 15, 15);
image(getImage("avatars/robot_female_2"), 102, 363, 15, 15);
image(getImage("avatars/robot_female_3"), 137, 329, 15, 15);

}

//the avatar team
{
    image(getImage("avatars/aqualine-ultimate"), 240, 311, 20, 20);
     image(getImage("avatars/duskpin-ultimate"), 240, 334, 20, 20);
      image(getImage("avatars/leafers-ultimate"), 240, 368, 20, 20);
       image(getImage("avatars/piceratops-ultimate"), 278, 311, 20, 20);
        image(getImage("avatars/primosaur-ultimate"), 292, 348, 20, 20);
         image(getImage("avatars/starky-ultimate"), 329, 368, 20, 20);
          image(getImage("cute/CharacterBoy"), 382, 311, 20, 20);
           image(getImage("cute/CharacterBoy"), 381, 311, 10, 10);
}

};
var scene169=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

strokeWeight(5);
stroke(11, 158, 129);
line(235,70,87,168);
fill(5, 79, 64);
textSize(15);
text("Guys, I cannot \ndo this in solo.", 220, 50);
};
var scene170=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

strokeWeight(5);
stroke(255, 0, 247);
line(123,290,107,232);

stroke(255, 0, 0);
line(123, 290, 122, 232);

stroke(34, 255, 0);
line(123, 290, 147, 232);

stroke(255, 162, 0);
line(123, 290, 204, 232);

fill(255, 255, 255);
textSize(15);
text("Okay!", 107, 307);
};
var scene171=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

strokeWeight(5);
stroke(255, 162, 0);
line(123, 290, 204, 232);

fill(255, 162, 0);
textSize(15);
text("All together now!", 107, 307);
};
var scene172=function(){
    var winstonImage = getImage("creatures/OhNoes-Hmm");

var winstonInJail = function(x, y){
    
    image(winstonImage, x, y, 110, 110);
    
    stroke(0);
    strokeWeight(3);
    line(x+50, y+30, x+30, y+20);
    
    line(x+80, y+30, x+95, y+20);
    
};

var winstonSays = "Hmm. You know, maybe I could convince \nothers that I'm not annoying?";

var jail = function(x, y){
    
    noStroke();
    
    fill(100, 100, 100);
    
    //jail bars
    rect(x, y, 15, 150);
    rect(x+50, y, 15, 150);
    rect(x+100, y, 15, 150);
    rect(x+150, y, 15, 150);
    
    rect(x-15, y+150, 200, 30);
    rect(x-15, y-30, 200, 30);
    
};

background(190, 190, 190);

noStroke();
fill(80, 80, 80);

rect(0, 320, 400, 80);

textSize(30);
text("              🎵Oh Noes is \n                 already in jail...🎵", 130, 30);

winstonInJail(144, 170);

jail(120, 140);

stroke(40, 40, 40);
strokeWeight(3);
line(260, 200, 330, 130);

fill(40, 40, 40);
textSize(20);
text(winstonSays, 200, 100);
};
var scene173=function(){
    {
noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

//A truck that is load with donuts.

//truck middle and front
fill(200, 100, 10);
rect(50, 150, 250, 100);
rect(300, 175, 75, 80, 30);

//truck light
fill(255, 230, 0);
rect(345, 200, 30, 30);

//truck top
fill(200, 100, 0);
rect(200, 50, 100, 100);

//truck window
fill(0, 200, 255);
rect(212, 63, 75, 75);

//a boy
image(getImage("cute/CharacterBoy"), 176, 60, 100, 100);

//steering wheel
strokeWeight(3);
stroke(0, 0, 0);
line(260, 125, 285, 138);
line(255, 135, 265, 115);

//wheels

//back wheel
strokeWeight(15);
stroke(0, 0, 0);
fill(255, 255, 255);
ellipse(75, 283, 50, 50);

//front wheel
strokeWeight(15);
stroke(0, 0, 0);
fill(255, 255, 255);
ellipse(275, 283, 50, 50);

//donuts


//a boy's son
image(getImage("cute/CharacterBoy"), 165, 116, 50, 50);

strokeWeight(3);
stroke(0, 0, 0);
line(175, 152, 150, 209);
line(227, 186, 227, 151);
fill(0, 0, 0);
textSize(10);
text("                              We ran out of donuts!", 57, 226);
textSize(20);
text("          We ran \n       out of gas!!", 184, 221);
textSize(30);
text("                      🎵The truck has \n                      already failed...🎵", 60, 345);

}
};
var scene174=function(){
    background(0, 200, 255);
    strokeWeight(3);
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 0, 400, 155);
    
    stroke(0, 0, 0);
    fill(209, 0, 0);
    ellipse(200, -50, 100, 100);
    
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 155, 100, 250);
    rect(300, 155, 100, 250);
    
    stroke(0, 0, 0);
    var amongguyX=130;
var amongguyY=205;

strokeWeight(3);
fill(209, 0, 0);
arc(amongguyX,amongguyY+2,37,33,-180,0);
rect(amongguyX-19,amongguyY,37,42,5);
rect(amongguyX-18,amongguyY+41,13,20,5);
rect(amongguyX+6,amongguyY+40,13,20,5);
arc(amongguyX-20,amongguyY+19,21,45,-270,-83);
fill(18, 219, 255);
ellipse(amongguyX+16,amongguyY+2,24,16);
noStroke();
fill(209,0,0);
rect(amongguyX-16,amongguyY-6,18,38);
rect(amongguyX-16,amongguyY+20,10,38);
rect(amongguyX+8,amongguyY+11,10,38);

fill(0, 0, 0);
textSize(22);
text("                                                                  🎵And Renzo is drowning in the sea...🎵", 0, 80);

//donuts
{
strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 250, 30, 30);
}

strokeWeight(3);
stroke(255, 0, 0);
line(239, 196, 169, 200);
fill(255, 0, 0);
textSize(15);
text("I'm okay!!!", 227, 191);
};
var scene175=function(){
    background(0, 200, 255);
    strokeWeight(3);
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 0, 400, 155);
    
    stroke(0, 0, 0);
    fill(209, 0, 0);
    ellipse(200, -50, 100, 100);
    
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 155, 100, 250);
    rect(300, 155, 100, 250);
    
    stroke(0, 0, 0);
    var amongguyX=130;
var amongguyY=222;

strokeWeight(3);
fill(209, 0, 0);
arc(amongguyX,amongguyY+2,37,33,-180,0);
rect(amongguyX-19,amongguyY,37,42,5);
rect(amongguyX-18,amongguyY+41,13,20,5);
rect(amongguyX+6,amongguyY+40,13,20,5);
arc(amongguyX-20,amongguyY+19,21,45,-270,-83);
fill(18, 219, 255);
ellipse(amongguyX+16,amongguyY+2,24,16);
noStroke();
fill(209,0,0);
rect(amongguyX-16,amongguyY-6,18,38);
rect(amongguyX-16,amongguyY+20,10,38);
rect(amongguyX+8,amongguyY+11,10,38);

fill(0, 0, 0);
textSize(22);
text("                                                              🎵...of donuts. Send help! Please?🎵", 0, 80);

//donuts
{
strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 250, 30, 30);
}

strokeWeight(3);
stroke(255, 0, 0);
line(239, 196, 169, 222);
fill(255, 0, 0);
textSize(15);
text("I said I'm okay!!! \nI don't need your help, \nbut you do need my help!!!", 227, 134);
};
var scene176=function(){
    background(0, 200, 255);
    strokeWeight(3);
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 0, 400, 155);
    
    stroke(0, 0, 0);
    fill(209, 0, 0);
    ellipse(200, -50, 100, 100);
    
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 155, 100, 250);
    rect(300, 155, 100, 250);
    
    stroke(0, 0, 0);
    var amongguyX=130;
var amongguyY=230;

strokeWeight(3);
fill(209, 0, 0);
arc(amongguyX,amongguyY+2,37,33,-180,0);
rect(amongguyX-19,amongguyY,37,42,5);
rect(amongguyX-18,amongguyY+41,13,20,5);
rect(amongguyX+6,amongguyY+40,13,20,5);
arc(amongguyX-20,amongguyY+19,21,45,-270,-83);
fill(18, 219, 255);
ellipse(amongguyX+16,amongguyY+2,24,16);
noStroke();
fill(209,0,0);
rect(amongguyX-16,amongguyY-6,18,38);
rect(amongguyX-16,amongguyY+20,10,38);
rect(amongguyX+8,amongguyY+11,10,38);

strokeWeight(2);
stroke(200, 200, 200);
fill(255, 255, 255);
rect(84, 211, 20, 30);
noStroke();
fill(255, 0, 0);
    textSize(1);
    text("This is Renzo, speaking. I just want \nto say...I want people to respect me.\nIf they don't, I will feel \nbetrayed...no...NO! I WILL NOT FEEL \nBETRAYED, but I do want to become a \nhero. All I want to do is to help my", 93, 214);
    text("friends, my fellow crewmates, my \nteam! Today, I will save Khan \nAcademy. This is Renzo, signing off.", 92, 223);

//donuts
{
strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 250, 30, 30);
}

strokeWeight(3);
stroke(255, 0, 0);
line(239, 196, 169, 222);
fill(255, 0, 0);
textSize(15);
text("It says so here, \nin this contract!!!", 227, 170);

};
var scene177=function(){
    background(0, 200, 255);
    strokeWeight(3);
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 0, 400, 155);
    
    stroke(0, 0, 0);
    fill(209, 0, 0);
    ellipse(200, -50, 100, 100);
    
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 155, 100, 250);
    rect(300, 155, 100, 250);
    
    stroke(0, 0, 0);
    var amongguyX=130;
var amongguyY=239;

strokeWeight(3);
fill(209, 0, 0);
arc(amongguyX,amongguyY+2,37,33,-180,0);
rect(amongguyX-19,amongguyY,37,42,5);
rect(amongguyX-18,amongguyY+41,13,20,5);
rect(amongguyX+6,amongguyY+40,13,20,5);
arc(amongguyX-20,amongguyY+19,21,45,-270,-83);
fill(18, 219, 255);
ellipse(amongguyX+16,amongguyY+2,24,16);
noStroke();
fill(209,0,0);
rect(amongguyX-16,amongguyY-6,18,38);
rect(amongguyX-16,amongguyY+20,10,38);
rect(amongguyX+8,amongguyY+11,10,38);

strokeWeight(2);
stroke(200, 200, 200);
fill(255, 255, 255);
rect(84, 218, 20, 30);
noStroke();
fill(255, 0, 0);
    textSize(1);
    text("This is Renzo, speaking. I just want \nto say...I want people to respect me.\nIf they don't, I will feel \nbetrayed...no...NO! I WILL NOT FEEL \nBETRAYED, but I do want to become a \nhero. All I want to do is to help my", 83, 221);
    text("friends, my fellow crewmates, my \nteam! Today, I will save Khan \nAcademy. This is Renzo, signing off.", 83, 231);

//donuts
{
strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 310, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 280, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 250, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 250, 30, 30);
}

strokeWeight(3);
stroke(255, 0, 0);
line(239, 196, 169, 222);
fill(255, 0, 0);
textSize(15);
text("It says...\nmmmh...!!!", 227, 175);
};
var scene178=function(){
    background(0, 200, 255);
strokeWeight(1);
var bot1X=150;

image(getImage("creatures/Winston"),bot1X+50,158,160,154);
fill(255, 207, 15);
rect(bot1X+-159,275,452,330);





fill(209, 0, 0);
ellipse(bot1X+42,375,200,150);
fill(112, 112, 112);
rect(bot1X-118,181,115,95);
fill(230, 176, 117);
ellipse(bot1X+-62,232,90,72);
fill(0, 0, 0);
ellipse(bot1X+-64,235,50,50);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+126,275,238,281,-179,0);

strokeWeight(5);
stroke(0, 0, 0);
line(159, 85, 192, 206);

textSize(20);
fill(0, 0, 0);
text("                THAT'S ENOUGH!!!\nGood thing my henchman, Oh\n Noes, already built the bomb! \nThis ends here!", 250, 20);

line(239, 173, 279, 195);
line(326, 173, 308, 195);
};
var scene179=function(){
    background(0, 200, 255);
   noStroke();
    fill(0, 115, 0);
rect(0,220,400,180);

var bot1X=51;

image(getImage("creatures/Winston"),bot1X+22,39,46,46);
fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);

image(getImage("avatars/avatar-team"), 300, 200, 30, 30);


fill(0, 255, 238);
textSize(20);
text("                                                                  AH, HE'S COMING THIS WAY!!!", 50, 275);

strokeWeight(1);
stroke(0, 255, 238);
line(297, 224, 260, 249);

//donuts
{
strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(50, 230, 30, 30);
ellipse(78, 230, 30, 30);
ellipse(112, 230, 30, 30);
ellipse(162, 170, 30, 30);
ellipse(50, 197, 30, 30);
ellipse(86, 191, 30, 30);
ellipse(107, 196, 30, 30);
}

fill(0, 0, 0);
textSize(15);
text("      *kick*", 150, 217);
};
var scene180=function(){
    background(0, 200, 255);
    strokeWeight(3);
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 0, 100, 155);
    
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 155, 100, 250);
    
    rect(100, 0, 200, 5);
    
    
    stroke(0, 0, 0);
    var amongguyX=130;
var amongguyY=180;

strokeWeight(3);
fill(209, 0, 0);
arc(amongguyX,amongguyY+2,37,33,-180,0);
rect(amongguyX-19,amongguyY,37,42,5);
rect(amongguyX-18,amongguyY+41,13,20,5);
rect(amongguyX+6,amongguyY+40,13,20,5);
arc(amongguyX-20,amongguyY+19,21,45,-270,-83);
fill(18, 219, 255);
ellipse(amongguyX+16,amongguyY+2,24,16);
noStroke();
fill(209,0,0);
rect(amongguyX-16,amongguyY-6,18,38);
rect(amongguyX-16,amongguyY+20,10,38);
rect(amongguyX+8,amongguyY+11,10,38);

fill(0, 0, 0);
textSize(22);
text("", 0, 80);

//donuts
{
strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 400, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 370, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(0, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(30, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(60, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(90, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(120, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(150, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(180, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(210, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(240, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(270, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(300, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(330, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(360, 340, 30, 30);

strokeWeight(15);
stroke(245, 135, 255);
fill(125, 100, 49);
ellipse(390, 340, 30, 30);

}

strokeWeight(2);
stroke(200, 200, 200);
fill(255, 255, 255);
rect(159, 166, 20, 30);
noStroke();
fill(255, 0, 0);
    textSize(1);
    text("This is Renzo, speaking. I just want \nto say...I want people to respect me.\nIf they don't, I will feel \nbetrayed...no...NO! I WILL NOT FEEL \nBETRAYED, but I do want to become a \nhero. All I want to do is to help my", 169, 169);
    text("friends, my fellow crewmates, my \nteam! Today, I will save Khan \nAcademy. This is Renzo, signing off.", 167, 180);
    
    strokeWeight(1);
    stroke(0, 0, 0);
    line(275, 67, 149, 168);
    fill(0, 0, 0);
    textSize(15);
    text("It's says here that I'm going to save the \nday, to prove that I'm a hero, so I don't get \ntreated badly!!! It also says that I'm going to \nhelp you guys win the         war, and save \n                                         Khan Academy!!!", 245, 20);
};
var scene181=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

image(getImage("avatars/mr-pink"), 60, 100);
image(getImage("avatars/marcimus"), 30, 120);
image(getImage("avatars/mr-pants"), 0, 100);
image(getImage("avatars/leafers-seedling"), 90, 105);
image(getImage("creatures/Hopper-Happy"), 150, 100);

strokeWeight(5);
stroke(255, 162, 0);
line(123, 290, 204, 232);

fill(255, 162, 0);
textSize(15);
text("Help...that's it!", 107, 307);
};
var scene182=function(){
    var bombY=467;
  
  noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,310,400,90);

//bomb
pushMatrix();
rotate(180);
translate(-390,-600);
strokeWeight(1);
stroke(0, 0, 0);
fill(255, 255, 255);
rect(182,bombY-50,44,112);
fill(0, 0, 0);
triangle(202,bombY-84,182,bombY-50,226,bombY-50);
quad(227,bombY+63,183,bombY+63,173,bombY+89,243,bombY+89);
rect(182,bombY-27,44,10);
rect(182,bombY+4,44,10);
rect(182,bombY+51,44,10);
popMatrix();

//The KA Headquarters
{
noStroke();
fill(255, 255, 255);
rect(160, 270, 50, 40);

fill(0, 21, 255);
textSize(30);
text("              KA", 125, 300);
}

image(getImage("avatars/avatar-team"), 320, 286, 30, 30);

//Robo-Winston
   {
    strokeWeight(12);
    stroke(255, 217, 15);
    fill(255, 217, 15);
    rect(0, 290, 5, 20);
    rect(10, 290, 5, 20);
    rect(0, 268, 17, 20);
    rect(18, 269, 10, 10);
    
    strokeWeight(1);
    stroke(0, 0, 0);
fill(255, 0, 0);
ellipse(10, 277, 10, 10);

image(getImage("creatures/Winston"), 2, 249, 15, 15);
}

strokeWeight(1);
stroke(255, 162, 0);
fill(255, 162, 0);
line(345, 248, 345, 294);

textSize(10);
text("              Everyone!", 317, 245);

//army of Winstons and amelia bots, and baby winstons, (if neccessary)!
{
image(getImage("creatures/BabyWinston"), 40, 329, 15, 15);
image(getImage("creatures/BabyWinston"), 52, 352, 15, 15);
image(getImage("avatars/robot_female_1"), 88, 302, 15, 15);
image(getImage("avatars/robot_female_2"), 102, 380, 15, 15);
image(getImage("avatars/robot_female_3"), 116, 329, 15, 15);

}

//the avatar team
{
    image(getImage("avatars/aqualine-ultimate"), 240, 311, 20, 20);
     image(getImage("avatars/duskpin-ultimate"), 240, 334, 20, 20);
      image(getImage("avatars/leafers-ultimate"), 240, 368, 20, 20);
       image(getImage("avatars/piceratops-ultimate"), 278, 311, 20, 20);
        image(getImage("avatars/primosaur-ultimate"), 292, 348, 20, 20);
         image(getImage("avatars/starky-ultimate"), 329, 368, 20, 20);
          image(getImage("cute/CharacterBoy"), 382, 311, 20, 20);
           image(getImage("cute/CharacterBoy"), 381, 311, 10, 10);
}

};
var scene183=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,250,400,150);

image(getImage("avatars/mr-pants"), -50, 150);
image(getImage("avatars/mr-pink"), 60, 150);
image(getImage("avatars/marcimus"), 0, 200);
image(getImage("avatars/leafers-seedling"), 107, 188);
image(getImage("creatures/Hopper-Happy"), 142, 150);



var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

battleLeafers(292,150);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(292,207);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS2+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(302,240);

image(getImage("avatars/duskpin-ultimate"), 301, 270);
image(getImage("avatars/piceratops-ultimate"), 300, 308);
image(getImage("avatars/primosaur-ultimate"), 168, 300);
image(getImage("cute/CharacterBoy"), 156, 234);
image(getImage("cute/CharacterBoy"), 230, 300, 40, 80);

strokeWeight(5);
stroke(255, 162, 0);
line(250, 75, 201, 146);
fill(255, 162, 0);
textSize(15);
text("                                                                      I need you all to harmonize along with this song!", 20, 20);
};
var scene184=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,250,400,150);

image(getImage("avatars/mr-pants-with-hat"), -17, 138, 100, 126);
image(getImage("avatars/mr-pink"), 60, 150);
image(getImage("avatars/marcimus"), 0, 200);
image(getImage("avatars/leafers-seedling"), 107, 188);
image(getImage("creatures/Hopper-Happy"), 142, 150);



var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

battleLeafers(292,150);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(292,207);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+70,battleS2+80,battleS2+75,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(302,240);

image(getImage("avatars/duskpin-ultimate"), 301, 270);
image(getImage("avatars/piceratops-ultimate"), 300, 308);
image(getImage("avatars/primosaur-ultimate"), 168, 300);
image(getImage("cute/CharacterBoy"), 156, 234);
image(getImage("cute/CharacterBoy"), 230, 300, 40, 80);

strokeWeight(5);
stroke(0, 100, 155);
line(113, 75, 33, 146);
fill(0, 100, 155);
textSize(15);
text("I wrote this so we can all win!", 104, 20);
};
var scene185=function(){
     background(163, 104, 33);

background(163, 104, 33);
pushMatrix();
translate(200, 100);
background(163, 104, 33);
scale(-1,1);
image(getImage("avatars/duskpin-ultimate"), 0, 33);
popMatrix();
scale(1,1);

//floor
noStroke();
fill(127, 0, 201);
rect(0,300,400,100);

//window
strokeWeight(10);
stroke(74, 28, 28);
fill(0, 196, 255);
rect(98,20,160,63);

//clouds
noStroke();
fill(255, 255, 255);
ellipse(138,56,15,15);
ellipse(146,56,15,15);
ellipse(155,56,15,15);
ellipse(146,49,15,15);

ellipse(188,46,15,15);
ellipse(196,46,15,15);
ellipse(205,46,15,15);
ellipse(196,39,15,15);

//chair
fill(51, 51, 51);
rect(78,164,15,88);
rect(78,249,110,15);
rect(125,264,15,45);
rect(83,291,100,15);
rect(83,306,10,9);
rect(173,306,10,9);
ellipse(88,321,13,13);
ellipse(178,321,13,13);

//desk
fill(51, 20, 20);
rect(198,231,100,93);

//computer
fill(0, 0, 0);
rect(255,181,40,50);
rect(217,162,8,53);
rect(225,183,16,8);
rect(233,191,8,40);
rect(221,225,30,6);
noFill();
strokeWeight(2);
stroke(0, 0, 0);
arc(248,209,20,20,20,142);

//outlet
fill(255, 255, 255);
noStroke();
rect(326,251,14,20);
fill(0, 0, 0);
rect(329,257,8,8);
noFill();
stroke(0);
arc(301,250,68,-48,-22,105);

noStroke();
fill(255, 255, 255);
rect(255,295,142,71,7);
triangle(241,339,256,349,256,325);

fill(0, 0, 0);
textSize(12);
text("Oh Noes!\nIt looks like they're \nbreaking the fourth wall.",318,306);
textSize(15);
text("*SIGH\nAGAIN*",82,144);
fill(0, 35, 122);
textSize(12);
text("                      Show me where",272,363);

image(getImage("creatures/OhNoes"), 85, 285);

strokeWeight(2);
stroke(0, 0, 0);
line(245, 143, 230, 158);
line(239, 143, 246, 143);
line(266, 121, 239, 143);

fill(0, 0, 0);
textSize(15);
text("🎵If there was someone out there \nto stop the bomb before it explodes...🎵", 220, 101);
};
var scene186=function(){
    background(163, 104, 33);

background(163, 104, 33);
pushMatrix();
translate(200, 100);
background(163, 104, 33);
scale(-1,1);
image(getImage("avatars/duskpin-ultimate"), 0, 33);
popMatrix();
scale(1,1);

//floor
noStroke();
fill(127, 0, 201);
rect(0,300,400,100);

//window
strokeWeight(10);
stroke(74, 28, 28);
fill(0, 196, 255);
rect(98,20,160,63);

//clouds
noStroke();
fill(255, 255, 255);
ellipse(138,56,15,15);
ellipse(146,56,15,15);
ellipse(155,56,15,15);
ellipse(146,49,15,15);

ellipse(188,46,15,15);
ellipse(196,46,15,15);
ellipse(205,46,15,15);
ellipse(196,39,15,15);

//chair
fill(51, 51, 51);
rect(78,164,15,88);
rect(78,249,110,15);
rect(125,264,15,45);
rect(83,291,100,15);
rect(83,306,10,9);
rect(173,306,10,9);
ellipse(88,321,13,13);
ellipse(178,321,13,13);

//desk
fill(51, 20, 20);
rect(198,231,100,93);

//computer
fill(0, 0, 0);
rect(255,181,40,50);
rect(217,162,8,53);
rect(225,183,16,8);
rect(233,191,8,40);
rect(221,225,30,6);
noFill();
strokeWeight(2);
stroke(0, 0, 0);
arc(248,209,20,20,20,142);

//outlet
fill(255, 255, 255);
noStroke();
rect(326,251,14,20);
fill(0, 0, 0);
rect(329,257,8,8);
noFill();
stroke(0);
arc(301,250,68,-48,-22,105);

noStroke();
fill(255, 255, 255);
rect(255,295,142,71,7);
triangle(241,339,256,349,256,325);

fill(0, 0, 0);
textSize(12);
text("Ah,\n\nThat's better..",308,308);
textSize(15);
text("How many times have they \nbroke the fourth wall?",100,104);
fill(0, 35, 122);
textSize(12);
text("                      Show me where",272,363);

image(getImage("creatures/OhNoes-Happy"), 85, 285);

strokeWeight(2);
stroke(0, 0, 0);
line(245, 143, 230, 158);
line(239, 143, 246, 143);
line(266, 121, 239, 143);
line(100, 130, 114, 162);

fill(0, 0, 0);
textSize(15);
text("🎵Please, \nwe didn't mean to \nbreak the fourth-wall \nwith the codes.🎵", 330, 57);

};
var scene187=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,250,400,150);

image(getImage("avatars/mr-pants"), -9, 170, 75, 75);
image(getImage("avatars/mr-pink"), 60, 198, 75, 75);
image(getImage("avatars/marcimus"), 0, 200, 75, 75);
image(getImage("avatars/leafers-seedling"), 107, 188, 75, 75);
image(getImage("creatures/Hopper-Happy"), 142, 196, 75, 75);



var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

battleLeafers(239,204);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(141,207);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(64,240);

fill(0, 0, 0);
textSize(30);
text("All: 🎵OH!🎵", 200, 100);

image(getImage("avatars/duskpin-ultimate"), 109, 270);
image(getImage("avatars/piceratops-ultimate"), 125, 308);
image(getImage("avatars/primosaur-ultimate"), 0, 300);
image(getImage("cute/CharacterBoy"), 0, 234);
image(getImage("cute/CharacterBoy"), 65, 300, 40, 80);
};
var scene188=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,250,400,150);

image(getImage("avatars/mr-pants"), -9, 170, 75, 75);
image(getImage("avatars/mr-pink"), 60, 198, 75, 75);
image(getImage("avatars/marcimus"), 0, 200, 75, 75);
image(getImage("avatars/leafers-seedling"), 107, 188, 75, 75);
image(getImage("creatures/Hopper-Happy"), 142, 196, 75, 75);



var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

battleLeafers(197,204);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(105,207);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(24,240);

fill(0, 0, 0);
textSize(60);
text("                      All: 🎵OH!🎵", 25, 100);

image(getImage("avatars/duskpin-ultimate"), 64, 270);
image(getImage("avatars/piceratops-ultimate"), 94, 308);
image(getImage("avatars/primosaur-ultimate"), -28, 300);
image(getImage("cute/CharacterBoy"), -37, 234);
image(getImage("cute/CharacterBoy"), 32, 300, 40, 80);
};
var scene189=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,250,400,150);

image(getImage("avatars/mr-pants"), -9, 170, 75, 75);
image(getImage("avatars/mr-pink"), 60, 198, 75, 75);
image(getImage("avatars/marcimus"), 0, 200, 75, 75);
image(getImage("avatars/leafers-seedling"), 107, 188, 75, 75);
image(getImage("creatures/Hopper-Happy"), 142, 196, 75, 75);



var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

battleLeafers(162,204);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(52,207);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(-21,240);

fill(0, 0, 0);
textSize(90);
text("              All:\n              🎵O...🎵", 13, 66);

image(getImage("avatars/duskpin-ultimate"), 46, 270);
image(getImage("avatars/piceratops-ultimate"), 74, 308);
image(getImage("avatars/primosaur-ultimate"), -51, 300);
image(getImage("cute/CharacterBoy"), -55, 234);
image(getImage("cute/CharacterBoy"), 11, 300, 40, 80);

noStroke();
fill(255, 0, 0);
ellipse(496,307,350,250);
fill(255, 157, 0);
textSize(20);
text("          BOOM!",328,293);
};
var scene190=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,250,400,150);

image(getImage("avatars/mr-pants"), 11, 170, 75, 75);
image(getImage("avatars/mr-pink"), 119, 198, 75, 75);
image(getImage("avatars/marcimus"), 32, 200, 75, 75);
image(getImage("avatars/leafers-seedling"), 154, 188, 75, 75);
image(getImage("creatures/Hopper-Happy"), 203, 196, 75, 75);



var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

battleLeafers(162,229);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(77,228);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(7,240);

fill(0, 0, 0);
textSize(15);
text("      All: noes...???", 50, 66);
text("!!!", 281, 287);

image(getImage("avatars/duskpin-ultimate"), 69, 270);
image(getImage("avatars/piceratops-ultimate"), 140, 308);
image(getImage("avatars/primosaur-ultimate"), -12, 300);
image(getImage("cute/CharacterBoy"), 226, 234);
image(getImage("cute/CharacterBoy"), 67, 300, 40, 80);
};
var scene191=function(){
     {
noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,220,400,180);

//ground of destruction
fill(82, 6, 6);
ellipse(60, 284, 113, 118);
ellipse(118, 328, 113, 118);
ellipse(187, 284, 113, 118);
ellipse(60, 368, 113, 118);
ellipse(146, 419, 113, 118);
ellipse(196, 333, 113, 118);
ellipse(280, 284, 113, 118);
ellipse(288, 354, 113, 118);
ellipse(371, 284, 113, 118);
ellipse(381, 408, 113, 118);
//A broken truck...

//truck middle and front
fill(200, 100, 10);
rect(50, 260, 250, 36);
rect(281, 217, 75, 80, 30);

//truck light
fill(150, 150, 150);
rect(323, 254, 30, 30);

//truck top
strokeWeight(10);
stroke(200, 100, 0);
fill(200, 100, 0, 1);
rect(171, 307, 100, 100);

//a boy
image(getImage("cute/CharacterBoy"), -27, 192, 100, 100);

//steering wheel
strokeWeight(3);
stroke(0, 0, 0);
line(252, 227, 285, 261);
line(242, 238, 265, 219);

//wheels

//back wheel
strokeWeight(15);
stroke(0, 0, 0);
fill(255, 255, 255);
ellipse(75, 359, 50, 50);

//front wheel
strokeWeight(15);
stroke(0, 0, 0);
fill(255, 255, 255);
ellipse(399, 283, 50, 50);

strokeWeight(5);
stroke(0, 0, 0);
line(129, 132, 30, 218);
fill(0, 0, 0);
textSize(15);
text("MY TRUCK!!!", 94, 108);



}



};
var scene192=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,250,400,150);

image(getImage("avatars/mr-pants"), 11, 170, 75, 75);
image(getImage("avatars/mr-pink"), 119, 198, 75, 75);
image(getImage("avatars/marcimus"), 32, 200, 75, 75);
image(getImage("avatars/leafers-seedling"), 154, 188, 75, 75);
image(getImage("creatures/Hopper-Happy"), 203, 196, 75, 75);



var leafers = getImage("avatars/leafers-ultimate");

var battleLeafers = function(battleL,battleL2){
    image(leafers,battleL,battleL2);
    fill(0, 0, 0);
    //Eyepatch
    line(battleL+20,battleL2+40,battleL+50,battleL2+40);
    arc(battleL+20,battleL2+40,20,40,2,180);
    //Mace tail
    ellipse(battleL+120,battleL2+100,50,50);
    
    fill(255, 255, 255);
    noStroke();
   
   
   //Spikes
    triangle(battleL+130,battleL2+120,battleL+100,battleL2+140,battleL+100,battleL2+120);
    
    
   triangle(battleL+100,battleL2+70,battleL+100,battleL2+90,battleL+120,battleL2+90);
   
   
   
   triangle(battleL+140,battleL2+110,battleL+180,battleL2+80,battleL+130,battleL2+100);
   //Shines
   fill(64, 64, 64);
    ellipse(battleL+130,battleL2+90,15,15);
    fill(255, 255, 255);
    ellipse(battleL+132,battleL2+87,5,5);
};

battleLeafers(162,229);

var aqualine= getImage("avatars/aqualine-ultimate");
var battleAqualine=function(battleA,battleA2){
    image(aqualine,battleA,battleA2);
    fill(0, 0, 0);
    strokeWeight(2);
    //Eye shadow
    line(battleA+10,battleA2+58,battleA+20,battleA2+58);
    line(battleA+10,battleA2+62,battleA+20,battleA2+62);
    fill(186, 18, 18);
    noStroke();
    //Headband
    rect(battleA+4,battleA2+40,35,5);
    
    
    rect(battleA+35,battleA2+40,15,10,5);
    rect(battleA+35,battleA2+32,15,10,5);
};


battleAqualine(77,228);

var starky =getImage("avatars/starky-ultimate");
var battleStarky = function(battleS,battleS2){
image(starky,battleS,battleS2);
//Tech eye
fill(5, 5, 5);
ellipse(battleS+50,battleS2+45,10,10);
fill(176, 169, 169);
noStroke();
ellipse(battleS+50,battleS2+45,5,5);
//Laser
stroke(255, 0, 0);
stroke(150, 12, 12);
strokeWeight(2);
//Scars
line(battleS+55,battleS2+90,battleS+50,battleS2+100);
line(battleS+60,battleS2+50,battleS+70,battleS2+30);
};

battleStarky(7,240);

fill(0, 0, 0);
textSize(30);
text("                                           🎵The truck \n                                              already exploded.🎵", 13, 66);
textSize(15);
text("Oh no.", 352, 330);

image(getImage("avatars/duskpin-ultimate"), 69, 270);
image(getImage("avatars/piceratops-ultimate"), 140, 308);
image(getImage("avatars/primosaur-ultimate"), -12, 300);
image(getImage("cute/CharacterBoy"), 309, 300, 40, 80);
};
var scene193=function(){
    {
noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,250,400,150);

var sam = getImage("avatars/spunky-sam");

var samSuit = function(x, y, expression){
    
    fill(0, 0, 255);
    ellipse(x+70, y+140, 100, 100);
    
    image(sam, x, y);
    
    fill(0, 100, 255);
    ellipse(x, y+120, 40, 40);
    ellipse(x+120, y+130, 40, 40);
    
    ellipse(x-30, y+120, 30, 30);
    ellipse(x+145, y+134, 30, 30);
    
    ellipse(x+35, y+220, 30, 30);
    ellipse(x+95, y+220, 30, 30);
    
    ellipse(x+30, y+240, 20, 20);
    ellipse(x+100, y+240, 20, 20);
    
    ellipse(x+40, y+195, 40, 40);
    ellipse(x+95, y+195, 40, 40);
    
    fill(0, 100, 255);
    ellipse(x+60, y+140, 100, 100);
    
    fill(255, 0, 0);
    stroke(255, 0, 0);
    strokeWeight(5);
    
    if(expression === 1){
        
        arc(x+60, y+98, 30, 20, 0, 180);
        
        line(x+55, y+67, x+40, y+64);
        line(x+62, y+67, x+76, y+66);
        
    }
    
    else if(expression === 2){
       
       line(x+55, y+67, x+40, y+64);
        line(x+62, y+67, x+76, y+66); 
        
        noFill();
        
        arc(x+60, y+100, 20, 10, 180, 360);
        
    }
      
    else if(expression === 3) {
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        noFill();
        arc(x+60, y+100, 20, 10, 180, 360);
        
    }
      
    else if(expression === 4) {
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        ellipse(x+60, y+100, 20, 10);
        
    }
    
    else{
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        arc(x+60, y+98, 30, 20, 0, 180);
        
    }
    
};



samSuit(50, 70, 1);

textSize(30);
fill(255, 0, 0);
text("🎵But here comes \n       Sam Boy!🎵", 149, 350);

}

};
var scene194=function(){
      {
noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,250,400,150);

var sam = getImage("avatars/spunky-sam");

var samSuit = function(x, y, expression){
    
    fill(0, 0, 255);
    ellipse(x+70, y+140, 100, 100);
    
    image(sam, x, y);
    
    fill(0, 100, 255);
    ellipse(x, y+120, 40, 40);
    ellipse(x+120, y+130, 40, 40);
    
    ellipse(x-30, y+120, 30, 30);
    ellipse(x+145, y+134, 30, 30);
    
    ellipse(x+35, y+220, 30, 30);
    ellipse(x+95, y+220, 30, 30);
    
    ellipse(x+30, y+240, 20, 20);
    ellipse(x+100, y+240, 20, 20);
    
    ellipse(x+40, y+195, 40, 40);
    ellipse(x+95, y+195, 40, 40);
    
    fill(0, 100, 255);
    ellipse(x+60, y+140, 100, 100);
    
    fill(255, 0, 0);
    stroke(255, 0, 0);
    strokeWeight(5);
    
    if(expression === 1){
        
        arc(x+60, y+98, 30, 20, 0, 180);
        
        line(x+55, y+67, x+40, y+64);
        line(x+62, y+67, x+76, y+66);
        
    }
    
    else if(expression === 2){
       
       line(x+55, y+67, x+40, y+64);
        line(x+62, y+67, x+76, y+66); 
        
        noFill();
        
        arc(x+60, y+100, 20, 10, 180, 360);
        
    }
      
    else if(expression === 3) {
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        noFill();
        arc(x+60, y+100, 20, 10, 180, 360);
        
    }
      
    else if(expression === 4) {
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        ellipse(x+60, y+100, 20, 10);
        
    }
    
    else{
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        arc(x+60, y+98, 30, 20, 0, 180);
        
    }
    
};



samSuit(50, 70, 1);

textSize(20);
fill(255, 0, 0);
text("🎵He brought his army of\n          Johnny Bots!🎵", 113, 360);

}

image(getImage("avatars/robot_male_1"), 157, 140);
image(getImage("avatars/robot_male_1"), 184, 140);
image(getImage("avatars/robot_male_1"), 212, 140);
image(getImage("avatars/robot_male_1"), 239, 140);
image(getImage("avatars/robot_male_1"), 284, 140);
image(getImage("avatars/robot_male_2"), 146, 184);
image(getImage("avatars/robot_male_2"), 179, 184);
image(getImage("avatars/robot_male_2"), 219, 184);
image(getImage("avatars/robot_male_2"), 250, 184);
image(getImage("avatars/robot_male_2"), 293, 184);
image(getImage("avatars/robot_male_3"), 146, 212);
image(getImage("avatars/robot_male_3"), 177, 212);
image(getImage("avatars/robot_male_3"), 214, 212);
image(getImage("avatars/robot_male_3"), 253, 212);
image(getImage("avatars/robot_male_3"), 291, 212);
};
var scene195=function(){
      {
noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,250,400,150);

var sam = getImage("avatars/spunky-sam");

var samSuit = function(x, y, expression){
    
    fill(0, 0, 255);
    ellipse(x+70, y+140, 100, 100);
    
    image(sam, x, y);
    
    fill(0, 100, 255);
    ellipse(x, y+120, 40, 40);
    ellipse(x+120, y+130, 40, 40);
    
    ellipse(x-30, y+120, 30, 30);
    ellipse(x+145, y+134, 30, 30);
    
    ellipse(x+35, y+220, 30, 30);
    ellipse(x+95, y+220, 30, 30);
    
    ellipse(x+30, y+240, 20, 20);
    ellipse(x+100, y+240, 20, 20);
    
    ellipse(x+40, y+195, 40, 40);
    ellipse(x+95, y+195, 40, 40);
    
    fill(0, 100, 255);
    ellipse(x+60, y+140, 100, 100);
    
    fill(255, 0, 0);
    stroke(255, 0, 0);
    strokeWeight(5);
    
    if(expression === 1){
        
        arc(x+60, y+98, 30, 20, 0, 180);
        
        line(x+55, y+67, x+40, y+64);
        line(x+62, y+67, x+76, y+66);
        
    }
    
    else if(expression === 2){
       
       line(x+55, y+67, x+40, y+64);
        line(x+62, y+67, x+76, y+66); 
        
        noFill();
        
        arc(x+60, y+100, 20, 10, 180, 360);
        
    }
      
    else if(expression === 3) {
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        noFill();
        arc(x+60, y+100, 20, 10, 180, 360);
        
    }
      
    else if(expression === 4) {
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        ellipse(x+60, y+100, 20, 10);
        
    }
    
    else{
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        arc(x+60, y+98, 30, 20, 0, 180);
        
    }
    
};



samSuit(268, 70, 1);

textSize(20);
fill(255, 0, 0);
text("🎵They want Robo-Winston \n       to get destroyed...🎵", 154, 360);
text("ARMY OF JOHNNY BOTS, ATTACK!!!", 176, 43);
strokeWeight(5);
stroke(255, 0, 0);
line(139, 57, 265, 134);
}

image(getImage("avatars/robot_male_1"), 13, 140);
image(getImage("avatars/robot_male_1"), 76, 140);
image(getImage("avatars/robot_male_1"), 114, 140);
image(getImage("avatars/robot_male_1"), 155, 140);
image(getImage("avatars/robot_male_1"), 206, 140);
image(getImage("avatars/robot_male_2"), -25, 184);
image(getImage("avatars/robot_male_2"), 46, 184);
image(getImage("avatars/robot_male_2"), 100, 184);
image(getImage("avatars/robot_male_2"), 154, 184);
image(getImage("avatars/robot_male_2"), 210, 184);
image(getImage("avatars/robot_male_3"), -6, 212);
image(getImage("avatars/robot_male_3"), 73, 212);
image(getImage("avatars/robot_male_3"), 153, 212);
image(getImage("avatars/robot_male_3"), 196, 212);
image(getImage("avatars/robot_male_3"), 246, 212);
};
var scene196=function(){
    noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,250,400,150);

var bot1X=52;

image(getImage("creatures/Winston"),bot1X+22,39,46,46);
fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);

var sam = getImage("avatars/spunky-sam");
noStroke();
var samSuit = function(x, y, expression){
    
    fill(0, 0, 255);
    ellipse(x+70, y+140, 100, 100);
    
    image(sam, x, y);
    
    fill(0, 100, 255);
    ellipse(x, y+120, 40, 40);
    ellipse(x+120, y+130, 40, 40);
    
    ellipse(x-30, y+120, 30, 30);
    ellipse(x+145, y+134, 30, 30);
    
    ellipse(x+35, y+220, 30, 30);
    ellipse(x+95, y+220, 30, 30);
    
    ellipse(x+30, y+240, 20, 20);
    ellipse(x+100, y+240, 20, 20);
    
    ellipse(x+40, y+195, 40, 40);
    ellipse(x+95, y+195, 40, 40);
    
    fill(0, 100, 255);
    ellipse(x+60, y+140, 100, 100);
    
    fill(255, 0, 0);
    stroke(255, 0, 0);
    strokeWeight(5);
    
    if(expression === 1){
        
        arc(x+60, y+98, 30, 20, 0, 180);
        
        line(x+55, y+67, x+40, y+64);
        line(x+62, y+67, x+76, y+66);
        
    }
    
    else if(expression === 2){
       
       line(x+55, y+67, x+40, y+64);
        line(x+62, y+67, x+76, y+66); 
        
        noFill();
        
        arc(x+60, y+100, 20, 10, 180, 360);
        
    }
      
    else if(expression === 3) {
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        noFill();
        arc(x+60, y+100, 20, 10, 180, 360);
        
    }
      
    else if(expression === 4) {
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        ellipse(x+60, y+100, 20, 10);
        
    }
    
    else{
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        arc(x+60, y+98, 30, 20, 0, 180);
        
    }
    
};

pushMatrix();
scale(0.5);
translate(0,171);

image(getImage("avatars/robot_male_1"), 13, 140);
image(getImage("avatars/robot_male_1"), 76, 140);
image(getImage("avatars/robot_male_1"), 114, 140);
image(getImage("avatars/robot_male_1"), 155, 140);
image(getImage("avatars/robot_male_1"), 206, 140);
image(getImage("avatars/robot_male_2"), -25, 184);
image(getImage("avatars/robot_male_2"), 46, 184);
image(getImage("avatars/robot_male_2"), 100, 184);
image(getImage("avatars/robot_male_2"), 154, 184);
image(getImage("avatars/robot_male_2"), 210, 184);
image(getImage("avatars/robot_male_3"), -6, 212);
image(getImage("avatars/robot_male_3"), 73, 212);
image(getImage("avatars/robot_male_3"), 153, 212);
image(getImage("avatars/robot_male_3"), 196, 212);
image(getImage("avatars/robot_male_3"), 246, 212);
samSuit(261, 90, 2);
popMatrix();
fill(150, 136, 74);
text("SMACK!",56,130);
text("POW!",116,154);
fill(255, 247, 0);
text("Ow, my butt!",200,45);
fill(255, 255, 255);
text("🎵The bomb is almost to the ground...🎵",14,300);
text("🎵Luckily we are getting out around...🎵",26,340);
};
var scene197=function(){
     noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,250,400,150);

var bot1X=52;

image(getImage("creatures/Winston"),bot1X+22,39,46,46);
fill(255, 207, 15);
rect(bot1X+5,72,76,78);
rect(bot1X+5,150,76,22);
rect(bot1X-34,72,39,27);
rect(bot1X+5,172,30,60);
rect(bot1X+51,172,30,60);
rect(bot1X+81,72,39,27);
fill(209, 0, 0);
ellipse(bot1X+42,101,15,15);
fill(112, 112, 112);
rect(bot1X-13,45,28,27);
fill(230, 176, 117);
ellipse(bot1X+1,58,20,20);
fill(0, 0, 0);
ellipse(bot1X+1,58,10,10);
noFill();
stroke(255,207,15);
strokeWeight(3);
arc(bot1X+45,71,54,84,-179,0);

var sam = getImage("avatars/spunky-sam");
noStroke();
var samSuit = function(x, y, expression){
    
    fill(0, 0, 255);
    ellipse(x+70, y+140, 100, 100);
    
    image(sam, x, y);
    
    fill(0, 100, 255);
    ellipse(x, y+120, 40, 40);
    ellipse(x+120, y+130, 40, 40);
    
    ellipse(x-30, y+120, 30, 30);
    ellipse(x+145, y+134, 30, 30);
    
    ellipse(x+35, y+220, 30, 30);
    ellipse(x+95, y+220, 30, 30);
    
    ellipse(x+30, y+240, 20, 20);
    ellipse(x+100, y+240, 20, 20);
    
    ellipse(x+40, y+195, 40, 40);
    ellipse(x+95, y+195, 40, 40);
    
    fill(0, 100, 255);
    ellipse(x+60, y+140, 100, 100);
    
    fill(255, 0, 0);
    stroke(255, 0, 0);
    strokeWeight(5);
    
    if(expression === 1){
        
        arc(x+60, y+98, 30, 20, 0, 180);
        
        line(x+55, y+67, x+40, y+64);
        line(x+62, y+67, x+76, y+66);
        
    }
    
    else if(expression === 2){
       
       line(x+55, y+67, x+40, y+64);
        line(x+62, y+67, x+76, y+66); 
        
        noFill();
        
        arc(x+60, y+100, 20, 10, 180, 360);
        
    }
      
    else if(expression === 3) {
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        noFill();
        arc(x+60, y+100, 20, 10, 180, 360);
        
    }
      
    else if(expression === 4) {
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        ellipse(x+60, y+100, 20, 10);
        
    }
    
    else{
        
        line(x+55, y+64, x+40, y+67);
        line(x+65, y+64, x+80, y+67);
        
        arc(x+60, y+98, 30, 20, 0, 180);
        
    }
    
};

pushMatrix();
scale(0.5);
translate(0,145);

image(getImage("avatars/robot_male_1"), 29, 92);
image(getImage("avatars/robot_male_1"), 76, 90);
image(getImage("avatars/robot_male_1"), 114, 91);
image(getImage("avatars/robot_male_1"), 155, 89);
image(getImage("avatars/robot_male_1"), 206, 90);
image(getImage("avatars/robot_male_2"), -9, 184);
image(getImage("avatars/robot_male_2"), 46, 190);
image(getImage("avatars/robot_male_2"), 100, 184);
image(getImage("avatars/robot_male_2"), 154, 184);
image(getImage("avatars/robot_male_2"), 210, 184);
image(getImage("avatars/robot_male_3"), -6, 230);
image(getImage("avatars/robot_male_3"), 73, 230);
image(getImage("avatars/robot_male_3"), 153, 230);
image(getImage("avatars/robot_male_3"), 196, 230);
image(getImage("avatars/robot_male_3"), 246, 230);
samSuit(246, 112, 2);
popMatrix();
fill(255, 247, 0);
text("Ameliabots, do something!",137,25);
};
var scene198=function(){
    background(0, 0, 0);
    fill(255, 255, 255);
    textSize(40);
    text(" To be\n continued...",200,170);
};
var scene199=function(){
    
};
var scene200=function(){
    
};


























































}



draw= function() {
    //this calls the scenes
    {
        
if(scene===-2){
scene0();
}
if(scene===0){
scene11111();
}
if(scene===1){
scene1();
}    
if(scene===2){
scene2();
}  
if(scene===3){
scene3();
}
if(scene===4){
scene4();
}
if(scene===5){
scene5();
}
if(scene===6){
scene6();
}
if(scene===7){
scene7();
}
if(scene===8){
scene8();
}
if(scene===9){
scene9();
}
if(scene===10){
scene10();
}
if(scene===11){
scene11();
}
if(scene===12){
scene12();
}
if(scene===13){
scene13();
}
if(scene===14){
scene14();
}
if(scene===15){
scene15();
}
if(scene===16){
scene16();
}
if(scene===17){
scene17();
}
if(scene===18){
scene18();
}
if(scene===19){
scene19();
}
if(scene===20){
scene20();
}
if(scene===21){
scene21();
}
if(scene===22){
scene22();
}
if(scene===23){
scene23();
}
if(scene===24){
scene24();
}
if(scene===25){
scene25();
}
if(scene===26){
scene26();
}
if(scene===27){
scene27();
}
if(scene===28){
scene28();
}
if(scene===29){
scene29();
}
if(scene===30){
scene30();
}
if(scene===31){
scene31();
}
if(scene===32){
scene32();
}
if(scene===33){
scene33();
}
if(scene===34){
scene34();
}
if(scene===35){
scene35();
}
if(scene===36){
scene36();
}
if(scene===37){
scene37();
}
if(scene===38){
scene38();
}
if(scene===39){
scene39();
}
if(scene===40){
scene40();
}
if(scene===41){
scene41();
}
if(scene===42){
scene42();
}
if(scene===43){
scene43();
}
if(scene===44){
scene44();
}
if(scene===45){
scene45();
}
if(scene===46){
scene46();
}
if(scene===47){
scene47();
}
if(scene===48){
scene48();
}
if(scene===49){
scene49();
}
if(scene===50){
scene50();
}
if(scene===51){
scene51();
}
if(scene===52){
scene52();
}
if(scene===53){
scene53();
}
if(scene===54){
scene54();
}
if(scene===55){
scene55();
}
if(scene===56){
scene56();
}
if(scene===57){
scene57();
}
if(scene===58){
scene58();
}
if(scene===59){
scene59();
}
if(scene===60){
scene60();
}
if(scene===61){
scene61();
}
if(scene===62){
scene62();
}
if(scene===63){
scene63();
}
if(scene===64){
scene64();
}
if(scene===65){
scene65();
}
if(scene===66){
scene66();
}
if(scene===67){
scene67();
}
if(scene===68){
scene68();
}
if(scene===69){
scene69();
}
if(scene===70){
scene70();
}
if(scene===71){
scene71();
}
if(scene===72){
    scene72();
}
if(scene===73){
    scene73();
}
if(scene===74){
    scene74();
}
if(scene===75){
    scene75();
}
if(scene===76){
    scene76();
}
if(scene===77){
    scene77();
}
if(scene===78){
    scene78();
}
if(scene===79){
    scene79();
}
if(scene===80){
    scene80();
}
if(scene===81){
    scene81();
}
if(scene===82){
    scene82();
}
if(scene===83){
    scene83();
}
if(scene===84){
    scene84();
}
if(scene===85){
    scene85();
}
if(scene===86){
    scene86();
}
if(scene===87){
    scene87();
}
if(scene===88){
    scene88();
}
if(scene===89){
    scene89();
}
if(scene===90){
    scene90();
}
if(scene===91){
    scene91();
}
if(scene===92){
    scene92();
}
if(scene===93){
    scene93();
}
if(scene===94){
    scene94();
}
if(scene===95){
    scene95();
}
if(scene===96){
    scene96();
}
if(scene===97){
    scene97();
}
if(scene===98){
    scene98();
}
if(scene===99){
    scene99();
}
if(scene===100){
    scene100();
}
if(scene===101){
    scene101();
}
if(scene===102){
    scene102();
}
if(scene===103){
    scene103();
}    
if(scene===104){
    scene104();
}        
if(scene===105){
    scene105();
}    
if(scene===106){
    scene106();
}    
if(scene===107){
    scene107();
}    
if(scene===108){
    scene108();
}    
if(scene===109){
    scene109();
}    
if(scene===110){
    scene110();
}    
if(scene===111){
    scene111();
}    
if(scene===112){
    scene112();
}    
if(scene===113){
    scene113();
}    
if(scene===114){
    scene114();
}    
if(scene===115){
    scene115();
}    
if(scene===116){
    scene116();
}    
if(scene===117){
    scene117();
}    
if(scene===118){
    scene118();
}    
if(scene===119){
    scene119();
}    
if(scene===120){
    scene120();
}    
if(scene===121){
    scene121();
}    
if(scene===122){
    scene122();
}    
if(scene===123){
    scene123();
}    
if(scene===124){
    scene124();
}    
if(scene===125){
    scene125();
}    
if(scene===126){
    scene126();
}    
if(scene===127){
    scene127();
}    
if(scene===128){
    scene128();
}    
if(scene===129){
    scene129();
}    
if(scene===130){
    scene130();
}    
if(scene===131){
    scene131();
}    
if(scene===132){
    scene132();
}    
if(scene===133){
    scene133();
}    
if(scene===134){
    scene134();
}    
if(scene===135){
    scene135();
}    
if(scene===136){
    scene136();
}    
if(scene===137){
    scene137();
}    
if(scene===138){
    scene138();
}    
if(scene===139){
    scene139();
}    
if(scene===140){
    scene140();
}    
if(scene===141){
    scene141();
}  
if(scene===142){
    scene142();
}  
if(scene===143){
    scene143();
}  
if(scene===144){
    scene144();
}  
if(scene===145){
    scene145();
}  
if(scene===146){
    scene146();
} 
if(scene===147){
    scene147();
}  
if(scene===148){
    scene148();
}  
if(scene===149){
    scene149();
}  
if(scene===150){
    scene150();
}  
if(scene===151){
    scene151();
}  
if(scene===152){
    scene152();
}  
if(scene===153){
    scene153();
}  
if(scene===154){
    scene154();
}  
if(scene===155){
    scene155();
}  
if(scene===156){
    scene156();
}  
if(scene===157){
    scene157();
}  
if(scene===158){
    scene158();
}  
if(scene===159){
    scene159();
}  
if(scene===160){
    scene160();
}  
if(scene===161){
    scene161();
} 
if(scene===162){
    scene162();
} 
if(scene===163){
    scene163();
} 
if(scene===164){
    scene164();
} 
if(scene===165){
    scene165();
} 
if(scene===166){
    scene166();
} 
if(scene===167){
    scene167();
} 
if(scene===168){
    scene168();
} 
if(scene===169){
    scene169();
} 
if(scene===170){
    scene170();
} 
if(scene===171){
    scene171();
} 
if(scene===172){
    scene172();
} 
if(scene===173){
    scene173();
} 
if(scene===174){
    scene174();
} 
if(scene===175){
    scene175();
} 
if(scene===176){
    scene176();
} 
if(scene===177){
    scene177();
} 
if(scene===178){
    scene178();
} 
if(scene===179){
    scene179();
} 
if(scene===180){
    scene180();
} 
if(scene===181){
    scene181();
} 
if(scene===182){
    scene182();
} 
if(scene===183){
    scene183();
} 
if(scene===184){
    scene184();
} 
if(scene===185){
    scene185();
} 
if(scene===186){
    scene186();
} 
if(scene===187){
    scene187();
} 
if(scene===188){
    scene188();
} 
if(scene===189){
    scene189();
} 
if(scene===190){
    scene190();
} 
if(scene===191){
    scene191();
} 
if(scene===192){
    scene192();
} 
if(scene===193){
    scene193();
} 
if(scene===194){
    scene194();
} 
if(scene===195){
    scene195();
} 
if(scene===196){
    scene196();
} 
if(scene===197){
    scene197();
} 
if(scene===198){
    scene198();
} 
if(scene===199){
    scene199();
} 
if(scene===200){
    scene200();
} 



}
};
