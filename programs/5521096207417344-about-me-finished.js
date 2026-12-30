//https://www.khanacademy.org/computer-programming/khan-outfitters-we-need-devs/5777393509122048?qa_expand_key=ag5zfmtoYW4tYWNhZGVteXJACxIIVXNlckRhdGEiHWthaWRfNzQ0MDI4MjkyMTk0ODIzNjM2NzAwNTcwDAsSCEZlZWRiYWNrGICA25GGiaQJDA&qa_expand_type=reply

//sign up there for a game









var e = color(0, 255, 255);
var o = color(0, 51, 255);

var light = function () {

for(var r = 0; r < 600; r++) {

stroke(lerpColor(e,o,r/600),150);
line(0,r,600,r);

}

};
var sonic2 = function () {
noStroke();

fill(255,210,0);
rect(472,184,21,8);

fill(255,0,0);
arc(463,209,143,41,-90,90);

arc(476,297,38,110,0,180);

arc(476,270,38,36,180,360);
rect(457,270,38,17);

fill(255);
rect(457,285,38,17);
ellipse(482,209,15,40);


fill(255);
ellipse(443,209,23,44);
ellipse(456,209,23,44);

ellipse(443,275,23,44);
ellipse(456,275,23,44);

strokeWeight(13);
stroke(0,70,255);
line(346,234,434,274);
line(346,216,440,207);

stroke(255, 194, 156);
line(290,230,270,274);
line(208,247,270,274);
line(340,200,411,144);


strokeWeight(1);
noStroke();
fill(255);
ellipse(204,244,30,30);


ellipse(413,144,30,30);




fill(0,70,255);
ellipse(324,220,70,50);

fill(255, 194, 156);
ellipse(322,227,50,30);



fill(0,70,255);

triangle(311,33,225,168,300,203);
triangle(406,55,243,140,300,209);
triangle(405,173,309,129,300,214);

fill(0, 59, 207);
triangle(195,187,236,153,300,214);
triangle(291,97,236,177,300,158);

fill(255, 194, 156);
triangle(210,181,236,160,300,214);
triangle(287,115,236,177,300,158);

fill(0,70,255);
ellipse(274,177,90,90);

fill(255, 255, 255);
arc(258,156,90,90,-4,115);

fill(0, 255, 26);
ellipse(282,166,10,10);
ellipse(258,181,10,10);

fill(0, 0, 0);
ellipse(282,166,6,6);
ellipse(258,181,6,6);


fill(255, 194, 156);
arc(274,177,90,90,-4,115);

fill(255, 255, 255);
arc(298,190,25,25,-65,115);

fill(0, 0, 0);
ellipse(271,180,18,8);

fill(255,255,255,100);



};

var effect = function () {
    noStroke();
    fill(255);
    ellipse(279,162,3,5);
    ellipse(255,178,3,5);
    
    stroke(255, 255, 255);
    fill(255,255,255,100);
    ellipse(327,166,10,10);
    ellipse(322,139,8,8);
    ellipse(353,133,15,15);
     ellipse(332,103,17,17);
     ellipse(362,77,20,20);    
    ellipse(339,35,25,25); 
    
    noFill();
    arc(327,166,3,3,239,350);
    arc(322,139,4,4,239,350);
    arc(353,133,10,10,239,350);
     arc(332,103,8,8,239,350);
     arc(362,77,10,10,239,350);    
    arc(339,35,15,15,239,350); 
    
    
    noStroke();
    fill(255,255,255,100);
    triangle(600,0,0,400,0,600);
    triangle(600,0,0,600,300,600);
    
    
};


var x = 0;
var y = 0;
var stawp = 20;
//var frameCount = 0;

var chaosx = 0;
var chaosy = 55;


var swing = 1;

var head = 67;
var eyes = 15;
var scared = 0;

var sonicX = -142;

var sonicY = 227;

var a = color(0, 17, 255);
var b = color(0, 119, 255);

var sky = color(140,225,255);

var spin = 0;
var spun = 1;

var drop = -300;
var dropped = 1;

var fade = 0;

var spin2 = 0;
var spun2 = 1;


var timer = 0;
var background_transition = 255;

