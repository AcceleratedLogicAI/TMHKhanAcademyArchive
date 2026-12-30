noFill();
var x;
var y;
var w;
var h;
var sshelp;
var sailboat = 0;
var sshelp2;
var sunColor;
var twilight = false;
var twilightValue = 0;
var twilighty = 195;
var twilightx = 0;
var sunset = false;
var timer = 0;
var sandx=0;
var c = 0;
var c2 = 0;
var cdir = 1;
var n = 0;
var cn = 0;
var grains = 300;
var part = 1;
var oceanPart = 1;
var snap;
var suny = 0;
var wavey = 210;
var waving = false;
var receding = false;
var recedingy = 0;
var cloud1 = {x: random(30,50), y: random(30,70)};
var cRand = {r1: random(-25,-15), r2: random(-60,-45), r3: random(-13,-7), r4: random(5,15), r5: random(5,15), r6: random(0,10), r7: random(-20,-10), r8:random(0,7)};
var tick = 0;
var finalpic;

var SunsetCalc = function(){
    this.r = 0;
    this.g = 255;
    this.b = 255;
    this.fr = 0;
    this.fg = 255;
    this.fb = 255;
    this.timer = 0;
    this.from = color(0, 255, 255);
    this.to = color(0, 255, 255);

};
SunsetCalc.prototype.nextFrame = function(){
    this.timer+= 1;
    if(this.timer < 2000){
        if(this.timer > 800){
            this.fr = this.fr + 0.25;
            this.fb = this.fb - 0.25;
            if(this.timer > 1055){
                this.fg = this.fg - 0.5;
            }
            if(this.timer > 1400){
                this.fr = this.fr - 0.5;
            }
        }

        if(this.timer > -1){
            if(this.timer < 1700 && this.r < 255){
                this.r = this.r + 0.25;
                this.b = this.b - 0.25;
            }else{
                this.g = this.g - 0.5;
            }
            if(this.timer > 1700){
                this.r = this.r - 0.7;
            }
        }
    }

        this.from = color(this.r +random(-3,3),this.g+random(-3,3),this.b+random(-3,3));
        this.to = color(this.fr+random(-3,3),this.fg+random(-3,3),this.fb+random(-3,3));

};
SunsetCalc.prototype.setStroke = function(y){

    stroke(lerpColor(this.to, this.from, y/200));

};

var sunset = new SunsetCalc();

var drawSand2 = function(){
    var s = 1;
    if(n > 100){s = 2;}
    if(n > 200){s = 4;}
        if(receding){ 
            recedingy+=1.0;
            w = random(-5,-7);
        }
        else{
            w = 0;
            recedingy=0;
        }
        for(var i = 0; i < s; i++){
            x = random(0, 400);
            if(waving){
                 y = random(350, 400);
            }
            else if(receding){
                y = random(375,400) - recedingy;
                s = 30;
                
            }
            else{
                y = random(295,400);
                recedingy = 0;
            }
            h = random(-5,10);
            w = random(-10,10);
            var r = random(245, 255);
            var g = random(230, 255);
            var b = random(0, 50);
            var p = 0;
            if(y < 320){
                p = random(35,50);
            }
            else if(y >= 320 && y < 340){
                p = random(15,30);
            }
            else if(y >= 340 && y < 350){
                p = random(5, 10);
            }
                r -= p;
                g -= p;
                b -= p;
            
            stroke(r+random(-5,5),r+random(-5,5),b);
            strokeWeight(random(5,8));
            line(x,y,x+random(-3,3),y+10+w);
        }
        if(part !== 10){
            n++;
        }
        if(n > 800){
            part = 4;
            n = 0;
        }
    
};
var findPointInEllipse = function(h,k,rx,ry){
    var x;
    var y;
    var dy;
    var ddy;
    do{
     x = h + random(-rx,rx);
     dy = sqrt(sq(ry)*(1 - ( sq(x - h)/sq(rx) ) )) + k;
      ddy = random(0,ry);
        y = ddy + k;
    }
    while(y > dy);
    if(random(0,100) < 50){
        y = k - ddy;
    }
    return {x: x, y: y};

};
var drawCloud = function(){
    var t = 1;
    var s;
    if(cn > 100){s = 2;}
    if(cn > 200){s = 4;}
    noStroke();
    var plotPoint;
    var e1 = {x: cloud1.x - cRand.r2, y: cloud1.y - cRand.r3};
    for(var i = 0; i < t; i++){
        s = floor(random(0,2));
        if(s === 0){
            fill(random(215,235));
            plotPoint = findPointInEllipse(cloud1.x, cloud1.y, 60+cRand.r8, 20+cRand.r8 - 3);
        }
        else if(s === 1){
            fill(random(235,255));
            plotPoint = findPointInEllipse(e1.x, e1.y, 45 + cRand.r5 , 8 + cRand.r8);
        }
        ellipse(plotPoint.x, plotPoint.y, random(8,14), random(8,14));
            noFill();
            x = random(60, 80);
            y = random(-30, 5);
            h = random(-5,10);
            w = random(-10,10);
            strokeWeight(random(5,8));
            stroke(random(0,100),random(180,200),random(245,255));
            //line(x,y,x+20+w,y+random(-1,1));
            if(random(0,10) > 3){
                var a = random(85,180);
                arc(cloud1.x, cloud1.y,100 + random(30,70), 40+random(5,20), a, a + random(9,90));
            }
            else{
                arc(e1.x, e1.y,95+random(5,10), 30+random(5,10), random(75,95),  random(100,180));
            }
    }
    cn++;
    cloud1.x += 1/20;
    if(cn > 800){
        cn = 0;
    }
    n++;
    if(n > 200){
        n = 0;
        part = 10;
    }
};

