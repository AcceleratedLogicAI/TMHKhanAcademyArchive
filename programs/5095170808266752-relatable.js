{

strokeWeight(3);
line(400, 200, 0, 200);

fill(161, 144, 127);
rect(-2, -2, 403, 202);

noStroke();

fill(163, 115, 80);

}

function deadLeaf (x, y, r) {

translate(x, y);
rotate(r);

beginShape();
    vertex(107, 131);
    vertex(121, 143);
    vertex(140, 145);
    vertex(148, 143);
    vertex(157, 132);
    vertex(147, 121);
    vertex(135, 122);
    vertex(117, 113);
    vertex(106, 115);
    vertex(107, 128);
    vertex(112, 136);
endShape();

stroke(140, 96, 35);
line(155, 131, 165, 129);

stroke(163, 123, 75);
line(109, 117, 130, 133);
line(154, 130, 130, 133);
line(108, 126, 118, 124);
line(124, 118, 118, 124);
line(131, 121, 128, 128);
line(112, 134, 128, 128);
line(122, 140, 135, 133);
line(138, 124, 135, 133);
line(147, 124, 147, 130);
line(140, 143, 147, 130);


}

deadLeaf(0, 0, 0);

deadLeaf(183, -48, -14);

deadLeaf(-286, -70, -8);

deadLeaf(210, 215, 0);

resetMatrix();

noStroke();

function shoe (x, y, r) {

translate(x, y);
rotate(r);

fill(99, 71, 33);

beginShape();
    curveVertex(687, 140);
    curveVertex(174, 121);
    curveVertex(166, 147);
    curveVertex(183, 135);
    vertex(170,81);
endShape();

}

function pants (x, y, r) {

translate(x, y);
rotate(r);
   
fill(31, 78, 143);
   
    beginShape();
        vertex(74, 112);
        vertex(93, 99);
        vertex(132, 29);
        vertex(181, -32);
        vertex(114, -1);
        vertex(71, 62);
        vertex(62, 83);
        vertex(75, 98);
        vertex(76, 104);
    endShape();
   
}

{
pushMatrix();

shoe(0, 0, 0);
shoe(66, 74, -26);

popMatrix();

pants(66, 74, -26);
pants(66, 74, -26);

resetMatrix();



strokeWeight(5);
stroke(0);

textSize(15);
fill(59, 51, 51);
textAlign(CENTER, CENTER);
text("When you purposely step on a dead leaf \nand it doesn't make a crunch sound", 200, 175);


//////////////


fill(166, 94, 171);
rect(-3, 202, 407, 200);

noStroke();

fill(237, 210, 161);

beginShape();
    vertex(376, 350);
    vertex(387, 352);
    vertex(389, 333);
    vertex(383, 325);
    vertex(299, 378);
    vertex(293, 380);
endShape();

beginShape();
    vertex(257, 347);
    vertex(241, 346);
    vertex(237, 333);
    vertex(244, 325);
    vertex(299, 378);
    vertex(293, 380);
endShape();


fill(94, 112, 41);

beginShape();
    vertex(288, 399);
    vertex(318, 407);
    vertex(354, 401);
    vertex(337, 376);
    vertex(299, 378);
    vertex(293, 380);
endShape();

fill(247, 218, 163);

beginShape();
    vertex(325, 389);
    vertex(358, 381);
    vertex(376, 355);
    vertex(375, 293);
    vertex(338, 245);
    vertex(273, 245);
    vertex(245, 293);
    vertex(252, 339);
    vertex(269, 365);
    vertex(279, 383);
    vertex(303, 392);
endShape();

fill(212, 183, 130);

pushMatrix();

translate(-12,0);

beginShape();
    vertex(311, 363);
    vertex(328, 361);
    vertex(328, 335);
    vertex(325, 328);
    vertex(314, 339);
    vertex(309, 360);
endShape();

popMatrix();

stroke(0);
strokeWeight(4);
line(259, 335, 259, 287);
line(271, 338, 271, 287);
line(283, 342, 284, 287);
line(296, 346, 295, 287);
line(308, 352, 307, 287);
line(321, 351, 321, 287);
line(332, 350, 332, 287);
line(344, 347, 343, 287);
line(355, 338, 355, 287);
line(366, 332, 365, 287);
noStroke();

fill(99, 65, 54);

beginShape();
    vertex(354, 314);
    vertex(358, 290);
    vertex(376, 355);
    vertex(375, 293);
    vertex(338, 245);
    vertex(271, 244);
    vertex(243, 296);
    vertex(251, 338);
    vertex(261, 320);
    vertex(260, 322);
    vertex(269, 289);
    vertex(278, 328);
    vertex(289, 298);
    vertex(296, 330);
    vertex(305, 293);
    vertex(316, 333);
    vertex(328, 301);
    vertex(337, 321);
    vertex(344, 296);
endShape();

fill(214, 156, 156);

beginShape();
    vertex(304, 386);
    vertex(318, 386);
    vertex(334, 381);
    vertex(325, 376);
    vertex(314, 378);
    vertex(309, 380);
endShape();

fill(138, 78, 132);

var font = createFont("impact");
textFont(font);

textSize(27);
text("Why am I still here...\njust to suffer.", 128, 305);





}