var titlescreen = function() {

    background(sky);
   noStroke();
fill(0,128,255);
rect(0,490,600,110);
     fill(205, 130, 0);
   rect(-1,465,301,151);
   
   fill(155,80,0);
   rect(0,465,50,50);
   rect(100,465,50,50);
   rect(200,465,50,50);
   
   rect(50,515,50,50);
   rect(150,515,50,50);
   rect(250,515,50,50);
   
   rect(0,565,50,50);
   rect(100,565,50,50);
   rect(200,565,50,50);
   
   fill(0,255,0);
   quad(-1,380,-1,440,301,440,231,380);
   
   
   fill(0,220,0);
   rect(0,440,300,25);
   
   
  
   triangle(0,465,30,465,15,510);
   
   triangle(30,465,60,465,45,510);
   
      triangle(60,465,90,465,75,510);
   
      triangle(90,465,120,465,105,510);
   
      triangle(120,465,150,465,135,510);
   
   
      triangle(150,465,180,465,165,510);
   
      triangle(180,465,210,465,195,510);
   
      triangle(210,465,240,465,225,510);
   
      triangle(240,465,270,465,255,510);
   
     triangle(270,465,300,465,285,510);
   



   };

var tr = function() {
    
    
    
        background(sky);
   
   
   fill(0,128,255);
   rect(0,490,600,110);
   
   
      pushMatrix();


   
   noStroke();
   
  
  
   fill(255, 255, 217);
   ellipse(300,145+drop,250,250);
   
   fill(255, 255, 0);
   ellipse(308,151+drop,230,230);
   
      fill(255, 205, 0);
   ellipse(305,145+drop,180,180);
   
      fill(sky);
   ellipse(300,146+drop,160,160);
   
   
  if (drop < -200) {dropped = 5;}
   
   if (drop > 0) {dropped = 0;}
   
   
drop = drop + dropped;
  
   
    popMatrix();

   
   
     fill(205, 130, 0);
   rect(-1,465,301,151);
   
   fill(155,80,0);
   rect(0,465,50,50);
   rect(100,465,50,50);
   rect(200,465,50,50);
   
   rect(50,515,50,50);
   rect(150,515,50,50);
   rect(250,515,50,50);
   
   rect(0,565,50,50);
   rect(100,565,50,50);
   rect(200,565,50,50);
   
   fill(0,255,0);
   quad(-1,380,-1,440,301,440,231,380);
   
   
   fill(0,220,0);
   rect(0,440,300,25);
   
   
  
   triangle(0,465,30,465,15,510);
   
   triangle(30,465,60,465,45,510);
   
      triangle(60,465,90,465,75,510);
   
      triangle(90,465,120,465,105,510);
   
      triangle(120,465,150,465,135,510);
   
   
      triangle(150,465,180,465,165,510);
   
      triangle(180,465,210,465,195,510);
   
      triangle(210,465,240,465,225,510);
   
      triangle(240,465,270,465,255,510);
   
     triangle(270,465,300,465,285,510);
   

    fill(0, 0, 0, fade-350);
    textSize(60);
    text("About me", 175, 170);
    
    fade += 5;

};

