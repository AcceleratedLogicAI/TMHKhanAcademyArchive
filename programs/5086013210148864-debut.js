//Released 7th October 2024
//HEY KA my 1st program on this account
//LAMBOGHINI URUS GRAPHIC BY BlueDragon™️ #CarGraphics
//I will be releasing many more good programs very soon- sub to get notified
//Code very easy to understand in sections(pls dont look to closely at graphic, very messy :)
//8 votes 40 mins!!(11th in HL!! thx)
//subpage pls - https://www.khanacademy.org/computer-programming/subpage/6582314586259456
//LIST OF INSPIARTIONAL KA CODERS: Ace Rogers, Duke, ASBackup, Green Ghost, Light Runner, SP, SwankyMan, Falling Dragon, ONi, Daniel T, Gray Wolf

//UPDATES
//lol y is this just stuck on 8 votes no progression  trying to ht double figures in votes :)
//whos voting pls mention if u've voted pls?????
//to busy battling with khantober projects to get votes and high on the HL kol:(
// overtook greenghost program 10th on HL yay
//6th on HL 12 votes :))))) no wayyy thx
//4th on HL 15 votes i cant believe this thanks EVERYONE who voted AND subbed i rlly appreciate this guys

//how is falaron by samuari warrior getting soo many votesss its gonna overtake me in HL for 4th place :(
//Came back, 26 votes :)
//noo dropped to 7th in HL dues to leafer studios

//ONi u inspired me(and the title look at credits lol)
//dropped to 7th HL
//dropped to 11th i think 4ht is highest
/** | |     | |
 *  | |     | |
 *  | |     | |    CODE BELOW
 *  | |     | |
 * \   /   \   /
 *  \ /     \ /
 * 
**/ 







/******CREDITS******/
// F4stB01 (Drawing Tool) --> https://www.khanacademy.org/computer-programming/drawing-tool/4798650694942720

// AceRogers (Stuff) --> Idk

// BobLyon (Image to KA) --> http://la94022.com/~blyon/Javascript/KAImage/

// Legolas Greenleaf (Background) --> https://www.khanacademy.org/computer-programming/i/5278964227178496

// Falling Dragon™ (️Inspiration)--> https://www.khanacademy.org/computer-programming/lykan-hypersport/6174379775279104

// ONi- General Car Graphic Inspiration + Title

// SwankyMan™ - Logo --> https://www.khanacademy.org/computer-programming/blue-dragon-graphic-wip/5116433196826624?qa_expand_key=ag5zfmtoYW4tYWNhZGVteXI_CxIIVXNlckRhdGEiHGthaWRfODI4OTgwOTgwMDAwMjQyMjgyNzg5ODcMCxIIRmVlZGJhY2sYgIDb1cP2hwgM&qa_expand_type=reply


/****** STUFF I WANT TO DO ******/
// Animate Background

/****** BACKGROUND ******/
{

        background(188, 153, 219);

        noStroke();

        for (var i = 0; i < 577; i += 15) {

            fill(255, 0, 255, 3);
            ellipse(476, 122, i * 0.9, i * 0.9);

            fill(191, 0, 255, 3);
            ellipse(163, 63, i * 0.9, i * 0.9);

            fill(29, 67, 156, 3);
            ellipse(476, 367, i * 0.9, i * 0.9);

            fill(0, 26, 255, 3);
            ellipse(147, 298, i * 0.9, i * 0.9);

            fill(136, 0, 255, 3);
            ellipse(76, 321, i * 0.9, i * 0.9);

            fill(145, 0, 255, 3);
            ellipse(216, 530, i * 0.9, i * 0.9);

        }

        noFill();

        strokeWeight(8);
        stroke(255, 255, 255, 10);

        for (var i = 0; i < 798; i += 56) {

            ellipse(196, 181, i * 0.9, i * 0.9);

            strokeWeight(5);

            ellipse(330, 532, i * 0.5, i * 0.5);

            strokeWeight(6);

            ellipse(604, 299, i * 0.7, i * 0.7);

        }

    }//Ripples


