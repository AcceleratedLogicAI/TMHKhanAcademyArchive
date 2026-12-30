/***
 ______________      __       _
|_____ _____   \    /  |     | |
     | |    |   \  /   |     | |
     | |    | |\ \/ /| |_____| |
     | |    | | \__/ |  _____  |
     | |    | |      | |     | |
     | |    | |      | |     | |
     |_|    |_|      |_|     |_|
_________________________________
 ___________   _  __
|_____ _____| | |/ / o 
     | | i    | / / s
     | | m    |  / t
     | | o    |  \ e
     | | t    | \ \ n
     | | h    | |\ \ k
     |_| y    |_| \_\ o

     P R O D U C T I O N S
_______________________________
 ___________   _  __
|_____ _____| | |/ / Animation
     | |      | / /   Studios
     | |      |  /
     | |      |  \
__   | |      | \ \
\ \__/ /      | |\ \
 \____/       |_| \_\

@About {
JK Animation Studios @JKAnimationStudios:\nWhen Squishy dissapeared from KA, there were A LOT of dissapointed and sad people. SO many people put thier best effor into making Among Us, then all of thier progress vanished. One of those people was me. Thank goodness RIGHT after I joined, Among Us went down. I felt angry at Squishy for just packing up and leaving. One day, I was looking at the HL (Hot List). Then, I saw it. It was called, "A poster for Among us!". I went to it, and at first, I laughed. "This guy could never make a 11,000 line of code game!", I thought, "It's probably just some random guy who barely knows coding." Just for fun, I decided to make a spin-off. I remembered a program I saw before that had a bean and decided to put it in. Then the creator of Project: Rebuild Among Us commented on my program. He said, "ooo, Nice, it seems like i need to push you into helping me out on making among us... do you want to help me out?". "Oh, no," I thought, "I have no way of commenting back!" You see, my chatting dosn't work, even though I have a verified email adress and 5,000 energy points, but I still can't chat! I haven't been banned, either. I decided to change the title of my project to "READ THE CODE, @TimothyKostenkoProductions." He ended up reading it. We chatted like this ever since. I figured out more about this person thn meets the eye. I no only found that he was a nice, honest, good person, but I also found a freind. We've been companions throughout this Among Us building "adventure". Nothing will stop either of us from rebuilding this game. I haven't had much social time ever since my chatting randomly disabled itself, but @TimothyKostenkoProductions changed all of that. Thanks, @TimothyKostenkoProductions, for helping me, but most of all, thank you for being my freind.
}

@Join_us {
    Among Us isn't the ONLY game we're gonna make. You can join Team _____ by going to this website:
https://khanacademy.org/computer-programming/join-team-______/WARNING: This website does not exist yet.
}

@To_do {
1. Finish finding rooms
2. Comeplete and remodel rooms
3. Create details in rooms
4. Create hallways
6. Create walls
7. Put in collisions
8. Make other crewmates imposters
9. Create all buttons
10. Make all buttons work
11. Make the main menu, how to, and credits screens - done!
11. Make the buttons for those scenes - done!
12. Make backgrounds
13. Release version 1.0
14. Learn more HTML
15. Release new versions of the game
16. Learn API
17. Create a multiplayer Among Us
18. Release version 2.0
19. Learn expert API
20. Create live multiplayer Among Us
21. Release version 3.0, the FINAL VERSION of KAmong Us.
}

***/

noStroke();

{
    var scroll1 = 0;
    var scroll2 = 0;
    var screen = "mainmenu";
    var scene = "menu";
    var startPoints = [[500, 500]];
    var n = 0;
    var m = 1000;
    var myColor = color(241, 21, 20);
    var room = "Cafeteria";
    var numOfAI = 11;
    var pressed = [];
    var imposter = floor(random(1, numOfAI));
    var names1 = ["Tip", "Jolly", "Small", "Mean", "Fussy", "Super", "Lot", "Plain", "Jelly"];
    var names2 = ["toes", "star", "mint", "tub", "star", "Imp", "thumb", "fingers", "bean", "miser"];
    var names3 = ["Nobody", "maniac", "sword", "madness", "spider-man", "bandit", "thumb", "Lycanth", "Imp", "ostor"];
    var choice1 = [floor(random(0, names1.length)), floor(random(0, names1.length)), floor(random(0, names1.length)), floor(random(0, names1.length)), floor(random(0, names1.length)), floor(random(0, names1.length)), floor(random(0, names1.length)), floor(random(0, names1.length)), floor(random(0, names1.length)), floor(random(0, names1.length)), floor(random(0, names1.length)), floor(random(0, names1.length)), floor(random(0, names1.length)), floor(random(0, names1.length)), floor(random(0, names1.length))];
    var choice2 = [floor(random(0, names2.length)), floor(random(0, names2.length)), floor(random(0, names2.length)), floor(random(0, names2.length)), floor(random(0, names2.length)), floor(random(0, names2.length)), floor(random(0, names2.length)), floor(random(0, names2.length)), floor(random(0, names2.length)), floor(random(0, names2.length)), floor(random(0, names2.length)), floor(random(0, names2.length)), floor(random(0, names2.length)), floor(random(0, names2.length)), floor(random(0, names2.length))];
        var choice3 = [floor(random(0, names3.length)), floor(random(0, names3.length)), floor(random(0, names3.length)), floor(random(0, names3.length)), floor(random(0, names3.length)), floor(random(0, names3.length)), floor(random(0, names3.length)), floor(random(0, names3.length)), floor(random(0, names3.length)), floor(random(0, names3.length)), floor(random(0, names3.length)), floor(random(0, names3.length)), floor(random(0, names3.length)), floor(random(0, names3.length)), floor(random(0, names3.length))];
    var name = [names1[choice1[0]] + names2[choice2[0]], names1[choice1[1]] + names2[choice2[1]] + names3[choice1[1]],
names1[choice1[2]] + names2[choice2[2]]+ names3[choice1[2]], names1[choice1[3]] + names2[choice2[3]]+ names3[choice1[3]], names1[choice1[4]] + names2[choice2[4]]+ names3[choice1[4]], names1[choice1[5]] + names2[choice2[5]]+ names3[choice1[5]], names1[choice1[6]] + names2[choice2[6]]+ names3[choice1[6]], names1[choice1[7]] + names2[choice2[7]]+ names3[choice1[7]], names1[choice1[8]] + names2[choice2[8]]+ names3[choice1[8]], names1[choice1[9]] + names2[choice2[9]]+ names3[choice1[9]], names1[choice1[10]] + names2[choice2[10]] + names3[choice1[10]], names1[choice1[11]] + names2[choice2[11]]+ names3[choice1[11]], names1[choice1[12]] + names2[choice2[12]]+ names3[choice1[12]], names1[choice1[13]] + names2[choice2[13]]+ names3[choice1[13]], names1[choice1[14]] + names2[choice2[14]]+ names3[choice1[14]]];
    var locations = [[random(n, m), random(n, m)], [random(n, m), random(n, m)], [random(n, m), random(n, m)],[random(n, m), random(n, m)],[random(n, m), random(n, m)],[random(n, m), random(n, m)],[random(n, m), random(n, m)],[random(n, m), random(n, m)],[random(n, m), random(n, m)],[random(n, m), random(n, m)],[random(n, m), random(n, m)],[random(n, m), random(n, m)],[random(n, m), random(n, m)], [random(n, m), random(n, m)]];
    var tiles = 300;
    var x = 1443;
    var y = 1178;
    var px = 200;
    var py = 200;
    var left = true;
    var colors = [
        color(19, 47, 210),// Blue
        color(18, 127, 45),// Green
        color(237, 83, 185),// Pink
        color(239, 125, 14),// Orange
        color(244, 244, 88),// Yellow
        color(63, 72, 78),// Black
        color(213, 224, 239),// White
        color(107, 48, 188),// Purple
        color(114, 73, 30),// Brown
        color(66, 249, 235),// Cyan
        color(80, 239, 58),// Lime
        color(241, 21, 20)// Red
];
    var lobby = [];
    var beanz = 0;
    var playerNameCol = color(255, 0, 0);
}// Global variables

{
    keyPressed = function () {
        pressed[keyCode] = pressed[key.toString().toLowerCase()] = true;
    };
    keyReleased = function () {
        pressed[keyCode] = pressed[key.toString().toLowerCase()] = false;
    };
    mouseClicked = function () {
        if (screen === "mainmenu" && mouseX >= 237.5 && mouseX <= 367.5 && mouseY >= 225 && mouseY <= 285) {
            screen = "playgame";
        }
        if (screen === "mainmenu" && mouseX >= 57.5 && mouseX <= 292.5 && mouseY >= 300 && mouseY <= 360) {
            screen = "howto";
        }
        if (screen === "mainmenu" && mouseX >= 307.5 && mouseX <= 542.5 && mouseY >= 300 && mouseY <= 360) {
            screen = "credits";
        }
        if (screen === "mainmenu" && mouseX >= 220 && mouseX <= 380 && mouseY >= 450 && mouseY <= 510) {
            screen = "info";
        }
        if (screen === "howto" && mouseX >= 220 && mouseX <= 380 && mouseY >= scroll1 + 1150 && mouseY <= scroll1 + 1210) {
            screen = "mainmenu";
            scroll1 = 0;
        }
        if (screen === "howto" && mouseX >= 220 && mouseX <= 380 && mouseY >= scroll1 + 1230 && mouseY <= scroll1 + 1290) {
            screen = "playgame";
            scroll1 = 0;
        }
        if (screen === "credits" && mouseX >= 30 && mouseX <= 150 && mouseY >= 30 && mouseY <= 90) {
            screen = "mainmenu";
        }
        if (screen === "info" && mouseX >= 385 && mouseX <= 535 && mouseY >= 25 && mouseY <= 85) {
            screen = "mainmenu";
        }
    };
}// Mouse and key functions

var cam = {
    x: -180,
    y: -250,
};// Camera function

