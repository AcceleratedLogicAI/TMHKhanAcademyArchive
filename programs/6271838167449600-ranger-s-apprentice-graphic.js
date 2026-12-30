

/**

This is the first book cover of one of my favorite book series called Rangers Apprentice. (If you couldn't tell by the title) 

5000 lines of code! Super laggy! Yay! xD If it crashes, just restart the program.

All code is mine and from scratch besides the credited code.   
  |
  V

Thank you Daniel T for showing me image functions! There really helpful.
Thank you Captain Argon for the masking tutorial even though I used another method.
credit to Daniel T for helping me get the masking right on the tree. :)
credit to World Smith S.G for the random function!
credit to  NitOwl007 for the gradient function! This would not look as good without it. 

If you're wondering, the designs on the sides are based off the Celtic knots at the beginning of each chapter in the books.

sub here! https://www.khanacademy.org/computer-programming/silverleaf12s-sub-page/5442314392535040

Thank you! Stay safe!

**/

//graphics code - there's a five to six second lag. So if you want to change anything, you'll have to wait a moment.
var sideKnots = (function() {
    background(0, 0);

    for (var j = 0; j < 6; j++) {
        for (var i = 1; i < 3; i += 1) {
        
            pushMatrix();
            translate(i*550 + -549, j*98.1 + -4);
    
            
            strokeWeight(6.3);
            stroke(102, 102, 102);
            noFill();
            arc(25, 19, 21, 21, -181, 0);
            arc(33, 6, 26, 30, 80, 158);        
            arc(30, 15, 32, -36, -158, -102);
            arc(20, 45, 32, -28, -427, -294);
            
            arc(25, 47, 21, 21, 0, 180);
            arc(33, 59, 26, -30, 80, 158);         
            arc(30, 45, 32, -62, -240, -172);        
            arc(19, 18, 32, -62, -69, -5);    
            
            strokeWeight(4);
            stroke(128, 128, 128);
            noFill();
            arc(25, 19, 21, 21, -181, 0);
            arc(33, 6, 26, 30, 80, 158);        
            arc(30, 15, 32, -36, -158, -102);
            arc(20, 45, 32, -28, -427, -294);
            
            arc(25, 47, 21, 21, 0, 180);
            arc(33, 59, 26, -30, 80, 158);         
            arc(30, 45, 32, -62, -240, -172);        
            arc(19, 18, 32, -62, -69, -5);         
            
            popMatrix();
    
            
        }
        
    }
    for (var j = 0; j < 6; j++) {
        for (var i = 1; i < 3; i += 1) {
        
            pushMatrix();
            translate(i*550 + -549, j*98 + 45);
     
            
            strokeWeight(6.3);
            stroke(102, 102, 102);
            noFill();
            arc(25, 19, 21, 21, -181, 0);
            arc(33, 6, 26, 30, 80, 158);        
            arc(30, 15, 32, -36, -158, -102);
            arc(20, 45, 32, -28, -427, -294);
            
            arc(25, 47, 21, 21, 0, 180);
            arc(33, 59, 26, -30, 80, 158);         
            arc(30, 45, 32, -62, -240, -172);        
            arc(19, 18, 32, -62, -69, -5);    
            
            strokeWeight(4);
            stroke(128, 128, 128);
            noFill();
            arc(25, 19, 21, 21, -181, 0);
            arc(33, 6, 26, 30, 80, 158);        
            arc(30, 15, 32, -36, -158, -102);
            arc(20, 45, 32, -28, -427, -294);
            
            arc(25, 47, 21, 21, 0, 180);
            arc(33, 59, 26, -30, 80, 158);         
            arc(30, 45, 32, -62, -240, -172);        
            arc(19, 18, 32, -62, -69, -5);         
            
            popMatrix();
    
            
        }
        
    }

    return get();

} ());
var cover = (function() {
    background(0,0);
    
    var bluredHand = (function() {
        background(0,0);
    
        //pointer finger shadow line
        noStroke();
        fill(0, 0, 0, 70);    
        beginShape();
        vertex(298, 280);  
        vertex(295, 294); 
        vertex(292, 294); 
        vertex(290, 298); 
        vertex(285, 302); 
        vertex(281, 303); 
        vertex(275, 304);
        vertex(270, 302);     
        vertex(284, 300);  
        vertex(290, 292);  
        vertex(297, 279);  
        endShape();    
        
        //middle finger shadow line
        beginShape();
        vertex(306, 296);
        vertex(303, 308); 
        vertex(303, 310); 
        vertex(291, 316); 
        vertex(288, 315); 
        vertex(284, 317);     
        vertex(273, 315); 
        vertex(268, 314); 
        vertex(261, 310); 
        vertex(257, 306); 
        vertex(261, 309); 
        vertex(266, 312); 
        vertex(271, 314); 
        vertex(281, 313); 
        vertex(288, 311); 
        vertex(295, 308);
        endShape();    
    
        //ring finger shadow line
        beginShape();
        vertex(306, 320);
        vertex(314, 313);
        vertex(316, 316); 
        vertex(309, 324); 
        vertex(301, 328); 
        vertex(299, 328); 
        vertex(289, 329); 
        vertex(286, 329); 
        vertex(275, 328); 
        vertex(274, 327); 
        vertex(264, 322); 
        vertex(272, 325); 
        vertex(277, 327); 
        vertex(286, 328); 
        vertex(291, 327); 
        vertex(297, 326); 
        vertex(300, 325); 
        endShape();
        
        //arow shadow
        fill(0, 0, 0, 50);    
        beginShape();
        vertex(284, 264);
        vertex(292, 265);  
        vertex(301, 278); 
        vertex(302, 286);
        vertex(295, 277);    
        endShape();   
    
        fill(0, 0, 0, 30);   
        beginShape();
        vertex(311, 297); 
        vertex(305, 285);
        vertex(291, 275);    
        endShape();   
        
        filter(BLUR, 1.3);
        
        fill(0, 25);
        beginShape();
        vertex(312, 289); 
        vertex(312, 280);  
        vertex(309, 275);   
        vertex(304, 274);   
        vertex(301, 267);       
        vertex(301, 266);         
        vertex(299, 263);        
        vertex(279, 265);    
        vertex(278, 271);
    
        vertex(279, 269);
        vertex(279, 280);
        vertex(279, 284);
    
        vertex(275, 288);
        vertex(275, 295);
        vertex(267, 298);
        vertex(268, 301);
        vertex(283, 301);
        vertex(288, 303);
        vertex(290, 304);
        vertex(293, 308);
        vertex(292, 315);
        vertex(295, 322);
        vertex(297, 327);
        vertex(295, 333);
        vertex(291, 336);
        vertex(287, 340);
        vertex(300, 339);
        vertex(320, 325);
        vertex(321, 322);
        vertex(321, 317);
        vertex(318, 309);
        vertex(319, 305);
        vertex(316, 297);
        endShape();
    
        fill(0, 40);
        beginShape();
        vertex(276, 296); 
        vertex(274, 291);  
        vertex(276, 286);   
        vertex(269, 286);       
        vertex(267, 292);    
        vertex(266, 295);    
        vertex(268, 297);  
        endShape();
        
        filter(BLUR, 1.3);    
        
        return get();
    })();
    var maskedHand = (function() {
        background(0, 0);
        
        var msk = createGraphics(width, height, P2D);
        msk.rectMode(CENTER);
        
        msk.background(0);
        
        msk.noStroke();
        
        //hand
        {
        
        msk.noStroke();
        //fill(189, 140, 102);
        msk.beginShape();
        msk.vertex(262, 310);
        msk.vertex(267, 312);    
        msk.vertex(264, 314);  
        msk.vertex(265, 320);      
        msk.vertex(251, 312);      
        msk.vertex(245, 306);  
       
        msk.vertex(242, 300);      
        msk.vertex(241, 296);    
        msk.vertex(239, 288);
        msk.vertex(239, 278);        
        msk.vertex(241, 275);  
        msk.vertex(248, 272);
        msk.vertex(252, 280);
        msk.endShape();
       
        }
        
        msk = msk.get();
        
        var bkg = createGraphics(width, height, P2D);
        
        bkg.rectMode(CENTER);
        
        bkg.fill(199, 137, 90);
        bkg.rect(300, 300, 600, 600);
        
        
        bkg.pushMatrix();
        bkg.rotate(-0.5);
            for (var i = 0; i < 25; i++) {
            
            bkg.noStroke();
            //bkg.fill(0, 65 - i);
            bkg.fill(43, 22, 7, 30 - i);        
            bkg.rect(120, 410, 4 * i, 3 * i);
    
        }
        bkg.popMatrix();
        
        bkg = bkg.get();
        bkg.mask(msk);
        
        image(bkg, 0, 0);
        
        
        return get();
    } ());
    var bluredHood = (function() {
        background(0, 0);
        
        pushMatrix();
        
        noStroke();
        fill(142, 179, 191, 150);
        triangle(61, 249, 61, 227, 55, 203);
        
        beginShape();
        vertex(74, 214);
        vertex(78, 221);
        vertex(77, 216);
        vertex(58, 189);
        vertex(56, 189);
        endShape();
        
        beginShape();
        vertex(50, 194);
        vertex(56, 205);
        vertex(66, 216);
        vertex(84, 235);
        vertex(67, 214);
        endShape();
        
        beginShape();
        vertex(-2, 169);
        vertex(-2, 171);
        vertex(8, 171);
        vertex(20, 167);
        vertex(9, 167);
        endShape();
        popMatrix();
        
        fill(0, 0, 0, 80);
        beginShape();
        vertex(59, 208);
        vertex(79, 234);
        vertex(92, 252);
        vertex(110, 278); 
        vertex(64, 283);     
        vertex(62, 245);     
        vertex(64, 245);    
        vertex(62, 230); 
        endShape();
    
        fill(0, 0, 0, 50);
        beginShape();
        vertex(39, 194);
        vertex(20, 191);
        vertex(44, 206);
        vertex(55, 218);
        vertex(49, 199);
        endShape();
    
        beginShape();
        vertex(54, 231);
        vertex(46, 210);    
        vertex(34, 203);
        vertex(44, 216);
        endShape();
    
        filter(BLUR, 1.1);
        return get();
    
    } ());
    var MaksedHood = (function() {
        background(0, 0);
        
        var msk = createGraphics(width, height, P2D);
        msk.rectMode(CENTER);
        
        msk.background(0);
        
        msk.noStroke();
        //msk.rect(300, 300, 600, 600);
        
        msk.noStroke();
        msk.beginShape();
        msk.vertex(0, 168);
        msk.vertex(-4, 194);
        
        msk.vertex(10, 198);    
        msk.vertex(26, 211);    
        msk.vertex(33, 221);
        msk.vertex(36, 229);
        msk.vertex(25, 228);
        msk.vertex(39, 234);
        
        msk.vertex(44, 239);
        
        msk.vertex(48, 247);
        msk.vertex(57, 269);
        msk.vertex(58, 283);
        msk.vertex(74, 272);
    
        msk.vertex(107, 279);
        msk.vertex(89, 239);
        msk.vertex(79, 223);
        msk.vertex(76, 213);
        msk.vertex(55, 186);
        msk.vertex(41, 176);
        msk.vertex(34, 172);
        msk.vertex(23, 168);
        msk.vertex(7, 167);
        msk.endShape();
        
        
        
        msk = msk.get();
        
        var bkg = createGraphics(width, height, P2D);
        
        bkg.rectMode(CENTER);
        
        bkg.fill(65, 70, 133);
        bkg.rect(300, 300, 600, 600);
        
        
        bkg.pushMatrix();
            for (var i = 0; i < 26; i++) {
            
            bkg.noStroke();
            bkg.fill(0, 40 - i);
            bkg.rect(43, 294, 7 * i, 7 * i);
    
        }
            for (var i = 0; i < 20; i++) {
                
            bkg.noStroke();
            bkg.fill(0, 90 - i);
            bkg.ellipse(4, 221, 2.9 * i, 2.8 * i);
    
        }    
        bkg.popMatrix();
        bkg.pushMatrix();
        bkg.rotate(0.3);
            for (var i = 0; i < 26; i++) {
            
            bkg.noStroke();
            bkg.fill(114, 166, 194, 20 - i);
            bkg.rect(94, 157, 7 * i, 2 * i);
            
        }
        bkg.popMatrix();
    
        
        bkg = bkg.get();
        bkg.mask(msk);
        
        image(bkg, 0, 0);
        
        
        return get();
    } ());
    var BCloakShadows = (function() {
        background(0, 0);
        
        noStroke();
        fill(107, 153, 194, 50);        
        triangle(203, 364, 215, 351, 208, 342);
        triangle(206, 345, 186, 354, 200, 339);
        triangle(206, 345, 186, 343, 200, 334);
        triangle(199, 329, 178, 331, 195, 321);
        triangle(194, 331, 173, 341, 183, 328);
        triangle(199, 320, 175, 321, 195, 312);
        triangle(188, 320, 159, 330, 181, 315);
        triangle(199, 314, 178, 310, 200, 304);
        triangle(199, 303, 178, 301, 209, 295);
    
        filter(BLUR, 1.3);
        
        return get();
    } ());
    var DCloakShadows = (function() {
        background(0, 0);
        
        strokeWeight(0.5);
        //noStroke();
        fill(0, 100);
        triangle(177, 350, 158, 344, 193, 335);
        triangle(177, 350, 158, 349, 190, 331);
        triangle(135, 333, 135, 352, 169, 322);    
        triangle(158, 326, 158, 330, 178, 319);
        triangle(176, 320, 172, 323, 187, 319);
        triangle(131, 353, 115, 363, 148, 310);
        triangle(131, 344, 115, 339, 162, 313);    
        triangle(152, 319, 151, 316, 171, 310);     
        
        triangle(177, 358, 174, 370, 198, 342);
        triangle(182, 358, 183, 370, 198, 350);    
        triangle(196, 388, 192, 370, 204, 357);    
        triangle(208, 375, 213, 370, 212, 360); 
    
        fill(0, 0, 0);
        beginShape();
        vertex(175, 358); 
        vertex(141, 322); 
        vertex(127, 325); 
        vertex(143, 352); 
        vertex(198, 380);       
        vertex(221, 367);    
        vertex(200, 369);
        endShape();
        
        filter(BLUR, 0.9);
    
        fill(0, 0, 0);
        beginShape();
        vertex(175, 364); 
        vertex(101, 303); 
        vertex(127, 325); 
        vertex(143, 352);     
        vertex(181, 380);    
        vertex(212, 374);
        endShape();
        
        filter(BLUR, 1.3);
        
        return get();
    } ());
    var MaksedArm = (function() {
        background(0, 0);
        
        var msk = createGraphics(width, height, P2D);
        msk.rectMode(CENTER);
        
        msk.background(0);
        
        msk.noStroke();
        //msk.rect(300, 300, 600, 600);
        
        msk.noStroke();
        msk.beginShape();    
        msk.vertex(117, 312); 
        msk.vertex(143, 352);     
        msk.vertex(168, 373);    
        msk.vertex(189, 375);
        msk.vertex(203, 372);
        msk.vertex(216, 365);
        msk.vertex(226, 354);
        msk.vertex(233, 349);
        msk.vertex(224, 351);
        msk.vertex(213, 347);
        msk.vertex(202, 334);
        msk.vertex(199, 321);
        msk.vertex(201, 305);
        msk.vertex(206, 297);
        msk.vertex(212, 293);
        msk.vertex(220, 292);
        msk.vertex(191, 288);
        msk.vertex(152, 307);
        msk.endShape();
        
        msk = msk.get();
        
        var bkg = createGraphics(width, height, P2D);
        
        bkg.rectMode(CENTER);
        
        bkg.fill(65, 70, 133);
        bkg.rect(300, 300, 600, 600);
        
        bkg.pushMatrix();
        bkg.rotate(-0.57);
            for (var i = 0; i < 26; i++) {
            
            bkg.noStroke();
            bkg.fill(0, 45 - i);
            bkg.rect(-87, 328, 4 * i, 6 * i);
        
        }
        bkg.popMatrix();    
        bkg.pushMatrix();
        bkg.rotate(-0.82);
            for (var i = 0; i < 26; i++) {
            
            bkg.noStroke();
            bkg.fill(0, 40 - i);
            bkg.rect(-155, 376, 2 * i, 2.8* i);
        
        }
        bkg.popMatrix();    
    
    
    
            for (var i = 0; i < 21; i++) {
            
            bkg.noStroke();
            bkg.fill(0, 50 - i);
            bkg.fill(157, 182, 204, 50 - i);        
            bkg.ellipse(226, 317, 4 * i, -4 * i);
        
        }
        
    
    
        bkg = bkg.get();
        bkg.mask(msk);
        
        image(bkg, 0, 0);
        
        return get();
    } ());
    var MaskedStrap = (function() {
        background(0, 0);
        
        var msk = createGraphics(width, height, P2D);
        msk.rectMode(CENTER);
        
        msk.background(0);
        
        msk.noStroke();
        //msk.rect(300, 300, 600, 600);
        
        msk.beginShape();
        msk.vertex(376, 260);
        msk.vertex(357, 279);    
        msk.vertex(329, 253);    
        msk.vertex(339, 240);      
        msk.vertex(382, 228);
        msk.vertex(395, 232);    
        msk.vertex(421, 238);      
        msk.vertex(433, 241);     
        msk.vertex(414, 246); 
        msk.vertex(387, 258); 
        msk.endShape();
        
        msk = msk.get();
        
        var bkg = createGraphics(width, height, P2D);
        
        bkg.rectMode(CENTER);
        
        bkg.fill(110, 104, 158);
        bkg.rect(300, 300, 600, 600);
        
        
        bkg.pushMatrix();
        bkg.rotate(-0.93);
            for (var i = 0; i < 26; i++) {
            
            bkg.noStroke();
            bkg.fill(0, 50 - i);
            bkg.rect(-23, 391, 4 * i, -16 * i);
        
        }
        bkg.popMatrix();    
    
        bkg.pushMatrix();
        bkg.rotate(43);
        
        bkg.strokeWeight(0.5);
        bkg.stroke(10, 10, 10);
        bkg.fill(130, 125, 171);
        bkg.ellipse(308, 135, 5, 7);
        
        bkg.popMatrix();    
    
        
        bkg = bkg.get();
        bkg.mask(msk);
        
        image(bkg, 0, 0);
        
        
        return get();
    } ());
    var quiverBlur = (function() {
        background(0, 0);
        
        noStroke();
        fill(0, 100);
        quad(91, 265, 119, 350, 186, 146, 114, 143);
        quad(91, 265, 119, 350, 167, 197, 138, 166);
        
        filter(BLUR, 5);
        
        return get();
        
    } ());
    var Arrow = function(x, y, size, rot) {
        
        pushMatrix();
        translate(x, y);
        scale(size);
        rotate(rot);
        
        strokeWeight(0.1);
        stroke(107, 107, 107);
        fill(153, 153, 153);
        quad(103, 123, 98, 100, 95, 61, 102, 62);
        quad(105, 123, 109, 100, 112, 61, 102, 62);
    
        noStroke();    
        fill(21, 21, 64);
        rect(102, 50, 3, 150);
        rect(101, 45, 2, 14);
        rect(104, 45, 2, 14);
        
        triangle(101, 50, 104, 204, 106, 50);
        triangle(104, 50, 106, 42, 106, 50);
        triangle(101, 50, 101, 42, 103, 46);
        
        popMatrix();
        
    };    
    var bush = function(x, y, size) {
        
        pushMatrix();
        translate(x, y);
        scale(size);
        
        for (var i = 0; i < 1000; i+=1) {
            var x = i * 50;
    
            pushMatrix();
            translate(124, -25);     
            
            fill(44, 73, 97);
            ellipse(random(159, width), random(488, height), 2, 2);
            
            
            pushMatrix();
            translate(124, 47);             
            
            ellipse(random(250, width), random(439, height), 2, 2);
    
            fill(89, 137, 179);
            ellipse(random(213, width), random(461, height), 2, 2);    
            popMatrix();
        
            
            fill(89, 137, 179);
            ellipse(random(159, width), random(488, height), 2, 2);
    
        
            popMatrix();
            
        }
        /*for (var j = 0; j < 3; j++) {
            for (var i = 5; i < 50; i += 1) {
                
                pushMatrix();
                translate(324, 360);
                scale(0.4);
                
                //some of leaves
                {      
        
                pushMatrix();
                translate(-34, 253);
                translate(random(176 + width), random(-263 + height));
                scale(0.2);
                rotate(68);
        
                noStroke();
                fill(137, 179, 214);
                beginShape();
                vertex(205, 247);
                vertex(213, 241);
                vertex(219, 245);
                vertex(220, 253);
                vertex(231, 253);
                vertex(233, 260);
                vertex(227, 266);
                vertex(231, 268);
                vertex(237, 268);
                vertex(238, 277);
                vertex(227, 283);
                vertex(242, 283);
                vertex(240, 290);
                vertex(241, 295);
                vertex(233, 299);
                vertex(231, 306);
                vertex(249, 310);
                vertex(248, 315);
                vertex(250, 321);
                vertex(227, 326);
                vertex(250, 328);
                vertex(241, 341);
                vertex(222, 350);
                vertex(212, 361);
                vertex(204, 349);
                vertex(184, 339);
                vertex(180, 324);
                vertex(194, 325);
                vertex(177, 316);
                vertex(180, 311);
                vertex(178, 302);
                vertex(197, 296);
                vertex(192, 294);
                vertex(179, 290);
                vertex(180, 283);
                vertex(197, 281);
                vertex(200, 277);
                vertex(199, 278);
                vertex(187, 273);
                vertex(188, 265);
                vertex(198, 262);
                vertex(194, 247);
                vertex(197, 240);
                endShape();
                
                stroke(22, 97, 22);
                strokeWeight(1);
                line(212, 325, 214, 361);
                line(212, 325, 213, 301);
                line(212, 272, 213, 301);
                line(212, 272, 206, 245);
                line(237, 333, 213, 338);
                line(237, 314, 213, 313);
                line(237, 290, 213, 294);
                line(234, 272, 213, 278);
                line(227, 258, 209, 263);
                line(214, 245, 208, 253);
                line(190, 333, 213, 343);
                line(185, 311, 213, 321);
                line(185, 287, 213, 295);
                line(192, 269, 213, 272);
                popMatrix();
                
                }
                
                //some of leaves
                {
                
                pushMatrix();
                
                translate(-124, 278);
                translate(random(176 + width), random(-263 + height));
                scale(0.2);
                rotate(-76);
                
                noStroke();
                beginShape();
                vertex(205, 247);
                vertex(213, 241);
                vertex(219, 245);
                vertex(220, 253);
                vertex(231, 253);
                vertex(233, 260);
                vertex(227, 266);
                vertex(231, 268);
                vertex(237, 268);
                vertex(238, 277);
                vertex(227, 283);
                vertex(242, 283);
                vertex(240, 290);
                vertex(241, 295);
                vertex(233, 299);
                vertex(231, 306);
                vertex(249, 310);
                vertex(248, 315);
                vertex(250, 321);
                vertex(227, 326);
                vertex(250, 328);
                vertex(241, 341);
                vertex(222, 350);
                vertex(212, 361);
                vertex(204, 349);
                vertex(184, 339);
                vertex(180, 324);
                vertex(194, 325);
                vertex(177, 316);
                vertex(180, 311);
                vertex(178, 302);
                vertex(197, 296);
                vertex(192, 294);
                vertex(179, 290);
                vertex(180, 283);
                vertex(197, 281);
                vertex(200, 277);
                vertex(199, 278);
                vertex(187, 273);
                vertex(188, 265);
                vertex(198, 262);
                vertex(194, 247);
                vertex(197, 240);
                endShape();
                
                stroke(22, 97, 22);
                strokeWeight(1);
                line(212, 325, 214, 361);
                line(212, 325, 213, 301);
                line(212, 272, 213, 301);
                line(212, 272, 206, 245);
                line(237, 333, 213, 338);
                line(237, 314, 213, 313);
                line(237, 290, 213, 294);
                line(234, 272, 213, 278);
                line(227, 258, 209, 263);
                line(214, 245, 208, 253);
                line(190, 333, 213, 343);
                line(185, 311, 213, 321);
                line(185, 287, 213, 295);
                line(192, 269, 213, 272);
                popMatrix();
                
                noStroke();
                
                }
                
                popMatrix();
                
            }
        }*/
        
        popMatrix();
        
    };
    var BluredArmGuard = (function() {
        background(0,0);
        
        fill(255, 255, 255, 50);
        beginShape();
        vertex(222, 351);    
        vertex(235, 350);     
        vertex(248, 344);  
        vertex(262, 336); 
        vertex(277, 327);
        vertex(277, 321);    
        vertex(253, 335);
        vertex(236, 339);
        endShape();    
        
        filter(BLUR, 1.9);
        
        return get();
    })();
    var MaskedBowTop = (function() {
        background(0,0);
        
        var msk = createGraphics(width,height, P2D);
        msk.rectMode(CENTER);
        
        msk.background(0);
        
        msk.noStroke();
        msk.fill(255);
        msk.beginShape();
            msk.vertex(16, -4);    
            msk.vertex(109, 47);    
            msk.vertex(151, 79); 
            msk.vertex(171, 96); 
            msk.vertex(197, 126); 
            msk.vertex(214, 153);         
            msk.vertex(236, 198);           
            msk.vertex(248, 232);         
            msk.vertex(254, 252);           
            msk.vertex(279, 242);        
            msk.vertex(272, 217);
            msk.vertex(260, 185);        
            msk.vertex(244, 151);          
            msk.vertex(229, 128);         
            msk.vertex(200, 93);          
            msk.vertex(175, 69);          
            msk.vertex(151, 51);           
            msk.vertex(121, 32);        
            msk.vertex(82, 12);        
            msk.vertex(49, -3);           
        msk.endShape();
        
        //msk.rect(249, 300, 500, 600);
        
        msk = msk.get();
        
        var bkg = createGraphics(width, height, P2D);
        
        bkg.rectMode(CENTER);
        
        bkg.noStroke();
        bkg.fill(191, 129, 74);
        bkg.rect(250, 300, 600, 600);
        
        // wood texture 1
        bkg.pushMatrix();
        bkg.translate(0, -286);
        bkg.rotate(-0.1);
            for (var i = 0; i < 100; i++) {
            
            bkg.fill(143, 91, 0, 40 - i);
            bkg.rect(193, 379, 130 * i, 10 * i);
        
        
            }
        bkg.popMatrix();
    
    
        bkg.pushMatrix();
        bkg.translate(-384, 23);
        bkg.rotate(-0.4);
            for (var i = 0; i < 80; i+=1) {
                var x = i * 50;
                
                bkg.fill(54, 42, 24,150);        
                bkg.rect(random(478, width), random(126, height), 97, 1);
            }
        bkg.popMatrix();
    
        bkg = bkg.get();
        bkg.mask(msk);
        
        image(bkg,0,0);
        
        return get(0, 0, 500, 600);
    })();
    var MaskedBowBottom = (function() {
        background(0,0);
        
        var msk = createGraphics(width,height, P2D);
        msk.rectMode(CENTER);
        
        msk.background(0);
        
        msk.noStroke();
        msk.fill(255);
        msk.beginShape();
            msk.vertex(308, 395);    
            msk.vertex(332, 386);    
            msk.vertex(347, 409); 
            msk.vertex(358, 431); 
            msk.vertex(375, 465); 
            msk.vertex(387, 501); 
            msk.vertex(390, 514); 
            msk.vertex(397, 547);
            msk.vertex(402, 614);
            msk.vertex(380, 614);
            msk.vertex(374, 560);
            msk.vertex(370, 540);
            msk.vertex(359, 497);         
            msk.vertex(343, 461);         
        msk.endShape();
    
    
    
        
        //msk.rect(249, 300, 500, 600);
        
        msk = msk.get();
        
        var bkg = createGraphics(width, height, P2D);
        
        bkg.rectMode(CENTER);
        
        bkg.noStroke();
        bkg.fill(186, 153, 125);
        bkg.rect(250, 300, 500, 600);
        
        // wood texture 1
        bkg.pushMatrix();
        bkg.translate(0, -41);
        bkg.rotate(-0.1);
            for (var i = 0; i < 100; i++) {
            
            bkg.fill(143, 91, 0, 40 - i);
            bkg.rect(193, 379, 130 * i, 10 * i);
        
        
            }
        bkg.popMatrix();
    
    
        bkg.pushMatrix();
        bkg.translate(-261, 254);
        bkg.rotate(-0.4);
            for (var i = 0; i < 10; i+=1) {
                var x = i * 50;
                
                bkg.fill(54, 42, 24,150);        
                bkg.rect(random(436, width), random(205, height), 1, 38);
            }
        bkg.popMatrix();
    
        bkg = bkg.get();
        bkg.mask(msk);
        
        image(bkg,0,0);
        
        return get(0, 0, 500, 600);
    })();
    var MaskedBowHandle = (function() {
        background(0,0);
        
        var msk = createGraphics(width,height, P2D);
        msk.rectMode(CENTER);
        
        msk.background(0);
        
        msk.noStroke();
        msk.fill(255);
        msk.beginShape();
            msk.vertex(299, 359);    
            msk.vertex(309, 375);    
            msk.vertex(333, 363); 
            msk.vertex(323, 348); 
            msk.vertex(311, 334);
            msk.vertex(296, 309);     
            msk.vertex(287, 281);      
            msk.vertex(284, 264);
            msk.vertex(278.3, 240);      
            msk.vertex(254, 251);      
            msk.vertex(258, 271);      
            msk.vertex(263, 289);    
            msk.vertex(272, 313);   
            msk.vertex(281, 331);    
        msk.endShape();    
        
        msk = msk.get();
        
        var bkg = createGraphics(width, height, P2D);
        
        bkg.rectMode(CENTER);
        
        bkg.noStroke();
        bkg.fill(184, 142, 97);    
        bkg.rect(250, 300, 500, 600);
        
        // wood texture 1
        bkg.pushMatrix();
        bkg.rotate(-0.38);
            for (var i = 0; i < 14; i++) {
            
            bkg.fill(87, 74, 48, 20 - i);
            bkg.rect(193, 398, 131 * i, 10 * i);
        
        }
        bkg.popMatrix();
    
        bkg = bkg.get();
        bkg.mask(msk);
        
        image(bkg,0,0);
        
        return get();
    })();
    var MaskedArrow = (function() {
        background(0,0);
        
        var msk = createGraphics(width,height, P2D);
        msk.rectMode(CENTER);
        
        msk.background(0);
        
        msk.noStroke();
        msk.fill(255);
        msk.quad(90, 294, 81, 303, 330, 262, 329, 254);
    
        msk = msk.get();
        
        var bkg = createGraphics(width, height, P2D);
        
        bkg.rectMode(CENTER);
        
        bkg.noStroke();
        bkg.fill(186, 153, 125);   
        bkg.rect(250, 300, 500, 600);
        
        // wood texture 1
        bkg.pushMatrix();
        bkg.rotate(-0.55);
            for (var i = 0; i < 27; i++) {
            
            bkg.fill(0, 0, 0, 40 - i);
            bkg.rect(-85, 364, -10 * i, 41 * i);
        
        }
        bkg.popMatrix();
    
        bkg = bkg.get();
        bkg.mask(msk);
        
        image(bkg,0,0);
        
        return get();
    })();
    var Maskedtree1 = (function() {
        background(0,0);
        
        var msk = createGraphics(width,height, P2D);
        msk.rectMode(CENTER);
        
        msk.background(0);
        
        msk.noStroke();
        msk.noStroke();
        msk.fill(75, 71, 102);
        msk.fill(255, 255, 255);    
        msk.quad(293, 291, 263, 291, 265, 172, 287, 167);
        msk.quad(284, -11, 258, -15, 265, 172, 287, 170);
        
        msk = msk.get();
        
        var bkg = createGraphics(width, height, P2D);
        
        bkg.rectMode(CENTER);
        
        bkg.noStroke();
        bkg.fill(45, 50, 82);
        bkg.rect(250,300,500,600);
        
        //wood gradiant
        bkg.pushMatrix();
        bkg.translate(0, -286);
        bkg.rotate(-0.1);
            for (var i = 0; i < 100; i++) {
            
            bkg.fill(190, 216, 232, 40 - i);
            bkg.rect(294, 595, 130 * i, 10 * i);
        
        
            }
        bkg.popMatrix();
      
        bkg = bkg.get();
        bkg.mask(msk);
        
        image(bkg,0,0);
        
        return get(0, 0, 500, 600);
    }());
    var Maskedtree2 = (function() {
        background(0,0);
        
        var msk = createGraphics(width,height, P2D);
        msk.rectMode(CENTER);
        
        msk.background(0);
        
        msk.noStroke();
        msk.noStroke();
        msk.fill(75, 71, 102);
        msk.fill(255, 255, 255);    
        msk.quad(293, 291, 263, 291, 265, 172, 287, 167);
        msk.quad(284, -11, 258, -15, 265, 172, 287, 170);
        
        msk = msk.get();
        
        var bkg = createGraphics(width, height, P2D);
        
        bkg.rectMode(CENTER);
        
        bkg.noStroke();
        bkg.fill(45, 50, 82);
        bkg.rect(250,300,500,600);
        
        //wood gradiant
        bkg.pushMatrix();
        bkg.translate(0, -244);
        bkg.rotate(-0.1);
            for (var i = 0; i < 100; i++) {
            
            bkg.fill(190, 216, 232, 40 - i);
            bkg.rect(294, 595, 130 * i, 10 * i);
        
        
            }
        bkg.popMatrix();
      
        bkg = bkg.get();
        bkg.mask(msk);
        
        image(bkg,0,0);
        
        return get(0, 0, 500, 600);
    }());
    var MaskedBush = (function() {
        background(0,0);
        
        var msk = createGraphics(width,height, P2D);
        
        msk.background(0);
        
        msk.noStroke();
        msk.noStroke();
        msk.fill(255, 255, 255);
        msk.quad(266, 295, 277, 296, 275, 275, 267, 280);
    
        msk.pushMatrix();
        msk.translate(-198, -321);
        
        for (var i = 0; i < 50; i+=1) {
            var x = i * 50;
            msk.noStroke();
            msk.fill(255, 255, 255);
            msk.ellipse(random(439, width), random(558, height), 4, 4);
                
            msk.pushMatrix();
            msk.translate(-9, 7);        
            msk.ellipse(random(459, width), random(542, height), 4, 4);
            
            msk.popMatrix();
    
        }
        msk.filter(BLUR, 0.8);
        
        msk.popMatrix();
    
        
        msk = msk.get();
        
        var bkg = createGraphics(width, height, P2D);
        
        bkg.noStroke();
        bkg.fill(0, 0, 0);
        bkg.rect(0, 0, 500,600);
        
        // wood texture 1
        bkg.pushMatrix();
        bkg.translate(0, -286);
        bkg.rotate(0.0);
        
        for (var i = 0; i < 100; i++) {
            
            bkg.fill(176, 225, 255, 40 - i);
            bkg.rect(0, 305, 130 * i, 18 * i);
        }
        bkg.popMatrix();
        
        bkg = bkg.get();
        bkg.mask(msk);
        
        image(bkg,0,0);
    
        
        return get();
    })();
    var shadows = (function() {
        background(0,0);
        
        noStroke();
        fill(0, 6, 48, 50);
        rect(90, 18, 311, 21);
        rect(27, 104, 42, 600);
        rect(65, 0, 42, 600);
        rect(103, 0, 42, 256);
        rect(103, 260, 20, 186);
        
        rect(141, 0, 42, 192);
        rect(141, 197, 20, 14);    
        rect(141, 0, 84, 137);
        rect(201, 0, 105, 74);
        
        rect(489, 106, 11, 600);
        rect(42, 31, 0.1, 0.1, -150);
        rect(481, 28, 0.1, 0.1, -150);
        
        fill(138, 191, 204, 20);
        //ellipse(258, 122, 399, 121);
        //rect(65, 77, 399, 98);
        
        filter(BLUR, 8);
        
        
        filter(BLUR, 3);
        
        return get();
        
    } ());
    var moreShadows = (function() {
        background(0,0);
        
        noStroke();
        fill(0, 6, 48, 50);
        /*
        rect(334, 496, 166, 164);    
        rect(407, 419, 166, 78);
        rect(220, 556, 114, 78);
        */
        rect(507, 593, 1, 1, -439);      
        rect(507, 630, 1, 1, -439);       
        
        filter(BLUR, 8);
        
        return get();
        
    } ());
    var textur1 = (function() {
        background(0,0);
        
        pushMatrix();
        translate(0, -247);
        
        for (var i = 0; i < 400; i+=1) {
            var x = i * 50;
            noStroke();
            fill(255, 255, 255, 20);
            ellipse(random(140, width), random(298, height), 35, 7);
            ellipse(random(140, width), random(298, height), 17, 7);
    
        }
        filter(BLUR, 0.8);
        
        popMatrix();
        
        return get();
        
    } ());
    var BrightLighting = (function() {
        background(0,0);
        
        fill(168, 225, 255, 10);
        ellipse(331, 254, 287, 350);
        ellipse(340, 254, 232, 210);
        ellipse(386, 209, 188, 210);
        ellipse(279, 209, 262, 137);       
        ellipse(336, 209, 262, 240);      
        ellipse(310, 209, 111, 168);          
        
        filter(BLUR, 5);
        
        return get();
        
    } ());
    var TreeLeaves1 = (function() {
        background(0,0);
        
        for (var i = 0; i < 69; i+=1) {
            var x = i * 50;
        
            pushMatrix();
            translate(-131, -140);
            
            
            fill(18, 18, 61);
            arc(random(372, width), random(535, height), 18, -9, 15, 172);    
            arc(random(372, width), random(535, height), 9, -14, 93, 263); 
            
            pushMatrix();
            translate(-10, 13);
            
            arc(random(416, width), random(535, height), 24, 6, 15, 172);
            arc(random(390, width), random(504, height), 9, -14, 93, 263); 
        
            popMatrix();
           
            popMatrix();
            
        }    
        
        return get();
        
    } ());
    var TreeLeaves2 = (function() {
        background(0,0);
        
        for (var i = 0; i < 69; i+=1) {
            var x = i * 50;
        
            pushMatrix();
            translate(-131, -140);
            
            fill(41, 67, 99);
            arc(random(372, width), random(535, height), 18, -9, 15, 172);    
            arc(random(372, width), random(535, height), 9, -14, 93, 263); 
            
            pushMatrix();
            translate(-10, 13);
            
            arc(random(416, width), random(535, height), 24, 6, 15, 172);
            arc(random(390, width), random(504, height), 9, -14, 93, 263); 
        
            popMatrix();
           
            popMatrix();
            
        }    
        
        return get();
        
    } ());
    var GameTitle = (function() {
        background(0, 0);
    
        //shimmer light
        {
        
        pushMatrix();
        translate(45, 13);
        
        noStroke();
        fill(255, 255, 255, 180);
        rect(205, 94, -0.1, 0.2, -35);
    
        fill(255, 255, 255, 150);        
        triangle(215, 101, 347, 92, 214, 86);
        triangle(196, 101, 52, 92, 197, 86);    
        
        popMatrix();
        
        } 
        
        var RAtitleShadow = function(x, y, size) {
           
            pushMatrix();
            translate(x, y);
            scale(size);
            
            /**RANGER'S**/
            {
            
            // R //
            {
           
            noStroke();
            fill(0);
            pushMatrix();
            translate(2, 2);
            
            fill(0, 0, 0);
            noStroke();
            beginShape();
            vertex(20, 87);      
            vertex(18, 84);        
            vertex(24, 84);
            vertex(25, 81);    
            vertex(26, 54);        
            vertex(26, 45);  
            vertex(25, 45);    
            vertex(17, 44);    
            vertex(17, 42);      
            vertex(28, 40);  
            vertex(34, 37);    
            vertex(33, 60);    
            vertex(32, 79);  
            vertex(33, 85);
            vertex(36, 87);
            endShape();
        
            beginShape();
            vertex(33, 42);      
            vertex(40, 42);        
            vertex(50, 43);
            vertex(58, 46);    
            vertex(60, 52); 
            vertex(59, 56);    
            vertex(55, 60);    
            vertex(46, 63);     
            vertex(32, 65);    
            vertex(32, 59);  
            vertex(45, 58);  
            vertex(50, 55); 
            vertex(51, 50); 
            vertex(49, 49); 
            vertex(43, 49); 
            vertex(36, 49);     
            vertex(32, 52);    
            endShape();
            
            
            pushMatrix();
            translate(6, 0);
            
            beginShape();
            vertex(44, 66);     
            vertex(42, 59);  
            vertex(32, 58);     
            vertex(35, 66);        
            vertex(44, 81);
            vertex(56, 92);
            vertex(64, 96);   
            vertex(67, 97);      
            vertex(75, 95);      
            vertex(79, 91); 
            vertex(77, 88); 
            vertex(75, 92);     
            vertex(63, 86);    
            vertex(51, 76);
            endShape();
            
            popMatrix();
           
            popMatrix();
           
            }
            
            // A //
            {
            
            pushMatrix();
            translate(-2, 7);
            
            noStroke();
            beginShape();
            vertex(82, 84);    
            vertex(77, 82);      
            vertex(96, 57);  
            vertex(96, 56);  
            vertex(99, 53);     
            vertex(101, 49);       
            vertex(105, 50);        
            vertex(104, 57); 
            vertex(90, 78);     
            endShape();
        
            beginShape();
            vertex(82, 84);    
            vertex(79, 84);      
            vertex(96, 57);  
            vertex(96, 56);  
            vertex(99, 53);     
            vertex(101, 49);       
            vertex(105, 50);        
            vertex(102, 58); 
            vertex(101, 58);     
            vertex(94, 68);     
            vertex(109, 68);    
            vertex(106, 72);  
            vertex(101, 72.8);  
            vertex(93, 74); 
            vertex(90, 77);     
            endShape();
        
            beginShape();
            vertex(105, 50);    
            vertex(101, 57);      
            vertex(105, 68);
            vertex(112, 79);    
            vertex(117, 83);     
            vertex(121, 83); 
            vertex(129, 80);     
            vertex(128, 77); 
            vertex(125, 78); 
            vertex(119, 73); 
            vertex(110, 60);  
            endShape();
        
            popMatrix();
            
            }    
            
            // N //
            {
            
            pushMatrix();
            translate(-1, 2);
            
            beginShape();
            vertex(144, 87);       
            vertex(132, 87); 
            vertex(132, 83);  
            vertex(134, 84); 
            vertex(134.9, 67); 
            vertex(136, 61); 
            vertex(131, 62); 
            vertex(130, 59);     
            vertex(138, 57);     
            vertex(142, 55);      
            vertex(145, 55);
            vertex(143.7, 76);    
            vertex(144, 84); 
            vertex(148, 82);     
            vertex(148, 87);      
            endShape();    
            
            beginShape();
            vertex(152, 56);    
            vertex(144, 59);      
            vertex(143, 69);       
            vertex(148, 62); 
            vertex(154, 61); 
            vertex(156, 61);     
            vertex(160, 64);       
            vertex(161, 67);
            vertex(161.6, 75);    
            vertex(162, 84);
            vertex(157, 83);  
            vertex(158, 87);      
            vertex(173, 86.6);    
            vertex(175, 83); 
            vertex(172, 84);
            vertex(170.5, 76);     
            vertex(170, 67);     
            vertex(169, 62);         
            vertex(164, 56);  
            vertex(156, 55);      
            endShape();      
            
            popMatrix();
            
            }
        
            // G //
            {
        
            pushMatrix();
            translate(-3, 3);
        
            beginShape();
            vertex(215, 67); 
            vertex(217, 65);     
            vertex(217, 62); 
            vertex(220, 55);    
            vertex(219, 51); 
            vertex(212, 57); 
            vertex(215, 56);    
            vertex(208, 55);       
            vertex(201, 55);      
            vertex(192, 58); 
            vertex(187, 63); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(189, 86);   
            vertex(195, 88);     
            vertex(206, 88);     
            vertex(213, 86); 
            vertex(217, 82);     
            
            vertex(217, 81);    
            vertex(216, 88);    
            vertex(214, 90);       
            vertex(216, 91);     
            vertex(221, 89); 
            vertex(222, 83); 
            vertex(222, 72); 
            vertex(220, 70);
            vertex(216, 70);     
            vertex(209, 73);     
            vertex(210, 78);      
            vertex(215, 78); 
            vertex(216, 80); 
            vertex(205, 84); 
            vertex(198, 83); 
            vertex(193, 78); 
            vertex(192, 73);  
            vertex(192, 69);      
            vertex(194, 64);     
            vertex(198, 61); 
            vertex(205, 60);     
            vertex(212, 62);    
            vertex(214, 65);     
            endShape();    
            
            popMatrix();
            
            
            }
        
            // E //
            {
        
            pushMatrix();
            translate(43, 4);
        
            beginShape();
            vertex(212, 68); 
            vertex(215, 67);     
            vertex(216, 62); 
            vertex(219, 55); 
            vertex(219, 50);    
            vertex(215, 54); 
            vertex(215, 55); 
            vertex(213, 56);    
            vertex(208, 55);       
            vertex(199, 56);      
            vertex(192, 59); 
            vertex(187, 64); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(190, 86);   
            vertex(196, 88);     
            vertex(206, 88);     
            vertex(215, 87); 
            vertex(224, 82);     
            vertex(224, 79);    
            vertex(220, 76); 
            vertex(216, 82); 
            vertex(205, 83); 
            vertex(198, 82); 
            vertex(193, 78); 
            vertex(192, 73);  
            vertex(192, 69);      
            vertex(194, 66);     
            vertex(198, 63); 
            vertex(205, 62);     
            vertex(210, 64);    
            vertex(211, 64);     
            endShape();    
        
            beginShape();
            vertex(212, 76);     
            vertex(188, 76); 
            vertex(189, 71);     
            vertex(212, 71);  
            vertex(216, 69);     
            vertex(217, 69);     
            vertex(217, 75);      
            vertex(216.4, 80);  
            vertex(215, 80);
            vertex(215, 78);
            endShape();    
            
            popMatrix();
            
            }
            
            // R & ' //
            {
        
            pushMatrix();
            translate(257, 19);
            
            noStroke();
            beginShape();
            vertex(21, 75);      
            vertex(21, 72);        
            vertex(24, 71);
            vertex(25, 60);    
            vertex(25, 47);    
            vertex(19, 47);    
            vertex(19, 43);      
            vertex(28, 41);  
            vertex(30, 38);     
            vertex(32, 38);    
            vertex(31, 60);    
            vertex(36, 72);
            vertex(35, 75);
            endShape();
        
            beginShape();
            vertex(30, 42);      
            vertex(36, 39);        
            vertex(43, 39);
            vertex(50, 42);    
            vertex(52, 46); 
            vertex(52, 50);    
            vertex(49, 55);    
            vertex(42, 59);     
            vertex(29, 61);    
            vertex(27, 57);  
            vertex(42, 54); 
            vertex(45, 51); 
            vertex(45, 48); 
            vertex(42, 45); 
            vertex(36, 45);     
            vertex(28, 49);    
            endShape();
        
            pushMatrix();
            translate(6, 0);
            
            beginShape();
            vertex(43, 66);     
            vertex(35, 58);  
            vertex(28, 58);     
            vertex(35, 67);        
            vertex(44, 76);
            vertex(56, 84);
            vertex(59, 84);   
            vertex(68, 81);      
            vertex(70, 76);      
            vertex(63, 80); 
            vertex(54, 75); 
            vertex(46, 70);     
            endShape();
            
            popMatrix();
        
            pushMatrix();
            translate(0, 3);
            
            beginShape();
            vertex(66.7, 39);     
            vertex(64, 44);  
            vertex(59, 48);     
            vertex(58, 47);
            vertex(60, 39);    
            vertex(58, 38);
            vertex(58, 34);    
            vertex(61, 33);     
            vertex(66, 33);     
            endShape();
           
            popMatrix();
           
            popMatrix();    
            
            }
            
            // S //
            {
            
            pushMatrix();
            translate(0, 3);
            
            noStroke();
            beginShape();
            vertex(367, 65);      
            vertex(364, 66);      
            vertex(361, 59);
            vertex(357, 56);
            vertex(348, 55);    
            vertex(344, 57);      
            vertex(343, 61);    
            vertex(346, 64);      
            vertex(358, 68);     
            vertex(368, 73);       
            vertex(373, 78);       
            vertex(375, 85);     
            vertex(374, 91);
            vertex(370, 97);       
            vertex(363, 101); 
            vertex(355, 102);     
            vertex(345, 102);    
            vertex(332, 99);      
            vertex(333, 89);     
            vertex(337, 86);   
            vertex(339, 94); 
            vertex(344, 96); 
            vertex(355, 96); 
            vertex(363, 91);
            vertex(365, 85);
            vertex(362, 80);
            vertex(352, 75);    
            vertex(341, 70);     
            vertex(336, 65);       
            vertex(337, 55);
            vertex(340, 52);        
            vertex(353, 50);
            vertex(359, 50);     
            vertex(365, 48);    
            endShape();
        
            popMatrix();
            
            }}
            
            /**APPRENTICE**/
            {
            
            pushMatrix();
            translate(15, 15);
            scale(0.9);
            
            // A //
            {
            
            pushMatrix();
            translate(-34, 65);
            scale(0.8);
            
            pushMatrix();
            translate(-2, 7);
            
            noStroke();
            beginShape();
            vertex(82, 84);    
            vertex(77, 82);      
            vertex(96, 57);  
            vertex(96, 56);  
            vertex(99, 53);     
            vertex(101, 49);       
            vertex(105, 50);        
            vertex(104, 57); 
            vertex(90, 78);     
            endShape();
        
            beginShape();
            vertex(82, 84);    
            vertex(79, 84);      
            vertex(96, 57);  
            vertex(96, 56);  
            vertex(99, 53);     
            vertex(101, 49);       
            vertex(105, 50);        
            vertex(102, 58); 
            vertex(101, 58);     
            vertex(94, 68);     
            vertex(109, 68);    
            vertex(106, 72);  
            vertex(101, 72.8);  
            vertex(93, 74); 
            vertex(90, 77);     
            endShape();
        
            beginShape();
            vertex(105, 50);    
            vertex(101, 57);      
            vertex(105, 68);
            vertex(112, 79);    
            vertex(117, 83);     
            vertex(121, 83); 
            vertex(129, 80);     
            vertex(128, 77); 
            vertex(125, 78); 
            vertex(119, 73); 
            vertex(110, 60);  
            endShape();
        
            popMatrix();
            
            popMatrix();
            
            }
        
            // P //
            {
        
            pushMatrix();
            translate(1, 2);
            
            noStroke();
            beginShape();
            vertex(72, 162);    
            vertex(70, 161);      
            vertex(70, 120);  
            vertex(70, 112);
            vertex(64, 112);      
            vertex(63, 108);        
            vertex(74, 106);    
            vertex(77, 107);
            vertex(79, 111);    
            vertex(79, 123);    
            vertex(81, 130);     
            vertex(78, 131);    
            vertex(75.7, 152);      
            endShape();    
            
            pushMatrix();
            translate(46, 67);
            
            beginShape();
            vertex(30, 42);      
            vertex(36, 39);        
            vertex(43, 39);
            vertex(50, 42);    
            vertex(52, 46); 
            vertex(52, 55);
            vertex(50, 61);      
            vertex(47, 64);    
            vertex(39, 66);     
            vertex(29, 66);    
            vertex(27, 63);  
            vertex(37, 63); 
            vertex(42, 61); 
            vertex(45, 56); 
            vertex(45.3, 49); 
            vertex(42, 46);
            vertex(36, 45);    
            vertex(28, 48);    
            endShape(); 
            
            popMatrix();
            
            popMatrix();
            
            }
        
            // P //
            {
        
            pushMatrix();
            translate(41, 2);
            
            noStroke();
            beginShape();
            vertex(72, 162);    
            vertex(70, 161);      
            vertex(70, 120);  
            vertex(70, 112);
            vertex(64, 112);      
            vertex(63, 108);        
            vertex(74, 106);    
            vertex(77, 107);
            vertex(79, 111);    
            vertex(79, 123);    
            vertex(81, 130);     
            vertex(78, 131);    
            vertex(75.7, 152);      
            endShape();    
            
            pushMatrix();
            translate(46, 67);
            
            beginShape();
            vertex(30, 42);      
            vertex(36, 39);        
            vertex(43, 39);
            vertex(50, 42);    
            vertex(52, 46); 
            vertex(52, 55);
            vertex(50, 61);      
            vertex(47, 64);    
            vertex(39, 66);     
            vertex(29, 66);    
            vertex(27, 63);  
            vertex(37, 63); 
            vertex(42, 61); 
            vertex(45, 56); 
            vertex(45.3, 49); 
            vertex(42, 46);
            vertex(36, 45);    
            vertex(28, 48);    
            endShape(); 
            
            popMatrix();
            
            popMatrix();
            
            }
            
            // R //
            {
        
            pushMatrix();
            translate(130, 75);
            scale(0.8);
            
            noStroke();
            beginShape();
            vertex(21, 75);      
            vertex(21, 72);        
            vertex(24, 71);
            vertex(25, 60);    
            vertex(25, 47);    
            vertex(19, 47);    
            vertex(19, 43);      
            vertex(28, 41);  
            vertex(30, 38);     
            vertex(32, 38);    
            vertex(31, 60);    
            vertex(36, 72);
            vertex(35, 75);
            endShape();
        
            beginShape();
            vertex(30, 42);      
            vertex(36, 39);        
            vertex(43, 39);
            vertex(50, 42);    
            vertex(52, 46); 
            vertex(52, 50);    
            vertex(49, 55);    
            vertex(42, 59);     
            vertex(29, 61);    
            vertex(27, 57);  
            vertex(42, 54); 
            vertex(45, 51); 
            vertex(45, 48); 
            vertex(42, 45); 
            vertex(36, 45);     
            vertex(28, 49);    
            endShape();
        
            pushMatrix();
            translate(6, 0);
            
            beginShape();
            vertex(43, 66);     
            vertex(35, 58);  
            vertex(28, 58);     
            vertex(35, 67);        
            vertex(44, 76);
            vertex(56, 84);
            vertex(59, 84);   
            vertex(68, 81);      
            vertex(70, 76);      
            vertex(63, 80); 
            vertex(54, 75); 
            vertex(46, 70);     
            endShape();
            
            popMatrix();
            
            popMatrix();
            
            }
        
            // E //
            {
        
            pushMatrix();
            translate(43, 63);
            scale(0.8);
            
            pushMatrix();
            translate(0, 4);
            
            beginShape();
            vertex(212, 68); 
            vertex(215, 67);     
            vertex(216, 62); 
            vertex(219, 55); 
            vertex(219, 50);    
            vertex(215, 54); 
            vertex(215, 55); 
            vertex(213, 56);    
            vertex(208, 55);       
            vertex(199, 56);      
            vertex(192, 59); 
            vertex(187, 64); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(190, 86);   
            vertex(196, 88);     
            vertex(206, 88);     
            vertex(215, 87); 
            vertex(224, 82);     
            vertex(224, 79);    
            vertex(220, 76); 
            vertex(216, 82); 
            vertex(205, 83); 
            vertex(198, 82); 
            vertex(193, 78); 
            vertex(192, 73);  
            vertex(192, 69);      
            vertex(194, 66);     
            vertex(198, 63); 
            vertex(205, 62);     
            vertex(210, 64);    
            vertex(211, 64);     
            endShape();    
        
            beginShape();
            vertex(212, 75);     
            vertex(188, 75); 
            vertex(189, 71);     
            vertex(212, 71);  
            vertex(216, 69);     
            vertex(217, 69);     
            vertex(217, 75);      
            vertex(216.4, 80);  
            vertex(215, 80);
            vertex(215, 78);
            endShape();    
            
            popMatrix();
            
            popMatrix();
            
            }
        
            // N //
            {
        
            pushMatrix();
            translate(123, 64);
            scale(0.8);
            
            beginShape();
            vertex(144, 87);       
            vertex(132, 87); 
            vertex(132, 83);  
            vertex(134, 84); 
            vertex(134.9, 67); 
            vertex(136, 61); 
            vertex(131, 62); 
            vertex(130, 59);     
            vertex(138, 57);     
            vertex(142, 55);      
            vertex(145, 55);
            vertex(143.7, 76);    
            vertex(144, 84); 
            vertex(148, 82);     
            vertex(148, 87);      
            endShape();    
            
            beginShape();
            vertex(152, 56);    
            vertex(144, 59);      
            vertex(143, 69);       
            vertex(148, 62); 
            vertex(154, 61); 
            vertex(156, 61);     
            vertex(160, 64);       
            vertex(161, 67);
            vertex(161.6, 75);    
            vertex(162, 84);
            vertex(157, 83);  
            vertex(158, 87);      
            vertex(173, 86.6);    
            vertex(175, 83); 
            vertex(172, 84);
            vertex(170.5, 76);     
            vertex(170, 67);     
            vertex(169, 62);         
            vertex(164, 56);  
            vertex(156, 55);      
            endShape();      
            
            popMatrix();
            
            }
        
            // T //
            {
        
            pushMatrix();
            translate(256, 68);
            scale(0.9);
            
            noStroke();
            beginShape();
            vertex(17, 75);      
            vertex(18, 70);        
            vertex(23.3, 71);
            vertex(24.5, 60);    
            vertex(25, 50);    
            vertex(21, 50);    
            vertex(18, 50);      
            vertex(13, 54);
            vertex(12, 50);    
            vertex(13, 48); 
            vertex(12, 42);     
            vertex(13, 42);    
            vertex(18, 44);     
            vertex(40, 44);        
            vertex(43, 42);       
            vertex(42, 48);     
            vertex(43, 53);        
            vertex(42, 54);      
            vertex(39, 50);    
            vertex(33, 50);     
            vertex(33, 59);    
            vertex(33, 60);    
            vertex(33, 71);
            vertex(38, 73);
            vertex(37, 76);    
            endShape();
            
            popMatrix();
            
            }
        
            // I //
            {
        
            pushMatrix();
            translate(283, 77);
            scale(0.8);
            
            noStroke();
            beginShape();
            vertex(20, 75);      
            vertex(21, 72);        
            vertex(24, 70);
            vertex(25, 60);    
            vertex(25, 53);    
            vertex(21, 51);    
            vertex(18, 51);      
            vertex(19, 48);  
            vertex(28, 47);     
            vertex(33, 45);    
            vertex(32, 60);    
            vertex(35, 71);
            vertex(35, 75);
            endShape();
            
            pushMatrix();
            translate(2, -2);
            
            beginShape();
            vertex(20, 36);        
            vertex(19, 40);      
            vertex(20, 42);
            vertex(24, 45);   
            vertex(29, 44);
            vertex(31, 38);    
            vertex(26, 33);      
            endShape();
            
            popMatrix();
            
            popMatrix();
            
            }
        
            // C //
            {
        
            pushMatrix();
            translate(165, 66);
            scale(0.8);
            
            beginShape();
            vertex(213, 68); 
            vertex(217, 67);     
            vertex(218, 62); 
            vertex(218, 55);    
            vertex(214, 54); 
            vertex(213, 56);    
            vertex(208, 55);       
            vertex(199, 56);      
            vertex(192, 59); 
            vertex(187, 64); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(190, 86);   
            vertex(196, 88);     
            vertex(207, 89);     
            vertex(217, 87); 
            vertex(219, 84);     
            vertex(219, 75);    
            vertex(215, 75); 
            vertex(214, 82); 
            vertex(209, 83); 
            vertex(205, 84); 
            vertex(198, 81); 
            vertex(195, 77);    
            vertex(196, 69);      
            vertex(196, 66);     
            vertex(199, 63); 
            vertex(205, 62);     
            vertex(210, 63);    
            vertex(212, 64);     
            endShape();    
            
            popMatrix();
            
            }
        
            // E //
            {
        
            pushMatrix();
            translate(200, 62);
            scale(0.8);
            
            pushMatrix();
            translate(0, 4);
            
            beginShape();
            vertex(212, 68); 
            vertex(215, 67);     
            vertex(216, 62); 
            vertex(219, 55); 
            vertex(219, 50);    
            vertex(215, 54); 
            vertex(215, 55); 
            vertex(213, 56);    
            vertex(208, 55);       
            vertex(199, 56);      
            vertex(192, 59); 
            vertex(187, 64); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(190, 86);   
            vertex(196, 88);     
            vertex(206, 88);     
            vertex(215, 87); 
            vertex(224, 82);     
            vertex(224, 79);    
            vertex(220, 76); 
            vertex(216, 82); 
            vertex(205, 83); 
            vertex(198, 82); 
            vertex(193, 78); 
            vertex(192, 73);  
            vertex(192, 69);      
            vertex(194, 66);     
            vertex(198, 63); 
            vertex(205, 62);     
            vertex(210, 64);    
            vertex(211, 64);     
            endShape();    
        
            beginShape();
            vertex(212, 75);     
            vertex(188, 75); 
            vertex(189, 71);     
            vertex(212, 71);  
            vertex(216, 69);     
            vertex(217, 69);     
            vertex(217, 75);      
            vertex(216.4, 80);  
            vertex(215, 80);
            vertex(215, 78);
            endShape();    
            
            popMatrix();
        
            popMatrix();
            
            }
            
            popMatrix();
            
            }
            
            popMatrix();    
        
        };
        var RAtitle = function(x, y, size) {
           
            pushMatrix();
            translate(x, y);
            scale(size);
            
            /**RANGER'S**/
            {
           
            // R //
            {
        
            pushMatrix();
            translate(2, 2);
            
            noStroke();
            fill(153, 153, 153);
            beginShape();
            vertex(20, 87);      
            vertex(18, 84);        
            vertex(24, 84);
            vertex(25, 81);    
            vertex(26, 54);        
            vertex(26, 45);  
            vertex(25, 45);    
            vertex(17, 44);    
            vertex(17, 42);      
            vertex(28, 40);  
            vertex(34, 37);    
            vertex(33, 60);    
            vertex(32, 79);  
            vertex(33, 85);
            vertex(36, 87);
            endShape();
        
            beginShape();
            vertex(33, 42);      
            vertex(40, 42);        
            vertex(50, 43);
            vertex(58, 46);    
            vertex(60, 52); 
            vertex(59, 56);    
            vertex(55, 60);    
            vertex(46, 63);     
            vertex(32, 65);    
            vertex(32, 59);  
            vertex(45, 58);  
            vertex(50, 55); 
            vertex(51, 50); 
            vertex(49, 49); 
            vertex(43, 49); 
            vertex(36, 49);     
            vertex(32, 52);    
            endShape();
            
            
            pushMatrix();
            translate(6, 0);
            
            beginShape();
            vertex(44, 66);     
            vertex(42, 59);  
            vertex(32, 58);     
            vertex(35, 66);        
            vertex(44, 81);
            vertex(56, 92);
            vertex(64, 96);   
            vertex(67, 97);      
            vertex(75, 95);      
            vertex(79, 91); 
            vertex(77, 88); 
            vertex(75, 92);     
            vertex(63, 86);    
            vertex(51, 76);
            endShape();
            
            popMatrix();
           
            popMatrix();
           
           
            noStroke();
            fill(171, 171, 171);
            beginShape();
            vertex(20, 87);      
            vertex(20, 86);        
            vertex(24, 84);
            vertex(25, 81);    
            vertex(26, 54);        
            vertex(26, 45);  
            vertex(25, 45);    
            vertex(19, 44);    
            vertex(18, 43);      
            vertex(28, 41);  
            vertex(34, 39);    
            vertex(33, 60);    
            vertex(32, 79);  
            vertex(33, 85);
            vertex(36, 87);
            endShape();
        
            beginShape();
            vertex(33, 42);      
            vertex(40, 42);        
            vertex(50, 43);
            vertex(58, 46);    
            vertex(60, 52); 
            vertex(59, 56);    
            vertex(55, 60);    
            vertex(46, 63);     
            vertex(32, 65);    
            vertex(32, 59);  
            vertex(45, 58);  
            vertex(50, 55); 
            vertex(51, 50); 
            vertex(49, 49); 
            vertex(43, 49); 
            vertex(36, 49);     
            vertex(32, 52);    
            endShape();
            
            
            pushMatrix();
            translate(6, 0);
            
            beginShape();
            vertex(44, 66);     
            vertex(42, 59);      
            vertex(36, 62);        
            vertex(44, 77);
            vertex(56, 90);
            vertex(64, 95);   
            vertex(67, 96);      
            vertex(75, 95);      
            vertex(80, 91); 
            vertex(75, 92);     
            vertex(63, 86);    
            vertex(51, 76);
            endShape();
            
            popMatrix();
        
            }
            
            // A //
            {
        
            pushMatrix();
            translate(-2, 7);
            
            noStroke();
            fill(153, 153, 153);
            beginShape();
            vertex(82, 84);    
            vertex(77, 82);      
            vertex(96, 57);  
            vertex(96, 56);  
            vertex(99, 53);     
            vertex(101, 49);       
            vertex(105, 50);        
            vertex(104, 57); 
            vertex(90, 78);     
            endShape();
        
            beginShape();
            vertex(82, 84);    
            vertex(79, 84);      
            vertex(96, 57);  
            vertex(96, 56);  
            vertex(99, 53);     
            vertex(101, 49);       
            vertex(105, 50);        
            vertex(102, 58); 
            vertex(101, 58);     
            vertex(94, 68);     
            vertex(109, 68);    
            vertex(106, 72);  
            vertex(101, 72.8);  
            vertex(93, 74); 
            vertex(90, 77);     
            endShape();
        
            beginShape();
            vertex(105, 50);    
            vertex(101, 57);      
            vertex(105, 68);
            vertex(112, 79);    
            vertex(117, 83);     
            vertex(121, 83); 
            vertex(129, 80);     
            vertex(128, 77); 
            vertex(125, 78); 
            vertex(119, 73); 
            vertex(110, 60);  
            endShape();
        
            popMatrix();
            
            pushMatrix();
            translate(-3, 5);
            
            noStroke();
            fill(171, 171, 171);    
            beginShape();
            vertex(82, 84);    
            vertex(79, 84);      
            vertex(96, 57);  
            vertex(96, 56);  
            vertex(99, 53);     
            vertex(101, 49);       
            vertex(105, 50);        
            vertex(104, 57); 
            vertex(90, 78);     
            endShape();
        
            beginShape();
            vertex(82, 84);    
            vertex(79, 84);      
            vertex(96, 57);  
            vertex(96, 56);  
            vertex(99, 53);     
            vertex(101, 49);       
            vertex(105, 50);        
            vertex(102, 58); 
            vertex(101, 58);     
            vertex(94, 68);     
            vertex(109, 68);    
            vertex(106, 72);  
            vertex(101, 72.8);  
            vertex(93, 74); 
            vertex(90, 77);     
            endShape();
        
            beginShape();
            vertex(105, 50);    
            vertex(101, 53);      
            vertex(105, 63);
            vertex(112, 76);    
            vertex(117, 82);     
            vertex(121, 83); 
            vertex(125, 81);     
            vertex(131, 80); 
            vertex(125, 79); 
            vertex(119, 73); 
            vertex(110, 60);  
            endShape();
        
            popMatrix();
            
            }    
            
            // N //
            {
            
            pushMatrix();
            translate(-1, 0);    
            
            pushMatrix();
            translate(0, 3);
            
            fill(153, 153, 153);
            beginShape();
            vertex(144, 87);       
            vertex(132, 87); 
            vertex(132, 83);  
            vertex(134, 84); 
            vertex(134.9, 67); 
            vertex(136, 61); 
            vertex(131, 62); 
            vertex(130, 59);     
            vertex(138, 57);     
            vertex(142, 55);      
            vertex(145, 55);
            vertex(143.7, 76);    
            vertex(144, 84); 
            vertex(148, 82);     
            vertex(148, 87);      
            endShape();    
            
            beginShape();
            vertex(152, 56);    
            vertex(144, 59);      
            vertex(143, 69);       
            vertex(148, 62); 
            vertex(154, 61); 
            vertex(156, 61);     
            vertex(160, 64);       
            vertex(161, 67);
            vertex(161.6, 75);    
            vertex(162, 84);
            vertex(157, 83);  
            vertex(158, 87);      
            vertex(173, 86.6);    
            vertex(175, 83); 
            vertex(172, 84);
            vertex(170.5, 76);     
            vertex(170, 67);     
            vertex(169, 62);         
            vertex(164, 56);  
            vertex(156, 55);      
            endShape();      
            
            popMatrix();
            
            fill(171, 171, 171);    
            beginShape();
            vertex(143, 87);       
            vertex(132, 87);    
            vertex(132, 85);  
            vertex(136, 84); 
            vertex(137.4, 67); 
            vertex(138, 61); 
            vertex(131, 62); 
            vertex(130, 59);     
            vertex(138, 57);     
            vertex(142, 55);      
            vertex(145, 55);
            vertex(143.7, 76);    
            vertex(144, 84); 
            vertex(148, 86);     
            vertex(147, 87);      
            endShape();    
            
            beginShape();
            vertex(152, 56);    
            vertex(144, 59);      
            vertex(143, 69);       
            vertex(148, 62); 
            vertex(154, 61); 
            vertex(156, 61);     
            vertex(161, 64);       
            vertex(162, 67);
            vertex(163.2, 75);    
            vertex(163, 84);
            vertex(157, 86);  
            vertex(159, 87);      
            vertex(178, 86.6);    
            vertex(171, 87); 
            vertex(174, 86); 
            vertex(170, 84);
            vertex(170.5, 76);     
            vertex(170, 67);     
            vertex(169, 62);         
            vertex(164, 56);  
            vertex(156, 55);      
            endShape();      
            
            popMatrix();
            
            }
            
            // G //
            {
        
            pushMatrix();
            translate(-3, 0);
            
            pushMatrix();
            translate(0, 3);
        
            fill(153, 153, 153);
            beginShape();
            vertex(215, 67); 
            vertex(217, 65);     
            vertex(217, 62); 
            vertex(220, 55);    
            vertex(219, 51); 
            vertex(212, 57); 
            vertex(215, 56);    
            vertex(208, 55);       
            vertex(201, 55);      
            vertex(192, 58); 
            vertex(187, 63); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(189, 86);   
            vertex(195, 88);     
            vertex(206, 88);     
            vertex(213, 86); 
            vertex(217, 82);     
            vertex(217, 81);    
            vertex(216, 88);    
            vertex(214, 90);       
            vertex(216, 91);     
            vertex(221, 89); 
            vertex(222, 83); 
            vertex(222, 72); 
            vertex(220, 70);
            vertex(216, 70);     
            vertex(209, 73);     
            vertex(210, 78);      
            vertex(215, 78); 
            vertex(216, 80); 
            vertex(205, 84); 
            vertex(198, 83); 
            vertex(193, 78); 
            vertex(192, 73);  
            vertex(192, 69);      
            vertex(194, 64);     
            vertex(198, 61); 
            vertex(205, 60);     
            vertex(212, 62);    
            vertex(214, 65);     
            endShape();    
            
            popMatrix();
        
            fill(171, 171, 171);    
            beginShape();
            vertex(215, 67); 
            vertex(216, 67);     
            vertex(216, 62); 
            vertex(219, 55);    
            vertex(218, 55); 
            vertex(212, 57); 
            vertex(215, 56);    
            vertex(208, 55);       
            vertex(201, 55);      
            vertex(192, 58); 
            vertex(187, 63); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(189, 86);   
            vertex(195, 88);     
            vertex(206, 88);     
            vertex(213, 86); 
            vertex(217, 82);     
            vertex(217, 81);    
            vertex(216, 88);    
            vertex(214, 90);       
            vertex(216, 91);     
            vertex(221, 89); 
            vertex(222, 83); 
            vertex(222, 72); 
            vertex(220, 70);
            vertex(216, 70);     
            vertex(209, 75);     
            vertex(210, 78);      
            vertex(215, 78); 
            vertex(216, 80); 
            vertex(205, 84); 
            vertex(198, 83); 
            vertex(193, 78); 
            vertex(192, 73);  
            vertex(192, 69);      
            vertex(194, 64);     
            vertex(198, 61); 
            vertex(205, 60);     
            vertex(212, 62);    
            vertex(214, 65);     
            endShape();    
            
            popMatrix();
            
            }
        
            // E //
            {
            
            pushMatrix();
            translate(43, 0);
        
            pushMatrix();
            translate(0, 4);
            
            fill(153, 153, 153);
            beginShape();
            vertex(212, 68); 
            vertex(215, 67);     
            vertex(216, 62); 
            vertex(219, 55); 
            vertex(219, 50);    
            vertex(215, 54); 
            vertex(215, 55); 
            vertex(213, 56);    
            vertex(208, 55);       
            vertex(199, 56);      
            vertex(192, 59); 
            vertex(187, 64); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(190, 86);   
            vertex(196, 88);     
            vertex(206, 88);     
            vertex(215, 87); 
            vertex(224, 82);     
            vertex(224, 79);    
            vertex(220, 76); 
            vertex(216, 82); 
            vertex(205, 83); 
            vertex(198, 82); 
            vertex(193, 78); 
            vertex(192, 73);  
            vertex(192, 69);      
            vertex(194, 66);     
            vertex(198, 63); 
            vertex(205, 62);     
            vertex(210, 64);    
            vertex(211, 64);     
            endShape();    
        
            beginShape();
            vertex(212, 75);     
            vertex(188, 75); 
            vertex(189, 71);     
            vertex(212, 71);  
            vertex(216, 69);     
            vertex(217, 69);     
            vertex(217, 75);      
            vertex(216.4, 80);  
            vertex(215, 80);
            vertex(215, 78);
            endShape();    
            
            popMatrix();
            
            fill(171, 171, 171);    
            beginShape();
            vertex(212, 68); 
            vertex(214, 67);     
            vertex(215, 62); 
            vertex(218, 55);    
            vertex(217, 54); 
            vertex(215, 55); 
            vertex(213, 56);    
            vertex(208, 55);       
            vertex(199, 56);      
            vertex(192, 59); 
            vertex(187, 64); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(190, 86);   
            vertex(196, 88);     
            vertex(206, 88);     
            vertex(215, 87); 
            vertex(224, 82);     
            vertex(224, 79);    
            vertex(220, 80); 
            vertex(216, 82); 
            vertex(205, 83); 
            vertex(198, 82); 
            vertex(193, 78); 
            vertex(192, 73);  
            vertex(192, 69);      
            vertex(194, 66);     
            vertex(198, 63); 
            vertex(205, 62);     
            vertex(210, 64);    
            vertex(211, 64);     
            endShape();    
        
            beginShape();
            vertex(212, 76);     
            vertex(188, 76); 
            vertex(189, 71);     
            vertex(212, 71);  
            vertex(216, 69);     
            vertex(217, 69);     
            vertex(217, 75);      
            vertex(216.4, 80);  
            vertex(215, 80);
            vertex(215, 78);
            endShape();    
            
            popMatrix();
            
            }
            
            // R' //
            {    
        
            pushMatrix();
            translate(258, 17);
        
            pushMatrix();
            translate(-2, 3);
            
            noStroke();
            fill(153, 153, 153);
            beginShape();
            vertex(21, 75);      
            vertex(21, 72);        
            vertex(24, 71);
            vertex(25, 60);    
            vertex(25, 47);    
            vertex(19, 47);    
            vertex(19, 43);      
            vertex(28, 41);  
            vertex(30, 38);     
            vertex(32, 38);    
            vertex(31, 60);    
            vertex(36, 72);
            vertex(35, 75);
            endShape();
        
            beginShape();
            vertex(30, 42);      
            vertex(36, 39);        
            vertex(43, 39);
            vertex(50, 42);    
            vertex(52, 46); 
            vertex(52, 50);    
            vertex(49, 55);    
            vertex(42, 59);     
            vertex(29, 61);    
            vertex(27, 57);  
            vertex(42, 54); 
            vertex(45, 51); 
            vertex(45, 48); 
            vertex(42, 45); 
            vertex(36, 45);     
            vertex(28, 49);    
            endShape();
        
            pushMatrix();
            translate(6, 0);
            
            beginShape();
            vertex(43, 66);     
            vertex(35, 58);  
            vertex(28, 58);     
            vertex(35, 67);        
            vertex(44, 76);
            vertex(56, 84);
            vertex(59, 84);   
            vertex(68, 81);      
            vertex(70, 76);      
            vertex(63, 80); 
            vertex(54, 75); 
            vertex(46, 70);     
            endShape();
            
            popMatrix();
            
            pushMatrix();
            translate(0, 3);
            
            beginShape();
            vertex(66.7, 39);     
            vertex(64, 44);  
            vertex(59, 48);     
            vertex(58, 47);
            vertex(60, 39);    
            vertex(58, 38);
            vertex(58, 34);    
            vertex(61, 33);     
            vertex(66, 33);     
            endShape();
           
            popMatrix();
            
            popMatrix();
            
            noStroke();
            fill(171, 171, 171);    
            beginShape();
            vertex(20, 75);      
            vertex(21, 72);        
            vertex(24, 70);
            vertex(25, 60);    
            vertex(25, 47);    
            vertex(19, 47);    
            vertex(18, 45);      
            vertex(28, 40);  
            vertex(30, 38);     
            vertex(32, 38);    
            vertex(31, 60);    
            vertex(31, 70);
            vertex(33, 75);
            endShape();
        
            beginShape();
            vertex(30, 42);      
            vertex(36, 39);        
            vertex(43, 39);
            vertex(50, 42);    
            vertex(52, 46); 
            vertex(52, 50);    
            vertex(49, 55);    
            vertex(42, 59);     
            vertex(29, 61);    
            vertex(27, 57);  
            vertex(42, 54); 
            vertex(45, 51); 
            vertex(45, 48); 
            vertex(42, 45); 
            vertex(36, 45);     
            vertex(28, 49);    
            endShape();
        
            pushMatrix();
            translate(6, 0);
            
            beginShape();
            vertex(43, 66);     
            vertex(35, 58);  
            vertex(28, 58);     
            vertex(35, 67);        
            vertex(44, 76);
            vertex(56, 84);
            vertex(59, 84);   
            vertex(68, 81);      
            vertex(67, 80);      
            vertex(63, 80); 
            vertex(54, 75); 
            vertex(46, 70);     
            endShape();
            
            popMatrix();
            
            pushMatrix();
            translate(0, 3);
            
            beginShape();
            vertex(66.7, 39);     
            vertex(64, 44);  
            vertex(59, 48);     
            vertex(58, 47);
            vertex(60, 39);    
            vertex(57, 38);
            vertex(57, 36);    
            vertex(61, 33);     
            vertex(66, 33);     
            endShape();
            
            popMatrix();
            
            popMatrix();
        
            }
        
            // S //
            {    
        
            pushMatrix();
            translate(3, 0);
            
            pushMatrix();
            translate(-2, 3);
            
            noStroke();
            fill(153, 153, 153);
            beginShape();
            vertex(367, 65);      
            vertex(364, 66);      
            vertex(361, 59);
            vertex(357, 56);
            vertex(348, 55);    
            vertex(344, 57);      
            vertex(343, 61);    
            vertex(346, 64);      
            vertex(358, 68);     
            vertex(368, 73);       
            vertex(373, 78);       
            vertex(375, 85);     
            vertex(374, 91);
            vertex(370, 97);       
            vertex(363, 101); 
            vertex(355, 102);     
            vertex(345, 102);    
            vertex(332, 99);      
            vertex(333, 89);     
            vertex(337, 86);   
            vertex(339, 94); 
            vertex(344, 96); 
            vertex(355, 96); 
            vertex(363, 91);
            vertex(365, 85);
            vertex(362, 80);
            vertex(352, 75);    
            vertex(341, 70);     
            vertex(336, 65);       
            vertex(337, 55);
            vertex(340, 52);        
            vertex(353, 50);
            vertex(359, 50);     
            vertex(365, 48);    
            endShape();
        
            popMatrix();
            
            noStroke();
            fill(171, 171, 171);    
            beginShape();
            vertex(365, 65);      
            vertex(364, 66);      
            vertex(361, 59);
            vertex(357, 56);
            vertex(348, 55);    
            vertex(344, 57);      
            vertex(343, 61);    
            vertex(346, 64);      
            vertex(358, 68);     
            vertex(368, 73);       
            vertex(373, 78);       
            vertex(375, 85);     
            vertex(374, 91);
            vertex(370, 97);       
            vertex(363, 101); 
            vertex(355, 102);     
            vertex(345, 102);    
            vertex(332, 99);      
            vertex(333, 90);     
            vertex(335, 90);   
            vertex(338, 94); 
            vertex(344, 96); 
            vertex(355, 96); 
            vertex(363, 91);
            vertex(365, 85);
            vertex(362, 80);
            vertex(352, 75);    
            vertex(341, 70);     
            vertex(336, 65);       
            vertex(337, 55);
            vertex(340, 52);        
            vertex(353, 50);
            vertex(359, 50);     
            vertex(365, 48);    
            endShape();
            
            popMatrix();
            
            }
            
            }
            
            /**APPRENTICE**/
            {
            
            pushMatrix();
            translate(15, 16);
            scale(0.9);
            
            // A //
            {
            
            pushMatrix();
            translate(-34, 65);
            scale(0.8);
            
            
            pushMatrix();
            translate(-2, 7);
            
            noStroke();
            fill(153, 153, 153);
            beginShape();
            vertex(82, 84);    
            vertex(77, 82);      
            vertex(96, 57);  
            vertex(96, 56);  
            vertex(99, 53);     
            vertex(101, 49);       
            vertex(105, 50);        
            vertex(104, 57); 
            vertex(90, 78);     
            endShape();
        
            beginShape();
            vertex(82, 84);    
            vertex(79, 84);      
            vertex(96, 57);  
            vertex(96, 56);  
            vertex(99, 53);     
            vertex(101, 49);       
            vertex(105, 50);        
            vertex(102, 58); 
            vertex(101, 58);     
            vertex(94, 68);     
            vertex(109, 68);    
            vertex(106, 72);  
            vertex(101, 72.8);  
            vertex(93, 74); 
            vertex(90, 77);     
            endShape();
        
            beginShape();
            vertex(105, 50);    
            vertex(101, 57);      
            vertex(105, 68);
            vertex(112, 79);    
            vertex(117, 83);     
            vertex(121, 83); 
            vertex(129, 80);     
            vertex(128, 77); 
            vertex(125, 78); 
            vertex(119, 73); 
            vertex(110, 60);  
            endShape();
        
            popMatrix();
            
            pushMatrix();
            translate(-3, 5);
            
            noStroke();
            fill(171, 171, 171);    
            beginShape();
            vertex(82, 84);    
            vertex(79, 84);      
            vertex(96, 57);  
            vertex(96, 56);  
            vertex(99, 53);     
            vertex(101, 49);       
            vertex(105, 50);        
            vertex(104, 57); 
            vertex(90, 78);     
            endShape();
        
            beginShape();
            vertex(82, 84);    
            vertex(79, 84);      
            vertex(96, 57);  
            vertex(96, 56);  
            vertex(99, 53);     
            vertex(101, 49);       
            vertex(105, 50);        
            vertex(102, 58); 
            vertex(101, 58);     
            vertex(94, 68);     
            vertex(109, 68);    
            vertex(106, 72);  
            vertex(101, 72.8);  
            vertex(93, 74); 
            vertex(90, 77);     
            endShape();
        
            beginShape();
            vertex(105, 50);    
            vertex(101, 53);      
            vertex(105, 63);
            vertex(112, 76);    
            vertex(117, 82);     
            vertex(121, 83); 
            vertex(125, 81);     
            vertex(131, 80); 
            vertex(125, 79); 
            vertex(119, 73); 
            vertex(110, 60);  
            endShape();
        
            popMatrix();
            
            popMatrix();
            
            }
        
            // P //
            {
            
            pushMatrix();
            translate(1, 2);
            
            noStroke();
            fill(153, 153, 153);
            beginShape();
            vertex(72, 162);    
            vertex(70, 161);      
            vertex(70, 120);  
            vertex(70, 112);
            vertex(64, 112);      
            vertex(63, 108);        
            vertex(74, 106);    
            vertex(77, 107);
            vertex(79, 111);    
            vertex(79, 123);    
            vertex(81, 130);     
            vertex(78, 131);    
            vertex(75.7, 152);      
            endShape();    
            
            pushMatrix();
            translate(46, 67);
            
            beginShape();
            vertex(30, 42);      
            vertex(36, 39);        
            vertex(43, 39);
            vertex(50, 42);    
            vertex(52, 46); 
            vertex(52, 55);
            vertex(50, 61);      
            vertex(47, 64);    
            vertex(39, 66);     
            vertex(29, 66);    
            vertex(27, 63);  
            vertex(37, 63); 
            vertex(42, 61); 
            vertex(45, 56); 
            vertex(45.3, 49); 
            vertex(42, 46);
            vertex(36, 45);    
            vertex(28, 48);    
            endShape(); 
            
            popMatrix();
            
            popMatrix();
            
            noStroke();
            fill(171, 171, 171);    
            beginShape();
            vertex(72, 162);    
            vertex(70, 161);      
            vertex(70, 120);  
            vertex(70, 112);
            vertex(64, 112);      
            vertex(64, 111);        
            vertex(74, 106);    
            vertex(77, 107);
            vertex(78, 111);    
            vertex(78, 123);    
            vertex(79, 130);     
            vertex(77, 131);    
            vertex(74.8, 152);      
            endShape();    
            
            pushMatrix();
            translate(46, 67);
            
            beginShape();
            vertex(30, 42);      
            vertex(36, 39);        
            vertex(43, 39);
            vertex(50, 42);    
            vertex(52, 46); 
            vertex(52, 55);
            vertex(50, 61);      
            vertex(47, 64);    
            vertex(39, 66);     
            vertex(29, 66);    
            vertex(27, 63);  
            vertex(37, 63); 
            vertex(42, 61); 
            vertex(45, 56); 
            vertex(45.3, 49); 
            vertex(42, 46);
            vertex(36, 45);    
            vertex(28, 48);    
            endShape(); 
            
            popMatrix();
            
            }
        
            // P //
            {
        
            pushMatrix();
            translate(41, 0);
        
            pushMatrix();
            translate(1, 2);
            
            noStroke();
            fill(153, 153, 153);
            beginShape();
            vertex(72, 162);    
            vertex(70, 161);      
            vertex(70, 120);  
            vertex(70, 112);
            vertex(64, 112);      
            vertex(63, 108);        
            vertex(74, 106);    
            vertex(77, 107);
            vertex(79, 111);    
            vertex(79, 123);    
            vertex(81, 130);     
            vertex(78, 131);    
            vertex(75.7, 152);      
            endShape();    
            
            pushMatrix();
            translate(46, 67);
            
            beginShape();
            vertex(30, 42);      
            vertex(36, 39);        
            vertex(43, 39);
            vertex(50, 42);    
            vertex(52, 46); 
            vertex(52, 55);
            vertex(50, 61);      
            vertex(47, 64);    
            vertex(39, 66);     
            vertex(29, 66);    
            vertex(27, 63);  
            vertex(37, 63); 
            vertex(42, 61); 
            vertex(45, 56); 
            vertex(45.3, 49); 
            vertex(42, 46);
            vertex(36, 45);    
            vertex(28, 48);    
            endShape(); 
            
            popMatrix();
            
            popMatrix();
            
            noStroke();
            fill(171, 171, 171);    
            beginShape();
            vertex(72, 162);    
            vertex(70, 161);      
            vertex(70, 120);  
            vertex(70, 112);
            vertex(64, 112);      
            vertex(64, 111);        
            vertex(74, 106);    
            vertex(77, 107);
            vertex(78, 111);    
            vertex(78, 123);    
            vertex(79, 130);     
            vertex(77, 131);    
            vertex(74.8, 152);      
            endShape();    
            
            pushMatrix();
            translate(46, 67);
            
            beginShape();
            vertex(30, 42);      
            vertex(36, 39);        
            vertex(43, 39);
            vertex(50, 42);    
            vertex(52, 46); 
            vertex(52, 55);
            vertex(50, 61);      
            vertex(47, 64);    
            vertex(39, 66);     
            vertex(29, 66);    
            vertex(27, 63);  
            vertex(37, 63); 
            vertex(42, 61); 
            vertex(45, 56); 
            vertex(45.3, 49); 
            vertex(42, 46);
            vertex(36, 45);    
            vertex(28, 48);    
            endShape(); 
            
            popMatrix();
            
            popMatrix();
            
            }
            
            // R //
            {
        
            pushMatrix();
            translate(132, 73);
            scale(0.8);
            
            pushMatrix();
            translate(-2, 3);
            
            noStroke();
            fill(153, 153, 153);
            beginShape();
            vertex(21, 75);      
            vertex(21, 72);        
            vertex(24, 71);
            vertex(25, 60);    
            vertex(25, 47);    
            vertex(19, 47);    
            vertex(19, 43);      
            vertex(28, 41);  
            vertex(30, 38);     
            vertex(32, 38);    
            vertex(31, 60);    
            vertex(36, 72);
            vertex(35, 75);
            endShape();
        
            beginShape();
            vertex(30, 42);      
            vertex(36, 39);        
            vertex(43, 39);
            vertex(50, 42);    
            vertex(52, 46); 
            vertex(52, 50);    
            vertex(49, 55);    
            vertex(42, 59);     
            vertex(29, 61);    
            vertex(27, 57);  
            vertex(42, 54); 
            vertex(45, 51); 
            vertex(45, 48); 
            vertex(42, 45); 
            vertex(36, 45);     
            vertex(28, 49);    
            endShape();
        
            pushMatrix();
            translate(6, 0);
            
            beginShape();
            vertex(43, 66);     
            vertex(35, 58);  
            vertex(28, 58);     
            vertex(35, 67);        
            vertex(44, 76);
            vertex(56, 84);
            vertex(59, 84);   
            vertex(68, 81);      
            vertex(70, 76);      
            vertex(63, 80); 
            vertex(54, 75); 
            vertex(46, 70);     
            endShape();
            
            popMatrix();
            
            popMatrix();
            
            noStroke();
            fill(171, 171, 171);    
            beginShape();
            vertex(20, 75);      
            vertex(21, 72);        
            vertex(24, 70);
            vertex(25, 60);    
            vertex(25, 47);    
            vertex(19, 47);    
            vertex(18, 45);      
            vertex(28, 40);  
            vertex(30, 38);     
            vertex(32, 38);    
            vertex(31, 60);    
            vertex(31, 70);
            vertex(33, 75);
            endShape();
        
            beginShape();
            vertex(30, 42);      
            vertex(36, 39);        
            vertex(43, 39);
            vertex(50, 42);    
            vertex(52, 46); 
            vertex(52, 50);    
            vertex(49, 55);    
            vertex(42, 59);     
            vertex(29, 61);    
            vertex(27, 57);  
            vertex(42, 54); 
            vertex(45, 51); 
            vertex(45, 48); 
            vertex(42, 45); 
            vertex(36, 45);     
            vertex(28, 49);    
            endShape();
        
            pushMatrix();
            translate(6, 0);
            
            beginShape();
            vertex(43, 66);     
            vertex(35, 58);  
            vertex(28, 58);     
            vertex(35, 67);        
            vertex(44, 76);
            vertex(56, 84);
            vertex(59, 84);   
            vertex(68, 81);      
            vertex(67, 80);      
            vertex(63, 80); 
            vertex(54, 75); 
            vertex(46, 70);     
            endShape();
            
            popMatrix();
            
            popMatrix();
        
            
            }
        
            // E //
            {
        
            pushMatrix();
            translate(43, 63);
            scale(0.8);
            
            
            pushMatrix();
            translate(0, 4);
            
            fill(153, 153, 153);
            beginShape();
            vertex(212, 68); 
            vertex(215, 67);     
            vertex(216, 62); 
            vertex(219, 55); 
            vertex(219, 50);    
            vertex(215, 54); 
            vertex(215, 55); 
            vertex(213, 56);    
            vertex(208, 55);       
            vertex(199, 56);      
            vertex(192, 59); 
            vertex(187, 64); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(190, 86);   
            vertex(196, 88);     
            vertex(206, 88);     
            vertex(215, 87); 
            vertex(224, 82);     
            vertex(224, 79);    
            vertex(220, 76); 
            vertex(216, 82); 
            vertex(205, 83); 
            vertex(198, 82); 
            vertex(193, 78); 
            vertex(192, 73);  
            vertex(192, 69);      
            vertex(194, 66);     
            vertex(198, 63); 
            vertex(205, 62);     
            vertex(210, 64);    
            vertex(211, 64);     
            endShape();    
        
            beginShape();
            vertex(212, 75);     
            vertex(188, 75); 
            vertex(189, 71);     
            vertex(212, 71);  
            vertex(216, 69);     
            vertex(217, 69);     
            vertex(217, 75);      
            vertex(216.4, 80);  
            vertex(215, 80);
            vertex(215, 78);
            endShape();    
            
            popMatrix();
            
            fill(171, 171, 171);    
            beginShape();
            vertex(212, 68); 
            vertex(214, 67);     
            vertex(215, 62); 
            vertex(218, 55);    
            vertex(217, 54); 
            vertex(215, 55); 
            vertex(213, 56);    
            vertex(208, 55);       
            vertex(199, 56);      
            vertex(192, 59); 
            vertex(187, 64); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(190, 86);   
            vertex(196, 88);     
            vertex(206, 88);     
            vertex(215, 87); 
            vertex(224, 82);     
            vertex(224, 79);    
            vertex(220, 80); 
            vertex(216, 82); 
            vertex(205, 83); 
            vertex(198, 82); 
            vertex(193, 78); 
            vertex(192, 73);  
            vertex(192, 69);      
            vertex(194, 66);     
            vertex(198, 63); 
            vertex(205, 62);     
            vertex(210, 64);    
            vertex(211, 64);     
            endShape();    
        
            beginShape();
            vertex(212, 76);     
            vertex(188, 76); 
            vertex(189, 71);     
            vertex(212, 71);  
            vertex(216, 69);     
            vertex(217, 69);     
            vertex(217, 75);      
            vertex(216.4, 80);  
            vertex(215, 80);
            vertex(215, 78);
            endShape();    
            
            popMatrix();
            
            }
        
            // N //
            {
        
            pushMatrix();
            translate(122, 63);    
            scale(0.8);
            
            pushMatrix();
            translate(0, 3);
            
            fill(153, 153, 153);
            beginShape();
            vertex(144, 87);       
            vertex(132, 87); 
            vertex(132, 83);  
            vertex(134, 84); 
            vertex(134.9, 67); 
            vertex(136, 61); 
            vertex(131, 62); 
            vertex(130, 59);     
            vertex(138, 57);     
            vertex(142, 55);      
            vertex(145, 55);
            vertex(143.7, 76);    
            vertex(144, 84); 
            vertex(148, 82);     
            vertex(148, 87);      
            endShape();    
            
            beginShape();
            vertex(152, 56);    
            vertex(144, 59);      
            vertex(143, 69);       
            vertex(148, 62); 
            vertex(154, 61); 
            vertex(156, 61);     
            vertex(160, 64);       
            vertex(161, 67);
            vertex(161.6, 75);    
            vertex(162, 84);
            vertex(157, 83);  
            vertex(158, 87);      
            vertex(173, 86.6);    
            vertex(175, 83); 
            vertex(172, 84);
            vertex(170.5, 76);     
            vertex(170, 67);     
            vertex(169, 62);         
            vertex(164, 56);  
            vertex(156, 55);      
            endShape();      
            
            popMatrix();
            
            fill(171, 171, 171);    
            beginShape();
            vertex(143, 87);       
            vertex(132, 87);    
            vertex(132, 85);  
            vertex(136, 84); 
            vertex(137.4, 67); 
            vertex(138, 61); 
            vertex(131, 62); 
            vertex(130, 59);     
            vertex(138, 57);     
            vertex(142, 55);      
            vertex(145, 55);
            vertex(143.7, 76);    
            vertex(144, 84); 
            vertex(148, 86);     
            vertex(147, 87);      
            endShape();    
            
            beginShape();
            vertex(152, 56);    
            vertex(144, 59);      
            vertex(143, 69);       
            vertex(148, 62); 
            vertex(154, 61); 
            vertex(156, 61);     
            vertex(161, 64);       
            vertex(162, 67);
            vertex(163.2, 75);    
            vertex(163, 84);
            vertex(157, 86);  
            vertex(159, 87);      
            vertex(178, 86.6);    
            vertex(171, 87); 
            vertex(174, 86); 
            vertex(170, 84);
            vertex(170.5, 76);     
            vertex(170, 67);     
            vertex(169, 62);         
            vertex(164, 56);  
            vertex(156, 55);      
            endShape();      
            
            popMatrix();
            
        
            }
        
            // T //
            {
        
            pushMatrix();
            translate(255, 65);
            scale(0.9);
        
            pushMatrix();
            translate(0, 3);
            
            noStroke();
            fill(153, 153, 153);    
            beginShape();
            vertex(17, 75);      
            vertex(18, 70);        
            vertex(23.3, 71);
            vertex(24.5, 60);    
            vertex(25, 50);    
            vertex(21, 50);    
            vertex(18, 50);      
            vertex(13, 54);
            vertex(12, 50);    
            vertex(13, 48); 
            vertex(12, 42);     
            vertex(13, 42);    
            vertex(18, 44);     
            vertex(40, 44);        
            vertex(43, 42);       
            vertex(42, 48);     
            vertex(43, 53);        
            vertex(42, 54);      
            vertex(39, 50);    
            vertex(33, 50);     
            vertex(33, 59);    
            vertex(33, 60);    
            vertex(33, 71);
            vertex(38, 73);
            vertex(37, 76);    
            endShape();
            
            popMatrix();
            
            noStroke();
            fill(153, 153, 153);    
            fill(171, 171, 171);    
            beginShape();
            vertex(17, 75);      
            vertex(18, 73);        
            vertex(24.4, 71);
            vertex(25.1, 60);    
            vertex(25, 50);    
            vertex(21, 50);    
            vertex(18, 50);      
            vertex(13, 54);
            vertex(12, 50);    
            vertex(13, 48); 
            vertex(12, 42);     
            vertex(13, 42);    
            vertex(18, 44);     
            vertex(40, 44);        
            vertex(43, 42);       
            vertex(42, 48);     
            vertex(43, 53);        
            vertex(42, 54);      
            vertex(39, 50);    
            vertex(33, 50);     
            vertex(33, 59);    
            vertex(33, 60);    
            vertex(33, 71);
            vertex(37, 73);
            vertex(37, 76);    
            endShape();
            
            popMatrix();
            
            }
        
            // I //
            {
            
            pushMatrix();
            translate(284, 73);
            scale(0.8);
        
            pushMatrix();
            translate(-1, 3);
            
            noStroke();
            fill(153, 153, 153);
            beginShape();
            vertex(20, 75);      
            vertex(21, 72);        
            vertex(24, 70);
            vertex(25, 60);    
            vertex(25, 53);    
            vertex(21, 51);    
            vertex(18, 51);      
            vertex(19, 48);  
            vertex(28, 47);     
            vertex(33, 45);    
            vertex(32, 60);    
            vertex(35, 71);
            vertex(35, 75);
            endShape();
            
            pushMatrix();
            translate(2, -2);
            
            beginShape();
            vertex(20, 36);        
            vertex(19, 40);      
            vertex(20, 42);
            vertex(24, 45);   
            vertex(29, 44);
            vertex(31, 38);    
            vertex(26, 33);      
            endShape();
            
            popMatrix();
            
            popMatrix();
            
            noStroke();
            fill(171, 171, 171);    
            beginShape();
            vertex(20, 75);      
            vertex(21, 72);        
            vertex(24, 70);
            vertex(25, 60);    
            vertex(25, 53);    
            vertex(21, 51);    
            vertex(18, 51);      
            vertex(19, 49);  
            vertex(28, 47);     
            vertex(33, 45);    
            vertex(32, 60);    
            vertex(33, 70);
            vertex(35, 75);
            endShape();
            
            pushMatrix();
            translate(2, -2);
            
            beginShape();
            vertex(20, 36);        
            vertex(19, 40);      
            vertex(20, 42);
            vertex(24, 45);   
            vertex(29, 44);
            vertex(31, 38);    
            vertex(26, 33);      
            endShape();
            
            popMatrix();
            
            popMatrix();
            
            }
        
            // C //
            {
        
            pushMatrix();
            translate(167, 62);
            scale(0.8);
        
            pushMatrix();
            translate(-2, 4);
            
            fill(153, 153, 153);
            beginShape();
            vertex(213, 68); 
            vertex(217, 67);     
            vertex(218, 62); 
            vertex(218, 55);    
            vertex(214, 54); 
            vertex(213, 56);    
            vertex(208, 55);       
            vertex(199, 56);      
            vertex(192, 59); 
            vertex(187, 64); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(190, 86);   
            vertex(196, 88);     
            vertex(207, 89);     
            vertex(217, 87); 
            vertex(219, 84);     
            vertex(219, 75);    
            vertex(215, 75); 
            vertex(214, 82); 
            vertex(209, 83); 
            vertex(205, 84); 
            vertex(198, 81); 
            vertex(195, 77);    
            vertex(196, 69);      
            vertex(196, 66);     
            vertex(199, 63); 
            vertex(205, 62);     
            vertex(210, 63);    
            vertex(212, 64);     
            endShape();    
            
            popMatrix();
            
            fill(171, 171, 171);    
            beginShape();
            vertex(213, 68); 
            vertex(216, 67);     
            vertex(217, 62); 
            vertex(218, 55);    
            vertex(214, 54); 
            vertex(213, 56);    
            vertex(208, 55);       
            vertex(199, 56);      
            vertex(192, 59); 
            vertex(187, 64); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(190, 86);   
            vertex(196, 88);     
            vertex(207, 89);     
            vertex(217, 87); 
            vertex(219, 84);     
            vertex(219, 75);    
            vertex(215, 75); 
            vertex(214, 82); 
            vertex(209, 83); 
            vertex(205, 84); 
            vertex(198, 81); 
            vertex(195, 77);    
            vertex(196, 69);      
            vertex(196, 66);     
            vertex(199, 63); 
            vertex(205, 62);     
            vertex(210, 63);    
            vertex(212, 64);     
            endShape();    
            
            popMatrix();
            
            }
        
            // E //
            {
        
            pushMatrix();
            translate(200, 62);
            scale(0.8);
        
            pushMatrix();
            translate(-2, 4);
            
            fill(153, 153, 153);
            beginShape();
            vertex(212, 68); 
            vertex(215, 67);     
            vertex(216, 62); 
            vertex(219, 55); 
            vertex(219, 50);    
            vertex(215, 54); 
            vertex(215, 55); 
            vertex(213, 56);    
            vertex(208, 55);       
            vertex(199, 56);      
            vertex(192, 59); 
            vertex(187, 64); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(190, 86);   
            vertex(196, 88);     
            vertex(206, 88);     
            vertex(215, 87); 
            vertex(224, 82);     
            vertex(224, 79);    
            vertex(220, 76); 
            vertex(216, 82); 
            vertex(205, 83); 
            vertex(198, 82); 
            vertex(193, 78); 
            vertex(192, 73);  
            vertex(192, 69);      
            vertex(194, 66);     
            vertex(198, 63); 
            vertex(205, 62);     
            vertex(210, 64);    
            vertex(211, 64);     
            endShape();    
        
            beginShape();
            vertex(212, 75);     
            vertex(188, 75); 
            vertex(189, 71);     
            vertex(212, 71);  
            vertex(216, 69);     
            vertex(217, 69);     
            vertex(217, 75);      
            vertex(216.4, 80);  
            vertex(215, 80);
            vertex(215, 78);
            endShape();    
            
            popMatrix();
            
            fill(171, 171, 171);    
            beginShape();
            vertex(212, 68); 
            vertex(214, 67);     
            vertex(215, 62); 
            vertex(218, 55);    
            vertex(217, 54); 
            vertex(215, 55); 
            vertex(213, 56);    
            vertex(208, 55);       
            vertex(199, 56);      
            vertex(192, 59); 
            vertex(187, 64); 
            vertex(185, 72); 
            vertex(186, 80);
            vertex(190, 86);   
            vertex(196, 88);     
            vertex(206, 88);     
            vertex(215, 87); 
            vertex(224, 82);     
            vertex(224, 79);    
            vertex(220, 80); 
            vertex(216, 82); 
            vertex(205, 83); 
            vertex(198, 82); 
            vertex(193, 78); 
            vertex(192, 73);  
            vertex(192, 69);      
            vertex(194, 66);     
            vertex(198, 63); 
            vertex(205, 62);     
            vertex(210, 64);    
            vertex(211, 64);     
            endShape();    
        
            beginShape();
            vertex(212, 76);     
            vertex(188, 76); 
            vertex(189, 71);     
            vertex(212, 71);  
            vertex(216, 69);     
            vertex(217, 69);     
            vertex(217, 75);      
            vertex(216.4, 80);  
            vertex(215, 80);
            vertex(215, 78);
            endShape();    
            
            popMatrix();
            
            }
            
            popMatrix();
            
            }
        
            popMatrix();    
            
        };
        
        RAtitleShadow(46, 6);
        filter(BLUR, 3.5);
        
        RAtitle(41, 0, 1.0);
        
        return get();    
    } ());
    var ground = (function() {
        background(0,0);
        
        noStroke();
        fill(86, 113, 153);
        rect(0, 253, 500, 600);
    
        for (var j = 0; j < 3; j++) {
            for (var i = 1; i < 14; i += 1) {
                noStroke();
                fill(0, 50);
                image(MaskedBush, i*25 + -108, j*29 + 155, 500, 410);
                image(MaskedBush, i*20 + -78, j*47 + 154, 500, 364);     
            
            }
        
        }
    
    
        for (var j = 0; j < 8; j++) {
            for (var i = 1; i < 25; i += 1) {
                stroke(143, 181, 201);
                noFill();
                arc(i*17 + 144, j*8 + 347, 48, 152, 32, 66);
                arc(i*17 + 140, j*8 + 404, 62, 170, 32, 66);
                arc(i*17 + 140, j*8 + 468, 67, 170, 32, 66);
    
            }
        
        }
    
        for (var j = 0; j < 8; j++) {
            for (var i = 1; i < 48; i += 1) {
                noFill();
                arc(i*8 + 152, j*8 + 342, 48, 152, 116, 141);        
                arc(i*8 + 169, j*8 + 409, 63, 152, 116, 141);   
                arc(i*8 + 169, j*8 + 468, 63, 152, 116, 141); 
    
            }
        
        }
        
        noStroke();
        image(MaskedBush, -58, 116, 500, 410);
        image(MaskedBush, -36, 101, 500, 410);
        image(MaskedBush, -65, 101, 500, 410);
        image(MaskedBush, -96, 118, 500, 410);
        image(MaskedBush, 29, 96, 500, 410);
        image(MaskedBush, -38, 263, 500, 410);
        image(MaskedBush, 14, 284, 500, 410);
        image(MaskedBush, 72, 284, 500, 410);
        image(MaskedBush, 49, 317, 500, 410);
        image(MaskedBush, 110, 317, 500, 410);
        image(MaskedBush, 166, 357, 500, 410);
        image(MaskedBush, 82, 381, 500, 410);
    
        
        return get();
        
    } ());
    var arch = (function() {
        background(0,0);
        
        pushMatrix();
        translate(0, 342);
        
        strokeWeight(14);
        stroke(99, 103, 122);
        noFill();    
        arc(250, -14, 365, 236, 8, 173);
        arc(250, -14, 342, 236, 8, 173);
        arc(250, -14, 166, 61, 8, 173);
        
        for (var j = 0; j < 11; j += 1){
            
            pushMatrix();
            translate(249, -107);
            rotate(j*-32);
            scale(0.6);
        
            rotate(164);    
            strokeWeight(5);
            arc(249, 186, 83, 83, 89, 272);
            arc(164, 186, 83, 83, -84, 86);
            arc(209, 145, 83, 83, 5, 179);
            arc(209, 228, 83, -83, 3, 177);
            arc(208, 185, 120, 120, -104, 272);
            arc(208, 185, 127, 127, -104, 272);
            arc(183, 294, 98, 98, 145, 328); 
            arc(181, 293, 88, 96, 145, 328);      
            popMatrix();
            
        }
    
        filter(BLUR, 1.7);
        
        popMatrix();
        
        return get();
        
    } ());
    var MaskedLtree = (function() {
        background(0,0);
        
        var msk = createGraphics(width,height, P2D);
        msk.rectMode(CENTER);
        
        msk.background(0);
        
        msk.noStroke();
        msk.fill(255);
        msk.beginShape();
            msk.vertex(500, -12);
            msk.vertex(500, 467);    
            msk.vertex(468, 459);    
            msk.vertex(425, 457);    
            msk.vertex(417, 454); 
            msk.vertex(425, 429); 
            msk.vertex(434, 382); 
            msk.vertex(435, 377); 
            msk.vertex(437, 374);
            msk.vertex(450, 309);
            msk.vertex(451, 283);
            msk.vertex(442, 233);
            msk.vertex(428, 143);
            msk.vertex(423, 110);
            msk.vertex(418, 63);
            msk.vertex(413, 29);    
            msk.vertex(407, 0);     
        msk.endShape();
        
        msk = msk.get();
        
        var bkg = createGraphics(width, height, P2D);
        
        bkg.rectMode(CENTER);
        
        bkg.noStroke();
        bkg.fill(45, 50, 82);
        bkg.rect(250,300,500,600);
        
        // wood texture 1
        bkg.pushMatrix();
        bkg.translate(0, -286);
        bkg.rotate(-0.1);
            for (var i = 0; i < 1000; i+=1) {
                var x = i * 50;
                
                bkg.fill(25, 29, 56,150);        
                bkg.rect(random(369, width), random(300, height), 1.9, 12);
                bkg.rect(random(369, width), random(300, height), 3.4, 5);
            }
        bkg.popMatrix();
        
        // wood texture 2
        bkg.pushMatrix();
        bkg.translate(63, -150);
        bkg.rotate(0.1);
            for (var i = 0; i < 1000; i+=1) {
                var x = i * 50;
         
                bkg.rect(random(369, width), random(362, height), 1.9, 12);
                bkg.rect(random(369, width), random(391, height), 3.4, 5);
            }
        bkg.popMatrix();
        
        bkg = bkg.get();
        bkg.mask(msk);
        
        image(bkg,0,0);
        
        return get();
    })();
    var Ranger = (function() {
    background(0, 0);
        
        //quiver and arrows
        {
    
        Arrow(21, 44, 1.4, 15); 
        Arrow(37, 48, 1.4, 15);    
        Arrow(22, 28, 1.4, 18);
        Arrow(37, 16, 1.4, 20);
        Arrow(43, 27, 1.4, 18);
        Arrow(13, 24, 1.4, 18);
        Arrow(-11, 45, 1.4, 13);
        Arrow(46, 35, 1.4, 14);
        Arrow(18, 44, 1.4, 15); 
        
        fill(140, 140, 140);
        quad(118, 213, 137, 145, 142, 148, 114, 246);
        
        pushMatrix();
        rotate(2.7);
        
        fill(20, 11, 11);
        rect(86, 258, 83, 20, 3);
        
        popMatrix();
    
        image(quiverBlur, 0, 0);
        
        
        }    
        
        //Ranger
        {
        
        //main shape
        {
        
        noStroke();
        fill(65, 70, 133);
        fill(3, 3, 3);    
        beginShape();
        vertex(0, 168);
        vertex(0, 600);
        vertex(224, 600);
        vertex(220, 555);
        vertex(218, 531);
        vertex(212, 521);
        vertex(205, 515);
        vertex(205, 508);
        vertex(207, 485);
        vertex(205, 473);
        
        vertex(200, 468);
        vertex(198, 464);
        vertex(199, 430);
        vertex(197, 425);
        vertex(197, 422);
        vertex(198, 409);
        vertex(200, 393);
        vertex(207, 382);
        vertex(221, 368);
        vertex(230, 354);
        
        vertex(233, 349);
        vertex(224, 353);
        vertex(203, 347);
        vertex(193, 334);
        vertex(192, 321);
        vertex(192, 305);
        vertex(201, 297);
        vertex(208, 293);
        vertex(211, 293);
        vertex(191, 292);
        
        vertex(149, 280);
        vertex(120, 279);
        vertex(103, 279);
        vertex(86, 239);
        vertex(76, 223);
        vertex(69, 213);
        vertex(50, 186);
        vertex(41, 186);
        vertex(34, 180);
        vertex(23, 173);
        vertex(7, 170);
        endShape();
        
        }
    
        //blue parts of cloak + arm guard
        {
        
        //Arm
        {
        
        noStroke();
        image(MaksedArm, 0, 0);    
    
        //arm guard
        fill(20, 17, 17);
        beginShape();
        vertex(220, 290);
        vertex(207, 293);
        vertex(201, 298);
        vertex(196, 306);    
        vertex(195, 322);  
        vertex(198, 335);     
        vertex(209, 348);     
        vertex(214, 351);     
        vertex(222, 353);    
        vertex(235, 350);     
        vertex(248, 344);  
        vertex(262, 336);  
        vertex(277, 327);  
        vertex(270, 273);
        vertex(237, 286);
        endShape();
        
        fill(255, 255, 255, 50);
        beginShape();
        vertex(222, 351);    
        vertex(235, 350);     
        vertex(248, 344);  
        vertex(262, 336); 
        vertex(277, 327);
        vertex(277, 323);    
        vertex(253, 336.4);
        vertex(237, 346);
        endShape();    
        
        pushMatrix();
        translate(-3, 0);
        
        beginShape();
        vertex(253, 291);
        vertex(240, 284);
        vertex(248, 293);
        vertex(248, 306);
        vertex(261, 314);
        vertex(261, 318);
        vertex(248, 314);
        vertex(242, 309);
        vertex(239, 301);
        vertex(239, 293);
        endShape();    
        
        popMatrix();
        
        image(BluredArmGuard, -4, 3);    
        
        }
        
        //hood
        {
        
        image(MaksedHood, 0, 0);
        
        }
        
        //shoulder strap
        {
        
        image(MaskedStrap, -231, 48);    
        
        pushMatrix();
        translate(-229, 48);
        
        fill(0, 4, 59);
        beginShape();
        vertex(376, 260);
        vertex(357, 279); 
        vertex(359, 273);       
        vertex(377, 257);    
        vertex(390, 256);      
        vertex(405, 250);
        vertex(414, 246);    
        vertex(428, 243);      
        vertex(433, 242);     
        vertex(414, 246); 
        vertex(387, 258); 
        endShape();
        
        popMatrix();
    
        pushMatrix();
        translate(0, 1);
        rotate(75);
        
        strokeWeight(0.5);
        //stroke(80, 69, 125);
        fill(78, 74, 112);
        ellipse(329, -96, 3, 6);
        ellipse(331, -78, 3, 6);
        ellipse(308, -65, 3, 6);
        
        fill(65, 61, 102); 
        ellipse(308, -49, 3, 6);
        ellipse(321, -53, 3, 6);
        ellipse(332, -61, 3, 6);
    
        fill(41, 39, 64); 
        ellipse(309, -31, 4, 6);
        ellipse(339, -46, 4, 6);    
        popMatrix();
        
        noStroke();
    
        pushMatrix();
        rotate(75);
        
        strokeWeight(0.5);
        //stroke(80, 69, 125);
        fill(100, 94, 153);
        ellipse(329, -96, 3, 6);
        ellipse(331, -78, 3, 6);
        ellipse(308, -65, 3, 6);
        
        fill(77, 70, 133);
        ellipse(308, -49, 3, 6);
        ellipse(321, -53, 3, 6);
        ellipse(332, -61, 3, 6);
    
        fill(34, 31, 64);
        ellipse(309, -31, 4, 6);
        ellipse(339, -46, 4, 6);    
        popMatrix();
        
        }
        
        //cloak shadows
        {
        
        image(DCloakShadows, 0, 0);    
        image(BCloakShadows, 0, 0);
        image(bluredHood, 0, 0);
        
        }
        
        }
        
        }
        
        //bow and arrow
        {
        
        //Arrow
        pushMatrix();
        translate(-24, -49);
        scale(1.1);    
        rotate(3.5);
        image(MaskedArrow, 0, 0);    
        
        //arrow tip
        pushMatrix();
        translate(2, 3.5);
        rotate(-1);
        
        fill(115, 115, 115);
        triangle(361, 252, 330, 243, 333, 274);
        triangle(361, 252, 330, 243, 333, 274);
        
        arc(334, 258, 25, 31, -272, -105);
        
        pushMatrix();
        rotate(-38);
        arc(112, 420, 36, -13, -179, 0);    
        popMatrix();
    
        pushMatrix();
        rotate(16);
        arc(401, 143, 31, 9, -179, 0);    
        popMatrix();
        
        popMatrix();
        
        pushMatrix();
        translate(-1, 3.5);
        rotate(-1);
        
        fill(130, 130, 130);
        triangle(361, 252, 330, 243, 333, 274);
        triangle(361, 252, 330, 243, 333, 274);
        
        arc(334, 258, 25, 31, -272, -105);
        
        pushMatrix();
        rotate(-38);
        arc(112, 420, 36, -13, -179, 0);    
        popMatrix();
    
        pushMatrix();
        rotate(16);
        arc(401, 143, 31, 8, -179, 0);    
        popMatrix();
        
        popMatrix();
        
        pushMatrix();
        rotate(-11);
        
        fill(0, 0, 0, 30);
        rect(279, 300, 9, 31);
        
        popMatrix();
        
        fill(168, 139, 116);
        quad(343, 252, 345, 259, 325, 263, 324, 256);
        quad(300, 259, 302, 266, 325, 263, 326, 254);    
        
        ellipse(304, 262, 12, 8.8);
    
        fill(148, 123, 103);
        quad(343, 252, 345, 259, 325, 263, 324, 254);
    
        ellipse(329, 259, 12, 8.8);
    
        fill(128, 103, 84);    
        arc(347, 254.1, 5, 7, 80, 249);        
     
        noStroke();
        fill(0, 0, 0, 25);
        quad(25, 313, 25, 313, 330, 262, 329, 259); 
        
        pushMatrix();
        rotate(-11);
        
        for (var j = 0; j < 1; j++) {
            for (var i = 1; i < 6; i += 1) {
                noStroke();
        
                stroke(112, 95, 66);
                noFill();
                arc(i*2.0 + 276, j*70 + 316, 7, 31, 91, 270);
                
                stroke(92, 77, 53);
                arc(i*2.6 + 275, j*70 + 316, 7, 31, 91, 270);     
            
            }
        
        }
        
        popMatrix();
        
        popMatrix();
        
        popMatrix();
        
        //top half
        pushMatrix();
        translate(0, 2);
        scale(0.97);
        rotate(0.2);
        
        
        fill(135, 86, 43);    
        noStroke();
        beginShape();
        vertex(8, -4);    
        vertex(102, 47);    
        vertex(146, 79); 
        vertex(165, 96); 
        vertex(191, 126); 
        vertex(208, 153);         
        vertex(230, 198);           
        vertex(242, 232);         
        vertex(248, 252);  
        vertex(255, 252);    
        vertex(279, 242);        
        vertex(272, 217);
        vertex(260, 185);        
        vertex(244, 151);          
        vertex(229, 128);         
        vertex(200, 93);          
        vertex(175, 69);          
        vertex(151, 51);           
        vertex(121, 32);        
        vertex(82, 12);        
        vertex(49, -3);           
        endShape();    
        
        image(MaskedBowTop, 0, 0, 500, 600);
    
        fill(117, 78, 43);    
        noStroke();
        beginShape();
        vertex(15, -4);    
        vertex(109, 47);    
        vertex(152, 79); 
        vertex(171, 96); 
        vertex(197, 126); 
        vertex(215, 153);         
        vertex(234, 198);           
        vertex(247, 232);         
        vertex(252, 252);  
        vertex(255, 252);    
        vertex(251, 242);        
        vertex(244, 217);
        vertex(231, 185);        
        vertex(216, 151);          
        vertex(201, 128);         
        vertex(170, 93);          
        vertex(142, 69);          
        vertex(115, 51);           
        vertex(84, 32);        
        vertex(46, 12);        
        vertex(15, -3);           
        endShape(); 
    
        beginShape();
        vertex(48, -4);    
        vertex(116, 30);    
        vertex(177, 71); 
        vertex(200, 96); 
        vertex(226, 126); 
        vertex(244, 153);         
        vertex(263, 198);           
        vertex(275, 232);         
        vertex(278, 245);           
        vertex(279, 242);        
        vertex(272, 217);
        vertex(260, 185);        
        vertex(244, 151);          
        vertex(229, 128);         
        vertex(200, 93);          
        vertex(175, 69);          
        vertex(151, 51);           
        vertex(121, 32);        
        vertex(82, 12);        
        vertex(49, -3);           
        endShape();
    
        fill(135, 86, 43);    
        beginShape();
        vertex(305, 377);    
        vertex(309, 373);    
        vertex(347, 409); 
        vertex(358, 431); 
        vertex(375, 465); 
        vertex(387, 501); 
        vertex(386, 514); 
        vertex(385, 547);
        vertex(398, 614);
        vertex(376, 614);
        vertex(371, 560);
        vertex(367, 540);
        vertex(356, 497);         
        vertex(339, 448);         
        endShape();
        
        //bottom half
        image(MaskedBowBottom, 0, -75, 500, 680);    
        
        //hand and handle
        fill(168, 129, 88);    
        beginShape();
        vertex(288, 350);    
        vertex(305, 378);    
        vertex(333, 363); 
        vertex(323, 348); 
        vertex(311, 334);
        vertex(296, 309);     
        vertex(287, 281);      
        vertex(284, 264);
        vertex(255.2, 250);      
        vertex(248, 252);      
        vertex(252, 271);      
        vertex(257, 289);    
        vertex(266, 313);   
        vertex(275, 331);    
        endShape();
    
        image(MaskedBowHandle, 0, 0);
    
        fill(186, 153, 125);
        rect(378, 596, 22.26, 60);    
        
        fill(184, 142, 97);    
    
        popMatrix();
        
        
        
        
        
        }
    
        //hand
        {
        
        pushMatrix();
        translate(-3, 0);
        
        image(maskedHand, 0, 0);    
        
        noStroke();
        fill(199, 137, 90);
        beginShape();
        vertex(262, 316);
        vertex(263, 313);
        vertex(263, 312);
        vertex(257, 307);
        vertex(256, 304);
        vertex(258, 300);
        
        vertex(257, 296);  
        vertex(254, 295);  
        
        vertex(240, 294);  
        vertex(248, 272);
        vertex(252, 280);
        vertex(262, 282);
        vertex(272, 284);
        vertex(276, 287);
        vertex(277, 278);
        vertex(279, 265);
        vertex(288, 263.9);
        vertex(300, 262.9);
        vertex(301, 265);    
        vertex(302, 269); 
        vertex(304, 273); 
        vertex(308, 275);
        vertex(312, 279);
        vertex(313, 283);
        vertex(312, 288);    
        vertex(312, 287);
        vertex(313, 291);
        vertex(317, 298);
        vertex(318, 302);
        vertex(318, 307);
        vertex(318, 310);
        vertex(321, 315);
        vertex(321, 315);
        vertex(321, 322);
        vertex(320, 323);
        vertex(318, 326);
        vertex(300, 339);
        vertex(292, 340);
        vertex(283, 340);
        vertex(281, 340);
        vertex(275, 335);
        vertex(273, 333);
        vertex(272, 329);
        vertex(273, 326);
        vertex(266, 323);
        vertex(262, 318);
        endShape();
    
        image(bluredHand, 2, 1);
        
        //thumb line
        fill(0, 0, 0, 70);
        beginShape();
        vertex(254, 296);
        vertex(251, 294);
        vertex(246, 294);  
        vertex(251, 293);  
        vertex(254, 295); 
        vertex(258, 298);      
        vertex(264, 299);  
        vertex(269, 298); 
        vertex(273, 297); 
        vertex(276, 294); 
        vertex(276, 289); 
        vertex(273, 284); 
        vertex(268, 282.7); 
        vertex(262, 282);
        vertex(271, 284);
        vertex(274, 286);
        vertex(275, 290);
        vertex(275, 292);
        vertex(275, 294);    
        vertex(272, 297);       
        vertex(262, 299);     
        vertex(257, 297);      
        vertex(255, 297);     
        endShape();
        
        //pointer finger lines
        beginShape();
        vertex(278, 268);
        vertex(276, 283);  
        vertex(276, 286); 
        vertex(277, 282);
        vertex(278, 275); 
        vertex(279, 270); 
        endShape();    
        
        beginShape();
        vertex(297, 279);
        vertex(297, 280);  
        vertex(294, 285); 
        vertex(292, 288); 
        vertex(290, 290); 
        vertex(283, 300); 
        vertex(281, 301); 
        vertex(280, 301);
        vertex(270, 302);     
        vertex(261, 300);     
        vertex(273, 301);
        vertex(281, 300);  
        vertex(284, 297);  
        vertex(290, 288);  
        vertex(297, 279);  
        endShape();    
        
        //middle finger
        beginShape();
        vertex(306, 296);
        vertex(302, 302); 
        vertex(300, 305); 
        vertex(291, 311); 
        vertex(288, 312); 
        vertex(284, 313);     
        vertex(273, 315); 
        vertex(268, 314); 
        vertex(261, 310); 
        vertex(257, 306); 
        vertex(261, 309); 
        vertex(266, 312); 
        vertex(271, 314); 
        vertex(281, 313); 
        vertex(288, 311); 
        vertex(295, 308);
        endShape();    
    
        //ring finger line
        beginShape();
        vertex(306, 320);
        vertex(314, 313);
        vertex(316, 312); 
        vertex(309, 319); 
        vertex(301, 326); 
        vertex(299, 327); 
        vertex(289, 329); 
        vertex(286, 329); 
        vertex(275, 328); 
        vertex(274, 327); 
        vertex(264, 322); 
        vertex(272, 325); 
        vertex(277, 327); 
        vertex(286, 328); 
        vertex(291, 327); 
        vertex(297, 326); 
        vertex(300, 325); 
        endShape();    
        
        //nails
        fill(255, 255, 255, 55);
        beginShape();
        vertex(262, 294);    
        vertex(260, 292);
        vertex(260, 289);    
        vertex(262, 285);
        vertex(266, 285);    
        vertex(270, 287); 
        vertex(269, 291); 
        vertex(266, 294);     
        vertex(265, 294.4);     
        endShape();    
        
        quad(260, 293, 260, 291, 262, 285, 264, 285);
        quad(259, 308, 257, 305, 257, 300, 259, 302);
    
        fill(255, 255, 255, 45);    
        quad(263, 320, 263, 314, 264, 316, 265, 323);
        quad(275, 333, 273, 332, 273, 327, 275, 328);
        
        
        
        popMatrix();
        
        }
    
        return get();
    
    } ());
    background(68, 97, 148);
    
    //bright lighting
    for (var i = 0; i < 100; i++) {
        noStroke();
        fill(207, 236, 255, 40 - i);
        rect(256, 112, -6.7 * i, 2 * i);
        rect(256, 112, 6.7 * i, 2 * i);
        rect(256, 112, -6.7 * i, -2 * i);
        rect(256, 112, 6.7 * i, -2 * i);
    }
    
    // drawing a lot of things:
    {
    
    image(ground, 0, 0);
    
    //ligthing
    for (var i = 0; i < 100; i++) {
    
        fill(202, 222, 235, 40 - i);
        ellipse(308, 258, 15 * i, 10 * i);
    }
    
    image(Maskedtree1, 0, 0);
    image(Maskedtree1, 77, -13, 450, 550);
    image(Maskedtree1, 89, -13, 480, 580);
    image(Maskedtree1, -62, -13, 480, 580);
    image(Maskedtree2, -385, -31, 908, 922);
    image(Maskedtree2, -458, -8, 940, 922);
    image(arch, 0, -338, 530, 600);
    image(BrightLighting, 0, 0);
    image(textur1, 0, 0);
    image(TreeLeaves2, 7, -450);
    image(TreeLeaves2, -24, -431);
    image(TreeLeaves1, -251, -399);
    image(TreeLeaves1, -206, -430);
    image(TreeLeaves1, -280, -380);
    image(TreeLeaves1, -48, -444);
    image(TreeLeaves1, 138, -427);
    image(TreeLeaves1, 168, -279);
    image(MaskedLtree, 0, 0);
    image(MaskedBush, 29, 256, 500, 410);
    image(MaskedBush, 140, 268, 513, 405);
    image(MaskedBush, 157, 277, 513, 405);
    image(MaskedBush, 157, 309, 513, 405);
    image(MaskedBush, 171, 296, 513, 405);
    image(MaskedBush, 219, 313, 513, 405);
    image(MaskedBush, 98, 252, 513, 405);
    image(MaskedBush, 109, 261, 513, 405);
    image(MaskedBush, 47, 243, 513, 405);
    image(moreShadows, 0, 0);
    image(shadows, 0, 0);
    image(shadows, -73, 0, 619, 600);
    image(shadows, -115, 0, 622, 600);
    image(Ranger, -1, 0, 600, 600);
    image(GameTitle, 6, 0);
    
    }

    return get(0, 0, 500, 600);
    
} ());

background(0, 0, 0);

image(cover, 50, 0);
image(sideKnots, -1, 0, 600, 600);

//signature/logo
{

//silverleaf12's signature
var fillColor = color(0, 0, 0);

//light mode
pushMatrix();
translate(230, 151);
scale(0.8);

strokeWeight(2);
stroke(fillColor);
noFill();
beginShape();
vertex(371, 546);    
bezierVertex(354, 526, 386, 506, 369, 555);
bezierVertex(365, 561, 353, 556, 388, 532);
bezierVertex(396, 528, 376, 523, 380, 536);
bezierVertex(396, 576, 350, 549, 396, 530);
endShape();

pushMatrix();
rotate(-6);

var f = createFont("Comic Sans MS");
textFont(f);

textSize(15);
fill(fillColor);
text("silverleaf12", 223, 584);

popMatrix();

popMatrix();

}

enableContextMenu();
