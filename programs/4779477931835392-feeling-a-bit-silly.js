//currently working on
//work in progress
//hoping to release a finished thing by october with a background and more shading


background(150);

pushMatrix();

//scale(2, 2);
scale(0.65, 0.65);
//translate(-370, -206);
translate(-65, 23);

strokeWeight(1);
stroke(0);

//left arm
//{
fill(30, 27, 22);

beginShape();
vertex(519, 292);
bezierVertex(519, 292, 519, 292, 570, 276);
bezierVertex(570, 276, 570, 276, 608, 357);
bezierVertex(608, 357, 608, 357, 596, 390);
bezierVertex(596, 390, 596, 390, 609, 429);
bezierVertex(609, 429, 609, 429, 581, 455);
bezierVertex(581, 455, 581, 455, 552, 451);
endShape();

beginShape();
vertex(576, 455);
bezierVertex(577, 455, 583, 503, 583, 503);
bezierVertex(603, 531, 611, 550, 611, 550);
bezierVertex(616, 592, 612, 610, 612, 610);
bezierVertex(609, 617, 583, 621, 583, 621);
vertex(550, 621);
bezierVertex(550, 621, 550, 621, 550, 564);
bezierVertex(552, 525, 543, 501, 543, 501);
vertex(543, 450);
vertex(576, 454);
endShape();

fill(215, 211, 208);

beginShape();
vertex(612, 610);
bezierVertex(619, 627, 630, 671, 630, 671);
vertex(580, 671);
vertex(582, 621);
bezierVertex(609, 617, 612, 610, 612, 610);
endShape();

noFill();

line(587, 513, 558, 538);
line(597, 528, 572, 556);

bezier(590, 435, 590, 435, 586, 444, 569, 447);
//}

//legs
//{
fill(163, 153, 143);

beginShape();
vertex(485, 900);
bezierVertex(510, 837, 533, 858, 533, 858);
vertex(533, 650);
vertex(390, 650);
vertex(255, 900);
endShape();

fill(195, 183, 173);

beginShape();
vertex(491, 670);
vertex(491, 741);
bezierVertex(484, 790, 473, 809, 473, 809);
bezierVertex(390, 771, 351, 786, 351, 786);
bezierVertex(348, 786, 354, 752, 354, 752);
vertex(354, 670);
endShape();

fill(0);

beginShape();
vertex(473, 809);
bezierVertex(390, 771, 351, 786, 351, 786);
bezierVertex(351, 800, 348, 820, 348, 820);
bezierVertex(390, 806, 467, 841, 467, 841);
bezierVertex(468, 841, 473, 809, 473, 809);
endShape();

fill(68, 44, 32);
noStroke();

beginShape();
vertex(348, 820);
bezierVertex(390, 806, 467, 841, 467, 841);
bezierVertex(466, 860, 449, 900, 449, 900);
vertex(340, 900);
bezierVertex(346, 860, 348, 820, 348, 820);
endShape();

fill(168, 153, 139);

beginShape();
vertex(350, 783);
bezierVertex(350, 783, 352, 783, 400, 700);

bezierVertex(390, 710, 403, 713, 427, 710);
bezierVertex(427, 710, 425, 720, 428, 722);
bezierVertex(428, 722, 428, 728, 480, 710);

vertex(490, 650);
vertex(400, 650);
bezierVertex(348, 786, 354, 752, 354, 752);
endShape();

stroke(0);
noFill();

bezier(340, 900, 346, 860, 348, 820, 348, 820);
bezier(467, 841, 466, 860, 449, 900, 449, 900);

bezier(300, 900, 309, 872, 319, 850, 319, 850);

bezier(477, 900, 492, 830, 495, 789, 495, 789);

bezier(488, 754, 500, 764, 511, 781, 511, 781);

line(515, 816, 521, 827);
//}

//dress
//{
fill(30, 27, 22);
noStroke();

