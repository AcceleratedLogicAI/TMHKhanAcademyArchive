/*

SparkyGreen notes:

An adorable cat made almost entirely out of circles 


katite notes:
sorry for going out of turn *facepalm* i completely missed the order comment

This is the 2nd 20 minute challenge for Spark Studios,
will be worked on by teamates after the first one
which is going very well so far and isn't finished,
and is why I made a second one in advance.

(Please don't make this yet members...it's for later!)



*/

// stars (katite)
background(64, 68, 161);
fill(255, 255, 255);
ellipse(300,14,5,5);
ellipse(310,42,5,5);
ellipse(279,31,5,5);
ellipse(293,55,5,5);
ellipse(293,34,5,5);
ellipse(87,14,5,5);
ellipse(100,26,5,5);
ellipse(182,14,5,5);
ellipse(176,40,5,5);
ellipse(180,63,5,5);

fill(56, 56, 56);
noStroke();
rect(0,268,400,150);

fill(23, 23, 23);
stroke(140, 140, 140);

// cityscape (katite)
rect(185,7,80,220);
rect(105,-32,70,309);
filter(BLUR);

rect(249,65,72,226);
rect(41,39,76,250);
filter(BLUR);

rect(317,7,80,300);
rect(-2,7,80,300);
filter(BLUR);

rect(346,-38,80,400);
rect(-42,-38,80,400);

filter(BLUR);

// background rain (katite)
stroke(255, 255, 255);
line(130,140,130,340);
line(170,200,170,100);
line(0,100,0,350);
line(250,30,250,300);
line(100,0,100,200);
line(250,200,250,300);
line(130,100,130,300);
line(350,150,350,300);
line(400,250,400,350);
line(370,0,370,300);
line(360,250,360,350);




stroke(0,0,0);
//tail (SparkyGreen)
noFill();
bezier(249, 264, 351, 366, 234, 71, 346, 150);

//body (SparkyGreen)
fill(215, 250, 249);
ellipse(212,251,108,132);

//Cute lil Ears (SparkyGreen)

var CuteEarsThis = function(x,y,sx,sy,r,fc,sc,sw){
 /* Created with https://www.khanacademy.org/cs/curvevertexxy/4922655547326464 by Troy Cook */
    pushMatrix();
    pushStyle();
    translate(x,y);
    scale(sx,sy);
    rotate(r);
    fill(fc);
    stroke(sc);
    strokeWeight(sw);
    beginShape();
    curveVertex(-3,3); curveVertex(-34,20); curveVertex(-64,30); curveVertex(-66,-42); curveVertex(-3,3); curveVertex(-34,20); curveVertex(-64,30); /**/
    endShape();
    popStyle();
    popMatrix();
};
CuteEarsThis(189,91,0.7,0.9,0,4);

var CuteSecondEarThis = function(x,y,sx,sy,r,fc,sc,sw){
 /* Created with https://www.khanacademy.org/cs/curvevertexxy/4922655547326464 by Troy Cook */
    pushMatrix();
    pushStyle();
    translate(x,y);
    scale(sx,sy);
    rotate(r);
    fill(fc);
    stroke(sc);
    strokeWeight(sw);
    beginShape();
    curveVertex(75,41); curveVertex(49,15); curveVertex(21,1); curveVertex(89,-47); curveVertex(75,41); curveVertex(49,15); curveVertex(21,1); /**/
    endShape();
    popStyle();
    popMatrix();
};
CuteSecondEarThis(215,86,0.7,0.6,0,4);


//head (SparkyGreen)
ellipse(205,147,154,133);

//feet (SparkyGreen)
ellipse(235,300,48,62);
ellipse(171,298,48,62);

//Paw pads (SparkyGreen)

//left foot paw pads
fill(255, 138, 138);
ellipse(162,291,4,12);
ellipse(172,283,4,12);
ellipse(182,291,4,12);
ellipse(172,314,22,12);

