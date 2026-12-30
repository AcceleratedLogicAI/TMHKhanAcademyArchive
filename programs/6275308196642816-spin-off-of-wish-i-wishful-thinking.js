

/** WISH I debut graphic- "Wishful Thinking" **/


/** Slightly unfinished due to inactivity and technical issues. **/

//?width=880&&height=700

/**

In this graphic, WISH I members:

ami-ari
NL
F4stB01

Additional programmers whose work was used:

BirdySparrowCatcher (BSC)
VEXCESS
angel (feedback)
KWC

REFERENCES:
DANDELION Studio is experiencing complications posting off-site links. The references were found on Pinterest.

**/

//Started 8/7/22
//Finished 8/26/22

//Credit to angel for critiquing rock shading by ami-ari

//size(880, 700, P2D);
smooth();
randomSeed(1);
noiseSeed(1);

// Credit to KWC (@MKaelin368)
var setTimeout = function(time) {
    this[["KAInfiniteLoopSetTimeout"]](time);
};
setTimeout(10000);

// Credit to VEXCESS (@VXS)
{
var imageData = {
    width: 0,
    height: 0,
    data: []
};
}

background(255, 255, 255, 1);

noStroke();
fill(255, 255, 255, 50);
rect(430, -10, 460, 720);
filter(BLUR, 10);

var blur = get();

//Ocean background and rocks (ami-ari)
//{
function waves(x, y, r, sx, sy) {
    pushMatrix();
    pushStyle();
    rotate(r);
    translate(x, y);
    scale(sx, sy);
    
    stroke(240, 150);
    noFill();
    beginShape();
        vertex(0, 300);
        bezierVertex(6, 298, 16, 299, 30, 307);
        bezierVertex(54, 317, 46, 306, 78, 303);
        bezierVertex(107, 304, 107, 306, 132, 317);
        bezierVertex(168, 328, 152, 306, 174, 313);
        bezierVertex(202, 328, 206, 306, 233, 321);
        bezierVertex(263, 335, 284, 306, 302, 310);
        bezierVertex(329, 318, 334, 301, 361, 321);
        bezierVertex(382, 334, 381, 339, 430, 321);
    endShape(); // outline
    
    strokeWeight(9);
    stroke(255, 10);
    beginShape();
        vertex(0, 300);
        bezierVertex(6, 298, 16, 299, 30, 307);
        bezierVertex(54, 317, 46, 306, 78, 303);
        bezierVertex(107, 304, 107, 306, 132, 317);
        bezierVertex(168, 328, 152, 306, 174, 313);
        bezierVertex(202, 328, 206, 306, 233, 321);
        bezierVertex(263, 335, 284, 306, 302, 310);
        bezierVertex(329, 318, 334, 301, 361, 321);
        bezierVertex(382, 334, 381, 339, 430, 321);
    endShape(); // "blurriness"
    popStyle();
    popMatrix();
} // waves function

{
    pushMatrix();
    scale(1.6, 0.3);
    translate(-42, 530);
    
    for (var i = 127; i < 864; i++) {
        noStroke();
        fill(lerpColor(color(0xffd8e2ec), color(0xff90b4ce), i / height));
        rect(0, i+175, width, -75);
    }
    popMatrix();
} // sea

{
    waves();
    waves(-128, -211, -6, 1.8);
    waves(419, -147, 3, -1.3, 1.2);
    waves(-30, 17, -5, 1.4, 0.8);
    waves(-107, -15, 1, 1.4, 0.9);
    waves(-107, -50, -2, 1.5, 1.1);
    waves(419, 13, 1, -1.2, 1.1);
    waves(535, 28, 1, -1.4, 1.1);
} // mega waves lol

var islandTexture = (function() {
    var msk = createGraphics(width, height, P2D);
    msk.background(0);
    
    msk.pushMatrix();
    msk.translate(-2, -76);
    msk.scale(1.3);
    
    msk.noStroke();
    msk.fill(255);
    msk.beginShape();
        msk.vertex(25, 281);
        msk.vertex(89, 256);
        msk.vertex(111, 265);
        msk.vertex(143, 248);
        msk.bezierVertex(164, 249, 165, 250, 191, 246);
        msk.bezierVertex(220, 258, 234, 269, 245, 275);
        msk.bezierVertex(200, 285, 181, 282, 100, 281);
        msk.vertex(97, 285);
        msk.bezierVertex(111, 288, 99, 292, 86, 291);
        msk.vertex(81, 293);
        msk.vertex(82, 297);
        msk.vertex(74, 297);
        msk.vertex(76, 301);
        msk.vertex(65, 303);
        msk.vertex(68, 306);
        msk.bezierVertex(69, 309, 74, 314, 75, 316);
        msk.bezierVertex(67, 315, 66, 322, 65, 321);
        msk.bezierVertex(77, 329, 99, 332, 106, 332);
        msk.bezierVertex(114, 341, 121, 353, 128, 353);
        msk.bezierVertex(142, 364, 179, 344, 187, 350);
        msk.bezierVertex(191, 356, 250, 341, 279, 338);
        msk.bezierVertex(299, 337, 303, 341, 313, 349);
        msk.vertex(313, 370);
        msk.vertex(-4, 370);
        msk.vertex(-4, 322);
        msk.bezierVertex(-24, 323, 8, 304, 55, 308);
        msk.bezierVertex(36, 315, 9, 305, 38, 304);
        msk.vertex(44, 300);
        msk.bezierVertex(41, 295, 48, 291, 61, 294);
        msk.bezierVertex(65, 299, 48, 284, 71, 287);
        msk.bezierVertex(73, 285, 68, 281, 83, 282);
        msk.vertex(83, 280);
        msk.bezierVertex(50, 281, 56, 281, 25, 281);
    msk.endShape();
    msk.beginShape();
        msk.vertex(219, 265);
        msk.bezierVertex(251, 261, 238, 261, 259, 255);
        msk.bezierVertex(272, 251, 282, 258, 297, 266);
        msk.bezierVertex(272, 265, 254, 271, 227, 266);
    msk.endShape();
    msk.popMatrix();
    
    msk = msk.get(); // get the shape
    
    var bkg = createGraphics(width, height, P2D);
    
    bkg.pushMatrix();
    bkg.noStroke();
    
    bkg.fill(0xff1b3f73);
    bkg.quad(42, 293, 112, 247, 145, 267, 106, 288);
    bkg.fill(0xff7594c0);
    bkg.bezier(27, 288, 59, 295, 98, 284, 86, 255);
    bkg.bezier(60, 266, 93, 275, 121, 270, 113, 255); // left clump of rock
    
    bkg.fill(0xff224879);
    bkg.quad(99, 294, 172, 247, 250, 240, 327, 288);
    bkg.fill(0xff557aa7);
    bkg.bezier(105, 288, 113, 289, 196, 267, 182, 248);
    bkg.fill(0xff1b3156);
    bkg.bezier(208, 246, 211, 253, 243, 256, 240, 244);
    bkg.fill(0xff396097);
    bkg.bezier(244, 241, 253, 247, 243, 280, 344, 295); // middle clump of rock
    
    bkg.fill(0xff193e73);
    bkg.quad(307, 277, 264, 247, 319, 240, 443, 288);
    bkg.fill(0xff5076a7);
    bkg.bezier(315, 259, 288, 253, 344, 303, 347, 247); // right clump of rock
    
    bkg.fill(0xff224879);
    bkg.quad(10, 313, 108, 288, 141, 289, 118, 354);
    bkg.fill(0xff2e5280);
    bkg.ellipse(75, 330, 41, 30);
    bkg.fill(0xff3f6491);
    bkg.beginShape();
        bkg.vertex(15, 327);
        bkg.vertex(58, 334);
        bkg.bezierVertex(63, 325, 62, 324, 65, 322);
        bkg.vertex(75, 321);
        bkg.bezierVertex(84, 319, 84, 319, 77, 305);
        bkg.vertex(20, 282);
    bkg.endShape();
    bkg.fill(0xff6080a9);
    bkg.beginShape();
        bkg.vertex(26, 324);
        bkg.vertex(45, 326);
        bkg.bezierVertex(36, 320, 49, 324, 49, 323);
        bkg.vertex(58, 320);
        bkg.bezierVertex(64, 302, 67, 335, 77, 307);
        bkg.vertex(20, 282);
    bkg.endShape(); // trail of rocks
    
    bkg.fill(0xff204673);
    bkg.quad(-43, 328, 222, 358, 227, 407, -7, 404);
    bkg.quad(-43, 328, 18, 326, 56, 333, 61, 341);
    bkg.ellipse(356, 371, 105, 105);
    bkg.fill(0xff3f6c95);
    bkg.bezier(-7, 331, -3, 350, 30, 339, 15, 327);
    bkg.quad(219, 358, 327, 358, 326, 407, 226, 407);
    bkg.bezier(326, 365, 340, 372, 339, 388, 323, 403); // closer rocks
    
    for (var i = 0; i < 100000; i++) {
        bkg.fill(0, 5);
        bkg.ellipse(random(0, 400), random(168, 502), 2, 2);
    } // the lag/texture
    bkg.popMatrix();
    bkg = bkg.get();
    bkg.mask(msk); // adding it all together
    
    image(bkg, 0, 0);
    filter(BLUR, 2);

    return get();
})(); // mask of the rocks

