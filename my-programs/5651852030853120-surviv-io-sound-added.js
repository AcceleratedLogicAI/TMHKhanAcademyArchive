// Surviv.io Latest
// Collaboration by Team Surviv.io
// Team Surviv.io link: https://www.khanacademy.org/computer-programming/team-survivio/6072591154888704

/**
  Credits:
    |-VEXCESS-|
    Liam K.
    PokeMaster
    Code247
    Julian Wu
    Mila
**/

var userName = "The Multiverse Hero";

var scene = 0;
var sound = false; 
var deathTimer = 0;
var deathScene = get(0, 0, 2, 2);

var clicked = false;

var fKey = false;

var drawTitleLogo = function(x, y, s){
  pushMatrix();
    translate(x, y);
    scale(s);
    
    noStroke();
    fill(0, 0, 0);
    rect(5, 6, 390, 7);
    rect(390, 6, 7, 99);
    rect(5, 98, 392, 7);
    rect(5, 6, 7, 99);
    
    fill(255, 255, 255);
    rect(2, 3, 390, 7);
    rect(387, 3, 7, 99);
    rect(2, 95, 392, 7);
    rect(2, 3, 7, 99);
    
    pushMatrix();
      translate(3, 3);
      noFill();
      strokeWeight(7);
      stroke(0, 0, 0);
      beginShape();
      curveVertex(61, 36);
      curveVertex(61, 36);
      curveVertex(58, 30);
      curveVertex(39, 29);
      curveVertex(33, 34);
      curveVertex(33, 47);
      curveVertex(39, 52);
      curveVertex(57, 53);
      curveVertex(61, 57);
      curveVertex(63, 68);
      curveVertex(58, 77);
      curveVertex(37, 77);
      curveVertex(31, 69);
      curveVertex(31, 69);
      endShape();
      beginShape();
      curveVertex(80, 28);
      curveVertex(80, 28);
      curveVertex(81, 68);
      curveVertex(89, 77);
      curveVertex(109, 77);
      curveVertex(115, 67);
      curveVertex(115, 40);
      curveVertex(115, 27);
      curveVertex(115, 27);
      endShape();
      beginShape();
      curveVertex(130, 77);
      curveVertex(135, 77);
      curveVertex(135, 34);
      curveVertex(137, 29);
      curveVertex(156, 29);
      curveVertex(162, 38);
      curveVertex(161, 51);
      curveVertex(150, 55);
      curveVertex(135, 55);
      curveVertex(135, 55);
      endShape();
      line(161, 77, 150, 55);
      line(174, 28, 192, 76);
      line(192, 76, 210, 29);
      line(225, 28, 225, 77);
      line(239, 27, 258, 77);
      line(258, 77, 277, 28);
      noStroke();
      fill(0, 0, 0);
      rect(287, 72, 8, 8, 5);
      noFill();
      stroke(0, 0, 0);
      line(310, 28, 310, 76);
      beginShape();
      curveVertex(337, 29);
      curveVertex(337, 29);
      curveVertex(357, 29);
      curveVertex(363, 35);
      curveVertex(364, 45);
      curveVertex(364, 69);
      curveVertex(357, 76);
      curveVertex(339, 77);
      curveVertex(332, 73);
      curveVertex(330, 59);
      curveVertex(331, 36);
      curveVertex(337, 29);
      curveVertex(337, 29);
      endShape();
    popMatrix();
    
    noFill();
    strokeWeight(7);
    stroke(255, 255, 255);
    beginShape();
    curveVertex(61, 36);
    curveVertex(61, 36);
    curveVertex(58, 30);
    curveVertex(39, 29);
    curveVertex(33, 34);
    curveVertex(33, 47);
    curveVertex(39, 52);
    curveVertex(57, 53);
    curveVertex(61, 57);
    curveVertex(63, 68);
    curveVertex(58, 77);
    curveVertex(37, 77);
    curveVertex(31, 69);
    curveVertex(31, 69);
    endShape();
    beginShape();
    curveVertex(80, 28);
    curveVertex(80, 28);
    curveVertex(81, 68);
    curveVertex(89, 77);
    curveVertex(109, 77);
    curveVertex(115, 67);
    curveVertex(115, 40);
    curveVertex(115, 27);
    curveVertex(115, 27);
    endShape();
    beginShape();
    curveVertex(130, 77);
    curveVertex(135, 77);
    curveVertex(135, 34);
    curveVertex(137, 29);
    curveVertex(156, 29);
    curveVertex(162, 38);
    curveVertex(161, 51);
    curveVertex(150, 55);
    curveVertex(135, 55);
    curveVertex(135, 55);
    endShape();
    line(161, 77, 150, 55);
    line(174, 28, 192, 76);
    line(192, 76, 210, 29);
    line(225, 28, 225, 77);
    line(239, 27, 258, 77);
    line(258, 77, 277, 28);
    noStroke();
    fill(255, 228, 0);
    rect(287, 72, 8, 8, 5);
    noFill();
    stroke(255, 228, 0);
    line(310, 28, 310, 76);
    beginShape();
    curveVertex(337, 29);
    curveVertex(337, 29);
    curveVertex(357, 29);
    curveVertex(363, 35);
    curveVertex(364, 45);
    curveVertex(364, 69);
    curveVertex(357, 76);
    curveVertex(339, 77);
    curveVertex(332, 73);
    curveVertex(330, 59);
    curveVertex(331, 36);
    curveVertex(337, 29);
    curveVertex(337, 29);
    endShape();
  popMatrix();
};

var drawPlayer = function(x, y, s, r, whichFist, punchAnimate){
  pushMatrix();
    translate(x, y);
    rotate(r);
    scale(s);
    translate(-200, -220);
    
    noStroke();
    fill(248, 197, 116);
    ellipse(200, 220, 353, 353);
    
    punchAnimate = 15+sin((punchAnimate-1)*15)*15;
    
    strokeWeight(20);
    stroke(50, 39, 23);
    if(whichFist === false){
      ellipse(69, 68, 116, 116);
      ellipse(332, 68, 116, 116);
    }else if(whichFist === "l"){
      ellipse(69+punchAnimate*3, 68-punchAnimate*5, 116, 116);
      ellipse(332, 68, 116, 116);
    }else if(whichFist === "r"){
      ellipse(69, 68, 116, 116);
      ellipse(332-punchAnimate*3, 68-punchAnimate*5, 116, 116);
    }
    
  popMatrix();
};

var drawCrate = function(x, y, s, type){
  pushMatrix();
    translate(x, y);
    scale(s*0.3);
    translate(-200, -200);
    
    if(type === 1){
      //standard
      strokeWeight(20);
      stroke(25, 25, 25);
      fill(102, 51, 0);
      rect(10, 10, 380, 380);
      
      fill(77, 38, 0);
      rect(73, 73, 255, 254);
      
      fill(102, 51, 0);
      beginShape();
      vertex(74, 127);
      vertex(74, 74);
      vertex(125, 74);
      vertex(328, 275);
      vertex(327, 326);
      vertex(272, 326);
      vertex(74, 127);
      endShape();
      
      beginShape();
      vertex(274, 73);
      vertex(327, 74);
      vertex(327, 127);
      vertex(126, 325);
      vertex(74, 326);
      vertex(74, 274);
      vertex(275, 73);
      endShape();
    }else if(type === 2){
      //soviet
      strokeWeight(20);
      stroke(25, 25, 25);
      fill(102, 51, 0);
      rect(10, 10, 380, 380);
      
      fill(156, 0, 0);
      rect(73, 73, 255, 254);
      
      strokeWeight(19);
      fill(77, 38, 0);
      quad(233, 11, 289, 12, 390, 113, 390, 168);
      
      noStroke();
      fill(195, 164, 0);
      beginShape();
      curveVertex(153, 170);
      curveVertex(153, 170);
      curveVertex(170, 153);
      curveVertex(182, 166);
      curveVertex(290, 274);
      curveVertex(290, 274);
      curveVertex(290, 280);
      curveVertex(285, 287);
      curveVertex(279, 290);
      curveVertex(273, 291);
      curveVertex(273, 291);
      curveVertex(153, 171);
      endShape();
      beginShape();
      curveVertex(130, 182);
      curveVertex(130, 182);
      curveVertex(191, 123);
      curveVertex(191, 122);
      curveVertex(186, 117);
      curveVertex(186, 117);
      curveVertex(177, 120);
      curveVertex(162, 121);
      curveVertex(152, 118);
      curveVertex(151, 118);
      curveVertex(111, 157);
      curveVertex(109, 161);
      curveVertex(131, 182);
      endShape();
      
      beginShape();
      curveVertex(151, 270);
      curveVertex(151, 270);
      curveVertex(132, 290);
      curveVertex(119, 291);
      curveVertex(111, 284);
      curveVertex(111, 276);
      curveVertex(118, 268);
      curveVertex(133, 254);
      curveVertex(136, 255);
      curveVertex(151, 269);
      endShape();
      beginShape();
      curveVertex(159, 266);
      curveVertex(159, 266);
      curveVertex(138, 246);
      curveVertex(144, 241);
      curveVertex(162, 258);
      curveVertex(165, 263);
      curveVertex(162, 266);
      curveVertex(159, 266);
      endShape();
      beginShape();
      curveVertex(151, 237);
      curveVertex(151, 237);
      curveVertex(166, 224);
      curveVertex(166, 225);
      curveVertex(175, 231);
      curveVertex(191, 238);
      curveVertex(212, 240);
      curveVertex(214, 240);
      curveVertex(241, 269);
      curveVertex(241, 270);
      curveVertex(228, 273);
      curveVertex(208, 274);
      curveVertex(187, 268);
      curveVertex(170, 256);
      curveVertex(151, 238);
      endShape();
      beginShape();
      curveVertex(251, 224);
      curveVertex(251, 224);
      curveVertex(273, 245);
      curveVertex(274, 244);
      curveVertex(283, 228);
      curveVertex(290, 204);
      curveVertex(288, 177);
      curveVertex(275, 151);
      curveVertex(250, 130);
      curveVertex(222, 116);
      curveVertex(202, 109);
      curveVertex(202, 110);
      curveVertex(224, 128);
      curveVertex(246, 152);
      curveVertex(259, 177);
      curveVertex(262, 201);
      curveVertex(257, 217);
      curveVertex(252, 224);
      endShape();
    }else if(type === 3){
      //grenade
      strokeWeight(20);
      stroke(25, 25, 25);
      fill(102, 51, 0);
      rect(10, 10, 380, 380);
      
      fill(77, 77, 30);
      rect(10, 90, 380, 220);
      
      fill(77, 38, 0);
      rect(55, 10, 46, 380);
      rect(298, 10, 46, 380);
      
      strokeWeight(15);
      fill(136, 136, 136);
      rect(177, 15, 44, 40);
      rect(177, 345, 44, 40);
      
      fill(255, 214, 0);
      noStroke();
      beginShape();
      curveVertex(170, 254);
      curveVertex(170, 254);
      curveVertex(243, 212);
      curveVertex(251, 208);
      curveVertex(255, 218);
      curveVertex(257, 229);
      curveVertex(254, 245);
      curveVertex(247, 258);
      curveVertex(234, 269);
      curveVertex(218, 274);
      curveVertex(200, 274);
      curveVertex(185, 268);
      curveVertex(175, 260);
      curveVertex(170, 254);
      endShape();
      beginShape();
      curveVertex(167, 248);
      curveVertex(167, 248);
      curveVertex(241, 206);
      curveVertex(248, 201);
      curveVertex(235, 188);
      curveVertex(219, 182);
      curveVertex(202, 182);
      curveVertex(184, 188);
      curveVertex(171, 200);
      curveVertex(163, 216);
      curveVertex(162, 233);
      curveVertex(167, 248);
      endShape();
      
      beginShape();
      curveVertex(162, 182);
      curveVertex(162, 182);
      curveVertex(189, 166);
      curveVertex(194, 166);
      curveVertex(200, 176);
      curveVertex(200, 177);
      curveVertex(193, 178);
      curveVertex(180, 184);
      curveVertex(172, 191);
      curveVertex(169, 194);
      curveVertex(169, 194);
      curveVertex(163, 182);
      endShape();
      
      beginShape();
      vertex(159, 177);
      vertex(145, 155);
      vertex(129, 150);
      vertex(171, 125);
      vertex(210, 147);
      vertex(159, 176);
      endShape();
      
      noFill();
      strokeWeight(8);
      stroke(255, 214, 0);
      ellipse(219, 155, 33, 33);
      
      noStroke();
      fill(255, 214, 0);
      beginShape();
      vertex(217, 152);
      vertex(245, 172);
      vertex(272, 206);
      vertex(266, 206);
      vertex(241, 174);
      vertex(212, 154);
      vertex(218, 151);
      endShape();
    }
  popMatrix();
};

