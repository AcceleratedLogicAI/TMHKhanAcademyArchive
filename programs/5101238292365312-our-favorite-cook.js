/**
        
                 Contest: What's Cooking?
    
         I have completed 65% of Khan Academy's 
        'Intro to JS' and have been programming 
                    for 7 months.
    
          I would prefer to be placed in the
                   [Intermediate]
                       bracket
                       
    
    TODO:
     - Fill out statements above
     - Save your entry as a spin-off of this program
     - Have fun!
**/

//{

/** 
    
    Thank you guys for being patient, it is finally here :D 
 
 
    REFERENCE:
    https://64.media.tumblr.com/8dc840a71fb719050473588049b7ee50/tumblr_ppqy2rl0331xpd777o1_500.gifv
  
 
    start March 31 
    finish April 9                                  
    release April 10                  
    
                        |   |   |   |
    The small projects \|/ \|/ \|/ \|/
    
    TABLE
    https://www.khanacademy.org/computer-programming/table/5813586170789888  
    
    CHAIR
    https://www.khanacademy.org/computer-programming/chair/4590603326504960 
    
    SHELF
    https://www.khanacademy.org/computer-programming/shelf/5363193485770752 
    
    DOOR
    https://www.khanacademy.org/computer-programming/door/6704351851888640 
    
    FRIDGE
    https://www.khanacademy.org/computer-programming/fridge-final-small-project/6715271269367808 
    
    COOKING STUFF
    https://www.khanacademy.org/computer-programming/extra-small-projects/6389029508792320
    
**/

var move = 1;
var move2 = 1;
var move3 = 1;
var move4 = 1;
var move5 = 1;
var move6 = 1;

function shelf (x, y, sc) {
    
    pushMatrix();
    
        translate(x, y);
        scale(sc);
        
        // shelf base
        
            fill(178, 214, 174);
            stroke(101, 110, 97);
            
            rect(143, 123, 110, 137, 12);
            rect(147, 128, 100, 129, 9);
        
        // shelf croner wall divider
        
            bezier(199, 128, 207, 140, 205, 182, 205, 238);
        
        // shadow on shelf
        
            noStroke();
            
            fill(159, 201, 154);
            
            beginShape();
                vertex(241, 129);
                vertex(200, 129);
                vertex(203, 137);
                vertex(205, 154);
                vertex(247, 154);
                vertex(247, 133);
            endShape();
        
        // shelf holders
        
            stroke(101, 110, 97);
            fill(178, 214, 174);
            
            quad(207, 181, 247, 197, 148, 197, 148, 181);
            quad(207, 241, 245, 256, 149, 256, 148, 241);
        
        // shelf top and side
        
            quad(145, 257, 108, 237, 107, 118, 145, 125);
            quad(250, 124, 205, 117, 107, 118, 145, 125);
        
        // top shelf stuff
        
        pushMatrix();
            
            translate(0, -14);
            
            // dark brown book
            
                fill(120, 113, 103);
                
                quad(242, 207, 246, 161, 236, 161, 232, 206);
            
            // yellow books
            
                fill(224, 171, 47);
                
                quad(221, 207, 224, 154, 236, 155, 230, 207);
                quad(219, 207, 224, 162, 209, 160, 206, 207);
            
            // border line thing on dark brown book
            
                stroke(105, 90, 59);
                strokeWeight(3);
                
                line(241, 190, 235, 190);
            
            // border line thing on yellow books
            
                strokeWeight(1);
                stroke(171, 145, 75);
                
                line(226, 157, 233, 158);
                line(226, 159, 233, 160);
                
                line(213, 165, 220, 166);
                line(213, 167, 220, 168);
                
                line(213, 172, 216, 171);
                line(217, 173, 216, 171);
            
            // bottom of the books 
            
                fill(207, 205, 201);
                
                arc(237, 206, 12, 6, 0, 180);
                arc(225, 206, 10, 6, 0, 180);
                arc(212, 206, 13, 6, 0, 180);
            
            // red T thing, don't know what it is
            
                fill(163, 109, 109);
                stroke(94, 64, 64);
                
                beginShape();
                    vertex(210, 162);
                    vertex(227, 162);
                    vertex(227, 153);
                    vertex(194, 154);
                    vertex(193, 162);
                    vertex(203, 162);
                    vertex(197, 202);
                    vertex(190, 201);
                    vertex(196, 207);
                    vertex(204, 206);
                endShape(); 
                
                // bulb light thing?
                
                fill(227, 223, 227);
                
                ellipse(191, 204, 9, 10);
                
                noFill();
                
                bezier(186, 205, 166, 207, 176, 201, 148, 199);
        
        popMatrix();
        
        // bottom books
        
            fill(171, 115, 58);
            
            quad(240, 254, 240, 243, 193, 244, 194, 254);
            quad(176, 248, 176, 240, 193, 244, 194, 254);
            
            quad(242, 232, 242, 243, 193, 244, 194, 233);
            quad(176, 229, 176, 240, 193, 244, 194, 233);
            quad(242, 232, 220, 229, 177, 229, 194, 233);
        
        // light color shade on book spine
        
            noStroke();
            fill(201, 156, 110);
            
            quad(237, 236, 236, 240, 198, 240, 199, 236);
            quad(237, 252, 236, 246, 198, 247, 199, 251);
        
        // pages
        
            fill(201, 187, 173);
            
            quad(176, 232, 176, 237, 191, 242, 192, 235);
            quad(176, 241, 176, 246, 191, 251, 192, 245);
        
        // clock
        
            stroke(66, 60, 60);
            
            fill(125, 101, 89);
            ellipse(182, 99, 50, 50);
            
            fill(158, 139, 154);
            ellipse(183, 98, 39, 39);
            
            strokeWeight(3);
            stroke(94, 71, 48);
            
            line(184, 100, 195, 86);
            line(184, 100, 195, 112);
        
        // radio/controller
        
            strokeWeight(1.5);
            
            stroke(65, 68, 94);
            fill(101, 106, 125);
            
            beginShape();
                vertex(236, 120);
                vertex(232, 122);
                vertex(205, 122);
                vertex(199, 120);
                vertex(197, 117);
                vertex(198, 109);
                vertex(214, 108);
                vertex(229, 110);
                vertex(235, 113);
                vertex(235, 118);
            endShape();
            
            arc(209, 111, 12, 12, -180, 0);
            arc(224, 111, 12, 12, -180, 0);
            
            line(208, 108, 206, 94);
            line(224, 108, 226, 94);
            
            ellipse(206, 96, 4, 4);
            ellipse(226, 96, 4, 4);
            
            fill(148, 151, 161);
            
            beginShape();
                vertex(236, 120);
                vertex(232, 122);
                vertex(215, 122);
                vertex(212, 120);
                vertex(210, 115);
                vertex(211, 113);
                vertex(214, 111);
                vertex(229, 111);
                vertex(235, 113);
                vertex(235, 118);
            endShape();
        
        // paper on wall
        
        pushMatrix();
            
            translate(10, -5);
            
                fill(212, 194, 174);
                
                strokeWeight(1);
                stroke(176, 162, 146);
                
                beginShape();
                    vertex(207, 74);
                    vertex(223, 72);
                    vertex(219, 43);
                    vertex(197, 47);
                    vertex(202, 61);
                    vertex(205, 75);
                endShape();
                
                beginShape();
                    vertex(238, 74);
                    vertex(275, 72);
                    vertex(276, 17);
                    vertex(234, 11);
                    vertex(234, 46);
                    vertex(236, 75);
                endShape();
                
                beginShape();
                    vertex(265, 89);
                    vertex(264, 69);
                    vertex(251, 68);
                    vertex(252, 90);
                    vertex(264, 89);
                endShape();
                
                beginShape();
                    vertex(260, 65);
                    vertex(261, 72);
                    vertex(256, 71);
                    vertex(255, 65);
                    vertex(258, 66);
                endShape();
                
                line(272, 69, 269, 70);
        
        popMatrix();
        
    popMatrix();
    
}

