//  Khadoom              (4/15)

//  Arrow keys (or wasd) to move, spacebar to shoot, 'm' for map.
//  Get the key and go through the green door - 16 levels.
//  Add this for a bigger canvas:   ?width=600&height=500 
//  'r' for restart level if stuck by columns

//  If it's hanging, try clicking the button to turn the sound off.


var w2 = width/2;
var h2 = height/2;
textAlign(CENTER, TOP);
imageMode(CENTER);
translate(w2,h2);

var dlv = 1;    // difficulty level: 1 easy, 2 medium, 3 hard, 4 extreme
var lv = 0;     // level

var ojs = getImage("avatars/orange-juice-squid");
var osm = getImage("avatars/old-spice-man");
var starimg = getImage("cute/Star");
var keyimg = getImage("cute/Key");
var hrt = getImage("space/healthheart");

var soundflag = false;
var sounds  = [getSound("retro/hit1"),
getSound("retro/laser1"),
getSound("rpg/hit-splat"),
getSound("rpg/metal-chime"),
getSound("retro/rumble"),
getSound("retro/thruster-short")];

var intropage = function() {
    fill(0, 0, 0);
    strokeWeight(10);
    stroke(199, 2, 25);
    rect(-w2+5,-h2+5,width-10,height-10);
    noStroke();
    fill(145, 76, 145,150);
    ellipse(-155,-107,45,12);
    ellipse(155,-104,45,12);
    image(ojs,-155,-140,65,70);
    image(osm,155,-140,61,70);
    strokeWeight(4);
    fill(250, 212, 130);
    if (dlv === 1) {stroke(4,186,4);} else {stroke(255, 90, 0);}
    rect(-155,83,70,37,4);
    if (dlv === 2) {stroke(4,186,4);} else {stroke(255, 90, 0);}
    rect(-75,83,70,37,4);
    if (dlv === 3) {stroke(4,186,4);} else {stroke(255, 90, 0);}
    rect(5,83,70,37,4);
    if (dlv === 4) {stroke(4,186,4);} else {stroke(255, 90, 0);}
    rect(85,83,70,37,4);
    if (soundflag) {stroke(4,186,4);} else {stroke(255, 90, 0);}
    rect(18-w2,h2-57,93,33,4);
    stroke(4, 186, 4);
    rect(w2-111,h2-58,86,37,4);
    fill(181, 179, 252);
    textSize(40);
    text("~ Khadoom ~",0,-165);
    textSize(17);
    text("The spacestation has been invaded by aliens.\nGrab the key and go past the green exit door.\nMake it through all sixteen levels to win.\n\nUse the arrow keys (or WASD) to move.\nUse the spacebar to fire the Freeze Ray.\nThe 'm' key will display a map.",0,-90);
    fill(26, 18, 252);
    text("   Easy      Medium       Hard      Extreme",0,92);
    if (soundflag) {text("Sound on",63-w2,h2-51);} else {text("Sound off",63-w2,h2-51);}
    textSize(20);
    text("Go",w2-68,h2-50);
};

var x=[], y=[]; // obstacle/feature/bogey x/y 
var w=[];       // width 
var c=[];       // character (0 wall, 1 key, 2 ceilingspot, 3 column, 8 OSM, 9 squid, 89)
var pd=[];      // pursuit curve direction (-12 to 12) - 99 for random(-20,20)
var psp=[];     // pursuit speed (0 or 1) holding or moving

var rr = h2-10;   // room radius
if (height > width) {rr = w2-10;}
var ix = 0;     // x,y,w,c.. index

// walls
for (var n=-15; n<=360; n+=6) {
    x[ix] = cos(n)*rr;
    y[ix] = sin(n)*rr;
    ix++;
}

var pn = ix;        // first 'non wall' point number 
var exitdoor = round(pn*3/4);   // exit door
var wh = 25;        // wall height (15 - 35)

// define key/column/bogey...
// x position, y position, width, character type, pursuit angle, move/hold

var xy = function(xp,yp,wp,cp,pdp,pspp) {
    x[ix] = xp;
    y[ix] = yp;
    w[ix] = wp;
    if (cp === 89) {c[ix] = floor(random(8,10));} else {c[ix] = cp;}
    if (pdp=== 99) {pd[ix] = random(-20,20);} 
    else if (pdp < -13) {pd[ix] = random(-12,-2);} 
    else if (pdp > 13) {pd[ix] = random(2,12);} 
    else {pd[ix] = pdp;}    
    psp[ix] = pspp;
    ix++;    
};

