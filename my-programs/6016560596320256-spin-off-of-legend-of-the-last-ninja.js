/** 
 ✦ Legend of the Last Ninja
 ✦ Chester Banks
 ✦ June 19 2017
 ✦  
 ✦ My third & best ninja game! Instructions are in the game, enjoy!
 ✦  
 ✦ Thanks to my subscribers! This program's lucky subscriber is SINGSONG1! Check out their profile here: khanacademy.org/profile/SingSong1/
 ✦ Subscribe to me here! khanacademy.org/cs/a/4790207744704512
 ✦ Big thanks to ISAAC EMERALD for the save code! 
*/

// Copy, paste, and replace the ENTIRE Save File into this array. Save as a Spin-off, this is YOUR game now.
var saveCode = [0, 0, 0,  true, false, false, false, false, false, false, false, 0, false, false, false, false, false, false, false, false, false, false];

// Settings
textAlign(CENTER, CENTER);
textFont(createFont('Avenir Bold'));

/* Variables */
var scene = 'Logo';
var enemyFrequency = 100;
var howManyShurikens = 1;
var player;
var score = saveCode[0], topScore = saveCode[1];
var coins = saveCode[2];
var snapshotString = '';
var usingNoWeapons = true;

/* Shop object (to keep all these variables organized) */
var shop = {
    img: saveCode[11],
    bought: [saveCode[3], saveCode[4], saveCode[5], saveCode[6], saveCode[7], saveCode[8], saveCode[9], saveCode[10]],
    prices: [0, 10, 30, 40, 50, 75, 150, 200],
    selected: saveCode[11],
};

/* Achievements */
var achievements = [
    {name: 'Good Start', desc: 'Get 30 points', unlocked: saveCode[12]},
    {name: 'Getting There', desc: 'Get 75 points', unlocked: saveCode[13]},
    {name: 'Better', desc: 'Get 150 points', unlocked: saveCode[14]},
    {name: 'Skills', desc: 'Get 200 points', unlocked: saveCode[15]},
    {name: 'True Ninja', desc: 'Get 10 points without using any weapons', unlocked: saveCode[16]},
    {name: 'Money Maker', desc: 'Get 50 coins', unlocked: saveCode[17]},
    {name: 'Rich', desc: 'Get 150 coins', unlocked: saveCode[18]},
    {name: 'Shopper', desc: 'Buy a background', unlocked: saveCode[19]},
    {name: 'Spender', desc: 'Buy all backgrounds', unlocked: saveCode[20]},
    {name: 'Overachiever', desc: 'Get all achievements', unlocked: saveCode[21]},
];

/* Event variables */
var keys = [];
var clicked = false;
var overButton = false;

/* Transition */
var trans = {
    active: false,
    nextScene: 'Menu',
    out: false,
    r: 150,
    tr: 255,
};

/* Collision functions */
var circleCollide = function(object1, object2){
    return (dist(object1.x, object1.y, object2.x, object2.y) <= (object1.sz / 2) + (object2.sz / 2));
};

/* Helpful little graphics functions */
var Cloud = function(x, y, sz){
    pushMatrix();
    translate(x, y);
    scale(sz);
    fill(255);
    beginShape();
    vertex(-50, 10);
    bezierVertex(-55, -3, -46, -8, -36, -1);
    bezierVertex(-42, -8, -28, -17, -24, -3);
    bezierVertex(-35, -18, 8, -28, -5, 1);
    bezierVertex(-1, -11, 19, -3, 11, 10);
    endShape(CLOSE);
    fill(211, 225, 235);
    beginShape();
    vertex(-50, 10);
    bezierVertex(-55, 4, -46, -1, -35, 2);
    bezierVertex(-35, -2, -28, -10, -24, 2);
    bezierVertex(-35, -8, 8, -19, -9, 3);
    bezierVertex(5, -3, 9, -3, 11, 10);
    endShape(CLOSE);
    popMatrix();
};
var Mountain = function(x, y, sz){
    pushMatrix();
    translate(x, y);
    scale(sz/10);
    noStroke();
    fill(121, 149, 171);
    triangle(-50, 350, 75, 230, 200, 350);
    fill(0, 0, 0, 30);
    triangle(145, 350, 75, 230, 200, 350);
    fill(255);
    beginShape();
    vertex(43, 260);
    vertex(43, 268);
    vertex(55, 257);
    vertex(62, 262);
    vertex(66, 255);
    vertex(77, 263);
    vertex(82, 255);
    vertex(85, 261);
    vertex(91, 255);
    vertex(103, 260);
    vertex(107, 260);
    vertex(75, 230);
    endShape();
    popMatrix();
};
var tree1 = function(x, y, sz){
    pushMatrix();
    translate(x, y);
    scale(sz/10);
    noStroke();
    fill(225, 230, 78);
    beginShape();
    vertex(0, -50);
    vertex(-15, 0);
    vertex(-11, 5);
    vertex(-18, 25);
    vertex(-13, 28);
    vertex(-19, 40);
    vertex(19, 40);
    vertex(13, 28); 
    vertex(18, 25);
    vertex(11, 5);
    vertex(15, 0);
    endShape();
    fill(204, 175, 122);
    rect(-2, 0, 4, 50, 10);
    strokeWeight(1);
    stroke(204, 175, 122);
    line(-2, 7, -8, 0);
    line(2, 7, 8, 0);
    line(-2, 24, -10, 14);
    line(2, 24, 10, 14);
    line(-2, 34, -10, 25);
    line(2, 34, 10, 25);
    noStroke();
    popMatrix();
};
var inkStroke = function(x, y, w, h, r){
    pushMatrix();
    translate(x, y);
    rotate(r);
    scale(w, h);
    beginShape();
    vertex(0, -25);
    bezierVertex(-5, 0, -10, 14, -5, 27);
    bezierVertex(-4, 22, -10, 35, 7, 23);
    bezierVertex(2, 15, 0, 1, 0, -25);
    endShape();
    popMatrix();
};
var lastNinjaText = function(x, y, sz){
    pushMatrix();
    translate(x, y);
    scale(sz);
    noStroke();

    // L
    inkStroke(-85, -69, -1, -1, 3);
    inkStroke(-75, -49, 1, 0.7, -90);

    // A
    inkStroke(-35, -70, 1, 1, 21);
    inkStroke(-20, -70, 1, -1, -16);
    inkStroke(-25, -64, -0.8, -0.9, -278);

    // S
    inkStroke(11, -74, -1.1, 0.9, -42);
    inkStroke(12, -89, 0.9, -0.7, -272);
    inkStroke(16, -55, -0.9, 0.7, -285);

    // T
    inkStroke(61, -89, 0.8, 0.7, 100);
    inkStroke(55, -72, 1, 1, -0);

    // N
    inkStroke(-100, 0, 1, 1, 4);
    inkStroke(-87, 0, 1, 1, -37);
    inkStroke(-73, 0, -1, -1, 3);

    // I
    inkStroke(-54, 0, -1, -1, 11);

    // N (again)
    inkStroke(-30, 0, 1, 1, 4);
    inkStroke(-17, 0, 1, 1, -37);
    inkStroke(-3, 0, -1, -1, 3);

    // J
    inkStroke(32, 0, -1.3, -1, 8);
    inkStroke(22, 16, -1.3, 0.5, -228);

    // A
    inkStroke(60, 0, 1, 1, 21);
    inkStroke(75, 0, 1, -1, -16);
    inkStroke(70, 4, -0.8, -0.9, -278);
    popMatrix();
};

/* Arrays for ground vertices, ground circles, clouds & trees */
var ground = [], circles = [], clouds = [], trees = [];
for(var i = 0; i <= 18; i ++){
    clouds.push({x: random(600), y: random(240), sz: random(2)});
}
for(var i = 0; i <= 600; i += 12){
    trees.push({x: i, sz: random(6)});
}
for(var i = 0; i <= 600; i += 50){
    circles.push({x: i + random(-20, 20), y: random(15), sz: random(10, 40)});
}
for(var i = 0; i <= 600; i += 10){
    ground.push({x: i, y: random(15)});
}

