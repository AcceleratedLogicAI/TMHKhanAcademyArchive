/** Hey everyone! I've decided to do a game collab with everyone who is interested! It's open to all KA'ers who would like to participate.
 * 
 * The game that we are going to be making is Poptropica! (Pretty sure most, if not everyone knows that game).
 * 
 * What I really need help with in this game is the graphics. Poptropica is literally 75% graphics.
 * 
 * So yeah whoever is interested, tell me in the chat thread below and I'll add ya to the collab member list, then we'll get started and I'll tell everyone their jobs =)
 * 
 * Please note, though, that in order to be able to participate, you *must* have permission to go to the poptropica website for references. It's really important that you may do that.
 * 
 * Btw that there on the right will most likely be the only graphics that I draw, cause I'll be doing most of the game engine work, although if anyone here feels like making it better, go for it!
 * 
 * PS: I didn't perfect the buttons nor the title.
 * 
 * PSS: After finishing the game, all credits will be included in the code of the game, as well as in the game itself.
 * 
 * PSSS: Hopefully a good amount of people participate cause this is a really big project.
 * 
 * PSSSS: There is a strict deadline for this project, and that is exactly one month. After that I'll go inactive so yeah. Let's try to finish it by March.
 * 
 * PSSSSS: We will be making the 24 carrot island game cause I feel it's the easiest :P
**/

//Yeah this is just a graphic.
println("This is not a game!!\nThis is just the teaser. Sub below for the full game :)");

var title = function(x, y, r, s, c1, c2) {
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    stroke(c2);
    strokeWeight(3);
    
    // P
    pushMatrix();
    translate(-252,0);
    fill(c1);
    beginShape();
    vertex(-40,-36);
    vertex(-19,58);
    vertex(14,51);
    vertex(5,16);
    bezierVertex(55,9,64,-75,-40,-36);
    endShape();
    fill(76, 148, 206);
    beginShape();
    vertex(-2,-21);
    vertex(2,-4);
    bezierVertex(11,-9,14,-22,-2,-21);
    endShape();
    popMatrix();
    
    // o
    pushMatrix();
    translate(-195,16);
    fill(c1);
    beginShape();
    vertex(0,-32);
    bezierVertex(-45,-32,-45,32,0,32);
    bezierVertex(45,32,45,-32,0,-32);
    endShape();
    fill(76, 148, 206);
    beginShape();
    vertex(0,-6);
    bezierVertex(-9,-5,-9,5,0,6);
    bezierVertex(9,5,9,-5,0,-6);
    endShape();
    popMatrix();
    
    // p
    pushMatrix();
    translate(-135,0);
    fill(c1);
    beginShape();
    vertex(-32,-28);
    vertex(-30,57);
    vertex(-1,57);
    vertex(-2,33);
    bezierVertex(49,47,49,-48,-4,-25);
    vertex(-4,-29);
    vertex(-32,-28);
    endShape();
    fill(76, 148, 206);
    beginShape();
    vertex(-3,-5);
    vertex(-2,11);
    bezierVertex(11,10,12,-4,-3,-5);
    endShape();
    popMatrix();
    
    // t
    pushMatrix();
    translate(-83,-28);
    fill(c1);
    beginShape();
    vertex(-16,-41);
    vertex(-15,-11);
    vertex(-27,-11);
    vertex(-26,11);
    vertex(-15,11);
    vertex(-15,53);
    vertex(16,53);
    vertex(16,11);
    vertex(29,11);
    vertex(29,-12);
    vertex(15,-12);
    vertex(15,-42);
    vertex(-16,-41);
    endShape();
    popMatrix();
    
    // r
    pushMatrix();
    translate(-31,0);
    beginShape();
    vertex(0,-4);
    bezierVertex(10,-4,7,2,6,8);
    vertex(31,8);
    bezierVertex(39,-4,36,-35,0,-21);
    vertex(0,-26);
    vertex(-30,-24);
    vertex(-28,39);
    vertex(2,38);
    vertex(0,-4);
    endShape();
    popMatrix();
    
    // o
    pushMatrix();
    translate(33,8);
    beginShape();
    vertex(0,-32);
    bezierVertex(-45,-32,-45,32,0,32);
    bezierVertex(45,32,45,-32,0,-32);
    endShape();
    fill(76, 148, 206);
    beginShape();
    vertex(0,-6);
    bezierVertex(-9,-5,-9,5,0,6);
    bezierVertex(9,5,9,-5,0,-6);
    endShape();
    popMatrix();
    
    // p
    pushMatrix();
    translate(94,-10);
    fill(c1);
    beginShape();
    vertex(-32,-28);
    vertex(-32,57);
    vertex(-2,57);
    vertex(-3,33);
    bezierVertex(49,47,49,-48,-4,-25);
    vertex(-4,-29);
    vertex(-32,-28);
    endShape();
    fill(76, 148, 206);
    beginShape();
    vertex(-3,-6);
    vertex(-2,10);
    bezierVertex(11,10,12,-4,-3,-6);
    endShape();
    popMatrix();
    
    // i
    pushMatrix();
    translate(146,0);
    fill(c1);
    beginShape();
    vertex(-14,-30);
    vertex(-15,28);
    vertex(12,29);
    vertex(18,-22);
    vertex(-14,-30);
    endShape();
    beginShape();
    vertex(9,-70);
    bezierVertex(-15,-70,-15,-35,9,-35);
    bezierVertex(35,-35,35,-70,9,-70);
    endShape();
    popMatrix();
    
    // c
    pushMatrix();
    translate(199,11);
    beginShape();
    vertex(13,-1);
    vertex(28,-20);
    bezierVertex(-35,-75,-72,45,18,33);
    vertex(14,7);
    bezierVertex(-16,12,-9,-17,13,-1);
    endShape();
    popMatrix();
    
    // a
    pushMatrix();
    translate(252,21);
    beginShape();
    vertex(9,-28);
    vertex(10,-32);
    vertex(37,-27);
    vertex(27,38);
    vertex(0,32);
    vertex(1,30);
    bezierVertex(-54,34,-47,-47,9,-28);
    endShape();
    fill(76, 148, 206);
    beginShape();
    vertex(5,-6);
    vertex(3,10);
    bezierVertex(-12,9,-12,-8,5,-6);
    endShape();
    popMatrix();
    
    popMatrix();
};
background(0, 0);
for (var e = 0; e < 3; e ++) {
    for (var i = 0; i < 360; i += 45) {
        title(300+cos(i)*3, e*5+90+sin(i)*3, 0, 0.9, color(5, 82, 150), color(5, 82, 150));
    }
}
for (var i = 0; i < 10; i ++) {
    title(300, 90+i, 0, 0.9, color(76, 148, 206), color(76, 148, 206));
}
title(300, 90, 0, 0.9, color(255, 255, 255), color(123,185,229));
var t = get(0,0,600,175);