function table (x, y, sc) {
    
    pushMatrix();
        
        translate(x, y);
        scale(sc);
        
        stroke(115, 104, 96);
        
        // trunk
        
            fill(125, 86, 71);
            
            quad(134, 253, 268, 253, 242, 318, 160, 318);
        
            arc(201, 317, 81, 22, 0, 180);
            
            noStroke();
        
        // line details on trunk
        
            stroke(115, 104, 96);
            
            arc(201, 318, 81, 22, 0, 180);
            
            stroke(79, 75, 66);
            
            beginShape();
                vertex(164, 316);
                vertex(156, 294);
                vertex(133, 291);
                vertex(124, 283);
                vertex(124, 270);
                vertex(146, 272);
                vertex(167, 281);
            endShape();
            
            line(206, 323, 191, 262);
            line(191, 316, 176, 281);
            line(211, 321, 216, 264);
            line(189, 296, 178, 264);
            line(180, 321, 173, 295);
            line(158, 277, 165, 264);
            line(150, 272, 152, 264);
            line(172, 315, 164, 301);
            line(136, 289, 139, 281);
            line(132, 271, 139, 281);
            line(130, 275, 134, 281);
            line(127, 275, 128, 282);
            line(130, 283, 133, 288);
            line(147, 277, 150, 283);
            line(153, 292, 157, 283);
            line(226, 320, 219, 307);
            line(232, 263, 219, 280);
            line(257, 263, 256, 274);
            
            pushMatrix();
            
            rotate(14);
            
            ellipse(301, 225, 26, 42);
            ellipse(301, 226, 17, 28);
            ellipse(301, 226, 6, 12);
        
        popMatrix();
        
        // table top
        
            fill(184, 172, 153);
            
            ellipse(204, 223, 283, 70);
            
            noStroke();
            
            ellipse(204, 219, 287, 70);
            
            stroke(115, 104, 96);
            
            fill(247, 242, 230);
            
            ellipse(204, 208, 291, 62);
            
        // table top lines
            
            // table rim lines
            
                line(63, 227, 58, 208);
                line(345, 225, 350, 208);
                
                line(83, 225, 88, 241);
                line(89, 228, 88, 241);
                
                line(114, 233, 117, 250);
                line(121, 233, 117, 250);
                line(121, 233, 131, 224);
                line(113, 233, 131, 224);
                
                line(180, 239, 179, 245);
                
                line(201, 239, 199, 248);
                line(194, 254, 199, 248);
                line(194, 254, 188, 257);
                
                line(228, 254, 231, 240);
                
                line(254, 254, 258, 240);
                line(257, 254, 259, 240);
                line(253, 254, 264, 237);
                
                line(294, 250, 299, 232);
                line(302, 248, 306, 232);
                
                line(316, 231, 311, 238);
                
                line(329, 231, 332, 226);
            
            // table top lines
            
                line(319, 220, 304, 215);
                line(311, 212, 304, 215);
                
                line(290, 212, 286, 211);
                
                line(264, 205, 240, 200);
                line(228, 198, 233, 199);
                line(219, 195, 223, 196);
                
                line(215, 184, 210, 185);
                
                line(203, 190, 188, 191);
                line(174, 190, 181, 191);
                
                line(122, 203, 142, 204);
                line(153, 203, 148, 204);
                
                line(76, 203, 105, 204);
            
        // soda
        
            fill(164, 219, 177);
            
            stroke(92, 150, 95);
            
            rect(103, 192, 18, 30, 5);
            
            fill(217, 217, 217);
            
            rect(110, 192, 11, 30, 4);
            
            stroke(153, 26, 26);
            strokeWeight(3);
            
            line(115, 222, 120, 208);
            line(115, 201, 120, 208);
            line(115, 201, 120, 193);
            
            strokeWeight(1);
            
            stroke(145, 145, 145);
            ellipse(113, 193, 18, 6);
            
            stroke(115, 114, 114);
            fill(171, 169, 169);
            
            ellipse(116, 191, 5, 6);
        
        // mug
        
            stroke(87, 140, 184);
            fill(132, 191, 240);
            
            quad(228, 194, 253, 194, 253, 166, 226, 166);
            
            ellipse(239.6, 165, 27, 6);
            
            noStroke();
            
            fill(132, 191, 240);
            ellipse(239.8, 168, 27, 11);
            
            fill(112, 173, 224);
            ellipse(239.8, 166, 20, 4);
            
            fill(132, 191, 240);
            arc(240.5, 192, 26, 12, 0, 180);
            
            noFill();
            
            strokeWeight(3);
            
            stroke(127, 174, 212);
            arc(227, 179, 17, 15, 89, 267);
        
        // bread
        
            stroke(89, 74, 39);
            strokeWeight(1);
            
            fill(156, 113, 43);
            
            quad(254, 190, 267, 195, 267, 177, 254, 171);
            quad(300, 187, 267, 195, 267, 177, 301, 170);
            
            beginShape();
                vertex(284, 164);
                vertex(254, 170);
                vertex(267, 177);
                vertex(301, 170);
                vertex(293, 165);
                vertex(284, 164);
            endShape();
            
            fill(191, 169, 112);
            noStroke();
            
            triangle(257, 171, 288, 166, 268, 174);
            
    popMatrix();

}

function frontLeg (x, y) {
    
    pushMatrix();
    
        translate(x, y);
        
        // front leg front
        
        fill(250, 223, 203);
        
        beginShape();
            vertex(124, 212);
            vertex(121, 207);
            vertex(115, 195);
            vertex(114, 218);
            vertex(111, 255);
            vertex(108, 259);
            vertex(108, 264);
            vertex(113, 267);
            vertex(118, 267);
            vertex(125, 212);
            vertex(133, 217);
            vertex(127, 213);
        endShape();
        
        // front leg back
        
        fill(224, 196, 177);
        
        beginShape();
            vertex(135, 219);
            vertex(125, 263);
            vertex(122, 266);
            vertex(118, 268);
            vertex(125, 213);
        endShape();
    
    popMatrix();
    
}
function chair (x, y, sc) {
    
    pushMatrix();
    
        translate(x, y);
        scale(sc);
        
        fill(250, 223, 203);
        stroke(99, 88, 70);
        
        // front leg behind
        
            frontLeg(42, -7);
        
        // seat base
        
            beginShape();
                curveVertex(159, 207);
                curveVertex(183, 217);
                curveVertex(207, 201);
                curveVertex(171, 171);
                curveVertex(118, 179);
                curveVertex(127, 214);
                curveVertex(184, 217);
                curveVertex(324, 156);
            endShape();
            
            bezier(116, 181, 137, 222, 167, 214, 205, 197);
        
        // seat base color pattern
        
            fill(242, 234, 228);
            
            beginShape();
                vertex(131, 173);
                vertex(123, 176);
                vertex(117, 181);
                vertex(123, 193);
                vertex(136, 205);
                vertex(143, 209);
                vertex(157, 211);
                vertex(163, 210);
                vertex(132, 173);
                vertex(122, 177);
            endShape();
            
            beginShape();
                vertex(156, 170);
                vertex(173, 189);
                vertex(187, 205);
                vertex(206, 197);
                vertex(200, 191);
                vertex(190, 182);
                vertex(178, 174);
                vertex(166, 170);
                vertex(155, 169);
            endShape();
            
            fill(230, 190, 181);
            
            beginShape();
                vertex(156, 170);
                vertex(173, 189);
                vertex(187, 205);
                vertex(161, 211);
                vertex(147, 191);
                vertex(132, 173);
                vertex(144, 171);
                vertex(152, 170);
                vertex(155, 169);
            endShape();
        
        // front leg front
        
            frontLeg();
        
        // tall legs 
        
            fill(250, 223, 203);
            
            beginShape();
                vertex(151, 282);
                vertex(160, 281);
                vertex(155, 195);
                vertex(155, 136);
                vertex(157, 71);
                vertex(150, 72);
                vertex(147, 150);
                vertex(151, 273);
            endShape();
        
            beginShape();
                vertex(198, 274);
                vertex(208, 273);
                vertex(207, 195);
                vertex(208, 136);
                vertex(213, 71);
                vertex(205, 72);
                vertex(200, 150);
                vertex(199, 273);
            endShape();
            
            quad(155, 71, 156, 72, 144, 71, 150, 69);
            quad(205, 71, 214, 72, 207, 69, 199, 70);
            
            fill(227, 179, 211);
        
            beginShape();
                vertex(152, 281);
                vertex(146, 278);
                vertex(145, 195);
                vertex(143, 136);
                vertex(144, 71);
                vertex(150, 72);
                vertex(148, 150);
                vertex(151, 282);
            endShape();
            
            beginShape();
                vertex(198, 273);
                vertex(195, 272);
                vertex(195, 195);
                vertex(196, 136);
                vertex(200, 70);
                vertex(205, 72);
                vertex(200, 150);
                vertex(200, 273);
            endShape();
        
        // nick on tall legs
        
            beginShape();
                vertex(145, 123);
                vertex(138, 119);
                vertex(138, 114);
                vertex(145, 117);
            endShape();
        
        // head rest thing
        
            fill(242, 204, 177);
            
            beginShape();
                vertex(156, 113);
                vertex(165, 109);
                vertex(177, 107);
                vertex(189, 111);
                vertex(199, 115);
                vertex(201, 81);
                vertex(189, 78);
                vertex(177, 75);
                vertex(166, 76);
                vertex(158, 79);
            endShape();
        
    popMatrix();
    
}

function door (x, y, sc) {
    
    pushMatrix();
        
        translate(x, y);
        scale(sc);
        
        // door base
        
            fill(135, 116, 104);
            stroke(89, 66, 44);
            
            rect(153, 107, 101, 159, 4);
            
            fill(171, 147, 131);
            
            rect(157, 108, 92, 157, 4);
            
            rect(146, 95, 118, 14, 2);
            
            rect(167, 204, 72, 53, 2);
        
        // windows
        
            fill(200, 220, 240);
            
            rect(169, 116, 32, 32, 2);
            rect(209, 116, 32, 32, 2);
            rect(168, 155, 32, 32, 2);
            rect(208, 155, 32, 32, 2);
        
        // door knob
        
            fill(224, 194, 119);
            ellipse(169, 196, 9, 7);
            ellipse(170, 196, 7, 7);
        
        // line stuff
            
            // left side door lines for shadow
            
                line(152, 111, 152, 264);
                line(156, 111, 157, 264);
            
            // top part/rim bottom lines
            
                line(146, 110, 145, 97);
                line(146, 110, 158, 111);
                line(264, 110, 254, 111);
                
                line(160, 110, 254, 111);
            
            // bottom base part lines
            
                line(203, 256, 204, 204);
                line(223, 256, 223, 204);
                line(183, 257, 183, 204);
                
                line(181, 257, 183, 234);
                
                line(238, 256, 238, 204);
            
            // right side door line shadow
            
                line(253, 266, 253, 205);
            
            // top rim/part line
            
                line(264, 104, 258, 104);
                line(146, 108, 187, 108);
            
            // window lines middle
            
                line(201, 155, 201, 149);
                line(210, 155, 210, 149);
            
            // window line right and left
            
                line(240, 155, 241, 149);
                line(169.4, 155, 170, 149);
            
            // window line shadow
            
                line(200, 118, 200, 185);
                line(241, 118, 239, 187);
                line(202, 118, 170, 117);
                line(240, 118, 214, 117);
        
        // outside
        
            fill(166, 222, 178);
            stroke(106, 163, 107);
        
        // ground
        
            rect(168, 169, 31, 18);
            rect(208, 169, 31, 18);
        
        // tree
        
            fill(136, 181, 164);
            
            beginShape();
                vertex(223, 179);
                vertex(226, 166);
                vertex(231, 159);
                vertex(232, 156);
                vertex(239, 156);
                vertex(239, 187);
                vertex(218, 187);
            endShape();
            
            triangle(239, 147, 232, 148, 237, 137);
            
        // hill
        
            beginShape();
                vertex(189, 170);
                vertex(181, 169);
                vertex(169, 169);
                vertex(169, 156);
                vertex(181, 156);
                vertex(188, 163);
                vertex(192, 169);
            endShape();
            
            triangle(175, 148, 170, 148, 170, 143);
            
        // tree details
        
            line(233, 186, 236, 168);
            line(235, 173, 231, 175);
            line(227, 173, 224, 187);
            line(237, 156, 232, 164);
        
    popMatrix();
    
}

