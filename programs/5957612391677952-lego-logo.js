function Lego_Logo_Outline(x,y,s){
    pushMatrix();
        translate(x,y);
        scale(s);
        translate(-200,-200);
        stroke(0, 0, 0);
        strokeWeight(1);
        fill(255, 0, 0);
        rectMode(CENTER);
        rect(200,200,300,300);
        noFill();
        strokeWeight(2);
        ellipse(334,137,15,15);
        fill(0, 0, 0);
        textAlign(CENTER,CENTER);
        textFont(createFont("Arial Italic"),11);
        text("R",334,137);
        
        noStroke();
        fill(255, 208, 0);
        //Yello
        beginShape();
            vertex(144, 143);
            bezierVertex(144, 143, 122, 119, 93, 148);
            bezierVertex(69, 189, 65, 214, 64, 231);
            bezierVertex(62, 231, 66, 281, 124, 256);
            bezierVertex(147, 269, 164, 262, 178, 255);
            bezierVertex(210, 273, 234, 255, 241, 250);
            bezierVertex(255, 264, 294, 277, 322, 231);
            bezierVertex(339, 201, 338, 175, 339, 165);
            bezierVertex(332, 141, 308, 120, 266, 144);
            bezierVertex(245, 127, 221, 134, 203, 141);
            bezierVertex(180, 125, 155, 136, 148, 140);
        endShape(CLOSE);
        //black
        fill(0, 0, 0);
        beginShape();
            vertex(140, 157);
            bezierVertex(140, 157, 142, 138, 116, 142);
            bezierVertex(103, 144, 90, 159, 72, 218);
            bezierVertex(68, 245, 75, 254, 98, 255);
            bezierVertex(108, 256, 119, 252, 124, 246);
            bezierVertex(137, 259, 152, 256, 162, 254);
            bezierVertex(171, 250, 175, 249, 179, 245);
            bezierVertex(196, 266, 230, 254, 242, 238);
            bezierVertex(254, 265, 286, 256, 297, 250);
            bezierVertex(317, 236, 322, 208, 323, 208);
            bezierVertex(330, 194, 334, 170, 329, 158);
            bezierVertex(321, 147, 314, 139, 293, 142);
            bezierVertex(293, 142, 278, 141, 269, 152);
            bezierVertex(264, 161, 263, 153, 255, 145);
            bezierVertex(240, 141, 216, 137, 203, 152);
            bezierVertex(194, 137, 160, 136, 143, 153);
        endShape(CLOSE);
        
        //White text
        fill(255, 255, 255);
        beginShape();
            vertex(123, 150);
            bezierVertex(123, 150, 110, 146, 101, 167);
            bezierVertex(86, 195, 82, 213, 79, 226);
            bezierVertex(79, 226, 74, 251, 102, 247);
            bezierVertex(119, 245, 131, 228, 118, 221);
            bezierVertex(118, 221, 112, 219, 105, 221);
            bezierVertex(115, 197, 126, 177, 129, 167);
            bezierVertex(132, 155, 129, 153, 127, 151);
        endShape(CLOSE);
        
        
        beginShape();
            vertex(173, 150);
            bezierVertex(173, 150, 155, 148, 145, 165);
            bezierVertex(137, 184, 128, 202, 126, 218);
            bezierVertex(122, 246, 148, 254, 169, 242);
            bezierVertex(185, 228, 176, 213, 149, 221);
            bezierVertex(152, 216, 150, 213, 154, 207);
            bezierVertex(167, 210, 181, 208, 181, 190);
            bezierVertex(176, 182, 165, 185, 162, 186);
            bezierVertex(162, 186, 164, 179, 166, 174);
            bezierVertex(173, 174, 176, 174, 183, 174);
            bezierVertex(197, 172, 205, 151, 180, 150);
        endShape(CLOSE);
        
        
        beginShape();
            vertex(233, 170);
            bezierVertex(233, 170, 229, 167, 222, 172);
            bezierVertex(215, 184, 210, 197, 206, 211);
            bezierVertex(201, 222, 208, 232, 218, 220);
            bezierVertex(222, 217, 223, 213, 223, 210);
            bezierVertex(219, 209, 210, 206, 219, 195);
            bezierVertex(223, 188, 239, 187, 244, 193);
            bezierVertex(250, 197, 246, 214, 241, 223);
            bezierVertex(232, 239, 220, 252, 194, 246);
            bezierVertex(176, 237, 180, 221, 184, 201);
            bezierVertex(192, 182, 198, 167, 206, 160);
            bezierVertex(205, 161, 213, 151, 224, 151);
            bezierVertex(224, 151, 235, 148, 247, 152);
            bezierVertex(247, 152, 259, 155, 257, 166);
            bezierVertex(257, 174, 255, 180, 249, 184);
            bezierVertex(245, 185, 239, 186, 235, 184);
            bezierVertex(230, 182, 232, 176, 233, 173);
        endShape(CLOSE);
        
        
        beginShape();
            vertex(295, 170);
            bezierVertex(295, 170, 298, 159, 300, 150);
            bezierVertex(315, 150, 325, 158, 322, 179);
            bezierVertex(316, 206, 311, 220, 303, 230);
            bezierVertex(291, 250, 274, 247, 265, 247);
            bezierVertex(246, 240, 248, 224, 252, 207);
            bezierVertex(259, 178, 267, 165, 275, 157);
            bezierVertex(283, 152, 287, 151, 294, 150);
            bezierVertex(297, 150, 298, 150, 299, 150);
            bezierVertex(308, 156, 301, 164, 294, 171);
            bezierVertex(293, 165, 285, 181, 282, 189);
            bezierVertex(279, 199, 276, 206, 274, 214);
            bezierVertex(272, 221, 273, 228, 280, 224);
            bezierVertex(286, 221, 291, 205, 296, 191);
            bezierVertex(300, 181, 302, 170, 297, 170);
        endShape();
    popMatrix();
}

Lego_Logo_Outline(200,200,1);





