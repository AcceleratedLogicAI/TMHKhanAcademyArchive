//log:
//1. hair -- started 3/5/22, finished 3/12/22 (wow i'm lazy)
//2. face outline -- started 3/15/22, finished 3/15/22
//3. neck -- started 3/15/22, finished 3/15/22 yes getting so much done
//4. face details -- started 3/15/22, finished 3/16/22
//5. arms -- started 3/17/22, finished 3/17/22
//6. dress -- started 3/17/22, yesss finished 3/17/22 
//7. hands -- started 3/17/22, finished 3/18/22 
//8. snowflakes -- started 3/18/22, finished 3/19/22

//credit and epic thanks to Silverleaf 12 for the snowflakes :D

//setting up
size(400,400,P2D);
background(190, 176, 255);
randomSeed(12);

pushMatrix();
translate(0,19);

//happy snowflakes
{
    
var snowflake = function(x, y, sizeX) {

pushMatrix();
translate(x, y);
scale(sizeX);

pushMatrix();
translate(-200, -185);

strokeWeight(2);
stroke(255, 255, 255);
noFill();
line(200, 200, 214, 200);
line(207, 207, 207, 193);

strokeWeight(1);
line(202, 205, 212, 195);
line(212, 205, 202, 195);

popMatrix();

popMatrix();

};
var snowy = function(x,y,s){
fill(random(1,20), random(6,200), random(0,29748),random(80));

snowflake(x,y,s,s);

};
for(var i = 0; i < 360; i+=5.76) {

snowy(random(139,54),random(243,0),random(0,1),random(64,105));

}

}

//happy hands 
{
stroke(0, 0, 0);
strokeWeight(1);
fill(255, 208, 201);

//left
noStroke();
beginShape();
vertex(153,168);
vertex(151,171);
vertex(156,179);
vertex(157,188);
vertex(175,206);
vertex(170,182);
vertex(152,167);
endShape();

stroke(0, 0, 0);
beginShape();
vertex(157,181);
vertex(151,180);
vertex(148,178);
vertex(145,176);
vertex(144,178);
vertex(146,182);
vertex(150,185);
vertex(154,188);
vertex(156,193);
vertex(153,203);
vertex(149,210);
vertex(146,215);
vertex(147,220);
vertex(155,221);
vertex(173,204);
vertex(172,198);
endShape();

beginShape();
vertex(171,207);
vertex(180,192);
vertex(181,179);
vertex(178,173);
vertex(175,169);
vertex(173,165);
vertex(171,163);
vertex(169,164);
vertex(170,167);
vertex(171,170);
vertex(173,176);
vertex(174,179);
vertex(174,187);
vertex(171,180);
vertex(167,175);
vertex(162,171);
vertex(157,168);
vertex(151,165);
vertex(150,166);
vertex(149,168);
vertex(157,173);
vertex(163,178);
vertex(170,188);
vertex(171,191);
endShape();

beginShape();
vertex(149,167);
vertex(147,167);
vertex(147,171);
vertex(150,175);
vertex(154,178);
vertex(157,182);
vertex(160,187);
vertex(163,193);
endShape();

//right
beginShape();
vertex(51,205);
vertex(56,215);
vertex(60,209);
vertex(55,202);
vertex(52,202);
vertex(50,204);
endShape();

beginShape();
vertex(57,223);
vertex(71,219);
vertex(64,204);
vertex(61,206);
vertex(58,212);
vertex(56,216);
vertex(57,225);
endShape();

beginShape();
vertex(60,239);
vertex(59,233);
vertex(71,240);
vertex(67,217);
vertex(68,208);
vertex(65,205);
vertex(64,209);
vertex(62,215);
vertex(59,220);
vertex(57,224);
vertex(59,232);
endShape();

beginShape();
vertex(84,234);
vertex(69,225);
vertex(71,219);
vertex(70,215);
vertex(68,214);
vertex(67,218);
vertex(64,223);
vertex(61,229);
vertex(59,233);
vertex(61,242);
vertex(71,251);
vertex(78,256);
vertex(92,260);
endShape();

beginShape();
vertex(103,265);
vertex(99,254);
vertex(98,247);
vertex(95,240);
vertex(91,234);
vertex(89,229);
vertex(88,215);
vertex(85,216);
vertex(82,218);
vertex(81,221);
vertex(81,227);
vertex(83,231);
vertex(84,234);
vertex(84,238);
endShape();

noStroke();
beginShape();
vertex(78,237);
vertex(72,242);
vertex(80,255);
vertex(123,286);
vertex(92,245);
vertex(85,240);
vertex(78,236);
endShape();

stroke(0, 0, 0);
beginShape();
vertex(69,225);
vertex(66,229);
vertex(66,238);
vertex(69,240);
vertex(74,242);
vertex(79,242);
vertex(84,244);
vertex(88,246);
vertex(92,250);
vertex(92,252);
endShape();

}

