var gameMode = "play"; //run or vs


// /cs/pro/5733417664643072
/*
You will not see this on the hotlist. This is a subscriber exclusive. 

Some mini-games from my Apocalypta game

Arrow keys / wasd to move
click and Hold to charge up your sword, release to fire
left click to use sword
right click to shield

Better AI coming soon

*/

var level  = 0;
var scene = 'load';
var click = false;

//var keys = [];
var particles = [];
var bullets = [];

var requestFont = (function () {
    return this.Function ( "gfName", 
        "gfName = gfName.replace (/\\s+/g, '+');" + 
        "var subsets = Array.prototype.slice.call(arguments, 1, arguments.length - 1);" + 
        "var url = 'https://fonts.googleapis.com/css?family=' + gfName + ( subsets.length > 0 ? '&amp;subset=' + subsets : ''), callback = arguments[arguments.length - 1];" +
        "var gfs = document.querySelectorAll('link[href=\"' + url+'\"]');" + 
        "if (!gfs.length) {" + 
            "var f = document.createElement('link');" + 
            "f.setAttribute('rel', 'stylesheet');" + 
            "f.setAttribute('type', 'text/css');" + 
            "f.onload = callback;" +    
            "f.setAttribute('href', url);" + 
            "document.head.appendChild(f);" + 
        "} else if (typeof callback === 'function') {" + 
            "callback.call(gfs[0]);" + 
        "}"
    );
})();
requestFont('Noto Sans|Marcellus');

Array.prototype.pick = function(){
    return(this[~~random(0,this.length)]);  
};
Math.rectRect = function(x1,y1,w1,h1,x2,y2,w2,h2){
        return(x1 + w1 > x2 && y1 + h1 > y2 && x1 < x2 + w2 && y1 < y2 + h2);    
    };


var rock = function(x,y,r,s){
        pushMatrix();
        translate(x,y);
        rotate(r);
        scale(s);
    
        fill(random(70,90));
        beginShape();
        for(var i = 0; i < 360; i += 360/5){
            var r = random(20,30);
            vertex(cos(i)*r,sin(i)*r);
        }
        endShape(CLOSE);
        
        fill(0,30);
        beginShape();
        for(var i = 0; i < 360; i += 360/5){
            var r = random(10,18);
            vertex(cos(i)*r,sin(i)*r);
        }
        endShape(CLOSE);
        popMatrix();
        
        
    };
    var crack = function(x,y){
                stroke(0,50);
                strokeWeight(1);
                noFill();
                pushMatrix();
                translate(x,y);
                var k = 0;
                var l = 0;
                
                beginShape();
                for(var i = 0; i < random(5,15); i ++){
                    vertex(k,l);
                    k += random(-4,5);
                    l += random(-2,5);
                }
                endShape();
                popMatrix();
            }; 

