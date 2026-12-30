/**
HARRY AND RESE
BY ISAAC EMERALD AND LIGHT RUNNER

PLEASE READ:
Isaac and I started this game a few months ago and got it to be around 80% done in only a few days. We worked really hard at it and were super excited to see it be released. 

The original intent for the game was to have a full on storyline and plot where the various backgrounds would tie into the game and the characters became one at the end forming into a Reese's Peanut Butter Cup. The reason the characters are named "Harry" and "Rese" is because the creator of Reese's is "Harry Reese".

However, there were complications and I had to travel so we both lost some key motivation to finish the full game. 

But! This is something we still are super proud of and worked on a ton and can't wait to see how you guys enjoy it. Let me and him know how you like it in the tips/thanks!


Like my programs? Subscribe to me here:
https://www.khanacademy.org/computer-programming/lg-lr-collaboration/4608111871148032

**/

var scene = "menu";
var level = 0;
var bg = "";

//return get(0, 0, 600, 600);
var images = {
    'chocolate': function(){
        noStroke();
        fill(115, 54, 22);
        rect(10,10,200,300,5);
        fill(84, 37, 5);
        rect(110,10,10,300);
        rect(110,10,100,300,5);
        fill(51, 28, 18);
        rect(25,25,50,80);
        rect(85,25,50,80);
        rect(145,25,50,80);
        rect(25,120,50,80);
        rect(85,120,50,80);
        rect(145,120,50,80);
        rect(25,215,50,80);
        rect(85,215,50,80);
        rect(145,215,50,80);
        
        fill(145, 71, 36);
        rect(23,20,50,80);
        rect(83,20,50,80);
        rect(143,20,50,80);
        rect(23,115,50,80);
        rect(83,115,50,80);
        rect(143,115,50,80);
        rect(23,210,50,80);
        rect(83,210,50,80);
        rect(143,210,50,80);
        
        return get(0, 0, 600, 600);
    },
    'peanut': function(){
        noStroke();
        fill(241, 176, 81);
        beginShape();
        vertex(170,242);
        bezierVertex(146,241,92,243,53,242);
        bezierVertex(94,292,71,292,170,242);
        endShape();
        beginShape();
        vertex(170,242);
        bezierVertex(146,241,92,243,53,242);
        bezierVertex(152,292,132,292,170,242);
        endShape();
        rect(87,230,50,50);
        rect(53,140,117,50);
        
        fill(209, 144, 52);
        beginShape();
        vertex(150,243);
        bezierVertex(121,240,92,240,65,240);
        bezierVertex(69,290,164,283,158,238);
        endShape();
        
        fill(209, 131, 52);
        beginShape();
        vertex(150,243);
        bezierVertex(123,240,92,240,65,240);
        bezierVertex(72,290,140,266,150,239);
        endShape();
        
        fill(241, 176, 81);
        beginShape();
        vertex(106,143);
        bezierVertex(93,147,74,151,53,141);
        bezierVertex(64,105,64,97,106,143);
        endShape();
        beginShape();
        vertex(169,141);
        bezierVertex(93,147,75,151,54,141);
        bezierVertex(162,100,153,101,170,140);
        endShape();
        rect(68,111,79,50);
        
        fill(209, 144, 52);
        beginShape();
        vertex(154,169);
        bezierVertex(139,173,108,171,62,169);
        bezierVertex(44,110,187,115,154,169);
        endShape();
        
        fill(209, 131, 52);
        beginShape();
        vertex(154,169);
        bezierVertex(139,173,108,171,62,169);
        bezierVertex(44,110,127,119,154,169);
        endShape();
        fill(232, 164, 69);
        rect(53,165,117,77);
        fill(222, 150, 56);
        rect(53,165,87,77);
        fill(219, 142, 41);
        rect(53,165,27,77);
        
        fill(112, 16, 16);
        rect(53,89,117,35,10);
        fill(158, 29, 29);
        rect(53,89,87,35,10);
        rect(65,89,77,35);
        fill(186, 60, 60);
        rect(53,89,27,35,10);
        rect(65,89,15,35);
    
        return get(0, 0, 600, 600);
    },
    'pblock': function(){
        
    noStroke();
    fill(241, 176, 81);
    rect(100,100,100,100);
    fill(251,190,94);
        beginShape();
        vertex(160,176);
        bezierVertex(95,109,101,203,128,183);
        bezierVertex(128,203,179,200,160,176);
        endShape();
        beginShape();
        vertex(130,112);
        bezierVertex(94,102,106,138,117,156);
        bezierVertex(186,113,158,88,130,112);
        endShape();
        beginShape();
        vertex(149,124);
        bezierVertex(155,231,239,149,176,139);
        bezierVertex(229,108,158,88,149,124);
        endShape();
        beginShape();
        vertex(129,180);
        bezierVertex(144,219,166,186,157,179);
        bezierVertex(206,226,189,132,129,180);
        endShape();
    
    fill(227, 142, 57);
        beginShape();
        vertex(120,146);
        bezierVertex(167,149,149,225,126,180);
        bezierVertex(97,167,100,146,120,146);
        endShape();
        beginShape();
        vertex(120,146);
        bezierVertex(202,122,136,79,141,123);
        bezierVertex(110,105,100,151,120,159);
        endShape();
        beginShape();
        vertex(156,125);
        bezierVertex(165,84,206,136,175,136);
        bezierVertex(229,163,153,201,156,125);
        endShape();
        beginShape();
        vertex(169,165);
        bezierVertex(182,61,70,162,146,174);
        bezierVertex(140,201,201,184,169,165);
        endShape();
        return get(0, 0, 600, 600);
    },
    'cblock': function(){
        
        noStroke();
        fill(84, 37, 5);
        rect(100,100,100,100);
        fill(115, 54, 22);
        rect(100,159,100,40);
        fill(84, 37, 5);
        ellipse(111,169,20,20);
        ellipse(138,163,15,15);
        ellipse(160,179,10,10);
        ellipse(188,164,24,25);
        bezier(102, 140, 93, 207, 138, 178, 119, 136); 
        bezier(132, 137, 116, 188, 162, 175, 143, 140); 
        bezier(152, 139, 148, 221, 180, 176, 164, 139); 
        bezier(177, 132, 165, 195, 213, 174, 197, 136); 
        beginShape();
        vertex(102,140);
        bezierVertex(98,96,183,150,199,136);
        bezierVertex(204,166,113,157,102,140);
        endShape();
        
        fill(115, 54, 22);
        bezier(121, 197, 121, 119, 133, 154, 128, 195); 
        bezier(143, 198, 146, 122, 156, 151, 151, 199); 
        bezier(166, 197, 164, 136, 183, 138, 174, 197);
        
        return get(0, 0, 600, 600);
    },
    'portal': function(){
        noStroke();
        fill(84, 37, 5);
        ellipse(200,200,100,100);
        fill(107, 50, 12);
        ellipse(203,200,94,100);
        noFill();
        stroke(186, 109, 15);
        strokeWeight(7);
        arc(208,204,78,72,30,230);
        arc(194,204,70,58,257,297);
        arc(204,204,27,58,302,346);
        arc(196,194,43,26,0,81);
        arc(200,187,21,48,102,148);
        stroke(241, 176, 81);
        strokeWeight(7);
        arc(211,201,78,72,30,230);
        arc(197,201,70,58,257,297);
        arc(207,201,27,58,302,346);
        arc(199,197,43,26,0,81);
        arc(203,186,21,48,102,148);
        noStroke();
        
        return get(0, 0, 600, 600);
    },
    'bgkitchen': function(){
        
        background(255, 255, 255);
        
        noStroke();
        fill(240, 240, 232);
        arc(600,600,1200,1200,180,270);
        
        fill(189, 101, 61);
        rect(0,440,600,150);
        
        //fridge
        fill(179, 179, 179);
        rect(190,150,200,300);
        fill(168, 168, 168);
        rect(195,155,80,100);
        rect(195,262,80,100);
        rect(305,345,80,100);
        fill(99, 99, 99);
        rect(195,258,190,1);
        rect(305,155,80,100);
        fill(140, 140, 140);
        rect(288,155,3,100);
        rect(288,265,3,100);
        fill(117, 117, 117);
        rect(280,165,5,80,20);
        rect(295,165,5,80,20);
        rect(280,265,5,80,20);
        rect(295,265,5,80,20);
        ellipse(320,270,4,4);
        ellipse(330,270,4,4);
        ellipse(340,270,4,4);
        rect(348,268,30,3,5);
        fill(166, 166, 166);
        ellipse(345,310,60,60);
        noFill();
        stroke(117, 117, 117);
        strokeWeight(2);
        rect(315,278,60,60,5);
        noStroke();
        fill(117, 117, 117);
        rect(333,292,25,3,5);
        fill(110, 110, 110,50);
        triangle(390,150,390,495,750,495);
        
        //stove
        fill(0,0,0);
        rect(90,325,100,10,10);
        
        //stove vent
        fill(110, 110, 110,50);
        rect(150,180,140,25);
        rect(190,0,70,180);
        
        fill(117, 83, 42);
        rect(90,150,140,25);
        fill(107, 74, 33);
        rect(150,150,80,25);
        fill(97, 66, 29);
        rect(170,150,60,25);
        fill(230, 220, 177);
        rect(125,0,70,150);
        fill(222, 210, 160);
        rect(145,0,50,150);
        fill(209, 199, 155);
        rect(165,0,30,150);
        
        //can holder
        fill(110, 110, 110,50);
        rect(100,255,90,8);
        fill(212, 188, 163);
        rect(95,250,90,8);
        
        //cans
        fill(217, 70, 7);
        rect(100,235,10,15);
        rect(115,235,10,15);
        rect(130,235,10,15);
        fill(255,255,255);
        rect(101,238,8,3);
        rect(116,238,8,3);
        rect(131,238,8,3);
        fill(156, 114, 80);
        rect(99,233,12,2);
        rect(114,233,12,2);
        rect(129,233,12,2);
        fill(130, 92, 62);
        rect(149,233,12,2);
        rect(164,233,12,2);
        fill(129, 166, 116);
        rect(150,235,10,15);
        fill(145, 74, 43);
        rect(165,235,10,15);
        noFill();
        stroke(28, 28, 28);
        strokeWeight(1);
        arc(155,233,4,4,180,360);
        arc(170,233,4,4,180,360);
        noStroke();
        
        //orange counter
        fill(189, 101, 61);
        rect(0,450,600,150);
        fill(64, 64, 64,50);
        rect(0,495,340,20);
        triangle(318,328,375,495,120,495);
        fill(84, 56, 29);
        rect(0,345,300,150);
        fill(222, 120, 17);
        rect(0,350,300,150);
        fill(255, 186, 122);
        rect(150,350,75,150);
        fill(128, 70, 17);
        rect(150,380,75,5);
        rect(150,430,75,5);
        fill(255, 207, 158,100);
        arc(0,500,553,300,270,360);
        fill(255, 200, 61);
        rect(0,330,320,15);
        
        //shelves
        fill(64, 64, 64,50);
        rect(405,330,200,150);
        fill(255, 197, 125);
        rect(400,315,320,15);
        fill(84, 56, 29);
        rect(400,325,200,150);
        fill(222, 120, 17);
        rect(400,330,70,145);
        rect(475,330,70,145);
        rect(550,330,70,145);
        fill(255, 207, 158,100);
        arc(400,475,650,290,270,360);
        
        //coffee maker
        fill(64, 64, 64,50);
        rect(430,260,50,55);
        fill(97, 66, 46);
        rect(420,285,50,30);
        fill(133, 102, 82);
        rect(420,287,3,26);
        
        fill(242, 230, 206);
        rect(420,255,50,30);
        
        fill(133, 102, 82);
        rect(435,255,2,30);
        
        //pots
        fill(194, 75, 93);
        arc(115,302,34,10,0,180);
        fill(224, 107, 123);
        rect(100,301,30,20);
        arc(115,321,30,10,0,180);
        fill(194, 75, 93);
        arc(115,302,30,10,180,360);
        rect(114,295,2,2);
        fill(194, 75, 93,100);
        arc(115,311,30,32,-67,111);
        
        fill(91, 110, 48);
        rect(140,295,30,20,10);
        fill(104, 128, 68);
        rect(140,301,30,20);
        arc(155,321,30,10,0,180);
        fill(91, 110, 48);
        rect(138,300,34,2);
        fill(66, 82, 29,100);
        arc(155,311,30,35,-67,111);
        
        //lights
        fill(110, 110, 110,50);
        rect(530,0,2,115);
        triangle(531,113,546,125,516,125);
        triangle(531,5,536,0,526,0);
        quad(516,125,546,125,541,135,521,135);
        
        fill(97, 66, 46);
        rect(500,0,2,100);
        triangle(501,97,516,110,486,110);
        triangle(501,5,506,0,496,0);
        quad(486,110,516,110,511,120,491,120);
        
        //mini shelf
        fill(110, 110, 110,50);
        rect(410,223,120,8);
        fill(212, 188, 163);
        rect(405,220,120,8);
        
        stroke(0, 0, 0, 10);
        strokeWeight(10);
        noFill();
        pushMatrix();
        translate(300, 300);
        rectMode(CENTER);
        for(var i = 0; i < 10; i++){
            rect(0, 0, 600 - i * 3, 600 - i * 3);
        }
        rectMode(0);
        popMatrix();
        
        fill(255, 255, 255, 50);
        rect(0,0, 600, 600);
        filter(BLUR, 2);
        
        return get(0, 0, 600, 600);
    },
    'bgstore': function(){
        
        background(255, 255, 255);
        noStroke();
        //ceiling
        fill(232, 215, 188);
        rect(0,0,600,600);
        fill(227, 203, 168);
        rect(0,0,600,20);
        rect(0,60,600,20);
        rect(0,120,600,20);
        rect(0,170,600,15);
        rect(0,210,600,10);
        rect(0,240,600,10);
        
        //floor
        fill(107, 46, 27);
        rect(0,400,600,200);
        fill(102, 41, 22);
        rect(0,560,600,40);
        rect(0,520,600,25);
        rect(0,495,600,15);
        rect(0,480,600,10);
        rect(0,470,600,5);
        
        //back wall
        fill(245, 230, 210);
        rect(0,250,600,150);
        fill(235, 216, 191);
        rect(0,265,600,3);
        rect(0,305,600,3);
        rect(0,345,600,3);
        rect(0,385,600,3);
        //tiles
        for (var i = 0; i < 600; i += 40) {
        rect(i,250,3,150);
        }
        
        //vending machine
        fill(82, 34, 27);
        rect(220,320,60,90);
        fill(171, 209, 222);
        rect(225,325,50,70);
        fill(82, 34, 27);
        rect(225,345,50,2);
        rect(225,365,50,2);
        rect(225,385,50,2);
        
        //cans in the machine
        fill(163, 53, 39);
        rect(227,330,7,15);
        rect(237,330,7,15);
        rect(227,358,7,7);
        rect(237,355,7,10);
        fill(39, 161, 57);
        rect(227,370,7,15);
        rect(237,368,7,17);
        fill(255, 156, 36);
        rect(254,330,5,15);
        rect(261,330,5,15);
        rect(268,330,5,15);
        fill(151, 39, 161);
        rect(254,350,10,15);
        rect(267,350,5,15);
        fill(39, 161, 155);
        rect(254,370,7,15);
        fill(255, 249, 127);
        rect(266,375,6,10);
        //glass doors
        fill(255, 255, 255,120);
        rect(225,325,23,70);
        rect(252,325,23,70);
        fill(69, 11, 11,120);
        rect(252,325,5,70);
        
        fill(82, 34, 27);
        rect(248,325,4,70);
        
        //back wall shade
        fill(92, 28, 0,50);
        triangle(185,250,185,400,400,400);
        
        //shelves
        fill(255, 255, 255);
        quad(0,150,0,580,185,435,185,250);
        quad(600,150,600,580,415,435,415,250);
        
        fill(37, 22, 61);
        quad(20,440,20,525,185,415,185,375);
        quad(20,325,20,420,185,362,185,315);
        quad(20,175,20,290,185,305,185,260);
        quad(580,440,580,525,415,415,415,375);
        quad(580,325,580,420,415,362,415,315);
        quad(580,175,580,290,415,305,415,260);
        
        fill(22, 11, 41);
        quad(20,441,20,460,185,385,185,375);
        quad(20,320,20,340,185,330,185,315);
        quad(20,175,20,195,185,270,185,260);
        quad(580,441,580,460,415,385,415,375);
        quad(580,320,580,340,415,330,415,315);
        quad(580,175,580,195,415,270,415,260);
        
        stroke(184, 184, 184);
        strokeWeight(5);
        line(20,290,190,305);
        line(20,422,190,362);
        line(20,527,190,414);
        line(580,290,410,305);
        line(580,422,410,362);
        line(580,527,410,414);
        noStroke();
        
        //lights
        fill(232, 232, 232);
        rect(175,55,250,25,10);
        rect(225,155,150,15,10);
        
        fill(217, 106, 32);
        rect(150,50,300,25);
        rect(200,150,200,15);
        rect(0,120,600,3);
        rect(185,0,2,50);
        rect(415,0,2,50);
        rect(215,120,2,30);
        rect(385,120,2,30);
        
        var pink = function(x,y,sz){
            pushMatrix();
            translate(x, y);
            scale (sz);
        
            noStroke();
            fill(255, 107, 225);
            quad(29,458,35,459,35,514,29,512);
            fill(255, 138, 230);
            quad(35,459,51,450,51,504,35,515);
            fill(232, 208, 144);
            quad(28,458,45,448,51,451,35,460);
            fill(227, 215, 186);
            ellipse(44,483,8,10);
            ellipse(38,465,3,8);
            
            popMatrix();
        };
        var orange = function(x,y,sz){
            pushMatrix();
            translate(x, y);
            scale (sz);
        
            noStroke();
            fill(252, 191, 141);
            quad(29,488,35,491,35,516,29,512);
            fill(227, 141, 43);
            quad(35,492,51,485,51,509,35,515);
            fill(255, 239, 199);
            quad(28,489,45,482,51,485,35,492);
            fill(199, 105, 50);
            ellipse(46,505,8,10);
            ellipse(40,497,8,10);
            
            popMatrix();
        };
        
        var chocolate = function(x,y,sz){
            pushMatrix();
            translate(x, y);
            scale (sz);
        
            noStroke();
            fill(84, 37, 5);
            quad(55,290,30,288,30,230,55,240);
            fill(61, 30, 9);
            quad(23,285,30,288,30,230,23,230);
            fill(145, 71, 36);
            quad(50,287,35,285,35,238,50,243);
            stroke(84, 37, 5);
            strokeWeight(1);
            line(39,234,39,288);
            line(45,237,45,286);
            line(31,250,53,255);
            line(31,270,53,275);
            noStroke();
           /* fill(0, 0, 0);
            ellipse(38,260,5,8);
            ellipse(47,262,5,8);
            arc(43,273,6,8,0,180);*/
            
            popMatrix();
        };
        
        var blues = function(x,y,sz){
            pushMatrix();
            translate(x, y);
            scale (sz);
        
            noStroke();
            fill(39, 156, 152);
            quad(553,444,538,435,538,490,553,500);
            fill(19, 61, 102);
            quad(553,459,538,435,538,470,553,500);
            fill(255, 255, 255);
            quad(553,444,538,435,541,433,553,440);
            
            popMatrix();
        };
        var box = function(x,y,sz){
            pushMatrix();
            translate(x, y);
            scale (sz);
        
            noStroke();
            fill(255, 204, 64);
            quad(553,342,505,337,505,383,553,400);
            fill(253, 255, 150);
            quad(553,352,505,357,505,373,553,389);
            fill(230, 175, 87);
            ellipse(545,375,14,20);
            fill(255, 255, 255);
            quad(553,344,504,337,520,334,569,338);
            fill(232, 206, 146);
            quad(552,343,570,337,570,392,552,400);
            
            
            popMatrix();
        };
        var peanutbutter = function(x,y,sz){
                pushMatrix();
                translate(x, y);
                scale (sz);
                rotate(-5);
                noStroke();
                fill(241, 176, 81);
                beginShape();
                vertex(170,242);
                bezierVertex(146,241,92,243,53,242);
                bezierVertex(94,292,71,292,170,242);
                endShape();
                beginShape();
                vertex(170,242);
                bezierVertex(146,241,92,243,53,242);
                bezierVertex(152,292,132,292,170,242);
                endShape();
                rect(87,230,50,50);
                rect(53,140,117,50);
                
                fill(209, 144, 52);
                beginShape();
                vertex(150,243);
                bezierVertex(121,240,92,240,65,240);
                bezierVertex(69,290,164,283,158,238);
                endShape();
                
                fill(209, 131, 52);
                beginShape();
                vertex(150,243);
                bezierVertex(123,240,92,240,65,240);
                bezierVertex(72,290,140,266,150,239);
                endShape();
                
                fill(241, 176, 81);
                beginShape();
                vertex(106,143);
                bezierVertex(93,147,74,151,53,141);
                bezierVertex(64,105,64,97,106,143);
                endShape();
                beginShape();
                vertex(169,141);
                bezierVertex(93,147,75,151,54,141);
                bezierVertex(162,100,153,101,170,140);
                endShape();
                rect(68,111,79,50);
                fill(209, 144, 52);
                beginShape();
                vertex(150,243);
                bezierVertex(121,240,92,240,65,240);
                bezierVertex(69,290,164,283,158,238);
                endShape();
                
                fill(209, 131, 52);
                beginShape();
                vertex(150,243);
                bezierVertex(123,240,92,240,65,240);
                bezierVertex(72,290,140,266,150,239);
                endShape();
                
                fill(241, 176, 81);
                beginShape();
                vertex(106,143);
                bezierVertex(93,147,74,151,53,141);
                bezierVertex(64,105,64,97,106,143);
                endShape();
                beginShape();
                vertex(169,141);
                bezierVertex(93,147,75,151,54,141);
                bezierVertex(162,100,153,101,170,140);
                endShape();
                rect(68,111,79,50);
                
                fill(209, 144, 52);
                beginShape();
                vertex(154,169);
                bezierVertex(139,173,108,171,62,169);
                bezierVertex(44,110,187,115,154,169);
                endShape();
                
                fill(209, 131, 52);
                beginShape();
                vertex(154,169);
                bezierVertex(139,173,108,171,62,169);
                bezierVertex(44,110,127,119,154,169);
                endShape();
                fill(232, 164, 69);
                rect(53,165,117,77);
                fill(222, 150, 56);
                rect(53,165,87,77);
                fill(219, 142, 41);
                rect(53,165,27,77);
                
                fill(112, 16, 16);
                rect(53,89,117,35,10);
                fill(158, 29, 29);
                rect(53,89,87,35,10);
                rect(65,89,77,35);
                fill(186, 60, 60);
                rect(53,89,27,35,10);
                rect(65,89,15,35);
                
                /*fill(0, 0, 0);
                arc(110,227,34,30,0,180);
                fill(0, 0, 0);
                ellipse(142,200,25,30);
                ellipse(80,200,25,30);
                fill(255, 255, 255);
                rotate(-30);
                ellipse(23,238,16,9);
                ellipse(18,246,4,3);
                ellipse(-30,207,16,9);
                ellipse(-28,217,4,3);*/
            popMatrix();
        };
        pink(155,140,0.55);
        pink(141,123,0.6);
        pink(126,105,0.65);
        pink(110,89,0.7);
        pink(93,73,0.75);
        pink(75,58,0.8);
        pink(56,43,0.85);
        pink(36,30,0.9);
        pink(14,7,0.97);
        pink(-11,-20,1.05);
        orange(165,132,0.45);
        orange(154,109,0.5);
        orange(142,87,0.55);
        orange(129,65,0.6);
        orange(116,44,0.65);
        orange(101,23,0.7);
        orange(85,2,0.75);
        orange(68,-19,0.8);
        orange(51,-39,0.85);
        orange(32,-59,0.9);
        orange(11,-88,0.97);
        orange(-11,-122,1.05);
        blues(200,218,0.4);
        blues(194,212,0.42);
        blues(189,206,0.44);
        blues(185,201,0.46);
        blues(181,195,0.48);
        blues(178,190,0.5);
        blues(169,181,0.53);
        blues(166,176,0.55);
        blues(157,166,0.58);
        blues(154,161,0.6);
        blues(136,143,0.65);
        blues(118,124,0.7);
        blues(100,106,0.75);
        blues(84,89,0.8);
        blues(68,72,0.85);
        blues(54,56,0.9);
        blues(30,30,0.97);
        blues(-1,-1,1.05);
        box(186,189,0.45);
        box(79,100,0.70);
        box(13,37,0.90);
        box(-18,-4,1.05);
        chocolate(150,126,0.6);
        chocolate(128,96,0.7);
        chocolate(104,66,0.8);
        chocolate(80,50,0.85);
        chocolate(55,34,0.9);
        chocolate(28,17,0.95);
        chocolate(0,0,1);
        peanutbutter(402,251,0.18);
        peanutbutter(417,239,0.22);
        peanutbutter(436,226,0.26);
        peanutbutter(462,215,0.29);
        peanutbutter(487,205,0.32);
        peanutbutter(515,197,0.35);
        
        stroke(0, 0, 0, 10);
        strokeWeight(10);
        noFill();
        pushMatrix();
        translate(300, 300);
        rectMode(CENTER);
        for(var i = 0; i < 10; i++){
            rect(0, 0, 600 - i * 3, 600 - i * 3);
        }
        rectMode(0);
        popMatrix();
        
        fill(255, 255, 255, 50);
        rect(0,0, 600, 600);
        
        filter(BLUR, 2);
        
        return get(0, 0, 600, 600);
    },
    'pdrip': function(){
        noStroke();
        fill(219, 139, 59);
        bezier(140, 122, 250, 250, 40, 250, 137, 127); 
        fill(232, 168, 49);
        bezier(137, 128, 240, 230, 47, 250, 135, 132); 
        fill(232, 129, 39);
        beginShape();
        vertex(118,180);
        bezierVertex(130,167,156,197,145,207);
        bezierVertex(136,219,103,196,118,180);
        endShape();
        fill(209, 116, 44);
        beginShape();
        vertex(118,180);
        bezierVertex(113,201,156,197,145,207);
        bezierVertex(136,219,103,196,118,180);
        endShape();
        fill(224, 178, 85);
        bezier(146, 157, 156, 224, 185, 179, 150, 157); 
        fill(227, 185, 100);
        bezier(146, 157, 159, 205, 181, 179, 146, 157);
        noStroke();
        return get(0, 0, 600, 600);
    },
    'cdrip': function(){
        noStroke();
        fill(71, 31, 4);
        bezier(140, 122, 250, 250, 40, 250, 137, 127); 
        fill(84, 37, 5);
        bezier(137, 128, 240, 230, 47, 250, 135, 132); 
        fill(89, 37, 7);
        beginShape();
        vertex(118,180);
        bezierVertex(130,167,156,197,145,207);
        bezierVertex(136,219,103,196,118,180);
        endShape();
        fill(74, 32, 4);
        beginShape();
        vertex(118,180);
        bezierVertex(113,201,156,197,145,207);
        bezierVertex(136,219,103,196,118,180);
        endShape();
        fill(97, 43, 7);
        bezier(146, 157, 156, 224, 185, 179, 150, 157); 
        fill(115, 52, 13);
        bezier(146, 157, 159, 205, 181, 179, 146, 157); 
        return get(0, 0, 600, 600);
    },
    'pspoon': function(){
        noStroke();
        fill(100,135,166);
        beginShape();
        vertex(85,19);
        bezierVertex(107,55,115,116,59,120);
        bezierVertex(79,104,86,46,85,19);
        endShape();
        beginShape();
        vertex(106,21);
        bezierVertex(107,55,115,116,137,121);
        bezierVertex(84,104,86,46,106,21);
        endShape();
        rect(86,19,20,100);
        ellipse(100,200,150,200);
        
        fill(205,225,245);
        beginShape();
        vertex(89,19);
        bezierVertex(120,54,98,128,62,120);
        bezierVertex(91,102,90,46,89,27);
        endShape();
        beginShape();
        vertex(102,21);
        bezierVertex(100,55,110,116,137,121);
        bezierVertex(84,104,86,95,101,21);
        endShape();
        rect(89,18,13,100);
        ellipse(100,200,140,190);
        
        fill(145,184,225);
        ellipse(100,200,120,160);
        fill(64, 37, 10);
        stroke(97, 33, 16);
        strokeWeight(10);
        arc(100,206,145,179,0,192);
        noStroke();
        fill(64, 37, 10);
        beginShape();
        vertex(41,268);
        bezierVertex(117,358,228,241,153,128);
        bezierVertex(51,146,45,186,41,269);
        endShape();
        fill(97, 33, 16);
        beginShape();
        vertex(41,268);
        bezierVertex(117,358,228,241,162,143);
        bezierVertex(51,146,45,186,41,269);
        endShape();
        fill(125, 69, 23);
        beginShape();
        vertex(41,268);
        bezierVertex(117,358,228,241,170,160);
        bezierVertex(51,146,111,286,41,269);
        endShape();
        fill(153, 96, 49);
        beginShape();
        vertex(41,268);
        bezierVertex(117,358,176,221,84,278);
        bezierVertex(51,146,49,186,39,253);
        endShape();
        fill(64, 37, 10);
        beginShape();
        vertex(54,268);
        bezierVertex(123,347,171,218,70,268);
        bezierVertex(66,146,38,173,54,269);
        endShape();
        fill(97, 33, 16);
        beginShape();
        vertex(60,268);
        bezierVertex(123,312,171,204,76,228);
        bezierVertex(80,129,38,173,61,269);
        endShape();
        fill(125, 69, 23);
        beginShape();
        vertex(91,239);
        bezierVertex(157,306,108,214,168,160);
        bezierVertex(80,159,65,195,91,239);
        endShape();
        fill(64, 37, 10);
        beginShape();
        vertex(184,199);
        bezierVertex(197,256,129,229,125,200);
        bezierVertex(150,213,168,198,184,199);
        endShape();
        fill(97, 33, 16);
        beginShape();
        vertex(184,199);
        bezierVertex(197,234,129,229,125,200);
        bezierVertex(150,213,168,198,184,199);
        endShape();
        fill(153, 96, 49);
        beginShape();
        vertex(184,199);
        bezierVertex(202,208,129,229,125,200);
        bezierVertex(150,213,168,198,184,199);
        endShape();
    
        return get(0,0,600,600);
    },
    'cspoon': function(){
        noStroke();
        fill(100,135,166);
        beginShape();
        vertex(85,19);
        bezierVertex(107,55,115,116,59,120);
        bezierVertex(79,104,86,46,85,19);
        endShape();
        beginShape();
        vertex(106,21);
        bezierVertex(107,55,115,116,137,121);
        bezierVertex(84,104,86,46,106,21);
        endShape();
        rect(86,19,20,100);
        ellipse(100,200,150,200);
        
        fill(205,225,245);
        beginShape();
        vertex(89,19);
        bezierVertex(120,54,98,128,62,120);
        bezierVertex(91,102,90,46,89,27);
        endShape();
        beginShape();
        vertex(102,21);
        bezierVertex(100,55,110,116,137,121);
        bezierVertex(84,104,86,95,101,21);
        endShape();
        rect(89,18,13,100);
        ellipse(100,200,140,190);
        
        fill(145,184,225);
        ellipse(100,200,120,160);
        fill(212, 121, 30);
        stroke(232, 168, 49);
        strokeWeight(10);
        arc(100,206,145,179,0,192);
        noStroke();
        fill(212, 121, 30);
        beginShape();
        vertex(41,268);
        bezierVertex(117,358,228,241,153,128);
        bezierVertex(51,146,45,186,41,269);
        endShape();
        fill(196, 106, 32);
        beginShape();
        vertex(41,268);
        bezierVertex(117,358,228,241,162,143);
        bezierVertex(51,146,45,186,41,269);
        endShape();
        fill(232, 168, 49);
        beginShape();
        vertex(41,268);
        bezierVertex(117,358,228,241,170,160);
        bezierVertex(51,146,111,286,41,269);
        endShape();
        fill(254,209,154);
        beginShape();
        vertex(41,268);
        bezierVertex(117,358,176,221,84,278);
        bezierVertex(51,146,49,186,39,253);
        endShape();
        fill(212, 121, 30);
        beginShape();
        vertex(54,268);
        bezierVertex(123,347,171,218,70,268);
        bezierVertex(66,146,38,173,54,269);
        endShape();
        fill(196, 106, 32);
        beginShape();
        vertex(60,268);
        bezierVertex(123,312,171,204,70,228);
        bezierVertex(80,129,38,173,61,269);
        endShape();
        fill(232, 168, 49);
        beginShape();
        vertex(91,239);
        bezierVertex(157,306,108,214,168,160);
        bezierVertex(80,159,65,195,91,239);
        endShape();
        fill(212, 121, 30);
        beginShape();
        vertex(184,199);
        bezierVertex(197,256,129,229,125,200);
        bezierVertex(150,213,168,198,184,199);
        endShape();
        fill(196, 106, 32);
        beginShape();
        vertex(184,199);
        bezierVertex(197,234,129,229,125,200);
        bezierVertex(150,213,168,198,184,199);
        endShape();
        fill(254,209,154);
        beginShape();
        vertex(184,199);
        bezierVertex(202,208,129,229,125,200);
        bezierVertex(150,213,168,198,184,199);
        endShape();
        
        return get(0,0,600,600);
    },
    'window': function(){
            
        noStroke();
        //backgorund
        fill(143, 220, 230);
        rect(0,0,600,600);
        //clear white wallpaper
        for (var i = 0; i < 600; i += 60) {
            fill(255, 255, 255,50);
            rect(i+10, 300, 40, 200);
        }
        //floor
        fill(224, 208, 168);
        rect(0,450,600,200);
        fill(214, 199, 164);
        arc(300,455,600,50,0,180);
        fill(235, 228, 211);
        rect(0,450,600,5);
        
        //chair
        fill(163, 107, 39);
        rect(55,275,90,30);
        ellipse(145,290,15,30);
        quad(55,300,149,298,175,380,80,380);
        fill(201, 135, 54);
        rect(55,380,70,50,10);
        ellipse(50,290,20,30);
        quad(50,300,58,275,95,370,75,373);
        fill(115, 71, 24);
        ellipse(55,380,30,30);
        rect(52,365,60,30);
        rect(146,365,60,30);
        fill(179, 118, 43);
        ellipse(110,380,30,30);
        ellipse(205,380,30,30);
        rect(105,380,100,50,10);
        fill(47, 89, 94);
        quad(135,345,185,345,180,380,130,380);
        fill(68, 113, 120);
        quad(130,350,180,350,175,380,130,380);
        fill(115, 71, 24);
        rect(125,379,65,25,2);
        rect(75,430,10,25);
        rect(110,430,10,25);
        rect(155,430,10,25);
        rect(190,430,10,25);
        fill(176, 120, 65);
        rect(75,430,4,25);
        rect(110,430,4,25);
        rect(155,430,4,25);
        rect(190,430,4,25);
        
        //clock
        fill(120, 83, 39);
        ellipse(102,70,70,70);
        fill(179, 122, 53);
        ellipse(100,70,70,70);
        fill(255,255,255);
        ellipse(100,70,50,50);
        stroke(0,0,0);
        strokeWeight(2);
        line(100,50,100,70);
        line(115,72,100,72);
        noStroke();
        //bookshelf
        fill(71, 47, 18,150);
        rect(25,203,170,6);
        fill(194, 161, 120);
        rect(20,200,150,6);
        fill(120, 83, 39);
        rect(170,200,20,6);
        fill(19, 28, 77);
        rect(45,160,15,40);
        fill(171, 176, 201);
        rect(45,170,15,10);
        fill(27, 50, 92);
        rect(43,160,15,40);
        fill(228, 229, 237);
        rect(43,170,15,10);
        fill(19, 77, 79);
        rect(63,160,15,40);
        fill(26, 89, 92);
        rect(60,160,15,40);
        fill(110, 52, 18);
        rect(81,160,15,40);
        fill(158, 115, 65);
        rect(78,160,15,40);
        fill(125, 62, 25);
        rect(79,175,13,20);
        fill(77, 19, 76);
        rect(99,160,15,40);
        fill(125, 43, 117);
        rect(96,160,15,40);
        fill(148, 144, 30);
        rect(117,160,15,40);
        fill(205, 207, 75);
        rect(114,160,15,40);
        fill(31, 148, 72);
        rect(135,160,15,40);
        fill(76, 207, 144);
        rect(132,160,15,40);
        fill(161, 212, 187);
        ellipse(140,180,13,13);
        
        //window
        fill(77, 71, 62,75);
        rect(277,314,250,10);
        fill(199, 157, 84);
        rect(300,60,200,250);
        rect(275,310,250,10);
        fill(222, 208, 185);
        rect(310,70,180,230);
        fill(199, 157, 84);
        rect(312,72,176,226);
        fill(78, 89, 133);
        rect(312,72,176,226);
        fill(71, 82, 125);
        rect(312,72,176,126);
        fill(65, 75, 112);
        rect(312,72,176,76);
        fill(52, 92, 46);
        ellipse(410,230,139,57);
        fill(74, 112, 69);
        arc(312,298,225,157,271,360);
        fill(85, 133, 78);
        arc(488,298,225,157,181,270);
        
        //drapes
        fill(199, 157, 84);
        rect(250,50,300,3);
        fill(40, 107, 145);
        rect(250,50,70,360);
        rect(480,50,70,360);
        triangle(285,410,250,420,250,410);
        triangle(285,410,320,420,320,410);
        triangle(515,410,480,420,480,410);
        triangle(515,410,550,420,550,410);
        //table
        fill(71, 47, 18);
        rect(275,393,160,10);
        fill(201, 135, 54);
        rect(270,390,150,10);
        fill(120, 83, 39);
        rect(410,390,30,10);
        fill(112, 70, 22);
        rect(280,403,10,50);
        rect(305,403,10,50);
        rect(395,403,10,50);
        rect(420,403,10,50);
        fill(71, 47, 18);
        rect(286,403,4,50);
        rect(311,403,4,50);
        rect(401,403,4,50);
        rect(426,403,4,50);
        fill(71, 47, 18);
        rect(290,420,105,2);
        rect(290,440,105,2);
        rect(405,420,15,2);
        rect(405,440,15,2);
        
        pushMatrix();
        stroke(0, 0, 0, 10);
        strokeWeight(10);
        noFill();
        pushMatrix();
        translate(300, 300);
        rectMode(CENTER);
        for(var i = 0; i < 10; i++){
            rect(0, 0, 600 - i * 3, 600 - i * 3);
        }
        rectMode(0);
        popMatrix();
        
        fill(255, 255, 255, 50);
        rect(0,0, 600, 600);
        
        filter(BLUR, 2.5);
        
        return get(0, 0, 600, 600);
    },
};

