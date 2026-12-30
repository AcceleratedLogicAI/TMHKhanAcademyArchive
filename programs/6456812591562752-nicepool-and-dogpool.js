/**
 * Nicepool and Dogpool - Lazerwolf 2024
 * 
 * Consider Subscribing for more (amazing) Programs
 * https://www.khanacademy.org/cs/sub-to-lw/5529787376648192
**/

/*
    ********************************
    I know that I can't take no more
            It ain't no lie
    I want to see you out that door
           Baby bye bye bye
    ********************************
*/

// logo {
var c1 = color(255, 56, 56);
var c2 = color(0, 11, 217); //the color scheme

background(0);
fill(255);
beginShape();
vertex(130, 133);
vertex(130, 256);
vertex(195, 256);
vertex(206, 230);
vertex(154, 230);
vertex(154, 157);
vertex(162, 157);
vertex(183, 220);
vertex(209, 220);
vertex(225, 191);
vertex(256, 256);
vertex(295, 133);
vertex(270, 133);
vertex(251, 193);
vertex(226, 133);
vertex(199, 193);
vertex(180, 133);
endShape(CLOSE); //the shape of the logo
var logoShp = get(); //save the logo shape as an image

background(200, 150, 250);
for (var i = 0; i < width; i += width / 30) {
	noStroke(); //remove strokes
	fill(lerpColor(c1, c2, i / width)); //make the gradient
	rect(i, 0, 40, 400); //draw the gradent
}

var logoGrdnt = get(); //save the logo's texture as an image


background(0, 0, 0);

function logo(x, y, s) {
	image(logoGrdnt, x - 200, y - 200, s * 100, s * 100);
} //logo function 
if (logoGrdnt) {
	logoGrdnt.mask(logoShp);
}
// }

background(255,0);

// Mary Puppins {

// head outline {
fill(10);
beginShape();
vertex(168, 135);
bezierVertex(176, 131, 179, 130, 182, 131);
bezierVertex(191, 132, 208, 133, 221, 142);
bezierVertex(227, 142, 231, 137, 236, 134);
bezierVertex(236, 131, 241, 132, 245, 129);
bezierVertex(250, 121, 250, 117, 250, 113);
bezierVertex(253, 109, 255, 104, 248, 100);
bezierVertex(244, 94, 243, 89, 243, 89);
bezierVertex(245, 91, 246, 96, 246, 97);
bezierVertex(248, 95, 250, 90, 248, 84);
bezierVertex(254, 87, 257, 87, 259, 85);
bezierVertex(254, 81, 251, 76, 251, 76);
bezierVertex(251, 76, 254, 75, 257, 78);
bezierVertex(258, 74, 255, 73, 255, 73);
bezierVertex(262, 69, 264, 64, 264, 61);
bezierVertex(264, 61, 259, 66, 254, 66);
bezierVertex(259, 62, 260, 55, 258, 50);
bezierVertex(254, 53, 252, 58, 250, 58);
bezierVertex(250, 52, 249, 45, 250, 35);
bezierVertex(247, 41, 244, 44, 244, 44);
bezierVertex(245, 36, 242, 30, 234, 27);
bezierVertex(235, 30, 235, 35, 234, 33);
bezierVertex(232, 31, 229, 27, 227, 21);
bezierVertex(223, 23, 222, 26, 221, 29);
bezierVertex(216, 27, 214, 27, 208, 22);
bezierVertex(207, 24, 207, 27, 207, 27);
bezierVertex(201, 23, 197, 20, 191, 14);
bezierVertex(191, 19, 192, 23, 195, 26);
bezierVertex(187, 25, 185, 28, 178, 26);
bezierVertex(181, 28, 182, 29, 183, 31);
bezierVertex(183, 31, 178, 31, 166, 38);
bezierVertex(166, 38, 172, 39, 177, 40);
bezierVertex(170, 43, 163, 45, 163, 47);
bezierVertex(158, 48, 149, 49, 138, 69);
bezierVertex(140, 111, 143, 121, 167, 136);
endShape();
// }

// hair {
fill(247, 244, 242);
beginShape();
vertex(242, 80);
bezierVertex(248, 81, 256, 83, 256, 83);
bezierVertex(253, 81, 250, 76, 250, 76);
bezierVertex(250, 74, 254, 76, 255, 76);
bezierVertex(255, 76, 250, 72, 250, 72);
vertex(259, 66);
vertex(251, 66);
vertex(255, 62);
vertex(257, 55);
vertex(246, 64);
vertex(248, 59);
vertex(247, 49);
vertex(247, 43);
vertex(244, 49);
vertex(242, 40);
vertex(237, 32);
vertex(237, 42);
bezierVertex(236, 37, 227, 33, 226, 25);
vertex(222, 33);
vertex(210, 26);
vertex(211, 33);
vertex(216, 37);
vertex(202, 30);
vertex(208, 30);
vertex(193, 19);
vertex(197, 28);
vertex(185, 29);
vertex(188, 33);
vertex(172, 38);
vertex(181, 39);
vertex(168, 46);
vertex(187, 44);
vertex(199, 39);
vertex(210, 45);
vertex(216, 42);
vertex(220, 44);
vertex(224, 51);
vertex(234, 63);
vertex(240, 77);
endShape();
// }

// darker hair {
noStroke();
fill(159, 162, 163);
beginShape();
vertex(166, 46);
vertex(179, 43);
bezierVertex(186, 39, 190, 39, 197, 37);
bezierVertex(197, 37, 198, 29, 204, 36);
bezierVertex(206, 42, 212, 44, 212, 44);
vertex(208, 47);
vertex(206, 47);
vertex(197, 41);
vertex(195, 43);
vertex(190, 64);
vertex(189, 59);
vertex(188, 58);
vertex(188, 56);
vertex(185, 56);
vertex(178, 45);
vertex(174, 49);
vertex(166, 48);
endShape();

beginShape();
vertex(247, 92);
vertex(243, 86);
vertex(241, 77);
vertex(232, 71);
vertex(224, 72);
vertex(227, 65);
vertex(226, 57);
vertex(223, 51);
bezierVertex(225, 45, 232, 45, 232, 55);
bezierVertex(236, 49, 242, 49, 244, 53);
bezierVertex(244, 53, 242, 59, 240, 61);
bezierVertex(246, 63, 244, 71, 252, 80);
bezierVertex(247, 78, 242, 75, 242, 75);
endShape();
// }

// head light fur {
fill(220,188,168);
beginShape();
vertex(150, 50);
bezierVertex(168, 50, 172, 51, 173, 51);
bezierVertex(173, 51, 174, 49, 176, 48);
bezierVertex(183, 57, 185, 57, 188, 57);
bezierVertex(188, 59, 189, 60, 192, 61);
bezierVertex(191, 58, 192, 50, 198, 41);
bezierVertex(201, 45, 204, 47, 207, 48);
bezierVertex(211, 47, 217, 40, 220, 45);
bezierVertex(224, 54, 226, 59, 226, 71);
bezierVertex(232, 72, 236, 71, 242, 82);
bezierVertex(242, 91, 243, 96, 246, 101);
bezierVertex(251, 105, 251, 108, 248, 111);
bezierVertex(246, 113, 237, 118, 209, 119);
bezierVertex(179, 120, 145, 123, 126, 114);
bezierVertex(122, 77, 127, 65, 149, 50);
endShape();
// }

// head dark fur {
noStroke();
fill(132,123,114);
beginShape();
vertex(147, 112);
bezierVertex(158, 121, 165, 118, 161, 103);
bezierVertex(164, 102, 165, 117, 168, 108);
bezierVertex(169, 95, 170, 87, 170, 64);
bezierVertex(171, 59, 173, 50, 173, 50);
bezierVertex(167, 59, 162, 79, 170, 87);
bezierVertex(174, 91, 176, 100, 174, 110);
bezierVertex(173, 118, 185, 109, 190, 115);
bezierVertex(197, 103, 208, 111, 212, 102);
bezierVertex(211, 99, 216, 99, 214, 91);
bezierVertex(209, 90, 208, 95, 204, 94);
bezierVertex(209, 87, 215, 77, 218, 69);
bezierVertex(223, 61, 222, 57, 222, 57);
bezierVertex(222, 57, 223, 63, 226, 63);
bezierVertex(223, 75, 220, 81, 221, 84);
bezierVertex(225, 95, 230, 100, 233, 101);
bezierVertex(230, 103, 226, 104, 222, 106);
bezierVertex(222, 106, 226, 108, 225, 113);
bezierVertex(225, 113, 229, 108, 234, 111);
bezierVertex(239, 110, 238, 103, 244, 101);
bezierVertex(242, 105, 243, 107, 242, 106);
bezierVertex(249, 103, 252, 107, 243, 112);
bezierVertex(244, 114, 247, 114, 247, 114);
bezierVertex(247, 114, 249, 125, 237, 131);
bezierVertex(228, 134, 225, 139, 223, 140);
bezierVertex(218, 137, 211, 133, 196, 129);
bezierVertex(182, 127, 175, 127, 157, 133);
endShape();
// }

// face creases {
noFill();
stroke(10,190);
beginShape();
vertex(151, 70);
bezierVertex(150, 63, 153, 53, 159, 49);
endShape();

beginShape();
vertex(152, 76);
bezierVertex(151, 67, 157, 54, 162, 49);
endShape();

beginShape();
vertex(155, 78);
bezierVertex(154, 72, 156, 66, 161, 61);
endShape();

beginShape();
vertex(155, 96);
bezierVertex(155, 101, 158, 107, 163, 116);
endShape();

beginShape();
vertex(160, 85);
bezierVertex(156, 95, 162, 110, 170, 127);
endShape();

beginShape();
vertex(177, 129);
bezierVertex(171, 125, 164, 110, 164, 96);
endShape();

beginShape();
vertex(166, 79);
bezierVertex(164, 67, 168, 56, 175, 49);
bezierVertex(170, 60, 168, 69, 169, 82);
endShape();

beginShape();
vertex(172, 84);
bezierVertex(168, 95, 168, 106, 174, 112);
bezierVertex(175, 117, 176, 124, 183, 129);
endShape();

beginShape();
vertex(190, 84);
bezierVertex(187, 85, 183, 87, 179, 87);
endShape();

beginShape();
vertex(189, 89);
bezierVertex(186, 87, 181, 92, 177, 102);
endShape();

beginShape();
vertex(192, 91);
bezierVertex(186, 95, 182, 104, 182, 112);
endShape();

beginShape();
vertex(184, 114);
bezierVertex(183, 117, 196, 126, 206, 132);
endShape();