var tr2 = function() {
    
    
    
        background(sky);
   



   
   noStroke();
   
   fill(0, 128, 255);
  rect(0,490,600,110);
  
   fill(255, 255, 217);
   ellipse(300,150,250,250);
   
   fill(255, 255, 0);
   ellipse(308,156,230,230);
   
      fill(255, 205, 0);
   ellipse(305,150,180,180);
   
      fill(sky);
   ellipse(300,151,160,160);

   
   
   
   fill(205, 130, 0);
   rect(-1,465,301,151);
   
   fill(155,80,0);
   rect(0,465,50,50);
   rect(100,465,50,50);
   rect(200,465,50,50);
   
   rect(50,515,50,50);
   rect(150,515,50,50);
   rect(250,515,50,50);
   
   rect(0,565,50,50);
   rect(100,565,50,50);
   rect(200,565,50,50);
   
   fill(0,255,0);
   quad(-1,380,-1,440,301,440,231,380);
   
   
   fill(0,220,0);
   rect(0,440,300,25);
   
   
  
   triangle(0,465,30,465,15,510);
   
   triangle(30,465,60,465,45,510);
   
      triangle(60,465,90,465,75,510);
   
      triangle(90,465,120,465,105,510);
   
      triangle(120,465,150,465,135,510);
   
   
      triangle(150,465,180,465,165,510);
   
      triangle(180,465,210,465,195,510);
   
      triangle(210,465,240,465,225,510);
   
      triangle(240,465,270,465,255,510);
   
     triangle(270,465,300,465,285,510);
   

    fill(0, 0, 0);
    textSize(60);
    text("About me", 175, 170);
    
    //130
    //227
    

//shadow
fill(0,0,0,70);
ellipse(sonicX+-24,sonicY+174,194,40);

/** SHOES **/
strokeWeight(1);
noStroke();

fill(255, 0, 0);
bezier(sonicX+62,sonicY+117,sonicX-10,sonicY+285,sonicX+190,sonicY+15,sonicX-10,sonicY+135);

bezier(sonicX-77,sonicY+117,sonicX-10,sonicY+285,sonicX-210,sonicY+15,sonicX-1,sonicY+135);

bezier(sonicX-10,sonicY+160,sonicX-152,sonicY+214,sonicX-1,sonicY+96,sonicX+51,sonicY+174);

/**QUILLS**/
//shading
fill(0,40,225);
bezier(sonicX+-80,sonicY+82,sonicX+-94,sonicY+-25,sonicX+24,sonicY+-90,sonicX+34,sonicY+6);


bezier(sonicX+-135,sonicY+-41,sonicX+5,sonicY+-97,sonicX+36,sonicY+-25,sonicX+27,sonicY+4);   

bezier(sonicX+-131,sonicY+29,sonicX+-126,sonicY+-13,sonicX+-32,sonicY+-79,sonicX+23,sonicY+12); 


//normal

fill(0,70,255);
bezier(sonicX+-71,sonicY+70,sonicX+-94,sonicY+-25,sonicX+24,sonicY+-90,sonicX+34,sonicY+6);


bezier(sonicX+-120,sonicY+-44,sonicX+5,sonicY+-97,sonicX+36,sonicY+-25,sonicX+27,sonicY+4);   

bezier(sonicX+-120,sonicY+20,sonicX+-112,sonicY+-13,sonicX+-32,sonicY+-79,sonicX+23,sonicY+12); 



    





   //torso
   fill(0,40,225);
     ellipse(sonicX-4,sonicY+73,44,85);
   
   
   fill(0,70,255);
   ellipse(sonicX-3,sonicY+72,41,78);
   
   //back quill
fill(0,40,225);
triangle(sonicX+-37,sonicY+35,sonicX+-43,sonicY+106,sonicX+-13,sonicY+60);    
   
   fill(0,70,255);
triangle(sonicX+-37,sonicY+35,sonicX+-37,sonicY+89,sonicX+-5,sonicY+60);  
   
   ellipse(sonicX+-21,sonicY+46,35,35);
   
   
   
   
   /**EYE CREASES**/


fill(0,40,225);
ellipse(sonicX+28,sonicY+11,19,13);
 
 fill(0,70,255);
ellipse(sonicX+25,sonicY+9,15,9);
 
   strokeWeight(2);
   stroke(0, 20, 225);
      noFill();
bezier(sonicX+-13,sonicY+30,sonicX+-93,sonicY+-66,sonicX+27,sonicY+-3,sonicX+14,sonicY+-2);
   
   
   /**EYES**/
    strokeWeight(1);
   noStroke();
     fill(160);
bezier(sonicX+4,sonicY+38,sonicX+-64,sonicY+-34,sonicX+0,sonicY+-6,sonicX+32,sonicY+17);
  
   fill(255, 255, 255);
bezier(sonicX+4,sonicY+38,sonicX+-55,sonicY+-25,sonicX+0,sonicY+-2,sonicX+32,sonicY+20);


/**pupil**/
    fill(0,255,0);
 ellipse(sonicX+17,sonicY+15,6,16);

    fill(0,0,0);
 ellipse(sonicX+17,sonicY+15,3,10);
   
       fill(255, 255, 255);
 ellipse(sonicX+17,sonicY+12,2,8);
   
   
   
   /**skin**/
   fill(205, 150, 88);
    ellipse(sonicX+8,sonicY+72,26,51);
   
    arc(sonicX+0,sonicY+25,52,36,-6,229);


   fill(255, 200, 138);
    ellipse(sonicX+9,sonicY+71,22,47);
   
    arc(sonicX+0,sonicY+25,48,30,-6,226);

   //mouth
   strokeWeight(2);
   stroke(185, 130, 68);
   noFill();
   arc(sonicX+1,sonicY+31,12,12,58,163);



strokeWeight(1);
noStroke();
   //nose
   fill(0, 0, 0);
    ellipse(sonicX+32,sonicY+23,20,7);



/**EAR**/
fill(0, 20, 225);
triangle(sonicX+-3,sonicY+-77,sonicX+-26,sonicY+-28,sonicX+6,sonicY+-48);   

fill(0, 70, 255);
triangle(sonicX+-3,sonicY+-77,sonicX+-20,sonicY+-36,sonicX+6,sonicY+-48);    

fill(255, 200, 138);
triangle(sonicX+-3,sonicY+-66,sonicX+-13,sonicY+-43,sonicX+1,sonicY+-50);  


if(sonicX < -142){stawp = 1;}
if(sonicX > 250){stawp = 0;}

sonicX = sonicX + stawp;


};