//happy dress
{
//cape first
fill(196, 230, 255);
beginShape();
vertex(186,286);
vertex(184,296);
vertex(164,383);
vertex(206,380);
vertex(197,303);
vertex(186,286);
endShape();

beginShape();
vertex(295,239);
vertex(300,255);
vertex(306,269);
vertex(312,283);
vertex(319,299);
vertex(326,318);
vertex(333,336);
vertex(340,352);
vertex(349,369);
vertex(354,382);
vertex(285,383);
vertex(234,345);
vertex(245,298);
vertex(265,257);
vertex(295,239);
endShape();

//then dark blue
fill(35, 124, 148);
beginShape();
vertex(276,239);
vertex(285,242);
vertex(291,248);
vertex(283,262);
vertex(275,272);
vertex(265,286);
vertex(256,300);
vertex(252,310);
vertex(249,318);
vertex(249,326);
vertex(256,337);
vertex(264,348);
vertex(270,357);
vertex(276,367);
vertex(285,383);
vertex(232,382);
vertex(200,309);
vertex(221,309);
vertex(237,297);
vertex(216,287);
vertex(210,275);
vertex(213,241);
vertex(260,249);
vertex(285,241);
vertex(291,248);
endShape();

//then light blue
fill(89, 189, 217);
beginShape();
vertex(221,217);
vertex(214,214);
vertex(206,221);
vertex(196,230);
vertex(192,242);
vertex(188,250);
vertex(189,265);
vertex(200,283);
vertex(218,289);
vertex(241,272);
vertex(265,245);
vertex(265,232);
vertex(220,216);
endShape();

beginShape();
vertex(220,302);
vertex(232,382);
vertex(179,382);
vertex(199,294);
endShape();

}