// define levels...........

var level1 = function() {
    if (random(2) < 1) {xy(-100,-110,0.7,1);}       // key 
    else {xy(100,-110,0.7,1);}
    for (var m = -90; m<=90; m+=90) {               //columns/spots
        for (var n = -90; n<=90; n+=90) {
            if (ix%2 === 1) {xy(m,n,random(0.5,2),2);}
            else {xy(m,n,random(0.5,2),3);}
        }
    }
};

var level2 = function() {
    wh = 30;
    xy(random(-150,150),-80,0.7,1);                 //key
    for (var n=15; n<360; n+=30) {                  //spots
        xy(cos(n)*130,sin(n)*130,1.3,2);
    }
    for (var n=-50; n<=55; n+=100/dlv) {            //OSM/OJS
        xy(n,-170,1,89,99,0); 
    }
    for (var n=-120; n<=125; n+=240/dlv) {
        xy(n,-120,1,89,n/10,1);
    }
};

var level3 = function() {
    wh = 20;
    if (random(2) < 1) {xy(-100,-110,0.7,1);}       // key 
    else {xy(100,-110,0.7,1);}
    for (var m = -90; m<=90; m+=90) {               //columns/spots
        for (var n = -90; n<=90; n+=90) {
            if (ix%2 === 1) {xy(m,n,random(0.5,2),2);}
            else {xy(m,n,random(0.5,2),3);}
        }
    }
    for (var n=-50; n<=55; n+=50/dlv) {             // OSM/OJS
        xy(n,-170,0.9,89,99,0);
    }
    for (var n=-60; n<=65; n+=60/dlv) {
        xy(n,-120,0.9,89,n/5,1);
    }
};

var level4 = function() {
    wh = 30;
    xy(random(-100,100),-70,0.7,1);                 // key 
    for (var n=-10; n<=320; n+=40) {                //spots
        xy(cos(n)*130,sin(n)*130,2,2);
    }
    for (var n=-100; n<=100; n+=20) {               // 'barrier wall' columns
        xy(n,-40,0.9,3);
    }
    for (var m=-170; m<-155; m+=14) {               // OSM/OJS
        for (var n=-50; n<=55; n+=50/dlv) {
            if (m === -170) {xy(n,m,1,89,99,0);}
            else {xy(n,m,1,89,n/5,1);}
        }
    }
    for (var n=-60; n<=65; n+=120/dlv) {
        xy(n,-120,1,89,n/5,1);
    }
};

var level5 = function() {
    wh = 25;
    xy(-(rr-80),-110,0.7,1);                        //key 
    for (var m = -80; m<=80; m+=160) {              //spots
        for (var n = -110; n<=110; n+=220) {
            xy(m,n,1,2);
        }
    }    
    for (var n=-(rr-20); n<=(rr-60); n+=32) {       //barrier wall columns
        xy(n,0,1.7,3);
    }
    for (var m=-70; m<=70; m+=140) {
        for (var n=-(rr-72); n<=(rr-20); n+=32) {
            xy(n,m,1.7,3);
        }
    }
    for (var m=-170; m<0; m+=120) {                 //OSM/OJS
        for (var n=-50; n<=51; n+=100/dlv) {
            xy(n,m,1,89,99,0);
        }
    }
    for (var n=-110; n<=111; n+=220/dlv) {
        xy(n,25,1,89,n/10,1);
    }
};

var level6 = function() {
    wh = 20;
    xy(0,0,0.7,1);                                  //key
    for (var n=20; n<=340; n+=20) {                 //spots
        xy(cos(n)*150,sin(n)*150,1,2);
    }
    for (var n=20; n<=340; n+=20) {                 // 'barrier wall' columns
        xy(cos(n)*100,sin(n)*100,2.1,3);
    }
    for (var m=-170; m<=-10; m+=160) {              // OSM/squid
        for (var n=-50; n<=50; n+=50/(dlv*0.9)) {
            if (ix%2 === 0) {xy(n,m,1,8,99,0);} 
            else {xy(n,m,1,9,99,0);
            }
        }
    }
    for (var n=-60; n<=65; n+=120/dlv) {
        xy(n,50,1,89,n/5,1);
    }
};