/****** LOGO ******/
//{
var logo = function(x, y, s, te) {
    
    pushMatrix();
    translate(x, y);
    scale(s);
    translate(-296, y-543);
    
    if (te === true) {
        fill(212, 212, 212);
        stroke(48, 48, 48);
        strokeWeight(16);
        ellipse(297, 262, 620, 620);
        
        textAlign(CENTER, CENTER);
        textFont(createFont("impact"), 83);
        fill(255, 255, 255);
        text("Blue", 297, 25);
        text("Dragon", 297, 484);
        textSize(81);
        fill(0, 0, 0);
        text("Blue", 297, 25);
        text("Dragon", 297, 484);
        
        text("™", 452, 484);
        textSize(81);
        fill(0, 0, 0);
        text("™", 452, 484);
    }
    else {
        fill(212, 212, 212);
        stroke(48, 48, 48);
        strokeWeight(16);
        ellipse(297, 262, 450, 450);
    }
    
    //{
    pushMatrix();
        
        translate(82, 20);
        
        noStroke();
        fill(82, 82, 255);
        beginShape();
        vertex(213, 200);
        vertex(215, 191);
        vertex(218, 184);
        vertex(223, 182);
        vertex(229, 182);
        vertex(234, 184);
        vertex(238, 192);
        vertex(238, 192);
        vertex(246, 196);
        vertex(266, 197);
        vertex(288, 188);
        vertex(299, 178);
        vertex(311, 164);
        vertex(329, 156);
        vertex(346, 163);
        vertex(353, 180);
        vertex(342, 178);
        vertex(337, 178);
        vertex(330, 180);
        vertex(326, 184);
        vertex(325, 187);
        vertex(324, 192);
        vertex(314, 202);
        vertex(299, 214);
        vertex(280, 220);
        vertex(258, 221);
        vertex(239, 219);
        vertex(224, 214);
        vertex(214, 208);
        vertex(213, 200);
        endShape();
        
        fill(176, 231, 255);
        beginShape();
        vertex(353, 180);
        vertex(344, 183);
        vertex(341, 187);
        vertex(339, 193);
        vertex(339, 197);
        vertex(338, 205);
        vertex(336, 212);
        vertex(334, 219);
        vertex(329, 229);
        vertex(321, 241);
        vertex(308, 247);
        vertex(292, 251);
        vertex(276, 251);
        vertex(261, 251);
        vertex(246, 250);
        vertex(235, 245);
        vertex(224, 239);
        vertex(217, 230);
        vertex(213, 218);
        vertex(213, 207);
        vertex(217, 210);
        vertex(226, 214);
        vertex(234, 217);
        vertex(248, 220);
        vertex(274, 220);
        vertex(293, 216);
        vertex(314, 202);
        vertex(322, 193);
        vertex(325, 187);
        vertex(328, 180);
        vertex(334, 178);
        vertex(340, 178);
        vertex(345, 178);
        vertex(353, 180);
        endShape();
        
    popMatrix();
    //} Left Wing
    
    //{
    
    
    pushMatrix();
    
    translate(8, 30);
    
    fill(82, 82, 255);
    beginShape();
    vertex(255, 180);
    vertex(250, 178);
    vertex(243, 177);
    vertex(234, 183);
    vertex(227, 185);
    vertex(211, 188);
    vertex(205, 188);
    vertex(194, 184);
    vertex(190, 181);
    vertex(185, 175);
    vertex(180, 171);
    vertex(173, 167);
    vertex(164, 168);
    vertex(162, 171);
    vertex(160, 175);
    vertex(159, 186);
    vertex(167, 182);
    vertex(170, 182);
    vertex(173, 186);
    vertex(176, 191);
    vertex(178, 196);
    vertex(186, 203);
    vertex(195, 208);
    vertex(206, 210);
    vertex(219, 211);
    vertex(227, 211);
    vertex(234, 209);
    vertex(240, 209);
    vertex(249, 207);
    vertex(255, 199);
    vertex(258, 190);
    vertex(257, 183);
    vertex(255, 180);
    endShape();
    
    fill(176, 231, 255);
    translate(-7, -10);
    beginShape();
    vertex(167, 196);
    vertex(174, 197);
    vertex(177, 202);
    vertex(179, 209);
    vertex(183, 216);
    vertex(191, 230);
    vertex(198, 237);
    vertex(207, 242);
    vertex(214, 245);
    vertex(223, 247);
    vertex(232, 247);
    vertex(239, 247);
    vertex(247, 242);
    vertex(251, 231);
    vertex(250, 224);
    vertex(236, 220);
    vertex(229, 221);
    vertex(214, 220);
    vertex(204, 217);
    vertex(194, 213);
    vertex(187, 206);
    vertex(181, 196);
    vertex(177, 191);
    vertex(173, 192);
    vertex(167, 196);
    endShape();

    
    
    popMatrix();
    
    
    //} Right Wing
    
    //{
    
    pushMatrix();
    translate(-1, 56);
    
    fill(82, 82, 255);
    beginShape();
    vertex(347, 251);
    vertex(369, 250);
    vertex(384, 247);
    vertex(402, 239);
    vertex(420, 227);
    vertex(429, 218);
    vertex(437, 210);
    vertex(437, 219);
    vertex(436, 230);
    vertex(432, 237);
    vertex(426, 247);
    vertex(421, 254);
    vertex(414, 262);
    vertex(402, 272);
    vertex(387, 278);
    vertex(375, 280);
    vertex(363, 283);
    vertex(351, 283);
    vertex(345, 283);
    vertex(335, 273);
    vertex(347, 251);
    endShape();
    
    translate(2, 2);
    fill(176, 231, 255);
    beginShape();
    vertex(435, 209);
    vertex(432, 221);
    vertex(426, 231);
    vertex(417, 241);
    vertex(407, 249);
    vertex(393, 255);
    vertex(375, 262);
    vertex(361, 264);
    vertex(345, 265);
    vertex(343, 282);
    vertex(359, 282);
    vertex(374, 279);
    vertex(380, 278);
    vertex(387, 276);
    vertex(400, 271);
    vertex(410, 263);
    vertex(421, 252);
    vertex(432, 234);
    vertex(434, 228);
    vertex(436, 217);
    vertex(435, 209);
    endShape();
    
    popMatrix();
    
    //} Tail [start]
    
    //{
    
    pushMatrix();
    
    translate(-48, 139);
    rotate(-11);
    
    fill(82, 82, 255);
    beginShape();
    vertex(323, 302);
    vertex(322, 282);
    vertex(320, 270);
    vertex(316, 260);
    vertex(313, 249);
    vertex(312, 242);
    vertex(333, 238);
    vertex(343, 248);
    vertex(347, 260);
    vertex(347, 274);
    vertex(348, 281);
    vertex(348, 287);
    vertex(349, 298);
    vertex(349, 314);
    vertex(351, 321);
    vertex(354, 328);
    vertex(345, 345);
    vertex(338, 362);
    vertex(328, 366);
    vertex(325, 362);
    vertex(325, 360);
    vertex(325, 358);
    vertex(319, 362);
    vertex(315, 356);
    vertex(308, 358);
    vertex(305, 353);
    vertex(306, 347);
    vertex(308, 340);
    vertex(312, 335);
    vertex(317, 329);
    vertex(323, 326);
    vertex(325, 316);
    vertex(323, 306);
    vertex(322, 302);
    endShape();
    
    rotate(11);
    translate(48, -25);
    fill(176, 231, 255);
    beginShape();
    vertex(350, 316);
    vertex(346, 322);
    vertex(345, 328);
    vertex(343, 327);
    vertex(342, 318);
    vertex(342, 312);
    vertex(345, 310);
    vertex(348, 314);
    vertex(350, 316);
    endShape();
    
    beginShape();
    vertex(336, 313);
    vertex(334, 317);
    vertex(334, 321);
    vertex(334, 327);
    vertex(329, 323);
    vertex(329, 316);
    vertex(330, 312);
    vertex(332, 310);
    vertex(335, 311);
    vertex(336, 313);
    endShape();
    
    beginShape();
    vertex(325, 313);
    vertex(323, 317);
    vertex(323, 321);
    vertex(323, 325);
    vertex(318, 319);
    vertex(319, 310);
    vertex(321, 307);
    vertex(324, 307);
    vertex(325, 313);
    endShape();
    
    popMatrix();
    
    //} Left Leg
    
    //{
    
    pushMatrix();
    
    translate(21, 21);
    rotate(12);
    
    scale(0.92);
    
    fill(82, 82, 255);
    beginShape();
    vertex(323, 302);
    vertex(322, 282);
    vertex(320, 270);
    vertex(316, 260);
    vertex(313, 249);
    vertex(312, 242);
    vertex(333, 238);
    vertex(343, 248);
    vertex(347, 260);
    vertex(347, 274);
    vertex(348, 281);
    vertex(348, 287);
    vertex(349, 298);
    vertex(349, 314);
    vertex(351, 321);
    vertex(354, 328);
    vertex(345, 345);
    vertex(338, 362);
    vertex(328, 366);
    vertex(325, 362);
    vertex(325, 360);
    vertex(325, 358);
    vertex(319, 362);
    vertex(315, 356);
    vertex(308, 358);
    vertex(305, 353);
    vertex(306, 347);
    vertex(308, 340);
    vertex(312, 335);
    vertex(317, 329);
    vertex(323, 326);
    vertex(325, 316);
    vertex(323, 306);
    vertex(322, 302);
    endShape();
    
    rotate(11);
    translate(48, -25);
    fill(176, 231, 255);
    beginShape();
    vertex(350, 316);
    vertex(346, 322);
    vertex(345, 328);
    vertex(343, 327);
    vertex(342, 318);
    vertex(342, 312);
    vertex(345, 310);
    vertex(348, 314);
    vertex(350, 316);
    endShape();
    
    beginShape();
    vertex(336, 313);
    vertex(334, 317);
    vertex(334, 321);
    vertex(334, 327);
    vertex(329, 323);
    vertex(329, 316);
    vertex(330, 312);
    vertex(332, 310);
    vertex(335, 311);
    vertex(336, 313);
    endShape();
    
    beginShape();
    vertex(325, 313);
    vertex(323, 317);
    vertex(323, 321);
    vertex(323, 325);
    vertex(318, 319);
    vertex(319, 310);
    vertex(321, 307);
    vertex(324, 307);
    vertex(325, 313);
    endShape();
    
    popMatrix();
    
    //} Left Leg
    
    //{
    
    pushMatrix();
    
    translate(4, 6);
    
    fill(82, 82, 255);
    beginShape();
    vertex(305, 174);
    vertex(305, 160);
    vertex(312, 139);
    vertex(320, 130);
    vertex(332, 125);
    vertex(354, 107);
    vertex(321, 100);
    vertex(300, 94);
    vertex(283, 92);
    vertex(269, 88);
    vertex(251, 83);
    vertex(239, 80);
    vertex(223, 77);
    vertex(212, 77);
    vertex(202, 79);
    vertex(196, 82);
    vertex(192, 90);
    vertex(198, 110);
    vertex(209, 117);
    vertex(225, 125);
    vertex(238, 129);
    vertex(245, 138);
    vertex(249, 148);
    vertex(251, 156);
    vertex(253, 165);
    vertex(254, 171);
    vertex(254, 179);
    vertex(303, 187);
    vertex(305, 174);
    endShape();
    
    translate(0, -102);
    beginShape();
    vertex(275, 192);
    vertex(296, 189);
    vertex(307, 182);
    vertex(317, 176);
    vertex(315, 190);
    vertex(308, 197);
    vertex(294, 202);
    vertex(275, 192);
    endShape();
    
    translate(-13, 14);
    beginShape();
    vertex(309, 200);
    vertex(322, 194);
    vertex(331, 186);
    vertex(340, 176);
    vertex(347, 163);
    vertex(354, 181);
    vertex(351, 190);
    vertex(346, 199);
    vertex(339, 204);
    vertex(334, 205);
    vertex(329, 207);
    vertex(318, 212);
    vertex(309, 200);
    endShape();
    
    translate(13, 91);
    
    fill(176, 231, 255);
    beginShape();
    vertex(276, 171);
    vertex(269, 125);
    vertex(258, 115);
    vertex(251, 110);
    vertex(231, 97);
    vertex(214, 92);
    vertex(200, 93);
    vertex(194, 98);
    vertex(198, 108);
    vertex(206, 114);
    vertex(216, 119);
    vertex(222, 122);
    vertex(229, 124);
    vertex(239, 129);
    vertex(247, 143);
    vertex(252, 162);
    vertex(254, 176);
    endShape();
    
    fill(0, 0, 0);
    beginShape();
    vertex(259, 86);
    vertex(260, 88);
    vertex(261, 87);
    vertex(261, 90);
    vertex(253, 92);
    vertex(243, 87);
    vertex(252, 86);
    endShape();
    
    popMatrix();
    
    //} Head
    
    //{
    
    pushMatrix();
    translate(41, 106);
    
    
    fill(82, 82, 255);
    beginShape();
    vertex(307, 202);
    vertex(300, 190);
    vertex(289, 167);
    vertex(285, 150);
    vertex(277, 119);
    vertex(275, 98);
    vertex(272, 73);
    vertex(266, 58);
    vertex(237, 52);
    vertex(222, 51);
    vertex(215, 59);
    vertex(214, 70);
    vertex(214, 72);
    vertex(213, 87);
    vertex(206, 104);
    vertex(202, 117);
    vertex(197, 137);
    vertex(196, 152);
    vertex(196, 177);
    vertex(199, 202);
    vertex(207, 221);
    vertex(215, 235);
    vertex(248, 253);
    vertex(305, 254);
    vertex(278, 251);
    vertex(294, 247);
    vertex(302, 236);
    vertex(307, 202);
    endShape();
    
    translate(-41, -106);
    fill(176, 231, 255);
    beginShape();
    vertex(323, 363);
    vertex(329, 349);
    vertex(331, 337);
    vertex(323, 314);
    vertex(315, 296);
    vertex(302, 280);
    vertex(296, 267);
    vertex(291, 241);
    vertex(286, 217);
    vertex(282, 195);
    vertex(279, 172);
    vertex(276, 156);
    vertex(262, 157);
    vertex(255, 164);
    vertex(252, 194);
    vertex(241, 226);
    vertex(237, 242);
    vertex(237, 268);
    vertex(237, 293);
    vertex(241, 313);
    vertex(251, 333);
    vertex(255, 341);
    vertex(269, 349);
    vertex(288, 359);
    vertex(304, 361);
    vertex(323, 362);
    endShape();
    
    popMatrix();
    
    //} Body
    
    popMatrix();
    
    
};// Based off of the aqualine avatar