beginShape();
vertex(405, 495);
vertex(408, 500);
bezierVertex(407, 520, 404, 530, 404, 530);
bezierVertex(412, 536, 411, 540, 411, 540);
bezierVertex(409, 560, 409, 580, 409, 580);
vertex(396, 597);
bezierVertex(381, 620, 377, 634, 377, 634);
bezierVertex(309, 720, 244, 867, 244, 867);
bezierVertex(233, 880, 221, 900, 221, 900);
vertex(272, 900);
bezierVertex(284, 860, 321, 810, 321, 810);
bezierVertex(381, 710, 409, 678, 409, 678);
bezierVertex(442 - 20, 690, 442 - 20, 690, 484 - 20, 682);
bezierVertex(488 - 20, 700, 503 - 20, 742, 503 - 20, 742);
bezierVertex(523 - 20, 800, 543 - 20, 900, 543 - 20, 900);
vertex(839, 900);
vertex(612, 661);
endShape();

beginShape();
vertex(405, 495);
bezierVertex(552, 470, 543, 497, 543, 497);
bezierVertex(541, 520, 542, 543, 542, 543);
bezierVertex(547, 550, 544, 558, 544, 558);
bezierVertex(546, 558, 548, 562, 548, 562);
bezierVertex(565, 602, 612, 661, 612, 662);
endShape();

bezier(405, 496, 565, 602, 612, 661, 612, 662);

stroke(0);

beginShape();
vertex(553, 619);
bezierVertex(566, 630, 571, 638, 571, 638);
bezierVertex(640, 680, 675, 690, 675, 690);
bezierVertex(790, 721, 890, 771, 890, 771);
bezierVertex(886, 790, 879, 830, 879, 830);
bezierVertex(853, 880, 839, 900, 839, 900);
endShape();

pushMatrix();

translate(-10, 10);

beginShape();
vertex(423, 587);
bezierVertex(423, 587, 408, 685, 408, 685);
bezierVertex(408, 685, 408, 685, 443, 681);
endShape();

beginShape();
vertex(443, 610);
bezierVertex(443, 610, 443, 610, 442, 690);
bezierVertex(442, 690, 442, 690, 479, 682);
endShape();

popMatrix();

beginShape();
vertex(553, 449);
bezierVertex(552, 470, 543, 497, 543, 497);
bezierVertex(470, 480, 405, 495, 405, 495);
bezierVertex(388, 457, 380, 422, 380, 422);
vertex(390, 410);
vertex(490, 410);
endShape();

beginShape();
vertex(385, 269);
bezierVertex(385, 269, 385, 269, 407, 260);
bezierVertex(407, 260, 407, 260, 418, 248);
bezierVertex(418, 248, 418, 248, 433, 215);
vertex(480, 247);
vertex(481, 262);
bezierVertex(486, 270, 491, 278, 491, 278);
bezierVertex(505, 279, 519, 291, 519, 291);
bezierVertex(541, 310, 539, 327, 539, 327);
vertex(550, 345);
vertex(550, 345);
bezierVertex(577, 374, 584, 432, 553, 449);
bezierVertex(534, 443, 509, 425, 509, 425);
bezierVertex(492, 431, 456, 431, 456, 431);
bezierVertex(434, 434, 405, 422, 405, 422);
bezierVertex(397, 419, 390, 410, 390, 410);
endShape();

bezier(438, 421, 455, 418, 461, 408, 461, 408);
bezier(401, 317, 401, 317, 418, 300, 420, 270);
bezier(413, 297, 413, 297, 470, 284, 513, 295);
bezier(393, 427, 393, 427, 409, 470, 412, 493);
bezier(465, 590, 500, 670, 562, 713, 562, 713);
bezier(450, 562, 480, 587, 520, 613, 520, 613);
bezier(500, 563, 520, 578, 538, 598, 538, 598);
bezier(520, 593, 535, 615, 561, 629, 561, 629);
bezier(540, 603, 575, 628, 601, 654, 601, 654);
bezier(705, 756, 750, 855, 776, 900, 776, 900);
bezier(420, 540, 435, 532, 450, 528, 450, 528);
bezier(452, 526, 464, 522, 493, 521, 493, 521);
bezier(530, 499, 532, 518, 531, 532, 531, 532);

beginShape();
vertex(573, 648);
bezierVertex(624, 710, 647, 751, 647, 751);
bezierVertex(678, 861, 710, 900, 710, 900);
endShape();

noFill();

beginShape();
vertex(405, 495);
vertex(408, 500);
bezierVertex(407, 520, 404, 530, 404, 530);
bezierVertex(412, 536, 411, 540, 411, 540);
bezierVertex(409, 560, 409, 580, 409, 580);
vertex(396, 597);
bezierVertex(381, 620, 377, 634, 377, 634);
bezierVertex(309, 720, 244, 867, 244, 867);
bezierVertex(233, 880, 221, 900, 221, 900);
endShape();