// load images
var loadImages = function(){
    for(var i in images){
        if (typeof images[i] !== "object") {
            background(0, 0, 0, 0);
            images[i] = images[i]();
        }
    }
};
var createText = function(m,s,x,y,f,r){
        
        textFont(createFont("Tahoma"));
    
        textSize(s);
        
        pushMatrix();
        
        translate(x, y);
        
        rotate(r);
    
        fill(0, 0, 0, 200);
        
        textSize(s);
        text(m, 0, 0 + s / 15);
        
        textSize(s);
        fill(f);
        text(m, 0, 0);
                
        popMatrix();
    };

/** Button stuff **/
var clicked = false;
mouseClicked = function(){
    clicked = true;
};
var Button = function(x, y, w, h, m, s, sceneChange) {
    
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.m = m;
    this.s = s;
    this.anim = 5;
    this.sceneChange = sceneChange;
};
Button.prototype.draw = function() {
    
    noFill();
    strokeWeight(15);
    
    // mouse coll
    if(mouseX >= this.x && mouseX <= this.x + this.w &&
    mouseY >= this.y && mouseY <= this.y + this.h)
    {
        cursor(HAND);
        this.anim /= 1.2;
        
        if(clicked)
        {
            scene = this.sceneChange;
        }
    } else
    {
        if(this.anim <= 5)
        {
            this.anim += 1;
        }
    }
    
    // button
    stroke(69, 31, 5, 100);
    rect(this.x, this.y, this.w, this.h, 2);
    stroke(69, 31, 5);
    rect(this.x, this.y - this.anim, this.w, this.h, 2);
    
    // text
    textSize(this.s);
    fill(237, 164, 95, 50);
    text(this.m, this.x + this.w / 2, this.y + this.h / 2);
    fill(250, 192, 137);
    text(this.m, this.x + this.w / 2, this.y + this.h / 2 - this.anim);
    
};