var sprites = {
    drawVent: function(x, y) {
        /** Author: |-VEXCESS-|@**/
  pushMatrix();
    translate(x-116, y-118);
    strokeWeight(4);
    stroke(7, 4, 7);
    fill(136, 153, 159);
    rect(116, 118, 57, 42, 13);
    noStroke();
    fill(73, 86, 102);
    beginShape();
    vertex(124, 127);
    vertex(132, 125);
    vertex(162, 125);
    vertex(166, 128);
    vertex(123, 128);
    endShape();
    beginShape();
    vertex(123, 134);
    vertex(130, 132);
    vertex(162, 132);
    vertex(167, 135);
    vertex(123, 135);
    endShape();
    beginShape();
    vertex(123, 140);
    vertex(129, 138);
    vertex(162, 138);
    vertex(166, 141);
    vertex(124, 141);
    endShape();
    beginShape();
    vertex(123, 146);
    vertex(128, 144);
    vertex(160, 144);
    vertex(166, 147);
    vertex(123, 147);
    endShape();
    beginShape();
    vertex(123, 152);
    vertex(129, 150);
    vertex(162, 150);
    vertex(166, 153);
    vertex(123, 153);
    endShape();
    
    ellipse(122, 124, 3, 3);
    ellipse(167, 125, 3, 3);
    ellipse(169, 152, 3, 3);
    ellipse(122, 155, 3, 3);
  popMatrix();
},
    drawNavigationRoom: function(x, y, s){
        /** Author: |-VEXCESS-| **/
    pushMatrix();
        translate(x-36, y-12);
        scale(s);
        
        //first wall
        noStroke();
        pushMatrix();
            translate(-51, 154);
            fill(29, 38, 43);
            rect(102, 11, 53, 12);
            fill(18, 27, 31);
            rect(102, 23, 53, 6);
            fill(8, 13, 15);
            rect(102, 26, 53, 4);
            fill(48, 62, 69);
            rect(102, 29, 53, 33);
            fill(8, 13, 15);
            rect(102, 60, 53, 6);
            fill(34, 49, 54);
            rect(102, 63, 53, 6);
            fill(32, 43, 48);
            rect(102, 68, 53, 21);
            fill(8, 13, 15);
            rect(102, 89, 53, 7);
        popMatrix();
        
        //second wall
        fill(29, 38, 43);
        rect(102, 12, 208, 11);
        fill(18, 27, 31);
        rect(102, 23, 208, 6);
        fill(8, 13, 15);
        rect(102, 26, 208, 4);
        fill(48, 62, 69);
        rect(102, 29, 208, 33);
        fill(8, 13, 15);
        rect(102, 60, 208, 6);
        fill(34, 49, 54);
        rect(102, 63, 208, 6);
        fill(32, 43, 48);
        rect(102, 68, 208, 21);
        fill(8, 13, 15);
        rect(102, 89, 208, 6);
        
        noFill();
        stroke(8, 13, 15);
        rect(101, 31, 5, 8, 5);
        rect(199, 50, 5, 8, 5);
        rect(205, 31, 5, 8, 5);
        rect(304, 50, 5, 8, 5);
        
        noStroke();
        fill(8, 13, 15);
        rect(204, 12, 3, 79);
        
        //third wall
        stroke(10, 15, 15);
        strokeWeight(4);
        fill(25, 33, 37);
        beginShape();
        vertex(312, 14);
        vertex(491, 163);
        vertex(491, 237);
        vertex(312, 94);
        vertex(312, 14);
        endShape();
        fill(39, 58, 70);
        beginShape();
        curveVertex(489, 218);
        curveVertex(489, 218);
        curveVertex(489, 169);
        curveVertex(478, 158);
        curveVertex(385, 79);
        curveVertex(367, 68);
        curveVertex(348, 67);
        curveVertex(332, 74);
        curveVertex(325, 83);
        curveVertex(345, 100);
        curveVertex(489, 219);
        curveVertex(489, 219);
        endShape();
        strokeWeight(5);
        stroke(10, 15, 15);
        line(418, 111, 418, 119);
        line(418, 119, 421, 128);
        line(422, 128, 423, 142);
        line(423, 142, 421, 147);
        line(421, 146, 416, 150);
        strokeWeight(3);
        stroke(41, 50, 56);
        line(418, 111, 418, 119);
        line(418, 119, 421, 128);
        line(422, 128, 423, 142);
        line(423, 142, 421, 147);
        line(421, 146, 416, 150);
        
        //stuff on top wall
        strokeWeight(2);
        stroke(45, 32, 26);
        fill(180, 142, 83);
        rect(102, 44, 25, 6);
        strokeWeight(3);
        stroke(0, 0, 0);
        fill(138, 151, 156);
        rect(125, 33, 40, 24, 2);
        noStroke();
        fill(179, 179, 179);
        beginShape();
        vertex(134, 39);
        vertex(146, 45);
        vertex(158, 39);
        vertex(158, 53);
        vertex(146, 46);
        vertex(134, 53);
        vertex(134, 39);
        endShape();
        fill(0, 0, 0);
        strokeWeight(2);
        stroke(102, 102, 102);
        ellipse(146, 46, 4, 4);
        
        stroke(0, 0, 0);
        fill(98, 105, 110);
        rect(237, 31, 34, 27, 3);
        noStroke();
        fill(24, 24, 31);
        rect(241, 36, 27, 19, 2);
        stroke(73, 76, 87);
        beginShape();
        curveVertex(234, 66);
        curveVertex(249, 43);
        curveVertex(255, 40);
        curveVertex(261, 43);
        curveVertex(261, 59);
        endShape();
        beginShape();
        curveVertex(259, 62);
        curveVertex(259, 47);
        curveVertex(251, 47);
        curveVertex(236, 81);
        endShape();
        ellipse(255, 50, 1, 1);
        noStroke();
        fill(172, 12, 12);
        ellipse(263, 55, 5, 5);
        
        
        //floor
        noStroke();
        fill(68, 89, 102);
        beginShape();
        vertex(51, 250);
        vertex(103, 250);
        vertex(104, 95);
        vertex(313, 95);
        vertex(493, 241);
        vertex(494, 385);
        vertex(313, 533);
        vertex(103, 533);
        vertex(103, 379);
        vertex(51, 380);
        vertex(51, 250);
        endShape();
        
        stroke(64, 84, 92);
        fill(71, 93, 105);
        for(var y = 98; y < 535; y += 40){
          for(var x = 108; x < 296; x += 40){
            rect(x, y, 34, 33);
          }
        }
        
        //part on top of main floor
        strokeWeight(3);
        stroke(49, 61, 75);
        rect(51, 262, 252, 8);
        rect(50, 368, 253, 8);
        beginShape();
        curveVertex(304, 375);
        curveVertex(304, 376);
        curveVertex(360, 373);
        curveVertex(383, 368);
        curveVertex(398, 352);
        curveVertex(403, 313);
        curveVertex(392, 278);
        curveVertex(367, 264);
        curveVertex(324, 262);
        curveVertex(303, 262);
        curveVertex(303, 264);
        curveVertex(303, 270);
        curveVertex(307, 270);
        curveVertex(346, 271);
        curveVertex(363, 274);
        curveVertex(379, 283);
        curveVertex(387, 299);
        curveVertex(389, 334);
        curveVertex(383, 351);
        curveVertex(363, 365);
        curveVertex(303, 368);
        curveVertex(303, 368);
        curveVertex(304, 376);
        endShape();
        line(304, 376, 304, 263);
        
        fill(95, 119, 133);
        rect(51, 270, 251, 98);
        beginShape();
        curveVertex(304, 273);
        curveVertex(304, 270);
        curveVertex(352, 272);
        curveVertex(375, 281);
        curveVertex(386, 297);
        curveVertex(389, 331);
        curveVertex(385, 348);
        curveVertex(374, 360);
        curveVertex(360, 365);
        curveVertex(309, 367);
        curveVertex(304, 363);
        curveVertex(304, 365);
        curveVertex(304, 310);
        endShape();
        
        stroke(82, 104, 122);
        for(var i = 0; i < 8; i++){
          line(78+i*30, 361, 78+i*30, 277);
        }
        stroke(49, 61, 75);
        fill(71, 93, 105);
        rect(318, 314, 70, 6);
        
        fill(59, 75, 87);
        rect(399, 298, 48, 42);
        
        //panels on floor
        stroke(47, 57, 70);
        strokeWeight(2);
        fill(56, 82, 99);
        rect(140, 197, 137, 49);
        noStroke();
        fill(83, 120, 144);
        rect(141, 199, 135, 6);
        stroke(47, 57, 70);
        fill(100, 129, 146);
        rect(205, 198, 5, 47);
        
        pushMatrix();
          translate(0, 196);
          stroke(47, 57, 70);
          strokeWeight(2);
          fill(56, 82, 99);
          rect(140, 197, 137, 49);
          noStroke();
          fill(83, 120, 144);
          rect(141, 199, 135, 6);
          stroke(47, 57, 70);
          fill(100, 129, 146);
          rect(205, 198, 5, 47);
        popMatrix();
        
        //red stripes on floor
        noStroke();
        fill(113, 62, 87);
        rect(112, 529, 191, 3);
        rect(111, 381, 11, 148, 10);
        rect(103, 380, 20, 10, 10);
        rect(290, 377, 13, 155);
        rect(290, 102, 12, 159);
        rect(113, 101, 189, 10, 10);
        rect(112, 102, 10, 153, 10);
        rect(54, 250, 67, 6, 10);
        
        sprites.drawVent(116, 118);
        sprites.drawVent(116, 475);
        
        //top chair
        strokeWeight(3);
        stroke(14, 20, 27);
        fill(14, 20, 27);
        beginShape();
        curveVertex(342, 173);
        curveVertex(342, 173);
        curveVertex(363, 181);
        curveVertex(369, 192);
        curveVertex(367, 201);
        curveVertex(359, 206);
        curveVertex(332, 219);
        curveVertex(312, 214);
        curveVertex(291, 200);
        curveVertex(284, 149);
        curveVertex(295, 135);
        curveVertex(313, 141);
        curveVertex(334, 153);
        curveVertex(342, 174);
        curveVertex(342, 174);
        endShape();
        noStroke();
        fill(57, 77, 90);
        beginShape();
        curveVertex(321, 161);
        curveVertex(321, 161);
        curveVertex(325, 156);
        curveVertex(330, 153);
        curveVertex(323, 147);
        curveVertex(303, 138);
        curveVertex(293, 137);
        curveVertex(287, 144);
        curveVertex(295, 150);
        curveVertex(321, 161);
        endShape();
        fill(31, 45, 54);
        beginShape();
        curveVertex(330, 104);
        curveVertex(330, 218);
        curveVertex(329, 199);
        curveVertex(321, 176);
        curveVertex(320, 163);
        curveVertex(321, 162);
        curveVertex(286, 147);
        curveVertex(286, 148);
        curveVertex(286, 156);
        curveVertex(287, 173);
        curveVertex(290, 189);
        curveVertex(293, 200);
        curveVertex(300, 208);
        curveVertex(318, 215);
        curveVertex(330, 229);
        endShape();
        fill(22, 32, 39);
        beginShape();
        curveVertex(330, 217);
        curveVertex(330, 217);
        curveVertex(335, 216);
        curveVertex(341, 214);
        curveVertex(366, 199);
        curveVertex(364, 185);
        curveVertex(354, 192);
        curveVertex(345, 198);
        curveVertex(340, 202);
        curveVertex(340, 188);
        curveVertex(339, 172);
        curveVertex(333, 155);
        curveVertex(328, 154);
        curveVertex(321, 161);
        curveVertex(320, 174);
        curveVertex(330, 216);
        endShape();
        fill(55, 74, 87);
        beginShape();
        curveVertex(326, 186);
        curveVertex(361, 186);
        curveVertex(360, 182);
        curveVertex(343, 175);
        curveVertex(342, 180);
        curveVertex(342, 189);
        curveVertex(341, 201);
        curveVertex(351, 194);
        curveVertex(369, 187);
        endShape();
        strokeWeight(2);
        stroke(14, 20, 27);
        line(342, 188, 352, 181);
        
        //middle chair
        strokeWeight(3);
        stroke(14, 20, 27);
        fill(14, 20, 27);
        beginShape();
        curveVertex(411, 330);
        curveVertex(411, 330);
        curveVertex(414, 323);
        curveVertex(419, 295);
        curveVertex(414, 281);
        curveVertex(400, 279);
        curveVertex(375, 280);
        curveVertex(374, 269);
        curveVertex(370, 240);
        curveVertex(358, 231);
        curveVertex(345, 235);
        curveVertex(329, 256);
        curveVertex(329, 276);
        curveVertex(345, 329);
        curveVertex(359, 334);
        curveVertex(373, 333);
        curveVertex(400, 333);
        curveVertex(411, 331);
        curveVertex(411, 331);
        endShape();
        noStroke();
        fill(57, 77, 90);
        beginShape();
        curveVertex(344, 266);
        curveVertex(344, 266);
        curveVertex(355, 252);
        curveVertex(366, 240);
        curveVertex(358, 233);
        curveVertex(349, 235);
        curveVertex(341, 242);
        curveVertex(331, 257);
        curveVertex(331, 270);
        curveVertex(336, 262);
        curveVertex(344, 265);
        endShape();
        fill(23, 34, 41);
        beginShape();
        curveVertex(331, 265);
        curveVertex(331, 265);
        curveVertex(336, 261);
        curveVertex(344, 265);
        curveVertex(349, 282);
        curveVertex(353, 300);
        curveVertex(356, 313);
        curveVertex(360, 321);
        curveVertex(379, 321);
        curveVertex(397, 319);
        curveVertex(410, 321);
        curveVertex(409, 329);
        curveVertex(395, 331);
        curveVertex(369, 331);
        curveVertex(351, 332);
        curveVertex(345, 323);
        curveVertex(332, 281);
        curveVertex(331, 270);
        curveVertex(332, 265);
        endShape();
        fill(31, 45, 53);
        beginShape();
        curveVertex(357, 316);
        curveVertex(357, 316);
        curveVertex(373, 284);
        curveVertex(373, 283);
        curveVertex(372, 267);
        curveVertex(370, 247);
        curveVertex(364, 241);
        curveVertex(344, 266);
        curveVertex(345, 268);
        curveVertex(348, 277);
        curveVertex(351, 289);
        curveVertex(357, 315);
        endShape();
        fill(55, 75, 88);
        beginShape();
        curveVertex(357, 316);
        curveVertex(357, 316);
        curveVertex(368, 297);
        curveVertex(375, 283);
        curveVertex(380, 282);
        curveVertex(389, 282);
        curveVertex(399, 281);
        curveVertex(411, 282);
        curveVertex(417, 292);
        curveVertex(414, 314);
        curveVertex(410, 320);
        curveVertex(402, 319);
        curveVertex(385, 320);
        curveVertex(359, 321);
        curveVertex(357, 305);
        endShape();
        strokeWeight(1.5);
        stroke(0);
        line(359, 268, 371, 254);
        line(371, 288, 366, 276);
        line(366, 276, 364, 262);
        line(366, 275, 358, 284);
        line(352, 276, 357, 285);
        line(358, 284, 360, 295);
        line(360, 295, 359, 306);
        line(369, 311, 386, 309);
        line(386, 309, 402, 309);
        line(403, 287, 389, 289);
        line(390, 289, 377, 288);
        line(390, 290, 386, 309);
        
        //bottom chair
        strokeWeight(2);
        stroke(14, 20, 27);
        fill(14, 20, 27);
        beginShape();
        curveVertex(374, 480);
        curveVertex(374, 483);
        curveVertex(364, 474);
        curveVertex(361, 442);
        curveVertex(363, 434);
        curveVertex(357, 422);
        curveVertex(339, 420);
        curveVertex(309, 427);
        curveVertex(300, 437);
        curveVertex(301, 457);
        curveVertex(305, 474);
        curveVertex(306, 494);
        curveVertex(321, 511);
        curveVertex(334, 517);
        curveVertex(336, 514);
        curveVertex(375, 514);
        endShape();
        noStroke();
        fill(57, 77, 90);
        beginShape();
        curveVertex(316, 440);
        curveVertex(316, 440);
        curveVertex(329, 437);
        curveVertex(346, 435);
        curveVertex(358, 435);
        curveVertex(359, 429);
        curveVertex(352, 422);
        curveVertex(337, 422);
        curveVertex(319, 426);
        curveVertex(306, 431);
        curveVertex(311, 434);
        curveVertex(315, 439);
        endShape();
        fill(22, 32, 40);
        beginShape();
        curveVertex(344, 505);
        curveVertex(344, 505);
        curveVertex(333, 499);
        curveVertex(325, 491);
        curveVertex(324, 474);
        curveVertex(323, 454);
        curveVertex(318, 437);
        curveVertex(311, 432);
        curveVertex(303, 434);
        curveVertex(302, 448);
        curveVertex(304, 463);
        curveVertex(308, 474);
        curveVertex(308, 494);
        curveVertex(316, 504);
        curveVertex(335, 514);
        curveVertex(344, 505);
        endShape();
        fill(33, 46, 54);
        beginShape();
        curveVertex(344, 441);
        curveVertex(319, 440);
        curveVertex(326, 437);
        curveVertex(352, 433);
        curveVertex(360, 435);
        curveVertex(357, 441);
        curveVertex(348, 443);
        curveVertex(328, 447);
        curveVertex(350, 447);
        curveVertex(358, 445);
        curveVertex(359, 449);
        curveVertex(361, 471);
        curveVertex(358, 476);
        curveVertex(336, 485);
        curveVertex(324, 491);
        curveVertex(323, 486);
        curveVertex(322, 450);
        curveVertex(315, 441);
        endShape();
        fill(52, 71, 83);
        beginShape();
        curveVertex(344, 505);
        curveVertex(345, 506);
        curveVertex(359, 495);
        curveVertex(373, 485);
        curveVertex(369, 482);
        curveVertex(360, 477);
        curveVertex(333, 488);
        curveVertex(337, 485);
        curveVertex(324, 491);
        curveVertex(329, 497);
        curveVertex(342, 505);
        endShape();
        strokeWeight(1.5);
        stroke(0);
        line(333, 477, 333, 465);
        line(333, 465, 328, 453);
        line(333, 465, 351, 460);
        line(351, 460, 350, 449);
        line(351, 460, 354, 473);
        line(354, 497, 347, 493);
        line(347, 493, 340, 490);
        line(367, 488, 359, 481);
        
        //main dashboard
        stroke(0, 0, 0);
        fill(61, 64, 76);
        rect(423, 255, 11, 17, 100);
        fill(0, 0, 0);
        beginShape();
        curveVertex(491, 367);
        curveVertex(491, 367);
        curveVertex(452, 398);
        curveVertex(439, 404);
        curveVertex(424, 394);
        curveVertex(422, 383);
        curveVertex(418, 371);
        curveVertex(408, 362);
        curveVertex(407, 352);
        curveVertex(413, 346);
        curveVertex(437, 332);
        curveVertex(437, 331);
        curveVertex(438, 319);
        curveVertex(437, 262);
        curveVertex(424, 259);
        curveVertex(409, 256);
        curveVertex(403, 249);
        curveVertex(404, 239);
        curveVertex(407, 226);
        curveVertex(416, 215);
        curveVertex(437, 216);
        curveVertex(471, 219);
        curveVertex(489, 225);
        curveVertex(493, 238);
        curveVertex(493, 367);
        curveVertex(491, 367);
        endShape();
        noStroke();
        fill(69, 76, 90);
        beginShape();
        curveVertex(439, 399);
        curveVertex(439, 402);
        curveVertex(440, 365);
        curveVertex(428, 351);
        curveVertex(417, 349);
        curveVertex(410, 353);
        curveVertex(411, 361);
        curveVertex(420, 369);
        curveVertex(424, 377);
        curveVertex(426, 391);
        curveVertex(433, 398);
        curveVertex(439, 399);
        endShape();
        fill(46, 50, 59);
        beginShape();
        vertex(443, 401);
        vertex(471, 379);
        vertex(489, 365);
        vertex(490, 330);
        vertex(479, 341);
        vertex(459, 356);
        vertex(444, 364);
        vertex(444, 384);
        endShape();
        fill(82, 89, 99);
        beginShape();
        curveVertex(436, 360);
        curveVertex(442, 362);
        curveVertex(468, 346);
        curveVertex(488, 328);
        curveVertex(489, 306);
        curveVertex(489, 245);
        curveVertex(483, 225);
        curveVertex(441, 218);
        curveVertex(416, 218);
        curveVertex(407, 232);
        curveVertex(406, 251);
        curveVertex(420, 256);
        curveVertex(437, 256);
        curveVertex(441, 272);
        curveVertex(441, 328);
        curveVertex(428, 340);
        curveVertex(415, 347);
        curveVertex(426, 348);
        curveVertex(435, 353);
        curveVertex(441, 360);
        endShape();
        fill(93, 99, 107);
        beginShape();
        curveVertex(440, 331);
        curveVertex(440, 331);
        curveVertex(458, 319);
        curveVertex(479, 312);
        curveVertex(486, 313);
        curveVertex(489, 309);
        curveVertex(489, 242);
        curveVertex(489, 242);
        curveVertex(485, 239);
        curveVertex(472, 241);
        curveVertex(457, 248);
        curveVertex(440, 258);
        curveVertex(441, 265);
        curveVertex(440, 331);
        endShape();
        stroke(0, 0, 0);
        strokeWeight(1);
        fill(72, 71, 80);
        ellipse(434, 343, 6, 2);
        ellipse(442, 339, 6, 2);
        ellipse(450, 334, 6, 2);
        ellipse(456, 328, 6, 2);
        ellipse(450, 315, 6, 4);
        ellipse(450, 307, 6, 4);
        ellipse(459, 304, 6, 4);
        ellipse(459, 312, 6, 4);
        fill(57, 107, 142);
        beginShape();
        curveVertex(469, 310);
        curveVertex(469, 310);
        curveVertex(475, 308);
        curveVertex(482, 306);
        curveVertex(482, 298);
        curveVertex(482, 287);
        curveVertex(479, 287);
        curveVertex(477, 293);
        curveVertex(469, 298);
        curveVertex(469, 309);
        curveVertex(469, 309);
        endShape();
        beginShape();
        curveVertex(451, 284);
        curveVertex(451, 284);
        curveVertex(452, 294);
        curveVertex(463, 294);
        curveVertex(476, 284);
        curveVertex(481, 270);
        curveVertex(478, 261);
        curveVertex(469, 260);
        curveVertex(460, 265);
        curveVertex(453, 276);
        curveVertex(450, 289);
        curveVertex(451, 285);
        endShape();
        beginShape();
        curveVertex(482, 257);
        curveVertex(482, 257);
        curveVertex(481, 242);
        curveVertex(472, 243);
        curveVertex(466, 247);
        curveVertex(466, 253);
        curveVertex(468, 255);
        curveVertex(474, 255);
        curveVertex(481, 257);
        curveVertex(481, 257);
        endShape();
        stroke(0, 0, 0);
        line(441, 252, 442, 244);
        line(442, 244, 445, 237);
        line(433, 248, 434, 242);
        line(434, 242, 436, 237);
        line(425, 246, 425, 241);
        line(425, 241, 428, 235);
        line(416, 249, 417, 242);
        line(417, 242, 420, 236);
        fill(181, 0, 0);
        ellipse(441, 247, 6, 2);
        ellipse(435, 239, 6, 2);
        ellipse(426, 241, 6, 2);
        ellipse(420, 236, 6, 2);
        fill(143, 141, 122);
        rect(442, 258, 4, 9, 100);
        rect(450, 254, 4, 10, 100);
        rect(457, 249, 4, 11, 100);
        fill(57, 107, 142);
        beginShape();
        curveVertex(457, 235);
        curveVertex(457, 235);
        curveVertex(462, 226);
        curveVertex(453, 224);
        curveVertex(426, 222);
        curveVertex(422, 223);
        curveVertex(419, 226);
        curveVertex(421, 229);
        curveVertex(457, 235);
        curveVertex(457, 235);
        endShape();
        //steering wheel
        fill(29, 39, 46);
        stroke(0, 0, 0);
        strokeWeight(2);
        beginShape();
        curveVertex(430, 320);
        curveVertex(430, 320);
        curveVertex(436, 313);
        curveVertex(434, 291);
        curveVertex(426, 280);
        curveVertex(422, 283);
        curveVertex(425, 295);
        curveVertex(429, 318);
        curveVertex(429, 318);
        endShape();
        beginShape();
        curveVertex(436, 287);
        curveVertex(436, 287);
        curveVertex(438, 267);
        curveVertex(434, 253);
        curveVertex(428, 248);
        curveVertex(425, 252);
        curveVertex(428, 259);
        curveVertex(432, 271);
        curveVertex(432, 282);
        curveVertex(434, 286);
        curveVertex(434, 286);
        endShape();
        beginShape();
        curveVertex(432, 284);
        curveVertex(432, 284);
        curveVertex(447, 294);
        curveVertex(445, 298);
        curveVertex(440, 300);
        curveVertex(435, 297);
        curveVertex(432, 288);
        endShape();
        noStroke();
        fill(45, 61, 74);
        beginShape();
        curveVertex(431, 295);
        curveVertex(431, 295);
        curveVertex(431, 288);
        curveVertex(426, 282);
        curveVertex(424, 287);
        curveVertex(430, 295);
        endShape();
        beginShape();
        curveVertex(435, 267);
        curveVertex(435, 267);
        curveVertex(433, 254);
        curveVertex(428, 250);
        curveVertex(427, 256);
        curveVertex(430, 259);
        curveVertex(434, 265);
        endShape();
        
        //mini dashboard
        noStroke();
        fill(0, 0, 0);
        beginShape();
        curveVertex(422, 195);
        curveVertex(422, 195);
        curveVertex(421, 159);
        curveVertex(401, 138);
        curveVertex(355, 103);
        curveVertex(340, 104);
        curveVertex(327, 114);
        curveVertex(323, 123);
        curveVertex(325, 130);
        curveVertex(338, 140);
        curveVertex(381, 168);
        curveVertex(387, 181);
        curveVertex(389, 191);
        curveVertex(399, 194);
        curveVertex(408, 198);
        curveVertex(414, 201);
        curveVertex(421, 197);
        endShape();
        fill(68, 75, 89);
        beginShape();
        curveVertex(395, 192);
        curveVertex(394, 191);
        curveVertex(409, 184);
        curveVertex(420, 177);
        curveVertex(420, 193);
        curveVertex(420, 193);
        curveVertex(414, 199);
        curveVertex(407, 196);
        curveVertex(396, 193);
        endShape();
        fill(100, 110, 117);
        beginShape();
        curveVertex(391, 180);
        curveVertex(391, 190);
        curveVertex(407, 183);
        curveVertex(419, 172);
        curveVertex(417, 157);
        curveVertex(402, 142);
        curveVertex(356, 106);
        curveVertex(344, 104);
        curveVertex(328, 117);
        curveVertex(326, 127);
        curveVertex(341, 139);
        curveVertex(382, 165);
        curveVertex(389, 177);
        curveVertex(391, 187);
        endShape();
        stroke(0, 0, 0);
        fill(57, 110, 151);
        beginShape();
        vertex(393, 182);
        vertex(413, 169);
        vertex(409, 158);
        vertex(391, 172);
        vertex(393, 181);
        endShape();
        beginShape();
        vertex(386, 164);
        vertex(390, 160);
        vertex(390, 156);
        vertex(387, 152);
        vertex(381, 151);
        vertex(375, 154);
        vertex(385, 163);
        endShape();
        beginShape();
        vertex(395, 154);
        vertex(399, 151);
        vertex(400, 146);
        vertex(396, 142);
        vertex(390, 141);
        vertex(385, 144);
        vertex(396, 154);
        endShape();
        beginShape();
        vertex(369, 148);
        vertex(383, 137);
        vertex(362, 119);
        vertex(356, 123);
        vertex(350, 129);
        vertex(348, 134);
        vertex(369, 147);
        endShape();
        ellipse(339, 127, 4, 4);
        ellipse(332, 122, 4, 4);
        ellipse(344, 119, 4, 4);
        ellipse(338, 114, 4, 4);
        ellipse(345, 108, 4, 4);
        ellipse(352, 113, 4, 4);
        
        //entrance
        strokeWeight(2);
        stroke(37, 55, 57);
        fill(76, 114, 125);
        rect(38, 260, 12, 110, 3);
        for(var me = 0; me < 20; me++){
          line(40, 275+me*5, 48, 275+me*5);
        }
        
        noStroke();
        fill(0, 0, 0);
        beginShape();
        curveVertex(36, 182);
        curveVertex(36, 182);
        curveVertex(36, 254);
        curveVertex(40, 268);
        curveVertex(49, 270);
        curveVertex(54, 255);
        curveVertex(54, 193);
        curveVertex(52, 181);
        curveVertex(36, 180);
        endShape();
        
        stroke(0, 0, 0);
        fill(87, 122, 131);
        rect(37, 181, 15, 15);
        fill(131, 168, 180);
        rect(37, 196, 15, 52);
        fill(176, 213, 225);
        beginShape();
        curveVertex(45, 249);
        curveVertex(38, 249);
        curveVertex(40, 265);
        curveVertex(46, 268);
        curveVertex(50, 266);
        curveVertex(52, 258);
        curveVertex(51, 249);
        curveVertex(38, 258);
        endShape();
    popMatrix();
},
    drawEngine: function(x, y, size){
    /** Created By: |-VEXCESS-| **/
    pushMatrix();
        translate(x, y);
        scale(size/325);
        translate(-9, -21);
        
        //main body
        stroke(0, 0, 0);
        strokeWeight(2);
        rectMode(LEFT);
        fill(155, 100, 90);
        rect(10, 57, 267, 193);
        
        fill(0, 0, 0);
        rect(280, 60, 15, 10);
        
        noStroke();
        fill(0, 0, 0);
        ellipse(273, 153, 105, 194);
        fill(155, 100, 90);
        ellipse(271, 153, 105, 193);
        
        fill(205, 165, 155);
        rect(64, 79, 195, 14);

        noFill();
        strokeCap(SQUARE);
        strokeWeight(6);
        stroke(0, 0, 0);
        arc(267, 153, 12, 190, 90, 270);
        strokeWeight(4);
        stroke(40, 200, 200);
        arc(267, 153, 12, 190, 90, 270);
        stroke(171, 255, 255);
        arc(267, 153, 12, 190, 133, 245);
        
        strokeWeight(1.5);
        stroke(0, 0, 0);
        arc(275, 153, 12, 190, 90, 270);
        
        //shadow under bottom rail
        noStroke();
        fill(0, 0, 0, 70);
        rect(90, 213, 185, 36);
        arc(275, 213, 71, 71, 0, 90);
        
        //the box
        stroke(35, 55, 55);
        strokeWeight(2);
        fill(125, 155, 150);
        rect(11, 170, 78, 23);
        fill(90, 120, 120);
        rect(11, 193, 78, 22);
        fill(70, 96, 90);
        rect(11, 215, 78, 85);
        fill(90, 125, 120);
        quad(90, 193, 90, 145, 106, 157, 107, 203);
        fill(90, 130, 130);
        triangle(90, 193, 90, 216, 107, 203);
        fill(70, 90, 90);
        quad(90, 216, 90, 300, 106, 286, 107, 203);
        
        //stuff on the box
        noFill();
        stroke(80, 105, 100);
        rect(13, 205, 24, 8);
        rect(44, 195, 13, 18);
        stroke(40, 50, 50);
        rect(63, 205, 22, 8, 2);
        
        stroke(90, 60, 55);
        line(75, 211, 76, 261);
        line(63, 263, 76, 261);
        
        stroke(25, 90, 30);
        line(69, 209, 72, 208);
        line(69, 209, 69, 266);
        line(63, 267, 69, 266);
        
        stroke(45, 60, 90);
        line(78, 208, 81, 212);
        line(82, 231, 81, 212);
        bezier(82, 230, 80, 235, 95, 261, 62, 258);
        
        fill(130, 150, 150);
        stroke(0, 0, 0);
        strokeWeight(3);
        beginShape();
        vertex(19,239);
        vertex(57,239);
        vertex(63,280);
        vertex(26,280);
        vertex(19,276);
        vertex(19,239);
        endShape(CLOSE);
        noFill();
        strokeWeight(2);
        stroke(50, 60, 60);
        line(20,238, 24,280);
        arc(55, 259, 10, 30, 90, 250);
        noStroke();
        fill(10, 20, 10);
        quad(24,244, 27,275, 48,275, 44,244);
        fill(0, 130, 0);
        ellipse(29, 254, 3, 3);
        ellipse(34, 254, 3, 3);
        ellipse(39, 254, 3, 3);
        ellipse(30, 259, 3, 3);
        ellipse(35, 259, 3, 3);
        ellipse(31, 264, 3, 3);
        ellipse(36, 264, 3, 3);
        ellipse(41, 264, 3, 3);
        fill(10, 20, 10);
        stroke(125, 125, 125);
        ellipse(40, 260, 7, 5);
        ellipse(49, 260, 5, 5);
        
        //outer clamp things
        strokeWeight(2);
        stroke(55, 35, 35);
        fill(120, 70, 70);
        beginShape();
        curveVertex(265,81);
        curveVertex(266,80);
        curveVertex(282,83);
        curveVertex(292,91);
        curveVertex(291,98);
        curveVertex(278,95);
        curveVertex(247,98);
        curveVertex(241,93);
        curveVertex(246,84);
        curveVertex(264,80);
        endShape(CLOSE);
        
        beginShape();
        curveVertex(255,193);
        curveVertex(256,194);
        curveVertex(273,193);
        curveVertex(289,188);
        curveVertex(294,191);
        curveVertex(278,209);
        curveVertex(255,213);
        curveVertex(242,207);
        curveVertex(245,196);
        curveVertex(255,194);
        endShape(CLOSE);
        
        //inner clamp things
        noStroke();
        fill(155, 100, 90);
        beginShape();
        curveVertex(265,82);
        curveVertex(266,82);
        curveVertex(282,85);
        curveVertex(292,93);
        curveVertex(289,94);
        curveVertex(278,90);
        curveVertex(253,92);
        curveVertex(248,85);
        curveVertex(264,82);
        endShape(CLOSE);
        
        beginShape();
        curveVertex(255,195);
        curveVertex(256,196);
        curveVertex(273,195);
        curveVertex(289,190);
        curveVertex(292,191);
        curveVertex(278,200);
        curveVertex(255,205);
        curveVertex(247,202);
        curveVertex(248,197);
        curveVertex(255,196);
        endShape(CLOSE);
        
        //rail outline1
        noFill();
        stroke(60, 45, 30);
        strokeWeight(8);
        line(296, 65, 325, 65);
        arc(320, 74, 18, 18, -90, 0);
        line(329, 70, 329, 254);
        
        //rails1
        stroke(185, 135, 70);
        strokeWeight(3);
        line(296, 65, 325, 65);
        arc(320, 74, 18, 18, -90, 0);
        line(329, 70, 329, 254);
        
        //satellite dish on box
        stroke(0, 0, 0);
        fill(0, 0, 0);
        beginShape();
        curveVertex(98,283);
        curveVertex(100,284);
        curveVertex(93,273);
        curveVertex(95,255);
        curveVertex(100,246);
        curveVertex(113,250);
        curveVertex(117,255);
        curveVertex(122,267);
        curveVertex(120,278);
        curveVertex(100,284);
        endShape(CLOSE);
        strokeWeight(6);
        line(105, 264, 127, 247);
        line(112, 272, 127, 247);
        strokeWeight(2);
        fill(60, 70, 70);
        ellipse(130, 244, 7, 7);
        fill(35, 40, 50);
        ellipse(107, 262, 10, 31);
        fill(45, 50, 55);
        beginShape();
        curveVertex(98,283);
        curveVertex(98,283);
        curveVertex(94,273);
        curveVertex(94,255);
        curveVertex(100,246);
        curveVertex(112,250);
        curveVertex(106,255);
        curveVertex(105,264);
        curveVertex(112,279);
        curveVertex(100,284);
        endShape(CLOSE);
        fill(145, 145, 145);
        beginShape();
        vertex(105,230);
        vertex(117,224);
        vertex(125,247);
        vertex(119,253);
        vertex(112,249);
        vertex(106,231);
        endShape(CLOSE);
        fill(33, 33, 33);
        stroke(184, 0, 0);
        beginShape();
        vertex(110,232);
        vertex(115,230);
        vertex(121,245);
        vertex(116,248);
        endShape(CLOSE);
        stroke(65, 70, 85);
        line(102, 257, 105, 273);
        line(102, 257, 107, 249);
        line(102, 257, 96, 257);
        line(99, 267, 98, 257);
        line(102, 251, 98, 257);
        line(98, 252, 96, 257);
        
        //engine front light
        strokeWeight(2);
        stroke(15, 95, 140);
        fill(20, 215, 215);
        ellipse(321, 158, 12, 66);
        noStroke();
        fill(230, 255, 255);
        ellipse(322, 146, 7, 35);
        
        //other lights
        strokeWeight(2);
        stroke(15, 95, 140);
        fill(20, 215, 215);
        beginShape();
        vertex(289,71);
        vertex(296,78);
        vertex(304,91);
        vertex(311,113);
        vertex(297,89);
        vertex(281,68);
        endShape(CLOSE);
        
        beginShape();
        vertex(277,101);
        vertex(288,104);
        vertex(296,108);
        vertex(304,115);
        vertex(311,127);
        vertex(300,119);
        vertex(287,112);
        vertex(277,109);
        endShape(CLOSE);
        
        beginShape();
        vertex(276,138);
        vertex(291,138);
        vertex(304,140);
        vertex(308,142);
        vertex(308,144);
        vertex(298,147);
        vertex(276,147);
        endShape(CLOSE);
        
        beginShape();
        vertex(277,176);
        vertex(291,171);
        vertex(304,165);
        vertex(312,163);
        vertex(312,166);
        vertex(305,172);
        vertex(288,182);
        vertex(281,183);
        vertex(278,182);
        vertex(276,179);
        endShape(CLOSE);
        
        beginShape();
        vertex(285,223);
        vertex(291,218);
        vertex(301,208);
        vertex(313,192);
        vertex(315,192);
        vertex(313,199);
        vertex(301,223);
        vertex(289,234);
        vertex(286,236);
        vertex(283,232);
        endShape(CLOSE);
        
        noStroke();
        fill(230, 255, 255);
        beginShape();
        vertex(289,73);
        vertex(296,80);
        vertex(304,93);
        vertex(311,111);
        vertex(297,84);
        vertex(282,68);
        endShape(CLOSE);
        
        beginShape();
        vertex(277,104);
        vertex(288,107);
        vertex(296,111);
        vertex(304,118);
        vertex(311,127);
        vertex(300,117);
        vertex(289,111);
        vertex(279,108);
        endShape(CLOSE);
        
        beginShape();
        vertex(277,141);
        vertex(291,142);
        vertex(304,143);
        vertex(308,143);
        vertex(308,142);
        vertex(298,145);
        vertex(277,146);
        endShape(CLOSE);
        
        beginShape();
        vertex(277,177);
        vertex(291,172);
        vertex(304,166);
        vertex(312,164);
        vertex(311,166);
        vertex(305,169);
        vertex(288,179);
        vertex(281,180);
        vertex(279,176);
        vertex(277,179);
        endShape(CLOSE);
        
        beginShape();
        vertex(285,225);
        vertex(291,219);
        vertex(301,209);
        vertex(313,193);
        vertex(314,191);
        vertex(313,194);
        vertex(301,217);
        vertex(289,229);
        vertex(287,230);
        vertex(284,230);
        endShape(CLOSE);
        
        //rail outline 2
        noFill();
        stroke(60, 45, 30);
        strokeWeight(8);
        line(107, 221, 329, 221);
        for(var i = 0; i < 6; i++){
            line(142+i*32.2, 222, 142+i*32.2, 254);
        }
        
        //rails 2
        stroke(185, 135, 70);
        strokeWeight(3);
        line(107, 221, 329, 221);
        for(var i = 0; i < 6; i++){
            line(142+i*32.2, 222, 142+i*32.2, 254);
        }
        
        //grate/vent thing
        stroke(50, 45, 40);
        strokeWeight(2);
        fill(85, 105, 95);
        arc(106, 110, 8, 69, 100, 260);
        line(106, 75, 193, 75);
        line(106, 144, 193, 144);
        
        noStroke();
        fill(85, 105, 95);
        arc(190, 110, 8, 69, 93, 260);
        fill(60, 80, 85);
        rect(105, 76, 88, 10, 4);
        fill(40, 60, 60);
        rect(105, 84, 88, 2);
        fill(125, 120, 90);
        rect(105, 85, 81, 44);
        fill(161, 159, 138);
        rect(105, 93, 81, 8);
        fill(90, 85, 65);
        rect(105, 129, 81, 14);
        
        strokeWeight(2);
        noFill();
        stroke(50, 45, 40);
        arc(194, 110, 8, 69, 100, 260);
        stroke(70, 55, 40);
        for(var i = 0; i < 7; i++){
            arc(128+i*8.5, 110, 8, 69, 112, 225);
        }
        
        for(var i = 0; i < 5; i++){
            noStroke();
            fill(40, 60, 50);
            rect(105-sin(i*40)*3, 81+i*12.5, 13, 2);
            fill(110, 125, 110);
            rect(105-sin(i*40)*3, 83+i*12.5, 11, 2);
            fill(85, 105, 95);
            rect(105-sin(i*40)*2, 85+i*12, 11, 10);
            
            stroke(15, 95, 140);
            fill(230, 255, 255);
            ellipse(115-sin(i*40)*2, 88+i*12.5, 4, 9);
            
            pushMatrix();
                translate(295, 0);
                scale(-1, 1);
            
                noStroke();
                fill(40, 60, 50);
                rect(104+sin(i*40)*3, 81+i*12.5, 13, 2);
                fill(110, 125, 110);
                rect(105+sin(i*40)*3, 83+i*12.5, 11, 2);
                fill(85, 105, 95);
                rect(105+sin(i*40)*2, 85+i*12, 11, 10);
                
                stroke(15, 95, 140);
                fill(230, 255, 255);
                ellipse(115+sin(i*40)*2, 88+i*12.5, 4, 9);
            popMatrix();
        }
        
        //pipe on top of body
        noStroke();
        fill(30, 30, 30);
        rect(81, 54, 150, 18, 10);
        rect(81, 59, 150, 13, 1);
        rect(81, 49, 30, 18, 10);
        fill(90, 80, 70);
        rect(83, 56, 146, 10, 10);
        rect(83, 50, 26, 20, 10);
        fill(70, 60, 50);
        rect(83, 64, 146, 6, 1);
        rect(108, 60, 2, 7, 2);
        rect(128, 58, 2, 9, 2);
        rect(159, 58, 2, 9, 2);
        rect(197, 60, 2, 9, 2);
        fill(30, 30, 30);
        rect(99, 54, 10, 2, 2);
        
        //backbase
        strokeWeight(2);
        stroke(40, 25, 20);
        fill(85, 45, 45);
        beginShape();
        vertex(11,22);
        vertex(38,24);
        vertex(48,36);
        vertex(63,47);
        vertex(70,58);
        vertex(69,72);
        vertex(66,86);
        vertex(65,103);
        vertex(68,132);
        vertex(66,170);
        vertex(10,170);
        vertex(11,73);
        endShape(CLOSE);
        fill(100, 50, 50);
        beginShape();
        vertex(11,22);
        vertex(38,24);
        vertex(48,36);
        vertex(57,45);
        vertex(54,58);
        vertex(49,72);
        vertex(53,86);
        vertex(42,103);
        vertex(59,132);
        vertex(56,170);
        vertex(10,170);
        vertex(11,73);
        endShape(CLOSE);
        noStroke();
        fill(115, 70, 70);
        rect(10, 65, 40, 59, 10);
        fill(85, 45, 45);
        stroke(40, 25, 20);
        arc(64, 100, 30, 142, 105, 235);
        
        stroke(30, 30, 30);
        fill(70, 60, 50);
        beginShape();
            vertex(11,23);
            vertex(31,22);
            curveVertex(46,37);
            vertex(49,71);
            vertex(30,73);
            vertex(12,68);
            vertex(10,29);
            vertex(13,22);
            vertex(29,22);
        endShape(CLOSE);
        noStroke();
        fill(90, 80, 70);
        beginShape();
            vertex(10,24);
            vertex(30,22);
            curveVertex(45,37);
            vertex(49,68);
            vertex(39,71);
            vertex(34,51);
            vertex(15,34);
            vertex(23,42);
            vertex(15,35);
            vertex(14,30);
            vertex(15,23);
            vertex(29,23);
        endShape(CLOSE);
        strokeWeight(2);
        stroke(70, 60, 50);
        line(33, 23, 19, 56);
        line(48, 44, 27, 66);
        
        //pipe on base
        stroke(45, 40, 40);
        fill(70, 80, 80);
        beginShape();
        vertex(11,62);
        vertex(23,62);
        vertex(29,64);
        vertex(36,67);
        vertex(38,72);
        vertex(36,78);
        vertex(30,80);
        vertex(11,78);
        endShape(CLOSE);
        noStroke();
        fill(100, 115, 110);
        beginShape();
        vertex(11,63);
        vertex(23,63);
        vertex(29,65);
        vertex(36,68);
        vertex(37,72);
        vertex(36,75);
        vertex(30,75);
        vertex(21,71);
        vertex(11,70);
        endShape(CLOSE);
        stroke(70, 80, 80);
        line(21, 63, 17, 72);
        line(35, 67, 30, 77);
        
        //pipe from back panel to box 2 (grey)
        noStroke();
        fill(50, 50, 50);
        rect(54, 110, 33, 30, 15);
        rect(65, 113, 25, 65, 25);
        fill(70, 80, 80);
        rect(56, 112, 29, 26, 15);
        rect(67, 114, 21, 62, 25);
        fill(100, 110, 110);
        beginShape();
        vertex(64,113);
        vertex(74,113);
        vertex(81,115);
        vertex(87,122);
        vertex(87,128);
        vertex(87,168);
        vertex(81,171);
        vertex(75,170);
        vertex(74,169);
        vertex(73,152);
        vertex(74,137);
        vertex(75,130);
        vertex(71,126);
        vertex(65,126);
        vertex(62,122);
        vertex(62,116);
        endShape(CLOSE);
        noFill();
        stroke(70, 80, 80);
        line(69, 165, 80, 165);
        arc(77, 153, 27, 15, -120, -60);
        arc(78, 149, 27, 15, -120, -50);
        line(74, 135, 86, 122);
        line(68, 133, 74, 118);
        
        //pipe from base to box
        noStroke();
        fill(55, 35, 30);
        rect(15, 117, 23, 63, 60);
        rect(15, 164, 56, 19, 60);
        rect(47, 170, 25, 19, 7);
        fill(70, 60, 50);
        rect(17, 119, 19, 59, 60);
        rect(17, 166, 52, 15, 60);
        rect(49, 170, 21, 17, 7);
        fill(90, 80, 70);
        rect(22, 119, 13, 51, 60);
        rect(22, 166, 46, 5, 60);
        rect(54, 169, 15, 14, 3);
        noFill();
        stroke(70, 60, 50);
        line(18, 139, 29, 138);
        arc(28, 149, 20, 15, 50, 130);
        arc(61, 181, 27, 15, -130, -50);
        
        //pipe on main body
        noStroke();
        fill(35, 20, 15);
        rect(107, 189, 50, 24);
        rect(107, 189, 115, 24, 85);
        fill(70, 60, 50);
        rect(107, 191, 50, 20);
        rect(107, 191, 113, 20, 85);
        fill(90, 80, 70);
        rect(107, 199, 50, 12);
        rect(107, 198, 112, 13, 85);
        noFill();
        stroke(70, 60, 50);
        arc(140, 201, 10, 26, -11, 51);
        arc(152, 201, 35, 26, -10, 20);
        arc(188, 201, 20, 26, -13, 51);
        
        //pipe of body grey
        stroke(50, 50, 50);
        fill(65, 75, 75);
        beginShape();
        curveVertex(109,180);
        curveVertex(139,184);
        curveVertex(168,181);
        curveVertex(172,168);
        curveVertex(183,164);
        curveVertex(196,164);
        curveVertex(237,165);
        curveVertex(242,169);
        curveVertex(241,172);
        curveVertex(232,173);
        curveVertex(194,173);
        curveVertex(186,174);
        curveVertex(181,180);
        curveVertex(176,189);
        curveVertex(146,193);
        curveVertex(111,195);
        curveVertex(107,188);
        curveVertex(110,185);
        curveVertex(140,184);
        endShape(CLOSE);
        noStroke();
        fill(105, 115, 115);
        beginShape();
        curveVertex(109,181);
        curveVertex(139,185);
        curveVertex(168,182);
        curveVertex(172,169);
        curveVertex(183,165);
        curveVertex(196,165);
        curveVertex(237,166);
        curveVertex(241,169);
        curveVertex(240,169);
        curveVertex(232,169);
        curveVertex(194,169);
        curveVertex(186,169);
        curveVertex(175,171);
        curveVertex(171,186);
        curveVertex(146,189);
        curveVertex(112,191);
        curveVertex(108,189);
        curveVertex(111,186);
        curveVertex(140,185);
        endShape(CLOSE);
        stroke(65, 75, 75);
        line(114, 186, 114, 194);
        line(137, 186, 138, 193);
        line(198, 166, 197, 172);
        line(230, 165, 230, 168);
    popMatrix();
},
    EngineFloor: function(x, y, s, trueOrFalse) {
    /**Author ꘘລԺల ລຟລɎ ッ@FadeAway Edited by The Coding Legend**/
    pushMatrix();
        translate(x, y);
        scale(s);
        //squares
        for(var i = 0; i < 231; i += 41) {
            for (var f = 0; f < 217; f += 41) {
                strokeWeight(2);
                stroke(82, 73, 67);
                fill(93, 89, 84);
                rectMode(CENTER);
                rect(x + i, y + f, 40, 40);
                noStroke();
                fill(80, 77, 69);
                rect(x+11 + i , y+0 + f, 3, 12);
                rect(x+-12 + i , y+0 + f, 3, 12);
            }
            
        }
        //takes hides of the squares
        noStroke();
        fill(0, 0, 0);
        if (trueOrFalse) {
            triangle(x+-75, y+113, x+-16, y+-16, x+54, y+-17);
        } else {
            triangle(-5, 205, 45, 205, -5, 170);
        }
    popMatrix();
},//By ꘘລԺల ລຟລɎ ッ
    drawUpperEngine: function(x, y, s) {
    /**Author: The Coding Legend**/
    pushMatrix();
    translate(x, y);
    scale(s);
    //Engine floor
    sprites.EngineFloor(10, 10, 1.9, true);
    //Tubes
    fill(171, 124, 52);
    rect(180, 305, 460, 15, 10);
    rect(180, 135, 460, 15, 10);
    //Bottom set
    fill(147, 133, 115);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(-270, -170);
    //Top set
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(-270, 170);
    //Vent
    scale(0.5);
    translate(380, 100);
    fill(179, 179, 179);
    stroke(0, 0, 0);
    strokeWeight(3);
    rect(350, 50, 60, 50, 15);
    stroke(135, 135, 135);
    translate(0, -3);
    line(329, 38, 371, 38);
    translate(0, 10);
    line(329, 38, 371, 38);
    translate(0, 10);
    line(329, 38, 371, 38);
    translate(0, 10);
    line(329, 38, 371, 38);
    translate(-380, -100);
    scale(2);
    //Walls
    stroke(0, 0, 0);
    fill(115, 111, 102);
    strokeWeight(1.5);
    rect(250, 0, 300, 70);
    quad(100, -13, 100, 35, 16, 111, -13, 90);
    //Small shadow in the corner
    fill(81, 78, 68);
    noStroke();
    rect(393, 29, 17, 10);
    //Metal thing
    strokeWeight(10);
    stroke(60, 64, 63);
    line(300, 30, 300, -13);
    line(300, 5, 320, 5);
    line(320, 5, 320, -13);
    //Wires (I think)
    strokeWeight(5);
    stroke(31, 28, 22);
    line(340, -13, 343, 15);
    line(356, -13, 353, 7);
    //Mop
    strokeWeight(8);
    stroke(84, 83, 76);
    line(260, -13, 265, 23);
    rotate(-15);
    stroke(175, 172, 163);
    ellipse(240, 97, 20, 8);
    rotate(15);
    triangle(245, 34, 248, 37, 242, 38);
    //Other Wires
    stroke(0, 0, 0);
    noFill();
    beginShape();
        curveVertex(97, 52);
        curveVertex(26, 79);
        curveVertex(100, 144);
        curveVertex(497, 227);
    endShape();
    translate(12, 2);
    beginShape();
        curveVertex(-78, 52);
        curveVertex(15, 79);
        curveVertex(100, 144);
        curveVertex(497, 227);
    endShape();
    translate(-12, -15);
    //Ellipse thing
    stroke(0, 0, 0);
    strokeWeight(1);
    fill(173, 173, 173);
    ellipse(62, 57, 15, 25);
    //Wires attached to box
    stroke(255, 213, 0);
    strokeWeight(3);
    line(200, 30, 210, 30);
    line(226, -13, 210, 30);
    //Box
    stroke(0, 0, 0);
    rect(190, 30, 20, 20);
    //Drawing engine
    sprites.drawEngine(0, 100, 270);
    popMatrix();
},
    drawLowerEngine: function(x, y, s) {
    /**Author: The Coding Legend**/
    pushMatrix();
    translate(x, y);
    scale(s);
    //Engine floor
    sprites.EngineFloor(10, 10, 1.9, false);
    //Tubes
    fill(171, 124, 52);
    rect(180, 305, 460, 15, 10);
    rect(180, 135, 460, 15, 10);
    //Bottom set
    fill(147, 133, 115);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(-270, -170);
    //Top set
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(30, 0);
    rect(100, 305, 7, 15);
    translate(-270, 170);
    //Vent
    scale(0.5);
    translate(380, 690);
    fill(179, 179, 179);
    stroke(0, 0, 0);
    strokeWeight(3);
    rect(350, 50, 60, 50, 15);
    stroke(135, 135, 135);
    translate(0, -3);
    line(329, 38, 371, 38);
    translate(0, 10);
    line(329, 38, 371, 38);
    translate(0, 10);
    line(329, 38, 371, 38);
    translate(0, 10);
    line(329, 38, 371, 38);
    translate(-380, -690);
    scale(2);
    //Walls
    stroke(0, 0, 0);
    fill(115, 111, 102);
    strokeWeight(1.5);
    rect(76, 0, 150, 70);
    rect(325, 0, 150, 70);
    //Box
    fill(153, 153, 153);
    rect(130, 20, 15, 12);
    //Black wire
    strokeWeight(4);
    line(270, -13, 273, 20);
    //IKD What. Ladder?
    fill(78, 76, 63);
    stroke(78, 76, 63);
    rect(315, -13, 20, 89);
    stroke(95, 94, 82);
    strokeWeight(6);
    beginShape();
        vertex(325, -13);
        vertex(300, 0);
        vertex(325, 10);
        vertex(300, 28);
    endShape();
    strokeWeight(7);
    stroke(78, 74, 53);
    line(300, -13, 300, 30);
    line(330, -13, 330, 30);
    translate(-240, 0);
    fill(78, 76, 63);
    stroke(78, 76, 63);
    rect(315, -13, 20, 85);
    stroke(95, 94, 82);
    strokeWeight(6);
    beginShape();
        vertex(325, -13);
        vertex(300, 0);
        vertex(325, 10);
        vertex(300, 28);
    endShape();
    strokeWeight(8);
    stroke(78, 74, 53);
    line(300, -13, 300, 30);
    line(330, -13, 330, 30);
    translate(240, -10);
    //Lines
    stroke(122, 122, 122);
    strokeWeight(5);
    for (var i = 0; i < 5; i++) {
        stroke(94, 108, 115);
        line(345 + i * 3, -13, 345 + i * 3, 40);
        stroke(102, 102, 102);
        line(345 + i * 6, -13, 345 + i * 6, 41);
        stroke(54, 52, 54);
        line(345 + i * 7, -13, 345 + i * 7, 41);
    }
    noStroke();
    fill(92, 89, 83);
    rect(29, -13, 54, 112.5);
    //Drawing engine
    sprites.drawEngine(0, 100, 270);
    popMatrix();
},
    BedL: function(x,y){
    pushMatrix();
    scale(1.3);
    translate(0, -30);
    stroke(66, 65, 65);
    fill(252, 249, 249);
    rect(x+0,y+199,60,10,10);
    rect(x+1,y+194,80,10);
    ellipse(x+8,y+203,15,15);
    fill(29, 88, 162);
    rect(x+1,y+148,80,50);
    stroke(29, 88, 162);
    line(x+1, y+148, x+1, y+196);
    noStroke();
    fill(40, 140, 190);
    rect(x,y+149,76,42,0,0,4,0);
    fill(229, 232, 255);
    rect(x+1.2,y+145,24,42,3);
    popMatrix();
},
    BedR: function(x,y){
    pushMatrix();
    scale(1.3);
    translate(-92, -30);
    stroke(66, 65, 65);
    fill(252, 249, 249);
    rect(x+37,y+199,60,10,10);
    rect(x+17,y+194,80,10);
    ellipse(x+90,y+203,15,15);
    fill(29, 88, 162);
    rect(x+17,y+148,80,50);
    noStroke();
    fill(40, 140, 190);
    rect(x+22,y+149,74,42,0,0,0,4);
    fill(229, 232, 255);
    stroke(29, 88, 162);
    line(x+97, y + 149, x+97, y + 196);
    stroke(40, 140, 190);
    line(x+97, y + 150, x+97, y + 190);
    noStroke();
    fill(229, 232, 255);
    rect(x+75,y+145,24,42,3);
    popMatrix();
},
    MedWall: function(x,y){
fill(0, 238, 255);
quad(x+28, y+11,x+ 214, y+187, x+205, y+236, x+28, y+64);
fill(0,198,215);
quad(x+28, y+43,x+ 208, y+211, x+205, y+226, x+28, y+54);
fill(117, 112, 112);
quad(x+28, y+13,x+ 214, y+189, x+209, y+213, x+28, y+44);
},
    computer: function(x,y){
fill(252, 252, 252);
quad(x+302, y+306, x+343, y+340, x+342, y+370, x+304, y+338);
quad(x+303, y+338, x+343, y+369, x+309, y+370, x+272, y+338);
fill(0, 179, 255);
quad(x+306, y+315, x+338, y+340, x+337, y+361, x+308, y+338);
fill(179, 172, 172);
quad(x+301, y+340, x+333, y+365, x+309, y+366, x+277, y+338);
},
    Scanner: function(x,y){
fill(176, 204, 207);
stroke(3, 3, 3);
ellipse(x+371,y+489,30,40);
fill(176, 204, 207);
ellipse(x+371,y+517,100,60);
ellipse(x+371,y+514,100,50);
fill(135, 211, 165);
ellipse(x+371,y+511,80,30);
noStroke();
fill(73, 163, 109);
ellipse(x+346,y+511,30,20);
ellipse(x+396,y+511,30,20);
ellipse(x+371,y+526,20,30);
ellipse(x+370,y+502,15,15);
fill(230, 225, 225);
ellipse(x+344,y+511,19,2);
ellipse(x+400,y+511,19,2);
ellipse(x+371,y+519,2,10);
ellipse(x+370,y+500,2,10);
fill(98, 153, 160);
stroke(3, 3, 3);
ellipse(x+372,y+537,30,40);
fill(176, 204, 207);
noStroke();
ellipse(x+372,y+533,27,30);
stroke(0, 0, 0);
fill(98, 153, 160);
rotate(9);
ellipse(x+395,y+461,30,40);
fill(176, 204, 207);
noStroke();
ellipse(x+395,y+458,27,30);
rotate(140);
stroke(5, 5, 5);
fill(98, 153, 160);
ellipse(x+-98,y+-664,30,40);
fill(176, 204, 207);
noStroke();
ellipse(x+-98,y+-660,27,30);
resetMatrix();
},
    MedBay: function(x, y, s, x2, y2) {
pushMatrix();
translate(x2, y2);
scale(s);
fill(129, 154, 158);
noStroke();
rect(x+152,y+102,145,496);
noFill();
stroke(51, 50, 51);
strokeWeight(2);
rect(x+121,y+101,100,48);
rect(x+221,y+101,100,48);
rect(x+150,y+150,100,75);
rect(x+78,y+150,100,75);
rect(x+150,y+225,100,75);
rect(x+150,y+225,100,75);
rect(x+121,y+225,100,75);
rect(x+150,y+300,100,75);
rect(x+78,y+300,100,75);
rect(x+150,y+375,100,75);
rect(x+121,y+375,100,75);
rect(x+150,y+450,100,75);
rect(x+78,y+450,100,75);
rect(x+150,y+525,100,74);
rect(x+121,y+525,100,74);
rect(x+151,y+-13,98,597);
fill(82, 79, 79);
rect(x+10,y+10,10,10,10);
fill(143, 137, 137);
rect(x+155,y+54,90,40,10);
fill(69, 68, 68);
rect(x+162,y+58,74,3,10);
rect(x+159,y+64,82,3,10);
rect(x+159,y+70,82,3,10);
rect(x+159,y+76,82,3,10);
rect(x+159,y+82,82,3,10);
rect(x+162,y+88,74,3,10);
fill(143, 137, 137);
rect(x+155,y+9,90,40,10);
fill(69, 68, 68);
rect(x+162,y+13,74,3,10);
rect(x+159,y+19,82,3,10);
rect(x+159,y+25,82,3,10);
rect(x+159,y+31,82,3,10);
rect(x+159,y+37,82,3,10);
rect(x+162,y+43,74,3,10);
noStroke();
fill(152, 177, 180);
rect(x+1,y+0,150,600);
rect(x+249,y+0,354,600);
fill(109, 132, 137);
rect(x+10,y+10,112,590);
rect(x+274,y+10,113,590);
rect(x+386,y+499,170,128);
triangle(x+348, y+307, x+557, y+500, x+350, y+512);
stroke(43, 42, 42);
fill(91, 109, 113);
rect(x+0,y+266,150,3);
rect(x+0,y+457,150,3);
rect(x+249,y+457,150,3);
rect(x+249,y+266,150,3);
rect(x+401,y+533,182,3);
rect(x+400,y+314,3,275);
noStroke();
rect(x+251,y+458,150,1);
rect(x+402,y+534,150,1);
stroke(82, 79, 79);
fill(82, 79, 79);
rect(x+400,y+0,200,315);
triangle(x+569, y+316, x+619, y+519, x+401, y+315); 
rect(x+553,y+294,53,141);
triangle(x+0, y+520, x+120, y+612, x+0, y+612);
rect(x+575,y+478,24,121);
rect(x+0,y+-15,151,16);
rect(x+250,y+-15,350,16);
stroke(3, 3, 3);
fill(161, 193, 196);
rect(x+1,y+10,150,90);
rect(x+250,y+10,150,90);
fill(51, 131, 168);
noStroke();
rect(x+2,y+79,148,20);
rect(x+251,y+79,148,20);
fill(81, 165, 203);
rect(x+2,y+75,148,5);
rect(x+251,y+75,148,5);
fill(171, 49, 96);
pushMatrix();
translate(0, 7.5);
rect(x+100,y+40,30,10);
rect(x+110,y+30,10,30);
rect(x+270,y+40,30,10);
rect(x+280,y+30,10,30);
noStroke();
rect(x+109,y+41,16,8);
rect(x+277,y+41,16,8);
popMatrix();
stroke(55, 91, 107);
noFill();
line(x+75,y+13,x+75,110);
line(x+4,y+20,148,y+20);
line(x+4,y+30,148,y+30);
line(x+325,y+13,x+325,y+95);
line(x+253,y+20,x+397,y+20);
line(x+255,y+30,x+397,y+30);
sprites.computer(168,96);
sprites.BedL(0,-10);
sprites.BedL(0,85);
sprites.BedR(301,-10);
sprites.BedR(301,85);
sprites.Scanner(0,0);
popMatrix();
},
    uploadData: function(x, y, s) {
  /** Author: Name@dauntlessStudios **/
    pushMatrix();
    translate(x, y);
    scale(s);
    
    // Code
    fill(0);
    rect(0, 0, 25, 20, 4);
    fill(148, 148, 148);
    rect(2, 2, 21, 16, 1);
    fill(71, 71, 71);
    rect(4, 4, 17, 12, 1);
    fill(255, 0, 0);
    rect(17, 14, 2, 4);
    strokeCap(SQUARE);
    fill(148);
    arc(12, 15, 7, 7, 231, 311);
    noFill();
    stroke(148);
    strokeWeight(2);
    arc(12, 13, 8, 8, 219, 332);
    arc(12, 10, 11, 8, 205, 354);
    
  popMatrix();
},
    Storage_Boxes: function(x, y, s) {
  /** Author: dauntlessStudios@username **/
  pushMatrix();
  translate(x, y);
  scale(s);

//center big box
fill(128, 179, 124);
strokeWeight(3);
rect(18,140,209,169,1);
strokeWeight(1);
rect(23,145,199,159);
strokeWeight(2);
line(81,218,24,218);
line(93,250,83,218);
line(221,218,164,218);
line(102,331,164,218);
fill(255, 255, 255);
textSize(8);
text("Side",32,209,50,50);
text("Overside",187,211,50,50);
fill(82, 128, 82);
rect(18,57,210,83);
rect(22,61,200,74);
triangle(227,61,237,198,227,306);

// Side blue Box
var Blue_Box = function(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
fill(145, 208, 242);
rect(-75,115,92,139);
strokeWeight(1);
line(15,124,-65,124);
line(17,248,-65,248);
line(-54,247,-54,125);
var a = 125;
line(-54+10,247,-54+10,a);
line(-54+20,247,-54+20,a);
line(-54+30,247,-54+30,a);
line(-54+40,247,-54+40,a);
line(-54+50,247,-54+50,a);
line(-54+60,247,-54+60,a);
fill(131, 164, 230);
rect(-75,-47,171,158);
line(19,117,-73,-41);
  popMatrix();
};

Blue_Box(0,-57,1);
// Side red box
fill(138, 63, 63);
rect(96,-44,173,99);
rect(100,-37,162,87);
fill(194, 120, 120);
rect(231,56,38,164);
line(252,57,252,217);

//gas can
var Gas_Can = function(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
fill(113, 189, 199);
stroke(113, 189, 199);
rect(257,187,45,58);
ellipse(280,248,44,24);
fill(160, 224, 232);
ellipse(280,189,44,24);
fill(87, 159, 161);
arc(258,254,68,-118,51,86);
strokeWeight(1);
fill(92, 81, 81);
ellipse(280,182,33,20);
popMatrix();
};
Gas_Can(0,0,1);
Gas_Can(16,44,1);

//the small boxes facing the same way
stroke(0, 0, 0);
var Small_Box = function(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
strokeWeight(3);
fill(97, 135, 94);
quad(14,74,15,6,69,41,69,114);
fill(42, 92, 44);
quad(122,74,126,6,69,41,69,114);
fill(77, 110, 60);
quad(15,6,70,-21,127,6,68,40);
strokeWeight(1);

quad(18,72,18,13,64,43,65,106);
fill(42, 92, 44);
quad(117,71,120,17,76,43,74,103);
fill(77, 110, 60);
quad(24,6,70,-16,114,5,70,32);
strokeWeight(2);

line(30,49,19,39);
line(63,75,52,67);
line(30,49,32,74);
line(44,84,52,67);
line(33,75,44,85);

line(76,75,117,47);


fill(255, 255, 255);
ellipse(70,26,10,5);
popMatrix();
}; // Code

Small_Box(45,261,1);
Small_Box(16,-3,1.05);
Small_Box(-187,79,0.9);
  popMatrix();
},// Boxes in Storage
    Security: function(x, y, s) {
    /** Author: Dream@DreamWasntTaken **/
    pushMatrix();
    translate(x, y);
    scale(s);

    //Seperators
    fill(59, 56, 56);
    strokeWeight(0);
    
    rect(148, 155, 9, 93);
    rect(48, 155, 9, 93);
    rect(248, 155, 9, 93);
    rect(348, 155, 9, 93);
    fill(112, 105, 105);
    rect(150, 155, 5, 93);
    rect(50, 155, 5, 93);
    rect(250, 155, 5, 93);
    rect(350, 155, 5, 93);
    fill(51, 51, 51);
    rect(150, 186, 5, 27,3);
    rect(50, 186, 5, 27,3);
    rect(250, 186, 5, 27,3);
    rect(350, 186, 5, 27,3);
    
    
    //keyborad
    var keybines = function(x, y, s) {
      pushMatrix();
      translate(x, y);
      scale(s);
    
    fill(107, 99, 99);
    rect(57,203,91,22,3);
    fill(71, 68, 68);
    rect(56,223,91,6,1);
    fill(81, 194, 85);
    ellipse(136,217,5,5);
    ellipse(142,217,5,5);
    ellipse(130,217,5,5);
    fill(191, 168, 168);
    rect(63,209,10,4,5);
    rect(63,216,10,4,5);
    fill(51, 71, 50);
    rect(81,209,41,10);
      popMatrix();
    
    };
    keybines(0,0,1);
    keybines(100,0,1);
    keybines(199,-4,1);
    
    /**{Chairs**/
    var Chairs = function(x, y, s) {
      
      pushMatrix();
      translate(x, y);
      scale(s);
    strokeWeight(3);
    fill(227, 102, 102);
    beginShape();
    
    curveVertex(110,  427);
    curveVertex(128,  255);
    curveVertex(122,  207);
    curveVertex(86,  207);
    curveVertex(81, 255);
    curveVertex(98, 427);
    
    endShape();
    
    fill(130, 23, 23);
    strokeWeight(3);
    rect(80,255,48,12,30);
    beginShape();
    noStroke();
    curveVertex(121,  427);
    curveVertex(128,  255);
    curveVertex(122,  215);
    curveVertex(89,  215);
    curveVertex(82, 255);
    curveVertex(98, 427);
    
    endShape();
    strokeWeight(3);
    stroke(0, 0, 0);
    popMatrix();
    };
    
    
    fill(143, 135, 135);
    rect(57,155,91,50,3);
    rect(157,155,91,50,3);
    rect(257,155,91,50,3);
    fill(54, 50, 50);
    rect(61,161,83,42,4);
    rect(161,161,83,42,4);
    rect(261,161,83,42,4);
    
    rect(65,164,76,37,4);
    rect(165,164,76,37,4);
    rect(265,164,76,37,4);
    
    fill(141, 235, 136);
    rect(68,167,71,32,4);
    rect(168,167,71,32,4);
    rect(268,167,71,32,4);
    
    fill(15, 33, 14);
    textSize(5);
    text("Don't \nRead!",167,168,43,182);
    text("Task completed",301,174,43,182);
    noFill();
    rect(274,170,20,4);
    strokeWeight(4);
    point(277,187);
    point(284,187);
    point(291,187);
    Chairs(0,0,1);
    Chairs(196,-1,1);
    
    popMatrix();
},// By Dream
    AdminTable: function(x, y, s) {
  /** Author: Tiny252112@Tiny252112 **/
  pushMatrix();
  translate(x, y);
  scale(s);

  var x = 100;
var y = 100;

strokeWeight(2);
fill(174, 173, 184);
rect(x+30, y+50, 175, 71);
fill(117, 118, 130);
rect(x+30, y+120, 175, 15);
rect(x+84, y+135, 70, 10);

//Left Panel
line(x+33, y+56, x+53, y+56);
line(x+33, y+56, x+29, y+59);
line(x+33, y+116, x+53, y+116);
line(x+33, y+116, x+29, y+119);
line(x+28, y+60, x+28, y+119);
line(x+54, y+56, x+54, y+114);
line(x+33, y+93, x+53, y+93);
line(x+33, y+93, x+29, y+96);
noStroke();
fill(76, 143, 76);
rect(134, 194, 19, 21);
rect(131, 207, 1, 10);
rect(133, 194, 1, 10);
rect(131, 196, 10, 19);
fill(143, 143, 143);
ellipse(145, 163, 4, 4);
ellipse(145, 168, 4, 4);
ellipse(145, 173, 4, 4);
ellipse(145, 178, 4, 4);
ellipse(145, 183, 4, 4);
ellipse(136, 176, 4, 21);
fill(167, 255, 153);
ellipse(142, 204, 10, 10);
rect(135, 194, 15, 2);
rect(135, 195, 2, 4);
rect(148, 195, 2, 4);
rect(135, 212, 15, 2);
rect(135, 209, 2, 4);
rect(148, 209, 2, 4);
stroke(0, 0, 0);
fill(101, 168, 86);
rect(x+61, y+63, 113, 43);

//Right card swiper
line(280, 214, 280, 157);
line(280, 214, 305, 214);
line(280, 155, 309, 155);
line(309, 155, 316, 158);
line(316, 175, 316, 158);
line(316, 175, 309, 178);
line(316, 175, 305, 174);
line(305, 175, 307, 178);
line(305, 215, 307, 218);
line(305, 175, 280, 175);
line(307, 178, 307, 217);
noStroke();
fill(168, 168, 168);
rect(281, 156, 27, 17);
rect(305, 159, 10, 14);
rect(306, 157, 8, 6);
fill(9, 66, 0);
rect(283, 179, 8, 31);
rect(297, 157, 4, 15);
fill(143, 143, 143);
ellipse(286, 161, 5, 5);
ellipse(286, 168, 5, 5);
ellipse(292, 161, 5, 5);
ellipse(292, 168, 5, 5);

//Sorry about how messy the map is.
stroke(131, 173, 123);
line(x+113, y+62, x+124, y+62);
line(x+113, y+62, x+108, y+69);
line(x+133, y+71, x+124, y+62);
line(x+133, y+71, x+133, y+75);
line(x+133, y+75, x+128, y+82);
line(x+128, y+82, x+113, y+82);
line(x+108, y+77, x+113, y+82);
line(x+108, y+74, x+108, y+69);
line(x+106, y+72, x+89, y+72);
line(x+89, y+76, x+89, y+65);
line(x+89, y+65, x+79, y+65);
line(x+75, y+70, x+79, y+65);
line(x+75, y+70, x+75, y+76);
line(x+89, y+76, x+75, y+76);
line(x+83, y+76, x+83, y+86);
line(x+78, y+82, x+89, y+82);
line(x+78, y+80, x+78, y+86);
line(x+78, y+80, x+72, y+74);
line(x+66, y+74, x+72, y+74);
line(x+66, y+74, x+66, y+90);
line(x+66, y+92, x+72, y+92);
line(x+79, y+87, x+72, y+92);
line(x+78, y+90, x+89, y+90);
line(x+78, y+90, x+78, y+95);
line(x+80, y+98, x+78, y+95);
line(x+80, y+98, x+89, y+98);
line(x+90, y+98, x+90, y+90);
line(x+92, y+76, x+92, y+88);
line(x+92, y+75, x+99, y+75);
line(x+92, y+90, x+99, y+90);
line(x+100, y+76, x+100, y+88);
line(x+101, y+76, x+101, y+88);
line(x+110, y+88, x+101, y+88);
line(x+111, y+87, x+106, y+80);
line(x+106, y+80, x+98, y+76);
line(x+91, y+96, x+114, y+97);
//I cheated a bit and made the medbay and elec the same room
//Also I couldn't fit in comms
line(x+126, y+93, x+126, y+101);
line(x+124, y+91, x+114, y+91);
line(x+124, y+100, x+114, y+100);
line(x+115, y+91, x+115, y+101);
line(x+121, y+84, x+121, y+91);
line(x+106, y+89, x+106, y+96);
line(x+133, y+73, x+139, y+73);
line(x+141, y+80, x+141, y+68);
line(x+140, y+67, x+143, y+67);
line(x+145, y+67, x+149, y+71);
line(x+150, y+80, x+149, y+71);
line(x+148, y+80, x+142, y+82);
line(x+146, y+82, x+146, y+92);
line(x+147, y+89, x+149, y+89);
line(x+153, y+92, x+153, y+85);
line(x+152, y+84, x+158, y+84);
line(x+160, y+84, x+160, y+93);
line(x+161, y+93, x+153, y+93);
line(x+140, y+93, x+149, y+92);
line(x+141, y+93, x+141, y+99);
line(x+147, y+92, x+148, y+99);
line(x+150, y+99, x+125, y+99);
line(x+146, y+89, x+140, y+87);
line(x+137, y+84, x+138, y+93);
line(x+137, y+84, x+128, y+84);
line(x+128, y+90, x+138, y+93);
line(x+128, y+90, x+128, y+84);


stroke(158, 204, 149);
line(x+113, y+60, x+124, y+60);
line(x+113, y+60, x+108, y+67);
line(x+133, y+69, x+124, y+60);
line(x+133, y+69, x+133, y+73);
line(x+133, y+73, x+128, y+80);
line(x+128, y+80, x+113, y+80);
line(x+108, y+75, x+113, y+80);
line(x+108, y+72, x+108, y+67);
line(x+106, y+70, x+89, y+70);
line(x+89, y+74, x+89, y+63);
line(x+89, y+63, x+79, y+63);
line(x+75, y+68, x+79, y+63);
line(x+75, y+68, x+75, y+74);
line(x+89, y+74, x+75, y+74);
line(x+83, y+74, x+83, y+84);
line(x+78, y+80, x+89, y+80);
line(x+78, y+78, x+78, y+84);
line(x+78, y+78, x+72, y+72);
line(x+66, y+72, x+72, y+72);
line(x+66, y+72, x+66, y+88);
line(x+66, y+90, x+72, y+90);
line(x+79, y+85, x+72, y+90);
line(x+78, y+88, x+89, y+88);
line(x+78, y+88, x+78, y+93);
line(x+80, y+96, x+78, y+93);
line(x+80, y+96, x+89, y+96);
line(x+90, y+96, x+90, y+88);
line(x+92, y+74, x+92, y+86);
line(x+92, y+73, x+99, y+73);
line(x+92, y+88, x+99, y+88);
line(x+100, y+74, x+100, y+86);
line(x+101, y+74, x+101, y+86);
line(x+110, y+86, x+101, y+86);
line(x+111, y+85, x+106, y+78);
line(x+106, y+78, x+98, y+74);
line(x+91, y+94, x+114, y+95);
line(x+126, y+91, x+126, y+99);
line(x+124, y+89, x+114, y+89);
line(x+124, y+98, x+114, y+98);
line(x+115, y+89, x+115, y+99);
line(x+121, y+82, x+121, y+89);
line(x+106, y+87, x+106, y+94);
line(x+133, y+71, x+139, y+71);
line(x+141, y+78, x+141, y+66);
line(x+140, y+65, x+143, y+65);
line(x+145, y+65, x+149, y+69);
line(x+150, y+78, x+149, y+69);
line(x+148, y+78, x+142, y+80);
line(x+146, y+80, x+146, y+90);
line(x+147, y+87, x+149, y+87);
line(x+153, y+90, x+153, y+83);
line(x+152, y+82, x+158, y+82);
line(x+160, y+82, x+160, y+91);
line(x+161, y+91, x+153, y+91);
line(x+140, y+91, x+149, y+90);
line(x+141, y+91, x+141, y+97);
line(x+147, y+90, x+148, y+97);
line(x+150, y+97, x+125, y+97);
line(x+146, y+89, x+140, y+87);
line(x+137, y+84, x+138, y+93);
line(x+137, y+84, x+128, y+84);
line(x+128, y+90, x+138, y+93);
line(x+128, y+90, x+128, y+84);

  popMatrix();
}, // By Tiny
    oxygenDepletion: function(x, y, s) {
    /** Author: Name@dauntlessStudios **/
    pushMatrix();
    translate(x, y);
    scale(s);
    
    // Code
    stroke(0);
    fill(120, 120, 120);
    rect(0, -1, 11, 14, 1);
    
    noStroke();
    fill(182, 195, 196);
    rect(1, 2, 10, 11, 1);

    stroke(182, 195, 196);
    fill(94, 118, 133);
    rect(1, 3, 3, 3, 1);
    rect(4, 3, 3, 3, 1);
    rect(7, 3, 3, 3, 1);
    rect(1, 6, 3, 3, 1);
    rect(4, 6, 3, 3, 1);
    rect(7, 6, 3, 3, 1);
    rect(1, 9, 3, 3, 1);
    rect(4, 9, 3, 3, 1);
    rect(7, 9, 3, 3, 1);
    

    popMatrix();
}, // By dauntlessStudios
    fullAdminRoom: function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    
    noStroke();
    fill(102, 57, 59);
    rect(0, 0, s + 400, s + 400);
    
    // Hexagon{
    stroke(66, 0, 0);
    strokeWeight(3);
    line(57, 228, 57, 296);
    line(70, 243, 70, 290);
    
    line(57,298, 105, 349);
    line(70,292, 116, 339);
    
    line(105, 349, 291, 349);
    line(116, 338, 285, 338);
    
    line(287, 337, 330, 289);
    line(292, 349, 344, 289);
    
    line(330, 287, 330, 245);
    line(344, 287, 344, 229);
    
    stroke(0);
    strokeWeight(1);
    fill(56, 0, 0);
    quad(72, 249, 72, 242, 109, 198, 112, 202);
    quad(57, 227, 58, 234, 105, 185, 101, 181);
    
    rect(102, 180, 196, 5);
    rect(109, 197, 184, 5);
    
    quad(298, 180, 297, 185, 343, 232, 343, 227);
    quad(294, 197, 295, 203, 331, 249, 332, 242);
    //}
    
    // Objects from Different Graphics Designers{
    stroke(0);
    sprites.AdminTable(-40, 46, 1.1);
    
    stroke(0);
    strokeWeight(1);
    
    
    sprites.Security(49, -124, 0.8);
    //}
    
    // Oxygen Depleted{
    fill(114, 139, 150);
    noStroke();
    rect(335, y, 41, 57);
    
    fill(255, 255, 255);
    textSize(23);
    textFont(createFont("Arial Bold"));
    text("0", 347, 22);
    textSize(11);
    text("2", 360, 25);
    
    sprites.oxygenDepletion(348, 31, 1.5);
    
    fill(171, 195, 214);
    rect(336, 57, 64, 55);
    
    stroke(71, 93, 97);
    strokeWeight(2);
    fill(118, 148, 150);
    rect(339, 63, 61, 42);
    
    stroke(0);
    strokeWeight(2);
    fill(128, 208, 214);
    rect(376.4, 0, 15, 72);
    
    noStroke();
    fill(13, 82, 82);
    rect(392.1, 0, 9, 72);
    textFont(createFont("sans-serif"));
    popMatrix();
    //}
    
    //Upload Data{
    fill(121, 132, 148);
    rect(0, 0, 87, 71);
    
    stroke(95, 109, 120);
    strokeWeight(2);
    
    rect(6, 5, 77, 61);
    
    line(5, 34, 82, 34);
    
    
    pushMatrix();
    rotate(45);
    rect(40, -25, 33, 33);
    popMatrix();
    
    
    noStroke();
    
    sprites.uploadData(34, 23, 1.0);
    
    //}
},
    drawTable: function(x, y, size){
    /** Created By: |-VEXCESS-| **/
    pushMatrix();
        translate(x+2, y+9);
        scale(size/100);
        translate(-250, -240);
        
        noStroke();
        fill(0, 0, 0, 75);
        ellipse(250, 241, 247, 155);
        
        noFill();
        strokeCap(SQUARE);
        stroke(0, 0, 0, 75);
        strokeWeight(27);
        arc(278, 239, 296, 176, 190, 250);
        arc(131, 237, 469, 202, -51, -9);
        strokeWeight(32);
        arc(106, 243, 508, 223, -1, 47);
        arc(298, 247, 328, 179, 118, 183);
        
        stroke(20, 40, 50);
        strokeWeight(20);
        arc(278, 232, 296, 176, 189, 251);
        arc(131, 230, 469, 202, -52, -8);
        strokeWeight(26);
        arc(109, 238, 508, 223, -2, 48);
        arc(295, 241, 328, 179, 117, 184);
        
        stroke(65, 120, 160);
        strokeWeight(17);
        arc(278, 232, 296, 176, 190, 250);
        arc(131, 230, 469, 202, -51, -9);
        strokeWeight(22);
        arc(109, 238, 508, 223, -1, 47);
        arc(295, 241, 328, 179, 118, 183);
        
        strokeWeight(2.5);
        stroke(20, 40, 50);
        fill(70, 70, 60);
        ellipse(247, 226, 195, 149);
        
        fill(65, 120, 160);
        ellipse(247, 222, 195, 139);
    popMatrix();
},// Tables in Cafeteria
    WeaponsRoom: function(x,y,s) {
    pushMatrix();
    translate(x,y);
    scale(s);
        
        //{
        
            // floor body
            fill(194, 182, 154);
            stroke(0);
            strokeWeight(1);
            strokeCap(SQUARE);
            strokeJoin(MITER);
            beginShape();
                vertex(-59, -110);
                vertex(9, -110);
                vertex(138, 17);
                vertex(76, 16);
                bezierVertex(76, 16, 78, 45, 56, 69);
                vertex(55, 165);
                vertex(-36, 165);
                vertex(-36, 95);
                bezierVertex(-36, 95, -47, 94, -57, 86);
                vertex(-133, 85);
                vertex(-133, 80);
                vertex(-139, 80);
                vertex(-140, 13);
                vertex(-96, 13);
                bezierVertex(-96, 13, -94, -28, -63, -52);
                vertex(-63, -110);
            endShape(CLOSE);
            
            // floor texture
            noFill();
            stroke(0, 0, 0, 60);
            strokeWeight(1);
            beginShape();
                vertex(-140, 18);
                vertex(-93, 19);
                bezierVertex(-93, 19, -89, 19, -89, 14);
                bezierVertex(-89, 14, -95, -17, -60, -46);
                bezierVertex(-60, -46, -57, -46, -58, -52);
                vertex(-58, -110);
            endShape();
            beginShape();
                vertex(-133, 80);
                vertex(-58, 79);
                bezierVertex(-58, 79, -55, 79, -54, 80);
                bezierVertex(-54, 80, -43, 89, -37, 88);
            endShape();
            line(131, 12, 74, 12);
            stroke(0, 0, 0, 70);
            strokeWeight(1);
            ellipse(-10, 15, 137, 134);
        
        //} floor
        
        //{
            
            // base top
            fill(99, 108, 136);
            stroke(0);
            strokeWeight(1.5);
            beginShape();
                vertex(26, 34);
                bezierVertex(26, 34, 51, 21, 40, -4);
                bezierVertex(40, -4, 32, -26, -3, -28);
                bezierVertex(-3, -28, -27, -30, -44, -15);
                bezierVertex(-44, -15, -66, 1, -46, 28);
                bezierVertex(-46, 28, -38, 38, -23, 41);
                vertex(-21, 33);
                bezierVertex(-21, 33, 4, 36, 18, 26);
            endShape(CLOSE);
            // base sides
            fill(64, 70, 89);
            beginShape();
                vertex(26, 34);
                vertex(29, 40);
                bezierVertex(29, 40, 40, 33, 42, 24);
                vertex(41, 17);
                bezierVertex(41, 17, 36, 30, 26, 34);
            endShape(CLOSE);
            beginShape();
                vertex(-23, 41);
                vertex(-24, 49);
                bezierVertex(-24, 49, -63, 45, -54, 0);
                bezierVertex(-54, 0, -59, 31, -23, 41);
            endShape(CLOSE);
            // red things (fastening to floor?)
            fill(160, 44, 44);
            stroke(40, 11, 11);
            beginShape();
                vertex(33, 8);
                bezierVertex(33, 8, 53, 1, 50, 28);
                bezierVertex(50, 28, 41, 35, 40, 29);
                bezierVertex(40, 29, 41, 16, 32, 19);
                bezierVertex(32, 19, 25, 16, 33, 8);
            endShape(CLOSE);
            beginShape();
                vertex(15, -21);
                bezierVertex(15, -21, 13, -10, 31, -16);
                vertex(33, -14);
                bezierVertex(33, -14, 38, -23, 25, -29);
                bezierVertex(25, -29, 16, -29, 15, -21);
            endShape(CLOSE);
            beginShape();
                vertex(-50, -15);
                bezierVertex(-50, -15, -56, -10, -55, -5);
                bezierVertex(-55, -5, -54, -2, -50, -5);
                bezierVertex(-50, -5, -44, 0, -39, -7);
                bezierVertex(-39, -7, -36, -19, -50, -15);
            endShape(CLOSE);
            beginShape();
                vertex(-49, 40);
                bezierVertex(-49, 40, -51, 22, -35, 24);
                bezierVertex(-35, 24, -27, 27, -32, 34);
                bezierVertex(-32, 34, -35, 34, -35, 45);
                bezierVertex(-35, 45, -47, 51, -49, 40);
            endShape(CLOSE);
            // red lines on base
            noFill();
            stroke(160, 44, 44);
            line(-51, 8, -37, 7);
            line(-48, 21, -33, 16);
            line(-22, -23, -19, -13);
            line(9, -24, 1, -12);
            line(18, -4, 32, -9);
            line(20, 6, 36, 3);
            line(17, 17, 28, 24);
            // chair swivel base top
            fill(124, 132, 154);
            stroke(0);
            strokeWeight(1.5);
            beginShape();
                vertex(-16, -10);
                bezierVertex(-16, -10, 2, -14, 12, -2);
                bezierVertex(12, -2, 20, 10, 2, 18);
                bezierVertex(2, 18, -26, 26, -24, 4);
                bezierVertex(-24, 1, -23, -7, -16, -10);
            endShape(CLOSE);
            // chair swivel base 
            fill(28, 31, 46);
            beginShape();
                vertex(14, 7);
                bezierVertex(14, 7, 15, 25, -12, 23);
                vertex(-18, 18);
                bezierVertex(-18, 18, 5, 26, 14, 7);
            endShape(CLOSE);
            // chair
            fill(39, 39, 102);
            strokeWeight(1.5);
            beginShape();
                vertex(-19, -9);
                bezierVertex(-19, -9, -17, -12, -11, -7);
                vertex(4, 3);
                bezierVertex(4, 3, 9, 7, 6, 14);
                bezierVertex(6, 14, -4, 21, -20, 25);
                bezierVertex(-20, 25, -36, 15, -36, 10);
                bezierVertex(-36, 10, -37, 1, -40, -6);
                bezierVertex(-40, -6, -31, 1, -24, 3);
                bezierVertex(-24, 3, -38, -2, -40, -6);
                bezierVertex(-40, -6, -47, -14, -39, -20);
                bezierVertex(-39, -20, -31, -21, -29, -16);
                bezierVertex(-29, -16, -21, -8, -16, -7);
                bezierVertex(-16, -7, -12, -4, -14, 4);
                bezierVertex(-14, 4, -14, 9, -13, 11);
                bezierVertex(-13, 11, -15, 7, -13, 3);
                bezierVertex(-13, 3, -11, -5, -19, -9);
            endShape(CLOSE);
            // shadow on chair
            fill(0, 0, 0, 51);
            noStroke();
            beginShape();
                vertex(-43, -14);
                bezierVertex(-43, -14, -25, 2, -14, 2);
                bezierVertex(-14, 2, -15, 16, -11, 22);
                vertex(-20, 25);
                bezierVertex(-20, 25, -35, 15, -36, 11);
                bezierVertex(-36, 11, -42, -11, -43, -14);
            endShape(CLOSE);
            // another shadow
            fill(0, 0, 0, 38);
            beginShape();
            vertex(-13, 12);
                bezierVertex(-13, 12, 4, 8, 5, 4);
                bezierVertex(5, 4, 8, 8, 6, 14);
                bezierVertex(-1, 18, -10, 21, -10, 21);
                bezierVertex(-10, 21, -13, 17, -13, 12);
            endShape(CLOSE);
            //screen
            noStroke();
            fill(88, 201, 88,130);
            quad(-9,-80,40,-50,39,-10,-6,-36);
            // controls
            fill(120, 33, 33);
            stroke(15, 12, 12);
            strokeWeight(2);
            beginShape();
                vertex(-10, -26);
                vertex(-10, -14);
                bezierVertex(-10, -14, -7, -4, -3, -14);
                vertex(-3, -25);
                bezierVertex(-3, -25, -3, -28, -7, -28);
                bezierVertex(-7, -28, -9, -29, -10, -26);
            endShape(CLOSE);
            beginShape();
                vertex(6, -20);
                vertex(6, -8);
                bezierVertex(6, -8, 8, 2, 12, -8);
                vertex(12, -19);
                bezierVertex(12, -19, 12, -22, 8, -22);
                bezierVertex(8, -22, 6, -23, 6, -20);
            endShape(CLOSE);
            // step up to chair top
            fill(100, 112, 139);
            strokeWeight(1);
            beginShape();
                vertex(-21, 33);
                vertex(-23, 41);
                bezierVertex(-23, 41, 18, 40, 23, 31);
                vertex(19, 26);
                bezierVertex(19, 26, 7, 36, -21, 33);
            endShape(CLOSE);
            // step up to chair side
            fill(107, 117, 148);
            beginShape();
                vertex(-23, 41);
                vertex(-23, 47);
                bezierVertex(-23, 47, 20, 49, 28, 38);
                vertex(26, 34);
                vertex(23, 32);
                bezierVertex(23, 32, 20, 39, -23, 41);
            endShape(CLOSE);
            
        //} clear asteroids task
        
        //{
        
            // wall with power thingy
            fill(65, 54, 43);
            stroke(34, 29, 22);
            strokeWeight(2);
            quad(9, -153, 10, -109, 114, -7, 116, -49);
            // window
            fill(139, 172, 188);
            noStroke();
            quad(16, -142, 16, -109, 110, -17, 111, -49);
            // wall part
            fill(83, 67, 35);
            stroke(33, 27, 16);
            strokeWeight(2);
            quad(116, -50, 114, -7, 139, 16, 139, -26);
            // power thing cable
            noFill();
            stroke(147, 120, 0);
            strokeWeight(3);
            line(125, -17, 125, 2);
            // power box edge
            stroke(0);
            strokeWeight(2);
            beginShape();
                vertex(121, -29);
                vertex(133, -20);
                vertex(133, -6);
                vertex(120, -17);
            endShape();
            // power box
            fill(200);
            noStroke();
            quad(121, -28, 120, -17, 132, -7, 132, -19);
            
        //} wall with power thingy
        
        //{
        
            // top wall
            fill(113, 105, 80);
            stroke(0);
            strokeWeight(1);
            beginShape();
                vertex(-135, -153);
                vertex(8, -154);
                vertex(9, -110);
                vertex(-59, -110);
                vertex(-59, -118);
                bezierVertex(-59, -118, -59, -121, -62, -121);
                bezierVertex(-62, -121, -64, -120, -65, -118);
                vertex(-64, -97);
                vertex(-66, -97);
                bezierVertex(-66, -97, -67, -105, -80, -110);
                vertex(-135, -110);
            endShape(CLOSE);
            // box on wall
            fill(114, 112, 128);
            strokeWeight(1);
            quad(-50, -135, -50, -119, -31, -119, -31, -135);
            fill(26);
            noStroke();
            quad(-48, -132, -48, -122, -33, -122, -33, -132);
            fill(113, 106, 81);
        
        //} top wall
        
        //{
        
            // thing that looks like a stove or something xD
            fill(54, 54, 103);
            stroke(0);
            strokeWeight(1.4);
            beginShape();
                vertex(-135, -139);
                bezierVertex(-135, -139, -131, -153, -116, -153);
                bezierVertex(-116, -153, -105, -154, -97, -135);
                bezierVertex(-97, -135, -95, -127, -95, -111);
                vertex(-95, -86);
                bezierVertex(-95, -86, -99, -69, -134, -71);
                vertex(-135, -70);
            endShape(CLOSE);
            // red glowy things
            fill(255, 85, 85);
            stroke(26);
            beginShape();
                vertex(-117, -142);
                vertex(-116, -113);
                bezierVertex(-116, -113, -119, -111, -120, -113);
                bezierVertex(-120, -113, -120, -139, -117, -142);
            endShape(CLOSE);
            beginShape();
                vertex(-113, -144);
                bezierVertex(-113, -144, -106, -124, -107, -115);
                bezierVertex(-107, -115, -105, -114, -103, -118);
                bezierVertex(-103, -118, -105, -136, -113, -144);
            endShape(CLOSE);
            beginShape();
                vertex(-108, -146);
                bezierVertex(-108, -146, -96, -127, -96, -123);
                vertex(-96, -126);
                bezierVertex(-96, -126, -97, -142, -108, -146);
            endShape(CLOSE);
            beginShape();
                vertex(-122, -142);
                bezierVertex(-122, -142, -129, -127, -128, -115);
                bezierVertex(-128, -115, -136, -118, -122, -142);
            endShape(CLOSE);
            beginShape();
                vertex(-134, -126);
                bezierVertex(-134, -126, -132, -139, -124, -145);
                bezierVertex(-124, -145, -138, -138, -134, -126);
            endShape(CLOSE);
            // more cracks things without glow
            fill(26);
            noStroke();
            beginShape();
                vertex(-127, -149);
                bezierVertex(-127, -149, -117, -146, -122, -151);
                bezierVertex(-123, -151, -126, -151, -127, -149);
            endShape(CLOSE);
            beginShape();
                vertex(-117, -152);
                bezierVertex(-117, -152, -117, -146, -114, -152);
                bezierVertex(-114, -152, -114, -152, -117, -152);
            endShape(CLOSE);
            beginShape();
                vertex(-110, -152);
                bezierVertex(-110, -152, -117, -148, -108, -150);
                bezierVertex(-108, -150, -108, -151, -110, -152);
            endShape(CLOSE);
            
            // texture on blue-ish thingy
            noFill();
            stroke(13);
            beginShape();
                vertex(-135, -117);
                bezierVertex(-135, -117, -128, -105, -108, -110);
                bezierVertex(-108, -110, -98, -113, -95, -125);
            endShape();
            strokeWeight(1);
            beginShape();
                vertex(-135, -113);
                bezierVertex(-135, -113, -127, -103, -110, -107);
                bezierVertex(-110, -107, -100, -108, -95, -119);
            endShape();
            beginShape();
                vertex(-114, -105);
                vertex(-114, -98);
                bezierVertex(-114, -98, -104, -96, -102, -101);
                vertex(-103, -107);
                bezierVertex(-103, -107, -109, -104, -114, -105);
            endShape(CLOSE);
            strokeWeight(1);
            line(-110, -104, -110, -99);
            line(-106, -104, -106, -99);
            // light shading
            fill(255, 255, 255, 26);
            noStroke();
            beginShape();
                vertex(-131, -124);
                bezierVertex(-131, -124, -117, -112, -120, -95);
                bezierVertex(-120, -95, -103, -90, -102, -80);
                vertex(-102, -78);
                bezierVertex(-102, -78, -95, -82, -95, -86);
                vertex(-95, -126);
                bezierVertex(-95, -126, -96, -150, -118, -153);
                bezierVertex(-118, -153, -133, -139, -131, -124);
            endShape(CLOSE);
            
            // blue green floor in top left section
            fill(31, 107, 107);
            stroke(0);
            beginShape();
                vertex(-94, -86);
                bezierVertex(-94, -86, -98, -79, -101, -78);
                bezierVertex(-101, -78, -101, -60, -101, -58);
                bezierVertex(-101, -58, -95, -43, -78, -38);
                bezierVertex(-78, -38, -69, -49, -63, -52);
                vertex(-63, -97);
                vertex(-66, -97);
                bezierVertex(-66, -97, -63, -84, -69, -81);
                bezierVertex(-69, -81, -73, -79, -84, -79);
                bezierVertex(-84, -79, -87, -79, -88, -84);
                bezierVertex(-88, -84, -88, -88, -93, -87);
                bezierVertex(-93, -87, -94, -87, -94, -86);
            endShape(CLOSE);
            
            // texture on floor
            fill(255, 255, 255, 26);
            noStroke();
            beginShape();
                vertex(-64, -71);
                vertex(-95, -71);
                bezierVertex(-95, -71, -99, -68, -95, -65);
                vertex(-82, -64);
                vertex(-82, -56);
                vertex(-77, -49);
                vertex(-72, -53);
                vertex(-75, -56);
                vertex(-75, -65);
                vertex(-64, -65);
            endShape(CLOSE);
            
            // purple pipe on the right
            fill(78, 25, 82);
            strokeWeight(1);
            beginShape();
                vertex(-96, -110);
                vertex(-81, -110);
                bezierVertex(-81, -110, -68, -107, -66, -93);
                bezierVertex(-66, -93, -63, -84, -71, -81);
                bezierVertex(-71, -81, -87, -77, -87, -82);
                bezierVertex(-87, -82, -87, -88, -92, -87);
                vertex(-97, -87);
                bezierVertex(-97, -87, -99, -88, -99, -98);
                bezierVertex(-99, -98, -100, -110, -96, -110);
            endShape(CLOSE);
            // red dots in pipe
            fill(170, 0, 0);
            stroke(85, 0, 0);
            strokeWeight(1);
            ellipse(-92, -104, 4, 4);
            ellipse(-79, -100, 4, 4);
            fill(219, 78, 78);
            stroke(214, 41, 41);
            ellipse(-72, -89, 4, 4);
            // light shading - right pipe
            fill(255, 255, 255, 26);
            noStroke();
            beginShape();
                vertex(-99, -100);
                bezierVertex(-99, -100, -74, -103, -67, -92);
                bezierVertex(-67, -92, -64, -104, -79, -108);
                bezierVertex(-81, -108, -96, -112, -97, -106);
            endShape(CLOSE);
            
            // purple pipe running top down
            fill(78, 25, 82);
            stroke(0);
            strokeWeight(1);
                beginShape();
                vertex(-135, -87);
                bezierVertex(-135, -87, -130, -94, -120, -94);
                bezierVertex(-120, -94, -104, -95, -101, -78);
                vertex(-101, -58);
                bezierVertex(-101, -58, -97, -44, -78, -38);
                bezierVertex(-78, -38, -93, -15, -94, -1);
                bezierVertex(-94, -1, -102, -5, -106, -8);
                bezierVertex(-106, -8, -108, -19, -112, -25);
                bezierVertex(-112, -25, -106, -12, -106, -8);
                vertex(-106, 12);
                vertex(-135, 12);
                vertex(-135, -26);
                bezierVertex(-135, -26, -130, -31, -125, -31);
                bezierVertex(-125, -31, -130, -32, -135, -26);
            endShape(CLOSE);
            // red dots in pipe
            fill(212, 0, 0);
            stroke(85, 0, 0);
            strokeWeight(1);
            ellipse(-121, -84, 6, 6);
            ellipse(-121, -66, 6, 6);
            fill(219, 78, 78);
            strokeWeight(1);
            ellipse(-121, -48, 6, 6);
            strokeWeight(1);
            ellipse(-103, -38, 6, 6);
            strokeWeight(1);
            ellipse(-121, -31, 6, 6);
            ellipse(-121, -14, 6, 6);
            ellipse(-121, 4, 6, 6);
            // light shading - top down pipe
            fill(255, 255, 255, 26);
            noStroke();
            beginShape();
                vertex(-126, -92);
                bezierVertex(-126, -92, -118, -96, -109, -90);
                vertex(-109, -64);
                bezierVertex(-109, -64, -104, -41, -81, -34);
                vertex(-89, -18);
                bezierVertex(-89, -18, -105, -26, -107, -30);
                bezierVertex(-107, -30, -112, -33, -113, -27);
                vertex(-113, 12);
                vertex(-125, 12);
            endShape(CLOSE);
        
        //} top left corner stuff
        
        //{
        
            // top floor edge
            fill(116, 103, 67);
            stroke(18, 15, 7);
            strokeWeight(1);
            quad(76, 16, 138, 17, 139, 23, 77, 23);
            // wall underneath top floor
            fill(60, 49, 35);
            stroke(19, 16, 10);
            quad(122, 23, 130, 30, 139, 30, 139, 23);
            // top floor edge curved
            fill(88, 77, 54);
            stroke(25, 22, 11);
            strokeWeight(1);
            beginShape();
                vertex(76, 23);
                bezierVertex(76, 23, 72, 57, 56, 69);
                vertex(56, 76);
                bezierVertex(56, 76, 75, 59, 76, 23);
            endShape(CLOSE);
            // blue-ish green floor
            fill(32, 107, 107);
            noStroke();
            beginShape();
                vertex(77, 23);
                vertex(123, 23);
                vertex(129, 30);
                bezierVertex(129, 30, 113, 30, 102, 50);
                bezierVertex(102, 50, 82, 44, 76, 36);
                bezierVertex(76, 36, 77, 28, 77, 23);
            endShape(CLOSE);
            
            // purple pipe
            fill(77, 25, 81);
            stroke(0);
            beginShape();
                vertex(138, 30);
                bezierVertex(138, 30, 115, 25, 102, 51);
                bezierVertex(102, 51, 116, 56, 139, 55);
            endShape(CLOSE);
            // circles in pipe
            fill(128, 78, 0);
            strokeWeight(1);
            ellipse(132, 37, 3, 3);
            ellipse(123, 39, 3, 3);
            ellipse(113, 47, 4, 5);
            // light shadow
            fill(255, 255, 255, 40);
            noStroke();
            beginShape();
                vertex(138, 32);
                bezierVertex(138, 32, 119, 31, 115, 44);
                bezierVertex(115, 44, 128, 37, 138, 38);
            endShape(CLOSE);
            
            // another purple pipe
            fill(75, 28, 79);
            stroke(0);
            strokeWeight(1);
            beginShape();
                vertex(76, 36);
                bezierVertex(76, 36, 97, 57, 139, 55);
                vertex(139, 104);
                bezierVertex(139, 104, 85, 115, 56, 84);
                vertex(56, 75);
                bezierVertex(56, 75, 67, 68, 76, 36);
            endShape(CLOSE);
            // another part of the pipe
            fill(101, 46, 106);
            beginShape();
                vertex(97, 91);
                bezierVertex(97, 91, 89, 95, 96, 101);
                bezierVertex(96, 101, 107, 116, 107, 132);
                bezierVertex(107, 132, 107, 154, 112, 153);
                vertex(139, 154);
                vertex(139, 103);
                vertex(139, 93);
                bezierVertex(139, 93, 112, 93, 109, 95);
                bezierVertex(109, 95, 108, 93, 105, 92);
            endShape();
            // more circles
            fill(128, 78, 0);
            strokeWeight(1);
            ellipse(110, 102, 4, 3);
            ellipse(115, 117, 4, 4);
            ellipse(116, 131, 3, 4);
            ellipse(118, 144, 3, 3);
            // texture in pipe
            fill(0, 0, 0, 77);
            noStroke();
                beginShape();
                vertex(138, 100);
                bezierVertex(138, 100, 117, 97, 117, 102);
                bezierVertex(117, 102, 133, 104, 139, 102);
            endShape(CLOSE);
            beginShape();
                vertex(138, 113);
                bezierVertex(138, 113, 121, 109, 122, 118);
                bezierVertex(122, 118, 134, 121, 139, 116);
            endShape(CLOSE);
            beginShape();
                vertex(138, 128);
                bezierVertex(138, 128, 121, 124, 121, 132);
                bezierVertex(121, 132, 134, 134, 139, 131);
            endShape(CLOSE);
            beginShape();
                vertex(138, 140);
                bezierVertex(138, 140, 121, 136, 121, 144);
                bezierVertex(121, 144, 134, 147, 139, 143);
            endShape(CLOSE);
            // more texture
            noFill();
            stroke(0);
            strokeWeight(1.5);
            bezier(119, 101, 119, 101, 110, 104, 139, 103);
            bezier(122, 115, 122, 115, 115, 119, 139, 118);
            bezier(123, 129, 123, 129, 116, 133, 139, 131);
            bezier(123, 142, 123, 142, 116, 145, 139, 144);
            // circles
            strokeWeight(1);
            fill(198, 57, 57);
            stroke(88, 0, 0);
            ellipse(90, 63, 7, 7);
            fill(0, 0, 0, 128);
            stroke(0);
            ellipse(107, 68, 7, 7);
            ellipse(125, 72, 7, 7);
            // light shading
            fill(255, 255, 255, 38);
            noStroke();
            beginShape();
                vertex(138, 61);
                bezierVertex(126, 62, 105, 57, 90, 52);
                bezierVertex(90, 52, 82, 48, 75, 62);
                bezierVertex(75, 62, 64, 76, 91, 79);
                bezierVertex(91, 79, 122, 85, 138, 83);
            endShape();
            // dark shading on pipe
            fill(78, 25, 82);
            beginShape();
                vertex(101, 91);
                bezierVertex(101, 91, 119, 136, 115, 152);
                bezierVertex(115, 152, 108, 156, 108, 142);
                bezierVertex(108, 142, 106, 130, 107, 126);
                bezierVertex(107, 125, 103, 108, 95, 99);
                bezierVertex(95, 99, 91, 94, 97, 92);
            endShape(CLOSE);
            // blue-ish green floor lower
            fill(31, 107, 107);
            stroke(0);
            strokeWeight(1);
            beginShape();
                vertex(56, 84);
                vertex(55, 155);
                vertex(112, 154);
                bezierVertex(112, 154, 108, 151, 107, 141);
                bezierVertex(107, 141, 107, 121, 103, 115);
                bezierVertex(103, 115, 100, 106, 98, 104);
                bezierVertex(98, 104, 72, 102, 56, 84);
            endShape(CLOSE);
            // shadows on the floor
            fill(0, 0, 0, 77);
            noStroke();
            beginShape();
                vertex(56, 85);
                vertex(56, 100);
                bezierVertex(56, 100, 81, 113, 93, 113);
                bezierVertex(93, 113, 103, 125, 99, 135);
                bezierVertex(100, 138, 96, 144, 106, 153);
                vertex(111, 154);
                bezierVertex(111, 154, 105, 149, 107, 132);
                bezierVertex(107, 132, 106, 117, 98, 105);
                bezierVertex(98, 105, 75, 103, 56, 85);
            endShape(CLOSE);
            quad(77, 23, 77, 30, 129, 29, 122, 23);
        
        //} bottom right corner stuff
        
        //{
            
            // edge of top floor
            fill(117, 104, 67);
            stroke(52, 46, 30);
            strokeWeight(1);
            beginShape();
                vertex(-133, 86);
                vertex(-58, 86);
                bezierVertex(-58, 86, -50, 93, -37, 95);
                vertex(-37, 153);
                vertex(-38, 153);
                vertex(-38, 102);
                bezierVertex(-38, 102, -53, 97, -58, 91);
                vertex(-133, 91);
            endShape(CLOSE);
            // end of purple pipe
            fill(77, 25, 82);
            stroke(0);
            strokeWeight(1.5);
            quad(-106, 91, -107, 119, -133, 95, -133, 91);
            // blue-ish green floor
            fill(31, 107, 107);
            noStroke();
                beginShape();
                vertex(-106, 91);
                vertex(-58, 91);
                bezierVertex(-58, 91, -54, 98, -38, 102);
                vertex(-38, 153);
                vertex(-72, 153);
                vertex(-106, 120);
            endShape(CLOSE);
            // floor texture
            noFill();
            stroke(255, 255, 255, 26);
            strokeWeight(1);
            beginShape();
                vertex(-88, 91);
                vertex(-88, 119);
                bezierVertex(-88, 119, -88, 122, -84, 121);
                vertex(-57, 121);
            endShape();
            fill(255, 255, 255, 26);
            noStroke();
            beginShape();
                vertex(-50, 98);
                vertex(-62, 98);
                bezierVertex(-62, 98, -71, 101, -63, 105);
                vertex(-49, 105);
                vertex(-49, 123);
                bezierVertex(-49, 123, -49, 126, -46, 128);
                vertex(-38, 136);
                vertex(-38, 129);
                bezierVertex(-38, 129, -43, 126, -43, 120);
                vertex(-43, 105);
                vertex(-38, 105);
                vertex(-38, 102);
                bezierVertex(-38, 102, -46, 100, -50, 98);
            endShape(CLOSE);
        
        //} bottom left stuff
        
        //{
        
            // bottom right railing posts
            fill(120, 33, 33);
            stroke(40, 11, 11);
            strokeWeight(1.5);
            beginShape();
                vertex(113, 14);
                vertex(113, 3);
                vertex(108, 3);
                vertex(108, 13);
                bezierVertex(108, 13, 110, 16, 113, 14);
            endShape(CLOSE);
            beginShape();
                vertex(82, 3);
                vertex(88, 3);
                vertex(87, 14);
                bezierVertex(87, 14, 85, 16, 82, 14);
            endShape(CLOSE);
            beginShape();
                vertex(69, 38);
                vertex(70, 47);
                bezierVertex(70, 47, 66, 51, 65, 47);
                bezierVertex(65, 47, 69, 41, 69, 38);
            endShape(CLOSE);
            beginShape();
                vertex(60, 54);
                vertex(60, 62);
                bezierVertex(60, 62, 60, 66, 56, 62);
                vertex(55, 58);
                bezierVertex(55, 58, 60, 55, 60, 54);
            endShape(CLOSE);
            beginShape();
                vertex(73, 24);
                vertex(74, 31);
                bezierVertex(74, 31, 72, 35, 71, 32);
                bezierVertex(71, 32, 73, 27, 73, 24);
            endShape(CLOSE);
            // bottom right railing main bar
            fill(153, 42, 42);
            beginShape();
                vertex(50, 164);
                vertex(50, 58);
                bezierVertex(50, 58, 71, 44, 68, 8);
                bezierVertex(68, 8, 68, -1, 80, -1);
                vertex(129, -1);
                bezierVertex(129, -1, 136, -2, 136, 7);
                vertex(137, 14);
                bezierVertex(137, 14, 134, 17, 132, 14);
                vertex(132, 8);
                bezierVertex(132, 8, 133, 3, 127, 3);
                vertex(77, 3);
                bezierVertex(77, 3, 74, 3, 73, 8);
                bezierVertex(73, 8, 78, 40, 55, 59);
                vertex(55, 165);
            endShape(CLOSE);
            
            // bottom left railing posts
            fill(120, 33, 33);
            stroke(40, 11, 11);
            strokeWeight(1.5);
            beginShape();
                vertex(-114, 72);
                vertex(-110, 72);
                vertex(-110, 82);
                bezierVertex(-110, 82, -112, 84, -114, 82);
            endShape(CLOSE);
            beginShape();
                vertex(-89, 73);
                vertex(-85, 73);
                vertex(-85, 83);
                bezierVertex(-85, 83, -87, 86, -89, 83);
            endShape(CLOSE);
            beginShape();
                vertex(-65, 73);
                vertex(-61, 73);
                vertex(-61, 83);
                bezierVertex(-61, 83, -63, 85, -65, 83);
            endShape(CLOSE);
            beginShape();
                vertex(-49, 80);
                vertex(-46, 82);
                vertex(-45, 89);
                bezierVertex(-45, 89, -47, 92, -50, 89);
            endShape(CLOSE);
            // bottom left railing main bar
            fill(152, 42, 42);
            beginShape();
                vertex(-133, 80);
                vertex(-133, 75);
                bezierVertex(-133, 75, -133, 72, -128, 72);
                vertex(-60, 72);
                bezierVertex(-60, 72, -56, 72, -55, 74);
                bezierVertex(-55, 74, -46, 84, -37, 84);
                bezierVertex(-37, 84, -35, 85, -36, 89);
                vertex(-36, 164);
                vertex(-31, 164);
                vertex(-31, 87);
                bezierVertex(-31, 87, -31, 80, -38, 79);
                bezierVertex(-38, 79, -46, 78, -51, 71);
                bezierVertex(-51, 71, -54, 67, -61, 68);
                vertex(-133, 68);
                bezierVertex(-133, 68, -137, 68, -137, 73);
                vertex(-138, 80);
            endShape(CLOSE);
            
            // top left railing posts
            stroke(40, 11, 11);
            fill(120, 33, 33);
            strokeWeight(1.5);
            beginShape();
                vertex(-116, 4);
                vertex(-111, 4);
                vertex(-111, 14);
                bezierVertex(-111, 14, -113, 17, -116, 14);
            endShape(CLOSE);
            beginShape();
                vertex(-97, 4);
                vertex(-93, 3);
                vertex(-93, 15);
                bezierVertex(-93, 15, -95, 17, -98, 15);
            endShape(CLOSE);
            beginShape();
                vertex(-86, -29);
                vertex(-82, -35);
                vertex(-82, -24);
                bezierVertex(-82, -24, -84, -23, -86, -24);
            endShape(CLOSE);
            beginShape();
                vertex(-75, -44);
                vertex(-72, -47);
                vertex(-72, -39);
                bezierVertex(-72, -39, -73, -37, -75, -39);
            endShape(CLOSE);
            beginShape();
                vertex(-64, -51);
                vertex(-61, -55);
                vertex(-61, -48);
                bezierVertex(-61, -48, -62, -47, -64, -48);
            endShape(CLOSE);
            // top left railing main bar
            fill(152, 42, 42);
            stroke(40, 11, 11);
            strokeWeight(1.5);
            beginShape();
                vertex(-139, 14);
                vertex(-139, 5);
                bezierVertex(-139, 5, -139, 0, -131, 0);
                vertex(-101, -1);
                bezierVertex(-101, -1, -96, 0, -96, -6);
                bezierVertex(-96, -6, -100, -33, -68, -55);
                bezierVertex(-68, -55, -62, -57, -64, -65);
                vertex(-64, -118);
                bezierVertex(-64, -118, -63, -120, -61, -120);
                bezierVertex(-61, -120, -60, -120, -59, -118);
                vertex(-60, -60);
                bezierVertex(-60, -60, -59, -53, -65, -51);
                bezierVertex(-65, -51, -93, -36, -92, -3);
                bezierVertex(-92, -3, -92, 4, -99, 4);
                vertex(-131, 4);
                bezierVertex(-131, 4, -134, 4, -134, 7);
                vertex(-135, 14);
                bezierVertex(-135, 14, -136, 16, -137, 16);
                bezierVertex(-137, 16, -139, 16, -139, 14);
            endShape(CLOSE);
        
        //} railing
        
    popMatrix();
},
    SecurityTable: function(x, y, s) {
  /** Author: Tiny252112@Tiny252112 **/
  pushMatrix();
  translate(x, y);
  scale(s);
strokeWeight(3);
fill(179, 204, 197);
quad(118,23,0,105,2,183,117,102);

rect(117,23,108,78);
quad(225,23,348,105,353,183,225,102);

strokeWeight(2);
fill(107, 128, 125);
quad(250,38,308,67,320,133,258,94);
quad(109,87,66,109,73,65,119,36);
quad(233,26,222,84,128,84,116,27);
fill(210, 250, 239);
quad(255,46,302,70,314,125,263,93);
quad(104,86,72,102,79,68,114,44);
quad(226,39,218,79,132,79,122,38);
stroke(53, 59, 64);
strokeWeight(5);
line(230,29,118,30);

strokeWeight(3);
noFill();
beginShape();
curveVertex(12,  -12);
curveVertex(83,  103);//no
curveVertex(108,  116);
curveVertex(126,  114);
curveVertex(123, 69);//dont moove
curveVertex(201, 115);
endShape();


beginShape();
curveVertex(232,  -40);
curveVertex(283,  113);//no
curveVertex(293,  145);
curveVertex(258,  136);
curveVertex(230, 54);//dont moove
curveVertex(201, 154);
endShape();




stroke(0, 0, 0);
strokeWeight(2);
fill(128, 106, 87);
beginShape();
curveVertex(128,  -68);
curveVertex(221,  86);//no
curveVertex(229,  116);
curveVertex(126,  114);
curveVertex(131, 83);//dont moove
curveVertex(124, 130);
endShape();
fill(207, 185, 166);
strokeWeight(1);
beginShape();
stroke(207, 185, 166);
vertex(134, 85);
vertex(216, 84);
vertex(229, 105);
vertex(221, 112);
vertex(141,112);
vertex(122,105);
endShape(CLOSE);
fill(255, 255, 255);
rect(138,90,42,11);
ellipse(204,94,10,12);
stroke(255, 111, 0);
fill(191, 152, 107);
quad(331,93,332,133,327,128,327,90);
stroke(0, 0, 0);
fill(255, 255, 255);
quad(325,148,324,129,340,137,341,157);
strokeWeight(3);
fill(112, 111, 111);
quad(11,115,12,193,59,160,57,83);
fill(56, 47, 47);
quad(-3,109,-1,185,14,194,12,113);
quad(-3,109,39,77,56,83,12,113);
line(22,93,31,96);
line(31,96,37,175);
line(57,103,13,138);
strokeWeight(5);
stroke(255, 0, 0);
point(27,136);
point(41,127);
point(53,145);
stroke(0, 255, 17);
point(52,136);
point(22,166);
point(41,152);
noFill();
rect(47,139,12,12);
popMatrix();
noStroke();
},
    communications: function(x, y, s) {
        /** Main author: NHBubba@NHBubba**/
  /** Author: Dream@DreamWasntTaken **/
    pushMatrix();
    //translate(x-43, y-150); //see my note at the end 
    translate(x, y);
    scale(s);
    
  //outline of the room to scale




stroke(0);
strokeWeight(1);
line(199,47,24,46);
line(382,47,340,46);
line(24,222+47,24,47);
line(384,222+47,384,47);
line(305,203+111+47,384,222+47);
line(306,313+47,106,314+47);
line(106,313+47,24,222+47);
line(197,86,334,86);

fill(128, 160, 171);
noStroke();
beginShape();
vertex(384,192);
vertex(384,222+47);
vertex(306,312+47);
vertex(107,314+47);
vertex(25,222+47);
vertex(25,192);
endShape(CLOSE);

var imlazy = function(x, y, s) {
    pushMatrix();

    translate(x, y);
    scale(s);
beginShape();
curveVertex(219,  300);
curveVertex(383,  198);
curveVertex(276,  151);
curveVertex(148,  151);
curveVertex(25, 193);
curveVertex(132, 202);
endShape();
    popMatrix();
}; 

imlazy(0,12,1);

stroke(87, 87, 87);
/**var ComFloorX = 15;
for (ComFloorX = 12; ComFloorX <= 147; ComFloorX+=15){

line(27,126+ComFloorX,34+ComFloorX,85);
}**/
/** Author: NHBubba@NHBubba **/
line(27,126,34,85);
line(27,138,46,85);
line(27,150,58,85);
line(27,162,70,85);
line(27,174,82,85);
line(27,186,94,85);
line(27,198,106,85);
line(27,210,118,85);
line(27,222,130,85);
line(27,234,142,85);
line(27,246,154,85);
line(27,258,166,85);
line(27,270,178,85);
line(33,276,190,85);
line(39,282,202,85);
line(45,288,214,85);
line(51,294,226,85);
line(57,300,238,85);
line(63,306,250,85);
line(69,312,262,85);
line(75,318,274,85);
line(81,324,286,85);
line(87,330,298,85);
line(93,336,310,85);
line(99,342,322,85);
line(105,348,334,85);
line(111,354,346,85);
line(117,360,358,85);
line(129,360,370,85);
line(141,360,382,85);
line(153,360,382,97);
line(165,360,382,109);
line(177,360,382,121);
line(189,360,382,133);
line(201,360,382,145);
line(213,360,382,157);
line(225,360,382,169);
line(237,360,382,181);
line(249,360,382,193);
line(261,360,382,205);
line(273,360,382,217);
line(285,360,382,229);
line(297,360,382,241);
line(329,330,382,253);
line(332,330,382,265);

/** Author: Dream@DreamWasntTaken **/
strokeWeight(1);
stroke(0, 0, 0);
fill(160, 189, 149);
rect(23,46,206,62);
rect(334,47,49,62);

var commsMachines = function(x, y, s) {
  /** Author: CaigePrograms **/
  pushMatrix();
  translate(x, y);
  scale(s);

  stroke(0);
  strokeWeight(2);
  fill(39, 46, 52);
  rect(0, 0, 80, 90);
  rect(4, 4, 72, 82, 2);
  line(4, 18, 76, 18);
  line(4, 35, 76, 35);
  line(4, 53, 76, 53);
  line(4, 70, 76, 70);
  noFill();
  strokeWeight(1);
  ellipse(12, 12, 5, 5);
  ellipse(70, 12, 5, 5);
  ellipse(30, 13, 3, 3);
  rect(26, 24, 25, 5, 3);
  rect(8, 40, 20, 2);
  rect(8, 42, 20, 2);
  rect(8, 44, 20, 2);
  rect(50, 40, 20, 2);
  rect(50, 42, 20, 2);
  rect(50, 44, 20, 2);
  ellipse(20, 62, 5, 5);
  ellipse(60, 62, 5, 5);
  ellipse(34, 79, 5, 5);
  ellipse(46, 79, 5, 5);
  fill(0);
  ellipse(18, 13, 3, 3);
  ellipse(22, 13, 3, 3);
  rect(12, 40, 2, 4);
  rect(18, 42, 2, 10);
  rect(25, 40, 2, 6);
  rect(50, 40, 2, 7);
  rect(52, 40, 2, 4);
  rect(60, 35, 2, 6);
  ellipse(14, 81, 3, 3);
  ellipse(19, 81, 3, 3);
  ellipse(24, 81, 3, 3);
  ellipse(14, 77, 3, 3);
  ellipse(19, 77, 3, 3);
  ellipse(24, 77, 3, 3);
  ellipse(58, 81, 3, 3);
  ellipse(63, 81, 3, 3);
  ellipse(68, 81, 3, 3);
  ellipse(58, 77, 3, 3);
  ellipse(63, 77, 3, 3);
  ellipse(68, 77, 3, 3);
  fill(32, 34, 35);
  noStroke();
  rect(44, 9, 4, 4);
  rect(52, 9, 4, 4);
  rect(60, 9, 4, 4);
  fill(60, 88, 81);
  rect(48, 9, 4, 4);
  rect(56, 9, 4, 4);
  fill(52, 68, 57);
  rect(9, 22, 12, 10);
  rect(59, 22, 13, 10);
  stroke(0);
  rect(28, 58, 22, 8, 3);
  
  strokeWeight(2);
  stroke(0);
  fill(48, 56, 67);
  rect(80, 0, 80, 90);
  fill(107, 112, 119);
  rect(80, 0, 79, 55, 3);
  fill(33, 34, 41);
  rect(87, 7, 64, 41, 3);
  fill(109, 119, 126);
  ellipse(106, 22, 27, 27);
  ellipse(133, 22, 27, 27);
  rect(94, 41, 50, 7);
  fill(148, 139, 151);
  rect(115, 41, 10, 7);
  line(120, 56, 120, 90);
  noStroke();
  fill(31, 32,39);
  ellipse(106, 22, 5, 5);
  pushMatrix();
  translate(106, 22);
  rotate(frameCount * 1.5);
  quad(-1, -3, 1, -3, 4, -10, -4, -10);
  quad(-4, 1, -2, 2, -6, 9, -11, 2);
  quad(3, 1, 2, 4, 6, 9, 11, 2);
  popMatrix();
  ellipse(132, 22, 5, 5);
  pushMatrix();
  translate(132, 22);
  rotate(frameCount * 1.5);
  quad(-1, -3, 1, -3, 4, -10, -4, -10);
  quad(-4, 1, -2, 2, -6, 9, -11, 2);
  quad(3, 1, 2, 4, 6, 9, 11, 2);
  popMatrix();
  
  stroke(0);
  fill(25, 28, 34);
  rect(0, -25, 80, 25);
  rect(80, -25, 80, 25);
  
  popMatrix();
};      



/** Author: Dream@DreamWasntTaken **/
strokeWeight(1);
stroke(71, 70, 70);
var ComLineX = 10;
for (ComLineX = 7; ComLineX <= 200; ComLineX+=10){
line(33+ComLineX,45,33+ComLineX,109);
}
for (ComLineX = 312; ComLineX <= 346; ComLineX+=10){
line(33+ComLineX,45,33+ComLineX,109);
}
strokeWeight(2);
stroke(0, 0, 0);
fill(74, 63, 44);
beginShape();
vertex(205, 81);
bezierVertex(212, 127, 180, 125, 146, 121);
bezierVertex(136, 116, 129, 125, 125, 81);
endShape();
line(126,80,205,81);
stroke(140, 113, 91);
fill(140, 113, 91);
beginShape();
vertex(203, 83);
bezierVertex(205, 124, 166, 111, 170, 114);
bezierVertex(134, 112, 129, 104, 128, 83);
endShape();

stroke(0, 0, 0);
fill(184, 210, 227);
quad(144,93,165,87,165,70,144,77);
fill(124, 137, 143);
quad(144,93,136,86,136,70,144,77);
fill(90, 98, 102);
quad(165,69,157,63,136,70,143,77);
strokeWeight(1);
line(142,78,142,82);
line(140,76,140,80);
line(138,74,138,78);

line(142,88,142,84);
line(140,86,140,82);
line(138,84,138,80);
strokeWeight(2);
line(144,71,155,68);
strokeWeight(1);
ellipse(153,82,10,10);
fill(36, 38, 41);
ellipse(160,76,3,3);
ellipse(161,83,3,3);
ellipse(153,82,5,5);
strokeWeight(3);
line(152,79,151,77);
point(165,87);

strokeWeight(1);
stroke(121, 168, 166);
fill(171, 206, 217);
quad(181,96,169,110,153,104,166,90);

pushMatrix();
translate(1,12);
rotate(-5);
quad(181,96,169,110,153,104,166,90);

textSize(4);
rotate(-36);
fill(0, 0, 0);
text("Red is really\nsus...",61,177);
popMatrix();



strokeWeight(1.2);
stroke(0, 0, 0);
noFill();
beginShape();
curveVertex(13,  131);
curveVertex(167,  86);
curveVertex(151,  100);
curveVertex(172,  117);
curveVertex(183, 100);
curveVertex(109, 114);
endShape();
fill(59, 59, 59);
ellipse(168,96,8,10);
fill(20, 36, 22);
ellipse(169,96,3,5);
noFill();
arc(172,99,18,17,-107,-37);
fill(59, 59, 59);
ellipse(180,99,8,10);
fill(20, 36, 22);
ellipse(182,99,3,5);


var table = function(x,y,s){
    pushMatrix();
    translate(x,y);
    scale(s);
pushMatrix();
translate(0,-7);
fill(138, 119, 90);

rect(23,152,38,76,14);
rect(24,153,24,76);
noStroke();
rect(29,154,22,74);



stroke(0, 0, 0);
translate(407,378);
rotate(180);
rect(23,152,38,76,14);
rect(24,153,24,76);
noStroke();
rect(29,154,22,74);


translate(0,12);
fill(204, 179, 141);
rect(25,194,35,21,14);
rect(25,148,35,21,7);
rect(25,161,35,42);
rect(25,148,12,67);

translate(-62,71);
rotate(-23);
fill(46, 46, 46);
stroke(0, 0, 0);
rect(27,155,5,45);
fill(71, 71, 71);
quad(27,155,32,155,48,120,43,120);
fill(99, 168, 92);
quad(48,119,33,156,33,194,44,156);
strokeWeight(2);
line(48,121,45,156);
line(32,198,45,156);
noStroke();

popMatrix();

fill(204, 179, 141);
rect(25,194,35,21,7);
rect(25,148,35,21,14);
rect(25,161,35,42);
rect(25,148,12,67);

fill(46, 46, 46);
stroke(0, 0, 0);
rect(27,155,5,45);
fill(71, 71, 71);
quad(27,155,32,155,48,120,43,120);
fill(99, 168, 92);
quad(48,119,33,156,33,194,44,156);
strokeWeight(2);
line(48,121,45,156);
line(32,198,45,156);
    popMatrix();
};
table(0,41,1);

fill(61, 61, 61);
strokeWeight(3);
quad(48,204,58,208,53,222,43,217);
noFill();
stroke(71, 71, 71);
pushMatrix();
translate(15,64);
scale(0.7);

quad(48,204,58,208,53,222,43,217);
popMatrix();

stroke(33, 33, 33);
strokeWeight(2);
point(50,211);
point(50-1,211+2);
point(50-2,211+4);
point(50+2,211+2);
point(50+1,211+4);
point(50,211);
point(50,211);
point(50,211);
point(50,211);

stroke(0, 0, 0);
line(42,211,43,211);

stroke(109, 130, 127);
fill(178, 209, 205);
quad(56,231,52,246,37,238,43,224);

fill(59, 59, 59);
stroke(0, 0, 0);
ellipse(49,233,12,8);
line(48,235,49,231);

noFill();
strokeWeight(1.5);
beginShape();
vertex(36, 229);
bezierVertex(46, 219, 36, 229, 45, 232);
endShape();

strokeWeight(1);
stroke(0, 0, 0);
fill(51, 51, 51);
pushMatrix();
rotate(-12);
translate(-59,52);
rect(346,213,21,40);
fill(28, 28, 28);
noStroke();
rect(348,221,4,24);
rect(359,217,4,4);
rect(359,224,4,4);
rect(359,231,4,4);
rect(359,231+7,4,4);
rect(359,231+7+7,4,4);
rect(353,234+0+7,4,4);
rect(353,234+0+7-7,4,4);
rect(353,234+0+7-7-7,4,4);
rect(353,234+0+7-7-7-7,4,4);


popMatrix();
stroke(0, 0, 0);
fill(26, 26, 26);

triangle(365,238,344,239,365,234);
beginShape();

//dauntless studios below
    pushMatrix();
    translate(186, 54);
    scale(s);
    
    // Code
    fill(0);
    rect(0, 0, 25, 20, 4);
    fill(148, 148, 148);
    rect(2, 2, 21, 16, 1);
    fill(71, 71, 71);
    rect(4, 4, 17, 12, 1);
    fill(255, 0, 0);
    rect(17, 14, 2, 4);
    strokeCap(SQUARE);
    fill(148);
    arc(12, 15, 7, 7, 231, 311);
    noFill();
    stroke(148);
    strokeWeight(2);
    arc(12, 13, 8, 8, 219, 332);
    arc(12, 10, 11, 8, 205, 354);
    /** Author: NHBubba@NHBubba **/   
    beginShape();
    fill(8, 207, 247);
    stroke(0);
    curveVertex(-41,256);
    curveVertex(-30,215);
    curveVertex(-10,205);
    curveVertex(0,246); 
    curveVertex(17,262); 
    curveVertex(20,275); 
    curveVertex(-20,275); 
    curveVertex(-31,246); 
    curveVertex(-30,215); 
    curveVertex(-10,195);
    endShape();
    beginShape();
    fill(131, 149, 153,150);
    noStroke();
    curveVertex(-41,256);
    curveVertex(-30,215);
    curveVertex(-24,246); 
    curveVertex(-16,268); 
    curveVertex(20,275); 
    curveVertex(-20,275); 
    curveVertex(-31,246); 
    curveVertex(-30,215); 
    curveVertex(-10,195);
    endShape();
    stroke(0);
    strokeWeight(1);
    line(-10,260,2,250);
    strokeWeight(2);
  beginShape();
  stroke(0);
  fill(138, 119, 90);
  curveVertex(18,247); 
  curveVertex(13,279);
  curveVertex(67,263);
  curveVertex(62,305);
  curveVertex(-46,306); 
  curveVertex(-42,267);
  curveVertex(13,279); 
  curveVertex(77,263);
  endShape();
  
  beginShape();
  noStroke();
  fill(204, 179, 141);
  curveVertex(18,247); 
  curveVertex(13,279);
  curveVertex(67,263);
  curveVertex(50,303);
  curveVertex(-34,304); 
  curveVertex(-42,267);
  curveVertex(13,279); 
  curveVertex(77,263);
  endShape();
  fill(104);
  stroke(0);
  quad(20,270,70,260,70,300,20,305);
  fill(80);
  quad(25,275,70,265,70,300,25,304);
  fill(0,0,0,100);
  triangle(20,270,20,305,50,302);
  fill(3);
  quad(30,280,70,270,70,300,30,302);
  fill(99, 96, 96);
  noStroke();
  arc(48, 274, 31, 36, -10, 166);
  noFill();
  stroke(0);
  arc(44, 283, 5,5, 250, 375);
  arc(48, 281, 5,5, 250, 375);
  arc(52, 279, 5,5, 250, 375);
  
  fill(150);
  quad(-15,295,0,290,0,305,-15,307);
  quad(-15,295,-35,288,-35,303,-15,307);
  quad(-35,288,-15,295,0,290,-26,280);
  noFill();
  stroke(30);
  strokeWeight(2);
  ellipse(-19,288,20,15);
  fill(61, 156, 84);
  ellipse(-21,281,5,10);
  fill(104);
  ellipse(-18,281,5,10);
  ellipse(-13,281,5,10);
  fill(61, 156, 84);
  ellipse(-21,294,10,5);
  ellipse(-10,282,5,10);
 
 fill(242, 180, 87);
 stroke(87, 77, 62);
 rect(167,-5,5,15);
 fill(128);
 stroke(0);
 rect(157,10,25,15);
 fill(148);
 noStroke();
 rect(160,13,19,9);
 fill(194, 186, 186,100);
 triangle(169,17,161,14,161,22);
 triangle(169,17,178,14,178,22);
 fill(90);
 ellipse(169,17,4,4);
  popMatrix();
  
  //rect(106,306,217,0);



commsMachines(24, 62, 0.64);





    popMatrix();
},
    lightCMUhallway: function(x, y, s) {
/*
var x = -105;
var speed = 2;
*/

/**Created By astronaut321 @openPodBayDoorsHal **/

var doorsSabatoged = false;


var doors = 74;
var downDoors = 23;

    translate(x, y);
    scale(s);
//draw= function() {
    
   
    
fill(127, 173, 199);
noStroke();
rect(-105, 79, 339+139, 74);
fill(132, 201, 209);
arc(123, 79, 71, 145, 0, 180);
arc(290, 79, 71, 145, 0, 180);
arc(9, 79, 71, 145, 0, 180);

stroke(127, 199, 199);
line(191, 80, 191, 146);
line(-81, 80, -81, 146);
line(350, 80, 350, 146);


noStroke();

fill(232, 232, 232);

rect(369, 79, 26, 74);
fill(196, 196, 196);
rect(-105, 153, 499, 84);
rect(150, 236, 120, 88);
fill(130, 130, 130);
rect(4, 153, 13, 85);
rect(117, 153, 13, 85);
rect(283, 153, 13, 85);
rect(381, 153, 13, 85);
rect(-105, 153, 13, 85);
rect(-105, 153, 500, 6);

fill(199, 234, 255);
rect(113, 79, 20, 73, 0, 0, 10, 10);
rect(280, 79, 20, 73, 0, 0, 10, 10);

//floor plating
stroke(115, 115, 115);
noFill();



rect(21, 159, 41, 73, 10);
rect(70, 159, 41, 73, 10);
rect(136, 159, 41, 73, 10);
rect(186, 159, 41, 73, 10);
rect(235, 159, 41, 73, 10);
rect(301, 159, 35, 73, 10);
rect(341, 159, 35, 73, 10);
rect(153, 239, 112, 37, 10);
rect(153, 281, 112, 37, 10);

rect(-42, 159, 41, 73, 10);
rect(-87, 159, 41, 73, 10);

for(var l = 21; l<59; l+=6){
line(l, 225, l, 166);

}

for(var l = 76; l<108; l+=6){
line(l, 225, l, 166);

}

for(var l = 141; l<172; l+=6){
line(l, 225, l, 166);

}
for(var l = 192; l<227; l+=6){
line(l, 225, l, 166);

}

for(var l = 241; l<273; l+=6){
line(l, 225, l, 166);

}
for(var l = 307; l<333; l+=6){
line(l, 225, l, 166);

}

for(var l = 347; l<373; l+=6){
line(l, 225, l, 166);

}
for(var l = 244; l<277; l+=7){
line(160, l, 258, l);

}

for(var l = 286; l<316; l+=7){
line(160, l, 258, l);

}

for(var l = -36; l<-1; l+=6){
line(l, 225, l, 166);

}

for(var l = -81; l<-46; l+=6){
line(l, 225, l, 166);

}
stroke(0, 242, 255);
 line(-104, 156, 392, 156);

textFont(createFont("monospace"));
fill(255, 196, 0);
text("CAFETERIA", 200, 98);
stroke(255, 196, 0);
line(367, 103, 200, 103);

fill(255, 0, 0);
text("ENGINE", 146, 124);
stroke(255, 0, 0);
line(185, 129, -103, 129);


noStroke();
fill(199, 234, 255);
rect(113, 79, 20, 73, 0, 0, 10, 10);
rect(280, 79, 20, 73, 0, 0, 10, 10);
rect(0, 79, 20, 73, 0, 0, 10, 10);
strokeWeight(4);
stroke(133, 133, 133);
fill(0, 234, 255);
rect(264, 84, 10, 28, 5);
rect(306, 84, 10, 28, 5);
rect(138, 84, 10, 28, 5);
rect(98, 84, 10, 28, 5);
rect(25, 84, 10, 28, 5);
rect(-17, 84, 10, 28, 5);

strokeWeight(6);

fill(74, 74, 74);
noStroke();
rect(56, 79, 8, 74);
rect(68, 79, 8, 74);
stroke(74, 74, 74);
line(50, 82, 50, 133);
line(82, 82, 82, 136);
noFill();
stroke(74, 74, 74);

arc(27, 136, 45, 28, 0, 90);
arc(105, 136, 45, 28, 90, 180);
line(105, 150, 391, 150);
line(-103, 150, 32, 150);

fill(232, 232, 232);
strokeWeight(1);
stroke(0, 0, 0);
line(113, 142, 133, 142);
line(-1, 142, 19, 142);
line(280, 142, 300, 142);
noStroke();

fill(94, 94, 94);
rect(-105, 70, 498, 10);
rect(-105, 237, 255, 10);
rect(270, 237, 123, 10);
rect(270, 237, 10, 86);
rect(140, 237, 10, 86);
    
//DOORS
},
    BeanG: function(col, sx, sy, x, y) {
var beanColor = col;
pushMatrix();
scale(sx/400, sy/400);
translate(x, y);

noFill();
noStroke();
rect(0, 0, width, height);


pushMatrix();
pushStyle();

fill(col);
stroke(0, 0, 0);
strokeWeight(0);
beginShape();
curveVertex(-154,2); curveVertex(-139,-61); curveVertex(-98,-35); curveVertex(-98,103); curveVertex(-143,106); curveVertex(-154,2); curveVertex(-139,-61); curveVertex(-98,-35); 
endShape();
popStyle();
popMatrix();


pushMatrix();
pushStyle();
fill(lerpColor(color(col),color(0, 0, 0), 0.5));
noStroke();
beginShape();
curveVertex(-146,-2); curveVertex(-123,-20); curveVertex(-98,-35); curveVertex(-98,103); curveVertex(-133,98); curveVertex(-146,-2); curveVertex(-123,-20); curveVertex(-98,-35); 
endShape();
popStyle();
popMatrix();

pushMatrix();
pushStyle();

noFill();
stroke(0, 0, 0);
strokeWeight(21);
beginShape();
curveVertex(-154,2); curveVertex(-139,-61); curveVertex(-98,-35); curveVertex(-98,103); curveVertex(-143,106); curveVertex(-154,2); curveVertex(-139,-61); curveVertex(-98,-35); 
endShape();
popStyle();
popMatrix();


pushMatrix();
pushStyle();
fill(col);
beginShape();
curveVertex(-103,-61); curveVertex(-76,-147); curveVertex(-11,-170); curveVertex(73,-128); curveVertex(100,7); curveVertex(103,105); curveVertex(91,174); curveVertex(33,178); curveVertex(25,131); curveVertex(-7,114); curveVertex(-14,152); curveVertex(-21,178); curveVertex(-85,176); curveVertex(-95,121); curveVertex(-99,84); curveVertex(-103,25); curveVertex(-103,-61); curveVertex(-76,-147); curveVertex(-11,-170); 
endShape();
popStyle();
popMatrix();

pushMatrix();
translate(-200, -200);
noStroke();
fill(lerpColor(color(col),color(0, 0, 0), 0.5));
beginShape();
vertex(181, 387);
vertex(118, 365);
vertex(115, 335);
vertex(109, 261);
vertex(102, 220);
vertex(100, 146);
vertex(160, 240);
vertex(231, 255);
vertex(293, 199);
vertex(304, 212);
vertex(302, 227);
vertex(303, 343);
vertex(266, 394);
vertex(238, 368);
vertex(235, 343);
vertex(193, 308);
endShape(CLOSE);
popMatrix();

pushMatrix();
pushStyle();

noFill();
stroke(0);
strokeWeight(25);
beginShape();
curveVertex(-103,-61); curveVertex(-76,-147); curveVertex(-11,-170); curveVertex(73,-128); curveVertex(100,7); curveVertex(103,105); curveVertex(91,174); curveVertex(33,178); curveVertex(25,131); curveVertex(-7,114); curveVertex(-14,152); curveVertex(-21,178); curveVertex(-85,176); curveVertex(-95,121); curveVertex(-99,84); curveVertex(-103,25); curveVertex(-103,-61); curveVertex(-76,-147); curveVertex(-11,-170); 
endShape();
popStyle();
popMatrix();

pushMatrix();
pushStyle();
noFill();
stroke(0);
strokeWeight(25);
beginShape();
curveVertex(-103,-61); curveVertex(-76,-147); curveVertex(-11,-170); curveVertex(73,-128); curveVertex(100,7); curveVertex(103,105); curveVertex(91,174); curveVertex(33,178); curveVertex(25,131); curveVertex(-7,114); curveVertex(-14,152); curveVertex(-21,178); curveVertex(-85,176); curveVertex(-95,121); curveVertex(-99,84); curveVertex(-103,25); curveVertex(-103,-61); curveVertex(-76,-147); curveVertex(-11,-170); 
endShape();
popStyle();
popMatrix();

pushMatrix();
pushStyle();
fill(0, 0, 0);
stroke(0, 0, 0);
strokeWeight(5);
beginShape();
curveVertex(25,104); curveVertex(50,108); curveVertex(34,116); curveVertex(14,128); curveVertex(-2,103); curveVertex(25,102); curveVertex(50,108); curveVertex(34,116);
endShape();
popStyle();
popMatrix();

pushMatrix();
pushStyle();
stroke(37, 45, 40);
fill(127, 212, 227);
noStroke();
beginShape();
curveVertex(92,-106); curveVertex(111,-53); curveVertex(44,-18); curveVertex(-21,-39); curveVertex(-15,-108); curveVertex(92,-106); curveVertex(111,-53); curveVertex(44,-18); 
endShape();
popStyle();
popMatrix();


pushMatrix();
pushStyle();

fill(86, 111, 143);
noStroke();
beginShape();
curveVertex(11,-51); curveVertex(113,-72); curveVertex(48,-25); curveVertex(-21,-39); curveVertex(-20,-107); curveVertex(11,-51); curveVertex(113,-72); curveVertex(48,-25); 
endShape();
popStyle();
popMatrix();

pushMatrix();
pushStyle();

noFill();
stroke(37, 45, 40);
strokeWeight(21);
beginShape();
curveVertex(92,-106); curveVertex(111,-53); curveVertex(44,-18); curveVertex(-21,-39); curveVertex(-15,-108); curveVertex(92,-106); curveVertex(111,-53); curveVertex(44,-18); 
endShape();
popStyle();
popMatrix();

pushMatrix();
pushStyle();

fill(255, 255, 255);
noStroke();
beginShape();
curveVertex(33,-104); curveVertex(74,-97); curveVertex(75,-79); curveVertex(55,-83); curveVertex(35,-80); curveVertex(22,-89); curveVertex(33,-104); curveVertex(74,-97); curveVertex(75,-79); 
endShape();
popStyle();
popMatrix();
popMatrix();
},// Created by 🅳🆁 🆆🅸🅽🆂🆃🅾🅽

};// Rooms and things for rooms

