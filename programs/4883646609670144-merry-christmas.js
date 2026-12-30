/**
 * Fun Fact! Did you know that snow in Israel is very rare. ...Jesus was indeed born on Christmas, the weather could have been cold and wet but probably not snowy.
 * 
 * 
 * Make sure to sub to me! https://www.khanacademy.org/computer-programming/sub-to-timothy-kostenko-productions/5696993988919296
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 */
 var code=function(){
//what the current scene is
var scene = 0;
var words = " imothy Kostenko Productions";
//used for timing
var time = 0;

//just for testing purposes


//logo
var logo = function() {
background(0);
    fill(255, 255, 255);
    
    pushMatrix();
    translate(min(frameCount*10-500, 0), 0);
    quad(101,70,102,58,69,76,73,79);
    popMatrix();
    
    pushMatrix();
    translate(max(-frameCount*10+500, 0), 0);
    quad(131,78,135,69,102,58,111,69);
    popMatrix();
    
    pushMatrix();
    translate(0, min(frameCount*10-500, 0));
    quad(107,137,111,69,103,58,97,72);
    popMatrix();
    
    
    textSize(27);
    var x = 133;
    for(var i = 0; i < words.length; i++){
        if(frameCount < 50){fill(0, 0, 0);}
        else{fill(127+constrain(127*(i/4-(frameCount-90)/16), 0, 127));}
        
        text(words[i], x, 120);
        x+=textWidth(words[i]);

        text("          Presents...",140,334);
    }

};

//scene 1
var scene1 = function() {
draw= function() {
    background(49, 2, 143);
noStroke();    
//city
fill(64, 4, 184);
rect(0,319,504,181);
rect(289,304,45,59);
rect(16,273,35,69);
rect(162,229,35,92);
rect(447,286,45,59);
rect(345,287,35,69);
rect(73,260,45,59);
rect(123,292,35,69);
rect(200,276,69,69);
rect(391,243,35,83);
rect(391,236,6,83);
rect(401,236,6,83);
rect(411,236,6,83);
rect(421,236,6,83);
//hill
fill(0, 0, 0);
arc(250,601,701,343,-178,0);
//house
rect(204,376,4,54);
rect(287,376,4,54);
fill(255, 255, 0);
rect(210,379,77,52);
triangle(287,379,248,359,209,379);
fill(0, 0, 0);
rotate(-67);
rect(-236,367,4,55);
resetMatrix();
rotate(67);
rect(425,-89,4,61);
resetMatrix();
rotate(-36);
rect(1,460,2,29,10);
resetMatrix();
rotate(36);
rect(399,167,2,29,10);
resetMatrix();
//Jesus In Crib
rotate(-36);
rect(-45,492,2,29,10);
resetMatrix();
rotate(36);
rect(457,191,2,29,10);
resetMatrix();
rotate(-36);
rect(-56,483,2,29,10);
resetMatrix();
rotate(36);
rect(446,196,2,29,10);
resetMatrix();
ellipse(243,417,6,6);
rect(248,416,2,2,10);
rect(251,416,2,2,10);
rect(238,418,22,6,10);
//mary
//body
rect(271,410,7,23,10);
//legs
rotate(19);
rect(393,310,4,23,10);
resetMatrix();
//buttom
rotate(41);
ellipse(486,138,12,8);
resetMatrix();
//breast
ellipse(273,416,9,10);
//nose
rect(274,407,1,1,10);
//legs
rect(272,429,10,10);
//head
ellipse(274,408,6,9);
//hair
rect(273,404,6,11,32);
rect(275,407,4,7,32);
//hands
rotate(-14);
rect(154,466,9,3,32);
rect(154,469,9,3,32);
ellipse(154,467,3,3);
ellipse(154,470,3,3);
resetMatrix();
//joseph
//head
ellipse(230,407,6,9);
//hair
rect(231,408,3,4,10);
rect(226,403,2,7,32);
rect(227,402,5,3,32);
//neck
rotate(10);
rect(294,365,7,3,10);
resetMatrix();
//body
rect(225,412,8,23,10);
//buttom
rotate(11);
rect(299,363,8,15,10);
resetMatrix();
//legs that are gathered up
ellipse(232,424,10,15);
rotate(17);
rect(336,343,8,7);
resetMatrix();
rotate(-13);
rect(129,467,8,7);
resetMatrix();
//hands
rotate(-14);
rect(122,461,9,3,32);
resetMatrix();
//Sheperd & sheep
//stick
rect(112,399,2,50);
//body
rect(96,415,10,21,10);
quad(108,441,93,444,97,431,106,433);
rect(102,440,3,10);
rotate(13);
rect(191,409,3,10);
resetMatrix();
rect(95,430,12,3);
//head
ellipse(102,411,8,12);
//hand
rect(103,421,9,5);
//the hat on his head.
rotate(12);
rect(179,378,4,8);
rect(179,374,8,4);
//nose
rect(189,379,1,3,10);
resetMatrix();
//sheep
ellipse(146,428,18,10);
rect(140,430,2,10);
rect(144,430,2,10);
rect(150,430,2,10);
rect(147,430,2,10);
ellipse(138,428,4,4);
ellipse(151,424,9,11);
ellipse(148,420,5,3);
ellipse(154,420,5,3);
//the king/wisemen, (i don't remember) on the camel!
//camel/
ellipse(382,411,53,32);
rect(372,409,21,22);
//legs
rect(365,418,4,22);
rotate(13);
rect(447,328,4,28);
resetMatrix();
rect(397,418,4,31);
rotate(-13);
rect(294,500,4,29);
resetMatrix();
//neck
stroke(0, 0, 0);
strokeWeight(6);
noFill();
arc(364,394,44,40,74,161);
noStroke();
//head
fill(0, 0, 0);
ellipse(339,395,14,9);
ellipse(342,391,4,8);
ellipse(339,391,4,8);
rect(332,396,8,2);
//saddle
rect(389,386,4,13,10);
stroke(0, 0, 0);
strokeWeight(1);
noFill();
arc(345,377,61,40,36,108);
arc(345,373,70,40,36,108);
noStroke();
//king/wisemen, i don't remember
fill(0, 0, 0);
ellipse(381,379,9,9);
ellipse(380,391,19,17);
ellipse(374,396,19,17);
rect(381,379,5,9,10);
rect(376,374,10,5,10);
rect(379,372,3,5,10);
//star Of Jesus
fill(55, 3, 158);
ellipse(272,78,256,256);
fill(66, 4, 191);
ellipse(272,78,235,235);
fill(69, 6, 204);
ellipse(272,78,200,200);
fill(74, 4, 224);
ellipse(272,78,170,170);
fill(80, 7, 237);
ellipse(272,78,140,140);
fill(138, 84, 255);
ellipse(272,78,110,110);
   fill(255, 255, 0);
   triangle(288,76,261,77,276,47);
   triangle(288,76,261,76,276,113);
   triangle(264,72,267,86,236,80);
   triangle(286,72,287,86,311,80);
   
   triangle(292,62,286,74,276,66);
   triangle(254,62,262,75,271,66);
   triangle(292,96,286,78,276,89);
   triangle(254,99,286,86,271,75);
//stars
fill(255, 255, 255);
if(frameCount%32 < 31.0){
    fill(255, 255, 0);
ellipse(10,10,3,3);
ellipse(111,36,3,3);
ellipse(56,93,3,3);
ellipse(328,24,3,3);
ellipse(225,133,3,3);
ellipse(441,137,3,3);
ellipse(422,81,3,3);
ellipse(142,200,3,3);
ellipse(155,109,3,3);
ellipse(371,154,3,3);
ellipse(285,198,3,3);
ellipse(51,180,3,3);
ellipse(194,59,3,3);
ellipse(317,50,3,3);
ellipse(104,127,3,3);
ellipse(378,105,3,3);
ellipse(434,50,3,3);
ellipse(330,116,3,3);

}
//Words
textSize(44);
textFont(createFont("Blackadder ITC"));
fill(255, 255, 255);
text("Merry Christmas!",108,551);
};


};

//scene 2



//duration between each scene
//this would be one less than the number of scenes
var sceneTimes = [225, 240];

draw = function() {
    
    //change to the next scene after duration
    if(time++ > sceneTimes[scene]) {
        //move to the next scene
        scene = constrain(scene + 1, 0, sceneTimes.length);
        time = 0;
    }
    
    //run the appropriate scene
    switch(scene) {
        case 0:
            logo();
            break;
        case 1:
            scene1();
            break;

    }
};
};
code();
