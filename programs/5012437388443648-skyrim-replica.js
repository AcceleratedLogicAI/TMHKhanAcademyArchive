/******************************************************
 * SKYRIM GROUP
 * ____________________________________________________
 * 
 * @Why
 * As you might know, right now is a time that people
 * aren't online as much, so we don't have lots of
 * active coders in our team. We'd like to have some
 * more coders to boost the speed of this creation.
 * 
 * @About
 * We're a group trying to make a replica of Skyrim.
 * We've made lots of weapons already, and we'd like
 * to show you what we already made, and what we're 
 * planning to put into this awesome game. So, if you
 * would like to join us, then we'd be very glad!
 * 
 * @Joining
 * First, you'll have to go into the Tips & Thanks of
 * this program, and find the Joining Thread. Once you
 * find it, you can put your ask nicely to join. After
 * a while, we'll look and have a handpicked crew -
 * so sorry if you can't get in! We're only taking
 * the best, so you might not get in. Thanks for
 * understanding! Now go apply!
 * 
 * @Credits
 * Page by Magma on 8/22/2021 (5:34PM to 6:18PM, PST)
 * 
 * Weapons (two axes on the side) where made by Magma,
 * with reference of Skyrim's Iron War Axe and Skyrim's
 * Dragonbone Battleaxe.
 * 
 * Skyrim logo converted from a PNG I made into an SVG,
 * and then used Weather's SVG converter that is here:
 * https://www.khanacademy.org/cs/i/5011025125146624
 * 
 * Group formed by the HootCoders and Triumvirate
 * Softworks. I joined a while later, and it's been 
 * great ever since.
 * 
******************************************************/

//Code Wrap (about 1680 lines of code) {

/**Setup**/
//{
smooth();
noStroke();
noiseSeed(0);
randomSeed(0);
enableContextMenu();
//}

/**Bow/arrow animation**/
//{
var HuntingBow = (function() {
    randomSeed(0);
    background(0);
    fill(255);
    beginShape();
        curveVertex(14, 4);
        curveVertex(14, 4);
        curveVertex(21, 10);
        curveVertex(24, 17);
        curveVertex(24, 24);
        curveVertex(24, 30);
        curveVertex(24, 42);
        curveVertex(28, 57);
        curveVertex(36, 73);
        curveVertex(51, 89);
        curveVertex(59, 100);
        curveVertex(64, 115);
        curveVertex(68, 137);
        curveVertex(68, 151);
        curveVertex(64, 161);
        curveVertex(62, 169);
        curveVertex(61, 173);
        curveVertex(60, 186);
        curveVertex(60, 209);
        curveVertex(60, 226);
        curveVertex(66, 250);
        curveVertex(66, 273);
        curveVertex(64, 285);
        curveVertex(62, 293);
        curveVertex(58, 302);
        curveVertex(52, 309);
        curveVertex(48, 313);
        curveVertex(39, 324);
        curveVertex(33, 332);
        curveVertex(28, 346);
        curveVertex(26, 353);
        curveVertex(24, 373);
        curveVertex(24, 377);
        curveVertex(24, 385);
        curveVertex(22, 386);
        curveVertex(13, 396);
        curveVertex(12, 391);
        curveVertex(19, 378);
        curveVertex(19, 371);
        curveVertex(20, 354);
        curveVertex(21, 342);
        curveVertex(25, 328);
        curveVertex(39, 315);
        curveVertex(52, 298);
        curveVertex(57, 288);
        curveVertex(58, 278);
        curveVertex(60, 267);
        curveVertex(60, 257);
        curveVertex(58, 245);
        curveVertex(52, 216);
        curveVertex(51, 208);
        curveVertex(50, 202);
        curveVertex(52, 191);
        curveVertex(52, 180);
        curveVertex(55, 174);
        curveVertex(57, 167);
        curveVertex(63, 151);
        curveVertex(63, 136);
        curveVertex(61, 126);
        curveVertex(57, 111);
        curveVertex(50, 95);
        curveVertex(43, 87);
        curveVertex(36, 82);
        curveVertex(30, 78);
        curveVertex(24, 70);
        curveVertex(21, 60);
        curveVertex(20, 50);
        curveVertex(19, 42);
        curveVertex(19, 38);
        curveVertex(19, 30);
        curveVertex(19, 24);
        curveVertex(18, 19);
        curveVertex(16, 15);
        curveVertex(14, 11);
        curveVertex(12, 9);
        curveVertex(14, 4);
    endShape(CLOSE);
    fill(0);
    pushMatrix();
    translate(49, 180);
    var j = 0;
    for (var i = 0; i < 7; i++) {
        triangle(0, j*10, random(4, 5), 5+j*10, 0, 10+j*10);
        j += random(0.7, 1);
    }
    popMatrix();
    var handleShape = get();
    background(76, 64, 40);
    for (var i = 0; i < 53; i++) {
        fill(lerpColor(color(70, 54, 49), color(115, 107, 88), noise(i*7, i/2)));
        rect(36, 173+i, 50, 1);
    }
    var handle = get();
    if (handle.mask) {
        handle.mask(handleShape);
    }
    background(0, 0);
    pushMatrix();
    scale(0.6);
    image(handle, 0, 0);
    popMatrix();
    return get();
}());

var bowSnap = 0;
var snapping = false;
var snapBounce = 2;
var drawHuntingBow = function(x, y, f) {
    pushMatrix();
    translate(x, y);
    image(HuntingBow, 0, 0);
    
    noFill();
    stroke(105, 90, 75);
    strokeWeight(2);
    beginShape();
        vertex(11, 230);
        vertex(11-f, 120);
        vertex(11, 10);
    endShape();
    popMatrix();
};
var animateBowSnap = function() {
    var x = snapping;
    if (bowSnap < 40 && !x) {
        bowSnap ++;
    }
    else {
        snapping = true;
    }
    if (x) {
        bowSnap = lerp(bowSnap, 0, 0.2)+(sin(frameCount*50)*snapBounce);
        snapBounce = lerp(snapBounce, 0, 0.03);
    }
    return bowSnap;
};

var arrowX = 0;
var arrowSpeed = 1;
var arrowOff = false;
var arrow = function(x, y, sx, sy, r) {
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    rotate(r);
    translate(-217, -53);
    noStroke();
    fill(77, 45, 45);
    rect(217, 53, 2, 111);
    fill(217, 43, 43);
    beginShape();
        vertex(218, 159);
        vertex(213, 170);
        vertex(213, 178);
        vertex(217, 171);
        vertex(223, 178);
        vertex(223, 170);
    endShape();
    fill(168, 158, 158);
    triangle(222, 56, 218, 32, 214, 56);
    popMatrix();
};

draw = function() {
    background(255);
    drawHuntingBow(40, 20, animateBowSnap());
    
    arrow(135 - arrowX, 138, 0.7, 0.7, 90);
    if (arrowX < 40 && !arrowOff) {
        arrowX ++;
    }
    else {
        arrowOff = true;
    }
    if (arrowOff) {
        arrowX -= arrowSpeed;
        arrowSpeed = lerp(arrowSpeed, 10, 0.1);
    }
};
//}

