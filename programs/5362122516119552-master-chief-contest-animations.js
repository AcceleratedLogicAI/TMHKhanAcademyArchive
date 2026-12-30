/**@HOW: Click to go through different animations. In first-person pov,                hold space key to fire. You automatically reload, and if you run out          of rounds, you'll have to cycle through the animations again to reset          your ammo. If you see nothing when you're in first-person pov, that           probably means you're facing backwards.*/
/**
                Condimensions*: Animation
    
         I have completed ≈20% of Khan Academy's 
        'Intro to JS' and have been programming 
                    for ≤11 months.
    
          I'm applying for the Beginner or Intermediate bracket. Would I be somewhere in between?
                       
The video game character Master Chief. Basically what Vexcess did but Halo.
This uses the built-in OpenGL engine and is OOP-heavy, so it could possibly be laggy. Check out the below link to see how it looks at best performance. 

https://www.khanacademy.org/computer-programming/-/4923929771687936

To me this version seems better because the motions seem regular and aren't too fast. To regulate the above program, you'd have to use frameRate, and then the motion would be all jittery.


        
    TODO:
     - set up 3d: check-o, easiest part
     
     - get textures done: checkers
     
     - construct 3d figure and rig: check-a-roni
     
     - animate figure: Check. The following animations are available:
                                 - Running
                                 - Shooting
                                 - First-person pov with HUD and interactivity
                                 - Melee attack/lethal elbowing
                                 - Doing the floss(I was desperate)
       
     - HUD specs: check and mate.
       
     - comment: not doing that now, it's wasting time, will organize later.
     
    *Ha ha. An unintentional edit made by replacing all mentions of the parameter "test" with "dimensions".
*/
//frameRate(75);//regulate the framerate if you want
enableContextMenu();//right click enabled, allows for copying image
smooth();//'cause why not

size(500,600, P2D);//100x100 canvas size glitch

var externals;//as far as I know, this only accesses two properties of externals(externals.context and externals.canvas), so it isn't too against the guidelines. If it's actually damaging site functionality, let me know and i'll comment it out. An alternative to externals.context.drawImage is just the regular image(), but it's laggier.

noStroke();

var mc = [
        "ab-aaaaaaafbabafbabfaaabbbbfff          ",
        "aaaaaaaaaafbabbbbabfaaaaafffff          ",
        "aaaaaaaaaafbabafbabfabbbbbbbbf          ",
        "aaaaaaaaaabaabafbaabbffffffffb          ",
        "aaaaaaaaaafaabbbbaafffffffffff          ",
        "aaaaaaaaaafaabafbaaffbbbbbbbbf          ",
        "aaaaaaaaaaafabafbafabffffffffb          ",
        "aaaaaaaaaabbabbbbabb-affffffa-          ",
        "aaaaaaaaaaababafbaba--aaaaaa--          ",
        "aaaaaaaaaaaaaabbaaaa----------          ",
        "bbbaaaaaaabbbbffbbbbaaaaaaabbb          ",
        "aaabbabbbbffffffffffbbbbabbaaa          ",
        "aaaaabfffffedecccdeaaaaabaaaaa          ",
        "abbbbabfcddeddddddcddcababbbba          ",
        "bffffa-cceedecccccdcccc-affffb          ",
        "abfffa-bccedeeccccdcccb-afffba          ",
        "aabbbbb--ccededdcdccc--bbbbbaa          ",
        "aaaffffbfbbbed--dcbbbabffffaaa          ",
        "-aafaabfbffbf----fbaababaafaa-          ",
        "---affbffbffbfbbfbaabaabffa---          ",
        "                                        ",
        "fa--aaa------aaa--aa-bbb-ffaaaaaaaa     ",
        "fabbaaa------aaabbaa-aaa-ffaaaa   a     ",
        "faaaaaa------aaaaaaabaaaaffaaaa   a     ",
        "faaaaaaa----aaaaaaaabaaaaffaaaa   a     ",
        "faaaaaaafaafaaaaaaaabaaaaffaaaa a a     ",
        "faaaaaafa--afaaaaaaabbaaaffaaaaaaaa     ",
        "faaaaaafbbbbfaaaaaaabbaaaffaaaaafaa     ",
        "fffffffaaffaafffffffbbaaaffaaaaafaa     ",
        "faaaaaaaaaaaaaaaaaaabbaaaff-aaaafaa     ",
        "faaaaaaaabbaaaaaaaaabbbaaf---aafafa     ",
        "aaaaaaaaaaaaaaaaaaaabbbbbf---aaafaaaaaaa",
        "a                  aaaaaaf---afaaafa a a",
        "a                  aaaaaaf---afaaafbfbfb",
        "abbbbbbbbbbbbbbbbbbafaaafff-aafaaafbfbfb",
        "affffffffffffffffffafaaafffaaafaaafbfbfb",
        "a                  aabbbaffaaaf---f     ",
        "a                  abfafbffaaa--f--aaaab",
        "a                  abaaabffaaa-fbf-a  fb",
        "a                  abaaabffaaaafbfaaa fb",
        "aaaaaaaaaaaaaaaaaaaabbbbbffaaaafffaafffb",
        "aaaaaaaaaaaaaaaaaa  baaabffaaaafbfabbbbb",
        "afbbbbbfaa aaaaa a       ffffbbbbba     ",
        "ab-----baaa     aa     aaaaa aaaaa baaaa",
        "ab-----baaa     aa     aaaaa aaaaa bf  a",
        "ab-----baaa     aa     aaaaa aaaaa bf  a",
        "afaaaaafaa aaaaa a     aaaaa aaaaa bfffa",
        "afffffffaa       a     ----- bfbfb bbbbb",
        "aafffffaaa       a                      ",
        "aaafffaaaa       a     aaaaaaaaab  bbbbb",
        "aaaaaaaaaaaaaaaaaa     aaaafffffb  fffff",
        "                       aafffffffb  bbbbb",
        "aabaaaaabaabaaa        abbbbbbbbb  fffff",
        "abfbaaabfaafbaa        ----------  bbbbb",
        "abfbaabfaaaafba        baaaaaaaaa       ",
        "abababfaaaaaafb        bfffffaaaa       ",
        "aabaafaaaaaaaaa        bfffffffaa       ",
        "                       bbbbbbbbba       ",
        "                       ----------       ",
        "                                        ",
    ];//bitmap is 50% created from WalkWorthy's pixel editor, the bitmap and color set were finished by me and the loop for pixel art was done myself.
