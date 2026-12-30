/**
  Credit:
  ★彡 ✦StarLight✦ 彡★ For the medicore masking tutorial that helped.
  Myself.
  
  I AM A SHE!
  
  Here is my subpage if you want more content.
  https://www.khanacademy.org/computer-programming/chickens/5144637580197888
  
  Here is the Wings Of Fire Request Thread
  https://www.khanacademy.org/computer-programming/wart/5513201201397760
 

**/

draw = function() {

var SYD = function () {
    var g = createFont("candara light");
    pushMatrix();
    textFont(g,48);
    fill(255, 255, 255);
    text("ITS SAY YES DAY", 35, 100);
    textFont(g,54);
    text("DEAD", 125, 155);
    popMatrix();
     ///////////
     pushMatrix();
     translate(5, 0);
    textFont(g,48);
  
    text("ITS SAY YES DAY", 34, 100);
    textFont(g,54);
    text("DEAD", 125, 155);
    popMatrix();
     //////////// 
    pushMatrix();
     translate(5, 0);
    textFont(g,20);
  
    text("GIVE ME SUGGESTIONS ON WHAT I CAN \n     TELL MY PARENTS TO DO PLEASE", 25, 200);
    text("BEFORE THE END OF TODAY", 78, 300);
    popMatrix();
};
var SYDmask = function () {
    var lerping = [];
    lerping[0] = color(255, 120, 120);
    lerping[400] = color(4, 0, 255);
    for(var i = 1; i <= 400; i ++){
        lerping[i] = lerpColor(lerping[0], lerping[400], i/400);
    }
    for(var d = 0; d <= 400; d++){
        stroke(lerping[d]);
        line(0, d, 600, d);
    }
};

    SYDmask();
    var fillmask = get(0, 0, 600, 600);
    background(0, 0, 0);
    SYD();
    var masking = get(0, 0, 600, 600);
    fillmask.mask(masking);

var finishmask = function (x, y, w, h) {
    background(143, 160, 255);
  var somthing = function() {  
    var 
    c1 = color(255, 255, 255), 
    c2 = color(255, 0, 213), 
    long = 400;
    
    for (var y = 0 ; y < long ; y+=3.86) { 
     noStroke(); 
    fill(lerpColor(c1,c2,y /long), 80); 
    rect(0,y,400,4);
    rect(y,0,4,400); 
    }
    
  };
  somthing();
    image(fillmask, x, y, w, h);
};
finishmask(0, 0, 600, 600);
};