var drawSky = function(){
    var s = 1;
    noFill();
    if(n > 100){s = 2;}
    if(n > 200){s = 4;}
    for(var i = 0; i < s; i++){
        x = random(0, 400);
        y = random(0, 200);
        h = random(-5,10);
        w = random(-10,10);
        strokeWeight(random(5,8));
        stroke(random(0,100),random(180,200),random(245,255));
        //line(x,y,x+20+w,y+random(-1,1));
        arc(x,y,random(20,80), random(20,80), 180, 180 + random(40,200));
    
    }
    if(part !== 10){
        n++;
    }
    if(n > 700){
        part = 2;
        n = 0;
    }  
};
var drawTwilightSky = function(){
    var s = 2;
    noFill();
    
    for(var i = 0; i < s; i++){
        x = random(0,400);
        y = random(0,195);
        h = random(-5,10);
        w = random(-10,10);
        strokeWeight(random(5,8));
        noFill();
        sunset.setStroke(y);
        //line(x,y,x+20+w,y+random(-1,1));
        ellipse(x,y,random(3,5),random(3,5));
        //arc(x,y,random(20,80), random(20,80), 180, 180 + random(40,200));
    
    }
    
    twilightx += 30;
    if(twilightx > 400){
        twilighty -= random(10,20);
        twilightx = 0;
    }
    if(twilighty < 0){
        twilighty = 195;   
    }
};

var drawSun = function(){
    sshelp = get(200,195,200,205);
    var g = random(248,255) - suny/0.9;
    var a = random(0,360);
    var radius = random(0, 50+40*(suny/200));
    stroke(random(240,255),g,0);
    sunColor = g;
    arc(300,suny,radius, radius, a, a + random(40,200));
    
    suny += 0.05;
    stroke(random(0,100),random(180,200),random(245,255));
    var temp = random(140,270);
    arc(300,suny,random(60+40*(suny/200),70+40*(suny/200)),random(90,100),temp, temp + random(40,120));
    image(sshelp,200,195);
    
    if(suny > 150){
        twilight = true;
        sunset = false;
    }
    else if(suny > 250){
        sunset = true;
    }
};
var drawSunReflection = function(){
    
    var reflecty = 400 - suny;
    sshelp = get(200,0,200,200);
    sshelp2 = get(200,295,200,105);
    
    fill(255,sunColor,0,3);
    noStroke();
    var temp = random(140,270);
    var a = 40+40*(suny/200);

    ellipse(300, reflecty, random(a-5,a+10), random(a-5,a+40));

    image(sshelp,200,0);
    image(sshelp2,200,295);

};

var drawWave = function(num){
    strokeWeight(1 + 15*((wavey-200)/100));
    var x = random(0,400);
    var a = 0;
    if(wavey < 325){
        for(var i = 0; i < 40; i++){
            strokeWeight(1 + 8*((wavey-200)/150));
            stroke(random(180,230), random(180,230), random(240,255));
            line(x, wavey + 20*(wavey/325)*sin(a), x + 10 - random(5, 20), wavey +20*(wavey/325)*sin(a) + random(-1,1));
            a += 3;
            strokeWeight(random(2,5));
            if(wavey < 295){
                stroke(random(0,100),random(0,100),random(150,255));
                var m = random(0,7);
                x = random(0,400);
                line(x, wavey-m, x + 30 - random(5, 20), wavey -m + random(-1,1));
            }
        
            }
    }
    if(wavey > 290 && wavey < 325){
        waving = true;
        receding = false;
    }
    else if(wavey > 325 && wavey < 410){
        receding = true;
        waving = false;
    }
    else{
        receding = false;
        waving = false;
    }
    wavey++;
    
    if(wavey > 600){ wavey = 205;}
};
var drawOcean = function(){
    var s = 1;
    if(n > 100){s = 2;}
    if(n > 200){s = 4;}
    for(var i = 0; i < s; i++){
        x = random(-10, 400);
        y = random(195, 300);
        h = random(-5,10);
        w = random(-10,10);
        strokeWeight(random(2,5));
        stroke(random(0,100),random(0,100),random(150,255));
        line(x,y,x+20+w,y+random(-1,1));
    }
    if(part !== 10){
        n++;
    }
    if(n > 1000){
        part = 3;
        n = 0;
    }
};

