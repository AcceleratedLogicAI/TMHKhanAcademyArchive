/**
  RIDERS TEAM HOMEPAGE
    
  NOTE:
  If you'll like to join this team, you have to talk to and meet the requirements of @Ace_Of_Spades. 
  
 Members{
    
    @Ace_Of_Spades (Capitan / co-Lead Java Script)
    @FastCarStudios (member / Designer)
    @BC_Studios (member / co-Lead HTML and CSS)
    @Senna (member / Lead graphics)
    @LightningStudios (member / co-Lead Graphics)
    @Mine300 (Officer / co-leader all / Lead Java Script)
    @lilFox (member / Lead HTML )
    @PetahMan73 (member / Designer)
    @SNIPER (member / Lead Designer and CSS)
    
 }
    
**/
//Set up {
noSmooth();//I like programs like this
smooth();//JK
textFont(createFont("Verdana"));
textAlign(CENTER,CENTER);
rectMode(CORNER);
noTint();
//strokeWeight - I all ways forget the spelling of this
noStroke();
var scene = -1;
var click = false;
var Members = [
    {
        name: "Ace_Of_Spades",
        Roles: "co-Lead Java Script",
        Rank: "Captin",
    },
    {
        name: "Mine300",
        Roles: "co-leader all / Lead Java Script",
        Rank: "Officer",
    },
    {
        name: "SNIPER",
        Roles: "Lead Designer and CSS",
        Rank: "Member",
    },
    {
        name: "Senna",
        Roles: "Lead graphics",
        Rank: "Member",
    },
    {
        name: "LighnitngStudios",
        Roles: "co-Lead graphics",
        Rank: "Member",
    },
    {
        name: "BC_Studios",
        Roles: "co-Lead HTML and CSS",
        Rank: "Member",
    },
    {
        name: "PetahMan73",
        Roles: "designer",
        Rank: "member",
    },
    {
        name: "FastCarStudios",
        Roles: "designer",
        Rank: "member",
    },
];
//}

//functions E.g Buttons{
//rectangular buttons
var ButtonR = function(x,y,w,h,Ts,Txt,txtY,color1,color2,Dep,DepY,NextScene,dbug) {
    //rectangle of button
    fill(color1);
    rect(x,y,w,h,3);
    
    //text of button
    fill(color2);
    textSize(Ts);
    text(Txt,x+(w/2),y+(h/2)+txtY);
    
    //Making it work
    if (mouseX>x&&mouseY>y&&mouseX<x+w&&mouseY<y+h){
        //debug or test If it works
        if (dbug){
            println("done");
        }
        //make the depsription Show up
        fill(color1);
        textSize(Ts/7*4);
        text(Dep,x+(w/2),(y+h+(h/7*2))+DepY);
        //make it so That the scene changes
        if (click){
            scene = NextScene;
        }
    }
};

//Circle buttons
var ButtonC = function(x,y,Radius,Ts,Txt,txtY,color1,color2,Dep,DepY,NextScene,dbug) {
    //Circle of button
    fill(color1);
    ellipse(x,y,Radius,Radius);
    
    //text of button
    fill(color2);
    textSize(Ts);
    text(Txt,x,y+txtY);
    if (dist(mouseX, mouseY, x, y) <= Radius / 2) {
        //debug or test If it works
        if (dbug){
            println("done");
        }
        //make the depsription Show up
        fill(color1);
        textSize(Ts/7*4);
        text(Dep,x,(y+Radius/5*3)+DepY);
        //make it so That the scene changes
        if (click){
            scene = NextScene;
        }

    }
};

//falling text{
var ThingxPositions = [];
var ThingyPositions = [];
var col = [];
var speeds = [];
var LAGCOUNTFORRAIN = 8;
var Laggy  = false;

for (var RidersRain = 0; RidersRain < LAGCOUNTFORRAIN; RidersRain++){
    ThingxPositions.push(random(150, 450));
    ThingyPositions.push(random(50, 350));
    col.push(color(random(255), random(255), random(255)));
    speeds.push(random(5,0.001));
}
var TeamRain = function() {
    fill(219, 219, 219);
    textSize(28);
    for (var i = 0; i < ThingxPositions.length; i++){
        fill(224, 224, 215);
        text("The Riders 🏎 Team!" , ThingxPositions[i], ThingyPositions[i]);
        ThingyPositions[i] += speeds[i];
        if (ThingyPositions[i] > 600) {
            ThingyPositions[i] = random(-200,-300);
        }
    }

};
//}
//}

//Intro Vars {
var IntroTimer = 0;
var IntroTimerMaxLIMIT = 350;
var IntroFillTransparency = -70;
var Intro = function() {
    IntroFillTransparency++;
    IntroTimer++;
    fill(0, 230, 0,IntroFillTransparency);
    textSize(40);
    text("The Riders 🏎 Team " , width/2,100);
    fill(0, 180, 230,IntroFillTransparency-10);
    textSize(23);
    for (var i = 0; i<Members.length; i++){
        text(i+1+"."+Members[i].name,width/2,200+i*34);
    }
    fill(230, 104, 0,IntroFillTransparency+67);
    text("Click to countinue",width/2 , 550);
    if (IntroTimer>IntroTimerMaxLIMIT||click){
        scene = 0;
    }
};
//}