{
var fontData = {
    txtHeight: 34, 
    txtSpacing: 4 //spacing between each char
};
fontData.characters = {
    //UPPER CASE {
    "A": function() {
            beginShape();
            vertex(6, 0);
            bezierVertex(2, 15, 2, 17, 0, 27);
            endShape();
            beginShape();
            vertex(6, 0);
            bezierVertex(7, 13, 8, 10, 9, 27);
            endShape();
            line(2, 17, 7, 17);
            return 9;
        },
    "B": function() {
            beginShape();
            vertex(0, 0);
            bezierVertex(4, -2, 8, 10, 0, 13);
            bezierVertex(7, 14, 8, 26, 0, 27);
            endShape();
            line(0, 0, 0, 27);
            return 4;
        },
    "C":function() {
            beginShape();
            vertex(7, 1);
            bezierVertex(0, -10, -3, 35, 6, 27);
            endShape();
            return 7;
        },
    "D": function() {
            beginShape();
            vertex(0, 0);
            vertex(0, 27);
            bezierVertex(15, 13, 0, -6, 0, 1);
            endShape();
            return 6;
        },
    "E": function() {
            line(0, 0, 0, 27);
            line(0, 0, 5, 0);
            line(0, 27, 5, 27);
            line(0, 13, 3, 13);
            return 5;
        },
    "F": function() {
            line(0, 0, 5, 0);
            line(0, 0, 0, 27);
            line(0, 10, 3, 10);
            return 5;
        },
    "G": function() {
            beginShape();
            vertex(7, 0);
            bezierVertex(-5, -1, 0, 38, 8, 24);
            bezierVertex(9, 22, 8, 14, 8, 15);
            vertex(5, 15);
            endShape();
            return 8;
        },
    "H": function() {
            line(0, 0, 0, 27);
            line(7, 0, 7, 27);
            line(0, 12, 7, 12);
            return 7;
        },
    "I": function() {
            line(0, 0, 4, 0);
            line(2, 0, 2, 27);
            line(0, 27, 4, 27);
            return 4;
        },
    "J": function() {
            line(3, 0, 9, 0);
            beginShape();
            vertex(0, 27);
            bezierVertex(9, 30, 5, 6, 6, 0);
            endShape();
            return 9;
        },
    "K": function() {
            line(0, 0, 0, 27);
            beginShape();
            vertex(6, 0);
            bezierVertex(6, 11, 4, 11, 0, 15);
            bezierVertex(3, 17, 8, 17, 6, 27);
            endShape();
            return 6;
        },
    "L": function() {
            line(0, 0, 0, 27);
            line(0, 27, 7, 27);
            return 7;
        },
    "M": function() {
            beginShape();
            vertex(0, 27);
            vertex(0.6, 0);
            vertex(4, 13);
            vertex(9, 0);
            vertex(9, 27);
            endShape();
            return 9;
        },
    "N": function() {
            beginShape();
            vertex(0, 27);
            vertex(0, 0);
            vertex(8, 27);
            vertex(8, 0);
            endShape();
            return 8;
        },
    "O": function() {
            beginShape();
            vertex(0, 13);
            bezierVertex(-1, -4, 9, -4, 8, 13);
            bezierVertex(9, 27, 0, 37, 0, 13);
            endShape();
            return 8;
        },
    "P": function() {
            line(0, 0, 0, 27);
            beginShape();
            vertex(0, 0);
            bezierVertex(10, 4, 5, 15, 0, 19);
            endShape();
            return 5;
        },
    "Q": function() {
            line(4, 23, 7, 31);
            beginShape();
            vertex(4, 0);
            bezierVertex(0, -2, -1, 31, 4, 27);
            bezierVertex(12, 21, 7, -2, 4, 0);
            endShape();
            return 8;
        },
    "R": function() {
            line(0, 0, 0, 27);
            beginShape();
            vertex(0, 0);
            bezierVertex(9, -3, 5, 20, 0, 13);
            bezierVertex(7, 21, 5, 20, 7, 27);
            endShape();
            return 7;
        },
    "S": function() {
            beginShape();
            vertex(0, 27);
            bezierVertex(8, 30, 6, 19, 4, 16);
            bezierVertex(-7, -5, 9, 0, 6, 0);
            endShape();
            return 6;
        },
    "T": function() {
            line(1, 0, 7, 0);
            line(4, 0, 4, 27);
            return 7;
        },
    "U": function() {
            beginShape();
            vertex(0, 0);
            bezierVertex(-4, 42, 13, 32, 7, 0);
            endShape();
            return 7;
        },
    "V": function() {
            beginShape();
            vertex(1, 0);
            bezierVertex(3, 17, 2, 15, 5, 27);
            bezierVertex(9, 5, 6, 16, 9, -1);
            endShape();
            return 9;
        },
    "W": function() {
            beginShape();
            vertex(0, 0);
            vertex(2, 27);
            vertex(6, 13);
            vertex(9, 27);
            vertex(12, 0);
            endShape();
            return 12;
        },
    "X": function() {
            line(1, 0, 7, 27);
            line(8, 0, -1, 27);
            return 7;
        },
    "Y": function() {
            line(1, 0, 4, 14);
            line(8, 0, 4, 14);
            line(4, 14, 4, 27);
            return 8;
        },
    "Z": function() {
            beginShape();
            vertex(1, 0);
            vertex(6, 0);
            vertex(0, 27);
            vertex(6, 27);
            endShape();
            return 6;
        },
    //}
    //NUMBERS {
    "0": function() {
            beginShape();
            vertex(5, 0);
            bezierVertex(3, -3, -4, 24, 5, 27);
            bezierVertex(9, 27, 11, -3, 5, 0);
            endShape();
            return 8;
        },
    "1": function() {
            line(0, 4, 3, 0);
            line(3, 0, 2, 27);
            line(0, 27, 4, 27);
            return 4;
        },
    "2": function() {
            beginShape();
            vertex(0, 1);
            bezierVertex(5, -2, 4, 9, 0, 27);
            vertex(4, 27);
            endShape();
            return 4;
        },
    "3": function() {
            beginShape();
            vertex(0, 0);
            bezierVertex(8, 0, 0, 17, 0, 14);
            bezierVertex(8, 23, 1, 25, 0, 27);
            endShape();
            return 4;
        },
    "4": function() {
            line(5, 0, 5, 27);
            beginShape();
            vertex(5, 0);
            bezierVertex(3, 8, 2, 8, 0, 20);
            bezierVertex(4, 21, 2, 19, 7, 20);
            endShape();
            return 7;
        },
    "5": function() {
            beginShape();
            vertex(4, 0);
            vertex(0, 0);
            vertex(0, 15);
            bezierVertex(6, 9, 7, 29, 0, 27);
            endShape();
            return 4;
        },
    "6": function() {
            beginShape();
            vertex(6, 0);
            bezierVertex(0, 1, 1, 9, 1, 13);
            bezierVertex(0, 42, 14, 17, 1, 13);
            endShape();
            return 6;
        },
    "7": function() {
            beginShape();
            vertex(0, 0);
            bezierVertex(7, -1, 4, 3, 3, 27);
            endShape();
            return 4;
        },
    "8": function() {
            beginShape();
            vertex(3, 0);
            bezierVertex(-4, 7, 11, 26, 2, 27);
            bezierVertex(-4, 19, 12, 1, 3, 0);
            endShape();
            return 5;
        },
    "9": function() {
            beginShape();
            vertex(5, 27);
            vertex(5.5, 0);
            bezierVertex(-3, 0, 0, 22, 5, 10);
            endShape();
            return 6;
        },
    //}
    //ETC {
    ".": function() {
            ellipse(0, 28, 0.4, 0.4);
            return 0;
        },
    " ": function() {
        return fontData.txtSpacing;
    },
    ",": function() {
            ellipse(0, 28, 1.0, 1.0);
            beginShape();
            vertex(0, 28);
            bezierVertex(3, 27, 0, 33, -1, 33);
            endShape();
            return 2;
        },
    ";": function() {
            ellipse(1, 13, 1.0, 1.0);
            ellipse(1, 23, 1.0, 1.0);
            beginShape();
            vertex(1, 23);
            bezierVertex(4, 21, 1, 28, 0, 29);
            endShape();
            return 3;
        },
    ":": function() {
            ellipse(1, 13, 1.0, 1.0);
            ellipse(1, 26, 1.0, 1.0);
            return 2;
        },
    "\'": function() {
            ellipse(0, 1, 0.9, 0.9);
            beginShape();
            vertex(0, 1);
            bezierVertex(1, 0, 2, 4, 0, 5);
            endShape();
            return 0;
        },
    "!": function() {
            line(0, 0, 0, 24);
            ellipse(0, 28, 0.4, 0.4);
            return 0;
        },
    "\"": function() {
            //left
            ellipse(0, 1, 0.9, 0.9);
            beginShape();
            vertex(0, 1);
            bezierVertex(1, 0, 2, 4, 0, 5);
            endShape();
            //right
            ellipse(4, 1, 0.9, 0.9);
            beginShape();
            vertex(4, 1);
            bezierVertex(5, 0, 6, 4, 4, 5);
            endShape();
            return 6;
        },
    "/": function() {
            line(0, 27, 11, 3);
            return 11;
        },
    "?": function() {
            beginShape();
            vertex(0, 2);
            bezierVertex(5, -5, 15, 7, 1, 14);
            vertex(1, 24);
            endShape();
            ellipse(1, 28, 0.4, 0.4);
            return 2;
        },
    "(": function() {
            beginShape();
            vertex(5, 0);
            bezierVertex(-1, 12, -1, 19, 5, 29);
            endShape();
            return 5;
        },
    ")": function() {
            beginShape();
            vertex(2, 0);
            bezierVertex(7, 12, 7, 19, 2, 29);
            endShape();
            return 5;
        },
    //}
};
var joffreyText = function(str, x, y, s, clr, boldness) {
    str = str.toUpperCase();
    strokeJoin(ROUND);
    var currX = 0;
    var currY = 0;
    //draw
    pushMatrix();
    translate(x, y); //to pos
    //take care of scale, siz, boldness, clr...
    scale(s/10); //Divide so that scale makes sense...
    stroke(clr);
    noFill();
    strokeWeight(boldness||2);
    //go through the string
    for (var i = 0; i < str.length; i++) {
        pushMatrix();
        translate(currX, currY); //translate to the current character
        //if not \n (which is line break)
        if (str[i] !== "\n") {
            //draw char, translate by textW that char function returns plus text spacing
            currX += fontData.characters[str[i]]() + fontData.txtSpacing;
        } else {
            //line break
            currX = 0; //reset x
            currY += fontData.txtHeight; //add to y
        }
        popMatrix();
    }
    popMatrix();
    strokeJoin(MITER);
}; 
var borderText = function(txt, x, y, borderweight, clr){
    /** Created By: |-VEXCESS-| **/
    if(!clr){
        clr = color(255, 255, 255);
    }
    
    fill(0, 0, 0);
    text(txt, x-borderweight, y);
    text(txt, x+borderweight, y);
    text(txt, x, y-borderweight);
    text(txt, x, y+borderweight);
    text(txt, x-borderweight, y-borderweight);
    text(txt, x+borderweight, y-borderweight);
    text(txt, x-borderweight, y+borderweight);
    text(txt, x+borderweight, y+borderweight);
    
    fill(clr);
    text(txt, x, y);
};
}// Custom fonts