//}

background(227, 227, 227);

//Bush outside (BSC)
//{
noStroke();
fill(217, 217, 217);
//fill(255, 0, 0);
beginShape();
    vertex(337, 343);
    vertex(125, 314);
    vertex(125, 114);
    vertex(157, 83);
    vertex(177, 71);
    vertex(166, 93);
    vertex(176, 87);
    bezierVertex(183, 100, 179, 103, 158, 105);
    bezierVertex(153, 114, 154, 121, 162, 121);
    vertex(168, 114);
    vertex(170, 114);
    vertex(177, 121);
    vertex(174, 125);
    vertex(189, 110);
    vertex(195, 113);
    vertex(185, 123);
    bezierVertex(201, 116, 220, 110, 207, 123);
    vertex(219, 130);
    vertex(209, 141);
    vertex(215, 143);
    bezierVertex(215, 142, 220, 123, 240, 123);
    bezierVertex(235, 117, 241, 95, 259, 74);
    vertex(248, 111);
    vertex(276, 108);
    vertex(255, 121);
    vertex(248, 140);
    vertex(268, 143);
    vertex(233, 175);
    vertex(236, 150);
    vertex(224, 163);
    vertex(218, 201);
    vertex(225, 192);
    vertex(228, 193);
    vertex(222, 214);
    vertex(225, 214);
    vertex(252, 197);
    vertex(260, 199);
    bezierVertex(245, 220, 255, 225, 264, 227);
    vertex(266, 212);
    vertex(278, 225);
    vertex(281, 216);
    vertex(276, 211);
    vertex(279, 207);
    bezierVertex(291, 204, 295, 213, 305, 217);
    vertex(302, 205);
    bezierVertex(291, 204, 287, 198, 288, 191);
    vertex(282, 191);
    vertex(281, 204);
    bezierVertex(263, 191, 267, 180, 284, 173);
    bezierVertex(259, 103, 280, 104, 291, 149);
    vertex(290, 120);
    bezierVertex(297, 116, 308, 152, 310, 176);
    bezierVertex(309, 158, 311, 150, 319, 136);
    bezierVertex(297, 114, 311, 96, 321, 135);
    vertex(326, 132);
    vertex(322, 120);
    bezierVertex(292, 93, 305, 84, 325, 112);
    vertex(306, 74);
    bezierVertex(319, 73, 333, 95, 338, 119);
endShape();
beginShape();
    vertex(334, 86);
    bezierVertex(329, 41, 294, 57, 331, 87);
endShape();

//}

//Fence outside (BSC)
//{
    var fenceBoard = function(x, y) {

        pushMatrix();

        translate(x, y);

        stroke(117, 109, 109);
        strokeWeight(0.5);
        fill(171, 162, 162);
        beginShape();
            vertex(337, 180);
            vertex(337, 198);
            vertex(135, 175);
            vertex(137, 158);
        endShape(CLOSE);
        fill(191, 184, 184);
        beginShape();
            vertex(337, 183);
            vertex(337, 179);
            vertex(135, 157);
            vertex(137, 160);
        endShape(CLOSE);

        popMatrix();

};
fenceBoard(0, 0);
fenceBoard(0, 60);
fenceBoard(0, 124);
    stroke(120, 116, 116);
    strokeWeight(1);
    fill(163, 153, 153);
    beginShape();
        vertex(164, 319);
        vertex(163, 178);
        vertex(177, 180);
        vertex(178, 321);
    endShape();
    fill(191, 185, 184);
    beginShape();
        vertex(176, 321);
        vertex(174, 179);
        vertex(181, 180);
        vertex(181, 221);
        vertex(177, 223);
        vertex(177, 240);
        vertex(181, 240);
        vertex(182, 286);
        vertex(178, 288);
        vertex(178, 303);
        vertex(183, 305);
        vertex(183, 323);
    endShape();

