/**
        
           Contest: Movie Trailers & Posters
    
         I have completed __% of Khan Academy's 
        'Intro to JS' and have been programming 
                    for __ months.
    
    I would prefer to be placed in the [Beginner] bracket


    Notes:

    This program is a mess....I made 3 differnt images then I got lazy and mashed them together into an inefficient animation.
    
    This actually started out as HSMTMTS

**/

//The setTimeout function is made by KWC slightly modified
var setTimeout = function(time) {
    this[["KAInfiniteLoopSetTimeout"]](Infinity);
};
setTimeout();


var num = [5, 0.05, 0, 0, -100, 255, 255, 10];
var timer = 0;

var bg = (function() {

    for (var i = 0; i < height; i++) {
        noStroke();
        fill(lerpColor(
            color(19, 1, 41),
            color(6, 0, 8),
            i / height));
        rect(0, i, 800, 1);
    }


    for (var i = 0; i < 400; i += 12) {
        fill(179, 0, 255, 1.5);
        ellipse(100, 100, i, i);
    }

    for (var i = 0; i < 200; i += 12) {
        fill(0, 0, 0, 20);
        ellipse(150, 0, i, i);
    }

    for (var i = 0; i < 500; i += 12) {
        fill(0, 0, 0, 70);
        ellipse(500, 400, i, i);
    }

    for (var i = 0; i < 3000; i++) {
        fill(random(0, 55), 0, random(100, 55), 10);
        ellipse(random(-100, 600), random(-100, 500), 80, 80);
    }

    return get();

})();

var zombies = function(x, y, s, c1, c2, c3, c4, sw, sc1, sc2, sc3) {
    pushMatrix();
    translate(x, y);
    scale(s);
    fill(c1, c2, c3, c4);
    strokeWeight(sw);
    stroke(sc1, sc2, sc3);

    beginShape();
    vertex(82, 171);
    vertex(120, 163);
    vertex(120, 173);
    vertex(105, 210);
    vertex(115, 208);
    vertex(115, 205);
    vertex(127, 203);
    vertex(130, 215);
    vertex(93, 223);
    vertex(91, 213);
    vertex(106, 177);
    vertex(95, 179);
    vertex(95, 181);
    vertex(85, 183);
    vertex(82, 171);
    endShape();

    beginShape();
    vertex(141, 159);
    vertex(162, 155);
    vertex(170, 160);
    vertex(179, 198);
    vertex(174, 207);
    vertex(152, 212);
    vertex(144, 205);
    vertex(137, 170);
    vertex(141, 159);
    endShape();

    beginShape();
    vertex(199, 195);
    vertex(201, 201);
    vertex(215, 198);
    vertex(215, 190);
    vertex(213, 190);
    vertex(209, 167);
    vertex(222, 184);
    vertex(226, 183);
    vertex(233, 160);
    vertex(237, 186);
    vertex(235, 187);
    vertex(238, 194);
    vertex(253, 190);
    vertex(253, 184);
    vertex(250, 184);
    vertex(244, 148);
    vertex(245, 148);
    vertex(245, 140);
    vertex(232, 142);
    vertex(224, 159);
    vertex(217, 160);
    vertex(207, 148);
    vertex(191, 150);
    vertex(192, 158);
    vertex(194, 158);
    vertex(201, 192);
    vertex(199, 195);
    endShape();

    beginShape();
    vertex(303, 180);
    vertex(308, 172);
    vertex(306, 158);
    vertex(300, 154);
    vertex(304, 148);
    vertex(301, 132);
    vertex(294, 128);
    vertex(261, 134);
    vertex(262, 142);
    vertex(265, 141);
    vertex(271, 175);
    vertex(268, 177);
    vertex(270, 186);
    vertex(303, 180);
    endShape();

    beginShape();
    vertex(337, 120);
    vertex(338, 128);
    vertex(335, 129);
    vertex(341, 164);
    vertex(343, 163);
    vertex(344, 171);
    vertex(330, 174);
    vertex(328, 167);
    vertex(330, 166);
    vertex(324, 131);
    vertex(321, 132);
    vertex(319, 123);
    vertex(337, 119);
    endShape();

    beginShape();
    vertex(352, 117);
    vertex(385, 110);
    vertex(387, 122);
    vertex(380, 123);
    vertex(379, 119);
    vertex(368, 122);
    vertex(370, 133);
    vertex(374, 132);
    vertex(374, 131);
    vertex(382, 130);
    vertex(384, 141);
    vertex(377, 143);
    vertex(376, 141);
    vertex(372, 142);
    vertex(374, 154);
    vertex(386, 152);
    vertex(386, 149);
    vertex(395, 147);
    vertex(397, 160);
    vertex(363, 166);
    vertex(361, 156);
    vertex(363, 156);
    vertex(356, 125);
    vertex(353, 126);
    vertex(352, 117);
    endShape();

    beginShape();
    vertex(428, 100);
    vertex(409, 104);
    vertex(403, 112);
    vertex(405, 127);
    vertex(412, 135);
    vertex(427, 132);
    vertex(432, 134);
    vertex(434, 140);
    vertex(432, 143);
    vertex(422, 145);
    vertex(420, 142);
    vertex(410, 143);
    vertex(411, 149);
    vertex(418, 155);
    vertex(438, 150);
    vertex(444, 140);
    vertex(440, 127);
    vertex(435, 123);
    vertex(418, 126);
    vertex(414, 121);
    vertex(415, 113);
    vertex(425, 111);
    vertex(428, 116);
    vertex(438, 114);
    vertex(436, 107);
    vertex(428, 100);
    endShape();

    popMatrix();
};

