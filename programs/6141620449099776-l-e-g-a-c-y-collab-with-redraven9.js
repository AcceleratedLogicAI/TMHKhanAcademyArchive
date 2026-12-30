/**
 * important notice: if you have not read all the books DO NOT LOOK IN ANY THREADS there will be spoilers galore
* ______________________________________________________________
* --------------------------------------------------------------
*
*  ////////  ////////  //        //       ////////  //////// 
*  //        //    //  //        //       //    //  //    // 
*  //        //    //  //        //       //    //  //    // 
*  //        //    //  //        //       //    //  //    // 
*  //        //    //  //        //       ////////  //////   
*  //        //    //  //        //       //    //  //    // 
*  //        //    //  //        //       //    //  //    // 
*  //        //    //  //        //       //    //  //    // 
*  ////////  ////////  ////////  //////// //    // ///////// 
*  
*
*                         ////// //  //   
*                         //  // //  //   
*                         ////     //   
*                         //  //   //    
*                         //////   //
* 
* *  ////// ////// ////    ////    //////  //  // ////// //////
*    //  // //     //  //  //  //  //  //  //  // //     //  //
*    ////   ////// //  //  ////    //////  //  // ////// //  //
*    //  // //     //  //  //  //  //  //  //  // //     //  //
*    //  // ////// ////    //  //  //  //    //   ////// //  //
*

* 
*                    //////  //////  ////
*                    //  //  //  //  //  //
*                    //////  //  //  //  //
*                    //  //  //  //  //  //
*                    //  //  //  //  ////
* 
* 
*     //  //   //////   //////   //////   //////   //////
*     ////     //  //     //       //       //     //   
*     ////     //////     //       //       //     //////
*     //  //   //  //     //       //       //     //
*     //  //   //  //     //     //////     //     //////
* 
* 
 _______________________________________________________________
 ---------------------------------------------------------------
 
 katite did the people, redraven did the background, text, and inflicting (the red lightning stuff coming out of the girl's forehead)
 and credit to AGnawKneeMouse Coder for the thumbnail function :D
 
 
 
 ok so pretty much in this scene, they're facing an evil person so sophie (the girl) decides to use a cool red lightning attack. but then she starts floating, so her friends have to make sure she doesn't go into space or get tangled in wires like a balloon. and her plan almost worked but then the evil person kinda escaped. they're also in london so that's why big ben. if you want more information read the books. (the books are called Keeper of the Lost Cities if it wasn't clear from the text lol)
 
 
 i've gotten like 80 notifs on this one program ;-;
 
 
 
 
 this is my second most voted program aAAAAAA
**/





//Credit
//{
//used drawing tool for sophie's inflicting
//https://www.khanacademy.org/computer-programming/vertex-shape-drawing-tool/5133831500988416

//Katite used drawing tool for the people
//https://www.khanacademy.org/computer-programming/workspace/5662064516448256
//}


