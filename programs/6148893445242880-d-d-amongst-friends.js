/** Yeah!  Third on the HL as off Thu Feb 10!!!
 * Index:
 * People Playing: Line 7
 * Message: Line 41
 * Code: Line 64


    People playing In Clockwise Order* (and the classes and                                         races I imagine they                                        would play):
    
    Tri  (DM, so he doesnt have a class, DUH!)
    
    Liam (Human Paladin.  Protector of the light, and                 guardian of the weak etc... Liams virtuous nature           fits this well)
    Character Name: Firthir Hillsbrad
    
    AFpants (Halfling Sorcerer, though she seems to only be             eating pizza, she actually has her character                makes jokes now and then!)
    Character Name: Demi Piper
    
    Bex (Drow Warlock.  The kind that eminate dark vibes.            and goth-iness)
    Character Name: Xavier Hellsbane
    
    Doughy (Half-Orc Barbarian.  If he is a smith, he must              like big hammers, so Barbarian fits him well!)
    Character Name: Gruggo
    
    Pudding** (Gnome Bard for sure.  Goofy, people loving,                 and more powerful than you would think!)
    Character Name: Abby Warbler
    
    PFP*** (Elven Ranger.  he seems like that kinda guy                who would charge in with two swords anime style)
    Character Name: In'ir Feather-Foot 
    
    
    
    *All people and characters in this program are entirely     fictional and any likeness or name resemblance is           entirely coincidental (;
    
    **I used your hair from a self protrait that you made.       Sorry I was too lazy to make it myself xD
    
    *** I stole your hair and glasses to make you xD
    
    
                        Message
                -----------------------
    Yay for me!  Grades are steadily rising, I finally got
    to DM some D&D!  I'm making friends IRL.  2021 was a
    mess, and 2022 started out rough.  But things are
    going well for me.  But I have by no means forgotten all
    my KA friends, so I made this graphic.  Yes I will be
    going inactive for the time being (maybe another two
    or three weeks?), but with my grades still rising I
    doubt I will be gone long. I'm glad I visited, and it
    was great seeing y'all after a two week break.
    
    I wish I could have put so many more people in this
    graphic.  Leafers1234, apex, M&M, Alpha Sierra,
    Cowboys Fan, etc. But I could only fit in 7 people ):
    I love all of my friends here.  You are in this graphic
    in spirit!  Once this graphic starts falling off the HL
    I'm outta here for a bit, but I'll still talk to y'all
    on this for the time being! (:
    
    
    
**/
pushMatrix();
translate(-48, -50);
scale(1.12);

{
    
    var papers = function() {
        pushMatrix();
        translate(0, 0);
        scale(1.0);
        
        fill(255, 255, 255);
        
        stroke(186, 186, 186);
        
        pushMatrix();
        rotate(-3);
        rect(129, 225, 50, 65);
        popMatrix();
        pushMatrix();
        rotate(-2);
        rect(138, 217, 50, 65);
        popMatrix();
        rect(150, 214, 50, 65);
        
        strokeWeight(2);
        line(156, 232, 166, 232);
        line(156, 236, 166, 236);
        line(156, 240, 166, 240);
        
        line(194, 240, 175, 240);
        line(194, 246, 175, 246);
        line(194, 252, 175, 252);
        line(194, 258, 175, 258);
        
        line(196, 267, 154, 267);
        line(196, 271, 154, 271);
        line(196, 275, 154, 275);
        
        rect(153, 217, 26, 8);
        rect(153, 244, 17, 19);
       
        
        popMatrix();
        
        
    
    
    };
    
    var pencils = function() {
        pushMatrix();
        translate(0, 0);
        scale(1.0);
        
        noStroke();
        
        fill(189, 70, 177);
        rect(10, 6, 4, 5, 1);
        
        fill(207, 204, 0);
        rect(10, 10, 4, 30);
        
        fill(176, 155, 99);
        triangle(12, 46, 14, 40, 10, 40);
        
        
        
        popMatrix();
    
    };
    
    var cups = function() {
        pushMatrix();
        translate(0, 0);
        scale(1.0);
        
        
        //shadow//
        
        pushMatrix();
        translate(130, 8);
        scale(1.0);
        rotate(57);
        
        fill(59, 59, 59, 150);
        
        
        noStroke();
        quad(71, 88, 61, 128, 42, 128, 33, 87);
        
        
       
        
        
       
        strokeWeight(2);
        ellipse(52, 89, 35, 20);
        
        
        
        
        popMatrix();
        
        
        
        fill(181, 0, 0);
        noStroke();
        quad(71, 88, 61, 128, 42, 128, 33, 87);
        
        fill(153, 0, 0);
        noStroke();
        quad(66, 106, 63, 118, 40, 118, 38, 106);
        
        fill(255, 255, 255);
        stroke(148, 148, 148);
        strokeWeight(2);
        ellipse(52, 89, 35, 20);
        
        fill(232, 232, 232);
        noStroke();
        beginShape();
        vertex(40, 84);
        bezierVertex(37, 80, 27, 99, 55, 98);
        endShape();
        
        fill(79, 53, 5);
        
        ellipse(52, 93, 28, 10);
        
        
        
        
        
        
        popMatrix();
    
    };
background(74, 74, 74);
//credit to my little bro Fade for helping me with this//
        noStroke();
        for (var i = 74; i > 6; i -= 1) {
            var gc = color(230, 255, 0);
            noStroke();
            fill(gc, 2);
            ellipse(300, 193, i * 10, i * 10);
            
        }
}//background and lighting//

{
    pushMatrix();
    translate(389, -33);
    scale(0.5);
    noStroke();
    
    //arms//
    
    fill(207, 206, 122);
    
     pushMatrix();
    translate(-615, -88);
    scale(2.8, 1.9);
    
    beginShape();
    vertex(328, 198);
    bezierVertex(281, 223, 310, 199, 259, 191);
    bezierVertex(280, 202, 280, 242, 333, 204);
    endShape();
    popMatrix();
    endShape();
    
    fill(207, 206, 122);
    
     pushMatrix();
    translate(794, -93);
    scale(-1, 1);
    scale(2.8, 1.9);
    
    beginShape();
    vertex(328, 198);
    bezierVertex(281, 223, 310, 199, 259, 191);
    bezierVertex(280, 202, 280, 242, 333, 204);
    endShape();
    popMatrix();
    endShape();
    
    //hand//
    
    pushMatrix();
    translate(-113, 378);
    scale(-1, 1);
    scale(1.2);
    rotate(95);
    
    fill(212, 204, 119);
    
    pushMatrix();
    translate(178, -5);
    scale(-1, 1);
    beginShape();
    vertex(229, 392);
    vertex(218, 387);
    vertex(207, 375);
    vertex(210, 353);
    vertex(228, 360);
    vertex(238, 385);
    endShape();
    popMatrix();
    
    
    
    //ltcd's stuff//
    
    pushMatrix();
    translate(-290, 156);
    scale(1, -1);
    scale(1.1);
    rotate(259);
    papers();
    popMatrix();
    
    
    
    
    
    //thumb//
    
    fill(212, 204, 119);
    
    pushMatrix();
    translate(178, -5);
    scale(-1, 1);
    beginShape();
    vertex(249, 366);
    vertex(234, 360);
    vertex(218, 362);
    vertex(222, 373);
    vertex(229, 366);
    vertex(240, 370);
    endShape();
    popMatrix();
    popMatrix();
    
    //neck//
    fill(217, 216, 143);
    noStroke();
    
    beginShape();
    vertex(134, 286);
    bezierVertex(108, 241, 36, 222, 107, 259);
    bezierVertex(87, 265, 20, 272, 42, 286);
    endShape();
    
    //head//
    
    fill(207, 206, 122);
    noStroke();
    
    beginShape();
    vertex(131, 194);
    bezierVertex(124, 297, 95, 275, 74, 283);
    bezierVertex(24, 199, 40, 182, 41, 190);
    endShape();
    
    //facial features//
    
    
    //nose//
    stroke(191, 183, 74);
    strokeWeight(4);
    noFill();
    
    beginShape();
    vertex(87, 221);
    bezierVertex(89, 237, 70, 244, 87, 251);
    endShape();
    
    //eyes//
    
    fill(255, 255, 255);
    stroke(0, 0, 0);
    strokeWeight(1);
    
   pushMatrix();
    translate(2, 449);
    scale(1, -1);
    beginShape();
    vertex(75, 220);
    bezierVertex(28, 207, 70, 254, 75, 219);
    endShape();
    popMatrix();
    
    pushMatrix();
    translate(40, 449);
    scale(1, -1);
    beginShape();
    vertex(75, 220);
    bezierVertex(28, 207, 70, 254, 75, 219);
    endShape();
    popMatrix();
    
    fill(27, 128, 29);
    noStroke();
    ellipse(63, 225, 10, 10);
    ellipse(101, 225, 10, 10);
    
    //mouth//
    
    fill(255, 255, 255);
    noStroke();
    pushMatrix();
    translate(18, 17);
    scale(1.1);
    beginShape();
    vertex(75, 220);
    bezierVertex(28, 207, 70, 254, 75, 219);
    endShape();
    popMatrix();
    
    
    //hair//
    
    fill(205, 207, 76);
    noStroke();
    
    beginShape();
    vertex(131, 194);
    bezierVertex(137, 214, 95, 99, 128, 192);
    bezierVertex(141, 171, 69, 121, 37, 195);
    endShape();
    
    fill(166, 166, 58);
    
    beginShape();
    vertex(45, 180);
    vertex(68, 169);
    vertex(94, 171);
    vertex(135, 181);
    vertex(70, 172);
    endShape();
    
    pushMatrix();
    translate(-4, 27);
    scale(0.9);
    
    beginShape();
    vertex(45, 180);
    vertex(68, 169);
    vertex(94, 171);
    vertex(135, 181);
    vertex(70, 172);
    endShape();
    popMatrix();
    
    
    
    
    //torso//
    
    fill(156, 52, 0);
    
    beginShape();
    vertex(150, 522);
    vertex(163, 406);
    vertex(166, 359);
    vertex(168, 284);
    vertex(136, 267);
    vertex(119, 283);
    vertex(66, 283);
    vertex(51, 269);
    vertex(19, 274);
    vertex(14, 332);
    vertex(13, 381);
    vertex(19, 520);
    endShape();
    
    //shading//
    
    fill(115, 38, 0);
    
    beginShape();
    vertex(150, 522);
    vertex(163, 406);
    vertex(166, 359);
    vertex(168, 284);
    endShape();
    
    beginShape();
    vertex(-24, 522);
    vertex(33, 406);
    vertex(43, 359);
    vertex(85, 284);
    endShape();
    
    popMatrix();

}//Liam

