/**
yayyy first day of fall :D

the leaves and mushrooms in the background will actually be featured in my subpage's quote page. you know what else can be featured in my subpage's quote page? whatever interesting/profound/funny quote you can find from yourself, another KA user, or anywhere else :D (preferably from yourself or another KA user, i've already got a few from other sources)
if you want to submit a quote for consideration, check out the quotes thread at my subpage, found here: https://www.khanacademy.org/computer-programming/katites-sub-page/6033337831440384

that reads so much like a sponsorship. this program is sponsored by my subpage's quotes page



anyway it's the first day of fall!! was originally intending to do a different project, which i started, but quickly realized that i would not be able to get it done in time. so instead i used the leaf/mushroom border i'd already made and included a nice little cat (which took me about an hour lol) :D

the cat's name is calabaza (pumpkin in spanish), thanks to Pomni the Jester

references used:
general shape of the maple leaf (from google)
mushroom design (from a notebook i had, the one with the froges)
cat design (from pinterest)

tools used: 
https://www.khanacademy.org/computer-programming/with-translate-and-scale-added/6137953182466048
for the maple leaf shape

**/

{
    var darkred = color(105, 7, 8);
    var mediumred = color(158, 25, 25);
    var lightred = color(209, 60, 60);
    var darkbrown = color(109, 63, 31);
    var mediumbrown = color(161, 68, 25);
    var lightbrown = color(207, 98, 46);
    var darkgold = color(188, 150, 40);
    var lightgold = color(228, 183, 51);
}