var drawStone = function(x, y, s, type){
  pushMatrix();
    translate(x, y);
    scale(s*0.28);
    translate(-200, -200);
    
    if(type === 1){
      strokeWeight(24);
      stroke(45, 45, 45);
      fill(179, 179, 179);
      beginShape();
      curveVertex(17, 211);
      curveVertex(17, 211);
      curveVertex(20, 169);
      curveVertex(31, 127);
      curveVertex(60, 81);
      curveVertex(96, 48);
      curveVertex(142, 26);
      curveVertex(187, 17);
      curveVertex(243, 21);
      curveVertex(297, 43);
      curveVertex(344, 81);
      curveVertex(375, 147);
      curveVertex(385, 213);
      curveVertex(373, 279);
      curveVertex(342, 326);
      curveVertex(305, 358);
      curveVertex(256, 378);
      curveVertex(189, 384);
      curveVertex(115, 368);
      curveVertex(63, 335);
      curveVertex(33, 290);
      curveVertex(18, 248);
      curveVertex(17, 211);
      curveVertex(17, 211);
      endShape();
      
      noStroke();
      fill(202, 202, 202);
      beginShape();
      curveVertex(193, 125);
      curveVertex(193, 125);
      curveVertex(211, 104);
      curveVertex(233, 93);
      curveVertex(258, 94);
      curveVertex(281, 104);
      curveVertex(299, 124);
      curveVertex(306, 154);
      curveVertex(300, 181);
      curveVertex(278, 202);
      curveVertex(250, 208);
      curveVertex(220, 203);
      curveVertex(196, 188);
      curveVertex(183, 165);
      curveVertex(184, 144);
      curveVertex(187, 135);
      curveVertex(194, 117);
      endShape();
    }
    
  popMatrix();
};

var drawBush = function(x, y, s, type){
  pushMatrix();
    translate(x, y);
    scale(s*0.34);
    translate(-200, -200);
    
    if(type === 1){
      //normal
      noStroke();
      fill(36, 60, 12, 240);
      beginShape();
      curveVertex(222, 380);
      curveVertex(222, 380);
      curveVertex(239, 367);
      curveVertex(252, 363);
      curveVertex(262, 362);
      curveVertex(277, 348);
      curveVertex(295, 350);
      curveVertex(300, 343);
      curveVertex(311, 327);
      curveVertex(329, 320);
      curveVertex(336, 301);
      curveVertex(352, 287);
      curveVertex(354, 277);
      curveVertex(355, 264);
      curveVertex(367, 245);
      curveVertex(361, 224);
      curveVertex(372, 203);
      curveVertex(363, 183);
      curveVertex(366, 159);
      curveVertex(351, 138);
      curveVertex(358, 118);
      curveVertex(342, 109);
      curveVertex(333, 105);
      curveVertex(331, 86);
      curveVertex(310, 79);
      curveVertex(298, 54);
      curveVertex(276, 53);
      curveVertex(264, 33);
      curveVertex(237, 41);
      curveVertex(224, 26);
      curveVertex(199, 35);
      curveVertex(182, 21);
      curveVertex(162, 39);
      curveVertex(144, 34);
      curveVertex(130, 49);
      curveVertex(126, 54);
      curveVertex(101, 50);
      curveVertex(93, 77);
      curveVertex(73, 81);
      curveVertex(66, 102);
      curveVertex(44, 116);
      curveVertex(46, 143);
      curveVertex(30, 154);
      curveVertex(32, 182);
      curveVertex(24, 204);
      curveVertex(40, 222);
      curveVertex(33, 239);
      curveVertex(43, 260);
      curveVertex(46, 283);
      curveVertex(66, 295);
      curveVertex(72, 319);
      curveVertex(92, 327);
      curveVertex(99, 348);
      curveVertex(119, 352);
      curveVertex(139, 367);
      curveVertex(161, 365);
      curveVertex(182, 373);
      curveVertex(199, 370);
      curveVertex(218, 379);
      curveVertex(224, 381);
      endShape();
      
      fill(59, 91, 31, 150);
      beginShape();
      curveVertex(223, 321);
      curveVertex(223, 321);
      curveVertex(240, 302);
      curveVertex(258, 301);
      curveVertex(264, 299);
      curveVertex(274, 276);
      curveVertex(298, 266);
      curveVertex(295, 244);
      curveVertex(318, 226);
      curveVertex(305, 204);
      curveVertex(318, 180);
      curveVertex(300, 160);
      curveVertex(302, 134);
      curveVertex(272, 123);
      curveVertex(264, 105);
      curveVertex(238, 98);
      curveVertex(219, 79);
      curveVertex(200, 92);
      curveVertex(178, 79);
      curveVertex(160, 100);
      curveVertex(129, 99);
      curveVertex(123, 115);
      curveVertex(100, 131);
      curveVertex(97, 159);
      curveVertex(82, 171);
      curveVertex(88, 196);
      curveVertex(84, 224);
      curveVertex(101, 240);
      curveVertex(98, 263);
      curveVertex(121, 279);
      curveVertex(129, 300);
      curveVertex(162, 301);
      curveVertex(172, 319);
      curveVertex(196, 309);
      curveVertex(208, 313);
      curveVertex(220, 322);
      curveVertex(221, 322);
      endShape();
      
      fill(128, 164, 96, 100);
      beginShape();
      curveVertex(201, 259);
      curveVertex(201, 259);
      curveVertex(211, 253);
      curveVertex(227, 253);
      curveVertex(227, 244);
      curveVertex(244, 242);
      curveVertex(243, 229);
      curveVertex(257, 222);
      curveVertex(253, 210);
      curveVertex(261, 199);
      curveVertex(249, 186);
      curveVertex(250, 175);
      curveVertex(242, 165);
      curveVertex(236, 152);
      curveVertex(226, 154);
      curveVertex(220, 143);
      curveVertex(207, 149);
      curveVertex(193, 139);
      curveVertex(189, 144);
      curveVertex(173, 147);
      curveVertex(164, 159);
      curveVertex(156, 159);
      curveVertex(151, 173);
      curveVertex(144, 184);
      curveVertex(147, 193);
      curveVertex(140, 202);
      curveVertex(144, 217);
      curveVertex(144, 229);
      curveVertex(159, 235);
      curveVertex(156, 246);
      curveVertex(173, 248);
      curveVertex(177, 260);
      curveVertex(193, 255);
      curveVertex(202, 260);
      endShape();
    }else if(type === 2){
      noStroke();
      fill(36, 60, 12, 235);
      beginShape();
      curveVertex(222, 380);
      curveVertex(222, 380);
      curveVertex(239, 367);
      curveVertex(252, 363);
      curveVertex(262, 362);
      curveVertex(277, 348);
      curveVertex(295, 350);
      curveVertex(300, 343);
      curveVertex(311, 327);
      curveVertex(329, 320);
      curveVertex(336, 301);
      curveVertex(352, 287);
      curveVertex(354, 277);
      curveVertex(355, 264);
      curveVertex(367, 245);
      curveVertex(361, 224);
      curveVertex(372, 203);
      curveVertex(363, 183);
      curveVertex(366, 159);
      curveVertex(351, 138);
      curveVertex(358, 118);
      curveVertex(342, 109);
      curveVertex(333, 105);
      curveVertex(331, 86);
      curveVertex(310, 79);
      curveVertex(298, 54);
      curveVertex(276, 53);
      curveVertex(264, 33);
      curveVertex(237, 41);
      curveVertex(224, 26);
      curveVertex(199, 35);
      curveVertex(182, 21);
      curveVertex(162, 39);
      curveVertex(144, 34);
      curveVertex(130, 49);
      curveVertex(126, 54);
      curveVertex(101, 50);
      curveVertex(93, 77);
      curveVertex(73, 81);
      curveVertex(66, 102);
      curveVertex(44, 116);
      curveVertex(46, 143);
      curveVertex(30, 154);
      curveVertex(32, 182);
      curveVertex(24, 204);
      curveVertex(40, 222);
      curveVertex(33, 239);
      curveVertex(43, 260);
      curveVertex(46, 283);
      curveVertex(66, 295);
      curveVertex(72, 319);
      curveVertex(92, 327);
      curveVertex(99, 348);
      curveVertex(119, 352);
      curveVertex(139, 367);
      curveVertex(161, 365);
      curveVertex(182, 373);
      curveVertex(199, 370);
      curveVertex(218, 379);
      curveVertex(224, 381);
      endShape();
      
      var leaf = function(x, y, r){
        pushMatrix();
          translate(x, y);
          rotate(r);
          translate(-247, -97);
          
          noStroke();
          beginShape();
          curveVertex(245, 1);
          curveVertex(245, 1);
          curveVertex(260, 18);
          curveVertex(274, 41);
          curveVertex(278, 58);
          curveVertex(276, 75);
          curveVertex(266, 89);
          curveVertex(249, 96);
          curveVertex(232, 91);
          curveVertex(220, 79);
          curveVertex(215, 61);
          curveVertex(221, 36);
          curveVertex(234, 13);
          curveVertex(244, 1);
          endShape();
          
          strokeWeight(3);
          stroke(61, 100, 0);
          line(246, 28, 247, 93);
          line(224, 33, 246, 53);
          line(267, 33, 247, 54);
          line(274, 48, 248, 76);
          line(219, 49, 247, 76);
        popMatrix();
      };
      
      for(var i = 0; i < 360; i += 60){
        fill(159, 176, 43, 200);
        leaf(197+sin(i+36)*110, 200+cos(i+36)*110, -288-i);
        fill(103, 135, 20, 200);
        leaf(197+sin(i+36)*110, 200+cos(i+36)*110, -240-i);
        fill(108, 141, 20, 200);
        leaf(197+sin(i+36)*110, 200+cos(i+36)*110, -125-i);
      }
      
      strokeWeight(5);
      stroke(0, 0, 0);
      fill(227, 0, 0, 200);
      ellipse(135, 93, 34, 34);
      ellipse(235, 93, 30, 30);
      ellipse(260, 105, 32, 32);
      ellipse(315, 174, 32, 32);
      ellipse(83, 209, 32, 32);
      ellipse(285, 279, 32, 32);
      ellipse(149, 298, 32, 32);
      ellipse(170, 311, 34, 34);
      
      noStroke();
      fill(59, 91, 31, 200);
      beginShape();
      curveVertex(223, 321);
      curveVertex(223, 321);
      curveVertex(240, 302);
      curveVertex(258, 301);
      curveVertex(264, 299);
      curveVertex(274, 276);
      curveVertex(298, 266);
      curveVertex(295, 244);
      curveVertex(318, 226);
      curveVertex(305, 204);
      curveVertex(318, 180);
      curveVertex(300, 160);
      curveVertex(302, 134);
      curveVertex(272, 123);
      curveVertex(264, 105);
      curveVertex(238, 98);
      curveVertex(219, 79);
      curveVertex(200, 92);
      curveVertex(178, 79);
      curveVertex(160, 100);
      curveVertex(129, 99);
      curveVertex(123, 115);
      curveVertex(100, 131);
      curveVertex(97, 159);
      curveVertex(82, 171);
      curveVertex(88, 196);
      curveVertex(84, 224);
      curveVertex(101, 240);
      curveVertex(98, 263);
      curveVertex(121, 279);
      curveVertex(129, 300);
      curveVertex(162, 301);
      curveVertex(172, 319);
      curveVertex(196, 309);
      curveVertex(208, 313);
      curveVertex(220, 322);
      curveVertex(221, 322);
      endShape();
      
      fill(119, 131, 32, 200);
      leaf(206, 209, -73);
      fill(133, 147, 36, 200);
      leaf(206, 209, -12);
      fill(108, 141, 21, 200);
      leaf(202, 196, 205);
      fill(159, 176, 43, 200);
      leaf(202, 220, 57);
      fill(103, 135, 20, 200);
      leaf(204, 200, 126);
      
      strokeWeight(5);
      stroke(0, 0, 0);
      fill(227, 0, 0, 200);
      ellipse(215, 201, 32, 32);
      ellipse(190, 190, 32, 32);
      ellipse(193, 217, 32, 32);
    }
  popMatrix();
};

