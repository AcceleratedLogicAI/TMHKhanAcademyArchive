/**My first graphic
The graphic is of a unit from the imperial faction
**/


{
var imperfections=[];
var grass=[];
//base
var base=function(x,y,s){
    translate(x,y);
    scale(s);
    fill(255, 255, 255);
    noStroke();
    ellipse(0,0,10,200);
    ellipse(0,94,70,10);  
    rotate(-5);
        ellipse(17,140,10,100);
       rotate(20);
        ellipse(-1,143,10,100);
    resetMatrix();
        translate(x,y);
    scale(s);
       ellipse(33,227,10,100);
               rotate(3);
       ellipse(-40,227,10,100);
       rotate(-20);
            ellipse(-143,243,40,10);
            rotate(17);
              ellipse(33,273,20,16);
                rotate(-10);
          ellipse(18,-121,35,55);
                rotate(10);
          ellipse(0,-80,70,10);
            rotate(38);
          ellipse(9,-84,70,10);
      rotate(-38);
          ellipse(82,-28,20,30);
              rotate(15);
          ellipse(-54,-39,10,64);
              rotate(40);
          ellipse(-48,51,10,50);
          resetMatrix();
};
var tissue=function(x,y,s){
    translate(x,y);
    scale(s);
  noStroke();
   fill (194, 134, 66);
   ellipse(0,-81,24,58);
 fill (224, 169, 103);
  rect(-37,-81,76,176,10);
    rotate(-5);
        ellipse(17,149,24,100);
       rotate(20);
        ellipse(-1,143,28,100);
    resetMatrix();
        translate(x,y);
    scale(s);
       ellipse(33,217,23,109);
               rotate(3);
       ellipse(-40,221,23,100);
        ellipse(-33,182,11,40);
        ellipse(37,178,11,40);
          ellipse(-44,182,11,20);
       rotate(-20);
            ellipse(-143,242,40,15);
               rotate(23);
             ellipse(-23,261,10,31);
                rotate(41);
              ellipse(153,229,10,31);
                  rotate(-69);
                  //feet
               fill (89, 61, 30);
             ellipse(-163,233,36,5);
               rotate(-3);
               ellipse(-173,212,36,2);
                 rotate(+3);
             for(var i =0;i<30;i+=5){
             ellipse(-179+i,228-i/10,2,12);}
               rotate(-19);
              ellipse(-215,164,2,15);
                rotate(-21);
              ellipse(-256,76,2,15);
               rotate(-26);
              ellipse(-259,-44,2,17);
              ellipse(-255,-44,2,17);
              ellipse(-252,-44,2,17);
              fill (224, 169, 103);
               rotate(74);
            rotate(14);
              ellipse(33,271,22,20);
                 ellipse(33,257,16,30);
               fill (89, 61, 30);
                ellipse(33,276,22,6);
                stroke(89, 61, 30);
                strokeWeight(2);
                noFill();
                arc(33,275,20,10,0,1000);
                  arc(33,271,22,10,0,1000);
                    arc(33,262,16,4,0,180);
                     arc(33,258,16,4,0,180);
                      arc(33,254,16,4,0,180);
                noStroke();
                fill (224, 169, 103);
                
          ellipse(0,-78,70,20);
            rotate(38);
          ellipse(9,-84,70,18);
      rotate(-38);
          ellipse(82,-28,20,30);
              rotate(15);
          ellipse(-54,-39,20,64);
              rotate(40);
          ellipse(-46,49,20,54);
           rotate(-47);
           rotate(-15);
           ellipse(-82,10,6,20);
            fill (186, 131, 77);
              rotate(15);
            ellipse(-82,33,7,40);
  //face
    fill (224, 169, 103);
      resetMatrix();
        translate(x+4,y+20);
    scale(1.2);
  noStroke();
     rotate(-15);
          ellipse(22,-121,40,58);
    fill(255, 255, 255);
    
    rotate(-13);
    ellipse(38,-120,5,4);
       fill(74, 66, 50);
           ellipse(37,-120,3,3);
       stroke(209, 152, 38);
       strokeWeight(3);
       line(28,-113,32,-120);
              stroke(94, 94, 94);
       strokeWeight(2);
       line(29,-103,32,-103);
  noStroke();
  resetMatrix();
};
var clothes=function(x,y,s){
      translate(x,y);
    scale(s);
  noStroke();
  //arms
      fill(237, 226, 194);
    rotate(38);
          ellipse(9,-84,70,18);
              rotate(17);
          rect(-22,-91,38,30,5);
      rotate(-55);
              rotate(15);
          ellipse(-54,-39,20,64);
              rotate(6);
           rect(-66,-21,27,20);
           resetMatrix();
               translate(x,y);
    scale(s);
  noStroke();
  fill(242, 233, 208);
  rect(-37,-81,76,176,10);
  quad(-58,159,-37,76,38,68,43,153);
    quad(-37,68,-40,-79,46,-79,38,68);
      fill(217, 202, 161);
      ellipse(1,-66,80,40);
arc(0,-82,50,30,-20,197);
  resetMatrix();
};
var armor=function(x,y,s){
      translate(x,y);
    scale(s);
  noStroke();
  //shadows
  fill(41, 41, 41,70);
  quad(-32,-122,-34,-135,-19,-144,-4,-100);
  //scutum
    fill(199, 185, 36);
  rect(43,-30,80,314,10);
  fill(184, 0, 0);
  rect(45,-27,76,308,10);
  for(var i =0;i<20;i+=1){
    fill(189-i, 0, 0);
 ellipse(77+i,123,60,250+i*2.6);}
 
     fill(169, 0, 0);
   rect(94,-27,29,308,10);
   
        fill(84, 84, 84);
   rect(103,87,23,68,2);
   ellipse(122,120,30,43);
   
    fill (214, 148, 73);
      rect(70,-35,25,18,10);
      stroke(150, 125, 27);
      strokeWeight(1);
      line(77,-16,77,-30);
        line(83,-16,83,-30);
          line(89,-16,89,-30);
               noStroke();
  //segmentata
  {
fill(0, 0, 0);
        quad(-37,75,-40,-79,46,-79,38,76); 
  for(var i=-2;i<15;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(6+i*2,58,5,18);
  }
    for(var i=-2;i<16;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(-8-i*2,58,5,18);
  }
  
    for(var i=-2;i<16;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(6+i*2,39,5,18);
  }
    for(var i=-2;i<17;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(-8-i*2,39,5,18);
  }
      for(var i=-2;i<16;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(6+i*2,20,5,18);
  }
    for(var i=-2;i<17;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(-8-i*2,20,5,18);
  }
       for(var i=-2;i<16;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(6+i*2,1,5,18);
  }
    for(var i=-2;i<17;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(-8-i*2,1,5,18);
  }
  
         for(var i=-2;i<17;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(6+i*2,-18,5,18);
  }
    for(var i=-2;i<18;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(-8-i*2,-18,5,18);
  }
  
         for(var i=-2;i<17;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(6+i*2,-37,5,18);
  }
    for(var i=-2;i<18;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(-8-i*2,-37,5,18);
  }
  
    for(var i=-2;i<18;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(6+i*2,-56,5,18);
  }
    for(var i=-2;i<18;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(-8-i*2,-56,5,18);
  }
     for(var i=-2;i<18;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(6+i*2,-75,5,18);
  }
    for(var i=-2;i<18;i+=1){
      fill(194-i*4, 194-i*4, 194-i*4);
      rect(-8-i*2,-75,5,18);
  }
  fill(156, 130, 45);
     for(var i=-2;i<120;i+=19){
        rect(-8,-43+i,20,4); 
         
     }
     //right shoulder
     rotate(-75);
       fill(0, 0, 0);
      rect(58,-5,35,20);
       for(var i=-2;i<14;i+=1){
      fill(194-i*5, 194-i*5, 194-i*5);
      rect(84-i*2,-4,5,18);
  }
   fill(214, 189, 50);
      ellipse(83,3,20,10);
  rotate(13);
  fill(0, 0, 0);
  rect(60,-10,35,20);
       for(var i=-2;i<14;i+=1){
      fill(194-i*5, 194-i*5, 194-i*5);
      rect(86-i*2,-9,5,18);
  }
   rotate(22);
    rect(68,-14,27,20);
       for(var i=-2;i<10;i+=1){
      fill(194-i*5, 194-i*5, 194-i*5);
      rect(86-i*2,-13,5,18);
  }
    rotate(-15);
  fill(0, 0, 0);
  rect(56,-5,40,20);
       for(var i=-2;i<17;i+=1){
      fill(194-i*5, 194-i*5, 194-i*5);
      rect(88-i*2,-4,5,18);
  }  fill(0, 0, 0);

  
  //left shoulder
    rotate(-61);
       fill(0, 0, 0);
      rect(56,1,35,20);
       for(var i=-2;i<14;i+=1){
      fill(194-i*5, 194-i*5, 194-i*5);
      rect(82-i*2,2,5,18);
  }
        fill(214, 189, 50);
      ellipse(80,14,20,10);
  rotate(-13);
  fill(0, 0, 0);
  rect(55,6,35,20);
       for(var i=-2;i<14;i+=1){
      fill(194-i*5, 194-i*5, 194-i*5);
      rect(81-i*2,7,5,18);
  }
     rotate(-34);
  fill(0, 0, 0);
  rect(42,22,27,20);
       for(var i=-2;i<10;i+=1){
      fill(194-i*5, 194-i*5, 194-i*5);
      rect(60-i*2,23,5,18);
  }
    rotate(10);
  fill(0, 0, 0);
  rect(40,25,40,20);
       for(var i=-2;i<17;i+=1){
      fill(194-i*5, 194-i*5, 194-i*5);
      rect(72-i*2,26,5,18);
  }
  resetMatrix();
  }
        translate(x,y);
    scale(s);
  noStroke();
   fill(112, 92, 41);
  rect(-8,70,8,100,5);
    rect(3,70,8,100,5);
     rect(14,70,8,100,5);
      rect(25,70,8,100,5);
       rect(-19,70,8,100,5);
        rect(-30,70,8,100,5);
        
        fill(176, 153, 35);
        for(var i=-2;i<82;i+=8){
            
             for(var j=-2;j<54;j+=11){
            
            ellipse(-24+j,87+i,5,5);
        }
        }
        

  fill(222, 183, 29);
  rect(-8,65,20,20,5);
  rect(-30,65,20,20,5);
  rect(14,65,20,20,5);
  
    fill(232, 184, 25);
    stroke(125, 104, 46);
    strokeWeight(1);
  ellipse(2,75,10,10);
    ellipse(24,75,10,10);
      ellipse(-20,75,10,10);
  noStroke();
  resetMatrix();
        translate(x-3,y+21);
    scale(1.2);
  noStroke();

  //helmet
    rotate(-15);
    fill(171, 171, 171);
    ellipse(26,-143,46,31);
    ellipse(26,-145,41,31);
    ellipse(26,-139,47,23);
       fill(189, 189, 189);
      ellipse(26,-136,52,10);
        fill(171, 171, 171);
    rect(3,-136,41,8,2);
    rect(38,-136,13,27,2);
       rect(18,-136,13,39,10);
        ellipse(26,-106,15,20);
           ellipse(21,-101,15,10);
    triangle(37,-110,42,-126,68,-105);
   
       fill(150, 150, 150); 
  rect(23,-165,7,9);
   noFill();
   stroke(199, 162, 40);
   strokeWeight(5);
   arc(25,-152,46,-29,20,160);
   stroke(201, 30, 30);
   arc(25,-154,50,-35,20,160);
   arc(25,-153,56,-46,20,160);
  noStroke();
  resetMatrix();
     translate(x,y);
    scale(s);
  noStroke();
  //pugio/gladius
   rotate(-10);
   fill(222, 217, 151);
   rect(-53,20,8,138);
      rect(-55,35,12,3,5);
      rect(-55,45,12,3,5);
      rect(-55,55,12,3,5);
     fill(56, 56, 56);
   rect(-59,64,20,90,5);
      rect(-62,64,26,12,5);
      ellipse(-49,25,15,15);
      stroke(224, 176, 32);
      strokeWeight(2);
   triangle(-49,185,-59,146,-39,146);
      triangle(-49,175,-54,150,-44,150);
      line(-49,185,-49,77);
      fill(201, 165, 34);
      rect(-59,76,20,20,5);
      ellipse(-49,87,10,10);
   noStroke();
    rotate(10);
  
  rotate(25);
  fill(82, 82, 82);
  rect(-68,-86,4,300);
  triangle(-61,-185,-70,-185,-67,-217);
    rect(-68,-193,4,40);
    fill(133, 97, 53);
  rect(-69,30,6,300); 
  fill(194, 163, 39);
  quad(-73,37,-69,-2,-62,-3,-59,40);
    fill(82, 82, 82);
     ellipse(-66,40,14,14);
       fill (224, 157, 81);
       rotate(-17);
          ellipse(-86,34,12,40);
           rotate(-15);
            fill (186, 131, 77);
              rotate(15);
            ellipse(-82,35,7,30);
              rotate(-7);
            
              //imperfections
  for(var i =0;i<50;i+=1){
      imperfections.push(random(-40,40),random(-40,40));
       fill(41, 41, 41,12);
       ellipse(imperfections[0+i]+4,imperfections[1+i]+40,10,10);
              ellipse(imperfections[0+i]+4,imperfections[1+i]+118,10,10);
                     ellipse(imperfections[0+i]+-16,imperfections[1+i]+-44,10,10);
                            ellipse(imperfections[0+i]+16,imperfections[1+i]-44,10,10);
          fill(41, 41, 41,6);
        ellipse(imperfections[0+i]+80,imperfections[1+i]+23,10,10);
           ellipse(imperfections[0+i]+80,imperfections[1+i]+101,10,10);
              ellipse(imperfections[0+i]+80,imperfections[1+i]+160,10,10);
                 ellipse(imperfections[0+i]+80,imperfections[1+i]+234,10,10);
    
  }
  
    for(var i =0;i<20;i+=1){
      imperfections.push(random(-20,20),random(-20,20));
       fill(41, 41, 41,6);
          ellipse(imperfections[100+i]+-10,imperfections[101+i]-155,5,5);
           ellipse(imperfections[100+i]+-30,imperfections[101+i]-143,5,5);
            ellipse(imperfections[100+i]+-8,imperfections[101+i]-117,5,5);
    }
  
  resetMatrix();
};
var legion=function(x,y,s){
base(x,y,1);
tissue(x,y,1);
clothes(x,y,1);
armor(x,y,1);};

draw=function(){
for(var i =0; i<700;i+=1){
fill(130-i/3, 212-i/3, 250-i/3);
    rect(0,i,600,10);
}
fill(44, 186, 70);
ellipse(398,625,1000,500);
fill(44, 161, 65);
ellipse(-22,667,1000,500);
fill(46, 143, 65);
ellipse(485,728,1000,500);

fill(47, 110, 41,10);
  for(var i =0;i<20;i+=1){
      fill(47, 110, 41,10);
      grass.push(random(0,100),random(0,100));
          ellipse(grass[0+i]+4,grass[1+i]+430,10,10); 
            ellipse(grass[0+i]+106,grass[1+i]+430,10,10); 
              ellipse(grass[0+i]+199,grass[1+i]+430,10,10); 
                ellipse(grass[0+i]+301,grass[1+i]+430,10,10); 
                  ellipse(grass[0+i]+418,grass[1+i]+430,10,10); 
                    ellipse(grass[0+i]+504,grass[1+i]+430,10,10); 
                     ellipse(grass[0+i]+4,grass[1+i]+430,10,10); 
                      ellipse(grass[0+i]+4,grass[1+i]+500,10,10); 
                      fill(47, 74, 44,10);
            ellipse(grass[0+i]+106,grass[1+i]+504,10,10); 
              ellipse(grass[0+i]+199,grass[1+i]+500,10,10); 
                ellipse(grass[0+i]+301,grass[1+i]+500,10,10); 
                  ellipse(grass[0+i]+418,grass[1+i]+500,10,10); 
                    ellipse(grass[0+i]+504,grass[1+i]+500,10,10); 
                         ellipse(grass[0+i]+301,grass[1+i]+381,10,10); 
                  ellipse(grass[0+i]+418,grass[1+i]+392,10,10); 
                    ellipse(grass[0+i]+504,grass[1+i]+402,10,10); 
                    //grass
  }
  
legion(413,261,1);
fill(255, 183, 0);
textFont(createFont("cursive"),80);
text("Valania",45,100);
textFont(createFont("cursive"),45);
text("The Game, Coming Soon",58,126,300,1000);

};
}

mouseClicked=function(){
    if(mouseIsPressed){println("https://www.khanacademy.org/computer-programming/valania-building-demo/6208558464450560?width=1000heigth=600");}
};