function mapleleaf(x, y, w, h, r, color1, color2) {
    pushMatrix();
    translate(x, y);
    scale(w, h);
    rotate(r);
    noStroke();
    fill(color1);
    {
        pushMatrix();
        translate(-179, -213); // center it because i have decided to start using transformations properly

        beginShape();
        vertex(196, 240);
        bezierVertex(205, 240, 215, 244, 220, 246);
        vertex(224, 241);
        vertex(229, 241);
        vertex(231, 236);
        bezierVertex(233, 233, 238, 233, 241, 237);
        bezierVertex(242, 233, 243, 230, 239, 228);
        vertex(246, 229);
        vertex(246, 225);
        bezierVertex(248, 225, 253, 224, 257, 227);
        vertex(255, 221);
        bezierVertex(257, 216, 264, 214, 271, 216);
        vertex(270, 208);
        bezierVertex(280, 203, 276, 201, 271, 202);
        vertex(269, 194);
        vertex(264, 197);
        vertex(260, 195);
        vertex(260, 200);
        bezierVertex(253, 202, 248, 200, 248, 196);
        bezierVertex(244, 197, 243, 201, 242, 204);
        vertex(239, 198);
        bezierVertex(236, 197, 231, 199, 226, 202);
        bezierVertex(225, 194, 226, 181, 230, 184);
        vertex(230, 175);
        vertex(237, 170);
        vertex(234, 163);
        bezierVertex(240, 162, 244, 157, 243, 155);
        vertex(242, 148);
        bezierVertex(247, 147, 248, 143, 246, 138);
        vertex(239, 136);
        bezierVertex(239, 141, 234, 144, 230, 141);
        vertex(231, 149);
        vertex(225, 149);
        vertex(224, 165);
        bezierVertex(220, 161, 217, 161, 216, 163);
        bezierVertex(216, 173, 208, 178, 205, 173);
        vertex(199, 174);
        bezierVertex(203, 188, 187, 192, 189, 178);
        vertex(182, 177);
        vertex(186, 169);
        bezierVertex(175, 165, 175, 158, 179, 160);
        vertex(179, 156);
        vertex(174, 153);
        bezierVertex(171, 149, 176, 144, 179, 140);
        vertex(176, 138);
        bezierVertex(170, 143, 163, 143, 170, 137);
        vertex(168, 125);
        vertex(164, 129);
        vertex(160, 129);
        bezierVertex(160, 135, 159, 138, 152, 138);
        vertex(158, 144);
        vertex(153, 149);
        vertex(156, 157);
        vertex(152, 161);
        vertex(154, 164);
        vertex(156, 168);
        bezierVertex(152, 168, 152, 174, 157, 178);
        vertex(158, 183);
        vertex(155, 185);
        vertex(150, 184);
        vertex(154, 193);
        bezierVertex(144, 191, 141, 187, 141, 179);
        vertex(132, 178);
        vertex(133, 176);
        vertex(124, 173);
        bezierVertex(124, 170, 123, 166, 119, 164);
        vertex(118, 170);
        bezierVertex(112, 169, 110, 165, 109, 158);
        vertex(104, 156);
        bezierVertex(103, 162, 99, 161, 95, 157);
        vertex(93, 160);
        vertex(90, 160);
        vertex(91, 165);
        vertex(96, 165);
        vertex(97, 173);
        vertex(103, 175);
        bezierVertex(101, 182, 105, 183, 108, 183);
        vertex(106, 188);
        vertex(112, 189);
        vertex(112, 194);
        bezierVertex(117, 193, 120, 197, 113, 201);
        vertex(114, 205);
        bezierVertex(121, 203, 129, 204, 130, 210);
        vertex(129, 219);
        bezierVertex(124, 220, 122, 218, 121, 216);
        vertex(118, 219);
        vertex(118, 224);
        bezierVertex(113, 227, 108, 225, 107, 221);
        vertex(105, 233);
        bezierVertex(103, 234, 100, 234, 96, 232);
        vertex(96, 235);
        vertex(90, 237);
        vertex(90, 241);
        bezierVertex(96, 240, 98, 242, 96, 251);
        bezierVertex(100, 253, 107, 249, 109, 245);
        vertex(112, 251);
        vertex(115, 252);
        bezierVertex(120, 249, 124, 245, 125, 242);
        vertex(126, 257);
        vertex(131, 256);
        vertex(134, 248);
        bezierVertex(137, 248, 141, 247, 141, 251);
        vertex(145, 249);
        bezierVertex(150, 242, 155, 241, 162, 248);
        vertex(170, 250);
        bezierVertex(173, 256, 176, 254, 186, 241);
        vertex(198, 238);
        endShape();
        popMatrix();
    } // :)
    // over 100 lines for one shape is crazy lol
    // i'm so glad i used a tool for that

    stroke(color2);
    strokeWeight(3);
    bezier(18, 56, -15, -35, -11, -27, -15, -79);
    bezier(3, 22, 49, -4, 28, 17, 87, -9);
    bezier(3, 22, 40, -50, 33, -16, 56, -60);
    bezier(3, 22, -32, -17, -19, 10, -80, -48);
    bezier(3, 22, -51, 17, -34, 17, -78, 26);

    strokeWeight(2);
    line(14, 17, 33, 25);
    line(20, 12, 28, 2);
    line(34, 10, 46, 17);
    line(41, 6, 50, -6);
    line(53, 5, 64, 11);
    line(59, 0, 67, -8);
    line(68, 0, 76, 2);
    line(77, -6, 80, -10);

    line(9, 10, 3, -6);
    line(15, 0, 35, -5);
    line(19, -10, 14, -21);
    line(27, -17, 38, -20);
    line(31, -26, 29, -35);
    line(38, -34, 48, -37);
    line(43, -41, 40, -46);
    line(52, -52, 58, -54);
    line(51, -54, 51, -58);
    line(56, -60, 61, -67);

    line(0, 10, -12, -3);
    line(-2, -2, 4, -17);
    line(-6, -16, -19, -26);
    line(-9, -32, -2, -45);
    line(-12, -44, -21, -50);
    line(-14, -53, -7, -68);
    line(-14, -66, -21, -75);

    line(-7, 14, -25, 9);
    line(-11, 8, -14, -5);
    line(-20, 1, -33, 2);
    line(-29, -8, -30, -19);
    line(-40, -14, -56, -13);
    line(-48, -22, -48, -30);
    line(-56, -24, -65, -25);
    line(-60, -32, -58, -44);
    line(-67, -36, -74, -37);
    line(-74, -45, -72, -50);

    line(-5, 20, -12, 32);
    line(-15, 20, -22, 13);
    line(-24, 20, -34, 30);
    line(-34, 19, -42, 8);
    line(-42, 20, -50, 30);
    line(-53, 19, -58, 10);
    line(-60, 22, -62, 30);
    line(-67, 22, -71, 18);
    line(-72, 26, -78, 32);

    popMatrix();
}

