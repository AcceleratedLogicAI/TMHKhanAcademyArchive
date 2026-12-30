
//Boat Variables
var boatXpos=10;
var boatSpeed=0.4;

//Clouds Variables
var cxPos=0;
var cloud2=40;
var cloud3=-30;
var cloudSpeed=0.1;

//Trains  Variables
var Train1CenterX=-1200;
var Train2CenterX=1200;
var Train1Speed=1.2;
var Train2Speed=1.3;


var Boat=function() {
//***********************************
//Boat Design
fill(189, 201, 56);
arc(boatXpos, 343, 99, 66, 1, 180);
fill(235, 228, 228);
triangle(boatXpos+50, 325, boatXpos-40, 328, boatXpos-15, 241);
fill(112, 88, 88);
rect(boatXpos-15,229,5,112);
//image(getImage("avatars/robot_female_1"), boatXpos-11,305,43,43);
image(getImage("cute/CharacterHornGirl"), boatXpos-11,305,43,43);


//Boat Motion
boatXpos=boatXpos+boatSpeed;
if (boatXpos>650) {boatSpeed=-(boatSpeed);}
if (boatXpos<-50) {boatSpeed=abs(boatSpeed);}

//***********************************
};
var trainEngine=function() {
// Main Engine
    //Red box
        fill(255, 0, 0);
        rect(Train1CenterX,173,48,50);
        Train1CenterX=Train1CenterX+Train1Speed;
        if (Train1CenterX>1500) {Train1CenterX=-100;}
        
    //Window
    fill(0, 255, 247);
    rect(Train1CenterX+6,178,36,22);
    
    //Green wogen
       fill(132, 255, 0);
        rect(Train1CenterX+48,190,50,32);

fill(52, 148, 8);
rect(Train1CenterX+50,160,13,30);

// Set of wheels 1
fill(138, 101, 101);
ellipse(Train1CenterX+73,216,30,30);
ellipse(Train1CenterX+24,216,30,30);
//inside
fill(232, 207, 136);
ellipse(Train1CenterX+73,216,15,15);
ellipse(Train1CenterX+24,216,15,15);
//wheels conector
rect(Train1CenterX+20,213,49,5);

//Wagon
//Blue box
image(getImage("cute/CharacterBoy"), Train1CenterX+3,160,43,48);
image(getImage("cute/StoneBlock"), Train1CenterX-62,160,50,48);
image(getImage("cute/GrassBlock"), Train1CenterX-132,160,50,48);
image(getImage("cute/TreeTall"), Train1CenterX-199,160,50,48);

fill(17, 94, 138);
rect(Train1CenterX-71,190,67,32);

//Blue box
fill(240, 176, 104);
rect(Train1CenterX-138,190,64,32);

//Blue box 3
fill(144, 240, 105);
rect(Train1CenterX-206,190,64,32);

//********
//Set of Wheels 2
fill(217, 210, 210);
ellipse(Train1CenterX-20,216,30,30);
ellipse(Train1CenterX-53,216,30,30);
ellipse(Train1CenterX-93,216,30,30);
ellipse(Train1CenterX-124,216,30,30);
ellipse(Train1CenterX-157,216,30,30);
ellipse(Train1CenterX-191,216,30,30);
//inside
fill(150, 142, 120);
ellipse(Train1CenterX-20,216,20,20);
ellipse(Train1CenterX-53,216,20,20);
ellipse(Train1CenterX-93,216,20,20);
ellipse(Train1CenterX-124,216,20,20);
ellipse(Train1CenterX-157,216,20,20);
ellipse(Train1CenterX-191,216,20,20);
//wheels conector
fill(15, 1, 1);
rect(Train1CenterX-61,213,49,5);
rect(Train1CenterX-134,213,49,5);
rect(Train1CenterX-198,213,49,5);
//*****************
//Set of Wheels 3
//fill(138, 101, 101);
//ellipse(44,216,30,30);
//ellipse(87,216,30,30);
//inside
//fill(232, 207, 136);
//ellipse(88,216,15,15);
//ellipse(44,216,15,15);
//wheels conector
//rect(41,213,49,5);

//Steam
 noStroke();
 fill(255, 255, 255,80);
 ellipse(Train1CenterX+50,144,63,31);
 ellipse(Train1CenterX+20,133,73,33);
 ellipse(Train1CenterX+-16,129,58,34);
};
var trainEngine2=function() {

//Main Engine    
fill(140, 129, 129);
rect(Train2CenterX,184,100,33,30);
image(getImage("cute/Key"), Train2CenterX+1,146,75,48);


//Motion
Train2CenterX=Train2CenterX-Train2Speed;
if (Train2CenterX<-1800) {Train2CenterX=600;}

//wheels front
fill(92, 68, 68);
ellipse(Train2CenterX+30,216,30,30); 
ellipse(Train2CenterX+70,216,30,30);
fill(33, 4, 4);
ellipse(Train2CenterX+30,216,20,20); 
ellipse(Train2CenterX+70,216,20,20);
fill(130, 130, 130);
rect(Train2CenterX+25,213,50,8);

// Red cabin
fill(247, 42, 19);
rect(Train2CenterX+92,155,58,63);
fill(110, 97, 97);
ellipse(Train2CenterX+120,212,40,40); //wheel
fill(13, 1, 1);
ellipse(Train2CenterX+120,212,30,30); //wheel
rect(Train2CenterX+78,144,83,11);
//Window
fill(47, 176, 250);
rect(Train2CenterX+100,159,40,26);

//Wagons
//W1
fill(28, 116, 156);
rect(Train2CenterX+151,174,90,41,63);
//W2
fill(145, 90, 13);
image(getImage("avatars/starky-tree"), Train2CenterX+284,146,75,48);
rect(Train2CenterX+242,178,87,35);
image(getImage("cute/WindowTall"), Train2CenterX+242,138,56,50);

//W3
fill(158, 126, 126);
image(getImage("cute/Rock"), Train2CenterX+347,141,75,48);
rect(Train2CenterX+335,180,90,36);

//Wheels
fill(176, 173, 173);
ellipse(Train2CenterX+174,216,30,30);
ellipse(Train2CenterX+217,216,30,30); 
ellipse(Train2CenterX+263,216,30,30); 
ellipse(Train2CenterX+309,216,30,30);
ellipse(Train2CenterX+358,216,30,30);
ellipse(Train2CenterX+401,216,30,30);

//Wagons-wheels-inside
fill(230, 97, 97);
ellipse(Train2CenterX+174,216,20,20); 
ellipse(Train2CenterX+217,216,20,20); 
ellipse(Train2CenterX+263,216,20,20);
ellipse(Train2CenterX+309,216,20,20); 
ellipse(Train2CenterX+358,216,20,20); 
ellipse(Train2CenterX+401,216,20,20);

//image(getImage("avatars/orange-juice-squid"), Train2CenterX+158,142,67,44);
//Light
fill(255, 247, 0);
ellipse(Train2CenterX+6,200,11,27);
fill(255, 242, 0,50);
//triangle(308, 191, 86, 232, 82, 119); 

var f = createFont("wide latin");
var f2 = createFont("bauhaus 93");
textFont(f);
fill(255, 0, 0);

fill(199, 191, 191);
textSize(12);
text("2300",Train2CenterX+24,197);

//textFont(f2,24);
//text("Union",Train2CenterX+164,195);
//text("Pacific",Train2CenterX+247,189);

};
var Sun=function() {
//sun
fill(255, 225, 0);
ellipse(57,44,60,60);
};
var clouds=function() {
//Cloud    
noStroke();
fill(255, 255, 255);
ellipse(cxPos,50,99,50);
ellipse(cxPos+cloud2,50,80,39);
ellipse(cxPos-cloud3,32,80,39);
//Cloud Motion
cxPos=cxPos+cloudSpeed;
//New Cloud
if (cxPos>650) {cxPos=0; cloud2=random(30,50);cloud3=random(-30,-50); }
};
var lightHouse=function() {
noStroke();    
fill(250, 250, 250);
quad(536, 293, 520, 153, 499, 153, 482, 292); 
fill(255, 208, 0);
rect(497,115,25,25);

//top
fill(0, 111, 255);
rect(492,141,36,11);
rect(492,111,36,11);
//Strips
fill(255, 0, 0);
rect(493,181,31,11);
rect(491,210,37,11);
rect(488,240,42,11);
fill(242, 192, 83,100);
image(getImage("cute/TreeUgly"), 477,231,50,46);
//triangle(514, 131, 323, 216, 307, 121); 
//triangle(494, 128, 708, 223, 631, 118); 
};
var mybackground=function() {

//Mountains
fill(16, 128, 13);
bezier(277,310,94,91,107,276,-14,315);
bezier(812,302,677,180,478,260,421,312);

//lake
noStroke();
fill(0, 89, 255);
rect(0,307,600,494);
//Ends Background
}; 
var bridge=function() {
//Bridge
//************************
    //Rail
    fill(87, 11, 11);
    rect(0,231,600,10);
    //Arc
    noFill();
    strokeWeight(11);
    stroke(87, 11, 11);
    ellipse(354,322,363,170);
    line(172,313,172,244);
    line(538,316,536,244);
    
//************************    
//lake
noStroke();
fill(0, 89, 255);
rect(0,307,600,494);
};
var StoneBridge=function() {
image(getImage("cute/StoneBlockTall"),166,233,25,76);
image(getImage("cute/StoneBlockTall"),520,234,25,76);


};

var draw= function() {
    background(96, 205, 219);
    lightHouse();
    mybackground();
    bridge();
    StoneBridge();
    Boat();
    Sun();
    clouds();
    trainEngine();
    trainEngine2();
   
    
};

