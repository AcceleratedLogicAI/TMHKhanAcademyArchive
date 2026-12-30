/**
    
    This is my first anime art.
    
    Note For Judges {
        
        Yes, this is air themed and let me tell you why:
        First, she's breathing. And people breathe air.
        Second, her hair is blowing in the wind. And wind is just air that's moving.
        And third, there's air floating around the graphic. :P
        
        And for this being updated after the deadline. All I did was remove a comment above and added a mouth. So I hope this doesn't take away points.
        
        NEW message for judges:
        The reason it was saved resently was because I accidentally hit the save button instead of the restart button to fix Oh Noes. XP
        
    }
    
    @Log {
        
        1-24-2024:
         * Did her bent leg (20m).
         * Did her dangling leg (18m).
         * Did her arm and hand (17m).
         * Did her skirt (18m 30s).
         * Did her shirt (19m 30s).
         * Did her head (5m 30s).
         * Did her dangling leg animation (5m).
         * Started on her hair (so far 47m 30s).
         * 
         * Total Time Today: 2h 31m
        
        1-25-2024
         * It doesn't seem like I'll have much time to work on this today. :/
         * 
         * Total Time Today: 0m
        
        1-26-2024
         * Finished her hair (47m 30s it took to finish [1h 35m total]).
         * 
         * Total Time Today: 47m 30s
        
        1-27-2024
         * Did her pellow (6m 20s).
         * Did her book (13m).
         * Did the trunk and branch of the tree (28m 20s).
         * Did the lighting on her shirt (12m)
         * 
         * Total Time Today: 59m 40s
        
        1-28-2024
         * Did her shirt details and collar (35m 30s).
         * 
         * Total Time Today: 35m 30s
        
        1-29-2024
         * Finished her designs and bow on shirt (26m 30s [1h 0m 30s total]).
         * Did her skirt design, lighting and shading (50m).
         * Did her eye lash (1m).
         * Did her skin shading and lighting (10m 20s).
         * Did her hair animation (14m 30s).
         * Did the tree design and lighting (35m).
         * Did the pellow lighting (1m 30s).
         * Did her breathing animation (8m 15s).
         * Did her ear (2m).
         * Did her hair lining, hair bow, and lighting (21m).
         * Did the air specks (5m).
         * Did the leaves (16m)
         * 
         * Total Time Today: 2h 21m 05s
        
        Total Time: 8 hour, 04 minutes, and 45 seconds of on and off work.
        
    }
    
    @Credits {
        
        Credit to this image that Lazerwolf was so kind to get for me. Thanks a ton Lazerwolf!
        
        https://www.khanacademy.org/computer-programming/spin-off-of-aureia-homepage/6624803013443584
        
    }
    
**/

smooth();
randomSeed(1);

/** Air array **/
var air = [];
for (var i = 0; i < 450; i++) {
    air.push([
        random(40, 567), // Air x
        random(40, 567), // Air y
        random(0.5, 2.5), // Air speed
        random(4, 10), // Air movement amount (for sin())
    ]);
}

/** This is for the lines and arcs on the tree **/
var branchLines = [
    [39, 456, 57, 383],
    [42, 513, 57, 426],
    [44, 464, 52, 426],
    [45, 405, 52, 361],
    [68, 414, 127, 370],
    [116, 358, 165, 335],
    [144, 371, 230, 343],
    [81, 396, 117, 349],
    [64, 373, 83, 321],
    [64, 258, 73, 293],
    [67, 342, 73, 298],
    [84, 365, 105, 336],
    [112, 333, 177, 307],
    [92, 303, 177, 289],
    [119, 317, 210, 293],
    [56, 326, 45, 307],
    [55, 315, 45, 256],
    [64, 293, 57, 175],
    [50, 218, 45, 138],
    [68, 218, 65, 116],
    [61, 168, 45, 116],
    [57, 141, 62, 111],
    [55, 123, 51, 111],
    [44, 108, 64, 66],
    [44, 90, 49, 43],
    [50, 70, 89, 43],
    [56, 55, 68, 38],
    [82, 55, 128, 38],
    [72, 115, 83, 85],
    [64, 107, 83, 62],
    [88, 91, 132, 49],
    [97, 77, 92, 58],
    [101, 66, 119, 48],
    [308, 288, 371, 300],
    [308, 337, 371, 362],
    [372, 373, 395, 362],
    [372, 350, 404, 357],
    [326, 298, 383, 346],
    [322, 332, 376, 346],
    [392, 345, 476, 289],
    [405, 345, 476, 331],
    [425, 337, 476, 301],
    [425, 316, 476, 215],
    [438, 306, 495, 215],
    [563, 178, 480, 252],
    [558, 194, 508, 283],
    [535, 208, 491, 327],
    [563, 238, 513, 303],
];
var branchArcs = [
    [40, 345, 38, 38, -89, 30],
    [40, 345, 30, 30, -89, 90],
    [40, 345, 20, 20, -89, 90],
    [146, 438, 119, 98, -160, -90],
    [87, 465, 64, 98, -160, -90],
    [81, 322, 39, 64, -179, -90],
    [108, 362, 51, 89, -156, -90],
    [88, 418, 51, 89, -156, -90],
    [180, 401, 131, 102, -136, -90],
    [37, 277, 37, 135, -86, -8],
    [91, 163, 37, 135, -179, -90],
    [100, 75, 37, 35, 0, 90],
    [119, 39, 37, 62, 0, 90],
    [91, 110, 64, 102, -179, -115],
    [307, 377, 121, 50, -90, -10],
    [386, 299, 79, 52, 25, 124],
    [472, 227, 79, 96, 13, 90],
    [509, 209, 79, 140, 13, 90],
    [558, 313, 59, 81, -154, -90],
];
/** This is for the lighting on the tree **/
var branchEllipse = [
    [60, 212, 5, 78],
    [68, 162, 9, 78],
    [68, 241, 5, 33],
    [67, 221, 5, 23],
    [70, 207, 5, 23],
    [65, 204, 4, 9],
    [45, 236, 6, 34],
    [52, 253, 9, 51],
    [55, 222, 5, 12],
    [52, 207, 5, 23],
    [55, 195, 5, 17],
    [59, 172, 5, 17],
    [63, 161, 5, 17],
    [63, 190, 5, 7],
    [71, 163, 11, 71],
    [126, 294, 51, 8],
    [153, 290, 34, 7],
    [114, 300, 34, 10],
];