var zombiesMsk = (function() {

    background(0, 0);
    
    
    var msk = createGraphics(width, height, P2D);
    
    msk.background(0);

    msk.pushMatrix();
    msk.scale(1.1);

    msk.fill(255);

    msk.beginShape();
    msk.vertex(82, 171);
    msk.vertex(120, 163);
    msk.vertex(120, 173);
    msk.vertex(105, 210);
    msk.vertex(115, 208);
    msk.vertex(115, 205);
    msk.vertex(127, 203);
    msk.vertex(130, 215);
    msk.vertex(93, 223);
    msk.vertex(91, 213);
    msk.vertex(106, 177);
    msk.vertex(95, 179);
    msk.vertex(95, 181);
    msk.vertex(85, 183);
    msk.vertex(82, 171);
    msk.endShape();

    msk.beginShape();
    msk.vertex(141, 159);
    msk.vertex(162, 155);
    msk.vertex(170, 160);
    msk.vertex(179, 198);
    msk.vertex(174, 207);
    msk.vertex(152, 212);
    msk.vertex(144, 205);
    msk.vertex(137, 170);
    msk.vertex(141, 159);
    msk.endShape();

    msk.beginShape();
    msk.vertex(199, 195);
    msk.vertex(201, 201);
    msk.vertex(215, 198);
    msk.vertex(215, 190);
    msk.vertex(213, 190);
    msk.vertex(209, 167);
    msk.vertex(222, 184);
    msk.vertex(226, 183);
    msk.vertex(233, 160);
    msk.vertex(237, 186);
    msk.vertex(235, 187);
    msk.vertex(238, 194);
    msk.vertex(253, 190);
    msk.vertex(253, 184);
    msk.vertex(250, 184);
    msk.vertex(244, 148);
    msk.vertex(245, 148);
    msk.vertex(245, 140);
    msk.vertex(232, 142);
    msk.vertex(224, 159);
    msk.vertex(217, 160);
    msk.vertex(207, 148);
    msk.vertex(191, 150);
    msk.vertex(192, 158);
    msk.vertex(194, 158);
    msk.vertex(201, 192);
    msk.vertex(199, 195);
    msk.endShape();

    msk.beginShape();
    msk.vertex(303, 180);
    msk.vertex(308, 172);
    msk.vertex(306, 158);
    msk.vertex(300, 154);
    msk.vertex(304, 148);
    msk.vertex(301, 132);
    msk.vertex(294, 128);
    msk.vertex(261, 134);
    msk.vertex(262, 142);
    msk.vertex(265, 141);
    msk.vertex(271, 175);
    msk.vertex(268, 177);
    msk.vertex(270, 186);
    msk.vertex(303, 180);
    msk.endShape();

    msk.beginShape();
    msk.vertex(337, 120);
    msk.vertex(338, 128);
    msk.vertex(335, 129);
    msk.vertex(341, 164);
    msk.vertex(343, 163);
    msk.vertex(344, 171);
    msk.vertex(330, 174);
    msk.vertex(328, 167);
    msk.vertex(330, 166);
    msk.vertex(324, 131);
    msk.vertex(321, 132);
    msk.vertex(319, 123);
    msk.vertex(337, 119);
    msk.endShape();

    msk.beginShape();
    msk.vertex(352, 117);
    msk.vertex(385, 110);
    msk.vertex(387, 122);
    msk.vertex(380, 123);
    msk.vertex(379, 119);
    msk.vertex(368, 122);
    msk.vertex(370, 133);
    msk.vertex(374, 132);
    msk.vertex(374, 131);
    msk.vertex(382, 130);
    msk.vertex(384, 141);
    msk.vertex(377, 143);
    msk.vertex(376, 141);
    msk.vertex(372, 142);
    msk.vertex(374, 154);
    msk.vertex(386, 152);
    msk.vertex(386, 149);
    msk.vertex(395, 147);
    msk.vertex(397, 160);
    msk.vertex(363, 166);
    msk.vertex(361, 156);
    msk.vertex(363, 156);
    msk.vertex(356, 125);
    msk.vertex(353, 126);
    msk.vertex(352, 117);
    msk.endShape();

    msk.beginShape();
    msk.vertex(428, 100);
    msk.vertex(409, 104);
    msk.vertex(403, 112);
    msk.vertex(405, 127);
    msk.vertex(412, 135);
    msk.vertex(427, 132);
    msk.vertex(432, 134);
    msk.vertex(434, 140);
    msk.vertex(432, 143);
    msk.vertex(422, 145);
    msk.vertex(420, 142);
    msk.vertex(410, 143);
    msk.vertex(411, 149);
    msk.vertex(418, 155);
    msk.vertex(438, 150);
    msk.vertex(444, 140);
    msk.vertex(440, 127);
    msk.vertex(435, 123);
    msk.vertex(418, 126);
    msk.vertex(414, 121);
    msk.vertex(415, 113);
    msk.vertex(425, 111);
    msk.vertex(428, 116);
    msk.vertex(438, 114);
    msk.vertex(436, 107);
    msk.vertex(428, 100);
    msk.endShape();
    
    msk.popMatrix();

    msk = msk.get();


    var bkg = createGraphics(width, height, P2D);

    for (var i = 0; i < 500; i++) {
        bkg.stroke(lerpColor(color(170, 255, 0, 200), color(7, 156, 2, 200), i / 500));
        bkg.line(i + 250, 0, i - 250, 500);
    }

    bkg.noStroke();

    for (var i = 0; i < 2000; i++) {
        bkg.fill(0, 10);
        bkg.stroke(255, 10);
        bkg.ellipse(random(0, 600), random(0, 600), 20, 20);
    }

    bkg = bkg.get();
    bkg.mask(msk);

    image(bkg, 0, 0);


    return get();

})();