//The code U can look at if u want... I guess
{
var c1 =color (0, 0, 0);
var c2 =color (0, 255, 255);




//var var var var var var var var var {
var ilikefitz = true;
//}
var Sky = function(x, y, size, rot) {

pushMatrix();
translate(x, y);
scale(size);
rotate(rot);


{
pushMatrix();    

for (var a = 0; a <= 451; a++) { 
    stroke(lerpColor(color(c1), color(c2), a/height+-56));
    line(0, a, 452, a);
}
for (var a = 90; a <= 451; a++) { 

translate(40, 26);
stroke(0, 181, 178, 30);
fill(0, 255, 251, 35);


ellipse(46, 100, a-20, 20);
ellipse(100, 112, a, 20);
ellipse(-20, a, 100, 10);
ellipse(-14, 110, a-20, 20);
ellipse(-72, 120, a, 20);
ellipse(-20, a, 100, 10);
ellipse(-150, 110, a-20, 20);
ellipse(-72, 111, a, 20);
ellipse(-3, 152, 100, 10);
ellipse(171, 128, a-20, 20);
ellipse(248, 164, a, 20);
ellipse(223, 145, 100, 10);
ellipse(14, 111, a, 20);

stroke(0, 161, 179, 10);
fill(0, 208, 255, 15);
ellipse(248, 27, 90, 20);
ellipse(6, 24, 100, 10);
ellipse(62, -4, a, 20);
ellipse(-13, -15, 100, 10);
ellipse(144, -4, a, 20);
ellipse(272, -15, 100, 10);
ellipse(-127, -4, a, 20);


}



popMatrix();  
}

popMatrix();

};
var Towers = function(x, y, size, rot) {

pushMatrix();
translate(x, y);
scale(size);
rotate(rot);


{
{
pushMatrix();    
rotate(13);
strokeWeight(2);
stroke(97, 65, 58);
fill(105, 81, 78);
rect(3, 242, 590, 562);
popMatrix();  
}
{
pushMatrix();    

rotate(12.4);
translate(-46, 62);
for (var a = 0; a <= 451; a++) { 

noStroke();   
fill(110, 88, 84);
translate(5, 0.061);
triangle(52, 173, 52, 180, 48, 180);

}

popMatrix(); 
}
{
pushMatrix();
rotate(11);

translate(501, 0);

for (var a = 0; a <= 6; a++) { 

translate(-100, 0);
noStroke();
fill(110, 82, 76);
rect(68, 281, 100, 29);


rect(78, 266, 15, 16);
rect(104, 266, 15, 16);
rect(130, 266, 15, 16);


rect(144, 182, 24, 104);

stroke(79, 57, 52);
line(151, 309, 151, 182);
line(112, 309, 575, 309);
line(469, 282, 479, 282);
line(168, 309, 168, 181);
line(143, 305, 143, 181);
line(132, 267, 143, 267);
line(132, 267, 131, 282);
line(121, 282, 131, 282);
line(119, 282, 119, 267);
line(105, 267, 119, 267);
line(105, 267, 105, 282);
line(93, 267, 93, 281);
line(93, 267, 79, 267);
line(80, 282, 79, 267);
line(80, 282, 70, 282);
line(104, 282, 94, 282);


noStroke();
rect(51, 176, 18, 10);
rect(42, 176, 18, 10);
triangle(42, 176, 55, 159, 72, 177);




stroke(79, 57, 52);
line(71, 177, 68, 181);
line(71, 177, 51, 175);
line(41, 178, 51, 175);
line(41, 178, 42, 181);
line(51, 176, 51, 181);
line(51, 176, 55, 158);
line(70, 176, 55, 158);
line(42, 176, 55, 158);
line(55.1, 157, 55.51, 143);


ellipse(55.5, 152, 2, 0.5);

ellipse(55.4, 156, 1.5, 0.5);




rect(151, 202, 5, 26);
rect(157, 202, 5, 26);
rect(163, 202, 5, 26);

rect(144, 202, 3, 26);
rect(147, 202, 3, 26);



fill(92, 70, 63);
rect(143, 300, 8, 9);
rect(152, 300, 15, 9);
rect(168, 300, 75, 9);





noStroke();
line(55.1, 157, 55.0, 148);



}
}
{
pushMatrix();    


translate(-44, 62);
for (var a = 0; a <= 451; a++) { 


fill(84, 61, 57);
translate(50, 0);
noStroke();
rect(90, 270, 20, 146);


stroke(140, 111, 105);
arc(100, 272, 20, 36, 180, 360);
line(90, 417, 90, 272);
line(110, 417, 110, 272);
line(110, 417, 90, 417);
fill(125, 98, 94);
stroke(135, 99, 92);
rect(69, 259, 13, 283);

noFill();
stroke(140, 111, 105);
ellipse(95, 270, 9, 18);
ellipse(105, 270, 9, 18);
line(99, 267, 99, 420);
line(101, 267, 101, 420);
ellipse(100, 268, 10, 14);

line(110, 334, 90, 334);

}


popMatrix();    
    
}    




}

popMatrix();

};
var BigBen = function(x, y, size, rot) {

pushMatrix();
translate(x, y);
scale(size);
rotate(rot);

{

stroke(89, 70, 66);
fill(117, 89, 84);
quad(117, 629, 245, 100, 316, 74, 238, 629);
quad(288, 629, 396, 121, 316, 74, 198, 629);

quad(371, 80, 396, 121, 316, 74, 332, 57);
quad(243, 99, 316, 74, 331, 58, 296, 66);

quad(361, 73, 345, 28, 307, 62, 327, 60);


pushMatrix();
rotate(29);
translate(-4, -162);

for (var a = 0; a <= 10; a++) { 

translate(10, 0);

rect(310, 63, 5, 11);

}
popMatrix();

pushMatrix();
rotate(-20);
translate(-126, 103);

for (var a = 0; a <= 7; a++) { 

translate(10, 0);

rect(310, 63, 5, 11);

}
popMatrix();

{
pushMatrix();
translate(-26, 3);
for (var a = 0; a <= 3; a++) { 

translate(16, -3);

arc(236, 213, 10, 10, 195, 381);
line(191, 395, 231, 212);
line(202, 392, 241, 212);
line(200, 393, 191, 395);
line(185, 401, 211, 397);
line(229, 206, 252, 202);
arc(236, 213, 10, 10, 195, 381);

}
translate(-113, 220);
for (var a = 0; a <= 4; a++) { 
translate(15, -3);

arc(236, 213, 10, 10, 195, 381);
line(191, 395, 231, 212);
line(202, 392, 241, 212);
line(200, 393, 191, 395);
line(185, 401, 211, 397);
line(229, 206, 247, 202);
arc(236, 213, 10, 10, 195, 381);


}

translate(46, -211);
for (var a = 0; a <= 4; a++) { 

translate(16, 9);

arc(236, 213, 10, 10, 195, 381);
line(191, 392, 231, 212);
line(200, 395, 241, 212);
line(200, 397, 191, 392);
line(189, 397, 206, 406);
line(231, 200, 247, 209);
arc(236, 213, 10, 10, 195, 381);

}

translate(-126, 161);
for (var a = 0; a <= 4; a++) { 

translate(16, 9);

arc(236, 213, 10, 10, 195, 381);
line(191, 395, 231, 212);
line(202, 392, 241, 212);
line(200, 393, 191, 395);
line(185, 401, 211, 397);
line(231, 200, 247, 209);
arc(236, 213, 10, 10, 195, 381);

}
popMatrix();
}
{
pushMatrix();
rotate(37);


quad(293, 8, 336, -39, 305, -103, 265, -54);
quad(420, -56, 390, -125, 313, -107, 345, -42);


stroke(140, 114, 42);
fill(255, 225, 133);
ellipse(300, -46, 54, 68);
ellipse(300, -46, 36, 48);
ellipse(300, -46, 24, 34);

line(321, -65, 278, -29);
line(314, -16, 285, -75);
line(326, -34, 276, -56);
line(291, -14, 306, -77);


stroke(120, 64, 0);
fill(120, 64, 0);
ellipse(300, -46, 10, 10);
ellipse(296, -54, 6, 6);
ellipse(292, -62, 5, 5);
line(300, -47, 286, -74);

pushMatrix();
translate(127, 125);
scale(1.1, 1.0);
rotate(-35);


stroke(140, 114, 42);
fill(255, 225, 133);
ellipse(300, -46, 54, 68);
ellipse(300, -46, 36, 48);
ellipse(300, -46, 24, 34);

line(321, -65, 278, -29);
line(314, -16, 285, -75);
line(326, -34, 276, -56);
line(291, -14, 306, -77);

stroke(120, 64, 0);
fill(120, 64, 0);
ellipse(300, -46, 10, 10);
ellipse(301, -55, 6, 6);
ellipse(303, -65, 5, 5);
line(300, -47, 306, -78);

popMatrix();

popMatrix();
}





popMatrix();

}

};
var Inflicting1 = function(x, y, size, rot) {

pushMatrix();
translate(x, y);
scale(size);
rotate(rot);

stroke(187, 0, 255, 50);
fill(255, 0, 157, 90);
beginShape();
vertex(236,173);
vertex(214,177);
vertex(194,174);
vertex(186,168);
vertex(180,163);
vertex(175,151);
vertex(180,127);
vertex(197,112);
vertex(217,106);
vertex(232,108);
vertex(245,115);
vertex(249,124);
vertex(256,144);
vertex(273,144);
vertex(277,133);
vertex(271,133);
vertex(268,141);
vertex(271,156);
vertex(272,170);
vertex(270,185);
vertex(269,195);
vertex(268,206);
vertex(267,211);
vertex(264,216);
vertex(225,245);
vertex(213,249);
vertex(195,245);
vertex(185,228);
vertex(176,207);
vertex(173,186);
vertex(178,174);
vertex(189,160);
vertex(192,141);
vertex(185,112);
vertex(180,103);
vertex(180,75);
vertex(189,58);
vertex(204,48);
vertex(208,32);
vertex(182,30);
vertex(163,22);
vertex(183,1);
vertex(182,5);
vertex(176,16);
vertex(167,26);
vertex(183,32);
vertex(206,33);
vertex(204,44);
vertex(193,55);
vertex(180,101);
vertex(181,112);
vertex(185,126);
vertex(191,137);
vertex(190,150);
vertex(188,163);
vertex(185,176);
vertex(180,184);
vertex(181,222);
vertex(214,238);
vertex(249,227);
vertex(261,183);
vertex(258,157);
vertex(252,139);
vertex(261,139);
vertex(271,133);
vertex(242,151);
vertex(241,119);
vertex(215,110);
vertex(189,124);
vertex(182,146);
vertex(184,163);
vertex(191,167);
vertex(186,168);
endShape(CLOSE);

beginShape();
vertex(212,107);
vertex(225,110);
vertex(241,108);
vertex(255,96);
vertex(259,78);
vertex(278,68);
vertex(287,75);
vertex(331,96);
vertex(372,102);
vertex(351,92);
vertex(363,60);
vertex(380,56);
vertex(397,58);
vertex(390,70);
vertex(372,73);
vertex(351,72);
vertex(345,87);
vertex(357,97);
vertex(366,99);
vertex(336,89);
vertex(332,88);
vertex(323,88);
vertex(302,84);
vertex(286,81);
vertex(274,70);
vertex(259,73);
vertex(259,88);
vertex(247,100);
vertex(231,103);
vertex(219,99);
vertex(217,98);
vertex(260,51);
endShape(CLOSE);

beginShape();
vertex(228,168);
vertex(224,166);
vertex(223,164);
vertex(223,160);
vertex(228,156);
vertex(233,157);
vertex(236,161);
vertex(232,164);
vertex(229,162);
vertex(226,158);
vertex(222,157);
vertex(227,164);
vertex(231,166);
vertex(234,165);
vertex(228,156);
vertex(217,160);
vertex(223,167);
vertex(235,169);
vertex(238,159);
vertex(228,154);
vertex(222,165);
vertex(231,168);
vertex(237,162);
vertex(236,155);
vertex(226,152);
vertex(224,153);
vertex(232,162);
vertex(231,166);
endShape(CLOSE);
popMatrix();

};
var Sophie = function(x, y, size, rot) {

	pushMatrix();
	translate(x, y);
	scale(size);
	rotate(rot);

    
    {
    
    fill(156, 119, 81);
    pushMatrix();
translate(-236,-285);
rotate(13);
scale(1.3,1.4);
beginShape();
vertex(154, 139);
bezierVertex(161, 151, 181, 170, 219, 197);
bezierVertex(263, 218, 302, 225, 388, 240);
vertex(391, 134);
bezierVertex(380, 132, 344, 126, 293, 118);
endShape();

popMatrix();
    
    } // cape behind her    

	{
	    translate(-286, -239);
		pushMatrix();
        scale(0.8,0.7);
        translate(59,55);
		noStroke();


		{
			fill(230, 217, 184);
			pushMatrix();
			translate(55, 0);
			beginShape();
			vertex(208, 55);
			vertex(216, 47);
			bezierVertex(220, 47, 230, 47, 240, 54);
			bezierVertex(247, 59, 256, 69, 263, 78);
			bezierVertex(268, 93, 280, 109, 299, 121);
			bezierVertex(307, 123, 307, 123, 322, 110);
			bezierVertex(331, 107, 350, 105, 378, 107);
			vertex(392, 119);
			vertex(386, 118);
			vertex(380, 115);
			vertex(372, 115);
			bezierVertex(362, 119, 354, 118, 336, 131);
			bezierVertex(330, 134, 342, 125, 346, 122);
			bezierVertex(359, 126, 364, 130, 387, 139);
			bezierVertex(396, 137, 399, 153, 399, 153);
			vertex(390, 153);
			vertex(397, 171);
			vertex(398, 182);
			vertex(388, 179);
			bezierVertex(380, 177, 370, 177, 360, 182);
			bezierVertex(367, 187, 374, 189, 391, 201);
			bezierVertex(391, 209, 388, 201, 385, 201);
			bezierVertex(368, 192, 349, 186, 323, 183);
			bezierVertex(306, 183, 300, 185, 292, 185);
			bezierVertex(298, 195, 306, 199, 300, 197);
			bezierVertex(280, 191, 246, 183, 230, 175);
			bezierVertex(217, 163, 205, 147, 220, 120);
			bezierVertex(228, 104, 224, 85, 200, 67);
			vertex(214, 51);
			endShape();
			popMatrix();
		} // lightest hair (right)
		

		{
			fill(209, 189, 146);
			pushMatrix();
			scale(1, 0.7);
			translate(51, 58);
			beginShape();
			vertex(208, 55);
			vertex(216, 47);
			bezierVertex(220, 47, 230, 47, 240, 54);
			bezierVertex(247, 59, 256, 69, 263, 78);
			bezierVertex(268, 93, 280, 109, 299, 121);
			bezierVertex(307, 123, 307, 123, 322, 110);
			bezierVertex(331, 107, 350, 105, 378, 107);
			vertex(401, 119);
			vertex(386, 118);
			vertex(380, 115);
			vertex(372, 115);
			bezierVertex(362, 119, 354, 118, 336, 131);
			bezierVertex(330, 134, 342, 125, 346, 122);
			bezierVertex(359, 126, 364, 130, 387, 139);
			bezierVertex(416, 137, 422, 153, 434, 153);
			vertex(390, 153);
			vertex(425, 171);
			vertex(398, 174);
			vertex(388, 179);
			bezierVertex(380, 177, 370, 177, 360, 182);
			bezierVertex(367, 187, 374, 189, 391, 201);
			bezierVertex(391, 209, 388, 201, 385, 201);
			bezierVertex(368, 192, 349, 186, 323, 183);
			bezierVertex(306, 183, 300, 185, 292, 185);
			bezierVertex(298, 195, 306, 199, 300, 197);
			bezierVertex(280, 191, 246, 183, 230, 175);
			bezierVertex(217, 163, 205, 147, 220, 120);
			bezierVertex(228, 104, 224, 85, 200, 67);
			vertex(214, 51);
			endShape();
			popMatrix();
		} // darker highlights (right)
		

		{
			fill(179, 152, 93);
			pushMatrix();
			scale(0.6, 0.4);
			rotate(20);
			translate(302, -8);
			beginShape();
			vertex(208, 55);
			vertex(216, 47);
			bezierVertex(220, 47, 230, 47, 240, 54);
			bezierVertex(247, 59, 256, 69, 263, 78);
			bezierVertex(268, 93, 280, 109, 299, 121);
			bezierVertex(307, 123, 307, 123, 322, 110);
			bezierVertex(331, 107, 350, 105, 378, 107);
			vertex(401, 119);
			vertex(386, 118);
			vertex(380, 115);
			vertex(372, 115);
			bezierVertex(362, 119, 354, 118, 336, 131);
			bezierVertex(330, 134, 342, 125, 346, 122);
			bezierVertex(359, 126, 364, 130, 387, 139);
			bezierVertex(416, 137, 422, 153, 434, 153);
			vertex(390, 153);
			vertex(425, 171);
			vertex(398, 174);
			vertex(388, 179);
			bezierVertex(380, 177, 370, 177, 360, 182);
			bezierVertex(367, 187, 374, 189, 391, 201);
			bezierVertex(391, 209, 388, 201, 385, 201);
			bezierVertex(368, 192, 349, 186, 323, 183);
			bezierVertex(306, 183, 300, 185, 292, 185);
			bezierVertex(298, 195, 306, 199, 300, 197);
			bezierVertex(280, 191, 246, 183, 230, 175);
			bezierVertex(217, 163, 205, 147, 220, 120);
			bezierVertex(228, 104, 224, 85, 200, 67);
			vertex(214, 51);
			endShape();
			popMatrix();
		} // darkest highlights (right)
		



		popMatrix();
	} // hair
	
	{
    fill(255, 231, 194);
    pushMatrix();
translate(-44,-76);
scale(1.5,1.5);
beginShape();
vertex(182, 127);
bezierVertex(176, 135, 180, 150, 187, 163);
vertex(190, 165);
bezierVertex(200, 162, 212, 157, 218, 140);
vertex(215, 111);
vertex(201, 119);
vertex(184, 125);
endShape();

popMatrix();
    } // face
    
    {
    fill(255, 255, 255);
    pushMatrix();
translate(98,-2);
scale(0.8,1);
beginShape();
vertex(199, 131);
bezierVertex(204, 121, 212, 119, 225, 121);
bezierVertex(225, 130, 221, 133, 215, 136);
vertex(200, 134);
endShape();

popMatrix();

    pushMatrix();
translate(404,-2);
scale(-0.8,1);
beginShape();
vertex(199, 131);
bezierVertex(204, 121, 212, 119, 225, 121);
bezierVertex(225, 130, 221, 133, 215, 136);
vertex(200, 134);
endShape();

popMatrix();
fill(110, 65, 28);
    pushMatrix();
translate(159,38);
scale(0.5,0.7);
beginShape();
vertex(199, 131);
bezierVertex(204, 121, 212, 119, 225, 121);
bezierVertex(225, 130, 221, 133, 215, 136);
vertex(200, 134);
endShape();

popMatrix();

    pushMatrix();
translate(341,38);
scale(-0.5,0.7);
beginShape();
vertex(199, 131);
bezierVertex(204, 121, 212, 119, 225, 121);
bezierVertex(225, 130, 221, 133, 215, 136);
vertex(200, 134);
endShape();

popMatrix();
pushMatrix();
rotate(-10);
translate(62,44);
scale(0.8,1);
beginShape();
vertex(210, 123);
bezierVertex(222, 124, 227, 112, 240, 117);
endShape();

popMatrix();


pushMatrix();
translate(411,-3);
scale(-0.8,1);
beginShape();
vertex(210, 123);
bezierVertex(222, 124, 227, 112, 240, 117);
endShape();

popMatrix();

fill(0);
ellipse(265,127,7,7);
ellipse(235,127,7,7);

    } // eyes
    
    {
        noFill();
    stroke(255, 156, 156, 150);
    pushMatrix();
translate(84,9);
scale(0.8,0.8);
beginShape();
vertex(219, 157);
vertex(221, 168);
vertex(228, 158);
vertex(228, 170);
vertex(235, 157);
vertex(222, 159);
vertex(237, 166);
vertex(246, 154);
vertex(244, 168);
vertex(241, 170);
vertex(230, 156);
vertex(239, 153);
vertex(237, 170);
endShape();

popMatrix();
    pushMatrix();
translate(417,9);
scale(-0.8,0.8);
beginShape();
vertex(219, 157);
vertex(221, 168);
vertex(228, 158);
vertex(228, 170);
vertex(235, 157);
vertex(222, 159);
vertex(237, 166);
vertex(246, 154);
vertex(244, 168);
vertex(241, 170);
vertex(230, 156);
vertex(239, 153);
vertex(237, 170);
endShape();

popMatrix();
    } // blush
    
    {
        noStroke();
        pushMatrix();
        translate(52,29);
        scale(0.8,1);
    {
        fill(230, 217, 184);
			pushMatrix();
			translate(102, 17);
			scale(0.7, 0.8);
			beginShape();
			vertex(236, 49);
			vertex(232, 71);
			bezierVertex(228, 75, 220, 79, 208, 80);
			bezierVertex(194, 80, 183, 90, 172, 107);
			bezierVertex(173, 113, 181, 124, 194, 135);
			bezierVertex(210, 147, 220, 162, 204, 180);
			bezierVertex(180, 191, 153, 191, 149, 184);
			bezierVertex(151, 173, 160, 164, 168, 159);
			vertex(140, 175);
			vertex(142, 168);
			vertex(152, 161);
			vertex(166, 153);
			bezierVertex(170, 150, 180, 141, 165, 135);
			bezierVertex(152, 127, 152, 123, 148, 117);
			bezierVertex(148, 127, 153, 136, 165, 144);
			bezierVertex(155, 142, 142, 138, 137, 116);
			vertex(140, 98);
			vertex(131, 107);
			vertex(130, 120);
			vertex(126, 127);
			vertex(125, 113);
			vertex(128, 99);
			vertex(141, 80);
			bezierVertex(156, 60, 172, 41, 208, 34);
			bezierVertex(236, 29, 236, 53, 237, 52);
			endShape();
			popMatrix();
		} // lightest hair (left)
		
	{
		    fill(209, 189, 146);
			pushMatrix();
			translate(28, 22);
			scale(1, 0.8);
			beginShape();
			vertex(206, 47);
			bezierVertex(196, 47, 188, 52, 174, 63);
			bezierVertex(162, 79, 164, 98, 170, 117);
			vertex(177, 96);
			vertex(178, 120);
			vertex(178, 133);
			vertex(182, 101);
			vertex(190, 83);
			vertex(206, 75);
			bezierVertex(232, 64, 240, 43, 244, 38);
			bezierVertex(236, 34, 231, 31, 224, 41);
			bezierVertex(215, 43, 204, 45, 206, 44);
			endShape();
			popMatrix();
		} // darker highlights (left)
		
		{
		    fill(179, 152, 93);
			pushMatrix();
			translate(145, 31);
			scale(0.5, 0.6);
			beginShape();
			vertex(206, 47);
			bezierVertex(196, 47, 188, 52, 174, 63);
			bezierVertex(162, 79, 164, 98, 170, 117);
			vertex(177, 96);
			vertex(178, 120);
			vertex(178, 133);
			vertex(182, 101);
			vertex(190, 83);
			vertex(206, 75);
			bezierVertex(232, 64, 240, 43, 244, 38);
			bezierVertex(236, 34, 231, 31, 224, 41);
			bezierVertex(215, 43, 204, 45, 206, 44);
			endShape();
			popMatrix();
		} // darkest highlights (left)
		popMatrix();
    } // bangs
	
	{
        fill(250, 243, 223);
        pushMatrix();
        translate(12,86);
        scale(1,1);
        beginShape();
vertex(187, 188);
vertex(173, 201);
vertex(154, 220);
vertex(152, 224);
bezierVertex(160, 227, 171, 230, 182, 236);
bezierVertex(196, 233, 207, 233, 215, 235);
bezierVertex(227, 172, 208, 182, 226, 168);
bezierVertex(200, 180, 191, 184, 190, 186);
endShape();
        popMatrix();
        
        fill(242, 234, 215);
        pushMatrix();
        translate(35,-22);
        scale(1.5,1);
        rotate(25);
        beginShape();
vertex(211, 266);
vertex(201, 278);
bezierVertex(195, 281, 214, 282, 218, 279);
bezierVertex(223, 277, 224, 277, 233, 281);
bezierVertex(235, 282, 239, 280, 244, 276);
bezierVertex(250, 282, 257, 284, 260, 280);
bezierVertex(266, 276, 266, 284, 276, 285);
bezierVertex(278, 279, 284, 279, 287, 282);
bezierVertex(291, 286, 294, 286, 296, 284);
bezierVertex(294, 280, 305, 282, 305, 286);
vertex(315, 284);
vertex(306, 263);
vertex(292, 263);
vertex(288, 264);
vertex(279, 260);
vertex(270, 260);
vertex(261, 261);
vertex(247, 259);
vertex(234, 256);
vertex(229, 258);
vertex(224, 258);
vertex(215, 258);
vertex(211, 264);
endShape();
        popMatrix();
        
        
        fill(199, 199, 199);
        pushMatrix();
        translate(68,-8);
        scale(0.8,1);
        rotate(16);
        beginShape();
vertex(182, 265);
vertex(189, 265);
vertex(189, 271);
vertex(183, 279);
vertex(183, 267);
vertex(194, 267);
vertex(198, 267);
vertex(198, 273);
vertex(198, 280);
vertex(191, 277);
vertex(202, 268);
vertex(214, 268);
vertex(215, 281);
vertex(209, 280);
vertex(209, 276);
vertex(222, 268);
vertex(231, 279);
vertex(226, 280);
vertex(231, 270);
vertex(244, 276);
vertex(240, 283);
vertex(244, 270);
vertex(253, 270);
vertex(262, 280);
vertex(251, 282);
vertex(263, 271);
endShape();
        popMatrix();
        
         pushMatrix();
        translate(127,5);
        scale(0.8,1);
        rotate(20);
        beginShape();
vertex(182, 265);
vertex(189, 265);
vertex(189, 271);
vertex(183, 279);
vertex(183, 267);
vertex(194, 267);
vertex(198, 267);
vertex(198, 273);
vertex(198, 280);
vertex(191, 277);
vertex(202, 268);
vertex(214, 268);
vertex(215, 281);
vertex(209, 280);
vertex(209, 276);
vertex(222, 268);
vertex(231, 279);
vertex(226, 280);
vertex(231, 270);
vertex(244, 276);
vertex(240, 283);
vertex(244, 270);
vertex(253, 270);
vertex(262, 280);
vertex(251, 282);
vertex(263, 271);
endShape();
        popMatrix();
        
        fill(232, 228, 208);
                pushMatrix();
        translate(26,-4);
        scale(1.5,1);
        rotate(25);
        beginShape();
vertex(211, 266);
vertex(201, 278);
bezierVertex(195, 281, 214, 282, 218, 279);
bezierVertex(223, 277, 224, 277, 233, 281);
bezierVertex(235, 282, 239, 280, 244, 276);
bezierVertex(250, 282, 257, 284, 260, 280);
bezierVertex(266, 276, 266, 284, 276, 285);
bezierVertex(278, 279, 284, 279, 287, 282);
bezierVertex(291, 286, 294, 286, 296, 284);
bezierVertex(294, 280, 305, 282, 305, 286);
vertex(315, 284);
vertex(306, 263);
vertex(292, 263);
vertex(288, 264);
vertex(279, 260);
vertex(270, 260);
vertex(261, 261);
vertex(247, 259);
vertex(234, 256);
vertex(229, 258);
vertex(224, 258);
vertex(215, 258);
vertex(211, 264);
endShape();
        popMatrix();
        
        
        fill(199, 199, 199);
        pushMatrix();
        translate(68,17);
        scale(0.8,1);
        rotate(16);
        beginShape();
vertex(182, 265);
vertex(189, 265);
vertex(189, 271);
vertex(183, 279);
vertex(183, 267);
vertex(194, 267);
vertex(198, 267);
vertex(198, 273);
vertex(198, 280);
vertex(191, 277);
vertex(202, 268);
vertex(214, 268);
vertex(215, 281);
vertex(209, 280);
vertex(209, 276);
vertex(222, 268);
vertex(231, 279);
vertex(226, 280);
vertex(231, 270);
vertex(244, 276);
vertex(240, 283);
vertex(244, 270);
vertex(253, 270);
vertex(262, 280);
vertex(251, 282);
vertex(263, 271);
endShape();
        popMatrix();
        
         pushMatrix();
        translate(148,32);
        scale(0.8,1);
        rotate(20);
        beginShape();
vertex(182, 265);
vertex(189, 265);
vertex(189, 271);
vertex(183, 279);
vertex(183, 267);
vertex(194, 267);
vertex(198, 267);
vertex(198, 273);
vertex(198, 280);
vertex(191, 277);
vertex(202, 268);
vertex(214, 268);
vertex(215, 281);
vertex(209, 280);
vertex(209, 276);
vertex(222, 268);
vertex(231, 279);
vertex(226, 280);
vertex(231, 270);
vertex(244, 276);
vertex(240, 283);
vertex(244, 270);
vertex(253, 270);
vertex(262, 280);
vertex(251, 282);
vertex(263, 271);
endShape();
        popMatrix();
    } // white part of skirt

    {
        fill(184, 92, 112);
        pushMatrix();
        translate(17,52);
        scale(1,1);
        beginShape();
        vertex(200, 208);
        bezierVertex(174, 216, 167, 231, 156, 240);
        bezierVertex(147, 244, 133, 246, 123, 246);
        vertex(118, 245);
        vertex(121, 256);
        vertex(142, 245);
        vertex(160,241);
        vertex(207,206);
        endShape();
        popMatrix();
        
        pushMatrix();
        translate(3,72);
        scale(1,1);
        beginShape();
        vertex(140, 236);
        vertex(127, 241);
        vertex(129, 251);
        vertex(135, 255);
        vertex(137, 257);
        vertex(139, 260);
        vertex(156, 250);
        vertex(150, 246);
        vertex(143, 235);
        endShape();
        popMatrix();
        
        pushMatrix();
        translate(12,82);
        scale(1,1);
        beginShape();
vertex(206, 203);
bezierVertex(198, 215, 205, 234, 207, 255);
bezierVertex(215, 257, 221, 261, 240, 261);
bezierVertex(252, 260, 259, 260, 247, 214);
vertex(229, 188);
vertex(217, 167);
vertex(212, 187);
vertex(208, 200);
endShape();
        popMatrix();
        
                fill(153, 19, 70);
                pushMatrix();
        translate(67,90);
        scale(0.7,1);
        beginShape();
vertex(211, 266);
vertex(201, 278);
bezierVertex(195, 281, 214, 282, 218, 279);
bezierVertex(223, 277, 224, 277, 233, 281);
bezierVertex(235, 282, 239, 280, 244, 276);
bezierVertex(250, 282, 257, 284, 260, 280);
bezierVertex(266, 276, 266, 284, 276, 285);
bezierVertex(278, 279, 284, 279, 287, 282);
bezierVertex(291, 286, 294, 286, 296, 284);
bezierVertex(294, 280, 305, 282, 305, 286);
vertex(315, 284);
vertex(306, 263);
vertex(292, 263);
vertex(288, 264);
vertex(279, 260);
vertex(270, 260);
vertex(261, 261);
vertex(247, 259);
vertex(234, 256);
vertex(229, 258);
vertex(224, 258);
vertex(215, 258);
vertex(211, 264);
endShape();
        popMatrix();
        
        
        fill(122, 16, 16);
                pushMatrix();
        translate(52,91);
        scale(0.9,1);
        beginShape();
vertex(182, 265);
vertex(189, 265);
vertex(189, 271);
vertex(183, 279);
vertex(183, 267);
vertex(194, 267);
vertex(198, 267);
vertex(198, 273);
vertex(198, 280);
vertex(191, 277);
vertex(202, 268);
vertex(214, 268);
vertex(215, 281);
vertex(209, 280);
vertex(209, 276);
vertex(222, 268);
vertex(231, 279);
vertex(226, 280);
vertex(231, 270);
vertex(244, 276);
vertex(240, 283);
vertex(244, 270);
vertex(253, 270);
vertex(262, 280);
vertex(251, 282);
vertex(263, 271);
endShape();
        popMatrix();
        
        fill(166, 58, 74);
        pushMatrix();
        translate(0,77);
        scale(1,1);
        beginShape();
vertex(235, 186);
vertex(246, 234);
vertex(252, 253);
vertex(258, 264);
vertex(276, 268);
bezierVertex(278, 262, 277, 248, 273, 226);
bezierVertex(266, 203, 252, 190, 247, 181);
vertex(235, 177);
vertex(233, 188);
endShape();
        popMatrix();
        
        pushMatrix();
        translate(67,78);
        scale(0.7,1);
        beginShape();
vertex(214, 266);
vertex(202, 278);
bezierVertex(214, 281, 217, 282, 224, 279);
bezierVertex(223, 277, 224, 277, 233, 281);
bezierVertex(235, 282, 239, 280, 244, 276);
bezierVertex(250, 282, 257, 284, 260, 280);
bezierVertex(266, 276, 266, 284, 276, 285);
bezierVertex(278, 279, 284, 279, 287, 282);
bezierVertex(291, 286, 294, 286, 296, 284);
bezierVertex(294, 280, 305, 282, 305, 286);
vertex(315, 284);
vertex(306, 263);
vertex(292, 263);
vertex(288, 264);
vertex(279, 260);
vertex(270, 260);
vertex(261, 261);
vertex(247, 259);
vertex(234, 256);
vertex(229, 258);
vertex(224, 258);
vertex(215, 258);
vertex(215, 264);
endShape();
        popMatrix();
        
        
        
        fill(125, 34, 34);
        pushMatrix();
        translate(-10,122);
        scale(1.0,0.8);
        beginShape();
        vertex(153, 238);
        vertex(165, 249);
        vertex(198, 206);
        vertex(185, 211);
        vertex(175, 216);
        vertex(163, 223);
        vertex(152, 231);
        vertex(152, 235);
        endShape();
        popMatrix();
        
        pushMatrix();
        translate(52,72);
        scale(0.9,1);
        beginShape();
vertex(182, 265);
vertex(189, 265);
vertex(189, 271);
vertex(183, 279);
vertex(183, 267);
vertex(194, 267);
vertex(198, 267);
vertex(198, 273);
vertex(198, 280);
vertex(191, 277);
vertex(202, 268);
vertex(214, 268);
vertex(215, 281);
vertex(209, 280);
vertex(209, 276);
vertex(222, 268);
vertex(231, 279);
vertex(226, 280);
vertex(231, 270);
vertex(244, 276);
vertex(240, 283);
vertex(244, 270);
vertex(253, 270);
vertex(262, 280);
vertex(251, 282);
vertex(263, 271);
endShape();
        popMatrix();
        

    } // red part of skirt
    
    {
        fill(145, 26, 58);
        pushMatrix();
        translate(32,34);
        scale(0.8,1);
        
beginShape();
vertex(106, 224);
vertex(115, 233);
vertex(119, 230);
vertex(119, 227);
bezierVertex(132, 218, 155, 210, 176, 204);
bezierVertex(201, 192, 213, 183, 220, 177);
vertex(234, 168);
vertex(232, 155);
vertex(224, 160);
vertex(217, 165);
bezierVertex(202, 175, 184, 183, 169, 187);
bezierVertex(158, 190, 146, 198, 123, 210);
bezierVertex(112, 218, 105, 223, 105, 223);
endShape();
        popMatrix();
        
        pushMatrix();
        translate(100,34);
        scale(1,1);
        beginShape();
vertex(201, 168);
vertex(223, 229);
vertex(221, 235);
vertex(221, 239);
vertex(226, 238);
vertex(229, 235);
vertex(233, 234);
vertex(241, 235);
vertex(248, 234);
vertex(247, 230);
vertex(238, 226);
vertex(233, 225);
vertex(219, 173);
vertex(220, 170);
vertex(210, 151);
endShape();
        popMatrix();
         
       
        pushMatrix();
translate(8,20);
scale(1.2,1.2);
beginShape();
vertex(168, 202);
bezierVertex(179, 196, 192, 196, 206, 204);
bezierVertex(212, 181, 216, 174, 240, 156);
vertex(235, 141);
vertex(196, 139);
vertex(171, 137);
bezierVertex(175, 147, 179, 168, 169, 200);
endShape();

popMatrix();
    } // top+sleeves
    
    {
        fill(176, 49, 87);
        pushMatrix();
translate(13,103);
rotate(-10);
scale(1,1.2);
beginShape();
vertex(208, 133);
vertex(195, 159);
bezierVertex(203, 159, 208, 168, 208, 171);
bezierVertex(218, 153, 236, 136, 247, 134);
vertex(234, 115);
vertex(223, 119);
vertex(208, 132);
endShape();

popMatrix();
    fill(99, 25, 25);
    pushMatrix();
translate(82,44);
scale(1,1);
beginShape();
vertex(152, 145);
vertex(156, 161);
vertex(158, 171);
vertex(169, 174);
vertex(190, 154);
vertex(172, 143);
vertex(171, 157);
vertex(165, 158);
vertex(167, 144);
vertex(155, 144);
endShape();

popMatrix();

fill(71, 0, 0);
pushMatrix();
translate(84,42);
scale(1,1);
beginShape();
vertex(163, 146);
vertex(161, 169);
vertex(175, 148);
vertex(163, 146);
endShape();

popMatrix();

fill(230, 209, 209);
ellipse(244,221,5,5);
ellipse(240,230,5,5);
ellipse(235,240,5,5);
ellipse(250,224,2,2);
ellipse(256,224,2,2);
ellipse(238,221,2,2);
ellipse(231,220,2,2);
ellipse(246,233,2,2);
ellipse(252,233,2,2);
ellipse(234,230,2,2);
ellipse(229,231,2,2);
ellipse(242,242,2,2);
ellipse(247,243,2,2);
ellipse(228,241,2,2);
ellipse(223,241,2,2);

fill(186, 69, 110);

pushMatrix();
translate(27,58);
scale(0.8,0.8);
beginShape();
vertex(234, 167);
bezierVertex(195, 198, 176, 206, 155, 212);
bezierVertex(139, 222, 125, 233, 113, 245);
vertex(113, 252);
bezierVertex(124, 249, 137, 231, 152, 225);
bezierVertex(158, 222, 176, 213, 195, 204);
vertex(248, 163);
endShape();

popMatrix();


pushMatrix();
translate(99,-33);
scale(0.7,1);
beginShape();
vertex(300, 207);
vertex(324, 263);
vertex(336, 296);
vertex(331, 298);
vertex(324, 280);
vertex(307, 247);
vertex(291, 211);
vertex(290, 200);
endShape();

popMatrix();

    } // details for top
    
    {
    fill(184, 129, 0);
    pushMatrix();
translate(19,41);
scale(1,1);
beginShape();
vertex(236, 148);
vertex(207, 135);
vertex(184, 147);
vertex(179, 152);
vertex(184, 152);
vertex(190, 151);
vertex(201, 149);
vertex(237, 148);
endShape();

popMatrix();

pushMatrix();
translate(62,19);
scale(1,1);
beginShape();
vertex(257, 181);
bezierVertex(280, 182, 321, 172, 331, 166);
vertex(342, 188);
bezierVertex(330, 194, 310, 194, 269, 190);
vertex(255, 182);
endShape();

popMatrix();

fill(0);

pushMatrix();
translate(-54,89);
scale(1.2,1);
rotate(-10);
beginShape();
vertex(356, 157);
bezierVertex(332, 164, 319, 169, 295, 170);
bezierVertex(260, 159, 239, 148, 235, 140);
vertex(228, 135);
vertex(205, 126);
vertex(218, 115);
vertex(234, 120);
vertex(244, 127);
vertex(252, 134);
vertex(246, 124);
vertex(240, 121);
bezierVertex(246, 116, 259, 113, 283, 112);
bezierVertex(278, 118, 276, 123, 280, 127);
vertex(323, 164);
endShape();

popMatrix();

{
    fill(201, 183, 154);
pushMatrix();
translate(150,89);
scale(0.5,0.5);
beginShape();
vertex(222, 177);
bezierVertex(222, 186, 233, 191, 237, 191);
vertex(237, 199);
bezierVertex(243, 195, 248, 190, 255, 189);
bezierVertex(258, 177, 251, 167, 249, 167);
vertex(261, 160);
vertex(249, 161);
bezierVertex(245, 161, 232, 161, 231, 165);
vertex(217, 165);
bezierVertex(220, 170, 226, 175, 221, 177);
endShape();

popMatrix();

    fill(150, 127, 90);
pushMatrix();
translate(199,124);
scale(0.3,0.3);
beginShape();
vertex(222, 177);
bezierVertex(222, 186, 233, 191, 237, 191);
vertex(237, 199);
bezierVertex(243, 195, 248, 190, 255, 189);
bezierVertex(258, 177, 251, 167, 249, 167);
vertex(261, 160);
vertex(249, 161);
bezierVertex(245, 161, 232, 161, 231, 165);
vertex(217, 165);
bezierVertex(220, 170, 226, 175, 221, 177);
endShape();

popMatrix();
} // crest
    } // cape
    
    {
        fill(56, 56, 56);
        
pushMatrix();
translate(-3,82);
scale(1,1.1);
beginShape();
vertex(172, 243);
bezierVertex(168, 250, 164, 264, 162, 275);
vertex(161, 279);
vertex(166, 291);
vertex(171, 298);
vertex(180, 298);
vertex(190, 295);
vertex(194, 293);
vertex(187, 289);
vertex(182, 279);
bezierVertex(188, 264, 201, 254, 202, 247);
vertex(193, 246);
vertex(183, 246);
vertex(176, 244);
endShape();

popMatrix();

pushMatrix();
translate(-7,81);
scale(1,1.2);
beginShape();
vertex(211, 245);
vertex(209, 264);
vertex(207, 284);
vertex(207, 286);
vertex(212, 289);
vertex(221, 291);
vertex(224, 291);
vertex(228, 277);
bezierVertex(233, 266, 246, 259, 251, 249);
vertex(241, 246);
vertex(235, 242);
vertex(229, 242);
vertex(224, 242);
vertex(224, 242);
vertex(220, 242);
vertex(216, 242);
vertex(211, 245);
endShape();

popMatrix();
    } // legs
    
    {
        fill(199, 191, 162);
        pushMatrix();
translate(10,131);
scale(1,1);
beginShape();
vertex(158, 277);
bezierVertex(164, 279, 174, 279, 181, 270);
vertex(185, 280);
bezierVertex(182, 285, 173, 287, 162, 287);
vertex(158, 277);
endShape();
popMatrix();

fill(171, 166, 147);
pushMatrix();
translate(23,139);
scale(0.8,1);
beginShape();
vertex(219, 285);
bezierVertex(229, 289, 245, 286, 249, 286);
vertex(247, 297);
vertex(246, 299);
bezierVertex(244, 302, 234, 302, 221, 299);
vertex(220, 286);
endShape();
popMatrix();


pushMatrix();
translate(25,127);
scale(1,1);
beginShape();
vertex(169, 340);
vertex(180, 346);
vertex(194, 344);
vertex(189, 355);
bezierVertex(178, 355, 170, 349, 167, 345);
vertex(168, 337);
endShape();

popMatrix();


pushMatrix();
translate(38,295);
rotate(5);
scale(1,0.5);
beginShape();
vertex(169, 340);
vertex(180, 346);
vertex(194, 344);
vertex(189, 355);
bezierVertex(178, 355, 170, 349, 167, 345);
vertex(168, 337);
endShape();

popMatrix();

fill(0, 5, 54);
pushMatrix();
translate(19,116);
scale(1,1);
beginShape();
vertex(152, 299);
bezierVertex(164, 303, 173, 298, 177, 294);
vertex(183, 315);
vertex(175, 342);
vertex(150, 300);
endShape();
popMatrix();

fill(47, 53, 105);
pushMatrix();
translate(21,128);
scale(1,1);
beginShape();
vertex(177, 305);
bezierVertex(185, 311, 189, 313, 201, 310);
vertex(196, 343);
bezierVertex(191, 345, 180, 344, 172, 341);
vertex(178, 306);
endShape();
popMatrix();


pushMatrix();
translate(24,133);
scale(1,1);
beginShape();
vertex(169, 340);
vertex(180, 346);
vertex(194, 344);
vertex(189, 351);
bezierVertex(178, 355, 170, 349, 167, 345);
vertex(168, 337);
endShape();

popMatrix();

fill(43, 48, 87);
pushMatrix();
translate(16,143);
scale(1,1);
beginShape();
vertex(175, 339);
bezierVertex(180, 343, 186, 344, 195, 343);
vertex(190, 366);
vertex(172, 372);
vertex(175, 340);
endShape();

popMatrix();

randomSeed(1);
var cluster = function(x,y){
    pushMatrix();
    translate(x,y);
ellipse(random(0, 20), random(0, 20), 2, 2);
	ellipse(random(0, 20), random(0, 20), 2, 3);
	ellipse(random(0, 20), random(0, 20), 3, 2);
	popMatrix();
};

fill(222, 201, 153);
cluster(198,439);
cluster(197,442);
cluster(200,451);
cluster(197,448);
cluster(200,436);
cluster(186,463);
    } // funny socks
    
    {
    fill(0);
    
pushMatrix();
translate(0,146);
scale(1,1);
beginShape();
vertex(218, 315);
bezierVertex(221, 324, 235, 327, 242, 333);
vertex(247, 341);
vertex(246, 348);
vertex(241, 351);
vertex(238, 349);
vertex(232, 369);
vertex(225, 370);
vertex(216, 370);
vertex(215, 365);
vertex(219, 349);
vertex(216, 341);
vertex(212, 338);
vertex(216, 314);
endShape();

popMatrix();


pushMatrix();
translate(11,169);
scale(1,1);
beginShape();
vertex(183, 310);
bezierVertex(170, 317, 163, 322, 166, 343);
bezierVertex(176, 344, 194, 340, 201, 329);
vertex(200, 346);
vertex(195, 349);
bezierVertex(196, 365, 190, 376, 178, 384);
vertex(171, 385);
vertex(161, 382);
vertex(172, 367);
vertex(171, 358);
vertex(167, 341);
vertex(180,341);
endShape();

popMatrix();
    } // boots
    
    {
    fill(224, 199, 159);
    pushMatrix();
translate(167,97);
scale(0.6,0.8);
beginShape();
vertex(260, 230);
bezierVertex(259, 238, 265, 251, 268, 255);
vertex(272, 255);
vertex(268, 243);
vertex(269, 237);
bezierVertex(276, 245, 285, 247, 287, 240);
vertex(299, 236);
vertex(297, 226);
vertex(288, 219);
vertex(283, 214);
vertex(268, 216);
vertex(260, 233);
endShape();

popMatrix();


pushMatrix();
translate(-37,51);
scale(1,1);
beginShape();
vertex(159, 221);
vertex(155, 235);
vertex(157, 237);
vertex(169, 216);
vertex(154, 208);
vertex(142, 215);
bezierVertex(135, 218, 138, 230, 144, 232);
vertex(147, 230);
vertex(143, 224);
vertex(145, 220);
vertex(157, 216);
vertex(160, 221);
endShape();

popMatrix();
    } // hands
    
    
	popMatrix();

};
var Inflicting2 = function(x, y, size, rot) {

pushMatrix();
translate(x, y);
scale(size);
rotate(rot);

stroke(187, 0, 255, 50);
fill(255, 0, 157, 90);
beginShape();
vertex(235,160);
vertex(222,161);
vertex(208,171);
vertex(198,171);
vertex(193,162);
vertex(179,150);
vertex(170,153);
vertex(166,158);
vertex(163,164);
vertex(161,170);
vertex(157,178);
vertex(152,180);
vertex(143,181);
vertex(134,181);
vertex(123,182);
vertex(112,189);
vertex(109,198);
vertex(115,206);
vertex(126,210);
vertex(133,215);
vertex(135,219);
vertex(133,223);
vertex(129,226);
vertex(123,230);
vertex(114,235);
vertex(105,239);
vertex(86,239);
vertex(77,222);
vertex(85,212);
vertex(74,209);
vertex(72,215);
vertex(66,207);
vertex(72,220);
vertex(75,222);
vertex(71,216);
vertex(63,205);
vertex(53,203);
vertex(41,203);
vertex(19,213);
vertex(17,216);
vertex(19,231);
vertex(26,242);
vertex(26,253);
vertex(25,262);
vertex(20,270);
vertex(12,276);
vertex(3,276);
vertex(-3,292);
vertex(0,298);
vertex(-31,268);
vertex(1,296);
vertex(2,303);
vertex(7,270);
vertex(19,265);
vertex(35,254);
vertex(28,235);
vertex(24,214);
vertex(42,210);
vertex(62,217);
vertex(75,229);
vertex(93,234);
vertex(102,232);
vertex(101,228);
vertex(83,227);
vertex(72,214);
vertex(79,204);
vertex(69,199);
vertex(69,219);
vertex(78,240);
vertex(100,244);
vertex(130,222);
vertex(83,221);
vertex(95,217);
vertex(112,217);
vertex(116,216);
vertex(120,206);
vertex(117,189);
vertex(126,187);
vertex(148,190);
vertex(156,187);
vertex(164,180);
vertex(166,170);
vertex(171,164);
vertex(180,167);
vertex(191,163);
vertex(192,152);
vertex(189,164);
vertex(198,169);
vertex(208,172);
vertex(214,162);
vertex(230,154);
vertex(233,161);
vertex(222,168);
vertex(217,159);
vertex(232,155);


stroke(205, 66, 255, 50);
fill(255, 59, 180, 90);
endShape(CLOSE);
beginShape();
vertex(235,160);
vertex(222,161);
vertex(208,171);
vertex(198,171);
vertex(193,162);
vertex(179,150);
vertex(170,153);
vertex(166,158);
vertex(163,164);
vertex(161,170);
vertex(157,178);
vertex(152,180);
vertex(143,181);
vertex(134,181);
vertex(123,182);
vertex(112,189);
vertex(109,198);
vertex(115,206);
vertex(126,210);
vertex(133,215);
vertex(135,219);
vertex(133,223);
vertex(129,226);
vertex(123,230);
vertex(114,235);
vertex(105,239);
vertex(86,239);
vertex(77,222);
vertex(85,212);
vertex(74,209);
vertex(72,215);
vertex(66,207);
vertex(72,220);
vertex(75,222);
vertex(71,216);
vertex(63,205);
vertex(53,203);
vertex(41,203);
vertex(19,213);
vertex(17,216);
vertex(19,231);
vertex(26,242);
vertex(26,253);
vertex(25,262);
vertex(20,270);
vertex(12,276);
vertex(3,276);
vertex(-3,292);
vertex(0,298);
vertex(-31,268);
vertex(1,296);
vertex(2,303);
vertex(7,270);
vertex(19,265);
vertex(35,254);
vertex(28,235);
vertex(24,214);
vertex(42,210);
vertex(62,217);
vertex(75,229);
vertex(93,234);
vertex(102,232);
vertex(101,228);
vertex(83,227);
vertex(72,214);
vertex(79,204);
vertex(69,199);
vertex(69,219);
vertex(78,240);
vertex(100,244);
vertex(130,222);
vertex(83,221);
vertex(95,217);
vertex(112,217);
vertex(116,216);
vertex(120,206);
vertex(117,189);
vertex(126,187);
vertex(148,190);
vertex(156,187);
vertex(164,180);
vertex(166,170);
vertex(171,164);
vertex(180,167);
vertex(191,163);
vertex(192,152);
vertex(189,164);
vertex(198,169);
vertex(208,172);
vertex(214,162);
vertex(230,154);
vertex(233,161);
vertex(222,168);
vertex(217,159);
vertex(232,155);
endShape(CLOSE);


stroke(220, 125, 255, 50);
fill(255, 115, 255, 200);
beginShape();
vertex(220,161);
vertex(225,156);
vertex(237,157);
vertex(232,168);
vertex(221,164);
vertex(219,158);
vertex(221,158);
vertex(226,161);
vertex(235,162);
vertex(228,156);
vertex(224,160);
vertex(224,163);
vertex(219,162);
vertex(214,165);
vertex(211,170);
vertex(206,171);
vertex(199,169);
vertex(194,167);
vertex(193,163);
vertex(192,162);
vertex(190,160);
vertex(187,157);
vertex(183,155);
vertex(180,156);
vertex(181,163);
vertex(184,166);
vertex(182,167);
vertex(185,164);
vertex(187,160);
vertex(188,159);
vertex(190,163);
vertex(194,168);
vertex(200,170);
vertex(209,168);
vertex(210,167);
vertex(214,161);
vertex(218,159);
vertex(222,159);
endShape(CLOSE);







};
var Keefe = function(x, y, size, rot) {

	pushMatrix();
	translate(x, y);
	scale(size);
	rotate(rot);
	noStroke();
	
	{
    
    fill(156, 119, 81);
    pushMatrix();
translate(643,36);
scale(-1.3,1.4);
beginShape();
vertex(154, 139);
bezierVertex(161, 151, 181, 170, 219, 197);
bezierVertex(263, 218, 302, 225, 388, 240);
vertex(391, 134);
bezierVertex(380, 132, 344, 126, 313, 105);
endShape();

popMatrix();
    
    } // cape behind him
	
	{   fill(235, 218, 179);
	    pushMatrix();
translate(35,-67);
scale(1,1);
beginShape();
vertex(129, 246);
bezierVertex(131, 254, 126, 265, 125, 267);
vertex(133, 270);
vertex(153, 266);
vertex(157, 239);
vertex(130, 245);
endShape();

popMatrix();
	    
	    fill(255, 231, 194);
    pushMatrix();
translate(-193,182);
rotate(-40);
scale(1.5,1.5);
beginShape();
vertex(184, 127);
bezierVertex(184, 136, 174, 150, 192, 163);
bezierVertex(207, 159, 212, 157, 218, 140);
vertex(215, 131);
vertex(201, 119);
vertex(184, 125);
endShape();

popMatrix();
	    
	} // face
	
	{
	    fill(235, 206, 134);
	pushMatrix();
translate(81,-248);
scale(1.3,1.4);
rotate(10);
beginShape();
vertex(89, 254);
bezierVertex(97, 246, 101, 239, 117, 238);
vertex(127, 247);
vertex(133, 246);
vertex(130, 253);
vertex(136, 254);
vertex(135, 260);
vertex(142, 262);
vertex(139, 269);
vertex(141, 270);
vertex(136, 284);
vertex(135, 289);
vertex(136, 271);
bezierVertex(133, 263, 129, 256, 123, 254);
vertex(122, 257);
vertex(114, 255);
vertex(118, 259);
vertex(107, 256);
vertex(98, 267);
vertex(86, 284);
vertex(93, 265);
vertex(88, 275);
vertex(84, 258);
vertex(79, 253);
endShape();

popMatrix();


pushMatrix();
translate(50,-176);
scale(0.8,1.2);

beginShape();
fill(207, 177, 128);
vertex(117, 276);
vertex(133, 292);
vertex(117, 286);
vertex(113, 294);
vertex(108, 277);
vertex(97, 272);
vertex(105, 269);
bezierVertex(107, 273, 114, 272, 112, 261);
endShape();

popMatrix();

fill(227, 193, 134);
pushMatrix();
translate(71,-133);
scale(1,1);
beginShape();
vertex(68, 259);
vertex(59, 254);
vertex(72, 255);
vertex(66, 248);
vertex(76, 256);
vertex(80, 244);
vertex(82, 254);
vertex(99, 249);
vertex(91, 257);
endShape();

popMatrix();
pushMatrix();
translate(94,-128);
scale(1,1);
beginShape();
vertex(68, 259);
vertex(59, 254);
vertex(72, 255);
vertex(66, 248);
vertex(76, 256);
vertex(80, 244);
vertex(82, 254);
vertex(99, 249);
vertex(91, 257);
endShape();

popMatrix();
pushMatrix();
translate(86,-123);
scale(0.7,1);
beginShape();
vertex(68, 259);
vertex(59, 254);
vertex(72, 255);
vertex(66, 248);
vertex(76, 256);
vertex(80, 244);
vertex(82, 254);
vertex(99, 249);
vertex(91, 257);
endShape();

popMatrix();
pushMatrix();
translate(123,-142);
scale(0.5,1);
beginShape();
vertex(68, 259);
vertex(59, 254);
vertex(72, 255);
vertex(66, 248);
vertex(76, 256);
vertex(80, 244);
vertex(82, 254);
vertex(99, 249);
vertex(91, 257);
endShape();

popMatrix();
	} // hair
	
	{
	fill(255, 255, 255);
    pushMatrix();
translate(55,45);
scale(0.6,0.8);
beginShape();
vertex(199, 131);
bezierVertex(204, 121, 212, 119, 225, 121);
bezierVertex(225, 130, 221, 133, 215, 136);
vertex(200, 134);
endShape();

popMatrix();

    pushMatrix();
translate(244,14);
rotate(-20);
scale(-0.6,0.8);
beginShape();
vertex(199, 131);
bezierVertex(204, 121, 212, 119, 225, 121);
bezierVertex(225, 130, 221, 133, 215, 136);
vertex(200, 134);
endShape();

popMatrix();
fill(196, 228, 255);
    pushMatrix();
translate(99,69);
scale(0.4,0.6);
beginShape();
vertex(199, 131);
bezierVertex(204, 121, 212, 119, 225, 121);
bezierVertex(225, 130, 221, 133, 215, 136);
vertex(200, 134);
endShape();

popMatrix();

    pushMatrix();
translate(216,50);
rotate(-20);
scale(-0.4,0.6);
beginShape();
vertex(199, 131);
bezierVertex(204, 121, 212, 119, 225, 121);
bezierVertex(225, 130, 221, 133, 215, 136);
vertex(200, 134);
endShape();


popMatrix();
fill(89, 55, 7);
pushMatrix();
rotate(22);
translate(41,-60);
scale(0.8,1);
beginShape();
vertex(210, 123);
bezierVertex(222, 124, 227, 112, 240, 117);
endShape();

popMatrix();


pushMatrix();
translate(264,-74);
scale(-0.8,1);
rotate(30);
beginShape();
vertex(210, 123);
bezierVertex(222, 124, 227, 112, 240, 117);
endShape();

popMatrix();

fill(0);
ellipse(183,144,5,5);
ellipse(163,150,5,5);
	} // eyes
	
	{
        noFill();
    stroke(255, 156, 156, 150);
    pushMatrix();
translate(46,44);
scale(0.6,0.7);
beginShape();
vertex(219, 157);
vertex(221, 168);
vertex(228, 158);
vertex(228, 170);
vertex(235, 157);
vertex(222, 159);
vertex(237, 166);
vertex(246, 154);
vertex(244, 168);
vertex(241, 170);
vertex(230, 156);
vertex(239, 153);
vertex(237, 170);
endShape();

popMatrix();
    pushMatrix();
translate(301,52);
scale(-0.6,0.7);
beginShape();
vertex(219, 157);
vertex(221, 168);
vertex(228, 158);
vertex(228, 170);
vertex(235, 157);
vertex(222, 159);
vertex(237, 166);
vertex(246, 154);
vertex(244, 168);
vertex(241, 170);
vertex(230, 156);
vertex(239, 153);
vertex(237, 170);
endShape();

popMatrix();
noStroke();
    } // blush
	
	{
	fill(0, 30, 71);
	pushMatrix();
translate(21,-1);
rotate(-10);
scale(1.0,0.8);
beginShape();
vertex(189, 112);
bezierVertex(192, 115, 196, 115, 206, 112);
vertex(226, 201);
bezierVertex(233, 224, 230, 231, 228, 239);
vertex(202, 282);
bezierVertex(194, 293, 186, 307, 171, 334);
vertex(145, 422);
bezierVertex(145, 351, 133, 328, 135, 309);
vertex(149, 282);
vertex(163, 270);
vertex(187, 259);
vertex(204, 238);
vertex(210, 223);
vertex(192, 118);
endShape();

popMatrix();

fill(0, 37, 74);
pushMatrix();
translate(53,16);
scale(1.1,0.8);
beginShape();
vertex(133, 238);
bezierVertex(131, 253, 137, 293, 158, 316);
vertex(163, 386);
vertex(82, 404);
vertex(82, 278);
vertex(118, 240);
endShape();

stroke(161, 118, 0);
popMatrix();
fill(36, 77, 117);
pushMatrix();
translate(50,-23);
scale(1,1);
beginShape();
vertex(177, 213);
bezierVertex(178, 237, 183, 275, 178, 330);
vertex(138, 231);
vertex(160, 212);
vertex(182, 210);
endShape();

popMatrix();

noStroke();
fill(252, 252, 252);
pushMatrix();
translate(34,-79);
scale(1,1);
beginShape();
vertex(128, 267);
vertex(126, 279);
bezierVertex(133, 278, 139, 278, 143, 270);
vertex(129, 266);
endShape();

popMatrix();

pushMatrix();
translate(26,-76);
scale(1,1);
beginShape();
vertex(153, 266);
vertex(150, 276);
vertex(169, 268);
vertex(171, 261);
vertex(153, 267);
endShape();

popMatrix();

fill(219, 219, 219);
pushMatrix();
translate(60,-75);
rotate(-20);
scale(0.5,0.6);
beginShape();
vertex(219, 285);
bezierVertex(229, 289, 245, 286, 249, 286);
vertex(247, 297);
vertex(246, 299);
bezierVertex(244, 302, 234, 302, 221, 299);
vertex(220, 286);
endShape();
popMatrix();

fill(10, 47, 82);
pushMatrix();
translate(95,72);
scale(0.5,1);
beginShape();
vertex(162, 161);
vertex(161, 250);
bezierVertex(169, 198, 179, 181, 210, 167);
vertex(203, 141);
vertex(165, 158);
endShape();

popMatrix();


	} // shirt
	
	{
	    stroke(166, 135, 61);

	fill(0);
	pushMatrix();
translate(0,-27);
scale(1,1);
beginShape();
vertex(201, 226);
vertex(133, 297);
vertex(130, 246);
vertex(145, 242);
bezierVertex(143, 230, 131, 217, 118, 215);
bezierVertex(122, 210, 143, 214, 160, 226);
endShape();

popMatrix();


fill(0);
noStroke();
	pushMatrix();
translate(0,-4);
scale(1,1);
beginShape();
vertex(222, 185);
bezierVertex(195, 198, 163, 206, 165, 212);
bezierVertex(173, 215, 187, 228, 197, 215);
bezierVertex(199, 219, 226, 200, 222, 185);
endShape();

popMatrix();
	    fill(166, 135, 61);
	    pushMatrix();
translate(-19,-42);
rotate(-10);
scale(1,1);
beginShape();
vertex(131, 295);
bezierVertex(160, 294, 183, 275, 193, 265);
bezierVertex(206, 260, 212, 263, 214, 265);
bezierVertex(204, 267, 196, 271, 179, 287);
bezierVertex(150, 298, 140, 298, 122, 294);
endShape();

popMatrix();
	} // cape
	
	{
	    fill(214, 175, 133);
	    pushMatrix();
translate(38,-68);
scale(1,1.1);
rotate(-20);
beginShape();
vertex(137, 146);
bezierVertex(132, 136, 130, 159, 135, 164);
bezierVertex(139, 164, 144, 164, 152, 163);
bezierVertex(151, 157, 151, 152, 156, 142);
vertex(153, 130);
vertex(145, 138);
vertex(141, 134);
vertex(131, 140);
endShape();

popMatrix();

fill(156, 132, 87);
pushMatrix();
translate(166,-106);
scale(0.4,1);
beginShape();
vertex(120, 129);
vertex(125, 140);
vertex(130, 140);
vertex(124, 128);
vertex(128, 127);
vertex(132, 140);
vertex(135, 138);
vertex(132, 127);
vertex(137, 127);
vertex(140, 138);
vertex(142, 138);
vertex(141, 126);
vertex(146, 126);
vertex(147, 138);
vertex(153, 137);
vertex(150, 126);
endShape();

popMatrix();

fill(230, 203, 181);
pushMatrix();
translate(99,-35);
scale(0.7,0.6);
beginShape();
vertex(181, 117);
bezierVertex(178, 119, 173, 125, 181, 136);
bezierVertex(185, 130, 189, 125, 190, 108);
vertex(178, 118);
endShape();

popMatrix();

pushMatrix();
translate(107,-97);
scale(0.8,0.8);
beginShape();
vertex(139, 167);
bezierVertex(141, 167, 144, 170, 145, 178);
bezierVertex(138, 180, 134, 174, 137, 168);
endShape();

popMatrix();
	} // hand
	
	{
	var cluster = function(x,y){
    pushMatrix();
    translate(x,y);
ellipse(random(0, 10), random(0, 10), 2, 2);
	ellipse(random(0, 10), random(0, 10), 2, 2);
	ellipse(random(0, 10), random(0, 10), 2, 2);
	popMatrix();
};
fill(189, 139, 0);
cluster(191,218);
cluster(200,226);
cluster(204,237);
cluster(204,253);
cluster(210,266);

fill(0, 25, 94);
rect(175,222,2,120);

fill(61, 91, 133);
ellipse(181,249,5,5);
ellipse(181,263,5,5);
ellipse(181,280,5,5);
ellipse(181,297,5,5);

pushMatrix();
translate(81,15);
scale(0.8,1);
rotate(-10);
beginShape();
vertex(196, 164);
vertex(179, 194);
vertex(191, 185);
vertex(172, 191);
vertex(168, 191);
vertex(159, 204);
vertex(163, 188);
vertex(179, 181);
vertex(194, 164);
endShape();

popMatrix();

fill(10, 50, 84);
pushMatrix();
translate(160,44);
rotate(10);
scale(0.6,0.6);
beginShape();
vertex(177, 213);
bezierVertex(178, 237, 183, 275, 178, 330);
vertex(138, 231);
vertex(160, 212);
vertex(182, 210);
endShape();

popMatrix();
fill(21, 64, 99);
pushMatrix();
translate(140,26);
scale(0.5,0.8);
beginShape();
vertex(177, 213);
bezierVertex(178, 237, 183, 275, 178, 330);
vertex(138, 231);
vertex(160, 212);
vertex(182, 210);
endShape();

popMatrix();

fill(227, 227, 227);
pushMatrix();
translate(37,35);
scale(1,1);
beginShape();
vertex(115, 187);
bezierVertex(120, 181, 124, 180, 129, 183);
bezierVertex(128, 187, 121, 191, 113, 186);
endShape();

popMatrix();

fill(120, 120, 120);
pushMatrix();
translate(23,24);
scale(1,1);
beginShape();
vertex(132, 193);
vertex(140, 201);
vertex(142, 192);
vertex(132, 200);
vertex(131, 192);
endShape();

popMatrix();
	} // details
	
	
	popMatrix();
};
var funny = function() {
	fill(255, 0, 0);
	textSize(200);
	text("X", 139, 200);
};
var Fitz = function(x, y, size, rot) {

	pushMatrix();
	translate(x, y);
	scale(size);
	rotate(rot);
	strokeWeight(1);

	{
		fill(107, 68, 0);
		pushMatrix();
		translate(-196, -291);
		scale(1.5, 1.5);
		beginShape();
		vertex(226, 253);
		bezierVertex(219, 253, 198, 276, 186, 313);
		bezierVertex(189, 336, 199, 361, 224, 379);
		vertex(288, 331);
		vertex(262, 294);
		vertex(239, 254);
		endShape();

		popMatrix();
		fill(196, 120, 43);
		pushMatrix();
		translate(-115, -163);
		scale(1, 1);
		beginShape();
		vertex(253, 255);
		bezierVertex(221, 265, 207, 295, 203, 336);
		bezierVertex(209, 312, 220, 291, 243, 265);
		vertex(256, 257);
		endShape();

		popMatrix();


	} // cape behind him

	{
		fill(87, 45, 0);
		pushMatrix();
		translate(40, -133);
		scale(0.8, 0.8);
		rotate(20);
		beginShape();
		vertex(232, 157);
		vertex(226, 148);
		vertex(238, 143);
		vertex(234, 136);
		vertex(230, 139);
		vertex(232, 135);
		vertex(229, 132);
		vertex(236, 131);
		vertex(238, 119);
		vertex(246, 111);
		bezierVertex(260, 110, 263, 112, 264, 114);
		bezierVertex(254, 114, 252, 115, 249, 119);
		vertex(267, 114);
		vertex(272, 112);
		vertex(262, 119);
		vertex(272, 117);
		vertex(276, 111);
		bezierVertex(279, 107, 288, 105, 288, 111);
		bezierVertex(293, 106, 302, 106, 304, 115);
		vertex(308, 123);
		vertex(314, 116);
		vertex(313, 127);
		bezierVertex(316, 127, 324, 130, 335, 143);
		vertex(334, 181);
		vertex(313, 210);
		vertex(316, 183);
		bezierVertex(319, 159, 313, 141, 298, 141);
		vertex(293, 140);
		vertex(280, 143);
		vertex(245, 150);
		vertex(244, 193);
		vertex(232, 156);
		endShape();

		popMatrix();

		fill(125, 70, 23);
		pushMatrix();
		translate(104, -107);
		scale(0.5, 0.8);
		beginShape();
		vertex(165, 175);
		vertex(171, 165);
		vertex(188, 155);
		vertex(176, 171);
		vertex(181, 179);
		vertex(188, 171);
		vertex(199, 158);
		vertex(211, 159);
		vertex(204, 163);
		vertex(200, 175);
		vertex(207, 169);
		vertex(221, 163);
		vertex(232, 159);
		vertex(220, 172);
		vertex(224, 183);
		vertex(232, 180);
		vertex(234, 189);
		vertex(248, 169);
		vertex(242, 193);
		vertex(252, 187);
		vertex(265, 197);
		vertex(280, 207);
		vertex(260, 201);
		vertex(252, 201);
		vertex(234, 195);
		vertex(212, 188);
		vertex(192, 188);
		vertex(172, 189);
		vertex(156, 198);
		vertex(164, 175);
		endShape();

		popMatrix();
	} // hair

	{
		fill(199, 179, 135);
		pushMatrix();
		translate(63, -137);
		scale(1, 1);
		beginShape();
		vertex(129, 246);
		bezierVertex(131, 254, 126, 265, 125, 267);
		vertex(133, 270);
		vertex(153, 266);
		vertex(157, 239);
		vertex(130, 245);
		endShape();

		popMatrix();

		fill(240, 205, 152);
		pushMatrix();
		translate(-93, -244);
		rotate(12);
		scale(1.8, 1.8);
		beginShape();
		vertex(184, 127);
		bezierVertex(184, 136, 175, 138, 192, 163);
		bezierVertex(207, 159, 212, 157, 218, 140);
		vertex(215, 131);
		vertex(201, 119);
		vertex(184, 125);
		endShape();

		popMatrix();
	} // face

	{

		pushMatrix();
		translate(96, -129);
		rotate(21);
		fill(255, 255, 255);
		pushMatrix();
		translate(56, 45);
		scale(0.6, 0.8);
		beginShape();
		vertex(199, 131);
		bezierVertex(204, 121, 212, 119, 225, 121);
		bezierVertex(225, 130, 221, 133, 215, 136);
		vertex(200, 134);
		endShape();

		popMatrix();

		pushMatrix();
		translate(240, 14);
		rotate(-20);
		scale(-0.6, 0.8);
		beginShape();
		vertex(199, 131);
		bezierVertex(204, 121, 212, 119, 225, 121);
		bezierVertex(225, 130, 221, 133, 215, 136);
		vertex(200, 134);
		endShape();

		popMatrix();
		fill(87, 207, 187);
		pushMatrix();
		translate(98, 70);
		scale(0.4, 0.6);
		beginShape();
		vertex(199, 131);
		bezierVertex(204, 121, 212, 119, 225, 121);
		bezierVertex(225, 130, 221, 133, 215, 136);
		vertex(200, 134);
		endShape();

		popMatrix();

		pushMatrix();
		translate(209, 53);
		rotate(-20);
		scale(-0.4, 0.6);
		beginShape();
		vertex(199, 131);
		bezierVertex(204, 121, 212, 119, 225, 121);
		bezierVertex(225, 130, 221, 133, 215, 136);
		vertex(200, 134);
		endShape();


		popMatrix();
		fill(89, 55, 7);
		pushMatrix();
		rotate(-16);
		translate(-41, 60);
		scale(0.8, 1);
		beginShape();
		vertex(210, 123);
		bezierVertex(222, 124, 227, 112, 240, 117);
		endShape();

		popMatrix();


		pushMatrix();
		translate(304, -31);
		scale(-0.8, 1);
		rotate(15);
		beginShape();
		vertex(210, 123);
		bezierVertex(222, 124, 227, 112, 240, 117);
		endShape();

		popMatrix();

		fill(0);
		ellipse(183, 147, 5, 5);
		ellipse(156, 153, 5, 5);
		popMatrix();

	} // teal is my least favorite color because of fitz >:(

	{
		noFill();
		stroke(212, 111, 111, 150);
		pushMatrix();
		translate(45, -26);
		scale(0.6, 0.7);
		beginShape();
		vertex(219, 157);
		vertex(221, 168);
		vertex(228, 158);
		vertex(228, 170);
		vertex(235, 157);
		vertex(222, 159);
		vertex(237, 166);
		vertex(246, 154);
		vertex(244, 168);
		vertex(241, 170);
		vertex(230, 156);
		vertex(239, 153);
		vertex(237, 170);
		endShape();

		popMatrix();
		pushMatrix();
		translate(360, -24);
		scale(-0.6, 0.7);
		beginShape();
		vertex(219, 157);
		vertex(221, 168);
		vertex(228, 158);
		vertex(228, 170);
		vertex(235, 157);
		vertex(222, 159);
		vertex(237, 166);
		vertex(246, 154);
		vertex(244, 168);
		vertex(241, 170);
		vertex(230, 156);
		vertex(239, 153);
		vertex(237, 170);
		endShape();

		popMatrix();
		noStroke();

	} // blush

	{
		stroke(189, 153, 61);
		fill(219, 186, 143);
		pushMatrix();
		translate(-54, -147);
		scale(0.8, 0.8);
		beginShape();
		vertex(226, 193);
		vertex(247, 175);
		vertex(248, 163);
		vertex(258, 153);
		vertex(257, 169);
		vertex(264, 185);
		vertex(269, 187);
		vertex(261, 169);
		vertex(269, 172);
		vertex(286, 166);
		vertex(284, 179);
		vertex(267, 184);
		vertex(256, 194);
		vertex(232, 205);
		endShape();

		popMatrix();
		noStroke();

	} // hand (hmm)

	{
		fill(0, 52, 69);
		pushMatrix();
		translate(-148, -218);
		scale(1.1, 1.2);
		beginShape();
		vertex(262, 190);
		vertex(269, 194);
		vertex(255, 207);
		bezierVertex(240, 229, 236, 224, 263, 258);
		vertex(354, 458);
		vertex(183, 463);
		bezierVertex(244, 391, 234, 335, 257, 301);
		vertex(281, 377);
		bezierVertex(239, 252, 236, 261, 220, 235);
		bezierVertex(231, 191, 251, 182, 255, 181);
		endShape();

		popMatrix();

		stroke(161, 113, 45);
		pushMatrix();
		translate(-51, -78);
		scale(1, 1);
		beginShape();
		vertex(228, 193);
		vertex(249, 194);
		vertex(247, 215);
		vertex(230, 206);
		vertex(226, 195);
		endShape();

		popMatrix();

		pushMatrix();
		translate(-28, -70);
		scale(1, 1);
		beginShape();
		vertex(230, 193);
		vertex(227, 213);
		vertex(238, 217);
		vertex(250, 196);
		vertex(237, 193);
		vertex(231, 192);
		endShape();

		popMatrix();

		fill(0);
		pushMatrix();
		translate(-15, -95);
		scale(1, 1);
		beginShape();
		vertex(231, 224);
		vertex(240, 224);
		vertex(250, 217);
		vertex(257, 225);
		vertex(236, 247);
		vertex(226, 242);
		vertex(232, 225);
		endShape();

		popMatrix();

		noStroke();

		fill(255, 255, 255);
		pushMatrix();
		translate(-84, -203);
		scale(1, 1);
		beginShape();
		vertex(211, 199);
		vertex(219, 195);
		bezierVertex(226, 197, 236, 209, 234, 219);
		vertex(226, 223);
		bezierVertex(224, 215, 216, 207, 208, 201);
		endShape();

		popMatrix();

		fill(10, 69, 87);

		pushMatrix();
		translate(-187, -72);
		rotate(-20);
		scale(1, 1);
		beginShape();
		vertex(219, 235);
		vertex(218, 217);
		vertex(236, 199);
		vertex(248, 191);
		vertex(247, 195);
		vertex(257, 193);
		vertex(273, 199);
		vertex(248, 211);
		vertex(240, 209);
		vertex(248, 219);
		vertex(234, 217);
		vertex(244, 230);
		vertex(226, 230);
		vertex(227, 276);
		endShape();

		popMatrix();
	} // shirt

	{
		fill(0);
		pushMatrix();
		translate(33, -180);
		rotate(10);
		scale(1, 1.3);
		beginShape();
		vertex(180, 205);
		bezierVertex(187, 242, 230, 299, 300, 361);
		vertex(327, 361);
		vertex(313, 237);
		vertex(211, 213);
		vertex(200, 211);
		vertex(196, 189);
		vertex(180, 188);
		vertex(180, 206);
		endShape();
		popMatrix();

		fill(232, 232, 232);
		pushMatrix();
		translate(49, -103);
		rotate(-4);
		scale(0.5, 1.2);
		beginShape();
		vertex(205, 204);
		bezierVertex(209, 243, 259, 291, 304, 335);
		bezierVertex(277, 292, 195, 234, 212, 184);
		endShape();

		popMatrix();

		fill(171, 111, 0);
		pushMatrix();
		translate(240, 430);
		rotate(-50);
		scale(1, -1);
		beginShape();
		vertex(188, 253);
		bezierVertex(203, 263, 200, 285, 207, 292);
		bezierVertex(218, 278, 203, 259, 184, 249);
		endShape();

		popMatrix();
	} // cape

	{
		fill(0, 37, 59);
		pushMatrix();
		translate(-80, -37);
		scale(1, 1);
		beginShape();
		vertex(252, 200);
		bezierVertex(242, 248, 197, 309, 142, 355);
		vertex(315, 353);
		bezierVertex(294, 339, 278, 313, 252, 206);
		endShape();

		popMatrix();
		var cluster = function(x, y) {
			pushMatrix();
			translate(x, y);
			ellipse(random(0, 10), random(0, 20), 5, 5);
			ellipse(random(0, 20), random(0, 10), 5, 5);
			ellipse(random(0, 10), random(0, 20), 5, 5);
			popMatrix();
		};
		fill(189, 139, 0);
		cluster(154, 157);
		cluster(155, 172);
		cluster(150, 195);
		cluster(133, 211);
		cluster(118, 237);

		noFill();
		stroke(168, 126, 64);
		strokeWeight(2);

		// lol look at this XDDDD
		pushMatrix();
		translate(85, -84);
		scale(0.5, 1);
		rotate(20);
		beginShape();
		vertex(243, 153);
		bezierVertex(249, 159, 229, 170, 236, 158);
		bezierVertex(245, 168, 245, 188, 227, 193);
		bezierVertex(226, 192, 240, 182, 244, 183);
		bezierVertex(241, 196, 219, 201, 217, 199);
		bezierVertex(222, 176, 240, 173, 238, 183);
		bezierVertex(224, 191, 219, 191, 213, 202);
		bezierVertex(213, 215, 206, 235, 204, 236);
		bezierVertex(210, 226, 218, 224, 215, 244);
		bezierVertex(200, 259, 191, 263, 209, 238);
		bezierVertex(224, 232, 222, 223, 209, 219);
		bezierVertex(206, 214, 222, 210, 224, 210);
		bezierVertex(216, 217, 201, 227, 191, 237);
		bezierVertex(197, 250, 203, 258, 197, 271);
		bezierVertex(181, 273, 182, 270, 201, 265);
		bezierVertex(209, 286, 200, 296, 185, 306);
		bezierVertex(165, 312, 174, 300, 182, 309);
		bezierVertex(181, 327, 172, 339, 150, 342);
		bezierVertex(160, 322, 192, 305, 193, 296);
		bezierVertex(184, 289, 192, 285, 189, 313);
		bezierVertex(167, 325, 166, 351, 166, 363);
		bezierVertex(157, 363, 149, 365, 153, 351);
		bezierVertex(175, 340, 182, 326, 187, 298);
		bezierVertex(192, 271, 196, 284, 192, 289);
		endShape();

		popMatrix();

		strokeWeight(1.4);
		pushMatrix();
		translate(-16, -74);
		scale(0.7, 1);
		beginShape();
		vertex(256, 245);
		bezierVertex(251, 267, 239, 261, 262, 259);
		bezierVertex(274, 295, 245, 306, 239, 294);
		bezierVertex(273, 342, 245, 346, 246, 323);
		bezierVertex(294, 341, 272, 348, 239, 300);
		bezierVertex(261, 289, 285, 307, 260, 317);
		bezierVertex(253, 306, 244, 338, 207, 361);
		bezierVertex(201, 386, 254, 375, 236, 342);
		bezierVertex(236, 360, 298, 392, 269, 395);
		bezierVertex(255, 356, 293, 354, 299, 375);
		bezierVertex(271, 386, 245, 365, 248, 332);
		bezierVertex(252, 297, 227, 298, 234, 341);
		bezierVertex(211, 390, 193, 385, 237, 365);
		bezierVertex(269, 372, 276, 354, 243, 345);
		bezierVertex(230, 318, 240, 304, 254, 285);
		bezierVertex(252, 240, 287, 267, 301, 299);
		bezierVertex(284, 316, 246, 289, 259, 281);
		bezierVertex(286, 315, 286, 344, 262, 350);
		bezierVertex(283, 328, 307, 351, 271, 363);
		bezierVertex(254, 363, 241, 370, 201, 378);
		bezierVertex(181, 366, 205, 329, 226, 343);
		bezierVertex(222, 352, 225, 312, 247, 300);
		bezierVertex(238, 290, 249, 271, 256, 300);
		bezierVertex(219, 340, 196, 368, 187, 371);
		bezierVertex(211, 380, 229, 374, 252, 371);
		bezierVertex(250, 380, 238, 354, 285, 373);
		bezierVertex(204, 370, 269, 334, 282, 363);
		bezierVertex(282, 347, 290, 335, 296, 329);
		bezierVertex(276, 305, 304, 337, 280, 342);
		bezierVertex(282, 322, 290, 318, 279, 288);
		bezierVertex(265, 259, 247, 249, 284, 301);
		bezierVertex(309, 315, 284, 345, 228, 324);
		bezierVertex(233, 292, 238, 285, 303, 303);
		bezierVertex(332, 353, 334, 369, 298, 364);
		bezierVertex(298, 351, 311, 351, 310, 368);
		bezierVertex(309, 382, 289, 380, 287, 340);
		bezierVertex(326, 346, 325, 367, 292, 389);
		bezierVertex(291, 380, 311, 367, 304, 328);
		bezierVertex(288, 323, 303, 323, 292, 344);
		endShape();

		popMatrix();

		strokeWeight(3);
		pushMatrix();
		translate(-47, -135);
		scale(0.7, 0.8);
		beginShape();
		vertex(244, 173);
		bezierVertex(248, 173, 252, 181, 248, 187);
		bezierVertex(241, 189, 239, 189, 238, 184);
		bezierVertex(244, 181, 256, 180, 259, 184);
		bezierVertex(260, 201, 247, 202, 250, 195);
		bezierVertex(262, 193, 258, 194, 252, 195);
		bezierVertex(229, 172, 241, 171, 245, 171);
		bezierVertex(240, 179, 233, 180, 230, 182);
		bezierVertex(244, 190, 255, 193, 260, 189);
		bezierVertex(259, 186, 245, 186, 252, 196);
		bezierVertex(265, 201, 273, 202, 268, 194);
		endShape();

		popMatrix();
		strokeWeight(1);
	} // details

	if (ilikefitz === false) {
		funny();
	} // funny
	popMatrix();
};
var Text = function() {
pushMatrix();
textSize(49);



textSize(49);
var lines = "KEEPER\nLOST\nCITIES"; 
var f = createFont("serif");
textFont(f);
fill(0, 0, 0, 150);
textLeading(42);
text(lines, 12, 53); 

textSize(12);
var lines = " OF\nTHE"; 
var f = createFont("serif");
textFont(f);
fill(0, 0, 0, 150);
textLeading(10);
text(lines, 45, 74); 




textSize(12);
var lines = " OF\nTHE"; 
var f = createFont("serif");
textFont(f);
fill(228, 237, 240);
textLeading(10);
text(lines, 45, 74); 

textSize(49);
var lines = "KEEPER\nLOST\nCITIES"; 
var f = createFont("serif");
textFont(f);
fill(228, 237, 240);
textLeading(42);
text(lines, 9, 50); 


textSize(48);
var lines = "LEGACY"; 
var f = createFont("serif");
textFont(f);
fill(0, 0, 0, 150);
textLeading(42);
text(lines, 11, 177); 

textSize(48);
var lines = "LEGACY"; 
var f = createFont("serif");
textFont(f);
fill(240, 207, 183);
textLeading(42);
text(lines, 9, 175); 

popMatrix();


};

draw = function() {
background(255, 255, 255);
Sky(0, 0, 1.0, 0);
Towers(0, 0, 1.0, 0);
BigBen(0, 0, 1.0, 0);
Keefe(-100, 254, 1.00, 8);
Inflicting1(4, -2, 1.1, 0);
Sophie(260, 279, 0.81, 0);
Inflicting2(0, 0, 1, 0);
Fitz(161, 329, 0.85, 0);
Text(0, 0, 0.85, 0);

     enableContextMenu(); // oh my goodness it actually works! try right click   
     
     
     if (keyCode === UP) {
var thumbnail = get();
background(255);
image(thumbnail, 70, 0, 260, 600);
}
};
}