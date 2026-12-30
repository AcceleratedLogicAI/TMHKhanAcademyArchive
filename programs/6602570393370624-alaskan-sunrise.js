/**
 * @multiversehero{
 * well good luck with what ever is going on hope to see you around soon :)
 }
 * 
 * @stargazzer{
 * 
 * do you want me to make on for you
 * if so how should it look?
 }
 * 
 * @electricDolphin
 * {
 * would you explain further
 * did I get it?
 * 
 }
 * 
*#unrefferenced art lol
* This is my experiment w/ noise
* I made an Alaskan mountain range in front of some icy water
* Gonna add a guy in a boat
* fishing?
**/

noiseSeed(1);

loadPixels();
var q = 0;
var txt=0;
var mainScene=function(){

q+=sin(frameCount*20)/550;
var pixels = imageData.data;

for(var i = 0;i < width; i++) {
    for(var j = 0; j < height; j ++){
        
        var t = (i + j * width) * 4;
        
        var r = map(noise(1-j + 98.3, i * -0.04), 0.03+q, j *- noise(j * 0.0172*(1-q)/500, i *0.01) * 14 + 801, 0.55, 889);
        
        pixels[t] = r * 100;
        pixels[t + 2] = r * 1050;
        pixels[t + 1] = r *500;
        
        
        
        }
    
    
    }//yes I am learning noise :D

random();

updatePixels();
fill(148, 148, 148);
beginShape();
vertex(250,256);
bezierVertex(250,256,269,255,293,260);
bezierVertex(327,268,351,279,386,289);
bezierVertex(401,293,414,302,433,313);
bezierVertex(447,320,455,321,457,321);
bezierVertex(443,333,414,337,346,328);
bezierVertex(293,310,271,298,247,254);
endShape();
fill(237, 237, 237);
beginShape();
vertex(236,281);
bezierVertex(236,281,236,293,238,306);
bezierVertex(241,310,271,321,293,325);
bezierVertex(310,331,321,340,337,350);
bezierVertex(352,351,370,357,392,370);
bezierVertex(411,374,424,368,441,353);
bezierVertex(450,337,457,326,460,318);
bezierVertex(442,326,422,325,396,318);
bezierVertex(369,311,336,300,297,294);
bezierVertex(275,281,257,259,249,254);
bezierVertex(241,261,237,270,235,281);
endShape();
fill(115, 115, 115);
beginShape();
vertex(358,291);
bezierVertex(358,291,345,285,325,281);
bezierVertex(294,269,277,267,279,274);
bezierVertex(289,286,301,291,335,302);
bezierVertex(340,301,348,301,356,297);
bezierVertex(361,295,356,291,358,291);
endShape();
beginShape();
vertex(368,294);
bezierVertex(368,294,365,301,355,304);
bezierVertex(353,307,360,309,378,312);
bezierVertex(390,317,390,317,390,317);
bezierVertex(401,319,413,321,418,321);
bezierVertex(409,317,397,308,382,299);
bezierVertex(374,297,367,296,367,294);
endShape();
fill(74, 74, 74);
beginShape();
vertex(325,266);
bezierVertex(325,266,321,265,318,267);
bezierVertex(315,271,314,277,313,280);
bezierVertex(313,282,314,287,317,288);
bezierVertex(322,288,327,284,328,279);
bezierVertex(329,273,329,268,326,266);
endShape();

beginShape();
vertex(321,271);
bezierVertex(321,271,318,272,321,276);
bezierVertex(321,278,325,277,328,277);
bezierVertex(329,274,327,273,326,271);
endShape();
fill(255, 102, 0);
beginShape();
vertex(329,273);
bezierVertex(329,273,331,274,333,274);
bezierVertex(335,272,338,270,338,270);
bezierVertex(340,271,339,273,336,276);
bezierVertex(332,277,329,277,327,276);
bezierVertex(329,273,329,273,329,273);
endShape();


beginShape();
vertex(324,277);
bezierVertex(324,277,326,280,329,282);
bezierVertex(334,281,337,279,342,275);
bezierVertex(340,271,339,272,339,272);
bezierVertex(338,273,335,275,331,277);
bezierVertex(327,276,327,276,327,276);
endShape();



fill(99, 38, 0);
beginShape();
vertex(341,268);
bezierVertex(341,268,346,257,351,252);
bezierVertex(356,247,360,244,363,241);
bezierVertex(360,244,354,251,346,261);
bezierVertex(345,264,343,268,343,269);
bezierVertex(343,274,343,275,341,276);
bezierVertex(340,274,340,271,341,266);

endShape();
beginShape();
vertex(325,285);
bezierVertex(325,285,330,288,333,292);
bezierVertex(333,295,333,295,333,299);
bezierVertex(327,299,326,296,327,292);
bezierVertex(324,290,323,289,322,289);
bezierVertex(325,291,326,294,325,298);
bezierVertex(319,297,316,295,310,290);
bezierVertex(311,285,313,283,315,284);
bezierVertex(318,286,321,285,324,284);
endShape();
fill(255, 194, 153);
beginShape();
vertex(340,269);
bezierVertex(340,269,338,268,338,270);
bezierVertex(339,272,340,271,342,270);
endShape();
beginShape();
vertex(340,272);
bezierVertex(340,272,341,269,342,268);
bezierVertex(344,269,346,271,344,273);
bezierVertex(342,274,341,274,341,274);
endShape();
fill(207, 207, 207);
beginShape();
vertex(326,290);
bezierVertex(326,290,319,294,307,299);
bezierVertex(294,306,284,312,270,317);
bezierVertex(266,320,265,322,262,325);
bezierVertex(261,322,261,320,259,319);
bezierVertex(262,315,265,314,269,312);
bezierVertex(276,310,285,306,292,301);
bezierVertex(299,299,307,294,313,290);
bezierVertex(320,288,323,287,326,287);
bezierVertex(326,288,326,288,326,288);
endShape();
beginShape();
vertex(358,280);
bezierVertex(358,280,353,272,349,267);
bezierVertex(346,266,346,268,348,272);
bezierVertex(349,275,350,277,350,277);
bezierVertex(358,280,358,280,358,280);

endShape();
fill(252, 171, 138);
beginShape();
vertex(333,259);
bezierVertex(333,259,335,263,336,266);
bezierVertex(333,272,331,273,329,273);
bezierVertex(325,268,321,262,324,255);
bezierVertex(329,256,332,257,333,258);
endShape();
fill(38, 38, 38);
beginShape();
vertex(334,261);
bezierVertex(334,261,337,263,335,265);
bezierVertex(334,265,331,265,329,265);
bezierVertex(328,267,327,267,325,268);
bezierVertex(324,264,324,262,327,261);
bezierVertex(329,259,333,260,333,260);
endShape();
beginShape();
vertex(331,270);
bezierVertex(331,270,333,271,332,272);
bezierVertex(330,274,328,273,327,270);
bezierVertex(326,267,327,265,327,265);
bezierVertex(328,268,330,269,330,269);
endShape();
fill(255, 123, 0);
beginShape();
vertex(334,262);
bezierVertex(334,262,332,263,329,263);
bezierVertex(327,263,327,264,326,266);
bezierVertex(323,265,322,261,321,257);
bezierVertex(323,253,327,255,330,255);
bezierVertex(332,257,332,259,335,259);
bezierVertex(335,261,334,261,334,261);
endShape();


fill(227, 227, 227);
beginShape();
vertex(317,297);
bezierVertex(317,297,318,292,316,287);
bezierVertex(311,288,307,290,305,294);
bezierVertex(307,294,310,291,312,291);
bezierVertex(314,292,313,295,314,297);
bezierVertex(316,297,316,297,316,297);
endShape();
beginShape();
vertex(358,279);
bezierVertex(358,279,358,275,357,272);
bezierVertex(356,271,354,271,352,272);
bezierVertex(353,273,354,275,356,276);
endShape();
beginShape();
vertex(348,273);
bezierVertex(348,273,345,275,345,276);
bezierVertex(347,276,350,277,349,277);
bezierVertex(349,274,348,272,348,272);
endShape();



beginShape();
vertex(434,529);
bezierVertex(434,529,440,525,454,502);
bezierVertex(453,495,457,503,467,519);
bezierVertex(471,526,469,526,464,523);
bezierVertex(462,519,458,518,452,520);
bezierVertex(449,517,449,515,455,514);
bezierVertex(458,513,458,513,458,513);
bezierVertex(456,509,455,506,455,506);
bezierVertex(452,511,449,515,446,521);
bezierVertex(442,527,439,533,431,533);
bezierVertex(433,528,433,528,433,528);
endShape();
beginShape();
vertex(471,500);
bezierVertex(471,500,472,510,472,521);
bezierVertex(472,522,476,523,476,519);
bezierVertex(476,514,475,503,473,498);
bezierVertex(471,498,471,498,471,498);
endShape();
beginShape();
vertex(484,512);
bezierVertex(484,512,479,512,478,518);
bezierVertex(479,522,482,523,486,521);
bezierVertex(487,522,490,524,491,524);
bezierVertex(488,520,488,516,489,510);
bezierVertex(486,513,485,517,485,518);
bezierVertex(483,519,481,518,482,514);
bezierVertex(484,513,484,513,484,513);
endShape();
beginShape();
vertex(493,523);
bezierVertex(493,523,499,522,502,517);
bezierVertex(498,515,496,513,498,508);
bezierVertex(502,506,503,509,503,510);
bezierVertex(503,504,501,504,499,503);
bezierVertex(494,505,494,508,496,516);
bezierVertex(494,518,492,515,492,515);
bezierVertex(491,517,492,519,492,522);
endShape();
beginShape();
vertex(505,520);
bezierVertex(505,520,507,512,508,500);
bezierVertex(504,497,504,497,504,497);
bezierVertex(511,501,511,503,510,508);
bezierVertex(513,506,518,503,517,505);
bezierVertex(515,508,512,511,511,512);
bezierVertex(514,515,515,519,514,519);
bezierVertex(512,518,509,514,509,513);
bezierVertex(508,516,507,519,505,520);
endShape();
beginShape();
vertex(523,507);
bezierVertex(523,507,520,508,517,511);
bezierVertex(517,515,519,517,523,516);
bezierVertex(525,514,526,514,526,516);
bezierVertex(528,518,529,518,530,518);
bezierVertex(529,511,528,505,528,505);
bezierVertex(526,507,524,510,524,513);
bezierVertex(522,513,519,511,520,509);
bezierVertex(522,506,522,506,522,506);
endShape();

beginShape();
vertex(533,517);
bezierVertex(533,517,535,510,533,505);
bezierVertex(535,504,536,506,536,508);
bezierVertex(539,505,541,505,544,510);
bezierVertex(543,513,542,515,544,517);
bezierVertex(541,517,539,515,540,511);
bezierVertex(538,510,537,511,536,515);
bezierVertex(534,517,533,517,533,517);
endShape();

pushMatrix();
translate(20,0);
beginShape();
vertex(430,556);
bezierVertex(430,556,434,560,441,560);
bezierVertex(443,555,441,547,436,545);
bezierVertex(438,540,443,541,444,544);
bezierVertex(447,540,436,536,433,539);
bezierVertex(432,542,434,548,438,553);
bezierVertex(435,554,432,552,428,550);
bezierVertex(428,554,429,555,429,555);
endShape();

beginShape();
vertex(447,549);
bezierVertex(447,549,446,553,446,559);
bezierVertex(448,561,456,561,457,557);
bezierVertex(457,552,455,546,453,548);
bezierVertex(453,551,453,554,451,556);
bezierVertex(449,553,447,549,447,548);
endShape();
beginShape();
vertex(460,557);
bezierVertex(460,557,461,550,460,547);
bezierVertex(464,548,462,550,462,550);
bezierVertex(464,546,468,548,468,552);
bezierVertex(467,555,467,557,467,557);
bezierVertex(465,556,465,554,464,552);
bezierVertex(462,552,462,556,459,557);
endShape();
pushMatrix();
translate(3,0);
beginShape();
vertex(476,549);
bezierVertex(476,549,474,546,470,547);
bezierVertex(469,549,469,553,469,556);
bezierVertex(471,556,472,552,472,551);
bezierVertex(473,550,473,551,476,553);
bezierVertex(476,548,476,548,476,548);
endShape();
popMatrix();
beginShape();
vertex(483,554);
bezierVertex(483,554,483,549,484,546);
bezierVertex(487,546,487,548,486,551);
bezierVertex(486,554,484,556,483,553);
endShape();
pushMatrix();
translate(3,2);
beginShape();
vertex(489,553);
bezierVertex(489,553,492,555,496,553);
bezierVertex(494,547,492,547,491,545);
bezierVertex(493,542,496,546,496,546);
bezierVertex(496,541,493,540,488,542);
bezierVertex(489,546,491,550,491,550);
bezierVertex(488,550,487,550,487,549);
bezierVertex(487,552,488,552,488,552);
endShape();
popMatrix();
beginShape();
vertex(506,548);
bezierVertex(506,548,503,548,502,549);
bezierVertex(504,550,506,550,509,550);
bezierVertex(509,547,507,544,504,544);
bezierVertex(499,545,499,551,503,555);
bezierVertex(507,554,508,554,507,553);
bezierVertex(504,552,502,548,503,546);
bezierVertex(505,547,505,547,505,547);
endShape();

popMatrix();
};