var holes = (function() {

    pushMatrix();
    scale(1.1);
    fill(255, 0, 98);
    stroke(255);
    beginShape();
    vertex(154, 197);
    vertex(157, 200);
    vertex(165, 199);
    vertex(168, 195);
    vertex(163, 168);
    vertex(160, 165);
    vertex(151, 166);
    vertex(149, 170);
    vertex(154, 197);
    endShape();

    beginShape();
    vertex(281, 150);
    vertex(288, 149);
    vertex(290, 147);
    vertex(289, 141);
    vertex(286, 140);
    vertex(279, 141);
    vertex(281, 150);
    endShape();

    beginShape();
    vertex(284, 174);
    vertex(293, 172);
    vertex(295, 169);
    vertex(294, 162);
    vertex(292, 160);
    vertex(282, 162);
    vertex(284, 174);
    endShape();

    fill(27, 0, 38);
    stroke(0, 0);
    beginShape();
    vertex(156, 195);
    vertex(157, 198);
    vertex(161, 197);
    vertex(163, 195);
    vertex(159, 173);
    vertex(157, 171);
    vertex(155, 172);
    vertex(152, 173);
    vertex(156, 196);
    endShape();

    beginShape();
    vertex(284, 167);
    vertex(286, 166);
    vertex(289, 168);
    vertex(289, 172);
    vertex(285, 173);
    vertex(284, 167);
    endShape();

    popMatrix();

    return get();

})();

var claws = function(x, y, o) {
    pushMatrix();
    translate(x, y);

    for (var i = 0; i < 19; i++) {
        fill(67, 179, 7, o);
        stroke(88, 217, 32, o - 250);
        strokeWeight(i);

        beginShape();
        vertex(56, 290);
        vertex(140, 240);
        vertex(138, 243);
        vertex(145, 237);
        vertex(162, 233);
        vertex(185, 220);
        vertex(200, 216);
        vertex(220, 206);
        vertex(219, 208);
        vertex(249, 198);
        vertex(259, 188);
        vertex(279, 188);
        vertex(299, 185);
        vertex(304, 182);
        vertex(344, 172);
        vertex(348, 168);
        vertex(368, 168);
        vertex(360, 176);
        vertex(330, 186);
        vertex(333, 180);
        vertex(293, 195);
        vertex(263, 210);
        vertex(263, 205);
        vertex(250, 208);
        vertex(245, 214);
        vertex(230, 214);
        vertex(210, 224);
        vertex(200, 224);
        vertex(180, 234);
        vertex(170, 238);
        vertex(165, 243);
        vertex(135, 253);
        vertex(56, 290);
        endShape();

        beginShape();
        vertex(76, 253);
        vertex(110, 217);
        vertex(140, 200);
        vertex(145, 190);
        vertex(155, 188);
        vertex(175, 170);
        vertex(185, 170);
        vertex(235, 133);
        vertex(255, 130);
        vertex(285, 110);
        vertex(280, 116);
        vertex(298, 106);
        vertex(318, 90);
        vertex(325, 90);
        vertex(335, 85);
        vertex(345, 85);
        vertex(355, 75);
        vertex(375, 73);
        vertex(385, 64);
        vertex(455, 45);
        vertex(425, 60);
        vertex(422, 65);
        vertex(382, 75);
        vertex(380, 82);
        vertex(360, 90);
        vertex(330, 105);
        vertex(320, 105);
        vertex(300, 115);
        vertex(270, 135);
        vertex(250, 140);
        vertex(200, 180);
        vertex(190, 180);
        vertex(140, 215);
        vertex(120, 225);
        vertex(120, 228);
        vertex(76, 253);
        endShape();

        beginShape();
        vertex(580, 80);
        vertex(555, 90);
        vertex(555, 85);
        vertex(530, 95);
        vertex(515, 105);
        vertex(505, 103);
        vertex(445, 133);
        vertex(425, 127);
        vertex(455, 117);
        vertex(505, 90);
        vertex(525, 85);
        vertex(529, 88);
        vertex(569, 74);
        vertex(580, 80);
        endShape();

    }


    popMatrix();
};