//Window (BSC)
    //Half on the left
    stroke(107, 99, 99);
    strokeWeight(1.3);
    fill(150, 129, 125);
    beginShape();
        vertex(-2, -2);
        vertex(90, -2);
        vertex(89, 326);
        vertex(-2, 343);
    endShape();
    //We love the names!
        var windowPain = function(x, y, sx, sy) {

            pushMatrix();
            pushStyle();

            translate(x, y);
            scale(sx, sy);

            stroke(102, 90, 90);
            strokeWeight(1.3);
            fill(214, 203, 203);
            beginShape();
                vertex(25, 45);
                vertex(25, 126);
                vertex(68, 121);
                vertex(68, 40);
            endShape(CLOSE);
            noStroke();
            fill(230, 223, 223);
            beginShape();
                vertex(26, 49);
                vertex(26, 124);
                vertex(62, 119);
                vertex(62, 46);
            endShape();

            popStyle();
            popMatrix();

        };
        windowPain(-37, -59);
        windowPain(12, -64);
        windowPain(-37, 26);
        windowPain(12, 21);
        windowPain(-37, 112);
        windowPain(12, 106);
        windowPain(-37, 198);
        windowPain(12, 192);
        //Details + frame
        stroke(105, 99, 99);
        fill(150, 129, 129);
        quad(-2, 66, 85, 57, 85, 61, -2, 70);
        quad(-2, 157, 85, 146, 85, 141, -2, 151);
        quad(-2, 243, 85, 232, 85, 227, -2, 238);
        noStroke();
        rect(32, 56, 4, 85);
        rect(32, 150, 4, 86);
        stroke(125, 96, 96);
        strokeWeight(1.3);
        fill(163, 139, 134);
        beginShape();
            vertex(-2, 343);
            vertex(-2, 324);
            vertex(81, 311);
            vertex(89, 315);
            vertex(89, 328);
        endShape(CLOSE);
        noFill();
        line(-2, 326, 86, 313);
        fill(150, 132, 132);
        beginShape();
            vertex(-2, 343);
            vertex(-2, 357);
            vertex(105, 339);
            vertex(105, 328);
            vertex(99, 326);
        endShape(CLOSE);
        noStroke();
        fill(201, 170, 165);
        beginShape();
            vertex(104, 339);
            vertex(104, 328);
            vertex(99, 326);
            bezierVertex(80, 332, 64, 340, 67, 346);
        endShape();
        noFill();
        stroke(117, 81, 81);
        line(-2, 347, 4, 345);
        line(97, 330, 16, 344);
        stroke(99, 74, 70);
        strokeWeight(0.5);
        fill(191, 162, 157);
        beginShape();
            vertex(90, -2);
            vertex(88, 327);
            vertex(97, 326);
            vertex(100, -2);
        endShape();
        stroke(120, 97, 97);
        fill(145, 125, 125);
        beginShape();
            vertex(108, -2);
            vertex(105, 329);
            vertex(97, 326);
            vertex(100, -2);
        endShape();
        fill(214, 186, 178);
        beginShape();
            vertex(108, -2);
            vertex(105, 329);
            vertex(135, 320);
            vertex(137, -2);
        endShape();
    //Half on the right
    stroke(135, 118, 118);
    strokeWeight(1);
    fill(196, 161, 154);
    quad(339, -2, 354, -2, 352, 346, 336, 345);
    strokeWeight(1.3);
    fill(171, 149, 149);
    quad(449, -2, 353, -2, 352, 346, 450, 357);
    windowPain(438, -54, -1.17, 1.00);
    windowPain(438, 33, -1.17, 1.00);
    windowPain(438, 118, -1.17, 1.00);
    windowPain(438, 203, -1.17, 1.00);
    windowPain(494, 210, -1.17, 1.00);
    windowPain(494, 124, -1.17, 1.00);
    windowPain(494, 39, -1.17, 1.00);
    windowPain(494, -47, -1.17, 1.00);
    quad(449, 76, 356, 67, 356, 72, 450, 81);
    quad(449, 167, 356, 159, 356, 154, 450, 162);
    quad(449, 253, 356, 243, 356, 239, 450, 249);
    fill(204, 174, 167);
    quad(449, 339, 352, 328, 357, 324, 450, 334);
    fill(171, 149, 149);
    quad(412, 332, 408, 332, 409, -2, 412, -2);
    noStroke();
    fill(214, 203, 203);
    beginShape();
        vertex(407, 309);
        vertex(407, 327);
        vertex(363, 322);
        vertex(363, 303);
    endShape();
    beginShape();
        vertex(407, 252);
        vertex(407, 264);
        vertex(363, 259);
        vertex(363, 247);
    endShape();
    beginShape();
        vertex(407, 186);
        vertex(407, 205);
        vertex(363, 201);
        vertex(363, 180);
    endShape();
    beginShape();
        vertex(418, 188);
        vertex(442, 190);
        vertex(444, 248);
        vertex(429, 246);
        vertex(430, 210);
        vertex(418, 207);
    endShape();
    beginShape();
        vertex(415, 266);
        vertex(429, 268);
        vertex(432, 313);
        vertex(415, 311);
        vertex(416, 328);
        vertex(442, 332);
        vertex(442, 253);
        vertex(416, 252);
    endShape();
        //Details + frame again
        stroke(89, 89, 89);
        strokeWeight(0.5);
        fill(227, 203, 198);
        beginShape();
            vertex(108, 328);
            vertex(135, 321);
            vertex(135, 316);
            vertex(336, 339);
            vertex(336, 346);
            vertex(447, 358);
            vertex(447, 371);
        endShape();
        strokeWeight(1);
        fill(168, 155, 151);
        beginShape();
            vertex(105, 328);
            vertex(106, 339);
            vertex(452, 388);
            vertex(452, 371);
        endShape(CLOSE);
        noStroke();
        beginShape();
            vertex(135, 318);
            vertex(132, 321);
            vertex(337, 346);
            vertex(335, 341);
        endShape();
        beginShape();
            vertex(112, 326);
            vertex(120, 323);
            vertex(334, 348);
            vertex(338, 346);
            vertex(448, 357);
            vertex(448, 370);
            vertex(341, 357);
            vertex(343, 353);
        endShape();
//}

//Part of bed and lower wall (BSC)
//{
noStroke();
fill(171, 168, 168);
beginShape();
    vertex(0, 440);
    vertex(0, 358);
    vertex(107, 339);
    vertex(454, 389);
    vertex(454, 440);
endShape();
stroke(99, 85, 80);
strokeWeight(1);
fill(156, 137, 131);
beginShape();
    vertex(92, 370);
    vertex(91, 342);
    vertex(105, 339);
    vertex(106, 363);
endShape();
beginShape();
    vertex(117, 370);
    vertex(119, 340);
    vertex(105, 339);
    vertex(106, 363);
endShape();
    //Part of bed
    stroke(99, 99, 99);
    strokeWeight(1.3);
    fill(145, 136, 136);
    beginShape();
        vertex(438, 709);
        vertex(444, 655);
        vertex(392, 700);
    endShape();
    fill(161, 156, 156);
    beginShape();
        vertex(201, 716);
        vertex(444, 609);
        vertex(465, 667);
        vertex(392, 700);
    endShape();
    fill(161, 161, 161);
    beginShape();
        vertex(201, 718);
        vertex(444, 609);
        vertex(465, 508);
        vertex(40, 700);
    endShape();
//}