var level7 = function() {
    wh = 25;
    xy(0,0,0.7,1);                                  //key
    for (var n=20; n<=340; n+=20) {                 // 'barrier wall' columns
        var rd=random(30,160);
        xy(cos(n)*rd,sin(n)*rd,random(0.5,2),3);
    }
    for (var m=-170; m<=-10; m+=120) {              // OSM/squid
        for (var n=-50; n<=51; n+=50/dlv) {
            if (ix%2 === 0) {xy(n,m,1,8,99,0);} 
            else {xy(n,m,1,9,99,0);
            }
        }
    }
    for (var n=-60; n<=65; n+=120/dlv) {
        xy(n,-10,1,89,n/5,1);
    }
};

var level8 = function() {
    wh = 15;
    xy(0,150,0.7,1);                                //key
    for (var n=-10; n<=320; n+=40) {                //spots
        xy(cos(n)*(110),sin(n)*(110),2,2);
    }
    for (var n=-70; n<=71; n+=(120/3)/dlv) {        //OSM/squid
        xy(cos(n)*(rr+10),sin(n)*(rr+10),1,89,random(-12,0),0);
    }
    for (var n=110; n<=251; n+=(120/3)/dlv) {       
        xy(cos(n)*(rr+10),sin(n)*(rr+10),1,89,random(12),0);
    }
    for (var n=h2; n<=h2+80; n+=(40)/dlv) {        
        xy(cos(270)*n,sin(270)*n,1,89,random(-4,4),0);
    }
};

var level9 = function() {
    wh = 25;
    xy(0,0,0.7,1);                                  //key
    for (var n=-110; n<=240; n+=11) {               //columns
        xy(cos(n)*(140),sin(n)*(140),1.5,3);}
    for (var n=70; n<=400; n+=20) {                     
        xy(cos(n)*(80),sin(n)*(80),1.5,3);}
    for (var n=220; n<=540; n+=30) {                     
        xy(cos(n)*(32),sin(n)*(32),0.7,3);}
    for (var n=162; n<h2-10; n+=21) {
        xy(cos(260)*n,sin(260)*n,0.9,3);
    }
    xy(100,-18,0.8,3);
    xy(116,-23,0.8,3);  
    xy(-16,-44,0.7,3);
    xy(-22,-57,0.7,3);
    if (dlv > 1) {
        for (var n=1; n<=dlv; n++) {                //OSM/squid
            xy(n*16,-180,1,89,random(-12,12),0);
        }
    }
};

// bogey speed (1 - 5) -- based on difficulty level
// 1/2 easy?  2/3 medium?  3/4 hard?  4/5 extreme?
// (1:4000 2:2800 3:2150 4:1750 5:1500 close rate)
var bs = [];       
bs[8]=1; bs[9]=2;
var vx = 0;     // viewer x/y (starting position)
var vy = rr-15;
var va = 270;   // viewer angle
var vf = 50;    // viewer field of view (use for zoom out/in?)
var el = 0;     // eye level
var ssp = 1;    // start speed
var sp = 1;     // speed (0 - 1.5)
var pa = [];    // angle from viewer to x/y point
var dx = [];    // display x
var dt = [];    // display y top 
var db = [];    // display y bottom (same as dt if..);
var dd = [];    // dist from viewer

var md = 11;    // min dist to wall/pillar
var wa = 0;     // wiggle angle for pursuing bogeys
var wi = 0.3;   // wiggle angle inc (0.07?)
var paus = false;
var shoot = false; 
var scnt = 0;       // shoot count
var srcnt = -100;   // shoot rotate count
var sy = 0;         // shoot y pos
var hlth = 100;     // player health
var scr = 0;        // score
var dscr = 0;       // 'display' score

var mapflag = true;
var gotthekey = false;
var endoflevel = false;
var steppedoff = false; // player took a step or a shot
var restartflag = false;    // less scoring if a level is restarted

var cclrr = [0,130,34,130, 90, 60,80,119,133,  0]; // column color r/g/b by level    
var cclrg = [0, 80,77, 30, 10,100,80, 35,  0, 15]; //  or same????????
var cclrb = [0, 20, 2, 10,145,115, 7, 67, 90,155]; // not color(r,g,b) due to shading