var tr3 = function () {

        background(sky);
   



   
   noStroke();
   
   fill(0, 128, 255);
  rect(0,490,600,110);
  
   fill(255, 255, 217);
   ellipse(300,150,250,250);
   
   fill(255, 255, 0);
   ellipse(308,156,230,230);
   
      fill(255, 205, 0);
   ellipse(305,150,180,180);
   
      fill(sky);
   ellipse(300,151,160,160);

   
   
   
   fill(205, 130, 0);
   rect(-1,465,301,151);
   
   fill(155,80,0);
   rect(0,465,50,50);
   rect(100,465,50,50);
   rect(200,465,50,50);
   
   rect(50,515,50,50);
   rect(150,515,50,50);
   rect(250,515,50,50);
   
   rect(0,565,50,50);
   rect(100,565,50,50);
   rect(200,565,50,50);
   
   fill(0,255,0);
   quad(-1,380,-1,440,301,440,231,380);
   
   
   fill(0,220,0);
   rect(0,440,300,25);
   
   
  
   triangle(0,465,30,465,15,510);
   
   triangle(30,465,60,465,45,510);
   
      triangle(60,465,90,465,75,510);
   
      triangle(90,465,120,465,105,510);
   
      triangle(120,465,150,465,135,510);
   
   
      triangle(150,465,180,465,165,510);
   
      triangle(180,465,210,465,195,510);
   
      triangle(210,465,240,465,225,510);
   
      triangle(240,465,270,465,255,510);
   
     triangle(270,465,300,465,285,510);
   

    fill(0, 0, 0);
    textSize(60);
    text("About me", 175, 170);
    
    //130
    //227
    

//shadow
fill(0,0,0,70);
ellipse(sonicX+-24,sonicY+174,194,40);

/** SHOES **/
strokeWeight(1);
noStroke();

fill(255, 0, 0);
bezier(sonicX+62,sonicY+117,sonicX-10,sonicY+285,sonicX+190,sonicY+15,sonicX-10,sonicY+135);

bezier(sonicX-77,sonicY+117,sonicX-10,sonicY+285,sonicX-210,sonicY+15,sonicX-1,sonicY+135);

bezier(sonicX-10,sonicY+160,sonicX-152,sonicY+214,sonicX-1,sonicY+96,sonicX+51,sonicY+174);

/**QUILLS**/
//shading
fill(0,40,225);
bezier(sonicX+-80,sonicY+82,sonicX+-94,sonicY+-25,sonicX+24,sonicY+-90,sonicX+34,sonicY+6);


bezier(sonicX+-135,sonicY+-41,sonicX+5,sonicY+-97,sonicX+36,sonicY+-25,sonicX+27,sonicY+4);   

bezier(sonicX+-131,sonicY+29,sonicX+-126,sonicY+-13,sonicX+-32,sonicY+-79,sonicX+23,sonicY+12); 


//normal

fill(0,70,255);
bezier(sonicX+-71,sonicY+70,sonicX+-94,sonicY+-25,sonicX+24,sonicY+-90,sonicX+34,sonicY+6);


bezier(sonicX+-120,sonicY+-44,sonicX+5,sonicY+-97,sonicX+36,sonicY+-25,sonicX+27,sonicY+4);   

bezier(sonicX+-120,sonicY+20,sonicX+-112,sonicY+-13,sonicX+-32,sonicY+-79,sonicX+23,sonicY+12); 



    





   //torso
   fill(0,40,225);
     ellipse(sonicX-4,sonicY+73,44,85);
   
   
   fill(0,70,255);
   ellipse(sonicX-3,sonicY+72,41,78);
   
   //back quill
fill(0,40,225);
triangle(sonicX+-37,sonicY+35,sonicX+-43,sonicY+106,sonicX+-13,sonicY+60);    
   
   fill(0,70,255);
triangle(sonicX+-37,sonicY+35,sonicX+-37,sonicY+89,sonicX+-5,sonicY+60);  
   
   ellipse(sonicX+-21,sonicY+46,35,35);
   
   
   
   
   /**EYE CREASES**/


fill(0,40,225);
ellipse(sonicX+28,sonicY+11,19,13);
 
 fill(0,70,255);
ellipse(sonicX+25,sonicY+9,15,9);
 
   strokeWeight(2);
   stroke(0, 20, 225);
      noFill();
bezier(sonicX+-13,sonicY+30,sonicX+-93,sonicY+-66,sonicX+27,sonicY+-3,sonicX+14,sonicY+-2);
   
   
   /**EYES**/
    strokeWeight(1);
   noStroke();
     fill(160);
bezier(sonicX+4,sonicY+38,sonicX+-64,sonicY+-34,sonicX+0,sonicY+-6,sonicX+32,sonicY+17);
  
   fill(255, 255, 255);
bezier(sonicX+4,sonicY+38,sonicX+-55,sonicY+-25,sonicX+0,sonicY+-2,sonicX+32,sonicY+20);


/**pupil**/
    fill(0,255,0);
 ellipse(sonicX+17,sonicY+15,6,16);

    fill(0,0,0);
 ellipse(sonicX+17,sonicY+15,3,10);
   
       fill(255, 255, 255);
 ellipse(sonicX+17,sonicY+12,2,8);
   
   
   
   /**skin**/
   fill(205, 150, 88);
    ellipse(sonicX+8,sonicY+72,26,51);
   
    arc(sonicX+0,sonicY+25,52,36,-6,229);


   fill(255, 200, 138);
    ellipse(sonicX+9,sonicY+71,22,47);
   
    arc(sonicX+0,sonicY+25,48,30,-6,226);

   //mouth
   strokeWeight(2);
   stroke(185, 130, 68);
   noFill();
   arc(sonicX+1,sonicY+31,12,12,58,163);



strokeWeight(1);
noStroke();
   //nose
   fill(0, 0, 0);
    ellipse(sonicX+32,sonicY+23,20,7);



/**EAR**/
fill(0, 20, 225);
triangle(sonicX+-3,sonicY+-77,sonicX+-26,sonicY+-28,sonicX+6,sonicY+-48);   

fill(0, 70, 255);
triangle(sonicX+-3,sonicY+-77,sonicX+-20,sonicY+-36,sonicX+6,sonicY+-48);    

fill(255, 200, 138);
triangle(sonicX+-3,sonicY+-66,sonicX+-13,sonicY+-43,sonicX+1,sonicY+-50);  

sonicX += 20;
sonicY += 20;


};