//Bed and girl in the first image (NL)
//{
function stuff1(x,y){
    pushMatrix();
    translate(x,y);
    //pillow two fill
    noStroke();
    fill(176, 176, 176);
    beginShape();
    vertex(222,336);
    bezierVertex(230,335,270,328,303,353);
    bezierVertex(303,353,307,358,311,355);
    bezierVertex(311,355,325,350,338,359);
    vertex(338,464);
    bezierVertex(305,475,315,478,305,484);
    bezierVertex(305,484,285,498,263,478);
    vertex(258,477);
    bezierVertex(258,477,250,477,239,473);
    endShape();
    fill(140, 136, 133);
    beginShape();
    vertex(230,405);
    bezierVertex(260,331,288,385,303,359);
    bezierVertex(314,353,317,370,326,358);
    bezierVertex(334,355,338,359,338,359);
    vertex(338,464);
    bezierVertex(305,475,315,478,305,484);
    bezierVertex(305,484,285,498,263,478);
    vertex(258,477);
    bezierVertex(258,477,250,477,197,462);
    endShape();
    
    //pillow one fill
    noStroke();
    fill(171, 171, 171);
    beginShape();
    vertex(38,358);
    bezierVertex(40,352,45,322,71,317);
    bezierVertex(77,317,75,305,91,302);
    bezierVertex(95,302,103,272,125,300);
    bezierVertex(136,313,151,287,177,320);
    bezierVertex(180,330,200,305,241,351);
    bezierVertex(261,342,281,361,262,381);
    bezierVertex(247,391,260,415,229,441);
    endShape();
    fill(156, 152, 148);
    beginShape();
    vertex(142,400);
    vertex(170,369);
    bezierVertex(249,365,200,346,241,351);
    bezierVertex(261,342,281,361,262,381);
    bezierVertex(247,391,260,415,229,441);
    bezierVertex(229,441,212,462,167,441);
    endShape();
    fill(232, 232, 232);
    beginShape();
    vertex(102,289);
    vertex(116,290);
    vertex(127,302);
    bezierVertex(166, 296, 172, 322, 181, 324);
    vertex(201,323);
    vertex(223,332);
    vertex(199,325);
    vertex(178,326);
    bezierVertex(162, 305, 153, 306, 132, 305);
    vertex(113,292);
    endShape();

    //pillow one outline
    noFill();
    stroke(87, 87, 87);
    strokeWeight(0.7);
    beginShape();
    vertex(40,352);
    bezierVertex(40,352,45,322,71,317);
    bezierVertex(77,317,75,305,91,302);
    bezierVertex(95,302,103,272,125,300);
    endShape();
    beginShape();
    vertex(134,304);
    bezierVertex(134,304,155,294,177,320);
    bezierVertex(180,330,200,305,241,351);
    bezierVertex(261,342,281,361,262,381);
    bezierVertex(247,391,260,415,229,441);
    endShape();
    beginShape();
    vertex(233,402);
    bezierVertex(250,385,245,380,262,368);
    endShape();
    beginShape();
    vertex(232,424);
    bezierVertex(232,424,237,420,242,395);
    endShape();
    
    //pillow two outline
    beginShape();
    vertex(230,336);
    bezierVertex(230,335,270,328,303,353);
    endShape();
    beginShape();
    vertex(311,355);
    bezierVertex(311,355,325,350,338,359);
    endShape();
    beginShape();
    vertex(338,464);
    bezierVertex(305,475,315,478,305,484);
    bezierVertex(305,484,285,498,263,478);
    endShape();
    beginShape();
    vertex(258,477);
    bezierVertex(258,477,250,477,239,473);
    endShape();
    beginShape();
    vertex(255,401);
    bezierVertex(255,401,255,398,279,393);
    endShape();
    beginShape();
    vertex(295,481);
    bezierVertex(305,479,308,420,338,407);
    endShape();
    beginShape();
    vertex(315,453);
    bezierVertex(338,440,338,430,338,430);
    endShape();
    
    //Girl Hair Fill
    noStroke();
    fill(191, 152, 143);
    beginShape();
    vertex(73,347);
    bezierVertex(73,347,75,338,105,342);
    bezierVertex(115,340,120,325,150,327);
    bezierVertex(150,327,160,327,175,341);
    bezierVertex(175,341,205,351,199,377);
    bezierVertex(199,393,210,410,181,415);
    bezierVertex(181,415,192,410,190,391);
    bezierVertex(190,391,185,410,170,412);
    bezierVertex(170,412,45,392,93,350);
    bezierVertex(93,350,93,345,73,347);
    endShape();
    fill(171, 137, 128);
    beginShape();
    vertex(82,370);
    vertex(92,380);
    vertex(124,377);
    vertex(131,365);
    vertex(118,352);
    bezierVertex(96,366,104,344,94,347);
    endShape();
    
    //Girl Hair Outline
    noFill();
    stroke(102, 78, 76);
    beginShape();
    vertex(73,347);
    bezierVertex(73,347,75,338,105,342);
    bezierVertex(115,340,120,325,150,327);
    endShape();
    beginShape();
    vertex(175,341);
    bezierVertex(175,341,205,351,199,377);
    bezierVertex(199,393,210,390,195,412);
    endShape();
    beginShape();
    vertex(181,415);
    bezierVertex(181,415,192,410,190,391);
    bezierVertex(190,391,185,410,170,412);
    endShape();
    beginShape();
    vertex(170,412);
    bezierVertex(170,412,45,392,93,350);
    endShape();
    beginShape();
    vertex(100,358);
    bezierVertex(100,358,95,360,93,372);
    endShape();
    beginShape();
    vertex(112,368);
    bezierVertex(112,368,110,370,108,380);
    endShape();

    //Girl Face Fill
    noStroke();
    fill(247, 221, 205);
    beginShape();
    vertex(120,380);
    bezierVertex(120,380,127,370,130,356);
    bezierVertex(130,356,135,356,141,353);
    bezierVertex(141,353,155,358,166,345);
    bezierVertex(180,345,190,395,160,403);
    endShape();
    fill(212, 193, 185);
    beginShape();
    vertex(120,380);
    bezierVertex(131,344,139,354,151,354);
    bezierVertex(161,357,176,365,179,376);
    bezierVertex(176,397,166,402,163,400);
    endShape();
    
    //Girl Face Outline
    noFill();
    stroke(112, 76, 71);
    beginShape();
    vertex(120,380);
    bezierVertex(120,380,127,370,132,342);
    endShape();
    beginShape();
    vertex(130,356);
    bezierVertex(130,356,137,356,148,346);
    endShape();
    beginShape();
    vertex(141,353);
    bezierVertex(141,353,155,358,166,345);
    endShape();
    beginShape();
    vertex(171,347);
    bezierVertex(180,351,190,395,160,403);
    endShape();

    //Eyes
    noFill();
    stroke(94, 94, 94);
    strokeWeight(1);
    beginShape();
    vertex(131,361);
    bezierVertex(132,362,139,365,145,361);
    endShape();
    beginShape();
    vertex(176,379);
    bezierVertex(176,380,167,377,167,371);
    endShape();

    //Eyebrow
    strokeWeight(0.5);
    beginShape();
    vertex(174,368);
    vertex(169,364);
    endShape();

    //Mouth
    beginShape();
    vertex(149,379);
    vertex(152,380);
    endShape();

    //Hand


    //blanket fill
    noStroke();
    fill(171, 165, 161);
    beginShape();
    vertex(-1,367);
    bezierVertex(65,340,70,377,100,377);
    bezierVertex(120,380,155,370,180,430);
    bezierVertex(195,450,210,445,230,455);
    bezierVertex(245,465,235,495,180,500);
    bezierVertex(140,500,160,550,110,555);
    bezierVertex(110,555,105,575,85,600);
    vertex(0,600);
    endShape();
    fill(145, 140, 135);
    beginShape();
    vertex(-1,389);
    bezierVertex(65,370,58,399,100,396);
    bezierVertex(120,396,151,417,162,399);
    bezierVertex(190,443,177,439,230,455);
    bezierVertex(245,465,235,495,180,500);
    bezierVertex(140,500,160,550,110,555);
    bezierVertex(110,555,105,575,85,600);
    vertex(0,600);
    endShape();
    
    //blanket outline
    noFill();
    stroke(120, 120, 120);
    beginShape();
    vertex(7,364);
    bezierVertex(65,340,70,377,100,377);
    bezierVertex(120,380,155,370,180,430);
    bezierVertex(195,450,210,445,230,455);
    bezierVertex(245,465,235,495,180,500);
    bezierVertex(140,500,160,550,110,555);
    bezierVertex(110,555,105,575,85,600);
    endShape();

    popMatrix();
}
//background(255);
pushStyle();
scale(1.31, 1.39);
stuff1(0,-53);
popStyle();