var drawTree = function(x, y, s, type){
  pushMatrix();
    translate(x, y);
    scale(s*0.6);
    translate(-200, -200);
    
    if(type === 1){
      //normal
      noStroke();
      fill(36, 60, 12, 220);
      beginShape();
      curveVertex(200, 398);
      curveVertex(200, 398);
      curveVertex(215, 394);
      curveVertex(233, 373);
      curveVertex(250, 367);
      curveVertex(276, 374);
      curveVertex(295, 376);
      curveVertex(308, 366);
      curveVertex(319, 330);
      curveVertex(338, 315);
      curveVertex(368, 305);
      curveVertex(376, 290);
      curveVertex(368, 257);
      curveVertex(373, 237);
      curveVertex(397, 211);
      curveVertex(400, 193);
      curveVertex(387, 178);
      curveVertex(369, 160);
      curveVertex(368, 139);
      curveVertex(376, 116);
      curveVertex(373, 100);
      curveVertex(364, 92);
      curveVertex(325, 79);
      curveVertex(316, 57);
      curveVertex(305, 31);
      curveVertex(288, 24);
      curveVertex(255, 32);
      curveVertex(235, 26);
      curveVertex(214, 5);
      curveVertex(196, 1);
      curveVertex(177, 16);
      curveVertex(158, 31);
      curveVertex(134, 30);
      curveVertex(115, 25);
      curveVertex(95, 32);
      curveVertex(81, 69);
      curveVertex(60, 85);
      curveVertex(36, 92);
      curveVertex(24, 106);
      curveVertex(32, 142);
      curveVertex(30, 159);
      curveVertex(2, 189);
      curveVertex(2, 208);
      curveVertex(26, 236);
      curveVertex(32, 251);
      curveVertex(25, 281);
      curveVertex(29, 304);
      curveVertex(50, 313);
      curveVertex(70, 318);
      curveVertex(82, 329);
      curveVertex(87, 352);
      curveVertex(97, 370);
      curveVertex(109, 374);
      curveVertex(132, 370);
      curveVertex(148, 367);
      curveVertex(162, 370);
      curveVertex(178, 389);
      curveVertex(192, 398);
      curveVertex(202, 398);
      endShape();
      
      strokeWeight(8);
      stroke(27, 25, 23);
      fill(70, 45, 18);
      beginShape();
      curveVertex(150, 138);
      curveVertex(187, 138);
      curveVertex(203, 145);
      curveVertex(223, 142);
      curveVertex(234, 156);
      curveVertex(252, 167);
      curveVertex(253, 187);
      curveVertex(262, 204);
      curveVertex(250, 221);
      curveVertex(247, 239);
      curveVertex(228, 248);
      curveVertex(214, 261);
      curveVertex(193, 255);
      curveVertex(176, 258);
      curveVertex(164, 243);
      curveVertex(146, 232);
      curveVertex(147, 213);
      curveVertex(138, 195);
      curveVertex(149, 178);
      curveVertex(153, 158);
      curveVertex(172, 152);
      curveVertex(186, 138);
      curveVertex(207, 138);
      endShape();
    }
  popMatrix();
};

var drawBarrel = function(x, y, s){
  pushMatrix();
    translate(x, y);
    scale(s*0.25);
    translate(-200, -200);
    
    noStroke();
    fill(50, 50, 50);
    ellipse(200, 200, 392, 392);
    fill(130, 130, 130);
    ellipse(200, 200, 344, 344);
    fill(98, 98, 98);
    ellipse(200, 200, 291, 291);
    fill(34, 34, 34);
    ellipse(139, 143, 57, 57);
  popMatrix();
};

var drawOven = function(x, y, s){
  pushMatrix();
    translate(x, y);
    scale(s);
    
    rectMode(CENTER);
    stroke(0, 0, 0);
    
    fill(79, 79, 79);
    strokeWeight(7);
    ellipse(0, 75, 78, 30);
    
    strokeWeight(12);
    fill(219, 219, 219);
    rect(0, -10, 208, 162, 2);
    line(-98, -65, 102, -65);
    
    noFill();
    strokeWeight(4);
    stroke(58, 58, 58);
    ellipse(-50, -22, 25, 25);
    ellipse(-50, -22, 40, 40);
    ellipse(51, -22, 25, 25);
    ellipse(51, -22, 40, 40);
    ellipse(-50, 35, 25, 25);
    ellipse(-50, 35, 40, 40);
    ellipse(51, 35, 25, 25);
    ellipse(51, 35, 40, 40);
    
    rectMode(CORNER);
    
  popMatrix();
};

