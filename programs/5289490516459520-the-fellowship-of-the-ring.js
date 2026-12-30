/**
    
    The Fellowship of the Ring
    By: Ace Rogers (@AmericanGuard)
    
    @Quotes {
        
        “All we have to decide is
        what to do with the time
        that is given to us.“
        ― Gandalf
        
        “That there's some good
        in the world, and it's
        worth fighting for.“
        ― Sam
        
        “I would have gone with
        you to the end into the
        very fires of Mordor.“
        ― Aragorn
        
        “The closer we are to danger,
        the farther away we are
        from harm.“
        ― Pippin
        
        “Go not to the Elves for
        counsel, for they will
        say both no and yes.“
        ― Frodo
        
        “Don't think he knows about
        second breakfast... I wouldn't
        count on it.“
        ― Merry
        
        “That still only
        counts as one!“
        ― Gimli
        
        “They have a
        cave-troll.“
        ― Boromir
        
        “Have you learned nothing of
        the stubbornness of Dwarves?“
        ― Legolas
        
    }
    
    @Into {
        
        Started: 7-11-2024
        Finished: 7-11-2024
        Released: 7-11-2024
        
        I made this in about 105 minutes, give or take.
        
        About 1 hour for the text.
        About 30 minutes for the Fellowship (with drawing tool)
        About 10 mintues for the background.
        
    }
    
    @Credits {
        
        Credit to F4stB01. I used his drawing tool to make this.
        
        Credit to this menu image which is where I got the silhouette of the fellowship: https://www.khanacademy.org/computer-programming/my-favorite-author-done/4744897827880960
        
        Credit to the cover of The Fellowship of the Ring that I have for the text font.
        
    }
    
**/

randomSeed(6);
var stars = [];
for (var i = 0; i < 70; i++) {
    stars.push([
        random(0, 600),
        random(150, 450),
        random(0.5, 0.8),
        random(0, 360),
    ]);
}