beginShape();
vertex(272, 900);
bezierVertex(284, 860, 321, 810, 321, 810);
bezierVertex(381, 710, 409, 678, 399, 695);
endShape();

pushMatrix();

translate(-20, 0);

beginShape();
vertex(459, 588);
bezierVertex(488, 700, 503, 742, 503, 742);
bezierVertex(523, 800, 543, 900, 543, 900);
endShape();

popMatrix();

beginShape();
vertex(543, 497);
bezierVertex(541, 520, 542, 543, 542, 543);
bezierVertex(547, 550, 544, 558, 544, 558);
bezierVertex(546, 558, 548, 562, 548, 562);
bezierVertex(565, 602, 612, 661, 612, 661);
endShape();

fill(161, 143, 126);
noStroke();

triangle(480, 300, 466, 350, 544, 349);

fill(30, 27, 22);

beginShape();
vertex(482, 309);
bezierVertex(480, 310, 501, 320, 499, 320);
bezierVertex(496, 330, 520, 341, 520, 341);
bezierVertex(509, 339, 484, 342, 484, 342);
bezierVertex(494, 330, 480, 317, 480, 317);
bezierVertex(484, 313, 482, 309, 482, 309);
endShape();

beginShape();
vertex(470, 350);
bezierVertex(480, 348, 482, 350, 482, 350);
bezierVertex(510, 342, 526, 350, 526, 350);
bezierVertex(526, 348, 534, 349, 534, 349);
vertex(534, 355);
endShape();

beginShape();
vertex(470, 350);
bezierVertex(476, 342, 472, 332, 472, 332);
bezierVertex(490, 328, 474, 318, 474, 318);
bezierVertex(484, 310, 480, 300, 480, 300);
vertex(450, 350);
endShape();

beginShape();
vertex(480, 300);
bezierVertex(485, 313, 501, 319, 501, 319);
bezierVertex(496, 332, 522, 333, 522, 333);
bezierVertex(521, 340, 534, 349, 534, 349);
vertex(534, 350);
vertex(546, 350);
vertex(519, 300);
endShape();

stroke(0);
noFill();

beginShape();
vertex(470, 350);
bezierVertex(480, 348, 482, 350, 482, 350);
bezierVertex(510, 342, 526, 350, 526, 350);
bezierVertex(526, 348, 534, 349, 534, 349);
endShape();

beginShape();
vertex(470, 350);
bezierVertex(476, 342, 472, 332, 472, 332);
bezierVertex(490, 328, 474, 318, 474, 318);
bezierVertex(484, 310, 480, 300, 480, 300);
endShape();

beginShape();
vertex(480, 300);
bezierVertex(485, 313, 501, 319, 501, 319);
bezierVertex(496, 332, 522, 333, 522, 333);
bezierVertex(521, 340, 534, 349, 534, 349);
endShape();

fill(161, 143, 126);

beginShape();
vertex(473, 369);
bezierVertex(483, 355, 493, 369, 493, 369);
bezierVertex(510, 359, 530, 372, 530, 372);
bezierVertex(540, 363, 550, 379, 550, 379);
bezierVertex(518, 422, 473, 369, 473, 369);
endShape();

bezier(500, 365, 508, 385, 504, 392, 504, 392);

beginShape();
vertex(495, 330);
bezierVertex(482, 320, 485, 315, 485, 315);
bezierVertex(500, 320, 495, 330, 495, 330);
endShape();

beginShape();
vertex(452, 343);
bezierVertex(442, 328, 431, 341, 431, 341);
bezierVertex(423, 338, 415, 337, 415, 337);
bezierVertex(402, 333, 401, 323, 401, 323);
bezierVertex(419, 310, 430, 327, 430, 327);
bezierVertex(457, 322, 462, 341, 462, 341);
bezierVertex(452, 345, 452, 343, 452, 343);
endShape();

beginShape();
vertex(446, 315);
bezierVertex(449, 323, 475, 330, 458, 313);
bezierVertex(472, 299, 450, 302, 450, 302);
bezierVertex(404, 312, 446, 315, 446, 315);
endShape();

