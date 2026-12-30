//cs/pro/5733417664643072
/**
    
    Spark Studios Credits:
    * Chickenfarmer2009 ~ Day changing
    * katite ~ Flamingo and python
    * Ace Rogers ~ Salmon and rain
    * RedRaven9 ~ mountains and monkey
    * Cookie ~ Parrot, nest, ground, tree, sun and moon
    * Falling Dragon ~ Chameleon
    
**/



/** Chickenfarmer2009 **/
var time = 0;
var tran = 1;

var moonY = 800;
var sunY = 200;

var sunGo = 'no';

var ch = [];

var colors = [color(0, 200, 255), color(0, 98, 255), color(255, 0, 251), color(255, 157, 0), color(0, 0, 0), color(3, 1, 23)];

var start = colors[0];
var end = colors[1];
var sky = function () {
    
    noStroke();
    rectMode(CORNER);
    for(var i = 0; i < height; i ++){
        var lep = lerpColor(start, end, i / height);
        fill(lep);
        rect(0, i, width, 1);
    }
    
    if(tran < 1){
        tran += 0.005;
        start = lerpColor(ch[0], ch[1], tran);
        end = lerpColor(ch[2], ch[3], tran);
    }
    
    if(time > 499 && time < 501){
        tran = 0;
        ch = [colors[0], colors[2], colors[1], colors[3]];
        sunGo = 'down';
    }
    
    if(time === 750){
        tran = 0;
        ch = [colors[2], colors[4], colors[3], colors[5]];
    }
    
    if(time === 1250){
        tran = 0;
        ch = [colors[4], colors[2], colors[5], colors[3]];
        sunGo = 'up';
    }
    
    if(time === 1500){
        tran = 0;
        ch = [colors[2], colors[0], colors[3], colors[1]];
    }
    
    if(time > 2000){
        time = 0;
    }
    
    fill(255, 208, 0);
    //sun rays
    fill(255, 217, 0, 150);
    ellipse(200, sunY, 185, 185);
    fill(255, 217, 0, 100);
    ellipse(200, sunY, 210, 210);
    fill(255, 217, 0, 50);
    ellipse(200, sunY, 236, 236);
    //sun
    fill(255, 200, 0);
    ellipse(190, sunY, 147, 158);
    fill(255, 208, 0);
    ellipse(193, sunY, 145, 160);
    fill(255, 217, 0);
    ellipse(204, sunY, 155, 160);
    
    //moon
    fill(255, 255, 255);
    ellipse(205, moonY, 130, 140);
    //shading
    fill(255, 255, 255, 200);
    ellipse(200, moonY, 140, 140);
    //rays
    fill(255, 255, 255, 75);
    ellipse(200, moonY, 165, 165);
    fill(255, 255, 255, 50);
    ellipse(200, moonY, 190, 190);
    //craters
    fill(161, 160, 158);
    ellipse(156, moonY + 14, 23, 24);
    ellipse(223, moonY - 35, 36, 26);
    ellipse(218, moonY + 48, 23, 32);
    ellipse(169, moonY + 43, 15, 15);
    ellipse(206, moonY + 2, 30, 23);
    ellipse(253, moonY + 16, 24, 34);
    ellipse(170, moonY - 29, 20, 15);

    fill(204, 200, 194);
    ellipse(157, moonY + 14, 21, 24);
    ellipse(225, moonY - 35, 34, 24);
    ellipse(219, moonY + 48, 21, 32);
    ellipse(170, moonY + 43, 13, 15);
    ellipse(208, moonY + 2, 30, 23);
    ellipse(255, moonY + 16, 24, 34);
    ellipse(172, moonY - 29, 20, 15);
    
    
    
    if(sunGo === 'up' && sunY > 200){
        sunY -= 1;
        moonY += 1;
    }
    if(sunGo === 'down' && sunY < 800){
        sunY += 1;
        moonY -= 1;
    }
    
    
    time ++; 
    
};

/** Ace Rogers **/
function Salmon (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        noStroke();
        
        // Body
        fill(227, 25, 45);
        beginShape();
        vertex(-4, -31);
        bezierVertex(17, -17, 22, 0, 1, 35);
        bezierVertex(3, 11, 1, 0, -19, -11);
        bezierVertex(-8, -20, -8, -23, -4, -31);
        endShape();
        
        // Belly
        fill(232, 219, 162);
        beginShape();
        vertex(-16, -14);
        bezierVertex(7, -10, 8, 33, 1, 35);
        bezierVertex(3, 11, 1, 0, -19, -11);
        endShape();
        
        // Head
        fill(55, 148, 53);
        beginShape();
        vertex(-4, -31);
        bezierVertex(-8, -35, -24, -39, -37, -25);
        bezierVertex(-8, -19, -24, -13, -34, -18);
        vertex(-36, -21);
        bezierVertex(-42, -14, -24, -12, -19, -11);
        bezierVertex(-8, -20, -8, -23, -4, -31);
        endShape();
        
        // Tail
        beginShape();
        vertex(8, 22);
        bezierVertex(1, 42, 14, 29, 2, 51);
        bezierVertex(-1, 49, 6, 32, -13, 46);
        bezierVertex(-8, 27, 0, 36, 1, 23);
        endShape();
        
        // Fin
        beginShape();
        vertex(-3, -9);
        bezierVertex(-7, -4, -10, 2, -8, 9);
        bezierVertex(-7, 13, -6, 2, 2, -2);
        bezierVertex(0, -6, 1, -6, -3, -9);
        endShape();
        
        // Back fin
        beginShape();
        vertex(12, -12);
        bezierVertex(20, -11, 22, -10, 27, -6);
        bezierVertex(33, -1, 17, -9, 14, -1);
        bezierVertex(13, -5, 13, -3, 12, -12);
        endShape();
        
        // Eye white
        fill(255);
        ellipse(-16, -27, 7, 7);
        
        // Eye color (yellow)
        fill(255, 255, 0);
        ellipse(-17, -28, 4, 4);
        
        // Eye pupil (black)
        fill(60);
        ellipse(-17, -28, 2, 2);
        
        fill(255, 0, 0);
        ellipse(0, 0, 5, 5);
        
    popMatrix();
}

