var speed = 60;
var points = 0;
var counter = 0;
var ecounter = 0;
var q = 0;
var x = 300;
var y = 200;
var x1 = 300;
var y1 = 200;
var x2 = 300;
var y2 = 200;
var ex = 300;
var ey = 200;
var ex2 = 300;
var ey2 = 200;
var backgroundX = 0;
var backgroundY = 0;
var timer = 3600;
var etimer =3600;
var game = true;
var counter_2 = 0;
var keys = {};
var odd = false;
var eodd = false;
var finalpoints = 0;
var lives = 5;
var flash = 0;
var eflash = 0;
var end = function () {
    draw = function() {
    fill(240);
    noStroke();
    ellipse(300,200,counter_2,counter_2);
    textSize(100);
    fill(240,0,0);
    text(round(finalpoints),300,200);
    textSize(90);
    fill(100);
    text(round(finalpoints),300,200);
    counter_2 += 50;
    };
};



var buttonSelect = 1;
var game = false;
var how = false;
 // varubles

var button = function (x,y,width,length,showBox,buttonSelectValue) {
    if (showBox === true) {
        fill(255,255,255,0);
        stroke(255, 0, 0);
        rect(x,y,width,length);
    }
    if(mouseX>x-(width/2) && mouseX<x+(width)/2 && mouseY>y-(length/2) && mouseY<y+(length)/2 ) {
        fill(150);
        noStroke();
        rect(x,y,width,length);
        if(mouseIsPressed){
            buttonSelect = buttonSelectValue;
        }
    }
}; //functions