{
    //face that i stole from your incomplete self protrait
    
    pushMatrix();
    
        translate(23, -20);
        scale(0.53);
        rotate(-3);
        
        //neck//
        pushMatrix();
        translate(174, -21);
    fill(217, 216, 143);
    noStroke();
    
    beginShape();
    vertex(134, 286);
    bezierVertex(108, 241, 36, 222, 107, 259);
    bezierVertex(87, 265, 20, 272, 42, 286);
    endShape();
        
        popMatrix();
        
        //body//
        
        pushMatrix();
        translate(182, 6);
        scale(0.9);
        rotate(0);
        
        //arm//
        
        pushMatrix();
    translate(-590, -32);
    scale(2.8, 1.9);
    
    beginShape();
    vertex(291, 247);
    bezierVertex(281, 223, 310, 199, 259, 191);
    bezierVertex(280, 202, 280, 242, 281, 258);
    endShape();
    popMatrix();
    endShape();
        
        //sleeves//
    
    fill(212, 153, 26);
    noStroke();
    
    beginShape();
    vertex(155, 291);
    vertex(193, 324);
    vertex(209, 342);
    vertex(188, 355);
    vertex(175, 364);
    vertex(163, 361);
    
    endShape();
    
    pushMatrix();
    translate(178, -5);
    scale(-1, 1);
    beginShape();
    vertex(155, 291);
    vertex(193, 324);
    vertex(209, 342);
    vertex(188, 355);
    vertex(175, 364);
    vertex(163, 361);
    endShape();
    popMatrix();
    
    fill(163, 117, 24);
    
    beginShape();
    vertex(155, 291);
    vertex(165, 324);
    vertex(167, 342);
    vertex(169, 355);
    vertex(175, 364);
    vertex(163, 361);
    
    endShape();
    
    pushMatrix();
    translate(178, -5);
    scale(-1, 1);
    beginShape();
    vertex(155, 291);
    vertex(165, 324);
    vertex(167, 342);
    vertex(169, 355);
    vertex(175, 364);
    vertex(163, 361);
    
    endShape();
    popMatrix();
    
    //torso//
    
    fill(212, 153, 26);
    
    beginShape();
    vertex(152, 522);
    vertex(163, 406);
    vertex(166, 359);
    vertex(157, 293);
    vertex(136, 269);
    vertex(119, 283);
    vertex(66, 283);
    vertex(51, 269);
    vertex(23, 286);
    vertex(14, 332);
    vertex(13, 406);
    vertex(19, 520);
    endShape();
        
        popMatrix();
        
        fill(224, 221, 143);
        
        
        
        // face outline
        
        pushMatrix();
        translate(181, -28);
        beginShape();
    vertex(131, 180);
    bezierVertex(124, 297, 95, 275, 74, 283);
    bezierVertex(24, 199, 40, 182, 41, 190);
    endShape();
        popMatrix();
        
        // hair
        fill(143, 116, 94);
        pushMatrix();
        translate(-78, -42);
        scale(1.3);
        // back cowlick parts
        beginShape();
            
            vertex(229, 144);
            vertex(238, 147);
            vertex(229, 163);
            
        endShape(CLOSE);
        
        beginShape();
            
            vertex(220, 153);
            vertex(238, 155);
            vertex(229, 163);
            
        endShape(CLOSE);
        
        //hair spikes
        
        beginShape();
            
            vertex(254, 133);
            vertex(239, 143);
            vertex(241, 149);
            
        endShape(CLOSE);
        
        beginShape();
            
            vertex(290, 138);
            vertex(271, 137);
            vertex(247, 149);
            
        endShape(CLOSE);
        
        // main hair part
        
        beginShape();
            
            vertex(242, 205);
            vertex(238, 181);
            vertex(234, 158);
            vertex(247, 166);
            vertex(257, 164);
            vertex(266, 159);
            vertex(280, 153);
            vertex(290, 152);
            vertex(298, 159);
            vertex(302, 180);
            vertex(302, 201);
            vertex(307, 172);
            vertex(301, 148);
            vertex(271, 136);
            vertex(252, 138);
            vertex(227, 150);
            vertex(229, 168);
            vertex(233, 189);
            
        endShape(CLOSE);
        
        // front cowlick part
        beginShape();
            
            vertex(234, 153);
            vertex(224, 147);
            vertex(229, 163);
            
        endShape();
        
        stroke(0, 0, 0);
        line(269, 151, 246, 161);
        line(261, 145, 240, 155);
        line(261, 145, 280, 144);
        line(300, 154, 302, 165);
        
        popMatrix();
        
        pushMatrix();
        translate(7, -1);
        
        //nose
        
        
        stroke(191, 183, 74);
    strokeWeight(4);
    noFill();
    
    pushMatrix();
    translate(376, -25);
    scale(-1, 1);
    rotate(-6);
    beginShape();
    vertex(87, 221);
    bezierVertex(89, 237, 70, 244, 87, 251);
    endShape();
    popMatrix();
    
    strokeWeight(1);
    noStroke();
        
        
        // glasses (blue part; base)
        fill(0, 0, 61);
        beginShape();
            
            vertex(226, 181);
            vertex(245, 180);
            vertex(262, 183);
            vertex(270, 183);
            vertex(286, 180);
            vertex(306, 181);
            vertex(306, 183);
            vertex(305, 184);
            vertex(304, 193);
            vertex(300, 200);
            vertex(285, 201);
            vertex(275, 200);
            vertex(273, 194);
            vertex(269, 188);
            vertex(263, 188);
            vertex(259, 193);
            vertex(256, 200);
            vertex(245, 201);
            vertex(232, 200);
            vertex(228, 193);
            vertex(228, 189);
            
        endShape(CLOSE);
        
        // glasses (light blue part of base)
        fill(192, 188, 219);
        beginShape();
            
            vertex(304, 193);
            vertex(300, 200);
            vertex(285, 201);
            vertex(275, 200);
            vertex(273, 194);
            vertex(269, 188);
            vertex(263, 188);
            vertex(259, 193);
            vertex(256, 200);
            vertex(245, 201);
            vertex(232, 200);
            vertex(228, 193);
            vertex(258, 193);
            vertex(262, 188);
            vertex(268, 187);
            vertex(273, 193);
            
        endShape(CLOSE);
        
        
        fill(242, 242, 242);
        noStroke();
        
        // glasses (lens/left)
        beginShape();
            
            vertex(258, 184);
            vertex(258, 191);
            vertex(254, 198);
            vertex(244, 199);
            vertex(233, 198);
            vertex(230, 191);
            vertex(231, 183);
            vertex(244, 182);
            
        endShape(CLOSE);
        
        // glasses (lens/right)
        beginShape();
            
            vertex(275, 184);
            vertex(275, 191);
            vertex(278, 198);
            vertex(291, 199);
            vertex(299, 198);
            vertex(301, 191);
            vertex(301, 183);
            vertex(287, 182);
            
        endShape(CLOSE);
        
        // shine for lens
        fill(255);
        beginShape();
            
            vertex(289, 183);
            vertex(284, 198);
            vertex(290, 199);
            vertex(296, 183);
            
        endShape(CLOSE);
        
        
        
        // "smile"!
        
        pushMatrix();
    translate(189, 169);
    scale(0.3);
    rotate(0);
    noStroke();
            fill(255);
            beginShape();
                
                curveVertex(200,170);
                curveVertex(300,200);
                curveVertex(250,240);
                curveVertex(210,230);
                curveVertex(210,200);
                curveVertex(250,190);
                curveVertex(280,180);
                curveVertex(300,200);
                curveVertex(300,250);
                
            endShape();
    popMatrix();
        
        popMatrix();
        
        // Wyatt hates this version:
        //You are right, I do hate this version (:<
        /*
        fill(255);
        beginShape();
            
            vertex(243, 211);
            vertex(255, 220);
            vertex(269, 222);
            vertex(284, 217);
            vertex(292, 218);
            vertex(287, 233);
            vertex(265, 244);
            vertex(250, 237);
            vertex(240, 220);
            
        endShape(CLOSE);
        
        
        line(245, 228, 253, 219);
        line(258, 240, 264, 222);
        line(287, 231, 278, 220);
        line(275, 238, 273, 221);
        */
        
    
    popMatrix();

}//Foxie Boi