var drawConsumable = function(x, y, s, type, transparency){
  pushMatrix();
    translate(x, y);
    scale(s*0.075);
    translate(-200, -200);
    
    noStroke();
    fill(255, 255, 255, transparency);
    
    if(type === "b"){
      pushMatrix();
        translate(-30, -20);
        scale(1.1);
        beginShape();
          curveVertex(89, 179);
          curveVertex(89, 180);
          curveVertex(93, 163);
          curveVertex(98, 155);
          curveVertex(105, 157);
          curveVertex(111, 171);
          curveVertex(111, 200);
          curveVertex(103, 225);
          curveVertex(95, 235);
          curveVertex(88, 235);
          curveVertex(79, 223);
          curveVertex(71, 201);
          curveVertex(67, 159);
          curveVertex(72, 116);
          curveVertex(86, 79);
          curveVertex(102, 67);
          curveVertex(113, 71);
          curveVertex(117, 75);
          curveVertex(130, 95);
          curveVertex(144, 141);
          curveVertex(145, 199);
          curveVertex(146, 230);
          curveVertex(153, 268);
          curveVertex(162, 294);
          curveVertex(154, 297);
          curveVertex(89, 297);
          curveVertex(68, 283);
          curveVertex(51, 251);
          curveVertex(40, 201);
          curveVertex(37, 146);
          curveVertex(46, 85);
          curveVertex(60, 47);
          curveVertex(80, 22);
          curveVertex(108, 20);
          curveVertex(88, 20);
          curveVertex(187, 20);
          curveVertex(225, 22);
          curveVertex(245, 38);
          curveVertex(265, 77);
          curveVertex(276, 132);
          curveVertex(276, 183);
          curveVertex(274, 200);
          curveVertex(277, 230);
          curveVertex(294, 272);
          curveVertex(321, 301);
          curveVertex(352, 310);
          curveVertex(362, 310);
          curveVertex(363, 315);
          curveVertex(362, 324);
          curveVertex(356, 324);
          curveVertex(323, 324);
          curveVertex(323, 324);
          curveVertex(314, 327);
          curveVertex(314, 327);
          curveVertex(340, 342);
          curveVertex(345, 346);
          curveVertex(339, 357);
          curveVertex(339, 358);
          curveVertex(319, 347);
          curveVertex(319, 347);
          curveVertex(315, 355);
          curveVertex(309, 357);
          curveVertex(276, 338);
          curveVertex(276, 338);
          curveVertex(291, 356);
          curveVertex(293, 358);
          curveVertex(282, 366);
          curveVertex(280, 365);
          curveVertex(255, 337);
          curveVertex(255, 338);
          curveVertex(242, 342);
          curveVertex(242, 342);
          curveVertex(253, 354);
          curveVertex(253, 354);
          curveVertex(244, 364);
          curveVertex(244, 364);
          curveVertex(249, 370);
          curveVertex(249, 370);
          curveVertex(239, 381);
          curveVertex(235, 376);
          curveVertex(203, 339);
          curveVertex(184, 310);
          curveVertex(168, 271);
          curveVertex(159, 214);
          curveVertex(159, 154);
          curveVertex(147, 99);
          curveVertex(127, 65);
          curveVertex(108, 54);
          curveVertex(85, 60);
          curveVertex(66, 90);
          curveVertex(55, 134);
          curveVertex(57, 197);
          curveVertex(70, 236);
          curveVertex(91, 251);
          curveVertex(110, 240);
          curveVertex(119, 221);
          curveVertex(125, 186);
          curveVertex(121, 151);
          curveVertex(110, 130);
          curveVertex(99, 129);
          curveVertex(91, 144);
          curveVertex(87, 169);
          curveVertex(89, 180);
          endShape();
      popMatrix();
    }else if(type === "m"){
      pushMatrix();
        translate(0, 16);
        
        beginShape();
        curveVertex(2, 305);
        curveVertex(2, 305);
        curveVertex(2, 44);
        curveVertex(2, 44);
        curveVertex(6, 28);
        curveVertex(21, 12);
        curveVertex(40, 2);
        curveVertex(73, 2);
        curveVertex(354, 2);
        curveVertex(354, 2);
        curveVertex(376, 9);
        curveVertex(390, 23);
        curveVertex(398, 41);
        curveVertex(397, 65);
        curveVertex(397, 307);
        curveVertex(397, 307);
        curveVertex(391, 325);
        curveVertex(378, 339);
        curveVertex(356, 348);
        curveVertex(325, 348);
        curveVertex(72, 348);
        curveVertex(44, 348);
        curveVertex(19, 338);
        curveVertex(6, 319);
        curveVertex(6, 318);
        curveVertex(102, 304);
        curveVertex(118, 298);
        curveVertex(249, 299);
        curveVertex(249, 299);
        curveVertex(249, 231);
        curveVertex(255, 224);
        curveVertex(324, 224);
        curveVertex(324, 223);
        curveVertex(324, 125);
        curveVertex(324, 125);
        curveVertex(257, 125);
        curveVertex(249, 118);
        curveVertex(249, 50);
        curveVertex(249, 51);
        curveVertex(149, 51);
        curveVertex(150, 51);
        curveVertex(150, 119);
        curveVertex(143, 125);
        curveVertex(75, 125);
        curveVertex(76, 124);
        curveVertex(76, 220);
        curveVertex(76, 224);
        curveVertex(141, 224);
        curveVertex(150, 232);
        curveVertex(150, 294);
        curveVertex(151, 302);
        curveVertex(6, 318);
        curveVertex(2, 305);
        endShape();
      popMatrix();
    }else if(type === "s"){
      pushMatrix();
        translate(85, 0);
        scale(14.3);
        translate(8, 14);
        fill(255);
        rect(-7,-10,14,20);
        beginShape();
        vertex(-7,-11.5);
        vertex(7,-11.5);
        vertex(6,-14);
        vertex(-6,-14);
        endShape();
        beginShape();
        vertex(-7,11.5);
        vertex(7,11.5);
        vertex(6,14);
        vertex(-6,14);
        endShape();
      popMatrix();
    }else if(type === "p"){
      pushMatrix();
        translate(-7, 14);
        scale(13.2);
        translate(15, 13);
        
        rotate(-30);
        noFill();
        stroke(255);
        strokeWeight(2);
        rect(-15,-6,30,12,6);
        noStroke();
        fill(255);
        beginShape();
        curveVertex(3,6);
        curveVertex(3,6);
        curveVertex(4,2);
        curveVertex(3,-2);
        curveVertex(10,-2);
        curveVertex(14,-1);
        curveVertex(15,1);
        curveVertex(14,6);
        curveVertex(14,5);
        endShape();
        beginShape();
        vertex(4,4);
        vertex(4,4);
        vertex(-10,4);
        vertex(-12,2);
        vertex(-12,0);
        vertex(-9,2);
        vertex(4,2);
        vertex(4,2);
        endShape();
      popMatrix();
    }
    
  popMatrix();
};

var drawAmmo = function(x, y, s, type){
  pushMatrix();
    translate(x, y);
    scale(s*0.1);
    
    var colors = [];
    
    if(type === 1){
      colors = [
        color(51, 35, 0),
        color(192, 122, 0),
        color(242, 165, 0),
      ];
    }else if(type === 2){
      colors = [
        color(78, 0, 0),
        color(179, 0, 0),
        color(242, 0, 0),
      ];
    }else if(type === 3){
      colors = [
        color(0, 20, 51),
        color(0, 72, 179),
        color(0, 97, 242),
      ];
    }else if(type === 4){
      colors = [
        color(1, 32, 0),
        color(2, 111, 0),
        color(3, 150, 0),
      ];
    }
    
    noStroke();
    fill(colors[0]);
    rect(0, 0, 400, 400);
    fill(colors[1]);
    rect(55, 55, 290, 290);
    fill(colors[2]);
    rect(148, 105, 141, 128);
  popMatrix();
};

var drawFistIcon = function(x, y, s){
  pushMatrix();
    translate(x, y);
    scale(s);
    translate(-88, -76);
    
    strokeWeight(10);
    stroke(50, 50, 50);
    fill(255, 255, 255);
    beginShape();
    curveVertex(182, 313);
    curveVertex(182, 314);
    curveVertex(211, 286);
    curveVertex(222, 278);
    curveVertex(242, 266);
    curveVertex(263, 248);
    curveVertex(290, 214);
    curveVertex(307, 191);
    curveVertex(306, 174);
    curveVertex(298, 164);
    curveVertex(293, 161);
    curveVertex(294, 150);
    curveVertex(290, 138);
    curveVertex(280, 132);
    curveVertex(274, 133);
    curveVertex(278, 120);
    curveVertex(276, 108);
    curveVertex(264, 100);
    curveVertex(249, 104);
    curveVertex(243, 111);
    curveVertex(246, 101);
    curveVertex(239, 88);
    curveVertex(226, 83);
    curveVertex(215, 86);
    curveVertex(194, 104);
    curveVertex(192, 98);
    curveVertex(188, 93);
    curveVertex(180, 96);
    curveVertex(143, 116);
    curveVertex(132, 129);
    curveVertex(121, 151);
    curveVertex(116, 175);
    curveVertex(119, 200);
    curveVertex(117, 211);
    curveVertex(97, 228);
    curveVertex(96, 234);
    curveVertex(104, 249);
    curveVertex(131, 281);
    curveVertex(163, 305);
    curveVertex(182, 314);
    curveVertex(182, 304);
    endShape();
    line(145, 149, 160, 137);
    line(172, 125, 204, 96);
    line(220, 134, 250, 104);
    line(253, 155, 277, 129);
    line(272, 184, 294, 158);
  popMatrix();
};