function fridge (x, y, sc) {
    
    pushMatrix();
        
        translate(x, y);
        scale(sc);
        
        // poster
        
            stroke(108, 108, 130);
            fill(239, 241, 247);
            quad(99, 36, 97, 171, 191, 172, 196, 38);
            
            stroke(191, 227, 207);
            fill(203, 212, 197);
            rect(104, 44, 84, 118);
            
        // the guy
        
            stroke(108, 108, 130);
            
            noFill();
        
        // body
        
            beginShape();
                vertex(118, 162);
                vertex(127, 161);
                vertex(120, 155);
                vertex(113, 154);
                vertex(118, 125);
                vertex(127, 96);
                vertex(134, 89);
                vertex(143, 91);
                vertex(153, 108);
                vertex(147, 113);
                vertex(134, 115);
                vertex(130, 120);
                vertex(131, 132);
                vertex(136, 124);
                vertex(145, 123);
                vertex(162, 107);
                vertex(164, 91);
                vertex(150, 71);
                vertex(150, 60);
                vertex(157, 45);
            endShape();
        
        // left hand
        
            beginShape();
                vertex(105, 59);
                vertex(113, 68);
                vertex(114, 75);
                vertex(116, 69);
                vertex(117, 76);
                vertex(119, 70);
                vertex(120, 76);
                vertex(123, 68);
                vertex(116, 57);
                vertex(116, 44);
            endShape();
        
        // right hand
        
            beginShape();
                vertex(152, 59);
                vertex(157, 68);
                vertex(157, 62);
                vertex(160, 67);
                vertex(161, 62);
                vertex(163, 67);
                vertex(164, 61);
                vertex(160, 56);
                vertex(156, 47);
            endShape();
        
        // face
        
            arc(183, 44, 39, 30, 78, 176);
            
            ellipse(180, 47, 2, 2);
            ellipse(186, 51, 2, 2);
            
            ellipse(180, 54, 2, 1);
        
        // tape
        
            fill(204, 189, 178);
            
            quad(188, 48, 206, 45, 204, 40, 186, 43);
            quad(181, 40, 175, 43, 176, 24, 183, 24);
            quad(114, 35, 97, 52, 93, 49, 109, 33);
            
        // lamp
        
            fill(229, 225, 230);
            
            beginShape();
                vertex(139, 167);
                vertex(130, 146);
                vertex(125, 113);
                vertex(114, 108);
                vertex(82, 111);
                vertex(75, 148);
                vertex(58, 177);
                vertex(66, 172);
                vertex(69, 176);
                vertex(74, 172);
                vertex(79, 176);
                vertex(85, 171);
                vertex(91, 178);
                vertex(96, 173);
                vertex(100, 179);
                vertex(105, 175);
                vertex(110, 180);
                vertex(115, 176);
                vertex(118, 180);
                vertex(124, 175);
                vertex(128, 179);
                vertex(133, 174);
                vertex(137, 180);
            endShape();
        
        // thing to hold lampshade
        
            fill(120, 70, 35);
            
            beginShape();
                vertex(104, 176);
                vertex(109, 312);
                vertex(115, 316);
                vertex(123, 318);
                vertex(133, 325);
                vertex(110, 327);
                vertex(96, 325);
                vertex(73, 319);
                vertex(82, 313);
                vertex(95, 311);
                vertex(94, 175);
                vertex(97, 173);
                vertex(99, 177);
            endShape();
        
        // wire
        
            fill(64, 64, 64);
            
            beginShape();
                vertex(109, 312);
                vertex(130, 317);
                vertex(144, 316);
                vertex(141, 310);
                vertex(129, 310);
                vertex(109, 305);
            endShape();
        
        // lamp shade details
        
            line(130, 172, 118, 118);
            line(120, 172, 113, 124);
            line(110, 172, 108, 117);
            line(100, 172, 102, 125);
            line(71, 172, 84, 123);
            stroke(175, 175, 199);
            line(89, 172, 96, 120);
            line(79, 172, 90, 131);
            
            stroke(108, 108, 130);
            
        // back part of fridge
        
            fill(211, 214, 227);
            
            beginShape();
                curveVertex(294, 126);
                curveVertex(162, 105);
                curveVertex(302, 115);
                curveVertex(323, 198);
                curveVertex(320, 308);
                curveVertex(307, 336);
                curveVertex(235, 352);
                curveVertex(164, 331);
                curveVertex(139, 298);
                curveVertex(135, 183);
                curveVertex(162, 105);
                curveVertex(336, 59);
            endShape();
        
        // front part of fridge
        
            fill(237, 238, 242);
            
            beginShape();
                curveVertex(48, 117);
                curveVertex(162, 105);
                curveVertex(237, 122);
                curveVertex(250, 230);
                curveVertex(250, 308);
                curveVertex(245, 343);
                curveVertex(230, 352);
                curveVertex(164, 331);
                curveVertex(139, 298);
                curveVertex(135, 183);
                curveVertex(162, 105);
                curveVertex(336, 59);
            endShape();
            
            noFill();
            
            bezier(267, 249, 273, 286, 262, 328, 258, 347);
            bezier(267, 243, 260, 148, 282, 98, 190, 103);
        
        // handle
        
            noStroke();
            fill(209, 209, 209);
            
            ellipse(145, 220, 7, 49);
    
            fill(170, 171, 179);
            stroke(108, 108, 130);
            
            beginShape();
                vertex(150, 186);
                vertex(150, 196);
                vertex(146, 196);
                vertex(143, 204);
                vertex(142, 216);
                vertex(144, 235);
                vertex(147, 238);
                vertex(147, 246);
                vertex(141, 241);
                vertex(136, 222);
                vertex(139, 195);
                vertex(145, 187);
                vertex(150, 187);
            endShape();
        
        // text thing
        
            stroke(166, 126, 46);
            
            noFill();
            
            pushMatrix();
                
                scale(0.6);
                translate(134, 88);
                
                beginShape();
                    vertex(164, 156);
                    vertex(166, 150);
                    vertex(162, 147);
                    vertex(155, 149);
                    vertex(151, 156);
                    vertex(151, 165);
                    vertex(154, 172);
                    vertex(159, 170);
                    vertex(160, 170);
                    vertex(160, 167);
                    vertex(163, 163);
                    vertex(162, 171);
                    vertex(166, 165);
                    vertex(168, 163);
                    vertex(170, 167);
                    vertex(169, 171);
                    vertex(173, 171);
                    vertex(182, 159);
                    vertex(186, 149);
                    vertex(181, 149);
                    vertex(178, 158);
                    vertex(179, 171);
                    vertex(184, 166);
                    vertex(183, 171);
                    vertex(188, 167);
                    vertex(188, 171);
                    vertex(194, 171);
                    vertex(196, 166);
                    vertex(192, 166);
                    vertex(196, 173);
                    vertex(200, 168);
                    vertex(203, 172);
                    vertex(209, 175);
                    vertex(200, 172);
                endShape();
            
            popMatrix();
        
        // portrait
        
            stroke(107, 99, 99);
            
            fill(166, 138, 115);
            
            rect(49, 114, 24, 32);
            
            fill(212, 204, 197);
            
            rect(55, 121, 12, 20);
        
    popMatrix();
    
}

function smallProjects () {
    
    shelf(-141, 65, 0.77);
    table(-82, 112, 0.78);
    chair(58, 171, 0.8);
    door(93, 53, 0.53);
    fridge(291, -1, 0.90);
    
}

function walls () {
    
    // walls

        noFill();
        stroke(63, 65, 69);
        
        fill(212, 197, 211);
        
        beginShape();
            vertex(-1, 263);
            vertex(133, 268);
            vertex(113, 233);
            vertex(97, 179);
            vertex(101, 109);
            vertex(132, 53);
            vertex(186, 24);
            vertex(245, 29);
            vertex(299, 69);
            vertex(318, 131);
            vertex(316, 212);
            vertex(289, 269);
            vertex(418, 276);
            vertex(701, 322);
            vertex(702, -1);
            vertex(-1, -1);
            vertex(-1, 263);
        endShape();
    
    // the wall next to door
        
        fill(169, 147, 171);
        
        beginShape();
            vertex(103, 197);
            vertex(110, 197);
            vertex(126, 194);
            vertex(131, 196);
            vertex(141, 197);
            vertex(146, 195);
            vertex(158, 197);
            vertex(175, 194);
            vertex(227, 193);
            vertex(235, 194);
            vertex(245, 198);
            vertex(249, 197);
            vertex(255, 200);
            vertex(268, 200);
            vertex(275, 204);
            vertex(292, 204);
            vertex(311, 208);
            vertex(316, 206);
            vertex(316, 131);
            vertex(297, 68);
            vertex(247, 29);
            vertex(184, 24);
            vertex(132, 53);
            vertex(101, 105);
            vertex(96, 179);
            vertex(102, 197);
        endShape();
        
}

