/**
        Kawaii Death Star

    My second kawaii-style art! :3
    
    NOTE: I used the star layout from
    my previous sun and moon art.
    
    Sub?
    https://www.khanacademy.org/computer-programming/firebrands-subpage/6006117141757952
    
    10/27/24: How DiD thIS mAKE It tO 2nD oN THe HoTLIsT?!?
    Later that day: WHAT?!?! FIRST PLACE?!?! HOOOOOOOWWWW?!?!
*/
{
    
    //The space background
    noStroke();
    fill(41, 25, 97);
    rect(0,0,400,400);
    
    //The stars' glow
    var starColor = color(0, 126, 255, 40);
    var transparency = alpha(starColor);
    fill(254, 255, 186, transparency);
    ellipse(26,321,20,20);
    ellipse(51,244,20,20);
    ellipse(361,368,20,20);
    ellipse(329,223,20,20);
    ellipse(316,400,20,20);
    ellipse(189,343,20,20);
    ellipse(152,300,20,20);
    ellipse(194,387,20,20);
    ellipse(78,345,20,20);
    pushMatrix();
    translate(0,-200);
    ellipse(26,321,20,20);
    ellipse(51,244,20,20);
    ellipse(361,368,20,20);
    ellipse(329,223,20,20);
    ellipse(316,400,20,20);
    ellipse(189,343,20,20);
    ellipse(152,300,20,20);
    ellipse(194,387,20,20);
    ellipse(78,345,20,20);
    popMatrix();
    
    //The stars
    fill(254, 255, 186);
    ellipse(26,321,7,7);
    ellipse(51,244,7,7);
    ellipse(361,368,7,7);
    ellipse(329,223,7,7);
    ellipse(316,400,7,7);
    ellipse(189,343,7,7);
    ellipse(152,300,7,7);
    ellipse(194,387,7,7);
    ellipse(78,345,7,7);
    pushMatrix();
    translate(0,-200);
    ellipse(26,321,7,7);
    ellipse(51,244,7,7);
    ellipse(361,368,7,7);
    ellipse(329,223,7,7);
    ellipse(316,400,7,7);
    ellipse(189,343,7,7);
    ellipse(152,300,7,7);
    ellipse(194,387,7,7);
    ellipse(78,345,7,7);
    popMatrix();

    //The death star shape
    stroke(145, 145, 145);
    strokeWeight(5);
    fill(115, 115, 115);
    ellipse(200,200,300,300);
    
    //The death star details
    noFill();
    arc(203,200,1,300,101,259);
    arc(179,200,86,300,101,259);
    arc(230,200,86,300,289,430);
    arc(163,200,187,300,133,228);
    arc(248,200,177,300,322,400);
    arc(204,209,300,-101,181,344);
    
    //The death star's shadow/highlight
    var shadowColor = color(50, 126, 255, 80);
    var transparencyb = alpha(shadowColor);
    stroke(90, 90, 90, transparencyb);
    strokeWeight(67);
    arc(233,214,168,192,359,461);
    strokeWeight(37);
    arc(240,223,168,192,359,461);
    var lightColor = color(50, 126, 255, 80);
    var transparencyc = alpha(lightColor);
    stroke(160, 160, 160, transparencyc);
    strokeWeight(67);
    arc(170,193,168,215,557,626);
    strokeWeight(37);
    arc(163,182,168,215,557,626);
    
    //The death star laser
    strokeWeight(5);
    stroke(99, 99, 99);
    fill(82, 82, 82);
    ellipse(133,161,79,109);
    stroke(0, 194, 26);
    line(160,200,116,148);
    line(137,110,116,148);
    line(97,178,116,148);
    noStroke();
    fill(25, 191, 0);
    ellipse(117,153,20,20);
    fill(34, 255, 0);
    ellipse(117,153,15,15);
    fill(167, 255, 153);
    ellipse(117,153,10,10);
    
    //The death star's eyes
    noStroke();
    fill(0, 0, 0);
    ellipse(238,257,20,20);
    ellipse(299,246,20,20);
    fill(186, 255, 199);
    ellipse(235,252,8,8);
    ellipse(295,243,8,8);

    //The death star's cheeks
    noStroke();
    fill(237, 145, 214);
    ellipse(230,287,20,10);
    ellipse(315,268,20,10);
    
    //The death star's mouth;
    fill(51, 51, 51);
    ellipse(275,288,10,10);
    
    //The text
    fill(0, 207, 7);
    textFont(createFont("cursive"),22);
    text("That's no moon...",196,359,200,2000);
    fill(152, 255, 145);
    text("That's no moon...",195,357,200,2000);
    
    
    
    
}
//150 lines. Decent?