//Home Vars { 
var HomeRotation = -8;
var HomeRotationSpeed = -1.3;
var Home = function() {
    if (Laggy){HomeRotation=0;}else{
        TeamRain();
        HomeRotation+=HomeRotationSpeed;
        if (HomeRotation > 5 ) {
            HomeRotationSpeed = -0.19;
        }else if (HomeRotation < -5 ) {
            HomeRotationSpeed = 0.19;
        }//*/
    }
    fill(46, 48, 48);
    textSize(61);
    text("The Riders 🏎 Team\n Home Page" , width/2,92);
    fill(17, 255, 0);
    textSize(34);
    pushMatrix();
    rotate(HomeRotation);
    translate(width/2,233);
    text("The Riders 🏎 Team!" , 0,0);
    popMatrix();
    fill(255, 0, 0);
    rect(0,540,85,60,2);
    fill(255, 217, 0);
    textSize(14);
    text("Press this \nif too laggy",44,570);
    ButtonR(16,400,175,95,35,"Members",-1,color(131, 191, 27),color(61, 56, 56),"Meet all \nthe members",0,1);
    ButtonR(215,400,175,95,60,"Join",-1,color(131, 191, 27),color(61, 56, 56),"Learn how \nto join",13,2);
    ButtonR(415,400,175,95,30,"Subscribe",-1,color(131, 191, 27),color(61, 56, 56),"\nhere",-22,3);
    ButtonC(415,325,110,30,"Prog-\nrams",-1,color(189, 141, 28),color(219, 7, 7),"veiw them\nhere",7,5);
    ButtonC(204,325,110,30,"Pre-\nviews",-1,color(189, 141, 28),color(219, 7, 7),"veiw them\nhere",6,6);
    if (mouseX<85&&mouseY>540&&click){
        Laggy = true;
    }
};
//}

//Member Vars {
var memScrol = 0;

var MemberPage = function() {
    
    for(var i = 88;i < width-width/5;i += 2) {
        var c1 = color(29, 39, 43);
        var c2 = color(0, 89, 255);
        noStroke();
        fill(lerpColor(c1, c2, i/(width-width/5)));
        rect(width/8, i, width-width/4, 4);
    }
    
    pushMatrix();
    translate(0,memScrol);
    fill(131, 191, 27);
    textSize(23);
    for (var i = 0; i<Members.length; i++){
        textAlign(LEFT,CENTER);
        text("#"+(i+1)+" @"+Members[i].name ,87,136+i*90);
        text(Members[i].Roles,127,161+i*90);
        text("Rank: "+Members[i].Rank,185,184+i*90);
        textAlign(CENTER,CENTER);
    }
    popMatrix();
    
    for(var i = 0;i < width/64*8.6;i += 2) {
        var c1 = color(0, 89, 255);
        var c2 = color(29, 39, 43);
        noStroke();
        fill(lerpColor(c1, c2, i/width));
        rect(0, i, width, 4);
    }
    for(var i = 490;i < width;i += 2) {
        var c1 = color(0, 89, 255);
        var c2 = color(29, 39, 43);
        noStroke();
        fill(lerpColor(c1, c2, i/width));
        rect(0, i, width, 4);
    }
    noFill();
    stroke(40);
    strokeWeight(11);
    rect(width/8,height/7,width-width/4,width-(width/6*2),9);
    noStroke();
    fill(2, 7, 10,90);
    rect(width/8,height/7,width-width/4,width-(width/44*41),9);
    fill(2, 7, 10,200);
    triangle(300,95,340,120,260,120);
    fill(2, 7, 10,90);
    rect(width/8,height/90*66,width-width/4,width-(width/44*41),9);
    fill(2, 7, 10,200);
    triangle(300,480,340,445,260,445);
    if (mouseX>width/8&&mouseX<525&&mouseY>height/7&&mouseY<(width-(width/44*41))+height/7){
        fill(2, 7, 10,50);
        rect(width/8,height/7,width-width/4,width-(width/44*41),9);
        triangle(300,95,340,120,260,120);
        if (mouseIsPressed){
            memScrol -=1.5;
        }
    }
    if (mouseX>width/8&&mouseX<525&&mouseY>height/90*66&&mouseY<(width-(width/44*41))+height/90*66){
        fill(2, 7, 10,50);
        rect(width/8,height/90*66,width-width/4,width-(width/44*41),9);

        triangle(300,480,340,445,260,445);
        if (mouseIsPressed){
            memScrol +=1.5;
        }
    }
    
    fill(0, 237, 0);
    textFont(createFont("Verdana Bold"));
    textSize(52);
    text("MEMBERS",width/2,38);
    textFont(createFont("Verdana"));
};
//}