beginShape();
vertex(217, 93);
bezierVertex(219, 97, 226, 101, 234, 100);
bezierVertex(231, 103, 228, 103, 225, 103);
endShape();

beginShape();
vertex(230, 102);
bezierVertex(221, 103, 214, 111, 223, 126);
bezierVertex(224, 133, 243, 131, 245, 114);
bezierVertex(245, 114, 243, 112, 246, 106);
endShape();

beginShape();
vertex(244, 102);
bezierVertex(239, 103, 244, 106, 243, 111);
endShape();

beginShape();
vertex(248, 113);
vertex(244, 114);
endShape();

beginShape();
vertex(246, 100);
vertex(239, 100);
endShape();

beginShape();
vertex(244, 97);
vertex(240, 98);
endShape();

beginShape();
vertex(228, 117);
bezierVertex(222, 118, 215, 121, 213, 124);
endShape();

beginShape();
vertex(227, 120);
bezierVertex(223, 123, 219, 125, 216, 126);
endShape();

beginShape();
vertex(183, 113);
bezierVertex(186, 120, 202, 126, 206, 133);
endShape();

beginShape();
vertex(222, 69);
vertex(226, 64);
endShape();

stroke(10);
beginShape();
vertex(196, 44);
bezierVertex(190, 57, 188, 76, 202, 94);
bezierVertex(211, 87, 215, 77, 221, 54);
bezierVertex(216, 74, 216, 74, 216, 74);
bezierVertex(219, 69, 222, 65, 223, 58);
endShape();
// }

// headband {
fill(72,69,71);
beginShape();
vertex(177, 46);
bezierVertex(176, 59, 185, 73, 194, 77);
bezierVertex(194, 77, 190, 70, 190, 63);
bezierVertex(190, 63, 183, 58, 178, 47);
endShape();

beginShape();
vertex(210, 83);
bezierVertex(212, 84, 215, 85, 220, 87);
bezierVertex(219, 93, 225, 101, 233, 101);
bezierVertex(234, 99, 238, 94, 243, 95);
bezierVertex(243, 95, 243, 87, 242, 81);
bezierVertex(241, 79, 237, 74, 226, 78);
bezierVertex(223, 78, 219, 76, 215, 74);
vertex(210, 83);
endShape();
// }

// eye {
fill(255);
beginShape();
vertex(234, 99);
bezierVertex(225, 99, 218, 85, 233, 80);
bezierVertex(239, 77, 246, 81, 239, 95);
endShape();

noStroke();
fill(121, 132, 100);
beginShape();
vertex(229, 98);
bezierVertex(229, 90, 236, 85, 242, 89);
bezierVertex(241, 93, 238, 97, 230, 99);
endShape();

fill(40);
beginShape();
vertex(240, 92);
bezierVertex(235, 90, 232, 94, 233, 99);
bezierVertex(235, 98, 239, 95, 240, 93);
endShape();

fill(10,90);
beginShape();
vertex(224, 90);
bezierVertex(223, 82, 238, 76, 242, 81);
bezierVertex(243, 85, 242, 88, 242, 88);
bezierVertex(239, 83, 231, 83, 226, 88);
endShape();
// }

// dogpool outline {
noStroke();
fill(10);
beginShape();
vertex(35, 282);
bezierVertex(30, 278, 24, 275, 25, 285);
bezierVertex(25, 290, 30, 295, 34, 300);
bezierVertex(38, 298, 46, 292, 53, 285);
bezierVertex(54, 277, 54, 271, 54, 269);
bezierVertex(54, 269, 50, 269, 29, 226);
bezierVertex(29, 226, 28, 209, 28, 189);
bezierVertex(18, 185, 8, 185, 10, 173);
bezierVertex(10, 173, 10, 127, 30, 128);
bezierVertex(30, 128, 34, 130, 35, 130);
bezierVertex(35, 130, 39, 119, 43, 107);
bezierVertex(52, 94, 71, 71, 93, 54);
bezierVertex(93, 54, 114, 43, 119, 47);
bezierVertex(119, 47, 127, 47, 140, 43);
bezierVertex(145, 42, 158, 40, 158, 47);
bezierVertex(152, 52, 148, 64, 148, 78);
bezierVertex(149, 95, 154, 108, 160, 118);
bezierVertex(167, 128, 171, 134, 176, 127);
bezierVertex(178, 130, 183, 137, 173, 141);
bezierVertex(173, 141, 167, 146, 165, 153);
bezierVertex(165, 153, 162, 163, 168, 167);
bezierVertex(168, 167, 170, 169, 170, 181);
bezierVertex(170, 181, 174, 178, 177, 192);
bezierVertex(174, 194, 175, 194, 175, 194);
bezierVertex(175, 194, 182, 207, 184, 225);
bezierVertex(184, 225, 187, 228, 187, 232);
bezierVertex(187, 232, 215, 246, 197, 253);
bezierVertex(197, 253, 189, 255, 185, 258);
bezierVertex(185, 258, 176, 256, 168, 251);
bezierVertex(164, 245, 160, 240, 162, 234);
bezierVertex(162, 234, 156, 227, 158, 225);
bezierVertex(154, 218, 147, 205, 146, 200);
bezierVertex(146, 200, 142, 201, 138, 193);
bezierVertex(138, 193, 139, 191, 133, 175);
bezierVertex(99, 188, 91, 226, 84, 286);
bezierVertex(78, 285, 73, 285, 68, 283);
bezierVertex(68, 283, 63, 291, 58, 302);
bezierVertex(58, 302, 45, 311, 28, 311);
bezierVertex(28, 311, 15, 300, 14, 291);
bezierVertex(16, 279, 28, 256, 36, 277);
bezierVertex(36, 281, 35, 282, 35, 282);
endShape();
// }

// light red on back {
fill(230, 110, 120);
beginShape();
vertex(67, 270);
bezierVertex(53, 270, 44, 253, 32, 222);
bezierVertex(32, 222, 31, 202, 30, 181);
bezierVertex(36, 134, 37, 131, 41, 124);
bezierVertex(45, 114, 46, 109, 51, 102);
bezierVertex(59, 90, 70, 77, 79, 69);
bezierVertex(87, 62, 93, 57, 104, 52);
bezierVertex(114, 49, 120, 51, 129, 49);
bezierVertex(138, 57, 134, 62, 119, 66);
bezierVertex(97, 78, 77, 104, 63, 124);
bezierVertex(60, 156, 54, 190, 53, 216);
bezierVertex(60, 240, 71, 268, 67, 266);
endShape();
// }

// red on back {
fill(196, 76, 79);
beginShape();
vertex(55, 253);
bezierVertex(48, 247, 40, 235, 36, 214);
bezierVertex(35, 203, 31, 188, 31, 176);
bezierVertex(34, 146, 38, 136, 42, 129);
bezierVertex(46, 123, 48, 120, 49, 113);
bezierVertex(49, 113, 58, 107, 61, 88);
bezierVertex(69, 79, 78, 74, 100, 56);
bezierVertex(110, 51, 118, 52, 118, 52);
bezierVertex(121, 52, 128, 51, 132, 51);
bezierVertex(136, 59, 119, 67, 102, 71);
bezierVertex(82, 86, 68, 114, 55, 248);
endShape();
// }

// dark red on back {
fill(120, 51, 57);
beginShape();
vertex(78, 278);
bezierVertex(74, 275, 60, 266, 57, 263);
bezierVertex(57, 263, 55, 260, 46, 239);
bezierVertex(42, 219, 38, 208, 49, 175);
bezierVertex(52, 143, 51, 137, 46, 131);
bezierVertex(51, 121, 56, 109, 59, 106);
bezierVertex(59, 106, 60, 100, 65, 99);
bezierVertex(65, 99, 65, 95, 62, 89);
bezierVertex(68, 85, 83, 78, 79, 68);
bezierVertex(92, 69, 96, 66, 101, 61);
bezierVertex(101, 61, 97, 56, 103, 53);
bezierVertex(116, 56, 124, 59, 130, 54);
bezierVertex(132, 59, 130, 64, 128, 79);
bezierVertex(137, 127, 142, 132, 149, 136);
bezierVertex(149, 141, 153, 141, 153, 144);
bezierVertex(154, 145, 162, 150, 161, 164);
bezierVertex(161, 164, 170, 167, 169, 183);
bezierVertex(164, 186, 153, 191, 141, 192);
bezierVertex(141, 192, 126, 168, 129, 149);
bezierVertex(122, 141, 100, 131, 73, 107);
bezierVertex(74, 117, 73, 125, 67, 127);
bezierVertex(61, 125, 58, 123, 56, 139);
bezierVertex(62, 149, 65, 186, 57, 209);
bezierVertex(58, 225, 56, 235, 81, 260);
endShape();
// }

// black back {
fill(30);
beginShape();
vertex(82, 263);
bezierVertex(69, 247, 58, 238, 57, 220);
bezierVertex(56, 167, 55, 143, 54, 135);
bezierVertex(54, 135, 58, 113, 66, 127);
bezierVertex(66, 127, 77, 121, 68, 92);
bezierVertex(100, 106, 124, 100, 128, 76);
bezierVertex(129, 68, 128, 63, 135, 57);
bezierVertex(142, 71, 147, 70, 147, 70);
bezierVertex(147, 70, 147, 104, 167, 127);
bezierVertex(170, 130, 173, 130, 176, 128);
bezierVertex(176, 135, 169, 140, 160, 149);
bezierVertex(157, 146, 151, 141, 151, 141);
bezierVertex(151, 141, 152, 136, 142, 131);
bezierVertex(111, 141, 102, 166, 83, 253);
endShape();
// }

// bags {
strokeWeight(3);
stroke(10);
fill(84, 63, 60);
beginShape();
vertex(55, 138);
bezierVertex(49, 136, 38, 136, 27, 129);
bezierVertex(20, 135, 18, 139, 16, 144);
bezierVertex(15, 152, 13, 167, 14, 181);
bezierVertex(22, 185, 34, 189, 37, 190);
bezierVertex(42, 188, 47, 186, 51, 182);
bezierVertex(53, 167, 53, 158, 56, 144);
endShape();

beginShape();
vertex(61, 146);
bezierVertex(58, 150, 55, 173, 53, 199);
bezierVertex(58, 201, 67, 202, 77, 203);
bezierVertex(77, 203, 78, 197, 78, 183);
bezierVertex(78, 177, 80, 169, 80, 159);
bezierVertex(80, 160, 85, 152, 77, 143);
bezierVertex(66, 145, 62, 146, 62, 146);
endShape();