var Rain = (function () {
    /** Made by Ace Rogers (@AmericanGuard) **/
    function Rain () {
        
        // For the positioning
        this.x = random(0, 400);
        this.y = random(0, -600);
        
        // For the speed
        this.speed = 10;
        
    }
    Rain.prototype = {
        display: function () {
            // The rain drop
            stroke(0, 255, 255, 100);
            strokeWeight(1);
            line(this.x, this.y - 10, this.x, this.y + 10);
        },
        fall: function () {
            // Makes them fall at an angle
            this.y += this.speed;
        },
        reset: function () {
            // Resets the rain drops if it falls below the canvas
            if (this.y >= height + 50) {
                
                // Resets the positions
                this.x = random(0, 400);
                this.y = random(0, -600);
                
            }
        },
        run: function () {
            // Runs everything together
            this.display();
            this.fall();
            this.reset();
        }
    };
    return Rain;
})();
var rain = []; // Stores the rain
for (var i = 0; i < 500; i++) {
    rain.push(new Rain());
} // Creates the rain

/** Falling Dragon **/
var camo = random(20, 160);
var chameleon = function (x, y, r, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        rotate(r);
        
        // {
        beginShape();
        fill(27, camo, 0);
        vertex(346, 87);
        vertex(328, 76);
        vertex(298, 68);
        vertex(252, 64);
        vertex(213, 71);
        vertex(173, 86);
        vertex(125, 112);
        vertex(84, 149);
        vertex(65, 171);
        vertex(42, 220);
        vertex(28, 260);
        vertex(26, 312);
        vertex(40, 368);
        vertex(72, 411);
        vertex(100, 430);
        vertex(132, 433);
        vertex(167, 411);
        vertex(180, 391);
        vertex(183, 373);
        vertex(182, 356);
        vertex(172, 342);
        vertex(160, 331);
        vertex(152, 325);
        vertex(130, 326);
        vertex(114, 327);
        vertex(105, 338);
        vertex(103, 349);
        vertex(105, 364);
        vertex(113, 377);
        vertex(121, 384);
        vertex(133, 384);
        vertex(140, 372);
        vertex(142, 360);
        vertex(141, 354);
        vertex(133, 351);
        vertex(128, 351);
        endShape();
        
        beginShape();
        vertex(346, 87);
        vertex(352, 92);
        vertex(353, 64);
        vertex(356, 45);
        vertex(371, 29);
        vertex(385, 26);
        vertex(406, 32);
        vertex(422, 41);
        vertex(438, 47);
        vertex(454, 52);
        vertex(478, 63);
        vertex(502, 77);
        vertex(536, 109);
        vertex(568, 145);
        vertex(587, 178);
        vertex(584, 204);
        vertex(554, 235);
        vertex(518, 258);
        vertex(475, 273);
        vertex(431, 273);
        vertex(403, 267);
        vertex(398, 273);
        vertex(422, 296);
        vertex(442, 303);
        vertex(455, 311);
        vertex(459, 316);
        vertex(453, 324);
        vertex(435, 319);
        vertex(417, 317);
        vertex(391, 335);
        vertex(388, 328);
        vertex(391, 315);
        vertex(358, 292);
        vertex(351, 298);
        vertex(323, 302);
        vertex(286, 303);
        vertex(245, 293);
        vertex(230, 290);
        vertex(235, 297);
        vertex(253, 303);
        vertex(271, 320);
        vertex(268, 325);
        vertex(263, 328);
        vertex(237, 324);
        vertex(228, 324);
        vertex(219, 325);
        vertex(193, 345);
        vertex(191, 345);
        vertex(188, 344);
        vertex(187, 331);
        vertex(195, 317);
        vertex(194, 311);
        vertex(181, 305);
        vertex(174, 300);
        vertex(153, 306);
        vertex(132, 326);
        endShape();
        // } Body Outline
        
        // {
        fill(46, 171, 0);
        ellipse(466,157,100,100);
        fill(0, 0, 0);
        ellipse(466,157,20,20);
        // } Eyes
        
    popMatrix();
};