{
    var spaceBackgroundBalls = [];
    for (var mahDude = 0; mahDude < 25; mahDude++) {
  spaceBackgroundBalls.push({
    x: random(0, width),
    y: random(0, height),
    s: random(0.5, 8)
  });
}
    var spaceBackground = function(){
    /** Created By: Squishy & |-VEXCESS-| **/
    background(0, 0, 0);
    
    fill(255);
    strokeWeight(4);
    stroke(201, 201, 201);
    strokeWeight(1);
    for (var oh = 0; oh < spaceBackgroundBalls.length; oh++) {
        var ms = spaceBackgroundBalls[oh];
        ms.x += ms.s / 4;
        ellipse(ms.x, ms.y, ms.s, ms.s);
        if(ms.x > width){
            spaceBackgroundBalls.splice(oh, 1);
        }
    }
    if (frameCount % 20 === 0) {
        spaceBackgroundBalls.push({
          x: 0,
          y: random(0, height),
          s: random(0.5, 8)
        });
    }
};
}// Space background

{
    var PlayerG = (function() {
    background(0, 0);
    sprites.BeanG(myColor, 75, 75, 200, 200);
    return get();
}());
}// Player

{
    var Bean = function(color, beanName) {
    this.px = startPoints[0][0];
    this.py = startPoints[0][1];
    this.locations = locations;
    this.goto = floor(random(0, this.locations.length));
    this.floatName = beanName;
    background(0, 0);
    sprites.BeanG(color, 75, 75, 200, 200);
    this.img = get();
};
    for (beanz; beanz < numOfAI; beanz++) {
        lobby.push(new Bean(colors[beanz], name[beanz]));
}
    Bean.prototype.move = function () {
        if(this.px > this.locations[this.goto][0]) {
        this.px -= 8;
    }
    
        if(this.px < this.locations[this.goto][0]) {
        this.px += 8;
    }
    
        if(this.py > this.locations[this.goto][1]) {
        this.py -= 8;
    }
    
        if(this.py < this.locations[this.goto][1]) {
        this.py += 8;
    }
    
        if(dist(this.px, this.py, this.locations[this.goto][0], this.locations[this.goto][1]) <= 50) {
        this.goto = floor(random(0, this.locations.length));
    }
};
    Bean.prototype.draw = function() {
        this.move();
        textAlign(CENTER, CENTER);
        textFont(createFont("Trechebut MS Bold"));
        textSize(20);
        borderText(this.floatName, this.px + 30, this.py - 50, 1, color(255, 255, 255));
        if (this.px > this.locations[this.goto][0]) {
            pushMatrix();
            translate(this.px + 65, this.py);
            scale(-1, 1);
            image(this.img, 0, 0);
            popMatrix();
        } else {
            image(this.img, this.px, this.py);
        }
        textAlign(CORNER, CORNER);
        textFont(createFont("sans    -serif"));
    };
}// AI Beans