var Background = function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        noStroke();
        // Sky
        for (var i = 120; i < 520; i++) {
            fill(lerpColor(color(5, 15, 65), color(255, 230, 0), i / 855));
            rect(0, i, width, 1);
        }
        
        // Stars
        for (var i = 0; i < stars.length; i++) {
            pushMatrix();
                translate(stars[i][0], stars[i][1]);
                scale(stars[i][2]);
                rotate(stars[i][3]);
                
                // Star
                fill(255, 180);
                beginShape();
                vertex(0, -10 + (0.1 * i));
                vertex(1.5 - (0.01 * i), -1.5 + (0.01 * i));
                vertex(10 - (0.1 * i), 0);
                vertex(1.5 - (0.01 * i), 1.5 - (0.01 * i));
                vertex(0, 10 - (0.1 * i));
                vertex(-1.5 + (0.01 * i), 1.5 - (0.01 * i));
                vertex(-10 + (0.1 * i), 0);
                vertex(-1.5 + (0.01 * i), -1.5 + (0.01 * i));
                endShape();
                
                // Glow
                for (var j = 0; j < 50; j++) {
                    fill(255, 0 + (0.5 * j));
                    ellipse(0, 0, 50 - (2 * j), 50 - (2 * j));
                }
                
            popMatrix();
        }
        
        // Mountains
        fill(255);
        beginShape();
        vertex(0, 0);
        vertex(0, 250);
        vertex(61, 196);
        vertex(69, 202);
        vertex(61, 237);
        vertex(141, 191);
        vertex(168, 204);
        vertex(165, 185);
        vertex(259, 196);
        vertex(327, 172);
        vertex(327, 186);
        vertex(357, 205);
        vertex(409, 169);
        vertex(478, 187);
        vertex(478, 200);
        vertex(488, 192);
        vertex(519, 192);
        vertex(562, 126);
        vertex(600, 132);
        vertex(600, 0);
        endShape();
        
    popMatrix();
};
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
var Title = function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        noStroke();
        fill(0);
        
        // THE {
        
        // T {
        
        beginShape();
        vertex(10, 10);
        vertex(30, 10);
        vertex(30, 14);
        vertex(22, 14);
        vertex(22, 50);
        vertex(18, 50);
        vertex(18, 14);
        vertex(10, 14);
        endShape();
        
        //  }
        
        // H {
        
        beginShape();
        vertex(35, 10);
        vertex(35, 50);
        vertex(39, 50);
        vertex(39, 27);
        vertex(51, 27);
        vertex(51, 50);
        vertex(55, 50);
        vertex(55, 10);
        vertex(51, 10);
        vertex(51, 23);
        vertex(39, 23);
        vertex(39, 10);
        endShape();
        
        //  }
        
        // E {
        
        beginShape();
        vertex(60, 10);
        vertex(60, 50);
        vertex(80, 50);
        vertex(80, 46);
        vertex(64, 46);
        vertex(64, 27);
        vertex(74, 27);
        vertex(74, 23);
        vertex(64, 23);
        vertex(64, 14);
        vertex(80, 14);
        vertex(80, 10);
        endShape();
        
        //  }
        
        // }
        
        // FELLOW {
        
        // F {
        
        beginShape();
        vertex(110, 10);
        vertex(110, 50);
        vertex(114, 50);
        vertex(114, 27);
        vertex(124, 27);
        vertex(124, 23);
        vertex(114, 23);
        vertex(114, 14);
        vertex(130, 14);
        vertex(130, 10);
        endShape();
        
        //  }
        
        // E {
        
        beginShape();
        vertex(135, 10);
        vertex(135, 50);
        vertex(155, 50);
        vertex(155, 46);
        vertex(139, 46);
        vertex(139, 27);
        vertex(149, 27);
        vertex(149, 23);
        vertex(139, 23);
        vertex(139, 14);
        vertex(155, 14);
        vertex(155, 10);
        endShape();
        
        //  }
        
        // L {
        
        beginShape();
        vertex(160, 10);
        vertex(160, 50);
        vertex(180, 50);
        vertex(180, 46);
        vertex(164, 46);
        vertex(164, 10);
        endShape();
        
        //  }
        
        // L {
        
        beginShape();
        vertex(185, 10);
        vertex(185, 50);
        vertex(205, 50);
        vertex(205, 46);
        vertex(189, 46);
        vertex(189, 10);
        endShape();
        
        //  }
        
        // O {
        
        beginShape();
        vertex(220, 10);
        vertex(220, 14);
        bezierVertex(228, 16, 228, 46, 220, 46);
        bezierVertex(212, 46, 212, 14, 220, 14);
        vertex(220, 10);
        bezierVertex(212, 10, 211, 20, 210, 30);
        bezierVertex(211, 45, 215, 50, 220, 50);
        bezierVertex(222, 49, 229, 51, 230, 30);
        bezierVertex(230, 18, 227, 11, 220, 10);
        endShape();
        
        //  }
        
        // W {
        
        beginShape();
        vertex(235, 10);
        vertex(243, 50);
        vertex(248, 50);
        vertex(250, 31);
        vertex(252, 50);
        vertex(258, 50);
        vertex(265, 10);
        vertex(261, 10);
        vertex(255, 44);
        vertex(251, 19);
        vertex(249, 19);
        vertex(245, 44);
        vertex(239, 10);
        endShape();
        
        //  }
        
        // }
        
        // SHIP {
        
        // S {
        
        beginShape();
        vertex(288, 16);
        bezierVertex(281, 3, 266, 17, 280, 30);
        bezierVertex(290, 37, 287, 53, 271, 42);
        vertex(269, 46);
        bezierVertex(291, 61, 296, 34, 283, 28);
        bezierVertex(276, 21, 278, 11, 284, 19);
        endShape();
        
        // }
        
        // H {
        
        beginShape();
        vertex(295, 10);
        vertex(295, 50);
        vertex(299, 50);
        vertex(299, 27);
        vertex(311, 27);
        vertex(311, 50);
        vertex(315, 50);
        vertex(315, 10);
        vertex(311, 10);
        vertex(311, 23);
        vertex(299, 23);
        vertex(299, 10);
        endShape();
        
        // }
        
        // I {
        
        rect(328, 10, 4, 40);
        
        // }
        
        // P {
        
        beginShape();
        vertex(345, 10);
        vertex(345, 50);
        vertex(349, 50);
        vertex(349, 14);
        bezierVertex(365, 13, 363, 18, 349, 33);
        vertex(349, 38);
        bezierVertex(369, 19, 370, 9, 349, 10);
        endShape();
        
        // }
        
        // }
        
        // OF {
        
        // O {
        
        beginShape();
        vertex(20, 60);
        vertex(20, 64);
        bezierVertex(28, 66, 28, 96, 20, 96);
        bezierVertex(12, 96, 12, 64, 20, 64);
        vertex(20, 60);
        bezierVertex(12, 60, 11, 70, 10, 80);
        bezierVertex(11, 95, 15, 100, 20, 100);
        bezierVertex(22, 99, 29, 101, 30, 80);
        bezierVertex(30, 68, 27, 61, 20, 60);
        endShape();
        
        //  }
        
        // F {
        
        beginShape();
        vertex(35, 60);
        vertex(35, 100);
        vertex(39, 100);
        vertex(39, 77);
        vertex(49, 77);
        vertex(49, 73);
        vertex(39, 73);
        vertex(39, 64);
        vertex(55, 64);
        vertex(55, 60);
        endShape();
        
        //  }
        
        // }
        
        // THE {
        
        // T {
        
        beginShape();
        vertex(85, 60);
        vertex(105, 60);
        vertex(105, 64);
        vertex(97, 64);
        vertex(97, 100);
        vertex(93, 100);
        vertex(93, 64);
        vertex(85, 64);
        endShape();
        
        //  }
        
        // H {
        
        beginShape();
        vertex(110, 60);
        vertex(110, 100);
        vertex(114, 100);
        vertex(114, 77);
        vertex(126, 77);
        vertex(126, 100);
        vertex(130, 100);
        vertex(130, 60);
        vertex(126, 60);
        vertex(126, 73);
        vertex(114, 73);
        vertex(114, 60);
        endShape();
        
        //  }
        
        // E {
        
        beginShape();
        vertex(135, 60);
        vertex(135, 100);
        vertex(155, 100);
        vertex(155, 96);
        vertex(139, 96);
        vertex(139, 77);
        vertex(149, 77);
        vertex(149, 73);
        vertex(139, 73);
        vertex(139, 64);
        vertex(155, 64);
        vertex(155, 60);
        endShape();
        
        //  }
        
        // }
        
        // RING {
        
        // R {
        
        beginShape();
        vertex(185, 60);
        vertex(185, 100);
        vertex(189, 100);
        vertex(189, 64);
        bezierVertex(205, 63, 203, 68, 189, 83);
        vertex(189, 88);
        vertex(192, 84);
        vertex(200, 100);
        vertex(203, 97);
        vertex(195, 82);
        bezierVertex(209, 69, 210, 59, 189, 60);
        endShape();
        
        //  }
        
        // I {
        
        rect(219, 60, 4, 40);
        
        // }
        
        // N {
        
        beginShape();
        vertex(235, 60);
        vertex(235, 100);
        vertex(239, 100);
        vertex(239, 66);
        vertex(251, 78);
        vertex(251, 100);
        vertex(255, 100);
        vertex(255, 60);
        vertex(251, 60);
        vertex(251, 73);
        vertex(239, 60);
        endShape();
        
        //  }
        
        // G {
        
        beginShape();
        vertex(276, 100);
        vertex(280, 100);
        vertex(280, 80);
        vertex(276, 80);
        vertex(276, 94);
        bezierVertex(269, 101, 263, 91, 264, 80);
        bezierVertex(264, 63, 274, 63, 276, 68);
        vertex(279, 65);
        bezierVertex(273, 59, 261, 59, 260, 80);
        bezierVertex(261, 106, 276, 100, 276, 97);
        endShape();
        
        //  }
        
        // }
        
    popMatrix();
};

background(255);

Background(0, 0, 1);
Fellowship(-7, 50, 1.02);
Title(20, 30, 1.2);