var arcs = arc;
var imgs = {
    
    /*
        images are stored as objects. The loading algorithm loops through and turns them into PImages based on information.
        
        @example
        img:{
            w: width,
            h: height,
            d: function(){
                //Draw the graphic
            }
        },
        
        lol, there is no way that I am commenting on all of the graphics. I couldn't even if I wanted to.
    */
    apocalypseBackdrop:{
        w:900,
        h:600,
        d:function(){
            var cloud = function(x,y,w,h,r,clr,density,opac){
                pushMatrix();
                translate(x,y);
                rotate(r);
                
                strokeWeight(1);
                var o = 255 - opac;
                
                for(var i = 0; i < w; i += 4){
                    for(var j = 0; j < h; j += 4){
                        var n = noise(i/density,j/density);
                        var m = map(n,0,1,0,255 - map(j,0,h,0,255));
                        
                        strokeWeight(5);
                        stroke(clr,m - o);
                        point(i,j);
                    }
                }
                
                popMatrix();
            };
            
            background(143, 23, 65);
            
            cloud(0,0,900,400,0,color(222, 90, 13),60,255);
            cloud(0,0,900,200,0,color(94, 7, 15),100,255);
            cloud(900,600,900,200,180,color(240, 141, 192),100,255);
            
            
            noFill();
            strokeWeight(1);
            for(var i = 800; i < 1400; i ++){
                stroke(100,0,0,map(i,800,1400,0,100));
                ellipse(450,350,i,i/1.5);
            }
            
            filter(BLUR,2);
        }
    },
    playerHead:{
            w:40,
            h:40,
            d:function(){
                background(0);
                fill(255);
                noStroke();
                beginShape();
                vertex(35,10);
                vertex(23,15);
                vertex(20,20);
                vertex(18,28);
                vertex(11,31);
                vertex(7,16);
                vertex(12,5);
                vertex(21,2);
                vertex(33,5);
                endShape();
                var mask = get(0,0,40,40);
               
                var points = [];
                for(var i = 0; i < 1000; i ++){
                    var x = ~~random(0,40);
                    var y = ~~random(0,40);
                    if(get(x,y) === color(255)){
                        points.push(x,y);
                    }
                }
                background(255,0);
                for(var i = 0; i < points.length; i += 2){
                    pushMatrix();
                    translate(points[i],points[i+1]);
                    rotate(random(0,360));
                    fill(74+random(0,-30), 52-random(0,10), 10);
                    ellipse(0,0,2,4);
                    popMatrix();
                }
                
                var hair = get(0,0,40,40);
                
                background(255,0);
                strokeWeight(1);
                pushMatrix();
                noStroke();
                fill(214, 184, 148);
                translate(0,5);
                beginShape();
                vertex(20,0);
                bezierVertex(33,-2,37,8,35,15);
                vertex(40,20);
                vertex(35,22);
                bezierVertex(35,34,30,35,20,35);
                bezierVertex(11,38,5,0,20,0);
                endShape();
                popMatrix();
                fill(250, 232, 232);
                ellipse(29,20,5,4);
                fill(20, 4, 92);
                ellipse(30,20,3,3);
                stroke(0);
                line(34,31,29,31);
                noStroke();
                fill(48, 25, 2);
                image(hair,0,0);
                fill(214, 184, 148);
                ellipse(14,24,5,10);
                fill(138, 119, 96);
                ellipse(14,24,2,7);
            }
        },
    knightBreastPlate:{
        w:40,
        h:40,
        d:function(){
            background(0);
            noStroke();
            fill(255);
            beginShape();
            vertex(5,10);
            vertex(10,0);
            vertex(30,0);
            bezierVertex(46,13,30,40,30,40);
            vertex(10,40);
            endShape();
            var mask = get(0,0,40,40);
            
            background(150);
            strokeWeight(1);
            for(var i = 0; i < 40; i ++){
                for(var j = 0; j < 40; j ++){
                    var n = map(noise((i-10)/15,j/15),0.4,0.6,10,50);
                    stroke(200,200,255,n);
                    point(i,j);
                }
            }
            
            fill(0,30);
            beginShape();
            vertex(5,10);
            vertex(10,0);
            vertex(25,0);
            vertex(25,1);
            bezierVertex(41,13,25,40,25,40);
            vertex(10,40);
            endShape();  
            
            noFill();
            stroke(168, 154, 117);
            strokeWeight(1.5);
            beginShape();
            vertex(11,39);
            vertex(29,39);
            vertex(26,34);
            vertex(23,39);
            vertex(20,34);
            vertex(17,39);
            vertex(14,34);
            vertex(11,39);
            endShape();
            line(9,33,31,33);
            var img = get(0,0,40,40);
             
            if(img){
                img.mask(mask);
            }
            
            background(255,0);
            image(img,2.5,0,35,40);

        },
    },
    knightUpperArm:{
        w:20,
        h:40,
        d:function(){
            background(0);
            noStroke();
            fill(255);
            rect(5,0,10,40,10);
            ellipse(13,10,10,30);
            var mask = get(0,0,20,40);
            
            background(100);
            strokeWeight(1);
            for(var i = 0; i < 40; i ++){
                for(var j = 0; j < 40; j ++){
                    var n = map(noise((i-100)/15,j/15),0.4,0.6,10,50);
                    stroke(200,200,255,n);
                    point(i,j);
                }
            }
            var img = get(0,0,20,40);
            if(img){
                img.mask(mask);
            }
            background(255,0);
            image(img,0,0);

        }
    },
    knightLowerArm:{
        w:20,
        h:40,
        d:function(){
            background(0);
            noStroke();
            fill(255);
            rect(5,0,10,30,10);
            rect(3,22,3,16,2);
            rect(7,25,3,15,2);
            rect(11,25,3,15,2);
            pushMatrix();
            rotate(-10);
            rect(10,25,3,13,2);
            popMatrix();
            var mask = get(0,0,20,40);
            
            background(100);
            strokeWeight(1);
            for(var i = 0; i < 40; i ++){
                for(var j = 0; j < 40; j ++){
                    var n = map(noise((i-100)/15,j/15),0.4,0.6,10,50);
                    stroke(200,200,255,n);
                    point(i,j);
                }
            }
            fill(0,50);
            rect(0,20,20,20);
            
            noFill();
            stroke(168, 154, 117);
            strokeWeight(2);
            arcs(10,15,20,10,0,180);
            var img = get(0,0,20,40);
            if(img){
                img.mask(mask);
            }
            background(255,0);
            image(img,0,0);

        },
    },
    knightShoulder:{
        w:30,
        h:30,
        d:function(){
            background(0);
            noStroke();
            fill(255);
            rect(0,0,30,30,30,30,0,0);
            var mask = get(0,0,30,30);
            
            background(100);
            
            noStroke();
            for(var i = 0; i < 30; i ++){
                fill(0,50 - i%10 * 5);
                rect(0,i,30,1);
            }
            strokeWeight(2);
            stroke(168, 154, 117);
            line(0,10,15,12);
            line(0,20,15,22);
            line(30,10,15,12);
            line(30,20,15,22);
            
            noStroke();
            fill(0,50);
            rect(0,10,20,20,10,10,0,0);
            strokeWeight(1);
            for(var i = 0; i < 30; i ++){
                for(var j = 0; j < 30; j ++){
                    var n = map(noise(i/15,j/15),0.4,0.6,5,50);
                    stroke(200,200,255,n);
                    point(i,j);
                }
            }
            
            var img = get(0,0,30,30);
            if(img){
                img.mask(mask);
            }
            
            background(255,0);
            image(img,0,0); 
        }
    },
    knightUpperLeg:{
        w:20,
        h:40,
        d:function(){
            background(0);
            noStroke();
            fill(255);
            rect(5,0,10,40);
            ellipse(7.5,10,15,30);
            triangle(15,0,20,0,15,40);
            
            var mask = get(0,0,20,40);
            
            background(100);
            strokeWeight(1);
            for(var i = 0; i < 40; i ++){
                for(var j = 0; j < 40; j ++){
                    var n = map(noise((i-100)/15,j/15),0.4,0.6,10,50);
                    stroke(200,200,255,n);
                    point(i,j);
                }
            }
            
            fill(0,40);
            quad(0,0,15,0,12,40,0,40);
            
            noFill();
            var img = get(0,0,20,40);
            if(img){
                img.mask(mask);
            }
            background(255,0);
            image(img,0,0);  
        }
    },
    knightLowerLeg:{
        w:20,
        h:40,
        d:function(){
            background(0);
            noStroke();
            fill(255);
            quad(5,0,15,0,12,40,3,40);
            rect(10,30,6,10);
            arcs(15,35,10,10,-90,90);
            
            var mask = get(0,0,20,40);
            
            background(100);
            strokeWeight(1);
            for(var i = 0; i < 40; i ++){
                for(var j = 0; j < 40; j ++){
                    var n = map(noise((i-100)/15,j/15),0.4,0.6,10,50);
                    stroke(200,200,255,n);
                    point(i,j);
                }
            }
            
            fill(0,40);
            quad(0,0,15,0,12,22,0,27);
            stroke(168, 154, 117);
            strokeWeight(2);
            line(12,22,0,27);
            
            
            noFill();
            var img = get(0,0,20,40);
            if(img){
                img.mask(mask);
            }
            background(255,0);
            image(img,0,0);

        }
    },
    apocalypseShop1:{
        w:800,
        h:600,
        d:function(){
            strokeWeight(1);
            background(247,233,232);
            noFill();
            for(var i = 0; i < 65; i ++){
                stroke(0,i/2-5);
                arcs(47/2,20,i,i,0,359);
            }
            
            var paper = get(0,0,48,40);
            
            background(199,118,92);
            var off = 1010;
            for(var i = 0; i <= 620; i ++){
                for(var j = 0; j < 15; j ++){
                    var n = noise((i+off)/50,(j+off)/70).toFixed(2);
                    if((n * 100)%2===0){
                        stroke(0,20);
                        point(i,j);
                    }
                }
            }
            var top = get(0,0,620,15);
            
            fill(194,105,78);
            rect(0,0,15,55);
            var off = 1010;
            for(var i = 0; i <= 15; i ++){
                for(var j = 0; j < 55; j ++){
                    var n = noise((i+off)/50,(j+off)/70).toFixed(2);
                    if((n * 100)%2===0){
                        stroke(0,20);
                        point(i,j);
                    }
                }
            }
            var wood = get(0,0,15,55);
            
            
            background(255,0);
            noStroke();
            for(var i = 0; i <= 585; i += 65){
                image(wood,i+100,0);
                if(i < 585){
                    fill(153, 68, 44);
                    rect(i+115,0,3,55);
                    image(paper,i+117,15);
                }
                
            }
            for(var i = 0; i < 30; i ++){
                fill(0,90-i*3);
                rect(100,15+i,600,1);
            }
            
            image(top,90,0);
            
            fill(118,74,69);
            rect(90,55,620,5,5);
            fill(84, 44, 40);
            quad(92,60,708,60,700,70,100,70);
            for(var i = 0; i < 10; i ++){
                fill(0,i*6);
                rect(100,60+i,600,1);
            }
            fill(133, 87, 76);
            rect(100,70,600,20);
            fill(0,80);
            for(var i = 0; i < 600; i += 20){
                rect(i+100,70,1,20);
            }
            for(var i = 100; i <= 700; i ++){
                for(var j = 70; j < 90; j ++){
                    var n = noise((i+off)/50,(j+off)/70).toFixed(2);
                    if((n * 100)%2===0){
                        stroke(0,20);
                        point(i,j);
                    }
                }
            }
            stroke(0,50);
            strokeWeight(1);
            noFill();
            var crack = function(x,y){
                
                pushMatrix();
                translate(x,y);
                var k = 0;
                var l = 0;
                
                beginShape();
                for(var i = 0; i < random(10,35); i ++){
                    vertex(k,l);
                    k += random(-4,5);
                    l += random(-2,5);
                }
                endShape();
                popMatrix();
            };  
            
            randomSeed(6);
            for(var i = 100; i < 700; i += random(5,10)){
                crack(i,random(0,90));
            }
                            
            var roof = get(0,0,800,90);
            
            background(0);
            fill(255);
            rect(90,0,620,15,10);
            rect(100,0,600,90);
            quad(92,60,708,60,700,70,100,70);
            rect(90,55,620,5,5);
            fill(0);
            beginShape();
            vertex(800,0);
            for(var i = 800; i > 400; i -= random(5,15)){
                vertex(i,random(-5,5));
            }
            vertex(400,0);
            vertex(0,0);
            randomSeed(15);
            for(var i = 100, y = random(70,90); i < 400; i += random(20,30)){
                vertex(i,y);
                y+= random(-20,5);
            }
            endShape();
            var mask = get(0,0,800,90);
            
            if(roof){
                roof.mask(mask);
            }
            
            background(255,0);
            var pipe = function(x,y){
                pushMatrix();
                translate(x,y);
                fill(125, 107, 115);
                noStroke();
                beginShape();
                vertex(0,0);
                for(var i = 0; i < 10; i +=2){
                    vertex(i,random(0,10));
                }
                vertex(10,100);
                vertex(0,100);
                endShape();
                fill(255,50);
                rect(0,0,2,100);
                fill(0,30);
                rect(5,5,5,95);
                popMatrix();
            };
            randomSeed(7);
            for(var i = 0; i <= 200; i += 65){
            
                pipe(104+i,random(10-i/9,30));
            }
            
            image(roof,0,0);
            var roof = get(0,0,800,90);
            
            background(255,0);
            
            for(var i = 0; i < 600; i += 50){
                fill(153, 70, 87);
                if(i% 100 === 0){
                    fill(143, 64, 71);    
                }
                   
                quad(i+100,90,i+151,90,map(i+50,0,600,51,751),170,map(i,0,600,50,750),170);
            }
            for(var i = 0; i < 700; i += 700/12){
                fill(143, 60, 78);
                if(floor(i%(700/6)) === 0 || floor(i%(700/6)) === floor(700/6)){
                    fill(128, 50, 58);    
                }
                rect(50+i,170,700/12+1,90);
            }
            var fabric = get(0,90,800,150);
            
            background(0);
            fill(255);
            quad(100,0,50,80,750,80,700,0);
            for(var i = 0; i < 700; i += 700/12){
                rect(50+i,80,700/12+1,50);
                arc(50+i + 700/24,130,700/12,30,0,180);
            }
            fill(0);
            randomSeed(59);
            for(var i = 50; i < 710; i += random(10,30)){
                crack(i,random(0,150));
                crack(i,random(100,150));
            }
            beginShape();
            vertex(0,150);
            for(var i = 0; i < 800; i += random(5,15)){
                vertex(i,random(135,150));
            }
            vertex(800,150);
            endShape();
            
                
            var mask = get(0,0,800,150);
            
            if(fabric){
                fabric.mask(mask);
            }
            
            
            noStroke();
            background(240, 233, 226);
            for(var i = 0; i < 1000; i ++){
                var s = random(20,30);
                noStroke();
                fill(0,2);
                ellipse(random(0,600),random(0,300),s,s);
            }
            filter(BLUR,1);
            for(var i = 0; i < 600; i += 7){
                noFill();
                stroke(0,50);
                crack(i,random(0,400));
            }
            for(var i = 0; i < 150; i ++){
                noStroke();
                fill(0,1);
                rect(0,0,600,i);
            }
            var wall = get(0,0,600,400);
            
            background(0);
            fill(255);
            rect(0,0,600,400);
            fill(0);
            rect(46,130,368,211,15);
            
            var mask = get(0,0,600,400);
            
            if(wall){
                wall.mask(mask);
            }
            
            noStroke();
            fill(194,105,78);
            rect(0,0,15,400);
            var off = 1010;
            for(var i = 0; i <= 15; i ++){
                for(var j = 0; j < 400; j ++){
                    var n = noise((i+off)/50,(j+off)/70).toFixed(2);
                    if((n * 100)%2===0){
                        stroke(0,20);
                        point(i,j);
                    }
                }
            }
            var wood2 = get(0,0,15,400);
            
            background(0);
            noStroke();
            fill(100);
            rect(0,0,250,150,10);
            fill(150);
            textAlign(LEFT,CENTER);
            textFont(createFont("Noto Sans Bold"),30);
            text("SALE",25,100);
            textFont(createFont("Noto Sans"),10);
            text("Save up to 50%",25,120);
            fill(0);
            
            var broken = function(){
                beginShape();
                vertex(41,63);
                vertex(47,80);
                vertex(47,72);
                vertex(55,78);
                vertex(49,70);
                vertex(49,70);
                vertex(54,71);
                vertex(54,66);
                vertex(63,67);
                vertex(54,62);
                vertex(54,62);
                vertex(54,57);
                vertex(49,57);
                vertex(43,47);
                vertex(40,57);
                vertex(35,57);
                vertex(35,57);
                vertex(38,61);
                vertex(35,66);
                endShape(CLOSE);
                beginShape();
                vertex(71,152);
                vertex(56,138);
                vertex(71,147);
                vertex(66,141);
                vertex(68,136);
                vertex(62,132);
                vertex(69,127);
                vertex(75,128);
                vertex(75,115);
                vertex(79,121);
                vertex(83,113);
                vertex(85,124);
                vertex(79,129);
                vertex(92,125);
                vertex(90,132);
                vertex(95,132);
                vertex(102,141);
                vertex(100,150);
                endShape(CLOSE);
                
                beginShape();
                vertex(117,0);
                vertex(126,15);
                vertex(125,9);
                vertex(130,15);
                vertex(131,7);
                vertex(133,9);
                vertex(134,16);
                vertex(126,22);
                vertex(139,17);
                vertex(139,19);
                vertex(137,21);
                vertex(144,22);
                vertex(144,13);
                vertex(152,20);
                vertex(156,17);
                vertex(152,15);
                vertex(157,15);
                vertex(163,10);
                vertex(157,7);
                vertex(159,4);
                vertex(169,0);
                endShape(CLOSE);
                beginShape();
                vertex(159,154);
                vertex(167,135);
                vertex(170,142);
                vertex(175,137);
                vertex(171,135);
                vertex(180,131);
                vertex(164,127);
                vertex(174,112);
                vertex(184,110);
                vertex(188,103);
                vertex(192,110);
                vertex(197,108);
                vertex(202,116);
                vertex(207,104);
                vertex(211,105);
                vertex(215,117);
                vertex(208,126);
                vertex(218,118);
                vertex(220,105);
                vertex(227,109);
                vertex(232,125);
                vertex(235,119);
                vertex(239,123);
                vertex(236,129);
                vertex(242,130);
                vertex(241,136);
                vertex(235,140);
                vertex(245,152);
                endShape(CLOSE);
            };
            broken();
            
            
            var mask = get(0,0,250,150);
            
            background(255,0);
            fill(187, 222, 240);
            rect(0,0,300,150);
            noFill();
            stroke(111, 137, 161);
            strokeWeight(2);
            broken();
            noStroke();
            for(var i = 0; i < 250; i ++){
                fill(255,3);
                ellipse(random(0,250),random(0,150),15,15);
            }
            stroke(111, 137, 161);
            noFill();
            strokeWeight(1);
            randomSeed(31);
            for(var i = 0; i < 10; i ++){
                crack(random(0,250),random(0,150));
            }
            
            fill(255);
            textAlign(LEFT,CENTER);
            textFont(createFont("Noto Sans Bold"),30);
            text("SALE",25,100);
            textFont(createFont("Noto Sans"),10);
            text("Save up to 50%",25,120);
            stroke(0,10);
            noFill();
            for(var i = 1; i < 10; i ++){
                strokeWeight(i);
                rect(i/2,i/2,250-i,150-i,10);
                
            }
            var window1 = get(0,0,250,150);
            
            if(window1){
                window1.mask(mask);
            }
            background(0);
            fill(255);
            rect(67.5,0,100,200,50,50,0,0);
            var mask2 = get(0,0,200,300);
            
            background(125, 73, 30);
            stroke(102, 50, 24);
            strokeWeight(1);
            for(var i = 0; i < 200; i += 10){
                line(i,0,i,300);
            }
            noFill();
            randomSeed(1);
            for(var i = 0; i < 40; i ++){
                crack(random(0,200),random(0,300));
            }
            var door = get(0,0,200,300);
            if(door){
                door.mask(mask2);
            }
            
            background(0);
            stroke(255);
            strokeWeight(30);
            fill(255);
            rect(70,15,95,170,100,100,0,0);
            var mask = get(0,0,200,300);
            
            background(199,118,92);
            var off = 1010;
            strokeWeight(1);
            for(var i = 0; i <= 200; i ++){
                for(var j = 0; j < 300; j ++){
                    var n = noise((i+off)/50,(j+off)/70).toFixed(2);
                    if((n * 100)%2===0){
                        stroke(0,20);
                        point(i,j);
                    }
                }
            }
            var doorBack = get(0,0,200,300);
            if(doorBack){
                doorBack.mask(mask);
            }
            
            background(255,0);
            image(roof,0,0);
            
            fill(240, 233, 226);
            rect(100,90,600,100);
            fill(0,115);
            rect(100,90,600,100);
            image(wall,75,130,650,375);
            
            image(wood2,75,130,15,375);
            image(wood2,710,130,15,375);
            image(top,75,490,650,15);
            image(fabric,0,90);
            image(window1,124,250,400,200);
            image(doorBack,500,290,200,300);
            image(door,500,304,200,300);
            noStroke();
            fill(217, 180, 32);
            ellipse(645,405,15,15);
            fill(255,100);
            ellipse(646,402,9,7);
        }
    },
    streetSign:{
        w:100,
        h:300,
        d:function(){
            noStroke();
            fill(120, 103, 106);
            rect(45,0,10,300);
            for(var i = 0; i < 10; i ++){
                var ci = cos(i*18) * 50;
                if(ci > 0){
                    fill(255,abs(ci));
                }
                else{
                    fill(0,abs(ci));
                }
                rect(i+45,0,1,300);
            }
            fill(13,109,95);
            rect(0,0,100,20,4);
            stroke(230,230,240);
            strokeWeight(1);
            rect(2,2,95,15,2);
            noStroke();
            for(var i = 0; i < 100; i += 2){
                fill(random(0,255),random(3,5));
                ellipse(i,random(5,15),10,10);
            }
            textFont(createFont("Noto Sans"),13);
            textAlign(CENTER,CENTER);
            fill(230,230,240);
            text("Marion",50,10);
            textSize(10);
            text("Ave",85,11);
            text("Nw",15,11);
            
            fill(190,24,14);
            beginShape();
            for(var i = 45/2; i < 360; i += 45){
                vertex(50+cos(i)*35,55+sin(i)*35);
            }
            endShape();
            
            noFill();
            stroke(230,230,240);
            strokeWeight(2);
            beginShape();
            for(var i = 45/2; i < 360; i += 45){
                vertex(50+cos(i)*32,55+sin(i)*32);
            }
            endShape(CLOSE);
            pushMatrix();
            translate(50,55);
            scale(1,1.2);
            fill(230,230,240);
            textFont(createFont("Noto Sans Bold"),20);
            text("STOP",0,0);
            popMatrix();
            
            noStroke();
            for(var i = 0; i < 300; i ++){
                var r = random(0,360);
                var s = random(0,27);
                fill(random(0,255),random(2,4)+s/10);
                ellipse(50 + cos(r)*s,55+sin(r)*s,10,10);
            }
        }
    },
    streetLamp:{
        w:100,
        h:325,
        d:function(){
            background(0);
            noStroke();
            fill(255);
            rect(45,60,10,240);
            rect(30,270,40,30);
            rect(35,265,30,5);
            quad(37,265,63,265,57,220,43,220);
            rect(41,217,18,3,3);
            arc(50,60,20,25,0,180);
            rect(42,70,16,3,3);
            triangle(50,5,35,15,65,15);
            ellipse(50,5,5,5);
            var mask = get(0,0,100,300);
            
            background(77, 65, 77);
            function grad(x,y,w,h){
                for(var i = 0; i < w; i ++){
                    var ci = cos(i/w*180) * 50;
                    if(ci > 0){
                        fill(255,abs(ci));
                    }
                    else{
                        fill(0,abs(ci));
                    }
                    rect(i+x,y,1,h);
                }
            }
            function grad2(x,y,w,h){
                noStroke();
                for(var i = 0; i < h; i ++){
                    fill(0,map(i,0,h,50,0));
                    rect(x,y+i,w,1);
                }
            }
            grad(35,0,30,15);
            grad(40,60,20,15);
            grad(45,75,10,142);
            grad(35,217,30,53);
            grad(30,270,40,30);
            grad2(0,73,100,10);
            grad2(0,60,100,15);
            grad2(0,220,100,10);
            var img = get(0,0,100,300);
            
            if(img){
                img.mask(mask);
            }
            
            background(0);
            fill(100);
            stroke(255);
            strokeWeight(2);
            ellipse(50,35,40,57);
            noStroke();
            fill(180);
            ellipse(50,50,15,15);
            fill(0);
            rect(0,60,100,15);
            rect(0,0,100,15);
            var mask = get(0,0,100,75);
            
            background(222, 222, 151);
            for(var i = 0; i < 100; i ++){
                fill(255,20);
                ellipse(random(30,70),random(0,75),10,10);
            }
            fill(255);
            ellipse(40,50,15,15);
            for(var i = 0; i < 30; i ++){
                fill(255,20);
                ellipse(50,50,5+i*2,5+i*2);
            }
            stroke(77, 65, 77);
            strokeWeight(3);
            ellipse(50,35,40,57);
            var light = get(0,0,100,75);
            
            if(light){
                light.mask(mask);
            }
            
            background(255,0);
            noStroke();
            for(var i = 0; i < 25; i ++){
                fill(255,15);
                ellipse(50,55,i*5,i*5);
            }
            image(img,0,25);
            image(light,0,25);
        }
    },
    streetLampBroken:{
        w:100,
        h:325,
        d:function(){
            var crack = function(x,y){
                
                pushMatrix();
                translate(x,y);
                var k = 0;
                var l = 0;
                
                beginShape();
                for(var i = 0; i < random(10,15); i ++){
                    vertex(k,l);
                    k += random(-4,5);
                    l += random(-2,5);
                }
                endShape();
                popMatrix();
            };  
            
            background(0);
            noStroke();
            fill(255);
            rect(45,60,10,240);
            rect(30,270,40,30);
            rect(35,265,30,5);
            quad(37,265,63,265,57,220,43,220);
            rect(41,217,18,3,3);
            arc(50,60,20,25,0,180);
            rect(42,70,16,3,3);
            triangle(50,5,35,15,65,15);
            ellipse(50,5,5,5);
            var mask = get(0,0,100,300);
            
            background(77, 65, 77);
            function grad(x,y,w,h){
                for(var i = 0; i < w; i ++){
                    var ci = cos(i/w*180) * 50;
                    if(ci > 0){
                        fill(255,abs(ci));
                    }
                    else{
                        fill(0,abs(ci));
                    }
                    rect(i+x,y,1,h);
                }
            }
            function grad2(x,y,w,h){
                noStroke();
                for(var i = 0; i < h; i ++){
                    fill(0,map(i,0,h,50,0));
                    rect(x,y+i,w,1);
                }
            }
            grad(35,0,30,15);
            grad(40,60,20,15);
            grad(45,75,10,142);
            grad(35,217,30,53);
            grad(30,270,40,30);
            grad2(0,73,100,10);
            grad2(0,60,100,15);
            grad2(0,220,100,10);
            noFill();
            stroke(0,100);
            strokeWeight(1);
            for(var i = 0; i < 30; i ++){
                crack(random(0,100),random(0,300));
            }
            var img = get(0,0,100,300);
            
            if(img){
                img.mask(mask);
            }
            
            background(0);
            fill(100);
            stroke(255);
            strokeWeight(2);
            ellipse(50,35,40,57);
            noStroke();
            fill(0);
            rect(0,60,100,15);
            rect(0,0,100,15);
            fill(140);
            ellipse(50,50,15,15);
            fill(0);
            stroke(160);
            strokeWeight(1);
            beginShape();
            vertex(42,24);
            vertex(47,18);
            vertex(48,24);
            vertex(53,23);
            vertex(50,28);
            vertex(53,30);
            vertex(49,39);
            vertex(44,31);
            vertex(36,28);
            endShape(CLOSE);
            randomSeed(21);
            noFill();
            for(var i = 0; i < 2; i ++){
                crack(random(30,70),random(10,40));
            }
            var mask = get(0,0,100,75);
            
            noStroke();
            background(222, 222, 151);
            for(var i = 0; i < 100; i ++){
                fill(255,20);
                ellipse(random(30,70),random(0,75),10,10);
            }
            
            for(var i = 0; i < 30; i ++){
                fill(255,20);
                ellipse(50,50,5+i*2,5+i*2);
            }
            stroke(77, 65, 77);
            strokeWeight(3);
            noFill();
            ellipse(50,35,40,57);
            var light = get(0,0,100,75);
            
            if(light){
                light.mask(mask);
            }
            
            background(255,0);
            noStroke();
            image(img,0,25);
            image(light,0,25);
        }
    },
    apocalypseShop2:{
        w:600,
        h:430,
        d:function(){
            background(0);
            fill(255);
            noStroke();
            beginShape();
            vertex(25,30);
            bezierVertex(200,30,200,0,300,0);
            bezierVertex(400,0,400,30,575,30);
            vertex(575,125);
            vertex(25,125);
            endShape();
            fill(0);
            beginShape();
            vertex(299,0);
            vertex(317,18);
            vertex(329,12);
            vertex(337,40);
            vertex(348,30);
            vertex(356,43);
            vertex(367,35);
            vertex(378,38);
            vertex(387,28);
            vertex(409,35);
            vertex(414,25);
            vertex(432,17);
            vertex(486,21);
            vertex(487,44);
            vertex(496,45);
            vertex(488,60);
            vertex(500,67);
            vertex(497,74);
            vertex(519,79);
            vertex(527,94);
            vertex(547,91);
            vertex(550,106);
            vertex(560,135);
            vertex(590,139);
            vertex(590,0);
            endShape(CLOSE);
            beginShape();
            vertex(17,50);
            vertex(32,69);
            vertex(42,62);
            vertex(61,65);
            vertex(63,57);
            vertex(86,44);
            vertex(89,48);
            vertex(115,16);
            vertex(18,18);
            endShape(CLOSE);
            var mask = get(0,0,600,125);
            
            background(0);
            fill(255);
            beginShape();
            vertex(40,45);
            bezierVertex(200,45,200,15,300,15);
            bezierVertex(400,15,400,45,560,45);
            vertex(560,115);
            vertex(40,115);
            endShape();
            var mask2 = get(0,0,600,125);
            
            background(224, 192, 162);
            noFill();
            stroke(0,50);
            strokeWeight(10);
            beginShape();
            vertex(42,47);
            bezierVertex(202,47,202,17,302,17);
            bezierVertex(402,17,402,47,562,47);
            vertex(563,118);
            vertex(42,118);
            endShape(CLOSE);
            filter(BLUR,2);
            textFont(createFont("Marcellus Bold"),50);
            fill(189, 59, 87);
            text("Marco's Macaroni",297,76);
            fill(0,70);
            textFont(createFont("Marcellus"),50);
            text("Marco's Macaroni",300,75);
            var img2 = get(0,0,600,125);
            
            if(img2){
                img2.mask(mask2);
            }
            
            background(199,118,92);
            strokeWeight(1);
            var off = 1001;
            for(var i = 0; i <= 600; i ++){
                for(var j = 0; j < 125; j ++){
                    var n = noise((i+off)/50,(j+off)/70).toFixed(2);
                    if((n * 100)%2===0){
                        stroke(0,20);
                        point(i,j);
                    }
                }
            }
            noStroke();
            image(img2,0,0);
            for(var i = 0; i < 200; i ++){
                fill(0,5);
                ellipse(random(0,600),random(0,125),20,20);
            }
            stroke(0,50);
            strokeWeight(1);
            noFill();
            var crack = function(x,y){
                
                pushMatrix();
                translate(x,y);
                var k = 0;
                var l = 0;
                
                beginShape();
                for(var i = 0; i < random(10,35); i ++){
                    vertex(k,l);
                    k += random(-4,5);
                    l += random(-2,5);
                }
                endShape();
                popMatrix();
            };  
            
            randomSeed(6);
            for(var i = 0; i < 600; i += random(5,10)){
                crack(i,random(0,100));
            }
            var img = get(0,0,600,125);
            
            if(img){
                img.mask(mask);
            }
            background(255,0);
            var pipe = function(x,y){
                pushMatrix();
                translate(x,y);
                fill(125, 107, 115);
                noStroke();
                beginShape();
                vertex(0,0);
                for(var i = 0; i < 10; i +=2){
                    vertex(i,random(0,10));
                }
                vertex(10,75);
                vertex(0,75);
                endShape();
                fill(255,50);
                rect(0,0,2,75);
                fill(0,30);
                rect(5,5,5,70);
                popMatrix();
            };
            pipe(30,45);
            pipe(55,40);
            pipe(80,25);
            pipe(310,0);
            pipe(335,5);
            pipe(360,15);
            pipe(385,13);
            pipe(500,30);
            pipe(525,44);
            pipe(550,50);
            image(img,0,0);
            var img = get(0,0,600,125);
            
            background(255,0);
            for(var i = 0, num = 0; i < 525; i += 712/24, num ++){
                fill(153, 70, 87);
                if(num%2 === 0){
                    fill(143, 64, 71);     
                }
            
                quad(i+25,125,i+55,125,map(i+55,0,525,-10,535),150,map(i+25,0,525,-10,535),150);
                rect(map(i+25,0,525,-10,535),150,32,25);
            }
            fill(0,30);
            rect(15,150,555,25);
            var fabric = get(0,0,600,175);
            
            background(0);
            fill(255);
            quad(25,125,560,125,570,150,15,150);
            
            for(var i = 0; i < 525; i += 712/24){
                rect(map(i+24,0,525,-10,535),150,32,25,0,0,20,20);
            }
            fill(0);
            randomSeed(3);
            for(var i = 0; i < 20; i ++){
                crack(random(0,600),random(120,150));
            }
            beginShape();
            vertex(0,180);
            for(var i = 0; i < 600; i += random(5,20)){
                vertex(i,175 + random(-10,5));
            }
            vertex(600,180);
            endShape();
            var mask = get(0,0,600,175);
            
            if(fabric){
                fabric.mask(mask);
            }
            
            noStroke();
            background(240, 233, 226);
            for(var i = 0; i < 1000; i ++){
                var s = random(20,30);
                noStroke();
                fill(0,2);
                ellipse(random(0,600),random(0,300),s,s);
            }
            filter(BLUR,1);
            for(var i = 0; i < 600; i += 7){
                noFill();
                stroke(0,50);
                crack(i,random(0,400));
            }
            for(var i = 0; i < 150; i ++){
                noStroke();
                fill(0,1);
                rect(0,0,600,i);
            }
            var wall = get(0,0,600,400);
            
            background(0);
            fill(255);
            rect(0,0,600,400);
            fill(0);
            rect(45,130,180,211,15);
            rect(600-50-180,130,180,211,15);
            var mask = get(0,0,600,400);
            
            if(wall){
                wall.mask(mask);
            }
            
            background(0);
            fill(255);
            noStroke();
            rect(25,410,535,15);
            rect(25,125,15,300);
            rect(545,125,15,300);
            rect(242.5,250,95,170,100,100,0,0);
            var mask = get(0,125,600,325);
            
            
            background(199,118,92);
            var off = 1010;
            for(var i = 0; i <= 600; i ++){
                for(var j = 0; j < 325; j ++){
                    var n = noise((i+off)/50,(j+off)/70).toFixed(2);
                    if((n * 100)%2===0){
                        stroke(0,20);
                        point(i,j);
                    }
                }
            }
            fill(0,30);
            rect(25,0,15,285);
            rect(545,0,15,285);
            var back = get(0,0,600,325);
            
            if(back){
                back.mask(mask);
            }
            
            background(0);
            fill(255);
            rect(67.5,0,100,200,50,50,0,0);
            var mask2 = get(0,0,200,300);
            
            background(125, 73, 30);
            stroke(102, 50, 24);
            strokeWeight(1);
            for(var i = 0; i < 200; i += 10){
                line(i,0,i,300);
            }
            noFill();
            randomSeed(1);
            for(var i = 0; i < 40; i ++){
                crack(random(0,200),random(0,300));
            }
            var door = get(0,0,200,300);
            if(door){
                door.mask(mask2);
            }
            
            background(0);
            noStroke();
            fill(100);
            rect(0,0,161,159,13);
            rect(355-65,0,161,159,13);
            fill(0);
            
            var broken = function(){
                beginShape();
                vertex(28,29);
                vertex(34,22);
                vertex(35,31);
                vertex(41,23);
                vertex(42,34);
                vertex(52,31);
                vertex(41,43);
                vertex(32,44);
                vertex(32,37);
                vertex(21,39);
                vertex(24,23);
                endShape(CLOSE);
                beginShape();
                vertex(164,107);
                vertex(133,90);
                vertex(144,92);
                vertex(143,87);
                vertex(152,87);
                vertex(146,72);
                vertex(157,74);
                vertex(156,86);
                vertex(166,65);
                endShape(CLOSE);
                beginShape();
                vertex(59,130);
                vertex(50,122);
                vertex(58,108);
                vertex(71,115);
                vertex(61,119);
                vertex(70,122);
                vertex(78,117);
                vertex(80,131);
                vertex(74,130);
                vertex(73,140);
                vertex(65,133);
                vertex(53,140);
                endShape(CLOSE);
                
                beginShape();
                vertex(395,160);
                vertex(403,136);
                vertex(409,143);
                vertex(405,145);
                vertex(410,149);
                vertex(415,146);
                vertex(413,128);
                vertex(428,136);
                vertex(423,125);
                vertex(436,117);
                vertex(435,110);
                vertex(445,113);
                vertex(439,123);
                vertex(444,123);
                vertex(444,135);
                vertex(461,126);
                vertex(466,179);
                vertex(379,178);
                endShape(CLOSE);
                beginShape();
                vertex(337,33);
                vertex(331,42);
                vertex(342,46);
                vertex(337,53);
                vertex(329,48);
                vertex(330,57);
                vertex(322,53);
                vertex(321,46);
                vertex(313,56);
                vertex(325,69);
                vertex(331,61);
                vertex(338,71);
                vertex(347,61);
                vertex(356,65);
                vertex(355,52);
                vertex(347,50);
                vertex(353,43);
                vertex(345,39);
                vertex(346,25);
                vertex(339,40);
                endShape(CLOSE);
                beginShape();
                vertex(407,69);
                vertex(415,52);
                vertex(418,63);
                vertex(425,53);
                vertex(425,72);
                vertex(433,65);
                vertex(428,82);
                vertex(420,75);
                vertex(414,86);
                vertex(410,76);
                vertex(400,71);
                endShape(CLOSE);
            };
            broken();
            
            
            var mask = get(0,0,600,160);
            
            background(255,0);
            fill(187, 222, 240);
            rect(0,0,161,159,15);
            rect(355-65,0,161,159,15);
            noFill();
            stroke(111, 137, 161);
            strokeWeight(2);
            broken();
            noStroke();
            for(var i = 0; i < 250; i ++){
                fill(255,3);
                ellipse(random(0,250),random(0,150),15,15);
            }
            stroke(111, 137, 161);
            noFill();
            strokeWeight(1);
            randomSeed(10);
            for(var i = 0; i < 30; i ++){
                crack(random(0,600),random(0,150));
            }
            
            fill(255);
            stroke(0,10);
            noFill();
            for(var i = 1; i < 10; i ++){
                strokeWeight(i);
                rect(i/2,i/2,160-i,158-i,10);
                rect(i/2+290,i/2,160-i,158-i,10);
                
            }
            var window1 = get(0,0,600,160);
            
            if(window1){
                window1.mask(mask);
            }
            
            background(255,0);
            image(img,0,0);
            image(wall,25,125,535,300);
            image(back,0,125);
            image(door,210,265,135,200);
            image(fabric,0,0);
            image(window1,65,222);
        }
    },
    street1Foreground:{
            w:800,
            h:600,
            d:function(){
                noStroke();
                background(255,0);
                fill(0,2);
                for(var i = 0; i < 50; i += 2){
                    ellipse(25,25,i,i);
                }
                var circ = get(0,0,50,50);
                
                background(0);
                noStroke();
                fill(255);
                quad(0,0,0,20,900,20,900,5);
                fill(0);
                for(var i = 0; i < 900; i += random(10,15)){
                    ellipse(i,23,random(20,25),random(5,15));
                }
                var mask = get(0,0,900,20);
                
                background(107, 85, 110);
                fill(255,30);
                quad(0,0,0,3,900,8,900,5);
                
                
                var crack = function(x,y){
                    stroke(0,50);
                    strokeWeight(1);
                    noFill();
                    pushMatrix();
                    translate(x,y);
                    var k = 0;
                    var l = 0;
                    
                    beginShape();
                    for(var i = 0; i < random(5,15); i ++){
                        vertex(k,l);
                        k += random(-4,5);
                        l += random(-2,5);
                    }
                    endShape();
                    popMatrix();
                };  
                
                fill(0,50);
                for(var i = 100; i < 900; i += 100){
                    rect(i,0,2,20);
                }
                for(var i = 0; i < 900; i += random(20,10)){
                    crack(i,random(-5,10));
                }
                noFill();
                for(var i = 0; i < 900; i += random(50,20)){
                    stroke(random(200,255),random(10,20));
                    strokeWeight(random(5,15));
                    arc(i,10,random(10,15),random(20,30),-90,90);
                }
                var img = get(0,0,900,20);
                
                if(img){
                    img.mask(mask);
                }
                
                noStroke();
                background(255,0);
                fill(87, 59, 49);
                rect(0,410,900,200);
                fill(0,30);
                beginShape();
                for(var i = 0; i <= 850; i += random(50,100)){
                    var yOff = i<720?cos(i/2):1;
                    vertex(i,yOff*50+400+100+random(-20,20));
                }
                vertex(800,600);
                vertex(0,600);
                endShape();
                fill(0,30);
                beginShape();
                for(var i = 0; i <= 850; i += random(50,100)){
                    var yOff = i<720?cos(i/2):1;
                    vertex(i,yOff*50+550+random(-20,20));
                }
                vertex(600,600);
                vertex(0,600);
                endShape();
                fill(0,20);
                for(var i = 0; i < 60; i ++){
                    var y = random(500,600);
                    var s = map(y,500,600,20,40)+random(3,-3);
                    ellipse(random(0,800),y,s,s);
                }
                image(img,0,400);
                
                rock(200,500,1,1);
                rock(100,550,20,0.8);
                rock(320,580,20,0.5);
                rock(450,540,10,0.8);
                rock(600,580,20,1);
                rock(725,500,10,0.65);
                var foreground = get();
                
                background(0);
                fill(255);
                quad(0,400,0,600,900,600,900,405);
                fill(0);
                for(var i = 0; i < 900; i += random(10,15)){
                    ellipse(i,395+i/900*3,random(20,25),random(5,15));
                }
                for(var i = 0; i < 200; i ++){
                
                    image(circ,random(-20,900),random(450+random(0,50+random(0,50)),600));
                    
                    fill(0,i*1.3);
                    rect(0,425+i,900,1);
                }
                var mask = get();
                
                if(foreground){
                    foreground.mask(mask);
                }
                
                background(255,0);
                image(foreground,0,0);
            }
        },
    ruinedCity:{
        w:800,
        h:600,
        d:function(){
            noStroke();
            background(255,0);
            fill(0,2);
            for(var i = 0; i < 50; i += 2){
                ellipse(25,25,i,i);
            }
            var circ = get(0,0,50,50);

            background(0);
            fill(255);
            quad(0,400,0,600,900,600,900,405);
            fill(0);
            
            randomSeed(1);
            
            background(0);
            fill(255);
            noStroke();
            beginShape();
            vertex(0,348);
            vertex(10,344);
            vertex(11,332);
            vertex(13,336);
            vertex(13,324);
            vertex(16,325);
            vertex(19,320);
            vertex(18,326);
            vertex(22,322);
            vertex(27,328);
            vertex(28,335);
            vertex(28,316);
            vertex(32,316);
            vertex(34,312);
            vertex(31,310);
            vertex(33,310);
            vertex(31,305);
            vertex(31,294);
            vertex(44,294);
            vertex(47,299);
            vertex(52,298);
            vertex(50,303);
            vertex(55,303);
            vertex(55,325);
            vertex(52,322);
            vertex(46,327);
            vertex(52,328);
            vertex(51,331);
            vertex(48,335);
            vertex(56,335);
            vertex(56,330);
            vertex(62,331);
            vertex(63,308);
            vertex(59,307);
            vertex(63,299);
            vertex(63,288);
            vertex(67,288);
            vertex(67,296);
            vertex(78,283);
            vertex(85,283);
            vertex(84,287);
            vertex(89,286);
            vertex(94,282);
            vertex(99,285);
            vertex(105,287);
            vertex(117,307);
            vertex(111,307);
            vertex(111,321);
            vertex(116,314);
            vertex(122,319);
            vertex(125,313);
            vertex(131,322);
            vertex(132,319);
            vertex(141,323);
            vertex(129,329);
            vertex(140,330);
            vertex(143,327);
            vertex(143,308);
            vertex(148,311);
            vertex(154,305);
            vertex(148,305);
            vertex(144,301);
            vertex(150,301);
            vertex(146,293);
            vertex(141,292);
            vertex(141,276);
            vertex(145,271);
            vertex(149,275);
            vertex(154,265);
            vertex(175,258);
            vertex(176,282);
            vertex(172,282);
            vertex(172,284);
            vertex(168,295);
            vertex(176,294);
            vertex(175,306);
            vertex(175,315);
            vertex(179,313);
            vertex(179,308);
            vertex(186,308);
            vertex(186,315);
            vertex(190,316);
            vertex(193,326);
            vertex(195,292);
            vertex(203,281);
            vertex(194,286);
            vertex(195,277);
            vertex(195,268);
            vertex(201,271);
            vertex(203,265);
            vertex(212,270);
            vertex(213,254);
            vertex(221,248);
            vertex(224,239);
            vertex(228,246);
            vertex(227,287);
            vertex(222,281);
            vertex(213,277);
            vertex(203,283);
            vertex(212,290);
            vertex(214,283);
            vertex(223,289);
            vertex(215,293);
            vertex(227,298);
            vertex(239,282);
            vertex(248,284);
            vertex(246,295);
            vertex(255,290);
            vertex(257,297);
            vertex(261,295);
            vertex(264,308);
            vertex(262,317);
            vertex(257,315);
            vertex(254,308);
            vertex(246,312);
            vertex(253,313);
            vertex(254,324);
            vertex(262,321);
            vertex(263,332);
            vertex(270,325);
            vertex(272,330);
            vertex(271,269);
            vertex(272,246);
            vertex(276,230);
            vertex(280,263);
            vertex(281,245);
            vertex(287,234);
            vertex(295,244);
            vertex(305,243);
            vertex(302,256);
            vertex(311,255);
            vertex(310,279);
            vertex(300,271);
            vertex(286,278);
            vertex(295,280);
            vertex(302,275);
            vertex(298,286);
            vertex(302,285);
            vertex(305,283);
            vertex(293,328);
            vertex(308,294);
            vertex(308,326);
            vertex(322,208);
            vertex(329,207);
            vertex(330,201);
            vertex(337,201);
            vertex(344,159);
            vertex(347,178);
            vertex(344,178);
            vertex(347,186);
            vertex(345,201);
            vertex(354,201);
            vertex(352,207);
            vertex(356,206);
            vertex(354,215);
            vertex(358,215);
            vertex(360,237);
            vertex(353,229);
            vertex(357,227);
            vertex(352,223);
            vertex(339,224);
            vertex(345,234);
            vertex(343,242);
            vertex(353,240);
            vertex(356,271);
            vertex(356,278);
            vertex(365,275);
            vertex(369,281);
            vertex(379,278);
            vertex(377,297);
            vertex(384,292);
            vertex(383,307);
            vertex(393,299);
            vertex(398,276);
            vertex(395,266);
            vertex(389,270);
            vertex(384,263);
            vertex(394,259);
            vertex(383,253);
            vertex(398,246);
            vertex(405,255);
            vertex(405,243);
            vertex(414,243);
            vertex(417,238);
            vertex(413,233);
            vertex(410,238);
            vertex(409,228);
            vertex(418,227);
            vertex(415,215);
            vertex(405,216);
            vertex(406,195);
            vertex(414,198);
            vertex(414,160);
            vertex(425,153);
            vertex(435,88);
            vertex(433,127);
            vertex(438,140);
            vertex(446,152);
            vertex(441,159);
            vertex(447,170);
            vertex(452,158);
            vertex(455,171);
            vertex(457,188);
            vertex(445,187);
            vertex(447,200);
            vertex(454,194);
            vertex(460,211);
            vertex(465,251);
            vertex(484,247);
            vertex(485,253);
            vertex(492,251);
            vertex(494,258);
            vertex(497,257);
            vertex(495,292);
            vertex(485,278);
            vertex(477,279);
            vertex(477,291);
            vertex(485,287);
            vertex(488,290);
            vertex(481,296);
            vertex(490,302);
            vertex(491,321);
            vertex(506,319);
            vertex(509,250);
            vertex(498,232);
            vertex(505,230);
            vertex(511,217);
            vertex(517,198);
            vertex(530,184);
            vertex(527,192);
            vertex(538,183);
            vertex(538,193);
            vertex(550,192);
            vertex(542,207);
            vertex(545,236);
            vertex(540,259);
            vertex(548,260);
            vertex(549,261);
            vertex(545,271);
            vertex(558,273);
            vertex(555,278);
            vertex(564,296);
            vertex(568,267);
            vertex(569,228);
            vertex(578,235);
            vertex(581,228);
            vertex(590,232);
            vertex(600,226);
            vertex(601,256);
            vertex(597,250);
            vertex(589,254);
            vertex(594,262);
            vertex(596,254);
            vertex(603,272);
            vertex(601,293);
            vertex(603,324);
            vertex(610,306);
            vertex(620,308);
            vertex(630,275);
            vertex(663,275);
            vertex(658,291);
            vertex(651,288);
            vertex(654,301);
            vertex(662,312);
            vertex(657,320);
            vertex(672,321);
            vertex(670,332);
            vertex(687,331);
            vertex(689,302);
            vertex(682,301);
            vertex(694,283);
            vertex(707,284);
            vertex(708,288);
            vertex(713,285);
            vertex(714,290);
            vertex(721,283);
            vertex(733,284);
            vertex(742,300);
            vertex(735,300);
            vertex(734,313);
            vertex(728,307);
            vertex(718,309);
            vertex(721,318);
            vertex(726,311);
            vertex(732,320);
            vertex(753,319);
            vertex(757,299);
            vertex(766,295);
            vertex(762,307);
            vertex(771,298);
            vertex(775,296);
            vertex(779,301);
            vertex(776,303);
            vertex(781,309);
            vertex(788,307);
            vertex(791,316);
            vertex(798,319);
            vertex(800,331);
            vertex(800,600);
            vertex(0,600);
            endShape(CLOSE);
            for(var i = 0; i < 150; i ++){
                fill(0,255-i*2);
                rect(0,400-i,800,1);
            }
            fill(0);
            rect(0,400,800,200);
            fill(0,150);
            rect(0,0,800,600);
            
            for(var i = 0; i < 100; i ++){
                var x = random(0,800);
                var y = random(100,400);
                var s = random(50,100);
                for(var j = 0; j < 3; j ++){
                    image(circ,x,y,s,s);
                }
                
            }
            var mask = get(0,0,800,600);
            
            background(50,0,0,50);
            var ruinedCity = get(0,0,800,600);
            
            if(ruinedCity){
                ruinedCity.mask(mask);
            }
            
            background(255,0);
            image(ruinedCity,0,0);
        }
    },
    bridgeForeground:{
            w:800,
            h:600,
            d:function(){
                //bridge
                smooth();
                var rock = function(x,y,r,s){
                    pushMatrix();
                    translate(x,y);
                    rotate(r);
                    scale(s);
                
                    fill(random(70,90));
                    beginShape();
                    for(var i = 0; i < 360; i += 360/5){
                        var r = random(20,30);
                        vertex(cos(i)*r,sin(i)*r);
                    }
                    endShape(CLOSE);
                    
                    fill(0,30);
                    beginShape();
                    for(var i = 0; i < 360; i += 360/5){
                        var r = random(10,18);
                        vertex(cos(i)*r,sin(i)*r);
                    }
                    endShape(CLOSE);
                    popMatrix();
                    
                    
                };
                var crack = function(x,y){
                    stroke(0,50);
                    strokeWeight(1);
                    noFill();
                    pushMatrix();
                    translate(x,y);
                    var k = 0;
                    var l = 0;
                    
                    beginShape();
                    for(var i = 0; i < random(5,15); i ++){
                        vertex(k,l);
                        k += random(-4,5);
                        l += random(-2,5);
                    }
                    endShape();
                    popMatrix();
                };  
                                
                
                
                noStroke();
                background(255,0);
                fill(0,2);
                for(var i = 0; i < 50; i += 2){
                    ellipse(25,25,i,i);
                }
                var circ = get(0,0,50,50);
                background(0);
                fill(255);
                noStroke();
                rect(0,350,800,50);
                
                background(0);
                noStroke();
                fill(255);
                quad(0,0,0,20,900,20,900,5);
                fill(0);
                randomSeed(1);
                for(var i = 0; i < 900; i += random(10,15)){
                    ellipse(i,23,random(20,25),random(5,15));
                }
                var mask = get(0,0,900,20);
                
                background(107, 85, 110);
                fill(255,30);
                quad(0,0,0,3,900,8,900,5);
                
                fill(0,50);
                for(var i = 100; i < 900; i += 100){
                    rect(i,0,2,20);
                }
                for(var i = 0; i < 900; i += random(20,10)){
                    crack(i,random(-5,10));
                }
                noFill();
                for(var i = 0; i < 900; i += random(50,20)){
                    stroke(random(200,255),random(10,20));
                    strokeWeight(random(5,15));
                    arc(i,10,random(10,15),random(20,30),-90,90);
                }
                var img = get(0,0,900,20);
                var img2 = get(500,0,100,20);
                
                if(img){
                    img.mask(mask);
                }
                
                
                noStroke();
                background(255,0);
                fill(87, 59, 49);
                rect(0,416,900,200);
                fill(0,30);
                beginShape();
                for(var i = 0; i <= 850; i += random(50,100)){
                    var yOff = i<800?sin(i/3.2):1;
                    vertex(i,yOff*50+400+100+random(-20,20));
                }
                vertex(800,600);
                vertex(0,600);
                endShape();
                fill(0,30);
                beginShape();
                for(var i = 0; i <= 850; i += random(50,100)){
                    var yOff = i<800?sin(i/3.2):1;
                    vertex(i,yOff*50+550+random(-20,20));
                }
                vertex(800,600);
                vertex(0,600);
                endShape();
                fill(0,20);
                for(var i = 0; i < 60; i ++){
                    var y = random(500,600);
                    var s = map(y,500,600,20,40)+random(3,-3);
                    ellipse(random(0,800),y,s,s);
                }
                
                
                rock(100,550,20,0.8);
                rock(670,580,20,1);
                rock(725,500,10,0.65);
                image(img,0,400);
                var foreground = get();
                
                background(0);
                fill(255);
                quad(0,400,0,600,900,600,900,405);
                fill(0);
                beginShape();
                vertex(0,350);
                for(var i = 0; i < 200; i += random(10,15)){
                    vertex(i,map(i,0,200,350,600) + random(-5,5));
                }
                vertex(200,600);
                vertex(600,600);
                for(var i = 0; i < 200; i += random(10,15)){
                    vertex(600 +i,map(i,0,200,600,350) + random(-5,5));
                }
                endShape();
                fill(255);
                
                rect(0,401,300,19);
                rect(675,404,150,19);
                fill(0);
                beginShape();
                vertex(675,400);
                vertex(680,405);
                vertex(683,410);
                vertex(678,412);
                vertex(690,420);
                vertex(675,420);
                endShape();
                randomSeed(1);
                fill(255);
                rect(721,423,50,50);
                for(var i = 0; i < 719; i += random(10,15)){
                    if(i > 67){
                        fill(0);
                    }
                    ellipse(i,423,random(20,25),random(5,15));
                }
                for(var i = 0; i < 900; i += random(10,15)){
                    ellipse(i,395+i/900*3,random(20,25),random(5,15));
                }
                
                strokeWeight(1);
                for(var i = 0; i < 140; i ++){
                    stroke(0,(100-i/1.4)*1.3);
                    line(0,600-i,i,600);
                    line(800,600-i,800-i,600);
                }
                for(var i = 0; i < 10; i ++){
                    image(circ,random(0,50),random(550,600));
                    image(circ,random(750,800),random(550,600));
                }
                var mask = get();
                if(foreground){
                    foreground.mask(mask);
                }
                
                background(0);
                noStroke();
                fill(255);
                rect(287,400,25,200);
                rect(487,400,25,200);
                quad(287, 400, 312, 400, 303, 150,297, 150);
                quad(487, 400, 512, 400, 503, 150, 497, 150);
                fill(0);
                beginShape();
                vertex(487, 200);
                vertex(495, 200);
                vertex(497, 205);
                vertex(499, 203);
                vertex(498, 210);
                vertex(501, 208);
                vertex(503, 225);
                vertex(505, 225);
                vertex(510, 225); 
                vertex(510, 150);
                vertex(480, 150);
                endShape();
                var mask = get(287, 150, 225, 450);
                
                background(79, 70, 79);
                noFill();
                stroke(0,30);
                for(var i = 0; i < 30; i ++){
                    crack(random(0,20),random(0,450));
                    crack(random(200,220),random(0,450));
                }
                noStroke();
                for(var i = 0; i < 10; i ++){
                    fill(255,i*5);
                    rect(15+i,0,1, 450);
                    rect(215+i,0,1, 450);
                    fill(0,i*5);
                    rect(10-i,0,1, 450);
                    rect(210-i,0,1,450);
                }
                
                var pillars = get(0,0,225,450);
                if(pillars){
                    pillars.mask(mask);
                }
                image(img2,0,0);
                background(0);
                fill(255);
                noStroke();
                rect(0,0,100,20);
                fill(0);
                beginShape();
                vertex(100,0);
                vertex(92,5);
                vertex(95,7);
                vertex(85,12);
                vertex(90,13);
                vertex(80,20);
                vertex(100,20);
                endShape();
                fill(0);
                for(var i = 0; i < 900; i += random(10,15)){
                    ellipse(i,23,random(20,25),random(5,15));
                }
                for(var i = 0; i < 900; i += random(20,25)){
                    ellipse(i,-4,random(20,25),random(5,9));
                }
                var mask = get(0,0,100,20);
                
                if(img2){
                    img2.mask(mask);
                }
                
                background(255,0);
                stroke(79, 70, 79);
                strokeWeight(3);
                noFill();
                bezier(300, 150, 229, 261, 146, 324, 0, 400);
                bezier(300,150,370,391,400,355,403,434);
                strokeWeight(1);
                for(var i = 2; i < 20; i ++){
                    var t = i / 20;
                    var x = bezierPoint(300, 229, 146, 0, t);
                    var y = bezierPoint(150, 261, 324, 400, t);
                    line(x,y, x, 400);
                
                }
                for(var i = 0; i < 10; i ++){
                    var t = i / 10;
                    var x = bezierPoint(300,370,400,403,t);
                    var y = bezierPoint(150,391,355,434, t);
                    
                    var x2 = map(i,0,20,300,489);
                    var y2 = map(i,0,20,400,509);
                    
                    line(x,y,x2,y2);
                }
                image(foreground,0,0);
                pushMatrix();
                translate(300,400);
                rotate(30);
                image(img2,0,0);
                popMatrix();
                
                image(pillars,287,150);


            }
        },
    sewerBackground:{
        w:800,
        h:600,
        d:function(){
            noStroke();
            var c1 = color(23, 22, 20);
            var c2 = color(56, 53, 53);
            for(var i = 0; i < 180; i += 2){
                fill(lerpColor(c2,c1,i/180));
                rect(320,120+i,160,2);
                
            }
            var dark = get(320,120,160,160);
            background(0);
            fill(255);
            ellipse(80,80,160,160);
            var mask = get(0,0,160,160);
            
            if(dark){
                dark.mask(mask);
            }
            
            background(0);
            var brick = function(x,y,w,h){
                pushMatrix();
                translate(x,y);
                beginShape();
                for(var i = 0; i < w; i += w/5){
                    vertex(i,random(-2,2));
                }  
                for(var i = 0; i < h; i += h/5){
                    vertex(w + random(-2,2),i);
                }
                for(var i = 0; i < w; i += w/5){
                    vertex(w - i,random(-2,2) + h);
                }  
                for(var i = 0; i < h; i += h/5){
                    vertex(random(-2,2),h - i);
                }
                endShape(CLOSE);
                popMatrix();
            };
            fill(255);
            noStroke();
            for(var i = 0; i <= 800; i += 40){
                for(var j = 0; j < 400; j += 40){
                    brick(i,j,37,17);
                    brick(i-20,j+20,37,17);
                }
            }
            var mask = get(0,0,800,400);
            
            var c2 = color(128, 118, 114);
            var c1 = color(46, 43, 40);
            background(c1);
            for(var i = 400; i > 0; i -= 5){
                fill(lerpColor(c1,c2,i/400));
                rect(0,0,800,i);
            }
            for(var i = 0; i < 1000; i ++){
                fill(0,5);
                ellipse(random(0,800),random(0,600),50,50);
            }
            var img = get(0,0,800,400);
            if(img){
                img.mask(mask);
            }
            
            
            background(255,0);
            noStroke();
            background(92, 85, 81);
            for(var i = 0; i < 200; i ++){
                fill(255,2);
                ellipse(random(0,800),random(0,400),100,100);
                fill(0,3);
                ellipse(random(0,800),random(0,400),100,100);
            }
            filter(BLUR,3);
            for(var i = 0; i < 400; i ++){
                if(i < 200){
                    fill(0,cos(map(i,0,400,0,180))*140);
                }
                else{
                    fill(128, 118, 114,cos(map(i,0,400,180,360))*70);
                }
                rect(0,i,800,1);
            }
            
            image(img,0,0);
            fill(66, 62, 58,150);
            beginShape();
            vertex(0,0);
            vertex(0,150);
            for(var i = 0; i < 800; i += random(30,50)){
                vertex(i,random(140,160));
            }
            vertex(800,150);
            vertex(800,0);
            endShape();
            fill(46, 43, 40,100);
            beginShape();
            vertex(0,0);
            vertex(0,50);
            for(var i = 0; i < 800; i += random(30,50)){
                vertex(i,random(40,60));
            }
            vertex(800,50);
            vertex(800,0);
            endShape();
            fill(82, 77, 73,100);
            beginShape();
            
            vertex(0,400);
            vertex(0,350);
            for(var i = 0; i < 800; i += random(30,50)){
                vertex(i,random(340,360));
            }
            vertex(800,350);
            vertex(800,400);
            endShape();
            pushMatrix();
            translate(400,300);
            scale(0.8);
            translate(-400,-325);
            fill(0,30);
            ellipse(400,210,200,200);
            fill(71, 67, 63);
            ellipse(400,200,200,200);
            noFill();
            stroke(255,15);
            strokeWeight(5);
            arcs(400,200,167,167,0,180);
            //arcs(400,200,195,195,180,360);
            stroke(0,15);
            arcs(400,200,167,167,180,360);
            arcs(400,200,195,195,0,180);
            noStroke();
            image(dark,320,120);
            popMatrix();
        }
    },
    sewerForeground:{
        w:800,
        h:600,
        d:function(){
            background(0);
            noStroke();
            fill(255);
            quad(0,0,0,20,900,20,900,5);
            fill(0);
            for(var i = 0; i < 900; i += random(10,15)){
                ellipse(i,23,random(20,25),random(5,15));
            }
            var mask = get(0,0,900,20);
            
            background(99, 94, 90);
            fill(255,30);
            quad(0,0,0,3,900,8,900,5);
            
            fill(0,50);
            for(var i = 100; i < 900; i += 100){
                rect(i,0,2,20);
            }
            for(var i = 0; i < 900; i += random(20,10)){
                crack(i,random(-5,10));
            }
            noFill();
            for(var i = 0; i < 900; i += random(50,20)){
                stroke(random(200,255),random(10,20));
                strokeWeight(random(5,15));
                arc(i,10,random(10,15),random(20,30),-90,90);
            }
            var img = get(0,0,900,20);
            
            if(img){
                img.mask(mask);
            }
            
            noStroke();
            background(255,0);
            fill(87, 59, 49);
            rect(0,410,900,200);
            fill(0,30);
            beginShape();
            for(var i = 0; i <= 850; i += random(50,100)){
                var yOff = i<720?cos(i/2):1;
                vertex(i,yOff*50+400+100+random(-20,20));
            }
            vertex(800,600);
            vertex(0,600);
            endShape();
            fill(0,30);
            beginShape();
            for(var i = 0; i <= 850; i += random(50,100)){
                var yOff = i<720?cos(i/2):1;
                vertex(i,yOff*50+550+random(-20,20));
            }
            vertex(600,600);
            vertex(0,600);
            endShape();
            fill(0,20);
            for(var i = 0; i < 60; i ++){
                var y = random(500,600);
                var s = map(y,500,600,20,40)+random(3,-3);
                ellipse(random(0,800),y,s,s);
            }
            image(img,0,400);
            
            rock(200,500,1,1);
            rock(100,550,20,0.8);
            rock(320,580,20,0.5);
            rock(450,540,10,0.8);
            rock(600,580,20,1);
            rock(725,500,10,0.65);
            
            var foreground = get();
            
            background(0);
            fill(255);
            quad(0,400,0,600,900,600,900,405);
            fill(0);
            for(var i = 0; i < 900; i += random(10,15)){
                ellipse(i,395+i/900*3,random(20,25),random(5,15));
            }
            
            var mask = get();
            
            if(foreground){
                foreground.mask(mask);
            }
            
            background(255,0);
            image(foreground,0,0);
        }
    },
    sludge:{
        w:800,
        h:100,
        d:function(){
            background(0);
            fill(75);
            stroke(200);
            strokeWeight(1);
            beginShape();
            vertex(0,25);
            randomSeed(1);
            for(var i = 0; i < 800; i += 10){
                vertex(i,25 + cos(i*4)*3 + random(-2,2));
            }
            vertex(810,25);
            vertex(810,100);
            vertex(0,100);
            endShape();
            noStroke();
            for(var i = 0; i < 200; i ++){
                fill(255,2);
                ellipse(random(0,800),random(25,100),25,25);
            }
            var mask = get(0,0,800,100);
            
            background(66, 55, 38);
            for(var i = 0; i < 100; i ++){
                fill(63, 87, 59,50);
                ellipse(random(25,775),random(0,120),50,50);
                fill(20, 61, 40,50);
                ellipse(random(25,775),random(0,120),50,50);
            }
            filter(BLUR,4);
            
            noFill();
            //stroke(20, 61, 40);
            strokeWeight(4);
            randomSeed(1);
            beginShape();
            for(var i = 0; i < 800; i += 10){
                vertex(i,25 + cos(i*4)*3 + random(-2,2));
            }
            vertex(800,25);
            endShape();
            
            
            var sludge = get(0,0,800,100);
            
            if(sludge){
                sludge.mask(mask);
            }  
            
            background(255,0);
            image(sludge,0,0);
        },
    }, 
    stairsBricks:{
        w:800,
        h:600,
        d:function(){
            noStroke();
            background(0);
            var brick = function(x,y,w,h){
                pushMatrix();
                translate(x,y);
                beginShape();
                for(var i = 0; i < w; i += w/5){
                    vertex(i,random(-2,2));
                }  
                for(var i = 0; i < h; i += h/5){
                    vertex(w + random(-2,2),i);
                }
                for(var i = 0; i < w; i += w/5){
                    vertex(w - i,random(-2,2) + h);
                }  
                for(var i = 0; i < h; i += h/5){
                    vertex(random(-2,2),h - i);
                }
                endShape(CLOSE);
                popMatrix();
            };
            fill(255);
            noStroke();
            for(var i = 0; i <= 800; i += 40){
                for(var j = 0; j < 600; j += 40){
                    brick(i,j,37,17);
                    brick(i-20,j+20,37,17);
                }
            }
            var mask = get(0,0,800,600);
            
            var c1 = color(24, 26, 28);
            var c2 = color(94, 96, 97);
            background(c1);
            for(var i = 600; i > 0; i -= 5){
                fill(lerpColor(c1,c2,i/900));
                rect(0,0,800,i);
            }
            for(var i = 0; i < 1000; i ++){
                fill(0,5);
                ellipse(random(0,800),random(0,600),50,50);
            }
            var img = get(0,0,800,600);
            if(img){
                img.mask(mask);
            }
            
            background(255,0);
            image(img,0,0);
        }
    },
    stairs:{
        w:800,
        h:600,
        d:function(){
            noStroke();
            background(0);
            fill(255);
            beginShape();
            vertex(0,250);
            for(var i = 0; i < 300; i += 25){
                vertex(i*1.5+25,250+i);
                vertex(i*1.5+62.5,250+i);
            }
            vertex(800,525);
            vertex(800,600);
            vertex(0,600);
            endShape();
            var mask = get(0,0,800,600);
            
            background(52, 52, 59);
            fill(255,5);
            for(var i = 0; i < 300; i += 25){
                rect(i*1.5+12.5,250+i,70,25);
            }
            rect(0,250,12.5,25);
            rect(475,525,400,25);
            fill(0,20);
            beginShape();
            vertex(0,300);
            vertex(425,575);
            vertex(800,575);
            vertex(800,600);
            vertex(0,600);
            endShape();
            filter(BLUR,4);
            var stairs = get(0,0,800,600);
            
            if(stairs){
                stairs.mask(mask);
            }
            
            background(255,0);
            image(stairs,0,0);
        }
    },
    stairsBackground:{
        w:800,
        h:600,
        d:function(){
            noStroke();
            var c1 = color(24, 26, 28);
            var c2 = color(94, 96, 97);
            for(var i = 600; i > 0; i -= 5){
                fill(lerpColor(c1,c2,i/900));
                rect(0,0,800,i);
            }
        }
    },
    stairsShadow:{
        w:800,
        h:600,
        d:function(){
            noStroke();
            background(255,0);
            fill(0,70);
            beginShape();
            vertex(0,250);
            for(var i = 0; i < 300; i += 25){
                vertex(i*1.5+25,250+i);
                vertex(i*1.5+62.5,250+i);
            }
            vertex(475,525);
            vertex(475,600);
            vertex(0,600);
            endShape();
            filter(BLUR,10);
            
        }
    },
    pipe:{
        w:125,
        h:300,
        d:function(){
            noStroke();
            background(255,0);
            fill(50);
            rect(0,0,25,300,5);
            rect(25,10,100,280);
            for(var i = 0; i < 300; i ++){
                if(i < 150){
                    fill(200,cos(map(i,0,300,0,180))*50);
                }
                else{
                    fill(0,cos(map(i,0,300,180,360))*50);
                }
                rect(0,i,25,1);
            }
            for(var i = 12.5; i < 300; i += 25){
                if(i < 150){
                    fill(0,cos(map(i,0,300,0,180))*20);
                }
                else{
                    fill(200,cos(map(i,0,300,180,360))*20);
                }
                ellipse(12.5,i,10,10);
            }
            fill(65);
            ellipse(12.5,87.5,10,10);
            
            for(var i = 0; i < 280; i ++){
                if(i < 150){
                    fill(200,cos(map(i,0,280,0,180))*50);
                }
                else{
                    fill(0,cos(map(i,0,280,180,360))*50);
                }
                rect(25,i+10,100,1);
            }
            fill(0,40);
            rect(25,10,100,280);
        }
    },
    
};