// draw buttons
var Play = new Button (195, 394, 200, 100, "PLAY", 71, "game");
var How = new Button (195 + 230, 394 + 70, 50, 50, "?", 30, "how");
var Cred = new Button (195 - 80, 394 + 70, 50, 50, "C", 30, "cred");
var BackButton = new Button (20, 510, 128, 70, "BACK", 39, "menu");

// graphics
var chocolate = function(x,y,sz, dir){
    pushMatrix();
    translate(x, y);
    scale (sz);
    
    image(images.chocolate, 0, 0);
    
    translate(dir, 0);
    fill(0, 0, 0);
    ellipse(60 + 10,150,60,60);
    ellipse(160 - 10,150,60,60);
    arc(110,186,60,60,0,180);
    fill(255, 255, 255);
    rotate(-30);
    ellipse(-17,152,34,22);
    ellipse(55,192,34,22);
    ellipse(-14,174,8,6);
    ellipse(60,218,8,6);
    
    popMatrix();
};
var peanutbutter = function(x,y,sz, dir){
    pushMatrix();
    translate(x, y);
    scale (sz , sz / 1.07);
    
    image(images.peanut, 0, 0);
    
    translate(dir,0);
    fill(0, 0, 0);
    arc(110,223,30,34,0,180);
    fill(0, 0, 0);
    ellipse(145 - 10,200,30,30);
    ellipse(75 + 10,200,30,30);
    fill(255, 255, 255);
    rotate(-30);
    ellipse(17,233,16,9);
    ellipse(17,246,4,3);
    ellipse(-28,207,16,9);
    ellipse(-28,221,4,3);
    popMatrix();

};
var pBlock = function(x,y,w, h){
    pushMatrix();
    translate(x, y);
    scale (w / 100, h / 100);
    image(images.pblock, 0, 0);
    popMatrix();
};
var cBlock = function(x,y,w,h){
    pushMatrix();
    translate(x, y);
    scale (w / 100, h / 100);
    image(images.cblock, 0, 0);
    popMatrix();
};
var Portal = function(x,y,sz, r){
    pushMatrix();
    translate(x, y);
    scale (sz);
    rotate(r);
    translate(-200, -200);
    image(images.portal, 0, 0);
    popMatrix();
};
var kitchenbg = function(x,y,sz){
    pushMatrix();
    translate(x, y);
    scale (sz);
    image(images.bgkitchen, 0, 0);
    popMatrix();
};
var grocerybg = function(x,y,sz){
    pushMatrix();
    translate(x, y);
    scale (sz);
    image(images.bgstore, 0, 0);
    popMatrix();
};
var cdrip = function(x,y,sz, r){
    pushMatrix();
    translate(x, y);
    scale (sz);
    rotate(r);
    translate(-140, -122);
    image(images.cdrip, 0, 0);
    popMatrix();
};
var pdrip = function(x,y,sz,r){
    pushMatrix();
    translate(x, y);
    scale (sz);
    rotate(r);
    translate(-140, -122);
    image(images.pdrip, 0, 0);
    popMatrix();
};
var cspoon = function(x,y,sz, r){
    pushMatrix();
    translate(x, y);
    scale (sz);
    rotate(r);
    translate(-10, -40);
    image(images.pspoon, 0, 0);
    popMatrix();
};
var pspoon = function(x,y,sz, r){
    pushMatrix();
    translate(x, y);
    scale (sz);
    rotate(r);
    translate(-10, -40);
    image(images.cspoon, 0, 0);
    popMatrix();
};
var windowbg = function(x,y,sz){
    pushMatrix();
    translate(x, y);
    scale (sz);
    image(images.window, 0, 0);
    popMatrix();
};