//    x    y   size   text (true or false)
logo(525, 108, 0.18, true);// Top Left logo
//}lOGO



/****** MAIN DETAILS OF CARr ******/
//{
beginShape();
fill(50, 189, 0);
vertex(169, 125);
vertex(258, 118);
vertex(358, 118);
vertex(411, 122);
vertex(436, 127);
vertex(488, 203);
vertex(491, 183);
vertex(499, 175);
vertex(533, 183);
vertex(543, 198);
vertex(538, 212);
vertex(498, 215);
vertex(511, 225);
vertex(530, 238);
vertex(554, 282);
vertex(560, 371);
vertex(558, 471);
vertex(555, 481);
vertex(544, 503);
vertex(481, 503);
vertex(491, 471);
vertex(123, 467);
vertex(126, 500);
vertex(48, 497);
vertex(39, 446);
vertex(38, 301);
vertex(48, 262);
vertex(76, 227);
vertex(98, 218);
vertex(99, 210);
vertex(73, 211);
vertex(63, 201);
vertex(63, 191);
vertex(74, 177);
vertex(104, 176);
vertex(106, 200);
vertex(113, 205);
vertex(163, 127);
vertex(170, 125);
endShape();
//}Outline of Car
//{
beginShape();
fill(0, 0, 0);
vertex(163, 131);
vertex(278, 125);
vertex(423, 131);
vertex(433, 128);
vertex(466, 177);
vertex(481, 205);
vertex(478, 208);
vertex(326, 201);
vertex(111, 207);
vertex(110, 202);
vertex(160, 130);
endShape();
//}Windscreen
//{
strokeWeight(4);
stroke(0, 0, 0);
beginShape();
vertex(164, 273);
vertex(276, 273);
endShape();
beginShape();
vertex(277, 273);
vertex(298, 265);
endShape();
beginShape();
vertex(298, 266);
vertex(322, 273);
endShape();
beginShape();
vertex(323, 272);
vertex(441, 272);
endShape();
//}Lines connecting front Lights
//{
noStroke();
beginShape();
fill(0, 0, 0);
vertex(188, 312);
vertex(408, 311);
vertex(452, 339);
vertex(531, 332);
vertex(532, 328);
vertex(457, 334);
vertex(437, 323);
vertex(522, 312);
vertex(537, 319);
vertex(547, 353);
vertex(551, 391);
vertex(547, 403);
vertex(544, 410);
vertex(538, 403);
vertex(498, 407);
vertex(480, 388);
vertex(506, 384);
vertex(516, 391);
vertex(541, 386);
vertex(519, 384);
vertex(512, 382);
vertex(513, 380);
vertex(542, 376);
vertex(541, 375);
vertex(541, 373);
vertex(508, 376);
vertex(507, 379);
vertex(475, 382);
vertex(456, 366);
vertex(492, 363);
vertex(501, 367);
vertex(538, 362);
vertex(498, 359);
vertex(499, 358);
vertex(535, 353);
vertex(537, 348);
vertex(495, 353);
vertex(490, 357);
vertex(447, 361);
vertex(444, 357);
vertex(151, 356);
vertex(149, 361);
vertex(145, 360);
vertex(143, 358);
vertex(107, 356);
vertex(102, 351);
vertex(59, 347);
vertex(58, 351);
vertex(99, 355);
vertex(96, 360);
vertex(59, 357);
vertex(56, 359);
vertex(59, 362);
vertex(97, 366);
vertex(104, 362);
vertex(141, 365);
vertex(123, 381);
vertex(93, 379);
vertex(87, 374);
vertex(56, 370);
vertex(56, 377);
vertex(81, 377);
vertex(83, 381);
vertex(56, 382);
vertex(55, 386);
vertex(85, 388);
vertex(88, 383);
vertex(117, 386);
vertex(98, 405);
vertex(54, 402);
vertex(52, 407);
vertex(48, 405);
vertex(48, 383);
vertex(52, 350);
vertex(60, 318);
vertex(73, 314);
vertex(160, 319);
vertex(142, 332);
vertex(67, 325);
vertex(66, 332);
vertex(146, 339);
vertex(189, 311);
endShape();
beginShape();
vertex(159, 336);
vertex(219, 338);
vertex(234, 327);
vertex(270, 328);
vertex(280, 343);
vertex(316, 343);
vertex(329, 328);
vertex(321, 317);
vertex(278, 317);
vertex(270, 327);
endShape();
beginShape();
vertex(232, 327);
vertex(227, 314);
endShape();
beginShape();
vertex(232, 327);
vertex(227, 314);
endShape();
beginShape();
vertex(232, 327);
vertex(227, 314);
endShape();
beginShape();
vertex(220, 338);
vertex(224, 353);
vertex(272, 354);
vertex(281, 342);
endShape();
beginShape();
vertex(318, 345);
vertex(332, 355);
vertex(377, 354);
vertex(383, 341);
vertex(364, 328);
vertex(331, 328);
vertex(323, 339);
endShape();
beginShape();
vertex(320, 345);
vertex(332, 355);
vertex(372, 354);
vertex(383, 341);
vertex(365, 328);
vertex(331, 328);
vertex(320, 339);
endShape();
beginShape();
vertex(364, 327);
vertex(370, 312);
endShape();
beginShape();
vertex(318, 345);
vertex(332, 355);
vertex(377, 354);
vertex(383, 341);
vertex(364, 328);
vertex(331, 328);
vertex(323, 339);
endShape();
beginShape();
vertex(318, 345);
vertex(332, 355);
vertex(377, 354);
vertex(383, 341);
vertex(364, 328);
vertex(331, 328);
vertex(323, 339);
endShape();
beginShape();
vertex(318, 345);
vertex(332, 355);
vertex(377, 354);
vertex(383, 341);
vertex(364, 328);
vertex(331, 328);
vertex(323, 339);
endShape();
beginShape();
vertex(365, 328);
vertex(370, 315);
endShape();
beginShape();
vertex(381, 337);
vertex(437, 335);
endShape();
stroke(128, 125, 125);
strokeWeight(2);
ellipse(298,331,15,15);
beginShape();
vertex(159, 336);
vertex(219, 338);
vertex(234, 327);
vertex(270, 328);
vertex(280, 343);
vertex(316, 343);
vertex(329, 328);
vertex(321, 317);
vertex(278, 317);
vertex(270, 327);
endShape();
beginShape();
vertex(232, 327);
vertex(227, 314);
endShape();
beginShape();
vertex(232, 327);
vertex(227, 314);
endShape();
beginShape();
vertex(232, 327);
vertex(227, 314);
endShape();
beginShape();
vertex(220, 338);
vertex(224, 353);
vertex(272, 354);
vertex(281, 342);
endShape();
beginShape();
vertex(318, 345);
vertex(332, 355);
vertex(377, 354);
vertex(383, 341);
vertex(364, 328);
vertex(331, 328);
vertex(323, 339);
endShape();
beginShape();
vertex(320, 345);
vertex(332, 355);
vertex(372, 354);
vertex(383, 341);
vertex(365, 328);
vertex(331, 328);
vertex(320, 339);
endShape();
beginShape();
vertex(364, 327);
vertex(370, 312);
endShape();
beginShape();
vertex(318, 345);
vertex(332, 355);
vertex(377, 354);
vertex(383, 341);
vertex(364, 328);
vertex(331, 328);
vertex(323, 339);
endShape();
beginShape();
vertex(318, 345);
vertex(332,355);
vertex(377, 354);
vertex(383, 341);
vertex(364, 328);
vertex(331, 328);
vertex(323, 339);
endShape();
beginShape();
vertex(318, 345);
vertex(332, 355);
vertex(377, 354);
vertex(383, 341);
vertex(364, 328);
vertex(331, 328);
vertex(323, 339);
endShape();
beginShape();
vertex(365, 328);
vertex(370, 315);
endShape();
beginShape();
vertex(381, 337);
vertex(437, 335);
endShape();
stroke(128, 125, 125);
strokeWeight(2);
ellipse(298,331,15,15);
//}Design under lights/logo
//{
noStroke();
beginShape();
fill(110, 107, 107);
vertex(135, 404);
vertex(165, 381);
vertex(428, 378);
vertex(466, 409);
vertex(140, 409);
endShape();
beginShape();
fill(0, 0, 0);
vertex(207, 383);
vertex(195, 397);
vertex(206, 407);
vertex(391, 408);
vertex(407, 395);
vertex(391, 379);
vertex(208, 379);
endShape();
beginShape();
fill(181, 174, 174);
rect(257,379,83,28);
endShape();
beginShape();
fill(0, 0, 0);
vertex(53, 415);
vertex(98, 420);
vertex(159, 368);
vertex(434, 368);
vertex(491, 419);
vertex(545, 418);
vertex(552, 432);
vertex(546, 443);
vertex(491, 443);
vertex(432, 380);
vertex(168, 379);
vertex(106, 444);
vertex(55, 440);
vertex(47, 427);
vertex(53, 415);
endShape();
beginShape();
vertex(393, 404);
vertex(394, 436);
vertex(475, 434);
vertex(463, 409);
vertex(394, 409);
endShape();
beginShape();
vertex(385, 435);
vertex(384, 437);
vertex(305, 436);
vertex(303, 409);
vertex(385, 409);
endShape();
beginShape();
vertex(293, 409);
vertex(217, 407);
vertex(217, 436);
vertex(294, 436);
vertex(292, 412);
endShape();
beginShape();
vertex(203, 411);
vertex(203, 437);
vertex(125, 433);
vertex(139, 409);
vertex(203, 413);
endShape();
//}Number plate area  
//{
beginShape();
vertex(290, 283);
vertex(299, 294);
vertex(309, 283);
vertex(299, 278);
vertex(291, 282);
endShape();
//}Logo