var new_ = (function() {
    /*
        Replace the new function because KAs new function sucks
        @author KWC
        @example of usage
        
        new Object(param1, param2)
        vs
        new_.call(Object, param1, param2)
        
    */
    var obj = Object.create(this.prototype);
    this.apply(obj, arguments);
    return obj;
});

var Particle = (function(){
    
    /* 
        A leaf function 
        @function
        @params {number} x - x value,
        @params {number} y - y position
        @params {number} s - scale
        @params {number} r - rotation
    */
    function leaf(x,y,s,r){
        pushMatrix();
        translate(x,y);
        scale(s || random(0.2,0.25));
        
        beginShape();
        vertex(0,1);
        bezierVertex(15,1,27,5,30,31);
        bezierVertex(5,27,-1,22,0,1);
        endShape();
        
        popMatrix();
    } 
    
    /*
        Create a basic particle function
        @constructor
        @params {object} config - configuration
        @property {number} config.x - x position in pixels
        @property {number} config.y - y poisition in pixels
        @property {number} config.s - size (width and height) of particle
        @property {number} config.clr - color(r,g,b)
        @property {number} config.xv - x velocity in pixels for frame
        @property {number} config.yb - y velocity in pixels per frame
        @property {number} config.rotateSpeed - in degrees per frame
        @property {number} config.fadeSpeed - how quickly it fades away
        @property {number} config.fade - starting opacity
        @property {string} config.shape - "rect", "circle", "leaf", or "ellipse"
        @property {boolean} config.grav - should gravity impact the particle
    */
	var _Particle = function(config){
	    
	    //properties mostly defined above ^^^
	    this.x = config.x;
	    this.y = config.y;
	    
	    this.s = config.s;
	    
	    this.clr = config.clr;
	    
	    this.xv = config.xv;
	    this.yv = config.yv;
	    
	    this.r = random(0,360);
	    this.rotateSpeed = config.rotateSpeed;
	  
	    
	    this.fadeSpeed = config.fadeSpeed || 5;
	    this.fade = config.fade || 255;
	    
	    this.splicing = false;
	    
	    this.shape = config.shape || 'rect';
	    
	    this.grav = config.grav || false;
	};
	
	/* Render the particle*/
	_Particle.prototype.display = function(){
	   noStroke();
	    
        pushMatrix();   
        
        //transformations
        translate(this.x,this.y);
        rotate(this.r);
        
        //color
        fill(this.clr,this.fade);
        
        //pretty intuitive. Draw the correct shape
        switch(this.shape){
            case 'rect':
                rectMode(CENTER);
                rect(0,0,this.s,this.s);
                rectMode(CORNER);
            break;
            case 'circle':
            case 'ellipse':
                ellipse(0,0,this.s,this.s);    
            break;
            case 'leaf':
                leaf(0,0,this.s/30,0);
            break;
        }
        popMatrix();
        
        
	};
	
	/* Update the x and y positions, rotation*/
	_Particle.prototype.move = function(){
	    
	    //update x and y
	    this.x += this.xv;
	    this.y += this.yv;
	    
	    //update rotation
	    this.r += this.rotateSpeed;
	    
	    //gravity logic
	    if(this.grav){
	        this.yv += 0.1;
	    }
	    
	    //fade out the particle
	    this.fade -= this.fadeSpeed;
	    //this.speed -= 0.05;
	};
	return _Particle;
})();

