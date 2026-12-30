
noStroke();

// position of the car
var x = 10;
var x1 = 400;
var x2 = 200;
var rotate1 = 0;
var z = 1;
var timer = 0;
draw = function() {
    rect(timer,0,0,0);
    background(0,255,255);
    
    fill(71);
    rect(-2,100,402,400);
    textSize(200);
    //oh look! a hospital!
    text("🏨🏦🏢",-399,100);
    //even if the car is position is weird the guy is texting so...
    fill(255);
    textSize(70);
    text("____________\n- - - - - - - - \n____________",0,150);
    if (timer > 100){
        fill(0);
        textSize(50);
        text("BUZZ! BUZZ!",80,80);
    }
// draw the car body
fill(255,0,0);
rect(x, 200, 100, 20);
rect(x + 15, 178, 70, 40);

// draw the wheels
fill(0);
ellipse(x + 25, 221, 24, 24);
ellipse(x + 75, 221, 24, 24);
//window 
fill(0,255,255);
rect(x + 18,183,60,17);
//text
fill(0,100,255);
textSize(20);
textFont(createFont(" Bold"));
text("15",x + 35,217);
//spoiler 
fill(0);
rect(x,180,5,20);
//WARNING! GET OF THE PHONE!!!
fill(100);
textSize(50);
rect(200,330,10,60);
text("⚠️",175,330);
//commands 
x = x + z* 1;
timer = timer + z* 1;
//wait what?
//{
if (timer > 200){
    background(0,255,255);
    rect(-2,100,602,402);
    textSize(230);
    text("📱",20,300);
    fill(0,255,255);
    textSize(10);
    text("NEVER GONNA GIVE\n YOU UP NEVER\n GONNA LET YOU\n DOWN NEVER GONNA\n RUN AROOOUND\n AND DESERT YOU!\n NEVER GONNA MAKE\n YOU CRY NEVER\n GONNA SAAY GOODBYE\nNEVER GONNA TEELL\n A LIIIE AND\n HURT YOU! \n Got rickrolled muhhaha!",100,160);
    fill(255);
    rect(100,105,117,40,200);
    fill(70,255,160);

        ellipse(160,125,20,20);
        fill(255);
        textSize(15);
        text("K",156,130);
        fill(0);
        text("khan Academy",100,145);

    if(timer > 440){rect(timer,0,0,0);
    background(0,255,255);
    
    fill(71);
    rect(-2,100,402,400);
    textSize(200);
    //oh look! a hospital!
    text("🏨🏦🏢",-299,100);
    //even if the car the guy is texting so...
    fill(255);
    textSize(70);
    text("____________\n- - - - - - - - \n____________",0,150);
    
// draw the car body
fill(255,0,0);
rect(x1, x2, 100, 20);
rect(x1 + 15, x2 - 28, 70, 40);

// draw the wheels
fill(0);
ellipse(x1 + 25, x2 + 21, 24, 24);
ellipse(x1 + 75, x2 + 21, 24, 24);
//window 
fill(0,255,255);
rect(x1 + 18,x2 - 17,60,17);
//text
fill(0,100,255);
textSize(20);
textFont(createFont(" Bold"));
text("15",x1 + 35,x2 + 17);
//spoiler 
fill(0);
rect(x1,x2 - 20,5,20);
if (timer > 450){
    x2 = x2+ z* 3;
}
//WARNING! GET OF THE PHONE!!!
fill(100);
textSize(50);
rect(200,330,10,60);
text("⚠️",175,330);
//commands 
x = x + z* 1;
timer = timer + z* 1;}
           
    
    if (timer > 650){
        background(227, 226, 209);
        textSize(90);
        text("PLEASE,",20,100);
        if (timer > 750){
            textSize(35);
            text("Don't rickrool while driving",50,250);
        }
    }
}
//}





};
