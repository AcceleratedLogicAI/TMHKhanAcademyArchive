var playerName="Jeff";
/*
Sub here
https://www.khanacademy.org/computer-programming/jeffian-studios-subpage/5166357777170432

if it crashes then restart or add a letter to the code to make o noes pop up and then delete the letter
use T to access troop commands
use the number keys to issue orders
use F to recruit infantry
use G to recruit guards
Need upgrades to recruit
use C to recruit grenadiers
use V to recruit jaegers
use left shift to open stats
M for map
B for shop
Don't have other tabs open if it is laggy
*/
{
var decat=false;
{
{
//custom
var tx=0;
var ty=0;
var railShoot=true;
var prx=0;
var pry=0;
var autoLoad=0;
var eranr=true;
var playerWeapon=1;
var playerGold=10000;
var enemyGold=10000;
//main
var expert=1;
var pd=100;
var pmhp=200;
var php=200;
var tutorial=0;
var killUi=1;
var artyUi=1;
var troopsUi=1;
var eerecruit=0;
var frameLoad=3;
var alertBase=0;
var db=0;
var flagg=0;
var distbase=0;
var edistbase=0;
var bases=[
    0,//0
    0,//1 base dist
    1,//2 base number
    0,//3
    2,//4
    0,//5
    3,//6
    0,//7
    4,//8
    ];
var sscore=0;
var score=0;
var escore=0;
var killFlow=false;
var shop=[
    0,//bought 1 0
    2000,//price 1
    0,//bought 2 2
    1500,//price 3
    0,//bought 3 4
    1000,//price 5
    0,//bought 4 6
    1000,//price 7
    0,//bought 5 8
    1000,//price 9
    0,//bought 6 10
    2000,//price 11
    0,//bought 7 12
    2500,//price 13
    0,//bought 8 14
    5000,//price 15
    0,//bought 9 16
    2000,//price 17
    0,//bought 10 18
    2000,//price 19
    0,//bought 11 20
    2000,//price 21
    0,//bought 12 22
    500,//price 23
    ];
var eshop=[
    0,//bought 1 0
    2000,//price 1
    0,//bought 2 2
    1500,//price 3
    0,//bought 3 4
    1000,//price 5
    0,//bought 4 6
    1000,//price 7
    0,//bought 5 8
    1000,//price 9
    0,//bought 6 10
    2000,//price 11
    0,//bought 7 12
    2500,//price 13
    0,//bought 8 14
    5000,//price 15
    0,//bought 9 16
    2000,//price 17
    0,//bought 10 18
    2000,//price 19
    0,//bought 11 20
    2000,//price 21
    0,//bought 12 22
    500,//price 23
    ];
var killFeedt=0;
var killFeed=[
    0,
    0,//unit names kill 
    0,//unit name killed
    0,//symbol
    0,//is active
    0,//side who killed
    ];
var ran=0;
for(var i=0;i<200;i+=1){
killFeed.push(0,0);}
  for(var i=0;i<50;i+=1){
shop.push(0,0);}
var ftt=0;
var ett=0;
var fded=0;
var eded=0;
var etg=0;
var ftg=0;
var recruitTime=0;
var recruitGuardTime=0;
var recruitGrenTime=0;
var recruitJagTime=0;
var men=100;
var monieT=1.5;
var mt=0;
var ran=0;
//enemy team
var ejagd=0;
var egrend=0;
var einfd=0;
var eguardd=0;
var ejagk=0;
var egrenk=0;
var einfk=0;
var eguardk=0;
var ejagt=0;
var egrent=0;
var einft=0;
var eguardt=0;
var erecruitTimer=0;
var ehowx=-11111;
var ehowy=-11111;
var ehowTime=0;
var eartyx=-11111;
var eartyy=-11111;
var eartyTime=0;
var ebuy=false;
var dectimer=1000;
var ecap=1;
var ft=0;
var fireMode=0;
var erecruit=0;
var efiretime=0;
var efiretime2=0;
var eincc=0;
var flagStay=0;
var flagTime=0;
var eunitPrice=200;
var eincome=1;
var etroops=0;
var emonie=1000;
var ecapSpeed=0.5;
var evolley=0;
var escore=0;
var enemyx=100;
var enemyy=-3400;
var enemydec=0;
var enemysp=0.5;
var eunitPrice=200;
//team
var jagd=0;
var grend=0;
var infd=0;
var guardd=0;
var jagk=0;
var grenk=0;
var infk=0;
var guardk=0;
var jagt=0;
var grent=0;
var inft=0;
var guardt=0;
var artyx=-11111;
var artyy=-11111;
var artyTime=0;
var howx=-11111;
var howy=-11111;
var howTime=0;
var fcap=1;
var unitPrice=200;
var income=1;
var incc=0;
var troops=0;
var monie=1000;
var capSpeed=0.5;
var volley=0;
var fireOrd=false;
var fire=1;
var holdPosT=100;
var direction=false;
var dir=1;
var firstSpawn=2;
var friendsp=1;
var order=1;
var command=true;
var score=0;
var friend=[
    0,//0 is alive
    0,//1 x
    0,//2 y
    0,//3 hp
    0,//4 dmg
    0,//5 reload speed
    1,//6 movement speed
    0,//7 max hp
    0,//8 rotx
    0,//9 roty
    0,//10 loading current
    0,//11 dedx
    0,//12 dedy
    0,//13 rotation
    0,//14 mode 1=follow player 2=make line near player 3= make line in position 
    0,//15 linex
    0,//16 liney
    0,//17 can shoot
    0,//18 aimed
    0,//19 holdposx
    0,//20 holdposy
    0,//21 is close to enemy rot
    0,//22 rotation set
    0,//23 ded rotation
    0,//24 do damage
    0,//25 smoke time
    0,//26 killed by weapon
    0,//27 killed by unit
    0,//28 is in melee
    0,//29 melee dmg
    0,//30 melee reload
    0,//31 melee speed
    0,//32 unit type
    0,//33 flag recruited at
    0,//34 ded type
    0,//35
    0,//36
    0,//37
    0,//38
    
    ];
var enemy=[
    0,//0 is alive
    0,//1 x
    0,//2 y
    0,//3 hp
    0,//4 dmg
    0,//5 reload speed
    1,//6 movement speed
    0,//7 max hp
    0,//8 close rotation x
    0,//9 close rotation y
    0,//10 loading current 
    0,//11 dedx
    0,//12 dedy
    0,//13 rotation
    0,//14 mode 1=follow player 2=make line near player 3= make line in position 
    0,//15 linex
    0,//16 liney
    0,//17 can shoot
    0,//18 aimed
    0,//19 holdposx
    0,//20 holdposy
    0,//21 is close to enemy rot
    0,//22 can move when close to enemy
    0,//23 smoke timer
    0,//24 do damage
    0,//25ded rotation
    0,//26 killed by weapon
    0,//27 killed by unit
    0,//28 is in melee
    0,//29 melee dmg
    0,//30 melee reload
    0,//31 melee speed
    0,//32 unit type
    0,//33 flag recruited at
    0,//34 ded type
    0,//35 stop move
    0,//36
    0,//37
    0,//38
    ];
for(var i=0;i<50*men+1;i+=1){
friend.push(0,0);}
for(var i=0;i<50*men+1;i+=1){
enemy.push(0,0);}
var flag=[
    0,//0who owns 0=no one 1=player 2=enemy
    0,//1cap time -=enemy +=friendly
    0,//2is contested
    0,//3money
    0,//4is capturing
    0,//5guard number
    0,//6enemyGuard number
    0,//7
    0,//8
    0,//9
    0,//10
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    ];
for(var i=0;i<50;i+=1){
flag.push(0);}
//player
var msp=3;
var psp=10;
var px=300;
var py=300;
var loading=0;
//700
var reload=700;
var smoke={
    x:0,
    y:0,
    time:10000
};
//other
var trees =[];
for(var i=0;i<400;i+=1){
trees.push(random(-2000,2000),random(-4000,700));}
var ground =[];
for(var i=0;i<400;i+=1){
ground.push(random(-400,1000),random(-300,900));}
var difficulty=1;
var mode=1;
var groundx=200;
var groundy=0;
var clicked=false;
var keys=[];
var typed=false;
var speed=2;
}
//no touch
{
var djx = 300;
var djy = 1000;

var icolor1=0;
var icolor2=0;
var icolor3=0;

var icolor11=2;
var icolor22=2;
var icolor33=2;

var appear=270;

var texty=400;

var timer=250;

var scene ="intro";

}
{
var setKALoopTimer = function() {this[['KAInfiniteLoopCount']]=-Infinity; this[['KAInfiniteLoopSetTimeout'][0]](Infinity);
};
setKALoopTimer();
}
}
//images
var hatImg;
var hatLoad=function(x,y){
    translate(20,20);
    background(0,0,0,0);
     stroke(51, 51, 51);
    strokeWeight(1);
     fill(94, 94, 94);
ellipse(-3,0,17,20);
ellipse(-3,0,15,18);
ellipse(-3,0,13,15);
ellipse(-3,0,11,12);
ellipse(-3,0,8,8);
ellipse(-3,0,6,6);
ellipse(-3,0,4,4);
ellipse(-3,0,2,2);
    stroke(184, 184, 184);
 fill(214, 214, 214);
ellipse(0,0,8,8);
 fill(224, 224, 224);
ellipse(0,0,6,6);
 fill(227, 227, 227);
ellipse(0,0,4,4);
 fill(237, 237, 237);
ellipse(0,0,2,2);
noStroke();
resetMatrix();
 hatImg = get(0,0,60,60);
};

var fa1Img;
var fa1Load=function(x,y){
    translate(30,30);
    background(0,0,0,0);
     noStroke();
      //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(25,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(15,11,18,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);
   fill(191, 191, 191);
triangle(75-38,5+4,50-38,7+4,55-38,5+4);

rotate(70);
 fill(148, 116, 43);
      rect(-14,-12,8,24,3);
         fill(84, 78, 50);
      rect(-17,-11,6,22,3);
       fill(135, 135, 135);
      ellipse(-12,-11,8,8);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
resetMatrix();
 fa1Img = get(0,0,80,80);
};

var fa2Img;
var fa2Load=function(x,y){
    translate(30,30);
    background(0,0,0,0);
     noStroke();
      //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(17,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(15,11,8,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);
   fill(191, 191, 191);
triangle(75-38,5+4,50-38,7+4,55-38,5+4);

rotate(70);
 fill(148, 116, 43);
      rect(-14,-12,8,24,3);
         fill(84, 78, 50);
      rect(-17,-11,6,22,3);
       fill(135, 135, 135);
      ellipse(-12,-11,8,8);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
resetMatrix();
 fa2Img = get(0,0,80,80);
};

var fa3Img;
var fa3Load=function(x,y){
    translate(120,120);
    background(0,0,0,0);
     noStroke();
       //weapon
     rotate(-50);
     fill(181, 166, 31);
     ellipse(20,10,8,8);
fill(148, 127, 57);
rect(-20,9,60,6,3);
fill(181, 181, 181);
rect(0,10,54,4,3);
fill(181, 166, 31);
ellipse(0,14,8,8);
    fill(191, 191, 191);
triangle(85,5+4,50,7+4,55,5+4);

rotate(50);
 fill(148, 116, 43);
      rect(-14,-12,8,24,3);
         fill(84, 78, 50);
      rect(-17,-11,6,22,3);
       fill(135, 135, 135);
      ellipse(-12,-11,8,8);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
resetMatrix();
 fa3Img = get(0,0,200,200);
};

var headImg;
var headLoad=function(x,y){
    translate(20,20);
    background(0,0,0,0);
    noStroke();
   fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
resetMatrix();
 headImg = get(0,0,60,60);
};

var ea1Img;
var ea1Load=function(x,y){
    translate(30,30);
    background(0,0,0,0);
     noStroke();
      //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(25,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(15,11,18,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);
   fill(191, 191, 191);
triangle(75-38,5+4,50-38,7+4,55-38,5+4);

rotate(70);
 fill(148, 116, 43);
      rect(-14,-12,8,24,3);
         fill(84, 78, 50);
      rect(-17,-11,6,22,3);
       fill(135, 135, 135);
      ellipse(-12,-11,8,8);
fill(179, 66, 66);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(112, 18, 18);
point(6,3);
point(6,-3);
noStroke();

fill(212, 63, 63);
ellipse(-3,0,17,20);
fill(212, 17, 17);
ellipse(-3,0,16,16);
resetMatrix();
 ea1Img = get(0,0,80,80);
};

var ea2Img;
var ea2Load=function(x,y){
    translate(30,30);
    background(0,0,0,0);
     noStroke();
      //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(17,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(15,11,8,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);
   fill(191, 191, 191);
triangle(75-38,5+4,50-38,7+4,55-38,5+4);

rotate(70);
 fill(148, 116, 43);
      rect(-14,-12,8,24,3);
         fill(84, 78, 50);
      rect(-17,-11,6,22,3);
       fill(135, 135, 135);
      ellipse(-12,-11,8,8);
fill(179, 66, 66);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(112, 18, 18);
point(6,3);
point(6,-3);
noStroke();

fill(212, 63, 63);
ellipse(-3,0,17,20);
fill(212, 17, 17);
ellipse(-3,0,16,16);
resetMatrix();
 ea2Img = get(0,0,80,80);
};

var ea3Img;
var ea3Load=function(x,y){
    translate(120,120);
    background(0,0,0,0);
     noStroke();
       //weapon
     rotate(-50);
     fill(181, 166, 31);
     ellipse(20,10,8,8);
fill(148, 127, 57);
rect(-20,9,60,6,3);
fill(181, 181, 181);
rect(0,10,54,4,3);
fill(181, 166, 31);
ellipse(0,14,8,8);
    fill(191, 191, 191);
triangle(85,5+4,50,7+4,55,5+4);

rotate(50);
 fill(148, 116, 43);
      rect(-14,-12,8,24,3);
         fill(84, 78, 50);
      rect(-17,-11,6,22,3);
       fill(135, 135, 135);
      ellipse(-12,-11,8,8);
fill(179, 66, 66);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(112, 18, 18);
point(6,3);
point(6,-3);
noStroke();

fill(212, 63, 63);
ellipse(-3,0,17,20);
fill(212, 17, 17);
ellipse(-3,0,16,16);
resetMatrix();
 ea3Img = get(0,0,200,200);
};

var eHeadImg;
var eHeadLoad=function(x,y){
    translate(20,20);
    background(0,0,0,0);
    noStroke();
   fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(112, 18, 18);
point(6,3);
point(6,-3);
noStroke();

fill(212, 63, 63);
ellipse(-3,0,17,20);
fill(212, 17, 17);
ellipse(-3,0,16,16);
resetMatrix();
 eHeadImg = get(0,0,60,60);
};

var weaponImg;
var weaponLoad=function(x,y){
    translate(150,150);
    background(0,0,0,0);
     noStroke();
//weapon
        fill(181, 166, 31);
     ellipse(10,9,9,9);
      ellipse(24,6,9,9);
fill(148, 127, 57);
rect(-6,6,60,6,3);
fill(181, 181, 181);
rect(14,7,54,4,3);
   fill(191, 191, 191);
triangle(85+10,6+0,50+10,7+0,55+10,4+0);
resetMatrix();
 weaponImg = get(0,0,250,250);
};

var packImg;
var packLoad=function(x,y){
    translate(20,20);
    background(0,0,0,0);
    noStroke();
    fill(148, 116, 43);
      rect(-14,-12,8,24,3);
         fill(84, 78, 50);
      rect(-17,-11,6,22,3);
       fill(135, 135, 135);
      ellipse(-12,-11,8,8);
resetMatrix();
 packImg = get(0,0,60,60);
};

var dedHatImg;
var dedHatLoad=function(x,y){
    translate(20,20);
    noStroke();
      background(0,0,0,0);
          fill(94, 94, 94,100);
ellipse(-3,0,17,20);
 fill(214, 214, 214,100);
ellipse(0,0,8,8);
resetMatrix();
 dedHatImg = get(0,0,60,60);
};

var grenHatImg;
var grenHatLoad=function(x,y){
    translate(20,20);
    background(0,0,0,0);
    noStroke();
   fill(183, 6, 199);
ellipse(-1,0,15,20);
 fill(77, 77, 77);
ellipse(-3,0,15,19);
ellipse(-4,0,16,20);
 fill(61, 61, 61);
ellipse(-3,0,15,19);
 fill(51, 51, 51);
ellipse(-2,0,13,17);
 fill(46, 46, 46);
ellipse(-1,0,11,16);
 fill(38, 38, 38);
ellipse(0,0,9,14);
 fill(36, 36, 36);
ellipse(1,0,7,12);
 fill(28, 28, 28);
ellipse(2,0,5,10);

strokeWeight(1);
stroke(196, 43, 196);
line(5,0,-6,9);
line(5,0,-6,-9);
line(5,0,-11,0);

noStroke();

 fill(204, 204, 204);
ellipse(4,0,8,5);
 fill(214, 214, 214);
ellipse(4,0,7,5);
 fill(230, 230, 230);
ellipse(4,0,6,4);
 fill(240, 240, 240);
ellipse(4,0,4,3);
 fill(255, 255, 0);
ellipse(4,0,2,2);
 fill(255, 191, 0);
ellipse(4,0,2,1);


noStroke();
resetMatrix();
 grenHatImg = get(0,0,60,60);
};

var jagHatImg;
var jagHatLoad=function(x,y){
    translate(20,20);
    background(0,0,0,0);
    noStroke();
   
   fill(59, 59, 59);
ellipse(-1,0,17,20);

   fill(15, 117, 34);
ellipse(-3,0,16,19);
   fill(14, 92, 28);
ellipse(-3,0,14,16);

  fill(163, 163, 163);
ellipse(3,0,6,3);

noStroke();
resetMatrix();
 jagHatImg = get(0,0,60,60);
};

var dedJagHatImg;
var dedJagHatLoad=function(x,y){
   translate(20,20);
    background(0,0,0,0);
    noStroke();
   
   fill(59, 59, 59,30);
ellipse(-1,0,17,20);

   fill(15, 117, 34,30);
ellipse(-3,0,16,19);
   fill(14, 92, 28,30);
ellipse(-3,0,14,16);

  fill(163, 163, 163,30);
ellipse(3,0,6,3);
noStroke();
resetMatrix();
 dedJagHatImg = get(0,0,60,60);
};

var dedGrenHatImg;
var dedGrenHatLoad=function(x,y){
    translate(20,20);
    background(0,0,0,0);
    noStroke();
    fill(59, 55, 46,40);
      rect(-14,-12,8,24,3);
         fill(110, 99, 53,40);
      rect(-17,-11,6,22,3);
       fill(191, 191, 191,40);
      ellipse(-12,-11,8,8);
   fill(183, 6, 199,40);
ellipse(-1,0,15,20);
 fill(77, 77, 77,30);
ellipse(-3,0,15,19);
ellipse(-4,0,16,20);

strokeWeight(1);
stroke(196, 43, 196,40);
line(5,0,-6,9);
line(5,0,-6,-9);
line(5,0,-11,0);

noStroke();

 fill(204, 204, 204,40);
ellipse(4,0,8,5);

noStroke();
resetMatrix();
 dedGrenHatImg = get(0,0,60,60);
};

var fdedImg;
var fdedLoad=function(x,y){
    translate(20,20);
    noStroke();
    background(0,0,0,0);
    noStroke(); 
       fill(148, 116, 43,40);
      rect(-14,-12,8,24,3);
         fill(84, 78, 50,40);
      rect(-17,-11,6,22,3);
       fill(135, 135, 135,40);
      ellipse(-12,-11,8,8);
      
fill(62, 80, 199,40);
ellipse(0,0,20,30);
fill(181, 166, 31,40);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255,40);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227,40);
ellipse(-3,0,17,20);
fill(74, 92, 191,40);
ellipse(-3,0,16,16);
resetMatrix();
 fdedImg = get(0,0,60,60);
};

var ededImg;
var ededLoad=function(x,y){
    translate(20,20);
    background(0,0,0,0);
    noStroke();
fill(148, 116, 43,40);
      rect(-14,-12,8,24,3);
         fill(84, 78, 50,40);
      rect(-17,-11,6,22,3);
       fill(135, 135, 135,40);
      ellipse(-12,-11,8,8);
                      
fill(179, 66, 66,40);
ellipse(0,0,20,30);
fill(181, 166, 31,40);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(112, 18, 18,40);
point(6,3);
point(6,-3);
noStroke();

fill(212, 63, 63,40);
ellipse(-3,0,17,20);
fill(212, 17, 17,40);
ellipse(-3,0,16,16);
resetMatrix();
 ededImg = get(0,0,60,60);
};

var friendly=function(x,y,reload,loading,aimed,rot,roty,fluid,localrot,stab,type){
     //if close to enemy
     
         if(aimed!==true&&stab>50||loading<reload&&stab>50){
        translate(x,y);
    if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a);}
   else{  rotate(localrot);}
image(packImg,-20,-20);
      
fill(62, 80, 199);
ellipse(0,0,20,30);
image(headImg,-20,-20);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}


//muzzelflash
if(loading<reload*0.01-37){
    for(var i =0;i<10;i++){
          fill(107, 107, 107,30);
    ellipse(random(0,80)+70,random(10,15),10,10);
      fill(224, 224, 224,40);
         ellipse(random(0,80)+70,random(10,15),30,10);
         fill(219, 166, 33,40);
         ellipse(random(0,30)+70,random(10,15),30,10);
         
          fill(224, 224, 224,20);
    ellipse(random(0,80)+80,random(10,15),30,30);
    fill(191, 191, 191);
triangle(85+3,5+4,50+3,7+4,55+3,5+4);
    }
    
     //weapon
      fill(181, 166, 31);
     ellipse(10,9,9,9);
      ellipse(24,6,9,9);
fill(148, 127, 57);
rect(-16,9,60,6,3);
fill(181, 181, 181);
rect(4,10,54,4,3);

rotate(50);
image(packImg,-20,-20);

fill(62, 80, 199);
ellipse(0,0,20,30);
image(headImg,-20,-20);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
}

