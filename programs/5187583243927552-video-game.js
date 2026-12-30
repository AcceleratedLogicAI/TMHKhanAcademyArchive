var x = 173;
var y = 289;
var x1 = 0;
var x2 = 0;
var xe = 0;
var xf = 0;

var xnuages = 32;

draw = function() {
    
noStroke();
background(127, 167, 171);
fill(0, 0, 0);
ellipse(116,y,10,10);
fill(171, 168, 168);
rect(-1,294,401,106);
//obstace ayant x pour variable
fill(105, 89, 89);
rect(x,250,79,12);

if (keyIsPressed && keyCode === RIGHT){
    x -= 1;
    
} else if (keyIsPressed && keyCode === LEFT){
    
    x += 1;
} else if(keyIsPressed && keyCode === UP && y > 50){
    y -= 2;
    xe = 0;
}


 if( y < 288 && xe < 2){
     y += xe;
     xe += 0.02;
 } else if (y < 288){
     y += 2;
 }



};