{
var Report = function(x, y, s) {
  
  pushMatrix();
  translate(x-200, y-150);
  scale(s);
  var x = 136;
  var y = 28;
  stroke(255, 255, 255);
  strokeWeight(5);
  triangle(171, 124, 187, 140, 184, 160);
  triangle(184, 138, 199, 143, 197, 119);
  triangle(193, 138, 231, 124, 208, 154);
  triangle(208, 158, 241, 146, 215, 136);
  triangle(227, 146, 230, 169, 217, 157);
  triangle(182, 142, 186, 159, 169, 152);
  triangle(183, 154, 175, 169, 192, 167);
  triangle(190, 166, 197, 185, 202, 169);
  triangle(198, 170, 225, 157, 220, 179);
  noStroke();
  fill(255, 0, 0);
  triangle(171, 124, 187, 140, 184, 160);
  triangle(184, 138, 199, 143, 197, 119);
  triangle(193, 138, 231, 124, 208, 154);
  triangle(208, 158, 241, 146, 215, 136);
  triangle(227, 146, 230, 169, 217, 157);
  triangle(182, 142, 186, 159, 169, 152);
  triangle(183, 154, 175, 169, 192, 167);
  triangle(190, 166, 197, 185, 202, 169);
  triangle(198, 170, 225, 157, 220, 179);
  ellipse(200, 152, 47, 37);
  rotate(20);
  //Megaphone
  stroke(77, 77, 77);
  strokeWeight(3.25);
  fill(219, 219, 219);
  ellipse(x+84, y+46, 13, 43);
  triangle(x+87, y+26, x+122, y+48, x+87, y+66);
  rect(x+108, y+39, 20, 17);
  noStroke();
  fill(117, 0, 0);
  rect(x+101, y+33, 9, 28);
  fill(255, 0, 0);
  rect(x+102, y+35, 7, 16);
  stroke(117, 117, 117);
  noStroke();
  fill(219, 219, 219);
  ellipse(x+84, y+46, 13, 43);
  triangle(x+87, y+26, x+122, y+48, x+87, y+66);
  rect(x+108, y+39, 20, 17);
  fill(117, 0, 0);
  rect(x+101, y+33, 9, 28);
  fill(255, 0, 0);
  rect(x+102, y+35, 7, 16);
  stroke(117, 117, 117);
  strokeWeight(1.5);
  fill(115, 115, 115);
  quad(x+134, y+52, x+133, y+42, x+128, y+38, x+128, y+56);
  fill(191, 191, 191);
  quad(x+134, y+49, x+133, y+42, x+128, y+38, x+128, y+49);
  noStroke();
  fill(158, 158, 158);
  ellipse(x+85, y+46, 10, 31);
  fill(219, 219, 219);
  ellipse(x+89, y+45, 10, 30);
  fill(117, 117, 117);
  rect(x+115, y+57, 10, 14);
  rotate(-20);
  stroke(0, 0, 0);
  strokeWeight(3);
  stroke(255, 255, 255);
  strokeWeight(5);
    textAlign(CENTER, CENTER);
    pushMatrix();
    scale(1, 1.75);
    fill(255, 255, 255);
    textSize(19);
    textFont(createFont("Chalkboard SE Bold"));
    text("REPORT", x+70, y+82);
    fill(0, 0, 0);
    textFont(createFont("Chalkboard SE"));
    text("REPORT", x+70, y+82);
    popMatrix();
    popMatrix();
    textFont("sans-serif");
};
var Use = function(x,y,s){
pushMatrix();
scale(s);
translate(x,y);
strokeWeight(1);
stroke(0, 0, 0);
fill(0, 0, 0);
triangle(300,300,350,300,325,350);
fill(255, 255, 255);
triangle(301,301,349,301,325,349);
fill(0, 0, 0);
triangle(305,305,345,305,325,340);
fill(255, 0, 0);
triangle(305,305,345,305,325,337);
fill(168, 168, 168);
triangle(305,305,345,305,325,330);
fill(168, 168, 168);
noStroke();
fill(145, 145, 145);
triangle(305,305,325,315,325,330);
fill(186, 186, 186);
triangle(345,305,325,315,325,330);
fill(255, 255, 255);
pushMatrix();
textFont(createFont("Marker Felt"));
popMatrix();
scale(1, 1.9);
textSize(20);
textAlign(CENTER, CENTER);
pushMatrix();
scale(1.5, 1.2);
joffreyText("USE",210,135,5.5,color(255, 255, 255),3);
popMatrix();
fill(0, 0, 0);
pushMatrix();
scale(1.3, 1.1);
joffreyText("USE",243,162, 5.5, color(0, 0, 0),3);
popMatrix();
textAlign(CORNER, CORNER);
popMatrix();
textFont("sans-serif");
};
var SabotageButton = function(x,y,s){
    rectMode(CORNER);
      /** Author: Superelectronic12@Superelectronic **/
      pushMatrix();
        translate(x,y);
      scale(s);
      strokeWeight(5);
          fill(0,0,0,0);
          stroke(255, 0, 0);
     bezier(98,252,58,118,182,78,232,240);
      stroke(40);
      
      fill(80);
    bezier(100,250,60,120,180,80,230,240);

    pushMatrix();
    rotate(-5);
    translate(25,0);
      stroke(57, 65, 66);
  fill(144, 181, 199);
rect(60,180,80,40,10);
noStroke();
  fill(171, 200, 214);
rect(68,186,50,20,10);
 fill(202, 219, 227);
rect(72,190,20,8,10);

translate(25,90);

fill(80);
 stroke(57, 65, 66);
arc(75,92,70,15,0,180);
noStroke();
arc(75,89,70,15,0,180);
arc(75,87,70,15,0,180);
beginShape();
fill(255, 0, 0);
noStroke();
translate(0,10);
vertex(100,100);
vertex(102.5,120);
vertex(105,100);
vertex(115,97.5);
vertex(105,95);
vertex(102.5,75);
vertex(100,95);
vertex(90,97.5);
vertex(100,100);

endShape();
popMatrix();
pushMatrix();
translate(-30,30);
stroke(34, 0, 255);
fill(0,0,0,0);

bezier(200,200,230,205,235,200,250,208);
stroke(219, 0, 0);

translate(-50,0);
bezier(200,200,185,195,180,200,185,217);
popMatrix();
stroke(173, 63, 0);
strokeWeight(2);

stroke(145, 50, 3);
line(162,229,168,228);

line(122,230,128,231);

stroke(161, 56, 0);
line(122,231,128,233);
line(162,230,168,230);
    for(var i=0; i<10; i++){
     
        noStroke();
        fill(255,255,0,5);
        ellipse(160,225,i/2,i/2);
          ellipse(135,234,i/2,i/2);
          ellipse(156,235,i/2,i/2);
    }
    textSize(35);
    
      fill(255, 0, 0);
    text("SABOTAGE",72,265);
 
    fill(0, 0, 0);
    text("SABOTAGE",70,265);
    popMatrix();

    

rectMode(CENTER);
};
var KillButton = function(x, y, s) {
  /** Author: Tiny252112@Tiny252112 **/
  pushMatrix();
  translate(x, y);
  scale(s);

    var o = 200;
  var p = 200;
  
  noStroke();
  fill(255, 0, 0);
  ellipse(o-19, p+12, 10, 28);
  ellipse(o, p+4, 49, 41);
  ellipse(o-9, p+23, 9, 22);
  ellipse(o-1, p+26, 10, 25);
  ellipse(o+8, p+8, 19, 49);
  ellipse(o+20, p+16, 8, 29);
  ellipse(o-26, p+31, 7, 10);
  ellipse(o+22, p+37, 7, 10);
  stroke(255, 255, 255);
  strokeWeight(4);
  fill(0, 0, 0);
  ellipse(o, p, 64, 45);
  fill(0, 0, 0);
  ellipse(o, p+3, 43, 22);
  fill(0, 0, 0);
  ellipse(o, p, 50, 21);
  fill(0, 0, 0);
  noStroke();
  //De skoll
  noStroke();
  fill(215, 218, 224);
  ellipse(o, p, 50, 35);
  fill(163, 163, 163);
  ellipse(o, p+3, 43, 22);
  fill(215, 218, 224);
  ellipse(o, p, 42, 21);
  fill(215, 218, 224);
  strokeWeight(2);
  stroke(0, 0, 0);
  quad(o-10, p+7, o+10, p+7, o+6, p+25, o-6, p+25);
  //The teeth lines
  strokeWeight(1);
  stroke(0, 0, 0);
  line(o-1, p+25, o-2, p+14);
  line(o+3, p+25, o+3, p+17);
  //Eyes
  fill(150, 0, 0);
  quad(o-7, p-3, o-6, p+7, o-14, p+2, o-15, p-5);
  quad(o+7, p-3, o+6, p+7, o+14, p+2, o+15, p-5);
  noStroke();
  fill(255, 255, 255);
  ellipse(o+11, p-2, 4, 2);
  ellipse(o-11, p-2, 4, 2);
  //The eyebrow bone lines
  strokeWeight(1.5);
  stroke(163, 163, 163);
  line(o+5, p-5, o+15, p-9);
  line(o-5, p-5, o+15, p-9);
  line(o+19, p, o+19, p-5);
  line(o-19, p, o-19, p-5);
  //"KILL"
  strokeWeight(6);
  stroke(158, 0, 0);
  line(o-23, p+13, o-28, p-14);
  line(o-32, p+1, o-14, p-18);
  line(o-28, p-3, o-12, p+10);
  line(o-6, p+12, o-7, p-13);
  line(o+4, p+12, o+1, p-14);
  line(o+5, p+12, o+12, p+7);
  line(o+18, p+12, o+15, p-14);
  line(o+19, p+12, o+26, p+7);
  strokeWeight(4);
  stroke(0, 0, 0);
  line(o-23, p+13, o-28, p-14);
  line(o-32, p+1, o-14, p-18);
  line(o-28, p-3, o-12, p+10);
  line(o-6, p+12, o-7, p-13);
  line(o+4, p+12, o+1, p-14);
  line(o+5, p+12, o+12, p+7);
  line(o+18, p+12, o+15, p-14);
  line(o+19, p+12, o+26, p+7);

  popMatrix();
};
}// Buttons