/** RedRaven9 **/
var Mountains = function(x, y, size, rot) {

pushMatrix();
translate(x, y);
scale(size);
rotate(rot);


{
strokeWeight(2);

//1
{
stroke(163, 163, 163);
fill(194, 194, 194);
beginShape();
vertex(182, 374);
vertex(228, 188);
vertex(245, 159);
vertex(279, 174);
vertex(332, 170);
vertex(360, 146);
vertex(393, 216);
endShape();  



stroke(230, 230, 230);
fill(255, 255, 255);
beginShape();
vertex(221, 214);
vertex(228, 188);
vertex(245, 159);
vertex(279, 174);
vertex(332, 170);
vertex(360, 146);
vertex(400, 172);
vertex(398, 200);
vertex(348, 207);
vertex(318, 200);
vertex(286, 207);
vertex(255, 200);
vertex(221, 214);
endShape();  
}

//2
{
    
stroke(163, 163, 163);
fill(194, 194, 194);
beginShape();
vertex(165, 374);
vertex(167, 300);
vertex(200, 243);
vertex(261, 216);
vertex(319, 167);
vertex(366, 182);
vertex(387, 238);
vertex(400, 196);
vertex(400, 374);
vertex(165, 374);
endShape();


stroke(235, 235, 235);
fill(255, 255, 255); 
beginShape();
vertex(200, 270);
vertex(186, 267);
vertex(200, 243);
vertex(261, 216);
vertex(319, 167);
vertex(366, 182);
vertex(323, 227);
vertex(259, 258);
vertex(229, 252);
vertex(200, 270);
endShape();
}

//3
{
    
stroke(163, 163, 163);
fill(194, 194, 194);
beginShape();
vertex(195, 374);
vertex(238, 281);
vertex(269, 259);
vertex(278, 230);
vertex(351, 164);
vertex(366, 154);
vertex(396, 193);
vertex(400, 196);
vertex(400, 374);
vertex(195, 374);
endShape();

stroke(242, 242, 242);
fill(255, 255, 255); 
beginShape();
vertex(328, 237);
vertex(306, 226);
vertex(280, 239);
vertex(278, 230);
vertex(351, 164);
vertex(366, 154);
vertex(400, 193);
vertex(400, 196);
vertex(400, 235);
vertex(369, 221);
vertex(346, 229);
vertex(328, 237);
endShape();
}



}



popMatrix();

};
var monkey = function (x, y, size) {
    pushMatrix();
    strokeWeight(3);
    translate(x, y);
    scale(size);
    rotate(16);    
        
    pushMatrix();    
    //Fill
    {
    pushMatrix();
    translate(3, 0);
    
    //Tail
    {
    strokeWeight(5);
    stroke(217, 128, 76);
    noFill();
    arc(119, 248, 62, 61, 99, 210);
    arc(61, 210, 72, 79, -25, 34);
    arc(127, 245, 82, 77, 99, 200);
    arc(57, 211, 72, 79, -29, 29);
    arc(116, 280, 17, 3, -97, 109);
    noStroke();
    }
    
    //left ahnd
    {
    fill(247, 208, 153);
    ellipse(46, 11, 17, 31);
    }
    
    //Left arm (our left)
    {
    fill(217, 128, 76);
    ellipse(45, 18, 19, 7);
    ellipse(45, 31, 18, 33);
    ellipse(48, 20, 14, 14);
    ellipse(67, 102, 19, 33);
    ellipse(47, 48, 14, 33);
    }
    
    //chest
    {
    noStroke();
    fill(217, 128, 76);
    ellipse(93, 158, 60, 63);
    ellipse(93, 136, 52, 93);
    ellipse(93, 114, 52, 93);
    ellipse(98, 142, 54, 88);
    ellipse(74, 145, 22, 36);
    ellipse(93, 156, 65, -53);
    
    fill(247, 208, 153);
    ellipse(93, 162, 44, -51);
    
    
    }
    
    //left foot
    {
    ellipse(38, 209, 19, 28);
    }
    
    //left leg
    {
    fill(217, 128, 76);    
    ellipse(37, 186, 16, 28);
    ellipse(41, 170, 16, 28);
    ellipse(50, 158, 18, 23);
    ellipse(56, 152, 18, 23);
    
    }
    
    
    
    //left foot
    {
    fill(247, 208, 153);    
    ellipse(136, 242, 24, 13);
    ellipse(124, 237, 15, 12);
    ellipse(124, 231, 15, 12);
    }
    
    //left leg
    {
    fill(217, 128, 76);    
    ellipse(124, 198, 16, 28);
    ellipse(125, 208, 16, 28);
    ellipse(125, 220, 18, 10);
    ellipse(120, 185, 14, 15);
    
    }
    
    
    //Hand
    {
    fill(247, 208, 153);
    ellipse(158, 180, 14, 10);
    ellipse(158, 171, 14, 10);
    ellipse(156, 179, 14, 10);
    ellipse(157, 187, 6, 10);
    ellipse(150, 187, 6, 10);
    ellipse(163, 184, 6, 10);
    ellipse(162, 179, 6, 10);
    }
    
    //right arm
    {
    fill(217, 128, 76);    
    ellipse(123, 118, 28, -15);
    ellipse(138, 123, 16, -15);
    ellipse(146, 130, 16, -15);
    ellipse(150, 136, 16, -15);
    ellipse(154, 145, 16, -15);
    ellipse(157, 152, 16, -15);
    ellipse(158, 161, 16, -15);
    ellipse(159, 164, 16, -15);
    }
    popMatrix();
    }
    
    
    stroke(125, 76, 40);
    
    
    
    //left hand
    {
    noFill();
    arc(48, 8, 15, 15, 147, 193);
    arc(57, 9, 15, 15, 158, 193);
    arc(49, 9, 15, 15, -85, 26);
    arc(48, 4, 12, 6, -267, -76);
    arc(43, 4, 6, 15, 157, 333);
    arc(49, 4, 6, 15, 218, 333);
    arc(54, 4, 6, 15, 218, 396);
    }
    
    //Left arm (our left)
    {
        
        
    noFill();    
    arc(111, 18, 142, 253, 127, 182);
    line(40, 14, 47, 17);
    line(50, 11, 47, 17);
    line(50, 11, 52, 16);
    line(56, 13, 52, 16);
    arc(127, 18, 142, 253, 142, 182);
    
    
    
    }
    
    //Tail
    {
    pushMatrix();
    translate(10, -2);
    stroke(125, 76, 40);
    noFill();
    arc(114, 248, 62, 61, 99, 210);
    arc(57, 211, 72, 79, -25, 34);
    arc(117, 245, 82, 85, 99, 200);
    arc(47, 211, 72, 79, -29, 29);
    arc(112, 283, 17, 8, -97, 109);
    
    
    popMatrix();
    }
    
    //Chest
    {
    pushMatrix();    
    translate(3, 0);
    
    stroke(125, 76, 40);
    noFill();
    arc(93, 159, 62, 62, 16, 174);
    
    
    arc(122, 117, 11, 100, 44, 75);
    
    
    arc(48, 113, 38, 100, 1, 36);
    arc(143, 128, 38, 100, 153, 185);
    popMatrix();
    }
    
    //Right arm (our Right)
    {
    
    //Hand
    {
    pushMatrix();
    translate(1, -1);
    
    arc(136, 191, 64, 92, -20, -8);    
    arc(166, 187, 4, 6, -20, 176);    
    arc(132, 195, 64, 92, -16, -8);    
    arc(130, 188, 64, 92, -6, 6);    
    arc(159, 193, 4, 6, -20, 176);    
    arc(149, 188, 16, 92, -5, 6);     
    arc(133, 165, 49, 92, 26, 41);     
    arc(150, 193, 1, 6, 31, 192);    
    arc(83, 182, 136, 92, 5, 16);   
    arc(149, 183, 4, 6, -168, 35);    
    arc(145, 180, 1, 3, 80, 219);   
    arc(151, 178, 11, 3, 173, 299);   
    arc(151, 174, 11, 6, 339, 449);   
    
    popMatrix();
    }
    
    //Arm
    {
    arc(104, 168, 100, 105, -60, 6);
    arc(119, 168, 100, 119, -72, 6);
    line(154, 173, 158, 170);
    line(161, 173, 158, 170);
    line(161, 173, 164, 170);
    line(168, 173, 164, 170);
    }
    }
    
    //left foot
    {
    arc(43, 208, 21, 34, 143, 211);
    arc(37, 213, 5, 17, -4, 149);
    arc(42, 213, 5, 17, -1, 149);
    arc(49, 213, 5, 17, 25, 173);
    arc(42, 214, 19, 34, -62, 2);
    }
    
    //right foot
    {
    arc(129, 234, 21, 19, 126, 207);
    arc(122, 252, 21, 19, -76, -30);
    arc(134, 243, 5, 17, -1, 149);
    arc(140, 243, 5, 17, -1, 179);
    arc(147, 242, 5, 17, -1, 179);
    arc(115, 251, 78, 39, -54, -27);
    arc(171, 228, 76, 34, 154, 191);
    }
    
    //left leg
    {
    arc(60, 203, 56, 121, 185, 286);
    arc(65, 222, 43, 121, 201, 278);
    
    
    line(34, 198, 37, 196);
    line(39, 200, 37, 196);
    line(39, 200, 41, 196);
    line(45, 200, 41, 196);
    }
    
    //right leg
    {
    arc(104, 209, 65, 81, 309, 389);
    arc(89, 209, 65, 81, 323, 389);
    
    line(118, 228, 124, 225);
    line(126, 228, 124, 225);
    line(126, 228, 130, 225);
    line(132, 228, 130, 225);
    }
    
    //Head
    {
    pushMatrix();
    
    rotate(3);
    translate(6, -5);
    
    
    //Ears
    {
    //Right ear
    {
    noStroke();
    fill(247, 208, 153);
    
    ellipse(155, 70, 35, 20);
    
    stroke(125, 76, 40);
    arc(156, 70, 30, 34, -144, 16);
    arc(155, 75, 30, 27, 7, 123);
    
    noStroke();
    fill(204, 155, 120);
    
    ellipse(144, 74, 39, 18);
    
    
    noFill();
    stroke(125, 76, 40);
    arc(153, 104, 37, 75, -115, -60);
    
    
    pushMatrix();
    noFill();
    stroke(255, 233, 204);
    strokeWeight(4);
    arc(156, 125, 47, 138, -115, -67);
    popMatrix();
    
    
    
    }
    
    //Right ear
    {
    pushMatrix();    
    translate(202, 0);
    scale(-1.0, 1.0);
    noStroke();
    fill(247, 208, 153);
    
    ellipse(155, 70, 35, 20);
    
    stroke(125, 76, 40);
    arc(156, 70, 30, 34, -144, 16);
    arc(155, 75, 30, 27, 7, 123);
    
    noStroke();
    fill(204, 155, 120);
    
    ellipse(144, 74, 39, 18);
    
    
    noFill();
    stroke(125, 76, 40);
    arc(153, 104, 37, 75, -115, -60);
    
    
    pushMatrix();
    noFill();
    stroke(255, 233, 204);
    strokeWeight(4);
    arc(156, 125, 47, 138, -115, -67);
    popMatrix();
    
    
    popMatrix();
    }
    }
    
    
    //Main face
    {
    
    noStroke();
    fill(217, 128, 76);
    ellipse(101, 61, 77, 52);    
    ellipse(63, 80, 17, 48);    
    ellipse(139, 80, 17, 48);    
    
    ellipse(100, 89, 101, 57);    
       
    stroke(125, 76, 40);
    noFill();
    arc(100, 82, 103, 72, 40, 140);
    arc(72, 110, 32, 13, 209, 220);
    arc(62, 102, 10, 13, 135, 209);
    arc(54, 94, 10, 13, 29, 93);
    arc(54, 94, 5, 13, 129, 178);
    arc(99, 92, 95, 118, 180, 239);
    
    arc(101, 86, 118, 101, -115, -65);
    
    arc(142, 111, 6, 13, -108, -46);
    arc(143, 100, 5, 13, -37, 73);
    arc(148, 97, 5, 2, 30, 205);
    arc(103, 92, 95, 118, -59, 5);
    }
    
    
    //Tuffed of hair
    {
    noStroke();
    fill(217, 128, 76);
    ellipse(100, 28, 10, 10);
    ellipse(102, 35, 10, 10);
    ellipse(113, 30, 18, 6);
    ellipse(114, 29, 18, 6);
    ellipse(105, 37, 17, 14);
    
    noFill();
    stroke(125, 76, 40);
    arc(-139, 32, 470, 100, -11, 5);
    arc(100, 27, 7, 8, -173, 5);
    arc(100, 27, 7, 23, 6, 14);
    arc(115, 37, 24, 23, -137, -99);
    arc(112, 29, 19, 8, -67, 55);
    arc(111, 28, 23, 14, 65, 79);
    }
    
    //Face
    {
    stroke(125, 76, 40);
    fill(247, 208, 153);
    arc(118, 88, 41, 62, 215, 315);
    arc(83, 88, 41, 62, 231, 325);
    arc(102, 90, 73, 86, -32, 15);
    arc(99, 90, 73, 86, 168, 215);
    arc(100, 100, 73, 32, 0, 180);
    
    
    noStroke();
    rect(67, 72, 66, 28);
    rect(65, 89, 66, 15, 10);
    
    
    
    }
    
    //Eyes
    {
    fill(217, 176, 117);
    ellipse(79, 87, 22, 24);
    ellipse(122, 87, 22, 24);
    
    
    fill(255, 255, 255);
    ellipse(80, 88, 19, 20);
    ellipse(120, 88, 20, 20);
    
    fill(0, 0, 0);
    ellipse(119, 89, 14, 14);
    ellipse(79, 89, 14, 14);
    
    fill(255, 255, 255);
    ellipse(77, 87, 7, 7);
    ellipse(117, 87, 7, 7);
    
    }
    
    //Blush
    {
    fill(255, 94, 79, 200);
    ellipse(79, 104, 12, 12);
    ellipse(121, 104, 12, 12);    
        
    }  
    
    //Mouth
    {
    noFill();
    stroke(125, 76, 40);
    arc(100, 100, 17, 18, 0, 180);
    }
    
    //Noes
    {
    strokeWeight(2);
    arc(96, 92, 5, 11, 174, 351);
    arc(105, 92, 5, 11, 193, 377);
    
    strokeWeight(1);
    ellipse(96.5, 93, 1, 2);
    ellipse(104.5, 93, 1, 2);
    }
    popMatrix();
    }
    popMatrix();
    popMatrix();
};

