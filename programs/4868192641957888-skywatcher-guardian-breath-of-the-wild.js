background(112, 200, 235);
//Guardian{
        pushMatrix();
        translate(300,300);
        rotate(-180);
        scale(0.8);
        translate(-300,-300);
        fill(46,43,46);
        ellipse(300,214,160,20);
    //MiddleSection{
        fill(56,53,56);
        stroke(66,63,66);
        strokeWeight(3);
        ellipse(300,208,129,13);
        rect(275,100,45,120,8);//}
    //Head{
        //HeadShape{
        fill(66,63,66);
        stroke(56,53,56);
        rect(260,90,80,20,10);
        rect(270,50,60,90,10);
        rect(255,60,10,80,10);
        rect(335,60,10,80,10);
        
        noFill();
        strokeWeight(10);
        arc(300,135,80,20,0,180);
        
        stroke(222, 20, 118);
        strokeWeight(3);
        ellipse(290,72,10,10);
        ellipse(295,64,8,8);
        ellipse(289,58,6,6);
        
        ellipse(280,120,8,8);
        ellipse(287,124,8,8);
        ellipse(294,128,8,8);
        ellipse(282,130,8,8);
        
        stroke(158,135,95);
        strokeWeight(1.5);
        ellipse(290,72,10,10);
        ellipse(295,64,8,8);
        ellipse(289,58,6,6);
        
        ellipse(280,120,8,8);
        ellipse(287,124,8,8);
        ellipse(294,128,8,8);
        ellipse(282,130,8,8);//}
        //Ears{
            fill(66,63,66);
            noStroke();
            rect(220,85,35,35);
            arc(222,103,20,35,-270,-90);
            quad(220,120,230,130,240,130,250,120);
            
            stroke(56,53,56);
            strokeWeight(3);
            
            beginShape();
            vertex(220,87);
            vertex(230,75);
            vertex(240,70);
            vertex(241,72);
            vertex(242,74);
            vertex(243,76);
            vertex(243,75);
            vertex(245,78);
            vertex(246,79);
            vertex(247,80);
            vertex(248,81);
            vertex(250,82);
            vertex(252,83);
            vertex(254,84);
            vertex(255,87);
            endShape();
            
            pushMatrix();
            translate(600,200);
            rotate(180);
            fill(66,63,66);
            noStroke();
            rect(220,85,35,35);
            arc(222,103,20,35,-270,-90);
            quad(220,120,230,130,240,130,250,120);
            
            stroke(56,53,56);
            strokeWeight(3);
            
            beginShape();
            vertex(220,87);
            vertex(230,75);
            vertex(240,70);
            vertex(241,72);
            vertex(242,74);
            vertex(243,76);
            vertex(243,75);
            vertex(245,78);
            vertex(246,79);
            vertex(247,80);
            vertex(248,81);
            vertex(250,82);
            vertex(252,83);
            vertex(254,84);
            vertex(255,87);
            endShape();
            popMatrix();//}
        //EarsHighlights{
            stroke(222, 20, 118);
            noFill();
            strokeWeight(5);
            ellipse(232,101,20,20);
            ellipse(368,100,20,20);
            line(238,91,252,91);
            line(238,110,252,110);
            line(365,90,348,90);
            line(365,109,348,109);
            
            strokeWeight(3);
            line(255,89,255,112);
            line(345,88,345,112);
            
            stroke(158, 135, 95);
            noFill();
            strokeWeight(3);
            ellipse(232,101,20,20);
            ellipse(368,100,20,20);
            line(238,91,252,91);
            line(238,110,252,110);
            line(365,90,348,90);
            line(365,109,348,109);
            
            strokeWeight(2);
            line(255,89,255,112);
            line(345,88,345,112);//}
        //Eye{
            stroke(222,20,118);
            strokeWeight(10);
            noFill();
            ellipse(300,100,40,40);
            
            stroke(158, 135, 95);
            strokeWeight(5);
            ellipse(300,100,38,38);
            
            fill(67, 194, 240);
            stroke(0, 66, 120);
            strokeWeight(2.5);
            ellipse(300,100,33,33);
            
            fill(173, 226, 255);
            noStroke();
            ellipse(300,102,20,20);//}//}
    //RightLeg1{
    fill(255, 240, 240);
    stroke(207, 164, 83);
    strokeWeight(3);
    quad(187,330,190,335,190,355,180,351);
    quad(183,325,185,330,185,350,175,346);
    quad(168,320,180,325,180,345,170,341);
    quad(160,310,170,315,170,335,160,332);
    quad(150,300,160,305,160,325,150,322);
    quad(140,290,150,295,150,315,140,312);
    quad(130,280,140,285,140,305,130,302);
    quad(120,270,130,274,130,295,120,292);
    quad(110,260,120,264,120,285,110,282);
    quad(100,253,110,256,110,280,100,277);
    quad(90,247,100,249,100,274,90,272);
    quad(80,249,90,247,90,272,80,272);
    quad(65,258,80,250,80,274,70,278);//}
    //LeftLeg1{
    quad(413,330,410,335,410,355,420,351);
    quad(417,325,415,330,415,350,425,346);
    quad(432,320,420,325,420,345,430,341);
    quad(440,310,430,315,430,335,440,332);
    quad(450,300,440,305,440,325,450,322);
    quad(460,290,450,295,450,315,460,312);
    quad(470,280,460,285,460,305,470,302);
    quad(480,270,470,275,470,295,480,292);
    quad(490,260,480,265,480,285,490,282);
    quad(500,253,490,256,490,280,500,277);
    quad(510,247,500,249,500,274,510,272);
    quad(520,249,510,247,510,272,520,272);
    quad(535,258,520,250,520,274,530,278);//}
    //Copters{
    fill(76,73,76);
    stroke(66,63,66);
    strokeWeight(2);
    rect(553,350,5,60,10);
    rect(43,350,5,60,10);
    
    stroke(215,210,210);
    strokeWeight(10);
    noFill();
    arc(555,395,5,1,-180,0);
    arc(45,395,5,1,-180,0);
    
    fill(195,190,190);
    strokeWeight(2);
    quad(550,400,550,390,480,370,480,410);
    arc(481,390,90,39,90,270);
    
    quad(40,400,40,390,-30,370,-30,410);
    arc(-29,390,90,39,90,270);
    
    quad(560,400,560,390,630,380,630,420);
    arc(629,400,90,39,-90,90);
    
    quad(50,400,50,390,120,380,120,420);
    arc(119,400,90,39,-90,90);
    
    fill(225,220,220);
    quad(550,396,550,397,480,376,480,392);
    arc(480,384,63,15,90,270);
    
    quad(40,396,40,397,-30,376,-30,392);
    arc(-30,384,63,15,90,270);
    
    pushMatrix();
    translate(300,399);
    rotate(180);
    translate(-300,-395);
    quad(550,396,550,397,480,376,480,392);
    arc(480,384,63,15,90,270);
    
    quad(40,396,40,397,-30,376,-30,392);
    arc(-30,384,63,15,90,270);
    popMatrix();//}
    //CopterWind{
    //}
    //CoptersBottoms{
        fill(66,63,66);
        stroke(56,53,56);
        
        pushMatrix();
        translate(300,300);
        rotate(-180);
        translate(-300,-300);
        translate(-30,8);
        
        beginShape();
        vertex(100,340);
        vertex(50,340);
        vertex(48,300);
        vertex(40,250);
        vertex(41,248);
        vertex(42,246);
        vertex(45,245);
        vertex(55,250);
        vertex(70,240);
        vertex(71,239);
        vertex(73,238);
        vertex(75,237);
        vertex(77,237);
        vertex(82,238);
        vertex(84,240);
        vertex(90,245);
        vertex(94,248);
        vertex(100,244);
        vertex(102,243);
        vertex(103,242);
        vertex(106,243);
        vertex(108,245);
        vertex(100,300);
        vertex(100,340);
        endShape();
        popMatrix();
        
        pushMatrix();
        translate(300,300);
        rotate(-180);
        translate(-300,-300);
        translate(480,8);
        beginShape();
        vertex(100,340);
        vertex(50,340);
        vertex(48,300);
        vertex(40,250);
        vertex(41,248);
        vertex(42,246);
        vertex(45,245);
        vertex(55,250);
        vertex(70,240);
        vertex(71,239);
        vertex(73,238);
        vertex(75,237);
        vertex(77,237);
        vertex(82,238);
        vertex(84,240);
        vertex(90,245);
        vertex(94,248);
        vertex(100,244);
        vertex(102,243);
        vertex(103,242);
        vertex(106,243);
        vertex(108,245);
        vertex(100,300);
        vertex(100,340);
        endShape();
        popMatrix();//}
    //CopterHighlights{
        fill(222,20,118);
        stroke(158,135,95);
        
        pushMatrix();
        translate(300,311);
        rotate(-180);
        translate(-300,-300);
        
        line(33,355,45,340);
        line(46,340,42,330);
        line(42,325,55,315);
        line(52,310,47,300);
        
        line(555,355,544,332);
        line(550,332,570,320);
        line(570,320,560,310);
        line(553,310,565,290);
        
        ellipse(45,340,10,10);
        ellipse(40,325,10,10);
        ellipse(55,315,10,10);
        ellipse(43,295,10,10);
        
        ellipse(545,335,10,10);
        ellipse(570,320,10,10);
        ellipse(555,305,10,10);
        ellipse(565,290,10,10);
        popMatrix();
        
        fill(222,20,118);
        noStroke();
        ellipse(45,250,55,15);
        ellipse(555,250,55,15);
        
        fill(66,63,66);
        stroke(56,53,56);
        ellipse(45,246,51,13);
        ellipse(555,246,51,13);
        
        fill(67, 194, 240);
        noStroke();
        ellipse(45,245,35,8);
        ellipse(555,245,35,8);
        
        fill(167,214,250);
        ellipse(555,245,20,6);
        ellipse(45,245,20,6);//}
    //Bod{
        fill(46,34,46);
        noStroke();
        quad(220,220,380,220,420,350,180,350);
        arc(300,348,240,30,0,180);
        ellipse(234,346,50,50);
        ellipse(320,350,60,60);
        ellipse(190,340,50,50);
        ellipse(410,350,60,60);//}    
    //BodHighlights{
        fill(158, 135, 95);
        quad(220,220,380,220,408,310,193,310);
        arc(300,310,210,20,0,180);
        
        stroke(222,20,118);
        noFill();
        strokeWeight(10);
        arc(300,215,152,10,0,180);
        arc(300,300,205,15,0,180);
        arc(290,270,20,40,-180,0);    
        arc(270,270,20,40,0,180);
        arc(250,270,20,40,-180,0);
        arc(230,270,20,40,0,180);
        arc(216,280,10,60,-160,0);
        arc(310,270,20,40,0,180);
        arc(330,270,20,40,-180,0);
        arc(350,270,20,40,0,180);
        arc(370,270,20,40,-180,0);
        arc(385,270,10,40,0,180);
        line(390,260,390,270);
        line(210,270,206,280);
    
        strokeWeight(5);
        arc(290,260,40,50,-180,0);
        arc(250,260,40,50,-180,0);
        arc(217,260,23,50,-90,0);
        arc(330,260,40,50,-180,0);
        arc(370,260,40,50,-180,0);

        stroke(222,20,118);
        fill(255,186,82);
        line(280,320,280,330);
        line(320,320,320,325);
        line(290,340,320,325);
    
        stroke(222,20,118);
        fill(255,186,82);
        ellipse(280,338,20,20);
        ellipse(320,333,15,15);
        ellipse(280,357,10,10);
        ellipse(320,355,30,30);
        ellipse(392,340,15,15);
        ellipse(234,350,18,18);
    
        fill(46,34,46);
        stroke(222,20,82);
        strokeWeight(2);
        ellipse(280,338,8,8 );//}
    //Rocks{
        fill(138, 138, 138);
        stroke(168, 118, 42);
        strokeWeight(5);
        pushMatrix();
        translate(300,300);
        rotate(29);
        translate(-300,-300);
        ellipse(212,388,24,36);
        
        translate(300,300);
        rotate(-52);
        translate(-300,-300);
        ellipse(397,387,26,43);
        popMatrix();//}
    popMatrix();//}        