var mc2 = [
        "faaaaaaabbbaaaaaaaaaaaaaaaaaaaaaaaaaaa  ",
        "bbaaaabbfffbbaaaabba                 a  ",
        "faaabbbaaaffbbbaaaaa bbbbbbbbbbbbbbb a  ",
        "fabbfaaaaaaafffbbaaabfffffffffffffffba  ",
        "bb-bfaaaaaaaaafb-bbaf               fa  ",
        "----bfaaaaaaaab-----------------------  ",
        "-----bfabbbaab------------------------  ",
        "------bb---bb-------------------------  ",
        "bbb-------------bbbbbbbb         bbbbb  ",
        "fffb--bbfffbb--bffffffffbaaaaaaabffffff  ",
        "aaaaaaaaaaaaaaaaaa                      ",
        "aaaaaaaaaaaaaaaaaa                      ",
        "aaaaaaaaaaaaaaaaaa    aaaa aaaaaaaaaa   ",
        "aaaaaaaaaaaaaaaaaa    aaaa aaaaaaaaaa   ",
        "aaaaaaffffffaaaaaa    a--a aaaaaaaaaa   ",
        "aaafff------fffaaa    ---- aaaaaaaaaa   ",
        "fff------------fff    ---- aaaaaaaaaa   ",
        "------------------         aaaaaaaaaa   ",
        "aaaaaaaaaaaaaaaaaa         -aaaaaaaa-   ",
        "aaaaaaaaaaaaaaaaaa         a--aaaa--a   ",
        "ffffbbaaaaaaaabbffff       aaaaaaaaaa   ",
        "fffbaaaffffffaaabfff       aaaaaaaaaa   ",
        "bbbaaaabaaaafaaaabbb       aaaaaaaaaa   ",
        "aaaaaaabaaaafaaaaaaaa                    ",
        "bbbbbbbbaaaafbbbbbbb                    ",
        "                                        ",
        "                                        ",
        "       baaf                             ",
        "       bbbb                             ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
    ];//same with this
var ClrSet = {
        "-" : color(0, 0, 0),//black 
        "a" : color(56, 94, 0),//green 
        "b" : color(14, 77, 0),//drk grn 
        "c" : color(184, 127, 4),//yllow 
        "d" : color(133, 87, 3),//drk yllow 
        "e" : color(222, 160, 27),//brt yllow 
        "f" : color(37.8, 84.6, 0),//mid grn
        " " : color(56, 94, 0)
};
var textures = function(pxsz,btmp){

for(var i = 0; i < btmp.length; i ++) {
for(var j = 0; j < btmp[i].length; j ++) {

fill(ClrSet[btmp[i][j]]);
rect((j*pxsz),(i*pxsz), pxsz, pxsz);
}}};

textures(8,mc);//draw first texture set on canvas
//below is get() for textures
//[
var hdt = {
frnt : get(80,80,80,80),
l : get(0,80,80,80),
bk: get(160,0,80,80),
r : get(160,80,80,80),
tp : get(80,0,80,80)
};

var trso1 = {//upper torso
frnt: get(0,168,160,80),
l:get(0,328,72,80),
bk:get(0,248,160,80),
};

var arm1 = {//top arm segment
frnt:get(200,168,40,88),
sd:get(240,168,40,88),
};
var arm2 = {//lower arm segment
frnt:get(200,256,40,88),
sd:get(240,256,40,88),
};

var sdr = {
frnt:get(0,416,40,40),
l:get(80,416,40,40),
r:get(40,416,40,40),
};

var hnd = {//hand
frnt:get(232,344,40,40),
l:get(280,296,40,40),
bk:get(280,248,40,40),
r:get(280,344,40,40),
btm:get(280,392,40,40),
};


var lg1 = {//top leg segment
frnt:get(160,168,40,88),
bk:arm1.frnt
};

var lg2 = {//lower leg segment
frnt:get(160,256,40,80),
bk:arm2.frnt
};

var ft = {
frnt:get(184,344,40,40),
r:get(184,392,80,40),
bk:get(184,344,40,40),
l:get(184,432,80,40),
};

var dfalt = get(0,0,1,1);
var dfalt2 = get(8,0,1,1);
var dfalt3 = get(16,0,1,1);
background(255);//white-out the whole canvas to draw another texture function
//]first set of textures
//[
textures(8,mc2);//draw a new pixel art to screenshot

var trso2 = {//lower torso
frnt: get(0,0,152,80),
l: get(0,80,72,80),
bk:get(152,0,152,80),
r:get(72,80,72,80),
};

var bpk = {//idk those weird shoulder thingies whose only purpose is to look cool
frnt:get(176,96,32,40),
l: get(216,96,40,88),
r:get(256,96,40,88),
};
var wst1 = get(0,160,160,40);//only need a front texture for waist, don't need to assign a frnt/l/bk/r/tp property name to this anymore
var wst2 = get(56,208,32,24);//same to this.
//]//second set

//image(sdr.r, 200,500);//debugging line to make sure get() was working

var Ed = createGraphics(500,600,WEBGL);//opengl/webgl isn't really any different than p3d; p3d's actually worse. Changing the var name doesn't really affect performance, though- user Noah H. says that P3D, WEBGL, and OPENGL all produce the same output when printed to the console(2).

//we only need one parameter for the below function, since we're using one var to hold each object's attributes with property names. The var name with its properties will be called during this function. Doing this allows us to change the properties of each object later on, similar to variables, but with common parameters. Put simply, we can alter "hd.wth" and "rm1r.wth" at the same time.

