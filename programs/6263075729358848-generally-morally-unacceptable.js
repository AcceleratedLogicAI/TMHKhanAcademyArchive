
//The crown was so frustrating to make lol
//FIRST SPOT ON THE HOTLIST WHOOOOOOOOOOO 6/16/23

{
{
noStroke();
    var coco = color(78, 78, 70);
    var koko = color(186, 168, 132);
    for (var y = 0; y<height; y++) {
    fill(lerpColor(coco,koko,y/height));
    rect(0,y,width,1);
    }
noStroke();

strokeWeight(2);
stroke(0, 0, 0);
noFill();

line(15,56,15,47);

var backgroundcurly = function(){

beginShape();
curveVertex(191,  322);
curveVertex(158,  145);
curveVertex(156,  108);
curveVertex(11,  136);
curveVertex(-25, -47);
curveVertex(93, 236);
endShape();
};

pushMatrix();
translate(-150,-25);
backgroundcurly();
popMatrix();

arc(16, 149, 7, 17, 170, 261);
line(19,168,19,179);

var d, n, jitter;
var n2, nz;
randomSeed(2023);

// !!!Green Ghost's code!!!
loadPixels();
d = imageData.data;
for (var i = 0; i < width; i++) {
    for (var j = 0; j < height; j++) {
        n = i + j * width << 2;
        jitter = random(-10, 10);
        d[n] += 20 + jitter;
        d[n + 1] += 10 + jitter;
        d[n + 3] += jitter;
    }
}
updatePixels();
} // Background

var blisterright = function() {
//right arm + wing

fill(236, 193, 114);
noStroke();
ellipse(281,436,65,52);
ellipse(298,455,65,52);
ellipse(305,487,94,52);
ellipse(295,474,94,52);
ellipse(311,503,94,52);
fill(149, 122, 55);
quad(299, 376, 421, 512, 368, 512, 285, 386);

fill(61, 60, 50,100);
quad(322, 441, 425, 512, 368, 512, 285, 386);



fill(236, 193, 114);
strokeWeight(2);
stroke(26, 24, 12);

beginShape();
vertex(273, 372);
vertex(297, 360);
vertex(311, 367);
vertex(312, 378);
vertex(400, 473);
vertex(402, 489);
vertex(314, 409);
vertex(306, 407);
vertex(301, 401);
vertex(310, 414);
vertex(312, 428);
vertex(339, 454);
vertex(363, 507);
endShape();

//scales
noFill();
strokeWeight(1.5);
beginShape();
vertex(292, 480);
vertex(320, 491);
vertex(331, 477);
vertex(325, 456);
endShape();

beginShape();
vertex(287, 499);
vertex(320, 520);
vertex(331, 509);
vertex(330, 486);
endShape();

beginShape();
vertex(327, 483);
vertex(339, 491);
vertex(337, 477);
endShape();

};

blisterright();

var blisterbody = function() {
//please ignore this lazy fill section lol
fill(236, 193, 114);
noStroke();
ellipse(153,297,76,321);
ellipse(129,470,145,169);
ellipse(96,528,127,188);
ellipse(105,513,127,188);
ellipse(145,378,123,106);
ellipse(137,416,123,106);
ellipse(160,321,123,106);
ellipse(151,321,111,56);
ellipse(165,288,111,56);
ellipse(168,226,111,132);
ellipse(131,248,36,73);
ellipse(158,146,36,73);
ellipse(150,150,36,54);
ellipse(140,144,20,13);
ellipse(135,178,21,31);
ellipse(122,206,21,31);
ellipse(128,193,21,31);

//black scale detailing

fill(33, 36, 33);
beginShape();
vertex(136, 184);
vertex(139, 183);
vertex(146, 216);
vertex(121, 238);
vertex(112, 202);
vertex(124, 227);
vertex(138, 213);
endShape();

beginShape();
vertex(161, 140);
vertex(160, 160);
vertex(151, 176);
vertex(134, 187);
vertex(130, 142);
vertex(137, 164);
vertex(139, 177);
vertex(152, 165);
endShape();

beginShape();
vertex(141, 253);
vertex(139, 271);
vertex(121, 292);
vertex(117, 280);
vertex(112, 236);
vertex(124, 277);
vertex(134, 261);
vertex(142, 219);
endShape();

beginShape();
vertex(125, 352);
vertex(109, 359);
vertex(93, 323);
vertex(113, 276);
vertex(102, 320);
vertex(112, 343);
vertex(121, 332);
vertex(136, 264);
endShape();

beginShape();
vertex(125, 390);
vertex(109, 401);
vertex(90, 414);
vertex(87, 397);
vertex(84, 365);
vertex(102, 334);
vertex(91, 368);
vertex(96, 401);
vertex(117, 384);
vertex(121, 345);
endShape();




// scales
strokeWeight(2);
stroke(26, 24, 12);


noFill();
beginShape();
vertex(152, 112);
vertex(130, 142);
vertex(135, 185);
vertex(152, 174);
endShape();

noFill();
beginShape();
vertex(132, 159);
vertex(113, 200);
vertex(120, 239);
vertex(146, 217);
endShape();

beginShape();
vertex(113, 200);
vertex(112, 240);
vertex(116, 277);
vertex(121, 293);
vertex(141, 269);
endShape();

beginShape();
vertex(115, 275);
vertex(94, 324);
vertex(109, 360);
vertex(124, 352);
vertex(129, 344);
endShape();

line(33,502,85,387);

beginShape();
vertex(99, 339);
vertex(83, 365);
vertex(90, 415);
vertex(124, 390);
vertex(129, 379);
endShape();

beginShape();
vertex(146, 178);
vertex(147, 201);
vertex(153, 194);
vertex(156, 188);
endShape();

beginShape();
vertex(143, 220);
vertex(140, 240);
vertex(146, 249);
vertex(156, 242);
vertex(156, 229);
endShape();

beginShape();
vertex(138, 273);
vertex(136, 286);
vertex(143, 295);
vertex(151, 290);
vertex(155, 281);
endShape();

beginShape();
vertex(127, 349);
vertex(126, 375);
vertex(138, 383);
vertex(151, 374);
vertex(147, 354);
endShape();






//underbelly shape
strokeWeight(2);
stroke(26, 24, 12);
fill(247, 216, 152);
beginShape();
vertex(166, 167);
vertex(166, 184);
vertex(161, 195);
vertex(156, 203);
vertex(160, 224);
vertex(161, 232);
vertex(161, 240);
vertex(161, 250);
vertex(159, 265);
vertex(144, 333);
vertex(147, 342);
vertex(151, 350);
vertex(157, 359);
vertex(161, 372);
vertex(161, 372);
vertex(164, 379);
vertex(168, 395);
vertex(167, 411);
vertex(157, 437);
vertex(148, 449);
vertex(138, 450);
vertex(134, 461);
vertex(131, 486);
vertex(122, 501);
vertex(245, 575);
vertex(289, 495);
vertex(295, 479);
vertex(302, 463);
vertex(304, 453);
vertex(305, 431);
vertex(300, 416);
vertex(293, 397);
vertex(284, 384);
vertex(273, 362);
vertex(266, 346);
vertex(258, 323);
vertex(253, 308);
vertex(245, 296);
vertex(239, 285);
vertex(234, 270);
vertex(233, 259);
vertex(229, 247);
vertex(225, 241);
vertex(226, 234);
vertex(230, 228);
endShape();

//chest/underbelly detailing
noFill();
strokeWeight(1.5);

beginShape();
vertex(200, 229);
vertex(197, 239);
vertex(214, 286);
vertex(220, 295);
endShape();

beginShape();
vertex(227, 314);
vertex(232, 335);
vertex(240, 351);
vertex(244, 376);
vertex(252, 397);
vertex(255, 411);
vertex(253, 421);
vertex(242, 468);
vertex(226, 502);
endShape();

beginShape();
vertex(187, 195);
vertex(172, 187);
vertex(169, 181);
endShape();

beginShape();
vertex(185, 205);
vertex(172, 199);
vertex(167, 194);
endShape();

beginShape();
vertex(217, 250);
vertex(207, 250);
vertex(202, 253);
vertex(193, 253);
vertex(182, 250);
vertex(173, 244);
vertex(171, 239);
vertex(169, 235);
endShape();

line(224,249,220,250);

beginShape();
vertex(216, 271);
vertex(225, 272);
vertex(230, 274);
endShape();

beginShape();
vertex(190, 279);
vertex(204, 275);
vertex(230, 280);
endShape();

beginShape();
vertex(153, 293);
vertex(172, 288);
vertex(183, 286);
vertex(198, 285);
vertex(207, 286);
endShape();

line(237,293,231,290);

beginShape();
vertex(190, 325);
vertex(208, 321);
vertex(219, 320);
vertex(231, 321);
vertex(241, 325);
endShape();

beginShape();
vertex(170, 338);
vertex(192, 330);
vertex(206, 326);
vertex(213, 326);
vertex(224, 327);
endShape();

beginShape();
vertex(229, 349);
vertex(242, 346);
vertex(250, 349);
vertex(257, 351);
endShape();

beginShape();
vertex(162, 373);
vertex(182, 365);
vertex(196, 360);
vertex(214, 358);
vertex(224, 359);
vertex(240, 359);
vertex(249, 361);
endShape();

line(270,377,256,368);

beginShape();
vertex(168, 412);
vertex(198, 404);
vertex(225, 403);
vertex(242, 404);
vertex(253, 400);
vertex(267, 404);
endShape();

beginShape();
vertex(180, 445);
vertex(198, 445);
vertex(225, 442);
vertex(248, 435);
vertex(280, 442);
vertex(304, 446);
endShape();

beginShape();
vertex(165, 483);
vertex(205, 480);
vertex(225, 485);
vertex(248, 480);
vertex(280, 488);
vertex(284, 492);
endShape();

line(147,494,153,489);

};

blisterbody();

var blisterhead = function() {
strokeWeight(2);
stroke(26, 24, 12);

var horn1 = function() {
// horn 1
fill(39, 38, 36);
beginShape();
vertex(156, 117);
vertex(151, 95);
vertex(150, 87);
vertex(148, 72);
vertex(143, 85);
vertex(140, 102);
vertex(141, 125);
endShape();


};

pushMatrix();
translate(4,83);
horn1();
popMatrix();

var horn2 = function() {
fill(39, 38, 36);
beginShape();
vertex(149, 132);
vertex(151, 112);
vertex(149, 90);
vertex(138, 74);
vertex(141, 99);
vertex(137, 116);
endShape();

};

pushMatrix();
rotate(-6);
translate(54,103);
horn2();
popMatrix();

//ears

fill(236, 193, 114);
beginShape();
vertex(141, 230);
vertex(132, 217);
vertex(125, 197);
vertex(121, 218);
vertex(127, 228);
vertex(140, 234);
endShape();

beginShape();
vertex(227, 227);
vertex(243, 215);
vertex(243, 201);
vertex(238, 210);
vertex(228, 221);
endShape();

fill(166, 105, 48);
noStroke();
ellipse(194,231,60,77);
ellipse(168,213,36,36);
ellipse(181,208,36,36);

//face shading
fill(61, 60, 50,70);

beginShape();
vertex(143, 258);
vertex(141, 282);
vertex(149, 299);
vertex(177, 358);
vertex(191, 360);
vertex(205, 359);
vertex(217, 346);
vertex(221, 323);
vertex(229, 308);
vertex(237, 265);
endShape();

//face
fill(236, 193, 114);

strokeWeight(2);
stroke(26, 24, 12);

beginShape();
vertex(143, 258);
vertex(141, 282);
vertex(157, 299);
vertex(177, 349);
vertex(191, 352);
vertex(205, 351);
vertex(217, 347);
vertex(221, 323);
vertex(229, 308);
vertex(237, 265);
endShape();

noStroke();
ellipse(161,252,39,22);
ellipse(227,259,15,22);

fill(166, 105, 48);
noStroke();
ellipse(199,231,60,77);

fill(166, 105, 48);
noStroke();
triangle(199, 322, 217, 348, 178, 350);
ellipse(198,345,29,12);
ellipse(191,348,14,6);

strokeWeight(2);
stroke(26, 24, 12);
noFill();
beginShape();
vertex(143, 258);
vertex(141, 282);
vertex(157, 299);
vertex(177, 349);
vertex(191, 352);
vertex(205, 351);
vertex(217, 347);
vertex(221, 323);
vertex(229, 308);
vertex(237, 265);
endShape();

//mouth
strokeWeight(2);
stroke(26, 24, 12);
fill(26, 24, 12);
beginShape();
vertex(172, 302);
vertex(177, 315);
vertex(178, 325);
vertex(183, 334);
vertex(186, 338);
vertex(193, 340);
vertex(204, 341);
vertex(210, 340);
vertex(215, 331);
endShape();

//teeth
fill(255, 255, 255);
beginShape();
vertex(200, 340);
vertex(205, 333);
vertex(210, 340);
endShape();

beginShape();
vertex(193, 340);
vertex(198, 334);
vertex(200, 340);
endShape();

beginShape();
vertex(187, 337);
vertex(192, 333);
vertex(192, 340);
endShape();

beginShape();
vertex(182, 332);
vertex(189, 326);
vertex(187, 337);
endShape();

//snout
strokeWeight(2);
stroke(26, 24, 12);
fill(236, 193, 114);
beginShape();
vertex(225, 285);
vertex(221, 289);
vertex(220, 323);
vertex(213, 334);
vertex(197, 335);
vertex(187, 329);
vertex(172, 302);
vertex(171, 290);
vertex(167, 286);
vertex(166, 283);
endShape();

noStroke();
fill(166, 105, 48);
rect(185,260,31,70);
ellipse(201,325,22,22);
ellipse(206,325,22,22);
ellipse(215,320,12,12);

//nose horn
fill(39, 38, 36);
strokeWeight(2);
stroke(26, 24, 12);
beginShape();
vertex(203, 306);
vertex(198, 319);
vertex(200, 323);
vertex(205, 323);
vertex(208, 319);
vertex(204, 306);
endShape();

noFill();

//nostrils
beginShape();
vertex(191, 320);
vertex(193, 325);
vertex(191, 327);
endShape();

beginShape();
vertex(215, 321);
vertex(212, 325);
vertex(212, 327);
endShape();

strokeWeight(2);
stroke(26, 24, 12);
beginShape();
vertex(225, 285);
vertex(221, 289);
vertex(220, 323);
vertex(213, 334);
vertex(197, 335);
vertex(187, 329);
vertex(172, 302);
vertex(171, 290);
vertex(167, 286);
vertex(166, 283);
endShape();

// f o r e h e a d
line(188,256,184,225);

//snout detail(??)
stroke(26, 24, 12);
line(222,322,216,315);

strokeWeight(1.5);
line(212,283,212,307);

//eye2 detailing
line(217,277,218,279);

beginShape();
vertex(214, 272);
vertex(224, 276);
vertex(226, 272);
vertex(227, 263);
endShape();

//eye2
fill(0, 0, 0);
beginShape();
vertex(224, 259);
vertex(225, 266);
vertex(221, 272);
vertex(212, 274);
endShape();

var crown = function(){
//crown
strokeWeight(2);
stroke(26, 24, 12);
fill(255, 181, 63);
beginShape();
vertex(214, 100);
vertex(213, 106);
vertex(220, 110);
vertex(223, 123);
vertex(226, 131);
vertex(224, 146);
vertex(223, 146);
vertex(216, 160);
vertex(213, 173);
vertex(200, 173);
vertex(196, 164);
vertex(187, 156);
vertex(176, 139);
vertex(171, 134);
vertex(172, 126);
vertex(167, 131);
vertex(159, 124);
vertex(162, 112);
vertex(171, 106);
vertex(177, 106);
vertex(182, 99);
vertex(172, 98);
vertex(159, 104);
vertex(150, 117);
vertex(144, 136);
vertex(147, 141);
vertex(143, 160);
vertex(150, 174);
vertex(156, 181);
vertex(156, 174);
vertex(154, 163);
vertex(155, 148);
vertex(166, 149);
vertex(191, 180);
vertex(198, 183);
vertex(201, 190);
vertex(215, 190);
vertex(215, 184);
vertex(221, 181);
vertex(230, 166);
vertex(233, 149);
vertex(234, 155);
vertex(238, 161);
vertex(241, 166);
vertex(240, 170);
vertex(238, 177);
vertex(245, 169);
vertex(246, 161);
vertex(240, 143);
vertex(240, 133);
vertex(236, 128);
vertex(236, 122);
vertex(233, 119);
vertex(231, 112);
vertex(223, 102);
vertex(214, 99);
endShape();

//crown jewels
fill(158, 60, 72);

strokeWeight(1.5);
beginShape();
vertex(163, 133);
vertex(156, 132);
vertex(153, 135);
vertex(155, 140);
vertex(160, 140);
vertex(165, 137);
vertex(163, 134);
endShape();

beginShape();
vertex(154, 123);
vertex(152, 124);
vertex(152, 129);
vertex(155, 126);
vertex(155, 123);
endShape();

beginShape();
vertex(230, 134);
vertex(228, 139);
vertex(229, 143);
vertex(236, 138);
vertex(236, 133);
vertex(231, 133);
endShape();

beginShape();
vertex(230, 123);
vertex(228, 125);
vertex(228, 128);
vertex(231, 128);
vertex(230, 123);
endShape();

//crown spike
fill(176, 141, 90);
beginShape();
vertex(207, 170);
vertex(204, 181);
vertex(206, 185);
vertex(210, 181);
vertex(207, 169);
endShape();

};

pushMatrix();
translate(-6,93);
crown();
popMatrix();

var ruff = function() {

//ruff
strokeWeight(2);
fill(134, 99, 61);
beginShape();
vertex(177, 192);
vertex(184, 191);
vertex(190, 196);
vertex(196, 207);
vertex(194, 217);
vertex(195, 229);
vertex(196, 240);
vertex(201, 250);
vertex(201, 241);
vertex(204, 223);
vertex(213, 204);
vertex(211, 196);
vertex(207, 198);
vertex(206, 194);
vertex(204, 184);
vertex(198, 184);
vertex(199, 171);
vertex(191, 167);
vertex(182, 183);
vertex(178, 177);
vertex(177, 190);
endShape();

strokeWeight(1.5);
line(188,183,191,175);
line(190,186,195,175);

};

ruff();

var eye1 = function() {
//eye1
fill(0, 0, 0);
beginShape();
vertex(159, 252);
vertex(155, 254);
vertex(155, 259);
vertex(156, 263);
vertex(163, 266);
vertex(164, 262);
vertex(164, 258);
vertex(160, 252);
endShape();

};

pushMatrix();
translate(5,7);
eye1();
popMatrix();

//eye1 detailing
fill(255, 255, 255);
ellipse(163,264,4,7);

noFill();
strokeWeight(2);
beginShape();
vertex(173, 275);
vertex(168, 261);
vertex(160, 255);
vertex(156, 252);
endShape();

strokeWeight(1.5);
line(177,277,175,281);

beginShape();
vertex(169, 278);
vertex(161, 276);
vertex(157, 273);
vertex(154, 266);
endShape();

};

pushMatrix();
translate(17,-121);
blisterhead();
popMatrix();

var blisterleft = function() {
//left arm + wing

noStroke();
fill(149, 122, 55);
quad(1, 435, 96, 398, 37, 520, -13, 529);
fill(61, 60, 50,100);
quad(1, 462, 92, 404, 37, 529, 3, 529);

stroke(26, 24, 12);
strokeWeight(2);
fill(236, 193, 114);
beginShape();
vertex(103, 555);
vertex(120, 488);
vertex(122, 459);
vertex(119, 453);
vertex(121, 449);
vertex(122, 439);
vertex(119, 430);
vertex(113, 424);
vertex(109, 420);
vertex(99, 415);
vertex(108, 394);
vertex(81, 387);
vertex(-31, 442);
vertex(-1, 442);
vertex(65, 419);
vertex(70, 413);
vertex(65, 420);
vertex(47, 438);
vertex(41, 446);
vertex(41, 451);
vertex(42, 458);
vertex(22, 509);
endShape();

//scales for left arm

noFill();
strokeWeight(1.5);

beginShape();
vertex(47, 413);
vertex(60, 405);
vertex(63, 397);
endShape();

beginShape();
vertex(78, 404);
vertex(87, 404);
vertex(96, 401);
vertex(85, 389);
endShape();

beginShape();
vertex(64, 454);
vertex(73, 489);
vertex(96, 484);
vertex(111, 449);
endShape();

beginShape();
vertex(51, 450);
vertex(53, 462);
vertex(67, 450);
vertex(69, 442);
endShape();

beginShape();
vertex(106, 461);
vertex(109, 476);
vertex(115, 471);
vertex(118, 454);
endShape();

beginShape();
vertex(57, 481);
vertex(54, 516);
vertex(80, 515);
vertex(107, 485);
endShape();

//shading
fill(61, 60, 50,70);
noStroke();
beginShape();
vertex(-5, 575);
vertex(81, 506);
vertex(120, 502);
vertex(103, 474);
vertex(84, 461);
vertex(69, 464);
vertex(54, 467);
vertex(48, 472);
vertex(37, 472);
endShape();

beginShape();
vertex(114, 514);
vertex(223, 561);
vertex(361, 503);
vertex(291, 463);
vertex(269, 434);


vertex(253, 421);
vertex(220, 442);
vertex(176, 457);

vertex(163, 465);
vertex(142, 461);
vertex(122, 474);
endShape();



};

blisterleft();

} //code