//}

//Cats (ami-ari)
//{
{
    pushStyle();
    pushMatrix();
    translate(0, 129);
    scale(1.58);
    
    noStroke();
    fill(186, 155, 132);
    beginShape();
        vertex(-1, 260);
        bezierVertex(1, 259, 19, 251, 18, 257);
        bezierVertex(18, 261, 14, 265, 10, 268);
        bezierVertex(14, 270, 15, 278, 16, 278);
        bezierVertex(22, 277, 25, 276, 29, 277);
        bezierVertex(32, 279, 28, 286, 16, 291);
        bezierVertex(14, 295, 7, 300, -1, 301);
    endShape(); // lighting
    
    fill(166, 136, 126);
    beginShape();
        vertex(-1, 265);
        bezierVertex(1, 259, 19, 258, 15, 259);
        bezierVertex(18, 261, 14, 265, 8, 269);
        bezierVertex(8, 270, 11, 278, 14, 280);
        bezierVertex(22, 279, 25, 277, 29, 277);
        bezierVertex(32, 279, 28, 286, 16, 291);
        bezierVertex(14, 295, 7, 300, -1, 301);
    endShape(); // shadowing
    
    fill(196, 189, 186);
    triangle(0, 264, -2, 273, 7, 263);
    
    beginShape();
        vertex(0, 285);
        vertex(5, 286);
        bezierVertex(14, 281, 25, 283, 15, 287);
        bezierVertex(14, 292, 16, 287, 15, 291);
        bezierVertex(14, 295, 7, 300, -1, 301);
    endShape(); // lighter fur
    
    strokeWeight(0.7);
    stroke(84, 84, 84);
    noFill();
    bezier(-1, 260, 1, 259, 11, 254, 17, 255);
    bezier(18, 257, 16, 261, 14, 264, 9, 267);
    bezier(11, 269, 14, 270, 14, 277, 15, 277);
    bezier(16, 278, 22, 277, 25, 276, 29, 277);
    bezier(29, 277, 32, 279, 28, 286, 16, 291);
    bezier(16, 291, 14, 295, 7, 300, -1, 301); // outline
    
    line(0, 289, 3, 290); // eye
    
    bezier(10, 294, 12, 295, 16, 297, 20, 297);
    bezier(5, 295, 5, 298, 16, 303, 21, 303);
    bezier(3, 301, 4, 303, 5, 304, 12, 306); // whiskers
    popMatrix();
    popStyle();
} // edge cat

