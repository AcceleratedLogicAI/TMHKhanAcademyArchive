var x = 0;
var tail = 0;
var speed = 0.1;
var speed2 = 1;
var time = 0;
draw = function() {
    x = x + speed;
    tail = tail + speed2;
    time = time + 1;
    background(47, 184, 212);
    noStroke();
    
    
    fill(255, 255, 255);
    ellipse(76 + x, 45, 202, 60); // cloud
     ellipse(76 + x, 67, 202, 60); // cloud
     ellipse(155 + x, 45, 202, 60); // cloud
      ellipse(186 + x, 79, 202, 60); // cloud
     ellipse(467 + x, 45, 202, 60); // cloud
      ellipse(433 + x, 65, 202, 60); // cloud
      ellipse(433 + x, 65, 202, 60); // cloud
    
    translate(-175,0);
      ellipse(76 + x, 45, 202, 60); // cloud
     ellipse(76 + x, 67, 202, 60); // cloud
     ellipse(155 + x, 45, 202, 60); // cloud
      ellipse(186 + x, 79, 202, 60); // cloud
     ellipse(467 + x, 45, 202, 60); // cloud
      ellipse(433 + x, 65, 202, 60); // cloud
      translate(175,0);
    
       translate(-350,0);
      ellipse(76 + x, 45, 202, 60); // cloud
     ellipse(76 + x, 67, 202, 60); // cloud
     ellipse(155 + x, 45, 202, 60); // cloud
      ellipse(186 + x, 79, 202, 60); // cloud
     ellipse(467 + x, 45, 202, 60); // cloud
      ellipse(433 + x, 65, 202, 60); // cloud
      translate(350,0);
      
      fill(145, 132, 132);
      triangle(-30,463,217,370,105,179); // gray mountains
      translate(130,0); // gray mountains
       triangle(-30,463,382,370,105,173);
       fill(255, 255, 255);
       triangle(86,214,206,244,105,173); // white top
       triangle(77,232,128,244,105,173);
       translate(-130,0);
        translate(-44,0);
       triangle(86,214,206,244,105,173); // white top
       triangle(77,232,128,244,105,173); // white top
       translate(44,0);
      
      
      
      fill(140, 89, 13);
      rect(-30,194,45,228); // brown tree
      rect(386,194,45,228); // brown tree
      
        fill(40, 128, 53);
     ellipse(17,194,102,142); // trees
     ellipse(17,162,189,142);
     ellipse(17,140,146,142);
     ellipse(17,219,159,142);
     
     translate(400,0);
        fill(40, 128, 53);
     ellipse(17,194,102,142); // trees
     ellipse(17,162,189,142);
     ellipse(17,140,146,142);
     ellipse(17,219,159,142);
     translate(-400,0);


    translate (tail,tail);
     fill(255, 255, 0);
     stroke(0, 0, 0);
     strokeWeight(2);
     quad(285,300,391,238,423,315,300,350); // tAIL
     quad(287,301,329,306,337,393,312,391); // tail
      noStroke();
      quad(287,300,330,299,332,393,314,391);
      stroke(0, 0, 0);
         quad(257,407,293,409,338,392,311,373);// tail 
         noStroke();
          quad(257,412,283,409,337,391,319,373);
          ellipse(330,310,20,60); // tail filler yellow
           ellipse(315,353,20,60); // tail filler yellow
           
           fill(158, 161, 66);
           quad(308,321,329,316,336,392,321,397); // tail gray
            quad(399,302,311,320,313,347,407,318); // tail gray
            quad(255,417,324,382,331,388,322,397); // tail gray
           
           
           
           
    translate(-tail,-tail);
    
    if ( tail > 6) {speed2 = -0.2;}
    if ( tail < 0) {speed2 = 0.2;}
    
     
     
     
    
    strokeWeight(1);
    stroke(0, 0, 0);
fill(255, 255, 0); // yellow body
translate(-136,-114);
scale(1.9);
ellipse(160,281, 58, 118);
ellipse(191,281, 58, 123);
noStroke();
ellipse(160,281, 40, 118);
ellipse(190,281, 49, 118);
stroke(0, 0, 0);
arc(214,276, 49, 118,90,190);
arc(142,295, 49, 118,-28,21);
stroke(255, 0, 0);
 

stroke(0, 0, 0);
// ear #1
translate(-109,144);
rotate(-45);
ellipse(154,200,17,84);
fill(0, 0, 0); // black
ellipse(154,200,17,93);// black ellipse
fill(255, 255, 0);
ellipse(154,200,17,84); // yellow ellipse
fill(0, 0, 0);
triangle(146,185,160,167,149,162); // black triangle

strokeWeight(5);
point(154,159); // left ear fillers
point(153,161);
point(156,161);
point(156,163);
point(157,163);
point(157,166);
point(151,163);
strokeWeight(1);
rotate(45);
translate(109,-144);


// ear #2
translate(280,-52);
rotate(52);
fill(0,0,0);
ellipse(154,200,16,96); // black ellipse ellipse
fill(255, 255, 0);
ellipse(154,200,17,84); // yellow ellipse
fill(0, 0, 0); // black
triangle(149,164,161,178,156,155);
rotate(-52);
translate(-280,52);

//HEAD
fill(255,255,0); /// yellow


stroke(0, 0, 0); // black
ellipse(153,215,26,50); // left filler
noStroke();
ellipse(154,215,26,50); // left filler

stroke(0, 0, 0); // black
ellipse(198,215,26,50); // right filler
noStroke();
ellipse(197,215,26,50); // right filler

stroke(0, 0, 0);
ellipse(176,201,62, 40); //head
noStroke();
ellipse(176,206,60, 40);//filler middle

fill(255,255,0);
ellipse(176,207,67, 51);//filler top head
ellipse(176,230,76, 60);//filler nose region

fill(0, 0, 0);

ellipse(176,222,4,1.5); // nose 
ellipse(154,215,13,13); // left eye
ellipse(197,215,13,13); // right eye
fill(255, 255, 255);
ellipse(156,213,6,6); // left pupil
ellipse(196,213,6,6); // right pupil
stroke(0, 0, 0);
fill(255, 255, 0);
strokeWeight(1.1);
arc(168,229,15,7,0,145); //left mouth
arc(184,229,15,7,35,180); // right mouth
strokeWeight(1);

translate(-73,63);
rotate(-20);
fill(255, 0, 0);
ellipse(147,234,14,20); //left red
rotate(20);
translate(73,-63);

translate(69,-63);
rotate(20);
ellipse(231,232,14,20); //right red
rotate(-20);
translate(-69,63);

noStroke();
fill(158, 161, 66);
ellipse(177,259,19,4); // chin shade


stroke(0, 0, 0);
noFill();
arc(176,230,76, 60,-22,61);//right cheek outline
arc(176,230,76, 60,119,202);//right cheek outline
noStroke();
fill(255, 255, 0);
ellipse(153,190,7,15); // left ear filler
ellipse(207,202,7,15); // right ear filler
stroke(0, 0, 0);

scale(10/19);
translate(136,114);

if(time > 500){ ////////////////// SCENE 2 PIKACHU
    
    speed2 = 0;
     
    strokeWeight(1);
    stroke(0, 0, 0);
fill(255, 255, 0); // yellow body
translate(-136,-114);
scale(1.9);
ellipse(160,281, 58, 118);
ellipse(191,281, 58, 123);
noStroke();
ellipse(160,281, 40, 118);
ellipse(190,281, 49, 118);
stroke(0, 0, 0);
arc(214,276, 49, 118,90,190);
arc(142,295, 49, 118,-28,21);
stroke(255, 0, 0);
 

stroke(0, 0, 0);
// ear #1
translate(-109,144);
rotate(-45);
ellipse(154,200,17,84);
fill(0, 0, 0); // black
ellipse(154,200,17,93);// black ellipse
fill(255, 255, 0);
ellipse(154,200,17,84); // yellow ellipse
fill(0, 0, 0);
triangle(146,185,160,167,149,162); // black triangle

strokeWeight(5);
point(154,159); // left ear fillers
point(153,161);
point(156,161);
point(156,163);
point(157,163);
point(157,166);
point(151,163);
strokeWeight(1);
rotate(45);
translate(109,-144);


// ear #2
translate(280,-52);
rotate(52);
fill(0,0,0);
ellipse(154,200,16,96); // black ellipse ellipse
fill(255, 255, 0);
ellipse(154,200,17,84); // yellow ellipse
fill(0, 0, 0); // black
triangle(149,164,161,178,156,155);
rotate(-52);
translate(-280,52);

//HEAD
fill(255,255,0); /// yellow


stroke(0, 0, 0); // black
ellipse(153,215,26,50); // left filler
noStroke();
ellipse(154,215,26,50); // left filler

stroke(0, 0, 0); // black
ellipse(198,215,26,50); // right filler
noStroke();
ellipse(197,215,26,50); // right filler

stroke(0, 0, 0);
ellipse(176,201,62, 40); //head
noStroke();
ellipse(176,206,60, 40);//filler middle

fill(255,255,0);
ellipse(176,207,67, 51);//filler top head
ellipse(176,230,76, 60);//filler nose region

fill(0, 0, 0);

ellipse(176,222,4,1.5); // nose 
ellipse(154,215,13,13); // left eye
ellipse(197,215,13,13); // right eye
fill(255, 255, 255);
ellipse(156,213,6,6); // left pupil
ellipse(196,213,6,6); // right pupil
stroke(0, 0, 0);
fill(255, 255, 0);
strokeWeight(1.1);
arc(176,245,16,27,221,322); //mouth
rotate(23);
arc(228,131,40,2,76,121); // left eye lid
rotate(-23);
rotate(-23);
arc(101,268,40,2,76,121); // left eye lid
rotate(23);





strokeWeight(1);

translate(-73,63);
rotate(-20);
fill(255, 0, 0);
ellipse(147,234,14,20); //left red
rotate(20);
translate(73,-63);

translate(69,-63);
rotate(20);
ellipse(231,232,14,20); //right red
rotate(-20);
translate(-69,63);

noStroke();
fill(158, 161, 66);
ellipse(177,259,19,4); // chin shade


stroke(0, 0, 0);
noFill();
arc(176,230,76, 60,-22,61);//right cheek outline
arc(176,230,76, 60,119,202);//right cheek outline
noStroke();
fill(255, 255, 0);
ellipse(153,190,7,15); // left ear filler
ellipse(207,202,7,15); // right ear filler
stroke(0, 0, 0);



scale(10/19);
translate(136,114);

}

if(time > 750){ 
    noStroke();
    ellipse(199,333,46,30);
    stroke(0, 0, 0);
fill(255, 255, 255);

triangle(206,224,210,82,239,105); // talking bubble
ellipse(235,106,160,80);
noStroke();
ellipse(218,146,16,30); // talking bubble
stroke(0, 0, 0);
fill(112, 12, 12);
ellipse(200,332,21,9);// mouth
fill(255, 71, 255);
ellipse(200,334,16,7);// tongue

fill(0, 0, 0);
textSize(20);
text("Pika......",171,112);

stroke(237, 245, 122);// electricity color
strokeWeight(3);
line(258,343,287,355); // right cheek electricty
line(285,346,288,365);
line(297,367,288,365);
line(285,343,296,351);
line(321,305,273,333);
line(225,311,250,320);
line(250,322,250,320);
line(263,316,281,304);
line(242,334,224,327);
line(242,334,250,327);
line(254,343,232,351);

translate(-123,0);
line(258,343,287,355); // left cheek electricty
line(285,346,288,365);
line(297,367,288,365);
line(285,343,296,351);
line(321,305,273,333);
line(225,311,250,320);
line(250,322,250,320);
line(263,316,281,304);
line(242,334,224,327);
line(242,334,250,327);
line(254,343,232,351);
translate(123,0);
strokeWeight(1);
}

if(time > 1000){ 
    noStroke();
    
    stroke(0, 0, 0);
fill(255, 255, 255);

triangle(206,224,210,82,239,105); // talking bubble
ellipse(235,106,160,80);
noStroke();
ellipse(218,146,16,30); // talking bubble
stroke(0, 0, 0);
fill(112, 12, 12);
ellipse(200,332,21,9);// mouth
fill(255, 71, 255);
ellipse(200,334,16,7);// tongue

fill(0, 0, 0);
textSize(20);
text("Pika...",171,112);

stroke(237, 245, 122);// electricity color
strokeWeight(3);
line(273,330,276,366); // right cheek electricty
line(272,330,263,332);
line(252,350,288,365);
line(285,343,296,351);
line(249,305,273,333);
line(225,311,250,320);
line(250,322,250,320);
line(278,316,281,304);
line(242,334,248,327);
line(242,334,250,328);

translate(-123,0);
line(272,330,263,332);
line(252,350,288,365);
line(285,343,296,351);
line(249,305,273,333);
line(225,311,250,320);
line(250,322,250,320);
line(238,316,281,304);
line(242,334,248,327);
line(224,334,250,328);
translate(123,0);
strokeWeight(1);
}

if(time > 1300){ 
    
    background(43, 109, 122);
    noStroke();
    
    
    fill(255, 255, 255);
    ellipse(76 + x, 45, 202, 60); // cloud
     ellipse(76 + x, 67, 202, 60); // cloud
     ellipse(155 + x, 45, 202, 60); // cloud
      ellipse(186 + x, 79, 202, 60); // cloud
     ellipse(467 + x, 45, 202, 60); // cloud
      ellipse(433 + x, 65, 202, 60); // cloud
      ellipse(433 + x, 65, 202, 60); // cloud
    
    translate(-175,0);
      ellipse(76 + x, 45, 202, 60); // cloud
     ellipse(76 + x, 67, 202, 60); // cloud
     ellipse(155 + x, 45, 202, 60); // cloud
      ellipse(186 + x, 79, 202, 60); // cloud
     ellipse(467 + x, 45, 202, 60); // cloud
      ellipse(433 + x, 65, 202, 60); // cloud
      translate(175,0);
    
       translate(-350,0);
      ellipse(76 + x, 45, 202, 60); // cloud
     ellipse(76 + x, 67, 202, 60); // cloud
     ellipse(155 + x, 45, 202, 60); // cloud
      ellipse(186 + x, 79, 202, 60); // cloud
     ellipse(467 + x, 45, 202, 60); // cloud
      ellipse(433 + x, 65, 202, 60); // cloud
      translate(350,0);
 
noStroke();
   fill(145, 132, 132);
      triangle(-30,463,217,370,105,179); // gray mountains
      translate(130,0); // gray mountains
       triangle(-30,463,382,370,105,173);
       fill(255, 255, 255);
       triangle(86,214,206,244,105,173); // white top
       triangle(77,232,128,244,105,173);
       translate(-130,0);
        translate(-44,0);
       triangle(86,214,206,244,105,173); // white top
       triangle(77,232,128,244,105,173); // white top
       translate(44,0);
      
      
      
      fill(140, 89, 13);
      rect(-30,194,45,228); // brown tree
      rect(386,194,45,228); // brown tree
      
        fill(40, 128, 53);
     ellipse(17,194,102,142); // trees
     ellipse(17,162,189,142);
     ellipse(17,140,146,142);
     ellipse(17,219,159,142);
     
     translate(400,0);
        fill(40, 128, 53);
     ellipse(17,194,102,142); // trees
     ellipse(17,162,189,142);
     ellipse(17,140,146,142);
     ellipse(17,219,159,142);
     translate(-400,0);
     
     
     
     fill(199, 199, 69);
     
      triangle(-6,400,0,316,400,400); // background thunder
     triangle(50,400,0,316,400,400); // background thunder
     triangle(20,234,55,351,400,400); // background thunder
triangle(93,156,55,351,400,400); // background thunder
triangle(164,137,55,351,400,400); // background thunder
triangle(231,137,55,351,400,400); // background thunder
triangle(329,137,55,351,400,400); // background thunder
triangle(397,216,55,351,400,400); // background thunder
    translate (tail,tail);
     fill(255, 255, 0);
     stroke(0, 0, 0);
     strokeWeight(2);
     quad(285,300,391,238,423,315,300,350); // tAIL
     quad(287,301,329,306,337,393,312,391); // tail
      noStroke();
      quad(287,300,330,299,332,393,314,391);
      stroke(0, 0, 0);
         quad(257,407,293,409,338,392,311,373);// tail 
         noStroke();
          quad(257,412,283,409,337,391,319,373);
          ellipse(330,310,20,60); // tail filler yellow
           ellipse(315,353,20,60); // tail filler yellow
           
           fill(158, 161, 66);
           quad(308,321,329,316,336,392,321,397); // tail gray
            quad(399,302,311,320,313,347,407,318); // tail gray
            quad(255,417,324,382,331,388,322,397); // tail gray
           
           
           
           
    translate(-tail,-tail);
    
    if ( tail > 6) {speed2 = -0.2;}
    if ( tail < 0) {speed2 = 0.2;}
    
     
     
     
    
    strokeWeight(1);
    stroke(0, 0, 0);
fill(255, 255, 0); // yellow body
translate(-136,-114);
scale(1.9);
ellipse(160,281, 58, 118);
ellipse(191,281, 58, 123);
noStroke();
ellipse(160,281, 40, 118);
ellipse(190,281, 49, 118);
stroke(0, 0, 0);
rotate(10);
arc(265,238, 40, 99,-28,212); // right arm
rotate(-10);
arc(142,295, 49, 118,-28,21);
stroke(255, 0, 0);
 

stroke(0, 0, 0);
// ear #1
translate(-109,144);
rotate(-45);
ellipse(154,200,17,84);
fill(0, 0, 0); // black
ellipse(154,200,17,93);// black ellipse
fill(255, 255, 0);
ellipse(154,200,17,84); // yellow ellipse
fill(0, 0, 0);
triangle(146,185,160,167,149,162); // black triangle

strokeWeight(5);
point(154,159); // left ear fillers
point(153,161);
point(156,161);
point(156,163);
point(157,163);
point(157,166);
point(151,163);
strokeWeight(1);
rotate(45);
translate(109,-144);


// ear #2
translate(280,-52);
rotate(52);
fill(0,0,0);
ellipse(154,200,16,96); // black ellipse ellipse
fill(255, 255, 0);
ellipse(154,200,17,84); // yellow ellipse
fill(0, 0, 0); // black
triangle(149,164,161,178,156,155);
rotate(-52);
translate(-280,52);

//HEAD
fill(255,255,0); /// yellow


stroke(0, 0, 0); // black
ellipse(153,215,26,50); // left filler
noStroke();
ellipse(154,215,26,50); // left filler

stroke(0, 0, 0); // black
ellipse(198,215,26,50); // right filler
noStroke();
ellipse(197,215,26,50); // right filler

stroke(0, 0, 0);
ellipse(176,201,62, 40); //head
noStroke();
ellipse(176,206,60, 40);//filler middle

fill(255,255,0);
ellipse(176,207,67, 51);//filler top head
ellipse(176,230,76, 60);//filler nose region

fill(0, 0, 0);

ellipse(176,222,4,1.5); // nose 
ellipse(154,215,13,13); // left eye
ellipse(197,215,13,13); // right eye
fill(255, 255, 255);
ellipse(156,213,6,6); // left pupil
ellipse(196,213,6,6); // right pupil
stroke(0, 0, 0);
fill(255, 255, 0);

translate(-73,63);
rotate(-20);
fill(255, 0, 0);
ellipse(147,234,14,20); //left red
rotate(20);
translate(73,-63);

translate(69,-63);
rotate(20);
ellipse(231,232,14,20); //right red
rotate(-20);
translate(-69,63);

noStroke();
fill(158, 161, 66);
ellipse(177,259,19,4); // chin shade


stroke(0, 0, 0);
noFill();
arc(176,230,76, 60,-22,61);//right cheek outline
arc(176,230,76, 60,119,202);//right cheek outline
noStroke();
fill(255, 255, 0);
ellipse(153,190,7,15); // left ear filler
ellipse(207,202,7,15); // right ear filler
stroke(0, 0, 0);

fill(0, 0, 0);
ellipse(176,222,4,1.5); // nose 
noStroke();
ellipse(154,215,13,13); // left eye
ellipse(197,215,13,13); // right eye
fill(255, 255, 255);
ellipse(156,213,6,6); // left pupil
ellipse(196,213,6,6); // right pupil
stroke(0, 0, 0);
fill(255, 255, 0);
strokeWeight(1.1);
fill(112, 12, 12);
ellipse(176,237,10,15);// mouth
fill(255,71,255);
ellipse(176,239,9,10); // tongue
rotate(23);
arc(228,131,40,2,76,121); // left eye lid
rotate(-23);
rotate(-23);
arc(101,268,40,2,76,121); // left eye lid
rotate(23);



scale(10/19);
translate(136,114);
   
    stroke(0, 0, 0);
fill(255, 255, 255);

triangle(206,224,210,82,239,105); // talking bubble
ellipse(235,106,160,80);
noStroke();
ellipse(218,146,16,30); // talking bubble



fill(0, 0, 0);
textSize(20);
text("Pika.....CHU!!!!",171,112);


}


};