var tr4 = function () {
background(0, 179, 255);
    
//shadow
fill(0,0,0,70);
ellipse(sonicX+-24,sonicY+174,194,40);

/** SHOES **/
strokeWeight(1);
noStroke();

fill(255, 0, 0);
bezier(sonicX+62,sonicY+117,sonicX-10,sonicY+285,sonicX+190,sonicY+15,sonicX-10,sonicY+135);

bezier(sonicX-77,sonicY+117,sonicX-10,sonicY+285,sonicX-210,sonicY+15,sonicX-1,sonicY+135);

bezier(sonicX-10,sonicY+160,sonicX-152,sonicY+214,sonicX-1,sonicY+96,sonicX+51,sonicY+174);

/**QUILLS**/
//shading
fill(0,40,225);
bezier(sonicX+-80,sonicY+82,sonicX+-94,sonicY+-25,sonicX+24,sonicY+-90,sonicX+34,sonicY+6);


bezier(sonicX+-135,sonicY+-41,sonicX+5,sonicY+-97,sonicX+36,sonicY+-25,sonicX+27,sonicY+4);   

bezier(sonicX+-131,sonicY+29,sonicX+-126,sonicY+-13,sonicX+-32,sonicY+-79,sonicX+23,sonicY+12); 


//normal

fill(0,70,255);
bezier(sonicX+-71,sonicY+70,sonicX+-94,sonicY+-25,sonicX+24,sonicY+-90,sonicX+34,sonicY+6);


bezier(sonicX+-120,sonicY+-44,sonicX+5,sonicY+-97,sonicX+36,sonicY+-25,sonicX+27,sonicY+4);   

bezier(sonicX+-120,sonicY+20,sonicX+-112,sonicY+-13,sonicX+-32,sonicY+-79,sonicX+23,sonicY+12); 



    





   //torso
   fill(0,40,225);
     ellipse(sonicX-4,sonicY+73,44,85);
   
   
   fill(0,70,255);
   ellipse(sonicX-3,sonicY+72,41,78);
   
   //back quill
fill(0,40,225);
triangle(sonicX+-37,sonicY+35,sonicX+-43,sonicY+106,sonicX+-13,sonicY+60);    
   
   fill(0,70,255);
triangle(sonicX+-37,sonicY+35,sonicX+-37,sonicY+89,sonicX+-5,sonicY+60);  
   
   ellipse(sonicX+-21,sonicY+46,35,35);
   
   
   
   
   /**EYE CREASES**/


fill(0,40,225);
ellipse(sonicX+28,sonicY+11,19,13);
 
 fill(0,70,255);
ellipse(sonicX+25,sonicY+9,15,9);
 
   strokeWeight(2);
   stroke(0, 20, 225);
      noFill();
bezier(sonicX+-13,sonicY+30,sonicX+-93,sonicY+-66,sonicX+27,sonicY+-3,sonicX+14,sonicY+-2);
   
   
   /**EYES**/
    strokeWeight(1);
   noStroke();
     fill(160);
bezier(sonicX+4,sonicY+38,sonicX+-64,sonicY+-34,sonicX+0,sonicY+-6,sonicX+32,sonicY+17);
  
   fill(255, 255, 255);
bezier(sonicX+4,sonicY+38,sonicX+-55,sonicY+-25,sonicX+0,sonicY+-2,sonicX+32,sonicY+20);


/**pupil**/
    fill(0,255,0);
 ellipse(sonicX+17,sonicY+15,6,16);

    fill(0,0,0);
 ellipse(sonicX+17,sonicY+15,3,10);
   
       fill(255, 255, 255);
 ellipse(sonicX+17,sonicY+12,2,8);
   
   
   
   /**skin**/
   fill(205, 150, 88);
    ellipse(sonicX+8,sonicY+72,26,51);
   
    arc(sonicX+0,sonicY+25,52,36,-6,229);


   fill(255, 200, 138);
    ellipse(sonicX+9,sonicY+71,22,47);
   
    arc(sonicX+0,sonicY+25,48,30,-6,226);

   //mouth
   strokeWeight(2);
   stroke(185, 130, 68);
   noFill();
   arc(sonicX+1,sonicY+31,12,12,58,163);



strokeWeight(1);
noStroke();
   //nose
   fill(0, 0, 0);
    ellipse(sonicX+32,sonicY+23,20,7);



/**EAR**/
fill(0, 20, 225);
triangle(sonicX+-3,sonicY+-77,sonicX+-26,sonicY+-28,sonicX+6,sonicY+-48);   

fill(0, 70, 255);
triangle(sonicX+-3,sonicY+-77,sonicX+-20,sonicY+-36,sonicX+6,sonicY+-48);    

fill(255, 200, 138);
triangle(sonicX+-3,sonicY+-66,sonicX+-13,sonicY+-43,sonicX+1,sonicY+-50);  




};

