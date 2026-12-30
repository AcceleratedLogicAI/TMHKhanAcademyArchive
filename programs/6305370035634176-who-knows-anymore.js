/* 

07/21/2024. Programmed by Adin. Very dumb time waster. Arrow keys to move.

For more random projects and whatnots subscribe here: 
https://www.khanacademy.org/computer-programming/my-subpage/6583721725313024

*/

var x = 200;
var y = 200;
var speed = 2;

draw = function() {
    
    background(0, 0, 0);
    
    noStroke();
    stroke(speed + 255, speed, speed);
    noFill();
    ellipse(x, y, speed + 50, speed + 50);
    fill(speed + 255, speed, speed);
    ellipse(x, y, speed + 30, speed + 30);
    
    if (keyIsPressed && keyCode === LEFT) {
        
        x -= speed;
        
        speed += 0.5;
        
    }
    
    if (keyIsPressed && keyCode === RIGHT) {
        
        x += speed;
        
        speed += 0.5;
        
    }
    
    if (keyIsPressed && keyCode === UP) {
        
        y -= speed;
        
        speed += 0.5;
        
    }
    
    if (keyIsPressed && keyCode === DOWN) {
        
        y += speed;
        
        speed += 0.5;
        
    }
    
    if (x < 25) {
        
        x = 25;
        
    }
    
    if (x > 375) {
        
        x = 375;
        
    }
    
    if (y < 25) {
        
        y = 25;
        
    }
    
    if (y > 375) {
        
        y = 375;
        
    }
    
    text(speed, 20, 20);
    
    speed += 0.1;
    
};