/** Key stuff **/
var keys = [];
keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;
};

// collide functions
var rectCollide = function(one, two){
    return one.x + one.w > two.x &&
        one.y + one.h > two.y &&
        one.x < two.x + two.w &&
        one.y < two.y + two.h;
};
var rectCollide2 = function(one, two){
    return one.x + one.w > two.x1 &&
        one.y + one.h > two.y1 &&
        one.x < two.x1 + two.w1 &&
        one.y < two.y1 + two.h1;
};
var bullCollide = function(one, two){
    return one.x + one.w > two.bX &&
        one.y + one.h > two.bY &&
        one.x < two.bX + two.bS &&
        one.y < two.bY + two.bS;
};
var leverCollide = function(one, two){
    return one.x + one.w > two.lX &&
        one.y + one.h > two.lY &&
        one.x < two.lX + two.lS &&
        one.y < two.lY + two.lS;
};

// main player function
var player = function(x, y, type) {
    this.x = x; this.origX = x; this.xvel = 0;
    this.y = y; this.origY = y; this.yvel = 0;
    this.w = 30; this.h = 45; this.speed = 5;
    this.dir = 0;
    this.type = type;
    this.state = true;
    
    this.time = 20; this.pauseState = false;
    this.pauseCount = 0;
    
    this.particleX = []; this.particleY = [];
    this.particleS = [];
    this.pDelay = 0;
    
    this.teleAnim = 0;
};
player.prototype.draw = function() {

    for(var i = 0; i < this.particleX.length; i++)
    {
        pushMatrix();
        translate(this.particleX[i], this.particleY[i]);
        rectMode(CENTER);
        switch(this.type)
        {
            case "black":
                fill(84, 37, 5);
                rect(0, 0, this.particleS[i], this.particleS[i]);
                break;
                
            case "white":
                fill(241, 176, 81);
                rect(0, 0, this.particleS[i], this.particleS[i], 5);
                break;
        }
        rectMode(0);
        popMatrix();
        
        this.particleS[i] -= 0.5;
        
        if(this.particleS[i] <= 0)
        {
            this.particleS.splice(i, 1);
            this.particleX.splice(i, 1);
            this.particleY.splice(i, 1);
        }
    }
    
    this.pDelay ++;
    
    if(this.pDelay >= 10 && this.state)
    {
        this.particleX.push(this.x + this.w / 2);
        this.particleY.push(this.y + this.h / 2);
        this.particleS.push(this.w - 3);
        this.pDelay = 0;
    }
    
    
    if(this.state)
    {
        switch(this.type)
        {
            case "black":
                
                chocolate(this.x - 2, this.y - 2, 0.151, this.dir);
                break;
                
            case "white":
                
                peanutbutter(this.x - 13, this.y - 21, 0.252, this.dir);
                break;
        }
        
        fill(255, 255, 255, 100);
        rect(this.x, this.y + this.h, this.w, -this.teleAnim);
    }
};
player.prototype.update = function(){
    
    if(this.pauseState)
    {
        this.xvel = 0;
        this.pauseCount ++;
        
        if(this.pauseCount >= this.time)
        {
            this.pauseState = false;
            this.pauseCount = 0;
        }
    }
    
    if(this.state)
    {
        if(!this.pauseState)
        {
            switch(this.type)
            {
                case "black":
                    if(keys[65]){
                        this.xvel -= 2;
                        this.dir = -14;
                    }
                    if(keys[68]){
                        this.xvel += 2;
                        this.dir = 14;
                    }
                    if(!keys[65] && !keys[68])
                    {
                        this.xvel = 0;
                        this.dir /= 1.1;
                    }
                    if (keys[87] && !this.jumping) {
                        this.yvel -= 10;
                        this.jumping = true;
                    }
                    break;
                    
                case "white":
                    if(keys[LEFT]){
                        this.xvel -= 2;
                        this.dir = -12;
                    }
                    if(keys[RIGHT]){
                        this.xvel += 2;
                        this.dir = 12;
                    }
                    if(!keys[LEFT] && !keys[RIGHT])
                    {
                        this.xvel = 0;
                        this.dir /= 1.1;
                    }
                    if (keys[UP] && !this.jumping) {
                        this.yvel -= 10;
                        this.jumping = true;
                    }
                    break;
            }
        }
        
        if(this.xvel > this.speed){
            this.xvel = this.speed;
        }
        if(this.xvel < -this.speed){
            this.xvel = -this.speed;
        }
        this.jumping = true;
        this.x += this.xvel;
        this.applyCollisions(this.xvel, 0);
        this.y += this.yvel;
        this.applyCollisions(0, this.yvel);
        this.yvel += 0.6;
    
    
    }
    
};