Ed.rectp = function(dimensions){
    Ed.pushMatrix();
    
    if(dimensions.stroke!==true){//no stroke if dimensions.stroke!==true
        Ed.noStroke();
        }
    else{Ed.stroke(dimensions.sclr);}//if you want stroke, you'll need to create a custom color for it, like the grey for the gun.
    
    Ed.translate(dimensions.X,dimensions.Y,dimensions.Z);
    
    Ed.rotateX(radians(dimensions.rotX));
    Ed.rotateY(radians(dimensions.rotY));
    Ed.rotateZ(radians(dimensions.rotZ));
    Ed.translate(dimensions.tX,dimensions.tY,dimensions.tZ);//if you want the object to rotate around its center, set all of these parameters to false. Otherwise, these parameters allow to offset the point around which the object rotates, demonstrated in the head object and the arms and legs.
    
        Ed.translate(-dimensions.wth/2,-dimensions.ht/2,dimensions.dth/2);
        Ed.image(dimensions.t1||dfalt,0,0,dimensions.wth,dimensions.ht);
        Ed.rotateY(radians(270));
        Ed.translate(-dimensions.dth,0,0);
        Ed.image(dimensions.t2||dfalt,0,0,dimensions.dth,dimensions.ht);
        
        Ed.translate(0,0,-dimensions.wth);
        Ed.rotateY(radians(270));
        Ed.image(dimensions.t3||dfalt,0,0,dimensions.wth,dimensions.ht);
        
        Ed.rotateY(radians(-270));
        Ed.pushMatrix();
        Ed.translate(dimensions.dth,0);
        Ed.scale(-1,1);
        Ed.image(dimensions.t4||dfalt,0,0,dimensions.dth,dimensions.ht);
        Ed.popMatrix();
        Ed.scale(1,1);
        Ed.rotateX(radians(270));
        Ed.translate(dimensions.dth,0,0);
        Ed.rotateZ(radians(90));
        Ed.translate(-dimensions.wth,0,dimensions.ht);
        Ed.image(dimensions.t5||dfalt,0,0,dimensions.wth,dimensions.dth);
        
        Ed.rotateX(radians(180));
        Ed.translate(0,0,dimensions.ht);
        Ed.image(dimensions.t6||dfalt,0,-dimensions.dth,dimensions.wth,dimensions.dth);
    Ed.popMatrix();

};//a previous custom function for multi-textured rect prism in OpenGL-type engines. Edited about a quarter of it to fit rigging and anim, plus custom stroke.
//[
var b1 = {
X:0,
Y:0,
Z:0,

wth:160,
ht:88,
dth:80,

stroke: false,

rotX:0,
rotY:0,
rotZ: 0,
tX: 0,
tY: 0,
tZ: 0,

t1: trso1.frnt,
t2: trso1.l,
t3: trso1.bk,
t4: trso1.l,
t5: dfalt,
t6: dfalt,
};

var b2 = {
X:b1.X,
Y:b1.Y,
Z:b1.Z,

wth:152,
ht:80,
dth:80,

stroke: false,
rotX:0,
rotY:0,
rotZ: 0,
tX: 0,
tY: b1.ht-7,
tZ: 0,

t1: trso2.frnt,
t2: trso2.l,
t3: trso2.bk,
t4: trso2.r,
t5: dfalt,
t6: dfalt,
};

var wst1 = {
X:b1.X,
Y:b1.Y,
Z:b1.Z,
wth:150,
ht:55,
dth:80,
stroke:false,
rotX:0,
rotY:0,
rotZ: 0,
tX:0,
tY:b1.ht+b2.ht*0.75,
tZ:0,

t1:wst1,
t2:dfalt,
t3:wst1,
t4:dfalt,
t5:dfalt,
t6:dfalt
};

var wst2 = {
X:b1.X,
Y:b1.Y,
Z:b1.Z,
wth:56,
ht:49,
dth:76,
stroke:false,
rotX:0,
rotY:0,
rotZ: 0,
tX:0,
tY:b1.ht+b2.ht+wst1.ht*0.28,
tZ: 0,
t1:wst2,
t2:dfalt,
t3:wst2,
t4:dfalt,
t5:dfalt,
t6:dfalt
};

var rm1r = {
X : 0,
Y : 0,
Z : 0,
wth : 50,
ht : 110,
dth : 50,
stroke:false,
rotX : 0,
rotY: 0,
rotZ: 0,
tX : 0,
tY : 27.5,
tZ : 0,

t1 : arm1.frnt,
t2 : dfalt,
t3 : dfalt,
t4 : arm1.sd,
t5 : dfalt,
t6 : dfalt,
};

var rm2r = {
X : 0,
Y : rm1r.ht,
Z : 0,
wth : 50,
ht : 110,
dth : 50,
stroke:false,
rotX : 0,
rotY: 0,
rotZ: 0,

tX : 0,
tY : 27.5,
tZ : 0,

t1 : arm2.frnt,
t2 : dfalt,
t3 : dfalt,
t4 : arm2.sd,
t5 : dfalt,
t6 : dfalt,
};

var handr = {
X : 0,
Y : rm1r.ht,
Z : 0,
wth : rm2r.wth,
ht : rm2r.wth,
dth : rm2r.wth,
stroke:false,
rotX : 0,
rotY: 0,
rotZ: 0,

tX : 0,
tY : rm2r.ht*0.65+35.5,
tZ : 0,

t1 : hnd.l,
t2 : hnd.bk,
t3 : hnd.r,
t4 : hnd.frnt,
t5 : hnd.btm,
t6 : dfalt,
};

var rm1l = {
X : 0,
Y : 0,
Z : 0,
wth : 50,
ht : 110,
dth : 50,
stroke:false,
rotX : 0,
rotY: 0,
rotZ: 0,
tX : 0,
tY : 27.5,
tZ : 0,

t1 : arm1.frnt,
t2 : arm1.sd,
t3 : dfalt,
t4 : dfalt,
t5 : dfalt,
t6 : dfalt,
};

var rm2l = {
X : 0,
Y : rm1r.ht,
Z : 0,
wth : 50,
ht : 110,
dth : 50,
stroke:false,
rotX : 0,
rotY: 0,
rotZ: 0,

tX : 0,
tY : 27.5,
tZ : 0,

t1 : arm2.frnt,
t2 : arm2.sd,
t3 : dfalt,
t4 : dfalt,
t5 : dfalt,
t6 : dfalt,
};

