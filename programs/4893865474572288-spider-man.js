/**
 * For: SpiritWolfy
 * 
 * 
 * @Subscribe
 * https://www.khanacademy.org/computer-programming/sub-to-galaxy-ranger/6490538065739776
 * 
 * 5th with 39 votes
 * 
 * 
 * 
 * @Credits:
 * {
 * I got insperation from this program:
 * https://www.khanacademy.org/computer-programming/iron-man-in-85-lines/5289284167745536
 * 
 * and credit too the vertex drawing tool
 * 
 * 
 * }
 * 
 * 
 * 
*/
// jshint ignore: start



smooth();
var scene = "logo";
var logo_done = false;
var logo_fade = 255;
var logo_speed = 1.5;

var logo = function(){
pushMatrix();
translate(50,0);
scale(width/485);
    
    textSize(40);
    textAlign(CENTER,CENTER);
    fill(0, 0, 0);
    text("PRESENTS",width/2-56,height/2+100);
    
    //Galaxy
    {
        //G
        {
        //G
        {
        stroke(0, 0, 0);
        strokeWeight(6);
        fill(255, 255, 255);
        beginShape();
        vertex(49,140);
        vertex(69,140);
        vertex(69,133);
        vertex(65,127);
        vertex(61,122);
        vertex(54,119);
        vertex(34,117);
        vertex(18,124);
        vertex(11,132);
        vertex(7,150);
        vertex(12,167);
        vertex(19,175);
        vertex(29,179);
        vertex(47,180);
        vertex(62,175);
        vertex(69,170);
        vertex(70,145);
        vertex(40,145);
        vertex(40,158);
        vertex(51,158);
        vertex(51,162);
        vertex(47,163);
        vertex(43,165);
        vertex(38,163);
        vertex(33,161);
        vertex(30,155);
        vertex(29,146);
        vertex(31,140);
        vertex(34,136);
        vertex(39,135);
        vertex(44,135);
        vertex(47,136);
        endShape(CLOSE);
        }
        
        //lighting
        {
        noStroke();
        fill(255, 255, 255, 100);
        beginShape();
        vertex(54,127);
        vertex(62,118);
        vertex(54,115);
        vertex(34,113);
        vertex(16,120);
        vertex(9,129);
        vertex(6,142);
        vertex(12,140);
        vertex(18,134);
        vertex(25,129);
        vertex(35,126);
        vertex(44,126);
        vertex(52,128);
        endShape(CLOSE);
        }
    
        
    }
        //A
        {
        //A
        {
        stroke(0, 0, 0);
        strokeWeight(6);
        fill(255, 255, 255);
        beginShape();
        vertex(74,180);
        vertex(98,119);
        vertex(118,118);
        vertex(140,179);
        vertex(121,179);
        vertex(117,169);
        vertex(98,169);
        vertex(94,180);
        vertex(103,155);
        vertex(107,140);
        vertex(115,154);
        vertex(104,153);
        vertex(94,180);
        endShape(CLOSE); 
        }
        
        //lighting
        {
        noStroke();
        fill(255, 255, 255, 100);
        beginShape();
        vertex(71,180);
        vertex(79,183);
        vertex(102,122);
        vertex(115,122);
        vertex(118,115);
        vertex(95,116);
        endShape(CLOSE);
        
        
    
        }
    }
        //L
        {
        //L
        {
        stroke(0, 0, 0);
        strokeWeight(6);
        fill(255, 255, 255);
        beginShape();
        vertex(147,118);
        vertex(147,178);
        vertex(194,180);
        vertex(194,164);
        vertex(168,164);
        vertex(167,118);
        endShape(CLOSE);   
        }
        
        //lighting
        {
        noStroke();
        fill(255, 255, 255, 100);
        beginShape();
        vertex(152,124);
        vertex(169,121);
        vertex(170,115);
        vertex(145,114);
        vertex(144,179);
        vertex(152,179);
        endShape(CLOSE);
    
        }
    }
        //A
        {
        //A
        {
        stroke(0, 0, 0);
        strokeWeight(6);
        fill(255, 255, 255);
        translate(122,0);    
        beginShape();
        vertex(74,180);
        vertex(98,119);
        vertex(118,118);
        vertex(140,179);
        vertex(121,179);
        vertex(117,169);
        vertex(98,169);
        vertex(94,180);
        vertex(103,155);
        vertex(107,140);
        vertex(115,154);
        vertex(104,153);
        vertex(94,180);
        endShape(CLOSE);
        }
        //lighting
        {
        noStroke();
        fill(255, 255, 255, 100);
        beginShape();
        vertex(71,180);
        vertex(79,183);
        vertex(102,122);
        vertex(115,122);
        vertex(118,115);
        vertex(95,116);
        endShape(CLOSE);
    
        }
    }
        //X
        {
        //X
        {
        stroke(0, 0, 0);
        strokeWeight(6);
        fill(255, 255, 255);
        translate(-122,0);
        beginShape();
        vertex(267,119);
        vertex(285,149);
        vertex(265,179);
        vertex(285,178);
        vertex(296,160);
        vertex(307,178);
        vertex(330,179);
        vertex(310,149);
        vertex(328,120);
        vertex(309,120);
        vertex(298,140);
        vertex(287,119);
        endShape(CLOSE);   
        }
        //lighting
        {
        noStroke();
        fill(255, 255, 255, 100);
        beginShape();
        vertex(264,116);
        vertex(267,124);
        vertex(292,122);
        vertex(288,114);
        endShape(CLOSE);
        beginShape();
        vertex(307,115);
        vertex(328,116);
        vertex(326,124);
        vertex(312,128);
        vertex(304,140);
        vertex(298,143);
        vertex(298,132);
        endShape(CLOSE);
        beginShape();
        vertex(282,146);
        vertex(286,146);
        vertex(285,152);
        vertex(271,175);
        vertex(263,176);
        vertex(264,170);
        endShape(CLOSE);
    
        }
        
        
    }
        //Y
        {
        //Y
        {
        stroke(0, 0, 0);
        strokeWeight(6);
        fill(255, 255, 255);
        beginShape();
        vertex(330,120);
        vertex(355,154);
        vertex(355,179);
        vertex(372,179);
        vertex(372,155);
        vertex(394,119);
        vertex(377,119);
        vertex(364,140);
        vertex(351,120);
        endShape(CLOSE);    
        }
        
        //lighting
        {
        noStroke();
        fill(255, 255, 255, 100);
        beginShape();
        beginShape();
        vertex(330,117);
        vertex(330,122);
        vertex(353,121);
        vertex(352,116);
        endShape(CLOSE);
        beginShape();
        vertex(375,116);
        vertex(397,116);
        vertex(392,122);
        vertex(380,123);
        vertex(365,144);
        vertex(363,134);
        endShape(CLOSE);
        beginShape();
        vertex(353,153);
        vertex(358,150);
        vertex(357,181);
        vertex(351,181);
        endShape(CLOSE);
        }
        
        
        
    }
    }
    
    //Ranger
    {
        //R
        {
        //R
        {
        stroke(0, 0, 0);
        strokeWeight(6);
        fill(5, 5, 180);
        translate(0,-40);
        beginShape();
        vertex(6,239);
        vertex(6,299);
        vertex(24,300);
        vertex(26,275);
        vertex(30,276);
        vertex(44,299);
        vertex(65,299);
        vertex(54,277);
        vertex(50,274);
        vertex(47,272);
        vertex(51,270);
        vertex(60,260);
        vertex(59,253);
        vertex(58,247);
        vertex(52,240);
        vertex(43,238);
        endShape(CLOSE);    
        }
        //lighting
        {
        noStroke();
        fill(255, 255, 255, 100);
        beginShape();
        vertex(3,235);
        vertex(2,301);
        vertex(10,301);
        vertex(12,244);
        vertex(45,242);
        vertex(52,246);
        vertex(60,249);
        vertex(60,245);
        vertex(53,236);
        vertex(44,234);
        endShape(CLOSE);
        }
        
    
    }
        //A
        {
        //A
        {
        stroke(0, 0, 0);
        strokeWeight(6);
        fill(5, 5, 180);
        translate(-6,120);    
        beginShape();
        vertex(74,180);
        vertex(98,119);
        vertex(118,118);
        vertex(140,179);
        vertex(121,179);
        vertex(117,169);
        vertex(98,169);
        vertex(94,180);
        vertex(103,155);
        vertex(107,140);
        vertex(115,154);
        vertex(104,153);
        vertex(94,180);
        endShape(CLOSE);   
        }
        //lighting
        {
        noStroke();
        fill(255, 255, 255, 100);
        beginShape();
        vertex(71,180);
        vertex(79,183);
        vertex(102,122);
        vertex(115,122);
        vertex(118,115);
        vertex(95,116);
        endShape(CLOSE);
    
        }
    }
        //N
        {
        //N
        {
        stroke(0, 0, 0);
        strokeWeight(6);
        fill(5, 5, 180);
        translate(6,-120); 
        beginShape();
        vertex(138,238);
        vertex(137,300);
        vertex(156,300);
        vertex(156,268);
        vertex(178,300);
        vertex(195,300);
        vertex(196,239);
        vertex(179,238);
        vertex(177,239);
        vertex(175,270);
        vertex(155,239);
        endShape(CLOSE);    
        }
        //lighting
        {
        noStroke();
        fill(255, 255, 255, 100);
        beginShape();
        vertex(136,235);
        vertex(158,236);
        vertex(154,239);
        vertex(142,240);
        vertex(140,301);
        vertex(133,301);
        vertex(136,236);
        endShape(CLOSE);
        beginShape();
        vertex(174,235);
        vertex(197,236);
        vertex(195,239);
        vertex(181,240);
        vertex(181,278);
        vertex(174,266);
        endShape(CLOSE);
        }
    }
        //G
        {
        //G
        {
        stroke(0, 0, 0);
        strokeWeight(6);
        fill(5, 5, 180);
        translate(197,120); 
        beginShape();
        vertex(49,140);
        vertex(69,140);
        vertex(69,133);
        vertex(65,127);
        vertex(61,122);
        vertex(54,119);
        vertex(34,117);
        vertex(18,124);
        vertex(11,132);
        vertex(7,150);
        vertex(12,167);
        vertex(19,175);
        vertex(29,179);
        vertex(47,180);
        vertex(62,175);
        vertex(69,170);
        vertex(70,145);
        vertex(40,145);
        vertex(40,158);
        vertex(51,158);
        vertex(51,162);
        vertex(47,163);
        vertex(43,165);
        vertex(38,163);
        vertex(33,161);
        vertex(30,155);
        vertex(29,146);
        vertex(31,140);
        vertex(34,136);
        vertex(39,135);
        vertex(44,135);
        vertex(47,136);
        endShape(CLOSE);
        }
        
        //lighting
        {
        noStroke();
        fill(255, 255, 255, 100);
        beginShape();
        vertex(54,127);
        vertex(62,118);
        vertex(54,115);
        vertex(34,113);
        vertex(16,120);
        vertex(9,129);
        vertex(6,142);
        vertex(12,140);
        vertex(18,134);
        vertex(25,129);
        vertex(35,126);
        vertex(44,126);
        vertex(52,128);
        endShape(CLOSE);
        }
    }
        //E
        {
        //E
        {
        stroke(0, 0, 0);
        strokeWeight(6);
        fill(5, 5, 180);
        translate(-197,-120); 
        beginShape();
        vertex(280,239);
        vertex(280,300);
        vertex(330,300);
        vertex(330,285);
        vertex(301,285);
        vertex(300,275);
        vertex(326,275);
        vertex(326,263);
        vertex(299,263);
        vertex(299,254);
        vertex(329,254);
        vertex(328,239);
        endShape(CLOSE);
        }
        //lighting
        {
        noStroke();
        fill(255, 255, 255, 100);
        beginShape();
        vertex(331,237);
        vertex(330,242);
        vertex(286,244);
        vertex(285,298);
        vertex(276,302);
        vertex(278,236);
        endShape(CLOSE);
        beginShape();
        vertex(296,265);
        vertex(301,259);
        vertex(329,260);
        vertex(324,265);
        endShape(CLOSE);
        beginShape();
        vertex(303,282);
        vertex(300,287);
        vertex(327,288);
        vertex(332,282);
        endShape(CLOSE);
        }
    }
        //R
        {
        //R
        {
        stroke(0, 0, 0);
        strokeWeight(6);
        fill(5, 5, 180);
        translate(335,0); 
        beginShape();
        vertex(6,239);
        vertex(6,299);
        vertex(24,300);
        vertex(26,275);
        vertex(30,276);
        vertex(44,299);
        vertex(65,299);
        vertex(54,277);
        vertex(50,274);
        vertex(47,272);
        vertex(51,270);
        vertex(60,260);
        vertex(59,253);
        vertex(58,247);
        vertex(52,240);
        vertex(43,238);
        endShape(CLOSE);    
        }
        
        //lighting
        {
        noStroke();
        fill(255, 255, 255, 100);
        beginShape();
        vertex(3,235);
        vertex(2,301);
        vertex(10,301);
        vertex(12,244);
        vertex(45,242);
        vertex(52,246);
        vertex(60,249);
        vertex(60,245);
        vertex(53,236);
        vertex(44,234);
        endShape(CLOSE);
        }
        
        
    }
    }
    
    
    
    popMatrix();
    
    fill(255, 255, 255,logo_fade);
    rect(0,0,width,height);
    
    logo_fade = logo_fade -logo_speed;  
    
    if (logo_fade < -50) {
    logo_speed = -1.5;
    }
    if (logo_fade > 300) {
    logo_speed = 1.5;
    }
    if (logo_fade > 260){
    scene = "program";    
    }
};
var Corner_logo = function(x,y){
pushMatrix();
translate(x-50,y-75);
scale(0.5);


//G
{
    //G
    {
    stroke(0, 0, 0);
    strokeWeight(6);
    fill(255, 255, 255);
    beginShape();
    vertex(49,140);
    vertex(69,140);
    vertex(69,133);
    vertex(65,127);
    vertex(61,122);
    vertex(54,119);
    vertex(34,117);
    vertex(18,124);
    vertex(11,132);
    vertex(7,150);
    vertex(12,167);
    vertex(19,175);
    vertex(29,179);
    vertex(47,180);
    vertex(62,175);
    vertex(69,170);
    vertex(70,145);
    vertex(40,145);
    vertex(40,158);
    vertex(51,158);
    vertex(51,162);
    vertex(47,163);
    vertex(43,165);
    vertex(38,163);
    vertex(33,161);
    vertex(30,155);
    vertex(29,146);
    vertex(31,140);
    vertex(34,136);
    vertex(39,135);
    vertex(44,135);
    vertex(47,136);
    endShape(CLOSE);
    }
    
    //lighting
    {
    noStroke();
    fill(255, 255, 255, 100);
    beginShape();
    vertex(54,127);
    vertex(62,118);
    vertex(54,115);
    vertex(34,113);
    vertex(16,120);
    vertex(9,129);
    vertex(6,142);
    vertex(12,140);
    vertex(18,134);
    vertex(25,129);
    vertex(35,126);
    vertex(44,126);
    vertex(52,128);
    endShape(CLOSE);
    }

    
}

//R
{
    //R
    {
    translate(74,-81);
    stroke(0, 0, 0);
    strokeWeight(6);
    fill(5, 5, 180);
    translate(0,-40);
    beginShape();
    vertex(6,239);
    vertex(6,299);
    vertex(24,300);
    vertex(26,275);
    vertex(30,276);
    vertex(44,299);
    vertex(65,299);
    vertex(54,277);
    vertex(50,274);
    vertex(47,272);
    vertex(51,270);
    vertex(60,260);
    vertex(59,253);
    vertex(58,247);
    vertex(52,240);
    vertex(43,238);
    endShape(CLOSE);    
    }
    //lighting
    {
    noStroke();
    fill(255, 255, 255, 100);
    beginShape();
    vertex(3,235);
    vertex(2,301);
    vertex(10,301);
    vertex(12,244);
    vertex(45,242);
    vertex(52,246);
    vertex(60,249);
    vertex(60,245);
    vertex(53,236);
    vertex(44,234);
    endShape(CLOSE);
    }
    

}

mouseClicked = function(){
    if(mouseX > x -50 && mouseY > y -25 && mouseX < x +25 && mouseY < y +25){
    println("Subscribe:\nhttps://www.khanacademy.org/computer-programming/sub-to-galaxy-ranger/6490538065739776");    
    }
    };


popMatrix();
};

