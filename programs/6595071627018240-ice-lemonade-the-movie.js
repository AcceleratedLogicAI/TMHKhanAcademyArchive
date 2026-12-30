function coffeeShop () {
    
    fill(105, 73, 15);
    
    rect(181, 174, 222, 166);
    
    var font = createFont("impact");
    textFont(font);
    
    fill(18, 128, 33);
    
    textSize(40);
    
    text("STARCHUCKS", 188, 217);
    
    fill(217, 217, 217);
    
    textSize(39);
    
    text("STARCHUCKS", 191, 220);
    
    fill(96, 180, 232);
    
    rect(203, 274, 40, 40);
    rect(343, 274, 40, 40);
    
    rect(267, 264, 50, 76);
    
    fill(0);
    ellipse(311, 302, 5, 5);
    
    stroke(90, 143, 204);
    
    strokeWeight(1.5);
    line(232, 306, 208, 281);
    line(237, 302, 218, 281);
    
    line(374, 306, 347, 281);
    line(381, 302, 358, 281);
    
    
    
}
function coffeeShopInside () {
    background(150, 150, 150);
        
        stroke(0);
        line(-2, 241, 123, 186);
        line(402, 219, 123, 186);
        line(123, 2, 123, 186);
        
        stroke(148, 110, 59);
        fill(201, 117, 22);
        
        quad(165, 187, 331, 209, 332, 249, 164, 223);
        quad(351, 204, 331, 209, 332, 249, 351, 239);
        quad(165, 187, 331, 209, 350, 203, 181, 180);
        
        fill(255, 166, 0);
        textSize(28);
        
        pushMatrix();
        
        rotate(7);
        
        text("STARCHUCKS", 200, 196);
        
        popMatrix();
}

var move = 1;
var move2 = 1;
var time = 0;