strokeWeight(1);
noStroke();
fill(167, 122, 110);
beginShape();
vertex(55, 139);
vertex(46, 143);
bezierVertex(45, 143, 13, 126, 16, 181);
bezierVertex(13, 180, 12, 171, 19, 136);
bezierVertex(22, 133, 26, 128, 40, 134);
bezierVertex(43, 136, 49, 135, 55, 138);
endShape();

beginShape();
vertex(60, 202);
vertex(53, 199);
vertex(59, 145);
vertex(77, 144);
vertex(80, 150);
bezierVertex(64, 138, 62, 156, 60, 201);
endShape();

noFill();
stroke(10,200);
beginShape();
vertex(16, 146);
bezierVertex(19, 152, 21, 161, 27, 162);
bezierVertex(32, 161, 42, 156, 45, 152);
endShape();

beginShape();
vertex(20, 135);
vertex(45, 143);
vertex(56, 139);
endShape();

beginShape();
vertex(46, 143);
vertex(41, 180);
vertex(38, 191);
endShape();

beginShape();
vertex(28, 154);
bezierVertex(36, 153, 32, 141, 25, 150);
bezierVertex(25, 152, 26, 153, 28, 154);
endShape();

beginShape();
vertex(57, 156);
bezierVertex(61, 161, 72, 180, 82, 169);
endShape();

beginShape();
vertex(79, 160);
bezierVertex(80, 171, 64, 166, 73, 159);
bezierVertex(73, 159, 76, 158, 79, 161);
endShape();

//lines on leg 
beginShape();
vertex(135, 146);
bezierVertex(133, 155, 128, 164, 145, 192);
endShape();

beginShape();
vertex(164, 166);
bezierVertex(145, 165, 139, 144, 164, 165);
endShape();
// }

// leg {
noStroke();
fill(131, 122, 120);
beginShape();
vertex(173, 195);
bezierVertex(165, 200, 156, 202, 148, 201);
bezierVertex(148, 201, 158, 214, 162, 225);
bezierVertex(162, 225, 167, 227, 170, 225);
bezierVertex(170, 225, 173, 229, 182, 225);
bezierVertex(182, 225, 177, 214, 173, 196);
endShape();

fill(0,60);
beginShape();
vertex(171, 225);
vertex(164, 224);
vertex(152, 202);
vertex(160, 201);
vertex(166, 213);
vertex(171, 224);
endShape();

noFill();
stroke(10);
beginShape();
vertex(170, 225);
vertex(159, 200);
endShape();
// }

// boot {
noStroke();
fill(120, 50, 60);
beginShape();
vertex(165, 234);
bezierVertex(164, 239, 174, 236, 171, 244);
bezierVertex(171, 244, 182, 253, 200, 249);
bezierVertex(200, 249, 203, 243, 186, 240);
bezierVertex(182, 240, 183, 234, 179, 236);
bezierVertex(179, 236, 171, 240, 170, 234);
endShape();

fill(212, 110, 125);
beginShape();
vertex(200, 246);
bezierVertex(191, 242, 181, 243, 182, 234);
bezierVertex(186, 234, 187, 240, 199, 243);
endShape();
// }

// tail {
fill(135, 123, 117);
beginShape();
vertex(56, 268);
vertex(56, 286);
vertex(36, 302);
vertex(33, 302);
vertex(24, 291);
vertex(23, 285);
vertex(25, 277);
vertex(29, 276);
vertex(35, 281);
vertex(34, 273);
vertex(30, 270);
vertex(25, 271);
vertex(18, 281);
vertex(17, 294);
vertex(26, 305);
vertex(31, 309);
vertex(46, 305);
vertex(55, 301);
vertex(60, 293);
vertex(65, 281);
vertex(71, 279);
vertex(80, 283);
vertex(71, 275);
vertex(66, 272);
vertex(58, 269);
endShape();

noStroke();
fill(199, 177, 166);
beginShape();
vertex(56, 269);
vertex(61, 271);
bezierVertex(62, 287, 46, 300, 42, 302);
bezierVertex(42, 302, 33, 307, 28, 302);
bezierVertex(21, 295, 17, 290, 18, 284);
bezierVertex(18, 281, 20, 275, 25, 271);
bezierVertex(29, 269, 32, 271, 34, 275);
bezierVertex(34, 275, 24, 264, 22, 287);
bezierVertex(25, 294, 31, 301, 36, 302);
bezierVertex(42, 299, 53, 290, 56, 285);
bezierVertex(57, 277, 56, 273, 56, 270);
endShape();
// }

// }

// Nicepool {

// ponytail outline {
stroke(10);
fill(10);
beginShape();
vertex(444, 187);
bezierVertex(447, 186, 456, 185, 458, 189);
bezierVertex(458, 189, 468, 186, 473, 185);
bezierVertex(473, 185, 478, 181, 483, 195);
bezierVertex(483, 195, 495, 224, 482, 251);
bezierVertex(472, 259, 461, 268, 446, 266);
bezierVertex(441, 263, 438, 261, 437, 261);
bezierVertex(437, 261, 444, 274, 431, 280);
bezierVertex(431, 280, 409, 301, 400, 277);
bezierVertex(393, 261, 397, 207, 441, 187);
endShape();
// }

// ponytail hair {
strokeWeight(2.5);
fill(249,231,177);
beginShape();
vertex(444, 187);
bezierVertex(447, 186, 456, 185, 458, 189);
bezierVertex(458, 189, 468, 186, 473, 185);
bezierVertex(473, 185, 478, 181, 483, 195);
bezierVertex(483, 195, 495, 224, 482, 251);
bezierVertex(472, 259, 461, 268, 446, 266);
bezierVertex(441, 263, 438, 261, 437, 261);
bezierVertex(437, 261, 444, 274, 431, 280);
bezierVertex(431, 280, 409, 301, 400, 277);
bezierVertex(393, 261, 397, 207, 441, 187);
endShape();
strokeWeight(1);
noStroke();
// }

// ponytail dark hair {
fill(0,50);
beginShape();
vertex(415, 242);
vertex(409, 255);
vertex(405, 263);
vertex(403, 279);
vertex(413, 283);
vertex(423, 282);
vertex(436, 272);
vertex(435, 261);
vertex(428, 243);
vertex(416, 243);
endShape();

beginShape();
vertex(431, 243);
vertex(437, 260);
vertex(451, 263);
vertex(463, 259);
vertex(474, 252);
vertex(479, 242);
vertex(455, 231);
vertex(458, 221);
vertex(468, 220);
vertex(486, 233);
vertex(487, 220);
vertex(482, 216);
vertex(460, 216);
vertex(459, 208);
vertex(476, 200);
vertex(484, 209);
vertex(484, 200);
vertex(482, 194);
vertex(475, 194);
vertex(459, 203);
vertex(459, 195);
vertex(457, 194);
vertex(456, 212);
vertex(450, 229);
vertex(448, 222);
vertex(443, 222);
vertex(433, 226);
vertex(424, 230);
vertex(415, 235);
vertex(418, 242);
vertex(430, 242);
endShape();
// }

// ponytail lines {
noFill();
stroke(10);
beginShape();
vertex(456, 189);
vertex(456, 212);
vertex(450, 230);
vertex(436, 241);
vertex(416, 242);
vertex(429, 241);
vertex(436, 260);
endShape();

beginShape();
vertex(458, 265);
vertex(449, 261);
vertex(446, 242);
vertex(434, 242);
vertex(452, 243);
vertex(466, 246);
vertex(471, 258);
endShape();

beginShape();
vertex(466, 246);
vertex(456, 251);
vertex(448, 251);
endShape();

beginShape();
vertex(444, 197);
vertex(446, 213);
vertex(442, 222);
vertex(425, 228);
endShape();

beginShape();
vertex(488, 234);
vertex(474, 223);
vertex(464, 219);
vertex(455, 219);
endShape();

beginShape();
vertex(456, 207);
vertex(475, 199);
vertex(487, 210);
endShape();

beginShape();
vertex(418, 251);
vertex(413, 264);
vertex(415, 272);
vertex(421, 272);
vertex(425, 264);
vertex(418, 256);
vertex(417, 255);
vertex(421, 242);
endShape();
// }

// head outline {
fill(10);
beginShape();
vertex(268, 277);
vertex(266, 266);
vertex(265, 254);
vertex(269, 245);
vertex(251, 234);
vertex(247, 230);
vertex(247, 225);
vertex(255, 217);
vertex(259, 210);
vertex(257, 204);
vertex(264, 196);
vertex(267, 186);
vertex(265, 180);
vertex(266, 178);
vertex(269, 173);
vertex(269, 167);
vertex(266, 161);
vertex(265, 158);
vertex(265, 156);
vertex(274, 155);
vertex(293, 150);
vertex(297, 147);
vertex(298, 138);
vertex(299, 135);
vertex(329, 114);
vertex(340, 112);
vertex(371, 115);
vertex(399, 146);
vertex(366, 165);
vertex(364, 184);
vertex(382, 197);
vertex(378, 218);
vertex(362, 235);
vertex(335, 237);
vertex(324, 264);
vertex(305, 272);
vertex(298, 283);
vertex(271, 287);
endShape();
// }

// neck tan {
fill(144,120,110);
beginShape();
vertex(323, 239);
vertex(312, 246);
vertex(289, 258);
vertex(267, 257);
vertex(268, 265);
vertex(269, 275);
vertex(270, 275);
vertex(279, 265);
vertex(287, 261);
vertex(296, 262);
vertex(315, 254);
vertex(320, 245);
endShape();
// }

// head light tan {
fill(243,191,166);
beginShape();
vertex(272, 235);
vertex(255, 231);
vertex(250, 229);
vertex(250, 226);
vertex(258, 216);
vertex(260, 212);
vertex(260, 210);
vertex(260, 204);
vertex(264, 199);
vertex(268, 194);
vertex(267, 189);
vertex(268, 183);
vertex(268, 180);
vertex(272, 173);
vertex(271, 168);
vertex(265, 159);
vertex(266, 156);
vertex(276, 155);
vertex(296, 149);
vertex(299, 147);
vertex(301, 138);
vertex(303, 135);
vertex(327, 117);
vertex(340, 112);
vertex(359, 116);
vertex(359, 128);
vertex(354, 136);
vertex(334, 157);
vertex(328, 162);
vertex(321, 171);
vertex(318, 191);
vertex(311, 207);
vertex(304, 220);
vertex(277, 234);
endShape();
// }