// main block function
var block = function(x, y, w, h, type){
    this.x = x; this.y = y;
    this.w = w; this.h = h;
    this.type = type;
};
block.prototype.draw = function(){
    
    switch(this.type)
    {
        case "black":
            cBlock(this.x - this.w, this.y - this.h, this.w, this.h);
            break;
            
        case "white":
            pBlock(this.x - this.w, this.y - this.h, this.w, this.h);
            break;
    }
    
};
var zblock = function(x, y, w, h, type){
    this.x = x; this.y = y;
    this.w = w; this.h = h;
    this.type = type; this.currentType = type;
    this.origType = type;
};
zblock.prototype.draw = function(){
    
    switch(this.type)
    {
        case "black":
            fill(84, 37, 5);
            cBlock(this.x - this.w, this.y - this.h, this.w, this.h);
            fill(255, 188, 107);
            ellipse(this.x + this.w / 2, this.y + this.h / 2, 10, 10);
            break;
            
        case "white":
            fill(255, 188, 107);
            rect(this.x, this.y, this.w, this.h);
            pBlock(this.x - this.w, this.y - this.h, this.w, this.h);
            fill(84, 37, 5);
            ellipse(this.x + this.w / 2, this.y + this.h / 2, 10, 10);
            break;
    }
    
    if(!keys[32])
    {
        this.currentType = this.type;
    }
    
    if(keys[32])
    {
        switch(this.currentType)
        {
            case "white":
                this.type = "black";
                break;
            case "black":
                this.type = "white";
                break;
        }
    }
    
};
var cblock = function(x, y, w, h){
    this.x = x; this.y = y;
    this.w = w; this.h = h;
    this.type = "grey";
    this.picked = false;
}; 
cblock.prototype.draw = function(){
    
    switch(this.type)
    {
        case "black":
            fill(84, 37, 5);
            cBlock(this.x - this.w, this.y - this.h, this.w, this.h);
            break;
            
        case "white":
            fill(255, 188, 107);
            rect(this.x, this.y, this.w, this.h);
            pBlock(this.x - this.w, this.y - this.h, this.w, this.h);
            break;
            
        case "grey":
            fill(0, 0, 0, 100);
            rect(this.x, this.y, this.w, this.h);
            break;
    }
};
var elevator = function(x, y, type, lever, bound){
    this.x = x; this.y = y;
    this.w = 50; this.h = 20;
    this.type = type;
    this.state = false;
    
    this.origX = x;
    this.lX = x;
    this.lY = y;
    this.lS = 12;
    this.lever = lever;
    this.bound = bound;
};
elevator.prototype.draw = function(){
    
    
    
    this.lX = this.x + 12;
    this.lY = this.y  - 20;
    
    switch(this.type)
    {
        case "white":
            fill(241, 176, 81);
            break;
            
        case "black":
            fill(84, 37, 5);
            break;
    }
    
    switch(this.lever)
    {
        case "left":
            rect(this.origX - this.bound, this.y + this.w / 2 - 15, this.bound + this.h + 30, 3);
            
            if(this.x < this.origX && this.x > this.origX - this.bound)
            {
                this.state = true;
            } else
            {
                this.state = false;
            }
            
            if(this.x <= this.origX - this.bound)
            {
               this.x = this.origX - this.bound;
            }
            
            if(this.x >= this.origX)
            {
                this.x = this.origX;
            }
            
            break;
            
        case "right":
            rect(this.origX, this.y + this.w / 2 - 15, this.bound + this.h + 30, 3);
            
            if(this.x <= this.origX)
            {
               this.x = this.origX;
            }
            
            if(this.x >= this.origX + this.bound)
            {
               this.x = this.origX + this.bound;
            }
            
            if(this.x > this.origX && this.x < this.origX + this.bound)
            {
                this.state = true;
            } else
            {
                this.state = false;
            }
            break;
        
    }
    
    
    switch(this.type)
    {
        case "black":
            cBlock(this.x - this.w, this.y - this.h, this.w, this.h);
            cBlock(this.x - 8, this.y - 80, this.w / 6, this.h + 20);
            cBlock(this.x + 12, this.y - 80, this.w / 6, this.h + 20);
            cBlock(this.x + 33, this.y - 80, this.w / 6, this.h + 20);
            cBlock(this.x - this.w, this.y - 60, this.w, this.h / 2);
            break;
            
        case "white":
            pBlock(this.x - this.w, this.y - this.h, this.w, this.h);
            pBlock(this.x - 8, this.y - 80, this.w / 6, this.h + 20);
            pBlock(this.x + 12, this.y - 80, this.w / 6, this.h + 20);
            pBlock(this.x + 33, this.y - 80, this.w / 6, this.h + 20);
            pBlock(this.x - this.w, this.y - 60, this.w, this.h / 2);
            break;
    }
    
};
var teleporter = function(x, y, x1, y1, type, shape){
    this.x = x; this.y = y;
    this.w = 30; this.h = 45;
    this.x1 = x1; this.y1 = y1;
    this.w1 = 30; this.h1 = 45;
    this.type = type;
    this.shape = shape;
    this.state = false;
    this.delay = 0;
};

// shuriken shooter
var shooter = function(x, y, dir, type, s, lever, bound, lX, lY, lS){
    this.x = x; this.y = y; this.s = s;
    this.w = 40; this.h = 40;
    this.bX = x + 10; this.bY = y + 10; this.bS = 20;
    this.type = type;
    this.dir = dir;
    this.shoot = false;
    this.shootNum = 0;
    this.d = 0;
    this.origX = x;
    
    this.lX = lX;
    this.lY = lY;
    this.lS = lS;
    
    this.lever = lever;
    this.bound = bound;
};

// apply player collisions
teleporter.prototype.draw = function(){
    
    switch(this.type)
    {
        case "black":
            cBlock(this.x - this.w, this.y - this.h, this.w, this.h);
            cBlock(this.x1 - this.w1, this.y1 - this.h1, this.w1, this.h1);
            break;
            
        case "white":
            pBlock(this.x - this.w, this.y - this.h, this.w, this.h);
            pBlock(this.x1 - this.w1, this.y1 - this.h1, this.w1, this.h1);
            break;
    }
    
    fill(0, 0, 0, 200);
    
    switch(this.shape)
    {
        case "c":
            ellipse(this.x + this.w / 2, this.y + this.h / 2, 15, 15);
            ellipse(this.x1 + this.w1/ 2, this.y1 + this.h1 / 2, 15, 15);
            break;
            
        case "s":
            rectMode(CENTER);
            rect(this.x + this.w / 2, this.y + this.h / 2, 15, 15);
            rect(this.x1 + this.w1/ 2, this.y1 + this.h1 / 2, 15, 15);
            rectMode(0);
            break;
            
        case "t":
            
            triangle(this.x + this.w / 2, this.y + this.h / 4, this.x + this.w / 4, this.y + this.h / 1.5, this.x + this.w / 1.3, this.y + this.h / 1.5);
            
            triangle(this.x1 + this.w1 / 2, this.y1 + this.h1 / 4, this.x1 + this.w1 / 4, this.y1 + this.h1 / 1.5, this.x1 + this.w1 / 1.3, this.y1 + this.h1 / 1.5);
            
            break;
    }
    
};
shooter.prototype.draw = function() {
    
    this.reset = function(){
        this.bX = this.x + 10;
        this.bY = this.y + 10;
        this.shoot = false;
    };
    
    switch(this.type)
    {
        case "white":
            fill(241, 176, 81);
            break;
            
        case "black":
            fill(84, 37, 5);
            break;
    }
    
    switch(this.lever)
    {
        case "left":
            rect(this.origX - this.bound, this.y + this.w / 2, this.bound + this.h, 3);
            
            if(this.x <= this.origX - this.bound)
            {
               this.x = this.origX - this.bound;
            }
            
            if(this.x >= this.origX)
            {
                this.x = this.origX;
            }
            
            break;
            
        case "right":
            rect(this.origX, this.y + this.w / 2, this.bound + this.h, 3);
            
            if(this.x <= this.origX)
            {
               this.x = this.origX;
            }
            
            if(this.x >= this.origX + this.bound)
            {
               this.x = this.origX + this.bound;
            }
            break;
        
    }
    
    switch(this.type)
    {
        case "white":
            if(this.dir === "down")
            {
                pdrip(this.bX + 9.5, this.bY - 12, 0.35, 0);
            }
            if(this.dir === "up")
            {
                pdrip(this.bX + 10.5, this.bY + 32, 0.35, 180);
            }
            if(this.dir === "left")
            {
                pdrip(this.bX +32, this.bY + 9, 0.35, 90);
            }
            if(this.dir === "right")
            {
                pdrip(this.bX - 12, this.bY + 10, 0.35, -90);
            }
            break;
            
        case "black":
            if(this.dir === "down")
            {
                cdrip(this.bX + 9.5, this.bY - 12, 0.35, 0);
            }
            if(this.dir === "up")
            {
                cdrip(this.bX + 10.5, this.bY + 32, 0.35, 180);
            }
            if(this.dir === "left")
            {
                cdrip(this.bX +32, this.bY + 9, 0.35, 90);
            }
            if(this.dir === "right")
            {
                cdrip(this.bX - 12, this.bY + 10, 0.35, -90);
            }
            break;
    }
    
    switch(this.type)
    {
        case "white":
            if(this.dir === "down")
            {
                pspoon(this.x - 7.5, this.y - 30, 0.3, 0);
            }
            if(this.dir === "up")
            {
                pspoon(this.x + 47, this.y + 70, 0.3, 180);
            }
            if(this.dir === "left")
            {
                pspoon(this.x + 70, this.y + -8, 0.3, 90);
            }if(this.dir === "right")
            {
                pspoon(this.x + -31, this.y + 47, 0.3, -90);
            }
            break;
            
        case "black":
            if(this.dir === "down")
            {
                cspoon(this.x - 7.5, this.y - 30, 0.3, 0);
            }
            if(this.dir === "up")
            {
                cspoon(this.x + 47, this.y + 70, 0.3, 180);
            }
            if(this.dir === "left")
            {
                cspoon(this.x + 70, this.y + -8, 0.3, 90);
            }if(this.dir === "right")
            {
                cspoon(this.x + -31, this.y + 47, 0.3, -90);
            }
            break;
    }
    
    // bullet
    switch(this.type)
    {
        case "white":
            fill(241, 176, 81);
            break;
            
        case "black":
            fill(84, 37, 5);
            break;
    }
    
    rect(this.lX, this.lY, this.lS, this.lS);
    fill(0, 0, 0);
    ellipse(this.lX + this.lS / 2, this.lY + this.lS / 2, this.lS / 2, this.lS / 2);

    this.shootNum ++;

    if(!this.shoot)
    {
        this.bX = this.x + 10;
        this.bY = this.y + 10;
    }
    
    if(this.shootNum > this.d)
    {
        this.shoot = true;
        this.shootNum = 0;
    }
    
    if(this.shoot)
    {
        if(this.dir === "left")
        {
            this.bX -= this.s;
            
            if(this.bX <= 0)
            {
                this.reset();
            }
        }
        
        if(this.dir === "right")
        {
            this.bX += this.s;
            
            if(this.bX >= width - this.bS)
            {
                this.reset();
            }
        }
        
        if(this.dir === "down")
        {
            this.bY += this.s;
            if(this.bY >= height - this.bS)
            {
                this.reset();
            }
        }
        
        if(this.dir === "up")
        {
            this.bY -= this.s;
            if(this.bY <= 0)
            {
                this.reset();
            }
        }
    }
};

// main portal function
var portal = function(x, y){
    this.x = x; this.y = y;
    this.w = 40; this.h = 40;
    this.playerCount = 0;
    this.r = 0;
    this.particles = { x: [], y: [], s: [], r: [], upAmount: [] };
};

