var flame = function(x, y, r, s){
translate(x,y);
rotate(r);
scale(s);
noStroke();
pushMatrix();

fill(214, 180, 94);
ellipse(292,174,303,311);

fill(245, 245, 245);
beginShape();
vertex(246, 316);
vertex(236, 312);
vertex(219, 300);
vertex(200, 277);
vertex(188, 254);
vertex(180, 232);
vertex(178, 205);
vertex(186, 178);
vertex(191, 169);
vertex(193, 166);
vertex(195, 171);
vertex(197, 177);
vertex(201, 186);
vertex(210, 197);
vertex(222, 206);
vertex(237, 215);
vertex(240, 215);
vertex(234, 197);
vertex(230, 180);
vertex(225, 150);
vertex(232, 114);
vertex(243, 87);
vertex(263, 61);
vertex(282, 41);
vertex(296, 32);
vertex(301, 30);
vertex(301, 35);
vertex(299, 48);
vertex(299, 57);
vertex(302, 69);
vertex(315, 95);
vertex(328, 110);
vertex(341, 121);
vertex(356, 131);
vertex(372, 146);
vertex(386, 164);
vertex(395, 193);
vertex(393, 216);
vertex(390, 231);
vertex(377, 247);
vertex(368, 257);
vertex(368, 264);
vertex(396, 250);
vertex(404, 242);
vertex(411, 240);
vertex(399, 265);
vertex(393, 276);
vertex(374, 297);
vertex(351, 313);
vertex(343, 320);
vertex(308, 333);
vertex(264, 326);
vertex(246, 317);
endShape();

fill(214, 180, 94);
beginShape();
vertex(264, 282);
vertex(289, 281);
vertex(296, 284);
vertex(308, 280);
vertex(324, 283);
vertex(325, 288);
vertex(313, 295);
vertex(288, 299);
vertex(275, 295);
vertex(267, 285);
endShape();

popMatrix();
};
var hoops = function(x, y, r, s){
translate(x,y);
rotate(r);
scale(s);
noStroke();
pushMatrix();
strokeWeight(4);
noFill();

stroke(255, 208, 0);
ellipse(212,406,60,60);

stroke(0, 132, 255);
ellipse(178,374,60,60);

stroke(0, 0, 0);
ellipse(247,373,60,60);

stroke(54, 232, 80);
ellipse(279,406,60,60);

stroke(255, 20, 20);
ellipse(317,375,60,60);

fill(0, 0, 0);
popMatrix();
};

{

  background(255, 255, 255);

        noStroke();

        for (var i = 0; i < 577; i += 15) {

            fill(255, 255, 255, 3);
            ellipse(476, 122, i * 0.9, i * 0.9);

            fill(209, 209, 209, 3);
            ellipse(163, 63, i * 0.9, i * 0.9);

            fill(212, 212, 212, 3);
            ellipse(476, 367, i * 0.9, i * 0.9);

            fill(255, 255, 255, 3);
            ellipse(147, 298, i * 0.9, i * 0.9);

            fill(252, 252, 252, 3);
            ellipse(76, 321, i * 0.9, i * 0.9);

            fill(255, 255, 255, 3);
            ellipse(216, 530, i * 0.9, i * 0.9);

        }

        noFill();

        strokeWeight(8);
        stroke(255, 255, 255, 10);

        for (var i = 0; i < 798; i += 56) {

            ellipse(196, 181, i * 0.9, i * 0.9);

            strokeWeight(5);

            ellipse(330, 532, i * 0.5, i * 0.5);

            strokeWeight(6);

            ellipse(604, 299, i * 0.7, i * 0.7);

        }
}//Background
    
   flame(-5,0,0.1,0.7);
hoops(-7,14,0,1.2);
var f = createFont("monospace");
textFont(f);
textSize(39);
text("Paris  2O24",107,310);