//To subscribe:
//  (https://www.khanacademy.org/computer-programming/new-subpage/6371666659065856)
// The first one is prince, but it is not done...

var graphicNum = 0;//current graphic
//for Kiss scene {
var xPositions = [];
var yPositions = [];
var ASize = [];
var speed;
//}
var noiseScale = 0.01;//noise for below
var straight = function(x, y, x2) {
        for(var x = x; x < x2; x += 1) {
            var noiseVal = noise((mouseX+x)*noiseScale, mouseY*noiseScale);
            ellipse(x, (y-5)+noiseVal*10, 1, 1);
        }
};// wobbly line (uses noise)

{
var kiss = function(x, y) {
    /**
    Reference Image:
    https://images.squarespace-cdn.com/content/v1/583863c1e6f2e1216884123c/1503581570405-Q1SABQ49DKMY59PCZ2ZR/ke17ZwdGBToddI8pDm48kFxCSsrmcYp7K5rbqGXT1DBZw-zPPgdn4jUwVcJE1ZvWQUxwkmyExglNqGp0IvTJZUJFbgE-7XRK3dMEBRBhUpyHgwjBfsPwfO8V2BE8MNjIWJLDehWcA4Ud58I_aL0goIPWYUVptHEJLoZNRt6R6oA/the-kiss-logo.png
    **///Reference
    pushMatrix();
    pushStyle();
    
    rectMode(CENTER);
    translate(x, y);
    scale(1.5, 1.5);
    
    background(0, 0, 0, 0);
    
    // K {
    noFill();
    strokeCap(SQUARE);
    //K curves outline
    strokeWeight(50);
    stroke(255, 255, 255);
    arc(-105, -70, 100, 140, -2, 90);
    arc(-105, 70, 100, 140, 270, 363);
    //k curves
    strokeWeight(40);
    stroke(0, 0, 0);
    arc(-105, -70, 100, 140, 0, 90);
    arc(-105, 70, 100, 140, 270, 360);
    //k line
    noStroke();
    fill(255, 255, 255);
    rect(-120, 0, 50, 150);
    fill(0, 0, 0);
    rect(-120, 0, 40, 140);
    rect(-100, 0, 50, 47);
    //}
    
    // I {
    // main part w/ outline
    noStroke();
    fill(255, 255, 255);
    rect(-9, 0, 50, 150);
    fill(0, 0, 0);
    rect(-9, 0, 40, 140);
    //}
    
    // S {
    noStroke();
    //White
    fill(255, 255, 255);
    rect(70, -20, 50+5, 20+5);//middle
    quad(50-5, -70-5, 90+5, -70-5, 60+5, -10+5, 20-8, -10+5);//top part
    quad(40-5, 70+5, 80+5, 70+5, 60+50, -30-5, 20+40, -30-5);//bottom
    //Black
    fill(0, 0, 0);
    rect(70, -20, 50, 20);//middle
    quad(50, -70, 90, -70, 60, -10, 20, -10);//top part
    quad(40, 70, 80, 70, 60+45, -30, 20+45, -30);//bottom
    //}
    
    // S {
    pushMatrix();
    translate(87, 0);
    noStroke();
    //White
    fill(255, 255, 255);
    rect(70, -20, 50+5, 20+5);//middle
    quad(50-5, -70-5, 90+5, -70-5, 60+5, -10+5, 20-8, -10+5);//top part
    quad(40-5, 70+5, 80+5, 70+5, 60+50, -30-5, 20+40, -30-5);//bottom
    //Black
    fill(0, 0, 0);
    rect(70, -20, 50, 20);//middle
    quad(50, -70, 90, -70, 60, -10, 20, -10);//top part
    quad(40, 70, 80, 70, 60+45, -30, 20+45, -30);//bottom
    popMatrix();
    //}
    
    // I {
    // Nothing here... }
    
    // N {
    //}
    
    // G {
    //} XD
    
    popStyle();
    popMatrix();
};//logo
kiss(220, 110);
var KISS = get();
var sparkley = function(x, y, num) {
    pushMatrix();
    pushStyle();
    translate(x, y);
    scale(num, num);
    
    for(var i = 0; i < 20; i += 1) {
        strokeWeight(1+i);
        stroke(255, 100-sin(frameCount*2)*10, 0, 15);
        fill(255, 255, 255);
        rect(0, 0, 10, 20, 10);
    }
    
    popStyle();
    popMatrix();
};
var other = function() {
    for (var r = 0; r < 10/*amount that is falling*/; r++) {
    xPositions.push(random(0, 600));//changes the x
    yPositions.push(random(0, 600));//changes the y
    ASize.push(random(0.2, 1));//changes the size of each drop
}
};
other();
var KISSback = function() {
    background(69, 69, 69);
    
    noStroke();
    for(var i = 0; i < 1000; i += 100) {
        fill(255, 120, 0, 20);
        ellipse(300, 700, 300+i, 300+i);
    }
    
    //for(var i = 0; i < 600; i += 10) {
        
    //}
};
}//KISS
var GigiDag = function() {
    //https://static-3.bitchute.com/live/cover_images/564FCDr0PexT/fI2pVhHS4sX2_640x360.jpg
    
    noFill();
    
    strokeWeight(4);
    
    background(0, 0, 0);
    
    stroke(255, 255, 255);
    
    straight(0, 400, 112);//floor
    
    //Body {
    
    strokeWeight(5);
    
    arc(121, 377, 50, 50, 120, 260);
    
    arc(148, 298, 80, 177, 146, 246);
    
    strokeWeight(4);
    
    straight(134, 217, 163);
    
    strokeWeight(5);
    
    arc(236, 236, 150, 200, 107, 190);
    
    arc(241, 333, 50, 59, 183, 294);
    
    arc(247, 331, 22, 59, 309, 439);
    
    arc(241, 333, 50, 59, 78, 124);
    
    pushMatrix();
    
    rotate(-10);
    
    strokeWeight(4);
    
    straight(81, 392, 162);
    
    popMatrix();
    
    strokeWeight(5);
    
    arc(121, 377, 50, 67, 353, 396);
    
    //}
    
    //Head {
    
    pushMatrix();
    
    rotate(10);
    
    ellipse(193, 126, 128, 88);
    
    popMatrix();
    
    strokeWeight(5.5);
    
    arc(205, 162, 5, 15, 0, 50);
    
    strokeWeight(5);
    
    arc(196, 104, 5, 32, -50, 118);
    
    //}
    
    strokeWeight(4);
    
    straight(141, 400, 600);//floor
    
    //text {
    
    pushStyle();
    
    textAlign(CENTER);
    
    textFont(createFont("Arial Black"), 70);
    
    for (var o = 0; o < 360; o += 3) {
        fill(255, 255, sin(frameCount*2)*255, 10);
        text("GIGI DAG", 300+sin(o)*3, 520+cos(o)*3);
    }
    
    textSize(70);
    
    fill(255, 255, 255);
    
    text("GIGI DAG", 300, 520);
    
    popStyle();
    
    //}
    
};//line art
var Nirvana = function() {
    //https://i.pinimg.com/originals/ce/da/8e/ceda8ee3e8426688420775f312409c4f.jpg
    var X = function(x) {
        pushMatrix();
            translate(228+x, 267);
            rotate(-50);
            strokeWeight(5);
            stroke(255, 255, 0);
            straight(0, 0, 50);
        popMatrix();
        
        pushMatrix();
            translate(228+x, 231);
            rotate(50);
            strokeWeight(5);
            stroke(255, 255, 0);
            straight(0, 0, 50);
        popMatrix();
    };//eyes
    
    background(0, 0, 0);
    
    pushStyle();
    // Text {
    fill(255, 255, 0);
    textAlign(CENTER);
    textFont(createFont("Times New Roman"), 100);
    text("NIRVANA", 300, 100);
    // }
    popStyle();
    
    noFill();
    stroke(255, 255, 0);
    
    //head {
    strokeWeight(10);
    ellipse(300, 300, 300, 300);
    //}
    
    //draw eyes {
    X(0);
    X(120);
    //}
    
    //mouth {
    strokeWeight(5);
    arc(360+10, 350+10, 100, 100, 280, 300);
    arc(226, 374, 100, 100, 246, 267);
    
    beginShape();
        curveVertex(428+10, 305+10);
        curveVertex(375+10, 304+10);
        curveVertex(360+10, 339+10);
        curveVertex(331+10, 359+10);
        curveVertex(317, 385);
        curveVertex(281, 376);
        curveVertex(247, 380);
        curveVertex(229, 342);
        curveVertex(215, 328);
        curveVertex(233, 318);
    endShape();
    
    //}
    
    //tongue { 
    pushMatrix();
    translate(353, 363);
    rotate(-36);
    arc(0, 0, 30, 60, 0, 180);
    arc(-7, 0, 20, 40, 0, 56);
    popMatrix();
    //}
    
};//logo

