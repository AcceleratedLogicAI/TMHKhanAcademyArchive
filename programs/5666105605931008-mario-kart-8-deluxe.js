// guess what music im listening to while coding this. . . 
// 16th on the hotlist is crazy (thank you !!!!!!!)
// 16 likes ?!!?!?? :DDDD
var color1 = color(0, 0, 0); 
var color2 = color(61, 97, 156);

for (var i = 0; i < 400; i++){
    noStroke();
    fill(lerpColor(color(color1),color(color2),i/400));
    rect(0,i,400,400);
} 

// background building city
    fill(0, 0, 0);
    rect(8,50,50,353);
    rect(40,262,102,8);
    rect(40,274,102,8);
    rect(40,289,102,8);
    rect(72,268,68,133);
    rect(0,323,426,100);
    
    // bottom left lights 
    for (var y = 348; y < 403; y += 4){  
    fill(181, 155, 78);
    pushMatrix();
    rotate(-19);
    rect(-139,y,100,3);
    popMatrix();
    endShape();
    }
    
    beginShape();
    fill(0, 0, 0);
    vertex(343,272);
    vertex(343,153);
    vertex(380,140);
    vertex(380,354);
    endShape();
    
    beginShape();
    vertex(405,272);
    vertex(435,144);
    vertex(380,140);
    vertex(380,354);
    endShape();
    
    fill(0, 0, 0);
    rect(164,100,100,100);
    fill(31, 35, 43);                        // slightly lighter highlight 4 build
    rect(247,105,12,8);
    rect(247,114,12,8);
    rect(230,105,12,8);
    rect(230,114,12,8);
    rect(230,129,12,8);
    rect(230,138,12,8);
    rect(230,151,12,8);
    rect(230,160,12,8);
    fill(133, 130, 112);
    rect(247,129,12,8);
    rect(247,138,12,8);
    rect(230,168,12,8);
    fill(0, 0, 0);
    rect(312,20,20,435);
    rect(55,232,20,435);
    
    // wires 4 background
    noFill();
    strokeWeight(2);
    stroke(0, 0, 0);
    
    ellipse(100,198,100,100);
    ellipse(100,205,100,100);
    
    ellipse(-25,198,100,100);
    ellipse(-23,205,100,100);
// bottom left building lights
    fill(0, 0, 0);
    beginShape();
    vertex(-16,403);
    vertex(-24,335);
    vertex(33,365);
    vertex(27,384);
    endShape();
// squares for roof bottom left buildings
    fill(0, 0, 0);
    rect(29,349,4,50);
// blue lights 
        // for (start; how long; the change rate)
    fill(189, 231, 255);
    for (var y = 148; y < 373; y += 10) {
        text(".............", 375, y);
    }

    for (var y = 144; y < 398; y += 10) {
        text(".............", 377, y);
    }
    
    // building lights (pink n yellow) (bottom)
    // for (start; how long; the change rate)
    for (var y = 52; y < 323; y += 10) {
        text(".............", 12, y);
    }

    fill(255, 38, 0);
    for (var y = 52; y < 323; y += 10) {
        text(".............", 13, y);
    }
    

    
// background main rainbow road                     FIX ROAD ON LEFT/ CHANGE ORDER
    fill(0, 0, 0);
    beginShape();
    vertex(-3,192);
    vertex(124,159);
    vertex(291,169);
    vertex(453,329);
    vertex(35,400);
    vertex(191,200);
    vertex(114,318);
    vertex(106,192);
    vertex(134,253);
    endShape();