var zombiesText = function(s) {
    pushMatrix();
    scale(s);
    zombies(25, 36, 1.1, 255, 0, 98, 255, 0, 0, 0);
    zombies(30, 30, 1.1, 255, 255, 255, 255, 2, 255, 255, 255);
    image(zombiesMsk, 30, 30);
    image(holes, 30, 30);
    popMatrix();
};

var lightmsk = (function() {

    background(0, 0);

    var msk = createGraphics(width, height, P2D);
    msk.rectMode(CENTER);

    msk.background(0);
    msk.fill(255);
    msk.rect(300, 0, 300, 600, 130);

    msk = msk.get();

    var bkg = createGraphics(width, height, P2D);

    bkg.background(0);

    for (var i = -width; i < width; i += 6) {

        bkg.stroke(40, 60, 89, 90);
        bkg.strokeWeight(random(0, 5));

        bkg.line(i, 0, i, height);
    }

    for (var i = -width; i < width; i += 15) {

        bkg.stroke(204, 230, 255, 50);
        bkg.strokeWeight(random(0, 2));

        bkg.line(i, 0, i, height);
    }

    for (var i = 0; i < 1500; i++) {
        bkg.noFill();
        bkg.strokeWeight(2);
        bkg.stroke(lerpColor(color(255, 200 - i / 4), color(0, 50, 255, 0), i / (100 + i)));
        bkg.ellipse(300, -60, i, i * 2);
    }

    for (var i = 0; i < 400; i++) {
        bkg.noFill();
        bkg.strokeWeight(1);
        bkg.stroke(lerpColor(color(0, 0.5), color(0, 80), i / 700));
        bkg.ellipse(300, 0, 50 + i, 250 + i);
    }

    for (var i = 0; i < 300; i += 12) {
        bkg.noStroke();
        bkg.fill(0, 0, 0, 55);
        bkg.ellipse(510, 290, i, i * 2);

        bkg.fill(0, 0, 0, 55);
        bkg.ellipse(200, 370, i, i);

        bkg.fill(0, 0, 0, 55);
        bkg.ellipse(400, 370, i, i);

        bkg.fill(0, 0, 0, 55);
        bkg.ellipse(90, 290, i, i * 2);

        bkg.fill(0, 0, 0, 55);
        bkg.ellipse(300, 390, i, i);

    }

    bkg.filter(BLUR, 1);

    bkg = bkg.get();
    bkg.mask(msk);

    image(bkg, 0, 0);

    return get();
})();

var stars = function(y) {
    pushMatrix();
    var star = function(x, y, w) {
        noStroke();

        fill(255, 150);
        triangle(x - w, y, x + w, y, x, y + w * 2);
        triangle(x, y - w, x, y + w, x + w * 2, y);
        triangle(x - w, y, x + w, y, x, y - w * 2);
        triangle(x, y - w, x, y + w, x - w * 2, y);
    };

    for (var i = 0; i < 300; i++) {
        stroke(255, random(20, 200));
        strokeWeight(random(1, 2));
        point(random(180, 420), random(0, 250));
    }

    for (var i = 0; i < 35; i++) {
        star(random(200, 400), random(0 + i, 250 + i), random(1, 2));
    }
    popMatrix();
};