var tr5 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(55);
    text("Anyhow lets move on", 44,200);
    
};

var tr6 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(55);
    text("So uh, let me get this\nstraight", 44,200);
    
};

var tr7 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(55);
    text("This is an\nabout me page", 44,200);
    
};


var tr8 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(55);
    text("Which means that little\nanimation at the\nbeginning\nhad nothing to do with\nthis program\nso without further ado", 6,144);
    
};

var tr9 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(55);
    text(" so ''lets a go'' ", 120,287);
    
};



var tr10 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(41);
    text("I am 6ft tall\n(unlike those other\npeople claiming to be\n6ft when they're only 5''11 xd", 66,177);
    
};

var tr11 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(29);
    text(" so ive had a car trunk slammed on my head,\nxasper said ''that explains it''\n        (dont think I forgot >:D)", 17,170);
    
};

var tr12 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(32);
    text("A few common questions asked to me:\ny u so tall??\nwhy do you look so serious??\nwhere do you live??? ", 21,179);
    
};
var tr13 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(32);
    text("A few common answers I say to people:\nwhy u not tall??\nwhy do you look so happy??\nnobody asked???  (-_-)", 21,179);
    
};
var tr14 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(31);
    text("Ive seen one of the khanacademy\ncoders irl\n(they didnt see me)\n I saw some guy on his phone\nand saw which ka user it was", 120,220);
    
};
var tr15 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(38);
    text("I live in texas\nI am 15 years old", 120,130);
    
};
var tr16 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(39);
    text("I saved somebodies\nlife before(dont ask)", 120,287);
    
};
var tr17 = function () {
    background(0, 179, 255);

    fill(0);
    
    textSize(27);
    text("AGnawKneeMouseCoder\nand boazon\nhave the power to read\nthey answer the calls\nfor friends in need.", 120,287);
    

};
var tr18 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(30);
    text("I have a farm with goats,\nchickens,\nducks,\nsheep, and wild humans", 120,287);
    
};
var tr19 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(36);
    text("I lost both of\nmy arms in\na train wreck", 120,287);
    
};
var tr20 = function () {
    background(0, 179, 255);
    
    fill(0);
    
    textSize(29);
    text("I am an expert at basketball\n and playing catch\nalso I can type pretty fast with\nmy fingers 240 wpm", 104,388);
    
};

