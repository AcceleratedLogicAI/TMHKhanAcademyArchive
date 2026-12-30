// based on a beesandbombs tweet

var x=[90,-90];     // circle centers
var y=[30,-30];
var c=[360,0];      // count
var a=[0,-540];     // angle
var x3=[[],[],[],[],[],[]]; // shape points
var y3=[[],[],[],[],[],[]];
var x2,y2;
var c2=0;
var f=false;        // splice flag
var gf=true;        
noFill();
strokeWeight(2);
colorMode(HSB);
draw = function() {
    background(0, 255, 0);
    translate(200,200);
    rotate(c2);
    for (var k=0; k<6; k++) {
        beginShape();
        stroke(k*42.5,255,255);
        for (var j=0; j<x3[k].length; j++) {
            vertex(x3[k][j],y3[k][j]);
        }
        endShape();
    }
    for (var i=0; i<x.length; i++) {
        stroke(255,0,255);
        ellipse(x[i],y[i],60,60);
        for (var k=0; k<6; k++) {
            x2=x[i]+cos(a[i]+k*60)*30;
            y2=y[i]+sin(a[i]+k*60)*30;
            fill(k*42.5,255,255);
            noStroke();
            ellipse(x2,y2,6,6);
            noFill();
        }
        if (gf) {
            if (i===0) {
                for (var k=0; k<6; k++) {
                    x2=x[i]+cos(a[i]+k*60)*30;
                    y2=y[i]+sin(a[i]+k*60)*30;
                    x3[k].push(x2); 
                    y3[k].push(y2);
                    if (f) {x3[k].splice(0,1); y3[k].splice(0,1);}
                }
            }
            if (c[i]<180) {x[i]+=1;}
            if (c[i]>=180 && c[i]<360) {
                x[i] = 90+cos(c[i]-270)*30;
                y[i] = sin(c[i]-270)*30;
                c[i]+=1;
            }
            if (c[i]>=360 && c[i]<540) {x[i]-=1;}
            if (c[i]>=540 && c[i]<720) {
                x[i] = -90+cos(c[i]-450)*30;
                y[i] = sin(c[i]-450)*30;
                c[i]+=1;
            }
            c[i]+=1;
            a[i]+=2;
            if (c[i]>=720) {c[i]=0; f=true;}
        }
    }
    stroke(255,0,255);
    line(-90,0,90,0);
    if (gf) {c2-=0.5;}
    resetMatrix();
};
mouseClicked = function() {gf=!gf;};

/*************************************************
colorMode(HSB);
var a=[];
for (var i=5; i<180; i+=10) {a.push(i);}
var r=120;
strokeWeight(5);
draw = function() {
    background(255, 0, 0);
    for (var i=0; i<a.length; i++) {
        stroke(i*10, 255, 255);
        line(200+cos(a[i])*r,200+sin(a[i])*r,200+cos(-5-i*10)*r,200+sin(-5-i*10)*r);
        a[i]-=1;
    }
};
*/

/****************************************************
var r=[], a=[], s=[], l=[];
var t=150;
var c=1;
if (random(2)<1) {c=-c;}
for (var i=0; i<360; i+=1) {
    r.push(0);                  // radius
    a.push(i);                  // angle
    s.push(1);                  // speed
    l.push(t);                  // limit
    if (i%45===0) {c=-c;}
    t+=c;
}
noStroke();
fill(250, 218, 250);

draw = function() {
    background(0, 0, 0);
    beginShape();
    for (var i=0; i<r.length; i++) {
        vertex(200+cos(a[i])*r[i],200+sin(a[i])*r[i]);
        if (c<1195) {r[i]+=s[i];}
        if (abs(r[i])>l[i]) {s[i]=-s[i];}
    }
    endShape();
    c++;
};
*/


/**********************************************
var a=[0,225,244,270,296,315,334,0,26,45,64,90,116,135,154,180,206,225,270,315,0,45,90,135,180];
var r=[0,12,9,9,9,12,9,9,9,12,9,9,9,12,9,9,9,5,4,5,4,5,4,5,4];   
var s=[0,0.58,0.46,0.41,0.46,0.58,0.46,0.41,0.46,0.58,0.46,0.41,0.46,0.58,0.46,0.41,0.46,0.29,0.205,0.29,0.205,0.29,0.205,0.29,0.205];
//for (var i=0; i<s.length; i++) {s[i] = s[i]/2;}
var c=0;
var gf=false;
rectMode(CENTER);
frameRate(60);
draw = function() {
    background(255, 255, 255);
    translate(200,200);
    stroke(0, 0, 0);
    noFill();
    rect(0,0,125,125);
    //rect(0,0,25,25);    
    noStroke();
    
    for (var i=0; i<a.length; i++) {
        if (i%2===0) {fill(0, 0, 255);} else {fill(255, 0, 0);}
        rect(cos(a[i])*r[i],sin(a[i])*r[i],5+c/5,5+c/5); //5?
        if (gf) {r[i]+=s[i];}
    }
    
    if (gf) {
        if (c<100) {c++;} else {
            c=0;
            r=[0,12,9,9,9,12,9,9,9,12,9,9,9,12,9,9,9,5,4,5,4,5,4,5,4];
        }
    }
    if (gf && c===100) {gf=false;}
    resetMatrix();
    fill(0, 0, 0);
    text(mouseX,10,10);
    text(mouseY,10,30);
};
mouseClicked = function() {gf=!gf;};
*/