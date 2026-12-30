//main structure
noStroke();
fill(144, 233, 245);
quad(0, 50, 325, 50, 325, 300, 0, 300);
quad(324, 50, 356, 49, 379, 146, 325, 159);
quad(324, 150, 378, 140, 378, 291, 325, 300);

//highlightz
stroke(255, 255, 255, 150);
strokeWeight(2);
line(308, 50, 333, 150);
line(378, 147, 335, 150);
line(333, 298, 333, 150);

//controlz
noStroke();
fill(242, 225, 184, 170);
quad(320, 61, 351, 61, 363, 99, 329, 97);

pushMatrix();
translate(12, 40);
quad(320, 61, 351, 61, 360, 97, 329, 97);
popMatrix();

stroke(255, 255, 255);
strokeWeight(1);
fill(214, 214, 214);

pushMatrix();
rotate(-23);
ellipse(290, 205, 7, 9);
ellipse(285, 244, 7, 9);
popMatrix();

stroke(161, 161, 161);
strokeWeight(2);
fill(255, 0, 0, 130);

pushMatrix();
rotate(-23);
ellipse(273, 199, 5, 6);
ellipse(267, 238, 5, 6);
ellipse(271, 213, 5, 6);
ellipse(265, 252, 5, 6);
popMatrix();

noStroke();
fill(0, 0, 0);

pushMatrix();
rotate(59);
rect(252, -257, 8, 11, 3);
rect(291, -247, 8, 11, 3);
popMatrix();

//vent
fill(151, 223, 232);
stroke(199, 199, 199);
strokeWeight(1);

quad(340, 223, 372, 219, 372, 286, 338, 293);

stroke(255, 255, 255, 150);
strokeWeight(2);

for (var i = 230; i < 260; i += 6) {
    
    line(344, i, 353, i - 1.5);
    
}


pushMatrix();
translate(0, -1);

for (var i = 230; i < 260; i += 6) {
    
    line(360, i, 369, i - 1.5);
}

popMatrix();


pushMatrix();
translate(0, 2);

stroke(196, 196, 196, 150);
strokeWeight(1);

for (var i = 230; i < 260; i += 6) {
    
    line(344, i, 353, i - 1.5);
    
}


pushMatrix();
translate(0, -1);

for (var i = 230; i < 260; i += 6) {
    
    line(360, i, 369, i - 1.5);
}

popMatrix();

popMatrix();

noStroke();
fill(0, 0, 0);
ellipse(340, 226, 2, 2);
ellipse(369, 222, 2, 2);
ellipse(343, 287, 2, 2);
ellipse(368, 282, 2, 2);

//hatch opening
stroke(92, 92, 92);
strokeWeight(4);
quad(265, 61, 300, 61, 320, 149, 284, 155);
quad(284, 155, 320, 148, 320, 184, 284, 188);

//cover
stroke(0, 0, 0);
strokeWeight(6);
line(288, 155, 315, 148);

//innardz
noStroke();
fill(66, 66, 66);

pushMatrix();
rotate(-19);
rect(235, 212, 15, 49, 5);
popMatrix();

stroke(176, 176, 176);
strokeWeight(4);
line(284, 139, 313, 121);
line(297, 140, 313, 135);

stroke(92, 92, 92);
strokeWeight(6);
noFill();
arc(308, 95, 10, 50, 70, 192);

stroke(255, 241, 115);
strokeWeight(3);
arc(283, 95, 8, 61, -78, 117);
arc(276, 95, 14, 67, -78, 69);

stroke(176, 176, 176);
strokeWeight(10);
arc(276, 85, 2, 82, -197, -148);


noStroke();

//hatch
fill(144, 233, 245);
quad(233, 51, 268, 26, 335, 0, 267, 50);

fill(102, 102, 102);
quad(266, 51, 337, 0, 380, 0, 307, 50);

stroke(51, 51, 51);
strokeWeight(6);
line(376, 0, 388, 11);
line(337, 47, 388, 11);
line(281, 50, 352, 0);

stroke(145, 145, 145);
strokeWeight(3);
line(256, 69, 278, 52);
line(308, 69, 333, 49);

//side panel
stroke(0, 0, 0);
strokeWeight(1);
line(241, 299, 241, 62);
line(248, 299, 248, 62);
line(207, 299, 207, 62);
line(200, 299, 200, 62);

noStroke();
fill(99, 99, 99);
rect(207, 62, 34, 200);

for(var j = 67; j < 298; j += 57) {
    
    ellipse(204, j, 3, 3);
    ellipse(245, j, 3, 3);
}