{
    pushStyle();
    pushMatrix();
    scale(1.7);
    translate(-11, 66);
    
    noStroke();
    fill(168, 168, 168);
    beginShape();
        vertex(103, 270);
        bezierVertex(104, 257, 102, 253, 105, 251);
        bezierVertex(110, 253, 113, 259, 113, 263);
        vertex(118, 264);
        bezierVertex(120, 260, 119, 256, 123, 251);
        bezierVertex(125, 252, 131, 256, 131, 265);
        bezierVertex(142, 266, 142, 268, 148, 271);
        bezierVertex(195, 254, 224, 314, 161, 333);
        bezierVertex(127, 346, 92, 341, 85, 313);
        bezierVertex(82, 291, 96, 296, 97, 310);
        bezierVertex(97, 318, 110, 336, 144, 325);
        bezierVertex(152, 321, 134, 318, 127, 321);
        bezierVertex(120, 320, 115, 322, 113, 317);
        bezierVertex(106, 312, 104, 314, 101, 307);
        bezierVertex(106, 305, 110, 306, 116, 310);
        bezierVertex(109, 307, 111, 300, 116, 297);
        bezierVertex(103, 307, 92, 292, 104, 286);
    endShape(); // body shape
    
    fill(145, 145, 145);
    beginShape();
        vertex(103, 270);
        bezierVertex(103, 264, 102, 260, 104, 258);
        bezierVertex(110, 257, 113, 266, 112, 268);
        vertex(118, 264);
        bezierVertex(118, 264, 119, 257, 123, 258);
        bezierVertex(124, 257, 129, 263, 129, 270);
        bezierVertex(142, 274, 146, 275, 150, 280);
        bezierVertex(195, 269, 188, 306, 189, 297);
        bezierVertex(189, 297, 188, 306, 197, 302);
        bezierVertex(194, 323, 171, 330, 161, 333);
        bezierVertex(127, 346, 92, 341, 85, 313);
        bezierVertex(82, 291, 96, 296, 97, 310);
        bezierVertex(97, 318, 110, 336, 144, 325);
        bezierVertex(152, 321, 134, 318, 127, 321);
        bezierVertex(120, 320, 115, 322, 113, 317);
        bezierVertex(106, 312, 104, 314, 101, 307);
        bezierVertex(106, 305, 110, 306, 116, 310);
        bezierVertex(109, 307, 111, 300, 116, 297);
        bezierVertex(103, 307, 92, 292, 104, 286);
    endShape(); // shadowing
    
    pushMatrix();
    scale(0.5);
    rotate(-4);
    translate(121, 501);
    
    beginShape();
        vertex(49, 89);
        bezierVertex(30, 80, 40, 73, 42, 66);
        bezierVertex(33, 53, 46, 39, 50, 40);
    endShape();
    popMatrix(); // face shadowing cuz i couldn't get it right
    
    fill(0, 0, 0, 30);
    beginShape();
        vertex(113, 261);
        bezierVertex(110, 263, 106, 271, 108, 272);
        bezierVertex(111, 273, 108, 269, 114, 263);
    endShape();
    beginShape();
        vertex(115, 263);
        bezierVertex(115, 263, 110, 271, 112, 272);
        bezierVertex(114, 272, 114, 268, 117, 264);
    endShape();
    beginShape();
        vertex(134, 265);
        bezierVertex(134, 274, 131, 273, 133, 275);
        bezierVertex(139, 278, 140, 269, 140, 267);
    endShape();
    beginShape();
        vertex(147, 270);
        bezierVertex(145, 274, 142, 284, 146, 284);
        bezierVertex(152, 285, 148, 278, 154, 270);
    endShape();
    beginShape();
        vertex(160, 269);
        bezierVertex(154, 274, 154, 284, 157, 284);
        bezierVertex(163, 285, 159, 277, 168, 268);
    endShape();
    beginShape();
        vertex(173, 269);
        bezierVertex(167, 274, 165, 281, 167, 286);
        bezierVertex(175, 290, 170, 277, 181, 272);
    endShape();
    beginShape();
        vertex(188, 277);
        bezierVertex(181, 277, 171, 290, 176, 292);
        bezierVertex(179, 294, 183, 286, 193, 283);
    endShape();
    beginShape();
        vertex(196, 290);
        bezierVertex(181, 293, 177, 297, 179, 299);
        bezierVertex(180, 301, 189, 299, 197, 298);
    endShape();
    beginShape();
        vertex(196, 307);
        bezierVertex(181, 303, 171, 307, 172, 309);
        bezierVertex(172, 314, 182, 312, 192, 316);
    endShape();
    beginShape();
        vertex(186, 321);
        bezierVertex(181, 319, 175, 318, 169, 319);
        bezierVertex(161, 322, 168, 326, 177, 327);
    endShape();
    beginShape();
        vertex(166, 333);
        bezierVertex(157, 319, 150, 322, 151, 327);
        bezierVertex(153, 331, 151, 328, 155, 335);
    endShape();
    quad(135, 328, 144, 325, 147, 337, 137, 339);
    quad(121, 328, 129, 329, 130, 340, 121, 339);
    quad(109, 325, 115, 327, 113, 339, 105, 337);
    quad(101, 319, 105, 323, 98, 333, 92, 327);
    beginShape();
        vertex(87, 319);
        bezierVertex(77, 291, 99, 294, 98, 314);
    endShape(); // tedious stripes -_-
    
    strokeWeight(0.7);
    stroke(64, 64, 64);
    noFill();
    
    beginShape();
        vertex(103, 263);
        bezierVertex(104, 257, 102, 253, 105, 251);
        bezierVertex(110, 253, 113, 259, 113, 263);
    endShape();
    beginShape();
        vertex(114, 264);
        vertex(118, 264);
        bezierVertex(120, 260, 119, 256, 123, 251);
        bezierVertex(125, 252, 131, 256, 131, 263);
    endShape();
    bezier(131, 265, 142, 266, 142, 268, 146, 269);
    beginShape();
        vertex(148, 270);
        bezierVertex(195, 256, 224, 314, 161, 334);
        bezierVertex(127, 346, 92, 341, 85, 313);
        bezierVertex(82, 298, 87, 298, 88, 298);
    endShape();
    bezier(89, 298, 95, 298, 96, 304, 97, 309);
    bezier(99, 316, 101, 320, 110, 336, 145, 324);
    beginShape();
        vertex(146, 323);
        bezierVertex(147, 321, 134, 320, 127, 321);
        bezierVertex(120, 320, 115, 322, 113, 317);
    endShape();
    beginShape();
        vertex(111, 315);
        bezierVertex(106, 312, 104, 314, 101, 307);
        bezierVertex(106, 305, 110, 306, 116, 310);
        bezierVertex(109, 307, 112, 300, 116, 298);
    endShape();
    beginShape();
        vertex(112, 299);
        bezierVertex(103, 306, 92, 292, 104, 286);
        bezierVertex(109, 283, 115, 285, 117, 286);
    endShape();
    
    pushMatrix();
    scale(0.5);
    rotate(-4);
    translate(121, 501);
    
    strokeWeight(1.4);
    beginShape();
        vertex(42, 84);
        bezierVertex(30, 77, 40, 73, 42, 66);
        bezierVertex(33, 53, 46, 40, 48, 42);
    endShape();
    popMatrix(); // outline
    
    bezier(103, 309, 105, 309, 106, 307, 107, 309);
    bezier(104, 311, 105, 310, 107, 311, 107, 311);
    bezier(103, 292, 104, 294, 107, 298, 113, 296);
    bezier(120, 297, 134, 293, 138, 295, 146, 298);
    
    bezier(93, 272, 95, 277, 98, 277, 99, 277);
    line(93, 278, 96, 280);
    bezier(118, 277, 125, 277, 131, 274, 130, 274);
    bezier(120, 280, 125, 280, 131, 279, 130, 279);
    bezier(117, 283, 122, 283, 125, 284, 127, 284);
    line(108, 279, 110, 278); // final details
    popMatrix();
    popStyle();
} // shrimp cat?

//}

noStroke();
fill(255, 255, 255);
rect(440, 0, 160, 700);
fill(218, 226, 235);
rect(440, 0, 440, 700);

pushMatrix();
translate(460, 0);
noStroke();
fill(209, 223, 235);
rect(-24, 62, 233, 121, 286);
rect(42, 123, 257, 47, 286);
rect(42, 163, 287, 38, 286);
rect(42, 192, 238, 38, 286);
rect(65, 220, 200, 86, 286);
rect(12, 319, 200, 51, 286);
rect(88, 299, 232, 59, 286);
rect(102, 366, 282, 56, 286);
rect(216, 433, 226, 32, 286);
popMatrix();

image(islandTexture, 440, 300);


//Girl in second image and bubbles (BSC)
//{
pushMatrix();
translate(448, 72);
stroke(0, 0, 0);
strokeWeight(0.1);
    //Dress
    fill(235, 202, 202);
    beginShape();
        vertex(214, 435);
        vertex(222, 435);
        bezierVertex(222, 449, 230, 450, 235, 457);
        bezierVertex(231, 463, 218, 463, 215, 461);
    endShape(CLOSE);
    noStroke();
    fill(255, 255, 255);
    beginShape();
        vertex(229, 461);
        vertex(230, 455);
        vertex(228, 450);
        vertex(235, 458);
    endShape();
        //Ribbon
        noFill();
        stroke(0, 0, 0);
        strokeWeight(0.2);
        beginShape();
            vertex(215, 445);
            vertex(221, 450);
            vertex(220, 451);
            vertex(231, 451);
        endShape();
        beginShape();
            vertex(224, 446);
            vertex(219, 448);
            vertex(220, 454);
            vertex(226, 456);
        endShape();
    //Legs
    strokeWeight(0.1);
    fill(237, 231, 228);
    beginShape();
        vertex(218, 462);
        vertex(220, 476);
        vertex(221, 475);
        vertex(221, 462);
    endShape();
    beginShape();
        vertex(224, 462);
        vertex(223, 476);
        vertex(222, 475);
        vertex(222, 462);
    endShape();
    //Neck
    beginShape();
        vertex(215, 436);
        bezierVertex(216, 437, 222, 437, 222, 435);
        vertex(221, 432);
        bezierVertex(221, 431, 217, 432, 216, 432);
    endShape(CLOSE);
    //Arms
    beginShape();
        vertex(215, 436);
        vertex(213, 445);
        vertex(215, 455);
    endShape();
    beginShape();
        vertex(223, 436);
        vertex(224, 445);
        vertex(227, 448);
    endShape();
    //Hair
    noStroke();
    fill(128, 114, 114);
    beginShape();
        vertex(230, 433);
        vertex(232, 437);
        vertex(230, 434);
        vertex(216, 433);
        bezierVertex(210, 424, 220, 418, 223, 432);
    endShape();
