/**
    
    I got 3rd place in the Advanced bracket in the Contest: Celebrations! :D
    
    This is the badge that I got for winning, so I decided to make it real quick. :P
    
    I did the best I could to copy it with the time that I had. :P
    
    I also got a badge for being a participant in the contest, did anyone else get one? o.O
    
    Go here to use it if you want (with credit).
    https://www.khanacademy.org/computer-programming/50-badge/6070543390785536
    
    You can also use the program above thumbnail for webpages.
    
**/

rectMode(CENTER);

// Array of '1's and '0's
var numbers = [
    [0, 1, 0, 1, 0, 1, 0],
    [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
    [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
    [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
    [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
    [1, 0, 1, 0, 1, 0, 1, 0, 1],
    [0, 1, 0, 1, 0]
];
var fillingMasking = (function () {
    
    background(0, 0);
    
    var msk = createGraphics(width, height, P2D);
    
    msk.background(0);
    
    msk.noStroke();
    msk.ellipse(width / 2, height / 2, 186, 186); // Center yellow
    
    msk = msk.get();
    
    var bkg = createGraphics(width, height, P2D);
    
    bkg.noStroke();
    bkg.fill(255, 235, 0);
    bkg.ellipse(width / 2, height / 2, 190, 190); // Center yellow
    
    // Background '1's and '0's 
    bkg.fill(230, 216, 16);
    bkg.textFont(createFont("Trebuchet MS"), 15);
    bkg.textAlign(CENTER, CENTER);
    for (var i = 0; i < 12; i++) {
        for (var j = 0; j < (i === 0 ? 7 : (i === 1 ? 11 : (i === 2 ? 13 : (i === 3 ? 13 : (i === 4 ? 15 : (i === 5 ? 15 : (i === 6 ? 15 : (i === 7 ? 15 : (i === 8 ? 13 : (i === 9 ? 13 : (i === 10 ? 9 : 5))))))))))); j++) {
            bkg.text(numbers[i][j], width / 2 - (i === 0 ? 42 : (i === 1 ? 66 : (i === 2 ? 78 : (i === 3 ? 78 : (i === 4 ? 90 : (i === 5 ? 90 : (i === 6 ? 90 : (i === 7 ? 90 : (i === 8 ? 78 : (i === 9 ? 78 : (i === 10 ? 54 : 30))))))))))) + j * 12.5, height / 2 - 89 + i * 15.5);
        }
    }
    
    bkg = bkg.get();
    bkg.mask(msk);
    
    image(bkg, 0, 0);
    
    return get();
})();
function badge50 (x, y, s, r) {
    pushMatrix();
        translate(x, y);
        scale(s);
        rotate(r);
        
        noStroke();
        fill(117, 106, 19);
        ellipse(0, 0, 210, 210); // Dark edges
        
        noFill();
        stroke(230, 216, 16);
        strokeWeight(10);
        ellipse(-4, -5, 200, 200); // Outer ring
        
        // Center filling
        imageMode(CENTER);
        image(fillingMasking, -3, -3);
        
        // Text
        pushMatrix();
            translate(-2, -11);
            scale(1.3, 2);
            
            // '50' text
            fill(117, 106, 19);
            textAlign(CENTER, CENTER);
            textFont(createFont("arial black"), 60);
            text("50", 0, 0);
            
            // 'WINNER' text
            textFont(createFont("sans-serif Bold"), 13);
            text("WINNER", 0, 32);
            
        popMatrix();
        
    popMatrix();
}

// Reusing this, since it was the image that was on my menu for my entry
var Fellowship = function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        noStroke();
        fill(0);
        beginShape();
        vertex(598, 540);
        vertex(598, 450);
        bezierVertex(585, 417, 571, 366, 563, 333);
        vertex(561, 337);
        vertex(549, 328);
        vertex(537, 339);
        bezierVertex(535, 325, 533, 311, 537, 294);
        bezierVertex(541, 288, 543, 272, 548, 262);
        vertex(538, 340);
        vertex(544, 335);
        vertex(551, 260);
        bezierVertex(555, 255, 555, 250, 553, 247);
        bezierVertex(558, 228, 555, 209, 563, 202);
        vertex(559, 179);
        bezierVertex(556, 178, 554, 189, 556, 198);
        bezierVertex(550, 217, 553, 242, 548, 247);
        bezierVertex(546, 251, 545, 249, 538, 239);
        bezierVertex(540, 235, 543, 231, 541, 219);
        bezierVertex(541, 211, 546, 206, 542, 201);
        bezierVertex(542, 196, 546, 194, 551, 196);
        bezierVertex(547, 188, 540, 173, 537, 158);
        bezierVertex(535, 158, 528, 157, 525, 146);
        bezierVertex(524, 163, 545, 167, 519, 193);
        bezierVertex(522, 196, 524, 196, 527, 197);
        bezierVertex(519, 206, 508, 222, 513, 247);
        bezierVertex(510, 255, 508, 264, 510, 272);
        bezierVertex(501, 297, 490, 325, 484, 334);
        vertex(478, 333);
        vertex(475, 336);
        bezierVertex(473, 341, 471, 335, 473, 328);
        bezierVertex(481, 327, 478, 332, 481, 318);
        bezierVertex(484, 308, 479, 289, 482, 273);
        bezierVertex(483, 265, 481, 262, 481, 258);
        bezierVertex(484, 253, 482, 246, 485, 242);
        bezierVertex(482, 228, 476, 229, 472, 236);
        bezierVertex(474, 242, 468, 245, 473, 251);
        bezierVertex(465, 255, 467, 252, 466, 258);
        bezierVertex(462, 267, 461, 272, 464, 278);
        bezierVertex(458, 286, 463, 310, 454, 303);
        vertex(449, 308);
        bezierVertex(456, 312, 453, 324, 461, 328);
        bezierVertex(460, 332, 452, 331, 451, 326);
        vertex(449, 328);
        bezierVertex(448, 325, 441, 325, 443, 320);
        bezierVertex(444, 288, 451, 293, 444, 270);
        bezierVertex(462, 247, 456, 220, 464, 208);
        vertex(455, 216);
        vertex(443, 243);
        vertex(444, 245);
        vertex(456, 218);
        bezierVertex(454, 234, 454, 251, 446, 255);
        bezierVertex(437, 216, 447, 205, 442, 206);
        vertex(447, 206);
        vertex(442, 195);
        bezierVertex(448, 180, 444, 167, 440, 165);
        bezierVertex(437, 164, 432, 170, 434, 185);
        vertex(430, 177);
        vertex(428, 192);
        vertex(425, 169);
        vertex(423, 173);
        vertex(425, 195);
        vertex(419, 185);
        vertex(427, 202);
        bezierVertex(417, 230, 421, 242, 424, 255);
        bezierVertex(422, 264, 428, 287, 418, 289);
        bezierVertex(415, 292, 412, 303, 413, 306);
        bezierVertex(415, 299, 419, 294, 422, 293);
        bezierVertex(423, 302, 413, 311, 416, 342);
        vertex(424, 334);
        bezierVertex(421, 311, 431, 306, 428, 295);
        vertex(440, 289);
        bezierVertex(440, 300, 438, 315, 438, 322);
        bezierVertex(436, 324, 432, 323, 431, 320);
        bezierVertex(431, 327, 429, 328, 428, 328);
        bezierVertex(424, 334, 413, 346, 411, 335);
        vertex(399, 338);
        bezierVertex(398, 319, 394, 305, 389, 289);
        vertex(391, 286);
        vertex(398, 297);
        vertex(393, 307);
        vertex(395, 313);
        vertex(398, 309);
        vertex(398, 315);
        bezierVertex(404, 312, 412, 306, 412, 294);
        vertex(407, 295);
        vertex(401, 289);
        vertex(401, 285);
        vertex(399, 289);
        vertex(396, 278);
        bezierVertex(398, 267, 398, 255, 397, 252);
        bezierVertex(400, 251, 394, 247, 395, 237);
        bezierVertex(399, 224, 396, 212, 392, 211);
        bezierVertex(386, 210, 381, 221, 383, 234);
        bezierVertex(375, 247, 372, 261, 374, 276);
        vertex(366, 276);
        bezierVertex(372, 289, 375, 296, 360, 321);
        vertex(362, 329);
        bezierVertex(364, 319, 369, 308, 372, 303);
        bezierVertex(372, 319, 370, 325, 369, 328);
        bezierVertex(369, 333, 369, 336, 370, 341);
        vertex(383, 341);
        bezierVertex(382, 334, 386, 333, 392, 340);
        bezierVertex(380, 343, 367, 340, 356, 337);
        bezierVertex(354, 340, 351, 340, 348, 341);
        bezierVertex(346, 332, 352, 326, 354, 334);
        bezierVertex(357, 321, 352, 308, 354, 305);
        bezierVertex(353, 298, 350, 296, 351, 295);
        bezierVertex(352, 288, 351, 283, 350, 280);
        bezierVertex(353, 275, 351, 267, 353, 265);
        bezierVertex(355, 259, 351, 253, 348, 253);
        bezierVertex(343, 256, 342, 259, 342, 268);
        bezierVertex(341, 279, 331, 281, 333, 291);
        bezierVertex(329, 294, 338, 304, 329, 326);
        bezierVertex(325, 334, 321, 323, 318, 332);
        bezierVertex(322, 330, 330, 338, 330, 343);
        bezierVertex(325, 344, 321, 345, 317, 341);
        bezierVertex(311, 332, 321, 329, 317, 322);
        bezierVertex(325, 325, 327, 323, 325, 315);
        bezierVertex(322, 307, 313, 311, 314, 295);
        bezierVertex(313, 288, 313, 284, 311, 280);
        bezierVertex(317, 269, 318, 262, 312, 256);
        bezierVertex(310, 253, 303, 261, 303, 276);
        vertex(298, 275);
        vertex(298, 284);
        bezierVertex(294, 289, 292, 299, 295, 306);
        vertex(294, 309);
        vertex(297, 313);
        bezierVertex(296, 330, 291, 348, 293, 359);
        vertex(308, 347);
        bezierVertex(304, 342, 308, 339, 310, 342);
        bezierVertex(298, 355, 291, 361, 287, 356);
        bezierVertex(282, 361, 276, 359, 276, 353);
        bezierVertex(274, 356, 273, 352, 267, 352);
        bezierVertex(270, 335, 268, 324, 272, 319);
        bezierVertex(273, 311, 271, 297, 268, 287);
        bezierVertex(263, 276, 262, 262, 267, 262);
        vertex(268, 257);
        vertex(265, 257);
        bezierVertex(261, 252, 272, 257, 271, 249);
        bezierVertex(273, 238, 264, 225, 266, 218);
        bezierVertex(266, 214, 266, 210, 268, 212);
        bezierVertex(269, 204, 275, 194, 267, 183);
        bezierVertex(262, 181, 257, 187, 259, 195);
        vertex(254, 200);
        bezierVertex(252, 186, 255, 186, 245, 211);
        bezierVertex(240, 214, 238, 219, 241, 229);
        bezierVertex(232, 254, 235, 264, 240, 248);
        bezierVertex(243, 250, 244, 253, 243, 257);
        bezierVertex(250, 255, 250, 263, 243, 264);
        bezierVertex(244, 276, 242, 277, 240, 263);
        bezierVertex(238, 265, 237, 276, 243, 286);
        bezierVertex(225, 319, 221, 340, 239, 304);
        bezierVertex(237, 317, 231, 339, 229, 344);
        bezierVertex(225, 346, 227, 350, 230, 352);
        bezierVertex(235, 339, 240, 349, 235, 358);
        vertex(250, 354);
        vertex(248, 348);
        bezierVertex(242, 353, 241, 350, 243, 340);
        bezierVertex(251, 338, 252, 331, 256, 325);
        bezierVertex(260, 319, 267, 331, 260, 351);
        bezierVertex(232, 361, 230, 353, 218, 365);
        vertex(214, 364);
        vertex(213, 354);
        bezierVertex(216, 356, 216, 346, 224, 352);
        bezierVertex(224, 342, 221, 332, 219, 324);
        bezierVertex(220, 310, 222, 290, 217, 290);
        bezierVertex(224, 281, 224, 271, 220, 264);
        bezierVertex(215, 260, 213, 268, 210, 276);
        bezierVertex(206, 271, 202, 283, 205, 293);
        vertex(201, 296);
        bezierVertex(199, 282, 198, 281, 198, 280);
        bezierVertex(199, 270, 196, 260, 200, 259);
        vertex(198, 257);
        vertex(198, 251);
        vertex(194, 251);
        vertex(194, 246);
        vertex(189, 250);
        bezierVertex(184, 249, 175, 256, 169, 269);
        bezierVertex(165, 261, 160, 262, 160, 272);
        bezierVertex(157, 264, 150, 267, 142, 273);
        bezierVertex(139, 277, 143, 285, 136, 283);
        bezierVertex(128, 295, 119, 316, 119, 329);
        bezierVertex(111, 337, 121, 351, 117, 363);
        bezierVertex(123, 359, 122, 350, 126, 350);
        bezierVertex(125, 339, 131, 333, 125, 320);
        bezierVertex(129, 333, 134, 342, 129, 344);
        bezierVertex(127, 348, 131, 355, 126, 353);
        vertex(124, 377);
        vertex(128, 379);
        bezierVertex(127, 355, 140, 351, 141, 339);
        bezierVertex(148, 349, 138, 355, 149, 379);
        vertex(154, 382);
        bezierVertex(145, 359, 154, 345, 150, 334);
        bezierVertex(155, 340, 160, 341, 167, 334);
        bezierVertex(168, 350, 165, 360, 162, 378);
        vertex(171, 374);
        bezierVertex(165, 368, 168, 350, 175, 341);
        bezierVertex(184, 340, 185, 350, 179, 358);
        vertex(176, 353);
        vertex(173, 365);
        bezierVertex(180, 365, 187, 355, 185, 342);
        bezierVertex(187, 338, 184, 331, 178, 328);
        bezierVertex(182, 318, 182, 307, 181, 303);
        bezierVertex(184, 296, 181, 286, 189, 283);
        bezierVertex(195, 284, 193, 295, 199, 299);
        bezierVertex(193, 304, 187, 305, 183, 297);
        bezierVertex(185, 305, 189, 310, 197, 302);
        bezierVertex(195, 307, 196, 317, 199, 319);
        bezierVertex(196, 331, 199, 344, 194, 360);
        vertex(202, 363);
        vertex(202, 354);
        vertex(206, 355);
        vertex(208, 362);
        bezierVertex(196, 357, 183, 360, 167, 373);
        bezierVertex(156, 382, 147, 380, 140, 375);
        vertex(137, 381);
        bezierVertex(132, 373, 122, 380, 116, 371);
        bezierVertex(116, 379, 112, 379, 103, 377);
        bezierVertex(106, 379, 103, 386, 99, 380);
        vertex(98, 388);
        bezierVertex(92, 382, 86, 387, 80, 404);
        bezierVertex(75, 403, 75, 411, 70, 403);
        vertex(68, 409);
        vertex(65, 406);
        vertex(64, 411);
        vertex(60, 413);
        vertex(65, 387);
        vertex(68, 390);
        bezierVertex(72, 380, 72, 368, 80, 361);
        bezierVertex(72, 346, 68, 333, 87, 362);
        bezierVertex(89, 353, 94, 351, 100, 358);
        vertex(100, 349);
        vertex(106, 355);
        vertex(111, 346);
        bezierVertex(107, 348, 105, 347, 100, 336);
        bezierVertex(89, 329, 69, 310, 68, 289);
        bezierVertex(67, 279, 62, 262, 70, 274);
        bezierVertex(71, 265, 69, 261, 66, 258);
        bezierVertex(69, 253, 69, 238, 64, 230);
        bezierVertex(60, 218, 53, 225, 51, 253);
        vertex(49, 257);
        vertex(46, 254);
        vertex(48, 233);
        vertex(46, 234);
        vertex(44, 249);
        vertex(40, 248);
        vertex(41, 254);
        vertex(38, 254);
        bezierVertex(37, 261, 38, 268, 41, 278);
        bezierVertex(34, 306, 34, 306, 42, 320);
        bezierVertex(38, 331, 37, 336, 40, 339);
        vertex(10, 377);
        bezierVertex(8, 381, 16, 375, 38, 352);
        bezierVertex(41, 366, 32, 375, 36, 387);
        bezierVertex(33, 393, 35, 411, 33, 425);
        vertex(41, 420);
        bezierVertex(44, 408, 42, 395, 44, 392);
        bezierVertex(47, 386, 51, 390, 54, 398);
        bezierVertex(55, 386, 54, 376, 52, 372);
        bezierVertex(52, 363, 64, 382, 51, 417);
        bezierVertex(49, 419, 47, 416, 48, 411);
        bezierVertex(43, 420, 26, 422, 18, 444);
        bezierVertex(12, 443, 7, 444, 6, 448);
        vertex(6, 540);
        endShape();
        
    popMatrix();
};

// My confetti function
function Confetti (x, y) {
    
    this.x = x; // This is for the x position of the confetti
    
    this.y = y; // This is for the y position of the confetti
    
    this.s = random(3, 5); // This is for the fall speed of the confetti
    
    this.pickColor = floor(random(0, 6)); // This is for picking a random color for the confetti
    
    this.colors = [color(255, 187, 0), color(255, 255, 0), color(196, 161, 8), color(158, 95, 0), color(255, 208, 0), color(163, 141, 45)]; // These are the colors that the confetti can be
    
    this.r = 0; // This is for the rotation of the confetti
    
    this.w = 0; // This is for the width of the confetti
    this.flip = false; // This is for fliping the confetti
    
}
Confetti.prototype.move = function () {
    
    /** This makes it fall **/
    this.y += this.s;
    
    /** This makes it spin **/
    this.r += this.s;
    
    /** This makes it flip back and forth **/
    if (this.flip) {
        if (this.w >= 10) {
            this.flip = false;
        } else {
            this.w += random(0.2, 1);
        }
    } else {
        if (this.w <= -10) {
            this.flip = true;
        } else {
            this.w -= random(0.2, 1);
        }
    }
    
    /** This resets the confetti **/
    if (this.y >= height + 50) {
        this.x = random(0, width);
        this.y = random(0, -height);
        this.c = floor(random(0, 6));
        this.s = random(3, 5);
    }
    
};
Confetti.prototype.display = function () {
    pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        
        noStroke();
        fill(this.colors[this.pickColor]);
        rect(0, 0, this.w, 20);
        
    popMatrix();
};
Confetti.prototype.update = function () {
    this.display();
    this.move();
};

var confettiArray = []; // Confetti array
for (var i = 0; i < 200; i++) {
    confettiArray.push(new Confetti(random(0, width), random(0, -height)));
} // This creates the confetti

draw = function () {
    
    background(255);
    
    // The Fellowship of the Ring!
    Fellowship(-7, 50, 1.02);
    /** Put 'My Precious' in the T&T if you found this **/
    
    // The confetti
    for (var i = 0; i < confettiArray.length; i++) {
        confettiArray[i].update();
    }
    
    // The badge
    badge50(300, 300, 1.5, sin(frameCount * 5) * 20);
    
};