// background roads

    noFill();
    stroke(255, 0, 0);
    strokeWeight(3);
    bezier(-56, 398, 221, 215, 33, 192, 175, 196);
    bezier(404, -10, 332, 292, 138, 40, 182, 263);
    bezier(384, -15, 332, 292, 138, 40, 182, 263);
    bezier(398, -10, 332, 292, 138, 40, 182, 263);
    stroke(33, 237, 50);
    bezier(391, -17, 332, 292, 138, 40, 182, 263);
    bezier(-61, 398, 221, 232, 33, 192, 120, 196);
    stroke(255, 255, 0);
    bezier(401, 8, 332, 292, 138, 40, 182, 263);
    bezier(-48, 398, 221, 232, 33, 192, 175, 196);
    stroke(216, 61, 255);
    bezier(388, 4, 332, 292, 138, 40, 182, 263);
    bezier(-71, 398, 221, 232, 33, 192, 175, 196);
    bezier(-39, 398, 221, 232, 33, 192, 175, 196);
    stroke(33, 203, 255);
    bezier(411, -9, 332, 292, 138, 40, 182, 263);
    bezier(-31, 398, 221, 232, 33, 192, 175, 196);
    stroke(255, 66, 217);
    bezier(-24, 398, 221, 232, 33, 192, 175, 196);
    bezier(-52, 398, 221, 232, 33, 192, 175, 196);
// main road

    stroke(117, 62, 26);
    strokeWeight(5);
    bezier(28, 398, 217, 240, 33, 192, 0, 202); 
    bezier(399, 396, 393, 117, 235, 170, 131, 151);
    stroke(212, 129, 51);
    bezier(36, 398, 221, 232, 33, 192, -9, 196); 
    bezier(400, 363, 385, 117, 244, 178, 131, 155);
    
    // rainbow squares
    noStroke();
    fill(255, 0, 0);                                 // RED
    quad(49, 397, 124, 393, 161, 334, 81, 366);
    strokeWeight(8);
    fill(255, 156, 56);                                 //ORANGE
    quad(130, 394, 198, 393, 221, 312, 169, 332);
    fill(40, 98, 189);                                 //BLUE
    quad(205, 394, 282, 393, 287, 285, 228, 310);
    fill(255, 0, 0);
    quad(166, 328, 219, 305, 219, 274, 176, 293);
    fill(89, 255, 139);                                 //GREEN
    quad(288, 394, 395, 393, 364, 249, 293, 284);
    
    pushMatrix();
    translate(61,-69);
    fill(255, 0, 0);
    quad(166, 328, 219, 305, 214, 282, 176, 293);
    translate(50,-25);
    fill(255, 156, 56);
    quad(185, 375, 236, 325, 213, 294, 167, 303);
    popMatrix();
    
    // tiles :^
    fill(0, 0, 0);
    ellipse(145,209,100,100);
    ellipse(145,209,100,100);
    pushMatrix();
    fill(89, 255, 139);
    translate(5,-51);
    quad(117, 360, 118, 309, 168, 292, 160, 326);
    stroke(168, 255, 252);
    scale(0.8);
    translate(-147,108);
    line(344, 264, 303, 289);
    line(371, 385, 299, 389);
    line(369, 381, 356, 266);
    line(299, 388, 302, 291);
    translate(268,-49);
    strokeWeight(8);
    stroke(255, 133, 241);
    line(151, 299, 209, 286);
    line(180, 315, 208, 301);
    line(178, 314, 178, 303);
    line(207, 291, 207, 302);
    fill(255, 162, 0);
    translate(95,-81);
    stroke(89, 255, 139); 
    fill(168, 255, 252); 
    quad(126, 335, 106, 320, 135, 312, 165, 327);
    translate(-53,14);
    stroke(109, 171, 219);
    quad(131, 335, 61, 314, 144, 312, 160, 327);
    popMatrix();
    noStroke();
    
    pushMatrix();
    stroke(255, 0, 0);
    fill(255, 133, 241);
    translate(4,-107);
    quad(119, 354, 81, 309, 168, 292, 160, 326);
    popMatrix();
    
    beginShape(); // RED BACK TILE
    strokeWeight(4);
    fill(255, 0, 0);
    vertex(4,191);
    vertex(36,195);
    vertex(50,191);
    vertex(29,186);
    fill(255, 133, 241);
    endShape();
    
    beginShape(); // GREEN BACK TILE
    strokeWeight(2);
    stroke(0, 255, 17);
    fill(168,255,252);
    vertex(42,197);
    vertex(59,194);
    vertex(80,196);
    vertex(66,205);
    endShape();
    
    beginShape(); // BLUE BACK TILE
    stroke(40, 98, 189);
    vertex(33,182);
    vertex(60,188);
    vertex(94,179);
    vertex(62,178);
    endShape();
    
    beginShape(); // BLUE BACK TILE
    stroke(40, 98, 189);
    vertex(281,176);
    vertex(256,183);
    vertex(237,175);
    vertex(254,171);
    endShape();
    
    beginShape(); // RED BACK TILE
    strokeWeight(4);
    stroke(255, 0, 0);
    fill(255, 255, 255);
    vertex(66,191);
    vertex(111,178);
    vertex(109,199);
    vertex(184,210);
    fill(255, 133, 241);
    endShape();
    
    beginShape(); // ORANGE BACK TILE
    strokeWeight(4);
    stroke(255, 156, 56);
    vertex(225,191);
    vertex(211,207);
    vertex(244,186);
    vertex(230,178);
    fill(255, 209, 173);
    endShape();

    strokeWeight(9);