/**Axes**/
//{
var IronWarAxe = (function() {
    background(0);
    stroke(255);
    strokeWeight(1);
    fill(255);
    beginShape();
        vertex(35, 224);
        vertex(36, 155);
        vertex(35, 131);
        vertex(38, 119);
        vertex(37, 89);
        vertex(40, 42);
        vertex(40, 20);
        vertex(47, 30);
        vertex(56, 41);
        vertex(52, 74);
        vertex(52, 97);
        vertex(52, 129);
        vertex(52, 208);
        vertex(47, 214);
    endShape();
    var handleShape = get();
    background(95, 71, 46);
    var sz = 1;
    var sc = 0.02;
    for (var x = 35; x < 60; x += sz) {
        for (var y = 0; y < 250; y += sz) {
            noStroke();
            fill(47, 35, 19, random(20, 165));
            rect(x, y, sz, sz);
            if (x > 47) {
                fill(0, random(20, 85));
                rect(x, y, sz, sz);
            }
            if (x < 43) {
                fill(255, random(25));
                rect(x, y, sz, sz);
            }
        }
    }
    fill(43, 28, 7, 180);
    stroke(77, 57, 35);
    beginShape();
        vertex(30, 130);
        vertex(56, 129);
        vertex(54, 197);
        vertex(46, 206);
        vertex(42, 210);
        vertex(30, 216);
        vertex(16, 149);
    endShape();
    noStroke();
    var handle = get();
    if (handle.mask) {
        handle.mask(handleShape);
    }
    background(0);
    fill(255);
    beginShape();
        vertex(56, 42);
        vertex(59, 39);
        vertex(67, 39);
        vertex(71, 42);
        vertex(76, 47);
        vertex(76, 54);
        vertex(77, 62);
        vertex(76, 69);
        vertex(75, 75);
        vertex(73, 81);
        vertex(72, 86);
        vertex(70, 90);
        vertex(83, 111);
        vertex(94, 95);
        vertex(101, 75);
        vertex(103, 64);
        vertex(103, 54);
        vertex(102, 30);
        vertex(99, 17);
        vertex(94, 4);
        vertex(87, 10);
        vertex(58, 10);
        vertex(58, 8);
        vertex(36, 7);
        vertex(36, 10);
        vertex(27, 11);
        vertex(20, 5);
        vertex(8, 22);
        vertex(19, 40);
        vertex(23, 41);
        vertex(28, 33);
        vertex(33, 33);
        vertex(37, 38);
        vertex(44, 33);
        vertex(48, 34);
        vertex(51, 36);
    endShape();
    fill(0);
    beginShape();
        vertex(21, 13);
        vertex(15, 22);
        vertex(21, 33);
        vertex(28, 22);
    endShape();
    var metalShape = get();
    background(0, 0);
    background(133, 132, 114);
    pushMatrix();
    translate(18, 0);
    for (var i = 0; i < 20; i++) {
        translate(-1, 0);
        fill(252, 252, 243, 20);
        beginShape();
            vertex(83, 110);
            vertex(91, 91);
            vertex(94, 83);
            vertex(99, 66);
            vertex(100, 50);
            vertex(100, 34);
            vertex(96, 18);
            vertex(94, 15);
            vertex(88, 3);
            vertex(91, 0);
            vertex(100, 0);
            vertex(118, 26);
            vertex(118, 104);
            vertex(90, 126);
        endShape();
    }
    popMatrix();
    filter(BLUR, 1);
    for (var i = 0; i < 650; i++) {
        fill(61, 59, 47, random(20, 30));
        ellipse(random(5, 110), random(115), 2, 2);
    }
    fill(81, 78, 61, 80);
    beginShape();
        vertex(77, 89);
        vertex(84, 98);
        vertex(89, 90);
        vertex(91, 82);
        vertex(95, 73);
        vertex(96, 64);
        vertex(96, 53);
        vertex(96, 38);
        vertex(94, 30);
        vertex(92, 19);
        vertex(90, 14);
        vertex(87, 10);
        vertex(84, 14);
        vertex(82, 14);
        vertex(76, 16);
        vertex(72, 16);
        vertex(65, 15);
        vertex(61, 14);
        vertex(58, 13);
        vertex(54, 11);
        vertex(55, 35);
        vertex(60, 32);
        vertex(68, 31);
        vertex(76, 31);
        vertex(81, 38);
        vertex(82, 50);
        vertex(84, 61);
        vertex(83, 69);
        vertex(81, 78);
        vertex(79, 82);
    endShape();
    for (var i = 0; i < 7; i++) {
        fill(0, lerp(65, 0, i/7));
        rect(36-i, 5, 1, 38);
    }
    for (var i = 0; i < 7; i++) {
        fill(0, lerp(65, 0, i/7));
        rect(58+i, 5, 1, 38);
    }
    fill(96, 95, 79, 200);
    rect(36, 5, 22, 38);
    for (var i = 0; i < 7; i++) {
        fill(0, 6);
        ellipse(48, 20, 10+i, 10+i);
    }
    fill(93, 90, 73);
    ellipse(48, 20, 10, 10);
    var metal = get();
    if (metal.mask) {
        metal.mask(metalShape);
    }
    background(0, 0);
    image(handle, 0, 0);
    image(metal, 0, 0);
    return get();
}());
var DragonBattleAxe = (function() {
    background(0);
    fill(255);
    stroke(255);
    beginShape();
        vertex(144, 110);
        vertex(161, 129);
        vertex(169, 142);
        vertex(185, 172);
        vertex(190, 184);
        vertex(193, 189);
        vertex(197, 195);
        vertex(207, 210);
        vertex(219, 225);
        vertex(230, 238);
        vertex(354, 365);
        vertex(348, 371);
        vertex(315, 344);
        vertex(292, 321);
        vertex(266, 294);
        vertex(243, 271);
        vertex(213, 238);
        vertex(207, 232);
        vertex(190, 207);
        vertex(184, 199);
        vertex(164, 162);
        vertex(156, 150);
        vertex(150, 140);
        vertex(144, 131);
        vertex(136, 122);
        vertex(132, 116);
    endShape();
    var handleShape = get();
    background(0, 0);
    for (var i = 0; i < 600; i++) {
        stroke(lerpColor(color(80), color(100), i/600));
        line(400-i, 400, 400, 400-i);
    }
    for (var i = 0; i < 35; i++) {
        stroke(0, lerp(240, 10, i/35)/1.1);
        line(350+i, 400, 150+i, 200);
    }
    noStroke();
    var handle = get();
    if (handle.mask) {
        handle.mask(handleShape);
    }
    background(0);
    fill(255);
    beginShape();
        vertex(145, 110);
        vertex(124, 90);
        vertex(123, 80);
        vertex(112, 72);
        vertex(105, 66);
        vertex(102, 62);
        vertex(88, 60);
        vertex(76, 61);
        vertex(80, 70);
        vertex(81, 79);
        vertex(79, 91);
        vertex(74, 99);
        vertex(76, 102);
        vertex(63, 122);
        vertex(57, 130);
        vertex(68, 125);
        vertex(77, 116);
        vertex(89, 114);
        vertex(101, 105);
        vertex(108, 105);
        vertex(119, 111);
        vertex(120, 111);
        vertex(132, 122);
    endShape();
    var attachmentShape = get();
    background(97, 97, 97);
    var noiseScale = 0.03;
    for (var x = 0; x < 180; x++) {
        for (var y = 0; y < 210; y++) {
            var n = noise(x*noiseScale, y*noiseScale)*255;
            if (n > 120) {
                fill(n, n/3);
            }
            else {
                fill(255-(n/2), n/4);
            }
            rect(x, y, 1, 1);
        }
    }
    var attachment = get();
    if (attachment.mask) {
        attachment.mask(attachmentShape);
    }
    background(0);
    fill(255);
    beginShape();
        vertex(176, 204);
        vertex(157, 198);
        vertex(144, 194);
        vertex(131, 190);
        vertex(122, 188);
        vertex(109, 185);
        vertex(94, 184);
        vertex(88, 184);
        vertex(81, 175);
        vertex(75, 167);
        vertex(70, 162);
        vertex(64, 158);
        vertex(57, 154);
        vertex(50, 150);
        vertex(44, 148);
        vertex(24, 109);
        vertex(18, 94);
        vertex(17, 88);
        vertex(30, 99);
        vertex(35, 102);
        vertex(40, 105);
        vertex(43, 104);
        vertex(44, 102);
        vertex(47, 100);
        vertex(47, 96);
        vertex(48, 91);
        vertex(52, 91);
        vertex(59, 91);
        vertex(64, 89);
        vertex(72, 87);
        vertex(80, 78);
        vertex(88, 72);
        vertex(117, 50);
        vertex(136, 32);
        vertex(179, 2);
        vertex(160, 24);
        vertex(151, 33);
        vertex(143, 46);
        vertex(121, 70);
        vertex(118, 70);
        vertex(117, 72);
        vertex(152, 59);
        vertex(143, 66);
        vertex(131, 74);
        vertex(128, 77);
        vertex(124, 81);
        vertex(123, 82);
        vertex(121, 89);
        vertex(108, 94);
        vertex(105, 98);
        vertex(111, 119);
        vertex(104, 121);
        vertex(99, 122);
        vertex(96, 126);
        vertex(95, 129);
        vertex(94, 136);
        vertex(100, 148);
        vertex(111, 158);
        vertex(128, 158);
        vertex(134, 168);
        vertex(143, 177);
        vertex(158, 183);
    endShape();
    var metalShape = get();
    background(189, 163, 140);
    var noiseScale = 0.02;
    for (var x = 0; x < 180; x++) {
        for (var y = 0; y < 210; y++) {
            var n = noise(x*noiseScale, y*noiseScale)*255;
            if (n < 120) {
                fill(color(119+(n/8), 102+(n/9), 81+(n/4)), n/2);
            }
            else if (n < 135) {
                fill(204, 201, 183, n/2);
            }
            else {
                fill(n, n/3);
            }
            rect(x, y, 1, 1);
        }
    }
    filter(ERODE);
    filter(BLUR, 2);
    fill(247, 240, 202, 50);
    beginShape();
        vertex(41, 109);
        vertex(52, 107);
        vertex(52, 102);
        vertex(52, 99);
        vertex(51, 96);
        vertex(49, 94);
        vertex(50, 92);
        vertex(52, 92);
        vertex(57, 95);
        vertex(60, 98);
        vertex(61, 98);
        vertex(62, 101);
        vertex(59, 104);
        vertex(58, 104);
        vertex(53, 110);
        vertex(52, 114);
        vertex(48, 115);
    endShape();
    filter(BLUR, 1.4);
    filter(ERODE);
    var metal = get();
    if (metal.mask) {
        metal.mask(metalShape);
    }
    background(0, 0);
    pushMatrix();
    translate(68, -35);
    scale(-0.52, 0.48);
    rotate(45);
    image(metal, 0, 0);
    image(handle, 0, 0);
    image(attachment, 0, 0);
    fill(30);
    pushMatrix();
    translate(243, 247);
    rotate(45);
    rect(0, 0, 10, 20, 3);
    popMatrix();
    pushMatrix();
    translate(298, 302);
    rotate(45);
    rect(0, 0, 10, 20, 3);
    popMatrix();
    pushMatrix();
    translate(355, 360);
    rotate(45);
    rect(0, 0, 7, 18, 3);
    rect(0, 6, 13, 6, 3);
    popMatrix();
    noFill();
    stroke(30);
    strokeWeight(5);
    ellipse(364, 382, 20, 20);
    popMatrix();
    return get();
}());
//}