//shelf
stroke(255, 255, 255);
fill(144, 233, 245);
quad(190, 198, 260, 211, 261, 218, 194, 210);

pushMatrix();
rotate(-42);
rect(-20, 275, 28, 11, 5);
popMatrix();

//cover
noStroke();
ellipse(193, 206, 7, 7);

noStroke();
fill(51, 51, 51);
ellipse(215, 208, 7, 7);
ellipse(229, 209, 7, 7);
ellipse(178, 217, 7, 7);

fill(80, 194, 162);
quad(188, 200, 249, 185, 305, 190, 269, 208);
quad(263, 208, 303, 189, 301, 204, 263, 218);

fill(122, 122, 122);
noStroke();

pushMatrix();
rotate(-22);

for(var s = 164; s < 202; s += 5) {
    for(var t = 279; t < 304; t += 5) {
    
    ellipse(s, t, 3, 3);
    ellipse(s - 26, t - 24, 3, 3);
     
    }

}

popMatrix();

ellipse(200, 200, 3, 3);
ellipse(205, 199, 3, 3);
ellipse(212, 200, 3, 3);
ellipse(299, 197, 3, 3);

//cover
fill(99, 99, 99);
quad(206, 124, 240, 182, 242, 182, 229, 192);

stroke(215, 242, 234, 150);
strokeWeight(3);
line(188, 200, 249, 185);
line(262, 206, 301, 192);

fill(144, 233, 245);
stroke(255, 255, 255);
strokeWeight(1);
quad(214, 140, 295, 191, 279, 188, 213, 146);

pushMatrix();
translate(-17, -2);
quad(231, 153, 290, 191, 275, 188, 230, 159);
popMatrix();

pushMatrix();
translate(-38, 15);
quad(214, 140, 295, 191, 279, 188, 213, 146);
popMatrix();

pushMatrix();
translate(-55, 13);
quad(231, 153, 290, 191, 275, 188, 230, 159);
popMatrix();

ellipse(216, 149, 15, 15);
ellipse(247, 204, 15, 15);

noStroke();
fill(46, 46, 46);

ellipse(216, 149, 8, 8);
ellipse(247, 204, 8, 8);

//platform
fill(144, 233, 245);

pushMatrix();
rotate(-73);
rect(-366, 53, 38, 242);
popMatrix();

quad(-168, 298, 315, 300, 315, 400, 187, 400);

fill(115, 85, 15);
quad(-2, 342, 126, 323, 315, 354, 187, 382);

stroke(26, 26, 26);
strokeWeight(1);
line(0, 346, 188, 386);
line(0, 351, 188, 391);
line(188, 386, 313, 359);
line(188, 391, 313, 364);
line(188, 387, 188, 400);
line(0, 384, 64, 400);

//blockz
noStroke();
fill(0, 0, 0);
quad(187, 372, 212, 367, 212, 374, 187, 379);
quad(176, 372, 198, 366, 212, 368, 196, 376);
quad(175, 372, 187, 371, 188, 379, 175, 379);

pushMatrix();

rotate(24);
translate(80, -96);

quad(177, 372, 212, 365, 212, 373, 180, 380);
quad(176, 371, 206, 366, 212, 371, 196, 373);
quad(205, 366, 222, 363, 224, 370, 212, 374);

popMatrix();


pushMatrix();

rotate(24);
translate(-9, -77);

quad(177, 372, 212, 365, 212, 373, 180, 380);
quad(176, 371, 206, 366, 212, 371, 196, 373);
quad(205, 366, 222, 363, 224, 370, 212, 374);

popMatrix();

//holez
fill(71, 71, 71);
stroke(145, 145, 145);
strokeWeight(1);
ellipse(42, 344, 4, 4);
ellipse(55, 347, 4, 4);
ellipse(68, 350, 4, 4);
ellipse(128, 362, 4, 4);
ellipse(140, 365, 4, 4);
ellipse(153, 368, 4, 4);
ellipse(190, 375, 4, 4);
ellipse(201, 373, 4, 4);

//piston
noStroke();
fill(158, 158, 158);

pushMatrix();
rotate(12);
rect(150, 326, 44, 4, 5);
popMatrix();

stroke(224, 224, 224);
strokeWeight(1);
line(81, 350, 122, 360);

//cylinderz
stroke(54, 54, 54);
noFill();
strokeWeight(4);
arc(307, 378, 17, 30, 42, 308);
arc(238, 386, 17, 30, 42, 308);

fill(0, 0, 0);
noStroke();

pushMatrix();
rotate(4);
translate(16, -17);