//happy arms
{
fill(189, 173, 201);
beginShape();
vertex(167,263);
vertex(161,267);
vertex(152,267);
vertex(143,265);
vertex(131,263);
vertex(118,260);
vertex(108,257);
vertex(99,254);
vertex(94,260);
vertex(91,260);
vertex(83,258);
vertex(80,256);
vertex(79,256);
vertex(78,257);
vertex(92,267);
vertex(106,275);
vertex(117,281);
vertex(122,283);
vertex(131,286);
vertex(153,294);
vertex(160,295);
vertex(169,296);
vertex(176,293);
vertex(183,289);
vertex(187,277);
vertex(167,261);
endShape();

beginShape();
vertex(250,232);
vertex(237,231);
vertex(240,225);
vertex(241,223);
vertex(241,218);
vertex(256,214);
vertex(259,210);
vertex(262,208);
vertex(271,208);
vertex(279,209);
vertex(289,211);
vertex(294,233);
vertex(278,248);
vertex(250,232);
endShape();

beginShape();
vertex(289,232);
vertex(285,241);
vertex(291,248);
vertex(295,240);
vertex(298,234);
vertex(300,226);
vertex(301,219);
vertex(301,215);
vertex(293,212);
vertex(282,209);
vertex(274,208);
vertex(263,208);
vertex(246,208);
vertex(235,209);
vertex(226,208);
vertex(222,206);
vertex(218,205);
vertex(212,202);
vertex(205,212);
vertex(199,221);
vertex(195,227);
vertex(190,234);
vertex(180,247);
vertex(193,261);
vertex(193,261);
vertex(192,255);
vertex(191,249);
vertex(193,239);
vertex(195,236);
vertex(199,231);
vertex(204,226);
vertex(209,221);
vertex(214,214);
vertex(220,217);
vertex(223,216);
vertex(224,211);
vertex(226,207);
vertex(213,201);
endShape();

beginShape();
vertex(285,241);
vertex(278,250);
vertex(270,260);
vertex(263,269);
vertex(256,276);
vertex(249,284);
vertex(242,292);
vertex(233,299);
vertex(230,302);
vertex(223,307);
vertex(220,309);
vertex(211,314);
vertex(208,314);
vertex(204,312);
vertex(199,307);
vertex(195,304);
vertex(183,289);
vertex(175,277);
vertex(168,266);
vertex(162,254);
vertex(156,241);
vertex(151,230);
vertex(147,221);
vertex(147,219);
vertex(152,215);
vertex(157,211);
vertex(168,203);
vertex(168,203);
vertex(171,208);
vertex(167,215);
vertex(164,221);
vertex(163,224);
vertex(163,226);
vertex(168,232);
vertex(173,238);
vertex(180,246);
vertex(193,262);
vertex(202,271);
vertex(206,275);
vertex(209,277);
vertex(215,272);
vertex(226,259);
vertex(234,251);
vertex(241,242);
vertex(250,232);
endShape();

//shoulder details
fill(237, 168, 196);
beginShape();
vertex(224,212);
vertex(218,209);
vertex(213,215);
vertex(222,218);
vertex(225,212);
endShape();

beginShape();
vertex(210,204);
vertex(215,207);
vertex(215,208);
vertex(209,214);
vertex(205,212);
vertex(210,204);
endShape();

beginShape();
vertex(247,217);
vertex(247,223);
vertex(241,222);
vertex(238,215);
vertex(246,217);
endShape();

beginShape();
vertex(253,210);
vertex(253,221);
vertex(269,222);
vertex(267,213);
vertex(254,213);
vertex(253,209);
endShape();

beginShape();
vertex(288,219);
vertex(288,229);
vertex(273,223);
vertex(273,215);
vertex(288,219);
endShape();

beginShape();
vertex(300,226);
vertex(294,223);
vertex(294,233);
vertex(297,235);
vertex(300,226);
endShape();

beginShape();
vertex(248,234);
vertex(251,238);
vertex(245,245);
vertex(243,240);
vertex(248,234);
endShape();

beginShape();
vertex(255,239);
vertex(260,246);
vertex(253,255);
vertex(248,248);
vertex(255,239);
endShape();

beginShape();
vertex(264,247);
vertex(257,258);
vertex(264,258);
vertex(266,257);
vertex(270,248);
vertex(264,247);
endShape();

beginShape();
vertex(252,257);
vertex(252,265);
vertex(244,267);
vertex(245,260);
vertex(252,257);
endShape();

beginShape();
vertex(240,249);
vertex(241,269);
vertex(261,267);
vertex(240,279);
vertex(233,299);
vertex(230,302);
vertex(233,277);
vertex(212,282);
vertex(211,282);
vertex(235,271);
vertex(240,249);
endShape();

beginShape();
vertex(221,272);
vertex(231,266);
vertex(234,254);
vertex(233,269);
vertex(221,273);
endShape();

beginShape();
vertex(228,261);
vertex(225,264);
vertex(226,265);
vertex(228,265);
vertex(229,263);
vertex(228,261);
endShape();

beginShape();
vertex(110,263);
vertex(110,277);
vertex(117,280.55555);
vertex(110,263);
endShape();

beginShape();
vertex(146,282);
vertex(121,282.5);
vertex(130,286);
vertex(146,282);
endShape();

fill(147, 237, 229);
beginShape();
vertex(153,294);
vertex(159,295);
vertex(164,291);
vertex(170,290);
vertex(176,293);
vertex(182,290);
vertex(169,286);
vertex(165,286);
vertex(162,287);
vertex(154,293);
endShape();

beginShape();
vertex(224,306);
vertex(220,309);
vertex(214,305);
vertex(209,303);
vertex(205,305);
vertex(199,308);
vertex(195,304);
vertex(202,301);
vertex(207,298);
vertex(212,298);
vertex(216,300);
vertex(220,303);
vertex(224,306);
endShape();
}