// line highlights (rainbow squares)
    stroke(168, 255, 252); // light green for GREEN tile
    line(354, 264, 303, 289);
    line(371, 385, 299, 389);
    line(369, 381, 356, 266);
    line(299, 388, 302, 291);
    strokeWeight(6);
    line(125, 314, 154, 304);
    line(109, 340, 145, 324);
    line(125, 314, 117, 336);
    line(144, 327, 156, 301);
    strokeWeight(8);
    
    stroke(109, 171, 219); // light blue for BLUE tile
    line(233, 318, 278, 300);
    line(213, 385, 272, 379);
    line(215, 385, 233, 320);
    line(272, 377, 278, 299);
    
    strokeWeight(6);
    stroke(255, 133, 241); // light pink for RED tile
    line(179, 299, 209, 286);
    line(180, 315, 208, 301);
    line(178, 314, 178, 303);
    line(207, 291, 207, 302);
    strokeWeight(8);
    
    stroke(255, 209, 173); // light yellow for ORANGE tile
    line(173, 338, 207, 326);
    line(142, 385, 186, 385);
    line(146, 385, 174, 338);
    line(188, 385, 207, 327);
    
    pushMatrix();
    translate(153,-134);
    line(133, 349, 167, 342);
    line(149, 385, 135, 352);
    line(195, 385, 168, 341);
    popMatrix();

    stroke(255, 133, 241);
    line(83, 370, 142, 347);
    line(66, 388, 118, 385);
    line(73, 385, 85, 369);
    line(113, 385, 141, 349);