/* Images */
var images = {
    "gameBG": function(){
        background(136, 184, 186);
        
        noStroke();
        fill(38, 38, 38, 5);
        for(var i = 320; i > 0; i -= 10){
            rect(0, 0, width, i);
        }
        
        noStroke();
        Mountain(-34, 159, 5);
        Mountain(29, 0, 10);
        Mountain(179, -85, 12);
        Mountain(351, -49, 11);
        Mountain(508, 55, 8);
        
        for(var i in trees){
            tree1(trees[i].x, 336 - (trees[i].sz * 5), trees[i].sz);
        }
        
        for(var i in clouds){
            Cloud(clouds[i].x, clouds[i].y, clouds[i].sz);
        }
        
        filter(BLUR, 1.5);
        
        noStroke();
        fill(100, 242, 92);
        rect(0, 335, width, 60);
        fill(150, 107, 65);
        rect(0, 348, width, 60);
        fill(128, 91, 56);
        for(var i in circles){
            ellipse(circles[i].x, 371 + circles[i].y, circles[i].sz, circles[i].sz);
        }
        fill(0, 0, 0, 30);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 361 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        fill(68, 217, 63);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 356 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        
        return get(0, 0, width, height);
    },
    "snowBG": function(){
        background(13, 80, 97);
        
        noStroke();
        fill(0, 0, 0, 5);
        for(var i = 320; i > 0; i -= 10){
            rect(0, 0, width, i);
        }
        
        noStroke();
        fill(235);
        bezier(-100, 340, 100, 100, 50, 250, 500, 340);
        fill(245);
        bezier(300, 340, 550, 200, 500, 250, 700, 340);
        
        for(var i in trees){
            tree1(trees[i].x, 336 - (trees[i].sz * 5), trees[i].sz);
        }
        
        for(var i in clouds){
            Cloud(clouds[i].x, clouds[i].y / 2, clouds[i].sz);
        }
        
        for(var i = 0; i < 300; i ++){
            fill(255, 255, 255, random(255));
            ellipse(random(width), random(height), random(10), random(10));
        }
        
        filter(BLUR, 1.5);
        
        noStroke();
        fill(255, 255, 255);
        rect(0, 335, width, 60);
        fill(138, 138, 138);
        rect(0, 348, width, 60);
        fill(125, 125, 125);
        for(var i in circles){
            ellipse(circles[i].x, 371 + circles[i].y, circles[i].sz, circles[i].sz);
        }
        fill(0, 0, 0, 30);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 361 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        fill(235, 235, 235);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 356 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        
        return get(0, 0, width, height);
    },
    "spaceBG": function(){
        background(13, 80, 97);
                
        noStroke();
        fill(0, 0, 0, 5);
        for(var i = 320; i > 0; i -= 10){
            rect(0, 0, width, i);
        }
        
        for(var i = 0; i < 600; i ++){
            fill(255, 255, 255, 10);
            ellipse(random(width), random(height), 10, 10);
            fill(255, 255, 255, random(255));
            ellipse(random(width), random(height), random(5), random(5));
        }
        
        pushMatrix();
        translate(456, 131);
        rotate(15);
        noStroke();
        fill(255, 255, 255, 10);
        for(var i = 200; i < 350; i += 20){
            ellipse(0, 0, i, i);
        }
        noFill();
        strokeWeight(30);
        stroke(140, 28, 82);
        arc(0, 5, 300, 50, -180, 0);
        noStroke();
        fill(204, 38, 113);
        ellipse(0, 0, 200, 200);
        fill(0, 0, 0, 30);
        arc(0, 0, 200, 200, -90, 90);
        fill(204, 38, 113);
        ellipse(0, 0, 100, 200);
        noFill();
        strokeWeight(30);
        stroke(163, 29, 92);
        arc(0, 5, 300, 50, 0, 180);
        popMatrix();
        
        pushMatrix();
        translate(117, 232);
        scale(0.5);
        rotate(-15);
        noStroke();
        fill(255, 255, 255, 10);
        for(var i = 200; i < 350; i += 20){
            ellipse(0, 0, i, i);
        }
        noFill();
        strokeWeight(30);
        stroke(135, 81, 27);
        arc(0, 5, 300, 50, -180, 0);
        noStroke();
        fill(204, 129, 38);
        ellipse(0, 0, 200, 200);
        fill(0, 0, 0, 30);
        arc(0, 0, 200, 200, -90, 90);
        fill(204, 129, 38);
        ellipse(0, 0, 100, 200);
        noFill();
        strokeWeight(30);
        stroke(161, 97, 29);
        arc(0, 5, 300, 50, 0, 180);
        popMatrix();
        
        filter(BLUR, 1.5);
        
        noStroke();
        fill(84, 84, 84);
        rect(0, 335, width, 60);
        fill(33, 33, 33);
        rect(0, 348, width, 60);
        fill(23, 23, 23);
        for(var i in circles){
            ellipse(circles[i].x, 371 + circles[i].y, circles[i].sz, circles[i].sz);
        }
        fill(0, 0, 0, 30);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 361 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        fill(59, 59, 59);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 356 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        
        return get(0, 0, width, height);
    },
    "cityBG": function(){
        background(24, 127, 150);
        
        noStroke();
        fill(0, 0, 0, 5);
        for(var i = 320; i > 0; i -= 10){
            rect(0, 0, width, i);
        }
        
        fill(255);
        ellipse(500, 75, 80, 80);
        fill(17, 81, 94);
        arc(500, 75, 81, 81, -90, 90);
        ellipse(500, 75, 43, 81);
        
        for(var i = 0; i < 600; i ++){
            fill(255, 255, 255, 10);
            ellipse(random(width), random(height), 10, 10);
            fill(255, 255, 255, random(255));
            ellipse(random(width), random(height), random(5), random(5));
        }
        
        pushMatrix();
        translate(0, -215);
        scale(1.5);
        noStroke();
        fill(33, 33, 33);
        beginShape();
        vertex(7, 345);
        vertex(26, 343);
        vertex(23, 303);
        vertex(36, 302);
        vertex(38, 337);
        vertex(51, 351);
        vertex(91, 350);
        vertex(76, 302);
        vertex(92, 296);
        vertex(110, 296);
        vertex(112, 321);
        vertex(112, 355);
        vertex(133, 348);
        vertex(132, 322);
        vertex(139, 320);
        vertex(141, 308);
        vertex(138, 295);
        vertex(138, 285);
        vertex(150, 280);
        vertex(153, 287);
        vertex(155, 318);
        vertex(162, 344);
        vertex(185, 347);
        vertex(187, 335);
        vertex(201, 335);
        vertex(208, 357);
        vertex(234, 348);
        vertex(237, 302);
        vertex(235, 281);
        vertex(261, 281);
        vertex(264, 317);
        vertex(262, 344);
        vertex(283, 361);
        vertex(305, 348);
        vertex(304, 323);
        vertex(304, 317);
        vertex(318, 315);
        vertex(317, 306);
        vertex(324, 300);
        vertex(325, 286);
        vertex(336, 278);
        vertex(348, 272);
        vertex(351, 276);
        vertex(360, 285);
        vertex(362, 298);
        vertex(357, 314);
        vertex(359, 327);
        vertex(368, 337);
        vertex(373, 342);
        vertex(375, 337);
        vertex(380, 337);
        vertex(393, 377);
        vertex(13, 385);
        endShape();
        fill(0, 0, 0);
        beginShape();vertex(0, 254);vertex(9, 253);vertex(10, 258);vertex(15, 258);vertex(16, 285);vertex(20, 289);vertex(19, 318);vertex(31, 319);vertex(25, 348);vertex(28, 350);vertex(31, 354);vertex(36, 354);vertex(37, 360);vertex(42, 359);vertex(44, 272);vertex(46, 270);vertex(44, 269);vertex(44, 264);vertex(64, 263);vertex(64, 268);vertex(62, 270);vertex(64, 272);vertex(65, 303);vertex(71, 303);vertex(72, 289);vertex(77, 285);vertex(77, 279);vertex(78, 272);vertex(79, 263);vertex(82, 262);vertex(84, 259);vertex(92, 259);vertex(93, 262);vertex(97, 262);vertex(96, 295);vertex(100, 299);vertex(100, 302);vertex(121, 307);vertex(122, 347);vertex(126, 347);vertex(127, 355);vertex(131, 353);vertex(131, 359);vertex(137, 360);vertex(136, 365);vertex(143, 365);vertex(145, 300);vertex(151, 299);vertex(150, 289);vertex(157, 289);vertex(154, 265);vertex(170, 264);vertex(177, 255);vertex(177, 243);vertex(180, 254);vertex(189, 266);vertex(187, 268);vertex(187, 281);vertex(189, 281);vertex(187, 284);vertex(191, 345);vertex(195, 345);vertex(197, 314);vertex(202, 312);vertex(200, 288);vertex(204, 287);vertex(204, 270);vertex(225, 268);vertex(226, 289);vertex(232, 292);vertex(229, 358);vertex(234, 358);vertex(234, 368);vertex(241, 367);vertex(239, 353);vertex(246, 352);vertex(244, 308);vertex(250, 311);vertex(246, 284);vertex(252, 282);vertex(252, 262);vertex(255, 261);vertex(264, 245);vertex(272, 260);vertex(276, 260);vertex(277, 290);vertex(285, 294);vertex(285, 298);vertex(294, 298);vertex(295, 339);vertex(294, 359);vertex(300, 357);vertex(301, 347);vertex(312, 347);vertex(310, 364);vertex(311, 364);vertex(314, 343);vertex(319, 338);vertex(319, 329);vertex(326, 328);vertex(325, 311);vertex(340, 311);vertex(341, 368);vertex(351, 367);vertex(351, 342);vertex(359, 340);vertex(363, 331);vertex(367, 341);vertex(371, 341);vertex(371, 365);vertex(378, 365);vertex(376, 250);vertex(381, 249);vertex(377, 211);vertex(380, 211);vertex(380, 207);vertex(385, 208);vertex(386, 194);vertex(388, 209);vertex(393, 209);vertex(394, 220);vertex(397, 222);vertex(397, 298);vertex(400, 400);vertex(0, 400);
        endShape();
        popMatrix();
        
        filter(BLUR, 1.5);
        
        noStroke();
        fill(184, 184, 184);
        rect(0, 335, width, 60);
        for(var i = 0; i < width; i += 30){
            
        }
        fill(135, 135, 135);
        rect(0, 348, width, 60);
        fill(122, 122, 122);
        for(var i in circles){
            ellipse(circles[i].x, 371 + circles[i].y, circles[i].sz, circles[i].sz);
        }
        fill(0, 0, 0, 30);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 361 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        fill(166, 166, 166);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 356 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);

        return get(0, 0, width, height);
    },
    "desertBG": function(){
        background(113, 208, 227);
                
        noStroke();
        fill(0, 0, 0, 5);
        for(var i = 320; i > 0; i -= 10){
            rect(0, 0, width, i);
        }
        
        fill(235, 235, 61, 30);
        for(var i = 0; i < 455; i += 85){
            ellipse(500, 100, i, i);
        }
        fill(235, 235, 61);
        ellipse(500, 100, 50, 50);
        
        for(var i = 0; i <= width; i += 63){
            pushMatrix();
            translate(i + random(-10, 10), 297);
            scale(random(0.3, 0.5));
            fill(24, 168, 67);
            beginShape();curveVertex(-45,50); curveVertex(-57,-7); curveVertex(-27,-19); curveVertex(-24,22); curveVertex(-2,17); curveVertex(2,-94); curveVertex(40,-95); curveVertex(35,-40); curveVertex(49,-39); curveVertex(52,-81); curveVertex(79,-75); curveVertex(68,-8); curveVertex(38,-2); curveVertex(40,123); curveVertex(-1,122); curveVertex(-3,53); curveVertex(-45,50); curveVertex(-57,-7); curveVertex(-27,-19);endShape();
            
            fill(0, 0, 0, 50);
            beginShape();curveVertex(-25,-92); curveVertex(25,-108); curveVertex(17,-75); curveVertex(7,91); curveVertex(32,133); curveVertex(-2,118); curveVertex(-1,25); curveVertex(-1,-59); curveVertex(-2,-92); curveVertex(14,-106); curveVertex(17,-75);endShape();
            beginShape();curveVertex(-57,-6); curveVertex(-42,-19); curveVertex(-48,11); curveVertex(-34,35); curveVertex(-8,43); curveVertex(-45,51); curveVertex(-57,-6); curveVertex(-42,-19); curveVertex(-48,11); endShape();
            beginShape();curveVertex(51,-38); curveVertex(54,-82); curveVertex(62,-56); curveVertex(56,-38); curveVertex(51,-38); curveVertex(54,-82); curveVertex(62,-56); endShape();
            popMatrix();
        }
        
        filter(BLUR, 1.5);
        
        noStroke();
        fill(248, 255, 153);
        rect(0, 335, width, 60);
        for(var i = 0; i < width; i += 30){
            
        }
        fill(198, 199, 173);
        rect(0, 348, width, 60);
        fill(183, 184, 162);
        for(var i in circles){
            ellipse(circles[i].x, 371 + circles[i].y, circles[i].sz, circles[i].sz);
        }
        fill(0, 0, 0, 30);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 361 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        fill(228, 232, 165);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 356 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        
        return get(0, 0, width, height);
    },
    "cloudBG": function(){
        background(67, 160, 207);
        
        noStroke();
        fill(11, 53, 66, 5);
        for(var i = 320; i > 0; i -= 10){
            rect(0, 0, width, i);
        }
        
        for(var i in clouds){
            Cloud(clouds[i].x, clouds[i].y , clouds[i].sz);
        }
        
        colorMode(HSB);
        for(var i = 0; i < 30; i ++){
            pushMatrix();
            translate(random(600), random(320));
            noStroke();
            fill(random(255), 235, 235);
            ellipse(0, 0, 30, 30);
            noFill();
            stroke(255, 0, 255, 150);
            strokeWeight(5);
            arc(0, 0, 20, 20, -180, -60);
            strokeWeight(3);
            bezier(0, 15, 10, 20, -10, 30, 0, 40);
            popMatrix();
        }
        colorMode(RGB);
        
        noFill();
        strokeWeight(30);
        stroke(209, 42, 42);
        bezier(50, 300, -29, 15, 438, -19, 541, 138);
        stroke(207, 131, 44);
        bezier(79, 300, 6, 48, 429, 2, 541, 154);
        stroke(191, 207, 44);
        bezier(136, 300, -15, 122, 348, 33, 501, 129);
        stroke(44, 207, 76);
        bezier(182, 300, -29, 137, 426, 67, 509, 150);
        stroke(45, 153, 207);
        bezier(184, 300, 41, 137, 458, 93, 485, 150);
        stroke(62, 45, 207);
        bezier(184, 300, 93, 137, 458, 133, 470, 150);
        stroke(149, 66, 222);
        bezier(184, 300, 163, 137, 458, 163, 452, 158);
        
        noStroke();
        Cloud(554, 150, 3);
        Cloud(195, 275, 5);
        
        filter(BLUR, 1.5);
        
        noStroke();
        fill(255, 255, 255);
        rect(0, 335, width, 60);
        for(var i = 0; i < width; i += 30){
            
        }
        fill(230, 230, 230);
        rect(0, 348, width, 60);
        fill(219, 219, 219);
        for(var i in circles){
            ellipse(circles[i].x, 371 + circles[i].y, circles[i].sz, circles[i].sz);
        }
        fill(0, 0, 0, 30);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 361 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        fill(232, 232, 232);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 356 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        
        return get(0, 0, width, height);
    },
    "waterBG": function(){
        background(24, 139, 171);
        
        noStroke();
        fill(255, 255, 255, 5);
        for(var i = 320; i > 0; i -= 10){
            rect(0, 0, width, i);
        }
        for(var i = 0; i < 10; i ++){
            pushMatrix();
            translate(random(600), random(-100, 320));
            scale(random(0.1, 0.7));
            noStroke();
            fill(random(155, 255), random(155, 255), random(155));
            beginShape();
            vertex(254, 221);
            bezierVertex(249, 156, 184, 181, 103, 237);
            bezierVertex(247, 238, 257, 238, 254, 218);
            endShape(CLOSE);
            beginShape();
            vertex(194, 235);
            bezierVertex(153, 255, 178, 242, 187, 216);
            endShape(CLOSE);
            beginShape();
            vertex(97, 233);
            bezierVertex(95, sin(frameCount * 30) + 226, 97, 224, 106, 237);
            bezierVertex(97, sin(frameCount * 30) + 247, 91, 237, 105, 236);
            endShape(CLOSE);
            fill(0, 0, 0, 30);
            beginShape();
            vertex(252, 224);
            bezierVertex(200, 258, 184, 191, 103, 237);
            bezierVertex(247, 238, 257, 238, 254, 213);
            endShape(CLOSE);
            stroke(70, 81, 87);
            strokeWeight(7);
            point(239, 220);
            popMatrix();
        }
        
        for(var i = 0; i < 100; i ++){
            pushMatrix();
            translate(random(600), random(320));
            scale(random(0.1, 1));
            noStroke();
            fill(255, 255, 255, random(50));
            ellipse(0, 0, 30, 30);
            noFill();
            stroke(255, 255, 255, 100);
            strokeWeight(2);
            arc(0, 0, 20, 20, -180, -60);
            popMatrix();
        }
        
        noStroke();
        fill(255, 255, 255, 40);
        quad(60, 0, 100, 0, 310, 400, 120, 400);
        fill(255, 255, 255, 20);
        quad(145, 0, 178, 0, 626, 400, 407, 400);
        
        filter(BLUR, 1.5);
        
        noStroke();
        fill(252, 255, 209);
        rect(0, 335, width, 60);
        for(var i = 0; i < 200; i ++){
            fill(0, 0, 0, 30);
            ellipse(random(width), random(335, 345), random(5), random(5));
        }
        fill(205, 207, 170);
        rect(0, 348, width, 60);
        fill(255, 255, 255, 30);
        for(var i in circles){
            ellipse(circles[i].x, 371 + circles[i].y, circles[i].sz, circles[i].sz);
        }
        fill(0, 0, 0, 30);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 361 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        fill(228, 230, 191);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 356 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        
        return get(0, 0, width, height);
    },
    "volcanoBG": function(){
        background(140, 32, 11);
        
        noStroke();
        fill(0, 0, 0, 10);
        for(var i = 320; i > 0; i -= 10){
            rect(0, 0, width, i);
        }
        
        fill(71, 71, 71);
        triangle(75, 0, 525, 0, 300, 150);
        fill(61, 61, 61);
        ellipse(250, 127, 100, 100);
        fill(56, 56, 56);
        ellipse(350, 127, 100, 100);
        fill(56, 56, 56);
        ellipse(300, 150, 100, 100);
        fill(71, 71, 71);
        ellipse(175, 75, 100, 100);
        fill(71, 71, 71);
        ellipse(425, 75, 100, 100);
        fill(66, 66, 66);
        ellipse(115, 41, 100, 100);
        fill(74, 74, 74);
        ellipse(75, -13, 100, 100);
        fill(56, 56, 56);
        ellipse(488, 37, 100, 100);
        fill(82, 82, 82);
        ellipse(533, -18, 100, 100);
        
        pushMatrix();
        translate(-203, 0);
        fill(41, 41, 41);
        beginShape();
        vertex(-10, 340);
        bezierVertex(39, 300, 100, 300, 260, 151);
        bezierVertex(280, 140, 323, 144, 335, 151);
        bezierVertex(450, 300, 590, 300, 610, 340);
        endShape();
        translate(405, 0);
        beginShape();
        vertex(-10, 340);
        bezierVertex(39, 300, 100, 300, 260, 151);
        bezierVertex(280, 140, 323, 144, 335, 151);
        bezierVertex(450, 300, 590, 300, 610, 340);
        endShape();
        popMatrix();
        
        fill(56, 56, 56);
        beginShape();
        vertex(-10, 340);
        bezierVertex(39, 300, 100, 300, 260, 151);
        bezierVertex(280, 140, 323, 144, 335, 151);
        bezierVertex(450, 300, 590, 300, 610, 340);
        endShape();
        
        noFill();
        strokeWeight(50);
        stroke(196, 25, 25);
        bezier(0, 354, 100, 288, 674, 415, 501, 312);
        strokeWeight(20);
        bezier(380, 287, 382, 246, 266, 258, 296, 156);
        bezier(286, 301, 382, 246, 266, 258, 280, 156);
        bezier(238, 301, 181, 246, 266, 258, 280, 156);
        bezier(160, 301, 106, 246, 183, 258, 280, 156);
        noStroke();
        fill(217, 41, 41);
        beginShape();
        vertex(173, 340);
        bezierVertex(827, 300, 275, 300, 296, 151);
        bezierVertex(293, 140, 323, 144, 335, 151);
        bezierVertex(450, 300, 590, 300, 610, 340);
        endShape();
        
        fill(56, 56, 56, 100);
        beginShape();
        vertex(500, 340);
        bezierVertex(518, 300, 370, 300, 310, 146);
        bezierVertex(311, 140, 323, 144, 344, 151);
        bezierVertex(450, 300, 590, 300, 610, 340);
        endShape();
        
        fill(184, 184, 184, 50);
        beginShape();
        vertex(-29, 340);
        bezierVertex(39, 300, 100, 300, 260, 151);
        bezierVertex(280, 140, 323, 144, 297, 151);
        bezierVertex(183, 300, 49, 300, 64, 340);
        endShape();
        
        filter(BLUR, 2);
        
        noStroke();
        fill(74, 74, 74);
        rect(0, 335, width, 60);
        fill(51, 51, 51);
        rect(0, 348, width, 60);
        fill(69, 69, 69);
        for(var i in circles){
            ellipse(circles[i].x, 371 + circles[i].y, circles[i].sz, circles[i].sz);
        }
        fill(0, 0, 0, 30);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 361 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        fill(56, 56, 56);
        beginShape();
        vertex(0, 348);
        for(var i in ground){
            vertex(ground[i].x, 356 + ground[i].y);
        }
        vertex(600, 348);
        endShape(CLOSE);
        
        return get(0, 0, width, height);
    },
    "menuBG": function(){
        image(images.gameBG, 0, 0);
        filter(BLUR, 2);
        
        return get(0, 0, 600, 600);
    },
    "woodBG": function(){
        background(181, 122, 58);
        noFill();
        stroke(117, 64, 26);
        for(var i = 0; i < 600; i += 40){
            strokeWeight(2);
            rect(0, i, 600, 40);
            line(300 + sin(i*10)*250, i, 300+ sin(i*10)*250, i + 37);
            strokeWeight(4);
            point(310 + sin(i*10)*250, i + 10);
            point(310 + sin(i*10)*250, i + 30);
        }
        noFill();
        strokeWeight(1);
        stroke(0, 0, 0, 20);
        for(var i = 0; i < 600; i += 8){
            line(0, i, 600, i);
        }
        
        noStroke();
        fill(0, 0, 0, 3);
        for(var i = 0; i < 600; i += 40){
            for(var j = 100; j > 0; j -= 5){
                rect(300 + sin(i*10)*250, i, j, 40);
                rect(0, i, j, 40);
            }
        }
        
        filter(BLUR, 1.5);
        
        return get(0, 0, width, height);
    },
};