var Camera = (function(){
    
    /*
        A camera function
        @constructor
    */
    var cam = function(){
        this.x = 0;
        this.y = 0;
        this.lerpSpeed = 0.05;
        this.scale = 1;
        this.s = 1/6*9;
    };
    
    /* 
        literally just push and pop matrix lol. Where to start and stop the camera. Everything outside the two doesn't move with the player
    */
    
    cam.prototype.startLink = function(){
        pushMatrix();
    };
    cam.prototype.endLink = function(){
        popMatrix();
    };
    
    /* 
        @param {object} obj - The object to follow. Usually the Player. needs to have an x and y position.
    */
    cam.prototype.follow = function(obj){
        
        this.scl = this.scale * this.s;
        
        //lerp the object to the center of the screen
        this.x = lerp(this.x,width/2 - (obj.x + obj.w/2) * this.scl,this.lerpSpeed);
        this.y = lerp(this.y,height/2 - (obj.y + obj.h/2) * this.scl,this.lerpSpeed);
        
        //run the constrain method
        this.constrain();
        
        //transformations
        translate(~~this.x,~~this.y);
        scale(this.scl);
        
    };
    
    // update the scale. zoom in and out
    cam.prototype.setScale = function(scl){
        
        this.scale = lerp(this.scl,scl,this.lerpSpeed);
    };
    
    //shake the camera a bit
    cam.prototype.shake = function(){
        
        this.x += random(-2,2);
        this.y += random(-2,2);
    };
    
    //Constrain the camera so we only see stuff we're supposed to.
    cam.prototype.constrain = function(){
        this.x = constrain(this.x,-200*this.s,0);
        this.y = constrain(this.y,-200,0);
            
    };
    
    //return a new instance of the camera
    return (new_.call(cam));
})();