popMatrix();


var bubble = function(x, y, sx, sy) {

    pushMatrix();
    pushStyle();

    translate(x, y);
    scale(sx, sy);

    noFill();
    stroke(255, 255, 255, 100);
    strokeWeight(1);
    ellipse(200, 200, 20, 20);
    noStroke();
    fill(255, 255, 255, 20);
    ellipse(199, 199, 25, 25);
    fill(255, 255, 255, 70);
    ellipse(197, 203, 7, 7);
    ellipse(194, 195, 4, 4);

    popStyle();
    popMatrix();

};
bubble(285, 5, 1.00, 1.00);
bubble(235, -113, 1.33, 1.42);
bubble(349, 27, 0.61, 0.68);
bubble(302, 91, 0.80, 0.72);
bubble(427, 78, 0.66, 0.68);
bubble(379, 274, 1.00, 1.01);
bubble(325, -58, 1.00, 0.87);
bubble(291, -65, 0.87, 0.79);
bubble(341, -37, 0.54, 0.59);

//}

image(blur, 0, 0);

//Fish (BSC)
//{
var fish = function(x, y, sx, sy, angle) {

    pushMatrix();
    pushStyle();

    translate(x, y);
    scale(sx, sy);
    rotate(angle);

    noStroke();
    fill(191, 200, 214);
    beginShape();
        vertex(244, 222);
        vertex(248, 232);
        vertex(246, 222);
        vertex(260, 227);
        vertex(262, 232);
        vertex(269, 239);
        vertex(263, 230);
        vertex(263, 227);
        vertex(270, 226);
        vertex(260, 225);
        vertex(251, 217);
        vertex(262, 220);
        vertex(251, 215);
        bezierVertex(233, 201, 239, 214, 237, 215);
    endShape();

    popStyle();
    popMatrix();

};
fish(216, 183, 1.00, 1.00, 0);
fish(293, 230, 1.11, 1.08, -55);
fish(293, 266, 0.96, 1.04, -52);
fish(282, 182, 0.89, 0.93, -39);
fish(306, 206, 1.07, 1.04, -33);
fish(149, 217, 0.96, 1.00, -45);
fish(243, 311, 1.18, 1.08, -33);
fish(430, 290, 0.85, 0.87, -40);
fish(376, 290, 0.74, 0.75, -33);
fish(341, 324, 0.59, 0.71, -49);
fish(425, 283, 0.53, 0.72, -39);
fish(248, 361, 0.96, 0.79, -25);
fish(239, 210, 0.75, 0.67, -51);

//}


//Whale (BSC)
//{
stroke(49, 50, 54);
strokeWeight(0.3);
fill(112, 130, 158);
beginShape();
    vertex(229, 229);
    bezierVertex(306, 241, 399, 308, 533, 260);
    bezierVertex(497, 227, 523, 231, 529, 233);
    bezierVertex(542, 234, 557, 240, 560, 251);
    bezierVertex(580, 252, 604, 254, 625, 281);
    bezierVertex(578, 266, 558, 274, 548, 272);
    bezierVertex(516, 271, 498, 379, 387, 359);
    bezierVertex(373, 314, 336, 328, 305, 279);
    bezierVertex(277, 250, 237, 234, 204, 235);
    bezierVertex(203, 235, 205, 226, 229, 229);
endShape();
    //White parts
    stroke(0, 0, 0);
    fill(217, 228, 242);
    beginShape();
        vertex(203, 235);
        bezierVertex(276, 233, 306, 272, 309, 285);
        vertex(327, 304);
        bezierVertex(352, 307, 382, 361, 451, 356);
        bezierVertex(388, 379, 248, 337, 202, 239);
    endShape(CLOSE);
        //Right fin
        beginShape();
            vertex(256, 307);
            bezierVertex(255, 315, 258, 335, 289, 377);
            vertex(292, 372);
            bezierVertex(290, 363, 282, 325, 276, 320);
        endShape();
            //Darker part
            noStroke();
            fill(197, 209, 217);
            beginShape();
                vertex(256, 306);
                vertex(277, 322);
                vertex(282, 333);
                vertex(265, 337);
            endShape();
        //Shading
        noStroke();
        fill(143, 159, 181);
        beginShape();
            vertex(533, 259);
            bezierVertex(481, 214, 555, 238, 559, 251);
        endShape();
        beginShape();
            vertex(591, 275);
            bezierVertex(573, 262, 582, 256, 551, 255);
            bezierVertex(559, 252, 599, 246, 624, 282);
        endShape();
        beginShape();
            vertex(205, 233);
            bezierVertex(202, 216, 333, 262, 408, 278);
            vertex(464, 278);
            vertex(490, 273);
            vertex(462, 280);
            vertex(423, 280);
            bezierVertex(345, 287, 340, 276, 250, 240);
        endShape();
        beginShape();
            vertex(415, 353);
            bezierVertex(459, 364, 469, 354, 535, 276);
            bezierVertex(475, 330, 473, 356, 421, 351);
        endShape();

    //Dorsal fin
    stroke(49, 50, 54);
    fill(102, 116, 148);
    beginShape();
        vertex(488, 258);
        bezierVertex(475, 274, 485, 273, 487, 274);
        vertex(449, 278);
        vertex(486, 258);
    endShape();
    //Left fin
    beginShape();
        vertex(369, 330);
        vertex(360, 324);
        bezierVertex(352, 348, 373, 354, 381, 370);
        vertex(386, 373);
        vertex(388, 376);
        vertex(395, 381);
        vertex(395, 384);
        vertex(399, 385);
        bezierVertex(438, 424, 428, 392, 418, 384);
        bezierVertex(400, 363, 412, 354, 383, 339);
        vertex(374, 331);
    endShape();
        //Lighter part
        noStroke();
        fill(143, 159, 181);
        beginShape();
            vertex(411, 396);
            bezierVertex(380, 369, 376, 361, 377, 335);
            vertex(400, 351);
            vertex(413, 384);
        endShape();
        fill(186, 203, 219);
        beginShape();
            vertex(423, 404);
            vertex(411, 396);
            bezierVertex(416, 381, 405, 387, 403, 357);
            bezierVertex(415, 387, 426, 387, 427, 403);
        endShape();
    //Lines
    noFill();
    stroke(83, 91, 105);
    strokeWeight(0.3);
    beginShape();
        vertex(203, 238);
        bezierVertex(266, 338, 348, 342, 369, 356);//1
    endShape();
    beginShape();
        vertex(205, 236);
        bezierVertex(262, 326, 345, 343, 369, 354);//2
    endShape();
    beginShape();
        vertex(210, 236);
        bezierVertex(258, 314, 351, 341, 369, 353);//3
    endShape();
    beginShape();
        vertex(216, 237);
        bezierVertex(261, 298, 353, 344, 364, 346);//4
    endShape();
    beginShape();
        vertex(223, 235);
        bezierVertex(251, 272, 341, 339, 358, 340);//5
    endShape();
    beginShape();
        vertex(236, 238);
        bezierVertex(253, 257, 339, 333, 359, 335);//6
    endShape();
    beginShape();
        vertex(246, 239);
        bezierVertex(261, 253, 336, 325, 360, 329);//7
    endShape();
    beginShape();
        vertex(263, 244);
        bezierVertex(286, 267, 330, 315, 357, 326);//8
    endShape();

    beginShape();
        vertex(405, 360);
        bezierVertex(410, 361, 410, 360, 422, 362);//1
    endShape();
    beginShape();
        vertex(403, 356);
        bezierVertex(406, 357, 417, 360, 428, 360);//2
    endShape();
    beginShape();
        vertex(401, 351);
        bezierVertex(404, 354, 419, 357, 439, 359);//3
    endShape();

    beginShape();
        vertex(488, 273);
        bezierVertex(520, 281, 552, 253, 559, 252);
        bezierVertex(535, 265, 534, 271, 545, 273);
    endShape();
    //Eyes
    noStroke();
    fill(255, 255, 255);
    beginShape();
        vertex(311, 288);
        bezierVertex(310, 276, 333, 293, 319, 295);
    endShape();
    fill(74, 78, 89);
    beginShape();
        vertex(311, 288);
        bezierVertex(311, 277, 327, 291, 319, 294);
    endShape();
    fill(255, 255, 255);
    ellipse(315, 286, 1, 1);
    ellipse(318, 291, 1, 1);
