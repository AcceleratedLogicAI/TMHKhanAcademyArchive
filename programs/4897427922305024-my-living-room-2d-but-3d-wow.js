/** 

  Do you want to request somthing? Go to this WoF request page!
  https://www.khanacademy.org/computer-programming/wart/5513201201397760
  
  Or do you wanna see more of my content? Go here and enjoy chickens!
  https://www.khanacademy.org/computer-programming/chickens/5144637580197888


**/
//Reflection was by acceident. :\
var couchs = function() {
strokeWeight(2.5);
// legs
{
pushMatrix();
translate(200,-67);
stroke(31, 31, 31);
fill(54, 54, 54);
beginShape();
vertex(112, 200);
vertex(117, 202);
vertex(120, 200);
vertex(123, 185);
vertex(109, 185);
endShape();
popMatrix();
pushMatrix();
translate(-10,-70);
stroke(31, 31, 31);
fill(54, 54, 54);
beginShape();
vertex(112, 200);
vertex(117, 202);
vertex(120, 200);
vertex(123, 185);
vertex(109, 185);
endShape();
popMatrix();
}

// top
{
pushMatrix();
stroke(138, 28, 28);
fill(194, 74, 74);
beginShape();
curveVertex(0, 40);
curveVertex(199, 11);
curveVertex(328, 25);
curveVertex(328, 92);
curveVertex(203, 95);
curveVertex(20, 53);
endShape();
beginShape();
curveVertex(0, 40);
curveVertex(200, 12);
curveVertex(84, 24);
curveVertex(93, 86);
curveVertex(205, 94);
curveVertex(20, 53);
endShape();
popMatrix();
}
// bottom
{
pushMatrix();
translate(0, 61);
scale(1, 0.6);
beginShape();
curveVertex(0, 40);
curveVertex(200, 12);
curveVertex(84, 24);
curveVertex(93, 86);
curveVertex(205, 94);
curveVertex(20, 53);
endShape();
beginShape();
curveVertex(0, 40);
curveVertex(199, 11);
curveVertex(328, 25);
curveVertex(328, 92);
curveVertex(203, 95);
curveVertex(20, 53);
endShape();
popMatrix();
}

// side left
{
pushMatrix();
translate(110, 130);
rotate(180);
scale(0.15, 0.8);
beginShape();
curveVertex(0, 40);
curveVertex(200, 12);
curveVertex(84, 24);
curveVertex(93, 86);
curveVertex(211, 94);
curveVertex(20, 53);
endShape();
beginShape();
curveVertex(0, 40);
curveVertex(199, 11);
curveVertex(328, 25);
curveVertex(328, 92);
curveVertex(203, 95);
curveVertex(20, 53);
endShape();
popMatrix();
}

//side right
{
pushMatrix();
translate(370, 130);
rotate(180);
scale(0.15, 0.8);
beginShape();
curveVertex(0, 40);
curveVertex(200, 12);
curveVertex(84, 24);
curveVertex(93, 86);
curveVertex(206, 93);
curveVertex(20, 53);
endShape();
beginShape();
curveVertex(0, 40);
curveVertex(199, 11);
curveVertex(328, 25);
curveVertex(328, 92);
curveVertex(203, 95);
curveVertex(20, 53);
endShape();
popMatrix();
}

//lighting
{
    
    pushMatrix();
    noStroke();
    fill(255, 255, 255, 35);
    beginShape();
    curveVertex(161, 91);
    curveVertex(70, 48);
    curveVertex(72, 66);
    curveVertex(0, -45);
    endShape();
    popMatrix();
    
    pushMatrix();
    beginShape();
    curveVertex(0, 40);
    curveVertex(199, 11);
    curveVertex(328, 92);
    curveVertex(205, 95);
    curveVertex(20, 53);
    endShape();
    beginShape();
    curveVertex(0, 40);
    curveVertex(199, 12);
    curveVertex(84, 24);
    curveVertex(93, 86);
    curveVertex(205, 94);
    curveVertex(20, 53);
    endShape();
    popMatrix();
    
}

};
var modern_lamp = function() {
    //legs
 {
     stroke(148, 89, 50);
   pushMatrix();
 beginShape();
 scale(0.9);
 translate(15,64);
   rotate(345);
 fill(135, 84, 76);
 vertex(130,300);
 vertex(200,60);
 vertex(208,65);
 vertex(140, 305); 
 vertex(129, 300);
 endShape();
 popMatrix();
 
 pushMatrix();
 beginShape();
 fill(156, 94, 84);
 vertex(130,300);
 vertex(200,60);
 vertex(208,65);
 vertex(140, 305); 
 vertex(129, 300);
 endShape();
 popMatrix();  
 pushMatrix();
 beginShape();
 translate(5,2);
 fill(156, 94, 84);
 vertex(130,300);
 vertex(200,60);
 vertex(208,65);
 vertex(140, 305); 
 vertex(129, 300);
 endShape();
 popMatrix();  
 pushMatrix();
 beginShape();
 translate(-6,115);
   rotate(330);
 fill(156, 94, 84);
 vertex(130,300);
 vertex(200,60);
 vertex(208,65);
 vertex(140, 305); 
 vertex(129, 300);
 endShape();
 popMatrix();
  pushMatrix();
 beginShape();
 translate(0,115);
   rotate(330);
  fill(130, 78, 70);
 vertex(130,300);
 vertex(200,60);
 vertex(208,65);
 vertex(140, 305); 
 vertex(129, 300);
 endShape();
 popMatrix();
 
 } 
   //lamp top
 {
     stroke(92, 54, 14);
 pushMatrix();
 fill(235, 200, 103);
 beginShape();
 vertex(150,16);
 vertex(152,53);
 vertex(149,75);
 vertex(160,80);
 vertex(181,84);
 vertex(204,85);
 vertex(223,85);
 vertex(237,82);
 vertex(249,78);
 vertex(250,75);
 vertex(248,45);
 vertex(251,18);
 vertex(240,12);
 vertex(226,9);
 vertex(204,8);
 vertex(184,8);
 vertex(164,12);
 vertex(150,16);
 vertex(150,20);
 endShape();
 popMatrix();
 
 
  pushMatrix();
fill(255, 216, 107);
 beginShape();
 vertex(150,16);
 vertex(152,53);
 vertex(149,75);
 vertex(160,80);
 vertex(181,84);
 vertex(204,85);
 vertex(223,85);
 vertex(237,82);
 endShape();
 popMatrix();
 
   pushMatrix();
   noStroke();
fill(240, 204, 105);
 beginShape();
 vertex(150,16);
 vertex(152,53);
 vertex(204,85);
 vertex(223,85);
 vertex(237,82);
 endShape();
 popMatrix();
  pushMatrix();
 noFill();
 strokeWeight(1.5);
 stroke(94, 52, 7);
 //fill(255, 0, 0);
 arc(200, 20, 100, 20, 0, 180);
 arc(200, 21, 100, 20, 210, 331);
 arc(200, 75, 100, 20, 0, 180);
 ellipse(200, 18, 101, 20);
 popMatrix();
 }
   // lighting
 {
     pushMatrix();
 beginShape();
 noStroke();
 translate(-6,22);
 fill(255, 255, 255, 45);
 vertex(130,300);
 vertex(200,60);
 vertex(208,65);
 vertex(129, 300);
 endShape();
 popMatrix();  
 
  pushMatrix();
 beginShape();
 translate(2,132);
   rotate(330);
 vertex(130,300);
 vertex(200,60);
 vertex(208,65);

 vertex(129, 300);
 endShape();
 popMatrix();
 }
};
var pillow1 = function() {
noFill();
// pillow outline
{
fill(45, 143, 145);
stroke(37, 115, 103);
strokeWeight(1.5);
pushMatrix();
beginShape();
curveVertex(242,20);
curveVertex(293,136);
curveVertex(313,150);
curveVertex(300,16);
curveVertex(260,17);
curveVertex(186,10);
curveVertex(152,17);
curveVertex(152,150);
curveVertex(182,151);
curveVertex(284,148);
curveVertex(298,139);
endShape(CLOSE);
popMatrix();
}
// detail
{
noFill();
stroke(203, 230, 51);
strokeWeight(3);

pushMatrix();
beginShape();
curveVertex(182,451);
curveVertex(284,148);
curveVertex(242,139);
curveVertex(196,91);
curveVertex(155,157);
curveVertex(196,62);
curveVertex(226,145);
curveVertex(253,139);
curveVertex(312,150);
curveVertex(281,124);
endShape(CLOSE);
popMatrix();

pushMatrix();
beginShape();
curveVertex(253,139);
curveVertex(179,150);
curveVertex(253,87);
curveVertex(281,122);
endShape(CLOSE);
popMatrix();
}

//lighting
{
noStroke();
fill(255,255,255,50);
    pushMatrix();
beginShape();
curveVertex(300,16);
curveVertex(260,17);
curveVertex(186,10);
curveVertex(152,17);
curveVertex(152,150);
curveVertex(182,50);
endShape(CLOSE);
popMatrix();
}
};
var pillow2 = function() {
// outline
{
fill(230, 201, 163);
stroke(196, 172, 141);
strokeWeight(1.5);
pushMatrix();
beginShape();
curveVertex(242,20);
curveVertex(293,136);
curveVertex(313,150);
curveVertex(300,16);
curveVertex(260,17);
curveVertex(186,10);
curveVertex(152,17);
curveVertex(152,150);
curveVertex(182,151);
curveVertex(284,148);
curveVertex(298,139);
endShape(CLOSE);
popMatrix();
}
// detail
{
    noFill();
      strokeWeight(5);
    pushMatrix();
    translate(-50,0);
    stroke(44, 148, 9,150);
    beginShape();
    vertex(301,72);
    bezierVertex(319, 200, 276 ,137, 273, 77);
    endShape();
    popMatrix();
    
    pushMatrix();
    //rotate(20);
    translate(-76,54);
    rotate(-10);
    strokeWeight(5);
    beginShape();
    vertex(301,72);
    bezierVertex(319, 200, 276 ,137, 273, 77);
    endShape();
    popMatrix();
    
        pushMatrix();
    //rotate(20);
    translate(-10,-50);
    rotate(10);
    beginShape();
    vertex(301,72);
    bezierVertex(319, 200, 276 ,137, 273, 77);
    endShape();
    popMatrix();
    
            pushMatrix();
    beginShape();
    translate(-50,-50);
    vertex(301,198);
    bezierVertex(319, 100, 212 ,-2, 222, 128);
    endShape();
    popMatrix();
    
    noStroke();
    fill(255, 61, 61);
    ellipse(176, 70, 50, 53);
    fill(230, 201, 163);
    ellipse(176, 70, 10, 10);
    ellipse(200, 70, 10, 10);
   // fill(230, 201, 163,200);
    ellipse(176, 45, 10, 5);
    //fill(230, 201, 163);
    ellipse(152, 70, 5, 10);
    ellipse(176, 96, 10, 10);
    ellipse(194, 89, 10, 10);
    ellipse(194, 52, 10, 10);
    ellipse(158, 89, 10, 10);
    ellipse(159, 52, 10, 10);
    strokeWeight(2);
    
    
}
// lighting
{
noStroke();
fill(255,255,255,50);
    pushMatrix();
beginShape();
curveVertex(300,16);
curveVertex(260,17);
curveVertex(186,10);
curveVertex(152,17);
curveVertex(152,150);
curveVertex(182,50);
endShape(CLOSE);
popMatrix();
}
};
var ottoman = function() {
 //legs 
{
pushMatrix();
translate(200,-96);
stroke(31, 31, 31);
fill(54, 54, 54);
beginShape();
vertex(112, 200);
vertex(117, 202);
vertex(120, 200);
vertex(123, 185);
vertex(109, 185);
endShape();
popMatrix();
pushMatrix();
translate(-3,-96);
stroke(31, 31, 31);
fill(54, 54, 54);
beginShape();
vertex(112, 200);
vertex(117, 202);
vertex(120, 200);
vertex(123, 185);
vertex(109, 185);
endShape();
popMatrix();
}

// ottoman
{

fill(45, 143, 145);
stroke(37, 115, 103);
pushMatrix();
beginShape();
curveVertex(0, 40);
curveVertex(199, 11);
curveVertex(328, 25);
curveVertex(328, 92);
curveVertex(203, 95);
curveVertex(20, 53);
endShape();
beginShape();
curveVertex(0, 40);
curveVertex(200, 12);
curveVertex(84, 24);
curveVertex(93, 86);
curveVertex(205, 94);
curveVertex(20, 53);
endShape();
popMatrix();
}

//lighting
{
    pushMatrix();
noStroke();
fill(255, 255, 255,50);
beginShape();
curveVertex(0, 40);
curveVertex(295, 16);
curveVertex(209, 12);
curveVertex(84, 24);
curveVertex(93, 86);
curveVertex(205, 94);
endShape();
popMatrix();
}

stroke(31, 31, 31);
fill(46, 46, 46);
ellipse(114, 20, 20, 5);
ellipse(182, 20, 20, 5);
ellipse(242, 20, 20, 5);
ellipse(155, 14, 20, 5);
ellipse(217, 14, 20, 5);
ellipse(264, 14, 20, 5);
};
var floorandbackgorund = function () {
var SYD = function () {
    noStroke();
    fill(255, 255, 255);
pushMatrix();
beginShape();
vertex(58,200);
vertex(275,171);
vertex(439,269);
vertex(157,327);
endShape(CLOSE);
popMatrix();
};
var SYDmask = function () {
    var lerping = [];
    lerping[0] = color(179, 124, 75);
    lerping[400] = color(41, 16, 4);
    for(var i = 1; i <= 400; i ++){
        lerping[i] = lerpColor(lerping[0], lerping[400], i/400);
    }
    for(var d = 0; d <= 400; d++){
        stroke(lerping[d]);
        line(0, d, 600, d);
    }
};

    SYDmask();
    var fillmask = get(0, 0, 600, 600);
    background(0, 0, 0);
    SYD();
    var masking = get(0, 0, 600, 600);
    fillmask.mask(masking);

var finishmask = function (x, y, w, h) {
        background(215, 200, 160);
    image(fillmask, x, y, w, h);
};
finishmask(0, 0, 600, 600);
};
var tiger_my_cat = function() {
    noStroke();
 fill(255, 119, 0);
 beginShape();
 vertex(269,302);
 vertex(266,314);
 vertex(263,325);
 vertex(267,334);
 vertex(276,332);
 vertex(279,329);
 vertex(270,347);
 vertex(285,335);
 vertex(283,351);
 vertex(294,338);
 vertex(293,346);
 vertex(303,333);
 vertex(310,345);
 vertex(309,323);
 vertex(347,323);
 vertex(343,311);
 vertex(318,314);
 vertex(300,305);
 vertex(287,314);
 vertex(281,301);
 vertex(279,307);
 vertex(273,308);
 endShape();
 strokeWeight(1);
 stroke(0, 0, 0);
//Tiger sketched out
line(274, 313, 270, 302);
line(270, 302, 267, 315);
line(266, 316, 264, 325);
line(264, 326, 268, 333);
line(277, 333, 267, 335);
line(276, 332, 288, 321);
line(288, 321, 282, 301);
line(280, 308, 281, 301);
line(280, 311, 276, 314);
line(283, 323, 302, 321);
line(281, 328, 301, 335);
line(265, 324, 251, 318);
line(261, 327, 242, 332);
line(268, 320, 268, 320);
line(279, 321, 279, 321);
line(260, 327, 266, 325);
line(286, 316, 299, 306);
line(307, 309, 299, 305);
line(304, 308, 318, 315);
line(319, 315, 342, 311);
line(344, 311, 348, 323);
line(348, 323, 325, 324);
line(309, 323, 309, 346);
line(309, 346, 302, 328);
line(302, 328, 283, 352);
line(283, 352, 288, 328);
line(286, 331, 280, 330);
line(280, 329, 270, 348);
line(271, 347, 284, 336);
line(295, 337, 293, 348);
line(293, 348, 302, 334);
line(309, 322, 326, 322);
line(339, 314, 334, 320);
line(334, 320, 332, 313);
line(301, 307, 301, 313);
line(301, 313, 308, 311);
line(290, 313, 290, 317);
line(291, 317, 294, 310);
line(317, 314, 314, 318);
line(314, 318, 322, 316);
line(269, 328, 270, 328);
line(270, 325, 270, 326);

//reflection POWER!!!!!!! ノ(*￣０￣)ノ
{
strokeWeight(1);
}
//
};
var mocha_my_cat = function() {
    noStroke();
 fill(41, 41, 41);
 beginShape();
 vertex(269,302);
 vertex(266,314);
 vertex(263,325);
 vertex(267,334);
 vertex(276,332);
 vertex(279,329);
 vertex(270,347);
 vertex(285,335);
 vertex(283,351);
 vertex(294,338);
 vertex(293,346);
 vertex(303,333);
 vertex(310,345);
 vertex(309,323);
 vertex(347,323);
 vertex(343,311);
 vertex(318,314);
 vertex(300,305);
 vertex(287,314);
 vertex(281,301);
 vertex(279,307);
 vertex(273,308);
 endShape();
 strokeWeight(1);
 stroke(0, 0, 0);
//Tiger sketched out
line(274, 313, 270, 302);
line(270, 302, 267, 315);
line(266, 316, 264, 325);
line(264, 326, 268, 333);
line(277, 333, 267, 335);
line(276, 332, 288, 321);
line(288, 321, 282, 301);
line(280, 308, 281, 301);
line(280, 311, 276, 314);
line(283, 323, 302, 321);
line(281, 328, 301, 335);
line(265, 324, 251, 318);
line(261, 327, 242, 332);
line(268, 320, 268, 320);
line(279, 321, 279, 321);
line(260, 327, 266, 325);
line(286, 316, 299, 306);
line(307, 309, 299, 305);
line(304, 308, 318, 315);
line(319, 315, 342, 311);
line(344, 311, 348, 323);
line(348, 323, 325, 324);
line(309, 323, 309, 346);
line(309, 346, 302, 328);
line(302, 328, 283, 352);
line(283, 352, 288, 328);
line(286, 331, 280, 330);
line(280, 329, 270, 348);
line(271, 347, 284, 336);
line(295, 337, 293, 348);
line(293, 348, 302, 334);
line(309, 322, 326, 322);
line(339, 314, 334, 320);
line(334, 320, 332, 313);
line(301, 307, 301, 313);
line(301, 313, 308, 311);
line(290, 313, 290, 317);
line(291, 317, 294, 310);
line(317, 314, 314, 318);
line(314, 318, 322, 316);
line(269, 328, 270, 328);
line(270, 325, 270, 326);

//reflection POWER!!!!!!! ノ(*￣０￣)ノ
{
strokeWeight(1);
}
//
};
var display_everything = function() {
pushMatrix();
scale(1.4,0.7);
translate(-47,264);
new floorandbackgorund();
popMatrix();

pushMatrix();
scale(0.5);
translate(537, 516);
new modern_lamp();
popMatrix();

pushMatrix();
scale(0.7,0.8);
rotate(-1);
translate(83, 399);
new couchs();
popMatrix();

pushMatrix();
scale(0.5,0.8);
translate(756, 397);
rotate(5);
new couchs();
popMatrix();

pushMatrix();
scale(0.4,0.8);
translate(74, 400);
rotate(6);
new couchs();
popMatrix();

pushMatrix();
scale(0.3);
translate(634, 1110);
new pillow2();
popMatrix();

pushMatrix();
scale(0.27,0.3);
translate(620, 1117);
rotate(2);
new pillow1();
popMatrix();

pushMatrix();
scale(0.2,0.3);
translate(2375, 1158);
rotate(10);
new pillow2();
translate(-50, -29);
rotate(10);
new pillow1();
popMatrix();

pushMatrix();
scale(0.65);
translate(242, 573);
new ottoman();
popMatrix();

pushMatrix();
scale(0.7);
translate(28, 116);
new tiger_my_cat();
//translate(28, 116);
//new tiger_my_cat();
popMatrix();

pushMatrix();
scale(0.65);
translate(226, 246);
new mocha_my_cat();
popMatrix();
};
draw = function() {
    display_everything();
};