var handl = {
X : 0,
Y : rm1r.ht,
Z : 0,
wth : rm2r.wth,
ht : rm2r.wth,
dth : rm2r.wth,
stroke:false,
rotX : 0,
rotY: 0,
rotZ: 0,

tX : 0,
tY : rm2r.ht*0.65+35.5,
tZ : 0,

t1 : hnd.r,
t2 : hnd.frnt,
t3 : hnd.l,
t4 : hnd.bk,
t5 : hnd.btm,
t6 : dfalt,
};

var lg1l =  {
X : 0,
Y : 0,
Z : 0,
wth : 50,
ht : 110,
dth : 62.5,
stroke:false,
rotX : 0,
rotY: 0,
rotZ: 0,

tX : 0,
tY : 27.5,
tZ : 0,

t1 : lg1.frnt,
t2 : 0,
t3 : lg1.bk,
t4 : 0,
t5 : 0,
t6 : dfalt3,
};

var lg2l =  {
X : 0,
Y : lg1l.ht,
Z : 0,
wth : 50,
ht : 110,
dth : 54.5,
stroke:false,
rotX : 0,
rotY: 0,
rotZ: 0,

tX : 0,
tY : 27.5,
tZ : 0,

t1 : lg2.frnt,
t2 : 0,
t3 : lg2.bk,
t4 : 0,
t5 : 0,
t6 : 0,
};

var footl = {
X : 0,
Y : lg1l.ht,
Z : 0,
wth : 50,
ht : 50,
dth : 100,
stroke:false,
rotX : 0,
rotY: 0,
rotZ: 0,

tX : 0,
tY : lg2l.ht*0.65+27.5,
tZ : 20,

t1 : ft.frnt,
t2 : ft.l,
t3 : ft.bk,
t4 : ft.r,
t5 : dfalt3,
t6 : dfalt,};

var lg1r =  {
X : 0,
Y : 0,
Z : 0,
wth : 50,
ht : 110,
dth : 62.5,
stroke:false,
rotX : 0,
rotY: 0,
rotZ: 0,

tX : 0,
tY : 27.5,
tZ : 0,

t1 : lg1.frnt,
t2 : 0,
t3 : lg1.bk,
t4 : 0,
t5 : 0,
t6 : dfalt3,
};

var lg2r =  {
X : 0,
Y : lg1l.ht,
Z : 0,
wth : 50,
ht : 110,
dth : 54.5,
stroke:false,
rotX : 0,
rotY: 0,
rotZ: 0,

tX : 0,
tY : 27.5,
tZ : 0,

t1 : lg2.frnt,
t2 : 0,
t3 : lg2.bk,
t4 : 0,
t5 : 0,
t6 : 0,
};

var footr = {
X : 0,
Y : lg1l.ht,
Z : 0,
wth : 50,
ht : 50,
dth : 100,
stroke:false,
rotX : 0,
rotY: 0,
rotZ: 0,

tX : 0,
tY : lg2l.ht*0.65+27.5,
tZ : 20,

t1 : ft.frnt,
t2 : ft.l,
t3 : ft.bk,
t4 : ft.r,
t5 : dfalt3,
t6 : dfalt,};

var hd = {
X : 0,
Y : b1.Y-b1.ht/2-2,
Z : 0,
wth : 80,
ht : 80,
dth : 80,
stroke:false,
rotX : -5,
rotY: 0,
rotZ: 0,
tX : 0,
tY : -40||-hd.ht/2,
tZ : 4,

t1 : hdt.frnt,
t2 : hdt.l,
t3 : hdt.bk,
t4 : hdt.r,
t5 : dfalt,
t6 : hdt.tp,

};

var capl = {
X : hd.X,
Y : hd.Y,
Z : hd.Z,

ht : 8,
wth : 32.375,
dth: 17,


stroke : !true,

rotX:0,
rotY:hd.rotY+26,
rotZ: hd.rotZ,
tX : 0,
tY : -hd.ht/1.1,
tZ : hd.dth/1.6,

t1 : dfalt2,
t2 : dfalt2,
t3 : dfalt,
t4 : dfalt,
t5 : dfalt,
t6 : dfalt,

};

var capr = {
X : hd.X,
Y : hd.Y,
Z : hd.Z,
wth : capl.wth,
ht : capl.ht,
dth: capl.dth,

stroke : capl.stroke,

rotX:0,
rotY:-capl.rotY,
rotZ: hd.rotZ,
tX : -capl.tX,
tY : capl.tY,
tZ : capl.tZ,

t1 : dfalt2,
t2 : dfalt,
t3 : dfalt,
t4 : dfalt2,
t5 : dfalt,
t6 : dfalt,
};
var chn = {
X : hd.X,
Y : hd.Y,
Z : hd.Z,
wth : 22,
ht : 12,
dth: 25,

stroke : true,
sclr : color(0),
rotX: hd.rotX,
rotY: hd.rotY,
rotZ: hd.rotZ,
tX : 0,
tY : -hd.ht/22,
tZ : hd.wth/2,

t1 :hd.frnt,
t2 :dfalt,
t3 :dfalt,
t4 :dfalt,
t5 :dfalt,
t6 :dfalt,
};

var cl = {
X : hd.X,
Y : hd.Y,
Z : hd.Z,
wth : 32.375,
ht : 14,
dth: 18,

stroke : chn.stroke,
sclr : color(0),
rotX: 0,
rotY: 28,
rotZ: hd.rotZ,
tX : 0,
tY : hd.tY+34,
tZ : hd.wth/1.8,

t1 :dfalt,
t2 :dfalt,
t3 :dfalt,
t4 :dfalt,
t5 : dfalt,
t6 : dfalt,
};