/****** LEFT OF THE CAR ******/
//{
beginShape();
fill(0, 0, 0);
vertex(66, 252);
vertex(74, 253);
vertex(165, 272);
vertex(146, 289);
vertex(75, 290);
vertex(65, 286);
vertex(59, 276);
vertex(58, 264);
vertex(62, 256);
endShape();
//}Left light
//{
beginShape();
fill(255, 255, 255);
vertex(68, 260);
vertex(70, 277);
vertex(64, 278);
vertex(65, 285);
vertex(72, 281);
vertex(139, 288);
vertex(145, 287);
vertex(145, 284);
vertex(120, 280);
vertex(118, 276);
vertex(116, 270);
vertex(69, 261);
endShape();
//}Left light detail
//{
beginShape();
fill(0, 0, 0);
vertex(103, 196);
vertex(98, 199);
vertex(63, 197);
vertex(68, 211);
vertex(97, 210);
vertex(99, 207);
vertex(103, 209);
vertex(108, 202);
vertex(104, 198);
vertex(105, 197);
endShape();
//}Left rearview mirror detail
//{
beginShape();
vertex(124, 464);
vertex(41, 467);
vertex(49, 501);
vertex(118, 501);
vertex(124, 500);
endShape();
//}Left tire
//{
stroke(117, 122, 117);
strokeWeight(4);
line(94, 499, 89, 467);
stroke(117, 122, 117);
strokeWeight(4);
line(75, 499, 70, 468);
stroke(117, 122, 117);
strokeWeight(4);
line(60, 499, 54, 469);
stroke(117, 122, 117);
strokeWeight(4);
line(115, 499, 110, 466);
//}Left tire detail


