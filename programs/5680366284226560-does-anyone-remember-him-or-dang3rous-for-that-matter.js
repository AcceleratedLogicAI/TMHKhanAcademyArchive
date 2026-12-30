noStroke();

background(255);
randomSeed(14);

var clr1 = color(0, 0, 0);
var clr2 = color(138, 8, 30);
for(var i = 500; i > 0; i --){
    fill(lerpColor(clr1,clr2,i/500));
    ellipse(300,470,i*10,i*2);   
}
/****
 Credit to 𝕯𝖆𝖓𝖌Ӡ𝖗𝖔𝖚𝖘
****/


noStroke();
var x = 200;
var y = 350;
var ballWidth = 300;
var ballHeight = 200;
var x2 = 200;
var y2 = 350;
var ballWidth2 = 300;
var ballHeight2 = 200;
var x3 = 200;
var y3 = 50;
var ballWidth3 = 300;
var ballHeight3 = 200;
var x4 = 200;
var y4 = 50;
var ballWidth4 = 300;
var ballHeight4 = 200;
var ellip = -140;
var t = ellip - 1;
var r = ellip - 60;
draw = function() {
    
    fill(0, 0, 0);
    ellipse(x, y, ballWidth, ballHeight);
    ellipse(x2, y2, ballWidth2, ballHeight2);
    ellipse(x3, y3, ballWidth3, ballHeight3);
    ellipse(x4, y4, ballWidth4, ballHeight4);
    x = x + 1;
    y = y - 2;
    ballWidth = ballWidth * 99/100;
    ballHeight = ballHeight *  99/100;
    x2 = x2 - 1;
    y2 = y2 - 2;
    ballWidth2 = ballWidth2 * 99/100;
    ballHeight2 = ballHeight2 * 99/100;
    x3 = x3 - 1;
    y3 = y3 + 2;
    ballWidth3 = ballWidth3 * 99/100;
    ballHeight3 = ballHeight3 * 99/100;
    x4 = x4 + 1;
    y4 = y4 + 2;
    ballWidth4 = ballWidth4 * 99/100;
    ballHeight4 = ballHeight4 * 99/100;
    
if(y4 > 450){
   fill(0, 255, 255);
textSize(20);
textFont(createFont("Impact"), 30);
fill(79, 33, 33);
ellipse(200, ellip, 200, 200);
fill(0, 0, 0);
text("Wolf Studios\n   Presents", 120, t);
fill(125, 15, 24);
rectMode(CENTER);
rect(r, 201, 400, 400);
ellip += 1;
t += 1;
r += 0.2;
if (ellip > 200) {
    ellip = 200;
    r += 2;
}
if (t > 188) {
    t = 188;
    r += 2;
}
if (frameCount > 750) {
background(0, 0, 0);
text("Menu", 172, 230);var f = createFont("fantasy");
textFont(f, 35);
text("Credit to Dang3rous", 78, 100);
}
}
};