
//Starflight :DD 
//He's one of my favorites
//Please do not mention the talons
//I PROMISE I'll make something other than WoF this month lol

{
background(176, 206, 216);

strokeWeight(1.5);
stroke(0, 0, 0);

var starflight = function() {
    
{ 
//background stuff
  noStroke();
  fill(5, 31, 32);
  rect(0,-48,512,100);
  
  fill(11, 43, 38);
  rect(154,72,512,100);
  
  fill(22, 56, 50);
  rect(0,192,512,100);
  
  fill(35, 83, 71);
  rect(154,312,512,100);
  
  fill(142, 182, 155);
  rect(0,440,512,100);
  
  noFill();
  stroke(0, 0, 0);

{
var eye = function() {
fill(255, 254, 224);
beginShape();
vertex(4, 84);
vertex(20, 68);
vertex(29, 63);
vertex(41, 66);
vertex(52, 78);
vertex(56, 82);
vertex(50, 84);
vertex(43, 88);
vertex(38, 92);
vertex(32, 94);
vertex(23, 93);
vertex(16, 89);
vertex(5, 84);
endShape();

fill(156, 235, 255);
quad(29, 70, 34, 78, 30, 87, 25, 78);
  
};

pushMatrix();
translate(451,-145);
scale(2);
eye();
popMatrix();  

pushMatrix();
translate(-26,344);
scale(2);
eye();
popMatrix();  

pushMatrix();
rotate(-6);
translate(-26,-90);
scale(1.08);
eye();
popMatrix();  

pushMatrix();
rotate(21);
translate(611,-247);
scale(1.08);
eye();
popMatrix();  

pushMatrix();
rotate(18);
translate(603,238);
scale(1.08);
eye();
popMatrix();  

pushMatrix();
rotate(5);
translate(395,11);
scale(0.75);
eye();
popMatrix();  

pushMatrix();
rotate(-15);
translate(108,73);
scale(0.75);
eye();
popMatrix();  

pushMatrix();
rotate(15);
translate(432,73);
scale(0.75);
eye();
popMatrix();  

pushMatrix();
rotate(25);
translate(200,-252);
scale(2.38);
eye();
popMatrix();  

}


  
   }//background stuff
    
{   
//tail
stroke(0, 0, 0);
noFill();
fill(62, 61, 75);
beginShape();
vertex(403, 476);
vertex(428, 497);
vertex(440, 503);
vertex(464, 508);
vertex(586, 515);
vertex(608, 521);
vertex(627, 537);
vertex(633, 553);
vertex(627, 577);
vertex(537, 577);
vertex(526, 573);
vertex(525, 566);
vertex(531, 558);
vertex(551, 552);
vertex(575, 538);
vertex(552, 551);
vertex(531, 558);
vertex(525, 567);
vertex(523, 568);
vertex(404, 565);
endShape();
    
//underbelly

fill(145, 146, 151);
beginShape();
vertex(414, 525);
vertex(429, 534);
vertex(476, 545);
vertex(497, 546);
vertex(556, 549);
vertex(544, 553);
vertex(532, 557);
vertex(525, 568);
vertex(387, 565);
endShape();

beginShape();
vertex(525, 568);
vertex(526, 573);
vertex(539, 578);
vertex(627, 577);
vertex(633, 552);
vertex(606, 549);
vertex(590, 552);
vertex(569, 558);
vertex(540, 569);
vertex(528, 569);
endShape();

//
noFill();
beginShape();
vertex(430, 533);
vertex(420, 548);
vertex(421, 556);
vertex(426, 565);
endShape();
//
beginShape();
vertex(457, 541);
vertex(451, 548);
vertex(448, 559);
vertex(448, 566);
endShape();
//
beginShape();
vertex(487, 546);
vertex(478, 552);
vertex(476, 559);
vertex(478, 566);
endShape();
//
beginShape();
vertex(517, 548);
vertex(506, 557);
vertex(507, 568);
endShape();
//
beginShape();
vertex(606, 549);
vertex(610, 557);
vertex(606, 568);
vertex(599, 576);
endShape();
//
beginShape();
vertex(570, 558);
vertex(571, 563);
vertex(565, 577);
endShape();


noStroke();
fill(0, 0, 0,50);
quad(467, 532, 530, 568, 402, 564, 330, 399);






}//tail

strokeWeight(1.5);
{
//right wing

noStroke();
fill(31, 29, 46);

rect(22,203,59,242);
rect(56,270,59,242);
rect(114,304,77,242);
rect(66,304,80,226);
rect(12,211,71,217);
rect(29,253,71,206);
rect(38,271,71,206);
rect(50,284,71,206);
rect(91,333,93,206);

fill(255, 255, 255);
ellipse(38,401,3,3);
ellipse(48,335,3,3);
ellipse(96,442,3,3);
ellipse(91,374,3,3);
ellipse(19,304,3,3);
ellipse(70,499,3,3);
ellipse(43,451,2,2);
ellipse(78,412,2,2);
ellipse(122,412,2,2);
ellipse(101,379,2,2);




stroke(0, 0, 0);
noFill();
fill(62, 61, 75);
beginShape();
vertex(115, 282);
vertex(64, 160);
vertex(50, 149);
vertex(36, 149);
vertex(19, 162);
vertex(12, 181);
vertex(3, 411);
vertex(68, 532);
vertex(131, 552);
vertex(179, 557);
vertex(77, 526);
vertex(19, 422);
vertex(21, 410);
vertex(13, 399);
vertex(23, 209);
vertex(28, 204);
vertex(32, 204);
vertex(34, 391);
vertex(102, 511);
vertex(177, 545);
vertex(183, 536);
vertex(110, 505);
vertex(48, 398);
vertex(51, 388);
vertex(44, 377);
vertex(43, 210);
vertex(47, 204);
vertex(51, 204);
vertex(67, 384);
vertex(133, 475);
vertex(124, 449);
vertex(85, 393);
vertex(85, 382);
vertex(77, 375);
vertex(62, 208);
vertex(103, 371);
vertex(118, 389);
vertex(136, 277);
endShape();
    
}//right wing
    
{
var hindleftleg = function() {
fill(62, 61, 75);
beginShape();
vertex(193, 455);
vertex(132, 431);
vertex(119, 437);
vertex(106, 454);
vertex(102, 471);
vertex(111, 493);
vertex(174, 541);
vertex(171, 546);
vertex(163, 551);
vertex(124, 551);
vertex(108, 570);
vertex(199, 571);
vertex(222, 551);
vertex(222, 536);
vertex(213, 527);
vertex(209, 519);
vertex(205, 497);
vertex(199, 489);
vertex(158, 475);
vertex(199, 489);
vertex(205, 496);
vertex(208, 516);
vertex(213, 526);
vertex(222, 537);
vertex(222, 550);
vertex(211, 561);
vertex(232, 569);
vertex(295, 541);
endShape();

fill(0, 0, 0,50);
beginShape();
vertex(193, 455);
vertex(132, 431);
vertex(119, 437);
vertex(106, 454);
vertex(102, 471);
vertex(111, 493);
vertex(174, 541);
vertex(171, 546);
vertex(163, 551);
vertex(124, 551);
vertex(108, 570);
vertex(199, 571);
vertex(222, 551);
vertex(222, 536);
vertex(213, 527);
vertex(209, 519);
vertex(205, 497);
vertex(199, 489);
vertex(158, 475);
vertex(199, 489);
vertex(205, 496);
vertex(208, 516);
vertex(213, 526);
vertex(222, 537);
vertex(222, 550);
vertex(211, 561);
vertex(232, 569);
vertex(295, 541);
endShape();


};

pushMatrix();
translate(16,9);
scale(0.97);
hindleftleg();
popMatrix();

}//hind left leg

{
var leftleg = function() {
fill(62, 61, 75);
beginShape();
vertex(166, 434);
vertex(180, 442);
vertex(171, 444);
vertex(166, 444);
vertex(182, 454);
vertex(179, 469);
vertex(183, 503);
vertex(174, 546);
vertex(156, 548);
vertex(152, 565);
vertex(209, 565);
vertex(229, 445);
endShape();

fill(0, 0, 0,50);
beginShape();
vertex(166, 434);
vertex(180, 442);
vertex(171, 444);
vertex(166, 444);
vertex(182, 454);
vertex(179, 469);
vertex(183, 503);
vertex(174, 546);
vertex(156, 548);
vertex(152, 565);
vertex(209, 565);
vertex(229, 445);
endShape();


};

pushMatrix();
translate(17,1);
leftleg();
popMatrix();
}//left leg

{
var spine = function() {
//spines
noFill();
fill(57, 74, 102);
beginShape();
vertex(189, 143);
vertex(146, 104);
vertex(135, 100);
vertex(124, 100);
vertex(139, 115);
vertex(145, 125);
vertex(149, 141);
vertex(148, 161);
endShape();

};


spine();

pushMatrix();
rotate(-21);
translate(-98,67);
spine();
popMatrix();

pushMatrix();
rotate(-21);
translate(-113,107);
spine();
popMatrix();

}//spines

{
//body
fill(62, 61, 75);
beginShape();
vertex(244, 297);
vertex(226, 285);
vertex(219, 268);
vertex(217, 249);
vertex(233, 237);
vertex(254, 237);
vertex(299, 246);
vertex(223, 135);
vertex(182, 137);
vertex(136, 165);
vertex(114, 199);
vertex(100, 231);
vertex(101, 273);
vertex(107, 304);
vertex(117, 346);
vertex(114, 364);
vertex(115, 382);
vertex(122, 407);
vertex(140, 426);
vertex(183, 451);
vertex(238, 476);
vertex(249, 498);
vertex(248, 522);
vertex(240, 564);
vertex(388, 564);
vertex(426, 396);
vertex(244, 297);
endShape();

fill(145, 146, 151);
beginShape();
vertex(200, 301);
vertex(200, 280);
vertex(206, 267);
vertex(217, 249);
vertex(233, 237);
vertex(254, 237);
vertex(307, 247);
vertex(230, 199);
vertex(185, 212);
vertex(161, 224);
vertex(140, 244);
vertex(126, 287);
vertex(121, 330);
vertex(120, 341);
vertex(117, 346);
vertex(114, 364);
vertex(115, 382);
vertex(122, 407);
vertex(140, 426);
vertex(183, 451);
vertex(238, 479);
vertex(249, 498);
vertex(248, 526);
vertex(240, 563);
vertex(331, 564);
vertex(342, 503);
vertex(311, 451);
vertex(294, 438);
vertex(275, 425);
vertex(254, 407);
vertex(235, 377);
vertex(208, 350);
vertex(200, 332);
vertex(200, 302);
endShape();

noFill();
beginShape();
vertex(204, 207);
vertex(206, 231);
vertex(215, 252);
endShape();

beginShape();
vertex(166, 221);
vertex(167, 259);
vertex(178, 272);
vertex(199, 280);
endShape();

beginShape();
vertex(127, 287);
vertex(157, 316);
vertex(172, 322);
vertex(191, 319);
vertex(200, 312);
endShape();

beginShape();
vertex(121, 340);
vertex(157, 367);
vertex(165, 367);
vertex(175, 366);
vertex(187, 363);
vertex(208, 350);
endShape();

beginShape();
vertex(130, 414);
vertex(145, 422);
vertex(165, 425);
vertex(175, 423);
vertex(187, 420);
vertex(208, 404);
vertex(228, 381);
endShape();

beginShape();
vertex(187, 452);
vertex(209, 453);
vertex(232, 446);
vertex(243, 438);
vertex(257, 426);
endShape();

beginShape();
vertex(266, 511);
vertex(291, 511);
vertex(310, 503);
vertex(320, 486);
endShape();



noStroke();
fill(0, 0, 0,50);
quad(338, 563, 328, 467, 256, 398, 262, 562);








}//body

stroke(0, 0, 0);
{
var righthindleg = function() {
//right hind leg
fill(62, 61, 75);
beginShape();
vertex(386, 468);
vertex(402, 522);
vertex(391, 559);
vertex(389, 562);
vertex(364, 562);
vertex(325, 499);
endShape();

fill(62, 61, 75);
beginShape();
vertex(312, 443);
vertex(333, 423);
vertex(347, 419);
vertex(368, 427);
vertex(379, 441);
vertex(384, 452);
vertex(391, 477);
vertex(388, 490);
vertex(378, 509);
vertex(367, 544);
vertex(367, 544);
vertex(367, 548);
vertex(370, 553);
vertex(373, 556);
vertex(376, 567);
vertex(306, 566);
vertex(314, 546);
vertex(323, 544);
vertex(326, 526);
vertex(321, 512);
vertex(312, 501);
vertex(306, 483);
vertex(305, 469);
vertex(312, 444);
endShape();
};

pushMatrix();
scale(1.05);
translate(-7,-22);
righthindleg();
popMatrix();
}//right hind leg

{
var rightleg = function() {
//right leg
fill(62, 61, 75);
beginShape();
vertex(247, 304);
vertex(241, 292);
vertex(222, 290);
vertex(200, 309);
vertex(190, 384);
vertex(193, 399);
vertex(222, 439);
vertex(232, 439);
vertex(232, 439);
vertex(221, 439);
vertex(210, 453);
vertex(206, 463);
vertex(204, 481);
vertex(191, 540);
vertex(188, 544);
vertex(185, 546);
vertex(173, 546);
vertex(166, 566);
vertex(245, 566);
vertex(244, 551);
vertex(229, 547);
vertex(270, 441);
vertex(265, 433);
vertex(260, 413);
vertex(260, 387);
vertex(267, 363);
endShape();
};

pushMatrix();
translate(34,3);
rightleg();
popMatrix();
}//right leg

{
fill(31, 29, 46);
beginShape();
vertex(346, 361);
vertex(404, 396);
vertex(416, 408);
vertex(417, 423);
vertex(410, 448);
vertex(402, 474);
vertex(402, 482);
vertex(403, 480);
vertex(406, 495);
vertex(435, 468);
vertex(446, 462);
vertex(446, 462);
vertex(461, 457);
vertex(483, 454);
vertex(521, 459);
vertex(536, 467);
vertex(563, 502);
vertex(577, 167);
vertex(494, 137);
vertex(474, 365);
vertex(358, 350);
endShape();

fill(36, 33, 54);
beginShape();
vertex(659, 500);
vertex(646, 474);
vertex(629, 459);
vertex(609, 449);
vertex(582, 472);
vertex(564, 505);
vertex(568, 341);
vertex(563, 203);
vertex(511, 127);
vertex(561, 135);
vertex(670, 280);
vertex(674, 487);
endShape();

//right wing
stroke(0, 0, 0);
fill(62, 61, 75);
beginShape();
vertex(267, 294);
vertex(283, 278);
vertex(307, 285);
vertex(319, 301);
vertex(440, 335);
vertex(453, 351);
vertex(453, 357);
vertex(453, 352);
vertex(439, 334);
vertex(437, 321);
vertex(441, 303);
vertex(448, 284);
vertex(479, 146);
vertex(474, 105);
vertex(480, 90);
vertex(488, 88);
vertex(497, 91);
vertex(505, 98);
vertex(554, 124);
vertex(673, 275);
vertex(683, 461);
vertex(668, 519);
vertex(648, 535);
vertex(651, 525);
vertex(646, 512);
vertex(656, 501);
vertex(669, 462);
vertex(664, 285);
vertex(553, 139);
vertex(515, 129);
vertex(563, 199);
vertex(573, 348);
vertex(563, 519);
vertex(552, 537);
vertex(553, 521);
vertex(546, 511);
vertex(553, 495);
vertex(561, 357);
vertex(556, 351);
vertex(563, 334);
vertex(556, 208);
vertex(491, 124);
vertex(506, 143);
vertex(486, 383);
vertex(427, 381);
vertex(375, 362);
vertex(309, 358);
endShape();

noStroke();
fill(255, 255, 255);
ellipse(459,417,3,3);
ellipse(531,376,3,3);
ellipse(523,371,3,3);
ellipse(533,368,3,3);
ellipse(552,287,3,3);
ellipse(532,209,3,3);
ellipse(547,450,3,3);
ellipse(504,415,3,3);
ellipse(404,385,3,3);
ellipse(474,429,2,2);
ellipse(548,387,2,2);
ellipse(508,280,2,2);
ellipse(531,215,2,2);
ellipse(514,162,2,2);
ellipse(536,321,2,2);




}//right wing

{
var head = function() {
//horns
noFill();
fill(66, 81, 110);
stroke(0, 0, 0);
beginShape();
vertex(199, 142);
vertex(132, 86);
vertex(115, 62);
vertex(128, 113);
vertex(193, 178);
endShape();

beginShape();
vertex(166, 149);
vertex(92, 93);
vertex(74, 71);
vertex(88, 122);
vertex(148, 178);
endShape();

//ear
fill(62, 61, 75);
beginShape();
vertex(161, 201);
vertex(145, 199);
vertex(128, 204);
vertex(117, 207);
vertex(82, 212);
vertex(137, 229);
vertex(163, 224);
endShape();

//head shape
fill(62, 61, 75);

beginShape();
vertex(205, 141);
vertex(280, 189);
vertex(282, 196);
vertex(280, 204);
vertex(269, 210);
vertex(314, 274);
vertex(315, 292);
vertex(310, 309);
vertex(301, 317);
vertex(301, 317);
vertex(286, 323);
vertex(272, 301);
vertex(259, 301);
vertex(235, 276);
vertex(230, 276);
vertex(235, 276);
vertex(258, 301);
vertex(272, 301);
vertex(285, 321);
vertex(273, 324);
vertex(258, 324);
vertex(216, 284);
vertex(153, 244);
vertex(150, 235);
vertex(152, 227);
vertex(163, 201);
vertex(146, 177);
vertex(153, 150);
vertex(169, 148);
vertex(241, 187);
vertex(245, 200);
vertex(245, 205);
vertex(242, 213);
vertex(244, 206);
vertex(245, 200);
vertex(241, 188);
vertex(177, 153);
vertex(179, 143);
vertex(193, 138);
vertex(204, 141);
endShape();

//crest
noFill();
fill(27, 25, 39);
beginShape();
vertex(264, 301);
vertex(260, 293);
vertex(272, 286);
vertex(266, 272);
vertex(276, 269);
vertex(282, 279);
vertex(276, 269);
vertex(271, 270);
vertex(224, 201);
vertex(167, 176);
vertex(151, 163);
vertex(153, 151);
vertex(169, 149);
vertex(241, 188);
vertex(245, 204);
vertex(267, 206);
vertex(251, 184);
vertex(177, 151);
vertex(179, 143);
vertex(194, 138);
vertex(206, 142);
vertex(279, 189);
vertex(290, 239);
vertex(314, 275);
vertex(315, 292);
vertex(310, 310);
vertex(302, 317);
vertex(287, 323);
vertex(273, 302);
vertex(264, 301);
endShape();

beginShape();
vertex(241, 188);
vertex(245, 204);
vertex(267, 206);
vertex(251, 184);
vertex(177, 151);
endShape();

fill(0, 0, 0);
beginShape();
vertex(275, 276);
vertex(273, 281);
vertex(280, 293);
vertex(276, 276);
endShape();

noFill();
beginShape();
vertex(295, 247);
vertex(282, 240);
vertex(260, 251);
endShape();

beginShape();
vertex(301, 257);
vertex(291, 255);
vertex(271, 266);
endShape();

beginShape();
vertex(177, 154);
vertex(170, 165);
vertex(171, 176);
endShape();

beginShape();
vertex(203, 167);
vertex(193, 173);
vertex(191, 184);
endShape();

beginShape();
vertex(225, 180);
vertex(215, 183);
vertex(206, 197);
endShape();

beginShape();
vertex(209, 145);
vertex(198, 151);
vertex(197, 159);
endShape();

beginShape();
vertex(230, 159);
vertex(221, 164);
vertex(220, 168);
endShape();

beginShape();
vertex(254, 173);
vertex(246, 175);
vertex(244, 179);
endShape();

beginShape();
vertex(270, 183);
vertex(263, 188);
vertex(261, 195);
endShape();

//blindfold
fill(240, 240, 189);
beginShape();
vertex(286, 196);
vertex(287, 214);
vertex(292, 216);
vertex(291, 233);
vertex(293, 243);
vertex(286, 239);
vertex(279, 234);
vertex(274, 232);
vertex(251, 236);
vertex(227, 234);
vertex(212, 231);
vertex(173, 215);
vertex(153, 200);
vertex(156, 193);
vertex(150, 185);
vertex(176, 193);
vertex(202, 194);
vertex(262, 201);
vertex(285, 196);
endShape();

noFill();
beginShape();
vertex(287, 214);
vertex(274, 212);
vertex(244, 218);
vertex(225, 216);
vertex(206, 213);
vertex(180, 204);
vertex(156, 194);
endShape();
};

pushMatrix();
translate(128,29);
scale(0.72);
head();
popMatrix();

}//head

};

pushMatrix();
translate(27,45);
scale(0.82);
starflight();
popMatrix();
}//code
