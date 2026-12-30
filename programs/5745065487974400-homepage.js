function cave1(){
    for(var i = 0; i < 600; i += 0.2){
        var mountains = noise(i*0.027 + 0)*353 + 53;
            
        strokeWeight(4);
        stroke(48, 48, 48, 300);
        line(i, mountains + -56, i, 0);
    }
}
function cave2(){
    for(var i = 0; i < 600; i += 0.2){
        var mountains = noise(i*0.015 + 0)*855 + -166;
            
        strokeWeight(4);
        stroke(20, 150);
        line(i, mountains + -114, i, 0);
    }
}

function rock(x, y, sx, sy){
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    
    fill(92, 92, 92);
    noStroke();
    
    beginShape();
        vertex(400, 300);
        vertex(448, 258);
        vertex(453, 260);
        vertex(465, 257);
        vertex(484, 242);
        vertex(505, 234);
        vertex(524, 220);
        vertex(539, 243);
        vertex(554, 256);
        vertex(576, 256);
        vertex(633, 300);
    endShape();
    
    fill(66, 66, 66);
    
    beginShape();
        vertex(450, 300);
        vertex(446, 297);
        vertex(450, 287);
        vertex(451, 272);
        vertex(453, 277);
        vertex(464, 279);
        vertex(455, 280);
        vertex(455, 289);
        vertex(500, 289);
    endShape();
    
    beginShape();
        vertex(530, 300);
        vertex(528, 297);
        vertex(515, 287);
        vertex(552, 272);
        vertex(536, 277);
        vertex(535, 279);
        vertex(524, 280);
        vertex(511, 289);
        vertex(498, 255);
    endShape();
    
    popMatrix();
}

var Cave = (function(){
    background(59, 58, 59);
    noiseSeed(0);
    
    fill(0, 47);
    noStroke();
    for(var i = 0; i<400; i+=18){
        ellipse(300, 300, i, i);
    }
    
    cave1();
    
    rock(0, 25, 1.0);
    rock(639, -44, -1.0, 1.2);
    rock(-268, 4, 1.0);
    
    cave2();
    
    return get(0, 0, 600, height/2);
})();
var cave = (function(){
    background(0, 0);
    pushMatrix();
        translate(0, 600);
        scale(1.0, -1.0);
        image(Cave, 0, 0);
    popMatrix();
    
    filter(BLUR, 3.0);
    
    return get(0, 0, 600, 300);

})();
var caveGraphic = (function(){

    image(Cave, 0, 0);
    image(cave, 0, 0);
    
    return get();

})();

function graphic(){
    background(0, 0);
    image(caveGraphic, 0, 0);
}


var scene = "menu", clicked = false;

size(600, 600, P2D);

var Trans = {
    run: false, 
    faded:0,
    speed: 6,
    s: "",
    r:0,
    w:0
    
};
function reset(){
    Trans.faded = 0;
    Trans.speed = 6;
}
function trans(){
    noStroke();
    
    
        fill(150, 150, 150);
        rectMode(CENTER);
        pushMatrix();
        translate(300, 300);
        rotate(Trans.r);
        rect(0, 0, Trans.w, Trans.w);
        popMatrix();
        
        //fill(0, 255, 251, Trans.faded);
        pushMatrix();
        translate(300, 300);
        rotate(-Trans.r);
        rect(0, 0, Trans.w, Trans.w);
        popMatrix();
        
        rectMode(CORNER);
    
    Trans.faded+=Trans.speed;
    
    if(Trans.speed===6){
        Trans.r = lerp(Trans.r, 360, 0.14);
        Trans.w = lerp(Trans.w, 600, 0.12);
    }
    else{
        Trans.r = lerp(Trans.r, 0, 0.12);
        Trans.w = lerp(Trans.w, 0, 0.12);
    }
    
    
    if(Trans.faded===300){
        Trans.speed = -6;
        scene = Trans.s;
    }
    
    if(Trans.faded<=0){
        Trans.speed = 0;
        Trans.run = false;
    }
    
    if(scene==="play"&&Trans.speed === -10){
        
        
    }
}
function runTrans(s){
    Trans.run = true;
    reset();
    Trans.s = s;
    Trans.r = 0;
    Trans.w = 0;
}

function button(x, y, w, m, ts, s, maxx){
    this.x = x;
    this.y = y;
    this.w = w;
    this.m = m;
    this.ts = ts;
    this.s = s;
    this.maxx = maxx;
    this.o = w;
    this.r = 0;
    this.opac = 100;
}
button.prototype.draw = function() {
    noStroke();
    if(dist(mouseX, mouseY, this.x, this.y)<this.w/2){
        cursor("pointer");
    
    this.w = lerp(this.w, this.maxx, 0.06);
    this.r = lerp(this.r, -30, 0.1);
    this.opac = lerp(this.opac, 300, 0.12);
    
    if(clicked){
        runTrans(this.s);
    }
    }
    else{
        this.w = lerp(this.w, this.o, 0.07);
        this.r = lerp(this.r, 0, 0.1);
        this.opac = lerp(this.opac, 100, 0.1);
    }
    
    translate(this.x, this.y);
    rotate(this.r);
    fill(102, 102, 102);
    ellipse(0,0, this.w, this.w);
    
    fill(0, 0, 0);
    arc(0, 0, this.w, this.w, -46, 135);
    
    for(var i = 0; i<this.w; i+=2.5){
    fill(255, 255, 255, 10);
    ellipse(0, 0, i, i);
    }
    
    fill(0, 0, 0, this.opac);
    textSize(this.ts);
    text(this.m, 0, 0);
    resetMatrix();
    
};