/** katite **/
var tree = function(x, y, w, h) {
        noStroke();
        pushMatrix();
        translate(x, y);
        scale(w, h);
        pushMatrix();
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
        
        fill(107, 70, 31);
        // highlight on trunk and rightmost root
        beginShape();
        vertex(320, 196);
        vertex(321, 241);
        vertex(341, 275);
        vertex(356, 293);
        vertex(385, 310);
        vertex(423, 324);
        vertex(508, 338);
        vertex(413, 327);
        vertex(341, 292);
        vertex(314, 248);
        vertex(310, 208);
        vertex(310, 181);
        vertex(317, 181);
        endShape(CLOSE);
        
        // highlight on middle-right root
        beginShape();
        vertex(299, 289);
        vertex(307, 314);
        vertex(311, 323);
        vertex(325, 340);
        vertex(338, 349);
        vertex(361, 364);
        vertex(373, 373);
        vertex(395, 383);
        vertex(371, 376);
        vertex(349, 365);
        vertex(323, 346);
        vertex(304, 326);
        vertex(290, 292);
        vertex(293, 271);
        endShape(CLOSE);
        
        // highlight on middle-left root
        beginShape();
        vertex(251, 311);
        vertex(227, 337);
        vertex(205, 358);
        vertex(184, 370);
        vertex(212, 359);
        vertex(236, 340);
        vertex(247, 325);
        vertex(254, 304);
        endShape(CLOSE);
        
        fill(48, 25, 0);
        // shadow of trunk and leftmost root
        beginShape();
        vertex(256, 188);
        vertex(256, 218);
        vertex(254, 238);
        vertex(250, 253);
        vertex(239, 263);
        vertex(221, 277);
        vertex(205, 284);
        vertex(190, 290);
        vertex(172, 301);
        vertex(149, 302);
        vertex(112, 308);
        vertex(67, 314);
        vertex(94, 305);
        vertex(121, 302);
        vertex(139, 300);
        vertex(158, 298);
        vertex(178, 292);
        vertex(199, 279);
        vertex(220, 269);
        vertex(239, 252);
        vertex(247, 230);
        endShape(CLOSE);
        
        // shading on middle-left root
        beginShape();
        vertex(228, 280);
        vertex(216, 299);
        vertex(206, 313);
        vertex(198, 322);
        vertex(192, 331);
        vertex(184, 341);
        vertex(174, 349);
        vertex(158, 361);
        vertex(147, 367);
        vertex(128, 370);
        vertex(89, 377);
        vertex(117, 374);
        vertex(152, 373);
        vertex(169, 366);
        vertex(176, 357);
        vertex(203, 331);
        vertex(234, 281);
        vertex(249, 265);
        endShape(CLOSE);
    };
