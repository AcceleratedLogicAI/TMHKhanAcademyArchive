smooth();

var g = createGraphics(200, 200, JAVA2D);
    
    g.smooth();
    g.background(0, 0, 0);
    g.noStroke();
    
    //main eye
    g.fill(0, 0, 255);
    g.ellipse(100, 100, 200, 200);


    g.angleMode = 'degrees';

    //removal
    g.noStroke();
    g.fill(0, 0, 0);
    g.ellipse(100, 100, 132, 132);
    
    g.rectMode(CENTER);
    for(var i = 0; i < 360; i += 15) {
        g.pushMatrix();
        g.translate(100, 100);
        g.rotate(i);
        g.rect(89, 0, 13, 9, 10);
        g.rect(80, 0, 28, 4);
        g.popMatrix();
    }
    
var outerRim = g.get();


var g = createGraphics(200, 200, JAVA2D);

    g.background(255);
    for(var i = 0; i < 1000; i ++) {
        g.stroke(random(100, 200), 50);
        g.strokeWeight(random(50));
        g.point(random(300), random(300));
    }
    g.filter(BLUR, 9);
    for(var i = 0; i < 5500; i ++) {
        g.stroke(random(0, 255), 190);
        g.strokeWeight(random(0.5,1.5));
        g.point(random(300), random(300));
    }
    g.filter(BLUR, 1.1);

var outerEyeDetail = g.get();

outerEyeDetail.mask(outerRim);

background(0, 0, 0);
image(outerEyeDetail, 0, 0);

//red glow

for(var i = 0; i < 140; i ++) {
    fill(199, 0, 0, 5);
    ellipse(100, 100, i, i);
}