// literally me
    
    // back hair
    noStroke();
    fill(48, 11, 11);                   // DARK HAIR COLOR
    rect(84,122,141,102);
    pushMatrix();
    rotate(-24);
    arc(26,211,100,100,0,180);
    popMatrix();
    pushMatrix();
    noStroke();
    rotate(-27);
    fill(242, 194, 142);
    var x = 76;
    var y = 200;
    ellipse(x,y,119,136);
    rotate(-36);
    rect(x+-191,y-30,100,100,30);
    popMatrix();
    //face 
    fill(250, 221, 213);
    arc(170,160,92,120,-33,75);
    ellipse(170,166,17,23);
    ellipse(179,175,27,10);
    ellipse(205,138,22,48);
    
    // eyes
    stroke(245, 245, 245);
    fill(245, 245, 245);
    beginShape(); // left eye white
    vertex(116,165);
    vertex(117,148);
    vertex(128,141);
    vertex(144,160);
    vertex(132,167);
    vertex(121,169);
    endShape(); 
    
    // hair piece
    noStroke();
    fill(48, 11, 11);
    rect(90,136,14,42);
    
    fill(245,245,245);
    stroke(245, 245, 245);
    beginShape(); // right eye white
    vertex(171,150);
    vertex(170,133);
    vertex(174,125);
    vertex(196,142);
    vertex(171,150);
    endShape();
    noStroke();
    
    pushMatrix();
    rotate(-11);
    translate(-32,19);
    fill(125, 54, 40);
    ellipse(134,157,20,23);
    ellipse(188,150,20,23);
    fill(0, 0, 0);
    ellipse(188,149,10,10);
    ellipse(135,156,10,10);
    popMatrix();
    // eye (shape)
    noStroke();
    stroke(0, 0, 0);
    pushMatrix();
    rotate(-6);
    strokeWeight(4);
    stroke(0, 0, 0);
    noFill();
    bezier(130, 173, 117, 135, 86, 149, 96, 183);
    bezier(151, 168, 139, 136, 173, 127, 187, 161);
    //eyebrows
    strokeWeight(2);
    stroke(59, 12, 12); // super dark brown
    bezier(144, 140, 166, 112, 183, 142, 188, 139);
    bezier(88, 155, 90, 131, 105, 136, 122, 148);
    //mouth                                             
    stroke(0, 0, 0);
    bezier(165, 212, 160, 236, 125, 206, 146, 220);
    popMatrix();
    //lashes
    strokeWeight(2);
    fill(0, 0, 0);
    triangle(94, 160, 112, 164, 111, 161);
    triangle(101, 172, 116, 172, 112, 167);
    triangle(210, 121, 196, 133, 200, 137);
    triangle(212, 133, 204, 141, 199, 137);
    // eye highlight
    noStroke();
    fill(255, 255, 255);
    ellipse(136,150,7,7);
    ellipse(188,132,7,7);

    //crown
    fill(240, 181, 99);
    triangle(119, 38, 108, 74, 219, 105); 
    triangle(154, 38, 130, 74, 194, 105); 
    triangle(88, 57, 89, 94, 219, 105); 
    fill(230, 214, 214);
    ellipse(129,68,25,25);
    fill(41, 184, 255);
    ellipse(130,70,15,15);
    // torso
    noStroke();
    pushMatrix();
    rotate(-6);
    fill(255, 220, 64);
    ellipse(212,229,44,38);
    ellipse(121,245,44,38);
    rect(132,245,84,129);
    fill(250, 221, 213);
    ellipse(157,241,71,30);
    popMatrix();
    // front hair 
    stroke(79, 24, 24);
    strokeWeight(5);
    fill(79, 24, 24);
    beginShape();
    vertex(138,93);
    vertex(145,76);
    vertex(184,62);
    vertex(222,90);
    vertex(244,84);
    vertex(230,121);
    vertex(169,110);
    vertex(138,93);
    endShape();
    
    beginShape();
    vertex(138,93);
    vertex(131,115);
    vertex(105,142);
    vertex(62,123);
    vertex(80,118);
    vertex(90,82);
    vertex(139,87);
    endShape();
    
    // cart
    pushMatrix();
    noStroke();
    rotate(-20);
    //bottom part of wheels
    fill(20, 20, 20);
    ellipse(209,368,100,50);
    ellipse(-3,370,100,50);
    // blue line in wheels
    fill(0, 204, 255);
    quad(257, 357, 249, 373, 166, 403, 108, 399);
    quad(-50, 377, -54, 357, 24, 390, 37, 399);
    //top part of wheels
    fill(20, 20, 20);
    ellipse(209,352,100,50);
    ellipse(-3,356,100,50);
    //gray part of wheels
    fill(140, 119, 140);
    ellipse(209,349,50,25);
    ellipse(-9,351,50,25);
    fill(20,20,20);
    ellipse(209,349,40,15);
    ellipse(-9,351,40,15);
    // kart (continued)
    fill(99, 164, 255);
    ellipse(99,374,236,100);
    fill(56, 96, 255);
    ellipse(98,367,236,103);
    fill(204, 178, 178);
    ellipse(98,338,206,86);
    popMatrix();
    // back of hands
    fill(255, 255, 255);
    arc(174,238,25,25,0,180);
    pushMatrix();
    rotate(-36);
    arc(20,301,25,25,0,180);
    popMatrix();
    fill(133, 133, 133);
    ellipse(221,223,28,30);
    fill(133, 133, 133);
    ellipse(163,230,28,30);
    // steering wheel
    noFill();
    strokeWeight(9);
    stroke(0, 0, 0);
    arc(191,256,75,75,127,360);
    //red box on cart
    noStroke();
    fill(255, 0, 0);
    quad(166, 374, 272, 347, 237, 232, 148, 258);
    fill(201, 0, 0);
    quad(275, 374, 279, 333, 241, 240, 252, 284);
    fill(222, 136, 136);
    quad(175, 390, 275, 372, 266, 338, 165, 372);
    // B (for my name)
    fill(235, 174, 174);
    ellipse(205,309,80,57);
    fill(255, 0, 0);
    ellipse(205,307,64,46);
    strokeWeight(10);
    stroke(235, 174, 174);
    line(197,326,189,290);
    arc(198,295,30,15,-99,75);
    arc(201,314,48,20,-99,88);
    
    // hands / gloves
    noStroke();
    fill(227, 227, 227);
    ellipse(228,214,12,19);
    ellipse(219,214,12,24);
    ellipse(204,214,12,18);
    ellipse(211,214,12,29);
    ellipse(174,218,12,18);
    ellipse(166,221,12,29);
    ellipse(153,231,12,19);
    ellipse(158,224,12,24);
    
