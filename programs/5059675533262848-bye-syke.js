/**
 * goodbye guys <3
 * i've had a great time here on KA but i'm leaving now
 * i might come back. probably not tho. i'll checkin for comments sometimes
 * to those who've been here since the beginning way back when i had my other acc
 * thank you so much
 * and to those who are more recent, my old acc is linked below xD go check out my old stuff
 * i've improved a whole lot if you couldnt tell xD
 * i'd suggest hot air balloon if you're going to my old acc. pretty fun simple game
 * i think it was my first completely solo game
 * if you want to comment on any of those projects please drop it in the comments here instead
 * cause i dont have access to that acc anymore lol
 * love you guys <3
 * this is probably the last program I'm ever gonna do on my own, I might come back to finish    * some collabs but till then adios
 * ~NL
 * 
 * old acc: https://www.khanacademy.org/profile/kaid_57704683150812924077033/projects
 * k:https://www.khanacademy.org/computer-programming/you-and-everyone-else/6405189388255232
 * atl: @TimeFlow
 * 
 * special thanks to these peeps <3
 * LJE, JLE, LJ, AGnawKneeMouse Coder, Quinn Hardbrook, HB the Pencil, Little Moose,
 * The No Sock Guy, MM, Aussie, Leaf, Fifth, Gray WOlf, SXB, Levi F, Ace, Ace Rogers,
 * Cora L, Annabanana07, Eprony, Silverleaf, Leafers1234, CBF, jfsh, PFP, Virtuosa,
 * Vexcess, Sax Man, kiaantolia.
**/
background(0);
fill(255);
stroke(255);
beginShape();
vertex(337,316);
bezierVertex(337,316,368,300,383,283);
bezierVertex(391,273,390,263,386,256);
bezierVertex(381,250,367,248,364,252);
bezierVertex(359,257,353,261,348,268);
bezierVertex(345,258,340,245,328,239);
bezierVertex(315,236,307,244,308,258);
bezierVertex(312,275,322,297,336,314);
endShape();
beginShape();
vertex(267,320);
bezierVertex(267,320,243,310,228,296);
bezierVertex(216,282,214,274,214,267);
bezierVertex(216,262,221,257,228,257);
bezierVertex(238,259,249,266,254,270);
bezierVertex(256,260,264,250,272,243);
bezierVertex(276,242,281,241,288,247);
bezierVertex(291,253,292,265,289,274);
bezierVertex(284,290,276,304,268,318);
endShape();
var shp = get();
background(0, 0, 0);
noStroke();
randomSeed(0);
for(var i = 0; i < 22; i ++){
for(var j = 0; j < 31; j ++){
    var a = random(50);
fill(64, 64, 64);
    ellipse(i*30,-285+i*15+j*30,a+2,a+2);
}
}
randomSeed(0);
for(var i = 0; i < 22; i ++){
for(var j = 0; j < 31; j ++){
    var a = random(50);
fill(31, 31, 31);
    ellipse(i*30,-285+i*15+j*30,a,a);
}
}
background(255);
var a = 0;
var b = 0;
var c = 0;
var d = 0;
fill(0,4);
for(var i = 0; i < 799; i ++){
    a += random(3.5);
    b += random(4);
    c += random(1);
    d += random(1.4);
    bezier(650,a,400,b,200,c,-50,d);
}
stroke(200);
noFill();
beginShape();
vertex(211,230);
vertex(201,290);
bezierVertex(201,290,232,269,253,222);
bezierVertex(244,266,216,301,205,318);
bezierVertex(238,297,260,277,277,234);
bezierVertex(277,265,263,313,243,347);
bezierVertex(276,311,303,259,314,205);
bezierVertex(297,316,296,346,281,357);
bezierVertex(320,320,340,247,336,187);
bezierVertex(337,280,332,306,320,330);
bezierVertex(349,291,356,261,359,236);
bezierVertex(364,282,364,304,355,326);
bezierVertex(377,276,380,250,383,236);
endShape();
stroke(255,0,0);
noFill();
beginShape();
vertex(337,316);
bezierVertex(337,316,368,300,383,283);
bezierVertex(391,273,390,263,386,256);
bezierVertex(381,250,367,248,364,252);
bezierVertex(359,257,353,261,348,268);
bezierVertex(345,258,340,245,328,239);
bezierVertex(315,236,307,244,308,258);
bezierVertex(312,275,322,297,336,314);
endShape();
beginShape();
vertex(267,320);
bezierVertex(267,320,243,310,228,296);
bezierVertex(216,282,214,274,214,267);
bezierVertex(216,262,221,257,228,257);
bezierVertex(238,259,249,266,254,270);
bezierVertex(256,260,264,250,272,243);
bezierVertex(276,242,281,241,288,247);
bezierVertex(291,253,292,265,289,274);
bezierVertex(284,290,276,304,268,318);
endShape();
var txture = get();
if(txture){
    txture.mask(shp);
}
var axt = [];
var byu = [];
noStroke();
textAlign(CENTER,CENTER);
textFont(createFont('Arial Black'));
background(0,0);
fill(47);
textSize(100);
//text("I miss you",300,100);
textSize(90);
//text("#NeverForgotten",300,500);
fill(255, 255, 255);
textSize(105);
text("NL",250,300);
text("___",250,300);
for(var i = 0; i < 600; i ++){
    axt.push(get(0,i,600,1));
}
background(0,0);
for(var i = 0; i < 599; i ++){
    image(axt[i],sin(i*3)*5,i);
}
for(var i = 0; i < 600; i ++){
    byu.push(get(i,0,1,600));
}
background(0,0);
    for(var i = 0; i < 599; i ++){
        image(byu[i],i,sin(i*3)*5);
    }
filter(BLUR,1);
random();
var img = get();
background(255);
fill(0);
rect(250,130,600,340);
var out = get();
background(0);
var In = get();
if(In){
    In.mask(out);
}
background(0,0);
//haha
image(In,0,0);
filter(BLUR,10);
var cover = get();
background(0);
a = 0;
b = 0;
c = 0;
d = 0;
stroke(255,15);
fill(255,1);
for(var i = 0; i < 799; i ++){
    a += random(3.5);
    b += random(4);
    c += random(2);
    d += random(1.4);
    bezier(650,a,400,b,200,c,-50,d);
}
image(txture,0,0);
stroke(64, 64, 64);
noStroke();
for (var x = 0; x < width; x += 2) {
	for (var y = 0; y < height; y += 2) {
		fill(255, random(15,40));
		rect(x,y,2,2,1);
	}
}
image(img,450,450,200,200);
enableContextMenu();