/* Objects */
var Enemy = function(){
    this.type = floor(random(2));
    
    if(this.type === 0){
        this.x = -30;
    } else {
        this.x = 630;
    }
    this.y = 325;
    this.sz = 30;
    
    this.dir = 'left';
};
Enemy.prototype.draw = function() {
    fill(0, 0, 0, 40);
    ellipse(this.x,  341, this.sz / 1.5, this.sz / 5);
    
    pushMatrix();
    translate(this.x, this.y);
    if(this.dir === 'left'){
        scale(-1, 1);
    }
    noStroke();
    fill(222, 36, 36);
    rect(-13, -20, 23, 34, 7);
    arc(5, 3, 19, 22, -90, 90);
    rect(-6, 9, 6, 8);
    rect(2, 9, 6, 8);
    fill(230, 230, 230);
    rect(-13, -17, 23, 3);
    rect(-13, 5, 27, 3);
    fill(245);
    rect(-1, -13, 11, 6);
    fill(38);
    rect(2, -11, 6, 2);
    popMatrix();
    
    if(this.type === 0){
        this.x += 2;
        this.dir = 'right';
        if(this.x > player.x){
            this.type = 1;
        }
    } else {
        this.dir = 'left';
        this.x -= 2;
        if(this.x < player.x){
            this.type = 0;
        }
    }
};
var Enemies = [];