//happy neck/shoulders
{
strokeWeight(0.8);
fill(255, 208, 201);

//left
beginShape();
vertex(294,194);
vertex(298,202);
vertex(300,208);
vertex(301,213);
vertex(300,215);
vertex(289,211);
vertex(281,209);
vertex(239,208);
vertex(263,208);
vertex(255,202);
vertex(261,194);
vertex(294,193);
endShape();

//right i guess 
beginShape();
vertex(238,191);
vertex(226,194);
vertex(220,196);
vertex(216,199);
vertex(213,202);
vertex(225,208);
vertex(255,207);
vertex(244,200);
vertex(238,190);
endShape();

beginShape();
vertex(272,147);
vertex(285,160);
vertex(280,168);
vertex(267,178);
vertex(260,189);
vertex(252,196);
vertex(250,175);
vertex(253,160);
vertex(272,145);
endShape();  
}

//happy face
{
strokeWeight(0.8);
fill(255, 208, 201);
beginShape();
vertex(269,122);
vertex(273,103);
vertex(285,102);
vertex(289,108);
vertex(287,117);
vertex(280,129);
vertex(274,128);
vertex(275,132);
vertex(275,138);
vertex(274,142);
vertex(272,148);
vertex(269,153);
vertex(264,159);
vertex(258,166);
vertex(253,172);
vertex(247,177);
vertex(241,178);
vertex(232,173);
vertex(223,169);
vertex(214,166);
vertex(208,163);
vertex(203,156);
vertex(201,149);
vertex(199,144);
vertex(195,139);
vertex(186,132);
vertex(176,120);
vertex(184,112);
vertex(192,109);
vertex(196,109);
vertex(198,107);
vertex(204,73);
vertex(208,75);
vertex(228,78);
vertex(254,89);
vertex(268,98);
vertex(270,121);
endShape();



}

//happy face details
{
//weird little ear thang
beginShape();
vertex(276,110);
vertex(275,114);
vertex(274.5,116);
vertex(276,118);
vertex(276,120);
vertex(276,122);
endShape();

//eyebrow
strokeWeight(0.8);
fill(112, 103, 96);

beginShape();
vertex(231,108);
vertex(225,113);
vertex(221,116);
vertex(218,118);
vertex(215,118);
vertex(215,119);
vertex(217,120);
vertex(221,120);
vertex(223,119);
vertex(227,116);
vertex(233,111);
vertex(231,108);
endShape();

beginShape();
vertex(237,104);
vertex(245,103);
vertex(252,104);
vertex(248,105);
vertex(244,105);
vertex(240,107);
vertex(237,107);
vertex(235,104);
endShape();

//nose PROCRASTINATING THE SECOND EYEBROW
noFill();
beginShape();
vertex(229,158);
vertex(224,158);
vertex(225,152);
vertex(225,147);
vertex(224,145);
vertex(221,140);
vertex(217,136);
vertex(213,132);
vertex(208,129);
vertex(203,126);
endShape();

beginShape();
vertex(235,150);
vertex(237,152);
endShape();

beginShape();
vertex(234,155);
vertex(236,154);
endShape();

//other eyebrow
fill(112, 103, 96);
beginShape();
vertex(189,131);
vertex(190,127);
vertex(191,126);
vertex(193,126);
vertex(196,125);
vertex(199,126);
vertex(204,127);
vertex(202,125);
vertex(198,123);
vertex(194,122);
vertex(191,122);
vertex(188,125);
vertex(184,127);
vertex(188,131);
endShape();

//mouth

//if you uncomment this it looks funny
// beginShape();
// vertex(251,147);
// vertex(249,156);
// vertex(244,164);
// vertex(239,168);
// vertex(234,168);
// vertex(230,165);
// vertex(228,165);
// vertex(228,163);
// beginShape();
// vertex(228,163);
// vertex(231,163);
// vertex(235,161);
// vertex(239,159);
// vertex(243,156);
// vertex(251,149);
// endShape();

fill(186, 52, 92);
beginShape();
vertex(251,147);
vertex(249,156);
vertex(244,164);
vertex(239,168);
vertex(234,168);
vertex(230,165);
vertex(228,163.9);
vertex(228,163);
vertex(229,163);
vertex(231,163);
vertex(235,161);
vertex(239,159);
vertex(243,156);
vertex(251,149);
endShape();

noFill();
beginShape();
vertex(230,165);
vertex(234,164);
vertex(237,163);
vertex(240,161);
vertex(243,158);
vertex(248,154);
vertex(250,149);
endShape();

//something for my OCD
stroke(255, 208, 201);
beginShape();
vertex(241,168);
vertex(245,164);
endShape();

}