beginShape();
vertex(511, 315);
bezierVertex(511, 315, 513, 334, 518, 317);
bezierVertex(540, 321, 518, 309, 513, 309);
bezierVertex(513, 309, 495, 302, 495, 302);
bezierVertex(495, 305, 505, 311, 505, 311);
bezierVertex(505, 311, 505, 311, 511, 315);
endShape();

beginShape();
vertex(539, 330);
bezierVertex(533, 330, 539, 329, 532, 331);
bezierVertex(529, 341, 533, 344, 543, 344);
bezierVertex(539, 344, 546, 344, 547, 342);
endShape();
//}

//face
//{
fill(168, 153, 140);

beginShape();
vertex(573, 212);
bezierVertex(574, 220, 579, 230, 579, 230);
vertex(560, 230);
bezierVertex(556, 235, 555, 243, 555, 243);
bezierVertex(542, 253, 533, 265, 533, 265);
//bezierVertex(515, 265, 512, 261, 512, 261);
bezierVertex(508, 261, 502, 250, 502, 250);
vertex(502, 200);
endShape();

beginShape();
vertex(480, 248);
bezierVertex(453, 243, 433, 215, 433, 215);
vertex(433, 185);
vertex(495, 185);
endShape();

noStroke();
fill(138, 92, 95, 150);

beginShape();
vertex(555, 243);
vertex(532, 241);
vertex(544, 252);
endShape();

fill(225, 215, 205);

beginShape();
vertex(573, 212);
bezierVertex(574, 220, 579, 230, 579, 230);
vertex(560, 230);
endShape();

stroke(0);
fill(0);

beginShape();
vertex(584, 205);
bezierVertex(584, 205, 584, 205, 575, 216);
bezierVertex(575, 205, 575, 216, 526, 230);
vertex(526, 140);
vertex(590, 140);
endShape();

noFill();

beginShape();
vertex(546, 250);
bezierVertex(546, 245, 543, 243, 543, 243);
vertex(532, 241);
endShape();

beginShape();
vertex(573, 212);
bezierVertex(574, 220, 579, 230, 579, 230);
vertex(560, 230);
endShape();
//}

//hair
//{
noStroke();
fill(255);

beginShape();
vertex(430, 80);
vertex(600, 135);
vertex(590, 215);
vertex(586, 214);
bezierVertex(586, 214, 584, 196, 584, 196);
bezierVertex(581, 187, 579, 182, 579, 182);
bezierVertex(576, 177, 570, 158, 570, 158);
vertex(550, 185);
vertex(483, 253);
vertex(481, 205);
vertex(466, 205);
vertex(410, 165);
vertex(410, 123);
endShape();

stroke(0);

beginShape();
vertex(422, 79);
bezierVertex(413, 85, 391, 76, 391, 76);
bezierVertex(430, 67, 452, 48, 452, 48);
bezierVertex(468, 33, 505, 29, 505, 29);
bezierVertex(525, 29, 544, 38, 544, 38);
bezierVertex(547, 39, 553, 46, 553, 46);
vertex(563, 64);
bezierVertex(585, 73, 593, 87, 593, 87);
bezierVertex(593, 87, 601, 98, 601, 98);
bezierVertex(623, 140, 618, 160, 618, 160);
bezierVertex(611, 145, 608, 139, 608, 139);
endShape();

beginShape();
vertex(444, 54);
bezierVertex(428, 68, 422, 79, 422, 79);
bezierVertex(409, 100, 394, 142, 394, 142);
bezierVertex(403, 139, 406, 133, 406, 133);
endShape();

fill(211, 200, 189);

noStroke();

beginShape();
vertex(422, 80);
bezierVertex(422, 80, 473, 69, 468, 80);
bezierVertex(468, 80, 468, 86, 458, 95);
vertex(476, 90);
vertex(466, 130);
bezierVertex(466, 130, 466, 130, 541, 127);
vertex(533, 150);
vertex(567, 143);
vertex(590, 162);
bezierVertex(590, 162, 590, 162, 598, 96);
bezierVertex(593, 87, 601, 98, 601, 98);
bezierVertex(623, 140, 618, 160, 618, 160);
bezierVertex(611, 145, 608, 139, 608, 139);
vertex(605, 175);
vertex(586, 214);
bezierVertex(586, 214, 584, 196, 584, 196);
bezierVertex(581, 187, 579, 182, 579, 182);
bezierVertex(576, 177, 570, 158, 570, 158);
vertex(551, 189);
vertex(486, 252);
vertex(481, 209);
vertex(454, 197);
vertex(410, 165);
vertex(415, 107);
vertex(422, 80);
bezierVertex(428, 68, 422, 79, 422, 79);
bezierVertex(409, 100, 394, 142, 394, 142);
bezierVertex(403, 139, 406, 133, 406, 133);
vertex(415, 107);
endShape();