var testForEnd = function(){

    if(suny > 145){
        finalpic = get();
        part = 12;
    }

};
var drawSailboat = function() {
    var x;
    var y;
    
    if(sailboat < 100){
        
        stroke(56+random(-30,30), 39+random(-20,20), 5+random(-20,20));
        strokeWeight(3);
        y = random(260,270);
        x = random(100,150) - (270-y);
        line(x,y,x+25+(270-y),y);
        sailboat++;
    }
    if(sailboat === 100){
        stroke(18, 8, 0);
        line(137, 255, 137, 210);
        sailboat++;
    }
    
    if(sailboat > 100 && sailboat < 140){
        stroke(random(180,255));
        x = random(110, 135);
        y = 255-(151-x);
        line(x,255,134,y);
        sailboat++;
        
    }
    if(sailboat >= 140 && sailboat < 180){
        
        stroke(random(180,255));
        x = random(139, 170);
        y = 255-(170-x);
        line(x,255,141,y);
        sailboat++;
    }
    
    if(sailboat >= 180 && sailboat < 190){
        stroke(random(180,255));
        ellipse(random(100,133), random(267,273), random(5,10), random(2,4));
        sailboat++;
    }
    if(sailboat === 190){
        part = 15;
    }
    
};
var RecordedDrawing = function(l){
      
    this.color = color(0, 0, 0);  //what color to playback 
    this.thickness = 2;           //How thick to playback
    this.curFrame = 0;              
    this.curStroke = 0;
    this.finished = false;
    var mx = 500;
    var my = 500;
    for(var i = 0; i < l.length; i++){
        for(var j = 0; j < l[i].length; j++){
        if( l[i][j].x < mx){
            mx = l[i][j].x;
        }
        if(l[i][j].y < my){
            my = l[i][j].y;
        }
        }
    }
    this.minX = mx;
    this.minY = my;
    
    for(var i = 0; i < l.length; i++){
        for(var j = 0; j < l[i].length; j++){
        l[i][j].x = l[i][j].x - mx;
        l[i][j].y = l[i][j].y - my;
        }
    
        }
    
    this.strokes = l; 
};
RecordedDrawing.prototype.playBack = function(){
    this.curFrame++;
    if(!this.finished){
        var strokes = this.strokes;
        var curFrame = this.curFrame;
        var curStroke = this.curStroke;

    
        if(curStroke < strokes.length){
            if(curFrame === 1){
                this.thickness = strokes[curStroke][0].t;
                this.color = color(strokes[curStroke][0].r,strokes[curStroke][0].g,strokes[curStroke][0].b);
                
            }
            if(curFrame < strokes[curStroke].length-1){
                stroke(this.color);
                strokeWeight(this.thickness);
                line(strokes[curStroke][curFrame].x, strokes[curStroke][curFrame].y+40, strokes[curStroke][curFrame+1].x, strokes[curStroke][curFrame+1].y+40);
            }
            else{
                this.curStroke++;
                this.curFrame = 0;
            }
        }
        else{
            this.finished = true;
        }
    }
};
RecordedDrawing.prototype.instantPlayBack = function(){
    for(var i = 0; i < this.strokes.length; i++){
        fill(255, 0, 0);
        stroke(this.strokes[i][0].r+random(-5,5), this.strokes[i][0].g+random(-5,5), this.strokes[i][0].b+random(-5,5));
        strokeWeight(this.strokes[i][0].t);
        for(var j = 2; j < this.strokes[i].length; j++){
            line(this.strokes[i][j].x,this.strokes[i][j].y,this.strokes[i][j-1].x,this.strokes[i][j-1].y);
        }
    }
};
RecordedDrawing.prototype.reset = function(){
    this.finished = false;
    this.curStroke = 0;
    this.curFrame = 0;
};
var final = false;
var mySignature = new RecordedDrawing([[{r:71, g:0, b:71,t:3},{x:311,y:306},{x:312,y:306},{x:311,y:307},{x:312,y:309},{x:313,y:311},{x:313,y:312},{x:313,y:314},{x:313,y:315},{x:314,y:315},{x:314,y:316},{x:314,y:317},{x:315,y:317},{x:315,y:318},{x:316,y:319},{x:316,y:320},{x:316,y:321},{x:316,y:323},{x:317,y:324},{x:317,y:325},{x:317,y:326},{x:318,y:327},{x:318,y:329},{x:318,y:330},{x:318,y:332},{x:318,y:333},{x:318,y:334},{x:318,y:335},{x:317,y:336},{x:317,y:337},{x:317,y:338},{x:317,y:339},{x:316,y:340},{x:316,y:341},{x:315,y:342},{x:314,y:342},{x:313,y:342},{x:311,y:342},{x:311,y:341},{x:309,y:340},{x:308,y:340},{x:307,y:340},{x:306,y:340},{x:305,y:339},{x:304,y:338},{x:303,y:336},{x:303,y:335},{x:301,y:334},{x:301,y:333},{x:301,y:331},{x:301,y:330},],[{r:71, g:0, b:71,t:3},{x:292,y:315},{x:293,y:314},{x:295,y:313},{x:297,y:313},{x:301,y:313},{x:305,y:311},{x:307,y:310},{x:312,y:308},{x:314,y:306},{x:317,y:305},{x:320,y:304},{x:322,y:303},{x:326,y:302},{x:328,y:302},{x:329,y:301},{x:330,y:301},{x:332,y:300},{x:334,y:299},],[{r:71, g:0, b:71,t:3},{x:325,y:336},{x:325,y:335},{x:324,y:332},{x:324,y:330},{x:324,y:327},{x:324,y:325},{x:324,y:323},{x:324,y:321},{x:324,y:320},{x:325,y:319},{x:326,y:317},{x:326,y:316},{x:327,y:314},{x:328,y:313},{x:328,y:312},{x:329,y:311},{x:329,y:310},{x:330,y:310},{x:332,y:310},{x:332,y:313},{x:333,y:314},{x:335,y:317},{x:335,y:318},{x:336,y:322},{x:336,y:324},{x:336,y:325},{x:336,y:326},{x:338,y:328},{x:338,y:329},{x:339,y:331},{x:339,y:332},{x:340,y:333},{x:340,y:334},{x:340,y:335},{x:341,y:336},{x:341,y:337},],[{r:71, g:0, b:71,t:3},{x:326,y:327},{x:329,y:327},{x:329,y:327},{x:331,y:327},{x:332,y:327},{x:334,y:327},{x:336,y:327},],[{r:71, g:0, b:71,t:3},{x:352,y:303},{x:352,y:306},{x:351,y:310},{x:351,y:312},{x:351,y:314},{x:351,y:315},{x:351,y:316},{x:351,y:318},{x:351,y:319},{x:351,y:320},{x:351,y:321},{x:351,y:322},{x:351,y:323},{x:351,y:325},{x:351,y:326},{x:351,y:327},{x:351,y:328},{x:351,y:329},{x:351,y:331},{x:351,y:332},{x:351,y:333},{x:351,y:334},{x:351,y:336},{x:351,y:337},{x:351,y:338},{x:351,y:339},{x:351,y:340},{x:352,y:340},{x:353,y:340},{x:354,y:340},{x:355,y:340},{x:357,y:340},{x:358,y:340},{x:361,y:340},{x:362,y:340},{x:363,y:340},{x:364,y:340},{x:365,y:339},{x:366,y:339},{x:366,y:338},{x:367,y:336},{x:368,y:336},{x:370,y:336},{x:370,y:337},],]);

draw =function() {

    if(part === 1){         //draw the sky
        drawSky();
    }
    else if(part === 2){    //draw the ocean
        drawOcean();
    }
    else if(part === 3){    //draw the beach
        drawSand2();
    }
    else if(part === 4){    //draw the cloud
        drawCloud();
    }
    else if(part === 10){   //animate the scene
        drawCloud();
        drawWave();
        drawOcean();
        drawSand2();
        drawSun();
        drawSunReflection();
        testForEnd();    
    }
    if(part === 12){        //sailboat
        drawSailboat();
    }
    if(part === 15){
        pushMatrix();
            translate(mySignature.minX, mySignature.minY);
            scale(0.5);
            translate(85,80);
            mySignature.playBack();
        popMatrix();
    }
};