var cr = {
X : hd.X,
Y : hd.Y,
Z : hd.Z,
wth : cl.wth,
ht : cl.ht,
dth: cl.dth,

stroke : cl.stroke,
sclr : color(0),
rotX: -cl.rotX,
rotY: -cl.rotY,
rotZ: hd.rotZ,
tX : -cl.tX,
tY : cl.tY,
tZ : cl.tZ,

t1 :dfalt,
t2 :dfalt,
t3 :dfalt,
t4 :dfalt,
t5 :dfalt,
t6 :dfalt,
};

var bkr = {
X : b1.X,
Y : b1.Y,
Z : b1.Z,
wth : 32,
ht : 110,
dth: 50,

stroke : !false,
sclr : color(0),
rotX: -30,
rotY: 0,
rotZ: 0,
tX : -b1.wth/2.65,
tY : 5,
tZ : -40*0.8,

t1 :dfalt,
t2 :bpk.l,
t3 :dfalt,
t4 :bpk.r,
t5 :dfalt,
t6 :bpk.frnt,
};
var bkl = {
X : b1.X,
Y : b1.Y,
Z : b1.Z,
wth : bkr.wth,
ht : bkr.ht,
dth: bkr.dth,

stroke : bkr.stroke,
sclr : bkr.sclr,
rotX: -30,
rotY: 0,
rotZ: 0,
tX : -bkr.tX,
tY : bkr.tY,
tZ : bkr.tZ,

t1 :dfalt,
t2 :bpk.l,
t3 :dfalt,
t4 :bpk.r,
t5 :dfalt,
t6 :bpk.frnt,
};

var shl= {
X : 0,
Y : 0,
Z : 0,
wth : 60,
ht : 60,
dth: 60,

stroke : false,

rotX: 0,
rotY: 0,
rotZ: 0,
tX : 0,
tY : 0,
tZ : 0,

t1 :sdr.r,
t2 :sdr.frnt,
t3 :sdr.l,
t4 :dfalt,
t5 :dfalt,
t6 :dfalt,
};
var shr = {
X : 0,
Y : 0,
Z : 0,
wth : 60,
ht : 60,
dth: 60,

stroke : false,

rotX: 0,
rotY: 0,
rotZ: 0,
tX : 0,
tY : 0,
tZ : 0,

t1 :sdr.l,
t2 :dfalt,
t3 :sdr.r,
t4 :sdr.frnt,
t5 :dfalt,
t6 :dfalt,};

var gnh = {
X : 0,
Y : rm1r.ht,
Z : 0,
wth : 10,
ht : 25,//=dth
dth: 55,//=ht

stroke : !false,
sclr : color(100),
rotX: 0,
rotY: 0,
rotZ: 0,
tX : 0,
tY : rm2r.ht*0.65+27.5,
tZ : 0,

t1 :dfalt3,
t2 :dfalt3,
t3 :dfalt3,
t4 :dfalt3,
t5 :dfalt3,
t6 :dfalt3,
};

var gnbk = {
X : 0,
Y : rm1r.ht,
Z : 0,
wth : 20,
ht : 95,//=dth
dth: 35,//=ht

stroke : !false,
sclr : color(100),
rotX: 0,
rotY: 0,
rotZ: 0,
tX : 0,
tY : gnh.tY+8,
tZ : gnh.dth/1.25,

t1 :dfalt3,
t2 :dfalt3,
t3 :dfalt3,
t4 :dfalt3,
t5 :dfalt3,
t6 :dfalt3,
};
var frontbarrel = {
X : 0,
Y : rm1r.ht,
Z : -5,
wth : 7,
ht : 25,//=dth
dth: 7,//=ht

stroke : !false,
sclr : color(100),
rotX: 0,
rotY: 0,
rotZ: 0,
tX : 0,
tY : gnh.tY+182,
tZ : gnh.dth/1.06,

t1 :dfalt3,
t2 :dfalt3,
t3 :dfalt3,
t4 :dfalt3,
t5 :dfalt3,
t6 :dfalt3,
};
var ammo = 32;
var rounds = 30;
Ed.barrel = function(gun){
    Ed.pushMatrix();
    var gy = rm2l.ht+gnbk.ht-gnbk.tY/2;
    Ed.stroke(100);
    Ed.fill(0);
    Ed.translate(gun.tX,gun.tY,gun.tZ);
    Ed.rotateX(radians(gun.rotX));
    Ed.rotateY(radians(gun.rotY));
    Ed.rotateZ(radians(gun.rotZ));
    Ed.pushMatrix();
    Ed.fill(0, 255, 255);
Ed.pushMatrix();
Ed.translate(-10,gy,48);
Ed.rotateX(radians(90));
Ed.image(dfalt3, 0, 0, gnbk.wth,gnbk.dth);
Ed.popMatrix();
Ed.translate(3,gy-10,72);
Ed.rotateX(radians(90));
Ed.rotateZ(radians(180));
Ed.textFont(createFont("agency fb"),20);
Ed.text(ammo, 0, 0);
Ed.fill(0);
Ed.popMatrix();
Ed.beginShape();
Ed.vertex(-gnbk.wth/2-1, gy, rm2l.dth/0.6);
Ed.vertex(gnbk.wth/2+1, gy, rm2l.dth/0.6);
Ed.vertex(gnbk.wth/2+1, gy, rm2l.dth/1.9);
Ed.vertex(-gnbk.wth/2-1, gy, rm2l.dth/1.9);
Ed.endShape();
Ed.beginShape();
Ed.vertex(-gnbk.wth/2-1, gy, rm2l.dth/1.9);
Ed.vertex(-gnbk.wth/2-1, gy+90, rm2l.dth/1.9);
Ed.vertex(gnbk.wth/2+1, gy+90, rm2l.dth/1.9);
Ed.vertex(gnbk.wth/2+1, gy, rm2l.dth/1.9);
Ed.endShape();
Ed.beginShape();
Ed.vertex(gnbk.wth/2+1, gy, rm2l.dth/0.6);
Ed.vertex(-gnbk.wth/2-1, gy, rm2l.dth/0.6);
Ed.vertex(-gnbk.wth/2-1, gy+70, rm2l.dth/0.6);
Ed.vertex(gnbk.wth/2+1, gy+70, rm2l.dth/0.6);
Ed.endShape();
Ed.beginShape();
Ed.vertex(-gnbk.wth/2-1, gy+115, (rm2l.dth/0.6)*0.75);
Ed.vertex(gnbk.wth/2+1, gy+115, (rm2l.dth/0.6)*0.75);
Ed.vertex(gnbk.wth/2+1, gy+70, rm2l.dth/0.6);
Ed.vertex(-gnbk.wth/2-1, gy+70, rm2l.dth/0.6);
Ed.endShape();
Ed.beginShape();
Ed.vertex(gnbk.wth/2+1, gy+115, (rm2l.dth/0.6)*0.75);
Ed.vertex(-gnbk.wth/2-1, gy+115, (rm2l.dth/0.6)*0.75);
Ed.vertex(-gnbk.wth/2-1, gy+115, (rm2l.dth/0.6)*0.5);
Ed.vertex(gnbk.wth/2+1, gy+115, (rm2l.dth/0.6)*0.5);
Ed.endShape();
Ed.beginShape();
Ed.vertex(-gnbk.wth/2-1, gy+115, (rm2l.dth/0.6)*0.5);
Ed.vertex(gnbk.wth/2+1, gy+115, (rm2l.dth/0.6)*0.5);
Ed.vertex(gnbk.wth/2+1, gy+90, (rm2l.dth/1.9));
Ed.vertex(-gnbk.wth/2-1, gy+90, (rm2l.dth/1.9));
Ed.endShape();
Ed.beginShape();
Ed.vertex(-gnbk.wth/2-1, gy, rm2l.dth/0.6);
Ed.vertex(-gnbk.wth/2-1, gy+70, rm2l.dth/0.6);
Ed.vertex(-gnbk.wth/2-1, gy+115, (rm2l.dth/0.6)*0.75);
Ed.vertex(-gnbk.wth/2-1, gy+115, (rm2l.dth/0.6)*0.5);
Ed.vertex(-gnbk.wth/2-1, gy+90, rm2l.dth/1.9);
Ed.vertex(-gnbk.wth/2-1, gy, rm2l.dth/1.9);
Ed.endShape();
Ed.beginShape();
Ed.vertex(gnbk.wth/2+1, gy, rm2l.dth/0.6);
Ed.vertex(gnbk.wth/2+1, gy+70, rm2l.dth/0.6);
Ed.vertex(gnbk.wth/2+1, gy+115, (rm2l.dth/0.6)*0.75);
Ed.vertex(gnbk.wth/2+1, gy+115, (rm2l.dth/0.6)*0.5);
Ed.vertex(gnbk.wth/2+1, gy+90, rm2l.dth/1.9);
Ed.vertex(gnbk.wth/2+1, gy, rm2l.dth/1.9);
Ed.endShape();
Ed.popMatrix();

};

