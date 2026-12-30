//{
    background(92, 92, 92);
    scale(1.00);
    translate(48, -17);
    rotate(0.00);
//}Background/scale/rotate for the whole image
//{
    pushMatrix();
        scale(1.09);
        rotate(-2.01);
        translate(-6, 0);
        //His left arm and body seperate from his right arm
        pushMatrix();
            translate(27,-11);
            scale(0.79);
            fill(212, 0, 0);
            beginShape();
                vertex(249,427);
                vertex(304,246);
                vertex(286,246);
                vertex(258,232);
                vertex(227,207);
                vertex(199,206);
                vertex(168,187);
                vertex(134,164);
                vertex(119,149);
                vertex(47,99);
                bezierVertex(33,84,29,73,29,69);
                bezierVertex(28,70,27,62,24,70);
                bezierVertex(25,76,25,79,33,94);
                bezierVertex(33,101,13,81,10,74);
                bezierVertex(7,68,1,74,6,78);
                bezierVertex(6,81,23,101,25,99);
                bezierVertex(14,104,-5,98,-5,100);
                bezierVertex(-12,99,-9,107,-3,106);
                bezierVertex(4,107,0,107,20,108);
                bezierVertex(14,117,11,122,0,131);
                bezierVertex(-2,133,-2,140,4,136);
                bezierVertex(14,128,22,122,21,123);
                bezierVertex(31,128,35,129,56,131);
                vertex(106,191);
                bezierVertex(108,194,123,189,138,212);
                bezierVertex(157,241,188,244,186,244);
                bezierVertex(134,300,120,331,94,472);
                bezierVertex(90,549,109,557,123,573);
                vertex(158,620);
                bezierVertex(120,621,60,584,55,574);
                vertex(52,570);
                bezierVertex(37,540,24,576,35,592);
                bezierVertex(47,617,47,620,50,632);
                vertex(69,649);
                bezierVertex(81,656,77,652,81,651);
                bezierVertex(81,646,79,637,78,622);
                bezierVertex(149,654,138,651,185,673);
                bezierVertex(198,697,230,688,247,700);
                bezierVertex(266,709,275,713,284,707);
                bezierVertex(288,699,290,694,285,686);
                vertex(235,607);
                bezierVertex(221,573,204,534,189,509);
                vertex(350,572);
                vertex(364,589);
                vertex(368,593);
                vertex(372,596);
                vertex(379,600);
                bezierVertex(448,629,464,633,528,706);
                vertex(547,720);
                vertex(550,731);
                vertex(561,720);
                vertex(558,693);
                bezierVertex(547,685,542,692,521,662);
                bezierVertex(467,610,477,628,403,541);
                vertex(371,519);
                vertex(334,482);
                vertex(236,445);
                
            endShape();
        popMatrix();
        
        //Peter's right arm
        fill(212, 0, 0);
        translate(43,0);
        scale(0.87);
        beginShape();
            vertex(255,210);
            vertex(261,231);
            vertex(264,243);
            bezierVertex(243,256,256,250,265,296);
            bezierVertex(310,306,319,311,331,347);
            bezierVertex(350,359,360,355,383,368);
            bezierVertex(385,362,385,353,391,346);
            vertex(400,301);
            vertex(400,263);
            vertex(393,259);
            vertex(386,224);
            vertex(395,208);
            vertex(403,216);
            vertex(404,204);
            vertex(440,220);
            bezierVertex(440,223,436,253,425,266);
            bezierVertex(421,273,426,327,429,339);
            bezierVertex(434,361,440,387,428,422);
            bezierVertex(427,438,419,434,413,434);
            bezierVertex(354,404,346,407,315,399);
            vertex(285,371);
            bezierVertex(281,374,260,372,239,358);
            bezierVertex(195,390,190,404,175,434);
        endShape();
        
        //Peter's left arm
        
        translate(0,-4);
        beginShape();
            vertex(269,279);
            vertex(260,217);
            vertex(242,216);
            bezierVertex(242,215,231,212,210,194);
            bezierVertex(211,195,191,174,175,176);
            vertex(158,175);
            vertex(97,136);
            vertex(90,127);
            vertex(78,118);
        endShape();
    popMatrix();