var keys=[];
var adv = true;
var advfalse = function() {     // hit a wall or column
    adv = false;
    if (soundflag) {playSound(sounds[0]);}
};

var endoflevelpage = function() {
    fill(247, 196, 108);
    strokeWeight(10);
    stroke(140, 3, 23);
    rect(-w2+5,-h2+5,width-10,height-10); 
    if (lv < 16) {
        strokeWeight(2);
        fill(10, 250, 10);
        rect(w2-111,h2-58,86,37,4);
    }
    fill(74, 2, 74);
    textSize(17);
    textAlign(CENTER, TOP);
    if (lv === 0) {
        text("There are no aliens in the first room.\n\nJust grab the key and run to the green door.\n\nThis is a good time to practice moving around\nthe room and using the Freeze Ray (spacebar).\n\nCheck out the map ('m' key).\n\n(If the game freezes on you, try clicking\nthe button to turn the Sound off.)",0,-127);
    }
    if (lv === 1) {
        text("There will be aliens in this room.\n\nThey can go through walls or any obstacle.\n\nFreeze them with the Freeze Ray (spacebar).\n\nThe Squids are faster, but the\nOldSpiceMen do more damage.\n\nIf they get too close you will lose your health.\n\nYour health indicator is in the top right corner.\n\nGood luck.",0,-147);
        }
    if (lv > 1 && lv < 16) {
        text("Congratulations, you have made it to level "+(lv+1)+".\n\nScore:  "+dscr,0,-40);
    }
    textSize(22);
    if (lv >= 16) {
        textSize(39);
        text("The End\n\nFinal score:  "+dscr,0,-75);
    } else {
        text("Go",w2-68,h2-50);
    }
    //if (dscr < scr) {dscr+=dlv;}   
    if (dscr < scr) {dscr+=5;}  
};

// Recursive call sort from https://www.khanacademy.org/computing/computer-science/algorithms/quick-sort/a/overview-of-quicksort
var partition=function(e, t, n){
    var i=t;
    var swp=function(e,t,n){var tt=e[t];e[t]=e[n];e[n]=tt;};
    for(var s=t;s<n;s++){
        if(e[s]<=e[n]){swp(e,s,i); i++;}
    }
    swp(e,n,i);
    return i;
};
var quickSort = function(array, p, r) {
    if (p < r) {
        var t = partition(array,p,r);
        quickSort(array,p,t-1);
        quickSort(array,t+1,r);
    }
};