var ztextmsk = (function() {
    pushMatrix();
    
    background(0, 0);

    var msk = createGraphics(width, height, P2D);

    msk.background(0);


    msk.fill(255);
    msk.beginShape();
    msk.vertex(8, 8);
    msk.vertex(8, 11.5);
    msk.vertex(1, 11.5);
    msk.vertex(1, 2);
    msk.vertex(39.5, 2);
    msk.vertex(39.5, 11);
    msk.vertex(12.5, 49);
    msk.vertex(32, 49);
    msk.vertex(32, 46.5);
    msk.vertex(41, 46.5);
    msk.vertex(40.5, 57);
    msk.vertex(1, 57);
    msk.vertex(1, 47.5);
    msk.vertex(30, 8);
    msk.vertex(8, 8);
    msk.endShape();

    msk.beginShape();
    msk.vertex(52, 26);
    msk.vertex(40.5, 26);
    msk.vertex(40.5, 30);
    msk.vertex(52, 30);
    msk.vertex(52, 26);
    msk.endShape();

    msk.beginShape();
    msk.vertex(61.5, 11);
    msk.vertex(61.5, 49);
    msk.vertex(70, 57);
    msk.vertex(94.5, 57);
    msk.vertex(101, 49);
    msk.vertex(101, 11);
    msk.vertex(92.5, 2);
    msk.vertex(70, 2);
    msk.vertex(61.5, 11);
    msk.endShape();

    msk.beginShape();
    msk.vertex(122, 26);
    msk.vertex(109.5, 26);
    msk.vertex(109.5, 30);
    msk.vertex(122, 30);
    msk.vertex(122, 26);
    msk.endShape();

    msk.beginShape();
    msk.vertex(130.5, 8);
    msk.vertex(128, 8);
    msk.vertex(128, 0.5);
    msk.vertex(142, 0.5);
    msk.vertex(158, 27.5);
    msk.vertex(174.5, 0.5);
    msk.vertex(189, 0.5);
    msk.vertex(189, 8);
    msk.vertex(185, 8);
    msk.vertex(185, 49);
    msk.vertex(189, 49);
    msk.vertex(189, 57);
    msk.vertex(170.5, 57);
    msk.vertex(170.5, 49);
    msk.vertex(174.5, 49);
    msk.vertex(174.5, 18);
    msk.vertex(160.5, 43);
    msk.vertex(155.5, 43);
    msk.vertex(142, 18);
    msk.vertex(142, 49);
    msk.vertex(145.5, 49);
    msk.vertex(145.5, 57);
    msk.vertex(128, 57);
    msk.vertex(128, 49);
    msk.vertex(130.5, 49);
    msk.vertex(130.5, 8);
    msk.endShape();

    msk.beginShape();
    msk.vertex(206.5, 26);
    msk.vertex(194, 26);
    msk.vertex(194, 30);
    msk.vertex(206.5, 30);
    msk.vertex(206.5, 26);
    msk.endShape();

    msk.beginShape();
    msk.vertex(215, 8);
    msk.vertex(211, 8);
    msk.vertex(211, 0.5);
    msk.vertex(245, 0.5);
    msk.vertex(253, 10);
    msk.vertex(253, 22.5);
    msk.vertex(245, 28.5);
    msk.vertex(253, 34);
    msk.vertex(253, 49);
    msk.vertex(245, 57);
    msk.vertex(211, 57);
    msk.vertex(211, 49);
    msk.vertex(215, 49);
    msk.vertex(215, 8);
    msk.endShape();

    msk.beginShape();
    msk.vertex(274.5, 26);
    msk.vertex(262, 26);
    msk.vertex(262, 30);
    msk.vertex(274.5, 30);
    msk.vertex(274.5, 26);
    msk.endShape();

    msk.beginShape();
    msk.vertex(282.5, 10);
    msk.vertex(278.5, 10);
    msk.vertex(278.5, 0.5);
    msk.vertex(296.5, 0.5);
    msk.vertex(296.5, 8);
    msk.vertex(293.5, 8);
    msk.vertex(293.5, 49);
    msk.vertex(296.5, 49);
    msk.vertex(296.5, 57);
    msk.vertex(278.5, 57);
    msk.vertex(278.5, 49);
    msk.vertex(282.5, 49);
    msk.vertex(282.5, 10);
    msk.endShape();

    msk.beginShape();
    msk.vertex(314, 26);
    msk.vertex(302.5, 26);
    msk.vertex(302.5, 30);
    msk.vertex(314, 30);
    msk.vertex(314, 26);
    msk.endShape();

    msk.beginShape();
    msk.vertex(322.5, 8);
    msk.vertex(318.5, 8);
    msk.vertex(318.5, 0.5);
    msk.vertex(357, 0.5);
    msk.vertex(357, 10);
    msk.vertex(349.5, 10);
    msk.vertex(349.5, 8);
    msk.vertex(333.5, 8);
    msk.vertex(333.5, 26);
    msk.vertex(341.5, 26);
    msk.vertex(341.5, 22.5);
    msk.vertex(349.5, 22.5);
    msk.vertex(349.5, 36);
    msk.vertex(341.5, 36);
    msk.vertex(341.5, 34);
    msk.vertex(333.5, 34);
    msk.vertex(333.5, 49);
    msk.vertex(349.5, 50.5);
    msk.vertex(349.5, 47);
    msk.vertex(357, 47);
    msk.vertex(357, 57);
    msk.vertex(318.5, 57);
    msk.vertex(318.5, 49);
    msk.vertex(322.5, 49);
    msk.vertex(322.5, 8);
    msk.endShape();

    msk.beginShape();
    msk.vertex(371, 30);
    msk.vertex(371, 26);
    msk.vertex(357, 26);
    msk.vertex(357, 30);
    msk.vertex(371, 30);
    msk.endShape();

    msk.beginShape();
    msk.vertex(418.5, 10);
    msk.vertex(418.5, 15);
    msk.vertex(406.5, 15);
    msk.vertex(406.5, 11.5);
    msk.vertex(404, 9);
    msk.vertex(393, 9);
    msk.vertex(390.5, 13);
    msk.vertex(390.5, 22.5);
    msk.vertex(394, 26);
    msk.vertex(410.5, 26);
    msk.vertex(418.5, 34);
    msk.vertex(418.5, 49);
    msk.vertex(410.5, 57);
    msk.vertex(387.5, 57);
    msk.vertex(378, 49);
    msk.vertex(378, 43.5);
    msk.vertex(390.5, 43.5);
    msk.vertex(390.5, 47);
    msk.vertex(394, 49);
    msk.vertex(404, 49);
    msk.vertex(406.5, 45);
    msk.vertex(406.5, 36);
    msk.vertex(404, 34);
    msk.vertex(387.5, 34);
    msk.vertex(378, 24.5);
    msk.vertex(378, 10);
    msk.vertex(387.5, 0.5);
    msk.vertex(410.5, 0.5);
    msk.vertex(418.5, 10);
    msk.endShape();
    popMatrix();
    
    msk = msk.get();


    var bkg = createGraphics(width, height, P2D);
    
    for (var i = 0; i < 600; i++) {
        bkg.stroke(lerpColor(color(170, 255, 0, 200), color(7, 156, 2, 200), i / 600));
        bkg.line(i, 0, i, 600);
    }
    bkg.noStroke();

    for (var i = 0; i < 2000; i++) {
        bkg.fill(0, 10);
        bkg.stroke(255, 10);
        bkg.ellipse(random(0, 600), random(0, 600), 20, 20);
    }

    bkg = bkg.get();
    bkg.mask(msk);

    image(bkg, 0, 0);

    return get();
    
})();