var Eminem = function() {
    //https://www.youtube.com/watch?v=axSIM0hP6Ck
    //https://i.etsystatic.com/22007578/r/il/67df4f/2305985768/il_570xN.2305985768_dogw.jpg
    background(195,84,93);
    
    //frame {
    strokeWeight(40);
    stroke(255, 255, 255);
    line(0, 600, 0, 0);
    line(600, 0, 0, 0);
    line(0, 600, 600, 600);
    line(600, 600, 600, 0);
    
    strokeWeight(20);
    stroke(240, 240, 240);
    line(0, 600, 0, 0);
    line(600, 0, 0, 0);
    line(0, 600, 600, 600);
    line(600, 600, 600, 0);
    
    stroke(255, 255, 255);
    strokeWeight(1);
    line(10, 10, 0, 0);
    line(580, 580, 600, 600);
    line(580, 20, 600, 0);
    line(20, 580, 0, 600);
    //}
    
    //Main picture {
    pushMatrix();
    pushStyle();
    
    rectMode(CENTER);
    translate(300, 300);
    scale(1);
    
    //color(232,203,159)    hair
    //color(227,167,141)    skin
    //color(195,84,93)      background
    //color(255, 255, 255)  frame
    
    // Head Features {
    noFill();
    strokeWeight(5);
    stroke(232,203,159);
    
    beginShape();
    curveVertex(58, -40);
    curveVertex(58, -53);
    curveVertex(60, -63);
    curveVertex(64, -93);
    curveVertex(50, -114);
    curveVertex(13, -122);
    curveVertex(3, -150);
    curveVertex(3, -220);
    endShape();
    
    arc(-41, -146, 92, 31, 200, 340);
    //}
    
    //Head base {
    noFill();
    strokeWeight(5);
    stroke(227,167,141);
    arc(-6, -100, 186, 200, 160, 375);
    arc(-46, -29, 100, 200, 118, 200);
    arc(-51, 42, 50, 50, 65, 130);
    line(-39, 64, 17, 41);
    arc(-1, 5, 106, 77, 0, 67);
    strokeWeight(2);
    line(53, -19, 52, 2);
    strokeWeight(5);
    line(75, -16, 53, 2);
    arc(51, -53, 70, 100, -20, 44);
    arc(92, -46, 70, 55, 195, 251);
    
    noFill();
    strokeWeight(5);
    stroke(232,203,159);
    arc(-6, -100, 186, 200, 212, 374);
    // }
    
    popStyle();
    popMatrix();
    //}
    
    //Text {
    pushMatrix();
    pushStyle();
    
    translate(267, 500);
    rectMode(CENTER);
    noStroke();
    fill(0, 0, 0);
    
    //E {
    rect(-200, 0, 25, 90);
    rect(-170, -35, 70, 20);
    rect(-170, 35, 70, 20);
    rect(-170, -0, 70, 20);
    //}
    
    //M {
    rect(-110, 0, 25, 90);
    quad(-110, -45, -90, -45, -44, 45, -64, 45);
    quad(-44, 45, -64, 45, -28, -44, -18, -22);
    triangle(-28, -44, -18, -44, -18, -22);
    // }
    
    // I / N {
    rect(0, 0, 25, 90);
    quad(20, -44, 20, -12, 57, 45, 80, 40);
    rect(70, 0, 25, 90);
    
    //}
    
    //E {
    rect(158, 0, 25, 90);
    rect(130, -35, 70, 20);
    rect(130, 35, 70, 20);
    rect(130, -0, 70, 20);
    //}
    
    //M {
    quad(178, -20, 189, -45, 220, 45, 201, 45);
    triangle(178, -20, 178, -45, 189, -45);
    quad(225, 45, 201, 45, 246, -45, 265, -45);
    rect(265, 0, 25, 90);
    // }
    
    popStyle();
    popMatrix();
    // }
    
};//Minimalist