//Joining Vars {
var JoiningPage = function() {
    textAlign(LEFT,TOP);
    textSize(40);
    text("If you'll like to join this team,you have to talk to and meet the requirements of @Ace_Of_Spades.",57,2,600,600);
    textAlign(CENTER,CENTER);
};
//}

//subscribing Vars{
var SubifyRotation = -8;
var SubifyRotationSpeed = -1.3;
var Subify = function() {
    //How
    textSize(71);
    text("How?",width/2,35);
    textSize(35);
    text("Post any thing less \nthan 3 characters .\nThen tell us uppon finished",width/2,126);
    
    //Why 
    textSize(71);
    text("Why?",width/2,231);
    textSize(41);
    text("To get notified.",width/2,292);
    textSize(24);
    text("This means whenever we make a new project\n you will get to know",width/2,356);
    //thanks
    textSize(50);
    fill(0, 196, 255);
    text("Thanks for \nyour support",width/14*9,514);
    
    textAlign(CENTER,CENTER);
};
//}

//Program Vars{
var PrgramsPage = function() {
    for(var i = 0;i < 400;i += 2) {
        var c1 = color(255, 0, 0);
        var c2 = color(251, 255, 0);
        noStroke();
        fill(lerpColor(c1, c2, i/400));
        rect(0, i, width, 4);
    }
    for(var i = 400;i < 201;i += 1) {
        var c1 = color(0, 89, 255);
        var c2 = color(29, 39, 43);
        noStroke();
        fill(lerpColor(c1, c2, i/200));
        rect(0, i, width, 1);
    }
    textSize(76);
    text("Comming soon!",width/2,45);
    // Subscribe to know when
    textSize(45);
    text("Subscribe to know when",width/2,142);
    ButtonC(313,292,175,30,"Subscribe\n:D",-1,color(56, 209, 255),color(61, 56, 56),"all aboute",30,3);
};
//}

//Preview Vars{
var PreviewPage = function() {
    for(var i = 0;i < 433;i += 2) {
        var c1 = color(255, 0, 0);
        var c2 = color(251, 255, 0);
        noStroke();
        fill(lerpColor(c1, c2, i/433));
        rect(0, i, width, 4);
    }
    for(var i = 400;i < 201;i += 1) {
        var c1 = color(0, 89, 255);
        var c2 = color(29, 39, 43);
        noStroke();
        fill(lerpColor(c1, c2, i/200));
        rect(0, i, width, 1);
    }
    textSize(76);
    text("Comming soon!",width/2,45);
    // Subscribe to know when
    textSize(45);
    text("Subscribe to know when",width/2,142);
    //Notices
    noFill();
    stroke(23);
    strokeWeight(5);
    rect(218,210,359,212,3);
    fill(214, 178, 0);
    rect(218,345,359,73);
    fill(250, 151, 65);
    rect(218,268,359,74);
    fill(120, 0, 0);
    rect(218,189,359,74);
    fill(255, 0, 225);
    textSize(22);
    text("Car graphics \ncoming soon!",299,221);
    noFill();
    rect(218,189,183,232,3);
    noStroke();
    ButtonC(112,292,175,30,"Subscribe\n:D",-1,color(56, 209, 255),color(61, 56, 56),"",30,3);
};
//}

draw = function() {
    background(46, 46, 46);
    for(var i = 0;i < width;i += 2) {
        var c1 = color(0, 89, 255);
        var c2 = color(29, 39, 43);
        noStroke();
        fill(lerpColor(c1, c2, i/width));
        rect(0, i, width, 4);
    }
    if (scene === -1){
        background(224, 243, 252,IntroFillTransparency+30);
        Intro();
    }else if (scene === 0){
        Home();
    }else if (scene === 1){
        MemberPage();
    }else if (scene === 2){
        JoiningPage();
    }else if (scene === 3){
        Subify();
    }else if (scene === 4){
        Subify();
    }else if (scene === 5){
        PrgramsPage();
    }else if (scene === 6){
        PreviewPage();
    }else if (scene === 7){
        Subify();
    }
    if(scene>0){
        ButtonR(30,495,120,80,43,"Back",-1,color(131, 191, 27),color(61, 56, 56),"Back",-11,0);
        if (!Laggy){
    SubifyRotation+=SubifyRotationSpeed;
    if (SubifyRotation > 8 ) {
        SubifyRotationSpeed = -0.26;
    }else if (SubifyRotation < -8 ) {
        SubifyRotationSpeed = 0.25;
    }//*/
    //thing
    fill(17, 255, 0);
    textSize(30);
    if (scene === 1){
        textSize(20);
    } 
    pushMatrix();
    rotate(SubifyRotation);
    translate(width/2,417);
    text("The Riders 🏎 Team Home Page" , 0,0);
    popMatrix();
        }
    }
    click = false;
};
mouseClicked = function() {
    click = true;
};