bezier(425, 74, 419, 90, 391, 76, 391, 76);

stroke(0);

beginShape();
vertex(416, 107);
bezierVertex(401, 142, 403, 142, 403, 142);
bezierVertex(400, 160, 402, 171, 402, 171);
bezierVertex(403, 180, 407, 186, 407, 186);
bezierVertex(407, 180, 412, 161, 412, 161);
endShape();

beginShape();
vertex(412, 161);
bezierVertex(403, 197, 425, 202, 425, 202);
vertex(425, 189);
vertex(433, 214);
vertex(451, 194);
bezierVertex(450, 194, 439, 215, 439, 215);
bezierVertex(441, 215, 454, 195, 454, 195);
endShape();

beginShape();
vertex(602, 183);
bezierVertex(604, 200, 595, 212, 595, 212);
bezierVertex(590, 224, 580, 226, 580, 226);
bezierVertex(584, 220, 586, 214, 586, 214);
bezierVertex(598, 185, 589, 157, 589, 157);
endShape();

beginShape();
vertex(604, 110);
bezierVertex(607, 117, 607, 121, 607, 124);
vertex(608, 205);
bezierVertex(608, 214, 606, 211, 606, 211);
bezierVertex(605, 206, 605, 200, 605, 200);
bezierVertex(600, 180, 594, 160, 594, 160);
endShape();

beginShape();
vertex(570, 158);
bezierVertex(566, 190, 543, 230, 543, 230);
bezierVertex(547, 205, 549, 182, 549, 182);
endShape();

beginShape();
vertex(549, 188);
bezierVertex(541, 215, 502, 261, 502, 261);
bezierVertex(512, 240, 521, 225, 521, 225);
bezierVertex(508, 250, 485, 265, 485, 265);
bezierVertex(494, 230, 490, 199, 490, 199);
endShape();

beginShape();
vertex(487, 250);
vertex(482, 260);
bezierVertex(476, 220, 479, 193, 479, 193);
endShape();

beginShape();
vertex(545, 120);
bezierVertex(535, 140, 533, 150, 533, 150);
bezierVertex(510, 194, 462, 216, 462, 216);
vertex(462, 205);
bezierVertex(467, 170, 488, 124, 488, 124);
endShape();

beginShape();
vertex(461, 209);
bezierVertex(460, 188, 460, 187, 460, 187);
bezierVertex(462, 170, 466, 160, 466, 160);
endShape();

beginShape();
vertex(461, 210);
bezierVertex(457, 212, 455, 206, 455, 206);
bezierVertex(450, 190, 450, 174, 450, 174);
vertex(451, 151);
endShape();

fill(0);
stroke(0);

beginShape();
vertex(553, 46);
vertex(563, 64);
bezierVertex(509, 81, 466, 130, 466, 130);
bezierVertex(471, 105, 476, 90, 476, 90);
bezierVertex(510, 55, 553, 46, 553, 46);
endShape();

noFill();

beginShape();
vertex(422, 79);
bezierVertex(413, 85, 391, 76, 391, 76);
bezierVertex(430, 67, 452, 48, 452, 48);
endShape();

beginShape();
vertex(444, 54);
bezierVertex(428, 68, 422, 79, 422, 79);
bezierVertex(409, 100, 394, 142, 394, 142);
bezierVertex(403, 139, 406, 133, 406, 133);
endShape();

beginShape();
vertex(545, 120);
bezierVertex(535, 140, 533, 150, 533, 150);
endShape();

beginShape();
vertex(563, 64);
bezierVertex(585, 73, 593, 87, 593, 87);
bezierVertex(593, 87, 601, 98, 601, 98);
bezierVertex(623, 140, 618, 160, 618, 160);
bezierVertex(611, 145, 608, 139, 608, 139);
endShape();