draw = function() {
    switch (screen) {
        case "mainmenu":
            background(0, 0, 0);
            spaceBackground();
            textSize(10);
            joffreyText("TMH   TK Productions   JK Animation Studios", 195, 10, 5, color(180, 142, 62), 2);
            joffreyText("KAmong Us", 160, 40, 30, color(255, 255, 255), 2);
            joffreyText("Play", 270, 235, 15, color(255, 255, 255), 2);
            joffreyText("How To Play", 90, 310, 15, color(255, 255, 255), 2);
            joffreyText("Credits", 375, 310, 15, color(255, 255, 255), 2);
            joffreyText("Info", 273, 460, 15, color(255, 255, 255), 2);
            noFill();
            strokeWeight(3);
            rect(237.5, 225, 125, 60, 10);
            rect(57.5, 300, 235, 60, 10);
            rect(307.5, 300, 235, 60, 10);
            rect(220, 450, 160, 60, 10);
        break;
        
        case "howto":
            if (pressed[DOWN] && scroll1 > -715) {
                scroll1--;
            }
            if (pressed[UP] && scroll1 < 0) {
                scroll1++;
            }
            background(0, 0, 0);
            spaceBackground();
		    joffreyText("How To", 210, scroll1 + 20, 25, color(255, 255, 255), 2);
            joffreyText("Arrow keys or WASD to move. (Hoping to add mobile\nmode in the future). Up and down arrow keys to\nscroll down and up the how to page.\n\nIn Among us, there is 1 to 3 imposters and 4 to 15\ncrewmates. The imposter('s) jobs are to sabatoge\n(mess with) things around the ship and kill\ncrewmates around the ship, and the crewmate's jobs\nare fixing things that the imposter sabatoges and\ndoing tasks (jobs) around the ship. If a crewmate\nfinds the dead body of fellow crewmate, they can\nreport the found body. Imposters can also report\nbodies to pretend that they are an innocent crewmate\ntrying to figure out who the imposter is. People can\nalso call emergency meetings if they think they know\nwho the imposter is. After you report a body or call\nan emergency meeting, you need to vote for whoever\nyou think the imposter is. You can also skip voting.\nIf you are imposter, either skip voting or vote a\ncrewmate. You can also discuss with other players\nwho the imposter is and why you called the meeting.\nThe player that gets the most votes gets trown out\nof the ship. If it is a crewmate, the game continues\nwithout them. If it is an imposter, the game ends\nunless there are more imposters. If you are a\ncrewmate, the objective (goal) of the game is to\nvote and throw all of the imposters out of the ship,\nand the objective for the imposter is to kill all\ncrewmates except one, or sabatoge with no crewmates\nfixing it. I hope you have fun playing!", 30, scroll1 + 110, 10, color(255, 255, 255), 1);
            stroke(255, 255, 255);
            strokeWeight(2);
            rect(220, scroll1 + 1150, 160, 60, 10);
            rect(220, scroll1 + 1230, 160, 60, 10);
            joffreyText("Menu", 268, scroll1 + 1160, 15, color(255, 255, 255), 2);
            joffreyText("Play", 270, scroll1 + 1240, 15, color(255, 255, 255), 2);
        break;
        
        case "credits":
            background(0, 0, 0);
            spaceBackground();
		    joffreyText("Credits", 210, scroll2 + 500, 25, color(255, 255, 255), 2);
		    joffreyText("CHEIF PRODUCER", 225, scroll2 + 625, 10, color(255, 255, 255), 2);
		    joffreyText("TMH", 275, scroll2 + 670, 8, color(255, 255, 255), 1);
		    joffreyText("CHIEF EXECUTIVE PRODUCER", 175, scroll2 + 725, 10, color(255, 255, 255), 2);
		    joffreyText("Timothy kostenko Productions", 175, scroll2 + 770, 8, color(255, 255, 255), 1);
		    joffreyText("CO EXECUTIVE PRODUCER", 185, scroll2 + 825, 10, color(255, 255, 255), 2);
		    joffreyText("JK Animation Studios", 200, scroll2 + 870, 8, color(255, 255, 255), 1);
		    joffreyText("GRAPHICS DESIGNERS", 200, scroll2 + 925, 10, color(255, 255, 255), 2);
		    joffreyText("VEXCESS", 260, scroll2 + 970, 8, color(255, 255, 255), 1);
		    joffreyText("Dream", 265, scroll2 + 1010, 8, color(255, 255, 255), 1);
		    joffreyText("NHBubba", 260, scroll2 + 1050, 8, color(255, 255, 255), 1);
		    joffreyText("The Coding Legend", 215, scroll2 + 1090, 8, color(255, 255, 255), 1);
		    joffreyText("Minecraft Unreal", 220, scroll2 + 1130, 8, color(255, 255, 255), 1);
		    joffreyText("Daniel T", 257, scroll2 + 1170, 8, color(255, 255, 255), 1);
		    joffreyText("Tiny252112", 252, scroll2 + 1210, 8, color(255, 255, 255), 1);
		    joffreyText("Caige Programs", 230, scroll2 + 1250, 8, color(255, 255, 255), 1);
		    joffreyText("Dauntless Studios", 220, scroll2 + 1290, 8, color(255, 255, 255), 1);
		    joffreyText("Dr Winston", 245, scroll2 + 1330, 8, color(255, 255, 255), 1);
		    if (scroll2 > -1360) {
                scroll2--;
		    }
		    stroke(255, 255, 255);
		    strokeWeight(2);
		    rect(30, 30, 120, 60, 10);
		    joffreyText("Menu", 60, 40, 15, color(255, 255, 255), 2);
        break;
        
        case "info":
            background(0, 0, 0);
            spaceBackground();
		    joffreyText("Info", 240, scroll1 + 20, 25, color(255, 255, 255), 2);
		    joffreyText("KAmong Us", 30, 110, 10, color(255, 255, 255), 2);
		    joffreyText("Version 0.1", 30, 150, 7, color(255, 255, 255), 1);
		    joffreyText("KA Copywrite MMXXI.\nAll plagerisers WILL BE FLAGGED.\n\nNo part of this publication may be reproduced or transmitted in any form or by\nany means, electronic or mechanical, including screenshot, recording, or any\ninformation storage and retrieval system, or by license from any collective\nor licensing body, without permission or a spin off.\n\nKAmong Us Is a game being developed by (we don't have a name yet). This will\nreplace what would have been Team Among Us's Among Us. To join, go to this\nlink:", 30, 210, 7, color(255, 255, 255), 1);
		    textSize(20);
		    text("https://www.khanacademy.org/computer-programming/project-rebuilt-among-us/6080630785785856", 30, 475, 540, Infinity);
		    joffreyText("Menu", 430, 35, 15, color(255, 255, 255), 2);
            stroke(255, 255, 255);
            strokeWeight(2);
            rect(385, 25, 150, 60, 10);
        break;
        
        case "playgame":
            noStroke();
            background(105, 143, 150);
            if (pressed[LEFT] || pressed[65]) {
                cam.x += 8;
                left = false;
            }
            if (pressed[DOWN] || pressed[83]) {
            cam.y -= 8;
        }
            if (pressed[UP] || pressed[87]) {
                cam.y += 8;
        }
            if (pressed[RIGHT] || pressed[68]) {
                cam.x -= 8;
                left = true;
            }
            if (imposter !== 1) {
                playerNameCol = color(255, 255, 255);
            } else {
                playerNameCol = color(249, 26, 21);
            }
            pushMatrix();
            translate(cam.x, cam.y);
            noStroke();
            background(66, 66, 66);
            sprites.drawLowerEngine(0, 200, 1);
            sprites.MedBay(0, 15, 1.3, -700, 525);
            sprites.fullAdminRoom(725, 1100, 1.3);
            fill(159, 160, 149);
            rect(-179, 50, 1000, 900);
            sprites.drawUpperEngine(-2000, 160, 1.4);
            sprites.drawLowerEngine(-2000, 1300, 1.4);
            pushMatrix();
            scale(1.1);
            sprites.drawVent(-1383, 220);
            sprites.drawVent(-1382.5, 1631);
            popMatrix();
            fill(175, 175, 160);
            sprites.SecurityTable(-1100, 600, 1);
            pushMatrix();
            scale(1.5);
            sprites.communications(500, 1200, 1);
            popMatrix();
            pushMatrix();
            fill(170, 176, 163);
            for (tiles; tiles > 59; tiles-=38) {
                rect(0, tiles, 35, 35);
            }
            stroke(255, 0, 0);
            noStroke();
            popMatrix();
            pushMatrix();
            scale(1.45);
            sprites.drawTable(144, 465, 80);
            sprites.drawTable(479, 465, 80);
            sprites.drawTable(144, 129, 80);
            sprites.drawTable(461, 129, 80);
            sprites.drawTable(327, 296, 80);
            popMatrix();
            sprites.Storage_Boxes(200, 1500, 0.75);
            pushMatrix();
            scale(1.1);
            sprites.drawVent(1000, 475);
            sprites.drawVent(-585, 950);
            popMatrix();
            sprites.WeaponsRoom(1600, 400, 1.8);
            sprites.drawNavigationRoom(2000, 700, 1.1);
            for (var i = 0; i < numOfAI; i++) {
                lobby[i].draw();
            }
            popMatrix();
            if (left) {
                image(PlayerG, 263, 280);
            } else {
                pushMatrix();
                translate(340, 280);
                scale(-1, 1);
                image(PlayerG, 0, 0);
                popMatrix();
            }
            textAlign(CENTER, CENTER);
            textFont(createFont("Trechebut MS Bold"));
            textSize(23);
            fill(0, 0, 0);
            textSize(20);
            fill(255, 255, 255);
            borderText(name[0], 300, 230, 1, playerNameCol);// Your name
            textFont(createFont("sans-serif"));
            textAlign(CORNER, CORNER);
            Report(485, 380, 1.2);
            strokeWeight(1);
            {
                if (imposter !== 1) {
                    Use(-30, -30, 1.8);
                }
                if (imposter === 1) {
                    textAlign(CORNER, CORNER);
                    SabotageButton(431, 412, 0.6);
                    KillButton(130, 240, 1.4);
                }
            }// If you're imposter, there will be a sabatoge button and a kill button instead of a use button
        break;
    }
    this.__framerate = 30;
};// A function that runs on its own once every frame