//{
textAlign(CENTER,CENTER);
textFont(createFont("Arial Black"));
background(0);
fill(255);
noStroke();
rect(50,50,300,5);
rect(50,345,300,5);
rect(50,50,100,300);
rect(300,50,50,50);
rect(300,150,50,200);
triangle(250,350,200,350,200,200);
triangle(250,50,200,50,250,200);
textSize(37);
text("A SUBPAGE",200,370);
text("THIS IS",200,30);
fill(0);
rect(90,75,20,250);
var Logo_Shape = get(0,0,400,400);
background(255, 255, 255);
for(var i = 0; i < 700; i ++){
stroke(255, 0, 123,255-i/3);
    line(i,0,0,i);
}
for(var i = 0; i < 700; i ++){
stroke(0, 225, 255,255-i/2);
    line(400-i,0,400,i);
}
for(var i = 0; i < 720; i += 10){
stroke(0);
strokeWeight(2);
    line(i,0,0,i);
}
var Logo_Draw = get(0, 0, 400, 400);
if(Logo_Draw){
    Logo_Draw.mask(Logo_Shape);
}
//}Logo[s]
//{
background(0, 0, 0);
fill(255);
rect(50,50,300,300);
var About_Shape = get(0,0,400,400);
background(255, 255, 255);
for(var i = 0; i < 720; i ++){
    stroke(255, 0, 123,255-i/3);
    line(i,0,0,i);
}
for(var i = 0; i < 720; i ++){
    stroke(0, 225, 255,255-i/2);
    line(400-i,0,400,i);
}
for(var i = 0; i < 740; i += 10){
    stroke(0);
    strokeWeight(2);
    line(i,0,0,i);
}
textSize(20);
fill(255, 255, 255);
text("Hey I'm ONi!\nI'm a guy(the color scheme is my girlfriends favorite colors)\nI do graphics here on KA! Mostly car graphics but I plan on branching out to other things eventually!",50,50,300,300);
var About = get(0, 0, 400, 400);
if(About){
    About.mask(About_Shape);
}
//}About
//{
background(0, 0, 0);
fill(255);
rect(50,50,300,300);
var Next_Shape = get(0,0,400,400);
background(255, 255, 255);
for(var i = 0; i < 720; i ++){
    stroke(255, 0, 123,255-i/3);
    line(i,0,0,i);
}
for(var i = 0; i < 720; i ++){
    stroke(0, 225, 255,255-i/2);
    line(400-i,0,400,i);
}
for(var i = 0; i < 740; i += 10){
    stroke(0);
    strokeWeight(2);
    line(i,0,0,i);
}
textSize(20);
fill(255, 255, 255);
text("Comment a \".\" in the Tips & Thanks thread that says Sub Thread to be notified when I release projects!",50,50,300,300);
var Next = get(0, 0, 400, 400);
if(Next){
    Next.mask(Next_Shape);
}
//}>
//{
var Scene = "Home";
var Scene_To = "Home";
var Timer = 0;
var Logo_Rotate = 0;
var ONi = 2;
var Transition = false;
imageMode(CENTER);
//}Transition variables
//{
var Clicked;

function Dif(a,b){
    return(abs(a - b));
}

function Button(x,y,w,h,txt,txtsz,sc){
    var a;
    a = 0;
    if(Dif(mouseX,x) < w/2 && Dif(mouseY,y) < h/2){
        a = 5;
        if(Clicked){
            Transition = true;
            Scene_To = sc;
        }
    }
    textSize(txtsz + a);
    text(txt,x,y);
}
//}Buttons
//{
function draw(){
background(0);
switch(Scene){
    case "Home":
        pushMatrix();
        translate(200,200);
        rotate(Logo_Rotate);
        image(Logo_Draw, 0, 0);
        popMatrix();
        fill(255, 107, 179);
        Button(25,200,30,50,"?",60,'About');
        fill(173, 255, 255);
        Button(375,200,30,50,">",60,'Next');
    break;
    case "About":
        pushMatrix();
        translate(200,200);
        rotate(Logo_Rotate);
        image(About, 0, 0);
        popMatrix();
        fill(255, 0, 123);
        Button(25,200,30,50,"<",60,'Home');
    break;
    case "Next":
        pushMatrix();
        translate(200,200);
        rotate(Logo_Rotate);
        image(Next, 0, 0);
        popMatrix();
        fill(255, 0, 123);
        Button(25,200,30,50,"<",60,'Home');
    break;
}
for(var i = 0; i < 794; i += 10){
if(ONi > 2){
    stroke(0);
}else{
    noStroke();
}
strokeWeight(ONi);
    line(i,0,0,i);
}
if(Transition){
    Timer ++;
    if(Timer < 50){
        Logo_Rotate = lerp(Logo_Rotate,360,0.2);
    }
    if(Timer > 50 && Timer < 80){
        ONi = lerp(ONi,10,0.1);
    }
    if(round(ONi) === 10){
        Scene = Scene_To;
    }
    if(Timer > 80 && Timer < 110){
        ONi = lerp(ONi,1,0.1);
    }
    if(Timer > 110){
        Transition = false;
        Timer = 0;
        Logo_Rotate = 0;
    }
}
Clicked = false;
}

function mouseClicked(){
    Clicked = true;
}
random();
//}Draw Function