/** This is for the leaves that are on the tree **/
var leaves = [
    [75, 561, -140, color(58, 107, 81)],
    [38, 511, -101, color(68, 138, 100)],
    [41, 561, -137, color(31, 97, 63)],
    [93, 104, -9, color(31, 97, 63)],
    [195, 38, 18, color(31, 97, 63)],
    [351, 57, 43, color(31, 97, 63)],
    [463, 47, -14, color(31, 97, 63)],
    [555, 39, 35, color(31, 97, 63)],
    [515, 39, -17, color(68, 138, 100)],
    [410, 54, 3, color(68, 138, 100)],
    [460, 39, 40, color(68, 138, 100)],
    [219, 39, -23, color(68, 138, 100)],
    [150, 39, -23, color(68, 138, 100)],
    [135, 72, 3, color(68, 138, 100)],
    [86, 98, -44, color(68, 138, 100)],
    [327, 38, -44, color(68, 138, 100)],
    [144, 83, -55, color(58, 107, 81)],
    [133, 110, 7, color(58, 107, 81)],
    [216, 38, -1, color(58, 107, 81)],
    [382, 38, 18, color(58, 107, 81)],
    [395, 38, -31, color(58, 107, 81)],
    [502, 38, 23, color(58, 107, 81)],
];

/** Graphic functions **/
var girl = function () {
    
    strokeWeight(1);
    
    /** Her bent leg **/
    stroke(180, 138, 111);
    fill(209, 167, 140);
    beginShape();
    vertex(222, 228);
    bezierVertex(196, 250, 174, 252, 125, 266);
    bezierVertex(108, 271, 104, 274, 103, 282);
    bezierVertex(100, 296, 85, 296, 82, 282);
    bezierVertex(78, 269, 66, 265, 62, 262);
    bezierVertex(52, 252, 54, 243, 52, 235);
    bezierVertex(50, 229, 54, 229, 57, 230);
    bezierVertex(58, 229, 60, 229, 61, 232);
    bezierVertex(62, 230, 64, 233, 64, 236);
    bezierVertex(65, 234, 66, 239, 67, 243);
    bezierVertex(67, 251, 74, 251, 83, 253);
    bezierVertex(108, 256, 118, 245, 151, 229);
    vertex(198, 204);
    bezierVertex(230, 186, 216, 189, 243, 204);
    bezierVertex(238, 209, 234, 220, 228, 232);
    endShape(CLOSE);
    
    // Lighting
    noStroke();
    fill(227, 196, 177);
    beginShape();
    vertex(243, 204);
    bezierVertex(230, 193, 221, 189, 220, 191);
    bezierVertex(235, 199, 221, 198, 243, 208);
    endShape(CLOSE);
    
    beginShape();
    vertex(57, 230);
    bezierVertex(58, 229, 60, 229, 61, 232);
    bezierVertex(62, 230, 64, 233, 64, 236);
    bezierVertex(65, 234, 66, 239, 67, 243);
    bezierVertex(67, 251, 74, 251, 83, 253);
    bezierVertex(108, 256, 118, 245, 151, 229);
    bezierVertex(111, 256, 106, 257, 91, 257);
    bezierVertex(76, 256, 61, 257, 57, 230);
    endShape(CLOSE);
    
    stroke(186, 147, 123);
    line(58, 236, 57, 230);
    line(61, 236, 61, 232);
    line(64, 238, 64, 235);
    
    /** Her knee **/
    stroke(180, 138, 111);
    fill(209, 167, 140);
    beginShape();
    vertex(198, 339);
    bezierVertex(176, 381, 171, 355, 168, 336);
    bezierVertex(162, 312, 167, 322, 190, 304);
    bezierVertex(193, 317, 199, 323, 204, 335);
    endShape(CLOSE);
    
    /** Her dangling leg (animated) **/
    pushMatrix();
        translate(198, 339);
        rotate(sin(frameCount * 1) * 4);
        
        pushMatrix();
            translate(-198, -339);
            
            fill(209, 167, 140);
            beginShape();
            vertex(198, 339);
            bezierVertex(196, 344, 203, 352, 204, 374);
            bezierVertex(206, 407, 193, 407, 202, 473);
            bezierVertex(219, 489, 213, 497, 203, 502);
            bezierVertex(177, 514, 189, 534, 170, 537);
            bezierVertex(168, 541, 165, 540, 164, 539);
            bezierVertex(157, 541, 158, 532, 163, 533);
            bezierVertex(165, 520, 170, 529, 174, 503);
            bezierVertex(179, 480, 182, 495, 182, 453);
            bezierVertex(176, 381, 171, 355, 168, 336);
            endShape();
            
            // Shading
            noStroke();
            fill(191, 153, 130);
            beginShape();
            vertex(203, 502);
            bezierVertex(177, 514, 189, 534, 170, 537);
            bezierVertex(168, 541, 165, 540, 164, 539);
            bezierVertex(193, 514, 175, 514, 203, 502);
            endShape();
            
            // Lighting
            fill(227, 196, 177);
            beginShape();
            vertex(211, 495);
            bezierVertex(210, 485, 205, 486, 207, 478);
            bezierVertex(219, 489, 213, 497, 211, 495);
            endShape();
            
        popMatrix();
        
    popMatrix();
    
    /** Skirt **/
    stroke(49, 59, 75);
    fill(68, 78, 94);
    beginShape();
    vertex(354, 244);
    bezierVertex(354, 265, 361, 263, 360, 283);
    bezierVertex(350, 286, 349, 288, 345, 293);
    bezierVertex(331, 321, 325, 368, 323, 411);
    bezierVertex(313, 418, 294, 406, 290, 412);
    bezierVertex(282, 411, 267, 403, 263, 396);
    bezierVertex(266, 391, 237, 381, 239, 376);
    bezierVertex(206, 346, 189, 323, 185, 282);
    bezierVertex(199, 278, 209, 276, 217, 277);
    bezierVertex(221, 248, 222, 233, 241, 203);
    bezierVertex(267, 224, 271, 215, 274, 224);
    bezierVertex(284, 236, 278, 223, 290, 236);
    bezierVertex(297, 236, 301, 234, 314, 242);
    bezierVertex(336, 245, 326, 247, 354, 242 - sin(frameCount * 1) * 2);
    endShape();
    
    /** Lighting of skirt **/
    noStroke();
    fill(134, 143, 156);
    beginShape();
    vertex(323, 411);
    bezierVertex(318, 414, 316, 413, 314, 413);
    bezierVertex(317, 392, 316, 402, 325, 393);
    endShape();
    
    beginShape();
    vertex(354, 242 - sin(frameCount * 1) * 2);
    bezierVertex(284, 248, 311, 238, 286, 239);
    bezierVertex(270, 235, 265, 224, 253, 224);
    bezierVertex(272, 219, 229, 215, 241, 203);
    bezierVertex(267, 224, 271, 215, 274, 224);
    bezierVertex(284, 236, 278, 223, 290, 236);
    bezierVertex(297, 236, 301, 234, 314, 242);
    bezierVertex(336, 245, 326, 247, 354, 244);
    endShape();
    
    /** Design on skirt **/
    noFill();
    stroke(52, 68, 92);
    beginShape();
    vertex(321, 254);
    bezierVertex(307, 251, 294, 261, 275, 266);
    bezierVertex(245, 271, 202, 289, 189, 304);
    endShape();
    
    beginShape();
    vertex(318, 250);
    bezierVertex(307, 252, 294, 248, 274, 258);
    bezierVertex(257, 262, 253, 263, 218, 284);
    endShape();
    
    beginShape();
    vertex(330, 266);
    bezierVertex(307, 285, 294, 271, 274, 285);
    bezierVertex(260, 294, 233, 293, 220, 302);
    endShape();
    
    beginShape();
    vertex(333, 268);
    bezierVertex(307, 291, 294, 290, 250, 324);
    endShape();
    
    beginShape();
    vertex(304, 289);
    bezierVertex(289, 347, 290, 315, 262, 359);
    endShape();
    
    beginShape();
    vertex(328, 272);
    bezierVertex(313, 295, 320, 299, 296, 316);
    bezierVertex(320, 297, 337, 287, 344, 284);
    bezierVertex(332, 297, 344, 287, 322, 318);
    endShape();
    
    beginShape();
    vertex(347, 282);
    bezierVertex(337, 295, 346, 290, 338, 300);
    bezierVertex(314, 324, 308, 340, 294, 364);
    endShape();
    
    beginShape();
    vertex(327, 363);
    bezierVertex(330, 347, 321, 338, 321, 319);
    bezierVertex(311, 361, 303, 383, 292, 410);
    endShape();
    
    beginShape();
    vertex(226, 269);
    vertex(238, 269);
    bezierVertex(255, 250, 262, 259, 274, 252);
    bezierVertex(281, 248, 289, 245, 315, 246);
    endShape();
    
    beginShape();
    vertex(258, 256);
    bezierVertex(265, 249, 277, 239, 280, 239);
    bezierVertex(278, 238, 276, 231, 280, 229);
    endShape();
    
    line(217, 276, 218, 281);
    line(227, 232, 245, 245);
    line(280, 239, 298, 245);
    line(298, 241, 313, 242);
    
    /** Shading of skirt **/
    fill(49, 59, 75);
    beginShape();
    vertex(290, 412);
    bezierVertex(282, 411, 267, 403, 263, 396);
    bezierVertex(266, 391, 237, 381, 239, 376);
    bezierVertex(295, 404, 239, 381, 290, 412);
    endShape();
    
    /** Book **/
    fill(84, 55, 41);
    beginShape();
    vertex(285, 186);
    vertex(291, 176);
    vertex(297, 174);
    vertex(334, 242);
    vertex(315, 245);
    vertex(285, 186);
    vertex(293, 183);
    vertex(323, 243);
    endShape();
    
    /** Page **/
    stroke(125, 110, 100);
    fill(150, 136, 126);
    quad(293, 181, 320, 166, 354, 229, 328, 240);
    
    noStroke();
    fill(186, 163, 147);
    quad(310, 172, 320, 166, 354, 229, 349, 232);
    
    /** Pages **/
    stroke(125, 110, 100);
    fill(150, 136, 126);
    beginShape();
    vertex(287, 184);
    vertex(292, 176);
    vertex(298, 175);
    vertex(294, 180);
    vertex(300, 180);
    vertex(330, 240);
    vertex(323, 242);
    vertex(323, 242);
    vertex(294, 182);
    endShape(CLOSE);
    
    /** Her arm & hand **/
    stroke(180, 138, 111);
    fill(209, 167, 140);
    beginShape();
    vertex(364, 302);
    bezierVertex(345, 278, 330, 263, 318, 249);
    bezierVertex(316, 247, 315, 244, 317, 243);
    bezierVertex(316, 238, 311, 234, 310, 227);
    bezierVertex(313, 227, 315, 234, 318, 238);
    bezierVertex(320, 239, 313, 224, 314, 221);
    bezierVertex(321, 225, 317, 236, 331, 240);
    bezierVertex(335, 242, 318, 224, 329, 230);
    bezierVertex(340, 242, 341, 237, 341, 245);
    bezierVertex(343, 262, 351, 260, 374, 285);
    bezierVertex(366, 294, 366, 295, 364, 302);
    bezierVertex(366, 294, 366, 295, 364, 302);
    endShape();
    
    // Lighting
    noStroke();
    fill(227, 196, 177);
    beginShape();
    vertex(356, 268);
    bezierVertex(333, 256, 341, 245, 336, 236);
    bezierVertex(340, 242, 341, 237, 341, 245);
    bezierVertex(343, 262, 351, 260, 356, 268);
    endShape();
    
    /** Her head **/
    stroke(180, 138, 111);
    fill(209, 167, 140);
    beginShape();
    vertex(464, 224);
    bezierVertex(454, 199, 443, 198, 435, 196);
    bezierVertex(432, 187, 437, 178, 439, 168);
    vertex(448, 168);
    bezierVertex(457, 143, 459, 139, 479, 136);
    endShape(CLOSE);
    
    /** Eye lash **/
    noStroke();
    // Eye lash
    fill(0);
    triangle(450, 170, 451, 167, 461, 169);
    
    /** Shirt **/
    stroke(131, 115, 105);
    fill(150, 136, 126);
    beginShape();
    vertex(354, 244);
    bezierVertex(354, 259, 359, 258, 359, 271);
    vertex(374, 285);
    bezierVertex(360, 296, 359, 313, 376, 319);
    bezierVertex(381, 316, 383, 326, 388, 321);
    bezierVertex(396, 319, 401, 316, 400, 313);
    bezierVertex(405, 315, 421, 291, 438, 272);
    bezierVertex(452, 262, 454, 255, 454, 244);
    bezierVertex(466, 244, 469, 234, 469, 231);
    bezierVertex(454, 222, 440, 214, 428, 217);
    bezierVertex(397, 222, 406, 204 - sin(frameCount * 1) * 2, 379, 228 - sin(frameCount * 1) * 2);
    bezierVertex(360, 247 - sin(frameCount * 1) * 2, 366, 228 - sin(frameCount * 1) * 2, 354, 242 - sin(frameCount * 1) * 2);
    endShape();
    
    /** Collar **/
    beginShape();
    vertex(457, 249);
    bezierVertex(453, 223, 438, 237, 423, 218);
    bezierVertex(448, 212, 440, 214, 465, 229);
    endShape();
    
    /** Lighting on shirt **/
    noStroke();
    fill(219, 197, 182);
    beginShape();
    vertex(373, 247);
    bezierVertex(364, 259, 362, 252, 360, 246);
    bezierVertex(362, 245, 365, 244, 369, 246);
    bezierVertex(371, 241, 378, 237, 373, 239);
    bezierVertex(367, 247, 359, 240, 354, 242 - sin(frameCount * 1) * 2);
    bezierVertex(366, 228 - sin(frameCount * 1) * 2, 360, 247 - sin(frameCount * 1) * 2, 379, 228 - sin(frameCount * 1) * 2);
    bezierVertex(390, 219 - sin(frameCount * 1) * 2, 395, 212 - sin(frameCount * 1) * 2, 402, 216 - sin(frameCount * 1) * 2);
    bezierVertex(410, 221, 415, 220, 398, 227);
    bezierVertex(394, 228, 392, 230, 386, 230);
    bezierVertex(409, 208, 387, 230, 382, 230);
    bezierVertex(384, 236, 375, 241, 372, 245);
    endShape(CLOSE);
    
    /** Design on shirt **/
    noFill();
    stroke(131, 115, 105);
    beginShape();
    vertex(374, 285);
    bezierVertex(380, 281, 388, 284, 389, 287);
    bezierVertex(392, 278, 401, 284, 409, 262);
    vertex(417, 255);
    bezierVertex(422, 241, 424, 248, 427, 236);
    endShape();
    
    beginShape();
    vertex(446, 253);
    bezierVertex(446, 251, 449, 247, 445, 246);
    bezierVertex(434, 245, 429, 249, 417, 255);
    bezierVertex(424, 245, 431, 241, 436, 239);
    endShape();
    
    line(362, 263, 358, 255);
    
    fill(0, 50);
    beginShape();
    vertex(439, 246);
    bezierVertex(426, 251, 416, 265, 409, 262);
    bezierVertex(413, 263, 426, 244, 439, 246);
    endShape();
    
    /** Bow on shirt **/
    stroke(20, 50, 100);
    fill(44, 73, 120);
    beginShape();
    vertex(406, 210);
    bezierVertex(414, 211, 420, 214, 427, 218);
    bezierVertex(442, 227, 452, 227, 460, 234);
    vertex(460, 234);
    vertex(460, 237);
    bezierVertex(455, 230, 433, 225, 424, 218);
    vertex(423, 220);
    vertex(428, 223);
    bezierVertex(405, 245, 421, 225, 408, 256);
    bezierVertex(407, 255, 405, 253, 403, 256);
    bezierVertex(402, 251, 401, 251, 398, 252);
    vertex(405, 237);
    bezierVertex(400, 238, 397, 241, 392, 245);
    vertex(383, 242);
    bezierVertex(391, 237, 397, 228, 415, 226);
    bezierVertex(416, 226, 414, 223, 415, 221);
    bezierVertex(413, 220, 408, 218, 405, 219);
    endShape(CLOSE);
    
    beginShape();
    vertex(377, 318);
    bezierVertex(371, 305, 370, 312, 386, 285);
    bezierVertex(387, 284, 393, 289, 387, 288);
    bezierVertex(375, 315, 375, 301, 379, 318);
    endShape(CLOSE);
    
    noFill();
    beginShape();
    vertex(375, 319);
    bezierVertex(368, 305, 367, 312, 384, 283);
    endShape();
    
    // Shading
    noStroke();
    fill(0, 50);
    beginShape();
    vertex(389, 286);
    bezierVertex(390, 304, 380, 309, 386, 321);
    bezierVertex(386, 304, 389, 314, 388, 314);
    bezierVertex(389, 318, 395, 312, 388, 307);
    bezierVertex(388, 304, 391, 296, 390, 289);
    bezierVertex(394, 298, 393, 301, 395, 309);
    bezierVertex(397, 302, 394, 291, 391, 284);
    endShape();
    
    beginShape();
    vertex(404, 271);
    bezierVertex(390, 266, 380, 263, 377, 258);
    bezierVertex(384, 261, 392, 265, 406, 268);
    endShape();
    
    /** Pellow **/
    stroke(100, 100, 100);
    fill(129, 132, 133);
    beginShape();
    vertex(536, 168);
    bezierVertex(532, 167, 480, 198, 476, 247);
    bezierVertex(541, 217, 534, 216, 560, 163);
    bezierVertex(565, 152, 548, 157, 532, 158);
    endShape(CLOSE);
    
    // Lighting of Pellow
    fill(201, 201, 201);
    beginShape();
    vertex(536, 168);
    bezierVertex(578, 152, 555, 155, 532, 158);
    endShape(CLOSE);
    
    /** Her hair **/
    noStroke();
    fill(84, 55, 41);
    beginShape();
    vertex(448, 168);
    bezierVertex(444, 147, 449, 149, 462, 136);
    bezierVertex(475, 125, 528, 123, 536, 168);
    bezierVertex(504, 189, 504, 190, 492, 208);
    bezierVertex(486, 217, 475, 234, 478, 244);
    bezierVertex(492, 279, 502, 258, 505, 319);
    vertex(505 + sin(frameCount * 4) * 6, 377);
    bezierVertex(509, 353, 510, 335, 509, 318);
    bezierVertex(508, 303, 503, 284, 503, 267);
    bezierVertex(503, 255, 480, 255, 481, 224);
    vertex(486, 217);
    bezierVertex(484, 229, 480, 246, 500, 254);
    bezierVertex(497, 250, 494, 243, 490, 241);
    bezierVertex(494, 240, 501, 235, 505, 233);
    bezierVertex(528, 255, 514 + sin(frameCount * 4) * 4, 327, 506 + sin(frameCount * 4) * 6, 384);
    bezierVertex(505 + sin(frameCount * 4) * 6, 401, 511 + sin(frameCount * 4) * 6, 438, 491 + sin(frameCount * 4) * 6, 468);
    bezierVertex(483 + sin(frameCount * 4) * 6, 481, 479 + sin(frameCount * 4) * 6, 484, 468 + sin(frameCount * 4) * 6, 476);
    bezierVertex(480 + sin(frameCount * 4) * 6, 479, 479 + sin(frameCount * 4) * 6, 480, 488 + sin(frameCount * 4) * 6, 468);
    bezierVertex(498 + sin(frameCount * 4) * 6, 456, 505 + sin(frameCount * 4) * 6, 412, 500 + sin(frameCount * 3) * 4, 382);
    bezierVertex(499 + sin(frameCount * 3) * 4, 388, 500 + sin(frameCount * 3) * 4, 412, 493 + sin(frameCount * 3) * 4, 422);
    bezierVertex(499 + sin(frameCount * 3) * 4, 400, 500 + sin(frameCount * 3) * 4, 366, 492 + sin(frameCount * 2) * 5, 326);
    bezierVertex(494 + sin(frameCount * 2) * 5, 400, 488 + sin(frameCount * 2) * 4, 366, 493 + sin(frameCount * 2) * 4, 425);
    bezierVertex(494 + sin(frameCount * 2) * 5, 467, 489 + sin(frameCount * 2) * 4, 458, 493 + sin(frameCount * 2) * 4, 475);
    bezierVertex(496 + sin(frameCount * 2) * 5, 491, 492 + sin(frameCount * 2) * 4, 483, 503 + sin(frameCount * 2) * 4, 497);
    bezierVertex(489 + sin(frameCount * 2) * 5, 491, 485 + sin(frameCount * 2) * 4, 483, 488 + sin(frameCount * 2) * 5, 473);
    bezierVertex(492 + sin(frameCount * 2) * 5, 466, 485 + sin(frameCount * 2) * 5, 453, 488 + sin(frameCount * 2) * 5, 436);
    bezierVertex(486 + sin(frameCount * 2) * 5, 466, 485 + sin(frameCount * 2) * 5, 453, 488 + sin(frameCount * 2) * 5, 476);
    bezierVertex(479 + sin(frameCount * 2) * 5, 473, 484 + sin(frameCount * 2) * 5, 453, 485 + sin(frameCount * 2) * 5, 440);
    bezierVertex(485 + sin(frameCount * 2) * 5, 415, 488 + sin(frameCount * 2) * 5, 417, 485 + sin(frameCount * 4) * 3, 405);
    bezierVertex(480 + sin(frameCount * 4) * 5, 423, 472 + sin(frameCount * 4) * 5, 443, 478 + sin(frameCount * 4) * 5, 452);
    bezierVertex(471 + sin(frameCount * 4) * 5, 445, 474 + sin(frameCount * 4) * 5, 450, 469 + sin(frameCount * 4) * 3, 438);
    bezierVertex(467 + sin(frameCount * 4) * 5, 448, 465 + sin(frameCount * 4) * 5, 480, 473 + sin(frameCount * 4) * 5, 489);
    bezierVertex(480 + sin(frameCount * 5) * 5, 494, 482 + sin(frameCount * 4) * 5, 499, 488 + sin(frameCount * 4) * 5, 499);
    bezierVertex(485 + sin(frameCount * 5) * 5, 501, 479 + sin(frameCount * 5) * 5, 501, 471 + sin(frameCount * 4) * 5, 490);
    bezierVertex(464 + sin(frameCount * 4) * 5, 479, 460 + sin(frameCount * 4) * 5, 484, 460 + sin(frameCount * 4) * 5, 474);
    bezierVertex(460 + sin(frameCount * 4) * 5, 468, 454 + sin(frameCount * 4) * 5, 462, 454 + sin(frameCount * 4) * 5, 455);
    bezierVertex(457 + sin(frameCount * 5) * 5, 431, 454 + sin(frameCount * 4) * 5, 432, 457, 415);
    bezierVertex(453 + sin(frameCount * 3) * 5, 412, 450 + sin(frameCount * 3) * 5, 441, 455 + sin(frameCount * 3) * 5, 448);
    bezierVertex(457 + sin(frameCount * 3) * 5, 456, 461 + sin(frameCount * 3) * 5, 454, 462 + sin(frameCount * 3) * 5, 453);
    bezierVertex(459 + sin(frameCount * 3) * 5, 460, 454 + sin(frameCount * 3) * 5, 457, 449 + sin(frameCount * 3) * 5, 450);
    bezierVertex(448 + sin(frameCount * 3) * 5, 453, 447 + sin(frameCount * 3) * 5, 453, 442 + sin(frameCount * 3) * 5, 456);
    bezierVertex(445 + sin(frameCount * 3) * 5, 452, 448 + sin(frameCount * 3) * 5, 445, 448 + sin(frameCount * 3) * 5, 441);
    bezierVertex(436 + sin(frameCount * 3) * 5, 415, 438, 385, 437, 350);
    vertex(442, 348);
    bezierVertex(444 + sin(frameCount * 3) * 5, 488, 448 + sin(frameCount * 3) * 5, 385, 447, 346);
    bezierVertex(446, 326, 455, 305, 448, 264);
    vertex(452, 259);
    vertex(456, 263);
    bezierVertex(457, 246, 452, 244, 449, 234);
    bezierVertex(440, 211, 453, 203, 464, 170);
    bezierVertex(463, 160, 463, 153, 465, 147);
    bezierVertex(452, 160, 455, 155, 448, 168);
    endShape();
    
    /** Hair Lighting **/
    noStroke();
    fill(117, 83, 67);
    beginShape();
    vertex(462, 136);
    bezierVertex(475, 125, 528, 123, 536, 168);
    bezierVertex(530, 161, 528, 154, 522, 154);
    bezierVertex(517, 161, 528, 140, 501, 145);
    bezierVertex(505, 147, 493, 123, 478, 139);
    bezierVertex(481, 143, 478, 127, 468, 139);
    bezierVertex(466, 143, 469, 131, 462, 136);
    endShape();
    
    /** Lines on hair **/
    noFill();
    stroke(61, 40, 28);
    beginShape();
    vertex(464, 188);
    bezierVertex(462, 205, 459, 211, 462, 222);
    bezierVertex(467, 204, 468, 207, 474, 194);
    endShape();
    
    beginShape();
    vertex(464, 258);
    bezierVertex(466, 282, 459, 291, 453, 345);
    endShape();
    
    beginShape();
    vertex(458 + sin(frameCount * 3) * 5, 397);
    bezierVertex(466, 338, 462, 347, 460, 325);
    bezierVertex(462, 338, 469, 370, 476 + sin(frameCount * 4) * 5, 410);
    endShape();
    
    beginShape();
    vertex(475, 268);
    bezierVertex(493, 312, 466, 317, 478 + sin(frameCount * 2) * 5, 351);
    endShape();
    
    line(461, 219, 469, 194);
    
    /** Bow in hair **/
    stroke(20, 50, 100);
    fill(44, 73, 120);
    beginShape();
    vertex(485, 167);
    bezierVertex(480, 171, 480, 169, 479, 175);
    vertex(485, 178);
    bezierVertex(492, 173, 489, 172, 495, 169);
    bezierVertex(498, 173, 502, 176, 501, 182);
    vertex(510, 180);
    bezierVertex(508, 175, 508, 169, 504, 165);
    endShape();
    
    beginShape();
    vertex(495, 163);
    vertex(495, 168);
    bezierVertex(492, 171, 481, 169, 478, 166);
    vertex(479, 157);
    bezierVertex(477, 157, 496, 156, 495, 163);
    bezierVertex(498, 157, 508, 156, 507, 155);
    vertex(511, 163);
    bezierVertex(507, 171, 493, 168, 495, 169);
    endShape();
    
    /** Ear **/
    stroke(180, 138, 111);
    fill(209, 167, 140);
    beginShape();
    vertex(474, 181);
    bezierVertex(497, 174, 477, 198, 470, 192);
    endShape(CLOSE);
    
    fill(184, 143, 118);
    beginShape();
    vertex(476, 184);
    bezierVertex(493, 175, 470, 198, 474, 189);
    endShape(CLOSE);
    
    /** Mouth **/
    noFill();
    stroke(125, 85, 51);
    beginShape();
    vertex(435, 183);
    bezierVertex(438, 185, 439, 184, 443, 184);
    endShape();
    
};
var branch = function () {
    
    strokeWeight(1);
    
    stroke(50, 30, 10);
    fill(77, 57, 35);
    beginShape();
    vertex(38, 540);
    vertex(47, 515);
    bezierVertex(62, 438, 70, 427, 91, 427);
    bezierVertex(98, 419, 121, 387, 155, 398);
    vertex(150, 387);
    vertex(152, 383);
    vertex(151, 380);
    bezierVertex(178, 368, 249, 369, 285, 378);
    vertex(326, 365);
    bezierVertex(369, 378, 343, 365, 365, 376);
    bezierVertex(374, 380, 374, 378, 378, 377);
    bezierVertex(386, 382, 386, 379, 389, 374);
    bezierVertex(420, 348, 491, 337, 519, 311);
    bezierVertex(552, 298, 532, 304, 562, 278);
    vertex(562, 170);
    bezierVertex(421, 270, 348, 278, 234, 278);
    bezierVertex(208, 280, 123, 284, 93, 291);
    bezierVertex(55, 244, 78, 223, 83, 121);
    bezierVertex(102, 85, 108, 109, 128, 77);
    bezierVertex(148, 64, 140, 48, 150, 38);
    vertex(38, 38);
    endShape(CLOSE);
    
    noFill();
    strokeWeight(0.7);
    for (var i = 0; i < branchArcs.length; i++) {
        arc(branchArcs[i][0], branchArcs[i][1], branchArcs[i][2], branchArcs[i][3], branchArcs[i][4], branchArcs[i][5]);
    }
    for (var i = 0; i < branchLines.length; i++) {
        line(branchLines[i][0], branchLines[i][1], branchLines[i][2], branchLines[i][3]);
    }
    
    /** Lighting **/
    // image(lightingOnTree, 43, 119);
    
};
var leavesStem = function (x, y, r, clr) {
    pushMatrix();
        translate(x, y);
        rotate(r + sin(frameCount * 2) * 5);
        
        // Leaves stem
        stroke(30, 74, 34);
        strokeWeight(1.5);
        line(0, 0, 0, 50);
        
        noStroke();
        fill(clr);
        // Leaf leaves
        for (var i = 0; i < 4; i++) {
            pushMatrix();
                translate(0, i * 13);
                rotate(40);
                
                beginShape();
                vertex(0, 0);
                bezierVertex(5, 3, 5, 22, 0, 25);
                bezierVertex(-5, 22, -5, 3, 0, 0);
                endShape();
                
            popMatrix();
        }
        // Right leaves
        for (var i = 0; i < 4; i++) {
            pushMatrix();
                translate(0, i * 13);
                rotate(-40);
                
                beginShape();
                vertex(0, 0);
                bezierVertex(5, 3, 5, 22, 0, 25);
                bezierVertex(-5, 22, -5, 3, 0, 0);
                endShape();
                
            popMatrix();
        }
        // Middle leaf
        beginShape();
        vertex(0, 50);
        bezierVertex(5, 53, 5, 74, 0, 75);
        bezierVertex(-5, 74, -5, 53, 0, 50);
        endShape();
        
    popMatrix();
};