//}

//Texture filter (F4stB01)
//{
loadPixels();

var p = imageData.data;

var xOff = 0;
for(var i = 0; i < imageData.width*4; i+=4) {
    var yOff = 0;
    for(var j = 0; j < imageData.height*4; j+=4) {
        var n = map(noise(xOff, yOff), 0, 1, -50, 40);
        
        var b = (p[i+j*width]+p[i+j*width+1]+p[i+j*width+2])/3;
        
        p[i+j*width]+=n+b/10;
        p[i+j*width+1]+=n+b/10;
        p[i+j*width+2]+=n+b/10;
        
        yOff+=0.01;
    }
    xOff+=0.01;
}

for(var i = 0; i < ceil(p.length/3); i+=4) {
    var diff = random(-12, 12);
    p[i*3]+=diff;
    p[i*3+1]+=diff;
    p[i*3+2]+=diff;
}

updatePixels();

//}

var graphic = get();

pushMatrix();
pushStyle();

// leaf function (F4stB01)
//{
var drawLeaf = function(x, y, s, variation) {
    stroke(179, 140, 133);
    strokeWeight(0.3);
    fill(214, 181, 175);
    
    translate(x, y);
    scale(s);
    
    switch(variation) {
        case 0:
            beginShape();
            vertex(7, -3);
            bezierVertex(-1, 1, -5, -2, -6, 3);
            bezierVertex(-7, 9, 10, -1, 7, -3);
            endShape();
        break;
        case 1:
            beginShape();
            vertex(2, -6);
            bezierVertex(-8, 4, -4, 9, 1, 5);
            bezierVertex(12, 12, 2, -1, 2, -6);
            endShape();
        break;
        case 2:
            beginShape();
            vertex(-5, -2);
            bezierVertex(-6, 0, 1, 8, 6, 3);
            bezierVertex(8, 0, -5, -5, -5, -2);
            endShape();
        break;
        case 3:
            beginShape();
            vertex(-3, -6);
            bezierVertex(-8, 5, 4, 7, 6, 4);
            bezierVertex(8, 0, -3, -2, -3, -6);
            endShape();
        break;
        case 4:
            beginShape();
            vertex(1, -6);
            bezierVertex(-3, -2, -4, 9, 0, 7);
            bezierVertex(4, 1, 3, 8, 1, -6);
            endShape();
        break;
        case 5:
            beginShape();
            vertex(-3, -6);
            bezierVertex(-2, 5, 0, 8, 2, 6);
            bezierVertex(14, 10, 0, -2, -3, -6);
            endShape();
        break;
        case 6:
            beginShape();
            vertex(1, 1);
            bezierVertex(6, -3, 2, -7, 0, -6);
            bezierVertex(-5, -2, 0, 16, 1, 1);
            endShape();
        break;
        case 7:
            beginShape();
            vertex(1, -1);
            bezierVertex(-5, -9, -10, 1, 0, 5);
            bezierVertex(8, 7, 10, -2, 1, -1);
            endShape();
        break;
    }
    
    resetMatrix();
};
var leaves = [];

popStyle();
popMatrix();

draw = function() {
    image(graphic, 0, 0);
    //background(255, 255, 255);
//}



    // leaf animation (F4stB01)
    for(var i = leaves.length-1; i > -1; i--) {
        translate(leaves[i].x+sin(frameCount*leaves[i].osc[0])*leaves[i].osc[1], leaves[i].y);
        rotate(leaves[i].ang);
        scale(sin(frameCount*leaves[i].scale), cos(frameCount*leaves[i].scale));
        
        drawLeaf(0, 0, leaves[i].size, leaves[i].variation);
        
        resetMatrix();
        
        leaves[i].x+=sin(leaves[i].vel);
        leaves[i].y+=cos(leaves[i].vel);
        leaves[i].ang+=leaves[i].r;
        
        if(leaves[i].y > 620) {
            leaves.splice(i, 1);
        }
    }
    
    if(frameCount%42 > 40) {
        leaves.push({
            x: random(200, 330),
            y: -30,
            vel: random(-30),
            variation: floor(random(8)),
            size: random(1.2, 1.7),
            ang: random(360),
            r: random(-1, 1),
            scale: (floor(random(2))?-2:2)*random(1, 1.5),
            osc: [random(0.5, 2), random(3, 10)]
        });
    }

var DDLN = function(x, y, size) {

    pushMatrix();
    pushStyle();

    translate(x, y);
    scale(size);

    noFill();
    stroke(255, 255, 255, 100);
    strokeWeight(3);
    ellipse(200, 200, 100, 100);
    stroke(255, 255, 255, 50);
    strokeWeight(30);
    ellipse(200, 200, 90, 90);
    noStroke();
    fill(255, 255, 255, 150);
    ellipse(200, 200, 30, 30);
        var WISH = function(x, y, sx, sy, angle) {

            pushMatrix();
            pushStyle();

            translate(x, y);
            scale(sx, sy);
            rotate(angle);

            noFill();
            stroke(255, 255, 255);
            strokeWeight(4);
            line(200, 200, 210, 180);
            line(215, 195, 195, 185);

            popStyle();
            popMatrix();

        };
        WISH(-160, 245, 1.30, 1.30, -50);
        WISH(30, -25, 1.00, 1.00, 0);
        WISH(200, -10, 0.70, 0.70, 30);
        WISH(240, -5, 0.50, 0.50, 40);

    popStyle();
    popMatrix();

};
};