draw = function() {
    switch(scene){
        case "logo":    
        background(255, 255, 255);
        logo();    
        break;
        case "program":    
        background(255, 255, 255);
        //the graphic
        {

        noStroke();
        background(0, 0, 0);
  
        //Spider Man
        {
        fill(255, 255, 255);
        beginShape();
        vertex(120,436);
        vertex(120,443);
        vertex(131,460);
        vertex(131,480);
        vertex(127,484);
        vertex(123,483);
        vertex(119,489);
        vertex(119,493);
        vertex(112,494);
        vertex(99,484);
        vertex(96,473);
        vertex(99,464);
        vertex(103,446);
        vertex(104,426);
        vertex(116,371);
        vertex(122,335);
        vertex(125,330);
        vertex(132,322);
        vertex(140,300);
        vertex(138,288);
        vertex(141,276);
        vertex(144,272);
        vertex(142,245);
        vertex(148,229);
        vertex(157,215);
        vertex(174,206);
        vertex(184,206);
        vertex(225,182);
        vertex(225,177);
        vertex(225,174);
        vertex(219,161);
        vertex(218,155);
        vertex(220,151);
        vertex(218,143);
        vertex(218,127);
        vertex(224,112);
        vertex(233,100);
        vertex(245,97);
        vertex(260,98);
        vertex(276,108);
        vertex(282,123);
        vertex(283,138);
        vertex(281,147);
        vertex(281,158);
        vertex(279,166);
        vertex(277,170);
        vertex(275,179);
        vertex(274,182);
        vertex(318,206);
        vertex(337,210);
        vertex(354,228);
        vertex(358,241);
        vertex(357,264);
        vertex(359,278);
        vertex(362,298);
        vertex(360,314);
        vertex(362,322);
        vertex(378,352);
        vertex(385,440);
        vertex(385,462);
        vertex(380,477);
        vertex(373,487);
        vertex(360,491);
        vertex(353,486);
        vertex(349,482);
        vertex(345,479);
        vertex(346,472);
        vertex(350,464);
        vertex(355,455);
        vertex(363,448);
        vertex(365,438);
        vertex(334,361);
        vertex(334,338);
        vertex(326,327);
        vertex(318,305);
        vertex(301,336);
        vertex(293,357);
        vertex(292,388);
        vertex(329,462);
        vertex(350,518);
        vertex(350,521);
        vertex(296,522);
        vertex(274,499);
        vertex(271,464);
        vertex(278,462);
        vertex(280,461);
        vertex(278,448);
        vertex(284,439);
        vertex(282,436);
        vertex(284,434);
        vertex(284,428);
        vertex(290,412);
        vertex(290,402);
        vertex(289,401);
        vertex(289,388);
        vertex(286,387);
        vertex(287,363);
        vertex(283,348);
        vertex(278,345);
        vertex(260,336);
        vertex(257,329);
        vertex(251,325);
        vertex(252,320);
        vertex(255,318);
        vertex(255,302);
        vertex(256,292);
        vertex(247,283);
        vertex(237,280);
        vertex(227,284);
        vertex(218,292);
        vertex(216,306);
        vertex(217,300);
        vertex(222,316);
        vertex(226,326);
        vertex(228,328);
        vertex(219,340);
        vertex(219,342);
        vertex(206,347);
        vertex(204,358);
        vertex(204,385);
        vertex(203,398);
        vertex(201,403);
        vertex(204,412);
        vertex(202,413);
        vertex(202,422);
        vertex(202,426);
        vertex(203,435);
        vertex(204,435);
        vertex(204,444);
        vertex(206,445);
        vertex(206,449);
        vertex(212,459);
        vertex(212,504);
        vertex(204,512);
        vertex(202,517);
        vertex(196,521);
        vertex(132,521);
        vertex(142,491);
        vertex(158,451);
        vertex(172,425);
        vertex(191,397);
        vertex(200,369);
        vertex(200,333);
        vertex(196,317);
        vertex(182,292);
        vertex(179,283);
        vertex(174,301);
        vertex(168,320);
        vertex(164,324);
        vertex(164,333);
        vertex(160,354);
        vertex(143,387);
        vertex(131,408);
        endShape(CLOSE);
        beginShape();
        vertex(227,344);
        vertex(222,356);
        vertex(222,382);
        vertex(223,393);
        vertex(217,398);
        vertex(215,404);
        vertex(219,410);
        vertex(222,410);
        vertex(235,404);
        vertex(237,405);
        vertex(240,405);
        vertex(247,399);
        vertex(243,391);
        vertex(252,362);
        vertex(261,339);
        vertex(262,334);
        vertex(259,337);
        vertex(242,388);
        vertex(235,389);
        vertex(234,386);
        vertex(227,388);
        vertex(227,392);
        vertex(224,390);
        vertex(223,381);
        vertex(224,357);
        endShape(CLOSE);
        
        fill(0, 0, 0);
        beginShape();
        vertex(244,162);
        vertex(236,173);
        vertex(233,173);
        vertex(225,163);
        vertex(224,147);
        vertex(225,138);
        vertex(226,142);
        endShape(CLOSE);
        beginShape();
        vertex(255,165);
        vertex(274,136);
        vertex(276,152);
        vertex(272,166);
        vertex(268,174);
        vertex(263,172);
        endShape(CLOSE);
        beginShape();
        vertex(243,283);
        vertex(241,267);
        vertex(244,263);
        vertex(243,261);
        vertex(236,264);
        vertex(232,268);
        vertex(232,281);
        vertex(230,285);
        vertex(229,282);
        vertex(227,269);
        vertex(232,262);
        vertex(240,260);
        vertex(239,258);
        vertex(232,259);
        vertex(218,267);
        vertex(217,278);
        vertex(220,289);
        vertex(222,294);
        vertex(219,290);
        vertex(214,280);
        vertex(214,267);
        vertex(230,256);
        vertex(239,256);
        vertex(240,255);
        vertex(230,251);
        vertex(214,257);
        vertex(214,261);
        vertex(202,244);
        vertex(199,235);
        vertex(198,227);
        vertex(223,220);
        vertex(202,228);
        vertex(202,238);
        vertex(212,254);
        vertex(229,248);
        vertex(240,252);
        vertex(242,252);
        vertex(232,243);
        vertex(219,245);
        vertex(218,246);
        vertex(212,238);
        vertex(212,228);
        vertex(227,225);
        vertex(235,225);
        vertex(225,227);
        vertex(215,230);
        vertex(215,237);
        vertex(219,242);
        vertex(234,240);
        vertex(243,249);
        vertex(246,249);
        vertex(249,251);
        vertex(251,248);
        vertex(255,250);
        vertex(263,241);
        vertex(280,242);
        vertex(284,234);
        vertex(283,230);
        vertex(272,227);
        vertex(262,226);
        vertex(271,224);
        vertex(286,229);
        vertex(286,237);
        vertex(281,245);
        vertex(266,243);
        vertex(258,251);
        vertex(260,252);
        vertex(269,249);
        vertex(285,255);
        vertex(295,240);
        vertex(296,228);
        vertex(276,221);
        vertex(299,226);
        vertex(300,234);
        vertex(294,248);
        vertex(286,259);
        vertex(283,257);
        vertex(268,251);
        vertex(259,254);
        vertex(259,256);
        vertex(268,256);
        vertex(284,267);
        vertex(285,279);
        vertex(266,323);
        vertex(280,281);
        vertex(281,267);
        vertex(267,259);
        vertex(259,259);
        vertex(258,260);
        vertex(266,263);
        vertex(270,268);
        vertex(268,304);
        vertex(255,333);
        vertex(263,306);
        vertex(266,269);
        vertex(262,264);
        vertex(256,262);
        vertex(255,260);
        vertex(255,263);
        vertex(257,266);
        vertex(254,284);
        vertex(248,291);
        endShape(CLOSE);
        }
        
        //text
        {
        fill(255, 255, 255);
        textAlign(CENTER);
        textSize(57);
        text("SPIDER MAN",252,560);
        textSize(25);
        text("PETER PARKER",252,30);
        }
        
        //fading
        {
        for (var i = 0; i < 50; i++) {
            
              fill(0, 0, 0,1.5);
              rect(0,0,500,i*5);
        }
    }
        
        //masking
        {
        var blue_texture = get();
        background(255, 255, 255);
        for (var j = 0; j < 200; j++) {
                fill(0, 0, 0);
                rect(0,0,500,600);    
                fill(255, 0, 0, 7);
                for (var i = 0; i < 53; i++) {
                    rect(0,0,500,i*10);
        }
    }
        filter(BLUR, 8);
        var captian_america = get();
        
        captian_america.mask(blue_texture);
        background(255, 255, 255);
        fill(0, 0, 0);
        image(captian_america, 0, 0);
        }
        
        noLoop();
    }
        noLoop();
        Corner_logo(50,575);
        break;
            
    } 

};