{
    pushMatrix();
    translate(252, -37);
    scale(0.5);
    noStroke();
    
    
    
    //neck//
    fill(217, 216, 143);
    noStroke();
    
    beginShape();
    vertex(134, 286);
    bezierVertex(108, 241, 36, 222, 107, 259);
    bezierVertex(87, 265, 20, 272, 42, 286);
    endShape();
    
    //head//
    
    fill(207, 206, 122);
    noStroke();
    
    beginShape();
    vertex(131, 194);
    bezierVertex(124, 297, 95, 275, 74, 283);
    bezierVertex(24, 199, 40, 182, 41, 190);
    endShape();
    
    //facial features//
    
    
    //nose//
    stroke(191, 183, 74);
    strokeWeight(4);
    noFill();
    
    beginShape();
    vertex(87, 221);
    bezierVertex(89, 237, 70, 244, 87, 251);
    endShape();
    
    //eyes//
    
    fill(255, 255, 255);
    stroke(0, 0, 0);
    strokeWeight(1);
    
   pushMatrix();
    translate(2, 0);
    beginShape();
    vertex(75, 220);
    bezierVertex(28, 207, 70, 254, 75, 219);
    endShape();
    popMatrix();
    
    pushMatrix();
    translate(169, 0);
    scale(-1, 1);
    beginShape();
    vertex(75, 220);
    bezierVertex(28, 207, 70, 254, 75, 219);
    endShape();
    popMatrix();
    
    fill(27, 128, 29);
    noStroke();
    ellipse(67, 226, 10, 10);
    ellipse(105, 226, 10, 10);
    
    //mouth//
    
    fill(255, 255, 255);
    noStroke();
    
    arc(89, 259, 29, 27, -19, 180);
    
    //glasses//
    
    pushMatrix();
    translate(0, 182);
    scale(0.3);
    {
        
        fill(255, 255, 255, 70);
        noStroke();
        rect(164, 108, 100, 67, 10);
        rect(303, 108, 100, 67, 10);
        
        pushMatrix();
        fill(255, 255, 255, 200);
        quad(193, 109, 169, 110, 194, 182, 217, 177);
        
        translate(133, 0);
        quad(193, 109, 169, 110, 194, 182, 217, 177);
        popMatrix();
        
        stroke(0, 0, 0);
        noFill();
        strokeWeight(6);
        
        rect(304, 108, 100, 70, 10);
        rect(164, 108, 100, 70, 10);
        
        pushMatrix();
        rotate(7);
        fill(0, 0, 0);
        noStroke();
        rect(125, 86, 56, 10);
        popMatrix();
        
        pushMatrix();
        translate(556, 0);
        scale(-1, 1);
        rotate(7);
        fill(0, 0, 0);
        noStroke();
        rect(125, 86, 56, 10);
        popMatrix();
        
        
        rect(255, 106, 56, 6);
        fill(0, 0, 255);
        rect(168, 106, 234, 2);
        
        
        
        
        
        strokeWeight(1);
    
    
    }//glasses//
    popMatrix();
    
    
    //hair//
    
    fill(158, 133, 33);
    noStroke();
    
    beginShape();
    vertex(138, 194);
    bezierVertex(137, 214, 95, 99, 128, 192);
    bezierVertex(141, 171, 69, 121, 35, 190);
    endShape();
    
    fill(133, 112, 27);
    
   pushMatrix();
    translate(-32, 14);
    scale(1.0);
    rotate(-10);
    beginShape();
    vertex(45, 180);
    vertex(68, 169);
    vertex(94, 171);
    vertex(135, 181);
    vertex(70, 172);
    endShape();
    popMatrix();
    
    pushMatrix();
    translate(-15, 40);
    scale(0.9);
    rotate(-10);
    beginShape();
    vertex(45, 180);
    vertex(68, 169);
    vertex(94, 171);
    vertex(135, 181);
    vertex(70, 172);
    endShape();
    popMatrix();
    
    
    
    
    
    
    //arms//
    
    //right arm//
    
    fill(207, 206, 122);
    noStroke();
    
    beginShape();
    vertex(226, 396);
    vertex(193, 324);
    vertex(209, 342);
    vertex(188, 355);
    vertex(175, 364);
    vertex(163, 361);
    
    endShape();
    
    //left arm//
    
    pushMatrix();
    translate(178, -5);
    scale(-1, 1);
    beginShape();
    vertex(47, 419);
    vertex(203, 411);
    vertex(201, 342);
    vertex(188, 355);
    vertex(175, 364);
    vertex(163, 361);
    endShape();
    popMatrix();
    
    fill(213, 217, 137);
    
    pushMatrix();
    translate(178, -5);
    scale(-1, 1);
    beginShape();
    vertex(47, 419);
    vertex(202, 411);
    vertex(229, 360);
    vertex(210, 355);
    vertex(175, 402);
    vertex(163, 361);
    endShape();
    popMatrix();
    
    fill(212, 204, 119);
    
    pushMatrix();
    translate(178, -5);
    scale(-1, 1);
    beginShape();
    vertex(229, 392);
    vertex(217, 387);
    vertex(205, 382);
    vertex(210, 353);
    vertex(228, 360);
    vertex(238, 385);
    endShape();
    popMatrix();
    
    pushMatrix();
    translate(178, -5);
    scale(-1, 1);
    beginShape();
    vertex(249, 366);
    vertex(234, 360);
    vertex(218, 362);
    vertex(222, 373);
    vertex(229, 366);
    vertex(240, 370);
    endShape();
    popMatrix();
    
    stroke(164, 166, 70);
    
    line(-39, 372, -44, 385);
    line(-46, 372, -51, 385);
    line(-52, 372, -58, 385);
    
    //sleeves//
    
    fill(41, 186, 60);
    noStroke();
    
    beginShape();
    vertex(155, 291);
    vertex(193, 324);
    vertex(209, 342);
    vertex(188, 355);
    vertex(175, 364);
    vertex(163, 361);
    
    endShape();
    
    pushMatrix();
    translate(178, -5);
    scale(-1, 1);
    beginShape();
    vertex(155, 291);
    vertex(193, 324);
    vertex(209, 342);
    vertex(188, 355);
    vertex(175, 364);
    vertex(163, 361);
    endShape();
    popMatrix();
    
    fill(22, 133, 37);
    
    beginShape();
    vertex(155, 291);
    vertex(165, 324);
    vertex(167, 342);
    vertex(169, 355);
    vertex(175, 364);
    vertex(163, 361);
    
    endShape();
    
    pushMatrix();
    translate(178, -5);
    scale(-1, 1);
    beginShape();
    vertex(155, 291);
    vertex(165, 324);
    vertex(167, 342);
    vertex(169, 355);
    vertex(175, 364);
    vertex(163, 361);
    
    endShape();
    popMatrix();
    
    //torso//
    
    fill(41, 186, 60);
    
    beginShape();
    vertex(152, 522);
    vertex(163, 406);
    vertex(166, 359);
    vertex(157, 293);
    vertex(136, 269);
    vertex(119, 283);
    vertex(66, 283);
    vertex(51, 269);
    vertex(23, 286);
    vertex(14, 332);
    vertex(13, 406);
    vertex(19, 520);
    endShape();
    
    popMatrix();

}//Tri

