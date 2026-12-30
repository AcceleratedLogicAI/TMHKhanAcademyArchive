//my first ad made out of scratch!!!
//hope you like it - And get DORKX!!!
//don't watch all of it >:]
//credit to TMH for more side effects muh ha ha!!!


var fad = 255;
var fade = 255;
var sundownup = 1;
var timer = 0;
var product = -8000;
var grow = 0;
var letsride = 200;
var utoh = 200;
var z = 1;
var particles = 1;
var particley = 1;
var goAwayNow = 200;
var side = 400;
var e = 0;
noStroke();
var particle = function () {
    textSize(particles);
    text("💥",-10,390);
};
draw = function() {
    //the timer 
    rect(timer,0,0,0,0);//a little rect going across the scene 
    background(0,sundownup,255);
    fill(0,155,0);
    rect(-1,100,400,300);
    textSize(300);
    text("🌲",1,50);
    text("🌲",-200,189);
    textSize(50);
    text("🧔",100,200);
    text("👕",100,250);
    text("👖",100,300);
    
    text("👩",200,200);
    text("👚",200,250);
    text("👖",200,300);
    fill(255,fade);
    rect(-1,-1,402,402);
    
    if (timer > 320) {
        fill(255);
        ellipse(200,120,150,100);
        fill(0);
        textSize(23);
        text("W - WI - WILL",130,120);
        
    }
    if (timer > 500){
        fill(255,150);
        rect(-1,-1,400,400);
        rotate(40);
        textSize(30);
        fill(255,0,255);
        textFont(createFont(" Bold"));
        text("DON'T TALK LIKE PORKY PIG",20,20);
        rotate(-40);
    }
    if (timer > 700){
        background(50);
        textFont(createFont(""));
        fill(255);
        text("YOU NEED",130,100);
        if (product > 110){ product = 0 + 110;
        ellipse(200,200,grow,grow);
        grow = grow + z* 10;
        fill(60);
        textSize(100);
        text("X",200,90);
        textSize(40);
        text("DORK",110,70);
        }
        textSize(150);
         text("🍷",product,290);//110
        if (timer > 1000){
         background(0,255,255);
         textSize(450);
         text("🌅",-20,360);
         stroke(71);
         strokeWeight(20);
         rect(-1,200,401,1);
         noStroke();
         fill(167, 171, 85);
         ellipse(190,183,15,15);
         ellipse(230,183,16,14);
         fill(255);
         textSize(18);
         text("DORKX will help you purpose to your future wife!",10,20);
         
        }
    }
    
    if (timer > 1200){
        background(0,255,255);
        textSize(28);
        fill(0);
        text("DORKX will make you fearless!",17,40);
        fill(100);
        rect(-1,150,401,400);
        textSize(50);
        
    text("👩",200,200);
    text("👚",200,250);
    text("👖",200,300);
    textSize(100);
        text("🛹",letsride,utoh + 50);
       text("🧍",letsride,utoh);
       letsride = letsride - z* 2;
       utoh = utoh + z* 2/1;
       if(utoh > 500){
           particle();
           particles = particles + z* 20;
       }
       if (timer > 1370){
          background(71);
          textSize(40);
          fill(255);
          text("AND BEST OF ALL...",40,150);
       }
    }
    if (timer > 1400){
        background(0,100,0);
        textSize(300);
        text("🧔",20,350);
        if (timer > 1410){
            fill(255);
            rect(-1,-1,402,80);
            fill(0);
            textSize(20);
            text("Will you mary me?",100,20);
        }
        if(timer > 1415){
            fill(225);
            text("No stuttering!!!",goAwayNow,350);
            if (timer > 1420){
                goAwayNow = goAwayNow - z* 20;
            }
        }
        if (timer > 1460){
            background(0);
            fill(255);
            text("SIDE EFFECTS\n    includes\n\n\nmore girls\neww!!!\ndeath\n...\npuking\ngoing crazy\nstuttering\nnervousness\ndoing weird dances\nthinking mushroom clouds\nare friends\nand other stuff i\ndon't wanna talk about...",10,side);
            side = side - z* 4;
        }
        if (timer > 1800){
            fill(255);
            ellipse(200,200,e,e);
            textSize(100);
            fill(0);
            text("buy now \n🍷",20,200);
            e = e + z* 15;
        }
    }
    
    
    
    
    
    //commands 
    fade = fade - z* 1;
    sundownup = sundownup + z* 1;
    timer = timer + z* 1;
    product = product + z* 10;
    
    
    
    if (timer > 1850)
    {background(0);
       fill(255,0,0);
       textSize(20);
       text("This program was interrupted because",5,200);
       if (timer > 1890){
           if (timer > 1905){
background(0);}
text("NEVER GONNA GIVE YOU UP\n NEVER gonnA let you dowN\n NEVER GONNA RUN AROOOUND AND DESERT YOU!\n  neveR gonna make you cry \nneverR gonna say goodbye \nnever gonna tell A little and hurt you\n hahaha Got rickrolled!\nmuh hahaha!!! >:D",10,20);}
fill(255,fad);
    rect(-1,-1,402,402);
    
fad = fad - z* 5;
           
       }
};