//happy eyes
{
//eye shadow
stroke(0, 0, 0);
fill(207, 253, 255);
beginShape();
vertex(243,122);
vertex(236,128);
vertex(234,131);
vertex(232,123);
vertex(234,120);
vertex(236,117);
vertex(241,119);
vertex(241,121);
vertex(243,121);
endShape();

beginShape();
vertex(243,114);
vertex(257,110);
vertex(243,123);
endShape();

beginShape();
vertex(214,139);
vertex(215,139);
vertex(207,133);
vertex(201,133);
vertex(196,139);
vertex(198,140);
vertex(198,140);
vertex(214,139);
endShape();

//whites
fill(255, 255, 255);
beginShape();
vertex(257,110);
vertex(258,116);
vertex(252,123);
vertex(248,126);
vertex(243,128);
vertex(240,129);
vertex(237,130);
vertex(234,132);
vertex(235,126);
vertex(239,123);
vertex(246,120);
vertex(251,115);
vertex(256,111);
vertex(258,110);
endShape();

beginShape();
vertex(216,141);
vertex(210,143);
vertex(206,144);
vertex(201,144);
vertex(198,142);
vertex(195,140);
vertex(200,140);
vertex(204,138);
vertex(208,138);
vertex(212,139);
vertex(216,141);
endShape();

//pupils
fill(20, 20, 20);
beginShape();
vertex(258,109);
vertex(258,114);
vertex(256,119);
vertex(251,124);
vertex(249,117);
vertex(254,113);
vertex(256,112);
vertex(257,108);
endShape();

beginShape();
vertex(210,138);
vertex(215,140);
vertex(217,141);
vertex(215,142);
vertex(211,143);
vertex(209,138);
endShape();

//blue
fill(0, 154, 168);
beginShape();
vertex(249,118);
vertex(251,122);
vertex(252,123);
vertex(248,125);
vertex(246,123);
vertex(247,119);
vertex(248,118);
endShape();

beginShape();
vertex(209,139);
vertex(211,143);
vertex(208,144);
vertex(206,140);
vertex(208,138);
vertex(209,139);
endShape();
}