{
    pushMatrix();
    translate(476, 15);
    scale(0.5);
    noStroke();
    
    
    //neck//
    
    pushMatrix();
    translate(0, -2);
    fill(217, 216, 143);
    noStroke();
    
    beginShape();
    vertex(134, 286);
    bezierVertex(76, 195, 39, 311, 40, 267);
    bezierVertex(117, 265, -11, 272, 42, 286);
    endShape();
    popMatrix();
    
    //head//
    
    pushMatrix();
    translate(-8, -8);
    
    fill(207, 206, 122);
    noStroke();
    
    beginShape();
    vertex(131, 194);
    bezierVertex(124, 297, 95, 275, 74, 283);
    bezierVertex(24, 199, 40, 182, 41, 190);
    endShape();
    
    popMatrix();
    
    //facial features//
    
    pushMatrix();
    translate(-8, -15);
    
    //nose//
    stroke(191, 183, 74);
    strokeWeight(4);
    noFill();
    
    beginShape();
    vertex(87, 221);
    bezierVertex(89, 237, 70, 244, 87, 251);
    endShape();
    
    //eyes//
    
    fill(255, 255, 255);
    stroke(0, 0, 0);
    strokeWeight(1);
    
   pushMatrix();
    translate(2, 0);
    beginShape();
    vertex(75, 220);
    bezierVertex(28, 207, 70, 254, 75, 219);
    endShape();
    popMatrix();
    
    pushMatrix();
    translate(169, 0);
    scale(-1, 1);
    beginShape();
    vertex(75, 220);
    bezierVertex(28, 207, 70, 254, 75, 219);
    endShape();
    popMatrix();
    
    fill(74, 104, 158);
    noStroke();
    ellipse(67, 226, 10, 10);
    ellipse(105, 226, 10, 10);
    
    //mouth//
    
    fill(105, 105, 105);
    
    ellipse(84, 264, 21, 24);
    
    
    
    //hair//
    
    fill(92, 67, 0);
    
    beginShape();
    vertex(118, 230);
    vertex(118, 259);
    vertex(109, 286);
    vertex(109, 321);
    vertex(126, 321);
    vertex(143, 240);
    vertex(129, 190);
    endShape();
    
    popMatrix();
    
    
    
    
    
    
    //torso//
    
    fill(94, 165, 181);
    
    beginShape();
    vertex(150, 522);
    vertex(163, 406);
    vertex(166, 359);
    vertex(168, 284);
    vertex(136, 267);
    vertex(119, 283);
    vertex(66, 283);
    vertex(51, 269);
    vertex(19, 274);
    vertex(14, 332);
    vertex(13, 381);
    vertex(19, 520);
    endShape();
    
    //shading//
    
    fill(71, 127, 140);
    
    beginShape();
    vertex(133, 522);
    vertex(150, 522);
    vertex(163, 406);
    vertex(166, 359);
    vertex(168, 284);
    vertex(151, 275);
    endShape();
    
    pushMatrix();
    translate(-3, -23);
    scale(1.0);
    
    beginShape();
    vertex(12, 346);
    vertex(32, 360);
    vertex(61, 367);
    vertex(91, 362);
    vertex(91, 364);
    vertex(96, 356);
    vertex(57, 364);
    
    endShape();
    
    pushMatrix();
    translate(184, 0);
    scale(-1, 1);
    beginShape();
    vertex(12, 346);
    vertex(32, 360);
    vertex(61, 367);
    vertex(91, 362);
    vertex(91, 364);
    vertex(96, 356);
    vertex(57, 364);
    
    endShape();
    
    popMatrix();
    
    popMatrix();
    
    //pulley stringy thingies//
    
    fill(94, 165, 181);
    stroke(71, 127, 140);
    beginShape();
    vertex(62, 283);
    vertex(56, 308);
    vertex(38, 333);
    vertex(34, 362);
    vertex(41, 364);
    vertex(42, 353);
    vertex(42, 335);
    vertex(63, 310);
    vertex(72, 281);
    
    endShape();
    
    beginShape();
    vertex(102, 283);
    vertex(112, 308);
    vertex(114, 333);
    vertex(112, 362);
    vertex(114, 364);
    vertex(106, 362);
    vertex(107, 335);
    vertex(108, 310);
    vertex(95, 281);
    
    endShape();
    
    //pizza//
    
    //hands//
    
    fill(218, 219, 144);
    noStroke();
    
    pushMatrix();
    translate(387, 249);
    scale(0.9);
    rotate(51);
    
    beginShape();
    vertex(-205, 325);
    vertex(-255, 297);
    vertex(-252, 294);
    vertex(-224, 306);
    vertex(-253, 284);
    vertex(-248, 281);
    vertex(-221, 298);
    vertex(-248, 275);
    vertex(-248, 268);
    vertex(-216, 291);
    vertex(-237, 272);
    vertex(-233, 267);
    vertex(-218, 279);
    vertex(-200, 289);
    vertex(-213, 277);
    vertex(-214, 262);
    vertex(-202, 274);
    vertex(-192, 285);
    vertex(-190, 294);
    endShape();
    popMatrix();
    
     pushMatrix();
    translate(-240, 254);
    scale(0.9);
    scale(-1, 1);
    rotate(51);
    
    beginShape();
    vertex(-205, 325);
    vertex(-255, 297);
    vertex(-252, 294);
    vertex(-224, 306);
    vertex(-253, 284);
    vertex(-248, 281);
    vertex(-221, 298);
    vertex(-248, 275);
    vertex(-248, 268);
    vertex(-216, 291);
    vertex(-237, 272);
    vertex(-233, 267);
    vertex(-218, 279);
    vertex(-200, 289);
    vertex(-213, 277);
    vertex(-214, 262);
    vertex(-202, 274);
    vertex(-192, 285);
    vertex(-190, 294);
    endShape();
    popMatrix();
    
    
    //arms//
    
    fill(94, 165, 181);
    stroke(71, 127, 140);
    beginShape();
    vertex(168, 282);
    vertex(189, 295);
    vertex(189, 325);
    vertex(171, 339);
    vertex(144, 363);
    vertex(122, 375);
    vertex(89, 384);
    vertex(77, 297);
    vertex(75, 254);
    vertex(111, 255);
    vertex(111, 322);
    vertex(162, 284);
    
    endShape();
    
    pushMatrix();
    translate(185, 0);
    scale(-1, 1);
    
    beginShape();
    vertex(168, 274);
    vertex(187, 295);
    vertex(189, 325);
    vertex(184, 339);
    vertex(164, 363);
    vertex(153, 375);
    vertex(89, 416);
    vertex(98, 297);
    vertex(112, 254);
    vertex(149, 255);
    vertex(128, 348);
    vertex(162, 280);
    
    endShape();
    popMatrix();
    
    
    //hood//
    
    pushMatrix();
    translate(-57, -108);
    
    beginShape();
    vertex(199, 311);
    vertex(187, 347);
    vertex(192, 375);
    vertex(178, 392);
    vertex(173, 363);
    vertex(183, 325);
    vertex(171, 294);
    vertex(138, 294);
    vertex(110, 324);
    vertex(99, 382);
    vertex(82, 357);
    vertex(68, 292);
    vertex(91, 256);
    vertex(145, 254);
    vertex(147, 255);
    vertex(178, 263);
    vertex(191, 284);
    
    endShape();
    popMatrix();
    
    
    
    popMatrix();

}//AFpants