beginShape();
vertex(586, 214);
bezierVertex(586, 214, 584, 196, 584, 196);
bezierVertex(581, 187, 579, 182, 579, 182);
bezierVertex(576, 177, 570, 158, 570, 158);
bezierVertex(564, 140, 561, 115, 561, 115);
endShape();

bezier(476, 75, 476, 75, 458, 98, 450, 120);
//}

//right arm
//{
noStroke();
fill(30, 27, 22);

beginShape();
vertex(300, 421);
bezierVertex(297, 426, 292, 482, 292, 482);
bezierVertex(282, 501, 273, 530, 273, 530);
bezierVertex(271, 544, 277, 569, 277, 569);
bezierVertex(262, 568, 249, 586, 249, 586);
bezierVertex(237, 586, 189, 612, 189, 612);
bezierVertex(221, 612, 250, 607, 250, 607);
bezierVertex(260, 604, 272, 597, 272, 597);
vertex(272, 600);
bezierVertex(234, 640, 207, 660, 207, 660);
bezierVertex(277, 645, 280, 631, 280, 631);
vertex(280, 632);
bezierVertex(272, 653, 252, 672, 252, 672);
bezierVertex(275, 665, 276, 659, 276, 659);
bezierVertex(272, 672, 269, 678, 269, 678);
bezierVertex(276, 677, 280, 672, 280, 672);
vertex(311, 670);
endShape();

beginShape();
vertex(350, 428);
bezierVertex(349, 449, 341, 485, 341, 485);
bezierVertex(349, 515, 352, 550, 352, 550);
bezierVertex(352, 557, 338, 575, 338, 575);
bezierVertex(344, 596, 365, 632, 365, 632);
bezierVertex(351, 631, 332, 616, 332, 616);
bezierVertex(343, 650, 352, 667, 352, 667);
vertex(346, 677);
bezierVertex(333, 667, 325, 654, 325, 654);
bezierVertex(327, 675, 322, 701, 322, 701);
bezierVertex(318, 697, 311, 670, 311, 670);
vertex(297, 420);
endShape();

beginShape();
vertex(274, 558);
bezierVertex(274, 559, 255, 560, 255, 560);
vertex(253, 580);
vertex(284, 580);
endShape();

fill(215, 211, 208);

beginShape();
vertex(280, 615);
bezierVertex(289, 670, 262, 756, 262, 756);
bezierVertex(263, 770, 255, 783, 255, 783);
bezierVertex(255, 794, 260, 800, 260, 800);
vertex(260, 832);
vertex(312, 732);
endShape();

beginShape();
vertex(299, 566);
bezierVertex(307, 565, 327, 572, 327, 572);
bezierVertex(323, 628, 310, 675, 310, 675);
bezierVertex(301, 700, 312, 732, 312, 732);
vertex(279, 615);
endShape();

fill(162, 152, 141);

beginShape();
vertex(280, 614);
vertex(282, 634);
bezierVertex(280, 634, 299, 616, 303, 566);
vertex(297, 567);
endShape();

fill(30, 27, 22);
stroke(0);

beginShape();
vertex(285, 370);
bezierVertex(285, 370, 285, 370, 263, 329);
bezierVertex(263, 329, 263, 329, 310, 251);
bezierVertex(310, 251, 310, 251, 383, 267);
bezierVertex(383, 267, 383, 267, 396, 310);
bezierVertex(396, 310, 396, 310, 400, 396);
bezierVertex(400, 396, 400, 396, 377, 426);
bezierVertex(377, 426, 377, 426, 356, 429);
bezierVertex(356, 429, 356, 429, 280, 417);
bezierVertex(280, 417, 280, 417, 257, 388);
bezierVertex(257, 388, 257, 388, 275, 352);
endShape();

beginShape();
vertex(281, 569);
bezierVertex(268, 600, 269, 633, 269, 633);
bezierVertex(296, 590, 301, 559, 301, 559);
endShape();

beginShape();
vertex(274, 558);
bezierVertex(274, 559, 255, 560, 255, 560);
bezierVertex(253, 560, 251, 564, 251, 564);
bezierVertex(228, 554, 208, 554, 208, 554);
bezierVertex(218, 569, 253, 580, 253, 580);
endShape();