var World = (function(){
    /*
        A function that animates an image, slanting it back and forth. 
        To be used like the normal `image` function
        
        @function
        @params {object} img - a PImage to animate
        @params {number} x 
        @params {number} y
        @params {number} w
        @params {number} h
        
    */
    function slantImage(img,x,y,w,h){
        // set default width and heights
        var W = img.width || w;
        var H = img.height || h;
        
        //make it work with varying amounts of parameters
        var am = 10;
        if(arguments.length === 4){
            am = w;
            W = img.width;
        }
        if(arguments.length === 5){
            W = w;
            H = h;
        }
        
        //How much it is being slanted at any given point
        var r = cos(x - frameCount+W/2)*am;
        
        //Transform and render the image
        pushMatrix();
        translate(x + W/2,y+H);
        scale(1.3,1);
        rotate(r);
        scale(1/1.3,1);
        rotate(-r);
        translate(-W/2,-H);
        fill(255,0,0);
        image(img,0,0,W,H);
        popMatrix();
    }
    
    /*
        So the following that is returned is an array of objects
        each corresponding to a a level.
        
        @example
        {
            backdrop:function(){
                //everything that is rendered in the far background
            },
            underWorld:function(){
                //images drawn underneath the player, but are directly behind it
            },
            overWorld:function(){
                //same as `underWorld, but drawn over the player
            },
            collision:{
                // an image with data on what the player will collide with.
                // color(255,0)       - no collision
                // color(255,255,255) - full collision
                // color(255,0,0)     - platform (bottom only) collision
            },
            flowers:[
                // flower objects to render
                new_.call(Flower, x, y, clr),
            ],
            torches:[
                // torch objects to render
                new_.call(Torch, {x: x, y: y});
            ],
            interactions:[
                //doors to other levels mostly
                {
                    //To turn this interaction on and off
                    boolean:{boolean},
                    
                    //where the mouse needs to collide
                    hitbox:[x, y, w, h],
                    
                    onClick:function(){
                        //what happens when you click on it
                    }
                }
            ]
        },
    */
    return([
        
        {
            backdrop:function(){
                image(imgs.apocalypseBackdrop,0,0);
                image(imgs.ruinedCity,0,0,900,600);
            },
            underWorld:function(){
                image(imgs.streetSign,100,250,60,180);
                image(imgs.streetLampBroken,175,210,60,195);
                image(imgs.apocalypseShop1,300,96,500,366);
                image(imgs.street1Foreground,0,0);
                
            },
            overWorld:function(){
                
            },
            collision:function(){
                noStroke();
                background(255,0);
                fill(255);
                rect(0,405,900,200);
            },
            flowers:[],
            torches:[],
            interactions:[
                
            ],
        },
        {
            backdrop:function(){
                image(imgs.apocalypseBackdrop,0,0);
                image(imgs.ruinedCity,0,0,900,600);
            },
            underWorld:function(){
                image(imgs.streetSign,100,250,60,180);
                image(imgs.streetLamp,175,210,60,195);
                image(imgs.apocalypseShop2,300,97,500,310);
                image(imgs.street1Foreground,0,0);
                
            },
            overWorld:function(){
                
            },
            collision:function(){
                noStroke();
                background(255,0);
                fill(255);
                rect(0,405,900,200);
            },
            flowers:[],
            torches:[],
            interactions:[
                
            ],
        },
        {
            scale:1/0.6,
            backdrop:function(){
                image(imgs.apocalypseBackdrop,0,0);
                image(imgs.ruinedCity,0,0,900,600);
            },
            underWorld:function(){
                pushMatrix();
                scale(0.6);
                image(imgs.stairsBackground,0,0);
                image(imgs.stairsBricks,0,0);
                image(imgs.stairsShadow,10,0);
                image(imgs.stairs,0,0);
                popMatrix();
            },
            overWorld:function(){
                pushMatrix();
                scale(0.6);
                image(imgs.sludge,-((frameCount*2)%800),490);
                image(imgs.sludge,800-((frameCount*2)%800),490);
                image(imgs.sludge,-((frameCount/2)%800),480);
                image(imgs.sludge,800-((frameCount/2)%800),480);
                image(imgs.pipe,675,325);
                popMatrix();
            },
            collision:function(){
                pushMatrix();
                scale(0.6);
                noStroke();
                background(255,0);
                fill(255);
                beginShape();
                vertex(0,250);
                for(var i = 0; i < 300; i += 25){
                    vertex(i*1.5+25,250+i);
                    vertex(i*1.5+62.5,250+i);
                }
                vertex(800,525);
                vertex(800,600);
                vertex(0,600);
                endShape();
                popMatrix();
            },
            flowers:[],
            torches:[],
            interactions:[
                
            ],
        },
        {
            scale:1/0.6,
            backdrop:function(){
                
            },
            underWorld:function(){
                
                pushMatrix();
                scale(0.6);
                translate(0,-30);
                image(imgs.sewerBackground,0,200);
                fill(73, 87, 59,100);
                noStroke();
                beginShape();
                for(var i = 0; i < 180; i += 30){
                    vertex(430 + sin(frameCount*5+i*159)*10 + (200-i)/4,600-i);
                }
                vertex(400+ cos(frameCount*6)*5,460 );
                
                for(var i = 0; i < 180; i += 30){
                    vertex(350 + sin(-frameCount*6.5+i*159)*10,440+i);
                }
                endShape();
                popMatrix();
                
            },
            overWorld:function(){
                pushMatrix();
                scale(0.6);
                image(imgs.sludge,-((frameCount*2)%800),490);
                image(imgs.sludge,800-((frameCount*2)%800),490);
                image(imgs.sludge,-((frameCount/2)%800),480);
                image(imgs.sludge,800-((frameCount/2)%800),480);
                image(imgs.sewerForeground,0,130);
                pushMatrix();
                translate(400,300);
                rotate(180);
                translate(-400,-300);
                image(imgs.sewerForeground,0,-60,800,610);
                popMatrix();
                popMatrix();
            },
            collision:function(){
                pushMatrix();
                scale(0.6);
                noStroke();
                background(255,0);
                fill(255);
                rect(0,520,900,200);
                rect(0,240,900,10);
                popMatrix();
            },
            flowers:[],
            torches:[],
            interactions:[
                
            ],
        },
        {
            backdrop:function(){
                image(imgs.apocalypseBackdrop,0,0);
                image(imgs.ruinedCity,0,0,900,600);
            },
            underWorld:function(){
                
                
            },
            overWorld:function(){
                image(imgs.bridgeForeground,0,0);
            },
            collision:function(){
                noStroke();
                background(255,0);
                fill(255);
                rect(0,405,300,200);
                triangle(300,405,300,450,400,460);
                rect(400,0,20,600);
            },
            flowers:[],
            torches:[],
            interactions:[
                
            ],
        },
        
    ]);
})();