//}Peter's body
//{   
    //Peter's head
    pushMatrix();
        translate(77,-40);
        scale(1.53);
        rotate(15.2);
        strokeWeight(0.7);
        stroke(0, 0, 0);
        fill(212, 0, 0);
        beginShape();
            vertex(177,86);
            bezierVertex(177,86,174,92,173,102);
            bezierVertex(172,105,174,132,181,139);
            bezierVertex(184,143,190,151,197,153);
            bezierVertex(204,156,205,155,209,153);
            bezierVertex(212,150,218,137,220,131);
            bezierVertex(221,128,224,120,225,106);
            bezierVertex(224,94,224,90,222,87);
            bezierVertex(218,81,218,82,216,80);
            bezierVertex(212,78,210,76,202,76);
            bezierVertex(192,76,187,78,186,79);
            bezierVertex(185,80,182,80,177,86);
        endShape();
    
pushMatrix();
strokeWeight(0.2);
noFill();
translate(-43,36);
stroke(255, 255, 255);
scale(0.65);
rotate(-14.7);


beginShape();
vertex(336,154);
vertex(338,161);
vertex(341,180);
vertex(339,200);
vertex(335,211);
vertex(328,228);
vertex(316,244);
vertex(302,258);
endShape();


beginShape();
vertex(365,165);
vertex(364,178);
vertex(358,196);
vertex(350,210);
vertex(336,225);
vertex(319,236);
vertex(305,239);
vertex(294,239);
endShape();


beginShape();
vertex(313,159);
vertex(318,183);
vertex(319,201);
endShape();


beginShape();
vertex(297,185);
vertex(301,205);
endShape();


beginShape();
vertex(292,209);
vertex(298,216);
endShape();


beginShape();
vertex(294,225);
endShape();


beginShape();
vertex(296,227);
endShape();


beginShape();
vertex(294,223);
vertex(291,224);
endShape();


beginShape();
vertex(330,228);
vertex(330,242);
vertex(335,264);
endShape();


beginShape();
vertex(348,232);
vertex(352,244);
endShape();


beginShape();
vertex(318,199);
vertex(318,208);


endShape();
beginShape();
vertex(297,186);
vertex(300,184);
vertex(305,180);
vertex(311,173);
vertex(313,166);
vertex(320,165);
vertex(329,162);
vertex(337,157);
vertex(346,164);
vertex(355,167);
vertex(365,169);
vertex(368,177);
vertex(375,182);
endShape();


beginShape();
vertex(301,195);
vertex(309,196);
vertex(315,193);
vertex(318,189);
vertex(325,192);
vertex(332,189);
vertex(339,186);
vertex(346,194);
vertex(353,195);
vertex(357,193);
vertex(364,199);
vertex(369,199);
vertex(373,200);
endShape();


beginShape();
vertex(298,195);
vertex(295,196);
endShape();


beginShape();
vertex(291,206);
vertex(302,205);
vertex(309,208);
vertex(316,206);
vertex(326,211);
vertex(335,210);
vertex(348,212);
vertex(359,216);
vertex(369,214);
endShape();


beginShape();
vertex(293,224);
vertex(295,210);
vertex(295,203);
endShape();


beginShape();
vertex(352,241);
vertex(346,244);
vertex(339,250);
vertex(332,256);
vertex(326,254);
vertex(318,254);
vertex(306,252);
vertex(302,244);
vertex(294,239);
vertex(293,223);
endShape();


beginShape();
vertex(307,236);
vertex(314,244);
vertex(324,242);
vertex(330,244);
vertex(340,236);
vertex(350,234);
vertex(358,233);
endShape();