function thingHangingOnWall () {
    
    // holding thingy on wall
    
    fill(227, 198, 161);
        
    quad(700, 143, 700, 167, 603, 147, 642, 133);
        
    fill(227, 198, 161);
        
    quad(700, 174, 700, 167, 603, 147, 603, 153);
        
        // blue bottle salt thing
            
            stroke(84, 80, 80);
            
            fill(157, 167, 184);
            
            beginShape();
                vertex(622, 145);
                vertex(621, 110);
                vertex(624, 101);
                vertex(633, 101);
                vertex(638, 112);
                vertex(637, 145);
                vertex(632, 148);
                vertex(627, 148);
                vertex(622, 145);
            endShape();
            
            fill(186, 203, 232);
            
            beginShape();
                vertex(622, 138);
                vertex(621, 119);
                vertex(624, 116);
                vertex(633, 118);
                vertex(633, 138);
                vertex(626, 140);
                vertex(621, 138);
            endShape();
            
            // cap
            
                fill(105, 136, 161);
                
                ellipse(629, 102, 17, 8);
                
                ellipse(625, 102, 2, 2);
                ellipse(631, 101, 2, 2);
                ellipse(628, 103, 2, 2);
            
        // green bottle thing   
            
            fill(118, 166, 142);
            
            beginShape();
                vertex(637, 141);
                vertex(646, 144);
                vertex(652, 142);
                vertex(652, 108);
                vertex(645, 109);
                vertex(642, 118);
                vertex(638, 120);
                vertex(638, 141);
            endShape();
            
            // cap
            
                fill(0);
                
                ellipse(650, 108, 8, 4);
            
        // fire extinguisher
            
            fill(201, 109, 152);
            
            beginShape();
                vertex(652, 145);
                vertex(663, 150);
                vertex(675, 149);
                vertex(682, 84);
                vertex(675, 73);
                vertex(664, 71);
                vertex(656, 74);
                vertex(650, 83);
                vertex(653, 145);
            endShape();
            
            fill(232, 174, 202);
            
            beginShape();
                vertex(652, 134);
                vertex(663, 137);
                vertex(670, 135);
                vertex(676, 93);
                vertex(665, 92);
                vertex(651, 88);
                vertex(653, 146);
            endShape();
            
            // lever, hose and stuff
            
                fill(232, 216, 216);
                
                ellipse(668, 72, 14, 9);
                
                
                fill(232, 216, 216);
                
                triangle(674, 75, 688, 89, 677, 70);
                triangle(662, 63, 691, 59, 674, 68);
                
                
                fill(199, 189, 189);
                
                ellipse(671, 69, 9, 9);
                ellipse(673, 70, 9, 9);
                
                ellipse(663, 66, 6, 6);
                
                
                fill(232, 216, 216);
                
                beginShape();
                    vertex(662, 62);
                    vertex(653, 69);
                    vertex(645, 81);
                    vertex(648, 96);
                    vertex(653, 108);
                    vertex(654, 133);
                    vertex(659, 135);
                    vertex(660, 115);
                    vertex(658, 101);
                    vertex(653, 88);
                    vertex(654, 79);
                    vertex(661, 72);
                    vertex(663, 66);
                    vertex(662, 63);
                endShape();
                
                fill(201, 189, 189);
                
                beginShape();
                    vertex(659, 130);
                    vertex(661, 152);
                    vertex(655, 153);
                    vertex(648, 151);
                    vertex(645, 149);
                    vertex(652, 131);
                    vertex(655, 133);
                    vertex(659, 133);
                endShape();
                
                rect(652, 123, 7, 9, 2);
                
                rect(647, 99, 13, 5, 3);
                
        //  blue bottle
            
            fill(157, 181, 196);
                
            beginShape();
                vertex(679, 130);
                vertex(676, 143);
                vertex(677, 153);
                vertex(684, 155);
                vertex(693, 154);
                vertex(695, 150);
                vertex(694, 112);
                vertex(684, 112);
                vertex(679, 131);
            endShape();
            
            fill(218, 198, 222);
                
            beginShape();
                vertex(682, 130);
                vertex(679, 148);
                vertex(685, 151);
                vertex(691, 150);
                vertex(691, 131);
                vertex(682, 131);
            endShape();
            
            // cap and logo 
                
                ellipse(689, 112, 16, 7);
                
                fill(217, 185, 214);
                
                ellipse(687.6, 123, 9, 6);
    
}

function mainWallLines () {
    
    // main wall lines
    
    stroke(170, 147, 173);
    
    line(32, 86, 31, 79);
    line(37, 1, 31, 65);
    
    line(49, 1, 48, 21);
    
    
    line(93, 187, 96, 104);
    line(89, 121, 90, 107);
    line(94, 47, 82, 107);
    
    line(101, 40, 132, -2);
    
    line(108, 76, 132, 37);
    line(143, 29, 137, 33);
    
    line(176, 16, 190, 4);
    line(190, 11, 200, 4);
    
    line(186, 23, 194, 20);
    
    line(263, 33, 239, 28);
    line(278, 40, 312, 77);
    line(289, 62, 317, 59);
    line(301, 49, 316, 69);
    
    line(277, -1, 292, 5);
    line(299, 12, 295, 10);
    line(305, 16, 310, 23);
    line(305, 9, 310, -1);
    line(316, 23, 313, 28);
    
    line(324, 59, 329, 56);
    line(336, 53, 335, 52);
    
    line(336, 60, 335, 63);
    line(323, 67, 331, 63);
    
    line(323, 76, 331, 75);
    line(323, 80, 328, 80);
    line(323, 85, 324, 85);
    
    line(318, 78, 326, 110);
    line(318, 97, 320, 96);
    
    
    line(357, 85, 354, 75);
    
    line(359, 45, 356, 36);
    line(357, 29, 356, 26);
    line(352, 7, 354, 12);
    line(368, 7, 365, 11);
    line(361, 23, 363, 20);
    
    line(501, 19, 514, 41);
    line(512, 30, 521, 44);
    line(519, 33, 526, 48);
    
    line(542, 90, 540, 87);
    
    line(577, 97, 574, 93);
    
    line(577, 80, 574, 74);
    line(581, 80, 579, 70);
    
    line(596, 12, 600, 17);
    
    line(648, 12, 646, 7);
    line(654, 12, 650, 7);
    
    line(696, 101, 693, 84);
    
    line(696, 203, 693, 177);
    line(689, 198, 686, 169);
    line(663, 198, 661, 183);
    
}

function lineNShadowWallNextToDoor () {
    
    // the wall next to door shadows

        stroke(0, 0, 0, 1);
        fill(0, 0, 0, 10);
        
        strokeWeight(7);
        
        beginShape();
            vertex(104, 107);
            vertex(130, 61);
            vertex(179, 32);
            vertex(209, 47);
            vertex(210, 60);
            vertex(197, 82);
            vertex(176, 101);
            vertex(189, 101);
            vertex(207, 84);
            vertex(218, 64);
            vertex(221, 64);
            vertex(221, 87);
            vertex(207, 101);
            vertex(215, 101);
            vertex(235, 69);
            vertex(239, 75);
            vertex(231, 102);
            vertex(234, 102);
            vertex(234, 109);
            vertex(230, 113);
            vertex(230, 190);
            vertex(237, 190);
            vertex(237, 172);
            vertex(240, 155);
            vertex(233, 122);
            vertex(246, 96);
            vertex(261, 90);
            vertex(274, 96);
            vertex(281, 113);
            vertex(281, 142);
            vertex(275, 160);
            vertex(275, 199);
            vertex(278, 199);
            vertex(293, 122);
            vertex(298, 122);
            vertex(301, 127);
            vertex(301, 202);
            vertex(312, 202);
            vertex(312, 133);
            vertex(296, 74);
            vertex(248, 34);
            vertex(189, 29);
            vertex(178, 28);
            vertex(136, 52);
        endShape();

    // wall next to door lines
    
        stroke(114, 105, 122);
        strokeWeight(1);
        
        line(122, 123, 120, 129);
        line(127, 119, 125, 125);
        
        line(139, 119, 136, 133);
        
        line(169, 89, 170, 86);
        line(176, 75, 173, 79);
        line(198, 51, 204, 47);
        line(213, 46, 222, 42);
        
        line(174, 98, 183, 89);
        line(222, 50, 200, 72);
        
        
        line(216, 89, 220, 86);
        line(222, 74, 220, 83);
        
        
        line(226, 100, 233, 93);
        line(247, 87, 243, 93);
        line(236, 100, 238, 96);
        
        
        line(273, 53, 262, 61);
        line(278, 58, 270, 61);
        line(266, 46, 261, 48);
        
        
        line(297, 68, 284, 75);
        
        line(284, 111, 290, 96);
        line(277, 161, 280, 140);
        
        line(303, 155, 318, 152);
        line(303, 132, 318, 135);
        
        line(309, 110, 306, 113);
        
        line(303, 205, 318, 135);
        
        
        line(166, 190, 168, 187);
        line(168, 130, 168, 135);
        
        
        line(232, 190, 234, 182);
        line(234, 174, 235, 179);
        line(231, 150, 230, 133);
    
}

function shadowOfRimOfMainWall () {
    
    // the rim wall shadow
    
    noFill();
    stroke(0, 0, 0, 25);
    
    strokeWeight(7);
    
    beginShape();
        vertex(291, 267);
        vertex(316, 215);
        vertex(319, 133);
        vertex(300, 68);
        vertex(250, 31);
        vertex(187, 24);
    endShape();
    
}