// levels
var levelMap = [
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (220, 184),
        
        whiteBlocks: [new block (87, 250, 217, 50),
        new block (87, 220, 30, 30)],
        
        blackPlayer: new player (355, 184),
        
        blackBlocks: [new block (304, 250, 217, 50),
        new block (491, 220, 30, 30)],
        
        portal: new portal (284, 199),
        
        zBlocks: [],
        
        cBlocks: [],
        
        shooters: [],shooterDelay: 0,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (11, 184),
        
        whiteBlocks: [new block (0, 295, 300, 20),
        new block (300, 360, 250, 20)],
        
        blackPlayer: new player (42, 292),
        
        blackBlocks: [new block (0, 360, 300, 20),
        new block (300, 295, 250, 20)],
        
        portal: new portal (552, 317),
        
        zBlocks: [],
        
        cBlocks: [],
        
        shooters: [],shooterDelay: 0,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (60, 184),
        
        whiteBlocks: [new block (0, 250, 160, 50),new block (440, 250, 160, 50)],
        
        blackPlayer: new player (60, 129),
        
        blackBlocks: [new block (159, 250, 282, 50)],
        
        portal: new portal (548, 200),
        
        zBlocks: [],
        
        cBlocks: [],
        
        shooters: [],shooterDelay: 0,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (178, 224),
        
        whiteBlocks: [new block (0, 300, 300, 20),
        new block (348, 319, 200, 20)],
        
        blackPlayer: new player (130, 184),
        
        blackBlocks: [new block (0, 319, 300, 20),
        new block (299, 200, 50, 139)],
        
        portal: new portal (500, 271),
        
        zBlocks: [],
        
        cBlocks: [],
        
        shooters: [],shooterDelay: 0,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (35, 125),
        
        whiteBlocks: [new block (100, 300,400, 50)],
        
        blackPlayer: new player (35, 184),
        
        blackBlocks: [new block (0, 280, 100, 20),
        new block (500, 280, 100, 20)],
        
        portal: new portal (525, 130),
        
        zBlocks: [],
        
        cBlocks: [],
        
        shooters: [],shooterDelay: 0,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (16, 184),
        
        whiteBlocks: [new block (0, 250, 150, 20)],
        
        blackPlayer: new player (75, 258),
        
        blackBlocks: [new block (0, 326, 150, 20)],
        
        portal: new portal (506, 281),
        
        zBlocks: [new zblock(200, 273, 250, 50, "white")],
        
        cBlocks: [],
        
        shooters: [],shooterDelay: 0,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (13, 184),
        
        whiteBlocks: [new block (0, 264, 60, 50)],
        
        blackPlayer: new player (13, 102),
        
        blackBlocks: [new block (150, 264, 140, 50)],
        
        portal: new portal (550, 547),
        
        zBlocks: [new zblock(395, 264, 205, 50, "black"),new zblock(395, 416, 205, 50, "white")],
        
        cBlocks: [],
        
        shooters: [],shooterDelay: 0,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (24, 184),
        
        whiteBlocks: [new block (0, 250, 150, 20)],
        
        blackPlayer: new player (85, 258),
        
        blackBlocks: [new block (0, 326, 150, 20)],
        
        portal: new portal (506, 281),
        
        zBlocks: [],
        
        cBlocks: [new cblock(200, 250, 200, 20),
        new cblock(200, 325, 200, 20)],
        
        shooters: [],shooterDelay: 0,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (162, 34),
        
        whiteBlocks: [new block (0, 106, 200, 50)],
        
        blackPlayer: new player (407, 34),
        
        blackBlocks: [new block (400, 106, 200, 50)],
        
        portal: new portal (262, 543),
        
        zBlocks: [],
        
        cBlocks: [new cblock(200, 290, 200, 50), new cblock(370, 466, 230, 50),
        new cblock(400, 156, 20, 184), new cblock(180, 156, 20, 184)],
        
        shooters: [],shooterDelay: 0,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (95, 178),
        
        whiteBlocks: [new block (0, 288, 150, 20)],
        
        blackPlayer: new player (87, 96),
        
        blackBlocks: [new block (416, 162, 20, 455)],
        
        portal: new portal (499, 529),
        
        zBlocks: [new zblock(183, 230, 205, 20, "black"),
        new zblock(183, 288, 100, 20, "white")],
        
        cBlocks: [new cblock(436, 162, 200, 20)],
        
        shooters: [],shooterDelay: 0,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (5, 184),
        
        whiteBlocks: [new block (0, 250, 550, 50)],
        
        blackPlayer: new player (5, 304),
        
        blackBlocks: [new block (0, 367, 550, 50)],
        
        portal: new portal (551, 314),
        
        zBlocks: [],
        
        cBlocks: [],
        
        shooters: [
        new shooter(50, 30, "down", "white", 7),
        new shooter(200, 30, "down", "white", 7),
        new shooter(350, 30, "down", "white", 7),
        new shooter(500, 30, "down", "white", 7),
        new shooter(125, 30, "down", "black", 7),
        new shooter(275, 30, "down", "black", 7),
        new shooter(425, 30, "down", "black", 7)],
        
        shooterDelay: 80,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (20, 200),
        
        whiteBlocks: [new block (0, 250, 500, 50),
        new block (150, 450, 30, 100),
        new block (350, 450, 30, 100)],
        
        blackPlayer: new player (20, 150),
        
        blackBlocks: [
        new block (0, 550, 600, 50),
        new block (150, 150, 30, 100),
        new block (350, 150, 30, 100),
        new block (230, 300, 65, 30)],
        
        portal: new portal (20, 500),
        
        zBlocks: [],
        
        cBlocks: [],
        
        shooters: [
        new shooter(244, 30, "down", "black", 7),
        new shooter(244, 350, "down", "white", 7)],shooterDelay: 80,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (15, 140),
        
        whiteBlocks: [new block (0, 200, 100, 50),
        new block (500, 200, 100, 50)],
        
        blackPlayer: new player (550, 330),
        
        blackBlocks: [
        new block (400, 400, 200, 50)],
        
        portal: new portal (284, 550),
        
        zBlocks: [],
        
        cBlocks: [
        new cblock(100, 200, 400, 50)],
        
        shooters: [new shooter(10, 30, "down", "black", 10,
        "right", 250, 500, 380, 20)],shooterDelay: 0,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (88, 430),
        
        whiteBlocks: [new block (0, 550, 300, 50)],
        
        blackPlayer: new player (485, 430),
        
        blackBlocks: [new block (300, 550, 300, 50)],
        
        portal: new portal (277, 350),
        
        zBlocks: [new zblock(270, 484, 60, 50, "black")],
        
        cBlocks: [new cblock(250, 460, 50, 90),
        new cblock(300, 460, 50, 90)],
        
        shooters: [new shooter(550, 35, "down", "white", 10,
        "left", 240, 186, 530, 20),
        new shooter(10, 35, "down", "black", 10,
        "right", 240, 400, 530, 20)],shooterDelay: 50,
    
    },
    
    {
        teleporters: [],
        
        elevators: [],
        
        whitePlayer: new player (343, 496),
        
        whiteBlocks: [new block (200, 550, 200, 50),
        new block (300, 454, 100, 25),
        new block (0, 277, 40, 25),
        new block (380, 479, 20, 72)],
        
        blackPlayer: new player (545, 496),
        
        blackBlocks: [new block (400, 550, 200, 50),
        new block (500, 454, 100, 25),
        new block (0, 302, 40, 25),
        new block (580, 479, 20, 72)],
        
        portal: new portal (10, 501),
        
        zBlocks: [],
        
        cBlocks: [new cblock(0, 550, 200, 50),
        new cblock(200, 479, 100, 71),
        new cblock(400, 479, 100, 71)],
        
        shooters: [
        new shooter(0, 0, "down", "white", 10,
        "right", 560, 316, 530, 20),
        new shooter(0, 40, "down", "black", 10,
        "right", 560, 517, 530, 20)],
        shooterDelay: 60,
    
    },
    
    {
        elevators: [],
        
        whitePlayer: new player (15, 100),
        
        whiteBlocks: [
        new block (0, 150, 150, 50),
        new block (450, 500, 150, 50),
        new block (200, 0, 20, 600)],
        
        blackPlayer: new player (555, 100),
        
        blackBlocks: [new block (450, 150, 150, 50),
        new block (0, 500, 150, 50),
        new block (380, 0, 20, 600)],
        
        portal: new portal (284, 500),
        
        zBlocks: [],
        
        cBlocks: [],
        
        teleporters: [
        new teleporter(90, 105, 470, 455, "white", "s"),
        new teleporter(470, 105, 90, 455, "black", "s")],
        
        shooters: [],shooterDelay: 0,
    
    },
    
    {
        
        elevators: [],
        
        whitePlayer: new player (130, 150),
        
        whiteBlocks: [
        new block (0, 250, 300, 50),
        new block (0, 0, 300, 50),
        new block (0, 50, 50, 200),
        new block (250, 50, 50, 200),
        new block (300, 0, 300, 50),
        new block (550, 50, 50, 200),
        new block (275, 300, 25, 300)],
        
        blackPlayer: new player (60, 500),
        
        blackBlocks: [
        new block (0, 550, 250, 50),
        new block (0, 300, 50, 250)],
        
        portal: new portal (330, 500),
        
        zBlocks: [new zblock (300, 250, 300, 50, "white"),],
        
        cBlocks: [new cblock (250, 300, 25, 300),
        new cblock (150, 525, 100, 25)],
        
        teleporters: [
        new teleporter(220, 205, 520, 205, "white", "s"),
        new teleporter(185, 480, 300, 205, "white", "c")],
        
        shooters: [],shooterDelay: 0,
    
    },
    
    {
        elevators: [],
        
        whitePlayer: new player (20, 80),
        
        whiteBlocks: [new block (0, 150, 130, 50),
        new block (130, 0, 20, 200),
        new block (470, 150, 130, 50),
        new block (450, 0, 20, 200),
        new block (300, 400, 150, 50),
        new block (150, 450, 20, 150),
        new block (430, 450, 20, 150),
        new block (150, 450, 60, 20)],
        
        blackPlayer: new player (20, 340),
        
        blackBlocks: [new block (0, 400, 130, 50),
        new block (130, 200, 20, 250),
        new block (470, 400, 130, 50),
        new block (450, 200, 20, 250)],
        
        portal: new portal (280, 500),
        
        zBlocks: [],
        
        cBlocks: [new cblock (150, 400, 150, 50)],
        
        
        teleporters: [
        new teleporter(100, 105, 570, 105, "white", "s"),
        new teleporter(150, 355, 470, 105, "white", "c"),
        new teleporter(100, 355, 570, 355, "black", "s"),
        new teleporter(180, 355, 470, 355, "black", "c")],
        
        shooters: [],shooterDelay: 0,
    
    },

    {
        elevators: [],
        
        whitePlayer: new player (530, 30),
        
        whiteBlocks: [
        new block (0,100,600, 20),
        new block (0, 0,600, 20),
        new block (0, 20,20, 80),
        new block (300, 20,20, 80),
        new block (580, 20,20, 80),
        new block (580, 120,20, 130),
        new block (100, 250,500, 20),
        new block (0, 120,20, 260),
        new block (0, 380,400, 20),
        new block (260, 500, 140, 20)],
        
        blackPlayer: new player (30, 460),
        
        blackBlocks: [
        new block (0, 520, 120, 20),
        new block (0, 400, 20, 120),
        new block (0, 400, 400, 20),
        new block (260, 520, 340, 20),
        new block (120, 580, 140, 20),
        new block (120, 520, 20, 60),
        new block (240, 520, 20, 60),
        new block (260, 360, 140, 20)],
        
        portal: new portal (500, 450),
        
        zBlocks: [],
        
        cBlocks: [new cblock (260, 270, 140, 20),
        new cblock (260, 420, 140, 20),
        new cblock (380, 440, 20, 60),
        new cblock (380, 290, 20, 70)],
        
        teleporters: [
        new teleporter(270, 55, 320, 55, "white", "s"),
        new teleporter(20, 55, 300, 205, "white", "c"),
        new teleporter(140, 335, 300, 455, "white", "t"),
        new teleporter(175, 535, 300, 315, "black", "s")],
        
        shooters: [new shooter(100, 156, "down", "white", 10,
        "right", 400, 100, 80, 20)],
        shooterDelay: 20,
    
    },
    
    {
        teleporters: [],
        
        elevators: [new elevator (100, 200, "white",
        "right", 250),
        new elevator (100, 400, "black",
        "right", 250)],
        
        whitePlayer: new player (20, 140),
        
        whiteBlocks: [new block (0, 200, 100, 50),
        new block (400, 200, 100, 50)],
        
        blackPlayer: new player (20, 330),
        
        blackBlocks: [new block (0, 400, 100, 50),
        new block (400, 400, 100, 50)],
        
        portal: new portal (530, 320),
        
        zBlocks: [],
        
        cBlocks: [],
        
        shooters: [],shooterDelay: 0,
    
    },
    
    {
        elevators: [new elevator (550, 140, "white",
        "left", 300)],
        
        whitePlayer: new player (20, 60),
        
        whiteBlocks: [
        new block (0, 150, 250, 30),
        new block (120, 0, 30, 150),
        new block (120, 180, 30, 370)],
        
        blackPlayer: new player (20, 184),
        
        blackBlocks: [new block (0, 550, 600, 50)],
        
        portal: new portal (270, 500),
        
        zBlocks: [],
        
        cBlocks: [new cblock (70, 430, 50, 120)],
        
        teleporters: [new teleporter(90, 105, 560, 45, "white", "s")],
        
        shooters: [new shooter(10, 220, "down", "white", 10,
        "right", 70, 180, 130, 20),],shooterDelay: 50,
    
    },
    
    {
        teleporters: [],
        
        whitePlayer: new player (20, 30),
        
        whiteBlocks: [new block (0, 100, 80, 500),
        new block (520, 100, 80, 500)],
        
        blackPlayer: new player (550, 330),
        
        blackBlocks: [new block (520, 550, 80, 50),
        new block (0, 550, 80, 50),
        new block (0, 380, 50, 50)],
        
        portal: new portal (450, 350),
        
        zBlocks: [new zblock(468, 150, 52, 50, "black"),
        new zblock(100, 450, 20, 50, "black"),
        new zblock(50, 500, 50, 50, "white")],
        
        cBlocks: [],
        
        shooters: [new shooter(476, 220, "up", "white", 15),
        new shooter(90, 380, "down", "black", 15,
        "right", 300, 0, 530, 20),],
        shooterDelay: 20,
        
        elevators: [
        new elevator (80, 100, "white",
        "right", 390),
        new elevator (470, 550, "black",
        "left", 390),
        new elevator (80, 300, "black",
        "right", 300)],
    
    },
    
];