// head dark tan {
noStroke();
fill(151,126,117);
beginShape();
vertex(338, 149);
vertex(341, 141);
vertex(344, 129);
vertex(344, 114);
vertex(353, 112);
vertex(367, 121);
vertex(384, 139);
vertex(382, 150);
vertex(363, 158);
vertex(355, 161);
vertex(360, 190);
vertex(352, 203);
vertex(338, 220);
vertex(330, 226);
vertex(322, 232);
vertex(311, 239);
vertex(306, 242);
vertex(294, 242);
vertex(267, 234);
vertex(277, 232);
vertex(295, 223);
vertex(311, 201);
vertex(316, 191);
vertex(311, 169);
vertex(312, 169);
vertex(300, 157);
vertex(303, 157);
vertex(303, 154);
vertex(308, 157);
vertex(316, 165);
vertex(315, 157);
vertex(312, 152);
vertex(306, 152);
vertex(305, 145);
vertex(306, 142);
vertex(312, 141);
vertex(310, 138);
vertex(311, 134);
vertex(322, 146);
vertex(327, 158);
vertex(333, 155);
vertex(340, 150);
vertex(347, 141);
vertex(354, 133);
vertex(356, 130);
vertex(357, 118);
vertex(349, 117);
vertex(350, 123);
vertex(347, 134);
vertex(341, 146);
endShape();

beginShape();
vertex(269, 166);
vertex(277, 166);
vertex(281, 171);
vertex(281, 174);
vertex(275, 178);
vertex(267, 180);
vertex(267, 178);
vertex(271, 175);
vertex(271, 171);
vertex(271, 168);
endShape();
// }

// mouth {
fill(10);
beginShape();
vertex(270, 185);
vertex(280, 188);
vertex(290, 193);
vertex(292, 196);
vertex(288, 200);
vertex(277, 205);
vertex(267, 207);
vertex(263, 205);
vertex(263, 202);
vertex(267, 194);
vertex(269, 186);
endShape();

// teeth
stroke(10);
fill(250);
beginShape();
vertex(290, 199);
vertex(287, 197);
vertex(284, 197);
vertex(283, 194);
vertex(278, 192);
vertex(283, 194);
vertex(278, 196);
vertex(276, 193);
vertex(272, 190);
vertex(271, 190);
vertex(271, 185);
vertex(278, 188);
vertex(289, 192);
vertex(292, 194);
vertex(291, 197);
endShape();

fill(201, 140, 181);
beginShape();
vertex(285, 202);
vertex(279, 199);
vertex(274, 199);
vertex(270, 199);
vertex(267, 201);
vertex(263, 203);
vertex(263, 205);
vertex(269, 207);
vertex(276, 206);
vertex(280, 204);
endShape(CLOSE);
//}

// lines on face {
stroke(10);
beginShape(LINES);
vertex(295, 151);
vertex(276, 157);
vertex(292, 154);
vertex(279, 159);
vertex(290, 157);
vertex(283, 160);
vertex(290, 159);
vertex(285, 161);
vertex(312, 171);
vertex(321, 180);
vertex(319, 181);
vertex(326, 189);
vertex(307, 151);
vertex(308, 151);
vertex(308, 151);
vertex(312, 151);
vertex(313, 152);
vertex(316, 159);
vertex(316, 159);
vertex(320, 166);
vertex(320, 166);
vertex(317, 159);
vertex(304, 155);
vertex(313, 165);
vertex(313, 165);
vertex(301, 156);
vertex(303, 159);
vertex(311, 167);
vertex(317, 137);
vertex(309, 140);
vertex(312, 138);
vertex(308, 139);
vertex(316, 136);
vertex(310, 136);
vertex(294, 187);
vertex(295, 193);
vertex(295, 193);
vertex(294, 199);
vertex(290, 186);
vertex(292, 194);
vertex(276, 168);
vertex(278, 173);
endShape();
// }

// hair outline {
noStroke();
fill(10);
beginShape();
vertex(304, 123);
vertex(311, 116);
vertex(329, 109);
vertex(332, 114);
vertex(333, 109);
vertex(340, 106);
vertex(378, 103);
vertex(385, 105);
vertex(416, 123);
vertex(433, 136);
vertex(443, 146);
vertex(451, 184);
vertex(450, 193);
vertex(446, 200);
vertex(444, 213);
vertex(439, 224);
vertex(430, 229);
vertex(423, 236);
vertex(418, 238);
vertex(406, 264);
vertex(403, 277);
vertex(398, 290);
vertex(394, 306);
vertex(397, 316);
vertex(402, 336);
vertex(404, 342);
vertex(405, 383);
vertex(398, 407);
vertex(389, 428);
vertex(382, 445);
vertex(379, 460);
vertex(378, 473);
vertex(377, 464);
vertex(374, 457);
vertex(374, 445);
vertex(366, 462);
vertex(363, 474);
vertex(361, 486);
vertex(358, 464);
vertex(352, 475);
vertex(344, 481);
vertex(351, 460);
vertex(359, 429);
vertex(347, 448);
vertex(334, 470);
vertex(334, 461);
vertex(328, 468);
vertex(332, 455);
vertex(332, 438);
vertex(332, 428);
vertex(335, 421);
vertex(344, 403);
vertex(350, 391);
vertex(349, 377);
vertex(348, 355);
vertex(344, 343);
vertex(337, 328);
vertex(333, 317);
vertex(326, 304);
vertex(320, 299);
vertex(305, 288);
vertex(288, 279);
vertex(287, 274);
vertex(289, 268);
vertex(293, 264);
vertex(301, 262);
vertex(314, 257);
vertex(318, 247);
vertex(322, 241);
vertex(330, 225);
vertex(335, 228);
vertex(342, 227);
vertex(354, 227);
vertex(358, 224);
vertex(363, 218);
vertex(367, 212);
vertex(371, 205);
vertex(372, 201);
vertex(368, 197);
vertex(362, 194);
vertex(354, 196);
vertex(347, 201);
vertex(341, 206);
vertex(332, 211);
vertex(308, 216);
vertex(330, 209);
vertex(345, 201);
vertex(351, 194);
vertex(352, 185);
vertex(351, 179);
vertex(353, 179);
vertex(348, 169);
vertex(346, 162);
vertex(350, 162);
vertex(346, 155);
vertex(346, 154);
vertex(359, 150);
vertex(371, 146);
vertex(374, 143);
vertex(368, 134);
vertex(357, 123);
vertex(357, 121);
vertex(352, 120);
vertex(352, 129);
vertex(347, 140);
vertex(336, 151);
vertex(346, 138);
vertex(345, 134);
vertex(348, 123);
vertex(345, 118);
vertex(336, 116);
vertex(332, 115);
vertex(328, 116);
vertex(326, 114);
vertex(317, 116);
vertex(307, 122);
endShape();

// }

// light hair {
fill(249,231,177);
beginShape();
vertex(312, 116);
vertex(321, 112);
vertex(328, 110);
vertex(331, 115);
vertex(334, 111);
vertex(338, 108);
vertex(354, 106);
vertex(377, 106);
vertex(393, 111);
vertex(412, 122);
vertex(426, 131);
vertex(442, 149);
vertex(446, 168);
vertex(449, 184);
vertex(447, 193);
vertex(443, 199);
vertex(442, 209);
vertex(437, 221);
vertex(430, 224);
vertex(424, 230);
vertex(416, 237);
vertex(401, 263);
vertex(401, 273);
vertex(396, 286);
vertex(392, 297);
vertex(394, 316);
vertex(401, 340);
vertex(402, 359);
vertex(402, 377);
vertex(399, 391);
vertex(394, 407);
vertex(389, 421);
vertex(382, 439);
vertex(378, 461);
vertex(376, 456);
vertex(374, 436);
vertex(364, 460);
vertex(360, 475);
vertex(361, 460);
vertex(363, 443);
vertex(357, 461);
vertex(351, 472);
vertex(354, 457);
vertex(357, 447);
vertex(361, 434);
vertex(363, 421);
vertex(355, 429);
vertex(351, 437);
vertex(343, 452);
vertex(334, 467);
vertex(338, 456);
vertex(341, 447);
vertex(337, 456);
vertex(330, 463);
vertex(332, 456);
vertex(334, 442);
vertex(335, 429);
vertex(337, 425);
vertex(344, 410);
vertex(352, 391);
vertex(353, 381);
vertex(350, 351);
vertex(345, 338);
vertex(339, 328);
vertex(337, 317);
vertex(329, 305);
vertex(315, 292);
vertex(305, 286);
vertex(296, 279);
vertex(290, 277);
vertex(290, 274);
vertex(293, 270);
vertex(297, 266);
vertex(306, 264);
vertex(318, 256);
vertex(323, 246);
vertex(331, 227);
vertex(332, 230);
vertex(338, 230);
vertex(357, 229);
vertex(362, 225);
vertex(368, 216);
vertex(373, 209);
vertex(374, 201);
vertex(371, 197);
vertex(364, 193);
vertex(361, 192);
vertex(349, 199);
vertex(353, 193);
vertex(355, 185);
vertex(353, 181);
vertex(357, 182);
vertex(353, 175);
vertex(348, 164);
vertex(352, 164);
vertex(349, 155);
vertex(365, 151);
vertex(379, 143);
vertex(373, 135);
vertex(360, 123);
vertex(361, 120);
vertex(351, 117);
vertex(349, 117);
vertex(350, 126);
vertex(347, 136);
vertex(348, 126);
vertex(347, 116);
vertex(333, 114);
vertex(329, 115);
vertex(327, 113);
vertex(320, 114);
endShape();
// }

// lightest hair {
fill(255,180);
beginShape();
vertex(421, 143);
bezierVertex(412, 138, 398, 131, 383, 128);
bezierVertex(383, 128, 403, 138, 393, 143);
bezierVertex(393, 143, 376, 150, 362, 154);
bezierVertex(377, 151, 394, 153, 398, 157);
bezierVertex(398, 157, 389, 161, 368, 163);
bezierVertex(368, 163, 384, 178, 364, 175);
bezierVertex(374, 187, 384, 200, 388, 203);
bezierVertex(391, 199, 382, 187, 382, 187);
bezierVertex(382, 187, 389, 178, 413, 187);
bezierVertex(413, 187, 375, 166, 407, 173);
bezierVertex(407, 173, 416, 175, 407, 166);
bezierVertex(407, 166, 407, 155, 425, 163);
bezierVertex(425, 163, 398, 151, 417, 144);
endShape();

