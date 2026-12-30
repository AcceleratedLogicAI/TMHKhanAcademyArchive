//second on hotlist: My highest ever!

//credit to kiaantolia for creating the decreasing text function on demand with 0 minutes notice!


//created by kiaantolia @kiaantolia.ka
function decreasingText(what, x, y){
    for(var i = 0; i < what.length; i+=1){
        textSize(i*4+20);
        text(what[i], x+i*20 ,y+i*5);
    }
}
ellipse(207, 130, 605, 249);
ellipse(100, 100, 100, 100);
fill(0, 0, 0);
textSize(30);
text("0 0", 100, 100);
text("_ _", 101, 77);
noFill();
line(144, 118, 101, 119);
line(103, 149, 101, 244);
decreasingText("Hey buddy!", 200, 92);
ellipse(180, 80, 20, 20);
fill(0, 0, 0);
ellipse(181, 82, 7, 7);
ellipse(176, 77, 2, 2);
ellipse(185, 77, 2, 2);
line(180, 90, 181, 103);
line(163, 90, 181, 103);
line(199, 109, 181, 103);
line(181, 123, 181, 103);
line(164, 135, 183, 122);
line(199, 149, 183, 122);
fill(255, 255, 255);
ellipse(239, 309, 249, 249);
noFill();
ellipse(239, 309, 137, 137);
ellipse(222, 287, 10, 30);
ellipse(259, 287, 10, 30);
ellipse(259, 333, 73, 30);
line(255, 363, 175, 456);
textSize(20);
fill(74, 74, 74);
image(getImage("creatures/Winston"), -9, 401); //why is winston a creature? so mean
image(getImage("creatures/Winston"), 418, 294); 
image(getImage("creatures/Winston"), 444, 454);


text("Hold this gold medal I won as the youngest\never 7 sport olympic champion at the age of\n9 years old competing against the greatest \nathletes of all time, and breaking multiple\nworld records. So I can tie my shoes :)", 40, 475);