var Rig = (function(){
    
    /*
        Draw an outline of the character rig
        @params [number] x  - x position in pixels
        @params [number] y  - y position "  " 
        @params [number] sx - scale x
        @params [number] sy - scale y
    */
    var outline = function(x,y,sx,sy){
        pushMatrix();
        translate(x,y);
        translate(15,0);
        scale(sx,sy);
        translate(-15,0);
        beginShape();
        vertex(9,4);
        vertex(16,2);
        vertex(25,6);
        vertex(26,15);
        vertex(28,17);
        vertex(25,20);
        vertex(22,27);
        vertex(27,36);
        vertex(28,45);
        vertex(22,60);
        vertex(20,62);
        vertex(11,62);
        vertex(9,59);
        vertex(5,38);
        vertex(8,30);
        vertex(12,29);
        vertex(7,13);
        endShape();
        popMatrix();
    
    };
    /*
    My experiments documenting the code
        
        Generic person function
        @constructor
        @param {object} config
        @property {number} config.x - the x position in pixels
        @property {number} config.y - the y position in pixels
        @property {number} config.w - width of the character, in pixels.
        @property {number} config.h - height of the character, in pixels.
        @property {object} config.imgs - object of images
        @property {string} config.imgs.head - a PImage of the head
        @property {string} config.imgs.chest - a PImage of the chest
        @property {string} config.imgs.dress - a PImage, optional
        @property {string} config.imgs.upperArm - a PImage
        @property {string} config.imgs.lowerArm - a PImage
        @property {string} config.imgs.upperLeg - a Pimage
        @property {string} config.imgs.lowerLeg - a PImage
                
                
    */
    var _CharacterRig = function(config){
        // x and y positions
        this.x = config.x;
        this.y = config.y;
        
        //move the character up and down (for crouching)
        this.offsetY = 0;
        
        //the width and height
        this.w = config.w || 30*1.1;
        this.h = config.h || 90 * 1.1;
        
        //velocity and acceleration
        this.xv = 0;
        this.yv = 0;
        this.acc = 0.2;
        
        this.maxv = 3;
        
        /*
            facing, x scales the player from between -1 and 1. 
            Values less than one, the player faces left.
        */
        this.facing = 1;
        
        /* Used for the run cycle */
        this.time = 0;
        
        /* Scale*/
        this.scale = 1;
        
        /*
        Most images either have a 2 - 1 or 1 - 1 aspect ratio.
        */
        
        this.imgs = config.imgs;
        
        this.head = this.imgs.head;
        this.chest = this.imgs.chest;
        this.dress = this.imgs.dress || undefined;
        this.upperArm = this.imgs.upperArm;
        this.lowerArm = this.imgs.lowerArm;
        this.shoulder = this.imgs.shoulder;
        this.upperLeg = this.imgs.upperLeg;
        this.lowerLeg = this.imgs.lowerLeg;
        
        /* The rotations of different body parts, used for rigging*/
        this.r = {
            neck:0,
            hips:1,
            front:{
                shoulder:0,
                elbow:0,
                thigh:0,
                calf:0,
            },
            back:{
                shoulder:0,
                elbow:0,
                thigh:0,
                calf:0,
            },
        };
        
        /* 
            Shooting bullets. Once power  > 80, it canShoot. 
            Once the mouse is released, it hasShot
        */
        this.power = 0; 
        this.canShoot = true;
        this.hasShot = false;
        
        /* used for stabbing */
        this.hasSword = !true;
        this.stabbing = false;
        this.stabState = 0;
        
        /* Boolean used for crouching*/
        this.shielding = false;
        
        /* The stats */
        this.energy = 0;
        this.health = 0;
        this.shield = 0;
        
        this.statsOpac = 0;
        
        
        /* lerp the stats to these values */
        this.toHealth = 200;
        this.toShield = 200;
        this.toEnergy = 200;
        
        //If stunned
        this.stunned = false;
        this.stunnedScl = 0;
        this.stunnedY = this.h;
        
        this.stabbed = false;
        this.stabbedTime = 0;
        
        this.dead = false;
        
        //a point at the tip fo the sword
        this.blade = {
            x:0,
            y:0,
        };
    };
    
    /* Render the character */
    _CharacterRig.prototype.display = function(){
        pushMatrix();
        translate(this.x,this.y + this.offsetY);
        translate(this.w/2,0);
        scale(this.w/30*this.facing * this.scale,this.h/90 * this.scale);
        translate(-this.w/2,0);
        
        this.scale = lerp(this.scale,1,0.05);
        
        
        
        noFill();
        
        if(this.facing > 0 && this.hasSword && !this.shielding){
            image(imgs.shieldInterior,0,30,30,45);
        }
        
        pushMatrix();
        translate(15,60);
        rotate(this.r.hips);
        translate(-15,-60);
        
        
        //Stunned
        pushMatrix();
        translate(this.w/2,this.h/2);
        scale(this.stunnedScl);
        translate(-this.w/2,-this.h/2);
        //image(imgs.shockedOutline,-12,-13,60,80);
        popMatrix();
    
        
        /* back arm*/
        pushMatrix();
        translate(15,30);
        rotate(this.r.back.shoulder);
        translate(-15,-30);
        image(imgs[this.upperArm],10,25,10,20);
        
        translate(15,45);
        rotate(this.r.back.elbow);
        translate(-15,-45);
        
        pushMatrix();
        translate(5,45);
        rotate(90);
        translate(0,-50);
        
        if(this.facing < 0){
            this.sword();
        }
        if(this.shielding && this.facing > 0){
            image(imgs[(this.imgs.shield.toString()+'Front')],10,15,12,45);
        }
        popMatrix();
        
        image(imgs[this.lowerArm],10,40,10,20);
        popMatrix();
        
        popMatrix();
        
        /* back leg*/
        pushMatrix();
        translate(15,55);
        rotate(this.r.back.thigh);
        translate(-15,-55);
        image(imgs[this.upperLeg],10,55,10,20);
        
        translate(15,75);
        rotate(this.r.back.calf);
        translate(-15,-75);
        image(imgs[this.lowerLeg],10,70,10,20);
        popMatrix();
        
        pushMatrix();
        translate(15,60);
        rotate(this.r.hips);
        translate(-15,-60);
        
        /* torso */
        image(imgs[this.chest],0,25,30,30);
        
         /* head */
        pushMatrix();
        translate(15,20);
        rotate(this.r.neck);
        translate(-15,-20);
        image(imgs[this.head],2,0,25,imgs[this.head].height/40*25);
        popMatrix();
        
        popMatrix();
        
        /* front leg*/
        pushMatrix();
        translate(15,55);
        rotate(this.r.front.thigh);
        translate(-15,-55);
        image(imgs[this.upperLeg],10,55,10,20);
        
        translate(15,75);
        rotate(this.r.front.calf);
        translate(-15,-75);
        image(imgs[this.lowerLeg],10,70,10,20);
        popMatrix();
        
        pushMatrix();
        translate(15,60);
        rotate(this.r.hips);
        translate(-15,-60);
        
        /*Dress*/
        if(this.dress){
            image(imgs[this.dress],0,55,30,30);
        }
        
        /* front arm */
        pushMatrix();
        translate(15,30);
        rotate(this.r.front.shoulder);
        translate(-15,-30);
        image(imgs[this.upperArm],10,30,10,15);
        
        translate(15,45);
        rotate(this.r.front.elbow);
        translate(-15,-45);
        
        pushMatrix();
        translate(5,45);
        rotate(90);
        translate(0,-50);
        
        if(this.facing > 0){
            this.sword();
        }
        if(this.shielding && this.facing < 0){
            image(imgs[(this.imgs.shield.toString()+'Front')],10,15,12,45);
        }
        popMatrix();
        
        image(imgs[this.lowerArm],10,40,10,20);
        popMatrix();
        
        image(imgs[this.shoulder],10,27,10,10);
        
        if(this.stunned){
            noStroke();
            fill(255,sin(frameCount * 20) * 50);
            outline(0,0, this.facing,1);
        }
        
        popMatrix();
        
        if(this.facing < 0 && this.hasSword && !this.shielding){
            image(imgs[this.imgs.shield],0,30,30,45);
        }
        
        if(this.stabbed){
            this.stabbedTime ++;
            if(this.stabbedTime > 30){
                this.stabbed = false;
                this.stabbedTime = 0;
            }
        }
        
        popMatrix();
        
        this.time += 4;
        
        if(this.stunned){
            this.time -= 2;
        }
        
        this.getSwordPos();
    };
    
    /* Move the body into the position on the 'vs' scene */
    _CharacterRig.prototype.vs = function(){
        if(this.facing > 0){
            this.r.front.shoulder = lerp(this.r.front.shoulder,15,0.05);
            this.r.front.elbow = lerp(this.r.front.elbow,-30,0.05);
        }
        if(this.facing < 0){
            this.r.back.shoulder = lerp(this.r.back.shoulder,-60,0.05);
            this.r.back.elbow = lerp(this.r.back.elbow,-40,0.05);
        }
        
        if(this.yv < 0){
            this.r.hips = lerp(this.r.hips,-10,0.05);
            this.r.neck = lerp(this.r.neck,-5,0.05);
            
            this.r.front.thigh = lerp(this.r.front.thigh,-80,0.05);
            this.r.front.calf = lerp(this.r.front.calf,70,0.05);
        }
        else{
            this.r.hips = lerp(this.r.hips,5,0.03);
            this.r.neck = lerp(this.r.neck,5,0.03);
            
            this.r.front.thigh = lerp(this.r.front.thigh,-50,0.02);
        }
        
    };
    
    /* Move the body through a walk cycle*/
    _CharacterRig.prototype.walk = function(){
        var c = cos(this.time);
        
        if((this.power < 10 && !this.stabbing && !this.shielding) || this.facing < 0){
            this.r.front.shoulder = lerp(this.r.front.shoulder, c * 10,0.1);
            this.r.front.elbow = lerp(this.r.front.elbow, -30 + c * 20,0.1);
        }
        if((this.power < 10 && !this.stabbing && !this.shielding) || this.facing > 0){
            this.r.back.shoulder = lerp(this.r.back.shoulder, -c * 10,0.1);
            this.r.back.elbow = lerp(this.r.back.elbow, -30 - c * 20, 0.1);
        }
        
        this.r.neck = lerp(this.r.neck, c * 3 + 2,0.1);
        this.r.hips = lerp(this.r.hips, c * 2 + 2, 0.1);
        
        this.r.front.thigh = lerp(this.r.front.thigh, -c * 30 - 10,0.1);
        this.r.front.calf = lerp(this.r.front.calf, -cos(this.time - 90) * 30 + 30,0.1);
        
        this.r.back.thigh = lerp(this.r.back.thigh, c * 30 - 10, 0.1);
        this.r.back.calf = lerp(this.r.back.calf, cos(this.time - 90) * 30 + 30, 0.1);
        
    };
    
    // The default movement stance
    _CharacterRig.prototype.static = function(){
        var c = cos(this.time);
        this.r.front.thigh = lerp(this.r.front.thigh, -20 + c * 1, 0.1);
        this.r.back.thigh = lerp(this.r.back.thigh, 5 + c * 1,0.1);
        
        this.r.front.calf = lerp(this.r.front.calf, 20 + c * 3, 0.1);
        this.r.back.calf = lerp(this.r.back.calf, 10 + c * 2, 0.1);
        
        this.r.hips = lerp(this.r.hips, c * 1 + 1, 0.1);
        this.r.neck = lerp(this.r.neck, c * 2, 0.1);
        
        if((this.power < 10 && !this.stabbing && !this.shielding) || this.facing < 0){
            this.r.front.shoulder = lerp(this.r.front.shoulder, c * 2 + 5, 0.1);
            this.r.front.elbow = lerp(this.r.front.elbow, c * 3 - 20, 0.1);
        }
        if((this.power < 10 && !this.stabbing && !this.shielding) || this.facing > 0){
            this.r.back.shoulder = lerp(this.r.back.shoulder, -c * 2 - 5, 0.1);
            this.r.back.elbow = lerp(this.r.back.elbow, -c * 3 + 20, 0.1);
        }
    };
    
    /* How the rig moves while jumping animation*/
    _CharacterRig.prototype.jump = function(){
        var yv = constrain(this.yv,-6,4);
        
        this.r.front.thigh = lerp(this.r.front.thigh+yv/3*2, -30, 0.1);
        this.r.back.thigh = lerp(this.r.back.thigh+yv/10, 5,0.1);
        
        this.r.front.calf = lerp(this.r.front.calf-yv/2, 20, 0.1);
        this.r.back.calf = lerp(this.r.back.calf, 10, 0.1);
        
        if(this.power < 10 && !this.stabbing){
            this.r.front.shoulder = lerp(this.r.front.shoulder,15-yv*3,0.1);
            this.r.back.shoulder = lerp(this.r.back.shoulder, -5-yv*4,0.1);
            
            this.r.front.elbow = lerp(this.r.front.elbow,-5+yv*2,0.1);
            this.r.back.elbow = lerp(this.r.back.elbow,-5+yv*5,0.1);
        }
        
        this.r.hips = lerp(this.r.hips,this.yv,0.1);
        this.r.neck = lerp(this.r.neck,this.yv*2,0.1);
        
    };
    
    /* Death animation */
    _CharacterRig.prototype.die = function(){
        if(this.toHealth < 1){
            this.dead = true;
        }  
        if(this.dead){
            this.r.hips = lerp(this.r.hips,60,0.05);
            this.r.neck = lerp(this.r.neck,20,0.05);
            
            this.r.front.thigh = lerp(this.r.front.thigh,-130,0.05);
            this.r.back.thigh = lerp(this.r.back.thigh,0,0.05);
            
            this.r.front.calf = lerp(this.r.front.calf,160,0.05);
            this.r.back.calf = lerp(this.r.back.calf,180,0.05);
            
            this.offsetY = lerp(this.offsetY,15,0.05);
        }
        else if(!this.shielding){
            this.offsetY = lerp(this.offsetY,0,0.05);
        }
    };
    
    /*
        Check collision between the sword and enemies
        @params [object] obj - Entity to check collision with
    */
    _CharacterRig.prototype.checkStab = function(obj){
        var x = this.blade.x;
        var y = this.blade.y;
        
        return(x >= obj.x && x <= obj.x + obj.w && y >= obj.y && y <= obj.y + obj.h);
    };  
    
    /* Dash forward and stab enemies animation*/ 
    _CharacterRig.prototype.stab = function(){
        
        var arm = this.r.front;
        if(this.facing < 0){
            arm = this.r.back;   
        }
        if(this.stabbing && !this.stunned && !this.dead){
            if(this.stabState === -1){
                this.xv += this.facing * 5;
                arm.shoulder = lerp(arm.shoulder,0,0.2);
                arm.elbow = lerp(arm.elbow,0,0.1);
                if(arm.shoulder <= 1){
                    this.stabState = 0;
                }
            }
            if(this.stabState === 0){
                arm.shoulder = lerp(arm.shoulder,-51,0.2);
                arm.elbow = lerp(arm.elbow,0,0.1);
                if(arm.shoulder <= -50){
                    this.stabState = 1;
                }
            }
            else if(this.stabState === 1){
                arm.shoulder = lerp(arm.shoulder,1,0.2);
                arm.elbow = lerp(arm.elbow,0,0.1);
                if(arm.shoulder >= 0){
                    this.stabbing = false;
                    if(random() <= 0.5){
                        this.stabState = -1;
                    }
                    else{
                        this.stabState = 2;
                    }
                }
            }
            else if(this.stabState === 2){
                this.xv += this.facing * 5;
                arm.elbow = lerp(arm.elbow,-60,0.2);
                arm.shoulder = lerp(arm.shoulder,-80,0.2);
                if(arm.elbow < -59){
                    this.stabState = 3;
                }
            }
            else if(this.stabState === 3){
                arm.shoulder = lerp(arm.shoulder,-51,0.2);
                arm.elbow = lerp(arm.elbow,0,0.1);
                if(arm.shoulder <= -50){
                    this.stabState = 4;
                }
            }
            else if(this.stabState === 4){
                arm.shoulder = lerp(arm.shoulder,1,0.2);
                arm.elbow = lerp(arm.elbow,0,0.1);
                if(arm.shoulder >= 0){
                    this.stabbing = false;
                    if(random() <= 0.5){
                        this.stabState = -1;
                    }
                    else{
                        this.stabState = 2;
                    }
                }
            }
        }
        
    };
    
    /* Hide behind the shield */
    _CharacterRig.prototype.crouch = function(){
        if(this.shielding && !this.stunned){
            var arm = this.r.front;
            var arm2 = this.r.back;
            if(this.facing > 0){
                arm = this.r.back;
                arm2 = this.r.front;
            }
            
            this.maxv = 0.5;
            
            arm.shoulder = lerp(arm.shoulder,-90,0.1);
            arm.elbow = lerp(arm.elbow,-90,0.1) + (mouseY - 350)/45;
            
            arm2.shoulder = lerp(arm2.shoulder,45,0.1);
            arm2.elbow = lerp(arm2.elbow,0,0.1);
            
            this.r.front.thigh = lerp(this.r.front.thigh,-130,0.1);
            this.r.back.thigh = lerp(this.r.back.thigh,0,0.1);
            
            this.r.front.calf = lerp(this.r.front.calf,160,0.1);
            this.r.back.calf = lerp(this.r.back.calf,160,0.1);
            
            this.offsetY = lerp(this.offsetY,15,0.1);
        }
        else if(this.stunned){
            this.maxv = 0.5;
        }
        else{
            this.maxv = 3;
            this.offsetY = lerp(this.offsetY,0,0.1);
        }
    };
    
    // the stunned animation
    _CharacterRig.prototype.shocked = function(){
        if(this.stunned){
            
            this.r.front.shoulder += random(-5,5);
            this.r.front.elbow += random(-5,5);
            
            this.r.back.shoulder += random(-5,5);
            this.r.back.elbow += random(-5,5);
            
            this.r.front.thigh += random(-5,5);
            this.r.front.calf += random(-5,5);
            
            this.r.back.calf += random(-5,5);
            this.r.hips += random(-2,2);
            
            this.stunnedScl = lerp(this.stunnedScl,1.01,0.04);
            
            this.stunnedY = noise(frameCount /100) * this.h * 2 - this.h/2;
            
            if(this.stunnedScl >= 1){
                this.stunned = false;
                this.stunnedY = this.h;
            }
        }    
        else{
            if(this.stunnedScl > 0){
                this.stunnedScl -= 0.01;
            }
        }
    };
    
    /* Display the sword */
    _CharacterRig.prototype.sword = function(){
        if(this.hasSword){
            pushMatrix();
            scale(0.1);
            
            noStroke();
            fill(28, 143, 189,constrain(this.power,0,80)/8);
            for(var i = 0; i < 9; i ++){
                pushMatrix();
                scale(1.2);
                translate(100,330);
                scale(0.4+constrain(this.power,0,80)/80+i*0.033+cos(frameCount*5)*0.1,constrain(this.power,0,80)/125+i*0.02+0.4);
                translate(-50,-330);
                
                beginShape();
                vertex(5,10);
                bezierVertex(16,100,25,188,14,200);
                bezierVertex(14,205,5,210,0,210);
                bezierVertex(5,230,5,240,10,300);
                vertex(60,300);
                bezierVertex(105,91,36,10,5,10);
                endShape();
                popMatrix();
            }
            image(imgs.sword,0,0);
            fill(28, 143, 189,200);
            noStroke();
            for(var i = 4; i < constrain(this.power,0,80); i ++){
                var t = i/120;
                var x = bezierPoint(60,105,36,5,t)*1.2 + 25;
                var y = bezierPoint(300,91,10,10,t)*1.2 + 10;
                fill(28, 143, 189,100);
                ellipse(x,y,10,10);
                fill(28,143,189,10);
                ellipse(x,y,30,30);
                ellipse(x,y,20,20);
                ellipse(x,y,40,40);
            }
            var points = [
                [60,10,60,10],
                [60,30,80,30],
                [60,50,100,50],
                [65,70,120,70],
                [65,90,125,90],
                [70,110,125,110],
                [70,130,130,130],
                [75,150,130,150],
                [75,170,135,170],
                [75,190,135,190],
                [75,210,130,210],
                [75,230,130,230],
                [55,250,130,250],
                [55,270,130,270],
                [60,290,125,290],
                [80,310,105,310],
                [90,330,90,330],
            ];
            
            
            fill(28, 143, 189,sin((this.power)*2)*15);
            var p = points[~~map((this.power*4)%360,0,360,points.length-1,0)];
            for(var i = 0; i < 10; i ++){
                rect(p[0]-i*3,350-(this.power*4)%360-i*3-25,p[2] - p[0]+i*6,25+i*6,50);
            }
            
            noFill();
            
            stroke(28, 143, 189,constrain(this.power*4,0,150));
            strokeWeight(20);
            beginShape();
            for(var i = p[0]; i < p[2]; i += random(10,20)){
                vertex(i,p[3] + cos(i*15)*10);
            }
            endShape();
            
            stroke(240, 253, 255,this.power*4);
            strokeWeight(10);
            beginShape();
            for(var i = p[0]; i < p[2]; i += random(10,20)){
                vertex(i,p[3] + cos(i*15)*10);
            }
            endShape();
        
            popMatrix();
        }
    };
    
    /*
        Define the point at the end of the sword (for stabbing collision)
        
        So when we display the sword, it goes through a whole bunch of
        matrix transformations. The sword is in your hand, so we have to take 
        the rotations of both the elbow and the shoulder into account.
        
        So basically we use trig to mathematically calculate where the
        sword is. 
        
    */  
    _CharacterRig.prototype.getSwordPos = function(){
        var arm = this.r.front;
        if(this.facing < 0){
            arm = this.r.back;
        }

        var a = arm.shoulder;
        var a2 = arm.elbow;
        
        this.blade.x = this.x + this.w/2 + (cos(a + 90) * 15 + cos(a + a2 + 90) * 10 + cos(a + a2) * 40) * this.facing;
        this.blade.y = this.y + 30 + sin(a + 90) * 15 + sin(a +a2 + 90) * 10 + sin(a + a2) * 40;

    };
    
    /*
        World.arr is a 2d {array} of data about the collisions of each pixel
        0 - corresponds to empty space, or no collision
        1 - corresponds to solid block, or full collision
        2 - corresponds to a platform, only bottom collision
        
        Fun fact: you can't loop through every pixel on the outside of the character. You have to leave the corners out of it. Otherwise we would have the bottom trying to do left and right collision
        
        @example - lines are where we check for collision
          ___ 
        
        |     |
        |     |
          ___ 
          
        loop through the pixels at the bottom of the character
        @returns {boolean} - whether or not there is collision on the bottom
    */
    _CharacterRig.prototype.getBottom = function(){
        var b = false;
        for(var i = ~~this.x+5; i < ~~this.x + this.w-5; i += 2){
            var w = World[level].arr[~~(i/2)][~~((~~this.y+this.h)/2)];
            if(w !== 0){
                b = w;
                break;
            }
        }
        return b;
    };
    
    /* 
        loop through the pixels on top of the character
        @returns {boolean} - whether or not there is collision on the top
    */
    _CharacterRig.prototype.getTop = function(){
        var b = false;
        for(var i = ~~this.x+5; i < ~~this.x + this.w-5; i += 2){
            if(World[level].arr[~~(i/2)][~~(this.y/2)] === 1){
                b = true;
                break;
            }
        }
        return b;
    };
    
    /* 
        loop through the pixels at the right of the character
        @returns {boolean} - whether or not there is collision on the right
    */
    _CharacterRig.prototype.getRight = function(){
        var b = false;
        for(var i = ~~this.y+5; i < ~~(this.y + this.h-5); i += 2){
            if(World[level].arr[~~((this.x+this.w)/2)][~~(i/2)] === 1){
                b = true;
                break;
            }
        }
        return b;
    };
    
    /*
        loop through the pixels at the left of the character
        @returns {boolean} - whether or not there is collision on the left
    */
    _CharacterRig.prototype.getLeft = function(){
        var b = false;
        for(var i = ~~this.y+5; i < ~~(this.y + this.h-5); i += 2){
            if(World[level].arr[~~(this.x/2)][~~(i/2)] === 1){
                b = true;
                break;
            }
        }
        return b;
    };
    
    /*
        Pixel perfect collision. Logic is pretty simple. If there is collision on the bottom of the character, move it up. Same for left and right.  
    */
    _CharacterRig.prototype.collide = function(){
        //if not changing between levels
        if(!this.changing){
            
            //Check for bottom collision
            while(this.getBottom()){
                this.y --;
                this.canJump = true;  
                this.yv = 0;
            }
            
            //Check for right collision
            while(this.getRight()){
                this.x --;
                this.xv = 0;
            }
            
            //Check for left collision
            while(this.getLeft()){
                this.x ++;
                this.xv = 0;
            } 
            
            //Check for top collision
            if(this.getTop()){
                this.yv = -this.yv/2;
            }  
        }
        this.changing = false;
        
    };
    return _CharacterRig;
})();