function smoke (x, y, r, sc) {
    
    pushMatrix();
        
        translate(x, y);
        rotate(r);
        scale(sc);
        
            fill(255, 255, 255, 40);
            noStroke();
            
            ellipse(173 + sin(frameCount*1.5)*1, 170, 15, 15);
            ellipse(173 + sin(frameCount*1.5)*4, 160, 15, 15);
            ellipse(173 + sin(frameCount*1.5)*15, 150, 15, 15);
            ellipse(173 + sin(frameCount*1.5)*15, 140, 15, 15);
            ellipse(173 + sin(frameCount*1.5)*15, 130, 15, 15);
            ellipse(173 + sin(frameCount*1.5)*15, 120, 15, 15);
            ellipse(173 + sin(frameCount*1.5)*15, 110, 15, 15);
            ellipse(173 + sin(frameCount*1.5)*10, 100, 20, 20);
            ellipse(173 + sin(frameCount*1.5)*7, 90, 20, 20);
            ellipse(173 + sin(frameCount*1.5)*4, 80, 22, 22);
            ellipse(173 + sin(frameCount*2)*6, 70, 24, 24);
            ellipse(173 + sin(frameCount*2)*9, 60, 26, 26);
            ellipse(173 + sin(frameCount*2)*6, 50, 28, 28);
            ellipse(173 + sin(frameCount*2)*10, 40, 30, 30);
            ellipse(173 + sin(frameCount*2)*15, 30, 30, 30);
            ellipse(173 + sin(frameCount*2)*20, 20, 32, 32);
            ellipse(172 + sin(frameCount*2)*26, 10, 30, 30);
            ellipse(173 + sin(frameCount*2)*30, 5, 34, 34);
            ellipse(173 + sin(frameCount*2)*25, -10, 34, 34);
            ellipse(173 + sin(frameCount*2)*20, -20, 36, 36);
            ellipse(173 + sin(frameCount*2)*15, -30, 36, 36);
            ellipse(173 + sin(frameCount*2)*10, -40, 38, 38);
            ellipse(173 + sin(frameCount*1.7)*5, -50, 38, 38);
            ellipse(173 + sin(frameCount*1.7)*7, -60, 40, 40);
            ellipse(173 + sin(frameCount*1.5)*13, -70, 40, 40);
            ellipse(173 + sin(frameCount*1.5)*20, -80, 42, 42);
            ellipse(173 + sin(frameCount*1.5)*30, -90, 42, 42);
            ellipse(173 + sin(frameCount*1.5)*40, -100, 44, 44);
            ellipse(173 + sin(frameCount*1.5)*45, -110, 46, 46);
            ellipse(173 + sin(frameCount*1.5)*45, -120, 46, 46);
            ellipse(173 + sin(frameCount*1.5)*50, -130, 48, 48);
            ellipse(173 + sin(frameCount*1.5)*40, -140, 50, 50);
            ellipse(173 + sin(frameCount*1.5)*30, -150, 52, 52);
            ellipse(173 + sin(frameCount*1.5)*20, -160, 52, 52);
            ellipse(173 + sin(frameCount*1.6)*14, -170, 54, 54);
            ellipse(173 + sin(frameCount*1.6)*23, -180, 54, 54);
            ellipse(173 + sin(frameCount*1.6)*28, -190, 54, 54);
            ellipse(173 + sin(frameCount*1.6)*40, -200, 54, 54);
            ellipse(173 + sin(frameCount*1.6)*50, -210, 54, 54);
            ellipse(173 + sin(frameCount*1.6)*50, -220, 54, 54);
            
    popMatrix();
    
}

function garlic (x, y, r) {
    
    pushMatrix();
        
        translate(x, y);
        rotate(r);
        
        fill(232, 227, 227);
        
        beginShape();
            vertex(91, 39);
            vertex(98, 36);
            vertex(103, 30);
            vertex(101, 24);
            vertex(92, 30);
            vertex(82, 31);
            vertex(77, 28);
            vertex(72, 28);
            vertex(73, 33);
            vertex(81, 39);
        endShape();
        
        line(99, 31, 89, 36);
    
    popMatrix();
    
}
function redStuff (x, y, r) {
    
    pushMatrix();
        
        translate(x, y);
        rotate(r);
        
        fill(161, 82, 82);
        
        beginShape();
            vertex(82, 12);
            vertex(94, 15);
            vertex(92, 27);
            vertex(77, 29);
            vertex(70, 16);
            vertex(80, 18);
            vertex(81, 13);
        endShape();
        
        
        
    popMatrix();
    
}
function greenStuff (x, y, r) {
    
    pushMatrix();
        
        translate(x, y);
        rotate(r);
        
        fill(126, 186, 109);
        
        ellipse(123, 123, 23, 14);
        
    popMatrix();
    
}
function lightPurpleStuff (x, y, r) {
    
    pushMatrix();
        
        translate(x, y);
        rotate(r);
        
        fill(156, 142, 163);
        
        beginShape();
            vertex(173, 44);
            vertex(185, 44);
            vertex(194, 40);
            vertex(204, 42);
            vertex(196, 53);
            vertex(178, 55);
            vertex(165, 50);
            vertex(171, 44);
        endShape();
        
        fill(153, 137, 161);
        
        beginShape();
            vertex(173, 53);
            vertex(185, 54);
            vertex(194, 54);
            vertex(204, 41);
            vertex(201, 54);
            vertex(191, 58);
            vertex(171, 57);
            vertex(167, 50);
        endShape();
        
        point(186, 49);
        point(193, 46);
        
    popMatrix();
    
}
function orangeStuff (x, y, r) {
    
    pushMatrix();
        
        translate(x, y);
        rotate(r);
        
        fill(191, 130, 46);
        
        beginShape();
            vertex(12, 76);
            vertex(11, 64);
            vertex(15, 62);
            vertex(20, 63);
            vertex(20, 70);
            vertex(23, 76);
            vertex(19, 78);
            vertex(13, 77);
        endShape();
        
    popMatrix();
    
}
function food () {
    
    lightPurpleStuff(155, 389, -92);
    redStuff(156, 183, 0);
    garlic(176, 114, 43);
    garlic(112, 194, -13);
    orangeStuff(184, 209, -76);
    redStuff(183, 199, 0);
    lightPurpleStuff(44, 165, 0);
    greenStuff(90, 157, -22);
    garlic(146, 218, -9);
    orangeStuff(161, 228, -76);
    orangeStuff(146, 243, -89);
    garlic(123, 269, -69);
    greenStuff(45, 312, -79);
    greenStuff(132, 378, -122);
    lightPurpleStuff(-21, 211, -14);
    lightPurpleStuff(25, 94, 31);
    garlic(155, 125, 67);
    redStuff(105, 211, 0);
    redStuff(121, 204, 0);
    orangeStuff(163, 153, 0);
    greenStuff(57, 119, 0);
    orangeStuff(142, 298, -139);
    garlic(119, 206, 0);
    
}

function wok (x, y, sc) {
    
    pushMatrix();
        
        translate(x, y);
        scale(sc);
        
        stroke(84, 84, 84);
        
        // base
        
        fill(171, 162, 162);
        
        beginShape();
            vertex(208, 155);
            vertex(238, 159);
            vertex(257, 166);
            vertex(277, 179);
            vertex(285, 192);
            vertex(287, 201);
            vertex(283, 226);
            vertex(257, 263);
            vertex(232, 274);
            vertex(167, 274);
            vertex(152, 262);
            vertex(126, 233);
            vertex(113, 207);
            vertex(113, 192);
            vertex(123, 178);
            vertex(141, 165);
            vertex(174, 156);
            vertex(207, 155);
        endShape();
        
        // top of wok
        
        fill(133, 133, 133);
        
        ellipse(200, 200, 163, 84);
        
        // food
        
        food();
        
        // vertex to overlap food 
        
        noStroke();
        fill(171, 162, 162);
        
        beginShape();
            vertex(216, 243);
            vertex(238, 238);
            vertex(257, 231);
            vertex(277, 217);
            vertex(285, 192);
            vertex(286, 201);
            vertex(282, 226);
            vertex(257, 262);
            vertex(232, 273);
            vertex(167, 273);
            vertex(153, 262);
            vertex(127, 233);
            vertex(114, 207);
            vertex(113, 192);
            vertex(123, 216);
            vertex(141, 230);
            vertex(174, 240);
            vertex(207, 243);
        endShape();
        
        // handle
        
        fill(171, 162, 162);
        stroke(84, 84, 84);
        
        beginShape();
            vertex(257, 165);
            vertex(327, 120);
            vertex(353, 95);
            vertex(366, 113);
            vertex(317, 150);
            vertex(287, 163);
            vertex(268, 171);
        endShape();
        
        // shadow of handle
        
        fill(153, 142, 142);
        
        beginShape();
            vertex(268, 173);
            vertex(327, 144);
            vertex(359, 124);
            vertex(366, 115);
            vertex(317, 144);
            vertex(287, 159);
            vertex(265, 170);
        endShape();
        
        // small details
        
        point(234, 187);
        point(254, 187);
        point(264, 199);
        point(151, 199);
    
    popMatrix();
    
}

function pot (x, y, sc) {

    pushMatrix();
    
        translate(x, y);
        scale(sc);
        
        // base of pot
        
        fill(173, 171, 171);
        
        beginShape();
            vertex(186, 148);
            vertex(196, 148);
            vertex(208, 149);
            vertex(235, 156);
            vertex(244, 163);
            vertex(251, 174);
            vertex(251, 189);
            vertex(249, 253);
            vertex(132, 255);
            vertex(130, 171);
            vertex(131, 168);
            vertex(141, 160);
            vertex(157, 153);
            vertex(171, 150);
            vertex(185, 148);
        endShape();
        
        // inside of pot
        
        fill(135, 132, 135);
        stroke(84, 82, 82);
        
        ellipse(190, 176, 114, 48);
        
        // broth
        
        fill(125, 90, 61);
        
        ellipse(190, 181, 110, 35);
        
        noStroke();
        
        fill(112, 77, 48);
        
        ellipse(199, 179, 66, 23);
        
        // white food
        
        stroke(87, 86, 86);
        fill(230, 225, 229);
        
        quad(211, 168, 213, 176, 199, 178, 190, 171);
        triangle(194, 188, 191, 179, 185, 187);
        triangle(176, 188, 184, 177, 189, 187);
        quad(164, 168, 155, 171, 166, 174, 174, 171);
        quad(155, 170, 151, 173, 157, 176, 163, 171);
        quad(174, 199, 189, 200, 188, 196, 172, 194);
        
        // orange food
        
        fill(227, 175, 123);
        
        triangle(200, 169, 184, 167, 191, 159);
        triangle(230, 179, 235, 172, 241, 181);
        quad(192, 183, 204, 182, 212, 187, 193, 189);
        
        // green food
        
        fill(113, 191, 70);
        
        triangle(241, 188, 229, 188, 225, 195);
        triangle(223, 173, 225, 178, 221, 176);
        triangle(186, 173, 180, 172, 184, 175);
        quad(175, 200, 168, 194, 156, 189, 148, 192);
        
        
        // overlapping so the food does not overlap the circle
        
        noStroke();
        fill(173, 171, 171);
        
        beginShape();
            vertex(186, 209);
            vertex(196, 209);
            vertex(208, 208);
            vertex(235, 199);
            vertex(244, 189);
            vertex(251, 174);
            vertex(251, 189);
            vertex(249, 253);
            vertex(132, 255);
            vertex(130, 171);
            vertex(131, 178);
            vertex(141, 195);
            vertex(157, 203);
            vertex(171, 207);
            vertex(185, 209);
        endShape();
        
        // bottom handle
        
        pushMatrix();
        
        translate(4, -7);
        
        fill(145, 143, 145);
        stroke(66, 66, 66);
        
        beginShape();
            vertex(235, 202);
            vertex(243, 207);
            vertex(238, 215);
            vertex(204, 226);
            vertex(196, 221);
            vertex(187, 213);
            vertex(196, 212);
            vertex(208, 217);
            vertex(220, 214);
            vertex(233, 209);
            vertex(229, 204);
            vertex(236, 201);
        endShape();
        
        triangle(229, 203, 227, 212, 232, 208);
        triangle(188, 214, 192, 224, 203, 226);
        
        popMatrix();
        
        // top handle
        
        beginShape();
            vertex(174, 149);
            vertex(168, 147);
            vertex(160, 146);
            vertex(148, 150);
            vertex(131, 160);
            vertex(132, 166);
            vertex(153, 154);
            vertex(175, 149);
        endShape();
    
    popMatrix();

}