var hutRoof = function(x,y,s,r){
    pushMatrix();
    translate(x,y);
    scale(s);
    rotate(r);
    var thing = function(x,y,s,seed,weight){
        strokeWeight(weight);
        pushMatrix();
        randomSeed(seed);
        translate(x,y);
        scale(s);
        beginShape();
        for(var i = 20; i < 380; i += ~~random(20,50)){ 
            vertex(i,20+(i%4 < 2?5:0));
        }
        for(var i = 20; i < 380; i += ~~random(20,50)){ 
            vertex(380+(i%4 < 2?5:0),i);
        }
        for(var i = 20; i < 380; i += ~~random(20,50)){ 
            vertex(380-i,380+(i%4 < 2?5:0));
        }
        for(var i = 20; i < 380; i += ~~random(20,50)){ 
            vertex(20+(i%4 < 2?5:0),380-i);
        }
        endShape(CLOSE);
        popMatrix();
    };
    stroke(45);
    strokeWeight(3);
    fill(237,158,36);
    quad(125,380,275,380,250,400,150,400);
    stroke(102, 59, 6,40);
    for(var i = 150; i <= 250; i += ~~random(15,25)){
        line(i,380,i,400);
    }
    stroke(45);
    fill(191,126,25);
    thing(0,0,1,11,3);
    fill(215,143,30);
    thing(50,50,0.75,6,3.5);
    fill(237,158,36);
    thing(100,100,0.5,6,6);
    strokeWeight(6);
    line(22,24,369,371);
    line(28,386,383,22);
    strokeWeight(3);
    stroke(102, 59, 6,40);
    for(var i = 20; i < 200; i += ~~random(15,25)){
        line(24,i,i,i);
        line(24,i+200,210-i,i+200);
    }
    for(var i = 20; i < 200; i += ~~random(15,25)){
        line(i,380,i,410-i);
        line(i+200,380,i+200,i+210);
    }
    for(var i = 20; i < 200; i += ~~random(15,25)){
        line(i,24,i,i);
        line(i+200,24,i+200,210-i);
    }
    for(var i = 20; i <=200; i += ~~random(15,25)){
        line(380,i,410-i,i);
        line(380,i+200,i+200,i+200);
    }
    
    
    strokeWeight(5);
    stroke(45);
    fill(221,164,76);
    ellipse(203,203,65,65);
    var leaf = function(x,y,r){
        pushMatrix();
        translate(x,y);
        rotate(r);
        scale(0.8);
        fill(112, 173, 56);
        beginShape();
        vertex(58,9);
        bezierVertex(36,20,17,11,14,15);
        bezierVertex(24,27,60,18,58,9);
        endShape();
        popMatrix();
    };
    strokeWeight(3);
    leaf(49,175,90);
    leaf(19,236,319);
    popMatrix();
};

//{
  
  background(75, 75, 75);
  var deathSkullIMG = get(0, 0, 400, 400);

  background(0);
  pushMatrix();
    translate(-15, -17);
    scale(1.08);
    
    noStroke();
    fill(255, 255, 255);
    beginShape();
    curveVertex(106, 130);
    curveVertex(106, 130);
    curveVertex(117, 117);
    curveVertex(129, 106);
    curveVertex(128, 103);
    curveVertex(123, 97);
    curveVertex(110, 78);
    curveVertex(94, 53);
    curveVertex(83, 32);
    curveVertex(73, 19);
    curveVertex(59, 19);
    curveVertex(50, 25);
    curveVertex(46, 35);
    curveVertex(47, 46);
    curveVertex(50, 52);
    curveVertex(48, 53);
    curveVertex(43, 51);
    curveVertex(33, 47);
    curveVertex(24, 49);
    curveVertex(17, 57);
    curveVertex(16, 71);
    curveVertex(26, 80);
    curveVertex(46, 89);
    curveVertex(70, 104);
    curveVertex(95, 123);
    curveVertex(108, 130);
    endShape();
    
    beginShape();
    curveVertex(270, 106);
    curveVertex(270, 106);
    curveVertex(281, 116);
    curveVertex(290, 127);
    curveVertex(295, 126);
    curveVertex(302, 121);
    curveVertex(322, 108);
    curveVertex(346, 94);
    curveVertex(368, 85);
    curveVertex(379, 79);
    curveVertex(385, 68);
    curveVertex(381, 55);
    curveVertex(369, 49);
    curveVertex(355, 50);
    curveVertex(346, 55);
    curveVertex(343, 53);
    curveVertex(348, 46);
    curveVertex(352, 34);
    curveVertex(348, 23);
    curveVertex(341, 18);
    curveVertex(332, 18);
    curveVertex(323, 22);
    curveVertex(315, 35);
    curveVertex(303, 58);
    curveVertex(292, 77);
    curveVertex(271, 106);
    endShape();
    
    beginShape();
    curveVertex(114, 262);
    curveVertex(114, 262);
    curveVertex(124, 272);
    curveVertex(137, 284);
    curveVertex(133, 290);
    curveVertex(124, 302);
    curveVertex(108, 326);
    curveVertex(91, 353);
    curveVertex(81, 373);
    curveVertex(71, 383);
    curveVertex(59, 382);
    curveVertex(47, 373);
    curveVertex(46, 359);
    curveVertex(50, 348);
    curveVertex(48, 346);
    curveVertex(42, 350);
    curveVertex(31, 353);
    curveVertex(19, 347);
    curveVertex(16, 336);
    curveVertex(19, 326);
    curveVertex(33, 317);
    curveVertex(54, 306);
    curveVertex(81, 288);
    curveVertex(114, 262);
    endShape();
    
    beginShape();
    curveVertex(261, 283);
    curveVertex(261, 283);
    curveVertex(272, 275);
    curveVertex(283, 264);
    curveVertex(287, 268);
    curveVertex(311, 285);
    curveVertex(341, 303);
    curveVertex(368, 315);
    curveVertex(383, 326);
    curveVertex(383, 341);
    curveVertex(376, 350);
    curveVertex(361, 352);
    curveVertex(345, 346);
    curveVertex(342, 346);
    curveVertex(347, 351);
    curveVertex(352, 366);
    curveVertex(347, 379);
    curveVertex(334, 383);
    curveVertex(320, 378);
    curveVertex(314, 368);
    curveVertex(299, 337);
    curveVertex(281, 311);
    curveVertex(261, 283);
    endShape();
    
    ellipse(199, 191, 190, 190);
    rect(150, 265, 14, 52);
    rect(179, 268, 13, 49);
    rect(207, 268, 12, 49);
    rect(233, 266, 13, 51);
    fill(0, 0, 0);
    ellipse(146, 193, 56, 56);
    ellipse(253, 193, 56, 54);
    triangle(177, 243, 199, 208, 222, 244);
  popMatrix();
  var masking1 = get(0, 0, 400, 400);
  
  if(deathSkullIMG && masking1){
    deathSkullIMG.mask(masking1);
  }
//} load death icon
var drawDeathSkull = function(x, y, s){
  s = 400*s;
  image(deathSkullIMG, x-s/2, y-s/2, s, s);
};

var keys = [];
keyPressed = function(){
  keys[keyCode] = true;
};
keyReleased = function(){
  keys[keyCode] = false;
  fKey = false;
};

var circleRect = function(cx,cy,cd,rx,ry,rw,rh){
  var testX = cx;
  var testY = cy;
  if (cx < rx){        
    testX = rx; 
  }
  else if (cx > rx+rw){ 
    testX = rx+rw;
  }
  if (cy < ry){        
    testY = ry;
  }
  else if (cy > ry+rh){ 
    testY = ry+rh;
  }
  var distX = cx-testX;
  var distY = cy-testY;
  var distance = sqrt( (distX*distX) + (distY*distY) );

  return (distance <= cd/2);
};

var pointRect = function(px, py, rx, ry, rw, rh){
  return (px > rx && px < rx+rw && py > ry && py < ry+rh);
};

var pointCircle = function(px, py, cx, cy, cs){
  return (dist(px, py, cx, cy) < cs/2);
};

var crates = [];
for(var i = 0; i < 500; i++){
  crates.push({
    x: random(0, 20000),
    y: random(0, 20000),
    s: 1,
    type: floor(random(1, 4)),
    health: 96,
  });
}

var stones = [];
for(var i = 0; i < 500; i++){
  stones.push({
    x: random(0, 20000),
    y: random(0, 20000),
    s: 1,
    type: 1,
    health: 250,
  });
}

var barrels = [];
for(var i = 0; i < 500; i++){
  barrels.push({
    x: random(0, 20000),
    y: random(0, 20000),
    s: 1,
    health: 150,
    smokeParticles: [],
  });
}

var bushes = [];
for(var i = 0; i < 500; i++){
  bushes.push({
    x: random(0, 20000), 
    y: random(0, 20000),
    type: floor(random(1, 3)),
    health: 120,
  });
}

var trees = [];
for(var i = 0; i < 500; i++){
  trees.push({
    x: random(0, 20000),
    y: random(0, 20000),
    s: 1,
    type: 1,
    health: 175,
  });
}

var hut = [];
for(var i = 0; i < 500; i++){
  hut.push({
    x: random(0, 20000),
    y: random(0, 20000),
    s: 1,
    type: 1,
    health: 175,
  });
}
var bullets = [];
var bullet = function(x,y,type,angle,from){
  this.x = x;
  this.y = y;
  this.startX = x;
  this.startY = y;
  this.angle = angle;
  this.speed = 30;
  this.from = from;
  this.timeFlying = 0;
  this.damage = 14;
  this.active = true;
  this.hitTimer = 0;
};
bullet.prototype.show = function(){
  noStroke();
  if(this.active === true){
    pushMatrix();
      translate(this.x, this.y);
      rotate(~~this.angle);
      translate(-this.x, -this.y);
      
      rectMode(CENTER);
      var drawLimit = constrain(dist(this.startX, this.startY, this.x, this.y) / 1.5, 1, 255);
      for(var i = 0; i < drawLimit; i += 25){
        fill(255, 255, 255, 255 - i);
        rect(this.x - i, this.y, 25, 4);
      }
      rectMode(CORNER);
    popMatrix();
    
  }else{
    fill(255, 255, 255, 255 - this.hitTimer * 8);
    ellipse(this.x, this.y, this.hitTimer, this.hitTimer);
  }
};
bullet.prototype.update = function(){
  if(this.active){
    this.x += cos(this.angle)*this.speed;
    this.y += sin(this.angle)*this.speed;
    this.timeFlying++;
    
  }else{
    this.hitTimer += 2;
  }
};

var collectibleTypes = "bmsp".split('');
var collectibles = [];

var AI = [];