/**Dragon Logo**/
//{
var DragonShape = (function () {
    background(0);
    stroke(255);
    fill(255);
    beginShape();
    vertex(235, 22);
    vertex(91, 241);
    vertex(132, 340);
    vertex(156, 402);
    vertex(206, 482);
    vertex(209, 406);
    vertex(173, 375);
    vertex(181, 338);
    vertex(181, 304);
    vertex(160, 262);
    vertex(168, 244);
    vertex(177, 211);
    vertex(180, 189);
    vertex(182, 183);
    vertex(184, 178);
    vertex(187, 176);
    vertex(191, 176);
    vertex(196, 176);
    vertex(199, 178);
    vertex(199, 179);
    vertex(202, 183);
    vertex(204, 185);
    vertex(205, 182);
    vertex(205, 178);
    vertex(205, 176);
    vertex(201, 167);
    vertex(200, 166);
    vertex(196, 160);
    vertex(190, 155);
    vertex(221, 63);
    vertex(223, 61);
    vertex(224, 59);
    vertex(225, 58);
    vertex(230, 59);
    vertex(234, 62);
    vertex(238, 66);
    vertex(243, 73);
    vertex(243, 66);
    vertex(239, 53);
    vertex(237, 51);
    vertex(236, 50);
    vertex(233, 47);
    vertex(232, 47);
    vertex(230, 46);
    vertex(232, 36);
    endShape();
    beginShape();
    curveVertex(168, 229);
    vertex(168, 229);
    vertex(168, 238);
    vertex(168, 246);
    vertex(169, 254);
    vertex(177, 263);
    vertex(185, 265);
    vertex(197, 265);
    vertex(207, 258);
    vertex(208, 250);
    vertex(206, 244);
    vertex(199, 234);
    vertex(196, 230);
    vertex(200, 232);
    vertex(207, 236);
    vertex(211, 238);
    vertex(215, 240);
    vertex(217, 236);
    vertex(216, 231);
    vertex(215, 226);
    vertex(216, 223);
    vertex(216, 222);
    vertex(224, 230);
    vertex(224, 223);
    vertex(225, 214);
    vertex(229, 204);
    vertex(236, 193);
    vertex(243, 188);
    vertex(248, 186);
    vertex(263, 181);
    vertex(273, 177);
    vertex(284, 173);
    vertex(292, 170);
    vertex(300, 155);
    vertex(297, 144);
    vertex(287, 139);
    vertex(280, 138);
    vertex(267, 138);
    vertex(262, 140);
    vertex(258, 142);
    vertex(252, 146);
    vertex(245, 150);
    vertex(238, 154);
    vertex(235, 159);
    vertex(229, 163);
    vertex(232, 170);
    vertex(227, 171);
    vertex(223, 167);
    vertex(222, 164);
    vertex(221, 159);
    vertex(221, 155);
    vertex(220, 150);
    vertex(225, 148);
    vertex(228, 146);
    vertex(230, 144);
    vertex(232, 137);
    vertex(233, 128);
    vertex(238, 122);
    vertex(242, 117);
    vertex(240, 105);
    vertex(241, 84);
    vertex(245, 97);
    vertex(248, 103);
    vertex(250, 110);
    vertex(254, 109);
    vertex(267, 110);
    vertex(273, 109);
    vertex(280, 105);
    vertex(284, 102);
    vertex(293, 97);
    vertex(293, 99);
    vertex(291, 102);
    vertex(290, 106);
    vertex(287, 110);
    vertex(283, 113);
    vertex(278, 114);
    vertex(278, 118);
    vertex(284, 119);
    vertex(292, 122);
    vertex(296, 124);
    vertex(300, 126);
    vertex(306, 130);
    vertex(309, 133);
    vertex(314, 138);
    vertex(318, 150);
    vertex(319, 162);
    vertex(312, 177);
    vertex(300, 187);
    vertex(288, 190);
    vertex(279, 193);
    vertex(272, 196);
    vertex(260, 200);
    vertex(254, 209);
    vertex(253, 214);
    vertex(257, 224);
    vertex(262, 233);
    vertex(274, 250);
    vertex(277, 243);
    vertex(288, 228);
    vertex(288, 234);
    vertex(288, 241);
    vertex(288, 245);
    vertex(289, 247);
    vertex(298, 237);
    vertex(304, 233);
    vertex(312, 230);
    vertex(309, 237);
    vertex(308, 242);
    vertex(310, 247);
    vertex(314, 253);
    vertex(319, 256);
    vertex(322, 257);
    vertex(326, 258);
    vertex(333, 258);
    vertex(338, 257);
    vertex(349, 253);
    vertex(368, 241);
    vertex(373, 248);
    vertex(370, 266);
    vertex(360, 286);
    vertex(348, 296);
    vertex(340, 302);
    vertex(336, 305);
    vertex(330, 310);
    vertex(324, 316);
    vertex(323, 322);
    vertex(320, 319);
    vertex(319, 310);
    vertex(319, 306);
    vertex(312, 310);
    vertex(303, 318);
    vertex(289, 335);
    vertex(281, 344);
    vertex(275, 351);
    vertex(252, 337);
    vertex(214, 304);
    vertex(215, 337);
    vertex(175, 302);
    vertex(151, 260);
    vertex(151, 260);
    endShape();
    beginShape();
    vertex(254, 322);
    vertex(264, 371);
    vertex(266, 407);
    vertex(243, 444);
    vertex(256, 476);
    vertex(227, 510);
    vertex(266, 571);
    vertex(300, 512);
    vertex(280, 520);
    vertex(280, 525);
    vertex(278, 527);
    vertex(275, 532);
    vertex(272, 535);
    vertex(268, 538);
    vertex(264, 539);
    vertex(260, 538);
    vertex(254, 533);
    vertex(240, 514);
    vertex(271, 476);
    vertex(260, 446);
    vertex(292, 411);
    vertex(294, 316);
    endShape();
    beginShape();
    vertex(324, 24);
    vertex(438, 252);
    vertex(340, 437);
    vertex(326, 446);
    vertex(310, 432);
    vertex(310, 412);
    vertex(324, 411);
    vertex(336, 403);
    vertex(340, 329);
    vertex(349, 316);
    vertex(330, 297);
    vertex(360, 257);
    vertex(360, 194);
    vertex(358, 189);
    vertex(358, 188);
    vertex(356, 186);
    vertex(354, 186);
    vertex(350, 188);
    vertex(348, 190);
    vertex(344, 191);
    vertex(344, 188);
    vertex(344, 186);
    vertex(353, 172);
    vertex(352, 141);
    vertex(345, 102);
    vertex(341, 82);
    vertex(337, 66);
    vertex(334, 61);
    vertex(332, 59);
    vertex(328, 59);
    vertex(326, 61);
    vertex(324, 62);
    vertex(324, 65);
    vertex(320, 65);
    vertex(320, 56);
    vertex(322, 54);
    vertex(327, 49);
    vertex(324, 37);
    endShape();
    return get();
}());
var DragonTexture = (function () {
    var blur = 12;
    background(0, 0);
    background(76, 82, 89);
    noStroke();
    pushMatrix();
    translate(blur * 2 + 5, blur * 2);
    fill(19, 20, 22, 150);
    ellipse(160, 247, 30, 30);
    fill(19, 20, 23, 150);
    ellipse(164, 233, 30, 30);
    fill(19, 20, 22, 150);
    ellipse(166, 226, 30, 30);
    fill(19, 20, 22, 150);
    ellipse(169, 215, 30, 30);
    fill(19, 20, 22, 150);
    ellipse(172, 206, 30, 30);
    fill(21, 22, 24, 150);
    ellipse(173, 196, 30, 30);
    fill(20, 21, 23, 150);
    ellipse(174, 186, 30, 30);
    fill(23, 24, 28, 150);
    ellipse(176, 180, 30, 30);
    fill(19, 20, 24, 150);
    ellipse(180, 174, 30, 30);
    fill(23, 24, 27, 150);
    ellipse(182, 168, 30, 30);
    fill(24, 25, 29, 150);
    ellipse(184, 164, 30, 30);
    fill(21, 22, 27, 150);
    ellipse(189, 165, 30, 30);
    fill(23, 24, 28, 150);
    ellipse(193, 168, 30, 30);
    fill(65, 74, 77, 150);
    ellipse(148, 235, 30, 30);
    fill(42, 47, 49, 150);
    ellipse(152, 220, 30, 30);
    fill(36, 40, 42, 150);
    ellipse(156, 206, 30, 30);
    fill(58, 63, 67, 150);
    ellipse(157, 200, 30, 30);
    fill(68, 73, 76, 150);
    ellipse(158, 186, 30, 30);
    fill(44, 47, 51, 150);
    ellipse(162, 174, 30, 30);
    fill(48, 50, 54, 150);
    ellipse(168, 163, 30, 30);
    fill(50, 53, 57, 150);
    ellipse(176, 152, 30, 30);
    fill(18, 18, 19, 150);
    ellipse(421, 258, 30, 30);
    fill(19, 20, 22, 150);
    ellipse(410, 259, 30, 30);
    fill(20, 22, 24, 150);
    ellipse(400, 270, 30, 30);
    fill(20, 20, 22, 150);
    ellipse(404, 298, 30, 30);
    fill(34, 36, 40, 150);
    ellipse(386, 312, 30, 30);
    fill(32, 36, 39, 150);
    ellipse(388, 322, 30, 30);
    fill(41, 45, 49, 150);
    ellipse(380, 350, 30, 30);
    fill(42, 46, 49, 150);
    ellipse(380, 351, 30, 30);
    fill(58, 63, 67, 150);
    ellipse(373, 357, 30, 30);
    fill(46, 51, 54, 150);
    ellipse(364, 373, 30, 30);
    fill(54, 59, 62, 150);
    ellipse(361, 381, 30, 30);
    fill(173, 180, 187, 150);
    ellipse(168, 364, 30, 30);
    fill(192, 198, 202, 150);
    ellipse(164, 345, 30, 30);
    fill(173, 181, 189, 150);
    ellipse(158, 330, 30, 30);
    fill(164, 173, 178, 150);
    ellipse(156, 322, 30, 30);
    fill(172, 178, 184, 150);
    ellipse(157, 315, 30, 30);
    fill(186, 194, 197, 150);
    ellipse(168, 318, 30, 30);
    fill(178, 185, 188, 150);
    ellipse(172, 318, 30, 30);
    fill(133, 141, 147, 150);
    ellipse(170, 305, 30, 30);
    fill(112, 119, 125, 150);
    ellipse(166, 291, 30, 30);
    fill(112, 119, 125, 150);
    ellipse(166, 291, 30, 30);
    fill(107, 116, 121, 150);
    ellipse(162, 290, 30, 30);
    fill(108, 116, 122, 150);
    ellipse(156, 286, 30, 30);
    fill(69, 76, 82, 150);
    ellipse(154, 274, 30, 30);
    fill(88, 96, 101, 150);
    ellipse(148, 266, 30, 30);
    fill(67, 73, 78, 150);
    ellipse(145, 264, 30, 30);
    fill(70, 78, 82, 150);
    ellipse(140, 264, 30, 30);
    fill(79, 87, 93, 150);
    ellipse(142, 274, 30, 30);
    fill(92, 100, 106, 150);
    ellipse(148, 289, 30, 30);
    fill(131, 140, 144, 150);
    ellipse(153, 301, 30, 30);
    fill(43, 47, 52, 150);
    ellipse(172, 409, 30, 30);
    fill(45, 50, 53, 150);
    ellipse(175, 417, 30, 30);
    fill(46, 50, 54, 150);
    ellipse(179, 423, 30, 30);
    fill(45, 49, 53, 150);
    ellipse(183, 428, 30, 30);
    fill(163, 166, 167, 150);
    ellipse(343, 376, 30, 30);
    fill(217, 222, 226, 150);
    ellipse(349, 361, 30, 30);
    fill(207, 212, 216, 150);
    ellipse(352, 352, 30, 30);
    fill(196, 201, 205, 150);
    ellipse(358, 344, 30, 30);
    fill(144, 150, 155, 150);
    ellipse(361, 330, 30, 30);
    fill(189, 194, 198, 150);
    ellipse(353, 325, 30, 30);
    fill(108, 111, 115, 150);
    ellipse(342, 330, 30, 30);
    fill(223, 222, 225, 150);
    ellipse(344, 342, 30, 30);
    fill(60, 65, 68, 150);
    ellipse(187, 138, 30, 30);
    fill(80, 85, 89, 150);
    ellipse(193, 114, 30, 30);
    fill(87, 92, 96, 150);
    ellipse(200, 95, 30, 30);
    fill(92, 97, 100, 150);
    ellipse(207, 82, 30, 30);
    fill(116, 120, 125, 150);
    ellipse(211, 75, 30, 30);
    fill(100, 111, 115, 150);
    ellipse(380, 238, 30, 30);
    fill(92, 96, 103, 150);
    ellipse(374, 212, 30, 30);
    fill(122, 128, 134, 150);
    ellipse(369, 185, 30, 30);
    fill(114, 123, 130, 150);
    ellipse(366, 158, 30, 30);
    fill(102, 111, 119, 150);
    ellipse(361, 138, 30, 30);
    fill(110, 121, 129, 150);
    ellipse(358, 122, 30, 30);
    fill(66, 79, 81, 150);
    ellipse(352, 110, 30, 30);
    fill(64, 78, 81, 150);
    ellipse(350, 99, 30, 30);
    fill(101, 106, 111, 150);
    ellipse(410, 233, 30, 30);
    fill(73, 78, 81, 150);
    ellipse(400, 202, 30, 30);
    fill(75, 82, 88, 150);
    ellipse(395, 178, 30, 30);
    fill(97, 104, 109, 150);
    ellipse(386, 158, 30, 30);
    fill(76, 84, 87, 150);
    ellipse(380, 146, 30, 30);
    fill(79, 86, 91, 150);
    ellipse(378, 136, 30, 30);
    fill(215, 214, 219, 150);
    ellipse(342, 80, 30, 30);
    fill(178, 182, 187, 150);
    ellipse(340, 70, 30, 30);
    fill(193, 193, 193, 150);
    ellipse(336, 63, 30, 30);
    fill(117, 117, 119, 150);
    ellipse(334, 62, 30, 30);
    fill(139, 139, 139, 150);
    ellipse(330, 59, 30, 30);
    fill(140, 142, 146, 150);
    ellipse(326, 58, 30, 30);
    fill(135, 138, 139, 150);
    ellipse(323, 61, 30, 30);
    fill(186, 193, 193, 150);
    ellipse(240, 276, 30, 30);
    fill(240, 245, 247, 150);
    ellipse(236, 260, 30, 30);
    fill(234, 239, 241, 150);
    ellipse(233, 246, 30, 30);
    fill(121, 129, 134, 150);
    ellipse(232, 237, 30, 30);
    fill(175, 180, 184, 150);
    ellipse(232, 241, 30, 30);
    fill(240, 244, 247, 150);
    ellipse(236, 254, 30, 30);
    fill(202, 209, 213, 150);
    ellipse(168, 361, 30, 30);
    fill(179, 187, 193, 150);
    ellipse(161, 342, 30, 30);
    fill(167, 177, 182, 150);
    ellipse(155, 325, 30, 30);
    fill(168, 175, 181, 150);
    ellipse(156, 315, 30, 30);
    fill(174, 181, 184, 150);
    ellipse(170, 313, 30, 30);
    fill(180, 185, 189, 150);
    ellipse(177, 322, 30, 30);
    fill(192, 197, 200, 150);
    ellipse(175, 338, 30, 30);
    fill(192, 197, 201, 150);
    ellipse(172, 346, 30, 30);
    fill(171, 176, 180, 150);
    ellipse(347, 386, 30, 30);
    fill(218, 223, 225, 150);
    ellipse(345, 361, 30, 30);
    fill(189, 193, 196, 150);
    ellipse(344, 334, 30, 30);
    fill(204, 213, 216, 150);
    ellipse(356, 323, 30, 30);
    fill(186, 193, 198, 150);
    ellipse(360, 329, 30, 30);
    fill(191, 197, 201, 150);
    ellipse(361, 341, 30, 30);
    fill(201, 207, 211, 150);
    ellipse(354, 360, 30, 30);
    fill(109, 118, 124, 150);
    ellipse(248, 209, 30, 30);
    fill(109, 115, 120, 150);
    ellipse(255, 196, 30, 30);
    fill(92, 96, 101, 150);
    ellipse(260, 193, 30, 30);
    fill(163, 171, 175, 150);
    ellipse(266, 193, 30, 30);
    fill(174, 183, 187, 150);
    ellipse(269, 193, 30, 30);
    fill(129, 136, 140, 150);
    ellipse(276, 190, 30, 30);
    fill(173, 178, 181, 150);
    ellipse(283, 189, 30, 30);
    fill(127, 133, 137, 150);
    ellipse(285, 188, 30, 30);
    fill(89, 96, 101, 150);
    ellipse(288, 187, 30, 30);
    fill(105, 115, 120, 150);
    ellipse(292, 186, 30, 30);
    fill(16, 17, 18, 150);
    ellipse(295, 166, 30, 30);
    fill(29, 29, 32, 150);
    ellipse(300, 166, 30, 30);
    fill(31, 36, 39, 150);
    ellipse(307, 166, 30, 30);
    fill(36, 42, 43, 150);
    ellipse(311, 162, 30, 30);
    fill(33, 38, 41, 150);
    ellipse(312, 154, 30, 30);
    fill(38, 43, 46, 150);
    ellipse(312, 148, 30, 30);
    fill(82, 88, 92, 150);
    ellipse(312, 142, 30, 30);
    fill(43, 47, 51, 150);
    ellipse(305, 139, 30, 30);
    fill(37, 42, 46, 150);
    ellipse(301, 138, 30, 30);
    fill(101, 107, 112, 150);
    ellipse(304, 157, 30, 30);
    fill(182, 189, 192, 150);
    ellipse(302, 150, 30, 30);
    fill(155, 159, 162, 150);
    ellipse(301, 146, 30, 30);
    fill(131, 135, 139, 150);
    ellipse(300, 143, 30, 30);
    fill(118, 122, 126, 150);
    ellipse(300, 142, 30, 30);
    fill(136, 141, 146, 150);
    ellipse(296, 140, 30, 30);
    fill(151, 155, 157, 150);
    ellipse(292, 138, 30, 30);
    fill(122, 126, 128, 150);
    ellipse(290, 137, 30, 30);
    fill(66, 71, 75, 150);
    ellipse(288, 135, 30, 30);
    fill(69, 74, 78, 150);
    ellipse(286, 134, 30, 30);
    fill(93, 98, 102, 150);
    ellipse(284, 134, 30, 30);
    fill(119, 124, 128, 150);
    ellipse(280, 134, 30, 30);
    fill(98, 103, 107, 150);
    ellipse(276, 134, 30, 30);
    fill(75, 80, 84, 150);
    ellipse(272, 135, 30, 30);
    fill(84, 89, 92, 150);
    ellipse(268, 136, 30, 30);
    fill(106, 111, 114, 150);
    ellipse(267, 137, 30, 30);
    fill(129, 133, 135, 150);
    ellipse(264, 138, 30, 30);
    fill(115, 120, 124, 150);
    ellipse(260, 139, 30, 30);
    fill(140, 144, 148, 150);
    ellipse(256, 141, 30, 30);
    fill(162, 165, 168, 150);
    ellipse(252, 144, 30, 30);
    fill(179, 181, 183, 150);
    ellipse(251, 146, 30, 30);
    popMatrix();
    filter(BLUR, blur);
    pushMatrix();
    translate(40, 50);
    scale(0.9);
    fill(241, 241, 245, 150);
    beginShape();
    vertex(293, 410);
    vertex(276, 410);
    vertex(254, 442);
    vertex(265, 449);
    endShape();
    fill(236, 242, 244, 150);
    beginShape();
    vertex(238, 440);
    vertex(253, 443);
    vertex(262, 471);
    vertex(251, 475);
    endShape();
    beginShape();
    vertex(275, 474);
    vertex(260, 474);
    vertex(235, 512);
    vertex(244, 520);
    endShape();
    beginShape();
    vertex(272, 526);
    vertex(285, 557);
    vertex(328, 492);
    vertex(288, 494);
    endShape();
    popMatrix();
    filter(BLUR, 5);
    pushMatrix();
    translate(4, 2);
    fill(14, 15, 17, 150);
    beginShape();
    vertex(210, 67);
    vertex(112, 247);
    vertex(123, 247);
    endShape();
    beginShape();
    vertex(346, 70);
    vertex(412, 253);
    vertex(448, 254);
    vertex(410, 316);
    vertex(383, 303);
    vertex(398, 254);
    endShape();
    fill(30, 32, 36, 150);
    beginShape();
    vertex(381, 300);
    vertex(352, 417);
    vertex(413, 315);
    endShape();
    fill(41, 44, 48);
    beginShape();
    vertex(112, 245);
    vertex(164, 400);
    vertex(209, 497);
    vertex(50, 239);
    endShape();
    popMatrix();
    filter(BLUR, 2);
    fill(255, 255, 255, 150);
    beginShape();
    vertex(311, 234);
    vertex(308, 238);
    vertex(307, 241);
    vertex(306, 248);
    vertex(307, 253);
    vertex(311, 258);
    vertex(320, 264);
    vertex(331, 264);
    vertex(340, 262);
    vertex(348, 258);
    vertex(352, 253);
    vertex(352, 250);
    vertex(353, 248);
    vertex(354, 233);
    endShape();
    beginShape();
    vertex(196, 228);
    vertex(207, 242);
    vertex(212, 251);
    vertex(210, 258);
    vertex(201, 268);
    vertex(192, 270);
    vertex(185, 270);
    vertex(176, 268);
    vertex(172, 265);
    vertex(171, 261);
    vertex(169, 256);
    vertex(175, 246);
    endShape();
    filter(BLUR, 1.2);
    fill(23, 24, 29, 100);
    beginShape();
    vertex(237, 226);
    vertex(237, 218);
    vertex(240, 211);
    vertex(241, 206);
    vertex(246, 200);
    vertex(249, 195);
    vertex(255, 193);
    vertex(264, 190);
    vertex(276, 186);
    vertex(287, 184);
    vertex(293, 180);
    vertex(300, 168);
    vertex(304, 161);
    vertex(306, 154);
    vertex(307, 146);
    vertex(305, 154);
    vertex(300, 164);
    vertex(297, 169);
    vertex(285, 175);
    vertex(276, 179);
    vertex(264, 182);
    vertex(256, 185);
    vertex(246, 193);
    vertex(240, 197);
    vertex(235, 201);
    vertex(232, 211);
    vertex(232, 217);
    endShape();
    filter(BLUR, 2);
    fill(48, 53, 56, 50);
    beginShape();
    vertex(243, 134);
    vertex(243, 130);
    vertex(245, 126);
    vertex(248, 125);
    vertex(253, 122);
    vertex(258, 122);
    vertex(263, 123);
    vertex(264, 125);
    vertex(251, 131);
    endShape();
    stroke(255, 60);
    strokeWeight(2);
    noFill();
    beginShape();
    vertex(237, 324);
    vertex(274, 355);
    vertex(305, 316);
    vertex(274, 255);
    vertex(263, 300);
    vertex(228, 260);
    endShape(CLOSE);
    beginShape();
    vertex(237, 324);
    vertex(213, 304);
    vertex(216, 338);
    vertex(182, 310);
    endShape();
    beginShape();
    vertex(191, 323);
    vertex(173, 294);
    vertex(166, 284);
    vertex(163, 278);
    vertex(162, 266);
    vertex(162, 258);
    vertex(165, 250);
    endShape();
    beginShape();
    vertex(304, 316);
    vertex(317, 306);
    vertex(320, 326);
    vertex(326, 315);
    vertex(328, 314);
    vertex(337, 306);
    vertex(347, 296);
    vertex(354, 283);
    vertex(359, 244);
    endShape();
    filter(BLUR, 1.3);
    filter(ERODE, 50);
    return get();
}());
if (DragonTexture.mask) {
    DragonTexture.mask(DragonShape);
}