var gun = {
tX:0,
tY:gnh.tY+10.5,
tZ:0,
rotX:0,
rotY:0,
rotZ:0,
};//]sizes, rotation points, and textures of body parts

var rotr, rotl, rotX, rotY,armlrY=0, armlrZ=0,armrrY=0, armrrZ=0, lgr, lgl, shoot=0.5, mode=0, waistrot=0;//placeholder vars

//[
Ed.armR = function(ARrotX,ARrotY,ARrotZ){
Ed.pushMatrix();
Ed.translate(b1.wth*0.65,0,0);
Ed.rotateX(radians(ARrotX));
Ed.rotateY(radians(ARrotY));
Ed.rotateZ(radians(ARrotZ));
Ed.rectp(shr);
Ed.rectp(rm1r);
Ed.rectp(rm2r);
Ed.rectp(handr);
Ed.popMatrix();
};
Ed.armL = function(ALrotX,ALrotY,ALrotZ){
Ed.pushMatrix();
Ed.translate(-b1.wth*0.65,0,0);
Ed.rotateX(radians(ALrotX));
Ed.rotateY(radians(ALrotY));
Ed.rotateZ(radians(ALrotZ));
Ed.rectp(shl);
Ed.rectp(rm1l);
Ed.rectp(rm2l);
Ed.rectp(handl);
Ed.rectp(gnh);
Ed.rectp(gnbk);
Ed.rectp(frontbarrel);
Ed.barrel(gun);
Ed.popMatrix();
Ed.fill(255);

};

Ed.legL = function(LLrotX,LLrotY,LLrotZ){
Ed.pushMatrix();
Ed.translate(-b1.wth*0.32,b1.ht*2.25,0);
Ed.rotateX(radians(LLrotX));
Ed.rotateY(radians(LLrotY));
Ed.rotateZ(radians(LLrotZ));
Ed.rectp(lg1l);
Ed.rectp(lg2l);
Ed.rectp(footl);
Ed.popMatrix();
};
Ed.legR = function(LRrotX,LRrotY,LRrotZ){
Ed.pushMatrix();
Ed.translate(b1.wth*0.32,b1.ht*2.25,0);
Ed.rotateX(radians(LRrotX));
Ed.rotateY(radians(LRrotY));
Ed.rotateZ(radians(LRrotZ));
Ed.rectp(lg1r);
Ed.rectp(lg2r);
Ed.rectp(footr);
Ed.popMatrix();
};
Ed.helm = function(){
Ed.pushMatrix();
Ed.rectp(hd);
Ed.rectp(capl);
Ed.rectp(capr);
Ed.rectp(cl);
Ed.rectp(cr);
Ed.rectp(chn);
Ed.popMatrix();
};

Ed.torso = function(trotX,trotY,trotZ){
Ed.rotateX(radians(trotX));
Ed.rotateY(radians(trotY));
Ed.rotateZ(radians(trotZ));
Ed.rectp(b1);
Ed.rectp(b2);
Ed.rectp(bkr);
Ed.rectp(bkl);
if(mode!==2){
Ed.helm();}
Ed.armR(rotr,armrrY,armrrZ);
Ed.armL(rotl,armlrY,armlrZ);
Ed.pushMatrix();
Ed.rotateY(radians(waistrot));
Ed.legL(lgl,0,0);
Ed.legR(lgr,0,0);
Ed.rectp(wst1);
Ed.rectp(wst2);
Ed.popMatrix();
};//calls all of the above functions
//]functions putting those objects together to create body pieces