var ztextbg = function(x, y, s, c1, c2, c3, c4, sw, sc1, sc2, sc3) {
    pushMatrix();

    translate(x, y);
    scale(s);
    fill(c1, c2, c3, c4);
    strokeWeight(sw);
    stroke(sc1, sc2, sc3);

    beginShape();
    vertex(8, 8);
    vertex(8, 11.5);
    vertex(1, 11.5);
    vertex(1, 2);
    vertex(39.5, 2);
    vertex(39.5, 11);
    vertex(12.5, 49);
    vertex(32, 49);
    vertex(32, 46.5);
    vertex(41, 46.5);
    vertex(40.5, 57);
    vertex(1, 57);
    vertex(1, 47.5);
    vertex(30, 8);
    vertex(8, 8);
    endShape();

    beginShape();
    vertex(52, 26);
    vertex(40.5, 26);
    vertex(40.5, 30);
    vertex(52, 30);
    vertex(52, 26);
    endShape();

    beginShape();
    vertex(61.5, 11);
    vertex(61.5, 49);
    vertex(70, 57);
    vertex(94.5, 57);
    vertex(101, 49);
    vertex(101, 11);
    vertex(92.5, 2);
    vertex(70, 2);
    vertex(61.5, 11);
    endShape();

    beginShape();
    vertex(122, 26);
    vertex(109.5, 26);
    vertex(109.5, 30);
    vertex(122, 30);
    vertex(122, 26);
    endShape();

    beginShape();
    vertex(130.5, 8);
    vertex(128, 8);
    vertex(128, 0.5);
    vertex(142, 0.5);
    vertex(158, 27.5);
    vertex(174.5, 0.5);
    vertex(189, 0.5);
    vertex(189, 8);
    vertex(185, 8);
    vertex(185, 49);
    vertex(189, 49);
    vertex(189, 57);
    vertex(170.5, 57);
    vertex(170.5, 49);
    vertex(174.5, 49);
    vertex(174.5, 18);
    vertex(160.5, 43);
    vertex(155.5, 43);
    vertex(142, 18);
    vertex(142, 49);
    vertex(145.5, 49);
    vertex(145.5, 57);
    vertex(128, 57);
    vertex(128, 49);
    vertex(130.5, 49);
    vertex(130.5, 8);
    endShape();

    beginShape();
    vertex(206.5, 26);
    vertex(194, 26);
    vertex(194, 30);
    vertex(206.5, 30);
    vertex(206.5, 26);
    endShape();

    beginShape();
    vertex(215, 8);
    vertex(211, 8);
    vertex(211, 0.5);
    vertex(245, 0.5);
    vertex(253, 10);
    vertex(253, 22.5);
    vertex(245, 28.5);
    vertex(253, 34);
    vertex(253, 49);
    vertex(245, 57);
    vertex(211, 57);
    vertex(211, 49);
    vertex(215, 49);
    vertex(215, 8);
    endShape();

    beginShape();
    vertex(274.5, 26);
    vertex(262, 26);
    vertex(262, 30);
    vertex(274.5, 30);
    vertex(274.5, 26);
    endShape();

    beginShape();
    vertex(282.5, 10);
    vertex(278.5, 10);
    vertex(278.5, 0.5);
    vertex(296.5, 0.5);
    vertex(296.5, 8);
    vertex(293.5, 8);
    vertex(293.5, 49);
    vertex(296.5, 49);
    vertex(296.5, 57);
    vertex(278.5, 57);
    vertex(278.5, 49);
    vertex(282.5, 49);
    vertex(282.5, 10);
    endShape();

    beginShape();
    vertex(314, 26);
    vertex(302.5, 26);
    vertex(302.5, 30);
    vertex(314, 30);
    vertex(314, 26);
    endShape();

    beginShape();
    vertex(322.5, 8);
    vertex(318.5, 8);
    vertex(318.5, 0.5);
    vertex(357, 0.5);
    vertex(357, 10);
    vertex(349.5, 10);
    vertex(349.5, 8);
    vertex(333.5, 8);
    vertex(333.5, 26);
    vertex(341.5, 26);
    vertex(341.5, 22.5);
    vertex(349.5, 22.5);
    vertex(349.5, 36);
    vertex(341.5, 36);
    vertex(341.5, 34);
    vertex(333.5, 34);
    vertex(333.5, 49);
    vertex(349.5, 50.5);
    vertex(349.5, 47);
    vertex(357, 47);
    vertex(357, 57);
    vertex(318.5, 57);
    vertex(318.5, 49);
    vertex(322.5, 49);
    vertex(322.5, 8);
    endShape();

    beginShape();
    vertex(371, 30);
    vertex(371, 26);
    vertex(357, 26);
    vertex(357, 30);
    vertex(371, 30);
    endShape();

    beginShape();
    vertex(418.5, 10);
    vertex(418.5, 15);
    vertex(406.5, 15);
    vertex(406.5, 11.5);
    vertex(404, 9);
    vertex(393, 9);
    vertex(390.5, 13);
    vertex(390.5, 22.5);
    vertex(394, 26);
    vertex(410.5, 26);
    vertex(418.5, 34);
    vertex(418.5, 49);
    vertex(410.5, 57);
    vertex(387.5, 57);
    vertex(378, 49);
    vertex(378, 43.5);
    vertex(390.5, 43.5);
    vertex(390.5, 47);
    vertex(394, 49);
    vertex(404, 49);
    vertex(406.5, 45);
    vertex(406.5, 36);
    vertex(404, 34);
    vertex(387.5, 34);
    vertex(378, 24.5);
    vertex(378, 10);
    vertex(387.5, 0.5);
    vertex(410.5, 0.5);
    vertex(418.5, 10);
    endShape();
    popMatrix();

};