// stars in sky 
    fill(117, 135, 150);
    ellipse(50,36,3,3);
    ellipse(241,103,3,3);
    ellipse(330,173,3,3);
    ellipse(5,61,3,3);
    ellipse(165,13,3,3);
    ellipse(373,215,3,3);
    
    ellipse(105,3,3,3);
    ellipse(360,13,3,3);
    ellipse(49,135,3,3);
    fill(167, 185, 199);
    ellipse(251,0,3,3);
    ellipse(87,242,3,3);
    ellipse(395,266,3,3);
    ellipse(1,311,3,3);
    
    ellipse(218,24,3,3);
    ellipse(13,18,3,3);
    
// star (particles)
    {
    noStroke();
    fill(255, 224, 158,50);
    ellipse(333,91,125,125);
    fill(255, 246, 227);
    ellipse(347,43,5,5);
    ellipse(308,24,5,5);
    ellipse(307,133,5,5);
    ellipse(264,66,5,5);
    ellipse(302,43,5,5);
    ellipse(386,78,5,5);
    ellipse(276,94,5,5);
    ellipse(348,153,5,5);
    ellipse(301,105,5,5);
    ellipse(376,105,5,5);
    ellipse(276,136,3,3);
    ellipse(302,61,3,3);
    ellipse(355,51,3,3);
    ellipse(322,22,3,3);
    ellipse(261,36,3,3);
    ellipse(239,63,3,3);
    ellipse(360,171,3,3);
    ellipse(366,36,3,3);
    ellipse(261,103,3,3);
    ellipse(364,142,3,3);
    ellipse(388,61,3,3);
    ellipse(366,95,3,3);
    ellipse(285,57,5,5);
    ellipse(244,86,3,3);
    ellipse(385,146,5,5);
    ellipse(379,163,3,3);
    ellipse(322,166,3,3);
    }
    
// stars on bridge
    
    //star (mario) 
    pushMatrix();
    noStroke();
    fill(255, 223, 61);
    triangle(343,67,320,33,308,78);
    triangle(378,128,320,33,311,102);
    triangle(315,152,346,97,308,78);
    triangle(388,65,347,100,324,63);
    triangle(274,85,335,116,316,71);
    fill(48, 4, 4);
    rotate(-11);
    ellipse(295,148,9,22);
    ellipse(315,145,9,22);
    fill(255, 229, 229);
    ellipse(315,139,5,5);
    ellipse(295,143,5,5);
    popMatrix();
    
// item boxes (background)
{
rotate(-11);
var cube = function(){
    stroke(173, 213, 255);
    strokeWeight(1);
    fill(217, 217, 217);
    rect(-14,163,25,25);
    fill(138, 181, 237);
    rect(-10,167,15,15);
    fill(0, 111, 255);
    rect(-7,166,9,18);
    var itx = 10;
    var ity = 11;
    scale(0.5);
    translate(-21,325);
    fill(255, 242, 242);
    rect(itx,ity,17,5);
    rotate(33);
    rect(itx+16,ity-15,9,6);
    rotate(109);
    rect(itx+-20,ity-45,9,6);
    rotate(227);
    rect(itx+10,itx+6,5,11);
    rect(itx+11,itx+20,5,6);
};
    pushMatrix();
    cube();
    scale(1.7);
    rotate(-14);
    translate(49,-161);
    cube();
    popMatrix();
}