var tr21 = function () {
    background(0, 179, 255);
    stroke(0);

fill(255,0,0);
ellipse(234,503,100,35);

ellipse(341,503,100,35);

fill(255);
ellipse(232,503,15,35);

ellipse(344,503,15,35);



fill(255);
ellipse(264,487,46,35);

ellipse(311,487,46,35);

fill(4, 0, 255);
fill(0, 0, 255);
triangle(205,342,223,276,281,274);

triangle(226,354,249,330,269,344);

rect(255,344,21,148,10);
rect(298,344,21,148,10);


ellipse(289,306,92,115);

fill(255, 227, 125);
ellipse(289,306,56,65);




fill(0,0,255);

triangle(164,65,195,200,363,179);

triangle(119,329,290,259,226,179);

triangle(53,225,216,259,226,179);

triangle(176,127,205,200,273,179);

triangle(391,127,358,200,273,179);



fill(255, 227, 125);
triangle(193,147,211,200,258,179);

triangle(366,147,358,200,273,179);



fill(0,0,255);
ellipse(289,219,204,117);

fill(255, 227, 125);
ellipse(295,234,139,76);

fill(255);
rect(263,239,29,21);

line(278,247,278,260);

fill(255, 227, 125);
bezier(239,226,280,288,302,196,328,249);



fill(255, 255, 255);
ellipse(327,199,66,36);
ellipse(268,199,66,36);

fill(0, 255, 0);
ellipse(327,199,42,17);
ellipse(268,199,42,17);

fill(0);
ellipse(327,199,32,7);
ellipse(268,199,32,7);

fill(255);
ellipse(327,195,32,7);
ellipse(268,195,32,7);


fill(0);
ellipse(295,212,32,9);

fill(255);
ellipse(299,210,16,4);


fill(255, 227, 125);
rect(322,279,98,20,10);
rect(230,279,20,95,10);

fill(255);
rect(414,293,15,36,20);

ellipse(232,377,40,40);

ellipse(433,290,40,40);
    fill(200, 227, 28);
    
    textSize(55);
    text("I can draw sonic\ndead on", 120,65);
    
};


