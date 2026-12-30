/**
    My story:
    I started when I was six. =)    (I learned how to code shapes) 
    
    about five years later I came back and learned all of Intro to JS
**/


background(71, 54, 25);



var monkie_kid = function(x,y,s){
pushMatrix();
translate(x,y);
scale(s);

//hair
{
fill(0, 0, 0);
beginShape();
vertex(99,106);
vertex(86,142);
vertex(81,140);
vertex(78,156);
vertex(77,172);
vertex(79,181);
vertex(85,219);
vertex(180,175);
vertex(185,154);
vertex(201,132);
vertex(167,137);
vertex(167,119);
vertex(175,89);
vertex(140,102);
vertex(116,120);
vertex(112,129);
vertex(107,123);
endShape(CLOSE);


pushMatrix();
translate(-41,11);
scale(0.62);

fill(240, 191, 152,100);
beginShape();
vertex(198,208);
vertex(205,213);
vertex(210,221);
vertex(223,226);
vertex(237,227);
vertex(245,226);
vertex(251,226);
vertex(249,231);
vertex(243,228);
vertex(236,230);
vertex(224,230);
vertex(216,229);
vertex(205,222);
vertex(200,215);
vertex(194,220);
endShape(CLOSE);
beginShape();
vertex(197,254);
vertex(197,267);
vertex(200,282);
vertex(202,277);
vertex(207,274);
vertex(212,282);
vertex(216,274);
vertex(217,262);
vertex(213,254);
vertex(209,257);
vertex(200,259);
endShape(CLOSE);

beginShape();
vertex(231,164);
vertex(240,185);
vertex(249,194);
vertex(254,177);
vertex(288,150);
vertex(337,129);
vertex(325,149);
vertex(307,168);
vertex(302,183);
vertex(294,201);
vertex(296,199);
vertex(314,195);
vertex(314,204);
vertex(312,210);
vertex(306,220);
vertex(301,223);
vertex(301,217);
vertex(302,210);
vertex(302,207);
vertex(291,209);
vertex(278,214);
vertex(274,225);
vertex(268,212);
vertex(267,200);
vertex(269,191);
vertex(273,182);
vertex(267,187);
vertex(259,192);
vertex(251,199);
vertex(245,209);
vertex(239,221);
vertex(228,195);
vertex(223,198);
vertex(220,203);
vertex(217,212);
vertex(215,199);
vertex(218,186);
vertex(226,172);
endShape(CLOSE);

popMatrix();
}

//pants
{
fill(212, 30, 30);
beginShape();
vertex(202,294);
vertex(245,311);
vertex(236,365);
vertex(188,365);
vertex(190,330);
vertex(176,326);
vertex(148,324);
vertex(128,325);
vertex(88,331);
vertex(91,365);
vertex(43,365);
vertex(28,316);
vertex(52,302);
vertex(90,289);
endShape(CLOSE); 
noStroke();
fill(0, 0, 0,50);
beginShape();
vertex(80,356);
vertex(76,324);
vertex(82,321);
vertex(82,316);
vertex(86,318);
vertex(88,314);
vertex(104,305);
vertex(116,312);
vertex(146,312);
vertex(154,309);
vertex(161,301);
vertex(172,307);
vertex(174,314);
vertex(175,316);
vertex(193,309);
vertex(206,320);
vertex(201,353);
vertex(188,357);
vertex(188,329);
vertex(158,324);
vertex(117,326);
vertex(89,337);
vertex(90,355);
endShape(CLOSE);
stroke(0, 0, 0);
}

//left hand
{
strokeWeight(1);
fill(245, 200, 0);
beginShape();
vertex(12,212);
vertex(4,211);
vertex(-9,214);
vertex(-17,221);
vertex(-7,228);
vertex(4,238);
vertex(11,249);
vertex(15,268);
vertex(20,265);
vertex(29,256);
vertex(32,249);
vertex(20,216);
endShape(CLOSE);    
}

//shirt
{
fill(255, 255, 255);
beginShape();
vertex(104,306);
vertex(119,313);
vertex(131,313);
vertex(142,313);
vertex(153,311);
vertex(157,306);
vertex(161,302);
vertex(163,303);
vertex(150,268);
vertex(145,247);
vertex(144,241);
vertex(142,245);
vertex(138,247);
vertex(132,246);
vertex(127,243);
vertex(121,243);
vertex(121,252);
vertex(122,263);
vertex(113,287);
endShape(CLOSE);
noFill();
stroke(0, 0, 0);
strokeWeight(5);
ellipse(134,281,57,46);
stroke(255, 0, 0);
ellipse(134,281,41,30);
stroke(0, 0, 0);

strokeWeight(1);
fill(255, 157, 0);
beginShape();
vertex(173,202);
vertex(213,199);
vertex(247,220);
vertex(228,258);
vertex(224,293);
vertex(201,252);
vertex(195,252);
vertex(190,247);
vertex(183,244);
vertex(183,256);
vertex(202,264);
vertex(200,273);
vertex(206,277);
vertex(202,294);
vertex(193,308);
vertex(176,317);
vertex(172,308);
vertex(164,303);
vertex(151,267);
vertex(145,245);
vertex(156,204);
endShape(CLOSE); 

beginShape();
vertex(120,241);
vertex(122,263);
vertex(117,279);
vertex(101,311);
vertex(89,313);
vertex(87,319);
vertex(78,310);
vertex(71,300);
vertex(68,286);
vertex(68,265);
vertex(74,263);
vertex(82,253);
vertex(86,251);
vertex(87,239);
vertex(70,238);
vertex(46,240);
vertex(30,252);
vertex(18,247);
vertex(12,239);
vertex(13,230);
vertex(19,219);
vertex(40,202);
vertex(54,195);
vertex(81,194);
vertex(89,219);
vertex(96,197);
endShape(CLOSE);

fill(255, 255, 255);
strokeWeight(1.8);
beginShape();
vertex(162,301);
vertex(156,304);
vertex(141,266);
vertex(149,260);
endShape(CLOSE);
strokeWeight(1);
stroke(0, 0, 0);
line(151, 272, 144, 275);
line(155, 282, 147, 284);
line(158, 290, 152, 292);

line(200, 272, 191, 292);
line(183, 302, 191, 292);
line(183, 302, 172, 308);

line(75, 263, 76, 284);
line(81, 301, 76, 284);
line(81, 301, 91, 312);
}

//shirt shading
{
noStroke();
fill(0, 0, 0,50);
beginShape();
vertex(85,262);
vertex(94,250);
vertex(93,228);
vertex(56,226);
vertex(50,218);
vertex(48,227);
vertex(41,234);
vertex(32,240);
vertex(28,243);
vertex(23,243);
vertex(13,239);
vertex(16,247);
vertex(30,251);
vertex(50,240);
vertex(63,239);
vertex(76,239);
vertex(88,238);
endShape(CLOSE);
beginShape();
vertex(183,245);
vertex(182,251);
vertex(177,262);
vertex(167,246);
vertex(164,236);
vertex(171,232);
vertex(189,229);
vertex(198,226);
vertex(196,234);
vertex(211,244);
vertex(219,266);
vertex(220,277);
vertex(222,287);
vertex(200,251);
vertex(196,253);
vertex(190,246);
endShape(CLOSE);
stroke(0, 0, 0);
}

//right hand
{
fill(245, 200, 0);
beginShape();
vertex(241,314);
vertex(228,305);
vertex(220,278);
vertex(221,257);
vertex(228,237);
vertex(243,218);
vertex(249,211);
vertex(280,224);
vertex(307,235);
vertex(337,242);
vertex(344,256);
vertex(345,272);
vertex(343,284);
vertex(287,265);
vertex(273,264);
vertex(252,263);
vertex(248,239);
vertex(246,233);
vertex(239,239);
vertex(233,259);
vertex(231,277);
vertex(236,297);
vertex(239,298);
vertex(247,289);
vertex(299,301);
vertex(329,303);
vertex(321,317);
vertex(308,327);
vertex(288,321);
vertex(259,316);
endShape(CLOSE);
fill(220, 175, 0);
beginShape();
vertex(252,263);
vertex(248,240);
vertex(246,233);
vertex(239,239);
vertex(233,258);
vertex(231,276);
vertex(236,297);
vertex(239,297);
vertex(249,289);
vertex(299,300);
vertex(299,291);
vertex(300,286);
vertex(301,281);
vertex(309,272);
vertex(287,263);
endShape(CLOSE);
}

//head band
{
fill(255, 0, 0);
beginShape();
vertex(97,182);
vertex(103,165);
vertex(117,154);
vertex(134,154);
vertex(150,158);
vertex(166,167);
vertex(177,175);
vertex(176,188);
vertex(159,177);
vertex(146,170);
vertex(125,170);
vertex(116,172);
endShape(CLOSE);
strokeWeight(1);
stroke(0, 0, 0);
line(133, 156, 133, 162);
line(116, 160, 124, 159);
line(117, 160, 109, 164);
line(152, 165, 168, 175);
line(171, 178, 168, 175);
}

//face
{
fill(220, 175, 0);
ellipse(133,237,26,20);
fill(245, 200, 0);
beginShape();
vertex(93,207);
vertex(94,220);
vertex(96,233);
vertex(101,237);
vertex(123,241);
vertex(146,241);
vertex(162,237);
vertex(172,231);
vertex(175,187);
vertex(154,174);
vertex(146,169);
vertex(138,166);
vertex(125,164);
vertex(113,165);
vertex(100,172);
endShape(CLOSE);
noStroke();
fill(0, 0, 0,50);
beginShape();
vertex(116,155);
vertex(95,223);
vertex(92,208);
vertex(101,164);
endShape(CLOSE);
beginShape();
vertex(178,174);
vertex(169,170);
vertex(167,182);
vertex(167,225);
vertex(165,229);
vertex(157,234);
vertex(150,235);
vertex(141,238);
vertex(108,238);
vertex(121,243);
vertex(143,241);
vertex(160,238);
vertex(171,231);
endShape(CLOSE);
stroke(0, 0, 0);
}

//eyes
{
fill(0, 0, 0);
ellipse(117,193,10,20); 
ellipse(146,193,10,20); 
fill(255, 255, 255);
ellipse(118,193,8,14); 
ellipse(145,193,8,14);
}

//mouth
{
fill(0, 0, 0);
beginShape();
vertex(138,211);
vertex(147,211);
vertex(150,214);
vertex(153,227);
vertex(141,225);
vertex(134,222);
vertex(110,227);
vertex(114,218);
vertex(117,214);
vertex(133,214);
endShape(CLOSE);
fill(255, 255, 255);
beginShape();
vertex(117,214);
vertex(135,214);
vertex(138,211);
vertex(147,211);
vertex(150,214);
vertex(151,217);
vertex(144,220);
vertex(143,218);
vertex(121,219);
vertex(120,221);
vertex(114,218);
endShape(CLOSE);
fill(255, 0, 0);
ellipse(135,222,20,6); 
fill(255, 255, 255);
beginShape();
vertex(116,225);
vertex(117,223);
vertex(146,222);
vertex(145,225);
endShape(CLOSE);
noFill();

}

//left eye brow
{
fill(0, 0, 0);
beginShape();
vertex(129,157);
vertex(131,168);
vertex(128,173);
vertex(108,180);
vertex(112,172);
vertex(116,169);
vertex(126,163);
endShape(CLOSE);   
}

//right eye brow
{
fill(0, 0, 0);
beginShape();
vertex(137,156);
vertex(137,168);
vertex(149,174);
vertex(158,179);
vertex(156,172);
vertex(145,163);
endShape(CLOSE);   
}

//left shoe
{
fill(0, 0, 0);
beginShape();
vertex(41,359);
vertex(89,355);
vertex(95,384);
vertex(77,396);
vertex(38,397);
vertex(36,379);
vertex(45,375);
endShape(CLOSE);
strokeWeight(1);
stroke(255, 255, 255);
line(77, 380, 78, 396);
line(34, 380, 77, 379);
line(84, 374, 77, 379);
line(84, 374, 81, 355);
fill(252, 252, 252);
arc(55, 398, 24, 18, 182, 356);
}

//right shoe
{
fill(0, 0, 0);
stroke(0, 0, 0);
beginShape();
vertex(188,354);
vertex(186,384);
vertex(202,398);
vertex(244,396);
vertex(245,378);
vertex(235,371);
vertex(238,355);
endShape(CLOSE);
strokeWeight(1);
stroke(255, 255, 255);
line(204, 380, 203, 398);
line(204, 380, 244, 377);
line(204, 380, 199, 374);
line(200, 355, 199, 374);
fill(252, 252, 252);
arc(224, 398, 24, 18, 179, 356);
}

//pockets
{
strokeWeight(2);
stroke(0, 0, 0);
line(84, 267, 98, 284);
line(190, 267, 176, 281);  
noStroke();
fill(255, 0, 0);
beginShape();
vertex(85,269);
vertex(77,274);
vertex(87,291);
vertex(96,282);
endShape(CLOSE);
beginShape();
vertex(189,269);
vertex(194,277);
vertex(182,288);
vertex(178,280);
endShape(CLOSE);
}

popMatrix();
};

monkie_kid(46, -45, 1.0);

textSize(20);
fill(252, 224, 63);
textFont(createFont("Impact"));
textAlign(CENTER,CENTER);
text("Celebrating 10 years on khan", 200, 36);
textSize(13);
text("this was my first big program on the hotlist -->", -2, 17,128,200);

textSize(20);
text("Happy 10th khan birthday me!", 200, 368);