{
    pushMatrix();
    translate(36, 15);
    scale(0.5);
    noStroke();
    
    //more hair i stole from pudding//
    
    pushMatrix();
    translate(278, 106);
    scale(-1, 1);
    scale(0.7);
    rotate(0);
    
    stroke(214, 156, 131);
            fill(156, 97, 72);
            
            beginShape();
                
                curveVertex(200,200);
                curveVertex(310,90);
                curveVertex(370,80);
                curveVertex(380,160);
                curveVertex(370,150);
                curveVertex(370,250);
                curveVertex(360,240);
                curveVertex(320,270);
                curveVertex(300,240);
                curveVertex(300,200);
                    
            endShape();
    popMatrix();
    
    
    //neck and head//
    
    fill(217, 216, 143);
    
    beginShape();
    vertex(3, 315);
    vertex(43, 264);
    vertex(64, 264);
    vertex(92, 307);
    endShape();
    
    fill(207, 206, 122);
    noStroke();
    
    pushMatrix();
    translate(4, -32);
    scale(1.1);
    rotate(6);
    beginShape();
    vertex(122, 194);
    bezierVertex(124, 297, 95, 275, 74, 283);
    bezierVertex(24, 199, 40, 182, 119, 190);
    endShape();
    popMatrix();
    
    //facial features//
    
    noFill();
    
    //nose//
    stroke(191, 183, 74);
    strokeWeight(4);
    noFill();
    
    pushMatrix();
    translate(190, 12);
    scale(-1, 1);
    rotate(-6);
    beginShape();
    vertex(87, 221);
    bezierVertex(89, 237, 70, 244, 87, 251);
    endShape();
    popMatrix();
    
    //mouth (that i also stole from pudds xD)//
    
    
    
    pushMatrix();
    translate(153, 212);
    scale(-1, 1);
    scale(0.3);
    rotate(-6);
    noStroke();
            fill(255);
            beginShape();
                
                curveVertex(200,170);
                curveVertex(300,200);
                curveVertex(250,240);
                curveVertex(210,230);
                curveVertex(210,200);
                curveVertex(250,190);
                curveVertex(280,180);
                curveVertex(300,200);
                curveVertex(300,250);
                
            endShape();
    popMatrix();
    
    //eyes//
    
    fill(255, 255, 255);
    stroke(0, 0, 0);
    strokeWeight(1);
    
    pushMatrix();
    translate(24, 17);
    scale(0.9);
    rotate(6);
    
   pushMatrix();
    translate(2, 449);
    scale(1, -1);
    beginShape();
    vertex(75, 220);
    bezierVertex(28, 207, 70, 254, 75, 219);
    endShape();
    popMatrix();
    
    pushMatrix();
    translate(40, 449);
    scale(1, -1);
    beginShape();
    vertex(75, 220);
    bezierVertex(28, 207, 70, 254, 75, 219);
    endShape();
    popMatrix();
    
    fill(27, 128, 29);
    noStroke();
    ellipse(71, 226, 10, 10);
    ellipse(108, 226, 10, 10);
    
    popMatrix();
    
    //hair (i stole this from pudds. Hehehe)//
    strokeWeight(1);
    pushMatrix();
    translate(283, 137);
    scale(-1, 1);
    scale(0.7);
    rotate(-6);
    
    fill(173, 110, 83);
        stroke(214, 156, 131);
        
        pushMatrix();
        translate(12, -55);
        scale(1.0, 1.6);
        beginShape();
            
            curveVertex(200,200);
            curveVertex(330,100);
            curveVertex(300,80);
            curveVertex(200,100);
            curveVertex(180,130);
            curveVertex(160,150);
            curveVertex(180,150);
            curveVertex(180,160);
            curveVertex(200,150);
            curveVertex(210,130);
            curveVertex(230,105);
            curveVertex(250,105);
            curveVertex(300,100);
            curveVertex(330,100);
            curveVertex(300,100);
            
        endShape();
        popMatrix();
        
        beginShape();
            
            curveVertex(300,200);
            curveVertex(320,200);
            curveVertex(320,100);
            curveVertex(350,100);
            curveVertex(365,130);
            curveVertex(350,180);
            curveVertex(360,220);
            curveVertex(340,210);
            curveVertex(340,250);
            curveVertex(330,230);
            curveVertex(300,260);
            curveVertex(310,240);
            curveVertex(320,200);
            curveVertex(300,300);
            
        endShape();
        noStroke();
    popMatrix();
    
    //body//
    
    fill(255, 223, 125);
    
    
    beginShape();
    vertex(93, 563);
    vertex(13, 561);
    vertex(3, 301);
    vertex(60, 309);
    vertex(91, 306);
    vertex(88, 301);
    vertex(104, 326);
    vertex(106, 358);
    vertex(100, 404);
    endShape();
    
    
    
    
    
    
    
    
    popMatrix();

}//Pudding

{
    fill(99, 81, 27);
    ellipse(300, 287, 434, 249);
    
    fill(120, 101, 40);
    ellipse(300, 276, 434, 249);
    
    
    
    

}//table//

{
    
    //Tri's stuff//
    
     pushMatrix();
    translate(441, 337);
    scale(0.7);
    rotate(180);
    papers();
    popMatrix();
    
    pushMatrix();
    translate(332, 186);
    scale(1.0);
    rotate(200);
    pencils();
    popMatrix();
    
    //board//
    
    pushMatrix();
    translate(0, -28);
    fill(131, 182, 184);
    strokeWeight(1);
    stroke(82, 82, 82);
    
    beginShape();
    vertex(245, 159);
    vertex(261, 193);
    vertex(332, 193);
    vertex(349, 160);
    vertex(347, 160);
    vertex(331, 191);
    vertex(262, 191);
    vertex(246, 158);
    endShape();
    
    beginShape();
    vertex(245, 159);
    vertex(261, 193);
    vertex(332, 193);
    vertex(349, 160);
    vertex(355, 190);
    vertex(336, 224);
    vertex(255, 224);
    vertex(246, 196);
    endShape();
    
    //design//
    
    //mountains//
    
    fill(158, 158, 158);
    noStroke();
    
    beginShape();
    vertex(246, 195);
    vertex(259, 225);
    vertex(256, 207);
    vertex(252, 196);
    endShape();
    
    beginShape();
    vertex(264, 212);
    vertex(256, 224);
    vertex(273, 223);
    vertex(337, 223);
    vertex(297, 213);
    vertex(284, 213);
    vertex(277, 220);
    vertex(274, 216);
    endShape();
    
    beginShape();
    vertex(355, 190);
    vertex(336, 223);
    vertex(321, 221);
    vertex(348, 196);
    endShape();
    
    //dragon//
    
    fill(158, 0, 0);
    
    beginShape();
    vertex(252, 188);
    vertex(257, 206);
    vertex(273, 208);
    vertex(288, 205);
    vertex(274, 197);
    endShape();
    
    beginShape();
    vertex(311, 194);
    vertex(306, 207);
    vertex(286, 208);
    vertex(293, 205);
    vertex(290, 194);
    endShape();
    
    beginShape();
    vertex(308, 207);
    vertex(257, 201);
    vertex(273, 201);
    vertex(288, 215);
    vertex(301, 215);
    endShape();
    
    beginShape();
    vertex(308, 207);
    vertex(313, 201);
    vertex(325, 201);
    vertex(328, 207);
    vertex(322, 205);
    vertex(315, 208);
    vertex(319, 210);
    vertex(326, 209);
    vertex(326, 212);
    vertex(300, 215);
    endShape();
    
    //lines//
    stroke(82, 82, 82);
    line(261, 193, 258, 220);
    line(332, 193, 335, 220);
    
    popMatrix();

}//DM board//