beginShape();
vertex(333, 265);
bezierVertex(329, 269, 323, 275, 333, 284);
bezierVertex(333, 284, 329, 276, 342, 279);
bezierVertex(342, 279, 346, 287, 354, 301);
bezierVertex(354, 301, 351, 283, 346, 276);
bezierVertex(346, 276, 347, 268, 348, 260);
bezierVertex(348, 260, 347, 277, 333, 272);
endShape();

beginShape();
vertex(360, 268);
bezierVertex(354, 277, 365, 297, 364, 303);
bezierVertex(364, 303, 367, 292, 375, 298);
bezierVertex(375, 298, 367, 289, 370, 277);
bezierVertex(370, 277, 363, 287, 360, 270);
endShape();

beginShape();
vertex(382, 317);
bezierVertex(381, 310, 374, 301, 384, 293);
bezierVertex(384, 293, 386, 305, 390, 297);
bezierVertex(390, 297, 387, 307, 390, 313);
bezierVertex(390, 313, 383, 305, 383, 313);
endShape();
// }

// dark hair {
fill(0,50);
beginShape();
vertex(414, 128);
vertex(428, 134);
vertex(441, 148);
vertex(449, 180);
vertex(449, 188);
vertex(446, 194);
vertex(444, 199);
vertex(441, 209);
vertex(439, 215);
vertex(436, 224);
vertex(429, 227);
vertex(425, 229);
vertex(421, 234);
vertex(415, 237);
vertex(402, 263);
vertex(401, 269);
vertex(393, 295);
vertex(396, 278);
vertex(396, 269);
vertex(390, 262);
vertex(382, 283);
vertex(379, 298);
vertex(375, 301);
vertex(375, 293);
vertex(373, 288);
vertex(373, 273);
vertex(378, 265);
vertex(375, 243);
vertex(357, 261);
vertex(353, 270);
vertex(354, 277);
vertex(361, 291);
vertex(364, 303);
vertex(351, 282);
vertex(349, 272);
vertex(349, 263);
vertex(353, 246);
vertex(335, 254);
vertex(319, 272);
vertex(323, 280);
vertex(338, 290);
vertex(347, 299);
vertex(360, 320);
vertex(360, 327);
vertex(356, 313);
vertex(347, 302);
vertex(336, 293);
vertex(325, 284);
vertex(313, 278);
vertex(308, 274);
vertex(306, 272);
vertex(309, 268);
vertex(309, 272);
vertex(316, 274);
vertex(316, 268);
vertex(326, 258);
vertex(334, 245);
vertex(319, 254);
vertex(330, 228);
vertex(334, 231);
vertex(339, 230);
vertex(356, 228);
vertex(362, 223);
vertex(369, 215);
vertex(373, 205);
vertex(374, 199);
vertex(368, 195);
vertex(362, 192);
vertex(356, 194);
vertex(349, 198);
vertex(353, 192);
vertex(354, 184);
vertex(353, 181);
vertex(355, 181);
vertex(356, 181);
vertex(353, 175);
vertex(349, 163);
vertex(352, 164);
vertex(348, 154);
vertex(360, 152);
vertex(374, 147);
vertex(378, 144);
vertex(375, 139);
vertex(359, 122);
vertex(360, 121);
vertex(350, 118);
vertex(350, 115);
vertex(340, 116);
vertex(350, 111);
vertex(374, 111);
vertex(390, 115);
vertex(369, 113);
vertex(353, 115);
vertex(367, 120);
vertex(384, 122);
vertex(405, 131);
vertex(385, 126);
vertex(367, 126);
vertex(379, 143);
vertex(391, 143);
vertex(406, 146);
vertex(420, 151);
vertex(400, 148);
vertex(381, 147);
vertex(370, 151);
vertex(359, 154);
vertex(375, 157);
vertex(395, 170);
vertex(372, 160);
vertex(354, 158);
vertex(355, 167);
vertex(372, 181);
vertex(380, 197);
vertex(369, 182);
vertex(356, 172);
vertex(358, 180);
vertex(365, 185);
vertex(369, 194);
vertex(376, 200);
vertex(380, 208);
vertex(390, 217);
vertex(399, 221);
vertex(402, 219);
vertex(399, 209);
vertex(393, 197);
vertex(384, 189);
vertex(401, 206);
vertex(408, 209);
vertex(415, 209);
vertex(422, 205);
vertex(423, 190);
vertex(416, 182);
vertex(396, 171);
vertex(413, 175);
vertex(431, 181);
vertex(433, 165);
vertex(423, 152);
vertex(434, 158);
vertex(441, 157);
vertex(433, 144);
vertex(424, 133);
endShape();

beginShape();
vertex(291, 277);
vertex(293, 273);
vertex(309, 283);
vertex(324, 290);
vertex(335, 301);
vertex(346, 325);
vertex(353, 343);
vertex(360, 358);
vertex(360, 366);
vertex(365, 378);
vertex(364, 396);
vertex(362, 404);
vertex(367, 397);
vertex(370, 378);
vertex(376, 355);
vertex(376, 346);
vertex(371, 340);
vertex(365, 322);
vertex(366, 310);
vertex(378, 337);
vertex(382, 351);
vertex(382, 376);
vertex(379, 387);
vertex(386, 372);
vertex(390, 355);
vertex(391, 332);
vertex(397, 348);
vertex(399, 351);
vertex(396, 337);
vertex(396, 332);
vertex(401, 342);
vertex(403, 357);
vertex(403, 374);
vertex(394, 407);
vertex(385, 433);
vertex(378, 461);
vertex(374, 439);
vertex(379, 420);
vertex(382, 408);
vertex(388, 397);
vertex(397, 385);
vertex(399, 375);
vertex(400, 367);
vertex(399, 352);
vertex(392, 335);
vertex(394, 353);
vertex(396, 369);
vertex(391, 387);
vertex(384, 396);
vertex(377, 410);
vertex(371, 429);
vertex(370, 439);
vertex(368, 448);
vertex(366, 457);
vertex(361, 474);
vertex(360, 458);
vertex(350, 471);
vertex(357, 447);
vertex(360, 430);
vertex(363, 418);
vertex(348, 442);
vertex(334, 467);
vertex(339, 453);
vertex(330, 464);
vertex(333, 455);
vertex(334, 426);
vertex(353, 390);
vertex(354, 370);
vertex(350, 350);
vertex(342, 334);
vertex(336, 315);
vertex(322, 297);
vertex(292, 277);
endShape();
// }

// darkest hair {
beginShape();
vertex(320, 253);
vertex(330, 226);
vertex(334, 231);
vertex(346, 228);
vertex(343, 240);
vertex(343, 239);
vertex(335, 240);
vertex(324, 249);
endShape();

beginShape();
vertex(354, 181);
vertex(364, 194);
vertex(359, 192);
vertex(350, 199);
vertex(355, 191);
vertex(353, 184);
endShape();

beginShape();
vertex(372, 207);
vertex(368, 214);
vertex(362, 224);
vertex(365, 224);
vertex(366, 234);
vertex(372, 224);
vertex(384, 224);
vertex(385, 237);
vertex(385, 248);
vertex(392, 241);
vertex(398, 241);
vertex(395, 257);
vertex(404, 246);
vertex(406, 245);
vertex(407, 252);
vertex(417, 237);
vertex(412, 231);
vertex(407, 228);
vertex(395, 224);
vertex(383, 216);
vertex(373, 208);
endShape();
// }

// hair creases {
stroke(10);
beginShape(LINES);
vertex(394, 117);
vertex(377, 112);
vertex(377, 112);
vertex(354, 111);
vertex(354, 111);
vertex(338, 116);
vertex(359, 122);
vertex(376, 121);
vertex(376, 121);
vertex(391, 125);
vertex(391, 125);
vertex(400, 129);
vertex(418, 151);
vertex(400, 145);
vertex(400, 145);
vertex(389, 143);
vertex(389, 143);
vertex(376, 144);
vertex(348, 155);
vertex(366, 156);
vertex(366, 156);
vertex(386, 163);
vertex(392, 170);
vertex(412, 178);
vertex(412, 178);
vertex(428, 194);
vertex(349, 162);
vertex(358, 174);
vertex(358, 174);
vertex(371, 183);
vertex(371, 183);
vertex(380, 196);
vertex(383, 186);
vertex(403, 209);
vertex(403, 209);
vertex(424, 218);
vertex(424, 217);
vertex(429, 226);
vertex(441, 215);
vertex(439, 188);
vertex(450, 187);
vertex(442, 169);
vertex(442, 169);
vertex(424, 152);
vertex(354, 180);
vertex(365, 194);
vertex(372, 206);
vertex(384, 217);
vertex(384, 216);
vertex(388, 218);
vertex(388, 218);
vertex(391, 222);
vertex(391, 222);
vertex(399, 226);
vertex(399, 226);
vertex(412, 230);
vertex(412, 230);
vertex(416, 237);
vertex(406, 228);
vertex(399, 255);
vertex(399, 255);
vertex(393, 268);
vertex(382, 272);
vertex(384, 252);
vertex(384, 252);
vertex(389, 238);
vertex(389, 238);
vertex(391, 221);
vertex(372, 211);
vertex(363, 239);
vertex(363, 240);
vertex(353, 263);
vertex(353, 263);
vertex(353, 278);
vertex(352, 278);
vertex(364, 304);
vertex(348, 228);
vertex(337, 251);
vertex(337, 251);
vertex(321, 264);
vertex(316, 275);
vertex(345, 296);
vertex(345, 296);
vertex(358, 317);
vertex(358, 317);
vertex(359, 327);
vertex(402, 264);
vertex(389, 292);
vertex(376, 280);
vertex(376, 311);
vertex(376, 311);
vertex(382, 329);
vertex(382, 328);
vertex(385, 335);
vertex(385, 335);
vertex(386, 345);
vertex(378, 342);
vertex(371, 335);
vertex(371, 335);
vertex(365, 318);
vertex(365, 318);
vertex(365, 312);
vertex(347, 347);
vertex(356, 361);
vertex(356, 361);
vertex(360, 377);
vertex(360, 377);
vertex(359, 388);
vertex(398, 348);
vertex(400, 373);
vertex(400, 373);
vertex(394, 391);
vertex(393, 391);
vertex(384, 406);
vertex(384, 406);
vertex(373, 440);
vertex(358, 462);
vertex(366, 432);
vertex(362, 398);
vertex(354, 419);
vertex(354, 419);
vertex(344, 436);
vertex(344, 435);
vertex(337, 456);
endShape();

noFill();
beginShape();
vertex(362, 422);
vertex(372, 395);
vertex(373, 365);
vertex(365, 346);
endShape();
//}

