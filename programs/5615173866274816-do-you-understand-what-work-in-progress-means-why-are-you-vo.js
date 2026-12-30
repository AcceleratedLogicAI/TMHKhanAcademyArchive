// if you're here you might as well know it's not done.

// go here for something else https://www.khanacademy.org/computer-programming/happy-international-cat-day-d/4906335328452608





// I BROKE IT




/**
 * Ends:october 3 2024
 * Note that programs will be judged by cleanliness and complexity 
 * Season contest:
 * To enter spin-off this page and enter this out: 
 * Season: spring
 * I would prefer to be placed in:
 * [intermediate (or beginner)] Bracket
 * If you have questions tell us and we'll answer
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 */
//{
var season = "spring";
var colors = function(){
        if (season === "winter"){
		fill(255, 255, 255);
        }
	    if (season === "spring"){
		fill(255, random(127, 242), random(178, 255));
        }
         if (season === "summer"){
		fill(random(135,180), random(205,255), random(105,155));
        }
         if (season === "fall"){
		fill(255, random(100,200), 0);
        }   
};
var cluster = function(x, y, w, h) {
	pushMatrix();
	translate(x, y);
	scale(w, h);
	// craziness

	colors();
	ellipse(random(0, 50), random(0, 50), 10, 10);
	ellipse(random(0, 50), random(0, 50), 10, 10);
	ellipse(random(0, 50), random(0, 50), 10, 10);
	colors();
	ellipse(random(0, 50), random(0, 50), 10, 10);
	ellipse(random(0, 50), random(0, 50), 10, 10);
	ellipse(random(0, 50), random(0, 50), 10, 10);
	colors();
	ellipse(random(0, 50), random(0, 50), 10, 10);
	ellipse(random(0, 50), random(0, 50), 10, 10);
	ellipse(random(0, 50), random(0, 50), 10, 10);
	colors();
	ellipse(random(0, 50), random(0, 50), 10, 10);
	ellipse(random(0, 50), random(0, 50), 10, 10);
	ellipse(random(0, 50), random(0, 50), 10, 10);
	colors();
	ellipse(random(0, 50), random(0, 50), 10, 10);
	ellipse(random(0, 50), random(0, 50), 10, 10);

	popMatrix();
};
randomSeed(1);
background(191, 214, 255);
noStroke();
// background mountains
fill(164, 189, 245);
triangle(200,254,-57,249,90,189);
triangle(300,254,35,249,195,189);
triangle(400,254,135,249,251,193);
triangle(434,254,235,249,405,194);
triangle(578,254,335,249,498,200);
triangle(650,254,435,249,555,196);
filter(BLUR);
fill(121, 146, 209);
triangle(200,254,-57,249,20,196);
triangle(300,254,35,249,162,189);
triangle(400,254,135,249,218,193);
triangle(400,254,235,249,334,174);
triangle(500,254,335,249,455,200);
triangle(650,254,435,249,591,196);
filter(BLUR);
fill(87, 100, 133);
triangle(200,262,-57,249,36,219);
triangle(300,254,35,249,136,209);
triangle(400,254,135,249,236,216);
triangle(400,254,235,249,336,195);
triangle(500,254,335,249,436,218);
triangle(650,254,440,253,555,219);
filter(BLUR);

