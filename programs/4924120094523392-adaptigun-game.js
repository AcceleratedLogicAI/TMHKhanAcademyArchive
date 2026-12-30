/**WARNING: FLASHING LIGHTS**/
/**
Just a lil shooting game, nothin special. This was one of my smaller projects.
Use WASD or the arrow keys to move, space to shoot, use the mouse to aim, and press Q to pause.

If you wanna sub here you go: https://www.khanacademy.org/computer-programming/cobras-sub-page/4713962679451648

. _ _ .   . _ .   . _   _ .   _ . _ (not moorse code)
**/

var settings = {
    flash: true,
    WASD: false,
    particles: 1,
    AI: true,
    colors: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
};
{
    //{
        background(0);
        fill(255);
        rect(20, 140, 220, 130, 20);
        var mask = get();
        
        background(150);
        fill(20);
        for(var x = 10; x < 240; x += 20){
            for(var y = 140; y < 270; y += 20){
                rect(x, y, 17, 17, 2);
            }
        }
        var tex = get();
        
        if(tex){
            tex.mask(mask);
        }
    //} War of Knowledge background
    //{
    background(0);
    noStroke();
    
    fill(255);
    beginShape(); //A
    vertex(13, 97);
    vertex(49, 22);
    vertex(79, 97);
    vertex(65, 97);
    vertex(58, 82);
    vertex(35, 82);
    vertex(27, 97);
    endShape();
    
    fill(0);
    beginShape();
    vertex(58, 70);
    vertex(49, 44);
    vertex(38, 70);
    endShape();
    
    fill(255);
    beginShape(); //d
    vertex(100, 97);
    vertex(87, 91);
    vertex(81, 82);
    vertex(81, 66);
    vertex(90, 56);
    vertex(100, 52);
    vertex(100, 30);
    vertex(112, 30);
    vertex(112, 97);
    endShape();
    
    fill(0);
    beginShape();
    vertex(100, 84);
    vertex(94, 81);
    vertex(91, 73);
    vertex(95, 68);
    vertex(100, 66);
    endShape();
    
    fill(255);
    beginShape(); //a
    vertex(145, 96);
    vertex(130, 98);
    vertex(118, 91);
    vertex(118, 75);
    vertex(129, 62);
    vertex(144, 56);
    vertex(160, 96);
    vertex(147, 101);
    endShape();
    
    fill(0);
    beginShape();
    vertex(140, 82);
    vertex(130, 86);
    vertex(130, 79);
    vertex(136, 73);
    endShape();
    
    fill(255);
    beginShape(); //p
    vertex(162, 59);
    vertex(172, 59);
    vertex(188, 64);
    vertex(194, 75);
    vertex(194, 88);
    vertex(187, 95);
    vertex(175, 101);
    vertex(175, 129);
    vertex(162, 129);
    endShape();
    
    fill(0);
    beginShape();
    vertex(174, 72);
    vertex(178, 73);
    vertex(183, 79);
    vertex(181, 86);
    vertex(174, 88);
    endShape();
    
    fill(255);
    beginShape(); //t
    vertex(203, 97);
    vertex(203, 56);
    vertex(192, 56);
    vertex(192, 44);
    vertex(203, 44);
    vertex(203, 25);
    vertex(215, 25);
    vertex(215, 44);
    vertex(226, 44);
    vertex(226, 56);
    vertex(215, 56);
    vertex(215, 97);
    endShape();
    
    beginShape(); //i
    vertex(230, 63);
    vertex(244, 63);
    vertex(244, 98);
    vertex(230, 98);
    endShape();
    
    beginShape();
    vertex(238, 56);
    vertex(233, 55);
    vertex(232, 52);
    vertex(232, 48);
    vertex(234, 44);
    vertex(240, 44);
    vertex(243, 48);
    vertex(244, 52);
    vertex(241, 55);
    endShape();
    
    beginShape(); //g
    vertex(253, 112);
    vertex(266, 112);
    vertex(269, 116);
    vertex(272, 116);
    vertex(273, 112);
    vertex(273, 98);
    vertex(266, 98);
    vertex(257, 96);
    vertex(251, 87);
    vertex(251, 78);
    vertex(256, 69);
    vertex(262, 63);
    vertex(270, 59);
    vertex(286, 59);
    vertex(286, 112);
    vertex(285, 118);
    vertex(279, 126);
    vertex(269, 128);
    vertex(260, 126);
    vertex(258, 123);
    vertex(255, 120);
    endShape();
    
    fill(0);
    beginShape();
    vertex(273, 84);
    vertex(268, 86);
    vertex(264, 85);
    vertex(264, 82);
    vertex(264, 79);
    vertex(266, 77);
    vertex(268, 74);
    vertex(273, 72);
    endShape();
    
    fill(255);
    beginShape(); //u
    vertex(293, 59);
    vertex(306, 59);
    vertex(306, 87);
    vertex(310, 91);
    vertex(316, 91);
    vertex(319, 89);
    vertex(319, 59);
    vertex(332, 59);
    vertex(332, 90);
    vertex(327, 99);
    vertex(319, 104);
    vertex(307, 104);
    vertex(298, 99);
    vertex(293, 89);
    endShape();
    
    beginShape(); //n
    vertex(340, 59);
    vertex(355, 59);
    vertex(365, 58);
    vertex(375, 63);
    vertex(381, 73);
    vertex(381, 103);
    vertex(367, 103);
    vertex(367, 77);
    vertex(365, 73);
    vertex(362, 72);
    vertex(358, 72);
    vertex(353, 75);
    vertex(353, 104);
    vertex(340, 104);
    endShape();
    var adaptigun = get();
    
    background(115, 115, 115);
    fill(255, 255, 255, 10);
    for(var y = 100; y > 0; y -= 4){
        rect(0, 0, 400, y);
    }
    filter(BLUR, 1);
    var grad = get();
    if(grad){
        grad.mask(adaptigun);
    }
    //} Adaptigun text
    //{
        var introBack = (function(){
            fill(87, 217, 95, 6);
            noStroke();
            var col;
            for(var x = 0; x < 400; x += 10){
                for(var y = 0; y < 500; y += 10){
                    col = lerpColor(color(65, 23, 232), color(23, 223, 230), x/600);
                    col = blendColor(col, color(noise(x/50, y/100)*255), SOFT_LIGHT);
                    fill(col);
                    rect(x, y, 20, 20);
                }
            }
            filter(BLUR, 4);
            return get();
        })();
        
        var introPoints = [];
        for(var i = 0; i < 50; i ++){
            introPoints.push(new PVector(20, 700));
        }
        var ang, prevAng, v1 = new PVector(0, 0), v2 = new PVector(0, 0), v3 = new PVector(0, 0);
        var m = function(t){
            return bezierPoint(0, 0, 265, 400, t)/400;
        },
        m1 = function(t){
            return bezierPoint(0, 38, 269, 400, t)/400;
        },
        m2 = function(t){
            return bezierPoint(0, 65, 292, 400, t)/400;
        },
        m3 = function(t){
            return bezierPoint(0, 182, 289, 400, t)/400;
        },
        m4 = function(t){
            return bezierPoint(0, 43, 400, 400, t)/400;
        },
        m5 = function(t){
            return bezierPoint(0, 166, 400, 400, t)/400;
        },
        introMove = function(posx, posy){
            for(var ip = introPoints.length-2; ip > 0; ip --){
                introPoints[ip].x = introPoints[ip-1].x;
                introPoints[ip].y = introPoints[ip-1].y;
            }
            introPoints[0].set(posx, posy);
        };
        var t = 0;
    //}intro
    
    var scene = "intro",
    Cursor = "",
    prevPressed = false,
    pressed = function(){
        return !prevPressed && mouseIsPressed;
    },
    Background = function(txt){
        background(209, 50, 50);
        textAlign(CENTER, CENTER);
        fill(115);
        textSize(80);
        text(txt, 200, 50);
        fill(0);
        textSize(12);
    },
    mainBack = function(){
        background(209, 50, 50);
        image(grad, 0, 0);
        
        noStroke();
        fill(191, 42, 42);
        rect(30, 142, 370, 16);
        strokeWeight(7);
        stroke(40);
        point(81, 150);
        line(94, 150, 107, 150);
        line(120, 150, 133, 150);
        point(148.6, 150);
        point(169.4, 150);
        line(181.1, 150, 200.6, 150);
        point(213.6, 150);
        point(233.1, 150);
        line(250, 150, 263, 150);
        line(289, 150, 304.6, 150);
        point(317.6, 150);
        line(341, 150, 354, 150);
        point(367, 150);
        line(380, 150, 393, 150);
        
        noFill();
        arc(27, 160, 25, 20, 0, 90);
        fill(68);
        strokeWeight(3);
        rect(13, 139, 40, 10);
        rect(24, 143, 40, 14);
        pushMatrix();
        translate(12, 140);
        rotate(10);
        rect(0, 0, 18, 45);
        popMatrix();
        
        stroke(20);
        strokeWeight(6);
        fill(176, 26, 26);
        
        ellipse(100, 390, 100, 100);
        ellipse(200, 280, 100, 100);
        ellipse(300, 390, 100, 100);
        
        textAlign(LEFT);
        fill(0);
        textSize(80);
        text("?", 77, 418);
        noStroke();
        triangle(185, 250, 225, 280, 185, 310);
        
        noFill();
        strokeWeight(10);
        stroke(0);
        ellipse(300, 390, 45, 45);
        
        noStroke();
        fill(0);
        for(var a = 0; a < 360; a += 180/3){
            pushMatrix();
            translate(300, 390);
            rotate(a);
            rect(-7, -36, 15, 15);
            popMatrix();
        }
    },
    Sec = function(tme){ //the seconds scence the time variable has been reset
        return (millis() - tme)/1000;
    },
    timeBar = millis(),
    Const,
    
    cursorPos = new PVector(0, 250),
    destPos = new PVector(0, 0),
    D = 30*round(random())+30,
    randNum = floor(random(0, 99)).toString(),
    textNum = "",
    num = "";
    
    
    //{
    var playBack = function(){
        background(255);
        strokeJoin(ROUND);
        stroke(0);
        strokeWeight(5);
        quad(6, 12, 6, 17, 11, 19, 11, 9);
        noFill();
        arc(7, 14, 15, 15, -30, 30);
        arc(7, 14, 21, 21, -30, 30);
        arc(7, 14, 28, 30, -30, 30);
        
        strokeWeight(2);
        stroke(255);
        quad(6, 12, 6, 17, 11, 19, 11, 9);
        noFill();
        arc(7, 14, 15, 15, -30, 30);
        arc(7, 14, 21, 21, -30, 30);
        arc(7, 14, 28, 30, -30, 30);
        strokeJoin(MITER);
        
        fill(0);
        textSize(21);
        textFont(createFont("Arial"));
        text("99% of people can't beat this level! 😲😳", 200, 25);
        
        text("How many circles are there?", 200, 70);
        stroke(0);
        strokeWeight(30);
        point(82, 145);
        point(193, 109);
        point(236, 149);
        
        strokeWeight(2);
        fill(255);
        rect(115, 200, 170, 40);
        textSize(30);
        fill(0);
        text(num, 200, 220);
        
        fill(255);
        stroke(0);
        strokeWeight(5);
        for(var x = 0; x < 3; x ++){
            for(var y = 0; y < 4; y ++){
                rect(60*x + 115, 60*y + 250, 50, 50, 7);
            }
        }
        textSize(40); //button labels
        fill(0);
        textAlign(CENTER, CENTER);
        text(1, 140, 275);
        text(2, 200, 275);
        text(3, 260, 275);
        text(4, 140, 335);
        text(5, 200, 335);
        text(6, 260, 335);
        text(7, 140, 395);
        text(8, 200, 395);
        text(9, 260, 395);
        text(0, 200, 455);
        
        strokeWeight(10);
        line(125, 440, 155, 470);
        line(155, 440, 125, 470);
        
        line(245, 460, 265, 460);
        line(245, 460, 256, 449);
        line(245, 460, 256, 470);
        noFill();
        arc(265, 450, 20, 20, -90, 90);
        
        rect(0, 490, Sec(timeBar)*400/30, 10);
    };
    //} play background
    
    var blurBack = [];
    textAlign(CENTER, CENTER);
    playBack();
    rect(0, 490, 400, 10);
    filter(BLUR, 1);
    blurBack[0] = get();
    
    playBack();
    rect(0, 490, 400, 10);
    filter(BLUR, 2);
    blurBack[1] = get();
    
    playBack();
    rect(0, 490, 400, 10);
    filter(BLUR, 3);
    blurBack[2] = get();
    
    playBack();
    rect(0, 490, 400, 10);
    filter(BLUR, 4);
    blurBack[3] = get();
    
    playBack();
    rect(0, 490, 400, 10);
    filter(BLUR, 5);
    blurBack[4] = get();
    
}//variables
{
var input = function(x, y, v){
    this.x = x;
    this.y = y;
    this.v = v;
};
input.prototype.isPressed = function(hold){
    if(hold){
        return dist(mouseX, mouseY, this.x, this.y) < 50 && mouseIsPressed;
    }else{
        return dist(mouseX, mouseY, this.x, this.y) < 50 && pressed();
    }
};

var button = function(x, y, v){
    input.call(this, x, y, v);
    textSize(20);
    this.width = 50;
    this.height = 50;
    this.ani = 0; //animation
};
button.prototype = Object.create(input.prototype);
button.prototype.draw = function(fun){
    var isPressed = (constrain(mouseX, this.x, this.x + this.width) === mouseX && constrain(mouseY, this.y, this.y + this.height) === mouseY && mouseIsPressed) ? this.ani : 0;
    noStroke();
    if(constrain(mouseX, this.x, this.x + this.width) === mouseX && constrain(mouseY, this.y, this.y + this.height) === mouseY && mouseIsPressed && this.ani < 4){
        this.ani += 0.5;
    }else if(this.isPressed()){//if the mouse released on the button
        this.ani = constrain(this.ani-1, 0, 4);
    }
    if(dist(mouseX, mouseY, this.x, this.y) < 50){
        Cursor = "pointer";
    }
    
    stroke(20);
    strokeWeight(6);
    fill(176, 26, 26);
    ellipse(this.x, this.y, 100, 100);
    
    textAlign(CENTER, CENTER);
    fill(0);
    textSize(40);
    text(this.v, this.x + isPressed, this.y + isPressed);
    
    if(this.isPressed()){
        if(typeof fun === "string"){
            scene = fun;
        }if(typeof fun === "function"){
            fun();
        }
    }
};

var typer = function(x, y, v, width){
    input.call(this, x, y, v);
    this.width = width;
    this.height = 19;
};
typer.prototype = Object.create(input.prototype);
typer.prototype.draw = function(){
    if(constrain(mouseX, this.x, this.x + this.width) === mouseX && constrain(mouseY, this.y, this.y + this.height) === mouseY){
        Cursor = "pointer";
    }
    textSize(15);
    textAlign(LEFT, TOP);
    strokeWeight(1);
    stroke(0);
    fill(255);
    rect(this.x, this.y, this.width, 19);
    fill(0);
    text(this.v, this.x + 2, this.y + 2);
    if(floor(frameCount/80)*80 === floor(frameCount/40)*40 && constrain(mouseX, this.x, this.x + this.width) === mouseX && constrain(mouseY, this.y, this.y + this.height) === mouseY){
        line(textWidth(this.v) + this.x + 2, this.y + 2, textWidth(this.v) + this.x + 2, this.y+17);
    }
};
input.prototype.update = function(number){//only for "typers"
    if(constrain(mouseX, this.x, this.x + this.width) === mouseX && constrain(mouseY, this.y, this.y + this.height) === mouseY){
        if(number){
            if(keyCode === 8){
                this.v = this.v.substr(0, this.v.length - 1);
            }    
            if(!isNaN(Number(key.toString()))){
                this.v += key.toString();
            }
        }else{
            if(keyCode === 8){
                this.v = this.v.substr(0, this.v.length - 1);
            }else{
                this.v += key.toString();
            }
        }
        
    }
    
};

var toggle = function(x, y, v){
    input.call(this, x, y, v);
    this.width = 40;
    this.height = 20;
    this.ani = 0;
};
toggle.prototype = Object.create(input.prototype);
toggle.prototype.draw = function(){
    var isPressed = (constrain(mouseX, this.x, this.x + this.width) === mouseX && constrain(mouseY, this.y, this.y + this.height) === mouseY && mouseIsPressed) ? this.ani : 0;
    if(constrain(mouseX, this.x, this.x + this.width) === mouseX && constrain(mouseY, this.y, this.y + this.height) === mouseY && mouseIsPressed && this.ani < 4){
        this.ani += 0.5;
    }if(this.isPressed()){//if the mouse released on the button
        this.ani = constrain(this.ani-1, 0, 4);
    }
    if(constrain(mouseX, this.x, this.x + this.width) === mouseX && constrain(mouseY, this.y, this.y + this.height) === mouseY){
        Cursor = "pointer";
    }
    
    noStroke();
    fill(0, 0, 0); //the shadow of the button
    rect(this.x + 4, this.y + 4, this.width, 20, 20);
    fill(102, 196, 158); //the shade
    rect(this.x + isPressed, this.y + isPressed, this.width, 20, 20);
    fill(118, 227, 185); //tint
    rect(this.x + isPressed, this.y + isPressed, this.width - 5, 15, 20);
    fill(110, 211, 171); //main button
    rect(this.x + 5 + isPressed, this.y + 5 + isPressed, this.width - 10, 10, 20);
    fill(0);
    rect(this.x + (this.v? 20: 10), this.y, 10, 20);
    if(this.isPressed()){
        this.v = !this.v;
    }
};
}//input management
{
var back = new button(60, 440, "back");
}//my inputs
{
var p = function(print){
    if(typeof print === "string"){
        if(this[print] !== undefined){
            println(print + ": " + this[print]);
        }else{
            println(print);
        }
    }else if(print instanceof Array){
        var Print = "";
        for(var pr in print){
            Print += print[pr];
            if(pr <= print.length-2){
                Print += ", ";
            }
        }
        println(Print);
    }else if(print !== undefined){
        println(print);
    }else{
        println("Working");
    }
};
}//print management
mainBack();
var thingy = get();
draw = function() {
    switch(scene){
        case "intro": //[
            t += (constrain(t, 4, 5) === t)? 0.029: (t < 13 && t > 11)? 0.04: 0.02; //this keeps time ticking
            {
                pushMatrix();
                resetMatrix();
                if(t >= 10){
                    background(0, 255);
                    for(var x = 0; x < 400; x += 13){
                        for(var y = 0; y < 500; y += 13){
                            fill(255, 1500*t-dist(x, y, 200, 250) + 255*noise(x/45, y/45) -17527);
                            rect(x, y, 13, 13);
                        }
                    }
                    var gradient = get();
                    thingy.mask(gradient);
                    image(introBack, -700, 0, 1300, 600);
                    image(thingy, 0, 0);
                }else{
                    if(constrain(t, 3, 6) === t){
                      translate(-233.3*t+700, 0);
                    }else if(t > 6){
                        translate(-700, 0);
                    }
                    image(introBack, 0, 0, 1300, 600);
                }
                popMatrix();
            }//the most epic animation you've ever seen
            
            pushMatrix();
            translate(0, 50);
            scale(2/3);
            if(constrain(t, 3, 6) === t){
                translate(-233.3*t+700, 0);
            }else if(t > 6){
                translate(-700, 0);
            }
            {
                pushMatrix();
                translate(-31.5*constrain(t, 9, 11) + 1083.5, 145*constrain(t, 9, 11) -950);
                scale(-1.1*constrain(t, 9, 11)+12.4);
                translate(-173, -197);
                
                noStroke();
                //hair
                fill(66, 37, 6);
                pushMatrix();
                translate(-17, -8);
                
                beginShape();
                vertex(251, 148);
                vertex(247, 143);
                vertex(243, 139);
                vertex(239, 135);
                vertex(235, 131);
                vertex(230, 127);
                vertex(227, 125);
                vertex(219, 120);
                vertex(209, 115);
                vertex(200, 112);
                vertex(192, 110);
                vertex(185, 109);
                vertex(178, 108);
                vertex(170, 108);
                vertex(162, 108);
                vertex(154, 109);
                vertex(148, 110);
                vertex(140, 112);
                vertex(131, 116);
                vertex(124, 119);
                vertex(118, 123);
                vertex(111, 128);
                vertex(104, 134);
                vertex(100, 138);
                vertex(92, 146);
                vertex(87, 153);
                vertex(84, 158);
                vertex(80, 165);
                vertex(74, 179);
                vertex(72, 188);
                vertex(71, 197);
                vertex(71, 206);
                vertex(71, 214);
                vertex(72, 224);
                vertex(74, 236);
                vertex(77, 245);
                vertex(82, 253);
                vertex(89, 261);
                vertex(90, 263);
                vertex(96, 269);
                vertex(102, 274);
                vertex(108, 278);
                vertex(115, 281);
                vertex(116, 282);
                vertex(112, 273);
                vertex(112, 257);
                vertex(229, 259);
                vertex(248, 201);
                endShape(CLOSE);
                popMatrix();
                
                //face
                fill(255, 227, 159);
                rect(88, 130, 162, 120, 52, 54, 182, 46); 
                
                //nose
                fill(255, 227, 159);
                pushMatrix();
                translate(76, 93);
                beginShape();
                vertex(169, 123);
                vertex(197, 123);
                vertex(190, 118);
                vertex(185, 111);
                vertex(181, 102);
                vertex(178, 95);
                vertex(175, 86);
                vertex(174, 77);
                vertex(173, 71);
                endShape(CLOSE);
                popMatrix();
                
                //bottom of face
                pushMatrix();
                translate(-40, 29);
                beginShape();
                vertex(292, 187);
                vertex(292, 196);
                vertex(290, 204);
                vertex(288, 210);
                vertex(285, 218);
                vertex(281, 226);
                vertex(280, 228);
                vertex(237, 228);
                vertex(237, 230);
                vertex(238, 233);
                vertex(240, 237);
                vertex(243, 241);
                vertex(246, 244);
                vertex(249, 246);
                vertex(253, 249);
                vertex(258, 251);
                vertex(252, 255);
                vertex(245, 259);
                vertex(239, 262);
                vertex(234, 264);
                vertex(226, 267);
                vertex(220, 269);
                vertex(211, 271);
                vertex(210, 271);
                vertex(196, 272);
                vertex(188, 272);
                vertex(177, 271);
                vertex(171, 270);
                vertex(162, 268);
                vertex(152, 264);
                vertex(145, 260);
                vertex(136, 255);
                vertex(127, 248);
                vertex(120, 241);
                vertex(113, 232);
                vertex(106, 222);
                vertex(102, 213);
                vertex(105, 215);
                vertex(108, 219);
                vertex(111, 223);
                vertex(114, 226);
                vertex(119, 231);
                vertex(125, 237);
                vertex(136, 245);
                vertex(129, 227);
                vertex(128, 178);
                endShape(CLOSE);
                popMatrix();
                
                //shades
                fill(0);
                arc(224, 167, 55, 37, -3, 182);
                
                noStroke();
                rect(167, 158, 88, 10);
                noFill();
                stroke(0);
                strokeWeight(10);
                arc(168, 193, 70, 60, 180, 270); 
                
                //mustache
                fill(66, 37, 6);
                noStroke();
                rect(193, 221, 59, 15);
                arc(179, 221, 66, 59, 0, 180);
                fill(255, 227, 159);
                ellipse(176, 221, 57, 34); 
                popMatrix();
            }//Cobra's head
            {
                //Cobra motion
                if(t < 1){
                    introMove(bezierPoint(45, 48, 156, 222, m(t)), bezierPoint(663, 445, 291, 284, m(t)));
                }else if(t < 2){
                    introMove(bezierPoint(222, 443, 273, 151, m1(t-1)), bezierPoint(284, 227, 34, 75, m1(t-1)));
                }else if(t < 3){
                    introMove(bezierPoint(151, -64, 112, 253, m2(t-2)), bezierPoint(75, 121, 368, 388, m2(t-2)));
                }else if(t < 4){
                    introMove(bezierPoint(253, 365, 560, 714, m3(t-3)), bezierPoint(388, 429, 308, 416, m3(t-3)));
                }else if(t < 5){
                    introMove(bezierPoint(714, 800, 880, 897, m3(t-4)), bezierPoint(416, 545, 421, 421, m3(t-4)));
                }else if(t < 6){
                    if(frameCount % 3 === 0){
                        introMove(bezierPoint(897, 953, 980, 985, m4(t-5)), bezierPoint(421, 396, 425, 433, m4(t-5)));
                    }
                }else if(t > 10){
                    introMove(bezierPoint(985, 993, 1020, 1043, m5(min(t, 11)-10)), bezierPoint(433, 458, 448, 800, m5(min(t, 11)-10)));
                }
                
                //Cobra drawing
                noStroke();
                for(var ip = introPoints.length-1; ip >= 0; ip -= 2){
                    pushMatrix();
                    translate(introPoints[ip].x, introPoints[ip].y);
                    if(ip === 1){
                        if(floor(t-0.06) === floor((t-0.06)*1000)/1000 || floor((t-0.06)*1000) === 4087 || floor((t-0.06)*1000) === 5114 || floor((t-0.06)*1000) === 4058 || floor((t-0.06)*1000) === 4087){ //basically prevents weird glitching
                            rotate(prevAng);
                        }else if(t < 6){
                            v1.set(PVector.sub(introPoints[0], introPoints[2]));
                            v2.set(PVector.sub(introPoints[2], introPoints[4]));
                            v3.set(v1.cross(v2));
                            ang = PVector.angleBetween(v1, v2)*((v3.z > 0)? -3: 3);
                            rotate(ang);
                        }
                    }//all this just makes the cobra's head move more naturally
                    
                    rotate(atan2(introPoints[ip].y-introPoints[ip-1].y, introPoints[ip].x-introPoints[ip-1].x)-90);
                    scale(ip === 1? 1.6: norm(ip, introPoints.length*3, 0)*1.4);
                    fill((ip%4 === 1)? color(94, 37, 7): color(48, 27, 5));
                    switch(ip){
                        case 1://{
                            fill(255, 0, 0);
                            noStroke();
                            beginShape();
                            for(var y = -10; y > -25; y -= 2){
                                vertex(sin(y*9+frameCount*5)*(-y/5-2)+2, y);
                            }
                            vertex(sin(-180+frameCount*5)*(-2*y-20)/15, -20);
                            for(var y = -25; y < -10; y += 2){
                                vertex(sin(y*9+frameCount*5)*(-y/5-2)-2, y);
                            }
                            endShape();
                            
                            
                            fill(92, 33, 1);
                            beginShape();
                            vertex(4, 12);
                            bezierVertex(16, 8, 10, -10, 0, -15);
                            bezierVertex(-10, -10, -16, 8, -4, 12);
                            endShape();
                            
                            
                            fill(20);
                            ellipse(-5, -6, 5, 5);
                            ellipse(5, -6, 5, 5);
                        break;//} head
                        case 3://{
                            beginShape();
                            vertex(14, 0);
                            bezierVertex(7, -15, -7, -15, -14, 0);
                            vertex(-16, 12);
                            vertex(0, 6);
                            vertex(16, 12);
                            endShape(CLOSE);
                            fill(56, 20, 1, 100);
                            rect(-2, -12, 4, 19);
                        break;
                        case 5:
                            beginShape();
                            vertex(15, 0);
                            bezierVertex(7, -15, -7, -15, -15, 0);
                            vertex(-17, 12);
                            vertex(0, 6);
                            vertex(17, 12);
                            endShape(CLOSE);
                            fill(56, 20, 1, 100);
                            rect(-2, -12, 4, 19);
                        break;
                        case 7:
                            beginShape();
                            vertex(17, 0);
                            bezierVertex(7, -15, -7, -15, -17, 0);
                            vertex(-18, 12);
                            vertex(0, 6);
                            vertex(18, 12);
                            endShape(CLOSE);
                            fill(56, 20, 1, 75);
                            rect(-2, -12, 4, 19);
                        break;//}hood (first part)
                        case 9://{
                            vertex(18, 0);
                            bezierVertex(7, -15, -7, -15, -18, 0);
                            vertex(-14, 12);
                            vertex(0, 6);
                            vertex(14, 12);
                            endShape(CLOSE);
                            fill(56, 20, 1, 50);
                            rect(-2, -12, 4, 19);
                        break;
                        case 11:
                            beginShape();
                            vertex(13, 0);
                            bezierVertex(7, -15, -7, -15, -13, 0);
                            vertex(-11, 12);
                            vertex(0, 6);
                            vertex(11, 12);
                            endShape();
                        break;//}hood (second part)
                        case introPoints.length -3://{
                            beginShape();
                            vertex(8, -1);
                            bezierVertex(8, -19, -8, -19, -8, -1);
                            bezierVertex(-3, 21, 3, 21, 8, -1);
                            endShape();
                        break;//}tail
                        default://{
                            beginShape();
                            vertex(8, 0);
                            bezierVertex(7, -15, -7, -15, -8, 0);
                            vertex(-10, 12);
                            vertex(0, 6);
                            vertex(10, 12);
                            endShape();
                        //}main body
                    }
                    popMatrix();
                }
                prevAng = ang;
            }//snake
            {
                textFont(createFont("arial black"), 100);
                textAlign(LEFT);
                if(t < 10.9){
                    for(var i = 0; i < 5; i++){
                        fill(i % 2 === 0? color(35, 219, 35): color(21, 128, 21));
                        text("Cobra"[i], (t > 6? (970 + 2*sin(t*200)): map(t, 5.3, 6, 1300, 970)) + textWidth("Cobra".substring(0, i)), 230);
                    }
                }else{
                    for(var i = 0; i < 5; i++){
                        fill(i % 2 === 0? color(35, 219, 35): color(21, 128, 21));
                        text("Cobra"[i], map(t, 10.9, 12, 970, 1300) + textWidth("Cobra".substring(0, i)), 230);
                    }
                }
                textSize(70);
                if(t < 10.47){
                    for(var i = 0; i < 5; i++){
                        fill(i % 2 !== 0? color(35, 219, 35): color(21, 128, 21));
                        text("Coder"[i], (t > 6? (1020 + 2*cos(t*200)): map(t, 5.6, 6, 1300, 1020)) + textWidth("Coder".substring(0, i)), 320);
                    }
                }else{
                    for(var i = 0; i < 5; i++){
                        fill(i % 2 !== 0? color(35, 219, 35): color(21, 128, 21));
                        text("Coder"[i], map(t, 10.47, 12, 1020, 1300) + textWidth("Coder".substring(0, i)), 320);
                    }
                }
            }//text
            popMatrix();
            if(t >= 12){
                t = 0;
                scene = "main";
            }
        break; //]
        case "main": //[
            if(t > 0){
                t ++;
                background(t < 10? 255: 0);
                
                strokeJoin(ROUND);
                stroke(0);
                strokeWeight(5);
                quad(6, 12, 6, 17, 11, 19, 11, 9);
                noFill();
                arc(7, 14, 15, 15, -30, 30);
                arc(7, 14, 21, 21, -30, 30);
                arc(7, 14, 28, 30, -30, 30);
                
                strokeWeight(2);
                stroke(255);
                quad(6, 12, 6, 17, 11, 19, 11, 9);
                noFill();
                arc(7, 14, 15, 15, -30, 30);
                arc(7, 14, 21, 21, -30, 30);
                arc(7, 14, 28, 30, -30, 30);

                if(t > 180){
                    t = 0;
                    scene = "play";
                }
            }else{
                textFont(createFont("Arial"));
                mainBack();
            }
            
            if(dist(mouseX, mouseY, 100, 390) < 50){
                Cursor = "pointer";
                if(pressed()){
                    scene = "how";
                }
            }
            
            if(dist(mouseX, mouseY, 200, 280) < 50){
                Cursor = "pointer";
                if(pressed()){
                    //scene = "play";
                    t = 1;
                    timeBar = millis();
                }
            }
            
            if(dist(mouseX, mouseY, 300, 390) < 50){
                Cursor = "pointer";
                if(pressed()){
                    scene = "settings";
                }
            }
        break;//]
        case "how": //[
            Background("How");
            
            textSize(20);
            text("Use the arrow keys or WASD to move", 200, 150);
            text("Press space to shoot", 200, 200);
            text("Use the mouse to aim", 200, 250);
            text("Press Q to pause", 200, 300);
            
            back.draw("main");
        break; //]
        case "play": //[
            if(Sec(timeBar) < 30){
                playBack();
                fill(255, 0, 0);
                if(t < D && t > D-150 && D > 100){ //if cursor pressed enter
                    textSize(25);
                    pushMatrix();
                    translate(300, 200);
                    rotate(30);
                    text("Nope!", 0, 0);
                    popMatrix();
                }
                
                if(t <= 0){ // if the cursor should go to the next button
                    if(randNum.length > 0){
                        if(randNum.charAt(0) === "0"){
                            destPos.set(200, 455);
                        }else{
                            destPos.set(60*((Number(randNum.charAt(0))-1)%3)+140, 60*floor((Number(randNum.charAt(0))-1)/3)+275);
                        }
                        textNum += randNum.charAt(0);
                        randNum = randNum.substr(1);
                        D = 100;
                    }else{
                        destPos.set(260, 455);
                        randNum = floor(random(0, 99));
                        if(Number(randNum) === 3){
                            randNum ++;
                        }
                        randNum = randNum.toString();
                        textNum = "";
                        
                        D = 300*round(random())+200;
                    }
                    
                    t = floor(dist(cursorPos.x, cursorPos.y, destPos.x, destPos.y)) + D;
                    destPos.sub(cursorPos);
                    destPos.normalize();
                    destPos.mult(4);
                }else if(t > D){
                    cursorPos.add(destPos);
                    
                    if(t < D + 5){ //update  text box
                        num = textNum;
                    }
                }
                pushMatrix();
                translate(cursorPos.x, cursorPos.y);
                fill(0);
                stroke(0);
                strokeWeight(10);
                line(-12, 23, 0, 35);
                strokeWeight(9);
                line(0, 5, 0, 24);
                line(6, 12, 5, 24);
                strokeWeight(8);
                line(11, 15, 11, 24);
                line(16, 18, 16, 24);
                ellipse(6, 29, 20, 20);
                
                stroke(255);
                fill(255);
                strokeWeight(6);
                line(-12, 23, 0, 35);
                strokeWeight(4);
                line(0, 5, 0, 24);
                line(6, 12, 6, 24);
                strokeWeight(3);
                line(11, 15, 11, 24);
                line(16, 18, 16, 24);
                ellipse(6, 29, 20, 20);
                popMatrix();
                t -= 4;
                
                if(Sec(timeBar) > 29.9){
                    t = 0;
                }
            }else if(t < 5){
                image(blurBack[min(t, 4)], 0, 0);
                fill(50, min(t, 4)*230/4);
                noStroke();
                rect(0, 0, 400, 500);
                
                if(frameCount % 3 === 0){
                    t ++;
                }
            }else{
                image(blurBack[4], 0, 0);
                fill(50, 230);
                noStroke();
                rect(0, 0, 400, 500);
                
                fill(136, 232, 214);
                stroke(255);
                strokeWeight(6);
                rect(160, 160, 80, 80, 5);
                noStroke();
                fill(0);
                textSize(30);
                pushMatrix();
                translate(200, 185);
                rotate(10);
                text("2+2", 0, 0);
                popMatrix();
                text("= ?", 200, 215);
                textSize(30);
                text("Puzzles for Dummies 🤔", 200, 260);
                
                fill(9, 224, 9);
                rect(150, 280, 100, 40, 10);
                fill(255);
                text("GET", 200, 300);
                
                fill(0);
                ellipse(385, 15, 15, 15);
                fill(255);
                textSize(8);
                if(Sec(timeBar)-30 < 10){
                    text(10-(floor(Sec(timeBar))-30), 385, 15);
                }else{
                    text("X", 385, 15);
                    if(dist(mouseX, mouseY, 385, 15) < 6){
                        Cursor = "pointer";
                        if(pressed()){
                            timeBar = millis();
                            scene = "pause";
                        }
                    }
                }
            }
        break; //]
        case "pause": //[
            if(Sec(timeBar) < 5){
                //{
                if(frameCount % 5 === 0){
                    for(var i = 0; i < settings.colors.length; i ++){
                        settings.colors[i] = color(random(0, 255), random(0, 255), random(0, 255));
                    }
                }
                
                background(!settings.flash? color(255): settings.colors[0]);
    
                strokeWeight(11); //face
                stroke(0);
                fill(!settings.flash? color(255): settings.colors[1]);
                beginShape();
                vertex(131, 80);
                bezierVertex(305, 76, 357, 107, 357, 110);
                bezierVertex(353, 137, 372, 118, 376, 168);
                bezierVertex(372, 196, 360, 190, 351, 221);
                bezierVertex(330, 282, 365, 370, 345, 389);
                bezierVertex(313, 432, 238, 400, 179, 377);
                bezierVertex(123, 357, 61, 323, 61, 290);
                bezierVertex(59, 220, 20, 220, 20, 180);
                bezierVertex(19, 158, 38, 148, 38, 148);
                bezierVertex(88, 93, 65, 88, 131, 80);
                endShape();
                
                strokeWeight(9);
                beginShape(); //nose
                vertex(219, 174);
                vertex(233, 180);
                vertex(233, 202);
                vertex(249, 215);
                vertex(249, 223);
                vertex(229, 240);
                vertex(219, 234);
                endShape();
                
                bezier(182, 207, 159, 213, 166, 223, 170, 232);
                bezier(205, 223, 201, 215, 182, 221, 182, 225);
                
                strokeJoin(ROUND);
                fill(!settings.flash? color(255): settings.colors[2]);
                beginShape(); //left eye
                vertex(169, 179);
                bezierVertex(210, 154, 108, 115, 95, 162);
                bezierVertex(120, 157, 140, 160, 169, 179);
                endShape();
                
                fill(0);
                quad(123, 141, 147, 146, 139, 160, 118, 160);
                
                fill(!settings.flash? color(255): settings.colors[3]);
                beginShape(); //right eye
                vertex(234, 180);
                bezierVertex(235, 171, 259, 146, 300, 162);
                bezierVertex(288, 162, 239, 178, 234, 180);
                endShape();
                
                fill(0);
                line(245, 172, 261, 168);
                
                fill(!settings.flash? color(0): settings.colors[4]);
                beginShape(); //mouth
                vertex(70, 211);
                bezierVertex(208, 278, 297, 265, 315, 218);
                bezierVertex(330, 247, 318, 317, 301, 320);
                bezierVertex(185, 325, 87, 313, 70, 211);
                endShape();
                
                fill(!settings.flash? color(255): settings.colors[5]); //upper teeth
                noStroke();
                quad(81, 221, 103, 231, 103, 246, 84, 238);
                fill(!settings.flash? color(255): settings.colors[6]);
                quad(112, 232, 139, 244, 136, 263, 111, 252);
                fill(!settings.flash? color(255): settings.colors[7]);
                quad(147, 246, 183, 256, 180, 273, 145, 266);
                fill(!settings.flash? color(255): settings.colors[8]);
                quad(191, 257, 237, 261, 239, 276, 189, 274);
                fill(!settings.flash? color(255): settings.colors[9]);
                quad(244, 261, 283, 253, 289, 269, 247, 275);
                fill(!settings.flash? color(255): settings.colors[10]);
                quad(290, 250, 315, 229, 316, 257, 296, 269);
                
                fill(!settings.flash? color(255): settings.colors[11]); //lower teeth
                quad(83, 246, 105, 256, 105, 277, 92, 263);
                fill(!settings.flash? color(255): settings.colors[12]);
                quad(109, 261, 134, 274, 131, 295, 110, 282);
                fill(!settings.flash? color(255): settings.colors[13]);
                quad(138, 277, 174, 290, 170, 308, 136, 297);
                fill(!settings.flash? color(255): settings.colors[14]);
                quad(180, 291, 239, 297, 236, 316, 178, 311);
                fill(!settings.flash? color(255): settings.colors[15]);
                quad(246, 298, 283, 300, 286, 315, 244, 315);
                fill(!settings.flash? color(255): settings.colors[16]);
                quad(289, 298, 312, 293, 306, 314, 291, 316);
                //} //troll face
                
                fill(0);
                textSize(37);
                text("LOLOL JUST KIDDING!", 200, 30);
                text("I'm taking you to the\nplay store instead!", 200, 460);
            }else{
                scene = "store";
            }
        break;//]
        case "store": //[
            background(255);
            fill(255);
            strokeWeight(5);
            stroke(200, 20);
            rect(20, 20, 360, 40, 5);
            strokeWeight(4);
            rect(20, 20, 360, 40, 5);
            strokeWeight(3);
            rect(20, 20, 360, 40, 5);
            strokeWeight(2);
            rect(20, 20, 360, 40, 5);
            strokeWeight(1);
            rect(20, 20, 360, 40, 5);
            noStroke();
            rect(20, 20, 360, 40, 5);
            
            noStroke(); //KA game store logo
            quad(355, 22, 373, 40, 355, 58, 337, 40);
            fill(255, 0, 0);
            triangle(355, 22, 355, 40, 337, 40);
            fill(255, 255, 0);
            triangle(355, 22, 355, 40, 373, 40);
            fill(0, 0, 255);
            triangle(373, 40, 355, 40, 355, 58);
            fill(0, 255, 0);
            triangle(355, 58, 355, 40, 337, 40);
            
            strokeWeight(1);
            stroke(180);
            fill(255);
            ellipse(355, 34, 12, 12);
            beginShape();
            vertex(355, 50.5);
            bezierVertex(355, 43, 359.5, 40, 367, 40);
            bezierVertex(373, 40, 355, 56.5, 355, 50.5);
            endShape();
            beginShape();
            vertex(355, 50.5);
            bezierVertex(355, 43, 349, 40, 343, 40);
            bezierVertex(337, 40, 355, 56.5, 355, 50.5);
            endShape();
            
            stroke(0); //magnifying glass
            strokeWeight(3);
            line(35, 35, 55, 55);
            ellipse(35, 35, 20, 20);
            
            fill(180);
            textSize(16);
            textAlign(CENTER);
            textFont(createFont("Arial"));
            text("Search for apps & games", 200, 45);
            
            fill(55, 153, 96);
            textFont(createFont("Arial Bold"));
            text("For You", 50, 100);
            noStroke();
            triangle(50, 110, 60, 120, 40, 120);
            
            stroke(100);
            line(0, 120, 400, 120);
            
            fill(50);
            text("Top Charts", 150, 100);
            text("Kids", 250, 100);
            text("Popular", 350, 100);
            
            image(tex, 0, 0); //Wars of Knowledge
            
            noStroke();
            fill(255, 255, 0); //player
            rect(30, 204, 50, 50, 10);
            stroke(20);
            strokeWeight(5);
            line(30, 219, 80, 219);
            ellipse(45, 219, 18, 18);
            ellipse(70, 219, 18, 18);
            point(47, 216);
            point(72, 216);
            fill(255);
            strokeWeight(1);
            stroke(0);
            rect(47, 233, 8, 15);
            rect(55, 233, 8, 15);
            
            stroke(100, 35);
            strokeCap(ROUND);
            noStroke();
            fill(20);
            rect(147, 136, 60, 60, 8);
            stroke(166, 7, 7, 100);
            strokeWeight(6.6);
            point(153.6, 154.8);
            point(183, 154.8);
            line(173.4, 154.2, 197.4, 141);
            line(166.2, 153.6, 145.8, 141);
            line(187.2, 170.4, 199.8, 178.2);
            line(187.2, 170.4, 176.4, 178.2);
            line(164.4, 170.4, 174.6, 178.2);
            line(164.4, 170.4, 153.6, 178.2);
            stroke(166, 7, 7);
            strokeWeight(4.2);
            point(153.6, 154.8);
            point(183, 154.8);
            line(173.4, 154.2, 197.4, 141);
            line(166.2, 153.6, 145.8, 141);
            line(187.2, 170.4, 199.8, 178.2);
            line(187.2, 170.4, 176.4, 178.2);
            line(164.4, 170.4, 174.6, 178.2);
            line(164.4, 170.4, 153.6, 178.2);
            
            noStroke();
            fill(230);
            rect(267, 140, 220, 130, 20);
            fill(20);
            textSize(50);
            text("2x3 = ?", 377, 222);
            
            fill(125, 237, 230);
            rect(20, 361, 220, 130, 20);
            fill(15, 89, 6);
            rect(100, 390, 70, 70);
            fill(69, 45, 7);
            rect(100, 409, 70, 51);
            
            fill(10, 33, 245);
            rect(267, 361, 220, 130, 20);
            
            textAlign(LEFT);
            fill(0);
            textSize(16);
            text("War of Knowledge", 50, 300);
            textFont(createFont("Arial"));
            text("Cobra Coder", 50, 320);
            text("1/0 stars: E for everyone", 50, 340);
            
            textFont(createFont("Arial Bold"));
            text("Puzzles for Dummies", 300, 300);
            textFont(createFont("Arial"));
            text("Cobra (unfortunately)", 300, 320);
            text("-1 Stars: D for dumb people", 300, 340);
        break;//]
        case "settings": //[
            Background("Settings");
            
            textFont("Arial");
            textAlign(LEFT);
            textSize(30);
            text("Flashing Lights:", 40, 180);
            text("Movement:", 40, 220);
            text("Particles:", 40, 260);
            text("AI:", 40, 300);
            
            fill(166, 43, 43);
            noStroke();
            rect(280, 150, 80, 35, 15);
            rect(280, 190, 80, 35, 15);
            rect(280, 230, 80, 35, 15);
            rect(280, 270, 80, 35, 15);
            
            fill(0);
            textAlign(CENTER);
            text(settings.flash? "yes": "no", 320, 175);
            textSize(20);
            text(settings.WASD? "WASD": "↑←↓→", 320, 215);
            textSize(30);
            text(settings.particles === 0? "none": settings.particles === 1? "min": "max", 320, 258);
            text(settings.AI? "good": "fast", 320, 295);
            
            if(mouseX > 280 && mouseX < 360 && mouseY > 150 && mouseY < 185){
                Cursor = "pointer";
                if(pressed()){
                    settings.flash = !settings.flash;
                }
            }
            
            if(mouseX > 280 && mouseX < 360 && mouseY > 190 && mouseY < 225){
                Cursor = "pointer";
                if(pressed()){
                    settings.WASD = !settings.WASD;
                }
            }
            
            if(mouseX > 280 && mouseX < 360 && mouseY > 230 && mouseY < 265){
                Cursor = "pointer";
                if(pressed()){
                    settings.particles = (settings.particles + 1) % 3;
                }
            }
            
            if(mouseX > 280 && mouseX < 360 && mouseY > 270 && mouseY < 305){
                Cursor = "pointer";
                if(pressed()){
                    settings.AI = !settings.AI;
                }
            }
            
            back.draw("main");
        break; //]
        default:     //[
            Background("404");
        break;//]
    }
    
    prevPressed = mouseIsPressed;
    cursor(Cursor);
    Cursor = "default";
};