var Player = (function(){
    /*
        Key and mouse interaction
        
        keys is an object of which keys are currently being pressed
        
        @example
        `keys['a']` returns whether or not the 'a' key is being pressed
        `keys[65] returns whether or not the 'a' key is being pressed 
        
        {boolean} released - triggers when mouse is released
        
    */
    var released = false;
    mouseReleased = function(){
        released = true;  
    };
    
    var keys = {};
    keyPressed = function () {
      keys[key.toString()] = true;
      keys[keyCode] = true;
    };
    keyReleased = function () {
      delete keys[key.toString()];
      delete keys[keyCode];
    };
    
    /*
        The player character
        @extends Rig
        @constructor
    */
    var _Player = function(config){
        
        Rig.call(this, config);
        
        this.canJump = false;
        this.changing = false;
    };
    _Player.prototype = Object.create(Rig.prototype);
    
    /*
        Update the player's x and y positions based on key input
        Change between different levels
        Switch way the player faces based on mouse input
    */
    _Player.prototype.update = function(){
        
        // Check for key input, and accelerate accordingly
        if((keys[UP] || keys.w) && this.canJump && !this.shielding){
            this.yv = -6;
            this.canJump = false;
        }
        else{
            this.yv += this.acc;
        }
        
        if(keys[LEFT] || keys.a){
            this.xv -= this.acc;
        }
        else if(keys[RIGHT] || keys.d){
            this.xv += this.acc;
        }
        else if(this.xv > 0){
            this.xv -= this.acc;
        }
        else if(this.xv < 0){
            this.xv += this.acc;  
        }
        
        this.xv = constrain(this.xv,-this.maxv,this.maxv);
        if(abs(this.xv) < 0.2){
            this.xv = 0;
        }
        
        //update x and y coords based on velocity
        this.x += this.xv;
        this.y += this.yv;
        
        
        //Change scenes if walk off left or right side of screen
        var worldScale = World[level].scale || 1;
        if(this.x < 1 && level > 0){
            level --;
            this.x = 798/worldScale - this.w;
            this.y -= 50;
            this.changing = true;
            particles = [];
        }
        if(this.x > (799 - this.w) / worldScale){
            level ++;
            this.x = 1;
            this.y -= 50;
            this.changing = true;
            particles = [];
        }
        
        //Constrain x and y positions on the screen
        if(this.y < 0){
            this.yv = 0;
        }
        
        this.x = constrain(this.x,0,799-this.width);
        
        //Change the direction of the player
        if(mouseX < this.x*Camera.scl+Camera.x){
            this.facing = lerp(this.facing,-1,0.1);
        }
        else{
            this.facing = lerp(this.facing,1,0.1);
        }
        
        //Logic for which set of motions to use
        if(abs(this.yv) >= 0.6 && !this.canJump){
            this.jump();
        }
        else if(this.xv !== 0){
            this.walk();
        }
        else{
            this.static();
        }
        
    };
    
    /*
        Run during the Fight scene.
        Update stabbing, shielding, and shooting based on mouse input
    */

    
    /* Show the stats (energy, health, and shield) in the top right corner. */
    _Player.prototype.stats = function(){
        
        //define the x positions of three stats
        var e = map(this.energy,0,200,35,200);
        var h = map(this.health,0,200,35,200);
        var s = map(this.shield,0,200,35,200);
        
        //shadows
        fill(0,10);
        for(var i = 0; i < 10; i ++){
            quad(0,115 + i,0,0,315 + i,0,295 + i,115 + i);
        }

        fill(70,70,90);
        quad(0,100,0,0,300,0,280,100);
        
        noStroke();
        fill(0,50);
        rect(70,75,200,15,10);
        rect(80,25,200,15,10);
        rect(75,50,200,15,10);
        
        //draw the stats bars
        image(imgs.energyBar,70 - (200 - e),75,200,15);
        image(imgs.healthBar,80 - (200 - h),25,200,15);
        image(imgs.shieldBar,75 - (200 - s),50,200,15);
        
        if(this.energy < 10){
            
            
            this.statsOpac = lerp(this.statsOpac,255,0.1);
        }
        else{
            this.statsOpac = lerp(this.statsOpac,0,0.1);
        }
        fill(150,150,150,this.statsOpac - 100);
        rect(70 - (200 - e),75,200,15);
            
        //fill(200, this.statsOpac);
        //text('Wait to shoot',200,80);
        
        //glows on bars
        fill(189, 28, 74,40);
        rect(80 - (200 - h),21,204,23,10);
        rect(80 - (200 - h),23,202,19,10);
        
        fill(28,143,189,30);
        rect(75 - (200 - s),46,204,23,10);
        rect(75 - (200 - s),48,202,19,10);
        
        fill(224, 224, 40,30);
        rect(70 - (200 - e),71,204,23,10);
        rect(70 - (200 - e),73,202,19,10);
        
        // text showing stats
        strokeWeight(2);
        stroke(204, 103, 20);
        fill(50,50,60);
        ellipse(277 - (200 - h),33,15,15);
        
        stroke(151, 59, 179);
        ellipse(272 - (200 - s),58,15,15);
        
        stroke(84, 176, 222);
        ellipse(267 - (200 - e),83,15,15);
        
        textFont(createFont('Noto Sans Bold'), 10);
        
        noStroke();
        fill(84, 176, 222);
        text(round(map(e,35,200,0,10)),267 - (200 - e),83);
        
        fill(203, 139, 217);
        text(round(map(s,35,200,0,10)),272 - (200 - s),58);
        
        fill(204, 103, 20);
        text(round(map(h,35,200,0,10)),277 - (200 - h),33);
        
        //Name and face image
        image(imgs.playerStats,0,0);
        image(imgs[this.head],10,25,50,50);
        
        fill(255);
        textFont(createFont('Noto Sans Bold'), 17);
        text('You',40,95);
        
        if(this.energy <= 190 && frameCount % 360 === 0){
            this.toEnergy += 10;
        }
        
        //lerp the stats to their correct values
        this.health = lerp(this.health,this.toHealth,0.05);
        this.energy = lerp(this.energy,this.toEnergy,0.05);
        this.shield = lerp(this.shield,this.toShield,0.05);
        
    };
    
    /* Run update, collision, and display code in less lines */
    _Player.prototype.pack = function(){
        this.update();
        this.collide();
        this.display();
        
    };
    
    /* create a new instance of the player */
    return new_.call(_Player,{
        x:300,
        y:150,
        imgs:{
            head:"playerHead",
            chest:"knightBreastPlate",
            upperArm:"knightUpperArm",
            lowerArm:"knightLowerArm",
            shoulder:"knightShoulder",
            upperLeg:"knightUpperLeg",
            lowerLeg:"knightLowerLeg",
            shield:"shield1",
        },
    });
})();