{
    pushMatrix();
    translate(-299, -431);
    scale(1.7);
    rotate(0);
    
    fill(23, 161, 37);
    noStroke();
    
    quad(403, 423, 321, 424, 309, 391, 389, 391);
    
    stroke(69, 69, 69);
    strokeWeight(0.5);
    
    line(324, 424, 312, 391);
    line(330, 424, 318, 391);
    line(336, 424, 324, 391);
    line(342, 424, 330, 391);
    line(348, 424, 336, 391);
    line(354, 424, 342, 391);
    line(360, 424, 348, 391);
    line(366, 424, 354, 391);
    line(372, 424, 360, 391);
    line(378, 424, 366, 391);
    line(384, 424, 372, 391);
    line(390, 424, 378, 391);
    line(396, 424, 384, 391);
    
    line(311, 396, 391, 396);
    line(313, 402, 394, 402);
    line(315, 408, 396, 408);
    line(317, 414, 399, 414);
    line(319, 420, 402, 420);
    
    
    var trees = function() {
        pushMatrix();
        translate(333, 416);
        scale(6.2);
        rotate(0);
        
        noStroke();
        fill(0, 140, 42);
        
        ellipse(0, 0, 10, 10);
        
        fill(0, 140, 42);
        
        ellipse(4, 0, 5, 5);
        ellipse(3, -3, 5, 5);
        ellipse(0, -4, 5, 5);
        ellipse(-3, -3, 5, 5);
        ellipse(-4, 0, 5, 5);
        ellipse(-3, 3, 5, 5);
        ellipse(0, 4, 5, 5);
        ellipse(3, 3, 5, 5);
        
        
        fill(0, 117, 35);
        
        ellipse(0, 0, 6, 6);
        
        fill(115, 102, 0);
        
        ellipse(0, 0, 3, 3);
        
        
        popMatrix();
    };
    
        pushMatrix();
        translate(287, 358);
        scale(0.1);
        trees();
        popMatrix();
        
        pushMatrix();
        translate(299, 355);
        scale(0.1);
        trees();
        popMatrix();
        
        pushMatrix();
        translate(299, 379);
        scale(0.1);
        trees();
        popMatrix();
        
        pushMatrix();
        translate(304, 378);
        scale(0.1);
        trees();
        popMatrix();
        
        pushMatrix();
        translate(312, 379);
        scale(0.1);
        trees();
        popMatrix();
        
        pushMatrix();
        translate(320, 377);
        scale(0.1);
        trees();
        popMatrix();
        
        pushMatrix();
        translate(324, 353);
        scale(0.1);
        trees();
        popMatrix();
        
        pushMatrix();
        translate(335, 356);
        scale(0.1);
        trees();
        popMatrix();
        
        pushMatrix();
        translate(328, 362);
        scale(0.1);
        trees();
        popMatrix();
        
        
        fill(130, 130, 130);
        
        pushMatrix();
        translate(204, 187);
        beginShape();
        vertex(173, 233);
        vertex(161, 231);
        vertex(162, 216);
        vertex(167, 221);
        vertex(177, 206);
        vertex(189, 213);
        vertex(191, 231);
        vertex(186, 237);
        endShape();
        
        
        popMatrix();
        
        fill(115, 115, 115);
        
        pushMatrix();
        translate(311, 320);
        scale(0.4);
        beginShape();
        vertex(173, 233);
        vertex(161, 231);
        vertex(162, 216);
        vertex(167, 221);
        vertex(177, 206);
        vertex(189, 213);
        vertex(191, 231);
        vertex(186, 237);
        endShape();
        
        popMatrix();
    
    popMatrix();

}//map

{
    
    
    
    //pfp's stuff//
    pushMatrix();
    translate(362, 327);
    scale(0.7);
    rotate(164);
    papers();
    popMatrix();
    
    pushMatrix();
    translate(203, 215);
    scale(1.0);
    rotate(141);
    pencils();
    popMatrix();
    
    pushMatrix();
    translate(178, 125);
    scale(0.8);
    rotate(0);
    cups();
    popMatrix();
    
    //puddings stuff//
    
    pushMatrix();
    translate(332, 198);
    scale(0.7);
    rotate(109);
    papers();
    popMatrix();
    
    pushMatrix();
    translate(100, 289);
    scale(1.0);
    rotate(-78);
    pencils();
    popMatrix();
    
    pushMatrix();
    translate(114, 131);
    scale(0.8);
    rotate(0);
    cups();
    popMatrix();
    
    
    //Doughys stuff//
    
    pushMatrix();
    translate(226, 131);
    scale(0.7);
    rotate(52);
    papers();
    popMatrix();
    
    pushMatrix();
    translate(149, 303);
    scale(1.0);
    rotate(9);
    pencils();
    popMatrix();
    
    pushMatrix();
    translate(139, 267);
    scale(0.8);
    rotate(0);
    cups();
    popMatrix();
    
    
    //More of liams stuff//
    
    pushMatrix();
    translate(390, 174);
    scale(1.0);
    rotate(-33);
    pencils();
    popMatrix();
    
    pushMatrix();
    translate(376, 126);
    scale(0.8);
    rotate(0);
    cups();
    popMatrix();
    
    
    
    //AFpants stuff//
    
    pushMatrix();
    translate(441, 454);
    scale(0.7);
    rotate(225);
    papers();
    popMatrix();
    
    pushMatrix();
    translate(449, 274);
    scale(1.0);
    rotate(-78);
    pencils();
    popMatrix();
    
    pushMatrix();
    translate(394, 174);
    scale(0.8);
    rotate(0);
    cups();
    popMatrix();
    
    //bex's stuff//
    
    pushMatrix();
    translate(234, 331);
    scale(0.7);
    rotate(304);
    papers();
    popMatrix();
    
    pushMatrix();
    translate(423, 316);
    scale(1.0);
    rotate(-78);
    pencils();
    popMatrix();
    
    pushMatrix();
    translate(373, 254);
    scale(0.8);
    rotate(0);
    cups();
    popMatrix();
    
    //more of Tri's stuff//
    
    pushMatrix();
    translate(312, 88);
    scale(0.8);
    rotate(0);
    cups();
    popMatrix();
    
    
    
    //pizza//
    
    //shadow//
    fill(38, 38, 38, 100);
    
    quad(403, 313, 405, 375, 386, 388, 308, 312);
    
    //box//
    fill(199, 199, 199);
    noStroke();
    
    rect(309, 311, 80, 80);
    
    fill(232, 232, 232);
    rect(309, 312, 6, 79);
    rect(382, 312, 6, 79);
    rect(309, 312, 78, 6);
    
    stroke(191, 191, 191);
    line(315, 318, 310, 312);
    line(381, 318, 388, 312);
    line(381, 393, 388, 386);
    line(309, 384, 315, 390);
    
    fill(209, 209, 209);
    noStroke();
    
    quad(403, 423, 321, 424, 309, 391, 389, 391);
    
   
    
    //pie//
    
    fill(143, 131, 64);
    noStroke();
    
    ellipse(349, 356, 65, 65);
    
    fill(184, 0, 0);
    
    ellipse(349, 356, 56, 56);
    
    fill(183, 186, 0);
    
    ellipse(349, 356, 53, 53);
    
    fill(184, 0, 0);
    
    ellipse(332, 348, 10, 10);
    ellipse(364, 365, 10, 10);
    ellipse(354, 342, 10, 10);
    ellipse(349, 374, 10, 10);
    ellipse(337, 364, 10, 10);
    
    fill(199, 199, 199);
    
    triangle(344, 322, 350, 359, 324, 331);
    triangle(370, 322, 350, 359, 343, 321);
    triangle(370, 390, 350, 359, 343, 390);
    
    //little grease spots//
    
    fill(94, 94, 94, 50);
    
    ellipse(344, 338, 16, 10);
    ellipse(347, 342, 10, 10);
    ellipse(353, 336, 18, 10);
    
    ellipse(353, 376, 13, 14);
    ellipse(353, 383, 13, 9);
    
    
    

}//stuff on table//

