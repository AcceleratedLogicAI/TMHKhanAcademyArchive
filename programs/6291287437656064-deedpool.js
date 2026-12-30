var x=0;
var y=0;



scale(1.0,1.0);


translate(x,y);
var draw = function() {
if(keyPressed){
      if(key ==='a' || key ==='A'){
           (x=x-50);
         }
      }

//swords
pushMatrix();
translate(x+64,y+-62);
rotate(45);
fill(0);  
fill(140, 125, 125);
rect(196,127,142,15,1);


popMatrix();



pushMatrix();
translate(x+-92,y+240);
rotate(-45);
fill(140, 125, 125);
rect(210,214,110,15,1);


popMatrix();

//Swords
fill(150, 150, 150);
//Body
fill(156, 0, 0);
arc(   x+201, y+248, 133, 85, 232, 309);
rect(   x+155,y+211,90,75,15);
fill(0, 0, 0);
rect(x+155,y+213,16,72,126);
rect(x+228,y+212,16,73,20);
rect(x+220,y+232,19,25,4);
rect(x+161,y+231,19,25,4);


//head
//legs
fill(156, 0, 0);
rect(x+155,y+289,42,88,34);
rect(x+200,y+289,42,88,34);
rect(x+155,y+274,87,42,35);
fill(156,0,0);
arc(x+192,y+322,218,49,88,109);
arc(x+192,y+320,218,49,88,109);
arc(x+192,y+319,218,49,88,109);
arc(x+192,y+318,218,49,88,109);
arc(x+192,y+317,218,49,88,109);
fill(0, 0, 0);
ellipse(x+174,y+368,48,20);
ellipse(x+225,y+368,48,20);


strokeWeight (0);
fill(156, 0, 0);
ellipse(x+202,y+111,177,196);
//eyes
fill(0, 0, 0);
arc(x+161,y+108,59,59,59,59);
ellipse(x+161,y+108,74,84);
ellipse(x+245,y+108,74,84);
fill(245, 240, 245);
arc(x+161,y+108,52,45,-201,30);
arc(x+248,y+108,52,45,-201,30);

fill(156, 0, 0);
strokeWeight(0);
arc(x+220, y+28, 83, 36, 230, 337);
arc(x+228, y+32, 42, 36, 641, 699);
arc(x+160, y+51, 21, 56, 499, 594);
arc(x+242, y+45, 16, 56, 315, 415);
//belt
fill(176, 84, 58);
rect(x+156,y+274,86,15,409);
rect(x+187,y+268,26,26,409);
fill(156, 0, 0);
ellipse(x+200,y+282,30,30);
fill(0, 0, 0);
ellipse(x+200,y+282,22,22);
fill(156, 0, 0);
rect(x+198,y+271,5,21);
fill(255, 255, 255);
ellipse(x+194,y+282,5,8);
ellipse(x+206,y+282,5,8);


//arms
pushMatrix();
translate(x+360,y+-96);
rotate(67);
fill(0);  
fill(156, 0, 0);
rect(237,214,77,29,35);
fill(0, 0, 0);
rect(237,214,22,29,35);
popMatrix();

pushMatrix();
translate(x+414,y+13);
rotate(99);
fill(0);  
fill(156, 0, 0);
rect(237,214,77,29,35);
fill(0, 0, 0);
rect(237,214,25,28,35);
//strap
popMatrix();

pushMatrix();
translate(x+-139,y+206);
rotate(-45);
fill(176, 84, 58);
rect(156,261,106,11,420);


popMatrix();
};