var reset = function(){
    levelMap[level].whitePlayer.x = levelMap[level].whitePlayer.origX;
    levelMap[level].whitePlayer.y = levelMap[level].whitePlayer.origY;
    levelMap[level].whitePlayer.yvel = 0;
    levelMap[level].whitePlayer.state = true;
    
    levelMap[level].blackPlayer.x = levelMap[level].blackPlayer.origX;
    levelMap[level].blackPlayer.y = levelMap[level].blackPlayer.origY;
    levelMap[level].blackPlayer.yvel = 0;
    levelMap[level].blackPlayer.state = true;
    levelMap[level].portal.playerCount = 0;
    
    levelMap[level].blackPlayer.pauseState = true;
    levelMap[level].whitePlayer.pauseState = true;
    
    for(var i in levelMap[level].zBlocks)
    {
        levelMap[level].zBlocks[i].type = levelMap[level].zBlocks[i].origType;
    }
    
    for(var i in levelMap[level].cBlocks)
    {
        levelMap[level].cBlocks[i].type = "grey";
        levelMap[level].cBlocks[i].picked = false;
    }
    
    for(var i in levelMap[level].shooters)
    {
        levelMap[level].shooters[i].reset();
        levelMap[level].shooters[i].x = levelMap[level].shooters[i].origX;
    }
};

player.prototype.applyCollisions = function(xvel, yvel) {
    
    // white player collision
    for (var i = 0; i < levelMap[level].whiteBlocks.length; i++)     {
        if(this.type === "white")
        {
            if (!rectCollide(this, levelMap[level].whiteBlocks[i])) { continue; }
            if (xvel < 0) {
                this.x = levelMap[level].whiteBlocks[i].x + levelMap[level].whiteBlocks[i].w;
                this.xvel = 0;
            }
            if (xvel > 0) {
                this.x = levelMap[level].whiteBlocks[i].x - this.w;
                this.xvel = 0;
            }
            if (yvel < 0) {
                this.y = levelMap[level].whiteBlocks[i].y + levelMap[level].whiteBlocks[i].h;
                this.yvel = 0;
            }
            if (yvel > 0) {
                this.y = levelMap[level].whiteBlocks[i].y - this.h;
                this.yvel = 0;
                this.jumping = false;
            }
        }
    }

    // black player collision
    for (var i = 0; i < levelMap[level].blackBlocks.length; i++)     {
        if(this.type === "black")
        {
            if (!rectCollide(this, levelMap[level].blackBlocks[i])) { continue; }
            if (xvel < 0) {
                this.x = levelMap[level].blackBlocks[i].x + levelMap[level].blackBlocks[i].w;
                this.xvel = 0;
            }
            if (xvel > 0) {
                this.x = levelMap[level].blackBlocks[i].x - this.w;
                this.xvel = 0;
            }
            if (yvel < 0) {
                this.y = levelMap[level].blackBlocks[i].y + levelMap[level].blackBlocks[i].h;
                this.yvel = 0;
            }
            if (yvel > 0) {
                this.y = levelMap[level].blackBlocks[i].y - this.h;
                this.yvel = 0;
                this.jumping = false;
            }
        }
    }
    
    // player on zblock collision
    for (var i = 0; i < levelMap[level].zBlocks.length; i++) {
        if(this.type === levelMap[level].zBlocks[i].type)
        {
            if (!rectCollide(this, levelMap[level].zBlocks[i])) { continue; }
            if (xvel < 0) {
                this.x = levelMap[level].zBlocks[i].x + levelMap[level].zBlocks[i].w;
                this.xvel = 0;
            }
            if (xvel > 0) {
                this.x = levelMap[level].zBlocks[i].x - this.w;
                this.xvel = 0;
            }
            if (yvel < 0) {
                this.y = levelMap[level].zBlocks[i].y + levelMap[level].zBlocks[i].h;
                this.yvel = 0;
            }
            if (yvel > 0) {
                this.y = levelMap[level].zBlocks[i].y - this.h;
                this.yvel = 0;
                this.jumping = false;
            }
        }
    }
    
    // player on elevator collision
    for (var i = 0; i < levelMap[level].elevators.length; i++) {
        if(this.type === levelMap[level].elevators[i].type)
        {
            if (!rectCollide(this, levelMap[level].elevators[i])) { continue; }
            if (yvel > 0) {
                this.y = levelMap[level].elevators[i].y - this.h;
                this.yvel = 0;
                this.jumping = false;
            }
        }
    }
    
    // player on cblock collision
    for (var i = 0; i < levelMap[level].cBlocks.length; i++) {
        
            if (!rectCollide(this, levelMap[level].cBlocks[i])) { continue; }
            if(!levelMap[level].cBlocks[i].picked)
            {
                levelMap[level].cBlocks[i].type = this.type;
            }
            levelMap[level].cBlocks[i].picked = true;
            if(this.type === levelMap[level].cBlocks[i].type)
            {
            if (xvel < 0) {
                this.x = levelMap[level].cBlocks[i].x + levelMap[level].cBlocks[i].w;
                this.xvel = 0;
            }
            if (xvel > 0) {
                this.x = levelMap[level].cBlocks[i].x - this.w;
                this.xvel = 0;
            }
            if (yvel < 0) {
                this.y = levelMap[level].cBlocks[i].y + levelMap[level].cBlocks[i].h;
                this.yvel = 0;
            }
            if (yvel > 0) {
                this.y = levelMap[level].cBlocks[i].y - this.h;
                this.yvel = 0;
                this.jumping = false;
            }
        }
    }
    
    // black player on white player
    if(this.type === "black" && levelMap[level].whitePlayer.state)
    {
        if (rectCollide(this, levelMap[level].whitePlayer))         {
        if (xvel < 0) {
            this.x = levelMap[level].whitePlayer.x + levelMap[level].whitePlayer.w;
            this.xvel = 0;
        }
        if (xvel > 0) {
            this.x = levelMap[level].whitePlayer.x - this.w;
            this.xvel = 0;
        }
        if (yvel < 0) {
            this.y = levelMap[level].whitePlayer.y + levelMap[level].whitePlayer.h;
            this.yvel = 0;
        }
        if (yvel > 0) {
            this.y = levelMap[level].whitePlayer.y - this.h;
            this.yvel = 0;
            this.jumping = false;
        }
        }
    }
    
    // white player on black player
    if(this.type === "white" && levelMap[level].blackPlayer.state)
    {
        if (rectCollide(this, levelMap[level].blackPlayer))          {
        if (xvel < 0) {
            this.x = levelMap[level].blackPlayer.x + levelMap[level].blackPlayer.w;
            this.xvel = 0;
        }
        if (xvel > 0) {
            this.x = levelMap[level].blackPlayer.x - this.w;
            this.xvel = 0;
        }
        if (yvel < 0) {
            this.y = levelMap[level].blackPlayer.y + levelMap[level].blackPlayer.h;
            this.yvel = 0;
        }
        if (yvel > 0) {
            this.y = levelMap[level].blackPlayer.y - this.h;
            this.yvel = 0;
            this.jumping = false;
        }
        }
    }
    
    // if collided with portal
    if (rectCollide(this, levelMap[level].portal) && this.state)
    {
        levelMap[level].portal.playerCount ++;
        this.state = false;
    }
    
    // bullet
    for (var i = 0; i < levelMap[level].shooters.length; i++) {
        
            if (!bullCollide(this, levelMap[level].shooters[i])) { continue; }
            
            if(this.type === levelMap[level].shooters[i].type)
            {
                reset();
            }
    }
    
    // lever
    for (var i = 0; i < levelMap[level].shooters.length; i++) {
            
            if (leverCollide(this, levelMap[level].shooters[i]))             {
                if(this.type === levelMap[level].shooters[i].type)
                {
                    switch(levelMap[level].shooters[i].lever)
                    {
                        case "left":
                            levelMap[level].shooters[i].x -= 0.5;
                            break;
                            
                        case "right":
                            levelMap[level].shooters[i].x += 0.5;
                            break;
                    }
                }
            }
            
            if (!leverCollide(this, levelMap[level].shooters[i]))             {
                if(this.type === levelMap[level].shooters[i].type)
                {
                    switch(levelMap[level].shooters[i].lever)
                    {
                        case "left":
                            levelMap[level].shooters[i].x += 0.5;
                            break;
                            
                        case "right":
                            levelMap[level].shooters[i].x -= 0.5;
                            break;
                    }
                }
            }
    }
    for (var i = 0; i < levelMap[level].elevators.length; i++) {
            
            if (leverCollide(this, levelMap[level].elevators[i]))             {
                if(levelMap[level].elevators[i].state)
                {
                    this.x = levelMap[level].elevators[i].lX;
                    this.y = levelMap[level].elevators[i].lY - 25;
                }
                
                if(this.type === levelMap[level].elevators[i].type)
                {
                    switch(levelMap[level].elevators[i].lever)
                    {
                        case "left":
                            levelMap[level].elevators[i].x -= 0.5;
                            break;
                            
                        case "right":
                            levelMap[level].elevators[i].x += 0.5;
                            break;
                    }
                }
            }
            
            if (!leverCollide(this, levelMap[level].elevators[i]))             {
                if(this.type === levelMap[level].elevators[i].type)
                {
                    switch(levelMap[level].elevators[i].lever)
                    {
                        case "left":
                            levelMap[level].elevators[i].x += 0.5;
                            break;
                            
                        case "right":
                            levelMap[level].elevators[i].x -= 0.5;
                            break;
                    }
                }
            }
    }
    
    this.teleAnim /= 1.05;
    
    // player on teleporter collision
    for (var i = 0; i < levelMap[level].teleporters.length; i++)     {
        if(this.type === levelMap[level].teleporters[i].type)
        {
            if (rectCollide(this, levelMap[level].teleporters[i]) && !levelMap[level].teleporters[i].state)
            {
                levelMap[level].teleporters[i].delay ++;
                
                this.teleAnim += 2.35;
                
                if(levelMap[level].teleporters[i].delay >= 60)
                {
                    this.x = levelMap[level].teleporters[i].x1;
                    this.y = levelMap[level].teleporters[i].y1;
                    levelMap[level].teleporters[i].state = true;
                }
            }
            
            if (rectCollide2(this, levelMap[level].teleporters[i]) && !levelMap[level].teleporters[i].state)
            {
                levelMap[level].teleporters[i].delay ++;
                
                this.teleAnim += 2.35;
                
                if(levelMap[level].teleporters[i].delay >= 60)
                {
                    this.x = levelMap[level].teleporters[i].x;
                    this.y = levelMap[level].teleporters[i].y;
                    levelMap[level].teleporters[i].state = true;
                }
            }
            
            if(!rectCollide2(this, levelMap[level].teleporters[i]) && !rectCollide(this, levelMap[level].teleporters[i]))
            {
                levelMap[level].teleporters[i].delay = 0;
                levelMap[level].teleporters[i].state = false;
            }
        }
    }
    
    if(this.x <= 0)
    {
        this.x = 0;
    }
    
    if(this.x >= width - this.w)
    {
        this.x = width - this.w;
    }
    
    // if past borders reset
    if(this.y >= height + this.h)
    {
       reset();
    }
    
    if(keys[82])
    {
        reset();
    }
    
};
portal.prototype.draw = function() {
    
    noStroke();
    for(var i = 0; i < this.particles.x.length; ++i)
    {
        pushMatrix();
        translate(this.particles.x[i], this.particles.y[i]);
        rotate(this.particles.r[i]);
        fill(241, 176, 81);
        ellipse(0, this.particles.upAmount[i], this.particles.s[i] + 2, this.particles.s[i] + 2);
        fill(209, 144, 52);
        ellipse(0, this.particles.upAmount[i], this.particles.s[i] - 2, this.particles.s[i] - 2);
        popMatrix();
        
        this.particles.s[i] -= 2;
        this.particles.upAmount[i] += this.particles.s[i] / 12;
        
        if(this.particles.s[i] <= 0)
        {
            this.particles.x[i] = this.x + this.w / 2;
            this.particles.y[i] = this.y + this.h / 2;
            this.particles.s[i] = random(0, this.w);
            this.particles.r[i] = random(0, 360);
            this.particles.upAmount[i] = 0;
        }
        
    }
    
    if(this.particles.x.length <= 20)
    {
        this.particles.x.push(this.x + this.w / 2);
        this.particles.y.push(this.y + this.h / 2);
        this.particles.s.push(random(0, this.w));
        this.particles.r.push(random(0, 360));
    }
    
    Portal(this.x + 20, this.y + 20, this.w / 92, this.r);
    this.r ++;
    
    if(this.playerCount >= 2)
    {
        this.playerCount = 0;
        reset();
        level ++;
    }
};