{
    //d6//
    var d6 = function() {
        translate(0, 0);
        scale(0.08);
        
        //shadow//
        
        pushMatrix();
        translate(375, -104);
        scale(1.0);
        rotate(88);
        
        fill(0, 0, 0, 100);
        noStroke();
        
        //top//
        
        beginShape();
        vertex(159, 66);
        vertex(249, 65);
        vertex(247, 139);
        vertex(161, 139);
        vertex(161, 120);
        endShape();
        
        beginShape();
        vertex(154, 35);
        vertex(154, 99);
        vertex(160, 139);
        vertex(160, 65);
        vertex(155, 36);
        endShape();
        
        popMatrix();
        
        fill(28, 28, 28);
        stroke(255, 255, 255);
        strokeWeight(2);
        
        //top//
        
        beginShape();
        vertex(159, 67);
        vertex(249, 65);
        vertex(230, 35);
        vertex(153, 35);
        vertex(160, 68);
        endShape();
        
        beginShape();
        vertex(159, 66);
        vertex(249, 65);
        vertex(247, 139);
        vertex(161, 139);
        vertex(161, 120);
        endShape();
        
        beginShape();
        vertex(154, 35);
        vertex(154, 99);
        vertex(160, 139);
        vertex(160, 65);
        vertex(155, 36);
        endShape();
        
        
        
    
    
    };
        
        pushMatrix();
        translate(372, 234);
        scale(1.0);
        d6();
        popMatrix();
        
        pushMatrix();
        translate(169, 295);
        scale(1.0);
        d6();
        popMatrix();
        
        pushMatrix();
        translate(221, 172);
        scale(1.0);
        d6();
        popMatrix();
        
        pushMatrix();
        translate(381, 289);
        scale(1.0);
        d6();
        popMatrix();
        
        
        
    //d4//
    var d4 = function() {
        pushMatrix();
        translate(0, 0);
        scale(0.11);
        
        pushMatrix();
        translate(132, -16);
        scale(1.0);
        rotate(43);
        
        fill(0, 0, 0, 100);
        noStroke();
        
        beginShape();
        vertex(87, 134);
        vertex(124, 166);
        vertex(65, 224);
        vertex(87, 134);
        endShape();
        
        
        
        popMatrix();
        
        fill(10, 103, 143);
        stroke(0, 0, 0);
        strokeWeight(2);
        
        beginShape();
        vertex(60, 134);
        vertex(108, 188);
        vertex(64, 206);
        vertex(59, 134);
        endShape();
        
        beginShape();
        vertex(60, 134);
        vertex(26, 196);
        vertex(64, 206);
        vertex(59, 134);
        endShape();
        
        popMatrix();
    };
    
        pushMatrix();
        translate(275, 189);
        scale(1.0);
        d4();
        popMatrix();
        
        pushMatrix();
        translate(406, 279);
        scale(1.0);
        d4();
        popMatrix();
        
        pushMatrix();
        translate(173, 230);
        scale(1.0);
        d4();
        popMatrix();
        
    
    var d20 = function() {
        pushMatrix();
        translate(0, 0);
        scale(0.05);
        
        pushMatrix();
        translate(194, -19);
        scale(1.0);
        rotate(77);
        
        fill(0, 0, 0, 100);
        noStroke();
        
        triangle(113, 10, 10, 10, 57, -62);
        triangle(113, 10, 154, -26, 57, -62);
        triangle(113, 10, 154, -26, 151, 83);
        triangle(-55, -30, 10, 10, 57, -62);
        triangle(-55, -30, 10, 10, -37, 85);
        triangle(113, 10, 10, 10, 57, 81);
        triangle(-37, 86, 10, 10, 57, 81);
        triangle(-38, 85, -1, 147, 57, 81);
        triangle(113, 10, 152, 85, 57, 81);
        triangle(133, 147, 152, 85, 57, 81);
        triangle(133, 147, -1, 148, 57, 81);
        
        
        popMatrix();
        
        fill(255, 255, 255);
        stroke(0, 4, 255);
        strokeWeight(2);
        
        triangle(113, 10, 10, 10, 57, -62);
        triangle(113, 10, 154, -26, 57, -62);
        triangle(113, 10, 154, -26, 151, 83);
        triangle(-55, -30, 10, 10, 57, -62);
        triangle(-55, -30, 10, 10, -37, 85);
        triangle(113, 10, 10, 10, 57, 81);
        triangle(-37, 86, 10, 10, 57, 81);
        triangle(-38, 85, -1, 147, 57, 81);
        triangle(113, 10, 152, 85, 57, 81);
        triangle(133, 147, 152, 85, 57, 81);
        triangle(133, 147, -1, 148, 57, 81);
        
        popMatrix();
    
    
    };
        
        pushMatrix();
        translate(351, 203);
        scale(1.0);
        d20();
        popMatrix();
        
        pushMatrix();
        translate(203, 305);
        scale(1.0);
        d20();
        popMatrix();
        
        pushMatrix();
        translate(360, 272);
        scale(1.0);
        d20();
        popMatrix();
        
        pushMatrix();
        translate(226, 142);
        scale(1.0);
        d20();
        popMatrix();

}//Dice//

{
    
    pushMatrix();
    translate(27, 12);
    scale(0.5);
    rotate(0);
    noStroke();
    ///arms//
    
    fill(207, 206, 122);
    
     pushMatrix();
    translate(-309, -398);
    scale(1);
    scale(3.4, 2.2);
    rotate(29);
    
    beginShape();
    vertex(319, 211);
    bezierVertex(253, 226, 303, 190, 268, 191);
    bezierVertex(274, 202, 259, 242, 322, 217);
    endShape();
    popMatrix();
    endShape();
    
    //hand//
    
    fill(201, 200, 117);
    
    pushMatrix();
    translate(288, 136);
    scale(-1, 1);
    scale(0.8, 0.6);
    rotate(-33);
    beginShape();
    vertex(-205, 325);
    vertex(-255, 297);
    vertex(-252, 294);
    vertex(-224, 306);
    vertex(-253, 284);
    vertex(-248, 281);
    vertex(-221, 298);
    vertex(-248, 275);
    vertex(-248, 268);
    vertex(-216, 291);
    vertex(-237, 272);
    vertex(-233, 267);
    vertex(-218, 279);
    vertex(-200, 289);
    vertex(-213, 277);
    vertex(-214, 262);
    vertex(-202, 274);
    vertex(-192, 285);
    vertex(-190, 294);
    endShape();
    popMatrix();
    
    
    
    popMatrix();

}//foxies arm

{
    
    pushMatrix();
    translate(36, 12);
    scale(0.5);
    rotate(0);
    noStroke();
    ///arms//
    
    fill(207, 206, 122);
    
     pushMatrix();
    translate(-432, -324);
    scale(1);
    scale(3.4, 2.2);
    rotate(29);
    
    beginShape();
    vertex(330, 198);
    bezierVertex(281, 223, 310, 199, 259, 191);
    bezierVertex(280, 202, 280, 242, 333, 204);
    endShape();
    popMatrix();
    endShape();
    
    //hand//
    
    fill(201, 200, 117);
    
    pushMatrix();
    translate(222, 562);
    scale(-1, 1);
    scale(1, -1);
    scale(0.8, 0.4);
    rotate(-33);
    beginShape();
    vertex(-205, 325);
    vertex(-255, 297);
    vertex(-252, 294);
    vertex(-224, 306);
    vertex(-253, 284);
    vertex(-248, 281);
    vertex(-221, 298);
    vertex(-248, 275);
    vertex(-248, 268);
    vertex(-216, 291);
    vertex(-237, 272);
    vertex(-233, 267);
    vertex(-218, 279);
    vertex(-200, 289);
    vertex(-213, 277);
    vertex(-214, 262);
    vertex(-202, 274);
    vertex(-192, 285);
    vertex(-190, 294);
    endShape();
    popMatrix();
    
    //sleeve
    
    fill(245, 208, 108);
    
    
    beginShape();
    vertex(105, 369);
    vertex(76, 430);
    vertex(16, 379);
    vertex(13, 336);
    vertex(22, 325);
    vertex(40, 313);
    endShape();
    
    //die//
    
    pushMatrix();
        translate(324, 438);
        scale(1.9);
        d20();
        popMatrix();
    
    //lines//
    
    noFill();
    stroke(0, 0, 0, 100);
    strokeWeight(3);
    
    arc(284, 427, 93, 85, -142, 1);
    arc(283, 431, 83, 78, -142, 1);
    
    popMatrix();

}//pudds sleeve and arm

