/*

PLEASE FILL OUT FORM:

Name of the Character:
Name of Creator:
(optional) Description of Character:
I have been coding for __ months.
I've completed __% of Intro to JS

*/

//------------------------DELETE ALL LINES BELOW THIS LINE---------------------------------------

/**

CONTEST: Why Popular Avatars?

DEADLINE: July 1st, 2021

Hey guys! Go and read through the project, then come back.

Welcome back! Here are the basic guidelines to follow when creating your entry:

GENERAL RULES {

1. All Entries must be appropriate, following the KA guidelines.
2. All Entries do not have to be spin-offs, but should be posted in the Entry Thread below.
3. I will have the authority to disqualify ANYONE if any inappropriate behavior regarding your entries is seen by me.
4. I won't be accepting any judges besides myself.
5. Contestants are allowed to submit multiple entries, but must be submitted in one comment in the entry thread to reduce spam. Note that only one of your entries (the best one in my opinion) will be judged and given an award (if it wins)
6. You are allowed to use characters you have created before this contest. HOWEVER, note that you'll have a less likely chance of winning.
7. Only Entries that have the complete form filled out will be considered valid.
8. Have fun! (woah corney rule)
}

OPTIONAL RULES/GUIDELINES {

1. Your character doesn't HAVE to represent yourself. It could be any fictional character.
2. Your character doesn't have to be a good guy! It could team up with Sisimus or even just try to defeat anything in it's path, despite sides! Just don't be upset if your character is a bad guy and It loses in battle.
3. I would appreciate a description of your character to understand it better and think of plots easier.
}

PRIZES {

1st place: 

Having their character featured in the Contest Results Program & the third Why Popular Avatars? Program.

A Free sub by your's truly (I'll think of something else if I'm already subbed.)

A shoutout to your subpage (Or Profile if you don't have a subpage) on the Contest Results Program.

2nd Place:

Having their character featured in the Contest Results Program Program.

A Free sub by your's truly (I'll think of something else if I'm already subbed.)

A shoutout to your subpage (Or Profile if you don't have a subpage) on the Contest Results Program.

3rd Place:

Having their character featured in the Contest Results Program Program.

A choice of the following two:

A Free sub by your's truly (I'll think of something else if I'm already subbed.)

A shoutout to your subpage (Or Profile if you don't have a subpage) on the Contest Results Program.
}

LINKS {
    #1: https://www.khanacademy.org/computer-programming/why-popular-avatars/4789211336491008
    
    #2: https://www.khanacademy.org/computer-programming/why-popular-avatars-my-adventure-as-an-avatar/5345877949366272
    
    #3 Sneak peak: https://www.khanacademy.org/computer-programming/sneak-peak-why-popular-avatars-a-way-home/5106872913707008
}

Thank you for considering participating! If you have any questions, please ask me.

**/