function smallleaf(x, y, w, h, r, color1, color2) {
    pushMatrix();
    translate(x, y);
    scale(w, h);
    rotate(r);
    noStroke();
    fill(color1);
    beginShape();
    vertex(0, -69);
    bezierVertex(-3, -21, -66, 55, 0, 84);
    vertex(1, 96);
    vertex(3, 96);
    vertex(5, 86);
    bezierVertex(62, 41, 27, -59, 0, -69);
    endShape();

    stroke(color2);
    strokeWeight(3);
    bezier(2, 96, 3, 45, 19, 24, 7, -41);

    strokeWeight(2);
    line(2, 70, -15, 52);
    line(3, 65, 26, 37);
    line(6, 43, -18, 19);
    line(10, 32, 23, 9);
    line(9, 11, -9, -10);
    line(10, -5, 20, -21);
    line(8, -21, -1, -33);
    line(8, -30, 16, -40);

    popMatrix();
}

function otherleaf(x, y, w, h, r, color1, color2) {
    pushMatrix();
    translate(x, y);
    scale(w, h);
    rotate(r);
    noStroke();
    fill(color1);
    beginShape();
    vertex(0, 25);
    bezierVertex(36, 24, 69, 9, 110, -30);
    bezierVertex(95, -30, 73, -32, 45, -24);
    bezierVertex(57, -51, 62, -60, 60, -94);
    bezierVertex(42, -66, 36, -59, 27, -52);
    bezierVertex(17, -73, 21, -76, 0, -134);
    bezierVertex(-3, -84, -8, -59, -9, -42);
    bezierVertex(-27, -71, -40, -76, -59, -90);
    bezierVertex(-57, -81, -50, -45, -32, -19);
    bezierVertex(-40, -22, -65, -28, -110, -29);
    bezierVertex(-80, 14, -50, 26, 0, 25);
    endShape();

    stroke(color2);
    strokeWeight(3);
    bezier(0, 32, -10, -35, 7, -27, 4, -103);
    bezier(-2, 12, 49, -4, 28, -3, 96, -24);
    bezier(-2, 12, 49, -50, 33, -31, 53, -70);
    bezier(-2, 12, -32, -30, -1, -3, -48, -75);
    bezier(-2, 12, -51, 3, -24, 9, -100, -23);

    strokeWeight(2);

    line(6, 8, 18, 17);
    line(18, 4, 22, -5);
    line(28, 3, 39, 12);
    line(37, -4, 41, -14);
    line(48, -5, 58, -1);
    line(57, -10, 62, -21);
    line(68, -13, 76, -12);
    line(77, -20, 80, -25);

    line(4, 4, 3, -12);
    line(11, -5, 29, -12);
    line(21, -16, 18, -29);
    line(28, -21, 38, -23);
    line(31, -29, 29, -42);
    line(38, -40, 49, -43);
    line(43, -52, 40, -59);
    line(49, -60, 56, -64);
    line(51, -69, 53, -79);

    line(-2, 0, -9, -12);
    line(-2, -14, 12, -26);
    line(-2, -26, -9, -36);
    line(0, -37, 11, -45);
    line(1, -52, -3, -59);
    line(4, -60, 11, -71);
    line(3, -74, -3, -84);
    line(4, -82, 10, -95);
    line(3, -98, 0, -105);

    line(-12, 0, -25, -6);
    line(-17, -11, -8, -25);
    line(-21, -22, -31, -28);
    line(-23, -32, -19, -45);
    line(-28, -42, -40, -49);
    line(-34, -54, -33, -63);
    line(-42, -63, -49, -66);

    line(-12, 11, -25, 17);
    line(-19, 10, -28, -3);
    line(-31, 7, -46, 16);
    line(-41, 1, -48, -12);
    line(-53, 0, -64, 5);
    line(-61, -7, -68, -20);
    line(-72, -10, -84, -6);
    line(-83, -18, -88, -26);

    popMatrix();
} // what do i call it

function anotherleaf(x, y, w, h, r, color1, color2) {
    noStroke();
    pushMatrix();
    translate(x, y);
    scale(w, h);
    rotate(r);

    translate(-15, 6);
    fill(color1);
    beginShape();
    vertex(0, 0);
    bezierVertex(-6, 11, 39, 11, 40, 2);
    bezierVertex(23, -3, 34, -2, 37, -7);
    bezierVertex(40, -12, 33, -13, 30, -10);
    bezierVertex(25, -13, 36, -19, 28, -24);
    bezierVertex(19, -23, 27, -30, 22, -40);
    bezierVertex(19, -38, 16, -32, 17, -28);
    bezierVertex(10, -29, 2, -39, 10, -21);
    bezierVertex(18, -17, 12, -9, 8, -15);
    bezierVertex(-1, -20, -7, -17, 7, -4);
    endShape();

    strokeWeight(0.8);
    stroke(color2);
    bezier(20, -26, 24, -14, 16, -1, 18, 18);

    line(18, 8, 7, 2);
    line(18, 8, 33, 3);

    line(19, -2, 7, -10);
    line(19, -2, 33, -7);

    line(21, -16, 11, -24);
    line(21, -16, 27, -19);

    popMatrix();
} // from an old khantober project