var Prince = function() {
    //https://i0.wp.com/i.pinimg.com/736x/4e/87/8f/4e878f77971525f453e03ace0a92ead8--martin-omalley-purple-reign.jpg
    
    var circle = function(x, y, s) {
        noStroke();
        fill(0, 0, 0);
        ellipse(x, y, s, s);
    };// s = 60 to >100
    
    pushStyle();
    
    rectMode(CENTER);
    
    background(164, 131, 181);
    
    
    // hair {
    circle(246, 340, 60);
    circle(240, 305, 60);
    circle(223, 278, 60);
    circle(215, 243, 65);
    circle(221, 207, 65);
    circle(256, 198, 105);
    circle(307, 207, 105);
    circle(345, 340, 60);
    circle(377, 240, 60);
    circle(360, 314, 60);
    //}
    
    //neck {
    noStroke();
    fill(230, 230, 230);
    rect(300, 500, 100, 200);
    
    fill(255, 255, 255);
    rect(300, 400, 100, 100);
    arc(300, 450, 100, 50, 0, 180);
    // }
    
    // face {
    fill(217, 160, 89);
    rect(300, 305, 80, 200, 100);
    arc(300, 219, 143, 370, 0, 180);
    
    arc(347, 307, 50, 40, 0, 90);
    //}
    
    // hair {
    circle(258, 232, 120);
    circle(343, 215, 100);
    circle(372, 276, 70);
    //}
    
    // glasses {
    fill(70, 0, 89);
    strokeWeight(2);
    stroke(100, 100, 100);
    ellipse(268, 300, 50, 50);
    ellipse(327, 300, 50, 50);
    //}
    
    popStyle();
    
    /**
https://i.pinimg.com/originals/cb/d4/72/cbd47229a4cbe9c63479b98be951aa29.png
    **/
};//Flat art (maybe logo)

