//I'm lazy :P
/**

SHOUTOUTS:

HavenHollow, 1st place:
https://www.khanacademy.org/computer-programming/havenhollows-subpage-ver-12/4726558710251520

Blobbers, 2nd place:
https://www.khanacademy.org/computer-programming/blobbers-sub-page/5166969563070464

Powerledge, 3rd place:
https://www.khanacademy.org/computer-programming/powerledges-subpage/6125205519548416

**/
var c = [ color(28, 28, 28), color(56, 56, 56), color(41, 41, 41) ];

var dude = function(x, y, s){
    
    pushMatrix();
        
        translate(x, y);
        scale(s);
        noStroke();
        fill(140, 230, 126);
        ellipse(200,200,100,100);
        fill(71, 71, 71);
        ellipse(170,200,20,20);
        ellipse(200,200,20,20);
        noFill();
        stroke(140, 230, 126);
        strokeWeight(7);
        arc(220,270,100,100,150,230);
        arc(180,270,100,100,-50,30);
        
        //{
        pushMatrix();
            translate(-10,200);
            strokeWeight(3);
            fill(179, 77, 77);
            stroke(168, 59, 59);
            beginShape();
                
                curveVertex(250,10);
                curveVertex(170,80);
                curveVertex(160,90);
                curveVertex(130,90);
                curveVertex(100,100);
                curveVertex(110,120);
                curveVertex(160,115);
                curveVertex(200,115);
                curveVertex(200,90);
                curveVertex(170,80);
                curveVertex(10,20);
                
            endShape();
            
        popMatrix();
        //} a shoe
        //{
            
            pushMatrix();
                translate(110,180);
                strokeWeight(3);
                beginShape();
                    
                    curveVertex(100,100);
                    curveVertex(150,135);
                    curveVertex(180,140);
                    curveVertex(180,110);
                    curveVertex(140,110);
                    curveVertex(120,100);
                    curveVertex(100,100);
                    curveVertex(90,130);
                    curveVertex(100,140);
                    curveVertex(120,137);
                    curveVertex(150,135);
                    curveVertex(200,200);
                    
                endShape();
                
            popMatrix();
            
            
        //} another shoe
        
    popMatrix();

};
var raincloud = function(x, y, s){
pushMatrix();
scale(s);
translate(x, y);

//cloud body
fill(171, 195, 255);
noStroke();
ellipse(266, 160, 73, 68);
ellipse(203, 94, 101, 81);
ellipse(253, 130, 84, 76);
ellipse(143, 160, 73, 68);
ellipse(148, 130, 84, 76);
ellipse(275, 193, 104, 95);
ellipse(137, 193, 104, 95);
ellipse(203, 195, 126, 111);
ellipse(203, 139, 153, 122);
//eyes, eyebrows, and the mouth
strokeWeight(2);
stroke(0, 0, 0);
fill(255, 255, 255);
ellipse(173, 123, 35, 35);
fill(0, 0, 0);
ellipse(173, 123, 15, 15);
fill(255, 255, 255);
ellipse(231, 123, 35, 35);
fill(0, 0, 0);
ellipse(231, 123, 15, 15);
noFill();
arc(202, 161, 28, 15, -115, -22);
arc(231, 107, 28, 15, -160, -46);
arc(173, 111, 28, 15, -115, -22);
//hat
fill(9, 0, 255);
ellipse(204, 87, 118, 19);
arc(204, 86, 101, 84, 183, 359);
//rain
fill(171, 228, 255);
rect(148, 245, 4, 23, 9);
rect(193, 268, 4, 23, 9);
rect(160, 290, 4, 23, 9);
rect(242, 253, 4, 23, 9);
rect(269, 287, 4, 23, 9);
rect(224, 306, 4, 23, 9);
rect(137, 309, 4, 23, 9);
rect(197, 317, 4, 23, 9);
//monocle
fill(255, 255, 255, 100);
ellipse(173, 123, 49, 47);
//chain
noFill();
ellipse(152, 140, 5, 6);
ellipse(149, 147, 5, 6);
ellipse(145, 154, 5, 6);
ellipse(141, 161, 5, 6);
ellipse(137, 167, 5, 6);
ellipse(132, 172, 5, 6);
ellipse(127, 177, 5, 6);
//pocket
arc(129, 179, 33, 3, -5, 179);
//mustache
strokeWeight(5);
line(198, 144, 179, 152);
line(211, 144, 224, 152);

popMatrix();
};
function pagaSaur(x, y, s){
    pushMatrix();
    translate(x, y);
    scale(s);
 //Character{
    pushMatrix();
    translate(-45, -63);
    scale(1.00);
    stroke(255);
    strokeWeight(3);
    strokeJoin(ROUND);
    
    // the horn
    pushMatrix();
    translate(-21, 0);
    fill(222, 222, 222);
    triangle(139 , 168 , 202 , 228  , 177 , 256  );
  stroke(153, 153, 153);
  strokeWeight(2);
  noFill();
  curve(171 , 189  , 157 , 202  , 166 , 195  , 218 , 199  );
  curve(171 , 225  , 160 , 212  , 173 , 204  , 218 , 232  );
  curve(172 , 271  , 164 , 223  , 179 , 209  , 218 , 227  );
  curve(172 , 302  , 169 , 235  , 185 , 216  , 218 , 228  );
  popMatrix();


    
    noStroke();
    // the tail
    pushMatrix();
    translate(202 - 21, 113);
        fill(87, 192, 237);
    beginShape();
        vertex(323 , 99 );
        bezierVertex(245 , 193 , 196 , 90 , 158 , 182 );
        bezierVertex(194 , 208 , 293 , 206 , 324 , 99 );
    endShape();
    
    
    pushMatrix();
    translate(-181, -116);
    fill(255);
    stroke(255);
    triangle(235, 319, 264, 381, 261, 400);
    
    fill(230);
    stroke(230);
    triangle(192, 319, 225, 354, 221, 393);
    popMatrix();
    
    noStroke();
    fill(55, 157, 202);
    // the dark part of the tail
    beginShape();
        vertex(324 , 99 );
        bezierVertex(245 , 193 , 196 , 90 , 158 , 182 );
        bezierVertex(54 , 132 , 293 , 206 , 324 , 99 );
    endShape();

    
    popMatrix();
    // the spikes
        pushMatrix();
        translate(-15, 0);
        beginShape();
        vertex(243, 199);
        bezierVertex(204, 100, 187, 200, 195, 215);
    endShape();
    
    beginShape();
        vertex(285, 199);
        bezierVertex(289, 73, 166, 255, 327, 299);
    endShape();
    
    beginShape();
        vertex(324, 216);
        bezierVertex(379, 73, 166, 255, 383, 306);
    endShape();
    
    
    beginShape();
        vertex(349, 266);
        bezierVertex(449, 59, 231, 274, 371, 245);
    endShape();
    
    beginShape();
        vertex(395, 266);
        bezierVertex(486, 117, 305, 274, 365, 245);
    endShape();
    popMatrix();
    
    
    //right leg (behind)
            pushMatrix();
    translate(-21, 0);
        beginShape();
        vertex(318 , 309 );
        bezierVertex(381  , 476  , 367  , 237  , 356  , 301  );
    endShape();
    
    // left leg (behind)
    beginShape();
        vertex(197 , 309 );
        bezierVertex(273  , 499  , 265  , 237  , 223  , 301  );
    endShape();
    
    fill(87, 192, 237);
    
    // the main body
    beginShape();
        vertex(179 , 226 );
        bezierVertex(233  , 165  , 432  , 205  , 414  , 299  );
        bezierVertex(388  , 476  , 382  , 292  , 288  , 316  );
        bezierVertex(304  , 466  , 240  , 314  , 208  , 323  );
        bezierVertex(83   , 333  , 181  , 296  , 179  , 221  );
    endShape();
    
    fill(55, 157, 202);
    // the dark part of the main body
    beginShape();
        vertex(191  , 236  );
        bezierVertex(234  , 165  , 424  , 205  , 415  , 294  );
        bezierVertex(364  , 519  , 493  , 131  , 191  , 238  );
    endShape();
    
    noFill();
    stroke(55, 157, 202);
    strokeWeight(8);
    curve(221  , 358  , 283  , 378  , 282  , 294  , 267  , 300  );
    curve(269  , 341  , 381  , 365  , 285  , 316  , 267  , 495  );
    curve(269  , 172  , 382  , 365  , 405  , 323  , 408  , 309  );
    curve(221  , 313  , 166  , 320  , 228  , 298  , 206  , 96  );
    curve(112  , 313  , 180  , 266  , 206  , 267  , 206  , 358  );
    popMatrix();

    noStroke();
    pushMatrix();
    translate(-21, 0);
    fill(55, 157, 202);
    ellipse(196, 272, 13, 16);
    fill(255, 255, 255);
    ellipse(197, 270, 5, 5);
    popMatrix();
    popMatrix();
    //}
    popMatrix();
}
var error = function(x,y,s) {};
var ring = function(x2,y2,r) {
    for (var i = 0;i < 360;i += 60) {
        pushMatrix();
        translate(x2+40,y2+55);
        rotate(i);
        error(60,y2,0.3);
        popMatrix();
    }
};
var error = function(x,y,s) {
    pushMatrix();
    scale(s);
    translate(44,60);
    fill(89, 86, 86);
    ellipse(x-4,y+4,80,80);
    fill(115, 115, 115);
    ellipse(x,y,80,80);
    triangle(x-30,y,x+30,y,x,y-60);
    fill(255, 0, 0);
    arc(x-7,y,30,30,30,210);
    arc(x+22,y,30,30,328,510);
    /**fill(0);
    ellipse(x-8,y+7,6,6);
    ellipse(x+26,y+7,6,6);
    fill(255);
    ellipse(x-8,y+7,3,3);
    ellipse(x+26,y+7,3,3);
    **///this code is for pupils, I didn't like it very much
    
    popMatrix();
};
var complete = function(x,y,s) {
    error(x,y,s);
    pushMatrix();
    scale(s);
    ring(x,y,frameCount);
    popMatrix();
};
var Claw = function(x,y,s,r){
    pushMatrix();
    translate(x,y);
scale(s);
rotate(r);
fill(209, 109, 92);

beginShape();
vertex(7,-26);
vertex(13,-19);
vertex(19,-23);

vertex(21,-27);
vertex(21,-33);
vertex(13,-26);
vertex(14,-30);
vertex(17,-36);
endShape();
    popMatrix();
    };