function crockPot (x, y, sc) {
    
    pushMatrix();
        
        translate(x, y);
        scale(sc);
        
        stroke(84, 84, 84);
        
        fill(118, 207, 194);
        
        beginShape();
            vertex(147, 171);
            vertex(133, 178);
            vertex(126, 186);
            vertex(127, 249);
            vertex(274, 246);
            vertex(273, 194);
            vertex(269, 185);
            vertex(255, 173);
        endShape();
        
        fill(84, 191, 180);
        
        ellipse(199, 183, 123, 43);
        
        noFill();
        
        arc(200, 182, 159, 69, 23, 158);
        
        // food
        
        stroke(128, 128, 128);
        fill(201, 195, 195);
        
        ellipse(200, 187, 117, 40);
        
        noFill();
        
        arc(150, 188, 17, 12, -153, -20);
        arc(159, 182, 26, 25, -176, -67);
        arc(166, 195, 24, 26, -153, -42);
        arc(177, 200, 24, 30, -153, -29);
        arc(185, 206, 26, 26, -125, -51);
        arc(200, 206, 26, 26, -148, -51);
        arc(216, 210, 26, 30, -125, -37);
        arc(235, 203, 26, 30, -145, -65);
        arc(252, 199, 26, 30, -145, -65);
        arc(248, 190, 26, 30, -130, -40);
        arc(232, 185, 26, 30, -117, -40);
        arc(216, 184, 26, 30, -147, -31);
        arc(197, 179, 21, 14, -120, 72);
        arc(189, 179, 21, 22, -120, -30);
        arc(198, 196, 21, 22, -120, -30);
        arc(189, 189, 21, 22, -152, -21);
        arc(162, 198, 18, 15, -182, -61);

        line(162, 183, 168, 179);
        line(201, 202, 196, 204);
        line(241, 196, 247, 192);
        line(188, 169, 189, 171);
        line(205, 185, 213, 183);
        line(238, 181, 234, 183);
        line(225, 171, 230, 172);
        line(221, 192, 230, 187);

        
        pushMatrix();
            
            translate(0, 6);
            
            stroke(84, 80, 80);
            fill(101, 128, 125);
            
            beginShape();
                vertex(165, 167);
                vertex(180, 172);
                vertex(185, 159);
                vertex(199, 151);
                vertex(212, 159);
                vertex(225, 161);
                vertex(208, 150);
                vertex(195, 147);
                vertex(183, 148);
                vertex(172, 153);
                vertex(165, 166);
            endShape();
            
            line(217, 156, 200, 151);
            
            ellipse(173, 163, 4, 4);
        
        popMatrix();
        
        
        fill(105, 105, 105);
        
        beginShape();
            vertex(221, 213);
            vertex(241, 208);
            vertex(239, 215);
            vertex(206, 220);
            vertex(204, 220);
            vertex(201, 216);
            vertex(206, 214);
            vertex(225, 213);
        endShape();
        
        line(212, 219, 211, 214);
        line(224, 217, 223, 213);
        line(234, 215, 233, 211);
        

    popMatrix();
    
}

function dumplings (x, y, sc) {

    pushMatrix();
        
        translate(x, y);
        scale(sc);
        
        // dumpling base
        
        fill(245, 244, 247);
        stroke(223, 220, 227);
        
        beginShape();
            vertex(162, 176);
            vertex(164, 169);
            vertex(169, 173);
            vertex(169, 179);
            vertex(172, 169);
            vertex(177, 173);
            vertex(178, 179);
            vertex(180, 173);
            vertex(185, 174);
            vertex(188, 180);
            vertex(199, 188);
            vertex(202, 201);
            vertex(194, 212);
            vertex(183, 217);
            vertex(157, 216);
            vertex(144, 201);
            vertex(147, 188);
            vertex(158, 181);
            vertex(160, 175);
        endShape();
        
        // details on dumpling
        
        noFill();
        
        arc(184, 198, 26, 28, -77, 73);
        line(177, 182, 173, 187);
        line(166, 180, 160, 187);
        arc(168, 198, 26, 28, -235, -141);
        arc(168, 204, 26, 28, -377, -329);
        
    popMatrix();

}

function boardWithDumplings () {
    
    fill(166, 147, 120);
    
    quad(45, 493, 152, 473, 209, 522, 53, 502);
    quad(45, 493, 44, 497, 73, 522, 53, 502);
    
    dumplings(71, 403, 0.44);
    dumplings(34, 410, 0.44);
    dumplings(-3, 417, 0.44);
    
    smoke(-96, 459, -41, 1);
    
}

function dumplingCountertop () {
    
    // countertop
    
    fill(204, 176, 157);
    
    quad(369, 506, 13, 503, 13, 489, 277, 442);
    
    line(30, 507, 13, 488);
    
    boardWithDumplings();
    
    crockPot(111, 342, 0.71);
    
}

function platesAndSinkSection () {
    
    // plates and sink section
        
        // countertop
            
            fill(242, 239, 230);
            
            quad(543, 233, 627, 223, 724, 272, 623, 288);
            fill(230, 219, 184);
            
            quad(543, 233, 543, 243, 582, 269, 583, 261);
            quad(624, 288, 624, 296, 582, 269, 583, 261);
            fill(214, 209, 195);
            
            quad(627, 223, 705, 264, 715, 252, 629, 211);
            fill(230, 219, 184);
            
            quad(636, 212, 705, 245, 715, 252, 629, 211);
            
            pushMatrix();
                
                rotate(4);
                
                // 1st pile of plates
                
                    fill(134, 164, 194);
                    
                    ellipse(603, 190, 60, 20);
                    
                    
                    fill(166, 118, 118);
                    
                    ellipse(604, 186, 60, 18);
                    
                    
                    fill(228, 229, 237);
                    
                    ellipse(601, 184, 60, 14);
                    
                    fill(217, 218, 224);
                    
                    ellipse(597, 183.9, 35, 6);
                    
                    
                    fill(228, 229, 237);
                    
                    ellipse(612, 179, 60, 14);
                    
                    fill(217, 218, 224);
                    
                    ellipse(610, 178.7, 35, 6);
                    
                    
                // 2nd pile of plates
                
                    fill(166, 118, 118);
                    
                    ellipse(642, 196, 60, 20);
                    
                    
                    fill(228, 229, 237);
                    
                    ellipse(646, 193, 60, 20);
                    
                    
                    fill(134, 164, 194);
                    
                    ellipse(642, 190, 60, 20);
                    
                    
                    fill(228, 229, 237);
                    
                    ellipse(643, 187, 60, 20);
                    
                    
                    fill(134, 164, 194);
                    
                    ellipse(641, 183, 60, 20);
                    ellipse(641, 179, 60, 20);
                    
                    
                    fill(228, 229, 237);
                    
                    ellipse(643, 175, 60, 20);
                    ellipse(641, 171, 60, 20);
                    ellipse(641, 167, 60, 20);
                    
                    
                    fill(217, 218, 224);
                    
                    ellipse(641, 166.3, 35, 12);
                    
            popMatrix();
            
        // countertop doors
            
            fill(168, 153, 132);
            
            triangle(546, 245, 623, 295, 543, 335);
            
            fill(147, 161, 134);
            
            triangle(581, 276, 616, 299, 580, 317);
            quad(581, 276, 580, 316, 551, 331, 552, 257);
            
        // sink
            
            fill(176, 174, 174);
            
            beginShape();
                vertex(609, 260);
                vertex(633, 258);
                vertex(675, 255);
                vertex(698, 266);
                vertex(677, 274);
                vertex(632, 281);
                vertex(621, 275);
                vertex(612, 267);
                vertex(608, 261);
            endShape();
            
            beginShape();
                vertex(615, 265);
                vertex(633, 263);
                vertex(675, 258);
                vertex(690, 266);
                vertex(677, 270);
                vertex(632, 277);
                vertex(628, 275);
                vertex(618, 267);
            endShape();
            
            // faucet
            
                fill(199, 197, 197);
                
                beginShape();
                    vertex(683, 260);
                    vertex(682, 245);
                    vertex(675, 233);
                    vertex(665, 233);
                    vertex(664, 224);
                    vertex(677, 223);
                    vertex(687, 232);
                    vertex(692, 250);
                    vertex(691, 263);
                endShape();
                
                fill(171, 168, 168);
                
                pushMatrix();
                    
                    rotate(-18);
                    
                    rect(560, 440, 10, 15, 5);
                    
                    ellipse(565, 443, 10, 7);
                    
                popMatrix();
                
                pushMatrix();
                    
                    rotate(25);
                    
                    rect(736, -66, 10, 15, 5);
                    
                    ellipse(740, -64, 10, 7);
                    
                popMatrix();
                
                fill(184, 184, 184);
                
                pushMatrix();
                    
                    rotate(65);
                    
                    rect(484, -519, 11, 15, 5);
                    
                    ellipse(490, -505, 12, 5);
                    
                popMatrix();
    
}