//right foot paw pads
fill(255, 138, 138);
ellipse(225,291,4,12);
ellipse(237,283,4,12);
ellipse(249,291,4,12);
ellipse(237,314,22,12);


//Kitty nose (SparkyGreen)
fill(215, 250, 249);
ellipse(206,169,9,4);
 
 //(SparkyGreen)
var LeftEyeThis = function(x,y,sx,sy,r,fc,sc,sw){
 /* Created with https://www.khanacademy.org/cs/curvevertexxy/4922655547326464 by Troy Cook */
    pushMatrix();
    pushStyle();
    translate(x,y);
    scale(sx,sy);
    rotate(r);
    fill(fc);
    stroke(sc);
    strokeWeight(sw);
    beginShape();
    curveVertex(-60,-34); curveVertex(-28,-26); curveVertex(3,-28); curveVertex(-1,-60); curveVertex(-60,-34); curveVertex(-28,-26); curveVertex(3,-28); /**/
    endShape();
    popStyle();
    popMatrix();
};
LeftEyeThis(193,177,0.8,0.8,0,4);

//(SparkyGreen)
var RightEyeThis = function(x,y,sx,sy,r,fc,sc,sw){
 /* Created with https://www.khanacademy.org/cs/curvevertexxy/4922655547326464 by Troy Cook */
    pushMatrix();
    pushStyle();
    translate(x,y);
    scale(sx,sy);
    rotate(r);
    fill(fc);
    stroke(sc);
    strokeWeight(sw);
    beginShape();
    curveVertex(82,-40); curveVertex(51,-30); curveVertex(3,-28); curveVertex(-1,-60); curveVertex(82,-40); curveVertex(51,-30); curveVertex(3,-28); /**/
    endShape();
    popStyle();
    popMatrix();
};
RightEyeThis(221,175,0.5,0.7,0,4);

//(SparkyGreen)
var KittyNoesThis = function(x,y,sx,sy,r,fc,sc,sw){
 /* Created with https://www.khanacademy.org/cs/curvevertexxy/4922655547326464 by Troy Cook */
    pushMatrix();
    pushStyle();
    translate(x,y);
    scale(sx,sy);
    rotate(r);
    fill(fc);
    stroke(sc);
    strokeWeight(sw);
    beginShape();
    curveVertex(63,25); curveVertex(26,22); curveVertex(-8,20); curveVertex(27,-4); curveVertex(63,25); curveVertex(26,22); curveVertex(-8,20); /**/
    endShape();
    popStyle();
    popMatrix();
};
KittyNoesThis(192,179,0.5,0.5,0,4);

//iris (SparkyGreen)
ellipse(181,145,16,23);



//SparkyGreen notes: 

//this was going to be here but I like it without it! It reminds me of sans undertale for some reason...

//Uncomment to see other version: ellipse(233,146,17,20);




//inside eyes (SparkyGreen)
fill(0, 0, 0);
ellipse(181,145,7,17);
fill(255, 255, 255);
ellipse(233,146,10,17);


//tears (SparkyGreen)
ellipse(156,154,10,10);
ellipse(255,151,8,8);
ellipse(259,152,6,6);


//blush (SparkyGreen)
fill(255, 201, 201);
ellipse(153,175,7,5);
ellipse(258,175,7,5);

//arms (SparkyGreen)
fill(215, 250, 249);
bezier(254, 214, 259, 223, 167, 242, 249, 248);
bezier(167, 217, 164, 215, 123, 311, 194, 219);

// foreground rain (katite)
stroke(255, 255, 255);
line(30,100,30,300);
line(70,0,70,200);
line(100,100,100,350);
line(150,30,150,400);
line(170,0,170,200);
line(200,200,200,300);
line(230,100,230,300);
line(250,150,250,300);
line(300,250,300,400);
line(340,0,340,100);
line(360,50,360,300);

fill(0, 0, 0,50);
rect(0,0,400,400);

