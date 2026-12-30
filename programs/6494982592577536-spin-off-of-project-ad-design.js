var w,h,x,y;//width, height, x, and y
var mousey=340;//the y-coordinate of the button
var d=0;//day value on the left down corner
var IQ=0;//IQ value on the left down corner
draw = function(){
    background(255,255,255);
    //head size and placement depending on the button
    w=-mousey/4+200;
    d=-mousey+340;
    IQ=-mousey*2+780;
    h=w;
    y=-w+340;
    //text
    fill(0,0,0);
    textSize(30);
    text("Big Brain Sause!", 10, 30);
    textSize(25);
    text("Day: "+d, 10, 390);
    text("IQ: "+IQ, 10, 365);
    textSize(15);
    text("Push the red button up to see the effect!", 10, 50);
    //draw head
    fill(241, 191, 153);
    noStroke();
    //upper head
    ellipse(200,y,w,h);
    //downer head
    ellipse(200,250,100,100);
    //part connecting upper and dower head
    quad(200-w/2,y,200+w/2,y,250,250,150,250);
    fill(0,0,0);
    //hair
    arc(200,y,w,h,170,370);
    fill(241, 191, 153);
    arc(200,y+w/10,w-w/100,h-80,180,360);
    fill(0,0,0);
    //eyes
    ellipse(180,240,25,25);
    ellipse(220,240,25,25);
    //button and the tract of the button
    fill(100,100,100);
    rect(335,45,30,310,100);
    fill(0,0,0);
    rect(340,50,20,300,100);
    fill(255,0,0);
    ellipse(350,mousey,25,25);
    //control the button's y-coordinate
    mouseDragged=function(){
        if((abs(mouseX-350)^2+(abs(mouseY-mousey)^2))<=13){
            mousey=mouseY;
        }   
        while(mousey<60){
            mousey++;
        }
        while(mousey>340){
            mousey--;
        }
    };
    
};