var xPositions = [];
var yPositions = [];
for (var cats=0; cats<200;cats++)
    {xPositions.push(random(400));
    yPositions.push(random(100));
    }
    var framescount=0;

var SkybardStudios=function(x,y){
    
var pixelSizeMoon=5;
        var pixelSizeCloud=1;
    var x=100;
    var y=150;
    var pixelSizeCloud=2;
        background(0, 0, 0);
        noStroke();
        
        
        fill(25-(sin(framescount*5)*100), 245-(sin(framescount*5)*100), 255-(sin(framescount*5)*100));
    
    translate(20,10);
  for (var i = 0; i < 600; i++) {
        ellipse(xPositions[i]*2,10*yPositions[i],4,4);
        
        
        
      // yPositions[i] += 4;
      // i++;
    }
    resetMatrix();
    translate(x,y);
    translate(-100,-100);
        
    pushMatrix();
    translate(96,57);
    
    
    //ellipse(272,429,200,100);
    //ellipse(365,329,75,210);
    //ellipse(183,421,50,50);
    //ellipse(339,411,100,100);
    translate(-50,-2);
    scale(0.75,0.75);
    translate(100,50);
    noStroke();
    fill(255, 255, 255);
    ellipse(250,300,400,400);
    fill(0, 0, 0);
    ellipse(325,285,300,250);
    fill(227, 227, 227);
    ellipse(99,230,50,50);
    ellipse(199,440,50,50);
    ellipse(129,350,20,20);
    ellipse(329,450,20,20);
    ellipse(300,125,20,20);
    scale(0.95,0);
    translate(33,-20);
    strokeWeight(1);
    stroke(84, 84, 84);
    fill(230, 130, 0);
    beginShape();
    vertex(232,330);
    bezierVertex(232,330,248,323,260,323);
    bezierVertex(272,324,283,321,291,318);
    bezierVertex(295,318,298,318,300,319);
    bezierVertex(300,314,297,306,293,301);
    bezierVertex(282,296,241,305,232,329);
    endShape();
    fill(0, 146, 209);
    
    beginShape();
    vertex(300,327);
    bezierVertex(300,327,309,328,323,332);
    bezierVertex(330,340,338,348,354,361);
    bezierVertex(361,367,363,373,355,375);
    bezierVertex(349,373,342,367,330,363);
    bezierVertex(325,357,323,353,312,345);
    bezierVertex(313,348,314,364,309,378);
    bezierVertex(310,383,313,390,321,399);
    bezierVertex(317,400,308,403,285,399);
    bezierVertex(276,397,264,400,253,400);
    bezierVertex(257,386,259,374,258,362);
    bezierVertex(258,354,257,350,253,342);
    bezierVertex(257,337,260,335,274,332);
    bezierVertex(284,329,291,328,300,327);
    endShape();
    fill(120, 88, 0);
    beginShape();
    vertex(281,376);
    bezierVertex(281,376,289,374,293,373);
    bezierVertex(297,371,304,369,311,366);
    bezierVertex(317,365,322,363,327,360);
    bezierVertex(333,357,338,353,341,352);
    bezierVertex(340,350,339,347,337,344);
    bezierVertex(335,340,331,342,328,344);
    bezierVertex(326,346,323,348,319,350);
    bezierVertex(313,352,306,356,300,358);
    bezierVertex(294,359,287,361,280,363);
    bezierVertex(278,365,276,365,276,368);
    bezierVertex(277,371,277,374,281,376);
    endShape();
    beginShape();
    vertex(277,396);
    bezierVertex(277,396,270,402,263,404);
    bezierVertex(256,406,243,409,233,406);
    bezierVertex(224,404,221,401,218,398);
    bezierVertex(217,396,215,393,211,384);
    bezierVertex(213,376,216,371,221,366);
    bezierVertex(228,363,240,356,250,353);
    bezierVertex(261,357,272,360,276,363);
    bezierVertex(282,366,286,370,284,377);
    bezierVertex(283,382,281,389,277,395);
    endShape();
    
    fill(97, 65, 0);
    beginShape();
    vertex(335,341);
    bezierVertex(335,341,344,339,349,338);
    bezierVertex(352,342,353,345,353,347);
    bezierVertex(349,348,345,348,342,350);
    endShape();
    pushMatrix();
    resetMatrix();
    translate(234,320);
    for(var i=0;i<25;i++){
        strokeWeight(0.05);
        stroke(0, 0, 0);
        
        line(136,10+(i/4.5)*1,50,40+(i/3.5)*1);//lute strings
    }
    
    popMatrix();
    stroke(112, 112, 112);
    fill(0, 146, 209);
    beginShape();
    vertex(182,419);
    bezierVertex(182,419,187,418,190,417);
    bezierVertex(196,415,200,414,207,410);
    bezierVertex(214,409,219,406,223,405);
    bezierVertex(235,403,239,403,243,403);
    bezierVertex(246,402,249,399,252,398);
    bezierVertex(257,397,262,398,270,397);
    bezierVertex(277,396,285,397,290,398);
    bezierVertex(295,400,305,400,310,399);
    bezierVertex(314,398,320,398,321,400);
    bezierVertex(321,401,316,403,311,405);
    bezierVertex(308,407,305,409,300,410);
    bezierVertex(293,410,288,411,284,410);
    bezierVertex(280,410,275,411,269,417);
    bezierVertex(246,422,230,421,220,420);
    bezierVertex(203,420,193,423,188,423);
    bezierVertex(184,422,181,421,182,421);
    endShape();
    fill(255, 158, 110);
    beginShape();
    vertex(215,369);
    bezierVertex(215,369,229,370,229,370);
    bezierVertex(233,370,236,369,241,370);
    bezierVertex(244,371,246,371,247,374);
    bezierVertex(249,374,250,376,250,378);
    bezierVertex(248,378,244,378,241,375);
    bezierVertex(239,375,237,375,235,375);
    bezierVertex(238,378,240,379,242,381);
    bezierVertex(243,382,244,382,246,384);
    bezierVertex(246,386,246,387,242,387);
    bezierVertex(239,385,237,384,232,381);
    bezierVertex(230,381,232,384,233,385);
    bezierVertex(235,387,237,388,239,390);
    bezierVertex(238,391,237,391,235,391);
    bezierVertex(231,388,228,386,226,384);
    bezierVertex(231,390,231,391,226,391);
    bezierVertex(223,389,222,385,219,384);
    bezierVertex(217,382,215,380,210,378);
    bezierVertex(208,378,207,377,206,374);
    bezierVertex(208,372,210,369,214,368);
    endShape();
    beginShape();
    vertex(340,358);
    bezierVertex(340,358,338,352,335,353);
    bezierVertex(332,352,327,351,324,349);
    bezierVertex(324,346,326,344,329,344);
    bezierVertex(326,342,323,341,317,344);
    bezierVertex(315,350,313,351,312,356);
    bezierVertex(310,359,313,363,313,363);
    bezierVertex(316,366,324,368,326,370);
    bezierVertex(329,372,335,372,341,367);
    bezierVertex(341,363,340,362,340,358);
    endShape();
    fill(0, 124, 181);
    beginShape();
    vertex(261,328);
    bezierVertex(261,328,254,330,248,331);
    bezierVertex(249,337,250,344,254,344);
    bezierVertex(267,341,277,339,293,338);
    bezierVertex(297,336,294,328,285,324);
    endShape();
    
    beginShape();//sleeveleft
    vertex(243,339);
    bezierVertex(243,339,236,340,216,350);
    bezierVertex(216,350,198,356,191,356);
    bezierVertex(200,357,207,360,213,366);
    bezierVertex(218,366,233,363,238,359);
    bezierVertex(246,358,252,354,255,350);
    bezierVertex(259,345,262,342,264,337);
    bezierVertex(254,337,249,337,244,338);
    endShape();
    beginShape();
    vertex(219,370);
    bezierVertex(219,370,213,366,207,361);
    bezierVertex(201,357,193,355,188,356);
    bezierVertex(184,357,179,363,177,367);
    bezierVertex(178,371,182,375,195,379);
    bezierVertex(200,380,205,379,210,380);
    bezierVertex(210,374,211,373,218,370);
    endShape();
    
    
    //sleeve right and coat body
    
    
    
    
    
    //hand right
    
    
    
    fill(255, 158, 110);
    
    beginShape();
    vertex(340,358);
    bezierVertex(340,358,338,352,335,353);
    bezierVertex(332,352,327,351,324,349);
    bezierVertex(324,346,326,344,329,344);
    bezierVertex(326,342,323,341,317,344);
    bezierVertex(315,350,313,351,312,356);
    bezierVertex(310,359,313,363,313,363);
    bezierVertex(316,366,324,368,326,370);
    bezierVertex(329,372,335,372,341,367);
    bezierVertex(341,363,340,362,340,358);
    endShape();
    
    
    
    fill(0, 124, 181);
    beginShape();
    vertex(342,360);
    bezierVertex(342,360,349,364,357,366);
    bezierVertex(363,371,365,376,367,382);
    bezierVertex(364,386,358,390,343,386);
    bezierVertex(337,382,331,378,326,370);
    bezierVertex(329,370,334,369,338,367);
    bezierVertex(338,364,339,362,342,359);
    endShape();
    
    fill(255, 111, 0);
    beginShape();//little tuft of hair facing lyre
    vertex(291,296);
    bezierVertex(291,296,299,302,307,307);
    bezierVertex(310,311,310,317,303,321);
    bezierVertex(302,318,300,315,287,314);
    endShape();
    fill(255, 158, 110);
    beginShape();
    vertex(294,295);
    bezierVertex(294,295,295,299,296,309);
    bezierVertex(294,313,290,318,285,321);
    bezierVertex(280,322,274,322,263,320);
    bezierVertex(257,317,255,316,247,315);
    bezierVertex(246,313,247,308,253,308);
    bezierVertex(254,308,243,286,257,279);
    bezierVertex(266,278,274,277,285,278);
    bezierVertex(291,280,292,286,294,294);
    endShape();
    beginShape();
    vertex(263,320);
    bezierVertex(263,320,263,325,262,332);
    bezierVertex(258,335,255,338,254,340);
    bezierVertex(256,342,263,346,275,349);
    bezierVertex(283,345,290,342,296,334);
    bezierVertex(298,331,289,329,281,322);
    endShape();
    fill(255, 111, 0);
    beginShape();
    vertex(281,272);
    bezierVertex(281,272,278,269,265,267);
    bezierVertex(261,267,256,268,249,267);
    bezierVertex(245,268,240,271,235,274);
    bezierVertex(233,277,232,278,227,286);
    bezierVertex(227,288,227,292,226,296);
    bezierVertex(225,298,222,301,215,309);
    bezierVertex(213,312,213,317,214,324);
    bezierVertex(213,326,210,331,207,333);
    bezierVertex(208,334,212,333,215,327);
    bezierVertex(215,330,217,333,223,335);
    bezierVertex(229,335,231,336,236,338);
    bezierVertex(236,336,235,331,238,326);
    bezierVertex(242,322,244,318,247,310);
    bezierVertex(244,305,248,308,256,308);
    bezierVertex(255,307,249,302,251,296);
    bezierVertex(254,294,257,290,259,284);
    bezierVertex(259,284,262,289,260,297);
    bezierVertex(261,298,266,297,273,295);
    bezierVertex(273,292,273,288,277,290);
    bezierVertex(281,291,284,290,287,285);
    bezierVertex(287,286,288,293,297,295);
    bezierVertex(302,295,306,293,301,282);
    bezierVertex(298,279,293,276,281,272);
    endShape();
    
    fill(0, 191, 255);
    beginShape();
    vertex(262,326);
    bezierVertex(262,326,255,327,250,330);
    bezierVertex(252,337,264,339,270,342);
    bezierVertex(274,345,275,349,280,342);
    bezierVertex(284,340,288,340,297,329);
    bezierVertex(290,328,284,324,283,323);
    bezierVertex(289,322,296,322,304,327);
    bezierVertex(304,329,302,334,294,341);
    bezierVertex(288,344,283,350,277,357);
    bezierVertex(273,355,269,353,260,345);
    bezierVertex(256,344,251,344,244,338);
    bezierVertex(242,336,244,333,251,330);
    endShape();
    beginShape();
    vertex(208,416);
    bezierVertex(208,416,201,411,198,413);
    bezierVertex(194,420,195,423,199,434);
    bezierVertex(203,439,211,443,220,446);
    bezierVertex(231,450,241,452,267,451);
    bezierVertex(271,451,274,450,277,446);
    bezierVertex(276,442,274,433,271,429);
    bezierVertex(249,423,227,420,208,415);
    endShape();
    
    
    pushMatrix();
    translate(5,15);
    
    fill(255, 158, 110);
    beginShape();
    vertex(228,404);
    //bezierVertex(228,404,221,404,216,404);
    bezierVertex(211,404,207,404,198,401);
    bezierVertex(194,401,188,401,172,410);
    
    
    bezierVertex(214,420,218,425,224,427);
    //bezierVertex(230,427,234,423,235,413);
    //bezierVertex(234,409,231,405,229,404);
    //bezierVertex(234,446,231,405,229,404);
    
    endShape();
    ellipse(214,415,40,20);
    pushMatrix();
    
    rotate(cos(frameCount*0.01));
    translate(sin(frameCount*-5)*1,-2.5);
    beginShape();//leg left skin
    vertex(228,404);
    bezierVertex(211,404,207,404,198,401);
    //bezierVertex(194,401,188,401,172,410);
    bezierVertex(173,415,175,422,180,426);
    bezierVertex(182,429,184,440,192,454);
    //bezierVertex(197,451,203,449,212,448);
    bezierVertex(218,447,222,445,224,443);
    bezierVertex(222,437,220,428,211,417);
    
    endShape();
    fill(99, 99, 99);
    beginShape();//left leg sock
    vertex(193,453);
    bezierVertex(193,453,197,461,203,471);
    bezierVertex(208,479,215,491,221,502);
    bezierVertex(222,506,222,511,224,521);
    bezierVertex(227,521,234,521,235,521);
    bezierVertex(236,525,237,526,240,525);
    bezierVertex(241,522,240,517,241,513);
    bezierVertex(242,511,244,508,243,506);
    bezierVertex(241,503,238,501,235,494);
    bezierVertex(234,490,233,486,231,482);
    bezierVertex(230,478,229,475,227,468);
    bezierVertex(224,457,223,450,222,448);
    bezierVertex(219,447,207,447,193,451);
    endShape();
    fill(61, 40, 0);
    
    beginShape();//shoe left leg
    vertex(244,506);
    bezierVertex(244,506,241,511,240,522);
    bezierVertex(240,524,236,525,235,522);
    bezierVertex(232,520,228,520,222,520);
    bezierVertex(222,523,224,532,224,536);
    bezierVertex(223,540,221,545,221,547);
    bezierVertex(223,552,221,550,221,549);
    bezierVertex(225,553,231,554,242,548);
    bezierVertex(247,544,248,539,248,529);
    bezierVertex(249,526,252,523,254,520);
    bezierVertex(254,517,253,514,250,511);
    bezierVertex(248,509,246,507,245,506);
    endShape();
    popMatrix();
    
    
    fill(255, 158, 110);
    beginShape();//leg right skin
    vertex(264,427);
    bezierVertex(264,427,269,430,278,431);
    bezierVertex(281,431,285,426,288,416);
    bezierVertex(287,410,286,405,282,403);
    bezierVertex(277,400,270,398,259,395);
    bezierVertex(253,395,244,395,236,397);
    bezierVertex(232,400,228,405,228,414);
    bezierVertex(228,418,225,424,222,429);
    bezierVertex(222,429,221,433,215,446);
    bezierVertex(220,446,226,447,236,452);
    bezierVertex(240,453,243,455,245,457);
    bezierVertex(248,454,252,448,259,440);
    bezierVertex(259,436,260,430,260,419);
    bezierVertex(262,427,262,427,262,427);
    endShape();
    fill(99, 99, 99);
    
    
    beginShape();//right leg sock
    vertex(245,457);
    bezierVertex(245,457,245,460,242,462);
    bezierVertex(238,464,234,468,231,474);
    bezierVertex(228,478,226,481,223,484);
    bezierVertex(222,487,221,489,218,497);
    bezierVertex(218,499,218,504,217,508);
    bezierVertex(215,511,212,512,208,512);
    bezierVertex(206,514,203,518,198,523);
    bezierVertex(197,525,197,528,193,529);
    bezierVertex(192,528,192,526,191,524);
    bezierVertex(189,523,185,523,182,523);
    bezierVertex(180,522,179,522,178,522);
    bezierVertex(179,520,183,516,185,513);
    bezierVertex(189,507,192,502,197,494);
    bezierVertex(200,488,202,482,205,474);
    bezierVertex(207,468,210,461,214,445);
    bezierVertex(215,445,217,445,221,445);
    bezierVertex(224,446,229,448,234,450);
    bezierVertex(239,452,242,455,246,457);
    bezierVertex(245,459,245,459,245,459);
    endShape();
    
    
    fill(61, 40, 0);
    beginShape();//right leg shoe
    vertex(177,522);
    bezierVertex(177,522,177,526,177,529);
    bezierVertex(176,531,175,534,173,537);
    bezierVertex(169,542,166,546,164,548);
    bezierVertex(163,551,163,554,163,555);
    bezierVertex(165,556,178,556,189,553);
    bezierVertex(196,548,202,543,204,541);
    bezierVertex(204,538,204,533,207,531);
    bezierVertex(211,528,215,527,219,524);
    bezierVertex(220,522,220,519,218,513);
    bezierVertex(218,511,218,509,218,507);
    bezierVertex(216,509,213,510,208,511);
    bezierVertex(206,513,201,518,198,522);
    bezierVertex(197,523,194,529,190,524);
    bezierVertex(190,523,182,523,177,520);
    endShape();
    
    
    
    popMatrix();
    fill(0, 124, 181);
    beginShape();
    vertex(321,400);
    bezierVertex(321,400,325,407,325,411);
    bezierVertex(324,414,322,418,324,422);
    bezierVertex(324,424,321,427,314,437);
    bezierVertex(314,440,311,445,305,447);
    bezierVertex(302,449,299,452,292,451);
    bezierVertex(281,452,275,450,265,451);
    bezierVertex(272,449,274,448,276,445);
    bezierVertex(279,439,279,430,269,414);
    bezierVertex(263,412,257,411,251,410);
    bezierVertex(248,411,243,411,242,410);
    bezierVertex(239,410,235,415,235,417);
    bezierVertex(233,418,228,418,224,418);
    bezierVertex(221,417,216,415,210,415);
    bezierVertex(206,414,203,412,197,414);
    bezierVertex(196,417,195,420,195,424);
    bezierVertex(192,428,188,431,186,442);
    bezierVertex(180,440,177,436,176,432);
    bezierVertex(175,428,177,422,183,420);
    bezierVertex(186,422,187,420,190,419);
    bezierVertex(192,415,196,411,203,409);
    bezierVertex(214,412,219,412,225,412);
    bezierVertex(228,412,231,409,233,407);
    bezierVertex(240,406,248,405,252,406);
    bezierVertex(260,407,268,408,275,409);
    bezierVertex(281,409,289,411,293,410);
    bezierVertex(299,409,302,408,308,407);
    bezierVertex(314,406,315,403,316,401);
    bezierVertex(318,401,320,401,321,401);
    endShape();
    noStroke();
    fill(255, 255, 255);
    beginShape();
    vertex(289,295);
    bezierVertex(289,295,291,296,291,298);
    bezierVertex(291,300,289,302,287,302);
    bezierVertex(285,302,283,300,283,297);
    bezierVertex(284,295,286,294,289,295);
    endShape();
    beginShape();
    vertex(274,302);
    bezierVertex(274,302,274,301,274,299);
    bezierVertex(272,297,268,297,265,298);
    bezierVertex(265,300,267,303,270,304);
    bezierVertex(272,304,273,303,274,302);
    endShape();
    noFill();
    stroke(89, 89, 89);
    beginShape();
    vertex(290,295);
    bezierVertex(290,295,287,294,283,296);
    endShape();
    
    
    beginShape();
    vertex(291,300);
    bezierVertex(291,300,289,302,286,302);
    endShape();
    beginShape();
    vertex(273,297);
    bezierVertex(273,297,268,296,264,299);
    endShape();
    beginShape();
    vertex(275,303);
    bezierVertex(275,303,272,305,270,304);
    endShape();
    beginShape();
    vertex(283,305);
    bezierVertex(283,305,285,307,285,309);
    endShape();
    //stroke(191, 0, 0);
   noStroke();
    fill(255, 0, 0);
    beginShape();
    vertex(287,312);
    bezierVertex(287,311,285,312,281,313);
    endShape();
    pushMatrix();
    scale(1.1);
    translate(-25,-26);
    fill(0, 255, 115);
    beginShape();
    vertex(286,295);
    bezierVertex(286,295,285,297,286,300);
    bezierVertex(288,300,289,300,289,299);
    bezierVertex(289,297,288,295,287,294);
    endShape();
    popMatrix();
    beginShape();
    vertex(273,304);
    bezierVertex(273,304,274,303,273,300);
    bezierVertex(272,298,270,297,268,297);
    bezierVertex(267,299,268,301,270,303);
    bezierVertex(271,304,271,304,271,304);
    endShape();
    
    
    popMatrix();
    
    pushMatrix();
    //rotate(180);
    //translate(103,-30);
    //scale(0.4);
    translate(600-frameCount,560);
    //rotate(-180);
    rotate(180);
    //scale(2);
    
    popMatrix();
    pushMatrix();
    //rotate(180);
    //translate(103,-30);
    //scale(0.4);
    translate(400+(frameCount),690);
    //rotate(-180);
    rotate(180);
    scale(1.5);
    
    popMatrix();
    resetMatrix();
    //translate(-96,-49);
     //outline.display();
     translate(x,y);
     if(framescount<250){
         
         txt="Skybard Studios\n\n\n\n\n     Presents...";
         for(var i=0;i<10;i++){
         fill(150+i*20, 50+i*20, 50+i*150);
        text(txt.substring(frameCount/5,0),25+i*1,39+i*1.5); 
     }
         
     }
     textSize(51);
     fill(0, 230, 255);
     //text(txt.substring(frameCount/20,0),20,47);
     fill(255, 255, 255);
     scale(1);
     textSize(48);
     //text(txt.substring(frameCount/20,0),17,49);
     resetMatrix();
     stroke(0, 0, 0);

};
(function() {
    return this;
})().LoopProtector.prototype.leave = function() {};
draw= function() {
    
//background(255, 0, 0);

    SkybardStudios(0,0);
    framescount++;
 
    if(framescount>250&&true){
        stroke(0, 0, 0);
        strokeWeight(0.5);
        mainScene();
        //noLoop();
    }
};