var runParticles = function(){
	    for(var i = 0; i < particles.length; i ++){
	        particles[i].display();
	        particles[i].move();
	        if(particles[i].fade <= 0){
	            particles[i].splicing = true;
	        }
	    }
	    for(var i = 0; i < particles.length; i ++){
	        if(particles[i].splicing){
	            particles.splice(i,1);   
	        }
	    }
	};

var curLoad = 0;
    var loadState = 1;
    var loaded = 0;
    var toLoad = Object.keys(imgs).length + World.length;
    
    (function() {return this;})().LoopProtector.prototype.leave = function() {};  
var endOpac = 0;
    
var load = function(){
    if(curLoad < Object.keys(imgs).length && loadState === 1){
    
        background(255,0);
        var img = imgs[Object.keys(imgs)[curLoad]];
        img.d();
        imgs[Object.keys(imgs)[curLoad]] = get(0,0,img.w,img.h);
        
        background(0,0,0,0);
        loaded ++;
    }
    else{
        
        var lvl = World[curLoad];
        lvl.collision();
        var arr = [];
        
        var clr = 0;
        var clr2 = -1;
        
        for(var i = 0; i < 800; i += 2){
            var a = [];
            for(var j = 0; j < 600; j += 2){
                switch(get(i,j)){
                    case clr:
                        a.push(0);
                    break;
                    case clr2:
                        a.push(1);
                    break;
                    default:
                        a.push(2);
                    break;
                }
            }
            arr.push(a);
        }   
        lvl.arr = arr;
        /*
        strokeWeight(1);
        for(var i = 0; i < arr.length; i ++){
            for(var j = 0; j < arr[i].length; j ++){
                switch(arr[i][j]){
                    case 2:
                        stroke(255,0,0);
                        point(i,j);
                    break;
                    case 1:
                        stroke(255);
                        point(i,j);
                    break;
                }
            }
        }
        imgs.wellForeground = get();
        */
        loaded ++;
        
    }
    background(0);
    fill(255);
    textAlign(CENTER,CENTER);
    textFont(createFont('Marcellus Bold'),width/15);
    text("Loading",450,300);
    textFont(createFont('Noto Sans Bold'));
    
    noFill();
    stroke(255);
    strokeWeight(20);
    strokeCap(SQUARE);
    arcs(450,300,400,400,loaded*10,loaded/toLoad*360+loaded*10);
    
    fill(200);
    textSize(20);
    curLoad ++;
    if(loadState === 1 && curLoad === Object.keys(imgs).length ){
        curLoad = 0;
        loadState = 2;
            
    }
    if(loadState === 1){
        text(Object.keys(imgs)[curLoad],450,350);
    }
    else{
        text('Level '+(curLoad+1),450,350);
    }   
    
    
    if(loadState === 2 &&curLoad === World.length){
        scene = gameMode; 
        
        /*for(var i = 0; i < items.length; i ++){
            if(!items[i].wantsToTalk){
                items[i].img = items[i].getImage();
            }
        }*/
        
        background(0);
        fill(255);
        textAlign(CENTER,CENTER);
        textFont(createFont('Marcellus Bold'),width/15);
        text("Loading",450,300);
        
        noFill();      
        stroke(255);
        strokeWeight(20);
        strokeCap(SQUARE);
        arcs(450,300,400,400,0,360);
        fill(200);
        textFont(createFont('Noto Sans Bold'),20);
        text('Finalizing',450,350);
        
    }   
};
var play = function(){
    pushMatrix();
    translate(width/2,height/2);
    scale(1.11);
    translate(-width/2 + map(Camera.x,-200,0,0,45),-height/2+map(Camera.y,-200,0,0,30));
    
    
    World[level].backdrop();
    popMatrix();
    
    Camera.startLink();
    Camera.follow(Player);
    Camera.scale = World[level].scale || 1;
    World[level].underWorld();
    
    
    
    runParticles();
    
    Player.update();
    Player.collide();
    Player.display(); 
    World[level].overWorld();
    Camera.endLink();
    

    
    
};  






draw = function(){
    try{
    switch(scene){
        case "load":
            load();
        break;
        case "play":
            play();
        break;
    }
    click = false;
    }
    catch(e){
        println(e);
    }
};

mouseClicked = function(){
	    click = true;  
	};