var player = function(x, y, isUser, name){
  this.name = name;
  this.x = x;
  this.y = y;
  this.px =x;
  this.py = y;
  this.angle = 0;
  this.punch = false;
  this.punchTimer = 0;
  this.speed = 5;
  this.w = 45;
  this.h = 45;
  this.shootTimer = 0;
  this.reloadTime = 10;
  this.selectedWeapon = 1;
  this.health = 100;
  this.isUser = isUser;
  this.items = [
      0, //bandages
      0, //medkits
      0, //sodas
      0 //pills
];
};
player.prototype.draw = function() {
  if(this.isUser){
    this.angle = atan2(mouseY-300, mouseX-300)+90;
  }
  
  if(this.health > 0){
    if(this.isUser){
      drawPlayer(300, 300, 0.15, this.angle, this.punch, this.punchTimer);
    }else{
      drawPlayer(this.x, this.y, 0.15, this.angle, this.punch, this.punchTimer);
    }
    
  }else{
    if(this.isUser){
      drawDeathSkull(300, 300, 0.25);
      
      textFont(createFont("sans-serif Bold"), 25);
      textAlign(CENTER);
      fill(0, 0, 0);
      text(this.name, 300, 375);
      fill(200, 200, 200);
      text(this.name, 298, 373);
      
    }else{
      drawDeathSkull(this.x, this.y, 0.25);
      
      textFont(createFont("sans-serif Bold"), 25);
      textAlign(CENTER);
      fill(0, 0, 0);
      text(this.name, this.x, this.y);
      fill(200, 200, 200);
      text(this.name, this.x-2, this.y-2);
    }
  }
};
player.prototype.move = function(){
  this.px = this.x;
  this.py = this.y;
  
  if(this.health > 0){
    if(this.isUser){
      if (keys[87] || keys[UP]){
        this.y -= this.speed;
      }
      if (keys[83] || keys[DOWN]){
        this.y += this.speed; 
      }
      if (keys[68] || keys[RIGHT]){
        this.x += this.speed;
      }
      if (keys[65] || keys[LEFT]){
        this.x -= this.speed;
      }
    }else{
      this.angle += 5;
      this.x += sin(frameCount) * this.speed;
      this.y += cos(frameCount) * this.speed;
    }
  }
};
player.prototype.changeWeapon = function(){
  if(keys[49]){
    this.selectedWeapon = 1;
  }else if(keys[50]){
    this.selectedWeapon = 2;
  }else if(keys[51]){
    this.selectedWeapon = 3;
  }else if(keys[52]){
    this.selectedWeapon = 4;
  }
};
player.prototype.startAttack = function(){
  if(this.selectedWeapon > 2 && this.punchTimer === 0){
    if(random(0, 1) < 0.5){
      this.punch = 'l';
    }else{
      this.punch = 'r';
    }
    this.punchTimer = 1;
  }
};
player.prototype.attack = function(){
  if(this.punchTimer > 0){
    this.punchTimer++;
   
  } 
  if(this.punchTimer > 20){
    this.punchTimer = 0;
    this.punch = false;
  }
   
  this.shootTimer++;
  
  if(this.selectedWeapon < 3 && mouseIsPressed){
    if(this.shootTimer > this.reloadTime){
      this.shootTimer = 0;
      bullets.push(new bullet(
        this.x + 300 + cos(this.angle - 90) * 30,
        this.y + 300 + sin(this.angle - 90) * 30,
        1,
        this.angle - 90
      ));
     if (sound === true){
      playSound(getSound("rpg/hit-thud"));
        playSound(getSound("rpg/metal-clink"));}
    }
  }
  
};
player.prototype.rectColl = function(x, y, w, h){
  if(this.isUser){
    if(circleRect(300, 300, 45, x, y, w, this.speed)){
      this.y -= this.speed;
    }
    if(circleRect(300, 300, 45, x, y, this.speed, h)){
      this.x -= this.speed;
    }
    if(circleRect(300, 300, 45, x + w - this.speed, y, this.speed, h)){
      this.x += this.speed;
    }
    if(circleRect(300, 300, 45, x, y + h - this.speed, w, this.speed)){
      this.y += this.speed;
    }
  }else{
    if(circleRect(this.x, this.y, 45, x, y, w, this.speed)){
      this.y -= this.speed;
    }
    if(circleRect(this.x, this.y, 45, x, y, this.speed, h)){
      this.x -= this.speed;
    }
    if(circleRect(this.x, this.y, 45, x + w - this.speed, y, this.speed, h)){
      this.x += this.speed;
    }
    if(circleRect(this.x, this.y, 45, x, y + h - this.speed, w, this.speed)){
      this.y += this.speed;
    }
  }
};
player.prototype.circColl = function(x, y, d){
  if(dist(300, 300, x, y) <= 25 + d/2){
    var a = atan2(300 - y, 300 - x);
    var distance = dist(300, 300, x, y)+this.speed;
    var s = d-distance;
    this.x += cos(a) * s / 6;
    this.y += sin(a) * s / 6;
  }
};
player.prototype.runCollisions = function(){
  for(var i = 0; i < crates.length; i++){
    if(crates[i].x-this.x >= -crates[i].s*120 && crates[i].x-this.x <= 600 && crates[i].y-this.y >= -crates[i].s*120 && crates[i].y-this.y <= 600){
      this.rectColl(crates[i].x-this.x-crates[i].s*60, crates[i].y-this.y-crates[i].s*60, crates[i].s*120, crates[i].s*120);
    }
  }
  
  for(var i = 0; i < stones.length; i++){
    if(stones[i].x-this.x >= -stones[i].s*112 && stones[i].x-this.x <= 600+stones[i].s*112 && stones[i].y-this.y >= -stones[i].s*112 && stones[i].y-this.y <= 600+stones[i].s*112){
      this.circColl(stones[i].x-this.x, stones[i].y-this.y, stones[i].s*112);
    }
  }
  
  for(var i = 0; i < barrels.length; i++){
    if(barrels[i].x-this.x >= -barrels[i].s*100 && barrels[i].x-this.x <= 600+barrels[i].s*100 && barrels[i].y-this.y >= -barrels[i].s*100 && barrels[i].y-this.y <= 600+barrels[i].s*100){
      this.circColl(barrels[i].x-this.x, barrels[i].y-this.y, barrels[i].s*100);
    }
  }
  
  for(var i = 0; i < trees.length; i++){
    var s = map(trees[i].health, 0, 175, 0.5, 1);
    if(trees[i].x-this.x >= -s*240 && trees[i].x-this.x <= 600+s*240 && trees[i].y-this.y >= -s*240 && trees[i].y-this.y <= 600+s*240){
      this.circColl(trees[i].x-this.x, trees[i].y-this.y, s*75);
    }
  }
  
};
player.prototype.pickUpItem = function(item, index, type, amount){
    if(type === "consumables"){
        if(item === "b"){this.items[0]+=amount;}
        if(item === "m"){this.items[1]+=amount;}
        if(item === "s"){this.items[2]+=amount;}
        if(item === "p"){this.items[3]+=amount;}
        collectibles[index].pickedUp = true;
    }
    if (sound === true){
    playSound(getSound("rpg/metal-chime"));
        playSound(getSound("rpg/coin-jingle"));}
};
player.prototype.drawItem = function(){
    for(var i=0; i<this.items.length; i++){
        fill(255, 255, 255);
        textSize(19);
        text(this.items[i], 536, ((i+1)*30)+100);
    }
};
player.prototype.canPickUp = function(x, y, item){
    if(dist(this.x, this.y, x-300, y-300) < 35){
        return dist(this.x, this.y, x-300, y-300);
    }
    else{
        return false;
    }
};
player.prototype.showPickUp = function(item){
        textSize(25);
        fill(0, 0, 0, 40);
        rect(this.x+280, this.y+330, 30, 30, 10);
        fill(255, 255, 255);
        text("F", this.x+287, this.y+355);
        var txt = "";
        if(item === "b"){txt = "Bandages";}
        else if(item === "m"){txt = "Med Kit";}
        else if(item === "s"){txt = "Soda";}
        else if(item === "p"){txt = "Pills";}
        fill(0, 0, 0, 40);
        rect(this.x+320, this.y+330, txt.length*15, 30, 10);
        fill(255, 255, 255);
        text(txt, this.x+324, this.y+355);
};

var mapSize = 20000;

for(var i = 0; i < 5; i++){
  AI.push(new player(
    random(0, mapSize), 
    random(0, mapSize), 
    false, 
    "AI " + i)
  );
}

var user = new player(mapSize / 2, mapSize / 2, true, "Player 1");

var drawMap = function(){
  background(111, 163, 78);
  
  noFill();
  strokeWeight(3);
  stroke(0, 0, 0, 25);
  var s = mapSize / 45;
  for (var i = 0; i < 45; i++) {
    for (var j = 0; j < 45; j++) {
      if(i * s - user.x >= -s && i * s - user.x <= 600 && j * s - user.y >= -s && j * s - user.y <= 600){
        rect(i * s, j * s, s, s);
      }
    }
  }
};

var potatos = 0;

//{
drawMap();
drawCrate(107, 110, 1, 1);
drawCrate(304, 110, 1, 2);
drawCrate(504, 110, 1, 3);
drawStone(84, 275, 1, 1);
drawBarrel(84, 425, 1);
drawBush(520, 275, 1, 1);
drawBush(520, 425, 1, 2);
drawTree(300, 475, 1, 1);
drawAmmo(185, 70, 1, 1);
drawAmmo(185, 120, 1, 2);
drawAmmo(385, 70, 1, 3);
drawAmmo(385, 120, 1, 4);
filter(BLUR, 4);
var titleBack = get(0, 0, 600, 600);
//} title background
//{
  noStroke();
  for(var i = 1; i < 397; i++){
    fill(lerpColor(color(205, 210, 16), color(255, 255, 255), 0.4+sin(i*4)/2.6));
    rect(i, 1, 2, 119);
  }
  
  var filling1 = get(0, 0, 400, 125);
  
  background(0);
  fill(255);
  rect(1, 1, 397, 119, 15);
  
  var masking1 = get(0, 0, 400, 125);
  
  if(filling1 && masking1){
    filling1.mask(masking1);
  }
  
  noStroke();
  pushMatrix();
    rotate(45);
    for(var i = 62; i < 110; i++){
      fill(lerpColor(color(205, 210, 16), color(255, 255, 255), 0.4+sin(i*23)/2.6));
      rect(i-9, -44, 2, 119);
    }
  popMatrix();
  
  var filling2 = get(0, 0, 400, 400);
  
  background(0);
  fill(255, 255, 255);
  pushMatrix();
    scale(0.92);
    beginShape();
    curveVertex(68, 50);
    curveVertex(68, 50);
    curveVertex(66, 42);
    curveVertex(59, 36);
    curveVertex(48, 34);
    curveVertex(42, 37);
    curveVertex(37, 44);
    curveVertex(32, 57);
    curveVertex(29, 63);
    curveVertex(30, 72);
    curveVertex(36, 79);
    curveVertex(47, 83);
    curveVertex(59, 81);
    curveVertex(66, 73);
    curveVertex(68, 64);
    curveVertex(68, 49);
    endShape();
  popMatrix();
  
  var masking2 = get(0, 0, 400, 400);
  
  if(filling2 && masking2){
    filling2.mask(masking2);
  }
  
  
  // draw the stuff
  background(0, 0, 0, 0);
  image(filling1, 0, 0);
  fill(41, 37, 1);
  rect(6, 6, 387, 109, 15);
  
  fill(136, 123, 8);
  beginShape();
  curveVertex(68, 50);
  curveVertex(68, 50);
  curveVertex(66, 42);
  curveVertex(59, 36);
  curveVertex(48, 34);
  curveVertex(42, 37);
  curveVertex(37, 44);
  curveVertex(32, 57);
  curveVertex(29, 63);
  curveVertex(30, 72);
  curveVertex(36, 79);
  curveVertex(47, 83);
  curveVertex(59, 81);
  curveVertex(66, 73);
  curveVertex(68, 64);
  curveVertex(68, 49);
  endShape();
  
  image(filling2, 5, 4);
  
  var potatoCounterBox = get(1, 1, 397, 119);