//animation 1
if(loading>reload*0.01-37&&loading<reload*0.18){
   image(fa3Img,-120,-120);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 2
if(loading>reload*0.179&&loading<reload*0.21){
    
     //weapon
     rotate(-70);
     fill(181, 166, 31);
ellipse(16,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(181, 166, 31);
ellipse(0,14,5,5);
   fill(191, 191, 191);
triangle(75-38,5+4,50-38,7+4,55-38,5+4);

rotate(70);
 fill(148, 116, 43);
      rect(-14,-12,8,24,3);
         fill(84, 78, 50);
      rect(-17,-11,6,22,3);
       fill(135, 135, 135);
      ellipse(-12,-11,8,8);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 
//cleaning

//animation 11
if(loading>reload*0.209&&loading<reload*0.24){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(41,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(22,11,45,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);
   fill(191, 191, 191);
triangle(75-38,5+4,50-38,7+4,55-38,5+4);

rotate(70);
 fill(148, 116, 43);
      rect(-14,-12,8,24,3);
         fill(84, 78, 50);
      rect(-17,-11,6,22,3);
       fill(135, 135, 135);
      ellipse(-12,-11,8,8);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 3 fa1
if(loading>reload*0.239&&loading<reload*0.3){
    
    image(fa1Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 4
if(loading>reload*0.299&&loading<reload*0.34){
    
     image(fa2Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 5
if(loading>reload*0.34&&loading<reload*0.4){
    
     image(fa1Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 6
if(loading>reload*0.399&&loading<reload*0.44){
    
     image(fa2Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 7
if(loading>reload*0.439&&loading<reload*0.5){
    image(fa1Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 8
if(loading>reload*0.499&&loading<reload*0.54){
    
image(fa2Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 9
if(loading>reload*0.539&&loading<reload*0.56){
    
   image(fa1Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 10
if(loading>reload*0.56&&loading<reload*0.6){
    
     image(fa2Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 9
if(loading>reload*0.599&&loading<reload*0.64){
   image(fa1Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 11
if(loading>reload*0.64&&loading<reload*0.7){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(41,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(22,11,45,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);
   fill(191, 191, 191);
triangle(75-38,5+4,50-38,7+4,55-38,5+4);

rotate(70);
image(packImg,-20,-20);
fill(62, 80, 199);
ellipse(0,0,20,30);
image(headImg,-20,-20);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 12
if(loading>reload*0.699&&loading<reload*0.8){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(18,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(181, 166, 31);
ellipse(0,14,5,5);
   fill(191, 191, 191);
triangle(75-38,5+4,50-38,7+4,55-38,5+4);

rotate(70);
 image(packImg,-20,-20);
fill(62, 80, 199);
ellipse(0,0,20,30);
image(headImg,-20,-20);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 13
if(loading>reload*0.799&&loading<reload*1){
   image(fa3Img,-120,-120);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
}  



resetMatrix();
}
//weapon
if(loading>reload&&stab>50){
    if(aimed===true){
        translate(x, y);
 if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a);}
      else{  rotate(localrot);}
      
  image(weaponImg,-150,-150);

resetMatrix();
  translate(x, y);
   if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a+50);}
      else{  rotate(localrot+50);}
           image(packImg,-20,-20);
      noStroke(); 
    fill(62, 80, 199);
ellipse(0,0,20,30);
resetMatrix();
  translate(x, y);
   if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a+22);}
      else{  rotate(localrot+22);}
      
      noStroke(); 
image(headImg,-20,-20);

if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    }
    if(aimed!==true){
        translate(x, y);
  if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a);}
      else{  rotate(localrot);}
            noStroke(); 
            image(packImg,-20,-20);
      
       fill(62, 80, 199);
ellipse(0,0,20,30);
image(headImg,-20,-20);
            
fill(181, 166, 31);
ellipse(12,12,8,8);    
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-12,10,24,3,1);
        fill(191, 191, 191);
triangle(-12-12,9,0-12,7,5-12,9);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}

    }
}
if(stab<=0){
        translate(x, y);
 if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a);}
      else{  rotate(localrot);}
      //weapon
        fill(181, 166, 31);
     ellipse(10-stab/1.5-25,9+stab/4,9,9);
      ellipse(34-stab/1.5-25,7+stab/4,9,9);
fill(148, 127, 57);
rect(0-stab/1.5-25,6+stab/4,70,6,3);
fill(181, 181, 181);
rect(18-stab/1.5-25,7+stab/4,54,4,3);
fill(191, 191, 191);
triangle(85-stab/1.5-7,5+stab/4+2,50-stab/1.5-7,7+stab/4+2,55-stab/1.5-7,4+stab/4+2);

resetMatrix();
  translate(x, y);
   if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a+50);}
      else{  rotate(localrot+30);}
      noStroke(); 
        image(packImg,-20,-20);
      
       fill(62, 80, 199);
ellipse(0,0,20,30);
image(headImg,-20,-20);

if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
resetMatrix();
  translate(x, y);
   if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a+22);}
      else{  rotate(localrot+22);}
      noStroke(); 
image(headImg,-20,-20);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    }
    if(stab<=50&&stab>0){
        translate(x, y);
 if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a);}
      else{  rotate(localrot);}
      //weapon
        fill(181, 166, 31);
     ellipse(10-30,9,9,9);
      ellipse(34-30,7,9,9);
fill(148, 127, 57);
rect(0-30,6,70,6,3);
fill(181, 181, 181);
rect(18-30,7,54,4,3);
fill(191, 191, 191);
triangle(85-12,5+1,50-12,7+1,55-12,4+1);

resetMatrix();
  translate(x, y);
   if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a+50);}
      else{  rotate(localrot+30);}
      noStroke(); 
        

    fill(62, 80, 199);
ellipse(0,0,20,30);
resetMatrix();
  translate(x, y);
   if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a+22);}
      else{  rotate(localrot+22);}
      noStroke(); 
 image(packImg,-20,-20);
      
       fill(62, 80, 199);
ellipse(0,0,20,30);
image(headImg,-20,-20);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}


    }
resetMatrix();
};
var enemies=function(x,y,reload,loading,aimed,rot,roty,fluid,stab,type){
     //if close to enemy
     
         if(aimed!==true&&stab>50||loading<reload&&stab>50){
        translate(x,y);
    if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a);}
   
image(packImg,-20,-20);
      
fill(179, 66, 66);
ellipse(0,0,20,30);
image(eHeadImg,-20,-20);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}


//muzzelflash
if(loading<reload*0.01-37){
    for(var i =0;i<10;i++){
          fill(107, 107, 107,30);
    ellipse(random(0,80)+70,random(10,15),10,10);
      fill(224, 224, 224,40);
         ellipse(random(0,80)+70,random(10,15),30,10);
         fill(219, 166, 33,40);
         ellipse(random(0,30)+70,random(10,15),30,10);
         
          fill(224, 224, 224,20);
    ellipse(random(0,80)+80,random(10,15),30,30);
    fill(191, 191, 191);
triangle(85+3,5+4,50+3,7+4,55+3,5+4);
    }
    
     //weapon
      fill(181, 166, 31);
     ellipse(10,9,9,9);
      ellipse(24,6,9,9);
fill(148, 127, 57);
rect(-16,9,60,6,3);
fill(181, 181, 181);
rect(4,10,54,4,3);

rotate(50);
image(packImg,-20,-20);

fill(179, 66, 66);
ellipse(0,0,20,30);
image(eHeadImg,-20,-20);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
}

//animation 1
if(loading>reload*0.01-37&&loading<reload*0.18){
   image(ea3Img,-120,-120);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 2
if(loading>reload*0.179&&loading<reload*0.21){
    
     //weapon
     rotate(-70);
     fill(181, 166, 31);
ellipse(16,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(181, 166, 31);
ellipse(0,14,5,5);
   fill(191, 191, 191);
triangle(75-38,5+4,50-38,7+4,55-38,5+4);

rotate(70);
 fill(148, 116, 43);
      rect(-14,-12,8,24,3);
         fill(84, 78, 50);
      rect(-17,-11,6,22,3);
       fill(135, 135, 135);
      ellipse(-12,-11,8,8);
fill(179, 66, 66);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(112, 18, 18);
point(6,3);
point(6,-3);
noStroke();

fill(212, 63, 63);
ellipse(-3,0,17,20);
fill(212, 17, 17);
ellipse(-3,0,16,16);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 
//cleaning

//animation 11
if(loading>reload*0.209&&loading<reload*0.24){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(41,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(22,11,45,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);
   fill(191, 191, 191);
triangle(75-38,5+4,50-38,7+4,55-38,5+4);

rotate(70);
 fill(148, 116, 43);
      rect(-14,-12,8,24,3);
         fill(84, 78, 50);
      rect(-17,-11,6,22,3);
       fill(135, 135, 135);
      ellipse(-12,-11,8,8);
fill(179, 66, 66);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(112, 18, 18);
point(6,3);
point(6,-3);
noStroke();

fill(212, 63, 63);
ellipse(-3,0,17,20);
fill(212, 17, 17);
ellipse(-3,0,16,16);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 3 fa1
if(loading>reload*0.239&&loading<reload*0.3){
    
    image(ea1Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 4
if(loading>reload*0.299&&loading<reload*0.34){
    
     image(ea2Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 5
if(loading>reload*0.34&&loading<reload*0.4){
    
     image(ea1Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 6
if(loading>reload*0.399&&loading<reload*0.44){
    
     image(ea2Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 7
if(loading>reload*0.439&&loading<reload*0.5){
    image(ea1Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 8
if(loading>reload*0.499&&loading<reload*0.54){
    
image(ea2Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 9
if(loading>reload*0.539&&loading<reload*0.56){
    
   image(ea1Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 10
if(loading>reload*0.56&&loading<reload*0.6){
    
     image(ea2Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 9
if(loading>reload*0.599&&loading<reload*0.64){
   image(ea1Img,-30,-30);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 11
if(loading>reload*0.64&&loading<reload*0.7){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(41,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(22,11,45,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);
   fill(191, 191, 191);
triangle(75-38,5+4,50-38,7+4,55-38,5+4);

rotate(70);
image(packImg,-20,-20);
fill(179, 66, 66);
ellipse(0,0,20,30);
image(eHeadImg,-20,-20);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 12
if(loading>reload*0.699&&loading<reload*0.8){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(18,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(181, 166, 31);
ellipse(0,14,5,5);
   fill(191, 191, 191);
triangle(75-38,5+4,50-38,7+4,55-38,5+4);

rotate(70);
 image(packImg,-20,-20);
fill(179, 66, 66);
ellipse(0,0,20,30);
image(eHeadImg,-20,-20);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
} 

//animation 13
if(loading>reload*0.799&&loading<reload*1){
   image(ea3Img,-120,-120);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    resetMatrix();
}  



resetMatrix();
}
//weapon
if(loading>reload&&stab>50){
    if(aimed===true){
        translate(x, y);
 if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a);}
      
      
  image(weaponImg,-150,-150);

resetMatrix();
  translate(x, y);
   if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a+50);}
           image(packImg,-20,-20);
      noStroke(); 
    fill(179, 66, 66);
ellipse(0,0,20,30);
resetMatrix();
  translate(x, y);
   if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a+22);}
      
      noStroke(); 
image(eHeadImg,-20,-20);

if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    }
    if(aimed!==true){
        translate(x, y);
  if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a);}
      
            noStroke(); 
            image(packImg,-20,-20);
      
       fill(179, 66, 66);
ellipse(0,0,20,30);
image(eHeadImg,-20,-20);
            
fill(181, 166, 31);
ellipse(12,12,8,8);    
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-12,10,24,3,1);
        fill(191, 191, 191);
triangle(-12-12,9,0-12,7,5-12,9);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}

    }
}
if(stab<=0){
        translate(x, y);
 if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a);}
      
      //weapon
        fill(181, 166, 31);
     ellipse(10-stab/1.5-25,9+stab/4,9,9);
      ellipse(34-stab/1.5-25,7+stab/4,9,9);
fill(148, 127, 57);
rect(0-stab/1.5-25,6+stab/4,70,6,3);
fill(181, 181, 181);
rect(18-stab/1.5-25,7+stab/4,54,4,3);
fill(191, 191, 191);
triangle(85-stab/1.5-7,5+stab/4+2,50-stab/1.5-7,7+stab/4+2,55-stab/1.5-7,4+stab/4+2);

resetMatrix();
  translate(x, y);
   if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a+50);}
      noStroke(); 
        image(packImg,-20,-20);
      
       fill(179, 66, 66);
ellipse(0,0,20,30);
image(eHeadImg,-20,-20);

if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
resetMatrix();
  translate(x, y);
   if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a+22);}
      noStroke(); 
image(eHeadImg,-20,-20);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}
    }
    if(stab<=50&&stab>0){
        translate(x, y);
 if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a);}
      
      //weapon
        fill(181, 166, 31);
     ellipse(10-30,9,9,9);
      ellipse(34-30,7,9,9);
fill(148, 127, 57);
rect(0-30,6,70,6,3);
fill(181, 181, 181);
rect(18-30,7,54,4,3);
fill(191, 191, 191);
triangle(85-12,5+1,50-12,7+1,55-12,4+1);

resetMatrix();
  translate(x, y);
   if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a+50);}
      noStroke(); 
        

    fill(179, 66, 66);
ellipse(0,0,20,30);
resetMatrix();
  translate(x, y);
   if(fluid===true){
   var a = atan2(roty-y+groundy, rot-x+groundx);    rotate(a+22);}
      noStroke(); 
 image(packImg,-20,-20);
      
       fill(179, 66, 66);
ellipse(0,0,20,30);
image(eHeadImg,-20,-20);
if(type===3){ image(grenHatImg,-20,-20);}                                                            if(type===4){ image(jagHatImg,-20,-20);}                                                                if(type===2){
   image(hatImg,-20,-20);
}


    }
resetMatrix();
};
var musketSound=function(){
    playSound(getSound("rpg/metal-clink"));
      playSound(getSound("retro/hit1"));
     playSound(getSound("rpg/step-heavy"));
      playSound(getSound("retro/hit2"));
       playSound(getSound("rpg/battle-swing"));
          playSound(getSound("retro/boom2"));

};
var autoSound=function(){
    playSound(getSound("rpg/metal-clink"));
      playSound(getSound("retro/hit2"));
};
var railSound=function(){
    playSound(getSound("rpg/metal-clink"));
      playSound(getSound("retro/hit2"));
       playSound(getSound("rpg/battle-swing"));
        playSound(getSound("retro/laser2"));
         playSound(getSound("retro/laser1"));
           playSound(getSound("retro/laser3"));
               playSound(getSound("retro/thruster-short"));
               playSound(getSound("retro/boom1"));
                 playSound(getSound("retro/boom2"));
};
var cutSound=function(){
    playSound(getSound("rpg/metal-clink"));
       playSound(getSound("rpg/battle-swing"));

};
var grenSound=function(){
      playSound(getSound("rpg/hit-thud"));
       playSound(getSound("retro/hit2"));
         playSound(getSound("retro/hit1"));

};
var buySound=function(){
    playSound(getSound("rpg/metal-chime"));
    playSound(getSound("rpg/coin-jingle"));
      playSound(getSound("rpg/metal-clink"));
};
var recruitSound=function(){
    playSound(getSound("rpg/metal-clink"));
        playSound(getSound("rpg/metal-chime"));
        
};
var volleySound=function(){
        playSound(getSound("rpg/metal-clink"));
      playSound(getSound("retro/hit1"));
     playSound(getSound("rpg/step-heavy"));
      playSound(getSound("retro/hit2"));
                playSound(getSound("retro/boom2"));
};
var artySound=function(){
    playSound(getSound("rpg/metal-clink"));
          playSound(getSound("retro/rumble"));
              playSound(getSound("retro/hit2"));
                playSound(getSound("retro/boom2"));
                  playSound(getSound("retro/boom1"));
                    playSound(getSound("rpg/step-heavy"));
                      playSound(getSound("rpg/battle-swing"));
};
var artyHitSound=function(){
    playSound(getSound("rpg/metal-clink"));
              playSound(getSound("retro/hit2"));
                playSound(getSound("retro/boom2"));
                  playSound(getSound("retro/boom1"));
                    playSound(getSound("rpg/step-heavy"));
                      playSound(getSound("rpg/battle-swing"));
                          playSound(getSound("rpg/hit-thud"));
                            playSound(getSound("retro/laser1"));
};
var tent=function(x,y,type){
    translate(x,y);
    if(type==="y"){
    for(var i=0;i<18;i++){
    fill(179+i*3, 181+i*3, 138+i*3);
    rect(0+i*3,0,100-i*6,150);}
    fill(102, 86, 40);
    ellipse(0,0,6,6);
     ellipse(100,0,6,6);
      ellipse(100,150,6,6);
       ellipse(0,150,6,6);
    stroke(0);
    strokeWeight(2);
    line(50,0,50,150);
    resetMatrix();
         //hitbox
        //left
if(px>x-10&&py>y&&px<x+50&&py<y+150){
groundx=groundx+psp;}
//right
if(px>x+50&&py>y&&px<x+110&&py<y+150){
groundx=groundx-psp;}
//top
if(px>x&&py>y-10&&px<x+100&&py<y+50){
groundy=groundy+psp;}
//bottom
if(px>x&&py>y+50&&px<x+100&&py<y+160){
groundy=groundy-psp;}
        
    }
    
    if(type==="x"){
    for(var i=0;i<18;i++){
    fill(179+i*3, 181+i*3, 138+i*3);
    rect(0,0+i*3,150,100-i*6);}
    fill(102, 86, 40);
    ellipse(0,0,6,6);
     ellipse(0,100,6,6);
      ellipse(150,100,6,6);
       ellipse(150,0,6,6);
    stroke(0);
    strokeWeight(2);
    line(0,50,150,50);
    resetMatrix();
        
        //hitbox
        //left
if(px>x-10&&py>y&&px<x+50&&py<y+100){
groundx=groundx+psp;}
//right
if(px>x+50&&py>y&&px<x+160&&py<y+100){
groundx=groundx-psp;}
//top
if(px>x&&py>y-10&&px<x+150&&py<y+50){
groundy=groundy+psp;}
//bottom
if(px>x&&py>y+50&&px<x+150&&py<y+110){
groundy=groundy-psp;}
    }
    noStroke();
};
var capPoint=function(x,y,name,ad,ad2,color){
    
    if(color===1){fill(66, 117, 237);}
     if(color===2){fill(237, 38, 38);}
      if(color===3){fill(227, 227, 227);}
    ellipse(x,y,50,50);
    fill(255, 255, 255);
    if(color===3){fill(0, 0, 0);}
    textSize(40);
    text(name,x+ad-10,y+ad2+10);
};
draw=function(){
    if(scene==="intro"){
        //loading
         if(frameLoad === 3){
        hatLoad(0,0);
        frameLoad+=3;
    }else if(frameLoad === 6){
         dedHatLoad(0,0);
        frameLoad+=3;
    }else if(frameLoad === 9){
         fdedLoad(0,0);
        frameLoad+=3;
    }else if(frameLoad === 12){
         ededLoad(0,0);
        frameLoad+=3;
    }else if(frameLoad === 15){
         grenHatLoad(0,0);
        frameLoad+=3;
    }else if(frameLoad === 18){
         dedGrenHatLoad(0,0);
        frameLoad+=3;
    }else if(frameLoad === 21){
         dedJagHatLoad(0,0);
        frameLoad+=3;
    }else if(frameLoad === 24){
         jagHatLoad(0,0);
        frameLoad+=3;
    }else if(frameLoad === 27){
         packLoad(0,0);
        frameLoad+=3;
    }else if(frameLoad === 30){
         fa1Load(0,0);
        frameLoad+=3;
    }else if(frameLoad === 33){
         fa2Load(0,0);
        frameLoad+=3;
    }else if(frameLoad === 36){
         fa3Load(0,0);
        frameLoad+=3;
    }else if(frameLoad === 39){
         weaponLoad(0,0);
        frameLoad+=3;
    }else if(frameLoad === 42){
         headLoad(0,0);
        frameLoad+=3;
    }else if(frameLoad === 45){
         ea1Load(0,0);
        frameLoad+=3;
    }else if(frameLoad === 48){
         ea2Load(0,0);
        frameLoad+=3;
    }else if(frameLoad === 51){
         ea3Load(0,0);
        frameLoad+=3;
    }else if(frameLoad === 54){
         eHeadLoad(0,0);
        frameLoad+=3;
    }
   
background(255, 255, 255);
noStroke();
fill(225, 0, 255);
ellipse(298,285,500,500);

noStroke();
fill(icolor1, icolor2, icolor3);
rect(djx-100,djy,200,10,5);
rect(djx,djy,10,195,5);
stroke(icolor1, icolor2, icolor3);
strokeWeight(8);
noFill();
arc(djx,djy+134,200,118,0,180);

icolor1=icolor1+icolor11;
icolor2=icolor2+icolor22;
icolor3=icolor3+icolor33;

djy=djy+2;

if(djy>150){djy=150;}


if(icolor1>255){icolor11=random(-5,-1);}
if(icolor2>255){icolor22=random(-5,-1);}
if(icolor3>255){icolor33=random(-5,-1);}

if(icolor1<0){icolor11=random(1,5);}
if(icolor2<0){icolor22=random(1,5);}
if(icolor3<0){icolor33=random(1,5);}

fill(255, 255, 255);

textFont(createFont("cursive"),40);

text("Jeffian Studios",155,texty,300,300);

fill(255, 255, 255);

arc(305,285,900,900,-89,appear);
appear=appear-5;
if(appear<-100){appear=-100;}

timer=timer-1;
if(timer<0){appear=appear+10;
if(appear>270){scene="menu";}
}
        
    }
    
    if(scene==="select2"){
         background(46, 45, 82);
    noStroke();
    fill(232, 231, 208,60);
    rect(50,-50,500,700,5);
     rect(170,83,260,40,5);    
      rect(200,158,200,40,5);   
      triangle(170,179,196,158,196,197);
       triangle(430,179,404,158,404,197);
       rect(200,238,200,40,5);   
      triangle(170,259,196,238,196,277);
       triangle(430,259,404,238,404,277);
         rect(200,318,200,40,5);   
      triangle(170,339,196,318,196,357);
       triangle(430,339,404,318,404,357);
        rect(200,378,200,40,5);   
      triangle(170,399,196,378,196,417);
       triangle(430,399,404,378,404,417);
       
       rect(200,458,200,40,5);   
      triangle(170,479,196,458,196,497);
       triangle(430,479,404,458,404,497);

    for(var i=0;i<61;i++){
        ellipse(50,i*10,10,10);
         ellipse(550,i*10,10,10);
    }
    fill(0, 0, 0);
    textAlign(CENTER);
    textFont(createFont("cursive"),60);
    text("Custom Battle",300,70);
   textFont(createFont("cursive"),30);
    text("Play",300,113);
       textFont(createFont("cursive"),25);
     text("Player Gold",300,150);
          text("Enemy Gold",300,230);
           text("Player Weapon",300,310);
      text("Back",300,590);
          textAlign(LEFT);
      
       if(clicked&& mouseX>170&&mouseY>158&&mouseX<200&&mouseY<198){playerGold-=500;}
       if(clicked&& mouseX>400&&mouseY>158&&mouseX<430&&mouseY<198){playerGold+=500;}
       
       if(clicked&& mouseX>170&&mouseY>238&&mouseX<200&&mouseY<278){enemyGold-=500;}
       if(clicked&& mouseX>400&&mouseY>238&&mouseX<430&&mouseY<278){enemyGold+=500;}
       
       if(clicked&& mouseX>170&&mouseY>318&&mouseX<200&&mouseY<358){playerWeapon--;}
       if(clicked&& mouseX>400&&mouseY>318&&mouseX<430&&mouseY<358){playerWeapon++;}
        textFont(createFont("cursive"),30);
        
        if(playerGold<500){playerGold=500;}
        if(enemyGold<500){enemyGold=500;}
        
        if(playerWeapon<1){playerWeapon=4;}
        if(playerWeapon>4){playerWeapon=1;}
         
                    textAlign(CENTER,0);
            text(playerGold,300,190);
             text(enemyGold,300,270);
        if(playerWeapon===1){ text("Musket",200,325,200,200);}
         if(playerWeapon===2){ 
             textSize(22);
             text("Automatic Musket",200,328,200,200);}
          if(playerWeapon===3){ 
                textSize(28);
              text("Railgun Musket",200,325,200,200);}
           if(playerWeapon===4){ 
                    textSize(18);
               text("Automatic Grenade Musket",200,320,200,200);}
            textAlign(0,0);
        
        
         
            textFont(createFont("cursive"),30);
           if(clicked&& mouseX>170&&mouseY>378&&mouseX<200&&mouseY<418){difficulty--;}
       if(clicked&& mouseX>400&&mouseY>378&&mouseX<430&&mouseY<418){difficulty++;}
        if(difficulty<0){difficulty=3;}
       if(difficulty>3){difficulty=0;}
        if(difficulty===1){ text("Normal",250,385,200,200);}
        if(difficulty===2){ text("Hard",263,385,200,200);}
        if(difficulty===3){ text("Impossible",224,385,200,200);}
        if(difficulty===0){ text("Easy",268,385,200,200);}
      
       if(clicked&& mouseX>170&&mouseY>83&&mouseX<430&&mouseY<123){scene="LineBattle";
           monie=playerGold;
            emonie=enemyGold;
       }
         if(clicked&& mouseX>240&&mouseY>560&&mouseX<360&&mouseY<600){scene="menu";}
         
         text("Units",261,425,200,200);
         textAlign(CENTER);
           text(men,202,465,200,200);
            textAlign(LEFT);
                 if(clicked&& mouseX>170&&mouseY>458&&mouseX<200&&mouseY<498){men-=5;}
       if(clicked&& mouseX>400&&mouseY>458&&mouseX<430&&mouseY<498){men+=5;}
       
       if(men<10){men=10;}
              if(tutorial===1){
           mode=1;
           difficulty=0;
       }
      
    }
    
    if(scene==="select"){
         background(46, 45, 82);
    noStroke();
    fill(232, 231, 208,60);
    rect(50,-50,500,700,5);
     rect(170,113,260,40,5);    
      rect(200,208,200,40,5);   
      triangle(170,229,196,208,196,247);
       triangle(430,229,404,208,404,247);
        rect(200,358,200,40,5);   
      triangle(170,379,196,358,196,397);
       triangle(430,379,404,358,404,397);
       
       rect(200,458,200,40,5);   
      triangle(170,479,196,458,196,497);
       triangle(430,479,404,458,404,497);
       
              rect(250,535,100,30,5);   
             triangle(170+50,479+72,196+50,458+72,196+50,497+72);
       triangle(430-50,479+72,404-50,458+72,404-50,497+72);

    for(var i=0;i<61;i++){
        ellipse(50,i*10,10,10);
         ellipse(550,i*10,10,10);
    }
    fill(0, 0, 0);
    textFont(createFont("cursive"),60);
    text("Settings",183,70);
   textFont(createFont("cursive"),30);
        textAlign(CENTER);
    text("Play",300,143);
     text("Mode",300,200);
     text("Tutorial",300,530);
      text("Back",300,590);
      
             if(clicked&& mouseX>220&&mouseY>530&&mouseX<250&&mouseY<570){tutorial++;}
       if(clicked&& mouseX>350&&mouseY>530&&mouseX<380&&mouseY<570){tutorial++;}
       
         if(tutorial<0){tutorial=1;}
       if(tutorial>1){tutorial=0;}
              
            if(tutorial===0){ text("No",300,560);}
        if(tutorial===1){ text("Yes",300,560);}
          textAlign(LEFT);
      
       if(clicked&& mouseX>170&&mouseY>208&&mouseX<200&&mouseY<248){mode--;}
       if(clicked&& mouseX>400&&mouseY>208&&mouseX<430&&mouseY<248){mode++;}
        if(mode<1){mode=2;}
       if(mode>2){mode=1;}
        textFont(createFont("cursive"),30);
      if(mode===1){ text("Line Battle",224,215,200,200);
        textFont(createFont("cursive"),20);
        textAlign(CENTER,0);
          text("Work with a team to eliminate more of the enemy team.",203,256,200,200);
            textAlign(0,0);
      } 
      textFont(createFont("cursive"),30);
        if(mode===2){ 
                    textAlign(CENTER,0);
            text("Custom",300,240);
                textFont(createFont("cursive"),20);
          text("Decide custom rules",203,256,200,200);
            textAlign(0,0);
        }
        
         
            textFont(createFont("cursive"),30);
           if(clicked&& mouseX>170&&mouseY>358&&mouseX<200&&mouseY<398){difficulty--;}
       if(clicked&& mouseX>400&&mouseY>358&&mouseX<430&&mouseY<398){difficulty++;}
        if(difficulty<0){difficulty=4;}
       if(difficulty>4){difficulty=0;}
        if(difficulty===1){ text("Normal",250,365,200,200);}
        if(difficulty===2){ text("Hard",263,365,200,200);}
        if(difficulty===3){ text("Impossible",224,365,200,200);}
        if(difficulty===4){ textSize(21);
        text("Literally Impossible",202,367,200,200);}
        if(difficulty===0){ text("Easy",268,365,200,200);}
             textFont(createFont("cursive"),30);
       if(clicked&& mouseX>170&&mouseY>113&&mouseX<430&&mouseY<153&&mode===1){scene="LineBattle";}
        if(clicked&& mouseX>170&&mouseY>113&&mouseX<430&&mouseY<153&&mode===2){scene="select2";}
         if(clicked&& mouseX>240&&mouseY>560&&mouseX<360&&mouseY<600){scene="menu";}
         
         text("Units",261,421,200,200);
         textAlign(CENTER);
           text(men,202,465,200,200);
            textAlign(LEFT);
                 if(clicked&& mouseX>170&&mouseY>458&&mouseX<200&&mouseY<498){men-=5;}
       if(clicked&& mouseX>400&&mouseY>458&&mouseX<430&&mouseY<498){men+=5;}
       
       if(men<10){men=10;}
              if(tutorial===1){
           mode=1;
           difficulty=0;
       }
      
    }
    
    if(scene==="settings"){
         background(46, 45, 82);
    noStroke();
    fill(232, 231, 208,60);
    rect(50,-50,500,700,5);
      rect(200,208,200,40,5);   
      triangle(170,229,196,208,196,247);
       triangle(430,229,404,208,404,247);
             rect(200,128,200,40,5);   
      triangle(170,149,196,128,196,167);
       triangle(430,149,404,128,404,167);
        rect(200,358,200,40,5);   
      triangle(170,379,196,358,196,397);
       triangle(430,379,404,358,404,397);
    for(var i=0;i<61;i++){
        ellipse(50,i*10,10,10);
         ellipse(550,i*10,10,10);
    }
    fill(0, 0, 0);
    textFont(createFont("cursive"),60);
                   textAlign(CENTER);
    text("Settings",300,70);
   textFont(createFont("cursive"),30);
     text("Troop UI",200,172,200,200);
        text("Kill Feed UI",200,92,200,200);
      text("Artillery UI",200,322,200,200);
      text("Back",200,566,200,200);
       textFont(createFont("cursive"),25);
     text("Turns on and off the recruit troops text.",150,255,300,200);
         text("Turns on and off the artillery and howitzer reload bars.",150,410,300,200);
      
       if(clicked&& mouseX>170&&mouseY>208&&mouseX<200&&mouseY<248){troopsUi--;}
       if(clicked&& mouseX>400&&mouseY>208&&mouseX<430&&mouseY<248){troopsUi++;}
        if(troopsUi<0){troopsUi=1;}
       if(troopsUi>1){troopsUi=0;}
       
        if(clicked&& mouseX>170&&mouseY>128&&mouseX<200&&mouseY<168){killUi--;}
       if(clicked&& mouseX>400&&mouseY>128&&mouseX<430&&mouseY<168){killUi++;}
        if(killUi<0){killUi=1;}
       if(killUi>1){killUi=0;}
       
               textAlign(CENTER);
        textFont(createFont("cursive"),30);
      if(troopsUi===1){ text("On",200,215,200,200);} 
       if(troopsUi===0){ text("Off",200,215,200,200);} 
        if(killUi===1){ text("On",200,135,200,200);} 
       if(killUi===0){ text("Off",200,135,200,200);} 
      textFont(createFont("cursive"),30);
                 textAlign(CENTER);
            textFont(createFont("cursive"),30);
           if(clicked&& mouseX>170&&mouseY>358&&mouseX<200&&mouseY<398){artyUi--;}
       if(clicked&& mouseX>400&&mouseY>358&&mouseX<430&&mouseY<398){artyUi++;}
        if(artyUi<0){artyUi=1;}
       if(artyUi>1){artyUi=0;}
        if(artyUi===0){ text("Off",200,365,200,200);}
        if(artyUi===1){ text("On",200,365,200,200);}
         if(clicked&& mouseX>240&&mouseY>560&&mouseX<360&&mouseY<600){scene="LineBattle";}
                 textAlign(LEFT);
    }

    if(scene==="menu"){
    background(46, 45, 82);
    noStroke();
    fill(232, 231, 208,60);
    rect(150,-50,300,700,5);
     rect(170,113,260,40,5);
      rect(170,163,260,40,5);
    for(var i=0;i<61;i++){
        ellipse(150,i*10,10,10);
         ellipse(450,i*10,10,10);
    }
    fill(0, 0, 0);
    textFont(createFont("cursive"),60);
    textAlign(CENTER);
    text("Jäger",300,70);
   textFont(createFont("cursive"),30);
    text("Play",300,143);
     text("How",300,195);
      textAlign(LEFT);
     
    

    
    if(clicked&& mouseX>170&&mouseY>113&&mouseX<430&&mouseY<153){scene="select";}
    
        if(clicked&& mouseX>170&&mouseY>163&&mouseX<430&&mouseY<213){scene="how1";}
        
           
}

    if(scene==="how4"){
        {
            background(17, 176, 57);
    noStroke();
        fill(77, 77, 77);
            rect(0,0,600,30);
            fill(250, 250, 250);
            textSize(20);
            
             //distances
             bases[1]=dist(300,300,100+groundx,300+groundy);
             bases[3]=dist(300,300,100+groundx,-3650+groundy);
             bases[5]=dist(300,300,-900+groundx,-1850+groundy);
             bases[7]=dist(300,300,1100+groundx,-1850+groundy);
             if(flag[0]===2){
                 bases[1]=99999;
             }
              if(flag[10]===2){
                 bases[3]=99999;
             }
              if(flag[20]===0||flag[20]===2){
                 bases[5]=99999;
             }
              if(flag[30]===0||flag[30]===2){
                 bases[7]=99999;
             }
             
             for(var i=0; i<8;i+=2){
                 if(bases[1+i]<=bases[1]&&bases[1+i]<=bases[3]&&bases[1+i]<=bases[5]&&bases[1+i]<=bases[7]){
                     distbase=bases[2+i];
                 }
             }
             
             fill(27, 116, 224);
             ellipse(28,15,30,30);
             fill(255, 255, 255);
                text("A",20,23);

            
            text("Gold="+round(monie)+" Units="+troops+"/"+men+" Income="+income,55,23);
            
    }
    fill(0, 0, 0);
    strokeWeight(5);
    stroke(0);
    line(30,30,40,150);
    line(230,30,240,50);
    noStroke();
    textFont(createFont("cursive"),20);
          textAlign(LEFT);
   text("This shows the closest base to you. Units will spawn at this base.",10,160,200,1000);
     text("This shows your gold, the number of units you have, and your income.",210,60,200,1000);

         textFont(createFont("cursive"),30);
           textAlign(CENTER);
           text("Return",300,580);
      textAlign(LEFT);
    
        if(clicked&& mouseX>250&&mouseY>550&&mouseX<350){scene="menu";}
           
    }

    if(scene==="how3"){
            background(46, 45, 82);
    noStroke();
    fill(232, 231, 208,60);
    rect(100,-50,400,700,5);
    for(var i=0;i<61;i++){
        ellipse(100,i*10,10,10);
         ellipse(500,i*10,10,10);
    }
    fill(0, 0, 0);
    textFont(createFont("cursive"),60);
    textAlign(CENTER);
    text("Tips",300,70);
    textFont(createFont("cursive"),40);
   textFont(createFont("cursive"),25);
    text("After capturing a base recruit guards to defend it. Check the map often to try and predict the enemy movements. After most of your units fire, fall back to avoid getting shot. When you set your units to hold position, newly recruited units will hold a position close to you. Units are recruited from the closest base.",100,108,400,300);

         textFont(createFont("cursive"),30);
           text("Next",300,580);
      textAlign(LEFT);
    
        if(clicked&& mouseX>250&&mouseY>550&&mouseX<350){scene="how4";}
           
    }
    
    if(scene==="how2"){
            background(46, 45, 82);
    noStroke();
    fill(232, 231, 208,60);
    rect(100,-50,400,700,5);
    for(var i=0;i<61;i++){
        ellipse(100,i*10,10,10);
         ellipse(500,i*10,10,10);
    }
    fill(0, 0, 0);
    textFont(createFont("cursive"),60);
    textAlign(CENTER);
    text("Goal",300,70);
    textFont(createFont("cursive"),40);
     text("How to capture bases",100,155,400,200);
      text("Mechanics",100,410,400,200);
   textFont(createFont("cursive"),25);
    text("The goal of the game is to capture all of the enemy bases.",100,90,400,400);
       text("Bases can be captured if any friendly units and no enemy units are within the zone. Use M to open the map and see where you and the bases are.",100,255,400,400);
       text("Bases give you gold which you can use to buy more troops and upgrades.",105,460,390,400);
         textFont(createFont("cursive"),30);
           text("Next",300,580);
      textAlign(LEFT);
    
        if(clicked&& mouseX>250&&mouseY>550&&mouseX<350){scene="how3";}
           
    }

    if(scene==="how1"){
            background(46, 45, 82);
    noStroke();
    fill(232, 231, 208,60);
    rect(100,-50,400,700,5);
    for(var i=0;i<61;i++){
        ellipse(100,i*10,10,10);
         ellipse(500,i*10,10,10);
    }
    fill(0, 0, 0);
    textFont(createFont("cursive"),60);
    textAlign(CENTER);
    text("Controls",300,70);
    textFont(createFont("cursive"),40);
    text("Movement",300,111);
     text("Recruiting",300,190);
     text("Orders",300,480);
     text("Needs Upgrades to recruit",100,280,400,200);
   textFont(createFont("cursive"),25);
    text("WASD",300,148);
    text("Use F to recruit Infantry",300,233);
     text("Use G to recruit Guards",300,270);
     text("Use C to recruit Jägers",300,394);
      text("Use V to recruit Grenadiers",300,434);
         textFont(createFont("cursive"),22.5);
       text("T to open commands and R to return. Use the number keys to issue orders.",100,495,400,400);
         textFont(createFont("cursive"),30);
           text("Next",300,580);
      textAlign(LEFT);
    
        if(clicked&& mouseX>250&&mouseY>550&&mouseX<350){scene="how2";}
           
    }

    if(scene==="LineBattle"){
        //background
        {
            if(difficulty===4){difficulty=3;expert=2;}
        background(41, 128, 28);
        fill(30,138,14);
        rect(-1950+groundx,-4200+groundy,4000,5000);
                //texture of background
      for(var i =0;i<300;i+=2){
      fill(105, 105, 105,35);
      ellipse(ground[0+i]+groundx,ground[1+i]+groundy,100,50);
      
      if(groundx+ground[0+i]>900){ground[0+i]=random(-200,-100)-groundx;
          ground[1+i]=random(-200,800)-groundy;
      }
      
      if(groundx+ground[0+i]<-300){ground[0+i]=random(1100,1200)-groundx;
          ground[1+i]=random(-200,800)-groundy;
      }
      
      
      
      if(groundy+ground[1+i]>900){ground[0+i]=random(-100,1100)-groundx;
          ground[1+i]=random(-300,-100)-groundy;
      }
      
      if(groundy+ground[1+i]<-300){ground[0+i]=random(-100,1100)-groundx;
          ground[1+i]=random(700,900)-groundy;
      }
      }
         
           //border
           //right
if(px>groundx+2050&&px>groundy-8100&&px<groundx+2100&&py<groundy+10400){groundx=groundx+psp;
 }
 //left
if(px>groundx-2100&&px>groundy-8100&&px<groundx-1950&&py<groundy+10400){groundx=groundx-psp;
 }
 //bottom
if(px>groundx-4500&&px>groundy+800&&px<groundx+2500&&py<groundy+6400){groundy=groundy+psp;}
 //top
if(px>groundx-4500&&px>groundy-34000&&px<groundx+4500&&py<groundy+-4200){groundy=groundy-psp;
 }
        }
        
        //mode2
            if(mode===2){
eshop=[10,10,10,10,10,10,10,10,10,10,10,10,0,10,0,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10];
shop=[10,10,10,10,10,10,10,10,10,10,10,10,0,Infinity,0,Infinity,10,10,10,10,10,10,10,10,10,10,10,10,10,10];
            income=0;
            eincome=0;
            enemydec=4;
            flag[21]=0;
             flag[31]=0;
        }
        
        if(mode===1){
            playerWeapon=1;
        }
        
        //cap points
        {
            //cap paths
             fill(171, 156, 72);
            rect(groundx+25,groundy-3500,150,3800);
            if(mode===1){
               rect(groundx-900,groundy-1925,2000,150);}
            fill(161, 146, 74);
            rect(groundx+50,groundy-3500,100,3800);
              if(mode===1){
               rect(groundx-900,groundy-1900,2000,100);}
            //1
         {
            fill(12, 148, 30);
            ellipse(groundx+100,groundy+300,400,400);
            
            if(flag[0]===1){
            fill(46, 137, 255);}
             if(flag[0]===2){
            fill(240, 19, 19);}
             if(flag[0]===0){
            fill(237, 237, 237);}
       ellipse(groundx+100,groundy+300,50,50);
       noFill();
       stroke(0);
       strokeWeight(1);
          rect(groundx+49,groundy+294,102,11,4);
          noStroke();
           if(flag[1]>0){
            fill(34, 121, 227);}
             if(flag[1]<0){
            fill(217, 28, 28);}
            if(flag[0]===0){
            fill(204, 204, 204);}
         if(flag[1]>0){
          rect(groundx+50,groundy+295,flag[1],10,4);}
                 if(flag[1]<0){
          rect(groundx+50,groundy+295,-flag[1],10,4);}
          if(flag[1]>100){flag[1]=100;flag[0]=1;}
              if(flag[1]<-100){flag[1]=-100;flag[0]=2;}
          
         }
         //2
         {
        fill(12, 148, 30);
            ellipse(groundx+100,groundy-3650,400,400);
        if(flag[10]===1){
            fill(46, 137, 255);}
             if(flag[10]===0){
            fill(237, 237, 237);}
              if(flag[10]===2){
            fill(240, 19, 19);}
       ellipse(groundx+100,groundy+-3650,50,50);
         noFill();
       stroke(0);
       strokeWeight(1);
          rect(groundx+49,groundy-3656,102,11,4);
          noStroke();
           if(flag[11]>0){
            fill(34, 121, 227);}
             if(flag[11]<0){
            fill(217, 28, 28);}
            if(flag[10]===0){
            fill(204, 204, 204);}
          if(flag[11]>0){
          rect(groundx+50,groundy-3655,flag[11],10,4);}
                 if(flag[11]<0){
          rect(groundx+50,groundy-3655,-flag[11],10,4);}
          if(flag[11]>100){flag[11]=100;flag[10]=1;}
              if(flag[11]<-100){flag[11]=-100;flag[10]=2;}
         }
         //3
           if(mode===1){
         {
        fill(12, 148, 30);
            ellipse(groundx-900,groundy-1850,400,400);
        if(flag[20]===1){
            fill(46, 137, 255);}
             if(flag[20]===0){
            fill(237, 237, 237);}
              if(flag[20]===2){
            fill(240, 19, 19);}
       ellipse(groundx-900,groundy+-1850,50,50);
         noFill();
       stroke(0);
       strokeWeight(1);
          rect(groundx-951,groundy-1856,102,11,4);
          noStroke();
           if(flag[21]>0){
            fill(34, 121, 227);}
             if(flag[21]<0){
            fill(217, 28, 28);}
            if(flag[20]===0){
            fill(204, 204, 204);}
            if(flag[21]>0){
          rect(groundx-950,groundy-1855,flag[21],10,4);}
                 if(flag[21]<0){
          rect(groundx-950,groundy-1855,-flag[21],10,4);}
          if(flag[21]>100){flag[21]=100;flag[20]=1;}
              if(flag[21]<-100){flag[21]=-100;flag[20]=2;}
       
         }
         //4
         {
         fill(12, 148, 30);
            ellipse(groundx+1100,groundy-1850,400,400);
        if(flag[30]===1){
            fill(46, 137, 255);}
             if(flag[30]===0){
            fill(237, 237, 237);}
              if(flag[30]===2){
            fill(240, 19, 19);}
       ellipse(groundx+1100,groundy+-1850,50,50);
         noFill();
       stroke(0);
       strokeWeight(1);
          rect(groundx+1049,groundy-1856,102,11,4);
          noStroke();
           if(flag[31]>0){
            fill(34, 121, 227);}
             if(flag[31]<0){
            fill(217, 28, 28);}
            if(flag[30]===0){
            fill(204, 204, 204);}
         if(flag[31]>0){
          rect(groundx+1050,groundy-1855,flag[31],10,4);}
                 if(flag[31]<0){
          rect(groundx+1050,groundy-1855,-flag[31],10,4);}
          if(flag[31]>100){flag[31]=100;flag[30]=1;}
              if(flag[31]<-100){flag[31]=-100;flag[30]=2;}
          
       
         } }
         //is capturing
         
         if(flag[2]===false){
if(flag[4]===1){flag[1]+=capSpeed*fcap;}
if(flag[4]===2){flag[1]-=capSpeed*ecap;}
         }
           if(flag[12]===false){
if(flag[14]===1){flag[11]+=capSpeed*fcap;}
if(flag[14]===2){flag[11]-=capSpeed*ecap;}
}
  if(flag[22]===false){
if(flag[24]===1){flag[21]+=capSpeed*fcap;}
if(flag[24]===2){flag[21]-=capSpeed*ecap;}
}
  if(flag[32]===false){
if(flag[34]===1){flag[31]+=capSpeed*fcap;}
if(flag[34]===2){flag[31]-=capSpeed*ecap;}
}
 //is capturing
         
        }
        flag[2]=false;
        flag[12]=false;
        flag[22]=false;
        flag[32]=false;
        //arty
        {
                 //enemy Howitzer
                if(eshop[14]>0){
                    //visuals
         {
        ehowTime+=1;
        if(ehowTime>1500&&ehowTime<1503){
            artySound();
        }
        
         if(ehowTime>1700){
           artyHitSound();
          for(var i =50;i<50*men+1;i+=50){
              if(friend[0+i]>0){
           ehowx=friend[1+i]+random(-50,50);
           ehowy=friend[2+i]+random(-50,50);
        
              }
          }   ehowTime=-10;
        }
        //ehowTime=-10;
        //explosion
        {
        if(ehowTime<=-8){
              fill(255, 255, 0,30);
                       ellipse(ehowx+groundx,ehowy+groundy,500,500);
                fill(138, 148, 107,80);
            stroke(150, 141, 106,120);
            strokeWeight(4);
            ellipse(ehowx+groundx,ehowy+groundy,200,200);
           noStroke();
            fill(255, 200, 0,200);
            ellipse(ehowx+groundx,ehowy+groundy,50,50);
            for(var i=0;i<5;i++){
            fill(255, 166, 0,200);
            ellipse(ehowx+groundx+random(-40,40),ehowy+groundy+random(-40,40),40+random(-3,20),40+random(-3,20));
                 fill(77, 77, 77);
            ellipse(ehowx+groundx+random(-200,200),ehowy+groundy+random(-200,200),4+random(-3,5),4+random(-3,5));
            fill(77, 77, 77);
            ellipse(ehowx+groundx+random(-100,100),ehowy+groundy+random(-100,100),4+random(-3,5),4+random(-3,5));
            fill(105, 73, 41,150);
            ellipse(ehowx+groundx+random(-100,100),ehowy+groundy+random(-100,100),40+random(-3,5),40+random(-3,5));
            ellipse(ehowx+groundx+random(-100,100),ehowy+groundy+random(-100,100),40+random(-3,5),40+random(-3,5));
            }
            
        }
                if(ehowTime>=0){
            fill(201, 167, 54,180);
            ellipse(ehowx+groundx,ehowy+groundy,150,150);
                     fill(150, 123, 42);
            ellipse(ehowx+groundx,ehowy+groundy,110,110);
            
            fill(130, 109, 44);
            ellipse(ehowx+groundx,ehowy+groundy,100,100);
            
   fill(150, 123, 42);
            ellipse(ehowx+groundx,ehowy+groundy,90,90);
            
            fill(140, 115, 48);
            ellipse(ehowx+groundx,ehowy+groundy,60,60);
            
             fill(115, 95, 39);
            ellipse(ehowx+groundx,ehowy+groundy,40,40);
        }
        if(ehowTime<=-6&&ehowTime>=-8){
              fill(138, 148, 107,40);
            stroke(150, 141, 106,80);
            strokeWeight(4);
            ellipse(ehowx+groundx,ehowy+groundy,500,500);
           noStroke();
             fill(255, 174, 0,200);
            ellipse(ehowx+groundx,ehowy+groundy,100+random(-150,150),100+random(-150,150));
             fill(130, 130, 130,180);
            ellipse(ehowx+groundx,ehowy+groundy,100+random(-150,150),100+random(-150,150));
            for(var i =0;i<5;i++){
                 fill(255, 200, 0,100);
            ellipse(ehowx+groundx+random(-100,100),ehowy+groundy+random(-100,100),100+random(-40,40),100+random(-40,40));
                fill(77, 77, 77);
            ellipse(ehowx+groundx+random(-200,200),ehowy+groundy+random(-200,200),4+random(-3,5),4+random(-3,5));
            }
            
        }
        if(ehowTime<=0&&ehowTime>=-6){
              for(var i =0;i<5;i++){
                 fill(133, 103, 40,100);
            ellipse(ehowx+groundx+random(-80,80),ehowy+groundy+random(-80,80),100+random(-40,40),100+random(-40,40));
             fill(133, 103, 40,100);
            ellipse(ehowx+groundx+random(-80,80),ehowy+groundy+random(-80,48),100+random(-40,40),100+random(-40,40));
             fill(133, 103, 40,100);
            ellipse(ehowx+groundx+random(-160,160),ehowy+groundy+random(-160,160),100+random(-40,40),100+random(-40,40));
            
             fill(255, 234, 0,180);
            ellipse(ehowx+groundx+random(-50,50),ehowy+groundy+random(-50,50),60+random(-20,20),60+random(-20,20));
            
                fill(77, 77, 77);
            ellipse(ehowx+groundx+random(-400,400),ehowy+groundy+random(-400,400),4+random(-3,5),4+random(-3,5));}
            
           noStroke();
            
        }
         if(ehowTime<=500&&ehowTime>=0){
              for(var i =0;i<5;i++){
              
             fill(255, 234, 0,180);
            ellipse(ehowx+groundx+random(-20,20),ehowy+groundy+random(-20,20),15+random(-10,5),15+random(-10,5));
   
                  
                  
              }
            
           noStroke();
            
        }
        if(ehowTime>=0&&ehowTime<=1000){
            for(var i=0;i<5;i++){
                  fill(232, 232, 232,80);
                  ellipse(ehowx+groundx,ehowy+groundy,random(-35,35),random(-35,35));
            }
        }
        }
        
        if(decat===true){
            textSize(20);
            text(ehowTime,10,205);
        }
        
    }
                  //damage
                  if(ehowTime<-9){
                    for(var i =50;i<50*men+1;i+=50){
                        
                        if(dist(ehowx,ehowy, friend[1+i], friend[2+i])<200&&friend[0+i]>0){
                        friend[3+i]-=random(0,120);
                       friend[26+i]=3;
                       friend[27+i]="       Howitzer";
                  }
                  
                  if(dist(ehowx,ehowy, friend[1+i], friend[2+i])<50&&friend[0+i]>0){
                        friend[3+i]-=99999;
                       friend[26+i]=4;
                        friend[27+i]="       Howitzer";
                  }
                        
                    }
                  }
                }
                
                 //friendly Howitzer
                if(shop[14]>0){
                    //visuals
         {
        howTime+=1;
        if(howTime>1500&&howTime<1503){
            artySound();
        }
        
         if(howTime>1700){
           artyHitSound();
          for(var i =50;i<50*men+1;i+=50){
              if(enemy[0+i]>0){
           howx=enemy[1+i]+random(-50,50);
           howy=enemy[2+i]+random(-50,50);
              }
          }
           howTime=-10;
        }
        //howTime=-10;
        //explosion
        {
        if(howTime<=-8){
              fill(255, 255, 0,30);
                       ellipse(howx+groundx,howy+groundy,500,500);
                fill(138, 148, 107,80);
            stroke(150, 141, 106,120);
            strokeWeight(4);
            ellipse(howx+groundx,howy+groundy,200,200);
           noStroke();
            fill(255, 200, 0,200);
            ellipse(howx+groundx,howy+groundy,50,50);
            for(var i=0;i<5;i++){
            fill(255, 166, 0,200);
            ellipse(howx+groundx+random(-40,40),howy+groundy+random(-40,40),40+random(-3,20),40+random(-3,20));
                 fill(77, 77, 77);
            ellipse(howx+groundx+random(-200,200),howy+groundy+random(-200,200),4+random(-3,5),4+random(-3,5));
            fill(77, 77, 77);
            ellipse(howx+groundx+random(-100,100),howy+groundy+random(-100,100),4+random(-3,5),4+random(-3,5));
            fill(105, 73, 41,150);
            ellipse(howx+groundx+random(-100,100),howy+groundy+random(-100,100),40+random(-3,5),40+random(-3,5));
            ellipse(howx+groundx+random(-100,100),howy+groundy+random(-100,100),40+random(-3,5),40+random(-3,5));
            }
            
        }
                if(howTime>=0){
            fill(201, 167, 54,180);
            ellipse(howx+groundx,howy+groundy,150,150);
                     fill(150, 123, 42);
            ellipse(howx+groundx,howy+groundy,110,110);
            
            fill(130, 109, 44);
            ellipse(howx+groundx,howy+groundy,100,100);
            
   fill(150, 123, 42);
            ellipse(howx+groundx,howy+groundy,90,90);
            
            fill(140, 115, 48);
            ellipse(howx+groundx,howy+groundy,60,60);
            
             fill(115, 95, 39);
            ellipse(howx+groundx,howy+groundy,40,40);
        }
        if(howTime<=-6&&howTime>=-8){
              fill(138, 148, 107,40);
            stroke(150, 141, 106,80);
            strokeWeight(4);
            ellipse(howx+groundx,howy+groundy,500,500);
           noStroke();
             fill(255, 174, 0,200);
            ellipse(howx+groundx,howy+groundy,100+random(-150,150),100+random(-150,150));
             fill(130, 130, 130,180);
            ellipse(howx+groundx,howy+groundy,100+random(-150,150),100+random(-150,150));
            for(var i =0;i<5;i++){
                 fill(255, 200, 0,100);
            ellipse(howx+groundx+random(-100,100),howy+groundy+random(-100,100),100+random(-40,40),100+random(-40,40));
                fill(77, 77, 77);
            ellipse(howx+groundx+random(-200,200),howy+groundy+random(-200,200),4+random(-3,5),4+random(-3,5));
            }
            
        }
        if(howTime<=0&&howTime>=-6){
              for(var i =0;i<5;i++){
                 fill(133, 103, 40,100);
            ellipse(howx+groundx+random(-80,80),howy+groundy+random(-80,80),100+random(-40,40),100+random(-40,40));
             fill(133, 103, 40,100);
            ellipse(howx+groundx+random(-80,80),howy+groundy+random(-80,48),100+random(-40,40),100+random(-40,40));
             fill(133, 103, 40,100);
            ellipse(howx+groundx+random(-160,160),howy+groundy+random(-160,160),100+random(-40,40),100+random(-40,40));
            
             fill(255, 234, 0,180);
            ellipse(howx+groundx+random(-50,50),howy+groundy+random(-50,50),60+random(-20,20),60+random(-20,20));
            
                fill(77, 77, 77);
            ellipse(howx+groundx+random(-400,400),howy+groundy+random(-400,400),4+random(-3,5),4+random(-3,5));}
            
           noStroke();
            
        }
         if(howTime<=500&&howTime>=0){
              for(var i =0;i<5;i++){
              
             fill(255, 234, 0,180);
            ellipse(howx+groundx+random(-20,20),howy+groundy+random(-20,20),15+random(-10,5),15+random(-10,5));
   
                  
                  
              }
            
           noStroke();
            
        }
        if(howTime>=0&&howTime<=1000){
            for(var i=0;i<5;i++){
                  fill(232, 232, 232,80);
                  ellipse(howx+groundx,howy+groundy,random(-35,35),random(-35,35));
            }
        }
        }
        
        if(decat===true){
            textSize(20);
            text(howTime,10,205);
        }
        
    }
                  //damage
                  if(howTime<-9){
                    for(var i =50;i<50*men+1;i+=50){
                        
                        if(dist(howx,howy, enemy[1+i], enemy[2+i])<200&&enemy[0+i]>0){
                        enemy[3+i]-=random(0,120);
                       enemy[26+i]=3;
                       enemy[27+i]="       Howitzer";
                  }
                  
                  if(dist(howx,howy, enemy[1+i], enemy[2+i])<50&&enemy[0+i]>0){
                        enemy[3+i]-=99999;
                       enemy[26+i]=4;
                        enemy[27+i]="       Howitzer";
                  }
                        
                    }
                  }
                }
        
                //friendly arty
                if(shop[12]>0){
                    //visuals
         {
        artyTime+=1;
        if(artyTime>1200&&artyTime<1203){
            artySound();
        }
        
         if(artyTime>1400){
           artyTime=-100;
           artyHitSound();
          for(var i =50;i<50*men+1;i+=50){
              if(enemy[0+i]>0){
           artyx=enemy[1+i]+random(-20,20);
           artyy=enemy[2+i]+random(-20,20);
         
              }
          }  artyTime=-10;
        }
        //artyTime=-10;
        //explosion
        {
        if(artyTime<=-8){
              fill(255, 255, 0,30);
                       ellipse(artyx+groundx,artyy+groundy,300,300);
                fill(138, 148, 107,80);
            stroke(150, 141, 106,120);
            strokeWeight(4);
            ellipse(artyx+groundx,artyy+groundy,200,200);
           noStroke();
            fill(255, 200, 0,200);
            ellipse(artyx+groundx,artyy+groundy,50,50);
            for(var i=0;i<5;i++){
            fill(255, 166, 0,200);
            ellipse(artyx+groundx+random(-20,20),artyy+groundy+random(-20,20),20+random(-3,20),20+random(-3,20));
                 fill(77, 77, 77);
            ellipse(artyx+groundx+random(-100,100),artyy+groundy+random(-100,100),4+random(-3,5),4+random(-3,5));
            fill(77, 77, 77);
            ellipse(artyx+groundx+random(-100,100),artyy+groundy+random(-100,100),4+random(-3,5),4+random(-3,5));
            fill(105, 73, 41,150);
            ellipse(artyx+groundx+random(-100,100),artyy+groundy+random(-100,100),40+random(-3,5),40+random(-3,5));
            ellipse(artyx+groundx+random(-100,100),artyy+groundy+random(-100,100),40+random(-3,5),40+random(-3,5));
            }
            
        }
                if(artyTime>=0){
            fill(201, 167, 54,180);
            ellipse(artyx+groundx,artyy+groundy,75,75);
                     fill(150, 123, 42);
            ellipse(artyx+groundx,artyy+groundy,55,55);
            
            fill(130, 109, 44);
            ellipse(artyx+groundx,artyy+groundy,50,50);
            
   fill(150, 123, 42);
            ellipse(artyx+groundx,artyy+groundy,45,45);
            
            fill(140, 115, 48);
            ellipse(artyx+groundx,artyy+groundy,30,30);
            
             fill(115, 95, 39);
            ellipse(artyx+groundx,artyy+groundy,20,20);
        }
        if(artyTime<=-6&&artyTime>=-8){
              fill(138, 148, 107,40);
            stroke(150, 141, 106,80);
            strokeWeight(4);
            ellipse(artyx+groundx,artyy+groundy,400,400);
           noStroke();
             fill(255, 174, 0,200);
            ellipse(artyx+groundx,artyy+groundy,50+random(-150,150),50+random(-150,150));
             fill(130, 130, 130,180);
            ellipse(artyx+groundx,artyy+groundy,50+random(-150,150),50+random(-150,150));
            for(var i =0;i<5;i++){
                 fill(255, 200, 0,100);
            ellipse(artyx+groundx+random(-40,40),artyy+groundy+random(-40,40),50+random(-40,40),50+random(-40,40));
                fill(77, 77, 77);
            ellipse(artyx+groundx+random(-200,200),artyy+groundy+random(-200,200),4+random(-3,5),4+random(-3,5));
            }
            
        }
        if(artyTime<=0&&artyTime>=-6){
              for(var i =0;i<5;i++){
                 fill(133, 103, 40,100);
            ellipse(artyx+groundx+random(-40,40),artyy+groundy+random(-40,40),50+random(-40,40),50+random(-40,40));
             fill(133, 103, 40,100);
            ellipse(artyx+groundx+random(-40,40),artyy+groundy+random(-40,40),50+random(-40,40),50+random(-40,40));
             fill(133, 103, 40,100);
            ellipse(artyx+groundx+random(-80,80),artyy+groundy+random(-80,80),50+random(-40,40),50+random(-40,40));
            
             fill(255, 234, 0,180);
            ellipse(artyx+groundx+random(-20,20),artyy+groundy+random(-20,20),30+random(-20,20),30+random(-20,20));
            
                fill(77, 77, 77);
            ellipse(artyx+groundx+random(-400,400),artyy+groundy+random(-400,400),4+random(-3,5),4+random(-3,5));}
            
           noStroke();
            
        }
         if(artyTime<=500&&artyTime>=0){
              for(var i =0;i<5;i++){
              
             fill(255, 234, 0,180);
            ellipse(artyx+groundx+random(-10,10),artyy+groundy+random(-10,10),10+random(-10,5),10+random(-10,5));
   
                  
                  
              }
            
           noStroke();
            
        }
        if(artyTime>=0&&artyTime<=1000){
            for(var i=0;i<5;i++){
                  fill(232, 232, 232,80);
                  ellipse(artyx+groundx,artyy+groundy,random(-20,20),random(-20,20));
            }
        }
        }
        
        if(decat===true){
            textSize(20);
            text(artyTime,10,165);
        }
        
    }
                  //damage
                  if(artyTime<-9){
                    for(var i =50;i<50*men+1;i+=50){
                        
                        if(dist(artyx,artyy, enemy[1+i], enemy[2+i])<100&&enemy[0+i]>0){
                        enemy[3+i]-=random(0,120);
                       enemy[26+i]=3;
                       enemy[27+i]="      Artillery";
                  }
                  
                  if(dist(artyx,artyy, enemy[1+i], enemy[2+i])<15&&enemy[0+i]>0){
                        enemy[3+i]-=99999;
                       enemy[26+i]=4;
                        enemy[27+i]="      Artillery";
                  }
                        
                    }
                  }
                }
                
                //enemy arty
                if(eshop[12]>0){
                    //visuals
         {
        eartyTime+=1;
        if(eartyTime>1200&&eartyTime<1203){
            artySound();
        }
        
         if(eartyTime>1400){
           eartyTime=-100;
           artyHitSound();
          for(var i =50;i<50*men+1;i+=50){
              if(friend[0+i]>0){
           eartyx=friend[1+i]+random(-20,20);
           eartyy=friend[2+i]+random(-20,20);
         
              }
          }  eartyTime=-10;
        }
        //eartyTime=-10;
        //explosion
        {
        if(eartyTime<=-8){
              fill(255, 255, 0,30);
                       ellipse(eartyx+groundx,eartyy+groundy,300,300);
                fill(138, 148, 107,80);
            stroke(150, 141, 106,120);
            strokeWeight(4);
            ellipse(eartyx+groundx,eartyy+groundy,200,200);
           noStroke();
            fill(255, 200, 0,200);
            ellipse(eartyx+groundx,eartyy+groundy,50,50);
            for(var i=0;i<5;i++){
            fill(255, 166, 0,200);
            ellipse(eartyx+groundx+random(-20,20),eartyy+groundy+random(-20,20),20+random(-3,20),20+random(-3,20));
                 fill(77, 77, 77);
            ellipse(eartyx+groundx+random(-100,100),eartyy+groundy+random(-100,100),4+random(-3,5),4+random(-3,5));
            fill(77, 77, 77);
            ellipse(eartyx+groundx+random(-100,100),eartyy+groundy+random(-100,100),4+random(-3,5),4+random(-3,5));
            fill(105, 73, 41,150);
            ellipse(eartyx+groundx+random(-100,100),eartyy+groundy+random(-100,100),40+random(-3,5),40+random(-3,5));
            ellipse(eartyx+groundx+random(-100,100),eartyy+groundy+random(-100,100),40+random(-3,5),40+random(-3,5));
            }
            
        }
                if(eartyTime>=0){
            fill(201, 167, 54,180);
            ellipse(eartyx+groundx,eartyy+groundy,75,75);
                     fill(150, 123, 42);
            ellipse(eartyx+groundx,eartyy+groundy,55,55);
            
            fill(130, 109, 44);
            ellipse(eartyx+groundx,eartyy+groundy,50,50);
            
   fill(150, 123, 42);
            ellipse(eartyx+groundx,eartyy+groundy,45,45);
            
            fill(140, 115, 48);
            ellipse(eartyx+groundx,eartyy+groundy,30,30);
            
             fill(115, 95, 39);
            ellipse(eartyx+groundx,eartyy+groundy,20,20);
        }
        if(eartyTime<=-6&&eartyTime>=-8){
              fill(138, 148, 107,40);
            stroke(150, 141, 106,80);
            strokeWeight(4);
            ellipse(eartyx+groundx,eartyy+groundy,400,400);
           noStroke();
             fill(255, 174, 0,200);
            ellipse(eartyx+groundx,eartyy+groundy,50+random(-150,150),50+random(-150,150));
             fill(130, 130, 130,180);
            ellipse(eartyx+groundx,eartyy+groundy,50+random(-150,150),50+random(-150,150));
            for(var i =0;i<5;i++){
                 fill(255, 200, 0,100);
            ellipse(eartyx+groundx+random(-40,40),eartyy+groundy+random(-40,40),50+random(-40,40),50+random(-40,40));
                fill(77, 77, 77);
            ellipse(eartyx+groundx+random(-200,200),eartyy+groundy+random(-200,200),4+random(-3,5),4+random(-3,5));
            }
            
        }
        if(eartyTime<=0&&eartyTime>=-6){
              for(var i =0;i<5;i++){
                 fill(133, 103, 40,100);
            ellipse(eartyx+groundx+random(-40,40),eartyy+groundy+random(-40,40),50+random(-40,40),50+random(-40,40));
             fill(133, 103, 40,100);
            ellipse(eartyx+groundx+random(-40,40),eartyy+groundy+random(-40,40),50+random(-40,40),50+random(-40,40));
             fill(133, 103, 40,100);
            ellipse(eartyx+groundx+random(-80,80),eartyy+groundy+random(-80,80),50+random(-40,40),50+random(-40,40));
            
             fill(255, 234, 0,180);
            ellipse(eartyx+groundx+random(-20,20),eartyy+groundy+random(-20,20),30+random(-20,20),30+random(-20,20));
            
                fill(77, 77, 77);
            ellipse(eartyx+groundx+random(-400,400),eartyy+groundy+random(-400,400),4+random(-3,5),4+random(-3,5));}
            
           noStroke();
            
        }
         if(eartyTime<=500&&eartyTime>=0){
              for(var i =0;i<5;i++){
              
             fill(255, 234, 0,180);
            ellipse(eartyx+groundx+random(-10,10),eartyy+groundy+random(-10,10),10+random(-10,5),10+random(-10,5));
   
                  
                  
              }
            
           noStroke();
            
        }
        if(eartyTime>=0&&eartyTime<=1000){
            for(var i=0;i<5;i++){
                  fill(232, 232, 232,80);
                  ellipse(eartyx+groundx,eartyy+groundy,random(-20,20),random(-20,20));
            }
        }
        }
        
        if(decat===true){
            textSize(20);
            text(eartyTime,10,185);
        }
        
    }
                  //damage
                  if(eartyTime<-9){
                    for(var i =50;i<50*men+1;i+=50){
                        
                        if(dist(eartyx,eartyy, friend[1+i], friend[2+i])<100&&friend[0+i]>0){
                        friend[3+i]-=random(0,120);
                       friend[26+i]=3;
                       friend[27+i]="      Artillery";
                  }
                  
                  if(dist(eartyx,eartyy, friend[1+i], friend[2+i])<25&&friend[0+i]>0){
                        friend[3+i]-=99999;
                       friend[26+i]=4;
                        friend[27+i]="      Artillery";
                  }
                        
                    }
                  }
                }}
                
        //ded
               for(var i =50;i<50*men+1;i+=50){
                translate(enemy[11+i]+groundx,enemy[12+i]+groundy);
    rotate(enemy[25+i]);    
noStroke();
  if(enemy[11+i]+groundx>-50&&enemy[12+i]+groundy>-50&&enemy[11+i]+groundx<650&&enemy[12+i]+groundy<650){
   image(ededImg,-20,-20);

if(enemy[34+i]===2){

   image(dedHatImg,-20,-20);

}
if(enemy[34+i]===3){

   image(dedGrenHatImg,-20,-20);

}
if(enemy[34+i]===4){
image(dedJagHatImg,-20,-20);
}}

resetMatrix();
                   
            translate(friend[11+i]+groundx,friend[12+i]+groundy);
    rotate(friend[23+i]);
    if(friend[11+i]+groundx>-50&&friend[12+i]+groundy>-50&&friend[11+i]+groundx<650&&friend[12+i]+groundy<650){
    image(fdedImg,-20,-20);

if(friend[34+i]===2){
image(dedHatImg,-20,-20);
}
if(friend[34+i]===3){
image(dedGrenHatImg,-20,-20);
}
if(friend[34+i]===4){
image(dedJagHatImg,-20,-20);
}}
resetMatrix();}
   
        //player
        {
            { 
                if(railShoot===true&&playerWeapon===3){
              translate(prx+groundx,pry+groundy);       
              
                   fill(0, 196, 255);
              ellipse(0,0,20,20);
                  fill(255, 0, 221,140);
               ellipse(random(-40,40),random(-40,40),10,10);
                  ellipse(random(-20,20),random(-20,20),10,10);
                  
                     fill(0, 255, 26,200);
               ellipse(random(-40,40),random(-40,40),10,10);
                  ellipse(random(-20,20),random(-20,20),10,10);
              
                 fill(0, 208, 255,140);
               ellipse(random(-40,40),random(-40,40),10,10);
                  ellipse(random(-20,20),random(-20,20),10,10);
                  ellipse(random(-40,40),random(-40,40),10,10);
                  ellipse(random(-20,20),random(-20,20),10,10);
                  ellipse(random(-40,40),random(-40,40),10,10);
                  ellipse(random(-20,20),random(-20,20),10,10);
              
              resetMatrix();
                }
                    if(railShoot===true&&playerWeapon===4){
              translate(prx+groundx,pry+groundy);       
              
                   fill(161, 161, 161);
              ellipse(0,0,15,15);
                  fill(255, 0, 21,100);
               ellipse(random(-10,10),random(-10,10),10,10);
                  ellipse(random(-10,10),random(-10,10),10,10);
                  
                     fill(255, 255, 0,150);
               ellipse(random(-10,10),random(-10,10),10,10);
                  ellipse(random(-10,10),random(-10,10),10,10);
              
                 fill(255, 191, 0,100);
               ellipse(random(-15,20),random(-15,15),10,10);
                  ellipse(random(-10,10),random(-10,10),10,10);
                  ellipse(random(-15,15),random(-15,15),10,10);
                  ellipse(random(-10,10),random(-10,10),10,10);
                  ellipse(random(-15,15),random(-15,15),10,10);
                  ellipse(random(-10,10),random(-10,10),10,10);
              
              resetMatrix();
                }
                        //weaponSelect
 if(playerWeapon===3){reload=100;}
  if(playerWeapon===4){reload=20;}
 if(playerWeapon===2){reload=1;
     if(mouseIsPressed){
         autoLoad++;
     }
 }
       
                resetMatrix();
               
            if(mouseIsPressed!==true||loading<reload){
        translate(width/2, height/2);
   var a = atan2(mouseY-height/2, mouseX-width/2);
    rotate(a);
      noStroke(); 
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);

//muzzelflash
if(loading<reload*0.01){
    smoke.time=0;
   smoke.x=300-groundx;smoke.y=300-groundy;
    for(var i =0;i<10;i++){
          fill(107, 107, 107,30);
    ellipse(random(0,80)+70,random(10,15),10,10);
      fill(224, 224, 224,40);
         ellipse(random(0,80)+70,random(10,15),30,10);
         fill(219, 166, 33,40);
         ellipse(random(0,30)+70,random(10,15),30,10);
         
          fill(224, 224, 224,20);
    ellipse(random(0,80)+80,random(10,15),30,30);
    }
    
     //weapon
      fill(181, 166, 31);
     ellipse(10,9,9,9);
      ellipse(24,6,9,9);
fill(148, 127, 57);
rect(-16,9,60,6,3);
fill(181, 181, 181);
rect(4,10,54,4,3);

rotate(50);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
}
  if(playerWeapon===1||playerWeapon===3){
//animation 1
if(loading>reload*0.01&&loading<reload*0.18){
    
     //weapon
     rotate(-50);
     fill(181, 166, 31);
     ellipse(20,10,8,8);
fill(148, 127, 57);
rect(-20,9,60,6,3);
fill(181, 181, 181);
rect(0,10,54,4,3);
fill(181, 166, 31);
ellipse(0,14,8,8);


rotate(50);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 

//animation 2
if(loading>reload*0.179&&loading<reload*0.21){
    
     //weapon
     rotate(-70);
     fill(181, 166, 31);
ellipse(16,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(181, 166, 31);
ellipse(0,14,5,5);

rotate(70);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 
//cleaning

//animation 11
if(loading>reload*0.209&&loading<reload*0.24){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(41,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(22,11,45,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);

rotate(70);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 

//animation 3
if(loading>reload*0.239&&loading<reload*0.3){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(25,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(15,11,18,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);

rotate(70);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 

//animation 4
if(loading>reload*0.299&&loading<reload*0.34){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(17,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(15,11,8,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);

rotate(70);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 

//animation 5
if(loading>reload*0.34&&loading<reload*0.4){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(25,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(15,11,18,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);

rotate(70);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 

//animation 6
if(loading>reload*0.399&&loading<reload*0.44){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(17,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(15,11,8,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);

rotate(70);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 

//animation 7
if(loading>reload*0.439&&loading<reload*0.5){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(25,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(15,11,18,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);

rotate(70);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 

//animation 8
if(loading>reload*0.499&&loading<reload*0.54){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(17,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(15,11,8,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);

rotate(70);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 

//animation 9
if(loading>reload*0.539&&loading<reload*0.56){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(25,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(15,11,18,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);

rotate(70);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 

//animation 10
if(loading>reload*0.56&&loading<reload*0.6){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(17,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(15,11,8,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);

rotate(70);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 

//animation 9
if(loading>reload*0.599&&loading<reload*0.64){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(25,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(15,11,18,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);

rotate(70);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 
//

//animation 11
if(loading>reload*0.64&&loading<reload*0.7){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(41,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(94, 94, 94);
rect(22,11,45,2,3);
fill(181, 166, 31);
ellipse(0,14,5,5);

rotate(70);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 

//animation 12
if(loading>reload*0.699&&loading<reload*0.8){
    
     //weapon
     rotate(-70);
      fill(181, 166, 31);
ellipse(18,11,7,7);
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-1,10,18,4,3);
fill(59, 59, 59);
ellipse(16,12,3,4);
fill(181, 166, 31);
ellipse(0,14,5,5);

rotate(70);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
} 

//animation 13
if(loading>reload*0.799&&loading<reload*1){
    
     //weapon
     rotate(-50);
     fill(181, 166, 31);
     ellipse(20,10,8,8);
fill(148, 127, 57);
rect(-20,9,60,6,3);
fill(181, 181, 181);
rect(0,10,54,4,3);
fill(181, 166, 31);
ellipse(0,14,8,8);


rotate(50);
fill(62, 80, 199);
ellipse(0,0,20,30);
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(6,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    resetMatrix();
}  
}
resetMatrix();
}

 }

//weapon
if(loading>reload){
    if(mouseIsPressed){
        translate(width/2, height/2);
   var a = atan2(mouseY-height/2, mouseX-width/2);
    rotate(a);
      noStroke(); 
      //weapon
        fill(181, 166, 31);
     ellipse(10,9,9,9);
      ellipse(24,6,9,9);
fill(148, 127, 57);
rect(-6,6,60,6,3);
fill(181, 181, 181);
rect(14,7,54,4,3);

resetMatrix();
 translate(width/2, height/2);
   var a = atan2(mouseY-height/2, mouseX-width/2);
    rotate(a+50);
      noStroke(); 
    fill(62, 80, 199);
ellipse(0,0,20,30);
resetMatrix();
 translate(width/2, height/2);
   var a = atan2(mouseY-height/2, mouseX-width/2);
    rotate(a+32);
      noStroke(); 
fill(181, 166, 31);
ellipse(0,0,20,20);

strokeWeight(3);
stroke(17, 0, 255);
point(7,3);
point(6,-3);
noStroke();

fill(91, 111, 227);
ellipse(-3,0,17,20);
fill(74, 92, 191);
ellipse(-3,0,16,16);
    }
    if(clicked&&mouseY>30&&playerWeapon===1){musketSound();loading=-10;}
        if(clicked&&mouseY>30&&playerWeapon===3){railSound();loading=-10;prx=300-groundx;pry=300-groundy;railShoot=true;tx=mouseX;ty=mouseY;}
        if(clicked&&mouseY>30&&playerWeapon===4){grenSound();loading=-10;prx=300-groundx;pry=300-groundy;railShoot=true;tx=mouseX;ty=mouseY;}
    if(autoLoad>0&&mouseY>30&&playerWeapon===2){autoSound();loading=-2.5;autoLoad=0;}
    if(mouseIsPressed!==true){
        translate(width/2, height/2);
   var a = atan2(mouseY-height/2, mouseX-width/2);
    rotate(a);
      noStroke(); 
fill(181, 166, 31);
ellipse(12,12,8,8);    
fill(148, 127, 57);
rect(-6,9,20,6,3);
fill(181, 181, 181);
rect(-12,10,24,3,1);}
}
if(shop[22]===0){
if(loading<reload){speed=0.5;}
if(loading>reload){speed=msp;
    if(mouseIsPressed){speed=1;}}}
    if(shop[22]>0){
speed=msp*1.2;
    if(mouseIsPressed){speed=1.2;}}

smoke.time++;
{
if(smoke.time<100){
    fill(237, 237, 237,10);
    ellipse(random(270,330),random(270,330),50,50);
}
if(smoke.time<65){
    fill(237, 237, 237,10);
      for(var i =0;i<6;i++){
    ellipse(random(270,330),random(270,330),50,50);}
}
if(smoke.time<30){
    fill(237, 237, 237,10);
    for(var i =0;i<6;i++){
    ellipse(random(270,330),random(270,330),50,50);}
   
}
}
resetMatrix();
//movement
{    //movement
    if ( keys[87] && !keys[68] && !keys[65]&&!keys[83]) {
         psp=speed;
        
        groundy=groundy+psp;  
  
}

if (  keys[83]&& !keys[68] && !keys[65]&& !keys[87]) {
      psp=speed;   groundy=groundy-psp;  
         
      
    }
    if (  keys[68]&& !keys[65]&& !keys[87]&& !keys[83]) {
  psp=speed;  groundx=groundx-psp;  
     
  }
    if ( keys[65]&&!keys[68]&& !keys[87]&& !keys[83]) {
       psp=speed;     groundx=groundx+psp; 
        
}
 
 
 
 
 //two keys
 
 if (  keys[83] && keys[68]&& !keys[65] ) {
   psp=  speed/2;
        groundy=groundy-psp; 
        groundx=groundx-psp; 
    }
    
    
     if (  keys[83] && keys[65]) {
     psp=  speed/2;
        groundy=groundy-psp; 
        groundx=groundx+psp;
    }
    
     if (  keys[87] && keys[65]) {
      psp=  speed/2;
        groundy=groundy+psp;
        groundx=groundx+psp;
    }
    
     if ( keys[87] && keys[68]&& !keys[65]) {
      psp=  speed/2;
        groundy=groundy+psp;
        groundx=groundx-psp;
    }
}
            
        }
        loading++;
        holdPosT++;
               //friendly troops
       {
        firstSpawn--;
        flag[4]=0;
         flag[14]=0;
         flag[24]=0;
         flag[34]=0;
                  if(firstSpawn>0){
         for(var i =50;i<50*men+1;i+=50){
                friend[11+i]=10000;
                  friend[12+i]=10000;
                   enemy[11+i]=10000;
                  enemy[12+i]=10000;
                loading=1000;
                friend[5+i]=700;
                   enemy[10+i]=1000;
                enemy[5+i]=700;
                   friend[7+i]=100;
                   friend[4+i]=80;
                     flag[1]=1000;
                     flag[11]=-1000;
                     flag[21]=0;
                     flag[31]=0;
                     flag[3]=100;
                     flag[13]=100;
                     flag[23]=50;
                     flag[33]=50;
            }
            
             
         }
         
        for(var i =50;i<50*men+1;i+=50){
            
                       if(friend[0+i]>0){
            if(firstSpawn<-1){
            for(var j =50;j<50*men+1;j+=50){
                
            //friendly troop hitbox
            {
                  

               if(friend[0+j]>0){
//top of us
if(friend[1+j]>friend[1+i]+-20&&friend[2+j]>friend[2+i]-20&&friend[1+j]<friend[1+i]+20&&friend[2+j]<friend[2+i]){
friend[2+i]=friend[2+i]+friend[6+i]*2;
friend[2+j]=friend[2+j]-friend[6+j]*2;
}
 
 //below us
if(friend[1+j]>friend[1+i]-20&&friend[2+j]>friend[2+i]&&friend[1+j]<friend[1+i]+20&&friend[2+j]<friend[2+i]+20){
friend[2+i]=friend[2+i]-friend[6+i]*2;
friend[2+j]=friend[2+j]+friend[6+j]*2;
}
 
  //left of us
if(friend[1+j]>friend[1+i]-20&&friend[2+j]>friend[2+i]-20&&friend[1+j]<friend[1+i]&&friend[2+j]<friend[2+i]+20){
friend[1+i]=friend[1+i]+friend[6+i]*2;
friend[1+j]=friend[1+j]-friend[6+j]*2;
}
 
   //right of us
if(friend[1+j]>friend[1+i]&&friend[2+j]>friend[2+i]-20&&friend[1+j]<friend[1+i]+20&&friend[2+j]<friend[2+i]+20){
friend[1+i]=friend[1+i]-friend[6+i]*2;
friend[1+j]=friend[1+j]+friend[6+j]*2;
}}}}
}
//friendy hitbox
            {
             //top of us
if(px>friend[1+i]+groundx-20&&py>friend[2+i]-20+groundy&&px<friend[1+i]+20+groundx&&py<friend[2+i]+groundy){
 friend[2+i]=friend[2+i]+friend[6+i]*6;

}
 
 //below us
if(px>friend[1+i]+groundx-20&&py>friend[2+i]+groundy&&px<friend[1+i]+20+groundx&&py<friend[2+i]+20+groundy){
 friend[2+i]=friend[2+i]-friend[6+i]*6;}
 
  //left of us
if(px>friend[1+i]+groundx-20&&py>friend[2+i]-20+groundy&&px<friend[1+i]+groundx&&py<friend[2+i]+20+groundy){
 friend[1+i]=friend[1+i]+friend[6+i]*6;}
 
   //right of us
if(px>friend[1+i]+groundx&&py>friend[2+i]-20+groundy&&px<friend[1+i]+20+groundx&&py<friend[2+i]+20+groundy){
 friend[1+i]=friend[1+i]-friend[6+i]*6;}
            }
               //cap points
            {
            if(dist(friend[1+i]+groundx,friend[2+i]+groundy,100+groundx,300+groundy)<200){flag[4]=1;}
             if(dist(friend[1+i]+groundx,friend[2+i]+groundy,100+groundx,-3650+groundy)<200){flag[14]=1;}
              if(dist(friend[1+i]+groundx,friend[2+i]+groundy,-900+groundx,-1850+groundy)<200){flag[24]=1;}
               if(dist(friend[1+i]+groundx,friend[2+i]+groundy,1100+groundx,-1850+groundy)<200){flag[34]=1;}
            }
            
//orders
{
            if(order===1){friend[14+i]=1;}
             if(order===2){friend[14+i]=2;}
             if(order===3){friend[14+i]=3;}
              if(order===4){friend[14+i]=4;}
               if(order===5){friend[14+i]=5;}
              // if enemy is close
               //friend[21+i]=false;
               
               if(friend[32+i]!==2){
               if(friend[14+i]===1){
                    
                    if(friend[1+i]+groundx>100&&friend[1+i]+groundx<500&&friend[2+i]+groundy>100&&friend[2+i]+groundy<500){
                      if(friend[1+i]+groundx<200){friend[1+i]+=2;friend[13+i]=0;}
                    if(friend[1+i]+groundx>400){friend[1+i]-=2;friend[13+i]=180;}
                    if(friend[2+i]+groundy<200){friend[2+i]+=2;friend[13+i]=90;}
                    if(friend[2+i]+groundy>400){friend[2+i]-=2;friend[13+i]=270;}
                    }
                    else{
                         if(friend[1+i]+groundx<200){friend[1+i]+=friend[6+i]*2;friend[13+i]=0;}
                    if(friend[1+i]+groundx>400){friend[1+i]-=friend[6+i]*2;friend[13+i]=180;}
                    if(friend[2+i]+groundy<200){friend[2+i]+=friend[6+i]*2;friend[13+i]=90;}
                    if(friend[2+i]+groundy>400){friend[2+i]-=friend[6+i]*2;friend[13+i]=270;}
                    }
               }
               
                if(friend[14+i]===2){
                    if(dir===1){
                    if(friend[1+i]+groundx>0&&friend[1+i]+groundx<600&&friend[2+i]+groundy>200&&friend[2+i]+groundy<400){
                  if(friend[1+i]+groundx<0){friend[1+i]+=friend[6+i]*3;friend[13+i]=0;}
                    if(friend[1+i]+groundx>600){friend[1+i]-=friend[6+i]*3;friend[13+i]=180;}
                    if(friend[2+i]+groundy<280){friend[2+i]+=friend[6+i]*3;friend[13+i]=90;}
                    if(friend[2+i]+groundy>320){friend[2+i]-=friend[6+i]*3;friend[13+i]=-90;}}
                    else{
                        if(friend[1+i]+groundx<0){friend[1+i]+=friend[6+i]*2;friend[13+i]=0;}
                    if(friend[1+i]+groundx>600){friend[1+i]-=friend[6+i]*2;friend[13+i]=180;}
                    if(friend[2+i]+groundy<280){friend[2+i]+=friend[6+i]*2;friend[13+i]=90;}
                    if(friend[2+i]+groundy>320){friend[2+i]-=friend[6+i]*2;friend[13+i]=-90;}
                    }}
                    
                    if(dir===2){
                       if(friend[1+i]+groundx>200&&friend[1+i]+groundx<400&&friend[2+i]+groundy>0&&friend[2+i]+groundy<600){
                  if(friend[1+i]+groundx<280){friend[1+i]+=friend[6+i]*3;friend[13+i]=0;}
                    if(friend[1+i]+groundx>320){friend[1+i]-=friend[6+i]*3;friend[13+i]=180;}
                    if(friend[2+i]+groundy<0){friend[2+i]+=friend[6+i]*3;friend[13+i]=90;}
                    if(friend[2+i]+groundy>600){friend[2+i]-=friend[6+i]*3;friend[13+i]=-90;}}
                    else{
                        if(friend[1+i]+groundx<280){friend[1+i]+=friend[6+i]*2;friend[13+i]=0;}
                    if(friend[1+i]+groundx>320){friend[1+i]-=friend[6+i]*2;friend[13+i]=180;}
                    if(friend[2+i]+groundy<0){friend[2+i]+=friend[6+i]*2;friend[13+i]=90;}
                    if(friend[2+i]+groundy>600){friend[2+i]-=friend[6+i]*2;friend[13+i]=-90;}
                    }
                    }
                    
               }
               }
               if(friend[14+i]===3||friend[32+i]===2){
                   
            if(holdPosT<2){friend[19+i]=friend[1+i];friend[20+i]=friend[2+i];}
                   if(friend[1+i]<friend[19+i]-1){friend[1+i]+=friend[6+i]*0.8;}
                    if(friend[1+i]>friend[19+i]+1){friend[1+i]-=friend[6+i]*0.8;}
                    if(friend[2+i]<friend[20+i]-1){friend[2+i]+=friend[6+i]*0.8;}
                    if(friend[2+i]>friend[20+i]+1){friend[2+i]-=friend[6+i]*0.8;}
                    }
               
            }
         
            //fireing
            {
                 
                //speed
                
                
            if(friend[10+i]<friend[5+i]){friend[6+i]=friendsp*0.15;}
            
                if(friend[18+i]===true){friend[6+i]=friendsp*0.2;}
                
                   if(friend[10+i]>friend[5+i]&&friend[18+i]===false){friend[6+i]=friendsp;}  
                
                
                           if(friend[32+i]===3){
            if(friend[10+i]<friend[5+i]){friend[6+i]=friendsp*0.2;}
            
                if(friend[18+i]===true){friend[6+i]=friendsp*0.25;}
                
                   if(friend[10+i]>friend[5+i]&&friend[18+i]===false){friend[6+i]=friendsp*1.4;}  
                }
            
            {
                     //aimed
                friend[18+i]=false;
                    if(fire===2){
                if(mouseIsPressed&&friend[10+i]>friend[5+i]){  
                    friend[18+i]=true;
                }
                    }
                //loading
                if(friend[28+i]===false&&fire!==3){
            friend[10+i]++;}
            //can shoot 
            if(friend[10+i]>friend[5+i]){friend[17+i]=true;}
            
              if(friend[10+i]>-25&&friend[10+i]<-20&&friend[28+i]===false){volleySound();
                  friend[10+i]=-10; 
   }
   //melee
   friend[30+i]+=friend[31+i];
   
                 friend[22+i]=false;
                   friend[21+i]=false;
                      friend[28+i]=false;
                        if(fire===3){friend[6+i]=friendsp*2;friend[28+i]=true;
                        if(friend[30+i]>50){friend[30+i]=50;}}
                        
                for(var j =50;j<50*men+1;j+=50){
                    
                    if(enemy[0+j]>0){
                if(dist(friend[1+i],friend[2+i],enemy[1+j],enemy[2+j])<300+random(-20,20)){friend[22+i]=true;friend[21+i]=true;  }
                
                 if(friend[32+i]===4&&dist(friend[1+i],friend[2+i],enemy[1+j],enemy[2+j])<350+random(-20,20)){friend[22+i]=true;friend[21+i]=true;  }
                    }
             
                   if(friend[22+i]===true&&enemy[0+j]>0){
                       
                       //melee
                       if(dist(enemy[1+j],enemy[2+j], friend[1+i], friend[2+i])<40&&enemy[3+j]>0){
                           friend[28+i]=true;
                           if(friend[30+i]>=50){
                       enemy[26+j]=2;
                       cutSound();
                        enemy[3+j]-=friend[29+i]+random(-30,30);
                                               if(friend[32+i]===1){
                        enemy[27+j]="Line Infantry";
                          if(enemy[3+j]<0){  infk++;}
                       }
                         if(friend[32+i]===2){
                        enemy[27+j]="        Guard";
                            if(enemy[3+j]<0){  guardk++;}
                         }
                         if(friend[32+i]===3){
                        enemy[27+j]="    Grenadier";
                            if(enemy[3+j]<0){  grenk++;}
                         }
                         if(friend[32+i]===4){
                        enemy[27+j]="     Jäger   ";
                            if(enemy[3+j]<0){  jagk++;}
                         }
                      friend[30+i]=random(-50,0);
                    friend[8+i]=enemy[1+j];
     friend[9+i]=enemy[2+j];}
                  }
                       
                     
                //firing
 
                 if( friend[10+i]>=100){  
                 friend[8+i]=enemy[1+j];
     friend[9+i]=enemy[2+j];   }
     

                  if(clicked&&friend[17+i]===true&&dist(enemy[1+j],enemy[2+j], friend[1+i], friend[2+i])<300&&fire===2&&enemy[3+j]>0&&friend[28+i]===false||clicked&&friend[17+i]===true&&dist(enemy[1+j],enemy[2+j], friend[1+i], friend[2+i])<350+random(-50,0)&&fire===2&&enemy[3+j]>0&&friend[28+i]===false&&friend[32+i]===4){
                      enemy[26+j]=1;
                       enemy[3+j]-=friend[4+i]+random(-30,30);
                                              if(friend[32+i]===1){
                        enemy[27+j]="Line Infantry";
                          if(enemy[3+j]<0){  infk++;}
                       }
                         if(friend[32+i]===2){
                        enemy[27+j]="        Guard";
                            if(enemy[3+j]<0){  guardk++;}
                         }
                         if(friend[32+i]===3){
                        enemy[27+j]="    Grenadier";
                            if(enemy[3+j]<0){  grenk++;}
                         }
                         if(friend[32+i]===4){
                        enemy[27+j]="     Jäger   ";
                            if(enemy[3+j]<0){  jagk++;}
                         }
                      friend[10+i]=random(-45,-30);
                    friend[8+i]=enemy[1+j];
     friend[9+i]=enemy[2+j];
     friend[17+i]=false;
                  }
                  
                   if(friend[17+i]===true&&dist(enemy[1+j],enemy[2+j], friend[1+i], friend[2+i])<300&&fire===1&&enemy[3+j]>0&&friend[28+i]===false||friend[17+i]===true&&dist(enemy[1+j],enemy[2+j], friend[1+i], friend[2+i])<300&&enemy[3+j]>0&&friend[32+i]===2&&friend[28+i]===false||friend[17+i]===true&&dist(enemy[1+j],enemy[2+j], friend[1+i], friend[2+i])<350+random(-50,0)&&fire===1&&enemy[3+j]>0&&friend[28+i]===false&&friend[32+i]===4){
                       enemy[26+j]=1;
                        enemy[3+j]-=friend[4+i]+random(-30,30);
                                             if(friend[32+i]===1){
                        enemy[27+j]="Line Infantry";
                          if(enemy[3+j]<0){  infk++;}
                       }
                         if(friend[32+i]===2){
                        enemy[27+j]="        Guard";
                            if(enemy[3+j]<0){  guardk++;}
                         }
                         if(friend[32+i]===3){
                        enemy[27+j]="    Grenadier";
                            if(enemy[3+j]<0){  grenk++;}
                         }
                         if(friend[32+i]===4){
                        enemy[27+j]="     Jäger   ";
                            if(enemy[3+j]<0){  jagk++;}
                         }
                      friend[10+i]=random(-45,-30);
                    friend[8+i]=enemy[1+j];
     friend[9+i]=enemy[2+j];
        friend[17+i]=false;
                  }
                   }}
            
            }
        }
      if(friend[1+i]+groundx>-100&&friend[2+i]+groundy>-100&&friend[1+i]+groundx<700&&friend[2+i]+groundy<700){
             friendly(friend[1+i]+groundx,friend[2+i]+groundy,friend[5+i],friend[10+i],friend[18+i],friend[8+i],friend[9+i],friend[21+i],friend[13+i],friend[30+i],friend[32+i]);
                 
                       }}
        }
        
    }
                 //enemy troops
       {
           
         
           //main ai
           {
           ft++;
           if(ft>1800+random(-300,300)){
               ft=0;fireMode=random(0,3);
           }
           if(fireMode<2){
              fireMode=0;
           }
           if(fireMode>2){
             fireMode=1;
           }
           
           if(firstSpawn>0){
               flagTime=200;

           }
         
            dectimer++;
            //distances
             bases[1]=dist(enemyx,enemyy,100,300);
             bases[3]=dist(enemyx,enemyy,100,-3650);
             bases[5]=dist(enemyx,enemyy,-900,-1850);
             bases[7]=dist(enemyx,enemyy,1100,-1850);
             if(flag[0]===1){
                 bases[1]=99999;
             }
              if(flag[10]===1){
                 bases[3]=99999;
             }
              if(flag[20]<2){
                 bases[5]=99999;
             }
              if(flag[30]<2){
                 bases[7]=99999;
             }
             
             for(var i=0; i<8;i+=2){
                 if(bases[1+i]<=bases[1]&&bases[1+i]<=bases[3]&&bases[1+i]<=bases[5]&&bases[1+i]<=bases[7]){
                     edistbase=bases[2+i];
                 }
             }
             if(decat){
                 text(edistbase,10,245);
             }
             
             //guards
             if(etroops>=20&&mode===1){
             for(var i =50;i<50*men+1;i+=50){
                  if(flag[6]<10&&flag[0]===2||flag[16]<10&&flag[10]===2||flag[26]<5&&flag[20]===2||flag[36]<5&&flag[30]===2&&etroops>=20){
            if(enemy[0+i]<1&&round(emonie)>=eunitPrice&&etroops<men){
                         
                         eerecruit=true;
                           ran=random(0,4);
                          if(ran<1&&flag[0]===2&&flag[6]<10&&eerecruit===true){
                              enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice;erecruit=0; enemy[10+i]=1000;
                        enemy[30+i]=300;
                         enemy[31+i]=1;
                         enemy[32+i]=2;
                              ett++;enemy[0+i]=1;
                          enemy[1+i]=random(50,150);
                          enemy[2+i]=random(250,350);
                            enemy[19+i]=100+random(-200,200);
                          enemy[20+i]=300+random(-200,200);
                              flag[6]++;
                              enemy[33+i]=1;
                             eguardt++;
                          }
                          
                          if(ran<2&&ran>1&&flag[10]>1&&flag[16]<10&&eerecruit===true){
                              enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice;erecruit=0; enemy[10+i]=1000;
                        enemy[30+i]=300;
                         enemy[31+i]=1;
                         enemy[32+i]=2;
                              ett++;enemy[0+i]=1;
                          enemy[1+i]=random(-50,50)+100;
                          enemy[2+i]=random(-50,50)-3650;
                           enemy[19+i]=random(-200,200)+100;
                          enemy[20+i]=random(-200,200)-3650;
                                flag[16]++;
                                enemy[33+i]=2;
                                 eguardt++;
                               }
                          
                           if(ran<3&&ran>2&&flag[26]<5&&flag[20]===2&&flag[26]<5&&eerecruit===true){
                               enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice;erecruit=0; enemy[10+i]=1000;
                        enemy[30+i]=300;
                         enemy[31+i]=1;
                         enemy[32+i]=2;
                               ett++;enemy[0+i]=1;
                          enemy[1+i]=random(-50,50)-900;
                          enemy[2+i]=random(-50,50)-1850;
                         enemy[19+i]=random(-200,200)-900;
                          enemy[20+i]=random(-200,200)-1850;
                                 flag[26]++;
                                   enemy[33+i]=3;
                                    eguardt++;
                                 }
                          
                          if(ran<4&&ran>3&&flag[36]<5&&flag[30]===2&&flag[36]<5&&eerecruit===true){
                              enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice;erecruit=0; enemy[10+i]=1000;
                        enemy[30+i]=300;
                         enemy[31+i]=1;
                         enemy[32+i]=2;
                              ett++;enemy[0+i]=1;
                          enemy[1+i]=random(-50,50)+1100;
                          enemy[2+i]=random(-50,50)-1850;
                          enemy[19+i]=random(-200,200)+1100;
                          enemy[20+i]=random(-200,200)-1850;
                                flag[36]++;
                                   enemy[33+i]=4;
                                    eguardt++;
                                 }
                         
            }}}}
            
            //recruit
            if(eincome<60||etroops<10+random(-1000,10)){
                ran=random(0,3);
                eranr=true;
                 for(var i =0;i<30;i++){
                //infantry
                if(ran<1){
                for(var i =50;i<50*men+1;i+=50){
            if(enemy[0+i]<1&&round(emonie)>=eunitPrice&&etroops<men&&eranr===true){ett++;enemy[0+i]=1;enemy[1+i]=random(50,150);enemy[2+i]=random(-3350,-3150);enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice;erecruit=0; enemy[10+i]=1000;   eranr=false;
                        enemy[30+i]=300;
                         enemy[31+i]=1;
                         enemy[32+i]=1;
                         einft++;
                          //nearest base
                          if(edistbase===1){
                          enemy[1+i]=random(50,150);
                          enemy[2+i]=random(250,350);}
                          
                          if(edistbase===2){
                          enemy[1+i]=random(-50,50)+100;
                          enemy[2+i]=random(-50,50)-3650;}
                          
                           if(edistbase===3){
                          enemy[1+i]=random(-50,50)-900;
                          enemy[2+i]=random(-50,50)-1850;}
                          
                          if(edistbase===4){
                          enemy[1+i]=random(-50,50)+1100;
                          enemy[2+i]=random(-50,50)-1850;}
                         
                         
            }}}
            //grenadiers
             if(ran>1&&ran<2&&eshop[8]>0){
                 for(var i =50;i<50*men+1;i+=50){
            if(enemy[0+i]<1&&round(emonie)>=eunitPrice*1.25&&etroops<men&&eranr===true){ett++;enemy[0+i]=1;enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice*1.25;erecruit=0; enemy[10+i]=1000;      eranr=false;
                        enemy[30+i]=300;
                         enemy[31+i]=2;
                         enemy[32+i]=3;
                         egrent++;
                          //nearest base
                          if(edistbase===1){
                          enemy[1+i]=random(50,150);
                          enemy[2+i]=random(250,350);}
                          
                          if(edistbase===2){
                          enemy[1+i]=random(-50,50)+100;
                          enemy[2+i]=random(-50,50)-3650;}
                          
                           if(edistbase===3){
                          enemy[1+i]=random(-50,50)-900;
                          enemy[2+i]=random(-50,50)-1850;}
                          
                          if(edistbase===4){
                          enemy[1+i]=random(-50,50)+1100;
                          enemy[2+i]=random(-50,50)-1850;}
                         
                         
            }}}
             //Jaegers
             if(ran>2&&eshop[10]>0){
                 for(var i =50;i<50*men+1;i+=50){
            if(enemy[0+i]<1&&round(emonie)>=eunitPrice*1.25&&etroops<men&&eranr===true){ett++;enemy[0+i]=1;enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice*1.25;erecruit=0; enemy[10+i]=1000;     eranr=false;
                        enemy[30+i]=300;
                         enemy[31+i]=1;
                         enemy[32+i]=4;
                         ejagt++;
                          //nearest base
                          if(edistbase===1){
                          enemy[1+i]=random(50,150);
                          enemy[2+i]=random(250,350);}
                          
                          if(edistbase===2){
                          enemy[1+i]=random(-50,50)+100;
                          enemy[2+i]=random(-50,50)-3650;}
                          
                           if(edistbase===3){
                          enemy[1+i]=random(-50,50)-900;
                          enemy[2+i]=random(-50,50)-1850;}
                          
                          if(edistbase===4){
                          enemy[1+i]=random(-50,50)+1100;
                          enemy[2+i]=random(-50,50)-1850;}
                         
                         
            }}}}
            }
            erecruitTimer++;
            if(erecruitTimer>600+random(-200,100)&&mode===1){
            for(var i=0; i<80+random(-30,100);i++){
            if(eincome<150||etroops<30+random(-10,30)){
                ran=random(0,3);
                //infantry
                if(ran<1){
                for(var i =50;i<50*men+1;i+=50){
            if(enemy[0+i]<1&&round(emonie)>=eunitPrice&&etroops<men){ett++;enemy[0+i]=1;enemy[1+i]=random(50,150);enemy[2+i]=random(-3350,-3150);enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice;erecruit=0; enemy[10+i]=1000;
                        enemy[30+i]=300;
                         enemy[31+i]=1;
                         enemy[32+i]=1;
                         einft++;
                          //nearest base
                          if(edistbase===1){
                          enemy[1+i]=random(50,150);
                          enemy[2+i]=random(250,350);}
                          
                          if(edistbase===2){
                          enemy[1+i]=random(-50,50)+100;
                          enemy[2+i]=random(-50,50)-3650;}
                          
                           if(edistbase===3){
                          enemy[1+i]=random(-50,50)-900;
                          enemy[2+i]=random(-50,50)-1850;}
                          
                          if(edistbase===4){
                          enemy[1+i]=random(-50,50)+1100;
                          enemy[2+i]=random(-50,50)-1850;}
                         
                         
            }}}
            //grenadiers
             if(ran>1&&ran<2&&eshop[8]>0){
                 for(var i =50;i<50*men+1;i+=50){
            if(enemy[0+i]<1&&round(emonie)>=eunitPrice*1.25&&etroops<men){ett++;enemy[0+i]=1;enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice*1.25;erecruit=0; enemy[10+i]=1000;
                        enemy[30+i]=300;
                         enemy[31+i]=2;
                         enemy[32+i]=3;
                         egrent++;
                          //nearest base
                          if(edistbase===1){
                          enemy[1+i]=random(50,150);
                          enemy[2+i]=random(250,350);}
                          
                          if(edistbase===2){
                          enemy[1+i]=random(-50,50)+100;
                          enemy[2+i]=random(-50,50)-3650;}
                          
                           if(edistbase===3){
                          enemy[1+i]=random(-50,50)-900;
                          enemy[2+i]=random(-50,50)-1850;}
                          
                          if(edistbase===4){
                          enemy[1+i]=random(-50,50)+1100;
                          enemy[2+i]=random(-50,50)-1850;}
                         
                         
            }}}
             //Jaegers
             if(ran>2&&eshop[10]>0){
                 for(var i =50;i<50*men+1;i+=50){
            if(enemy[0+i]<1&&round(emonie)>=eunitPrice*1.25&&etroops<men){ett++;enemy[0+i]=1;enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice*1.25;erecruit=0; enemy[10+i]=1000;
                        enemy[30+i]=300;
                         enemy[31+i]=1;
                         enemy[32+i]=4;
                         ejagt++;
                          //nearest base
                          if(edistbase===1){
                          enemy[1+i]=random(50,150);
                          enemy[2+i]=random(250,350);}
                          
                          if(edistbase===2){
                          enemy[1+i]=random(-50,50)+100;
                          enemy[2+i]=random(-50,50)-3650;}
                          
                           if(edistbase===3){
                          enemy[1+i]=random(-50,50)-900;
                          enemy[2+i]=random(-50,50)-1850;}
                          
                          if(edistbase===4){
                          enemy[1+i]=random(-50,50)+1100;
                          enemy[2+i]=random(-50,50)-1850;}
                         
                         
            }}}
            }}erecruitTimer=0;}
            if(dectimer>500+random(-250,250)&&mode===1){
                if(etroops>15+random(-2,10)){
                    ran=random(0,12);
                    //recruit
                    if(ran<5){ 
                        ran=random(0,12);
                        //infantry
                        if(ran<3){
                for(var i =50;i<50*men+1;i+=50){
            if(enemy[0+i]<1&&round(emonie)>=eunitPrice&&etroops<men){ett++;enemy[0+i]=1;enemy[1+i]=random(50,150);enemy[2+i]=random(-3350,-3150);enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice;erecruit=0; enemy[10+i]=1000;
                        enemy[30+i]=300;
                         enemy[31+i]=1;
                         enemy[32+i]=1;
                         einft++;
                          //nearest base
                          if(edistbase===1){
                          enemy[1+i]=random(50,150);
                          enemy[2+i]=random(250,350);}
                          
                          if(edistbase===2){
                          enemy[1+i]=random(-50,50)+100;
                          enemy[2+i]=random(-50,50)-3650;}
                          
                           if(edistbase===3){
                          enemy[1+i]=random(-50,50)-900;
                          enemy[2+i]=random(-50,50)-1850;}
                          
                          if(edistbase===4){
                          enemy[1+i]=random(-50,50)+1100;
                          enemy[2+i]=random(-50,50)-1850;}
                         
                         
            }}}
            
               //grenadiers
             if(ran>3&&ran<6&&eshop[8]>0){
                 for(var i =50;i<50*men+1;i+=50){
            if(enemy[0+i]<1&&round(emonie)>=eunitPrice*1.25&&etroops<men){ett++;enemy[0+i]=1;enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice*1.25;erecruit=0; enemy[10+i]=1000;
                        enemy[30+i]=300;
                         enemy[31+i]=2;
                         enemy[32+i]=3;
                         egrent++;
                          //nearest base
                          if(edistbase===1){
                          enemy[1+i]=random(50,150);
                          enemy[2+i]=random(250,350);}
                          
                          if(edistbase===2){
                          enemy[1+i]=random(-50,50)+100;
                          enemy[2+i]=random(-50,50)-3650;}
                          
                           if(edistbase===3){
                          enemy[1+i]=random(-50,50)-900;
                          enemy[2+i]=random(-50,50)-1850;}
                          
                          if(edistbase===4){
                          enemy[1+i]=random(-50,50)+1100;
                          enemy[2+i]=random(-50,50)-1850;}
                         
                         
            }}}
            
            //Jaegers
             if(ran>6&&ran<9&&eshop[10]>0){
                 for(var i =50;i<50*men+1;i+=50){
            if(enemy[0+i]<1&&round(emonie)>=eunitPrice*1.25&&etroops<men){ett++;enemy[0+i]=1;enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice*1.25;erecruit=0; enemy[10+i]=1000;
                        enemy[30+i]=300;
                         enemy[31+i]=0.8;
                         enemy[32+i]=4;
                         ejagt++;
                          //nearest base
                          if(edistbase===1){
                          enemy[1+i]=random(50,150);
                          enemy[2+i]=random(250,350);}
                          
                          if(edistbase===2){
                          enemy[1+i]=random(-50,50)+100;
                          enemy[2+i]=random(-50,50)-3650;}
                          
                           if(edistbase===3){
                          enemy[1+i]=random(-50,50)-900;
                          enemy[2+i]=random(-50,50)-1850;}
                          
                          if(edistbase===4){
                          enemy[1+i]=random(-50,50)+1100;
                          enemy[2+i]=random(-50,50)-1850;}
                         
                         
            }}}
            
            //guards
             if(ran>9){
                for(var i =50;i<50*men+1;i+=50){
                  
                  if(flag[6]<10&&flag[0]===2||flag[16]<10&&flag[10]===2||flag[26]<5&&flag[20]===2||flag[36]<5&&flag[30]===2){
                    
            if(enemy[0+i]<1&&round(emonie)>=eunitPrice&&etroops<men){ett++;enemy[0+i]=1;enemy[6+i]=enemysp;erecruit=0;enemy[3+i]=10000000;etroops++;emonie-=unitPrice;erecruit=0; enemy[10+i]=1000;
                        enemy[30+i]=300;
                         enemy[31+i]=1;
                         enemy[32+i]=2;
                          if(edistbase===1&&flag[6]<20){
                          enemy[1+i]=random(50,150);
                          enemy[2+i]=random(250,350);
                            enemy[19+i]=100+random(-200,200);
                          enemy[20+i]=300+random(-200,200);
                              flag[6]++;
                              enemy[33+i]=1;
                            eguardt++;
                          }
                          
                          if(edistbase===2&&flag[16]<20){
                          enemy[1+i]=random(-50,50)+100;
                          enemy[2+i]=random(-50,50)-3650;
                           enemy[19+i]=random(-200,200)+100;
                          enemy[20+i]=random(-200,200)-3650;
                                flag[16]++;
                                enemy[33+i]=2;
                                eguardt++;
                                }
                          
                           if(edistbase===3&&flag[26]<10){
                          enemy[1+i]=random(-50,50)-900;
                          enemy[2+i]=random(-50,50)-1850;
                         enemy[19+i]=random(-200,200)-900;
                          enemy[20+i]=random(-200,200)-1850;
                                 flag[26]++;
                                   enemy[33+i]=3;
                                   eguardt++;
                                 }
                          
                          if(edistbase===4&&flag[36]<10){
                          enemy[1+i]=random(-50,50)+1100;
                          enemy[2+i]=random(-50,50)-1850;
                          enemy[19+i]=random(-200,200)+1100;
                          enemy[20+i]=random(-200,200)-1850;
                                flag[36]++;
                                   enemy[33+i]=4;
                                   eguardt++;
                          }
                         
            }}}}
                        
                        
                    }
            //buy
            if(ran>5||etroops>=men-1){
                ebuy=true;
                 for(var i =0;i<40;i+=1){
                     if(ebuy===true){
                     ran=random(0,46);
                     
                     if(ran>0&&ran<1&&emonie>eshop[1]&&eshop[0]<1){
                     emonie-=eshop[1];eshop[0]=1;ebuy=false;}
                     
                     if(ran>1&&ran<2&&emonie>eshop[3]&&eshop[2]<1){
                         emonie-=eshop[3];eshop[2]=1;ebuy=false;
                     }
                     
                     if(ran>2&&ran<3&&emonie>eshop[5]&&eshop[4]<1){
                         emonie-=eshop[5];eshop[4]=1;ebuy=false;
                     }
                     
                     if(ran>3&&ran<4&&emonie>eshop[7]&&eshop[6]<1){
                         emonie-=eshop[7];eshop[6]=1;ebuy=false;
                     }
                     
                     if(ran>20&&ran<28&&emonie>eshop[13]&&eshop[12]<1){
                         emonie-=eshop[13];eshop[12]=1;ebuy=false;
                     }
                     
                     if(ran>28&&ran<34&&emonie>eshop[15]&&eshop[14]<1){
                         emonie-=eshop[15];eshop[14]=1;ebuy=false;
                     }
                     
                     if(ran>34&&ran<38&&emonie>eshop[17]&&eshop[16]<1){
                         emonie-=eshop[17];eshop[16]=1;ebuy=false;
                     }
                     
                     if(ran>38&&ran<42&&emonie>eshop[19]&&eshop[18]<1){
                         emonie-=eshop[19];eshop[18]=1;ebuy=false;
                     }
                        
                     if(ran>42&&ran<46&&emonie>eshop[21]&&eshop[20]<1){
                         emonie-=eshop[21];eshop[20]=1;ebuy=false;
                     }
                     
                     }
                 }
            }
                }
                dectimer=0;
            }
            //buy new troops
            if(etroops>26+random(-10,1000))
            {
                if(emonie>eshop[9]&&eshop[8]<1){
                         emonie-=eshop[9];eshop[8]=1;
                     }
                     
                     if(emonie>eshop[11]&&eshop[10]<1){
                         emonie-=eshop[11];eshop[10]=1;
                     }
                     
            }
           if(decat===true){
               fill(222, 222, 222,100);
               ellipse(enemyx+groundx,enemyy+groundy,100,100);}
               {
                   evolley++;
                    efiretime2--;
                   if(efiretime===1&&efiretime2>0){evolley=0;playSound(getSound("retro/boom2"));}
                   if(efiretime2<0){efiretime=0;}
               if(flagTime>100){
              ran=random(3,10);
              //C
              if(ran>7){enemydec=1;}
              //D
              if(ran>4&&ran<7){enemydec=2;}
              //A
              if(ran>3.5&&ran<4){enemydec=3;}
              //follow army
              if(ran<3.5){enemydec=4;}
              flagTime=-2000+random(-500,500);
               }
               flagTime++;
               if(decat===true){
                   text(flagTime,10,50);
                   text(enemydec,10,70);
                         text(efiretime,10,93);
                         text(evolley,10,115);
               }
               
               if(enemydec===1&&flag[20]!==2){
               enemyx=-900;
               enemyy=-1850;
               }
                if(enemydec===1&&flag[20]===2){
                    flagTime=200;
                }
               if(enemydec===2&&flag[30]!==2){
               enemyx=1100;
               enemyy=-1850;
               }
               if(enemydec===2&&flag[30]===2){
                    flagTime=200;
                }
               if(enemydec===3&&flag[0]!==2){
               enemyx=100;
               enemyy=300;
               }
               if(enemydec===3&&flag[0]===2){
                    flagTime=200;
                }
                 if(flag[10]===1){
                    enemyx=100;
                    enemyy=-3400;
                     enemydec=4;
                }
               if(enemydec===4){
               enemyx=300-groundx;
               enemyy=300-groundy;
               }
               
               }}

       for(var i =50;i<50*men+1;i+=50){
           
           //ai upgrades
           {
           enemy[5+i]=700;
          if(enemy[32+i]===4){
               enemy[5+i]=500;
               if(eshop[2]>0){
               enemy[5+i]=400;
           }
          }
           if(enemy[32+i]===1||enemy[32+i]===2||enemy[32+i]===4){
           if(eshop[4]>0){
               if(difficulty===0){
                 enemy[7+i]=92;
                     }
                     if(difficulty===1){
                 enemy[7+i]=115;
                     }
                     if(difficulty===2){
                 enemy[7+i]=161;
                     }
                     if(difficulty===3){
                 enemy[7+i]=230;
                     }
           }
           
                     if(difficulty===0){
                 enemy[7+i]=80;
                 enemy[4+i]=60;
                     }
                     
                     if(difficulty===1){
                 enemy[7+i]=100;
                 enemy[4+i]=80;
                     }
                     
                     if(difficulty===2){
                 enemy[7+i]=140;
                 enemy[4+i]=95;
                     }
                     
                     if(difficulty===3){
                 enemy[7+i]=200;
                 enemy[4+i]=110;
                     }}
           if(enemy[32+i]===1||enemy[32+i]===2){
           if(eshop[6]>0){
                if(difficulty===0){
                 enemy[29+i]=46;
                     }
                     
                     if(difficulty===1){
                enemy[29+i]=57.5;
                     }
                     
                     if(difficulty===2){
                 enemy[29+i]=69;
                     }
                     
                     if(difficulty===3){
                 enemy[29+i]=97;
                     }}
                     {
                           if(difficulty===0){
                 enemy[29+i]=40;
                     }
                     
                     if(difficulty===1){
                enemy[29+i]=50;
                     }
                     
                     if(difficulty===2){
                 enemy[29+i]=60;
                     }
                     
                     if(difficulty===3){
                 enemy[29+i]=85;
                     }}}
                     if(enemy[32+i]===3){
           if(eshop[4]>0){
               if(difficulty===0){
                 enemy[7+i]=138;
                     }
                     if(difficulty===1){
                 enemy[7+i]=172;
                     }
                     if(difficulty===2){
                 enemy[7+i]=241;
                     }
                     if(difficulty===3){
                 enemy[7+i]=345;
                     }
           }
           
                     if(difficulty===0){
                 enemy[7+i]=120;
                 enemy[4+i]=60;
                     }
                     
                     if(difficulty===1){
                 enemy[7+i]=150;
                 enemy[4+i]=80;
                     }
                     
                     if(difficulty===2){
                 enemy[7+i]=210;
                 enemy[4+i]=95;
                     }
                     
                     if(difficulty===3){
                 enemy[7+i]=300;
                 enemy[4+i]=110;
                     }}
                     if(enemy[32+i]===3){
           if(eshop[6]>0){
                if(difficulty===0){
                 enemy[29+i]=73.6;
                     }
                     
                     if(difficulty===1){
                enemy[29+i]=92;
                     }
                     
                     if(difficulty===2){
                 enemy[29+i]=110;
                     }
                     
                     if(difficulty===3){
                 enemy[29+i]=156;
                     }}
                     {
                           if(difficulty===0){
                 enemy[29+i]=64;
                     }
                     
                     if(difficulty===1){
                enemy[29+i]=80;
                     }
                     
                     if(difficulty===2){
                 enemy[29+i]=96;
                     }
                     
                     if(difficulty===3){
                 enemy[29+i]=136;
                     }}}
                     //dmg
                     {
                                if(eshop[0]>0){
                  if(difficulty===0){
                 enemy[4+i]=72;
                     }
                     
                     if(difficulty===1){
                 enemy[4+i]=96;
                     }
                     
                     if(difficulty===2){
                 enemy[4+i]=114;
                     }
                     
                     if(difficulty===3){
                 enemy[4+i]=132;
                     }
           }
           
                     if(difficulty===0){
                 enemy[4+i]=60;
                     }
                     
                     if(difficulty===1){
                 enemy[4+i]=80;
                     }
                     
                     if(difficulty===2){
                 enemy[4+i]=95;
                     }
                     
                     if(difficulty===3){
                 enemy[4+i]=110;
                     }}
                     if(enemy[32+i]===4){
                         {
                                if(eshop[0]>0){
                  if(difficulty===0){
                 enemy[4+i]=108+random(-20,10);
                     }
                     
                     if(difficulty===1){
                 enemy[4+i]=144+random(-20,10);
                     }
                     
                     if(difficulty===2){
                 enemy[4+i]=170+random(-20,10);
                     }
                     
                     if(difficulty===3){
                 enemy[4+i]=200+random(-20,10);
                     }
           }
           
                     if(difficulty===0){
                 enemy[4+i]=90+random(-20,10);
                     }
                     
                     if(difficulty===1){
                 enemy[4+i]=120+random(-20,10);
                     }
                     
                     if(difficulty===2){
                 enemy[4+i]=142+random(-20,10);
                     }
                     
                     
                     if(difficulty===3){
                 enemy[4+i]=165+random(-20,10);
                     }}
                         {
           if(eshop[6]>0){
                if(difficulty===0){
                 enemy[29+i]=27.6;
                     }
                     
                     if(difficulty===1){
                enemy[29+i]=34.5;
                     }
                     
                     if(difficulty===2){
                 enemy[29+i]=41.4;
                     }
                     
                     if(difficulty===3){
                 enemy[29+i]=58.2;
                     }}
                     {
                           if(difficulty===0){
                 enemy[29+i]=24;
                     }
                     
                     if(difficulty===1){
                enemy[29+i]=30;
                     }
                     
                     if(difficulty===2){
                 enemy[29+i]=36;
                     }
                     
                     if(difficulty===3){
                 enemy[29+i]=51;
                     }}}
                     }
           if(eshop[20]>0){
              ecap=1.5;
           }
           
           }
           
           if(enemy[0+i]>0){
               
               //friendly hitbox
                  if(firstSpawn<-1){
            for(var j =50;j<50*men+1;j+=50){
                
            //enemy troop hitbox
            {
                  
if(enemy[0+j]>0){
               
//top of us
if(enemy[1+j]>enemy[1+i]+-20&&enemy[2+j]>enemy[2+i]-20&&enemy[1+j]<enemy[1+i]+20&&enemy[2+j]<enemy[2+i]){
enemy[2+i]=enemy[2+i]+enemy[6+i]*2;
enemy[2+j]=enemy[2+j]-enemy[6+j]*2;
}
 
 //below us
if(enemy[1+j]>enemy[1+i]-20&&enemy[2+j]>enemy[2+i]&&enemy[1+j]<enemy[1+i]+20&&enemy[2+j]<enemy[2+i]+20){
enemy[2+i]=enemy[2+i]-enemy[6+i]*2;
enemy[2+j]=enemy[2+j]+enemy[6+j]*2;
}
 
  //left of us
if(enemy[1+j]>enemy[1+i]-20&&enemy[2+j]>enemy[2+i]-20&&enemy[1+j]<enemy[1+i]&&enemy[2+j]<enemy[2+i]+20){
enemy[1+i]=enemy[1+i]+enemy[6+i]*2;
enemy[1+j]=enemy[1+j]-enemy[6+j]*2;
}
 
   //right of us
if(enemy[1+j]>enemy[1+i]&&enemy[2+j]>enemy[2+i]-20&&enemy[1+j]<enemy[1+i]+20&&enemy[2+j]<enemy[2+i]+20){
enemy[1+i]=enemy[1+i]-enemy[6+i]*2;
enemy[1+j]=enemy[1+j]+enemy[6+j]*2;
}}}}
                      
                  }
                  
                  //player hitbox
            {
             //top of us
if(px>enemy[1+i]+groundx-20&&py>enemy[2+i]-20+groundy&&px<enemy[1+i]+20+groundx&&py<enemy[2+i]+groundy){
 groundy=groundy+enemy[6+i]*4;

}
 
 //below us
if(px>enemy[1+i]+groundx-20&&py>enemy[2+i]+groundy&&px<enemy[1+i]+20+groundx&&py<enemy[2+i]+20+groundy){
 groundy=groundy-enemy[6+i]*4;}
 
  //left of us
if(px>enemy[1+i]+groundx-20&&py>enemy[2+i]-20+groundy&&px<enemy[1+i]+groundx&&py<enemy[2+i]+20+groundy){
 groundx=groundx+enemy[6+i]*4;}
 
   //right of us
if(px>enemy[1+i]+groundx&&py>enemy[2+i]-20+groundy&&px<enemy[1+i]+20+groundx&&py<enemy[2+i]+20+groundy){
 groundx=groundx-enemy[6+i]*4;}
            }
           //cap points
            {
            if(dist(enemy[1+i]+groundx,enemy[2+i]+groundy,100+groundx,300+groundy)<200){flag[4]=2;}
             if(dist(enemy[1+i]+groundx,enemy[2+i]+groundy,100+groundx,-3650+groundy)<200){flag[14]=2;}
              if(dist(enemy[1+i]+groundx,enemy[2+i]+groundy,-900+groundx,-1850+groundy)<200){flag[24]=2;}
               if(dist(enemy[1+i]+groundx,enemy[2+i]+groundy,1100+groundx,-1850+groundy)<200){flag[34]=2;}
               
              
            }
            //movement
            {
                if(enemy[35+i]===false&&enemy[32+i]!==2){
                     if(enemy[1+i]>enemyx-200&&enemy[1+i]<enemyx+200&&enemy[2+i]>enemyy-200&&enemy[2+i]<enemyy+200){
                      if(enemy[1+i]<enemyx-100){enemy[1+i]+=enemy[6+i];enemy[13+i]=0;enemy[21+i]=true;}
                    if(enemy[1+i]>enemyx+100){enemy[1+i]-=enemy[6+i];enemy[13+i]=180;enemy[21+i]=true;}
                    if(enemy[2+i]<enemyy-100){enemy[2+i]+=enemy[6+i];enemy[13+i]=90;enemy[21+i]=true;}
                    if(enemy[2+i]>enemyy+100){enemy[2+i]-=enemy[6+i];enemy[13+i]=270;enemy[21+i]=true;}
                    }
                    else{
                         if(enemy[1+i]<enemyx-100){enemy[1+i]+=enemy[6+i]*2;enemy[13+i]=0;enemy[21+i]=true;}
                    if(enemy[1+i]>enemyx+100){enemy[1+i]-=enemy[6+i]*2;enemy[13+i]=180;enemy[21+i]=true;}
                    if(enemy[2+i]<enemyy-100){enemy[2+i]+=enemy[6+i]*2;enemy[13+i]=90;enemy[21+i]=true;}
                    if(enemy[2+i]>enemyy+100){enemy[2+i]-=enemy[6+i]*2;enemy[13+i]=270;enemy[21+i]=true;}
                    }}
                    
                      if(enemy[32+i]===2){
                          
                   if(enemy[1+i]<enemy[19+i]-1){enemy[1+i]+=enemy[6+i]*0.8;}
                    if(enemy[1+i]>enemy[19+i]+1){enemy[1+i]-=enemy[6+i]*0.8;}
                    if(enemy[2+i]<enemy[20+i]-1){enemy[2+i]+=enemy[6+i]*0.8;}
                    if(enemy[2+i]>enemy[20+i]+1){enemy[2+i]-=enemy[6+i]*0.8;}
                    }
               
            }
            //firing
            {
//aimed
                             
                   
                //loading
        if(enemy[28+i]===false){
            enemy[10+i]++;}

            //can shoot 
            if(enemy[10+i]>enemy[5+i]){enemy[17+i]=true;}
                
                //damage
                enemy[24+i]=false;
                 if(enemy[10+i]>-30&&enemy[10+i]<-20){volleySound();
                efiretime=1;efiretime2=2;  
                enemy[10+i]=-10;
                  enemy[24+i]=true;
    enemy[23+i]=0;
   }
            }
             //close to enemy movement
            {
                 if(enemy[10+i]<enemy[5+i]){enemy[6+i]=enemysp*0.15;}
            else{
                if(enemy[18+i]===true){enemy[6+i]=enemysp*0.2;}
                else{
                   if(enemy[10+i]>enemy[5+i]){enemy[6+i]=enemysp;}  
}}

   //melee
   enemy[30+i]+=enemy[31+i];
                             enemy[22+i]=false;
                                enemy[28+i]=false;
                                enemy[35+i]=false;
                        
                for(var j =50;j<50*men+1;j+=50){
                    
                    if(friend[0+j]>0){
                if(dist(friend[1+j],friend[2+j], enemy[1+i], enemy[2+i])<300+random(-20,20)){enemy[22+i]=true;}
                
                 if(dist(friend[1+j],friend[2+j], enemy[1+i], enemy[2+i])<200+random(-50,20)){enemy[35+i]=true;}
                
        if(enemy[32+i]===4&&dist(friend[1+j],friend[2+j], enemy[1+i], enemy[2+i])<350+random(-20,20)){enemy[22+i]=true;}}
              
                   if(enemy[22+i]===true&&friend[0+j]>0){
                       
                       
 //melee
                       if(dist(friend[1+j],friend[2+j], enemy[1+i], enemy[2+i])<40&&friend[3+j]>0){
                           enemy[28+i]=true;
                           if(enemy[30+i]>50){
                       friend[26+j]=2;
                       cutSound();
                        friend[3+j]-=enemy[29+i]+random(-30,30);
                                             if(enemy[32+i]===1){
                         friend[27+j]="Line Infantry";
                                if(friend[3+j]<0){einfk++;}
                            }
                         if(enemy[32+i]===2){
                         friend[27+j]="      Guard";
                            if(friend[3+j]<0){ eguardk++;}
                         }
                         if(enemy[32+i]===3){
                         friend[27+j]="  Grenadier";
                            if(friend[3+j]<0){ egrenk++;}
                         }
                           if(enemy[32+i]===4){
                         friend[27+j]="     Jäger   ";
                              if(friend[3+j]<0){  ejagk++;}
                           }
                      enemy[30+i]=random(-50,0);
                    enemy[8+i]=friend[1+j];
     enemy[9+i]=friend[2+j];}
                  }
                       
                     
                //firing
                enemy[18+i]=false;
 
                 if( enemy[10+i]>=600&&friend[0+j]>0){  enemy[21+i]=true;                            enemy[8+i]=friend[1+j];
     enemy[9+i]=friend[2+j];   }
     

                  if(evolley>=800*(fireMode)+random(-10,10)&&enemy[17+i]===true&&dist(friend[1+j],friend[2+j], enemy[1+i], enemy[2+i])<300&&friend[3+j]>0&&enemy[28+i]===false||evolley>=800*(fireMode)+random(-10,10)&&enemy[17+i]===true&&dist(friend[1+j],friend[2+j], enemy[1+i], enemy[2+i])<350+random(-50,0)&&friend[3+j]>0&&enemy[28+i]===false&&enemy[32+i]===4){
                        friend[3+j]-=enemy[4+i]+random(-50,50);
                      enemy[10+i]=random(-40,-30);
                       friend[26+j]=1;
                                        if(enemy[32+i]===1){
                         friend[27+j]="Line Infantry";
                                if(friend[3+j]<0){einfk++;}
                            }
                         if(enemy[32+i]===2){
                         friend[27+j]="      Guard";
                            if(friend[3+j]<0){ eguardk++;}
                         }
                         if(enemy[32+i]===3){
                         friend[27+j]="  Grenadier";
                            if(friend[3+j]<0){ egrenk++;}
                         }
                           if(enemy[32+i]===4){
                         friend[27+j]="     Jäger   ";
                              if(friend[3+j]<0){  ejagk++;}
                           }
                  enemy[18+i]=true;
                   enemy[17+i]=false;
                    enemy[8+i]=friend[1+j];
     enemy[9+i]=friend[2+j];
                  }
                   }
                   
                
                }
            }
           
        
            if(enemy[22+i]===false){enemy[18+i]=false;}
          if(enemy[1+i]+groundx>-100&&enemy[2+i]+groundy>-100&&enemy[1+i]+groundx<700&&enemy[2+i]+groundy<700){
 enemies(enemy[1+i]+groundx,enemy[2+i]+groundy,enemy[5+i],enemy[10+i],enemy[18+i],enemy[8+i],enemy[9+i],enemy[21+i],enemy[30+i],enemy[32+i]);}
           }
       }
       }
      
       //smoke
        for(var i =50;i<50*men+1;i+=50){
            
           if(friend[0+i]>0){
              friend[25+i]++;
                if(friend[10+i]<friend[5+i]*0.01-37){
    friend[25+i]=0;
   }
   if(friend[1+i]+groundx>-100&&friend[2+i]+groundy>-100&&friend[1+i]+groundx<700&&friend[2+i]+groundy<700){
     if(friend[25+i]<200){
    fill(219, 219, 219,10);
    ellipse(random(friend[1+i]-30,friend[1+i]+30)+groundx,random(friend[2+i]-30,friend[2+i]+30)+groundy,50,50);
}
     if(friend[25+i]<180){
    fill(219, 219, 219,30);
    ellipse(random(friend[1+i]-30,friend[1+i]+30)+groundx,random(friend[2+i]-30,friend[2+i]+30)+groundy,50,50);
}
   if(friend[25+i]<160){
    fill(219, 219, 219,40);
    ellipse(random(friend[1+i]-30,friend[1+i]+30)+groundx,random(friend[2+i]-30,friend[2+i]+30)+groundy,50,50);
     fill(219, 219, 219,40);
    ellipse(random(friend[1+i]-30,friend[1+i]+30)+groundx,random(friend[2+i]-30,friend[2+i]+30)+groundy,50,50);
}
if(friend[25+i]<120){
    fill(219, 219, 219,40);
    ellipse(random(friend[1+i]-30,friend[1+i]+30)+groundx,random(friend[2+i]-30,friend[2+i]+30)+groundy,50,50);
    ellipse(random(friend[1+i]-30,friend[1+i]+30)+groundx,random(friend[2+i]-30,friend[2+i]+30)+groundy,50,50);

}
if(friend[25+i]<65){
    
     fill(179, 179, 179,60);
    ellipse(random(friend[1+i]-30,friend[1+i]+30)+groundx,random(friend[2+i]-30,friend[2+i]+30)+groundy,50,50);
            fill(179, 179, 179,60);
    ellipse(random(friend[1+i]-30,friend[1+i]+30)+groundx,random(friend[2+i]-30,friend[2+i]+30)+groundy,50,50);
}
if(friend[25+i]<30){
  
            fill(158, 158, 158,60);
    ellipse(random(friend[1+i]-30,friend[1+i]+30)+groundx,random(friend[2+i]-30,friend[2+i]+30)+groundy,50,50);}
           }}

  if(enemy[0+i]>0){
              enemy[23+i]++;
              if(enemy[1+i]+groundx>-100&&enemy[2+i]+groundy>-100&&enemy[1+i]+groundx<700&&enemy[2+i]+groundy<700){
     if(enemy[23+i]<200){
    fill(219, 219, 219,10);
    ellipse(random(enemy[1+i]-30,enemy[1+i]+30)+groundx,random(enemy[2+i]-30,enemy[2+i]+30)+groundy,50,50);
}
     if(enemy[23+i]<180){
    fill(219, 219, 219,30);
    ellipse(random(enemy[1+i]-30,enemy[1+i]+30)+groundx,random(enemy[2+i]-30,enemy[2+i]+30)+groundy,50,50);
}
   if(enemy[23+i]<160){
    fill(219, 219, 219,40);
    ellipse(random(enemy[1+i]-30,enemy[1+i]+30)+groundx,random(enemy[2+i]-30,enemy[2+i]+30)+groundy,50,50);
     fill(219, 219, 219,20);
    ellipse(random(enemy[1+i]-30,enemy[1+i]+30)+groundx,random(enemy[2+i]-30,enemy[2+i]+30)+groundy,50,50);
}
if(enemy[23+i]<120){
    fill(219, 219, 219,40);
    ellipse(random(enemy[1+i]-30,enemy[1+i]+30)+groundx,random(enemy[2+i]-30,enemy[2+i]+30)+groundy,50,50);
    ellipse(random(enemy[1+i]-30,enemy[1+i]+30)+groundx,random(enemy[2+i]-30,enemy[2+i]+30)+groundy,50,50);

}
if(enemy[23+i]<65){
    
     fill(179, 179, 179,60);
    ellipse(random(enemy[1+i]-30,enemy[1+i]+30)+groundx,random(enemy[2+i]-30,enemy[2+i]+30)+groundy,50,50);
            fill(179, 179, 179,40);
    ellipse(random(enemy[1+i]-30,enemy[1+i]+30)+groundx,random(enemy[2+i]-30,enemy[2+i]+30)+groundy,50,50);
}
if(enemy[23+i]<30){
  
            fill(158, 158, 158,60);
    ellipse(random(enemy[1+i]-30,enemy[1+i]+30)+groundx,random(enemy[2+i]-30,enemy[2+i]+30)+groundy,50,50);}
           }}





}

//arty Smoke
{
{
             if(artyTime<=500&&artyTime>=0){
              for(var i =0;i<5;i++){
                 fill(145, 145, 145,100);
            ellipse(artyx+groundx+random(-40,40),artyy+groundy+random(-40,40),50+random(-40,40),50+random(-40,40));
            ellipse(artyx+groundx+random(-40,40),artyy+groundy+random(-40,40),50+random(-40,40),50+random(-40,40));
                  
              }
            
           noStroke();
            
        }
          if(artyTime>=0&&artyTime<=1000){
              for(var i =0;i<5;i++){
                    fill(212, 212, 212,60);
                  ellipse(artyx+groundx+random(-20,20),artyy+groundy+random(-20,20),random(-30,30),random(-30,30));
                  
                  fill(212, 212, 212,40);
                  ellipse(artyx+groundx+random(-50,50),artyy+groundy+random(-50,50),50,50);
              }
            
           noStroke();
            
        }
    
}
//enemy arty Smoke
{
             if(eartyTime<=500&&eartyTime>=0){
              for(var i =0;i<5;i++){
                 fill(145, 145, 145,100);
            ellipse(eartyx+groundx+random(-40,40),eartyy+groundy+random(-40,40),50+random(-40,40),50+random(-40,40));
            ellipse(eartyx+groundx+random(-40,40),eartyy+groundy+random(-40,40),50+random(-40,40),50+random(-40,40));
                  
              }
            
           noStroke();
            
        }
          if(eartyTime>=0&&eartyTime<=1000){
              for(var i =0;i<5;i++){
                    fill(212, 212, 212,60);
                  ellipse(eartyx+groundx+random(-20,20),eartyy+groundy+random(-20,20),random(-30,30),random(-30,30));
                  
                  fill(212, 212, 212,40);
                  ellipse(eartyx+groundx+random(-50,50),eartyy+groundy+random(-50,50),50,50);
              }
            
           noStroke();
            
        }
    
}
//Howitzer Smoke
{
             if(howTime<=500&&howTime>=0){
              for(var i =0;i<5;i++){
                 fill(145, 145, 145,100);
            ellipse(howx+groundx+random(-80,80),howy+groundy+random(-80,80),100+random(-40,40),100+random(-40,40));
            ellipse(howx+groundx+random(-80,80),howy+groundy+random(-80,80),100+random(-40,40),100+random(-40,40));
                  
              }
            
           noStroke();
            
        }
          if(howTime>=0&&howTime<=1000){
              for(var i =0;i<5;i++){
                    fill(212, 212, 212,60);
                  ellipse(howx+groundx+random(-40,40),howy+groundy+random(-40,40),random(-30,30),random(-30,30));
                  
                  fill(212, 212, 212,40);
                  ellipse(howx+groundx+random(-100,100),howy+groundy+random(-100,100),80,80);
              }
            
           noStroke();
            
        }
    
}
//Enemy Howitzer Smoke
{
             if(ehowTime<=500&&ehowTime>=0){
              for(var i =0;i<5;i++){
                 fill(145, 145, 145,100);
            ellipse(ehowx+groundx+random(-80,80),ehowy+groundy+random(-80,80),100+random(-40,40),100+random(-40,40));
            ellipse(ehowx+groundx+random(-80,80),ehowy+groundy+random(-80,80),100+random(-40,40),100+random(-40,40));
                  
              }
            
           noStroke();
            
        }
          if(ehowTime>=0&&ehowTime<=1000){
              for(var i =0;i<5;i++){
                    fill(212, 212, 212,60);
                  ellipse(ehowx+groundx+random(-40,40),ehowy+groundy+random(-40,40),random(-30,30),random(-30,30));
                  
                  fill(212, 212, 212,40);
                  ellipse(ehowx+groundx+random(-100,100),ehowy+groundy+random(-100,100),80,80);
              }
            
           noStroke();
            
        }
    
}
}
       //both collisions
         for(var i =50;i<50*men+1;i+=50){
             //player upgrades
             if(shop[22]>0){
             pd=108;
                 reload=560;
                 pmhp=240;
             }
                         //enemy shot
                         {
                             if(playerWeapon===2||playerWeapon===1){
            if(loading<-1&&dist(mouseX,mouseY,enemy[1+i]+groundx,enemy[2+i]+groundy)<12&&enemy[0+i]>0){
                loading=0;
                enemy[3+i]-=pd+random(-30,30);
                 enemy[26+i]=1;
                        enemy[27+i]=playerName;
                
            }
            
                    if(loading<-1&&dist(mouseX,mouseY,friend[1+i]+groundx,friend[2+i]+groundy)<12&&friend[0+i]>0){
                loading=0;
                friend[3+i]-=pd+random(-30,30);
                 friend[26+i]=1;
                        friend[27+i]=playerName;
                
            }
                             }
                             if(playerWeapon===3&&railShoot){
                                 
                          
                               for(var t =0;t<45;t++){
                                 prx-=(prx-tx+groundx)/9000;
                                 pry-=(pry-ty+groundy)/9000;
                                 
                                 if(dist(tx-groundx,ty-groundy,prx,pry)<15){railShoot=false;}
                               
            if(loading<25&&dist(prx+groundx,pry+groundy,enemy[1+i]+groundx,enemy[2+i]+groundy)<12&&enemy[0+i]>0){
                enemy[3+i]-=pd*2+random(-60,60);
                 enemy[26+i]=1;
                        enemy[27+i]=playerName;
                
            }
            
                    if(loading<25&&dist(prx+groundx,pry+groundy,friend[1+i]+groundx,friend[2+i]+groundy)<12&&friend[0+i]>0){
                friend[3+i]-=pd*2+random(-60,60);
                 friend[26+i]=1;
                        friend[27+i]=playerName;
                    
            }}
                             }
                              if(playerWeapon===4&&railShoot){
                                 
                          
                                 prx-=(prx-tx+groundx)/500;
                                 pry-=(pry-ty+groundy)/500;
                                 if(dist(tx-groundx,ty-groundy,prx,pry)<18&&railShoot){
                                       for(var t=0;t<200;t++){
            if(railShoot&&loading<15&&dist(prx+groundx,pry+groundy,enemy[1+i]+groundx,enemy[2+i]+groundy)<50&&enemy[0+i]>0){
                enemy[3+i]-=pd/5+random(-10,10);
                 enemy[26+i]=1;
                        enemy[27+i]=playerName;
                
            }
            
                    if(railShoot&&loading<15&&dist(prx+groundx,pry+groundy,friend[1+i]+groundx,friend[2+i]+groundy)<50&&friend[0+i]>0){
                friend[3+i]-=pd/5+random(-10,10);
                 friend[26+i]=1;
                        friend[27+i]=playerName;
                    
            }}}
                                              if(dist(tx-groundx,ty-groundy,prx,pry)<30){railShoot=false;
                                  artyHitSound();
                                 for(var t=0;t<20;t++){
                                   
                                 fill(255, 234, 0,10);
                                     ellipse(tx,ty,100,100);
                                      fill(255, 200, 0,100);
                                     ellipse(tx+random(-50,50),ty+random(-50,50),50,50);
                                     ellipse(tx+random(-50,50),ty+random(-50,50),50,50);
                                      fill(255, 162, 0,50);
                                     ellipse(tx+random(-50,50),ty+random(-50,50),50,50);
                                     fill(84, 84, 84,30);
                                     ellipse(tx+random(-50,50),ty+random(-50,50),50,50);
                                     ellipse(tx+random(-50,50),ty+random(-50,50),50,50);
                                      ellipse(tx+random(-50,50),ty+random(-50,50),50,50);
                                     ellipse(tx+random(-50,50),ty+random(-50,50),50,50);
                                      ellipse(tx+random(-50,50),ty+random(-50,50),50,50);
                                     ellipse(tx+random(-50,50),ty+random(-50,50),50,50);
                                      ellipse(tx+random(-50,50),ty+random(-50,50),50,50);
                                     ellipse(tx+random(-50,50),ty+random(-50,50),50,50);
                                    
                                 }}
                             }
                             
                             {
              if(enemy[0+i]>0&&loading>=reload&&dist(mouseX,mouseY,enemy[1+i]+groundx,enemy[2+i]+groundy)<12||enemy[0+i]>0&&playerWeapon===2&&dist(mouseX,mouseY,enemy[1+i]+groundx,enemy[2+i]+groundy)<12){
                  stroke(255, 0, 0,100);
                  strokeWeight(5);
                  noFill();
                  ellipse(mouseX,mouseY,15,15);
                  noStroke();
              }
              
               if(friend[0+i]>0&&loading>=reload&&dist(mouseX,mouseY,friend[1+i]+groundx,friend[2+i]+groundy)<12||enemy[0+i]>0&&playerWeapon===2&&dist(mouseX,mouseY,friend[1+i]+groundx,friend[2+i]+groundy)<12){
                  stroke(0, 255, 30,100);
                  strokeWeight(5);
                  noFill();
                  ellipse(mouseX,mouseY,15,15);
                  noStroke();
              }}
                         }
             
             if(friend[3+i]>friend[7+i]){friend[3+i]=friend[7+i];}
              if(enemy[3+i]>enemy[7+i]){enemy[3+i]=enemy[7+i];}
             if(friend[32+i]===1||friend[32+i]===2){
              friend[29+i]=50;
                    if(shop[6]>0){ friend[29+i]=57;}}
                   
                    if(friend[32+i]===3){
              friend[29+i]=80;
                    if(shop[6]>0){ friend[29+i]=92;}}
                    
                     if(friend[32+i]===4){
              friend[29+i]=30;
                    if(shop[6]>0){ friend[29+i]=35;}}
                   
             //deaths
             if(enemy[3+i]<0){eded++;enemy[0+i]=0;enemy[3+i]=1;
                  enemy[11+i]=enemy[1+i];enemy[12+i]=enemy[2+i];
                  enemy[10+i]=900;
                     enemy[25+i]=enemy[13+i];
                  etroops--;
                                      if(enemy[32+i]===1){
                      einfd++;
                             enemy[34+i]=1;
                        
                       }
                       if(enemy[32+i]===2){
                eguardd++;
                      enemy[34+i]=2;
                         
                       }
                        if(enemy[32+i]===3){
                      egrend++;
                      enemy[34+i]=3;
                        
                       }
                       if(enemy[32+i]===4){
                     ejagd++;
                      enemy[34+i]=4;
                    
                       }
                     if(enemy[32+i]===2){
                  if(enemy[33+i]===1){
                               flag[6]--;
                           }
                           if(enemy[33+i]===2){
                               flag[16]--;
                           }
                           if(enemy[33+i]===3){
                               flag[26]--;
                           }
                           if(enemy[33+i]===4){
                               flag[36]--;
                           }}
                  killFlow=true;
                  
       for(var j=0;j<160;j+=10){
           if(killFlow===true){
                if(killFeed[0+j]===0){
                     killFlow=false;
                      killFeed[0+j]=enemy[27+i];
                       if(enemy[32+i]===1){
                      killFeed[1+j]="Line Infantry";
                             enemy[34+i]=1;
                        
                       }
                       if(enemy[32+i]===2){
                      killFeed[1+j]="Guard        ";
                      enemy[34+i]=2;
                         
                       }
                        if(enemy[32+i]===3){
                      killFeed[1+j]="Grenadier    ";
                      enemy[34+i]=3;
                        
                       }
                       if(enemy[32+i]===4){
                      killFeed[1+j]="   Jäger    ";
                      enemy[34+i]=4;
                    
                       }
                       killFeed[3+j]=enemy[26+i];
                      killFeed[4+j]=500;
                       killFeed[5+j]=1;
                }
            
           }
                   }
             }
              if(friend[3+i]<0){fded++;friend[0+i]=0;friend[3+i]=1;
                  friend[11+i]=friend[1+i];friend[12+i]=friend[2+i];
                  friend[10+i]=900;
                     friend[23+i]=friend[13+i];
                                            if(friend[32+i]===2){
                      if(friend[33+i]===1){
                               flag[5]--;
                           }
                           if(friend[33+i]===2){
                               flag[15]--;
                           }
                           if(friend[33+i]===3){
                               flag[25]--;
                           }
                           if(friend[33+i]===4){
                               flag[35]--;
                           }}
                  troops--;
                    if(friend[32+i]===1){
                      infd++;
                             friend[34+i]=1;
                        
                       }
                       if(friend[32+i]===2){
                guardd++;
                      friend[34+i]=2;
                         
                       }
                        if(friend[32+i]===3){
                      grend++;
                      friend[34+i]=3;
                        
                       }
                       if(friend[32+i]===4){
                     jagd++;
                      friend[34+i]=4;
                    
                       }
  killFlow=true;
       for(var j=0;j<160;j+=10){
           if(killFlow===true){
                if(killFeed[0+j]===0){
                     killFlow=false;
                      killFeed[0+j]=friend[27+i];
                    
                         if(friend[32+i]===1){
                      killFeed[1+j]="Line Infantry";
                               friend[34+i]=1;
                            
                         }
                       if(friend[32+i]===2){
                      killFeed[1+j]="Guard        ";
                        friend[34+i]=2;
                    
                       }
                        if(friend[32+i]===3){
                      killFeed[1+j]="Grenadier    ";
                      friend[34+i]=3;
                    
                       }
                          if(friend[32+i]===4){
                      killFeed[1+j]="   Jäger    ";
                      friend[34+i]=4;
                
                       }
                      killFeed[3+j]=friend[26+i];
                      killFeed[4+j]=500;
                       killFeed[5+j]=2;
                       
                }
            
           }
                   }
              }
               for(var j =50;j<50*men+1;j+=50){
                   
                   if(enemy[22+j]===true||friend[22+i]===true){
                   if(dist(friend[1+i]+groundx,friend[2+i]+groundy,100+groundx,300+groundy)<200&&dist(enemy[1+j]+groundx,enemy[2+j]+groundy,100+groundx,300+groundy)<200&&enemy[0+j]>0&&friend[0+i]>0){flag[2]=true;}
             if(dist(friend[1+i]+groundx,friend[2+i]+groundy,100+groundx,-3650+groundy)<200&&dist(enemy[1+j]+groundx,enemy[2+j]+groundy,100+groundx,-3650+groundy)<200&&enemy[0+j]>0&&friend[0+i]>0){flag[12]=true;}
              if(dist(friend[1+i]+groundx,friend[2+i]+groundy,-900+groundx,-1850+groundy)<200&&dist(enemy[1+j]+groundx,enemy[2+j]+groundy,-900+groundx,-1850+groundy)<200&&enemy[0+j]>0&&friend[0+i]>0){flag[22]=true;}
               if(dist(friend[1+i]+groundx,friend[2+i]+groundy,1100+groundx,-1850+groundy)<200&&dist(enemy[1+j]+groundx,enemy[2+j]+groundy,1100+groundx,-1850+groundy)<200&&enemy[0+j]>0&&friend[0+i]>0){flag[32]=true;}}
               //player hit
                // i=enemy j=friendly
                if(dist(enemy[1+i]+groundx,enemy[2+i]+groundy,300,300)<100+random(-50,50)&&enemy[0+i]>0&&evolley>=800*(fireMode)+random(-10,10)&&enemy[17+i]===true&&enemy[28+i]===false&&php>0){
                    php-=enemy[4+i]/1.5+random(-50,50);
                      enemy[10+i]=random(-40,-30);
                       enemy[18+i]=true;
                   enemy[17+i]=false;
                    enemy[8+i]=300-groundx;
     enemy[9+i]=300-groundy;
                }
                   
               // j=enemy i=friendly
            //troop hitbox
            {
                  
if(enemy[0+j]>0&&friend[0+i]>0){
               
//top of us
if(enemy[1+j]>friend[1+i]+-20&&enemy[2+j]>friend[2+i]-20&&enemy[1+j]<friend[1+i]+20&&enemy[2+j]<friend[2+i]){
friend[2+i]=friend[2+i]+friend[6+i]*2;
enemy[2+j]=enemy[2+j]-friend[6+j]*2;
}
 
 //below us
if(enemy[1+j]>friend[1+i]-20&&enemy[2+j]>friend[2+i]&&enemy[1+j]<friend[1+i]+20&&enemy[2+j]<friend[2+i]+20){
friend[2+i]=friend[2+i]-friend[6+i]*2;
enemy[2+j]=enemy[2+j]+friend[6+j]*2;
}
 
  //left of us
if(enemy[1+j]>friend[1+i]-20&&enemy[2+j]>friend[2+i]-20&&enemy[1+j]<friend[1+i]&&enemy[2+j]<friend[2+i]+20){
friend[1+i]=friend[1+i]+friend[6+i]*2;
enemy[1+j]=enemy[1+j]-friend[6+j]*2;
}
 
   //right of us
if(enemy[1+j]>friend[1+i]&&enemy[2+j]>friend[2+i]-20&&enemy[1+j]<friend[1+i]+20&&enemy[2+j]<friend[2+i]+20){
friend[1+i]=friend[1+i]-friend[6+i]*2;
enemy[1+j]=enemy[1+j]+friend[6+j]*2;
}}}}
         }

          //trees
       for(var i =0;i<200;i+=2){
       image(getImage("cute/TreeTall"),trees[0+i]+groundx,trees[1+i]+groundy);}
       
        if(decat===true){
            textSize(20);
            fill(217, 217, 217);
       // text(eshop,70,40,300,300);
         text(dectimer,10,140);
        }
       
         //troop controls
         {
             //distances
             bases[1]=dist(300,300,100+groundx,300+groundy);
             bases[3]=dist(300,300,100+groundx,-3650+groundy);
             bases[5]=dist(300,300,-900+groundx,-1850+groundy);
             bases[7]=dist(300,300,1100+groundx,-1850+groundy);
             if(flag[0]===2){
                 bases[1]=99999;
             }
              if(flag[10]===2){
                 bases[3]=99999;
             }
              if(flag[20]===0||flag[20]===2){
                 bases[5]=99999;
             }
              if(flag[30]===0||flag[30]===2){
                 bases[7]=99999;
             }
             
             for(var i=0; i<8;i+=2){
                 if(bases[1+i]<=bases[1]&&bases[1+i]<=bases[3]&&bases[1+i]<=bases[5]&&bases[1+i]<=bases[7]){
                     distbase=bases[2+i];
                 }
             }
             if(decat){
                 text(distbase,10,225);
             }
             
                            if(keys[70]&&round(monie)>=unitPrice&&troops<men){recruitTime++;}
                             if(keys[71]&&round(monie)>=unitPrice&&troops<men){recruitGuardTime++;}  
                              if(keys[67]&&round(monie)>=unitPrice*1.25&&troops<men&&shop[8]>0){recruitGrenTime++;}  
                              if(keys[86]&&round(monie)>=unitPrice*1.25&&troops<men&&shop[10]>0){recruitJagTime++;}  
                              
                                 //Jaegers
               if(recruitJagTime>10){recruitSound();troops++;monie-=unitPrice*1.25;
                for(var i =50;i<50*men+1;i+=50){
                      if(recruitJagTime>10){
                    if(friend[0+i]<1){ftt++;friend[0+i]=1;friend[6+i]=friendsp;recruitJagTime=0;friend[3+i]=10000000; friend[10+i]=1000;
                        friend[30+i]=300;
                               friend[7+i]=100;
                          if(shop[4]>0){
                              friend[7+i]=115;
                          }
                          friend[5+i]=500;
                         if(shop[2]>0){
                               friend[5+i]=400;
                           }
                           friend[4+i]=120+random(-20,10);
                           if(shop[0]>0){
                               friend[4+i]=144+random(-20,10);
                           }
                         friend[31+i]=0.8;
                          friend[32+i]=4;
                          jagt++;
                         //hold pos
                         friend[19+i]=300+random(-100,100)-groundx;
                          friend[20+i]=300+random(-100,100)-groundy;
                          //nearest base
                          if(distbase===1){
                          friend[1+i]=random(50,150);
                          friend[2+i]=random(250,350);}
                          
                          if(distbase===2){
                          friend[1+i]=random(-50,50)+100;
                          friend[2+i]=random(-50,50)-3650;}
                          
                           if(distbase===3){
                          friend[1+i]=random(-50,50)-900;
                          friend[2+i]=random(-50,50)-1850;}
                          
                          if(distbase===4){
                          friend[1+i]=random(-50,50)+1100;
                          friend[2+i]=random(-50,50)-1850;}
                         
                        
                    }}}}
                              
                     //grenadiers
               if(recruitGrenTime>10){recruitSound();troops++;monie-=unitPrice*1.25;
                for(var i =50;i<50*men+1;i+=50){
                      if(recruitGrenTime>10){
                    if(friend[0+i]<1){ftt++;friend[0+i]=1;friend[6+i]=friendsp;recruitGrenTime=0;friend[3+i]=10000000; friend[10+i]=1000;
                        friend[30+i]=300;
                               friend[7+i]=150;
                          if(shop[4]>0){
                              friend[7+i]=172;
                          }
                           friend[5+i]=700;
                         if(shop[2]>0){
                               friend[5+i]=560;
                           }
                            friend[4+i]=80;
                           if(shop[0]>0){
                               friend[4+i]=96;
                           }
                         friend[31+i]=2;
                          friend[32+i]=3;
                           grent++;
                         //hold pos
                         friend[19+i]=300+random(-100,100)-groundx;
                          friend[20+i]=300+random(-100,100)-groundy;
                          //nearest base
                          if(distbase===1){
                          friend[1+i]=random(50,150);
                          friend[2+i]=random(250,350);}
                          
                          if(distbase===2){
                          friend[1+i]=random(-50,50)+100;
                          friend[2+i]=random(-50,50)-3650;}
                          
                           if(distbase===3){
                          friend[1+i]=random(-50,50)-900;
                          friend[2+i]=random(-50,50)-1850;}
                          
                          if(distbase===4){
                          friend[1+i]=random(-50,50)+1100;
                          friend[2+i]=random(-50,50)-1850;}
                         
                        
                    }}}}
                             
                             //guards
               if(recruitGuardTime>10){troops++;monie-=unitPrice;
                for(var i =50;i<50*men+1;i+=50){
                    
                      if(recruitGuardTime>10){
                    if(friend[0+i]<1){ftt++;friend[0+i]=1;friend[6+i]=friendsp;recruitGuardTime=0;friend[3+i]=10000000; friend[10+i]=1000;
                     friend[7+i]=100;
                       friend[7+i]=100;
                          if(shop[4]>0){
                              friend[7+i]=115;
                          }
                           friend[5+i]=700;
                         if(shop[2]>0){
                               friend[5+i]=560;
                           }
                            friend[4+i]=80;
                           if(shop[0]>0){
                               friend[4+i]=96;
                           }
                        friend[30+i]=300;
                         friend[31+i]=1;
                          friend[32+i]=2;
                          guardt++;
                          //nearest base
                          if(distbase===1){
                          friend[1+i]=random(50,150);
                          friend[2+i]=random(250,350);
                            friend[19+i]=100+random(-200,200);
                          friend[20+i]=300+random(-200,200);
                              flag[5]++;
                              friend[33+i]=1;
                              if(flag[5]>20){
                                  flag[5]=20;friend[0+i]=0;
                                  ftt--;
                                  troops--;
                                       guardt--;
                                  monie+=unitPrice;
                              }
                              else{
                                     recruitSound();
                              }
                          }
                          
                          if(distbase===2){
                          friend[1+i]=random(-50,50)+100;
                          friend[2+i]=random(-50,50)-3650;
                           friend[19+i]=random(-200,200)+100;
                          friend[20+i]=random(-200,200)-3650;
                                flag[15]++;
                                friend[33+i]=2;
                                 if(flag[15]>20){
                                  flag[15]=20;friend[0+i]=0;
                                  ftt--;
                                  troops--;
                                  monie+=unitPrice;
                                   guardt--;
                              }
                                else{
                                     recruitSound();
                              }
                          }
                          
                           if(distbase===3){
                          friend[1+i]=random(-50,50)-900;
                          friend[2+i]=random(-50,50)-1850;
                         friend[19+i]=random(-200,200)-900;
                          friend[20+i]=random(-200,200)-1850;
                                 flag[25]++;
                                   friend[33+i]=3;
                                  if(flag[25]>10){
                                  flag[25]=10;friend[0+i]=0;
                                  ftt--;
                                  troops--;
                                  monie+=unitPrice;
                                   guardt--;
                              }
                                else{
                                     recruitSound();
                              }
                           }
                          
                          if(distbase===4){
                          friend[1+i]=random(-50,50)+1100;
                          friend[2+i]=random(-50,50)-1850;
                          friend[19+i]=random(-200,200)+1100;
                          friend[20+i]=random(-200,200)-1850;
                                flag[35]++;
                                   friend[33+i]=4;
                                 if(flag[35]>10){
                                  flag[35]=10;friend[0+i]=0;
                                  ftt--;
                                  troops--;
                                  monie+=unitPrice;
                                    guardt--;
                              }
                                else{
                                     recruitSound();
                              }
                          }
                         
                        
                    }}}}
                    
                     //infantry
               if(recruitTime>10){recruitSound();troops++;monie-=unitPrice;
                for(var i =50;i<50*men+1;i+=50){
                      if(recruitTime>10){
                    if(friend[0+i]<1){ftt++;friend[0+i]=1;friend[6+i]=friendsp;recruitTime=0;friend[3+i]=10000000; friend[10+i]=1000;
                        friend[30+i]=300;
                         friend[31+i]=1;
                          friend[32+i]=1;
                          inft++;
                               friend[7+i]=100;
                                 friend[7+i]=100;
                          if(shop[4]>0){
                              friend[7+i]=115;
                          }
                           friend[5+i]=700;
                         if(shop[2]>0){
                               friend[5+i]=560;
                           }
                           friend[4+i]=80;
                           if(shop[0]>0){
                               friend[4+i]=96;
                           }
                         //hold pos
                         friend[19+i]=300+random(-100,100)-groundx;
                          friend[20+i]=300+random(-100,100)-groundy;
                          //nearest base
                          if(distbase===1){
                          friend[1+i]=random(50,150);
                          friend[2+i]=random(250,350);}
                          
                          if(distbase===2){
                          friend[1+i]=random(-50,50)+100;
                          friend[2+i]=random(-50,50)-3650;}
                          
                           if(distbase===3){
                          friend[1+i]=random(-50,50)-900;
                          friend[2+i]=random(-50,50)-1850;}
                          
                          if(distbase===4){
                          friend[1+i]=random(-50,50)+1100;
                          friend[2+i]=random(-50,50)-1850;}
                         
                        
                    }}}}
                    
                    
        if(keys[84]){command=true;}
        if(keys[77]){scene="map1";command=false;}
        if(keys[82]){command=false;fireOrd=false;}
        
        if(command===true){
              if(troopsUi===1){
           if(distbase===1){
                flagg=flag[5];
                db=20;
            }
             if(distbase===2){
                flagg=flag[15];
                db=20;
            }
             if(distbase===3){
                flagg=flag[25];
                db=10;
            }
             if(distbase===4){
                flagg=flag[35];
                db=10;
            }
            fill(168, 168, 168,190);
            rect(455,50,200,160,10);
              fill(0);
              textSize(14);
              textAlign(CENTER);
                text("Infantry and guards for "+unitPrice+" gold F-Infantry G-Guards Guards="+flagg+"/"+db+ " Grenadiers and Jägers for "+unitPrice*1.25+" gold and unit upgrades C-Grenadiers V-Jägers",455,65,150,300);}
               textAlign(LEFT);
              
          }
        
        if(command===true){
            if(keys[49]){order=1;command=false;}
            if(keys[50]){order=2;direction=true;}
            if(keys[51]){holdPosT=0;order=3;command=false;}
            if(keys[52]){fireOrd=true;command=false;}
            
            
            fill(207, 207, 207);
            rect(0,30,600,30);
            fill(0, 0, 0);
            textSize(18);
            textAlign(RIGHT);
              if(troopsUi===1){
            text("Press R to return",494,211,100,200);}
              textAlign(LEFT);
             text("1=Follow me 2=Form a line and follow me 3=Hold position 4=Fire Orders",1,37,600,200); textSize(19);
             
                   if(direction===true){
                       textSize(16.4);
                       text("Use the arrow keys to determine the direction of the line.",5,67,600,200);
                         if(keys[40]){order=2;command=false;dir=1;direction=false;}
                          if(keys[38]){order=2;command=false;dir=1;direction=false;}
                             if(keys[37]){order=2;command=false;dir=2;direction=false;}
                          if(keys[39]){order=2;command=false;dir=2;direction=false;}
                         
                   }
        }
        
        if(fireOrd===true){ 
              if(troopsUi===1){
              if(distbase===1){
                flagg=flag[5];
                db=20;
            }
             if(distbase===2){
                flagg=flag[15];
                db=20;
            }
             if(distbase===3){
                flagg=flag[25];
                db=10;
            }
             if(distbase===4){
                flagg=flag[35];
                db=10;
            }
            fill(168, 168, 168,190);
            rect(455,50,200,160,10);
              fill(0);
              textSize(14);
              textAlign(CENTER);
                text("Infantry and guards for "+unitPrice+" gold F-Infantry G-Guards Guards="+flagg+"/"+db+ " Grenadiers and Jägers for "+unitPrice*1.25+" gold and unit upgrades C-Grenadiers V-Jägers",455,65,150,300);}
               textAlign(LEFT);
              
                if(keys[49]){fire=1;fireOrd=false;}
            if(keys[50]){fire=2;fireOrd=false;}
               if(keys[51]){fire=3;fireOrd=false;}
              
              fill(207, 207, 207);
            rect(0,0,600,60);
            fill(0, 0, 0);
            textSize(18);
                  textAlign(RIGHT);
                    if(troopsUi===1){
            text("Press R to return",494,211,100,200);}
              textAlign(CENTER);
             text("1=Fire at will 2=Fire When I fire 3=Use bayonets",0,37,600,200);
               textAlign(LEFT);
          }
          
        if(command===false&&fireOrd===false){
               if(troopsUi===1){
             if(distbase===1){
                flagg=flag[5];
                db=20;
            }
             if(distbase===2){
                flagg=flag[15];
                db=20;
            }
             if(distbase===3){
                flagg=flag[25];
                db=10;
            }
             if(distbase===4){
                flagg=flag[35];
                db=10;
            }
            fill(168, 168, 168,190);
            rect(455,20,200,160,10);
              fill(0);
              textSize(14);
              textAlign(CENTER);
                text("Infantry and guards for "+unitPrice+" gold F-Infantry G-Guards Guards="+flagg+"/"+db+ " Grenadiers and Jägers for "+unitPrice*1.25+" gold and unit upgrades C-Grenadiers V-Jägers",455,35,150,300);}
               textAlign(LEFT);
               
               
          }
         }
          //ui
          {
                  noFill();
              stroke(59, 59, 59,50);
              strokeWeight(300);
              if(php<pmhp*0.8){
                  ellipse(300,300,950,950);
              }
                     if(php<pmhp*0.7){
                  ellipse(300,300,850,850);
              }
              if(php<pmhp*0.6){
                  ellipse(300,300,750,750);
              }
              
                if(php<pmhp*0.5){
                  ellipse(300,300,650,650);
              }
                 if(php<pmhp*0.4){
                  ellipse(300,300,550,550);
              }
                if(php<pmhp*0.3){
                  ellipse(300,300,550,550);
              }
                if(php<pmhp*0.2){
                  ellipse(300,300,450,450);
              }
                              if(php<pmhp*0.1){
                  ellipse(300,300,350,350);
              }
              noStroke();
              
           fill(77, 77, 77);
            rect(0,0,600,30);
            fill(250, 250, 250);
            textSize(20);
            
             //distances
             bases[1]=dist(300,300,100+groundx,300+groundy);
             bases[3]=dist(300,300,100+groundx,-3650+groundy);
             bases[5]=dist(300,300,-900+groundx,-1850+groundy);
             bases[7]=dist(300,300,1100+groundx,-1850+groundy);
             if(flag[0]===2){
                 bases[1]=99999;
             }
              if(flag[10]===2){
                 bases[3]=99999;
             }
              if(flag[20]===0||flag[20]===2){
                 bases[5]=99999;
             }
              if(flag[30]===0||flag[30]===2){
                 bases[7]=99999;
             }
             
             for(var i=0; i<8;i+=2){
                 if(bases[1+i]<=bases[1]&&bases[1+i]<=bases[3]&&bases[1+i]<=bases[5]&&bases[1+i]<=bases[7]){
                     distbase=bases[2+i];
                 }
             }
             
             fill(27, 116, 224);
             ellipse(28,15,30,30);
             fill(255, 255, 255);
            if(distbase===1){
                text("A",20,23);
            }
              if(distbase===2){
                text("B",22,23);
            }
              if(distbase===3){
                text("C",21,23);
            }
              if(distbase===4){
                text("D",21,23);
            }
            
         
            text("Gold="+round(monie)+" Units="+troops+"/"+men+" Income="+income,55,23);
            if(decat===true){
             fill(77, 77, 77);
            rect(0,570,370,30);
            fill(250, 250, 250);
            textSize(20);
            text("Gold="+round(emonie)+" Units="+etroops+"/"+men+" Income="+eincome,5,593);
                           text(eshop[8]+" j "+eshop[10], 10, 550);
                       text(eshop, 70, 500,280,400);    
            }
                              fill(252, 252, 252);
                              textSize(12);
            text(this.__frameRate, 500, 13);
            
            //player hp
            php+=0.1;
if(php>pmhp){php=pmhp;}
if(php<0){
    php=1000;
    loading=500;
groundx=200;
groundy=0;
}
if(shop[22]>0){
    noFill();
    stroke(255, 255, 255);
    strokeWeight(1);
    rect(459,14,81,11,5);
    noStroke();

fill(20, 207, 67);
        rect(460,15,php/3,10,5);}
        
        if(shop[22]===0){
    noFill();
    stroke(255, 255, 255);
    strokeWeight(1);
    rect(459,14,68,11,5);
    noStroke();

fill(20, 207, 67);
        rect(460,15,php/3,10,5);}
        

            if(artyUi===1){
            noFill();
            stroke(0);
            strokeWeight(1);
             if(shop[12]>0){
             rect(4,450,11,140,5);}
              if(shop[14]>0){
              rect(34,450,11,140,5);}
            noStroke();
            fill(0, 174, 255);
            translate(15,590);
            rotate(180);
            if(shop[12]>0){
            rect(0,0,10,artyTime/10,5);}
             if(shop[14]>0){
             rect(-30,0,10,howTime/12.3,5);}
             rotate(-90);
             fill(0, 0, 0);
             textSize(16);
             if(shop[12]>0){
             text("Artillery Reload",-129,-5);}
                if(shop[14]>0){
             text("Howitzer Reload",-130,-35);}}
            resetMatrix();
            
            fill(194, 194, 194);
            ellipse(580,15,30,30);
            fill(56, 56, 56);
            rect(573,5,5,20,2);
            rect(582,5,5,20,2);
            
            if(dist(mouseX,mouseY,580,15)<15&&clicked){
               scene="settings";
            }
            
            
            for(var i=0;i<160;i+=10){
                                    if(killFeed[154]>0){
                              killFeed[4]=-1000;
                       }
               killFeed[4]--;
               if(killFeed[4+i]<0){killFeed[0+i]=0;}
     
                if(killFeed[4+i]<0&&killFeed[4+i+10]>0){
                    killFeed[4+i]=500;
                     killFeed[4+i+10]=-10;
                    killFeed[0+i]=killFeed[0+i+10];
                    killFeed[1+i]=killFeed[1+i+10];
                       killFeed[3+i]=killFeed[3+i+10];
                           killFeed[5+i]=killFeed[5+i+10];
                }
                if(killFeed[4+i]>0&&killUi===1){
                    if(killFeed[5+i]===1){
             fill(29, 204, 61,130);}   if(killFeed[5+i]===2){
             fill(237, 99, 99,130);}
             if(killFeed[4+i]>0){
            rect(390,580-i*2,200,15,2);}
                    fill(255, 255, 255,200);
                    textSize(10);
                     textAlign(LEFT);
                    text(killFeed[0+i],392,591-i*2);
                    textAlign(RIGHT);
                     text(killFeed[1+i],588,591-i*2);
                       textAlign(LEFT);
                       
                       if(killFeed[3+i]===1){
                           translate(-5,-i*2);
                           scale(1);
                              fill(161, 161, 161);
                           rect(474,585,42,2,1);
                           fill(201, 144, 52);
                           rect(473,586,40,2,10);
                           rect(464,587,14,2,10);
                           rect(464,588,9,2,10);
                           rect(462,586,6,4,1);
                            fill(161, 161, 161);
                             rect(474,586,4,1,1);
                              rect(474,584,1,3,1);
                                rect(472,587,4,1,1);
                                 rect(513,584,2,2,1);
                                  fill(255, 200, 0);
                             rect(483,585,1,3);
                               rect(496,585,1,3);
                                 rect(509,585,1,3);
                                 rect(510,587,4,1);
                                  fill(227, 227, 227);
                                  rect(512,587,4,1);
                                  rect(514,588,15,1);
                           resetMatrix();             
                          
                       }
                       
                           
                       if(killFeed[3+i]===2){
         translate(+120,181-i*2);
                 scale(0.69);
                                  fill(227, 227, 227);
                                  rect(512,583,8,8,2);
                                  rect(514,588,3,8,2);
                                    fill(222, 222, 222);
                                   rect(514,594,60,2,2);
                                     rect(520,593,53,2,2);
                                      rect(522,592,30,2,2);
                                            rect(523,591,10,2,2);
                                                fill(191, 191, 191);
                                  rect(509,582,4,10,3);
                                   rect(498,582,4,10,3);
                                    rect(498,583,12,2);
                                    rect(498,589,12,1);
                                   fill(181, 181, 181);
                                  rect(512,583,2,8,1);
                                  resetMatrix();
                       }
                       
                       if(killFeed[3+i]===3){
                           
                            translate(495,586-i*2);
    scale(0.18);
    stroke(230, 230, 230);
    strokeWeight(1);
    line(-80,5,40,5);
     line(-80,15,40,15);
     
       line(-110,-20,10,-20);
       line(-110,-10,10,-10);
       
        line(-100,25,20,25);
       line(-100,35,20,35);
      
      
    noStroke();
    
    fill(201, 201, 201);
    ellipse(60,10,20,20);
        ellipse(40,30,20,20);
            ellipse(30,-15,20,20);
    
    resetMatrix();
    
                       }
                       
                       if(killFeed[3+i]===4){
                           
                           
       translate(491,587-i*2);
       {
                 scale(0.4);
                 
                  fill(255, 183, 0,100);
                     ellipse(-4,0,60,35);
                                
                                  fill(255, 140, 0);
                                ellipse(0,0,20,20);
                                 ellipse(3,2,20,20);
                                  ellipse(-10,-3,20,20);
                                   ellipse(-8,1,20,20);
                                   
                                     fill(255, 183, 0);
                                ellipse(0,0,17,17);
                                 ellipse(3,2,17,17);
                                  ellipse(-10,-3,17,17);
                                   ellipse(-8,1,17,17);
                                   
                                    fill(255, 204, 0);
                                ellipse(0,0,12,12);
                                 ellipse(3,2,12,12);
                                  ellipse(-10,-3,12,12);
                                   ellipse(-8,1,12,12);
                                   
                                    fill(255, 255, 0);
                                ellipse(0,0,8,8);
                                  ellipse(-5,2,8,8);
                                  ellipse(-6,-3,8,8);
                                  
                                   fill(102, 102, 102,50);
                                ellipse(0,0,14,14);
                                 ellipse(-10,6,14,14);
                                   ellipse(-16,-6,14,14);
                                     ellipse(-3,-6,14,14);
                                       ellipse(4,-3,14,14);
                                         ellipse(-9,0,14,14);
                                           ellipse(0,4,14,14);
                                            ellipse(8,2,14,14);
       }
                                  resetMatrix();
                                  
                                     translate(501,584-i*2);
                                        scale(0.2);
       {
                 
                  fill(255, 183, 0,100);
                     ellipse(-4,0,60,35);
                                
                                  fill(255, 140, 0);
                                ellipse(0,0,20,20);
                                 ellipse(3,2,20,20);
                                  ellipse(-10,-3,20,20);
                                   ellipse(-8,1,20,20);
                                   
                                     fill(255, 183, 0);
                                ellipse(0,0,17,17);
                                 ellipse(3,2,17,17);
                                  ellipse(-10,-3,17,17);
                                   ellipse(-8,1,17,17);
                                   
                                    fill(255, 204, 0);
                                ellipse(0,0,12,12);
                                 ellipse(3,2,12,12);
                                  ellipse(-10,-3,12,12);
                                   ellipse(-8,1,12,12);
                                   
                                    fill(255, 255, 0);
                                ellipse(0,0,8,8);
                                  ellipse(-5,2,8,8);
                                  ellipse(-6,-3,8,8);
                                  
                                   fill(102, 102, 102,50);
                                ellipse(0,0,14,14);
                                 ellipse(-10,6,14,14);
                                   ellipse(-16,-6,14,14);
                                     ellipse(-3,-6,14,14);
                                       ellipse(4,-3,14,14);
                                         ellipse(-9,0,14,14);
                                           ellipse(0,4,14,14);
                                            ellipse(8,2,14,14);
       }
                                  resetMatrix();
                                  
                                  translate(500,590-i*2);
                                        scale(0.15);
       {
                 
                  fill(255, 183, 0,100);
                     ellipse(-4,0,60,35);
                                
                                  fill(255, 140, 0);
                                ellipse(0,0,20,20);
                                 ellipse(3,2,20,20);
                                  ellipse(-10,-3,20,20);
                                   ellipse(-8,1,20,20);
                                   
                                     fill(255, 183, 0);
                                ellipse(0,0,17,17);
                                 ellipse(3,2,17,17);
                                  ellipse(-10,-3,17,17);
                                   ellipse(-8,1,17,17);
                                   
                                    fill(255, 204, 0);
                                ellipse(0,0,12,12);
                                 ellipse(3,2,12,12);
                                  ellipse(-10,-3,12,12);
                                   ellipse(-8,1,12,12);
                                   
                                    fill(255, 255, 0);
                                ellipse(0,0,8,8);
                                  ellipse(-5,2,8,8);
                                  ellipse(-6,-3,8,8);
                                  
                                   fill(102, 102, 102,50);
                                ellipse(0,0,14,14);
                                 ellipse(-10,6,14,14);
                                   ellipse(-16,-6,14,14);
                                     ellipse(-3,-6,14,14);
                                       ellipse(4,-3,14,14);
                                         ellipse(-9,0,14,14);
                                           ellipse(0,4,14,14);
                                            ellipse(8,2,14,14);
       }
                                  resetMatrix();
                                  
                                  translate(480,591-i*2);
                                        scale(0.15);
       {
                 
                  fill(255, 183, 0,100);
                     ellipse(-4,0,60,35);
                                
                                  fill(255, 140, 0);
                                ellipse(0,0,20,20);
                                 ellipse(3,2,20,20);
                                  ellipse(-10,-3,20,20);
                                   ellipse(-8,1,20,20);
                                   
                                     fill(255, 183, 0);
                                ellipse(0,0,17,17);
                                 ellipse(3,2,17,17);
                                  ellipse(-10,-3,17,17);
                                   ellipse(-8,1,17,17);
                                   
                                    fill(255, 204, 0);
                                ellipse(0,0,12,12);
                                 ellipse(3,2,12,12);
                                  ellipse(-10,-3,12,12);
                                   ellipse(-8,1,12,12);
                                   
                                    fill(255, 255, 0);
                                ellipse(0,0,8,8);
                                  ellipse(-5,2,8,8);
                                  ellipse(-6,-3,8,8);
                                  
                                   fill(102, 102, 102,50);
                                ellipse(0,0,14,14);
                                 ellipse(-10,6,14,14);
                                   ellipse(-16,-6,14,14);
                                     ellipse(-3,-6,14,14);
                                       ellipse(4,-3,14,14);
                                         ellipse(-9,0,14,14);
                                           ellipse(0,4,14,14);
                                            ellipse(8,2,14,14);
       }
                                  resetMatrix();
                                  
                                  translate(483,583-i*2);
                                        scale(0.15);
       {
                 
                  fill(255, 183, 0,100);
                     ellipse(-4,0,60,35);
                                
                                  fill(255, 140, 0);
                                ellipse(0,0,20,20);
                                 ellipse(3,2,20,20);
                                  ellipse(-10,-3,20,20);
                                   ellipse(-8,1,20,20);
                                   
                                     fill(255, 183, 0);
                                ellipse(0,0,17,17);
                                 ellipse(3,2,17,17);
                                  ellipse(-10,-3,17,17);
                                   ellipse(-8,1,17,17);
                                   
                                    fill(255, 204, 0);
                                ellipse(0,0,12,12);
                                 ellipse(3,2,12,12);
                                  ellipse(-10,-3,12,12);
                                   ellipse(-8,1,12,12);
                                   
                                    fill(255, 255, 0);
                                ellipse(0,0,8,8);
                                  ellipse(-5,2,8,8);
                                  ellipse(-6,-3,8,8);
                                  
                                   fill(102, 102, 102,50);
                                ellipse(0,0,14,14);
                                 ellipse(-10,6,14,14);
                                   ellipse(-16,-6,14,14);
                                     ellipse(-3,-6,14,14);
                                       ellipse(4,-3,14,14);
                                         ellipse(-9,0,14,14);
                                           ellipse(0,4,14,14);
                                            ellipse(8,2,14,14);
       }
                                  resetMatrix();
       
                       }
                     
                }
            }
            if(shop[20]>0){fcap=1.5;}
            if(keys[16]){scene="stat";}
          }

          //monie
          mt+=monieT;
          if(mode===1){
          if(mt>100){
              incc=monie;
          if(flag[0]===1){monie+=flag[3];ftg+=flag[3];}
           if(flag[10]===1){monie+=flag[13];ftg+=flag[13];}
            if(flag[20]===1){monie+=flag[23];ftg+=flag[23];}
             if(flag[30]===1){monie+=flag[33];ftg+=flag[33];}
                 if(shop[18]>0){monie+=25;ftg+=25;}
             
             if(shop[16]>0){
                  if(shop[18]>0){monie+=5;ftg+=5;}
                   if(flag[0]===1){monie+=flag[3]*0.2;ftg+=flag[3]*0.2;}
           if(flag[10]===1){monie+=flag[13]*0.2;ftg+=flag[13]*0.2;}
            if(flag[20]===1){monie+=flag[23]*0.2;ftg+=flag[23]*0.2;}
             if(flag[30]===1){monie+=flag[33]*0.2;ftg+=flag[33]*0.2;}
             }
             
                eincc=emonie;
              if(flag[0]===2){emonie+=flag[3]*expert;etg+=flag[3]*expert;}
           if(flag[10]===2){emonie+=flag[13]*expert;etg+=flag[13]*expert;}
            if(flag[20]===2){emonie+=flag[23]*expert;etg+=flag[23]*expert;}
             if(flag[30]===2){emonie+=flag[33]*expert;etg+=flag[33]*expert;}
               if(eshop[18]>0){emonie+=25*expert;etg+=25*expert;}
             
             if(eshop[16]>0){
                  if(eshop[18]>0){emonie+=5*expert;etg+=5*expert;}
                   if(flag[0]===2){emonie+=flag[3]*0.2*expert;etg+=flag[3]*0.2*expert;}
           if(flag[10]===2){emonie+=flag[13]*0.2*expert;etg+=flag[13]*0.2*expert;}
            if(flag[20]===2){emonie+=flag[23]*0.2*expert;etg+=flag[23]*0.2*expert;}
             if(flag[30]===2){emonie+=flag[33]*0.2*expert;etg+=flag[33]*0.2*expert;}
             }
             
              mt=0;
              income=monie-incc;
               eincome=emonie-eincc;
          }}
          if(keys[66]){scene="shop";}
  
                           resetMatrix();       
                           if(mode===1){
        if(eincome<50&&firstSpawn<-110||income<50&&firstSpawn<-110){
            scene="finish";
        }}
          if(mode===2){
        if(etroops<=0){
            scene="finish";
            income=99;
        }
               if(troops<=0&&firstSpawn<-1000&&php<=5){
            scene="finish";
            eincome=99;
        }
          }
        if(tutorial<11&&tutorial>0){emonie=-9999;}
                if(tutorial<9&&tutorial>0){monie=0;}
        if(tutorial<9&&tutorial>0){command=false;}
        //tutorial
        if(tutorial>0&&tutorial<13)
        {
            if(tutorial>0&&tutorial<9){
                    fill(191, 191, 191);
                    rect(375,30,80,40,5);
                    fill(0);
                    textSize(17);
                    textAlign(CENTER);
                    text(" Click to continue",365,33,100,100);
                    
                    if(mouseX>375&&mouseY>30&&mouseX<455&&mouseY<70&&clicked){tutorial++;}
            }
             if(tutorial>0&&tutorial>=9){
                    fill(191, 191, 191);
                    rect(350,100,80,40,5);
                    fill(0);
                    textSize(17);
                    textAlign(CENTER);
                    text(" Click to continue",340,103,100,100);
                    
                    if(mouseX>350&&mouseY>100&&mouseX<440&&mouseY<140&&clicked){tutorial++;}
            }
            fill(255, 255, 255);
                textSize(30);
            if(tutorial===1){
                text("Welcome to the tutorial, click on this button to continue.",20,40,350,200);
            }
              if(tutorial===2){
                text("Use WASD to move and click to shoot.",20,40,350,200);
            }
            
               if(tutorial===3){
                text("Reloading this firearm takes a while so lets go over the UI.",20,40,350,200);
            }
              if(tutorial===4){
                      textSize(20);
                text("This will show the closest base to you.",20,50,350,200);
                stroke(255, 255, 255);
                strokeWeight(6);
                line(30,30,150,50);
                noStroke();
            }
            
            if(tutorial===5){
                      textSize(20);
                text("This will show your gold, units, and income.",20,50,350,200);
                  text("This will show your health.",220,200,350,200);
                stroke(255, 255, 255);
                strokeWeight(6);
                line(200,30,200,50);
                 line(495,30,420,190);
                noStroke();
            }
            
                        if(tutorial===6){
                      textSize(20);
                text("This will show you what keys to use to recruit soldiers, the price, and the number of guards at the closest base. You will need to buy upgrades to recruit Grenadiers and Jägers.",20,50,350,200);
                stroke(255, 255, 255);
                strokeWeight(6);
                line(450,130,360,60);
                noStroke();
            }
                         if(tutorial===7){
                      textSize(20);
                text("This will bring you to the settings and pause the game. In the settings you can turn off parts of the UI.",20,50,350,200);
                stroke(255, 255, 255);
                strokeWeight(6);
                line(570,30,360,60);
                noStroke();
            }
            
            if(tutorial===8){
                      textSize(20);
                text("Now lets go over the key controls. Use M to open the map and B to open the shop.",20,50,350,200);

            }
            
                  if(tutorial===9){
                              if(monie>500){monie=500;}
        if(troops>=5){monie=0;}
                      textSize(20);
                      if(command===false){
                text("Hold F to recruit Infantry. Press T to open troop commands.",10,60,300,200);
}
 if(command===true){
                text("Use the number keys to select orders.",10,90,300,200);
}
            }
            
             if(tutorial===10){
                              if(monie>500){monie=500;}
        if(troops>=15){monie=0;}
                      textSize(20);
                    
                text("Use the troop commands to bring you troops to a flag that is not owned. Remember to use the map to see where you are. Once your men capture a flag press continue.",10,60,300,200);

            }
            
              if(tutorial===11){
                      textSize(20);
                    if(enemydec===3){enemydec=1;}
                    if(etroops>40){emonie=0;}
                    if(monie>3000){monie=3000;}
                text("Use G to hire defenders. You can hire 10. Stay here to defend it against enemy attacks. Continue once the enemies arrive and are defeated.",10,60,300,200);

            }
            
             if(tutorial===12){
                      textSize(20);
                text("The goal of the game is to capture all of the bases. Your next move would be to capture bases C and D. This is where the tutorial ends. Good Luck!",10,60,300,200);

            }
            
            
            textAlign(LEFT);
        }
    }

    if(scene==="stat"){
        
        score=round(ftg/800+eded-fded+ftt/5);
        escore=round(etg/800+fded-eded+ett/5);
        sscore=score-escore;
        
         background(46, 45, 82);
    noStroke();
    fill(232, 231, 208,60);
    rect(0,-50,3000,700,5);
    for(var i=0;i<61;i++){
        ellipse(3,i*10,10,10);
         ellipse(597,i*10,10,10);
    }
    
        fill(0);
        textSize(20);
        text("Back",7,18);
        if(clicked&&mouseX>0&&mouseY>0&&mouseX<50&&mouseY<20){scene="LineBattle";}
    textFont(createFont("cursive"),60);
    textAlign(CENTER);
   textFont(createFont("cursive"),25);
    text("Player",150,40);
      text("Deaths="+fded,150,70);
     text("Kills="+eded,150,100);
     text("Total Troops="+ftt,150,130);
       text("Total Gold="+ftg,150,160);
       
         text("Enemy",450,40);
      text("Deaths="+eded,450,70);
     text("Kills="+fded,450,100);
     text("Total Troops="+ett,450,130);
       text("Total Gold="+etg,450,160);
       
       //troop kills
       translate(0,-10);
       text("Player",150,240);
             text("Infantry="+inft,150,270);
     text("Kills="+infk,150,300);
     text("Deaths="+infd,150,330);
       text("Guards="+guardt,150,360);
            text("Kills="+guardk,150,390);
     text("Deaths="+guardd,150,420);
          text("Grenadiers="+grent,150,450);
            text("Kills="+grenk,150,480);
     text("Deaths="+grend,150,510);
     text("Jägers="+jagt,150,540);
            text("Kills="+jagk,150,570);
     text("Deaths="+jagd,150,600);
       
       text("Enemy",450,240);
         text("Infantry="+einft,450,270);
     text("Kills="+einfk,450,300);
     text("Deaths="+einfd,450,330);
       text("Guards="+eguardt,450,360);
            text("Kills="+eguardk,450,390);
     text("Deaths="+eguardd,450,420);
          text("Grenadiers="+egrent,450,450);
            text("Kills="+egrenk,450,480);
     text("Deaths="+egrend,450,510);
     text("Jägers="+ejagt,450,540);
            text("Kills="+ejagk,450,570);
     text("Deaths="+ejagd,450,600);
       
       resetMatrix();
       textSize(35);
        text("Score="+sscore,150,170,300,300);
      textAlign(LEFT);
     
    
    }
    
    if(scene==="stat2"){
        
        score=round(ftg/800+eded-fded+ftt/5);
        escore=round(etg/800+fded-eded+ett/5);
        sscore=score-escore;
        
         background(46, 45, 82);
    noStroke();
    fill(232, 231, 208,60);
    rect(0,-50,3000,700,5);
    for(var i=0;i<61;i++){
        ellipse(3,i*10,10,10);
         ellipse(597,i*10,10,10);
    }
    
        fill(0);
        textSize(20);
        text("Back",7,18);
        if(clicked&&mouseX>0&&mouseY>0&&mouseX<50&&mouseY<20){scene="finish";}
    textAlign(CENTER);
   textFont(createFont("cursive"),25);
    text("Player",150,40);
      text("Deaths="+fded,150,70);
     text("Kills="+eded,150,100);
     text("Total Troops="+ftt,150,130);
       text("Total Gold="+ftg,150,160);
       
         text("Enemy",450,40);
      text("Deaths="+eded,450,70);
     text("Kills="+fded,450,100);
     text("Total Troops="+ett,450,130);
       text("Total Gold="+etg,450,160);
       
       //troop kills
       translate(0,-10);
       text("Player",150,240);
             text("Infantry="+inft,150,270);
     text("Kills="+infk,150,300);
     text("Deaths="+infd,150,330);
       text("Guards="+guardt,150,360);
            text("Kills="+guardk,150,390);
     text("Deaths="+guardd,150,420);
          text("Grenadiers="+grent,150,450);
            text("Kills="+grenk,150,480);
     text("Deaths="+grend,150,510);
     text("Jägers="+jagt,150,540);
            text("Kills="+jagk,150,570);
     text("Deaths="+jagd,150,600);
       
       text("Enemy",450,240);
         text("Infantry="+einft,450,270);
     text("Kills="+einfk,450,300);
     text("Deaths="+einfd,450,330);
       text("Guards="+eguardt,450,360);
            text("Kills="+eguardk,450,390);
     text("Deaths="+eguardd,450,420);
          text("Grenadiers="+egrent,450,450);
            text("Kills="+egrenk,450,480);
     text("Deaths="+egrend,450,510);
     text("Jägers="+ejagt,450,540);
            text("Kills="+ejagk,450,570);
     text("Deaths="+ejagd,450,600);
       
       resetMatrix();
       textSize(35);
        text("Score="+sscore,150,170,300,300);
      textAlign(LEFT);
     
    
    }

    if(scene==="finish"){
        
        score=round(ftg/800+eded-fded+ftt/5);
        escore=round(etg/800+fded-eded+ett/5);
        sscore=score-escore;
        
         background(46, 45, 82);
    noStroke();
    fill(232, 231, 208,60);
    rect(150,-50,300,700,5);
     rect(170,113,260,350,5);
    for(var i=0;i<61;i++){
        ellipse(150,i*10,10,10);
         ellipse(450,i*10,10,10);
    }
    fill(0, 0, 0);
    textFont(createFont("cursive"),60);
    textAlign(CENTER);
    if(eincome<40){
        
         if(escore>score){
              textSize(40);
    text("Pyrrhic Victory",300,70);}
    
    if(escore>score*0.9&&escore<score){
              textSize(45);
    text("Close Victory",300,70);}
    
        if(escore>score*0.7&&escore<score*0.9){
              textSize(60);
    text("Victory",300,70);}
    
     if(escore<score*0.7){
              textSize(37);
    text("Decisive Victory",300,70);}
        
    }
    else{ 
        if(score>escore){
               textSize(34);
        text("Very Close Defeat",300,70);}
        if(score>escore*0.75&&score<=escore){
             textSize(47);
        text("Close Defeat",300,70);}
         if(score>escore*0.5&&score<=escore*0.75){
        text("Defeat",300,70);
       }
          if(score<escore*0.5){
                 textSize(38);
        text("Decisive Defeat",300,70);}
    }
    
       textFont(createFont("cursive"),20);
            text("Next",300,590);
         if(clicked&& mouseX>240&&mouseY>560&&mouseX<360&&mouseY<600){scene="stat2";}
   textFont(createFont("cursive"),25);
    text("Player",300,140);
      text("Deaths="+fded,300,170);
     text("Kills="+eded,300,200);
     text("Total Troops="+ftt,300,230);
       text("Total Gold="+ftg,300,260);
       
         text("Enemy",300,290);
      text("Deaths="+eded,300,320);
     text("Kills="+fded,300,350);
     text("Total Troops="+ett,300,380);
       text("Total Gold="+etg,300,410);
       
       textSize(35);
        text("Score="+sscore,150,420,300,300);
      textAlign(LEFT);
     
    
    }

    if(scene==="shop"){
    fill(237, 220, 147);
    rect(50,30,500,570);
    
    fill(0);
    textSize(20);
      textAlign(CENTER);
    text("Back",300,595);
    if(clicked&&mouseX>264&&mouseY>575&&mouseX<324&&mouseY<600){scene="LineBattle";}
    
    for( var i=0;i<8;i+=2){
            fill(130, 130, 130);
        
        ellipse(120+i*60,140,100,100);
                   if(shop[0+i]===0){
                  fill(173, 173, 173);}
                          if(shop[0+i]>0){
            fill(35, 196, 24);
        }
                   ellipse(120+i*60,140,90,90);

    }
    
        for( var i=8;i<16;i+=2){
            fill(130, 130, 130);
        
        ellipse(-360+i*60,260,100,100);
                   if(shop[0+i]===0){
                  fill(173, 173, 173);}
                          if(shop[0+i]>0){
            fill(35, 196, 24);
        }
                   ellipse(-360+i*60,260,90,90);

    }
    
        for( var i=16;i<24;i+=2){
            fill(130, 130, 130);
        ellipse(-840+i*60,380,100,100);
                   if(shop[0+i]===0){
                  fill(173, 173, 173);}
                          if(shop[0+i]>0){
            fill(35, 196, 24);
        }
                   ellipse(-840+i*60,380,90,90);

    }
    
        textSize(60);
        fill(0, 0, 0);
          text("SHOP",300,80);
        if(dist(mouseX,mouseY,120,140)<50){
             textSize(30);
            text("Larger Caliber "+shop[1]+" Gold",300,470);
             textSize(24);
              text("+20% to ranged damage.",300,500);
              if(clicked&&monie>=shop[1]&&shop[0]===0){shop[0]=1;
                  monie-=shop[1];buySound();
              }
        }
        if(dist(mouseX,mouseY,240,140)<50){
             textSize(30);
            text("Speed Loading "+shop[3]+" Gold",300,470);
            textSize(24);
              text("-20% to reload time.",300,500);
                if(clicked&&monie>=shop[3]&&shop[2]===0){shop[2]=2;monie-=shop[3];buySound();}
        }
        if(dist(mouseX,mouseY,360,140)<50){
             textSize(30);
            text("Medkit "+shop[5]+" Gold",300,470);
               textSize(24);
              text("+15% to hitpoints.",300,500);
                if(clicked&&monie>=shop[5]&&shop[4]===0){shop[4]=2;monie-=shop[5];buySound();}
        }
        if(dist(mouseX,mouseY,480,140)<50){
             textSize(30);
            text("Large Bayonet "+shop[7]+" Gold",300,470);
              textSize(24);
              text("+15% to melee damage.",300,500);
                if(clicked&&monie>=shop[7]&&shop[6]===0){shop[6]=2;monie-=shop[7];buySound();}
        }
        
        //row 2
        if(dist(mouseX,mouseY,120,260)<50){
             textSize(30);
            text("Grenadiers "+shop[9]+" Gold",300,470);
             textSize(24);
              text("Grenadiers do more melee damage and have more hitpoints.",100,480,400,200);
              if(clicked&&monie>=shop[9]&&shop[8]===0){shop[8]=2;monie-=shop[9];buySound();}
        }
        if(dist(mouseX,mouseY,240,260)<50){
             textSize(30);
            text("Jägers "+shop[11]+" Gold",300,470);
            textSize(23);
             text("Jägers have a faster loading time, do more damage, and have more range. They have slightly lower melee damage.",100,480,400,200);
                if(clicked&&monie>=shop[11]&&shop[10]===0){shop[10]=2;monie-=shop[11];buySound();}
        }
        if(dist(mouseX,mouseY,360,260)<50){
             textSize(30);
            text("Artillery "+shop[13]+" Gold",300,470);
               textSize(22);
        text("Artillery fires shells from offscreen that can damage large groups of enemies. It is less accurate than muskets but has no friendly fire. Artillery fires automatically.",50,480,500,200);
                if(clicked&&monie>=shop[13]&&shop[12]===0){shop[12]=2;monie-=shop[13];buySound();}
        }
        if(dist(mouseX,mouseY,480,260)<50){
             textSize(30);
            text("Explosive Howitzer "+shop[15]+" Gold",300,470);
              textSize(22);
              text("The explosive howitzer fires large shells from offscreen that can damage very large groups of enemies. It is not accurate but has no friendly fire. The howitzer fires automatically.",50,480,500,200);
                if(clicked&&monie>=shop[15]&&shop[14]===0){shop[14]=2;monie-=shop[15];buySound();}
        }
        
         //row 3
        if(dist(mouseX,mouseY,120,380)<50){
             textSize(30);
            text("Investing "+shop[17]+" Gold",300,470);
             textSize(24);
              text("+20% to income.",100,480,400,200);
              if(clicked&&monie>=shop[17]&&shop[16]===0){shop[16]=2;monie-=shop[17];buySound();}
        }
        if(dist(mouseX,mouseY,240,380)<50){
             textSize(30);
            text("More gold "+shop[19]+" Gold",300,470);
            textSize(24);
             text("+25 to income.",100,480,400,200);
                if(clicked&&monie>=shop[19]&&shop[18]===0){shop[18]=2;monie-=shop[19];buySound();}
        }
        if(dist(mouseX,mouseY,360,380)<50){
             textSize(30);
            text("Flag capture speed "+shop[21]+" Gold",300,470);
               textSize(22);
        text("50% faster capture speed for flags.",50,480,500,200);
                if(clicked&&monie>=shop[21]&&shop[20]===0){shop[20]=2;monie-=shop[21];buySound();}
        }
        if(dist(mouseX,mouseY,480,380)<50){
             textSize(30);
            text("Personal upgrade "+shop[23]+" Gold",300,470);
              textSize(22);
              text("+20% to personal speed, reload speed, damage, and hitpoints. Removes speed penalty when reloading.",50,480,500,200);
                if(clicked&&monie>=shop[23]&&shop[22]===0){shop[22]=2;monie-=shop[23];buySound();}
        }
          textAlign(LEFT);
    
    
    
         //ui
          {
           fill(77, 77, 77);
            rect(0,0,600,30);
            fill(250, 250, 250);
            textSize(20);
            text("Gold="+round(monie)+" Units="+troops+"/"+men+" Income="+income,5,23);
            if(decat===true){
                  fill(252, 252, 252);
            text(this.__frameRate, 532, 23);
               text(eshop[8]+" j"+eshop[10], 10, 550);
            }
          }
            }

    if(scene==="map1"){
         fill(181, 169, 90);
        rect(50,0,500,600,2);
        fill(201, 188, 102);
        rect(100,55,400,512,2);
        fill(0);
        textSize(20);
        text("Back",53,18);
        if(clicked&&mouseX>50&&mouseY>0&&mouseX<100&&mouseY<20){scene="LineBattle";}
        
        //points
        {
        if(flag[0]===1){
        capPoint(305,505,"A",-5,4,1);}
         if(flag[0]===2){
        capPoint(305,505,"A",-5,4,2);}
                 if(flag[10]===2){
        capPoint(305,110,"B",-1,4,2);}
          if(flag[10]===1){
        capPoint(305,110,"B",-1,4,1);}
          if(mode===1){
                if(flag[20]===1){
        capPoint(205,290,"C",-5,4,1);}
        if(flag[20]===2){
        capPoint(205,290,"C",-5,4,2);}
        if(flag[20]===0){
        capPoint(205,290,"C",-5,4,3);}
           if(flag[30]===0){
        capPoint(405,290,"D",-3,4,3);}
          if(flag[30]===1){
        capPoint(405,290,"D",-3,4,1);}
          if(flag[30]===2){
        capPoint(405,290,"D",-3,4,2);}}}
        
        //player
        translate(-groundx/10+325,-groundy/10+505);
        {
fill(0, 255, 26);
            ellipse(0,0,20,20);
        }
        resetMatrix();
         if(tutorial===8){
             textAlign(CENTER);
             fill(255, 255, 255);
                      textSize(25);
                text("The circles show the bases. Blue is yours, red is the enemy, and white is unclaimed. The green circle is where you are.",125,320,350,200);
                      textSize(20);
                  text("Press back to return",125,150,350,200);
                                stroke(255, 255, 255);
                strokeWeight(6);
                line(100,10,300,145);
                noStroke();
 textAlign(LEFT);
            }
    }

clicked=false;
};


keyPressed =function() {
    keys[keyCode] = true;
  
};

keyReleased =function() {
    keys[keyCode] = false;

};

mouseClicked=function(){

clicked=true;

};

mouseReleased=function(){


clicked=true;

};

}