//block apply Collision
block.prototype.applyCollisions = function(){
    // bullet
    for (var i = 0; i < levelMap[level].shooters.length; i++) {
        
            if (!bullCollide(this, levelMap[level].shooters[i])) { continue; }
            
            if(this.type === levelMap[level].shooters[i].type)
            {
                levelMap[level].shooters[i].reset();
            }
    }
};
cblock.prototype.applyCollisions = function(){
    
    // bullet
    for (var i = 0; i < levelMap[level].shooters.length; i++) {
        
            if (!bullCollide(this, levelMap[level].shooters[i])) { continue; }
            
            if(!this.picked)
            {
                this.type = levelMap[level].shooters[i].type;
                this.picked = true;
            }
            
            if(this.type === levelMap[level].shooters[i].type)
            {
                levelMap[level].shooters[i].reset();
            }
    }
};
zblock.prototype.applyCollisions = function(){
    // bullet
    for (var i = 0; i < levelMap[level].shooters.length; i++) {
        
            if (!bullCollide(this, levelMap[level].shooters[i])) { continue; }
            
            if(this.type === levelMap[level].shooters[i].type)
            {
                levelMap[level].shooters[i].reset();
            }
    }
};

// backdrop
var backdrop = function(){
    
    if(level <= 5 && level >= 0)
    {
        bg = "store";
    }
    if(level >= 6 && level <= 12)
    {
        bg = "kitchen";
    }
    
    if(level >= 12)
    {
        bg = "window";
    }
    
    switch(bg)
    {
        case "kitchen":
            kitchenbg();
            break;
            
        case "store":
            grocerybg();
            break;
            
        case "window":
            windowbg();
            break;
    }
    
    
    switch(level)
    {
        case 0:
            createText("ARROW KEYS TO MOVE\nHARRY", 21, 140, 155, color(235, 151, 61), -5);
            
            createText("WASD KEYS TO MOVE\nRESE", 21, 467, 155, color(92, 46, 4), 5);
            
            break;
            
        case 1:
            createText("EACH PLAYER CAN ONLY GO ON THEIR OWN SUBSTANCE", 21, 300, 95, color(112, 55, 1), 0);
            
            break;
            
        case 2:
            createText("BUT, YOU CAN JUMP ON EACH OTHERS HEADS\nISN'T THAT JUST ADORABLE! :)", 19, 300, 95,color(112, 55, 1), 0);
            
            break;
            
        case 4:
            createText("IF YOU EVER GET STUCK\nPRESS [R] TO RESTART", 21, 300, 220, color(112, 55, 1), 0);
            break;
            
        case 5:
            createText("CLICK [SPACE] TO SWITCH THE SWITCHEROO SUBSTANCE\n", 21, 300, 105, color(112, 55, 1), 0);
            
            break;
            
        case 7:
            createText("FIRST TO TOUCH A BLOCK WITH IT'S SUBSTANCE...\nDO I REALLY NEED TO EXPLAIN?", 21, 300, 550, color(247, 214, 158), 0);
            
            break;
            
        case 10:
            createText("THESE.. UM.. BASICALLY THEY KILL YOU!\nBRO, LIGHT RUNNER MADE THOSE LOOK TOO TASTY!", 21, 300, 550, color(247, 214, 158), 0);
            
            break;
            
        case 12:
            createText("UM..\nJUST PUT RESE OVER THAT SWITCH...", 21, 300, 505, color(77, 140, 222), 0);
            
            break;
            
        case 15:
            createText("THESE ARE\nPORTALS", 21, 300, 305, color(0, 0, 0), 0);
            
            break;
            
        case 19:
            createText("THESE ARE COOL LITTLE ELEVATOR THINGS!\nISAAC EMERALD GOT BORED AND JUST PUT THEM IN HERE\nCAUSE HE'S AWESOME!", 17, 300, 510, color(77, 140, 222), 0);
            
            break;
    }
    
    noStroke();
};

// compile full game
var compileGame = function(){
    
    backdrop();
    
    if (level <= 21)
    {
    for(var i in levelMap[level].whiteBlocks)
    {
        levelMap[level].whiteBlocks[i].draw();
        levelMap[level].whiteBlocks[i].type = "white";
        levelMap[level].whiteBlocks[i].applyCollisions();
    }
    
    for(var i in levelMap[level].blackBlocks)
    {
        levelMap[level].blackBlocks[i].draw();
        levelMap[level].blackBlocks[i].type = "black";
        levelMap[level].blackBlocks[i].applyCollisions();
    }
    
    for(var i in levelMap[level].cBlocks)
    {
        levelMap[level].cBlocks[i].draw();
        levelMap[level].cBlocks[i].applyCollisions();
    }
    
    for(var i in levelMap[level].zBlocks)
    {
        levelMap[level].zBlocks[i].draw();
        levelMap[level].zBlocks[i].applyCollisions();
    }
    
    for(var i in levelMap[level].teleporters)
    {
        levelMap[level].teleporters[i].draw();
    }
    
    for(var i in levelMap[level].shooters)
    {
        levelMap[level].shooters[i].d = levelMap[level].shooterDelay;
        levelMap[level].shooters[i].draw();
    }
    
    levelMap[level].whitePlayer.draw();
    levelMap[level].whitePlayer.update();
    levelMap[level].whitePlayer.applyCollisions();
    levelMap[level].whitePlayer.type = "white";
    
    levelMap[level].blackPlayer.draw();
    levelMap[level].blackPlayer.update();
    levelMap[level].blackPlayer.applyCollisions();
    levelMap[level].blackPlayer.type = "black";
    
    
    for(var i in levelMap[level].elevators)
    {
        levelMap[level].elevators[i].draw();
    }
    
    
    levelMap[level].portal.draw();
    
    } else
    {
        background(194, 129, 85);
        createText("THANK YOU FOR PLAYING!!\n\nTHIS IS THE LAST PROGRAM THAT ISAAC EMERALD\nWILL BE WORKING ON AND IM HONORED\nTO HAVE BEEN ABLE TO WORK ON IT WITH HIM!\n\nALTHOUGH WE DIDN'T GET TO FULLY FINISH\nIT HOW WE WANTED\nWE HAD A TON OF FUN MAKING IT AND ARE PLEASED\nWITH HOW IT CAME OUT\n\nISAAC EMERALD  X  LIGHT RUNNER\n\nGOODBYE ISAAC! <3", 22, 300, 300, color(0, 0, 0), 0);
    }
    
};

draw = function() {
    
    cursor(ARROW);
    textFont(createFont("Tahoma"));
    textAlign(CENTER, CENTER);
    loadImages();
    
    noStroke();
    
    switch(scene)
    {
        case "menu":
        grocerybg();
        
        fill(255, 255, 255, 180);
        rect(0,-300,600,580, 100);
        
        textSize(70);
        
        fill(0, 0, 0, 150);
        text("HARRY\nAND\nRESE", 300, 140);
        text("HARRY\nAND\nRESE", 300, 149);
        text("HARRY\nAND\nRESE", 295, 140);
        text("HARRY\nAND\nRESE", 295, 149);
        text("HARRY\nAND\nRESE", 306, 149);
        text("HARRY\nAND\nRESE", 306, 140);
        fill(255, 255, 255);
        text("HARRY\nAND\nRESE", 300, 144);
        text("HARRY\nAND\nRESE", 300, 142);
        text("HARRY\nAND\nRESE", 300, 146);
        text("HARRY\nAND\nRESE", 297, 142);
        text("HARRY\nAND\nRESE", 297, 146);
        text("HARRY\nAND\nRESE", 303, 146);
        
        fill(237, 164, 95);
        text("HARRY", 300, 59);
        fill(150, 83, 45);
        text("AND", 300, 144);
        fill(69, 31, 5);
        text("RESE", 300, 229);
        
        createText("ISAAC EMERALD", 28, 150, 560, color(127, 224, 142), 0);
        createText("LIGHT RUNNER", 28, 450, 560, color(230, 192, 69), 0);
        createText("X", 28, 300, 560, color(255, 255, 255), 0);
        
        chocolate(391, 192, 0.24);
        
        peanutbutter(116, -8, 0.40);
        
        Play.draw();
        How.draw();
        Cred.draw();
            break;
            
        case "how":
        
        kitchenbg();
        
        fill(255, 255, 255, 150);
        rect(0, 0, 600, 600);
        
        createText("THE GAME HAS INSTRUCTIONS\n AS YOU GO! \nPRESS PLAY TO GET STARTED", 40, 300, 300, color(0, 0, 0), 0);
        
        BackButton.draw();
            
            break;
            
        case "cred":
            
        windowbg();
        
        fill(255, 255, 255, 150);
        rect(0, 0, 600, 600);
        
        createText("THIS GAME WAS CREATED\nBY SOME REALLY COOL KA\nPEOPLE THAT YOU LOVE, ADORE, RESPECT,\nAND SOME OTHER NICE STUFF...\n\n1. LIGHT RUNNER\n2. ISAAC EMERALD", 21, 300, 300, color(0, 0, 0), 0);
        
        BackButton.draw();
            
            break;
        
        case "game":
        compileGame();
            break;
    }
    
    clicked = false;
};