/** Image loading function **/
var imgs = {
    bg: function () {
        background(0, 0);
        
        noStroke();
        fill(247, 228, 241);
        rect(36.75, 36.75, 526.5, 526.5);
        
        return get(0, 0, 600, 600);
    },
    trunk: function () {
        background(0, 0);
        
        branch();
        
        return get(0, 0, 600, 600);
    },
    lightOnTree: function () {
        background(0, 0);
        
        noStroke();
        fill(194, 126, 91);
        for (var i = 0; i < branchEllipse.length; i++) {
            ellipse(branchEllipse[i][0], branchEllipse[i][1], branchEllipse[i][2], branchEllipse[i][3]);
        }
        
        filter(BLUR, 1.4);
        
        return get(0, 0, 600, 600);
    },
};

// This is Lemon Games code.
var loaded = false;
var curLoad = 0;
function load () {
    
    var obj = Object.keys(imgs);
    var l = obj.length;
    
    imgs[obj[curLoad]] = imgs[obj[curLoad]]();
    
    curLoad ++;
    
    if (curLoad >= Object.keys(imgs).length){
        loaded = true;
    }
    
    background(0);
    pushStyle();
        noFill();
        strokeWeight(10);
        strokeCap(SQUARE);
        stroke(255);
        arc(width / 2, height / 2, 300, 300, 0, curLoad * 100);
    popStyle();
    
    fill(255);
    textFont(createFont("sans-serif"), 49);
    textAlign(CENTER, CENTER);
    text("Loading...", width / 2, 100);
    
}

/** Draw function **/
draw = function () {
    
    if (loaded === true) {
        
        background(255);
        
        // Sky
        image(imgs.bg, 0, 0);
        
        // This displays the trees leaves
        for (var i = 0; i < leaves.length; i++) {
            leavesStem(leaves[i][0], leaves[i][1], leaves[i][2], leaves[i][3]);
        }
        
        // Trunk
        image(imgs.trunk, 0, 0);
        image(imgs.lightOnTree, 0, 0);
        
        // Anime girl
        girl();
        
        // Air specks
        noStroke();
        fill(255, 20);
        for (var i = 0; i < air.length; i++) {
            ellipse(air[i][0] + sin(frameCount * air[i][2]) * air[i][3], air[i][1] + sin(frameCount * air[i][2]) * air[i][3], 2, 2);
        }
        
        noFill();
        stroke(0);
        strokeWeight(2);
        rect(36.75, 36.75, 526.5, 526.5);
        
    } else {
        load();
    }
    
};