var b1 = new button(150, 360, 135, "About",30, "about", 170);
var b2 = new button(300, 260, 135, "How",30, "team", 170);
var b3 = new button(450, 360, 135, "Why",30, "scores", 170);
var b4 = new button(50, 550, 60, "Back",15, "menu", 85);
var b5 = new button(300, 465, 135, "Programs",30, "join", 170);


var c = color(0, 68, 255);

//so many stuff-things 0.o
//[

var msgs = ["Captain", "Longtreader"];
var fade = 0, fs = 8;
var msg = 0;

//]

function TypeText(){
    fill(255, fade);
    textSize(26);
    textAlign(CENTER);
    text(msgs[msg], 300, 575);
       
    fade+=fs;
    if(fade>255){
           fs = -fs;
       }
    if(fade<=-10){
           fs = -fs;
           msg++;
       }
       
    if(msg>msgs.length-1){
       msg = 0;
    }
}

function gradient(x, y, w, h, color1, color2) {
    noFill();
    for(var i = y; i <= y + h; i++) {
      var inter = map(i, y, y + h, 0, 1);
      var c = lerpColor(color1, color2, inter);
      strokeWeight(2);
      stroke(c);
      line(i, x, i, x+w);
    }
}

var title = (function(){
    
background(0, 0);
var msk = createGraphics(width, height, P2D);

msk.background(0);
msk.noStroke();
msk.fill(255, 255, 255);
msk.textSize(90);
msk.textAlign(CENTER, CENTER);
msk.textFont(msk.createFont("Tahoma Bold"));
msk.text("CAPTAIN", 300, 80);
msk.textSize(53);
msk.text("LONGTREADER", 300, 140);
//msk.text("for The Code Wars 2022", 250, 135);

msk = msk.get();

var bkg = createGraphics(width, height, P2D);

    
    for(var i = 1; i<217; i+=5.8){
    bkg.fill(255, 255, 255, 8);
    bkg.noStroke();
    bkg.ellipse(259, 134, i, i);
}
    var w = random(10, 132);
    
    for(var i = 0; i<500; i+=random(0.2, 0.6)){
        bkg.fill(0, 12);
        bkg.noStroke();
        bkg.rect(i, random(0, 228), 50, 20);
    }
    
    bkg = bkg.get();
    bkg.mask(msk);
    
    image(bkg,0,0);

return get();

})();

function member(x, y, w, h, link, name, ts){
    noFill();
    stroke(0);
    strokeWeight(5);
    rectMode(CENTER);
    rect(x, y, w, h, 10, 0, 10, 0);
    
    fill(0);
    textSize(ts);
    text(name, x, y);
    
    if(mouseX>x-w/2&&mouseX<x+w/2&&mouseY>y-h/2&&mouseY<y+h/2){
        cursor("Pointer");
        
        noStroke();
        fill(0, 100);
        rect(x, y, w, h, 10, 0, 10, 0);
    
        if(clicked){
            println(link);
        }
    }
    
    rectMode(CORNER);
}

function menu(){
    
    
    fill(0, 47, 255);
    textSize(56);
    
    //swap out
    //text("Team Capravem", 250, 65);
    
    image(title, 0, -10);
    
    b1.draw();
    b2.draw();
    b3.draw();
    b5.draw();
    
    fill(255);
    textSize(23);
    text("J  O  I  N   T  H  E   D  A  R  K  S  I  D  E", 300, 163);
    
    TypeText();
    
}
function about(){
    
    fill(255);
    textSize(40);
    text("Catholic.\nWrestler.\nAspiring Author.\nCoder.\nCaptain.\nLongtreader.", 300, 300);
    
    b4.draw();
    
}
function Team(){
    b4.draw();
    
    textSize(30);
    fill(255);
    text("Post a single period (.)\nin the thread entitled SUBSCRIBE HERE'.", 300, 300);
    
}
function scores(){
    b4.draw();
    
    fill(255);
    textSize(30);
    text("Awesome Content.\nJust do it.\nYou won't regret it.", 300, 300);
   
    
}
function Join(){
    b4.draw();
    
    fill(255);
    textSize(30);
    text("TOP PROJECTS:\nAVATAR WAR\nMountain Pass\nChaos Racer\nAQ 2\nDanger Zone\n\n\nCOMING SOON:\nFlickering Stone\nQuest of the Ring\n", 300, 300);
   
}

draw = function() {
    textAlign(CENTER, CENTER);
    textFont(createFont("Trebuchet MS Bold"));
    graphic();
    cursor(ARROW);
    switch(scene){
        case "menu":
            menu();
        break;
        case "about":
            about();
        break;    
        case "team":
            Team();
        break;    
        case "scores":
            scores();
        break;  
        case "join":
            Join();
        break;    
    
    }
    
    if(Trans.run){
        trans();
    }
    
    //background(255);
    
    clicked = false;
};
mouseClicked = function(){
    clicked = true;    
};