rect(239, 230, 20, 8, 5);
rect(200, 221, 41, 27, 9);

popMatrix();

pushMatrix();
rotate(8);
rect(266, 322, 46, 8, 5);

popMatrix();

fill(219, 219, 219);
stroke(179, 179, 179);
strokeWeight(2);
ellipse(272, 234, 17, 30);
ellipse(317, 377, 20, 30);
ellipse(274, 367, 22, 30);
ellipse(247, 382, 27, 30);

noFill();
stroke(232, 232, 232);
strokeWeight(6);
arc(270, 235, 17, 31, 74, 265);
arc(243, 383, 17, 31, 74, 278);
arc(271, 368, 17, 31, 77, 296);
arc(313, 376, 17, 31, 77, 296);

stroke(179, 179, 179);
strokeWeight(3);
arc(273, 235, 18, 31, 266, 442);
arc(249, 382, 18, 31, 255, 451);
arc(277, 368, 19, 30, 273, 436);
arc(320, 377, 15, 29, 271, 463);

noStroke();
fill(61, 61, 61);
ellipse(269, 236, 3, 7);
ellipse(314, 377, 3, 7);
ellipse(271, 368, 3, 7);
ellipse(245, 382, 3, 7);

//highlitez
stroke(179, 179, 179);
noFill();
strokeWeight(1);
arc(216, 235, 18, 39, 506, 593);
arc(241, 238, 18, 39, 506, 593);

line(234, 234, 259, 236);

//ink jets
pushMatrix();
translate(0, -20);

fill(179, 179, 179);
stroke(235, 232, 235);
strokeWeight(1);

pushMatrix();
rotate(4);

ellipse(240, 343, 5, 10);

noStroke();
fill(36, 30, 19);

pushMatrix();
rotate(41);
rect(316, 143, 25, 25);
popMatrix();

quad(132, 316, 143, 317, 130, 337, 119, 334);

fill(179, 179, 179);
stroke(235, 232, 235);
strokeWeight(1);

ellipse(137, 338, 5, 10);

noStroke();
fill(201, 201, 201);
rect(129, 332, 6, 11, 2);

fill(230, 230, 230);

pushMatrix();
rotate(5);
rect(145, 320, 14, 8, 2);
popMatrix();

noFill();
stroke(186, 186, 186);
strokeWeight(5);
arc(120, 336, 8, 9, 151, 212);


noFill();
stroke(56, 56, 56);
strokeWeight(8);
arc(191, 338, 8, 32, 151, 212);

stroke(0, 0, 0);
arc(184, 337, 8, 34, 151, 212);

noStroke();
fill(54, 54, 54);
quad(161, 323, 177, 324, 177, 347, 161, 345);

noFill();
stroke(255, 255, 255);
strokeWeight(6);
arc(160, 334, 8, 32, 151, 212);

noStroke();
fill(230, 230, 230);
quad(145, 328, 155, 322, 154, 345, 145, 341);

noStroke();
fill(240, 237, 240);
quad(198, 323, 214, 325, 211, 356, 197, 354);

stroke(201, 201, 201);
strokeWeight(6);
arc(214, 341, 8, 25, 38, 315);

stroke(0, 0, 0);
strokeWeight(4);
arc(221, 341, 8, 25, 150, 211);

stroke(235, 235, 235);
strokeWeight(3);
noFill();
arc(225, 341, 8, 15, 151, 212);

noStroke();
fill(201, 201, 201);
rect(222, 336, 10, 11, 2);

fill(214, 214, 214);
rect(232, 337, 6, 11, 2);

noFill();
stroke(43, 43, 43);
strokeWeight(8);
arc(199, 340, 8, 53, 151, 212);

popMatrix();

popMatrix();

//knobz
fill(0, 0, 0);
ellipse(170, 288, 11, 11);
ellipse(151, 292, 11, 11);

noStroke();
fill(221, 235, 234);

pushMatrix();
rotate(10);
rect(214, 255, 7, 30, 3);
popMatrix();

fill(166, 166, 166);

pushMatrix();
rotate(5);
rect(174, 282, 4, 19, 3);
popMatrix();

pushMatrix();
rotate(69);
rect(358, -22, 2, 6, 3);
popMatrix();

fill(173, 2, 2);
ellipse(141, 331, 11, 11);

//highlitez & details
fill(255, 255, 255, 150);
ellipse(139, 331, 3, 3);
ellipse(150, 294, 3, 3);
ellipse(171, 286, 3, 3);

noFill();
stroke(189, 187, 187);
ellipse(163, 324, 4, 4);






























































































































































































































