// eye {
fill(10,50);
beginShape();
vertex(315, 169);
bezierVertex(315, 165, 311, 157, 302, 153);
vertex(305, 156);
vertex(300, 155);
bezierVertex(304, 158, 309, 162, 315, 169);
endShape();
// }

// eyebrow {
fill(249,231,177);
stroke(10);
beginShape();
vertex(328, 165);
vertex(330, 156);
vertex(326, 148);
vertex(321, 139);
vertex(316, 138);
vertex(312, 142);
vertex(320, 145);
vertex(325, 154);
vertex(327, 161);
endShape(CLOSE);
// }

// ear {
fill(147,126,120);
beginShape();
vertex(327, 212);
vertex(331, 220);
vertex(331, 224);
vertex(334, 228);
vertex(338, 228);
vertex(348, 227);
vertex(358, 225);
vertex(363, 218);
vertex(368, 212);
vertex(371, 206);
vertex(371, 202);
vertex(370, 200);
vertex(364, 195);
vertex(356, 195);
vertex(345, 202);
vertex(338, 209);
vertex(331, 211);
endShape();

fill(117,99,93);
beginShape();
vertex(359, 219);
vertex(356, 221);
vertex(344, 221);
vertex(343, 219);
vertex(343, 215);
vertex(339, 212);
vertex(343, 212);
vertex(348, 209);
vertex(352, 206);
vertex(353, 201);
vertex(359, 199);
vertex(364, 199);
vertex(369, 201);
vertex(368, 209);
endShape();
// }

// beard {
beginShape(LINES);
vertex(359, 206);
vertex(358, 203);
vertex(358, 203);
vertex(356, 202);
vertex(356, 202);
vertex(353, 202);
vertex(333, 218);
vertex(330, 212);
vertex(330, 225);
vertex(331, 220);
vertex(331, 220);
vertex(328, 214);
vertex(328, 225);
vertex(328, 219);
vertex(327, 219);
vertex(324, 215);
vertex(324, 227);
vertex(325, 221);
vertex(325, 222);
vertex(322, 217);
vertex(322, 230);
vertex(322, 223);
vertex(322, 223);
vertex(318, 219);
vertex(316, 235);
vertex(318, 227);
vertex(318, 227);
vertex(315, 221);
vertex(310, 240);
vertex(312, 233);
vertex(312, 233);
vertex(312, 223);
vertex(304, 242);
vertex(308, 232);
vertex(308, 232);
vertex(307, 224);
vertex(300, 237);
vertex(301, 226);
vertex(295, 241);
vertex(297, 225);
vertex(292, 238);
vertex(294, 226);
vertex(288, 238);
vertex(290, 226);
vertex(284, 238);
vertex(287, 226);
vertex(283, 236);
vertex(285, 225);
vertex(280, 237);
vertex(283, 225);
vertex(277, 236);
vertex(281, 223);
vertex(273, 233);
vertex(277, 226);
vertex(277, 226);
vertex(277, 221);
vertex(269, 234);
vertex(274, 222);
vertex(266, 232);
vertex(271, 224);
vertex(262, 233);
vertex(269, 223);
vertex(260, 232);
vertex(267, 220);
vertex(257, 231);
vertex(266, 220);
vertex(253, 229);
vertex(261, 222);
vertex(250, 229);
vertex(260, 219);
vertex(248, 227);
vertex(259, 217);
endShape();
// }

// torso and arm outline {
fill(10);
noStroke();
beginShape();
vertex(159, 555);
bezierVertex(156, 542, 151, 530, 155, 521);
bezierVertex(155, 521, 144, 511, 151, 469);
bezierVertex(151, 466, 153, 464, 153, 457);
bezierVertex(153, 455, 153, 451, 149, 451);
bezierVertex(149, 445, 144, 412, 158, 406);
bezierVertex(154, 404, 150, 402, 152, 395);
bezierVertex(152, 395, 143, 382, 158, 369);
bezierVertex(156, 370, 154, 365, 147, 367);
bezierVertex(144, 365, 136, 361, 139, 356);
bezierVertex(138, 356, 134, 358, 109, 346);
bezierVertex(103, 342, 97, 334, 87, 336);
bezierVertex(85, 335, 75, 330, 79, 315);
bezierVertex(77, 310, 68, 299, 75, 254);
bezierVertex(75, 252, 72, 246, 77, 243);
bezierVertex(76, 230, 76, 221, 78, 218);
bezierVertex(78, 218, 78, 199, 80, 196);
bezierVertex(80, 195, 77, 180, 83, 167);
bezierVertex(83, 167, 78, 164, 83, 153);
bezierVertex(82, 153, 75, 141, 74, 115);
bezierVertex(74, 115, 70, 103, 69, 98);
bezierVertex(69, 98, 57, 93, 54, 78);
bezierVertex(55, 76, 60, 71, 69, 77);
bezierVertex(69, 77, 79, 81, 84, 86);
bezierVertex(84, 86, 95, 90, 83, 77);
bezierVertex(80, 74, 68, 61, 77, 59);
bezierVertex(84, 57, 92, 59, 104, 77);
bezierVertex(104, 77, 115, 85, 108, 68);
bezierVertex(108, 65, 106, 54, 96, 50);
bezierVertex(96, 49, 90, 43, 101, 42);
bezierVertex(104, 43, 115, 50, 121, 56);
bezierVertex(122, 56, 130, 64, 127, 79);
bezierVertex(129, 81, 137, 86, 135, 71);
bezierVertex(135, 69, 138, 64, 127, 50);
bezierVertex(127, 49, 123, 41, 132, 40);
bezierVertex(136, 42, 144, 56, 148, 68);
bezierVertex(148, 84, 146, 96, 145, 104);
bezierVertex(144, 109, 152, 105, 152, 113);
bezierVertex(154, 123, 151, 132, 134, 145);
bezierVertex(129, 153, 129, 166, 132, 175);
bezierVertex(133, 183, 135, 198, 131, 200);
bezierVertex(131, 200, 138, 205, 137, 216);
bezierVertex(137, 215, 148, 235, 145, 242);
bezierVertex(145, 242, 155, 241, 154, 265);
bezierVertex(154, 267, 152, 277, 163, 274);
bezierVertex(169, 274, 178, 275, 182, 271);
bezierVertex(182, 271, 198, 266, 211, 275);
bezierVertex(218, 271, 233, 258, 266, 269);
bezierVertex(266, 276, 266, 276, 267, 276);
bezierVertex(270, 276, 292, 275, 304, 284);
bezierVertex(314, 291, 333, 303, 340, 330);
bezierVertex(347, 343, 359, 378, 348, 399);
bezierVertex(338, 423, 335, 428, 334, 436);
bezierVertex(334, 446, 335, 455, 329, 465);
bezierVertex(337, 456, 333, 467, 333, 471);
bezierVertex(336, 464, 351, 438, 361, 421);
bezierVertex(355, 449, 348, 477, 344, 483);
bezierVertex(336, 487, 328, 501, 322, 512);
bezierVertex(322, 512, 326, 517, 310, 552);
bezierVertex(304, 559, 239, 581, 160, 556);
endShape();
// }

// dark grey on torso {
fill(36,39,48);
beginShape();
vertex(314, 437);
bezierVertex(308, 430, 294, 425, 287, 400);
bezierVertex(287, 400, 271, 395, 246, 380);
bezierVertex(246, 380, 232, 378, 220, 373);
bezierVertex(216, 375, 206, 378, 186, 377);
bezierVertex(172, 340, 170, 306, 205, 283);
bezierVertex(205, 283, 215, 283, 228, 290);
bezierVertex(228, 290, 254, 269, 285, 276);
bezierVertex(285, 276, 314, 284, 330, 307);
bezierVertex(333, 312, 339, 319, 339, 328);
bezierVertex(344, 340, 365, 386, 316, 436);
endShape();

beginShape();
vertex(298, 447);
bezierVertex(296, 441, 285, 402, 241, 388);
bezierVertex(236, 398, 222, 407, 181, 414);
bezierVertex(190, 441, 193, 481, 200, 495);
bezierVertex(201, 516, 195, 537, 197, 546);
bezierVertex(226, 545, 251, 545, 260, 545);
bezierVertex(260, 545, 267, 532, 264, 517);
bezierVertex(264, 517, 260, 474, 297, 448);
endShape();
// }

// light red on arm {
fill(195,78,78);
beginShape();
vertex(206, 282);
bezierVertex(202, 280, 186, 273, 153, 287);
bezierVertex(153, 287, 152, 279, 144, 283);
bezierVertex(144, 283, 145, 275, 148, 267);
bezierVertex(148, 267, 152, 253, 142, 242);
bezierVertex(142, 242, 143, 235, 138, 225);
bezierVertex(134, 217, 128, 211, 132, 197);
bezierVertex(130, 182, 130, 172, 128, 166);
bezierVertex(121, 161, 101, 160, 85, 165);
bezierVertex(82, 169, 81, 188, 82, 199);
bezierVertex(82, 207, 82, 216, 79, 222);
bezierVertex(79, 222, 77, 229, 77, 294);
bezierVertex(81, 310, 86, 319, 145, 343);
bezierVertex(181, 355, 198, 353, 198, 353);
bezierVertex(197, 353, 191, 340, 184, 324);
bezierVertex(184, 324, 178, 310, 189, 302);
bezierVertex(197, 292, 202, 290, 205, 284);
endShape();

beginShape();
vertex(88, 157);
bezierVertex(81, 146, 78, 131, 76, 115);
bezierVertex(76, 115, 76, 101, 67, 93);
bezierVertex(67, 93, 67, 86, 74, 83);
bezierVertex(74, 83, 82, 93, 92, 90);
bezierVertex(92, 90, 94, 84, 84, 73);
bezierVertex(86, 70, 91, 67, 97, 71);
bezierVertex(97, 71, 103, 86, 113, 81);
bezierVertex(113, 81, 112, 65, 106, 57);
bezierVertex(106, 57, 109, 52, 116, 53);
bezierVertex(116, 53, 127, 61, 125, 79);
bezierVertex(125, 79, 125, 83, 130, 84);
bezierVertex(132, 84, 136, 81, 135, 72);
bezierVertex(135, 72, 135, 61, 140, 61);
bezierVertex(140, 61, 142, 64, 146, 69);
bezierVertex(146, 69, 147, 80, 143, 99);
bezierVertex(141, 111, 145, 121, 141, 137);
bezierVertex(141, 137, 132, 144, 127, 153);
bezierVertex(112, 165, 99, 164, 91, 159);
endShape();
// }

