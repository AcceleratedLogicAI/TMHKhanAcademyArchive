//The background is based off "mwah" https://www.khanacademy.org/computer-programming/mwah/4723596009848832

//after a long time, i get unlazy enough to make a supage mostly not my code see above!
var y = 0;
var x = 0;
var l = true;
draw= function() {
    frameRate(max);
    stroke(232, 232, 232);
    strokeWeight(30);
    line(x-1, y-1, x, y);
    
    if(x>=400||x<0){
        l=!l;
        y+=30;
    }
    if(y>400){
        y=0;
    }
    if(!l){
        x--;
    }
    else{
        x++;
    }
    
    fill(0, 0, 0);
    textFont(createFont("nobody supreme deluxe++"), 200);
    text("sub", 33, 196);
};