var fallingS = function(x, y){
    this.x = x;
    this.y = y;
    this.yvel = 0.1;
    this.sz = 20;
    this.offset = random(300);
};
fallingS.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    if(this.y === 320){
        translate(0, sin(this.offset + frameCount * 10) * 3);
    }
    noStroke();
    fill(255, 255, 255, 30);
    for(var i = 50; i > 0; i -= 10){
        ellipse(0, 0, i, i);
    }
    for(var i = 0; i < 360; i += 90){
        pushMatrix();
        rotate(i + 15);
        fill(191, 191, 191);
        triangle(-5, 0, 5, 0, 0, -10);
        fill(255, 255, 255);
        triangle(-5, 0, -3, 0, 0, -10);
        popMatrix();
    }
    noFill();
    stroke(255);
    strokeWeight(1);
    ellipse(0, 0, 6, 6);
    stroke(0, 0, 0, 50);
    strokeWeight(1);
    ellipse(0, 0, 3, 3);
    popMatrix();
    
    this.y += this.yvel;
    this.yvel += 0.3;
    if(this.y > 320){
        this.y = 320;
        this.yvel = 0;
    }
};
var fallingSs = [];

var Coin = function(x, y){
    this.x = x;
    this.y = y;
    this.yvel = 0.1;
    this.sz = 20;
    this.offset = random(300);
};
Coin.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    if(this.y === 320){
        translate(0, sin(this.offset + frameCount * 10) * 3);
    }
    rotate(frameCount * 5 + this.offset);
    noStroke();
    fill(255, 255, 255, 30);
    for(var i = 50; i > 0; i -= 10){
        ellipse(0, 0, i, i);
    }
    strokeWeight(2);
    stroke(0, 0, 0, 30);
    fill(255, 255, 40);
    ellipse(0, 0, this.sz, this.sz);
    textSize(13);
    fill(0, 0, 0, 50);
    text('¢', 0, -1);
    popMatrix();
    
    this.y += this.yvel;
    this.yvel += 0.3;
    if(this.y > 320){
        this.y = 320;
        this.yvel = 0;
    }
};
var Coins = [];