function toasterCountertop () {
    
    // toaster countertop
        
        fill(232, 206, 160);
        
        beginShape();
            vertex(624, 290);
            vertex(625, 293);
            vertex(543, 329);
            vertex(495, 345);
            vertex(707, 446);
            vertex(711, 276);
        endShape();
        
        fill(143, 123, 87);
        
        quad(496, 344, 707, 445, 703, 475, 497, 385);
        
        // pink box thing
            
            fill(212, 108, 169);
            
            quad(662, 304, 659, 267, 701, 263, 703, 307);
            fill(181, 103, 150);
            
            quad(671, 254, 659, 267, 701, 270, 703, 255);
            
            fill(212, 108, 169);
            
            quad(646, 260, 659, 267, 701, 270, 703, 261);
            // logo thing
            
            fill(242, 221, 172);
            
            quad(676, 271, 698, 288, 687, 302, 665, 283);
            
            line(687, 297, 694, 288);
            line(677, 275, 689, 284);
            
            fill(181, 174, 174);
            
            ellipse(666, 300, 4, 4);
            
            strokeWeight(3);
            noFill();
            
            beginShape();
                vertex(669, 284);
                vertex(675, 280);
                vertex(679, 281);
                vertex(675, 286);
                vertex(677, 291);
                vertex(686, 286);
                vertex(688, 287);
                vertex(685, 296);
                vertex(685, 296);
                vertex(689, 295);
            endShape();
            
        // ketchup bottle
            
            strokeWeight(1);
            
            fill(176, 65, 98);
            
            beginShape();
                vertex(664, 409);
                vertex(681, 413);
                vertex(697, 409);
                vertex(699, 403);
                vertex(689, 372);
                vertex(694, 351);
                vertex(685, 339);
                vertex(677, 338);
                vertex(669, 350);
                vertex(673, 368);
                vertex(666, 394);
                vertex(663, 407);
            endShape();
            
            // cap
            
                fill(42, 166, 114);
                
                quad(686, 340, 687, 334, 673, 333, 675, 340);
                ellipse(680, 333, 13, 5);
                ellipse(680, 331, 13, 4);
                
            // logo
                
                fill(237, 230, 230);
                
                beginShape();
                    vertex(673, 371);
                    vertex(676, 370);
                    vertex(682, 370);
                    vertex(687, 377);
                    vertex(690, 377);
                    vertex(697, 398);
                    vertex(688, 399);
                    vertex(685, 405);
                    vertex(673, 406);
                    vertex(667, 398);
                    vertex(665, 397);
                endShape();
                
                fill(111, 176, 191);
                
                beginShape();
                    vertex(673, 374);
                    vertex(681, 374);
                    vertex(686, 380);
                    vertex(691, 380);
                    vertex(696, 394);
                    vertex(697, 394);
                    vertex(688, 395);
                    vertex(684, 401);
                    vertex(675, 402);
                    vertex(669, 395);
                    vertex(666, 395);
                    vertex(671, 374);
                endShape();
                
                stroke(222, 161, 47);
                strokeWeight(2.6);
                
                line(672, 381, 679, 381);
                line(672, 386, 682, 387);
                
            // streaks on bottle
                
                strokeWeight(1);
                noFill();
                
                stroke(56, 54, 54);
                
                arc(682, 347, 26, 12, 47, 146);
                arc(682, 352, 24, 12, 47, 146);
                arc(682, 356, 20, 12, 47, 146);
                arc(682, 360, 23, 12, 47, 146);
                
        // toaster
            
            fill(168, 170, 181);
            
            beginShape();
                vertex(668, 376);
                vertex(668, 315);
                vertex(609, 297);
                vertex(564, 307);
                vertex(564, 364);
                vertex(620, 396);
                vertex(668, 377);
            endShape();
            
            line(622, 389, 621, 330);
            line(661, 317, 627, 330);
            line(569, 310, 615, 330);
            
            
            fill(119, 119, 120);
            
            beginShape();
                vertex(670, 373);
                vertex(668, 370);
                vertex(622, 390);
                vertex(563, 357);
                vertex(562, 360);
                vertex(564, 364);
                vertex(622, 396);
                vertex(671, 375);
            endShape();
            
            fill(115, 113, 115);
            
            quad(618, 325, 577, 308, 586, 306, 630, 322);
            quad(653, 315, 610, 301, 599, 303, 643, 318);
            
            // garlic
            
            fill(237, 237, 237);
            stroke(207, 207, 207);
            
            beginShape();
                vertex(541, 356);
                vertex(556, 356);
                vertex(561, 353);
                vertex(558, 341);
                vertex(555, 341);
                vertex(552, 329);
                vertex(555, 327);
                vertex(551, 327);
                vertex(550, 337);
                vertex(540, 339);
                vertex(536, 348);
            endShape();
            
            line(543, 342, 549, 339);
            line(542, 350, 543, 343);
            
            line(549, 345, 550, 339);
            line(547, 355, 546, 343);
            
            line(551, 352, 553, 341);
            line(555, 353, 556, 343);
            
            beginShape();
                vertex(528, 343);
                vertex(522, 342);
                vertex(524, 346);
                vertex(532, 347);
                vertex(536, 339);
            endShape();
            
            stroke(64, 63, 64);
            
            ellipse(516, 342, 1, 1);
            ellipse(536, 336, 1, 1);
            ellipse(561, 341, 1, 1);
            
            // smoke for toaster
            
            smoke(588, 78, 31, 1);
    
}

function stoveSection () {
    
    // stove
        
        stroke(99, 99, 99);
        fill(214, 213, 222);
        
        quad(564, 377, 502, 391, 689, 500, 701, 442);
        quad(281, 436, 494, 387, 689, 500, 372, 502);   
        fill(187, 186, 194);
        
        quad(283, 436, 277, 442, 362, 503, 372, 502);

        fill(203, 191, 207);
        
        triangle(700, 504, 688, 498, 700, 443);
        
        // empty stove burner
            
            pushMatrix();
                
                translate(2, -3);
                
                fill(207, 207, 207);
                
                beginShape();
                    vertex(389, 469);
                    vertex(407, 460);
                    vertex(412, 453);
                    vertex(392, 435);
                    vertex(381, 431);
                    vertex(359, 433);
                    vertex(341, 440);
                    vertex(341, 450);
                    vertex(361, 469);
                    vertex(372, 470);
                    vertex(392, 468);
                endShape(); 
                
                
                fill(227, 227, 227);
                
                beginShape();
                    vertex(391, 464);
                    vertex(400, 459);
                    vertex(405, 453);
                    vertex(392, 441);
                    vertex(381, 435);
                    vertex(359, 437);
                    vertex(347, 443);
                    vertex(347, 450);
                    vertex(363, 465);
                    vertex(386, 465);
                    vertex(392, 464);
                endShape(); 
                
            popMatrix();
            
        // square white clay pan thing
            
            pushMatrix();
            
            translate(308, 232);
        
            // stove burner
            
            fill(125, 123, 123);
            
            ellipse(141, 194, 26, 23);
            
            // white square pan
            
            fill(207, 207, 207);
            stroke(181, 181, 181);
            
            quad(111, 180, 184, 163, 239, 200, 163, 219);
            
            fill(232, 232, 232);
            
            quad(162, 198, 244, 179, 239, 200, 163, 219);
            quad(111, 179, 184, 163, 183, 145, 106, 160);
            
            fill(247, 244, 247);
            
            quad(183, 146, 185, 163, 217, 185, 244, 180);
            
            quad(106, 159, 112, 180, 163, 219, 163, 198);
            
            noStroke();
            
            fill(255, 255, 255);
            
            quad(183, 147, 185, 151, 237, 180, 244, 180);
            quad(106, 160, 182, 147, 183, 149, 114, 162);
            quad(163, 199, 244, 181, 242, 184, 163, 202);
            
            fill(199, 193, 193);
            
            beginShape();
                vertex(209, 160);
                vertex(231, 173);
                vertex(288, 164);
                vertex(293, 157);
                vertex(275, 151);
            endShape();
            
            fill(237, 234, 234);
            
            beginShape();
                vertex(209, 160);
                vertex(225, 170);
                vertex(288, 159);
                vertex(292, 158);
                vertex(292, 153);
                vertex(285, 151);
                vertex(275, 151);
            endShape();
            
            fill(207, 207, 207);
            
            ellipse(280, 156, 10, 4);
            
            // meat
            
            stroke(84, 81, 81);
            
            fill(176, 134, 134);
            
            beginShape();
                vertex(203, 169);
                vertex(183, 156);
                vertex(159, 159);
                vertex(157, 170);
                vertex(173, 182);
                vertex(201, 177);
                vertex(203, 169);
            endShape();
            
            beginShape();
                vertex(213, 186);
                vertex(175, 195);
                vertex(174, 187);
                vertex(209, 182);
                vertex(216, 185);
            endShape();
            
            beginShape();
                vertex(166, 197);
                vertex(166, 190);
                vertex(146, 176);
                vertex(137, 178);
                vertex(164, 197);
            endShape();
            
            line(174, 179, 175, 171);
            line(198, 169, 179, 171);
            line(162, 161, 174, 169);
            
            line(180, 162, 178, 165);
            line(186, 162, 186, 163);
            
            
            line(185, 193, 180, 190);
            
            line(196, 189, 193, 188);
            line(202, 188, 200, 187);
            
            
            line(162, 190, 156, 190);
            
            line(145, 184, 152, 186);
            
            smoke(0 + sin(frameCount*2)*5, 0 + sin(frameCount*2)*10, 0, 1);
            
            wok(118, 74, 0.8);
            
            pot(-25, 69, 0.95);
            
    popMatrix();
    
}