draw = function() {
    
    time += 1;
    
    if(time > 1) {
       
        noStroke();
        
        background(167, 209, 235);
        
        fill(242, 197, 36);
        
        ellipse(89, 84 + sin(frameCount*3)*2, 123, 123);
        
        fill(242, 197, 36, 50);
        
        ellipse(89, 84 + sin(frameCount*3)*2, 145, 145);
        ellipse(89, 84 + sin(frameCount*3)*2, 160, 160);
        
        fill(0);
        text("A NORMAL DAY", 93, 62);
        
        fill(148, 140, 133);
        
        rect(0, 300, 400, 100);
        
        coffeeShop();
        
        noFill();
        stroke(0);
        ellipse(move + 45, 284 + sin(frameCount*5)*2, 28, 28);
        
        ellipse(move + 52, 282 + sin(frameCount*5)*2, 2, 3);
        
        arc(move + 45, 288 + sin(frameCount*5)*2, 12, 13, 56, 161);
        
        line(move + 44, 299 + sin(frameCount*5)*2, move + 46 + sin(frameCount*5)*3, 324);
        
        line(move + 54 + sin(frameCount*19)*1, 338, move + 46 + sin(frameCount*5)*3, 324);
        line(move + 41 + sin(frameCount*9)*3, 339, move + 46 + sin(frameCount*5)*3, 324);
        
        line(move + 37 + sin(frameCount*5)*3, 310, move + 43, 307 + sin(frameCount*5)*3);
        line(move + 54 + sin(frameCount*5)*3, 318 + sin(frameCount*5)*3, move + 45, 308 + sin(frameCount*5)*3);
        
        line(move + 36 + sin(frameCount*5)*3, 310, move + 37, 316);
        line(move + 55 + sin(frameCount*5)*3, 317 + sin(frameCount*5)*3, move + 60, 315);
        /*
        noStroke();
        
        fill(105, 73, 15);
        
        rect(317, 227, 123, 113);
        
        fill(96, 180, 232);
        
        rect(304, 264, 13, 76);
        
        rect(340, 274, 40, 40);
        
        stroke(90, 143, 204);
        
        line(369, 306, 347, 281);
        line(374, 302, 355, 281);
        
        fill(0);
        
        noStroke();
        ellipse(309, 302, 5, 5);
        */
        
        move += 1;
    }
    if(time > 250) {
        noStroke();
        
        background(167, 209, 235);
        
        fill(242, 197, 36);
        
        ellipse(89, 84 + sin(frameCount*3)*2, 123, 123);
        
        fill(242, 197, 36, 50);
        
        ellipse(89, 84 + sin(frameCount*3)*2, 145, 145);
        ellipse(89, 84 + sin(frameCount*3)*2, 160, 160);
        
        fill(148, 140, 133);
        
        rect(0, 300, 400, 100);
        
        coffeeShop();
        
        noStroke();
        
        fill(84, 152, 194);
        
        beginShape();
            vertex(293, 274);
            vertex(297, 282);
            vertex(307, 274);
            vertex(308, 284);
            vertex(315, 296);
            vertex(305, 300);
            vertex(312, 313);
            vertex(302, 316);
            vertex(310, 337);
            vertex(293, 319);
            vertex(284, 336);
            vertex(278, 315);
            vertex(268, 306);
            vertex(279, 295);
            vertex(269, 287);
            vertex(283, 281);
            vertex(283, 268);
        endShape();
        
    }
    if(time > 350) {
        
        coffeeShopInside ();
        
        //////////
        
        noFill();
        
        stroke(0);
        
        pushMatrix();
        
        translate(213, 97);
        rotate(419);
        scale(1.00 + sin(frameCount*1.2)*0.8); 
        
        strokeWeight(7);
        
        ellipse(426, 53, 123, 123);
        
        line(482, 77, 575, 140);
        line(669 + sin(frameCount*50)*15, 256, 575, 140);
        line(721 + sin(frameCount*50)*15, 185, 575, 140);
        line(621, 109, 498, 84);
        line(573, 195, 498, 84);
        
        line(473, 27, 463, 73);
        
        ellipse(428, 19, 10, 11);
        
        popMatrix();
        
        pushMatrix();
        
        translate(12, 4);
        
        line(257, 188, 257, 170);
        
        ellipse(256, 155, 30, 30);
        
        line(247, 158, 263, 158);
        rect(249, 158, 5, 5);
        rect(256, 158, 5, 5);
        
        line(248, 147, 256, 148);
        line(265, 149, 259, 148);
        
        ellipse(252, 151, 3, 3);
        ellipse(261, 151, 3, 3);
        
        popMatrix();
        
        /////////
        
    }
    if(time > 529) {
        coffeeShopInside ();
        
        stroke(0);
        noFill();
        
        pushMatrix();
        
        strokeWeight(7);
        
        translate(209, 103);
        rotate(57);
        scale(0.2);
        
        ellipse(426, 53, 123, 123);
        
        line(482, 77, 575, 140);
        line(669, 256, 575, 140);
        line(721, 185, 575, 140);
        line(621, 109, 498, 84);
        line(573, 195, 498, 84);
        line(473, 27, 463, 73);
        
        ellipse(428, 19, 10, 11);
        
        popMatrix();
        
        strokeWeight(1.5);
        
        pushMatrix();
        
        translate(12, 4);
        
        line(257, 188, 257, 170);
        
        ellipse(256, 155, 30, 30);
        
        line(247, 158, 263, 158);
        rect(249, 158, 5, 5);
        rect(256, 158, 5, 5);
        
        line(248, 147, 256, 148);
        line(265, 149, 259, 148);
        
        ellipse(252, 151, 3, 3);
        ellipse(261, 151, 3, 3);
        
        
        popMatrix();
    }
    if(time > 540) {
        coffeeShopInside ();
        
        stroke(0);
        noFill();
        
        pushMatrix();
        
        strokeWeight(7);
        
        translate(209, 103);
        rotate(57);
        scale(0.2);
        
        ellipse(426, 53, 123, 123);
        
        line(482, 77, 575, 140);
        line(669, 256, 575, 140);
        line(721, 185, 575, 140);
        line(621, 109, 498, 84);
        line(573, 195, 498, 84);
        line(473, 27, 463, 73);
        
        ellipse(428, 19, 10, 11);
        
        popMatrix();
        
        strokeWeight(1.5);
        
        pushMatrix();
        
        translate(12, 4);
        
        line(257, 188, 257, 170);
        
        ellipse(256, 155, 30, 30);
        
        line(247, 158, 263, 158);
        rect(249, 158, 5, 5);
        rect(256, 158, 5, 5);
        
        line(248, 147, 256, 148);
        line(265, 149, 259, 148);
        
        ellipse(252, 151, 3, 3);
        ellipse(261, 151, 3, 3);
        
        
        popMatrix();
        
        fill(214, 214, 214);
        
        noStroke();
        
        ellipse(194, 123, 111, 56);
        triangle(247, 155, 232, 123, 148, 123);
        
        fill(0);
        textSize(13);

        text("  Yo, fwelcome\nta stharchucksh ", 152, 117);
        
        
    }
    if(time > 740) {
        coffeeShopInside ();
        
        stroke(0);
        noFill();
        
        pushMatrix();
        
        strokeWeight(7);
        
        translate(209, 103);
        rotate(57);
        scale(0.2);
        
        ellipse(426, 53, 123, 123);
        
        line(482, 77, 575, 140);
        line(669, 256, 575, 140);
        line(721, 185, 575, 140);
        line(621, 109, 498, 84);
        line(573, 195, 498, 84);
        line(473, 27, 463, 73);
        
        ellipse(428, 19, 10, 11);
        
        popMatrix();
        
        strokeWeight(1.5);
        
        pushMatrix();
        
        translate(12, 4);
        
        line(257, 188, 257, 170);
        
        ellipse(256, 155, 30, 30);
        
        line(247, 158, 263, 158);
        rect(249, 158, 5, 5);
        rect(256, 158, 5, 5);
        
        line(248, 147, 256, 148);
        line(265, 149, 259, 148);
        
        ellipse(252, 151, 3, 3);
        ellipse(261, 151, 3, 3);
        
        
        popMatrix();
        
        fill(214, 214, 214);
        
        noStroke();
        
        ellipse(194, 123, 111, 56);
        triangle(247, 155, 232, 123, 148, 123);
        
        fill(0);
        textSize(13);
        text("Fhat can ay gat\n          ya???", 152, 121);
        
    }
    if(time > 900) {
        coffeeShopInside ();
        
        stroke(0);
        noFill();
        
        pushMatrix();
        
        strokeWeight(7);
        
        translate(209, 103);
        rotate(57);
        scale(0.2);
        
        ellipse(426, 53, 123, 123);
        
        line(482, 77, 575, 140);
        line(669, 256, 575, 140);
        line(721, 185, 575, 140);
        line(621, 109, 498, 84);
        line(573, 195, 498, 84);
        fill(0);
        arc(464, 49, 50, 50, -68, 120);
        
        ellipse(428, 19, 10, 11);
        
        noFill();
        
        popMatrix();
        
        strokeWeight(1.5);
        
        pushMatrix();
        
        translate(12, 4);
        
        line(257, 188, 257, 170);
        
        ellipse(256, 155, 30, 30);
        
        line(247, 158, 263, 158);
        rect(249, 158, 5, 5);
        rect(256, 158, 5, 5);
        
        line(248, 147, 256, 148);
        line(265, 149, 259, 148);
        
        ellipse(252, 151, 3, 3);
        ellipse(261, 151, 3, 3);
        
        
        popMatrix();
        
        fill(214, 214, 214);
        
        noStroke();
        
        ellipse(162, 152, 111, 68);
        triangle(230, 183, 215, 157, 148, 155);
        
        fill(0);
        textSize(13);
        text("    I would like\nlemonade with\n      no icecubes  ", 120, 136);
        
    }
    if(time > 1100) {
        coffeeShopInside ();
        
        stroke(0);
        noFill();
        
        pushMatrix();
        
        strokeWeight(7);
        
        translate(209, 103);
        rotate(57);
        scale(0.2);
        
        ellipse(426, 53, 123, 123);
        
        line(482, 77, 575, 140);
        line(669, 256, 575, 140);
        line(721, 185, 575, 140);
        line(621, 109, 498, 84);
        line(573, 195, 498, 84);
        line(473, 27, 463, 73);
        
        ellipse(428, 19, 10, 11);
        
        popMatrix();
        
        strokeWeight(1.5);
        
        pushMatrix();
        
        translate(12, 4);
        
        line(257, 188, 257, 170);
        
        ellipse(256, 155, 30, 30);
        
        line(247, 158, 263, 158);
        rect(249, 158, 5, 5);
        rect(256, 158, 5, 5);
        
        line(248, 147, 256, 148);
        line(265, 149, 259, 148);
        
        ellipse(252, 151, 3, 3);
        ellipse(261, 151, 3, 3);
        
        
        popMatrix();
        
        fill(214, 214, 214);
        
        noStroke();
        
        ellipse(194, 123, 111, 56);
        triangle(247, 155, 232, 123, 148, 123);
        
        fill(0);
        textSize(13);
        text("Kay, wait wike\n  30 secunds", 157, 119);
        
    }
    if(time > 1300) {
        background(0);
        
        fill(255);
        textSize(52);
        text("31 SECONDS LATER", 12, 213);
        
        
        
    }
    if(time > 1500) {
        coffeeShopInside ();
        
        stroke(0);
        noFill();
        
        pushMatrix();
        
        strokeWeight(7);
        
        translate(209, 103);
        rotate(57);
        scale(0.2);
        
        ellipse(426, 53, 123, 123);
        
        line(482, 77, 575, 140);
        line(669, 256, 575, 140);
        line(721, 185, 575, 140);
        line(571, 19, 498, 84);
        line(573, 195, 498, 84);
        line(473, 27, 453, 73);
        
        fill(0);
        arc(464, 49, 50, 50, -68, 120);
        
        ellipse(428, 19, 10, 11);
        
        noFill();
        
        popMatrix();
        
        strokeWeight(1.5);
        
        pushMatrix();
        
        translate(12, 4);
        
        line(257, 188, 257, 170);
        
        ellipse(256, 155, 30, 30);
        
        line(247, 158, 263, 158);
        rect(249, 158, 5, 5);
        rect(256, 158, 5, 5);
        
        line(248, 147, 256, 148);
        line(265, 149, 259, 148);
        
        ellipse(252, 151, 3, 3);
        ellipse(261, 151, 3, 3);
        
        line(257, 175, 264, 190);
        
        popMatrix();
        
        fill(214, 214, 214);
        
        noStroke();
        
        ellipse(194, 123, 111, 56);
        triangle(247, 155, 232, 123, 148, 123);
        
        fill(0);
        textSize(13);
        text("Here ya go", 167, 125);
        
        fill(0, 149, 255, 50);
        
        quad(281, 199, 293, 202, 298, 180, 279, 177);
        
        fill(255, 179, 0, 100);
        
        quad(281, 199, 293, 202, 297, 189, 279, 186);
        
        
        fill(237, 237, 237, 50);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        pushMatrix();
        
        translate(0, -6);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(7, -2);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(0, -12);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(7, -8);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(9, -12);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(3, -15);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        
    }
    if(time > 1550) {
        coffeeShopInside ();
        
        stroke(0);
        noFill();
        
        pushMatrix();
        
        strokeWeight(7);
        
        translate(209, 103);
        rotate(57);
        scale(0.2);
        
        ellipse(426, 53, 123, 123);
        
        line(482, 77, 575, 140);
        line(669, 256, 575, 140);
        line(721, 185, 575, 140);
        line(571, 19, 498, 84);
        line(573, 195, 498, 84);
        line(473, 27, 453, 73);
        
        fill(0);
        arc(464, 49, 50, 50, -68, 120);
        
        ellipse(428, 19, 10, 11);
        
        noFill();
        
        popMatrix();
        
        strokeWeight(1.5);
        
        pushMatrix();
        
        translate(12, 4);
        
        line(257, 188, 257, 170);
        
        ellipse(256, 155, 30, 30);
        
        line(247, 158, 263, 158);
        rect(249, 158, 5, 5);
        rect(256, 158, 5, 5);
        
        line(248, 147, 256, 148);
        line(265, 149, 259, 148);
        
        ellipse(252, 151, 3, 3);
        ellipse(261, 151, 3, 3);
        
        popMatrix();
        
        fill(214, 214, 214);
        
        noStroke();
        
        ellipse(170, 152, 111, 56);
        triangle(232, 183, 222, 153, 148, 135);
        
        fill(0);
        textSize(13);
        text("Thanks", 152, 153);
        
        pushMatrix();
        
        translate(-11, 9);
        
        fill(0, 149, 255, 50);
        
        quad(281, 199, 293, 202, 298, 180, 279, 177);
        
        fill(255, 179, 0, 100);
        
        quad(281, 199, 293, 202, 297, 189, 279, 186);
        
        
        fill(237, 237, 237, 50);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        pushMatrix();
        
        translate(0, -6);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(7, -2);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(0, -12);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(7, -8);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(9, -12);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(3, -15);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        popMatrix();
        
    }
    if(time > 1700) {
        noStroke();
        
        background(167, 209, 235);
        
        fill(242, 197, 36);
        
        ellipse(89, 84 + sin(frameCount*3)*2, 123, 123);
        
        fill(242, 197, 36, 50);
        
        ellipse(89, 84 + sin(frameCount*3)*2, 145, 145);
        ellipse(89, 84 + sin(frameCount*3)*2, 160, 160);
        
        
        fill(148, 140, 133);
        
        rect(0, 300, 400, 100);
        
        coffeeShop();
        
        noStroke();
        
        fill(84, 152, 194);
        
        beginShape();
            vertex(293, 274);
            vertex(297, 282);
            vertex(307, 274);
            vertex(308, 284);
            vertex(315, 296);
            vertex(305, 300);
            vertex(312, 313);
            vertex(302, 316);
            vertex(310, 337);
            vertex(293, 319);
            vertex(284, 336);
            vertex(278, 315);
            vertex(268, 306);
            vertex(279, 295);
            vertex(269, 287);
            vertex(283, 281);
            vertex(283, 268);
        endShape();
        
        noFill();
        stroke(0);
        pushMatrix();
        translate(move + -1450, 0);
        ellipse(45, 284 + sin(frameCount*5)*2, 28, 28);
        
        ellipse(39, 282 + sin(frameCount*5)*2, 2, 3);
        
        arc(45, 288 + sin(frameCount*5)*2, 12, 13, 35, 121);
        
        line(44, 299 + sin(frameCount*5)*2, 46 + sin(frameCount*5)*3, 324);
        
        line(54 + sin(frameCount*19)*1, 338, 46 + sin(frameCount*5)*3, 324);
        line(41 + sin(frameCount*9)*3, 339, 46 + sin(frameCount*5)*3, 324);
        
        line(37 + sin(frameCount*5)*3, 318, 43, 307 + sin(frameCount*5)*3);
        line(57 + sin(frameCount*5)*3, 323 + sin(frameCount*5)*3, 45, 308 + sin(frameCount*5)*3);
        
        line(32, 315  + sin(frameCount*5)*3, 37  + sin(frameCount*5)*3, 320  + sin(frameCount*5)*0);
        //line(55 + sin(frameCount*5)*3, 317 + sin(frameCount*5)*3, 54, 322);
        
        popMatrix();
        
        pushMatrix();
        
        noStroke();
        
        translate(move + -1613 + sin(frameCount*5)*3, 63 + sin(frameCount*5)*3);
        rotate(15);
        
        fill(0, 149, 255, 50);
        
        quad(281, 199, 293, 202, 298, 180, 279, 177);
        
        fill(255, 179, 0, 100);
        
        quad(281, 199, 293, 202, 297, 189, 279, 186);
        
        
        
        fill(237, 237, 237, 50);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        pushMatrix();
        
        translate(0, -6);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(7, -2);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(0, -12);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(7, -8);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(9, -12);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(3, -15);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        popMatrix();
        move -= 2;
    }
    if(time > 1950) {
        background(0);
        fill(255);
        textSize(53);
        text("15 MINUTES LATER", 12, 202);
        
    }
    if(time > 2150) {
        
        background(156, 207, 144);
        
        fill(212, 212, 212);
        
        beginShape();
            vertex(158, 0);
            vertex(259, -3);
            vertex(283, 281);
            vertex(239, 454);
            vertex(117, 428);
            vertex(170, 257);
            vertex(100, 0);
        endShape();
        
        stroke(0);
        strokeWeight(4);
        line(115, 400, 167, 215);
        
        strokeWeight(1);
        
        stroke(157, 195, 232);
        fill(0, 149, 255, 50);
        ellipse(222, 167, 123, 26);
        
        beginShape();
            vertex(159, 168);
            vertex(178, 304);
            vertex(264, 308);
            vertex(283, 168);
            vertex(243, 180);
            vertex(210, 179);
            vertex(183, 178);
        endShape();
        
        pushMatrix();
        
        translate(0, 0);
        
        noStroke();
        
        fill(255, 179, 0, 100);
        
        quad(178, 304, 264, 308, 278, 202, 164, 199);
        arc(221, 201, 112, 30, 188, 367);
        
        
        
        fill(237, 237, 237, 50);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        pushMatrix();
        
        scale(9.3);
        
        pushMatrix();
        
        translate(-263, -177);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(-262, -168);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(-264, -168);
        
        quad(289, 199, 292, 201, 292, 198, 290, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(-262, -172);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        pushMatrix();
        
        translate(-259, -175);
        
        quad(287, 202, 287, 201, 288, 198, 282, 199);
        
        popMatrix();
        
        pushMatrix();
        
        translate(-259, -177);
        
        quad(281, 199, 285, 201, 288, 198, 282, 195);
        
        popMatrix();
        
        popMatrix();
        
        fill(0);
        textSize(22);
        text("                  REALIZES YOU GET ICE BUT\nTHE RATIO TO THE LEMONADE TO ICE IS 1:3.86", 14, 45);
        
        
    }
    
};