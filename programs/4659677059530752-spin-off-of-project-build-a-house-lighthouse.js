//Move the light and guide (non-existant) sailors to shore!!

var stars = function () {
    fill(247, 252192);
    ellipse(random(0, 400), random(0, 400), 3, 3);
};
var time = millis();
var ten = 15;
var eight = 8;
var five = 5;
var speedten = 2;
var speede = 2;
var speedf = 2;
var xOne = -100;
var yOne;
var xOner = 500;
var yOner;
var xTwo = -100;
var yTwo;
var xTwor = 500;
var yTwor;

noStroke();
draw = function() {
if (time > 1000){
fill(1, 10, 31);
}
fill(1, 10, 31, 10);
rect(-1, -1, 401, 401);
stars();
fill(247, 252, 192);
ellipse(50, 20, ten, ten);//STARS
ellipse(150, 200, ten, ten);
ellipse(350, 100, ten, ten);
ellipse(305, 343, ten, ten);
ellipse(10, 155, eight, eight);
ellipse(222, 50, eight, eight);
ellipse(390, 300, eight, eight);
ellipse(260, 250, five, five);
ellipse(120, 140, five, five);
ellipse(330, 190, five, five);

if (ten > 10) {
        speedten = -0.1;
    }
    if (ten < 1){
        speedten = 0.1;
    }
    ten = ten + speedten;
if (eight > 8) {
        speede = -0.2;
    }
    if (eight < 1){
        speede = 0.2;
    }
    eight = eight + speede;
if (five > 5) {
        speedf = -0.2;
    }
    if (five < 1){
        speedf = 0.2;
    }
    five = five + speedf;
strokeWeight(2);

stroke(218, 218, 218);

for(var x = 46; x < 100; x+=8) {
    var i = x * 20;
    line(x, 75, x, 100);//bars
}

noStroke();
var cloudOne = function(){
    fill(170, 173, 224);
    ellipse(xOne, yOne, 150, 30);
    
    fill(136, 138, 189, 248);
    ellipse(xOne+75, yOne-20, 70, 70);
    ellipse(xOne+40, yOne-10, 60, 60);
    ellipse(xOne-5, yOne, 70, 45);
    
    fill(170, 173, 224);
    ellipse(xOne-15, yOne-10, 30, 30);
    ellipse(xOne-30, yOne-2, 30, 30);
    ellipse(xOne+15, yOne-20, 50, 40);
    ellipse(xOne+47, yOne-20, 50, 53);
    ellipse(xOne+75, yOne-30, 60, 50);
};
var cloudOneR = function(){
    fill(170, 173, 224);
    ellipse(xOner, yOner, 150, 30);
    
    fill(136, 138, 189, 248);
    ellipse(xOner+75, yOner-20, 70, 70);
    ellipse(xOner+40, yOner-10, 60, 60);
    ellipse(xOner-5, yOner, 70, 45);
    
    fill(170, 173, 224);
    ellipse(xOner-15, yOner-10, 30, 30);
    ellipse(xOner-30, yOner-2, 30, 30);
    ellipse(xOner+15, yOner-20, 50, 40);
    ellipse(xOner+47, yOner-20, 50, 53);
    ellipse(xOner+75, yOner-30, 60, 50);
};
var cloudTwo = function(){
    fill(136, 138, 189, 248);//dark
    ellipse(xTwo, yTwo, 50, 45);
    ellipse(xTwo+40, yTwo+5, 70, 40);
    ellipse(xTwo+103, yTwo, 75, 50);
    ellipse(xTwo+142, yTwo-11, 27, 27);//seven (light)
    ellipse(xTwo+150, yTwo, 40, 15);
    ellipse(xTwo+72, yTwo-45, 50, 50);
    ellipse(xTwo-25, yTwo-13, 60, 60);
    
    
    fill(170, 173, 224);//light
    ellipse(xTwo+35, yTwo-20, 66, 66);
    ellipse(xTwo+5, yTwo-50, 45, 45);
    ellipse(xTwo+50, yTwo-65, 60, 40);
    ellipse(xTwo+88, yTwo-55, 35, 35);
    ellipse(xTwo+85, yTwo-15, 50, 35);
    ellipse(xTwo+115, yTwo-30, 45, 45);
    ellipse(xTwo+140, yTwo-15, 25, 20);
    ellipse(xTwo-23, yTwo-20, 57, 45);
};

var cloudTwoR = function(){
    fill(136, 138, 189, 248);//dark
    ellipse(xTwor, yTwor, 50, 45);
    ellipse(xTwor+40, yTwor+5, 70, 40);
    ellipse(xTwor+103, yTwor, 75, 50);
    ellipse(xTwor+142, yTwor-11, 27, 27);//seven (light)
    ellipse(xTwor+150, yTwor, 40, 15);
    ellipse(xTwor+72, yTwor-45, 50, 50);
    ellipse(xTwor-25, yTwor-13, 60, 60);
    
    
    fill(170, 173, 224);//light
    ellipse(xTwor+35, yTwor-20, 66, 66);
    ellipse(xTwor+5, yTwor-50, 45, 45);
    ellipse(xTwor+50, yTwor-65, 60, 40);
    ellipse(xTwor+88, yTwor-55, 35, 35);
    ellipse(xTwor+85, yTwor-15, 50, 35);
    ellipse(xTwor+115, yTwor-30, 45, 45);
    ellipse(xTwor+140, yTwor-15, 25, 20);
    ellipse(xTwor-23, yTwor-20, 57, 45);
};
var cloudThree = function(){
    fill(170, 173, 224);//light pt. 2
    ellipse(110, 290, 45, 30);//5
    
    fill(136, 138, 189, 248);//dark pt. 2
    ellipse(92, 309, 45, 35);
    ellipse(125, 305, 30, 30);
    ellipse(140, 310, 25, 30);
    ellipse(165, 314, 36, 36);
    ellipse(190, 300, 30, 40);
    
    fill(170, 173, 224);//light pt. 2
    ellipse(150, 270, 40, 40);//1
    ellipse(170, 290, 30, 30);
    ellipse(150, 294, 17, 17);
    ellipse(135, 290, 25, 25);//4
    ellipse(87, 307, 35, 30);//6
    
    fill(136, 138, 189, 248);//dark pt. 1
    ellipse(130, 240, 55, 55);
    ellipse(105, 229, 70, 66);
    ellipse(165, 245, 35, 35);
    ellipse(205, 267, 90, 50);
    ellipse(240, 275, 40, 40);
    ellipse(212, 295, 30, 30);
    ellipse(230, 297, 35, 30);
    ellipse(260, 292, 50, 40);
    ellipse(288, 290, 35, 35);
    ellipse(311, 290, 35, 30);
    ellipse(331, 286, 25, 10);
    ellipse(345, 284, 10, 10);
    
    fill(170, 173, 224);//light pt. 1
    ellipse(200, 200, 60, 60);
    ellipse(160, 220, 55, 55);
    ellipse(135, 195, 60, 45);
    ellipse(107, 220, 60, 50);
    ellipse(197, 240, 45, 37);
    ellipse(230, 225, 60, 55);
    ellipse(235, 250, 65, 25);
    ellipse(260, 230, 40, 40);
    ellipse(270, 250, 55, 35);
    ellipse(245, 260, 35, 30);
    ellipse(280, 270, 60, 40);
    ellipse(315, 280, 25, 17);
    ellipse(333, 282, 20, 10);
    ellipse(345, 282, 8, 7);
};
cloudOne();
cloudOneR();
cloudTwo();
xOne ++;
xOner --;
xTwo++;
if (xOne > 800){
    yOne = random(50, 300);
    xOne = random(-550, 100);
}   
if (xOner < -500){
    yOner = random(50, 300);
    xOner = random(400, 850);
}
if (xTwo > 800){
    yTwo = random(50, 300);
    xTwo = random(-550, 100);
} 

if (xTwor < -500){
    yTwor = random(50, 300);
    xTwor = random(400, 850);
}


fill(212, 212, 212);
triangle(67, 55, 70, 25, 73, 55);
fill(138, 134, 134);
ellipse(70, 54, 15, 10);
fill(112, 108, 108);
arc(70, 71, 50, 35, 180, 360);//top dome
fill(189, 187, 187);
rect(40, 70, 60, 7, 100);//top rect (above bars)
fill(255, 255, 255);
quad(40, 125, 100, 125, 120, 350, 20, 350);//lighthouse main body - white
fill(186, 186, 186);
rect(15, 315, 115, 300, 10);//lighthouse base

fill(156, 156, 156);
rect(40, 100, 60, 10, 100);//top round rectangle
fill(196, 192, 192);
ellipse(70, 110, 71, 15);//middle circle
fill(219, 212, 212);
quad(40, 125, 100, 125, 110, 110, 30, 110);//bottom triangle

fill(255, 255, 255);
beginShape(); 
vertex(41,134); 
bezierVertex(65,181.5,70,181,99,136); 
bezierVertex(112,108,32.5,108,40,134); 
endShape(); 

pushMatrix();
translate(0, -05);
beginShape(); //red middle stripe
fill(240, 67, 67);
vertex(25,282); 
bezierVertex(30,200,108,198,114,283); //last coordinate = bottom right corner
bezierVertex(98,269,56,265, 23,284); 
endShape();
beginShape(); 
vertex(31,228); 
bezierVertex(66,255,84,248,109,229); 
bezierVertex(111,193,29,192, 31,229); 
endShape();
quad(31, 228, 109, 228, 113, 268, 28.5, 260);
popMatrix();

var rocks = function (){
fill(18, 17, 17);//rock back layer
pushMatrix();
translate(-30, 30);
beginShape();
vertex(120,305);
vertex(145,292);
vertex(171,287);
vertex(202,270);
vertex(220, 275);
endShape();
 
beginShape();
vertex(220,275);
vertex(253,290);
vertex(276,323); 
vertex(305,334);
vertex(327,361);
vertex(345,376);
vertex(360,401);
vertex(1, 333);
endShape();
 
beginShape();
vertex(1,315);
vertex(39,300);
vertex(54,284);
vertex(76,277);
vertex(91,279);
vertex(109,296);
vertex(129,300);
endShape();

triangle(0, 313, 150, 295, 0, 335);
rect(0, 315, 250, 100);
rect(250, 360, 70, 50);
rect(320, 390, 32, 10);
popMatrix();

fill(27, 27, 27);//rock middle layer
pushMatrix();
translate(-20, 10);
beginShape();
vertex(0,341);
vertex(37,338);
vertex(57,324);
vertex(72,328);
vertex(84,321);
vertex(110,344);
vertex(154,350);
vertex(174,330);
vertex(186,317);
vertex(209,321);
vertex(219,312);
vertex(239,326);
vertex(264,362);
vertex(290, 400);
endShape();

rect(0, 340, 100, 100);
rect(100, 360, 160, 100);
popMatrix();

fill(44, 46, 51);
beginShape();
vertex(0,357);
vertex(16,366);
vertex(36,353);
vertex(60,347);
vertex(74,353);
vertex(87,356);
vertex(110,356);
vertex(104,359);
vertex(123,350);
vertex(146,344);
vertex(162,358); 
vertex(182,362);
vertex(208,357);
vertex(234,370);
vertex(250,374);
vertex(270,367);
vertex(280,368);
vertex(295,370);
vertex(307,375);
vertex(323,378);
vertex(327,386);
vertex(350,400);
vertex(0,395);
endShape();
rect(0, 390, 325, 100);
rect(325, 397, 20, 10);
};
rocks();
fill(247, 237, 151, 50);//light
quad(94, 75, 94, 100, 455, mouseY+50, 476, mouseY-66);
};