function iceBear (x, y, r, sc) {
        
    pushMatrix();
        
        translate(x, y);
        rotate(r);
        scale(sc);
        
        fill(252, 252, 252);
        stroke(0);
        
        // head
            
            beginShape();
                curveVertex(226, 403);
                curveVertex(290, 184);
                curveVertex(260, 88);
                curveVertex(165, 84);
                curveVertex(125, 185);
                curveVertex(138, 418);
            endShape();
            
        // neck
            
            noStroke();
            ellipse(207, 198, 167, 123);
            
            stroke(0);
        
        // ears
            
            arc(186, 94, 25, 25, -216, 43);
            arc(268, 98, 25, 25, -180, 67);
            
        // nose
            
            arc(229, 180, 52, 48, -111, 42);
            
            fill(0);
            ellipse(233, 166, 20, 8);
        
        // eyes
        
            ellipse(197, 150, 5, 5);
            ellipse(251, 152, 5, 5);
        
        // sweat
        
            fill(227, 249, 255);
            stroke(167, 228, 242);
            
            arc(165, 143, 5, 18, -14, 198);
            arc(155, 163, 5, 18, -14, 177);
            arc(165, 173, 5, 18, -7, 177);
        
        // body
        
            fill(252, 252, 252);
            stroke(0);
            
            arc(215, 308, 241, 375, 173, 221);
        
        // apron base
            
            fill(211, 247, 210);
            
            beginShape();
                vertex(256, 219);
                vertex(187, 220);
                vertex(137, 245);
                vertex(130, 273);
                vertex(127, 340);
                vertex(266, 337);
            endShape();
            
            noStroke();
            fill(255);
            
            ellipse(143, 234, 30, 24);
            
            fill(211, 247, 210);
            
            ellipse(153, 241, 30, 24);
            
            noFill();
            
            stroke(0);
            
            line(137, 248, 140, 239);
            
            noStroke();
            fill(255);
            
        // filling the bowl to be white
        
        ellipse(229, 269, 109, 73);
        ellipse(229, 246, 109, 73);
        ellipse(229, 266, 109, 73);
        
        stroke(0);
        
        // bowl
        
            noFill();
            
            arc(223, 246, 109, 126, -23, 160);
            arc(258, 342, 223, 246, -141, -82);
            bezier(270, 223, 225, 261, 186, 258, 176, 265);
            
            // food
            
                fill(171, 44, 44);
                
                beginShape();
                    vertex(267, 225);
                    vertex(257, 233);
                    vertex(230, 249);
                    vertex(194, 260);
                    vertex(180, 263);
                    vertex(185, 259);
                    vertex(194, 254);
                    vertex(197, 251);
                    vertex(205, 249);
                    vertex(212, 244);
                    vertex(220, 241);
                    vertex(229, 236);
                    vertex(235, 235);
                    vertex(247, 231);
                    vertex(254, 230);
                    vertex(263, 226);
                endShape();
                
                fill(0);
                
                pushMatrix();
                    
                    rotate(-25);
                    translate(188, -398);
                    
                    rect(move + -118, 715, 11, 0.2);
                    rect(move2 + -151, 715, 11, 0.2);
                    rect(move3 + -157, 715, 11, 0.2);
                    rect(move4 + -67, 712, 11, 0.2);
                    rect(move5 + -67, 712, 11, 0.2);
                    rect(move6 + -67, 712, 11, 0.2);
                    
                popMatrix();
            
            // blocking the rects showing outside of bowl
            
                noStroke();
                fill(211, 247, 210);
                
                ellipse(174, 246, 20, 20);
                ellipse(156, 282, 43, 50);
                
                fill(255);
                
                ellipse(184, 269, 26, 13);
                ellipse(200, 266, 26, 13);
                
                stroke(0);
                
                
                
        // extra bowl stuff
            
            noFill();
            arc(223, 246, 109, 126, -23, 164);
            
        // right arm
            
            fill(252, 252, 252);
            
            bezier(291, 184, 360, 260, 256, 305, 256, 301);
            bezier(279, 230, 202, 269, 245, 299, 256, 301);
            
            arc(237, 265, 29, 29, 44, 99);
            arc(248, 280, 29, 29, 44, 99);
            
        // spoon
        
            fill(161, 115, 52);
            
            pushMatrix();
                
                rotate(-21);
                
                rect(114 + sin(frameCount*6)*17, 229 + sin(frameCount*4)*1.5, 9, 80);
                
                arc(119 + sin(frameCount*6)*17, 231 + sin(frameCount*4)*1.5, 9, 12, -182, 0);
                
        popMatrix();
        
        // apron strap
        
        fill(211, 247, 210);
            
            beginShape();
                vertex(121 + sin(frameCount*6)*-0.2, 190);
                vertex(140, 195);
                vertex(148, 189);
                vertex(127, 183);
                vertex(121 + sin(frameCount*6)*0.6, 189 + sin(frameCount*6)*1.5);
            endShape();
            
            beginShape();
                vertex(159 + sin(frameCount*7)*0.0, 205 + sin(frameCount*6)*2);
                vertex(141, 195);
                vertex(142, 194);
                vertex(147, 189);
                vertex(167 + sin(frameCount*6)*0.5, 201 + sin(frameCount*6)*1.5);
            endShape();
            
            beginShape();
                vertex(291, 185);
                vertex(276, 198);
                vertex(258, 219);
                vertex(269, 220);
                vertex(281, 205);
                vertex(296, 193);
            endShape();
            
            noStroke();
            
            ellipse(145, 193, 6, 6);
            ellipse(142, 192, 6, 6);
        
        // left arm
            
            pushMatrix();
                
                rotate(-21);
                
                stroke(0);
                fill(252, 252, 252);
                
                bezier(128 + sin(frameCount*6)*17, 271 + sin(frameCount*4)*1, 125 + sin(frameCount*6)*17, 249 + sin(frameCount*4)*1.5, 89 + sin(frameCount*6)*17, 237 + sin(frameCount*4)*1.5, 57 + sin(frameCount*6)*17, 249 + sin(frameCount*4)*1.5);
                
                bezier(128 + sin(frameCount*6)*17, 271 + sin(frameCount*4)*1, 135 + sin(frameCount*6)*17, 328 + sin(frameCount*4)*1.5, 45 + sin(frameCount*6)*17, 287 + sin(frameCount*4)*1.5, 48 + sin(frameCount*6)*17, 284 + sin(frameCount*5)*1.5);
                
                noStroke();
                
                ellipse(119 + sin(frameCount*6)*17, 269 + sin(frameCount*4)*1, 13, 13);
                
                stroke(0);
                
                arc(121 + sin(frameCount*6)*17, 263 + sin(frameCount*4)*1, 25, 12, 64, 136);
                arc(121 + sin(frameCount*6)*17, 278 + sin(frameCount*4)*1, 25, 12, 64, 136);
                bezier(52, 216, -14 + sin(frameCount*6)*17, 242 + sin(frameCount*4)*1.5, 42 + sin(frameCount*6)*17, 283 + sin(frameCount*4)*1.5, 47 + sin(frameCount*6)*17, 284 + sin(frameCount*4)*1.5);
                
                fill(255);
                noStroke();
                
                ellipse(73 + sin(frameCount*6)*17, 269, 50, 44);
                ellipse(67 + sin(frameCount*6)*17, 276 + sin(frameCount*4)*1, 50, 26);
                ellipse(69 + sin(frameCount*6)*17, 260 + sin(frameCount*4)*1, 50, 26);
                ellipse(84, 275, 35, 14);
                
            popMatrix();
            
            stroke(0);
        
        // apron strap extra
        
            fill(211, 247, 210);
            
            noStroke();
            
            ellipse(127, 188, 9, 7);
            
            stroke(0);
            
            line(130, 192, 121, 189);
            
    popMatrix();
    
}

function kitchenStuff () {
    
    platesAndSinkSection();

    toasterCountertop();
    
    stoveSection();
    
    dumplingCountertop();

}


draw = function() {

    {
    
    // floor
    
    background(207, 170, 170);
    
    // floor lines
    
    stroke(164, 144, 171);
    
    line(182, 418, 107, 422);
    line(-22, 418, 56, 422);
    
    line(451, 346, 463, 345);
    line(462, 326, 473, 326);
    
    line(107, 348, 124, 347);
    line(139, 337, 124, 339);
    
    line(133, 376, 169, 359);
    
    line(109, 218, 122, 221);
    
} // floor
    
    {
    
        walls();
        
} // walls
    
    {
    
    // the small projects shadows
        
        noStroke();
        fill(61, 59, 59, 25);
        
        ellipse(184, 383, 82, 32);
        
        ellipse(66, 375, 136, 50);
        
        ellipse(447, 154, 136, 50);
        
        ellipse(506, 287, 150, 65);
    
} // small programs shadow
    
    {
    
    // main wall shadow
        
        noStroke();
        fill(149, 115, 158, 20);
        
        rect(464, -30, 310, 322);
        rect(453, -30, 283, 322);
        rect(443, -30, 283, 322);
        rect(433, -30, 283, 322);
        rect(421, -30, 283, 322);
    
} // main wall shadow
    
    {
    
    // the small programs
    
        smallProjects();
    
} // small programs
    
    {
    
    shadowOfRimOfMainWall();
        
} // rim of main wall shadow
        
    { 
        
        lineNShadowWallNextToDoor();
        
} // shadow and lines for the wall next to door
        
    { 
        
        mainWallLines();
    
} // main wall lines
    
    {
        
        thingHangingOnWall();
        
} // thing against wall
    
    {
    
        iceBear(63, 64, 0.01 + sin(frameCount*6)*0.5, 1.19);
    
} // ice bear
    
    {
    
        kitchenStuff(); 
    
} // kitchen stuff
    
    {
    
    move = (move + 0.67) % 67;
    move2 = (move2 + 0.65) % 98;
    move3 = (move3 + 0.62) % 95;
    move4 = (move4 + -0.6) % 98;
    move5 = (move5 + -0.67) % 67;
    move6 = (move6 + -0.6) % 98;
    
    } // food in bowl moves

};

println("put ?width=700&height=500 at end of url if canvas is too small");