beginShape();
vertex(306,252);
vertex(315,261);
vertex(325,262);
vertex(336,260);
endShape();
beginShape();
vertex(198,320);
endShape();
popMatrix();        
//}        
//{       
        //Peter's right eye
        translate(-25,-30);
        scale(1.13);
        rotate(0.8);
        fill(227, 224, 227);
        strokeWeight(2);
        stroke(0, 0, 0);
        beginShape();
            vertex(222,118);
            bezierVertex(220,132,221,126,219,134);
            bezierVertex(220,135,214,139,211,138);
            bezierVertex(208,136,208,135,208,133);
            bezierVertex(208,131,208,130,222,118);
        endShape();
        
        
        //Peter's left eye
        translate(20,-26);
        rotate(7.9);
        strokeWeight(2);
        beginShape();
            vertex(199,133);
            bezierVertex(195,128,183,123,182,123);
            bezierVertex(181,125,183,132,183,131);
            bezierVertex(187,143,194,140,195,140);
            bezierVertex(199,138,199,136,199,134);
        endShape();
    popMatrix();
//}Peter's head    
{  
    
    
    
    
    
    fill(0, 13, 255);
    rotate(-2.1);
    scale(0.859);
    translate(27,-12);
    beginShape();
    vertex(186,238);
    bezierVertex(185,248,190,229,185,244);
                bezierVertex(134,300,120,331,94,472);
                bezierVertex(90,549,109,557,123,573);
                vertex(156,620);////
                bezierVertex(120,621,60,584,55,573);
                vertex(52,570);
                bezierVertex(37,540,24,576,35,592);
                bezierVertex(47,617,47,620,50,632);
                vertex(68,649);
                bezierVertex(81,656,77,652,81,654);
                bezierVertex(81,646,79,637,78,622);
                bezierVertex(149,654,138,651,172,673);////
                bezierVertex(198,697,230,688,247,700);
                bezierVertex(266,709,275,713,284,707);
                bezierVertex(288,699,290,694,285,686);
                vertex(239,607);
                bezierVertex(221,573,204,534,189,509);
                vertex(350,572);
                vertex(364,589);
                vertex(368,593);////
                vertex(372,596);
                vertex(379,600);
                bezierVertex(448,629,464,633,529,706);
                vertex(537,720);
                vertex(558,736);
                bezierVertex(570,741,576,735,573,721);
                
                //idk
                vertex(562,698);
                vertex(560,695);
                bezierVertex(547,685,542,684,521,662);////
                bezierVertex(467,610,477,628,403,541);
                vertex(371,519);
                vertex(334,482);
                vertex(240,445);
                vertex(283,407);
                bezierVertex(302,419,313,426,334,422);
                vertex(366,453);
                bezierVertex(420,466,416,463,476,491);
                bezierVertex(480,492,489,493,491,486);
                vertex(494,474);
                vertex(488,484);
                vertex(481,487);
                vertex(464,480);
                bezierVertex(415,451,411,444,375,434);
                vertex(343,402);
                bezierVertex(296,399,272,375,270,371);
                bezierVertex(258,343,252,329,212,310);
                bezierVertex(218,291,205,245,196,238);
                vertex(195,230);
                bezierVertex(180,237,142,212,143,202);
                bezierVertex(132,187,113,179,109,179);
                vertex(57,129);
                vertex(107,190);
                vertex(115,193);
                vertex(125,196);
                vertex(130,200);
                vertex(135,206);
                bezierVertex(152,230,162,235,185,242);
                endShape();
                
                //red belt
                fill(212, 0, 0);
                beginShape();
                vertex(200,488);
                bezierVertex(172,489,108,452,108,401);
                vertex(98,447);
                bezierVertex(99,438,109,504,202,495);
                vertex(204,484);
                bezierVertex(204,481,212,468,242,444);
                endShape();
}//his belt and more
{                
pushMatrix();
strokeWeight(0.1);
stroke(0, 0, 0);
noFill();
scale(1.15);
rotate(3.29);
translate(31,81);                
beginShape();
vertex(84,283);
vertex(81,305);
vertex(86,315);
vertex(100,302);
vertex(112,314);
vertex(102,327);
vertex(115,334);
vertex(127,323);
vertex(136,328);
vertex(133,338);
vertex(148,339);
vertex(148,330);
vertex(163,338);
endShape();


beginShape();
vertex(79,286);
vertex(85,297);
vertex(97,309);
vertex(107,316);
vertex(124,325);
vertex(142,332);
vertex(162,338);
endShape();
popMatrix();
}              
{             
                //just...?
                pushMatrix();
                rotate(44);
                noStroke();
                fill(13, 0, 255);
                ellipse(485,181,11,49);
                popMatrix();
                
                //idk
                fill(212, 0, 0);
                ellipse(180,342,72,66);
                
                //red on right foot
                stroke(0, 0, 0);
                beginShape();
                vertex(156,620);
                bezierVertex(120,621,60,584,55,573);
                vertex(52,570);
                bezierVertex(37,540,24,576,35,592);
                bezierVertex(47,617,47,620,50,632);
                vertex(68,649);
                bezierVertex(81,656,77,652,81,654);
                bezierVertex(81,646,79,637,78,622);
                bezierVertex(149,654,138,651,172,673);
                bezierVertex(143,652,157,643,156,618);
                endShape();
                
                //linne the seperrats heal from foot
                stroke(97, 14, 14);
                beginShape();
                vertex(79,622);
                bezierVertex(67,619,50,613,33,587);
                endShape();
               
                //red on left foot
                beginShape();
                vertex(367,593);
                vertex(372,596);
                vertex(379,600);
                bezierVertex(448,629,464,633,527,706);
                vertex(537,720);
                vertex(558,736);
                bezierVertex(570,741,576,735,573,721);
                
                //red on left foot @.O
                stroke(0, 0, 0);
                vertex(562,698);
                vertex(560,695);
                bezierVertex(547,685,542,684,518,655);
                bezierVertex(469,610,477,627,422,563);
                bezierVertex(430,570,407,594,368,592);
                endShape();
                
                //idk
                fill(9, 0, 255);
                beginShape();
                vertex(444,417);
                bezierVertex(445,402,452,393,452,394);
                vertex(456,375);
                vertex(457,386);
                vertex(454,398);
                vertex(448,422);
                vertex(444,419);
                endShape();
}                
{
strokeWeight(0.1);
scale(1.15);
rotate(2.45);
translate(-64,33);       
noFill();
beginShape();
vertex(141,88);
vertex(141,82);
vertex(160,97);
vertex(160,97);
vertex(160,97);
vertex(160,97);
vertex(174,112);
vertex(196,125);
vertex(221,143);
vertex(234,153);
vertex(259,157);
vertex(278,157);
vertex(287,159);
vertex(298,167);
vertex(309,181);
vertex(321,188);
vertex(334,190);
endShape();
beginShape();
vertex(275,159);
vertex(277,168);
vertex(274,176);
vertex(280,181);
vertex(284,191);
vertex(282,200);
vertex(289,203);
vertex(296,212);
vertex(294,224);
vertex(304,229);
vertex(308,238);
vertex(310,246);
vertex(322,250);
vertex(328,259);
vertex(328,267);
vertex(338,276);
vertex(342,289);
vertex(360,293);
vertex(372,293);
vertex(379,295);
vertex(379,295);
vertex(392,308);
vertex(397,324);
endShape();
beginShape();
vertex(260,193);
vertex(277,195);
vertex(291,195);
vertex(312,200);
vertex(332,200);
endShape();
beginShape();
vertex(265,213);
vertex(283,216);
vertex(303,216);
vertex(327,212);
vertex(333,216);
endShape();
beginShape();
vertex(276,235);
vertex(299,237);
vertex(322,230);
vertex(341,233);
endShape();
beginShape();
vertex(304,261);
vertex(319,249);
vertex(332,249);
vertex(345,233);
endShape();
beginShape();
vertex(307,179);
vertex(308,187);
vertex(303,200);
vertex(312,216);
vertex(315,234);
vertex(331,247);
vertex(351,267);
vertex(366,271);
vertex(381,283);
vertex(402,305);
vertex(424,313);
vertex(449,329);
vertex(475,335);
vertex(488,322);
vertex(480,295);
vertex(481,268);
vertex(485,244);
vertex(486,222);
endShape();
beginShape();
vertex(393,312);
vertex(424,328);
vertex(453,342);
vertex(481,346);
vertex(502,336);
vertex(501,302);
vertex(494,273);
vertex(492,235);
vertex(494,225);
endShape();
beginShape();
vertex(510,331);
vertex(500,347);
vertex(485,350);
vertex(458,348);
endShape();
beginShape();
vertex(202,141);
vertex(216,134);
vertex(222,129);
endShape();
beginShape();
vertex(176,123);
vertex(185,118);
vertex(194,111);
endShape();
beginShape();
vertex(154,105);
vertex(166,100);
vertex(173,95);
endShape();
beginShape();
vertex(136,86);
vertex(144,82);
vertex(147,78);
endShape();
beginShape();
vertex(422,307);
vertex(410,312);
vertex(396,322);
endShape();
beginShape();
vertex(418,328);
vertex(423,328);
vertex(432,318);
vertex(436,307);
endShape();
beginShape();
vertex(437,342);
vertex(447,334);
vertex(453,324);
vertex(455,312);
endShape();
beginShape();
vertex(467,356);
vertex(472,344);
vertex(474,334);
vertex(472,322);
endShape();
beginShape();
vertex(512,325);
vertex(500,317);
vertex(486,309);
vertex(473,305);
endShape();
beginShape();
vertex(502,281);
vertex(493,277);
vertex(484,274);
vertex(477,270);
endShape();
beginShape();
vertex(498,252);
vertex(488,253);
vertex(478,253);
endShape();
beginShape();
vertex(498,228);
vertex(488,226);
vertex(476,226);
endShape();
beginShape();
vertex(476,178);
vertex(475,189);
vertex(480,191);
vertex(476,201);
vertex(482,211);
vertex(478,219);
endShape();
beginShape();
vertex(505,174);
vertex(496,182);
vertex(496,188);
vertex(492,198);
vertex(492,203);
vertex(488,212);
vertex(484,219);
endShape();
beginShape();
vertex(488,171);
vertex(488,178);
vertex(484,193);
vertex(484,203);
vertex(483,213);
endShape();
beginShape();
vertex(509,187);
vertex(498,200);
vertex(498,206);
vertex(490,217);
endShape();
beginShape();
vertex(467,178);
vertex(477,195);
vertex(492,203);
vertex(498,215);
endShape();
beginShape();
vertex(135,72);
vertex(125,67);
vertex(113,65);
vertex(98,56);
endShape();
beginShape();
vertex(98,67);
vertex(108,66);
vertex(115,79);
vertex(125,75);
endShape();
beginShape();
vertex(122,59);
vertex(122,59);
vertex(111,67);
vertex(95,72);
endShape();
beginShape();
vertex(211,499);
vertex(205,506);
vertex(203,521);
endShape();
beginShape();
vertex(186,494);
vertex(180,503);
vertex(179,507);
endShape();
beginShape();
vertex(172,488);
vertex(163,497);
vertex(161,504);
endShape();
beginShape();
vertex(154,478);
vertex(147,481);
vertex(144,493);
endShape();
beginShape();
vertex(140,471);
vertex(136,477);
vertex(133,490);
endShape();
beginShape();
vertex(131,460);
vertex(131,473);
vertex(129,483);
endShape();
beginShape();
vertex(121,455);
vertex(118,467);
vertex(122,477);
endShape();
beginShape();
vertex(143,498);
vertex(152,513);
vertex(156,529);
endShape();
beginShape();
vertex(132,491);
vertex(132,511);
vertex(144,515);
endShape();
beginShape();
vertex(156,512);
vertex(143,507);
vertex(132,501);
endShape();
beginShape();
vertex(118,456);
vertex(129,477);
vertex(153,488);
vertex(180,506);
vertex(206,514);
vertex(223,518);
endShape();
beginShape();
vertex(467,456);
vertex(453,465);
vertex(436,474);
vertex(421,478);
vertex(421,478);
endShape();
beginShape();
vertex(477,470);
vertex(467,478);
vertex(444,485);
endShape();
beginShape();
vertex(493,483);
vertex(475,489);
vertex(464,488);
endShape();
beginShape();
vertex(497,494);
vertex(481,502);
vertex(472,497);
endShape();
beginShape();
vertex(516,499);
vertex(506,507);
vertex(487,505);
endShape();
beginShape();
vertex(524,508);
vertex(513,516);
vertex(510,516);
endShape();
beginShape();
vertex(532,515);
vertex(518,523);
vertex(510,524);
endShape();
beginShape();
vertex(540,526);
vertex(525,531);
vertex(520,527);
endShape();
beginShape();
vertex(549,536);
vertex(539,536);
vertex(530,537);
endShape();
beginShape();
vertex(556,542);
vertex(542,552);
vertex(543,556);
endShape();
beginShape();
vertex(569,549);
vertex(551,556);
vertex(551,562);
endShape();
beginShape();
vertex(560,569);
vertex(571,552);
endShape();
beginShape();
vertex(576,565);
vertex(568,574);
vertex(573,582);
endShape();
beginShape();
vertex(446,456);
vertex(475,480);
vertex(503,503);
vertex(538,532);
vertex(562,556);
vertex(580,582);
endShape();
beginShape();
vertex(426,469);
vertex(456,483);
vertex(496,508);
vertex(527,532);
vertex(558,568);
vertex(565,582);
endShape();
beginShape();
vertex(253,238);
vertex(244,248);
vertex(223,263);
vertex(206,268);
endShape();
beginShape();
vertex(262,249);
vertex(248,263);
vertex(233,272);
vertex(212,273);
endShape();
beginShape();
vertex(315,465);
endShape();
}
{
resetMatrix();
rotate(-23.8);

stroke(212, 0, 0);
strokeWeight(6);
arc(123,375,50,50,-67,-39);

//spder legs
rotate(13.0);
stroke(212, 0, 0);
strokeWeight(6);
arc(188,346,50,50,-67,-39);

//spder legs
rotate(23.7);
stroke(212, 0, 0);
strokeWeight(6);
arc(289,249,50,50,-67,-39);

//spder legs
rotate(32.1);
stroke(212, 0, 0);
strokeWeight(6);
arc(354,64,50,50,-67,-37);





rotate(84.9);
translate(-63,-679);
stroke(212, 0, 0);
strokeWeight(6);
arc(123,375,50,50,-67,-39);

//spder legs
rotate(13.0);
stroke(212, 0, 0);
strokeWeight(6);
arc(188,346,50,50,-67,-39);

//spder legs
rotate(23.7);
stroke(212, 0, 0);
strokeWeight(6);
arc(289,249,50,50,-67,-39);

//spder legs
rotate(32.1);
stroke(212, 0, 0);
strokeWeight(6);
arc(354,64,50,50,-67,-37);

//
noStroke();
resetMatrix();
rotate(4.2);
rotate(17.6);
fill(191, 0, 0);
rect(507,-27,36,14,12);
rect(505,-27,7,6,12);

// spider web
resetMatrix();
rotate(4.2);
noStroke();
fill(255, 255, 255);
rect(498,141,3,-166);

//ddsf
resetMatrix();
noFill();
strokeWeight(1);
stroke(122, 0, 0);

beginShape();
vertex(476,172);
vertex(477,177);
vertex(492,185);
vertex(511,190);
endShape();
}