//} potato counter box
//{
  background(0, 0, 0, 0);
  fill(25, 35, 15, 240);
  rect(19, 486, 334, 109, 5);
  for(var i = 19; i < 350; i += 2){
    fill(0, 0, 0, 200*sin((i-5)/2)-30);
    rect(i, 501, 2, 25);
  }
  var missionsBox = get(19, 486, 334, 109);
//} missions box 

var titleScreen = function(){
  cursor('default');
  
  //load potato box number
  noStroke();
  for(var i = 6; i < 31; i++){
    fill(lerpColor(color(205, 210, 16), color(255, 255, 255), 0.5+sin(i*24)/2));
    rect(1, i-6, 100, 1);
  }
  var filling1 = get(0, 0, 75, 25);
  
  background(0);
  fill(255, 255, 255);
  textFont(createFont("sans-serif Bold"), 28);
  text(potatos, 5, 25);
  var masking1 = get(0, 0, 75, 25);
  
  if(filling1 && masking1){
    filling1.mask(masking1);
  }
  
  background(255, 255, 255);
  image(titleBack, 0, 0);
  
  drawTitleLogo(95, 20, 1);
  
  textAlign(BASELINE);
  
  //username box
  noStroke();
  fill(25, 35, 15, 235);
  if(mouseX > 200 && mouseX < 200+200 && mouseY > 180 && mouseY < 180+40){
    cursor('pointer');
    fill(0, 0, 0);
  }
  rect(200, 180, 200, 40, 5);
  
  //prestige box
  fill(25, 35, 15, 240);
  rect(165, 247, 275, 110, 5);
  drawPlayer(216, 306, 0.17, 0, false, 17);
  noStroke();
  fill(0, 0, 0);
  rect(268, 258, 150, 40, 5);
  fill(96, 128, 59);
  rect(268, 309, 150, 40, 5);
  pushMatrix();
    if(mouseX > 328 && mouseX < 268+150 && mouseY > 309 && mouseY < 309+40){
      cursor('pointer');
      translate(0, 3);
      if(clicked){
        scene = 0;
        println("Not Yet Implemented");
      }
    }
    fill(131, 175, 80);
    rect(268, 306, 150, 40, 5);
    
    textSize(19);
    fill(255, 255, 255);
    text("Loadout", 305, 333);
  popMatrix();
  
  //battle button
  fill(97, 64, 103);
  rect(195, 399, 210, 50, 5);
  pushMatrix();
    if(mouseX > 195 && mouseX < 195+210 && mouseY > 399 && mouseY < 399+50){
      cursor('pointer');
      translate(0, 3);
      if(clicked){
        scene = 1;
        user.name = userName;
      }
    }
    fill(159, 91, 169);
    rect(195, 396, 210, 50, 5);
    
    fill(255, 255, 255);
    textSize(33);
    text("Battle", 253, 433);
  popMatrix();
  
  //missions
  image(missionsBox, 19, 486);
  
  //potato box
  image(potatoCounterBox, 370, 486, 210, 50);
  imageMode(CENTER);
  image(filling1, 503, 508);
  imageMode(CORNER);
  
  //shop button
  fill(97, 64, 103);
  rect(370, 546, 210, 50, 5);
  pushMatrix();
    if(mouseX > 370 && mouseX < 370+210 && mouseY > 546 && mouseY < 546+50){
      cursor('pointer');
      translate(0, 3);
      if(clicked){
        scene = 0;
        println("Not Yet Implemented");
      }
    }
    
    fill(159, 91, 169);
    rect(370, 543, 210, 50, 5);
    //shopping cart
    pushMatrix();
      translate(398, 554);
      scale(0.23);
      
      strokeWeight(9);
      stroke(255, 255, 255);
      line(13, 13, 27, 16);
      line(26, 16, 44, 96);
      line(44, 95, 124, 95);
      noStroke();
      fill(255, 255, 255);
      beginShape();
      curveVertex(30, 27);
      curveVertex(30, 27);
      curveVertex(130, 27);
      curveVertex(139, 27);
      curveVertex(144, 30);
      curveVertex(143, 38);
      curveVertex(134, 75);
      curveVertex(130, 82);
      curveVertex(118, 82);
      curveVertex(41, 82);
      curveVertex(41, 82);
      endShape();
      beginShape();
      curveVertex(50, 105);
      curveVertex(50, 106);
      curveVertex(74, 106);
      curveVertex(74, 106);
      curveVertex(73, 113);
      curveVertex(69, 116);
      curveVertex(56, 116);
      curveVertex(52, 112);
      curveVertex(51, 106);
      endShape();
      beginShape();
      curveVertex(93, 105);
      curveVertex(93, 106);
      curveVertex(117, 106);
      curveVertex(117, 109);
      curveVertex(117, 111);
      curveVertex(113, 116);
      curveVertex(97, 116);
      curveVertex(93, 106);
      endShape();
    popMatrix();
    
    fill(255, 255, 255);
    textSize(25);
    text("SHOP", 447, 578);
  popMatrix();
  
  
  textFont(createFont("sans-serif Bold"), 19);
  text(userName, 209, 207);
  
  fill(216, 200, 53);
  text("Prestige 0", 296, 285);
  
  textSize(17);
  text("MISSIONS", 147, 520);
  
};