var tr22 = function () {
    
    
        background(0, 179, 255);
    
    fill(0);
    
    textSize(29);
    text("I spend my free time around nature\nand love to smell flowers that im allergic to :D\nI also got both of my arms\nback in a car accident", 36,326);

    
    
};
var tr23 = function () {
    
    
        background(0, 179, 255);
    
    fill(0);
    
    textSize(45);
    text("Most people like me\nfor my personality", 112,305);

    
    
};
var tr24 = function () {
    
    
        background(0, 179, 255);
    
    fill(0);
    
    textSize(3);
    text("In contrast to you guys\nmy crsh actually liked me back\n(until I brought a dead snake in the room)\n(man its always the snakes)", 112,326);

    
    
};
var tr25 = function () {
    
    
        background(0, 179, 255);
    
    fill(0);
    
    textSize(40);
    text("My favorite song is\n''live and learn''\nand the ''sa2 finale''", 112,106);
text("I was disturbed to find out\nthat shadow in sonic prime\nwas voiced by a \nmy little pony voice actor",112,300);
    
    
};
var tr26 = function () {
    
    
        background(0, 179, 255);
    
    fill(0);
    
    textSize(40);
    text("My favorite programmers are:\n you,\nAce Rogers,\ncookie,\nand finally ASBackup", 20,226);

    
    
};
var tr27 = function () {
    
    
        background(0, 179, 255);
    
    fill(0);
    
    textSize(30);
    text("my family moved 11 times\nand, I use to live in\nNew York city, and florida", 112,326);

    
    
};
var tr28 = function () {
    
    
        background(0, 179, 255);
    
    fill(0);
    
    textSize(19);
    text("thats all for today\nstay tuned for\n''Sonic sez''\nin my next project", 112,326);

    
    
};
var tr29 = function () {
    
    
        background(0, 179, 255);
    
    fill(0);
    
    textSize(19);
    text("Oh and I almost forgot\ndid you take out the\nthe trash", 112,326);

    
    
};

draw = function() {
background(255);
timer ++;
noStroke();


if (timer >= 0) {
titlescreen();



}

if (timer >= 100) {
   
tr();
 
    


}

if (timer >= 250) {

tr2();
    



}

if (timer >= 260) {
tr3();


}



if(timer >= 350){
tr4();


sonic2();

light();
effect();

}


if(timer >= 600){

tr5();



light();


}

if(timer >= 800){

tr6();



light();


}


if(timer >= 1000){

tr7();



light();


}

if(timer >= 1200){
    
    
    
    
    
    

tr8();



light();


}


if(timer >= 1400){
    
    tr9();
    
    
    light();
}


if(timer >= 1600){
    
    tr10();
    light();
    
    
}

if(timer >= 1800){
    
    tr11();
    
    light();
    
}

if(timer >= 2100){
    
    tr12();
    light();
    
    
}


if(timer >= 2300){
    
    
    tr13();
    light();
    
}


if(timer >= 2500){
    
        tr14();
    light();
    
    
    
}


if(timer >= 2700){
    
    tr15();
    light();
    
    
}

if(timer >= 2900){
    
    tr16();
    
    light();
    
}

if(timer >= 3100){
    
    tr17();
   light(); 
    
}
if(timer >= 3300){
    
    tr18();
    
    light();
    
}
if(timer >= 3500){
    
    tr19();
    
    light();
    
}
if(timer >= 3700){
    
    tr20();
    
    light();
    
}
if(timer >= 3900){
    
    tr21();
    
   light(); 
    
}
if(timer >= 4100){
    
    tr22();
    
   light(); 
    
}
if(timer >= 4300){
    
    tr23();
    
   light(); 
    
}
if(timer >= 4500){
    
    tr24();
    
   light(); 
    
}

if(timer >= 4700){

tr25();
light();
}




if(timer >= 4800) {

tr26();
light();

}



if(timer >= 4900){

tr27();
light();
}

if(timer >= 5000){
tr28();
light();
}

if(timer >= 6000){
background(255, 0, 0);
tr29();


}

};