draw = function() {
    switch (graphicNum) {
        case 0:
            background(69, 69, 69);
            pushStyle();
            Prince();
            filter(BLUR, 5);
            popStyle();
            
            textAlign(CENTER);
            fill(255, 255, 255);
            textFont(createFont("Trebuchet MS Bold"), 50);
            text("Click to \ncontinue/view", 300, 300);
        break;
        
        case 1:
            Eminem();
        break;
        
        case 2:
            //{
            KISSback();
            speed = -5;
            for (var i = 0; i < xPositions.length; i++) {
                sparkley(xPositions[i], yPositions[i], ASize[i], ASize[i]);//what is falling
                yPositions[i] += speed;//how fast falling
                
                if (yPositions[i] < 0) {
                    yPositions[i] = height;
                }//if pass bottom, comes back up
            }
            image(KISS, -1, 150, 700, 700);
            //}
        break;
        
        case 3:
            Nirvana();
        break;
        
        case 4:
            GigiDag();
        break;
    }
    
    fill(255, 255, 255);
    //text((mouseX) + ", " + (mouseY) + "\nCurrent Graphic: " + graphicNum, 250, 200);
    
    enableContextMenu();
};

mouseClicked = function() {
    graphicNum++;
    
    if(graphicNum > 4) {
        graphicNum = 0;
    }
};