var forest = function () {
var grassX = 332;
var grassY = 371;
var grassClump = function(){
    noFill();
    stroke(20, 54, 4);
    strokeWeight(2);
    arc(grassX + 32, grassY + 225, 278, 85, 343, 351);
    arc(grassX + 31, grassY + 222, 290, 53, 340, 350);
    arc(grassX + 342, grassY + 218, 319, 53, 182, 194);
    arc(grassX + 309, grassY + 219, 247, 71, 182, 194);
    line(grassX + 173, grassY + 211, grassX + 177, grassY + 217);
    line(grassX + 182, grassY + 211, grassX + 180, grassY + 217);
    line(323, 345, 325, 348);
    line(327, 344, 325, 348);
    line(330, 346, 327, 348);
};
    pushMatrix();
        rectMode(CORNER);
        strokeWeight(1);
        
        //lake
        noStroke();
        fill(1, 107, 79);
        rect(280, 441, 120, 95);
        ellipse(165, 460, 347, 89);
        quad(102, 385, 149, 360, 399, 439, 194, 431);
        ellipse(194, 512, 411, 244);
        //bushes
        fill(76, 140, 49);
        rect(-1, 528, 401, 72);
        arc(273, 535, 195, 81, -179, 0);
        arc(273, 501, 42, 34, -179, 0);
        arc(360, 525, 29, 16, -164, 59);
        arc(296, 500, 21, 31, -209, 35);
        arc(244, 502, 42, 34, -179, 0);
        arc(317, 507, 31, 34, -179, 0);
        arc(213, 510, 33, 30, -179, 0);
        arc(338, 514, 23, 34, -179, 23);
        arc(191, 527, 32, 39, -238, 0);
        arc(184, 535, 42, 34, -179, 0);
        arc(352, 518, 20, 22, -142, 42);
        //pink leaves
        stroke(150, 50, 50);
        fill(150, 50, 50);
        line(358, 517, 356, 585);
        ellipse(353, 518, 10, 6);
        ellipse(363, 524, 10, 6);
        ellipse(352, 530, 10, 6);
        ellipse(363, 538, 10, 6);
        ellipse(363, 553, 10, 6);
        ellipse(353, 545, 10, 6);
        ellipse(354, 562, 10, 6);
        ellipse(352, 576, 10, 6);
        //
        line(322, 527, 334, 585);
        ellipse(326, 576, 10, 6);
        ellipse(324, 561, 10, 6);
        ellipse(320, 544, 10, 6);
        ellipse(317, 528, 10, 6);
        ellipse(329, 535, 10, 6);
        ellipse(333, 552, 10, 6);
        ellipse(335, 567, 10, 6);
        ellipse(338, 583, 10, 6);
        //
        line(297, 525, 291, 587);
        ellipse(291, 526, 10, 6);
        ellipse(290, 541, 10, 6);
        ellipse(289, 558, 10, 6);
        ellipse(287, 574, 10, 6);
        ellipse(302, 534, 10, 6);
        ellipse(300, 550, 10, 6);
        ellipse(298, 567, 10, 6);
        //black bushes
        noStroke();
        fill(0, 0, 0);
        ellipse(90, 602, 223, 89);
        stroke(0, 0, 0);
        strokeWeight(10);
        line(47, 547, 43, 563);
        line(25, 550, 33, 563);
        line(80, 551, 67, 563);
        line(61, 548, 57, 563);
        line(12, 586, 3, 563);
        line(10, 557, 23, 570);
        line(90, 551, 98, 562);
        line(109, 551, 101, 563);
        line(127, 554, 118, 563);
        line(141, 555, 141, 563);
        line(151, 558, 159, 571);
        line(165, 557, 161, 569);
        line(178, 563, 170, 580);
        line(184, 583, 185, 573);
        line(197, 587, 194, 587);
        //
        strokeWeight(1);
        ellipse(298, 606, 115, 50);
        triangle(388, 601, 395, 552, 394, 605);
        triangle(382, 601, 383, 534, 394, 605);
        triangle(390, 601, 399, 568, 400, 605);
        triangle(376, 601, 370, 542, 388, 605);
        triangle(352, 601, 345, 552, 368, 605);
        triangle(368, 601, 361, 535, 378, 605);
        triangle(362, 601, 353, 541, 377, 605);
        triangle(352, 601, 335, 574, 368, 605);
        //
        triangle(312, 601, 322, 577, 360, 605);
        triangle(312, 601, 305, 577, 360, 605);
        triangle(295, 601, 291, 577, 382, 605);
        triangle(274, 601, 272, 579, 360, 605);
        triangle(282, 601, 252, 585, 360, 605);
        //left ground
        noStroke();
        fill(240, 229, 147);
        ellipse(166, 405, 215, 40);
        triangle(45, 454, 75, 459, 133, 435);
        ellipse(-16, 478, 131, 98);
        ellipse(61, 455, 49, 25);
        ellipse(81, 413, 215, 81);
        fill(76, 140, 49);
        ellipse(81, 411, 195, 58);
        triangle(0, 465, 130, 435, -4, 415);
        ellipse(-55, 458, 200, 28);
        ellipse(-54, 484, 180, 70);
        //right ground
        fill(240, 229, 147);
        beginShape();
        curveVertex(259,  134);
        curveVertex(400,  447);
        curveVertex(285,  419);
        curveVertex(147,  359);
        curveVertex(400, 368);
        curveVertex(132, 200);
        endShape();
        //
        fill(76, 140, 49);
        beginShape();
        curveVertex(259,  251);
        curveVertex(400,  440);
        curveVertex(285,  404);
        curveVertex(154,  359);
        curveVertex(400, 368);
        curveVertex(132, 200);
        endShape();
        //
        beginShape();
        curveVertex(259,  251);
        curveVertex(400,  306);
        curveVertex(285,  316);
        curveVertex(154,  359);
        curveVertex(400, 373);
        curveVertex(132, 200);
        endShape();
        //
        fill(76, 140, 49);
        ellipse(140, 373, 238, 77);
        //grass clumps
        grassClump(grassX = 200, grassY = 200);
        grassClump(grassX = -39, grassY = 208);
        grassClump(grassX = -167, grassY = 267);
        grassClump(grassX = -118, grassY = 185);
        grassClump(grassX = 43, grassY = 175);
        //yellow plant
        noStroke();
        fill(220, 250, 87);
        triangle(220, 615, 224, 603, 184, 573);
        triangle(220, 615, 224, 603, 184, 541);
        triangle(220, 615, 224, 603, 202, 530);
        triangle(232, 627, 218, 603, 216, 513);
        triangle(232, 615, 222, 603, 233, 527);
        triangle(232, 615, 222, 603, 251, 526);
        triangle(239, 615, 224, 603, 257, 553);
        triangle(239, 615, 224, 603, 264, 575);
        stroke(176, 207, 39);
        strokeWeight(1);
        line(191, 579, 217, 602);
        line(193, 557, 219, 602);
        line(207, 548, 221, 602);
        line(217, 530, 223, 602);
        line(233, 537, 226, 602);
        line(251, 526, 228, 602);
        line(255, 559, 233, 602);
        line(262, 579, 240, 602);
        //grass
        noFill();
        stroke(86, 168, 113);
        strokeWeight(2);
        arc(-4, 592, 25, 71, -44, 15);
        arc(27, 598, 25, 71, -190, -129);
        arc(15, 591, 25, 71, -44, 15);
        arc(47, 598, 25, 71, -209, -118);
        arc(28, 591, 25, 71, -44, 15);
        arc(61, 598, 25, 71, -209, -118);
        arc(53, 591, 25, 71, -44, 15);
        arc(80, 598, 25, 71, -209, -118);
        arc(72, 591, 18, 71, -44, 15);
        arc(97, 598, 25, 71, -209, -118);
        arc(82, 591, 18, 71, -44, 15);
        arc(113, 598, 25, 71, -209, -118);
        arc(95, 591, 18, 71, -44, 15);
        arc(125, 598, 25, 71, -209, -144);
        arc(111, 591, 18, 71, -44, 15);
        arc(143, 598, 25, 71, -209, -144);
        arc(130, 591, 18, 71, -44, 15);
        arc(162, 598, 25, 71, -209, -144);
        arc(148, 591, 18, 71, -44, 15);
        arc(180, 598, 25, 71, -209, -144);
        arc(170, 591, 18, 71, -44, 15);
        arc(201, 598, 25, 71, -209, -144);
        arc(184, 591, 18, 71, -44, 15);
        arc(70, 598, 25, 71, -209, -144);
        //
        stroke(159, 247, 118);
        arc(9, 600, 25, 79, -44, 15);
        arc(15, 600, 25, 66, -190, -129);
        arc(32, 600, 25, 85, -44, 15);
        arc(38, 600, 25, 64, -209, -118);
        arc(44, 600, 25, 79, -44, 15);
        arc(51, 600, 25, 63, -209, -118);
        arc(64, 600, 25, 87, -44, 15);
        arc(62, 600, 25, 82, -209, -118);
        arc(88, 600, 18, 65, -44, 15);
        arc(78, 600, 25, 82, -209, -118);
        arc(103, 600, 18, 59, -44, 15);
        arc(94, 600, 25, 87, -209, -118);
        arc(107, 600, 18, 47, -44, 15);
        arc(106, 600, 25, 90, -209, -144);
        arc(123, 600, 18, 71, -44, 15);
        arc(118, 600, 25, 65, -209, -144);
        arc(139, 600, 18, 81, -44, 15);
        arc(152, 600, 25, 62, -209, -144);
        arc(153, 600, 18, 84, -44, 15);
        arc(136, 600, 25, 73, -209, -144);
        arc(176, 600, 18, 48, -44, 15);
        arc(184, 600, 25, 83, -209, -144);
        arc(148, 600, 18, 60, -44, 15);
        arc(191, 600, 25, 69, -209, -144);
        
        tree(-120, 332, 0.6, 0.9);
        
        //vines, yum yum
        noFill();
        stroke(11, 105, 4);
        strokeWeight(7);
        arc(494, -119, 409, 450, 50, 138);
        stroke(8, 59, 3);
        arc(494, -122, 404, 450, 50, 138);
        //leaves, right
        noStroke();
        fill(16, 71, 4);
        beginShape();
        curveVertex(200,  -253);
        curveVertex(423,  21);
        curveVertex(692,  39);
        curveVertex(675,  -66);
        curveVertex(423, -54);
        curveVertex(132, 184);
        endShape();
        ellipse(453, -15, 141, 90);
        fill(21, 99, 4);
        beginShape();
        curveVertex(200,  -253);
        curveVertex(451,  4);
        curveVertex(661,  25);
        curveVertex(656,  -65);
        curveVertex(442, -45);
        curveVertex(132, 184);
        endShape();
        ellipse(489, -15, 154, 75);
        //leaves, left
        fill(16, 71, 4);
        beginShape();
        curveVertex(200,  -253);
        curveVertex(50,  73);
        curveVertex(339,  48);
        curveVertex(351,  -12);
        curveVertex(188, -24);
        curveVertex(132, 184);
        endShape();
        fill(21, 99, 4);
        beginShape();
        curveVertex(200,  -253);
        curveVertex(50,  46);
        curveVertex(287,  48);
        curveVertex(338,  -2);
        curveVertex(188, -20);
        curveVertex(132, 184);
        endShape();
        //leaves, middle
        fill(16, 71, 4);
        beginShape();
        curveVertex(227,  -253);
        curveVertex(329,  -5);
        curveVertex(509,  -73);
        curveVertex(332,  -114);
        curveVertex(231, -33);
        curveVertex(132, 184);
        endShape();
        fill(21, 99, 4);
        beginShape();
        curveVertex(227,  -253);
        curveVertex(323,  -27);
        curveVertex(485,  -73);
        curveVertex(349,  -105);
        curveVertex(271, -44);
        curveVertex(272, 268);
        endShape();
        ellipse(330, -40, 116, 46);
        //back trees
        //trunks
        fill(79, 52, 2);
        rect(731, -43, 9, 30);
        rect(771, -34, 9, 24);
        rect(800, -46, 9, 35);
        rect(838, -37, 6, 26);
        //leaves
        fill(2, 61, 2);
        triangle(752, -25, 734, -49, 719, -25);
        triangle(790, -18, 776, -42, 760, -18);
        triangle(819, -24, 804, -57, 789, -24);
        triangle(856, -20, 843, -44, 825, -20);
    popMatrix();
};
var cloud = function(x,y,w,h,r)
{
    pushMatrix();
    translate(x,y);
    scale(w,h);
    rotate(r);
    
    noStroke();
    fill(255, 255, 255, 200);
    pushMatrix();
translate(0,0);
scale(1,1);
beginShape();
vertex(20, 126);
bezierVertex(27, 108, 57, 93, 84, 94);
bezierVertex(120, 107, 126, 113, 137, 136);
bezierVertex(147, 132, 161, 120, 213, 130);
bezierVertex(261, 149, 273, 163, 274, 194);
bezierVertex(284, 190, 312, 197, 342, 209);
bezierVertex(354, 244, 335, 272, 295, 302);
bezierVertex(284, 297, 265, 289, 233, 293);
bezierVertex(193, 295, 143, 302, 110, 283);
bezierVertex(91, 267, 82, 246, 79, 228);
bezierVertex(76, 223, 38, 198, 28, 190);
bezierVertex(20, 180, 4, 153, 28, 108);
endShape();

popMatrix();

popMatrix();
};
var tattoo = function()
{
    textSize(30);
    text("♡", 145, 144);
    textSize(10);
    text("13", 149, 135);
};
// fun fact: arcs can be ellipses if you try really hard
var flamingo = function (x, y, w, h)
{
    pushMatrix();
        translate(x, y);
        scale(w, h);
        
        noStroke();
        // Hidden eye
        fill(0);
        arc(131, 81, 10, 10, 168, 375);
        
        // Body
        fill(255, 161, 195);
        arc(228, 200, 150, 122, 0, 194);
        
        // Wing
        stroke(255, 79, 79);
        arc(242, 200, 100, 100, -20, 167);
        
        // Neck
        noStroke();
        arc(178, 193, 50, 102, 90, 271);
        arc(178, 128, 50, 100, -90, 90);
        
        // Head
        arc(161, 100, 74, 74, 180, 360);
        
        // Beak
        fill(255, 201, 94);
        arc(136, 95, 52, 14, 74, 256);
        
        // Legs
        arc(200, 256, 5, 235, 0, 180);
        arc(246, 259, 5, 67, 0, 180);
        pushMatrix();
            rotate(63);
            arc(370, -87, 5, 147, 0, 180);
        popMatrix();
        
        // Other eye
        fill(0);
        arc(164, 80, 10, 10, 168, 375);
        
        // Blush
        fill(255, 196, 196);
        arc(166, 82, 15, 15, 0, 180);
        
    popMatrix();
};
// lets goooo i got to do the snake #reptv
var python = function (x, y, w, h)
{
    pushMatrix();
        translate(x, y);
        scale(w, h);
        fill(177, 194, 155);
        stroke(83, 150, 75);
        
        // body
        arc(241, 165, 48, 100, -45, 68);
        arc(200, 200, 148, 50, -26, 207);
        arc(200, 183, 134, 40, -26, 207);
        arc(200, 169, 122, 33, -150, 212);
        arc(200, 169, 91, 12, 0, 350);
        
        // neck
        arc(167, 122, 50, 100, 68, 284);
        arc(183, 79, 59, 31, 0, 360);
        noFill();
        arc(188, 122, 42, 90, 116, 217);
        
        // eyes
        fill(0);
        arc(177, 74, 15, 15, 0, 180);
        arc(206, 74, 15, 15, 0, 180);
        
        tattoo();
        
    popMatrix();
};