// dark red on arm {
fill(109,43,48);
beginShape();
vertex(83, 200);
vertex(84, 195);
bezierVertex(94, 196, 108, 199, 128, 196);
bezierVertex(131, 207, 122, 212, 93, 211);
endShape();

beginShape();
vertex(145, 273);
bezierVertex(137, 276, 114, 293, 130, 297);
bezierVertex(132, 297, 140, 295, 144, 282);
endShape();

beginShape();
vertex(150, 284);
bezierVertex(145, 291, 142, 296, 148, 300);
bezierVertex(148, 300, 156, 297, 155, 286);
bezierVertex(155, 286, 151, 288, 151, 284);
endShape();

beginShape();
vertex(142, 245);
bezierVertex(134, 255, 127, 279, 120, 283);
bezierVertex(100, 288, 85, 282, 82, 277);
bezierVertex(78, 269, 79, 255, 81, 254);
bezierVertex(81, 254, 84, 279, 96, 279);
bezierVertex(96, 279, 124, 283, 124, 261);
bezierVertex(124, 261, 126, 250, 140, 241);
endShape();

beginShape();
vertex(176, 282);
bezierVertex(180, 291, 182, 312, 169, 341);
bezierVertex(169, 341, 173, 345, 192, 340);
bezierVertex(192, 340, 196, 350, 201, 360);
bezierVertex(201, 360, 204, 366, 193, 377);
bezierVertex(193, 377, 177, 381, 154, 364);
bezierVertex(143, 359, 134, 354, 116, 346);
bezierVertex(110, 342, 103, 338, 96, 334);
bezierVertex(90, 332, 85, 330, 82, 318);
bezierVertex(81, 309, 77, 299, 77, 295);
bezierVertex(77, 295, 87, 312, 103, 311);
bezierVertex(103, 311, 119, 304, 141, 328);
bezierVertex(141, 328, 149, 325, 162, 335);
bezierVertex(172, 304, 172, 294, 173, 283);
endShape();

beginShape();
vertex(80, 104);
bezierVertex(80, 115, 81, 133, 87, 145);
bezierVertex(87, 145, 111, 141, 130, 139);
bezierVertex(130, 139, 140, 140, 141, 101);
bezierVertex(141, 101, 142, 93, 128, 94);
bezierVertex(128, 94, 105, 92, 81, 103);
endShape();

beginShape();
vertex(89, 133);
bezierVertex(88, 136, 84, 146, 103, 143);
bezierVertex(103, 143, 126, 141, 133, 135);
bezierVertex(133, 135, 136, 129, 136, 123);
bezierVertex(136, 123, 138, 118, 136, 111);
bezierVertex(136, 111, 140, 94, 126, 98);
bezierVertex(126, 98, 98, 93, 83, 112);
bezierVertex(83, 112, 81, 121, 106, 111);
bezierVertex(106, 111, 124, 105, 134, 108);
bezierVertex(134, 110, 133, 113, 126, 114);
bezierVertex(126, 114, 100, 119, 86, 122);
bezierVertex(86, 122, 82, 136, 109, 124);
bezierVertex(109, 124, 120, 124, 130, 121);
bezierVertex(130, 121, 134, 125, 120, 130);
bezierVertex(120, 130, 108, 132, 91, 134);
endShape();

beginShape();
vertex(127, 128);
bezierVertex(119, 128, 102, 131, 89, 133);
bezierVertex(89, 133, 110, 135, 127, 130);
endShape();

beginShape();
vertex(133, 113);
bezierVertex(123, 112, 106, 116, 88, 121);
bezierVertex(88, 121, 116, 120, 132, 113);
endShape();

beginShape();
vertex(134, 101);
bezierVertex(130, 99, 98, 97, 86, 107);
bezierVertex(88, 108, 104, 99, 133, 101);
endShape();

beginShape();
vertex(71, 96);
bezierVertex(62, 87, 57, 81, 69, 79);
vertex(79, 85);
bezierVertex(76, 86, 70, 87, 71, 95);
endShape();

beginShape();
vertex(87, 78);
vertex(83, 73);
bezierVertex(80, 71, 78, 61, 88, 63);
bezierVertex(92, 66, 96, 71, 96, 71);
bezierVertex(96, 71, 88, 73, 88, 78);
endShape();

beginShape();
vertex(117, 54);
bezierVertex(115, 52, 109, 47, 105, 55);
bezierVertex(106, 56, 111, 66, 111, 66);
bezierVertex(111, 66, 105, 54, 116, 54);
endShape();

beginShape();
vertex(137, 67);
bezierVertex(135, 62, 127, 51, 140, 55);
bezierVertex(142, 59, 143, 63, 146, 71);
bezierVertex(146, 71, 138, 61, 138, 67);
endShape();

beginShape();
vertex(140, 138);
bezierVertex(143, 135, 152, 129, 151, 115);
bezierVertex(151, 115, 152, 104, 143, 110);
bezierVertex(143, 110, 140, 114, 139, 121);
bezierVertex(139, 121, 144, 116, 139, 137);
endShape();
// }

// creases on arm {
stroke(10,100);
noFill();

beginShape();
vertex(92, 278);
bezierVertex(91, 283, 89, 288, 96, 304);
bezierVertex(96, 304, 100, 308, 99, 318);
bezierVertex(99, 318, 100, 326, 111, 321);
bezierVertex(112, 322, 121, 323, 132, 335);
bezierVertex(139, 339, 150, 346, 155, 347);
bezierVertex(168, 356, 182, 361, 201, 367);
endShape();

beginShape();
vertex(168, 305);
bezierVertex(165, 305, 154, 309, 135, 296);
bezierVertex(135, 296, 121, 303, 117, 277);
endShape();

stroke(10,170);
beginShape();
vertex(95, 103);
bezierVertex(94, 99, 91, 91, 83, 90);
endShape();

beginShape();
vertex(111, 92);
bezierVertex(111, 85, 100, 81, 99, 82);
endShape();

beginShape();
vertex(127, 92);
bezierVertex(128, 88, 129, 80, 119, 83);
endShape();

noStroke();
// }

// dark grey armbands {
fill(36,39,48);
beginShape();
vertex(177, 279);
bezierVertex(177, 286, 180, 325, 151, 368);
bezierVertex(151, 368, 147, 369, 138, 362);
bezierVertex(138, 362, 137, 358, 139, 357);
bezierVertex(139, 357, 141, 360, 153, 341);
bezierVertex(153, 341, 167, 313, 164, 283);
bezierVertex(164, 283, 169, 277, 177, 279);
endShape();

beginShape();
vertex(135, 216);
bezierVertex(132, 221, 108, 237, 79, 219);
bezierVertex(79, 219, 79, 209, 80, 200);
bezierVertex(80, 200, 107, 214, 130, 200);
bezierVertex(130, 200, 134, 209, 135, 216);
endShape();

beginShape();
vertex(77, 245);
bezierVertex(80, 250, 85, 251, 88, 271);
bezierVertex(88, 271, 101, 282, 115, 275);
bezierVertex(115, 275, 119, 273, 123, 250);
bezierVertex(124, 249, 134, 246, 141, 235);
bezierVertex(141, 235, 143, 239, 143, 244);
bezierVertex(143, 244, 130, 249, 123, 277);
bezierVertex(123, 277, 102, 294, 81, 276);
bezierVertex(81, 276, 79, 265, 80, 255);
bezierVertex(80, 255, 74, 254, 75, 244);
endShape();

beginShape();
vertex(128, 167);
bezierVertex(123, 171, 108, 182, 83, 168);
bezierVertex(83, 168, 79, 163, 87, 154);
bezierVertex(87, 154, 112, 157, 128, 150);
bezierVertex(128, 150, 128, 159, 128, 167);
endShape();

beginShape();
vertex(80, 104);
bezierVertex(80, 115, 81, 133, 87, 145);
bezierVertex(87, 145, 111, 141, 130, 139);
bezierVertex(130, 139, 140, 140, 141, 101);
bezierVertex(141, 101, 142, 93, 128, 94);
bezierVertex(128, 94, 105, 92, 81, 103);
endShape();
// }

// med grey {
fill(57,60,69);
beginShape();
vertex(326, 308);
bezierVertex(330, 314, 331, 321, 318, 328);
bezierVertex(290, 333, 262, 338, 243, 322);
bezierVertex(239, 311, 237, 303, 234, 298);
bezierVertex(234, 298, 227, 288, 241, 285);
bezierVertex(257, 279, 295, 270, 326, 308);
endShape();

beginShape();
vertex(323, 412);
bezierVertex(329, 395, 333, 384, 334, 380);
bezierVertex(334, 380, 338, 367, 324, 379);
bezierVertex(317, 384, 301, 386, 311, 401);
bezierVertex(316, 411, 322, 421, 322, 412);
endShape();

beginShape();
vertex(215, 302);
bezierVertex(209, 315, 219, 323, 227, 342);
bezierVertex(228, 345, 237, 357, 222, 349);
bezierVertex(215, 347, 200, 336, 193, 341);
bezierVertex(189, 332, 176, 308, 204, 291);
bezierVertex(204, 291, 203, 280, 218, 287);
bezierVertex(219, 291, 218, 296, 217, 299);
endShape();

beginShape();
vertex(176, 282);
bezierVertex(176, 293, 178, 312, 164, 338);
bezierVertex(161, 337, 155, 336, 162, 326);
bezierVertex(164, 320, 170, 312, 168, 288);
bezierVertex(168, 288, 165, 280, 175, 283);
endShape();

beginShape();
vertex(142, 236);
vertex(143, 245);
bezierVertex(133, 247, 125, 259, 120, 275);
bezierVertex(112, 279, 99, 283, 88, 275);
bezierVertex(84, 268, 81, 254, 78, 248);
bezierVertex(78, 248, 84, 250, 88, 271);
bezierVertex(88, 271, 99, 281, 116, 275);
bezierVertex(116, 275, 120, 263, 124, 251);
bezierVertex(124, 251, 135, 243, 141, 236);
endShape();

beginShape();
vertex(136, 213);
vertex(130, 219);
vertex(129, 216);
bezierVertex(124, 217, 103, 225, 80, 212);
vertex(80, 201);
bezierVertex(81, 201, 105, 216, 130, 201);
bezierVertex(130, 201, 134, 206, 135, 212);
endShape();

beginShape();
vertex(128, 151);
vertex(128, 166);
vertex(116, 168);
vertex(96, 168);
vertex(86, 162);
vertex(86, 156);
bezierVertex(88, 155, 113, 158, 127, 151);
endShape();