var Dragon = (function() {
    background(0, 0);
    image(DragonTexture, 0, 0);
    return get();
}());
//}

/**Poster**/
//{
var Background = (function() {
    background(3, 46, 84);
    pushMatrix();
    translate(2, 2);
    noStroke();
    fill(7, 51, 89);
    for (var i = 0; i < 580; i += 61) {
        quad(i, 0, i+26, 0, 0, i+26, 0, i);
        quad(600-i, 600, 600 - (i+26), 600, 600, 600 - (i+26), 600, 600-i);
    }
    
    pushMatrix();
    translate(600, 0);
    rotate(90);
    for (var i = 0; i < 580; i += 61) {
        quad(i, 0, i+26, 0, 0, i+26, 0, i);
        quad(600-i, 600, 600 - (i+26), 600, 600, 600 - (i+26), 600, 600-i);
    }
    popMatrix();
    popMatrix();
    filter(BLUR, 2);
    
    noFill();
    strokeWeight(2);
    
    var num = 240;
    for (var i = 0; i < num; i++) {
        stroke(0, lerp(60, 0, i/num));
        ellipse(300, 300, 900-(i*2), 900-(i*2));
    }
    return get();
}());
var Skyrim = (function() {
    background(0, 0);
    var letters = {
        "S": function () {
            beginShape();
            vertex(260, 945);
            bezierVertex(181, 920, 125, 852, 114, 765);
            bezierVertex(109, 729, 112, 710, 133, 667);
            bezierVertex(168, 597, 183, 584, 330, 502);
            bezierVertex(473, 423, 512, 384, 514, 321);
            bezierVertex(515, 248, 447, 200, 343, 200);
            bezierVertex(243, 201, 171, 247, 127, 340);
            vertex(105, 385);
            vertex(102, 306);
            bezierVertex(99, 229, 100, 226, 132, 193);
            bezierVertex(197, 126, 340, 100, 459, 136);
            bezierVertex(554, 164, 630, 262, 630, 357);
            bezierVertex(630, 373, 618, 410, 604, 439);
            bezierVertex(573, 501, 516, 547, 385, 614);
            bezierVertex(273, 671, 221, 721, 213, 779);
            bezierVertex(207, 825, 222, 850, 272, 876);
            bezierVertex(337, 910, 482, 880, 534, 821);
            bezierVertex(564, 788, 571, 796, 568, 857);
            vertex(565, 914);
            vertex(500, 937);
            bezierVertex(425, 963, 329, 966, 260, 945);
            endShape(CLOSE);
        },
        "K1": function () {
            beginShape();
            vertex(1079, 923);
            bezierVertex(1100, 898, 1100, 889, 1098, 533);
            bezierVertex(1096, 256, 1092, 166, 1083, 158);
            bezierVertex(1056, 136, 1073, 130, 1160, 130);
            bezierVertex(1210, 130, 1250, 132, 1250, 135);
            bezierVertex(1250, 138, 1243, 151, 1235, 164);
            bezierVertex(1221, 184, 1219, 239, 1220, 541);
            bezierVertex(1220, 881, 1221, 896, 1240, 923);
            vertex(1261, 950);
            vertex(1160, 950);
            vertex(1059, 950);
            vertex(1079, 923);
            endShape(CLOSE);
        },
        "K2": function () {
            beginShape();
            vertex(1528, 916);
            bezierVertex(1534, 868, 1518, 847, 1282, 578);
            bezierVertex(1269, 562, 1274, 552, 1342, 468);
            bezierVertex(1383, 417, 1422, 365, 1429, 352);
            bezierVertex(1435, 340, 1465, 302, 1496, 269);
            bezierVertex(1550, 207, 1567, 173, 1556, 145);
            bezierVertex(1551, 132, 1567, 130, 1663, 130);
            vertex(1775, 130);
            vertex(1739, 159);
            bezierVertex(1719, 176, 1662, 249, 1611, 323);
            bezierVertex(1528, 444, 1514, 460, 1474, 475);
            bezierVertex(1449, 484, 1413, 507, 1393, 526);
            vertex(1356, 561);
            vertex(1401, 608);
            bezierVertex(1426, 634, 1495, 709, 1556, 774);
            bezierVertex(1616, 840, 1683, 906, 1704, 922);
            vertex(1743, 950);
            vertex(1634, 950);
            vertex(1524, 950);
            vertex(1528, 916);
            endShape(CLOSE);
        },
        "Y": function () {
            beginShape();
            vertex(2100, 940);
            bezierVertex(2100, 935, 2104, 930, 2109, 930);
            bezierVertex(2124, 930, 2169, 853, 2277, 644);
            vertex(2382, 440);
            vertex(2371, 339);
            bezierVertex(2365, 284, 2363, 228, 2366, 214);
            bezierVertex(2370, 199, 2365, 178, 2351, 155);
            vertex(2331, 120);
            vertex(2425, 120);
            bezierVertex(2477, 120, 2520, 122, 2520, 125);
            bezierVertex(2520, 128, 2513, 142, 2504, 155);
            bezierVertex(2492, 174, 2486, 214, 2482, 310);
            bezierVertex(2476, 459, 2468, 432, 2605, 714);
            bezierVertex(2653, 813, 2703, 901, 2720, 919);
            vertex(2752, 950);
            vertex(2667, 950);
            vertex(2583, 950);
            vertex(2587, 903);
            bezierVertex(2590, 860, 2584, 841, 2522, 720);
            bezierVertex(2484, 646, 2447, 585, 2440, 585);
            bezierVertex(2423, 585, 2288, 846, 2287, 880);
            bezierVertex(2286, 894, 2289, 915, 2294, 928);
            bezierVertex(2301, 950, 2301, 950, 2201, 950);
            bezierVertex(2140, 950, 2100, 946, 2100, 940);
            endShape(CLOSE);
        },
        "R": function () {
            beginShape();
            vertex(3120, 945);
            bezierVertex(3120, 942, 3127, 928, 3136, 914);
            bezierVertex(3151, 893, 3153, 844, 3154, 531);
            bezierVertex(3155, 202, 3154, 171, 3138, 153);
            bezierVertex(3128, 142, 3120, 130, 3120, 127);
            bezierVertex(3120, 123, 3162, 120, 3214, 120);
            vertex(3308, 120);
            vertex(3289, 157);
            bezierVertex(3271, 191, 3270, 220, 3270, 537);
            vertex(3270, 880);
            vertex(3358, 880);
            bezierVertex(3474, 879, 3519, 868, 3553, 830);
            bezierVertex(3575, 805, 3580, 790, 3580, 749);
            bezierVertex(3580, 644, 3501, 570, 3389, 570);
            bezierVertex(3367, 570, 3350, 567, 3350, 564);
            bezierVertex(3350, 561, 3396, 483, 3453, 392);
            bezierVertex(3510, 300, 3566, 209, 3578, 189);
            bezierVertex(3608, 139, 3641, 119, 3706, 113);
            bezierVertex(3736, 110, 3760, 109, 3760, 112);
            bezierVertex(3760, 114, 3732, 159, 3698, 211);
            bezierVertex(3663, 263, 3624, 329, 3611, 357);
            bezierVertex(3592, 399, 3581, 409, 3551, 419);
            bezierVertex(3505, 432, 3434, 492, 3444, 508);
            bezierVertex(3448, 515, 3460, 520, 3470, 520);
            bezierVertex(3481, 520, 3514, 529, 3544, 540);
            bezierVertex(3613, 566, 3664, 621, 3685, 691);
            bezierVertex(3703, 753, 3697, 798, 3664, 856);
            bezierVertex(3636, 906, 3591, 929, 3501, 941);
            bezierVertex(3429, 950, 3120, 953, 3120, 945);
            endShape(CLOSE);
        },
        "I": function () {
            beginShape();
            vertex(4137, 923);
            bezierVertex(4153, 899, 4155, 862, 4158, 577);
            bezierVertex(4161, 249, 4155, 173, 4123, 138);
            bezierVertex(4108, 121, 4112, 120, 4209, 120);
            bezierVertex(4266, 120, 4310, 123, 4308, 128);
            bezierVertex(4270, 201, 4270, 201, 4270, 544);
            bezierVertex(4269, 826, 4272, 884, 4285, 909);
            bezierVertex(4293, 926, 4300, 941, 4300, 945);
            bezierVertex(4300, 948, 4259, 950, 4210, 950);
            vertex(4120, 950);
            vertex(4137, 923);
            endShape(CLOSE);
        },
        "M": function () {
            beginShape();
            vertex(4685, 923);
            bezierVertex(4702, 898, 4704, 864, 4707, 588);
            bezierVertex(4711, 275, 4704, 182, 4675, 150);
            bezierVertex(4667, 141, 4660, 130, 4660, 127);
            bezierVertex(4660, 123, 4701, 120, 4750, 120);
            bezierVertex(4800, 120, 4840, 122, 4840, 125);
            bezierVertex(4840, 128, 4833, 141, 4826, 153);
            bezierVertex(4800, 191, 4795, 277, 4800, 554);
            vertex(4805, 824);
            vertex(4950, 622);
            bezierVertex(5030, 512, 5098, 421, 5101, 421);
            bezierVertex(5104, 420, 5138, 466, 5176, 523);
            bezierVertex(5214, 579, 5248, 627, 5251, 630);
            bezierVertex(5254, 633, 5285, 677, 5321, 729);
            vertex(5385, 823);
            vertex(5388, 749);
            bezierVertex(5390, 708, 5390, 559, 5388, 418);
            bezierVertex(5386, 229, 5382, 158, 5373, 148);
            bezierVertex(5348, 124, 5361, 120, 5450, 120);
            bezierVertex(5541, 120, 5558, 128, 5529, 157);
            bezierVertex(5523, 163, 5514, 188, 5509, 212);
            bezierVertex(5498, 269, 5497, 800, 5508, 867);
            bezierVertex(5514, 903, 5513, 921, 5506, 924);
            bezierVertex(5500, 926, 5503, 929, 5512, 929);
            bezierVertex(5521, 930, 5532, 935, 5535, 940);
            bezierVertex(5539, 946, 5510, 950, 5456, 950);
            vertex(5370, 950);
            vertex(5322, 883);
            bezierVertex(5296, 846, 5262, 801, 5245, 784);
            bezierVertex(5206, 742, 5130, 635, 5130, 622);
            bezierVertex(5130, 617, 5124, 607, 5117, 601);
            bezierVertex(5106, 593, 5092, 607, 5050, 668);
            bezierVertex(5020, 710, 4992, 750, 4988, 755);
            bezierVertex(4983, 761, 4952, 806, 4917, 855);
            vertex(4854, 945);
            vertex(4761, 948);
            vertex(4667, 951);
            vertex(4685, 923);
            endShape(CLOSE);
        },
    };
    
    fill(255);
    pushMatrix();
    translate(0, 108);
    scale(0.1, -0.1);
    for (var i in letters) {
        letters[i]();
    }
    popMatrix();
    return get();
}());