var Shuriken = function(x, y, speed){
    this.x = x;
    this.y = y;
    this.sz = 20;
    this.speed = speed;
};
Shuriken.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    rotate(-frameCount * 20);
    noStroke();
    for(var i = 0; i < 360; i += 90){
        pushMatrix();
        rotate(i + 15);
        fill(191, 191, 191);
        triangle(-5, 0, 5, 0, 0, -10);
        fill(255, 255, 255);
        triangle(-5, 0, -3, 0, 0, -10);
        popMatrix();
    }
    noFill();
    stroke(255);
    strokeWeight(1);
    ellipse(0, 0, 6, 6);
    stroke(0, 0, 0, 50);
    strokeWeight(1);
    ellipse(0, 0, 3, 3);
    popMatrix();
    
    this.x += this.speed;
    
    for(var i = Enemies.length - 1; i >= 0; i --){
        if(circleCollide(this, Enemies[i])){
            score += 3;
            Enemies.splice(i, 1);
        }
    }
};
var Shurikens = [];

var Player = function(){
    this.x = 300;
    this.y = 325;
    this.sz = 30;
    
    this.xvel = 0;
    this.yvel = 0;
    this.speed = 5;
    
    this.jumping = false;
    this.dir = 'left';
    
    this.stabbing = 'none';
    this.stabTimer = 0;
    
    this.throwable = true;
};
Player.prototype.draw = function() {
    // Shadow
    fill(0, 0, 0, 40);
    ellipse(this.x,  341, 25 - (325 - this.y) / 10, this.sz / 5);
    
    noStroke();
    // Weapon
    pushMatrix();
    translate(this.x, this.y);
    if(this.stabbing === 'left'){
        usingNoWeapons = false;
        scale(-1, 1);
        fill(38);
        rect(16, -7, 14, 12, 10);
        fill(219, 219, 219);
        rect(19, -5, 25, 8);
        triangle(44, -5, 44, 3, 60, -1);
        fill(255, 255, 255);
        rect(20, -5, 25, 4);
        triangle(44, -5, 44, -1, 60, -1);
    } else if (this.stabbing === 'right'){
        usingNoWeapons = false;
        fill(38);
        rect(16, -7, 14, 12, 10);
        fill(219, 219, 219);
        rect(19, -5, 25, 8);
        triangle(44, -5, 44, 3, 60, -1);
        fill(255, 255, 255);
        rect(20, -5, 25, 4);
        triangle(44, -5, 44, -1, 60, -1);
    } else {}
    popMatrix();
    
    // Ninja
    pushMatrix();
    translate(this.x, this.y);
    if(this.dir === 'left'){
        scale(-1, 1);
    }
    noStroke();
    fill(38);
    rect(-13, -20, 23, 34, 7);
    arc(5, 3, 19, 22, -90, 90);
    rect(-6, 9, 6, 8);
    rect(2, 9, 6, 8);
    fill(209, 58, 58);
    rect(-13, -17, 23, 3);
    rect(-13, 5, 27, 3);
    fill(245);
    rect(-1, -13, 11, 6);
    fill(38);
    rect(2, -11, 6, 2);
    popMatrix();
    
    // Weapon controls
    if(keys[65] && this.stabTimer <= -2){
        this.stabbing = 'left';
        this.stabTimer = 3;
    }
    if (keys[68] && this.stabTimer <= -2){
        this.stabbing = 'right';
        this.stabTimer = 3;
    } 
    if(this.stabTimer < 0){
        this.stabbing = 'none';
    }
    this.stabTimer -= 0.1;
    
    // Player movement
    if(keys[LEFT]){
        this.xvel -= 2;
        this.dir = 'left';
    }
    if(keys[RIGHT]){
        this.xvel += 2; 
        this.dir = 'right';
    }
    if(!keys[LEFT] && !keys[RIGHT]){
        this.xvel /= 1.1;
    }
    
    if ((keys[UP]) && !this.jumping) {
        this.yvel -= 10;
        this.jumping = true;
    }
    if(this.xvel > this.speed){
        this.xvel = this.speed;
    }
    if(this.xvel < -this.speed){
        this.xvel = -this.speed;
    }
    this.jumping = true;
    this.y += this.yvel;
    this.yvel += 0.6;
    this.x += this.xvel;
    
    if (this.y >= 325 && this.yvel > 0) {
        this.jumping = false;
        this.yvel = 0;
        this.y = 325;
    }
    
    this.x = constrain(this.x, (this.sz / 2), width - (this.sz / 2));
    
    if(keys[32] && howManyShurikens > 0 && this.throwable){
        usingNoWeapons = false;
        if(this.dir === 'left'){
            Shurikens.push(new Shuriken(this.x - 30, this.y, -5));
        } else {
            Shurikens.push(new Shuriken(this.x + 30, this.y, 5));
        }
        howManyShurikens --;
        this.throwable = false;
    }
    for(var i = fallingSs.length - 1; i >= 0; i --){
        if(circleCollide(fallingSs[i], this)){
            fallingSs.splice(i, 1);
            howManyShurikens ++;
        }
    }
    for(var i = Coins.length - 1; i >= 0; i --){
        if(circleCollide(Coins[i], this)){
            Coins.splice(i, 1);
            coins ++;
        }
    }
};
player = new Player();

/* Notifications for achievements */
var Notif = function(txt){
    this.minusY = 80;
    this.txt = txt;
    this.trans = 255;
};
Notif.prototype.draw = function() {
    pushMatrix();
    translate(0, -this.minusY);
    noStroke();
    fill(0, 0, 0, this.trans - 200);
    rect(0, 0, width, 80);
    fill(255, 255, 255, this.trans);
    textSize(15);
    text('ACHIEVEMENT UNLOCKED!', 300, 27);
    textSize(30);
    text(this.txt, 300, 50);
    popMatrix();
    
    this.minusY /= 1.1;
    if(this.minusY < 0.05){
        this.trans /= 1.1;
    }
};
var Notifs = [];

