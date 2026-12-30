/***

Hey guys

A quickie here, around 20 mins

Stay safe :)

-RyanSivam1
(Pranav)

Sub:
https://www.khanacademy.org/computer-programming/sub-page-ryansivam1/6626752582205440

Edit:
Wow, 40 votes in the first day!
141 votes o.O Highest voted program of mine till date

***/

/***Vars***/
//Logo
var x1 = 600,x2 = -200;
var y1 = -400,y2 = 800;
var opa1 = 0,timer = 0;
var r1 = 0;

//Text
var texts = [
    "Hi guys.\n\n\n[Click to continue]",
    "Okay, anyway, let's start.",
    "So, I think this is to inform you of-\n\n1) I am coming back to Khan,\nfor 6 days including today, and\n2)I am going to redo my Christmas\nplatformer which flopped\n\nBIG TIME",
    "Before that, I would like to say-",
    "Thank you",
    "For in these less than cheerful times\nespecially in India\nyou have occupied my mind\nwith less earth-shattering stuff\nsuch as...",
    "...\nmost of you courting controversies\n...",
    "...\nsome legends leaving\n...",
    "...\nnew ones taking their place\n...",
    "... and so much more,\nso thank you :)",
    "Then, back to business...",
    "I will be here for 6 days\nand then most probably\nleave coding in Khan for good.",
    "So, let's make this\nweek full of joy :)",
    "I ask all YOU coders...",
    "To make the cheeriest\nprograms you can",
    "No rewards...",
    "No judges...\n\n(Myself included)",
    "just you making the world\njust a little bit happier ",
    "To help, keep lofi or\nsomething, i dunno",
    "😁😁",
    "Yeah, that's made this cheerful :)",
    "I will be releasing a remastered\nversion of the christmas platformer\non my side :)",
    "So, I guess that's it",
    "Stay safe",
    "And don't let ANYTHING\nkeep your chin down\nTry and Strive",
    "You can do Anything.",
    "Pranav Out",
    "Sidenote - That's my real name",
    "Goodbye",
    "[Starts from beginning\nnext click]",
];
var speed = 0;
var txt = 0;
var thing = false;
var lne = "";

//User interaction - mouse
var click = false;

/*** Environment ***/
smooth();
frameRate(60);
textFont(createFont("Verdana"));
textAlign(CENTER,CENTER);

/*** Logo Functions ***/
var hexagon = function(x,y,s,r,col1,col2,col3,strokeweight){
    stroke(0);
    strokeWeight(strokeweight);
    pushMatrix();
    translate(x,y);
    scale(s);
    rotate(r);
    fill(col1);
    quad(-30,-51,30,-51,60,0,0,0);
    fill(col2);
    quad(60,0,30,51,-30,51,0,0);
    fill(col3);
    quad(-30,51,-60,0,-30,-51,0,0);
    popMatrix();
};
var logo = function(){
    background(255);
    
    //Big
    hexagon(x2,200,2,r1,color(0,255,255),color(0,0,255),color(0,127.5,255),0.5);
    //Small
    hexagon(x1,200,1,r1 + 60,color(0,127.5,255),color(0,255,255),color(0,0,255),1);
    
    //Text
    fill(0);
    textAlign(CENTER,CENTER);
    textFont(createFont("serif"),35);
    text("RyanSivam1",100,y1);
    text("Enterprises",300,y2);
    
    //Fade
    fill(0,opa1);
    rect(-5,-5,405,405);
    
    fill(255,opa1);
    textFont(createFont("trebuchet ms"),35);
    if(timer < 550){
        text("Presents",200,200);
    }else if(timer >= 550 && timer < 570){
        text("Presents.",200,200);
    }else if(timer >= 570 && timer < 590){
        text("Presents..",200,200);
    }else if(timer >= 590){
        text("Presents...",200,200);
    }
    
    //Animation part
    if(x1 > 200){
        x1 -= 5;
        x2 += 5;
    }else{
        x1 -= 0;
        x2 += 0;
        r1 += 1;
    }
    
    if(y1 < 350){
        y1 += 3;
        y2 -= 3;
    }
    
    if(timer > 280 && timer < 550){
        opa1 += 1;
    }
};


draw = function() {
    
    if(timer < 620){
        background(255);
        logo();
    }else{
        background(255);
        
        //Text cycle
        pushStyle();
        textAlign(CENTER,CENTER);
        fill(0);
        if(txt === 0){
            textSize(25);
        }else{
            textSize(20);
        }
        text(texts[txt].substring(0,speed) + lne,200,200);
        popStyle();
        
        //Animation
        if(click && speed === texts[txt].length){
            thing = true;
        }
        
        if(!thing){
            speed += 0.6;
        }else{
            speed -= 1;
        } 
        
        if(frameCount%80 < 40){
            lne = "|";
        }else{
            lne = "";
        }
        
        if(speed < 0){
            speed = 0;
            thing = false;
            
            if(txt === texts.length - 1){
                txt = 0;
            }else{
                txt++;
            }
            
        }
        
        //Constraining of speed
        speed = constrain(speed,0,texts[txt].length);
        
    }
    
	click = false;
	timer++;
};

/*** User Interaction ***/
function mouseClicked(){
    click = true;
}
