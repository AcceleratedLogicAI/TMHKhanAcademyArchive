/**
Spin-off of https://www.khanacademy.org/computer-programming/shooting-star/6433375473025024

    Demonstrating encapsulation and isolation of the different tasks.
    
*/
var meteors = [];

function MTR(){
    randomSeed(millis());
    return {x:random(30, 800), y:random(-350, -20),
           dx:random(-1.4, -0.8), dy:random(2, 2.5)};
}

var foreground = (function(){
    background(255, 0);
    noStroke();
    fill(0);
    rect(0, 390, 400, 20);
    rect(0, 330, 60, 80);
    rect(0, 360, 133, 40);
    quad(0, 300, 40, 300, 70, 340, 0, 340);
    quad(0, 345, 130, 345, 140, 370, 0, 370);
    rect(145, 330, 25, 80);
    triangle(156, 300, 175, 340, 139, 340);
    rect(170, 382, 60, 20);
    rect(185, 370, 80, 30);
    quad(190, 340, 260, 340, 255, 400, 197, 400);
    quad(193, 310, 257, 310, 267, 340, 183, 340);
    rect(200, 385, 200, 10); 
    rect(80, 330, 10, 50);
    rect(235, 295, 10, 50);
    fill(20, 150, 210);
    rect(200, 344, 14, 16);
    rect(152, 350, 10, 14);
    triangle(40, 315, 50, 330, 30, 330);
    fill(250, 220, 80);
    rect(115, 375, 10, 10);
    strokeWeight(1.5);
    stroke(0);
    line(40, 315, 40, 330);
    line(120, 375, 120, 385);
    line(207, 340, 207, 360);
    line(268, 373, 268, 390);
    line(274, 373, 274, 390);
    line(260, 376, 277, 376);
    line(260, 380, 277, 380);
    line(200, 352, 215, 352);
    line(110, 380, 126, 380);
    strokeWeight(1);
    return get(0, 280, 400, 120);
})();

var setting = (function(){
    background(250, 200, 140);
    noStroke();
    for (var i=0; i<0.8; i+=0.1){
        fill(lerpColor(0xFFFCC080, 0xFFA000FF, i));
        rect(0, i*600, 400, 80);
    }
    filter(BLUR, 30);
    return get();
})();

var stars = function(a){
    var save = random(9999999);
    stroke(color(255, a));
    randomSeed(10);
    
    for (var i=50; i--;){
        strokeWeight(random(0.1, 1.8));
        point(random(400), random(400));
    }
};

var clouds = function(a){
    var save = random(9999999);
    randomSeed(20);
    for (var c=40; c--;){
        var cy = random(5, 380);
        var cx = random(40, 340);
        var w = random(40, 280);
        var h = random(2, 6);
        var d = (random(1)<0.5)?a:-a;
        var lc = constrain((cy-100)/300, 0, 1);
        fill(lerpColor(0xFFFCC080, 0xFFA000FF, lc));
        rect(cx+d, cy, w, h);
    }
    randomSeed(save);        
};

var sunset = function(){
    var f4 = frameCount/4 + 100;
    fill(255, 220, 180, 180);
    noStroke();
    ellipse(200, f4, 180, 180);
    fill(255, 210, 0, 50);
    ellipse(200, f4, 210, 210 );
    ellipse(200, f4, 240, 240 );
    ellipse(200, f4, 280, 280 );
    ellipse(200, f4, 320, 320 );
    if (f4>300){
        fill(0, 30, 80, f4-300);
        rect(0, 0, 400, 400);
        if (f4>400){
            stars(f4-400);
        }
     }
    
};

var meteorites = function(){
    if (meteors.length<50 && (frameCount%100)<3){
        meteors.push(MTR());
    }
    noStroke();
    fill(255);
    for (var m=meteors.length; m--;){
        var mr = meteors[m];
        mr.x += mr.dx;
        mr.y += mr.dy;
        var z = sqrt(mr.y)/4 + 1;
        ellipse(mr.x, mr.y, z, z);
        if (mr.y>440){
            meteors[m] = MTR();
        }
    }
};

draw = function() {
    if (frameCount<2000){
        image(setting, 0, 0);
        sunset();
        clouds(frameCount/2);
    }else{
        background(0, 30, 80);
        stars(255);
        meteorites();
    }
    image(foreground, 0, 280);
};