beginShape();
vertex(284, 787);
bezierVertex(283, 787, 283, 787, 280, 780);
bezierVertex(280, 780, 280, 780, 282, 773);
bezierVertex(282, 773, 282, 773, 272, 750);
bezierVertex(272, 750, 272, 750, 262, 756);
bezierVertex(263, 770, 255, 783, 255, 783);
bezierVertex(255, 783, 255, 783, 263, 771);
vertex(264, 762);
bezierVertex(264, 762, 264, 762, 271, 754);
bezierVertex(271, 754, 271, 754, 279, 775);
bezierVertex(279, 775, 279, 775, 277, 780);
bezierVertex(277, 780, 277, 780, 281, 792);
endShape();

beginShape();
vertex(279, 795);
bezierVertex(279, 795, 279, 795, 271, 779);
bezierVertex(271, 779, 271, 779, 270, 762);
bezierVertex(270, 762, 270, 762, 263, 777);
bezierVertex(263, 777, 263, 777, 257, 789);
bezierVertex(255, 794, 260, 800, 260, 800);
vertex(260, 832);
vertex(312, 732);
endShape();

noFill();

beginShape();
vertex(350, 429);
bezierVertex(349, 449, 341, 485, 341, 485);
bezierVertex(349, 515, 352, 550, 352, 550);
bezierVertex(352, 557, 338, 575, 338, 575);
bezierVertex(344, 596, 365, 632, 365, 632);
bezierVertex(351, 631, 332, 616, 332, 616);
bezierVertex(343, 650, 352, 667, 352, 667);
endShape();

beginShape();
vertex(346, 677);
bezierVertex(333, 667, 325, 654, 325, 654);
bezierVertex(327, 675, 322, 701, 322, 701);
bezierVertex(318, 697, 311, 670, 311, 670);
endShape();

beginShape();
vertex(300, 421);
bezierVertex(297, 426, 292, 482, 292, 482);
bezierVertex(282, 501, 273, 530, 273, 530);
bezierVertex(271, 544, 277, 569, 277, 569);
bezierVertex(262, 568, 249, 586, 249, 586);
bezierVertex(237, 586, 189, 612, 189, 612);
bezierVertex(221, 612, 250, 607, 250, 607);
bezierVertex(260, 604, 272, 597, 272, 597);
endShape();

beginShape();
vertex(272, 600);
bezierVertex(234, 640, 207, 660, 207, 660);
bezierVertex(277, 645, 280, 631, 280, 631);
endShape();

beginShape();
vertex(280, 632);
bezierVertex(272, 653, 252, 672, 252, 672);
bezierVertex(275, 665, 276, 659, 276, 659);
bezierVertex(272, 672, 269, 678, 269, 678);
bezierVertex(276, 677, 280, 672, 280, 672);
endShape();

beginShape();
vertex(280, 615);
bezierVertex(289, 670, 262, 756, 262, 756);
bezierVertex(263, 770, 255, 783, 255, 783);
bezierVertex(255, 794, 260, 800, 260, 800);
vertex(260, 832);
endShape();

beginShape();
vertex(299, 566);
bezierVertex(307, 565, 327, 572, 327, 572);
bezierVertex(323, 628, 310, 675, 310, 675);
bezierVertex(301, 700, 312, 732, 312, 732);
endShape();

line(276, 695, 284, 686);
line(298, 716, 308, 718);
bezier(271, 723, 271, 723, 277, 712, 287, 705);
bezier(281, 706, 281, 706, 289, 698, 302, 693);

line(337, 421, 300, 405);
line(287, 296, 307, 280);
bezier(270, 389, 270, 389, 286, 390, 302, 401);
bezier(282, 313, 282, 313, 288, 306, 310, 302);
line(395, 380, 379, 338);

beginShape();
vertex(330, 296);
bezierVertex(330, 296, 373, 311, 378, 320);
vertex(397, 341);
endShape();

beginShape();
vertex(357, 263);
bezierVertex(357, 263, 370, 268, 380, 281);
bezierVertex(380, 281, 393, 301, 393, 332);
endShape();

line(289, 511, 315, 540);
line(311, 531, 334, 543);
line(338, 530, 349, 532);
line(330, 436, 349, 437);
bezier(301, 437, 315, 436, 311, 431, 322, 431);
//}

popMatrix();







