noStroke();






    

//body
var x = mouseX;
var y = mouseY;
var moony = 170;
draw = function() {
    //background
background(0, 0, 0);
fill(229, 237, 228);
ellipse(200,200,400,400); //layer 1
fill(116,116,176);
ellipse(200,200,370,370); //layer 2
fill(255, 255, 255);
ellipse(110,191,190,215);//igloo
fill(255, 239, 176);
ellipse(291,170,moony,moony);//moon
fill(255, 255, 255);
arc(200,200,370,370,1,180);//snow
fill(116,116,176);
arc(98,200,75,80,180,360);//entrance

 moony -=0.05;
    //body
fill(83, 69, 122);
ellipse(mouseX,mouseY,150,175);//shade

fill(104, 104, 199);
ellipse(mouseX,mouseY,125,175);//blue

fill(104, 104, 199);
ellipse(mouseX,mouseY-78,90,90);//head

fill(255, 255, 255);
ellipse(mouseX,mouseY+6,100,165);//front

fill(255, 255, 255);
ellipse(mouseX-16,mouseY-80,40,40);//left

fill(255, 255, 255);
ellipse(mouseX+16,mouseY-80,40,40);//right

fill(0, 0, 0);
ellipse(mouseX+16,mouseY-80,10,10);//right eye
ellipse(mouseX-16,mouseY-80,10,10);//left eye

fill(255, 140, 0);
triangle(mouseX-19,mouseY-67,mouseX+20,mouseY-67,mouseX,mouseY-51);//nose

triangle(mouseX-45,mouseY+98,mouseX-11,mouseY+93,mouseX-21,mouseY+77);//left foot
triangle(mouseX+47,mouseY+98,mouseX+15,mouseY+93,mouseX+21,mouseY+77);//right foot+

var f = createFont("monospace");
textFont(f);
fill(104, 104, 199);
textSize(15);
text("Penguin", mouseX-30, mouseY-10);
    


};