/* Buttons */
var Button = function(x, y, txt, nxt){
    this.x = x;
    this.y = y;
    this.txt = txt;
    this.nxt = nxt;
};
Button.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    strokeWeight(5);
    fill(181, 122, 58);
    stroke(105, 75, 42);
    rect(0, 4, 80, 80, 10);
    if(mouseX > this.x && mouseX < this.x + 80 && mouseY > this.y && mouseY < this.y + 80){
        translate(0, 4);
        overButton = true;
        if(clicked){
            if(this.txt === 'ShopNext'){
                shop.img ++;
            } else if (this.txt === 'ShopBack'){
                shop.img --;
            } else if (this.txt === 'Save'){
                /*saveCode = '';
                saveCode += '\'';
                saveCode += topScore + 'n' + coins + 'n';
                for(var i = 0; i < achievements.length; i ++){
                    saveCode += achievements[i].unlocked + 'n';
                }
                for(var i = 0; i < shop.bought.length; i ++){
                    saveCode += shop.bought[i] + 'n';
                }
                saveCode += '\'';*/
                
                //print/save
                println("var saveCode = [" + score + "," + topScore + "," + coins + "," + shop.bought + "," + shop.selected + "," + achievements[0].unlocked + "," + achievements[1].unlocked + "," + achievements[2].unlocked + "," + achievements[3].unlocked + "," + achievements[4].unlocked + "," + achievements[5].unlocked + "," + achievements[6].unlocked + "," + achievements[7].unlocked + "," + achievements[8].unlocked + "," + achievements[9].unlocked + "];");
                
            } else {
                trans.active = true;
                trans.nextScene = this.nxt;
            }
            if(scene === 'Lose'){
                enemyFrequency = 100;
                howManyShurikens = 1;
                player = new Player();
                Enemies = [];
                fallingSs = [];
                Shurikens = [];
                Coins = [];
                usingNoWeapons = true;
            }
            clicked = false;
        }
    }
    stroke(145, 101, 53);
    rect(0, 0, 80, 80, 10);
    for(var i = 10; i < 80; i += 15){
        strokeWeight(1);
        line(0, i, 80, i);
        strokeWeight(3);
        point(6, i + 4);
        point(6, i + 10);
        point(75, i + 4);
        point(75, i + 10);
    }
    if(this.txt === 'Play'){
        triangle(25, 18, 25, 62, 60, 40);
    }
    if(this.txt === 'Story'){
        rect(20, 20, 40, 10);
        rect(20, 35, 40, 10);
        rect(20, 50, 40, 10);
    }
    if(this.txt === 'How'){
        textSize(60);
        fill(145, 101, 53);
        for(var i = 0; i < 360; i += 30){
            text('?', 40 + sin(i) * 3, 40 + cos(i) * 3);
        }
        fill(181, 122, 58);
        text('?', 40, 40);
    }
    if(this.txt === 'Back' || this.txt === 'ShopBack'){
        textSize(60);
        fill(145, 101, 53);
        for(var i = 0; i < 360; i += 30){
            text('<', 40 + sin(i) * 3, 40 + cos(i) * 3);
        }
        fill(181, 122, 58);
        text('<', 40, 40);
    }
    if(this.txt === 'Restart'){
        noFill();
        strokeWeight(10);
        stroke(145, 101, 53);
        arc(40, 40, 40, 40, -180, 100);
        line(28, 36, 20, 40);
        line(15, 32, 20, 40);
        strokeWeight(6);
        stroke(181, 122, 58);
        arc(40, 40, 40, 40, -180, 100);
        line(28, 36, 20, 40);
        line(15, 32, 20, 40);
    }
    if(this.txt === 'Shop'){
        textSize(60);
        fill(145, 101, 53);
        for(var i = 0; i < 360; i += 30){
            text('¢', 40 + sin(i) * 3, 33 + cos(i) * 3);
        }
        fill(181, 122, 58);
        text('¢', 40, 33);
    }
    if(this.txt === 'ShopNext'){
        textSize(60);
        fill(145, 101, 53);
        for(var i = 0; i < 360; i += 30){
            text('>', 40 + sin(i) * 3, 40 + cos(i) * 3);
        }
        fill(181, 122, 58);
        text('>', 40, 40);
    }
    if(this.txt === 'Achievements'){
        stroke(145, 101, 53);
        fill(181, 122, 58);
        strokeWeight(4);
        ellipse(40, 40, 48, 48);
        strokeWeight(2);
        ellipse(40, 40, 36, 36);
        fill(145, 101, 53);
        textSize(30);
        text('★', 40, 38);
    }
    if(this.txt === 'Save'){
        noStroke();
        fill(145, 101, 53);
        (rect)(10, 10, 60, 60, 10, 0, 10, 0);
        fill(181, 122, 58);
        rect(20, 10, 40, 20);
        (rect)(20, 40, 40, 20, 5, 0, 5, 0);
        fill(145, 101, 53);
        rect(42, 10, 10, 15);
    }
    popMatrix();
};
var Buttons = {
    play: new Button(260, 290, 'Play', 'Game'),
    how: new Button(160, 290, 'How', 'How'),
    story: new Button(60, 290, 'Story', 'Story'),
    shop: new Button(360, 290, 'Shop', 'Shop'),
    achievements: new Button(460, 290, 'Achievements', 'Achievements'),
    back: new Button(20, 25, 'Back', 'Menu'),
    shopBack: new Button(50, 180, 'ShopBack', ''),
    shopNext: new Button(470, 180, 'ShopNext', ''),
    restart: new Button(210, 250, 'Restart', 'Game'),
    save: new Button(310, 250, 'Save', ''),
};

/* The Chester Banks logo */
var logoFinish = -100;
var logo = function(x, y, sz){
    var logoColors = [
        color(17, 67, 138),
        color(87, 156, 217),
        color(56, 179, 255),
        color(69, 192, 230),
    ];
    
    pushMatrix();
    translate(x, y);
    scale(sz);
    noFill();
    strokeCap(SQUARE);
    stroke(0, 0, 0, 30);
    strokeWeight(30);
    arc(10, 20, 160, 160, 30, 330);
    strokeWeight(11);
    // Outer layer
    stroke(logoColors[0]);
    arc(0, 0, 200, 200, -85, -30);
    arc(0, 0, 180, 180, -75, -30);
    arc(0, 0, 200, 200, -300, -240);
    arc(0, 0, 180, 180, -285, -250);
    stroke(logoColors[1]);
    arc(0, 0, 200, 200, -125, -85);
    arc(0, 0, 180, 180, -115, -75);
    arc(0, 0, 200, 200, -200, -160);
    arc(0, 0, 180, 180, -200, -150);
    stroke(logoColors[2]);
    arc(0, 0, 200, 200, -160, -125);
    arc(0, 0, 180, 180, -150, -116);
    arc(0, 0, 200, 200, -330, -300);
    arc(0, 0, 180, 180, -330, -286);
    stroke(logoColors[3]);
    arc(0, 0, 200, 200, -240, -200);
    arc(0, 0, 180, 180, -250, -200);
    
    // Inner layer
    stroke(logoColors[0]);
    arc(0, 0, 160, 160, -200, -160);
    arc(0, 0, 140, 140, -200, -150);
    stroke(logoColors[1]);
    arc(0, 0, 160, 160, -300, -240);
    arc(0, 0, 140, 140, -285, -250);
    stroke(logoColors[2]);
    arc(0, 0, 160, 160, -240, -200);
    arc(0, 0, 140, 140, -250, -200);
    arc(0, 0, 160, 160, -125, -85);
    arc(0, 0, 140, 140, -115, -75);
    stroke(logoColors[3]);
    arc(0, 0, 160, 160, -85, -30);
    arc(0, 0, 140, 140, -75, -30);
    arc(0, 0, 160, 160, -330, -300);
    arc(0, 0, 140, 140, -330, -286);
    arc(0, 0, 160, 160, -160, -125);
    arc(0, 0, 140, 140, -150, -116);
    
    stroke(0, 0, 0, 50);
    strokeWeight(20);
    arc(0, 0, 150, 150, 30, 330);
    popMatrix();
};

/* Processing events */
var keyPressed = function(){ 
    keys[keyCode] = true; 
};
var keyReleased = function(){ 
    keys[keyCode] = false; 
    if(keyCode === 32 && scene === 'Game'){
        player.throwable = true;
    }
};
var keyTyped = function(){
    snapshotString += key.toString();
};
var mouseClicked = function(){
    clicked = true;
};