var c = [ color(28, 28, 28), color(56, 56, 56), color(41, 41, 41) ];
var feet = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(0);
    //fill(255, 0, 0);

    beginShape();
    vertex(259, 340);
    vertex(258, 348);
    vertex(266, 352);
    vertex(239, 350);
    vertex(239, 349);
    vertex(250, 340);
    vertex(250, 340);
    vertex(255, 327);
    vertex(288, 326);
    vertex(292, 344);
    vertex(298, 348);
    vertex(274, 349);
    vertex(277, 344);
    vertex(276, 341);
    vertex(260, 339);
    endShape();
    popMatrix();

};
var BM = function(x, y, s) {
    noStroke();

    pushMatrix();
    translate(x, y);
    scale(s);

    fill(c[0]);
    pushMatrix();
    translate(-7, -3);
    scale(1);
    pushMatrix();
    translate(0, 0);
    beginShape();
    vertex(179, 58);
    bezierVertex(97, 128, 152, 211, 176, 243);
    bezierVertex(3, 169, 91, 95, 179, 58);
    endShape();
    popMatrix();

    pushMatrix();
    translate(441, 304);
    scale(-1);
    beginShape();
    vertex(179, 58);
    bezierVertex(97, 128, 152, 211, 176, 243);
    bezierVertex(3, 169, 91, 95, 179, 58);
    endShape();
    popMatrix();

    pushMatrix();
    scale(2.2);
    translate(-179, -164);
    /**beginShape();
    vertex(347, 244);
    vertex(311, 229);
    vertex(298, 194);
    vertex(279, 225);
    vertex(272, 224);
    vertex(259, 200);
    vertex(245, 226);
    vertex(186, 258);
    vertex(182, 326);
    vertex(251, 349);
    vertex(267, 367);
    vertex(274, 374);
    vertex(287, 355);
    vertex(366, 330);
    vertex(367, 247);
    vertex(346, 244);
    endShape();
    **/
    beginShape();
    vertex(330, 254);
    vertex(241, 254);
    vertex(233, 215);
    vertex(336, 220);
    vertex(328, 253);
    endShape();
    popMatrix();
    popMatrix();

    fill(c[2]);

    pushMatrix();
    translate(0, 0);
    beginShape();
    vertex(179, 58);
    bezierVertex(97, 128, 152, 211, 176, 243);
    bezierVertex(3, 169, 91, 95, 179, 58);
    endShape();
    popMatrix();

    pushMatrix();
    translate(441, 304);
    scale(-1);
    beginShape();
    vertex(179, 58);
    bezierVertex(97, 128, 152, 211, 176, 243);
    bezierVertex(3, 169, 91, 95, 179, 58);
    endShape();
    popMatrix();

    pushMatrix();
    scale(2.2);
    translate(-177, -164);
    /**beginShape();
    vertex(347, 244);
    vertex(311, 229);
    vertex(298, 194);
    vertex(279, 225);
    vertex(272, 224);
    vertex(259, 200);
    vertex(245, 226);
    vertex(186, 258);
    vertex(182, 326);
    vertex(251, 349);
    vertex(267, 367);
    vertex(274, 374);
    vertex(287, 355);
    vertex(366, 330);
    vertex(367, 247);
    vertex(346, 244);
    endShape();
    **/
    beginShape();
    vertex(330, 254);
    vertex(241, 254);
    vertex(233, 215);
    vertex(336, 220);
    vertex(328, 253);
    endShape();
    popMatrix();

    popMatrix();

};
var Sisimus = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    //wing shading

    BM(-27, 53, 0.34);
    BM(-7, 91, 0.25);
    BM(21, 64, 0.27);
    BM(16, 91, 0.25);
    pushMatrix();
    fill(c[0]);
    translate(41, 54);
    scale(1);

    pushMatrix();
    translate(0, 30);
    scale(1);
    pushMatrix(); {
        translate(-9, -83);
        scale(0.25);
        rotate(0);
        fill(c[0]);
        beginShape();
        vertex(129, 76);
        bezierVertex(271, 72, 272, 200, 245, 264);
        bezierVertex(243, 243, 148, 141, 129, 76);
        endShape();
    }
    popMatrix();

    pushMatrix(); {
        translate(-95, -94);
        scale(0.3);
        rotate(0);
        fill(c[0]);
        beginShape();
        vertex(344, 81);
        bezierVertex(322, 124, 349, 155, 245, 264);
        bezierVertex(243, 243, 168, 142, 344, 81);
        endShape();
    }
    popMatrix();

    pushMatrix(); {
        translate(-62, -84);
        scale(0.2);
        rotate(0);
        fill(c[2]);
        beginShape();
        vertex(344, 81);
        bezierVertex(322, 124, 349, 155, 245, 264);
        bezierVertex(243, 243, 168, 142, 344, 81);
        endShape();
    }
    popMatrix();

    pushMatrix(); {
        translate(-2, -78);
        scale(0.2);
        rotate(0);
        fill(c[1]);
        beginShape();
        vertex(129, 76);
        bezierVertex(271, 72, 272, 200, 245, 264);
        bezierVertex(243, 243, 148, 141, 129, 76);
        endShape();
    }
    popMatrix();
    popMatrix();
    noStroke();

    //back ear

    //outer part of the body (darker part)
    fill(c[0]);
    ellipse(18, 20, 80, 75);

    //inner part of the body (lighter part)
    fill(c[1]);
    ellipse(21, 20, 73, 75);

    //inner part of the front ear (closest to the screen)
    fill(c[0]);

    ellipse(16, 72, 50, 60);
    //outer part of the front ear
    fill(c[1]);
    ellipse(19, 69, 50, 60);

    //wing

    //wing... arm?
    fill(c[0]);

    //the dark of the eye
    fill(0);
    ellipse(14, 8, 10, 10);
    ellipse(43, 10, 8, 8);

    //the light part of the eye
    fill(255);
    ellipse(16, 6, 3, 3);
    ellipse(44, 8, 2.5, 2.5);
    fill(c[0]);
    feet(-258, -240, 1);
    fill(c[1]);
    feet(-258, -244, 1.01);
    fill(c[1]);
    ellipse(15, 19, 20, 20);
    ellipse(41, 21, 20, 20);
    popMatrix();

    popMatrix();
};
var BEx = function(x, y, s) {
pushMatrix();
strokeWeight(1);
translate(x, y);
scale(s);
pushMatrix();
stroke(0, 0, 0);
fill(0, 0, 0);
ellipse(259, 302, 76, 70);
beginShape();
curveVertex(243, 331);
curveVertex(243, 331);
curveVertex(241, 347);
curveVertex(236, 411);
curveVertex(249, 427);
curveVertex(276, 427);
curveVertex(288, 417);
curveVertex(291, 388);
curveVertex(288, 347);
curveVertex(280, 323);
curveVertex(272, 321);
curveVertex(243, 332);
endShape();
beginShape();
curveVertex(240, 417);
curveVertex(240, 417);
curveVertex(225, 430);
curveVertex(232, 438);
curveVertex(249, 435);
curveVertex(262, 417);
curveVertex(243, 417);
endShape();
beginShape();
curveVertex(262, 425);
curveVertex(262, 425);
curveVertex(257, 438);
curveVertex(260, 446);
curveVertex(272, 444);
curveVertex(278, 420);
curveVertex(267, 427);
endShape();
fill(255, 0, 0);
beginShape();
curveVertex(265, 297);
curveVertex(265, 297);
curveVertex(286, 294);
curveVertex(286, 299);
curveVertex(281, 308);
curveVertex(270, 307);
curveVertex(268, 300);
endShape();
beginShape();
curveVertex(233, 299);
curveVertex(233, 299);
curveVertex(249, 300);
curveVertex(246, 308);
curveVertex(233, 313);
curveVertex(228, 299);
curveVertex(248, 299);
endShape();
fill(0, 0, 0);
beginShape();
curveVertex(302, 348);
curveVertex(302, 348);
curveVertex(302, 358);
curveVertex(310, 364);
curveVertex(321, 358);
curveVertex(326, 345);
curveVertex(318, 342);
curveVertex(315, 334);
curveVertex(304, 342);
curveVertex(302, 355);
curveVertex(308, 363);
endShape();
beginShape();
curveVertex(222, 355);
curveVertex(222, 355);
curveVertex(222, 366);
curveVertex(219, 376);
curveVertex(209, 371);
curveVertex(204, 358);
curveVertex(220, 352);
endShape();
beginShape();
curveVertex(220, 363);
curveVertex(220, 363);
endShape();
popMatrix();
popMatrix();
noStroke();
};
var sapling = function(x, y, s, r){
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    pushMatrix();
    rotate(100);
    fill(10, 10, 10);
        beginShape();
            vertex(34, -58);
            bezierVertex(24, -45, 25, -35, 24, -31);
            bezierVertex(29, -1, 15, -1, 5, 5);
            bezierVertex(-4, 9, -7, 8, -10, 14);
            vertex(-11, 20);
            vertex(-14, -5);
            vertex(14, -45);
        endShape();
        fill(140, 37, 158);
    beginShape();
            vertex(0, -25);
            bezierVertex(20, -45, 22, -35, 23, -33);
            bezierVertex(28, -1, 18, -3, 7, 4);
            bezierVertex(-5, 12, -7, 5, -5, -9);
            bezierVertex(-8, -25, -25, 5, 0, -25);
        endShape();
        fill(3, 3, 3);
        beginShape();
            vertex(-12, 15);
            bezierVertex(-27, -11, -6, -33, -5, -56);
            bezierVertex(11, -48, 12, -48, 34, -59);
            bezierVertex(21, -48, -8, -23, -10, 16);
        endShape();
    popMatrix();
    stroke(0);
    strokeWeight(10);
    line(-18, 0, -12, 20);
    line(-10, 44, -12, 20);
    line(-28, 0, -32, 20);
    line(-31, 46, -32, 20);
    line(-28, -14, -60, 16);
    noStroke();
    ellipse(-24, -15, 40, 40);
    fill(250, 15, 246);
    ellipse(-37, -17, 7, 7);
    ellipse(-23, -17, 7, 7);
    popMatrix();
};
var clicked = false;
var scene = 0;
var page = 0;
var talking = function(message, lineY){
        fill(255);
        textSize(25);
        text(message, 300, 400);
        line(300, 410 + lineY, 360, 510);
        if(clicked){
            if(page <= 6){
            page++;
            } else {
                page = 0;
                scene = 0;
            }
        }
        clicked = false;
};
draw = function(){
    pushMatrix();
    scale(0.860, 0.860);
    background(25);
    textAlign(CENTER, CENTER);
    textFont(createFont("Trebuchet MS Bold"));
    fill(255);
    if(scene===0){
        textSize(20);
        for(var i = -5; i < 820; i += 108){
            for(var j = -5; j < 750; j += 106){
                image(getImage("avatars/leaf-yellow"), i, j, width/11, height/11);
            }
        }
        textSize(50);
        fill(255);
        text("Contest:", 350, 50);
        pushMatrix();
        translate(350, 350);
        scale(1.8);
        textSize(20);
        image(getImage("creatures/Winston"), -86, -118, 45, 45);
        fill(255);
        text("Why", -118, -140);
        text("Popular", 15, -140);
        textSize(101);
        text("Av tars", -29, -112);
        pushMatrix();
        textSize(130);
        translate(163, -111);
        rotate(13);
        text("?", 0, 0);
        popMatrix();
        popMatrix();
        fill(242, 197, 63, 150);
        for(var i = 0; i <= 300; i += 50){
        ellipse(350, 350, i, i);
        }
        BEx(340, 0);
        pushMatrix();
        rotate(20);
        image(getImage("avatars/leafers-ultimate"), 550, 224, 150, 150);
        popMatrix();
        pushMatrix();
        rotate(-20);
        Sisimus(0, 450);
        popMatrix();
        pushMatrix();
        scale(-1, 1);
        sapling(-100, 350, 1.5);
        popMatrix();
        fill(255);
        textSize(30);
        text("Have YOUR CHARACTER featured in the next and\nFINAL 'Why Popular Avatars?' Adventure!", 350, 600);
        textSize(20);
        text("~ Click to read on ~", 350, 670);
        text("BEx's character,\nBlank Expression", 600, 394);
        text("My character,\nNameless", 100, 394);
        text("DEADLINE: July 1st, 2021", 350, 20);
        image(getImage("avatars/questionmark"), 275, 280, 150, 150);
        text("Your Character!?", 350, 394);
        if(clicked){
            scene++;
        }
        clicked = false;
    }
    if(scene===1){
        stroke(255);
        strokeWeight(4);
        image(getImage("avatars/leafers-ultimate"), 350, 504, 150, 150);
        if(page===0){
        talking("Hi there!\n(click to continue)", 30);
        }
        if(page===1){
        talking("It's Me, CyberWolf.", 30);
        }
        if(page===2){
        talking("If you're utterly confused about\nthis project, go view the first two\n'Why Popular Avatars?' Projects.\nLinks are in the comments.", 50);
        }
        if(page===3){
        talking("So anyway, I was developing the\nStory for the third (technically second)\nsequel to 'Why Popular Avatars?', and\ndecided I wanted one more character\nfor it.", 60);
        }
        if(page===4){
        talking("But who would I add? Old Spice Man?\nMr. Pink? What am I, a weirdo!?\n(Apologies, VECCESS + KWC)", 40);
        }
        if(page===5){
        talking("So I decided to give you guys (the viewers)\nto create your own characters to compete\nfor a spot in the 'Why Popular Avatars'\nchronicles.", 50);
        }
        if(page===6){
        talking("All Rules and boring stuff are in\nthe code. Why? Becuz I'm Lazy.", 40);
        }
        if(page===7){
        talking("Anyway, there's an entry template,\nso just fill that out and start coding!\nGood Luck!", 40);
        }
    }
    clicked = false;
    popMatrix();
};
mouseClicked = function(){
    clicked = true;
};