var cmnstngs = [
function(){
rm2r.rotY = rm1r.rotY;
rm2l.rotY = rm1l.rotY;
handr.rotX = rm2r.rotX;
handl.rotX = rm2l.rotX;
gnh.rotX = handl.rotX;
gnbk.rotX = gnh.rotX;
gun.rotX = gnh.rotX;
frontbarrel.rotX = gun.rotX;

gnh.rotY = handl.rotY;
gnbk.rotY = gnh.rotY;
gun.rotY = gnh.rotY;
frontbarrel.rotY = gun.rotY;

gnh.rotZ = handl.rotZ;
gnbk.rotZ = gnh.rotZ;
gun.rotZ = gnh.rotZ;
frontbarrel.rotZ = gun.rotZ;

},//hand attachments
function(){
footl.rotX = lg2l.rotX;
footr.rotX = lg2r.rotX;
footl.rotY = lg2l.rotY;
footr.rotY = lg2r.rotY;
footl.rotZ = lg2l.rotZ;
footr.rotZ = lg2r.rotZ;
},//feet attachments
function(){
capl.rotX=hd.rotX;
capr.rotX=capl.rotX;
cl.rotX=hd.rotX;
cr.rotX=hd.rotX;
chn.rotX=hd.rotX;
capl.rotY=26+hd.rotY;
capr.rotY=-26+hd.rotY;
cl.rotY=26+hd.rotY;
cr.rotY=-26+hd.rotY;
chn.rotY=hd.rotY;
},//head attachments
function(){
rotr=sin(frameCount*7)*75;
rotl=-rotr;
},//main rot vars
];//common attachments and rules that apply to almost all of the settings. we can disable them by not using them in the functions below.
var settings = [
function(){
armlrY = 0;
armlrZ = 0;
armrrY=0;
armrrZ = 0;
handl.rotY = 0;
handr.rotY = 0;
rotY= mouseX;
rotX = -mouseY;//-90;
hd.rotY=0;
lgl = rotr;
lgr = rotl;
hd.rotX+=sin(frameCount*10)*0.5;
rotY-=sin(frameCount*7)*10;
waistrot = 0;
waistrot +=sin(frameCount*7)*10;
if(rotr < 0){rm2r.rotX = 15; lg2r.rotX = -15;}
else{rm2r.rotX = rotr*1.25; lg2r.rotX = rotl*0.75;}
if(rotl < 0){rm2l.rotX = 15; lg2l.rotX = -15;}
else{rm2l.rotX = rotl*1.25; lg2l.rotX = rotr*0.75;}
cmnstngs[0]();
cmnstngs[1]();
cmnstngs[2]();
cmnstngs[3]();
shoot = 0.5;
},//running
function(){
ammo = 32;
rounds = 30;
rotY= mouseX-45;
rotX = -mouseY;
hd.rotY=-15;
lgl = sin(frameCount*7)*75;
lgr = -sin(frameCount*7)*75;
if(lgr > 0){lg2r.rotX = -15;}
else{lg2r.rotX = lgr;}
if(lgl > 0){lg2l.rotX = -15;}
else{lg2l.rotX = lgl;}
armlrZ=75;
armlrY=83;
rm2l.rotX = 90;
rm2r.rotX = 90;
handr.rotY = 90;
handl.rotY = -78;
hd.rotY = 45;
hd.rotX=-15;
cmnstngs[0]();
cmnstngs[1]();
cmnstngs[2]();
rotl=tan(frameCount/0.05)/8;
rotr=45+tan(frameCount/0.05)/8;
waistrot = 45;
shoot+=0.25;
},//shooting
function(){
rotY= mouseX;
rotX = -mouseY*0.05;
lgl = sin(frameCount*7)*75;
lgr = -sin(frameCount*7)*75;
if(lgr > 0){lg2r.rotX = -15;}
else{lg2r.rotX = lgr;}
if(lgl > 0){lg2l.rotX = -15;}
else{lg2l.rotX = lgl;}
armlrZ=75;
armlrY=83;
rm2l.rotX = 90;
rm2r.rotX = 90;
handr.rotY = 90;
handl.rotY = -78;
cmnstngs[0]();
cmnstngs[1]();
cmnstngs[2]();
waistrot = 45;
keyPressed = function(){
if(mode===2){
if(key.code===32 && rounds>0){
rotl=tan(frameCount/0.05)/8;
rotr=45+tan(frameCount/0.05)/8;
shoot+=0.25;
ammo--;
if(ammo<=0){
if(rounds>1){
ammo+=32;}
rounds--;
}
}
}

keyReleased = function(){
shoot = 0.5;
};
};
},//first-person pov
function(){
armlrY = 0;
armlrZ = 0;
armrrY=0;
armrrZ = 0;
rm2r.rotX = 45;
rm2l.rotX = 80;
rotr = sin(frameCount*7)*45;
handl.rotY = 0;
handr.rotY = 0;
rotY= mouseX;
rotX = -mouseY;//-90;
hd.rotY=0;
hd.rotX = 0;
hd.rotY=sin(frameCount*7)*45;
lgl = 0;
lgr = 0;
rotY-=sin(frameCount*7)*45;
lg2l.rotX = 0;
lg2r.rotX = 0;
waistrot = 0;
waistrot +=sin(frameCount*7)*45;
if(waistrot<5){
armlrY-=sin(frameCount*7)*75;
fill(255);
Ed.textMode(CENTER);
Ed.textFont(createFont("impact"),50);
Ed.text("POW!", 225,100,100);//well, I had to add something else other than punching
}
rotl=-sin(frameCount*7)*90;
cmnstngs[0]();
cmnstngs[1]();
cmnstngs[2]();
shoot = 0.5;
},//melee attack
function(){
armlrZ=sin(frameCount*12.5)*75;
armlrY =0;
armlrY+=sin(frameCount*5)*25;
armrrZ=sin(frameCount*12.5)*75;
armrrY=0;
armrrY+=sin(frameCount*5)*25;
rotl = 0;
rotr = 0;
rm2r.rotX = 0;
rm2l.rotX = 0;
handl.rotY = 90;
handr.rotY = -90;
rotY= mouseX;
rotX = -mouseY;//-90;
hd.rotX=0;
hd.rotY = 0;
lgl = 0;
lgr = 0;
lg2r.rotX = 0;
lg2l.rotX = 0;
waistrot = 0;
cmnstngs[0]();
cmnstngs[1]();
cmnstngs[2]();
shoot = 0.5;
},//flossing
];//all anims, put into an array of functions

