/**


Thanks to Astro for giving me this idea


**/
//x=1002, y=185, size=0


var whiteColor = color(222, 224, 224);
var orangeColor = color(218, 122, 41);
var grayColor = color(141, 152, 155);
var orangeStrokeColor = color(135, 79, 41);
var BB8Circle = function(x, y, scl, r) {
    pushMatrix();
        scale(scl);
        translate(x, y);
        rotate(r);
            stroke(214, 214, 214);
            fill(whiteColor);
            ellipse(0, 0, 242, 242);
            stroke(orangeStrokeColor);
            fill(orangeColor);
            pushMatrix();
                rotate(20);
                    ellipse(x-29, y-16, 141, 142);
            popMatrix();
            beginShape();
                vertex(x+101, y+64);
                bezierVertex(x+107, y+31, x+-46, y+89, x-29, y+116);
                bezierVertex(x+36, y+131, x+88, y+90, x+101, y+64);
            endShape();
            beginShape();
                vertex(x+-66, y+101.5);
                bezierVertex(x+-100, y+79, x+-128, y+34, x-119.5, y+-21);
                bezierVertex(x+-109, y+34, x+-85, y+79, x+-66, y+101.5);
            endShape();
            beginShape();
                vertex(x+118, y+24);
                bezierVertex(x+97, y+-6, x+63, y+-91, x+60, y+-105);
                bezierVertex(x+99, y+-85, x+131, y+-27, x+118, y+24);
            endShape();
            beginShape();
                vertex(x+-90, y-80);
                bezierVertex(x+-48, y-125, x+1, y-124, x+27, y-116.9);
                bezierVertex(x+-14, y-127, x+-75, y-102, x+-90, y-80);
            endShape();
            fill(whiteColor);
        beginShape();
            vertex(x-11, y+-80);
            vertex(x-18, y+-62);
            vertex(x-8, y+-59);
            vertex(x+5, y-74);
            bezierVertex(x+28, y-60, x+33, y-38, x+28, y-18);
            vertex(x+6, y-24);
            vertex(x+2, y-14);
            vertex(x+21, y-2);
            bezierVertex(x+4, y+22, x+-21, y+29, x+-38, y+23.5);
            vertex(x+-34, y+2);
            vertex(x+-44, y+-2);
            vertex(x+-54, y+17);
            bezierVertex(x+-79, y+1, x+-80, y+-22, x+-75.5, y+-39);
            vertex(x+-58, y+-37);
            vertex(x+-54, y+-46);
            vertex(x+-69, y+-54);
            bezierVertex(x+-59, y+-75, x+-31, y+-85, x+-11, y+-80);
        endShape();
        beginShape();
            vertex(x+30, y+99);
            vertex(x+21, y+90);
            bezierVertex(x+11, y+94, x+-11, y+106, x+-10, y+117);
            vertex(x+13, y+116);
            vertex(x+13, y+118);
            bezierVertex(x+33, y+118, x+68, y+104, x+87, y+82);
            vertex(x+71, y+92);
            vertex(x+71, y+90);
            vertex(x+86, y+74);
            bezierVertex(x+76, y+69, x+47, y+78, x+37, y+83);
            vertex(x+41, y+95);
            vertex(x+30, y+99);
        endShape();
        beginShape();
            vertex(x+121, y+4);
            vertex(x+109, y+-15);
            vertex(x+112, y+-31);
            vertex(x+108, y+-38);
            vertex(x+103, y+-29);
            bezierVertex(x+94, y+-49, x+87, y+-64, x+79, y+-84);
            vertex(x+94, y+-71);
            vertex(x+91, y+-77);
            vertex(x+77, y+-91);
            vertex(x+77, y+-93);
            bezierVertex(x+99, y+-75, x+131, y+-31, x+118, y+24);
        endShape();
        beginShape();
            vertex(x+-87, y+84);
            bezierVertex(x+-107, y+64, x+-121, y+30, x-120.5, y+10);
            bezierVertex(x+-112, y+34, x+-114, y+33, x+-99, y+62);
            bezierVertex(x+-101, y+60, x+-104, y+59, x+-106, y+57);
            bezierVertex(x+-107, y+60, x+-95, y+74, x+-92, y+75);
            vertex(x+-87, y+84);
        endShape();
        stroke(94, 94, 94);
        fill(grayColor);
        beginShape();
            vertex(x-25, y+-37);
            vertex(x-23, y+-31);
            vertex(x+-28, y-21);
            vertex(x+-30, y-20);
            vertex(x+-32, y-14);
            vertex(x+-30, y-12);
            vertex(x+-34, y+-2);
            vertex(x+-44.5, y+-6);
            vertex(x+-55, y+11);
            bezierVertex(x+-64, y+6, x+-70, y+-5, x+-72, y+-10);
            vertex(x+-70, y+-12);
            bezierVertex(x+-71, y+-16, x+-72, y+-21, x+-72.2, y+-25.5);
            vertex(x+-74, y+-25);
            bezierVertex(x+-75, y+-28, x+-73, y+-33, x+-72.4, y+-36);
            vertex(x+-55, y+-34);
            bezierVertex(x+-47, y+-61, x+-25, y+-62, x+-15, y+-57);
            vertex(x-25, y+-37);
        endShape();
        beginShape();
            vertex(x+1, y-9);
            vertex(x+13, y+1.5);
            bezierVertex(x+3, y+16, x+-20, y+22, x+-30, y+20.5);
            vertex(x+-29.5, y+5);
            bezierVertex(x+-24.5, y+6, x+-4, y+2, x+1, y-9);
        endShape();
        beginShape();
            vertex(x+2, y-71);
            bezierVertex(x+12, y-66, x+20, y-54, x+21, y-49);
            vertex(x+7, y+-45);
            bezierVertex(x+5, y+-50, x+4, y+-55, x-6.5, y+-60);
            vertex(x+2, y-71);
        endShape();
        quad(x+8, y+-41, x+11, y+-42, x+13, y+-34, x+9.5, y+-33.5);
        quad(x+13.5, y+-42, x+17, y+-43, x+19, y+-34, x+15.5, y+-33.5);
        quad(x+-54, y+-19, x+-49, y+-11, x+-54, y+-6, x+-60, y+-16);
        beginShape();
            vertex(x+69, y+89);
            vertex(x+78, y+79.5);
            bezierVertex(x+74, y+77, x+47, y+84, x+43.5, y+86);
            vertex(x+44.5, y+94);
            bezierVertex(x+48.5, y+90, x+65, y+88, x+69, y+89);
        endShape();
        beginShape();
            vertex(x+51, y+94);
            vertex(x+58, y+104);
            bezierVertex(x+81, y+92, x+64, y+88, x+51, y+94);
        endShape();
        stroke(255, 0, 0);
    popMatrix();
};
var BB8Head = function(x, y, scl, r) {
    pushMatrix();
        scale(scl);
        translate(x, y);
        rotate(r);
            stroke(214, 214, 214);
            fill(whiteColor);
            beginShape();
                vertex(x+-71, y+-124);
                bezierVertex(x+-76, y+-235, x+73, y+-235, x+68, y+-127);
                bezierVertex(x+63, y+-115, x-66, y+-115, x+-71, y+-124);
            endShape();
            bezier(x+-63, y+-120.7, x+-40, y+-102, x+37, y+-105, x+60, y+-122.2);
    popMatrix();
};
var AnimateBB8CircleX = 200;
var AnimateBB8CircleRot = 0;
var AnimateBB8HeadRot = 0;
var AnimateBB8Circle = function(x, y) {
    pushMatrix();
        translate(x, y);
        BB8Circle(0, 0, 1.0, AnimateBB8CircleRot);
        BB8Head(0, 0, 1.0, AnimateBB8HeadRot);
    popMatrix();
};


AnimateBB8Circle(200, 272);

/**draw = function() {
    background(255, 255, 255);
    AnimateBB8Circle(AnimateBB8CircleX, 272);
    if (keyIsPressed && keyCode === LEFT) {
        AnimateBB8CircleX--;
        AnimateBB8CircleRot-=2;
        if (AnimateBB8HeadRot < 20) {
            AnimateBB8HeadRot +=2;
        } else {
            AnimateBB8HeadRot = 20;
        }
    } else {
        AnimateBB8CircleX+=0;
        if (AnimateBB8HeadRot !==0) {
                AnimateBB8HeadRot -=2;
        } else {
            AnimateBB8HeadRot = 0;
        }
    }
    if (keyIsPressed && keyCode === RIGHT) {
        AnimateBB8CircleX++;
        AnimateBB8CircleRot+=2;
        if (AnimateBB8HeadRot > -20) {
            AnimateBB8HeadRot -=2;
        } else {
            AnimateBB8HeadRot = -20;
        }
    } else {
        AnimateBB8CircleX+=0;
        if (AnimateBB8HeadRot !==0) {
                AnimateBB8HeadRot +=2;
        } else {
            AnimateBB8HeadRot = 0;
        }
    }
};**/