function mushroom(x, y, w, h, r) {
    pushMatrix();
    translate(x, y);
    translate(-121, -93); // center it
    // ...centaur it?
    // a mushroom centaur is an interesting idea
    scale(w, h);
    rotate(r);

    noStroke();
    // cap
    translate(27, 13);
    fill(196, 63, 63);
    ellipse(200, 136, 297, 84);

    beginShape();
    vertex(81, 111);
    bezierVertex(193, 79, 174, 9, 322, 112);
    endShape();

    // underside
    fill(255, 245, 229);
    ellipse(196, 146, 267, 66);

    // spots
    fill(255, 255, 255);
    ellipse(97, 115, 15, 15);
    ellipse(134, 100, 10, 10);
    ellipse(202, 80, 15, 15);
    ellipse(170, 100, 10, 10);
    ellipse(242, 101, 15, 15);
    ellipse(272, 91, 10, 10);
    ellipse(290, 105, 10, 10);
    ellipse(315, 118, 10, 10);
    ellipse(336, 131, 10, 10);

    // underside detailing
    pushMatrix();
    fill(227, 214, 195);
    rotate(-42);
    ellipse(-8, 198, 7, 50);

    rotate(10);
    ellipse(54, 199, 5, 40);

    rotate(20);
    ellipse(152, 166, 5, 40);

    rotate(15);
    ellipse(223, 121, 7, 40);

    rotate(40);
    ellipse(287, -69, 5, 40);

    rotate(40);
    ellipse(198, -258, 5, 65);
    popMatrix();

    // no it's not a sad face
    noFill();
    stroke(227, 217, 202);
    strokeWeight(3);
    arc(200, 160, 28, 13, -180, 0);

    // stem
    noStroke();
    fill(255, 245, 229);
    beginShape();
    vertex(213, 160);
    bezierVertex(149, 136, 201, 257, 215, 300);
    bezierVertex(226, 422, 262, 389, 283, 369);
    bezierVertex(264, 247, 213, 269, 208, 175);
    endShape();

    // stem detailing
    fill(237, 227, 213);
    pushMatrix();
    rotate(-15);
    ellipse(132, 255, 5, 100);

    rotate(-13);
    ellipse(81, 354, 5, 57);

    rotate(11);
    ellipse(120, 410, 10, 47);
    ellipse(133, 424, 10, 35);
    popMatrix();

    popMatrix();
} // from the froges

background(195, 217, 196);
mushroom(421, 257, 0.5, 0.4, -84);

anotherleaf(404, 145, 2, 2, -98, lightred, mediumred);
anotherleaf(17, 371, 2, 2, 36, mediumbrown, darkbrown);
anotherleaf(80, 9, 2, 2, 162, lightbrown, mediumbrown);
anotherleaf(232, 383, 2, 2, 0, lightgold, darkgold);
anotherleaf(18, 70, 2, 2, 111, lightred, mediumred);
anotherleaf(378, 316, 2, 2, -79, lightgold, darkgold);

mushroom(206, 365, 0.4, 0.3, 90);

smallleaf(185, 366, 0.6, 0.5, 0, lightred, mediumred);
smallleaf(362, 345, 0.7, 0.7, -76, mediumbrown, darkbrown);
smallleaf(320, 38, 0.8, 0.5, 186, lightbrown, mediumbrown);
smallleaf(29, 270, 0.8, 0.8, 66, lightgold, darkgold);
smallleaf(370, 184, 0.7, 0.8, -108, mediumbrown, darkbrown);
smallleaf(79, 363, 0.8, 0.6, 1, lightgold, darkgold);

mushroom(327, 171, 0.4, 0.3, 181);

otherleaf(192, 5, 0.7, 0.6, 184, lightred, mediumred);
otherleaf(5, 124, 0.6, 0.7, 92, mediumbrown, darkbrown);
otherleaf(368, 387, 0.6, 0.5, -15, lightbrown, mediumbrown);
otherleaf(20, 6, 0.7, 0.6, 144, lightgold, darkgold);
otherleaf(9, 301, 0.5, 0.5, 99, lightbrown, mediumbrown);
otherleaf(386, 244, 0.6, 0.6, -92, lightbrown, mediumbrown);

