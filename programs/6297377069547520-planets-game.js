/**
PLANETS

(I know this is a weird concept)


**/
//Code {
var scene = 0;
var rot = 0;
var lcloudx = 50;
var lcloudy = 350;
var rcloudx = 350;
var rcloudy = 350;
var ltime = 0;
var logot = 0;
var scenezero = function(){
    textAlign(CENTER, CENTER);
    background(0, 200, 200);
    noStroke();
    fill(0, 200, 0);
    arc(200, 400, 500, 200, 180, 360);
    fill(255, 0, 0);
    arc(200, 160, 150, 150, 180, 360);
    fill(232, 191, 114);
    quad(125, 160, 275, 160, 300, 350, 100, 350);
    pushMatrix();
    translate(200, 150);
    stroke(255, 255, 255);
    strokeWeight(5);
    rotate(rot);
    line(0, 0, 100, 0);
    line(0, 0, -100, 0);
    line(0, 0, 0, 100);
    line(0, 0, 0, -100);
    line(100, 0, 100, 50);
    line(100, 50, 25, 25);
    line(25, 25, 25, 0);
    line(-100, 0, -100, -50);
    line(-100, -50, -25, -25);
    line(-25, -25, -25, 0);
    line(0, 100, -50, 100);
    line(-50, 100, -25, 25);
    line(-25, 25, 0, 25);
    line(0, -100, 50, -100);
    line(50, -100, 25, -25);
    line(25, -25, 0, -25);
    popMatrix();
    rot += 0.5;
    textSize(70);
    fill(0, 0, 0);
    text("MILLS", 200, 310);
    fill(255, 255, 255);
    text("MILLS", 200, 308);
    textAlign(BASELINE);
    fill(200, 200, 200, 200);
    noStroke();
    ellipse(lcloudx, lcloudy, 200, 200);
    ellipse(lcloudx + 90, lcloudy, 200, 200);
    ellipse(lcloudx - 90, lcloudy, 200, 200);
    ellipse(lcloudx, lcloudy + 90, 200, 200);
    ellipse(lcloudx, lcloudy - 90, 200, 200);
    ellipse(lcloudx + 50, lcloudy - 50, 200, 200);
    ellipse(lcloudx + 50, lcloudy + 50, 200, 200);
    ellipse(lcloudx - 50, lcloudy - 50, 200, 200);
    ellipse(lcloudx - 50, lcloudy + 50, 200, 200);
    ellipse(rcloudx, lcloudy, 200, 200);
    ellipse(rcloudx + 90, lcloudy, 200, 200);
    ellipse(rcloudx - 90, lcloudy, 200, 200);
    ellipse(rcloudx, lcloudy + 90, 200, 200);
    ellipse(rcloudx, lcloudy - 90, 200, 200);
    ellipse(rcloudx + 50, lcloudy - 50, 200, 200);
    ellipse(rcloudx + 50, lcloudy + 50, 200, 200);
    ellipse(rcloudx - 50, lcloudy - 50, 200, 200);
    ellipse(rcloudx - 50, lcloudy + 50, 200, 200);
    lcloudx -= 1;
    rcloudx += 1; 
    ltime += 1;
    if(ltime > 200){
        fill(0, 0, 50, logot);
        noStroke();
        rect(0, 0, 400, 400);
        logot += 2;
    }
    if(logot > 255){
        scene = 1;
    }
};
var planet = function(r, g, b, d, e, f, x, y, w){
    fill(r, g, b, 100);
    ellipse(x, y, w, w);
    fill(d, e, f, 100);
    ellipse(x - x/27, y - y/37, 10, 10);
    ellipse(x + x/14, y - y/11, 10, 10);
    ellipse(x - x/27, y + y/24, 10, 10);
    ellipse(x + x/10, y + y/16, 10, 10);
    ellipse(x - x/9, y - y/16, 10, 10);
    ellipse(x + x/5, y - y/7, 10, 10);
    ellipse(x - x/22, y + y/21, 10, 10);
    ellipse(x + x/3, y + y/7, 10, 10);
    ellipse(x - x/44, y - y/37, 10, 10);
    ellipse(x + x/40, y - y/24, 10, 10);
    ellipse(x - x/6, y + y/36, 10, 10);
    ellipse(x + x/34, y + y/23, 10, 10);
};
var r = [random(0, 255), random(0, 255), random(0, 255), random(0, 255), random(0, 255)];
var g = [random(0, 255), random(0, 255), random(0, 255), random(0, 255), random(0, 255)];
var b = [random(0, 255), random(0, 255), random(0, 255), random(0, 255), random(0, 255)];
var d = [random(0, 255), random(0, 255), random(0, 255), random(0, 255), random(0, 255)];
var e = [random(0, 255), random(0, 255), random(0, 255), random(0, 255), random(0, 255)];
var f = [random(0, 255), random(0, 255), random(0, 255), random(0, 255), random(0, 255)];
var x = [random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400)];
var y = [random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400)];
var w = [random(50, 100), random(50, 100), random(50, 100), random(50, 100), random(50, 100)];
var psx = [random(-2, 2), random(-2, 2), random(-2, 2), random(-2, 2), random(-2, 2)];
var psy = [random(-2, 2), random(-2, 2), random(-2, 2), random(-2, 2), random(-2, 2)];
var star = function(x, y){
    noStroke();
    fill(255, 255, 200);
    ellipse(x, y, 3, 3);
};
var starx = [random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400)];
var stary = [random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400)];
var startw = 100;
var tsizea = 20;
var tsizeb = 20;
var tsizec = 20;
var tsized = 20;
var sot = 0;
//Opening screen
var startx = 225;
var hotdog = 255;
var sceneone = function(){
    background(0, 0, 50);
    for(var i = 0; i < starx.length; i++){
        star(starx[i], stary[i]);
    }
    for(var i = 0; i < x.length; i++){
        planet(r[i], g[i], b[i], d[i], e[i], f[i], x[i], y[i], w[i]);
        x[i] += psx[i];
        y[i] += psy[i];
        if(x[i] < -100){
            x[i] += 600;
        }
        if(x[i] > 500){
            x[i] -= 600;
        }
        if(y[i] < -100){
            y[i] += 600;
        }
        if(y[i] > 500){
            y[i] -= 600;
        }
    }
    noStroke();
    fill(255, 255, 0);
    ellipse(200, 100, 150, 75);
    fill(200, 0, 200);
    ellipse(193, 95, 150, 75);
    fill(255, 255, 0);
    textSize(25);
    text("PLANETS", 137, 104);
    fill(255, 255, 0);
    rect(startx - 75, startx, startw, startw - 50, 10);
    fill(200, 0, 200);
    rect(startx - 74, startx + 1, startw - 2, startw - 52, 10);
    if(mouseX > 150 && mouseX < 250 && mouseY > 225 && mouseY < 275){
        startw = 110;
        startx = 220;
        if(mouseIsPressed){
            scene = 2;
        }
    } else {
        startw = 100;
        startx = 225;
    }
    textSize(tsizea);
    fill(255, 255, 0);
    text("P", 170, 255);
    textSize(tsizeb);
    text("L", 186, 255);
    textSize(tsizec);
    text("A", 202, 255);
    textSize(tsized);
    text("Y", 218, 255);
    sot += 1;
    if(sot > 0 && sot < 10){
        tsizea = 27;
    } else {
        tsizea = 20;
    }
    if(sot > 10 && sot < 20){
        tsizeb = 27;
    } else {
        tsizeb = 20;
    }
    if(sot > 20 && sot < 30){
        tsizec = 27;
    } else {
        tsizec = 20;
    }
    if(sot > 30 && sot < 40){
        tsized = 27;
    } else {
        tsized = 20;
    }
    if(sot > 70){
        sot -= 70;
    }
    noStroke();
    fill(0, 0, 50, hotdog);
    rect(0, 0, 400, 400);
    hotdog -= 2;
};
var twotexty = 450;
var mtimetwo = 20;
//lore
var scenetwo = function(){
    background(0, 0, 50);
    textSize(40);
    text("Planets", 129, twotexty);
    textSize(20);
    text("Welcome to universe GF-298, where the laws of physics are quite similar to our own. The difference, however, lies in the scale of its living things. In this universe, life evolved to endure the cruelties of space, by becoming planet-sized beings. They are planet-like in every way, except for their human-like inteligence and their ability to manipulate the quantum realm. This ability gives them powers that at first glance appear magical. And thus, there was a balance in the universe. Eons ago, however, this balance was put into chaos by the planet laser-penguin...", 40, twotexty + 100, 320, 1000000000000000000000000000000000000);
    twotexty -= 0.3;
    mtimetwo -= 1;
    fill(100, 100, 100);
    if(mtimetwo > -20){
        text("Click to Skip", 140, 100);
    }
    fill(255, 255, 0);
    if((mouseIsPressed  && mtimetwo < 0)|| twotexty < -645){
        scene = 3;
    }
};
var txthree = 0;
var tythree = 0;
var txthreea = 400;
var tythreea = 400;
var character = 0;
var threetime = 20;
var bombplanet = function(x, y, r){
    //foreward
    if(r === 1){
        noStroke();
        fill(200, 200, 200);
        rect(x - 25, y - 30, 15, 50);
        rect(x + 10, y - 30, 15, 50);
        fill(255, 0, 0);
        arc(x - 17.5, y - 30, 15, 15, 180, 360);
        arc(x + 17.5, y - 30, 15, 15, 180, 360);
        triangle(x - 25, y + 20, x - 10, y + 20, x - 17.5, y + 30);
        triangle(x + 10, y + 20, x + 25, y + 20, x + 17.5, y + 30);
        fill(255, 170, 0);
        triangle(x - 22, y + 20, x - 13, y + 20, x - 17.5, y + 27);
        triangle(x + 13, y + 20, x + 22, y + 20, x + 17.5, y + 27);
        fill(255, 255, 0);
        triangle(x - 19, y + 20, x - 16, y + 20, x - 17.5, y + 24);
        triangle(x + 16, y + 20, x + 19, y + 20, x + 17.5, y + 24);
        fill(100, 0, 0);
        noStroke();
        ellipse(x, y, 50, 50);
        fill(100, 100, 100);
        arc(x, y, 50, 50, 180, 360);
        fill(255, 255, 255);
        ellipse(x - 10, y, 10, 20);
        ellipse(x + 10, y, 10, 20);
        fill(0, 0, 0);
        ellipse(x - 10, y, 5, 10);
        ellipse(x + 10, y, 5, 10);
        fill(255, 255, 255);
        arc(x + 5, y + 15, 10, 10, 0, 180); 
    }
    //facing right
    if(r === 2){
        fill(100, 0, 0);
        ellipse(x, y, 50, 50);
        fill(100, 100, 100);
        arc(x, y, 50, 50, 180, 360);
        fill(255, 255, 255);
        ellipse(x + 17, y, 10, 20);
        arc(x + 13, y + 13, 10, 10, 0, 180);
        fill(0, 0, 0);
        ellipse(x + 18, y, 5, 10);
        fill(200, 200, 200);
        rect(x - 40, y - 30, 15, 55);
        fill(255, 0, 0);
        arc(x - 32.5, y - 30, 15, 15, 180, 360);
        triangle(x - 40, y + 25, x - 25, y + 25, x - 32.5, y + 35);
        fill(255, 150, 0);
        triangle(x - 38, y + 25, x - 27, y + 25, x - 32.5, y + 32);
        fill(255, 255, 0);
        triangle(x - 36, y + 25, x - 29, y + 25, x - 32.5, y + 29);
    }
    //facing backwards
    if(r === 3){
        fill(100, 0, 0);
        noStroke();
        ellipse(x, y, 50, 50);
        fill(100, 100, 100);
        arc(x, y, 50, 50, 180, 360);
        noStroke();
        fill(200, 200, 200);
        rect(x - 25, y - 30, 15, 50);
        rect(x + 10, y - 30, 15, 50);
        fill(255, 0, 0);
        arc(x - 17.5, y - 30, 15, 15, 180, 360);
        arc(x + 17.5, y - 30, 15, 15, 180, 360);
        triangle(x - 25, y + 20, x - 10, y + 20, x - 17.5, y + 30);
        triangle(x + 10, y + 20, x + 25, y + 20, x + 17.5, y + 30);
        fill(255, 170, 0);
        triangle(x - 22, y + 20, x - 13, y + 20, x - 17.5, y + 27);
        triangle(x + 13, y + 20, x + 22, y + 20, x + 17.5, y + 27);
        fill(255, 255, 0);
        triangle(x - 19, y + 20, x - 16, y + 20, x - 17.5, y + 24);
        triangle(x + 16, y + 20, x + 19, y + 20, x + 17.5, y + 24);
        fill(100, 0, 0);
    }
    //facing left
    if(r === 4){
        fill(100, 0, 0);
        ellipse(x, y, 50, 50);
        fill(100, 100, 100);
        arc(x, y, 50, 50, 180, 360);
        fill(255, 255, 255);
        ellipse(x - 17, y, 10, 20);
        arc(x - 13, y + 13, 10, 10, 0, 180);
        fill(0, 0, 0);
        ellipse(x - 18, y, 5, 10);
        fill(200, 200, 200);
        rect(x + 25, y - 30, 15, 55);
        fill(255, 0, 0);
        arc(x + 32.5, y - 30, 15, 15, 180, 360);
        triangle(x + 40, y + 25, x + 25, y + 25, x + 32.5, y + 35);
        fill(255, 150, 0);
        triangle(x + 38, y + 25, x + 27, y + 25, x + 32.5, y + 32);
        fill(255, 255, 0);
        triangle(x + 36, y + 25, x + 29, y + 25, x + 32.5, y + 29);
    }
};
var iceplanet = function(x, y, r){
    if(r === 1){
        noStroke();
        fill(0, 200, 255);
        ellipse(x, y, 50, 50);
        fill(0, 0, 255);
        ellipse(x - 10, y, 5, 20);
        ellipse(x + 10, y, 5, 20);
        fill(255, 255, 255);
        arc(x, y - 8, 50, 50, 200, 340);
        ellipse(x, y + 25, 15, 15);
        ellipse(x - 13, y + 22, 15, 15);
        ellipse(x + 13, y + 22, 15, 15);
        fill(0, 200, 255);
        triangle(x - 3, y - 30, x + 3, y - 30, x, y - 40);
        triangle(x - 11, y - 28, x - 14, y - 25, x - 18, y - 35);
        triangle(x + 11, y - 28, x + 14, y - 25, x + 18, y - 35);
        triangle(x - 4, y + 27, x + 4, y + 27, x, y + 47);
        triangle(x - 17, y + 22, x - 9, y + 22, x - 13, y + 40);
        triangle(x + 17, y + 22, x + 9, y + 22, x + 13, y + 40);
    }
    if(r === 4){
        noStroke();
        fill(0, 200, 255);
        ellipse(x, y, 50, 50);
        fill(0, 0, 255);
        ellipse(x - 20, y, 5, 20);
        fill(255, 255, 255);
        ellipse(x, y + 25, 15, 15);
        triangle(x, y - 15, x - 15, y - 25, x + 15, y - 25);
        noStroke();
        arc(x, y - 24, 30, 15, 180, 360);
        fill(0, 200, 255);
        triangle(x - 5, y - 25, x + 5, y - 25, x, y - 45);
        triangle(x - 3, y + 25, x + 3, y + 25, x, y + 45);
    }
    if(r === 2){
        noStroke();
        fill(0, 200, 255);
        ellipse(x, y, 50, 50);
        fill(0, 0, 255);
        ellipse(x + 20, y, 5, 20);
        fill(255, 255, 255);
        ellipse(x, y + 25, 15, 15);
        triangle(x, y - 15, x - 15, y - 25, x + 15, y - 25);
        noStroke();
        arc(x, y - 24, 30, 15, 180, 360);
        fill(0, 200, 255);
        triangle(x - 5, y - 25, x + 5, y - 25, x, y - 45);
        triangle(x - 3, y + 25, x + 3, y + 25, x, y + 45);
    }
    if(r === 3){
        noStroke();
        fill(0, 200, 255);
        ellipse(x, y, 50, 50);
        fill(255, 255, 255);
        arc(x, y - 8, 50, 50, 200, 340);
        ellipse(x, y + 25, 15, 15);
        ellipse(x - 13, y + 22, 15, 15);
        ellipse(x + 13, y + 22, 15, 15);
        fill(0, 200, 255);
        triangle(x - 3, y - 30, x + 3, y - 30, x, y - 40);
        triangle(x - 11, y - 28, x - 14, y - 25, x - 18, y - 35);
        triangle(x + 11, y - 28, x + 14, y - 25, x + 18, y - 35);
        triangle(x - 4, y + 27, x + 4, y + 27, x, y + 47);
        triangle(x - 17, y + 22, x - 9, y + 22, x - 13, y + 40);
        triangle(x + 17, y + 22, x + 9, y + 22, x + 13, y + 40);
    }
};
var smasherplanet = function(x, y, r){
    if(r === 1){
        noStroke();
        fill(150, 150, 0);
        ellipse(x, y, 50, 50);
        fill(255, 255, 0);
        stroke(100, 100, 0);
        strokeWeight(2);
        triangle(x - 3, y, x - 20, y, x - 17.5, y - 10);
        triangle(x + 3, y, x + 20, y, x + 17.5, y - 10);
        rect(x - 3, y + 3, 6, 17);
        rect(x - 13, y + 3, 6, 15);
        rect(x + 7, y + 3, 6, 15);
        strokeWeight(10);
        line(x + 27, y, x + 50, y - 25);
        line(x + 45, y - 30, x + 55, y - 20);
        line(x - 27, y, x - 50, y - 25);
        line(x - 45, y - 30, x - 55, y - 20);
        stroke(255, 255, 0);
        strokeWeight(2);
        line(x + 27, y, x + 50, y - 25);
        line(x + 45, y - 30, x + 55, y - 20);
        line(x - 27, y, x - 50, y - 25);
        line(x - 45, y - 30, x - 55, y - 20);
        noStroke();
        stroke(100, 100, 0);
        strokeWeight(2);
        fill(255, 255, 0);
        triangle(x, y - 15, x - 20, y - 15, x - 10, y - 30);
        triangle(x, y - 15, x + 20, y - 15, x + 10, y - 30);
        triangle(x - 10, y - 10, x + 10, y - 10, x, y - 40);
    }
    //facing left
    if(r === 4){
        noStroke();
        fill(150, 150, 0);
        ellipse(x, y, 50, 50);
        fill(255, 255, 0);
        stroke(100, 100, 0);
        strokeWeight(2);
        triangle(x - 22, y, x - 5, y, x - 7.5, y - 10);
        triangle(x - 8, y - 22, x + 8, y - 22, x, y - 35);
        triangle(x - 5, y - 20, x + 5, y - 20, x, y - 30);
        rect(x - 17, y + 3, 5, 10);
        rect(x - 25, y + 3, 5, 15);
        strokeWeight(10);
        stroke(150, 150, 0);
        line(x, y, x, y + 30);
        strokeWeight(2);
        stroke(255, 255, 0);
        line(x, y, x, y + 30);
        stroke(150, 150, 0);
        strokeWeight(3);
        fill(255, 255, 0);
        rect(x - 10, y + 30, 20, 10, 10);
        strokeWeight(2);
    }
    if(r === 2){
        noStroke();
        fill(150, 150, 0);
        ellipse(x, y, 50, 50);
        fill(255, 255, 0);
        stroke(100, 100, 0);
        strokeWeight(2);
        triangle(x + 22, y, x + 5, y, x + 7.5, y - 10);
        triangle(x - 8, y - 22, x + 8, y - 22, x, y - 35);
        triangle(x - 5, y - 20, x + 5, y - 20, x, y - 30);
        rect(x + 12, y + 3, 5, 10);
        rect(x + 20, y + 3, 5, 15);
        strokeWeight(10);
        stroke(150, 150, 0);
        line(x, y, x, y + 30);
        strokeWeight(2);
        stroke(255, 255, 0);
        line(x, y, x, y + 30);
        stroke(150, 150, 0);
        strokeWeight(3);
        fill(255, 255, 0);
        rect(x - 10, y + 30, 20, 10, 10);
        strokeWeight(2);
    }
    if(r === 3){
        noStroke();
        fill(150, 150, 0);
        ellipse(x, y, 50, 50);
        fill(255, 255, 0);
        stroke(100, 100, 0);
        strokeWeight(2);
        strokeWeight(10);
        line(x + 27, y, x + 50, y - 25);
        line(x + 45, y - 30, x + 55, y - 20);
        line(x - 27, y, x - 50, y - 25);
        line(x - 45, y - 30, x - 55, y - 20);
        stroke(255, 255, 0);
        strokeWeight(2);
        line(x + 27, y, x + 50, y - 25);
        line(x + 45, y - 30, x + 55, y - 20);
        line(x - 27, y, x - 50, y - 25);
        line(x - 45, y - 30, x - 55, y - 20);
        noStroke();
        stroke(100, 100, 0);
        strokeWeight(2);
        fill(255, 255, 0);
        triangle(x, y - 15, x - 20, y - 15, x - 10, y - 30);
        triangle(x, y - 15, x + 20, y - 15, x + 10, y - 30);
        triangle(x - 10, y - 10, x + 10, y - 10, x, y - 40);
    }
};
var laserplanet = function(x, y, r){
    //foreward
    if(r === 1){
        noStroke();
        stroke(255, 255, 200);
        line(x + 12.5, y - 12.5, x + 50, y - 50);
        line(x - 12.5, y - 12.5, x - 50, y - 50);
        noStroke();
       fill(100, 100, 100);
       rect(x - 10, y, 20, 30);
       ellipse(x, y, 50, 50);
       stroke(100, 100, 100);
       strokeWeight(10);
       line(x + 12.5, y - 12.5, x + 25, y - 25);
       line(x - 12.5, y - 12.5, x - 25, y - 25);
       stroke(0, 0, 0);
       strokeWeight(2);
       line(x + 12.5, y - 12.5, x + 25, y - 25);
       line(x - 12.5, y - 12.5, x - 25, y - 25);
       ellipse(x - 7.5, y - 7.5, 10, 10);
       ellipse(x + 7.5, y - 7.5, 10, 10);
       line(x + 2.5, y - 7.5, x - 2.5, y - 7.5);
       line(x - 7.5, y - 2.5, x, y + 10);
       line(x + 7.5, y - 2.5, x, y + 10);
       line(x, y + 10, x, y + 30);
       noStroke();
       fill(255, 0, 0);
       ellipse(x - 7.5, y - 7.5, 5, 5);
       ellipse(x + 7.5, y - 7.5, 5, 5);
       rect(x - 10, y + 30, 20, 30);
       fill(255, 150, 0);
       rect(x - 9, y + 30, 18, 30);
       fill(255, 255, 0);
       rect(x - 8, y + 30, 16, 30);
       fill(0, 255, 0);
       rect(x - 7, y + 30, 14, 30);
       fill(0, 0, 255);
       rect(x - 6, y + 30, 12, 30);
       fill(150, 0, 150);
       rect(x - 5, y + 30, 10, 30);
       fill(255, 0, 255);
       rect(x - 4, y + 30, 8, 30);
       fill(255, 0, 0);
       rect(x - 3, y + 30, 6, 30);
       fill(255, 150, 0);
       rect(x - 2, y + 30, 4, 30);
       fill(255, 255, 0);
       rect(x - 1, y + 30, 2, 30);
    }
    //r = 2, left
    //r = 3, behind
    //r = 4, right
};
//planet select
var scenethree = function(){
    background(200, 200, 0);
    txthree -= 3;
    tythree -= 3;
    txthreea += 3;
    tythreea += 3;
    fill(0, 0, 0);
    textSize(25);
    text("Choose Your Planet", 87, 29);
    stroke(0, 0, 0);
    strokeWeight(1);
    line(75, 40, 325, 40);
    fill(0, 0, 50);
    noStroke();
    rect(20, 75, 160, 145, 10);
    rect(220, 75, 160, 145, 10);
    rect(20, 240, 160, 145, 10);
    rect(220, 240, 160, 145, 10);
    if(mouseIsPressed && mouseX > 20 && mouseX < 180 && mouseY > 75 && mouseY < 220 && threetime < 0){
        character = 1;
        scene = 4;
    }
    if(mouseIsPressed && mouseX > 220 && mouseX < 380 && mouseY > 75 && mouseY < 220 && threetime < 0){
        character = 2;
        scene = 4;
    }
    if(mouseIsPressed && mouseX > 20 && mouseX < 180 && mouseY > 240 && mouseY < 385 && threetime < 0){
        character = 3;
        scene = 4;
    }
    if(mouseIsPressed && mouseX > 220 && mouseX < 380 && mouseY > 240 && mouseY < 385 && threetime < 0){
        character = 4;
        scene = 4;
    }
    threetime -= 1;
    bombplanet(100, 147.5, 1);
    iceplanet(300, 147.5, 1);
    smasherplanet(100, 307.5, 1);
    laserplanet(300, 307.5, 1);
    fill(255, 255, 255);
    textSize(20);
    text("Bomb Planet", 40, 212);
    text("Ice Planet", 255, 212);
    text("Smasher Planet", 32, 377);
    textSize(17);
    text("Laser Planet", 252, 382);
    fill(0, 0, 0);
    rect(220, 240, 160, 150);
    fill(255, 255, 255);
    textSize(20);
    text("Coming Soon", 237, 318);
    fill(100, 0, 0);
    triangle(txthree, tythree, txthree + 400, tythree, txthree, tythree + 400);
    triangle(txthreea, tythreea, txthreea - 400, tythreea, txthreea, tythreea - 400);
};
var sxfour = [random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400)];
var syfour = [random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400)];
var rfour = [random(0, 255), random(0, 255), random(0, 255), random(0, 255), random(0, 255)];
var gfour = [random(0, 255), random(0, 255), random(0, 255), random(0, 255), random(0, 255)];
var bfour = [random(0, 255), random(0, 255), random(0, 255), random(0, 255), random(0, 255)];
var dfour = [random(0, 255), random(0, 255), random(0, 255), random(0, 255), random(0, 255)];
var efour = [random(0, 255), random(0, 255), random(0, 255), random(0, 255), random(0, 255)];
var ffour = [random(0, 255), random(0, 255), random(0, 255), random(0, 255), random(0, 255)];
var xfour = [random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400)];
var yfour = [random(0, 400), random(0, 400), random(0, 400), random(0, 400), random(0, 400)];
var xsfour = [random(-2, 2), random(-2, 2), random(-2, 2), random(-2, 2), random(-2, 2)];
var ysfour = [random(-2, 2), random(-2, 2), random(-2, 2), random(-2, 2), random(-2, 2)];
var wfour = [random(50, 100), random(50, 100), random(50, 100), random(50, 100), random(50, 100)];
var fourtime = 20;
var blevel = 5;
var healthone = 200;
var spacex = -500;
var spacey = -500;
//level select
var wolflivetwo = [1, 1, 1, 1];
var wolflive = [1];
var kcthree = 0;
var wolflivethree = [1, 1, 1, 1];
var plive = [1];
var keycaught = [0, 0, 0];
var spacex5 = -800;
var spacey5 = -800;
var keycaught5 = [0, 0, 0, 0];
var awolfh5 = [100, 100, 100, 100];
var wolflive5 = [1, 1, 1, 1];
var awolflive5 = [1, 1, 1, 1];
var levelc = 1;
var wolflive6 = [1, 1, 1, 1, 1, 1, 1, 1];
var awolflive6 = [1, 1, 1, 1, 1, 1, 1, 1];
var awolfh6 = [100, 100, 100, 100, 100, 100, 100, 100];
var lock = function(x, y){
    noStroke();
    fill(100, 100, 100);
    rect(x - 15, y - 15, 30, 30);
    fill(0, 0, 0);
    ellipse(x, y - 2, 6, 6);
    rect(x - 2, y - 2, 4, 6);
    stroke(100, 100, 100);
    strokeWeight(5);
    noFill();
    arc(x, y - 15, 25, 25, 180, 360);
    strokeWeight(2);
};
var win = 0;
var scenefour = function(){
    background(0, 0, 50);
    for(var i = 0; i < sxfour.length; i++){
        star(sxfour[i], syfour[i]);
    }
    for(var i = 0; i < rfour.length; i++){
        planet(rfour[i], gfour[i], bfour[i], dfour[i], efour[i], ffour[i], xfour[i], yfour[i], wfour[i]);
        xfour[i] += xsfour[i];
        yfour[i] += ysfour[i];
        if(xfour[i] < -100){
            xfour[i] += 600;
        }
        if(xfour[i] > 500){
            xfour[i] -= 600;
        }
        if(yfour[i] < -100){
            yfour[i] += 600;
        }
        if(yfour[i] > 500){
            yfour[i] -= 600;
        }
    }
    fill(255, 255, 0);
    textSize(25);
    text("Level Select", 138, 41);
    text("1", 100, 100);
    stroke(255, 255, 0);
    line(100, 50, 300, 50);
    fill(255, 0, 255);
    rect(10, 60, 120, 60, 10);
    rect(140, 60, 120, 60, 10);
    rect(270, 60, 120, 60, 10);
    rect(10, 130, 120, 60, 10);
    rect(140, 130, 120, 60, 10);
    rect(270, 130, 120, 60, 10);
    if(win === 1){
        fill(255, 255, 0);
        textSize(20);
        text("You Win!", 200, 300);
    }
    fill(255, 255, 0);
    textSize(30);
    text("1", 65, 100);
    text("2", 195, 100);
    text("3", 325, 100);
    text("4", 65, 170);
    text("5", 195, 170);
    text("6", 325, 170);
    if(levelc === 1){
        lock(200, 100);
        lock(330, 100);
        lock(70, 170);
        lock(200, 170);
        lock(330, 170);
    }
    if(levelc === 2){
        lock(330, 100);
        lock(70, 170);
        lock(200, 170);
        lock(330, 170);
    }
    if(levelc === 3){
        lock(70, 170);
        lock(200, 170);
        lock(330, 170);
    }
    if(levelc === 4){
        lock(200, 170);
        lock(330, 170);
    }
    if(levelc === 5){
        lock(330, 170);
    }
    noStroke();
    if(character === 1){
        bombplanet(70, 270, 1);
    }
    if(character === 2){
        iceplanet(70, 270, 1);
    }
    if(character === 3){
        smasherplanet(70, 270, 1);
    }
    if(character === 4){
        laserplanet(70, 270, 1);
    }
    if(mouseIsPressed && mouseX > 45 && mouseX < 95 && mouseY > 245 && mouseY < 295){
        scene = 3;
        fourtime = 20;
        threetime = 20;
    }
    fourtime -= 1;
    if(mouseIsPressed && mouseX > 10 && mouseX < 130 && mouseY > 60 && mouseY < 120 && fourtime < 0 && levelc > 0){
        scene = 7;
        healthone = 200;
        spacex = -500;
        spacey = -500;
        for(var i = 0; i < wolflive.length; i++){
            wolflive[i] = 1;
        }
    }
    if(mouseIsPressed && mouseX > 140 && mouseX < 260 && mouseY > 60 && mouseY < 120 && fourtime < 0 && levelc > 1){
        scene = 8;
        healthone = 200;
        spacex = -500;
        spacey = -500;
        for(var i = 0; i < wolflivetwo.length; i++){
            wolflivetwo[i] = 1;
            wolflive5[i] = 1;
            awolflive5[i] = 1;
        }
    }
    if(mouseIsPressed && mouseX > 270 && mouseX < 390 && mouseY > 60 && mouseY < 120 && fourtime < 0 && levelc > 2){
        scene = 9;
        healthone = 200;
        spacex = -500;
        spacey = -500;
        kcthree = 0;
        plive[0] = 1;
        for(var i = 0; i < wolflivethree.length; i++){
            wolflivethree[i] = 1;
        }
    }
    if(mouseIsPressed && mouseX > 10 && mouseX < 130 && mouseY > 130 && mouseY < 190 && fourtime < 0 && levelc > 3){
        scene = 10;
        healthone = 200;
        spacex = -500;
        spacey = -500;
        for(var i = 0; i < keycaught.length; i++){
            keycaught[i] = 0;
        }
    }
    if(mouseIsPressed && mouseX > 140 && mouseX < 260 && mouseY > 130 && mouseY < 190 && fourtime < 0 && levelc > 4){
        scene = 11;
        spacex5 = -800;
        spacey5 = -800;
        healthone = 200;
        for(var i = 0; i < keycaught5.length; i++){
            keycaught5[i] = 0;
        }
        for(var i = 0; i < awolfh5.length; i++){
            awolfh5[i] = 100;
            wolflive5[i] = 1;
        }
    }
    if(mouseIsPressed && mouseX > 270 && mouseX < 390 && mouseY > 130 && mouseY < 190 && fourtime < 0 && levelc > 5){
        scene = 12;
        spacex5 = -800;
        spacex5 = -800;
        healthone = 200;
        for(var i = 0; i < wolflive6.length; i++){
            wolflive6[i] = 1;
        }
    }
};
//upgrades
var scenefive = function(){
    background(0, 200, 200);
    stroke(0, 0, 255);
    line(100, 50, 300, 50);
    noStroke();
    text("Upgrades", 131, 39);
    stroke(0, 0, 0);
    
};
var pr = 1;
var vx = 0;
var vy = 0;
var seventime = 0;
var sign = function(x, y){
    noStroke();
    fill(184, 158, 92);
    rect(x, y, 50, 30);
    stroke(184, 158, 92);
    strokeWeight(3);
    line(x + 25, y + 15, x + 25, y + 50);
    fill(100, 0, 0);
    textSize(10);
    text("__--_--_--_---_---_-_-_", x, y + 4, 50, 400);
};
var wolfplanet = function(x, y, r){
    if(r === 1){
        stroke(200, 50, 0);
        strokeWeight(2);
        fill(209, 184, 84);
        ellipse(x, y, 50, 50);
        line(x - 17, y - 16, x - 8, y - 8);
        line(x - 8, y - 8, x - 6, y - 10);
        line(x - 6, y - 10, x, y - 4);
        line(x, y - 4, x + 6, y - 10);
        line(x + 6, y - 10, x + 8, y - 8);
        line(x + 8, y - 8, x + 17, y - 16);
        ellipse(x + 10, y, 10, 10);
        ellipse(x - 10, y, 10, 10);
        line(x, y - 4, x, y + 10);
        arc(x, y + 15, 10, 10, 180, 360);
    }
    if(r === 2){
        stroke(200, 50, 0);
        strokeWeight(2);
        fill(209, 184, 84);
        ellipse(x, y, 50, 50);
        line(x, y - 25, x + 25, y);
        ellipse(x + 5, y - 5, 10, 10);
        arc(x + 21.4, y + 12.5, 10, 10, 180, 270);
    }
    if(r === 3){
        stroke(200, 50, 0);
        strokeWeight(2);
        fill(209, 184, 84);
        ellipse(x, y, 50, 50);
    }
    if(r === 4){
        stroke(200, 50, 0);
        strokeWeight(2);
        fill(209, 184, 84);
        ellipse(x, y, 50, 50);
        line(x, y - 25, x - 25, y);
        ellipse(x - 5, y - 5, 10, 10);
        arc(x - 21.4, y + 12.5, 10, 10, 270, 360);
    }
};
var asteroid = function(x, y){
    fill(100, 100, 100);
    ellipse(x, y, 30, 30);
    fill(50, 50, 50);
    ellipse(x - 7, y - 5, 5, 5);
    ellipse(x + 2, y - 8, 5, 5);
    ellipse(x + 7, y + 2, 5, 5);
    ellipse(x - 2, y + 9, 5, 5);
};
var astxone = [200, 400, 600, 800, 1000, 1200];
var bstar = function(x, y){
    fill(255, 255, 0);
    noStroke();
    triangle(x, y, x + 30, y, x + 30, y + 20);
    triangle(x + 40, y, x + 10, y, x + 10, y + 20);
    triangle(x + 10, y, x + 20, y - 10, x + 30, y);
};
var lvlac = 1;
//level one
var sceneseven = function(){
    background(255, 0, 0);
    fill(0, 0, 50);
    rect(spacex, spacey, 1400, 1400);
    sign(spacex + 750, spacey + 700); 
    star(spacex + 775, spacey + 600);
    star(spacex + 800, spacey + 500);
    sign(spacex + 825, spacey + 450);
    star(spacex + 925, spacey + 450);
    star(spacex + 1025, spacey + 450);
    star(spacex + 1075, spacey + 500);
    sign(spacex + 1075, spacey + 520);
    star(spacex + 1175, spacey + 535);
    star(spacex + 1200, spacey + 585);
    star(spacex + 1100, spacey + 685);
    star(spacex + 1100, spacey + 885);
    sign(spacex + 1075, spacey + 985);
    star(spacex + 1100, spacey + 1185);
    star(spacex + 900, spacey + 1235);
    sign(spacex + 700, spacey + 1215);
    bstar(spacex + 500, spacey + 1200);
    if(spacex + 525 > 175 && spacex + 475 < 225 && spacey + 1225 > 175 && spacey + 1125 < 225){
        scene = 4;
        lvlac = 2;
        if(levelc === 1){
            levelc = 2;
        }
    }
    if(spacex + 1400 < 225){
        spacex += 2;
        healthone -= 0.1;
    }
    if(spacex > 175){
        spacex -= 2;
        healthone -= 0.1;
    }
    if(spacey + 1400 < 225){
        spacey += 2;
        healthone -= 0.1;
    }
    if(spacey > 175){
        spacey -= 2;
        healthone -= 0.1;
    }
    if(wolflive[0] === 1){
        wolfplanet(spacex + 1250, spacey + 535, 1);
    }
    if(keyIsPressed && keyCode === 49){
        if(spacex + 1225 < 275 && spacex + 1275 > 225 && spacey + 510 < 225 && spacey + 560 > 175 && pr === 2){
            wolflive[0] = 0;
        }
        if(spacex + 1275 > 125 && spacex + 1225 < 175 && spacey + 510 < 225 && spacey + 560 > 175 && pr === 4){
            wolflive[0] = 0;
        }
        if(spacex + 1225 < 225 && spacex + 1275 > 175 && spacey + 520 < 225 && spacey + 570 > 175 && pr === 3){
            wolflive[0] = 0;
        }
        if(spacex + 1225 < 225 && spacex + 1275 > 175 && spacey + 500 < 225 && spacey + 550 > 175 && pr === 1){
            wolflive[0] = 0;
        }
    }
    if(character === 1){
        noStroke();
        bombplanet(200, 200, pr);
    }
    if(character === 2){
        iceplanet(200, 200, pr);
    }
    if(character === 3){
        smasherplanet(200, 200, pr);
    }
    if(character === 4){
        laserplanet(200, 200, pr);
    }
    if(keyIsPressed && keyCode === RIGHT){
        pr = 2;
        spacex -= 2;
    } else if(keyIsPressed && keyCode === UP){
        pr = 3;
        spacey += 2;
    } else if(keyIsPressed && keyCode === LEFT){
        pr = 4;
        spacex += 2;
    } else if(keyIsPressed && keyCode === DOWN){
        pr = 1;
        spacey -= 2;
    }
    if(keyIsPressed && keyCode === 49){
        if(pr === 1){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(225, 225, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(225, 225, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(225, 200, 225, 225);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(225, 200, 225, 225);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(215, 220, 20, 10, 10);
                noStroke();
            }
        }
        if(pr === 2){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(245, 200, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(245, 200, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(225, 200, 245, 200);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(225, 200, 245, 200);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(240, 190, 10, 20, 10);
                noStroke();
            }
        }
        if(pr === 3){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(200, 155, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(200, 155, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(175, 200, 175, 175);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(175, 200, 175, 175);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(165, 170, 20, 10, 10);
                noStroke();
            }
        }
        if(pr === 4){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(155, 200, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(155, 200, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(175, 200, 155, 200);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(175, 200, 155, 200);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(150, 190, 10, 20, 10);
                noStroke();
            }
        }
    }
    if(spacex < -520 && spacex > -620 && spacey < -500 && spacey > -530){
        fill(255, 255, 0);
        textSize(20);
        text("Welcome to Planets! Use the arrow keys to move around. Follow the stars in each level.", 0, 13, 400, 400);
    }
    if(spacex < -625 && spacex > -675 && spacey < -250 && spacey > -280){
        fill(255, 255, 0);
        textSize(20);
        text("To complete each level, you need to defeat all of the enemies. To attack, press and hold the direction that you want to attack and then press the number 1.", 0, 13, 400, 400);
    }
    if(spacex < -875 && spacex > - 925 && spacey < -320 && spacey > -350){
        fill(255, 255, 0);
        textSize(20);
        text("Look! There is a minion of the laser-penguin planet. Take it out. Don't go off the edge of the universe.", 0, 13, 400, 400);
    }
    if(spacex < -875 && spacex > -925 && spacey < -776 && spacey > -806){
        fill(255, 255, 0);
        textSize(20);
        text("Watch out for rogue asteroids in each level.", 0, 13, 400, 400);
    }
    if(spacex < -500 && spacex > -550 && spacey < -1006 && spacey > -1036){
        fill(255, 255, 0);
        textSize(20);
        text("Step on the big star to complete each level.", 0, 13, 400, 400);
    }
    for(var i = 0; i < astxone.length; i++){
        noStroke();
        asteroid(spacex + astxone[i], spacey + 1075);
        astxone[i] += 0.5;
        if(astxone[i] > 1400){
            astxone[i] -= 1400;
        }
        if(spacex + astxone[i] - 15 < 225 && spacex + astxone[i] + 15 > 175 && spacey + 1075 - 15 < 225 && spacey + 1075 + 15 > 175){
            healthone -= 1;
        }
    }
    strokeWeight(2);
    if(healthone > 133){
        fill(0, 255, 0);
    } else if(healthone > 66 && healthone < 133){
        fill(255, 255, 0);
    } else {
        fill(255, 0, 0);
    }
    rect(0, 380, healthone, 20);
    fill(0, 0, 0);
    textSize(20);
    text("Health", 0, 398);
};
//level two
var wolfxtwo = [700, 100, 1300, -400];
var wolfytwo = [600, 100, 700, -1000];
var wolfrtwo = [1, 1, 1, 1];
var wspeedxtwo = [random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5)];
var wspeedytwo = [random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5)];
var astxtwo = [random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400)];
var astytwo = [random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400)];
var astxstwo = [random(0, 2), random(0, 2), random(0, 2), random(0, 2), random(0, 2), random(0, 2), random(0, 2), random(0, 2), random(0, 2), random(0, 2)];
var astystwo = [random(0, 2), random(0, 2), random(0, 2), random(0, 2), random(0, 2), random(0, 2), random(0, 2), random(0, 2), random(0, 2), random(0, 2)];
var sceneeight = function(){
    background(255, 0, 0);
    fill(0, 0, 50);
    rect(spacex, spacey, 1400, 1400);
    star(spacex + 700, spacey + 900);
    star(spacex + 900, spacey + 900);
    star(spacex + 1100, spacey + 900);
    star(spacex + 1100, spacey + 700);
    star(spacex + 1100, spacey + 500);
    star(spacex + 1100, spacey + 300);
    star(spacex + 900, spacey + 300);
    star(spacex + 700, spacey + 300);
    star(spacex + 500, spacey + 300);
    bstar(spacex + 300, spacey + 300);
    if(spacex + 325 > 175 && spacex + 275 < 225 && spacey + 325 > 175 && spacey + 275 < 225){
        scene = 4;
        if(levelc === 2){
            levelc = 3;
        }
    }
    if(character === 1){
        noStroke();
        bombplanet(200, 200, pr);
    }
    if(character === 2){
        iceplanet(200, 200, pr);
    }
    if(character === 3){
        smasherplanet(200, 200, pr);
    }
    if(character === 4){
        laserplanet(200, 200, pr);
    }
    if(keyIsPressed && keyCode === RIGHT){
        pr = 2;
        spacex -= 2;
    } else if(keyIsPressed && keyCode === UP){
        pr = 3;
        spacey += 2;
    } else if(keyIsPressed && keyCode === LEFT){
        pr = 4;
        spacex += 2;
    } else if(keyIsPressed && keyCode === DOWN){
        pr = 1;
        spacey -= 2;
    }
    if(spacex + 1400 < 225){
        spacex += 2;
        healthone -= 0.1;
    }
    if(spacex > 175){
        spacex -= 2;
        healthone -= 0.1;
    }
    if(spacey + 1400 < 225){
        spacey += 2;
        healthone -= 0.1;
    }
    if(spacey > 175){
        spacey -= 2;
        healthone -= 0.1;
    }
    if(keyIsPressed && keyCode === 49){
        if(pr === 1){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(225, 225, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(225, 225, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(225, 200, 225, 225);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(225, 200, 225, 225);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(215, 220, 20, 10, 10);
                noStroke();
            }
        }
        if(pr === 2){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(245, 200, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(245, 200, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(225, 200, 245, 200);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(225, 200, 245, 200);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(240, 190, 10, 20, 10);
                noStroke();
            }
        }
        if(pr === 3){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(200, 155, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(200, 155, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(175, 200, 175, 175);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(175, 200, 175, 175);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(165, 170, 20, 10, 10);
                noStroke();
            }
        }
        if(pr === 4){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(155, 200, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(155, 200, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(175, 200, 155, 200);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(175, 200, 155, 200);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(150, 190, 10, 20, 10);
                noStroke();
            }
        }
    }
    for(var i = 0; i < astxtwo.length; i++){
        noStroke();
        asteroid(spacex + astxtwo[i],spacey + astytwo[i]);
        astxtwo[i] += astxstwo[i];
        astytwo[i] += astystwo[i];
        if(astxtwo[i] > 1400){
            astxtwo[i] -= 1400;
        }
        if(astytwo[i] > 1400){
            astytwo[i] -= 1400;
        }
        if(spacex + astxtwo[i] + 15 > 175 && spacex + astxtwo[i] - 15 < 225 && spacey + astytwo[i] + 15 > 175 && spacey + astytwo[i] - 15 < 225){
            healthone -= 0.7;
        }
    }
    for(var i = 0; i < wolfxtwo.length; i++){
        if(wolflivetwo[i] === 1){
            wolfplanet(spacex + wolfxtwo[i], spacey + wolfytwo[i], wolfrtwo[i]);
        }
        if(spacex + wolfxtwo[i] > 200){
            wolfxtwo[i] -= wspeedxtwo[i];
            wolfrtwo[i] = 4;
        }
        if(spacex + wolfxtwo[i] < 200){
            wolfxtwo[i] += wspeedxtwo[i];
            wolfrtwo[i] = 2;
        } 
        if(spacey + wolfytwo[i] > 200){
            wolfytwo[i] -= wspeedytwo[i];
            wolfrtwo[i] = 3;
        }
        if(spacey + wolfytwo[i] < 200){
            wolfytwo[i] += wspeedytwo[i];
            wolfrtwo[i] = 1;
        }
        if(keyIsPressed && keyCode === 49){
        if(spacex + wolfxtwo[i] - 25 < 275 && spacex + wolfxtwo[i] + 25 > 225 && spacey + wolfytwo[i] - 25 < 225 && spacey + wolfytwo[i] + 25 > 175 && pr === 2){
            wolflivetwo[i] = 0;
        }
        if(spacex + wolfxtwo[i] + 25 > 125 && spacex + wolfxtwo[i] - 25 < 175 && spacey + wolfytwo[i] - 25 < 225 && spacey + wolfytwo[i] + 25 > 175 && pr === 4){
            wolflivetwo[i] = 0;
        }
        if(spacex + wolfxtwo[i] - 25 < 225 && spacex + wolfxtwo[i] + 25 > 175 && spacey + wolfytwo[i] - 15 < 225 && spacey + wolfytwo[i] + 35 > 175 && pr === 3){
            wolflivetwo[i] = 0;
        }
        if(spacex + wolfxtwo[i] - 25 < 225 && spacex + wolfxtwo[i] + 25 > 175 && spacey + wolfytwo[i] - 35 < 225 && spacey + wolfytwo[i] + 15 > 175 && pr === 1){
            wolflivetwo[i] = 0;
        }
    }
        if(spacex + wolfxtwo[i] - 25 < 275 && spacex + wolfxtwo[i] + 25 > 225 && spacey + wolfytwo[i] - 25 < 275 && spacey + wolfytwo[i] + 25 > 225 && wolflivetwo[i] === 1){
            healthone -= 0.5;
        }
    }
    strokeWeight(2);
    stroke(200, 200, 200);
    if(healthone > 133){
        fill(0, 255, 0);
    } else if(healthone > 66 && healthone < 133){
        fill(255, 255, 0);
    } else {
        fill(255, 0, 0);
    }
    rect(0, 380, healthone, 20);
    fill(0, 0, 0);
    textSize(20);
    text("Health", 0, 398);
    noStroke();
    if(healthone < 0){
        scene = 4;
    }
};
//level three
var astxthree = [random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500)];
var astythree = [random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400)];
var astysthree = [random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3)];
var astythreea = [random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500), random(200, 500)];
var astxthreea = [random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400), random(0, 1400)];
var astxsthreea = [random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3)];
var starkey = function(x, y){
    noFill();
    stroke(255, 255, 0);
    strokeWeight(2);
    ellipse(x, y, 10, 10);
    line(x + 5, y, x + 20, y);
    line(x + 20, y, x + 20, y + 3);
    line(x + 15, y, x + 15, y + 2);
};
var wolfxthree = [100, 700, 900, 500];
var wolfythree = [-2000, 2000, 2800, -2800];
var wolfxsthree = [random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5)];
var wolfysthree = [random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5)];
var wolfrthree = [1, 1, 1, 1];
var robotpowersource = function(x, y){
    strokeWeight(2);
    stroke(0, 0, 0);
    fill(100, 100, 100);
    rect(x, y, 50, 50);
    stroke(0, 200, 200);
    line(x + 25, y + 5, x + 15, y + 15);
    line(x + 15, y + 15, x + 35, y + 25);
    line(x + 35, y + 25, x + 25, y + 35);
    noStroke();
};
var electricity = function(x, y){
    fill(255, 255, 0, 50);
    noStroke();
    ellipse(x, y, 40, 40);
    ellipse(x - 5, y, 40, 40);
    ellipse(x + 5, y, 40, 40);
    ellipse(x, y - 5, 40, 40);
    ellipse(x, y + 5, 40, 40);
    ellipse(x - 5, y - 5, 40, 40);
    ellipse(x + 5, y - 5, 40, 40);
    ellipse(x - 5, y + 5, 40, 40);
    ellipse(x + 5, y + 5, 40, 40);
};
var elecxthree = [100, 1300];
var elecythree = [1300, 100];
var elecxsthree = [random(0.25, 0.75), random(0.25, 0.75)];
var elecysthree = [random(0.25, 0.75), random(0.25, 0.75)];
var scenenine = function(){
    background(255, 0, 0);
    fill(0, 0, 50);
    rect(spacex, spacey, 1400, 1400);
    star(spacex + 700, spacey + 500);
    star(spacex + 700, spacey + 300);
    star(spacex + 900, spacey + 300);
    star(spacex + 1100, spacey + 300);
    star(spacex + 1300, spacey + 300);
    star(spacex + 1300, spacey + 500);
    star(spacex + 1300, spacey + 700);
    star(spacex + 1300, spacey + 900);
    star(spacex + 1300, spacey + 1100);
    star(spacex + 1100, spacey + 1300);
    star(spacex + 900, spacey + 1300);
    bstar(spacex + 700, spacey + 1300);
    star(spacex + 500, spacey + 1300);
    star(spacex + 300, spacey + 1300);
    star(spacex + 100, spacey + 1300);
    star(spacex + 100, spacey + 1100);
    star(spacex + 100, spacey + 900);
    star(spacex + 100, spacey + 700);
    star(spacex + 100, spacey + 500);
    star(spacex + 100, spacey + 300);
    sign(spacex + 750, spacey + 625);
    star(spacex + 700, spacey + 900);
    star(spacex + 700, spacey + 1100);
    starkey(spacex + 100, spacey + 100);
    for(var i = 0; i < elecxthree.length; i++){
        electricity(spacex + elecxthree[i], spacey + elecythree[i]);
        if(spacex + elecxthree[i] < 200){
            elecxthree[i] += elecxsthree[i];
        }
        if(spacex + elecxthree[i] > 200){
            elecxthree[i] -= elecxsthree[i];
        }
        if(spacey + elecythree[i] < 200){
            elecythree[i] += elecysthree[i];
        }
        if(spacey + elecythree[i] > 200){
            elecythree[i] -= elecysthree[i];
        }
        if(spacex + elecxthree[i] - 25 < 225 && spacex + elecxthree[i] + 25 > 175 && spacey + elecythree[i] - 25 < 225 && spacey + elecythree[i] + 25 > 175){
            healthone -= 1;
        }
    }
    if(spacex + 750 < 225 && spacex + 800 > 175 && spacey + 625 < 225 && spacey + 685 > 175){
            textSize(18);
            fill(255, 255, 0);
            text("In this level, there is a key you must find before going to the big star. Also, a new type of enemy, the electricity orb, is like the normal enemy exept it is slow and can not be destroyed. Good luck!", 0, 1, 400, 400);
    }
    if(spacex + 100 > 175 && spacex + 100 < 225 && spacey + 100 > 175 && spacey + 100 < 225){
        kcthree = 1;
    }
    if(kcthree === 1){
        starkey(210, 390);
    }
    if(spacex + 700 > 175 && spacex + 700 < 225 && spacey + 1300 > 175 && spacey + 1300 < 225 && kcthree === 1){
        scene = 4;
        if(levelc === 3){
            levelc = 4;
        }
    }
    if(character === 1){
        noStroke();
        bombplanet(200, 200, pr);
    }
    if(character === 2){
        iceplanet(200, 200, pr);
    }
    if(character === 3){
        smasherplanet(200, 200, pr);
    }
    if(character === 4){
        laserplanet(200, 200, pr);
    }
    if(keyIsPressed && keyCode === RIGHT){
        pr = 2;
        spacex -= 2;
    } else if(keyIsPressed && keyCode === UP){
        pr = 3;
        spacey += 2;
    } else if(keyIsPressed && keyCode === LEFT){
        pr = 4;
        spacex += 2;
    } else if(keyIsPressed && keyCode === DOWN){
        pr = 1;
        spacey -= 2;
    }
    if(spacex + 1400 < 225){
        spacex += 2;
        healthone -= 0.1;
    }
    if(spacex > 175){
        spacex -= 2;
        healthone -= 0.1;
    }
    if(spacey + 1400 < 225){
        spacey += 2;
        healthone -= 0.1;
    }
    if(spacey > 175){
        spacey -= 2;
        healthone -= 0.1;
    }
    if(keyIsPressed && keyCode === 49){
        if(pr === 1){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(225, 225, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(225, 225, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(225, 200, 225, 225);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(225, 200, 225, 225);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(215, 220, 20, 10, 10);
                noStroke();
            }
        }
        if(pr === 2){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(245, 200, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(245, 200, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(225, 200, 245, 200);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(225, 200, 245, 200);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(240, 190, 10, 20, 10);
                noStroke();
            }
        }
        if(pr === 3){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(200, 155, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(200, 155, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(175, 200, 175, 175);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(175, 200, 175, 175);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(165, 170, 20, 10, 10);
                noStroke();
            }
        }
        if(pr === 4){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(155, 200, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(155, 200, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(175, 200, 155, 200);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(175, 200, 155, 200);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(150, 190, 10, 20, 10);
                noStroke();
            }
        }
    }
    for(var i = 0; i < astxthree.length; i++){
        noStroke();
        asteroid(spacex + astxthree[i], spacey + astythree[i]);
        astythree[i] += astysthree[i];
        if(astythree[i] > 1400){
            astythree[i] -= 1400;
        }
        if(spacex + astxthree[i] - 15 < 225 && spacex + astxthree[i] + 15 > 175 && spacey + astythree[i] - 15 < 225 && spacey + astythree[i] + 15 > 175){
            healthone -= 0.7;
        }
    }
    for(var i = 0; i < astxthreea.length; i++){
        asteroid(spacex + astxthreea[i], spacey + astythreea[i]);
        astxthreea[i] += astxsthreea[i];
        if(astxthreea[i] > 1400){
            astxthreea[i] -= 1400;
        }
        if(spacex + astxthreea[i] - 15 < 225 && spacex + astxthreea[i] + 15 > 175 && spacey + astythreea[i] - 15 < 225 && spacey + astythreea[i] + 15 > 175){
            healthone -= 0.7;
        }
    }
    for(var i = 0; i < wolfxthree.length; i++){
        if(wolflivethree[i] === 1){
        wolfplanet(spacex + wolfxthree[i], spacey + wolfythree[i], wolfrthree[i]);
        if(spacex + wolfxthree[i] > 200){
            wolfxthree[i] -= wolfxsthree[i];
            wolfrthree[i] = 2;
        }
        if(spacex + wolfxthree[i] < 200){
            wolfxthree[i] += wolfxsthree[i];
            wolfrthree[i] = 4;
        }
        if(spacey + wolfythree[i] > 200){
            wolfythree[i] -= wolfysthree[i];
            wolfrthree[i] = 3;
        }
        if(spacey + wolfythree[i] < 200){
            wolfythree[i] += wolfysthree[i];
            wolfrthree[i] = 1;
        }
        if(spacex + wolfxthree[i] - 15 < 225 && spacex + wolfxthree[i] + 15 > 175 && spacey + wolfythree[i] - 15 < 225 && spacey + wolfythree[i] + 15 > 175){
            healthone -= 0.5;
        }
        }
        if(keyIsPressed && keyCode === 49){
        if(spacex + wolfxthree[i] - 25 < 275 && spacex + wolfxthree[i] + 25 > 225 && spacey + wolfythree[i] - 25 < 225 && spacey + wolfythree[i] + 25 > 175 && pr === 2){
            wolflivethree[i] = 0;
        }
        if(spacex + wolfxthree[i] + 25 > 125 && spacex + wolfxthree[i] - 25 < 175 && spacey + wolfythree[i] - 25 < 225 && spacey + wolfythree[i] + 25 > 175 && pr === 4){
            wolflivethree[i] = 0;
        }
        if(spacex + wolfxthree[i] - 25 < 225 && spacex + wolfxthree[i] + 25 > 175 && spacey + wolfythree[i] - 15 < 225 && spacey + wolfythree[i] + 35 > 175 && pr === 3){
            wolflivethree[i] = 0;
        }
        if(spacex + wolfxthree[i] - 25 < 225 && spacex + wolfxthree[i] + 25 > 175 && spacey + wolfythree[i] - 35 < 225 && spacey + wolfythree[i] + 15 > 175 && pr === 1){
            wolflivethree[i] = 0;
        }
    }
    }
    strokeWeight(2);
    stroke(200, 200, 200);
    if(healthone > 133){
        fill(0, 255, 0);
    } else if(healthone > 66 && healthone < 133){
        fill(255, 255, 0);
    } else {
        fill(255, 0, 0);
    }
    rect(0, 380, healthone, 20);
    fill(0, 0, 0);
    textSize(20);
    text("Health", 0, 398);
    noStroke();
    if(healthone < 0){
        scene = 4;
    }
};
var lasershooter = function(x, y, on){
    if(on === 1){
        stroke(255, 0, 0);
        strokeWeight(5);
        line(x, y, x + 400, y);
        line(x, y, x - 400, y);
        line(x, y, x, y + 400);
        line(x, y, x, y - 400);
    }
    stroke(255, 0, 0, 100);
    strokeWeight(5);
    line(x, y, x + 400, y);
    line(x, y, x - 400, y);
    line(x, y, x, y + 400);
    line(x, y, x, y - 400);
    fill(150, 150, 150);
    stroke(100, 100, 100);
    strokeWeight(2);
    rect(x - 5, y - 30, 10, 20);
    rect(x - 30, y - 5, 20, 10);
    rect(x - 5, y + 10, 10, 20);
    rect(x + 10, y - 5, 20, 10);
    ellipse(x, y, 50, 50);
    fill(255, 0, 0);
    ellipse(x, y, 25, 25); 
};
//level four
var lsxfour = [random(50, 650), random(50, 650), random(50, 650), random(50, 650), random(50, 650), random(50, 650), random(50, 650), random(50, 650), random(750, 1350), random(750, 1350), random(750, 1350), random(750, 1350), random(750, 1350), random(750, 1350), random(750, 1350), random(750, 1350)];
var lsyfour = [random(50, 650), random(50, 650), random(50, 650), random(50, 650), random(750, 1350), random(750, 1350), random(750, 1350), random(750, 1350), random(50, 650), random(50, 650), random(50, 650), random(50, 650), random(750, 1350), random(750, 1350), random(750, 1350), random(750, 1350)];
var lsonfour = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var lssonfour = [random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000)];
var timefour = 0;
var elecxfour = [700, 700];
var elecyfour = [0, 1300];
var elecxsfour = [random(0.25, 0.75), random(0.25, 0.75)];
var elecysfour = [random(0.25, 0.75), random(0.25, 0.75)];
var sceneten = function(){
    background(255, 0, 0);
    fill(0, 0, 50);
    rect(spacex, spacey, 1400, 1400);
    starkey(spacex + 50, spacey + 50);
    starkey(spacex + 50, spacey + 1350);
    starkey(spacex + 1350, spacey + 50);
    bstar(spacex + 1350, spacey + 1350);
    sign(spacex + 750, spacey + 685);
    if(spacex + 750 > 175 && spacex + 750 < 225 && spacey + 685 > 175 && spacey + 685 < 225){
        textSize(20);
        fill(255, 255, 0);
        text("In this level, there are three keys located in three corners of the map. In the last corner is the exit. Don't touch the lasers. Good luck!", 0, 15, 400, 400);
    }
    if(spacex + 50 > 175 && spacex + 50 < 225 && spacey + 50 > 175 && spacey + 50 < 225){
        keycaught[0] = 1;
    }
    if(keycaught[0] === 1){
        starkey(205, 390);
    }
    if(spacex + 50 > 175 && spacex + 50 < 225 && spacey + 1350 > 175 && spacey + 1350 < 225){
        keycaught[1] = 1;
    }
    if(keycaught[1] === 1){
        starkey(235, 390);
    }
    if(spacex + 1350 > 175 && spacex + 1350 < 225 && spacey + 50 > 175 && spacey + 50 < 225){
        keycaught[2] = 1;
    }
    if(keycaught[2] === 1){
        starkey(265, 390);
    }
    if(keycaught[0] === 1 && keycaught[1] === 1 && keycaught[2] === 1 && spacex + 1350 > 175 && spacex + 1350 < 225 && spacey + 1350 > 175 && spacey + 1350 < 225){
        scene = 4;
        if(levelc === 4){
            levelc = 5;
        }
    }
    for(var i = 0; i < lsxfour.length; i ++){
        lasershooter(spacex + lsxfour[i], spacey + lsyfour[i], lsonfour[i]);
        timefour += 1;
        if(timefour > lssonfour[i] && timefour < lssonfour[i] + 1000){
            lsonfour[i] = 1;
        } else {
            lsonfour[i] = 0;
        }
        if(timefour > 2000){
            timefour -= 2000;
        }
        if(spacex + lsxfour[i] - 2.5 < 225 && spacex + lsxfour[i] + 2.5 > 175 && spacey + lsyfour[i] < 225 && spacey + lsyfour[i] + 400 > 175 && lsonfour[i] === 1){
            healthone -= 0.5;
        }
        if(spacex + lsxfour[i] > 175 && spacex + lsxfour[i] - 400 < 225 && spacey + lsyfour[i] - 2.5 < 225 && spacey + lsyfour[i] + 2.5 > 175 && lsonfour[i] === 1){
            healthone -= 0.5;
        }
        if(spacex + lsxfour[i] - 2.5 < 225 && spacex + lsxfour[i] + 2.5 > 175 && spacey + lsyfour[i] > 175 && spacey + lsyfour[i] - 400 < 225 && lsonfour[i] === 1){
            healthone -= 0.5;
        }
        if(spacex + lsxfour[i] < 225 && spacex + lsxfour[i] + 400 > 175 && spacey + lsyfour[i] - 2.5 < 225 && spacey + lsyfour[i] + 2.5 > 175 && lsonfour[i] === 1){
            healthone -= 0.5;
        }
    }
    for(var i = 0; i < elecxfour.length; i++){
        electricity(spacex + elecxfour[i], spacey + elecyfour[i]);
        if(spacex + elecxfour[i] < 200){
            elecxfour[i] += elecxsfour[i];
        }
        if(spacex + elecxfour[i] > 200){
            elecxfour[i] -= elecxsfour[i];
        }
        if(spacey + elecyfour[i] < 200){
            elecyfour[i] += elecysfour[i];
        }
        if(spacey + elecyfour[i] > 200){
            elecyfour[i] -= elecysfour[i];
        }
        if(spacex + elecxfour[i] + 25 > 175 && spacex + elecxfour[i] - 25 < 225 && spacey + elecyfour[i] + 25 > 175 && spacex + elecyfour[i] -25 < 225){
            healthone -= 1;
        }
    }
    if(character === 1){
        noStroke();
        bombplanet(200, 200, pr);
    }
    if(character === 2){
        iceplanet(200, 200, pr);
    }
    if(character === 3){
        smasherplanet(200, 200, pr);
    }
    if(character === 4){
        laserplanet(200, 200, pr);
    }
    if(keyIsPressed && keyCode === RIGHT){
        pr = 2;
        spacex -= 2;
    } else if(keyIsPressed && keyCode === UP){
        pr = 3;
        spacey += 2;
    } else if(keyIsPressed && keyCode === LEFT){
        pr = 4;
        spacex += 2;
    } else if(keyIsPressed && keyCode === DOWN){
        pr = 1;
        spacey -= 2;
    }
    if(spacex + 1400 < 225){
        spacex += 2;
        healthone -= 0.1;
    }
    if(spacex > 175){
        spacex -= 2;
        healthone -= 0.1;
    }
    if(spacey + 1400 < 225){
        spacey += 2;
        healthone -= 0.1;
    }
    if(spacey > 175){
        spacey -= 2;
        healthone -= 0.1;
    }
    if(keyIsPressed && keyCode === 49){
        if(pr === 1){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(225, 225, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(225, 225, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(225, 200, 225, 225);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(225, 200, 225, 225);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(215, 220, 20, 10, 10);
                noStroke();
            }
        }
        if(pr === 2){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(245, 200, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(245, 200, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(225, 200, 245, 200);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(225, 200, 245, 200);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(240, 190, 10, 20, 10);
                noStroke();
            }
        }
        if(pr === 3){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(200, 155, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(200, 155, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(175, 200, 175, 175);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(175, 200, 175, 175);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(165, 170, 20, 10, 10);
                noStroke();
            }
        }
        if(pr === 4){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(155, 200, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(155, 200, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(175, 200, 155, 200);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(175, 200, 155, 200);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(150, 190, 10, 20, 10);
                noStroke();
            }
        }
    }
    strokeWeight(2);
    stroke(200, 200, 200);
    if(healthone > 133){
        fill(0, 255, 0);
    } else if(healthone > 66 && healthone < 133){
        fill(255, 255, 0);
    } else {
        fill(255, 0, 0);
    }
    rect(0, 380, healthone, 20);
    fill(0, 0, 0);
    textSize(20);
    text("Health", 0, 398);
    noStroke();
    if(healthone < 0){
        scene = 4;
    }
};
//level five
var spacex5 = -800;
var spacey5 = -800;
var cooldown = 200;
var lsxfive = [random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900)];
var lsyfive = [random(100, 900), random(1100, 1900), random(100, 900), random(1100, 1900), random(100, 900), random(1100, 1900), random(100, 900), random(1100, 1900)];
var lsonfive = [0, 0, 0, 0, 0, 0, 0, 0];
var lssonfive = [random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000)];
var timefive = 0;
//asteroid vars 5
var astxfive1 = [random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900)];
var astyfive1 = [random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000)];
var astsfive1 = [random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3)];
var astxfive2 = [random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000)];
var astyfive2 = [random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(100, 900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900), random(1100, 1900)];
var astsfive2 = [random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3), random(1, 3)];
var armorwolfplanet = function(x, y, r){
    if(r === 1){
        stroke(200, 50, 0);
        strokeWeight(2);
        fill(209, 184, 84);
        ellipse(x, y, 50, 50);
        line(x - 17, y - 16, x - 8, y - 8);
        line(x - 8, y - 8, x - 6, y - 10);
        line(x - 6, y - 10, x, y - 4);
        line(x, y - 4, x + 6, y - 10);
        line(x + 6, y - 10, x + 8, y - 8);
        line(x + 8, y - 8, x + 17, y - 16);
        ellipse(x + 10, y, 10, 10);
        ellipse(x - 10, y, 10, 10);
        line(x, y - 4, x, y + 10);
        arc(x, y + 15, 10, 10, 180, 360);
        stroke(50, 50, 50);
        fill(150, 150, 150);
        ellipse(x, y - 25, 30, 20);
        ellipse(x - 25, y, 20, 30);
        ellipse(x + 25, y, 20, 30);
        
    }
    if(r === 2){
        stroke(200, 50, 0);
        strokeWeight(2);
        fill(209, 184, 84);
        ellipse(x, y, 50, 50);
        line(x, y - 25, x + 25, y);
        ellipse(x + 5, y - 5, 10, 10);
        arc(x + 21.4, y + 12.5, 10, 10, 180, 270);
        stroke(50, 50, 50);
        fill(150, 150, 150);
        ellipse(x, y - 25, 30, 20);
        ellipse(x - 15, y, 20, 30);
    }
    if(r === 3){
        stroke(200, 50, 0);
        strokeWeight(2);
        fill(209, 184, 84);
        ellipse(x, y, 50, 50);
        stroke(50, 50, 50);
        fill(150, 150, 150);
        ellipse(x, y - 25, 30, 20);
        ellipse(x - 25, y, 20, 30);
        ellipse(x + 25, y, 20, 30);
    }
    if(r === 4){
        stroke(200, 50, 0);
        strokeWeight(2);
        fill(209, 184, 84);
        ellipse(x, y, 50, 50);
        line(x, y - 25, x - 25, y);
        ellipse(x - 5, y - 5, 10, 10);
        arc(x - 21.4, y + 12.5, 10, 10, 270, 360);
        stroke(50, 50, 50);
        fill(150, 150, 150);
        ellipse(x, y - 25, 30, 20);
        ellipse(x + 15, y, 20, 30);
    }
};
var wolfx5 = [1000, 3000, 0, 300];
var awolfx5 = [-300, 2000, 4000, -5000];
var wolfy5 = [200, 2000, -200, -2000];
var awolfy5 = [600, 1500, 4400, -4000];
var wolfxs5 = [random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5)];
var wolfys5 = [random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5)];
var awolfxs5 = [random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5)];
var awolfys5 = [random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5)];
var wolfr5 = [1, 1, 1, 1];
var awolfr5 = [1, 1, 1, 1];
var sceneeleven = function(){
    background(255, 0, 0);
    fill(0, 0, 50);
    rect(spacex5, spacey5, 2000, 2000);
    sign(spacex5 + 1050, spacey5 + 1050);
    //stars{
    for(var i = 100; i <= 1900; i += 200){
        star(spacex5 + i, spacey5 + 100);
    }
    for(var i = 100; i <= 1900; i += 200){
        star(spacex5 + 100, spacey5 + i);
    }
    for(var i = 100; i <= 1900; i += 200){
        star(spacex5 + i, spacey5 + 1900);
    }
    for(var i = 100; i <= 1900; i += 200){
        star(spacex5 + 1900, spacey5 + i);
    }
    for(var i = 100; i <= 1900; i += 200){
        star(spacex5 + 1000, spacey5 + i);
    }
    for(var i = 100; i <= 1900; i += 200){
        star(spacex5 + i, spacey5 + 1000);
    }
    //}
    //keys{
    starkey(spacex5 + 1000, spacey5 + 100);
    if(spacex5 + 1000 > 175 && spacex5 + 1000 < 225 && spacey5 + 100 > 175 && spacey5 + 100 < 225){
        keycaught5[0] = 1;
    }
    if(keycaught5[0] === 1){
        starkey(210, 390);
    }
    starkey(spacex5 + 1000, spacey5 + 1900);
    if(spacex5 + 1000 > 175 && spacex5 + 1000 < 225 && spacey5 + 1900 > 175 && spacey5 + 1900 < 225){
        keycaught5[1] = 1;
    }
    if(keycaught5[1] === 1){
        starkey(240, 390);
    }
    starkey(spacex5 + 100, spacey5 + 1000);
    if(spacex5 + 100 > 175 && spacex5 + 100 < 225 && spacey5 + 1000 > 175 && spacey5 + 1000 < 225){
        keycaught5[2] = 1;
    }
    if(keycaught5[2] === 1){
        starkey(270, 390);
    }
    starkey(spacex5 + 1900, spacey5 + 1000);
    if(spacex5 + 1900 > 175 && spacex5 + 1900 < 225 && spacey5 + 1000 > 175 && spacey5 + 1000 < 225){
        keycaught5[3] = 1;
    }
    if(keycaught5[3] === 1){
        starkey(300, 390);
    }
    //}
    //exit{
    bstar(spacex5 + 1900, spacey5 + 1900);
    if(spacex5 + 1900 > 175 && spacex5 + 1900 < 225 && spacey5 + 1900 > 175 && spacey5 + 1900 < 225 && keycaught5[0] === 1 && keycaught5[2] === 1 && keycaught5[3] === 1){
        scene = 4;
        if(levelc === 5){
            levelc = 6;
        }
    }
    //}
    for(var i = 0; i < lsxfive.length; i ++){
        lasershooter(spacex5 + lsxfive[i], spacey5 + lsyfive[i], lsonfive[i]);
        timefive += 1;
        if(timefive > lssonfive[i] && timefive < lssonfive[i] + 1000){
            lsonfive[i] = 1;
        } else {
            lsonfive[i] = 0;
        }
        if(timefive > 2000){
            timefive -= 2000;
        }
        if(spacex5 + lsxfive[i] - 2.5 < 225 && spacex5 + lsxfive[i] + 2.5 > 175 && spacey5 + lsyfive[i] < 225 && spacey5 + lsyfive[i] + 400 > 175 && lsonfive[i] === 1){
            healthone -= 0.5;
        }
        if(spacex5 + lsxfive[i] > 175 && spacex5 + lsxfive[i] - 400 < 225 && spacey5 + lsyfive[i] - 2.5 < 225 && spacey5 + lsyfive[i] + 2.5 > 175 && lsonfive[i] === 1){
            healthone -= 0.5;
        }
        if(spacex5 + lsxfive[i] - 2.5 < 225 && spacex5 + lsxfive[i] + 2.5 > 175 && spacey5 + lsyfive[i] > 175 && spacey5 + lsyfive[i] - 400 < 225 && lsonfive[i] === 1){
            healthone -= 0.5;
        }
        if(spacex5 + lsxfive[i] < 225 && spacex5 + lsxfive[i] + 400 > 175 && spacey5 + lsyfive[i] - 2.5 < 225 && spacey5 + lsyfive[i] + 2.5 > 175 && lsonfive[i] === 1){
            healthone -= 0.5;
        }
    }
    for(var i = 0; i < astxfive1.length; i++){
        asteroid(spacex5 + astxfive1[i], spacey5 + astyfive1[i]);
        astyfive1[i] += astsfive1[i];
        if(astyfive1[i] > 2000){
            astyfive1[i] -= 2000;
        }
        if(spacex5 + astxfive1[i] - 15 < 225 && spacex5 + astxfive1[i] + 15 > 175 && spacey5 + astyfive1[i] - 15 < 225 && spacey5 + astyfive1[i] + 15 > 175){
            healthone -= 0.7;
        }
        asteroid(spacex5 + astxfive2[i], spacey5 + astyfive2[i]);
        astxfive2[i] += astsfive2[i];
        if(astxfive2[i] > 2000){
            astxfive2[i] -= 2000;
        }
        if(spacex5 + astxfive2[i] - 15 < 225 && spacex5 + astxfive2[i] + 15 > 175 && spacey5 + astyfive2[i] - 15 < 225 && spacey5 + astyfive2[i] + 15 > 175){
            healthone -= 0.7;
        }
    }
    for(var i = 0; i < wolfx5.length; i++){
        if(wolflive5[i] === 1){
        wolfplanet(spacex5 + wolfx5[i], spacey5 + wolfy5[i], wolfr5[i]);
        if(spacex5 + wolfx5[i] > 200){
            wolfx5[i] -= wolfxs5[i];
        }
        if(spacex5 + wolfx5[i] < 200){
            wolfx5[i] += wolfxs5[i];
        }
        if(spacey5 + wolfy5[i] > 200){
            wolfy5[i] -= wolfys5[i];
        }
        if(spacey5 + wolfy5[i] < 200){
            wolfy5[i] += wolfys5[i];
        }
         if(spacex5 + wolfx5[i] - 15 < 225 && spacex5 + wolfx5[i] + 15 > 175 && spacey5 + wolfy5[i] - 15 < 225 && spacey5 + wolfy5[i] + 15 > 175){
            healthone -= 0.5;
        }
        if(keyIsPressed && keyCode === 49){
        if(spacex5 + wolfx5[i] - 25 < 275 && spacex5 + wolfx5[i] + 25 > 225 && spacey5 + wolfy5[i] - 25 < 225 && spacey5 + wolfy5[i] + 25 > 175 && pr === 2){
            wolflive5[i] = 0;
        }
        if(spacex5 + wolfx5[i] + 25 > 125 && spacex5 + wolfx5[i] - 25 < 175 && spacey5 + wolfy5[i] - 25 < 225 && spacey + wolfy5[i] + 25 > 175 && pr === 4){
            wolflive5[i] = 0;
        }
        if(spacex5 + wolfx5[i] - 25 < 225 && spacex5 + wolfx5[i] + 25 > 175 && spacey5 + wolfy5[i] - 15 < 225 && spacey5 + wolfy5[i] + 35 > 175 && pr === 3){
            wolflive5[i] = 0;
        }
        if(spacex5 + wolfx5[i] - 25 < 225 && spacex5 + wolfx5[i] + 25 > 175 && spacey5 + wolfy5[i] - 35 < 225 && spacey5 + wolfy5[i] + 15 > 175 && pr === 1){
            wolflive5[i] = 0;
        }
        }
                if(keyIsPressed && keyCode === 50 && cooldown < 0){
        if(spacex5 + wolfx5[i] - 25 < 280 && spacex5 + wolfx5[i] + 25 > 225 && spacey5 + wolfy5[i] - 25 < 230 && spacey5 + wolfy5[i] + 25 > 170 && pr === 2){
            wolflive5[i] = 0;
        }
        if(spacex5 + wolfx5[i] + 25 > 120 && spacex5 + wolfx5[i] - 25 < 175 && spacey5 + wolfy5[i] - 25 < 230 && spacey + wolfy5[i] + 25 > 170 && pr === 4){
            wolflive5[i] = 0;
        }
        if(spacex5 + wolfx5[i] - 25 < 225 && spacex5 + wolfx5[i] + 25 > 175 && spacey5 + wolfy5[i] - 15 < 225 && spacey5 + wolfy5[i] + 35 > 175 && pr === 3){
            wolflive5[i] = 0;
        }
        if(spacex5 + wolfx5[i] - 25 < 225 && spacex5 + wolfx5[i] + 25 > 175 && spacey5 + wolfy5[i] - 35 < 225 && spacey5 + wolfy5[i] + 15 > 175 && pr === 1){
            wolflive5[i] = 0;
        }
        }
        }
    }
    for(var i = 0; i < awolfx5.length; i++){
        if(awolflive5[i] === 1){
        armorwolfplanet(spacex5 + awolfx5[i], spacey5 + awolfy5[i], awolfr5[i]);
        if(spacex5 + awolfx5[i] > 200){
            awolfx5[i] -= awolfxs5[i];
        }
        if(spacex5 + awolfx5[i] < 200){
            awolfx5[i] += awolfxs5[i];
        }
        if(spacey5 + awolfy5[i] > 200){
            awolfy5[i] -= awolfys5[i];
        }
        if(spacey5 + awolfy5[i] < 200){
            awolfy5[i] += awolfys5[i];
        }
         if(spacex5 + awolfx5[i] - 15 < 225 && spacex5 + awolfx5[i] + 15 > 175 && spacey5 + awolfy5[i] - 15 < 225 && spacey5 + awolfy5[i] + 15 > 175){
            healthone -= 0.5;
        }
        if(keyIsPressed && keyCode === 49){
        if(spacex5 + awolfx5[i] - 25 < 275 && spacex5 + awolfx5[i] + 25 > 225 && spacey5 + awolfy5[i] - 25 < 225 && spacey5 + awolfy5[i] + 25 > 175 && pr === 2){
            awolfh5[i] -= 5;
        }
        if(spacex5 + awolfx5[i] + 25 > 125 && spacex5 + awolfx5[i] - 25 < 175 && spacey5 + awolfy5[i] - 25 < 225 && spacey + awolfy5[i] + 25 > 175 && pr === 4){
            awolfh5[i] -= 5;
        }
        if(spacex5 + awolfx5[i] - 25 < 225 && spacex5 + awolfx5[i] + 25 > 175 && spacey5 + awolfy5[i] - 15 < 225 && spacey5 + awolfy5[i] + 35 > 175 && pr === 3){
            awolfh5[i] -= 5;
        }
        if(spacex5 + awolfx5[i] - 25 < 225 && spacex5 + awolfx5[i] + 25 > 175 && spacey5 + awolfy5[i] - 35 < 225 && spacey5 + awolfy5[i] + 15 > 175 && pr === 1){
            awolfh5[i] -= 5;
        }
        }
                if(keyIsPressed && keyCode === 50 && cooldown < 0){
        if(spacex5 + awolfx5[i] - 25 < 280 && spacex5 + awolfx5[i] + 25 > 225 && spacey5 + awolfy5[i] - 25 < 230 && spacey5 + awolfy5[i] + 25 > 170 && pr === 2){
            awolfh5[i] -= 50;
        }
        if(spacex5 + awolfx5[i] + 25 > 120 && spacex5 + awolfx5[i] - 25 < 175 && spacey5 + awolfy5[i] - 25 < 230 && spacey + awolfy5[i] + 25 > 170 && pr === 4){
            awolfh5[i] -= 50;
        }
        if(spacex5 + awolfx5[i] - 25 < 225 && spacex5 + awolfx5[i] + 25 > 175 && spacey5 + awolfy5[i] - 15 < 225 && spacey5 + awolfy5[i] + 35 > 175 && pr === 3){
            awolfh5[i] -= 50;
        }
        if(spacex5 + awolfx5[i] - 25 < 225 && spacex5 + awolfx5[i] + 25 > 175 && spacey5 + awolfy5[i] - 35 < 225 && spacey5 + awolfy5[i] + 15 > 175 && pr === 1){
            awolfh5[i] -= 50;
        }
        }
        if(awolfh5[i] < 0){
            awolflive5[i] = 0;
        }
        }
    }
    if(spacex5 + 1050 < 225 && spacex5 + 1100 > 175 && spacey5 + 1050 < 225 && spacey5 + 1075 > 175){
        textSize(20);
        fill(255, 255, 0);
        text("New power unlocked! Press and hold the direction you want to attack, and then press 2.", 0, 20, 400, 400);
    }
    if(character === 1){
        noStroke();
        bombplanet(200, 200, pr);
    }
    if(character === 2){
        iceplanet(200, 200, pr);
    }
    if(character === 3){
        smasherplanet(200, 200, pr);
    }
    if(character === 4){
        laserplanet(200, 200, pr);
    }
    if(keyIsPressed && keyCode === RIGHT){
        pr = 2;
        spacex5 -= 2;
    } else if(keyIsPressed && keyCode === UP){
        pr = 3;
        spacey5 += 2;
    } else if(keyIsPressed && keyCode === LEFT){
        pr = 4;
        spacex5 += 2;
    } else if(keyIsPressed && keyCode === DOWN){
        pr = 1;
        spacey5 -= 2;
    }
    if(spacex5 + 2000 < 225){
        spacex5 += 2;
        healthone -= 0.1;
    }
    if(spacex5 > 175){
        spacex5 -= 2;
        healthone -= 0.1;
    }
    if(spacey5 + 2000 < 225){
        spacey5 += 2;
        healthone -= 0.1;
    }
    if(spacey5 > 175){
        spacey5 -= 2;
        healthone -= 0.1;
    }
    if(keyIsPressed && keyCode === 50 && cooldown < 0){
        if(pr === 1){
            if(character === 1){
                fill(255, 0, 0);
                triangle(175, 225, 225, 225, 200, 250);
                fill(255, 150, 0);
                triangle(185, 225, 215, 225, 200, 240);
                fill(255, 255, 0);
                triangle(195, 225, 205, 225, 200, 230);
            }
            if(character === 2){
                strokeWeight(10);
                stroke(255, 255, 255);
                line(225, 200, 225, 250);
                line(210, 255, 240, 255);
            }
            if(character === 3){
                stroke(255, 150, 0);
                strokeWeight(10);
                noFill();
                ellipse(200, 250, 20, 20);
                noStroke();
                fill(255, 150, 0);
                rect(195, 225, 10, 10);
                rect(175, 245, 10, 10);
                rect(195, 265, 10, 10);
                rect(220, 245, 10, 10);
            }
        }
        if(pr === 2){
            if(character === 1){
                fill(255, 0, 0);
                triangle(225, 225, 225, 175, 250, 200);
                fill(255, 150, 0);
                triangle(225, 215, 225, 185, 240, 200);
                fill(255, 255, 0);
                triangle(225, 205, 225, 195, 230, 200);
            }
            if(character === 2){
                strokeWeight(10);
                stroke(255, 255, 255);
                line(225, 200, 275, 200);
                line(280, 185, 280, 215);
            }
            if(character === 3){
                stroke(255, 150, 0);
                strokeWeight(10);
                noFill();
                ellipse(250, 200, 20, 20);
                noStroke();
                fill(255, 150, 0);
                rect(225, 195, 10, 10);
                rect(245, 175, 10, 10);
                rect(275, 195, 10, 10);
                rect(245, 215, 10, 10);
            }
        }
        if(pr === 3){
            if(character === 1){
                fill(255, 0, 0);
                triangle(175, 175, 225, 175, 200, 150);
                fill(255, 150, 0);
                triangle(185, 175, 215, 175, 200, 160);
                fill(255, 255, 0);
                triangle(195, 175, 205, 175, 200, 170);
            }
            if(character === 2){
                strokeWeight(10);
                stroke(255, 255, 255);
                line(175, 200, 175, 150);
                line(160, 145, 190, 145);
            }
            if(character === 3){
                stroke(255, 150, 0);
                strokeWeight(10);
                noFill();
                ellipse(200, 150, 20, 20);
                noStroke();
                fill(255, 150, 0);
                rect(195, 175, 10, 10);
                rect(175, 145, 10, 10);
                rect(195, 135, 10, 10);
                rect(220, 145, 10, 10);
            }
        }
        if(pr === 4){
            if(character === 1){
                fill(255, 0, 0);
                triangle(175, 225, 175, 175, 150, 200);
                fill(255, 150, 0);
                triangle(175, 215, 175, 185, 160, 200);
                fill(255, 255, 0);
                triangle(175, 205, 175, 195, 170, 200);
            }
            if(character === 2){
                strokeWeight(10);
                stroke(255, 255, 255);
                line(175, 200, 125, 200);
                line(120, 185, 120, 215);
            }
            if(character === 3){
                stroke(255, 150, 0);
                strokeWeight(10);
                noFill();
                ellipse(150, 200, 20, 20);
                noStroke();
                fill(255, 150, 0);
                rect(175, 195, 10, 10);
                rect(145, 175, 10, 10);
                rect(125, 195, 10, 10);
                rect(145, 215, 10, 10);
            }
        }
        cooldown = 200;
    }
                
    if(keyIsPressed && keyCode === 49){
        if(pr === 1){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(225, 225, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(225, 225, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(225, 200, 225, 225);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(225, 200, 225, 225);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(215, 220, 20, 10, 10);
                noStroke();
            }
        }
        if(pr === 2){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(245, 200, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(245, 200, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(225, 200, 245, 200);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(225, 200, 245, 200);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(240, 190, 10, 20, 10);
                noStroke();
            }
        }
        if(pr === 3){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(200, 155, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(200, 155, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(175, 200, 175, 175);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(175, 200, 175, 175);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(165, 170, 20, 10, 10);
                noStroke();
            }
        }
        if(pr === 4){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(155, 200, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(155, 200, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(175, 200, 155, 200);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(175, 200, 155, 200);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(150, 190, 10, 20, 10);
                noStroke();
            }
        }
    }
    strokeWeight(2);
    stroke(200, 200, 200);
    fill(255, 255, 0);
    rect(0, 370, cooldown, 10);
    cooldown -= 3;
    if(healthone > 133){
        fill(0, 255, 0);
    } else if(healthone > 66 && healthone < 133){
        fill(255, 255, 0);
    } else {
        fill(255, 0, 0);
    }
    rect(0, 380, healthone, 20);
    fill(0, 0, 0);
    textSize(20);
    text("Health", 0, 398);
    noStroke();
    if(healthone < 0){
        scene = 4;
    }
};
//boss
var boss = function(x, y, lson){
    if(lson === 1){
        stroke(255, 0, 0);
        strokeWeight(5);
        line(x, y, x - 400, y);
        line(x, y, x + 400, y);
        line(x, y, x, y - 400);
        line(x, y, x, y + 400);
    }
    stroke(100, 100, 100);
    strokeWeight(2);
    fill(150, 150, 150);
    rect(x - 5, y - 60, 10, 20);
    rect(x - 60, y - 5, 20, 10);
    rect(x + 40, y - 5, 20, 10);
    rect(x - 5, y + 40, 10, 20);
    ellipse(x, y, 100, 100);
    noStroke();
    fill(0, 0, 0);
    ellipse(x, y + 10, 40, 50);
    ellipse(x, y - 15, 30, 30);
    fill(255, 255, 255);
    ellipse(x, y + 10, 30, 40);
    ellipse(x - 5, y - 20, 7, 7);
    ellipse(x + 5, y - 20, 7, 7);
    fill(0, 0, 0);
    ellipse(x - 5, y - 20, 3, 3);
    ellipse(x + 5, y - 20, 3, 3);
    fill(255, 200, 0);
    triangle(x - 3, y - 15, x + 3, y - 15, x, y - 9);
    stroke(0, 100, 255);
    strokeWeight(5);
    line(x - 30, y - 20, x - 35, y - 15);
    line(x - 35, y - 15, x - 25, y - 5);
    line(x - 25, y - 5, x - 35, y + 5);
    line(x - 35, y + 5, x - 25, y + 15);
    line(x - 25, y + 15, x - 30, y + 20);
    //
    line(x + 30, y - 20, x + 35, y - 15);
    line(x + 35, y - 15, x + 25, y - 5);
    line(x + 25, y - 5, x + 35, y + 5);
    line(x + 35, y + 5, x + 25, y + 15);
    line(x + 25, y + 15, x + 30, y + 20);
};
var bx = 1000;
var by = 500;
var astx6 = [random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000)];
var asty6 = [random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000), random(0, 2000)];
var astxs6 = [random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(-3, 0), random(-3, 0), random(-3, 0), random(-3, 0), random(-3, 0), random(-3, 0), random(-3, 0), random(-3, 0)];
var astys6 = [random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3), random(0, 3)];
var lsx6 = [random(0, 900), random(0, 900), random(0, 900), random(0, 900), random(0, 900), random(0, 900), random(0, 900), random(0, 900), random(1100, 2000), random(1100, 2000), random(1100, 2000), random(1100, 2000), random(1100, 2000), random(1100, 2000), random(1100, 2000), random(1100, 2000)];
var lsy6 = [random(0, 900), random(0, 900), random(0, 900), random(0, 900), random(0, 900), random(0, 900), random(0, 900), random(0, 900), random(1100, 2000), random(1100, 2000), random(1100, 2000), random(1100, 2000), random(1100, 2000), random(1100, 2000), random(1100, 2000), random(1100, 2000)];
var lson6 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var lst6 = [random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000), random(0, 1000)];
var time6 = 0;
var bosson = 0;
var wolfx6 = [0, -500, 1000, 1500, -2000, -2500, 3000, 3500];
var wolfy6 = [0, 1000, -2000, 3000, 3500, -2500, 1500, -500];
var wolfxs6 = [random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5)];
var wolfys6 = [random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5)];
var awolfx6 = [0, -500, 1000, 1500, -2000, -2500, 3000, 3500];
var awolfy6 = [0, 1000, -2000, 3000, 3500, -2500, 1500, -500];
var awolfxs6 = [random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5)];
var awolfys6 = [random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5)];
var scenetwelve = function(){
    background(255, 0, 0);
    fill(0, 0, 50);
    rect(spacex5, spacey5, 2000, 2000);
    sign(spacex5 + 1050,  spacey5 + 1000);
    if(spacex5 + 1050 < 225 && spacex5 + 1100 > 175 && spacey5 + 1000 < 225 && spacey5 + 1050 > 175){
        textSize(20);
        fill(255, 255, 0);
        text("To beat the laser penguin planet, you need to defeat all of his minions. Then, he will be powerless!", 0, 10, 400, 400);
    }
    for(var i = 0; i < wolfx6.length; i++){
        if(wolflive6[i] === 1){
            wolfplanet(spacex5 + wolfx6[i], spacey5 + wolfy6[i], 1);
            if(spacex5 + wolfx6[i] > 200){
            wolfx6[i] -= wolfxs6[i];
        }
        if(spacex5 + wolfx6[i] < 200){
            wolfx6[i] += wolfxs6[i];
        }
        if(spacey5 + wolfy6[i] > 200){
            wolfy6[i] -= wolfys6[i];
        }
        if(spacey5 + wolfy6[i] < 200){
            wolfy6[i] += wolfys6[i];
        }
         if(spacex5 + wolfx6[i] - 15 < 225 && spacex5 + wolfx6[i] + 15 > 175 && spacey5 + wolfy6[i] - 15 < 225 && spacey5 + wolfy6[i] + 15 > 175){
            healthone -= 0.5;
        }
        if(keyIsPressed && keyCode === 49){
        if(spacex5 + wolfx6[i] - 25 < 275 && spacex5 + wolfx6[i] + 25 > 225 && spacey5 + wolfy6[i] - 25 < 225 && spacey5 + wolfy6[i] + 25 > 175 && pr === 2){
            wolflive6[i] = 0;
        }
        if(spacex5 + wolfx6[i] + 25 > 125 && spacex5 + wolfx6[i] - 25 < 175 && spacey5 + wolfy6[i] - 25 < 225 && spacey + wolfy6[i] + 25 > 175 && pr === 4){
            wolflive6[i] = 0;
        }
        if(spacex5 + wolfx6[i] - 25 < 225 && spacex5 + wolfx6[i] + 25 > 175 && spacey5 + wolfy6[i] - 15 < 225 && spacey5 + wolfy6[i] + 35 > 175 && pr === 3){
            wolflive6[i] = 0;
        }
        if(spacex5 + wolfx6[i] - 25 < 225 && spacex5 + wolfx6[i] + 25 > 175 && spacey5 + wolfy6[i] - 35 < 225 && spacey5 + wolfy6[i] + 15 > 175 && pr === 1){
            wolflive6[i] = 0;
        }
        }
                if(keyIsPressed && keyCode === 50 && cooldown < 0){
        if(spacex5 + wolfx6[i] - 25 < 280 && spacex5 + wolfx6[i] + 25 > 225 && spacey5 + wolfy6[i] - 25 < 230 && spacey5 + wolfy6[i] + 25 > 170 && pr === 2){
            wolflive6[i] = 0;
        }
        if(spacex5 + wolfx6[i] + 25 > 120 && spacex5 + wolfx6[i] - 25 < 175 && spacey5 + wolfy6[i] - 25 < 230 && spacey + wolfy6[i] + 25 > 170 && pr === 4){
            wolflive6[i] = 0;
        }
        if(spacex5 + wolfx6[i] - 25 < 225 && spacex5 + wolfx6[i] + 25 > 175 && spacey5 + wolfy6[i] - 15 < 225 && spacey5 + wolfy6[i] + 35 > 175 && pr === 3){
            wolflive6[i] = 0;
        }
        if(spacex5 + wolfx6[i] - 25 < 225 && spacex5 + wolfx6[i] + 25 > 175 && spacey5 + wolfy6[i] - 35 < 225 && spacey5 + wolfy6[i] + 15 > 175 && pr === 1){
            wolflive6[i] = 0;
        }
        }
        }
    }
    for(var i = 0; i < awolfx6.length; i++){
        if(awolflive6[i] === 1){
            armorwolfplanet(spacex5 + awolfx6[i], spacey5 + awolfy6[i], 1);
            if(spacex5 + awolfx6[i] > 200){
            awolfx6[i] -= awolfxs6[i];
        }
        if(spacex5 + awolfx6[i] < 200){
            awolfx6[i] += awolfxs6[i];
        }
        if(spacey5 + awolfy6[i] > 200){
            awolfy6[i] -= awolfys6[i];
        }
        if(spacey5 + awolfy6[i] < 200){
            awolfy6[i] += awolfys6[i];
        }
         if(spacex5 + awolfx6[i] - 15 < 225 && spacex5 + awolfx6[i] + 15 > 175 && spacey5 + awolfy6[i] - 15 < 225 && spacey5 + awolfy6[i] + 15 > 175){
            healthone -= 0.5;
        }
        if(keyIsPressed && keyCode === 49){
        if(spacex5 + awolfx6[i] - 25 < 275 && spacex5 + awolfx6[i] + 25 > 225 && spacey5 + awolfy6[i] - 25 < 225 && spacey5 + awolfy6[i] + 25 > 175 && pr === 2){
            awolfh6[i] -= 5;
        }
        if(spacex5 + awolfx6[i] + 25 > 125 && spacex5 + awolfx6[i] - 25 < 175 && spacey5 + awolfy6[i] - 25 < 225 && spacey + awolfy6[i] + 25 > 175 && pr === 4){
            awolfh6[i] -= 5;
        }
        if(spacex5 + awolfx6[i] - 25 < 225 && spacex5 + awolfx6[i] + 25 > 175 && spacey5 + awolfy6[i] - 15 < 225 && spacey5 + awolfy6[i] + 35 > 175 && pr === 3){
            awolfh6[i] -= 5;
        }
        if(spacex5 + awolfx6[i] - 25 < 225 && spacex5 + awolfx6[i] + 25 > 175 && spacey5 + awolfy6[i] - 35 < 225 && spacey5 + awolfy6[i] + 15 > 175 && pr === 1){
            awolfh6[i] -= 5;
        }
        }
                if(keyIsPressed && keyCode === 50 && cooldown < 0){
        if(spacex5 + awolfx6[i] - 25 < 280 && spacex5 + awolfx6[i] + 25 > 225 && spacey5 + awolfy6[i] - 25 < 230 && spacey5 + awolfy6[i] + 25 > 170 && pr === 2){
            awolfh6[i] -= 5;
        }
        if(spacex5 + awolfx6[i] + 25 > 120 && spacex5 + awolfx6[i] - 25 < 175 && spacey5 + awolfy6[i] - 25 < 230 && spacey + awolfy6[i] + 25 > 170 && pr === 4){
            awolfh6[i] -= 5;
        }
        if(spacex5 + awolfx6[i] - 25 < 225 && spacex5 + awolfx6[i] + 25 > 175 && spacey5 + awolfy6[i] - 15 < 225 && spacey5 + awolfy6[i] + 35 > 175 && pr === 3){
            awolfh6[i] -= 5;
        }
        if(spacex5 + awolfx6[i] - 25 < 225 && spacex5 + awolfx6[i] + 25 > 175 && spacey5 + awolfy6[i] - 35 < 225 && spacey5 + awolfy6[i] + 15 > 175 && pr === 1){
            awolfh6[i] -= 5;
        }
        }
        if(awolfh6[i] < 0){
            awolflive6[i] = 0;
        }
        }
    }
    boss(spacex5 + bx, spacey5 + by, bosson);
    if(time6 > 0 && time6 < 1000){
        bosson = 1;
    } else {
        bosson = 0;
    }
    if(spacex5 + bx - 50 < 225 && spacex5 + bx + 50 > 175 && spacey5 + by - 50 < 225 && spacey5 + by + 50 > 175){
        healthone -= 0.5;
    }
    if(bosson === 1 && spacex5 + bx < 225 && spacex5 + bx + 400 > 175 && spacey5 + by - 2.5 < 225 && spacey5 + by + 2.5 > 175){
        healthone -= 0.5;
    }
    if(bosson === 1 && spacex5 + bx > 175 && spacex5 + bx - 400 < 225 && spacey5 + by - 2.5 < 225 && spacey5 + by + 2.5 > 175){
        healthone -= 0.5;
    }
    if(bosson === 1 && spacex5 + bx - 2.5 < 225 && spacex5 + bx + 2.5 > 175 && spacey5 + by > 175 && spacey5 + by - 400 < 225){
        healthone -= 0.5;
    }
    if(bosson === 1 && spacex5 + bx - 2.5 < 225 && spacex5 + bx + 2.5 > 175 && spacey5 + by < 225 && spacey5 + by + 400 > 175){
        healthone -= 0.5;
    }
    for(var i = 0; i < astx6.length; i ++){
        noStroke();
        asteroid(spacex5 + astx6[i], spacey5 + asty6[i]);
        astx6[i] += astxs6[i];
        if(astx6[i] > 2000){
            astx6[i] -= 2000;
        }
        if(astx6[i] < 0){
            astx6[i] += 2000;
        }
        asty6[i] += astys6[i];
        if(asty6[i] > 2000){
            asty6[i] -= 2000;
        }
        if(spacex5 + astx6[i] + 15 > 175 && spacex5 + astx6[i] - 15 < 225 && spacey5 + asty6[i] + 15 > 175 && spacey5 + asty6[i] - 15 < 225){
            healthone -= 0.6;
        }
    }
    for(var i = 0; i < lsx6.length; i++){
        lasershooter(spacex5 + lsx6[i], spacey5 + lsy6[i], lson6[i]);
        time6 += 1;
        if(time6 > lst6[i] && time6 < lst6[i] + 1000){
            lson6[i] = 1;
        } else {
            lson6[i] = 0;
        }
        if(time6 > 2000){
            time6 -= 2000;
        }
        if(spacex5 + lsx6[i] - 2.5 < 225 && spacex5 + lsx6[i] + 2.5 > 175 && spacey5 + lsy6[i] < 225 && spacey5 + lsy6[i] + 400 > 175 && lson6[i] === 1){
            healthone -= 0.5;
        }
        if(spacex5 + lsx6[i] > 175 && spacex5 + lsx6[i] - 400 < 225 && spacey5 + lsy6[i] - 2.5 < 225 && spacey5 + lsy6[i] + 2.5 > 175 && lson6[i] === 1){
            healthone -= 0.5;
        }
        if(spacex5 + lsx6[i] - 2.5 < 225 && spacex5 + lsx6[i] + 2.5 > 175 && spacey5 + lsy6[i] > 175 && spacey5 + lsy6[i] - 400 < 225 && lson6[i] === 1){
            healthone -= 0.5;
        }
        if(spacex5 + lsx6[i] < 225 && spacex5 + lsx6[i] + 400 > 175 && spacey5 + lsy6[i] - 2.5 < 225 && spacey5 + lsy6[i] + 2.5 > 175 && lson6[i] === 1){
            healthone -= 0.5;
        }
    }
    if(wolflive6[0] === 0 && wolflive6[1] === 0 && wolflive6[2] === 0 && wolflive6[3] === 0 && wolflive6[4] === 0 && wolflive6[5] === 0 && wolflive6[6] === 0 && wolflive6[7] === 0 && awolflive6[0] === 0 && awolflive6[1] === 0 && awolflive6[2] === 0 && awolflive6[3] === 0 && awolflive6[4] === 0 && awolflive6[5] === 0 && awolflive6[6] === 0 && awolflive6[7] === 0){
        scene = 4;
        win = 1;
    }
    if(spacex5 + bx > 200){
        bx -= 0.5;
    }
    if(spacex5 + bx < 200){
        bx += 0.5;
    }
    if(spacey5 + by > 200){
        by -= 0.5;
    }
    if(spacey5 + by < 200){
        by += 0.5;
    }
    if(character === 1){
        noStroke();
        bombplanet(200, 200, pr);
    }
    if(character === 2){
        iceplanet(200, 200, pr);
    }
    if(character === 3){
        smasherplanet(200, 200, pr);
    }
    if(character === 4){
        laserplanet(200, 200, pr);
    }
    if(keyIsPressed && keyCode === RIGHT){
        pr = 2;
        spacex5 -= 2;
    } else if(keyIsPressed && keyCode === UP){
        pr = 3;
        spacey5 += 2;
    } else if(keyIsPressed && keyCode === LEFT){
        pr = 4;
        spacex5 += 2;
    } else if(keyIsPressed && keyCode === DOWN){
        pr = 1;
        spacey5 -= 2;
    }
    if(spacex5 + 2000 < 225){
        spacex5 += 2;
        healthone -= 0.1;
    }
    if(spacex5 > 175){
        spacex5 -= 2;
        healthone -= 0.1;
    }
    if(spacey5 + 2000 < 225){
        spacey5 += 2;
        healthone -= 0.1;
    }
    if(spacey5 > 175){
        spacey5 -= 2;
        healthone -= 0.1;
    }
    if(keyIsPressed && keyCode === 50 && cooldown < 0){
        if(pr === 1){
            if(character === 1){
                fill(255, 0, 0);
                triangle(175, 225, 225, 225, 200, 250);
                fill(255, 150, 0);
                triangle(185, 225, 215, 225, 200, 240);
                fill(255, 255, 0);
                triangle(195, 225, 205, 225, 200, 230);
            }
            if(character === 2){
                strokeWeight(10);
                stroke(255, 255, 255);
                line(225, 200, 225, 250);
                line(210, 255, 240, 255);
            }
            if(character === 3){
                stroke(255, 150, 0);
                strokeWeight(10);
                noFill();
                ellipse(200, 250, 20, 20);
                noStroke();
                fill(255, 150, 0);
                rect(195, 225, 10, 10);
                rect(175, 245, 10, 10);
                rect(195, 265, 10, 10);
                rect(220, 245, 10, 10);
            }
        }
        if(pr === 2){
            if(character === 1){
                fill(255, 0, 0);
                triangle(225, 225, 225, 175, 250, 200);
                fill(255, 150, 0);
                triangle(225, 215, 225, 185, 240, 200);
                fill(255, 255, 0);
                triangle(225, 205, 225, 195, 230, 200);
            }
            if(character === 2){
                strokeWeight(10);
                stroke(255, 255, 255);
                line(225, 200, 275, 200);
                line(280, 185, 280, 215);
            }
            if(character === 3){
                stroke(255, 150, 0);
                strokeWeight(10);
                noFill();
                ellipse(250, 200, 20, 20);
                noStroke();
                fill(255, 150, 0);
                rect(225, 195, 10, 10);
                rect(245, 175, 10, 10);
                rect(275, 195, 10, 10);
                rect(245, 215, 10, 10);
            }
        }
        if(pr === 3){
            if(character === 1){
                fill(255, 0, 0);
                triangle(175, 175, 225, 175, 200, 150);
                fill(255, 150, 0);
                triangle(185, 175, 215, 175, 200, 160);
                fill(255, 255, 0);
                triangle(195, 175, 205, 175, 200, 170);
            }
            if(character === 2){
                strokeWeight(10);
                stroke(255, 255, 255);
                line(175, 200, 175, 150);
                line(160, 145, 190, 145);
            }
            if(character === 3){
                stroke(255, 150, 0);
                strokeWeight(10);
                noFill();
                ellipse(200, 150, 20, 20);
                noStroke();
                fill(255, 150, 0);
                rect(195, 175, 10, 10);
                rect(175, 145, 10, 10);
                rect(195, 135, 10, 10);
                rect(220, 145, 10, 10);
            }
        }
        if(pr === 4){
            if(character === 1){
                fill(255, 0, 0);
                triangle(175, 225, 175, 175, 150, 200);
                fill(255, 150, 0);
                triangle(175, 215, 175, 185, 160, 200);
                fill(255, 255, 0);
                triangle(175, 205, 175, 195, 170, 200);
            }
            if(character === 2){
                strokeWeight(10);
                stroke(255, 255, 255);
                line(175, 200, 125, 200);
                line(120, 185, 120, 215);
            }
            if(character === 3){
                stroke(255, 150, 0);
                strokeWeight(10);
                noFill();
                ellipse(150, 200, 20, 20);
                noStroke();
                fill(255, 150, 0);
                rect(175, 195, 10, 10);
                rect(145, 175, 10, 10);
                rect(125, 195, 10, 10);
                rect(145, 215, 10, 10);
            }
        }
        cooldown = 200;
    }
                
    if(keyIsPressed && keyCode === 49){
        if(pr === 1){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(225, 225, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(225, 225, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(225, 200, 225, 225);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(225, 200, 225, 225);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(215, 220, 20, 10, 10);
                noStroke();
            }
        }
        if(pr === 2){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(245, 200, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(245, 200, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(225, 200, 245, 200);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(225, 200, 245, 200);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(240, 190, 10, 20, 10);
                noStroke();
            }
        }
        if(pr === 3){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(200, 155, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(200, 155, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(175, 200, 175, 175);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(175, 200, 175, 175);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(165, 170, 20, 10, 10);
                noStroke();
            }
        }
        if(pr === 4){
            if(character === 1){
                fill(100, 0, 0);
                ellipse(155, 200, 20, 20);
            }
            if(character === 2){
                fill(0, 200, 255);
                ellipse(155, 200, 20, 20);
            }
            if(character === 3){
                stroke(150, 150, 0);
                strokeWeight(10);
                line(175, 200, 155, 200);
                stroke(255, 255, 0);
                strokeWeight(2);
                line(175, 200, 155, 200);
                stroke(150, 150, 0);
                fill(255, 255, 0);
                rect(150, 190, 10, 20, 10);
                noStroke();
            }
        }
    }
    strokeWeight(2);
    stroke(200, 200, 200);
    fill(255, 255, 0);
    rect(0, 370, cooldown, 10);
    cooldown -= 3;
    if(healthone > 133){
        fill(0, 255, 0);
    } else if(healthone > 66 && healthone < 133){
        fill(255, 255, 0);
    } else {
        fill(255, 0, 0);
    }
    rect(0, 380, healthone, 20);
    fill(0, 0, 0);
    textSize(20);
    text("Health", 0, 398);
    noStroke();
    if(healthone < 0){
        scene = 4;
    }
};
draw = function() {
    if(scene === 0){
        scenezero();
    }
    if(scene === 1){
        sceneone();
    }
    if(scene === 2){
        scenetwo();
    }
    if(scene === 3){
        scenethree();
    }
    if(scene === 4){
        scenefour();
    }
    if(scene === 5){
        scenefive();
    }
    if(scene === 7){
        sceneseven();
    }
    if(scene === 8){
        sceneeight();
    }
    if(scene === 9){
        scenenine();
    }
    if(scene === 10){
        sceneten();
    }
    if(scene === 11){
        sceneeleven();
    }
    if(scene === 12){
        scenetwelve();
    }
};
//}