draw = function() {
    randomSeed(1);
    
    image(Background, 0, 0);
    pushMatrix();
    translate(114, 30);
    scale(0.7);
    image(Dragon, 0, 0);
    popMatrix();
    
    image(IronWarAxe, 0, 60);
    pushMatrix();
    translate(590, 0);
    scale(-1, 1);
    image(DragonBattleAxe, 0, 60);
    popMatrix();
    
    fill(255);
    textFont(createFont("Calibri Bold"), 40);
    textAlign(CENTER, CENTER);
    text("HIRING NOW", 300, 550);
    fill(255, 10);
    
    var n = 5;
    for (var i = 0; i < 40; i++) {
        text("HIRING NOW", 300 + random(-n, n), 550 + random(-n, n));
    }
    
    for (var i = 0; i < 3; i++) {
        var f = random(-2, 2);
        image(Skyrim, 160+f, 450+f, 300, 300);
    }
    
    drawHuntingBow(40, 310, animateBowSnap());
    arrow(135 - arrowX, 428, 0.7, 0.7, 90);
    pushMatrix();
    pushMatrix();
    translate(560, 310);
    scale(-1, 1);
    drawHuntingBow(0, 0, animateBowSnap());
    popMatrix();
    arrow((600-135) + arrowX, 428, -0.7, 0.7, 90);
    popMatrix();
    if (arrowX < 20 && !arrowOff) {
        arrowX ++;
    }
    else {
        arrowOff = true;
    }
    if (arrowOff) {
        arrowX -= arrowSpeed;
        arrowSpeed = lerp(arrowSpeed, 10, 0.1);
    }
};
//}

//}