{
    pushMatrix();
    translate(475, 135);
    scale(0.5);
    noStroke();
    
    
    //head and neck//
    
    fill(225, 227, 111);
    noStroke();
    
    beginShape();
    vertex(138, 159);
    vertex(140, 174);
    vertex(141, 190);
    vertex(139, 216);
    vertex(133, 232);
    vertex(119, 252);
    vertex(129, 269);
    vertex(63, 269);
    vertex(74, 250);
    vertex(59, 231);
    vertex(51, 190);
    vertex(59, 159);
    endShape();
    
    //hair//
    
    fill(140, 103, 17);
    
    beginShape();
    vertex(91, 252);
    vertex(45, 217);
    vertex(45, 178);
    vertex(60, 142);
    vertex(90, 138);
    vertex(122, 143);
    vertex(142, 154);
    vertex(142, 222);
    vertex(96, 252);
    endShape();
    
    //torso//
    
    fill(56, 56, 56);
    
    beginShape();
    vertex(152, 535);
    vertex(163, 406);
    vertex(166, 359);
    vertex(157, 292);
    vertex(136, 269);
    vertex(119, 268);
    vertex(66, 265);
    vertex(51, 269);
    vertex(23, 286);
    vertex(14, 332);
    vertex(13, 406);
    vertex(19, 536);
    endShape();
    
    //hood//
    
    noStroke();
    
    fill(0, 0, 0, 100);
    
    pushMatrix();
    translate(0, -55);
    scale(1.0, 1.3);
    
    beginShape();
    vertex(100, 358);
    vertex(153, 342);
    vertex(164, 318);
    vertex(162, 292);
    vertex(139, 269);
    vertex(119, 268);
    vertex(63, 265);
    vertex(53, 269);
    vertex(47, 286);
    vertex(54, 332);
    vertex(93, 358);
    vertex(105, 356);
    endShape();
    
    popMatrix();
    
    
    pushMatrix();
    translate(0, -79);
    scale(1.0, 1.3);
    
    fill(56, 56, 56);
    stroke(0, 0, 0);
    strokeWeight(2);
    
    beginShape();
    vertex(100, 358);
    vertex(153, 342);
    vertex(164, 318);
    vertex(162, 292);
    vertex(139, 269);
    vertex(119, 268);
    vertex(63, 265);
    vertex(53, 269);
    vertex(47, 286);
    vertex(54, 332);
    vertex(93, 358);
    vertex(105, 356);
    endShape();
    
    pushMatrix();
    translate(11, 29);
    scale(0.9);
    
    beginShape();
    vertex(100, 358);
    vertex(153, 342);
    vertex(164, 318);
    vertex(162, 292);
    vertex(139, 269);
    vertex(119, 268);
    vertex(63, 265);
    vertex(53, 269);
    vertex(47, 286);
    vertex(54, 332);
    vertex(93, 358);
    vertex(105, 356);
    endShape();
    
    popMatrix();
    
    popMatrix();
    
    //hand//
    
    fill(225, 227, 111);
    noStroke();
    
    beginShape();
    vertex(-205, 325);
    vertex(-255, 297);
    vertex(-252, 294);
    vertex(-224, 306);
    vertex(-253, 284);
    vertex(-248, 281);
    vertex(-221, 298);
    vertex(-248, 275);
    vertex(-248, 268);
    vertex(-216, 291);
    vertex(-237, 272);
    vertex(-233, 267);
    vertex(-218, 279);
    vertex(-200, 289);
    vertex(-213, 277);
    vertex(-214, 262);
    vertex(-202, 274);
    vertex(-192, 285);
    vertex(-190, 294);
    endShape();
    
    
    
    //sleeves//
    
    fill(56, 56, 56);
    stroke(0, 0, 0);
    strokeWeight(2);
    
    beginShape();
    vertex(27, 288);
    vertex(-44, 342);
    vertex(-101, 377);
    vertex(-182, 285);
    vertex(-193, 298);
    vertex(-205, 320);
    vertex(-206, 336);
    vertex(-158, 383);
    vertex(-100, 433);
    vertex(-74, 428);
    vertex(-12, 395);
    vertex(45, 359);
    endShape();
    
    popMatrix();

}//Bex

{
    pushMatrix();
    translate(13, 134);
    scale(0.5);
    rotate(-10);
    noStroke();
    
    
    
    
    
    
    fill(217, 216, 143);
    
    //nose//
    stroke(191, 183, 74);
    strokeWeight(4);
    
    pushMatrix();
    translate(219, 12);
    scale(-1, 1);
    rotate(-6);
    beginShape();
    vertex(87, 221);
    bezierVertex(89, 237, 70, 244, 87, 251);
    endShape();
    popMatrix();
    
    noStroke();
    
    //neck and head//
    
    beginShape();
    vertex(3, 315);
    vertex(43, 264);
    vertex(64, 264);
    vertex(92, 307);
    endShape();
    
    fill(214, 213, 139);
    noStroke();
    
    pushMatrix();
    translate(4, -32);
    scale(1.1);
    rotate(6);
    beginShape();
    vertex(122, 194);
    bezierVertex(124, 297, 95, 275, 60, 274);
    bezierVertex(24, 199, 40, 182, 119, 190);
    endShape();
    popMatrix();
    
    //facial features//
    
    //eyes//
    
    fill(255, 255, 255);
    stroke(0, 0, 0);
    strokeWeight(1);
    
    
   pushMatrix();
    translate(-35, 418);
    scale(1, -1);
    rotate(-19);
    beginShape();
    vertex(75, 220);
    bezierVertex(28, 207, 70, 254, 75, 219);
    endShape();
   
    popMatrix();
    
    
    
    noStroke();
    
     fill(66, 128, 222);
    ellipse(102, 229, 10, 10);
    
    //mouth//
    
    stroke(120, 120, 120);
    strokeWeight(2);
    
    line(87, 263, 98, 267);
    line(87, 263, 76, 254);
    
    noStroke();
    
    //hair//
    
    fill(79, 62, 10);
    
    pushMatrix();
    translate(4, -32);
    scale(1.1);
    rotate(6);
    beginShape();
    vertex(122, 194);
    bezierVertex(139, 249, 69, 163, 54, 260);
    bezierVertex(33, 188, 40, 163, 119, 184);
    endShape();
    popMatrix();
    
    stroke(59, 35, 0);
    strokeWeight(2);
    
    line(67, 182, 101, 191);
    line(67, 182, 42, 194);
    
    line(56, 203, 80, 200);
    line(56, 203, 42, 216);
    
    noStroke();
    
    
    //body//
    
    fill(145, 145, 145);
    
    
    beginShape();
    vertex(91, 563);
    vertex(-40, 561);
    vertex(3, 303);
    vertex(62, 309);
    vertex(91, 306);
    vertex(88, 301);
    vertex(98, 326);
    vertex(102, 358);
    vertex(103, 404);
    endShape();
    
    //hand//
    
    pushMatrix();
    translate(291, 136);
    scale(-1.0, 1);
    rotate(-43);
    
    fill(217, 216, 143);
    noStroke();
    
    beginShape();
    vertex(-205, 325);
    vertex(-245, 297);
    vertex(-242, 294);
    vertex(-224, 306);
    vertex(-245, 287);
    vertex(-242, 283);
    vertex(-221, 298);
    vertex(-244, 278);
    vertex(-240, 274);
    vertex(-218, 291);
    vertex(-237, 272);
    vertex(-233, 267);
    vertex(-218, 279);
    vertex(-200, 289);
    vertex(-190, 294);
    endShape();
    
    
    
    //sleeves//
    
    fill(145, 145, 145);
    stroke(110, 110, 110);
    strokeWeight(2);
    
  
    
    beginShape();
    vertex(27, 288);
    vertex(-44, 342);
    vertex(-101, 377);
    vertex(-182, 285);
    vertex(-193, 298);
    vertex(-205, 320);
    vertex(-206, 336);
    vertex(-158, 383);
    vertex(-100, 433);
    vertex(-74, 428);
    vertex(-12, 395);
    vertex(45, 359);
    endShape();
    
    popMatrix();
    
    //hood//
    
     pushMatrix();
    translate(0, 14);
    scale(1.0);
    stroke(110, 110, 110);
    fill(110, 110, 110);
    
    beginShape();
    vertex(-47, 483);
    vertex(-40, 561);
    vertex(3, 306);
    vertex(62, 310);
    vertex(91, 297);
    vertex(84, 332);
    vertex(41, 356);
    vertex(-5, 362);
    vertex(-42, 390);
    endShape();
    
    pushMatrix();
    translate(18, 95);
    scale(0.7);
    
    beginShape();
    vertex(-24, 293);
    vertex(4, 285);
    vertex(3, 306);
    vertex(62, 310);
    vertex(91, 306);
    vertex(78, 332);
    vertex(41, 338);
    vertex(-5, 349);
    vertex(-36, 365);
    endShape();
    popMatrix();
    popMatrix();
    
    stroke(128, 128, 128);
    fill(138, 138, 138);
    
    beginShape();
    vertex(-47, 483);
    vertex(-40, 561);
    vertex(3, 306);
    vertex(62, 310);
    vertex(91, 306);
    vertex(78, 332);
    vertex(41, 338);
    vertex(-5, 354);
    vertex(-42, 390);
    endShape();
    
    pushMatrix();
    translate(18, 95);
    scale(0.7);
    
    beginShape();
    vertex(-24, 293);
    vertex(4, 285);
    vertex(3, 306);
    vertex(62, 310);
    vertex(91, 306);
    vertex(78, 332);
    vertex(41, 338);
    vertex(-5, 349);
    vertex(-36, 365);
    endShape();
    popMatrix();
    
    
   
    
    
    
    
    
    
    
    popMatrix();

}//Doughy

popMatrix();