fill(89, 79, 65);
rect(0, 250, 600, 150);
var cherrytree = function(x,y,w,h){
pushMatrix();
translate(x,y);
scale(w,h);
pushMatrix();
scale(0.8, 1);
translate(73, 0);
fill(77, 40, 0);
beginShape();
// leftmost root
vertex(138, 291);
vertex(-25, 316);
vertex(145, 314);
vertex(185, 303);

// left-middle root
vertex(172, 317);
vertex(150, 340);
vertex(117, 361);
vertex(19, 381);
vertex(154, 377);
vertex(166, 372);
vertex(196, 362);
vertex(208, 352);
vertex(231, 337);
vertex(243, 322);
vertex(250, 312);

// right-middle root
vertex(263, 318);
vertex(312, 354);
vertex(342, 368);
vertex(376, 377);
vertex(446, 393);
vertex(385, 365);
vertex(365, 356);
vertex(332, 332);
vertex(318, 316);
vertex(313, 303);

// rightmost root

vertex(330, 304);
vertex(382, 313);
vertex(414, 324);
vertex(452, 334);
vertex(528, 341);
vertex(554, 341);
vertex(595, 340);
vertex(512, 330);
vertex(445, 319);
vertex(412, 308);
vertex(379, 293);

// right side of trunk
vertex(350, 267);
vertex(334, 243);
vertex(336, 234);
vertex(336, 224);
vertex(333, 200);
vertex(340, 175);

// main right branch
vertex(350, 152);
vertex(407, 92);
vertex(469, 80);
vertex(541, 47);
vertex(702, 26);
vertex(508, 31);
vertex(484, 42);
vertex(468, 49);
vertex(445, 61);

// small extra branch
vertex(454, 35);
vertex(464, 14);
vertex(460, 5);
vertex(438, 24);
vertex(432, 40);
vertex(434, 50);
vertex(420, 56);

// right branch towards the left (lol)
vertex(400, 61);
vertex(384, 68);
vertex(354, 44);
vertex(320, 20);
vertex(161, 7);
vertex(307, 41);
vertex(335, 52);
vertex(351, 69);

// a little more of the main branch
vertex(328, 96);
vertex(310, 109);
vertex(293, 117);

// left branch
vertex(248, 99);
vertex(212, 79);
vertex(172, 58);
vertex(-48, 37);
vertex(179, 90);
vertex(220, 107);
vertex(250, 128);
vertex(244, 165);
vertex(236, 181);

// left side of trunk
vertex(234, 221);
vertex(226, 244);
vertex(200, 263);
endShape(CLOSE);

popMatrix();
draw = function(){
    randomSeed(1);
// i have no idea how this works but it does
for (var j = -17; j < 4; j++) {

	for (var i = 50; i < 100; i++) {
         
		cluster(random(i * 10, 1 * 87) - 130, j * 41 + 10, 1, 1);
	}

}

};
// extra blossoms so it's not a rectangle
cluster(20, 179, 1, 1);
cluster(107, 151, 1, 1);
cluster(10, 173, 1, 1);
cluster(229, 165, 1, 1);
cluster(538, 163, 1, 1);
cluster(368, 162, 1, 1);
cluster(447, 157, 1, 1);

fill(107, 70, 31);
// highlight on trunk and rightmost root
beginShape();
vertex(320,196);
vertex(321,241);
vertex(341,275);
vertex(356,293);
vertex(385,310);
vertex(423,324);
vertex(508,338);
vertex(413,327);
vertex(341,292);
vertex(314,248);
vertex(310,208);
vertex(310,181);
vertex(317,181);
endShape(CLOSE);

// highlight on middle-right root
beginShape();
vertex(299,289);
vertex(307,314);
vertex(311,323);
vertex(325,340);
vertex(338,349);
vertex(361,364);
vertex(373,373);
vertex(395,383);
vertex(371,376);
vertex(349,365);
vertex(323,346);
vertex(304,326);
vertex(290,292);
vertex(293,271);
endShape(CLOSE);

// highlight on middle-left root
beginShape();
vertex(251,311);
vertex(227,337);
vertex(205,358);
vertex(184,370);
vertex(212,359);
vertex(236,340);
vertex(247,325);
vertex(254,304);
endShape(CLOSE);

fill(48, 25, 0);
// shadow of trunk and leftmost root
beginShape();
vertex(256,188);
vertex(256,218);
vertex(254,238);
vertex(250,253);
vertex(239,263);
vertex(221,277);
vertex(205,284);
vertex(190,290);
vertex(172,301);
vertex(149,302);
vertex(112,308);
vertex(67,314);
vertex(94,305);
vertex(121,302);
vertex(139,300);
vertex(158,298);
vertex(178,292);
vertex(199,279);
vertex(220,269);
vertex(239,252);
vertex(247,230);
endShape(CLOSE);

// shading on middle-left root
beginShape();
vertex(228,280);
vertex(216,299);
vertex(206,313);
vertex(198,322);
vertex(192,331);
vertex(184,341);
vertex(174,349);
vertex(158,361);
vertex(147,367);
vertex(128,370);
vertex(89,377);
vertex(117,374);
vertex(152,373);
vertex(169,366);
vertex(176,357);
vertex(203,331);
vertex(234,281);
vertex(239,265);
popMatrix();
endShape(CLOSE);
};
cherrytree(0,0,1,1);

cluster(19,326,1,1);
cluster(103,303,1,1);
cluster(232,326,1,1);
cluster(379,319,1,1);
cluster(507,355,1,1);
cluster(63,326,1,1);
cluster(-2,258,1,1);
cluster(319,311,1,1);
cluster(438,354,1,1);
cluster(552,318,1,1);
cluster(264,354,1,1);
cluster(61,256,1,1);
cluster(123,245,1,1);
cluster(372,249,1,1);
cluster(444,280,1,1);
cluster(510,267,1,1);
//}