/** Cookie **/
var parrot = function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        fill(99, 61, 7);
        ellipse(206, 208, 50, 35);
        fill(20, 20, 20);
        ellipse(206, 202, 45, 19);
        //feet
        strokeWeight(4);
        stroke(119, 119, 125);
        //left
        line(199, 213, 197, 215);
        line(201, 212, 200, 216);
        //right
        line(213, 214, 214, 215);
        line(210, 212, 211, 216);
        //wings
        noStroke();
        fill(19, 87, 15);
        ellipse(196, 196, 16, 20);
        ellipse(216, 197, 16, 20);
        //body
        fill(103, 245, 93);
        ellipse(206, 197, 29, 34);
        ellipse(206, 186, 27, 34);
        //face
        fill(242, 255, 0);
        ellipse(206, 182, 24, 25);
        fill(255, 136, 0);
        ellipse(206, 181, 22, 22);
        //beak
        fill(255, 0, 0);
        triangle(203, 182, 210, 182, 206, 189);
        //eyes
        stroke(0, 0, 0);
        point(201, 179);
        point(212, 179);
        //nest
        noFill();
        stroke(148, 71, 9);
        strokeWeight(3);
        arc(208, 202, 47, 14, -39, 218);
        arc(204, 207, 47, 19, 62, 180);
        arc(209, 202, 47, 19, -19, 57);
        arc(209, 211, 47, 19, 10, 104);
        stroke(89, 40, 3);
        arc(204, 203, 47, 19, 100, 227);
        arc(207, 211, 47, 19, 91, 175);
        arc(210, 206, 47, 19, 10, 104);
        arc(203, 202, 47, 19, 10, 104);
        stroke(186, 105, 47);
        arc(204, 204, 47, 19, 10, 104);
        arc(204, 210, 47, 19, 61, 189);
        arc(207, 215, 47, 19, 32, 152);
        
    popMatrix();
};

/** Putting it all together **/
// {
background(0, 0);

Mountains(0, 0, 1, 0);

cloud(-94, 9, 1.0, 0.9, 0);
cloud(-87, 50, 0.7, 0.7, 0);

forest();

parrot(-16, 235, 0.7);

Salmon(275, 425, 0.5);

flamingo(263, 363, 0.3, 0.3);

python(32, 452, 0.4, 0.4);

chameleon(27, 396, 38, 0.08);

monkey(150, 416, 0.5);

var SparkHalf = get(0, 0, 400, 600);

background(255);

// }

draw = function () {
    
    sky();
    
    image(SparkHalf, 0, 0);
    
    // Makes the rain appear
    for (var i = 0; i < rain.length; i++) {
        rain[i].run();
    }
    
};





