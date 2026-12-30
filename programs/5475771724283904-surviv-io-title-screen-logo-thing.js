/***
 * Oh, small bonus piece of material. On surviv.io the real game, there are now 2 islands. One for unregistered, and one for registered. I was the one who gave the Surviv team the idea for it :D, so your welcome! We now have less hackers as a result.
 * 
 * 
 * AND BOTS!!! DONt Vote this UP!!
***/

for (var i = 0; i < 600; i++) {
            stroke(lerpColor(color(105, 158, 69), color(8, 8, 8), i/600));
            strokeWeight(6);
            line(0, i, 600, i);
        }

    pushMatrix();
        translate(250,155);
        stroke(63, 84, 49);
        strokeWeight(10);
        fill(179, 152, 77);
        ellipse(0,0,300,300);
        for (var i = 0; i < 109; i+=8) {
            noStroke();
            fill(245, 207, 130,20);
            ellipse(0,0,186+i,183+i);
        }
        
        stroke(63, 84, 49);
        strokeWeight(10);
        fill(179, 152, 77);
        ellipse(100,120,80,80);
        ellipse(-100,120,80,80);
        
        for (var i = 0; i < 37; i+=5) {
            noStroke();
            fill(240, 211, 125,10);
            ellipse(100,120,40+i,40+i);
            ellipse(-100,120,40+i,40+i);
        }
        
        fill(63, 84, 49);
        
        triangle(0,0,110,-50,110,50);
        triangle(0,0,-50,110,50,110);
        triangle(0,0,-110,50,-110,-50);
        triangle(0,0,50,-110,-50,-110);    
        arc(0,-110,100,20,-180,0);
        arc(110,0,20,100,-90,90);
        arc(0,110,100,20,0,180);
        arc(-110,0,20,100,90,270);
        fill(232, 188, 121);
        ellipse(0,0,75,75);
        
        fill(63, 84, 49);
        ellipse(0,0,35,35);
        
    
    popMatrix();
    
    rectMode(CENTER);
    stroke(255, 255, 255);
    noFill();
    rect(250,500-80,450,100);
    
    textFont(createFont("Comic Sans MS"),90);
    textAlign(CENTER,CENTER);
    fill(240,240,240);
    text("Surviv    ",250,500-83);
    fill(255, 207, 15);
    text("         .io",250,500-83);     