draw = function() {
    rectMode(CENTER);
    noStroke();
    background(220);
    
    fill(200);
    rect(300,150,250,150);
    fill(0,255,0);
    rect(300,150,40,40);
    
    fill(150);
    textAlign(CENTER,CENTER);
    textSize(62);
    fill(20, 100-100, 255-100,150);
    text("Engaging FPS",300,116);
    fill(20, 100, 255);
    textSize(60);
    text("Engaging FPS",300,115);
    textSize(30);
    fill(50);
    text("By: Willem Van Zwol",300,175);
    textSize(15);
    text("The game is not intuitive please press\nhow to play for your first time",300,364);
    
    
    fill(175);
    rect(100+225+(125/2),260+30,125,60);
    rect(100+45+(125/2),260+30,126,60);
    
    if (game === false && how === false) {
    button(100+225+(125/2),260+30,125,60,false,2);
    button(100+45+(125/2),260+30,125,60,false,3);
    }
    if (buttonSelect === 4) {
        game = false;
        how = false;
    }
    
    textSize(25);
    fill(50);
    text("How",100+225+(125/2),260+30);
    text("Play",100+45+(125/2),260+30);
    
    fill(200);
    fill(0);    
        
    rect(mouseX,mouseY-8,4,10);
    rect(mouseX,mouseY+8,4,10);
    rect(mouseX-8,mouseY,10,4);
    rect(mouseX+8,mouseY,10,4);
    
    if (buttonSelect === 3) {
        game = true;
        
        
        
        
        cursor("none");
    if (timer<=-0.17 || lives <= 0) {
        timer ++;
        counter_2 = 0;
        game = false;
        finalpoints = points;
        end();
    }
    {
    noStroke();
    fill(200);
    background(255);
    rect(x-x2+300,y-y2+200,500,300);
    fill(0,255,0);
    rect(x-x2+300,y-y2+200,100,100);
    } // background
    {
    fill(0,0,0,100);
    ellipse(ex-ex2/2+300/2,ey-ey2/2+200/2,50*1.3,50*1.3);
    fill(0,0,0,100);
    ellipse(x-x2/2+300/2,y-y2/2+200/2,50*1.3,50*1.3);
    fill(100);
    ellipse(x,y,50*1.5,50*1.5);
    fill(0,160,255);
    ellipse(x,y,50*1.33,50*1.33);
    fill(0,200,255);
    ellipse(x,y,50,50);
    fill(0,160,255);
    ellipse(x,y,10,10);
    
    fill(100);
    ellipse(ex,ey,50*1.5,50*1.5);
    fill(255,-40-(ecounter - speed*(timer/600)),0);
    ellipse(ex,ey,50*1.33,50*1.33);
    fill(255,20-(ecounter - speed*(timer/600)),0);
    ellipse(ex,ey,50,50);
    fill(255,-40-(ecounter - speed*(timer/600)),0);
    ellipse(ex,ey,10,10);
    } // target
    {
    fill(200);
    fill(0);    
        
    rect(300,192,4,10);
    rect(300,208,4,10);
    rect(292,200,10,4);
    rect(308,200,10,4);
    } //crosshair
    if(counter > speed) {
        counter = 0;
    }
    if(ecounter > speed*(timer/600)) {
        ecounter = 0;
        lives -= 1;
    }
    if(counter === 0 && timer > 0) {
        if (odd === false) {
                x2 = random(0+50,600-50);
                y2 = random(0+50,400-50);
            odd = true;
        }else {
                x2 = 300;
                y2 = 200;
            odd = false;
        }
    }
    if(dist(300, 200, x, y) <= 35){
        if (game === true) {
            mouseClicked = function () {
                q+=5;
                if(dist(300, 200, x, y) <= 35){
                    flash+=10;
                    points+=35-dist(300, 200, x, y);
                    counter = -1;
                }
            };
        }
    }
    fill(255,255,255,26*flash);
    ellipse(x,y,50*1.5,50*1.5);
    if(ecounter === 0 && etimer > 0) {
        if (eodd === false) {
                ex2 = random(0+50,600-50);
                ey2 = random(0+50,400-50);
            eodd = true;
        }else {
                ex2 = random(0+50,600-50);
                ey2 = random(0+50,400-50);
            eodd = false;
        }
    }
    if(dist(300, 200, ex, ey) <= 35){
        if (game === true) {
            mouseClicked = function () {
                q+=5;
                if(dist(300, 200, ex, ey) <= 35){
                    eflash += 10;
                    //points+=35-dist(300, 200, ex, ey);
                    ecounter = -1;
                }
            };
        }
    } 
    fill(255,255,255,26*eflash);
    ellipse(ex,ey,50*1.5,50*1.5);
    
    fill(0);
    counter += 0.5;
    ecounter += 0.5;
    textSize(40);
    fill(0,0,0,100);
    strokeWeight(1.5);
    stroke(100);
    rect(300,30,350,50);
    fill(255,0,0);
    text(round(points) + ", " + lives,170,30);
    fill(200);
    text(timer/60,400,30);
    timer --;
    etimer --;
    
    x = x2-(mouseX-300);
    y = y2-(mouseY-200);
    
    ex = ex2-(mouseX-300);
    ey = ey2-(mouseY-200);
    
    fill(110);
    noStroke();
    pushMatrix();
    translate(600,400);
    rotate(q*2);
    scale((q/12)+1);
    translate(q*20,q*5);
    beginShape();
    translate(-600,-400);
    vertex(378, 233);
    vertex(387, 229);
    vertex(471, 263);
    vertex(472, 285);
    vertex(465, 288);
    vertex(473, 349);
    vertex(455, 358);
    vertex(433, 337);
    vertex(428, 279);
    vertex(380, 248);
    endShape(CLOSE);
    
    if(q > 0) {
        q--;
    }
    if(flash > 0) {
        flash--;
    }
    if(eflash > 0) {
        eflash--;
    }
    fill(50);
    beginShape();
    vertex(471, 263);
    vertex(472, 285);
    vertex(465, 288);
    vertex(473, 349);
    vertex(455, 358);
    vertex(447, 272);
    endShape(CLOSE);
    popMatrix();
        
        
    } else if (buttonSelect === 2) {
        how = true;
        background(200);
        textSize(40);
        text("HOW TO PLAY:",300,30);
        textSize(14);
        text("This is a FPS (first person shooter). You will shoot targets by using \nyour mouse to hover the crosshair over the target and then left \nclick to shoot, Your objective is to get as many points as possible. \n\nObtain points by shooting gray targets, The closer to the center you \nshoot the more points you get, but don’t waste too much time on one \ntarget because it will move after a second so you need to be quick. \n\nThe other thing you have to  worry about is the orange target, it is on \na timer waiting to shoot you and take away one of your five\n lives so you have to shoot it  first and then it will move somewhere \nelse, but keep in mind shooting the enemy gives you no points so \nonly shoot the enemy when you have to.\n\nThe enemy will shoot faster and faster until you cant keep up at the \nend where you run out of your lives and the game ends  Also most \nimportantly have fun.",300,190);
        fill(175);
        rect(300,370,125,40);
        button(300,370,125,40,false,4);
        fill(50);
        textSize(20);
        textAlign(CENTER,CENTER);
        text("Back",300,370);
        
        rect(mouseX,mouseY-8,4,10);
        rect(mouseX,mouseY+8,4,10);
        rect(mouseX-8,mouseY,10,4);
        rect(mouseX+8,mouseY,10,4);
    }
};