function THIS_IS_SPARTA(){
Ed.pushMatrix();

if(mode!==2){
Ed.translate(250,height/2.5);}//is mode everything but 2?

else{Ed.translate(238,391,478);}//if mode is 2
Ed.torso(rotX,rotY,0);//call the torso function, put placeholder rotate vars in parameters

if(round(shoot)===shoot){ 
Ed.stroke(255,255,0);
Ed.line(155,-24,142,width*6,-24,380);
}//is var shoot a whole number, if so show the gun firing
Ed.popMatrix();
}//Call the torso function and add gunfire.               Get the reference?

draw = function() {
rectMode(CENTER);//center those rects
//scratchpads/colorpicker_overlay
image(getImage("landscapes/lava"),0,0,500,600);
Ed.background(0,75);//transparent background in our p3d canvas, only figure is visible.
THIS_IS_SPARTA();//calling the function defined earlier to draw the body & translate it
settings[mode]();//run a function from the settings array changing placeholder rotation vars to animate the figure.
externals.context.drawImage(Ed.externals.canvas,0,0);//less laggy alternative to using the image method below. It basically saves the cpu from doing the work and forces other sources to do it. I'm a noob, so I have no idea if it uses this website's servers or is hijacking Amazon or something.

//image(Ed,0,0);//the alternative. tell me if I should use this instead.
fill(0, 255, 255,50);
if(mode!==2){
rect(width/2,height*0.92,width,95);

var xgt = width*0.352;//where should the cutout for the fancy "A" be?
var ygt = height*0.89;

var cutout = get(xgt,ygt,28,26);//get() img to paste over the A w/ xgt/ygt vars
fill(255);
textFont(createFont("default"),80);
textAlign(CENTER,CENTER);
text("H  A  L  Ꜿ",width/2,height*0.92);//fancy font
textFont(createFont("arial black"),40);//bold
text("-",420,547);
image(cutout,xgt,ygt);//place the get() image back over the text, making it seem like a piece is missing

}//again, is mode not 2? do this.
else{
stroke(0, 255, 255,100);
beginShape();
vertex(0,20);
vertex(90,60);
vertex(150,70);
vertex(215,43);
vertex(295,43);
vertex(355,70);
vertex(430,60);
vertex(500,20);
vertex(500,0);
vertex(0,0);
endShape();

rect(250,100,200,25);//health bar layer 1
ellipse(90,510,180,180);//map layer 1
stroke(0,255,255);
fill(255);
rect(200,100,150,25);//health bar 2
fill(0,255,255,125);
translate(470,58.125);

beginShape();//gun handle
vertex(0,2);
vertex(-7,-5);
vertex(-14,-5);
vertex(0,8);
endShape();
beginShape();
vertex(0,8);
vertex(8,8);
vertex(12,-5);
vertex(1,-5);
vertex(0,3);
endShape();
resetMatrix();

rect(466,46.875,35,10.32);//stock of gun
translate(-7,2);

beginShape();//barrel
vertex(454.25,32);
vertex(460.25,51.25);
vertex(427.5,51.25);
vertex(405.5,48.25);
vertex(405.5,36.25);
vertex(427.5,32);
endShape(CLOSE);
rect(400,42,10,5);//muzzle
resetMatrix();

noStroke();
fill(0,255,255,50);
arc(90,510,180,180,-140,-40);//fov on map
ellipse(90,510,45,45);//idk another circle where the player is, possibly a damage radius
textFont(createFont("agency fb"),16);
fill(0,255,255);
text(rounds,365,45);//rounds
text("|", 380,45);
for(var empty = 0; empty<34; empty++){
translate(370,75);
fill(200,100);
if(empty<=15){
translate(empty*8,0);
beginShape();
vertex(0,0);
vertex(0,15);
vertex(7.5,15);
vertex(7.5,3.75);
vertex(3.75,0);
vertex(0,3.75);
endShape(CLOSE);
resetMatrix();
}
if(empty>16){
translate(empty*8-144,17);
beginShape();
vertex(0,0);
vertex(0,15);
vertex(7.5,15);
vertex(7.5,3.75);
vertex(3.75,0);
vertex(0,3.75);
endShape(CLOSE);
resetMatrix();
}}//show empty bullet spaces
resetMatrix();
for(var a = 0; a < ammo+1; a++){
translate(370,75);
if(ammo!==0){
fill(0,255,255,100);
if(a<=15){
translate(a*8,0);
beginShape();
vertex(0,0);
vertex(0,15);
vertex(7.5,15);
vertex(7.5,3.75);
vertex(3.75,0);
vertex(0,3.75);
endShape(CLOSE);
resetMatrix();
}
if(a>16){
translate(a*8-136,17);
beginShape();
vertex(0,0);
vertex(0,15);
vertex(7.5,15);
vertex(7.5,3.75);
vertex(3.75,0);
vertex(0,3.75);
endShape(CLOSE);
resetMatrix();
}}
resetMatrix();
}//show ammo available in each round
fill(255,255,0);
ellipse(90,510,12,12);//player indicator
fill(255,0,0);
ellipse(60+sin(frameCount)*5,450,10,10);//enemy
ellipse(110,470,10,10);//enemy
fill(255,100);//reset every fill command
noStroke();
}//if mode is 2, draw first-person HUD
mouseClicked = function(){
mode++;//add to var mode
if(mode>4
){mode=0;}//mose greater than 4, reset
};//mouse clicked.
};
//oh no. this is by far my longest program yet.