frameRate(58);  //?
draw = function() {
    strokeWeight(0.5);
    stroke(0, 0, 0);
    if (lv < 10) {
        background(214, 159, 81);
        fill(179, 163, 141);
        rect(-w2-1,-h2-1,width+1,h2+el);}
    else {                                  // black background
        cclrr[lv] = cclrr[lv-8];    
        cclrg[lv] = cclrg[lv-8];
        cclrb[lv] = cclrb[lv-8];
        fill(0, 0, 0);         
        rect(-w2-1,-h2-1,width+2,height+2);
    }

    if (lv < 1 && !endoflevel) {
        intropage();
        return;
    }
    
    if (endoflevel) {
        endoflevelpage();
        return;
    }   
        
// define wall/pillar display info
    for (var i = 0; i<ix; i++) {
        dd[i] = dist(vx,vy,x[i],y[i]);      // dist v to xy point
        pa[i] = acos((x[i]-vx)/dd[i]);      // angle xy point from v
        if (y[i] < vy) {pa[i] = 360-pa[i];}
        var tva = va;
        if (va < pa[i] && abs(va - pa[i]) > 180) {tva += 360;} 
        if (va > pa[i] && abs(va - pa[i]) > 180) {tva -= 360;}
        dx[i] = -(tva - pa[i]) * (w2/vf);
        var h = wh * rr/dd[i] * 50/vf;  //?????
        dt[i] = el-h;
        db[i] = el+h;
    }
    
    
// display walls
    strokeWeight(0.5);
    var firstdisplay = true;    
    for (var i = 1; i<=pn-2; i++) {
        if (dx[i] >= -w2 && dx[i] <= w2) {
            stroke(83, 138, 153);
            fill(168-dd[i]/10, 236-dd[i]/12, 255-dd[i]/20);   // farther-darker
            if (firstdisplay) {
                firstdisplay = false;
                if (gotthekey && i === exitdoor+1) {fill(0, 255, 0);}
                if (lv < 10 || (gotthekey && i === exitdoor+1)) {
                    quad(dx[i],dt[i],dx[i],db[i],dx[i-1],db[i-1],dx[i-1],dt[i-1]);}
            }
            fill(168-dd[i]/10, 236-dd[i]/12, 255-dd[i]/20);   // farther-darker
            if (gotthekey && i === exitdoor) {fill(0, 255, 0);}
            if (lv < 10 || (gotthekey && i === exitdoor)) {
                quad(dx[i],dt[i],dx[i],db[i],dx[i+1],db[i+1],dx[i+1],dt[i+1]);
            }
        } else {firstdisplay = true;}
    }

    
// sort by distance for displays
    var array=[];
    for (var i=pn; i<ix; i++) {array.push(round(dd[i])*1000 + i);}
    quickSort(array, 0, array.length-1);    
    
//non-wall display
    noStroke();
    if (!paus) {wa += wi;}          // walking wiggle 
    if (abs(wa) > 3) {wi *= -1;} 
    for (var n=array.length-1; n>=0; n--) {
        var i = array[n]%1000;
        var pw = (abs(el - db[i])/2);
        var pah = 1.5*wh*wh/dd[i];          // shaddow height
        if (w[i] > 0) {
            pw = w[i]*(abs(el - db[i])/2); 
            pah = w[i]*wh*wh/dd[i];
        }
        if (c[i] === 2) {
            fill(189+dd[i]/9, 4+dd[i]/3, 152+dd[i]/7);
            ellipse(dx[i],dt[i],pw*2,pah);
        }
        if (c[i] === 3) {
            pw = pw*width/400;
            fill(cclrr[lv]-dd[i]/5, cclrg[lv]-dd[i]/6, cclrb[lv]-dd[i]/7);
            quad(dx[i]-pw,dt[i],dx[i]-pw,db[i],dx[i]+pw,db[i],dx[i]+pw,dt[i]);
            ellipse(dx[i],db[i],pw*2,pah);
            ellipse(dx[i],dt[i],pw*2,pah);
        }
        if (c[i] === 1) {
            fill(110, 92, 64,99);
            ellipse(dx[i],db[i],pw*2,pah);
            image(keyimg, dx[i],db[i]/1.7, w[i]*db[i], db[i]);
        }
        if (c[i] >= 8 && dist(0,0,x[i],y[i]) < rr) {
            fill(110, 92, 64,99);
            ellipse(dx[i],db[i],pw*2,pah);
            pushMatrix();
            translate(dx[i], db[i]/2);
            if (psp[i] !== 0) {rotate(wa);}
            if (c[i] === 8) {
                image(osm, 0, 0, w[i]*db[i], db[i]);
                if (psp[i] === 0) {
                    fill(86, 184, 40);
                    ellipse(0,-db[i]*0.1,w[i]*db[i]*0.6,db[i]*0.75);
                }
            } else {
                image(ojs, 0, 0, w[i]*db[i], db[i]);
                if (psp[i] === 0) {
                    fill(237, 99, 31);
                    ellipse(0,-db[i]*0.2,w[i]*db[i]*0.6,db[i]*0.6);
                }                
            }
            popMatrix();
        }
    }
   
    
// overhead map    
    if (mapflag) {
        stroke(255, 0, 0,120);
        noFill();
        ellipse(0,0,rr*2,rr*2);
        fill(255, 0, 0,20);
        for (var i = pn; i<ix; i++) {
            if (c[i] === 3) {
            stroke(255, 0, 0,120);
            fill(255, 0, 0,30);
                ellipse(x[i],y[i],w[i]*15,w[i]*15);
            }
            if (c[i] >= 8) {
                stroke(0, 125, 0,120);
                fill(0, 125, 0,30);
                if (c[i] === 9) {
                    stroke(255, 125, 0,180);
                    fill(255, 125, 0,50);}       
                rect(x[i]-w[i]*6,y[i]-w[i]*6,w[i]*12,w[i]*12,6);
            }
        }
        fill(255, 255, 255,200);
        stroke(255, 0, 0,190);
        strokeWeight(0.5);
        ellipse(vx,vy,9,9);
        var fx2 = vx +cos(va)*400;
        var fy2 = vy +sin(va)*400;
        line(vx,vy,fx2,fy2);
        var fx1 = vx + cos(va-vf)*400;
        var fy1 = vy +sin(va-vf)*400;
        line(vx,vy,fx1,fy1);
        var fx2 = vx +cos(va+vf)*400;
        var fy2 = vy +sin(va+vf)*400;
        line(vx,vy,fx2,fy2);
        strokeWeight(9);
        line(-10,-rr,10,-rr);
        strokeWeight(1);
    }
    
    
 // pursuit
    if (!paus && steppedoff) {
    for (var m=array.length-1; m>=0; m--) {
        var i = array[m]%1000;
        if (c[i] >= 8) {
            if (psp[i] > 0) {
                var adv3 = true;
                for (var n=i+1; n<ix; n++) {  // array???
                    if (c[n] >= 8 && psp[n] > 0 && dist(x[i],y[i],x[n],y[n]) < 9) { 
                        adv3 = false;   // don't advance if too close to another bogey
                    }
                }
                if (adv3) {
                    var angl = pa[i]+((pd[i]*(1+bs[c[i]]/5))/120)*((h2/dd[i])/2);//??
                    var df = 0.999 - (bs[c[i]]/10)/dd[i];         // 0.1 slow, 0.4 fast
                    x[i] = vx + cos(angl)*dd[i]*df;
                    y[i] = vy + sin(angl)*dd[i]*df;

                }
            } else {
                if (dd[i] < 50) {               // activate if too close
                    for (var m=pn; m<ix; m++) {
                        if (psp[m] === 0 && dist(x[m],y[m],x[i],y[i]) < 110) {
                        psp[m] = 1;}
    }}}}}}   
    
    
// keys
    if (keyIsPressed) {
        adv = true;
        if (keys[UP]){
            if (dist(0,0,(vx+cos(va)*sp),(vy+sin(va)*sp)) > rr-md) {    // wall
                advfalse();
                if (!keys[LEFT]  && !keys[RIGHT]) {
                    var dl = dist(0,0,(vx+cos(va-9)*sp),(vy+sin(va-9)*sp));
                    var dr = dist(0,0,(vx+cos(va+9)*sp),(vy+sin(va+9)*sp));
                    if (dl < dr) {va -= sp*3;} else {va += sp*3;}
                }
            }
            for (var i=pn; i<ix; i++) {     // column
                if (c[i] === 3 && dist(x[i],y[i],(vx+cos(va)*sp),(vy+sin(va)*sp)) < 6+w[i]*6) {
                    advfalse();
                    if (!keys[LEFT]  && !keys[RIGHT]) {
                        var dl = dist(x[i],y[i],(vx+cos(va-9)*sp),(vy+sin(va-9)*sp));
                        var dr = dist(x[i],y[i],(vx+cos(va+9)*sp),(vy+sin(va+9)*sp));
                        if (dl > dr) {va -= sp*3;} else {va += sp*3;}
                    }
                }
            }
            if (adv) {
                vx += cos(va)*sp;
                vy += sin(va)*sp;
                if (!steppedoff) {steppedoff = true;}
            }
        }
        if (keys[DOWN]) {
            if (dist(0,0,(vx-cos(va)*sp),(vy-sin(va)*sp)) > rr-md) { // wall
                advfalse();
                if (!keys[LEFT]  && !keys[RIGHT]) {
                    var dl = dist(0,0,(vx+cos(va+9)*sp),(vy+sin(va+9)*sp));
                    var dr = dist(0,0,(vx+cos(va-9)*sp),(vy+sin(va-9)*sp));
                    if (dl < dr) {va -= sp*3;} else {va += sp*3;}
                }    
            }
            for (var i=pn; i<ix; i++) {     // column
                if (c[i] === 3 && dist(x[i],y[i],(vx-cos(va)*sp),(vy-sin(va)*sp)) < 6+w[i]*6) {
                    advfalse();
                    if (!keys[LEFT]  && !keys[RIGHT]) {
                        var dl = dist(x[i],y[i],(vx+cos(va+9)*sp),(vy+sin(va+9)*sp));
                        var dr = dist(x[i],y[i],(vx+cos(va-9)*sp),(vy+sin(va-9)*sp));
                        if (dl > dr) {va -= sp*3;} else {va += sp*3;}
                    }
                }
            }
            if (adv) {
                vx -= cos(va)*sp;
                vy -= sin(va)*sp;
                if (!steppedoff) {steppedoff = true;}
            }
        }
        //if (keys[10]) {va += sp/5;}  // 'return' key fine adjust...
        if (keys[LEFT]) {va -= sp*1.5;}
        if (keys[RIGHT]) {va += sp*1.5;}
        if (!keys[UP] && !keys[DOWN]){
            if (keys[LEFT]) {va -= sp;}
            if (keys[RIGHT]) {va += sp;}
        }
        if (keys[32] && !shoot && hlth > 10) {  // spacebar shoot
            shoot = true;
            scnt = 0;
            srcnt = -100;
            sy = 0;
        }
        if (va < 0) {va += 360;}
        if (va > 360) {va -= 360;}
    }
    
// crosshairs
    stroke(255, 255, 255);  
    line(-10,11,10,11); 
    line(1,0,1,20);
    stroke(112, 1, 11);
    line(-10,10,10,10); 
    line(0,0,0,20);
    
// shoot
    if (shoot) {
        scnt++;
        srcnt += 5;
        if (srcnt === 0) {
            sy = 85;
            if (soundflag) {playSound(sounds[1]);}
            if (!steppedoff) {steppedoff = true;}
        }
        noStroke();
        if (sy > 10) {
            fill(255, 255, 255);
            ellipse(0,sy*1.2,sy,sy);
            image(starimg, 0, sy, sy, sy*2);
            sy -= 2;
            if (sy < 60) {
                for (var n=0; n<array.length; n++) { 
                    var i = array[n]%1000;
                    var pw = w[i]*(abs(el - db[i])/2);  // width at range?
                    if (c[i] === 3) {pw = pw*width/400;}// non 400?
                    if (c[i] >= 3 &&                    // cols & bogey only
                    abs(dd[i]/4 - (60-sy)) < 15 &&      // inrange dist
                    abs(dx[i]) < abs(pw) &&             // inrange widthwise
                    dist(0,0,x[i],y[i]) < rr) {         // no shoot thru wall                
                        if (c[i] >= 8 && dd[i] > 12) {
                            if (psp[i] === 0) {         // activate nearby bogeys
                                for (var m=pn; m<ix; m++) {
                                    if (psp[m] === 0 && dist(x[m],y[m],x[i],y[i]) < 110) {
                                        psp[m] = 1;}
                                }
                            }     
                            c[i] = 3;           // turn into a column
                            w[i] = 0.6;         // column width
                            //c[i] = -99;       // gone
                            //y[i] = -9999;     // regen   
                            if (!restartflag) {scr += 4*dlv;}   // no score if restarted
                            if (soundflag) {playSound(sounds[2]);}
                        } 
                        sy = 9999;
                        n=9999;
        }}}}
        
// moving barrel
        pushMatrix();
        if (srcnt < 40) {translate(0,h2+20);}       
        else {translate(0,h2+20+srcnt-40);}
        if (srcnt < 0) {rotate(srcnt);}
        fill(255,255,255);
        quad(-15,-110,15,-110,20,20,-20,20);
        fill(255, 255, 0);
        quad(-2,-105,2,-105,4,-80,-4,-80);
        rect(-1,-110,2,130);
        popMatrix();

        if (scnt > 60) {shoot = false;}
    }
   
// health
    if (hlth > 0) {
        for (var i = pn; i<ix; i++) {
            if (c[i] === 1 && dist(vx,vy,x[i],y[i]) < 10) {
                gotthekey = true;
                if (soundflag) {playSound(sounds[3]);}
                for (var n=pn; n<ix; n++) {             // all go when key gotten...
                    if (psp[n] === 0) {psp[n] = 1;}
                }
                x[i] = 99999;
            }
            if (c[i] === 8 && dist(vx,vy,x[i],y[i]) < 15) { //osm
                if (hlth > 0) {
                    hlth -= 1;
                    sp = ssp*hlth/100;
                    if (hlth%5 === 0 && soundflag) {playSound(sounds[4]);}
                }
            }
            if (c[i] === 9 && dist(vx,vy,x[i],y[i]) < 10) { //ojs
                if (hlth > 0) {
                    hlth -= 0.5;        // half as much as osm / less range too
                    sp = ssp*hlth/100;
                    if (hlth%5 === 0 && soundflag) {playSound(sounds[4]);}
                }
            }
        }
    }
    if (gotthekey) {image(keyimg, -w2+35, -h2+30, 70, 100);}
    image(hrt, w2-40, -h2+40, 60, 60);
    var auth = "philfulks";
    fill(0, 0, 0);
    ellipse(w2-40, -h2+40, (100-hlth)/1.5, (100-hlth)/1.5);

// end of level?
    if (gotthekey && (dd[exitdoor] < 25 && dd[exitdoor+1] < 25)) {  //dist?
        endoflevel = true;
        if (!restartflag) {scr += 8*dlv+hlth;}
        scr += 9*dlv+hlth;
        if (lv === 16) {scr += 79*dlv;}
        if (soundflag) {playSound(sounds[5]);}
        }
    
    fill(115, 64, 7);
    textSize(60);
    textAlign(LEFT, CENTER);
    text(lv,12-w2,h2-38);
    if (hlth <= 0) {
        fill(179, 163, 141);
        rect(w2-93,h2-44,86,34,8);
        fill(2, 0, 0);
        textSize(21);
        text("Restart",w2-83,h2-28);
        restartflag = true;
    }
};