background(59, 171, 243);
textAlign(CENTER,CENTER);
strokeWeight(1);
for (var i = 0; i <= height; i ++) {
    stroke(lerpColor(color(59, 171, 243), color(100, 200, 255), i/height));
    line(0, i, width, i);
}

noStroke();
fill(34,142,241);
ellipse(width/2, height, 1800, 275);
var tree = function(x, y, r, s) {
    
    /**
     * Personally I think this is the coolest plant I made so far
    **/
    
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    fill(34,142,241);
    noStroke();
    beginShape();
    vertex(-8,0);
    vertex(8,0);
    bezierVertex(13,-50,3,-100,8,-130);
    vertex(-8,-130);
    bezierVertex(-13,-80,-3,-30,-8,0);
    endShape();
    var leaf = function(x, y, r, s1, s2) {
        pushMatrix();
        translate(x,y);
        rotate(r);
        scale(s1, s2);
        beginShape();
        vertex(0,0);
        bezierVertex(10,-30,50,-30,70,0);
        vertex(60,0);
        vertex(55,-7);
        vertex(55,0);
        vertex(45,0);
        vertex(40,-7);
        vertex(40,0);
        vertex(30,0);
        vertex(25,-7);
        vertex(25,0);
        vertex(15,0);
        endShape();
        popMatrix();
    };
    leaf(-10,-130,20,1.3,1.3);
    leaf(0,-130,-40,1.3,1.3);
    leaf(0,-130,-40,-1.3,1.3);
    leaf(0,-130,20,-1.3,1.3);
    popMatrix();
};
var shrub1 = function(x, y, r, s) {
    
    /**
     * Why are you even here?
    **/
    
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    fill(34,142,241);
    noStroke();
    for (var i = 0; i < 5; i ++) {
        pushMatrix();
        rotate(-i*35-20);
        beginShape();
        vertex(0,0);
        bezierVertex(30,5,40,15,50,0);
        bezierVertex(40,-15,30,-5,0,0);
        endShape();
        popMatrix();
    }
    popMatrix();
};
var shrub2 = function(x, y, r, s) {
    
    /**
     * This was the hardest shrub to make
    **/
    
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s-0.1, s+0.1);
    fill(34,142,241);
    noStroke();
    var stem = function(x, y, r, s1, s2) {
        pushMatrix();
        translate(x,y);
        rotate(r);
        scale(s1, s2);
        beginShape();
        vertex(5,0);
        bezierVertex(5,-40,3,-50,0,-50);
        bezierVertex(-3,-50,-5,-40,-5,0);
        endShape();
        popMatrix();
    };
    var stem2 = function(x, y, s1, s2) {
        stem(x, y, 50, s1, s2);
        stem(x, y, -50, s1, s2);
    };
    stem(0,0,0,0.6,0.97);
    stem2(0,0,0.45,0.66);
    stem2(0,-8,0.43,0.57);
    stem2(0,-16,0.4,0.48);
    stem2(0,-24,0.35,0.39);
    stem2(0,-32,0.3,0.3);
    stem2(0,-40,0.25,0.22);
    stem2(0,-47,0.2,0.13);
    popMatrix();
};
var shrub3 = function(x, y, r, s) {
    
    /**
     * Go away
    **/
    
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    fill(34,142,241);
    noStroke();
    triangle(-20,0,20,0,0,-45);
    beginShape(); {
    vertex(0,0);
    bezierVertex(0,-3,30,-7,45,0);
    bezierVertex(30,-20,0,-20,0,0);
    } endShape();
    beginShape(); {
    vertex(0,0);
    bezierVertex(0,-10,35,-23,40,-18);
    bezierVertex(30,-30,0,-30,0,0);
    } endShape();
    beginShape(); {
    vertex(0,0);
    bezierVertex(0,-20,35,-39,33,-30);
    bezierVertex(30,-40,0,-45,0,0);
    } endShape();
    beginShape(); {
    vertex(0,0);
    bezierVertex(0,-35,25,-45,28,-43);
    bezierVertex(20,-50,0,-50,0,-20);
    } endShape();
    beginShape(); {
    vertex(-10,0);
    bezierVertex(0,-55,5,-60,18,-53);
    bezierVertex(20,-50,0,-50,0,-20);
    } endShape();
    pushMatrix();
    scale(-1,1);
    beginShape(); {
    vertex(0,0);
    bezierVertex(0,-3,30,-7,45,0);
    bezierVertex(30,-20,0,-20,0,0);
    } endShape();
    beginShape(); {
    vertex(0,0);
    bezierVertex(0,-10,35,-23,40,-18);
    bezierVertex(30,-30,0,-30,0,0);
    } endShape();
    beginShape(); {
    vertex(0,0);
    bezierVertex(0,-20,35,-39,33,-30);
    bezierVertex(30,-40,0,-45,0,0);
    } endShape();
    beginShape(); {
    vertex(0,0);
    bezierVertex(0,-35,25,-45,28,-43);
    bezierVertex(20,-50,0,-50,0,-20);
    } endShape();
    beginShape(); {
    vertex(-10,0);
    bezierVertex(0,-55,5,-60,18,-53);
    bezierVertex(20,-50,0,-50,0,-20);
    } endShape();
    popMatrix();
    popMatrix();
};
var shrub4 = function(x, y, r, s) {
    
    /**
     * Shrub #4
    **/
    
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    fill(34,142,241);
    noStroke();
    beginShape();
    vertex(-5,0);
    bezierVertex(0,-11,-9,-31,-20,-30);
    bezierVertex(-10,-23,-13,-10,-10,0);
    endShape();
    beginShape();
    vertex(5,0);
    bezierVertex(0,-11,9,-22,25,-20);
    bezierVertex(10,-12,13,-10,10,0);
    endShape();
    beginShape();
    vertex(5,0);
    bezierVertex(0,8,9,-18,30,-10);
    bezierVertex(10,-2,13,-2,10,0);
    endShape();
    popMatrix();
};
var shrub5 = function(x, y, r, s) {
    
    /**
     * Ik, that's a lot of shrubs lol
    **/
    
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s, abs(s));
    noFill();
    stroke(34,142,241);
    strokeWeight(3);
    bezier(0,0,-76,-122,45,-137,40,-87);
    bezier(40,-87,37,-59,5,-71,20,-87);
    noStroke();
    fill(34,142,241);
    ellipse(20,-87,6,6);
    popMatrix();
};
{//boo
tree(300,365,0, 0.9);
tree(475,375,15, 0.8);
tree(125,375,-15, 0.8);
shrub1(252,375,0,1);
shrub1(420,375,0,1);
shrub2(174,365,10,1.1);
shrub2(528,370,-10,1.1);
shrub2(28,375,0,1.1);
shrub3(95,375,-10,1);
shrub3(340,375,10,0.8);
shrub3(570,375,10,0.9);
shrub4(300,365,0,1);
shrub4(478,375,0,1);
shrub5(95,365,0,-0.6);
shrub5(322,365,0,0.6);
shrub5(545,365,0,0.6);
}//plants

image(t,0,0);

var button = function(x, y, txt) {
    
    /**
     * It's pretty sad that when you put your cursor over the button, it doesn't change to the hand cursor... but this is just a graphic so oh well.
    **/
    
    pushMatrix();
    translate(x,y);
    scale(1);
    
    fill(34, 132, 222);
    noStroke();
    ellipse(0,0,147,147);
    
    fill(21, 137, 240);
    stroke(66, 167, 255);
    strokeWeight(2);
    ellipse(0,0,140,140);
    
    fill(42, 150, 241);
    noStroke();
    beginShape();
    vertex(70,0);
    bezierVertex(63,92,-63,92,-70,0);
    bezierVertex(-40,65,40,65,70,0);
    endShape();
    
    fill(240, 255, 255);
    textSize(20);
    textFont(createFont("Comic Sans MS Bold"));
    text(txt,0,0);
    
    popMatrix();
};
button(175,300,"NEW\nPLAYER");
button(425,300,"RETURNING\nPLAYER");

//tbh these buttons are pretty annoying cause they're hiding a lot of my hard work... (I mean the plants lol)