beginShape();
vertex(89, 133);
bezierVertex(88, 136, 84, 146, 103, 143);
bezierVertex(103, 143, 126, 141, 133, 135);
bezierVertex(133, 135, 136, 129, 136, 123);
bezierVertex(136, 123, 138, 118, 136, 111);
bezierVertex(136, 111, 140, 94, 126, 98);
bezierVertex(126, 98, 98, 93, 83, 112);
bezierVertex(83, 112, 81, 121, 106, 111);
bezierVertex(106, 111, 124, 105, 134, 108);
bezierVertex(134, 110, 133, 113, 126, 114);
bezierVertex(126, 114, 100, 119, 86, 122);
bezierVertex(86, 122, 82, 136, 109, 124);
bezierVertex(109, 124, 120, 124, 130, 121);
bezierVertex(130, 121, 134, 125, 120, 130);
bezierVertex(120, 130, 108, 132, 91, 134);
endShape();
// }

// light grey {
fill(108,111,120);
beginShape();
vertex(333, 323);
bezierVertex(332, 312, 324, 296, 290, 280);
bezierVertex(286, 279, 269, 272, 246, 282);
bezierVertex(238, 285, 232, 289, 232, 289);
bezierVertex(232, 289, 249, 281, 256, 282);
bezierVertex(256, 282, 244, 293, 254, 300);
bezierVertex(254, 300, 268, 314, 287, 299);
bezierVertex(287, 299, 296, 293, 282, 282);
bezierVertex(282, 282, 314, 291, 332, 322);
endShape();

beginShape();
vertex(221, 499);
bezierVertex(219, 499, 214, 498, 211, 528);
bezierVertex(212, 536, 214, 516, 221, 500);
endShape();

beginShape();
vertex(194, 417);
bezierVertex(192, 417, 186, 415, 191, 425);
bezierVertex(194, 433, 195, 440, 201, 435);
bezierVertex(198, 429, 197, 425, 195, 419);
endShape();

beginShape();
vertex(218, 289);
bezierVertex(216, 288, 214, 285, 208, 286);
bezierVertex(208, 286, 208, 291, 191, 305);
bezierVertex(191, 305, 182, 313, 192, 334);
bezierVertex(190, 335, 186, 327, 184, 317);
bezierVertex(184, 313, 187, 307, 191, 301);
bezierVertex(196, 296, 201, 293, 204, 285);
bezierVertex(206, 282, 214, 282, 220, 288);
endShape();

beginShape();
vertex(158, 336);
bezierVertex(161, 329, 171, 312, 169, 284);
bezierVertex(169, 284, 171, 282, 175, 282);
bezierVertex(176, 281, 176, 278, 172, 279);
bezierVertex(172, 279, 163, 280, 166, 289);
bezierVertex(166, 289, 168, 307, 155, 335);
endShape();


beginShape();
vertex(127, 128);
bezierVertex(119, 128, 102, 131, 89, 133);
bezierVertex(89, 133, 110, 135, 127, 130);
endShape();

beginShape();
vertex(133, 113);
bezierVertex(123, 112, 106, 116, 88, 121);
bezierVertex(88, 121, 116, 120, 132, 113);
endShape();

beginShape();
vertex(134, 101);
bezierVertex(130, 99, 98, 97, 86, 107);
bezierVertex(88, 108, 104, 99, 133, 101);
endShape();
// }

// light red on torso {
fill(195, 78, 78);
beginShape();
vertex(159, 370);
bezierVertex(175, 379, 192, 389, 225, 381);
bezierVertex(225, 381, 223, 386, 235, 387);
bezierVertex(235, 387, 214, 403, 183, 403);
bezierVertex(183, 403, 189, 429, 193, 440);
bezierVertex(212, 436, 250, 430, 258, 429);
bezierVertex(258, 429, 262, 441, 256, 451);
bezierVertex(256, 451, 232, 440, 192, 481);
bezierVertex(196, 487, 198, 518, 191, 551);
bezierVertex(180, 551, 168, 552, 161, 545);
bezierVertex(158, 536, 157, 528, 158, 522);
bezierVertex(158, 522, 147, 509, 155, 466);
bezierVertex(155, 466, 158, 461, 154, 453);
bezierVertex(154, 453, 146, 428, 159, 409);
bezierVertex(162, 406, 159, 398, 154, 389);
bezierVertex(152, 384, 153, 378, 157, 376);
bezierVertex(157, 376, 158, 373, 160, 371);
endShape();
// }

// dark red on torso {
fill(109, 43, 48);
beginShape();
vertex(153, 380);
vertex(155, 383);
bezierVertex(160, 381, 173, 381, 193, 392);
bezierVertex(193, 392, 218, 394, 220, 390);
bezierVertex(223, 390, 230, 390, 236, 387);
bezierVertex(238, 387, 242, 382, 244, 374);
bezierVertex(249, 375, 250, 379, 256, 379);
bezierVertex(256, 379, 240, 390, 238, 410);
bezierVertex(238, 410, 226, 415, 188, 417);
bezierVertex(188, 417, 193, 431, 195, 439);
bezierVertex(195, 439, 201, 437, 210, 434);
bezierVertex(210, 434, 211, 436, 212, 438);
bezierVertex(212, 438, 200, 457, 193, 470);
bezierVertex(194, 471, 196, 473, 196, 473);
bezierVertex(198, 468, 206, 452, 238, 444);
bezierVertex(238, 444, 246, 447, 254, 447);
bezierVertex(254, 447, 258, 441, 258, 432);
bezierVertex(258, 432, 255, 428, 243, 433);
bezierVertex(229, 435, 212, 438, 212, 438);
bezierVertex(212, 438, 212, 437, 210, 434);
bezierVertex(210, 434, 232, 433, 248, 427);
bezierVertex(248, 427, 261, 422, 262, 431);
bezierVertex(262, 431, 270, 434, 262, 475);
bezierVertex(258, 475, 251, 467, 243, 455);
bezierVertex(243, 455, 224, 468, 203, 479);
bezierVertex(206, 483, 212, 490, 204, 531);
bezierVertex(204, 534, 202, 543, 197, 554);
bezierVertex(186, 554, 165, 553, 160, 552);
bezierVertex(160, 552, 160, 545, 188, 543);
bezierVertex(188, 543, 190, 532, 186, 526);
bezierVertex(186, 526, 168, 530, 157, 518);
bezierVertex(157, 518, 155, 514, 152, 509);
bezierVertex(154, 509, 172, 511, 184, 510);
bezierVertex(184, 510, 200, 489, 176, 476);
bezierVertex(173, 473, 166, 466, 155, 466);
bezierVertex(155, 466, 156, 462, 156, 456);
bezierVertex(156, 456, 149, 453, 152, 442);
bezierVertex(152, 442, 171, 437, 182, 445);
bezierVertex(182, 445, 188, 444, 191, 445);
bezierVertex(191, 445, 188, 434, 182, 420);
bezierVertex(182, 420, 166, 424, 158, 410);
bezierVertex(160, 406, 160, 403, 160, 403);
bezierVertex(160, 403, 152, 401, 156, 398);
bezierVertex(156, 398, 151, 393, 152, 382);
endShape();
// }

// lines on torso {
stroke(10);
noFill();
beginShape();
vertex(246, 375);
vertex(228, 399);
vertex(179, 406);
vertex(173, 407);
vertex(155, 397);
endShape();

beginShape();
vertex(249, 379);
vertex(231, 404);
vertex(222, 407);
vertex(172, 412);
vertex(158, 404);
endShape();

beginShape();
vertex(255, 381);
vertex(244, 395);
vertex(236, 410);
vertex(193, 417);
vertex(171, 416);
vertex(163, 412);
vertex(160, 408);
endShape();

beginShape();
vertex(188, 417);
vertex(195, 438);
vertex(205, 436);
vertex(198, 454);
vertex(189, 468);
vertex(182, 463);
vertex(170, 456);
vertex(163, 453);
vertex(155, 454);
vertex(157, 459);
vertex(168, 461);
vertex(186, 471);
vertex(197, 482);
vertex(200, 491);
vertex(200, 512);
vertex(197, 525);
vertex(157, 521);
vertex(157, 524);
vertex(197, 527);
vertex(192, 549);
endShape();

beginShape();
vertex(156, 464);
vertex(168, 467);
vertex(179, 473);
vertex(188, 480);
vertex(193, 496);
vertex(189, 508);
vertex(177, 512);
vertex(153, 510);
endShape();

beginShape();
vertex(200, 477);
vertex(192, 469);
vertex(200, 457);
vertex(210, 438);
vertex(218, 438);
vertex(255, 429);
vertex(259, 432);
vertex(263, 440);
vertex(261, 466);
vertex(258, 468);
vertex(243, 455);
vertex(241, 452);
vertex(201, 476);
endShape();
// }

// }

noStroke();
for (var i = 0; i <230; i+=2) {
    fill(lerpColor(color(255,0),color(255,200),i/260));
    rect(0,420+i,width,20);
}

fill(0);
ellipse(520,520,110,110);
logo(620, 625, 2.9);

var graphic = get();

draw = function() {
 background(255);

pushMatrix();
translate(0,-3 -sin(frameCount*2)*3);
fill(10);
beginShape();
vertex(218, 133);
bezierVertex(222, 146, 222 + sin(frameCount*2)*5, 167, 218 + sin(frameCount*2)*5, 181);
bezierVertex(213 + sin(frameCount*2)*5, 191, 224 + sin(frameCount*2)*5, 197, 231 + sin(frameCount*2)*5, 182);
bezierVertex(237 + sin(frameCount*2)*5, 168, 242 + sin(frameCount*2)*2.5, 146, 234, 124);
endShape();

fill(165,123,135);
beginShape();
vertex(223, 139);
bezierVertex(224, 149, 224, 171, 220 + sin(frameCount*2)*5, 182);
bezierVertex(216 + sin(frameCount*2)*5, 189, 222 + sin(frameCount*2)*5, 194, 232 + sin(frameCount*2)*5, 176);
bezierVertex(236 + sin(frameCount*2)*5, 161, 239 + sin(frameCount*2)*2, 136, 232, 131);
endShape();

fill(235, 197, 209);
beginShape();
vertex(226, 137);
bezierVertex(226, 186, 219 + sin(frameCount*2)*2, 181, 222 + sin(frameCount*2)*2, 170);
bezierVertex(224 + sin(frameCount*2)*2, 160, 223 + sin(frameCount*2)*2, 147, 221, 128);
endShape();

stroke(10);
beginShape();
vertex(236, 135);
vertex(233 + sin(frameCount*2)*3, 150);
endShape();
noStroke();
popMatrix();

image(graphic,0,0);
};