var initlv = function () {
    gotthekey = false;
    endoflevel = false;
    steppedoff = false;
    shoot = false;
    mapflag = false;
    vx = 0;  
    vy = rr-15;
    va = 270;
    sp = ssp;
    hlth = 100;
    ix = pn;
    rr = h2-10;   // room radius
    if (lv === 1) {level1();} else
    if (lv === 2 || lv === 10) {level2();} else 
    if (lv === 3 || lv === 11) {level3();} else 
    if (lv === 4 || lv === 12) {level4();} else 
    if (lv === 5 || lv === 13) {level5();} else
    if (lv === 6 || lv === 14) {level6();} else
    if (lv === 7 || lv === 15) {level7();} else
    if (lv === 8 || lv === 16) {level8();} else
    if (lv === 9) {level9();}
};


mouseClicked = function() {
    if (hlth <= 0 && mouseX > (width-93) && mouseY > (height-44)) {
        initlv();  
    }
    if (mouseY > height-60 && mouseX > width-115 && endoflevel && lv < 16) {
            lv++;
            restartflag = false;
            initlv();
    }
    if (lv === 0 && !endoflevel) {
        if (mouseY > h2+80 && mouseY < h2+120) {
            if (mouseX > w2-158 && mouseX < w2-83) {dlv=1; bs[8]=1; bs[9]=2;} else
            if (mouseX > w2-77 && mouseX < w2-5) {dlv = 2; bs[8]=2; bs[9]=3;} else
            if (mouseX > w2+5 && mouseX < w2+77) {dlv = 3; bs[8]=3; bs[9]=4;} else
            if (mouseX > w2+83 && mouseX < w2+158) {dlv=4; bs[8]=3; bs[9]=4.4;}
        }
        if (mouseY > height-60 && mouseX < 115) {
            if (soundflag) {soundflag = false;} else {soundflag = true;}
        }
        if (mouseY > height-60 && mouseX > width-115) {endoflevel = true;}
    }
};

keyPressed=function(){
    keys[keyCode]=true;
    if (key.toString() === 'm') {
        if (mapflag) {mapflag = false;} else {mapflag = true;}}
    if (key.toString() === 'r') {   // 'r' restarts level...
        restartflag = true;
        initlv();}
    if (key.toString() === "w" || key.toString() === "W") {keys[UP] = true;}
    if (key.toString() === "a" || key.toString() === "A") {keys[LEFT] = true;}
    if (key.toString() === "s" || key.toString() === "S") {keys[DOWN] = true;}
    if (key.toString() === "d" || key.toString() === "D") {keys[RIGHT] = true;}
};

keyReleased = function() {
    keys[keyCode]=false;
    if (key.toString() === "w" || key.toString() === "W") {keys[UP] = false;}
    if (key.toString() === "a" || key.toString() === "A") {keys[LEFT] = false;}
    if (key.toString() === "s" || key.toString() === "S") {keys[DOWN] = false;}
    if (key.toString() === "d" || key.toString() === "D") {keys[RIGHT] = false;}
};