var game = function(){
  cursor('crosshair');
  
  user.move();
  user.runCollisions();
  user.changeWeapon();
  user.attack();
  
  pushMatrix();
    translate(-user.x, -user.y);
    
    drawMap();
    
    // draw crates
    for(var i = 0; i < crates.length; i++){
      var drawSize = crates[i].s * 120;
      var drawX = crates[i].x - user.x - drawSize / 2;
      var drawY = crates[i].y - user.y - drawSize / 2;
      if(drawX >= -drawSize && drawX <= 600 && drawY >= -drawSize && drawY <= 600){
        drawCrate(crates[i].x, crates[i].y, crates[i].s, crates[i].type);
      }
      
    }
    
    // draw stones
    for(var i = 0; i < stones.length; i++){
      var drawSize = stones[i].s * 112;
      var drawX = stones[i].x - user.x;
      var drawY = stones[i].y - user.y;
      if(drawX >= -drawSize && drawX <= 600 + drawSize && drawY >= -drawSize && drawY <= 600 + drawSize){
        drawStone(stones[i].x, stones[i].y, stones[i].s, stones[i].type);
      }
    }
    
    // draw barrels
    for(var i = 0; i < barrels.length; i++){
      var drawSize = barrels[i].s * 100;
      var drawX = barrels[i].x - user.x;
      var drawY = barrels[i].y - user.y;
      if(drawX >= -drawSize && drawX <= 600+drawSize && drawY >= -drawSize && drawY <= 600+drawSize){
        drawBarrel(barrels[i].x, barrels[i].y, barrels[i].s);
        
        if(barrels[i].health < 30 && frameCount % round(random(12, 14)) === 0){
          barrels[i].smokeParticles.push([barrels[i].x, barrels[i].y, random(8, 15), random(50, 200)]);
        }
        
        // run smoke particls for barrels
        for(var p = 0; p < barrels[i].smokeParticles.length; p++){
          var particle = barrels[i].smokeParticles[p];
          var smokeSize = barrels[i].smokeParticles[p][1];
          fill(0, 0, 0, particle[3]);
          ellipse(particle[0], particle[1], particle[2], particle[2]);
          
          barrels[i].smokeParticles[p][0] += 1;
          barrels[i].smokeParticles[p][1] += -1+sin(p*11+(particle[0]-barrels[i].x)*11);
          barrels[i].smokeParticles[p][3] -= 2;
          
          if(particle[0]-barrels[i].x > 100){
            barrels[i].smokeParticles.splice(p, 1);
            p--;
          }
        }
      }
    }
    // draw barrels
    for(var i = 0; i < hut.length; i++){
      var drawSize = hut[i].s * 100;
      var drawX = hut[i].x - user.x;
      var drawY = hut[i].y - user.y;
      if(drawX >= -drawSize && drawX <= 600+drawSize && drawY >= -drawSize && drawY <= 600 + drawSize){
        drawBarrel(hut[i].x, hut[i].y, hut[i].s);
        
        if(hut[i].health < 30 && frameCount % round(random(12, 14)) === 0){
          hut[i].smokeParticles.push([hut[i].x, hut[i].y, random(8, 15), random(50, 200)]);
        }
        
        // run smoke particls for barrels
        for(var p = 0; p < hut[i].smokeParticles.length; p++){
          var particle = hut[i].smokeParticles[p];
          var smokeSize = hut[i].smokeParticles[p][1];
          fill(0, 0, 0, particle[3]);
          ellipse(particle[0], particle[1], particle[2], particle[2]);
          
          barrels[i].smokeParticles[p][0] += 1;
          barrels[i].smokeParticles[p][1] += -1+sin(p*11+(particle[0]-barrels[i].x)*11);
          barrels[i].smokeParticles[p][3] -= 2;
          
          if(particle[0]-barrels[i].x > 100){
            barrels[i].smokeParticles.splice(p, 1);
            p--;
          }
        }
      }
    }
    
    var closestCollectable = 100;
    // draw collectables
    for(var i = 0; i < collectibles.length; i++){
      if(!collectibles[i].pickedUp){
          strokeWeight(3);
          stroke(255, 255, 255, 200);
          noFill();
          ellipse(collectibles[i].x, collectibles[i].y, 50, 50);
          drawConsumable(collectibles[i].x, collectibles[i].y, 1, collectibles[i].type, 200);
          user.canPickUp(collectibles[i].x, collectibles[i].y, collectibles[i].type);
          if(user.canPickUp(collectibles[i].x, collectibles[i].y) && keys[70] && fKey === false){
              user.pickUpItem(collectibles[i].type, i, "consumables", 1);
              fKey = true;
          }
      }
    }
    
    // run AI
    for(var i = 0; i < AI.length; i++){
      var drawX = AI[i].x - user.x;
      var drawY = AI[i].y - user.y;
      if(drawX > -30 && drawX < 630 && drawY > -30 && drawY < 630){
        AI[i].draw();
      }
      AI[i].move();
      // AI[i].attack();
      // if(random(0, 1) < 1){
      //   AI[i].startAttack();
      // }
      AI[i].runCollisions();
    }
    
  popMatrix();
  
  user.draw();
  
  pushMatrix();
    translate(-user.x, -user.y);
    
    // draw bushes
    for(var i = 0; i < bushes.length; i++){
      var drawSize = 136;
      var drawX = bushes[i].x - user.x;
      var drawY = bushes[i].y - user.y;
      if(drawX >= -drawSize && drawX <= 600 + drawSize && drawY >= -drawSize && drawY <= 600 + drawSize){
        drawBush(bushes[i].x, bushes[i].y, 1, bushes[i].type);
      }
    }
    
    // draw trees
    for(var i = 0; i < trees.length; i++){
      var drawSize = trees[i].s * 240;
      var drawX = trees[i].x - user.x;
      var drawY = trees[i].y - user.y;
      if(drawX >= -drawSize && drawX <= 600 + drawSize && drawY >= -drawSize && drawY <= 600 + drawSize){
        drawTree(trees[i].x, trees[i].y, trees[i].s, trees[i].type);
      }
    }
    
    // run bullets
    for(var i = 0; i < bullets.length;i++){
      bullets[i].show();
      bullets[i].update();
      
      if(bullets[i].active){
        if(pointCircle(bullets[i].x-user.x, bullets[i].y-user.y, 300, 300, 26)){
          user.health -= bullets[i].damage;
          bullets[i].active = false;
        }
        
        for(var j = 0; j < crates.length; j++){
          if(pointRect(bullets[i].x, bullets[i].y, crates[j].x-crates[j].s*60, crates[j].y-crates[j].s*60, crates[j].s*120, crates[j].s*120)){
            crates[j].health -= bullets[i].damage;
            bullets[i].active = false;
            if(crates[j].health <= 0){
              for(var k = 0; k < 3; k++){
                collectibles.push({
                  x: crates[j].x + random(-50, 50),
                  y: crates[j].y + random(-50, 50),
                  type: collectibleTypes[floor(random(0, collectibleTypes.length))],
                  pickedUp: false
                });
              }
              crates.splice(j, 1);
              j--;
            }else{
              crates[j].s = map(crates[j].health, 0, 96, 0.5, 1);
            }
          }
        }
        
        for(var j = 0; j < stones.length; j++){
          if(pointCircle(bullets[i].x, bullets[i].y, stones[j].x, stones[j].y, stones[j].s*112)){
            stones[j].health -= bullets[i].damage;
            bullets[i].active = false;
            if(stones[j].health <= 0){
              stones.splice(j, 1);
              j--;
            }else{
              stones[j].s = map(stones[j].health, 0, 250, 0.5, 1);
            }
          }
        }
        
        for(var j = 0; j < barrels.length; j++){
          if(pointCircle(bullets[i].x, bullets[i].y, barrels[j].x, barrels[j].y, barrels[j].s*100)){
            barrels[j].health -= bullets[i].damage;
            bullets[i].startX = bullets[i].x;
            bullets[i].startY = bullets[i].y;
            bullets[i].angle += 180;
            if(barrels[j].health <= 0){
              for(var a = 0; a < 360; a += random(10, 20)){
                bullets.push(new bullet(barrels[j].x, barrels[j].y, 1, a));
              }
              barrels.splice(j, 1);
              j--;
            }else{
              barrels[j].s = map(barrels[j].health, 0, 150, 0.5, 1);
            }
          }
        }
        
        for(var j = 0; j < trees.length; j++){
          if(pointCircle(bullets[i].x, bullets[i].y, trees[j].x, trees[j].y, trees[j].s*95)){
            trees[j].health -= bullets[i].damage;
            bullets[i].active = false;
            if(trees[j].health <= 0){
              trees.splice(j, 1);
              j--;
            }else{
              trees[j].s = map(trees[j].health, 0, 175, 0.7, 1);
            }
          }
        }
      }
      
      if(bullets[i].timeFlying > 100){
        bullets.splice(i, 1);
        i--;
      }else if(bullets[i].hitTimer > 31){
        bullets.splice(i, 1);
        i--;
      }
    }
  popMatrix();
  
  //health bar
  noStroke();
  fill(0, 0, 0, 150);
  rect(145, 560, 310, 30, 6);
  
  if(user.health > 0){
    if(user.health === 100){
      fill(146, 146, 146);
    }else{
      fill(255, 255, 255);
    }
    rect(150, 565, user.health*3, 20, 5);
  }
  
  //stuff on the right
  fill(0, 0, 0, 100);
  ellipse(300, 35, 45, 45);
  textAlign(CENTER);
  fill(255, 255, 255);
  textFont(createFont('sans-serif'), 21);
  text("1x", 299, 42);
  
  fill(0, 0, 0, 100);
  rect(515, 10, 75, 65, 5);
  fill(255, 255, 255);
  textFont(createFont('sans-serif Bold'), 42);
  text(AI.length, 552, 56);
  textSize(20);
  text("Alive", 552, 96);
  
  for(var i = 0; i < 4; i++){
    fill(0, 0, 0, 100);
    rect(525, 110+i*30, 65, 25, 4);
    drawConsumable(576, 123+i*30, 0.7, collectibleTypes[i], 255);
  }
  
  for(var i = 0; i < 4; i++){
    fill(0, 0, 0, 100);
    rect(555, 233+i*50, 35, 45, 4);
    drawAmmo(564, 240 + i * 50, 0.44, i + 1);
  }
  
  textSize(15);
  for(var i = 0; i < 4; i++){
    if(user.selectedWeapon === i + 1){
      fill(0, 0, 0, 100);
      rect(490, 437+i*40, 100, 35, 4);
    }
    
    fill(255, 255, 255);
    text(i+1, 581, 452 + i * 40);
  }
  
  drawFistIcon(498, 522, 0.11);
  
  textFont(createFont('sans-serif'), 14);
  textAlign(RIGHT);
  text("Fists", 586, 548);
  
  textAlign(BASELINE);
  textFont(createFont('sans-serif'), 15);
  text("FPS: " + round(this.__frameRate), 5, 15);
  
  if(user.health <= 0){
    deathTimer++;
  }
  if(deathTimer > 100){
    deathScene = get(0, 0, 600, 600);
    scene = 2;
  }
  user.drawItem();
};

var deathScreen = function(){
  cursor('default');
  
  background(255, 255, 255);
  image(deathScene, 0, 0);
  
  noStroke();
  fill(0, 0, 0, deathTimer-100);
  rect(0, 0, 600, 600);
  
  if(deathTimer < 275){
    deathTimer += 3;
  }
  
  fill(0, 0, 0, 150);
  rect(25, 100, 550, 400);
  
  textFont(createFont("sans-serif Bold"), 25);
  textAlign(CENTER);
  fill(255, 215, 0);
  text("Battle Results", 300, 140);
  
  textSize(18);
  var wrds = ["PLAYER", "KILLS", "DONE", "TAKEN", "TIME"];
  fill(255, 255, 255);
  for(var i = 0; i < wrds.length; i++){
    text(wrds[i], 106+i*100, 194);
  }
  
  wrds = ["Battle", "Damage", "Damage", "Survive"];
  textSize(14);
  fill(255, 255, 255);
  for(var i = 0; i < wrds.length; i++){
    text(wrds[i], 206+i*100, 174);
  }

  fill(25, 116, 205);
  rect(212, 450, 175, 40, 5);
  pushMatrix();
    if(mouseX > 212 && mouseX < 212+175 && mouseY > 450 && mouseY < 450+40){
      cursor('pointer');
      translate(0, 3);
      if(clicked){
        scene = 0;
        user.name = userName;
      }
    }
    fill(30, 144, 255);
    rect(212, 447, 175, 40, 5);
    
    textSize(20);
    fill(255, 255, 255);
    text("Play Again", 300, 474);
  popMatrix();
  
};


draw = function() {
  if(scene === 0){
    titleScreen();
  }else if(scene === 1){
    game();
  }else if(scene === 2){
    deathScreen();
  }
  
  clicked = false;
};

mousePressed = function(){
  user.startAttack();
};

mouseReleased = function(){
  clicked = true;
  
  for(var i = 0; i < 4; i++){
    if(abs(pmouseX - mouseX) < 2 && abs(pmouseY - mouseY) < 2 && mouseX > 490 && mouseX < 590 && mouseY > 437+i*40 && mouseY < 472+i*40){
      user.selectedWeapon = i + 1;
    }
  }
};

var backspace;
keyTyped = function(){
  if(scene === 0){
    if(textWidth(userName) < 155){
        userName += key.toString();
    }
    if(key.code === 8 && !backspace){
        userName = userName.substr(0, userName.length-2);
    }
  }
};