var UltimateAvatar = function(x,y,s,f){
noStroke();
pushMatrix();
if(f === 0){
  
    x=x+450;
    }

translate(x,y);

scale(s);
if(f === 0){
    scale(-1,1);
  
    }
    fill(158, 149, 114);
    triangle(150,33-4,143,34-4,144,25-4);
    fill(143, 132, 94);
    beginShape();
    vertex(120,51);
      
    bezierVertex(139,28,146,23,171,31);
     vertex(164,42);
     vertex(148,41);
    vertex(123,52);
  
    endShape();
    
    fill(128, 117, 74);
     beginShape();
    vertex(125,48);
      
    bezierVertex(139,33,165,43,164,41);
     vertex(164,54);
     vertex(148,47);
    vertex(129,56);
  
    endShape();
    
  fill(161, 154, 119);
    arc(149,64,45,40,148,354);
    
    
    
    fill(135, 126, 105);
    beginShape();
    vertex(134,72);
        vertex(135,66);  
    bezierVertex(158,59,175,52,173,62);
     vertex(173,71);
    
  
    endShape();
    
   
    
    
     endShape();
    
    fill(89, 86, 68);
     beginShape();
      vertex(156,78);
    vertex(159,71);
      vertex(133,72);
        vertex(125,82);  
     vertex(157,82);
    endShape();
    
     fill(209, 202, 157);
     beginShape();
    vertex(128,73);
      vertex(128,77);
        vertex(122,83);  
     
     vertex(126,82);
       vertex(134,72);

    endShape();
    
        fill(156, 146, 91);
     beginShape();
    vertex(136,71);
      vertex(137,72); 
      vertex(143,71);
        vertex(144,78);  
          vertex(148,81); 
      vertex(153,87);
       vertex(154,98);  
     vertex(140,94);
      vertex(138,84);

    endShape();
 
 
    scale(0.75);
   translate(-40,-51);  
    
     
    
         fill(125, 121, 87);
     beginShape();
    vertex(267,148);
      vertex(267,141); 
      vertex(257,141);
        vertex(256,149);  
     vertex(252,164);
     vertex(252,167); 
    vertex(261,182); 
     vertex(265,182); 
 vertex(270,159); 
vertex(269,155); 
vertex(268,151);

    endShape();
    
    
   
    
    
    fill(219, 202, 114);
     beginShape();
    vertex(259,146);
      vertex(249,145); 
      vertex(230.6,146.5);
        vertex(232,156);  
vertex(238,160); 
vertex(246,183); 

vertex(259,183); 
vertex(259,161); 
    endShape();

      beginShape();
    vertex(218,168);
      vertex(222,148); 
      vertex(230,192);
        vertex(263,200);
        vertex(201,199); 
            
endShape();


     beginShape();
    vertex(226,175);
      vertex(247,182); 
    vertex(259,182); 
      
        vertex(262,200); 
         vertex(229,192);   
endShape();
rect(220,212,47,59);

      fill(245, 221, 159);
     beginShape();
       vertex(254,136);
    vertex(254,147);
      vertex(249,146); 
     vertex(249,132); 

    endShape();
    
     
    
        
     beginShape();
       vertex(238,132);
    vertex(235,147);
      vertex(240,146); 
     vertex(242,135); 

    endShape();
    
    
    
    fill(0, 0, 0);
    ellipse(240,133,5,7);
     ellipse(252,133,5,7);
    fill(255, 255, 255);
      ellipse(241.2,133,2,2);
     ellipse(253.1,133,2,2);
     
       scale(0.71);
   translate(241,73);  
     
     fill(184, 184, 184);
     beginShape();
       vertex(179,160);
    vertex(190,185);
      vertex(230,163); 
         vertex(218,147);
     vertex(213,147); 

    endShape();
     fill(156, 156, 156);
     beginShape();
       vertex(125,187);
    vertex(127,211);
      vertex(193,184); 
         vertex(194,173);
     vertex(185,158); 

    endShape();
         
         fill(176, 176, 176);
     beginShape();
       vertex(18,194);
          vertex(-2,203);
    vertex(-7,211);
    vertex(-9,221);
      vertex(-10,230); 
         vertex(9,235);
    endShape();
    
    
     fill(156, 156, 156);
     beginShape();
       vertex(58,187);
    vertex(58,211);
      vertex(12,221); 
         vertex(8,208);
     vertex(15,195); 

    endShape();
fill(173, 173, 173);
   beginShape();
       vertex(141,229);
    vertex(141,198);
      vertex(52,201); 
         vertex(58,225);
 
    endShape();
    
       for(var i =-1; i<2; i++){
     fill(235, 148, 124);
        beginShape();
       vertex(96,279+i*18);
         vertex(101,266+i*18);
        vertex(128,274+i*18);
        vertex(133,290+i*18);
    endShape();
    fill(209, 141, 109);
      beginShape();
       vertex(60,287+i*18);
         vertex(54,273+i*18);
        vertex(103,264+i*18);
        vertex(97,277+i*18);
    endShape();
       }
    fill(156, 156, 156);
      beginShape();
       vertex(78,309);
         vertex(72,300);
        vertex(81,292);
        vertex(77,285);
            vertex(76,277);
           vertex(83,269);
           vertex(79,260);
           vertex(71,258);
           vertex(72,252);
            vertex(81,247);
               vertex(81,237);
               vertex(77,232);
    vertex(95,227);
      vertex(57,221); 
         vertex(28,307);

    endShape();
    
    beginShape();
       vertex(137,309);
         vertex(120,300);
        vertex(126,292);
        vertex(132,291);
            vertex(122,285);
           vertex(124,269);
           vertex(126,260);
           vertex(112,258);
           vertex(124,252);
            vertex(111,247);
               vertex(108,237);
               vertex(112,232);
    vertex(96,227);
      vertex(140,221); 
         vertex(166,307);

    endShape();
    strokeWeight(1);
    stroke(150, 147, 150);
    for(var i =0; i<10; i++){
        line(76-i*5,211+i*10,77-i,212+i*10);
         line(119+i*5,211+i*10,125+i,212+i*10);
        }
           strokeWeight(1);
        stroke(0, 0, 0,80);
        line(70,98,74,113);
          line(77,96,72,105);
         line(79,110,72,105);
         line(85,110,84,96);
          line(85,102,91,100);
          line(90,96,91,108);
             line(100,97,96,106);
              line(100,95,104,110);
               line(98,103,101,103);
                  line(108,105,112,96);
                  line(115,105,112,96);
                         line(115,105,120,97);
    strokeWeight(0.001);
      Claw(200,200,2,2);
 
 
      fill(79, 48, 20);
   quad(231,72,236,73,243,347,229,347);
   
     Claw(-2,182,2,153);
       quad(229,150,244,135,243,149,230,162);

fill(143, 130, 130);
triangle(233,50,241,75,227,75);
     fill(255, 255, 255,30);
     rect(111,131,12,68); 
     
     fill(237, 151, 130);
    beginShape();
 vertex(6,334);
 vertex(30,307);
vertex(32,327);
vertex(19,340);    
endShape();
 beginShape();
 vertex(64,328);
 vertex(44,307);
vertex(42,335);
vertex(61,335);    
endShape();
 beginShape();
 vertex(89,328);
 vertex(89,307);
vertex(72,335);
vertex(88,335);    
endShape();
 beginShape();
 vertex(125,328);
 vertex(101,307);
vertex(110,339);
vertex(117,338);    
endShape();
 beginShape();
 vertex(151,328);
 vertex(123,307);
vertex(138,339);
vertex(152,338);    
endShape();
 beginShape();
 vertex(158,328);
 vertex(165,307);
vertex(175,333);
vertex(169,347);    
endShape();

fill(224, 113, 98);

beginShape();
 vertex(19,339);
 vertex(7,334);
vertex(-2,355);
vertex(7,357);    
endShape();
beginShape();
 vertex(62,334);
 vertex(43,334);
vertex(39,357);
vertex(55,357);    
endShape();
beginShape();
 vertex(89,334);
 vertex(73,334);
vertex(68,359);
vertex(78,360);    
endShape();
beginShape();
 vertex(120,334);
 vertex(109,334);
vertex(113,359);
vertex(118,360);    
endShape();
beginShape();
 vertex(151,334);
 vertex(138,334);
vertex(144,359);
vertex(151,360);    
endShape();
beginShape();
 vertex(169,344);
 vertex(176,332);
vertex(185,359);
vertex(177,360);    
endShape();


fill(145, 20, 20);
    beginShape();
 vertex(166,307);
 vertex(30,307);
vertex(23,327);
vertex(32,327);
vertex(32,329);
vertex(46,324);
vertex(48,324);
vertex(60,328);
vertex(67,325);
vertex(74,330);
vertex(86,327);
vertex(84,332);
vertex(98,326);
vertex(94,333);
vertex(113,327);
vertex(119,327);
vertex(119,335);
vertex(127,335);
vertex(133,328);
vertex(144,335);
vertex(159,326);
vertex(169,337);
    endShape();
    

    
       //NOTICE ME
     popMatrix();
     
};  
var AMOGUSbatman = function(x, y, s){
    pushMatrix();
    scale(s);
    translate(x, y);
strokeWeight(5);
stroke(0);
noFill();
//eye glass thing
arc(236,158,94,33,-159,-27);
arc(227,184,94,94,-203,-141);
arc(237,175,94,94,-28,38);
arc(229,203,94,22,23,156);

//vizer
arc(227,146,112,83,25,145);

//head
arc(210,141,104,-77,3,108);

//ear
arc(118,127,147,-146,4,85);
arc(126,127,10,-162,118,212);

//other ear
arc(177,61,73,121,-15,38);
arc(209,113,100,-145,-6,85);

//side
arc(158,261,94,294,-203,-141);
arc(219,234,93,315,-8,36);

//left foot
arc(144,320,62,22,23,156);
arc(144,298,62,22,23,156);

//right foot
arc(227,320,62,22,23,156);
arc(228,298,62,22,23,156);

//gap left foot upwards
line(174,320,175,299);
arc(166,287,112,21,27,81);
line(199,324,200,299);

//half circle for batman

arc(199,218,20,32,27,153);
line(188,242,188,225);
line(209,242,210,225);
arc(173,238,27,24,20,243);
arc(219,237,27,24,-52,133);
arc(233,253,39,54,-94,81);
arc(160,254,38,57,-265,-87);
arc(168,275,21,22,140,356);
arc(223,276,21,22,-165,21);
arc(184,288,20,38,-98,-15);
arc(206,292,20,38,-145,-72);

//backpack
arc(116,202,80,36,207,265);
arc(98,257,53,36,69,148);
arc(80,232,20,77,120,258);

//wings
arc(98,404,193,514,-156,-79);
arc(42,304,60,54,-177,17);
arc(95,314,43,43,-177,-52);
arc(283,262,107,206,-85,21);
arc(300,331,100,90,-136,-49);
popMatrix();
};
function ultimatePigasus(x, y, s) {
    
    pushMatrix();
    
    translate(x, y);
    
    scale(s);
    
    fill(255);
    bezier(-7, -92, -0.5, -155, 0.5, -155, 7, -92);
    
    stroke(219, 208, 208);
    
    strokeWeight(5);
    
    line(-40, -30, -80, -45);
    
    line(-162, -49, -80, -45);
    
    line(40, -30, 80, -45);
    
    line(162, -49, 80, -45);
    
    noStroke();
    
    fill(219, 208, 208);
    
    rotate(17);
    
    arc(-65, -19, 50, 66, 0, 181);
    
    arc(-91, -19, 40, 60, 4, 165);
    
    rotate(-17);
    
    arc(-111, -45, 37, 34, 0, 181);
    
    arc(-135, -46, 28, 24, 0, 185);
    
    arc(-149, -49, 21, 23, 0, 181);
    
    rotate(-17);
    
    arc(65, -19, 50, 66, 0, 179);
    
    arc(91, -19, 40, 60, 11, 165);
    
    rotate(17);
    
    arc(111, -45, 37, 34, -1, 181);
    
    arc(135, -46, 28, 24, -1, 196);
    
    arc(149, -49, 21, 23, -11, 177);
    
    fill(202, 210, 219);
    quad(21, 52, 21, 59, 28, 58, 28, 51);
    
    quad(-21, 52, -21, 59, -28, 58, -28, 51);
    
    fill(209, 100, 164);
    quad(18, 32, 21, 52, 28, 53, 28, 22);
    
    quad(-18, 32, -21, 52, -28, 53, -28, 13);
    
    fill(214, 222, 230);
    quad(50, 60, 42, 60, 40, 51, 50, 51);
    
    quad(-50, 60, -42, 60, -40, 51, -50, 51);
    
    fill(227, 113, 178);
    ellipse(0, -6, 109, 81);
    
    quad(51, -11, 33, 17, 40, 51, 50, 51);
    
    quad(-51, -11, -33, 17, -40, 51, -50, 51);
    
    ellipse(0, -58, 100, 75);
    
    bezier(-50, -62, -100, -101, -71, -101, -31, -84);
    
    bezier(44, -68, 45, -60, 86, -136, 24, -90);
    
    fill(219, 160, 203);
    triangle(-16, -46, 0, -92, 16, -46);
    
    fill(212, 186, 207);
    triangle(-15, -46, 0, -76, 15, -46);
    
    fill(212, 195, 209);
    triangle(-14, -46, 0, -62, 14, -46);
    
    fill(235, 80, 160);
    bezier(-50, -72, -84, -94, -73, -95, -42, -85);
    
    bezier(44, -77, 44, -67, 70, -126, 31, -90);
    
    ellipse(0, -44, 38, 10);
    
    fill(237, 145, 194);
    ellipse(0, 27, 61, 15);
    
    fill(191, 174, 191);
    triangle(27, -65, 24, -60, 21, -65);
    
    triangle(-27, -65, -24, -60, -21, -65);
    
    fill(255);
    ellipse(-24, -70, 10, 10);
    
    ellipse(24, -70, 10, 10);
    
    fill(0, 170, 255);
    ellipse(24, -68, 9, 7);
    
    ellipse(-24, -68, 9, 7);
    
    fill(0);
    ellipse(-24, -67, 4, 3);
    
    ellipse(24, -67, 4, 3);
    
    ellipse(-8, -44, 5, 2);
    
    ellipse(8, -44, 5, 2);
    
    noFill();
    
    stroke(224, 215, 224);
    arc(-53, -17, 91, 31, -78, 29);
    
    arc(53, -17, 91, 31, -207, -97);
    
    arc(-29, 39, 30, 77, 181, 266);
    
    arc(29, 39, 30, 77, -85, 0);
    
    arc(-29, -49, 30, 20, 181, 266);
    
    arc(29, -49, 30, 20, -85, 0);
    
    noStroke();
    
    popMatrix();
    
}
var man = function(x, y, s){
    pushMatrix();
    rectMode(CENTER);
    scale(s);
    strokeWeight(3);
    //The rectangle holding the red thingies.
    pushMatrix();
    fill(194, 194, 194);
    translate(x + 40, y + 38);
    rotate(-41);
    rect(0, 0, 52, 32);
    popMatrix();
    //The body and eyes
    fill(194, 194, 194);
    ellipse(x + 10, y + 69, 120, 120);
    fill(255, 255, 255);
    rect(x, y + 81, 84, 9);
    fill(0);
    rect(x - 24, y + 81, 4, 5);
    rect(x + 16, y + 81, 4, 5);
    //The red thingies
    fill(255, 38, 0);
    triangle(x + 71, y + 32, x + 51, y + 9, x + 101 , y + -16);
    triangle(x + 71, y + 32, x + 51, y + 9, x + 99 , y + 8);
    triangle(x + 71, y + 32, x + 51, y + 9, x + 70 , y + -12);
    popMatrix();
};
//The thing that can cover his eyes
var eye_cover = function(x, y, s){
    pushMatrix();
    scale(s);
    fill(194, 194, 194);
    //The diamond
    quad(x - 4, y, x + 60, y + 45, x - 4, y + 82, x - 65, y + 45);
    //The lines.
    line(x - 34, y + 32, x - 34, y + 55);
    line(x - 20, y + 22, x - 20, y + 65);
    line(x + 1, y + 17, x + 1, y + 68);
    line(x + -9, y + 12, x + -9, y + 72);
    line(x + 12, y + 29, x + 12, y + 64);
    popMatrix();
};
var shield = function(x, y, s){
    pushMatrix();
    scale(s);
    fill(143, 111, 77);
    stroke(158, 158, 158);
    strokeWeight(5);
    //The shield by itself
    arc(x + 0.5, y + 36, 68, 72, 0, 180);
    rect(x + 0, y + 0, 68, 72);
    noStroke();
    rect(x + 0, y + 30, 63, 20);
    //The cross
    fill(158, 158, 158);
    rect(x, y + 18, 14, 58);
    rect(x, y + 18, 41, 18);
    stroke(0, 0, 0);
    strokeWeight(3);
    popMatrix();
};
var sword = function(x, y, s, rot){
    pushMatrix();
    translate(x, y);
    rotate(rot);
    scale(s);
    //The blade
    fill(232, 232, 232);
    beginShape();
    vertex(0, 0);
    vertex(-10, 13);
    vertex(-10, 65);
    vertex(10, 65);
    vertex(10, 13);
    vertex(0, 0);
    endShape();
    line(0, 20, 0, 63);
    //The handle
    fill(140, 114, 81);
    rect(0, 86, 14, 28);
    rect(0, 69, 40, 11);
    popMatrix();
};
//The first two variables is the position of the man, the 3rd and 4th is the shield, the 5th and 6th is the sword, the 7th, and 8th is the eye-coverthingy, and the x and y is for the position of the entire guy, and s is the size. 
var powerledge = function(man_x, man_y, shldx, shldy, swrdx, swrdy, icoverx, icovery, x, y, s, s2){
    pushMatrix();
    translate(x, y);
    scale(s, s2);
    man(man_x, man_y, 1);
    eye_cover(icoverx, icovery, 1);
    shield(shldx, shldy, 0.8);
    sword(swrdx, swrdy, 1, -9);
    popMatrix();
};
var light = (function(){
    pushMatrix();
    translate(26,12);
   background(0, 0);
   noStroke();
   randomSeed(5);
   
   for(var i = 0; i < 20; i++){
       fill(255, random(200,255), random(255),40);
   arc(50+random(-10,10),100+random(-10,10),86+random(-20,20),100+random(-20,20),0,180);
   }
   
   for(var i = 0; i < 10; i++){
       fill(255, random(200,255), random(255),30);
        arc(50+random(-10,10),100+random(-10,10),70+random(-20,20),1+random(78),180,360);
   }
   for(var i = 0; i < 150; i++){
       fill(255, random(200,255), random(255));
       ellipse(random(100),120-random(random(120)),5,20);
   }
   
   filter(BLUR,4); 
   
   popMatrix();
   return get(0,0,135,176);
   
})();
background(0, 0, 0);
var spectrum = function(x,y,s){
    pushMatrix();
    translate(x,y);
    scale(s);
    imageMode(CENTER);
    
    pushMatrix();
    translate(-44,66);
    rotate(32);
    image(light,0,0,30,40);
    popMatrix();
    image(light,0,0);
    pushMatrix();
    translate(39,76);
    rotate(51);
    image(light,0,0,30,40);
    popMatrix();
    fill(255, 255, 255);
   arc(-4,26,32,30,-45,180-45);
   arc(-33,26,15,30,45,180+45);
   popMatrix();
   imageMode(CORNER);
};
var Kit = function(x, y, size) {
    pushMatrix();
        translate(x, y);
        scale(size/10);
        rectMode(LEFT);
        stroke(0);
        fill(255);
        bezier(3, 60, -25, 45, -15, 35, 3.5, 58);
        fill(0);
        pushMatrix();
        rotate(-47.5);
        rect(-45, 23.5, 4, 1);
        popMatrix();
        fill(255);
        beginShape();
            vertex(2, 64);
            bezierVertex(14, 4, 23, 60, 23, 64);
        endShape(CLOSE);
        pushMatrix();
            translate(0, cos(frameCount*5) +2.5);//I think cosine looks the best ;)
            beginShape();
                vertex(5, 20.5);
                vertex(8.5, 27.5);
                vertex(17.5, 27.5);
                vertex(21.5, 21);
                bezierVertex(33, 50, -8, 50, 5, 20.5);
            endShape();
        if (frameCount%300>=30) {
            line(9, 32.5, 9, 31);
            line(17, 32.5, 17, 31);
        } else {
            line(9, 32.5, 9, 32.1);
            line(17, 32.5, 17, 32.1);
        }
        arc(11, 36, 4, 2.5, 30, 250);
        arc(15, 36, 4, 2.5, -60, 180);
        translate(cos(frameCount*4)+1, 0);
        ellipse(-2.5, 55, 4.5, 4.5);
        ellipse(25, 55, 4.5, 4.5);
        popMatrix();
        strokeWeight(0.5);
        noFill();
        bezier(8.5, 64, 5, 55, 20, 54, 17, 64);
        line(11.5, 59.5, 14, 62);
        line(11.5, 62, 14, 59.5);
        strokeWeight(1);
    popMatrix();
};
var feet = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(0);
    //fill(255, 0, 0);

    beginShape();
    vertex(259, 340);
    vertex(258, 348);
    vertex(266, 352);
    vertex(239, 350);
    vertex(239, 349);
    vertex(250, 340);
    vertex(250, 340);
    vertex(255, 327);
    vertex(288, 326);
    vertex(292, 344);
    vertex(298, 348);
    vertex(274, 349);
    vertex(277, 344);
    vertex(276, 341);
    vertex(260, 339);
    endShape();
    popMatrix();

};
var BM = function(x, y, s) {
    noStroke();

    pushMatrix();
    translate(x, y);
    scale(s);

    fill(c[0]);
    pushMatrix();
    translate(-7, -3);
    scale(1);
    pushMatrix();
    translate(0, 0);
    beginShape();
    vertex(179, 58);
    bezierVertex(97, 128, 152, 211, 176, 243);
    bezierVertex(3, 169, 91, 95, 179, 58);
    endShape();
    popMatrix();

    pushMatrix();
    translate(441, 304);
    scale(-1);
    beginShape();
    vertex(179, 58);
    bezierVertex(97, 128, 152, 211, 176, 243);
    bezierVertex(3, 169, 91, 95, 179, 58);
    endShape();
    popMatrix();

    pushMatrix();
    scale(2.2);
    translate(-179, -164);
    /**beginShape();
    vertex(347, 244);
    vertex(311, 229);
    vertex(298, 194);
    vertex(279, 225);
    vertex(272, 224);
    vertex(259, 200);
    vertex(245, 226);
    vertex(186, 258);
    vertex(182, 326);
    vertex(251, 349);
    vertex(267, 367);
    vertex(274, 374);
    vertex(287, 355);
    vertex(366, 330);
    vertex(367, 247);
    vertex(346, 244);
    endShape();
    **/
    beginShape();
    vertex(330, 254);
    vertex(241, 254);
    vertex(233, 215);
    vertex(336, 220);
    vertex(328, 253);
    endShape();
    popMatrix();
    popMatrix();

    fill(c[2]);

    pushMatrix();
    translate(0, 0);
    beginShape();
    vertex(179, 58);
    bezierVertex(97, 128, 152, 211, 176, 243);
    bezierVertex(3, 169, 91, 95, 179, 58);
    endShape();
    popMatrix();

    pushMatrix();
    translate(441, 304);
    scale(-1);
    beginShape();
    vertex(179, 58);
    bezierVertex(97, 128, 152, 211, 176, 243);
    bezierVertex(3, 169, 91, 95, 179, 58);
    endShape();
    popMatrix();

    pushMatrix();
    scale(2.2);
    translate(-177, -164);
    /**beginShape();
    vertex(347, 244);
    vertex(311, 229);
    vertex(298, 194);
    vertex(279, 225);
    vertex(272, 224);
    vertex(259, 200);
    vertex(245, 226);
    vertex(186, 258);
    vertex(182, 326);
    vertex(251, 349);
    vertex(267, 367);
    vertex(274, 374);
    vertex(287, 355);
    vertex(366, 330);
    vertex(367, 247);
    vertex(346, 244);
    endShape();
    **/
    beginShape();
    vertex(330, 254);
    vertex(241, 254);
    vertex(233, 215);
    vertex(336, 220);
    vertex(328, 253);
    endShape();
    popMatrix();

    popMatrix();

};
var Sisimus = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    //wing shading

    BM(-27, 53, 0.34);
    BM(-7, 91, 0.25);
    BM(21, 64, 0.27);
    BM(16, 91, 0.25);
    pushMatrix();
    fill(c[0]);
    translate(41, 54);
    scale(1);

    pushMatrix();
    translate(0, 30);
    scale(1);
    pushMatrix(); {
        translate(-9, -83);
        scale(0.25);
        rotate(0);
        fill(c[0]);
        beginShape();
        vertex(129, 76);
        bezierVertex(271, 72, 272, 200, 245, 264);
        bezierVertex(243, 243, 148, 141, 129, 76);
        endShape();
    }
    popMatrix();

    pushMatrix(); {
        translate(-95, -94);
        scale(0.3);
        rotate(0);
        fill(c[0]);
        beginShape();
        vertex(344, 81);
        bezierVertex(322, 124, 349, 155, 245, 264);
        bezierVertex(243, 243, 168, 142, 344, 81);
        endShape();
    }
    popMatrix();

    pushMatrix(); {
        translate(-62, -84);
        scale(0.2);
        rotate(0);
        fill(c[2]);
        beginShape();
        vertex(344, 81);
        bezierVertex(322, 124, 349, 155, 245, 264);
        bezierVertex(243, 243, 168, 142, 344, 81);
        endShape();
    }
    popMatrix();

    pushMatrix(); {
        translate(-2, -78);
        scale(0.2);
        rotate(0);
        fill(c[1]);
        beginShape();
        vertex(129, 76);
        bezierVertex(271, 72, 272, 200, 245, 264);
        bezierVertex(243, 243, 148, 141, 129, 76);
        endShape();
    }
    popMatrix();
    popMatrix();
    noStroke();

    //back ear

    //outer part of the body (darker part)
    fill(c[0]);
    ellipse(18, 20, 80, 75);

    //inner part of the body (lighter part)
    fill(c[1]);
    ellipse(21, 20, 73, 75);

    //inner part of the front ear (closest to the screen)
    fill(c[0]);

    ellipse(16, 72, 50, 60);
    //outer part of the front ear
    fill(c[1]);
    ellipse(19, 69, 50, 60);

    //wing

    //wing... arm?
    fill(c[0]);

    //the dark of the eye
    fill(0);
    ellipse(14, 8, 10, 10);
    ellipse(43, 10, 8, 8);

    //the light part of the eye
    fill(255);
    ellipse(16, 6, 3, 3);
    ellipse(44, 8, 2.5, 2.5);
    fill(c[0]);
    feet(-258, -240, 1);
    fill(c[1]);
    feet(-258, -244, 1.01);
    fill(c[1]);
    ellipse(15, 19, 20, 20);
    ellipse(41, 21, 20, 20);
    popMatrix();

    popMatrix();
};
var BEx = function(x, y, s) {
pushMatrix();
strokeWeight(1);
translate(x, y);
scale(s);
pushMatrix();
stroke(0, 0, 0);
fill(0, 0, 0);
ellipse(259, 302, 76, 70);
beginShape();
curveVertex(243, 331);
curveVertex(243, 331);
curveVertex(241, 347);
curveVertex(236, 411);
curveVertex(249, 427);
curveVertex(276, 427);
curveVertex(288, 417);
curveVertex(291, 388);
curveVertex(288, 347);
curveVertex(280, 323);
curveVertex(272, 321);
curveVertex(243, 332);
endShape();
beginShape();
curveVertex(240, 417);
curveVertex(240, 417);
curveVertex(225, 430);
curveVertex(232, 438);
curveVertex(249, 435);
curveVertex(262, 417);
curveVertex(243, 417);
endShape();
beginShape();
curveVertex(262, 425);
curveVertex(262, 425);
curveVertex(257, 438);
curveVertex(260, 446);
curveVertex(272, 444);
curveVertex(278, 420);
curveVertex(267, 427);
endShape();
fill(255, 0, 0);
beginShape();
curveVertex(265, 297);
curveVertex(265, 297);
curveVertex(286, 294);
curveVertex(286, 299);
curveVertex(281, 308);
curveVertex(270, 307);
curveVertex(268, 300);
endShape();
beginShape();
curveVertex(233, 299);
curveVertex(233, 299);
curveVertex(249, 300);
curveVertex(246, 308);
curveVertex(233, 313);
curveVertex(228, 299);
curveVertex(248, 299);
endShape();
fill(0, 0, 0);
beginShape();
curveVertex(302, 348);
curveVertex(302, 348);
curveVertex(302, 358);
curveVertex(310, 364);
curveVertex(321, 358);
curveVertex(326, 345);
curveVertex(318, 342);
curveVertex(315, 334);
curveVertex(304, 342);
curveVertex(302, 355);
curveVertex(308, 363);
endShape();
beginShape();
curveVertex(222, 355);
curveVertex(222, 355);
curveVertex(222, 366);
curveVertex(219, 376);
curveVertex(209, 371);
curveVertex(204, 358);
curveVertex(220, 352);
endShape();
beginShape();
curveVertex(220, 363);
curveVertex(220, 363);
endShape();
popMatrix();
popMatrix();
noStroke();
};
var sapling = function(x, y, s, r){
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    pushMatrix();
    rotate(100);
    fill(10, 10, 10);
        beginShape();
            vertex(34, -58);
            bezierVertex(24, -45, 25, -35, 24, -31);
            bezierVertex(29, -1, 15, -1, 5, 5);
            bezierVertex(-4, 9, -7, 8, -10, 14);
            vertex(-11, 20);
            vertex(-14, -5);
            vertex(14, -45);
        endShape();
        fill(140, 37, 158);
    beginShape();
            vertex(0, -25);
            bezierVertex(20, -45, 22, -35, 23, -33);
            bezierVertex(28, -1, 18, -3, 7, 4);
            bezierVertex(-5, 12, -7, 5, -5, -9);
            bezierVertex(-8, -25, -25, 5, 0, -25);
        endShape();
        fill(3, 3, 3);
        beginShape();
            vertex(-12, 15);
            bezierVertex(-27, -11, -6, -33, -5, -56);
            bezierVertex(11, -48, 12, -48, 34, -59);
            bezierVertex(21, -48, -8, -23, -10, 16);
        endShape();
    popMatrix();
    stroke(0);
    strokeWeight(10);
    line(-18, 0, -12, 20);
    line(-10, 44, -12, 20);
    line(-28, 0, -32, 20);
    line(-31, 46, -32, 20);
    line(-28, -14, -60, 16);
    noStroke();
    ellipse(-24, -15, 40, 40);
    fill(250, 15, 246);
    ellipse(-37, -17, 7, 7);
    ellipse(-23, -17, 7, 7);
    popMatrix();
};
var clicked = false;
var scene = 0;
var page = 0;
var talking = function(message, lineY){
        fill(255);
        textSize(25);
        text(message, 300, 400);
        line(300, 410 + lineY, 360, 510);
        if(clicked){
            if(page <= 16){
            page++;
            } else {
                page = 0;
                scene = 2;
            }
        }
        clicked = false;
};
draw = function() {
    background(25);
    pushMatrix();
    scale(0.860, 0.860);
    background(25);
    textAlign(CENTER, CENTER);
    textFont(createFont("Trebuchet MS Bold"));
    fill(255);
    if(scene===0){
        textSize(20);
        for(var i = -5; i < 820; i += 108){
            for(var j = -5; j < 750; j += 106){
                image(getImage("avatars/leaf-grey"), i, j, width/11, height/11);
            }
        }
        textSize(50);
        fill(255);
        text("Contest:", 350, 50);
        pushMatrix();
        translate(350, 350);
        scale(1.8);
        textSize(20);
        image(getImage("creatures/Winston"), -86, -118, 45, 45);
        fill(255);
        text("Why", -118, -140);
        text("Popular", 15, -140);
        textSize(101);
        text("Av tars", -29, -112);
        pushMatrix();
        textSize(130);
        translate(163, -111);
        rotate(13);
        text("?", 0, 0);
        popMatrix();
        popMatrix();
        fill(242, 197, 63, 150);
        for(var i = 0; i <= 300; i += 50){
        ellipse(350, 350, i, i);
        }
        BEx(340, 0);
        pushMatrix();
        rotate(20);
        image(getImage("avatars/leafers-ultimate"), 550, 224, 150, 150);
        popMatrix();
        pushMatrix();
        rotate(-20);
        Sisimus(0, 450);
        popMatrix();
        pushMatrix();
        scale(-1, 1);
        sapling(-100, 350, 1.5);
        popMatrix();
        fill(255);
        textSize(30);
        text("Was your entry crowned the next character\nin WPA (Why Popular Avatars?)?", 350, 600);
        textSize(20);
        text("~ Click to read on ~", 350, 670);
        text("BEx's character,\nBlank Expression", 600, 394);
        text("My character,\nNameless", 100, 394);
        text("DEADLINE: July 1st, 2021", 350, 20);
        image(getImage("avatars/questionmark"), 275, 280, 150, 150);
        text("Your Character!?", 350, 394);
        if(clicked){
            scene++;
        }
        clicked = false;
    }
    if(scene===1){
        if(page <= 4 || page >= 15){
        stroke(255);
        strokeWeight(4);
        image(getImage("avatars/leafers-ultimate"), 350, 504, 150, 150);} else {
        pushMatrix();
        rotate(25);
        image(getImage("avatars/leafers-ultimate"), 830, 284, 150, 150);
        popMatrix();
        }
    if(page===0){
        talking("Hey y'all! CyberWolf here.\n(click to continue)", 30);
    }
    if(page===1){
        talking("First off, I'd like to thank\nEVERYONE for their entries.\nit really means a lot to see a lot\nof people support a series that\nstarted off as a small movie that\nI didn't expect to get popular.", 80);
    }
    if(page===2){
        talking("But enough about that.", 30);
    }
    if(page===3){
        talking("I'm sure you're all waiting for the contest\nresults.", 30);
    }
    if(page===4){
        talking("In a few seconds, I'm gonna show you\nthe top 10 entries. Here we go:", 35);
    }
    if(page===5){
        textSize(50);
        fill(255, 255, 255, 2);
        noStroke();
        for(var i = 0; i <= 450; i += 5){
            ellipse(350, 350, i, i);
        }
        fill(255);
        text("#10:", 350, 50);
        textSize(70);
        text("Dude with a shoe", 350, 150);
        textSize(25);
        text("CW's comments:", 350, 500);
        textSize(30);
        fill(255);
        text("Technically, he has two shoes, but y'know :P\nNicely made design, but lack of effort\nshows a little. Overall, nice job :D", 350, 600);
        dude(50, -22, 1.5);
        if(clicked){
            page = 6;
        }
        clicked = false;
    }
    if(page===6){
        textSize(50);
        fill(255, 255, 255, 2);
        noStroke();
        for(var i = 0; i <= 450; i += 5){
            ellipse(350, 350, i, i);
        }
        fill(255);
        text("#9:", 350, 50);
        textSize(70);
        text("Sir Cloudsburry", 350, 131);
        textSize(25);
        text("CW's comments:", 350, 500);
        textSize(30);
        fill(255);
        text("Kinda reminds me of Watson from Sherlock\nHolmes. Not exactly what I'm looking\nfor, but hey; I like the the design :)", 350, 600);
        raincloud(150, 140, 1);
        if(clicked){
            page = 7;
        }
        clicked = false;
    }
    if(page===7){
        textSize(50);
        fill(255, 255, 255, 2);
        noStroke();
        for(var i = 0; i <= 450; i += 5){
            ellipse(350, 350, i, i);
        }
        fill(255);
        text("#8:", 350, 50);
        textSize(70);
        text("PagaSaur", 350, 131);
        textSize(25);
        text("CW's comments:", 350, 500);
        textSize(30);
        fill(255);
        text("This is the first pre-coded entry in the\ntop 10. I can see a few ideas in this character, \n thought some others would fit the\nideas better. Nice work!", 350, 600);
        pagaSaur(94, 140, 1);
        if(clicked){
            page = 8;
        }
        clicked = false;
    }
    if(page===8){
        textSize(50);
        fill(255, 255, 255, 2);
        noStroke();
        for(var i = 0; i <= 450; i += 5){
            ellipse(350, 350, i, i);
        }
        fill(255);
        text("#7:", 350, 50);
        textSize(70);
        text("ERrOR303", 350, 131);
        textSize(25);
        text("CW's comments:", 350, 500);
        textSize(30);
        fill(255);
        text("I LOVE that spinning ring-thing. However,\nthe design was a little bit bland, and\nI wish it had a little more designs\nand patterns in it. Awesome work!", 350, 600);
        complete(160, 140, 1.7);
        if(clicked){
            page = 9;
        }
        clicked = false;
    }
    if(page===9){
        textSize(50);
        fill(255, 255, 255, 2);
        noStroke();
        for(var i = 0; i <= 450; i += 5){
            ellipse(350, 350, i, i);
        }
        fill(255);
        text("#6:", 350, 50);
        textSize(70);
        text("Metrodor", 350, 131);
        textSize(25);
        text("CW's comments:", 350, 500);
        textSize(30);
        fill(255);
        text("The personality and originality of this character\ngives it the #6 spot. I wish there was a \n seedling, sapling and tree form though...\nBeautiful!", 350, 600);
        UltimateAvatar(60,134,1.8,1);
        if(clicked){
            page = 10;
        }
        clicked = false;
    }
    if(page===10){
        textSize(50);
        fill(255, 2);
        noStroke();
        for(var i = 0; i <= 450; i += 5){
            ellipse(350, 350, i, i);
        }
        fill(255);
        text("#5:", 350, 50);
        textSize(70);
        text("Among Us Batman", 350, 131);
        textSize(25);
        text("CW's comments:", 350, 500);
        textSize(30);
        fill(255);
        text("I love the design, but the see-through aspect\nis kinda... SUS", 350, 600);
        AMOGUSbatman(160,150,1);
        if(clicked){
            page = 11;
        }
        clicked = false;
    }
    if(page===11){
        textSize(50);
        fill(255, 2);
        noStroke();
        for(var i = 0; i <= 450; i += 5){
            ellipse(350, 350, i, i);
        }
        fill(255);
        text("#4:", 350, 50);
        textSize(70);
        text("Pigissus", 350, 131);
        textSize(25);
        text("CW's comments:", 350, 500);
        textSize(30);
        fill(255);
        text("I kinda remembered this.\nThe fact that this was coded a few months\nbefore the contest was the only thing\nthat was wrong with it. Nice!", 350, 600);
        ultimatePigasus(340,380,1.5);
        if(clicked){
            page = 12;
        }
        clicked = false;
    }
    if(page===12){
        textSize(50);
        fill(237, 116, 17, 2);
        noStroke();
        for(var i = 0; i <= 450; i += 5){
            ellipse(350, 350, i, i);
        }
        fill(143, 92, 26);
        text("#3:", 350, 50);
        textSize(70);
        text("Powerledge", 350, 131);
        textSize(25);
        text("CW's comments:", 350, 500);
        textSize(30);
        fill(143, 92, 26);
        text("I love this little dude! However, the code didn't\nfollow the standard format, and was hard\nto read.", 350, 600);
        stroke(0);
        pushMatrix();
        scale(1.5, 1.5);
        powerledge(200, 200, 167, 353, 244, 214, 200, 200, 30, -30);
        popMatrix();
        if(clicked){
            page = 13;
        }
        clicked = false;
    }
    if(page===13){
        textSize(50);
        fill(209, 195, 184, 2);
        noStroke();
        for(var i = 0; i <= 450; i += 5){
            ellipse(350, 350, i, i);
        }
        fill(143, 143, 143);
        text("#2:", 350, 50);
        textSize(70);
        text("Spectrum", 350, 131);
        textSize(25);
        text("CW's comments:", 350, 500);
        textSize(30);
        fill(143);
        text("The glowy effect on this character is great!\nKudos!", 350, 600);
        spectrum(350,300, 1.5);
        if(clicked){
            page = 14;
        }
        clicked = false;
    }
    if(page===14){
        textSize(50);
        fill(209, 195, 184, 2);
        noStroke();
        for(var i = 0; i <= 450; i += 5){
            ellipse(350, 350, i, i);
        }
        fill(240, 221, 17);
        text("#1:", 350, 50);
        textSize(70);
        text("Kit da cat", 350, 131);
        textSize(25);
        text("CW's comments:", 350, 500);
        textSize(30);
        fill(240, 221, 17);
        text("The efficiency and asthetics of this character\nare the attributes that gave it the #1\nspot. Congratulations, HavenHollow!!", 350, 600);
        Kit(270,100, 60);
        if(clicked){
            page = 15;
        }
        clicked = false;
    }
    if(page===15){
        talking("Welp, that wraps up the contest. If you scored\nunderneath the top 10, feel free to ask\nme what place you got.", 40);
    }
    if(page===16){
        talking("As for the top 3, I'll get y'all your prizes ASAP\ncongrats :) Everyone else, thank you again\nfor your submitions and stay tuned for WPA? 3 :P", 40);
    }
    if(page===17){
        talking("This is CyberWolf, Signing off for now.", 10);
    }
    }
    if(scene===2){
        background(0);
        textSize(50);
        text("Subscribe or I'll destroy your\nminecraft world", 350, 350);
    }
    popMatrix();
    clicked = false;
};
mouseClicked = function(){
    clicked = true;
};