mushroom(215, 209, 0.4, 0.3, 103);

mapleleaf(12, 225, 0.7, 0.6, 109, lightred, mediumred);
mapleleaf(377, 19, 0.7, 0.6, -144, mediumbrown, darkbrown);
mapleleaf(137, 386, 0.7, 0.7, 26, lightbrown, mediumbrown);
mapleleaf(386, 172, 0.7, 0.6, -75, lightgold, darkgold);
mapleleaf(257, 10, 0.7, 0.6, -153, lightgold, darkgold);

mushroom(345, 402, 0.4, 0.4, 0);

pushMatrix();
translate(-36, -54);
scale(1.2, 1.2);

// main pumpkin shape
fill(212, 116, 12);
stroke(199, 107, 8);
strokeWeight(3);
beginShape();
vertex(176, 208);
bezierVertex(110, 225, 126, 302, 159, 301);
bezierVertex(167, 306, 168, 307, 183, 305);
bezierVertex(200, 312, 201, 305, 204, 305);
bezierVertex(206, 308, 221, 308, 225, 303);
bezierVertex(256, 312, 279, 240, 224, 211);
endShape();

// second layer of shading
noStroke();
fill(217, 129, 41);
beginShape();
vertex(176, 211);
bezierVertex(120, 223, 126, 296, 148, 266);
bezierVertex(146, 280, 168, 292, 175, 269);
bezierVertex(187, 291, 210, 286, 214, 257);
bezierVertex(197, 262, 233, 308, 235, 264);
bezierVertex(253, 312, 272, 240, 224, 212);
endShape();

// third layer of shading
fill(232, 148, 65);
beginShape();
vertex(149, 225);
bezierVertex(126, 242, 136, 273, 152, 240);
bezierVertex(146, 255, 168, 274, 175, 240);
bezierVertex(178, 275, 210, 275, 212, 238);
bezierVertex(197, 240, 233, 298, 233, 235);
bezierVertex(250, 290, 261, 242, 243, 229);
bezierVertex(239, 218, 223, 235, 227, 231);
bezierVertex(210, 229, 209, 251, 209, 237);
bezierVertex(191, 229, 200, 232, 180, 235);
bezierVertex(178, 252, 183, 211, 156, 236);
bezierVertex(163, 224, 160, 212, 149, 225);
endShape();

// dividing the... pumpkin bumps? what on earth are they called?? pumpkin sections?
noFill();
stroke(199, 107, 8);
strokeWeight(3);
bezier(159, 301, 138, 270, 147, 232, 180, 209);
bezier(183, 305, 167, 270, 175, 232, 188, 209);
bezier(204, 305, 215, 270, 214, 232, 201, 209);
bezier(225, 303, 247, 270, 233, 232, 216, 211);

// cat
stroke(61, 61, 61);
fill(0, 0, 0);

pushMatrix();
translate(-2, 42);
scale(1, 0.8);
beginShape();
vertex(161, 114);
bezierVertex(158, 117, 153, 143, 157, 163);
bezierVertex(150, 189, 154, 211, 162, 217);
bezierVertex(180, 236, 232, 228, 236, 219);
bezierVertex(246, 211, 247, 185, 243, 163);
bezierVertex(247, 143, 242, 126, 239, 114);
bezierVertex(232, 114, 228, 115, 213, 139);
bezierVertex(193, 136, 197, 137, 189, 138);
bezierVertex(176, 127, 168, 111, 161, 114);
endShape();
popMatrix();

// eyes
strokeWeight(4);
stroke(255, 255, 255);
ellipse(173, 194, 20, 20);
ellipse(221, 195, 20, 20);

// whiskers
stroke(0);
line(153, 195, 133, 190);
line(153, 202, 137, 206);

line(240, 195, 260, 190);
line(239, 202, 255, 206);
popMatrix();

// sparkles
noStroke();
fill(255, 223, 94);
rect(277, 114, 0, 0.001, -20);
rect(91, 208, 0, 0.001, -25);
rect(292, 156, 0, 0.001, -10);
rect(101, 240, 0, 0.001, -10);

// sort of ties everything together
fill(148, 72, 22, 40);
rect(0, 0, 400, 400);