var ztextholes = function(x,y,s) {
    pushMatrix();
    translate(x,y);
    scale(s);
    
    stroke(255);
    strokeWeight(1);

    fill(255, 0, 98);
    
    beginShape();
    vertex(16,1.5);
    vertex(4.5,1.5);
    vertex(1,5);
    vertex(1,40);
    vertex(4.5,43);
    vertex(16,43);
    vertex(19.5,38.5);
    vertex(19.5,5);
    vertex(16,1.5);
    endShape();
    
    beginShape();
    vertex(166,0.5);
    vertex(155,0.5);
    vertex(155,16.5);
    vertex(166,16.5);
    vertex(170.5,14);
    vertex(170.5,4);
    vertex(166,0.5);
    endShape();
    
    beginShape();
    vertex(166.5,24);
    vertex(155,24);
    vertex(155,42.5);
    vertex(166.5,42.5);
    vertex(171,39);
    vertex(171,28);
    vertex(166.5,24);
    endShape();
    
    stroke(0,0);
    fill(0);
    
    beginShape();
    vertex(10.5,8.5);
    vertex(6.5,8.5);
    vertex(5,9.5);
    vertex(5,36.5);
    vertex(6.5,38.5);
    vertex(10.5,38.5);
    vertex(12,36.5);
    vertex(12,9.5);
    vertex(10.5,8.5);
    endShape();
    
    beginShape();
    vertex(161,33.5);
    vertex(158,33.5);
    vertex(158,38.5);
    vertex(163,38.5);
    vertex(163,35);
    vertex(161,33.5);
    endShape();
    
    beginShape();
    vertex(162,8.5);
    vertex(158.5,8.5);
    vertex(158.5,13.5);
    vertex(163.5,13.5);
    vertex(163.5,10);
    vertex(162,8.5);
    endShape();

    
    popMatrix();
};

var ztext = function(x, y, s) {
    pushMatrix();
    scale(s);
    
    translate(x-30,y);
    ztextbg(-5,3, 1.01, 255, 0, 98, 255, 5, 255, 0, 98);
    ztextbg(0,0, 1, 255, 255, 255, 255, 2, 255, 255, 255);
    image(ztextmsk,0,0);
    ztextholes(70,8);
    popMatrix();

};