/****** RIGHT OF THE CAR ******/
//{right light
beginShape();
noStroke();
fill(0, 0, 0);
vertex(437, 274);
vertex(453, 291);
vertex(530, 287);
vertex(542, 274);
vertex(542, 263);
vertex(536, 257);
vertex(531, 253);
vertex(434, 272);
endShape();
//}Right Light
//{
beginShape();
fill(255, 255, 255);
vertex(455, 284);
vertex(478, 282);
vertex(478, 272);
vertex(519, 264);
vertex(529, 261);
vertex(529, 270);
vertex(527, 275);
vertex(531, 284);
vertex(457, 291);
vertex(454, 288);
vertex(457, 284);
endShape();
//}Right light detail
//{
beginShape();
fill(0, 0, 0);
vertex(492, 201);
vertex(532, 198);
vertex(536, 194);
vertex(541, 194);
vertex(538, 207);
vertex(533, 212);
vertex(495, 214);
vertex(490, 209);
vertex(487, 202);
endShape();
//}Right rearview mirror detail
//{
beginShape();
vertex(494, 464);
vertex(480, 503);
vertex(544, 502);
vertex(559, 469);
vertex(494, 468);
endShape();
//}Right tire
//{
stroke(117, 122, 117);
strokeWeight(4);
line(525, 500, 534, 467);

stroke(117, 122, 117);
strokeWeight(4);
line(541, 500, 551, 469);

stroke(117, 122, 117);
strokeWeight(4);
line(509, 502, 521, 470);

stroke(117, 122, 117);
strokeWeight(4);
line(495, 502, 508, 467);
//}Right Tire Detail


/****** THE END ******/
// 1300 LINES OF CODE!!!!

//This prob took me like 2 hrs so i appreciate any suggestions/feedback/votes lol