//happy hair in general
{
strokeWeight(1);
fill(255, 253, 227);

//braid
beginShape();
vertex(203,312);
vertex(202,317);
vertex(203,324);
vertex(206,326);
vertex(210,327);
vertex(214,326);
vertex(216,323);
vertex(216,319);
vertex(217,319);
vertex(215,321);
vertex(212,322);
vertex(210,319);
vertex(212,317);
vertex(216,314);
vertex(218,309);
vertex(218,311);
vertex(213,313);
vertex(209,313);
vertex(205,313);
vertex(203,311);
endShape();

beginShape();
vertex(209,265);
vertex(212,270);
vertex(212,273);
vertex(212,274);
vertex(208,276);
vertex(205,274);
vertex(203,272);
vertex(203,270);
vertex(203,267);
vertex(203,265);
vertex(204,263);
vertex(203,261);
vertex(208,264);
vertex(209,264);
endShape();

beginShape();
vertex(224,237);
vertex(224,241);
vertex(223,245);
vertex(220,250);
vertex(216,252);
vertex(212,254);
vertex(207,256);
vertex(206,257);
vertex(204,256);
vertex(204,249);
vertex(205,244);
vertex(209,238);
vertex(212,236);
vertex(218,232);
vertex(224,236);
endShape();

beginShape();
vertex(225,222);
vertex(223,217);
vertex(221,217);
vertex(218,218);
vertex(215,221);
vertex(213,226);
vertex(212,232);
vertex(213,237);
vertex(214,239);
vertex(214,239);
vertex(227,236);
vertex(233,233);
vertex(237,230);
vertex(240,225);
vertex(241,220);
vertex(241,217);
vertex(224,222);
endShape();

beginShape();
vertex(230,220);
vertex(225,222);
vertex(223,217);
vertex(224,211);
vertex(226,208);
vertex(229,204);
vertex(231,202);
vertex(237,198);
vertex(240,199);
vertex(251,205);
vertex(251,213);
vertex(234,219);
vertex(231,220);
endShape();

beginShape();
vertex(270,191);
vertex(270,197);
vertex(268,201);
vertex(264,206);
vertex(259,211);
vertex(253,215);
vertex(248,217);
vertex(241,218);
vertex(233,220);
vertex(229,221);
vertex(230,215);
vertex(234,210);
vertex(237,205);
vertex(248,194);
vertex(248,199);
vertex(269,190);
endShape();

beginShape();
vertex(253,188);
vertex(251,181);
vertex(245,184);
vertex(249,188);
vertex(256,191);
vertex(265,192);
vertex(298,172);
vertex(258,186);
vertex(259,191);
vertex(263,190);
endShape();

beginShape();
vertex(265,180);
vertex(256,180);
vertex(249,182);
vertex(242,185);
vertex(238,191);
vertex(238,196);
vertex(237,205);
vertex(241,202);
vertex(249,198);
vertex(256,191);
vertex(265,181);
endShape();

beginShape();
vertex(310,170);
vertex(308,178);
vertex(304,185);
vertex(300,189);
vertex(294,194);
vertex(285,195);
vertex(277,196);
vertex(267,197);
vertex(255,197);
vertex(249,198);
vertex(252,190);
vertex(260,183);
vertex(268,178);
vertex(276,175);
vertex(286,168);
vertex(310,170);
endShape();

beginShape();
vertex(272,176);
vertex(288,173);
vertex(310,171);
vertex(315,165);
vertex(315,155);
vertex(314,149);
vertex(311,143);
vertex(311,143);
vertex(305,152);
vertex(297,157);
vertex(288,161);
vertex(280,167);
vertex(274,171);
vertex(272,176);
endShape();

beginShape();
vertex(272,176);
vertex(292,173);
vertex(309,171);
vertex(313,169);
vertex(315,165);
vertex(316,160);
vertex(316,154);
vertex(315,150);
vertex(314,147);
vertex(311,143);
vertex(311,143);
vertex(305,151);
vertex(286,158);
vertex(277,161);
vertex(274,167);
vertex(262,171);
vertex(272,176);
endShape();

beginShape();
vertex(284,123);
vertex(285,139);
vertex(279,151);
vertex(272,156);
vertex(265,164);
vertex(261,172);
vertex(260,179);
vertex(263,179);
vertex(265,179);
vertex(272,176);
vertex(275,172);
vertex(280,166);
vertex(287,163);
vertex(292,160);
vertex(300,155);
vertex(307,149);
vertex(311,142);
vertex(313,137);
vertex(313,131);
vertex(313,128);
vertex(311,123);
vertex(308,118);
vertex(297,117);
vertex(302,125);
vertex(304,111);
vertex(304,123);
vertex(302,126);
vertex(300,122);
vertex(295,119);
vertex(290,117);
vertex(286,117);
vertex(284,124);
vertex(285,126);
endShape();

beginShape();
vertex(284,123);
vertex(285,129);
vertex(285,138);
vertex(285,140);
vertex(281,148);
vertex(277,153);
vertex(272,147);
vertex(272,147);
vertex(275,138);
vertex(275,131);
vertex(274,128);
vertex(279,128);
vertex(281,127);
vertex(284,123);
endShape();

//note to self: CHANGE THAT
noStroke();
beginShape();
vertex(184,52);
vertex(199,57);
vertex(171,116);
vertex(280,59);
vertex(291,73);
vertex(227,49);
vertex(304,45);
endShape();

beginShape();
vertex(220,64);
vertex(261,85);
vertex(233,93);
vertex(218,84);
vertex(220,68);
endShape();

//top hair part:
strokeWeight(0.8);
stroke(0, 0, 0);

beginShape();
vertex(198,109);
vertex(198,104);
vertex(199,98);
vertex(202,94);
vertex(205,98);
vertex(213,86);
vertex(220,93);
vertex(228,89);
vertex(232,93);
vertex(228,87);
vertex(224,84);
vertex(219,82);
vertex(216,80);
vertex(210,78);
vertex(201,80);
vertex(196,87);
vertex(195,95);
vertex(196,105);
vertex(197,108);
vertex(197,109);
endShape();

//this curl took 30 minutes
beginShape();
vertex(197,109);
vertex(202,102);
vertex(207,97);
vertex(214,96);
vertex(220,96);
vertex(226,101);
vertex(232,109);
vertex(235,114);
vertex(237,118);
vertex(241,120);
vertex(244,118);
vertex(245,114);
vertex(243,112);
vertex(241,109);
vertex(241,109);
vertex(242,111);
vertex(241,114);
vertex(239,112);
vertex(237,104);
vertex(235,97);
vertex(231,91);
vertex(223,87);
vertex(215,86);
vertex(211,86);
vertex(203,92);
vertex(200,97);
vertex(198,103);
vertex(198,109);
endShape();

beginShape();
vertex(207,60);
vertex(199,66);
vertex(192,77);
vertex(189,85);
vertex(189,94);
vertex(192,101);
vertex(195,105);
vertex(196,106);
vertex(198,109);
vertex(192,110);
vertex(185,103);
vertex(180,93);
vertex(179,81);
vertex(182,69);
vertex(186,61);
vertex(193,52);
endShape();

beginShape();
vertex(307,113);
vertex(310,113);
vertex(314,110);
vertex(314,102);
vertex(311,98);
vertex(310,97);
vertex(311,102);
vertex(309,105);
vertex(296,104);
vertex(294,108);
vertex(292,114);
endShape();

beginShape();
vertex(285,117);
vertex(291,118);
vertex(298,120);
vertex(302,126);
vertex(302,134);
vertex(303,134);
vertex(303,135);
vertex(306,127);
vertex(307,117);
vertex(307,111);
vertex(304,105);
vertex(301,101);
vertex(296,105);
vertex(291,106);
vertex(286,108);
vertex(286,117);
endShape();

beginShape();
vertex(273,105);
vertex(271,113);
vertex(270,121);
vertex(270,122);
vertex(268,114);
vertex(266,110);
vertex(257,81);
vertex(272,105);
endShape();

beginShape();
vertex(299,75);
vertex(302,80);
vertex(303,85);
vertex(304,95);
vertex(302,98);
vertex(298,103);
vertex(290,107);
vertex(283,107);
vertex(275,106);
vertex(264,102);
vertex(256,99);
vertex(249,96);
vertex(243,93);
vertex(236,91);
vertex(231,91);
endShape();

beginShape();
vertex(257,90);
vertex(268,92);
vertex(281,91);
vertex(290,88);
vertex(296,82);
vertex(299,74);
vertex(303,69);
vertex(303,57);
vertex(300,52);
vertex(296,47);
vertex(292,41);
vertex(292,35);
vertex(295,31);
vertex(295,31);
vertex(287,35);
vertex(284,44);
vertex(285,51);
vertex(285,57);
vertex(278,60);
vertex(266,60);
vertex(253,60);
vertex(234,60);
vertex(224,64);
endShape();

beginShape();
vertex(268,61);
vertex(278,60);
vertex(285,57);
vertex(283,53);
vertex(279,50);
vertex(273,47);
vertex(271,50);
vertex(267,55);
vertex(267,59);
vertex(267,60);
endShape();

beginShape();
vertex(237,45);
vertex(243,44);
vertex(268,42);
vertex(244,38);
vertex(229,38);
vertex(239,41);
vertex(236,45);
endShape();

beginShape();
vertex(179,42);
vertex(182,40);
vertex(185,41);
vertex(186,46);
vertex(185,49);
vertex(181,59);
vertex(188,51);
vertex(193,51);
vertex(198,49);
vertex(195,41);
vertex(193,37);
vertex(190,35);
vertex(185,34);
vertex(181,36);
vertex(179,38);
vertex(179,44);
endShape();

beginShape();
vertex(195,138);
vertex(189,139);
vertex(183,137);
vertex(178,133);
vertex(175,129);
vertex(173,124);
vertex(174,122);
vertex(181,123);
vertex(186,124);
vertex(188,129);
vertex(190,133);
vertex(194,138);
endShape();

beginShape();
vertex(169,68);
vertex(177,76);
vertex(178,83);
vertex(172,93);
vertex(176,98);
vertex(176,105);
vertex(173,108);
vertex(181,112);
vertex(184,113);
vertex(186,124);
vertex(182,124);
vertex(173,121);
vertex(165,115);
vertex(160,107);
vertex(157,99);
vertex(157,88);
vertex(159,81);
vertex(162,75);
vertex(171,66);
endShape();

beginShape();
vertex(194,53);
vertex(187,61);
vertex(182,70);
vertex(179,82);
vertex(180,92);
vertex(184,101);
vertex(192,108);
vertex(192,109);
vertex(184,113);
vertex(178,111);
vertex(171,107);
vertex(166,96);
vertex(166,84);
vertex(169,70);
vertex(174,61.5);
vertex(184,53);
vertex(196,48);
vertex(211,42);
vertex(222,38);
vertex(228,35);
vertex(230,32);
vertex(228,30);
vertex(225,30);
vertex(223,33);
vertex(224,26);
vertex(229,23);
vertex(235,24);
vertex(240,30);
vertex(240,37);
vertex(238,44);
vertex(232,48);
vertex(213,52);
endShape();

beginShape();
vertex(224,63);
vertex(232,61);
vertex(241,60);
vertex(267,61);
vertex(273,53);
vertex(274,44);
vertex(272,38);
vertex(263,32);
vertex(258,26);
vertex(258,21);
vertex(261,18);
vertex(263,18);
vertex(255,19);
vertex(252,23);
vertex(251,30);
vertex(253,36);
vertex(250,41);
vertex(237,45);
vertex(235,46);
vertex(228,48);
vertex(218,51);
vertex(213,52);
endShape();

//hair details
noFill();

beginShape();
vertex(263,178);
vertex(267,171);
vertex(272,163);
vertex(278,158);
vertex(285,152);
vertex(290,147);
vertex(293,142);
vertex(295,135);
vertex(294,127);
vertex(291,123);
endShape();

beginShape();
vertex(308,130);
vertex(303,139);
vertex(295,147);
vertex(288,153);
vertex(279,158);
endShape();

beginShape();
vertex(265,98);
vertex(275,100);
vertex(287,98);
vertex(295,94);
vertex(298,89);
vertex(300,83);
vertex(300,78);
vertex(299,75);
endShape();

beginShape();
vertex(260,39);
vertex(259,45);
vertex(254,50);
vertex(247,53);
vertex(237,56);
vertex(227,58);
vertex(219,60);
vertex(214,62);
vertex(208,65);
endShape();

beginShape();
vertex(292,65);
vertex(285,70);
vertex(274,72);
vertex(262,73);
vertex(244,74);
vertex(234,72);
vertex(225,71);
vertex(216,71);
vertex(208,72);
vertex(203,74);
endShape();

beginShape();
vertex(225,222);
vertex(222,227);
vertex(221,229);
vertex(219,232);
vertex(216,238);
endShape();

beginShape();
vertex(214,239);
vertex(211,245);
vertex(209,249);
vertex(209,255);
endShape();

beginShape();
vertex(207,266);
vertex(207,272);
endShape();

beginShape();
vertex(233,101);
vertex(230,98);
vertex(228,96);
vertex(225,95);
vertex(223,94);
vertex(219,93);
vertex(214,93);
vertex(212,94);
vertex(208,96);
endShape();

}

//aaah i forgot the ponytail holder
stroke(115, 54, 110);
strokeWeight(10);
line(208,259,206,259);

popMatrix();




































//promote happiness