var threemsk = (function() {
        
    background(0, 0);

    var msk = createGraphics(width, height, P2D);

    msk.background(0);

    pushMatrix();

    msk.fill(255);
    msk.beginShape();
    msk.vertex(1, 9);
    msk.vertex(1, 14);
    msk.vertex(11, 14);
    msk.vertex(11, 12);
    msk.vertex(15, 8);
    msk.vertex(26, 8);
    msk.vertex(29, 13);
    msk.vertex(29, 21);
    msk.vertex(26, 25);
    msk.vertex(20, 25);
    msk.vertex(20, 33);
    msk.vertex(26, 33);
    msk.vertex(29, 37);
    msk.vertex(29, 47);
    msk.vertex(26, 50);
    msk.vertex(15, 50);
    msk.vertex(11, 47);
    msk.vertex(11, 44);
    msk.vertex(1, 44);
    msk.vertex(1, 49);
    msk.vertex(9, 57);
    msk.vertex(31, 57);
    msk.vertex(40, 49);
    msk.vertex(40, 34);
    msk.vertex(36, 29);
    msk.vertex(40, 24);
    msk.vertex(40, 9);
    msk.vertex(31, 1);
    msk.vertex(8, 1);
    msk.vertex(1, 9);
    msk.endShape();
    popMatrix();
    
    msk = msk.get();


    var bkg = createGraphics(width, height, P2D);

    for (var i = 0; i < 700; i++) {
        bkg.stroke(lerpColor(color(17, 211, 214, 200), color(3, 105, 156, 200), i/700));
        bkg.line(i, 0, i, 500);
    }
    
    bkg.noStroke();

    for (var i = 0; i < 2000; i++) {
        bkg.fill(0, 10);
        bkg.stroke(255, 10);
        bkg.ellipse(random(0, 600), random(0, 600), 20, 20);
    }

    bkg = bkg.get();
    bkg.mask(msk);

    image(bkg, 0, 0);

    return get();
    
})();

var threetext = function(x, y, s, c1, c2, c3, c4, sw, sc1, sc2, sc3) {
pushMatrix();

    translate(x, y);
    scale(s);
    fill(c1, c2, c3, c4);
    strokeWeight(sw);
    stroke(sc1, sc2, sc3);

    beginShape();
    vertex(1, 9);
    vertex(1, 14);
    vertex(11, 14);
    vertex(11, 12);
    vertex(15, 8);
    vertex(26, 8);
    vertex(29, 13);
    vertex(29, 21);
    vertex(26, 25);
    vertex(20, 25);
    vertex(20, 33);
    vertex(26, 33);
    vertex(29, 37);
    vertex(29, 47);
    vertex(26, 50);
    vertex(15, 50);
    vertex(11, 47);
    vertex(11, 44);
    vertex(1, 44);
    vertex(1, 49);
    vertex(9, 57);
    vertex(31, 57);
    vertex(40, 49);
    vertex(40, 34);
    vertex(36, 29);
    vertex(40, 24);
    vertex(40, 9);
    vertex(31, 1);
    vertex(8, 1);
    vertex(1, 9);
    endShape();
popMatrix();
};

var light = function(o) {
    pushMatrix();
    image(lightmsk, 0, 0);
    stars(num[7]);
    fill(0, o);
    rect(0, 0, 600, 400);
    popMatrix();
};

var three = function(x,y) {
    pushMatrix();
    translate(x,y);
    
    threetext(-5,3, 1.01, 255, 0, 98, 255, 5, 255, 0, 98);
    threetext(0,0, 1, 255, 255, 255, 255, 2, 255, 255, 255);
    image(threemsk,0,0);
    
    popMatrix();
};

var program = function() {
    pushMatrix();
    image(bg, 0, 0);
    claws(-5, 25, num[2]);
    zombiesText(num[0]);
    noStroke();
    fill(0);
    rect(0, 0, 600, num[3]);
    if (timer >= 150) {
        num[5] -= num[7]/2;
        light(num[5]);
        three(510,180);
        noStroke();
        fill(0,num[6]);
        rect(500,170,60,90);
    }
    ztext(90, num[4]);
    popMatrix();

};

draw = function() {

    randomSeed(1);

    program();

    num[0] -= num[1];

    if (num[0] <= 1) {
        num[1] = 0;
        timer += 1;

    }

    if (timer > 50) {
        num[2] = 255;
    }

    if (timer > 100) {
        num[3] += 50;
    }

    if (timer > 150 && num[3] >= 400) {
        num[3] = 500;
        num[4] += num[7]/2;

    }


    if (num[4] >= 180) {
        num[4] = 180;
    }

    if (num[4] >= 180) {
        num[4] = 180;
        num[6] -= num[7];
    }

    if (num[5] <= 0) {
        num[5] = 0;
    }

    if (num[2] <= 0) {
        num[2] = 0;
    }

    if (num[6] <= 0) {
        num[6] = 0;
    }


    if (timer >= 300) {
        timer = 1000;
    }

    //println("Timer: " + timer + " || " + round(this.__frameRate) + " FPS" + " || " + num[0] + " | " + num[1] + " | " + num[2] + " | " + num[3] + " | " + num[4] + " | " + num[5] + " | " + num[6] + " | " + num[7]);

};