draw = function() {
    for(var i in images){
        if (typeof images[i] !== "object") {
            colorMode(RGB, 255);
            background(0, 0, 0, 0);
            images[i] = images[i]();
        }
    }
    
    if(scene === 'Logo'){
        background(255, 255, 255);
        for(var i = 0; i < 360; i += 24){
            for(var j = 0; j < 360; j += 61){
            pushMatrix();
            noStroke();
            translate(300, 200);
            rotate(frameCount*2);
            rotate(i);
            fill(0, 187, 255, -j + 200);
            arc(0, -325 + j, 100, 77, -307, 16);
            popMatrix();
            }
        }
        logo(300, 200, 1 + sin(frameCount*20)/40);
        noStroke();
        logoFinish += 7;
        if(logoFinish > 270){
            trans.active = true;
            trans.nextScene = 'Menu';
        }
    }
    if(scene === 'Menu'){
        pushMatrix();
        if(snapshotString.toLowerCase() === 'chester'){
            translate(-150, 0);
            scale(1.5, 1);
        }
        image(images.menuBG, 0, 0);
        fill(0, 0, 0, 50);
        rect(0, 0, width, height);
        
        textSize(20);
        fill(255);
        text('L E G E N D   O F   T H E', 300, 50);
        
        fill(0, 0, 0, 50);
        lastNinjaText(315, 232, 1.5);
        fill(196, 196, 196);
        lastNinjaText(315, 223, 1.5);
        fill(255, 255, 255);
        lastNinjaText(315, 220, 1.5);
        
        Buttons.play.draw();
        Buttons.how.draw();
        Buttons.story.draw();
        Buttons.shop.draw();
        Buttons.achievements.draw();
        popMatrix();
    }
    if(scene === 'How'){
        image(images.woodBG, 0, 0);
        
        fill(0, 0, 0, 70);
        rect(50, 50, 500, 300, 20);
        fill(255, 255, 255);
        
        textFont(createFont('Avenir'));
        textSize(34);
        text('I N S T R U C T I O N S', 300, 85);
        textSize(18);
        textLeading(16);
        text('✦ Use the ARROW KEYS to move the ninja.\n\n✦ Don\'t run into any RED NINJAS.\n\n✦ Press A to STAB LEFT.\n\n✦ Press D to STAB RIGHT.\n\n✦ Press SPACE to throw SHURIKENS (if you have any).\n\n✦ Collect COINS so you can buy BACKGROUNDS in the shop.', 75, 65, 450, 300);
        textFont(createFont('Avenir Bold'));
        
        Buttons.back.draw();
    }
    if(scene === 'Story'){
        image(images.woodBG, 0, 0);
        
        fill(0, 0, 0, 70);
        rect(50, 50, 500, 331, 20);
        fill(255, 255, 255);
        
        textFont(createFont('Avenir'));
        textSize(34);
        text('S T O R Y', 300, 85);
        textSize(15);
        text('For nearly 185 years, the order of the Ninja guarded the land of Chim Chang, maintaining peace and justice throughout the land. You were a student at the 144th Ninja School from age 6 to 18. When you turned 18, you were sent on your final test - guarding a faraway region by yourself. You excelled at that, but when you came back to the School, something was very wrong. A new order of ninja had arisen, the Red Ninja. These ninja were cruel, power-hungry, and evil. All of the former Ninja who did not follow them had been wiped out.\n\nIt\'s up to you, the last Ninja, to keep the order of the original Ninja alive. Don\'t be destroyed by the Red Ninja!', 75, 70, 450, 330);
        textFont(createFont('Avenir Bold'));
        
        Buttons.back.draw();
    }
    if(scene === 'Shop'){
        image(images.woodBG, 0, 0);
        
        fill(255);
        textSize(50);
        text('S H O P', 300, 70);
        
        fill(0, 0, 0, 50);
        rect(465, 30, 100, 50, 5);
        fill(255);
        textSize(30);
        text(coins, 530, 55);
        pushMatrix();
        translate(490, 55);
        scale(1.5);
        noStroke();
        strokeWeight(2);
        stroke(0, 0, 0, 30);
        fill(255, 255, 40);
        ellipse(0, 0, 20, 20);
        textSize(13);
        fill(0, 0, 0, 50);
        text('¢', 0, -1);
        popMatrix();
        
        switch(shop.img){
            case 0:
                image(images.gameBG, 150, 120, 300, 200);
            break;
            case 1:
                image(images.desertBG, 150, 120, 300, 200);
            break;
            case 2:
                image(images.volcanoBG, 150, 120, 300, 200);
            break;
            case 3:
                image(images.snowBG, 150, 120, 300, 200);
            break;
            case 4:
                image(images.cityBG, 150, 120, 300, 200);
            break;
            case 5:
                image(images.cloudBG, 150, 120, 300, 200);
            break;
            case 6:
                image(images.waterBG, 150, 120, 300, 200);
            break;
            case 7:
                image(images.spaceBG, 150, 120, 300, 200);
            break;
        }
        if(!shop.bought[shop.img]){
            noStroke();
            fill(0, 0, 0, 150);
            rect(150, 120, 300, 200);
            rectMode(CENTER);
            pushMatrix();
            translate(300, 200);
            rotate(-15);
            noFill();
            strokeWeight(20);
            stroke(163, 163, 163);
            arc(0, -25, 60, 60, -180, 0);
            noStroke();
            fill(150, 150, 150);
            rect(0, 23, 100, 90, 10);
            fill(181, 181, 181);
            rect(0, 15, 100, 90, 10);
            fill(0, 0, 0, 30);
            for(var i = 0; i < 86; i += 11){
                rect(-33, -22 + i, 33, 5);
            }
            popMatrix();
            rectMode(CORNER);
            
            fill(255);
            textSize(25);
            text(shop.prices[shop.img] + '¢', 190, 150);
            textSize(20);
            text('[ click to buy ]', 300, 292);
            if(mouseX > 150 && mouseX < 450 && mouseY > 120 && mouseY < 320){
                overButton = true;
                if(clicked && coins >= shop.prices[shop.img]){
                    coins -= shop.prices[shop.img];
                    shop.bought[shop.img] = true;
                    clicked = false;
                    if(!achievements[7].unlocked){
                        Notifs.push(new Notif('Shopper'));
                        achievements[7].unlocked = true;
                    }
                }
            }
        }
        if(shop.selected !== shop.img && shop.bought[shop.img]){
            fill(255);
            textSize(25);
            text('[ click to select]', 300, 230);
            if(mouseX > 150 && mouseX < 450 && mouseY > 120 && mouseY < 320){
                overButton = true;
                if(clicked){
                    shop.selected = shop.img;
                    clicked = false;
                }
            }
        }
        if(shop.selected === shop.img){
            fill(255);
            textSize(25);
            text('Selected', 300, 350);
        }
        noFill();
        strokeWeight(10);
        stroke(255, 255, 255, 100);
        rect(150, 120, 300, 200);
        
        if(shop.img > 0){
            Buttons.shopBack.draw();
        }
        if(shop.img < shop.bought.length - 1){
            Buttons.shopNext.draw();
        }
        
        Buttons.back.draw();
    }
    if(scene === 'Achievements'){
        image(images.woodBG, 0, 0);
        
        fill(255);
        textSize(30);
        text('A C H I E V E M E N T S', 300, 70);
        
        if(achievements[0].unlocked && achievements[1].unlocked && achievements[2].unlocked && achievements[3].unlocked && achievements[4].unlocked && achievements[5].unlocked && achievements[6].unlocked && achievements[7].unlocked && achievements[8].unlocked && !achievements[9].unlocked){
            Notifs.push(new Notif('Overachiever'));
            achievements[9].unlocked = true;
        }
        
        for(var i = 0; i < achievements.length; i++){
            pushMatrix();
            translate(120 + (i * 70), 100);
            if(i >= 5){
                translate(-350, 100);
            }
            stroke(145, 101, 53);
            fill(181, 122, 58);
            if(achievements[i].unlocked){
                stroke(201, 201, 44);
                fill(232, 232, 49);
            }
            strokeWeight(4);
            ellipse(40, 40, 48, 48);
            pushMatrix();
            translate(50, 61);
            rotate(-20);
            beginShape();
            vertex(-5, 0);
            vertex(5, 0);
            vertex(5, 20);
            vertex(0, 15);
            vertex(-5, 20);
            endShape(CLOSE);
            popMatrix();
            pushMatrix();
            translate(30, 61);
            rotate(20);
            beginShape();
            vertex(-5, 0);
            vertex(5, 0);
            vertex(5, 20);
            vertex(0, 15);
            vertex(-5, 20);
            endShape(CLOSE);
            popMatrix();
            strokeWeight(2);
            ellipse(40, 40, 36, 36);
            fill(achievements[i].unlocked ? color(201, 201, 44) : color(145, 101, 53));
            textSize(30);
            text('★', 40, 38);
            popMatrix();
            
            if((i < 5 && dist(160 + (i * 70), 140, mouseX, mouseY) < 24) || (i >= 5 && dist(160 + (i * 70) - 350, 240, mouseX, mouseY) < 24)){
                noStroke();
                fill(0, 0, 0, 50);
                rect(0, 290, width, 70);
                textSize(20);
                fill(255, 255, 255);
                text(achievements[i].name, 300, 315);
                textSize(15);
                text(achievements[i].desc, 300, 335);
            }
        }
        
        fill(0, 0, 0, 100);
        textSize(20);
        text('[ hover over ribbons for more info ]', 300, 375);
        //text('Coming soon!', 300, 200);
        
        Buttons.back.draw();
    }
    if(scene === 'Game'){
        switch(shop.selected){
            case 0:
                image(images.gameBG, 0, 0);
            break;
            case 1:
                image(images.desertBG, 0, 0);
            break;
            case 2:
                image(images.volcanoBG, 0, 0);
            break;
            case 3:
                image(images.snowBG, 0, 0);
            break;
            case 4:
                image(images.cityBG, 0, 0);
            break;
            case 5:
                image(images.cloudBG, 0, 0);
            break;
            case 6:
                image(images.waterBG, 0, 0);
            break;
            case 7:
                image(images.spaceBG, 0, 0);
            break;
        }
        
        fill(0, 0, 0, 50);
        ellipse(300, 200, 100, 100);
        fill(255);
        textSize(50);
        text(score, 300, 200);
        
        if(frameCount % 50 === 0){
            score ++;
        }
        if(frameCount % 600 === 0){
            fallingSs.push(new fallingS(random(100, 500), -50));
        }
        if(frameCount % 100 === 20){
            Coins.push(new Coin(random(100, 500), -50));
        }
        if(frameCount % enemyFrequency === 0){
            Enemies.push(new Enemy());
        }
        if(frameCount % 100 === 0 && enemyFrequency > 1){
            enemyFrequency --;
        }
        for(var i = Enemies.length - 1; i >= 0; i --){
            Enemies[i].draw();
            if(Enemies[i].x < -100 || Enemies[i].x > 700){
                Enemies.splice(i, 1);
            }
            if(circleCollide(Enemies[i], player)){
                trans.active = true;
                trans.nextScene = 'Lose';
            }
            if(dist(Enemies[i].x, Enemies[i].y, player.x, player.y) < 80){
                if((player.stabbing === 'left' && Enemies[i].x < player.x) || (player.stabbing === 'right' && Enemies[i].x > player.x) && player.y > Enemies[i].y - 30){
                    score += 3;
                    Enemies.splice(i, 1);
                }
            }
        }
        for(var i = Shurikens.length - 1; i >= 0; i --){
            Shurikens[i].draw();
            if(Shurikens[i].x < -50 || Shurikens[i].x > 650){
                Shurikens.splice(i, 1);
            }
        }
        for(var i = fallingSs.length - 1; i >= 0; i --){
            fallingSs[i].draw();
        }
        for(var i = Coins.length - 1; i >= 0; i --){
            Coins[i].draw();
        }
        player.draw();
        
        fill(28, 28, 28, 100);
        rect(30, 90, 50, 30, 5);
        rect(90, 90, 60, 30, 5);
        
        fill(255);
        textSize(20);
        text(howManyShurikens, 65, 105);
        textSize(15);
        text(coins, 130, 105);
        pushMatrix();
        translate(45, 105);
        noStroke();
        for(var i = 0; i < 360; i += 90){
            pushMatrix();
            rotate(i + 15);
            fill(191, 191, 191);
            triangle(-5, 0, 5, 0, 0, -10);
            fill(255, 255, 255);
            triangle(-5, 0, -3, 0, 0, -10);
            popMatrix();
        }
        noFill();
        stroke(255);
        strokeWeight(1);
        ellipse(0, 0, 6, 6);
        stroke(0, 0, 0, 50);
        strokeWeight(1);
        ellipse(0, 0, 3, 3);
        popMatrix();
        pushMatrix();
        translate(105, 105);
        noStroke();
        strokeWeight(2);
        stroke(0, 0, 0, 30);
        fill(255, 255, 40);
        ellipse(0, 0, 20, 20);
        textSize(13);
        fill(0, 0, 0, 50);
        text('¢', 0, -1);
        popMatrix();
        
        if(score > topScore){
            topScore = score;
        }
        
        // ACHIEVEMENTS
        if(score >= 30 && !achievements[0].unlocked){
            Notifs.push(new Notif('Good Start'));
            achievements[0].unlocked = true;
        }
        if(score >= 75 && !achievements[1].unlocked){
            Notifs.push(new Notif('Getting There'));
            achievements[1].unlocked = true;
        }
        if(score >= 150 && !achievements[2].unlocked){
            Notifs.push(new Notif('Better'));
            achievements[2].unlocked = true;
        }
        if(score >= 200 && !achievements[3].unlocked){
            Notifs.push(new Notif('Skills'));
            achievements[3].unlocked = true;
        }
        if(score >= 10 && usingNoWeapons && !achievements[4].unlocked){
            Notifs.push(new Notif('True Ninja'));
            achievements[4].unlocked = true;
        }
    }
    if(scene === 'Lose'){
        image(images.gameBG, 0, 0);
        
        fill(0, 0, 0, 100);
        rect(0, 0, width, height);
        
        fill(196, 196, 196);
        textSize(50);
        text('F A I L U R E', 300, 108);
        fill(255);
        text('F A I L U R E', 300, 105);
        textSize(20);
        text('The order of the Ninja is gone forever.', 300, 145);
        textSize(30);
        text('SCORE: ' + score + '\nTOP SCORE: ' + topScore + '', 300, 200);
        
        Buttons.restart.draw();
        Buttons.save.draw();
        Buttons.back.draw();
    }
    
    /* Notifications */
    for(var i = Notifs.length - 1; i >= 0; i --){
        Notifs[i].draw();
    }
    
    if(coins >= 50 && !achievements[5].unlocked){
        Notifs.push(new Notif('Money Maker'));
        achievements[5].unlocked = true;
    }
    if(coins >= 150 && !achievements[6].unlocked){
        Notifs.push(new Notif('Rich'));
        achievements[6].unlocked = true;
    }
    if(shop.bought[0] && shop.bought[1] && shop.bought[2] && shop.bought[3] && shop.bought[4]  && shop.bought[5] && shop.bought[6] && shop.bought[7] && !achievements[8].unlocked){
        Notifs.push(new Notif('Spender'));
        achievements[8].unlocked = true;
    }
    
    /* Frame & Texture */
    noFill();
    stroke(0, 0, 0, 10);
    for(var i = 40; i > 0; i -= 3){
        strokeWeight(i);
        rect(0, 0, width, height);
    }
    
    /* Transition */
    if(trans.active){
        pushMatrix();
        translate(4, 407);
        scale(1.3, 1);
        if(trans.out){
            rotate(-150 + trans.r);
        } else {
            rotate(-150 + (150 - trans.r));
        }
        translate(250, 0);
        noStroke();
        fill(0, 0, 0, trans.out ? trans.tr : 255 - trans.tr);
        rect(-315, -398, 620, 400);
        fill(227, 227, 227);
        beginShape();
        vertex(-160, -15);
        bezierVertex(-100, 5, 126, 5, 296, -15);
        bezierVertex(228, 76, -5, 28, -160, 15);
        endShape();
        fill(255, 255, 255, 100);
        beginShape();
        vertex(-160, -15);
        bezierVertex(-100, 5, 126, 5, 296, -15);
        bezierVertex(228, 37, -5, 12, -160, -6);
        endShape();
        fill(112, 112, 112);
        pushMatrix();
        translate(-276, -32);
        rotate(10);
        rect(-20, 0, 139, 25, 5);
        fill(0, 0, 0, 30);
        for(var i = -20; i < 105; i += 10){
            rect(i, 0, 5, 14, 5);
        }
        popMatrix();
        fill(176, 176, 176);
        rect(-167, -26, 10, 50, 5);
        popMatrix();
        if(!trans.out){
            if(trans.r < 10){
                scene = trans.nextScene;
                trans.out = true;
                trans.r = 150;
                trans.tr = 255;
                if(trans.nextScene === 'Game'){
                    score = 0;
                }
            }
        } else {
            if(trans.r < 1){
                trans.r = 150;
                trans.tr = 255;
                trans.out = false;
                trans.active = false;
            }
        }
        trans.r /= 1.2;
        trans.tr /= 1.2;
    }
    
    cursor(overButton ? 'pointer' : 'default');
    clicked = false;
    overButton = false;
    
    if(width < 600){
       fill(0, 0, 0, 200);
       rect(0, 0, 400, 400);
       
       textSize(25);
       fill(255, 255, 255);
       text("Be sure to set the SETTINGS to:\nwidth: 600\nheight: 400\nIf you want to continue\nplaying! ;)", 200, 200);
    }
};